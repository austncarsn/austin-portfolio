import { useEffect, useRef, useState } from 'react';
import './gazpacho.css';

export default function GazpachoJourney() {
  const scene = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const [arrived, setArrived] = useState(false);
  const [journey, setJourney] = useState(0);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    if (scene.current) observer.observe(scene.current);
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReduced(media.matches);
    const updateVisibility = () => setHidden(document.hidden);
    media.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => { observer.disconnect(); media.removeEventListener('change', updateMotion); document.removeEventListener('visibilitychange', updateVisibility); };
  }, []);
  const running = !paused && !reduced && visible && !hidden && !arrived;
  return <figure ref={scene} className="gazpacho-journey" data-running={running} data-arrived={arrived} data-reduced={reduced} aria-label="Gazpacho, a cowboy hamster, walking through the desert toward his farm">
    <div className="desert-stage" aria-hidden="true">
      <svg className="desert-horizon" viewBox="0 0 1200 160" preserveAspectRatio="none" fill="none">
        <path d="M0 114 80 97 148 100 205 76 255 76 278 98 352 108 439 91 490 93 530 112 646 100 735 113 842 94 910 96 1010 115 1110 97 1200 107V160H0Z" className="desert-mesa" />
        <path d="M0 137Q180 112 345 140T680 135T1000 140T1200 132V160H0Z" className="desert-sand" />
        <path d="M0 150Q230 140 445 151T830 149T1200 148" className="desert-track" />
      </svg>
      <svg className="desert-cactus" viewBox="0 0 70 90" fill="none"><path d="M34 82V20a7 7 0 0 1 14 0v62M34 55H22a8 8 0 0 1-8-8V35a5 5 0 0 1 10 0v8h10M48 42h10a6 6 0 0 0 6-6V25" stroke="currentColor" strokeWidth="5" strokeLinecap="round" /><path d="M18 85h40" stroke="currentColor" strokeWidth="2" /></svg>
      <svg className="desert-farm" viewBox="0 0 180 150" fill="none">
        <path d="M14 139H174" className="farm-outline" />
        <path d="M45 74 89 43 132 74V137H45Z" className="farm-wall" />
        <path d="M39 75 89 37 139 75" className="farm-roof" />
        <path d="M77 137V94H103V137M77 94l26 43M103 94l-26 43" className="farm-outline" />
        <path d="M59 84h12v15H59zM110 84h12v15h-12z" className="farm-window" />
        <path d="M17 137 24 55 32 137M18 123h13M20 104h9M22 84h5" className="farm-outline" />
        <circle cx="25" cy="45" r="4" className="farm-window" />
        <path d="m25 38-3-17 7 2-2 15m5 7 17-3-2 7-15-2m-7 5 3 17-7-2 2-15m-5-7L1 48l2-7 15 2" className="farm-outline" />
        <path d="M135 136v-22m16 22v-22m16 22v-22m-32 8h32" className="farm-outline" />
      </svg>
      <div className="gazpacho-route"><div key={journey} className="gazpacho-traveler" onAnimationEnd={event => { if (event.animationName === 'gazpacho-travel') setArrived(true); }}><div className="gazpacho-sprite" /></div></div>
    </div>
    <figcaption className="journey-caption"><span>Gazpacho’s way home</span>{!reduced && <button type="button" onClick={() => {
      if (arrived) { setArrived(false); setPaused(false); setJourney(value => value + 1); }
      else setPaused(value => !value);
    }}>{arrived ? 'Walk again' : paused ? 'Resume Gazpacho' : 'Pause Gazpacho'}</button>}</figcaption>
  </figure>;
}
