import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { films, orderedProjects, pieces, text } from './data';
import { Footer, SiteHeader } from './parts';
import Contact from './pages/Contact';
import { Films, Piece, Shop } from './pages/Exhibits';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Shrimps from './pages/Shrimps';
import TypePage from './pages/Type';
import { ProjectReport, Work } from './pages/Work';
import './specimen.css';

const BIO = 'Austin Carson is a design engineer in Missoula, Montana: two typefaces named after lab stains, interfaces, prompt systems and short films.';
const TITLES: Record<string, string> = { '/work': 'Work', '/type': 'Eosin and Hematoxylin', '/shrimps': 'Shrimps', '/films': 'Films', '/shop': 'The Accents', '/contact': 'Contact' };

function PageMeta(): null {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const project = orderedProjects.find(p => pathname === `/work/${p.slug}`);
    const piece = pieces.find(p => pathname === `/shop/${p.slug}`);
    const title = project?.title || piece?.name || TITLES[pathname];
    document.title = title ? `${title} | Austin Carson` : 'Austin Carson | Design engineer and type';
    const description = project ? text(project.summary) : piece ? text(piece.description) : pathname === '/films' ? `${films.length} AI-generated films and visual experiments.` : BIO;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    const url = `https://austincarson.dev${pathname === '/' ? '/' : pathname.replace(/\/$/, '')}`;
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', url);
    if (hash) {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' }));
    } else {
      window.scrollTo({ top: 0, left: 0 });
    }
  }, [pathname, hash]);
  return null;
}

export default function App(): JSX.Element {
  return (
    <BrowserRouter>
      <PageMeta />
      <a className="skip" href="#main">Skip to content</a>
      <div className="page">
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/:projectId" element={<ProjectReport />} />
            <Route path="/type" element={<TypePage />} />
            <Route path="/shrimps" element={<Shrimps />} />
            <Route path="/films" element={<Films />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/shop/:slug" element={<Piece />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<Navigate to="/contact" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
