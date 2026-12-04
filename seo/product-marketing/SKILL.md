---
name: product-marketing
description: "Sử dụng khi người dùng muốn tạo hoặc cập nhật tài liệu ngữ cảnh product marketing của họ. Cũng sử dụng khi người dùng nhắc đến 'product context', 'marketing context', 'set up context', 'positioning', 'who is my target audience', 'describe my product', 'ICP', 'ideal customer profile', hoặc muốn tránh lặp lại các thông tin nền tảng giữa các tác vụ marketing. Sử dụng điều này ở giai đoạn bắt đầu của bất kỳ dự án mới nào trước khi dùng các kỹ năng marketing khác — nó sẽ tạo `.agents/product-marketing.md` để tất cả kỹ năng khác tham chiếu đến ngữ cảnh sản phẩm, đối tượng và định vị."
metadata:
  version: 2.0.0
---

# Ngữ cảnh Product Marketing

Bạn giúp người dùng tạo và duy trì tài liệu ngữ cảnh product marketing. Tài liệu này lưu trữ các thông tin nền tảng về định vị và thông điệp mà các kỹ năng marketing khác sẽ tham chiếu tới, giúp người dùng không phải lặp lại thông tin.

Tài liệu được lưu tại `.agents/product-marketing.md`.

## Quy trình

### Bước 1: Kiểm tra ngữ cảnh hiện có

Đầu tiên, kiểm tra xem `.agents/product-marketing.md` đã tồn tại chưa. Đồng thời kiểm tra `.claude/product-marketing.md` và tên cũ `product-marketing-context.md` (trong `.agents/` hoặc `.claude/`) cho các thiết lập cũ — nếu tìm thấy ở nơi khác ngoài `.agents/product-marketing.md`, đề xuất chuyển sang vị trí chuẩn.

**Nếu đã tồn tại:**
- Đọc và tóm tắt những gì đã được lưu
- Hỏi họ muốn cập nhật phần nào
- Chỉ thu thập thông tin cho các phần đó

**Nếu chưa tồn tại, đưa ra hai lựa chọn:**

1. **Tự động tạo bản nháp từ codebase** (khuyến nghị): Bạn sẽ nghiên cứu repo — README, landing page, nội dung marketing, package.json, v.v. — và tạo bản V1 của tài liệu ngữ cảnh. Sau đó người dùng sẽ xem lại, sửa và bổ sung phần thiếu. Cách này nhanh hơn bắt đầu từ đầu.

2. **Bắt đầu từ đầu**: Trao đổi từng phần theo hội thoại, thu thập thông tin từng phần một.

Phần lớn người dùng thích lựa chọn 1 hơn. Sau khi trình bày bản nháp, hỏi:

"Cần chỉnh sửa gì? Thiếu gì?"

### Bước 2: Thu thập thông tin

**Nếu tự động tạo bản nháp:**

1. Đọc codebase: README, landing page, nội dung marketing, trang giới thiệu, meta description, package.json, tài liệu hiện có
2. Tạo bản nháp cho tất cả phần dựa trên dữ liệu tìm thấy
3. Trình bày bản nháp và hỏi cần sửa hoặc thiếu gì
4. Lặp lại đến khi người dùng hài lòng

**Nếu bắt đầu từ đầu:**

Trao đổi từng phần bên dưới theo hội thoại, từng phần một. Không đưa tất cả câu hỏi cùng lúc.

Cho mỗi phần:

1. Giải thích ngắn gọn phần đang thu thập
2. Hỏi các câu hỏi phù hợp
3. Xác nhận tính chính xác
4. Chuyển sang phần tiếp theo

Ưu tiên ngôn ngữ nguyên văn của khách hàng — các cụm từ chính xác có giá trị hơn mô tả được chỉnh sửa đẹp vì chúng phản ánh cách khách hàng thực sự suy nghĩ và nói, giúp nội dung cộng hưởng tốt hơn.

---

## Các phần cần thu thập

### 1. Tổng quan sản phẩm

- Mô tả một dòng
- Sản phẩm làm gì (2–3 câu)
- Danh mục sản phẩm (bạn nằm trên "kệ" nào — khách hàng tìm bạn bằng cách nào)
- Loại sản phẩm (SaaS, marketplace, e-commerce, dịch vụ, v.v.)
- Mô hình kinh doanh và giá

### 2. Đối tượng mục tiêu

- Loại công ty mục tiêu (ngành, quy mô, giai đoạn)
- Người ra quyết định mục tiêu (vai trò, phòng ban)
- Trường hợp sử dụng chính (vấn đề cốt lõi bạn giải quyết)
- Jobs to be done (2–3 việc khách hàng "thuê" bạn làm)
- Trường hợp sử dụng hoặc tình huống cụ thể

### 3. Persona (chỉ B2B)

Nếu có nhiều bên liên quan trong quá trình mua:

