import { Link } from 'react-router-dom';
import { ArrowDown } from 'lucide-react';
import PowderShelfSystem from './shelf/PowderShelfSystem';
import GazpachoJourney from './GazpachoJourney';
import './hero.css';

export default function Hero() {
  return <section className="home-intro" aria-labelledby="home-title">
    <div className="hero-identity">
      <p className="eyebrow hero-eyebrow">INDEPENDENT PORTFOLIO &amp; STUDIO</p>
      <h1 id="home-title">austin carson</h1>
    </div>
    <p className="hero-role">Design engineer working with interfaces, prompts, and visual systems.</p>
    <div className="hero-shelf-column">
      <div className="hero-shelves">
        <div role="img" aria-label="Three-tier white powder-coated shelves with thin red front edges"><PowderShelfSystem /></div>
        <GazpachoJourney />
      </div>
      <Link className="text-link hero-work-link" to="/#work">Explore the work <ArrowDown className="ui-icon" aria-hidden="true" /></Link>
    </div>
  </section>;
}
