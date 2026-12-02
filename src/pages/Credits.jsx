import { credits } from '../lib/photos.js';
import { videoCredits } from '../lib/videos.js';
import PageTitle from '../components/PageTitle.jsx';

export default function Credits() {
  return (
    <>
      <PageTitle video="flames" title="Photo credits" text="Stock photos from Pexels and video loops from Mixkit. They illustrate the dishes and were not taken at Star Kabab." />
      <div className="wrap section narrow">
        <ul className="credits">
          {credits.map(([id, author]) => (
            <li key={id}>
              <a href={`https://www.pexels.com/photo/${id}/`} target="_blank" rel="noreferrer">Photo {id}</a> by {author}
            </li>
          ))}
        </ul>
        <p className="fine">Header background videos are free stock loops from <a href="https://mixkit.co/" target="_blank" rel="noreferrer">Mixkit</a>: {videoCredits.map(([id, name]) => name).join(', ')}.</p>
      </div>
    </>
  );
}
