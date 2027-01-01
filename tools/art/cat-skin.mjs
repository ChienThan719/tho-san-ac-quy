// Skin theo nghề 2, 3, 4 → game/art/skin/<nghề>-<khóa>-<male|female>.png (nam nữ giống nhau thì chỉ một file, không có đuôi) và game/art/skin.js. Khóa: 0–2 là bộ của hướng nghề 2, b0–b2 là món thêm của nhánh nghề 3 (b1-0… là món riêng cho từng bộ), c0–c1 của hướng nghề 4, goc là kiếm, khiên của Hiệp sĩ chưa có nghề 2.
// Hình LPC tải về thietke/lpc/ (thiếu file nào tải file đó), tác giả ghi ra tools/art/goc/lpc-skin.json cho ghi-nguon.py. Chạy: node tools/art/cat-skin.mjs, xem thử: node tools/art/xem-skin.mjs
// Mỗi ảnh có 4 nhóm lớp xếp dọc: sau lưng (sau), giữa thân và đầu (giua), mũ (tren), trước cùng (truoc); mỗi nhóm 2 hàng (đi 9 khung, đánh). Thân, đầu, tóc lấy từ game/art/thosan để giữ màu da, tóc từng người.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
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
    { vk: vk(['blunt/mace/universal_behind/walk/mace', 'blunt/mace/walk/mace', 'blunt/mace/attack_slash/behind/mace', 'blunt/mace/attack_slash/mace']), giua: [quan('#7a5230'), giay('#4a3324'), da('#8a5632'), ['arms/bracers/{t}/{a}', '#b08a4a'], vai('#c09a58')], tren: [['hat/accessory/horns_upward/bg/adult/{a}'], ['hat/helmet/barbarian/adult/{a}'], ['hat/accessory/horns_upward/fg/adult/{a}']], trum: true },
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
    { vk: kiem('gold'), sau: [trang.sau], giua: [...sat('#f0ead8', '#e2c070'), trang.truoc, vai('#e8c04a')], khien: [['shield/heater/original/paint/fg/{a}', '#f2f0ea'], ['shield/heater/original/trim/fg/{a}', '#e8b83a']] },
    { vk: kiem('silver'), giua: [...sat('#c2ccd8', '#a8b4c4'), vai('#dce4ee')], tren: [['hat/helmet/armet/adult/{a}', '#ccd6e2']], khien: [['shield/kite/{g}/{a}/kite_gray_gray']], trum: true },
    { vk: dai('#5a5468'), sau: [tim.sau], giua: [...sat('#3c3a48', '#34323e'), tim.truoc, vai('#4a4658')], tren: [['hat/helmet/greathelm/{g}/{a}', '#4c4a5a']], trum: true },
  ],
  ass: [
    { vk: vk(['polearm/halberd/behind/walk/halberd', 'polearm/halberd/walk/halberd', 'polearm/halberd/attack_thrust/behind/halberd', 'polearm/halberd/attack_thrust/halberd']), giua: [...sat('#8c98a8', '#6e7888'), vai('#a8543a')], tren: [['hat/helmet/legion/adult/{a}', '#9aa6b6'], ['hat/accessory/plumage_legion/adult/{a}', '#c23a2e']], trum: true },
    { vk: giao('spear', 'steel', '#625c70'), giua: [quan('#26242c'), giay('#1e1c22'), ao('#34313c'), da('#2c2a34'), tay('#26242c')], tren: [['hat/cloth/hood/adult/{a}', '#2e2b36']], truoc: [['neck/scarf/{a}', '#c02830']], trum: true },
    { vk: giao('dragonspear', 'silver'), giua: [...aoDai('#e8f4f0', '#3a9a94'), vai('#5ac4b8')], tren: [['hat/headband/tied/adult/{a}', '#3ab4a8']] },
  ],
};
const GOC = { kni: { vk: vk(['sword/longsword_alt/walk/behind/longsword_alt', 'sword/longsword_alt/walk/longsword_alt', 'sword/longsword_alt/slash/behind/longsword_alt', 'sword/longsword_alt/slash/longsword_alt']), khien: [['shield/round/{a}/brown']] } };
// Món thêm, đeo chồng lên bộ nghề 2. '@…' là hình tự vẽ (xem VE), kiemKhi nhuộm lại vũ khí của bộ, boMu là các bộ nghề 2 phải bỏ mũ, trum là mũ mới che tóc.
const vaiTo = m => ['shoulders/mantal/{t}/{a}', m], sung = (k, m) => ['bg', 'fg'].map(x => [`hat/accessory/horns_${k}/${x}/adult/{a}`, m]), canh = (k, m) => ({ sau: [[`body/wings/${k}/adult/bg/{a}/${m[0]}`, m[1]]], giua: [[`body/wings/${k}/adult/fg/{a}/${m[0]}`, m[1]]] });
const aoChoang = (m, o) => ({ sau: [['@choang', m, o]] }), vong = (a, b = a) => ({ vong: true, sau: [['@vong', a, { b, nua: 0 }]], truoc: [['@vong', a, { b, nua: 1 }]] }), mien = m => [['hat/formal/crown/adult/{a}/gold', m]];
const MON3 = {
  war: [aoChoang('#c42234', { vien: '#f0c04a' }), { kiemKhi: '#a4e2ff' }, { sau: [['@khanBay', '#3fb89c']], giua: [['neck/scarf/{a}', '#3fb89c']] }],
  arc: [{ boMu: [0, 1, 2], tren: [['hat/cloth/leather_cap/adult/{a}/green'], ['hat/cloth/leather_cap/feather/adult/{a}/red']] }, { tren: [['@matNa', '#5cb838']], truoc: [['neck/scarf/{a}', '#5cb838']] }, { tren: [vaiTo('#4a4060')] }],
  mag: [{ tren: [vaiTo('#c08a50')] }, { tren: sung('downward', '#b03040') }, aoChoang('#7a3ab0', { rach: true })],
  kni: [{ tren: [vaiTo('#8fb0dc')] }, aoChoang('#eab83a', { vien: '#fff0b8' }), { boMu: [0, 1, 2], trum: true, tren: [['hat/cloth/hood/adult/{a}', '#34303c']] }],
  ass: [{ tren: [vaiTo('#d8a43c')] }, aoChoang('#6f97a0', { rach: true }), { tren: [vaiTo('#c8382c'), ...sung('downward', '#f0b040')] }],
};
const MON4 = {
  war: [vong('#ffd45a'), { tren: mien() }],
  arc: [canh('feathered', ['raven', '#3c3a4c']), canh('feathered', ['white', '#fff2c0'])],
  mag: [vong('#5ab8ff'), vong('#ff7a3a', '#7fdcff')],
  kni: [canh('feathered', ['white']), { tren: [['@haoQuang', '#ffe27a']] }],
  ass: [{ boMu: [0], tren: mien('#6a4a9a') }, { ...canh('bat', ['black']), boMu: [0, 1, 2], trum: true, tren: [['hat/cloth/hood/adult/{a}', '#2a2632']] }],
};
// Ngoại trang (đợt 21b, data/ngoaitrang.js): tám bộ theo thứ tự BO_NT. Mỗi ảnh có đủ 5 động tác vì nghề nào cũng mặc được: ao trang phục, pk phụ kiện (dau: đội lên đầu nên thay mũ của nghề), kh khiên (nhóm 0 đeo lưng, nhóm 3 cầm tay cho Hiệp sĩ)
const AO = [
  { giua: [...sat('#a9b1bb', '#8a929c'), vai('#b8c0ca'), ['torso/waist/belt_leather/{g}/{a}', '#7a4a28']] },
  { giua: [quan('#5a4630'), giay('#4a3324'), ao('#4f8f3c'), da('#7a5230'), vai('#3f6e30')] },
  { giua: [quan('#b89a66'), giay('#7a5230'), ao('#e6cf9c'), da('#b08850'), ['torso/waist/sash/{g}/{a}', '#a8452e'], ['neck/scarf/{a}', '#e6cf9c']] },
  { giua: [...aoDai('#a4daf6', '#5f8fc0'), vaiTo('#f2faff'), ['torso/waist/sash/{g}/{a}', '#4a86c0']] },
  { giua: [...aoDai('#f7a8c6', '#b8567e'), ['torso/waist/sash/{g}/{a}', '#c23f74']] },
  { sau: [['@choang', '#3a3468', { vien: '#8a72d8' }]], giua: [quan('#26233a'), giay('#1c1a28'), ao('#3a3654'), da('#26233a'), ['shoulders/epaulets/{t}/{a}', '#6a5aa8']] },
  { giua: [...aoDai('#fbf6e6', '#d9b860'), ['torso/waist/sash/{g}/{a}', '#e0b23c'], ['shoulders/epaulets/{t}/{a}', '#f0c850']] },
  { sau: [['@choang', '#7a1a14', { rach: true }]], giua: [...sat('#c2301e', '#4a2428'), vai('#e04a24')] },
];
const PK = [
  { dau: true, trum: true, tren: [['hat/helmet/armet/adult/{a}', '#aab2bc'], ['hat/accessory/plumage/adult/{a}', '#d02c20']] },
  { dau: true, trum: true, tren: [['hat/cloth/hood/adult/{a}', '#4a8a38']] },
  { dau: true, tren: [['hat/cloth/bandana2/adult/{a}', '#a8452e']], truoc: [['neck/scarf/{a}', '#a8452e']] },
  { dau: true, tren: [['hat/formal/crown/adult/{a}/gold', '#8fdcff']] },
  { dau: true, tren: [['@hoa', '#f7a0c2']] },
  canh('bat', ['black', '#4a4078']),
  { ...canh('feathered', ['white']), tren: [['@haoQuang', '#ffe27a']] },
  { dau: true, tren: sung('upward', '#d8402a') },
];
const KH = PK.map((_, i) => ({ sau: [['@khienLung', i]], truoc: [['@khienTay', i]] })), KHIEN_MAU = 'shield/round/{a}/brown';   // khiên cầm tay đặt đúng chỗ chiếc khiên tròn của bộ LPC
const DT_NT = [['walk', 9, 'war'], ['slash', 6, 'war'], ['thrust', 8, 'ass'], ['shoot', 13, 'arc'], ['spellcast', 7, 'mag']];   // [động tác, số khung, lấy đầu của nghề nào]
const DON = { war: ['slash', 6], kni: ['slash', 6], ass: ['thrust', 8], mag: ['thrust', 7], arc: ['shoot', 13] };   // Pháp sư nghề 2 chĩa gậy như Sát thủ đâm thương (bỏ khung cuối cho đủ 7), vì gậy LPC không có động tác vẫy
const taiAnh = async p => { const f = new URL('thietke/lpc/' + p, goc); if (!existsSync(f)) { const r = await fetch(KHO + p); if (!r.ok) throw new Error(r.status + ' ' + p); mkdirSync(dirname(fileURLToPath(f)), { recursive: true }); writeFileSync(f, Buffer.from(await r.arrayBuffer())); } return readFileSync(f); };

