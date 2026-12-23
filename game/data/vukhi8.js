// Chiêu Diệt Thế, dòng (Duy nhất) của vũ khí bậc 8 (khu đồ `diet` trong data/trangbi.js). Người dùng chốt 24/12/2026: VK8 trong solieu-moi.js, mô tả mota/dot-10.md mục 3.
// dps: số lần DPS đòn thường, đánh lan quanh mục tiêu. Phần riêng của từng nghề: them quái nhận thêm sát thương, khien khiên theo HP, giamAtk quái giảm ATK (tg giây), choang giây choáng (boss miễn),
// nguong + nhan: quái còn dưới ngần ấy HP thì sát thương × nhan (trừ boss). kieu: tên hiệu ứng vẽ trong ui/bando.js.
export const CHIEU8 = {
  dps: 30, chu: 'gây 3.000% DPS cả vùng',
  war: { ten: 'Nhát Chém Tận Thế', kieu: 'nut', mau: '#ff7a2e', them: .1, tg: 5, ta: 'quái trúng nhận thêm 10% sát thương trong 5 giây' },
  kni: { ten: 'Tường Tro Tàn', kieu: 'tro', mau: '#ffb27a', khien: .15, tg: 5, ta: 'bản thân nhận khiên bằng 15% HP trong 5 giây' },
  arc: { ten: 'Mưa Sao Tàn', kieu: 'muatan', mau: '#ff6a3c', giamAtk: .15, tg: 5, ta: 'quái trúng giảm 15% ATK trong 5 giây' },
  mag: { ten: 'Mặt Trời Đen', kieu: 'matden', mau: '#ff9a3c', choang: 2, ta: 'quái trúng bị choáng 2 giây, trừ boss' },
  ass: { ten: 'Gai Diệt Thế', kieu: 'gai', mau: '#ff6a2a', nguong: .2, nhan: 2, ta: 'gấp đôi sát thương lên quái còn dưới 20% HP, trừ boss' },
};
