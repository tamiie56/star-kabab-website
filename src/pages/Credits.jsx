import { credits } from '../lib/photos.js';
import PageTitle from '../components/PageTitle.jsx';

export default function Credits() {
  return (
    <>
      <PageTitle title="Photo credits" text="Stock photos from Pexels. They illustrate the dishes and were not taken at Star Kabab." />
      <div className="wrap section narrow">
        <ul className="credits">
          {credits.map(([id, author]) => (
            <li key={id}>
              <a href={`https://www.pexels.com/photo/${id}/`} target="_blank" rel="noreferrer">Photo {id}</a> by {author}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
