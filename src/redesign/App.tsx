import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { getProjectScreenshots, type Project } from '../data/projects';
import { ABOUT_PARAGRAPHS, BIO, CONTACT_EMAIL, editorialText as text, hasUnknown, inquiryHref, matchesProjectSearch, orderedProjects, pieces, projectFilters, projects, selectedProjects, type Piece } from './content';
import { ArrowDown, ArrowLeft, ArrowUpRight, Mail, Moon, Search, Sun, X } from 'lucide-react';
import FallingHotDog from './FallingHotDog';
import './styles.css';
import PowderShelfSystem from './shelf/PowderShelfSystem';
import ProjectSlides from './ProjectSlides';
import GazpachoJourney from './GazpachoJourney';
import VideoLibrary, { VideoPortal } from './VideoLibrary';

function PageBehavior() {
  const { pathname, hash } = useLocation();
  const firstVisit = useRef(true);
  useEffect(() => {
    if (pathname === '/films') document.documentElement.dataset.exhibit = 'films';
    else delete document.documentElement.dataset.exhibit;
    const project = projects.find(item => pathname === `/work/${item.slug}`);
    const piece = pieces.find(item => pathname === `/shop/${item.slug}`);
    const names: Record<string, string> = { '/films': 'Films', '/work': 'Work', '/shop': 'The Accents', '/about': 'About', '/contact': 'Contact' };
    document.title = `${project?.title || piece?.name || names[pathname] || 'Design engineer'} | austin carson`;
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
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', pathname === '/films' ? '#000000' : dark ? '#0B0C0E' : '#F7F7F2');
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
  return <div className="site-header-wrap"><header ref={header} className="site-header shell">
    <Link className="brand-icon" to="/" aria-label="austin carson home"><img src="/assets/icons/ac-logo-color-block.svg" alt="" width="40" height="40" /></Link>
    <nav aria-label="Main navigation">
      <NavLink to="/work">Work</NavLink>
      <NavLink to="/shop">Shop</NavLink>
      <NavLink to="/films">Films</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </nav>
    {pathname !== '/films' && <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}>{dark ? <Sun className="ui-icon" aria-hidden="true" /> : <Moon className="ui-icon" aria-hidden="true" />}{dark ? 'Light' : 'Dark'}</button>}
  </header></div>;
}

function Footer() {
  return <footer className="site-footer shell">
    <Link to="/" className="wordmark">austin carson</Link>
    <nav aria-label="Reference pages">
      <a href="/playbook">Playbook</a>
      <a href="/workbench">Workbench</a>
      <a href="/history">Site history</a>
    </nav>
    <div className="footer-settings"><FallingHotDog /><span>2026</span></div>
  </footer>;
}

function SectionHeading({ number, title, detail, id }: { number: string; title: string; detail?: string; id: string }) {
  return <div className="section-heading">
    <span className="eyebrow" aria-hidden="true">{number}</span>
    <h2 id={id}>{title}</h2>
    {detail && <p>{detail}</p>}
  </div>;
}

function WorkSection({ standalone = false }: { standalone?: boolean }) {
  const searchInput = useRef<HTMLInputElement>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const query = standalone ? searchParams.get('q') || '' : '';
  const selectedFilter = projectFilters.find(filter => standalone && filter.id === searchParams.get('category')) || projectFilters[0];
  const filtering = Boolean(query.trim()) || selectedFilter.id !== 'all';
  const ordered = standalone ? orderedProjects : selectedProjects;
  const matches = ordered.filter(project => matchesProjectSearch(project, query) && (selectedFilter.id === 'all' || selectedFilter.categories.includes(project.category)));
  function updateCategory(category: string) {
    setSearchParams(previous => {
      const next = new URLSearchParams(previous);
      if (category === 'all') next.delete('category');
      else next.set('category', category);
      return next;
    }, { replace: true });
  }
  function updateQuery(value: string) {
    setSearchParams(previous => {
      const next = new URLSearchParams(previous);
      if (value) next.set('q', value);
      else next.delete('q');
      return next;
    }, { replace: true });
  }
  return <section id="work" className={`page-section ${standalone ? 'standalone-work' : ''}`} aria-labelledby="work-heading" tabIndex={-1}>
    {standalone ? <div className="page-intro"><p className="eyebrow">Portfolio / {projects.length} projects</p><h1 id="work-heading">Work</h1><p className="lead">Interfaces, prompts, and visual systems.</p></div>
      : <SectionHeading number="01" title="Work" detail="Interfaces, prompts, and visual systems." id="work-heading" />}
    {standalone && <form className="work-search" role="search" onSubmit={event => event.preventDefault()}>
      <label htmlFor="project-query">Find a project</label>
      <div className="search-field"><Search className="ui-icon search-icon" aria-hidden="true" /><input ref={searchInput} id="project-query" type="search" value={query} onChange={event => updateQuery(event.target.value)} placeholder="Search projects, disciplines, or tools" aria-describedby="project-results" />{query && <button type="button" onClick={() => { updateQuery(''); searchInput.current?.focus(); }}><X className="ui-icon" aria-hidden="true" />Clear search</button>}</div>
      <p id="project-results" role="status">{filtering ? `${matches.length} ${matches.length === 1 ? 'project' : 'projects'} found` : `${projects.length} projects. Select a slide to open a project.`}</p>
    </form>}
    {standalone && <div className="project-filters" role="group" aria-label="Filter projects">{projectFilters.map(filter => <button key={filter.id} type="button" aria-pressed={selectedFilter.id === filter.id} onClick={() => updateCategory(filter.id)}>{filter.label}</button>)}</div>}
    <section className="project-index" id="project-index" aria-labelledby="project-index-title" tabIndex={-1}>
      <div className="index-heading">
        <div>{standalone ? <h2 className="list-heading" id="project-index-title">{filtering ? 'Filtered projects' : 'Project index'}</h2> : <h3 className="list-heading" id="project-index-title">Selected work</h3>}<p className="index-instruction">Select a slide to open a preview or live app.</p></div>
        <p className="index-count">{filtering ? matches.length : ordered.length} {(filtering ? matches.length : ordered.length) === 1 ? 'project' : 'projects'}</p>
      </div>
      {filtering && !matches.length ? <div className="search-empty"><p>No projects match these filters. Try a different category or search term.</p><button type="button" onClick={() => { setSearchParams({}, { replace: true }); searchInput.current?.focus(); }}>Reset filters</button></div> : <ProjectSlides key={`${query}:${selectedFilter.id}`} items={matches} standalone={standalone} />}
    </section>
    {!standalone && <Link className="text-link index-link" to="/work">View all {projects.length} projects <ArrowUpRight className="ui-icon" aria-hidden="true" /></Link>}
  </section>;
}

function PieceImage({ piece, eager = false }: { piece: Piece; eager?: boolean }) {
  return <div className={`piece-image ${piece.image ? '' : 'image-pending'}`}>
    {piece.image ? <img src={piece.image} alt={piece.alt} width="1200" height="1200" loading={eager ? 'eager' : 'lazy'} />
      : <span>Image pending review</span>}
  </div>;
}

function ShopSection({ standalone = false }: { standalone?: boolean }) {
  return <section id="shop" className="page-section" aria-labelledby="shop-heading" tabIndex={-1}>
    {standalone ? <div className="page-intro"><p className="eyebrow">The studio collection</p><h1 id="shop-heading">The Accents</h1><p className="lead">Portraits, florals, and ornamental studies.</p><p>Studio mockups. Inquiries by email.</p></div>
      : <SectionHeading number="03" title="The Accents" detail="Studio mockups. Inquiries by email." id="shop-heading" />}
    {standalone && <h2 className="visually-hidden">Collection</h2>}
    <div className="shop-grid">{pieces.map(piece => <article className="piece-card" key={piece.slug}>
      <Link to={`/shop/${piece.slug}`} className="image-link" tabIndex={-1} aria-hidden="true"><PieceImage piece={piece} /></Link>
      <div className="piece-meta"><h3><Link to={`/shop/${piece.slug}`}>{piece.name}</Link></h3><span>{piece.category}</span></div>
      <p className="finish">{piece.finish}</p>
      <a className="text-link" href={inquiryHref(piece.name)}><Mail className="ui-icon" aria-hidden="true" />Inquire about {piece.name}</a>
    </article>)}</div>
  </section>;
}

function AboutSection({ standalone = false }: { standalone?: boolean }) {
  return <section id="about" className="page-section about-section" aria-labelledby="about-heading" tabIndex={-1}>
    {standalone ? <div className="page-intro"><p className="eyebrow">austin carson</p><h1 id="about-heading">About</h1></div>
      : <SectionHeading number="04" title="About" id="about-heading" />}
    <div className={`about-copy ${standalone ? 'about-biography' : ''}`}>
      {standalone ? ABOUT_PARAGRAPHS.map(paragraph => <p key={paragraph}>{paragraph}</p>) : <p>{BIO}</p>}
      <Link className="text-link" to={standalone ? '/work' : '/about'}>{standalone ? 'Explore the work' : 'More about austin'} <ArrowUpRight className="ui-icon" aria-hidden="true" /></Link>
    </div>
  </section>;
}

function ContactSection({ standalone = false }: { standalone?: boolean }) {
  return <section id="contact" className="page-section contact-section" aria-labelledby="contact-heading" tabIndex={-1}>
    {standalone ? <div className="page-intro"><p className="eyebrow">Get in touch</p><h1 id="contact-heading">Contact</h1></div>
      : <SectionHeading number="05" title="Contact" id="contact-heading" />}
    <p className="contact-label">Start a conversation</p><a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}><Mail className="ui-icon" aria-hidden="true" /><span>{CONTACT_EMAIL}</span></a>
  </section>;
}

