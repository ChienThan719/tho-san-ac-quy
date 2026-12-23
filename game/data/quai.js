// Số liệu quái và ba khu săn. Lấy từ solieu-cu.js (ZONES, MT, AGR, MCD) và solieu-moi.js (ZNHOM, biến dị); test/san.test.js kiểm tra.
// Bốn mảnh hình thoi cùng cỡ ghép thành một bản đồ hình thoi lớn: Thị trấn trên, Rừng Sương trái, Núi Lửa phải, Đầm Lầy dưới.
// Tọa độ trong luật chơi tính theo từng mảnh; VI_TRI là chỗ đặt góc mảnh trên bản đồ lớn, doiCho đổi điểm từ mảnh này sang mảnh kia.
// nhom: tên nhóm quái, cong: chỗ vào khu, trùng với chỗ ra khỏi thị trấn (CONG_SAN trong logic/duong.js); bai: giữa bãi săn, đặt gần cổng để quãng đường đi săn như trước khi ghép bản đồ.
export const CO_KHU = { w: 2800, h: 1680 }, THE_GIOI = { w: 5600, h: 3360 };
export const VI_TRI = { tran: { x: 1400, y: 0 }, rung: { x: 0, y: 840 }, nui: { x: 2800, y: 840 }, dam: { x: 1400, y: 1680 }, bi: { x: 1400, y: 6000 }, dt: { x: 6000, y: 6000 }, ng: { x: -3200, y: 6000 } };   // bi, dt: hai bí cảnh, ng: Ngục Sâu, nằm tách hẳn khỏi bản đồ lớn
export const doiCho = (p, tu, den) => ({ x: p.x + VI_TRI[tu].x - VI_TRI[den].x, y: p.y + VI_TRI[tu].y - VI_TRI[den].y });
export const KHU = {
  rung: { ten: 'Rừng Sương', capTu: 1, capDen: 33, hp: 1400, atk: 48, def: 50, xp: 75, vang: 30, thue: 6, nhom: 'Thú nhân', cong: { x: 2040, y: 456 }, bai: { x: 1480, y: 792 } },
  dam: { ten: 'Đầm Lầy', capTu: 34, capDen: 66, hp: 1850, atk: 130, def: 65, xp: 210, vang: 60, thue: 12, nhom: 'Xác sống', cong: { x: 1400, y: 20 }, bai: { x: 1400, y: 540 } },
  nui: { ten: 'Núi Lửa', capTu: 67, capDen: 100, hp: 2300, atk: 250, def: 80, xp: 450, vang: 90, thue: 18, nhom: 'Ác quỷ', cong: { x: 760, y: 456 }, bai: { x: 1320, y: 792 } },
};
export const DS_KHU = Object.keys(KHU), laKhu = k => Object.hasOwn(KHU, k);
// Mỗi khu 2 loài, đánh số nối tiếp: 0–1 Rừng Sương, 2–3 Đầm Lầy, 4–5 Núi Lửa (cũng là hàng trong art/quai.webp).
export const QUAI = ['Sói Nhân', 'Trư Nhân', 'Thây Ma Đầm Lầy', 'Bóng Ma', 'Quỷ Lửa', 'Quỷ Dung Nham', 'Hổ Nhân', 'Kỵ Sĩ Xương', 'Quỷ Cánh Đen'];
// Từ thế giới 6, khu nào cũng chỉ còn 3 loài cuối (6 thú nhân, 7 xác sống, 8 ác quỷ), rơi nguyên liệu của khu cùng nhóm.
export const TG_QUAI_MOI = 6, QUAI_MOI = 6;
export const nhomQuai = loai => loai < QUAI_MOI ? Math.floor(loai / 2) : loai - QUAI_MOI;
export const khuCuaQuai = loai => DS_KHU[nhomQuai(loai)];
export const khuTheoCap = cap => DS_KHU.find(k => cap <= KHU[k].capDen) || 'nui';
// Hệ số so với quái thường. to: cỡ hình; toc: tốc chạy khi đuổi.
export const HANG = {
  thuong: { ten: '', hp: 1, atk: 1, xp: 1, vang: 1, thue: 1, to: 1 },
  tinhanh: { ten: 'Tinh anh', hp: 10, atk: 2.5, xp: 10, vang: 10, thue: 3, to: 1.4, mau: '#ffd45a' },
  thulinh: { ten: 'Thủ lĩnh', hp: 100, atk: 6, xp: 50, vang: 50, thue: 10, to: 2, mau: '#ff5a4f' },
  xanh: { ten: 'Biến dị Xanh', hp: 5, atk: 1, xp: 1, vang: 1, thue: 1, to: 1.2, mau: '#5ee07a' },
  do: { ten: 'Biến dị Đỏ', hp: 15, atk: 1, xp: 5, vang: 1, thue: 1, to: 1.2, mau: '#ff5a4f' },
  de: { ten: '', to: 1.3, mau: '#b07cff' },     // đệ của boss Hư Không, số liệu ở data/boss.js
  boss: { ten: '', to: 3, mau: '#ff9f43' },   // số liệu ở data/boss.js
  cai: { ten: '', to: 2.35, mau: '#ff9f43' }, chua: { ten: '', to: 3.2, mau: '#b07cff' },   // Cai Ngục, Chúa Ngục, số liệu ở data/nguc.js
};
export const TI_LE_BIEN_DI = 1 / 200;                    // mỗi loại
export const TINH_ANH = { moi: 10, tiLe: .5, toiDa: 2 }; // hạ đủ số con cùng loại thì có thể ra Tinh anh
export const THU_LINH = { moi: 100, tiLe: .3, toiDa: 1 };
export const SO_QUAI = { goc: 6, moiNguoi: 2, toiDa: 18, moi: 1 }; // mỗi khu; moi: giây giữa hai lần thêm quái
export const NHIP_QUAI = 2, TAM_QUAI = 120, CHAY_QUAI = 36, DAO_QUAI = 16, CHAM = 38;   // CHAM: khoảng cách khi đánh gần, đủ xa để hình không che nhau
export const DEM = 1.2;                                  // máu và công ban đêm
export const EXP_DUNG_KHU = 1.25, EXP_QUA_CAP = .75;     // khu cao hơn cấp thì ×1
export const DA_ROI = { thuong: [.005, 1], xanh: [.005, 1], do: [.005, 1], tinhanh: [.05, 3], thulinh: [.3, 10] };   // [tỉ lệ, số đá quý]
// Nguyên liệu, theo thứ tự ô trong art/icon-nguyenlieu.webp. quai: loại quái rơi ra. Trong kho và túi ghi là 'tên.bậc', ví dụ 'long.0'.
export const NGUYEN_LIEU = {
  long: { ten: 'Lông sói', quai: 0 }, nanh: { ten: 'Nanh sói', quai: 0 }, mat: { ten: 'Mắt sói đêm', quai: 0, hiem: true },
  da: { ten: 'Da trư nhân', quai: 1 }, nga: { ten: 'Ngà trư nhân', quai: 1 }, khuyen: { ten: 'Khuyên mũi cổ', quai: 1, hiem: true },
  vai: { ten: 'Vải liệm rách', quai: 2 }, xuong: { ten: 'Xương mục', quai: 2 }, tim: { ten: 'Tim khô', quai: 2, hiem: true },
  tro: { ten: 'Tro hồn', quai: 3 }, xich: { ten: 'Mảnh xích gỉ', quai: 3 }, den: { ten: 'Đèn hồn', quai: 3, hiem: true },
  sung: { ten: 'Sừng cháy', quai: 4 }, than: { ten: 'Than quỷ', quai: 4 }, matlua: { ten: 'Mắt lửa', quai: 4, hiem: true },
  vay: { ten: 'Vảy dung nham', quai: 5 }, danong: { ten: 'Đá nóng chảy', quai: 5 }, loi: { ten: 'Lõi dung nham', quai: 5, hiem: true },
};
export const ROI = { thuong: .3, hiem: .05, dem: 1.3, xanh: 5, tinhanh: { thuong: [3, 5], hiem: [1, 2] }, thulinh: { thuong: [10, 10], hiem: [5, 5] } };   // xanh: số lần rơi của Biến dị Xanh
// Tinh chất quái, chỉ rơi từ thế giới 6: mỗi loài 2 loại, một cho đồ Công, một cho đồ Thủ của khu cùng nhóm (tên ở VAT_PHAM). Trong túi và kho ghi thêm '.0'.
export const TINH_CHAT = [['cuongthu', 'thietbi'], ['oanhon', 'tukhi'], ['mahoa', 'magiap']];
export const ROI_TC = { thuong: [.5, 1], xanh: [.5, 1], do: [.5, 1], tinhanh: [1, 2], thulinh: [1, 10] };   // [tỉ lệ, số viên] của mỗi loại
export const GIA_NL = { thuong: 5, hiem: 20 }, BAN_TG = 1.5;   // giá bậc 0, mỗi bậc ×2; giây đứng bán ở Chợ
export const VANG_MAT = { tu: 60, toiDa: 8 * 3600, vang: .5, exp: .25 };
export const LAI_NO = 1.1, THU_THUE = 60;
