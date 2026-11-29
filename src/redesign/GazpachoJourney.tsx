import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import images from './optimized-images.json';
import './gazpacho.css';

type Activity = 'idle' | 'nod' | 'wave' | 'inspect' | 'look';
const animations: Record<Activity, { row: number; frames: number; step: number }> = {
  idle: { row: 0, frames: 1, step: 300 },
  nod: { row: 0, frames: 6, step: 300 },
  wave: { row: 3, frames: 4, step: 340 },
  inspect: { row: 8, frames: 6, step: 340 },
  look: { row: 6, frames: 6, step: 340 },
};
type Actor = { activity: Activity; elapsed: number; duration: number; frame: number };
const initialActor = (): Actor => ({ activity: 'idle', elapsed: 0, duration: 4000, frame: 0 });
const between = (minimum: number, maximum: number) => minimum + Math.random() * (maximum - minimum);

function nextActivity(actor: Actor): Actor {
  if (actor.activity !== 'idle') return { ...initialActor(), duration: between(5000, 9000) };
  // The original nod, hat tip, and idle gestures keep both feet in the same place.
  const gestures: Activity[] = ['nod', 'nod', 'nod', 'wave', 'inspect', 'look'];
  const activity = gestures[Math.floor(Math.random() * gestures.length)];
  const animation = animations[activity];
  return { activity, elapsed: 0, duration: animation.frames * animation.step, frame: 0 };
}

export default function GazpachoJourney() {
  const scene = useRef<HTMLElement>(null);
  const actor = useRef<Actor>(initialActor());
  const [pose, setPose] = useState<Actor>(initialActor);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .15 });
    if (scene.current) observer.observe(scene.current);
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

  const running = !paused && !reduced && visible && !hidden;
  useEffect(() => {
    if (!running) return;
    let timer = 0;
    let previous = performance.now();
    const schedule = () => {
      const current = actor.current;
      const animation = animations[current.activity];
      const remaining = current.duration - current.elapsed;
      // Idle artwork needs no frame updates. Gestures wake only at a sprite boundary.
      const delay = animation.frames === 1 ? remaining : Math.min(remaining, animation.step - current.elapsed % animation.step);
      timer = window.setTimeout(tick, Math.max(1, delay));
    };
    const tick = () => {
      const now = performance.now();
      const delta = now - previous;
      previous = now;
      let current = { ...actor.current, elapsed: actor.current.elapsed + delta };
      if (current.elapsed >= current.duration) current = nextActivity(current);
      const animation = animations[current.activity];
      current.frame = Math.floor(current.elapsed / animation.step) % animation.frames;
      if (current.activity !== actor.current.activity || current.frame !== actor.current.frame) setPose(current);
      actor.current = current;
      schedule();
    };
    schedule();
    return () => {
      window.clearTimeout(timer);
      // Keep progress when paused; hidden-tab time never advances the gesture.
      actor.current.elapsed = Math.min(actor.current.duration, actor.current.elapsed + performance.now() - previous);
    };
  }, [running]);

  const displayed = reduced ? initialActor() : pose;
  const animation = animations[displayed.activity];
  return <figure ref={scene} className="gazpacho-journey" data-running={running} data-activity={displayed.activity} data-frame={displayed.frame} data-reduced={reduced} aria-label="Gazpacho, a cowboy hamster, resting above the portfolio introduction">
    <div className="gazpacho-stage" aria-hidden="true"><div className="gazpacho-sprite" style={{ backgroundImage: `url('${images.gazpacho}')`, backgroundPosition: (-displayed.frame * 96) + 'px ' + (-animation.row * 104) + 'px' }} /></div>
    <figcaption className="journey-caption">
      <span>Gazpacho</span>
      {!reduced && <button type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? 'Resume Gazpacho' : 'Pause Gazpacho'} aria-pressed={paused}>
        {paused ? <Play className="ui-icon" aria-hidden="true" /> : <Pause className="ui-icon" aria-hidden="true" />}
      </button>}
    </figcaption>
  </figure>;
}
