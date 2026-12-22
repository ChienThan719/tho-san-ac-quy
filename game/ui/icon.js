// Icon giao diện. Khi có art/icon.webp (cắt từ hình Gemini) thì tự dùng hình; chưa có thì dùng ký hiệu tạm.
import { ICON } from '../art/hinh.js';
const TAM = { vang: '🪙', da: '💎', ngay: '☀️', dem: '🌙', thosan: '🏹', xaydung: '🔨', kho: '📦', caidat: '⚙️', nguyenlieu: '🪵', khoa: '🔒', nangcap: '⬆️', thitran: '🏰' };
import { NGUYEN_LIEU } from '../data/quai.js';
import { hinhO } from './odo.js';
const NL = Object.keys(NGUYEN_LIEU);
const O_ICON = ['war', 'arc', 'mag', 'kni', 'ass', 'helm', 'arm', 'pant', 'glv', 'nek', 'ring', 'belt'];   // thứ tự trong art/icon-trangbi.webp
export const hinhMon = it => { const i = O_ICON.indexOf(it.o === 'wpn' ? it.n : it.o); return `<span class="htb" aria-hidden="true" style="background-position:${i % 4 / 3 * 100}% ${Math.floor(i / 4) * 50}%"></span>`; };
export const hinhNL = id => { const i = NL.indexOf(id.split('.')[0]); if (i < 0) return `<span class="nl vp ${id.split('.')[0]}">${hinhO('da')}</span>`; return `<span class="nl" aria-hidden="true" style="background-position:${i % 3 * 50}% ${Math.floor(i / 3) * 100}%"></span>`; };
export function icon(ten) {
  const i = ICON.indexOf(ten);
  return i < 0 ? `<span class="ic" aria-hidden="true">${TAM[ten]}</span>`
    : `<span class="ic hinh" aria-hidden="true" style="background-position:${i % 4 / 3 * 100}% ${Math.floor(i / 4) / 2 * 100}%"></span>`;
}
