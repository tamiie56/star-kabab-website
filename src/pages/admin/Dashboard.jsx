import { Link } from '../../lib/router.jsx';
import { STATUS_LABEL, dateTime, dhakaToday, taka } from '../../lib/format.js';

const dhakaDate = (iso) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(new Date(iso));

export default function Dashboard({ orders, reservations }) {
  const today = dhakaToday();
  const todays = orders.filter((o) => dhakaDate(o.createdAt) === today);
  const sales = todays.filter((o) => o.status !== 'cancelled').reduce((sum, o) => sum + o.total, 0);
  const upcoming = reservations
    .filter((r) => r.date >= today && !['cancelled', 'completed'].includes(r.status))
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

  const stats = [
    ['Waiting for confirmation', orders.filter((o) => o.status === 'new').length, '/admin/orders'],
    ['Orders today', todays.length, '/admin/orders'],
    ['Order value today', taka(sales), '/admin/orders'],
    ['Upcoming reservations', upcoming.length, '/admin/reservations'],
  ];

  return (
    <>
      <ul className="adm-stats">
        {stats.map(([label, value, to]) => (
          <li key={label}>
            <Link to={to}><strong>{value}</strong><span>{label}</span></Link>
          </li>
        ))}
      </ul>

      <div className="adm-columns">
        <section>
          <h2>Latest orders</h2>
          {orders.length === 0 && <p>No orders yet.</p>}
          <ul className="adm-list">
            {orders.slice(0, 6).map((o) => (
              <li key={o.id}>
                <div><b>{o.id}</b><small>{dateTime(o.createdAt)}</small></div>
                <span className="adm-tag" data-status={o.status}>{STATUS_LABEL[o.status]}</span>
                <b>{taka(o.total)}</b>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Next reservations</h2>
          {upcoming.length === 0 && <p>No upcoming reservations.</p>}
          <ul className="adm-list">
            {upcoming.slice(0, 6).map((r) => (
              <li key={r.id}>
                <div><b>{r.branch}, {r.guests} guests</b><small>{r.date} at {r.time}</small></div>
                <span className="adm-tag" data-status={r.status}>{STATUS_LABEL[r.status]}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
