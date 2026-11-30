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
  const [scrolled, setScrolled] = useState(false);
  const { count } = useCart();
  const { restaurant } = useSite();
  const path = usePath();

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  // Home page er upore header transparent, scroll korle solid.
  const clear = path === '/' && !scrolled && !open;

  return (
    <header className={`header${path === '/' ? ' on-home' : ''}${clear ? ' is-clear' : ''}`}>
      <div className="wrap header-row">
        <Link to="/" className="brand">
          <strong>Star Kabab</strong>
          <span>& Restaurant, since {restaurant.established}</span>
        </Link>
        <nav id="site-nav" className={open ? 'nav is-open' : 'nav'} aria-label="Main">
          {links.map(([to, label]) => (
            <Link key={to} to={to} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <a className="nav-phone" href={`tel:${restaurant.phoneLink}`}>{restaurant.phone}</a>
        </nav>
        <div className="header-actions">
          <Link to="/cart" className="btn btn-primary">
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
