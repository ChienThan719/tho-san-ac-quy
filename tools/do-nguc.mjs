// Đo Ngục Sâu: đội trung bình của từng thế giới đi từ tầng 1 thì tới đâu, và máu Chúa Ngục nên là bao nhiêu (1% đội mạnh nhất đánh 5 phút).
// Chạy: node tools/do-nguc.mjs [doi | manh | nghe3 | nghe4 | cay] [số lần]. cay [nghề]: đủ cây nghề 4 cấp 10 (dòng 3 ATK, dòng 5 sát thương chí mạng), từng nút công của dòng 2 và từng nút dòng 7. nghe4: 10 hướng nghề 4 (dòng 1 và 7 cấp 10) so với cùng người có nghề 2, 3 cấp 30. nghe3: sát thương 15 nhánh nghề 3 cấp 30 trên 1 con và trên đám 4 con, so với cùng người chưa có nghề 3. Biến NT=1: đủ 8 bộ ngoại trang, NT=2: thêm mỗi người 4 món Huyền thoại. Chỉ để tham khảo: số trong data/nguc.js đã chốt theo DPS nghề 2.
import * as D from '../game/data/trangbi.js';
import * as W from '../game/data/thegioi.js';
import { NGUC } from '../game/data/nguc.js';
import * as T from '../game/logic/thosan.js';
import * as N from '../game/logic/san.js';
import * as TB from '../game/logic/trangbi.js';
import * as G from '../game/logic/nguc.js';
import * as C from '../game/logic/chieu.js';
import { banMoi } from '../game/logic/luu.js';
const rnd = s => () => (s = s * 16807 % 2147483647) / 2147483647, NC = ['hp', 'sat', 'mood', 'sta'], NG = ['war', 'arc', 'mag', 'kni', 'ass'], KHO = Object.keys(D.KHO_DONG), NT = +(process.env.NT || 0);
// đội trung bình: đồ chất lượng Thường, dòng phụ ở giữa, không Mũ và Đai
const TB_ = [{ tg: 0, k: 'rung', b: 0, en: 10, kn: [2, 2, 2] }, { tg: 1, k: 'dam', b: 1, en: 10, kn: [4, 3, 4] }, { tg: 2, k: 'dam', b: 2, en: 10, kn: [6, 5, 6] }, { tg: 3, k: 'dam', b: 3, en: 15, kn: [8, 5, 8] }, { tg: 4, k: 'nui', b: 4, en: 15, kn: [10, 5, 10] }, { tg: 5, k: 'nui', b: 5, en: 15, kn: [10, 5, 10], n2: 1 }, { tg: 6, k: 'nui', b: 6, en: 20, th: 3, pt: 2, kn: [10, 5, 10], n2: 30 }];
function mac(h, o, nghe, i2, R) {
  Object.assign(h, { nghe, sao: Math.min(5, o.tg), cap: 100, kn: o.kn, tb: {}, tc: 0 }); if (o.max) h.diem = h.diem.map(() => 4); if (o.n2) h.n2 = { i: i2, cap: o.n2 }; let id = 1;
  for (const s in D.O_TB) {
    if (D.KHONG_REN[s] && !o.max) continue; const w = s === 'wpn', b6 = o.b === 6 && !D.KHONG_REN[s], it = { id: id++, k: b6 ? 'thu' : o.k, o: s, l: w ? 'cong' : b6 ? 'tuy' : 'cong', ...(w ? { n: nghe } : {}), b: b6 ? 6 : Math.min(5, o.b), q: o.max ? 4 : 2, en: o.en };
    if (o.th) it.th = o.th; if (o.pt) it.pt = o.pt; if (o.max) it.ta = 'congLy'; if (b6 && !w) { const k = [...KHO]; it.d = o.max ? ['atk', 'aspd', 'cdmg', 'stBoss', 'crit'] : Array.from({ length: 5 }, () => k.splice(Math.floor(R() * k.length), 1)[0]); it.nh = 0; }
    it.p = TB.dongCua(it).map(d => o.max ? d[2] : Math.round((d[1] + d[2]) / 2)); h.tb[s] = it;
  }
  if (NT > 1) h.nt = { vkdep: 7, trangphuc: 7, phukien: 7, khiendep: 7 }; for (const k of NC) h[k] = T.chiSo(h)[k];
}
function taoDoi(o, nghe, R) { const S = banMoi(); S.da = 1e5; S.ct.hall = 5; T.trieuHoi(S, 10, R); S.den = 1e12; S.gio = 100; S.tuHoc = false; S.tg = o.tg; if (NT) S.nt.bo = [0, 1, 2, 3, 4, 5, 6, 7]; T.datCong(S); S.thoSan = S.thoSan.filter(h => h.o === 'tran').slice(0, nghe.length); S.thoSan.forEach((h, i) => mac(h, o, nghe[i], i % 3, R)); return S; }
const [viec = 'doi', lan = 5] = process.argv.slice(2);
if (viec === 'doi') for (const o of TB_) for (const nghe of [['kni', 'arc', 'mag', 'ass'], ['war', 'arc', 'mag', 'ass'], ['arc', 'arc', 'mag', 'ass']]) {
  const kq = []; for (let l = 0; l < +lan; l++) {
    const R = rnd(l * 37 + 11), S = taoDoi(o, nghe, R); S.ng.cao = Array(o.tg).fill(o.tg > 6 ? 50 : 0).map(() => 50); S.ng.bac = o.tg; S.kho['chia.0'] = 1; S.ng.doi[0] = S.thoSan.map(h => h.id); if (!G.vaoNguc(S, R)) throw Error(G.chanVao(S)); let t = 0;
    while (S.r.ng.luot) { S.gio = 100; if (S.r.ng.luot.vao) t += .1; T.buocTran(S, .1, R); S.r.tin = []; } kq.push([S.r.ng.kq.qua, Math.round(t), S.r.ng.kq.vi]);
  }
  console.log(`bậc ${o.tg} ${nghe.join('+').padEnd(16)} tầng ${kq.map(k => k[0]).join(' ')} · ${kq.map(k => Math.round(k[1] / Math.max(1, k[0]))).join(' ')} giây/tầng · ${[...new Set(kq.map(k => k[2]))].join(', ')}`);
}
else if (['nghe3', 'nghe4', 'cay'].includes(viec)) {
  const { NGHE2, NGHE3, NGHE4, DONG4N } = await import('../game/data/thosan.js'), do1 = (nghe, i2, i3, con, n4 = null, giay = 240) => {
    const R = rnd(7), S = taoDoi({ tg: 6, k: 'nui', b: 6, en: 20, th: 5, pt: 4, kn: [10, 5, 10], n2: 30, max: viec === 'nghe3' }, [nghe], R), h = S.thoSan[0]; h.n2.i = i2; if (n4) h.n4 = n4.cap ? n4 : { i: n4[0], cap: [10, 0, 0, 0, 0, 0, n4[1] < 0 ? 0 : 10], chon: [0, 0, 0, 0, 0, 0, Math.max(0, n4[1])] }; if (i3 != null) h.n3 = { i: i3, cap: 30 }; N.taiKhu(S, 'dam'); h.khu = 'dam'; h.r = { c: 'dam', st: 'san', x: 1000, y: 600, t: 0, d: [], danh: 0 };
    S.r.dam.quai = Array.from({ length: con }, (_, j) => Object.assign(N.sinhQuai(S, () => .5, { loai: 2, hang: 'thulinh' }), { x: 1020 + j * 15, y: 600 + j * 8, hp: 1e18, mhp: 1e18, def: 65 * W.heCong(S), boss: true, atk: 0 })); let tt = 0;
    for (let t = 0; t < giay; t += .05) { h.r.st = 'ranh'; h.r.t = 99; T.buocThoSan(S, .05, R); h.r.st = 'san'; C.buocN3(S, h, T.chiSo(h), .05, R); h.r.t = Math.max(0, tt - .05); N.danhMotCon(S, h, S.r.dam.quai[0], .05, R); tt = h.r.t; for (const q of S.r.dam.quai) N.nhipDanh(q, .05); h.sta = h.sat = h.mood = 1e12; h.hp = T.chiSo(h).hp; } return S.r.dam.quai.reduce((a, m) => a + (m.st[h.id] || 0), 0) / giay; };
  if (viec === 'cay') for (const nghe of NG.filter(n => lan === 5 || n === lan)) { const goc = [0, 1, 2].map(k => do1(nghe, k, k, 1, null, 120)); for (const i of [0, 1]) console.log(NGHE4[nghe][i].ten.padEnd(15), [0, 1].flatMap(b => ({ kni: [0, 2], ass: [0, 2] }[nghe] || [0, 1]).map(d => `${NGHE4[nghe][i].b[b][0]} + ${DONG4N[nghe][1][d][0]} ×` + ([0, 1, 2].reduce((a, k) => a + do1(nghe, k, k, 1, { i, cap: Array(7).fill(10), chon: [0, d, 0, 0, 0, 0, b] }, 120) / goc[k], 0) / 3).toFixed(2))).join(' · ')); }
  else if (viec === 'nghe4') for (const nghe of NG) for (const i of [0, 1]) console.log(NGHE4[nghe][i].ten.padEnd(15), [-1, 0, 1].map(b => (b < 0 ? 'chưa dòng 7' : NGHE4[nghe][i].b[b][0]) + ' ×' + [1, 4].map(n => ([0, 1, 2].reduce((a, k) => a + do1(nghe, k, k, n, [i, b]) / do1(nghe, k, k, n), 0) / 3).toFixed(2)).join(' / ')).join(' · '));
  else for (const nghe of NG) for (const i3 of [0, 1, 2]) console.log(NGHE3[nghe][i3][4].padEnd(16), [0, 1, 2].map(i2 => `${NGHE2[nghe][i2][4]} ×${[1, 4].map(n => (do1(nghe, i2, i3, n) / do1(nghe, i2, null, n)).toFixed(2)).join(' / ')}`).join(' · '));
}
else for (const tg of [6, 7, 8, 9, 10, 15, 20, 30, 50]) {   // buff tính tới giữa bậc đang đánh
  const o = { tg, k: 'nui', b: 6, en: 20, th: 5, pt: 4, kn: [10, 5, 10], n2: 30, max: true }, ds = [];
  for (const nghe of NG) ds.push(Math.max(...[0, 1, 2].map(i => {
    const R = rnd(7), S = taoDoi(o, [nghe], R), h = S.thoSan[0]; h.n2.i = i; N.taiKhu(S, 'dam'); h.r = { c: 'dam', st: 'ranh', x: 1000, y: 600, t: 0 }; const m = Object.assign(N.sinhQuai(S, () => .5, { loai: 2, hang: 'thulinh' }), { x: 1020, y: 600, hp: 1e18, mhp: 1e18, def: 65 * W.heCong(S), boss: true }); S.r.dam.quai = [m]; let tt = 0;
    for (let t = 0; t < 40; t += .05) { h.r.st = 'ranh'; h.r.t = 99; T.buocThoSan(S, .05, R); h.r.t = Math.max(0, tt - .05); N.danhMotCon(S, h, m, .05, R); tt = h.r.t; h.sta = h.sat = 1e12; h.hp = T.chiSo(h).hp; } return (m.st[h.id] || 0) / 40;
  })));
  const M = ds.sort((a, b) => b - a).slice(0, 4).reduce((a, b) => a + b), buff = 1 + ((tg - 6) * 25 + 24.5) / 100; console.log('bậc', tg, 'đội', M.toExponential(3), 'mỗi giây, Chúa Ngục', (M * buff * NGUC.giayChua * .01 / 1e9).toFixed(1), 'tỉ, đang đặt', (G.soQuai(tg, 50, 'chua').hp / 1e9).toFixed(1));
}
