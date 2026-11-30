import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { films, type Film } from './films';
import './video-library.css';

const categories = ['All films', 'Cosmic', 'Motion', 'Nature'] as const;
const duration = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

function Starfield() {
  return <svg className="film-stars" viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    {Array.from({ length: 64 }, (_, index) => <circle key={index} cx={(index * 293 + 71) % 1440} cy={(index * index * 179 + index * 61 + 43) % 1000} r={index % 9 === 0 ? 1.1 : .7} fill="currentColor" opacity={index % 4 === 0 ? .58 : .3} />)}
  </svg>;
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
    setParams(previous => {
      const next = new URLSearchParams(previous);
      next.set('film', film.slug);
      return next;
    }, { replace: true });
  }

  async function togglePlayback() {
    const player = video.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    try { await player.play(); }
    catch { if (video.current === player) setError(true); }
  }

  return <div className="film-exhibit">
    <Starfield />
    <header className="film-intro">
      <h1>Moving images.</h1>
      <p className="film-intro-copy">{films.length} short AI-generated films.</p>
    </header>

    <section className="film-console" aria-labelledby="film-title" style={{ '--film-ratio': selected.width / selected.height } as CSSProperties}>
      <div className="film-device">
        <div className="film-screen" data-format={selected.format.toLowerCase()}>
          <video key={selected.slug} ref={video} src={selected.src} poster={selected.poster}
            width={selected.width} height={selected.height} controls playsInline preload="metadata"
            aria-label={selected.title} aria-describedby="film-description"
            onPlay={() => { setPlaying(true); setError(false); }} onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)} onError={() => setError(true)}>
            {selected.hasAudio && <track kind="captions" src={selected.captions} srcLang="en" label="English" />}
          </video>
        </div>
      </div>
      <div className="film-now-playing">
        <p className="screen-label">{selected.category}<span aria-hidden="true">/</span>{selected.format}<span aria-hidden="true">/</span>{duration(selected.duration)}</p>
        <h2 id="film-title" ref={playerHeading} tabIndex={-1}>{selected.title}</h2>
        <p id="film-description">{selected.description}{!selected.hasAudio && ' Silent film.'}</p>
        <button className="film-play" type="button" onClick={togglePlayback}>
          {playing ? <Pause className="ui-icon" aria-hidden="true" /> : <Play className="ui-icon" aria-hidden="true" />}
          {playing ? 'Pause film' : 'Play film'}
        </button>
        {error && <p className="film-error" role="status">Playback is unavailable here. <a href={selected.src}>Open the video file</a>.</p>}
      </div>
    </section>

    <section className="film-collection" aria-labelledby="film-collection-title">
      <div className="collection-heading">
        <h2 id="film-collection-title">The collection</h2>
        <div className="film-filters" role="group" aria-label="Filter films">
          {categories.map(item => <button type="button" key={item} aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
      </div>
      <ul className="film-grid">
        {matches.map(film => <li key={film.slug}>
          <button type="button" className="film-card" aria-pressed={selected.slug === film.slug} aria-label={`Select ${film.title}`} onClick={() => select(film)}>
            <img className="film-poster" src={film.poster} alt="" width={film.width} height={film.height} loading="lazy" />
            <span className="film-card-info"><span className="film-card-title">{film.title}</span><span>{film.category} · {duration(film.duration)}</span></span>
          </button>
        </li>)}
      </ul>
    </section>

    <Link className="film-return" to="/">Return to the portfolio <ArrowUpRight className="ui-icon" aria-hidden="true" /></Link>
  </div>;
}
