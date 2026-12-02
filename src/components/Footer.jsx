import { Link } from '../lib/router.jsx';
import { useSite } from '../lib/site.jsx';

export default function Footer() {
  const { restaurant } = useSite();
  return (
    <footer className="footer">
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
      <p className="footer-word" lang="bn" aria-hidden="true">স্টার কাবাব</p>
      <div className="wrap footer-base">
        <p>© {new Date().getFullYear()} {restaurant.name}</p>
        {restaurant.isDemo && <p>Demo website, not the official site. Information comes from public listings.</p>}
        <p>Food photos are illustrative. <Link to="/photo-credits">Photo credits</Link></p>
      </div>
    </footer>
  );
}
