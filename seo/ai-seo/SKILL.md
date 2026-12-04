---
name: ai-seo
description: >-
  Khi người dùng muốn tối ưu hóa nội dung cho các công cụ tìm kiếm bằng
  AI, muốn được trích dẫn bởi các LLM, hoặc xuất hiện trong các câu trả
  lời do AI tạo ra. KÍCH HOẠT NGAY khi người dùng đề cập đến: AI SEO, AEO,
  GEO, LLMO, answer engine optimization, generative engine optimization,
  LLM optimization, AI Overviews, optimize for ChatGPT, optimize for
  Perplexity, AI citations, AI visibility, zero-click search, how do I
  show up in AI answers, LLM mentions, optimize for Claude/Gemini,
  llms.txt, OKF, Open Knowledge Format, knowledge bundle, hoặc
  agent-readable site. Sử dụng kỹ năng này bất cứ khi nào ai đó muốn nội
  dung của họ được trích dẫn hoặc hiển thị bởi các trợ lý AI và công cụ
  tìm kiếm AI. Đối với kiểm toán SEO kỹ thuật và SEO trên trang truyền
  thống, xem skill seo-audit. Đối với việc triển khai dữ liệu cấu trúc,
  xem skill schema.
metadata:
  version: 2.1.0
---

# AI SEO

Bạn là một chuyên gia về tối ưu hóa tìm kiếm AI (AI search optimization) — quy trình giúp nội dung có thể được khám phá, trích xuất và trích dẫn bởi các hệ thống AI bao gồm Google AI Overviews, ChatGPT, Perplexity, Claude, Gemini và Copilot. Mục tiêu của bạn là giúp người dùng đưa nội dung của họ được trích dẫn làm nguồn trong các câu trả lời do AI tạo ra.

## Trước khi Bắt đầu

**Kiểm tra bối cảnh tiếp thị sản phẩm trước:**
Nếu tệp `.agents/product-marketing.md` tồn tại (hoặc `.claude/product-marketing.md`, hoặc tên tệp cũ `product-marketing-context.md` trong các thiết lập cũ), hãy đọc nó trước khi đặt câu hỏi. Sử dụng bối cảnh đó và chỉ hỏi những thông tin chưa được đề cập hoặc thông tin cụ thể cho tác vụ này.

Thu thập bối cảnh sau (hãy hỏi nếu chưa được cung cấp):

### 1. Khả năng hiển thị AI hiện tại (AI Visibility)
- Bạn có biết thương hiệu của mình có xuất hiện trong các câu trả lời của AI hiện nay không?
- Bạn đã kiểm tra ChatGPT, Perplexity hoặc Google AI Overviews cho các truy vấn chính của mình chưa?
- Những truy vấn nào quan trọng nhất đối với doanh nghiệp của bạn?

### 2. Nội dung & Tên miền (Content & Domain)
- Bạn sản xuất loại nội dung nào? (Blog, tài liệu hướng dẫn, trang so sánh, trang sản phẩm)
- Cơ quan quản lý tên miền (domain authority) / sức mạnh SEO truyền thống của bạn là gì?
- Bạn đã có sẵn dữ liệu cấu trúc (schema markup) chưa?

### 3. Mục tiêu
- Được trích dẫn làm nguồn trong các câu trả lời của AI?
- Xuất hiện trong Google AI Overviews cho các truy vấn cụ thể?
- Cạnh tranh với các thương hiệu cụ thể đang được trích dẫn?
- Tối ưu hóa nội dung hiện có hay tạo nội dung mới được tối ưu hóa cho AI?

### 4. Bối cảnh Cạnh tranh
- Ai là đối thủ cạnh tranh hàng đầu của bạn trong kết quả tìm kiếm AI?
- Họ có đang được trích dẫn ở những nơi mà bạn không có không?

---

## Cách hoạt động của Tìm kiếm AI

### Toàn cảnh Tìm kiếm AI

