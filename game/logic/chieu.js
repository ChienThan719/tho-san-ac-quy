// Tung chiêu khi đánh quái và boss. Không đụng giao diện.
// h.r.cd: giây hồi còn lại của kỹ năng 1, 2 và kỹ năng nghề 2. h.r.hl: giây hiệu lực còn lại. h.r.keo: chiêu nhiều đợt đang chạy. h.r.an: Thánh Ân. h.r.cd[3], h.r.keo3: của nghề 3. h.r.n3: giây hiệu lực còn lại của Lốc Xoáy Thép, Phán Quyết Bóng Tối; h.r.n3t: giây tới nhịp kế. h.r.lenh, kg, xt: { t, he } thêm ATK, bớt sát thương nhận. h.r.ca: đang chờ Khúc Ca, h.r.linh: linh thú vừa đánh. h.r.choN2: giây chờ giữa hai lần nội tại nghề 2. h.r.nghiC: nghỉ giữa hai chiêu. Đều không lưu.
// Nghề 4: h.r.cd[4], h.r.keo4; h.r.phuc giây còn lại của Tiễn Phục Thù; h.r.an4, cau { n, t } số Ấn, số quả cầu mana; h.r.ngon { t, n } ngọn lửa băng; h.r.hap { t, he, giam } Hấp Chú; nhận từ đồng đội: h.r.trieu, kien, thanh, song { t, he } (sát thương chí mạng, bớt sát thương nhận, ATK, hồi HP).
import { HOC, N2, N3, SK4, PHONG_THU, MAU_CHIEU } from '../data/kynang.js';
import { KY_NANG, NGHE2, NGHE3, NGHE4 } from '../data/thosan.js';
import { HIEU_LUC } from '../data/trangbi.js';
import { kn } from './kynang.js';
import { noi, chiSo, vungDon } from './thosan.js';
import { bay, taiKhu, quanh, matMau, nhanMT, defCon, neDon, satThuong, chieu, haGuc, lamChoang, lamHoang, datMuc, datKhien, cdMT } from './san.js';

