import crypto from 'node:crypto';
import { HttpError } from './validate.js';

const SESSION_MS = 8 * 60 * 60 * 1000;
const sessions = new Map();

// .env e ADMIN_PASSWORD na thakle protibar notun random password console e dekhabe.
const password = process.env.ADMIN_PASSWORD || crypto.randomBytes(9).toString('base64url');
if (!process.env.ADMIN_PASSWORD) {
  console.log(`\n  Admin password (temporary): ${password}\n  Set ADMIN_PASSWORD in .env to keep it fixed.\n`);
}

const hash = (value) => crypto.createHash('sha256').update(String(value)).digest();

export function login(attempt) {
  if (!crypto.timingSafeEqual(hash(attempt), hash(password))) {
    throw new HttpError(401, 'That password is not correct.');
  }
  const token = crypto.randomBytes(32).toString('hex');
  sessions.set(token, Date.now() + SESSION_MS);
  return token;
}

export function requireAdmin(req) {
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  const expires = sessions.get(token);
  if (!expires || expires < Date.now()) {
    sessions.delete(token);
    throw new HttpError(401, 'Please sign in again.');
  }
}

export const logout = (req) => sessions.delete((req.headers.authorization || '').replace('Bearer ', ''));
