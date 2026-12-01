import { useState } from 'react';
import { STATUS_LABEL, dateTime, taka } from '../../lib/format.js';
import Icon from './Icon.jsx';

const options = {
  orders: ['new', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled'],
  reservations: ['new', 'confirmed', 'completed', 'cancelled'],
};
const columns = {
  orders: ['Order', 'Customer', 'Items', 'Total', 'Status'],
  reservations: ['Booking', 'Guest', 'Table', 'Visit', 'Status'],
};

export default function Inbox({ kind, rows, onStatus }) {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const search = query.trim().toLowerCase();
  const shown = rows.filter(
    (r) => (filter === 'all' || r.status === filter) && `${r.id} ${r.name} ${r.phone}`.toLowerCase().includes(search),
  );
  const count = (status) => (status === 'all' ? rows.length : rows.filter((r) => r.status === status).length);
  const labels = columns[kind];

  return (
    <>
      <div className="adm-toolbar adm-filters">
        <div className="adm-tabs" role="group" aria-label="Filter by status">
          {['all', ...options[kind]].map((s) => (
            <button key={s} type="button" aria-pressed={filter === s} onClick={() => setFilter(s)}>
              {s === 'all' ? 'All' : STATUS_LABEL[s]}<small>{count(s)}</small>
            </button>
          ))}
        </div>
        <label className="adm-search">
          <Icon name="search" />
          <input type="search" aria-label="Search by code, name or phone" placeholder="Search code, name or phone" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
      </div>

      {shown.length === 0 ? (
        <p className="adm-empty">{rows.length ? 'Nothing matches this filter.' : `No ${kind} yet. New ones appear here automatically.`}</p>
      ) : (
        <div className="adm-card adm-table">
          <table>
            <thead>
              <tr>{labels.map((l) => <th key={l} scope="col">{l}</th>)}</tr>
            </thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.id} data-status={r.status}>
                  <td data-label={labels[0]}>
                    <b>{r.id}</b>
                    <small>{dateTime(r.createdAt)}</small>
                  </td>
                  <td data-label={labels[1]}>
                    <b>{r.name}</b>
                    <small>{r.phone ? <a href={`tel:${r.phone}`}>{r.phone}</a> : 'Phone not stored'}</small>
                  </td>
                  {kind === 'orders' ? (
                    <>
                      <td data-label={labels[2]}>
                        <ul>{r.items.map((i) => <li key={i.id}>{i.qty} × {i.name}</li>)}</ul>
                        <small>{r.type === 'delivery' ? `Delivery: ${r.address || 'address not stored'}` : 'Takeaway'}</small>
                        {r.note && <small className="adm-note">Note: {r.note}</small>}
                      </td>
                      <td data-label={labels[3]} className="adm-money"><b>{taka(r.total)}</b></td>
                    </>
                  ) : (
                    <>
                      <td data-label={labels[2]}>
                        <b>{r.branch}</b>
                        <small>{r.guests} guests</small>
                        {r.note && <small className="adm-note">Note: {r.note}</small>}
                      </td>
                      <td data-label={labels[3]}>
                        <b>{r.date}</b>
                        <small>{r.time}</small>
                      </td>
                    </>
                  )}
                  <td data-label="Status">
                    <select className="adm-status" data-status={r.status} aria-label={`Status of ${r.id}`} value={r.status} onChange={(e) => onStatus(kind, r.id, e.target.value)}>
                      {options[kind].map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
