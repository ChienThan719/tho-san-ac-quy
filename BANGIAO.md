# Bàn giao giữa các phiên

## Đang ở đâu (2/1/2027)

- Xong: Đợt 21a (quầy Rương) và gói tối ưu (Ghép hết, số khung hình, nhạc 56 kbps, tách `CAUTRUC.md`).
- **Việc kế tiếp: Đợt 21b, đã được duyệt, chưa viết dòng code nào.**
  - Mô tả và số liệu: `mota/dot-21.md` mục 4 đến 6. Đọc thêm mục Rương, Cửa hàng đá quý, Skin nghề trong `CAUTRUC.md`.
  - Hình đã có: `thietke/icon-ngoaitrang1.jpeg` (nền hồng), `thietke/icon-ngoaitrang2.jpeg` (nền xanh lá). Lời thoại: nhóm 4 đến 6 trong `thietke/loi-ruong.txt`.
  - Làm xong thì đo lại sức mạnh với boss và Ngục, báo số cho người dùng; không tự đổi máu boss.
- Chờ người dùng báo từ iPad thật: số khung hình, chơi không mạng, sự kiện cuối tuần đầu tiên.
- Để sau: 18c Trung thu, xong trước 8/9/2027. Người dùng chưa muốn Nhiệm vụ người mới và Đấu Trường.

## Cách chuyển bản

1. Làm và chạy đủ test trong container của phiên (trên máy người dùng chỉ chạy `npm test`, không chạy test trình duyệt).
2. Đẩy tạm lên nhánh `claude/...` của phiên, không đẩy `main` từ container.
3. Trên máy người dùng, trong `D:\thosanacquy`: `git status`, `git fetch`, `git checkout origin/<nhánh tạm> -- <file đã đổi>`, `npm test`, commit, đẩy `main`. File bị xóa thì phải `git rm` riêng.
4. Đưa container về `origin/main`, xem lượt đăng Pages, rồi cập nhật artifact bằng các file `game/` đã đổi (trừ `giftcode.html`, `sw.js`).

Máy không hiện ra thì xin nối lại thư mục `thosanacquy`. Thư mục `D:\thi-tran-tho-san` là game cũ: không đụng vào.
