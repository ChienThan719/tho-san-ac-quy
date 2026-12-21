// Ngày đêm: một ngày 1.200 giây, đêm bắt đầu ở giây 840 (như game cũ).
export const NGAY = 1200, TOI = 840, CHUYEN = 60;
export const laDem = t => t % NGAY >= TOI;
export const conLai = t => { t %= NGAY; return t >= TOI ? NGAY - t : TOI - t; };
// độ tối 0 → 1, chuyển dần trong 60 giây quanh lúc chập tối và rạng sáng
export function doToi(t) {
  t %= NGAY; const n = CHUYEN / 2;
  if (t < n) return 0.5 - t / CHUYEN;
  if (t < TOI - n) return 0;
  if (t < TOI + n) return (t - TOI + n) / CHUYEN;
  return t > NGAY - n ? 1 - (t - NGAY + n) / CHUYEN : 1;
}
