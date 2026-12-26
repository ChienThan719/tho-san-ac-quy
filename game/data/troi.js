// Thời tiết ở ba khu săn (mota/dot-17.md, duyệt 24/12/2026). Mỗi ngày trong game quay một lần, chỉ có ban ngày; phần còn lại là trời quang.
// tiLe: cơ hội mỗi ngày; tg: giây kéo dài; cham: tốc đánh giảm (cộng chung với các % tốc đánh khác); truot: đòn thường dễ trượt hơn; tam: Cung thủ, Pháp sư giảm tầm đánh; hao: thể lực hao thêm;
// nl: nguyên liệu rơi thêm; bienDi: quái Biến dị ra nhiều gấp; exp: EXP thêm; set: cứ nhip giây sét đánh một người đang săn, mất hp phần HP tối đa (không làm ai gục)
export const TROI = {
  mua: { ten: 'Mưa', tiLe: .3, tg: 180, cham: .1, truot: .05, nl: .2 },
  suong: { ten: 'Sương mù', tiLe: .2, tg: 240, tam: .25, truot: .05, bienDi: 3 },
  giong: { ten: 'Giông', tiLe: .1, tg: 180, cham: .15, truot: .08, hao: .3, set: { nhip: 8, hp: .05 }, exp: .3 },
};
export const BAO_TROI = { mua: 'Trời đổ mưa ở các khu săn', suong: 'Sương mù kéo tới các khu săn', giong: 'Giông tới rồi, coi chừng sét!' };
