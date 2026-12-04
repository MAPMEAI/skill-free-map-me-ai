# 🎬 Tạo Video Giải Thích — TÊN THƯƠNG HIỆU

**Skill Claude Code dựng trọn một video giải thích motion graphic ngang 16:9 từ một chủ đề bất kỳ** (lịch sử, công nghệ, khoa học, kinh tế, nhân vật…) — kiểu *"Thế chiến II — toàn cảnh trong 10 phút"*: bản đồ thế giới động, số liệu đếm, thẻ chương, văn kiện, trích dẫn, **ảnh tư liệu thật**, phụ đề tiếng Việt, giọng thuyết minh, nhạc nền + hiệu ứng âm thanh tự tạo, xuất MP4 1920×1080.

Bạn chỉ cần gõ:

```text
/tao-video-giai-thich chiến tranh Việt Nam
```

Claude sẽ tự **nghiên cứu → viết kịch bản → tìm ảnh thật → tạo giọng đọc → dựng hoạt cảnh → kiểm tra từng cảnh → trộn âm thanh → render** và giao lại video hoàn chỉnh kèm phụ đề, lời đọc, nguồn số liệu và nguồn ảnh.


> ## ⚠️ ƯU TIÊN SỬ DỤNG MODEL OPUS 5.5 TRỞ LÊN
> Skill chạy một quy trình dài và chính xác (nghiên cứu, viết kịch bản ~90 cảnh, tìm ảnh, viết hoạt cảnh bản đồ, tự xem và sửa từng cảnh, render). **Hãy dùng Claude Opus 5.5 trở lên** để có video chất lượng nhất. Dùng model thấp hơn (Sonnet, Haiku) vẫn chạy được nhưng dễ sai tọa độ bản đồ, bỏ sót lỗi bố cục và cần sửa nhiều hơn.
> Trong Claude Code, đổi model bằng lệnh `/model`. Khi bạn gọi skill hoặc hỏi cách dùng bằng model thấp hơn, Claude sẽ nhắc bạn điều này.

---

## ✨ Tính năng chính

| | |
|---|---|
| 🗺️ **Bản đồ thế giới động** | Dữ liệu Natural Earth 1:50m, phép chiếu Mercator. Camera bay liền mạch giữa các vùng, tô màu đổi phe theo thời gian, mũi tên tiến quân vẽ dần, điểm nóng nhấp nháy, vụ nổ, máy bay/tàu/xe tăng di chuyển theo tuyến, vòng vây co lại, nhãn địa danh, **thanh năm** và **chú thích màu**. Cắt được một nước theo vĩ tuyến (ví dụ hai miền Việt Nam ở vĩ tuyến 17). |
| 🎨 **Phong cách tự đổi theo chủ đề** | `history` — lịch sử/chiến tranh (tối, điện ảnh, hạt phim); `tech` — công nghệ/AI (nền sáng, lưới xanh, thẻ trắng bo tròn); `science` — khoa học/vũ trụ; `business` — kinh tế/doanh nghiệp. Màu, font, chuyển động, chuyển cảnh, bản đồ, phụ đề và **nhạc nền** đều đổi theo. |
| 🖼️ **Ảnh tư liệu thật** | Tự tìm trên **Wikimedia Commons**, chỉ nhận ảnh giấy phép tự do (Public domain, CC0, CC BY, CC BY-SA), tự tải, thu nhỏ, ghi tác giả + giấy phép. Ảnh hiện dạng khung, tràn màn hình hoặc thẻ nổi trên bản đồ, có chuyển động Ken Burns và dòng nguồn nhỏ ở góc. Tự xuất `CREDITS.md` để dán vào mô tả YouTube. |
| 🧱 **Thư viện hoạt cảnh** | Thẻ tiêu đề, thẻ chương (số lớn mờ phía sau), số liệu đếm tăng, thẻ số liệu góc, văn kiện giấy gõ chữ, trích dẫn, hai phe đối đầu, lưới hình người, dải chấm tỉ lệ, biểu đồ thanh/đường, trục thời gian, con dấu, nhãn, nến tưởng niệm, khung terminal… |
| 🎙️ **Giọng thuyết minh tiếng Việt** | Edge TTS (miễn phí) giọng `vi-VN-NamMinhNeural`, trầm và chậm kiểu thuyết minh. Lấy mốc thời gian **từng từ** để gắn chuyển động đúng lúc lời đọc nhắc tới. |
| 💬 **Phụ đề kiểu phim tài liệu** | Cả câu, đủ dấu câu, tối đa 2 dòng. Số đọc bằng chữ được đổi thành chữ số trên phụ đề ("một chín sáu tám" → "1968"). Xuất kèm `subtitles.srt`. |
| 🎵 **Nhạc + SFX tự tạo bằng code** | Không cần giấy phép nhạc. Nhạc đổi sắc thái theo `mood` từng cảnh (căng thẳng, hào hùng, trầm lắng, hy vọng); hơn 20 hiệu ứng (whoosh, boom, braam, máy bay, nổ, gõ phím, con dấu, đồng hồ…) gắn đúng thời điểm chuyển động. |
| ✅ **Tự kiểm tra** | Chụp ảnh từng cảnh, báo chữ tràn khung, đè phụ đề, tên nước sai, mốc lời đọc không khớp; Claude xem lại từng ảnh trước khi render. |