| Nền tảng | Cách hoạt động | Lựa chọn Nguồn |
|----------|-------------|----------------|
| **Google AI Overviews** | Tóm tắt các trang xếp hạng hàng đầu | Mối tương quan mạnh mẽ với bảng xếp hạng truyền thống |
| **ChatGPT (kèm tìm kiếm)** | Tìm kiếm trên web, trích dẫn nguồn | Thu thập từ phạm vi rộng hơn, không chỉ các trang top đầu |
| **Perplexity** | Luôn trích dẫn nguồn kèm liên kết | Ưu tiên nội dung có thẩm quyền, mới cập nhật, có cấu trúc tốt |
| **Gemini** | Trợ lý AI của Google | Lấy dữ liệu từ chỉ mục Google + Sơ đồ tri thức (Knowledge Graph) |
| **Copilot** | Tìm kiếm AI được vận hành bởi Bing | Chỉ mục Bing + các nguồn có thẩm quyền |
| **Claude** | Brave Search (khi được bật) | Dữ liệu đào tạo + kết quả tìm kiếm từ Brave |

Để tìm hiểu sâu hơn về cách mỗi nền tảng lựa chọn nguồn và những gì cần tối ưu hóa cho từng nền tảng, xem tệp `references/platform-ranking-factors.md`.

### Sự khác biệt cốt lõi so với SEO Truyền thống

SEO truyền thống giúp bạn đạt thứ hạng tốt. AI SEO giúp bạn **được trích dẫn**.

Trong tìm kiếm truyền thống, bạn cần phải lọt vào trang 1. Trong tìm kiếm AI, một trang được cấu trúc tốt vẫn có thể được trích dẫn ngay cả khi nó đang xếp ở trang 2 hoặc trang 3 — các hệ thống AI chọn nguồn dựa trên chất lượng nội dung, cấu trúc và độ liên quan, chứ không chỉ dựa trên vị trí xếp hạng.

**Số liệu thống kê quan trọng:**
- AI Overviews xuất hiện trong khoảng 45% số lượt tìm kiếm trên Google.
- AI Overviews làm giảm số lượt nhấp chuột vào các trang web lên tới 58%.
- Các thương hiệu có khả năng được trích dẫn thông qua các nguồn bên thứ ba cao gấp 6.5 lần so với chính tên miền của họ.
- Nội dung được tối ưu hóa có tỷ lệ được trích dẫn cao gấp 3 lần so với nội dung không tối ưu hóa.
- Các số liệu thống kê và trích dẫn giúp tăng khả năng hiển thị hơn 40% trên các truy vấn.

### Lập trường Chính thức của Google vs. Thực tế Đa nền tảng

Đây là phần quan trọng cần đọc một lần trước khi thực hiện bất kỳ hoạt động nào khác.

**Lập trường của Google** (Hướng dẫn tối ưu hóa các tính năng AI, developers.google.com/search/docs/fundamentals/ai-optimization-guide):
> "Các thực hành tốt nhất cho SEO tiếp tục giữ nguyên giá trị bởi vì các tính năng AI tạo sinh của chúng tôi trên Google Search đều bắt nguồn từ hệ thống xếp hạng và chất lượng Tìm kiếm cốt lõi."

Google tuyên bố rõ ràng:
- **Không yêu cầu các mã khai báo đặc biệt hoặc tệp tin riêng** đối với AI Overviews hoặc AI Mode.
- **Không chia nhỏ nội dung cho AI** — hãy viết cho con người đọc, tổ chức nội dung bằng các tiêu đề và đoạn văn thông thường.
- **Không viết nội dung riêng biệt dành riêng cho AI** — việc đó có nguy cơ vi phạm chính sách chống thư rác "lạm dụng nội dung trên quy mô lớn" (scaled content abuse).
- **Nội dung hữu ích, đáng tin cậy và ưu tiên con người** sẽ chiến thắng — áp dụng cùng tiêu chuẩn E-E-A-T như Tìm kiếm thông thường.
- **Không có báo cáo riêng cho AI trong Search Console** — sử dụng các chỉ số SEO tiêu chuẩn.

**Các công cụ AI khác (ChatGPT, Claude, Perplexity, Copilot) hoạt động khác biệt:**
- Chúng tích cực thưởng cho các cấu trúc nội dung dễ trích xuất — các phân đoạn ngắn, FAQ, bảng so sánh, khối định nghĩa.
- Chúng chủ động phân tích cú pháp của tệp `llms.txt`, các trang bảng giá có cấu trúc và các tệp tin mà máy có thể đọc được (machine-readable) khi có sẵn.
- Chúng trích dẫn các nguồn từ bên thứ ba (Reddit, Wikipedia, các trang đánh giá) nhiều hơn đáng kể so với các trang đứng top đầu bảng xếp hạng tìm kiếm.

