// Sổ tay quái vật: ngăn trong Thư viện tri thức (nganSoTay), thẻ một trang (theSoTay). Thời tiết: thẻ mở từ đồng hồ (theTroi).
import { SO_TAY, SK_BOSS, CHUYEN } from '../data/sotay.js';
import { mocSK, datSK, choSK, daSK, congSK, SO_TRANG } from '../logic/sotay.js';
import { QUAI, KHU, DS_KHU, NGUYEN_LIEU, QUAI_MOI, nhomQuai } from '../data/quai.js';
import { NHOM_QUAI } from '../data/trangbi.js';
import { TROI } from '../data/troi.js';
import { dangTroi, conTroi } from '../logic/troi.js';
import { laDem } from '../logic/thoigian.js';
import { so, soGon, phanTram, phutGiay } from '../logic/dinhdang.js';
import { icon, hinhNL } from './icon.js';
import { hinhVT } from './bangvaythanh.js';

// hình đứng trong tờ hình của bản đồ: [tờ, số hàng, hàng, bề ngang so với bề cao]
const TO = i => i < QUAI_MOI ? ['quai', 6, i, 1] : i < QUAI.length ? ['quai-moi', 3, i - QUAI_MOI, 312 / 192] : [['boss', 1, 0, 1], ['boss-hu', 1, 0, 1], ['boss-thu', 1, 0, 1], ['boss-ng', 2, 1, 1], ['boss-dt', 1, 0, 1]][i - QUAI.length];
const hinhSK = (i, bong) => { const [f, n, h, r] = TO(i); return `<span class="hsk${bong ? ' bong' : ''}" aria-hidden="true" style="--r:${r};background-image:url(art/${f}.webp);background-size:200% ${n * 100}%;background-position:0 ${n > 1 ? h / (n - 1) * 100 : 0}%"></span>`; };
const laBoss = i => i >= QUAI.length, tenSK = i => laBoss(i) ? SK_BOSS[i - QUAI.length].ten : QUAI[i], gap = (S, i) => S.sk.ha[i] > 0;
const cham = (S, i) => { const d = datSK(S, i); return `<span class="mocc" role="img" aria-label="Đã mở ${d} trên 3 đoạn">${mocSK(i).map((_, j) => `<i class="${j < d ? 'co' : ''}"></i>`).join('')}</span>`; };
const oTrang = (S, i) => { const g = gap(S, i), c = choSK(S, i) > 0; return `<button class="o ${c ? 'cocham' : ''}" data-act="sotay:${i}" aria-label="${g ? tenSK(i) : 'Chưa gặp'}, đã hạ ${so(S.sk.ha[i])}${c ? ', có thưởng chờ nhận' : ''}">${hinhSK(i, !g)}<b>${g ? tenSK(i) : '???'}</b><small>${g ? `Đã hạ ${soGon(S.sk.ha[i])}` : 'Chưa gặp'}</small>${cham(S, i)}</button>`; };

export function nganSoTay(S) {
  const tr = [...Array(SO_TRANG).keys()], mo = tr.reduce((a, i) => a + datSK(S, i), 0), cho = tr.filter(i => choSK(S, i)), da = cho.reduce((a, i) => a + daSK(S, i), 0), n = congSK(S), du = n.every(x => x === SO_TAY.du);
  return `<div class="tiennv tongtt"><i style="width:${mo / (SO_TRANG * 3) * 100}%"></i><b>Đã mở ${mo} / ${SO_TRANG * 3} đoạn chuyện</b></div>${cho.length ? `<button class="nut chinh" data-act="nhansk">Nhận hết: ${so(da)} đá quý</button>` : ''}
    <h3>Sát thương cộng thêm</h3>${NHOM_QUAI.map((t, i) => `<div class="dong"><span>Lên ${t}</span><b>${n[i] ? '+' + phanTram(n[i]) : 'Chưa có'}</b></div>`).join('')}${du ? '' : `<p class="phu">Mỗi mốc quái đã nhận thêm ${phanTram(SO_TAY.cong)} cho nhóm đó. Đủ mốc cả ba nhóm thì mỗi nhóm +${phanTram(SO_TAY.du)}.</p>`}
    ${DS_KHU.map((k, j) => `<h3>${KHU[k].nhom}</h3><div class="luoi sk3">${tr.filter(i => !laBoss(i) && nhomQuai(i) === j).map(i => oTrang(S, i)).join('')}</div>`).join('')}<h3>Boss</h3><div class="luoi sk3">${tr.filter(laBoss).map(i => oTrang(S, i)).join('')}</div>`;
}
export function theSoTay(S, i) {
  const g = gap(S, i), ha = S.sk.ha[i], d = datSK(S, i), M = mocSK(i), da = daSK(S, i), ke = M[d], n = choSK(S, i), B = SK_BOSS[i - QUAI.length], nh = !B && nhomQuai(i);
  const nl = B ? [] : Object.entries(NGUYEN_LIEU).filter(([, v]) => i < QUAI_MOI ? v.quai === i : nhomQuai(v.quai) === nh);
  return { ten: g ? tenSK(i) : 'Chưa gặp', html: `<div class="dausk">${hinhSK(i, !g)}<b>${B ? B.noi : `${KHU[DS_KHU[nh]].nhom} · ${i < QUAI_MOI ? KHU[DS_KHU[nh]].ten : 'từ thế giới 6'}`}</b></div>
    <div class="tiennv"><i data-ski style="width:${ke ? Math.min(1, ha / ke[0]) * 100 : 100}%"></i><b data-sk="${i}">${chuHa(S, i)}</b></div>
    ${nl.length && g ? `<h3>Hay rơi</h3><div class="tui">${nl.map(([k, v]) => `<span>${hinhNL(k + '.0')} ${v.ten}</span>`).join('')}</div>` : ''}<h3>Ghi chép</h3>
    ${CHUYEN[i].map((c, j) => j < d ? `<p class="chuyensk">${c}</p>` : `<p class="chuyensk khoa">${icon('khoa')} Hạ đủ ${so(M[j][0])} ${B ? 'lần' : 'con'} để đọc. Thưởng ${M[j][1]} đá quý${B ? '' : `, +${phanTram(SO_TAY.cong)} sát thương lên ${KHU[DS_KHU[nh]].nhom}`}.</p>`).join('')}
    <div class="chan"><div class="doi"><button class="nut" data-act="ve">Đóng</button>${n ? `<button class="nut chinh" data-act="nhansk:${i}">Nhận ${da} đá quý${B ? '' : `, +${phanTram(n * SO_TAY.cong)}`}</button>` : ''}</div></div>` };
}
const chuHa = (S, i) => { const ke = mocSK(i)[datSK(S, i)]; return ke ? `Đã hạ ${so(S.sk.ha[i])} / ${so(ke[0])}` : `Đã hạ ${so(S.sk.ha[i])}`; };
export const dauSK = S => S.sk.ha.map((h, i) => (h > 0) + '/' + datSK(S, i) + '/' + S.sk.nhan[i]).join();

