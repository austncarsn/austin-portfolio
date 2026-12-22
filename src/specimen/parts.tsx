import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';

const NAV = [
  { to: '/work', label: 'Work' },
  { to: '/type', label: 'Type' },
  { to: '/films', label: 'Films' },
  { to: '/contact', label: 'Contact' },
];

export function Requisition(): JSX.Element {
  return (
    <header className="req">
      <div>
        <span className="label">Requisition</span>
        <Link className="req-name" to="/">Austin Carson</Link>
      </div>
      <div className="small">
        <span className="label">Submitting practice</span>
        Design engineering, type, AI systems
      </div>
      <div className="small">
        <span className="label">Location</span>
        Missoula, Montana
      </div>
      <nav className="req-nav" aria-label="Main">
        {NAV.map(item => <NavLink key={item.to} to={item.to}>{item.label}</NavLink>)}
      </nav>
    </header>
  );
}

export function PartHead({ id, title, detail }: { id?: string; title: string; detail?: ReactNode }): JSX.Element {
  return (
    <div className="part-head">
      <h2 id={id}>{title}</h2>
      {detail && <span className="small">{detail}</span>}
    </div>
  );
}

export function Footer(): JSX.Element {
  return (
    <footer className="footer label">
      <span>&copy; 2026 Austin Carson</span>
      <span>Set in Eosin and Hematoxylin</span>
      <span>End of report</span>
    </footer>
  );
}

export interface CassetteProps {
  id: string;
  color: string;
  status: string;
  title: string;
  description: string;
  tools: string;
  href?: string;
  image?: string;
  headingLevel?: 'h2' | 'h3';
}

export function Cassette({ id, color, status, title, description, tools, href, image, headingLevel = 'h3' }: CassetteProps): JSX.Element {
  const Heading = headingLevel;
  const internal = href && href.startsWith('/') && !href.startsWith('/exhibits/');
  const titleNode = !href ? title : internal ? <Link to={href}>{title}</Link> : <a href={href}>{title}</a>;
  return (
    <li className="cassette">
      <div className={`cassette-block${image ? ' has-image' : ''}`} style={{ background: color }} data-id={id} aria-hidden="true">
        {image && <img src={image} alt="" loading="lazy" decoding="async" />}
      </div>
      <div className="cassette-meta label"><span>Gross description</span><span>{status}</span></div>
      <Heading className="title-m">{titleNode}</Heading>
      <p className="body">{description}</p>
      <span className="cassette-tools label">{tools}</span>
    </li>
  );
}

export function Back({ to, children }: { to: string; children: ReactNode }): JSX.Element {
  return <Link className="back label" to={to}>{children}</Link>;
}
