// Học viện và số của kỹ năng 1–3 (SK trong solieu-moi.js; tên và mô tả ở KY_NANG trong data/thosan.js).
// [a, b] là số ở cấp 1 và cấp tối đa, các cấp giữa tăng đều. cd: giây hồi, tính từ lúc hiệu ứng (tg) hết. Tỉ lệ viết dạng 0,18 = 18%.
export const SK = {
  war: [{ lv: 10, cd: [15, 10.9], tg: [10, 15], tocDanhX: [2.38, 4], stDonThuong: [.1, 1] }, { lv: 5, cd: [16, 11.7], tg: 7, tiLeChoang: [.18, .3], choang: 3 }, { lv: 10, hutMau: [.02, .06], nguongHP: .5, atkKhiThapMau: [.1, .3] }],
  arc: [{ lv: 10, cd: [6, 4.5], soPhat: [4, 13], atkMoiPhat: [1.43, 1.34] }, { lv: 5, cd: [16, 12.1], tg: 7, ne: [.2, .32] }, { lv: 10, tiLeMuiThem: [.1, .25], atkMuiThem: 1, tamDanh: [10, 30] }],
  mag: [{ lv: 10, cd: [6, 5.4], vung: true, soLan: [1, 5], atkMoiLan: [3, 2.4] }, { lv: 5, cd: [16, 14.4], tg: 7, giamTocDanhKeDanh: [.3, .5], tgGiam: 5 }, { lv: 10, stKyNang: [.1, .4], stThemQuaiBiCham: [.1, .2] }],
  kni: [{ lv: 10, cd: [8, 5.7], vung: true, atk: [4.3, 16] }, { lv: 5, cd: [16, 11.4], tg: 7, def: [.36, .6] }, { lv: 10, hp: [.1, .3], tiLeChan: [.1, .2], chanPhan: .5 }],
  ass: [{ lv: 10, cd: 6, vung: true, dps: [3, 12] }, { lv: 5, cd: [16, 10.8], tg: 7, crit: [.12, .2] }, { lv: 10, stChiMang: [.2, .6], tocDanhMoiLan: [.03, .06], tgTocDanh: 3, congDon: 3 }],
};
export const PHONG_THU = ['arc', 'mag', 'kni'];   // nghề có kỹ năng 2 là chiêu phòng thủ
export const MAU_CHIEU = { war: '#ff8a5c', arc: '#ffd45a', mag: '#9fd4ff', kni: '#ffe9a8', ass: '#f08ac8' };
// tg: giây đứng học; cấp tối đa = capGoc + moiCap × cấp Học viện; thuTu: thứ tự ưu tiên khi tự học, như game cũ;
// thu: dưới mức HP này mới dùng chiêu phòng thủ; giua: giây giữa hai chiêu của một người
export const HOC = { tg: 2, capGoc: 2, moiCap: 2, thuTu: [1, 0, 2], thu: .8, giua: .4 };
export const giaKN = cap => 500 * (cap - 1) ** 2;   // vàng để lên cấp này, như game cũ
