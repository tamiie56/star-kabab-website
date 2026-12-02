import { useEffect, useState } from 'react';
import { Link, usePath } from '../lib/router.jsx';
import { useCart } from '../lib/cart.jsx';
import { useSite } from '../lib/site.jsx';

const links = [
  ['/menu', 'Menu'],
  ['/reserve', 'Reservations'],
  ['/branches', 'Branches'],
  ['/about', 'About'],
  ['/track', 'Track order'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const { restaurant } = useSite();
  const path = usePath();

  useEffect(() => setOpen(false), [path]);

  return (
    <header className="header">
      <div className="wrap header-row">
        <Link to="/" className="brand">
          <img src="/logo-mark.png" alt="" width="44" height="44" />
          <span><strong>Star Kabab</strong><small>& Restaurant</small></span>
        </Link>
        <nav id="site-nav" className={open ? 'nav is-open' : 'nav'} aria-label="Main">
          {links.map(([to, label]) => (
            <Link key={to} to={to} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <a className="nav-phone" href={`tel:${restaurant.phoneLink}`}>{restaurant.phone}</a>
        </nav>
        <div className="header-actions">
          <Link to="/cart" className="btn btn-red">
            Cart{count > 0 && <b key={count} className="badge">{count}</b>}
          </Link>
          <button
            type="button"
            className="burger"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
