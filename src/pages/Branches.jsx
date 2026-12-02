import { useState } from 'react';
import { useSite } from '../lib/site.jsx';
import { banners } from '../lib/photos.js';
import PageTitle from '../components/PageTitle.jsx';

export default function Branches() {
  const { branches } = useSite();
  const [selected, setSelected] = useState(branches[0]?.id);
  const current = branches.find((b) => b.id === selected) ?? branches[0];
  const query = current ? encodeURIComponent(`Star Kabab ${current.address} Dhaka`) : '';

  return (
    <>
      <PageTitle video="street" photo={banners.branches} title="Branches" text="Choose a branch to see it on the map." />
      <div className="wrap section branch-layout">
        <ul className="branch-list">
          {branches.map((b) => (
            <li key={b.id}>
              <button type="button" aria-pressed={b.id === current.id} onClick={() => setSelected(b.id)}>
                <strong>{b.area}</strong>
                <span>{b.address}</span>
              </button>
            </li>
          ))}
        </ul>
        {current && (
          <div className="branch-detail">
            <iframe title={`Map of ${current.area}`} className="map" src={`https://maps.google.com/maps?q=${query}&output=embed`} />
            <h2>{current.area}</h2>
            <p>{current.address}</p>
            {current.phone && <p>Phone: <a href={`tel:${current.phone.replace(/[^\d+]/g, '')}`}>{current.phone}</a></p>}
            {current.oldPhone && <p className="fine">Older listed number, may have changed: {current.oldPhone}</p>}
            <a className="btn btn-primary" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${query}`}>
              Open in Google Maps
            </a>
          </div>
        )}
      </div>
    </>
  );
}
