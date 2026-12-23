// Thức tỉnh và bậc thế giới (mota/dot-6.md mục 5). Số cũ: AWC, TRC, REQ, AWXP trong solieu-cu.js; test/thegioi.test.js kiểm tra.
// S.tg: thế giới đang ở, 0 → 50. Quái rơi nguyên liệu bậc bằng thế giới, tối đa bậc 5. Từ thế giới 5, mở thế giới kế cần 1 Lõi thế giới. h.sao: số lần đã thức tỉnh.
export const TG_MAX = 50, SAO_MAX = 5, BAC_MAX = 5;
export const HE_TG = [1, 3, 7.2, 14.3, 24, 35.6];          // máu, công, thủ, EXP, vàng, thưởng của quái, thế giới 0 → 9
export const CAN_TG = [1, 2, 3, 4, 10];                    // mở thế giới n cần chừng này người đã thức tỉnh n lần
export const THUC_TINH = { vang: [5000, 10000, 15000, 20000, 25000], tg: 600, crit: 1, cdmg: 5, eva: 1, xpDu: .01 };   // tg: giây × (số lần đã thức tỉnh + 1); xpDu: EXP còn lại khi thức tỉnh nhiều hơn thế giới đang ở
export const TAP = { vang: [2500, 5000, 7500, 10000, 12500], tg: 300 };   // Khu tập luyện: lên thẳng cấp 100, giá giảm theo cấp đang có
{ let m = 1; for (let n = 1; n <= 9; n++) { m *= 1 + Math.max(.1, 2 * .7 ** (n - 1)); if (n > 5) HE_TG.push(Math.round(m * 10) / 10); } }   // thế giới 6 → 9 theo công thức game cũ (mulD)
// Từ thế giới 10 (người dùng chốt 22/12/2026): lấy thế giới 9 làm gốc, mỗi thế giới cộng thêm chừng này, không nhân dồn.
export const TG_KHO = { tu: 10, hp: 1, cong: .25, vang: .1 };   // cong: cả công lẫn thủ; vang: vàng, thuế, EXP
const buoc = S => Math.max(0, (S.tg || 0) - TG_KHO.tu + 1), he = (S, them) => HE_TG[Math.min(S.tg || 0, TG_KHO.tu - 1)] * (1 + them * buoc(S));
export const heHP = S => he(S, TG_KHO.hp), heCong = S => he(S, TG_KHO.cong), heVang = S => he(S, TG_KHO.vang);
// Tỉ lệ rơi đồ của quái so với bảng gốc: thế giới 0 là 50%, mỗi thế giới +5%, từ thế giới 10 mỗi thế giới +1%
export const ROI_TG = { goc: .5, moi: .05, sau: .01 };
export const heRoi = S => +(ROI_TG.goc + ROI_TG.moi * Math.min(S.tg || 0, TG_KHO.tu - 1) + ROI_TG.sau * buoc(S)).toFixed(2);
// Số đặt riêng cho từng thế giới (H: từ thế giới tu trở đi), hết mảng thì lấy số cuối rồi tăng theo hệ số he (heHP hoặc heCong)
export const theoTG = (H, S, he, tu) => { const n = H.length - 1, i = Math.max(0, S.tg - tu); return i <= n ? H[i] : H[n] * he(S) / he({ tg: tu + n }); };
export const bacTG = S => Math.min(BAC_MAX, S.tg || 0);
