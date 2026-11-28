// Server theke restaurant, menu ar branch data ane.
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from './api.js';

const SiteContext = createContext(null);
export const useSite = () => useContext(SiteContext);

export function SiteProvider({ children }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  const reload = useCallback(() => {
    setError('');
    api('/site').then(setData).catch((e) => setError(e.message));
  }, []);

  useEffect(reload, [reload]);

  if (!data) {
    return (
      <div className="boot" role="status">
        {error ? (
          <>
            <p>{error}</p>
            <button type="button" className="btn btn-primary" onClick={reload}>Try again</button>
          </>
        ) : (
          <p>Loading menu…</p>
        )}
      </div>
    );
  }
  return <SiteContext.Provider value={{ ...data, setData, reload }}>{children}</SiteContext.Provider>;
}
