import { restaurant } from '../data/restaurant.js';

const facts = [
  ['Service', restaurant.services],
  ['Meals', restaurant.meals],
  ['Payment', restaurant.payments],
  ['Good to know', restaurant.extras],
];

export default function Visit() {
  return (
    <section id="visit" className="section visit">
      <div className="wrap visit-grid">
        <div>
          <h2>Visit or call us in Banani</h2>
          <address>{restaurant.address}</address>
          <p>Open every day, {restaurant.hoursLabel}</p>
          <p className="phone">
            <a href={`tel:${restaurant.phoneLink}`}>{restaurant.phone}</a>
          </p>
          <div className="actions">
            <a className="btn btn-yellow" href={restaurant.mapUrl} target="_blank" rel="noreferrer">
              Get directions
            </a>
            <a className="btn btn-line" href={restaurant.facebookUrl} target="_blank" rel="noreferrer">
              Facebook page
            </a>
          </div>
        </div>
        <dl>
          {facts.map(([title, list]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{list.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
