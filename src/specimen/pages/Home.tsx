import { Link } from 'react-router-dom';
import { barcode, flaggedGlyphs, glyphChars, shrimpsDetails, studioCases } from '../data';
import { Cassette, PartHead } from '../parts';
import { ContactForm } from './Contact';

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

export default function Home(): JSX.Element {
  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <h1 id="home-title" className="display-l">Two typefaces named after the stains <em className="stain">I see every day.</em></h1>
        <p className="body">By day I accession pathology specimens. The rest of the time I draw type and build the interfaces and AI pipelines around it.</p>
      </section>

      <figure style={{ margin: 0 }}>
        <div className="slide" role="img" aria-label="A glass slide stained with the words Eosin and Hematoxylin, set in the two typefaces">
          <div className="slide-label">
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="id">AC26-001</span>
              <span>H&amp;E / A1 / LVL 1</span>
              <span>EOSIN + HEMATOXYLIN</span>
            </div>
            <div className="barcode" aria-hidden="true">
              {barcode.map((w, i) => <span key={i} style={{ width: w * 2 }} />)}
            </div>
          </div>
          <div className="slide-stain" aria-hidden="true">
            <span className="slide-eosin">Eosin</span>
            <span className="slide-hema">Hematoxylin</span>
          </div>
        </div>
        <figcaption className="figcap label">
          <span>Fig. 1. Section through both families, overlapping stain</span>
          <span>Eosin 0.14 / Hematoxylin 0.340</span>
        </figcaption>
      </figure>

      <section className="part" aria-labelledby="part-a">
        <PartHead id="part-a" title="Part A. Specimens received" detail={<Link to="/work">{studioCases.length} cassettes / full index</Link>} />
        <ul className="cassettes">
          {studioCases.map(c => <Cassette key={c.id} {...c} />)}
        </ul>
      </section>

      <section id="shrimps" className="part" aria-labelledby="fig-2">
        <PartHead id="fig-2" title="Fig. 2. AC26-007, Shrimps" detail="Magnet board / interactive 3D" />
        <div className="fig2">
          <figure>
            <img className="framed" src="/assets/optimized/shrimps/board-framed.webp" width={1200} height={1792} loading="lazy" decoding="async"
              alt="The Shrimps magnet board in its framed portrait view: a sepia shrimp print, a green one-ton weight, a Shrimp Derby enamel print, an H&E shrimp specimen card, a SHRIMPS plaque, a brushed metal swivel and a hot dog pin on an ivory canvas board" />
            <figcaption className="figcap label"><span>Framed portrait view</span><span>2572 &times; 3840 render</span></figcaption>
          </figure>
          <div>
            <h3 className="display-l">Shrimps</h3>
            <p className="body">A magnet board I built as a 3D object. Each piece on it is modeled and drawn in code: the sepia shrimp print, the one-ton weight with its cast lettering, the brushed swivel, the hot dog pin. Two pieces were made for this site: an H&amp;E-stained shrimp specimen card and the Shrimp Derby enamel.</p>
            <div className="details">
              {shrimpsDetails.map(d => (
                <figure key={d.src}>
                  <img src={d.src} width={d.width} height={d.height} alt={d.alt} loading="lazy" decoding="async" />
                  <figcaption className="label">{d.caption}</figcaption>
                </figure>
              ))}
            </div>
            <dl className="facts">
              <div><dt className="label">Built with</dt><dd>three.js r160, canvas-drawn prints</dd></div>
              <div><dt className="label">Views</dt><dd>Front, angle, detail, framed</dd></div>
              <div><dt className="label">Model</dt><dd>GLB, 3.2 MB web copy</dd></div>
              <div><dt className="label">Parts</dt><dd>Weight, derby print, swivel</dd></div>
            </dl>
            <a className="btn" href="/exhibits/shrimps/">Rotate it in 3D</a>
          </div>
        </div>
      </section>

      <section className="part" aria-labelledby="part-b">
        <PartHead id="part-b" title="Part B. Glyph sheet, numbered for review" detail={<Link to="/type">Circled = flagged this round / type specimen</Link>} />
        <GlyphSheet />
        <p className="note" style={{ marginTop: 'var(--space-5)' }}>Every review round runs on a numbered sheet like this one, set in Eosin Display. 033 is the single-storey g; 056 and 064 are this round&apos;s spacing notes.</p>
      </section>

      <section className="part contact" aria-labelledby="part-c">
        <div>
          <PartHead id="part-c" title="Part C. Submit a specimen" />
          <p className="display-m">Send the problem. I&apos;ll write up what I find.</p>
          <p className="body">Typefaces, interfaces, prompt systems and short films, from Missoula, Montana.</p>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
