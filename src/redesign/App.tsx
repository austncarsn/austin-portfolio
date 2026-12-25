import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Link, Navigate, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { getProjectScreenshots, type Project } from '../data/projects';
import { ABOUT_PARAGRAPHS, BIO, CONTACT_EMAIL, editorialText as text, hasUnknown, inquiryHref, orderedProjects, pieces, projects, type Piece } from './content';
import { ArrowLeft, ArrowUpRight, Mail, Moon, Sun } from 'lucide-react';
import './styles.css';
import Hero from './Hero';
import WorkIndex from './WorkIndex';
import VideoLibrary from './VideoLibrary';
import AccentsGallery from './AccentsGallery';
import PageNavigation from './PageNavigation';
import { destinations } from './destinations';
import StudioMark from './StudioMark';

function PageBehavior() {
  const { pathname, hash } = useLocation();
  const firstVisit = useRef(true);
  useEffect(() => {
    if (pathname === '/films') document.documentElement.dataset.exhibit = 'films';
    else delete document.documentElement.dataset.exhibit;
    const project = projects.find(item => pathname === `/work/${item.slug}`);
    const piece = pieces.find(item => pathname === `/shop/${item.slug}`);
    const names: Record<string, string> = { '/films': 'Theater', '/work': 'Work', '/shop': 'The Accents', '/about': 'About', '/contact': 'Contact' };
    document.title = `${project?.title || piece?.name || names[pathname] || 'Studio'} | austin carson`;
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute('content', text(pathname === '/films' ? 'AI-generated films, visual experiments, and imagined worlds by austin carson.' : project?.summary || piece?.description || BIO));
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://austincarson.dev${pathname === '/' ? '/' : pathname.replace(/\/$/, '')}`);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description?.getAttribute('content') || BIO);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', `https://austincarson.dev${pathname}`);
    const frame = requestAnimationFrame(() => {
      const target = hash ? document.getElementById(hash.slice(1)) : document.querySelector<HTMLElement>('main');
      if (!firstVisit.current) target?.focus({ preventScroll: true });
      if (hash) target?.scrollIntoView();
      else window.scrollTo(0, 0);
      firstVisit.current = false;
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);
  return null;
}

function Header() {
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = header.current;
    if (!element) return;
    const updateHeight = () => document.documentElement.style.setProperty('--header-height', `${element.getBoundingClientRect().height}px`);
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(element);
    return () => { observer.disconnect(); document.documentElement.style.removeProperty('--header-height'); };
  }, []);
  const { pathname } = useLocation();
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark');
  const [explicitTheme, setExplicitTheme] = useState(() => {
    try { return ['light', 'dark'].includes(localStorage.getItem('portfolio-theme') || ''); }
    catch { return false; }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--canvas').trim());
  }, [dark, pathname]);
  useEffect(() => {
    if (explicitTheme) return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const update = () => setDark(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [explicitTheme]);
  function toggleTheme() {
    const next = !dark;
    setDark(next);
    setExplicitTheme(true);
    try { localStorage.setItem('portfolio-theme', next ? 'dark' : 'light'); } catch { /* Theme remains usable without storage. */ }
  }
  return <div className="site-header-wrap"><header ref={header} className="site-header">
    <svg className="menu-cloud" viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path vectorEffect="non-scaling-stroke" d="M44 83C20 85 5 75 5 59C5 43 17 33 34 33C40 15 61 10 77 21C93 1 122 4 138 23C154 13 174 13 187 22C205 0 240 1 259 20C274 12 294 12 309 21C331 4 362 6 380 22C407 3 440 7 455 25C470 14 495 16 507 28C525 13 553 18 561 34C580 33 595 44 595 59C595 76 579 85 559 83C541 91 519 90 504 85C465 96 433 93 411 87C377 94 341 94 314 88C274 96 235 94 210 87C174 94 142 94 114 86C88 94 61 91 44 83Z" />
    </svg>
    <Link className="brand-icon" to="/" aria-label="austin carson home"><StudioMark name="counterform" /></Link>
    <nav aria-label="Main navigation">
      {destinations.slice(1).map(page => <NavLink key={page.path} to={page.path}>{page.label}</NavLink>)}
    </nav>
    {pathname !== '/films' && <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}>{dark ? <Sun className="ui-icon" aria-hidden="true" /> : <Moon className="ui-icon" aria-hidden="true" />}<span>{dark ? 'Light' : 'Dark'}</span></button>}
  </header></div>;
}

function Footer() {
  return <footer className="site-footer shell">
    <Link to="/" className="wordmark"><StudioMark name="gazpacho" />austin carson</Link>
    <nav aria-label="Reference pages">
      <a href="/playbook">Playbook</a>
      <a href="/workbench">Workbench</a>
      <a href="/history">Site history</a>
    </nav>
    <span>2026</span>
  </footer>;
}

function PieceImage({ piece, eager = false }: { piece: Piece; eager?: boolean }) {
  return <div className={`piece-image ${piece.image ? '' : 'image-pending'}`}>
    {piece.image ? <img src={piece.image} alt={piece.alt} width="1200" height="1200" loading={eager ? 'eager' : 'lazy'} />
      : <span>Image pending review</span>}
  </div>;
}

function ShopSection() {
  return <section id="shop" className="page-section accents-page" aria-labelledby="shop-heading">
    <AccentsGallery>{pieces.map(piece => <article className="piece-card" key={piece.slug}>
      <Link className="accent-piece" to={`/shop/${piece.slug}`} aria-labelledby={`accent-${piece.slug}`}>
        <PieceImage piece={piece} />
        <div className="accent-caption"><div><h2 id={`accent-${piece.slug}`}>{piece.name}</h2><p className="finish">{piece.finish}</p></div><ArrowUpRight className="ui-icon" aria-hidden="true" /></div>
      </Link>
      <a className="text-link" href={inquiryHref(piece.name)} aria-label={`Inquire about ${piece.name}`}><Mail className="ui-icon" aria-hidden="true" />Inquire</a>
    </article>)}</AccentsGallery>
  </section>;
}

function AboutSection() {
  return <section id="about" className="page-section about-section" aria-labelledby="about-heading">
    <header className="page-intro"><h1 id="about-heading">ABOUT</h1></header>
    <div className="about-copy about-biography">
      <StudioMark name="intaglio" />
      {ABOUT_PARAGRAPHS.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <Link className="text-link" to="/work">Explore the work <ArrowUpRight className="ui-icon" aria-hidden="true" /></Link>
    </div>
  </section>;
}

function ContactSection() {
  return <section id="contact" className="page-section contact-section" aria-labelledby="contact-heading">
    <header className="page-intro"><h1 id="contact-heading">CONTACT</h1></header>
    <a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}><Mail className="ui-icon" aria-hidden="true" /><span>{CONTACT_EMAIL}</span></a>
  </section>;
}

function Home() {
  const { hash, search } = useLocation();
  const page = destinations.slice(1).find(item => item.path.slice(1) === hash.slice(1));
  return page ? <Navigate replace to={page.path + search} /> : <Hero />;
}

function TextSection({ heading, copy }: { heading: string; copy?: string }) {
  if (!copy) return null;
  return <section className="case-section"><h2>{heading}</h2><p>{text(copy)}</p></section>;
}

function ProjectNotes({ project }: { project: Project }) {
  const role = project.myRole || project.role?.join(', ') || '[unknown]';
  const unresolved = [
    { heading: 'Role', copy: hasUnknown(role) ? role : undefined },
    { heading: 'Problem', copy: hasUnknown(project.problem) ? project.problem : undefined },
    { heading: 'Outcome', copy: hasUnknown(project.outcome) ? project.outcome : undefined },
  ].filter(item => item.copy);
  if (!unresolved.length && !project.evidence && !project.sources?.length && !project.openItems?.length) return null;
  return <details className="project-notes">
    <summary>Sources and project notes</summary>
    <div className="project-notes-content">
      <p className="notes-status">Documentation under review. Unresolved details remain marked [unknown].</p>
      {unresolved.map(item => <TextSection key={item.heading} heading={item.heading} copy={item.copy} />)}
      <TextSection heading="Evidence" copy={project.evidence} />
      {project.sources?.length && <section className="case-section"><h2>Sources</h2><ul>{project.sources.map(source => <li key={source.label}>{source.url ? <a className="text-link" href={source.url} target="_blank" rel="noopener noreferrer">{source.label}<span className="visually-hidden"> in a new tab</span></a> : source.label}</li>)}</ul></section>}
      {project.openItems?.length && <section className="case-section"><h2>Open items</h2><ul>{project.openItems.map(item => <li key={item}>{text(item)}</li>)}</ul></section>}
    </div>
  </details>;
}

function ProjectPage() {
  const { projectId } = useParams();
  const project = projects.find(item => item.slug === projectId);
  if (!project) return <NotFound />;
  const images = getProjectScreenshots(project);
  const next = orderedProjects[(orderedProjects.indexOf(project) + 1) % orderedProjects.length];
  const outbound = project.liveUrl || (/^https:\/\//.test(project.url) || project.url.startsWith('/html-projects/') ? project.url : undefined);
  const knownRole = project.role?.filter(role => !hasUnknown(role));
  return <article className="detail-page">
    <Link className="text-link back-link" to="/work"><ArrowLeft className="ui-icon" aria-hidden="true" />Back to work</Link>
    <header className="detail-header">
      <p className="eyebrow">{project.category}{!project.date.startsWith('Documented') && ` / ${project.date}`}</p>
      <h1>{project.title}</h1><p className="lead">{text(project.summary)}</p>
      <p className="case-type">{project.type || project.category}{project.status && ` / ${project.status === 'In Progress' ? 'In progress' : project.status}`}</p>
      {outbound && <a className="text-link" href={outbound} target="_blank" rel="noopener noreferrer">Open project <span className="visually-hidden">in a new tab</span><ArrowUpRight className="ui-icon" aria-hidden="true" /></a>}
      {project.slug === 'signal-arcade' && <a className="text-link" href="/work/signal-arcade?view=archive">Open the interactive study <ArrowUpRight className="ui-icon" aria-hidden="true" /></a>}
    </header>
    {images[0] && <figure className={`case-hero ${project.screenshotLayouts?.[0] === 'portrait' ? 'portrait' : ''}`}><img src={images[0]} alt={project.screenshotAlt || `${project.title} interface`} /><figcaption>{text(project.screenshotCaptions?.[0] || `${project.title}. Project image from the portfolio archive.`)}</figcaption></figure>}
    <div className="case-body">
      <aside className="case-facts" aria-label="Project details"><dl>
        {Boolean(knownRole?.length) && <><dt>Role</dt><dd>{knownRole?.join(', ')}</dd></>}
        <dt>Tools</dt><dd>{project.stack?.join(', ') || '[unknown]'}</dd>
        {project.focus?.length && <><dt>Focus</dt><dd>{project.focus.join(', ')}</dd></>}
      </dl></aside>
      <div className="case-copy">
        <TextSection heading="Context" copy={project.overview || project.description} />
        <TextSection heading="Role" copy={hasUnknown(project.myRole) ? undefined : project.myRole} />
        <TextSection heading="Problem" copy={hasUnknown(project.problem) ? undefined : project.problem} />
        <TextSection heading="Approach" copy={project.approach} />
        {project.approachSteps?.length && <ol className="approach-steps">{project.approachSteps.map(step => <li key={step.title}><h3>{text(step.title)}</h3><p>{text(step.body)}</p></li>)}</ol>}
        <TextSection heading="Implementation" copy={project.engineering} />
        {project.keyDecisions?.length && <section className="case-section"><h2>Key decisions</h2><ul>{project.keyDecisions.map(decision => <li key={decision}>{text(decision)}</li>)}</ul></section>}
        <TextSection heading="Outcome" copy={hasUnknown(project.outcome) ? undefined : project.outcome} />
        <TextSection heading="Learning" copy={project.learned} />
        {project.nextImprovements?.length && <section className="case-section"><h2>Next improvements</h2><ul>{project.nextImprovements.map(item => <li key={item}>{text(item)}</li>)}</ul></section>}
        <ProjectNotes key={project.slug} project={project} />
      </div>
    </div>
    {images.length > 1 && <section className="case-gallery" aria-label="Additional project images">{images.slice(1).map((image, index) => <figure key={image} className={project.screenshotLayouts?.[index + 1] === 'portrait' ? 'portrait' : ''}><img src={image} alt={text(project.screenshotCaptions?.[index + 1] || `${project.title}, additional view ${index + 2}`)} loading="lazy" /><figcaption>{text(project.screenshotCaptions?.[index + 1] || `${project.title}, view ${index + 2}`)}</figcaption></figure>)}</section>}
    <nav className="next-project" aria-label="Next project"><span className="eyebrow">Next project</span><Link to={`/work/${next.slug}`}>{next.title}<ArrowUpRight className="ui-icon" aria-hidden="true" /></Link></nav>
  </article>;
}

function PiecePage() {
  const { slug } = useParams();
  const piece = pieces.find(item => item.slug === slug);
  if (!piece) return <NotFound />;
  const next = pieces[(pieces.indexOf(piece) + 1) % pieces.length];
  return <article className="detail-page">
    <Link className="text-link back-link" to="/shop"><ArrowLeft className="ui-icon" aria-hidden="true" />Back to The Accents</Link>
    <div className="piece-detail"><PieceImage piece={piece} eager /><div className="piece-description">
      <p className="eyebrow">The Accents / {piece.category}</p>
      <h1>{piece.name}</h1><p className="piece-finish">{piece.finish}</p>
      <p className="piece-story">{text(piece.description)}</p>
      <p className="piece-status">Studio mockup study.</p>
      <a className="text-link" href={inquiryHref(piece.name)}><Mail className="ui-icon" aria-hidden="true" />Inquire about {piece.name}</a>
    </div></div>
    <nav className="next-project" aria-label="Next piece"><span className="eyebrow">Next piece</span><Link to={`/shop/${next.slug}`}>{next.name}<ArrowUpRight className="ui-icon" aria-hidden="true" /></Link></nav>
  </article>;
}

function NotFound() {
  return <div className="page-intro not-found"><p className="eyebrow">404</p><h1>Page not found</h1><p>This address does not match a page.</p><Link className="text-link" to="/">Return to the portfolio</Link></div>;
}

export default function App() {
  return <BrowserRouter><PageBehavior /><a href="#main-content" className="skip-link">Skip to content</a><Header />
    <PageNavigation><Routes>
      <Route path="/" element={<Home />} />
      <Route path="/work" element={<WorkIndex />} />
      <Route path="/work/:projectId" element={<ProjectPage />} />
      <Route path="/films" element={<VideoLibrary />} />
      <Route path="/shop" element={<ShopSection />} />
      <Route path="/shop/:slug" element={<PiecePage />} />
      <Route path="/about" element={<AboutSection />} />
      <Route path="/contact" element={<ContactSection />} />
      <Route path="*" element={<NotFound />} />
    </Routes></PageNavigation><Footer />
  </BrowserRouter>;
}
