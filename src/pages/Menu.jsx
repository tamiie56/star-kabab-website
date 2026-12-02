import { useEffect, useState } from 'react';
import { useSite } from '../lib/site.jsx';
import { useCart } from '../lib/cart.jsx';
import { Link } from '../lib/router.jsx';
import { taka } from '../lib/format.js';
import { banners } from '../lib/photos.js';
import AddButton from '../components/AddButton.jsx';
import PageTitle from '../components/PageTitle.jsx';
import Photo from '../components/Photo.jsx';
import Price from '../components/Price.jsx';
import Reveal from '../components/Reveal.jsx';

export default function Menu() {
  const { menu } = useSite();
  const { count, total } = useCart();
  const [query, setQuery] = useState('');
  const [current, setCurrent] = useState(menu[0]?.id);
  const search = query.trim().toLowerCase();

  const groups = menu
    .map((c) => ({
      ...c,
      items: c.items.filter((i) => `${i.name} ${i.nameBn}`.toLowerCase().includes(search)),
    }))
    .filter((c) => c.items.length > 0);

  // Scroll er sathe sidebar e current category highlight hoy.
  useEffect(() => {
    const update = () => {
      const passed = [...document.querySelectorAll('.menu-group')].filter((el) => el.getBoundingClientRect().top < 240);
      setCurrent(passed.at(-1)?.id ?? menu[0]?.id);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [menu, search]);

  const jump = (id) => document.getElementById(id)?.scrollIntoView();

  return (
    <>
      <PageTitle video="skewers" photo={banners.menu} title="Menu" text="Add dishes to your cart and order for delivery or takeaway." />
      <div className="wrap menu-layout">
        <aside className="menu-tools">
          <input
            type="search"
            aria-label="Search the menu"
            placeholder="Search dishes"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="chips">
            {groups.map((c) => (
              <button key={c.id} type="button" aria-current={c.id === current ? 'true' : undefined} onClick={() => jump(c.id)}>
                {c.label}
              </button>
            ))}
          </div>
        </aside>

        <div>
          {groups.length === 0 && <p>No dish matches “{query}”. Try a shorter word.</p>}
          {groups.map((c) => (
            <section key={c.id} id={c.id} className="menu-group">
              <h2>{c.label}</h2>
              <ul>
                {c.items.map((dish) => (
                  <Reveal as="li" key={dish.id} className={`dish${dish.photo ? ' has-photo' : ''}${dish.available ? '' : ' is-off'}`}>
                    {dish.photo && <div className="dish-photo"><Photo src={dish.photo} /></div>}
                    <div className="dish-info">
                      <h3>{dish.name}{dish.other && <sup> †</sup>}</h3>
                      {dish.nameBn && <p className="bn" lang="bn">{dish.nameBn}</p>}
                      {dish.description && <p>{dish.description}</p>}
                      <div className="buy"><Price dish={dish} /><AddButton dish={dish} /></div>
                    </div>
                  </Reveal>
                ))}
              </ul>
            </section>
          ))}
          <p className="fine">
            Prices come from online delivery listings for the Banani branch. † marks a price listed for the
            Bangshal branch. “From” means other portions may cost more. Please confirm when you order.
          </p>
        </div>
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
