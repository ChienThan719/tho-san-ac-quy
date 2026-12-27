// Âm thanh: file ở am/ (tools/am/cat-am.mjs cắt ra), luật phát ở ui/am.js. Mọi file đã được cắt cho to gần bằng nhau, số ở đây là to nhỏ so với nhau.
export const MUC_AM = ['Tắt', 'Nhỏ', 'Vừa', 'To'], MUC_SO = [0, .35, .65, 1];   // 4 mức của Nhạc và Tiếng động trong Cài đặt
export const NHAC = { tran: 1, dem: 1, rung: 1, dam: 1, nui: .9, nguc: 1, boss: .85, vay: .9, xmas: 1, tet: 1 }, NHAC_CHUNG = .8;   // am/n-<tên>.mp3
export const DOI_NHAC = { cho: 1.2, dan: 2 };   // đứng yên ở nơi mới mấy giây thì đổi bài, chuyển dần trong mấy giây
// Tiếng ngắn: am/t-<tên><số>.mp3; [số kiểu, to, cách nhau ít nhất mấy giây]
export const TIENG = {
  chem: [3, .3, .12], dam: [2, .32, .12], cung: [1, .4, .12], phep: [2, .4, .12], trung: [2, .22, .15], nga0: [2, .4, .15], nga1: [2, .4, .15], nga2: [2, .4, .15], chieu: [2, .45, .15], dap: [1, .8, .3],
  nhat: [2, .7, .3], xu: [2, .6, .1], ren: [1, .7, .1], duoc: [1, .7, .1], truot: [1, .6, .1], ruong: [1, .7, .1], cap: [1, .6, .5], bam: [1, .35, .1], mo: [1, .4, .1], dong: [1, .4, .1],
  phaobay: [1, .3, .2], phaono: [2, .7, .1], sam: [1, .9, 4],
};
export const LAP = { mua: [.6, 2], gio: [.4, 2], chim: [.35, 2], de: [.3, 1.5], lua: [.45, .6] };   // tiếng khung cảnh phát lặp: am/t-<tên>0.mp3; [to, hai lượt chồng lên nhau mấy giây]
export const TOI_DA = 8;   // số tiếng ngắn cùng lúc
