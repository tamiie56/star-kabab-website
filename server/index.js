// Nijer computer ba VPS e chalanor server. Vercel e eta use hoy na (api/index.js use hoy).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const envFile = path.join(root, '.env');
if (fs.existsSync(envFile)) process.loadEnvFile(envFile);

// .env load howar por import, karon ei module gulo env variable pore.
const { handle, sendError } = await import('./app.js');
const { HttpError } = await import('./validate.js');

const distDir = process.env.DIST_DIR || path.join(root, 'dist');
const PORT = Number(process.env.PORT) || 3001;

const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.ico': 'image/x-icon',
};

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
      if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/uploads/')) {
        return await handle(req, res, url);
      }
      // Production: build kora React app. Onno shob path e index.html.
      const pathname = decodeURIComponent(url.pathname);
      if (sendFile(res, distDir, pathname) || sendFile(res, distDir, 'index.html')) return;
      throw new HttpError(404, 'Run "npm run build" first.');
    } catch (error) {
      sendError(res, error);
    }
  })
  .listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
