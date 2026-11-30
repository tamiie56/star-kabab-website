// JSON file based storage. Choto restaurant er jonno jothesto.
// Beshi traffic hole ei file ta database (MongoDB/MySQL) diye replace korun.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const dataDir = process.env.DATA_DIR || path.join(here, 'db');
export const uploadDir = path.join(dataDir, 'uploads');
fs.mkdirSync(uploadDir, { recursive: true });

const file = (name) => path.join(dataDir, `${name}.json`);

export function read(name) {
  return JSON.parse(fs.readFileSync(file(name), 'utf8'));
}

// Age temp file e lekhe tarpor rename, jate majhpothe file noshto na hoy.
export function write(name, data) {
  const tmp = `${file(name)}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
  fs.renameSync(tmp, file(name));
}

if (!fs.existsSync(file('site'))) {
  fs.copyFileSync(path.join(here, 'seed.json'), file('site'));
}
// Purono database e photo na thakle ekbar seed theke boshay. Admin er upload kora photo bodlay na.
const current = read('site');
if (!current.restaurant.photosVersion) {
  const seed = JSON.parse(fs.readFileSync(path.join(here, 'seed.json'), 'utf8'));
  const photos = new Map(seed.menu.flatMap((c) => c.items).map((i) => [i.id, i.photo]));
  for (const item of current.menu.flatMap((c) => c.items)) item.photo ||= photos.get(item.id) || '';
  current.restaurant.photosVersion = 1;
  write('site', current);
}

for (const name of ['orders', 'reservations']) {
  if (!fs.existsSync(file(name))) write(name, []);
}
