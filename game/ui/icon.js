// Icon giao diện. Khi có art/icon.webp (cắt từ hình Gemini) thì tự dùng hình; chưa có thì dùng ký hiệu tạm.
import { ICON } from '../art/hinh.js';
const TAM = { vang: '🪙', da: '💎', ngay: '☀️', dem: '🌙', thosan: '🏹', xaydung: '🔨', kho: '📦', caidat: '⚙️', nguyenlieu: '🪵', khoa: '🔒', nangcap: '⬆️', thitran: '🏰' };
import { NGUYEN_LIEU } from '../data/quai.js';
import { KY_NANG } from '../data/thosan.js';
import { DS_BEP } from '../data/bep.js';
const NL = Object.keys(NGUYEN_LIEU);
const O_ICON = ['war', 'arc', 'mag', 'kni', 'ass', 'helm', 'arm', 'pant', 'glv', 'nek', 'ring', 'belt'];   // thứ tự trong art/icon-trangbi.webp
// đồ bậc 6 (khu đồ Cự Thú) có hình riêng, mỗi ảnh 5 ô: art/icon-vukhi6.webp theo thứ tự trên, art/icon-giap6.webp theo O_GIAP6
// đồ bậc 7 (Nguyệt Thực): art/icon-trangbi78.webp 5 × 3, hàng 1 vũ khí, hàng 3 giáp và trang sức; hàng 2 là vũ khí Diệt Thế bậc 8
const O_GIAP6 = ['arm', 'pant', 'glv', 'nek', 'ring'], O_MU_DAI = ['helm', 'belt'];   // Mũ, Đai Cự Thú: hai ô đầu art/icon-dot19.webp 3 × 2
export const hinhMon = it => {
  const vk = it.o === 'wpn', i = O_ICON.indexOf(vk ? it.n : it.o), j = vk ? i : O_GIAP6.indexOf(it.o), hinh = (lop, x, y) => `<span class="htb${lop}" aria-hidden="true" style="background-position:${x}% ${y}%"></span>`;
  if (it.k === 'thu' && O_MU_DAI.includes(it.o)) return hinh(' d19', O_MU_DAI.indexOf(it.o) * 50, 0);
  return j >= 0 && it.k === 'nguyet' ? hinh(' b7', j * 25, vk ? 0 : 100) : vk && it.k === 'diet' ? hinh(' b7', j * 25, 50) : j >= 0 && it.k === 'thu' ? hinh(vk ? ' vk6' : ' vk6 g6', j * 25, 0) : hinh('', i % 4 / 3 * 100, Math.floor(i / 4) * 50);
};
// kỹ năng thứ i của nghề, thứ tự trong art/icon-kynang.webp như KY_NANG
export const hinhKN = (nghe, i) => `<span class="hkn" aria-hidden="true" style="background-position:${i * 50}% ${Object.keys(KY_NANG).indexOf(nghe) * 25}%"></span>`;
export const hinhKN2 = (nghe, i) => hinhKN(nghe, i).replace('hkn', 'hkn n2');   // hướng i của nghề 2, art/icon-nghe2.webp
export const hinhKN3 = (nghe, i) => hinhKN(nghe, i).replace('hkn', 'hkn n3');   // nhánh i của nghề 3, art/icon-nghe3.webp
export const hinhKN4 = (nghe, i) => { const n = Object.keys(KY_NANG).indexOf(nghe) * 2 + i; return `<span class="hkn n4" aria-hidden="true" style="background-position:${n % 3 * 50}% ${Math.floor(n / 3) / 3 * 100}%"></span>`; };   // hướng i của nghề 4, art/icon-nghe4.webp 3 × 4, ô 11 là Ngọc Truyền Kỳ
export const hinhNL = id => { const i = NL.indexOf(id.split('.')[0]); if (i < 0) return id.startsWith('loitg.') ? '<span class="nl loitg" aria-hidden="true"></span>' : id.startsWith('tinh.') ? '<span class="nl tinhboss" aria-hidden="true"></span>' : id.startsWith('trung.') ? '<span class="hth" aria-hidden="true" style="background-position:0 100%"></span>' : `<span class="nl vp ${id.split('.')[0]}" aria-hidden="true"></span>`; return `<span class="nl" aria-hidden="true" style="background-position:${i % 6 * 20}% ${Math.floor(i / 6) * 50}%"></span>`; };
export const hinhDD = i => `<span class="hdd" aria-hidden="true" style="background-position:${i * 50}% 0"></span>`;   // art/icon-diemdanh.webp: 0 Tinh thể cộng điểm, 1 hộp quà, 2 con dấu tích
export const hinhTT = i => `<span class="htt${i < 0 ? ' xam' : ''}" aria-hidden="true" style="background-position:${Math.max(0, i) % 4 / 3 * 100}% ${i > 3 ? 100 : 0}%"></span>`;   // art/icon-thanhtuu.webp: 0–3 huy chương (−1 là chưa có), 4–7 nhóm thành tựu
// món bậc b của một nơi phục vụ, thứ tự trong art/icon-monan.webp như BEP
export const hinhMA = (id, b) => `<span class="hma" aria-hidden="true" style="background-position:${b * 20}% ${DS_BEP.indexOf(id) / 3 * 100}%"></span>`;
export function icon(ten) {
  const i = ICON.indexOf(ten);
  return i < 0 ? `<span class="ic" aria-hidden="true">${TAM[ten]}</span>`
    : `<span class="ic hinh" aria-hidden="true" style="background-position:${i % 4 / 3 * 100}% ${Math.floor(i / 4) / 2 * 100}%"></span>`;
}
