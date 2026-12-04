(function(){
// ===== Phim tài liệu motion graphic 16:9 — thư viện dùng chung (scenes.js chạy giữa lib-head và lib-tail) =====
// Phong cách theo chủ đề (script.json "theme"): history | tech | science | business. C.red = màu nhấn chính, C.gold = nhấn phụ, C.cream = chữ chính.
const THEMES={
 history:{C:{red:'#d8372b',gold:'#e6b450',cream:'#efe6d6',dim:'rgba(239,230,214,.55)',ink:'#0d0a09',blue:'#4f86d8',white:'#ffffff',bad:'#d8372b',good:'#5fae6a'},blur:6,wblur:8,ease:'power3.out',wup:60,dust:46,photoFilter:'sepia(.5) contrast(1.08) brightness(.88)',grainPhoto:true,emblemBg:'#f3ece0',
  map:{}},
 tech:{C:{red:'#2563eb',gold:'#06b6d4',cream:'#0f172a',dim:'rgba(15,23,42,.55)',ink:'#ffffff',blue:'#7c3aed',white:'#ffffff',bad:'#ef4444',good:'#10b981'},blur:0,wblur:0,ease:'expo.out',wup:100,dust:28,photoFilter:'saturate(1.05) contrast(1.02)',grainPhoto:false,emblemBg:'#ffffff',wipe:['#2563eb','#06b6d4'],
  map:{land:'#ffffff',neutral:'#ffffff',axis:'#334155',occupied:'#94a3b8',allies:'#2563eb',allies2:'#93c5fd',ussr:'#ef4444',ussr2:'#fca5a5',red:'#ef4444',blue:'#2563eb',lightblue:'#93c5fd',gold:'#f59e0b',black:'#1e293b',gray:'#94a3b8',white:'#f8fafc',green:'#10b981',orange:'#f97316',purple:'#7c3aed',cyan:'#06b6d4'}},
 science:{C:{red:'#38bdf8',gold:'#a78bfa',cream:'#e8f1ff',dim:'rgba(232,241,255,.55)',ink:'#050a14',blue:'#38bdf8',white:'#ffffff',bad:'#fb7185',good:'#34d399'},blur:5,wblur:6,ease:'power3.out',wup:60,dust:90,photoFilter:'saturate(1.1) contrast(1.05)',grainPhoto:false,emblemBg:'#e8f1ff',
  map:{land:'#1f3b5c',neutral:'#1f3b5c',red:'#fb7185',blue:'#38bdf8',gold:'#a78bfa',green:'#34d399',orange:'#fbbf24',white:'#e8f1ff',gray:'#475569',cyan:'#22d3ee'}},
 business:{C:{red:'#22c55e',gold:'#f59e0b',cream:'#f1f5f9',dim:'rgba(241,245,249,.55)',ink:'#0b1220',blue:'#38bdf8',white:'#ffffff',bad:'#ef4444',good:'#22c55e'},blur:0,wblur:0,ease:'power4.out',wup:100,dust:24,photoFilter:'saturate(1.02) contrast(1.04)',grainPhoto:false,emblemBg:'#f1f5f9',wipe:['#22c55e','#f59e0b'],
  map:{land:'#24344f',neutral:'#24344f',red:'#ef4444',blue:'#38bdf8',green:'#22c55e',gold:'#f59e0b',white:'#f1f5f9',gray:'#475569',orange:'#f97316'}},
};
const THEME=(window.META||{}).theme in THEMES?(window.META||{}).theme:'history',TH=THEMES[THEME];
const C=TH.C;
document.getElementById('stage').classList.add('th-'+THEME);
const stage=document.getElementById('stage');
const tl=gsap.timeline({paused:true});window.__timelines=window.__timelines||{};window.__timelines['main']=tl;
gsap.defaults({force3D:false});
window.__sfx=[];const sfx=(n,t,v=1)=>window.__sfx.push({n,t:+(+t).toFixed(3),v});
let seed=11;const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const $=(p,cls,css,html)=>{const d=document.createElement('div');d.className=cls||'';if(css)d.style.cssText=css;if(html!=null)d.innerHTML=html;p.appendChild(d);return d;};
const A=(p,css,html,cls)=>$(p,'a '+(cls||''),css,html);
const PLAN=window.PLAN,META=window.META||{},SC=META.scenes||[];window.__miss=[];
const TOTAL=PLAN[PLAN.length-1].start+PLAN[PLAN.length-1].duration;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k;
const ease={io:k=>k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,o:k=>1-Math.pow(1-k,3),i:k=>k*k*k,lin:k=>k};
const fmtN=v=>{const s=String(Math.round(Math.abs(v)));return(v<0?'-':'')+s.replace(/\B(?=(\d{3})+(?!\d))/g,'.');};
const sceneAt=t=>{let k=0;for(let j=0;j<PLAN.length;j++)if(t>=PLAN[j].start)k=j;return k;};

// mốc từng từ của lời đọc → T(i,/regex/,n,dự_phòng) trả về thời điểm từ thứ n khớp regex trong cảnh i
const words=[...document.querySelectorAll('.caption-word')].map(w=>({t:+w.dataset.wordStart,x:w.textContent.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')}));
const T=(i,re,n,fb)=>{const s=PLAN[i].start,e=s+PLAN[i].duration;const m=words.filter(w=>w.t>=s&&w.t<e&&re.test(w.x));if(!m[n||0])window.__miss.push({scene:PLAN[i].id,re:String(re),n:n||0});return m[n||0]?m[n||0].t:s+(fb==null?.5:fb);};
const END=i=>PLAN[i].start+PLAN[i].duration;

// ---------- chuyển động cơ bản ----------
const fadeUp=(e,t,o)=>{o=o||{};tl.fromTo(e,{opacity:0,y:o.y==null?24:o.y,filter:'blur('+(o.blur==null?TH.blur:o.blur)+'px)'},{opacity:1,y:0,filter:'blur(0px)',duration:o.d||.7,ease:TH.ease},t);return e;};
const pop=(e,t,o)=>{o=o||{};tl.fromTo(e,{scale:o.s||.4,opacity:0,rotation:o.r||0},{scale:1,opacity:1,rotation:0,duration:o.d||.45,ease:'back.out(1.8)'},t);return e;};
const fadeOut=(e,t,d)=>tl.to(e,{opacity:0,duration:d||.35,ease:'power1.in'},t);
const slide=(e,t,x,y,d)=>tl.fromTo(e,{x,y,opacity:0},{x:0,y:0,opacity:1,duration:d||.6,ease:'power3.out'},t);
function type(node,text,t,dur,every){const o={n:0};node.textContent='';tl.to(o,{n:text.length,duration:dur,ease:'none',onUpdate(){node.textContent=text.slice(0,Math.round(o.n));}},t);
 const step=Math.max(.07,dur/(text.length/(every||3)));for(let k=t;k<t+dur;k+=step)sfx('key',k,.45);}
function count(node,to,t,dur,fmt,tick,from){fmt=fmt||fmtN;const o={v:from||0};node.textContent=fmt(o.v);tl.to(o,{v:to,duration:dur,ease:'power2.out',onUpdate(){node.textContent=fmt(o.v);}},t);
 if(tick)for(let k=t;k<t+dur*.85;k+=.09)sfx('tick',k,.3);}
// chữ lớn hiện từng từ (mờ → rõ)
function words2(el,text,t,o){o=o||{};const sp=[];text.split(' ').forEach(w=>{const s=$(el,'hw','','<i>'+w+'</i>');sp.push(s.firstChild);});
 tl.fromTo(sp,{yPercent:o.up==null?TH.wup:o.up,opacity:TH.wblur?0:1,filter:'blur('+TH.wblur+'px)'},{yPercent:0,opacity:1,filter:'blur(0px)',duration:o.d||(TH.wblur?.6:.5),ease:TH.ease,stagger:o.st==null?.07:o.st},t);return sp;}

// ---------- biểu tượng (SVG, đổi màu bằng currentColor) ----------
const IC={
 person:'<svg viewBox="0 0 20 40"><circle cx="10" cy="6" r="5.5" fill="currentColor"/><path d="M3 15q0-3 3-3h8q3 0 3 3v11h-3v13h-3V27H9v12H6V26H3z" fill="currentColor"/></svg>',
 plane:'<svg viewBox="0 0 40 40"><path d="M38 20c0-1.4-1.2-2-2.4-2H25L16 4h-4l4.6 14H8l-3-4H2l2 6-2 6h3l3-4h8.6L12 36h4l9-14h10.6c1.2 0 2.4-.6 2.4-2z" fill="currentColor"/></svg>',
 ship:'<svg viewBox="0 0 60 24"><path d="M2 14h56l-6 9H9z" fill="currentColor"/><path d="M14 14V9h10V5h4v4h8v5zM38 14v-3h8v3z" fill="currentColor"/></svg>',
 tank:'<svg viewBox="0 0 60 30"><rect x="6" y="18" width="48" height="10" rx="5" fill="currentColor"/><path d="M12 18l4-7h22l4 7z" fill="currentColor"/><rect x="34" y="11" width="24" height="3" fill="currentColor"/></svg>',
 bomb:'<svg viewBox="0 0 40 40"><circle cx="18" cy="23" r="14" fill="currentColor"/><rect x="24" y="6" width="7" height="8" rx="1" transform="rotate(35 27 10)" fill="currentColor"/><path d="M31 6q4-4 7 0" stroke="#e6b450" stroke-width="2" fill="none"/></svg>',
 clock:'<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" stroke-width="3"/><g stroke="currentColor" stroke-width="2">'+[...Array(12)].map((_,k)=>`<line x1="20" y1="5" x2="20" y2="${k%3?7:8.5}" transform="rotate(${k*30} 20 20)"/>`).join('')+'</g></svg>',
 barrel:'<svg viewBox="0 0 30 40"><rect x="3" y="2" width="24" height="36" rx="4" fill="currentColor"/><rect x="2" y="11" width="26" height="3" fill="rgba(0,0,0,.35)"/><rect x="2" y="26" width="26" height="3" fill="rgba(0,0,0,.35)"/></svg>',
 radio:'<svg viewBox="0 0 50 34"><rect x="2" y="6" width="46" height="26" rx="5" fill="currentColor"/><circle cx="16" cy="19" r="7" fill="rgba(0,0,0,.35)"/><g stroke="rgba(0,0,0,.4)" stroke-width="2"><line x1="28" y1="14" x2="42" y2="14"/><line x1="28" y1="19" x2="42" y2="19"/><line x1="28" y1="24" x2="42" y2="24"/></g></svg>',
 thermo:'<svg viewBox="0 0 20 60"><rect x="6" y="3" width="8" height="42" rx="4" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="10" cy="50" r="8" fill="currentColor"/><rect x="8.2" y="22" width="3.6" height="26" fill="currentColor"/></svg>',
 globe:'<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="20" cy="20" r="17"/><ellipse cx="20" cy="20" rx="7.5" ry="17"/><line x1="3" y1="20" x2="37" y2="20"/><path d="M6 11h28M6 29h28"/></svg>',
 candle:'<svg viewBox="0 0 16 50"><rect x="4" y="16" width="8" height="34" rx="1" fill="#efe6d6"/><path class="flame" d="M8 2q5 7 0 12q-5-5 0-12z" fill="#ffb648"/></svg>',
 doc:'<svg viewBox="0 0 30 40"><path d="M2 2h18l8 8v28H2z" fill="currentColor"/><g stroke="rgba(0,0,0,.35)" stroke-width="2"><line x1="7" y1="16" x2="23" y2="16"/><line x1="7" y1="22" x2="23" y2="22"/><line x1="7" y1="28" x2="18" y2="28"/></g></svg>',
 star:'<svg viewBox="0 0 40 40"><path d="M20 2l5.3 12.2 13.2 1.1-10 8.7 3 13L20 30.2 8.5 37l3-13-10-8.7 13.2-1.1z" fill="currentColor"/></svg>',
 cross:'<svg viewBox="0 0 40 40"><path d="M15 2h10v13h13v10H25v13H15V25H2V15h13z" fill="currentColor"/></svg>',
 shield:'<svg viewBox="0 0 40 44"><path d="M20 2l16 6v12c0 11-7 18-16 22C11 38 4 31 4 20V8z" fill="currentColor"/></svg>',
 crown:'<svg viewBox="0 0 44 32"><path d="M2 8l10 9 10-15 10 15 10-9-4 22H6z" fill="currentColor"/></svg>',
 fire:'<svg viewBox="0 0 32 42"><path d="M16 2c2 8 12 12 12 24a12 12 0 0 1-24 0c0-6 3-9 5-12 1 4 3 6 5 6-3-6 0-13 2-18z" fill="currentColor"/></svg>',
 factory:'<svg viewBox="0 0 50 40"><path d="M2 38V18l12 7v-7l12 7v-7l12 7V4h8v34z" fill="currentColor"/></svg>',
 money:'<svg viewBox="0 0 50 30"><rect x="2" y="2" width="46" height="26" rx="3" fill="currentColor"/><circle cx="25" cy="15" r="7" fill="rgba(0,0,0,.3)"/></svg>',
 train:'<svg viewBox="0 0 60 34"><rect x="2" y="4" width="56" height="20" rx="3" fill="currentColor"/>'+[0,1,2,3,4].map(k=>`<rect x="${7+k*10}" y="8" width="7" height="7" fill="rgba(0,0,0,.4)"/>`).join('')+'<circle cx="14" cy="28" r="4" fill="currentColor"/><circle cx="46" cy="28" r="4" fill="currentColor"/></svg>',
 building:'<svg viewBox="0 0 40 40"><path d="M4 38V10l14-8v36zM20 38V14h16v24z" fill="currentColor"/></svg>',
 sword:'<svg viewBox="0 0 40 40"><path d="M34 2l4 4-20 20-4-4zM10 22l8 8-3 3-2-2-5 5-3-3 5-5-2-2z" fill="currentColor"/></svg>',
 book:'<svg viewBox="0 0 44 34"><path d="M2 4q10-4 20 2v26q-10-6-20-2zM42 4q-10-4-20 2v26q10-6 20-2z" fill="currentColor"/></svg>',
 bulb:'<svg viewBox="0 0 30 42"><path d="M15 2a12 12 0 0 1 7 22v6H8v-6A12 12 0 0 1 15 2z" fill="currentColor"/><rect x="9" y="32" width="12" height="3" fill="currentColor"/><rect x="10" y="37" width="10" height="3" fill="currentColor"/></svg>',
 chart:'<svg viewBox="0 0 40 40"><path d="M3 37h34" stroke="currentColor" stroke-width="2.5"/><rect x="6" y="22" width="6" height="13" fill="currentColor"/><rect x="16" y="14" width="6" height="21" fill="currentColor"/><rect x="26" y="6" width="6" height="29" fill="currentColor"/></svg>',
 warn:'<svg viewBox="0 0 40 36"><path d="M20 2l18 32H2z" fill="currentColor"/><rect x="18.5" y="12" width="3" height="11" fill="#111"/><rect x="18.5" y="26" width="3" height="3" fill="#111"/></svg>',
 like:'<svg viewBox="0 0 24 24"><path d="M2 10h4v12H2zM8 22V10l6-8c1.5 0 2.5 1 2.2 2.6L15 9h6c1.2 0 2 1 1.8 2.2l-1.6 8.6c-.3 1.3-1.3 2.2-2.6 2.2z" fill="currentColor"/></svg>',
 share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg>',
 bell:'<svg viewBox="0 0 24 24"><path d="M12 2a6 6 0 0 1 6 6v5l2 4H4l2-4V8a6 6 0 0 1 6-6zM9.5 19h5a2.5 2.5 0 0 1-5 0z" fill="currentColor"/></svg>',
 play:'<svg viewBox="0 0 28 20"><rect width="28" height="20" rx="5" fill="currentColor"/><path d="M11 5l8 5-8 5z" fill="#111"/></svg>',
 quote:'<svg viewBox="0 0 40 30"><path d="M2 28V16Q2 4 14 2v6q-6 2-6 8h6v12zM24 28V16q0-12 12-14v6q-6 2-6 8h6v12z" fill="currentColor"/></svg>',
 smoke:'<svg viewBox="0 0 80 100"><g fill="currentColor"><circle cx="40" cy="22" r="20"/><circle cx="24" cy="28" r="14"/><circle cx="56" cy="28" r="14"/><rect x="33" y="38" width="14" height="50"/><ellipse cx="40" cy="92" rx="30" ry="8"/></g></svg>',
};
const icon=(name,size,col,extra)=>`<div style="width:${size}px;height:${size}px;color:${col||C.cream};${extra||''}">${(IC[name]||IC.doc).replace('<svg','<svg width="100%" height="100%"')}</div>`;

// cờ đơn giản: 'vn','jp','us','uk','fr','de','it','pl','cn','ussr','ru','kr','ger1918' hoặc 'h:#màu,#màu' (sọc ngang) / 'v:#màu,#màu' (sọc dọc)
function flagSvg(spec,w,h){w=w||120;h=h||80;const S=(body)=>`<svg width="${w}" height="${h}" viewBox="0 0 30 20" preserveAspectRatio="none" style="display:block;box-shadow:0 4px 14px rgba(0,0,0,.5)">${body}</svg>`;
 const stripes=(dir,cols)=>cols.map((c,k)=>dir==='h'?`<rect x="0" y="${20/cols.length*k}" width="30" height="${20/cols.length+.05}" fill="${c}"/>`:`<rect x="${30/cols.length*k}" y="0" width="${30/cols.length+.05}" height="20" fill="${c}"/>`).join('');
 const star=(cx,cy,r,c)=>{let p='';for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr=k%2?r*.4:r;p+=(k?'L':'M')+(cx+Math.cos(a)*rr).toFixed(2)+' '+(cy+Math.sin(a)*rr).toFixed(2);}return`<path d="${p}z" fill="${c}"/>`;};
 const P={vn:`<rect width="30" height="20" fill="#da251d"/>${star(15,10,6,'#ffcd00')}`,jp:`<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#bc002d"/>`,
  us:stripes('h',['#b22234','#fff','#b22234','#fff','#b22234','#fff','#b22234'])+`<rect width="13" height="10.8" fill="#3c3b6e"/>`,
  uk:`<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#c8102e" stroke-width="1.6"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6"/><path d="M15 0v20M0 10h30" stroke="#c8102e" stroke-width="3.4"/>`,
  fr:stripes('v',['#0055a4','#fff','#ef4135']),it:stripes('v',['#009246','#fff','#ce2b37']),de:stripes('h',['#000','#dd0000','#ffce00']),ger1918:stripes('h',['#111','#fff','#dd0000']),
  pl:stripes('h',['#fff','#dc143c']),ru:stripes('h',['#fff','#0039a6','#d52b1e']),cn:`<rect width="30" height="20" fill="#de2910"/>${star(5,5,3,'#ffde00')}`,
  ussr:`<rect width="30" height="20" fill="#cc0000"/>${star(5,4,1.6,'#ffd700')}`,kr:`<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="5" fill="#cd2e3a"/><path d="M10 10a5 5 0 0 0 10 0" fill="#0047a0"/>`};
 if(P[spec])return S(P[spec]);const m=/^([hv]):(.+)$/.exec(spec||'');return S(m?stripes(m[1],m[2].split(',')):`<rect width="30" height="20" fill="#777"/>`);}
// huy hiệu tròn (phe/quốc gia): emblem(sc,css,'star','#d8372b') hoặc emblem(...,'flag:jp')
function emblem(p,css,name,col,size){size=size||90;const inner=String(name).startsWith('flag:')?`<div style="width:${size*.92}px;height:${size*.92}px;border-radius:50%;overflow:hidden;display:flex;align-items:center;justify-content:center">${flagSvg(name.slice(5),size*1.4,size*.95)}</div>`:icon(name,size*.56,col||C.red);
 return A(p,css+`;width:${size}px;height:${size}px;border-radius:50%;background:${TH.emblemBg};display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 4px rgba(0,0,0,.25),0 8px 30px rgba(0,0,0,.5)`,inner);}

// ---------- thẻ chữ lớn ----------
// Thẻ tiêu đề phim: titleCard(sc,t,{title:'THẾ CHIẾN II',sub:'TOÀN CẢNH CUỘC CHIẾN 1939 – 1945',meta:'6 NĂM • HƠN 60 QUỐC GIA'})
function titleCard(sc,t,o){const y=o.y==null?330:o.y,size=o.size||170;
 const h=A(sc,`top:${y}px;font-size:${size}px;color:${C.cream}`,'','ctr D glow');words2(h,o.title,t,{st:.1,d:.9});
 const ln=A(sc,`left:${960-260}px;top:${y+size*1.12}px;width:520px;height:4px;background:${C.red};box-shadow:0 0 18px ${C.red}`);tl.fromTo(ln,{scaleX:0},{scaleX:1,duration:.8,ease:'power3.out'},t+.5);
 if(o.sub)fadeUp(A(sc,`top:${y+size*1.12+30}px;font-size:${o.subSize||32}px;color:${C.gold}`,o.sub,'ctr K'),t+.9);
 if(o.meta)fadeUp(A(sc,`top:${y+size*1.12+90}px;font:600 20px 'Be Vietnam Pro';letter-spacing:.2em;color:${C.dim}`,o.meta,'ctr'),t+1.3);
 sfx('braam',t,.9);sfx('boom',t+.05,.8);return h;}
// Thẻ chương: chapter(sc,t,{n:2,title:'CHIẾN TRANH CHỚP NHOÁNG',years:'1939 –'})
function chapter(sc,t,o){const n=String(o.n).padStart(2,'0');
 const big=A(sc,`top:150px;font-size:560px;color:var(--ghost)`,n,'ctr D');tl.fromTo(big,{scale:1.25,opacity:0},{scale:1,opacity:1,duration:2.2,ease:'power2.out'},t);
 const k=A(sc,`top:395px;font-size:26px;color:${C.red}`,`<span style="display:inline-block;width:60px;height:2px;background:${C.red};vertical-align:middle;margin-right:22px"></span>${o.label||'CHƯƠNG '+(+o.n)}<span style="display:inline-block;width:60px;height:2px;background:${C.red};vertical-align:middle;margin-left:22px"></span>`,'ctr K');fadeUp(k,t+.2);
 const h=A(sc,`top:450px;font-size:${o.size||96}px;color:${C.cream}`,'','ctr D glow');words2(h,o.title,t+.45,{st:.08});
 if(o.years)fadeUp(A(sc,`top:${470+(o.size||96)*1.1}px;font-size:34px;color:${C.red};letter-spacing:.12em`,o.years,'ctr D'),t+1.1);
 sfx('boom',t,1);sfx('braam',t+.1,.6);return h;}
// Dòng chữ lớn giữa màn hình: bigText(sc,t,['TỪNG CON PHỐ','TỪNG NGÔI NHÀ'],{size:90,colors:[cream,cream,red],gap:.5})
function bigText(sc,t,lines,o){o=o||{};const size=o.size||110,y0=o.y==null?540-(lines.length*size*1.1)/2:o.y;const out=[];
 lines.forEach((ln,k)=>{const e=A(sc,`top:${y0+k*size*1.12}px;font-size:${size}px;color:${(o.colors||[])[k]||C.cream}`,'','ctr D glow');const tt=t+k*(o.gap==null?.45:o.gap);words2(e,ln,tt);sfx('hit',tt+.05,.7);out.push(e);});return out;}
// Số liệu lớn: stat(sc,t,{to:338226,label:'BINH SĨ ĐƯỢC CỨU THOÁT'}) | {value:'6 NĂM',sub:'1939 – 1945'} | {to:-13,suffix:'%'}
function stat(sc,t,o){const x=o.x==null?960:o.x,y=o.y==null?(o.label?380:420):o.y,size=o.size||170,col=o.color||C.cream,al=o.align||'center';
 const box=A(sc,`left:${al==='center'?x-700:al==='right'?x-1400:x}px;top:${y}px;width:1400px;text-align:${al}`);
 const v=$(box,'D '+(col===C.red?'rglow':'glow'),`font-size:${size}px;color:${col}`,'');
 if(o.to!=null){const pre=o.prefix||'',suf=o.suffix||'';count(v,o.to,t,o.dur||1.6,x=>pre+(o.fmt||fmtN)(x)+suf,true,o.from);}else v.textContent=o.value;
 tl.fromTo(v,{opacity:0,scale:.82,filter:'blur('+(TH.blur?10:0)+'px)'},{opacity:1,scale:1,filter:'blur(0px)',duration:.7,ease:'power3.out'},t);
 if(o.label)fadeUp($(box,'K',`font-size:${o.labelSize||30}px;color:${o.labelColor||C.gold};margin-top:${size*.08}px`,o.label),t+.4);
 if(o.sub)fadeUp($(box,'D',`font-size:${o.subSize||36}px;color:${C.red};letter-spacing:.1em;margin-top:14px`,o.sub),t+.6);
 sfx('hit',t,.8);return v;}
// Thẻ số liệu góc trên trái (trên bản đồ): statCard(sc,t,{to:5,suffix:' TUẦN',label:'Ba Lan thất thủ · 06.10.1939'})
function statCard(sc,t,o){const y=o.y==null?(SC[sceneAt(t+.01)]?.date?132:48):o.y;
 const b=A(sc,`left:${o.x||56}px;top:${y}px;min-width:300px`,'','box tag');
 const v=$(b,'D rglow',`font-size:${o.size||64}px;color:${o.color||C.red}`,'');
 if(o.to!=null)count(v,o.to,t+.2,o.dur||1.3,x=>(o.prefix||'')+(o.fmt||fmtN)(x)+(o.suffix||''),true,o.from);else v.textContent=o.value;
 if(o.label)$(b,'',`font:700 17px 'Be Vietnam Pro';letter-spacing:.04em;color:${C.cream};margin-top:6px;text-transform:uppercase`,o.label);
 slide(b,t,-40,0,.5);sfx('whoosh',t,.5);if(o.until)fadeOut(b,o.until);return b;}
// Thẻ ngày góc trên trái — tự tạo khi cảnh có "date" trong script.json
function dateTag(sc,t,text){const b=A(sc,'left:56px;top:48px','','box tag');$(b,'D',`font-size:40px;color:${C.cream};letter-spacing:.05em`,text);slide(b,t,-30,0,.45);return b;}
// Thẻ nhân vật: person(sc,t,{name:'ADOLF HITLER',sub:'Lên nắm quyền ở Đức · 01.1933',emblem:'cross'})
function person(sc,t,o){const b=A(sc,`left:${o.x||56}px;top:${o.y||48}px;display:flex;align-items:center;gap:18px;padding:14px 28px 14px 16px`,'','box');
 const e=$(b,'',`width:64px;height:64px;border-radius:50%;background:#f3ece0;display:flex;align-items:center;justify-content:center;flex:none`,String(o.emblem||'').startsWith('flag:')?`<div style="width:58px;height:58px;border-radius:50%;overflow:hidden;display:flex;align-items:center;justify-content:center">${flagSvg(o.emblem.slice(5),90,60)}</div>`:icon(o.emblem||'person',36,o.emblemColor||'#151515'));
 const tx=$(b,'','');$(tx,'D',`font-size:34px;color:${C.cream}`,o.name);if(o.sub)$(tx,'',`font:600 16px 'Be Vietnam Pro';color:${C.gold};margin-top:4px`,o.sub);
 slide(b,t,-40,0,.55);sfx('whoosh',t,.5);if(o.until)fadeOut(b,o.until);return b;}
// Dải băng ngang giữa màn hình: banner(sc,t,{title:'THẾ CHIẾN II BẮT ĐẦU',sub:'03 · 09 · 1939'})
function banner(sc,t,o){const y=o.y==null?380:o.y;const b=A(sc,`left:0;right:0;top:${y}px;height:${o.sub?170:130}px;background:linear-gradient(90deg,transparent,var(--band) 18%,var(--band) 82%,transparent)`);
 tl.fromTo(b,{scaleY:0,opacity:0},{scaleY:1,opacity:1,duration:.45,ease:'power3.out'},t);
 const h=A(b,`top:${o.sub?28:26}px;font-size:${o.size||76}px;color:${C.cream}`,'','ctr D glow');words2(h,o.title,t+.15);
 if(o.sub)fadeUp(A(b,`top:${28+(o.size||76)*1.08}px;font-size:28px;color:${C.red};letter-spacing:.3em`,o.sub,'ctr D'),t+.5);
 sfx('boom',t,.9);if(o.until)fadeOut(b,o.until);return b;}
// Nhãn đỏ góc trên phải: chips(sc,t,['XE TĂNG THỌC SÂU','MÁY BAY YỂM TRỢ',{text:'ĐÁNH NHANH',color:gold}],{gap:.5})
function chips(sc,t,list,o){o=o||{};const out=[];list.forEach((c,k)=>{const it=typeof c==='string'?{text:c}:c;const col=it.color||C.red;
 const e=A(sc,`right:${o.x||70}px;top:${(o.y||130)+k*52}px;background:${col};color:${col===C.gold&&THEME==='history'?'#1a1205':'#fff'}`,it.text,'pill');const tt=it.t||t+k*(o.gap==null?.4:o.gap);
 pop(e,tt,{s:.6});sfx('pop',tt,.6);out.push(e);});return out;}
// Con dấu: stamp(sc,t,'NHẬT MẤT THẾ CHỦ ĐỘNG',{x:1180,y:560,rot:-8,color:gold})
function stamp(sc,t,txt,o){o=o||{};const col=o.color||C.gold;const s=A(sc,`left:${o.x==null?760:o.x}px;top:${o.y==null?480:o.y}px;border:4px solid ${col};outline:2px solid ${col};outline-offset:5px;color:${col};padding:6px 22px;font-size:${o.size||46}px;white-space:nowrap;z-index:12;background:${THEME==='tech'?'rgba(255,255,255,.85)':'rgba(0,0,0,.25)'}`,txt,'D');
 const rot=o.rot==null?-7:o.rot;tl.fromTo(s,{scale:2.4,rotation:rot-12,opacity:0},{scale:1,rotation:rot,opacity:1,duration:.24,ease:'power4.in'},t);
 tl.fromTo(s,{x:0},{x:5,duration:.04,yoyo:true,repeat:5,ease:'none'},t+.24);sfx('stamp',t+.22,1);return s;}
// Trích dẫn: quote(sc,t,{text:'Chúng ta sẽ không bao giờ đầu hàng.',by:'WINSTON CHURCHILL · 04.06.1940',flag:'uk'})
function quote(sc,t,o){const y=o.y==null?360:o.y;const w=o.w||1100;const b=A(sc,`left:${960-w/2}px;top:${y}px;width:${w}px;padding:44px 60px 40px;${o.box===false?'':'background:var(--panel);border-radius:var(--radius);box-shadow:var(--shadow)'}`);
 const q=$(b,'a','left:28px;top:20px',icon('quote',54,C.red));pop(q,t,{s:.3});
 if(o.flag){const f=$(b,'a','right:30px;top:24px;width:48px;height:48px;border-radius:50%;overflow:hidden;display:flex;align-items:center;justify-content:center',flagSvg(o.flag,72,48));pop(f,t+.3);}
 const tx=$(b,'S',`font-size:${o.size||46}px;line-height:1.3;color:${C.cream};text-align:center;padding:0 30px`,'');type(tx,o.text,t+.25,Math.min(2.6,o.text.length*.045),4);
 if(o.by)fadeUp($(b,'K',`font-size:18px;color:${C.gold};text-align:center;margin-top:22px`,'— '+o.by),t+.4+Math.min(2.6,o.text.length*.045));
 if(o.sub)fadeUp($(b,'',`font:600 26px 'Be Vietnam Pro';color:${C.gold};text-align:center;margin-top:16px`,o.sub),o.subT||t+1.2+Math.min(2.6,o.text.length*.045));
 fadeUp(b,t,{y:20});sfx('paper',t,.6);return b;}
// Văn kiện giấy: doc(sc,t,{title:'HÒA ƯỚC VERSAILLES',date:'28 · 06 · 1919',items:[{text:'Mất 13% lãnh thổ',t:...},...]})
function doc(sc,t,o){const x=o.x==null?120:o.x,y=o.y==null?95:o.y,w=o.w||560,h=o.h||470;
 const p=A(sc,`left:${x}px;top:${y}px;width:${w}px;height:${h}px;padding:44px 52px`,'','paper');tl.fromTo(p,{y:60,rotation:o.rot0==null?-6:o.rot0,opacity:0},{y:0,rotation:o.rot==null?-1.2:o.rot,opacity:1,duration:.8,ease:'power3.out'},t);sfx('paper',t,.8);
 $(p,'S',`font-size:${o.titleSize||40}px;text-align:center;color:#2a2219;line-height:1.1`,o.title);
 if(o.date)$(p,'',`font:800 17px 'Be Vietnam Pro';letter-spacing:.2em;text-align:center;color:#8a2a20;margin-top:12px`,o.date);
 $(p,'',`height:1.5px;background:rgba(60,40,20,.45);margin:18px 0 16px`);
 (o.items||[]).forEach((it,k)=>{const r=$(p,'',`display:flex;align-items:center;gap:16px;margin:11px 0;font:600 ${o.itemSize||21}px 'Be Vietnam Pro';color:#2a2219;opacity:0`);
  $(r,'',`color:${C.red};font:900 24px 'Be Vietnam Pro'`,it.mark||'✕');const s=$(r,'','');const tt=it.t||t+.8+k*.7;tl.to(r,{opacity:1,duration:.2},tt);type(s,it.text,tt,Math.min(1,it.text.length*.035),4);});
 if(o.sign){const sg=$(p,'',`margin-top:18px;height:40px`,`<svg width="200" height="40" viewBox="0 0 200 40"><path d="M5 30q20-25 35 0t30-5 30 5 35-10 40 5" fill="none" stroke="#3a2a1a" stroke-width="2.5" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>`);tl.to(sg.querySelector('path'),{strokeDashoffset:0,duration:.9,ease:'power1.inOut'},o.sign);sfx('paper',o.sign,.5);}
 return p;}
// Hai phe đối đầu: versus(sc,t,{L:{name:'ĐỨC QUỐC XÃ',bg:'#151515',emblem:'cross'},R:{name:'LIÊN XÔ',bg:'#a3231b',emblem:'star'}})
function versus(sc,t,o){const out=[];[['L',0],['R',960]].forEach(([k,x],j)=>{const s=o[k];const p=A(sc,`left:${x}px;top:0;width:960px;height:1080px;background:${s.bg||'#151515'}`);
 tl.fromTo(p,{xPercent:j?100:-100},{xPercent:0,duration:.7,ease:'power3.out'},t+j*.15);
 const e=emblem(p,`left:${x?600:240}px;top:330px`,s.emblem||'star',s.emblemColor||(j?C.red:'#151515'),120);pop(e,t+.5+j*.2);
 const n=A(p,`left:${x?480:120}px;top:490px;width:360px;text-align:center;font-size:52px;color:${C.cream}`,s.name,'D');fadeUp(n,t+.7+j*.2);out.push(p);});
 sfx('whoosh',t,.8);sfx('boom',t+.5,.6);return out;}
// Lưới biểu tượng người: grid(sc,t,{n:60,cols:12,x:380,y:330,size:34,gap:16,color:cream,keep:4,keepT:...})
function grid(sc,t,o){const n=o.n||60,cols=o.cols||12,s=o.size||34,g=o.gap||14,x0=o.x==null?960-(cols*(s*.55+g))/2:o.x,y0=o.y||300;const els=[];
 for(let k=0;k<n;k++){const e=A(sc,`left:${x0+(k%cols)*(s*.55+g)}px;top:${y0+Math.floor(k/cols)*(s+g)}px`,icon(o.icon||'person',s,(o.colors&&o.colors[k])||o.color||C.cream));els.push(e);}
 tl.fromTo(els,{opacity:0,y:10},{opacity:1,y:0,duration:.3,stagger:{each:Math.min(.025,1.2/n),from:o.from||'start'}},t);sfx('tick',t,.4);
 if(o.keepT!=null){const drop=els.filter((_,k)=>k%Math.max(1,Math.round(n/(o.keep||1)))!==0);tl.to(drop,{opacity:.12,duration:.4,stagger:{each:Math.min(.02,1.5/n),from:'random'}},o.keepT);sfx('rumble',o.keepT,.6);}
 return els;}
// Dải chấm tỉ lệ: dots(sc,t,{n:100,hi:3,cols:10,x,y,color,hiColor})
function dots(sc,t,o){const n=o.n||100,cols=o.cols||10,s=o.size||14,g=o.gap||12,x0=o.x||1200,y0=o.y||260;const els=[];
 for(let k=0;k<n;k++){const e=A(sc,`left:${x0+(k%cols)*(s+g)}px;top:${y0+Math.floor(k/cols)*(s+g)}px;width:${s}px;height:${s}px;border-radius:50%;background:${k<(o.hi||0)?(o.hiColor||C.red):'var(--track)'}`);els.push(e);}
 tl.fromTo(els,{scale:0},{scale:1,duration:.25,stagger:.008,ease:'back.out(2)'},t);return els;}
// Biểu đồ thanh ngang: bars(sc,t,{title:'THIỆT HẠI NHÂN MẠNG',items:[{label:'LIÊN XÔ',value:27,text:'~27 TRIỆU',color:red},...],max:27})
function bars(sc,t,o){const x=o.x||560,y=o.y||200,w=o.w||640;const max=o.max||Math.max(...o.items.map(i=>i.value));
 if(o.title)fadeUp(A(sc,`top:${y-90}px;font-size:40px;color:${C.cream}`,o.title,'ctr D'),t);
 o.items.forEach((it,k)=>{const yy=y+k*(o.step||110),tt=it.t||t+.4+k*.6;
  fadeUp(A(sc,`left:${x}px;top:${yy}px;font:800 20px 'Be Vietnam Pro';letter-spacing:.08em;color:${C.cream}`,it.label),tt,{blur:0});
  A(sc,`left:${x}px;top:${yy+32}px;width:${w}px;height:22px;border-radius:12px;background:var(--track)`);
  const b=A(sc,`left:${x}px;top:${yy+32}px;width:${w*it.value/max}px;height:22px;border-radius:12px;background:${it.color||C.red};transform-origin:left;box-shadow:0 0 16px ${it.color||C.red}`);tl.fromTo(b,{scaleX:0},{scaleX:1,duration:1,ease:'power3.out'},tt);
  const lb=A(sc,`left:${x+w*it.value/max+16}px;top:${yy+25}px;font-size:34px;color:${it.color||C.red}`,it.text||String(it.value),'D');fadeUp(lb,tt+.6,{y:0});sfx('whoosh',tt,.4);});}
// Biểu đồ đường: line(sc,t,{pts:[[0,.2],[.5,.4],[.8,.9],[1,.1]],x:300,y:200,w:1000,h:500,title:'1929 · ĐẠI KHỦNG HOẢNG',labels:['1925','1929','1930'],color:red})
function line(sc,t,o){const x=o.x||330,y=o.y||170,w=o.w||1000,h=o.h||480,col=o.color||C.red;
 if(o.title)fadeUp(A(sc,`left:${x}px;top:${y-70}px;font-size:44px;color:${C.cream}`,o.title,'D'),t);
 const P=o.pts.map(([a,b])=>[a*w,h-b*h]);const d='M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');
 const s=A(sc,`left:${x}px;top:${y}px`,`<svg width="${w}" height="${h+40}" style="overflow:visible"><line x1="0" y1="${h}" x2="${w}" y2="${h}" stroke="var(--line)" stroke-width="2"/><path d="${d}" fill="none" stroke="${col}" stroke-width="5" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" style="filter:drop-shadow(0 0 8px ${col})"/></svg>`);
 tl.to(s.querySelector('path'),{strokeDashoffset:0,duration:o.dur||2.4,ease:'power1.inOut'},t+.3);
 (o.labels||[]).forEach((lb,k,all)=>A(sc,`left:${x+w*k/Math.max(1,all.length-1)-40}px;top:${y+h+14}px;width:80px;text-align:center;font:600 16px 'Be Vietnam Pro';color:${C.dim}`,lb));
 if(o.note)fadeUp(A(sc,`left:${x}px;top:${y+h+44}px;font:600 15px 'Be Vietnam Pro';color:${C.dim};letter-spacing:.1em`,o.note),t+.5);
 sfx('riser',t+.3,.4);return s;}
// Trục thời gian mốc lớn: road(sc,t,{items:[{top:'MẦM MỐNG',year:'1919'},{year:'1939',label:'CHỚP NHOÁNG'}],y:600})
function road(sc,t,o){const x=o.x||160,w=o.w||1600,y=o.y||620,n=o.items.length;
 const l=A(sc,`left:${x}px;top:${y}px;width:${w}px;height:2px;background:var(--line);transform-origin:left`);tl.fromTo(l,{scaleX:0},{scaleX:1,duration:1.4,ease:'power2.inOut'},t);
 o.items.forEach((it,k)=>{const xx=x+w*(k+.5)/n,tt=it.t||t+.4+k*.45;const d=A(sc,`left:${xx-9}px;top:${y-8}px;width:18px;height:18px;border-radius:50%;background:${C.red};box-shadow:0 0 14px ${C.red}`);pop(d,tt);sfx('ping',tt,.45);
  const up=k%2===0;const b=A(sc,`left:${xx-160}px;top:${up?y-110:y+28}px;width:320px;text-align:center`);
  if(it.top)$(b,'K',`font-size:15px;color:${C.cream}`,it.top);$(b,'D',`font-size:36px;color:${C.gold}`,it.year||'');if(it.label)$(b,'K',`font-size:15px;color:${C.cream};margin-top:4px`,it.label);fadeUp(b,tt+.1,{y:up?12:-12});});}
// Hai từ chuyển hoá: shift(sc,t,'TUYỆT VỌNG','CỰC ĐOAN',{t2})
function shift(sc,t,a,b,o){o=o||{};const y=o.y||470;const L=A(sc,`left:0;width:900px;top:${y}px;text-align:right;font-size:${o.size||84}px;color:${C.dim}`,a,'D');fadeUp(L,t);
 const ar=A(sc,`left:922px;top:${y+(o.size||84)*.32}px;width:76px;height:6px;background:${C.red};transform-origin:left`);tl.fromTo(ar,{scaleX:0},{scaleX:1,duration:.4},o.t2||t+.8);
 const R=A(sc,`left:1020px;top:${y}px;font-size:${o.size||84}px;color:${C.red}`,b,'D rglow');fadeUp(R,(o.t2||t+.8)+.2);sfx('hit',(o.t2||t+.8)+.2,.8);return[L,R];}
// Nến tưởng niệm: candles(sc,t,[x...],y)
function candles(sc,t,xs,y){xs.forEach((x,k)=>{const c=A(sc,`left:${x}px;top:${y||860}px;width:26px;height:80px`,icon('candle',80,'','width:26px;height:80px'));fadeUp(c,t+k*.15,{y:0});
 const f=c.querySelector('.flame');if(f){f.style.transformOrigin='8px 14px';tl.fromTo(f,{scaleY:1,scaleX:1},{scaleY:1.25,scaleX:.85,duration:.13+rnd()*.08,yoyo:true,repeat:Math.ceil(30/.15),ease:'sine.inOut'},t);}
 const g=A(sc,`left:${x-50}px;top:${(y||860)-60}px;width:126px;height:126px;border-radius:50%;background:radial-gradient(circle,rgba(255,180,80,.35),transparent 65%)`);fadeUp(g,t+k*.15,{y:0});});}
// ---------- ẢNH THẬT (tải bằng lệnh img → images/<tên>.jpg; nguồn ảnh tự hiện ở góc) ----------
const credit=n=>{const k=String(n).replace(/^images\//,'').replace(/\.jpg$/,'');return (META.credits||{})[k]||'';};
const isrc=n=>/[\/.]/.test(n)?n:'images/'+n+'.jpg';
// Ảnh khung: photo(sc,t,'ten',{x,y,w,h,caption,rot,kb:'in'|'out'|'left'|'right',pos:'50% 30%',until,filter})
function photo(sc,t,name,o){o=o||{};const w=o.w||900,h=o.h||560,x=o.x==null?960-w/2:o.x,y=o.y==null?110:o.y;
 const f=A(sc,`left:${x}px;top:${y}px;width:${w}px;height:${h}px`,`<img src="${isrc(name)}" style="object-position:${o.pos||'50% 40%'};filter:${o.filter||TH.photoFilter}">`+(TH.grainPhoto&&o.grain!==false?'<div class="pgrain"></div>':''),'photo'+(o.frame===false?'':' frame'));
 const img=f.firstChild,dur=o.kb===false?0:(o.dur||Math.max(4,END(sceneAt(t+.01))-t+.5));kenBurns(img,t,dur,o.kb);
 tl.fromTo(f,{opacity:0,y:30,rotation:(o.rot||0)-2,scale:.96},{opacity:1,y:0,rotation:o.rot||0,scale:1,duration:.8,ease:TH.ease},t);sfx('swoosh',t,.4);
 const cr=credit(name);if(cr&&o.credit!==false)A(f,'right:10px;bottom:8px',cr,'credit');
 if(o.caption)fadeUp(A(sc,`left:${x}px;top:${y+h+18}px;width:${w}px;text-align:center`,o.caption,'pcap'),t+.4);
 if(o.until)fadeOut(f,o.until);return f;}
// Ảnh tràn màn hình (cảnh không bản đồ), chữ có thể đặt đè lên: photoFull(sc,t,'ten',{dark:.45,kb,pos,caption,side:'bottom'|'left'})
function photoFull(sc,t,name,o){o=o||{};const f=A(sc,'inset:0;z-index:0',`<img src="${isrc(name)}" style="object-position:${o.pos||'50% 40%'};filter:${o.filter||TH.photoFilter}">`+(TH.grainPhoto&&o.grain!==false?'<div class="pgrain"></div>':''),'photo');
 f.style.boxShadow='none';const sh=A(f,`inset:0;background:${o.side==='left'?'linear-gradient(90deg,rgba(0,0,0,'+(o.dark==null?.75:o.dark)+') 0,rgba(0,0,0,.15) 65%)':'linear-gradient(180deg,rgba(0,0,0,.15) 0,rgba(0,0,0,'+(o.dark==null?.45:o.dark)+') 70%,rgba(0,0,0,.75) 100%)'}`);
 kenBurns(f.firstChild,t,o.dur||Math.max(4,END(sceneAt(t+.01))-t+.5),o.kb||'in');tl.fromTo(f,{opacity:0},{opacity:1,duration:.7},t);
 const cr=credit(name);if(cr&&o.credit!==false)A(sc,'right:90px;top:30px;z-index:2',cr,'credit');
 if(o.caption)fadeUp(A(sc,`left:80px;top:${o.capY||820}px;z-index:2;color:#fff`,o.caption,'pcap'),t+.5);return f;}
// Thẻ ảnh trên bản đồ (không che vùng đang nói): photoCard(sc,t,'ten',{side:'right'|'left',w:560,h:380,caption,until})
function photoCard(sc,t,name,o){o=o||{};const w=o.w||560,h=o.h||380,side=o.side||'right';
 return photo(sc,t,name,Object.assign({x:side==='right'?1920-w-70:70,y:o.y==null?(side==='right'?300:160):o.y,w,h,rot:side==='right'?1.2:-1.2},o));}
function kenBurns(img,t,d,mode){if(!d)return;const m={in:[[1.04,0,0],[1.16,0,-1.5]],out:[[1.18,0,-1],[1.04,0,0]],left:[[1.14,2.5,0],[1.14,-2.5,0]],right:[[1.14,-2.5,0],[1.14,2.5,0]]}[mode||'in']||[[1.04,0,0],[1.14,0,-1]];
 tl.fromTo(img,{scale:m[0][0],xPercent:m[0][1],yPercent:m[0][2]},{scale:m[1][0],xPercent:m[1][1],yPercent:m[1][2],duration:d,ease:'none'},t);}
// Đồng hồ kim chạy: clockIcon(sc,t,{x,y,size,label})
function clockIcon(sc,t,o){const s=o.size||170;const c=A(sc,`left:${o.x}px;top:${o.y}px;width:${s}px;height:${s}px`,icon('clock',s,C.cream));
 const h=A(c,`left:${s/2-3}px;top:${s*.2}px;width:6px;height:${s*.3}px;background:${C.red};transform-origin:50% 100%`);tl.fromTo(h,{rotation:0},{rotation:360*(o.turns||1),duration:o.dur||4,ease:'none'},t);
 pop(c,t);for(let k=0;k<(o.dur||4);k+=1)sfx('clock',t+k,.6);if(o.label)fadeUp(A(sc,`left:${o.x-100}px;top:${o.y+s+18}px;width:${s+200}px;text-align:center;font-size:28px;color:${C.gold}`,o.label,'K'),t+.3);return c;}
// Biểu tượng to giữa màn hình kèm nhãn: hero(sc,t,'radio',{label:'15.08.1945',sub:'NHẬT HOÀNG TUYÊN BỐ ĐẦU HÀNG',color})
function hero(sc,t,name,o){o=o||{};const s=o.size||200,y=o.y==null?250:o.y;const e=A(sc,`left:${960-s/2}px;top:${y}px`,icon(name,s,o.color||C.gold,'filter:drop-shadow(0 0 20px rgba(230,180,80,.35))'));pop(e,t,{s:.6});
 if(o.label)fadeUp(A(sc,`top:${y+s+30}px;font-size:${o.labelSize||44}px;color:${o.labelColor||C.gold}`,o.label,'ctr D'),t+.3);
 if(o.sub)fadeUp(A(sc,`top:${y+s+(o.label?90:30)}px;font-size:${o.subSize||30}px;color:${C.cream}`,o.sub,'ctr K'),t+.5);sfx(o.sfx||'hit',t,.7);return e;}

// ================= BẢN ĐỒ =================
// Toạ độ: [kinh độ, vĩ độ]. Camera: M.cam(t,lon,lat,zoom,dur) — zoom 1 = cả thế giới, 4–6 = châu Âu, 10–20 = một vùng.
const M=(()=>{const W=1920;const svg=document.getElementById('mapsvg');if(!svg)return null;
 const P=(lon,lat)=>[(lon+180)/360*W,W/2-W/(2*Math.PI)*Math.log(Math.tan(Math.PI/4+clamp(lat,-84,84)*Math.PI/360))];
 const camG=document.getElementById('mapcam'),hl=document.getElementById('mhl');
 const MC=Object.assign({land:'#d9cba9',neutral:'#d9cba9',axis:'#2f2c2a',occupied:'#57524c',allies:'#3e6cb4',allies2:'#86a9dc',ussr:'#c03a2d',ussr2:'#d98a7d',japan:'#7b6845',olive:'#73653f',gold:'#d9a843',red:'#c03a2d',blue:'#3e6cb4',lightblue:'#86a9dc',black:'#2f2c2a',gray:'#6b6560',white:'#ece6da',green:'#557f4c',orange:'#d07a32',purple:'#6d4f8f',pink:'#d98a7d',brown:'#7b6845',cyan:'#3fb6c9'},TH.map,(META.map||{}).colors||{});
 const col=c=>MC[c]||c;const hex=c=>{c=col(c);const m=/^#?([0-9a-f]{6})$/i.exec(c);return m?[0,2,4].map(k=>parseInt(m[1].substr(k,2),16)):[217,203,169];};
 const mix=(a,b,k)=>'rgb('+a.map((v,j)=>Math.round(v+(b[j]-v)*k)).join(',')+')';
 const IDX=window.GEO||{};const res=names=>{const out=[];(Array.isArray(names)?names:[names]).forEach(n=>{const k=String(n).toLowerCase().trim();const ids=IDX[k]||(/^\d{3}$/.test(k)?[k]:null);if(!ids)window.__miss.push({map:'không có tên nước',name:n});else out.push(...ids);});return[...new Set(out)];};
 const paths={};document.querySelectorAll('#countries path').forEach(p=>{paths[p.id.slice(1)]=p;});
 // màu ban đầu
 const fills={};const init=(META.map||{}).initialIds||{};Object.keys(paths).forEach(id=>{fills[id]=[{t:-1,d:0,c:hex(init[id]||'land')}];});
 const fillKeys=[];
 function fill(t,names,c,d){d=d==null?1:d;res(names).forEach(id=>{if(fills[id]){fills[id].push({t,d,c:hex(c)});fillKeys.push(id);}});}
 function colorAt(id,t){const L=fills[id];let cur=L[0].c;for(let k=1;k<L.length;k++){const f=L[k];if(t<f.t)break;const p=f.d?clamp((t-f.t)/f.d,0,1):1;cur=p>=1?f.c:mix(cur,f.c,ease.io(p)).match(/\d+/g).map(Number);}return cur;}
 // camera
 const st=(META.map||{}).start||[15,30,1];const cams=[];let base={x:P(st[0],st[1])[0],y:P(st[0],st[1])[1],z:st[2]};
 function cam(t,lon,lat,z,d,o){o=o||{};const [x,y]=P(lon,lat);cams.push({t,d:d==null?2.4:d,to:{x,y,z},arc:o.arc});cams.sort((a,b)=>a.t-b.t);}
 function camAt(t){let s={...base};for(const k of cams){if(t<=k.t)break;const p=k.d?clamp((t-k.t)/k.d,0,1):1;const e=ease.io(p);
   const dist=Math.hypot(k.to.x-s.x,k.to.y-s.y)*Math.min(s.z,k.to.z);const arc=k.arc==null?clamp(dist/2600,0,.45):k.arc;
   const z=Math.exp(lerp(Math.log(s.z),Math.log(k.to.z),e))*(1-arc*Math.sin(Math.PI*e));
   s={x:lerp(s.x,k.to.x,e),y:lerp(s.y,k.to.y,e),z:p>=1?k.to.z:z};}return s;}
 let C0=camAt(0);const S=(lon,lat)=>{const [x,y]=P(lon,lat);return[960+(x-C0.x)*C0.z,540+(y-C0.y)*C0.z];};
 // vật gắn vào bản đồ (vị trí cập nhật mỗi khung hình)
 const anchors=[],arrows=[],movers=[],rings=[];
 const ov=sc=>sc.__ov||(sc.__ov=(()=>{const d=A(sc,'inset:0;z-index:3','<svg width="1920" height="1080" style="position:absolute;left:0;top:0;overflow:visible"></svg>');return d.firstChild;})());
 const NS='http://www.w3.org/2000/svg';const mk=(p,tag,attr)=>{const e=document.createElementNS(NS,tag);for(const k in attr)e.setAttribute(k,attr[k]);p.appendChild(e);return e;};
 function anchor(sc,lon,lat,html,css,ax,ay,win){const w=A(sc,'left:0;top:0;width:0;height:0;z-index:4');const inner=A(w,css||'',html);anchors.push({w,inner,lon,lat,ax:ax||0,ay:ay||0,win});return inner;}
 const win=(t,until)=>[t-1,(until||TOTAL)+1];
 // nhãn hộp: M.label(sc,t,lon,lat,'LIÊN XÔ TẤN CÔNG','17.09.1939',{side:'right'|'left'|'top'})
 function label(sc,t,lon,lat,text,sub,o){o=o||{};const side=o.side||'right';
  const dot=anchor(sc,lon,lat,'',`left:-6px;top:-6px;width:12px;height:12px;border-radius:50%;border:2px solid ${o.color||C.red};background:rgba(0,0,0,.4)`,0,0,win(t,o.until));pop(dot,t);
  const html=`<div class="D" style="font-size:${o.size||30}px;color:var(--paneltxt);white-space:nowrap">${text}</div>`+(sub?`<div style="font:700 14px 'Be Vietnam Pro';color:${o.color||C.red};margin-top:3px;white-space:nowrap">${sub}</div>`:'');
  const pos=side==='left'?`right:22px;top:-26px`:side==='top'?`left:-80px;bottom:22px`:`left:22px;top:-26px`;
  const b=anchor(sc,lon,lat,html,`${pos};padding:9px 16px;background:var(--panel);border-radius:calc(var(--radius) * .6);box-shadow:var(--shadow)`,0,0,win(t,o.until));
  slide(b,t+.1,side==='left'?20:-20,0,.4);sfx('tick',t+.1,.6);if(o.until){fadeOut(b,o.until);fadeOut(dot,o.until);}return b;}
 // chữ tên vùng: M.text(sc,t,lon,lat,'ĐỨC',{size:26,color})
 function text(sc,t,lon,lat,txt,o){o=o||{};const e=anchor(sc,lon,lat,txt,`transform:translate(-50%,-50%);white-space:nowrap;font:800 ${o.size||24}px 'Be Vietnam Pro';letter-spacing:.14em;color:${o.color||'var(--maptxt)'};text-shadow:var(--mapshadow)`,0,0,win(t,o.until));
  const inn=e;tl.fromTo(inn,{opacity:0},{opacity:1,duration:.6},t);if(o.until)fadeOut(inn,o.until);return e;}
 // chấm thành phố: M.city(sc,t,lon,lat,'Hà Nội')
 function city(sc,t,lon,lat,name,o){o=o||{};const d=anchor(sc,lon,lat,'',`left:-5px;top:-5px;width:10px;height:10px;border-radius:50%;background:${o.color||'var(--maptxt)'};box-shadow:0 0 8px ${o.color||'var(--maptxt)'}`,0,0,win(t,o.until));pop(d,t);
  if(name){const l=anchor(sc,lon,lat,name,`left:${o.left?'auto':'12px'};${o.left?'right:12px;':''}top:-11px;white-space:nowrap;font:700 16px 'Be Vietnam Pro';color:var(--maptxt);text-shadow:var(--mapshadow)`,0,0,win(t,o.until));fadeUp(l,t+.1,{y:0,blur:0});}return d;}
 // vòng xung nhịp tại điểm nóng: M.pulse(sc,t,lon,lat,{color,until,r})
 function pulse(sc,t,lon,lat,o){o=o||{};const r=o.r||36,c=o.color||C.red;const g=anchor(sc,lon,lat,'',`left:-${r}px;top:-${r}px;width:${2*r}px;height:${2*r}px`,0,0,win(t,o.until));
  const core=A(g,`left:${r-7}px;top:${r-7}px;width:14px;height:14px;border-radius:50%;background:${c};box-shadow:0 0 14px ${c}`);pop(core,t);
  const until=o.until||END(sceneAt(t+.01));const rep=Math.max(0,Math.floor((until-t)/1.3)-1);
  [0,.45].forEach(dl=>{const ring=A(g,`inset:0;border-radius:50%;border:3px solid ${c}`);tl.fromTo(ring,{scale:.2,opacity:.9},{scale:1.6,opacity:0,duration:1.3,repeat:rep,ease:'power2.out'},t+dl);});
  sfx('ping',t,.6);return g;}
 // vụ nổ / giao tranh: M.blast(sc,t,lon,lat,{size,big:true cho bom lớn})
 function blast(sc,t,lon,lat,o){o=o||{};const s=o.size||(o.big?420:120);const g=anchor(sc,lon,lat,'',`left:-${s/2}px;top:-${s/2}px;width:${s}px;height:${s}px`,0,0,win(t,o.until));
  const f=A(g,`inset:0;border-radius:50%;background:radial-gradient(circle,#fff6d8 0,#ffc25a 22%,rgba(255,110,40,.55) 45%,transparent 70%)`);
  tl.fromTo(f,{scale:.1,opacity:1},{scale:1,opacity:o.big?.85:.0,duration:o.big?1.4:.9,ease:'power2.out'},t);if(o.big)tl.to(f,{opacity:.35,duration:2},t+1.4);
  for(let k=0;k<(o.big?3:1);k++){const r=A(g,`inset:0;border-radius:50%;border:2px solid rgba(255,230,200,.8)`);tl.fromTo(r,{scale:.2,opacity:1},{scale:o.big?2.6:1.3,opacity:0,duration:1.6,ease:'power2.out'},t+k*.35);}
  sfx(o.big?'nuke':'blast',t,o.big?1:.7);return g;}
 // mũi tên tiến quân: M.arrow(sc,t,[[lon,lat],[lon,lat],...],{dur:1.2,color:red,w:9,until,dash:false,head:true,curve:.0})
 function arrow(sc,t,pts,o){o=o||{};const s=ov(sc);const c=col(o.color||'#d8372b');const w=o.w||9;
  const g=mk(s,'g',{opacity:0});const out=mk(g,'path',{fill:'none',stroke:o.outline||'rgba(15,10,10,.85)','stroke-width':w+6,'stroke-linecap':'round','stroke-linejoin':'round'});
  const p=mk(g,'path',{fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':o.dash?'butt':'round','stroke-linejoin':'round'});
  const head=o.head===false?null:mk(g,'path',{d:`M0 0 L${-w*2.6} ${-w*1.9} L${-w*2.6} ${w*1.9}z`,fill:c,stroke:o.outline||'rgba(15,10,10,.85)','stroke-width':3,'stroke-linejoin':'round'});
  if(o.dash)out.setAttribute('stroke','none');
  tl.fromTo(g,{opacity:0},{opacity:1,duration:.15},t);if(o.until)tl.to(g,{opacity:0,duration:.4},o.until);
  arrows.push({g,p,out,head,pts,t,d:o.dur||1.2,curve:o.curve||0,dash:o.dash,w,win:win(t,o.until)});sfx(o.sfx||'whoosh',t,.55);return g;}
 // đường kẻ (phòng tuyến, mặt trận, tuyến hàng hải): M.line(sc,t,pts,{color:gold,w:4,dash:true,dur})
 function line(sc,t,pts,o){o=Object.assign({head:false,w:4,color:C.gold,sfx:'tick'},o||{});return arrow(sc,t,pts,o);}
 // đội hình di chuyển (máy bay/tàu/xe tăng): M.move(sc,t0,t1,pts,{icon:'plane',n:5,size:34,color,spread:30})
 function move(sc,t0,t1,pts,o){o=o||{};const n=o.n||1,sp=o.spread||28;for(let k=0;k<n;k++){const off=[(k%3-1)*sp*1.1-(Math.floor(k/3))*sp*.6,(Math.floor(k/3)*sp)+(k%3===1?-sp*.5:0)];
  const w=A(sc,'left:0;top:0;width:0;height:0;z-index:4');const e=A(w,`left:-${(o.size||34)/2}px;top:-${(o.size||34)/2}px`,icon(o.icon||'plane',o.size||34,o.color||(THEME==='tech'?'#1e293b':'#f2ece0'),'filter:drop-shadow(0 2px 4px rgba(0,0,0,.7))'));
  tl.fromTo(e,{opacity:0},{opacity:1,duration:.3},t0);if(o.until)tl.to(e,{opacity:0,duration:.4},o.until);movers.push({w,e,pts,t0:t0+k*(o.stagger||0),t1:t1+k*(o.stagger||0),off,flip:o.flip,win:win(t0,o.until)});}
  sfx(o.sfx||(o.icon==='ship'?'rumble':'plane'),t0,.6);}
 // vòng vây co lại quanh một vùng: M.ring(sc,t,lon,lat,{r0:900,r1:420,color,dur,until}) — bán kính tính theo px màn hình
 function ring(sc,t,lon,lat,o){o=o||{};const s=ov(sc);const c=mk(s,'circle',{fill:'none',stroke:col(o.color||'#d8372b'),'stroke-width':o.w||3,'stroke-dasharray':o.dash===false?'none':'14 10',opacity:0});
  tl.fromTo(c,{opacity:0},{opacity:.9,duration:.4},t);if(o.until)tl.to(c,{opacity:0,duration:.4},o.until);rings.push({c,lon,lat,t,d:o.dur||3,r0:o.r0||800,r1:o.r1||400,win:win(t,o.until)});sfx('rumble',t,.5);return c;}
 // tô sáng viền một/nhiều nước: M.glow(t,names,{color:gold,until,fill:.25,hatch:false})
 function glow(t,names,o){o=o||{};const g=mk(hl,'g',{opacity:0});res(names).forEach(id=>{const src=paths[id];if(!src)return;mk(g,'path',{d:src.getAttribute('d'),fill:o.hatch?'url(#hatch)':col(o.color||'gold'),'fill-opacity':o.hatch?1:(o.fill==null?.18:o.fill),stroke:o.hatch?'none':col(o.color||'gold'),'stroke-width':o.w||2.2,style:'vector-effect:non-scaling-stroke'});});
  tl.fromTo(g,{opacity:0},{opacity:1,duration:.6},t);const u=o.until||END(sceneAt(t+.01));tl.to(g,{opacity:0,duration:.5},u);return g;}
 const hatch=(t,names,o)=>glow(t,names,Object.assign({hatch:true},o||{}));
 // ---- vẽ mỗi khung hình ----
 const curve=(q,k)=>{if(q.length<3||!k){return'M'+q.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L');}
  let d='M'+q[0][0].toFixed(1)+' '+q[0][1].toFixed(1);for(let i=0;i<q.length-1;i++){const p0=q[i-1]||q[i],p1=q[i],p2=q[i+1],p3=q[i+2]||p2;
   d+=` C${(p1[0]+(p2[0]-p0[0])*k).toFixed(1)} ${(p1[1]+(p2[1]-p0[1])*k).toFixed(1)} ${(p2[0]-(p3[0]-p1[0])*k).toFixed(1)} ${(p2[1]-(p3[1]-p1[1])*k).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;}return d;};
 const along=(q,f)=>{const L=[0];for(let i=1;i<q.length;i++)L.push(L[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]));const tot=L.at(-1)||1,d=f*tot;let i=1;while(i<q.length-1&&L[i]<d)i++;
  const k=(d-L[i-1])/((L[i]-L[i-1])||1);return[lerp(q[i-1][0],q[i][0],k),lerp(q[i-1][1],q[i][1],k),Math.atan2(q[i][1]-q[i-1][1],q[i][0]-q[i-1][0])];};
 const lastFill={};
 function render(t){C0=camAt(t);camG.setAttribute('transform',`translate(960 540) scale(${C0.z.toFixed(5)}) translate(${(-C0.x).toFixed(3)} ${(-C0.y).toFixed(3)})`);
  for(const id in fills){if(fills[id].length<2&&lastFill[id])continue;const c=colorAt(id,t);const s='rgb('+c.join(',')+')';if(lastFill[id]!==s){paths[id].setAttribute('fill',s);lastFill[id]=s;}}
  const inW=w=>!w||(t>=w[0]&&t<=w[1]);
  for(const a of anchors){if(!inW(a.win))continue;const [x,y]=S(a.lon,a.lat);a.w.style.left=x.toFixed(1)+'px';a.w.style.top=y.toFixed(1)+'px';}
  for(const a of arrows){if(!inW(a.win))continue;const q=a.pts.map(p=>S(p[0],p[1]));const d=curve(q,a.curve);a.p.setAttribute('d',d);a.out.setAttribute('d',d);
   const L=a.p.getTotalLength();const f=ease.o(clamp((t-a.t)/a.d,0,1));const cut=a.head?Math.max(0,f*L-a.w*1.2):f*L;
   if(a.dash)a.p.setAttribute('stroke-dasharray',dashMask(a.w,f*L,L));
   else{a.p.setAttribute('stroke-dasharray',`${cut} ${L+50}`);a.out.setAttribute('stroke-dasharray',`${cut} ${L+50}`);}
   if(a.head){const P1=a.p.getPointAtLength(f*L),P0=a.p.getPointAtLength(Math.max(0,f*L-4));const ang=Math.atan2(P1.y-P0.y,P1.x-P0.x)*180/Math.PI;a.head.setAttribute('transform',`translate(${P1.x.toFixed(1)} ${P1.y.toFixed(1)}) rotate(${ang.toFixed(1)})`);a.head.setAttribute('opacity',f>.03?1:0);}}
  for(const m of movers){if(!inW(m.win))continue;const q=m.pts.map(p=>S(p[0],p[1]));const f=clamp((t-m.t0)/((m.t1-m.t0)||1),0,1);const [x,y,a]=along(q,ease.io(f));
   m.w.style.left=(x+m.off[0]).toFixed(1)+'px';m.w.style.top=(y+m.off[1]).toFixed(1)+'px';const deg=a*180/Math.PI;m.e.style.transform=Math.abs(deg)>90&&m.flip!==false?`rotate(${deg+180}deg) scaleX(-1)`:`rotate(${deg}deg)`;}
  for(const r of rings){if(!inW(r.win))continue;const [x,y]=S(r.lon,r.lat);const f=ease.io(clamp((t-r.t)/r.d,0,1));r.c.setAttribute('cx',x.toFixed(1));r.c.setAttribute('cy',y.toFixed(1));r.c.setAttribute('r',lerp(r.r0,r.r1,f).toFixed(1));}
 }
 // nét đứt chỉ hiện tới độ dài đã vẽ: tạo chuỗi dasharray "a b a b ... 0 L"
 function dashMask(w,len,L){const on=w*1.6,off=w*1.2;const parts=[];let s=0;while(s+on<len){parts.push(on,off);s+=on+off;}parts.push(Math.max(0,len-s),L+50);return parts.map(v=>v.toFixed(1)).join(' ');}
 return {P,S,cam,fill,glow,hatch,label,text,city,pulse,blast,arrow,line,move,ring,render,res,col,camAt};
})();

// ---------- nền + HUD bản đồ ----------
const tones=['dark','red','navy','sepia','black'];
const toneEls={};tones.forEach(n=>toneEls[n]=document.getElementById('tone-'+n));
const sceneMeta=i=>SC[i]||{};
const crossW=(t,fn,d)=>{const i=sceneAt(t),p=PLAN[i];const cur=fn(i),prev=i>0?fn(i-1):cur;const k=clamp((t-p.start)/(d||.5),0,1);return lerp(prev,cur,ease.io(k));};
// thanh năm (trên phải) + chú thích
const TLc=(META.map||{}).timeline;const yearsEl=document.getElementById('years'),legendEl=document.getElementById('legend');
let yDot,yFill,yFrom=0,yTo=1;
if(TLc&&yearsEl){yFrom=TLc.from;yTo=TLc.to;const n=yTo-yFrom;$(yearsEl,'ln','');yFill=$(yearsEl,'pf','width:640px;transform:scaleX(0)');
 const step=TLc.step||1;for(let y=yFrom;y<=yTo;y++){const x=640*(y-yFrom)/n;if((y-yFrom)%step===0)$(yearsEl,'yl','left:'+x+'px',String(y));$(yearsEl,'tk','left:'+(x-1)+'px;'+((y-yFrom)%step?'height:6px;top:32px':''));}yDot=$(yearsEl,'dot','left:0');}
const yearOf=i=>{for(let k=i;k>=0;k--)if(sceneMeta(k).year!=null)return+sceneMeta(k).year;return yFrom;};
if(legendEl&&(META.map||{}).legend)(META.map.legend).forEach(l=>$(legendEl,'',null,`<b style="background:${M?M.col(l.color):l.color}"></b>${l.label}`));
// bụi bay trong nền
(function(){const d=document.getElementById('dust');if(!d)return;for(let k=0;k<TH.dust;k++){const s=(THEME==='science'?1:1.5)+rnd()*(THEME==='tech'?4:3.5);const e=$(d,'',`left:${rnd()*1920}px;top:${rnd()*1080}px;width:${s}px;height:${s}px;opacity:${.12+rnd()*.35};filter:blur(${rnd()>.6?1.5:0}px)`);
 tl.fromTo(e,{x:0,y:0},{x:(rnd()-.5)*240,y:-120-rnd()*300,duration:TOTAL,ease:'none'},0);}
 const scan=document.getElementById('scan');if(scan&&THEME==='tech'){const n=Math.ceil(TOTAL/7);for(let k=0;k<n;k++)tl.fromTo(scan,{y:0},{y:1400,duration:7,ease:'none'},k*7);}
 tl.fromTo('#smoke',{x:0,y:0,scale:1},{x:-160,y:-60,scale:1.15,duration:TOTAL,ease:'none'},0);})();
const ylabels=yearsEl?[...yearsEl.querySelectorAll('.yl')]:[];
function frame(t){
 tones.forEach(n=>{if(toneEls[n])toneEls[n].style.opacity=crossW(t,i=>(sceneMeta(i).tone||'dark')===n?1:0,.6).toFixed(3);});
 const mv=crossW(t,i=>sceneMeta(i).map?1:0,.6);const mapEl=document.getElementById('map');if(mapEl)mapEl.style.opacity=mv.toFixed(3);
 if(M&&mv>0)M.render(t);
 if(yearsEl){yearsEl.style.opacity=(TLc?crossW(t,i=>sceneMeta(i).map&&sceneMeta(i).timeline!==false?1:0,.5):0).toFixed(3);
  const i=sceneAt(t),y=lerp(yearOf(Math.max(0,i-1)),yearOf(i),ease.io(clamp((t-PLAN[i].start)/.9,0,1)));const f=clamp((y-yFrom)/((yTo-yFrom)||1),0,1);
  if(yDot){yDot.style.left=(640*f).toFixed(1)+'px';yFill.style.transform='scaleX('+f.toFixed(4)+')';ylabels.forEach((l,k)=>l.classList.toggle('on',yFrom+k*(TLc.step||1)<=y+.01));}}
 if(legendEl)legendEl.style.opacity=crossW(t,i=>sceneMeta(i).map&&sceneMeta(i).legend?1:0,.5).toFixed(3);
}
const clock={t:0};tl.to(clock,{t:TOTAL,duration:TOTAL,ease:'none',onUpdate(){frame(clock.t);}},0);
// phụ đề hiện/ẩn
document.querySelectorAll('.caption').forEach(c=>{const s=+c.dataset.start,e=s+ +c.dataset.duration;tl.fromTo(c,{opacity:0},{opacity:1,duration:.12},s);tl.set(c,{opacity:0},e);});

// ---------- cảnh kết chuẩn ----------
// B_['outro']=(sc,t0,d,i)=>outro(sc,t0,d,{question:'Bình luận: bạn muốn xem trận đánh nào tiếp theo?'})
function outro(sc,t0,d,o){o=o||{};const h=A(sc,`top:330px;font-size:96px;color:${C.cream}`,'','ctr D glow');words2(h,o.title||'CẢM ƠN BẠN ĐÃ XEM!',t0+.2);sfx('boom',t0+.2,.7);
 const row=A(sc,'left:0;right:0;top:500px;display:flex;justify-content:center;gap:28px');const btn=[];
 [['like','THÍCH'],['share','CHIA SẺ'],['play','ĐĂNG KÝ']].forEach(([ic,lb],k)=>{const b=$(row,'',`display:flex;align-items:center;gap:14px;padding:14px 30px;border-radius:40px;background:var(--track);border:2px solid var(--line);font:800 24px 'Be Vietnam Pro';letter-spacing:.06em;color:${C.cream}`,icon(ic,30,C.cream)+'<span class="l1">'+lb+'</span>'+(k===2?'<span class="l2" style="display:none">ĐÃ ĐĂNG KÝ</span>':''));btn.push(b);pop(b,t0+.8+k*.2,{s:.7});});
 const press=(b,t,bg)=>{tl.to(b,{scale:.9,duration:.08,yoyo:true,repeat:1},t);tl.set(b,{backgroundColor:bg,borderColor:bg},t+.08);sfx('click',t,.8);};
 press(btn[0],t0+2,'#3a6fd0');press(btn[1],t0+2.6,'#3a6fd0');press(btn[2],t0+3.2,C.red);tl.set(btn[2].querySelector('.l1'),{display:'none'},t0+3.28);tl.set(btn[2].querySelector('.l2'),{display:'inline'},t0+3.28);sfx('chime',t0+3.3,.6);
 if(o.channel)fadeUp(A(sc,`top:620px;font-size:30px;color:${C.cream};letter-spacing:.2em`,o.channel,'ctr K'),t0+1.2);
 if(o.question)fadeUp(A(sc,`top:${o.channel?680:640}px;font:600 26px 'Be Vietnam Pro';color:${C.gold}`,o.question,'ctr'),t0+3.8);
 tl.to(sc,{opacity:.35,duration:1.4},t0+d-1.6);}
// ---------- cảnh ----------
const B_={};
