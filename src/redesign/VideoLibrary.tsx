import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { films, type Film } from './films';
import './video-library.css';

const categories = ['All films', 'Cosmic', 'Motion', 'Nature'] as const;
const duration = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

export function VideoPortal() {
  return <section className="video-portal-section" id="films" aria-labelledby="films-heading">
    <div className="section-heading"><span className="eyebrow" aria-hidden="true">02</span><h2 id="films-heading">Films</h2><p>AI-generated motion studies.</p></div>
    <Link to="/films" className="film-portal" aria-labelledby="portal-title">
      <span className="portal-rail" aria-hidden="true"><i /><i /><i /></span>
      <span className="portal-copy"><span className="portal-eyebrow">The video library / {String(films.length).padStart(2, '0')} films</span><span className="portal-title" id="portal-title">Enter the screening room</span><span className="portal-caption">Cosmic scenes, material studies, and imagined worlds.</span></span>
      <span className="portal-orbit" aria-hidden="true"><svg viewBox="0 0 120 120" fill="none"><circle cx="60" cy="60" r="49" /><ellipse cx="60" cy="60" rx="55" ry="20" transform="rotate(-35 60 60)" /><path d="M43 60h34m-13-13 13 13-13 13" /></svg></span>
    </Link>
  </section>;
}

export default function VideoLibrary() {
  const [params, setParams] = useSearchParams();
  const selected = films.find(film => film.slug === params.get('film')) || films[0];
  const [category, setCategory] = useState<(typeof categories)[number]>('All films');
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const playerHeading = useRef<HTMLHeadingElement>(null);
  const previousSelection = useRef(selected.slug);
  const matches = films.filter(film => category === 'All films' || film.category === category);
  useEffect(() => {
    setPlaying(false);
    setError(false);
    if (previousSelection.current === selected.slug) return;
    previousSelection.current = selected.slug;
    playerHeading.current?.focus({ preventScroll: true });
    playerHeading.current?.closest('.film-console')?.scrollIntoView({ block: 'start', behavior: 'auto' });
  }, [selected.slug]);
  function select(film: Film) {
    setParams(previous => { const next = new URLSearchParams(previous); next.set('film', film.slug); return next; }, { replace: true });
  }
  async function togglePlayback() {
    if (!video.current) return;
    if (video.current.paused) {
      try { await video.current.play(); } catch { setError(true); }
    } else video.current.pause();
  }
  return <div className="film-exhibit">
    <header className="film-intro">
      <div><p className="film-eyebrow">Austin Carson / AI video library</p><h1>Moving images.</h1></div>
      <p className="film-intro-copy">A collection of generated scenes, visual experiments, and imagined worlds.</p>
    </header>
    <section className="film-console" aria-labelledby="film-title">
      <aside className="console-rail"><span className="rail-heading">Screening room</span><span className="rail-number" aria-hidden="true">{String(films.findIndex(film => film.slug === selected.slug) + 1).padStart(2, '0')}</span><span className="rail-caption">of {String(films.length).padStart(2, '0')} films</span><div className="rail-bars" aria-hidden="true"><i /><i /><i /></div></aside>
      <div className="console-main">
        <div className="screen-label"><span>{selected.category} / {selected.format}</span><span>{duration(selected.duration)}</span></div>
        <div className="film-screen" data-format={selected.format.toLowerCase()}>
          <video key={selected.slug} ref={video} src={selected.src} poster={selected.poster} controls playsInline preload="metadata" aria-label={selected.title} aria-describedby="film-description" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => setError(true)} />
        </div>
        <div className="film-now-playing"><div><h2 id="film-title" ref={playerHeading} tabIndex={-1}>{selected.title}</h2><p id="film-description">{selected.description}</p></div><button className="film-play" type="button" onClick={togglePlayback}>{playing ? 'Pause film' : 'Play film'}<span aria-hidden="true">{playing ? 'Ⅱ' : '▷'}</span></button></div>
        {error && <p className="film-error" role="status">Playback is unavailable here. <a href={selected.src}>Open the video file</a>.</p>}
      </div>
    </section>
    <section className="film-collection" aria-labelledby="film-collection-title">
      <div className="collection-heading"><h2 id="film-collection-title">The collection</h2><span>{String(matches.length).padStart(2, '0')} films</span></div>
      <div className="film-filters" role="group" aria-label="Filter films">{categories.map(item => <button type="button" key={item} aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>)}</div>
      <ul className="film-grid">{matches.map(film => <li key={film.slug}><button type="button" className="film-card" aria-pressed={selected.slug === film.slug} aria-label={`Select ${film.title}`} onClick={() => select(film)}><span className="film-poster"><img src={film.poster} alt="" width="640" height="400" loading="lazy" /><span>{duration(film.duration)}</span></span><span className="film-card-info"><span className="film-card-title">{film.title}</span><span>{film.category}</span></span></button></li>)}</ul>
    </section>
    <Link className="film-return" to="/">Return to the portfolio <span aria-hidden="true">↗</span></Link>
  </div>;
}
