import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PowderShelfSystem from './shelf/PowderShelfSystem';
import GazpachoJourney from './GazpachoJourney';
import './hero.css';

export default function Hero() {
  return <section className="home-intro" aria-labelledby="home-title">
    <div className="hero-identity">
      <h1 className="projected-title" id="home-title">austin carson</h1>
      <p className="hero-role">I work in a pathology lab in Missoula. I also make tools, type, and short films.</p>
    </div>
    <div className="hero-shelf-column">
      <div className="hero-shelves" role="img" aria-label="Austin's studio shelves hold a crystal banana, a sky-blue candle, a panda bear figurine, and Gazpacho, a cowboy hamster.">
        <PowderShelfSystem />
        <img className="shelf-object shelf-crystal" src="/assets/shelf/crystal-banana.webp" width="225" height="223" alt="" />
        <img className="shelf-object shelf-candle" src="/assets/shelf/sky-blue-candle.webp" width="71" height="306" alt="" />
        <img className="shelf-object shelf-bear" src="/assets/shelf/panda-bear.webp" width="221" height="264" alt="" />
        <GazpachoJourney />
      </div>
      <Link className="text-link hero-work-link" to="/work">Explore the work <ArrowRight className="ui-icon" aria-hidden="true" /></Link>
    </div>
  </section>;
}
