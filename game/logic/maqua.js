// Mã quà: trang giftcode.html tạo, game nhập ở Cài đặt. Không cần máy chủ: phần thưởng nằm ngay trong mã, có chữ ký chống gõ sai.
// Chữ ký nằm trong code nên ai đọc code cũng tự tạo được mã; đủ dùng cho game chơi riêng.
// Mã = [số riêng 4 byte][hạn: giờ kể từ mốc, 3 byte, 0 là không hạn][từng món: số thứ tự, số lượng][chữ ký 4 byte], viết bằng 32 chữ cái không dễ lẫn.
import { QUA, MA_QUA as M } from '../data/maqua.js';

const kyCua = b => { let a = 0x811c9dc5, c = 0x1b873593; for (const x of [...new TextEncoder().encode(M.ky), ...b, b.length]) { a = Math.imul(a ^ x, 0x01000193); c = Math.imul(c ^ x ^ a >>> 13, 0x5bd1e995); } a = Math.imul(a ^ a >>> 15, 0x2c1b3c6d) ^ c; return (a ^ a >>> 13) >>> 0; };
const so4 = (n, k) => Array.from({ length: k }, (_, i) => Math.floor(n / 256 ** (k - 1 - i)) % 256), doc4 = b => b.reduce((a, x) => a * 256 + x, 0);
const soDai = n => { const o = []; do { const x = n % 128; n = Math.floor(n / 128); o.push(x + (n ? 128 : 0)); } while (n); return o; };

// qua: [[mã, số lượng]…]; han: mốc hết hạn (mili giây) hoặc 0; id: số riêng của mã
export function taoQua(qua, han = 0, id = Math.floor(Math.random() * 2 ** 32)) {
  if (!qua.length || qua.length > M.soMon) throw new Error('Chọn từ 1 đến ' + M.soMon + ' phần thưởng');
  const b = [...so4(id, 4), ...so4(han ? Math.max(1, Math.ceil((han - M.goc) / 36e5)) : 0, 3)];
  for (const [k, n] of qua) { const i = QUA.findIndex(q => q[0] === k); if (i < 0 || !Number.isInteger(n) || n < 1 || n > M.toiDa) throw new Error('Số lượng phải là số nguyên từ 1'); b.push(i, ...soDai(n)); }
  b.push(...so4(kyCua(b), 4)); let s = '', du = 0, bit = 0; for (const x of b) { du = du * 256 + x; bit += 8; while (bit >= 5) { bit -= 5; s += M.chu[Math.floor(du / 2 ** bit)]; du %= 2 ** bit; } } if (bit) s += M.chu[du * 2 ** (5 - bit)];
  return M.dau + '-' + s.match(/.{1,5}/g).join('-');
}
// Trả về { id, han, qua }; mã sai thì báo lỗi
export function docQua(ma) {
  const sai = () => { throw new Error('Mã quà không đúng'); }; let s = String(ma).toUpperCase().replace(/[^0-9A-Z]/g, ''); if (!s.startsWith(M.dau)) sai();
  s = s.slice(M.dau.length).replace(/O/g, '0').replace(/[IL]/g, '1'); const b = []; let du = 0, bit = 0;
  for (const c of s) { const i = M.chu.indexOf(c); if (i < 0) sai(); du = du * 32 + i; bit += 5; if (bit >= 8) { bit -= 8; b.push(Math.floor(du / 2 ** bit)); du %= 2 ** bit; } }
  if (du || bit >= 5 || b.length < 13) sai(); const th = b.slice(0, -4); if (kyCua(th) !== doc4(b.slice(-4))) sai();
  const h = doc4(th.slice(4, 7)), qua = []; for (let i = 7; i < th.length;) { const q = QUA[th[i++]]; if (!q) throw new Error('Mã này cần bản game mới hơn'); let n = 0, m = 1, x; do { x = th[i++] ?? sai(); n += x % 128 * m; m *= 128; } while (x > 127); qua.push([q[0], n]); }
  return { id: doc4(th.slice(0, 4)), han: h ? M.goc + h * 36e5 : 0, qua };
}
export const tenQua = k => QUA.find(q => q[0] === k)[1];
// Mỗi mã chỉ nhận một lần trong một bản lưu (S.maQua). Trả về danh sách [tên, số lượng].
export function nhanQua(S, ma, luc = Date.now()) {
  const m = docQua(ma); if (S.maQua.includes(m.id)) throw new Error('Mã này đã nhận rồi'); if (m.han && luc > m.han) throw new Error('Mã này đã hết hạn');
  for (const [k, n] of m.qua) if (k.includes('.')) S.kho[k] = (S.kho[k] || 0) + n; else S[k] += n;
  S.maQua.push(m.id); return m.qua.map(([k, n]) => [tenQua(k), n]);
}
export const docMaQua = x => (Array.isArray(x) ? x : []).filter(n => Number.isInteger(n) && n >= 0);
