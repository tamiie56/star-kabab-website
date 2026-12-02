import { useEffect, useRef } from 'react';
import Photo from './Photo.jsx';
import { getVideo } from '../lib/videos.js';

// Motion kom korte bola thakle ba data saver on thakle video load hoy na.
const skipVideo = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData === true;

export default function PageTitle({ title, text, photo, video }) {
  const holder = useRef(null);
  const withVideo = Boolean(video) && !skipVideo();

  useEffect(() => {
    if (!withVideo) return undefined;
    const el = getVideo(video);
    holder.current.prepend(el);
    if (el.readyState >= 2) el.dataset.playing = '';
    el.play().catch(() => {});
    return () => { el.pause(); el.remove(); };
  }, [video, withVideo]);

  return (
    <div ref={holder} className={`page-title${photo ? ' has-photo' : ''}${withVideo ? ' has-video' : ''}`}>
      <div className="wrap">
        <div>
          <h1>{title}</h1>
          {text && <p>{text}</p>}
        </div>
        {photo && <div className="title-plate"><Photo src={photo} loading="eager" /></div>}
      </div>
    </div>
  );
}
