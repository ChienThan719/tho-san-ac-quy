// Skin theo hướng nghề 2 → game/art/skin/<nghề>-<hướng>-<male|female>.webp và game/art/skin.js; kni-goc là kiếm, khiên của Hiệp sĩ chưa có nghề 2.
// Hình LPC tải về thietke/lpc/ (thiếu file nào tải file đó), tác giả ghi ra tools/art/goc/lpc-skin.json cho ghi-nguon.py. Chạy: node tools/art/cat-skin.mjs
// Mỗi ảnh có 3 nhóm lớp xếp dọc: sau lưng, giữa thân và đầu, trước cùng; mỗi nhóm 2 hàng (đi 9 khung, đánh). Thân, đầu, tóc lấy từ game/art/thosan để giữ màu da, tóc từng người.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '../playwright.mjs';
import { LOP } from '../../game/art/thosan.js';
const goc = new URL('../../', import.meta.url), KHO = 'https://raw.githubusercontent.com/LiberatedPixelCup/Universal-LPC-Spritesheet-Character-Generator/5062450da9533a28e24c80fb5da959af3c225b82/';
// {a} động tác, {g} male|female, {t} male|thin (dáng nữ của quần, giày, tay, vai). Lớp là [đường dẫn, màu nhuộm]; vũ khí là [đi sau, đi trước, đánh sau, đánh trước], gậy thêm 4 lớp của viên pha lê.
const quan = m => ['legs/pants/{t}/{a}', m], giay = m => ['feet/boots/basic/{t}/{a}', m], ao = m => ['torso/clothes/longsleeve/longsleeve/{g}/{a}', m], da = m => ['torso/armour/leather/{g}/{a}', m], vai = m => ['shoulders/pauldrons/{t}/{a}', m], tay = m => ['arms/hands/gloves/{t}/{a}', m];
const sat = (m, n = m) => [['legs/armour/plate/{t}/{a}', n], ['feet/armour/plate/{t}/{a}', n], ['torso/armour/plate/{g}/{a}', m], ['arms/armour/plate/{t}/{a}', n]];
const choang = (k, m) => ({ sau: [`cape/${k}/bg/{a}`, m], truoc: [`cape/${k}/fg/{a}`, m] }), vk = (p, m) => p.map(x => x && ['weapon/' + x, m]);
const giao = (k, c, m) => vk([`polearm/${k}/background/walk/${c}`, `polearm/${k}/foreground/walk/${c}`, `polearm/${k}/background/thrust/${c}`, `polearm/${k}/foreground/thrust/${c}`], m);
const gay1 = (k, c) => vk([`magic/${k}/universal/background/walk/${c}`, `magic/${k}/universal/foreground/walk/${c}`, `magic/${k}/thrust/background/${c}`, `magic/${k}/thrust/foreground/${c}`]);
const gay = (k, c, da) => [...gay1(k, c), ...gay1('crystal', da)];   // cán gậy và viên pha lê là hai lớp
const cung = (k, c) => vk([`ranged/bow/${k}/walk/background/${c}`, `ranged/bow/${k}/walk/foreground/${c}`, k === 'great' ? null : `ranged/bow/${k}/universal/background/shoot/${c}`, `ranged/bow/${k}/universal/foreground/shoot/${c}`]);
const kiem = c => vk([`sword/arming/universal/bg/walk/${c}`, `sword/arming/universal/fg/walk/${c}`, `sword/arming/attack_slash/bg/${c}`, `sword/arming/attack_slash/fg/${c}`]);
const dai = m => vk(['sword/longsword/universal_behind/walk/longsword', 'sword/longsword/walk/longsword', 'sword/longsword/attack_slash/behind/longsword', 'sword/longsword/attack_slash/longsword'], m);
// Áo dài: nữ mặc kimono, nam mặc áo khoác frock với váy choàng
const aoDai = (m, n) => [quan(n), giay(n), { nam: ['legs/skirts/plain/male/{a}', m], nu: ['dress/kimono/normal/universal/female/{a}', m] }, { nam: ['torso/clothes/longsleeve/longsleeve/male/{a}', n] }, { nam: ['torso/jacket/frock/male/{a}/gray', m], nu: ['dress/kimono/sleeves/universal/female/{a}', m] }];
const ong = ['quiver/{a}/quiver'], ten = [null, null, null, ['weapon/ranged/bow/arrow/shoot/arrow']];
const lua = choang('solid', '#e8702a'), xanhLa = choang('solid', '#3f8a4a'), trang = choang('solid', '#e6ebf5'), tim = choang('solid', '#4a2f6e'), rachDo = choang('tattered', '#a81624'), rachTim = choang('tattered', '#3d2a58'), do_ = choang('solid', '#b8281e');
const SKIN = {
  war: [
    { vk: kiem('steel'), haiTay: true, giua: [quan('#423c4e'), giay('#5c3a26'), ao('#b2282c'), da('#96683e')], tren: [['hat/cloth/bandana/adult/{a}', '#b2282c']] },
    { vk: dai('#ce343c'), sau: [rachDo.sau], giua: [...sat('#703c4c', '#5c4658'), rachDo.truoc, vai('#5c4658')] },
    { vk: vk(['blunt/mace/universal_behind/walk/mace', 'blunt/mace/walk/mace', 'blunt/mace/attack_slash/behind/mace', 'blunt/mace/attack_slash/mace']), giua: [quan('#7a5230'), giay('#4a3324'), da('#8a5632'), ['arms/bracers/{t}/{a}', '#b08a4a'], vai('#c09a58')], sau: [['hat/accessory/horns_upward/bg/adult/{a}']], tren: [['hat/helmet/barbarian/adult/{a}'], ['hat/accessory/horns_upward/fg/adult/{a}']], trum: true },
  ],
  arc: [
    { vk: cung('great', 'great'), ten, sau: [xanhLa.sau, ong], giua: [quan('#5a4630'), giay('#4a3324'), ao('#4f9a52'), da('#7a5a38'), xanhLa.truoc], tren: [['hat/cloth/hood/adult/{a}', '#357a40']], trum: true },
    { vk: cung('recurve', 'steel'), ten, sau: [ong], giua: [quan('#4a4038'), giay('#3a2c22'), ao('#c8b48a'), da('#6e5a44'), ['neck/scarf/{a}', '#3f7fb4']], tren: [['hat/headband/tied/adult/{a}', '#3f7fb4']] },
    { vk: cung('recurve', 'red'), ten, sau: [lua.sau, ong], giua: [quan('#6e2c22'), giay('#8a4a22'), ao('#f0d8a0'), da('#b8442a'), lua.truoc, ['shoulders/epaulets/{t}/{a}', '#ffc24a']], tren: [['hat/headband/thick/adult/{a}', '#ffb03a']] },
  ],
  mag: [
    { vk: gay('diamond', 'steel', 'blue'), sau: [trang.sau], giua: [...aoDai('#cfe4ff', '#5a7ab0'), trang.truoc], tren: [['hat/headband/thick/adult/{a}', '#4a8fe0']] },
    { vk: gay('gnarled', 'dark', 'purple'), sau: [rachTim.sau], giua: [...aoDai('#5a3f86', '#2c2238'), rachTim.truoc], tren: [['hat/cloth/hood/adult/{a}', '#4a3274']], trum: true },
    { vk: gay('loop', 'gold', 'red'), sau: [do_.sau], giua: [...aoDai('#d23a24', '#5a1c16'), do_.truoc, ['shoulders/epaulets/{t}/{a}', '#ffc24a']], tren: [['hat/magic/wizard/base/adult/{a}', '#d23a24']] },
  ],
  kni: [
    { vk: kiem('gold'), sau: [trang.sau], giua: [...sat('#f0ead8', '#e2c070'), trang.truoc, vai('#e8c04a')], tren: [['shield/heater/original/paint/fg/{a}', '#f2f0ea'], ['shield/heater/original/trim/fg/{a}', '#e8b83a']] },
    { vk: kiem('silver'), giua: [...sat('#c2ccd8', '#a8b4c4'), vai('#dce4ee')], tren: [['hat/helmet/armet/adult/{a}', '#ccd6e2'], ['shield/kite/{g}/{a}/kite_gray_gray']], trum: true },
    { vk: dai('#5a5468'), sau: [tim.sau], giua: [...sat('#3c3a48', '#34323e'), tim.truoc, vai('#4a4658')], tren: [['hat/helmet/greathelm/{g}/{a}', '#4c4a5a']], trum: true },
  ],
  ass: [
    { vk: vk(['polearm/halberd/behind/walk/halberd', 'polearm/halberd/walk/halberd', 'polearm/halberd/attack_thrust/behind/halberd', 'polearm/halberd/attack_thrust/halberd']), giua: [...sat('#8c98a8', '#6e7888'), vai('#a8543a')], tren: [['hat/helmet/legion/adult/{a}', '#9aa6b6'], ['hat/accessory/plumage_legion/adult/{a}', '#c23a2e']], trum: true },
    { vk: giao('spear', 'steel', '#625c70'), giua: [quan('#26242c'), giay('#1e1c22'), ao('#34313c'), da('#2c2a34'), tay('#26242c')], tren: [['hat/cloth/hood/adult/{a}', '#2e2b36'], ['neck/scarf/{a}', '#c02830']], trum: true },
    { vk: giao('dragonspear', 'silver'), giua: [...aoDai('#e8f4f0', '#3a9a94'), vai('#5ac4b8')], tren: [['hat/headband/tied/adult/{a}', '#3ab4a8']] },
  ],
};
const GOC = { kni: { vk: vk(['sword/longsword_alt/walk/behind/longsword_alt', 'sword/longsword_alt/walk/longsword_alt', 'sword/longsword_alt/slash/behind/longsword_alt', 'sword/longsword_alt/slash/longsword_alt']), tren: [['shield/round/{a}/brown']] } };
const DON = { war: ['slash', 6], kni: ['slash', 6], ass: ['thrust', 8], mag: ['thrust', 7], arc: ['shoot', 13] };   // Pháp sư nghề 2 chĩa gậy như Sát thủ đâm thương (bỏ khung cuối cho đủ 7), vì gậy LPC không có động tác vẫy
const taiAnh = async p => { const f = new URL('thietke/lpc/' + p, goc); if (!existsSync(f)) { const r = await fetch(KHO + p); if (!r.ok) throw new Error(r.status + ' ' + p); mkdirSync(dirname(fileURLToPath(f)), { recursive: true }); writeFileSync(f, Buffer.from(await r.arrayBuffer())); } return readFileSync(f); };

