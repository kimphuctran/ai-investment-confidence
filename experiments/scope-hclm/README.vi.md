# SCOPE-HCLM và thay đổi quy tắc phê duyệt

[English](README.md) · [Français](README.fr.md) · [Nederlands](README.nl.md) · **Tiếng Việt**

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Chuyển thêm đơn hàng cho quản lý xét duyệt có thể làm tăng rủi ro phê duyệt tự động không?

Bộ phận mua hàng thay đổi quyền duyệt đơn gấp và đơn thử nghiệm. Giữ nguyên điểm AI và so sánh kết luận từ kiểm toán chung với thông tin bổ sung từ kiểm toán từng loại đơn.

[Mở phòng thí nghiệm](https://kimphuctran.github.io/ai-investment-confidence/experiments/scope-hclm/?lang=vi) · [Tải bản chạy ngoại tuyến](https://github.com/kimphuctran/ai-investment-confidence/raw/refs/heads/master/experiments/scope-hclm/index.html) · [Xem cách tính](model.js) · [Kiểm tra ví dụ](model.test.js)

## Bản thảo liên quan

*SCOPE-HCLM: Ontology-grounded risk assurance for business analytics under policy change*  
Kim Phuc Tran · **Đang phản biện**

[![Tỷ lệ sai tối đa trong các đơn duyệt tự động](preview.webp)](https://kimphuctran.github.io/ai-investment-confidence/experiments/scope-hclm/?lang=vi)

### Bối cảnh nghiên cứu

Dự án hợp tác về AI trong mua sắm có trách nhiệm bắt đầu từ **2020**. SCOPE-HCLM xem những kết luận kiểm toán nào còn hiệu lực khi bộ phận mua hàng đổi quy tắc phê duyệt tự động.

## Thí nghiệm đầu tiên

Bắt đầu với quy tắc ban đầu và chuyển một đơn gấp cho quản lý. Vì sao cận chung tăng? Tiếp tục chuyển thêm đơn để tìm điểm cận theo nhóm bắt đầu giảm.

Chọn **Ghim để so sánh** trước khi thay đổi tham số. Đối chiếu giá trị đã lưu với giá trị hiện tại phía trên đồ thị. Chọn **Xem kết quả dạng số** để đọc từng điểm, **Xuất CSV** để lưu chuỗi hiện tại và **Lưu JSON** để lưu chi tiết so sánh.

| Kịch bản | Đơn duyệt tự động | Cận chung | Cận theo nhóm | Diễn giải |
|---|---:|---:|---:|---|
| Kiểm toán khác kết luận | 47 | 17.02% | 8.51% | Chỉ kiểm toán theo nhóm ủng hộ quy tắc mới |
| Quy tắc ban đầu | 60 | 10.00% | 8.33% | Cả hai cách kiểm toán đều ủng hộ quy tắc mới |
| Mở rộng quyền duyệt | 54 | 31.48% | 22.22% | Cả hai cách kiểm toán đều chưa chứng minh quy tắc đạt giới hạn |

Trong 47 đơn duyệt tự động, có thể sai tối đa 8 đơn theo kiểm toán chung và 4 đơn theo nhóm. Giới hạn 12% cho phép tối đa 5 lỗi. Quy tắc giữ lại 1 đơn gấp.

## Câu hỏi nghiên cứu và giả định

SCOPE-HCLM gắn quyền hành động với bằng chứng làm căn cứ cho hành động đó. Kết quả kiểm toán trước đây cho biết gì về sai sót trong các đơn đủ điều kiện theo chính sách mới?

```text
Approvals = 45 + rush kept + pilots added   •   Risk bound = min(1, (old errors allowed + pilots added + new errors allowed) / approvals)
```

| Tham số | Phạm vi | Giá trị ban đầu |
|---|---:|---:|
| Đơn gấp chuyển xét duyệt | 0–15 trên 15 | 14 trên 15 |
| Đơn thử nghiệm bổ sung | 0–40 trên 40 | 1 trên 40 |
| Số lỗi mới có thể phát sinh | 0–10 đơn hàng | 1 đơn hàng |
| Giới hạn tỷ lệ lỗi | 1–30 % | 12 % |

Trong 100 đơn, AI ban đầu duyệt 45 đơn thường và 15 đơn gấp. Kiểm toán chung cho phép tối đa sáu lỗi. Kiểm toán riêng giới hạn một lỗi với đơn thường và bốn lỗi với đơn gấp. Theo nhóm, số lỗi cũ tối đa còn lại bằng một cộng với số nhỏ hơn giữa bốn và số đơn gấp giữ lại.

Bất kỳ đơn nào trong 40 đơn thử nghiệm từng bị loại cũng có thể bị duyệt nhầm. Hạn mức lỗi mới cho phép đơn từng được duyệt đúng trở thành sai khi quy mô nhóm không đổi. Đường biểu diễn cho thấy trường hợp xấu nhất theo các giới hạn này, chưa tính kết quả xét duyệt của con người.

Các số liệu đến từ những kịch bản mô phỏng nhằm minh họa câu hỏi nghiên cứu. Chúng không phải là ước lượng thực nghiệm và chưa chứng minh hiệu quả trong thực tế.

## Chạy và kiểm tra

Lưu `index.html` và mở bằng trình duyệt. Mọi phép tính và thao tác xuất kết quả đều chạy trên máy. Sau khi tải tệp, bạn không cần cài đặt, tạo tài khoản, kết nối Internet hay tải dữ liệu lên máy chủ.

Dùng Node.js từ phiên bản 18 để kiểm tra mô hình, ba kịch bản có sẵn và 81 tổ hợp tham số.

```bash
node model.test.js
node scenarios.test.js
```

Trang ngoại tuyến dùng cùng phép tính với `model.js`. Sau khi sửa mô hình, chạy `node sync.js` để cập nhật bản nhúng. Bảng và ảnh giao diện trong README thể hiện cấu hình ban đầu.

[Khám phá bộ phần mềm nghiên cứu](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

[Xem cả 17 phòng thí nghiệm tương tác](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=vi)
