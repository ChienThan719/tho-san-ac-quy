// Bản đồ trên canvas: thị trấn và ba khu săn là bốn mảnh hình thoi ghép liền (VI_TRI trong data/quai.js). Camera dùng tọa độ bản đồ lớn,
// người và quái dùng tọa độ của mảnh mình đứng. 'canh' là mảnh đang nằm giữa màn hình. Kéo, chụm để phóng, bấm vào công trình hoặc thợ săn.
import { dsHen } from '../logic/hen.js';
import { BAN_DO, CONG_TRINH } from '../data/congtrinh.js';
import { HINH, HIEU_UNG } from '../art/hinh.js';
import { VAT } from '../art/nen-vat.js';
import { capCT, daMo } from '../logic/thitran.js';
import { doToi } from '../logic/thoigian.js';
import { trongTran, chiSo, dangTrong, dangChe } from '../logic/thosan.js';
import { NC, NHU_CAU, NGUONG } from '../data/thosan.js';
import { DS_KHU, HANG, KHU, VI_TRI, THE_GIOI } from '../data/quai.js';
import { BOSS } from '../data/boss.js';
import { BI_CANH, CANH_RIENG } from '../data/bicanh.js';
import { NGUC, canhTang } from '../data/nguc.js';
import { tangDau } from '../logic/nguc.js';
import { trangThaiTuan, trangThaiBC, BANG_BC } from '../logic/bicanh.js';
import { soGon } from '../logic/dinhdang.js';
import { taiKhu, tenQuai } from '../logic/san.js';
import { HIEU_LUC } from '../data/trangbi.js';
import { MAU_CHIEU } from '../data/kynang.js';
import { trongNha } from '../logic/duong.js';
import { coXong } from '../logic/bangtin.js';
import { DS_THU, THU, O_THU } from '../data/thucung.js';
import { hinhNguoi, khung, nhich } from './nguoi.js';
import { DANG, veDang, buocVe, songVaXac } from './quai.js';
import { choMo } from '../logic/thamhiem.js';
import { buocDoan, veCon, denBao, trungCon } from './doan.js';
import { CONG_VT } from '../data/vaythanh.js';
import { taoAnhSang } from './anhsang.js';
import { dangTroi } from '../logic/troi.js';
import { coQuaSK } from '../logic/sotay.js';
import { kMua, coHop, danhHieu, ngayTet } from '../logic/mua.js';
import { MUA } from '../data/mua.js';
import { AM } from './am.js';
import { dsTrang, veTrang, denTrang, trungCay, veLac, veTuyet, veHoa, vePhao, hinhLac, dangLac, KQ } from './vemua.js';
import { hienCong, veCong, denCong, yVe, trungCong, veDan, mauCong, bienCong } from './vevaythanh.js';

const CT = 36, LE = { x: 80, y: 130 }, MANH = ['tran', ...DS_KHU.filter(k => k !== 'dam'), 'dam'], PHONG_MAX = 2.4;   // MANH: xa vẽ trước
const tamManh = c => ({ x: VI_TRI[c].x + BAN_DO.w / 2, y: VI_TRI[c].y + BAN_DO.h / 2 }), GIUA = { x: THE_GIOI.w / 2, y: THE_GIOI.h / 2 };
const thoi = (x, y, o, rx, ry) => Math.abs(x - o.x) / rx + Math.abs(y - o.y) / ry;   // dưới 1 là trong hình thoi
const manhTai = (x, y) => MANH.reduce((a, b) => thoi(x, y, tamManh(b), 1400, 840) < thoi(x, y, tamManh(a), 1400, 840) ? b : a);
const TT = Object.entries(CONG_TRINH).map(([id, c]) => ({ id, ...c })).sort((a, b) => a.y - b.y);
const VE = [...TT, ...VAT.map(([id, x, y, lat]) => ({ id, x, y, lat, vat: true }))].sort((a, b) => a.y - b.y);   // công trình lẫn đồ trang trí, xa vẽ trước

const taiAnh = src => new Promise((ok, loi) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => loi(new Error('Không tải được hình ' + src)); i.src = src; });

const anhHen = new Image(); anhHen.src = 'art/linh-nhom.webp';   // 5 ô 64: túi đồ là 0, sách là 2
const anhThu = new Image(); anhThu.src = 'art/thucung.webp';   // 3 × 11 ô 96, hàng theo DS_THU

