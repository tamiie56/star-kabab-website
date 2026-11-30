import Photo from './Photo.jsx';

export default function PageTitle({ title, text, photo }) {
  return (
    <div className={photo ? 'page-title has-photo' : 'page-title'}>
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
