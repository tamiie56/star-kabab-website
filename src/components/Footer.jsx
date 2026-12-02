import { Link } from '../lib/router.jsx';
import { useSite } from '../lib/site.jsx';
import BackgroundVideo, { videoAllowed } from './BackgroundVideo.jsx';
import Embers from './Embers.jsx';

export default function Footer() {
  const { restaurant } = useSite();
  const fire = videoAllowed();
  return (
    <footer className={fire ? 'footer has-fire' : 'footer'}>
      {fire && (
        <div className="footer-fire" aria-hidden="true">
          <BackgroundVideo name="skewers" slot="footer" />
        </div>
      )}
      <div className="wrap footer-grid">
        <div>
          <img className="footer-logo" src="/logo-mark-white.png" alt="" width="72" height="72" loading="lazy" />
          <p className="footer-brand">{restaurant.name}</p>
          <p lang="bn">{restaurant.nameBn}</p>
        </div>
        <div>
          <h2>Banani</h2>
          <p>{restaurant.address}</p>
          <p><a href={`tel:${restaurant.phoneLink}`}>{restaurant.phone}</a></p>
        </div>
        <div>
          <h2>Hours</h2>
          <p>Every day<br />{restaurant.hoursLabel}</p>
        </div>
        <nav aria-label="Footer">
          <h2>Explore</h2>
          <Link to="/menu">Menu</Link>
          <Link to="/reserve">Reserve a table</Link>
          <Link to="/branches">Branches</Link>
          <a href={restaurant.facebookUrl} target="_blank" rel="noreferrer">Facebook</a>
        </nav>
      </div>
      <svg className="footer-svg" aria-hidden="true" focusable="false">
        <symbol id="flame-shape" viewBox="0 0 100 160">
          <path d="M50 4C58 34 92 56 88 100 86 138 62 156 50 156 34 156 10 138 12 100 14 74 30 62 36 44 40 56 46 60 48 66 52 48 44 28 50 4Z" fill="#e8301a" />
          <path d="M52 40C58 62 80 78 76 106 74 132 60 146 50 146 38 146 24 132 26 108 28 90 40 82 44 68 48 78 52 80 54 84 56 70 48 56 52 40Z" fill="#ff8a1a" />
          <path d="M50 84C56 98 66 108 64 124 62 138 56 142 50 142 42 142 36 136 36 124 36 110 46 102 50 84Z" fill="#ffe14d" />
        </symbol>
      </svg>
      <div className="footer-wordbox" aria-hidden="true">
        <div className="deal" lang="bn">
          <span className="deal-line" data-text="স্টার">স্টার</span>
          <span className="deal-line" data-text="কাবাব">কাবাব</span>
          {['l1', 'l2', 'r1', 'r2'].map((side) => (
            <svg key={side} className={`deal-flame ${side}`} viewBox="0 0 100 160"><use href="#flame-shape" /></svg>
          ))}
        </div>
      </div>
      <Embers />
      <div className="wrap footer-base">
        <p className="footer-legal">
          <Link to="/privacy">Privacy Policy</Link>
          <span aria-hidden="true">/</span>
          <Link to="/terms">Terms &amp; Condition</Link>
        </p>
        <p>© {new Date().getFullYear()} Reserved by {restaurant.name}.</p>
        <p>System Design &amp; Developed By : <b>Reganto IT Solution</b></p>
      </div>
    </footer>
  );
}
