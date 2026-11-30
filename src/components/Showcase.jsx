import { useEffect, useRef } from 'react';
import { reducedMotion } from '../lib/motion.js';
import AddButton from './AddButton.jsx';
import Photo from './Photo.jsx';
import Price from './Price.jsx';

// Desktop e niche scroll korle card gulo pashe shore. Mobile e haat diye swipe.
export default function Showcase({ title, dishes }) {
  const section = useRef(null);
  const track = useRef(null);

  useEffect(() => {
    const box = section.current;
    const row = track.current;
    const wide = window.matchMedia('(min-width: 961px) and (min-height: 620px)');
    let frame = 0;
    let distance = 0;

    const move = () => {
      frame = 0;
      if (!distance) return;
      const done = Math.min(Math.max(-box.getBoundingClientRect().top / distance, 0), 1);
      row.style.transform = `translateX(${-done * distance}px)`;
    };
    const onScroll = () => { frame ||= requestAnimationFrame(move); };

    const measure = () => {
      const pinned = wide.matches && !reducedMotion();
      box.classList.toggle('is-pinned', pinned);
      row.style.transform = '';
      distance = pinned ? Math.max(row.scrollWidth - row.parentElement.clientWidth, 0) : 0;
      box.style.height = distance ? `${window.innerHeight + distance}px` : '';
      move();
    };

    // Keyboard diye card e gele page scroll kore card ta samne ane.
    const onFocus = (e) => {
      if (!distance) return;
      row.parentElement.scrollLeft = 0;
      const card = e.target.closest('li');
      const top = box.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + Math.min(card.offsetLeft - row.offsetLeft, distance) });
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    row.addEventListener('focusin', onFocus);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      row.removeEventListener('focusin', onFocus);
      cancelAnimationFrame(frame);
    };
  }, [dishes.length]);

  return (
    <section ref={section} className="showcase">
      <div className="showcase-view">
        <div className="wrap"><h2>{title}</h2></div>
        <div className="showcase-window">
          <ul ref={track}>
            {dishes.map((dish) => (
              <li key={dish.id}>
                <div className="card-photo"><Photo src={dish.photo} alt={dish.name} /></div>
                <div className="card-body">
                  <h3>{dish.name}</h3>
                  {dish.nameBn && <p className="bn" lang="bn">{dish.nameBn}</p>}
                  <div className="buy"><Price dish={dish} /><AddButton dish={dish} /></div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
