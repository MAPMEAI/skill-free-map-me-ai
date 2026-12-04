# Phong cách theo chủ đề & ảnh thật

## 1. Chọn phong cách (`"theme"` trong script.json)

Chọn **trước khi viết hoạt cảnh**, theo bản chất chủ đề (người dùng chỉ định thì theo người dùng):

| Chủ đề | `theme` | Cảm giác hình | Chuyển động | Nhạc (tự đổi theo theme) |
|---|---|---|---|---|
| Lịch sử, chiến tranh, chính trị, nhân vật, thảm họa, xã hội | `history` (mặc định) | Nền nâu đen, bụi bay, hạt phim, chữ Oswald in hoa phát sáng màu kem, đỏ + vàng, văn kiện giấy cũ, ảnh ngả nâu | Chữ mờ → rõ (blur), mờ dần giữa các cảnh, máy quay đẩy chậm | Pad dây u tối, dây nảy móc đơn, trống trận, piano trầm (72 bpm) |
| Công nghệ, AI, phần mềm, Internet, sản phẩm số, startup | `tech` | **Nền sáng** trắng–xanh có lưới, vệt quét sáng, chữ Be Vietnam Pro đậm thường (không in hoa), xanh dương `#2563eb` + cyan `#06b6d4`, thẻ trắng bo 16px đổ bóng mềm, bản đồ đất trắng – biển xanh nhạt, phụ đề nền trắng | Chữ trượt lên dứt khoát (expo), không blur, **tấm màu quét ngang** khi sang cảnh thẻ, nhịp nhanh hơn | Hợp âm trưởng sáng, arpeggio pluck 16 nốt, kick + hi-hat nhẹ (104 bpm) |
| Khoa học, vũ trụ, y học, sinh học, môi trường, thiên nhiên | `science` | Xanh đen sâu như vũ trụ, nhiều bụi sao, tinh vân tím–cyan, chữ Oswald phát sáng lạnh, cyan `#38bdf8` + tím `#a78bfa` | Blur nhẹ, trôi chậm | Pad rộng, piano, shimmer (80 bpm) |
| Kinh tế, tài chính, doanh nghiệp, thương hiệu, thị trường | `business` | Navy sạch, lưới mảnh, chữ đậm thường, xanh lá tăng trưởng `#22c55e` + vàng hổ phách `#f59e0b`, thẻ bo 12px | Như tech nhưng chắc hơn (power4), tấm màu quét | Như tech, hợp âm F–C–Dm–Bb |

Ghi chú:
- Trong scenes.js luôn dùng `C.red` (màu nhấn chính), `C.gold` (nhấn phụ), `C.cream` (chữ chính), `C.dim`, `C.bad`/`C.good` (xấu/tốt) — tên giữ nguyên ở mọi theme nhưng **giá trị đổi theo theme** (tech: C.red là xanh dương, C.cream là navy đậm). Không viết cứng mã màu nếu không thật cần.
- `tone` từng cảnh vẫn dùng được: tech có `dark` (sáng mặc định), `navy` (xanh nhạt), `red` (hồng nhạt — cảnh rủi ro/sự cố), `black` (tối — cảnh nhấn mạnh, bảo mật, hacker), `sepia`.
- Hàm `bigText`, `stat`, `chapter`, `titleCard`, `doc` (tech/business/science thành thẻ trắng viền màu), `quote`, `bars`, `line`, `road`, `photo` đều tự theo theme.
- Công nghệ nên ưu tiên: `road` (dòng thời gian sản phẩm), `line`/`bars` (tăng trưởng, người dùng), `versus` (so sánh sản phẩm), `chips`, `hero` với icon `bulb chart building money factory`, khung `mono` kiểu terminal/code (`A(sc,css,html,'box mono')` + `type()`), ảnh chụp sản phẩm/nhân vật thật.
- Kinh tế: `line` (giá, GDP), `bars` (so sánh), `stat` lớn, bản đồ (thương mại, chuỗi cung ứng), ảnh thật của trụ sở/nhà sáng lập.

## 2. Ảnh thật — bắt buộc khi lời đọc nhắc tới người, sự kiện, địa điểm, vật thể có thật

