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
          <BackgroundVideo name="roast" slot="footer" />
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
      <div className="footer-wordbox" aria-hidden="true">
        {fire && <BackgroundVideo name="flames" slot="footer-word" />}
        <p className="footer-word" lang="bn">স্টার কাবাব</p>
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
