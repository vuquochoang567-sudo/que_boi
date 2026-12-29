# Gieo quẻ đầu năm

[Mở trang sự kiện](https://que-boi-drviet.vercel.app/) · [Xem thử màn chào](https://que-boi-drviet.vercel.app/?chao=1) · [Tạo mã QR](https://que-boi-drviet.vercel.app/?tao-qr=1) · [Ảnh QR để in](./QR-DRVIET.png)

## Trải nghiệm của khách

1. Khách quét QR và thấy dê vàng chạy qua dưới màn pháo bông cùng lời chào trong 3,6 giây. Khách có thể bấm **Bỏ qua**. Tiếp theo, nút **Mở Fanpage trên Facebook** xuất hiện và trang tự chuyển đến Fanpage sau 1,5 giây. Nếu trình duyệt chặn, khách bấm nút này.
2. Khách nhấn **Theo dõi**. Nếu Facebook mở trong trình duyệt, khách bấm **Quay lại**. Nếu điện thoại mở ứng dụng Facebook, khách chuyển về tab trình duyệt ban đầu.
3. Nút **Xem lời chúc** xuất hiện khi khách quay lại. Lần bấm đầu tiên sẽ chọn ngẫu nhiên một trong 30 lời chúc cùng mã quà tặng.
4. Nút đổi thành **Xem lại lời chúc**. Khi tải lại trang hoặc quét lại QR bằng cùng trình duyệt, khách xem được quẻ cũ mà không phải mở lại Fanpage.

Quẻ được lưu theo sự kiện trên trình duyệt. Đổi trình duyệt, đổi thiết bị hoặc xóa dữ liệu trang có thể cho kết quả mới. Nếu trình duyệt chặn lưu trữ, quẻ chỉ được giữ trong phiên hoặc trang đang mở.

Trang ghi nhận việc rời đi và quay lại sau khi mở Fanpage. Website không xác minh lượt theo dõi. Trạng thái đã quay lại được giữ trong phiên của tab để tránh chuyển hướng lặp khi tải lại.

Thêm `?chao=1` để xem thử hoạt cảnh dù đã lưu quẻ. Chế độ xem thử không tự chuyển sang Facebook. Thiết bị bật giảm chuyển động sẽ hiện hình tĩnh trong 1,5 giây. Nút tạo mã QR đã được gỡ khỏi trang khách. Đường dẫn riêng `?tao-qr=1` vẫn dùng để tải mã in.

## Quét thử bằng điện thoại

1. Kết nối điện thoại và máy Windows vào cùng một mạng Wi-Fi tin cậy.
2. Nhấp đúp `Xem-thu-WiFi.cmd` trên máy có Python 3. Giữ cửa sổ này mở khi thử. Trình duyệt sẽ tự mở mã QR ở địa chỉ có đuôi `?tao-qr=1`.
3. Quét mã bằng camera điện thoại rồi thử các bước ở trên. Để thử lại từ đầu, dùng một phiên duyệt riêng tư mới.
4. Dùng Ctrl+C để dừng máy chủ khi thử xong.

Nếu địa chỉ máy thay đổi, lấy mã mới trên trang vừa mở. Mạng khách có thể chặn kết nối giữa các thiết bị. Mã thử chỉ dùng trong mạng nội bộ, không dùng để in cho sự kiện.

## Cấu hình sự kiện

Sửa `config.js` trước khi phát hành.

- `eventId` xác định sự kiện. Chỉ đổi giá trị này khi muốn khách có thể nhận quẻ mới.
- `company` là tên công ty hiển thị cuối trang.
- `facebook` là Fanpage dùng cho cả chuyển hướng tự động và nút mở thủ công.
- `giftCode` là mã quà mẫu. Có thể đặt một mã chung hoặc dùng `{so}` để ghép số quẻ từ 01 đến 30. Các mã được dùng chung cho mọi khách nhận cùng quẻ. Trang chưa quản lý lượt đổi quà hoặc phát mã dùng một lần.
- `wishes` chứa các cặp tiêu đề và lời chúc. Thay đổi danh sách hoặc mã quà không làm thay đổi quẻ đã lưu.
- `publicUrl` mặc định để trống. Khi mở trên web, QR dùng địa chỉ trang hiện tại, bỏ phần truy vấn và phần sau dấu #. Nếu cần một địa chỉ cố định, đặt đường dẫn HTTPS đầy đủ vào đây.

## Phát hành

1. Đưa `index.html`, `app.js`, `config.js`, `style.css` và thư mục `assets` lên dịch vụ lưu trữ web tĩnh. Giữ nguyên cấu trúc.
2. Thêm `?tao-qr=1` vào cuối địa chỉ HTTPS công khai để mở thẳng hộp thoại QR. Địa chỉ dưới mã phải dẫn đến trang gieo quẻ và không có phần `?tao-qr=1`. Chọn **Tải mã QR (PNG)**.
3. Thử quét bằng điện thoại dùng 4G hoặc 5G trước khi in mã.

Thư viện qrcode-generator 2.0.4, biểu tượng Tabler, phông Be Vietnam Pro và Playfair Display có giấy phép đi kèm trong `assets/licenses`.