---

## 📺 Xem Demo Video Hoàn Thiện

### Phim "Chiến tranh Việt Nam — toàn cảnh cuộc chiến" (theme `history`)

Video hoàn chỉnh **8 phút 8 giây, 88 cảnh, 22 ảnh tư liệu thật**, dựng hoàn toàn tự động bằng skill này từ một dòng lệnh `/tao-video-giai-thich chiến tranh Việt Nam`. Các khung hình dưới đây được chụp trực tiếp từ file MP4 hoàn thiện.

| | |
|:---:|:---:|
| <img src="docs/assets/vn-tieu-de.jpg" width="440" alt="Thẻ tiêu đề Chiến tranh Việt Nam"> | <img src="docs/assets/vn-chia-cat.jpg" width="440" alt="Bản đồ chia cắt hai miền tại vĩ tuyến 17"> |
| **Thẻ tiêu đề** — chữ Oswald in hoa phát sáng, gạch đỏ, dòng phụ vàng và dòng số liệu tóm tắt. | **Bản đồ chia cắt** — Việt Nam được tách thành hai vùng tô màu riêng ở vĩ tuyến 17, có nhãn giới tuyến, thanh năm và chú thích màu. |
| <img src="docs/assets/vn-ba-dinh.jpg" width="440" alt="Ảnh tư liệu Bác Hồ đọc Tuyên ngôn Độc lập"> | <img src="docs/assets/vn-dbp-ket.jpg" width="440" alt="Điện Biên Phủ với thẻ ảnh và con dấu"> |
| **Ảnh tư liệu thật** — lễ đài Ba Đình ngày 02.09.1945 (Public domain, Wikimedia Commons) đặt cạnh lá cờ và tiêu đề "Tuyên ngôn Độc lập". | **Bản đồ + thẻ ảnh** — Điện Biên Phủ 07.05.1954: thẻ số liệu "56 ngày đêm" góc trái, ảnh lá cờ trên hầm De Castries, con dấu "Pháp thất bại". |
| <img src="docs/assets/vn-c4.jpg" width="440" alt="Thẻ chương 4 Tết Mậu Thân"> | <img src="docs/assets/vn-tet.jpg" width="440" alt="Tổng tiến công Tết Mậu Thân trên bản đồ"> |
| **Thẻ chương** — số chương lớn mờ phía sau, nhãn "Chương 4" đỏ, tiêu đề và năm. | **Diễn biến trên bản đồ** — hàng loạt điểm nóng nhấp nháy khắp miền Nam, dải băng "Tổng tiến công Tết Mậu Thân", phụ đề cả câu ở đáy. |
| <img src="docs/assets/vn-phan-chien.jpg" width="440" alt="Phong trào phản chiến với ảnh tràn màn hình"> | <img src="docs/assets/vn-johnson.jpg" width="440" alt="Tổng thống Johnson tuyên bố không tái tranh cử"> |
| **Ảnh tràn màn hình** — biểu tình phản chiến ở Lầu Năm Góc 21.10.1967, tiêu đề lớn đặt đè lên vùng tối của ảnh. | **Ảnh nhân vật** — Tổng thống Johnson phát biểu trên truyền hình ngày 31.03.1968, kèm ngày tháng và con dấu "Không tái tranh cử". |
| <img src="docs/assets/vn-b52.jpg" width="440" alt="Chiến dịch Linebacker II"> | <img src="docs/assets/vn-dinh-doc-lap.jpg" width="440" alt="Dinh Độc Lập 30.04.1975"> |
| **Không kích Linebacker II** — đội hình B-52 bay theo tuyến tới Hà Nội – Hải Phòng, ảnh B-52 thật và dải băng tên chiến dịch. | **30.04.1975** — camera phóng sát Sài Gòn, xe tăng tiến vào Dinh Độc Lập, ảnh xe tăng 390 ngày nay. |
| <img src="docs/assets/vn-linh-my.jpg" width="440" alt="58.220 lính Mỹ tử trận trên nền ảnh đài tưởng niệm"> | <img src="docs/assets/vn-outro.jpg" width="440" alt="Cảnh kết Cảm ơn bạn đã xem"> |
| **Cái giá chiến tranh** — số 58.220 đếm tăng trên nền ảnh Đài tưởng niệm Cựu chiến binh Việt Nam (Washington). | **Cảnh kết** — "Cảm ơn bạn đã xem!" với các nút Thích / Chia sẻ / Đăng ký lần lượt được bấm và câu hỏi gợi ý bình luận. |

