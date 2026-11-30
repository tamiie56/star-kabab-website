import { useState } from 'react';
import { api } from '../../lib/api.js';
import { useSite } from '../../lib/site.jsx';
import { clock } from '../../lib/format.js';
import Field from '../../components/Field.jsx';
import PhotoInput from './PhotoInput.jsx';

const toMinutes = (value) => {
  const [h, m] = value.split(':').map(Number);
  return h * 60 + m;
};
const newId = (prefix) => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

export default function Editor({ tab, token, onExpired }) {
  const site = useSite();
  const [draft, setDraft] = useState(() =>
    structuredClone({ restaurant: site.restaurant, menu: site.menu, branches: site.branches }),
  );
  const [message, setMessage] = useState({ text: '', bad: false });
  const [busy, setBusy] = useState(false);

  const change = (mutate) => {
    setDraft((current) => {
      const next = structuredClone(current);
      mutate(next);
      return next;
    });
    setMessage({ text: 'You have unsaved changes.', bad: false });
  };

  const handle = (e) => (e.status === 401 ? onExpired() : setMessage({ text: e.message, bad: true }));

  async function save(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const next = await api('/admin/site', { method: 'PUT', body: draft, token });
      site.setData(next);
      setDraft(structuredClone(next));
      setMessage({ text: 'Changes saved. The website is updated.', bad: false });
    } catch (err) {
      handle(err);
    } finally {
      setBusy(false);
    }
  }

  const r = draft.restaurant;

  return (
    <form onSubmit={save} noValidate>
      {tab === 'menu' && draft.menu.map((category, c) => (
        <section key={category.id} className="edit-group">
          <h2>{category.label}</h2>
          {category.items.map((dish, i) => {
            const set = (key, value) => change((d) => { d.menu[c].items[i][key] = value; });
            return (
              <details key={dish.id} className="edit-row">
                <summary>
                  <span>{dish.name || 'New dish'}</span>
                  <span>৳{dish.price}{!dish.available && ', hidden from orders'}</span>
                </summary>
                <div className="form two">
                  <Field label="Dish name" value={dish.name} onChange={(e) => set('name', e.target.value)} />
                  <Field label="Price (Tk)" type="number" min={1} value={dish.price} onChange={(e) => set('price', Number(e.target.value))} />
                  <Field label="Bangla name" value={dish.nameBn} onChange={(e) => set('nameBn', e.target.value)} />
                  <Field label="Description" value={dish.description} onChange={(e) => set('description', e.target.value)} />
                  <div className="full checks">
                    {[['available', 'Available to order'], ['featured', 'Show on home page'], ['from', 'Starting price'], ['other', 'Bangshal price (†)']].map(([key, label]) => (
                      <label key={key}>
                        <input type="checkbox" checked={dish[key]} onChange={(e) => set(key, e.target.checked)} /> {label}
                      </label>
                    ))}
                  </div>
                  <div className="full">
                    <PhotoInput label="Upload dish photo" value={dish.photo} token={token} onError={handle} onChange={(url) => set('photo', url)} />
                    <button type="button" className="danger" onClick={() => window.confirm(`Delete ${dish.name || 'this dish'}?`) && change((d) => d.menu[c].items.splice(i, 1))}>
                      Delete dish
                    </button>
                  </div>
                </div>
              </details>
            );
          })}
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => change((d) => d.menu[c].items.push({
              id: newId('dish'), name: '', nameBn: '', description: '', price: 100,
              from: false, other: false, available: true, featured: false, photo: '',
            }))}
          >
            Add dish
          </button>
        </section>
      ))}

      {tab === 'branches' && (
        <>
          {draft.branches.map((b, i) => {
            const set = (key) => (e) => change((d) => { d.branches[i][key] = e.target.value; });
            return (
              <details key={b.id} className="edit-row">
                <summary><span>{b.area || 'New branch'}</span></summary>
                <div className="form two">
                  <Field label="Area" value={b.area} onChange={set('area')} />
                  <Field label="Address" value={b.address} onChange={set('address')} />
                  <Field label="Current phone" value={b.phone} onChange={set('phone')} />
                  <Field label="Older phone" value={b.oldPhone} onChange={set('oldPhone')} />
                  <div className="full">
                    <button type="button" className="danger" onClick={() => window.confirm(`Delete ${b.area || 'this branch'}?`) && change((d) => d.branches.splice(i, 1))}>
                      Delete branch
                    </button>
                  </div>
                </div>
              </details>
            );
          })}
          <button type="button" className="btn btn-outline" onClick={() => change((d) => d.branches.push({ id: newId('branch'), area: '', address: '', phone: '', oldPhone: '' }))}>
            Add branch
          </button>
        </>
      )}

      {tab === 'info' && (
        <div className="form two">
          <Field label="Banani phone" value={r.phone} onChange={(e) => change((d) => { d.restaurant.phone = e.target.value; })} />
          <Field label="Banani address" value={r.address} onChange={(e) => change((d) => { d.restaurant.address = e.target.value; })} />
          <Field label="Opens" type="time" value={clock(r.opens)} onChange={(e) => change((d) => { d.restaurant.opens = toMinutes(e.target.value); })} />
          <Field label="Closes" type="time" value={clock(r.closes)} onChange={(e) => change((d) => { d.restaurant.closes = toMinutes(e.target.value); })} />
          <div className="full">
            <PhotoInput label="Upload home page photo" value={r.heroPhoto} token={token} onError={handle} onChange={(url) => change((d) => { d.restaurant.heroPhoto = url; })} />
            <p className="fine">This becomes the first plate on the home page. Use a square photo with the food in the middle.</p>
          </div>
        </div>
      )}

      <div className="save-bar">
        <p className={message.bad ? 'error' : ''} role="status">{message.text}</p>
        <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button>
      </div>
    </form>
  );
}
