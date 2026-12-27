// Nhạc nền và tiếng động (Web Audio, không thư viện), chỉ là phần nghe, không đụng logic. Bản đồ gọi nghe() mỗi khung hình với những gì đang hiện trên màn;
// hàm này tự đoán tiếng từ thay đổi của người, quái và `bay` như ghiNhan trong ui/anhsang.js. Lệnh và bảng gọi phat(). Máy chỉ cho phát sau lần chạm đầu tiên.
import { NHAC, NHAC_CHUNG, DOI_NHAC, TIENG, LAP, TOI_DA, MUC_SO } from '../data/am.js';
import { nhomQuai } from '../data/quai.js';
import { CONG_VT } from '../data/vaythanh.js';

// Bài nên phát: canh bản đồ đang xem, dem trời tối, mua mùa đang diễn ra, boss có trận boss ở bản đồ đó, vay đang Quỷ Vây Thành
export function baiNhac({ canh, dem, mua, boss, vay }) {
  if (boss) return 'boss'; if (canh === 'bi' || canh === 'dt' || canh === 'ng') return 'nguc'; if (canh !== 'tran') return canh;
  return vay ? 'vay' : NHAC[mua] ? mua : dem ? 'dem' : 'tran';
}
let ctx = null, tong, gNhac, gTieng, muc = { nhac: 1, tieng: 2 }, dangPhat = 0, so = 0, hong = 0; const kho = new Map(), dau = new Map(), nho = new WeakMap(), thay = new WeakSet(), lap = {}; let hien = {};
let bai = null, baiCho = '', tuCho = 0, truoc = 0;   // bai: bài đang phát (một vòng lặp), baiCho: bài muốn đổi sang
const dan = (p, v, giay = .3) => { const t = ctx.currentTime; p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.linearRampToValueAtTime(v, t + giay); };

