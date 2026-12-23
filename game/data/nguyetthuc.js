// Đồ bậc 7 Nguyệt Thực (khu đồ `nguyet` trong data/trangbi.js): trạng thái nghề của vũ khí, hiệu ứng bộ, đổi viên Cự Thú.
// Người dùng chốt 23/12/2026: TT7, TB7, DOI_CUTHU trong solieu-moi.js, mô tả mota/dot-10.md.
// Trạng thái kéo dài tg giây. nghe: phần chung của nghề; nghe2, nghe3: thứ tự hướng, nhánh như SK2, SK3 (data/kynang.js).
// dat: đổi số thành; x: nhân ("tăng"); them: cộng thẳng ("tăng thêm"); tgMinh: giây thêm chỉ cho người thi triển; haiDon: nhân cả hai đòn của kỹ năng 1; stDon: nhân vào đòn thường; giamSTNhan: nhận ít sát thương hơn.
export const TT7 = {
  tg: 10,
  nghe: { war: { def: -.1 }, kni: { hutMau: .1 }, arc: { tocDanhX: 1.8 }, mag: { crit: .1 }, ass: { giamSTNhan: .1 } },
  nghe2: {
    war: [{ x: { donTayTrai: 1.2 } }, { x: { dps: 5.2 } }, { dat: { tiLe: 1 }, x: { dps: 1.5 } }],
    kni: [{ them: { mienNhiem: 6 } }, { haiDon: 2.5 }, { them: { stThemNhan: .05 } }],
    arc: [{ x: { dpsMoiDot: 4.5 } }, { x: { dps: 4 } }, { x: { dps: 3 } }],
    mag: [{ x: { dpsMoiDot: 4.7 } }, { x: { dps: 4 } }, { x: { dps: 4.2 } }],
    ass: [{ haiDon: 2.5 }, { x: { dps: 5 } }, { x: { dpsMoiNhip: 4.5 } }],
  },
  nghe3: {
    war: [{ tgMinh: 10 }, { dat: { tiLeBoQuaDEFvaNe: 1 }, stDon: 1.5 }, { x: { dpsMoiNhip: 4 } }],
    kni: [{ tgMinh: 10 }, { x: { dpsX: 2 }, dat: { nhip: 1 }, giamSTNhan: .15 }, { them: { tg: 10 } }],
    arc: [{ them: { hoiHPNoDuTamTrang: .04 } }, { x: { dpsMoiNhip: 5 } }, { dat: { tiLeBoQuaNeVaDEF: 1 } }],
    mag: [{ x: { stGoc: 1.1 } }, { them: { giamAtkQuaiQuanh: .05 } }, { x: { atk: 14 } }],
    ass: [{ x: { dps: 4 } }, { x: { dps: 4.5 } }, { x: { dpsMoiNhip: 4 } }],
  },
};
export const TEN_TT = { war: 'Nguyệt Cuồng', kni: 'Nguyệt Thuẫn', arc: 'Nguyệt Nhãn', mag: 'Nguyệt Triều', ass: 'Nguyệt Ảnh' };
// Hiệu ứng bộ Trăng che, đếm trên các ô o (không tính vũ khí, Mũ, Đai). 3 món: HP dưới nguong thì có khiên bằng khien HP trong tg giây, hồi cho giây. 5 món: mỗi chuKy giây đi đánh có tg giây cuối luôn chí mạng, thêm cdmg.
export const BO7 = { k: 'nguyet', o: ['arm', 'pant', 'glv', 'nek', 'ring'], 3: { nguong: .3, khien: .25, tg: 6, cho: 45 }, 5: { chuKy: 20, tg: 5, cdmg: .5 } };
export const CDR_MAX = .2;   // tổng dòng giảm hồi chiêu không quá mức này
// khac viên đổi 1 viên loại khác trong loai; nguyettinh viên bất kỳ trong loai đổi 1 Nguyệt Tinh
export const DOI_CT = { loai: ['huyettinh', 'thachtinh', 'doctinh'], khac: 2, nguyettinh: 3 };
