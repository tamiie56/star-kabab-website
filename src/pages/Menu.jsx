import { useState } from 'react';
import { useSite } from '../lib/site.jsx';
import { useCart } from '../lib/cart.jsx';
import { Link } from '../lib/router.jsx';
import { taka } from '../lib/format.js';
import AddButton from '../components/AddButton.jsx';
import Price from '../components/Price.jsx';
import Photo from '../components/Photo.jsx';
import Reveal from '../components/Reveal.jsx';
import { categoryPhotos } from '../lib/photos.js';
import { banners } from '../lib/photos.js';
import PageTitle from '../components/PageTitle.jsx';

export default function Menu() {
  const { menu } = useSite();
  const { count, total } = useCart();
  const [query, setQuery] = useState('');
  const search = query.trim().toLowerCase();

  const groups = menu
    .map((c) => ({
      ...c,
      items: c.items.filter((i) => `${i.name} ${i.nameBn}`.toLowerCase().includes(search)),
    }))
    .filter((c) => c.items.length > 0);

  const jump = (id) => document.getElementById(id)?.scrollIntoView();

  return (
    <>
      <PageTitle photo={banners.menu} title="Menu" text="Add dishes to your cart and order for delivery or takeaway." />
      <div className="menu-tools">
        <div className="wrap">
          <input
            type="search"
            aria-label="Search the menu"
            placeholder="Search dishes"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="chips">
            {groups.map((c) => (
              <button key={c.id} type="button" onClick={() => jump(c.id)}>{c.label}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap section">
        {groups.length === 0 && <p>No dish matches “{query}”. Try a shorter word.</p>}
        {groups.map((c) => (
          <section key={c.id} id={c.id} className="menu-group">
            <Reveal className="group-head">
              <Photo src={categoryPhotos[c.id]} />
              <h2>{c.label}</h2>
            </Reveal>
            <ul>
              {c.items.map((dish) => (
                <li key={dish.id} className={dish.available ? 'dish' : 'dish is-off'}>
                  {dish.photo && <Photo src={dish.photo} />}
                  <div className="dish-info">
                    <h3>{dish.name}{dish.other && <sup> †</sup>}</h3>
                    {dish.description && <p>{dish.description}</p>}
                    <Price dish={dish} />
                  </div>
                  <AddButton dish={dish} />
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="fine">
          Prices come from online delivery listings for the Banani branch. † marks a price listed for the
          Bangshal branch. “From” means other portions may cost more. Please confirm when you order.
        </p>
      </div>

      {count > 0 && (
        <Link to="/cart" className="cart-bar">
          <span>{count} {count === 1 ? 'item' : 'items'}, {taka(total)}</span>
          <strong>View cart</strong>
        </Link>
      )}
    </>
  );
}
