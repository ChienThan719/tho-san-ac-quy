# Thợ Săn Ác Quỷ: hướng dẫn cho Claude

Đây là bản làm lại từ đầu của game idle **Thị trấn Thợ Săn** (repo cũ `ChienThan719/thi-tran-tho-san`). Ý tưởng giữ nguyên, nhưng code, cấu trúc và test làm mới. Game **phải hoàn toàn nguyên bản**: không sao chép tên, hình, chữ, cốt truyện của game nào. Người chơi chính chơi trên **iPad** (kiểm tra cả màn điện thoại 390px và iPad). Trả lời người dùng bằng **tiếng Việt**.

## Đọc trước khi làm

- `GDD.md`: bản thiết kế, gồm mọi hệ thống của game cũ và thứ tự làm lại đề xuất.
- `solieu-moi.js`: số liệu mới đã chốt khi làm lại (quái Biến dị, kỹ năng). **Ưu tiên hơn số cũ.** Người dùng chốt số mới nào thì ghi cả vào `GDD.md` lẫn file này.
- `solieu-cu.js`: 311 bảng số liệu trích nguyên từ game cũ (giá, tỉ lệ, chỉ số, tên, lời thoại). Số liệu cân bằng **lấy từ đây**; không tự đổi.
- `CREDITS-cu.md`: nguồn và giấy phép hình/âm/font game cũ đã dùng, có thể dùng lại (ghi nguồn sang `CREDITS.md` khi dùng).

## Quy tắc làm việc (bắt buộc)

- **Bàn trước, làm sau.** Chỉ sửa code khi người dùng nói "làm" hoặc tương đương; trả lời các câu hỏi lựa chọn trong đề xuất cũng tính là đồng ý.
- **Không tự ý đổi cân bằng**: tỉ lệ, chỉ số, giá, phần thưởng. Muốn đổi thì đề xuất con số và chờ xác nhận.
- Chi tiết người dùng chưa nói mà mình phải tự chọn → ghi vào báo cáo dưới mục **"Những chỗ mình tự quyết; bạn muốn đổi thì cứ bảo"**.
- **Làm theo đợt**, mỗi đợt kiểm tra xong mới sang đợt sau. Cuối đợt: kiểm tra, chạy test, commit, đẩy lên, báo cáo (skill `/xong-dot` ở repo cũ, chép sang khi có quy trình đăng).
- Tài nguyên hình/âm/font (game làm để chơi riêng, không thương mại): dùng được CC0, CC-BY, CC-BY-SA, CC-BY-NC(-SA), OGA-BY, GPL, MIT, OFL và hình "free for non-commercial / personal use" nếu tác giả cho phép chia sẻ. Luôn ghi nguồn **kèm giấy phép từng bộ** trong `CREDITS.md`. Không dùng hình không ghi giấy phép hoặc lấy từ game/phim khác.
- **Việc nhẹ giao cho ChatGPT / Gemini.** Khi nhận việc, tách phần nhẹ ra và viết sẵn câu lệnh (prompt) để người dùng chép đưa cho chatbot. Phần chữ (lời thoại, tên, mô tả, ý tưởng) giao **ChatGPT**; phần hình (chân dung, icon) giao **Gemini**. Mỗi câu lệnh phải ghi đủ: bối cảnh game (idle game pixel, tự sáng tác, không giống game nào), số lượng, độ dài hoặc kích thước, phong cách, định dạng trả về (danh sách đánh số; hình nền trơn một màu để dễ tách nền) và tên file cần lưu vào `thietke/`. Phần nặng (code, cân bằng, test) Claude tự làm.
- **Mô tả chỉ hiện số của cấp hiện tại** (kỹ năng, công trình, vật phẩm… mọi chỗ có cấp): không ghi khoảng "cấp 1 → cấp tối đa", không kèm số của cấp sau. Người dùng chốt 22/12/2026.
- Số trong chữ tiếng Việt dùng dấu phẩy thập phân ("1,5") và dấu chấm hàng nghìn ("1.000").