### Phong cách công nghệ (theme `tech`) — đoạn mẫu "ChatGPT"

Cùng một bộ máy, đổi `"theme": "tech"` là có ngay giao diện sáng sủa, hiện đại cho chủ đề công nghệ.

| | |
|:---:|:---:|
| <img src="docs/assets/tech-hook.jpg" width="440" alt="Số liệu mở đầu phong cách công nghệ"> | <img src="docs/assets/tech-hanh-trinh.jpg" width="440" alt="Trục thời gian và ảnh thật phong cách công nghệ"> |
| **Mở đầu** — nền sáng có lưới xanh, chữ đậm hiện đại, nhãn cyan bo tròn. | **Trục thời gian + ảnh thật** — các mốc 2015 → 2023 và thẻ ảnh San Francisco bo góc. |
| <img src="docs/assets/tech-tro-chuyen.jpg" width="440" alt="Khung terminal gõ chữ"> | <img src="docs/assets/tech-tang-truong.jpg" width="440" alt="Biểu đồ tăng trưởng người dùng"> |
| **Khung terminal** — câu hỏi và câu trả lời được gõ từng ký tự trên nền tối. | **Biểu đồ đường** — đường tăng trưởng vẽ dần, con số lớn và ghi chú nguồn. |

> Số liệu trong demo đã được kiểm tra ngày 16–17.10.2026; nguồn số liệu nằm trong `examples/chien-tranh-viet-nam/SOURCES.md`, nguồn từng ảnh trong `examples/chien-tranh-viet-nam/CREDITS.md`. File video MP4 (≈ 500 MB) không đưa lên repo vì vượt giới hạn dung lượng của GitHub.

---

## 🧰 Yêu cầu hệ thống

| Phần mềm | Ghi chú |
|---|---|
| **Claude Code** | Để dùng dạng skill (`/tao-video-giai-thich`). Không bắt buộc nếu chạy lệnh thủ công. |
| **Model Claude** | **Ưu tiên Opus 5.5 trở lên** (xem lưu ý ở đầu trang). |
| **Node.js 22+** | Chạy bộ máy dựng hình và render. |
| **FFmpeg / FFprobe** | Có trong `PATH` (xử lý âm thanh, ảnh, kiểm tra video). |
| **Google Chrome** | Dùng để chụp kiểm tra và render. Không tìm thấy thì đặt biến `CHROME_PATH` tới `chrome.exe`. |
| **Python 3 + gói `edge-tts`** | Tạo giọng đọc (`pip install edge-tts`). |
| **curl** | Tìm/tải ảnh từ Wikimedia Commons (Windows 10+ có sẵn). |
| **Internet** | Cho giọng đọc Edge TTS, tra cứu và tải ảnh. |

