import { useEffect, useRef, useState } from 'react';
import './gazpacho.css';

export default function GazpachoJourney() {
  const scene = useRef<HTMLDivElement>(null);
  const [running, setRunning] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (settled || !scene.current) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    const update = () => setRunning(inView && !document.hidden && !motion.matches);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    observer.observe(scene.current);
    motion.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, [settled]);

  return <div ref={scene} className="gazpacho-journey" aria-hidden="true" data-running={running && !settled} data-settled={settled}>
    <div className="gazpacho-sprite" onAnimationEnd={event => {
      if (event.animationName === 'gazpacho-settle') setSettled(true);
    }} />
  </div>;
}
