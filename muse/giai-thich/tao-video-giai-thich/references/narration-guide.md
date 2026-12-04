# Bố cục phim & cách viết lời đọc

## Bố cục (dựng lại từ video mẫu "Thế chiến II — toàn cảnh", 10 phút, ~120 cảnh)

| Đoạn | Thời lượng | Nội dung | Kiểu hình |
|---|---|---|---|
| Mở đầu gây sốc | 0:00–0:35 | 3–6 câu ngắn, con số chấn động ("6 năm", "mỗi phút 20+ sinh mạng"), bản đồ thế giới thay đổi, "cuộc chiến đẫm máu nhất lịch sử" | `stat`, `clockIcon`+`grid`, bản đồ thế giới zoom 1, `banner` trên bản đồ |
| Lộ trình | ~5s | "Trong 10 phút tới, chúng ta sẽ đi qua toàn bộ…" | `stat` "10 PHÚT" + `road` các mốc chương |
| Thẻ tiêu đề | ~5s | Tên phim (có thể không lời, hoặc nhắc lại tên) | `titleCard` (title + sub + meta "6 NĂM • HƠN 60 QUỐC GIA • 70+ TRIỆU SINH MẠNG") |
| Chương 1 — Nguyên nhân | ~1 phút | Bối cảnh, mầm mống: hiệp ước, khủng hoảng, nhân vật lên nắm quyền | `doc`, `line`, `shift`, bản đồ + `person` |
| Chương 2…6 — Diễn biến | 6–7 phút | Theo thời gian; mỗi chương 1–1,5 phút; mở bằng `chapter` (số to mờ phía sau) | 70% bản đồ liên tục (camera bay, tô màu, mũi tên, nhãn, `statCard`, `chips`, `stamp`, `banner`), 30% thẻ: `quote`, `versus`, `hero`, `grid`, `bigText` |
| Chương cuối — Cái giá & di sản | ~1 phút | Tổng thiệt hại, so sánh, trật tự mới, bài học | `stat` khoảng số + `dots` tỉ lệ, `bars`, `candles`, `hero('globe')`, bản đồ thế giới sau cùng |
| Kết | ~15s | Một câu trích/ý nghĩa cô đọng ("Hòa bình không tự nhiên mà có…"), rồi CTA | `quote` (box:false, sub vàng) → `outro` |

Phim 4–6 phút: giữ khung trên, 3–4 chương, mỗi chương 40–60 giây.

**Lập danh sách ảnh ngay khi viết kịch bản**: đánh dấu mọi cảnh mà lời đọc nhắc tới một nhân vật, một sự kiện có ảnh tư liệu, một địa điểm hay vật thể cụ thể (mục tiêu 20–30% số cảnh có ảnh thật). Ghi kèm từ khoá tiếng Anh để tìm trên Commons, ví dụ `johnson-tv | Lyndon Johnson March 31 1968`. Viết câu sao cho hình ảnh đó có chỗ đứng ("Tại Quảng trường Ba Đình, Chủ tịch Hồ Chí Minh đọc bản Tuyên ngôn Độc lập" → ảnh lễ đài Ba Đình 02.09.1945). Xem `themes-and-photos.md`.

**Chọn `theme` theo chủ đề** trước khi viết hoạt cảnh: lịch sử/chiến tranh → `history`; công nghệ/AI → `tech`; khoa học/vũ trụ → `science`; kinh tế/doanh nghiệp → `business`.

Chủ đề không phải chiến tranh — đổi "chương" theo giai đoạn: ví dụ *Đế chế La Mã* (khởi lập → bành trướng → đỉnh cao → khủng hoảng → sụp đổ → di sản), *Lịch sử Apple* (garage → Macintosh → bị đuổi → trở lại → iPhone → đế chế nghìn tỷ, bản đồ chỉ dùng cho chuỗi cung ứng/thị trường; còn lại là `road`, `line`, `bars`, `hero`, `photo`).

## Viết lời

- Giọng kể chuyện tài liệu: câu khẳng định, động từ mạnh, nhịp ngắn–dài xen kẽ. Câu đinh ngắn để đóng ý: "Đánh nhanh, thắng nhanh." "Nhật mất thế chủ động trên biển, mãi mãi."
- Mỗi cảnh 1–2 câu, 8–22 từ. Mỗi câu một thông tin mới (ai – làm gì – ở đâu – khi nào – con số).
- Mở chương bằng mốc thời gian: "Rạng sáng ngày 22 tháng 6 năm 1941…", "Tháng 4 năm 1940…".
- Câu chuyển đoạn tạo tò mò: "Cùng lúc đó, ở châu Á, một quả bom hẹn giờ đang đếm ngược."
- Trung lập, chính xác; dùng "khoảng", "gần", "hơn" khi số liệu ước lượng. Không bịa trích dẫn — chỉ dùng câu nói đã xác minh (có thể diễn ý, ghi "tuyên bố").
- Tên riêng nước ngoài giữ nguyên chữ (Versailles, Dunkirk); TTS đọc được phần lớn. Tên khó đọc thì viết phiên âm trong `voiceText` và đổi lại trong `captionMap`.

## Số và `captionMap`

`voiceText` viết số bằng chữ để Edge TTS đọc tự nhiên; `captionMap` đổi cụm đọc thành chữ số trên phụ đề (khớp nguyên cụm từ, ưu tiên cụm dài):

```json
"captionMap": {
  "một chín ba chín": "1939",
  "một tháng chín năm một chín ba chín": "1 tháng 9 năm 1939",
  "ba trăm ba mươi nghìn": "330.000",
  "chín mươi mốt nghìn": "91.000",
  "bảy mươi đến tám mươi lăm triệu": "70 đến 85 triệu",
  "ba phần trăm": "3%"
}
```
- Năm: "một chín ba chín" (đọc kiểu thuyết minh) hoặc "một nghìn chín trăm ba mươi chín" — chọn một kiểu cho cả phim.
- Ngày: "ngày hai mươi hai tháng sáu năm một chín bốn mốt".
- Sau `tts`, mở `subtitles.srt` kiểm tra: cụm nào chưa đổi thì thêm vào map, chạy lại `tts` (nhanh nhờ cache).
- Regex trong `T()` so với chữ **sau khi đổi** (ví dụ `/1939/`, `/330000/` — dấu chấm bị bỏ khi so khớp).

## Trường cảnh hữu ích

```json
{"id":"barbarossa","map":true,"year":1941.47,"date":"22.06.1941","mood":"epic","voiceText":"..."}
{"id":"chuong3","voiceText":"","minDuration":3.2,"mood":"epic"}
{"id":"auschwitz","tone":"black","mood":"somber","voiceText":"..."}
{"id":"stalingrad-gia","tone":"red","mood":"somber","voiceText":"..."}
{"id":"hoi-nghi","tone":"sepia","mood":"calm","voiceText":"...","pause":0.5}
```
- `mood` điều khiển nhạc: `tense` (dây nảy móc đơn – mặc định), `epic` (+ trống trận), `somber`/`calm` (piano thưa), `hope` (hợp âm trưởng + lấp lánh), `silent`.
- `year` cho thanh năm (1941.47 ≈ giữa tháng 6/1941). Cảnh không đặt `year` giữ năm trước đó.
