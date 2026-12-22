// Khởi động game: nạp bản lưu, vòng lặp, thanh trên/dưới, mở đóng bảng.
import { banMoi, docLuu, chuoiLuu, taoMa, docMa, KHOA } from '../logic/luu.js';
import { NGAY, laDem, dongHo } from '../logic/thoigian.js';
import { soGon } from '../logic/dinhdang.js';
import { HINH } from '../art/hinh.js';
import { taoBanDo } from './bando.js';
import { icon } from './icon.js';
import { veNguoi } from './nguoi.js';
import { hinhO } from './odo.js';
import { O_DO, O_PHU, O_DIEM } from '../data/thosan.js';
import { bangThoSan, bangMotNguoi, capNhatSong, tim } from './bangthosan.js';
import { nhanVangMat } from '../logic/vangmat.js';
import { nang } from '../logic/thitran.js';
import { CONG_TRINH } from '../data/congtrinh.js';
import { buocTran, trieuHoi, vaoTran, vePhong, choDi, goi, congDiem, nhanTinhThe } from '../logic/thosan.js';
import { bangCongTrinh, bangXayDung, bangCaiDat, bangKho, bangVangMat } from './bang.js';
import { lamLenh, cauLinh, cauDap } from '../logic/lenh.js';
import { trangThai } from '../logic/thosan.js';
import { htmlLenh, htmlNut, dauNut } from './thanhlenh.js';

const $ = id => document.getElementById(id);
let S, bando, mo = null, tam = {}, baoLoi = false, L = null;   // L: thanh lệnh của Linh { id, nhom, linh, dap, hoi }   // mo = bảng đang mở: 'ct:hall', 'xaydung', 'caidat'…

// --- lưu ---
function luu() {
  S.lucLuu = Date.now();
  try { localStorage.setItem(KHOA, chuoiLuu(S)); } catch { if (!baoLoi) { baoLoi = true; bao('Máy không cho lưu game. Hãy tạo mã sao lưu ở Cài đặt.'); } }
}
function nap() {
  let t = null; try { t = localStorage.getItem(KHOA); } catch { /* trình duyệt chặn lưu */ }
  if (!t) return banMoi();
  try { return docLuu(t); } catch (e) {
    // giữ bản hỏng lại để còn cứu được, không ghi đè mất
    try { localStorage.setItem(KHOA + '-hong', t); } catch { /* hết chỗ */ }
    setTimeout(() => bao(e.message + '. Game bắt đầu lại; bản cũ vẫn được giữ trên máy.'), 500);
    return banMoi();
  }
}

// --- thông báo ngắn ---
let hen; function bao(t) { const b = $('bao'); b.textContent = t; b.classList.add('hien'); clearTimeout(hen); hen = setTimeout(() => b.classList.remove('hien'), 3500); }

// --- thanh trên: chỉ ghi khi chữ đổi ---
const cu = {}; const ghi = (id, t) => { if (cu[id] !== t) { cu[id] = t; $(id).textContent = t; } };
function thanhTren() {
  ghi('vang', soGon(S.vang)); const n = S.nhip, mp = n.t < 60 ? 0 : Math.round(n.vang / n.t * 60); ghi('moiphut', mp ? `${mp > 0 ? '+' : '−'}${soGon(Math.abs(mp))}/phút` : ''); ghi('da', soGon(S.da));
  const d = laDem(S.gio); ghi('buoi', d ? 'Đêm' : 'Ngày'); ghi('dongho', dongHo(S.gio));
  if (cu.dem !== d) { cu.dem = d; $('icbuoi').innerHTML = icon(d ? 'dem' : 'ngay'); }
}

