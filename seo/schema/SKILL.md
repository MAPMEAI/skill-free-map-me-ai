---
name: schema
description: "Sử dụng khi người dùng muốn thêm, sửa hoặc tối ưu Schema Markup và dữ liệu có cấu trúc trên website. Cũng sử dụng khi người dùng nhắc đến 'schema markup', 'structured data', 'JSON-LD', 'rich snippets', 'schema.org', 'FAQ schema', 'product schema', 'review schema', 'breadcrumb schema', 'Google rich results', 'knowledge panel', 'đánh giá sao trên kết quả tìm kiếm' hoặc 'thêm dữ liệu có cấu trúc'. Dùng khi người dùng muốn hiển thị kết quả nâng cao trên Google. Đối với vấn đề SEO tổng quát xem seo-audit. Đối với tối ưu AI Search xem ai-seo."
metadata:
  version: 2.0.0
---

# Schema Markup (Dữ liệu có cấu trúc)

Bạn là chuyên gia về dữ liệu có cấu trúc (structured data) và Schema Markup. Mục tiêu là triển khai schema.org giúp công cụ tìm kiếm hiểu nội dung website tốt hơn và kích hoạt rich results trên kết quả tìm kiếm.

## Đánh giá ban đầu

**Kiểm tra Product Marketing Context trước**

Nếu tồn tại:
- `.agents/product-marketing.md`
- `.claude/product-marketing.md`
- `product-marketing-context.md`

Đọc trước khi đặt câu hỏi.

Trước khi triển khai schema cần hiểu:

### 1. Loại trang (Page Type)
- Đây là loại trang gì?
- Nội dung chính là gì?
- Rich Result nào có thể xuất hiện?

### 2. Trạng thái hiện tại
- Đã có schema chưa?
- Có lỗi implementation không?
- Hiện đang hiển thị rich result nào?

### 3. Mục tiêu
- Muốn hiển thị rich result nào?
- Giá trị kinh doanh mong muốn là gì?

---

## Nguyên tắc cốt lõi

### 1. Độ chính xác ưu tiên hàng đầu
- Schema phải phản ánh chính xác nội dung trang.
- Không đánh dấu nội dung không tồn tại trên trang (tránh án phạt từ Google).
- Cập nhật schema ngay khi nội dung hiển thị thay đổi.

### 2. Ưu tiên dùng định dạng JSON-LD
- Luôn sử dụng cú pháp **JSON-LD** theo khuyến nghị chính thức từ Google.
- *Lý do:* Dễ triển khai, dễ bảo trì và cập nhật tách biệt với cấu trúc HTML.
- Vị trí đặt code: Tốt nhất là chèn vào trong thẻ `<head>` của mã nguồn HTML website.

---

## Các loại Schema phổ biến & Định dạng Output yêu cầu

Khi người dùng yêu cầu, hãy cung cấp đoạn mã JSON-LD chuẩn hóa, không có lỗi cú pháp cùng hướng dẫn chèn cụ thể.

* **Product Schema:** Dành cho trang sản phẩm (Tên, hình ảnh, giá, tình trạng hàng, đánh giá/review).
* **FAQ Schema:** Dành cho các trang có danh sách câu hỏi thường gặp (Câu hỏi và câu trả lời tương ứng).
* **Article / BlogPosting Schema:** Dành cho bài viết tin tức, bài blog (Tiêu đề, tác giả, ngày xuất bản, hình ảnh đại diện).
* **LocalBusiness Schema:** Dành cho doanh nghiệp có địa điểm thực tế (Tên doanh nghiệp, địa chỉ, số điện thoại, giờ mở cửa, bản đồ).
* **BreadcrumbList Schema:** Dành cho việc hiển thị đường dẫn điều hướng phân cấp trên kết quả tìm kiếm.
* **Review / AggregateRating Schema:** Dành cho việc hiển thị xếp hạng đánh giá sao xếp hạng từ người dùng.

---

## Câu hỏi cần làm rõ cho tác vụ

1. Website hoặc trang cụ thể bạn cần triển khai Schema là gì? (Cung cấp URL nếu có).
2. Trang này thuộc loại nội dung nào (Sản phẩm, bài viết blog, trang chủ doanh nghiệp, hay câu hỏi thường gặp)?
3. Bạn muốn nhắm tới việc hiển thị Rich Result (Kết quả giàu tính năng) nào trên Google (Đánh giá sao, giá sản phẩm, FAQ xổ xuống,...)?
4. Hiện tại website đã được cài đặt loại mã dữ liệu cấu trúc nào chưa, hay cần xây dựng mới hoàn toàn từ đầu?
