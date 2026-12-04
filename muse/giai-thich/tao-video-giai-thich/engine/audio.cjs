// Nhạc nền điện ảnh u tối + SFX tự tạo bằng code (không cần giấy phép), khớp mốc chuyển động (dist/sfx.json), trộn với giọng đọc.
// Dùng: node engine/audio.cjs <thư mục video>
// Mỗi cảnh trong script.json có thể đặt "mood": silent | calm | somber | tense | epic | hope (mặc định tense).
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const root=path.resolve(process.argv[2]||'.'),dir=path.join(root,'dist'),SR=44100;
const PL=JSON.parse(fs.readFileSync(path.join(root,'assets/scene-plan.json'),'utf8'));
const sfxEv=JSON.parse(fs.readFileSync(path.join(dir,'sfx.json'),'utf8'));
const SCRIPT=JSON.parse(fs.readFileSync(path.join(root,'script.json'),'utf8'));
const DUR=+(PL[PL.length-1].start+PL[PL.length-1].duration).toFixed(2),N=Math.ceil(DUR*SR);
let seed=1234;const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const TAU=Math.PI*2,hz=m=>440*Math.pow(2,(m-69)/12);
function wav(file,L,R){const n=L.length,b=Buffer.alloc(44+n*4);b.write('RIFF',0);b.writeUInt32LE(36+n*4,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(2,22);b.writeUInt32LE(SR,24);b.writeUInt32LE(SR*4,28);b.writeUInt16LE(4,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*4,40);
 for(let i=0;i<n;i++){b.writeInt16LE(Math.max(-32767,Math.min(32767,Math.round(L[i]*32767))),44+i*4);b.writeInt16LE(Math.max(-32767,Math.min(32767,Math.round(R[i]*32767))),46+i*4);}fs.writeFileSync(file,b);}
const add=(buf,t,arr,g)=>{const s=Math.floor(t*SR);for(let i=0;i<arr.length&&s+i<N;i++)if(s+i>=0)buf[s+i]+=arr[i]*g;};

// ---------- MUSIC ----------
const MU=SCRIPT.music||{};const THEME=SCRIPT.theme||'history',BRIGHT=THEME==='tech'||THEME==='business';const BPM=MU.bpm||(BRIGHT?104:THEME==='science'?80:72),beat=60/BPM,bar=beat*4;
const PROGS={ // hợp âm (MIDI) mỗi 2 ô nhịp
 'am-f-c-g':[[45,57,60,64],[41,57,60,65],[48,55,60,64],[43,55,59,62]],
 'dm-bb-gm-a':[[38,57,62,65],[34,58,62,65],[43,58,62,67],[45,57,61,64]],
 'em-c-am-b':[[40,55,59,64],[36,55,60,64],[45,57,60,64],[47,54,59,63]],
 'cm-ab-eb-bb':[[36,55,60,63],[44,56,60,63],[39,55,58,63],[46,53,58,62]],
 'c-g-am-f':[[48,55,60,64],[43,55,59,62],[45,57,60,64],[41,57,60,65]],   // sáng (công nghệ)
 'f-c-dm-bb':[[41,57,60,65],[48,55,60,64],[38,57,62,65],[46,58,62,65]],  // tích cực (kinh tế)
};
const HOPE=[[48,55,60,64],[43,55,59,62],[45,57,60,64],[41,57,60,65]]; // C G Am F
const prog=PROGS[MU.progression]||PROGS[BRIGHT?(THEME==='business'?'f-c-dm-bb':'c-g-am-f'):'am-f-c-g'];
const MOODS={silent:[0,0,0,0,0],calm:[.55,0,0,.6,0],somber:[.75,.15,0,.85,0],tense:[.85,.6,.15,.25,0],epic:[1,.9,.85,0,.2],hope:[.7,.2,0,.6,.7]}; // [pad,pulse,drums,piano,shimmer]
const byId=Object.fromEntries((SCRIPT.scenes||[]).map(s=>[s.id,s]));
const moodAt=t=>{let k=0;for(let j=0;j<PL.length;j++)if(t>=PL[j].start)k=j;return (byId[PL[k].id]||{}).mood||MU.mood||'tense';};
// đường bao cường độ mỗi lớp, làm mượt ~1,2s
const CR=256,NC=Math.ceil(N/CR),env=[0,1,2,3,4].map(()=>new Float32Array(NC)),hopeEnv=new Float32Array(NC);
{const cur=[0,0,0,0,0];let h=0;const a=1-Math.exp(-CR/SR/1.2);for(let c=0;c<NC;c++){const t=c*CR/SR,m=moodAt(t),tg=MOODS[m]||MOODS.tense;for(let l=0;l<5;l++){cur[l]+=(tg[l]-cur[l])*a;env[l][c]=cur[l];}h+=((m==='hope'?1:0)-h)*a;hopeEnv[c]=h;}}
const E=(l,i)=>env[l][Math.min(NC-1,(i/CR)|0)];
const mL=new Float32Array(N),mR=new Float32Array(N);const MEMO={};const memo=(k,fn)=>MEMO[k]||(MEMO[k]=fn());
const chordAt=(b,hope)=>(hope?HOPE:prog)[Math.floor(b/2)%4];
const nBars=Math.ceil(DUR/bar)+1;
// 1) pad dây đàn: saw lệch tông + lọc thấp, chuyển hợp âm mượt
for(let b=0;b<nBars;b+=2){const t0=b*bar,len=bar*2+1.2,s0=Math.floor(t0*SR),n=Math.floor(len*SR);
 const hopeK=hopeEnv[Math.min(NC-1,(s0/CR)|0)]>.5;const ch=chordAt(b,hopeK);
 const voices=[];ch.forEach((m,k)=>{[-1,1].forEach(dt=>voices.push({f:hz(m+(k===0?-12:0))*(1+dt*.0035),ph:rnd(),g:k===0?.5:.32,pan:dt*.35}));});
 let lpL=0,lpR=0;
 for(let i=0;i<n&&s0+i<N;i++){const tt=i/SR,a=Math.min(1,tt/1.1)*Math.min(1,(len-tt)/1.2);const I=s0+i;const g=E(0,I);if(g<.003)continue;
  let vL=0,vR=0;for(const v of voices){v.ph+=v.f/SR;const saw=2*(v.ph%1)-1;vL+=saw*v.g*(1-v.pan);vR+=saw*v.g*(1+v.pan);}
  const cut=(BRIGHT?.02:.012)+(BRIGHT?.05:.03)*g;lpL+=cut*(vL-lpL);lpR+=cut*(vR-lpR);mL[I]+=lpL*a*g*.32;mR[I]+=lpR*a*g*.32;}}
// 2) sub bass ngân
for(let b=0;b<nBars;b+=2){const t0=b*bar,len=bar*2,s0=Math.floor(t0*SR),n=Math.floor(len*SR);const f=hz(chordAt(b,false)[0]-12);let ph=0;
 for(let i=0;i<n&&s0+i<N;i++){const tt=i/SR,a=Math.min(1,tt/.6)*Math.min(1,(len-tt)/.5);ph+=f/SR;const I=s0+i;const v=Math.sin(TAU*ph)*a*(.25+.35*E(1,I))*Math.max(E(0,I),E(1,I))*.5;mL[I]+=v;mR[I]+=v;}}
// 3) dây đàn nảy móc đơn (ostinato) cho cảnh căng thẳng
function stab(f,len){const n=Math.floor(len*SR),a=new Float32Array(n);let ph=0,ph2=0,lp=0;for(let i=0;i<n;i++){const t=i/SR;ph+=f/SR;ph2+=f*1.004/SR;const s=(2*(ph%1)-1)+(2*(ph2%1)-1);lp+=(.05+.12*Math.exp(-t*12))*(s-lp);a[i]=lp*Math.min(1,t*300)*Math.exp(-t*5.5);}return a;}
function pluck(f,len){const n=Math.floor(len*SR),a=new Float32Array(n);let ph=0,lp=0;for(let i=0;i<n;i++){const t=i/SR;ph+=f/SR;const saw=2*(ph%1)-1,tri=Math.abs(4*((ph+.25)%1)-2)-1;lp+=(.06+.3*Math.exp(-t*16))*((saw+tri)*.5-lp);a[i]=lp*Math.exp(-t*9)*Math.min(1,t*500);}return a;}
const ARP=[1,2,3,2,1,3,2,3,1,2,3,2,1,3,2,1];
if(BRIGHT)for(let b=0;b<nBars;b++){const ch=chordAt(b,false);for(let k=0;k<16;k++){const t=b*bar+k*beat/4,I=Math.floor(t*SR);if(I>=N)break;const g=Math.max(E(1,I),E(0,I)*.45);if(g<.02)continue;
 const nt=ch[ARP[k]]+12+(k%8===0?12:0);const a=memo('p'+nt,()=>pluck(hz(nt),beat*.5));add(mL,t,a,g*.11*(k%2?.6:1));add(mR,t+.004,a,g*.11*(k%2?1:.6));add(mL,t+beat*.75,a,g*.03);add(mR,t+beat*.75,a,g*.035);}}
if(!BRIGHT)for(let b=0;b<nBars;b++){const ch=chordAt(b,false);for(let k=0;k<8;k++){const t=b*bar+k*beat/2,I=Math.floor(t*SR);if(I>=N)break;const g=E(1,I);if(g<.02)continue;
 const note=k%4===3?ch[1]-12:ch[0];const a=memo('s'+note,()=>stab(hz(note),beat*.48));add(mL,t,a,g*.16*(k%2?.7:1));add(mR,t+.006,a,g*.16*(k%2?1:.7));}}
// 4) trống trận (taiko) cho cảnh hào hùng/khốc liệt
function taiko(){const n=Math.floor(.9*SR),a=new Float32Array(n);let ph=0,lp=0;for(let i=0;i<n;i++){const t=i/SR;ph+=TAU*(52+70*Math.exp(-t*22))/SR;const x=rnd()*2-1;lp+=.08*(x-lp);a[i]=Math.sin(ph)*Math.exp(-t*4.5)+lp*Math.exp(-t*18)*1.2;}return a;}
const TK=taiko();
function kick(){const n=Math.floor(.35*SR),a=new Float32Array(n);let ph=0;for(let i=0;i<n;i++){const t=i/SR;ph+=TAU*(48+100*Math.exp(-t*30))/SR;a[i]=Math.sin(ph)*Math.exp(-t*8);}return a;}
function hat(){const n=Math.floor(.06*SR),a=new Float32Array(n);let lp=0;for(let i=0;i<n;i++){const t=i/SR,x=rnd()*2-1;lp+=.6*(x-lp);a[i]=(x-lp)*Math.exp(-t*80)*.5;}return a;}
const KK=kick(),HH=hat();
if(BRIGHT)for(let b=0;b<nBars;b++){for(let k=0;k<4;k++){const t=b*bar+k*beat,I=Math.floor(t*SR);if(I>=N)break;const g=Math.max(E(2,I),E(1,I)*.6);if(g<.05)continue;add(mL,t,KK,g*.45);add(mR,t,KK,g*.45);add(mL,t+beat/2,HH,g*.25);add(mR,t+beat/2,HH,g*.3);}}
if(!BRIGHT)for(let b=0;b<nBars;b++){[0,2,3.5].forEach((k,j)=>{const t=b*bar+k*beat,I=Math.floor(t*SR);if(I>=N)return;const g=E(2,I);if(g<.03)return;add(mL,t,TK,g*(j===2?.3:.5));add(mR,t,TK,g*(j===2?.3:.5));});}
// 5) piano thưa cho cảnh trầm lắng
function piano(f,len){const n=Math.floor(len*SR),a=new Float32Array(n);for(let i=0;i<n;i++){const t=i/SR;a[i]=(Math.sin(TAU*f*t)*.7+Math.sin(TAU*f*2*t)*.22*Math.exp(-t*3)+Math.sin(TAU*f*3*t)*.08*Math.exp(-t*5))*Math.exp(-t*1.6)*Math.min(1,t*500);}return a;}
const pat=[1,2,3,2,1,3,2,3];
for(let b=0;b<nBars;b++){for(let k=0;k<8;k++){if(k%2&&rnd()<.5)continue;const t=b*bar+k*beat/2,I=Math.floor(t*SR);if(I>=N)break;const g=E(3,I);if(g<.03)continue;
 const hopeK=hopeEnv[Math.min(NC-1,(I/CR)|0)]>.5;const ch=chordAt(b,hopeK);const nn=ch[pat[k]]+12;const a=memo('p'+nn,()=>piano(hz(nn),2.2));add(mL,t,a,g*.09);add(mR,t+.012,a,g*.09);add(mL,t+beat*.75,a,g*.03);add(mR,t+beat*.75,a,g*.035);}}
// 6) shimmer sáng cho đoạn hy vọng
for(let b=0;b<nBars;b+=2){const t0=b*bar,len=bar*2+.8,s0=Math.floor(t0*SR),n=Math.floor(len*SR);const ch=HOPE[Math.floor(b/2)%4];
 for(let i=0;i<n&&s0+i<N;i++){const I=s0+i,g=E(4,I);if(g<.01)continue;const tt=i/SR,a=Math.min(1,tt/1.5)*Math.min(1,(len-tt)/.8);let v=0;ch.slice(1).forEach(m=>{v+=Math.sin(TAU*hz(m+24)*tt)*(1+.3*Math.sin(TAU*5*tt));});
  mL[I]+=v*a*g*.018;mR[I]+=v*a*g*.018;}}
for(let i=0;i<N;i++){const t=i/SR;const f=Math.min(1,t/2.5)*Math.min(1,(DUR-t)/3);mL[i]*=f;mR[i]*=f;}
wav(path.join(dir,'music.wav'),mL,mR);

// ---------- SFX ----------
const noise=()=>rnd()*2-1;
const S={
 whoosh:()=>{const n=Math.floor(.55*SR),a=new Float32Array(n);let y=0,y2=0;for(let i=0;i<n;i++){const t=i/n,c=.01+.06*Math.sin(Math.PI*Math.pow(t,.7));y+=c*(noise()-y);y2+=c*(y-y2);a[i]=y2*Math.pow(Math.sin(Math.PI*Math.pow(t,.6)),2)*10;}return a;},
 swoosh:()=>{const n=Math.floor(.8*SR),a=new Float32Array(n);let y=0,y2=0;for(let i=0;i<n;i++){const t=i/n,c=.004+.025*Math.sin(Math.PI*t);y+=c*(noise()-y);y2+=c*(y-y2);a[i]=y2*Math.sin(Math.PI*t)*14;}return a;},
 boom:()=>{const n=Math.floor(2.4*SR),a=new Float32Array(n);let ph=0,lp=0;for(let i=0;i<n;i++){const t=i/SR;ph+=TAU*(34+46*Math.exp(-t*6))/SR;lp+=.02*(noise()-lp);a[i]=Math.sin(ph)*Math.exp(-t*1.6)*1.1+lp*Math.exp(-t*2.2)*3;}return a;},
 braam:()=>{const n=Math.floor(3*SR),a=new Float32Array(n);let lp=0;const fs=[hz(33),hz(33)*1.005,hz(45),hz(40)];const ph=[0,0,0,0];for(let i=0;i<n;i++){const t=i/SR;let v=0;fs.forEach((f,k)=>{ph[k]+=f/SR;v+=2*(ph[k]%1)-1;});lp+=(.02+.05*Math.exp(-t*2))*(v-lp);a[i]=lp*Math.min(1,t*30)*Math.exp(-t*1.1)*.5;}return a;},
 hit:()=>{const n=Math.floor(1.2*SR),a=new Float32Array(n);let ph=0,lp=0;for(let i=0;i<n;i++){const t=i/SR;ph+=TAU*(48+90*Math.exp(-t*25))/SR;lp+=.1*(noise()-lp);a[i]=Math.sin(ph)*Math.exp(-t*4)+lp*Math.exp(-t*30)*.8;}return a;},
 tick:()=>{const n=Math.floor(.05*SR),a=new Float32Array(n);for(let i=0;i<n;i++){const t=i/SR;a[i]=Math.sin(TAU*2200*t)*Math.exp(-t*110)*.5+Math.sin(TAU*4400*t)*Math.exp(-t*160)*.2;}return a;},
 clock:()=>{const n=Math.floor(.12*SR),a=new Float32Array(n);let lp=0;for(let i=0;i<n;i++){const t=i/SR;lp+=.4*(noise()-lp);a[i]=(noise()-lp)*Math.exp(-t*120)*.9+Math.sin(TAU*1800*t)*Math.exp(-t*80)*.3;}return a;},
 key:()=>{const n=Math.floor(.06*SR),a=new Float32Array(n);let lp=0;for(let i=0;i<n;i++){const t=i/SR;lp+=.3*(noise()-lp);a[i]=(noise()-lp)*Math.exp(-t*140)*.8+Math.sin(TAU*700*t)*Math.exp(-t*160)*.35;}return a;},
 paper:()=>{const n=Math.floor(.5*SR),a=new Float32Array(n);let lp=0;for(let i=0;i<n;i++){const t=i/n;lp+=.5*(noise()-lp);a[i]=(noise()-lp)*Math.sin(Math.PI*t)*(.5+.5*Math.sin(TAU*t*9+rnd()))*.6;}return a;},
 stamp:()=>{const n=Math.floor(.6*SR),a=new Float32Array(n);let ph=0,lp=0;for(let i=0;i<n;i++){const t=i/SR;ph+=TAU*(70+140*Math.exp(-t*45))/SR;lp+=.25*(noise()-lp);a[i]=Math.sin(ph)*Math.exp(-t*9)+lp*Math.exp(-t*50)*.9;}return a;},
 ping:()=>{const n=Math.floor(1.4*SR),a=new Float32Array(n);for(let i=0;i<n;i++){const t=i/SR;a[i]=(Math.sin(TAU*1180*t)*.5+Math.sin(TAU*2360*t)*.12)*Math.exp(-t*3.5)*Math.min(1,t*400);}return a;},
 blast:()=>{const n=Math.floor(1.8*SR),a=new Float32Array(n);let lp=0,lp2=0,ph=0;for(let i=0;i<n;i++){const t=i/SR;lp+=(.04+.3*Math.exp(-t*8))*(noise()-lp);lp2+=.03*(lp-lp2);ph+=TAU*(40+50*Math.exp(-t*10))/SR;a[i]=(lp*Math.exp(-t*3.5)*1.4+lp2*Math.exp(-t*1.8)*2+Math.sin(ph)*Math.exp(-t*3)*.8);}return a;},
 nuke:()=>{const n=Math.floor(5*SR),a=new Float32Array(n);let lp=0,lp2=0,ph=0;for(let i=0;i<n;i++){const t=i/SR;lp+=(.01+.2*Math.exp(-t*3))*(noise()-lp);lp2+=.008*(lp-lp2);ph+=TAU*(28+30*Math.exp(-t*3))/SR;a[i]=(lp*Math.exp(-t*1.2)*1.2+lp2*Math.exp(-t*.6)*4+Math.sin(ph)*Math.exp(-t*.9)*.9)*Math.min(1,t*60);}return a;},
 plane:()=>{const n=Math.floor(3*SR),a=new Float32Array(n);let lp=0,ph=0;for(let i=0;i<n;i++){const t=i/n;lp+=.03*(noise()-lp);ph+=TAU*(90+30*Math.sin(Math.PI*t))/SR;a[i]=(lp*3+Math.sin(ph)*.25*(1+Math.sin(TAU*i/SR*21)*.3))*Math.sin(Math.PI*t)*.6;}return a;},
 rumble:()=>{const n=Math.floor(2.5*SR),a=new Float32Array(n);let lp=0,lp2=0;for(let i=0;i<n;i++){const t=i/n;lp+=.012*(noise()-lp);lp2+=.012*(lp-lp2);a[i]=lp2*Math.sin(Math.PI*t)*14;}return a;},
 pop:()=>{const n=Math.floor(.15*SR),a=new Float32Array(n);let ph=0;for(let i=0;i<n;i++){const t=i/SR;ph+=TAU*(300+500*Math.min(1,t*14))/SR;a[i]=Math.sin(ph)*Math.exp(-t*30)*.7;}return a;},
 click:()=>{const n=Math.floor(.06*SR),a=new Float32Array(n);for(let i=0;i<n;i++){const t=i/SR;a[i]=(Math.sin(TAU*1300*t)*Math.exp(-t*120)+(i<40?noise()*.5:0))*.8;}return a;},
 chime:()=>{const n=Math.floor(1.6*SR),a=new Float32Array(n);[[660,0],[990,.12],[1320,.24]].forEach(([f,d])=>{for(let i=Math.floor(d*SR);i<n;i++){const t=i/SR-d;a[i]+=Math.sin(TAU*f*t)*Math.exp(-t*3)*.3;}});return a;},
 riser:()=>{const n=Math.floor(2.2*SR),a=new Float32Array(n);let y=0;for(let i=0;i<n;i++){const t=i/n;y+=(.005+.2*t*t)*(noise()-y);a[i]=y*t*t*2*Math.min(1,(n-i)/(SR*.05));}return a;},
 radio:()=>{const n=Math.floor(1.5*SR),a=new Float32Array(n);let lp=0;for(let i=0;i<n;i++){const t=i/n;lp+=.6*(noise()-lp);a[i]=(noise()-lp)*.35*Math.sin(Math.PI*t)*(.6+.4*Math.sin(TAU*i/SR*7));}return a;},
 heart:()=>{const n=Math.floor(.9*SR),a=new Float32Array(n);[0,.22].forEach((d,k)=>{let ph=0;for(let i=Math.floor(d*SR);i<n;i++){const t=i/SR-d;ph+=TAU*(45+25*Math.exp(-t*30))/SR;a[i]+=Math.sin(ph)*Math.exp(-t*14)*(k?.7:1);}});return a;},
 bell:()=>{const n=Math.floor(4*SR),a=new Float32Array(n);[[220,1],[220*2.76,.4],[220*5.4,.2],[220*1.5,.3]].forEach(([f,g])=>{for(let i=0;i<n;i++){const t=i/SR;a[i]+=Math.sin(TAU*f*t)*g*Math.exp(-t*(1+f/600))*.35;}});return a;},
};
const G={whoosh:.35,swoosh:.28,boom:.75,braam:.55,hit:.6,tick:.25,clock:.45,key:.28,paper:.45,stamp:.7,ping:.3,blast:.6,nuke:.9,plane:.4,rumble:.55,pop:.35,click:.5,chime:.35,riser:.4,radio:.4,heart:.7,bell:.5};
const sL=new Float32Array(N),sR=new Float32Array(N);const cache={};
for(const e of sfxEv){if(!S[e.n])continue;const a=cache[e.n]||(cache[e.n]=S[e.n]());const pan=((Math.round(e.t*100)%7)-3)/20;const g=G[e.n]*e.v;add(sL,e.t,a,g*(1-pan));add(sR,e.t,a,g*(1+pan));}
wav(path.join(dir,'sfx.wav'),sL,sR);

// ---------- MIX ----------
const MIX=Object.assign({voice:1.25,music:0.5,sfx:0.9},SCRIPT.mix||{}); // chỉnh trong script.json: "mix":{"voice":1.3,"music":0.45,"sfx":0.8}
const f='[0:a]aecho=0.8:0.6:90|170:0.32|0.22[mr];[1:a]asplit=2[vo][vk];[mr][vk]sidechaincompress=threshold=0.03:ratio=6:attack=40:release=600:makeup=1[md];[md]volume='+MIX.music+'[md2];[2:a]aecho=0.8:0.5:60:0.2,volume='+MIX.sfx+'[sf];[vo]volume='+MIX.voice+'[vo2];[vo2][md2][sf]amix=inputs=3:normalize=0:duration=longest,loudnorm=I=-15:TP=-1.5:LRA=11,atrim=0:'+DUR+'[o]';
execFileSync('ffmpeg',['-v','error','-y','-i',path.join(dir,'music.wav'),'-i',path.join(root,'assets/voice.mp3'),'-i',path.join(dir,'sfx.wav'),'-filter_complex',f,'-map','[o]','-ar','44100','-b:a','192k',path.join(dir,'audio-mix.mp3')]);
console.log('mix xong:',path.join(dir,'audio-mix.mp3'));
