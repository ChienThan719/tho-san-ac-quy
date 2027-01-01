// Đo một lượt đánh boss tuần (bi, 4 người mạnh nhất), boss thế giới (dt, 10 người) hoặc cả trận boss Hư Không (hu, máu thật, đủ món ở bốn nơi phục vụ) bằng luật thật của game. Máu boss đặt rất lớn để đo đủ lượt.
// node tools/do-boss.mjs <mức đội> <bi|dt|hu> [trạng thái 0-3] [hạt] [công ×] [thế giới] ; thêm biến THUONG=1 để đo đội dòng ngẫu nhiên, số ở giữa; CT=<cấp> đặt cả 12 chỉ số của bốn công trình ở cấp đó, CHAI=<cấp nâng thuốc> cho mang đủ 5 chai bậc 5 mỗi loại; NT=1 là đã gom đủ 8 bộ ngoại trang, NT=2 thì thêm mỗi người mặc 4 món Huyền thoại.
// In ra: sát thương cả lượt và mỗi giây (tỉ), số lượt để hạ với máu trong game, ai gục ở giây thứ mấy, phần HP mất mỗi cú đập (giữa, 90%).
const g = new URL('../game/', import.meta.url).href;
const [T, N, TB, D, BC, BD, L] = await Promise.all(['logic/thosan.js', 'logic/san.js', 'logic/trangbi.js', 'data/trangbi.js', 'logic/bicanh.js', 'data/bicanh.js', 'logic/luu.js'].map(f => import(g + f)));
// n: tới nghề mấy; k: khu của giáp, trang sức; vk: khu của vũ khí; ng: đã qua hết các bậc Ngục
const M = {
  n2nui: { tg: 6, n: 2, k: 'nui', vk: 'nui' }, n2b6: { tg: 7, n: 2, k: 'thu', vk: 'thu' }, n3b6: { tg: 8, n: 3, k: 'thu', vk: 'thu' },
  n3b7: { tg: 9, n: 3, k: 'nguyet', vk: 'nguyet', ng: 1 }, n4b7: { tg: 10, n: 4, k: 'nguyet', vk: 'nguyet', ng: 1 }, n4b8: { tg: 10, n: 4, k: 'nguyet', vk: 'diet', ng: 1 },
};
const [muc, k = 'bi', tt = 0, hat = 1, cong = 1, tg0] = process.argv.slice(2), m0 = M[muc], thuong = !!process.env.THUONG, DT = 1 / 30;
if (!m0 || k !== 'hu' && !BC.BANG_BC[k]) { console.log('Mức đội: ' + Object.keys(M).join(', ') + '; boss: bi, dt, hu'); process.exit(1); }
const rnd = s => () => (s = s * 16807 % 2147483647) / 2147483647, R = rnd(+hat * 7919 + 13), NC = ['hp', 'sat', 'mood', 'sta'], NG = ['war', 'arc', 'mag', 'kni', 'ass'], CONG = ['atk', 'aspd', 'cdmg', 'stBoss', 'crit'];
const S = L.banMoi(); S.da = 1e6; S.ct.hall = 5; T.trieuHoi(S, 10, R); S.den = 1e12; S.gio = 100; S.tuHoc = false; S.tg = +(tg0 || m0.tg); S.vang = 1e12; if (m0.ng) S.ng.cao = Array.from({ length: S.tg }, () => 50); 
const H = await import(g + 'logic/thuoc.js'), CS = await import(g + 'logic/nangct.js'), X4 = +(process.env.CT || 0), chai = process.env.CHAI; S.cs = CS.docCS({ bank: [X4, X4, X4], library: [X4, X4, X4], spring: [X4, X4, X4], stele: [X4, X4, X4] });
if (chai != null) { S.ct.shop = 5; S.thuoc.cap = +chai; for (const k in S.thuoc.bat) { S.thuoc.bat[k] = true; S.thuoc.co[k] = [0, 0, 0, 0, 0, 1e9]; } } const NT = +(process.env.NT || 0); if (NT) S.nt.bo = [0, 1, 2, 3, 4, 5, 6, 7]; T.datCong(S);
S.thoSan = S.thoSan.slice(0, 10);
S.thoSan.forEach((h, i) => {
  const j = Math.floor(i / 5) * 2 + +hat; Object.assign(h, { o: 'tran', nghe: NG[i % 5], sao: 5, cap: 100, kn: [10, 5, 10], tb: {}, diem: Array(10).fill(thuong ? 2 : 4), n2: { i: (j + i) % 3, cap: 30 }, vang: 1e10 }); if (NT > 1) h.nt = { vkdep: 7, trangphuc: 7, phukien: 7, khiendep: 7 };
  if (chai != null) h.chai = H.docChai(Object.fromEntries(Object.keys(S.thuoc.bat).map(k => [k, Array(5).fill(5)])));
  if (m0.n > 2) h.n3 = { i: (j * 2 + i) % 3, cap: 30 }; if (m0.n > 3) h.n4 = { i: (j + i) % 2, cap: Array(7).fill(10), chon: Array(7).fill(0) }; let id = h.id * 100;
  for (const o in D.O_TB) {
    const w = o === 'wpn', md = D.KHONG_REN[o], kk = w ? m0.vk : md ? 'nui' : m0.k; if (thuong && md) continue;
    const it = { id: id++, k: kk, o, l: w || kk === 'nui' ? 'cong' : 'tuy', ...(w ? { n: h.nghe } : {}), b: D.KHU_TB[kk].bac || 5, q: thuong ? 2 : 4, en: 20, th: 5, pt: 4, ta: 'congLy' };
    if (it.l === 'tuy') { it.d = [...CONG]; if (thuong) { const K = Object.keys(TB.loaiCua(it).kho); it.d = CONG.map(() => K.splice(Math.floor(R() * K.length), 1)[0]); } }
    it.p = TB.dongCua(it).map(d => thuong ? Math.round((d[1] + d[2]) / 2) : d[2]); h.tb[o] = it;
  }
});
if (k === 'hu') {
  const HB = await import(g + 'logic/boss.js'), D2 = .05, dat = () => S.thoSan.forEach(h => { const c = T.chiSo(h); for (const x of NC) h[x] = c[x]; });
  for (const x in S.bep) { S.ct[x] = 5; S.bep[x].co = S.bep[x].co.map(() => 1e9); } S.ct.altar = 5; S.huHa = 1; S.loi = S.tg; N.luc(S); BC.tuanMoi(S, BC.tuanCua(Date.now())); BC.songLai(S); S.bc.tat = S.dt.tat = true;
  dat(); for (let i = 0; i < 200; i++) T.buocTran(S, .2, R); dat(); HB.goiBoss(S, R, 'hu'); let t = 0, con = 1, guc = 0, m = null;
  while (S.r.boss && t < 700) { const truoc = S.thoSan.map(h => h.chet); T.buocTran(S, D2, R); m = S.r.boss?.m || m; if (m) { t += D2; con = Math.max(0, m.hp / m.mhp); } S.thoSan.forEach((h, i) => { if (h.chet && !truoc[i]) guc++; }); }
  console.log(JSON.stringify({ muc, thuong, nt: NT, ct: X4, chai, k, tg: S.tg, hat: +hat, thang: S.huHa > 1, giay: Math.round(t), con: +con.toFixed(3), guc, mau: m.mhp / 1e9 + ' tỉ' })); process.exit();
}
const B = BC.BANG_BC[k], tuan = BD.TUAN_DAU + +tt; if (k === 'dt') BC.songLai(S); BC.tuanMoi(S, tuan); S.bc.tat = true; const X = BC.boBC(S, k), mau = X.mhp; X.hp = X.mhp = 1e18; X.tat = true; N.luc(S);
const doi = S.thoSan.map(h => [T.dpsThe(h), h]).sort((a, b) => b[0] - a[0]).slice(0, B.doi).map(x => x[1]); S.r[k].luot = { ids: doi.map(h => h.id), w: 9, t: B.danh, m: null, vong: null, vung: [] };
for (const h of S.thoSan) { const c = T.chiSo(h); for (const x of NC) h[x] = c[x]; h.r = { x: 0, y: 0, c: 'tran', st: 'trong', d: [], t: 1e9, tg: 1e9, dich: 'hall', mat: 1, buoc: 0, danh: 0, noi: null }; if (doi.includes(h)) Object.assign(h.r, BC.choBC(h, k), { c: k, st: 'bc', bc: k, t: .3, dich: null, cho: true }); }
let t = 0, dat = false; const chet = [], mat = [];
while (S.r[k].luot && t < B.danh + 5) {
  t += DT; T.datCong(S); const lu = S.r[k].luot; if (lu.m && !dat) { lu.m.atk *= +cong; dat = true; } const truoc = lu.vong?.t <= DT ? doi.map(h => [h, h.hp]) : [];
  T.buocThoSan(S, DT, R); BC.buocBC(S, DT, R, tuan); for (const [h, a] of truoc) if (a > h.hp) mat.push((a - h.hp) / T.chiSo(h).hp);
  for (const h of doi) if (h.chet && !chet.some(x => x[0] === h)) chet.push([h, t]);
}
const st = Object.values(X.st).reduce((a, b) => a + b, 0), so = x => +x.toFixed(4); mat.sort((a, b) => a - b);
console.log(JSON.stringify({ muc, thuong, nt: NT, ct: X4, chai, k, tt: +tt, hat: +hat, cong: +cong, tg: S.tg, st: so(st / 1e9), dps: so(st / B.danh / 1e9), luot: so(mau / st), chet: chet.map(([h, x]) => `${h.nghe} ${Math.round(x)}s`), mat: [.5, .9].map(p => so(mat[Math.floor(mat.length * p)] || 0)), ai: doi.map(h => `${h.nghe}${h.n2.i}${h.n3?.i ?? ''}${h.n4?.i ?? ''} ${so((X.st[h.id] || 0) / B.danh / 1e9)}`) }));
