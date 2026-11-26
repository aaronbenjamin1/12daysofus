// Local preview: `npm run dev` → http://localhost:3000
// Preview links: http://localhost:3000/?preview=dev  (everything unlocked)
//                http://localhost:3000/?preview=dev&asOf=2026-12-08T21:30  (pretend it's that moment, Pacific)
// Her link:      http://localhost:3000/?k=her  (anyone without it is view-only)
// Admin page:    http://localhost:3000/admin  (password: dev)
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

process.env.PREVIEW_KEY ??= 'dev';
process.env.ADMIN_PASSWORD ??= 'dev';
process.env.HER_KEY ??= 'her';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public');
const routes = { '/api/calendar': await import('./api/calendar.js'), '/api/choice': await import('./api/choice.js'), '/api/admin': await import('./api/admin.js') };
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp' };

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost:3000');
  const route = routes[url.pathname];
  if (route) {
    const handler = route[req.method];
    if (!handler) { res.writeHead(405).end(); return; }
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const request = new Request(url, { method: req.method, headers: req.headers, body: chunks.length ? Buffer.concat(chunks) : undefined });
    const r = await handler(request);
    res.writeHead(r.status, Object.fromEntries(r.headers));
    res.end(await r.text());
    return;
  }
  const rel = url.pathname === '/' ? 'index.html' : url.pathname === '/admin' ? 'admin.html' : path.normalize(decodeURIComponent(url.pathname)).replace(/^[\\/]+/, '');
  const file = path.join(root, rel);
  if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
  try {
    const buf = await readFile(file);
    res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
    res.end(buf);
  } catch {
    res.writeHead(404).end('Not found');
  }
}).listen(3000, () => console.log('http://localhost:3000  (preview: /?preview=dev)'));
