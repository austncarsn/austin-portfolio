"""Generate display copies. Keep every source asset unchanged.

Requires Node.js 24, Python 3 with Pillow, and cwebp from libwebp.
Run from the repository root: python3 scripts/optimize-portfolio-images.py
"""
import hashlib
import json
from pathlib import Path
import subprocess
import tempfile

from PIL import Image

root = Path(__file__).resolve().parent.parent
sources = json.loads(subprocess.check_output([
    'node', '--input-type=module', '-e',
    'import {projects,getProjectScreenshots} from "./src/data/projects.ts";'
    'console.log(JSON.stringify([...new Set(projects.map(p=>getProjectScreenshots(p)[0]).filter(Boolean))]))',
], cwd=root))
output = root / 'public/assets/optimized'
output.mkdir(parents=True, exist_ok=True)
manifest = {}
evidence = []

def convert(source, width=None):
    with tempfile.TemporaryDirectory() as temporary:
        target = Path(temporary) / 'image.webp'
        args = ['cwebp', '-quiet', '-lossless', '-exact', '-m', '6']
        if width:
            args += ['-resize', str(width), '0']
        subprocess.run([*args, str(source), '-o', str(target)], check=True)
        encoded = target.read_bytes()
    digest = hashlib.sha256(encoded).hexdigest()[:16]
    destination = output / f'{source.stem}-{digest}.webp'
    destination.write_bytes(encoded)
    return destination

for path in sources:
    source = root / 'public' / path.lstrip('/')
    with Image.open(source) as image:
        original_width, original_height = image.size
    variants = []
    for width in sorted({min(value, original_width) for value in (240, 480, 960)}):
        destination = convert(source, width)
        variants.append({'src': '/' + str(destination.relative_to(root / 'public')), 'width': width})
    manifest[path] = variants
    evidence.append({'source': path, 'sourceBytes': source.stat().st_size, 'dimensions': [original_width, original_height], 'variants': [{'width': v['width'], 'bytes': (root / 'public' / v['src'].lstrip('/')).stat().st_size} for v in variants]})

sprite = root / 'public/assets/gazpacho/gazpacho-spritesheet-clean.png'
destination = convert(sprite)
with Image.open(sprite) as original, Image.open(destination) as encoded:
    assert original.size == encoded.size
    assert original.convert('RGBA').tobytes() == encoded.convert('RGBA').tobytes(), 'Sprite pixels changed'
sprite_url = '/' + str(destination.relative_to(root / 'public'))
(root / 'src/redesign/optimized-images.json').write_text(json.dumps({'thumbnails': manifest, 'gazpacho': sprite_url}, indent=2) + '\n')
print(json.dumps({'thumbnails': evidence, 'sprite': {'sourceBytes': sprite.stat().st_size, 'optimizedBytes': destination.stat().st_size, 'rgbaIdentical': True, 'url': sprite_url}}, indent=2))