function Home() {
  return <>
    <section className="home-intro" aria-labelledby="home-title">
      <div className="hero-copy">
        <p className="eyebrow">Independent portfolio & studio</p>
        <h1 id="home-title">austin carson</h1>
        <div className="intro-bottom"><p>Design engineer working with<br className="desktop-break" /> interfaces, prompts, and visual systems.</p><Link className="text-link" to="/#work">Explore the work <ArrowDown className="ui-icon" aria-hidden="true" /></Link></div>
      </div>
      <div className="hero-shelves" role="img" aria-label="Three-tier white powder-coated shelves with thin red front edges">
        <PowderShelfSystem />
      </div>
    </section>
    <GazpachoJourney />
    <WorkSection /><VideoPortal /><ShopSection /><AboutSection /><ContactSection />
  </>;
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
    <main id="main-content" className="shell" tabIndex={-1}><Routes>
      <Route path="/" element={<Home />} />
      <Route path="/work" element={<WorkSection standalone />} />
      <Route path="/work/:projectId" element={<ProjectPage />} />
      <Route path="/films" element={<VideoLibrary />} />
      <Route path="/shop" element={<ShopSection standalone />} />
      <Route path="/shop/:slug" element={<PiecePage />} />
      <Route path="/about" element={<AboutSection standalone />} />
      <Route path="/contact" element={<ContactSection standalone />} />
      <Route path="*" element={<NotFound />} />
    </Routes></main><Footer />
  </BrowserRouter>;
}
