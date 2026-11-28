import KababArt from './KababArt.jsx';
import OpenStatus from './OpenStatus.jsx';
import { restaurant } from '../data/restaurant.js';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div>
          <h1>
            Star Kabab
            <span>&amp; Restaurant</span>
          </h1>
          <p className="hero-bn" lang="bn">{restaurant.nameBn}</p>
          <p className="hero-text">
            Kacchi, kebab and leg roast in Dhaka since {restaurant.established}. Come for
            breakfast, stay for dinner.
          </p>
          <div className="actions">
            <a className="btn btn-yellow" href="#menu">See the menu</a>
            <a className="btn btn-line" href="#branches">Find a branch</a>
          </div>
          <OpenStatus />
        </div>
        <KababArt />
      </div>
    </section>
  );
}
