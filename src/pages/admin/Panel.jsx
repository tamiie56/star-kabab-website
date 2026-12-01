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

  return (
    <div className="adm adm-shell">
      <header className="adm-head">
        <div className="wrap adm-bar">
          <Link to="/admin" className="adm-brand">
            <strong>Star Kabab</strong>
            <span>Admin panel</span>
          </Link>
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
            <a href="/" target="_blank" rel="noreferrer" aria-label="View website" title="View website"><Icon name="external" /></a>
            <button type="button" className="adm-btn adm-btn-main" onClick={onSignOut}><Icon name="logout" /><span>Sign out</span></button>
          </div>
        </div>
      </header>

      <main className="adm-main">
        <div className="adm-hero" data-word={title}>
          <div className="wrap adm-top">
            <div>
              <h1>{title}</h1>
              <p>{subtitle}</p>
            </div>
            {!isEditor && (
              <div className="adm-live">
                <span data-off={error ? '' : undefined} role="status">
                  {error ? 'Not updating' : updatedAt ? `Updated ${timeNow(updatedAt)}` : 'Connecting…'}
                </span>
                <button type="button" className="adm-btn adm-btn-yellow" onClick={reload}><Icon name="refresh" />Refresh</button>
              </div>
            )}
          </div>
        </div>

        <div className="wrap adm-body">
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

      <footer className="adm-foot" aria-hidden="true">Star Kabab</footer>
    </div>
  );
}