const dung = {}, viec = [];   // viec: mỗi ảnh gồm danh sách [nhóm 0–2, hàng, đường dẫn, màu, kiểu]
const them = (V, nhom, lop, a, g) => { if (!lop) return; const l = Array.isArray(lop) ? lop : lop[g === 'male' ? 'nam' : 'nu']; if (!l) return; const p = 'spritesheets/' + l[0].replaceAll('{a}', a).replaceAll('{g}', g).replaceAll('{t}', g === 'male' ? 'male' : 'thin') + '.png'; V.ds.push([nhom, a === 'walk' ? 0 : 1, p, l[1] || null]); dung[p] = 1; return V.ds.at(-1); };
for (const [nghe, i, s] of [...Object.entries(SKIN).flatMap(([k, v]) => v.map((s, i) => [k, i, s])), ...Object.entries(GOC).map(([k, s]) => [k, 'goc', s])]) for (const g of ['male', 'female']) {
  const V = { ten: `${nghe}-${i}-${g}`, nghe, i, g, n: DON[nghe][1], trum: s.trum, ds: [] };
  for (const a of ['walk', DON[nghe][0]]) {
    const o = a === 'walk' ? 0 : 2; for (const l of s.sau || []) them(V, 0, l, a, g);
    if (s.haiTay) for (const l of [s.vk[o], s.vk[o + 1]]) them(V, 0, l, a, g)?.push('trai');
    for (let q = o; q < s.vk.length; q += 4) them(V, 0, s.vk[q], a, g); for (const l of s.giua || []) them(V, 1, l, a, g); for (const l of s.tren || []) them(V, 2, l, a, g); for (let q = o + 1; q < s.vk.length; q += 4) them(V, 2, s.vk[q], a, g); them(V, 2, s.ten?.[o + 1], a, g);
  }
  viec.push(V);
}
const P = Object.keys(dung), loi = []; for (let i = 0; i < P.length; i += 12) await Promise.all(P.slice(i, i + 12).map(async p => { try { dung[p] = 'data:image/png;base64,' + (await taiAnh(p)).toString('base64'); } catch (e) { loi.push(e.message); } }));
if (loi.length) { console.error('Không tải được:\n' + loi.join('\n')); process.exit(1); }

