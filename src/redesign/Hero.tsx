import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, Pause, Play } from 'lucide-react';
import PowderShelfSystem from './shelf/PowderShelfSystem';
import GazpachoJourney from './GazpachoJourney';
import './hero.css';

export default function Hero() {
  const hero = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const running = visible && !paused && !hidden && !reduced;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (hero.current) observer.observe(hero.current);
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReduced(media.matches);
    const updateVisibility = () => setHidden(document.hidden);
    media.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  return <section ref={hero} className="home-intro" aria-labelledby="home-title" data-running={running} data-reduced={reduced}>
    <div className="hero-mist" aria-hidden="true"><span /><span /><span /></div>
    <div className="hero-copy">
      <GazpachoJourney />
      <p className="eyebrow hero-eyebrow">INDEPENDENT PORTFOLIO &amp; STUDIO</p>
      <h1 id="home-title">austin carson</h1>
      <div className="intro-bottom">
        <p>Design engineer working with<br className="desktop-break" /> interfaces, prompts, and visual systems.</p>
      </div>
      {!reduced && <button className="hero-motion-toggle" type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused}>
        {paused ? <Play className="ui-icon" aria-hidden="true" /> : <Pause className="ui-icon" aria-hidden="true" />}
        {paused ? 'Resume atmosphere' : 'Pause atmosphere'}
      </button>}
    </div>
    <div className="hero-shelf-column">
      <div className="hero-shelves" role="img" aria-label="Three-tier white powder-coated shelves with thin red front edges"><PowderShelfSystem /></div>
      <Link className="text-link hero-work-link" to="/#work">Explore the work <ArrowDown className="ui-icon" aria-hidden="true" /></Link>
    </div>
  </section>;
}
