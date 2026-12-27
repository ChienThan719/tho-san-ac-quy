// Chơi không mạng: tải hết file của game vào máy, tìm bản mới. Chỉ bật ở bản đăng GitHub Pages (tools/dong-goi.mjs đánh dấu trang), chỗ khác nằm im.
// Mở từ icon ngoài Màn hình chính thì tự tải; mở trong trình duyệt thì chờ bấm nút ở Cài đặt.
const D = globalThis.document, KHO = 'tsaq-tep';
export const OF = { co: !!D?.querySelector('meta[name=offline]') && 'serviceWorker' in navigator && 'caches' in globalThis, tt: 'xet', pt: 0, moi: false };   // tt: xet | chua | tai | xong | loi; moi: bản mới đã tải xong, chờ mở lại
export const ngoaiMan = () => !!globalThis.navigator?.standalone || !!globalThis.matchMedia?.('(display-mode: standalone)').matches;
const url = t => new URL(t, D.baseURI).href, LOAI = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', mp3: 'audio/mpeg', webmanifest: 'application/manifest+json' };
let dang = null, cho = null, ban = false, lucXet = 0, hen, thu = 0;

export const chuOF = () => OF.moi ? 'Đã có bản mới.' : { xet: 'Đang xem bản trên máy…', chua: 'Tải về máy rồi thì không có mạng vẫn chơi được.', tai: `Đang tải về máy: ${OF.pt}%. Giữ game mở cho tới khi xong.`, xong: 'Đã tải xong. Không có mạng vẫn chơi được.', loi: 'Chưa tải xong. Kiểm tra mạng, game sẽ tự thử lại.' }[OF.tt];
export const htmlOF = () => !OF.co ? '' : `<h3>Chơi không mạng</h3><div id="offline">${trongOF()}</div>`;
const trongOF = () => `<p class="phu" role="status">${chuOF()}</p>${ngoaiMan() ? '' : '<p class="phu">Trên iPad, bấm Chia sẻ rồi chọn Thêm vào Màn hình chính, sau đó mở game từ icon. Tiến trình ở icon và ở Safari lưu riêng.</p>'}${OF.tt === 'tai' || OF.tt === 'xet' ? '' : `<button class="nut${OF.moi ? ' chinh' : ''}" data-act="offline">${OF.moi ? 'Cập nhật' : OF.tt === 'xong' ? 'Tìm bản mới' : 'Tải về máy'}</button>`}`;
function ve() {
  const e = D.getElementById('offline'); if (e) e.innerHTML = trongOF();
  let n = D.getElementById('banmoi'); const c = OF.moi ? 'Có bản mới, bấm để cập nhật' : OF.tt === 'tai' && !dang ? `Đang tải về máy: ${OF.pt}%` : '';
  if (!n && c) { n = D.createElement('button'); n.id = 'banmoi'; n.className = 'nut'; n.addEventListener('click', () => { if (OF.moi) doiBan(); }); D.body.append(n); }
  if (n) { n.hidden = !c; n.textContent = c; n.classList.toggle('chinh', OF.moi); n.disabled = !OF.moi; }
}
const baoXong = t => D.dispatchEvent(new CustomEvent('offline', { detail: t }));
const datBan = async (k, d) => { await k.put(url('ban-dang-dung'), new Response(JSON.stringify(d), { headers: { 'content-type': 'application/json' } })); dang = d; };
// bỏ file của các bản cũ
const don = async k => { const giu = new Set([url('ban-dang-dung')]); for (const [t, m] of Object.entries(dang.tep)) giu.add(url(`${t}?v=${m[0]}`)); for (const q of await k.keys()) if (!giu.has(q.url)) await k.delete(q); };

