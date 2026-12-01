import { useCallback, useEffect, useState } from 'react';
import { api } from '../../lib/api.js';

// Order ar reservation ek jaygay load hoy, proti 15 second e refresh.
export default function useInbox(token, onExpired) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [updatedAt, setUpdatedAt] = useState(null);

  const handle = useCallback(
    (e) => (e.status === 401 ? onExpired() : setError(e.message)),
    [onExpired],
  );

  const load = useCallback(
    () => api('/admin/inbox', { token }).then((d) => { setData(d); setError(''); setUpdatedAt(new Date()); }).catch(handle),
    [token, handle],
  );

  useEffect(() => {
    load();
    const timer = setInterval(load, 15000);
    return () => clearInterval(timer);
  }, [load]);

  const update = (kind, id, status) =>
    api(`/admin/${kind}/${id}`, { method: 'PATCH', body: { status }, token }).then(load).catch(handle);

  return { data, error, updatedAt, reload: load, update };
}
