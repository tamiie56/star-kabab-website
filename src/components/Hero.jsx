import { useEffect, useState } from 'react';
import { Link } from '../lib/router.jsx';
import { useSite } from '../lib/site.jsx';
import { heroSlides } from '../lib/photos.js';
import { reducedMotion } from '../lib/motion.js';
import OpenStatus from './OpenStatus.jsx';
import Photo from './Photo.jsx';
import Price from './Price.jsx';

const SLIDE_MS = 6000;
// Chulha theke uthe asha agun er kona. [left %, delay s, duration s, size px]
const embers = [
  [6, 0, 7, 4], [14, 2.5, 9, 3], [23, 1, 6, 5], [31, 4, 8, 3], [42, 0.6, 10, 4], [51, 3.2, 7, 3],
  [58, 1.8, 9, 5], [66, 5, 6.5, 3], [73, 0.3, 8.5, 4], [81, 2.1, 7.5, 3], [89, 4.4, 9.5, 5], [95, 1.4, 8, 3],
];

export default function Hero() {
  const { restaurant, menu } = useSite();
  const dishes = menu.flatMap((c) => c.items);
  const slides = [
    ...(restaurant.heroPhoto ? [{ photo: restaurant.heroPhoto }] : []),
    ...heroSlides,
  ];
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !reducedMotion());
  const active = index % slides.length;
  const dish = dishes.find((d) => d.id === slides[active].dishId);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setTimeout(() => setIndex(active + 1), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [active, playing]);

  return (
    <section className={playing ? 'hero' : 'hero is-paused'}>
      <div className="hero-media">
        {slides.map((s, i) => (
          <div key={s.photo} className={i === active ? 'slide is-active' : 'slide'}>
            <Photo src={s.photo} loading="eager" />
          </div>
        ))}
      </div>
      <div className="embers" aria-hidden="true">
        {embers.map(([left, delay, duration, size]) => (
          <i key={left} style={{ left: `${left}%`, width: size, height: size, animationDelay: `${delay}s`, animationDuration: `${duration}s` }} />
        ))}
      </div>

      <div className="wrap hero-content">
        <p className="hero-meta">
          <OpenStatus /> <span lang="bn">{restaurant.nameBn}</span>
        </p>
        <h1>
          <span><b>Fire, rice</b></span>
          <span><b>and Old Dhaka</b></span>
          <span><b className="gold">since {restaurant.established}</b></span>
        </h1>
        <p className="hero-text">Kacchi biryani, kabab from the grill and slow cooked mutton. Eat with us or order to your door.</p>
        <div className="actions">
          <Link to="/menu" className="btn btn-primary btn-lg">Order food</Link>
          <Link to="/reserve" className="btn btn-ghost btn-lg">Reserve a table</Link>
        </div>
      </div>

      <div className="wrap hero-foot">
        <div className="slide-tabs" role="group" aria-label="Choose a slide">
          {slides.map((s, i) => (
            <button key={s.photo} type="button" aria-pressed={i === active} aria-label={`Slide ${i + 1}`} onClick={() => setIndex(i)}>
              <i />
            </button>
          ))}
          <button type="button" className="pause" onClick={() => setPlaying(!playing)}>
            {playing ? 'Pause' : 'Play'}
          </button>
        </div>
        {dish && (
          <Link to="/menu" className="now-showing" key={dish.id}>
            <span>{dish.name}</span>
            <Price dish={dish} />
          </Link>
        )}
      </div>
    </section>
  );
}
