import { useEffect, useState, type CSSProperties } from 'react';
import { Pause, Play } from 'lucide-react';
import './falling-hot-dog.css';

type Drop = { position: number; duration: number; size: number; tilt: number };
const randomBetween = (minimum: number, maximum: number) => minimum + Math.random() * (maximum - minimum);
const playedKey = 'portfolio-hotdog-played';
let playedWithoutStorage = false;
function hasPlayed() {
  try { return sessionStorage.getItem(playedKey) === 'true' || playedWithoutStorage; }
  catch { return playedWithoutStorage; }
}

export default function FallingHotDog() {
  const [eligible] = useState(() => !hasPlayed());
  const [finished, setFinished] = useState(false);
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [visible, setVisible] = useState(!document.hidden);
  const [paused, setPaused] = useState(() => {
    try { return localStorage.getItem('portfolio-hotdog-paused') === 'true'; }
    catch { return false; }
  });
  const [drop, setDrop] = useState<Drop | null>(null);
  const running = eligible && !finished && !reduced && !paused && visible;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReduced(media.matches);
    const updateVisibility = () => setVisible(!document.hidden);
    media.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      media.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (reduced && drop) { setDrop(null); setFinished(true); return; }
    if (!running || drop) return;
    const timer = window.setTimeout(() => {
      playedWithoutStorage = true;
      try { sessionStorage.setItem(playedKey, 'true'); } catch { /* In-memory fallback covers route changes. */ }
      setDrop({
        position: randomBetween(4, 96),
        duration: randomBetween(8, 12),
        size: randomBetween(36, 52),
        tilt: randomBetween(-18, 18),
      });
    }, randomBetween(1500, 3500));
    return () => window.clearTimeout(timer);
  }, [drop, reduced, running]);

  function toggle() {
    const next = !paused;
    setPaused(next);
    try { localStorage.setItem('portfolio-hotdog-paused', String(next)); }
    catch { /* The pause control still works without storage. */ }
  }

  if (!eligible || finished || reduced) return null;
  return <>
    <button className="hotdog-toggle" type="button" onClick={toggle} aria-pressed={paused}>
      {paused ? <Play className="ui-icon" aria-hidden="true" /> : <Pause className="ui-icon" aria-hidden="true" />}
      {paused ? 'Resume hot dog' : 'Pause hot dog'}
    </button>
    <div className="hotdog-sky" aria-hidden="true" data-running={running}>
      {drop && <img className="falling-hotdog" src="/assets/icons/hotdog-logo.png" alt="" width="128" height="128" draggable="false"
        style={{ '--drop-left': drop.position + '%', '--drop-duration': drop.duration + 's', '--drop-size': drop.size + 'px', '--drop-tilt': drop.tilt + 'deg', animationPlayState: running ? 'running' : 'paused' } as CSSProperties}
        onAnimationEnd={() => { setDrop(null); setFinished(true); }} />}
    </div>
  </>;
}
