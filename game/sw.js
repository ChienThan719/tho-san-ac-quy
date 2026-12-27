// Trả file đã tải về máy để chơi không mạng. Việc tải và đổi bản là của ui/offline.js; ở đây chỉ đọc bản đang dùng (mục 'ban-dang-dung' trong kho).
const KHO = 'tsaq-tep', GOC = new URL('./', self.location).href;
let dang = null;
const docBan = async () => { const r = await (await caches.open(KHO)).match(GOC + 'ban-dang-dung'); return r ? r.json() : null; };
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || !q.url.startsWith(GOC) || u.search) return;
  const ten = decodeURIComponent(u.href.slice(GOC.length).split('#')[0]) || 'index.html'; if (ten === 'tep.json' || ten === 'sw.js') return;
  e.respondWith((async () => {
    try {
      if (q.mode === 'navigate' || !dang) dang = await docBan();   // mở lại trang thì mới đổi bản, để một lần chơi luôn dùng file cùng bản
      const m = dang?.tep[ten]; if (m) { const r = await (await caches.open(KHO)).match(`${GOC}${ten}?v=${m[0]}`); if (r) return r; }
    } catch { /* kho hỏng thì lấy trên mạng */ }
    return fetch(q);
  })());
});
