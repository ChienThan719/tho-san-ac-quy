// Bảng về thợ săn: danh sách, trang một người, khối triệu hồi. Thanh và chữ thay đổi liên tục do capNhatSong ghi, không vẽ lại bảng.
import { NGHE, BAC, TINH_CACH, NHU_CAU, NC, O_DO, KY_NANG, TRIEU_HOI, PHONG_CHO, MIEN_PHI } from '../data/thosan.js';
import { chiSo, dps, canEXP, bacCua, tongDiem, sucChua, trongTran, phongCho, choTrong, trangThai, dangTrong } from '../logic/thosan.js';
import { so, phutGiay, phanTram } from '../logic/dinhdang.js';
import { icon } from './icon.js';
import { hinhO } from './odo.js';

const dong = (a, b) => `<div class="dong"><span>${a}</span><b>${b}</b></div>`;
const xep = ds => [...ds].sort((a, b) => tongDiem(b) - tongDiem(a) || a.id - b.id);
const chanDung = h => `art/chandung/${h.nghe}_${h.gt}.webp`;
const the = h => {
  const [, bac, mau] = BAC[bacCua(h)];
  return `<button class="tsthe" data-act="ts:${h.id}" data-h="${h.id}" style="--bac:${mau}"><span class="banthan" style="background-image:url(${chanDung(h)})"></span>
    <b>${h.ten}</b><small class="bac">${bac}</small><small>${NGHE[h.nghe].ten}</small><span class="bon">${NC.map(k => `<i data-k="${k}" style="--mau:${NHU_CAU[k].mau}"></i>`).join('')}</span><small class="tt" data-tt></small></button>`;
};
const luoi = ds => `<div class="tsluoi">${xep(ds).map(the).join('')}</div>`;
export const tim = (S, id) => S.thoSan.find(h => h.id === +id);

export function bangThoSan(S, { muc = 'tran' } = {}) {
  const T = trongTran(S), P = phongCho(S), ds = muc === 'tran' ? T : P;
  const nut = (k, t) => `<button data-act="muc:${k}" aria-pressed="${muc === k}">${t}</button>`;
  return { ten: 'Thợ săn', html: `<div class="chon rong" role="group" aria-label="Nơi ở">${nut('tran', `Thị trấn ${T.length}/${sucChua(S)}`)}${nut('cho', `Phòng chờ ${P.length}/${PHONG_CHO}`)}</div>`
    + (ds.length ? luoi(ds) : `<div class="sapco">${icon('thosan')}<h3>${muc === 'tran' ? 'Chưa có thợ săn' : 'Phòng chờ trống'}</h3><p>${muc === 'tran' ? 'Triệu hồi người đầu tiên ở Tòa thị chính.' : 'Khi thị trấn hết chỗ, thợ săn mới sẽ đợi ở đây.'}</p></div>`)
    + `<button class="nut chinh" data-act="ct:hall">Triệu hồi ở Tòa thị chính</button>` };
}

export function khoiTrieuHoi(S, moi) {
  const nut = n => `<button class="nut chinh" data-act="trieuhoi:${n}" ${S.da < TRIEU_HOI[n] || choTrong(S) < n ? 'disabled' : ''}>${n} người · ${icon('da')} ${TRIEU_HOI[n]}</button>`;
  const ds = (moi || []).filter(h => S.thoSan.includes(h));
  return `<h3>Triệu hồi thợ săn</h3><div class="doi">${nut(1)}${nut(10)}</div>${ds.length ? `<p class="phu">Vừa đến:</p>${luoi(ds)}` : ''}
    ${dong('Trong thị trấn', `${trongTran(S).length} / ${sucChua(S)}`)}${dong('Người mới tự tìm đến sau', '<span data-song="den"></span>')}`;
}

