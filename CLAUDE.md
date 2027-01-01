# Thợ Săn Ác Quỷ: hướng dẫn cho Claude

Đây là bản làm lại từ đầu của game idle **Thị trấn Thợ Săn** (repo cũ `ChienThan719/thi-tran-tho-san`). Ý tưởng giữ nguyên, nhưng code, cấu trúc và test làm mới. Game **phải hoàn toàn nguyên bản**: không sao chép tên, hình, chữ, cốt truyện của game nào. Người chơi chính chơi trên **iPad** (kiểm tra cả màn điện thoại 390px và iPad). Trả lời người dùng bằng **tiếng Việt**.

## Đọc trước khi làm

- `BANGIAO.md`: việc đang dở và cách chuyển bản qua máy người dùng. **Đọc đầu tiên**, cập nhật cuối mỗi đợt.
- `GDD.md`: bản thiết kế, gồm mọi hệ thống của game cũ và thứ tự làm lại đề xuất.
- `solieu-moi.js`: số liệu mới đã chốt khi làm lại (quái Biến dị, kỹ năng). **Ưu tiên hơn số cũ.** Người dùng chốt số mới nào thì ghi cả vào `GDD.md` lẫn file này.
- `solieu-cu.js`: 311 bảng số liệu trích nguyên từ game cũ (giá, tỉ lệ, chỉ số, tên, lời thoại). Số liệu cân bằng **lấy từ đây**; không tự đổi.
- `CREDITS-cu.md`: nguồn và giấy phép hình/âm/font game cũ đã dùng, có thể dùng lại (ghi nguồn sang `CREDITS.md` khi dùng).

## Quy tắc làm việc (bắt buộc)

