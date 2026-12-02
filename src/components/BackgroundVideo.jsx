import { useEffect, useRef } from 'react';
import { getVideo } from '../lib/videos.js';

// Motion kom korte bola thakle ba data saver on thakle video load hoy na.
export const videoAllowed = () =>
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches && navigator.connection?.saveData !== true;

// Section er pichone loop video. Video element cache hoy, tai page bodlale abar load hoy na.
// slot dile (footer) video shudhu screen er kache ashle load ar play hoy, baire gele pause hoy.
export default function BackgroundVideo({ name, slot = '' }) {
  const holder = useRef(null);

  useEffect(() => {
    const el = getVideo(name, slot);
    holder.current.prepend(el);
    if (el.readyState >= 2) el.dataset.playing = '';

    if (!slot) {
      el.play().catch(() => {});
      return () => { el.pause(); el.remove(); };
    }

    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.preload = 'auto';
        el.play().catch(() => {});
      } else {
        el.pause();
      }
    }, { rootMargin: '200px 0px' });
    watcher.observe(holder.current);
    return () => { watcher.disconnect(); el.pause(); el.remove(); };
  }, [name, slot]);

  return <div ref={holder} className="bg-video" aria-hidden="true" />;
}
