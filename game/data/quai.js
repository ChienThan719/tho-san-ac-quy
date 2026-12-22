// Số liệu quái và Rừng Sương. Lấy từ solieu-cu.js (ZONES, MT, AGR, MCD) và solieu-moi.js (ZNHOM, biến dị); test/san.test.js kiểm tra.
export const RUNG = { ten: 'Rừng Sương', w: 2000, h: 1200, capTu: 1, capDen: 33, hp: 1400, atk: 48, def: 50, xp: 75, vang: 30, thue: 6 };
export const QUAI = ['Sói Nhân', 'Trư Nhân'];
// Hệ số so với quái thường. to: cỡ hình; toc: tốc chạy khi đuổi.
export const HANG = {
  thuong: { ten: '', hp: 1, atk: 1, xp: 1, vang: 1, thue: 1, to: 1 },
  tinhanh: { ten: 'Tinh anh', hp: 10, atk: 2.5, xp: 10, vang: 10, thue: 3, to: 1.4, mau: '#ffd45a' },
  xanh: { ten: 'Biến dị Xanh', hp: 5, atk: 1, xp: 1, vang: 1, thue: 1, to: 1.2, mau: '#5ee07a' },
  do: { ten: 'Biến dị Đỏ', hp: 15, atk: 1, xp: 5, vang: 1, thue: 1, to: 1.2, mau: '#ff5a4f' },
};
export const TI_LE_BIEN_DI = 1 / 200;                    // mỗi loại
export const TINH_ANH = { moi: 10, tiLe: .5, toiDa: 2 }; // hạ đủ số con cùng loại thì có thể ra Tinh anh
export const SO_QUAI = { goc: 6, moiNguoi: 2, toiDa: 18, moi: 1 }; // moi: giây giữa hai lần thêm quái
export const NHIP_QUAI = 2, TAM_QUAI = 120, CHAY_QUAI = 36, DAO_QUAI = 16, CHAM = 38;   // CHAM: khoảng cách khi đánh gần, đủ xa để hình không che nhau
export const DEM = 1.2;                                  // máu và công ban đêm
export const EXP_DUNG_KHU = 1.25, EXP_QUA_CAP = .75;
export const DA_ROI = { thuong: [.005, 1], xanh: [.005, 1], do: [.005, 1], tinhanh: [.05, 3] };   // [tỉ lệ, số đá quý]
export const LAI_NO = 1.1, THU_THUE = 60;
