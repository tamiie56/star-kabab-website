import { useState } from 'react';
import { menu } from '../data/menu.js';

export default function MenuBoard() {
  const [active, setActive] = useState(menu[0].id);
  const [query, setQuery] = useState('');
  const search = query.trim().toLowerCase();

  // Search korle shob category theke result dekhabe, na hole selected category.
  const groups = search
    ? menu
        .map((c) => ({ ...c, items: c.items.filter((i) => i.name.toLowerCase().includes(search)) }))
        .filter((c) => c.items.length > 0)
    : menu.filter((c) => c.id === active);

  return (
    <section id="menu" className="section menu-section">
      <div className="wrap">
        <h2>Menu and prices</h2>
        <label className="search">
          <span>Search a dish</span>
          <input
            type="search"
            value={query}
            placeholder="Kacchi, naan, lassi"
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="tabs" role="group" aria-label="Menu categories">
          {menu.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={!search && c.id === active}
              onClick={() => {
                setActive(c.id);
                setQuery('');
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="board" aria-live="polite">
          {groups.length === 0 && (
            <p>No dish matches “{query}”. Try a shorter word, or pick a category above.</p>
          )}
          {groups.map((c) => (
            <div key={c.id}>
              <h3>{c.label}</h3>
              <ul className="price-list">
                {c.items.map((i) => (
                  <li key={i.name}>
                    <span className="item-name">
                      {i.name}
                      {i.other && <sup>†</sup>}
                    </span>
                    <span className="leader" aria-hidden="true" />
                    <span className="item-price">
                      {i.from && <small>from </small>}৳{i.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="fine">
          Prices are from online delivery listings for the Banani branch. † marks Bangshal branch
          prices. Dine-in prices may differ, so please confirm at the counter.
        </p>
      </div>
    </section>
  );
}
