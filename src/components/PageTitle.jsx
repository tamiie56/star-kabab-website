export default function PageTitle({ title, text }) {
  return (
    <div className="page-title">
      <div className="wrap">
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </div>
  );
}