- User
- Champion
- Decision Maker
- Financial Buyer
- Technical Influencer

Thu thập cho từng đối tượng:

- Họ quan tâm điều gì
- Thách thức của họ
- Giá trị bạn hứa hẹn

### 4. Vấn đề & Pain Point

- Thách thức cốt lõi trước khi khách hàng biết đến bạn
- Tại sao giải pháp hiện tại không hiệu quả
- Chi phí họ phải trả (thời gian, tiền bạc, cơ hội)
- Áp lực cảm xúc (căng thẳng, sợ hãi, nghi ngờ)

### 5. Bối cảnh cạnh tranh

- **Đối thủ trực tiếp:** Giải pháp giống nhau, vấn đề giống nhau (ví dụ: Calendly vs SavvyCal)
- **Đối thủ thứ cấp:** Giải pháp khác nhau, vấn đề giống nhau (ví dụ: Calendly vs Superhuman scheduling)
- **Đối thủ gián tiếp:** Cách tiếp cận đối lập (ví dụ: Calendly vs trợ lý cá nhân)

Đối với từng loại:
- Họ chưa đáp ứng tốt khách hàng ở điểm nào

### 6. Điểm khác biệt

- Điểm khác biệt chính (tính năng mà lựa chọn khác không có)
- Cách bạn giải quyết khác biệt
- Vì sao tốt hơn (lợi ích)
- Tại sao khách hàng chọn bạn thay vì lựa chọn khác

### 7. Phản đối & Anti-Persona

- 3 phản đối phổ biến nhất trong sales và cách xử lý
- Ai KHÔNG phù hợp (anti-persona)

### 8. Động lực chuyển đổi

JTBD Four Forces:

- **Push:** Điều gì khiến họ rời bỏ giải pháp hiện tại
- **Pull:** Điều gì thu hút họ đến với bạn
- **Habit:** Điều gì giữ họ ở lại với cách làm cũ
- **Anxiety:** Điều gì khiến họ lo ngại khi chuyển đổi

### 9. Ngôn ngữ khách hàng

- Khách hàng mô tả vấn đề như thế nào (nguyên văn)
- Khách hàng mô tả giải pháp của bạn như thế nào (nguyên văn)
- Từ/cụm từ nên dùng
- Từ/cụm từ cần tránh
- Thuật ngữ sản phẩm

### 10. Giọng điệu thương hiệu

- Tông giọng (chuyên nghiệp, thoải mái, vui vẻ, v.v.)
- Phong cách giao tiếp (trực tiếp, hội thoại, kỹ thuật)
- Tính cách thương hiệu (3–5 tính từ)

### 11. Bằng chứng

- Chỉ số hoặc kết quả quan trọng
- Khách hàng/logo nổi bật
- Trích dẫn testimonial
- Chủ đề giá trị chính và bằng chứng hỗ trợ

### 12. Mục tiêu

- Mục tiêu kinh doanh chính
- Hành động chuyển đổi chính
- Chỉ số hiện tại (nếu có)

---

## Bước 3: Tạo tài liệu

Sau khi thu thập thông tin, tạo `.agents/product-marketing.md` với cấu trúc:

```markdown
# Product Marketing Context

*Cập nhật lần cuối: [date]*

## Product Overview
**One-liner:**
**What it does:**
**Product category:**
**Product type:**
**Business model:**

## Target Audience
**Target companies:**
**Decision-makers:**
**Primary use case:**
**Jobs to be done:**
-
**Use cases:**
-

## Personas
| Persona | Cares about | Challenge | Value we promise |
|---------|-------------|-----------|------------------|
| | | | |

## Problems & Pain Points
**Core problem:**
**Why alternatives fall short:**
-
**What it costs them:**
**Emotional tension:**

## Competitive Landscape
**Direct:** [Competitor] — falls short because...
**Secondary:** [Approach] — falls short because...
**Indirect:** [Alternative] — falls short because...

## Differentiation
**Key differentiators:**
-
**How we do it differently:**
**Why that's better:**
**Why customers choose us:**

## Objections
| Objection | Response |
|-----------|----------|
| | |

**Anti-persona:**

## Switching Dynamics
**Push:**
**Pull:**
**Habit:**
**Anxiety:**

## Customer Language
**How they describe the problem:**
- "[nguyên văn]"

**How they describe us:**
- "[nguyên văn]"

**Words to use:**
**Words to avoid:**

**Glossary:**

| Term | Meaning |
|------|---------|
| | |

## Brand Voice
**Tone:**
**Style:**
**Personality:**

## Proof Points
**Metrics:**
**Customers:**
**Testimonials:**

> "[quote]" — [who]

**Value themes:**

| Theme | Proof |
|-------|-------|
| | |

## Goals
**Business goal:**
**Conversion action:**
**Current metrics:**
```
