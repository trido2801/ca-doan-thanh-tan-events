# Đà Lạt gọi ca đoàn ơi!

## Chạy thử

Node.js 22, npm. Chạy `npm ci`, `npm run dev`, mở http://localhost:3000. Kiểm tra bằng `npm run check` và `npm run build`. Chạy bản production với `npm start` sau khi build.

Mặc định là DEMO với 24 người giả lập. Bấm **Mô phỏng đăng ký** nhiều lần để xếp hàng; lượt thứ 16 làm đầy xe, lượt 17 vào danh sách chờ. Tải lại để đặt lại dữ liệu. Không có thao tác ghi Sheet. Chọn ngày và bấm **Mô phỏng hành trình** để xem tuyến dự kiến ngày đó, không dùng GPS.

## Chế độ thật: đọc trực tiếp Google Sheet

Trong `.env.local`, đặt `TRIP_MODE=live`, gán `SHEET_SCRIPT_URL` bằng URL Google Sheet đã có `gid` của tab cần đọc (ví dụ `https://docs.google.com/spreadsheets/d/ID_BANG/edit#gid=123456789`) và cung cấp URL trả lời biểu mẫu qua `GOOGLE_FORM_URL`.

Nên tạo một bảng tính công khai riêng chỉ gồm hai cột A:B, với A1 là `Timestamp` (ngày giờ theo múi giờ GMT+7) và B1 là `Họ và Tên`. Chỉ chia sẻ khi người đăng ký đã đồng ý. **Không công khai bảng chứa thông tin riêng tư** như số điện thoại hoặc ngày sinh.

## Google Form và Sheet qua Apps Script

1. Dùng tài khoản chủ sở hữu. Trong [Google Sheet của chuyến đi](https://docs.google.com/spreadsheets/d/1pJJOq-2W55_tYFmvERws8Lg7GkO0D66bO-aarv4VGXU/edit), chọn **Chia sẻ > Quyền truy cập chung > Bị hạn chế** và tắt xuất bản ra web nếu có. Không công khai bảng gốc vì chứa số điện thoại và ngày sinh.
2. Trong Google Forms, mở biểu mẫu đang liên kết hoặc tạo biểu mẫu với câu hỏi bắt buộc đầu tiên **Họ và Tên**, kiểu trả lời ngắn. Thông báo và xin phép công khai tên cùng thời điểm đăng ký. Không cho người trả lời xem bảng tổng hợp. Xuất bản Form và cấp quyền trả lời cho đối tượng phù hợp.
3. Trong **Câu trả lời**, chọn liên kết đến bảng tính hiện có nếu Form chưa liên kết. Đặt tab phản hồi ở vị trí đầu tiên. Đảm bảo A1 là `Timestamp`, B1 là `Họ và Tên`, cột A chứa ngày giờ thực. Nếu tiêu đề khác, đối chiếu và sửa điều kiện kiểm tra trong script. Đặt múi giờ bảng là GMT+7. Không chèn cột email trước cột tên. Giữ bảng phản hồi theo kiểu chỉ thêm dòng, không sắp xếp hoặc sửa dòng cũ. Các lượt trùng giờ và tên được phân biệt theo thứ tự dòng.
4. Trong Sheet, mở **Tiện ích mở rộng > Apps Script**. Dùng nội dung [google/Code.gs](google/Code.gs), đã có ID bảng. Script đọc A:B và lấy URL trả lời của Form liên kết bằng quyền chủ sở hữu. Chạy `doGet` một lần và cấp quyền. Nếu không có quyền đọc Form, thay dòng `const form = ...` bằng `const form = '';` và cấu hình URL thủ công bên dưới.
5. Chọn **Triển khai > Tùy chọn triển khai mới > Ứng dụng web**, thực thi dưới tài khoản của bạn, cho phép **Bất kỳ ai** truy cập. Endpoint này công khai tên và thời điểm, không chứa các cột còn lại. Sao chép URL kết thúc bằng `/exec`, không dùng `/dev`. Kiểm tra bằng cửa sổ ẩn danh: JSON chỉ có `rows` (mỗi dòng có `fullName`, `registeredAt`) và `form`. Khi sửa script cần triển khai phiên bản mới.

### Cấu hình chế độ thật qua Apps Script

Tạo `.env.local` từ [.env.example](.env.example) ở thư mục gốc, điền:

```dotenv
TRIP_MODE=live
SHEET_SCRIPT_URL=https://script.google.com/macros/s/MA_TRIEN_KHAI/exec
GOOGLE_FORM_URL=
```

`GOOGLE_FORM_URL` chỉ cần khi muốn ghi đè hoặc script không trả link. Dùng URL trả lời `https://forms.gle/...` hoặc `https://docs.google.com/forms/d/e/.../viewform`, không dùng link sửa. URL này sẽ xuất hiện công khai. Để trống trong DEMO để tránh gửi nhầm đăng ký thật. Không dùng tiền tố `NEXT_PUBLIC_` cho endpoint, không đưa `.env.local` vào Git. Khởi động lại dev server sau thay đổi.

## Vercel

Đưa dự án lên kho Git riêng, chọn **Add New > Project > Import**, preset Next.js, Node 22.x. Trong **Settings > Environment Variables** thêm ba biến trên cho Production, để Preview ở `demo`. Deploy lại sau mỗi thay đổi biến. Không cần webhook, Firebase hay khóa Google API.

Kiểm tra `/api/passengers` trả 200 và các trường công khai. Trang chỉ báo LIVE sau phản hồi thành công, lỗi 503 là thiếu cấu hình, 502 là lỗi nguồn, định dạng hoặc quyền truy cập. Gửi thử một phản hồi đã được phép công khai. Lần đầu tải không chạy lại hiệu ứng cũ. Tab đang mở kiểm tra mỗi 10 giây sau lần tải trước, tạm ngừng khi ẩn và tải khi hiện lại. Cache 10 giây nên có thể mất khoảng 20 giây cộng độ trễ Google và thời gian xếp hàng. Khi lỗi, danh sách cũ vẫn hiển thị với trạng thái ngoại tuyến, thử lại sau 5, 10, 20, 40 rồi 60 giây.

Các yêu cầu đồng thời dùng chung lần đọc đang chạy trong một instance. Vercel CDN cache phần thời gian còn lại; nhiều vùng hoặc cold start vẫn có thể phát sinh thêm lượt đọc. Kiểm tra giới hạn Apps Script và log Vercel trước khi mở rộng. Website không khóa Form khi đủ chỗ, các lượt sau 40 vào danh sách chờ.