# WordPop! — phiên bản lưu tiến độ bằng Backend + SQLite

Phiên bản này giữ nguyên trò chơi ghép thẻ. Các phần mới thêm vào:

- Đăng ký và đăng nhập tài khoản.
- Lưu mật khẩu dưới dạng hash bằng `bcryptjs` (không lưu mật khẩu gốc).
- Lưu kết quả mỗi ván vào SQLite.
- Hiển thị tổng lượt chơi, số ván hoàn thành, điểm cao nhất, thống kê theo chủ đề và 10 ván gần đây.
- Lưu ván đang chơi và hỏi người dùng có muốn khôi phục khi mở lại trang.
- Lưu lựa chọn bật/tắt âm thanh bằng `localStorage` trên trình duyệt.

## 1. Cấu trúc thư mục

```text
WordPop_progress/
├── index.html
├── script.js
├── style.css
├── settings.json
├── README.md
└── backend/
    ├── package.json
    ├── server.js
    ├── database.js
    └── wordpop.db       (tự tạo sau lần chạy backend đầu tiên)
```

## 2. Cài đặt và chạy

Cần cài Node.js bản LTS (khuyến nghị Node.js 20 trở lên).

1. Mở thư mục `WordPop_progress` bằng VS Code.
2. Mở Terminal trong VS Code và chuyển vào thư mục backend:

   ```bash
   cd backend
   ```

3. Cài các thư viện cần thiết:

   ```bash
   npm install
   ```

4. Khởi động backend:

   ```bash
   npm start
   ```

5. Giữ Terminal backend đang chạy. Mở `index.html` bằng Live Server từ thư mục gốc. `settings.json` đã cấu hình Live Server ở cổng `5501`, ví dụ:

   ```text
   http://127.0.0.1:5501
   ```

6. Tạo tài khoản trong khung WordPop! Account rồi chọn một chủ đề để chơi.

Có thể kiểm tra backend đã chạy bằng cách mở `http://localhost:3000/api/health`. Kết quả mong đợi là JSON có `"status": "ok"`.

## 3. Kiểm tra tính năng lưu tiến độ

- Đăng ký tài khoản, chơi xong một ván: bảng tiến độ cập nhật và kết quả xuất hiện trong lịch sử.
- Bắt đầu một ván mới, ghép một vài cặp rồi tải lại trang: trang sẽ hỏi có muốn khôi phục ván đang chơi không.
- Đăng xuất rồi đăng nhập lại cùng tài khoản: lịch sử và thống kê vẫn còn.
- Tạo tài khoản khác: tài khoản mới không nhìn thấy tiến độ của tài khoản cũ.

## 4. Dữ liệu được lưu ở đâu?

SQLite database nằm tại `backend/wordpop.db` và được tự động tạo khi backend khởi động lần đầu.

Các bảng:

- `users`: tài khoản và mật khẩu đã hash.
- `game_sessions`: lịch sử các ván chơi, điểm, số lượt, thời gian và chủ đề.
- `active_games`: trạng thái ván đang chơi để khôi phục.

Có thể dùng tiện ích SQLite trong VS Code để mở `backend/wordpop.db` và xem dữ liệu.

## 5. Lưu ý phạm vi

Đây là bản demo chạy local trên một máy, phù hợp để trình bày luồng frontend → API backend → database. SQLite hiện nằm trên máy đang chạy backend, nên chưa tự đồng bộ giữa nhiều máy. Muốn dùng nhiều thiết bị cần triển khai backend và database lên máy chủ/cloud.

Điểm số được gửi từ trình duyệt lên backend, phù hợp cho đồ án/demo. Một sản phẩm thực tế cần bổ sung kiểm tra luật chơi ở server để chống sửa điểm từ trình duyệt, giới hạn đăng nhập và cấu hình secret bảo mật riêng.
