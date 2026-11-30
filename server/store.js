// Data storage:
//   Nijer computer / VPS : server/db/ folder e JSON file
//   Vercel               : Upstash Redis (Vercel Storage tab theke add korte hoy)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { HttpError } from './validate.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const loadSeed = () => JSON.parse(fs.readFileSync(path.join(here, 'seed.json'), 'utf8'));

const redisUrl = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const redisToken = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

function redisStore() {
  async function run(...command) {
    const response = await fetch(redisUrl, {
      method: 'POST',
      headers: { Authorization: `Bearer ${redisToken}` },
      body: JSON.stringify(command),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || data.error) throw new Error(`Redis ${command[0]} failed: ${data.error || response.status}`);
    return data.result;
  }
  const key = (name) => `star-kabab:${name}`;

  return {
    // Admin save na kora porjonto seed.json er data dekhay.
    async getSite() {
      const saved = await run('GET', key('site'));
      return saved ? JSON.parse(saved) : loadSeed();
    },
    saveSite: (site) => run('SET', key('site'), JSON.stringify(site)),
    async list(name) {
      const rows = (await run('HVALS', key(name))).map((row) => JSON.parse(row));
      return rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    },
    add: (name, row) => run('HSET', key(name), row.id, JSON.stringify(row)),
    async update(name, id, changes) {
      const saved = await run('HGET', key(name), id);
      if (!saved) return null;
      const row = { ...JSON.parse(saved), ...changes };
      await run('HSET', key(name), id, JSON.stringify(row));
      return row;
    },
    saveUpload: (name, data) => run('SET', key(`upload:${name}`), data.toString('base64')),
    async readUpload(name) {
      const saved = await run('GET', key(`upload:${name}`));
      return saved ? Buffer.from(saved, 'base64') : null;
    },
    async hit(id, seconds) {
      const count = await run('INCR', key(`limit:${id}`));
      if (count === 1) await run('EXPIRE', key(`limit:${id}`), seconds);
      return count;
    },
  };
}

// Vercel e Redis connect na korle menu dekha jabe, kintu kichu save hobe na.
function readOnlyStore() {
  const unavailable = () => {
    throw new HttpError(503, 'Storage is not connected yet, so this cannot be saved.');
  };
  return {
    getSite: async () => loadSeed(),
    list: async () => [],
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
  if (redisUrl && redisToken) return redisStore();
  return process.env.VERCEL ? readOnlyStore() : fileStore();
}

export const store = createStore();
