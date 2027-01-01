# Bàn giao giữa các phiên

## Đang ở đâu (2/1/2027)

- Xong: Đợt 21 (21a quầy Rương, 21b ngoại trang) và gói tối ưu.
- Đo lại sau 21b, chưa đổi máu boss; A là đủ 8 bộ, B là thêm 4 món Huyền thoại mỗi người:
  - Boss Hư Không, đội đồ trung bình ở thế giới 8: hạ trong khoảng 460 giây → A 355 → B 290 (trung bình 4 lượt, lượt thua tính 600 giây).
  - Boss tuần, boss thế giới, đội mạnh nhất: sát thương A +2%, B +3 đến 4%. Đội đồ trung bình đánh boss tuần: B +7%.
  - Ngục, đội trung bình: bậc 3 sâu hơn vài tầng; bậc 4, 5 đội không có Hiệp sĩ trước dừng ở tầng 49, nay hạ được Chúa Ngục; bậc 6 vẫn dừng ở tầng 50.
- Việc kế tiếp: chưa chốt, hỏi người dùng.
- Chờ người dùng báo từ iPad thật: số khung hình, chơi không mạng, sự kiện cuối tuần đầu tiên.
- Để sau: 18c Trung thu, xong trước 8/9/2027. Người dùng chưa muốn Nhiệm vụ người mới và Đấu Trường.

## Cách chuyển bản

1. Làm và chạy đủ test trong container của phiên (trên máy người dùng chỉ chạy `npm test`, không chạy test trình duyệt).
2. Đẩy tạm lên nhánh `claude/...` của phiên, không đẩy `main` từ container.
3. Trên máy người dùng, trong `D:\thosanacquy`: `git status`, `git fetch`, `git checkout origin/<nhánh tạm> -- <file đã đổi>`, `npm test`, commit, đẩy `main`. File bị xóa thì phải `git rm` riêng.
4. Đưa container về `origin/main`, xem lượt đăng Pages, rồi cập nhật artifact bằng các file `game/` đã đổi (trừ `giftcode.html`, `sw.js`).

Máy không hiện ra thì xin nối lại thư mục `thosanacquy`. Thư mục `D:\thi-tran-tho-san` là game cũ: không đụng vào.
