import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Link, matchPath, Navigate, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { ABOUT_PARAGRAPHS, CONTACT_EMAIL, editorialText as text, inquiryHref, pieces, type Piece } from './content';
import { ArrowLeft, ArrowUpRight, Mail, Moon, Sun } from 'lucide-react';
import './styles.css';
import Hero from './Hero';
import { setPageMetadata } from './metadata';
import VideoLibrary from './VideoLibrary';
import AccentsGallery from './AccentsGallery';
import PageNavigation from './PageNavigation';
import { destinations } from './destinations';
import StudioMark from './StudioMark';

const Projects = lazy(() => import('./Projects').catch(() => ({ default: ProjectsUnavailable })));

function ProjectsUnavailable() {
  const { pathname, search } = useLocation();
  useEffect(() => { setPageMetadata('Projects'); }, []);
  return <div className="page-intro not-found">
    <h1>PROJECTS</h1>
    <p role="alert">The projects could not load. Check your connection and try again.</p>
    <a className="text-link" href={pathname + search}>Reload this page</a>
  </div>;
}

function PageBehavior() {
  const { pathname: path, hash, state } = useLocation();
  const pathname = path.replace(/\/$/, '') || '/';
  const returnSlug = pathname === '/work' ? state?.returnSlug : undefined;
  const previous = useRef<string>();

  useEffect(() => {
    if (pathname === '/films') document.documentElement.dataset.exhibit = 'films';
    else delete document.documentElement.dataset.exhibit;
    const url = `https://austincarson.dev${pathname}`;
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', url);

    // Project metadata lives with the lazy-loaded catalog.
    if (!matchPath('/work/:projectId?', pathname)) {
      const piece = pieces.find(item => pathname === `/shop/${item.slug}`);
      const titles: Record<string, string> = {
        '/': 'Studio', '/films': 'Theater', '/shop': 'The Accents', '/about': 'About', '/contact': 'Contact',
      };
      setPageMetadata(piece?.name || titles[pathname], pathname === '/films'
        ? 'AI-generated films, visual experiments, and imagined worlds by austin carson.'
        : piece?.description);
    }
  }, [pathname]);

  useEffect(() => {
    // Editing search parameters must not pull focus out of the search box.
    if (previous.current === pathname + hash) return;
    const frame = requestAnimationFrame(() => {
      const anchor = hash ? document.getElementById(hash.slice(1)) : null;
      const row = returnSlug ? document.getElementById(`slide-${returnSlug}`) : null;
      const target = anchor || row || document.querySelector<HTMLElement>('main');
      if (previous.current) target?.focus({ preventScroll: true });
      if (anchor) anchor.scrollIntoView();
      else if (row) row.scrollIntoView({ block: 'center' });
      else window.scrollTo(0, 0);
      previous.current = pathname + hash;
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, returnSlug]);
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
  return <div className="site-header-wrap"><header ref={header} className="site-header shell">
    <Link className="brand-icon" to="/" aria-label="austin carson home"><StudioMark name="counterform" /></Link>
    <nav aria-label="Main navigation">
      {destinations.slice(1).map(page => <NavLink key={page.path} to={page.path}>{page.label}</NavLink>)}
    </nav>
    {pathname !== '/films' && <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}>{dark ? <Sun className="ui-icon" aria-hidden="true" /> : <Moon className="ui-icon" aria-hidden="true" />}</button>}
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
      <Link className="text-link" to="/work">View projects <ArrowUpRight className="ui-icon" aria-hidden="true" /></Link>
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
  if (['#projects', '#selected-work', '#project-index'].includes(hash)) return <Navigate replace to={'/work' + search} />;
  const page = destinations.slice(1).find(item => item.path.slice(1) === hash.slice(1));
  return page ? <Navigate replace to={page.path + search} /> : <Hero />;
}

function ProjectsRedirect() {
  const { search, hash } = useLocation();
  return <Navigate replace to={{ pathname: '/work', search, hash }} />;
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
      <Route path="/projects" element={<ProjectsRedirect />} />
      <Route path="/work/:projectId?" element={
        <Suspense fallback={<p role="status">Loading projects…</p>}>
          <Projects notFound={<NotFound />} />
        </Suspense>
      } />
      <Route path="/films" element={<VideoLibrary />} />
      <Route path="/shop" element={<ShopSection />} />
      <Route path="/shop/:slug" element={<PiecePage />} />
      <Route path="/about" element={<AboutSection />} />
      <Route path="/contact" element={<ContactSection />} />
      <Route path="*" element={<NotFound />} />
    </Routes></PageNavigation><Footer />
  </BrowserRouter>;
}
