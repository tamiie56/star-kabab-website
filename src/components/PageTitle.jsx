import { useState } from 'react';
import Photo from './Photo.jsx';
import { videoSources } from '../lib/videos.js';

// Motion kom korte bola thakle ba data saver on thakle video load hoy na.
const skipVideo = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData === true);

export default function PageTitle({ title, text, photo, video }) {
  const [playing, setPlaying] = useState(false);
  const withVideo = video && !skipVideo();

  return (
    <div className={`page-title${photo ? ' has-photo' : ''}${withVideo ? ' has-video' : ''}`}>
      {withVideo && (
        <video
          className="title-video"
          data-playing={playing ? '' : undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
        >
          {videoSources(video).map((src) => <source key={src} src={src} type="video/mp4" />)}
        </video>
      )}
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
