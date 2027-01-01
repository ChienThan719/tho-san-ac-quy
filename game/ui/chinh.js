// Khởi động game: nạp bản lưu, vòng lặp, thanh trên/dưới, mở đóng bảng.
import { AM } from './am.js';
import { banMoi, docLuu, chuoiLuu, taoMa, docMa, KHOA } from '../logic/luu.js';
import { NGAY, laDem, dongHo } from '../logic/thoigian.js';
import { soLe, soGon } from '../logic/dinhdang.js';
import { HINH } from '../art/hinh.js';
import { taoBanDo } from './bando.js';
import { icon } from './icon.js';
import { veNguoi } from './nguoi.js';
import { hinhO } from './odo.js';
import { O_DO, O_DIEM, TINH_CACH } from '../data/thosan.js';
import { bangKho, theChe, theMon, theSam, timMon, capNhatTB } from './bangtrangbi.js';
import * as TB from '../logic/trangbi.js';
import * as DD from '../logic/doidong.js';
import { theDoi } from './bangnguyet.js';
import { DOI_CT } from '../data/nguyetthuc.js';
import { doiVien, nguonDoi } from '../logic/nguyetthuc.js';
import { CHAT, LOAI, VAT_PHAM, tenVP } from '../data/trangbi.js';
import { bangThoSan, bangMotNguoi, capNhatSong, tim } from './bangthosan.js';
import { nhanVangMat } from '../logic/vangmat.js';
import { nang } from '../logic/thitran.js';
import { nau } from '../logic/bep.js';
import { nangCS, DS_4CT } from '../logic/nangct.js';
import { pha, nangThuoc } from '../logic/thuoc.js';
import { nhanQua } from '../logic/maqua.js';
import { nhanYC, doiYC } from '../logic/bangtin.js';
import { nangDV } from '../logic/danhvong.js';
import { giaoThu, catThu, ghepThu, ghepHet } from '../logic/thucung.js';
import { macNT, coiNT, anNT, raNT, raDu, doiNT, muaNT } from '../logic/ngoaitrang.js';
import { theNT, loiBo } from './bangngoaitrang.js';
import { tenNT } from '../data/ngoaitrang.js';
import { tenThu } from '../data/thucung.js';
import { sangNgay, xongNV, coQuaNV, nhanNV, moRuong, doiNV, chuQuaNV } from '../logic/nhiemvu.js';
import { LOI_NV } from '../data/nhiemvu.js';
import { coQuaDD, nhanDD, nhanMoc, chuQuaDD, loiLon } from '../logic/diemdanh.js';
import { DDANH } from '../data/diemdanh.js';
import { xetTT, coQuaTT, nhanTT, nhanHetTT } from '../logic/thanhtuu.js';
import { THANH_TUU, LOI_TT } from '../data/thanhtuu.js';
import { bangHangNgay, capNhatNV, dauNV } from './bangnhiemvu.js';
import { theNoi, theThuTH, theRuongTH, capNhatTH } from './bangthamhiem.js';
import { theSoTay, theTroi, capNhatSK, dauSK, dauTroi, O_TROI } from './bangsotay.js';
import { dangTroi } from '../logic/troi.js';
import { nhanSK, coQuaSK } from '../logic/sotay.js';
import { TROI } from '../data/troi.js';
import { sangTuan, kTuan } from '../logic/tuan.js';
import { LOAI_TUAN } from '../data/tuan.js';
import { hinhTuan } from './bangtuan.js';
import { sangMua, kMua, coHop, coVPMua, moHop, muaQuay, doiMu, catMu } from '../logic/mua.js';
import { MUA } from '../data/mua.js';
import { bangSuKien, dauSuKien, hinhMua } from './bangsukien.js';
import { theCong, theKQVT, capNhatVT, oVT, dauOVT, capNhatOVT, hinhVT } from './bangvaythanh.js';
import { homNayTM, nangCong, nhanKQ, batDau, theoVT } from '../logic/vaythanh.js';
import { CONG_VT } from '../data/vaythanh.js';
import { hienCong } from './vevaythanh.js';
import { choMo, moTH, diTH, goiVe, moRuongTH, chiaDiem, datLaiTH, nangXP, loiDi, loiLen } from '../logic/thamhiem.js';
import { CON_TH } from '../data/thamhiem.js';
import { BP } from '../data/biphap.js';
import { theUong } from './bangcuahang.js';
import { muaDa, doiTC, coVP } from '../logic/cuahang.js';
import { SACH } from '../data/cuahang.js';
import { moRuongS } from '../logic/ruong.js';
import { theBoc } from './bangruong.js';
import { tenQua } from '../logic/diemdanh.js';
import { goiToi, taiCho, noiHen, dsHen, muaTaiCho, hocTaiCho, bpTaiCho } from '../logic/hen.js';
import { datLaiBP } from '../logic/biphap.js';
import { giaHoc, chanHoc, hoanNghe, hoanNghe3, hoanNghe4, doiNut } from '../logic/hocvien.js';
import { tenHoc, nutDong4 } from '../logic/kynang.js';
import { nangDo, chonTA, xetNang } from '../logic/nangdo.js';
import { bangBiCanh, capNhatBC, chuLuot, phanMau } from './bangbicanh.js';
import { trangThaiBC, tenBC, boBC } from '../logic/bicanh.js';
import { TG_BC, TG_DT, CANH_BC } from '../data/bicanh.js';
import { bangNguc, bangKetNguc, capNhatNg, oNguc, dauONguc, capNhatONguc } from './bangnguc.js';
import * as NG from '../logic/nguc.js';
import { NGUC } from '../data/nguc.js';
import { DONG_TA, LA_MA } from '../data/nangdo.js';
import { BEP } from '../data/bep.js';
import { viecTG, duViec, moTG } from '../logic/thegioi.js';
import { sinhQuai, khuCua } from '../logic/san.js';
import { BOSS, BO } from '../data/boss.js';
import { bacTG } from '../data/thegioi.js';
import { chanGoi, goiDuoc, choLai, goiBoss, nguoiBoss, dangDanh } from '../logic/boss.js';
import { CONG_TRINH } from '../data/congtrinh.js';
import { buocTran, trieuHoi, docSach, vaoTran, vePhong, choDi, goi, diViec, congDiem, nhanTinhThe, chiSo, noi, bacCua } from '../logic/thosan.js';
import { bangCongTrinh, bangXayDung, bangCaiDat, bangVangMat } from './bang.js';
import { lamLenh, cauLinh, cauDap } from '../logic/lenh.js';
import { trangThai, trongTran } from '../logic/thosan.js';
import { htmlLenh, htmlNut, dauNut } from './thanhlenh.js';
import { bamOF } from './offline.js';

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
let hen, lucBao = 0; function bao(t) { lucBao = performance.now(); const b = $('bao'); b.textContent = t; b.classList.add('hien'); clearTimeout(hen); hen = setTimeout(() => b.classList.remove('hien'), 3500); }

// --- thanh trên: chỉ ghi khi chữ đổi ---
const cu = {}; const ghi = (id, t) => { if (cu[id] !== t) { cu[id] = t; $(id).textContent = t; } };
function thanhTren() {
  ghi('vang', soGon(S.vang)); const n = S.nhip, mp = n.t < 60 ? 0 : Math.round(n.vang / n.t * 60); ghi('moiphut', mp ? `${mp > 0 ? '+' : '−'}${soGon(Math.abs(mp))}/phút` : ''); ghi('da', soGon(S.da));
  const x = S.nv.ds.filter(xongNV).length, n5 = S.nv.ds.length, qua = coQuaNV(S) || coQuaDD(S) || coQuaTT(S), nh = `Hằng ngày: xong ${x} trên ${n5} nhiệm vụ${qua ? ', có quà chưa nhận' : ''}`; ghi('sonv', `${x}/${n5}`); if (cu.nv !== nh) { cu.nv = nh; $('nutnv').hidden = !n5; $('nutnv').classList.toggle('co', qua); $('nutnv').setAttribute('aria-label', nh); }
  const km = kMua(S), kt = kTuan(S), sk = km + coHop(S) + kt; if (cu.sk !== sk) { cu.sk = sk; const e = $('nutsk'); e.hidden = !km && !kt; if (km || kt) { $('icsk').innerHTML = km ? hinhMua(km, 0) : hinhTuan(kt); e.classList.toggle('co', coHop(S)); e.setAttribute('aria-label', [km && `Mùa ${MUA[km].ten}${coHop(S) ? ', có hộp quà chưa mở' : ''}`, kt && `${LOAI_TUAN[kt].ten}: ${LOAI_TUAN[kt].ta}`].filter(Boolean).join('. ')); } } if (km || kt) ghi('sosk', km ? soGon(coVPMua(S)) : LOAI_TUAN[kt].so);
  const troi = !S.r?.vt && dangTroi(S), tm = !troi && (!!S.r?.vt || homNayTM(S)), d = troi || (tm ? 'tm' : laDem(S.gio)); ghi('buoi', (troi ? TROI[troi].ten : tm ? 'Đêm trăng máu' : d ? 'Đêm' : 'Ngày') + ', xem thời tiết'); ghi('dongho', dongHo(S.gio));
  if (cu.dem !== d) { cu.dem = d; $('icbuoi').innerHTML = troi ? hinhVT(O_TROI[troi]) : tm ? hinhVT(0) : icon(d ? 'dem' : 'ngay'); }
}

