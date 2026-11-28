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
for (const name of ['orders', 'reservations']) {
  if (!fs.existsSync(file(name))) write(name, []);
}
