# API hoạt cảnh

`scenes.js` chạy trong trang, giữa `engine/lib-head.js` và `engine/lib-tail.js`. Mỗi cảnh:

```js
B_['id']=(sc,t0,d,i)=>{ /* sc: lớp cảnh, t0: giây bắt đầu, d: độ dài, i: số thứ tự cảnh */ };
```
Mọi thời điểm là **giây tuyệt đối** của phim. Dùng `T(i,/từ/,n,dựphòng)` để lấy lúc từ đó được đọc; `END(i)` = giây kết thúc cảnh.

Khung hình 1920×1080. Vùng phụ đề: y > 925 (giữa). Góc trên phải: thanh năm (y 46–100) + chú thích (y 120–280) ở cảnh bản đồ. Góc trên trái: thẻ ngày (y 48) rồi `statCard` (tự xuống y 132 nếu có ngày).

Màu (đổi theo `theme`, xem themes-and-photos.md): `C.red` nhấn chính, `C.gold` nhấn phụ, `C.cream` chữ chính, `C.dim`, `C.blue`, `C.bad`, `C.good`. Lịch sử: đỏ #d8372b / vàng #e6b450 / kem; công nghệ: xanh #2563eb / cyan #06b6d4 / navy. Lớp chữ: `D` (Oswald hoa), `K` (nhãn in hoa giãn chữ), `S` (Playfair có chân), `glow`, `rglow`, `ctr` (căn giữa ngang).

## Bảng tra: cảnh trong video mẫu → hàm