export async function taoBanDo(canvas, { layS, bamCongTrinh, bamCay, bamCong, bamNguoi, bamCon, vungChe, doiCanh }) {
  const [hinh, hinhQuai, hinhMoi, hinhBoss, hinhHu, hinhN3, hinhN4, ...nen] = await Promise.all(['art/congtrinh.webp', 'art/quai.webp', 'art/quai-moi.webp', 'art/boss.webp', 'art/boss-hu.webp', 'art/icon-nghe3.webp', 'art/icon-nghe4.webp', ...MANH.map(k => `art/nen-${k === 'tran' ? 'thitran' : k}.webp`)].map(taiAnh));
  // Ánh sáng mới: thế giới vẽ vào canvas ẩn `the`, anhsang.js chiếu sáng rồi hiện ở canvas #anhsang nằm dưới; canvas #bando chỉ còn chữ, biển tên, thanh máu. Không dùng được thì vẽ hết vào #bando như cũ.
  let g = canvas.getContext('2d'); const gChu = g, the = document.createElement('canvas'), gThe = the.getContext('2d', { alpha: false }), cGL = document.createElement('canvas'); cGL.id = 'anhsang'; canvas.before(cGL);
  let AS = null, net = 2, khoaNet = false, fpsCu = 0, camV = null; let tuyetV = 0, hoaV = 0; const mucPhao = S => { const n = ngayTet(S); return n < -50 || S.r?.vt ? 0 : n >= 0 && n <= 3 ? 2 : 1; }, troiV = { mua: 0, suong: 0, giong: 0 }, doK = { t: 0, n: 0, cham: 0 }; try { AS = taoAnhSang(cGL); } catch (e) { console.warn('Không bật được ánh sáng', e); }
  cGL.addEventListener('webglcontextrestored', () => { try { AS = taoAnhSang(cGL); } catch { AS = null; } });
  const bongDen = new WeakMap(), den1 = o => { let c = bongDen.get(o); if (!c) { c = document.createElement('canvas'); c.width = o.naturalWidth || o.width; c.height = o.naturalHeight || o.height; const q = c.getContext('2d'); q.drawImage(o, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#04080c'; q.fillRect(0, 0, c.width, c.height); bongDen.set(o, c); } return c; };   // bản đen của một tờ hình, làm bóng đổ
  const cam = { x: GIUA.x, y: 800, z: 1 }; let canh = 'tran', bi = null; const anhBC = {};   // bi: bí cảnh đang xem ('bi', 'dt', 'ng' là Ngục Sâu) hoặc null, mỗi cái một bản đồ riêng; nền và hình boss chỉ tải khi vào lần đầu
  const vaoBi = c => { c = CANH_RIENG.includes(c) ? c : null; if (c === bi) return false; bi = c; if (bi && !anhBC[bi]) { const [nen, boss] = anhBC[bi] = [new Image(), new Image()]; nen.src = `art/nen-${bi}.webp`; boss.src = `art/boss-${bi === 'bi' ? 'thu' : bi}.webp`; } return true; };
  let W = 0, H = 0, dpr = 1, chon = null, theo = null, bay = null, quan = { x: 0, y: 0 };

  // quầng sáng dựng sẵn, vẽ lại nhiều lần cho nhẹ
  const taoQuang = m => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const q = c.getContext('2d'), r = q.createRadialGradient(64, 64, 2, 64, 64, 64);
    r.addColorStop(0, `rgba(${m[0]},.95)`); r.addColorStop(.35, `rgba(${m[1]},.38)`); r.addColorStop(1, `rgba(${m[2]},0)`); q.fillStyle = r; q.fillRect(0, 0, 128, 128); return c;
  };
  const quang = { v: taoQuang(['255,190,96', '255,150,60', '255,120,40']), x: taoQuang(['110,230,235', '40,170,190', '20,120,150']), d: taoQuang(['255,90,70', '220,40,30', '160,20,20']) };

  const phongMin = () => Math.max(.05, Math.min(.5, W / (bi ? 2950 : 5900), (H - 160) / (bi ? 1750 : 3500)));   // thu nhỏ hết cỡ thì thấy cả bản đồ
  const kep = () => {
    cam.z = Math.min(PHONG_MAX, Math.max(phongMin(), cam.z));
    // tâm màn hình luôn nằm trong hình thoi lớn; càng thu nhỏ càng về giữa
    const m = phongMin(), het = .96 * Math.min(1, (cam.z - m) / Math.max(.01, .5 - m)), o = bi ? tamManh(bi) : GIUA, d = thoi(cam.x, cam.y, o, bi ? 1400 : GIUA.x, bi ? 840 : GIUA.y); if (d > het) { const k = het / d; cam.x = o.x + (cam.x - o.x) * k; cam.y = o.y + (cam.y - o.y) * k; }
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
  const veVat = c => { if (!c.lat) return ve1(c.id, c.x, c.y); g.save(); g.translate(c.x, c.y); g.scale(-1, 1); ve1(c.id, 0, 0); g.restore(); };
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

  // --- thợ săn ---
  let oNoi = []; const KN = .8, hien = h => h.r && h.r.st !== 'trong';
  // Vầng trăng khuyết sau lưng khi đang trong trạng thái của vũ khí bậc 7; sang: lúc Trăng che của bộ 5 món
  function vangTrang(r, T, sang) {
    const x = r.x, y = r.y - 27, R = sang ? 35 : 30, q = g.createRadialGradient(x, y, R * .3, x, y, R * 1.35), nhip = Math.sin(T * 3);
    q.addColorStop(0, sang ? 'rgba(214,202,255,.8)' : 'rgba(150,130,255,.5)'); q.addColorStop(.65, sang ? 'rgba(150,120,255,.55)' : 'rgba(118,92,230,.34)'); q.addColorStop(1, 'rgba(90,60,200,0)');
    g.fillStyle = q; g.beginPath(); g.arc(x, y, R * 1.35, 0, 7); g.fill(); g.globalAlpha = .8 + .15 * nhip; g.fillStyle = sang ? '#ffffff' : '#d9d0ff';
    g.beginPath(); g.arc(x, y, R, .75, 4.7); g.arc(x + R * .3, y - R * .16, R * .86, 4.45, .98, true); g.closePath(); g.fill();
    if (sang) { g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, R, 0, 7); g.stroke(); } g.globalAlpha = 1;
  }
  // Thú cưng chạy theo chủ: xa quá thì đuổi theo, tới gần thì đứng lại. h.r.thu, h.r.thu2 là chỗ đang đứng, không lưu. Con thứ hai chạy sau con thứ nhất một quãng.
  function theoChu(h, T, o) {
    const r = h.r, k = O_THU[o], xa = o * 26; let p = r[k]; if (!p || p.c !== r.c || Math.hypot(p.x - r.x, p.y - r.y) > 190) p = r[k] = { x: r.x - r.mat * (30 + xa), y: r.y + 3 + o * 7, c: r.c, mat: r.mat, T, chay: false };
    const dt = Math.min(.1, Math.max(0, T - p.T)), dx = r.x - p.x, dy = r.y + o * 7 - p.y, d = Math.hypot(dx, dy); p.T = T; if (d > 42 + xa) p.chay = true; else if (d < 30 + xa) p.chay = false;
    if (p.chay && dt) { const s = Math.min(d - 26 - xa, dt * Math.max(60, d * 2.4)); p.x += dx / d * s; p.y += dy / d * s; if (Math.abs(dx) > 4) p.mat = dx > 0 ? 1 : -1; } return p;
  }
  function veThu(h, t, p, T, tinh) {
    if (!anhThu.complete || !anhThu.naturalWidth) return; const bay = THU[t.l].bay, cot = p.chay || bay && !tinh ? tinh ? 1 : 1 + Math.floor(T / .14 + h.id) % 2 : 0;
    g.fillStyle = '#0005'; g.beginPath(); g.ellipse(p.x, p.y, 11, 3.5, 0, 0, 7); g.fill(); g.save(); g.translate(p.x, p.y + 2 - (bay ? 12 + (tinh ? 0 : 2 * Math.sin(T * 5 + h.id)) : 0)); g.scale(p.mat, 1); g.imageSmoothingEnabled = true; g.drawImage(anhThu, cot * 96, DS_THU.indexOf(t.l) * 96, 96, 96, -CT / 2, -CT, CT, CT); g.restore();
  }
  function veTS(h, T, tinh) {
    const ds = O_THU.map((k, o) => h[k] && [h[k], theoChu(h, T, o)]).filter(Boolean).sort((a, b) => a[1].y - b[1].y); for (const [t, p] of ds) if (p.y <= h.r.y) veThu(h, t, p, T, tinh); veNguoiSan(h, T, tinh); for (const [t, p] of ds) if (p.y > h.r.y) veThu(h, t, p, T, tinh);
  }
  function veNguoiSan(h, T, tinh) {
    const r = h.r, o = hinhNguoi(h), [i, j] = khung(h);
    g.fillStyle = '#0005'; g.beginPath(); g.ellipse(r.x, r.y, 11, 4, 0, 0, 7); g.fill();
    if (h.id === theo) { g.strokeStyle = '#e9b44c'; g.lineWidth = 2.5; g.beginPath(); g.ellipse(r.x, r.y, 16, 7, 0, 0, 7); g.stroke(); }
    if (!tinh && !h.chet && (r.c !== 'tran' || r.st === 'vt') && (r.tt > 0 || dangChe(r))) vangTrang(r, T, dangChe(r));
    if (r.lop) { g.strokeStyle = '#b8f0a8'; g.lineWidth = 2; g.globalAlpha = .8; g.beginPath(); g.ellipse(r.x, r.y - 22, 23, 32, 0, 0, 7); g.stroke(); g.globalAlpha = 1; }
    if (r.khien) { g.strokeStyle = '#8fd0ff'; g.lineWidth = 2; g.globalAlpha = .8; g.beginPath(); g.ellipse(r.x, r.y - 22, 19, 28, 0, 0, 7); g.stroke(); g.globalAlpha = 1; }
    if (r.aura && !h.chet) { g.fillStyle = '#5fc23a'; g.globalAlpha = tinh ? .24 : .2 + .06 * Math.sin(T * 5); g.beginPath(); g.ellipse(r.x, r.y, HIEU_LUC.tam, HIEU_LUC.tam * .6, 0, 0, 7); g.fill(); g.globalAlpha = 1; }
    if (r.hl && !h.chet && (r.hl[0] > 0 || r.hl[1] > 0)) { g.strokeStyle = MAU_CHIEU[h.nghe]; g.lineWidth = 3; g.globalAlpha = tinh ? .7 : .55 + .3 * Math.sin(T * 8); g.beginPath(); g.ellipse(r.x, r.y, 20, 9, 0, 0, 7); g.stroke(); g.globalAlpha = 1; }   // chiêu còn hiệu lực
    if (r.an && !h.chet) { g.fillStyle = '#ffe9a8'; g.strokeStyle = '#fff3c8'; g.lineWidth = 2; g.globalAlpha = tinh ? .25 : .2 + .08 * Math.sin(T * 6); g.beginPath(); g.ellipse(r.x, r.y - 24, 26, 34, 0, 0, 7); g.fill(); g.globalAlpha = .8; g.stroke(); g.globalAlpha = 1; }   // Thánh Ân
    if (r.keo4?.nen) { const { p } = r.keo4; g.fillStyle = '#5a0f1a'; g.strokeStyle = '#ff4a5a'; g.lineWidth = 2; g.globalAlpha = tinh ? .4 : .36 + .08 * Math.sin(T * 5); g.beginPath(); g.ellipse(p.x, p.y, HIEU_LUC.tam, HIEU_LUC.tam * .6, 0, 0, 7); g.fill(); g.globalAlpha = .7; g.stroke(); for (let i = 0; i < 3; i++) cung(p.x, p.y, 100 - i * 30, 60 - i * 18, (tinh ? 0 : T) * (i % 2 ? -1 : 1) + i, 2.2); g.globalAlpha = 1; }   // đất nguyền rủa
    if (!h.chet) {   // nghề 4: đang được Hiệu Triệu, khiên Thánh Quang, mũi tên phục thù, ngọn lửa băng, Ấn, quả cầu mana
      const quay = tinh ? 0 : T, nhip = (k, v) => { g.globalAlpha = tinh ? k : k + v * Math.sin(T * 6); };
      if (r.trieu) { g.strokeStyle = '#ffb04a'; g.lineWidth = 2; nhip(.65, .2); cung(r.x, r.y, 28, 13, quay * 2, 2.4); cung(r.x, r.y, 28, 13, quay * 2 + 3.14, 2.4); }
      if (r.thanh || r.song) { g.fillStyle = r.thanh ? '#ffe27a' : '#b8f0a8'; nhip(.2, .06); g.beginPath(); g.ellipse(r.x, r.y - 24, 22, 32, 0, 0, 7); g.fill(); }
      if (r.phuc > 0) { g.strokeStyle = '#ff5a4a'; g.lineWidth = 2.5; nhip(.75, .2); cung(r.x, r.y - 22, 20, 28, quay * 3, 1.6); cung(r.x, r.y - 22, 20, 28, quay * 3 + 3.14, 1.6); }
      if (r.satDa || r.bong || r.luc || r.thoat) { g.strokeStyle = r.satDa ? '#c8b48a' : r.thoat ? '#fff3c8' : '#9a7ad0'; g.lineWidth = 2; nhip(.6, .15); for (let i = 0; i < 4; i++) cung(r.x, r.y - 22, 23, 32, i * 1.571 + .3, 1); }   // đang nhận ít sát thương hơn
      if (r.mong || r.set) { g.fillStyle = r.mong ? '#c79bff' : '#9fd4ff'; for (let i = 0; i < 3; i++) { const q = tinh ? .5 : (T * .9 + i / 3) % 1; g.globalAlpha = .8 * (1 - q); g.fillRect(r.x - 14 + i * 13, r.y - 10 - q * 40, 3, 8); } }
      if (r.hap) { g.strokeStyle = '#ff4a5a'; g.lineWidth = 2; nhip(.7, .2); cung(r.x, r.y, 18, 8, 0, 7); }
      if (r.ngon) for (let i = 0; i < 6; i++) { const a = quay * 3 + i * 1.047; g.globalAlpha = .85; g.fillStyle = i % 2 ? '#9fdcff' : '#ff8a3c'; g.beginPath(); g.arc(r.x + Math.cos(a) * 26, r.y - 20 + Math.sin(a) * 12, 4.5, 0, 7); g.fill(); }
      if (r.an4) for (let i = 0; i < r.an4.n; i++) { const x = r.x + (i - (r.an4.n - 1) / 2) * 9, y = r.y + 9; g.globalAlpha = 1; g.fillStyle = '#ffd45a'; g.strokeStyle = '#3a2408'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y - 4); g.lineTo(x + 3.5, y); g.lineTo(x, y + 4); g.lineTo(x - 3.5, y); g.closePath(); g.fill(); g.stroke(); }
      if (r.cau) for (let i = 0; i < r.cau.n; i++) { const a = quay * 1.8 + i * 6.283 / r.cau.n, x = r.x + Math.cos(a) * 25, y = r.y - 28 + Math.sin(a) * 9; g.globalAlpha = 1; g.fillStyle = '#2f7fe0'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); g.fillStyle = '#d8f0ff'; g.beginPath(); g.arc(x - 1.5, y - 1.5, 1.8, 0, 7); g.fill(); }
      g.globalAlpha = 1;
    }
    if (!h.chet) {   // nghề 3: hào quang xung trận, kết giới, đang xoay lốc hoặc phán quyết, dạng Dạ Quỷ, linh thú đi cạnh
      const mo = (k, v) => { g.globalAlpha = tinh ? k : k + v * Math.sin(T * 6); };
      if (r.lenh) { g.strokeStyle = '#ff6a4a'; g.lineWidth = 2.5; mo(.7, .2); cung(r.x, r.y, 24, 11, 0, 7); }
      if (r.kg) { g.fillStyle = g.strokeStyle = '#ffd45a'; g.lineWidth = 1.5; mo(.16, .05); g.beginPath(); g.ellipse(r.x, r.y - 22, 25, 34, 0, 0, 7); g.fill(); g.globalAlpha = .7; g.stroke(); }
      if (r.xt) { g.strokeStyle = '#f0d0a0'; g.lineWidth = 2; g.globalAlpha = .7; for (let i = 0; i < 3; i++) cung(r.x, r.y - 22, 21, 30, (tinh ? 0 : T * 2) + i * 2.09, 1.1); }
      if (r.n3 > 0 && h.nghe === 'kni' || h.n3?.i === 1 && h.nghe === 'mag') { const to = h.nghe === 'kni'; g.fillStyle = to ? '#8a4ae0' : '#5a2a70'; mo(to ? .38 : .3, .08); g.beginPath(); g.ellipse(r.x, r.y - 26, to ? 24 : 20, to ? 38 : 33, 0, 0, 7); g.fill(); }
      if (h.n3?.i === 0 && h.nghe === 'mag') { const nhay = r.linh > 0 && !tinh ? Math.sin(r.linh * 6.28) * -16 : tinh ? 0 : Math.sin(T * 4) * 1.5; g.globalAlpha = .95; g.save(); g.translate(r.x - r.mat * 24, r.y + nhay); g.scale(-r.mat, 1); g.imageSmoothingEnabled = true; g.drawImage(hinhN3, 0, 192, 96, 96, -15, -29, 30, 30); g.restore(); }
      g.globalAlpha = 1;
    }
    if (!o) return;
    g.save(); if (h.chet) g.globalAlpha = tinh ? .5 : .45 + .12 * Math.sin(T * 3); g.translate(r.x + (tinh || h.chet ? 0 : nhich(h) * r.mat), r.y - (h.chet ? 8 : 0)); g.scale(r.mat * KN, KN); g.imageSmoothingEnabled = false;
    // đứng yên thì phần từ hông trở lên nhún theo nhịp thở, mỗi người một nhịp; vẽ chân cao thêm 1 điểm ảnh để không hở
    const { w, h: ch, x: kx, y: ky } = o.k, dx = -32 - kx, dy = -61 - ky, hong = ky + 49;
    if (i || j || h.chet || tinh) g.drawImage(o, i * w, j * ch, w, ch, dx, dy, w, ch); else { g.drawImage(o, 0, hong, w, ch - hong, dx, dy + hong, w, ch - hong); g.drawImage(o, 0, 0, w, hong + 1, dx, dy + .6 * (1 + Math.sin(T * 2.6 + h.id * 1.7)), w, hong + 1); }
    g.restore();
  }
  // --- quái --- dáng đi, đánh, ngã ở ui/quai.js; ở đây chỉ vẽ bóng, vầng màu rồi gọi veDang. xac: { t } khi con quái đang ngã. CQ: đơn vị bản đồ cho mỗi điểm ảnh
  const CQ = .4, moXac = x => x ? Math.max(0, 1 - x.t / .3) : 1;   // bóng dưới chân; lúc ngã veDang tự vẽ bóng theo thân
  const nhuom = (hang, n, mau) => { const c = document.createElement('canvas'); c.width = 384; c.height = 192 * n; const x = c.getContext('2d'), v = () => x.drawImage(hinhQuai, 0, hang * 192, 384, c.height, 0, 0, 384, c.height); v(); x.globalCompositeOperation = 'color'; x.globalAlpha = .7; x.fillStyle = mau; x.fillRect(0, 0, 384, c.height); x.globalAlpha = 1; x.globalCompositeOperation = 'destination-in'; v(); return c; };
  // đệ Hư Không: hai loài quái Núi Lửa nhuộm tím. Loài 6–8 ở quai-moi.webp
  const hinhDe = nhuom(4, 2, '#6b4a9e'), DANG_DE = [4, 5].map((i, hang) => ({ ...DANG[i], hang }));
  function veQuai(m, tinh, dt, xac) {
    if (m.mua) { g.globalAlpha = .4 * moXac(xac); g.fillStyle = MUA[m.mua].mau; g.beginPath(); g.ellipse(m.x, m.y, 22, 9, 0, 0, 7); g.fill(); g.globalAlpha = 1; return veLac(g, m, truoc, { tinh, xac }); }
    const H = HANG[m.hang];
    if (H.mau && !xac) { g.globalAlpha = .5; g.fillStyle = H.mau; g.beginPath(); g.ellipse(m.x, m.y, 24 * H.to, 10 * H.to, 0, 0, 7); g.fill(); g.globalAlpha = 1; g.strokeStyle = H.mau; g.lineWidth = 2; g.stroke(); }
    g.globalAlpha = moXac(xac); g.fillStyle = '#0006'; g.beginPath(); g.ellipse(m.x, m.y, 17 * H.to, 6 * H.to, 0, 0, 7); g.fill(); g.globalAlpha = 1;
    veDang(g, m, m.de ? DANG_DE[m.loai - 4] : DANG[m.loai], m.de ? hinhDe : m.loai > 5 ? hinhMoi : hinhQuai, (m.de ? 'de' : '') + m.loai, CQ * H.to, { dt, tinh, xac });
  }
  // choáng: sao quay trên đầu (hóa đá: sao và vòng tím); bị giảm tốc đánh: vòng băng dưới chân; nhận thêm sát thương: vòng đỏ đứt nét; giảm ATK: vòng tím; hoảng loạn: dấu ! trên đầu
  function trangThaiQuai(m, T, tinh) {
    const to = HANG[m.hang].to; if (m.cham) { g.strokeStyle = '#9fd4ff'; g.lineWidth = 2.5; g.globalAlpha = .85; g.beginPath(); g.ellipse(m.x, m.y, 21 * to, 9 * to, 0, 0, 7); g.stroke(); g.globalAlpha = 1; }
    if (m.them) { g.strokeStyle = '#ff6a4a'; g.lineWidth = 2; g.setLineDash([5, 4]); g.beginPath(); g.ellipse(m.x, m.y, 25 * to, 11 * to, 0, 0, 7); g.stroke(); g.setLineDash([]); }
    if (m.yeu) { g.strokeStyle = '#b06ae0'; g.lineWidth = 2; g.globalAlpha = .7; g.beginPath(); g.ellipse(m.x, m.y, 17 * to, 7 * to, 0, 0, 7); g.stroke(); g.globalAlpha = 1; }
    if (m.loa) { g.fillStyle = '#fff3c8'; g.strokeStyle = '#e9b44c'; g.lineWidth = 1.5; g.beginPath(); g.ellipse(m.x, m.y - 72 * to, 8, 4, 0, 0, 7); g.fill(); g.stroke(); }   // lóa mắt
    if (m.hoang > 0) { g.fillStyle = '#c79bff'; const y = m.y - 74 * to + (tinh ? 0 : Math.sin(T * 14) * 2); g.fillRect(m.x - 2.5, y - 14, 5, 11); g.fillRect(m.x - 2.5, y, 5, 4.5); }
    if (m.hoaDa > 0) { g.fillStyle = '#8f86a8'; g.globalAlpha = .55; g.beginPath(); g.ellipse(m.x, m.y - 26 * to, 17 * to, 32 * to, 0, 0, 7); g.fill(); g.globalAlpha = 1; }
    if (m.choang > 0) for (let i = 0; i < 3; i++) { const a = (tinh ? 0 : T * 5) + i * 2.09; g.fillStyle = m.hoaDa > 0 ? '#b9a8d8' : '#ffe07a'; g.fillRect(m.x + Math.cos(a) * 14 * to - 2, m.y - 66 * to + Math.sin(a) * 4 - 2, 4.5, 4.5); }
  }
  // Hiệu ứng nghề 2, 3, 4, tên như HINH2, HINH3, HINH4 trong logic/chieu.js. p: 0 → 1, ngau(i): số ngẫu nhiên cố định của lần tung này
  const cung = (x, y, rx, ry, a, dai) => { g.beginPath(); g.ellipse(x, y, rx, ry, 0, a, a + dai); g.stroke(); }, keMot = (x, y, u, v) => { g.beginPath(); g.moveTo(x, y); g.lineTo(u, v); g.stroke(); };
  const VE2 = {
    set(b, p, ngau) { const n = Math.floor(b.t * 16); for (const [mau, w] of [['#fff3a066', 13], ['#ffe98a', 5], ['#ffffff', 2]]) { g.strokeStyle = mau; g.lineWidth = w * (1 - p * .5); g.beginPath(); g.moveTo(b.x + 46, b.y - 420); for (let i = 1; i < 9; i++) { const y = b.y - 420 + i * 46; g.lineTo(b.x + 46 - i * 5 + (ngau(i + n) - .5) * 44, y); } g.lineTo(b.x, b.y - 8); g.stroke(); } },
    vong(b, p) { g.fillStyle = '#1a0508'; const k = g.globalAlpha; g.globalAlpha = k * .55; g.beginPath(); g.ellipse(b.x, b.y - 26, 40 * (1 - p * .4), 36 * (1 - p * .4), 0, 0, 7); g.fill(); g.globalAlpha = k; g.lineWidth = 5; for (let i = 0; i < 6; i++) cung(b.x, b.y - 26, 46 - i * 6, 41 - i * 6, i * 1.4 + p * 9, 1.9); },
    bua(b, p, ngau) { g.lineWidth = 5; cung(b.x, b.y, b.vong * p, b.vong * .6 * p, 0, 7); g.lineWidth = 3; for (let i = 0; i < 9; i++) { const a = i * .7 + ngau(i) * .4, d = b.vong * Math.min(1, p * 2) * (.6 + .4 * ngau(i + 9)), x = b.x + Math.cos(a) * d * .5, y = b.y + Math.sin(a) * d * .3; keMot(b.x, b.y, x, y + 5); keMot(x, y + 5, b.x + Math.cos(a) * d, b.y + Math.sin(a) * d * .6); } },
    tenmua(b, p, ngau) { g.lineWidth = 2.5; for (let i = 0; i < 26; i++) { const a = ngau(i) * 6.28, d = b.vong * Math.sqrt(ngau(i + 40)), cao = Math.max(0, 1 - p * 2.2 + ngau(i + 80) * .5) * 190, x = b.x + Math.cos(a) * d, y = b.y + Math.sin(a) * d * .6 - cao; keMot(x - 6, y - 28, x, y); keMot(x - 5, y - 7, x, y); keMot(x + 3, y - 8, x, y); } },
    xuyen(b, p) { const dx = b.x - b.tu.x, dy = b.y - b.tu.y, k = Math.min(1.5, .3 + p * 3), x = b.tu.x + dx * k, y = b.tu.y - 22 + dy * k; g.lineWidth = 9 * (1 - p) + 2; keMot(b.tu.x, b.tu.y - 22, x, y); g.strokeStyle = '#fff'; g.lineWidth = 3; keMot(b.tu.x, b.tu.y - 22, x, y); if (k > 1) { g.strokeStyle = b.mau; cung(b.x, b.y - 22, 34 * p, 34 * p, 0, 7); } },
    chim(b, p) {   // hai cánh vỗ, đầu, đuôi lửa
      const k = Math.min(1, p * 1.9), x = b.tu.x + (b.x - b.tu.x) * k, y = b.tu.y - 78 + (b.y - b.tu.y + 48) * k, v = Math.sin(p * 24) * 12; g.globalAlpha = Math.min(1, 2 - 2 * p);
      for (const [mau, q] of [['#d8431a', 1], ['#ffb03a', .6]]) {
        g.fillStyle = mau; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x, y - 5 * q); g.quadraticCurveTo(x + s * 22 * q, y - (30 + v) * q, x + s * 56 * q, y - (26 + v) * q); g.quadraticCurveTo(x + s * 46 * q, y - (8 + v * .5) * q, x + s * 34 * q, y - 3 * q); g.quadraticCurveTo(x + s * 22 * q, y + 10 * q, x, y + 14 * q); g.fill(); }
        for (const s of [-1, 0, 1]) { g.beginPath(); g.moveTo(x - 6 * q, y + 8 * q); g.quadraticCurveTo(x + s * 12 * q, y + 26 * q, x + s * 20 * q, y + (46 - Math.abs(s) * 8) * q); g.quadraticCurveTo(x + s * 6 * q, y + 26 * q, x + 6 * q, y + 8 * q); g.fill(); } g.beginPath(); g.arc(x, y - 13 * q, 7 * q, 0, 7); g.fill();
      } if (k === 1) { g.lineWidth = 4; cung(b.x, b.y - 22, 50 * p, 44 * p, 0, 7); }
    },
    bang(b, p, ngau) { g.lineWidth = 4; for (let i = 0; i < 5; i++) cung(b.x, b.y - i * 24, b.vong * (.45 + i * .1), b.vong * (.2 + i * .045), i * 1.3 + p * 8, 2.6); for (let i = 0; i < 22; i++) { const a = i * .9 + p * 5, d = b.vong * (.3 + .7 * ngau(i)); g.fillRect(b.x + Math.cos(a) * d, b.y + Math.sin(a) * d * .5 - ngau(i + 30) * 90, 5, 5); } },
    da(b, p) { const y = b.y - 92, h = 17 * Math.min(1, p * 4); g.lineWidth = 4; g.fillStyle = '#2b1838'; g.beginPath(); g.ellipse(b.x, y, 34, h, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = b.mau; g.beginPath(); g.ellipse(b.x, y, 6, h * .85, 0, 0, 7); g.fill(); g.lineWidth = 3; for (let i = 0; i < 3; i++) cung(b.x, y + 24 + (b.y - y - 24) * ((p * 2 + i / 3) % 1), 24, 9, 0, 7); },
    thienthach(b, p) { const k = Math.min(1, p * 2.4), x = b.x + 150 * (1 - k), y = b.y - 300 * (1 - k); if (k < 1) { for (let i = 7; i >= 0; i--) { g.fillStyle = i > 4 ? '#c23a1a88' : i > 1 ? '#ff7a3caa' : '#ffd05a'; g.beginPath(); g.arc(x + i * 9, y - 14 - i * 18, 30 - i * 2.6, 0, 7); g.fill(); } g.fillStyle = '#4a3a36'; g.beginPath(); g.arc(x, y - 14, 24, 0, 7); g.fill(); } else { const q = (p - .417) / .583; g.fillStyle = '#ff8a3c66'; g.beginPath(); g.ellipse(b.x, b.y, b.vong * q, b.vong * .6 * q, 0, 0, 7); g.fill(); g.lineWidth = 8 * (1 - q) + 2; cung(b.x, b.y, b.vong * q, b.vong * .6 * q, 0, 7); } },
    hac(b, p) { g.lineWidth = 5 * (1 - p) + 1; cung(b.x, b.y - 8, b.vong * .7 * p, b.vong * .42 * p, 0, 7); },
    anh(b, p) { const dx = b.x - b.tu.x, dy = b.y - b.tu.y; for (let i = -1; i < 2; i++) { g.strokeStyle = i ? '#3a2452' : b.mau; g.lineWidth = (i ? 9 : 4) * (1 - p) + 1; keMot(b.tu.x - dx * .3, b.tu.y - 24 + i * 9 - dy * .3, b.tu.x + dx * (1 + p), b.tu.y - 24 + i * 9 + dy * (1 + p)); } g.lineWidth = 4; keMot(b.x - 30, b.y - 50, b.x + 30, b.y - 2); keMot(b.x + 30, b.y - 50, b.x - 30, b.y - 2); },
    xoay(b, p) { for (let i = 0; i < 3; i++) { g.lineWidth = 7 - i * 2; for (const k of [0, Math.PI]) cung(b.x, b.y - 12 - i * 8, b.vong * (.95 - i * .22), b.vong * (.55 - i * .13), k + p * 7 + i, 1.7); } },
    // nghề 4
    thienkiem(b, p) {
      const k = Math.min(1, p * 3), y = b.y - 6 - 230 * (1 - k); g.fillStyle = '#fff3c8'; g.strokeStyle = '#e9b44c'; g.lineWidth = 3; g.beginPath(); g.moveTo(b.x, y); g.lineTo(b.x - 13, y - 26); g.lineTo(b.x - 13, y - 130); g.lineTo(b.x + 13, y - 130); g.lineTo(b.x + 13, y - 26); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#e9b44c'; g.fillRect(b.x - 34, y - 138, 68, 10); g.fillRect(b.x - 5, y - 166, 10, 28); keMot(b.x, y - 20, b.x, y - 124); if (k === 1) { const q = (p - .333) * 1.5; g.lineWidth = 6 * (1 - q) + 1; cung(b.x, b.y, 110 * q, 66 * q, 0, 7); for (let i = 0; i < 8; i++) { const a = i * .785 + .3; keMot(b.x + Math.cos(a) * 60 * q, b.y + Math.sin(a) * 36 * q, b.x + Math.cos(a) * 100 * q, b.y + Math.sin(a) * 60 * q); } }
    },
    trieu(b, p) { for (let i = 0; i < 3; i++) { const k = Math.min(1, Math.max(0, p * 1.5 - i * .2)); g.strokeStyle = i % 2 ? '#ffd45a' : b.mau; g.lineWidth = 7 * (1 - k) + 1; cung(b.x, b.y - 6, 250 * k, 150 * k, 0, 7); } const s = 70, y = b.y - 96; g.drawImage(hinhN4, 96, 0, 96, 96, b.x - s / 2, y - s / 2 - 14 * p, s, s); },
    phuc(b, p) { const dx = b.x - b.tu.x, dy = b.y - b.tu.y, d = Math.hypot(dx, dy) || 1, k = Math.min(1, p * 3), x = b.tu.x + dx * k, y = b.tu.y - 24 + dy * k, u = dx / d, v = dy / d; g.lineWidth = 7 * (1 - p) + 1; keMot(x - u * 46, y - v * 46, x, y); g.strokeStyle = '#ffd98a'; g.lineWidth = 2; keMot(x - u * 34, y - v * 34, x, y); g.beginPath(); g.moveTo(x + u * 12, y + v * 12); g.lineTo(x - v * 7, y + u * 7); g.lineTo(x + v * 7, y - u * 7); g.fill(); if (k === 1) { g.strokeStyle = b.mau; g.lineWidth = 3; cung(b.x, b.y - 24, 30 * p, 30 * p, 0, 7); } },
    sao(b, p, ngau) { for (let i = 0; i < 7; i++) { const a = ngau(i) * 6.28, d = b.vong * .85 * Math.sqrt(ngau(i + 20)), k = Math.min(1, p * 2.6 - i * .12), x0 = b.x + Math.cos(a) * d, y0 = b.y + Math.sin(a) * d * .6; if (k <= 0) continue; if (k < 1) { const x = x0 + 90 * (1 - k), y = y0 - 210 * (1 - k); g.strokeStyle = '#ff9a3c'; g.lineWidth = 7; keMot(x + 20, y - 47, x, y); g.strokeStyle = '#ffe9a8'; g.lineWidth = 3; keMot(x + 12, y - 28, x, y); g.fillStyle = '#fff6d8'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); } else { g.strokeStyle = b.mau; g.lineWidth = 3; cung(x0, y0, 26 * p, 15 * p, 0, 7); } } },
    lua(b, p, ngau) { for (let i = 0; i < 14; i++) { const q = (ngau(i) + p) % 1; g.fillStyle = q < .35 ? '#ffe27a' : q < .7 ? '#ff9a3c' : '#d8431a'; g.beginPath(); g.arc(b.x + (ngau(i + 20) - .5) * 44 * (1 - q * .6), b.y - 6 - q * 74, 13 * (1 - q) + 3, 0, 7); g.fill(); } },
    bangno(b, p) { g.lineWidth = 2; for (let i = 0; i < 12; i++) { const a = i * .524, k = Math.min(1, p * 2.5), d = b.vong * k * (i % 2 ? .9 : .6), x = b.x + Math.cos(a) * d, y = b.y + Math.sin(a) * d * .6, cao = 34 * k; g.beginPath(); g.moveTo(x - 7, y); g.lineTo(x + Math.cos(a) * 6, y - cao); g.lineTo(x + 7, y); g.closePath(); g.fill(); } g.lineWidth = 4; cung(b.x, b.y, b.vong * p, b.vong * .6 * p, 0, 7); },
    luabang(b, p) { for (const [mau, lech] of [['#ff8a3c', 0], ['#9fdcff', 3.14]]) { g.strokeStyle = mau; g.lineWidth = 9 * (1 - p) + 2; cung(b.x, b.y - 14, b.vong * (.4 + .55 * p), b.vong * .58 * (.4 + .55 * p), lech + p * 6, 2.5); } },
    bocpha(b, p) { g.lineWidth = 9 * (1 - p) + 2; cung(b.x, b.y - 8, b.vong * p, b.vong * .6 * p, 0, 7); g.lineWidth = 4; for (let i = 0; i < 12; i++) { const a = i * .524, d = b.vong * p; keMot(b.x + Math.cos(a) * d * .3, b.y - 12 + Math.sin(a) * d * .18, b.x + Math.cos(a) * d * .85, b.y - 12 + Math.sin(a) * d * .51); } },
    thanh(b, p) { const s = 84; g.drawImage(hinhN4, 96, 192, 96, 96, b.x - s / 2, b.y - 118 - 12 * p, s, s); g.lineWidth = 5 * (1 - p) + 1; for (const k of [1, .7]) cung(b.x, b.y - 4, 250 * k * p, 150 * k * p, 0, 7); },
    trambong(b, p) { for (let i = 0; i < 5; i++) { const k = Math.min(1, Math.max(0, p * 3 - i * .3)), a = i * .63 - .6, dx = Math.cos(a) * b.vong * .85, dy = Math.sin(a) * b.vong * .5; if (!k) continue; g.strokeStyle = b.mau; g.lineWidth = 7 * (1 - p) + 2; keMot(b.x - dx, b.y - 22 - dy, b.x - dx + dx * 2 * k, b.y - 22 - dy + dy * 2 * k); g.strokeStyle = '#f0e2ff'; g.lineWidth = 1.5; keMot(b.x - dx, b.y - 22 - dy, b.x - dx + dx * 2 * k, b.y - 22 - dy + dy * 2 * k); } },
    hackich(b, p) { const k = g.globalAlpha; g.globalAlpha = k * .4; g.fillStyle = '#120818'; g.beginPath(); g.ellipse(b.x, b.y - 10, b.vong * Math.min(1, p * 3), b.vong * .6 * Math.min(1, p * 3), 0, 0, 7); g.fill(); g.globalAlpha = k; for (let i = 0; i < 5; i++) { g.lineWidth = 11 * (1 - p) + 2; cung(b.x, b.y - 14, b.vong * (.35 + i * .15), b.vong * (.2 + i * .09), i * 1.26 + p * 9, 1.5); } },
    huyet(b, p, ngau) { const k = Math.min(1, p * 3), y = b.y - 180 * (1 - k); g.lineWidth = 7; g.strokeStyle = '#5a2a2a'; keMot(b.x + 26, y - 130, b.x + 5, y - 30); g.fillStyle = b.mau; g.beginPath(); g.moveTo(b.x, y); g.lineTo(b.x - 7, y - 36); g.lineTo(b.x + 15, y - 32); g.closePath(); g.fill(); g.strokeStyle = b.mau; if (k === 1) { g.lineWidth = 4; cung(b.x, b.y, b.vong * p, b.vong * .6 * p, 0, 7); g.lineWidth = 3; for (let i = 0; i < 8; i++) { const a = i * .785 + ngau(i) * .4, d = b.vong * p; keMot(b.x, b.y, b.x + Math.cos(a) * d, b.y + Math.sin(a) * d * .6); } } },
    dat(b, p, ngau) { const k = Math.sin(Math.min(1, p * 1.6) * 3.14); for (let i = 0; i < 9; i++) { const a = i * .7 + ngau(i), d = b.vong * .85 * Math.sqrt(ngau(i + 9)), x = b.x + Math.cos(a) * d, y = b.y + Math.sin(a) * d * .6; g.beginPath(); g.moveTo(x - 6, y); g.lineTo(x + 2, y - 46 * k); g.lineTo(x + 7, y); g.fill(); } },
    // nghề 3
    tuva(b, p) { for (let i = 0; i < 3; i++) { const k = Math.min(1, Math.max(0, p * 1.5 - i * .2)); g.lineWidth = 6 * (1 - k) + 1; cung(b.x, b.y - 10, 250 * k, 150 * k, 0, 7); } g.fillStyle = '#d8431a'; g.fillRect(b.x + 14, b.y - 92, 3, 46); g.beginPath(); g.moveTo(b.x + 17, b.y - 92); g.lineTo(b.x + 45, b.y - 83 + Math.sin(p * 20) * 3); g.lineTo(b.x + 17, b.y - 72); g.fill(); },
    loc(b, p) { for (let i = 0; i < 6; i++) { const w = 14 + i * 11; g.lineWidth = 5 - i * .5; cung(b.x, b.y - 6 - i * 15, w, w * .36, i + p * 12, 4.2); } g.lineWidth = 3; for (let i = 0; i < 4; i++) { const a = i * 1.57 + p * 9; cung(b.x, b.y - 10, b.vong * .85, b.vong * .5, a, .5); } },
    nhac(b, p) { g.lineWidth = 2; g.globalAlpha *= .6; cung(b.x, b.y, 250 * p, 150 * p, 0, 7); g.globalAlpha /= .6; for (let i = 0; i < 6; i++) { const a = i * 1.05, x = b.x + Math.cos(a) * (24 + 60 * p), y = b.y - 34 - 40 * p + Math.sin(a) * 22; g.beginPath(); g.ellipse(x, y, 4.5, 3.4, -.4, 0, 7); g.fill(); g.lineWidth = 2; keMot(x + 4, y, x + 4, y - 13); keMot(x + 4, y - 13, x + 9, y - 10); } },
    doc(b, p, ngau) { const k = g.globalAlpha; for (let i = 0; i < 12; i++) { const a = i * .9 + ngau(i), d = b.vong * .8 * Math.sqrt(ngau(i + 9)), r = 18 + 22 * ngau(i + 20) + 10 * p; g.globalAlpha = k * .28; g.fillStyle = i % 3 ? '#7a3cae' : '#a86ad8'; g.beginPath(); g.ellipse(b.x + Math.cos(a) * d, b.y + Math.sin(a) * d * .6 - 12 - 16 * p, r, r * .7, 0, 0, 7); g.fill(); } g.globalAlpha = k * .7; g.lineWidth = 2; cung(b.x, b.y, b.vong, b.vong * .6, 0, 7); },
    dau(b, p) { const s = .8 + p * .7, y = b.y - 70; g.drawImage(hinhN3, 192, 192, 96, 96, b.x - 40 * s, y - 40 * s, 80 * s, 80 * s); g.lineWidth = 4; cung(b.x, b.y, b.vong * p, b.vong * .6 * p, 0, 7); },
    ketgioi(b, p) { const k = Math.min(1, p * 2); g.lineWidth = 3; for (let i = 0; i < 4; i++) cung(b.x, b.y - 4, 250 * k * (1 - i * .24), 150 * k * (1 - i * .24), 0, 7); g.beginPath(); g.ellipse(b.x, b.y, 250 * k, 190 * k, 0, 3.14, 6.28); g.stroke(); g.globalAlpha *= .15; g.fill(); },
    tay(b, p) { for (let i = 0; i < 8; i++) { const a = i * .785 + .2, d = b.vong * Math.min(1, .25 + p * 1.2), x = b.x + Math.cos(a) * d, y = b.y - 16 + Math.sin(a) * d * .6; g.lineWidth = 3; keMot(b.x + Math.cos(a) * d * .4, b.y - 16 + Math.sin(a) * d * .24, x, y); g.beginPath(); g.ellipse(x, y, 7, 6, a, 0, 7); g.fill(); g.lineWidth = 2.5; for (const q of [-.6, -.2, .2, .6]) keMot(x, y, x + Math.cos(a + q) * 15, y + Math.sin(a + q) * 13); } },
    quyet(b, p) { const y = b.y - 150 * (1 - Math.min(1, p * 2.5)); g.lineWidth = 10 * (1 - p) + 2; keMot(b.x, y - 120, b.x, y - 20); g.beginPath(); g.moveTo(b.x - 34, y - 62); g.quadraticCurveTo(b.x - 40, y - 30, b.x, y - 8); g.quadraticCurveTo(b.x + 40, y - 30, b.x + 34, y - 62); g.quadraticCurveTo(b.x, y - 42, b.x - 34, y - 62); g.fill(); g.lineWidth = 4; cung(b.x, b.y, 80 * p, 46 * p, 0, 7); },
    dam(b, p) { const dx = b.x - b.tu.x, dy = b.y - b.tu.y, d = Math.hypot(dx, dy) || 1, k = Math.min(1, p * 3), x = b.x + dx / d * 60 * k, y = b.y - 22 + dy / d * 60 * k; g.lineWidth = 8 * (1 - p) + 2; keMot(b.tu.x, b.tu.y - 22, x, y); g.lineWidth = 3; for (let i = 0; i < 7; i++) { const a = i * .9; keMot(b.x + Math.cos(a) * b.vong * .4 * p, b.y - 14 + Math.sin(a) * b.vong * .25 * p, b.x + Math.cos(a) * b.vong * p, b.y - 14 + Math.sin(a) * b.vong * .6 * p); } },
    hon(b, p) { const k = Math.min(1, p * 2), x = b.tu.x + (b.x - b.tu.x) * k, y = b.tu.y - 30 + (b.y - b.tu.y) * k; g.lineWidth = 5; keMot(b.tu.x, b.tu.y - 26, x, y); g.beginPath(); g.arc(x, y - 16, 15, 3.14, 6.28); g.lineTo(x + 15, y + 8); for (let i = 0; i < 4; i++) g.lineTo(x + 15 - (i + .5) * 7.5, y + (i % 2 ? 8 : 16)); g.lineTo(x - 15, y + 8); g.fill(); g.fillStyle = '#2b1838'; for (const s of [-5, 5]) { g.beginPath(); g.ellipse(x + s, y - 16, 2.6, 4, 0, 0, 7); g.fill(); } if (k === 1) { g.lineWidth = 4; cung(b.x, b.y - 22, 60 * p, 48 * p, 0, 7); } },
    rong(b, p, ngau) { const dx = b.x - b.tu.x, dy = b.y - b.tu.y, k = g.globalAlpha; for (let i = 0; i < 20; i++) { const t = ((i / 20 + p) % 1), w = 6 + 26 * t; g.globalAlpha = k * (1 - t * .6); g.fillStyle = t < .35 ? '#ffe27a' : t < .7 ? '#ff9a3c' : '#d8431a'; g.beginPath(); g.arc(b.tu.x + dx * t * 1.15 + (ngau(i) - .5) * w, b.tu.y - 26 + dy * t * 1.15 + (ngau(i + 30) - .5) * w, w * .5, 0, 7); g.fill(); } g.globalAlpha = k; g.lineWidth = 4; g.strokeStyle = '#ff7a3c'; cung(b.x, b.y, b.vong * (.6 + .4 * p), b.vong * .6 * (.6 + .4 * p), 0, 7); },
  };
  // Chiêu Diệt Thế của vũ khí bậc 8, tên như kieu trong data/vukhi8.js: gỗ cháy, than đỏ, nứt vỡ
  const lua = (x, y, r, cao) => { for (const [mau, k] of [['#d8431a', 1], ['#ff9a3c', .68], ['#ffe08a', .36]]) { g.fillStyle = mau; g.beginPath(); g.moveTo(x - r * k, y); g.quadraticCurveTo(x - r * k * .8, y - cao * k * .55, x + r * .15 * k, y - cao * k); g.quadraticCurveTo(x + r * k * .9, y - cao * k * .45, x + r * k, y); g.closePath(); g.fill(); } };
  Object.assign(VE2, {
    nut(b, p, ngau) { const k = Math.min(1, p * 3.2), d = b.vong * k; for (const [mau, w] of [['#1c0a05', 9], ['#ff6a1e', 4.5], ['#ffd98a', 1.6]]) { g.strokeStyle = mau; g.lineWidth = w; for (let i = 0; i < 8; i++) { const a = i * .785 + ngau(i) * .5; g.beginPath(); g.moveTo(b.x, b.y); for (let j = 1; j < 5; j++) { const q = a + (ngau(i * 5 + j) - .5) * .55; g.lineTo(b.x + Math.cos(q) * d * j / 4, b.y + Math.sin(q) * d * .6 * j / 4); } g.stroke(); } }
      const cao = Math.sin(Math.min(1, p * 1.25) * 3.14); for (let i = 0; i < 12; i++) { const a = i * .524 + ngau(i + 50), q = b.vong * (.2 + .65 * ngau(i + 60)) * k; lua(b.x + Math.cos(a) * q, b.y + Math.sin(a) * q * .6, 9 + 5 * ngau(i + 70), (44 + 40 * ngau(i + 80)) * cao); } },
    tro(b, p, ngau) { const n = 18, cao = Math.sin(Math.min(1, p * 1.2) * 3.14); for (const sau of [true, false]) for (let i = 0; i < n; i++) { const a = i * 6.283 / n + p * .6, y0 = Math.sin(a); if ((y0 < 0) !== sau) continue; const x = b.x + Math.cos(a) * b.vong * .85, y = b.y + y0 * b.vong * .51, h = (62 + 44 * ngau(i)) * cao; const w = 17 + 5 * ngau(i + 20), lech = (ngau(i + 30) - .5) * 26, khoi = g.createLinearGradient(0, y + 4, 0, y - h - 8); khoi.addColorStop(0, '#2a201c'); khoi.addColorStop(.18, '#c2512a'); khoi.addColorStop(.42, '#6b5a52'); khoi.addColorStop(1, '#8a7a7000'); g.fillStyle = khoi; g.beginPath(); g.moveTo(x - w, y + 4); g.bezierCurveTo(x - w * 1.2, y - h * .4, x - w * .2 + lech, y - h * .6, x - w * .6 + lech, y - h - 8); g.lineTo(x + w * .6 + lech, y - h - 8); g.bezierCurveTo(x + w * 1.3 + lech, y - h * .6, x + w * .5, y - h * .4, x + w, y + 4); g.closePath(); g.fill(); g.fillStyle = i % 3 ? '#ff7a2e' : '#ffd08a'; for (let j = 0; j < 3; j++) g.fillRect(x + (ngau(i * 3 + j) - .5) * 20, y - ((ngau(i * 3 + j + 60) + p) % 1) * (h + 26), 4, 4); } g.lineWidth = 4; g.strokeStyle = b.mau; cung(b.x, b.y, b.vong * .85, b.vong * .51, 0, 7); },
    muatan(b, p, ngau) { for (let i = 0; i < 18; i++) { const a = ngau(i) * 6.28, d = b.vong * .95 * Math.sqrt(ngau(i + 40)), x0 = b.x + Math.cos(a) * d, y0 = b.y + Math.sin(a) * d * .6, k = Math.min(1, p * 2.6 - ngau(i + 80) * .9); if (k <= 0) continue; if (k < 1) { const x = x0 + 70 * (1 - k), y = y0 - 240 * (1 - k); for (const [mau, w, dai] of [['#8a1e0c', 9, 1], ['#ff6a3c', 5.5, .75], ['#ffe08a', 2.5, .4]]) { g.strokeStyle = mau; g.lineWidth = w; keMot(x + 20 * dai, y - 68 * dai, x, y); } } else { g.strokeStyle = b.mau; g.lineWidth = 3; cung(x0, y0, 20, 10, 0, 7); lua(x0, y0 + 2, 8, 26 * (1 - p) + 10); } } },
    matden(b, p, ngau) { const y = b.y - 34, no = p > .5 ? (p - .5) * 2 : 0, R = no ? 30 + 12 * no : 12 + 26 * Math.min(1, p * 2.4); g.lineWidth = 3; if (!no) for (let i = 0; i < 16; i++) { const a = i * .393 + p * 3, d = b.vong * (1.05 - ((p * 2 + ngau(i)) % 1) * .8); g.strokeStyle = i % 2 ? '#ff9a3c' : '#c8431a'; keMot(b.x + Math.cos(a) * d, y + Math.sin(a) * d * .7, b.x + Math.cos(a + .25) * (d - 24), y + Math.sin(a + .25) * (d - 24) * .7); } else { g.strokeStyle = b.mau; g.lineWidth = 12 * (1 - no) + 3; cung(b.x, b.y, b.vong * no, b.vong * .6 * no, 0, 7); }
      const q = g.createRadialGradient(b.x, y, R * .8, b.x, y, R * 1.7); q.addColorStop(0, '#ffd98a'); q.addColorStop(.35, '#ff7a2ecc'); q.addColorStop(1, '#c8431a00'); g.fillStyle = q; g.beginPath(); g.arc(b.x, y, R * 1.7, 0, 7); g.fill(); g.fillStyle = '#0c0506'; g.beginPath(); g.arc(b.x, y, R, 0, 7); g.fill(); },
    gai(b, p, ngau) { const ds = Array.from({ length: 13 }, (_, i) => { const a = i * 2.4 + ngau(i), d = i ? b.vong * .9 * Math.sqrt((i + ngau(i + 20)) / 14) : 0; return [b.x + Math.cos(a) * d, b.y + Math.sin(a) * d * .6, i]; }).sort((a, c) => a[1] - c[1]); for (const [x, y, i] of ds) { const k = Math.sin(Math.min(1, Math.max(0, p * 1.7 - ngau(i + 30) * .25)) * 2.6), h = (54 + 38 * ngau(i + 40)) * k, n = (ngau(i + 50) - .5) * 30; if (k <= 0) continue; for (const [mau, w] of [['#ff6a2a', 10], ['#2a130c', 7.5]]) { g.fillStyle = mau; g.beginPath(); g.moveTo(x - w, y + 3); g.quadraticCurveTo(x - w * .4, y - h * .5, x + n, y - h - (w > 8 ? 4 : 0)); g.quadraticCurveTo(x + w * .9, y - h * .4, x + w, y + 3); g.closePath(); g.fill(); } g.strokeStyle = '#ffb35a'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y - 2); g.quadraticCurveTo(x + 2, y - h * .4, x + n * .8, y - h * .82); g.stroke(); } },
  });
  // Hiệu ứng chiêu đánh của từng nghề; b.t chạy từ 0 tới 0,5 giây
  function veChieu(b) {
    const p = b.t * 2, ngau = i => ((Math.sin(i * 91.7 + b.x) * 43758.5) % 1 + 1) % 1; g.save(); g.globalAlpha = 1 - p * p; g.strokeStyle = g.fillStyle = b.mau; g.lineCap = 'round';
    if (VE2[b.kieu]) VE2[b.kieu](b, p, ngau);
    else if (b.kieu === 'mag') for (let i = 0; i < 6; i++) { const a = i * 1.05 + ngau(i), q = i ? b.vong * (.35 + .5 * ngau(i + 9)) : 0, x = b.x + Math.cos(a) * q, y = b.y + Math.sin(a) * q * .6; g.lineWidth = i ? 2.5 : 5; g.beginPath(); g.moveTo(x + 18, y - 190); for (let j = 1; j < 6; j++) g.lineTo(x + (ngau(i * 7 + j + Math.floor(b.t * 14)) - .5) * 32, y - 190 + j * 32); g.lineTo(x, y); g.stroke(); }
    else if (b.kieu === 'kni') { const w = 46 * (1 - p * .5), n = g.createLinearGradient(0, b.y - 230, 0, b.y); n.addColorStop(0, '#ffe9a800'); n.addColorStop(1, '#fff3c8dd'); g.fillStyle = n; g.fillRect(b.x - w / 2, b.y - 230, w, 230); g.lineWidth = 6; g.beginPath(); g.ellipse(b.x, b.y, b.vong * p, b.vong * .6 * p, 0, 0, 7); g.stroke(); }
    else if (b.kieu === 'ass') { g.lineWidth = 9 * (1 - p) + 2; for (const k of [0, Math.PI]) { g.beginPath(); g.ellipse(b.x, b.y - 14, b.vong * .75, b.vong * .42, 0, k + p * 5, k + p * 5 + 1.9); g.stroke(); } }
    else { g.lineWidth = 2.5; for (let i = 0; i < 9; i++) { const k = Math.min(1, p * 1.8 - i * .09); if (k <= 0) continue; const dx = b.x - b.tu.x, dy = b.y - b.tu.y, x = b.tu.x + dx * k, y = b.tu.y - 22 + dy * k + (i % 3 - 1) * 9; g.beginPath(); g.moveTo(x - dx * .1, y - dy * .1); g.lineTo(x, y); g.stroke(); } }
    g.restore();
  }
  function mauQuai(S, m) {
    const H = m.mua ? { to: 1, mau: MUA[m.mua].mau } : HANG[m.hang], [px, py] = raMan(m.x, m.y - 70 * H.to, m.khu); if (px < -60 || px > W + 60 || py < -20 || py > cao() + 20) return; const w = 34 * H.to;
    if (m.hp < m.mhp || H.mau) { g.fillStyle = '#17110ddd'; g.fillRect(px - w / 2 - 1, py - 3, w + 2, 6); g.fillStyle = H.mau || '#d9604a'; g.fillRect(px - w / 2, py - 2, w * Math.max(0, m.hp / m.mhp), 4); }
    if (H.mau && !m.de) { const co = 11 + S.caiDat.chu * 1.5; g.font = `700 ${co}px Nunito, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = '#17110d'; g.lineWidth = 3.5; g.strokeText(tenQuai(m), px, py - 6 - co / 2); g.fillStyle = H.mau; g.fillText(tenQuai(m), px, py - 6 - co / 2); }
  }
  const cao = () => H;
  // --- boss --- art/boss.webp, boss-hu.webp: 2 ô 400 × 400 (đứng, nện búa)
  function veBoss(m, tinh, dt, xac) {
    const G = BOSS.giam;
    if (m.bao > 0) { const k = 1 - m.bao / G.bao; g.fillStyle = m.k === 'hu' ? '#8a3dff' : '#ff3b2a'; g.globalAlpha = .16; g.beginPath(); g.ellipse(m.x, m.y, G.tam, G.tam / 2, 0, 0, 7); g.fill(); g.globalAlpha = .3; g.beginPath(); g.ellipse(m.x, m.y, G.tam * k, G.tam / 2 * k, 0, 0, 7); g.fill(); g.globalAlpha = 1; g.strokeStyle = m.k === 'hu' ? '#c79bff' : '#ff5a4f'; g.lineWidth = 3; g.beginPath(); g.ellipse(m.x, m.y, G.tam, G.tam / 2, 0, 0, 7); g.stroke(); }
    if (m.no > 0) { const k = 1 - m.no / .45; g.strokeStyle = m.k === 'hu' ? '#c79bff' : '#ffb35a'; g.globalAlpha = 1 - k; g.lineWidth = 8 * (1 - k) + 1; g.beginPath(); g.ellipse(m.x, m.y, G.tam * (.4 + .6 * k), G.tam / 2 * (.4 + .6 * k), 0, 0, 7); g.stroke(); g.globalAlpha = 1; }
    g.globalAlpha = moXac(xac); g.fillStyle = '#0007'; g.beginPath(); g.ellipse(m.x, m.y - 4, 74, 24, 0, 0, 7); g.fill(); g.globalAlpha = 1; if (m.gian && !xac) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = .5; g.drawImage(quang.d, m.x - 150, m.y - 230, 300, 300); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
    veDang(g, m, DANG[m.k], m.k === 'hu' ? hinhHu : hinhBoss, m.k, .6, { dt, tinh, xac, bao: m.bao > 0 && { con: m.bao, tong: G.bao } });
  }
  // --- Cự Thú Nuốt Trăng (bí cảnh) --- boss-thu.webp, 2 ô 600 × 600 (đứng, đập), phủ màu theo trạng thái
  const mauThu = {};
  const hinhThu = mau => mauThu[mau] ||= (() => { const c = document.createElement('canvas'); c.width = 1200; c.height = 600; const x = c.getContext('2d'); x.drawImage(anhBC.bi[1], 0, 0); x.globalCompositeOperation = 'color'; x.globalAlpha = .5; x.fillStyle = mau; x.fillRect(0, 0, 1200, 600); x.globalCompositeOperation = 'multiply'; x.globalAlpha = .6; x.fillRect(0, 0, 1200, 600); x.globalAlpha = 1; x.globalCompositeOperation = 'destination-in'; x.drawImage(anhBC.bi[1], 0, 0); return c; })();
  const bau = (v, k, mau, mo, vien) => { g.fillStyle = mau; g.globalAlpha = mo; g.beginPath(); g.ellipse(v.x, v.y, BI_CANH.tam * k, BI_CANH.tam * .6 * k, 0, 0, 7); g.fill(); g.globalAlpha = 1; if (vien) { g.strokeStyle = vien; g.lineWidth = 3; g.stroke(); } };
  function veVung(L, T, tinh) {
    for (const v of L.vung) bau(v, 1, '#5fc23a', .28 * Math.min(1, v.t) + (tinh ? 0 : .05 * Math.sin(T * 6)), '#8fe06a80');
    for (const v of L.vong?.ds || []) { bau(v, 1, '#ff3b2a', .16, '#ff5a4f'); bau(v, 1 - L.vong.t / BI_CANH.bao, '#ff3b2a', .3); }
    if (L.m.no > 0) for (const v of L.m.noTai || []) { const k = 1 - L.m.no / .45; g.globalAlpha = 1 - k; g.strokeStyle = '#ffd0a0'; g.lineWidth = 8 * (1 - k) + 1; g.beginPath(); if (bi === 'dt') reTroi(v, k); g.ellipse(v.x, v.y, BI_CANH.tam * (.4 + .6 * k), BI_CANH.tam * .6 * (.4 + .6 * k), 0, 0, 7); g.stroke(); g.globalAlpha = 1; }
  }
  // rễ nhọn trồi lên ở chỗ vòng đỏ vừa nổ; k: 0 lúc mới trồi, 1 lúc tan
  function reTroi(v, k) { const cao = 74 * Math.min(1, k * 5); g.save(); g.lineJoin = 'round'; for (const [dx, dy, to, ng] of [[-62, 6, .7, -.25], [-24, -20, .85, -.1], [4, 16, 1.1, .05], [38, -12, .9, .15], [70, 10, .65, .3]]) { const x = v.x + dx, y = v.y + dy, h = cao * to; g.beginPath(); g.moveTo(x - 11 * to, y); g.quadraticCurveTo(x - 5 * to, y - h * .5, x + h * ng, y - h); g.quadraticCurveTo(x + 7 * to, y - h * .45, x + 11 * to, y); g.closePath(); g.fillStyle = '#2b1815'; g.fill(); g.strokeStyle = '#120908'; g.lineWidth = 3; g.stroke(); g.strokeStyle = '#ff6a2a'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y - 6); g.lineTo(x + h * ng * .7, y - h * .75); g.stroke(); } g.restore(); g.beginPath(); }
  // --- Cổ Thụ Diệt Thế --- boss-dt.webp, 2 ô 600 × 600 (đứng, quật rễ)
  const baoBC = () => { const v = layS().r?.[bi]?.luot?.vong; return v && { con: v.t, tong: BI_CANH.bao }; };
  function veCay(m, T, tinh, dt, xac) {
    const a = anhBC.dt?.[1]; if (!a?.naturalWidth) return; const mo = moXac(xac);
    g.globalAlpha = mo; g.fillStyle = '#0009'; g.beginPath(); g.ellipse(m.x, m.y - 8, 120, 34, 0, 0, 7); g.fill(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = mo * (tinh ? .4 : .4 + .08 * Math.sin(T * 2.3)); g.drawImage(quang.d, m.x - 260, m.y - 130, 520, 230); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    veDang(g, m, DANG.dt, a, 'dt', .72, { dt, tinh, xac, bao: baoBC() });
  }
  // --- Cai Ngục, Chúa Ngục --- boss-ng.webp, 2 × 2 ô 512 × 512 (cột: đứng, đánh)
  function veTrumNg(m, tinh, dt, xac) {
    const a = anhBC.ng?.[1]; if (!a?.naturalWidth) return; const H = HANG[m.hang];
    g.globalAlpha = moXac(xac); g.fillStyle = '#0008'; g.beginPath(); g.ellipse(m.x, m.y - 3, 26 * H.to, 9 * H.to, 0, 0, 7); g.fill(); g.globalAlpha = 1;
    veDang(g, m, DANG[m.hang], a, m.hang, m.hang === 'chua' ? .46 : .34, { dt, tinh, xac, bao: m.vong && { con: m.vong.t, tong: BI_CANH.bao } });
  }
  // vòng đỏ báo trước của Tinh anh, Cai Ngục, Chúa Ngục
  function veVongNg(ds) {
    for (const m of ds) {
      if (m.vong) { const c = m.vong.tam / BI_CANH.tam; bau(m.vong, c, '#ff3b2a', .16, '#ff5a4f'); bau(m.vong, c * Math.max(0, 1 - m.vong.t / BI_CANH.bao), '#ff3b2a', .3); }
      if (m.no > 0 && m.noTai) { const k = 1 - m.no / .45, v = m.noTai; g.globalAlpha = 1 - k; g.strokeStyle = '#ffd0a0'; g.lineWidth = 8 * (1 - k) + 1; g.beginPath(); g.ellipse(v.x, v.y, v.tam * (.4 + .6 * k), v.tam * .6 * (.4 + .6 * k), 0, 0, 7); g.stroke(); g.globalAlpha = 1; }
    }
  }
  const sau = o => o.k === 'dt' ? o.y - 75 : o.y;   // rễ cây xòe rộng nên người đứng cạnh gốc vẽ đè lên rễ
  function veCuThu(S, m, tinh, dt, xac) {
    if (!anhBC.bi?.[1].naturalWidth) return; const mau = trangThaiTuan(S.bc.tuan).mauSac;
    g.globalAlpha = moXac(xac); g.fillStyle = '#0008'; g.beginPath(); g.ellipse(m.x, m.y - 6, 140, 34, 0, 0, 7); g.fill(); g.globalAlpha = 1;
    veDang(g, m, DANG.bc, hinhThu(mau), 'bc' + mau, .62, { dt, tinh, xac, bao: baoBC() });
  }
  function mauBoss(S, m) {
    const [px, py] = raMan(m.x, m.y - (m.k === 'dt' ? 396 : m.bc ? 292 : 236), m.khu), w = Math.max(90, 170 * cam.z), co = 13 + S.caiDat.chu * 1.5; if (px < -120 || px > W + 120 || py < -20 || py > H + 20) return;
    g.fillStyle = '#17110ddd'; g.fillRect(px - w / 2 - 2, py - 5, w + 4, 11); g.fillStyle = m.bc ? trangThaiBC(S, m.khu).mauSac : m.gian ? '#ff5a4f' : m.k === 'hu' ? '#a566ff' : '#ff9f43'; g.fillRect(px - w / 2, py - 3, w * Math.max(0, m.hp / m.mhp), 7);
    g.font = `800 ${co}px Nunito, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = '#17110d'; g.lineWidth = 4; g.strokeText(m.ten, px, py - 9 - co / 2); g.fillStyle = m.k === 'dt' ? '#ffb59a' : m.k !== 'nui' ? '#d9c2ff' : '#ffc37a'; g.fillText(m.ten, px, py - 9 - co / 2);
  }
  // thu nhỏ thì hiện tên từng mảnh thay cho tên công trình
  function tenManh(S) {
    const co = 14 + S.caiDat.chu * 1.5; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const c of MANH) { const o = tamManh(c), [px, py] = raDo(o.x, o.y), ten = c === 'tran' ? 'Thị trấn' : KHU[c].ten, phu = c === 'tran' ? '' : `Cấp ${KHU[c].capTu}–${KHU[c].capDen}`; g.font = `800 ${co}px Nunito, sans-serif`; const w = g.measureText(ten).width + 22, h = phu ? co * 2 + 10 : co + 12;
      g.fillStyle = '#17110de0'; g.beginPath(); g.roundRect(px - w / 2, py - h / 2, w, h, 6); g.fill(); g.fillStyle = '#f6ead3'; g.fillText(ten, px, phu ? py - co * .45 : py + 1); if (phu) { g.font = `700 ${co - 3}px Nunito, sans-serif`; g.fillStyle = '#e9b44c'; g.fillText(phu, px, py + co * .6); } }
  }
  function chuBay(S, canh, tinh) {
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = '#17110d'; g.lineWidth = 3;
    for (const b of taiKhu(S, canh).bay) if (!b.vong) { const [px, py] = raMan(b.x, b.y, canh); g.globalAlpha = Math.min(1, (.9 - b.t) * 3); g.font = `800 ${(b.to ? 16 : 13) + S.caiDat.chu * 1.5}px Nunito, sans-serif`; const y = py - (tinh ? 0 : b.t * 26), chu = b.chu.replace(/\d{6,}/, n => soGon(+n)); g.strokeText(chu, px, y); g.fillStyle = b.mau; g.fillText(chu, px, y); }
    g.globalAlpha = 1;
  }
  function tenTS(S, h) {
    const [px, py] = raMan(h.r.x, h.r.y - 44, h.r.c); if (px < -80 || px > W + 80 || py < -20 || py > H + 40) return;
    if (h.chet) return; const c = chiSo(h), k = NC.reduce((a, b) => h[b] / c[b] < h[a] / c[a] ? b : a), v = Math.min(1, h[k] / c[k]), ro = cam.z >= 1 || h.id === theo, co = 11 + S.caiDat.chu * 1.5;
    g.fillStyle = '#17110dcc'; g.fillRect(px - 15, py - 3, 30, 5); g.fillStyle = v < NGUONG ? '#f0696c' : NHU_CAU[k].mau; g.fillRect(px - 14, py - 2, 28 * v, 3);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    if (ro) { g.font = `700 ${co}px Nunito, sans-serif`; g.strokeStyle = '#17110d'; g.lineWidth = 3.5; g.strokeText(h.ten, px, py - 6 - co / 2); g.fillStyle = h.id === theo ? '#ffd888' : '#f6ead3'; g.fillText(h.ten, px, py - 6 - co / 2); }
    // mũi tên chỉ vào người đang theo; có bong bóng nói thì nằm trên bong bóng
    if (h.id === theo && !(h.r.st === 'hen' && !h.r.xong)) { const y = py - co - 14 - (h.r.noi ? co + 16 : 0) - (ro && h.dh ? co : 0) - (S.caiDat.giamHieuUng ? 0 : Math.abs(Math.sin(truoc * 4)) * 6); g.fillStyle = '#e9b44c'; g.strokeStyle = '#17110d'; g.lineWidth = 3; g.beginPath(); g.moveTo(px - 10, y - 13); g.lineTo(px + 10, y - 13); g.lineTo(px, y); g.closePath(); g.stroke(); g.fill(); }
    const dh = ro && danhHieu(h), cao2 = dh ? co : 0; if (dh) { g.font = `700 ${co - 2}px Nunito, sans-serif`; g.strokeStyle = '#17110d'; g.lineWidth = 3; g.strokeText(dh, px, py - 5 - co * 1.5); g.fillStyle = MUA[h.dh].mau; g.fillText(dh, px, py - 5 - co * 1.5); }
    if (h.r.noi && px > 0 && px < W && py > 30) {
      g.font = `700 ${co}px Nunito, sans-serif`; const w = g.measureText(h.r.noi.chu).width + 16, y = py - (ro ? co + 12 : 8) - cao2, x = Math.max(w / 2 + 4, Math.min(W - w / 2 - 4, px));
      if (oNoi.some(b => Math.abs(b[0] - x) < (b[2] + w) / 2 && Math.abs(b[1] - y) < co + 14)) return; oNoi.push([x, y, w]);   // không đè lên bong bóng khác
      g.fillStyle = '#f6ead3'; g.beginPath(); g.roundRect(x - w / 2, y - co - 10, w, co + 10, 7); g.fill(); g.beginPath(); g.moveTo(px - 5, y - 1); g.lineTo(px + 5, y - 1); g.lineTo(px, y + 5); g.fill();
      g.fillStyle = '#24160a'; g.fillText(h.r.noi.chu, x, y - co / 2 - 5);
    }
  }
  // vòng thời gian trên nóc nhà khi có người bên trong
  function vongCho(S, c) {
    const ds = dangTrong(S, c.id); if (!ds.length) return; const b = hop(c), [px, py] = raMan(c.x, b.y + 4), t = Math.min(...ds.map(h => h.r.t / h.r.tg));
    g.fillStyle = '#17110de8'; g.beginPath(); g.arc(px, py, 14, 0, 7); g.fill(); g.strokeStyle = '#e9b44c'; g.lineWidth = 3.5; g.beginPath(); g.arc(px, py, 11.5, -1.571, -1.571 + 6.283 * (1 - t)); g.stroke();
    g.fillStyle = '#f6ead3'; g.font = '700 12px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ds.length, px, py + 1);
  }

  // dấu chấm than trên Bảng tin làng khi có yêu cầu đã xong, trên cây ở quảng trường khi còn hộp quà của mùa lễ
  // biểu tượng nảy trên đầu người đang đứng chờ hội trưởng bấm; oHen là chỗ của nó trên màn, tính từ chỗ đứng
  const oHen = h => { const [x, y] = raMan(h.r.x, h.r.y - 44); return [x, y - (cam.z >= 1 || h.id === theo ? 50 : 34)]; };
  function dauHen(S, T, tinh) {
    for (const h of dsHen(S)) {
      const [x, y0] = oHen(h), y = y0 - (tinh ? 0 : 5 * Math.abs(Math.sin(T * 3 + h.id))); if (x < -40 || x > W + 40 || y < -40 || y > H + 40) continue;
      g.fillStyle = '#f6ead3'; g.strokeStyle = '#e9b44c'; g.lineWidth = 3; g.beginPath(); g.roundRect(x - 22, y - 22, 44, 44, 9); g.moveTo(x - 7, y + 22); g.lineTo(x, y + 31); g.lineTo(x + 7, y + 22); g.stroke(); g.fill();
      if (anhHen.complete && anhHen.naturalWidth) g.drawImage(anhHen, h.r.hen === 'mua' ? 0 : 128, 0, 64, 64, x - 18, y - 18, 36, 36);
    }
  }
  function dauTin(S, T, tinh) { if (coXong(S)) { const c = TT.find(c => c.id === 'board'); dau1(c.x, hop(c).y, T, tinh); } if (coHop(S) && cam.z > .3) { const t = dsTrang(kMua(S))[0]; if (t) dau1(t.x, t.y - 158, T, tinh); } }
  function dau1(x, y0, T, tinh) {
    const [px, py] = raMan(x, y0), y = py - 12 - (tinh ? 0 : 3 * Math.abs(Math.sin(T * 3)));
    g.fillStyle = '#e9b44c'; g.strokeStyle = '#24160a'; g.lineWidth = 2.5; g.beginPath(); g.arc(px, y, 13, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#24160a'; g.font = '800 19px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('!', px, y + 1);
  }

  function dem(S, T, tinh) {
    const d = doToi(S.gio); if (d <= 0) return;
    g.globalCompositeOperation = 'multiply'; g.globalAlpha = d * .85; g.fillStyle = S.r?.vt ? '#9a5662' : '#5a6396'; g.fillRect(-9000, -9000, 20000, 20000);
    g.globalCompositeOperation = 'lighter';
    for (const c of VE) {
      if (!c.vat && !daMo(S, c.id)) continue; const lat = c.lat ? -1 : 1;
      const e = HIEU_UNG[c.id] || {}, L = [...(e.sang || []), ...(e.lua || []).map(l => [l[0], l[1] - 14, 60 * l[2] + 30, 'v'])];
      for (const [x, y, r, mau] of L) { const n = tinh ? 1 : 1 + .08 * Math.sin(T * 7 + x) + .05 * Math.sin(T * 3.1 + y), R = r * 1.5 * n; g.globalAlpha = d * .62; g.drawImage(quang[mau], c.x + x * lat - R, c.y + y - R, R * 2, R * 2); }
    }
    if (hienCong(S)) for (const [x, y] of denCong()) { const R = 46 * (tinh ? 1 : 1 + .08 * Math.sin(T * 7 + x)); g.globalAlpha = d * .7; g.drawImage(quang.v, x - R, y - R, R * 2, R * 2); }
    for (const [x, y, r] of denTrang(kMua(S))) { g.globalAlpha = d * .5; g.drawImage(quang.v, x - r * .8, y - r * .8, r * 1.6, r * 1.6); }
    const den = denBao(); if (den) { g.globalAlpha = d * .7; g.drawImage(quang.v, den.x - 34, den.y - 34, 68, 68); }
    for (const [x, y] of [[-178, -40], [178, -40], [-178, 70], [178, 70]]) { g.globalAlpha = d * .7; g.drawImage(quang.v, 1400 + x - 60, 840 + y - 92, 120, 120); }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  }

  // biển tên: tấm gỗ vát góc, viền đồng, cùng kiểu với khung giao diện
  const vat = (x, y, w, h, c) => { g.beginPath(); g.moveTo(x + c, y); g.lineTo(x + w - c, y); g.lineTo(x + w - c, y + c); g.lineTo(x + w, y + c); g.lineTo(x + w, y + h - c); g.lineTo(x + w - c, y + h - c); g.lineTo(x + w - c, y + h); g.lineTo(x + c, y + h); g.lineTo(x + c, y + h - c); g.lineTo(x, y + h - c); g.lineTo(x, y + c); g.lineTo(x + c, y + c); g.closePath(); g.fill(); };
  function bien(x, y, w, h, dang) { x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); for (const [le, mau] of [[-4, '#0b0604'], [-2, dang ? '#fff0bf' : '#8d6d3e'], [0, dang ? '#e9b04f' : '#1c130df2']]) { g.fillStyle = mau; vat(x + le, y + le, w - 2 * le, h - 2 * le, 2); } }
  function nhan(S, c) {
    // chữ giữ nguyên cỡ trên màn hình, dù phóng to hay thu nhỏ
    const [px, py] = raMan(c.x, c.y + 14), co = 12 + S.caiDat.chu * 1.5, mo = daMo(S, c.id);
    if (px < -90 || px > W + 90 || py < -30 || py > H + 30) return;
    const chu = c.ten, phu = !mo ? 'Mở ở Tòa thị chính cấp ' + c.moO : c.coCap && !c.moO ? 'Cấp ' + capCT(S, c.id) : '';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `700 ${co}px Nunito, sans-serif`; const w1 = g.measureText(chu).width;
    g.font = `700 ${co - 2}px Nunito, sans-serif`; const w2 = phu ? g.measureText(phu).width : 0;
    const w = Math.max(w1, w2) + 16, h = phu ? co * 2 + 8 : co + 9;
    bien(px - w / 2, py, w, h, c.id === chon);
    if (c.id === 'hall' && (choMo(S) || S.vt.kq) || c.id === 'library' && mo && coQuaSK(S)) { const x = px + w / 2 - 1, r = 9; g.beginPath(); g.moveTo(x, py - r); g.lineTo(x + r, py); g.lineTo(x, py + r); g.lineTo(x - r, py); g.closePath(); g.fillStyle = '#ffcf5a'; g.strokeStyle = '#0b0604'; g.lineWidth = 3; g.stroke(); g.fill(); }   // rương thám hiểm, rương đêm trăng máu hoặc thưởng Sổ tay chờ nhận
    g.fillStyle = c.id === chon ? '#24160a' : mo ? '#f6ead3' : '#b9afa3'; g.font = `700 ${co}px Nunito, sans-serif`; g.fillText(chu, px, py + co / 2 + 5);
    if (phu) { g.fillStyle = c.id === chon ? '#4a2f10' : mo ? '#e9b44c' : '#a0958a'; g.font = `700 ${co - 2}px Nunito, sans-serif`; g.fillText(phu, px, py + co * 1.5 + 5); }
  }

  const tam = () => { const v = vungChe(); return [(W - v.phai) / 2, (H - v.duoi) / 2]; };
  const raDo = (x, y) => { const [a, b] = tam(); return [a + (x - cam.x) * cam.z, b + (y - cam.y) * cam.z]; };   // bản đồ lớn → màn hình
  const raMan = (x, y, c = 'tran') => raDo(x + VI_TRI[c].x, y + VI_TRI[c].y);   // tọa độ trong mảnh c → màn hình
  const raDat = (px, py) => { const [a, b] = tam(); return [cam.x + (px - a) / cam.z, cam.y + (py - b) / cam.z]; };

  let truoc = 0, dangTheo = false;
  const doiMoc = c => { if (c !== canh) { canh = c; doiCanh(c); } }, bayToi = (p, c) => { dangTheo = false; quan = { x: 0, y: 0 }; bay = { x: p.x + VI_TRI[c].x, y: p.y + VI_TRI[c].y }; if (vaoBi(c)) { cam.x = bay.x; cam.y = bay.y; } doiMoc(c); };
  // bay tới giữa một mảnh; đang thu nhỏ quá thì phóng lại cho rõ
  function sangCanh(c) { cam.z = Math.max(cam.z, Math.min(.72, Math.max(.5, W / 1500))); bayToi(c === 'tran' ? { x: 1400, y: 790 } : BANG_BC[c] ? { x: BANG_BC[c].bai.x, y: BANG_BC[c].bai.y - (c === 'dt' ? 215 : 40) } : c === 'ng' ? { x: NGUC.bai.x, y: NGUC.bai.y - 40 } : KHU[c].bai, c); }
  // nét tên bay hoặc tia phép của người đánh xa
  const tiaBan = r => { if (!r.ban) return; const k = 1 - r.ban.t / .18, x0 = r.x + r.mat * 10, y0 = r.y - 24, x = x0 + (r.ban.x - x0) * k, y = y0 + (r.ban.y - y0) * k, d = Math.hypot(r.ban.x - x0, r.ban.y - y0) || 1; if (r.ban.kiem) { g.strokeStyle = '#e8f4ff'; g.lineWidth = 4; const a = Math.atan2(r.ban.y - y0, r.ban.x - x0); g.beginPath(); g.arc(x - Math.cos(a) * 16, y - Math.sin(a) * 16, 17, a - 1, a + 1); g.stroke(); return; } g.strokeStyle = '#ffe9b0'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x - (r.ban.x - x0) / d * 14, y - (r.ban.y - y0) / d * 14); g.stroke(); };
  // bóng đổ theo mặt trời: sáng đổ về bên trái, chiều đổ về bên phải, đêm trăng mờ
  const toiCua = S => bi === 'ng' ? .8 : doToi(S.gio);   // Ngục Sâu dưới lòng đất, lúc nào cũng tối như nhau
  function bongDo(S, c, moi, lon) {
    const d = toiCua(S), f = Math.min(1, S.gio / 840), xien = d > .5 ? .7 : -1.25 + 2.5 * f, dai = d > .5 ? .42 : .34 + .22 * Math.abs(2 * f - 1), ve1b = (x, y, f) => { g.save(); g.translate(x, y); g.transform(1, 0, -xien, dai, 0, 0); f(); g.restore(); }; g.globalAlpha = d > .5 ? .26 : .36; g.imageSmoothingEnabled = true;
    for (const h of moi) if (h.r.c === c && !h.chet) { const o = hinhNguoi(h), [i, j] = khung(h); if (o) ve1b(h.r.x, h.r.y, () => { g.scale(h.r.mat * KN, KN); const { w, h: ch, x, y } = o.k; g.drawImage(den1(o), i * w, j * ch, w, ch, -32 - x, -61 - y, w, ch); }); }
    for (const [m, D, a, k] of [...taiKhu(S, c).quai.filter(m => !m.boss && (!m.mua || hinhLac())).map(m => m.mua ? [m, dangLac(m), hinhLac(), KQ] : [m, DANG[m.loai], m.loai > 5 ? hinhMoi : hinhQuai, CQ * HANG[m.hang].to]), ...lon]) { const cot = m.danh > 0 ? 1 : 0, [cx, F] = D.chan[cot]; ve1b(m.x, m.y, () => { g.scale((m.mat || 1) * k, k); g.drawImage(den1(a), cot * D.w, (D.hang || 0) * D.h, D.w, D.h, -cx, -F, D.w, D.h); }); } g.globalAlpha = 1;
  }
  // người, quái, chữ bay của từng mảnh đang hiện: phần ánh sáng và phần tiếng động cùng đọc
  const gomManh = (S, thay, moi, boss, luot) => thay.map(c => { const o = VI_TRI[c], K = taiKhu(S, c); return { c, nguoi: moi.filter(h => h.r.c === c), quai: [...K.quai, ...(c === 'nui' && boss ? [boss, ...S.r.boss.de] : c === bi && luot?.m ? [luot.m] : [])], bay: K.bay, dx: o.x, dy: o.y }; });
  // chỗ (x, y) trên bản đồ lớn nghe to cỡ nào và lệch bên nào: ngoài màn hình thì im, thu nhỏ thì nhỏ dần
  const choNghe = (x, y) => { const [px, py] = raDo(x, y), le = Math.max(-px, px - W, -py, py - H) / 90; return [Math.max(0, 1 - Math.max(0, le)) * Math.min(1, Math.max(0, cam.z - .18) * 1.3), (px / W * 2 - 1) * .6]; }, loRen = [CONG_TRINH.smith.x + VI_TRI.tran.x, CONG_TRINH.smith.y - 30 + VI_TRI.tran.y];
  const nghe = (S, ds, boss, luot) => AM.nghe({ manh: ds, canh, cho: choNghe, z: cam.z, toi: doToi(S.gio), troi: bi ? '' : dangTroi(S), mua: kMua(S), boss: canh === 'nui' ? !!boss : canh === bi && !!(luot?.m || S.r.ng?.quai.some(m => m.boss)), vay: canh === 'tran' ? S.r?.vt : null, bi: !!bi, lua: loRen, che: document.body.classList.contains('cobang') });
  function chieuSang(S, T, thay, ds, moi, ox, oy) {
    const d = toiCua(S), dt = Math.min(.05, T - (camV ?? T)), o0 = VI_TRI.tran, denS = [], them = (x, y, r, c, w) => denS.push({ x, y, r, c, w: w * d }), VANG = [1, .62, .32], nhay = x => 1 + .06 * Math.sin(T * 7 + x) + .04 * Math.sin(T * 3.1 + x * 2); camV = T;
    const boss = S.r?.boss?.m, luot = bi && S.r?.[bi]?.luot; for (const m of ds) AS.ghiNhan(m, dt);
    if (d > .02) {
      for (const h of moi) if (!h.chet) { const o = VI_TRI[h.r.c], tran = h.r.c === 'tran' && h.r.st !== 'vt'; them(h.r.x + o.x, h.r.y + o.y - 14, (tran ? 95 : 180) * nhay(h.id * 3), [1, .6, .3], tran ? .7 : 1.6); }
      for (const m of [boss, luot?.m]) if (m) { const o = VI_TRI[m === boss ? 'nui' : bi]; them(m.x + o.x, m.y + o.y - 60, 300, m.k === 'hu' || m.bc ? [.62, .42, 1] : [1, .36, .2], 1.1); }
      if (thay.includes('tran')) {
        for (const c of VE) { if (!c.vat && !daMo(S, c.id)) continue; const lat = c.lat ? -1 : 1, e = HIEU_UNG[c.id] || {}; for (const [x, y, r, m] of [...(e.sang || []), ...(e.lua || []).map(l => [l[0], l[1] - 14, 60 * l[2] + 30, 'v'])]) them(c.x + x * lat + o0.x, c.y + y + o0.y, r * 1.9 * nhay(x), m === 'x' ? [.35, .85, .9] : m === 'd' ? [1, .3, .2] : VANG, 1.1); }
        if (hienCong(S)) for (const [x, y] of denCong()) them(x + o0.x, y + o0.y, 95 * nhay(x), VANG, 1.2); const den = denBao(); if (den) them(den.x + o0.x, den.y + o0.y, 90, VANG, 1);
        for (const [x, y, r, c] of denTrang(kMua(S))) them(x + o0.x, y + o0.y, r * nhay(x), c, 1.1);
        for (const [x, y] of [[-178, -40], [178, -40], [-178, 70], [178, 70]]) them(1400 + x + o0.x, 808 + y + o0.y, 120 * nhay(x + y), VANG, 1);
      }
    }
    { const k = bi ? '' : dangTroi(S); for (const m in troiV) troiV[m] = Math.max(0, Math.min(1, troiV[m] + (m === k ? dt : -dt) / 2.5)); }   // trời đổi dần trong 2,5 giây
    { const k = bi || dangTroi(S) || S.r?.vt ? '' : kMua(S), dan = (v, co) => Math.max(0, Math.min(1, v + (co ? dt : -dt) / 2.5)); tuyetV = dan(tuyetV, k === 'xmas'); hoaV = dan(hoaV, k === 'tet'); }
    const f = S.gio / 840, chieu = bi === 'ng' ? 0 : Math.min(1, Math.max(0, 1 - Math.abs(f - .93) / .16) + Math.max(0, 1 - f / .06) * .5) * (1 - d * .8), manh = (bi ? [bi] : MANH).map(c => ({ c, ...tamManh(c) })), t0 = bi ? tamManh(bi) : GIUA;
    AS.ve({ anh: the, net: dpr, goc: [ox, oy], cam: [cam.x, cam.y], z: cam.z, T, toi: d, chieu, dem: bi === 'ng' ? [.5, .48, .56] : bi ? [.55, .55, .64] : S.r?.vt ? [.56, .27, .34] : [.30, .39, .70], manh, bien: [t0.x, t0.y, bi ? 1400 : GIUA.x, bi ? 840 : GIUA.y], denS, troi: troiV, tuyet: tuyetV, hoa: hoaV, phao: bi ? 0 : mucPhao(S), tieng: (ten, x, y, v = 1) => { const [g, pan] = x == null ? [1, 0] : choNghe(x, y); AM.phat(ten, { v: g * v, pan }); } });
  }
  // máy chạy chậm thì giảm độ nét của lớp thế giới (chữ vẫn nét); giảm mà không nhanh hơn thì trả lại, quá chậm thì vẽ như cũ
  function doMay(dt) {
    if (dt > .25 || document.body.classList.contains('cobang')) { doK.t = doK.n = 0; return; } doK.t += dt; doK.n++; if (doK.t < 2) return; const f = doK.n / doK.t; doK.t = doK.n = 0;
    if (fpsCu) { if (f < fpsCu * 1.1) { net = Math.min(2, net + (net < 1.5 ? .25 : .5)); khoaNet = true; } fpsCu = 0; doK.cham = 0; return; }
    doK.cham = f < 45 ? doK.cham + 1 : 0; if (doK.cham < 3) return; if (!khoaNet && Math.min(net, dpr) > 1.25) { fpsCu = f; net = Math.min(net, dpr) > 1.5 ? 1.5 : 1.25; } else if (f < 24) AS = null; doK.cham = 0;
  }
  // cách vẽ cũ (Giảm hiệu ứng hoặc máy không có WebGL2): chỉ đổi màu trời, thêm vài vệt mưa
  function troiCu(S, T, tinh) {
    const k = bi ? '' : dangTroi(S), le = bi || tinh || S.r?.vt ? '' : kMua(S); if (le === 'tet' && doToi(S.gio) > .6) { g.setTransform(dpr, 0, 0, dpr, 0, 0); vePhao(g, W, H, T, mucPhao(S) > 1); }
    if (!k) { if (le === 'xmas' || le === 'tet') { g.setTransform(dpr, 0, 0, dpr, 0, 0); (le === 'tet' ? veHoa : veTuyet)(g, W, H, T); } return; } g.setTransform(dpr, 0, 0, dpr, 0, 0); if (k === 'suong') { g.globalAlpha = .26; g.fillStyle = '#c4cfd1'; } else { g.globalCompositeOperation = 'multiply'; g.fillStyle = k === 'mua' ? '#b0c0da' : '#7f8bab'; }
    g.fillRect(0, 0, W, H); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; if (tinh || k === 'suong') return;
    g.strokeStyle = '#c5d6ee66'; g.lineWidth = 1.5; g.beginPath(); for (let i = 0; i < 70; i++) { const y = ((i * 97 % 100) / 100 + T * (1.1 + i % 7 * .06)) % 1 * (H + 60) - 40, x = (i * 61 % 101) / 101 * (W + 160) - y * .2; g.moveTo(x, y); g.lineTo(x - 6, y + 30); } g.stroke();
  }
  function ve(T) {
    if (AS?.hong) AS = null; const lopMoi = !!AS && !layS().caiDat.giamHieuUng, dc = dpr; if (lopMoi) { doMay(T - truoc); dpr = Math.min(dc, net); const w = Math.round(W * dpr), h = Math.round(H * dpr); if (the.width !== w || the.height !== h) { the.width = w; the.height = h; } g = gThe; } else g = gChu; if (cGL.hidden === lopMoi) cGL.hidden = !lopMoi;
    const S = layS(), dt = Math.min(.05, T - truoc), tinh = S.caiDat.giamHieuUng; truoc = T; buocVe(dt);
    const moi = trongTran(S).filter(hien).sort((a, b) => a.r.y - b.r.y), oTran = moi.filter(h => h.r.c === 'tran'), trongSan = oTran.filter(h => trongNha('train', h.r.x, h.r.y)), N = oTran.filter(h => !trongSan.includes(h)), ht = theo && S.thoSan.find(h => h.id === theo); if (!ht) theo = null;
    if (ht?.r && dangTheo) { const o = VI_TRI[ht.r.c]; bay = { x: ht.r.x + o.x, y: ht.r.y - 20 + o.y }; if (vaoBi(ht.r.c)) { cam.x = bay.x; cam.y = bay.y; } doiMoc(ht.r.c); }
    if (bay) {
      const k = tinh ? 1 : 1 - Math.exp(-dt * 9); cam.x += (bay.x - cam.x) * k; cam.y += (bay.y - cam.y) * k;
      if (Math.hypot(bay.x - cam.x, bay.y - cam.y) < 1) bay = null;
    } else if (!ngon.size && (Math.abs(quan.x) > 4 || Math.abs(quan.y) > 4)) {
      cam.x -= quan.x * dt / cam.z; cam.y -= quan.y * dt / cam.z; const m = Math.exp(-dt * 5); quan.x *= m; quan.y *= m; kep();
    }
    if (!bay) doiMoc(bi || manhTai(cam.x, cam.y));
    const [ox, oy] = tam();
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#14100d'; g.fillRect(0, 0, W, H);
    const datGoc = c => { const o = c ? VI_TRI[c] : { x: 0, y: 0 }; g.setTransform(dpr * cam.z, 0, 0, dpr * cam.z, dpr * (ox - (cam.x - o.x) * cam.z), dpr * (oy - (cam.y - o.y) * cam.z)); };
    const thay = bi ? [bi] : MANH.filter(c => { const [x0, y0] = raMan(-LE.x, -LE.y, c), [x1, y1] = raMan(BAN_DO.w + 80, BAN_DO.h + 80, c); return x0 < W && x1 > 0 && y0 < H && y1 > 0; }), ro = cam.z > .3;   // chỉ vẽ mảnh đang lọt vào màn hình
    g.imageSmoothingEnabled = cam.z * dpr < 1.3; g.imageSmoothingQuality = 'medium';
    for (const c of thay) { datGoc(c); const a = anhBC[c]?.[0] || nen[MANH.indexOf(c)]; if (a.complete && a.naturalWidth) g.drawImage(a, -LE.x, -LE.y, BAN_DO.w + 160, BAN_DO.h + 210); }
    const boss = S.r?.boss?.m, luot = bi && S.r?.[bi]?.luot; if (luot?.m) { datGoc(bi); veVung(luot, T, tinh); }
    if (bi === 'ng') { const [, mau, dam] = canhTang(luot?.tang || tangDau(S)); datGoc(bi); g.globalCompositeOperation = 'multiply'; g.globalAlpha = dam; g.fillStyle = mau; g.fillRect(-LE.x, -LE.y, BAN_DO.w + 160, BAN_DO.h + 210); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; veVongNg(S.r?.ng?.quai || []); }
    for (const c of thay) {
      datGoc(c); if (lopMoi) { bongDo(S, c, moi, [...(c === 'nui' && boss ? [[boss, DANG[boss.k], boss.k === 'hu' ? hinhHu : hinhBoss, .6]] : []), ...(c === 'bi' && luot?.m && anhBC.bi[1].naturalWidth ? [[luot.m, DANG.bc, anhBC.bi[1], .62]] : [])]); g.imageSmoothingEnabled = cam.z * dpr < 1.3; } if (c === 'tran') { veTran(); continue; }
      for (const b of taiKhu(S, c).bay) if (b.vong && !b.kieu && b.t < .5) { const k = tinh ? 1 : .4 + 1.2 * b.t; g.globalAlpha = 1 - b.t * 2; g.strokeStyle = b.mau; g.lineWidth = 5; g.beginPath(); g.ellipse(b.x, b.y, b.vong * k, b.vong * .6 * k, 0, 0, 7); g.stroke(); g.globalAlpha = 1; }   // vòng đánh lan của vũ khí bậc 6
      for (const o of [...songVaXac(c, [...taiKhu(S, c).quai, ...(c === 'nui' && boss ? [boss, ...S.r.boss.de] : c === bi && luot?.m ? [luot.m] : [])], tinh), ...moi.filter(h => h.r.c === c).map(h => ({ h, y: h.r.y }))].sort((a, b) => sau(a) - sau(b))) {
        if (o.h) { veTS(o.h, T, tinh); tiaBan(o.h.r); continue; } const m = o.xac || o, x = o.xac && o;
        if (m.k === 'dt') veCay(m, T, tinh, dt, x); else if (m.ng && m.boss) veTrumNg(m, tinh, dt, x); else if (m.bc) veCuThu(S, m, tinh, dt, x); else if (m.boss) veBoss(m, tinh, dt, x); else veQuai(m, tinh, dt, x);
      }
      for (const o of [...taiKhu(S, c).quai, ...(c === 'nui' && boss ? S.r.boss.de : [])]) if (o.choang > 0 || o.cham || o.them || o.yeu || o.loa || o.hoang > 0) trangThaiQuai(o, T, tinh);
      if (!tinh) for (const b of taiKhu(S, c).bay) if (b.kieu && b.t < .5) veChieu(b);
    }

    const dsManh = gomManh(S, thay, moi, boss, luot); nghe(S, dsManh, boss, luot);
    if (lopMoi) { if (AS) chieuSang(S, T, thay, dsManh, moi, ox, oy); dpr = dc; g = gChu; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, canvas.width, canvas.height); } else { datGoc('tran'); dem(S, T, tinh); troiCu(S, T, tinh); } g.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (cam.z > .45) { for (const c of TT) nhan(S, c); } else { if (chon) nhan(S, TT.find(c => c.id === chon)); else tenManh(S); }
    if (thay.includes('tran')) { dauTin(S, T, tinh); dauHen(S, T, tinh); if (hienCong(S)) { if (S.r?.vt) mauCong(g, S, raMan, bien); else if (cam.z > .45) bienCong(g, S, raMan, bien); } }
    for (const c of TT) if (c.nhom === 'dichvu' && ro) vongCho(S, c);
    if (ro) for (const c of thay) for (const m of [...taiKhu(S, c).quai, ...(c === 'nui' && boss ? S.r.boss.de : [])]) mauQuai(S, m);
    if (boss) mauBoss(S, boss); if (luot?.m) mauBoss(S, luot.m); oNoi = []; if (ht && hien(ht)) tenTS(S, ht); if (ro) { for (const h of moi) if (h.id !== theo) tenTS(S, h); for (const c of thay) chuBay(S, c, tinh); }
    function veTran() {
    let iN = 0; const Q = taiKhu(S, 'tran'), cong = hienCong(S), yG = p => cong ? yVe(p) : p.y;
    const V = [...N.map(h => ({ h, y: yG(h.r) })), ...buocDoan(S, T, tinh).map(o => ({ o, y: o.y })), ...songVaXac('tran', Q.quai, tinh).map(q => ({ q, y: yG(q.xac || q) })), ...(cong ? CONG_VT.map((G, i) => ({ cg: i, y: G.y })) : []), ...dsTrang(kMua(S)).map(t => ({ t, y: t.y }))].sort((a, b) => a.y - b.y);
    const veToi = y => { for (; iN < V.length && V[iN].y < y; iN++) { const v = V[iN]; if (v.o) veCon(g, v.o, T); else if (v.t) veTrang(g, v.t, T, tinh); else if (v.q) veQuai(v.q.xac || v.q, tinh, dt, v.q.xac && v.q); else if (v.h) { veTS(v.h, T, tinh); if (v.h.r.st === 'vt') tiaBan(v.h.r); } else veCong(g, S, v.cg, T, tinh); } };
    for (const c of VE) {
      veToi(c.y); if (c.vat) { veVat(c); continue; }
      if (c.id === chon) { g.strokeStyle = '#e9b44c'; g.lineWidth = 3 / cam.z; g.globalAlpha = .55 + (tinh ? .3 : .3 * Math.sin(T * 4)); const b = hop(c); g.beginPath(); g.ellipse(c.x, c.y + 4, Math.max(60, b.w * .52), Math.max(26, b.w * .2), 0, 0, 7); g.stroke(); g.globalAlpha = 1; }
      const mo = daMo(S, c.id);
      if (!mo) g.globalAlpha = .85;
      ve1(mo ? c.id : c.id + '_khoa', c.x, c.y); g.globalAlpha = 1;
      if (mo) hieuUng(c, T, tinh);
      if (c.id === 'train') for (const h of trongSan) veTS(h, T, tinh);   // sân tập để trống giữa nên người đứng trong vẽ sau nhà
    }
    veToi(1e9);
    for (const m of Q.quai) if (m.choang > 0 || m.cham || m.them || m.yeu || m.loa || m.hoang > 0) trangThaiQuai(m, T, tinh);
    if (!tinh) for (const b of Q.bay) if (b.kieu === 'nemda' || b.kieu === 'thap') veDan(g, b, b.t * 2); else if (b.kieu && b.t < .5) veChieu(b); else if (b.vong && !b.kieu && b.t < .5) { const k = .4 + 1.2 * b.t; g.globalAlpha = 1 - b.t * 2; g.strokeStyle = b.mau; g.lineWidth = 5; g.beginPath(); g.ellipse(b.x, b.y, b.vong * k, b.vong * .6 * k, 0, 0, 7); g.stroke(); g.globalAlpha = 1; }
    }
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
      const lan1 = !keo.di; keo.di = true; dangTheo = false;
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
    if (e.type === 'pointerup' && keo && !keo.di) { const [x, y] = raDat(p.x, p.y), id = trungHen(p) || trungNguoi(x, y); if (id) bamNguoi(id); else { const i = cam.z < .3 || bi ? null : trungCon(x - VI_TRI.tran.x, y - VI_TRI.tran.y, cam.z); if (i != null) bamCon(i); else if (!bi && cam.z >= .3 && trungCay(kMua(layS()), x - VI_TRI.tran.x, y - VI_TRI.tran.y)) bamCay(); else { const ct = trung(x, y), cg = ct || bi || cam.z < .3 ? null : trungCong(layS(), x - VI_TRI.tran.x, y - VI_TRI.tran.y); if (cg != null) bamCong(cg); else bamCongTrinh(ct); } } }
    if (keo && performance.now() - keo.luc > 80) quan = { x: 0, y: 0 };
    if (ngon.size) { keo = { di: true, luc: performance.now() }; quan = { x: 0, y: 0 }; }
  };
  canvas.addEventListener('pointerup', tha); canvas.addEventListener('pointercancel', tha);
  // Bản đồ đã xử lý ở pointerup; chặn cú click trình duyệt gửi thêm sau khi chạm, nếu không nó rơi trúng bảng vừa mở và đóng bảng ngay.
  canvas.addEventListener('touchend', e => e.preventDefault(), { passive: false });
  canvas.addEventListener('wheel', e => { e.preventDefault(); bay = null; const p = vt(e); phongTai(p.x, p.y, cam.z * Math.exp(-e.deltaY * .0015)); }, { passive: false });

  const trungHen = p => bi ? null : dsHen(layS()).find(h => { const [x, y] = oHen(h); return Math.abs(p.x - x) < 26 && Math.abs(p.y - y) < 30; })?.id;
  function trungNguoi(x, y) {
    let tot = null, m = Math.max(17, 20 / cam.z);
    for (const h of trongTran(layS()).filter(hien)) { const d = Math.hypot(x - h.r.x - VI_TRI[h.r.c].x, (y - h.r.y - VI_TRI[h.r.c].y + 20) * .75); if (d < m) { m = d; tot = h.id; } }
    return tot;
  }
  // công trình ở trước (y lớn) được ưu tiên; nhãn tên cũng bấm được
  function trung(x, y) {
    if (cam.z < .3) return null; x -= VI_TRI.tran.x; y -= VI_TRI.tran.y;
    for (const c of [...TT].reverse()) { const b = hop(c), le = 8 / cam.z; if (x > b.x - le && x < b.x + b.w + le && y > b.y + b.h * .08 && y < c.y + 14 + 34 / cam.z) return c.id; }
    return null;
  }

  return {
    ve, raMan, sangCanh, bayToi, get canh() { return canh; }, get anhSang() { return !!AS && !cGL.hidden; }, get net() { return AS && !cGL.hidden ? Math.min(devicePixelRatio || 1, net) : devicePixelRatio || 1; },
    theo(id, bam) { theo = id; dangTheo = !!(id && bam); if (dangTheo) { quan = { x: 0, y: 0 }; cam.z = Math.max(cam.z, 1); } },
    chon(id, tuiDen) { chon = id; if (id && tuiDen) { const c = CONG_TRINH[id]; cam.z = Math.max(cam.z, .6); bayToi({ x: c.x, y: Math.max(120, c.y - 70) }, 'tran'); } },
  };
}
