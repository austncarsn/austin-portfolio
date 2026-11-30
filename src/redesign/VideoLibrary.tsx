import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, ChevronUp, ChevronDown, Pause, Play } from 'lucide-react';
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
  const resume = useRef(false);
  const refocus = useRef(false);
  const gesture = useRef<{ x: number; y: number; id: number } | null>(null);
  const index = films.findIndex(film => film.slug === selected.slug);
  const adjacent = (direction: number) => films[(index + direction + films.length) % films.length];
  const nextSrc = adjacent(1).src;
  const matches = films.filter(film => category === 'All films' || film.category === category);

  useEffect(() => {
    setPlaying(false);
    setError(false);
    if (previousSelection.current === selected.slug) return;
    previousSelection.current = selected.slug;
    const player = video.current;
    if (resume.current && player && !document.hidden) {
      void player.play().catch(() => { /* Native controls allow playback to resume on demand. */ });
    }
    if (!refocus.current) return;
    refocus.current = false;
    playerHeading.current?.focus({ preventScroll: true });
    playerHeading.current?.closest('.film-console')?.scrollIntoView({ block: 'start', behavior: 'auto' });
  }, [selected.slug]);

  useEffect(() => {
    if (!playing || (navigator as Navigator & { connection?: { saveData: boolean } }).connection?.saveData) return;
    const queued = document.createElement('video');
    queued.preload = 'auto';
    queued.muted = true;
    queued.src = nextSrc;
    queued.load();
    return () => { queued.removeAttribute('src'); queued.load(); };
  }, [nextSrc, playing]);

  function select(film: Film, continuePlaying = !video.current?.paused, focusTitle = false) {
    resume.current = continuePlaying;
    refocus.current = focusTitle;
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
      <h1 className="projected-title">THEATER</h1>
      <p className="film-intro-copy">{films.length} short AI-generated films. Play once to watch the reel, or swipe up for the next film.</p>
    </header>

    <section className="film-console" aria-labelledby="film-title" style={{ '--film-ratio': selected.width / selected.height } as CSSProperties}>
      <div className="film-device">
        <div className="film-screen" data-page-swipe="off"
          onTouchStartCapture={event => {
            const touch = event.touches[0];
            const aboveControls = touch.clientY < event.currentTarget.getBoundingClientRect().bottom - 48;
            gesture.current = event.touches.length === 1 && aboveControls
              ? { x: touch.clientX, y: touch.clientY, id: touch.identifier } : null;
          }}
          onTouchCancel={() => { gesture.current = null; }}
          onTouchEndCapture={event => {
            const start = gesture.current;
            gesture.current = null;
            const touch = event.changedTouches[0];
            if (!start || event.touches.length || start.id !== touch.identifier) return;
            const dy = touch.clientY - start.y;
            if (Math.abs(dy) >= 48 && Math.abs(dy) > 1.5 * Math.abs(touch.clientX - start.x)) {
              select(adjacent(dy < 0 ? 1 : -1));
            }
          }} data-format={selected.format.toLowerCase()}>
          <video ref={video} src={selected.src} poster={selected.poster}
            width={selected.width} height={selected.height} controls playsInline preload="metadata"
            aria-label={selected.title} aria-describedby="film-description"
            onPlay={() => { setPlaying(true); setError(false); }} onPause={() => setPlaying(false)}
            onEnded={() => select(adjacent(1), true)} onError={() => setError(true)}>
            {selected.hasAudio && <track key={selected.slug} kind="captions" src={selected.captions} srcLang="en" label="English" />}
          </video>
        </div>
      </div>
      <div className="film-now-playing">
        <p className="screen-label">{selected.category}<span aria-hidden="true">/</span>{selected.format}<span aria-hidden="true">/</span>{duration(selected.duration)}</p>
        <h2 id="film-title" ref={playerHeading} tabIndex={-1}>{selected.title}</h2>
        <p id="film-description">{selected.description}{!selected.hasAudio && ' Silent film.'}</p>
        <div className="reel-controls">
        <button type="button" aria-label="Previous film" onClick={() => select(adjacent(-1))}><ChevronUp aria-hidden="true" /></button>
        <button className="film-play" type="button" onClick={togglePlayback}>
          {playing ? <Pause className="ui-icon" aria-hidden="true" /> : <Play className="ui-icon" aria-hidden="true" />}
          {playing ? 'Pause film' : 'Play film'}
        </button>
        <button type="button" aria-label="Next film" onClick={() => select(adjacent(1))}><ChevronDown aria-hidden="true" /></button>
        </div>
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
          <button type="button" className="film-card" aria-pressed={selected.slug === film.slug} aria-label={`Select ${film.title}`} onClick={() => select(film, !video.current?.paused, true)}>
            <img className="film-poster" src={film.poster} alt="" width={film.width} height={film.height} loading="lazy" />
            <span className="film-card-info"><span className="film-card-title">{film.title}</span><span>{film.category} · {duration(film.duration)}</span></span>
          </button>
        </li>)}
      </ul>
    </section>

    <Link className="film-return" to="/">Return to the portfolio <ArrowUpRight className="ui-icon" aria-hidden="true" /></Link>
  </div>;
}
