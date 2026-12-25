import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CONTACT_EMAIL } from './content';
import PowderShelfSystem from './shelf/PowderShelfSystem';
import GazpachoJourney from './GazpachoJourney';
import './hero.css';

export default function Hero() {
  return <section className="home-intro" aria-labelledby="home-title">
    <div className="hero-identity">
      <h1 id="home-title">austin carson</h1>
      <p className="hero-role">I work in a pathology lab in Missoula, Montana. In my studio, I build tools for the web, design typefaces, and make short films.</p>
      <div className="hero-links">
        <Link className="hero-work-link" to="/work">View projects <ArrowRight className="ui-icon" aria-hidden="true" /></Link>
        <a className="text-link" href={`mailto:${CONTACT_EMAIL}`}>Get in touch <ArrowUpRight className="ui-icon" aria-hidden="true" /></a>
      </div>
    </div>
    <div className="studio-alcove">
      <div className="hero-shelves" role="img" aria-label="Austin's studio shelves hold a crystal banana, a sky-blue candle, a panda bear figurine, and Gazpacho, a cowboy hamster.">
        <PowderShelfSystem />
        <img className="shelf-object shelf-crystal" src="/assets/shelf/crystal-banana.webp" width="225" height="223" alt="" />
        <img className="shelf-object shelf-candle" src="/assets/shelf/sky-blue-candle.webp" width="71" height="306" alt="" />
        <img className="shelf-object shelf-bear" src="/assets/shelf/panda-bear.webp" width="221" height="264" alt="" />
        <GazpachoJourney />
      </div>
    </div>
  </section>;
}