---

## 📦 Cài đặt

**1. Tải skill về thư mục skill của Claude Code**

```bash
git clone <URL kho mã nguồn của bạn> ~/.claude/skills/tao-video-giai-thich
```

Trên Windows, `~` là `C:\Users\<tên bạn>`, tức thư mục `C:\Users\<tên bạn>\.claude\skills\tao-video-giai-thich`.

**2. Cài thư viện**

```bash
cd ~/.claude/skills/tao-video-giai-thich
npm install
pip install edge-tts
```

> 💾 **Dung lượng:** sau `npm install`, `node_modules` chỉ khoảng **165 MB** (toàn bộ skill ≈ 190 MB). Skill đã thay gói `onnxruntime-node` (≈ 290 MB, chỉ phục vụ lệnh nhận dạng giọng nói / tách nền của HyperFrames — skill không dùng) bằng một bản rỗng trong thư mục `stubs/`. Cần dùng hai lệnh đó thì cài gói thật: `npm install onnxruntime-node@1.30.0 --no-save`. Nếu **đổi tên hoặc di chuyển** thư mục skill, chạy lại `npm install`.

**3. Kiểm tra**

Mở Claude Code ở bất kỳ thư mục nào, gõ `/` — bạn sẽ thấy `tao-video-giai-thich` trong danh sách skill.

**Cập nhật bản mới:** `cd ~/.claude/skills/tao-video-giai-thich && git pull && npm install`.

---

## 🚀 Cách dùng

### Cách 1 — Giao cho Claude (khuyên dùng)

```text
/tao-video-giai-thich <chủ đề | nội dung dán vào | link bài viết> [độ dài mong muốn]
```

Ví dụ:

```text
/tao-video-giai-thich chiến tranh Việt Nam
/tao-video-giai-thich Đế chế La Mã, khoảng 6 phút
/tao-video-giai-thich lịch sử Apple từ garage tới nghìn tỷ đô
/tao-video-giai-thich https://vi.wikipedia.org/wiki/Chiến_tranh_Lạnh
```

Claude sẽ làm lần lượt:

1. **Nghiên cứu** — tra cứu web, xác minh ngày tháng, con số, tên riêng, trích dẫn; ghi `SOURCES.md`. Con số còn tranh cãi được ghi dạng khoảng ("1 – 3+ triệu") hoặc nêu cả hai phía.
2. **Chọn phong cách** theo chủ đề (`history` / `tech` / `science` / `business`).
3. **Viết kịch bản** `script.json` theo bố cục phim tài liệu: mở đầu gây sốc → lộ trình "X phút" → thẻ tiêu đề → 5–7 chương → cái giá & di sản → câu trích kết → cảnh cảm ơn.
4. **Tìm ảnh thật** cho các cảnh nhắc tới nhân vật, sự kiện, địa điểm (khoảng 20–30% số cảnh), xem lại từng ảnh, loại ảnh sai nội dung.
5. **Tạo giọng đọc** + phụ đề + mốc từng từ.
6. **Viết hoạt cảnh** `scenes.js` cho từng cảnh, gắn chuyển động đúng từ đang đọc.
7. **Dựng thử và xem ảnh từng cảnh**, sửa chữ tràn, đè phụ đề, sai vị trí bản đồ.
8. **Trộn âm thanh và render** MP4 (khoảng 1,5 phút render cho mỗi phút video).
9. **Kiểm tra file** (độ phân giải, khung hình, âm thanh, giải mã) và báo kết quả.

**Kết quả** nằm trong `D:/CLAUDE COWORK/VIDEO GIAI THICH/<tên-video>/` (đổi được):