const THE = { chiso: 'Chỉ số', kynang: 'Kỹ năng', quanly: 'Quản lý' };
export function bangMotNguoi(S, h, { hoi, the = 'chiso' } = {}) {
  const c = chiSo(h), [, bac, mau] = BAC[bacCua(h)], t = TINH_CACH[h.tc], tran = h.o === 'tran', day = trongTran(S).length >= sucChua(S), can = canEXP(h.cap);
  const giay = v => (Math.round(v * 100) / 100).toString().replace('.', ',') + ' giây';
  const o = k => `<button class="odo" data-act="odo:${k}" aria-label="${O_DO[k]}: trống">${hinhO(k)}</button>`, cot = ds => `<div class="ocot">${ds.map(o).join('')}</div>`;
  const ND = {
    chiso: () => `<div class="haicot"><div>${NC.map(k => `<div class="nc"><button class="goi" data-act="goi:${h.id}/${k}" aria-label="${NHU_CAU[k].goi}" ${tran && !h.veCho ? '' : 'disabled'}>+</button><span class="thanh"><i data-k="${k}" style="--mau:${NHU_CAU[k].mau}"></i><span>${NHU_CAU[k].ten} <b data-so="${k}"></b></span></span></div>`).join('')}</div>
      <div>${dong('ATK', so(c.atk))}${dong('DEF', so(c.def))}${dong('CRIT', phanTram(c.crit / 100))}${dong('Né tránh', phanTram(c.eva / 100))}</div></div>${dong('DPS', so(dps(c)))}
      ${dong('Đánh một đòn mỗi', giay(c.aspd))}${dong('Sát thương chí mạng', '+' + phanTram(c.cdmg / 100))}${dong('Tốc chạy', so(c.spd))}${dong('Tính cách: ' + t[0], t[3])}`,
    kynang: () => KY_NANG[h.nghe].map(([ten, loai, mota]) => `<div class="kn"><p><b>${ten}</b> <small>${loai}</small></p><p class="phu">${mota}</p></div>`).join('') + '<p class="phu">Chưa học. Học viện sẽ dạy kỹ năng ở đợt sau.</p>',
    quanly: () => `${tran ? h.veCho ? '<p class="phu">Đang trên đường về Phòng chờ.</p>' : `<p class="phu">Về Phòng chờ thì nhường chỗ cho người khác, gọi lại lúc nào cũng được.</p><button class="nut" data-act="vephong:${h.id}">Cho về Phòng chờ</button>` : '<p class="phu">Đang đợi ở Phòng chờ.</p>'}
      ${hoi ? `<p>${h.ten} sẽ rời đi và không quay lại. Bạn chắc chứ?</p><div class="doi"><button class="nut" data-act="chodi:${h.id}/khong">Giữ lại</button><button class="nut nguy" data-act="chodi:${h.id}/co">Cho đi</button></div>` : `<button class="nut nguy" data-act="chodi:${h.id}/hoi">Cho rời thị trấn</button>`}`,
  };
  return { ten: h.ten, html: `<div class="tsk" data-h="${h.id}" style="--bac:${mau}">
    <div class="tshang"><b class="bacto">${bac}</b><span>${NGHE[h.nghe].ten} · cấp ${h.cap}</span><span class="vi">${icon('vang')} <b>${so(h.vang)}</b></span></div>
    <div class="tsdung">${cot(['wpn', 'helm', 'arm', 'pant'])}<div class="dai"><img src="${chanDung(h)}" width="400" height="600" alt=""><canvas data-nguoi="${h.id}" data-kieu="than" width="104" height="108" aria-label="Hình trên bản đồ"></canvas></div>${cot(['glv', 'nek', 'ring', 'belt'])}</div>
    <p class="phu viec" data-tt></p>
    <div class="exp"><i style="width:${Math.min(100, (h.xp || 0) / can * 100)}%"></i><b>EXP ${so(h.xp || 0)} / ${so(can)}</b></div>
    <div class="chon rong" role="group" aria-label="Mục">${Object.entries(THE).map(([k, ten]) => `<button data-act="thets:${k}" aria-pressed="${the === k}">${ten}</button>`).join('')}</div>
    <div class="tsnd">${ND[the]()}</div>
    ${!tran && day ? '<p class="phu">Thị trấn đã đủ người. Nâng Tòa thị chính để có thêm chỗ.</p>' : ''}
    <div class="doi chan">${tran ? `<button class="nut chinh" data-act="xem:${h.id}">Xem trên bản đồ</button>` : `<button class="nut chinh" data-act="vaotran:${h.id}" ${day ? 'disabled' : ''}>Đưa vào thị trấn</button>`}<button class="nut" data-act="dong:the">Đóng</button></div></div>` };
}
export const khoiPhucVu = id => `${MIEN_PHI ? '<p class="phu">Khai trương: miễn phí tới khi mở Rừng Sương.</p>' : ''}<h3>Đang ở trong</h3><p data-song="trong:${id}"></p>`;

// Ghi số liệu đang chạy vào bảng đang mở; chỉ đụng DOM khi giá trị đổi.
const chu = (e, t) => { if (e.textContent !== t) e.textContent = t; };
export function capNhatSong(S, goc) {
  for (const o of goc.querySelectorAll('[data-h]')) {
    const h = tim(S, o.dataset.h); if (!h) continue; const c = chiSo(h);
    for (const i of o.querySelectorAll('[data-k]')) { const w = Math.round(h[i.dataset.k] / c[i.dataset.k] * 100) + '%'; if (i.dataset.w !== w) { i.dataset.w = w; i.style.setProperty('--w', w); } }
    for (const i of o.querySelectorAll('[data-so]')) chu(i, `${so(Math.ceil(h[i.dataset.so]))} / ${so(c[i.dataset.so])}`);
    for (const i of o.querySelectorAll('[data-tt]')) chu(i, trangThai(h));
  }
  for (const o of goc.querySelectorAll('[data-song]')) { const [l, id] = o.dataset.song.split(':'); chu(o, l === 'den' ? phutGiay(Math.ceil(S.den)) : dangTrong(S, id).map(h => h.ten).join(', ') || 'Chưa có ai'); }
}
