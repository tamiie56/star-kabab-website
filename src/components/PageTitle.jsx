import Photo from './Photo.jsx';

export default function PageTitle({ title, text, photo }) {
  return (
    <div className="page-title">
      {photo && <Photo src={photo} loading="eager" />}
      <div className="wrap">
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </div>
  );
}
