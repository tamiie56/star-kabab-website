import { useEffect, useState } from 'react';
import { Link, usePath } from '../lib/router.jsx';
import { useCart } from '../lib/cart.jsx';
import { useSite } from '../lib/site.jsx';
import OpenStatus from './OpenStatus.jsx';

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
    <>
      <div className="topbar">
        <div className="wrap">
          <p><OpenStatus /> Banani, {restaurant.hoursLabel}</p>
          <a href={`tel:${restaurant.phoneLink}`}>{restaurant.phone}</a>
        </div>
      </div>
      <header className="header">
        <div className="wrap header-row">
          <Link to="/" className="brand">
            <strong>Star Kabab</strong>
            <span>Since {restaurant.established}</span>
          </Link>
          <nav id="site-nav" className={open ? 'nav is-open' : 'nav'} aria-label="Main">
            {links.map(([to, label]) => (
              <Link key={to} to={to} onClick={() => setOpen(false)}>{label}</Link>
            ))}
          </nav>
          <div className="header-actions">
            <Link to="/cart" className="btn btn-primary">
              Cart{count > 0 && <b className="badge">{count}</b>}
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
    </>
  );
}