const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { console.error(e); process.exit(1); });
const nguoi = Object.fromEntries(['war', 'arc', 'ass', 'kni'].flatMap(k => ['male', 'female'].map(g => [k + '_' + g, 'data:image/png;base64,' + readFileSync(new URL(`game/art/thosan/${k}_${g}.png`, goc)).toString('base64')])));
const kq = await p.evaluate(async ({ viec, dung, nguoi, LOP }) => {
  const nap = async u => { const i = new Image(); i.src = u; await i.decode(); return i; }, vai = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }, C = 256, nho = new Map(), anh = {}, ng = {};
  for (const k in dung) anh[k] = await nap(dung[k]); for (const k in nguoi) ng[k] = await nap(nguoi[k]);
  // hàng quay phải, nhuộm theo độ sáng
  const hang = (p, mau) => {
    const k = p + mau; if (nho.has(k)) return nho.get(k); const im = anh[p], s = im.height / 4, c = vai(im.width, s), g = c.getContext('2d'); g.drawImage(im, 0, -3 * s);
    if (mau) {
      const m = [1, 3, 5].map(i => parseInt(mau.slice(i, i + 2), 16)), d = g.getImageData(0, 0, c.width, s), a = d.data, sang = i => a[i] * .3 + a[i + 1] * .59 + a[i + 2] * .11, L = []; for (let i = 0; i < a.length; i += 4) if (a[i + 3]) L.push(sang(i));
      L.sort((x, y) => x - y); const den = Math.max(60, L[Math.floor(L.length * .93)] || 60); for (let i = 0; i < a.length; i += 4) if (a[i + 3]) { const q = sang(i) / den; for (let j = 0; j < 3; j++) a[i + j] = m[j] * Math.min(q, 1) + Math.max(0, q - 1) * 90 + (1 - Math.min(q, 1)) * 8; }
      g.putImageData(d, 0, 0);
    }
    nho.set(k, { c, s }); return nho.get(k);
  };
  const khung = new Map(), ra = [];
  for (const V of viec) {   // vẽ lên ô rộng 256 rồi cắt theo khung chung của cả nam và nữ
    const cot = Math.max(9, V.n), t = vai(cot * C, 6 * C), g = t.getContext('2d'); V.t = t; V.cot = cot;
    for (const [nhom, h, p, mau, kieu] of V.ds) { const { c, s } = hang(p, mau), n = h ? V.n : 9, le = (C - s) / 2; for (let f = 0; f < n; f++) { const trai = kieu === 'trai', q = trai ? h ? Math.max(0, f - 1) : f ? 1 + (f + 3) % 8 : 0 : f; g.drawImage(c, q * s, 0, s, s, f * C + le + (trai ? h ? 1 : 2 : 0), (nhom * 2 + h) * C + le + (trai ? h ? -5 : -2 : 0), s, s); } }
    const a = g.getImageData(0, 0, t.width, t.height).data, k = V.nghe + V.i, B = khung.get(k) || [96, 96, 160, 160];
    for (let y = 0; y < t.height; y++) for (let x = 0; x < t.width; x++) if (a[(y * t.width + x) * 4 + 3]) { const u = x % C, v = y % C; B[0] = Math.min(B[0], u); B[1] = Math.min(B[1], v); B[2] = Math.max(B[2], u + 1); B[3] = Math.max(B[3], v + 1); }
    khung.set(k, B);
  }
  const xem = Object.fromEntries(['male', 'female'].map(g => [g, vai(22 * 128, 16 * 112)]));
  for (const V of viec) {
    const [x0, y0, x1, y1] = khung.get(V.nghe + V.i), w = x1 - x0, h = y1 - y0, c = vai(V.cot * w, 6 * h), g = c.getContext('2d');
    for (let f = 0; f < V.cot; f++) for (let r = 0; r < 6; r++) g.drawImage(V.t, f * C + x0, r * C + y0, w, h, f * w, r * h, w, h);
    ra.push({ ten: V.ten, nghe: V.nghe, i: V.i, trum: V.trum, w, h, x: 96 - x0, y: 96 - y0, anh: c.toDataURL('image/webp', 1) });
    // ảnh xem thử: ghép đủ thân, đầu, tóc
    const e = xem[V.g].getContext('2d'), T = (V.nghe === 'mag' ? 'ass' : V.nghe) + '_' + V.g, dongX = V.i === 'goc' ? 15 : ['war', 'arc', 'mag', 'kni', 'ass'].indexOf(V.nghe) * 3 + V.i; e.fillStyle = '#5a6e50'; e.fillRect(0, dongX * 112, e.canvas.width, 112);
    for (let r = 0; r < 2; r++) for (let f = 0; f < (r ? V.n : 9); f++) {
      const X = (r ? 9 + f : f) * 128, Y = dongX * 112, nh = n => { e.save(); e.beginPath(); e.rect(X, Y, 128, 112); e.clip(); e.drawImage(V.t, f * C, (n * 2 + r) * C, C, C, X - 64, Y - 80, C, C); e.restore(); }, nl = n => { const q = LOP[T][n][1]; e.drawImage(ng[T], f * 64, q * 192 + r * 64, 64, 64, X + 32, Y + 16, 64, 64); };
      nh(0); nl('body0'); if (V.i === 'goc') for (const n of ['pant0', 'arm0', 'glv1']) nl(n); nh(1); nl('head0'); if (!V.trum) nl('hair0'); nh(2);
    }
  }
  return { ra, xem: Object.fromEntries(Object.entries(xem).map(([k, c]) => [k, c.toDataURL()])) };
}, { viec, dung, nguoi, LOP });
await b.close();

