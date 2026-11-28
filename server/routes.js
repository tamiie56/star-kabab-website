import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { read, write, uploadDir } from './store.js';
import { login, logout, requireAdmin } from './auth.js';
import * as v from './validate.js';

export const ORDER_STATUS = ['new', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled'];
export const BOOKING_STATUS = ['new', 'confirmed', 'completed', 'cancelled'];

const newCode = (prefix) => `${prefix}-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

const dhakaNow = () =>
  new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Dhaka', dateStyle: 'short', timeStyle: 'short' }).format(new Date());

// Simple rate limit: ek IP theke 10 minute e koybar request kora jabe.
const hits = new Map();
function limit(req, bucket, max) {
  const key = `${bucket}:${req.socket.remoteAddress}`;
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= max) throw new v.HttpError(429, 'Too many attempts. Please wait a few minutes.');
  hits.set(key, [...recent, now]);
}

function createOrder({ req, body }) {
  limit(req, 'order', 20);
  const dishes = new Map(read('site').menu.flatMap((c) => c.items).map((i) => [i.id, i]));
  if (!Array.isArray(body.items) || !body.items.length || body.items.length > 60) {
    throw new v.HttpError(400, 'Your cart is empty.');
  }
  // Dam client theke neya hoy na, server er menu theke hisab hoy.
  const items = body.items.map((line) => {
    const { id, qty } = line ?? {};
    const dish = dishes.get(id);
    if (!dish || !dish.available) {
      throw new v.HttpError(409, `${dish?.name || 'A dish in your cart'} is not available now. Remove it and try again.`);
    }
    return { id, name: dish.name, price: dish.price, from: dish.from, qty: v.int(qty, 'Quantity', 1, 50) };
  });
  const type = v.oneOf(body.type, 'order type', ['delivery', 'takeaway']);
  const order = {
    id: newCode('SK'),
    createdAt: new Date().toISOString(),
    status: 'new',
    type,
    name: v.text(body.name, 'Name', { max: 80 }),
    phone: v.mobile(body.phone),
    address: v.text(body.address, 'Delivery address', { required: type === 'delivery' }),
    note: v.text(body.note, 'Note', { max: 300, required: false }),
    items,
    total: items.reduce((sum, i) => sum + i.price * i.qty, 0),
  };
  write('orders', [order, ...read('orders')]);
  return order;
}

function trackOrder({ req, query }) {
  limit(req, 'track', 60);
  const phone = v.mobile(query.get('phone'));
  const code = v.text(query.get('code'), 'Order code', { max: 20 }).toUpperCase();
  const order = read('orders').find((o) => o.id === code && o.phone === phone);
  if (!order) throw new v.HttpError(404, 'No order matches that code and mobile number.');
  const { id, status, type, items, total, createdAt } = order;
  return { id, status, type, items, total, createdAt };
}

function createReservation({ req, body }) {
  limit(req, 'booking', 20);
  const { branches, restaurant } = read('site');
  const date = v.text(body.date, 'Date', { max: 10 });
  const time = v.text(body.time, 'Time', { max: 5 });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date)) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    throw new v.HttpError(400, 'Choose a valid date and time.');
  }
  if (`${date} ${time}` <= dhakaNow()) throw new v.HttpError(400, 'Choose a time in the future.');
  const [h, m] = time.split(':').map(Number);
  if (h * 60 + m < restaurant.opens || h * 60 + m >= restaurant.closes) {
    throw new v.HttpError(400, `Choose a time between ${restaurant.hoursLabel}.`);
  }
  const booking = {
    id: newCode('TB'),
    createdAt: new Date().toISOString(),
    status: 'new',
    branch: v.oneOf(body.branch, 'branch', branches.map((b) => b.area)),
    date,
    time,
    guests: v.int(body.guests, 'Guests', 1, 40),
    name: v.text(body.name, 'Name', { max: 80 }),
    phone: v.mobile(body.phone),
    note: v.text(body.note, 'Note', { max: 300, required: false }),
  };
  write('reservations', [booking, ...read('reservations')]);
  return booking;
}

function setStatus(collection, allowed) {
  return ({ req, body, params }) => {
    requireAdmin(req);
    const rows = read(collection);
    const row = rows.find((r) => r.id === params[0]);
    if (!row) throw new v.HttpError(404, 'Not found.');
    row.status = v.oneOf(body.status, 'status', allowed);
    write(collection, rows);
    return row;
  };
}

function upload({ req, body }) {
  requireAdmin(req);
  const data = Buffer.from(String(body.data || ''), 'base64');
  // File er extension na, ashol content dekhe type thik kora hoy.
  let ext = '';
  if (data.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) ext = 'jpg';
  else if (data.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]))) ext = 'png';
  else if (data.subarray(0, 4).toString() === 'RIFF' && data.subarray(8, 12).toString() === 'WEBP') ext = 'webp';
  if (!ext) throw new v.HttpError(400, 'Use a JPG, PNG or WebP photo.');
  if (data.length > 3 * 1024 * 1024) throw new v.HttpError(400, 'Photo must be smaller than 3 MB.');
  const name = `${crypto.randomUUID()}.${ext}`;
  fs.writeFileSync(path.join(uploadDir, name), data);
  return { url: `/uploads/${name}` };
}

export const routes = [
  ['GET', /^\/api\/site$/, () => read('site')],
  ['POST', /^\/api\/orders$/, createOrder],
  ['GET', /^\/api\/orders\/track$/, trackOrder],
  ['POST', /^\/api\/reservations$/, createReservation],
  ['POST', /^\/api\/admin\/login$/, ({ req, body }) => {
    limit(req, 'login', 10);
    return { token: login(body.password) };
  }],
  ['POST', /^\/api\/admin\/logout$/, ({ req }) => ({ ok: logout(req) })],
  ['GET', /^\/api\/admin\/inbox$/, ({ req }) => {
    requireAdmin(req);
    return { orders: read('orders'), reservations: read('reservations') };
  }],
  ['PATCH', /^\/api\/admin\/orders\/([\w-]+)$/, setStatus('orders', ORDER_STATUS)],
  ['PATCH', /^\/api\/admin\/reservations\/([\w-]+)$/, setStatus('reservations', BOOKING_STATUS)],
  ['PUT', /^\/api\/admin\/site$/, ({ req, body }) => {
    requireAdmin(req);
    const next = v.site(body, read('site'));
    write('site', next);
    return next;
  }],
  ['POST', /^\/api\/admin\/upload$/, upload],
];
