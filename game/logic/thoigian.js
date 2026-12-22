// Ngày đêm: một ngày 1.200 giây, đêm bắt đầu ở giây 840 (như game cũ).
export const NGAY = 1200, TOI = 840, CHUYEN = 60;
export const laDem = t => t % NGAY >= TOI;
// Đồng hồ 24 giờ: 6:00–18:00 là ngày (840 giây thật), 18:00–6:00 là đêm (360 giây thật) nên đêm kim chạy nhanh hơn.
export function dongHo(t) {
  t %= NGAY; const p = Math.floor(t < TOI ? 360 + t / TOI * 720 : 1080 + (t - TOI) / (NGAY - TOI) * 720) % 1440;
  return String(Math.floor(p / 60)).padStart(2, '0') + ':' + String(p % 60).padStart(2, '0');
}
// độ tối 0 → 1, chuyển dần trong 60 giây quanh lúc chập tối và rạng sáng
export function doToi(t) {
  t %= NGAY; const n = CHUYEN / 2;
  if (t < n) return 0.5 - t / CHUYEN;
  if (t < TOI - n) return 0;
  if (t < TOI + n) return (t - TOI + n) / CHUYEN;
  return t > NGAY - n ? 1 - (t - NGAY + n) / CHUYEN : 1;
}