// --- bảng ---
const NOI_DUNG = {
  xaydung: () => bangXayDung(S), caidat: () => bangCaiDat(S, tam),
  thosan: () => bangThoSan(S, { muc }),
  kho: () => bangKho(S, tam), vangmat: () => bangVangMat(S, vm),
};
let vm = null;   // tóm tắt lần vắng mặt vừa rồi
function xetVangMat() { if (!S.lucLuu) return; const k = nhanVangMat(S, (Date.now() - S.lucLuu) / 1000); luu(); if (!k || !(k.vang || k.ha)) return; vm = k; if (k.giay >= 300) moBang('vangmat'); else bao('Khi bạn vắng mặt: +' + soGon(k.vang) + ' vàng'); }
let muc = 'tran', anhCT; // ảnh công trình cho các ô trong tab Xây dựng
function veO() {
  for (const c of $('noidung').querySelectorAll('canvas[data-hinh]')) {
    const r = HINH[c.dataset.hinh], k = Math.min(c.width / r[2], c.height / r[3], 1.6), g = c.getContext('2d');
    g.drawImage(anhCT, r[0], r[1], r[2], r[3], (c.width - r[2] * k) / 2, c.height - r[3] * k, r[2] * k, r[3] * k);
  }
  for (const c of $('noidung').querySelectorAll('canvas[data-nguoi]')) veNguoi(c, tim(S, c.dataset.nguoi), c.dataset.kieu);
  capNhatSong(S, $('noidung'));
}
function veBang(giuCuon) {
  const b = $('bang'), n = $('noidung'), y = n.scrollTop, [loai, id] = (mo || '').split(':');
  document.body.classList.toggle('cobang', !!mo); b.inert = !mo;
  for (const t of document.querySelectorAll('#duoi button')) t.setAttribute('aria-current', String(t.dataset.act === 'tab:' + (mo ? ({ ct: 'xaydung', ts: 'thosan' }[loai] || loai) : 'thitran')));
  // đóng thẻ thì tắt ngay, không để bảng trượt xuống với nội dung thẻ
  if (!mo && document.body.classList.contains('thets')) { b.style.transition = 'none'; requestAnimationFrame(() => requestAnimationFrame(() => { b.style.transition = ''; })); }
  document.body.classList.toggle('thets', loai === 'ts');
  if (!mo) return;
  if (loai === 'ts' && !tim(S, id)) return moBang('thosan');
  const { ten, html } = loai === 'ct' ? bangCongTrinh(S, id, tam) : loai === 'ts' ? bangMotNguoi(S, tim(S, id), tam) : NOI_DUNG[loai]();
  $('tenbang').textContent = ten; n.innerHTML = html; $('khoats').hidden = loai !== 'ts';
  if (loai === 'ts') { const k = !!tim(S, id).khoa; $('khoats').innerHTML = hinhO(k ? 'khoa' : 'mo'); $('khoats').setAttribute('aria-pressed', String(k)); $('khoats').setAttribute('aria-label', k ? 'Mở khóa' : 'Khóa lại'); }
  n.scrollTop = giuCuon ? y : 0; $('ve').hidden = loai !== 'ct' && loai !== 'ts'; veO();
}
let lucMo = 0;   // lớp nền tối bỏ qua cú bấm dính theo lúc vừa mở
function moBang(ten, bay) {
  if (ten !== mo) tam = {};
  const doi = ten !== mo; mo = ten; if (doi) lucMo = performance.now(); const [loai, id] = (ten || '').split(':');
  bando.chon(loai === 'ct' ? id : null, bay); bando.theo(loai === 'ts' ? +id : !ten && L ? L.id : null, bay); veBang(!doi); veLenh();
}
// --- thanh lệnh: chỉ dựng lại khi mở nhóm hoặc sau một lệnh ---
let dauL = '';
function veLenh() {
  const e = $('lenh'), h = L && tim(S, L.id); if (L && (!h || h.o !== 'tran')) L = null;
  e.hidden = !L || !!mo; document.body.classList.toggle('colenh', !!L); if (!L) return;
  e.innerHTML = htmlLenh(S, h, L); dauL = dauNut(S, h, L); document.body.style.setProperty('--lenh', e.offsetHeight + 'px');
}
function moLenh(id) { const h = tim(S, id); L = { id: h.id, nhom: '', linh: cauLinh('chao'), dap: cauDap(h, 'vui'), hoi: false }; if (mo) moBang(null); else { bando.theo(h.id, true); veLenh(); } }
function dongLenh() { L = null; bando.theo(null); veLenh(); }
function songLenh() {   // mỗi 0,3 giây: người rời đi thì đóng, chữ trạng thái và nút đổi thì ghi lại
  if (!L || mo) return; const h = tim(S, L.id); if (!h || h.o !== 'tran') return dongLenh();
  const t = $('lenh').querySelector('[data-tt]'), tt = trangThai(h); if (t && t.textContent !== tt) t.textContent = tt;
  const d = dauNut(S, h, L); if (d !== dauL) { dauL = d; $('lenh').querySelector('.nutlenh').innerHTML = htmlNut(S, h, L); }
}
const vungChe = () => !mo ? { phai: 0, duoi: L ? $('lenh').offsetHeight + 8 : 0 } : mo.startsWith('ts:') ? { phai: 0, duoi: 0 } : { phai: 0, duoi: $('bang').offsetHeight };