// --- thời tiết ---
export const O_TROI = { mua: 9, suong: 10, giong: 11 };   // ô trong art/icon-vaythanh.webp
const hai = T => [T.cham && `Đánh chậm ${phanTram(T.cham)}`, T.tam && `Cung thủ, Pháp sư giảm ${phanTram(T.tam)} tầm đánh`, T.truot && `Đòn thường trượt ${phanTram(T.truot)}`, T.hao && `Thể lực tụt nhanh hơn ${phanTram(T.hao)}`, T.set && `Sét đánh mất ${phanTram(T.set.hp)} HP`].filter(Boolean);
const loi = T => T.nl ? `Nguyên liệu rơi nhiều hơn ${phanTram(T.nl)}` : T.bienDi ? `Quái Biến dị ra nhiều gấp ${T.bienDi}` : `EXP +${phanTram(T.exp)}`;
export const dauTroi = S => dangTroi(S) || (laDem(S.gio) ? 'dem' : '');
export function theTroi(S) {
  const k = dangTroi(S), T = TROI[k], dem = laDem(S.gio), o = (h, ten, duoi) => `<div class="chuyendi${T ? ' san' : ''}">${h}<div><b>${ten}</b><small>${duoi}</small></div></div>`;
  return { ten: 'Thời tiết', html: `${T ? o(hinhVT(O_TROI[k]), T.ten, 'Còn <span data-troi></span>') : o(dem ? icon('dem') : hinhVT(8), 'Trời quang', dem ? 'Ban đêm lúc nào cũng quang.' : 'Không ảnh hưởng gì.')}
    ${T ? `<div class="troihl"><p class="tot">${loi(T)}</p>${hai(T).map(x => `<p class="xau">${x}</p>`).join('')}</div>` : ''}<h3>${T ? 'Các kiểu trời khác' : 'Có thể gặp'}</h3>${Object.entries(TROI).filter(([m]) => m !== k).map(([m, X]) => `<div class="troihang">${hinhVT(O_TROI[m])}<div><b>${X.ten}</b><small>${loi(X)}. ${hai(X).map((x, i) => i ? x[0].toLowerCase() + x.slice(1) : x).join(', ')}.</small></div></div>`).join('')}
    <p class="phu">Mỗi ngày trong game trời đổi một lần, chỉ ban ngày. Chỉ ảnh hưởng người đang săn ở Rừng Sương, Đầm Lầy và Núi Lửa.</p>` };
}
export function capNhatSK(S, n) {
  const t = n.querySelector('[data-troi]'), e = n.querySelector('[data-sk]'), ghi = (e, c) => { if (e.textContent !== c) e.textContent = c; };
  if (t && dangTroi(S)) ghi(t, phutGiay(conTroi(S))); if (e) { const i = +e.dataset.sk, ke = mocSK(i)[datSK(S, i)]; ghi(e, chuHa(S, i)); if (ke) n.querySelector('[data-ski]').style.width = S.sk.ha[i] / ke[0] * 100 + '%'; }
}
