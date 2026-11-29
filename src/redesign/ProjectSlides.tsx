import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Minus, Plus, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getProjectScreenshots, type Project } from '../data/projects';
import { editorialText, featuredSlugs, orderedProjects } from './content';
import { EMBED_URLS } from './projectEmbeds';
import ProjectThumbnail from './ProjectThumbnail';
import './project-slides.css';

const orderedSlugs = orderedProjects.map(project => project.slug);

function OpenProject({ project, onClose }: { project: Project; onClose: () => void }) {
  const embedUrl = EMBED_URLS[project.slug] === project.liveUrl ? project.liveUrl : undefined;
  const [preview, setPreview] = useState(!embedUrl);
  const [waiting, setWaiting] = useState(Boolean(embedUrl));
  const [slow, setSlow] = useState(false);
  const image = getProjectScreenshots(project)[0];
  useEffect(() => {
    if (preview || !waiting) return;
    const timer = window.setTimeout(() => setSlow(true), 12000);
    return () => window.clearTimeout(timer);
  }, [preview, waiting]);
  return <div className="slide-open-content">
    <div className="slide-notes">
      <p className="eyebrow">{project.category}</p>
      <p className="slide-summary">{editorialText(project.summary)}</p>
      <Link className="text-link" to={`/work/${project.slug}`}>Read case study <ArrowRight className="ui-icon" aria-hidden="true" /></Link>
    </div>
    <div className="slide-viewer">
      <div className="slide-toolbar">
        <span className="viewer-label">{preview ? 'Project preview' : 'Live app'}</span>
        <div className="viewer-actions">
          {embedUrl && <button type="button" onClick={() => { setPreview(value => !value); setWaiting(true); setSlow(false); }}>{preview ? 'Show live app' : 'View preview'}</button>}
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Open app <span className="visually-hidden">in a new tab</span><ArrowUpRight className="ui-icon" aria-hidden="true" /></a>}
          <button type="button" onClick={onClose} aria-label={`Close ${project.title}`}>Close <X className="ui-icon" aria-hidden="true" /></button>
        </div>
      </div>
      {!preview && embedUrl ? <>
        {waiting && <p className="frame-message" role="status">{slow ? 'Taking longer than expected. Open the app in a new tab or view the preview.' : 'Opening app…'}</p>}
        <iframe className="project-frame" src={embedUrl} title={`${project.title} live app`} referrerPolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-forms allow-downloads allow-popups allow-popups-to-escape-sandbox" onLoad={() => setWaiting(false)} onError={() => setPreview(true)} />
      </> : <div className="slide-preview">
        {image ? <img src={image} alt={project.screenshotAlt || `${project.title} interface preview`} width="1440" height="1000" /> : <div className="slide-preview-empty"><span className="eyebrow">Project documentation</span><p>{project.title}</p><span>Explore the project notes.</span></div>}
      </div>}
      {project.liveUrl && !embedUrl && <p className="frame-message">This app opens in a separate tab.</p>}
      {!preview && <p className="frame-help">App not displaying? <button type="button" onClick={() => setPreview(true)}>View the preview</button> or use “open app”.</p>}
    </div>
  </div>;
}

export default function ProjectSlides({ items, standalone }: { items: Project[]; standalone: boolean }) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const Heading = standalone ? 'h3' : 'h4';
  function close(slug: string) {
    setActiveSlug(null);
    buttons.current.get(slug)?.focus({ preventScroll: true });
  }
  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = (event.key === 'ArrowDown' || event.key === 'ArrowRight') ? (index + 1) % items.length : (event.key === 'ArrowUp' || event.key === 'ArrowLeft') ? (index + items.length - 1) % items.length : event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : null;
    if (next === null) return;
    event.preventDefault();
    buttons.current.get(items[next].slug)?.focus();
  }
  return <ul className="slide-library" aria-labelledby="project-index-title" onKeyDown={event => {
    if (event.key === 'Escape' && activeSlug) { event.preventDefault(); close(activeSlug); }
  }}>{items.map((project, index) => {
    const open = activeSlug === project.slug;
    const image = getProjectScreenshots(project)[0];
    const number = String(orderedSlugs.indexOf(project.slug) + 1).padStart(2, '0');
    return <li className="project-slide" key={project.slug} data-open={open} data-featured={featuredSlugs.includes(project.slug)}>
      <Heading className="slide-heading"><button className="slide-trigger" type="button" id={`slide-${project.slug}`} aria-expanded={open} aria-controls={`slide-panel-${project.slug}`} aria-labelledby={`slide-title-${project.slug}`} ref={element => { if (element) buttons.current.set(project.slug, element); else buttons.current.delete(project.slug); }} onKeyDown={event => moveFocus(event, index)} onClick={() => setActiveSlug(open ? null : project.slug)}>
        <span className="slide-paper">
          <span className="slide-catalog"><span className="slide-number">{number}</span><span>{project.category}</span></span>
          <span className="slide-title" id={`slide-title-${project.slug}`}>{project.title}</span>
          <span className="slide-description">{editorialText(project.summary)}</span>
          <span className="slide-action" aria-hidden="true">{open ? 'Close preview' : 'Open preview'} <span>{open ? <Minus className="ui-icon" /> : <Plus className="ui-icon" />}</span></span>
        </span>
        <span className="slide-glass" aria-hidden="true">
          {image ? <span className="slide-specimen"><ProjectThumbnail src={image} featured={featuredSlugs.includes(project.slug)} /></span> : <span className="slide-specimen slide-specimen-type">{project.category}</span>}
        </span>
      </button></Heading>
      <div id={`slide-panel-${project.slug}`} className="slide-panel" role="region" aria-labelledby={`slide-title-${project.slug}`} hidden={!open}>
        {open && <>
          <OpenProject project={project} onClose={() => close(project.slug)} />
          {items.length > 1 && <nav className="slide-pagination" aria-label="Browse project cases">
            <button type="button" onClick={() => { const previous = items[(index + items.length - 1) % items.length]; setActiveSlug(previous.slug); buttons.current.get(previous.slug)?.focus(); }}><ArrowLeft className="ui-icon" aria-hidden="true" />Previous case</button>
            <span>{index + 1} / {items.length}</span>
            <button type="button" onClick={() => { const next = items[(index + 1) % items.length]; setActiveSlug(next.slug); buttons.current.get(next.slug)?.focus(); }}>Next case<ArrowRight className="ui-icon" aria-hidden="true" /></button>
          </nav>}
        </>}
      </div>
    </li>;
  })}</ul>;
}