const dung = {}, viec = [];   // viec: mỗi ảnh gồm danh sách [nhóm 0–3, hàng, đường dẫn hoặc tên hình tự vẽ, màu, kiểu hoặc tùy chọn]
const them = (V, nhom, lop, r, g) => { if (!lop) return; const a = V.hg[r][0], l = Array.isArray(lop) ? lop : lop[g === 'male' ? 'nam' : 'nu']; if (!l) return; if (l[0][0] === '@') { if (l[0] !== '@khienTay') return V.ds.push([nhom, r, l[0], l[1], l[2]]); if (r > 1) return; const k = 'spritesheets/' + KHIEN_MAU.replace('{a}', a) + '.png'; dung[k] = 1; return V.ds.push([nhom, r, l[0], l[1], k]); } const p = 'spritesheets/' + l[0].replaceAll('{a}', a).replaceAll('{g}', g).replaceAll('{t}', g === 'male' ? 'male' : 'thin') + '.png'; V.ds.push([nhom, r, p, l[1] || null]); dung[p] = 1; return V.ds.at(-1); };
const moi = (B, t) => Object.entries(B).flatMap(([k, v]) => v.map((s, i) => [k, t + i, s])), mon3 = moi(MON3, 'b').flatMap(([k, t, s]) => s.kiemKhi ? SKIN[k].map((x, i) => [k, t + '-' + i, { vk: x.vk.map(y => y && [y[0], s.kiemKhi]), haiTay: x.haiTay, quang: true }]) : [[k, t, s]]);
// vũ khí (v…) và khiên (k…) của bộ nghề 2 để ảnh riêng, vì ngoại trang đổi được từng thứ
const tach = ([k, i, { vk, ten, haiTay, khien, ...s }]) => [[k, i, s], [k, 'v' + i, { vk, ten, haiTay, le: 3 }], [k, 'k' + i, { truoc: khien }]];
for (const [nghe, i, s] of [...[...moi(SKIN, ''), ...Object.entries(GOC).map(([k, s]) => [k, 'goc', s])].flatMap(tach), ...mon3, ...moi(MON4, 'c'), ...moi({ nt: AO }, 'ao'), ...moi({ nt: PK }, 'pk'), ...moi({ nt: KH }, 'kh')]) for (const g of ['male', 'female']) {
  const dau = nghe === 'mag' ? 'ass' : nghe, V = { ten: `${nghe}-${i}-${g}`, nghe, i, g, hg: nghe === 'nt' ? DT_NT : [['walk', 9, dau], [...DON[nghe], dau]], cot: nghe === 'nt' ? 13 : Math.max(9, DON[nghe][1]), le: s.le || 0, trum: s.trum, boMu: s.boMu, dau: s.dau, vong: s.vong, quang: s.quang, ds: [] }, vk = s.vk || [];
  V.hg.forEach((_, r) => {
    const o = r ? 2 : 0; for (const l of s.sau || []) them(V, 0, l, r, g);
    if (s.haiTay) for (const l of [vk[o], vk[o + 1]]) them(V, 0, l, r, g)?.push('trai');
    for (let q = o; q < vk.length; q += 4) them(V, 0, vk[q], r, g); for (const l of s.giua || []) them(V, 1, l, r, g); for (const l of s.tren || []) them(V, 2, l, r, g); for (const l of s.truoc || []) them(V, 3, l, r, g); for (let q = o + 1; q < vk.length; q += 4) them(V, 3, vk[q], r, g); them(V, 3, s.ten?.[o + 1], r, g);
  });
  if (V.ds.length) viec.push(V);
}
const P = Object.keys(dung), loi = []; for (let i = 0; i < P.length; i += 12) await Promise.all(P.slice(i, i + 12).map(async p => { try { dung[p] = 'data:image/png;base64,' + (await taiAnh(p)).toString('base64'); } catch (e) { loi.push(e.message); } }));
if (loi.length) { console.error('Không tải được:\n' + loi.join('\n')); process.exit(1); }

