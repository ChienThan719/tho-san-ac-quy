// Thức tỉnh và bậc thế giới (mota/dot-6.md mục 5). Số cũ: AWC, TRC, REQ, AWXP trong solieu-cu.js; test/thegioi.test.js kiểm tra.
// S.tg: thế giới đang ở, 0 → 5, cũng là bậc nguyên liệu quái rơi ra. h.sao: số lần đã thức tỉnh.
export const TG_MAX = 5;
export const HE_TG = [1, 3, 7.2, 14.3, 24, 35.6];          // máu, công, thủ, EXP, vàng, thưởng của quái
export const CAN_TG = [1, 2, 3, 4, 10];                    // mở thế giới n cần chừng này người đã thức tỉnh n lần
export const THUC_TINH = { vang: [5000, 10000, 15000, 20000, 25000], tg: 600, crit: 1, cdmg: 5, eva: 1, xpDu: .01 };   // tg: giây × (số lần đã thức tỉnh + 1); xpDu: EXP còn lại khi thức tỉnh nhiều hơn thế giới đang ở
export const TAP = { vang: [2500, 5000, 7500, 10000, 12500], tg: 300 };   // Khu tập luyện: lên thẳng cấp 100, giá giảm theo cấp đang có
export const heTG = S => HE_TG[S.tg || 0];
