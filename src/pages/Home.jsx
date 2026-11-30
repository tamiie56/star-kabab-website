import { Link } from '../lib/router.jsx';
import { useSite } from '../lib/site.jsx';
import { banners, categoryPhotos } from '../lib/photos.js';
import AddButton from '../components/AddButton.jsx';
import CountUp from '../components/CountUp.jsx';
import Hero from '../components/Hero.jsx';
import Photo from '../components/Photo.jsx';
import Price from '../components/Price.jsx';
import Reveal from '../components/Reveal.jsx';

export default function Home() {
  const { restaurant, menu, branches } = useSite();
  const dishes = menu.flatMap((c) => c.items);
  const signatures = dishes.filter((i) => i.featured && i.photo).slice(0, 4);
  const otherFeatured = dishes.filter((i) => i.featured && !i.photo);
  const ribbon = dishes.slice(0, 40).filter((_, i) => i % 3 === 0);

  return (
    <>
      <Hero />

      <div className="ribbon" aria-hidden="true">
        <div>
          {[...ribbon, ...ribbon].map((d, i) => (
            <span key={`${d.id}-${i}`}>{d.name}</span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <Reveal className="section-head">
            <h2>The plates people come for</h2>
            <Link to="/menu" className="btn btn-outline">See the full menu</Link>
          </Reveal>
          {signatures.map((dish) => (
            <Reveal as="article" key={dish.id} className="signature">
              <div className="signature-photo"><Photo src={dish.photo} alt={dish.name} /></div>
              <div className="signature-text">
                {dish.nameBn && <p className="bn" lang="bn">{dish.nameBn}</p>}
                <h3>{dish.name}</h3>
                <p>{dish.description}</p>
                <div className="buy"><Price dish={dish} /><AddButton dish={dish} /></div>
              </div>
            </Reveal>
          ))}
          {otherFeatured.length > 0 && (
            <ul className="also">
              {otherFeatured.map((dish) => (
                <Reveal as="li" key={dish.id}>
                  <div>
                    <h3>{dish.name}</h3>
                    <p>{dish.description}</p>
                  </div>
                  <Price dish={dish} />
                  <AddButton dish={dish} />
                </Reveal>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="section categories">
        <div className="wrap">
          <Reveal><h2>What are you hungry for?</h2></Reveal>
          <ul>
            {menu.filter((c) => categoryPhotos[c.id]).map((c, i) => (
              <Reveal as="li" key={c.id} delay={i * 90}>
                <Link to="/menu" onClick={() => setTimeout(() => document.getElementById(c.id)?.scrollIntoView(), 60)}>
                  <Photo src={categoryPhotos[c.id]} />
                  <strong>{c.label}</strong>
                  <span>{c.items.length} dishes</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="stats" style={{ backgroundImage: `url(${banners.stats})` }}>
        <dl className="wrap">
          <div><dt><CountUp from={1900} to={restaurant.established} /></dt><dd>Started at {restaurant.origin}</dd></div>
          <div><dt><CountUp to={branches.length} /></dt><dd>Branch addresses across Dhaka</dd></div>
          <div><dt><CountUp to={restaurant.rating.score} decimals={1} /></dt><dd>Out of 5 from {restaurant.rating.count} Google reviews of Banani, via DhakaEats</dd></div>
        </dl>
      </section>

      <section className="section">
        <div className="wrap split">
          <Reveal><Photo src={banners.story} alt="Cook preparing food at an outdoor grill" className="story-photo" /></Reveal>
          <Reveal delay={120}>
            <h2>Six decades at the Dhaka table</h2>
            <p>
              Star Kabab began in {restaurant.established}. Its home is {restaurant.origin}, and today its
              tables are spread across the city, from Wari to Banani.
            </p>
            <p>In 2015 it won Best Bangladeshi Restaurant at The Daily Star’s Foodiez Choice Awards.</p>
            <div className="actions"><Link to="/about" className="btn btn-outline">Read about us</Link></div>
          </Reveal>
        </div>
      </section>

      <section className="visit">
        <div className="wrap split">
          <Reveal>
            <h2>Come hungry to Banani</h2>
            <p>{restaurant.address}</p>
            <p>Every day, {restaurant.hoursLabel}</p>
            <div className="actions">
              <Link to="/reserve" className="btn btn-dark">Reserve a table</Link>
              <a className="btn btn-outline" href={restaurant.mapUrl} target="_blank" rel="noreferrer">Get directions</a>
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