const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => { console.error(e); process.exit(1); });
const nguoi = Object.fromEntries(['war', 'arc', 'ass', 'kni', 'mag'].flatMap(k => ['male', 'female'].map(g => [k + '_' + g, 'data:image/png;base64,' + readFileSync(new URL(`game/art/thosan/${k}_${g}.png`, goc)).toString('base64')])));
const icon = [1, 2].map(i => 'data:image/webp;base64,' + readFileSync(new URL(`game/art/icon-ngoaitrang${i}.webp`, goc)).toString('base64'));
const kq = await p.evaluate(async ({ viec, dung, nguoi, LOP, icon }) => {
  const nap = async u => { const i = new Image(); i.src = u; await i.decode(); return i; }, vai = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }, C = 256, nho = new Map(), anh = {}, ng = {};
  for (const k in dung) anh[k] = await nap(dung[k]); for (const k in nguoi) ng[k] = await nap(nguoi[k]); const IC = await Promise.all(icon.map(nap));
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
  // khung bao và điểm ảnh của đầu trong từng khung hình, để hình tự vẽ bám theo người
  const dau = new Map(), layDau = (V, h, f) => {
    const T = V.hg[h][2] + '_' + V.g; h = Math.min(h, 1); const k = T + h + f; if (dau.has(k)) return dau.get(k); const c = vai(64, 64), x = c.getContext('2d'); x.drawImage(ng[T], f * 64, LOP[T].head0[1] * 192 + h * 64, 64, 64, 0, 0, 64, 64);
    const a = x.getImageData(0, 0, 64, 64).data, m = { L: 64, T: 64, R: 0, B: 0, a }; for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (a[(y * 64 + x) * 4 + 3]) { m.L = Math.min(m.L, x); m.R = Math.max(m.R, x); m.T = Math.min(m.T, y); m.B = Math.max(m.B, y); }
    dau.set(k, m); return m;
  };
  // k < 1 là tối đi, k > 1 là sáng lên
  const mauK = (m, k) => { const v = [1, 3, 5].map(i => parseInt(m.slice(i, i + 2), 16)); return 'rgb(' + v.map(x => Math.round(k < 1 ? x * k : x + (255 - x) * (k - 1))).join() + ')'; };
  // cham(x, y, màu, độ đục) tô 1 điểm ảnh trong ô 64 × 64; h hàng, f khung, m đầu
  const VE = {
    '@choang': (cham, m, h, f, mau, { vien, rach } = {}) => {
      const x0 = m.L + 9, y0 = m.B - 3, day = 59, lac = h ? [2, 3, 6, 8, 7, 5, 4, 3][Math.min(7, f)] : f ? 5 + Math.round(1.6 * Math.sin(f * 1.571)) : 1, ho = [0, 4, 1, 6, 2, 0, 5, 2, 7, 1, 3], trai = y => { const u = (y - y0) / (day - y0); return Math.round(x0 - 9 - (h || f ? 7 : 4) * u ** .75 - lac * u * u + .9 * Math.sin(u * 6 + f * 1.571) * u); };
      for (let x = 0; x < 48; x++) for (let y = y0; y <= day; y++) { const l = trai(y), d = rach ? day - ho[(x + 3) % 11] : day; if (x < l || x > x0 + 8 || y > d) continue; const u = (y - y0) / (day - y0), nep = Math.floor((x - l + 40) / 3) % 3, bien = x === l || y === d || rach && (y > day - ho[(x + 2) % 11] || y > day - ho[(x + 4) % 11]); cham(x, y, bien ? mauK(mau, .3) : vien && y > d - 3 ? mauK(vien, y === d - 1 ? .8 : 1) : mauK(mau, [1.08, .86, .68][nep] * (1 - u * .12))); }
    },
    '@khanBay': (cham, m, h, f, mau) => {
      const bay = h || f; for (const [doc, dai] of [[0, 17], [3, 13]]) for (let i = 0; i < dai; i++) { const s = Math.sin(i * .5 - f * 1.4 + doc) * (i / dai) * 2.4, x = Math.round(bay ? m.L + 7 - i : m.L + 5 - i * .45), y = Math.round(bay ? m.B - 3 + doc + i * .18 + s : m.B - 2 + doc * .5 + i), r = i > dai - 3 ? 1 : 2; for (let j = -r; j <= r; j++) cham(bay ? x : x + j, bay ? y + j : y, Math.abs(j) === r || i === dai - 1 ? mauK(mau, .32) : mauK(mau, j < 0 ? 1.15 : .85)); }
    },
    '@matNa': (cham, m, h, f, mau) => { for (let y = m.T + 17; y <= m.B; y++) for (let x = m.L + 9; x <= m.R; x++) { const i = (y * 64 + x) * 4, a = m.a; if (!a[i + 3]) continue; const s = (a[i] * .3 + a[i + 1] * .59 + a[i + 2] * .11) / 215; cham(x, y, y === m.T + 17 ? mauK(mau, .35) : mauK(mau, Math.max(.18, Math.min(1.1, s)))); } },
    '@haoQuang': (cham, m, h, f, mau) => { const cx = (m.L + m.R) / 2 - .5, cy = m.T - 6; for (let y = cy - 5; y <= cy + 5; y++) for (let x = Math.floor(cx - 13); x <= cx + 13; x++) { const d = Math.hypot((x - cx) / 9.5, (y - cy) / 3); if (Math.abs(d - 1) < .2) cham(x, y, y > cy ? mauK(mau, 1.5) : mau); else if (Math.abs(d - 1) < .42) cham(x, y, mau, .35); } },
    '@vong': (cham, m, h, f, mau, { b, nua }) => {
      const cx = 31.5, cy = 60; for (let y = 48; y <= 72; y++) if (nua === +(y >= cy)) for (let x = 4; x < 60; x++) { const d = Math.hypot((x - cx) / 21, (y - cy) / 7), k = x < cx ? mau : b, q = (Math.atan2((y - cy) * 3, x - cx) + 6.283 + f * .35) % .785; if (Math.abs(d - 1) < .075) cham(x, y, mauK(k, q < .25 ? 1.75 : 1.2)); else if (Math.abs(d - .72) < .05) cham(x, y, k, q < .4 ? .85 : .25); else if (Math.abs(d - 1) < .2) cham(x, y, k, .4); else if (d < 1) cham(x, y, k, .14); }
      for (let i = 0; i < 8; i++) if (i % 2 === nua) { const x = Math.round(cx + 19 * Math.cos(i * 2.4)), len = (f * 5 + i * 9) % 30, y = cy - 1 - len, k = x < cx ? mau : b, o = 1 - len / 34; cham(x, y, mauK(k, 1.6), o); cham(x, y + 1, k, o); cham(x, y + 2, k, o * .5); if (i % 3 === 0) { cham(x - 1, y + 1, k, o * .6); cham(x + 1, y + 1, k, o * .6); } }
    },
  };
  VE['@hoa'] = (cham, m, h, f, mau) => { const H = ['.aa.aa.', 'aabaaba', '.abcba.', 'aabaaba', '.aa.aa.'], ve = (x0, y0, S) => S.forEach((d, y) => [...d].forEach((c, x) => c !== '.' && cham(x0 + x, y0 + y, c === 'a' ? mau : c === 'b' ? mauK(mau, 1.55) : '#ffd45a'))), x = m.L + 2, y = m.T + 7; for (let i = 0; i < 11; i++) cham(x + 1 + i, y + 8 - Math.round(i * .8), '#6b4630'); for (const [i, j] of [[-1, 0], [7, 0], [3, -1], [3, 5]]) cham(x + i, y + j, mauK(mau, .5)); ve(x, y, H); ve(x + 7, y - 4, ['.a.a.', 'abcba', '.a.a.']); cham(x - 1, y + 8, mau); cham(x, y + 9, mauK(mau, 1.4)); };
  // khiên của ngoại trang: thu nhỏ từ icon Gemini, mép cắt gọn cho hợp hình pixel
  const khienNho = (i, w, h) => { const c = vai(w, h), g = c.getContext('2d'), im = IC[i >> 2], o = im.width / 4; g.imageSmoothingQuality = 'high'; g.drawImage(im, 3 * o + o * .06, (i % 4) * o + o * .06, o * .88, o * .88, 0, 0, w, h); const d = g.getImageData(0, 0, w, h); for (let p = 3; p < d.data.length; p += 4) d.data[p] = d.data[p] > 110 ? 255 : 0; g.putImageData(d, 0, 0); return c; };
  const bao = new Map(), baoKhien = (p, f) => { const k = p + f; if (bao.has(k)) return bao.get(k); const { c } = hang(p, null), a = c.getContext('2d').getImageData(f * 64, 0, 64, 64).data, B = [64, 64, 0, 0]; for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) if (a[(y * 64 + x) * 4 + 3]) { B[0] = Math.min(B[0], x); B[1] = Math.min(B[1], y); B[2] = Math.max(B[2], x + 1); B[3] = Math.max(B[3], y + 1); } bao.set(k, B); return B; };
  const veKhien = (g, V, ten, i, p, h, f, x, y) => { if (ten === '@khienLung') { const m = layDau(V, h, f); g.drawImage(khienNho(i, 17, 26), x + m.L - 8, y + m.B - 5); return; } const [a, b, c, d] = baoKhien(p, f); if (c > a) g.drawImage(khienNho(i, c - a + 2, d - b + 3), x + a - 1, y + b - 1); };
  const khung = new Map(), ra = [];
  for (const V of viec) {   // vẽ lên ô rộng 256 rồi cắt theo khung chung của cả nam và nữ
    const { cot, hg } = V, R = hg.length, t = vai(cot * C, 4 * R * C), g = t.getContext('2d'); V.t = t;
    for (const [nhom, h, p, mau, kieu] of V.ds) { const n = hg[h][1], Y = (nhom * R + h) * C; if (p.startsWith('@khien')) for (let f = 0; f < n; f++) veKhien(g, V, p, mau, kieu, h, f, f * C + 96, Y + 96); else if (VE[p]) for (let f = 0; f < n; f++) VE[p]((x, y, m, o = 1) => { g.globalAlpha = o; g.fillStyle = m; g.fillRect(f * C + 96 + x, Y + 96 + y, 1, 1); g.globalAlpha = 1; }, layDau(V, h, f), Math.min(h, 1), f, mau, kieu); else { const { c, s } = hang(p, mau), le = (C - s) / 2; for (let f = 0; f < n; f++) { const trai = kieu === 'trai', q = trai ? h ? Math.max(0, f - 1) : f ? 1 + (f + 3) % 8 : 0 : f; g.drawImage(c, q * s, 0, s, s, f * C + le + (trai ? h ? 1 : 2 : 0), Y + le + (trai ? h ? -5 : -2 : 0), s, s); } } }
    if (V.quang) { const d = g.getImageData(0, 0, t.width, t.height), a = d.data, W = t.width * 4, co = new Uint8Array(a.length / 4).map((_, i) => a[i * 4 + 3] > 200); for (let i = 0; i < a.length; i += 4) if (!a[i + 3] && (co[i / 4 - 1] || co[i / 4 + 1] || co[(i - W) / 4] || co[(i + W) / 4])) { a[i] = 70; a[i + 1] = 170; a[i + 2] = 255; a[i + 3] = 150; } g.putImageData(d, 0, 0); }   // viền sáng quanh lưỡi kiếm
    const a = g.getImageData(0, 0, t.width, t.height).data, k = V.nghe + V.i, B = khung.get(k) || [96, 96, 160, 160];
    for (let y = 0; y < t.height; y++) for (let x = 0; x < t.width; x++) if (a[(y * t.width + x) * 4 + 3]) { const u = x % C, v = y % C; B[0] = Math.min(B[0], u); B[1] = Math.min(B[1], v); B[2] = Math.max(B[2], u + 1); B[3] = Math.max(B[3], v + 1); }
    khung.set(k, B);
  }
  for (const V of viec) {
    const B = khung.get(V.nghe + V.i), x0 = B[0] - V.le, y0 = B[1] - V.le, x1 = B[2] + V.le, y1 = B[3] + V.le, w = x1 - x0, h = y1 - y0, H = 4 * V.hg.length, c = vai(V.cot * w, H * h), g = c.getContext('2d');
    for (let f = 0; f < V.cot; f++) for (let r = 0; r < H; r++) g.drawImage(V.t, f * C + x0, r * C + y0, w, h, f * w, r * h, w, h);
    ra.push({ ten: V.ten, nghe: V.nghe, i: V.i, trum: V.trum, boMu: V.boMu, dau: V.dau, vong: V.vong, w, h, x: 96 - x0, y: 96 - y0, anh: c.toDataURL('image/png') });
  }
  return ra;
}, { viec, dung, nguoi, LOP, icon });
await b.close();