```text
dist/video.mp4      video hoàn chỉnh 1920×1080, 30fps
subtitles.srt       phụ đề
narration.txt       toàn bộ lời đọc
SOURCES.md          nguồn số liệu
CREDITS.md          nguồn ảnh — dán vào mô tả video (bắt buộc với ảnh CC BY / CC BY-SA)
```

Muốn sửa: nói với Claude ("đổi cảnh 12 thành ảnh tràn màn hình", "thêm ảnh tướng Giáp", "đổi sang phong cách công nghệ"…). Bản sửa lớn được tạo thành `<tên-video>-v2`, giữ nguyên bản cũ.

### Cách 2 — Chạy lệnh thủ công

Mọi lệnh có dạng `node engine/cli.mjs <lệnh> "<thư mục video>"` (chạy trong thư mục skill):

| Lệnh | Việc làm |
|---|---|
| `new <dir>` | Tạo thư mục video với `script.json` + `scenes.js` mẫu |
| `img <dir> <tên> "<từ khoá>" --list` | Liệt kê ảnh ứng viên trên Wikimedia Commons (kèm kích thước, giấy phép, tác giả) |
| `img <dir> <tên> "<từ khoá>" --pick N` | Tải ứng viên số N → `images/<tên>.jpg`, ghi nguồn vào `images/credits.json` |
| `img <dir> <tên> "File:Tên chính xác.jpg"` | Tải đúng một file trên Commons |
| `tts <dir>` | Giọng đọc + mốc từng từ → `assets/voice.mp3`, `scene-plan.json`, `captions.html`, `subtitles.srt` |
| `build <dir>` | Ghép `dist/index.html` (bản đồ, font, ảnh, hoạt cảnh), xuất `CREDITS.md` |
| `check <dir>` | Chụp mỗi cảnh một ảnh vào `dist/prev/` + báo lỗi bố cục |
| `preview <dir> 12.5,40,61` | Chụp khung hình ở các mốc giây |
| `sfx <dir>` | Xuất danh sách hiệu ứng âm thanh |
| `audio <dir>` | Tạo nhạc nền + SFX, trộn với giọng đọc |
| `render <dir> [draft\|standard\|high]` | Xuất `dist/video.mp4` |
| `make <dir>` | Chạy liền: `tts → build → sfx → audio → render` |
| `countries` | In danh sách tên nước dùng được trên bản đồ |

---

## 📝 Kịch bản `script.json` (rút gọn)

```json
{
  "title": "Chiến tranh Việt Nam — toàn cảnh cuộc chiến",
  "theme": "history",
  "voice": {"name": "vi-VN-NamMinhNeural", "rate": "-4%", "pitch": "-2Hz"},
  "music": {"progression": "dm-bb-gm-a"},
  "captionMap": {"một chín sáu tám": "1968", "bê năm mươi hai": "B-52"},
  "map": {
    "start": [8, 24, 1.0],
    "split": [{"country": "Vietnam", "lat": 17.0, "north": "bắc việt nam", "south": "nam việt nam"}],
    "timeline": {"from": 1945, "to": 1975, "step": 5},
    "legend": [{"label": "Việt Nam Dân chủ Cộng hòa", "color": "ussr"}, {"label": "Việt Nam Cộng hòa", "color": "allies"}]
  },
  "scenes": [
    {"id": "h-20nam", "mood": "tense", "voiceText": "Hai mươi năm."},
    {"id": "c1", "voiceText": "", "minDuration": 3.4},
    {"id": "tet", "map": true, "year": 1968.08, "date": "30.01.1968", "mood": "epic",
     "voiceText": "Đêm ba mươi tháng một năm một chín sáu tám, đúng dịp Tết Nguyên đán, các cuộc tấn công đồng loạt nổ ra."}
  ]
}
```

