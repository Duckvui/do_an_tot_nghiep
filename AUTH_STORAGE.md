# Lưu thông tin đăng nhập

## Website React

- Đăng nhập qua `POST /api/browser/login`, dùng session Laravel với cookie
  `HttpOnly`. Phản hồi đăng nhập web không chứa Bearer token.
- Các yêu cầu Fetch gửi `credentials: include`. Yêu cầu thay đổi dữ liệu và
  xác thực kênh chat gửi `X-XSRF-TOKEN`; CSRF không còn bị bỏ qua trong backend.
- `XSRF-TOKEN` được JavaScript đọc để chống CSRF; đây không phải cookie xác thực.
- `localStorage` chỉ giữ thông tin hiển thị như user, permissions và trang đang
  chọn. Backend vẫn quyết định quyền truy cập. Token cũ được xóa khi tải ứng dụng.
- Đăng xuất gọi backend hủy session trước khi xóa trạng thái giao diện.

Local: mở web bằng `http://localhost:3000` hoặc `http://127.0.0.1:3000`.
API tự dùng cùng hostname tại cổng 8000. Không trộn localhost với 127.0.0.1.
Nếu dùng hostname/cổng khác, cấu hình `REACT_APP_API_ORIGIN`, CORS và
`SANCTUM_STATEFUL_DOMAINS` tương ứng. Web và API cần cùng site cho cookie.

## Ứng dụng Flutter

- Token được lưu bằng `flutter_secure_storage`; các service dùng chung
  `TokenStorage`. SharedPreferences chỉ giữ thông tin không phải bí mật.
- Token plaintext cũ bị xóa, người dùng cần đăng nhập lại.
- Token mobile mới có hạn 7 ngày; đăng xuất thu hồi token đang dùng ở server.
- Nếu mất kết nối khi đăng xuất, app thông báo lỗi để người dùng thử lại.
- Tắt Android Auto Backup để tránh sao lưu dữ liệu secure storage không dùng được
  trên thiết bị khác.

## Chạy lại sau cập nhật

1. Trong backend, chạy `php artisan optimize:clear` nếu đã cache cấu hình/routes.
2. Khởi động lại backend và web rồi đăng nhập lại.
3. Trong mobile, chạy `flutter pub get` nếu chưa cài dependency, sau đó khởi động
   lại app hoàn toàn vì vừa bổ sung native plugin.

Khi triển khai thật, dùng HTTPS và `SESSION_SECURE_COOKIE=true`.
HttpOnly ngăn JavaScript đọc cookie xác thực, không thay thế việc phòng chống XSS
và không ngăn chủ thiết bị xem cookie qua công cụ trình duyệt.

Theo yêu cầu, thay đổi này chưa chạy test hoặc build.
