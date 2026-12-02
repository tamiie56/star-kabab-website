import { useSite } from '../lib/site.jsx';
import { banners } from '../lib/photos.js';
import Photo from '../components/Photo.jsx';
import Reveal from '../components/Reveal.jsx';
import PageTitle from '../components/PageTitle.jsx';

export default function About() {
  const { restaurant } = useSite();
  const facts = [
    ['Service', restaurant.services],
    ['Meals', restaurant.meals],
    ['Payment at Banani', restaurant.payments],
    ['Good to know', restaurant.extras],
  ];

  return (
    <>
      <PageTitle video="flames" photo={banners.about} title="About us" />
      <div className="wrap section split">
        <div>
          <h2>Since {restaurant.established}</h2>
          <p>
            Star Kabab started in {restaurant.established} and is based in {restaurant.origin}. Over the years
            it has become a chain with branches in many parts of Dhaka.
          </p>
          <p>In 2015 it won Best Bangladeshi Restaurant at The Daily Star’s Foodiez Choice Awards.</p>
          <p>
            Our Banani branch holds a {restaurant.rating.score} out of 5 rating from {restaurant.rating.count} reviews
            ({restaurant.rating.source}).
          </p>
        </div>
        <Reveal>
          <Photo src={banners.story} alt="Cook preparing food at an outdoor grill" className="story-photo" />
        </Reveal>
        <dl className="info">
          {facts.map(([title, list]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{list.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}