// --- bảng ---
const NOI_DUNG = {
  xaydung: () => bangXayDung(S), caidat: () => bangCaiDat(S, tam),
  thosan: () => bangThoSan(S, { muc }),
  kho: () => bangKho(S, U, tam.nl), vangmat: () => bangVangMat(S, vm), bicanh: () => bangBiCanh(S, 'bi'), dietthe: () => bangBiCanh(S, 'dt'),
  nguc: () => bangNguc(S, { lui: luiNg }), ngket: () => bangKetNguc(S),
  sukien: () => { dauM = dauSuKien(S); return bangSuKien(S, tam); },
  nhiemvu: () => { dauN = dauNV(S); return bangHangNgay(S, tam); },
};
let dauS = null, dauN = '', dauM = '', luiNg = false, ketXem = 0;   // đang hỏi rút lui khỏi Ngục; mã tổng kết đã xem
// trạng thái giao diện trang bị, xem đầu bangtrangbi.js; lui: các bảng để nút Đóng của thẻ con quay về
const U = { hall: 'ttc', lib: 'cs', kqTH: null, kqR: null, quay: 'tb', lr: 'che', viec: 'cuong', them: false, khu: 'rung', locKhu: '', nhom: 'wpn', hid: null, o: null, sang: false, sl: 1, kho: 'tb', loc: '', xep: 'moi', chon: null, hoi: false, bac: 0, ra: [], khoaD: [], doi: null }; let lui = [], dauHtml = '';
const CO_THE = { xaydung: 'lon cao', thosan: 'lon cao', kho: 'lon cao', 'ct:eq': 'lon cao', 'ct:smith': 'lon cao', nhiemvu: 'cao', 'ct:hall': 'cao', 'ct:library': 'cao' };   // cỡ thẻ: lon là rộng, cao là cao cố định để đổi ngăn không nhảy; không khai thì cỡ vừa, cao theo nội dung
const THE_CON = ['che', 'mon', 'sam', 'doi', 'uong', 'noith', 'thuth', 'ruongth', 'cong', 'kqvt', 'sotay', 'troi', 'boc', 'nt'], laThe = m => ['ts', ...THE_CON].includes(m), homNay = () => new Date().toLocaleDateString('sv');
const dungBang = (loai, id) => loai === 'ct' ? bangCongTrinh(S, id, { ...tam, U, ngay: homNay() }) : loai === 'ts' ? bangMotNguoi(S, tim(S, id), tam) : loai === 'che' ? theChe(S, U, id) : loai === 'mon' ? theMon(S, U, id) : loai === 'sam' ? theSam(S, id) : loai === 'doi' ? theDoi(S, U) : loai === 'uong' ? theUong(S, id) : loai === 'noith' ? theNoi(S, tam.noi) : loai === 'thuth' ? theThuTH(S, +id, tam.hoi) : loai === 'ruongth' ? theRuongTH(S, U.kqTH) : loai === 'cong' ? theCong(S, +id) : loai === 'kqvt' ? theKQVT(S) : loai === 'sotay' ? theSoTay(S, +id) : loai === 'troi' ? theTroi(S) : loai === 'boc' ? theBoc(S, U.kqR) : loai === 'nt' ? theNT(S, +id, tam.hoi) : NOI_DUNG[loai]();
const xongNT = (k, i) => { if (k) { luu(); thanhTren(); AM.phat('ruong'); bao(k.bo != null ? loiBo(k.bo, Math.floor(Math.random() * 99)) : `Đã có thêm ${tenNT(i)}`); } veBang(true); };   // vừa mua hoặc đổi ngoại trang
const conDo = (loai, id) => loai === 'mon' ? !!timMon(S, id) : loai === 'sam' ? tim(S, id.split('/')[0])?.o === 'tran' : loai === 'uong' ? coVP(S, id) > 0 : loai === 'noith' ? moTH(S) && !S.th.di : loai === 'thuth' ? moTH(S) : loai === 'ruongth' ? !!U.kqTH : loai === 'boc' ? !!U.kqR : loai === 'cong' ? hienCong(S) : loai === 'kqvt' ? !!S.vt.kq : loai === 'sukien' ? !!(kMua(S) || kTuan(S)) : true;
let vm = null;   // tóm tắt lần vắng mặt vừa rồi
function xetVangMat() { sangMua(S); sangTuan(S); if (!S.lucLuu) return; const k = nhanVangMat(S, (Date.now() - S.lucLuu) / 1000, Date.now()); luu(); if (!k || !(k.vang || k.ha)) return; vm = k; if (k.giay >= 300) moBang('vangmat'); else bao('Khi bạn vắng mặt: +' + soGon(k.vang) + ' vàng'); }
let muc = 'tran', anhCT; // ảnh công trình cho các ô trong tab Xây dựng
function veO() {
  for (const c of $('noidung').querySelectorAll('canvas[data-hinh]')) {
    const r = HINH[c.dataset.hinh], k = Math.min(c.width / r[2], c.height / r[3], 1.6), g = c.getContext('2d');
    g.drawImage(anhCT, r[0], r[1], r[2], r[3], (c.width - r[2] * k) / 2, c.height - r[3] * k, r[2] * k, r[3] * k);
  }
  for (const c of $('noidung').querySelectorAll('canvas[data-nguoi]')) veNguoi(c, tim(S, c.dataset.nguoi), c.dataset.kieu);
  capNhatSong(S, $('noidung')); capNhatTB(S, U, $('noidung')); capNhatBC(S, $('noidung')); capNhatNg(S, $('noidung')); capNhatTH(S, $('noidung')); capNhatVT(S, $('noidung')); capNhatSK(S, $('noidung'));
}
function veBang(giuCuon) {
  const b = $('bang'), n = $('noidung'), y = n.scrollTop, [loai, id] = (mo || '').split(':');
  document.body.classList.toggle('cobang', !!mo); b.inert = !mo;
  for (const t of document.querySelectorAll('#duoi button')) t.setAttribute('aria-current', String(t.dataset.act === 'tab:' + (mo ? ({ ct: 'xaydung', noith: 'xaydung', thuth: 'xaydung', ruongth: 'xaydung', boc: 'xaydung', nt: lui[0] === 'kho' ? 'kho' : 'xaydung', cong: 'xaydung', kqvt: 'xaydung', sotay: 'xaydung', troi: 'thitran', ts: 'thosan', che: 'xaydung', sam: 'thosan', doi: 'kho', uong: lui[0] === 'kho' ? 'kho' : 'xaydung', mon: lui[0]?.startsWith('ts') || lui[0] === 'thosan' ? 'thosan' : lui[0] === 'kho' ? 'kho' : 'xaydung' }[loai] || loai) : 'thitran')));
  if (!mo) return;   // giữ nguyên cỡ và nội dung trong lúc thẻ mờ đi
  document.body.classList.toggle('thets', laThe(loai)); document.body.classList.toggle('thenguoi', loai === 'ts'); b.dataset.co = CO_THE[mo] || '';
  if (loai === 'ts' && !tim(S, id)) return moBang('thosan');
  if (!conDo(loai, id)) return loai === 'sukien' ? moBang(null) : LENH.ve();
  const { ten, html, duoi } = dungBang(loai, id), mon = loai === 'mon' && timMon(S, id); dauHtml = html;
  $('tenbang').textContent = ten; $('duoiten').innerHTML = duoi || ''; n.innerHTML = html; $('khoats').hidden = loai !== 'ts' && !(mon && !mon.h);
  if (!$('khoats').hidden) { const k = !!(mon ? mon.it : tim(S, id)).khoa; $('khoats').innerHTML = hinhO(k ? 'khoa' : 'mo'); $('khoats').setAttribute('aria-pressed', String(k)); $('khoats').setAttribute('aria-label', k ? 'Mở khóa' : 'Khóa lại'); }
  n.scrollTop = giuCuon ? y : 0; $('ve').hidden = loai !== 'ct' && !laThe(loai); veO();
}
let lucMo = 0;   // lớp nền tối bỏ qua cú bấm dính theo lúc vừa mở
function moBang(ten, bay) {
  if (ten !== mo && (ten || mo)) AM.phat(ten ? 'mo' : 'dong');
  if (ten !== mo) { tam = {}; U.hoi = false; } if (!THE_CON.includes((ten || '').split(':')[0])) lui = [];
  const doi = ten !== mo; mo = ten; if (doi) lucMo = performance.now(); const [loai, id] = (ten || '').split(':');
  bando.chon(loai === 'ct' ? id : null, bay); bando.theo(loai === 'ts' ? +id : !ten && L ? L.id : null, bay); veBang(!doi); veLenh();
}
function moThe(ten) { if (mo && !(mo.startsWith('sam') && ten.startsWith('sam'))) lui.push(mo); moBang(ten); }
function raDo(ids) { const k = TB.phanRa(S, ids); luu(); if (k.n) bao(`Phân rã ${k.n} món, nhận lại ${Object.values(k.nl).reduce((a, b) => a + b, 0)} nguyên liệu và đá`); }
// --- thanh lệnh: chỉ dựng lại khi mở nhóm hoặc sau một lệnh ---
let dauL = '';
function veLenh() {
  const e = $('lenh'), h = L && tim(S, L.id); if (L && (!h || h.o !== 'tran')) L = null;
  e.hidden = !L || !!mo; document.body.classList.toggle('colenh', !!L); if (!L) return;
  e.innerHTML = htmlLenh(S, h, L); dauL = dauNut(S, h, L); document.body.style.setProperty('--lenh', e.offsetHeight + 'px');
}
// --- người đang đứng chờ ở Shop, Học viện: mở đúng thẻ của việc đã gọi ---
let henXem = 0;
function moHen(h) { if (!h?.r?.hen) return; const k = h.r.hen; AM.phat('mo'); L = null; bando.theo(null); veLenh(); if (k === 'mua') moThe(`sam:${h.id}/wpn`); else if (k === 'hoc') LENH.hocvien(h.id); else { moBang('ts:' + h.id); LENH.thets('biphap'); } }
// đang mở thẻ có liên quan thì giờ chờ của người đó đứng lại; nút nhỏ ở mép màn ghi số người đang chờ
function songHen() {
  const [l, id] = (mo || '').split(':'), giu = h => l === 'sam' ? +id.split('/')[0] === h.id : l === 'mon' || mo === 'ct:eq' ? h.r.hen === 'mua' : mo === 'ct:aca' ? (trongTran(S).find(x => x.id === U.hid) || trongTran(S)[0]) === h : l === 'ts' && +id === h.id;
  for (const h of trongTran(S)) if (h.r?.st === 'hen') h.r.giu = giu(h) ? 1.5 : 0;
  const n = dsHen(S).length, e = $('nutcho'); if (cu.cho !== n) { cu.cho = n; e.hidden = !n; if (n) { $('socho').textContent = n; e.setAttribute('aria-label', `${n} thợ săn đang chờ ở Shop, Học viện. Bấm để bay tới`); } }
}
function moLenh(id) { const h = tim(S, id); L = { id: h.id, nhom: '', linh: cauLinh('chao'), dap: cauDap(h, 'vui'), hoi: false }; if (mo) moBang(null, true); else { bando.theo(h.id, true); veLenh(); } }
function dongLenh() { L = null; bando.theo(null); veLenh(); }
function songLenh() {   // mỗi 0,3 giây: người rời đi thì đóng, chữ trạng thái và nút đổi thì ghi lại
  if (!L || mo) return; const h = tim(S, L.id); if (!h || h.o !== 'tran') return dongLenh();
  const t = $('lenh').querySelector('[data-tt]'), tt = trangThai(h); if (t && t.textContent !== tt) t.textContent = tt;
  const d = dauNut(S, h, L); if (d !== dauL) { dauL = d; $('lenh').querySelector('.nutlenh').innerHTML = htmlNut(S, h, L); }
}
// --- ô boss dưới thanh trên: hiện khi xem Núi Lửa hoặc đang có trận; chỉ dựng lại khi đổi trạng thái, còn lại chỉ ghi chữ ---
let dauB = ''; const phut = t => `${Math.floor(Math.ceil(t) / 60)}:${String(Math.ceil(t) % 60).padStart(2, '0')}`;
function veBoss() {
  if (bando.canh === 'ng') {
    const e = $('boss'), K = S.r?.ng?.kq; if (!S.r?.ng?.luot) luiNg = false; const d = dauONguc(S, luiNg); if (d !== dauB) { dauB = d; e.hidden = false; e.innerHTML = oNguc(S, luiNg); } capNhatONguc(S, e);
    if (K && K.id !== ketXem && !S.r.ng.luot) { ketXem = K.id; if (!mo && !S.ng.tuVao) moBang('ngket'); } return;
  }
  const bc = bando.canh, W = CANH_BC.includes(bc) && boBC(S, bc);
  if (W) {
    const e = $('boss'), T = trangThaiBC(S, bc), k = bc + T.ten; if (dauB !== k) { dauB = k; e.hidden = false; e.innerHTML = `<div class="b-bc ${bc}"><span class="chu"><b>${tenBC(bc)}${bc === 'bi' ? ' · ' + T.ten : ''}</b><span class="mau"><i style="background:${T.mauSac}"></i></span><small></small></span><button data-act="${bc === 'dt' ? 'dietthe' : 'bicanh'}">Chi tiết</button></div>`; }
    const t = e.querySelector('small'), chu = `Còn ${phanMau(W)} máu · ${chuLuot(S, bc)}`; if (t.textContent !== chu) t.textContent = chu; e.querySelector('i').style.width = W.hp / W.mhp * 100 + '%'; return;
  }
  const vt = !S.r?.boss && (S.r?.vt || bando.canh === 'tran') ? dauOVT(S) : ''; if (vt) { const e = $('boss'); if (dauB !== vt) { dauB = vt; e.hidden = false; e.innerHTML = oVT(S); } capNhatOVT(S, e); return; }
  const e = $('boss'), b = S.r?.boss, xem = bando.canh === 'nui', ds = (b ? [b.k] : xem ? goiDuoc(S) : []).map(k => ({ k, chan: chanGoi(S, k), kieu: b ? b.st : choLai(S, k) > 0 ? 'nghi' : 'goi' })), d = ds.map(o => o.k + o.kieu + (o.kieu === 'goi' && !!o.chan)).join();
  if (d !== dauB) { dauB = d; e.hidden = !d; e.innerHTML = ds.map(({ k, chan, kieu }) => `<div class="b-${k}"><span class="chu"><b>${BO[k].ten}</b>${kieu === 'danh' ? '<span class="mau"><i></i></span>' : ''}<small></small></span>${kieu === 'goi' ? `<button data-act="goiboss:${k}" ${chan ? 'disabled' : ''}>Gọi boss</button>` : b ? '<button data-act="xemboss">Tới xem</button>' : ''}</div>`).join(''); }
  if (!d) return; const n = nguoiBoss(S).length, toi = dangDanh(S).length;
  ds.forEach(({ k, chan, kieu }, i) => {
    const o = e.children[i], t = o.querySelector('small'), chu = kieu === 'cho' ? `Ra sau ${phut(b.t)} · ${toi}/${n} người đã tới` : kieu === 'danh' ? `${soGon(Math.ceil(b.m.hp))} máu · còn ${phut(b.t)} · ${toi}/${n} người${b.de.length ? ` · ${b.de.length} đệ` : ''}` : kieu === 'nghi' ? `Quay lại sau ${phut(choLai(S, k))}` : chan || `${n} thợ săn đủ sức tham chiến`;
    if (t.textContent !== chu) t.textContent = chu; const m = o.querySelector('i'); if (m) m.style.width = Math.max(0, b.m.hp / b.m.mhp * 100) + '%';
  });
}
const xemBoss = () => { bando.theo(null); bando.bayToi({ x: BOSS.bai.x, y: BOSS.bai.y - 60 }, 'nui'); };
const vungChe = () => !mo ? { phai: 0, duoi: L ? $('lenh').offsetHeight + 8 : 0 } : { phai: 0, duoi: 0 };