| Trường cảnh | Ý nghĩa |
|---|---|
| `voiceText` | Lời đọc (viết theo cách đọc, số bằng chữ). Rỗng = thẻ không lời (thẻ chương). |
| `map` | Cảnh bản đồ — các cảnh bản đồ liền nhau dùng chung một bản đồ, camera bay liền mạch. |
| `year`, `date` | Vị trí trên thanh năm; thẻ ngày góc trên trái. |
| `legend`, `timeline` | Hiện chú thích màu / ẩn thanh năm (`false`) ở cảnh đó. |
| `tone` | Nền cảnh: `dark` · `red` · `navy` · `sepia` · `black`. |
| `mood` | Sắc thái nhạc: `silent` · `calm` · `somber` · `tense` · `epic` · `hope`. |
| `minDuration`, `pause` | Thời lượng tối thiểu; khoảng nghỉ sau cảnh. |

Hoạt cảnh viết trong `scenes.js`, mỗi cảnh một hàm:

```js
B_['tet']=(sc,t0,d,i)=>{
 M.cam(t0-.2,106.6,14.5,9.2,2.4);                                   // camera bay tới miền Nam
 ['hue','dn','sg'].forEach((k,j)=>M.pulse(sc,T(i,/đồng/,0,5)-1+j*.2,...P_[k],{}));
 banner(sc,t0+.6,{title:'TỔNG TIẾN CÔNG TẾT MẬU THÂN',sub:'ĐÊM 30 RẠNG 31.01.1968',y:600});
};
B_['johnson']=(sc,t0,d,i)=>{
 photo(sc,t0+.1,'johnson-tv',{x:110,y:110,w:960,h:640,caption:'PHÁT BIỂU TRÊN TRUYỀN HÌNH · NHÀ TRẮNG'});
 stamp(sc,T(i,/không/,0,3),'KHÔNG TÁI TRANH CỬ',{x:1180,y:520});
};
```

Toàn bộ API (thẻ chữ, số liệu, bản đồ, ảnh, biểu đồ…) xem trong [`references/scene-patterns.md`](references/scene-patterns.md).

---

## 🎨 Phong cách theo chủ đề

| `theme` | Dùng cho | Hình ảnh | Chuyển động & nhạc |
|---|---|---|---|
| `history` *(mặc định)* | Lịch sử, chiến tranh, chính trị, nhân vật | Nền nâu đen, bụi bay, hạt phim, chữ Oswald in hoa phát sáng, đỏ + vàng, văn kiện giấy cũ, ảnh ngả nâu | Chữ mờ → rõ, mờ dần giữa cảnh; pad dây u tối, trống trận, piano trầm |
| `tech` | Công nghệ, AI, phần mềm, sản phẩm số | Nền sáng có lưới xanh, thẻ trắng bo tròn, chữ đậm hiện đại, xanh dương + cyan | Chữ trượt dứt khoát, tấm màu quét khi chuyển cảnh; arpeggio sáng + beat nhẹ |
| `science` | Khoa học, vũ trụ, y học, môi trường | Xanh đen vũ trụ, bụi sao, tinh vân, cyan + tím | Trôi chậm; pad rộng, piano, shimmer |
| `business` | Kinh tế, tài chính, doanh nghiệp | Navy sạch, lưới mảnh, xanh lá + vàng hổ phách | Như `tech`, nhịp chắc hơn |

Chi tiết: [`references/themes-and-photos.md`](references/themes-and-photos.md).

---

## 🖼️ Ảnh thật & giấy phép

- Ảnh chỉ lấy từ **Wikimedia Commons** với giấy phép tự do; lệnh `img` tự loại ảnh NC/ND/fair use và ảnh quá nhỏ.
- Claude **xem lại từng ảnh** trước khi dùng (đúng người, đúng sự kiện, không watermark). Ảnh sai nội dung thì bỏ, không dùng ảnh "gần giống".
- Không dùng ảnh bạo lực trần trụi (thi thể, tra tấn, tự thiêu…) — thay bằng nến, con số, tông tối.
- Mỗi ảnh có dòng nguồn nhỏ trên hình; `CREDITS.md` liệt kê đủ tác giả, giấy phép, đường dẫn — **hãy dán vào mô tả video** khi đăng.

---

## 🗂️ Cấu trúc repo

