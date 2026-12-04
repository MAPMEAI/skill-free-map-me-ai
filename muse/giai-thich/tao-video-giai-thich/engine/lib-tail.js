// ---------- dựng cảnh + chuyển cảnh ----------
const FADE=.4;
const WD=[...document.querySelectorAll('#wipe div')];if(WD.length)gsap.set(WD,{xPercent:-101});
PLAN.forEach((p,i)=>{const m=sceneMeta(i);
 const sc=document.createElement('div');sc.className='scene clip';sc.id='scene-'+p.id;sc.dataset.start=p.start;const last=i===PLAN.length-1;sc.dataset.duration=(p.duration+(last?0:FADE)).toFixed(3);sc.dataset.trackIndex=1;
 document.getElementById('scenes').appendChild(sc);
 const cam=$(sc,'cam','');
 // hiện mờ dần (cảnh trước mờ đi cùng lúc) — riêng cảnh đầu hiện từ đen
 if(i===0)tl.fromTo(sc,{opacity:0},{opacity:1,duration:.8},p.start);else tl.fromTo(sc,{opacity:0},{opacity:1,duration:FADE,ease:'power1.out'},p.start);
 if(!last)tl.fromTo(sc,{opacity:1},{opacity:0,duration:FADE,ease:'power1.in',immediateRender:false},p.start+p.duration);
 // cảnh không có bản đồ: máy quay đẩy nhẹ cho đỡ tĩnh
 if(!m.map&&m.push!==false)tl.fromTo(cam,{scale:1,transformOrigin:'50% 45%'},{scale:1.04,duration:p.duration+(last?0:FADE),ease:'none'},p.start);
 if(m.date)dateTag(cam,p.start+.25,m.date);
 if(!B_[p.id])throw new Error('Thiếu hoạt cảnh B_["'+p.id+'"] trong scenes.js');
 B_[p.id](cam,p.start,p.duration,i);
 if(i>0&&!m.map&&m.sfx!==false)sfx('swoosh',p.start-.1,.5);
 // công nghệ/kinh tế: tấm màu quét ngang khi sang cảnh thẻ
 if(i>0&&TH.wipe&&!m.map&&m.wipe!==false){WD.forEach((w,k)=>{w.style.background=TH.wipe[k%TH.wipe.length];tl.fromTo(w,{xPercent:-101},{xPercent:0,duration:.18,ease:'power3.in',immediateRender:false},p.start-.22+k*.05);tl.fromTo(w,{xPercent:0},{xPercent:101,duration:.24,ease:'power3.out',immediateRender:false},p.start+.02+k*.05);});}
});
tl.fromTo('#fade',{opacity:1},{opacity:0,duration:1},0);
tl.to('#fade',{opacity:1,duration:1.2},TOTAL-1.2);
frame(0);
})();
