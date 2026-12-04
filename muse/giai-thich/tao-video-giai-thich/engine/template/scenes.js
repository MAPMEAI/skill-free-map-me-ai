// Mỗi id trong script.json cần đúng một B_['id']. Xem references/scene-patterns.md và examples/the-chien-2-mau/scenes.js
B_['hook']=(sc,t0,d,i)=>{ stat(sc,t0+.2,{value:'6 NĂM',sub:'1939  –  1945'}); };
B_['title']=(sc,t0,d,i)=>{ titleCard(sc,t0+.3,{title:'TÊN PHIM',sub:'DÒNG PHỤ ĐỀ',meta:'Ý 1  •  Ý 2  •  Ý 3'}); };
B_['chuong1']=(sc,t0,d,i)=>chapter(sc,t0+.1,{n:1,title:'TÊN CHƯƠNG',years:'1939'});
B_['ban-do']=(sc,t0,d,i)=>{
 M.cam(t0-.2,17,51,4.6,2.6);
 M.arrow(sc,t0+1,[[13.4,52.5],[17.5,52.3],[20.5,52.2]],{dur:1.3,curve:.3});
 M.fill(t0+2,['Poland'],'occupied',2);
 M.label(sc,t0+1.2,18.65,54.4,'NHÃN','01.09.1939',{side:'left'});
};
B_['outro']=(sc,t0,d,i)=>outro(sc,t0,d,{question:'Bình luận: bạn muốn xem chủ đề nào tiếp theo?'});
