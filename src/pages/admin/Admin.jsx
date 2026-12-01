import { useCallback, useEffect, useState } from 'react';
import Login from './Login.jsx';
import Panel from './Panel.jsx';
import './admin.css';

const KEY = 'star-kabab-admin';

const readToken = () => {
  try { return sessionStorage.getItem(KEY) || ''; } catch { return ''; }
};

// Admin panel public website theke alada: nijer layout ar style.
export default function Admin() {
  const [token, setToken] = useState(readToken);
  const [notice, setNotice] = useState('');

  const save = useCallback((value) => {
    setToken(value);
    try { sessionStorage.setItem(KEY, value); } catch { /* storage off */ }
  }, []);

  const expired = useCallback(() => {
    save('');
    setNotice('Please sign in again.');
  }, [save]);

  useEffect(() => { document.title = 'Admin panel | Star Kabab'; }, []);

  if (!token) return <Login notice={notice} onLogin={(value) => { setNotice(''); save(value); }} />;
  return <Panel token={token} onSignOut={() => save('')} onExpired={expired} />;
}
