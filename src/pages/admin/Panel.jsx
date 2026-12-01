import { Link, usePath } from '../../lib/router.jsx';
import Dashboard from './Dashboard.jsx';
import Editor from './Editor.jsx';
import Inbox from './Inbox.jsx';
import useInbox from './useInbox.js';

const sections = [
  ['/admin', 'dashboard', 'Dashboard'],
  ['/admin/orders', 'orders', 'Orders'],
  ['/admin/reservations', 'reservations', 'Reservations'],
  ['/admin/menu', 'menu', 'Menu'],
  ['/admin/branches', 'branches', 'Branches'],
  ['/admin/info', 'info', 'Restaurant info'],
];

export default function Panel({ token, onSignOut, onExpired }) {
  const path = usePath();
  const [, current, title] = sections.find(([to]) => to === path) ?? sections[0];
  const { data, error, update } = useInbox(token, onExpired);
  const isEditor = ['menu', 'branches', 'info'].includes(current);
  const waiting = (kind) => data?.[kind].filter((r) => r.status === 'new').length ?? 0;

  return (
    <div className="adm adm-shell">
      <aside className="adm-side">
        <p className="adm-brand">Star Kabab<small>Admin panel</small></p>
        <nav className="adm-nav" aria-label="Admin">
          {sections.map(([to, id, label]) => (
            <Link key={id} to={to} aria-current={id === current ? 'page' : undefined}>
              {label}
              {(id === 'orders' || id === 'reservations') && waiting(id) > 0 && (
                <b aria-label={`${waiting(id)} new`}>{waiting(id)}</b>
              )}
            </Link>
          ))}
        </nav>
        <div className="adm-account">
          <a href="/" target="_blank" rel="noreferrer">View website</a>
          <button type="button" onClick={onSignOut}>Sign out</button>
        </div>
      </aside>

      <main className="adm-main">
        <h1>{title}</h1>
        {!isEditor && error && <p className="error" role="alert">{error}</p>}
        {!isEditor && !data && !error && <p>Loading…</p>}
        {data && current === 'dashboard' && <Dashboard {...data} />}
        {data && (current === 'orders' || current === 'reservations') && (
          <Inbox key={current} kind={current} rows={data[current]} onStatus={update} />
        )}
        {/* Editor mounted thake jate section bodlaleo unsaved change na haray */}
        <div hidden={!isEditor}><Editor tab={current} token={token} onExpired={onExpired} /></div>
      </main>
    </div>
  );
}