mkdirSync(new URL('game/art/skin/', goc), { recursive: true }); let tong = 0; const S = {};
rmSync(new URL('game/art/skin/', goc), { recursive: true, force: true }); mkdirSync(new URL('game/art/skin/', goc)); const theo = Object.fromEntries(kq.map(x => [x.ten, x.anh])), chung = new Set(kq.filter(x => theo[x.ten.replace('-female', '-male')] === theo[x.ten.replace('-male', '-female')]).map(x => x.ten.replace(/-[a-z]+$/, '')));
for (let { ten: t, nghe, i, anh, trum, boMu, dau, vong, ...k } of kq) { if (chung.has(t.replace('-male', '')) && t.endsWith('-male')) t = t.replace('-male', ''); else if (chung.has(t.replace('-female', ''))) continue; const d = Buffer.from(anh.split(',')[1], 'base64'); writeFileSync(new URL(`game/art/skin/${t}.png`, goc), d); tong += d.length; (S[nghe] ||= {})[i] = { ...k, ...(trum ? { trum: 1 } : {}), ...(boMu ? { boMu } : {}), ...(dau ? { dau: 1 } : {}), ...(vong ? { vong: 1 } : {}), ...(chung.has(t) ? { chung: 1 } : {}) }; }
writeFileSync(new URL('game/art/skin.js', goc), `// Tạo tự động bởi tools/art/cat-skin.mjs. SKIN[nghề][khóa]: khóa 0–2 là hướng nghề 2, b… món thêm nghề 3, c… nghề 4, v… vũ khí và k… khiên của bộ nghề 2; nt: ngoại trang (ao, pk, kh + số bộ, 5 hàng động tác mỗi nhóm); w, h cỡ một khung; x, y chỗ của ô 64 × 64 trong khung; trum: mũ trùm kín nên không vẽ tóc; boMu: các hướng nghề 2 phải bỏ mũ; chung: nam nữ dùng chung một hình; dau: phụ kiện đội đầu, thay mũ của nghề; vong: vòng sáng dưới chân, phụ kiện không che.\nexport const SKIN = ${JSON.stringify(S)};\n`);

