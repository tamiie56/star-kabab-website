import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const envFile = path.join(root, '.env');
if (fs.existsSync(envFile)) process.loadEnvFile(envFile);

// .env load howar por import, karon ei module gulo env variable pore.
const { routes } = await import('./routes.js');
const { uploadDir } = await import('./store.js');
const { HttpError } = await import('./validate.js');

const distDir = process.env.DIST_DIR || path.join(root, 'dist');
const PORT = Number(process.env.PORT) || 3001;
const MAX_BODY = 5 * 1024 * 1024;

const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.ico': 'image/x-icon',
};

function send(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}

async function readBody(req) {
  if (!['POST', 'PUT', 'PATCH'].includes(req.method)) return {};
  if (!(req.headers['content-type'] || '').startsWith('application/json')) {
    throw new HttpError(415, 'Send JSON.');
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) throw new HttpError(413, 'The file is too large.');
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString() || '{}') ?? {};
  } catch {
    throw new HttpError(400, 'Invalid request.');
  }
}

function sendFile(res, base, relative) {
  const target = path.resolve(base, `.${path.posix.normalize(`/${relative}`)}`);
  if (!target.startsWith(path.resolve(base) + path.sep) || !fs.existsSync(target) || !fs.statSync(target).isFile()) {
    return false;
  }
  res.writeHead(200, {
    'Content-Type': types[path.extname(target)] || 'application/octet-stream',
    'X-Content-Type-Options': 'nosniff',
  });
  fs.createReadStream(target).pipe(res);
  return true;
}

http
  .createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      if (url.pathname.startsWith('/api/')) {
        for (const [method, pattern, handler] of routes) {
          const match = url.pathname.match(pattern);
          if (method === req.method && match) {
            const body = await readBody(req);
            return send(res, 200, await handler({ req, body, params: match.slice(1), query: url.searchParams }));
          }
        }
        throw new HttpError(404, 'Not found.');
      }
      const pathname = decodeURIComponent(url.pathname);
      if (pathname.startsWith('/uploads/')) {
        if (sendFile(res, uploadDir, pathname.slice(9))) return;
        throw new HttpError(404, 'Not found.');
      }
      // Production: build kora React app. Onno shob path e index.html.
      if (sendFile(res, distDir, pathname) || sendFile(res, distDir, 'index.html')) return;
      throw new HttpError(404, 'Run "npm run build" first.');
    } catch (error) {
      const status = error.status || (error instanceof URIError ? 400 : 500);
      if (status === 500) console.error(error);
      send(res, status, { error: status === 500 ? 'Something went wrong on the server.' : error.message });
    }
  })
  .listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