function caiDat() { document.documentElement.dataset.chu = S.caiDat.chu; document.documentElement.classList.toggle('tinh', S.caiDat.giamHieuUng); }

// --- mọi nút đi qua đây, theo data-act ---
const LENH = {
  tab: t => { if (t === 'thitran' && !mo) bando.sangCanh('tran'); moBang(t === 'thitran' || t === mo ? null : t); },
  canh: c => { L = null; if (mo) moBang(null); bando.theo(null); veLenh(); bando.sangCanh(c); },
  dong: v => { if (v !== 'man' || performance.now() - lucMo > 400) moBang(null); },
  ve: () => moBang(mo.startsWith('ts') ? 'thosan' : 'xaydung'),
  ct: id => moBang('ct:' + id, true),
  // thợ săn
  muc: k => { muc = k; veBang(); },
  ts: id => moBang('ts:' + id, tim(S, id)?.o === 'tran'),
  trieuhoi: n => { const k = trieuHoi(S, +n); if (k.loi) return bao(k.loi); tam = { moi: k.moi }; luu(); thanhTren(); veBang(true); if (+n === 1) bao(k.moi[0].ten + (k.moi[0].o === 'tran' ? ' đang vào thị trấn' : ' đang đợi ở Phòng chờ')); },
  thets: k => { tam = { the: k }; veBang(true); },
  odo: k => bao(O_DO[k] ? O_DO[k] + ': đang trống. Trang bị sẽ có ở đợt sau.' : O_PHU[k] + ' sẽ thêm ở đợt sau.'),
  khoa: () => { const h = tim(S, mo.split(':')[1]); h.khoa = !h.khoa; tam = { the: tam.the }; luu(); veBang(true); bao(h.khoa ? h.ten + ' đã khóa, không thể cho rời thị trấn' : 'Đã mở khóa cho ' + h.ten); },
  nl: id => { tam = { nl: id }; veBang(true); },
  nang: id => { if (nang(S, id)) { luu(); thanhTren(); veBang(true); bao(`${CONG_TRINH[id].ten} đã lên cấp ${S.ct[id]}`); } },
  xem: id => moLenh(id),
  // thanh lệnh
  lenh: v => {
    const h = tim(S, L?.id); if (!h) return dongLenh(); const [t, p] = v.split('/');
    if (t === 'nhom') { L.nhom = p; L.hoi = false; L.linh = cauLinh(p || 'chao'); L.dap = cauDap(h, 'vui'); return veLenh(); }
    const k = lamLenh(S, h, v); L.linh = k.linh; L.dap = cauDap(h, k.ok ? 'nhan' : 'tiec'); L.hoi = !!k.hoi; luu(); thanhTren();
    if (k.mo === 'the') { moBang('ts:' + h.id, true); if (k.muc) LENH.thets(k.muc); return; }
    if (k.mo === 'dong') { bao(k.linh); return dongLenh(); }
    veLenh();
  },
  lenhthe: () => L && moBang('ts:' + L.id, true),
  lenhdong: () => dongLenh(),
  goi: v => { const [id, k] = v.split('/'), t = goi(tim(S, id), k); if (t) bao(t); },
  diem: v => { const [id, i] = v.split('/'), h = tim(S, id); if (congDiem(S, h, +i)) { luu(); veBang(true); bao(`${h.ten} +1 điểm ${O_DIEM[i][0]}`); } },
  vephong: id => { const h = tim(S, id); if (vePhong(S, h)) { luu(); veBang(true); } else bao('Phòng chờ đã đầy'); },
  vaotran: id => { const h = tim(S, id); if (vaoTran(S, h)) { luu(); veBang(true); bao(h.ten + ' đã vào thị trấn'); } },
  chodi: v => { const [id, t] = v.split('/'), h = tim(S, id); if (t === 'co' && choDi(S, h)) { luu(); moBang('thosan'); bao(h.ten + ' đã rời thị trấn' + (nhanTinhThe(h) ? ', nhận 1 Tinh thể cộng điểm' : '')); } else { tam = { the: 'quanly', hoi: t === 'hoi' }; veBang(true); } },
  chu: i => { S.caiDat.chu = +i; caiDat(); luu(); veBang(true); },
  hieuung: () => { S.caiDat.giamHieuUng = !S.caiDat.giamHieuUng; caiDat(); luu(); veBang(true); },
  saoluu: () => { tam = { ma: taoMa(S) }; veBang(true); },
  chepma: async () => { try { await navigator.clipboard.writeText(tam.ma); bao('Đã chép mã sao lưu'); } catch { $('ma').focus(); $('ma').select(); bao('Mã đã được chọn. Bấm giữ rồi chọn Sao chép.'); } },
  khoiphuc: () => {
    const nhap = $('nhapma').value;
    try { S = docMa(nhap); tam = {}; caiDat(); luu(); veBang(true); bao('Đã khôi phục tiến trình'); }
    catch (e) { tam = { loi: nhap.trim() ? e.message : 'Hãy dán mã vào ô trên trước' }; veBang(true); $('nhapma').value = nhap; }
  },
  xoa: t => { if (t === 'co') { S = banMoi(); tam = {}; caiDat(); luu(); moBang(null); bao('Đã bắt đầu lại từ đầu'); } else { tam = { hoiXoa: !t }; veBang(true); } },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) return; const [l, v] = b.dataset.act.split(':'); LENH[l]?.(v); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && mo) moBang(null); });

