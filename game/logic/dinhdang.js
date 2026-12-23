// Viết số kiểu Việt Nam: 1.000 và 1,5
export const so = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
// giữ tối đa 2 số lẻ: 10,9 hoặc 1.600
export const soLe = n => { const [a, b] = String(Math.round(n * 100) / 100).split('.'); return a.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (b ? ',' + b : ''); };
export const soGon = n => {
  for (const [m, ten] of [[1e9, 'Tỷ'], [1e6, 'Tr']]) {
    if (n >= m) return soLe(n >= m * 1000 ? Math.floor(n / m) : Math.floor(n / m * 100) / 100) + ' ' + ten;   // từ 1.000 Tỷ thì bỏ phần lẻ
  }
  return so(n);
};
export const phanTram = x => String(Math.round(x * 10000) / 100).replace('.', ',') + '%';
export const phutGiay = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
