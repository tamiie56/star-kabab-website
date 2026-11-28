import { useCallback, useEffect, useState } from 'react';
import { api } from '../../lib/api.js';
import Field from '../../components/Field.jsx';
import PageTitle from '../../components/PageTitle.jsx';
import Inbox from './Inbox.jsx';
import Editor from './Editor.jsx';

const KEY = 'star-kabab-admin';
const tabs = [
  ['orders', 'Orders'],
  ['reservations', 'Reservations'],
  ['menu', 'Menu'],
  ['branches', 'Branches'],
  ['info', 'Restaurant info'],
];

const readToken = () => {
  try { return sessionStorage.getItem(KEY) || ''; } catch { return ''; }
};

export default function Admin() {
  const [token, setToken] = useState(readToken);
  const [tab, setTab] = useState('orders');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const save = useCallback((value) => {
    setToken(value);
    try { sessionStorage.setItem(KEY, value); } catch { /* storage off */ }
  }, []);

  const expired = useCallback(() => {
    save('');
    setError('Please sign in again.');
  }, [save]);

  useEffect(() => { document.title = 'Staff panel | Star Kabab'; }, []);

  async function signIn(e) {
    e.preventDefault();
    setError('');
    try {
      const { token: next } = await api('/admin/login', { method: 'POST', body: { password } });
      setPassword('');
      save(next);
    } catch (err) {
      setError(err.message);
    }
  }

  if (!token) {
    return (
      <>
        <PageTitle title="Staff login" />
        <div className="wrap section narrow">
          <form className="form" onSubmit={signIn}>
            <Field label="Admin password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            {error && <p className="error" role="alert">{error}</p>}
            <button className="btn btn-primary">Sign in</button>
          </form>
        </div>
      </>
    );
  }

  const isInbox = tab === 'orders' || tab === 'reservations';

  return (
    <>
      <PageTitle title="Staff panel" />
      <div className="wrap section">
        <div className="admin-bar">
          <div className="chips">
            {tabs.map(([id, label]) => (
              <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)}>{label}</button>
            ))}
          </div>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              api('/admin/logout', { method: 'POST', body: {}, token }).catch(() => {});
              save('');
            }}
          >
            Sign out
          </button>
        </div>
        {isInbox ? <Inbox kind={tab} token={token} onExpired={expired} /> : null}
        {/* Editor mounted thake jate tab bodlaleo unsaved change na haray */}
        <div hidden={isInbox}><Editor tab={tab} token={token} onExpired={expired} /></div>
      </div>
    </>
  );
}
