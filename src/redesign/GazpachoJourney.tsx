import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './gazpacho.css';

type Activity = 'idle' | 'walk-right' | 'walk-left' | 'wave' | 'hop' | 'inspect' | 'look';
const animations: Record<Activity, { row: number; frames: number; step: number }> = {
  idle: { row: 0, frames: 6, step: 240 },
  'walk-right': { row: 1, frames: 8, step: 165 },
  'walk-left': { row: 2, frames: 8, step: 165 },
  wave: { row: 3, frames: 4, step: 275 },
  hop: { row: 4, frames: 5, step: 210 },
  inspect: { row: 8, frames: 6, step: 300 },
  look: { row: 6, frames: 6, step: 300 },
};
type Actor = { activity: Activity; position: number; target: number; speed: number; elapsed: number; duration: number; frame: number };
const initialActor = (): Actor => ({ activity: 'idle', position: .2, target: .2, speed: 0, elapsed: 0, duration: 3800, frame: 0 });
const between = (minimum: number, maximum: number) => minimum + Math.random() * (maximum - minimum);

function nextActivity(actor: Actor): Actor {
  // Quiet pauses separate gestures. Walking can stop anywhere along the path.
  if (actor.activity !== 'idle') return { ...actor, activity: 'idle', speed: 0, elapsed: 0, duration: between(3500, 7500), frame: 0 };
  if (Math.random() < .52) {
    let target = Math.max(.04, Math.min(.96, actor.position + between(-.22, .22)));
    if (Math.abs(target - actor.position) < .08) target = actor.position < .5 ? Math.min(.96, actor.position + .12) : Math.max(.04, actor.position - .12);
    return { ...actor, activity: target > actor.position ? 'walk-right' : 'walk-left', target, speed: 0, elapsed: 0, duration: 0, frame: 0 };
  }
  const gestures: Activity[] = ['wave', 'inspect', 'look', 'hop'];
  const activity = gestures[Math.floor(Math.random() * gestures.length)];
  const animation = animations[activity];
  return { ...actor, activity, elapsed: 0, duration: animation.frames * animation.step, frame: 0 };
}

export default function GazpachoJourney() {
  const scene = useRef<HTMLElement>(null);
  const route = useRef<HTMLDivElement>(null);
  const traveler = useRef<HTMLDivElement>(null);
  const travelWidth = useRef(1);
  const actor = useRef<Actor>(initialActor());
  const [pose, setPose] = useState<Actor>(initialActor);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  useLayoutEffect(() => {
    const updatePosition = () => {
      travelWidth.current = Math.max(1, (route.current?.clientWidth || 200) - 96);
      const position = reduced ? .78 : actor.current.position;
      if (traveler.current) traveler.current.style.transform = `translate3d(${position * travelWidth.current}px, 0, 0)`;
    };
    updatePosition();
    const observer = new ResizeObserver(updatePosition);
    if (route.current) observer.observe(route.current);
    return () => observer.disconnect();
  }, [reduced]);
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
  const running = !paused && !reduced && visible && !hidden;
  useEffect(() => {
    if (!running) return;
    let request = 0;
    let previous = 0;
    const tick = (now: number) => {
      const delta = previous ? Math.min(now - previous, 64) : 0;
      previous = now;
      let current = { ...actor.current, elapsed: actor.current.elapsed + delta };
      if (current.activity === 'walk-left' || current.activity === 'walk-right') {
        const distance = travelWidth.current;
        const difference = current.target - current.position;
        const desiredSpeed = Math.min(18, Math.sqrt(2 * 24 * Math.abs(difference) * distance));
        const previousSpeed = current.speed;
        current.speed = Math.min(desiredSpeed, current.speed + 24 * delta / 1000);
        const step = (previousSpeed + current.speed) / 2 * delta / 1000 / distance;
        current.position += Math.sign(difference) * Math.min(Math.abs(difference), step);
        if (Math.abs(current.position - current.target) * distance < .02) {
          current.position = current.target;
          current = nextActivity(current);
        }
      } else if (current.elapsed >= current.duration) current = nextActivity(current);
      const animation = animations[current.activity];
      const frameTime = current.activity === 'idle' ? Math.max(0, current.elapsed % 4240 - 2800) : current.elapsed;
      current.frame = Math.floor(frameTime / animation.step) % animation.frames;
      // Position follows every display frame; React updates only when the pose changes.
      if (traveler.current) traveler.current.style.transform = `translate3d(${current.position * travelWidth.current}px, 0, 0)`;
      if (current.activity !== actor.current.activity || current.frame !== actor.current.frame) setPose(current);
      actor.current = current;
      request = requestAnimationFrame(tick);
    };
    request = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(request);
  }, [running]);
  const displayed = reduced ? { ...initialActor(), position: .78 } : pose;
  const animation = animations[displayed.activity];
  return <figure ref={scene} className="gazpacho-journey" data-running={running} data-activity={displayed.activity} data-frame={displayed.frame} data-reduced={reduced} aria-label="Gazpacho, a cowboy hamster, exploring the desert around his farm">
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
      <div ref={route} className="gazpacho-route"><div ref={traveler} className="gazpacho-traveler"><div className="gazpacho-sprite" style={{ backgroundPosition: `${-displayed.frame * 96}px ${-animation.row * 104}px` }} /></div></div>
    </div>
    <figcaption className="journey-caption"><span>Gazpacho, out and about.</span>{!reduced && <button type="button" onClick={() => setPaused(value => !value)}>{paused ? 'Resume Gazpacho' : 'Pause Gazpacho'}</button>}</figcaption>
  </figure>;
}