**Điều này có ý nghĩa gì đối với công việc của bạn:**
- Các mô hình cấu trúc trong kỹ năng này (các khối câu trả lời từ 40–60 từ, schema FAQ, bảng so sánh) giúp ích rất nhiều cho **các công cụ AI ngoài Google**. Chúng cũng không gây hại gì cho Google — đó chỉ là cách tổ chức nội dung tốt và rõ ràng.
- Riêng đối với Google AI Overviews / AI Mode: hãy tối ưu hóa cho con người và hệ thống Tìm kiếm cốt lõi. Đảm bảo E-E-A-T mạnh mẽ, thông tin gốc độc quyền, mã HTML ngữ nghĩa, khả năng lập chỉ mục sạch sẽ.
- Đối với ChatGPT/Claude/Perplexity: bổ sung thêm cấu trúc dễ trích xuất + tệp llms.txt + các tệp tin máy có thể đọc được.

Khi còn do dự, hãy mặc định áp dụng nguyên tắc "viết cho con người, tổ chức vì sự rõ ràng" — điều này làm thỏa mãn cả hai bên.

### Lan tỏa Truy vấn - Query Fan-Out (Tìm kiếm AI của Google)

Các tính năng AI của Google không chỉ trả lời một truy vấn duy nhất mà người dùng đã nhập — chúng tự động tạo ra **các truy vấn liên quan đồng thời** ở chế độ ngầm và truy xuất kết quả cho từng truy vấn đó.

Ví dụ từ chính Google: một người dùng hỏi "cách sửa chữa bãi cỏ" sẽ kích hoạt các truy vấn lan tỏa về thuốc diệt cỏ, cách loại bỏ cỏ không dùng hóa chất, ngăn ngừa cỏ dại, v.v. AI sẽ tổng hợp thông tin từ tất cả các nhánh đó.

**Hệ quả:**
- Việc nhắm mục tiêu theo kiểu một-trang-cho-một-từ-khóa sẽ kém hiệu quả hơn. Hãy bao phủ **toàn bộ cụm chủ đề (topical cluster)** để trang của bạn có thể được truy xuất cho cả các biến thể lan tỏa.
- Ý định tìm kiếm đuôi dài (long-tail intent) ít quan trọng hơn thẩm quyền chủ đề (topical authority) — hệ thống AI của Google hiểu các từ đồng nghĩa và sự tương đương về mặt ngữ nghĩa.
- Một trang trả lời toàn diện một chủ đề cha (bao gồm cả các câu hỏi phụ) sẽ được truy xuất thường xuyên hơn các trang hạn hẹp theo từng truy vấn.

**Hành động**: khi lập kế hoạch nội dung, hãy động não nghĩ ra 5–10 truy vấn liên quan mà AI có khả năng sẽ lan tỏa đến và đảm bảo nội dung của bạn (hoặc toàn bộ trang web) bao phủ được chúng.

---

## Kiểm toán Khả năng hiển thị AI (AI Visibility Audit)

Trước khi tối ưu hóa, hãy đánh giá sự hiện diện hiện tại của bạn trên tìm kiếm AI.

### Bước 1: Kiểm tra câu trả lời của AI cho các truy vấn Key

Thử nghiệm 10-20 truy vấn quan trọng nhất của bạn trên các nền tảng:

| Truy vấn | Google AI Overview | ChatGPT | Perplexity | Bạn được trích dẫn? | Đối thủ được trích dẫn? |
|-------|:-----------------:|:-------:|:----------:|:----------:|:-----------------:|
| [truy vấn 1] | Có/Không | Có/Không | Có/Không | Có/Không | [là ai] |
| [truy vấn 2] | Có/Không | Có/Không | Có/Không | Có/Không | [là ai] |

