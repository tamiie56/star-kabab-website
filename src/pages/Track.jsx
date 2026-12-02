import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import { STATUS_LABEL, dateTime, taka } from '../lib/format.js';
import Field from '../components/Field.jsx';
import { banners } from '../lib/photos.js';
import PageTitle from '../components/PageTitle.jsx';

export default function Track() {
  const [form, setForm] = useState({ code: '', phone: '' });
  const [search, setSearch] = useState(null);
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  // Order paoar por proti 20 second e status refresh hoy.
  useEffect(() => {
    if (!search) return undefined;
    let active = true;
    const load = () =>
      api(`/orders/track?${new URLSearchParams(search)}`)
        .then((data) => active && (setOrder(data), setError('')))
        .catch((e) => active && setError(e.message));
    load();
    const timer = setInterval(load, 20000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [search]);

  const bind = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });
  const steps = ['new', 'confirmed', 'preparing', 'ready', 'completed'];

  return (
    <>
      <PageTitle video="frying" photo={banners.order} title="Track order" text="Enter your order code and the mobile number you used." />
      <div className="wrap section narrow">
        <form
          className="form"
          onSubmit={(e) => {
            e.preventDefault();
            setOrder(null);
            setError('');
            setSearch({ ...form });
          }}
        >
          <Field label="Order code" required placeholder="SK-1A2B3C4D" {...bind('code')} />
          <Field label="Mobile number" required type="tel" {...bind('phone')} />
          <button className="btn btn-primary">Check status</button>
        </form>
        {error && <p className="error" role="alert">{error}</p>}
        {order && (
          <div className="result" aria-live="polite">
            <h2>{order.id}: {STATUS_LABEL[order.status]}</h2>
            <p className="fine">Placed {dateTime(order.createdAt)}</p>
            {order.status !== 'cancelled' && (
              <ol className="progress">
                {steps.map((s, i) => (
                  <li key={s} className={i <= steps.indexOf(order.status) ? 'done' : ''}>{STATUS_LABEL[s]}</li>
                ))}
              </ol>
            )}
            <ul>
              {order.items.map((i) => (
                <li key={i.id}>{i.qty} × {i.name}</li>
              ))}
            </ul>
            <p><strong>Food total {taka(order.total)}</strong></p>
          </div>
        )}
      </div>
    </>
  );
}
