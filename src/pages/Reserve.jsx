import { useState } from 'react';
import { api } from '../lib/api.js';
import { useSite } from '../lib/site.jsx';
import { clock, dhakaToday } from '../lib/format.js';
import DemoNote from '../components/DemoNote.jsx';
import Field from '../components/Field.jsx';
import { banners } from '../lib/photos.js';
import PageTitle from '../components/PageTitle.jsx';

export default function Reserve() {
  const { restaurant, branches } = useSite();
  const [form, setForm] = useState({
    branch: branches[0]?.area ?? '', date: dhakaToday(), time: '', guests: 4, name: '', phone: '', note: '',
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(null);

  const bind = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      setDone(await api('/reservations', { method: 'POST', body: form }));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageTitle video="grill" photo={banners.reserve} title="Reserve a table" text="Send a request for your family or group." />
      <div className="wrap section narrow">
        {done ? (
          <div role="status">
            <h2>Request saved</h2>
            <p className="code">{done.id}</p>
            <p>{done.guests} guests at {done.branch}, {done.date} at {done.time}. The table is booked only after a confirmation call.</p>
            <DemoNote what="request" />
            <button type="button" className="btn btn-outline" onClick={() => setDone(null)}>Make another request</button>
          </div>
        ) : (
          <form className="form two" onSubmit={submit}>
            <Field label="Branch" as="select" {...bind('branch')}>
              {branches.map((b) => <option key={b.id}>{b.area}</option>)}
            </Field>
            <Field label="Guests" type="number" min={1} max={40} required {...bind('guests')} />
            <Field label="Date" type="date" min={dhakaToday()} required {...bind('date')} />
            <Field
              label="Time"
              type="time"
              min={clock(restaurant.opens)}
              max={clock(Math.min(restaurant.closes, 1440) - 1)}
              hint={`Open ${restaurant.hoursLabel}`}
              required
              {...bind('time')}
            />
            <Field label="Your name" required maxLength={80} autoComplete="name" {...bind('name')} />
            <Field label="Mobile number" required type="tel" autoComplete="tel" placeholder="01XXXXXXXXX" {...bind('phone')} />
            <div className="full">
              <Field label="Note (optional)" as="textarea" rows={3} maxLength={300} {...bind('note')} />
              <DemoNote what="request" />
              {error && <p className="error" role="alert">{error}</p>}
              <button className="btn btn-primary" disabled={busy}>{busy ? 'Sending…' : 'Request table'}</button>
            </div>
          </form>
        )}
      </div>
    </>
  );
}
