import { restaurant } from '../data/restaurant.js';

export default function About() {
  return (
    <section id="story" className="section story">
      <div className="wrap story-grid">
        <p className="year">{restaurant.established}</p>
        <div>
          <h2>From Thatari Bazar to all over Dhaka</h2>
          <p>
            Star Kabab started in {restaurant.established}. From its home in {restaurant.origin}, it
            has grown into a chain with branches in Wari, Dhanmondi, Banani, Karwan Bazar, Farmgate
            and more.
          </p>
          <p>
            In 2015 it won Best Bangladeshi Restaurant at The Daily Star’s Foodiez Choice Awards.
          </p>
          <p className="rating">
            <strong>{restaurant.rating.score} / 5</strong> from {restaurant.rating.count} reviews.{' '}
            <span>{restaurant.rating.source} (Banani).</span>
          </p>
        </div>
      </div>
    </section>
  );
}