async function taiTep(k, t, [ma]) {
  const q = url(`${t}?v=${ma}`), r = await fetch(q, { cache: 'no-cache' }); if (!r.ok) throw new Error(`${t}: ${r.status}`);
  const d = await r.arrayBuffer(), b = [...new Uint8Array(await crypto.subtle.digest('SHA-256', d))].map(x => x.toString(16).padStart(2, '0')).join('');
  if (b !== ma) throw new Error(`${t}: chưa đúng bản`);   // máy chủ còn giữ file cũ thì lát thử lại
  await k.put(q, new Response(d, { headers: { 'content-type': LOAI[t.split('.').pop()] || 'application/octet-stream' } }));
}
// tai: false là chỉ xem có gì mới, không tải lần đầu
async function xet(tai) {
  if (ban) return; ban = true; clearTimeout(hen); lucXet = Date.now(); const cu = OF.tt;
  try {
    const k = await caches.open(KHO); if (!dang) dang = await (await k.match(url('ban-dang-dung')))?.json() || null;
    if (dang && cu !== 'loi') { OF.tt = 'xong'; ve(); }
    if (!dang && !tai) { OF.tt = 'chua'; ve(); return; }
    const r = await fetch(url('tep.json'), { cache: 'no-store' }); if (!r.ok) throw new Error('tep.json: ' + r.status); const m = await r.json();
    const co = new Set((await k.keys()).map(q => q.url)), can = Object.entries(m.tep).filter(([t, x]) => !co.has(url(`${t}?v=${x[0]}`)));
    if (can.length) {   // còn thiếu: lần đầu, bản mới, hoặc máy đã xóa bớt file
      const tong = Object.values(m.tep).reduce((a, x) => a + x[1], 0); let xong = tong - can.reduce((a, [, x]) => a + x[1], 0), i = 0, hong = null;
      const buoc = () => { const p = Math.floor(xong / tong * 100); if (p !== OF.pt || OF.tt !== 'tai') { OF.pt = p; OF.tt = 'tai'; ve(); } }; buoc();
      await Promise.all(Array.from({ length: 6 }, async () => { while (i < can.length && !hong) { const [t, x] = can[i++]; try { await taiTep(k, t, x); xong += x[1]; buoc(); } catch (e) { hong ??= e; } } })); if (hong) throw hong;
    }
    thu = 0; OF.tt = 'xong';
    if (!dang) { await datBan(k, m); await don(k); baoXong('Đã tải xong, không có mạng vẫn chơi được'); }
    else if (dang.ban !== m.ban) { cho = m; OF.moi = true; } else { cho = null; OF.moi = false; await don(k); }
    ve();
  } catch (e) {
    console.warn('Chơi không mạng:', e.message || e); OF.tt = dang ? 'xong' : 'loi'; ve();   // đã có bản đủ trên máy thì mất mạng không phải lỗi
    if (!dang || navigator.onLine) hen = setTimeout(() => xet(tai), Math.min(600, 20 * 2 ** thu++) * 1e3);
  } finally { ban = false; }
}
async function doiBan() { if (!cho) return; await datBan(await caches.open(KHO), cho); location.reload(); }   // trang tự lưu game lúc đóng (pagehide)
export async function bamOF() { if (OF.moi) return doiBan(); const co = !!dang; await xet(true); if (co && !OF.moi) baoXong(navigator.onLine ? 'Đang dùng bản mới nhất' : 'Không có mạng, chưa tìm được bản mới'); }

if (OF.co) {
  navigator.serviceWorker.register(url('sw.js'), { updateViaCache: 'none' }).catch(e => console.warn('Chơi không mạng:', e.message));
  if (ngoaiMan()) navigator.storage?.persist?.().catch(() => {});
  const chay = () => xet(ngoaiMan()); if (D.body.classList.contains('xong')) chay(); else setTimeout(chay, 3000);   // để game vào trước rồi mới tải
  D.addEventListener('visibilitychange', () => { if (!D.hidden && Date.now() - lucXet > 18e5) xet(ngoaiMan()); }); addEventListener('online', () => xet(ngoaiMan()));
}
