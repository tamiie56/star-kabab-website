import { useEffect, useRef } from 'react';
import { getVideo } from '../lib/videos.js';

// Motion kom korte bola thakle ba data saver on thakle video load hoy na.
export const videoAllowed = () =>
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches && navigator.connection?.saveData !== true;

// Section er pichone loop video. Video element cache hoy, tai page bodlale abar load hoy na.
export default function BackgroundVideo({ name }) {
  const holder = useRef(null);

  useEffect(() => {
    const el = getVideo(name);
    holder.current.prepend(el);
    if (el.readyState >= 2) el.dataset.playing = '';
    el.play().catch(() => {});
    return () => { el.pause(); el.remove(); };
  }, [name]);

  return <div ref={holder} className="bg-video" aria-hidden="true" />;
}