| Cảnh mẫu | Hàm |
|---|---|
| "6 NĂM / 1939 – 1945" chữ lớn phát sáng | `stat(sc,t,{value:'6 NĂM',sub:'1939  –  1945'})` |
| Đồng hồ + lưới người "MỖI PHÚT / 20+ SINH MẠNG" | `clockIcon` + `grid` + nhãn `K` đỏ |
| Bản đồ thế giới 1942 + dải "CUỘC CHIẾN ĐẪM MÁU NHẤT" | cảnh `map` + `M.cam(t,15,25,1.05)` + `banner` |
| "10 PHÚT" + trục mốc chương | `stat` + `road` |
| "THẾ CHIẾN II / TOÀN CẢNH…" | `titleCard` |
| "1919 / THẾ CHIẾN THỨ NHẤT KẾT THÚC" | `stat(sc,t,{value:'1919',label:'...'})` |
| Văn kiện Versailles gạch đầu dòng ✕ + "-13% LÃNH THỔ", "132 TỶ" | `doc` + `flagSvg('ger1918')` + `stat({to:-13,suffix:'%',color:C.red})` |
| Đường đồ thị chứng khoán 1929 | `line` |
| "TUYỆT VỌNG → CỰC ĐOAN" | `shift` |
| Bản đồ + thẻ nhân vật "ADOLF HITLER" | `person` + `M.glow` + `M.text` |
| Sáp nhập Áo, Sudetenland (mũi tên + nhãn) | `M.arrow` + `M.label` + `M.fill` |
| "ĐỨC QUỐC XÃ | LIÊN XÔ" hai nửa + hiệp ước rơi xuống | `versus` + `doc` nhỏ ở giữa |
| "CHƯƠNG 2 / CHIẾN TRANH CHỚP NHOÁNG / 1939 –" | `chapter` |
| Westerplatte điểm nóng, Ba Lan bị chia (mũi tên 2 phía) | `M.pulse`, `M.arrow`, `M.fill(...,'occupied')` |
| "THẾ CHIẾN II BẮT ĐẦU 03·09·1939" trên bản đồ | `banner` |
| Nhãn đỏ "XE TĂNG THỌC SÂU / MÁY BAY YỂM TRỢ" | `chips` |
| "5 TUẦN", "338.226 binh sĩ" góc trái | `statCard` |
| Phòng tuyến Maginot (vạch vàng), rừng Ardennes | `M.line(...,{color:C.gold,dash:true})` + `M.text` |
| Dunkirk: vụ nổ, tàu chở quân | `M.blast`, `M.move(...,{icon:'ship',n:4})` |
| Toa tàu Compiègne | `hero(sc,t,'train',{label:'TOA TÀU COMPIÈGNE',sub:'11.11.1918 → 22.06.1940'})` |
| Trích dẫn Churchill | `quote` |
| Không chiến nước Anh (máy bay bay qua eo biển) | `M.move(...,{icon:'plane',n:6})` + `M.blast` |
| Hiệp ước ba bên (đường nối Berlin–Rome–Tokyo) | `M.cam` toàn cầu + `M.line` cong + `M.city` |
| Barbarossa: dải băng + mũi tên dày | `banner` + 3–4 `M.arrow({w:12})` |
| "-40°C" | `hero(sc,t,'thermo',{label:'-40°C',color:C.blue})` hoặc `stat` + icon |
| Quả bom hẹn giờ "ĐANG ĐẾM NGƯỢC…" | `hero('bomb',{sub:'ĐANG ĐẾM NGƯỢC…'})` trên bản đồ (`map:true`) |
| Mỹ cấm vận dầu (thùng dầu + dấu "CẤM VẬN") | `hero('barrel')` + `stamp` |
| "KHÔNG DẦU = NẰM IM" (hàng máy bay, tàu) | hàng `icon('plane')`/`icon('ship')` + `bigText` |
| Trân Châu Cảng: máy bay lao tới, "8 thiết giáp hạm", "CHƯA ĐẦY 2 GIỜ" | `M.move` + `statCard` + `chips([{text:'CHƯA ĐẦY 2 GIỜ',color:C.gold}])` |
| Bản đồ nước Mỹ tô xanh "MỸ TUYÊN CHIẾN" | `M.fill(t,'United States of America','allies')` + `M.label` |
| Midway: mật mã JN-25 (khung terminal) | `A(sc,...,'box')` + `type()` chữ `mono` |
| Stalingrad: "TỪNG CON PHỐ / TỪNG NGÔI NHÀ / TỪNG TẦNG LẦU" | `tone:'red'` + `bigText(...,{colors:[cream,cream,red]})` |
| 91.000 tù binh → ~5.000 người trở về | `grid({keep:4,keepT})` + 2 `stat` |
| "~2.000.000 / BƯỚC NGOẶT CỦA CUỘC CHIẾN" | `stat` + `bigText` vàng |
| Kursk vòng tròn đỏ, "NHẬT/ĐỨC MẤT THẾ CHỦ ĐỘNG" | `M.pulse` + `M.ring` + `stamp` |
| Normandy: 5 bãi biển, hàng mũi tên đổ bộ | nhiều `M.arrow` ngắn song song + `chips([{text:'UTAH · OMAHA · GOLD · JUNO · SWORD',color:C.gold}])` |
| Vòng vây quanh nước Đức | `M.ring({r0:900,r1:380})` |
| Auschwitz (đường ray, nến, 6.000.000) | `tone:'black'`, vẽ ray bằng các `A()` mảnh + `stat` + `candles` |
| Hội nghị Yalta (ba huy hiệu) | 3 `emblem(...,'flag:us')` … + `titleCard` nhỏ hoặc `bigText` |
| Berlin thất thủ, Hiroshima/Nagasaki | `M.blast({big:true})` + `M.city` |
| "149.424 – 246.000 SINH MẠNG BỊ CƯỚP ĐI" | `stat` + `icon('smoke')` mờ |
| Đài phát thanh 15.08.1945, USS Missouri | `hero('radio')`, `hero('ship')` |
| Nạn đói Ất Dậu (bát cơm trên bản đồ VN) | cảnh `map` zoom VN + `hero` + `stat` |
| Tokyo | Hà Nội (hai thẻ cờ) → cờ Việt Nam lớn | 2 khung `flagSvg('jp')`/`flagSvg('vn')` + `flagSvg('vn',520,346)` |
| "CÁI GIÁ CỦA CHIẾN TRANH 70 – 85 TRIỆU" + lưới chấm 3% | `stat` + `dots({n:100,hi:3})` + `candles` |
| Thiệt hại theo nước (thanh ngang) | `bars` |
| Liên Hợp Quốc 24.10.1945 | `hero('globe',{label:'LIÊN HỢP QUỐC',sub:'24.10.1945 · 51 QUỐC GIA SÁNG LẬP',color:C.blue})` |
| Bản đồ chiến tranh Lạnh (Mỹ xanh, Liên Xô đỏ) | `M.cam(t,10,30,1.05)` + `M.fill` hàng loạt |
| Câu kết + "CẢM ƠN BẠN ĐÃ XEM!" | `quote({box:false,sub:'...'})` → `outro` |
| Lời đọc nhắc một nhân vật (Johnson tuyên bố không tái tranh cử) | `photo` chân dung/ảnh lúc phát biểu bên trái + `stat` ngày + `stamp` bên phải |
| Sự kiện có ảnh tư liệu (đọc Tuyên ngôn, biểu tình phản chiến, ký hiệp định) | `photo` lớn cạnh thẻ chữ, hoặc `photoFull` + tiêu đề lớn đè lên |
| Cảnh bản đồ cần ảnh (Đà Nẵng 1965, Quảng Trị, Dinh Độc Lập) | `photoCard` phía không che vùng đang nói, nhãn bản đồ chuyển sang phía kia |

## Chuyển động cơ bản