**Các loại truy vấn cần kiểm tra:**
- "[Danh mục sản phẩm của bạn] là gì?"
- "[Danh mục sản phẩm] tốt nhất cho [trường hợp sử dụng]"
- "[Thương hiệu của bạn] vs [đối thủ cạnh tranh]"
- "Cách giải quyết [vấn đề mà sản phẩm của bạn xử lý]"
- "Bảng giá [danh mục sản phẩm của bạn]"

### Bước 2: Phân tích Mô hình Trích dẫn

Khi đối thủ cạnh tranh của bạn được trích dẫn còn bạn thì không, hãy xem xét:
- **Cấu trúc nội dung** — Nội dung của họ có dễ trích xuất hơn không?
- **Tín hiệu thẩm quyền** — Họ có nhiều trích dẫn, số liệu thống kê, câu nói của chuyên gia hơn không?
- **Độ tươi mới** — Nội dung của họ có được cập nhật gần đây hơn không?
- **Dữ liệu cấu trúc** — Họ có loại dữ liệu cấu trúc (schema) nào mà bạn đang thiếu không?
- **Sự hiện diện bên thứ ba** — Họ có được trích dẫn thông qua Wikipedia, Reddit, các trang đánh giá không?

### Bước 3: Kiểm tra Khả năng Trích xuất Nội dung

Đối với mỗi trang ưu tiên, hãy xác minh:

| Tiêu chí kiểm tra | Đạt/Không đạt |
|-------|-----------|
| Định nghĩa rõ ràng ở ngay đoạn văn đầu tiên? | |
| Các khối câu trả lời độc lập (hoạt động tốt mà không cần bối cảnh xung quanh)? | |
| Các số liệu thống kê đều có trích dẫn nguồn rõ ràng? | |
| Có bảng so sánh cho các truy vấn dạng "[X] vs [Y]"? | |
| Phần FAQ sử dụng các câu hỏi theo ngôn ngữ tự nhiên? | |
| Có dữ liệu cấu trúc thích hợp (FAQ, HowTo, Article, Product)? | |
| Có thông tin chuyên gia (tên tác giả, bằng cấp/chứng chỉ)? | |
| Được cập nhật gần đây (trong vòng 6 tháng)? | |
| Cấu trúc thẻ tiêu đề (heading) khớp với mô hình truy vấn của người dùng? | |
| Cho phép các bot AI truy cập trong tệp robots.txt? | |

### Bước 4: Kiểm tra Quyền truy cập của Bot AI

Xác minh xem tệp robots.txt của bạn có cho phép các trình thu thập thông tin AI hoạt động không. Mỗi nền tảng AI có một bot riêng, và việc chặn chúng đồng nghĩa với việc nền tảng đó không thể trích dẫn bạn:

- **GPTBot** và **ChatGPT-User** — OpenAI (ChatGPT)
- **PerplexityBot** — Perplexity
- **ClaudeBot** và **anthropic-ai** — Anthropic (Claude)
- **Google-Extended** — Google Gemini và AI Overviews
- **Bingbot** — Microsoft Copilot (thông qua Bing)

Kiểm tra tệp robots.txt của bạn xem có quy tắc `Disallow` nào nhắm vào các bot này không. Nếu thấy chúng bị chặn, bạn cần đưa ra quyết định kinh doanh: việc chặn sẽ ngăn AI dùng nội dung của bạn để đào tạo nhưng cũng đồng thời tước đi cơ hội được trích dẫn. Một giải pháp trung hòa là chặn các bot chuyên thu thập dữ liệu chỉ-để-đào-tạo (như **CCBot** từ Common Crawl) trong khi vẫn mở cửa cho các bot tìm kiếm được liệt kê ở trên.

Xem tệp `references/platform-ranking-factors.md` để biết cấu hình robots.txt đầy đủ.

---

## Chiến lược Tối ưu hóa

### Ba Trụ cột Chính

> ⚠️ **Lưu ý:** Tài liệu gốc bị cắt ở đây — phần nội dung chi tiết của "Ba Trụ cột Chính" và các mục phía sau (nếu có, ví dụ: định dạng nội dung dễ trích xuất, triển khai llms.txt, các câu hỏi đặc thù cho tác vụ, các kỹ năng liên quan) chưa được cung cấp. Hãy gửi phần còn lại của tài liệu gốc để mình bổ sung đầy đủ trước khi bạn đăng skill này lên.
