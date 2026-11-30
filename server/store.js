// Data storage:
//   Nijer computer / VPS : server/db/ folder e JSON file
//   Supabase             : SUPABASE_URL ar SUPABASE_SECRET_KEY dile (Vercel e eta lagbe)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { HttpError } from './validate.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const loadSeed = () => JSON.parse(fs.readFileSync(path.join(here, 'seed.json'), 'utf8'));

const supabaseUrl = process.env.SUPABASE_URL?.trim().replace(/\/+$/, '').replace(/\/rest\/v1$/, '');
const supabaseKey = (process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY)?.trim();
const BUCKET = 'sk-uploads';

function supabaseStore() {
  // Notun secret key (sb_secret_...) shudhu apikey header e jay.
  // Purono service_role key (eyJ...) Authorization header eo lage.
  const auth = {
    apikey: supabaseKey,
    ...(supabaseKey.startsWith('eyJ') && { Authorization: `Bearer ${supabaseKey}` }),
  };

  const broken = (detail) => {
    console.error(`Supabase: ${detail}`);
    return new HttpError(503, 'The database could not be reached. Please try again later.');
  };

  async function request(path, options = {}) {
    let response;
    try {
      response = await fetch(`${supabaseUrl}${path}`, { ...options, headers: { ...auth, ...options.headers } });
    } catch (error) {
      throw broken(error.message);
    }
    return response;
  }

  async function rest(path, { method = 'GET', body, prefer } = {}) {
    const response = await request(`/rest/v1/${path}`, {
      method,
      body: body && JSON.stringify(body),
      headers: { 'Content-Type': 'application/json', ...(prefer && { Prefer: prefer }) },
    });
    const text = await response.text();
    if (!response.ok) throw broken(`${method} ${path.split('?')[0]} -> ${response.status} ${text}`);
    return text ? JSON.parse(text) : null;
  }

  const table = (name) => `sk_${name}`;

  async function find(name, id) {
    const rows = await rest(`${table(name)}?id=eq.${encodeURIComponent(id)}&select=data`);
    return rows[0]?.data ?? null;
  }

  return {
    // Admin save na kora porjonto (ba database e somossa hole) seed.json er menu dekhay.
    async getSite() {
      try {
        const rows = await rest('sk_site?id=eq.1&select=data');
        return rows[0]?.data ?? loadSeed();
      } catch {
        return loadSeed();
      }
    },
    saveSite: (site) =>
      rest('sk_site', { method: 'POST', body: { id: 1, data: site }, prefer: 'resolution=merge-duplicates' }),
    async list(name) {
      const rows = await rest(`${table(name)}?select=data&order=created_at.desc&limit=300`);
      return rows.map((row) => row.data);
    },
    find,
    add: (name, row) =>
      rest(table(name), { method: 'POST', body: { id: row.id, created_at: row.createdAt, data: row } }),
    async update(name, id, changes) {
      const current = await find(name, id);
      if (!current) return null;
      const row = { ...current, ...changes };
      await rest(`${table(name)}?id=eq.${encodeURIComponent(id)}`, { method: 'PATCH', body: { data: row } });
      return row;
    },
    async saveUpload(name, data) {
      const type = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' }[name.split('.').pop()];
      const response = await request(`/storage/v1/object/${BUCKET}/${name}`, {
        method: 'POST',
        body: data,
        headers: { 'Content-Type': type },
      });
      if (!response.ok) throw broken(`upload -> ${response.status} ${await response.text()}`);
    },
    async readUpload(name) {
      const response = await request(`/storage/v1/object/${BUCKET}/${name}`);
      return response.ok ? Buffer.from(await response.arrayBuffer()) : null;
    },
    hit: (id, seconds) => rest('rpc/sk_hit', { method: 'POST', body: { p_id: id, p_seconds: seconds } }),
  };
}

// Vercel e Supabase connect na korle menu dekha jabe, kintu kichu save hobe na.
function readOnlyStore() {
  const unavailable = () => {
    throw new HttpError(503, 'Storage is not connected yet, so this cannot be saved.');
  };
  return {
    getSite: async () => loadSeed(),
    list: async () => [],
    find: async () => null,
    readUpload: async () => null,
    saveSite: unavailable,
    add: unavailable,
    update: unavailable,
    saveUpload: unavailable,
    hit: async () => 0,
  };
}

function fileStore() {
  const dataDir = process.env.DATA_DIR || path.join(here, 'db');
  const uploadDir = path.join(dataDir, 'uploads');
  fs.mkdirSync(uploadDir, { recursive: true });

  const file = (name) => path.join(dataDir, `${name}.json`);
  const read = (name) => JSON.parse(fs.readFileSync(file(name), 'utf8'));
  // Age temp file e lekhe tarpor rename, jate majhpothe file noshto na hoy.
  const write = (name, data) => {
    fs.writeFileSync(`${file(name)}.tmp`, JSON.stringify(data, null, 2));
    fs.renameSync(`${file(name)}.tmp`, file(name));
  };

  if (!fs.existsSync(file('site'))) write('site', loadSeed());
  // Purono database e photo na thakle ekbar seed theke boshay. Admin er upload kora photo bodlay na.
  const current = read('site');
  if (!current.restaurant.photosVersion) {
    const photos = new Map(loadSeed().menu.flatMap((c) => c.items).map((i) => [i.id, i.photo]));
    for (const item of current.menu.flatMap((c) => c.items)) item.photo ||= photos.get(item.id) || '';
    current.restaurant.photosVersion = 1;
    write('site', current);
  }
  for (const name of ['orders', 'reservations']) {
    if (!fs.existsSync(file(name))) write(name, []);
  }

  const hits = new Map();

  return {
    getSite: async () => read('site'),
    saveSite: async (site) => write('site', site),
    list: async (name) => read(name),
    find: async (name, id) => read(name).find((r) => r.id === id) ?? null,
    add: async (name, row) => write(name, [row, ...read(name)]),
    async update(name, id, changes) {
      const rows = read(name);
      const row = rows.find((r) => r.id === id);
      if (!row) return null;
      Object.assign(row, changes);
      write(name, rows);
      return row;
    },
    saveUpload: async (name, data) => fs.writeFileSync(path.join(uploadDir, name), data),
    async readUpload(name) {
      const target = path.join(uploadDir, name);
      return fs.existsSync(target) ? fs.readFileSync(target) : null;
    },
    async hit(id, seconds) {
      const now = Date.now();
      const recent = (hits.get(id) || []).filter((t) => now - t < seconds * 1000);
      hits.set(id, [...recent, now]);
      return recent.length + 1;
    },
  };
}

function createStore() {
  if (supabaseUrl && supabaseKey) return supabaseStore();
  return process.env.VERCEL ? readOnlyStore() : fileStore();
}

export const store = createStore();
