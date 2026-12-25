import { useEffect, useRef, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { destinations } from './destinations';

const interactive = 'a, button, input, select, textarea, summary, video, audio, iframe, [contenteditable]:not([contenteditable="false"]), [role="slider"], [role="tablist"], [data-page-swipe="off"]';
function canTurn(target: EventTarget | null, main: HTMLElement) {
  if (!(target instanceof Element) || target.closest(interactive) || window.getSelection()?.toString()) return false;
  for (let node: Element | null = target; node && node !== main; node = node.parentElement) {
    if (node.scrollWidth > node.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(node).overflowX)) return false;
  }
  return true;
}

export default function PageNavigation({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const main = useRef<HTMLElement>(null);
  const current = destinations.findIndex(page => page.path === (pathname.replace(/\/$/, '') || '/'));
  const previous = useRef(current);
  const wheel = useRef({ last: 0, distance: 0, turned: false });

  useEffect(() => {
    const node = main.current;
    const prior = previous.current;
    previous.current = current;
    if (!node || current < 0) return;
    const motion = prior >= 0 && prior !== current && !matchMedia('(prefers-reduced-motion: reduce)').matches
      ? node.animate([{ transform: `translateX(${current > prior ? 20 : -20}px)`, opacity: .86 }, { transform: 'none', opacity: 1 }], { duration: 180, easing: 'ease-out' })
      : undefined;
    let start: { x: number; y: number; id: number } | undefined;
    function onStart(event: TouchEvent) {
      start = undefined;
      const point = event.touches[0];
      if (event.touches.length === 1 && canTurn(event.target, node!) && point.clientX >= 24 && point.clientX <= window.innerWidth - 24) {
        start = { x: point.clientX, y: point.clientY, id: point.identifier };
      }
    }
    function onMove(event: TouchEvent) {
      if (!start) return;
      const point = event.touches[0];
      if (event.touches.length !== 1 || (Math.abs(point.clientY - start.y) > 16 && Math.abs(point.clientY - start.y) > Math.abs(point.clientX - start.x))) start = undefined;
    }
    function cancel() { start = undefined; }
    function onEnd(event: TouchEvent) {
      const from = start;
      start = undefined;
      if (!from || event.touches.length || !canTurn(event.target, node!)) return;
      const point = Array.from(event.changedTouches).find(touch => touch.identifier === from.id);
      if (!point) return;
      const dx = point.clientX - from.x;
      if (Math.abs(dx) < 60 || Math.abs(dx) < 1.8 * Math.abs(point.clientY - from.y)) return;
      const next = destinations[current + (dx < 0 ? 1 : -1)];
      if (next) navigate(next.path);
    }
    function onWheel(event: WheelEvent) {
      if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) <= 2 * Math.abs(event.deltaY) || !canTurn(event.target, node!)) return;
      const gesture = wheel.current;
      const now = performance.now();
      // Ignore momentum from the same trackpad swipe after the next route loads.
      if (now - gesture.last > (gesture.turned ? 500 : 220)) { gesture.distance = 0; gesture.turned = false; }
      gesture.last = now;
      if (gesture.turned) { event.preventDefault(); return; }
      const next = destinations[current + Math.sign(event.deltaX)];
      if (!next) return;
      event.preventDefault();
      gesture.distance += event.deltaX * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerWidth : 1);
      if (Math.abs(gesture.distance) < 90) return;
      gesture.turned = true;
      navigate(next.path);
    }
    node.addEventListener('touchstart', onStart, { passive: true });
    node.addEventListener('touchmove', onMove, { passive: true });
    node.addEventListener('touchend', onEnd, { passive: true });
    node.addEventListener('touchcancel', cancel);
    node.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      motion?.cancel();
      node.removeEventListener('touchstart', onStart);
      node.removeEventListener('touchmove', onMove);
      node.removeEventListener('touchend', onEnd);
      node.removeEventListener('touchcancel', cancel);
      node.removeEventListener('wheel', onWheel);
    };
  }, [current, navigate]);

  return <main id="main-content" className="shell" ref={main} tabIndex={-1}>{children}</main>;
}
