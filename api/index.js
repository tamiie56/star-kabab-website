// Vercel serverless function. vercel.json shob /api ar /uploads request ekhane pathay.
import { handle } from '../server/app.js';

export default function handler(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const original = url.searchParams.get('__path');
  if (original) {
    url.searchParams.delete('__path');
    url.pathname = original;
  }
  return handle(req, res, url);
}
