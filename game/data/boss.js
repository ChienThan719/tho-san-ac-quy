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
