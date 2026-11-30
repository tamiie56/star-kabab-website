// API ar upload photo er request handle kore. Local server ar Vercel function duitai eta use kore.
import { routes } from './routes.js';
import { store } from './store.js';
import { HttpError } from './validate.js';

const MAX_BODY = 5 * 1024 * 1024;
const photoTypes = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };

export function send(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}

export function sendError(res, error) {
  const status = error.status || (error instanceof URIError ? 400 : 500);
  if (status === 500) console.error(error);
  const known = status !== 500;
  send(res, status, { error: known ? error.message : 'Something went wrong on the server.' });
}

async function readBody(req) {
  if (!['POST', 'PUT', 'PATCH'].includes(req.method)) return {};
  if (!(req.headers['content-type'] || '').startsWith('application/json')) {
    throw new HttpError(415, 'Send JSON.');
  }
  try {
    // Vercel body age thekei parse kore rakhe.
    if (req.body !== undefined) {
      return (typeof req.body === 'string' ? JSON.parse(req.body) : req.body) ?? {};
    }
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > MAX_BODY) throw new HttpError(413, 'The file is too large.');
      chunks.push(chunk);
    }
    return JSON.parse(Buffer.concat(chunks).toString() || '{}') ?? {};
  } catch (error) {
    throw error.status === 413 ? error : new HttpError(400, 'Invalid request.');
  }
}

export async function handle(req, res, url) {
  try {
    const photo = url.pathname.match(/^\/uploads\/([\w-]+\.(jpg|png|webp))$/);
    if (photo && req.method === 'GET') {
      const data = await store.readUpload(photo[1]);
      if (!data) throw new HttpError(404, 'Not found.');
      res.writeHead(200, {
        'Content-Type': photoTypes[photo[2]],
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'public, max-age=31536000, immutable',
      });
      return res.end(data);
    }
    for (const [method, pattern, handler] of routes) {
      const match = url.pathname.match(pattern);
      if (method === req.method && match) {
        const body = await readBody(req);
        return send(res, 200, await handler({ req, body, params: match.slice(1), query: url.searchParams }));
      }
    }
    throw new HttpError(404, 'Not found.');
  } catch (error) {
    return sendError(res, error);
  }
}