## Bài học khi làm lại từ đầu

1. **Ít test hơn nhưng chắc hơn.** Tính năng nhỏ không cần file test riêng. Gộp theo chủ đề ngay từ đầu (tối đa khoảng 15 file: giao diện, kinh tế, chiến đấu, thợ săn, lưu game…). Mỗi test kiểm hành vi chính và một hai lỗi hay gặp, không kiểm từng nút.
2. **Test bằng logic trước, bằng trình duyệt sau.** Phần tính toán (giá, sát thương, kinh nghiệm) viết thành hàm thuần, test bằng `node` chạy dưới 1 giây. Chỉ dùng Playwright cho bố cục điện thoại/iPad, mỗi màn hình một lần.
3. **Tách file ngay từ đầu.** Không dồn hết vào một `index.html` gần 500 KB. Chia `data/` (số liệu cân bằng ở một chỗ), `logic/` (luật chơi, không đụng giao diện), `ui/` (vẽ, menu), `art/`.
4. **Giao diện không vẽ lại liên tục.** Thẻ và menu chỉ vẽ lại khi dữ liệu đổi, không vẽ đều 3 lần mỗi giây, để tránh lỗi bấm hụt ("detached element") làm test chập chờn.
5. **Mỗi phần tử bấm được có `data-act` cố định**, để test và code dùng chung một cách bấm.
6. **Thiết kế trước khi code.** Mỗi đợt có một trang mô tả ngắn (màn hình nào, nút nào, số liệu nào); người dùng duyệt xong mới làm. Hình, thoại, tên giao ChatGPT/Gemini song song.
7. **Bản lưu có số phiên bản và hàm chuyển đổi**, để đổi cấu trúc dữ liệu không làm hỏng save cũ.
8. **Đợt nhỏ, đẩy thường xuyên.** Mỗi đợt nên xong trong 1 buổi; chạy cả bộ test chỉ ở cuối đợt.

## Cấu trúc code

