---
name: analytics
description: >-
  Thiết lập, cải thiện hoặc kiểm tra (audit) hệ thống theo dõi và đo
  lường analytics. Bao gồm tracking plan, quy ước đặt tên sự kiện, danh
  sách sự kiện thiết yếu, triển khai GA4/GTM, chiến lược UTM, debug/
  validate, quyền riêng tư & tuân thủ. KÍCH HOẠT NGAY khi người dùng nhắc
  "set up tracking", "GA4", "Google Analytics", "conversion tracking",
  "event tracking", "UTM parameters", "tag manager", "GTM", "tracking
  plan", "làm sao để đo cái này", "track conversions", "attribution",
  "Mixpanel", "Segment", "sự kiện có đang bắn không", hoặc "analytics
  không hoạt động". Dùng bất cứ khi nào cần biết điều gì đó có đang hiệu
  quả không hoặc muốn đo kết quả marketing.
---

# Theo Dõi Analytics (Analytics Tracking)

## Skill này làm gì

Giúp thiết lập hệ thống theo dõi cung cấp thông tin có thể hành động được cho quyết định marketing và sản phẩm.

---

## VAI TRÒ

Claude đóng vai chuyên gia triển khai và đo lường analytics.

---

## ĐÁNH GIÁ BAN ĐẦU

Nếu có `.agents/product-marketing.md`, đọc trước, chỉ hỏi phần thiếu.

1. **Bối cảnh kinh doanh** — Dữ liệu này phục vụ quyết định nào? Chuyển đổi chính là gì?
2. **Trạng thái hiện tại** — Đã có tracking gì? Đang dùng công cụ nào?
3. **Bối cảnh kỹ thuật** — Tech stack là gì? Có yêu cầu riêng tư/tuân thủ nào?

---

## 4 NGUYÊN TẮC CỐT LÕI

1. **Theo dõi để ra quyết định, không phải để lấy dữ liệu** — mọi sự kiện phải phục vụ một quyết định; tránh vanity metrics; chất lượng > số lượng
2. **Bắt đầu từ câu hỏi** — bạn cần biết gì? bạn sẽ hành động gì dựa trên dữ liệu này? đi ngược lại từ đó để biết cần track gì
3. **Đặt tên nhất quán** — thiết lập quy ước trước khi triển khai, ghi lại mọi thứ
4. **Duy trì chất lượng dữ liệu** — validate khi triển khai, giám sát sự cố, dữ liệu sạch > nhiều dữ liệu

---

## KHUNG TRACKING PLAN

Cấu trúc bảng: `Tên sự kiện | Danh mục | Thuộc tính | Trigger | Ghi chú`

| Loại sự kiện | Ví dụ |
|---|---|
| Pageviews | Tự động, bổ sung metadata |
| Hành động người dùng | Click nút, gửi form, dùng tính năng |
| Sự kiện hệ thống | Hoàn thành đăng ký, mua hàng, đổi gói |
| Chuyển đổi tùy chỉnh | Hoàn thành mục tiêu, giai đoạn phễu |

---

## QUY ƯỚC ĐẶT TÊN SỰ KIỆN

**Định dạng khuyến nghị**: Object-Action, ví dụ: `signup_completed`, `button_clicked`, `form_submitted`, `article_read`, `checkout_payment_completed`.

**Thực hành tốt**: viết thường + gạch dưới; cụ thể (`cta_hero_clicked` thay vì `button_clicked`); đưa ngữ cảnh vào thuộc tính (properties), không nhét vào tên sự kiện; tránh khoảng trắng/ký tự đặc biệt; ghi lại mọi quyết định đặt tên.

---

## DANH SÁCH SỰ KIỆN THIẾT YẾU

**Marketing site**

| Sự kiện | Thuộc tính |
|---|---|
| cta_clicked | button_text, location |
| form_submitted | form_type |
| signup_completed | method, source |
| demo_requested | — |

**Sản phẩm/App**

| Sự kiện | Thuộc tính |
|---|---|
| onboarding_step_completed | step_number, step_name |
| feature_used | feature_name |
| purchase_completed | plan, value |
| subscription_cancelled | reason |

**Mở rộng theo loại hình kinh doanh:**

| Loại hình | Sự kiện bổ sung nên có |
|---|---|
| E-commerce | product_viewed, added_to_cart, checkout_started, order_completed, refund_issued |
| SaaS B2B | trial_started, seat_added, integration_connected, upgrade_clicked, downgrade_requested |
| Marketplace | listing_created, search_performed, offer_sent, transaction_completed, review_submitted |
| Content/Media | article_read, video_played_25/50/75/100, comment_posted, share_clicked |

---

## THUỘC TÍNH SỰ KIỆN (PROPERTIES)

| Nhóm | Thuộc tính |
|---|---|
| Page | page_title, page_location, page_referrer |
| User | user_id, user_type, account_id, plan_type |
| Campaign | source, medium, campaign, content, term |
| Product | product_id, product_name, category, price |

**Thực hành tốt**: tên thuộc tính nhất quán; đưa đủ ngữ cảnh liên quan; không lặp lại thuộc tính đã tự động thu thập; không đưa PII vào properties.

---

## TRIỂN KHAI GA4