function caiDat() { document.documentElement.dataset.chu = S.caiDat.chu; document.documentElement.classList.toggle('tinh', S.caiDat.giamHieuUng); $('sokhung').hidden = !S.caiDat.soKhung; AM.muc(S.caiDat.nhac, S.caiDat.tieng); }

// --- mọi nút đi qua đây, theo data-act ---
// Một lệnh đổi dòng cho món đang mặc: x là 'mã người/ô/thêm', viec trả về câu báo hoặc giá trị rỗng nếu chưa làm được
const doiMon = (x, viec) => { const [hid, o, v] = x.split('/'), h = tim(S, hid), it = h?.tb[o], cau = it && viec(h, it, v); if (cau) { luu(); thanhTren(); bao(cau); } veBang(true); };
const suaNg = viec => { viec(S.ng); luu(); if (mo) veBang(true); else veBoss(); };
const daGoi = k => { tam = { moi: k.moi }; luu(); thanhTren(); veBang(true); const [h] = k.moi; bao((k.moi.length === 1 ? h.ten + (h.o === 'tran' ? ' đang vào thị trấn' : ' đang đợi ở Phòng chờ') + '. ' : '') + `Nhận ${k.bp} điểm Bí Pháp`); };
const LENH = {
  tab: t => { if (t === 'thitran' && !mo) bando.sangCanh('tran'); moBang(t === 'thitran' || t === mo ? null : t); },
  canh: c => { L = null; if (mo) moBang(null); bando.theo(null); veLenh(); bando.sangCanh(c); veBoss(); },
  goiboss: k => { if (goiBoss(S, Math.random, k)) { luu(); veBoss(); xemBoss(); bao(`Đã gọi ${BO[k].ten}, mọi người bỏ việc đi chuẩn bị`); } }, xemboss: () => xemBoss(),
  bicanh: () => moBang('bicanh'), dietthe: () => moBang('dietthe'), tatbc: k => { const W = boBC(S, k); W.tat = !W.tat; luu(); veBang(true); },
  // Ngục Sâu
  nguc: () => moBang('nguc'), ngket: () => { ketXem = S.r?.ng?.kq?.id; moBang('ngket'); },
  ngbac: d => suaNg(N => { N.bac = Math.max(0, Math.min(NG.bacCao(S), Math.min(N.bac, NG.bacCao(S)) + +d)); N.tu = 0; }), ngtu: t => suaNg(N => { N.tu = +t; }), ngnhanh: i => suaNg(N => { N.nhanh = +i; }), ngdoi: i => suaNg(N => { N.chon = +i; }),
  ngnguoi: id => suaNg(N => { const ds = NG.doiDang(S).map(h => h.id); N.doi[N.chon] = ds.includes(+id) ? ds.filter(x => x !== +id) : [...ds, +id].slice(0, NGUC.doi); }), nggoiy: () => suaNg(N => { N.doi[N.chon] = NG.goiY(S); }),
  ngauto: () => suaNg(N => { N.auto = !N.auto; }), ngtuvao: () => suaNg(N => { N.tuVao = !N.tuVao; }), ngtiep: () => suaNg(() => NG.danhTiep(S)), nghoi: v => { luiNg = v === 'co'; suaNg(() => 0); }, nglui: () => { luiNg = false; suaNg(() => NG.rutLui(S)); },
  ngvao: () => { if (NG.vaoNguc(S)) { luu(); LENH.canh('ng'); } else veBang(true); }, ngthu: () => { if (NG.vaoNguc(S, Math.random, true)) { luu(); LENH.canh('ng'); } else veBang(true); },
  nghuy: () => { const it = NG.doiHuy(S); if (it) bao(`Nhận ${TB.tenMon(it)}: ${CHAT[it.q][0]}`); suaNg(() => 0); },
  dong: v => { if (v !== 'man' || performance.now() - lucMo > 400) moBang(null); },
  ve: () => moBang(THE_CON.includes(mo.split(':')[0]) ? lui.pop() || null : mo.startsWith('ts') ? 'thosan' : 'xaydung'),
  // trang bị
  che: id => { U.sl = 1; U.ra = []; moThe('che:' + id); }, mon: id => { const m = timMon(S, id); if (m) { delete m.it.moi; moThe('mon:' + id); } }, sam: id => moThe('sam:' + id),
  lr: k => { U.lr = k; veBang(); }, khutb: k => { U.khu = k; veBang(true); }, lockhu: k => { U.locKhu = k; veBang(true); }, nhomtb: k => { U.nhom = k; veBang(true); }, chhid: id => { U.hid = +id; U.o = null; U.khoaD = []; veBang(true); }, cho: o => { U.o = o; U.khoaD = []; veBang(true); }, sang: () => { U.sang = !U.sang; veBang(true); },
  toicuong: v => { const [hid, o] = v.split('/'); Object.assign(U, { lr: 'cuong', viec: 'cuong', hid: +hid, o, khoaD: [] }); moBang('ct:smith'); }, renner: v => { const nhom = v.split('/')[1]; Object.assign(U, { lr: 'che', nhom, khu: LOAI[U.khu][nhom] ? U.khu : 'nui' }); moBang('ct:smith'); },
  ren: id => { const k = TB.ren(S, ...id.split('/'), U.sl, Math.random, Math.min(U.bac, bacTG(S))); if (!k.length) return; U.sl = 1; U.ra = k.map(i => i.id); AM.phat('ren'); luu(); veBang(true); const it = k.reduce((a, b) => b.q > a.q ? b : a); bao(k.length === 1 ? `Rèn xong ${TB.tenMon(it)}: ${CHAT[it.q][0]}` : `Rèn xong ${k.length} món, tốt nhất là ${CHAT[it.q][0]}`); },
  mua: v => { const [hid, id] = v.split('/'), h = tim(S, hid), it = timMon(S, id)?.it; const t = h && it && muaTaiCho(S, h, it); if (t) { AM.phat('nhat'); luu(); thanhTren(); bao(t); } veBang(true); },
  gopmua: v => { const [hid, id] = v.split('/'), h = tim(S, hid), it = timMon(S, id)?.it; if (it && taiCho(h, 'mua') && !TB.chanMua(S, h, it) && TB.gopDu(S, h, TB.giaTB(it))) { thanhTren(); LENH.mua(v); } else veBang(true); },
  cuong: v => { const [hid, o] = v.split('/'), h = tim(S, hid), it = h?.tb[o], k = it && TB.cuongHoa(S, h, it, U.sang, chiSo); if (k) { AM.phat(k.duoc ? 'duoc' : 'truot'); if (!S.kho['sang.0']) U.sang = false; luu(); thanhTren(); noi(h, k.duoc ? 'chDuoc' : 'chTruot', Math.random); const cau = h.r?.noi ? ` ${h.ten}: “${h.r.noi.chu}”` : ''; bao((k.duoc ? `Thành công! ${TB.tenMon(it)}.` : k.sau < k.truoc ? `Trượt, tụt xuống +${k.sau}.` : 'Trượt, món giữ nguyên cấp.') + cau); } veBang(true); },
  gopcuong: v => { const [hid, o] = v.split('/'), h = tim(S, hid), it = h?.tb[o]; if (it && !TB.chanCH(S, h, it, U.sang) && TB.gopDu(S, h, TB.canCH(it, U.sang).vang)) LENH.cuong(v); else veBang(true); },
  // đổi dòng đồ từ bậc 6 bằng đá quý
  khoadong: i => { U.khoaD = U.khoaD.includes(+i) ? U.khoaD.filter(x => x !== +i) : [...U.khoaD, +i]; veBang(true); },
  doichat: x => doiMon(x, (h, it) => { const q = DD.doiChat(S, h, it, chiSo); return q == null ? null : it.dq != null ? `Ra ${CHAT[q][0]}, bạn muốn giữ hay lấy?` : 'Ra ' + CHAT[q][0]; }), chonchat: x => doiMon(x, (h, it, v) => DD.chonChat(h, it, v === 'moi', chiSo) && 'Món đang là ' + CHAT[it.q][0]),
  quaydong: x => doiMon(x, (h, it) => DD.quayDong(S, h, it, U.khoaD, chiSo) && 'Đã quay lại % các dòng'), doidong: x => doiMon(x, (h, it, i) => DD.doiDong(S, h, it, +i) && 'Có dòng mới, bạn muốn giữ hay lấy?'), chondong: x => doiMon(x, (h, it, v) => DD.chonDong(h, it, v === 'moi', chiSo) && (v === 'moi' ? 'Đã lấy dòng mới' : 'Đã giữ dòng cũ')),
  viecnang: k => { U.viec = k; U.them = false; U.khoaD = []; veBang(true); }, themnang: () => { U.them = !U.them; veBang(true); },
  nangdo: x => { const [hid, o, v] = x.split('/'), h = tim(S, hid), it = h?.tb[o], k = it && nangDo(S, h, it, v, U.them, chiSo); if (k) { AM.phat(k.duoc ? 'duoc' : 'truot'); luu(); thanhTren(); noi(h, k.duoc ? 'chDuoc' : 'chTruot', Math.random); bao(!k.duoc ? 'Trượt, món giữ nguyên.' : v === 'bac' ? `Thành công! Món đã lên bậc ${it.b}` : v === 'than' ? `Thành công! Đã đạt Thần ${LA_MA[it.th - 1]}` : v === 'pt' ? `Đã phát triển ${it.pt} lần` : `Tẩy ra dòng ${DONG_TA[it.tm || it.ta].ten}`); } veBang(true); },
  gopnangdo: x => { const [hid, o, v] = x.split('/'), h = tim(S, hid), it = h?.tb[o], k = it && xetNang(S, h, it, v, U.them); if (k && !k.chan && TB.gopDu(S, h, k.vang)) LENH.nangdo(x); else veBang(true); },
  chonta: x => { const [hid, o, m] = x.split('/'), h = tim(S, hid); if (h && chonTA(h, h.tb[o], m === 'moi', chiSo)) luu(); veBang(true); },
  thao: v => { const [hid, o] = v.split('/'), h = tim(S, hid); if (TB.thao(S, h, o, chiSo)) { luu(); LENH.ve(); bao('Đã tháo về Kho'); } },
  muasang: () => { if (TB.muaSang(S, homNay())) { luu(); thanhTren(); bao('Đã mua 1 Đá Ánh Sáng'); } veBang(true); },
  kho: k => { U.kho = k; U.chon = null; U.hoi = false; tam = {}; veBang(); }, loc: k => { U.loc = k; veBang(true); }, xep: () => { U.xep = U.xep === 'manh' ? 'moi' : 'manh'; veBang(true); },
  chonnhieu: () => { U.chon = U.chon ? null : new Set(); U.hoi = false; veBang(true); }, chonkem: () => { U.chon = new Set(TB.doKem(S)); U.hoi = false; veBang(true); if (!U.chon.size) bao('Không có món nào để chọn'); },
  tich: id => { const it = timMon(S, id)?.it; if (!it || !TB.raDuoc(S, it)) return bao('Món này đang khóa hoặc có người đang mua'); U.chon[U.chon.has(+id) ? 'delete' : 'add'](+id); U.hoi = false; veBang(true); },
  // đổi viên Cự Thú
  doict: k => { U.sl = 1; U.doi = { lay: 'nguyettinh', tu: k === 'nguyettinh' ? [...DOI_CT.loai] : [k] }; moThe('doi:' + k); },
  doilay: k => { const ds = nguonDoi(k), tu = U.doi.tu.filter(x => ds.includes(x)); U.doi = { lay: k, tu: tu.length ? tu : ds }; U.sl = 1; veBang(true); }, doitu: k => { const { tu } = U.doi; U.doi.tu = tu.includes(k) ? tu.filter(x => x !== k) : [...tu, k]; U.sl = 1; veBang(true); },
  doingay: () => { const n = U.sl, { lay, tu } = U.doi, t = doiVien(S, lay, tu, n); if (t) { U.sl = 1; luu(); bao(`Đổi ${Object.values(t).reduce((a, b) => a + b, 0)} viên, nhận ${n} ${VAT_PHAM[lay].ten}`); } veBang(true); },
  hoira: () => { U.hoi = !U.hoi; veBang(true); }, ra: id => { raDo([+id]); LENH.ve(); },
  rach: () => { if (!U.hoi) { U.hoi = true; return veBang(true); } raDo([...U.chon]); U.chon = null; U.hoi = false; veBang(true); },
  // Học viện
  // đi tới nơi rồi mới tương tác
  goitoi: v => { const [id, k] = v.split('/'), h = tim(S, id); if (!h) return; const loi = goiToi(S, h, k); bao(loi || `${h.ten} đang tới ${noiHen(k)}`); luu(); veBang(true); },
  hen: id => moHen(tim(S, id)),
  nguoicho: () => { const ds = dsHen(S), h = ds.find(h => h.id > (henXem || 0)) || ds[0]; if (!h) return; henXem = h.id; if (mo) moBang(null); if (L) { L = null; veLenh(); } bando.sangCanh('tran'); bando.theo(h.id, true); },
  hocvien: id => { U.hid = +id; moBang('ct:aca', true); }, tuhoc: () => { S.tuHoc = !S.tuHoc; luu(); veBang(true); },
  hoc: v => { const [hid, i] = v.split('/'), h = tim(S, hid); if (h && hocTaiCho(S, h, +i)) { tam = {}; luu(); thanhTren(); bao(`${h.ten} đang ${tenHoc(h, +i)}`); } veBang(true); },
  hoannghe3: id => { const h = tim(S, id); if (h && hoanNghe3(S, h)) { tam = {}; luu(); thanhTren(); bao(`${h.ten} đã bỏ nghề 3, Cổ Thư đã trả lại Kho`); } veBang(true); },
  hoin2: v => { tam = v ? { n2: v } : {}; veBang(true); }, hoannghe: id => { const h = tim(S, id); if (h && hoanNghe(S, h)) { tam = {}; luu(); thanhTren(); bao(`${h.ten} đã bỏ nghề 2 và nhận lại đủ Ấn Ký`); } veBang(true); },
  nut4: v => { U.n4 = (U.n4 ?? '0/0') === v ? '' : v; tam = {}; veBang(true); },
  hoannghe4: id => { const h = tim(S, id); if (h && hoanNghe4(S, h)) { tam = {}; U.n4 = null; luu(); thanhTren(); bao(`${h.ten} đã bỏ nghề 4 và nhận lại đủ Ấn Ký`); } veBang(true); },
  doinut4: v => { const [hid, r, c] = v.split('/').map(Number), h = tim(S, hid); if (h && doiNut(S, h, r, c)) { tam = {}; luu(); thanhTren(); bao(`${h.ten} đã đổi sang ${nutDong4(h, r)[c][0]}`); } veBang(true); },
  gophoc: v => { const [hid, i] = v.split('/'), h = tim(S, hid); if (h && taiCho(h, 'hoc') && !chanHoc(S, h, +i) && TB.gopDu(S, h, giaHoc(h, +i))) LENH.hoc(v); else veBang(true); },
  bac: b => { U.bac = +b; tam = {}; veBang(true); },
  // thế giới, thức tỉnh
  hoitg: v => { tam = { hoiTG: v === 'co' }; veBang(true); },
  motg: () => { tam = {}; if (moTG(S)) { U.bac = bacTG(S); luu(); bao('Đã mở thế giới ' + S.tg); } veBang(true); },
  gopviec: id => { const h = tim(S, id), v = h && viecTG(S, h); if (v && TB.gopDu(S, h, v.gia)) { diViec(S, h); luu(); thanhTren(); bao(`${h.ten} đã đủ vàng, đang tới ${CONG_TRINH[v.o].ten}`); } veBang(true); },
  ct: id => { U.hall = 'ttc'; U.lib = 'cs'; moBang('ct:' + id, true); },
  // thợ săn
  muc: k => { muc = k; veBang(); },
  ts: id => moBang('ts:' + id, tim(S, id)?.o === 'tran'),
  trieuhoi: n => { const k = trieuHoi(S, +n); if (k.loi) return bao(k.loi); daGoi(k); },
  // Cửa hàng đá quý
  quay: k => { U.quay = k; veBang(); }, quayruong: () => { U.quay = 'ruong'; moBang('ct:eq'); veBang(); },
  boc: v => { const [k, n, free] = v.split('/'), ds = moRuongS(S, k, +n, !!free); if (!ds) return veBang(true); U.kqR = { k, ds, i: Math.floor(Math.random() * 99) }; AM.phat('ruong'); luu(); thanhTren(); if (mo === 'boc') veBang(); else moThe('boc'); }, hienhet: () => $('noidung').querySelector('.bocra').classList.add('het'),
  cuahang: () => { if (mo === 'ct:eq' && U.quay === 'da') return moBang(null); U.quay = 'da'; moBang('ct:eq'); veBang(); },
  muada: v => { const [id, n] = v.split('/'); if (muaDa(S, id, +n)) { luu(); thanhTren(); bao(`Đã mua ${n} ${tenQua(id)}`); } veBang(true); },
  dung: k => { if (!SACH[k]) return moThe('uong:' + k); const q = docSach(S, k); if (q.loi) return bao(q.loi); U.hall = 'ttc'; moBang('ct:hall'); daGoi(q); },
  uong: v => { const [k, id] = v.split('/'), h = tim(S, id), cu = h && TINH_CACH[h.tc][0], t = doiTC(S, h, k); if (t) { luu(); bao(`${h.ten}: ${cu} → ${t[0]} (${t[3]})`); } veBang(true); },
  thets: k => { tam = { the: k }; veBang(true); }, othu: o => { tam = { the: 'thucung', oThu: +o }; veBang(true); },
  odo: k => bao(O_DO[k] + ' chưa có.'),
  khoa: () => { if (mo.startsWith('mon:')) { const { it } = timMon(S, mo.split(':')[1]); if (TB.nguoiMua(S, it)) return bao('Món này đã có người mua'); if (it.khoa) delete it.khoa; else it.khoa = true; luu(); veBang(true); return bao(it.khoa ? 'Đã khóa: không bán, không phân rã' : 'Đã mở khóa'); }
    const h = tim(S, mo.split(':')[1]); h.khoa = !h.khoa; tam = { the: tam.the }; luu(); veBang(true); bao(h.khoa ? h.ten + ' đã khóa, không thể cho rời thị trấn' : 'Đã mở khóa cho ' + h.ten); },
  nl: id => { tam = { nl: id }; veBang(true); },
  nau: x => { const [id, b, me] = x.split('/'); if (nau(S, id, +b, +me)) { luu(); veBang(true); } },
  tunau: id => { S.bep[id].tu = !S.bep[id].tu; luu(); veBang(true); },
  // Bảng tin làng, Danh vọng
  nhanyc: i => { const t = nhanYC(S, +i); if (t) { AM.phat('xu'); tam.camOn = t.camOn ? t : null; luu(); thanhTren(); bao(`${t.ten} cảm ơn bạn: +${t.dv} Danh vọng, +${soGon(t.da)} đá quý, +${soGon(t.vang)} vàng`); } veBang(!t?.camOn); },
  doiyc: i => { if (doiYC(S, +i)) luu(); veBang(true); }, nangcay: k => { if (nangDV(S, k)) luu(); veBang(true); },
  // sự kiện theo mùa
  sukien: () => moBang(mo === 'sukien' ? null : 'sukien'), ngansk: k => { tam = { ...tam, nganSK: k }; veBang(); },
  mohop: () => { const k = kMua(S), q = moHop(S); if (q) { AM.phat('ruong'); tam = { hop: q }; luu(); thanhTren(); bao(`+${q.n} ${tenVP(MUA[k].vp + '.0')}${q.da ? `, ${q.da} đá quý lì xì` : ''}${q.mu ? ` và 1 ${MUA[k].mu}` : ''}`); if (q.da) { moBang(null); bando.theo(null); return bando.bayToi({ x: 1400, y: 910 }, 'tran'); } } veBang(true); },   // mùng 1 tới mùng 3: đóng bảng, về quảng trường nghe chúc Tết
  muask: i => { const k = kMua(S), q = muaQuay(S, +i); if (q) { luu(); thanhTren(); bao(`Đã đổi được ${q.id === 'mu' ? MUA[k].mu + ', đội ở thẻ thợ săn' : q.id === 'thu' ? tenThu({ l: MUA[k].thu, b: 1 }) + ', giao ở thẻ thợ săn' : `${q.sl} ${tenVP(q.id)}`}`); } veBang(true); },
  mudoi: v => { const [id, k] = v.split('/'), h = tim(S, id); if (doiMu(S, h, k)) { luu(); bao(`${h.ten} đã đội ${MUA[k].mu}`); } veBang(true); }, mucat: id => { if (catMu(S, tim(S, id))) luu(); veBang(true); },
  // nhiệm vụ ngày
  nhiemvu: () => moBang(mo === 'nhiemvu' ? null : 'nhiemvu'), doinv: i => { if (doiNV(S, +i)) luu(); veBang(true); },
  nhannv: i => { const da = nhanNV(S, i == null ? null : +i); if (da) { AM.phat('xu'); tam.linhNV = LOI_NV.xong[Math.floor(Math.random() * LOI_NV.xong.length)]; luu(); thanhTren(); bao(`+${da} đá quý`); } veBang(true); },
  moruong: () => { const q = moRuong(S); if (q) { AM.phat('ruong'); tam.linhNV = LOI_NV.ruong[Math.floor(Math.random() * LOI_NV.ruong.length)]; luu(); thanhTren(); bao('Mở Rương ngày: ' + chuQuaNV(q)); } veBang(); },
  ngannv: k => { tam = { ngan: k }; veBang(); },
  nhandd: () => { const q = nhanDD(S); if (q) { AM.phat('ruong'); tam.linhNV = q.ngay === DDANH.qua.length ? loiLon(S.dd.tong) : ''; luu(); thanhTren(); bao(`Quà điểm danh ngày ${q.ngay}: ${chuQuaDD(q.qua)}`); } veBang(true); },
  nhanmoc: () => { const m = nhanMoc(S); if (m) { AM.phat('xu'); tam.linhNV = loiLon(S.dd.tong + 1, m[0]); luu(); thanhTren(); bao(`Mốc ${m[0]} ngày điểm danh: +${m[1]} đá quý`); } veBang(true); },
  nhantt: k => { const q = k ? nhanTT(S, k) : nhanHetTT(S), ds = LOI_TT[q?.het ? 'het' : 'nhan']; if (q) { AM.phat('xu'); tam.linhNV = ds[Math.floor(Math.random() * ds.length)]; luu(); thanhTren(); bao(k ? `${q.het ? 'Xong hết ' : ''}${THANH_TUU[k].ten}: +${q.da} đá quý` : `Nhận ${q.n} mốc thành tựu: +${soGon(q.da)} đá quý`); } veBang(true); },
  toinv: k => {
    if (k === 'en' || k === 'cr') { U.lr = k === 'en' ? 'cuong' : 'che'; U.viec = 'cuong'; return moBang('ct:smith'); } if (k === 'dg') return moBang('nguc'); if (k === 'ct') return moBang('xaydung');
    if (k === 'boss') { LENH.canh('nui'); return xemBoss(); } U.hall = k === 'th' ? 'th' : 'ttc'; const ct = { sum: 'hall', th: 'hall', sk: 'aca', bt: 'board' }[k]; if (ct) return moBang('ct:' + ct, true); LENH.canh(trongTran(S).map(khuCua)[0] || 'rung');
  },
  // Thám hiểm
  // Quỷ Vây Thành
  phongthu: () => { U.hall = 'pt'; moBang('ct:hall'); }, cong: i => moThe('cong:' + i), kqvt: () => moThe('kqvt'),
  xemcong: i => { L = null; if (mo) moBang(null); bando.theo(null); veLenh(); if (i == null) bando.sangCanh('tran'); else bando.bayToi({ x: CONG_VT[i].x, y: CONG_VT[i].y - 20 }, 'tran'); },
  nangcong: i => { if (nangCong(S, +i)) { luu(); thanhTren(); bao(`${CONG_VT[i].ten} đã lên cấp ${S.vt.cap[i]}${S.r?.vt ? ', có tác dụng từ đêm sau' : ''}`); } veBang(true); }, nhanvt: () => { const k = nhanKQ(S); if (k) { AM.phat('xu'); luu(); thanhTren(); bao(k.da || k.vang ? 'Nhận ' + [k.da && k.da + ' đá quý', k.vang && soGon(k.vang) + ' vàng'].filter(Boolean).join(' và ') : 'Đã nhận'); } LENH.ve(); },
  nganlib: k => { U.lib = k; tam = {}; veBang(); }, sotay: i => moThe('sotay:' + i), troi: () => { lui = []; moBang('troi'); },
  nhansk: i => { const da = nhanSK(S, i == null ? undefined : +i); if (!da) return; AM.phat('xu'); luu(); veBang(true); bao(`Sổ tay: nhận ${da} đá quý`); },
  nganhall: k => { U.hall = k; tam = {}; veBang(); }, noith: () => moThe('noith'), thuth: i => moThe('thuth:' + i), chonnoi: i => { tam = { noi: +i }; veBang(true); }, xath: () => { S.th.xa = !S.th.xa; veBang(true); },
  dith: i => { if (diTH(S, +i, S.th.xa)) { luu(); LENH.ve(); bao(`Linh: “${loiDi()}”`); } else veBang(true); }, ditiepth: () => { const k = U.kqTH; if (diTH(S, k.noi, k.xa)) { luu(); LENH.ve(); bao(`Linh: “${loiDi()}”`); } else veBang(true); },
  goith: v => { if (v === 'co' && goiVe(S)) { luu(); bao('Cả nhóm đã quay về, chuyến này không có thưởng'); } tam = { goiTH: v === 'hoi' }; veBang(true); }, moth: () => { const k = moRuongTH(S); if (!k) return veBang(true); AM.phat('ruong'); U.kqTH = k; luu(); thanhTren(); moThe('ruongth'); },
  diemth: v => { const [i, k] = v.split('/'); if (chiaDiem(S, +i, k)) luu(); veBang(true); }, datlaith: v => { const [i, t] = v.split('/'); tam = { hoi: t === 'hoi' }; const n = t === 'co' && datLaiTH(S, +i); if (n) { luu(); thanhTren(); bao(`${CON_TH[i].ten} lấy lại ${n} điểm kỹ năng`); } veBang(true); },
  xpth: i => { const k = nangXP(S, +i); if (k) { luu(); thanhTren(); bao(k.len ? `${CON_TH[i].ten} lên cấp ${S.th.con[i].cap}. Linh: “${loiLen(+i)}”` : `${CON_TH[i].ten} +${k.xp} EXP`); } veBang(true); },
  // thú cưng
  thugiao: v => { const [id, l, b, o = 0] = v.split('/'), h = tim(S, id); if (giaoThu(S, h, l, +b, Math.random, +o)) { luu(); bao(`${tenThu({ l, b: +b })} từ nay đi cùng ${h.ten}`); } veBang(true); }, thucat: v => { const [id, o = 0] = v.split('/'); if (catThu(S, tim(S, id), +o)) luu(); veBang(true); },
  ghephet: () => { const ds = ghepHet(S); if (ds.length) { luu(); bao('Ghép được ' + (ds.length > 4 ? ds.reduce((a, x) => a + x.n, 0) + ' con mới' : ds.map(x => `${x.n} ${tenThu(x)}`).join(', '))); } veBang(true); }, thughep: v => { const [l, b] = v.split('/'), t = ghepThu(S, l, +b); if (t) { luu(); bao(`Ghép được ${tenThu(t)}`); } veBang(true); }, khothu: () => { U.kho = 'thu'; moBang('kho'); }, xemthu: id => { moThe('ts:' + id); tam = { the: 'thucung' }; veBang(); },
  // ngoại trang
  nt: i => moThe('nt:' + i), khont: () => { U.kho = 'nt'; moBang('kho'); veBang(); }, ont: o => { tam = { the: 'ngoaitrang', oNT: o }; veBang(true); },
  ntmac: v => { const [id, i] = v.split('/'), h = tim(S, id); if (macNT(S, h, +i)) { luu(); bao(`${h.ten} đã mặc ${tenNT(+i)}`); } veBang(true); }, ntcoi: v => { const [id, o] = v.split('/'); if (coiNT(S, tim(S, id), o)) luu(); veBang(true); }, ntan: v => { const [id, o] = v.split('/'); if (anNT(tim(S, id), o)) luu(); veBang(true); },
  ntra: v => { const [i, t] = v.split('/'), n = t === 'co' && raNT(S, +i); if (n) { luu(); bao(`Được ${n} Vải Lụa`); } tam = { hoi: t === 'hoi' }; veBang(true); }, ntdu: t => { const n = t === 'co' && raDu(S); if (n) { luu(); bao(`Được ${n} Vải Lụa`); } U.hoiDu = t === 'hoi'; veBang(true); },
  ntdoi: i => xongNT(doiNT(S, +i), +i), ntmua: j => { const k = muaNT(S, +j); xongNT(k, k?.i); },
  // bốn công trình mới, Tiệm thuốc
  nangcs: v => { const [id, i, n] = v.split('/'); if (nangCS(S, id, +i, +n)) { luu(); thanhTren(); } veBang(true); }, nangth: n => { if (nangThuoc(S, +n)) { luu(); thanhTren(); } veBang(true); },
  bacth: b => { U.bacT = +b; veBang(true); }, pha: v => { const [k, b, me] = v.split('/'); if (pha(S, k, +b, +me)) luu(); veBang(true); }, tupha: () => { S.thuoc.tu = !S.thuoc.tu; luu(); veBang(true); }, muath: k => { S.thuoc.bat[k] = !S.thuoc.bat[k]; luu(); veBang(true); },
  nang: id => { if (nang(S, id)) { AM.phat('duoc'); luu(); thanhTren(); veBang(true); bao(`${CONG_TRINH[id].ten} đã lên cấp ${S.ct[id]}`); } },
  xem: id => moLenh(id),
  // thanh lệnh
  lenh: v => {
    const h = tim(S, L?.id); if (!h) return dongLenh(); const [t, p] = v.split('/');
    if (t === 'nhom') { L.nhom = p; L.hoi = false; L.linh = cauLinh(p || 'chao'); L.dap = cauDap(h, 'vui'); return veLenh(); }
    const k = lamLenh(S, h, v); L.linh = k.linh; L.dap = cauDap(h, k.ok ? 'nhan' : 'tiec'); L.hoi = !!k.hoi; luu(); thanhTren();
    if (k.mo === 'the') { moBang('ts:' + h.id, true); if (k.muc) LENH.thets(k.muc); return; }
    if (k.mo === 'sam') return LENH.sam(h.id + '/wpn');
    if (k.mo === 'nguc') return moBang('nguc');
    if (k.mo === 'hoc') return LENH.hocvien(h.id);
    if (k.mo === 'ren') { Object.assign(U, Object.keys(h.tb).length ? { lr: 'cuong', hid: h.id, o: null } : { lr: 'che' }); return moBang('ct:smith'); }
    if (k.mo === 'dong') { bao(k.linh); return dongLenh(); }
    veLenh();
  },
  lenhthe: () => L && moBang('ts:' + L.id, true),
  lenhdong: () => dongLenh(),
  goi: v => { const [id, k] = v.split('/'), t = goi(S, tim(S, id), k); if (t) bao(t); },
  bp: v => { const [id, k, n] = v.split('/'), h = tim(S, id), m = h && bpTaiCho(S, h, k, +n); tam = { the: 'biphap' }; if (m) { luu(); bao(`${h.ten} đang học ${m} cấp Bí Pháp`); } veBang(true); },
  datlaibp: v => { const [id, t] = v.split('/'), h = tim(S, id); tam = { the: 'biphap', ...(t === 'hoi' ? { hoi: 'bp' } : {}) }; const n = t === 'co' && h && datLaiBP(S, h); if (n) { luu(); bao(`Đã lấy lại ${n} điểm Bí Pháp`); } veBang(true); },
  diem: v => { const [id, i] = v.split('/'), h = tim(S, id); if (congDiem(S, h, +i)) { luu(); veBang(true); bao(`${h.ten} +1 điểm ${O_DIEM[i][0]}`); } },
  vephong: id => { const h = tim(S, id); if (vePhong(S, h)) { luu(); veBang(true); } else bao(theoVT(S, h) ? `${h.ten} phải giữ cổng tới sáng` : 'Phòng chờ đã đầy'); },
  vaotran: id => { const h = tim(S, id); if (vaoTran(S, h)) { luu(); veBang(true); bao(h.ten + ' đã vào thị trấn'); } },
  chodi: v => { const [id, t] = v.split('/'), h = tim(S, id); if (t === 'co' && theoVT(S, h)) bao(`${h.ten} phải giữ cổng tới sáng`); else if (t === 'co' && choDi(S, h)) { luu(); moBang('thosan'); bao(h.ten + ' đã rời thị trấn' + (nhanTinhThe(h) ? ', nhận 1 Tinh thể cộng điểm' : '')); } else { tam = { the: 'quanly', hoi: t === 'hoi' }; veBang(true); } },
  chu: i => { S.caiDat.chu = +i; caiDat(); luu(); veBang(true); },
  nhac: i => { S.caiDat.nhac = +i; caiDat(); luu(); veBang(true); }, tieng: i => { S.caiDat.tieng = +i; caiDat(); luu(); veBang(true); },
  sokhung: () => { S.caiDat.soKhung = !S.caiDat.soKhung; caiDat(); luu(); veBang(true); },
  hieuung: () => { S.caiDat.giamHieuUng = !S.caiDat.giamHieuUng; caiDat(); luu(); veBang(true); },
  nhanqua: () => {
    const nhap = $('maqua').value;
    try { tam = { qua: nhanQua(S, nhap) }; luu(); thanhTren(); veBang(true); bao('Đã nhận quà'); }
    catch (e) { tam = { loiQua: nhap.trim() ? e.message : 'Hãy dán mã quà vào ô trên trước' }; veBang(true); $('maqua').value = nhap; }
  },
  offline: () => bamOF(),
  saoluu: () => { tam = { ma: taoMa(S) }; veBang(true); },
  chepma: async () => { try { await navigator.clipboard.writeText(tam.ma); bao('Đã chép mã sao lưu'); } catch { $('ma').focus(); $('ma').select(); bao('Mã đã được chọn. Bấm giữ rồi chọn Sao chép.'); } },
  khoiphuc: () => {
    const nhap = $('nhapma').value;
    try { S = docMa(nhap); tam = {}; caiDat(); luu(); veBang(true); bao('Đã khôi phục tiến trình'); }
    catch (e) { tam = { loi: nhap.trim() ? e.message : 'Hãy dán mã vào ô trên trước' }; veBang(true); $('nhapma').value = nhap; }
  },
  xoa: t => { if (t === 'co') { S = banMoi(); tam = {}; caiDat(); luu(); moBang(null); bao('Đã bắt đầu lại từ đầu'); } else { tam = { hoiXoa: !t }; veBang(true); } },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) return; const [l, v] = b.dataset.act.split(':'), so = AM.so; LENH[l]?.(v); if (AM.so === so) AM.phat('bam'); });   // nút nào chưa có tiếng riêng thì kêu tiếng bấm