- `fadeUp(el,t,{y,blur,d})`, `pop(el,t,{s,r,d})`, `slide(el,t,dx,dy,d)`, `fadeOut(el,t,d)`.
- `type(node,text,t,dur)` — gõ chữ (có tiếng phím). `count(node,to,t,dur,fmt,tick,from)` — đếm số (`fmtN` ra dạng 338.226).
- `words2(el,'CÁC TỪ',t,{st})` — chữ hiện từng từ.
- `A(parent,css,html,cls)` tạo div tuyệt đối; `$(parent,cls,css,html)` div thường. Trả về phần tử để tween tiếp bằng `tl.to/fromTo(...)`.
- `sfx(tên,t,âm_lượng)`: `whoosh swoosh boom braam hit tick clock key paper stamp ping blast nuke plane rumble pop click chime riser radio heart bell`. Chỉ đặt ở hành động thật; các hàm dưới đã tự gắn SFX hợp lý.

## Thẻ & đồ hoạ (cảnh không bản đồ, hoặc nổi trên bản đồ)

```js
titleCard(sc,t,{title,sub,meta,y,size})
chapter(sc,t,{n:3,title:'THẾ GIỚI BỐC CHÁY',years:'1941',label?:'CHƯƠNG 3',size})
bigText(sc,t,['DÒNG 1','DÒNG 2'],{size:110,colors:[...],gap:.45,y})
stat(sc,t,{value|to,from,prefix,suffix,fmt,label,sub,x:960,y,size:170,color,align:'center'|'left'|'right',dur})
statCard(sc,t,{value|to,prefix,suffix,label,y,until})          // góc trên trái, số đỏ
dateTag(sc,t,'17.09.1939')                                      // tự tạo nếu cảnh có "date"
person(sc,t,{name,sub,emblem:'cross'|'star'|'flag:jp'|...,until})
banner(sc,t,{title,sub,y:380,size,until})
chips(sc,t,['A','B',{text:'C',color:C.gold,t:...}],{x,y,gap})
stamp(sc,t,'NHẬT MẤT THẾ CHỦ ĐỘNG',{x,y,rot:-7,color:C.gold,size})
quote(sc,t,{text,by,flag,sub,subT,y,w,size,box:true})
doc(sc,t,{title,date,items:[{text,t,mark}],x,y,w,h,sign:thờiđiểm_kí,rot})
versus(sc,t,{L:{name,bg,emblem,emblemColor},R:{...}})
grid(sc,t,{n,cols,x,y,size,gap,icon:'person',color,colors:[...],keep,keepT})
dots(sc,t,{n:100,hi:3,cols:10,x,y,size,gap,hiColor})
bars(sc,t,{title,items:[{label,value,text,color,t}],max,x,y,w,step})
line(sc,t,{pts:[[0..1,0..1],...],x,y,w,h,title,labels,note,color,dur})
road(sc,t,{items:[{top,year,label,t}],x,y,w})
shift(sc,t,'TỪ A','TỪ B',{t2,y,size})
hero(sc,t,'radio',{label,sub,size,y,color,labelColor,sfx})
clockIcon(sc,t,{x,y,size,label,dur,turns})
candles(sc,t,[x1,x2,...],y)
photo(sc,t,'ten',{x,y,w,h,caption,kb:'in|out|left|right',pos:'50% 30%',rot,filter,until})   // ảnh thật khung (tải bằng lệnh img)
photoFull(sc,t,'ten',{dark:.5,side:'bottom|left',kb,pos,caption,capY})  // ảnh tràn màn hình — đặt chữ SAU để nổi lên trên
photoCard(sc,t,'ten',{side:'right|left',w:560,h:380,y,caption,until})  // thẻ ảnh trên cảnh bản đồ
icon(name,size,color)  → chuỗi HTML  ·  flagSvg(spec,w,h) → chuỗi SVG  ·  emblem(parent,css,name,color,size)
```
Biểu tượng `icon`: `person plane ship tank bomb clock barrel radio thermo globe candle doc star cross shield crown fire factory money train building sword book bulb chart warn like share bell play quote smoke`.
Cờ `flagSvg`: `vn jp us uk fr de ger1918 it pl ru cn ussr kr` hoặc `'h:#màu,#màu,...'` (sọc ngang) / `'v:...'` (sọc dọc).

## Bản đồ (`M.*`) — chỉ trong cảnh `"map": true`

Toạ độ luôn `[kinh độ, vĩ độ]` (Đông/Bắc dương). Zoom: 1 ≈ cả thế giới, 2–3 một châu lục, 4–6 châu Âu/Đông Á, 7–12 một nước/eo biển, 15–30 một thành phố/đảo.

