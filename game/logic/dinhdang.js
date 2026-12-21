// Viết số kiểu Việt Nam: 1.000 và 1,5
export const so = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const soGon = n => {
  for (const [m, ten] of [[1e9, 'Tỷ'], [1e6, 'Tr']]) {
    if (n >= m) return String(Math.floor(n / m * 100) / 100).replace('.', ',') + ' ' + ten;
  }
  return so(n);
};
export const phanTram = x => String(Math.round(x * 10000) / 100).replace('.', ',') + '%';
export const phutGiay = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
