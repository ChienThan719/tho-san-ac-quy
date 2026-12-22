// Nâng trang bị ngoài cường hóa: tăng bậc, cường hóa Thần, phát triển, tiềm ẩn. Số người dùng chốt 22/12/2026 (NANG_DO trong solieu-moi.js, mô tả ở mota/nang-trang-bi.md).
// Vật phẩm ghi là 'tên.bậc' trong S.kho; dathan.0 → dathan.4 là Đá Thần I → V.
export const LA_MA = ['I', 'II', 'III', 'IV', 'V'];
// da: số Đá Nâng Cấp, tiLe: tỉ lệ từ bậc 0 → 5; them: 1 Đá Bóng Tối cộng thẳng vào tỉ lệ
export const TANG_BAC = { da: [1, 2, 4, 6, 10], tiLe: [.9, .7, .5, .35, .2], them: .05, vang: [2000, 8000, 30000, 100000, 300000] };
// Thần I → V. vang: giá với đồ bậc 0, mỗi bậc đồ ×3; so: tác dụng của mỗi món theo nhóm đồ (vũ khí: tổng sát thương, giáp: giảm sát thương phải chịu, trang sức: HP); them: 5 Đá Thần đúng bậc cộng thẳng vào tỉ lệ
export const THAN = { tuEn: 20, tinhThe: 5, tiLe: [.5, .4, .3, .2, .1], daThan: 5, them: .05, vang: [1200, 1800, 2700, 4050, 6075], so: { wpn: [.08, .1, .12, .14, .16], giap: [.012, .015, .018, .021, .024], suc: [.08, .1, .12, .14, .16] } };
// Phát triển: đồ từ bậc 5, luôn thành công, mỗi lần chỉ số chính đang có ×1,3. tc: tinh chất quái đúng khu và loại đồ (TINH_CHAT trong quai.js); hiem: nguyên liệu Bí cảnh theo nhóm đồ (nl).
export const PHAT_TRIEN = { tuBac: 5, max: 4, tc: [100, 200, 300, 400], hiem: [1, 2, 3, 4], nl: { wpn: 'huyettinh', giap: 'thachtinh', suc: 'doctinh' }, he: 1.3, vang: [1e6, 2e6, 3e6, 4e6] };
// Tiềm ẩn: đồ bậc 5. Thành công ra 1 trong 5 dòng; mức tính theo số món đang mặc có cùng dòng (moc). tinh: số Tinh chất hư không để chắc chắn thành công
export const TIEM_AN = { tuBac: 5, da: 2, tiLe: .3, tinh: 1, vang: 500000, moc: [2, 4, 6] };
// Đổi dòng cho đồ bậc 6, trả bằng đá quý, giá như game cũ. dong: đổi 1 dòng (chỉ đồ dòng ngẫu nhiên), chat: đổi chất lượng, phanTram: quay lại % các dòng, mỗi dòng khóa thêm khoa
export const DOI = { tuBac: 6, dong: 40, chat: 70, phanTram: 70, khoa: .5 };
export const DONG_TA = {
  hySinh: { ten: 'Hy Sinh', so: [.05, .1, .15], ta: v => `Khi bị đánh có ${v}% miễn nhiễm trong 1 giây` },
  congLy: { ten: 'Công Lý', so: [.1, .2, .3], ta: v => `+${v}% sát thương lên quái` },
  danhDu: { ten: 'Danh Dự', so: [.1, .2, .3], ta: v => `Giảm ${v}% sát thương phải chịu` },
  tracAn: { ten: 'Trắc Ẩn', so: [.2, .35, .5], ta: v => `+50% sát thương khi HP dưới ${v}%` },
  tamLinh: { ten: 'Tâm Linh', so: [.1, .2, .3], ta: v => `Chí mạng có ${v}% hồi 25% HP, chờ 4 giây` },
};
export const HIEU_TA = { mien: 1, tracAn: .5, tamLinh: { hp: .25, cho: 4 } };
// Rơi từ quái theo hạng: [vật phẩm, tỉ lệ]. Đá Thần I → V chỉ rơi từ quái thường và Biến dị.
const THUONG = [.003, .002, .0015, .001, .0005].map((p, i) => ['dathan.' + i, p]);
export const ROI_NANG = { thuong: THUONG, xanh: THUONG, do: THUONG, tinhanh: [['nangcap.0', .05], ['tthe.0', .2]], thulinh: [['nangcap.0', .3], ['tthe.0', 1], ['bong.0', .2]] };
// Mỗi lần hạ boss: [vật phẩm, số lượng, tỉ lệ]
export const ROI_BOSS = { nui: [['nangcap.0', 2, 1], ['tthe.0', 3, 1], ['bong.0', 1, 1]], hu: [['nangcap.0', 2, 1], ['tthe.0', 3, 1], ['bong.0', 1, 1], ['hyvong.0', 3, 1], ['hukhong.0', 1, .3]] };
