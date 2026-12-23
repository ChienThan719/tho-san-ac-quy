// Boss Núi Lửa. Số liệu người dùng duyệt ở mota/boss-nui-lua.md, cũng ghi ở solieu-moi.js (BOSS_NUI); test/boss.test.js kiểm tra.
export const BOSS = {
  ten: 'Quỷ Vương Nham Thạch', khu: 'nui', hp: 800000, atk: 1800, def: 120, nhip: 2,
  cho: 60, danh: 600, nghi: 1800,             // giây: chờ boss ra, đánh tối đa, chờ tới lần gọi sau
  capTu: 67, nguoi: 2,
  giam: { moi: 15, bao: 2, he: .6, tam: 150 },   // Giậm đất: mỗi 15 giây, báo trước 2 giây, 60% công trong bán kính tam
  gian: { duoi: .3, them: .25 },              // Nổi giận: dưới 30% máu, công +25%
  thuong: { tinh: 1, vang: 9000, xp: 45000, cuong: 10, da: 20, sang: .3 },
  bai: { x: 1400, y: 300, rx: 300, ry: 125 }, // miệng núi lửa: góc trên của Núi Lửa
};
// Boss Hư Không: thay boss Núi Lửa từ thế giới 5, đánh cùng chỗ. Số người dùng chốt 22/12/2026 (mota/boss-hu-khong.md; BOSS_HU trong solieu-moi.js).
export const HU = {
  ten: 'Kẻ Canh Cổng Hư Không', khu: 'nui', hp: 4200000, atk: 16630000, def: 120, nhip: 6,   // máu, công này chỉ cho thế giới 5 (× hệ số)
  theo: { tu: 6, hp: [7e9, 26e9, 38e9, 220e9, 650e9], atk: [13e9, 53e9, 62e9, 240e9, 258e9] },   // máu, công thật ở thế giới 6 → 10, từ 11 tăng theo hệ số; đệ tăng cùng tỉ lệ. Người dùng chốt 24/12/2026
  cho: 60, danh: 600, nghi: 300, capTu: 67, nguoi: 2,
  rut: .55, hoi: .6,                          // thợ săn dưới 55% HP thì về chữa; trên 60% là quay lại
  giam: BOSS.giam, gian: BOSS.gian,
  de: { ten: 'Đệ Hư Không', moi: .2, n: 8, hp: 27600, atk: 750, def: 96, nhip: 1.5 },   // mỗi khi mất thêm 20% máu gọi n đệ; mạnh bằng 1,2 lần Tinh anh Núi Lửa
  thuong: { ...BOSS.thuong, loi: .1 },        // loi: tỉ lệ rơi Lõi thế giới
  bai: BOSS.bai,
};
export const BO = { nui: BOSS, hu: HU }, TG_HU = 5;
