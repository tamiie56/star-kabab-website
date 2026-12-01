import { useState } from 'react';
import { STATUS_LABEL, dateTime, taka } from '../../lib/format.js';

const options = {
  orders: ['new', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled'],
  reservations: ['new', 'confirmed', 'completed', 'cancelled'],
};

export default function Inbox({ kind, rows, onStatus }) {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const search = query.trim().toLowerCase();
  const shown = rows.filter(
    (r) => (filter === 'all' || r.status === filter) && `${r.id} ${r.name} ${r.phone}`.toLowerCase().includes(search),
  );

  return (
    <>
      <div className="adm-filters">
        <input type="search" aria-label="Search by code, name or phone" placeholder="Search code, name or phone" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select aria-label="Filter by status" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All statuses</option>
          {options[kind].map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
        </select>
      </div>
      {shown.length === 0 && (
        <p>{rows.length ? 'Nothing matches this search.' : `No ${kind} yet. New ones appear here automatically.`}</p>
      )}
      <ul className="tickets">
        {shown.map((r) => (
          <li key={r.id} data-status={r.status}>
            <header>
              <strong>{r.id}</strong>
              <select aria-label={`Status of ${r.id}`} value={r.status} onChange={(e) => onStatus(kind, r.id, e.target.value)}>
                {options[kind].map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
              </select>
            </header>
            <p>{r.name}{r.phone ? <>, <a href={`tel:${r.phone}`}>{r.phone}</a></> : ', phone not stored'}</p>
            {kind === 'orders' ? (
              <>
                <p>{r.type === 'delivery' ? `Delivery: ${r.address}` : 'Takeaway'}</p>
                <ul>{r.items.map((i) => <li key={i.id}>{i.qty} × {i.name}</li>)}</ul>
                <p><b>{taka(r.total)}</b></p>
              </>
            ) : (
              <p>{r.guests} guests, {r.branch}, {r.date} at {r.time}</p>
            )}
            {r.note && <p>Note: {r.note}</p>}
            <small>{dateTime(r.createdAt)}</small>
          </li>
        ))}
      </ul>
    </>
  );
}
