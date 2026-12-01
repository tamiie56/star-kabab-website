import { useState } from 'react';
import { api } from '../../lib/api.js';
import Field from '../../components/Field.jsx';

export default function Login({ notice, onLogin }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function signIn(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const { token } = await api('/admin/login', { method: 'POST', body: { password } });
      onLogin(token);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <main className="adm adm-login">
      <form className="form" onSubmit={signIn}>
        <div>
          <p className="adm-brand">Star Kabab</p>
          <h1>Admin sign in</h1>
        </div>
        <Field label="Admin password" type="password" required autoFocus autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {(error || notice) && <p className="error" role="alert">{error || notice}</p>}
        <button className="btn btn-primary" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </main>
  );
}
