"""Remove magenta edge spill without changing the sprite atlas or alpha channel."""
from pathlib import Path
from PIL import Image, ImageFilter
import hashlib
import json

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "public/assets/gazpacho/gazpacho-spritesheet.png"
TARGET = ROOT / "public/assets/gazpacho/gazpacho-spritesheet-clean.png"
source = Image.open(SOURCE).convert("RGBA")
assert source.size == (1536, 2288)
output = source.copy()
changed = 0
selected = 0
for row in range(11):
    for column in range(8):
        box = (column * 192, row * 208, (column + 1) * 192, (row + 1) * 208)
        cell = source.crop(box)
        pixels = list(cell.get_flattened_data())
        # Restrict the color test to the 12-pixel edge band or translucent fringe.
        transparent = Image.new("L", cell.size)
        transparent.putdata([255 if p[3] == 0 else 0 for p in pixels])
        boundary = list(transparent.filter(ImageFilter.MaxFilter(25)).get_flattened_data())
        pending = {i for i, (r, g, b, a) in enumerate(pixels) if a > 0 and (boundary[i] or a < 160) and r - g > 18 and b - g > 15 and b > 55}
        selected += len(pending)
        while pending:
            updates = {}
            for i in pending:
                x, y = i % 192, i // 192
                neighbors = [ny * 192 + nx for ny in range(max(0, y - 1), min(208, y + 2)) for nx in range(max(0, x - 1), min(192, x + 2))]
                good = [pixels[n] for n in neighbors if n not in pending and pixels[n][3] > 64]
                if good:
                    updates[i] = tuple(round(sum(p[c] * p[3] for p in good) / sum(p[3] for p in good)) for c in range(3)) + (pixels[i][3],)
            if not updates:
                # Detached colored fringe: use the local brown channel balance.
                updates = {i: (pixels[i][0], pixels[i][1], min(pixels[i][2], pixels[i][1]), pixels[i][3]) for i in pending}
            for i, pixel in updates.items():
                r, g, b, alpha = pixel
                if r - g > 18 and b - g > 15 and b > 55:
                    pixel = (r, g, min(b, g + 10), alpha)
                changed += pixel != pixels[i]
                pixels[i] = pixel
                pending.remove(i)
        cell.putdata(pixels)
        output.paste(cell, box)
assert output.getchannel("A").tobytes() == source.getchannel("A").tobytes()
output.save(TARGET)
def candidates(image):
    return sum(1 for r, g, b, a in image.get_flattened_data() if a > 0 and min(r, b) - g > 25 and b > 70)
report = {
    "algorithm": "frame-local-magenta-edge-color-replacement",
    "source": SOURCE.relative_to(ROOT).as_posix(),
    "output": TARGET.relative_to(ROOT).as_posix(),
    "canvas": list(source.size),
    "cell": [192, 208],
    "alphaIdentical": True,
    "selectedPixels": selected,
    "changedPixels": changed,
    "magentaCandidatesBefore": candidates(source),
    "magentaCandidatesAfter": candidates(output),
    "sourceSHA256": hashlib.sha256(SOURCE.read_bytes()).hexdigest(),
    "cleanSHA256": hashlib.sha256(TARGET.read_bytes()).hexdigest(),
    "authorization": "Austin requested precise pixel cleanup after rejecting the image-editor result.",
}
(ROOT / "docs/redesign/gazpacho-edge-cleanup.json").write_text(json.dumps(report, indent=2) + "\n")
print(json.dumps(report, indent=2))
