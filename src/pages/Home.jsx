import { Link } from '../lib/router.jsx';
import { useSite } from '../lib/site.jsx';
import { banners, categoryPhotos } from '../lib/photos.js';
import CountUp from '../components/CountUp.jsx';
import Hero from '../components/Hero.jsx';
import Photo from '../components/Photo.jsx';
import Reveal from '../components/Reveal.jsx';
import Showcase from '../components/Showcase.jsx';

export default function Home() {
  const { restaurant, menu, branches } = useSite();
  const withPhoto = menu.flatMap((c) => c.items).filter((i) => i.photo);
  // Featured dish age, tarpor onno photo wala dish.
  const showcase = [...withPhoto].sort((a, b) => b.featured - a.featured).slice(0, 7);
  const names = menu.flatMap((c) => c.items.slice(0, 3)).map((d) => d.name);
  const categories = menu.filter((c) => categoryPhotos[c.id]);

  const openCategory = (id) => setTimeout(() => document.getElementById(id)?.scrollIntoView(), 60);

  return (
    <>
      <Hero />

      <div className="tape" aria-hidden="true">
        {['yellow', 'green'].map((tone) => (
          <div key={tone} className={`tape-row ${tone}`}>
            <p>
              {[...names, ...names].map((n, i) => <span key={`${n}-${i}`}>{n}</span>)}
            </p>
          </div>
        ))}
      </div>

      {showcase.length > 0 && <Showcase title="Straight from our kitchen" dishes={showcase} />}

      <section className="section kinds">
        <div className="wrap">
          <Reveal className="section-head">
            <h2>Pick your craving</h2>
            <Link to="/menu" className="btn btn-red">See the full menu</Link>
          </Reveal>
          <ul>
            {categories.map((c) => (
              <li key={c.id}>
                <Link to="/menu" onClick={() => openCategory(c.id)}>
                  <Photo src={categoryPhotos[c.id]} />
                  <span><strong>{c.label}</strong><small>{c.items.length} dishes</small></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section story">
        <div className="wrap split">
          <Reveal className="collage">
            <Photo src={banners.story} alt="Cook working at an outdoor grill" />
            <Photo src={banners.stats} alt="Skewers cooking over charcoal" />
            <span className="stamp">Since<b>{restaurant.established}</b></span>
          </Reveal>
          <Reveal delay={120}>
            <h2>It started in Thatari Bazar</h2>
            <p>
              Star Kabab began in {restaurant.established}. Today its tables are spread across Dhaka,
              from Wari to Banani.
            </p>
            <p>In 2015 it won Best Bangladeshi Restaurant at The Daily Star’s Foodiez Choice Awards.</p>
            <dl className="numbers">
              <div><dt><CountUp to={branches.length} /></dt><dd>branch addresses in Dhaka</dd></div>
              <div>
                <dt><CountUp to={restaurant.rating.score} decimals={1} /></dt>
                <dd>out of 5 from {restaurant.rating.count} Google reviews of Banani, via DhakaEats</dd>
              </div>
            </dl>
            <Link to="/about" className="btn btn-outline">Read about us</Link>
          </Reveal>
        </div>
      </section>

      <section className="visit">
        <div className="wrap split">
          <Reveal>
            <h2>Table ready in Banani</h2>
            <p>{restaurant.address}</p>
            <p>Every day, {restaurant.hoursLabel}</p>
            <p className="big-phone"><a href={`tel:${restaurant.phoneLink}`}>{restaurant.phone}</a></p>
            <div className="actions">
              <Link to="/reserve" className="btn btn-yellow">Reserve a table</Link>
              <a className="btn btn-ghost" href={restaurant.mapUrl} target="_blank" rel="noreferrer">Get directions</a>
            </div>
          </Reveal>
          <iframe
            title="Map of the Banani branch"
            className="map"
            loading="lazy"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(`Star Kabab ${restaurant.address}`)}&output=embed`}
          />
        </div>
      </section>
    </>
  );
}
