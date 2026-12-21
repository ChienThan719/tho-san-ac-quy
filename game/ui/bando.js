// Bản đồ thị trấn trên canvas: kéo, chụm để phóng, bấm vào công trình.
import { BAN_DO, CONG_TRINH } from '../data/congtrinh.js';
import { HINH, HIEU_UNG } from '../art/hinh.js';
import { capCT, daMo } from '../logic/thitran.js';
import { doToi } from '../logic/thoigian.js';

const LE = { x: 80, y: 130 }, NEN_RONG = BAN_DO.w + 160, NEN_CAO = BAN_DO.h + 210;
const PHONG_MAX = 2.4;
const TT = Object.entries(CONG_TRINH).map(([id, c]) => ({ id, ...c })).sort((a, b) => a.y - b.y);

const taiAnh = src => new Promise((ok, loi) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => loi(new Error('Không tải được hình ' + src)); i.src = src; });

export async function taoBanDo(canvas, { layS, bamCongTrinh, vungChe }) {
  const [nen, hinh] = await Promise.all(['art/nen-thitran.webp', 'art/congtrinh.webp'].map(taiAnh));
  const g = canvas.getContext('2d', { alpha: false });
  const cam = { x: 1400, y: 800, z: 1 };
  let W = 0, H = 0, dpr = 1, chon = null, bay = null, quan = { x: 0, y: 0 };

  // quầng sáng dựng sẵn, vẽ lại nhiều lần cho nhẹ
  const quang = document.createElement('canvas'); quang.width = quang.height = 128;
  { const q = quang.getContext('2d'), r = q.createRadialGradient(64, 64, 2, 64, 64, 64);
    r.addColorStop(0, 'rgba(255,190,96,.95)'); r.addColorStop(.35, 'rgba(255,150,60,.38)'); r.addColorStop(1, 'rgba(255,120,40,0)');
    q.fillStyle = r; q.fillRect(0, 0, 128, 128); }

  const phongMin = () => Math.max(.3, Math.min(W / 1500, H / 1000));
  const kep = () => {
    cam.z = Math.min(PHONG_MAX, Math.max(phongMin(), cam.z));
    cam.x = Math.min(BAN_DO.w - 150, Math.max(150, cam.x)); cam.y = Math.min(BAN_DO.h - 150, Math.max(120, cam.y));
  };
  const doCo = () => {
    const r = canvas.getBoundingClientRect(), dau = !W;
    W = r.width; H = r.height; dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    if (dau) { cam.z = Math.min(1.15, Math.max(.72, W / 1150)); cam.y = 790; }
    kep();
  };
  new ResizeObserver(doCo).observe(canvas); doCo();

  // --- vẽ ---
  const ve1 = (ten, x, y, k = 1) => { const r = HINH[ten], s = r[4] * k; g.drawImage(hinh, r[0], r[1], r[2], r[3], x - r[5] * s, y - r[6] * s, r[2] * s, r[3] * s); };
  const hop = c => { const r = HINH[c.id], s = r[4]; return { x: c.x - r[5] * s, y: c.y - r[6] * s, w: r[2] * s, h: r[3] * s }; };

  function hieuUng(c, T, tinh) {
    const e = HIEU_UNG[c.id]; if (!e) return;
    for (const [x, y, k] of e.lua || []) ve1('lua' + (tinh ? 0 : (Math.floor(T * 8 + x) % 5 + 5) % 5), c.x + x, c.y + y, k);
    if (tinh) return;
    for (const [x, y, m] of e.khoi || []) {
      g.fillStyle = m === 'p' ? 'rgb(120,220,120)' : m === 'd' ? 'rgb(66,60,57)' : 'rgb(150,144,138)';
      for (let i = 0; i < 6; i++) {
        const p = (T * .3 + i / 6) % 1; g.globalAlpha = .42 * (1 - p);
        g.beginPath(); g.arc(c.x + x + Math.sin(T * 1.3 + i * 2) * 3 * p + p * 10, c.y + y - p * 46, 2.5 + p * 7, 0, 7); g.fill();
      }
      g.globalAlpha = 1;
    }
  }

  // đèn đêm: [x, y, bán kính] so với chân công trình; phần của hình Gemini đặt tay theo ảnh
  const DEN = { bank: [[-47, -40, 34], [-3, -20, 34]], library: [[-51, -90, 46], [31, -90, 46], [-79, -88, 26], [82, -103, 26]], spring: [[0, -68, 72], [-77, -98, 28]], stele: [[0, -100, 70], [-66, -56, 34], [68, -56, 34]] };
  function dem(S, T, tinh) {
    const d = doToi(S.gio); if (d <= 0) return;
    g.globalCompositeOperation = 'multiply'; g.globalAlpha = d; g.fillStyle = '#5a6396'; g.fillRect(-LE.x - 2000, -LE.y - 2000, NEN_RONG + 4000, NEN_CAO + 4000);
    g.globalCompositeOperation = 'lighter';
    for (const c of TT) {
      if (!daMo(S, c.id)) continue;
      const e = HIEU_UNG[c.id] || {}, L = [...(e.sang || []), ...(e.lua || []).map(l => [l[0], l[1] - 14, 60 * l[2] + 30]), ...(DEN[c.id] || [])];
      for (const [x, y, r] of L) { const n = tinh ? 1 : 1 + .08 * Math.sin(T * 7 + x) + .05 * Math.sin(T * 3.1 + y), R = r * 1.5 * n; g.globalAlpha = d * .62; g.drawImage(quang, c.x + x - R, c.y + y - R, R * 2, R * 2); }
    }
    for (const [x, y] of [[-178, -40], [178, -40], [-178, 70], [178, 70]]) { g.globalAlpha = d * .7; g.drawImage(quang, 1400 + x - 60, 840 + y - 92, 120, 120); }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  }

  function nhan(S, c) {
    // chữ giữ nguyên cỡ trên màn hình, dù phóng to hay thu nhỏ
    const [px, py] = raMan(c.x, c.y + 14), co = 12 + S.caiDat.chu * 1.5, mo = daMo(S, c.id);
    if (px < -90 || px > W + 90 || py < -30 || py > H + 30) return;
    const chu = c.ten, phu = !mo ? 'Mở ở Tòa thị chính cấp ' + c.moO : c.coCap ? 'Cấp ' + capCT(S, c.id) : '';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `700 ${co}px Nunito, sans-serif`; const w1 = g.measureText(chu).width;
    g.font = `700 ${co - 2}px Nunito, sans-serif`; const w2 = phu ? g.measureText(phu).width : 0;
    const w = Math.max(w1, w2) + 16, h = phu ? co * 2 + 8 : co + 9;
    g.fillStyle = c.id === chon ? '#e9b44cf2' : '#17110de0'; g.beginPath(); g.roundRect(px - w / 2, py, w, h, 5); g.fill();
    g.fillStyle = c.id === chon ? '#24160a' : mo ? '#f6ead3' : '#b9afa3'; g.font = `700 ${co}px Nunito, sans-serif`; g.fillText(chu, px, py + co / 2 + 5);
    if (phu) { g.fillStyle = c.id === chon ? '#4a2f10' : mo ? '#e9b44c' : '#a0958a'; g.font = `700 ${co - 2}px Nunito, sans-serif`; g.fillText(phu, px, py + co * 1.5 + 5); }
  }

  const tam = () => { const v = vungChe(); return [(W - v.phai) / 2, (H - v.duoi) / 2]; };
  const raMan = (x, y) => { const [a, b] = tam(); return [a + (x - cam.x) * cam.z, b + (y - cam.y) * cam.z]; };
  const raDat = (px, py) => { const [a, b] = tam(); return [cam.x + (px - a) / cam.z, cam.y + (py - b) / cam.z]; };

  let truoc = 0;
  function ve(T) {
    const S = layS(), dt = Math.min(.05, T - truoc), tinh = S.caiDat.giamHieuUng; truoc = T;
    if (bay) {
      const k = tinh ? 1 : 1 - Math.exp(-dt * 9); cam.x += (bay.x - cam.x) * k; cam.y += (bay.y - cam.y) * k;
      if (Math.hypot(bay.x - cam.x, bay.y - cam.y) < 1) bay = null;
    } else if (!ngon.size && (Math.abs(quan.x) > 4 || Math.abs(quan.y) > 4)) {
      cam.x -= quan.x * dt / cam.z; cam.y -= quan.y * dt / cam.z; const m = Math.exp(-dt * 5); quan.x *= m; quan.y *= m; kep();
    }
    const [ox, oy] = tam();
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#14100d'; g.fillRect(0, 0, W, H);
    g.setTransform(dpr * cam.z, 0, 0, dpr * cam.z, dpr * (ox - cam.x * cam.z), dpr * (oy - cam.y * cam.z));
    g.imageSmoothingEnabled = cam.z * dpr < 1.3; g.imageSmoothingQuality = 'medium';
    g.drawImage(nen, -LE.x, -LE.y, NEN_RONG, NEN_CAO);
    for (const c of TT) {
      if (c.id === chon) { g.strokeStyle = '#e9b44c'; g.lineWidth = 3 / cam.z; g.globalAlpha = .55 + (tinh ? .3 : .3 * Math.sin(T * 4)); const b = hop(c); g.beginPath(); g.ellipse(c.x, c.y + 4, Math.max(60, b.w * .52), Math.max(26, b.w * .2), 0, 0, 7); g.stroke(); g.globalAlpha = 1; }
      const mo = daMo(S, c.id);
      if (!mo) g.globalAlpha = .85;
      ve1(mo ? c.id : c.id + '_khoa', c.x, c.y); g.globalAlpha = 1;
      if (mo) hieuUng(c, T, tinh);
    }
    dem(S, T, tinh);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (cam.z > .5) for (const c of TT) nhan(S, c); else if (chon) nhan(S, TT.find(c => c.id === chon));
  }

  // --- điều khiển ---
  const ngon = new Map(); let keo = null;
  const vt = e => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const phongTai = (px, py, z) => { const [x, y] = raDat(px, py); cam.z = z; kep(); const [a, b] = tam(); cam.x = x - (px - a) / cam.z; cam.y = y - (py - b) / cam.z; kep(); };
  canvas.addEventListener('pointerdown', e => {
    if (e.button) return;
    canvas.setPointerCapture(e.pointerId); ngon.set(e.pointerId, vt(e)); bay = null; quan = { x: 0, y: 0 };
    keo = ngon.size === 1 ? { ...vt(e), di: false, luc: performance.now() } : { di: true };
  });
  canvas.addEventListener('pointermove', e => {
    const cu = ngon.get(e.pointerId); if (!cu) return; const p = vt(e);
    if (ngon.size === 1) {
      if (!keo.di && Math.hypot(p.x - keo.x, p.y - keo.y) < 8) return;
      const lan1 = !keo.di; keo.di = true;
      const nay = performance.now(), dt = Math.max(8, nay - keo.luc) / 1000; keo.luc = nay;
      if (!lan1) { quan.x = quan.x * .6 + (p.x - cu.x) / dt * .4; quan.y = quan.y * .6 + (p.y - cu.y) / dt * .4; }
      cam.x -= (p.x - cu.x) / cam.z; cam.y -= (p.y - cu.y) / cam.z; kep();
    } else if (ngon.size === 2) {
      const kia = [...ngon].find(([i]) => i !== e.pointerId)[1], d0 = Math.hypot(cu.x - kia.x, cu.y - kia.y), d1 = Math.hypot(p.x - kia.x, p.y - kia.y);
      cam.x -= (p.x - cu.x) / 2 / cam.z; cam.y -= (p.y - cu.y) / 2 / cam.z;
      if (d0 > 10) phongTai((p.x + kia.x) / 2, (p.y + kia.y) / 2, cam.z * d1 / d0);
    }
    ngon.set(e.pointerId, p);
  });
  const tha = e => {
    const p = ngon.get(e.pointerId); if (!p) return; ngon.delete(e.pointerId);
    if (e.type === 'pointerup' && keo && !keo.di) bamCongTrinh(trung(...raDat(p.x, p.y)));
    if (keo && performance.now() - keo.luc > 80) quan = { x: 0, y: 0 };
    if (ngon.size) { keo = { di: true, luc: performance.now() }; quan = { x: 0, y: 0 }; }
  };
  canvas.addEventListener('pointerup', tha); canvas.addEventListener('pointercancel', tha);
  canvas.addEventListener('wheel', e => { e.preventDefault(); bay = null; const p = vt(e); phongTai(p.x, p.y, cam.z * Math.exp(-e.deltaY * .0015)); }, { passive: false });

  // công trình ở trước (y lớn) được ưu tiên; nhãn tên cũng bấm được
  function trung(x, y) {
    for (const c of [...TT].reverse()) { const b = hop(c), le = 8 / cam.z; if (x > b.x - le && x < b.x + b.w + le && y > b.y + b.h * .08 && y < c.y + 14 + 34 / cam.z) return c.id; }
    return null;
  }

  return {
    ve, raMan,
    chon(id, tuiDen) { chon = id; if (id && tuiDen) { const c = CONG_TRINH[id]; bay = { x: c.x, y: Math.max(120, c.y - 70) }; quan = { x: 0, y: 0 }; } },
  };
}
