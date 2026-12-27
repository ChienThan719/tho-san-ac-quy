// Máy chủ nhỏ để chạy game trên máy: npm start rồi mở http://localhost:8080
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
const GAME = fileURLToPath(new URL('../game/', import.meta.url));
const LOAI = { '.json': 'application/json', '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json' };
export const moMayChu = (cong, goc = GAME) => new Promise(ok => {
  const m = createServer(async (q, r) => {
    const p = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/[\\/]$/, '/index.html'), f = join(goc, p);
    try { if (!f.startsWith(goc)) throw 0; const d = await readFile(f); r.writeHead(200, { 'content-type': LOAI[extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(d); }
    catch { r.writeHead(404); r.end(); }
  }).listen(cong, '127.0.0.1', () => ok(m));
});
if (process.argv[1] === fileURLToPath(import.meta.url)) { await moMayChu(8080); console.log('Mở http://localhost:8080'); }
