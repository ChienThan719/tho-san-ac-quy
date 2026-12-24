// Đo Quỷ Vây Thành bằng luật thật của game: một đội tự chia cổng rồi giữ một đêm ở từng mức.
// node tools/do-vay.mjs [mức đội|all] [từ mức] [tới mức] [bước] [số đêm mỗi mức] ; CAP=<cấp cổng>. Mặc định đo quanh mức game tự chọn.
// In ra: mức game tự chọn, rồi mỗi mức: số đêm giữ đủ, số cổng giữ được trung bình, máu cổng còn, số người gục, giây đánh xong.
const g = new URL('../game/', import.meta.url).href;
const [T, TB, D, L, V, TG, N, BC] = await Promise.all(['logic/thosan.js', 'logic/trangbi.js', 'data/trangbi.js', 'logic/luu.js', 'logic/vaythanh.js', 'logic/thoigian.js', 'logic/san.js', 'logic/bicanh.js'].map(f => import(g + f)));
const NG = ['war', 'arc', 'mag', 'kni', 'ass'], CONG = ['atk', 'aspd', 'cdmg', 'stBoss', 'crit'], NC = ['hp', 'sat', 'mood', 'sta'];
// so: số người; k, vk: khu của giáp và vũ khí; b: bậc; n: tới nghề mấy
export const M = {
  c10: { so: 6, tg: 0, cap: 10 }, c30: { so: 8, tg: 0, cap: 30, k: 'rung', b: 0, en: 5 }, c60: { so: 10, tg: 0, cap: 60, k: 'dam', b: 0, en: 8 }, c100: { so: 12, tg: 0, cap: 100, k: 'nui', b: 0, en: 10 },
  tg2: { so: 14, tg: 2, cap: 100, k: 'nui', b: 2, en: 12, sao: 2 }, tg5: { so: 16, tg: 5, cap: 100, k: 'nui', b: 5, en: 15, sao: 5 }, tg7: { so: 18, tg: 7, cap: 100, k: 'thu', b: 6, en: 20, sao: 5, n: 2, th: 5 },
  tg9: { so: 18, tg: 9, cap: 100, k: 'nguyet', b: 7, en: 20, sao: 5, n: 3, th: 5, ng: 1 }, tg10: { so: 18, tg: 10, cap: 100, k: 'nguyet', vk: 'diet', b: 7, en: 20, sao: 5, n: 4, th: 5, ng: 1 },
};
const rnd = s => () => (s = s * 16807 % 2147483647) / 2147483647;
export function doi(m, hat) {
  const R = rnd(hat * 7919 + 13), S = L.banMoi(); S.da = 1e6; S.ct.hall = 7; for (let i = 0; i < 2; i++) T.trieuHoi(S, 10, R); S.den = 1e12; S.gio = 100; S.tuHoc = false; S.tg = m.tg; S.ct.altar = Math.min(5, 1 + m.tg); if (m.ng) S.ng.cao = Array.from({ length: S.tg }, () => 50); T.datCong(S);
  S.thoSan = S.thoSan.slice(0, m.so); S.bc = S.dt = null; let id = 1e4;
  S.thoSan.forEach((h, i) => {
    const kn = Math.min(1, m.cap / 100); Object.assign(h, { o: 'tran', nghe: NG[(i + hat) % 5], sao: m.sao || 0, cap: m.cap, tb: {}, kn: [1 + Math.round(9 * kn), 1 + Math.round(4 * kn), 1 + Math.round(9 * kn)], vang: 0 });
    if (m.n > 1) h.n2 = { i: (i + hat) % 3, cap: 30 }; if (m.n > 2) h.n3 = { i: (i * 2 + hat) % 3, cap: 30 }; if (m.n > 3) h.n4 = { i: (i + hat) % 2, cap: Array(7).fill(10), chon: Array(7).fill(0) };
    if (m.k) for (const o in D.O_TB) { if (D.KHONG_REN[o]) continue; const w = o === 'wpn', kk = w ? m.vk || m.k : m.k, cu = ['rung', 'dam', 'nui'].includes(kk), it = { id: id++, k: kk, o, l: w || cu ? 'cong' : 'tuy', ...(w ? { n: h.nghe } : {}), b: D.KHU_TB[kk].bac || m.b, q: 2, en: m.en, th: m.th || 0 }; if (it.l === 'tuy') it.d = [...CONG]; it.p = TB.dongCua(it).map(d => (d[1] + d[2]) / 2); h.tb[o] = it; }
  });
  S.thoSan.forEach(h => { const c = T.chiSo(h); for (const x of NC) h[x] = c[x]; }); return { S, R };
}
export function dem(m, muc, hat, cap = 0) {
  const { S, R } = doi(m, hat); S.vt.cap = [cap, cap, cap, cap]; if (muc) S.vt.muc = S.vt.cao = muc; N.luc(S); BC.tuanMoi(S, BC.tuanCua(Date.now())); S.bc.tat = true; if (S.tg >= 10) { BC.songLai(S); S.dt.tat = true; } T.buocTran(S, .1, R); S.thoSan.forEach((h, i) => { Object.assign(h.r, { x: 1400 + (i % 5 - 2) * 40, y: 960, st: 'ranh', t: 3 }); });
  S.gio = TG.TOI - .1; T.buocTran(S, .1, R); S.gio += .1; T.buocTran(S, .1, R); if (!S.r.vt) throw new Error('chưa vào đêm'); const vao = S.r.vt.muc, thap = S.r.vt.cong; let t = 0, guc = 0; const chet = new Set();
  while (S.r.vt && t < 400) { t += .05; S.gio += .05; T.buocTran(S, .05, R); for (const h of S.thoSan) if (h.chet && !chet.has(h.id)) { chet.add(h.id); guc++; } else if (!h.chet) chet.delete(h.id); }
  const k = S.vt.kq; return { vao, giu: k.giu.filter(x => x).length, mau: k.mau.reduce((a, b) => a + b, 0) / 4, guc, t, tong: k.tong, moi: k.moi };
}
if (process.argv[1]?.endsWith('do-vay.mjs')) {
  const [ai = 'all', tu, toi, buoc = 4, dem0 = 3] = process.argv.slice(2), cap = +(process.env.CAP || 0);
  for (const ten of ai === 'all' ? Object.keys(M) : [ai]) {
    const vua = dem(M[ten], 0, 1).vao; console.log(`${ten}: ${M[ten].so} người, mức game tự chọn ${vua}`);
    for (let x = tu ? +tu : Math.max(1, vua - 8); x <= (toi ? +toi : vua + 24); x += +buoc) { const K = Array.from({ length: +dem0 }, (_, i) => dem(M[ten], x, i + 1, cap)), tb = f => K.reduce((a, k) => a + f(k), 0) / K.length; console.log(`  mức ${x}: đủ 4 cổng ${K.filter(k => k.giu === 4).length}/${K.length}, giữ ${tb(k => k.giu).toFixed(1)}, máu cổng ${Math.round(tb(k => k.mau) * 100)}%, gục ${tb(k => k.guc).toFixed(1)}, xong sau ${Math.round(tb(k => k.t))} giây, hạ ${Math.round(tb(k => k.tong))}`); }
  }
}
