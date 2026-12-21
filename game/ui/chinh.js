// Khởi động game: nạp bản lưu, vòng lặp, thanh trên/dưới, mở đóng bảng.
import { banMoi, docLuu, taoMa, docMa, KHOA } from '../logic/luu.js';
import { NGAY, laDem, conLai } from '../logic/thoigian.js';
import { soGon, phutGiay } from '../logic/dinhdang.js';
import { HINH } from '../art/hinh.js';
import { taoBanDo } from './bando.js';
import { icon } from './icon.js';
import { bangCongTrinh, bangXayDung, bangCaiDat, bangSapCo } from './bang.js';

const $ = id => document.getElementById(id);
let S, bando, mo = null, tam = {}, baoLoi = false;   // mo = bảng đang mở: 'ct:hall', 'xaydung', 'caidat'…

// --- lưu ---
function luu() {
  S.lucLuu = Date.now();
  try { localStorage.setItem(KHOA, JSON.stringify(S)); } catch { if (!baoLoi) { baoLoi = true; bao('Máy không cho lưu game. Hãy tạo mã sao lưu ở Cài đặt.'); } }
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
  ghi('vang', soGon(S.vang)); ghi('da', soGon(S.da));
  const d = laDem(S.gio); ghi('buoi', d ? 'Đêm' : 'Ngày'); ghi('conlai', phutGiay(conLai(S.gio)));
  if (cu.dem !== d) { cu.dem = d; $('icbuoi').innerHTML = icon(d ? 'dem' : 'ngay'); }
}

// --- bảng ---
const NOI_DUNG = {
  xaydung: () => bangXayDung(S), caidat: () => bangCaiDat(S, tam),
  thosan: () => bangSapCo('Thợ săn', 'Đợt sau, những thợ săn đầu tiên sẽ tới thị trấn, tự đi ăn, nghỉ và chữa thương.'),
  kho: () => bangSapCo('Kho', 'Nguyên liệu và trang bị sẽ nằm ở đây khi thợ săn bắt đầu đi săn.'),
};
let anhCT; // ảnh công trình cho các ô trong tab Xây dựng
function veO() {
  for (const c of $('noidung').querySelectorAll('canvas[data-hinh]')) {
    const r = HINH[c.dataset.hinh], k = Math.min(c.width / r[2], c.height / r[3], 1.6), g = c.getContext('2d');
    g.drawImage(anhCT, r[0], r[1], r[2], r[3], (c.width - r[2] * k) / 2, c.height - r[3] * k, r[2] * k, r[3] * k);
  }
}
function veBang(giuCuon) {
  const b = $('bang'), n = $('noidung'), y = n.scrollTop, [loai, id] = (mo || '').split(':');
  document.body.classList.toggle('cobang', !!mo); b.inert = !mo;
  for (const t of document.querySelectorAll('#duoi button')) t.setAttribute('aria-current', String(t.dataset.act === 'tab:' + (mo ? (loai === 'ct' ? 'xaydung' : loai) : 'thitran')));
  if (!mo) return;
  const { ten, html } = loai === 'ct' ? bangCongTrinh(S, id) : NOI_DUNG[loai]();
  $('tenbang').textContent = ten; n.innerHTML = html; n.scrollTop = giuCuon ? y : 0; $('ve').hidden = loai !== 'ct'; veO();
}
function moBang(ten, bay) {
  if (ten !== mo) tam = {};
  const doi = ten !== mo; mo = ten; const [loai, id] = (ten || '').split(':');
  bando.chon(loai === 'ct' ? id : null, bay); veBang(!doi);
}
const vungChe = () => !mo ? { phai: 0, duoi: 0 } : innerWidth >= 760 ? { phai: $('bang').offsetWidth, duoi: 0 } : { phai: 0, duoi: $('bang').offsetHeight };

function caiDat() { document.documentElement.dataset.chu = S.caiDat.chu; document.documentElement.classList.toggle('tinh', S.caiDat.giamHieuUng); }

// --- mọi nút đi qua đây, theo data-act ---
const LENH = {
  tab: t => moBang(t === 'thitran' || t === mo ? null : t),
  dong: () => moBang(null),
  ve: () => moBang('xaydung'),
  ct: id => moBang('ct:' + id, true),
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
  bando = await taoBanDo($('bando'), { layS: () => S, vungChe, bamCongTrinh: id => id ? moBang('ct:' + id, true) : mo && moBang(null) });
  await Promise.all([anhCT.decode(), document.fonts.load('700 14px Nunito', 'Tòa thị chính')]);
  veBang(); document.body.classList.add('xong');
  let truoc = performance.now(), dem = 0;
  const vong = nay => {
    const dt = Math.min(1, (nay - truoc) / 1000); truoc = nay;
    S.gio = (S.gio + dt) % NGAY; dem += dt;
    if (dem >= 10) { dem = 0; luu(); }
    thanhTren(); bando.ve(nay / 1000); requestAnimationFrame(vong);
  };
  requestAnimationFrame(vong);
  addEventListener('pagehide', luu); document.addEventListener('visibilitychange', () => { if (document.hidden) luu(); });
  // cho test màn hình
  window.TSAQ = { get S() { return S; }, raMan: bando.raMan };
}
chay().catch(e => { console.error(e); $('tai').innerHTML = '<p>Game chưa tải được. Kiểm tra mạng rồi mở lại trang.</p>'; });
