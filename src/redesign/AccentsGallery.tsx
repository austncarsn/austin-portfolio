import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SectionHeading from './SectionHeading';
import StudioMark from './StudioMark';

export default function AccentsGallery({ children }: { children: ReactNode }) {
  const gallery = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const track = gallery.current;
    if (!track) return;
    function updateEdges() {
      if (!track) return;
      setAtStart(track.scrollLeft <= 2);
      setAtEnd(track.scrollWidth - track.clientWidth - track.scrollLeft <= 2);
    }
    const observer = new ResizeObserver(updateEdges);
    observer.observe(track);
    track.addEventListener('scroll', updateEdges, { passive: true });
    updateEdges();
    return () => {
      observer.disconnect();
      track.removeEventListener('scroll', updateEdges);
    };
  }, []);

  function advance(direction: number) {
    const track = gallery.current;
    const card = track?.firstElementChild;
    if (!track || !card) return;
    const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
    track.scrollBy({ left: direction * step });
  }

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const track = event.currentTarget;
    switch (event.key) {
      case 'ArrowLeft': advance(-1); break;
      case 'ArrowRight': advance(1); break;
      case 'Home': track.scrollTo({ left: 0 }); break;
      case 'End': track.scrollTo({ left: track.scrollWidth }); break;
      default: return;
    }
    event.preventDefault();
  }

  return <>
    <div className="accents-heading">
      <SectionHeading id="shop-heading" title="The Accents" detail={<span className="collection-imprint"><StudioMark name="selvedge" /><span>Studio mockups. Inquiries by email.</span></span>} />
      <div className="accents-controls">
        <button type="button" aria-label="Previous piece" aria-controls="accents-gallery" aria-disabled={atStart} onClick={() => !atStart && advance(-1)}><ArrowLeft className="ui-icon" aria-hidden="true" /></button>
        <button type="button" aria-label="Next piece" aria-controls="accents-gallery" aria-disabled={atEnd} onClick={() => !atEnd && advance(1)}><ArrowRight className="ui-icon" aria-hidden="true" /></button>
      </div>
    </div>
    <div ref={gallery} id="accents-gallery" className="accents-gallery" role="region" aria-label="Browse the studio pieces" tabIndex={0} onKeyDown={navigate}>{children}</div>
  </>;
}
