# Dự báo của AI và niềm tin khi đầu tư

[English](README.md) · [Français](README.fr.md) · [Nederlands](README.nl.md) · **Tiếng Việt**

[Kim-Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Khi nào nhà máy quyết định đầu tư vào một cỗ máy khó bán lại?

Một nhà máy cân nhắc đầu tư vào dây chuyền kiểm thử chuyên dụng. Theo dự báo thông thường, tỷ suất sinh lời hằng năm là 6%. Trong 12 quý, ban quản lý xem xét các bằng chứng và dần tăng trọng số cho dự báo của AI.

[Mở phòng thí nghiệm](https://kimphuctran.github.io/ai-investment-confidence/?lang=vi) · [Tải bản chạy ngoại tuyến](https://github.com/kimphuctran/ai-investment-confidence/raw/refs/heads/master/index.html) · [Xem cách tính](model.js) · [Kiểm tra ví dụ](model.test.js)

## Bản thảo liên quan

*AI, Confidence, and Irreversible Investment under Fundamental Uncertainty: A Computational Economics Framework*  
Kim-Phuc Tran · **Đang phản biện**

[![Tỷ suất sinh lời kỳ vọng có vượt ngưỡng yêu cầu không?](preview.webp)](https://kimphuctran.github.io/ai-investment-confidence/?lang=vi)

### Bối cảnh nghiên cứu

Chương trình AI và khoa học dữ liệu trong thời trang khởi đầu năm **2019**, gắn dự báo nhu cầu với quyết định vận hành. Nhà quản lý cần tin vào dự báo đến mức nào trước khi mua thiết bị khó bán lại?

## Thí nghiệm đầu tiên

So sánh hai kịch bản đầu với cùng dự báo AI. Đặt tỷ lệ chi phí chìm về 0. Trong mô hình này, chỉ riêng sự bất định có thể khiến quyết định bị trì hoãn không?

Chọn **Ghim để so sánh** trước khi thay đổi tham số. Đối chiếu giá trị đã lưu với giá trị hiện tại phía trên đồ thị. Chọn **Xem kết quả dạng số** để đọc từng điểm, **Xuất CSV** để lưu chuỗi hiện tại và **Lưu JSON** để lưu chi tiết so sánh.

| Kịch bản | Tỷ suất sinh lời có trọng số | Tỷ suất sinh lời yêu cầu | Quyết định đầu tư | Diễn giải |
|---|---:|---:|---:|---|
| Bằng chứng tích lũy | 13.26% | 11.00% | Quý 4 | Quyết định đầu tư lần đầu vào quý 4 |
| Ít tin tưởng | 9.87% | 11.00% | Không đầu tư | Tỷ suất sinh lời không vượt ngưỡng |
| Chậm quyết định đầu tư | 12.78% | 12.80% | Sau quý 12 | Tỷ suất sinh lời vượt ngưỡng sau quý 12 |

Khi nhà quản lý tăng trọng số cho dự báo AI, tỷ suất sinh lời có trọng số tăng từ 10.34% lên 11.13%, vượt ngưỡng 11.00%.

## Câu hỏi nghiên cứu và giả định

Kinh tế học tính toán lấy con người làm trung tâm trong điều kiện bất định căn bản (HCCE-FU). Với khoản đầu tư khó đảo ngược, bài tập phân biệt tỷ suất sinh lời do AI dự báo với mức độ nhà quản lý tin vào dự báo đó.

```text
Rₜ = 6 + c(1 − 0.75ᵗ)(A − 6)   •   H = 8 + 10uq
```

| Tham số | Phạm vi | Giá trị ban đầu |
|---|---:|---:|
| Tỷ suất sinh lời AI dự báo | 0–24 % | 16 % |
| Mức tin tưởng dài hạn | 0–100 % | 75 % |
| Độ bất định của nhu cầu | 0–100 % | 60 % |
| Tỷ lệ chi phí chìm | 0–100 % | 50 % |

A là ước tính của AI theo điểm phần trăm. Mức tin tưởng c, độ bất định u và tỷ lệ chi phí chìm q ở dạng phân số. Mỗi kỳ, nhà quản lý thu hẹp một phần tư khoảng cách đến mức tin tưởng mục tiêu. Mức tin tưởng cho biết họ dựa vào dự báo đến đâu. Mô hình không ấn định xác suất dự báo đúng.

Ngưỡng bằng lãi suất huy động vốn 8% cộng phần bù tối đa 10 điểm phần trăm cho bất định và chi phí không thể thu hồi. Mô phỏng quyết định đầu tư vào quý đầu tiên có R lớn hơn H. Các giá trị sau đó áp dụng cùng quy tắc nếu quyết định vẫn còn bỏ ngỏ. Dữ liệu chỉ để minh họa.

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

## Các thí nghiệm liên quan trong kho này

- [SCOPE-HCLM và thay đổi quy tắc phê duyệt](https://kimphuctran.github.io/ai-investment-confidence/experiments/scope-hclm/?lang=vi) · Chuyển thêm đơn hàng cho quản lý xét duyệt có thể làm tăng rủi ro phê duyệt tự động không? [Mã nguồn và giả định](https://github.com/kimphuctran/ai-investment-confidence/tree/master/experiments/scope-hclm)  
  Bản thảo liên quan · [*SCOPE-HCLM: Ontology-grounded risk assurance for business analytics under policy change*](https://github.com/kimphuctran/ai-investment-confidence/tree/master/experiments/scope-hclm#related-manuscript)

[Xem cả 17 phòng thí nghiệm tương tác](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=vi)
