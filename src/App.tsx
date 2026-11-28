import React from "react";
import { flushSync } from "react-dom";
import { Route, BrowserRouter as Router, Routes, useLocation, useParams } from "react-router-dom";
import { AISystems } from "./components/AISystems";
import { ContactModal } from "./components/ContactModal";
import Footer from "./components/Footer";
import { Hero } from "./components/Hero";
import PlaybookPage from "./components/Playbook/PlaybookPage";
import Projects from "./components/Projects";
import WorkbenchPage from "./components/WorkbenchPage";
import CaseStudy from "./components/sections/CaseStudy";
import { SiteHistory } from "./components/sections/SiteHistory";
import SiteHeader from "./components/SiteHeader";
import { projects } from "./data/projects";
import "./styles/globals.css";

function CaseStudyRoute() {
  const { projectId } = useParams<{ projectId: string }>();
  const project = projects.find(
    (p) => (p.slug ?? p.title.toLowerCase().replace(/\s+/g, "-")) === projectId
  );
  if (!project) return <p style={{ padding: "4rem" }}>Project not found.</p>;
  return <CaseStudy />;
}

function ScrollProgress(): JSX.Element {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0);
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}

function HashScroller(): null {
  const { hash, pathname } = useLocation();

  React.useEffect(() => {
    if (!hash) return;

    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(hash.slice(1));
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    return () => cancelAnimationFrame(frame);
  }, [hash, pathname]);

  return null;
}

function ScrollToTop(): null {
  const { pathname, hash } = useLocation();

  React.useEffect(() => {
    // Hash links own their own scroll target; only reset for plain route changes
    // so case-study and section navigations always start at the top.
    if (hash) return;
    window.scrollTo({ top: 0, left: 0 });
  }, [pathname, hash]);

  return null;
}

export default function App(): JSX.Element {
  // Explicit user choice wins; otherwise follow the system preference.
  // Only an explicit toggle is persisted, so "system" keeps working for
  // people who never touch the control. Mirrors the pre-paint script in
  // index.html.
  const [dark, setDark] = React.useState(() => {
    const stored = window.localStorage.getItem("theme");
    if (stored === "dark") return true;
    if (stored === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const hasExplicitChoice = React.useRef(
    window.localStorage.getItem("theme") === "dark" ||
      window.localStorage.getItem("theme") === "light"
  );

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    if (hasExplicitChoice.current) {
      window.localStorage.setItem("theme", dark ? "dark" : "light");
    }
  }, [dark]);

  // Track system preference while the user has not made an explicit choice.
  React.useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event: MediaQueryListEvent): void => {
      if (!hasExplicitChoice.current) setDark(event.matches);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  // Re-enable transitions only after the page has fully mounted and settled,
  // preventing any initial mount transition animations (like theme loading).
  React.useEffect(() => {
    const timer = setTimeout(() => {
      document.documentElement.classList.remove("theme-init");
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  const [contactOpen, setContactOpen] = React.useState(false);

  const openContact = React.useCallback(() => setContactOpen(true), []);
  const closeContact = React.useCallback(() => setContactOpen(false), []);

  const toggleTheme = () => {
    hasExplicitChoice.current = true;
    const next = !dark;
    window.localStorage.setItem("theme", next ? "dark" : "light");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || prefersReducedMotion) {
      setDark(next);
      return;
    }
    document.startViewTransition(() => {
      flushSync(() => setDark(next));
    });
  };

  return (
    <Router>
      <main className="app-shell">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <ScrollToTop />
        <HashScroller />
        <ScrollProgress />
        <SiteHeader dark={dark} onToggle={toggleTheme} onOpenContact={openContact} />
        <div id="main-content" tabIndex={-1}>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Projects />
                <AISystems />
                <Footer />
              </>
            }
          />
          <Route
            path="/work"
            element={
              <>
                <Projects />
                <Footer />
              </>
            }
          />
          <Route
            path="/work/:projectId"
            element={
              <>
                <CaseStudyRoute />
                <Footer />
              </>
            }
          />
          <Route
            path="/history"
            element={
              <>
                <SiteHistory />
                <Footer />
              </>
            }
          />
          <Route
            path="/workbench"
            element={
              <>
                <WorkbenchPage />
                <Footer />
              </>
            }
          />
          <Route
            path="/playbook"
            element={
              <>
                <PlaybookPage />
                <Footer />
              </>
            }
          />
          </Routes>
        </div>
        <ContactModal open={contactOpen} onClose={closeContact} />
      </main>
    </Router>
  );
}
