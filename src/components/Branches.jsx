import { branches } from '../data/branches.js';

const mapLink = (b) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Star Kabab ${b.address} Dhaka`)}`;

export default function Branches() {
  return (
    <section id="branches" className="section">
      <div className="wrap">
        <h2>Branches in Dhaka</h2>
        <ul className="branches">
          {branches.map((b) => (
            <li key={b.area}>
              <h3>{b.area}</h3>
              <div>
                <p>{b.address}</p>
                {b.phone && <p>Phone: {b.phone}</p>}
                {b.oldPhone && <p className="fine">Older listed number: {b.oldPhone}</p>}
              </div>
              <a href={mapLink(b)} target="_blank" rel="noreferrer">Open in Maps</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
