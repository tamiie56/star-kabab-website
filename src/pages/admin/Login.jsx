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
        <div className="adm-brand">
          <img src="/logo-mark.png" alt="" width="44" height="44" />
          <p>Star Kabab<small>Admin panel</small></p>
        </div>
        <div>
          <h1>Admin sign in</h1>
          <p className="adm-muted">Enter the staff password to continue.</p>
        </div>
        <Field label="Admin password" type="password" required autoFocus autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {(error || notice) && <p className="adm-alert" role="alert">{error || notice}</p>}
        <button className="adm-btn adm-btn-main" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        <a href="/">Back to website</a>
      </form>
    </main>
  );
}