// --- chạy ---
async function chay() {
  S = nap(); caiDat();
  for (const e of document.querySelectorAll('[data-ic]')) e.innerHTML = icon(e.dataset.ic);
  thanhTren();
  anhCT = new Image(); anhCT.src = 'art/congtrinh.webp';
  bando = await taoBanDo($('bando'), { layS: () => S, vungChe, doiCanh: c => { for (const b of document.querySelectorAll('#canh button')) b.setAttribute('aria-pressed', String(b.dataset.act === 'canh:' + c)); }, bamNguoi: id => moLenh(id), bamCongTrinh: id => id ? moBang('ct:' + id, true) : mo ? moBang(null) : L && dongLenh() });
  await Promise.all([anhCT.decode(), document.fonts.load('700 14px Nunito', 'Tòa thị chính')]);
  veBang(); document.body.classList.add('xong'); xetVangMat();
  let truoc = performance.now(), dem = 0, song = 0, dau = '', dauKho = '';
  // danh sách chỉ vẽ lại khi có người đến, đi hoặc đổi chỗ
  const dauVan = () => S.thoSan.map(h => h.id + h.o + h.cap + (h.veCho ? 'v' : '')).join();
  const vong = nay => {
    const dt = Math.min(1, (nay - truoc) / 1000); truoc = nay;
    S.gio = (S.gio + dt) % NGAY; dem += dt;
    if (dem >= 10) { dem = 0; luu(); }
    const den = buocTran(S, dt); if (den) { luu(); bao(den.ten + (den.o === 'tran' ? ' vừa tìm đến thị trấn' : ' vừa đến và đang đợi ở Phòng chờ')); }
    for (const t of S.r?.tin.splice(0) || []) bao(t);
    if ((song += dt) >= .3 && !mo) { song = 0; songLenh(); }
    if (song >= .3 && mo) { song = 0; const d = dauVan(); if (d !== dau) { dau = d; if (mo === 'thosan' || mo === 'ct:hall' || mo.startsWith('ts:')) veBang(true); } else capNhatSong(S, $('noidung')); const kho = JSON.stringify(S.kho); if (mo === 'kho' && kho !== dauKho) { dauKho = kho; veBang(true); } }
    thanhTren(); bando.ve(nay / 1000); requestAnimationFrame(vong);
  };
  requestAnimationFrame(vong);
  addEventListener('pagehide', luu); document.addEventListener('visibilitychange', () => { if (document.hidden) luu(); else xetVangMat(); });
  // cho test màn hình
  window.TSAQ = { get S() { return S; }, raMan: bando.raMan, get canh() { return bando.canh; }, xetVangMat, tua: giay => { for (let t = 0; t < giay; t += .1) buocTran(S, .1); } };
}
chay().catch(e => { console.error(e); $('tai').innerHTML = '<p>Game chưa tải được. Kiểm tra mạng rồi mở lại trang.</p>'; });
