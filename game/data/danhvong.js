// Ba nhánh Danh vọng ở Cây Thế Giới (mota/dot-11.md mục 5, duyệt 24/12/2026). Giá cấp n: GIA_DV × n Danh vọng.
export const GIA_DV = 5;
// khóa: { ten, moi: mỗi cấp, max }. Khóa trùng CONG_TRAN.p thì cộng chung với bốn công trình; phong tính theo ô.
export const NUT_DV = {
  gold: { ten: 'Vàng thợ săn nhận', moi: .02, max: 10 }, giaCT: { ten: 'Giá vàng nâng công trình', moi: -.04, max: 10 }, thue: { ten: 'Thưởng săn quái', moi: .03, max: 10 },
  atk: { ten: 'ATK cả thị trấn', moi: .01, max: 10 }, def: { ten: 'DEF cả thị trấn', moi: .01, max: 10 }, exp: { ten: 'EXP thợ săn nhận', moi: .03, max: 10 },
  hoiSta: { ten: 'Thể lực hồi ở Nhà trọ', moi: .05, max: 10 }, haoNC: { ten: 'Hao No đủ và Tâm trạng', moi: -.03, max: 10 }, phong: { ten: 'Chỗ ở Phòng chờ', moi: 1, max: 3 },
};
export const NHANH_DV = [['Kinh tế', ['gold', 'giaCT', 'thue']], ['Chiến đấu', ['atk', 'def', 'exp']], ['Sinh hoạt', ['hoiSta', 'haoNC', 'phong']]];