mkdirSync(new URL('game/art/skin/', goc), { recursive: true }); let tong = 0; const S = {};
for (const { ten: t, nghe, i, anh, trum, ...k } of kq.ra) { const d = Buffer.from(anh.split(',')[1], 'base64'); writeFileSync(new URL(`game/art/skin/${t}.webp`, goc), d); tong += d.length; (S[nghe] ||= {})[i] = { ...k, ...(trum ? { trum: 1 } : {}) }; }
writeFileSync(new URL('game/art/skin.js', goc), `// Tạo tự động bởi tools/art/cat-skin.mjs. SKIN[nghề][hướng nghề 2]: w, h cỡ một khung; x, y chỗ của ô 64 × 64 trong khung; trum: mũ trùm kín nên không vẽ tóc.\nexport const SKIN = ${JSON.stringify(S)};\n`);
mkdirSync(new URL('test/anh/', goc), { recursive: true }); for (const g in kq.xem) writeFileSync(new URL(`test/anh/skin-${g}.png`, goc), Buffer.from(kq.xem[g].split(',')[1], 'base64'));

// Tác giả và giấy phép từng lớp, theo CREDITS.csv của bộ LPC
const csv = (await taiAnh('CREDITS.csv')).toString('utf8'), hang = []; { let o = '', d = [], q = false; for (const c of csv) if (c === '"') q = !q; else if (c === ',' && !q) { d.push(o.trim()); o = ''; } else if (c === '\n' && !q) { d.push(o.trim()); hang.push(d); d = []; o = ''; } else o += c; }
const timTG = p => { let s = p.replace('spritesheets/', ''); const r = hang.find(d => d[0] === s) || hang.find(d => d[0] === s.replace(/\/[^/]+\.png$/, '.png')); if (r) return r; const m = s.split('/'); for (let n = m.length - 1; n > 1; n--) { const t = hang.find(d => d[0].startsWith(m.slice(0, n).join('/') + '/')); if (t) return t; } };
const N = {}; for (const f of P) { const r = timTG(f); if (!r) { console.error('Không thấy tác giả của', f); process.exit(1); } const bo = f.split('/').slice(1, 4).filter(x => !/^(walk|slash|thrust|shoot|male|female|thin|adult|bg|fg|universal|\w+\.png)$/.test(x)).join('/'), k = r[2] + '|' + r[3]; (N[k] ||= { tg: r[2].split(',').map(x => x.trim()).join(', '), gp: r[3].split(',').map(x => x.trim()).join(' / '), bo: new Set() }).bo.add(bo); }
writeFileSync(new URL('tools/art/goc/lpc-skin.json', goc), JSON.stringify(Object.values(N).map(n => ({ ...n, bo: [...n.bo].sort() })), null, 1) + '\n');
console.log(kq.ra.length, 'ảnh', tong >> 10, 'KB;', P.length, 'file LPC;', Object.keys(N).length, 'nhóm tác giả'); for (const k in S) console.log(k, JSON.stringify(S[k]));
