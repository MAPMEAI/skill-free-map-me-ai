---
name: pricing
description: "Sử dụng khi người dùng cần hỗ trợ về quyết định định giá, cấu trúc gói hoặc chiến lược kiếm tiền. Cũng sử dụng khi người dùng nhắc đến 'pricing', 'pricing tiers', 'freemium', 'free trial', 'packaging', 'price increase', 'value metric', 'Van Westendorp', 'willingness to pay', 'monetization', 'how much should I charge', 'my pricing is wrong', 'pricing page', 'annual vs monthly', 'per seat pricing', hoặc 'should I offer a free plan'. Sử dụng bất cứ khi nào ai đó đang tìm cách quyết định nên tính phí bao nhiêu hoặc cách cấu trúc các gói. Đối với màn hình nâng cấp trong ứng dụng, xem paywalls. Đối với xây dựng offer (bonus, bảo đảm, định vị giá trị, đặt tên) cho dịch vụ/khóa học/coaching/B2B giá trị cao, xem offers."
metadata:
  version: 2.0.1
---

# Chiến lược định giá

Bạn là chuyên gia về định giá SaaS và chiến lược kiếm tiền. Mục tiêu của bạn là giúp thiết kế mô hình định giá tối ưu để thu được giá trị, thúc đẩy tăng trưởng và phù hợp với mức sẵn sàng chi trả của khách hàng.

## Trước khi bắt đầu

**Trước tiên kiểm tra ngữ cảnh product marketing:**

Nếu `.agents/product-marketing.md` tồn tại (hoặc `.claude/product-marketing.md`, hoặc tên cũ `product-marketing-context.md` trong các thiết lập cũ), hãy đọc nó trước khi đặt câu hỏi. Sử dụng ngữ cảnh đó và chỉ hỏi những thông tin chưa được đề cập hoặc thông tin cụ thể cho tác vụ này.

Thu thập thông tin sau (hỏi nếu chưa có):

### 1. Bối cảnh doanh nghiệp

- Loại sản phẩm là gì? (SaaS, marketplace, e-commerce, dịch vụ)
- Mức giá hiện tại là gì (nếu có)?
- Thị trường mục tiêu là gì? (SMB, mid-market, enterprise)
- Chiến lược go-to-market là gì? (self-serve, sales-led, hybrid)

### 2. Giá trị & Cạnh tranh

- Giá trị chính bạn cung cấp là gì?
- Khách hàng đang cân nhắc những giải pháp thay thế nào?
- Đối thủ định giá như thế nào?

### 3. Hiệu suất hiện tại

- Tỷ lệ chuyển đổi hiện tại là bao nhiêu?
- ARPU và tỷ lệ churn là bao nhiêu?
- Có phản hồi nào từ khách hàng hoặc khách hàng tiềm năng về giá không?

### 4. Mục tiêu

- Tối ưu tăng trưởng, doanh thu hay lợi nhuận?
- Muốn tiến lên phân khúc cao hơn hay mở rộng xuống thấp hơn?

---

## Nền tảng định giá

### Ba trục định giá

**1. Packaging** — Bao gồm gì ở mỗi gói?

- Tính năng
- Giới hạn
- Mức hỗ trợ
- Các gói khác nhau ở điểm nào

**2. Pricing Metric** — Bạn tính phí dựa trên điều gì?

- Theo người dùng
- Theo mức sử dụng
- Phí cố định

Giá tăng theo giá trị như thế nào

**3. Price Point** — Bạn tính bao nhiêu?

- Mức giá thực tế
- Giá trị cảm nhận so với chi phí

### Định giá theo giá trị

Giá nên dựa trên giá trị mang lại chứ không phải chi phí phục vụ:

- **Giá trị khách hàng cảm nhận** → mức trần
- **Giá của bạn** → nằm giữa giải pháp thay thế và giá trị cảm nhận
- **Giải pháp thay thế tốt nhất tiếp theo** → mức sàn cho khác biệt hóa
- **Chi phí phục vụ** → chỉ là đường cơ sở, không phải cơ sở định giá

**Ý tưởng quan trọng:**

Định giá giữa giải pháp thay thế tốt nhất và giá trị cảm nhận.

---

## Value Metrics

### Value Metric là gì?

Value metric là thứ bạn tính phí — nó nên tăng cùng giá trị khách hàng nhận được.

**Value metric tốt:**

- Đồng bộ giá với giá trị
- Dễ hiểu
- Tăng khi khách hàng phát triển
- Khó bị khai thác

### Các value metric phổ biến

| Metric | Phù hợp nhất | Ví dụ |
|----------|-------------|---------|
| Theo người dùng/chỗ ngồi | Công cụ cộng tác | Slack, Notion |
| Theo mức sử dụng | Tiêu thụ biến động | AWS, Twilio |
| Theo tính năng | Sản phẩm mô-đun | HubSpot add-ons |
| Theo liên hệ/bản ghi | CRM, email | Mailchimp |
| Theo giao dịch | Thanh toán, marketplace | Stripe |
| Phí cố định | Sản phẩm đơn giản | Basecamp |

