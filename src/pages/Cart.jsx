import { useState } from 'react';
import { api } from '../lib/api.js';
import { useCart } from '../lib/cart.jsx';
import { useSite } from '../lib/site.jsx';
import { Link } from '../lib/router.jsx';
import { taka } from '../lib/format.js';
import AddButton from '../components/AddButton.jsx';
import DemoNote from '../components/DemoNote.jsx';
import Field from '../components/Field.jsx';
import { banners } from '../lib/photos.js';
import PageTitle from '../components/PageTitle.jsx';

const empty = { type: 'delivery', name: '', phone: '', address: '', note: '' };

export default function Cart() {
  const { lines, total, clear } = useCart();
  const { reload } = useSite();
  const [form, setForm] = useState(empty);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [placed, setPlaced] = useState(null);

  const bind = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const items = lines.map(({ id, qty }) => ({ id, qty }));
      setPlaced(await api('/orders', { method: 'POST', body: { ...form, items } }));
      clear();
      window.scrollTo(0, 0);
    } catch (err) {
      setError(err.message);
      // Dish unavailable hole notun menu niye ashe.
      if (err.status === 409) reload();
    } finally {
      setBusy(false);
    }
  }

  if (placed) {
    return (
      <>
        <PageTitle video="roast" photo={banners.order} title="Order placed" />
        <div className="wrap section narrow">
          <p>Keep this code to check your order.</p>
          <p className="code">{placed.id}</p>
          <p>Total {taka(placed.total)}, pay in cash. Delivery charge and portion prices are confirmed by phone.</p>
          <DemoNote what="order" />
          <div className="actions">
            <Link to="/track" className="btn btn-primary">Track order</Link>
            <Link to="/menu" className="btn btn-outline">Back to menu</Link>
          </div>
        </div>
      </>
    );
  }

  if (!lines.length) {
    return (
      <>
        <PageTitle video="roast" photo={banners.order} title="Your cart" />
        <div className="wrap section narrow">
          <p>Your cart is empty. Choose a dish from the menu to start an order.</p>
          <div className="actions"><Link to="/menu" className="btn btn-primary">Open menu</Link></div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageTitle video="roast" photo={banners.order} title="Checkout" />
      <div className="wrap section checkout">
        <form onSubmit={submit} className="form">
          <fieldset className="choice">
            <legend>How do you want your food?</legend>
            {[['delivery', 'Delivery'], ['takeaway', 'Takeaway from Banani']].map(([value, label]) => (
              <label key={value}>
                <input type="radio" name="type" value={value} checked={form.type === value} onChange={bind('type').onChange} />
                {label}
              </label>
            ))}
          </fieldset>
          <Field label="Your name" required maxLength={80} autoComplete="name" {...bind('name')} />
          <Field label="Mobile number" required type="tel" autoComplete="tel" placeholder="01XXXXXXXXX" {...bind('phone')} />
          {form.type === 'delivery' && (
            <Field label="Delivery address" as="textarea" required rows={3} maxLength={200} autoComplete="street-address" {...bind('address')} />
          )}
          <Field label="Note for the kitchen (optional)" as="textarea" rows={2} maxLength={300} {...bind('note')} />
          <DemoNote what="order" />
          {error && <p className="error" role="alert">{error}</p>}
          <button className="btn btn-primary" disabled={busy}>{busy ? 'Placing order…' : 'Place order'}</button>
        </form>

        <aside className="summary">
          <h2>Your order</h2>
          <ul>
            {lines.map((line) => (
              <li key={line.id}>
                <div>
                  <p>{line.name}</p>
                  <small>{line.from ? 'from ' : ''}{taka(line.price)} each</small>
                </div>
                <AddButton dish={line} />
                <b>{taka(line.price * line.qty)}</b>
              </li>
            ))}
          </ul>
          <p className="total"><span>Food total</span><span>{taka(total)}</span></p>
          <p className="fine">Cash payment. Delivery charge is not included.</p>
        </aside>
      </div>
    </>
  );
}