const chung = c => (1 + (c.db.stThem || 0)) * (1 + (c.db.than || 0)) * (1 + (c.db.congLy || 0)) * (1 + c.skd);   // như đòn thường, thêm sát thương kỹ năng
// xuyen: bỏ qua DEF và né tránh
const motDon = (h, m, c, he, R, xuyen) => { if (!xuyen && neDon(m)) return 0; const cm = R() * 100 < c.crit; return satThuong(c.atk * he, xuyen ? 0 : defCon(m, c)) * (cm ? 1 + cdMT(m, c) : m.giam || 1) * nhanMT(h, m, c) * chung(c); };
const manhThem = (c, k) => k ? { ...c, skd: (1 + c.skd) * (1 + k) - 1 } : c;   // thêm sát thương cho riêng một kỹ năng
// Mỗi số trong he là một đòn theo ATK, chí mạng riêng; hiện một số tổng.
const gay = (S, h, m, c, he, mau, R) => matMau(S, h, m, c, he.reduce((a, x) => a + motDon(h, m, c, x, R), 0), '', mau, true);
const DANH = {
  // hết máu con này thì các phát còn lại bắn con gần đó
  arc(S, h, m, c, x, mau, R) {
    const P = c.n4.p; if (P.gomPhat) x = { ...x, soPhat: P.gomPhat, atkMoiPhat: x.atkMoiPhat * x.soPhat / P.gomPhat };   // Ba Mũi Tên: tổng giữ nguyên, dồn vào 3 phát
    const g = new Map(), gan = quanh(S, m.khu, m); let q = m;
    for (let i = 0; i < x.soPhat && q; i++) { const xuyen = c.xuyen3 > 0 && R() < c.xuyen3; g.set(q, (g.get(q) || 0) + motDon(h, q, c, x.atkMoiPhat * (xuyen ? 1 + (P.atkXuyen || 0) * c.atkGoc / c.atk : 1), R, xuyen)); if (g.get(q) >= q.hp) q = gan.find(o => (g.get(o) || 0) < o.hp); }
    for (const [o, d] of g) matMau(S, h, o, c, d, '', mau, true); return [...g.keys()];
  },
  mag(S, h, m, c, x, mau, R) { const he = Array(x.soLan + (c.db.loiLuot || 0)).fill(x.atkMoiLan * (1 + (c.db.loiST || 0))), ds = c.n4.p.motMuc ? [m] : quanh(S, m.khu, m); for (const q of ds) gay(S, h, q, c, he, mau, R); return ds; },
  kni(S, h, m, c, x, mau, R) { const he = [1, c.db.anhSang ? HIEU_LUC.anhSang : 0, c.n2.anhSangThanDonThem || 0].filter(Boolean).map(k => x.atk * k * (c.n2.haiDon || 1)), ds = quanh(S, m.khu, m); for (const q of ds) gay(S, h, q, c, he, mau, R); return ds; },
  ass(S, h, m, c, x, mau) { const ds = quanh(S, m.khu, m); for (const q of ds) chieu(S, h, q, c, x.dps * (1 + c.skd) * (1 + (c.n2.chemVongCungDonThem || 0)) * (c.n2.haiDon || 1), mau); return ds; },
};
// --- nghề 2 ---
// Hình của từng kỹ năng, vẽ ở veChieu (ui/bando.js); rỗng là không có hình riêng
const HINH2 = { war: ['', 'vong', 'bua'], arc: ['tenmua', 'xuyen', 'chim'], mag: ['bang', 'da', 'thienthach'], kni: ['', '', 'hac'], ass: ['', 'anh', 'xoay'] }, MAU2 = { vong: '#ff5a5a', bua: '#ffb35a', tenmua: '#ffd45a', xuyen: '#fff0a0', chim: '#ff8a3c', bang: '#bfe6ff', da: '#c79bff', thienthach: '#ff7a3c', hac: '#b58cff', anh: '#b58cff', xoay: '#e6efe9' };
const HINH3 = { war: ['tuva', '', 'loc'], arc: ['nhac', 'doc', ''], mag: ['', '', 'dau'], kni: ['ketgioi', 'tay', 'quyet'], ass: ['dam', 'hon', 'rong'] };
Object.assign(MAU2, { tuva: '#ff6a4a', loc: '#d8dcd6', nhac: '#ffe08a', doc: '#b06ae0', dau: '#c79bff', ketgioi: '#ffd45a', tay: '#ffe9a8', quyet: '#b58cff', dam: '#f0d0a0', hon: '#dfeaff', rong: '#ff7a3c' });
const veHinh = (S, h, k, p, kieu) => { const mau = MAU2[kieu]; if (kieu) taiKhu(S, k).bay.push({ x: p.x, y: p.y, tu: { x: h.r.x, y: h.r.y }, kieu, vong: HIEU_LUC.tam, mau, chu: '', t: 0 }); return mau; }, hinh2 = (S, h, k, p) => veHinh(S, h, k, p, HINH2[h.nghe][h.n2.i]);
const lan = (S, h, k, p, c, he, xuyen, mau, chac, hep) => { const ds = quanh(S, k, p, hep); for (const q of ds) chieu(S, h, q, c, he * (1 + c.skd), mau, xuyen ? 0 : undefined, chac); return ds; };
// Chiêu chủ động. Trả về các con trúng ngay. nhan: phần sát thương khi linh thú lặp lại; o: chỗ ghi chiêu nhiều đợt
function danh2(S, h, m, c, x, R, nhan = 1, o = 'keo') {
  const r = h.r, P = c.n4.p; c = manhThem(c, P.st2); if (x.mienNhiem) { if (P.giamAn) r.thoat = { t: 2 * x.mienNhiem, he: P.giamAn }; r.mien = Math.max(r.mien || 0, x.mienNhiem); r.an = { t: x.mienNhiem, hoi: x.hoiHPMoiGiay }; return []; }
  if (x.dot) { r[o] = { k: m.khu, p: { x: m.x, y: m.y }, n: x.dot + (P.baoTuyet && R() < P.baoTuyet ? P.dotThem : 0), cdmg: P.cdmgVanTien, nhip: N2.nhipDot, t: 0, he: x.dpsMoiDot * nhan * (c.tang || 1), kieu: HINH2[h.nghe][h.n2.i], cham: x.giamTocDanh && [x.tgGiam, x.giamTocDanh] }; return []; }
  const mau = hinh2(S, h, m.khu, m); if (x.vung) { if (P.cumSao) r[o] = { k: m.khu, p: { x: m.x, y: m.y }, n: P.dotThem, nhip: N2.nhipDot, t: N2.nhipDot, he: P.cumSao * nhan * (c.tang || 1), kieu: HINH2[h.nghe][h.n2.i] }; return lan(S, h, m.khu, m, c, x.dps * nhan, false, mau); }
  if (P.giamBong) r.bong = { t: P.tgBong, he: P.giamBong };
  const con = m.hp, d = chieu(S, h, m, c, x.dps * nhan * (1 + c.skd), mau, undefined, x.boQuaNe); if (x.hoiHPTheoST) h.hp = Math.min(c.hp, h.hp + Math.min(d, con) * x.hoiHPTheoST); if (d && (x.choang || x.hoaDa)) lamChoang(m, x.choang || x.hoaDa + (P.hoaDaThem || 0), !!x.hoaDa); if (d && P.khienTu) datKhien(r, c.hp * P.khienTu, P.tgKhien); return [m];
}
// Một đợt của chiêu nhiều đợt: đứng yên ở p (Vạn Tiễn, Băng Phong Bão, Bình Độc), bám theo con quái p (Long Viêm) hoặc theo người xoay khi p rỗng (Toàn Phong Thương, Lốc Xoáy Thép). o: 'keo' của nghề 2, 'keo3' của nghề 3, 'keo4' của nghề 4
export function buocKeo(S, h, c, dt, R, o = 'keo') {
  const r = h.r, k = r[o]; if (h.chet || r.c !== k.k || !(o === 'keo' ? h.n2 : o === 'keo4' ? h.n4 : h.n3)) { r[o] = null; return; } if ((k.t -= dt) > 1e-9) return; k.t += k.nhip; if (k.cdmg) c = { ...c, cdmg: c.cdmg + k.cdmg * 100 };
  const p = k.p || r, mau = veHinh(S, h, k.k, p, k.kieu), ds = k.he ? lan(S, h, k.k, p, c, k.he, k.xuyen, mau, k.chac) : quanh(S, k.k, p); for (const q of ds) { if (k.cham) datMuc(q, 'cham', ...k.cham); if (k.yeu) datMuc(q, 'yeu', ...k.yeu); if (k.suy) datMuc(q, 'suy', ...k.suy); if (k.neGiam) datMuc(q, 'neGiam', ...k.neGiam); if (k.chu) datMuc(q, 'chu', ...k.chu); } if (--k.n <= 0) r[o] = null; haGuc(S, ds, h, R);
}
// Nội tại chạy sau mỗi đòn thường. Trả về các con trúng thêm.
export function noiTai(S, h, m, c, R) {
  const x = c.n2, r = h.r, k = m.khu, P = c.n4.p; c = manhThem(c, P.st2); if (x.lanAtk) { const ds = quanh(S, k, m), them = ds.filter(q => q !== m); if (them.length) hinh2(S, h, k, m); for (const q of them) matMau(S, h, q, c, motDon(h, q, c, x.lanAtk, R), '', MAU2.hac); for (const q of ds) datMuc(q, 'them', x.tgNhanThem + (P.tgThem || 0), x.stThemNhan); return them; }
  if (!x.tiLe || r.choN2 > 0 || R() >= x.tiLe) return []; r.choN2 = (x.tgXoay || 0) + (P.choXoay || x.cho || 0);
  if (x.tgXoay) { bay(S, k, r, 108, 'Toàn Phong Thương', MAU2.xoay, true); const nhip = x.nhip - (P.nhipGiam || 0), n = Math.round(x.tgXoay / nhip); r.keo = { k, p: null, n, nhip, t: 0, he: x.dpsMoiNhip * x.tgXoay / nhip / n, xuyen: true, kieu: 'xoay' }; return []; }
  if (x.vung) return lan(S, h, k, m, c, x.dps, x.boQuaDEF, hinh2(S, h, k, m), undefined, P.hepVung); if (m.hp <= 0) return [];
  bay(S, k, r, 108, 'Gọi Chu Tước', MAU2.chim, true); chieu(S, h, m, c, x.dps * (1 + c.skd), hinh2(S, h, k, m)); datMuc(m, 'them', x.tgNhanThem, x.stThemNhan); return [m];
}
// --- nghề 3 ---
// Bản thân và đồng đội còn sống ở gần, cùng cảnh
const ganDay = (S, h) => S.thoSan.filter(q => q.r && !q.chet && q.r.c === h.r.c && Math.hypot(q.r.x - h.r.x, (q.r.y - h.r.y) / .6) <= N3.tam);
const giup = (S, h, R) => { const ds = ganDay(S, h); for (const q of ds) if (q !== h && !q.r.noi && R() < .1) noi(q, 'duocGiup', R); return ds; };
const choCaDoi = x => x.atkDongDoi || x.giamSTNhanDongDoi || x.tiLeMoiGiay;   // chiêu tăng sức, không cần ngắm
function danh3(S, h, m, c, x, R) {
  const r = h.r, k = m.khu, kieu = HINH3[h.nghe][h.n3.i], P = c.n4.p; if (P.atkMong) r.mong = { t: P.tgMong, he: P.atkMong };
  if (x.atkDongDoi || x.giamSTNhanDongDoi) { const minh = x.tgMinh || 0; if (P.giamSatDa) r.satDa = { t: x.tg + minh, he: P.giamSatDa, n: 0 }; veHinh(S, h, k, r, kieu); for (const q of giup(S, h, R)) datMuc(q.r, x.atkDongDoi ? 'lenh' : 'kg', x.tg + (q === h ? minh : 0) + (P.tgLenh || 0), x.atkDongDoi || x.giamSTNhanDongDoi); return []; }
  if (x.tiLeMoiGiay) { veHinh(S, h, k, r, kieu); r.n3 = x.tg; r.n3t = 1; return []; }
  if (x.nhip) { if (x.giamSTNhan) r.n3 = x.tg; r.keo3 = { k, p: x.giamSTNhan ? null : x.boQuaNe ? { x: m.x, y: m.y } : m, n: Math.round(x.tg / x.nhip), nhip: x.nhip, t: 0, he: x.dpsMoiNhip * (1 + (P.st3 || 0)), xuyen: !!x.boQuaDEF, chac: !!x.boQuaNe, neGiam: P.giamNeThem && [1, P.giamNeThem], yeu: x.giamNeVaAtkQuai && [1, x.giamNeVaAtkQuai], kieu }; return []; }
  const mau = veHinh(S, h, k, m, kieu);
  if (x.atk) { const ds = quanh(S, k, m); for (const q of ds) if (gay(S, h, q, c, [x.atk], mau, R)) lamHoang(S, q, x.hoangLoan); return ds; }
  if (x.vung) { const ds = lan(S, h, k, m, c, x.dps, false, mau), n = Math.min(x.toiDa, ds.length); if (n) r.xt = { t: x.tg, he: x.giamSTNhanMoiQuai * n }; if (n && P.khienTam) datKhien(r, c.hp * P.khienTam * n, P.tgKhien); return ds; }
  chieu(S, h, m, c, x.dps * (P.ketLieu && m.hp <= m.mhp * P.ketLieu ? 2 : 1) * (1 + c.skd), mau, undefined, true); lamHoang(S, m, x.hoangLoan); return [m];
}
// Đòn thêm mỗi giây trong lúc Phán Quyết Bóng Tối
export function phanQuyet(S, h, m, c, R) { matMau(S, h, m, c, motDon(h, m, c, c.n3.atkDonThem * (1 + (c.n4.p.stDoatHon || 0)), R, true), '', veHinh(S, h, m.khu, m, 'quyet'), true); haGuc(S, [m], h, R); }
// Nội tại chạy theo thời gian khi đang đi đánh: Hóa Thân Dạ Quỷ, Khúc Ca An Bình, Thiên Thủ Phán Xét
export function buocN3(S, h, c, dt, R) {
  const r = h.r, x = c.n3; if (h.chet || !['san', 'boss', 'bc'].includes(r.st)) return;
  if (x.giamAtkQuaiQuanh) { for (const q of quanh(S, r.c, r)) datMuc(q, 'yeu', .5, x.giamAtkQuaiQuanh); return; }
  if (!x.hoiHPNoDuTamTrang && !x.dpsX || (r.n3t = (r.n3t ?? x.nhip) - dt) > 1e-9) return;
  if (x.dpsX) {
    const ds = quanh(S, r.c, r); if (!ds.length) { r.n3t = 0; return; } r.n3t += x.nhip; const xuyen = R() < x.tiLeBoQuaDEFvaNe; haGuc(S, lan(S, h, r.c, r, c, x.dpsX * (xuyen ? 1 + (c.n4.p.stTayXuyen || 0) : 1), xuyen, veHinh(S, h, r.c, r, 'tay'), xuyen), h, R); return;
  }
  r.n3t += x.nhip; veHinh(S, h, r.c, r, 'nhac'); const n = x.hoiHPNoDuTamTrang, hp = n + (c.n4.p.hoiCa || 0);
  for (const q of ganDay(S, h)) { if (q.r.ca > 0) continue; q.r.ca = x.nhip - .5; const d = chiSo(q); for (const k of ['hp', 'sat', 'mood']) q[k] = Math.min(d[k], q[k] + d[k] * (k === 'hp' ? hp : n)); bay(S, r.c, q.r, 66, '♪ +' + Math.round(d.hp * hp), '#8df0b0'); }   // mỗi người chỉ nhận của một Du Ca
}
// --- nghề 4 ---
Object.assign(MAU2, { thienkiem: '#ffe9a8', trieu: '#ff6a4a', phuc: '#ff5a4a', sao: '#ffd98a', lua: '#ff8a3c', bangno: '#9fdcff', luabang: '#a8c8ff', bocpha: '#ffd45a', thanh: '#fff3c8', trambong: '#b58cff', hackich: '#8a4ae0', huyet: '#ff4a5a', dat: '#d83a4a' });
const HINH4 = { war: ['thienkiem', 'trieu'], arc: ['phuc', 'sao'], mag: ['luabang', 'lua'], kni: ['bocpha', 'thanh'], ass: ['trambong', 'huyet'] };
const muiPhuc = (S, h, m, c, he) => chieu(S, h, m, c, he * (1 + c.skd), veHinh(S, h, m.khu, m, 'phuc'));
// Nội tại dòng 1 và dòng 7, chạy sau mỗi đòn thường. Trả về các con trúng thêm.
export function noiTai4(S, h, m, c, R) {
  const { i, k: x, b } = c.n4, r = h.r, kh = m.khu, song = m.hp > 0;
  if (h.nghe === 'war') { if (!b?.tat || !song || R() >= b.tiLe) return []; chieu(S, h, m, c, x.dps * (1 - b.giam) * (1 + c.skd), veHinh(S, h, kh, m, 'thienkiem')); return [m]; }
  if (h.nghe === 'arc') { if (!(r.phuc > 0) || !song) return []; muiPhuc(S, h, m, c, x.dps); return [m]; }
  if (!x.tiLe || b?.cd || R() >= x.tiLe) return []; const he = 1 + (b?.stThem || 0);   // Hắc Kích: nội tại thành chiêu hồi theo giây
  if (h.nghe === 'mag') {
    if (b?.nhip) r.ngon = { t: b.tg, n: r.ngon?.n ?? b.nhip }; if (song && R() < .5) { chieu(S, h, m, c, x.dpsLua * he * (1 + c.skd), veHinh(S, h, kh, m, 'lua')); return [m]; }
    return lan(S, h, kh, m, c, x.dpsBang * he, false, veHinh(S, h, kh, m, 'bangno'));
  }
  if (h.nghe === 'ass') return lan(S, h, kh, m, c, x.dps * x.soNhat * he, true, veHinh(S, h, kh, m, 'trambong'));
  return themAn(S, h, kh, c, 1);
}
// Thêm n Ấn Trừng Phạt; Thánh Quang Bộc Phá thì đủ Ấn là nổ, trả về các con trúng
function themAn(S, h, kh, c, n) {
  const { i, k: x, b } = c.n4, r = h.r; r.an4 = { n: Math.min(x.toiDa, (r.an4?.n || 0) + n), t: x.tg }; if (!b?.dps || r.an4.n < x.toiDa) return [];
  r.an4 = null; bay(S, kh, r, 108, NGHE4.kni[i].b[0][0], MAU2.bocpha, true); return lan(S, h, kh, r, c, b.dps, false, veHinh(S, h, kh, r, 'bocpha'));
}
// Ngọn lửa băng của Hợp Nhất Lực
export function buocN4(S, h, c, dt, R) {
  const o = h.r.ngon, b = c.n4.b; if (h.chet || !b?.nhip) { h.r.ngon = null; return; } if ((o.n -= dt) > 1e-9) return; o.n += b.nhip; if (quanh(S, h.r.c, h.r).length) haGuc(S, lan(S, h, h.r.c, h.r, c, b.dps, false, veHinh(S, h, h.r.c, h.r, 'luabang')), h, R);
}
// Việc chạy theo thời gian của các nút: Rào Cản Thánh, khiêu khích của Tư Thế Sắt Đá
export function buocCay(S, h, c, dt, R) {
  const r = h.r, P = c.n4.p; if (h.chet || r.c === 'tran' && r.st !== 'vt') return;
  if (P.rao && r.hl?.[1] > 0) { if ((r.raoT = (r.raoT ?? P.nhipRao) - dt) <= 1e-9) { r.raoT += P.nhipRao; if (quanh(S, r.c, r).length) haGuc(S, lan(S, h, r.c, r, c, P.rao, false, veHinh(S, h, r.c, r, 'tay')), h, R); } } else if (P.rao) r.raoT = P.nhipRao;
  if (r.satDa && (r.satDa.n -= dt) <= 0) { r.satDa.n += P.khieu || 3; for (const m of quanh(S, r.c, r)) if (!m.boss) { if (m.ng) { m.nham = h.id; m.nhin = 3; } else m.bam = h.id; } }
}
function danh4(S, h, m, c, R) {
  const { i, k: x, b } = c.n4, r = h.r, kh = m.khu, p = { x: m.x, y: m.y };
  if (h.nghe === 'ass' && !i) return lan(S, h, kh, m, c, b.dps * b.soNhat, true, veHinh(S, h, kh, m, 'hackich'));
  if (h.nghe === 'arc' && !i) { r.phuc = x.tg + (b?.tgThem || 0); return []; }
  if (h.nghe === 'arc') { const nhip = b?.nhip || x.nhip; r.keo4 = { k: kh, p, n: Math.round(x.tg / nhip), nhip, t: 0, he: x.dps * (1 + (b?.stThem || 0)), kieu: 'sao', suy: b?.giamAtkQuai && [nhip + .2, b.giamAtkQuai] }; return []; }
  const mau = veHinh(S, h, kh, x.tang ? r : m, HINH4[h.nghe][i]);
  if (x.cdmgDongDoi) { for (const q of giup(S, h, R)) { datMuc(q.r, 'trieu', x.tg, x.cdmgDongDoi + (b?.cdmgThem || 0)); if (b?.giamSTNhan) { datMuc(q.r, 'kien', x.tg, b.giamSTNhan); q.r.doc = null; } } return []; }
  if (x.khien) { for (const q of giup(S, h, R)) { datKhien(q.r, chiSo(q).hp * x.khien, x.tg); if (b?.atk) datMuc(q.r, 'thanh', b.tg, b.atk); if (b?.hoi) datMuc(q.r, 'song', b.tg, b.hoi); if (b?.lop) datKhien(q.r, chiSo(q).hp * b.lop, b.tg, 'lop'); } return []; }
  if (x.cdmgNhan) { const ds = lan(S, h, kh, m, c, x.dps, false, mau); r.keo4 = { k: kh, p, n: x.tg, nhip: 1, t: 0, he: b?.nhip ? b.dps : 0, kieu: b?.nhip ? 'dat' : '', chu: [1.2, x.cdmgNhan], nen: true }; if (b?.atk) r.hap = { t: b.tg, he: b.atk, giam: b.giamSTNhan }; return ds; }
  const he = x.dps * (1 - (b?.giam || 0)); if (b?.vung) return lan(S, h, kh, m, c, he, false, mau); chieu(S, h, m, c, he * (1 + c.skd), mau); return [m];
}
// Quả cầu mana: ai ở gần tung chiêu thì mỗi Ma Lực Tông Sư được 1 quả
const themCau = (q, n) => { const x = SK4.mag[0].k; q.r.cau = { n: Math.min(x.toiDa, (q.r.cau?.n || 0) + n), t: x.tg }; };
// Chiêu đánh thứ i tiêu quả cầu để mạnh hơn: trả về chỉ số đã tăng sát thương kỹ năng. tang: hệ số cho chiêu nhiều đợt, vì các đợt sau dùng chỉ số thường.
function dungCau(h, c, i) {
  const r = h.r, co = r.cau?.n || 0, { k: x, b } = c.n4; if (h.nghe !== 'mag' || c.n4.i !== 0 || i === 1 || !co) return c; let he = 0;
  if (b?.khongTieu) he = i === 0 ? b.stMoiCau * co : 0; else { const n = Math.min(co, b?.tieu || 1); he = x.stThem * n; if (!(r.cau.n -= n)) r.cau = null; } return he ? { ...c, skd: (1 + c.skd) * (1 + he) - 1, tang: 1 + he } : c;
}
// Dùng chiêu đã hồi xong: phòng thủ khi HP thấp, còn lại khi đã tới tầm đánh. Trả về true nếu vừa tung chiêu.
export function tungChieu(S, h, m, c, toiTam, R) {
  const r = h.r, P = c.n4.p, mau = MAU_CHIEU[h.nghe]; if (r.nghiC > 0) return false; r.cd ||= [0, 0, 0, 0, 0]; r.hl ||= [0, 0]; const v = c.n3, tang3 = choCaDoi(v), thuTu = c.n2.mienNhiem ? [2, 1, 0] : [1, 0, 2]; if (v.cd) thuTu.splice(tang3 ? +!!c.n2.mienNhiem : 3, 0, 3); const w = c.n4.chieu; if (w) thuTu.splice(+!!c.n2.mienNhiem, 0, 4);
  // Thánh Ân cứu mạng nên xét trước; chiêu tăng sức đi trước chiêu đánh
  for (const i of thuTu) {
    const x = i === 4 ? w : i === 3 ? v : i === 2 ? c.n2 : kn(h, i); if (!x.cd) continue; if (i === 4 && x.khien && !c.n4.b?.atk && !(r.cd[4] > 0) && !ganDay(S, h).some(q => q.hp < chiSo(q).hp * HOC.thu)) continue; const thu = i === 2 ? !!x.mienNhiem : i === 1 && PHONG_THU.includes(h.nghe); if (i === 3 && x.giamSTNhanDongDoi && !(r.cd[3] > 0) && !ganDay(S, h).some(q => q.hp < chiSo(q).hp * HOC.thu)) continue; if (r.cd[i] > 0 || (thu ? h.hp >= c.hp * (i === 2 ? N2.thu : HOC.thu) : !toiTam)) continue;
    const tg = i === 3 && x.toiDa ? 0 : (x.tg || x.mienNhiem || (x.dot ? (x.dot - 1) * N2.nhipDot : 0)) * (i === 1 && v.giapBangTgX || 1) + (i === 4 && c.n4.b?.tgThem || i === 3 && P.tgLenh || i === 1 && P.tgTapTrung || 0); r.cd[i] = x.cd * (1 + (c.bp['cd' + (i + 1)] || 0) - c.cdr) + tg; if (i < 2) r.hl[i] = tg; r.nghiC = HOC.giua; const n4 = i === 4 && NGHE4[h.nghe][c.n4.i]; bay(S, m.khu, r, 108, n4 ? (x === c.n4.b ? n4.b[h.n4.chon[6]] : n4.k)[0] : i === 3 ? NGHE3[h.nghe][h.n3.i][0] : i === 2 ? NGHE2[h.nghe][h.n2.i][0] : KY_NANG[h.nghe][i][0], n4 ? MAU2[HINH4[h.nghe][c.n4.i]] : i === 3 ? MAU2[HINH3[h.nghe][h.n3.i]] || mau : i === 2 ? MAU2[HINH2[h.nghe][h.n2.i]] || mau : mau, true); if (!r.noi && R() < .1) noi(h, i === 4 ? 'chieu4' : thu ? 'chieuThu' : 'chieu', R); const c1 = i === 0 ? manhThem(manhThem(c, P.st1), P.stAnhSang) : c, ck = dungCau(h, c1, i); if (i === 1 && P.khienBang) datKhien(r, c.hp * P.khienBang, tg);
    for (const q of ganDay(S, h)) if (q.nghe === 'mag' && q.n4?.i === 0) themCau(q, 1); if (i === 0 && c.n4.b?.cauThem && R() < c.n4.b.tiLe) themCau(h, c.n4.b.cauThem);
    // Linh Thú Song Hành: linh thú đánh lại ngay sau chủ; mục tiêu đơn đã chết thì chọn con gần đó
    const linh = [0, 2].includes(i) && v.stGoc && R() < v.tiLe ? v.stGoc * (1 + (P.stLinh || 0)) : 0; if (linh) r.linh = .5;
    if (i === 2) { if (!thu) { vungDon(r, .5); r.mat = m.x > r.x ? 1 : -1; } const ds = [...danh2(S, h, m, ck, x, R)], q = m.hp > 0 || x.vung || x.dot ? m : quanh(S, m.khu, m)[0]; if (linh && q) ds.push(...danh2(S, h, q, c, x, R, linh, 'keo3')); haGuc(S, ds, h, R); }
    if (i === 3) { if (!tang3) { vungDon(r, .5); r.mat = m.x > r.x ? 1 : -1; } haGuc(S, danh3(S, h, m, ck, x, R), h, R); }
    if (i === 4) { if (!x.tang) { vungDon(r, .5); r.mat = m.x > r.x ? 1 : -1; } haGuc(S, danh4(S, h, m, c, R), h, R); }
    if (i === 0 && DANH[h.nghe]) { vungDon(r, .5); r.mat = m.x > r.x ? 1 : -1; taiKhu(S, m.khu).bay.push({ x: m.x, y: m.y, tu: { x: r.x, y: r.y }, kieu: h.nghe, vong: P.motMuc ? 45 : HIEU_LUC.tam, mau, chu: '', t: 0 }); const ds = [...DANH[h.nghe](S, h, m, ck, x, mau, R)]; if (h.nghe === 'arc' && c.n4.b?.tat) { const q = m.hp > 0 ? m : quanh(S, m.khu, m)[0]; if (q) { muiPhuc(S, h, q, c, c.n4.k.dps * (1 + c.n4.b.stThem)); ds.push(q); } } if (linh) ds.push(...DANH[h.nghe](S, h, m, c1, { ...x, atkMoiLan: x.atkMoiLan * linh }, mau, R));
      if (P.critLoi) r.set = { t: P.tgCrit, he: P.critLoi }; if (P.loa) for (const q of ds) datMuc(q, 'loa', P.tgLoa, P.loa); if (P.giamXoay) r.luc = { t: P.tgXoay, he: P.giamXoay }; if (P.anThem && c.n4.k.atkMoiAn) ds.push(...themAn(S, h, m.khu, c, P.anThem)); if (P.taiPhat && R() < P.taiPhat) { r.cd[0] = 0; bay(S, m.khu, r, 92, 'Nạp đạn', mau); }
      haGuc(S, ds, h, R); }
    return true;
  }
  return false;
}