// Tác giả và giấy phép từng lớp, theo CREDITS.csv của bộ LPC
const csv = (await taiAnh('CREDITS.csv')).toString('utf8'), hang = []; { let o = '', d = [], q = false; for (const c of csv) if (c === '"') q = !q; else if (c === ',' && !q) { d.push(o.trim()); o = ''; } else if (c === '\n' && !q) { d.push(o.trim()); hang.push(d); d = []; o = ''; } else o += c; }
const timTG = p => { let s = p.replace('spritesheets/', ''); const r = hang.find(d => d[0] === s) || hang.find(d => d[0] === s.replace(/\/[^/]+\.png$/, '.png')); if (r) return r; const m = s.split('/'); for (let n = m.length - 1; n > 1; n--) { const t = hang.find(d => d[0].startsWith(m.slice(0, n).join('/') + '/')); if (t) return t; } };
const N = {}; for (const f of P) { const r = timTG(f); if (!r) { console.error('Không thấy tác giả của', f); process.exit(1); } const bo = f.split('/').slice(1, 4).filter(x => !/^(walk|slash|thrust|shoot|male|female|thin|adult|bg|fg|universal|\w+\.png)$/.test(x)).join('/'), k = r[2] + '|' + r[3]; (N[k] ||= { tg: r[2].split(',').map(x => x.trim()).join(', '), gp: r[3].split(',').map(x => x.trim()).join(' / '), bo: new Set() }).bo.add(bo); }
writeFileSync(new URL('tools/art/goc/lpc-skin.json', goc), JSON.stringify(Object.values(N).map(n => ({ ...n, bo: [...n.bo].sort() })), null, 1) + '\n');
console.log(kq.length, 'ảnh', tong >> 10, 'KB;', P.length, 'file LPC;', Object.keys(N).length, 'nhóm tác giả'); for (const k in S) console.log(k, JSON.stringify(S[k]));
