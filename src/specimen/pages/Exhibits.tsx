import { Link, useParams } from 'react-router-dom';
import { films, mailto, pieces, text } from '../data';
import { Back, PartHead } from '../parts';
import NotFound from './NotFound';

function duration(seconds: number): string {
  const s = Math.round(seconds);
  return `0:${String(s).padStart(2, '0')}`;
}

export function Films(): JSX.Element {
  return (
    <>
      <Back to="/work">Back to the index</Back>
      <section className="report-head" aria-labelledby="films-title">
        <div>
          <span className="label">Report AC-FLM / Film library</span>
          <h1 id="films-title" className="display-l">Films</h1>
        </div>
        <p className="body">AI-generated films, visual experiments and imagined worlds. Sound is off until you press play.</p>
      </section>
      <section className="part" style={{ marginTop: 'var(--space-7)' }} aria-labelledby="reels-title">
        <PartHead id="reels-title" title="Reels on file" detail={`${films.length} reels`} />
        <ul className="reels">
          {films.map((film, i) => (
            <li key={film.slug} className={`reel${film.format === 'Portrait' ? ' portrait' : ''}`}>
              <video src={film.src} poster={film.poster} controls preload="none" playsInline width={film.width} height={film.height} aria-label={`${film.title}. ${film.description}`} />
              <div className="cassette-meta label"><span>Reel {String(i + 1).padStart(2, '0')} / {film.category}</span><span>{duration(film.duration)}</span></div>
              <h2 className="title-m">{film.title}</h2>
              <p className="body">{text(film.description)}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export function Shop(): JSX.Element {
  return (
    <>
      <Back to="/work">Back to the index</Back>
      <section className="report-head" aria-labelledby="shop-title">
        <div>
          <span className="label">Report AC-ACC / Inquiry only</span>
          <h1 id="shop-title" className="display-l">The Accents</h1>
        </div>
        <p className="body">A studio mockup study of cameo accents. Nothing is for sale online; each piece opens an inquiry by email.</p>
      </section>
      <section className="part" style={{ marginTop: 'var(--space-7)' }} aria-labelledby="pieces-title">
        <PartHead id="pieces-title" title="Pieces on file" detail={`${pieces.length} pieces`} />
        <ul className="cassettes">
          {pieces.map(piece => (
            <li key={piece.slug} className="cassette">
              {piece.image && <img className="piece-img" src={piece.image} alt={piece.alt} loading="lazy" decoding="async" />}
              <div className="cassette-meta label"><span>{piece.category}</span><span>{piece.finish}</span></div>
              <h2 className="title-m"><Link to={`/shop/${piece.slug}`}>{piece.name}</Link></h2>
              <p className="body">{text(piece.description)}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export function Piece(): JSX.Element {
  const { slug } = useParams();
  const piece = pieces.find(p => p.slug === slug);
  if (!piece) return <NotFound />;
  const next = pieces[(pieces.indexOf(piece) + 1) % pieces.length];
  return (
    <article>
      <Back to="/shop">Back to The Accents</Back>
      <div className="contact" style={{ marginTop: 'var(--space-7)' }}>
        <div>{piece.image && <img className="piece-img" src={piece.image} alt={piece.alt} />}</div>
        <div style={{ gridColumn: '7 / span 6', display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          <span className="label">The Accents / {piece.category}</span>
          <h1 className="display-l">{piece.name}</h1>
          <dl className="facts">
            <div><dt className="label">Finish</dt><dd>{piece.finish}</dd></div>
            <div><dt className="label">Status</dt><dd>Studio mockup study</dd></div>
          </dl>
          <p className="body">{text(piece.description)}</p>
          <a className="btn" href={mailto(`Inquiry about ${piece.name}`)}>Inquire about this piece</a>
        </div>
      </div>
      <nav className="next" aria-label="Next piece">
        <span className="label">Next piece</span>
        <Link to={`/shop/${next.slug}`}>{next.name}</Link>
      </nav>
    </article>
  );
}