- **Bàn trước, làm sau.** Chỉ sửa code khi người dùng nói "làm" hoặc tương đương; trả lời các câu hỏi lựa chọn trong đề xuất cũng tính là đồng ý.
- **Không tự ý đổi cân bằng**: tỉ lệ, chỉ số, giá, phần thưởng. Muốn đổi thì đề xuất con số và chờ xác nhận.
- Chi tiết người dùng chưa nói mà mình phải tự chọn → ghi vào báo cáo dưới mục **"Những chỗ mình tự quyết; bạn muốn đổi thì cứ bảo"**.
- **Làm theo đợt**, mỗi đợt kiểm tra xong mới sang đợt sau. Cuối đợt: kiểm tra, chạy test, commit, đẩy lên, báo cáo (skill `/xong-dot` ở repo cũ, chép sang khi có quy trình đăng).
- **Mỗi đợt một phiên mới, trả lời ngắn gọn.** Xong đợt thì đưa câu lệnh ngắn để người dùng dán vào phiên mới. Thấy mình bắt đầu quên hoặc nhầm thì dừng ở chỗ an toàn, ghi việc dở vào `BANGIAO.md`, rồi báo người dùng sang phiên mới. Người dùng chốt 2/1/2027 (thay cho nhắc `/compact`).
- Tài nguyên hình/âm/font (game làm để chơi riêng, không thương mại): dùng được CC0, CC-BY, CC-BY-SA, CC-BY-NC(-SA), OGA-BY, GPL, MIT, OFL và hình "free for non-commercial / personal use" nếu tác giả cho phép chia sẻ. Luôn ghi nguồn **kèm giấy phép từng bộ** trong `CREDITS.md`. Không dùng hình không ghi giấy phép hoặc lấy từ game/phim khác.
- **Việc nhẹ giao cho ChatGPT / Gemini.** Khi nhận việc, tách phần nhẹ ra và viết sẵn câu lệnh (prompt) để người dùng chép đưa cho chatbot. Phần chữ (lời thoại, tên, mô tả, ý tưởng) giao **ChatGPT**; phần hình (chân dung, icon) giao **Gemini**. Mỗi câu lệnh phải ghi đủ: bối cảnh game (idle game pixel, tự sáng tác, không giống game nào), số lượng, độ dài hoặc kích thước, phong cách, định dạng trả về (danh sách đánh số; hình nền trơn một màu để dễ tách nền) và tên file cần lưu vào `thietke/`. Phần nặng (code, cân bằng, test) Claude tự làm.
- **% cộng thêm không bao giờ tính như chỉ số gốc.** Mọi % ATK, HP, DEF (dòng phụ, Bí Pháp, thưởng Ngục, kỹ năng, chiêu vài giây, nghề 2, 3, 4) cộng hết với nhau rồi nhân **một lần** lên ATK gốc; không % nào nhân lên % nào. Chỉ số gốc **chỉ gồm**: điểm nâng, cấp, thức tỉnh, chỉ số theo nghề, tính cách, dòng chính của trang bị (người dùng chốt); còn lại đều là % cộng thêm. Nói gọn: hiệu ứng ghi số cụ thể (+500 ATK) là gốc, ghi % là cộng thêm. Thêm hiệu ứng mới thì cộng vào `atkThem` trong `chiSo` (`logic/thosan.js`); một đòn riêng được thêm % ATK thì dùng `c.atkGoc`. Người dùng chốt 23/12/2026.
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
- Đổi cấu trúc bản lưu: tăng `PHIEN_BAN` và thêm hàm vào `CHUYEN_DOI` trong `game/logic/luu.js`.
- Kiểm tra: `npm test` (logic, dưới 1 giây) và `npm run test:man-hinh` (điện thoại, iPad ngang, iPad dọc; khoảng 1 phút). Chạy thử: `npm start`.
- **Chi tiết từng phần nằm ở `CAUTRUC.md`** (file nào, biến nào, hình lấy ở đâu, luật riêng đã chốt). Trước khi sửa phần nào **phải đọc mục của phần đó** (`grep -n "^- Thú cưng" CAUTRUC.md`), không đọc cả file. Thêm hoặc đổi cách làm thì cập nhật ở đó, không thêm vào file này. Các mục:
  - Hình và bản đồ: Hình công trình Gemini, Icon Gemini, Chân dung thợ săn Gemini, Hình thợ săn trên bản đồ, Dáng quái và boss, Ánh sáng, Skin nghề, Bản đồ.
  - Săn quái, boss, bí cảnh: Khu săn, Thế giới và thức tỉnh, Hai boss, Quỷ Vây Thành, Thời tiết, Nguyên liệu ghi là `tên.bậc`, Từ thế giới 6, Bí cảnh, Bí cảnh Diệt Thế, Ngục Sâu, Đo Ngục.
  - Thợ săn: lệnh, kỹ năng, nghề: Thú cưng, Kỹ năng, Học viện, Nghề 2, Nghề 3, Nghề 4, Bí Pháp, Thanh lệnh của Linh, Đi tới nơi rồi mới tương tác.
  - Trang bị: Trang bị, Nâng trang bị, Vũ khí bậc 6 là khu đồ `thu`, Giáp, trang sức bậc 6, Đồ bậc 7 là khu đồ `nguyet`, Vũ khí bậc 8 là khu đồ `diet`, Mũ.
  - Thị trấn và phần thưởng: Nấu món ở bốn nơi phục vụ, Bốn công trình mới, Tiệm thuốc, Bảng tin làng, Sự kiện theo mùa, Sự kiện cuối tuần, Nhiệm vụ ngày, Điểm danh, Thành tựu, Thám hiểm, Sổ tay quái vật, Cửa hàng đá quý, Rương, Ngoại trang, Mã quà.
  - Giao diện, âm thanh, chơi không mạng: Âm thanh, Vỏ giao diện, Chơi không mạng.

## Nơi đăng

- **Máy người dùng trước, git sau.** Sửa và kiểm tra trong `D:\thosanacquy` trên máy người dùng (máy Cirilla), xong mới commit và đẩy lên git từ đó. Máy không kết nối được thì báo người dùng và chờ, không tự đẩy lên git trước.
- Git: nhánh `main`, đẩy thẳng lên `main` (không tạo pull request).
- **Bản chơi (artifact riêng của người dùng):** slug `3af3ae43-9793-4f3d-be7e-d8127ed0a5d5`. Cuối đợt: `get_artifact` lấy version, rồi `publish_files` các file trong `game/` đã đổi, giữ nguyên đường dẫn. Khung artifact chặn service worker, tải file xuống và `alert/confirm`.
- **Bản chơi không mạng (GitHub Pages, công khai):** https://chienthan719.github.io/tho-san-ac-quy/. Đẩy `main` có đổi `game/` thì `.github/workflows/pages.yml` tự chạy `npm test`, gói và đăng; cuối đợt xem lượt chạy có xong không.
- Game cũ vẫn giữ nguyên ở repo cũ và artifact cũ để người chơi tiếp tục chơi.
