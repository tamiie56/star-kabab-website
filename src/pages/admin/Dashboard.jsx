import { Link } from '../../lib/router.jsx';
import { STATUS_LABEL, dateTime, dhakaToday, taka } from '../../lib/format.js';
import Icon from './Icon.jsx';

const dhakaDate = (date) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(new Date(date));
const part = (date, options) => new Date(`${date}T12:00:00+06:00`).toLocaleDateString('en-GB', { timeZone: 'Asia/Dhaka', ...options });
const sum = (list) => list.reduce((total, o) => total + o.total, 0);

export default function Dashboard({ orders, reservations }) {
  const today = dhakaToday();
  const valid = orders.filter((o) => o.status !== 'cancelled');

  // Shesh 7 diner order value (cancelled bade)
  const week = Array.from({ length: 7 }, (_, i) => {
    const date = dhakaDate(Date.now() - (6 - i) * 86400000);
    const list = valid.filter((o) => dhakaDate(o.createdAt) === date);
    return { date, value: sum(list), count: list.length };
  });
  const [yesterday, now] = week.slice(-2);
  const peak = Math.max(...week.map((d) => d.value), 1);

  const upcoming = reservations
    .filter((r) => r.date >= today && !['cancelled', 'completed'].includes(r.status))
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

  const dishes = Object.values(
    valid.flatMap((o) => o.items).reduce((all, i) => {
      all[i.id] ??= { id: i.id, name: i.name, qty: 0 };
      all[i.id].qty += i.qty;
      return all;
    }, {}),
  ).sort((a, b) => b.qty - a.qty).slice(0, 5);

  const waiting = orders.filter((o) => o.status === 'new').length;
  const stats = [
    ['clock', 'Waiting for confirmation', waiting, waiting ? 'Needs your action' : 'All caught up', '/admin/orders', waiting > 0],
    ['orders', 'Orders today', now.count, `${yesterday.count} yesterday`, '/admin/orders'],
    ['money', 'Order value today', taka(now.value), `${taka(yesterday.value)} yesterday`, '/admin/orders'],
    ['reservations', 'Upcoming reservations', upcoming.length, `${upcoming.filter((r) => r.date === today).length} for today`, '/admin/reservations'],
  ];

  return (
    <>
      <ul className="adm-stats">
        {stats.map(([icon, label, value, hint, to, alert]) => (
          <li key={label} data-alert={alert ? '' : undefined}>
            <Link to={to}>
              <span>{label}</span>
              <i><Icon name={icon} /></i>
              <strong>{value}</strong>
              <small>{hint}</small>
            </Link>
          </li>
        ))}
      </ul>

      <div className="adm-grid">
        <section className="adm-card">
          <header>
            <h2>Order value, last 7 days</h2>
            <p>{taka(week.reduce((t, d) => t + d.value, 0))} total</p>
          </header>
          <ol className="adm-chart">
            {week.map((d) => (
              <li key={d.date} data-today={d.date === today ? '' : undefined} title={`${part(d.date, { day: 'numeric', month: 'short' })}: ${taka(d.value)}, ${d.count} orders`}>
                <div>
                  <b>{d.value ? taka(d.value) : '0'}</b>
                  <i style={{ height: `${(d.value / peak) * 100}%` }} />
                </div>
                <span>{part(d.date, { weekday: 'short' })}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="adm-card">
          <header><h2>Most ordered dishes</h2></header>
          {dishes.length === 0 && <p className="adm-muted">Dishes show up here after the first order.</p>}
          <ul className="adm-rank">
            {dishes.map((d) => (
              <li key={d.id}>
                <span>{d.name}</span>
                <b>{d.qty}</b>
                <i style={{ width: `${(d.qty / dishes[0].qty) * 100}%` }} />
              </li>
            ))}
          </ul>
        </section>

        <section className="adm-card">
          <header>
            <h2>Latest orders</h2>
            <Link to="/admin/orders">View all</Link>
          </header>
          {orders.length === 0 && <p className="adm-muted">No orders yet.</p>}
          <ul className="adm-list">
            {orders.slice(0, 6).map((o) => (
              <li key={o.id}>
                <div><b>{o.id}</b><small>{dateTime(o.createdAt)}</small></div>
                <span className="adm-tag" data-status={o.status}>{STATUS_LABEL[o.status]}</span>
                <b className="adm-money">{taka(o.total)}</b>
              </li>
            ))}
          </ul>
        </section>

        <section className="adm-card">
          <header>
            <h2>Next reservations</h2>
            <Link to="/admin/reservations">View all</Link>
          </header>
          {upcoming.length === 0 && <p className="adm-muted">No upcoming reservations.</p>}
          <ul className="adm-list">
            {upcoming.slice(0, 5).map((r) => (
              <li key={r.id}>
                <time dateTime={r.date}><b>{part(r.date, { day: 'numeric' })}</b>{part(r.date, { month: 'short' })}</time>
                <div><b>{r.branch}, {r.guests} guests</b><small>{r.name}, {r.time}</small></div>
                <span className="adm-tag" data-status={r.status}>{STATUS_LABEL[r.status]}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
