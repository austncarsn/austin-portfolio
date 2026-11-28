import { AnimatePresence, motion } from "framer-motion";
import React from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { LogoWordmark } from "./LogoWordmark";
import { MoonChromeIcon, SunGlassIcon } from "./ThemeIcons";

interface SiteHeaderProps {
  dark: boolean;
  onToggle: () => void;
  onOpenContact: () => void;
}

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Work", href: "/#work" },
  { label: "Workbench", href: "/workbench" },
  { label: "Playbook", href: "/playbook" },
  { label: "History", href: "/history" },
];

export default function SiteHeader({
  dark,
  onToggle,
  onOpenContact,
}: SiteHeaderProps): React.ReactElement {
  const location = useLocation();
  const isItemActive = (href: string): boolean => {
    if (href === "/#work") return location.pathname === "/";
    return location.pathname === href || location.pathname.startsWith(`${href}/`);
  };

  return (
    <header className="site-header" role="banner">
      <div className="site-header-inner">

        {/* ── Wordmark — the name IS the logo ── */}
        <Link to="/" className="site-header-brand" aria-label="austincarson.dev — home">
          <LogoWordmark className="site-header-logo" />
          <span className="sr-only">austincarson.dev</span>
        </Link>

        {/* ── Right cluster ─────────────────────────── */}
        <div className="site-header-right">
          <nav className="site-header-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              return (
                <NavLink
                  key={item.label}
                  to={item.href}
                  aria-current={isItemActive(item.href) ? "page" : undefined}
                  className={isItemActive(item.href) ? "site-header-nav-item active" : "site-header-nav-item"}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="site-header-actions">
            <motion.button
              type="button"
              className="site-header-contact-btn"
              onClick={onOpenContact}
              aria-label="Open contact form"
              title="Start a conversation"
              whileTap={{ scale: 0.965 }}
              transition={{ type: "spring", stiffness: 720, damping: 34 }}
            >
              <svg
                className="site-header-letter-icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <rect x="3.25" y="5.5" width="17.5" height="13" rx="2.25" />
                <path className="site-header-letter-flap" d="M4.5 7 12 13l7.5-6" />
                <path d="m4.5 17 5.4-5.25M19.5 17l-5.4-5.25" />
                <circle className="site-header-letter-seal" cx="12" cy="13" r="1.45" />
              </svg>
            </motion.button>

            <motion.button
              onClick={onToggle}
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={dark}
              className="site-header-theme-btn"
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.12 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {dark ? (
                  <motion.span
                    key="sun"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.12 }}
                    style={{ display: "flex" }}
                  >
                    <SunGlassIcon size={18} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.12 }}
                    style={{ display: "flex" }}
                  >
                    <MoonChromeIcon size={18} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>

      {/* ── Mobile nav ── */}
      <nav className="site-header-mobile-nav" aria-label="Mobile navigation">
        {NAV_ITEMS.map((item) => {
          if (item.href.startsWith("/#")) {
            return (
              <a
                key={item.label}
                href={item.href}
                aria-current={isItemActive(item.href) ? "page" : undefined}
                className={isItemActive(item.href) ? "site-header-mobile-link active" : "site-header-mobile-link"}
              >
                {item.label}
              </a>
            );
          }
          return (
            <NavLink
              key={item.label}
              to={item.href}
              aria-current={isItemActive(item.href) ? "page" : undefined}
              className={isItemActive(item.href) ? "site-header-mobile-link active" : "site-header-mobile-link"}
            >
              {item.label}
            </NavLink>
          );
        })}
        <button
          type="button"
          className="site-header-mobile-link site-header-mobile-contact"
          onClick={onOpenContact}
        >
          Contact
        </button>
      </nav>
    </header>
  );
}
