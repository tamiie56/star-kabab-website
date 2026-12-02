import { Link, usePath } from '../../lib/router.jsx';
import Dashboard from './Dashboard.jsx';
import Editor from './Editor.jsx';
import Icon from './Icon.jsx';
import Inbox from './Inbox.jsx';
import useInbox from './useInbox.js';

const sections = [
  ['/admin', 'dashboard', 'Dashboard', 'Today at a glance'],
  ['/admin/orders', 'orders', 'Orders', 'Confirm and track food orders'],
  ['/admin/reservations', 'reservations', 'Reservations', 'Table requests from guests'],
  ['/admin/menu', 'menu', 'Menu', 'Dishes, prices and photos'],
  ['/admin/branches', 'branches', 'Branches', 'Addresses and phone numbers'],
  ['/admin/info', 'info', 'Restaurant info', 'Contact, hours and home page photo'],
];

const timeNow = (date) =>
  date.toLocaleTimeString('en-GB', { timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit' });

export default function Panel({ token, onSignOut, onExpired }) {
  const path = usePath();
  const [, current, title, subtitle] = sections.find(([to]) => to === path) ?? sections[0];
  const { data, error, updatedAt, reload, update } = useInbox(token, onExpired);
  const isEditor = ['menu', 'branches', 'info'].includes(current);
  const waiting = (kind) => data?.[kind].filter((r) => r.status === 'new').length ?? 0;

  const link = ([to, id, label]) => (
    <Link key={id} to={to} aria-current={id === current ? 'page' : undefined}>
      <Icon name={id} />
      <span>{label}</span>
      {(id === 'orders' || id === 'reservations') && waiting(id) > 0 && (
        <b aria-label={`${waiting(id)} new`}>{waiting(id)}</b>
      )}
    </Link>
  );

  return (
    <div className="adm adm-shell">
      <aside className="adm-side">
        <div className="adm-brand">
          <img src="/logo-mark.png" alt="" width="44" height="44" />
          <p>Star Kabab<small>Admin panel</small></p>
        </div>
        <nav className="adm-nav" aria-label="Admin">
          <p>Overview</p>
          {sections.slice(0, 3).map(link)}
          <p>Website content</p>
          {sections.slice(3).map(link)}
        </nav>
        <div className="adm-account">
          <a href="/" target="_blank" rel="noreferrer"><Icon name="external" /><span>View website</span></a>
          <button type="button" onClick={onSignOut}><Icon name="logout" /><span>Sign out</span></button>
        </div>
      </aside>

      <main className="adm-main">
        <header className="adm-top">
          <div>
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>
          {!isEditor && (
            <div className="adm-live">
              <span data-off={error ? '' : undefined} role="status">
                {error ? 'Not updating' : updatedAt ? `Updated ${timeNow(updatedAt)}` : 'Connecting…'}
              </span>
              <button type="button" className="adm-btn" onClick={reload}><Icon name="refresh" />Refresh</button>
            </div>
          )}
        </header>

        <div className="adm-body">
          {!isEditor && error && <p className="adm-alert" role="alert">{error}</p>}
          {!isEditor && !data && !error && (
            <div className="adm-skeleton" role="status" aria-label="Loading"><i /><i /><i /></div>
          )}
          {data && current === 'dashboard' && <Dashboard {...data} />}
          {data && (current === 'orders' || current === 'reservations') && (
            <Inbox key={current} kind={current} rows={data[current]} onStatus={update} />
          )}
          {/* Editor mounted thake jate section bodlaleo unsaved change na haray */}
          <div hidden={!isEditor}><Editor tab={current} token={token} onExpired={onExpired} /></div>
        </div>
      </main>
    </div>
  );
}
