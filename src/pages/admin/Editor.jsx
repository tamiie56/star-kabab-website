import { useState } from 'react';
import { api } from '../../lib/api.js';
import { useSite } from '../../lib/site.jsx';
import { clock } from '../../lib/format.js';
import Field from '../../components/Field.jsx';
import PhotoInput from './PhotoInput.jsx';
import Icon from './Icon.jsx';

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
  const [dirty, setDirty] = useState(false);
  const [category, setCategory] = useState(() => site.menu[0]?.id);
  const [query, setQuery] = useState('');

  const change = (mutate) => {
    setDraft((current) => {
      const next = structuredClone(current);
      mutate(next);
      return next;
    });
    setDirty(true);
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
      setDirty(false);
      setMessage({ text: 'Changes saved. The website is updated.', bad: false });
    } catch (err) {
      handle(err);
    } finally {
      setBusy(false);
    }
  }

  const r = draft.restaurant;
  const search = query.trim().toLowerCase();
  // Saved naam diye search, jate naam edit korar somoy row hariye na jay.
  const savedNames = new Map(site.menu.flatMap((c) => c.items.map((d) => [d.id, `${d.name} ${d.nameBn}`.toLowerCase()])));
  const visible = (c, dish) => (search ? (savedNames.get(dish.id) ?? '').includes(search) : c.id === category);
  const matches = draft.menu.some((c) => c.items.some((d) => visible(c, d)));

  return (
    <form onSubmit={save} noValidate>
      {tab === 'menu' && (
        <>
          <div className="adm-toolbar">
            <div className="adm-tabs" role="group" aria-label="Menu category">
              {draft.menu.map((c) => (
                <button key={c.id} type="button" aria-pressed={!search && c.id === category} onClick={() => { setCategory(c.id); setQuery(''); }}>
                  {c.label}<small>{c.items.length}</small>
                </button>
              ))}
            </div>
            <label className="adm-search">
              <Icon name="search" />
              <input type="search" aria-label="Search dishes" placeholder="Search dishes" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()} />
            </label>
          </div>
          {search && !matches && <p className="adm-empty">No dish matches this search.</p>}
        </>
      )}

      {tab === 'menu' && draft.menu.map((cat, c) => cat.items.some((d) => visible(cat, d)) || (!search && cat.id === category) ? (
        <section key={cat.id} className="edit-group">
          <h2>{cat.label}</h2>
          {cat.items.map((dish, i) => {
            if (!visible(cat, dish)) return null;
            const set = (key, value) => change((d) => { d.menu[c].items[i][key] = value; });
            return (
              <details key={dish.id} className="edit-row">
                <summary>
                  <span className="edit-thumb">{dish.photo ? <img src={dish.photo} alt="" loading="lazy" /> : <Icon name="image" />}</span>
                  <span className="edit-name">{dish.name || 'New dish'}<small lang="bn">{dish.nameBn}</small></span>
                  {dish.featured && <span className="adm-tag" data-status="new">On home page</span>}
                  {!dish.available && <span className="adm-tag" data-status="cancelled">Hidden</span>}
                  <span className="edit-price">৳{dish.price}</span>
                  <Icon name="chevron" />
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
                  <div className="full edit-foot">
                    <PhotoInput label="Upload dish photo" value={dish.photo} token={token} onError={handle} onChange={(url) => set('photo', url)} />
                    <button type="button" className="danger" onClick={() => window.confirm(`Delete ${dish.name || 'this dish'}?`) && change((d) => d.menu[c].items.splice(i, 1))}>
                      <Icon name="trash" />Delete dish
                    </button>
                  </div>
                </div>
              </details>
            );
          })}
          {!search && (
            <button
              type="button"
              className="adm-btn adm-add"
              onClick={() => change((d) => d.menu[c].items.push({
                id: newId('dish'), name: '', nameBn: '', description: '', price: 100,
                from: false, other: false, available: true, featured: false, photo: '',
              }))}
            >
              <Icon name="plus" />Add dish
            </button>
          )}
        </section>
      ) : null)}

      {tab === 'branches' && (
        <>
          {draft.branches.map((b, i) => {
            const set = (key) => (e) => change((d) => { d.branches[i][key] = e.target.value; });
            return (
              <details key={b.id} className="edit-row">
                <summary>
                  <span className="edit-thumb"><Icon name="branches" /></span>
                  <span className="edit-name">{b.area || 'New branch'}<small>{b.address}</small></span>
                  <Icon name="chevron" />
                </summary>
                <div className="form two">
                  <Field label="Area" value={b.area} onChange={set('area')} />
                  <Field label="Address" value={b.address} onChange={set('address')} />
                  <Field label="Current phone" value={b.phone} onChange={set('phone')} />
                  <Field label="Older phone" value={b.oldPhone} onChange={set('oldPhone')} />
                  <div className="full edit-foot">
                    <button type="button" className="danger" onClick={() => window.confirm(`Delete ${b.area || 'this branch'}?`) && change((d) => d.branches.splice(i, 1))}>
                      <Icon name="trash" />Delete branch
                    </button>
                  </div>
                </div>
              </details>
            );
          })}
          <button type="button" className="adm-btn adm-add" onClick={() => change((d) => d.branches.push({ id: newId('branch'), area: '', address: '', phone: '', oldPhone: '' }))}>
            <Icon name="plus" />Add branch
          </button>
        </>
      )}

      {tab === 'info' && (
        <div className="adm-settings">
          <section className="adm-card">
            <h2>Contact</h2>
            <div className="form two">
              <Field label="Banani phone" value={r.phone} onChange={(e) => change((d) => { d.restaurant.phone = e.target.value; })} />
              <Field label="Banani address" value={r.address} onChange={(e) => change((d) => { d.restaurant.address = e.target.value; })} />
            </div>
          </section>
          <section className="adm-card">
            <h2>Opening hours</h2>
            <div className="form two">
              <Field label="Opens" type="time" value={clock(r.opens)} onChange={(e) => change((d) => { d.restaurant.opens = toMinutes(e.target.value); })} />
              <Field label="Closes" type="time" value={clock(r.closes)} onChange={(e) => change((d) => { d.restaurant.closes = toMinutes(e.target.value); })} />
            </div>
          </section>
          <section className="adm-card">
            <h2>Home page photo</h2>
            <PhotoInput label="Upload home page photo" value={r.heroPhoto} token={token} onError={handle} onChange={(url) => change((d) => { d.restaurant.heroPhoto = url; })} />
            <p className="fine">This becomes the first plate on the home page. Use a square photo with the food in the middle.</p>
          </section>
        </div>
      )}

      <div className="save-bar" data-dirty={dirty ? '' : undefined}>
        <p className={message.bad ? 'error' : ''} role="status">{message.text || 'No changes yet.'}</p>
        <button className="adm-btn adm-btn-main" disabled={busy || !dirty}>{busy ? 'Saving…' : 'Save changes'}</button>
      </div>
    </form>
  );
}
