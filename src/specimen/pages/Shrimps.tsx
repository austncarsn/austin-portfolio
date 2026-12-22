import { shrimpsDetails } from '../data';

export default function Shrimps(): JSX.Element {
  return (
    <>
      <section className="report-head" aria-labelledby="shrimps-title">
        <div>
          <span className="label">Artwork / interactive 3D</span>
          <h1 id="shrimps-title" className="display-l">Shrimps</h1>
        </div>
        <div>
          <a className="btn" href="/exhibits/shrimps/">Rotate it in 3D</a>
        </div>
      </section>
      <div className="fig2">
        <figure>
          <img className="framed" src="/assets/optimized/shrimps/board-framed.webp" width={1200} height={1792} decoding="async"
            alt="The Shrimps magnet board in its framed portrait view: a sepia shrimp print, a green one-ton weight, a Shrimp Derby enamel print, an H&E shrimp specimen card, a SHRIMPS plaque, a brushed metal swivel and a hot dog pin on an ivory canvas board" />
        </figure>
        <div>
          <p className="lead">A magnet board I built as a 3D object. Each piece on it is modeled and drawn in code: the sepia shrimp print, the one-ton weight with its cast lettering, the brushed swivel, the hot dog pin.</p>
          <p className="body">Two pieces were made for this site: an H&amp;E-stained shrimp specimen card and the Shrimp Derby enamel.</p>
          <div className="details">
            {shrimpsDetails.map(d => (
              <figure key={d.src}>
                <img src={d.src} width={d.width} height={d.height} alt={d.alt} loading="lazy" decoding="async" />
                <figcaption className="label">{d.caption}</figcaption>
              </figure>
            ))}
          </div>
          <dl className="facts">
            <div><dt className="label">Built with</dt><dd>three.js, canvas-drawn prints</dd></div>
            <div><dt className="label">Views</dt><dd>Front, angle, detail, framed</dd></div>
          </dl>
        </div>
      </div>
    </>
  );
}
