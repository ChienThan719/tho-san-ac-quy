// Thú cưng (mota/dot-11.md mục 6, duyệt 24/12/2026). so: cộng cho người dắt ở bậc Thường, Hiếm, Huyền thoại.
export const THU = {   // cũng là thứ tự hàng trong art/thucung.webp (3 × 11: đứng, chạy, chạy)
  wolf: { ten: 'Sói', cs: 'atk', chu: 'ATK', so: [.05, .1, .15] }, tur: { ten: 'Rùa', cs: 'def', chu: 'DEF', so: [.05, .1, .15] }, owl: { ten: 'Cú', cs: 'crit', chu: 'tỉ lệ chí mạng', so: [.03, .06, .09] },
  cat: { ten: 'Mèo', cs: 'aspd', chu: 'tốc đánh', so: [.05, .1, .15] }, rab: { ten: 'Thỏ', cs: 'spd', chu: 'tốc chạy', so: [.1, .2, .3] },
  // thú theo mùa: không nở từ trứng, chỉ đổi ở Quầy quà (data/mua.js)
  pen: { ten: 'Chim Cánh Cụt', cs: 'def', chu: 'DEF', so: [.05, .1, .15], mua: true }, lxc: { ten: 'Mèo Lì Xì', cs: 'aspd', chu: 'tốc đánh', so: [.05, .1, .15], mua: true }, dth: { ten: 'Thỏ Đèn', cs: 'spd', chu: 'tốc chạy', so: [.1, .2, .3], mua: true },
  // chỉ ra từ rương Thú cưng (data/ruong.js); bay: lúc đứng cũng vỗ cánh
  rong: { ten: 'Rồng Con', cs: 'atk', chu: 'ATK', so: [.05, .1, .15], ruong: true }, cao: { ten: 'Cáo Lửa', cs: 'crit', chu: 'tỉ lệ chí mạng', so: [.03, .06, .09], ruong: true }, doi: { ten: 'Dơi Đêm', cs: 'aspd', chu: 'tốc đánh', so: [.05, .1, .15], ruong: true, bay: true },
};
export const O_THU = ['thu', 'thu2'], SAO_THU2 = 3;   // hai ô thú trên thợ săn (h.thu, h.thu2), ô thứ hai mở khi thức tỉnh từng này lần; hai con phải khác loài
export const DS_THU = Object.keys(THU), DS_TRUNG = DS_THU.filter(k => !THU[k].mua && !THU[k].ruong), BAC_THU = [['Thường', '#cfc4b2'], ['Hiếm', '#6fb7f0'], ['Huyền thoại', '#ffc04a']];
// roi: tỉ lệ rơi trứng mỗi tầng Ngục Sâu vượt qua; ap: giây ấp một quả; tiLe: nở ra bậc nào; ghep: mấy con cùng loài, cùng bậc thành 1 con bậc trên
export const TRUNG = { roi: .02, ap: 1800, tiLe: [.7, .25, .05], ghep: 3 };
export const tenThu = t => THU[t.l].ten + ' ' + BAC_THU[t.b][0];