Mục tiêu: video sống động như phim tài liệu thật. **Khoảng 20–30% số cảnh có ảnh thật** (ước chừng cứ 3–5 cảnh có một ảnh), đặc biệt khi lời đọc nói tới:
- một **nhân vật** (tổng thống, tướng lĩnh, nhà sáng lập, nhà khoa học) → chân dung hoặc ảnh lúc phát biểu/ký kết;
- một **sự kiện có ảnh tư liệu** (đọc tuyên ngôn, đổ bộ, biểu tình, ký hiệp định, phóng tên lửa, ra mắt sản phẩm);
- một **địa điểm / vật thể** (thành cổ, địa đạo, máy bay B-52, tàu khu trục, con chip, trụ sở công ty).

### Quy trình
1. Lập danh sách cảnh cần ảnh (id cảnh → mô tả ảnh cần) ngay sau khi viết kịch bản.
2. Tìm bằng từ khoá **tiếng Anh** cụ thể (tên riêng + năm + hành động):
   ```bash
   node "$SK/engine/cli.mjs" img "<dir>" <tên> "Lyndon Johnson March 31 1968" --list    # xem ứng viên
   node "$SK/engine/cli.mjs" img "<dir>" <tên> "Lyndon Johnson March 31 1968" --pick 2  # tải ứng viên số 2
   node "$SK/engine/cli.mjs" img "<dir>" <tên> "File:Tên chính xác trên Commons.jpg"    # tải đúng một file
   ```
   Lệnh chỉ nhận ảnh **giấy phép tự do** (Public domain, CC0, CC BY, CC BY-SA; loại NC/ND/fair use), rộng ≥ 700px, tự thu nhỏ về ≤ 1920px, lưu `images/<tên>.jpg` và ghi tác giả + giấy phép vào `images/credits.json`. Commons giới hạn tốc độ: gọi tuần tự, nghỉ 3 giây giữa các lần (lệnh tự đợi khi gặp 429). Ảnh Chính phủ Mỹ (quân đội, NARA, Nhà Trắng, NASA) thường là public domain; ảnh tư liệu Việt Nam trước 1975 trên Commons thường gắn PD-Vietnam.
3. **XEM TỪNG ẢNH** (Read) trước khi dùng: đúng người/sự kiện, không phải bản đồ/chữ/logo lạc đề, không có hình mờ (watermark), đủ nét. Sai thì thử `--pick` khác hoặc từ khoá khác; không có ảnh phù hợp thì **bỏ**, không dùng ảnh "gần giống" và không bao giờ dùng ảnh minh hoạ giả làm ảnh thật.
4. Gắn vào cảnh (nguồn ảnh tự hiện chữ nhỏ ở góc):
   ```js
   photo(sc,t,'johnson-tv',{x:120,y:110,w:820,h:560,caption:'31.03.1968 · NHÀ TRẮNG',kb:'in'})   // ảnh khung cạnh số liệu
   photoFull(sc,t,'marines',{dark:.5,kb:'left',caption:'ĐÀ NẴNG · 08.03.1965'})                  // ảnh tràn màn hình, đặt chữ đè lên sau đó
   photoCard(sc,t,'protest',{side:'right',caption:'WASHINGTON · 1967'})                           // thẻ ảnh nổi trên bản đồ (không che vùng đang nói)
   ```
   - `kb`: chuyển động Ken Burns `in | out | left | right` (mặc định `in`), `pos:'50% 30%'` để giữ khuôn mặt trong khung.
   - Cảnh có `photoFull` nên đặt chữ (stat, bigText) **sau** ảnh để nổi lên trên; giữ chữ trong vùng tối của lớp phủ.
   - Trên bản đồ dùng `photoCard` phía đối diện vùng camera đang nhìn; không che nhãn/mũi tên chính.
   - Mỗi ảnh dùng một lần (tối đa hai nếu là chân dung nhân vật xuất hiện lại).
5. Build tạo `CREDITS.md` (danh sách nguồn ảnh) — **giao kèm video** để dán vào mô tả YouTube (bắt buộc với ảnh CC BY / CC BY-SA).

### Không dùng
- Ảnh thi thể, cảnh tra tấn, tự thiêu, nạn nhân bị thương nặng — thay bằng nến, con số, tông `black`, hoặc ảnh địa điểm tưởng niệm.
- Ảnh có bản quyền báo chí nổi tiếng (AP, Life, Getty…) dù tìm thấy ở nơi khác; chỉ lấy từ Commons qua lệnh `img` (hoặc ảnh người dùng tự đưa vào `images/`).
- Ảnh có watermark, ảnh AI, ảnh chụp màn hình phim.
