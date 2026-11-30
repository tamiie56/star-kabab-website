import crypto from 'node:crypto';
import { HttpError } from './validate.js';

const SESSION_MS = 8 * 60 * 60 * 1000;

// Computer e ADMIN_PASSWORD na thakle temporary password console e dekhay.
// Vercel e ADMIN_PASSWORD na dile admin login bondho thake.
let password = process.env.ADMIN_PASSWORD;
if (!password && !process.env.VERCEL) {
  password = crypto.randomBytes(9).toString('base64url');
  console.log(`\n  Admin password (temporary): ${password}\n  Set ADMIN_PASSWORD in .env to keep it fixed.\n`);
}

const hash = (value) => crypto.createHash('sha256').update(String(value)).digest();

// Token e meyad ar signature thake, tai server e session mone rakhte hoy na (serverless e dorkar).
// Password bodlale ager shob token batil hoy.
const sign = (expires) =>
  crypto.createHmac('sha256', hash(`session:${password}`)).update(String(expires)).digest('hex');

export function login(attempt) {
  if (!password) throw new HttpError(503, 'Set ADMIN_PASSWORD in the hosting settings, then redeploy.');
  if (!crypto.timingSafeEqual(hash(attempt), hash(password))) {
    throw new HttpError(401, 'That password is not correct.');
  }
  const expires = Date.now() + SESSION_MS;
  return `${expires}.${sign(expires)}`;
}

export function requireAdmin(req) {
  const [expires, signature = ''] = (req.headers.authorization || '').replace('Bearer ', '').split('.');
  const valid =
    password &&
    Number(expires) > Date.now() &&
    crypto.timingSafeEqual(hash(signature), hash(sign(expires)));
  if (!valid) throw new HttpError(401, 'Please sign in again.');
}