```text
SKILL.md                      Hướng dẫn cho Claude (quy trình đầy đủ)
references/
  narration-guide.md          Bố cục phim, cách viết lời đọc, captionMap
  scene-patterns.md           API hoạt cảnh + bản đồ + ảnh, bảng "cảnh mẫu → hàm"
  themes-and-photos.md        Chọn phong cách theo chủ đề, quy trình ảnh thật
engine/
  cli.mjs                     Lệnh chung (new, img, tts, build, check, make…)
  tts.mjs, edge_tts_words.py  Giọng đọc Edge TTS + mốc từng từ + phụ đề
  img.mjs                     Tìm & tải ảnh Wikimedia Commons, ghi nguồn
  geo.mjs                     Bản đồ Natural Earth → SVG Mercator, tra tên nước
  lib-head.js, lib-tail.js    Thư viện hoạt cảnh (GSAP), bản đồ, phong cách
  style.css                   Giao diện 4 phong cách
  audio.cjs                   Nhạc nền + SFX tự tạo, trộn với giọng đọc
  preview.mjs                 Chụp khung hình, kiểm tra bố cục
  template/                   Mẫu dự án mới
stubs/onnxruntime-node/        Bản rỗng thay gói 290 MB không dùng (giúp node_modules nhẹ)
.npmrc                        install-links=true (chép bản rỗng thay vì tạo liên kết)
examples/
  chien-tranh-viet-nam/       Phim hoàn chỉnh 8 phút (88 cảnh, 22 ảnh) — script, hoạt cảnh, ảnh, nguồn
  cong-nghe-chatgpt/          Đoạn mẫu 45 giây phong cách tech
  the-chien-2-mau/            Đoạn mẫu 68 giây Thế chiến II
docs/assets/                  Ảnh chụp demo trong README
```

Muốn dựng lại một ví dụ: chép thư mục ví dụ sang một thư mục video mới rồi chạy `node engine/cli.mjs make "<thư mục đó>"`.

---

## 🛠️ Xử lý sự cố

| Hiện tượng | Cách xử lý |
|---|---|
| `TTS lỗi với câu …` liên tục ở một câu | Edge TTS thỉnh thoảng từ chối một cách diễn đạt — viết lại câu đó rồi chạy lại `tts` (các câu khác đã có cache). |
| `Không chạy được python` | Cài Python và `pip install edge-tts`, hoặc đặt biến `PYTHON` tới python.exe. |
| `Commons bận — đợi …` | Wikimedia giới hạn tốc độ; lệnh tự đợi và thử lại. Tải nhiều ảnh thì gọi tuần tự, nghỉ 2–3 giây. |
| `Không tìm thấy Chrome` | Đặt biến môi trường `CHROME_PATH` tới `chrome.exe`. |
| Lỗi "path too long" trên Windows | Đặt thư mục video ở đường dẫn ngắn (mặc định `D:/CLAUDE COWORK/VIDEO GIAI THICH/<tên>`). |
| `check` báo đè phụ đề / tràn khung | Dời phần tử lên trên y < 925 hoặc thu nhỏ; với bản đồ, dịch tâm camera. |
| Render chậm | Bình thường ≈ 1,5 phút cho mỗi phút video. Dùng `render <dir> draft` để xem nhanh. |

---

## 📚 Thành phần bên thứ ba

- Dựng hình & render: [HyperFrames](https://www.npmjs.com/package/hyperframes), [GSAP](https://gsap.com/).
- Bản đồ: [Natural Earth](https://www.naturalearthdata.com/) (public domain) qua [world-atlas](https://github.com/topojson/world-atlas), [d3-geo](https://github.com/d3/d3-geo), [topojson-client](https://github.com/topojson/topojson-client).
- Font (SIL Open Font License, qua Fontsource): Oswald, Be Vietnam Pro, Playfair Display.
- Giọng đọc: [edge-tts](https://github.com/rany2/edge-tts) (dịch vụ đọc văn bản của Microsoft Edge).
- Ảnh trong ví dụ: Wikimedia Commons — tác giả và giấy phép từng ảnh ở `examples/*/images/credits.json` và `examples/chien-tranh-viet-nam/CREDITS.md`.

---


