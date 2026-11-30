import { useCallback, useEffect, useState } from 'react';
import { api } from '../../lib/api.js';
import { STATUS_LABEL, dateTime, taka } from '../../lib/format.js';

const options = {
  orders: ['new', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled'],
  reservations: ['new', 'confirmed', 'completed', 'cancelled'],
};

export default function Inbox({ kind, token, onExpired }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  const handle = useCallback(
    (e) => (e.status === 401 ? onExpired() : setError(e.message)),
    [onExpired],
  );

  const load = useCallback(
    () => api('/admin/inbox', { token }).then((d) => { setData(d); setError(''); }).catch(handle),
    [token, handle],
  );

  // Notun order dekhar jonno proti 15 second e refresh.
  useEffect(() => {
    load();
    const timer = setInterval(load, 15000);
    return () => clearInterval(timer);
  }, [load]);

  const update = (id, status) =>
    api(`/admin/${kind}/${id}`, { method: 'PATCH', body: { status }, token }).then(load).catch(handle);

  if (!data) return <p>{error || 'Loading…'}</p>;
  const rows = data[kind];

  return (
    <>
      {error && <p className="error" role="alert">{error}</p>}
      {rows.length === 0 && <p>No {kind} yet. New ones appear here automatically.</p>}
      <ul className="tickets">
        {rows.map((r) => (
          <li key={r.id} data-status={r.status}>
            <header>
              <strong>{r.id}</strong>
              <select aria-label={`Status of ${r.id}`} value={r.status} onChange={(e) => update(r.id, e.target.value)}>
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
