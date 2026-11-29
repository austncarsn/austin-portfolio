import { Link } from "react-router-dom";
import { CONTACT_EMAIL } from "../lib/contact";

type LinkItem = { label: string; href: string; internal?: boolean };

const links: LinkItem[] = [
  { label: "Playbook", href: "/playbook", internal: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/austncarsn/" },
  { label: "GitHub", href: "https://github.com/austncarsn" },
  { label: "Email", href: `mailto:${CONTACT_EMAIL}` },
];

const capabilities = [
  "AI product prototyping",
  "Prompt engineering",
  "Design systems",
  "Frontend interfaces",
];

const processSteps = ["Discover", "Design", "Build", "Polish"];

export default function Footer(): JSX.Element {
  return (
    <footer className="site-footer-v2">
      <div className="sfv2-feature-grid">
        <section
          className="sfv2-panel sfv2-panel--capabilities"
          aria-labelledby="footer-capabilities"
        >
          <p className="sfv2-panel-label">Capabilities</p>
          <h2 id="footer-capabilities" className="sfv2-panel-heading">
            Interface systems for strange, useful tools.
          </h2>
          <ul className="sfv2-token-list">
            {capabilities.map((capability) => (
              <li key={capability}>{capability}</li>
            ))}
          </ul>
        </section>

        <section className="sfv2-panel sfv2-panel--process" aria-labelledby="footer-process">
          <p className="sfv2-panel-label">Process</p>
          <h2 id="footer-process" className="sfv2-panel-heading">
            From rough signal to polished web object.
          </h2>
          <ol className="sfv2-process">
            {processSteps.map((step, index) => (
              <li key={step}>
                <span>{(index + 1).toString().padStart(2, "0")}</span>
                {step}
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className="sfv2-panel sfv2-panel--about" aria-labelledby="footer-about">
          <p className="sfv2-panel-label">About</p>
          <h2 id="footer-about" className="sfv2-panel-heading">
            austin carson builds refined interfaces, AI tools, and visual systems.
          </h2>
          <p className="sfv2-panel-copy">
            A portfolio of experiments, practical products, and design artifacts shaped with
            editorial restraint, AI native workflows, and a little surreal texture.
          </p>
          <img
            src="/assets/images/shrimp-frame.webp"
            alt=""
            className="sfv2-about-art"
            loading="lazy"
            decoding="async"
          />
        </section>
      </div>

      <div className="sfv2-cta-band">
        <div className="sfv2-cta-copy">
          <p className="sfv2-cta-label">Let's build</p>
          <p className="sfv2-cta-line">
            Something strange,
            <br />
            polished, and useful.
          </p>
        </div>

        <address className="sfv2-contact">
          <span>Get in touch</span>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Resume request — austincarson.dev")}`}
          >
            Resume available on request
          </a>
        </address>
      </div>



      <div className="sfv2-bottom">
        <div className="sfv2-bottom-left">
          <img src="/assets/images/simple-syrup-logo.svg" alt="" className="sfv2-foot-flower" loading="lazy" decoding="async" />
          <div className="sfv2-bottom-copy">
          <p>© {new Date().getFullYear()} austin carson</p>
          <p>Design engineer</p>
          <p>AI prompt engineer</p>
          <p>Creative technologist</p>
        </div>
      </div>

        <nav className="sfv2-links" aria-label="Footer links">
          {links.map((link: LinkItem) => {
            if (link.internal) {
              return (
                <Link key={link.label} to={link.href} className="sfv2-link">
                  {link.label}
                </Link>
              );
            }
            return (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                className="sfv2-link"
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
