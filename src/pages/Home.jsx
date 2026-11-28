import { Link } from '../lib/router.jsx';
import { useSite } from '../lib/site.jsx';
import AddButton from '../components/AddButton.jsx';
import Price from '../components/Price.jsx';

export default function Home() {
  const { restaurant, menu, branches } = useSite();
  const featured = menu.flatMap((c) => c.items).filter((i) => i.featured).slice(0, 6);
  const { heroPhoto } = restaurant;

  return (
    <>
      <section
        className={heroPhoto ? 'hero has-photo' : 'hero'}
        style={heroPhoto ? { backgroundImage: `url(${heroPhoto})` } : undefined}
      >
        <div className="wrap hero-inner">
          <div>
            <p className="hero-bn" lang="bn">{restaurant.nameBn}</p>
            <h1>Kacchi and kabab, served in Dhaka since {restaurant.established}</h1>
            <p>From breakfast paratha to a late dinner of leg roast. Eat in, take away or order to your door.</p>
            <div className="actions">
              <Link to="/menu" className="btn btn-primary">Order food</Link>
              <Link to="/reserve" className="btn btn-ghost">Reserve a table</Link>
            </div>
          </div>
          {!heroPhoto && featured.length > 0 && (
            <div className="hero-list">
              <h2>House favourites</h2>
              <ul>
                {featured.slice(0, 4).map((dish) => (
                  <li key={dish.id}><span>{dish.name}</span><Price dish={dish} /></li>
                ))}
              </ul>
              <Link to="/menu">All dishes and prices</Link>
            </div>
          )}
        </div>
      </section>

      <div className="facts">
        <dl className="wrap">
          <div><dt>{restaurant.established}</dt><dd>Started at {restaurant.origin}</dd></div>
          <div><dt>{branches.length}</dt><dd>Branch addresses across Dhaka</dd></div>
          <div><dt>{restaurant.rating.score} / 5</dt><dd>{restaurant.rating.count} Google reviews of Banani, via DhakaEats</dd></div>
        </dl>
      </div>

      {featured.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <h2>From our kitchen</h2>
              <Link to="/menu">See the full menu</Link>
            </div>
            <ul className="features">
              {featured.map((dish) => (
                <li key={dish.id}>
                  {dish.photo && <img src={dish.photo} alt={dish.name} loading="lazy" />}
                  <div className="feature-body">
                    <h3>{dish.name}</h3>
                    {dish.nameBn && <p className="bn" lang="bn">{dish.nameBn}</p>}
                    <p>{dish.description}</p>
                    <div className="buy">
                      <Price dish={dish} />
                      <AddButton dish={dish} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section heritage">
        <div className="wrap split">
          <h2>A Dhaka dining room for six decades</h2>
          <div>
            <p>
              Star Kabab began in {restaurant.established}. Its home is {restaurant.origin}, and today its
              tables are spread across the city, from Wari to Banani.
            </p>
            <p>In 2015 it won Best Bangladeshi Restaurant at The Daily Star’s Foodiez Choice Awards.</p>
            <Link to="/about">Read about us</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <h2>Find us in Banani</h2>
            <p>{restaurant.address}</p>
            <div className="actions">
              <a className="btn btn-primary" href={restaurant.mapUrl} target="_blank" rel="noreferrer">Get directions</a>
              <Link to="/branches" className="btn btn-outline">All branches</Link>
            </div>
          </div>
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