```js
M.cam(t,lon,lat,zoom,dur=2.4,{arc})   // camera bay; xa thì tự lùi ra rồi lao vào; đặt t = t0-.2 để bay ngay khi vào cảnh
M.fill(t,names,màu,dur=1)             // đổi màu nước (giữ cho các cảnh sau)
M.glow(t,names,{color:'gold',fill:.18,until})   // viền sáng nhấn mạnh tạm thời
M.hatch(t,names,{until})              // gạch chéo "bị chiếm đóng"
M.label(sc,t,lon,lat,'TÊN','ngày',{side:'right'|'left'|'top',until,size,color})
M.text(sc,t,lon,lat,'ĐỨC',{size:24,color,until})     // tên vùng nằm trên đất
M.city(sc,t,lon,lat,'Hà Nội',{left,color})
M.pulse(sc,t,lon,lat,{color,until,r})               // điểm nóng nhấp nháy
M.blast(sc,t,lon,lat,{size,big})                     // vụ nổ; big:true cho bom nguyên tử
M.arrow(sc,t,[[lon,lat],...],{dur:1.2,color,w:9,curve:.3,outline,dash,head,until})
M.line(sc,t,pts,{color:C.gold,w:4,dash:true,dur})    // phòng tuyến / mặt trận / tuyến đường
M.move(sc,t0,t1,pts,{icon:'plane'|'ship'|'tank',n,size,spread,color,until,stagger})
M.ring(sc,t,lon,lat,{r0:800,r1:400,dur:3,color,dash,until})   // vòng vây co lại (px màn hình)
```
Màu bản đồ (tên hoặc mã hex): `land neutral axis occupied allies allies2 ussr ussr2 japan olive gold red blue lightblue black gray white green orange purple pink brown`. Đổi bằng `map.colors` trong script.json.

Nước bị chia theo vĩ tuyến (`map.split` trong script.json): dùng tên `north`/`south` đã đặt, ví dụ `M.fill(t,['bắc việt nam'],'ussr')`; tên gốc (`Vietnam`) trỏ tới cả hai nửa.

Tên nước: tên tiếng Anh trong Natural Earth (`United States of America`, `United Kingdom`, `Czechia`, `Bosnia and Herz.`, `Dem. Rep. Congo`…), tên Việt thông dụng (`đức`, `pháp`, `nhật`, `mỹ`, `việt nam`…), nhóm (`liên xô`, `nam tư`, `tiệp khắc`, `đông dương`, `baltic`, `bắc âu`, `ấn độ thuộc anh`, `eu`) hoặc nhóm riêng `map.groups`. Tên sai → bước `sfx`/`check` báo LỖI.

Mẹo bản đồ:
- Cảnh bản đồ đầu tiên của một chuỗi: camera thường bắt đầu từ `map.start`; cho `M.cam(t0-.2, …)` để bay vào khi bản đồ hiện.
- Mũi tên quân: 3–4 điểm, `curve:.3` cho cong mềm; phe tấn công đỏ (`C.red`), phe Đồng minh xanh (`'#4f86d8'`), quân Đức/Trục dùng `color:'#2f2c2a',outline:C.red`.
- Sau mũi tên, `M.fill` vùng bị chiếm lúc mũi tên tới nơi (`ta + dur`).
- Nhãn đặt lệch khỏi mũi tên (`side:'left'` khi đối tượng ở mép phải màn hình).
- Không để nhãn nằm trong vùng phụ đề: chỉnh tâm camera lên cao hơn vùng nói tới một chút.

## Cảnh mẫu ngắn

```js
B_['barbarossa']=(sc,t0,d,i)=>{
 M.cam(t0-.2,30,52,3.6,2.6);
 const ta=T(i,/rạng/,0,.6);
 [[[14,54],[24,55.5],[31,56.5]],[[15,51.5],[25,52.5],[33,53]],[[18,48],[27,48.5],[34,48]]].forEach((p,k)=>M.arrow(sc,ta+k*.25,p,{dur:1.6,w:12,color:'#2f2c2a',outline:C.red,curve:.3}));
 banner(sc,T(i,/barbarossa/,0,3),{title:'CHIẾN DỊCH BARBAROSSA',sub:'CUỘC XÂM LƯỢC TRÊN BỘ LỚN NHẤT LỊCH SỬ',y:520});
 statCard(sc,T(i,/triệu/,0,2),{value:'3.000.000+',label:'Quân Đức và đồng minh'});
 M.fill(ta+1.6,['Ukraine','Belarus','Lithuania','Latvia','Estonia'],'occupied',2.5);
};
B_['chuong3']=(sc,t0,d,i)=>chapter(sc,t0+.1,{n:3,title:'THẾ GIỚI BỐC CHÁY',years:'1941'});
B_['outro']=(sc,t0,d,i)=>outro(sc,t0,d,{question:'Bình luận: bạn muốn xem trận đánh nào tiếp theo?'});
```
Xem thêm `examples/the-chien-2-mau/scenes.js` (10 cảnh chạy được).
