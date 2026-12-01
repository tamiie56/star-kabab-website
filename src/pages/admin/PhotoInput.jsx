import { useState } from 'react';
import { api } from '../../lib/api.js';
import Icon from './Icon.jsx';

const toBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = () => reject(new Error('Could not read the photo.'));
    reader.readAsDataURL(file);
  });

export default function PhotoInput({ label, value, onChange, token, onError }) {
  const [busy, setBusy] = useState(false);

  async function pick(e) {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) return onError(new Error('Photo must be smaller than 3 MB.'));
    setBusy(true);
    try {
      const { url } = await api('/admin/upload', { method: 'POST', token, body: { data: await toBase64(file) } });
      onChange(url);
    } catch (err) {
      onError(err);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="photo-input">
      {value && <img src={value} alt="" />}
      <label className="adm-btn">
        <Icon name="image" />
        {busy ? 'Uploading…' : label}
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={pick} disabled={busy} />
      </label>
      {value && <button type="button" onClick={() => onChange('')}>Remove photo</button>}
    </div>
  );
}