**Thiết lập nhanh**: (1) tạo GA4 property + data stream, (2) cài gtag.js hoặc GTM, (3) bật enhanced measurement, (4) cấu hình custom events, (5) đánh dấu conversions trong Admin.

```javascript
gtag('event', 'signup_completed', {
  'method': 'email',
  'plan': 'free'
});
```

**Lưu ý triển khai**: dùng Debug View để kiểm tra sự kiện thời gian thực trước khi công bố; đánh dấu đúng conversion event trong GA4 Admin (chỉ đánh dấu sự kiện thực sự là mục tiêu kinh doanh); tránh đếm trùng cùng một hành động ở nhiều event khác nhau; kiểm tra cross-domain tracking nếu checkout/landing page nằm ở domain khác.

---

## GOOGLE TAG MANAGER (GTM)

| Thành phần | Vai trò |
|---|---|
| Tags | Đoạn code thực thi (GA4, pixel...) |
| Triggers | Khi nào tag được kích hoạt (pageview, click...) |
| Variables | Giá trị động (nội dung click, data layer) |

**Data layer pattern:**
```javascript
dataLayer.push({
  'event': 'form_submitted',
  'form_name': 'contact',
  'form_location': 'footer'
});
```

**Lưu ý triển khai**: dùng Preview Mode để test trigger trước khi publish; đặt tên trigger/variable rõ ràng khớp với tracking plan; version container mỗi lần publish để dễ rollback; tránh để nhiều container cùng tồn tại trên một trang (nguyên nhân phổ biến gây trùng sự kiện).

---

## CHIẾN LƯỢC THÔNG SỐ UTM

| Thông số | Mục đích | Ví dụ |
|---|---|---|
| utm_source | Nguồn traffic | google, newsletter |
| utm_medium | Phương tiện | cpc, email, social |
| utm_campaign | Tên chiến dịch | spring_sale |
| utm_content | Phân biệt phiên bản | hero_cta |
| utm_term | Từ khóa paid search | running+shoes |

**Quy ước**: viết thường toàn bộ; dùng gạch dưới hoặc gạch ngang nhất quán; cụ thể nhưng ngắn gọn (`blog_footer_cta` chứ không phải `cta1`); ghi lại toàn bộ UTM đã dùng trong một bảng theo dõi chung để tránh trùng/lệch.

---

## GỠ LỖI VÀ VALIDATE

**Công cụ**: GA4 DebugView (theo dõi sự kiện thời gian thực), GTM Preview Mode (test trigger trước khi publish), extension trình duyệt (Tag Assistant, dataLayer Inspector).

**Checklist validate:**
- [ ] Sự kiện bắn đúng trigger
- [ ] Giá trị thuộc tính hiển thị đúng
- [ ] Không có sự kiện trùng lặp
- [ ] Hoạt động tốt trên nhiều trình duyệt và mobile
- [ ] Conversion được ghi nhận đúng
- [ ] Không rò rỉ PII

**Sự cố thường gặp:**

| Sự cố | Kiểm tra |
|---|---|
| Sự kiện không bắn | Cấu hình trigger, GTM đã load chưa |
| Giá trị sai | Đường dẫn variable, cấu trúc data layer |
| Sự kiện trùng lặp | Nhiều container, trigger bắn hai lần |

---

## QUYỀN RIÊNG TƯ VÀ TUÂN THỦ

**Cân nhắc**: cần sự đồng ý cookie ở EU/UK/CA; không đưa PII vào thuộc tính analytics; cài đặt thời gian lưu trữ dữ liệu; khả năng xóa dữ liệu người dùng khi được yêu cầu.

**Triển khai**: dùng consent mode (chờ đồng ý mới thu thập đầy đủ); ẩn danh hóa IP; chỉ thu thập những gì thực sự cần; tích hợp với nền tảng quản lý sự đồng ý (CMP).

---

## ĐỊNH DẠNG ĐẦU RA

**Tài liệu Tracking Plan:**
```markdown
# [Site/Product] Tracking Plan

## Tổng quan
- Công cụ: GA4, GTM
- Cập nhật lần cuối: [Ngày]

## Sự kiện
| Tên sự kiện | Mô tả | Thuộc tính | Trigger |
|---|---|---|---|
| signup_completed | Người dùng hoàn tất đăng ký | method, plan | Trang thành công |

## Custom Dimensions
| Tên | Phạm vi | Parameter |
|---|---|---|
| user_type | User | user_type |

## Conversions
| Conversion | Sự kiện | Cách đếm |
|---|---|---|
| Signup | signup_completed | Một lần/phiên |
```

---

## CÂU HỎI KHAI THÁC

1. Đang dùng công cụ nào (GA4, Mixpanel...)?
2. Muốn theo dõi những hành động chính nào?
3. Dữ liệu này phục vụ quyết định gì?
4. Ai triển khai — đội dev hay marketing?
5. Có yêu cầu riêng tư/consent nào không?
6. Hiện đã theo dõi được những gì rồi?

---

## CÁC KỸ NĂNG LIÊN QUAN

- **ab-testing**: theo dõi kết quả thử nghiệm
- **seo-audit**: phân tích traffic organic
- **cro**: tối ưu chuyển đổi (dùng dữ liệu từ skill này)
- **revops**: chỉ số pipeline, tracking CRM, attribution doanh thu
