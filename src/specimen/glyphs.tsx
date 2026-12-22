import { flaggedGlyphs, glyphChars } from './data';

export function GlyphSheet({ mono = false }: { mono?: boolean }): JSX.Element {
  return (
    <ol className="glyphs">
      {glyphChars.map((ch, i) => {
        const n = i + 1;
        const flagged = !mono && flaggedGlyphs.has(n);
        return (
          <li key={ch} className={`glyph${flagged ? ' flag' : ''}${mono ? ' mono' : ''}`}>
            <b>{ch}</b>
            <span className="label">{String(n).padStart(3, '0')}{flagged && <span className="visually-hidden">, flagged</span>}</span>
          </li>
        );
      })}
    </ol>
  );
}
