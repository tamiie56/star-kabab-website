import { useEffect, useState } from 'react';
import { Link } from '../lib/router.jsx';
import { useSite } from '../lib/site.jsx';
import { heroDishIds, sized } from '../lib/photos.js';
import { reducedMotion } from '../lib/motion.js';
import AddButton from './AddButton.jsx';
import OpenStatus from './OpenStatus.jsx';
import BackgroundVideo, { videoAllowed } from './BackgroundVideo.jsx';
import Photo from './Photo.jsx';
import Price from './Price.jsx';

const SLIDE_MS = 5000;

export default function Hero() {
  const { restaurant, menu } = useSite();
  const all = menu.flatMap((c) => c.items);
  const plates = [
    ...(restaurant.heroPhoto ? [{ key: 'own', photo: restaurant.heroPhoto }] : []),
    ...heroDishIds
      .map((id) => all.find((d) => d.id === id))
      .filter((d) => d?.photo)
      .map((d) => ({ key: d.id, photo: d.photo, dish: d })),
  ];
  const [turn, setTurn] = useState(0);
  const [playing, setPlaying] = useState(() => !reducedMotion());
  const active = plates.length ? turn % plates.length : 0;
  const current = plates[active];

  useEffect(() => {
    if (!playing || plates.length < 2) return undefined;
    const timer = setTimeout(() => setTurn(active + 1), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [active, playing, plates.length]);

  // Mouse er sathe plate ektu hele.
  function tilt(e) {
    if (e.pointerType !== 'mouse' || reducedMotion()) return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', ((e.clientX - box.left) / box.width - 0.5).toFixed(3));
    e.currentTarget.style.setProperty('--my', ((e.clientY - box.top) / box.height - 0.5).toFixed(3));
  }

  return (
    <section className={videoAllowed() ? 'hero has-video' : 'hero'} onPointerMove={tilt}>
      {videoAllowed() && <BackgroundVideo name="brazier" />}
      <p className="hero-word" lang="bn" aria-hidden="true">স্টার কাবাব</p>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hero-meta"><OpenStatus /> Banani, {restaurant.hoursLabel}</p>
          <h1>
            {['Dhaka', 'eats here', `since ${restaurant.established}`].map((line, i) => (
              <span key={line}><b style={{ animationDelay: `${i * 0.13}s` }}>{line}</b></span>
            ))}
          </h1>
          <p className="hero-text">Kacchi from the pot, kabab from the fire, and a cold faluda to finish.</p>
          <div className="actions">
            <Link to="/menu" className="btn btn-yellow btn-lg">Order food</Link>
            <Link to="/reserve" className="btn btn-ghost btn-lg">Reserve a table</Link>
          </div>
        </div>

        {current && (
          <div className="stage">
            <svg className="ring" viewBox="0 0 200 200" aria-hidden="true">
              <path id="ring-path" d="M100,100 m-93,0 a93,93 0 1,1 186,0 a93,93 0 1,1 -186,0" fill="none" />
              <text>
                <textPath href="#ring-path" textLength="578">
                  Star Kabab and Restaurant ✦ Thatari Bazar ✦ Banani ✦ Since {restaurant.established} ✦
                </textPath>
              </text>
            </svg>
            <div className="plate">
              {plates.map((p, i) => (
                <div key={p.key} className={i === active ? 'plate-food is-active' : 'plate-food'}>
                  <Photo src={sized(p.photo, 1200)} alt={i === active ? p.dish?.name ?? restaurant.name : ''} loading="eager" />
                </div>
              ))}
            </div>
            <div className="steam" aria-hidden="true"><i /><i /><i /></div>
            {current.dish && (
              <div className="sticker" key={current.key}>
                <strong>{current.dish.name}</strong>
                <div><Price dish={current.dish} /><AddButton dish={current.dish} /></div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="wrap picker" role="group" aria-label="Choose a dish to show">
        {plates.map((p, i) => (
          <button key={p.key} type="button" aria-pressed={i === active} aria-label={p.dish?.name ?? 'Restaurant photo'} onClick={() => setTurn(i)}>
            <Photo src={sized(p.photo, 160)} />
          </button>
        ))}
        <button type="button" className="pause" onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</button>
      </div>
    </section>
  );
}
