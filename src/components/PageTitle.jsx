import Photo from './Photo.jsx';
import BackgroundVideo, { videoAllowed } from './BackgroundVideo.jsx';

export default function PageTitle({ title, text, photo, video }) {
  const withVideo = Boolean(video) && videoAllowed();

  return (
    <div className={`page-title${photo ? ' has-photo' : ''}${withVideo ? ' has-video' : ''}`}>
      {withVideo && <BackgroundVideo name={video} />}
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