document.addEventListener('input', e => { if (e.target.id === 'soluong') { U.sl = +e.target.value; capNhatTB(S, U, $('noidung')); } });
document.addEventListener('offline', e => bao(e.detail));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && mo) moBang(null); });

// --- chạy ---
async function chay() {
  S = nap(); U.bac = bacTG(S); AM.bat(); caiDat();
  for (const e of document.querySelectorAll('[data-ic]')) e.innerHTML = icon(e.dataset.ic);
  const nutBC = () => { for (const [id, tu] of [['nutbi', TG_BC], ['nutdt', TG_DT]]) if ($(id).hidden !== S.tg < tu) $(id).hidden = S.tg < tu; }; thanhTren(); nutBC();
  anhCT = new Image(); anhCT.src = 'art/congtrinh.webp';
  bando = await taoBanDo($('bando'), { layS: () => S, vungChe, doiCanh: c => { for (const b of document.querySelectorAll('#canh button')) b.setAttribute('aria-pressed', String(b.dataset.act === 'canh:' + c)); }, bamNguoi: id => { const h = tim(S, id); if (h?.r?.st === 'hen' && !h.r.xong) moHen(h); else moLenh(id); }, bamCay: () => { L = null; veLenh(); moBang('sukien'); }, bamCon: i => { lui = []; moBang('thuth:' + i); }, bamCong: i => { lui = []; moBang('cong:' + i); }, bamCongTrinh: id => id ? (U.hall = choMo(S) ? 'th' : S.vt.kq ? 'pt' : 'ttc', U.lib = coQuaSK(S) ? 'sk' : 'cs', moBang('ct:' + id, true)) : mo ? moBang(null) : L && dongLenh() });
  await Promise.all([anhCT.decode(), document.fonts.load('700 14px Nunito', 'Tòa thị chính')]);
  veBang(); document.body.classList.add('xong'); xetVangMat();
  let truoc = performance.now(), boVe = false, dem = 0, song = 0, dau = '', xetN = 1, kqVT = S.vt.kq;
  // danh sách chỉ vẽ lại khi có người đến, đi hoặc đổi chỗ
  const dauVan = () => S.thoSan.map(h => h.id + h.o + h.cap + '*' + h.sao + '/' + h.kn + (h.n2 ? 'n' + h.n2.i + h.n2.cap : '') + (h.n3 ? 'b' + h.n3.i + h.n3.cap : '') + (h.n4 ? JSON.stringify(h.n4) : '') + (h.bp || h.bpCho ? JSON.stringify([h.bp, h.bpCho]) : '') + (h.dh || '') + (h.r?.hen ? h.r.hen + h.r.st : '') + (h.viec ? 'w' : duViec(S, h) ? 'd' : '') + (h.veCho ? 'v' : '') + Object.values(h.tb).map(i => i.id + '+' + i.en)).join() + S.kho['biphap.0'];
  let khN = 0, khT = performance.now();   // ô số khung hình: đếm số khung của máy (kể cả khung không vẽ bản đồ vì đang mở thẻ), ghi lại mỗi giây
  const vong = nay => {
    const dt = Math.min(1, (nay - truoc) / 1000); truoc = nay;
    S.gio = (S.gio + dt) % NGAY; dem += dt;
    if (dem >= 10) { dem = 0; luu(); }
    const den = buocTran(S, dt); if (den) { luu(); bao(den.ten + (den.o === 'tran' ? ' vừa tìm đến thị trấn' : ' vừa đến và đang đợi ở Phòng chờ') + `. Nhận ${BP.trieuHoi[bacCua(den)]} điểm Bí Pháp`); }
    for (const t of S.r?.tin.splice(0) || []) { bao(t); if (/nhặt được|^hạ được|^đã hạ gục/i.test(t)) AM.phat('nhat'); } if (S.vt.kq !== kqVT) { kqVT = S.vt.kq; if (kqVT) { luu(); if (!mo && !L) moBang('kqvt'); } }   // trời sáng sau đêm trăng máu: đang rảnh thì mở thẻ kết quả
    if ((xetN += dt) >= 1) { xetN = 0; if (sangNgay(S)) { luu(); if (mo === 'nhiemvu') { tam = {}; veBang(true); } } if (xetTT(S)) luu(); if (sangMua(S) | sangTuan(S) /* phải gọi cả hai */) { luu(); if (mo === 'sukien') { tam = {}; veBang(true); } } } if (S.r?.nv?.length && nay - lucBao > 2600) bao(S.r.nv.shift());
    if ((song += dt) >= .3) songHen(); if (song >= .3 && !mo) { song = 0; songLenh(); veBoss(); }
    if (song >= .3 && mo) { song = 0; if (mo === 'troi' || mo === 'ct:library' && U.lib === 'sk' || mo.startsWith('sotay:')) { const d = mo === 'troi' ? dauTroi(S) : dauSK(S); if (d !== dauS) { if (dauS !== null && dauS.split(',').length === d.split(',').length) veBang(true); dauS = d; } } else dauS = null; if (mo === 'nhiemvu') { if (dauNV(S) !== dauN) veBang(true); else capNhatNV(S, $('noidung')); } if (mo === 'sukien' && dauSuKien(S) !== dauM) veBang(true); const d = dauVan(); if (d !== dau) { dau = d; if (mo === 'thosan' || mo === 'ct:hall' || mo.startsWith('ts:')) veBang(true); } else { capNhatSong(S, $('noidung')); capNhatTB(S, U, $('noidung')); capNhatBC(S, $('noidung')); capNhatNg(S, $('noidung')); capNhatTH(S, $('noidung')); capNhatVT(S, $('noidung')); capNhatSK(S, $('noidung')); } const [l, id] = (mo || '').split(':'); if (mo === 'kho' || mo === 'ct:smith' || mo === 'ct:eq' || mo === 'ct:tree' || mo === 'ct:train' || mo === 'ct:aca' || mo === 'bicanh' || mo === 'dietthe' || mo === 'nguc' || l === 'ct' && (BEP[id] || id === 'hall' && U.hall !== 'ttc' || id === 'shop' || id === 'board' || DS_4CT.includes(id)) || THE_CON.includes(l)) if (!conDo(l, id) || dungBang(l, id).html !== dauHtml) veBang(true); }
    thanhTren(); nutBC(); boVe = !!mo && !boVe; if (!boVe) bando.ve(nay / 1000); khN++; if (nay - khT >= 1000) { if (S.caiDat.soKhung) $('sokhung').textContent = `${Math.round(khN * 1000 / (nay - khT))} hình/giây · nét ${soLe(bando.net)}`; khN = 0; khT = nay; } /* có thẻ che thì bản đồ phía sau vẽ cách một khung hình */ requestAnimationFrame(vong);
  };
  requestAnimationFrame(vong);
  addEventListener('pagehide', luu); document.addEventListener('visibilitychange', () => { if (document.hidden) luu(); else xetVangMat(); });
  // cho test màn hình
  window.TSAQ = { goiToi: (h, k) => goiToi(S, h, k), get S() { return S; }, raMan: bando.raMan, get canh() { return bando.canh; }, get anhSang() { return bando.anhSang; }, get am() { return AM.tin; }, xetVangMat, sinh: (loai, hang, mua) => sinhQuai(S, Math.random, { loai, hang, mua }), sangMua: nay => sangMua(S, nay), vayThanh: () => batDau(S), tua: giay => { for (let t = 0; t < giay; t += .1) buocTran(S, .1); } };
}
chay().catch(e => { console.error(e); $('tai').innerHTML = '<p>Game chưa tải được. Kiểm tra mạng rồi mở lại trang.</p>'; });
