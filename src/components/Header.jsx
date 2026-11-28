import { useState } from 'react';
import { restaurant } from '../data/restaurant.js';

const links = [
  ['#menu', 'Menu'],
  ['#story', 'Our story'],
  ['#branches', 'Branches'],
  ['#visit', 'Visit'],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="wrap header-row">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" alt="" width="36" height="36" />
          <span>Star Kabab</span>
        </a>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Sections'}
        </button>
        <nav id="site-nav" className={open ? 'nav is-open' : 'nav'}>
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="btn btn-yellow" href={`tel:${restaurant.phoneLink}`}>
            Call to order
          </a>
        </nav>
      </div>
    </header>
  );
}