- `game/`: toàn bộ bản chạy, không cần build. `data/` số liệu, `logic/` luật chơi (hàm thuần, không đụng giao diện), `ui/` vẽ và bảng, `art/` hình.
- `game/art/*`, `game/data/nguon.js` và `CREDITS.md` do công cụ tạo, **không sửa tay**: `node tools/art/cat-hinh.mjs` (công trình, icon), `node tools/art/ve-nen.mjs` (nền; chạy lại khi đổi chỗ công trình), `python3 tools/art/ghi-nguon.py` (ghi nguồn).
- Hình công trình Gemini nằm ở `thietke/`; bảng `GEMINI` trong `cat-hinh.mjs` đặt cỡ, lật gương và chỗ khói. Đèn đêm được dò tự động. Thêm hoặc thay ảnh xong thì chạy `cat-hinh.mjs`, đổi cỡ hay vị trí thì chạy thêm `ve-nen.mjs`. 8 đồ trang trí (giếng, lều, tháp canh…) cũng ở bảng `GEMINI`; `ve-nen.mjs` ghi chỗ đứng ra `game/art/nen-vat.js`, bản đồ vẽ chúng xen với công trình.
- Icon Gemini: lưu `thietke/icon-app.png` và `thietke/icon-giaodien.png` (lưới 4 × 3, thứ tự ở `TEN_ICON` trong `cat-hinh.mjs`) rồi chạy `cat-hinh.mjs`.
- Chân dung thợ săn Gemini: `thietke/ts-<nghề>-<nam|nu>.png` → `game/art/chandung/`, dùng ở danh sách và lúc triệu hồi; thẻ một người dùng hình trên bản đồ. Thay hình thì chạy `node tools/art/cat-hinh.mjs thosan`.
- Hình thợ săn trên bản đồ (`game/art/thosan/`, `game/art/thosan.js`) trích nguyên từ game cũ; `ui/nguoi.js` ghép lớp và đổi màu. Trạng thái lúc chạy của thợ săn nằm ở `h.r`, không vào bản lưu. Đường đá trong `logic/duong.js` phải khớp `nen-thitran.js`.
- Đổi cấu trúc bản lưu: tăng `PHIEN_BAN` và thêm hàm vào `CHUYEN_DOI` trong `game/logic/luu.js`.
- Khu săn (`rung`, `dam`, `nui`): số liệu ở `KHU` trong `data/quai.js`, loài quái đánh số 0–5 nối tiếp theo khu, luật ở `logic/san.js`, tiền ở `logic/kinhte.js`. Quái và chữ bay nằm ở `S.r.<khu>` (không lưu); `h.r.c` là cảnh thợ săn đang đứng (`tran` hoặc mã khu), `khuCua(h)` là khu người đó nên săn. Nền: `node tools/art/ve-rung.mjs [khu]`. Cây và tàn tích chỉ đặt quanh viền bản đồ (hàm `vien` trong `nen-thitran.js`), trong thị trấn cũng không trồng cây hay để đống đổ nát (người dùng chốt). Hình quái và icon nguyên liệu Gemini: thay `thietke/rungsuong`, `damlay`, `nuilua`, `icon-nguyenlieu`, `icon-nguyenlieu2` (.png hoặc .jpeg) rồi chạy `node tools/art/cat-quai.mjs`; chỗ chân đứng ở `CHAN` trong `ui/bando.js`.
- Bản đồ: 4 mảnh 2800 × 1680 ghép thành hình thoi lớn, chỗ đặt ở `VI_TRI` (`data/quai.js`). Luật chơi dùng tọa độ trong từng mảnh, `doiCho` đổi mảnh; `ui/bando.js` cộng `VI_TRI` khi vẽ. Hàm `ngoai` trong `nen-thitran.js` giữ trang trí ở hai cạnh quay ra ngoài. Hào nước (`HAO`), cầu (`cau`) và vách đá (`vach`, vẽ trên nền Đầm Lầy) cũng ở file đó; đổi `CONG_SAN` hoặc `MEP` thì dời cầu và lối qua vách theo.
- Thế giới và thức tỉnh: `S.tg` là thế giới đang mở (0–50; từ 6 cần Lõi của thế giới ngay trước, `S.loi` là số thế giới của Lõi đang giữ), `h.sao` số lần thức tỉnh, `h.viec` `{o, t}` là đang ở Cây Thế Giới (`tree`) hoặc Khu tập luyện (`train`), còn `t` giây. Số `data/thegioi.js`, luật `logic/thegioi.js`. Quái, tiền, EXP nhân hệ số thế giới: `heHP` (máu), `heCong` (công, thủ), `heVang` (vàng, thuế, EXP), ba số chỉ khác nhau từ thế giới 10 (`TG_KHO`); đồ rơi từ quái nhân `heRoi` (`ROI_TG`); quái rơi nguyên liệu bậc `bacTG(S)` (tối đa 5); `sanDuoc` cho biết ai còn được đi săn. Bậc đang xem ở Lò rèn và Kho là `U.bac`.
- Hai boss (`BO.nui` Núi Lửa, `BO.hu` Hư Không từ thế giới 5): số `data/boss.js`, luật `logic/boss.js`, trận đang đánh ở `S.r.boss` (không lưu; `k` loại boss, `m` boss, `de` các đệ), giờ chờ `S.bossCho`, `S.huCho`, số lần hạ boss Hư Không `S.huHa` (có lưu), ô `#boss` vẽ bởi `veBoss` trong `ui/chinh.js`. Hình: `thietke/boss-nuilua`, `icon-tinhchat` (nền hồng), `boss-hukhong`, `icon-loithegioi` (nền xanh lá) rồi chạy `cat-quai.mjs`.
- Nấu món ở bốn nơi phục vụ: `S.bep` (có lưu), số và tên món `data/bep.js`, luật `logic/bep.js`, giao diện `thucDon` trong `ui/bang.js`. Icon: thay `thietke/icon-monan` (6 × 4, nền hồng) rồi chạy `cat-quai.mjs`.
- Nguyên liệu ghi là `tên.bậc` (`long.0`): túi ở `h.tui`, kho ở `S.kho`. Thu nhập gần đây ở `S.nhip`, `logic/vangmat.js` dùng để tính thưởng khi vắng mặt.
- Trang bị: món có mã khu `k` và mảng dòng phụ `p`; các dòng khai ở `LOAI`, `DONG3`, chữ ở `DONG`, tác dụng khi đánh ở `danhThuong`/`trungDon` (`logic/san.js`). Số liệu `data/trangbi.js`, luật `logic/trangbi.js`, giao diện `ui/bangtrangbi.js` (trạng thái giao diện là `U` trong `ui/chinh.js`). Món trong kho ở `S.tb`, đang mặc ở `h.tb[ô]`, `h.mua` là id món đã trả tiền đang tới lấy. Đá cường hóa và Đá Ánh Sáng nằm chung `S.kho` (`cuong.0`, `sang.0`). Icon Gemini: thay `thietke/icon-trangbi.png`, `thietke/icon-da.png`, `thietke/icon-vukhi6.jpeg` (5 vũ khí bậc 6), `thietke/icon-giap6.jpeg` (nền xanh lá) rồi chạy `node tools/art/cat-trangbi.mjs`.
- Nâng trang bị (tăng bậc, Thần, phát triển, tiềm ẩn): số `data/nangdo.js`, luật `logic/nangdo.js`, giao diện `khoiNangDo` trong `ui/bangtrangbi.js`, mô tả `mota/nang-trang-bi.md`. Trên món: `th`, `pt`, `ta`, `tm`. Tên vật phẩm có bậc lấy bằng `tenVP` (`dathan.0` → `dathan.4` là Đá Thần I → V). Icon 6 vật phẩm này cắt từ `thietke/icon-nangdo` bằng `cat-quai.mjs`.
- Vũ khí bậc 6 là khu đồ `thu` (Cự Thú) trong `KHU_TB`, `LOAI`, luôn bậc 6 (`bac`); vũ khí: ATK riêng từng nghề (`nghe`), dòng riêng ở `DONG6`, số của chiêu ở `HIEU_LUC`, chạy trong `danhThuong` và `chieu` (`logic/san.js`). `dpsThuong` là DPS đòn thường, `dps` cộng cả chiêu. Mô tả `mota/do-bac-6.md`.
- Giáp, trang sức bậc 6 (`thu`, loại `tuy`): `mot` là số chính, `kho: true` nghĩa là dòng quay từ `KHO_DONG`, tên dòng nằm ở `it.d`. Đổi dòng, chất lượng, % ở `logic/doidong.js` (giá `DOI` trong `data/nangdo.js`), chờ người chơi chọn ở `it.dq`, `it.dd` (có lưu); giao diện `khoiDoi`. Hao no đủ, tâm trạng, thể lực tính bằng `hao` (`logic/thosan.js`).
- Từ thế giới 6 (`TG_QUAI_MOI`) ba khu dùng 3 loài mới đánh số 6–8 và 6 tinh chất quái (`TINH_CHAT`, `ROI_TC` trong `data/quai.js`). Hình: `thietke/quai-moi` (2 cột đứng/đánh × 3 hàng, khung cắt từng con khai trong `cat-quai.mjs`) và `thietke/icon-tinhchat-quai`.
- Bí cảnh (cảnh `bi`, bản đồ riêng ở `VI_TRI.bi`): số `data/bicanh.js`, luật `logic/bicanh.js`, bảng `ui/bangbicanh.js`, mô tả `mota/bi-canh.md`. `S.bc` có lưu (máu, rương, xếp hạng, giờ nghỉ), lượt đang đánh ở `S.r.bi.luot` không lưu, `h.r.bc` là mã bí cảnh khi đang trong đội. Nền: `node tools/art/ve-bicanh.mjs`. Hình boss `thietke/boss-thegioi` (bản đồ phủ màu theo trạng thái), icon `thietke/icon-cuthu`, cắt bằng `cat-quai.mjs`. Lời thoại `bc*` trong `LOI`.
- Bí cảnh Diệt Thế (cảnh `dt`, boss thế giới, từ thế giới 10): bí cảnh riêng nhưng chung code với `bi` (`CANH_BC`, `BANG_BC`, tham số `k`); số `DIET_THE`, phần có lưu `S.dt` (`cho`: giây chờ mọc lại), lượt ở `S.r.dt.luot`, `h.r.bc` là mã bí cảnh đang vào. Mô tả `mota/boss-the-gioi.md`. Nền: `node tools/art/ve-dietthe.mjs`; boss `thietke/boss-dietthe` và `icon-nhua` cắt bằng `cat-quai.mjs`. Lời thoại `dt*` trong `LOI`. Đo sức đội: `node tools/do-boss.mjs ngau cong`; **sức công boss là số tạm, chốt sau khi có nghề 2, 3, 4**.
- Kỹ năng: `KY_NANG` trong `data/thosan.js`, `{a|b}` là số ở cấp 1 và cấp tối đa, `moTaKN` (`logic/kynang.js`) tính ra số của một cấp. Icon Gemini: thay `thietke/icon-kynang.jpeg` (3 × 5) rồi chạy `node tools/art/cat-kynang.mjs`.
- Học viện: số `data/kynang.js` (`SK`, `HOC`), số của một cấp `kn(h, i)`, luật học `logic/hocvien.js` (`h.kn` cấp 3 kỹ năng, `h.hoc` kỹ năng đã trả tiền đang tới học, `S.tuHoc`), tung chiêu `logic/chieu.js`, bảng `ui/banghocvien.js`, hiệu ứng `veChieu` trong `ui/bando.js`. Lúc chạy: `h.r.cd` giây hồi, `h.r.hl` giây hiệu lực, `h.r.nghiC` nghỉ giữa hai chiêu (test muốn tắt chiêu thì đặt số lớn), trên quái là `m.choang`, `m.cham` (`nhipDanh`). `dpsKN(h)` là DPS trên thẻ, tính cả kỹ năng. Nghề 2 (7b) chưa làm: icon ở `thietke/icon-nghe2`, lời thoại là nhóm 5 của `thietke/loi-hoc-vien.txt`.
- Thanh lệnh của Linh: nút và việc từng lệnh ở `logic/lenh.js` (`nutCua`, `lamLenh`, hàm thuần), lời thoại `data/linh.js`, giao diện `ui/thanhlenh.js` và `#lenh`. Trạng thái thanh là `L` trong `ui/chinh.js`; chỉ dựng lại khi mở nhóm hoặc sau một lệnh. Lệnh để lại dấu trên người: `h.diBan` (đi bán), `h.r.ve`/`h.r.nghi` (về thị trấn rồi nghỉ), `h.khu` (khu săn, có lưu). Ảnh Linh và 5 icon nhóm: `node tools/art/cat-linh.mjs`.
- Kiểm tra: `npm test` (logic, dưới 1 giây) và `npm run test:man-hinh` (điện thoại, iPad ngang, iPad dọc; khoảng 1 phút). Chạy thử: `npm start`.

## Nơi đăng

- **Máy người dùng trước, git sau.** Sửa và kiểm tra trong `D:\thosanacquy` trên máy người dùng (máy Cirilla), xong mới commit và đẩy lên git từ đó. Máy không kết nối được thì báo người dùng và chờ, không tự đẩy lên git trước.
- Git: nhánh `main`, đẩy thẳng lên `main` (không tạo pull request). Chưa có GitHub Pages.
- **Bản chơi (artifact riêng của người dùng):** slug `3af3ae43-9793-4f3d-be7e-d8127ed0a5d5`. Cuối đợt: `get_artifact` lấy version, rồi `publish_files` các file trong `game/` đã đổi, giữ nguyên đường dẫn. Khung artifact chặn service worker, tải file xuống và `alert/confirm`.
- Game cũ vẫn giữ nguyên ở repo cũ và artifact cũ để người chơi tiếp tục chơi.
