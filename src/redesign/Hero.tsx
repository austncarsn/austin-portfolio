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

  useEffect(() => {
    if (reduced) hero.current?.style.setProperty('--hero-offset', '0px');
    if (!running) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!hero.current) return;
      const offset = Math.max(-16, Math.min(16, -hero.current.getBoundingClientRect().top * .045));
      hero.current.style.setProperty('--hero-offset', offset.toFixed(2) + 'px');
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [running, reduced]);

  return <section ref={hero} className="home-intro" aria-labelledby="home-title" data-running={running} data-reduced={reduced}>
    <div className="hero-mist" aria-hidden="true"><span /><span /></div>
    <div className="hero-copy">
      <p className="eyebrow">Independent portfolio & studio</p>
      <h1 id="home-title">austin carson</h1>
      <div className="intro-bottom">
        <p>Design engineer working with<br className="desktop-break" /> interfaces, prompts, and visual systems.</p>
        <Link className="text-link" to="/#work">Explore the work <ArrowDown className="ui-icon" aria-hidden="true" /></Link>
      </div>
    </div>
    <div className="hero-objects">
      <div className="hero-shelves" role="img" aria-label="Three-tier white powder-coated shelves with thin red front edges"><PowderShelfSystem /></div>
      <GazpachoJourney />
    </div>
    {!reduced && <button className="hero-motion-toggle" type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused}>
      {paused ? <Play className="ui-icon" aria-hidden="true" /> : <Pause className="ui-icon" aria-hidden="true" />}
      {paused ? 'Resume atmosphere' : 'Pause atmosphere'}
    </button>}
  </section>;
}
