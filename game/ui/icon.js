// Icon giao diện. Khi có art/icon.webp (cắt từ hình Gemini) thì tự dùng hình; chưa có thì dùng ký hiệu tạm.
import { ICON } from '../art/hinh.js';
const TAM = { vang: '🪙', da: '💎', ngay: '☀️', dem: '🌙', thosan: '🏹', xaydung: '🔨', kho: '📦', caidat: '⚙️', nguyenlieu: '🪵', khoa: '🔒', nangcap: '⬆️', thitran: '🏰' };
export function icon(ten) {
  const i = ICON.indexOf(ten);
  return i < 0 ? `<span class="ic" aria-hidden="true">${TAM[ten]}</span>`
    : `<span class="ic hinh" aria-hidden="true" style="background-position:${i % 4 / 3 * 100}% ${Math.floor(i / 4) / 2 * 100}%"></span>`;
}