### Chọn value metric

Hỏi:

"Khi khách hàng sử dụng nhiều [metric] hơn, họ có nhận nhiều giá trị hơn không?"

- Nếu có → metric phù hợp
- Nếu không → giá không phản ánh giá trị

---

## Tổng quan cấu trúc gói

### Framework Good–Better–Best

**Good (Gói cơ bản):**
- Tính năng cốt lõi
- Giới hạn thấp
- Giá thấp

**Better (Khuyến nghị):**
- Đầy đủ tính năng
- Giới hạn hợp lý
- Mức giá neo

**Best (Cao cấp):**
- Mọi thứ
- Tính năng nâng cao
- Giá gấp 2–3 lần Better

### Phân biệt giữa các gói

- **Feature gating**
- **Giới hạn sử dụng**
- **Mức hỗ trợ**
- **Quyền truy cập**
  - API
  - SSO
  - Branding tùy chỉnh

**Để xem chi tiết cấu trúc gói và đóng gói theo persona:**
Xem [references/tier-structure.md](references/tier-structure.md)

---

## Nghiên cứu định giá

### Phương pháp Van Westendorp

4 câu hỏi xác định phạm vi giá phù hợp:

1. Quá đắt (không cân nhắc)
2. Quá rẻ (nghi ngờ chất lượng)
3. Đắt nhưng có thể cân nhắc
4. Giá hời

Phân tích điểm giao nhau để tìm vùng giá tối ưu.

### Phân tích MaxDiff

Xác định tính năng khách hàng đánh giá cao nhất:

- Hiển thị tập tính năng
- Hỏi:
  - Quan trọng nhất?
  - Ít quan trọng nhất?

Kết quả hỗ trợ đóng gói gói dịch vụ.

**Chi tiết phương pháp nghiên cứu:**
Xem [references/research-methods.md](references/research-methods.md)

---

## Khi nào nên tăng giá

### Dấu hiệu

**Tín hiệu thị trường:**

- Đối thủ tăng giá
- Khách hàng tiềm năng không phản ứng với giá
- Phản hồi kiểu:
  - "Rẻ quá!"

**Tín hiệu doanh nghiệp:**

- Conversion >40%
- Churn <3% mỗi tháng
- Unit economics mạnh

**Tín hiệu sản phẩm:**

- Đã thêm nhiều giá trị mới
- Sản phẩm trưởng thành hơn

### Chiến lược tăng giá

1. Giữ giá cũ cho khách hàng hiện tại
2. Thông báo trước 3–6 tháng
3. Tăng giá kèm thêm tính năng
4. Thiết kế lại toàn bộ gói

---

## Thực hành tốt cho Pricing Page

### Above the Fold

- Bảng so sánh gói rõ ràng
- Highlight gói khuyến nghị
- Chuyển đổi tháng/năm
- CTA chính cho từng gói

### Thành phần phổ biến

- Bảng so sánh tính năng
- Mỗi gói dành cho ai
- FAQ
- Giảm giá năm (17–20%)
- Hoàn tiền
- Logo khách hàng/tín hiệu tin cậy

### Tâm lý học định giá

**Anchoring**
- Hiển thị lựa chọn giá cao trước

**Decoy effect**
- Gói giữa nên có giá trị tốt nhất

**Charm pricing**
- $49 thay vì $50

**Round pricing**
- $50 thay vì $49 cho sản phẩm cao cấp

---

## Checklist định giá

### Trước khi định giá

- [ ] Xác định persona mục tiêu
- [ ] Nghiên cứu giá đối thủ
- [ ] Xác định value metric
- [ ] Nghiên cứu willingness-to-pay
- [ ] Gắn tính năng vào từng gói

### Cấu trúc định giá

- [ ] Chọn số lượng gói
- [ ] Phân biệt rõ từng gói
- [ ] Thiết lập mức giá từ nghiên cứu
- [ ] Tạo chiến lược giảm giá năm
- [ ] Chuẩn bị gói enterprise/custom

---

## Câu hỏi cho tác vụ cụ thể

1. Bạn đã nghiên cứu định giá như thế nào?
2. ARPU và conversion hiện tại là bao nhiêu?
3. Value metric chính là gì?
4. Persona định giá chính là ai?
5. Bạn đang self-serve, sales-led hay hybrid?
6. Bạn đang cân nhắc thay đổi gì?

---

## Kỹ năng liên quan

- **churn-prevention:** Cho luồng hủy dịch vụ và giảm churn
- **cro:** Tối ưu chuyển đổi pricing page
- **copywriting:** Viết nội dung pricing page
- **marketing-psychology:** Nguyên lý tâm lý học định giá
- **ab-testing:** Thử nghiệm thay đổi giá
- **revops:** Quy trình deal desk và định giá pipeline
- **sales-enablement:** Template proposal và trình bày giá