// Tải và giải mã một file; nhạc giải mã ở 32 kHz cho đỡ tốn bộ nhớ và chỉ giữ hai bài gần nhất. Lỗi mạng thì thử lại sau 30 giây.
function tai(f) {
  const co = kho.get(f); if (co && !(co.loi && performance.now() - co.loi > 3e4)) return co; const o = { b: null, loi: 0, luc: performance.now() }; kho.set(f, o);
  if (f.startsWith('n-')) { const cu = [...kho].filter(([k, v]) => k.startsWith('n-') && k !== f && k !== bai?.f).sort((a, b) => a[1].luc - b[1].luc); for (const [k] of cu.slice(0, Math.max(0, cu.length - 1))) kho.delete(k); }
  fetch(`am/${f}.mp3`).then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(d => (f.startsWith('n-') ? new OfflineAudioContext(2, 1, 32000) : ctx).decodeAudioData(d)).then(b => { o.b = b; }).catch(() => { o.loi = performance.now(); hong++; }); return o;
}
// Một vòng lặp không vấp: gần hết file thì phát tiếp lượt sau, hai lượt chồng lên nhau `chong` giây
function vongLap(f, dich, chong) {
  const g = ctx.createGain(); g.gain.value = 0; g.connect(dich); let het = 0, ds = [];
  const phat = dau => { const o = tai(f); o.luc = performance.now(); if (!o.b) return; const s = ctx.createBufferSource(), v = ctx.createGain(), t = ctx.currentTime, d = o.b.duration; s.buffer = o.b; if (dau) v.gain.value = 1; else { v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(1, t + chong); } v.gain.setValueAtTime(1, t + d - chong); v.gain.linearRampToValueAtTime(0, t + d); s.connect(v).connect(g); s.start(t); het = t + d - chong; ds.push(s); s.onended = () => { ds = ds.filter(x => x !== s); v.disconnect(); }; };
  return { f, muc: -1, buoc() { if (!ds.length) phat(true); else if (ctx.currentTime >= het) phat(false); }, to(v, giay) { if (Math.abs(v - this.muc) < .02 && (v || !this.muc)) return; this.muc = v; dan(g.gain, v, giay); this.im = v ? 0 : ctx.currentTime + giay; }, tat() { for (const s of ds) try { s.stop(); } catch { /* đã dừng */ } g.disconnect(); }, get chay() { return ds.length > 0; } };
}
function mo() {
  if (!ctx) {
    if (!muc.nhac && !muc.tieng) return; const C = globalThis.AudioContext || globalThis.webkitAudioContext; if (!C) return; try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch { /* máy cũ không có */ }   // theo nút im lặng của iPad, không tắt nhạc của app khác
    ctx = new C(); tong = ctx.createDynamicsCompressor(); tong.connect(ctx.destination); gNhac = ctx.createGain(); gTieng = ctx.createGain(); gNhac.connect(tong); gTieng.connect(tong); gNhac.gain.value = MUC_SO[muc.nhac] * NHAC_CHUNG; gTieng.gain.value = MUC_SO[muc.tieng]; taiTieng();
  }
  if (ctx.state !== 'running' && !document.hidden) ctx.resume().catch(() => 0);
}
const taiTieng = () => { if (muc.tieng) for (const k in TIENG) for (let i = 0; i < TIENG[k][0]; i++) tai(`t-${k}${i}`); };
export const AM = {
  bat() { for (const e of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, mo, { capture: true, passive: true }); document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend(); else ctx.resume().catch(() => 0); }); },
  muc(nhac, tieng) { const cu = muc; muc = { nhac, tieng }; if (!ctx) return; dan(gNhac.gain, MUC_SO[nhac] * NHAC_CHUNG); dan(gTieng.gain, MUC_SO[tieng], .05); if (tieng && !cu.tieng) taiTieng(); },
  get so() { return so; },   // số lần đã gọi phat, để biết một nút đã có tiếng riêng chưa
  get tin() { return { ctx: ctx?.state || '', bai: bai?.f || '', nhac: !!bai?.chay, tai: [...kho.values()].filter(o => o.b).length, hong, lap: Object.keys(lap), so }; },
  // v: to nhỏ 0–1, pan: trái phải −1 tới 1, tre: phát sau mấy giây
  phat(ten, { v = 1, pan = 0, tre = 0 } = {}) {
    so++; const [n, to, cach] = TIENG[ten]; if (!ctx || ctx.state !== 'running' || !muc.tieng || v < .03) return; const t = ctx.currentTime + tre; if (t - (dau.get(ten) ?? -9) < cach || dangPhat >= TOI_DA) return;
    const b = tai(`t-${ten}${Math.floor(Math.random() * n)}`).b; if (!b) return; dau.set(ten, t); const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.playbackRate.value = cach < .2 && ten !== 'bam' ? .94 + Math.random() * .12 : 1; g.gain.value = to * v; s.connect(g);
    let cuoi = g; if (pan && ctx.createStereoPanner) { cuoi = ctx.createStereoPanner(); cuoi.pan.value = Math.max(-1, Math.min(1, pan)); g.connect(cuoi); } cuoi.connect(gTieng); dangPhat++; s.onended = () => { dangPhat--; cuoi.disconnect(); }; s.start(t);
  },
  // k: { manh: [{ c, nguoi, quai, bay, dx, dy }], canh, cho: (x, y) bản đồ lớn → [to 0–1, pan], z, toi 0–1, troi, mua, boss, vay: S.r.vt hoặc null, bi, lua: [x, y] lò rèn, che: đang mở bảng }
  nghe(k) {
    const cu = hien; hien = {}; for (const m of k.manh) hien[m.c] = this.canh(m, k, cu[m.c]); if (!ctx || ctx.state !== 'running') return; const T = ctx.currentTime, dt = Math.min(1, T - truoc); if (dt < .1) return; truoc = T;
    // nhạc
    const f = muc.nhac ? 'n-' + baiNhac({ ...k, dem: k.toi > .5 }) : ''; if (f !== baiCho) { baiCho = f; tuCho = T; }
    if ((bai?.f || '') !== f && (!bai || !f || T - tuCho >= DOI_NHAC.cho) && (!f || tai(f).b)) { if (bai) { const c = bai; c.to(0, DOI_NHAC.dan); setTimeout(() => c.tat(), DOI_NHAC.dan * 1000 + 200); } bai = f ? vongLap(f, gNhac, 2) : null; } if (bai) { bai.buoc(); if (bai.f === f) bai.to(NHAC[f.slice(2)], DOI_NHAC.dan); }
    // khung cảnh
    const xa = Math.min(1, .35 + k.z * .65) * (k.che ? .5 : 1), mua = !k.bi && (k.troi === 'mua' || k.troi === 'giong'), rong = k.canh === 'tran' || k.canh === 'rung', vay = !!k.vay;
    const can = { mua: mua ? k.troi === 'giong' ? 1 : .8 : 0, gio: k.bi ? .5 : k.troi === 'giong' ? 1 : k.troi === 'suong' || k.canh === 'nui' || k.mua === 'xmas' ? .6 : 0, chim: rong && !mua && !vay && k.toi < .4 && k.mua !== 'xmas' ? 1 : 0, de: (rong || k.canh === 'dam') && !mua && !vay && k.toi > .6 && k.mua !== 'xmas' ? 1 : 0, lua: k.canh === 'tran' ? k.cho(...k.lua)[0] : k.canh === 'nui' ? .5 : 0 };
    for (const t in LAP) { const v = muc.tieng ? can[t] * xa * LAP[t][0] : 0; let l = lap[t]; if (!l) { if (v < .03) continue; l = lap[t] = vongLap(`t-${t}0`, gTieng, LAP[t][1]); } l.to(v < .03 ? 0 : v, 1.5); if (l.im && T > l.im) { l.tat(); delete lap[t]; } else l.buoc(); }
  },
  canh({ c, nguoi, quai, bay, dx, dy }, k, cu) {
    const giam = k.che ? .4 : 1, keu = (ten, x, y, v = 1, tre = 0) => { const [g, pan] = k.cho(x + dx, y + dy); if (g > 0) this.phat(ten, { v: g * v * giam, pan, tre }); };
    for (const b of bay) { if (!b.kieu && !b.vong || thay.has(b)) continue; thay.add(b); if (b.kieu === 'thap') keu('cung', b.x, b.y); else if (b.kieu !== 'nemda') keu(b.kieu === 'set' ? 'sam' : 'chieu', b.x, b.y); }
    for (const h of nguoi) {
      const r = h.r, n = nho.get(h) || { danh: r.danh, ban: r.ban, cap: h.cap }; if (r.danh > (n.danh || 0) + .02 && h.nghe !== 'arc' && h.nghe !== 'mag') keu(h.nghe === 'ass' ? 'dam' : 'chem', r.x, r.y, 1, r.danh * .3);
      if (r.ban && !n.ban) keu(h.nghe === 'mag' ? 'phep' : 'cung', r.x, r.y); if (h.cap > n.cap) keu('cap', r.x, r.y); n.danh = r.danh; n.ban = r.ban; n.cap = h.cap; nho.set(h, n);
    }
    const nay = new Set(quai); for (const m of quai) { const n = nho.get(m) || {}; if (m.trung > (n.trung || 0)) keu('trung', m.x, m.y); if (m.no > (n.no || 0) + .1) keu('dap', m.x, m.y); else if (m.danh > (n.danh || 0) && m.hang === 'thulinh') keu('dap', m.x, m.y, .45); n.trung = m.trung; n.no = m.no; n.danh = m.danh; nho.set(m, n); }
    for (const m of cu || []) if (!nay.has(m) && m.hp <= 0) keu('nga' + (m.boss || !(m.loai >= 0) ? 2 : nhomQuai(m.loai)), m.x, m.y, m.boss ? 1.6 : 1);
    if (k.vay && c === 'tran') k.vay.cong?.forEach((C, i) => { const n = nho.get(C) || {}; if (C.rung > (n.rung || 0)) keu('dap', CONG_VT[i].x, CONG_VT[i].y, .4); n.rung = C.rung; nho.set(C, n); }); return nay;
  },
};
