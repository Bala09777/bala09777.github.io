
(()=>{'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let motion=!reduced.matches;const b=document.body;const toggle=$('#motion-toggle');
const nav=$('#navlinks'),menu=$('#menu'); menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))};nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
const opening=$('#premiere'),dialog=$('#profile-select'),screen=$('#cinema'),photo=$('.portrait-frame img');
let entered=false,run=0,raf=0,closeTimer,startTime,closing=false;
const g=screen.getContext('2d',{alpha:false}),base=document.createElement('canvas'),land=atob('AAAAAAAAAAAAAAAX/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//8f3/3sYAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAP9/n/////gAAAaAAZYAAAeAAAAAAAAAAAAAAAAAGn98f////8AAAPwAAAAAAAAcAAAAAAAAAAAAAADgAAOAP/////AAADAAAAAAABANAAAAAAAAAAAAAAA9zhjAAH///+AAAAAAAAHgAAf/8AA/AAAAAAAAAAdAAAAAAD///8AAAAAAAAYAAD//oAAAAAAAAAAAAAe8x63AAA///IAAAAAAABgDA/////wCAAAAwAEAAAI/wMb/gAf//sAAAAAAAAgHb/////z/+AABAB//wPI/+sEn4Bv//wAAAAf8AADHf////////+C8wH/////lQ3mF4AP/4AAAAB//xjf7v///////////7A////////+B/gf/gAAAAH/94///f///////////GH////////0P5Af4AH4AAPx+H///////////////AAf//////9Ng+APwADAAA/3////////////////+AD///////8COMAHwAAAAD/P////////////////4AB/7/////4APwAAgAAAAD/P//////////////wfAAA+AH////4APzAAAAAAAH/D////////////+RhgAAAFAA////8AH/gAAAAAIAOj////////////4AHgAAAQAAv////gX/gAAAAAMBmP////////////wAPgAACAAAX////+f/4AAAAAyAwf////////////AAPAAAAAAAD////+f/+AAAAA3D//////////////8AMAAAAAAAB/////f/8AAAABHn//////////////9AIAAAAAAAB//////8QAAAAAMf//////////////9AQAAAAAAAAf/////2HAAAAAB///////////////4AAAAAAAAAAf/////+AgAAAAB///////////////4AAAAAAAAAAf//////AAAAAAB///yfx/////////wAAAAAAAAAAf/////yAAAAAAB/z/gPj/////////jAAAAAAAAAAf/////gAAAAAA/wY/gDx////////8HAAAAAAAAAAf////+AAAAAAA/gGfnn4////////wAAAAAAAAAAAf////+AAAAAAA/AAZ//4///////1gGAAAAAAAAAAP////8AAAAAAA/ACM//4///////hwEAAAAAAAAAAH////4AAAAAAAMLgAX/9///////4wcAAAAAAAAAAH////4AAAAAAAN/gDC/////////wz8AAAAAAAAAAB////gAAAAAAAf/gAA/////////wLgAAAAAAAAAAA////AAAAAAAA//8YB/////////4EAAAAAAAAAAAAX///AAAAAAAB///f//////////4AAAAAAAAAAAAAf/5hAAAAAAAB//////z///////4AAAAAAAAAAAAAb/gBAAAAAAAH////8/5///////wAAAAAAAAAAAAAF/gBgAAAAAAP////+/4P//////wAAAAAAAAAAAAAE/gAAAAAAAAP////+f8wH/////gAAAAAAAAAAAAAAfgAAAAAAAAf/////P/4D/////IAAAAAAAAAAAAAAPgAQAAAAAAf/////v/8D//f/wAAAAAAAAAAAAAAAPgwOAAAAAAf/////n/4A/8P+AAAAAAAAAAAAAAAAHxwAwAAAAAf/////n/wAfwP+wAAAAAAAAAAAAAAAB/gAAAAAAAf/////z/gAfgH+AMAAAAAAAAAAAAAAAT8AAAAAAAf/////z+AAfAB/AIAAAAAAAAAAAAAAAB+AAAAAAAf/////94AAOAB/gIAAAAAAAAAAAAAAAAMAAAAAAAf//////AAAOAA/gAAAAAAAAAAAAAAAAAEBQAAAAAf/////+MAAGABHgHAAAAAAAAAAAAAAAACDfgAAAAH//////8AAGAACAAAAAAAAAAAAAAAAAABP/wAAAAH//////4AAFAAgADAAAAAAAAAAAAAAAAAP/4AAAAD//////4AABgAQABAAAAAAAAAAAAAAAAAP//gAAAA+D////wAAAAGYBwAAAAAAAAAAAAAAAAAH//wAAAAAA////wAAAADYDAAAAAAAAAAAAAAAAAAP//wAAAAAAf///AAAAABoPgQAAAAAAAAAAAAAAAAf//4AAAAAA///+AAAAAA0fuAAAAAAAAAAAAAAAAA///+AAAAAA///8AAAAAAYfASgAAAAAAAAAAAAAAA////AAAAAA///4AAAAAA8fYCYAAAAAAAAAAAAAAA////8AAAAAf//4AAAAAAODEh/AAAAAAAAAAAAAAA/////AAAAAP//wAAAAAAGAAAPgAAAAAAAAAAAAAAf////gAAAAP//wAAAAAADAABHwIAAAAAAAAAAAAAf////gAAAAH//wAAAAAAAOiAPYAAAAAAAAAAAAAAP////AAAAAH//4AAAAAAAACAAMAAAAAAAAAAAAAAP///+AAAAAH//4AAAAAAAAAEAAAAAAAAAAAAAAAAH///+AAAAAH//4AAAAAAAAAHhAAAAAAAAAAAAAAAH///8AAAAAP//4IAAAAAAAAvjAAAAAAAAAAAAAAAD///8AAAAAP//4cAAAAAAAB/jgAAAAAAAAAAAAAAA///8AAAAAP//h4AAAAAAAH/7gAAAAAAAAAAAAAAAf//8AAAAAP//B4AAAAAAAH//wAAAAAAAAAAAAAAAf//4AAAAAH/+AwIAAAAAAf//4AAAAAAAAAAAAAAAf//4AAAAAH//BwAAAAAAB///8AIAAAAAAAAAAAAAf//AAAAAAD//BwAAAAAAD///+AAAAAAAAAAAAAAAf/8AAAAAAD/+BgAAAAAAD////AAAAAAAAAAAAAAAf/4AAAAAAD/8AAAAAAAAD////AAAAAAAAAAAAAAAf/8AAAAAAD/8AAAAAAAAD////AAAAAAAAAAAAAAA//4AAAAAAB/4AAAAAAAAB////AAAAAAAAAAAAAAA//wAAAAAAA/wAAAAAAAAB////AAAAAAAAAAAAAAA//gAAAAAAA/gAAAAAAAAB/h//AAAAAAAAAAAAAAA//AAAAAAAA/AAAAAAAAAB8Av+AAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAAAAAAAP8AAQAAAAAAAAAAAB/8AAAAAAAAAAAAAAAAAAAAAH8AAIAAAAAAAAAAAB/4AAAAAAAAAAAAAAAAAAAAADQAAOAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAA4AAIAAAAAAAAAAAB/AAAAAAAAAAAAAAAAAAAAAAAYAAwAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA');
let W,H,D,R,Y,portrait;const sprite=document.createElement("canvas");
const dust=[];
function samplePortrait(){
 if(dust.length||!photo.naturalWidth)return;
 const buf=document.createElement('canvas');buf.width=108;buf.height=144;
 const ctx=buf.getContext('2d');ctx.drawImage(photo,0,0,108,144);
 const pixels=ctx.getImageData(0,0,108,144).data;
 let n=47;const rand=()=>((n=n*16807%2147483647)/2147483647);
 for(let i=0;i<pixels.length;i+=4){
 if(pixels[i+3]<145)continue;
 let x=(i/4%108+.5)/108-.5,y=(Math.floor(i/432)+.5)/144-.434;
 let angle=rand()*2*Math.PI,dist=.35+rand()*1.2;
 dust.push({x,y,dx:Math.cos(angle)*dist,dy:Math.sin(angle)*dist,delay:rand()*.96+(y+.43)*.56,
 rgb:'rgb('+pixels[i]+','+pixels[i+1]+','+pixels[i+2]+')',r:rand()})
 }
}
function assemble(t,w,h,ease){
 if(t>4.96)return;
 for(const d of dust){
 const k=ease(1.18+d.delay,1.74),f=1-k;
 let x=d.x*w+f*(d.dx*Math.cos(f*2)-d.dy*Math.sin(f*2))*h,
 y=d.y*h+f*(d.dx*Math.sin(f*2)+d.dy*Math.cos(f*2))*h*.62;
 const size=Math.max(1,h/146*(.25+.32*d.r+.55*k));
 g.globalAlpha=ease(.62+d.delay,.88)*(1-ease(3.98,.98))*(.23+.77*k);
 g.fillStyle=k>.84?d.rgb:d.r>.91?'#fff0d8':d.r>.4?'#ff4768':'#b90933';
 g.fillRect(x-size*.5,y-size*.5,size,size)
 }
}
let sound,volume;
$('#sound').onclick=async()=>{
 if(!sound){sound=new AudioContext();volume=sound.createGain();volume.gain.value=0;volume.connect(sound.destination);
 for(const hz of [65.41,98,130.81,196.35,261.63]){
 const o=sound.createOscillator(),a=sound.createGain();o.frequency.value=hz;a.gain.value=18/hz;
 const l=sound.createOscillator(),amp=sound.createGain();l.frequency.value=hz/980;amp.gain.value=9/hz;l.connect(amp);amp.connect(a.gain);o.connect(a);a.connect(volume);l.start();o.start()}}
 await sound.resume();const on=$('#sound').getAttribute('aria-pressed')!=='true';
 volume.gain.setTargetAtTime(on?.18:0,sound.currentTime,.18);$('#sound').textContent=on?'Sound on':'Sound off';$('#sound').setAttribute('aria-pressed',String(on))
};
function silence(){if(volume)volume.gain.setTargetAtTime(0,sound.currentTime,.3);$('#sound').textContent='Sound off';$('#sound').setAttribute('aria-pressed','false')}
function landPortrait(){
 const h=R*2.11,fromX=W/2,fromY=Y+.066*h;
 b.classList.add('landing','entered');b.classList.remove('opening');
 const rect=photo.getBoundingClientRect(),height=Math.min(rect.height,rect.width*4/3);
 const endX=rect.left+rect.width/2,endY=rect.bottom-height/2;
 const fly=photo.cloneNode();fly.alt='';fly.id='fly';b.append(fly);
 Object.assign(fly.style,{width:h*.75+'px',height:h+'px',left:fromX-h*.375+'px',top:fromY-h*.5+'px'});
 
 transfer26(fly,fromX,fromY,endX,endY,height/h);
 draw(12.9,true);opening.classList.add('landing-out');
 closeTimer=setTimeout(()=>{fly.remove();b.classList.remove('landing');opening.hidden=true;opening.classList.remove('landing-out');b.classList.add('arrived16');finishIntro();play20()},2100)
}

function setup(){samplePortrait();
 W=innerWidth;H=innerHeight;D=Math.min(devicePixelRatio||1,2,2400/Math.max(W,H));
 screen.width=base.width=Math.round(W*D);screen.height=base.height=Math.round(H*D);
 g.setTransform(D,0,0,D,0,0);
 portrait=W/H<.92;R=Math.min(W*.365,H*(portrait?.204:.239));Y=H*(portrait?.318:.307);
 if(photo.naturalWidth&&sprite.width!==980){sprite.width=980;sprite.height=1280;const sc=sprite.getContext("2d");sc.shadowColor=red;sc.shadowBlur=32;sc.drawImage(photo,40,40,900,1200)}
 const c=base.getContext('2d');c.scale(D,D);
 let bg=c.createRadialGradient(W/2,Y,0,W/2,Y,Math.max(W*.55,H*.74));
 bg.addColorStop(0,'#ac0b2b');bg.addColorStop(.33,'#390815');bg.addColorStop(.68,'#130710');bg.addColorStop(1,'#06060b');c.fillStyle=bg;c.fillRect(0,0,W,H);
 let step=Math.max(W/226,H/170);
 for(let i=0;i<land.length*8;i++)if(land.charCodeAt(i>>3)&(128>>(i%8))){
 let x=(i%240-120)*step,y=(Math.floor(i/240)-48)*step;
 c.fillStyle='rgba(255,74,94,'+(.22*Math.min(1,Math.abs(x)/R)*Math.max(0,1-Math.abs(y)/(H*.49)))+')';c.fillRect(W/2+x,Y+y,step*.36,step*.36)}
 c.fillStyle='#ffabb509';for(let x=W/2%48;x<W;x+=48)c.fillRect(x,0,1,H);for(let y=Y%48;y<H;y+=48)c.fillRect(0,y,W,1);
 c.translate(W/2,Y);for(let i=0;i<180;i++){c.rotate(Math.PI/90);c.fillStyle=i%5?'#ff76844d':'#ff989db0';c.fillRect(0,R*.993,1,R*(i%5?.016:.049))}
}
const pi=Math.PI,red='#ff3658',white='#fff6f3';
function draw(t,hide=false){
 const ease=(s,d)=>{let k=Math.min(1,Math.max(0,(t-s)/d));return k*k*(3-2*k)};
 g.globalAlpha=1;g.drawImage(base,0,0,W,H);g.save();g.translate(W/2,Y);
 function arc(r,a,l,color,w=1){g.strokeStyle=color;g.lineWidth=w;g.beginPath();g.arc(0,0,r,a,a+l);g.stroke()}
 function label(str,x,y,size,color,font='Orbit',spacing=0){
 g.font='700 '+size+'px '+font;g.letterSpacing=spacing+'px';g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';g.fillText(str,x,y)}
 for(let i=0;i<6;i++){
 let a=t*.13+i*pi/3;
 arc(R*.94,a,.81,'#ff415c92',1.4);arc(R*1.09,-a,.23,'#ff5268',2);
 arc(R*1.24,a,.91,'#ff667635');arc(R*1.53,-a,1,'#ff66761a')}
 for(let side of [-1,1]){
 for(let j=0;j<3;j++){
 let q=new Path2D(),x=side*W*(.46-j*.046),y=H*(.085-j*.126),u=side*R*.83,v=R*(.29-j*.34);
 q.moveTo(x,y);q.quadraticCurveTo((x+u)/2,y-R*.46,u,v);g.strokeStyle='#ff445844';g.stroke(q);
 let k=(t*.18+j*.37+side*.1+1)%1;
 g.fillStyle='#ff5268';g.beginPath();g.arc(x+(u-x)*k,y+(v-y)*k*k-.92*R*k*(1-k),2,0,2*pi);g.fill();
 g.fillRect(x-2,y-2,4,4);
 }
 if(!portrait){g.save();g.translate(side*W*.342,0);let n=R*.25;
 for(let i=1;i<=3;i++)arc(n*i/3,0,pi*2,'#ff667653');
 for(let i=0;i<24;i++)arc(n*1.13,i*pi/12,.06,'#ff6978aa',2);
 g.rotate(t*.8*side);for(let i=0;i<32;i++){g.fillStyle='rgba(255,40,70,'+(.38-i*.011)+')';g.beginPath();g.moveTo(0,0);g.arc(0,0,n,-i*.024,.026-i*.024);g.fill()}
 g.restore()}
 }
 for(let i=1;i<90;i++){g.fillStyle='rgba(255,91,115,'+(.34+.3*Math.sin(i+t))+')';g.fillRect(Math.sin(i*437)*W*.5+Math.sin(t*.4+i)*12,H-Y-(i*137+t*(4+i%10))%H,1+i%3,1+i%3)}
 if(!hide){orbitLight25(t,ease);intro26(t,ease)}
 let h=R*(2.32-.21*ease(0,4.6)),w=h*.75;
 assemble(t,w,h,ease);g.globalAlpha=hide?0:ease(3.79,1.12);
 if(photo.naturalWidth)g.drawImage(sprite,-w*.544444,-.467333*h,w*980/900,h*1280/1200);g.shadowBlur=0;
 g.globalAlpha=1;let fade=g.createLinearGradient(0,R*.48,0,h*.557);fade.addColorStop(0,'#10050d00');fade.addColorStop(1,'#0a060c');g.fillStyle=fade;g.fillRect(-W/2,R*.48,W,H);
 let scan=ease(3.57,1.46);g.globalAlpha=.58*Math.sin(pi*scan);let glow=g.createLinearGradient(-R,0,R,0);['#ff254400','#ff4c68','#ffe4ee','#ff4c68','#ff254400'].forEach((c,i)=>glow.addColorStop(i/4,c));g.fillStyle=glow;g.fillRect(-R,R*(scan*1.9-.92),2*R,1.6);
 let name='BALA KAMALESH M',size=Math.min(W*.128,H*.142),ny=H*(portrait?.559:.60)-Y;
 g.font='700 '+size+'px Beam';g.letterSpacing='0px';let widths=Array.from(name,c=>g.measureText(c).width+size*.013),p=-widths.reduce((a,b)=>a+b)/2;
 for(let i=0;i<name.length;i++){
 let k=ease(5.16+i*.097,.57);g.globalAlpha=k;
 label(name[i],p+widths[i]/2,ny+(1-k)*size*.22,size,k<.6?'#ff8695':i<4?white:red,'Beam');p+=widths[i]}
 let ty=H*(portrait?.644:.726)-Y,fs=Math.min(W*.041,H*.036),a=ease(7.34,1.02);
 g.globalAlpha=a;label('CYBERSECURITY PORTFOLIO',0,ty+(1-a)*12,fs,white,'Orbit',fs*.23);
 let len=fs*10;g.fillStyle=glow;g.fillRect(-len*a,ty+fs,len*2*a,1.3);
 let sweep=ease(7.49,1.16);g.globalAlpha=Math.sin(sweep*pi);g.fillStyle=white;g.shadowBlur=14;g.shadowColor=red;g.fillRect(len*(2*sweep-1)-12,ty+fs-1,24,2);g.shadowBlur=0;
 if(!hide)titleLight25(t,ease,ny,size,ty,fs);
 let roles=['SOC Analyst','Cybersecurity Analyst','Blue Team','Threat Detection','Incident Response'],f=Math.min(W*(portrait?.036:.018),H*.025);
 g.font='700 '+f+'px Orbit';g.letterSpacing='0px';
 for(let row of (portrait?[[0,1],[2,3],[4]]:[[0,1,2,3,4]])){
 let ww=row.map(i=>g.measureText(roles[i]).width),x=-(ww.reduce((a,b)=>a+b)+f*2*(row.length-1))/2;
 row.forEach((i,j)=>{let k=ease(8.88+.68*i,.52),y=H*(portrait?.723+.047*(row[0]/2):.843)-Y;
 g.globalAlpha=k;if(j){g.fillStyle=red;g.fillRect(x-f-2,y-2,4,4)}label(roles[i],x+ww[j]/2,y+(1-k)*11,f,'#f6dfdf');x+=ww[j]+2*f})}
 g.globalAlpha=1;g.restore();g.fillStyle='#ff3556';g.fillRect(0,H-3,W*Math.min(t/12.9,1),3);if(t<2.7){g.globalAlpha=1-ease(.15,2.55);g.fillStyle="#050408";g.fillRect(0,0,W,H);g.globalAlpha=Math.sin(t*pi/2.7);g.save();g.translate(W/2,Y);arc(3+t*R*.36,0,2*pi,red,1.5);arc(4,0,2*pi,white,3);g.restore();g.globalAlpha=1}
}
const clip=$('#reveal19');let resumeIntro=null;
document.addEventListener('visibilitychange',()=>resumeIntro?.());
function clearIntro(){resumeIntro=null;clip.pause();run++;cancelAnimationFrame(raf);clearTimeout(closeTimer)}
function showProfiles(auto=false){
 if(closing||opening.hidden)return;ambient21=$('#sound').getAttribute('aria-pressed')==='true';$('#audio21').textContent=ambient21?'Music on':'Music off';if(!ambient21)silence();if(auto===true&&motion){closing=true;clearIntro();landPortrait();return}finishIntro()}
function finishIntro(){
 closing=true;
 clearIntro();b.classList.remove('opening');b.classList.add('entered');entered=true;initReveal();
 $('main').inert=$('header').inert=false;opening.classList.add('exit');
 closeTimer=setTimeout(()=>{opening.hidden=true;opening.setAttribute('aria-hidden','true');$('#home').focus({preventScroll:true});screen.width=base.width=1},motion&&!b.classList.contains("arrived16")?450:0)
}
function enter(dest){clearIntro();opening.hidden=true;opening.setAttribute('aria-hidden','true');if(dialog.open)dialog.close();b.classList.remove('opening');b.classList.add('entered');entered=true;const el=document.getElementById(dest||'home');if(dest==='home'||!el)window.scrollTo({top:0,behavior:'instant'});else el.scrollIntoView({behavior:motion?'smooth':'instant',block:'start'});initReveal()}
async function playIntro(){
 clearIntro();if(dialog.open)dialog.close();closing=false;b.classList.remove("arrived16");
 b.classList.remove('entered');b.classList.add('opening');window.scrollTo({top:0,behavior:'instant'});
 opening.dataset.stage="start";opening.hidden=false;opening.classList.remove('exit');opening.setAttribute('aria-hidden','false');
 $('main').inert=$('header').inert=true;$('#skip-opening').focus({preventScroll:true});
 if(!motion){showProfiles();return}
 resetChapters20();const id=run;let time=0,prev;
 await Promise.allSettled([photo.decode(),document.fonts.load('700 48px Beam'),document.fonts.load('700 24px Orbit')]);
 if(id!==run)return;setup();draw(0);
 const stages=[[0,'particles'],[3.74,'portrait'],[5.16,'name'],[7.34,'title'],[8.88,'soc'],[9.56,'cybersecurity'],[10.24,'blue-team'],[10.92,'threat-detection'],[11.60,'incident-response'],[12.12,'hold'],[12.9,'home']];
 let movie=!portrait&&W/H<=16/9+.01&&!!clip.canPlayType('video/mp4');
 if(movie){clip.currentTime=0;clip.muted=true;clip.play().catch(()=>{movie=false})}
 let stall=0;
 function tick(now){
  if(id!==run)return;
  const delta=prev?Math.min(.08,(now-prev)/1000):0;prev=now;
  if(document.hidden){if(movie)clip.pause();return}
  if(movie&&(portrait||W/H>16/9+.01)){movie=false;clip.pause()}
  if(movie){
   const t=clip.currentTime;
   if(t<=time+.00001||clip.readyState<2)stall+=delta;else stall=0;
   if(stall>.45||clip.error||clip.ended||t>time+.33){movie=false;clip.pause()}
   else if(clip.readyState>=2)time=Math.max(time,t)
  }
  if(!movie)time+=delta;
  if(movie&&time>=5){movie=false;clip.pause()}
  if(movie&&clip.readyState>=2){
   if(time>4.5)draw(time);
   g.globalAlpha=Math.min(1,(5-time)*2);
   const width=H*16/9;
   g.drawImage(clip,(W-width)/2,0,width,H);
   g.globalAlpha=1;g.fillStyle='#0a060c';g.fillRect(0,H-4,W,4);
   g.fillStyle='#ff3556';g.fillRect(0,H-3,W*time/12.9,3)
  }else draw(time);
  let stage=stages[0][1];for(const [start,name] of stages)if(time>=start)stage=name;
  if(opening.dataset.stage!==stage)opening.dataset.stage=stage;
  if(time>=12.9)showProfiles(true);else raf=requestAnimationFrame(tick)
 }
 resumeIntro=()=>{if(id!==run)return;cancelAnimationFrame(raf);prev=0;if(document.hidden){clip.pause();return}if(movie)clip.play().catch(()=>{movie=false});raf=requestAnimationFrame(tick)};
 resumeIntro()
}
addEventListener('resize',()=>{if(!opening.hidden&&!closing)setup()});
$('#expand').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('#expand').hidden=true}};
if(!document.fullscreenEnabled)$('#expand').hidden=true;
document.addEventListener('fullscreenchange',()=>$('#expand').textContent=document.fullscreenElement?'Exit full screen':'Full screen');
$('#replay-intro').onclick=()=>{stopTour();playIntro()};$('#skip-opening').onclick=showProfiles;$('#profiles-open').onclick=()=>{stopTour();b.classList.add('opening');if(!dialog.open)dialog.showModal()};$('#profile-close').onclick=()=>enter('home');dialog.querySelectorAll('[data-dest]').forEach(x=>x.onclick=()=>enter(x.dataset.dest));dialog.addEventListener('cancel',e=>{e.preventDefault();enter('home')});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!opening.hidden)showProfiles()});
$$('.hero-inner>div:first-child>*').forEach((x,i)=>x.style.setProperty('--order',i));
const nodes=$$('[data-cine]');let obs=null,ready=false;
const nextByGroup=new WeakMap();
function show(el,delay=0){
 if(el.classList.contains('arrived')){if(!delay)el.classList.add('settled');return}
 el.style.setProperty('--reveal-delay',delay+'ms');el.classList.remove('waiting');el.classList.add('arrived');
 if(!delay)el.classList.add('settled');else el.finish20=setTimeout(()=>el.classList.add('settled'),delay+1030);
 obs?.unobserve(el);
 const counter=el.querySelector('[data-count]');
 if(counter){
  counter.textContent=counter.dataset.label;
  if(delay&&motion){const begin=performance.now()+delay;
   function update(t){const k=Math.max(0,Math.min(1,(t-begin)/920));
    counter.textContent=k>=1||!motion?counter.dataset.label:String(Math.floor(+counter.dataset.count*(1-(1-k)**3))).padStart(counter.dataset.label.length,'0');
    if(k<1&&motion)requestAnimationFrame(update)}
   requestAnimationFrame(update)
  }
 }
}
function initReveal(){
 if(!entered)return;
 if(!motion||!('IntersectionObserver'in window)){nodes.forEach(el=>show(el));return}
 if(ready)return;ready=true;b.classList.add('motion-ready');
 obs=new IntersectionObserver(entries=>{
 const pending=entries.filter(e=>e.isIntersecting&&!e.target.classList.contains('arrived')).sort((a,b)=>nodes.indexOf(a.target)-nodes.indexOf(b.target));
 const now=performance.now();
 for(const e of pending){
  const el=e.target,group=el.closest('section')||el.parentElement;
  const first=!group.classList.contains('chapter-arrived');
  const due=Math.max(now+(first?230:95),nextByGroup.get(group)||0);
  const gap=el.matches('h2')?510:el.matches('p,.eyebrow')?310:el.matches('.showcase,#galaxy,.signature')?440:el.matches('.cert,.episode,.stat')?235:320;
  nextByGroup.set(group,due+gap);group.classList.add('chapter-arrived');show(el,Math.max(1,Math.round(due-now)));
 }
 },{threshold:0,rootMargin:'0px 0px -8% 0px'});
 nodes.forEach(el=>{if(el.getBoundingClientRect().bottom<0){show(el);return}el.classList.add('waiting');obs.observe(el)})
}
function syncMotion(){b.classList.toggle('motion-off',!motion);toggle.textContent=motion?'MOTION ON':'MOTION OFF';toggle.setAttribute('aria-pressed',String(motion));if(!motion){stopTour();nodes.forEach(el=>show(el));obs?.disconnect();$$('[data-count]').forEach(el=>el.textContent=el.dataset.label);if(!opening.hidden)showProfiles()}else initReveal()}
toggle.onclick=()=>{motion=!motion;syncMotion()};reduced.addEventListener?.('change',e=>{motion=!e.matches;syncMotion()});document.addEventListener('focusin',e=>{const el=e.target.closest('[data-cine]');if(el)show(el)});
let tick=false;function scroll(){tick=false;b.classList.toggle('deep21',scrollY>80);const max=document.documentElement.scrollHeight-innerHeight;$('#scroll-progress').style.width=(max>0?Math.max(0,Math.min(100,100*scrollY/max)):0)+'%';let active='home';for(const s of $$('main section[id]'))if(s.getBoundingClientRect().top<innerHeight*.38)active=s.id;$$('.navlinks a[href^="#"]').forEach(a=>{a.classList.toggle('active',a.hash==='#'+active)});for(const el of nodes)if(!el.classList.contains('settled')&&el.getBoundingClientRect().bottom<0)show(el)}addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(scroll)}},{passive:true});scroll();
let idx=0,auto=true,inView=false,last=Date.now();const covers=$$('.cover');function select(i){idx=(i+covers.length)%covers.length;covers.forEach((el,j)=>{el.classList.toggle('active',j===idx);el.inert=j!==idx;if(j!==idx)el.querySelector("video")?.pause()});for(const [k,btn] of $$('#choose26 button').entries())btn.setAttribute('aria-pressed',String(idx===k));$('#carousel-status').textContent='0'+(idx+1)+' / 02';last=Date.now()}function carouselButton(){$('#cover-toggle').textContent=auto?'Pause carousel':'Play carousel';$('#cover-toggle').setAttribute('aria-pressed',String(auto))}select(0);carouselButton();$('#cover-prev').onclick=()=>select(idx-1);$('#cover-next').onclick=()=>select(idx+1);$('#cover-toggle').onclick=()=>{auto=!auto;last=Date.now();carouselButton()};if('IntersectionObserver'in window)new IntersectionObserver(e=>{inView=e[0].isIntersecting;last=Date.now()},{threshold:.25}).observe($('#coverflow'));setInterval(()=>{if(motion&&auto&&inView&&!paused20&&!hub.open&&!document.hidden&&!$('#coverflow').matches(':hover')&&!$('#coverflow').contains(document.activeElement)&&Date.now()-last>5500)select(idx+1)},500);let tx;$('#coverflow').addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});$('#coverflow').addEventListener('touchend',e=>{if(tx!==undefined&&Math.abs(e.changedTouches[0].clientX-tx)>40)select(idx+(e.changedTouches[0].clientX<tx?1:-1));tx=undefined},{passive:true});
const events=[['POTENTIAL BRUTE FORCE / SOC','Investigate the authentication pattern.','Review the username, source IP, time window and number of failed attempts. Correlate related events and look for successful logins.','Document the evidence and escalate according to the playbook if suspicious activity is confirmed.'],['POSSIBLE ACCOUNT COMPROMISE / SOC','Validate the successful login.','Review authentication logs, the source IP, account history and login context. A successful login after repeated failures warrants investigation.','Prioritize and escalate based on evidence and asset criticality; follow authorized response procedures.'],['PERFORMANCE ALERT / NOC','Check network performance.','Verify the alert, then review latency, packet loss, interface errors and bandwidth utilization. Check whether other devices are affected.','Record the findings in a ticket and escalate unresolved issues to the appropriate network team.'],['SUSPICIOUS TRAFFIC / SOC','Review the outbound connection.','Sample evidence • A workstation sent 480 MB to an unfamiliar destination at 02:10. Check the proxy log, process owner and scheduled backup history.','Confirm whether the transfer was approved. If unexplained, preserve the logs and escalate for containment review.']];const phases=['Alert received','Evidence collection','Log analysis','Risk assessment','Incident response','Investigation report'];
const cases=[
['SSH authentication failures','09:42 UTC  ·  sshd  ·  dev-01\n16 failures in 90 seconds for user ops from 192.0.2.18.','All attempts target one account. The same IP has no successful login in the following 20 minutes.','Medium • Suspected password guessing. There is no evidence of access in this sample.','Preserve authentication logs, check with the account owner and request an approved temporary restriction if attempts continue.','Repeated SSH failures on dev-01. Watch for successful logins and escalate if the pattern spreads.'],
['Potential account compromise','10:21 UTC  ·  sshd  ·  build-02\nNine failures followed by one successful login for deploy from 203.0.113.7.','The success followed the last failure by 18 seconds. The account owner denies initiating this session.','High • Possible unauthorized access. The successful session could expose build artifacts.','Escalate immediately. Preserve session records and coordinate access revocation and credential rotation with the response team.','Suspected account compromise on build-02. Access is unconfirmed by the owner. Review session activity and affected systems.'],
['Network latency increase','11:05 UTC  ·  branch gateway\nLatency rose from 22 ms to 188 ms over five minutes. Packet loss reached 4%.','The backup schedule overlaps the slowdown. Link utilization reached 96% and returned to normal after the transfer.','Moderate service impact • Likely congestion. The sample contains no independent sign of an intrusion.','Share interface counters and backup timestamps with network operations. Request a rescheduling review.','Performance degradation coincided with a scheduled transfer. Verify normal latency during the next backup window.'],
['Unusual outbound traffic','02:10 UTC  ·  proxy  ·  ws-07\n480 MB transferred to 198.51.100.25 in 12 minutes.','The destination is new in the seven-day sample. The backup inventory lists no scheduled transfer for ws-07.','High • Possible data exposure. The transfer volume alone cannot confirm what was sent.','Preserve proxy and endpoint logs. Verify the process and destination with the owner and escalate for containment review.','Unexplained overnight transfer from ws-07. Identify the data involved and document whether the transfer was approved.']];
let ci=0,step=0;
function review(){
 const c=cases[ci];
 $$('.event').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===ci)));
 $('#phase').textContent='0'+(step+1)+' / 06   ·   '+phases[step];
 $('#phase').style.setProperty('--done',(step+1)*100/6+'%');
 $('#lab-type').textContent=events[ci][0];
 $('#lab-title').textContent=c[0];$('#lab-detail').textContent=step?c[step]:events[ci][1];
 $('#lab-action').textContent=step===5?'Simulation complete. No system changes were made.':'';
 $('#back').disabled=!step;$('#next').textContent=['Collect evidence →','Analyze logs →','Assess risk →','Plan response →','View report →','Restart case ↻'][step];
 if(motion)$('#lab-detail').animate([{opacity:.3,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:380})
}
$$('.event').forEach((el,i)=>el.onclick=()=>{ci=i;step=0;review()});
$('#next').onclick=()=>{step=(step+1)%6;review()};$('#back').onclick=()=>{step=Math.max(0,step-1);review()};review();
const earth=$('#earth'),ec=earth.getContext('2d'),geo=$('#geo'),surface=$('.visual'),dots=[];
earth.width=earth.height=800;
for(let i=0;i<23040;i++)if(land.charCodeAt(i>>3)&(128>>(i%8))){
 let lon=(i%240-120)*pi/120,lat=(84-Math.floor(i/240)*1.5)*pi/180;
 dots.push([Math.sin(lon)*Math.cos(lat),-Math.sin(lat),Math.cos(lon)*Math.cos(lat)])
}
let angle=-1.28,aim=0,pulse=-1000,stamp=0,visibleEarth=false;
function globe(now){
 const a=angle+scrollY*.001,co=Math.cos(a),si=Math.sin(a);
 ec.clearRect(0,0,800,800);ec.save();ec.translate(400,400);ec.rotate(-.18);
 ec.strokeStyle='#ff566952';ec.lineWidth=1.4;
 for(let k=-3;k<=3;k++){ec.beginPath();ec.ellipse(0,k*84,Math.sqrt(338**2-(k*84)**2),18,0,0,2*pi);ec.stroke()}
 for(let k=1;k<=5;k++){ec.beginPath();ec.ellipse(0,0,338*k/5,338,0,0,2*pi);ec.stroke()}
 ec.fillStyle='#ff475f';for(const [x,y,z] of dots){
 let depth=z*co-x*si;if(depth<0)continue;
 ec.globalAlpha=.24+.59*depth;ec.fillRect(338*(x*co+z*si),338*y,3.7,3.7)}
 ec.globalAlpha=1;
 for(let i=0;i<3;i++){ec.beginPath();ec.arc(0,0,355+i*12,a+i*2,a+i*2+1.44);ec.strokeStyle='#ff385e';ec.lineWidth=2;ec.stroke()}
 let k=(now-pulse)/1050;if(k>=0&&k<1){ec.globalAlpha=1-k;ec.beginPath();ec.arc(0,0,k*396,0,2*pi);ec.lineWidth=6;ec.stroke()}
 ec.restore()
}
surface.addEventListener('pointermove',e=>{if(!motion||e.pointerType!=='mouse')return;const r=surface.getBoundingClientRect();aim=((e.clientX-r.left)/r.width-.5)*2.1;geo.textContent='SIMULATED NETWORK · '+Math.round((angle*180/pi)%360)+'°'});
surface.addEventListener('pointerleave',()=>{aim=0;geo.textContent='NETWORK VIEW'});
surface.onclick=()=>{if(motion){pulse=performance.now();aim+=.7}};
new IntersectionObserver(es=>visibleEarth=es[0].isIntersecting).observe(surface);
function globeTick(t){requestAnimationFrame(globeTick);if(!visibleEarth||(!entered&&!b.classList.contains('landing'))||!motion||document.hidden||t-stamp<33)return;stamp=t;angle+=(-1.28+aim+.53*Math.sin(t/7400)-angle)*.065;globe(t)}
globe(0);requestAnimationFrame(globeTick);
const panels=$$('.skill-grid>.panel'),gal=$('#galaxy canvas'),gc=gal.getContext('2d');
gal.width=1000;gal.height=350;let active=0;
function orbits(){
 gc.clearRect(0,0,1000,350);gc.strokeStyle='#fa365968';for(let i=1;i<=4;i++){gc.beginPath();gc.ellipse(500,175,90*i,33*i,.02,0,pi*2);gc.stroke()}
 for(let i=0;i<260;i++){gc.fillStyle=i%3?'#ff69778a':'#ffffff80';gc.fillRect(i*631%1000,i*i*37%350,2,2)}
 gc.fillStyle='#ff3658';gc.beginPath();gc.arc(500,175,17,0,pi*2);gc.fill()
}
orbits();
panels.forEach((panel,i)=>{
 const btn=document.createElement('button');btn.textContent=panel.querySelector('h3').textContent;
 btn.className='btn';btn.style.setProperty('--x',[21,50,79,79,50,21][i]+'%');btn.style.setProperty('--y',[33,16,33,67,84,67][i]+'%');
 $('#orbits').append(btn);btn.onclick=()=>{panels.forEach((p,j)=>p.classList.toggle('spot',i===j));panel.scrollIntoView({block:'center',behavior:motion?'smooth':'instant'});show(panel);panel.tabIndex=-1;panel.focus({preventScroll:true})}
});
const certs=$$('.cert');for(const key of ['All','IBM','FITA','Cisco','Oracle','Simplilearn','Great Learning','Hackathon']){
 const btn=document.createElement('button');btn.className='btn';btn.textContent=key;btn.setAttribute('aria-pressed',String(key==='All'));
 $('#filters').append(btn);btn.onclick=()=>{$$('#filters button').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));certs.forEach(c=>{c.hidden=key!=='All'&&!c.textContent.toLowerCase().includes(key.toLowerCase());if(!c.hidden)show(c)})}
}

$('#copy').onclick=async()=>{const status=$('#copystatus');try{await navigator.clipboard.writeText('kamaleshmbala@gmail.com');status.textContent='Copied!'}catch{const t=document.createElement('textarea');t.value='kamaleshmbala@gmail.com';document.body.append(t);t.select();let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();status.textContent=ok?'Copied!':'Please select the email above.'}};$('#contact-form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.currentTarget);location.href='mailto:kamaleshmbala@gmail.com?subject='+encodeURIComponent(f.get('subject'))+'&body='+encodeURIComponent('From: '+f.get('sender')+'\n\n'+f.get('message'))};
// Guided tour uses native smooth scrolling, never intercepts ordinary wheel or touch scrolling.
// Run a single presentation from the intro through the contact section.
// Wheel, touch, keyboard and link navigation take back control immediately.
const dock=$('#tour-dock'),start=$('#tour-start'),pause20=$('#tour-pause');
const chapters20=[$('.hero'),...$$('main section[id]')];
const names20=['Home','Explore','About','Journey','Achievements','Skills','Projects','SOC lab','Credentials','Contact'];
let running=false,paused20=false,slot20=0,index20=0,plan20=[],frame20=0,elapsed20=0,prev20=0,origin20=0;
const homeY20=el=>Math.round(scrollY+el.getBoundingClientRect().top);
const clampY20=y=>Math.min(Math.max(0,y),Math.max(0,document.documentElement.scrollHeight-innerHeight));
function stillTop25(el){
 // Ignore the translate/scale used for the entrance animation.
 let y=0;for(let cur=el;cur;cur=cur.offsetParent)y+=cur.offsetTop;
 return y
}
function build20(){
 const head=$('header').offsetHeight;
 const area=Math.max(180,innerHeight-head-94);
 plan20=[];
 chapters20.forEach((el,i)=>{
   const y=i?clampY20(stillTop25(el)-head+16):0;
   const end=clampY20(stillTop25(el)+el.offsetHeight-innerHeight+12);
   const hold=[4600,3850,4200,4200,3750,4200,5250,4400,5900,4800][i];
   let target=i===6?$('.showcase'):i===8&&!gallery23.hidden?gallery23:null;
   let origin=y;
   if(target && target.offsetHeight>0){
     if(i===8&&target.offsetHeight>area)target=deck23; if(i===6&&target.offsetHeight>area)target=$('#coverflow');
     const mid=stillTop25(target)+target.offsetHeight/2;
     let focus=Math.max(y,Math.min(end,Math.round(mid-head-area/2)));
     if(i===6){
       const titleTop=stillTop25(el.querySelector('.section-head'));
       const showcaseBottom=stillTop25(target)+target.offsetHeight;
       const total=showcaseBottom-titleTop;
       if(total<=area-8){
          focus=Math.max(y,Math.round(titleTop-head-(area-total)/2));
          origin=focus;
       }else if(area-target.offsetHeight>40){
          focus=Math.max(y,Math.round(stillTop25(target)-head-30));
       }
     }
     if(focus-y>78){
        plan20.push({top:y,i,hold:3050});
        origin=focus;
     }
   }
   const distance=Math.max(0,end-origin);
   const parts=distance<95?0:Math.ceil(distance/(area*.92));
   plan20.push({top:i===9&&!parts?end:origin,i,hold});
   if(i===6)for(let movie=0;movie<2;movie++)plan20.push({top:origin,i,movie,hold:7400});
   for(let j=1;j<=parts;j++){
      const top=(i===9&&j===parts)?clampY20(1e7):Math.round(origin+distance*j/parts);
      plan20.push({top,i,hold:i===6||i===7?3800:2950});
   }
 })
}
function status20(){
 const item=plan20[slot20];index20=item.i;
 $('#tour-status').textContent=String(index20+1).padStart(2,'0')+' / 10   '+names20[index20];
 pause20.textContent=paused20?'Resume':'Pause';pause20.setAttribute('aria-pressed',String(paused20));
 $('#tour-prev').disabled=slot20===0;$('#tour-next').disabled=slot20===plan20.length-1;
 chapters20.forEach((el,i)=>el.classList.toggle('current20',i===index20));scene21()
}
function stopTour(){
 if(track21>=0)closeReel21();chapter21=-1;if(voice21){window.speechSynthesis?.resume();window.speechSynthesis?.cancel()};$('#deck21').textContent='Play tour';
 running=false;paused20=false;dock.classList.remove("held25");cancelAnimationFrame(frame20);dock.hidden=true;
 start.textContent='Play tour';b.classList.remove('tour20');
 chapters20.forEach(el=>el.classList.remove('current20'))
}
function go20(k){
 cancelAnimationFrame(frame20);
 if(k>=plan20.length){stopTour();return}
 slot20=Math.max(0,k);prev20=0;elapsed20=0;origin20=scrollY;status20();
 frame20=requestAnimationFrame(loop20)
}
function loop20(t){
 if(!running||paused20)return;
 if(prev20)elapsed20+=Math.min(116,t-prev20)*speed21;prev20=t;
 const item=plan20[slot20],dy=item.top-origin20;
 const duration=Math.abs(dy)<3?0:Math.min(1630,880+Math.abs(dy)*.64);
 const k=duration?Math.min(1,elapsed20/duration):1;
 const eased=k*k*k*(10+k*(-15+6*k));
 if(elapsed20<=duration+95)window.scrollTo({top:origin20+dy*eased,behavior:'instant'});
 const fraction=Math.min(1,elapsed20/(duration+item.hold));
 progress26(fraction);$('#tour-line').style.transform='scaleX('+((slot20+fraction)/plan20.length)+')';
 if(fraction>=1){go20(slot20+1);return}
 frame20=requestAnimationFrame(loop20)
}
function resetChapters20(){
 if(!ready||!motion)return;
 obs?.disconnect();ready=false;
 for(const el of nodes){clearTimeout(el.finish20);el.classList.remove('settled','arrived');el.classList.add('waiting')}
 for(const group of chapters20){nextByGroup.delete(group);group.classList.remove('chapter-arrived')}
}
function play20(){
 if(!motion||document.hidden||!entered||hub.open)return;
 stopTour();build20();running=true;$('#deck21').textContent='Stop tour';dock.hidden=false;b.classList.add('tour20');start.textContent='Stop tour';
 go20(0)
}
function pauseTour20(){
 paused20=!paused20;pause20.textContent=paused20?'Resume':'Pause';pause20.setAttribute('aria-pressed',String(paused20));if(track21>=0){if(paused20)reel21.pause();else reel21.play().catch(()=>{})}if(voice21){if(paused20)speechSynthesis.pause();else speechSynthesis.resume()}cancelAnimationFrame(frame20);prev20=0;
 dock.classList.toggle("held25",paused20);if(!paused20)frame20=requestAnimationFrame(loop20)
}
start.onclick=()=>{if(running){stopTour();return}resetChapters20();initReveal();play20()};
pause20.onclick=pauseTour20;
$('#tour-close').onclick=stopTour;
function jump20(dir){
 const stay=paused20;go20(slot20+dir);
 if(stay&&running){window.scrollTo({top:plan20[slot20].top,behavior:'instant'});origin20=plan20[slot20].top}
}
$('#tour-prev').onclick=()=>jump20(-1);$('#tour-next').onclick=()=>jump20(1);
for(const type of ['wheel','touchstart','pointerdown','keydown'])addEventListener(type,e=>{
 if(!running)return;
 if(e.key==='Escape'||type==='wheel'){stopTour();return}
 if(dock.contains(e.target)||options21.contains(e.target)||e.target.closest?.('#settings21')||start.contains(e.target))return;
 stopTour()
},{passive:true,capture:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&running&&!paused20)pauseTour20()});
let width20=innerWidth,height20=innerHeight;
addEventListener('resize',()=>{
 if(running&&(Math.abs(width20-innerWidth)>12||Math.abs(height20-innerHeight)>140))stopTour();
 width20=innerWidth;height20=innerHeight
});
const canvas=$('#embers'), ctx=canvas.getContext('2d');let vw=0,vh=0,points=[],lastPaint=0,frame=0;
function resizeParticles(){vw=innerWidth;vh=innerHeight;const d=Math.min(devicePixelRatio||1,1.25);canvas.width=Math.round(vw*d);canvas.height=Math.round(vh*d);ctx.setTransform(d,0,0,d,0,0);points=Array.from({length:vw<600?22:46},(_,i)=>({x:Math.random()*vw,y:Math.random()*vh,r:.7+Math.random()*1.2,v:5+Math.random()*13,p:Math.random()*6.28}))}
function animate(t){frame=requestAnimationFrame(animate);if(!motion||!entered||document.hidden||b.classList.contains('opening'))return;const dt=Math.min(70,t-lastPaint);if(dt<32)return;lastPaint=t;ctx.clearRect(0,0,vw,vh);for(const p of points){p.y-=p.v*dt/1000;if(b.classList.contains('pointer-active')&&pointer){const dx=pointer.x-p.x,dy=pointer.y-p.y,d=Math.hypot(dx,dy);if(d>5&&d<135){p.x+=dx*(1-d/135)*.009;p.y+=dy*(1-d/135)*.009}}if(p.y<0){p.y=vh;p.x=Math.random()*vw}ctx.fillStyle='rgba(255,75,100,'+(.23+.15*Math.sin(t/1600+p.p))+')';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()}}
resizeParticles();addEventListener('resize',resizeParticles,{passive:true});frame=requestAnimationFrame(animate);document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(frame);else{lastPaint=performance.now();frame=requestAnimationFrame(animate)}});

let pointer=null;const fine=matchMedia('(hover:hover) and (pointer:fine)');const light=$('#pointer-light'),ring=$('#cyber-pointer');let px=0,py=0,txp=0,typ=0,pr=0,card=null,rect=null;
function canPointer(){return fine.matches&&motion&&entered&&!document.hidden&&!b.classList.contains('opening')}
function resetCard(){if(card){card.classList.remove('pointer-over');['--tilt-x','--tilt-y','--portrait-x','--portrait-y','--back-x','--back-y'].forEach(k=>card.style.removeProperty(k))}card=null;rect=null}
function clearPointer(){resetCard();b.classList.remove('pointer-active');pointer=null;cancelAnimationFrame(pr);pr=0}
function pointerFrame(){pr=0;if(!canPointer()||!pointer){clearPointer();return}px+=(txp-px)*.23;py+=(typ-py)*.23;light.style.transform=`translate3d(${px}px,${py}px,0)`;ring.style.transform=`translate3d(${px}px,${py}px,0)`;if(card&&rect){const x=Math.max(0,Math.min(1,(px-rect.left)/Math.max(rect.width,1))),y=Math.max(0,Math.min(1,(py-rect.top)/Math.max(rect.height,1)));card.style.setProperty('--px',x*100+'%');card.style.setProperty('--py',y*100+'%');card.style.setProperty('--tilt-x',(0.5-y)*5+'deg');card.style.setProperty('--tilt-y',(x-.5)*5+'deg');card.style.setProperty('--portrait-x',(x-.5)*12+'px');card.style.setProperty('--portrait-y',(y-.5)*10+'px');card.style.setProperty('--back-x',(x-.5)*-10+'px');card.style.setProperty('--back-y',(y-.5)*-8+'px')};if(Math.abs(txp-px)+Math.abs(typ-py)>.15)pr=requestAnimationFrame(pointerFrame)}
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!canPointer())return;txp=e.clientX;typ=e.clientY;if(!pointer){px=txp;py=typ}pointer={x:txp,y:typ};b.classList.add('pointer-active');const next=e.target.closest?.('[data-reactive]')||null;if(next!==card){resetCard();card=next;if(card){rect=card.getBoundingClientRect();card.classList.add('pointer-over')}}ring.classList.toggle('over-control',!!e.target.closest?.('a,button,input,textarea'));if(!pr)pr=requestAnimationFrame(pointerFrame)},{passive:true});document.documentElement.addEventListener('pointerleave',clearPointer);addEventListener('blur',clearPointer);addEventListener('scroll',resetCard,{passive:true});addEventListener('resize',resetCard,{passive:true});toggle.addEventListener('click',clearPointer);fine.addEventListener?.('change',clearPointer);reduced.addEventListener?.('change',clearPointer);document.addEventListener('visibilitychange',clearPointer);$('#replay-intro').addEventListener('click',clearPointer);$('#profiles-open').addEventListener('click',clearPointer);

// Chapter motion and interactive project walkthroughs
const ink=['M12 38V16h22m28 0h22v22M12 58v22h22m28 0h22V58M48 24a13 13 0 1 0 .01 0M24 69Q48 38 72 69M18 46H78','M8 72H30V51H55V30H83M8 58L40 26l10 9L80 9M60 9H80V29','M47 12L81 32V67L47 84L13 67V32ZM13 32L47 49L81 32M47 49V84M30 22L64 40V57L47 67L30 57V40L64 22','M6 25H40L50 35H88V77H6ZM15 25V15H82V35M36 45L25 55L36 65M57 45L68 55L57 65M51 43L43 67','M9 12H85V65H60M33 65H9ZM20 25H73M20 34H43M46 42a14 14 0 1 0 .1 0M35 65L30 87L46 78L61 87L56 65'];
function art(path,cls,box){return '<svg aria-hidden="true" class="'+cls+'" viewBox="'+box+'" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path pathLength="100" d="'+path+'"/><path pathLength="100" d="'+path+'"/></svg>'}
$$('.episode').forEach((el,i)=>el.insertAdjacentHTML('afterbegin',art(ink[i],'line-art','0 0 96 96')));
const orbitPath='M-26 345C20 430 716 194 626 161C521 115 68 252 -26 345Z';
$('.visual').insertAdjacentHTML('afterbegin',art(orbitPath,'orbit-line','0 0 600 600'));
$('.hero').insertAdjacentHTML('afterbegin',art('M0 66H200L232 98H420L468 50H730L799 119H1010M0 80H193L225 112H431L479 64H710M1100 650H1300L1380 570H1600M1100 664H1310L1390 584H1600M0 590H115L180 655H560L620 595H775M0 604H110L175 669H569L629 609H750','circuit-line','0 0 1600 720'));
$('.circuit-line').setAttribute('preserveAspectRatio','none');
const heroTitle=$('.hero h1');
heroTitle.innerHTML='<strong>BALA</strong> <strong>KAMALESH M.</strong>';
$$('.section-head h2,.finale').forEach(heading=>{
 const walk=document.createTreeWalker(heading,NodeFilter.SHOW_TEXT);let list=[],node,count=0;
 while(node=walk.nextNode())list.push(node);
 for(const txt of list){const frag=document.createDocumentFragment();for(const word of txt.data.split(/(\s+)/)){
 if(!word.trim()){frag.append(word);continue}
 let wrap=document.createElement('span');wrap.className='word17';wrap.textContent=word;wrap.style.setProperty('--i',count++);frag.append(wrap)}
 txt.replaceWith(frag)}
});
const walks=[
 [['Capture','Scapy collects traffic for analysis.'],['Detect','Rules flag unusual network activity.'],['Correlate','Related events are grouped and assigned a risk score.'],['Review','The analyst reviews the evidence and decides how to respond.']],
 [['Collect','Read SSH authentication events from the Linux journal.'],['Group','Group failed attempts by source within a time window.'],['Detect','Flag a repeated failure pattern when it reaches the configured threshold.'],['Report','Record a JSON incident and export a CSV for review.']]
];
$$('.project').forEach((el,i)=>{
 const demo=document.createElement('div');demo.className='flow17';
 demo.innerHTML='<div class="run17"><span>ILLUSTRATIVE WORKFLOW</span><button type="button">Play steps ▷</button></div><div class="rail17"></div><p aria-live="polite"></p>';
 el.querySelector('.body').append(demo);
 const rail=demo.querySelector('.rail17'),play=demo.querySelector('button'),desc=demo.querySelector('p');
 let current=0,tm=0;
 function stop(){clearTimeout(tm);tm=0;play.textContent='Play steps ▷'}
 function change(k){current=k;rail.style.setProperty('--progress',k/3*75+'%');Array.from(rail.children).forEach((btn,j)=>{btn.classList.toggle('past',j<k);btn.setAttribute('aria-pressed',String(j===k))});desc.textContent=walks[i][k][1];if(motion&&entered)desc.animate([{opacity:.2,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:380})}
 walks[i].forEach(([name],k)=>{const btn=document.createElement('button');btn.textContent=name;btn.onclick=()=>{stop();change(k)};rail.append(btn)});
 function advance(){if(current===3||!motion){stop();return}change(current+1);if(current===3)stop();else tm=setTimeout(advance,2500)}
 play.onclick=()=>{if(!motion){change((current+1)%4);return}if(tm){stop();return}if(current===3)change(0);play.textContent='Pause Ⅱ';tm=setTimeout(advance,1900)};
 toggle.addEventListener('click',stop);change(0)
});
const phaseBar=document.createElement('div');phaseBar.className='phase17';phaseBar.setAttribute('aria-label','Investigation stages');$('#phase').after(phaseBar);
phases.forEach((name,k)=>{const btn=document.createElement('button');btn.title=name;btn.setAttribute('aria-label',name);btn.textContent='0'+(k+1);btn.onclick=()=>{step=k;review()};phaseBar.append(btn)});
function stages(){Array.from(phaseBar.children).forEach((btn,k)=>{btn.setAttribute('aria-pressed',String(step===k));btn.classList.toggle('past',k<step)})}
new MutationObserver(stages).observe($('#phase'),{childList:true});stages();
const watched=$$('.hero,.project,.cover,.timeline,.about-visual,.episode,#galaxy,#contact');
if('IntersectionObserver'in window){const watcher=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('onstage17',e.isIntersecting)),{threshold:.01});watched.forEach(el=>watcher.observe(el))}
document.addEventListener('pointerdown',e=>{
 const target=e.target.closest('button,.btn,.episode');if(!motion||!target||!opening.hidden)return;
 const pulse=document.createElement('div');pulse.className='touch17';pulse.style.left=e.clientX+'px';pulse.style.top=e.clientY+'px';b.append(pulse);setTimeout(()=>pulse.remove(),650)
},{passive:true});

// Offline views use the same verified resume and local media in both builds.
const hub=$('#hub18'),view=$('#view18'),source18=$('#media18').content;
const file18=id=>source18.querySelector('#'+id).getAttribute('href');
const titles18=['Security Operations and Management','System and Network Security','Cybersecurity Fundamentals','Master Program in Ethical Hacking & Cyber Security','Programming with Python 3.X','Bala Kamalesh M • Resume',"OCI 2025 Certified AI Foundations Associate","Introduction to Kali Linux Basics","Cyber Forensics","SkillQuest \u2013 Generative AI Literacy","Ethical Hacking & Cyber Security Internship","TraceForge Project Completion","National Level Hackathon"];
const projectNames=['Cyber Sentinel X','TraceForge'];
const answers18={
 whoami:'Bala Kamalesh M is a B.Tech CSE graduate in Chennai seeking entry-level SOC, cybersecurity, NOC and IT support roles.',
 skills:'Python, Linux, Scapy, Flask and SQLite in projects. Networking, SIEM, EDR, incident response and NOC fundamentals.',
 projects:'Cyber Sentinel X monitors network activity and prioritizes alerts. TraceForge correlates Linux authentication events and creates incident records.',
 experience:'Three-month cybersecurity internship at FITA Academy, Chennai, completed in November 2026. Bala developed and tested TraceForge using live and synthetic authentication events.',
 education:'B.Tech in Computer Science and Engineering (Cybersecurity), Kalasalingam Academy of Research and Education, 2022–2026.',
 certifications:'Training includes FITA Academy and IBM SkillsBuild. Browse Credentials for the original documents and verification links.',
 contact:'kamaleshmbala@gmail.com  ·  linkedin.com/in/bala-kamalesh  ·  github.com/Bala09777',
 sentinel:'Cyber Sentinel X combines five network flow fields with rules, behaviour analysis and event correlation. The resume reports 19 tests passed during Premium V3 integration.',
 traceforge:'TraceForge groups repeated SSH failures by time window and event threshold. Testing produced 8 incident records from 16 labelled events, with 55 tests passed.',
 availability:'Open to entry-level positions. Contact Bala directly to confirm start dates and work arrangements.',
 hire:'Bala can demonstrate network monitoring and Linux log analysis through two working projects. Both include documented tests and recorded walkthroughs.'
};
function button18(label,key){return '<button class="btn" data-open18="'+key+'">'+label+'</button>'}
function recruiter18(){
 return '<div class="bio18"><img alt="Bala Kamalesh M" src="'+$('.story-photo').src+'"><div><div class="ey18">CHENNAI  /  OPEN TO WORK</div><h2>Bala Kamalesh M</h2><p>Entry-level cybersecurity &amp; IT operations<br>SOC · NOC · Network support</p></div></div>'+
 '<div class="stats18"><div><b>3 months</b>FITA Academy internship</div><div><b>2 projects</b>Network &amp; log analysis</div><div><b>74 tests</b>Reported across projects</div></div>'+
 '<p>B.Tech CSE (Cybersecurity), 2026. I built a network monitoring platform and a Linux authentication monitor. My project work covers log correlation, risk scoring and incident reporting.</p>'+
 '<div class="buttons18">'+button18('Preview resume','pdf5')+'<a class="btn primary" href="'+file18('pdf5')+'" download="Bala_Kamalesh_Resume.pdf">Download CV ↓</a><a class="btn" href="mailto:kamaleshmbala@gmail.com">Email Bala ↗︎</a></div>'+
 '<div class="films18">'+projectNames.map((n,i)=>'<button data-open18="film'+i+'"><img alt="" src="'+file18('poster'+i)+'"><span>▷ &nbsp;'+n+'</span></button>').join('')+'</div>'
}
function renderHub(key){
 stopTour();if(dialog.open){dialog.close();b.classList.remove('opening')}
 if(!key.startsWith('pdf'))hub.classList.remove('wide23');view.replaceChildren();let label='Recruiter overview';
 if(['interview','card','training','arch0','arch1'].includes(key))label=explore21(key);else if(key==='recruit')view.innerHTML=recruiter18();
 else if(key.startsWith('pdf')){
 const i=Number(key.slice(3)),picture=i===8||i===12,paired=i===10||i===11;
 label=i===5?'Resume':i===12?'Participation':'Certificate';
 const src=file18(i===11?'pdf10':key),preview=picture?src:file18('sheet'+i);
 const filename=(paired?'FITA_Internship_and_TraceForge':i===5?'Bala_Kamalesh_Resume':titles18[i].replace(/[^a-zA-Z0-9]+/g,'_'))+(picture?'.jpeg':'.pdf');
 view.innerHTML='<div class="buttons18"><h3>'+titles18[i]+'</h3><a class="btn" href="'+src+'" download="'+filename+'">'+(paired?'Original PDF · 2 pages':picture?'Original JPEG':'Original PDF')+' ↓</a></div>'+(paired?'<div class="buttons18 pair22">'+button18('1 · Internship','pdf10')+button18('2 · TraceForge','pdf11')+'</div>':'')+'<img class="sheet18" alt="'+titles18[i]+'" src="'+preview+'">';
 tools23(i);if(paired)$$('.pair22 button')[i-10].setAttribute('aria-pressed','true');
 }else if(key.startsWith('film')){
 let i=Number(key.slice(-1));label='Project recording';
 view.innerHTML='<h2>'+projectNames[i]+'</h2><p>'+['Network overview, asset inventory, event analysis and reporting.','Linux authentication monitoring, event review and investigation tools.'][i]+'</p><video controls playsinline muted preload="metadata" poster="'+file18('poster'+i)+'" src="'+file18(key)+'"></video><div class="buttons18"><small>Original dashboard excerpt · Silent</small>'+button18('Watch '+projectNames[1-i],'film'+(1-i))+'</div>';
 view.querySelector('video').play().catch(()=>{})
 }else{
 const term=key==='terminal';label=term?'Portfolio terminal':'Ask about Bala';
 view.innerHTML='<h2>'+label+'</h2><p>'+(term?'Local simulation · Type help for commands.':'Offline guide · Answers come from a fixed set of resume and project notes.')+'</p><div class="chips18"></div><div id="history18" role="log" aria-live="polite"></div><form id="query18"><span>'+(term?'$':'?')+'</span><input aria-label="Question or command" autocomplete="off" maxlength="240" placeholder="'+(term?'Enter a command':'Ask about experience or projects')+'"><button class="btn">Enter ↵</button></form>';
 const log=$('#history18'),input=$('#query18 input');
 function reply(text){
 let q=text.trim().toLowerCase();if(!q)return;input.value='';
 if(!term)q=[['traceforge',/trace|ssh/],['sentinel',/sentinel|csx/],['experience',/intern|experience|fita/],['skills',/skill|tool|python/],['projects',/project/],['certifications',/cert|credential/],['education',/educ|degree|college/],['contact',/contact|mail|linkedin/],['availability',/avail|start|job/],['hire',/hire|why/],['resume',/resume|cv/],['whoami',/who|about|intro/]].find(x=>x[1].test(q))?.[0]||'unknown';
 if(q==='clear'){log.replaceChildren();return}
 if(q==='resume'){renderHub('pdf5');return}
 const entry=document.createElement('p'),title=document.createElement('b');title.textContent=(term?'$ ':'')+text;
 entry.append(title,document.createElement('br'),q==='help'?Object.keys(answers18).join(' · ')+' · resume · clear':Object.hasOwn(answers18,q)?answers18[q]:'Try skills, projects, experience, resume or contact.');
 log.append(entry);log.scrollTop=log.scrollHeight
 }
 for(const q of (term?['help','whoami','skills','projects','resume','clear']:['Who is Bala?','Internship','Projects','TraceForge','Cyber Sentinel X','Contact'])){
 let btn=document.createElement('button');btn.textContent=q;btn.onclick=()=>reply(q);$('.chips18').append(btn)}
 $('#query18').onsubmit=e=>{e.preventDefault();reply(input.value)};reply(term?'help':'Who is Bala?')
 }
 $('#heading18').textContent=label;$$('#tabs18 button').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.open18===key)));
 if(!hub.open)hub.showModal();hub.scrollTop=0;view.scrollTop=0;
 if(motion)view.animate([{opacity:.3,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:300});
 if(key==='terminal')$('#query18 input').focus()
}
document.addEventListener('click',e=>{const target=e.target.closest('[data-open18]');if(target)renderHub(target.dataset.open18)});
$('#dismiss18').onclick=()=>hub.close();hub.addEventListener('close',()=>view.replaceChildren());
$('.profile-choice[data-dest="about"]').onclick=()=>renderHub('recruit');
$$('.project').forEach((el,i)=>{el.querySelector('.body h3').insertAdjacentHTML('afterend',button18('▷  Watch project demo','film'+i))});
certs.filter(c=>c.dataset.doc).forEach(card=>{const k=+card.dataset.doc;card.insertAdjacentHTML('afterbegin','<button class="paper18" data-open18="pdf'+k+'" aria-label="Preview '+titles18[k]+'"><img loading="lazy" src="'+file18((k===8||k===12?'pdf':'sheet')+k)+'" alt=""><span>View '+(k===8||k===12?'image':'PDF')+' ↗︎</span></button>');
 if(k===2)card.insertAdjacentHTML('beforeend','<a class="link" href="https://www.credly.com/badges/c46eeec1-e13a-4e25-8bc7-9afaad14fce1" target="_blank" rel="noopener">Verify credential ↗︎</a>')
});
// The dashboard reflects only the four labelled sample scenarios.
const summaries18=[['dev-01','16 failures','Medium','09:42'],['build-02','9 failures → success','High','10:21'],['Branch gateway','188 ms latency','Moderate','11:05'],['ws-07','480 MB sent','High','02:10']];
function update18(){
 const data=summaries18[ci];$('#dash18').innerHTML=['Asset','Observation','Priority','Time · UTC'].map((v,i)=>'<div><small>'+v+'</small><b>'+data[i]+'</b></div>').join('');
 $('#sample18').textContent=cases[ci][1];$('#out18').hidden=step!==5
}
$('#out18').onclick=()=>{
 const report=['PORTFOLIO SIMULATION • No live data',cases[ci][0],...phases.slice(1).map((name,i)=>name+'\n'+cases[ci][i+1])].join('\n\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([report],{type:'text/plain'}));a.download='Sample_Incident_0'+(ci+1)+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
};
new MutationObserver(update18).observe($('#phase'),{childList:true});update18();
// Project evidence for each skill node.
const examples18=['Cyber Sentinel X combines rules, behaviour analysis and event correlation.','Foundation • Review the sample alerts in the SOC lab to see how evidence changes priority.','Cyber Sentinel X processes source and destination IPs, ports and protocol.','Foundation • The network latency case compares packet loss with link utilization.','Python and Flask power the web dashboard. SQLite stores security records.','TraceForge reads Linux journal events. Cyber Sentinel X uses Scapy for packet capture.'];
panels.forEach((panel,i)=>{const a=document.createElement('a');a.className='proof18';a.href=['#case-csx','#lab','#case-csx','#lab','#case-csx','#case-trace'][i];a.textContent=examples18[i]+' ↗︎';panel.append(a)});
let spin18=0;const orbitBtns=$$('#orbits button'),orbitRoot=$('#orbits');
function rotate18(t){
 requestAnimationFrame(rotate18);
 if(!motion||!entered||hub.open||!$('#galaxy').classList.contains('onstage17')||innerWidth<760||orbitRoot.matches(':hover,:focus-within')||document.hidden)return;
 spin18+=.002;orbitBtns.forEach((btn,i)=>{const angle=i*pi/3+spin18-5*pi/6,z=Math.sin(angle);
 btn.style.left=50+Math.cos(angle)*34+'%';btn.style.top=50+z*35+'%';btn.style.scale=String(1+z*.105);btn.style.zIndex=String(10+Math.round(z*5))})
}
function resetOrbit18(){if(innerWidth<760||!motion)orbitBtns.forEach(btn=>['left','top','scale','z-index'].forEach(k=>btn.style.removeProperty(k)))}
addEventListener('resize',resetOrbit18);toggle.addEventListener('click',resetOrbit18);requestAnimationFrame(rotate18);

$('#fast18').onclick=()=>{if(!closing){showProfiles();renderHub('recruit')}};
$$('.tags,.lab-options,#dash18').forEach(row=>Array.from(row.children).forEach((el,i)=>el.style.setProperty('--tag20',i)));
// Presentation, summaries and local interactive views
const stage21=$('#screen21'), reel21=$('#reel21'), options21=$('#controls21');
let speed21=1,voice21=false,ambient21=false,lang21=false,track21=-1,chapter21=-1;
const notes21=[
 ['I build tools to monitor network traffic and investigate authentication events.','நான் நெட்வொர்க் போக்குவரத்தையும் உள்நுழைவு நிகழ்வுகளையும் ஆய்வு செய்யும் கருவிகளை உருவாக்குகிறேன்.'],
 ['Choose any chapter or continue with the guided tour.','விரும்பிய பகுதியைத் தேர்வு செய்யலாம் அல்லது சுற்றுப்பயணத்தைத் தொடரலாம்.'],
 ['I am a computer science graduate looking for my first role in security operations or IT support.','கணினி அறிவியல் பட்டதாரியான நான் பாதுகாப்புக் கண்காணிப்பு அல்லது தொழில்நுட்ப ஆதரவுப் பணியைத் தேடுகிறேன்.'],
 ['I built TraceForge during my three-month internship at FITA Academy in Chennai.','சென்னை FITA Academy நிறுவனத்தில் மூன்று மாதப் பயிற்சியின்போது TraceForge உருவாக்கினேன்.'],
 ['Across my two projects I recorded 74 passing automated tests.','எனது இரண்டு திட்டங்களிலும் மொத்தம் 74 தானியங்கிச் சோதனைகள் வெற்றி பெற்றன.'],
 ['I use Python and Linux to collect events, correlate logs and document findings.','Python மற்றும் Linux மூலம் பதிவுகளைச் சேகரித்து, தொடர்புடைய நிகழ்வுகளைக் கண்டறிந்து அறிக்கையிடுகிறேன்.'],
 ['Cyber Sentinel X monitors network flows. TraceForge examines Linux authentication logs.','Cyber Sentinel X நெட்வொர்க் போக்குவரத்தை கண்காணிக்கிறது. TraceForge உள்நுழைவுப் பதிவுகளை ஆய்வு செய்கிறது.'],
 ['In this simulation, inspect the evidence and assess the alert before choosing a response.','இந்த மாதிரிப் பயிற்சியில் ஆதாரங்களை ஆராய்ந்து எச்சரிக்கையின் தீவிரத்தை மதிப்பிடலாம்.'],
 ['My training covers security operations, network defense and Python programming.','பாதுகாப்புச் செயல்பாடுகள், நெட்வொர்க் பாதுகாப்பு மற்றும் Python நிரலாக்கத்தில் பயிற்சி பெற்றுள்ளேன்.'],
 ['Thank you for visiting. Download my resume or get in touch by email.','பார்வையிட்டதற்கு நன்றி. என் சுயவிவரத்தைப் பதிவிறக்கலாம் அல்லது மின்னஞ்சலில் தொடர்பு கொள்ளலாம்.']
];
const ta21=['முகப்பு','பகுதிகள்','என்னைப் பற்றி','என் பயணம்','சாதனைகள்','திறன்கள்','திட்டங்கள்','பயிற்சி','சான்றிதழ்கள்','தொடர்பு'];
const original21=[$('.hero p.intro'),...chapters20.slice(1).map(el=>el.querySelector('.section-head>p')||el.querySelector('.panel p')||el.querySelector('p.muted'))];
const copy21=original21.map(el=>el?.innerHTML);
function language21(){
 document.documentElement.lang=lang21?'ta':'en';b.classList.toggle('tamil21',lang21);
 chapters20.forEach((el,i)=>{
  const p=original21[i];
  if(p)p.innerHTML=lang21?notes21[i][1]:copy21[i];
  const h=el.querySelector('.eyebrow,.hero-index');if(h){h.dataset.eng??=h.textContent;h.textContent=lang21?ta21[i]:h.dataset.eng}
 });
 $$('#navlinks a[href^="#"]').forEach(a=>{const idx=chapters20.findIndex(el=>el.id===a.hash.slice(1));a.dataset.eng??=a.textContent;a.textContent=lang21?ta21[Math.max(idx,0)]:a.dataset.eng});
 $('#language21').textContent=lang21?'English':'தமிழ்';
 if(running){build20();slot20=Math.min(slot20,plan20.length-1);go20(slot20)}
}
function speak21(i){
 if(!voice21||!window.speechSynthesis||paused20)return;
 speechSynthesis.cancel();const line=new SpeechSynthesisUtterance(notes21[i][Number(lang21)]);line.lang=lang21?'ta-IN':'en-IN';line.rate=.98;
 line.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))$('#voice21').textContent='Voice unavailable'};
 speechSynthesis.speak(line)
}
function ping21(hz){
 if(!ambient21||!sound)return;
 const node=sound.createOscillator(),amp=sound.createGain(),now=sound.currentTime;
 node.frequency.value=hz;amp.gain.setValueAtTime(.026,now);amp.gain.exponentialRampToValueAtTime(.0001,now+.46);node.connect(amp);amp.connect(sound.destination);node.start();node.stop(now+.48)
}
function closeReel21(){
 stage21.hidden=true;reel21.pause();reel21.removeAttribute('src');reel21.load();track21=-1
}
function scene21(){
 const k=plan20[slot20].movie;
 if(k!==undefined){
  track21=k;stage21.hidden=false;reelEntry25();$('#title21').textContent=projectNames[k];$('#caption21').textContent=k?'Linux event review  /  TraceForge':'Live flow overview  /  Cyber Sentinel X';
  reel21.poster=file18('poster'+k);reel21.src=file18('film'+k);reel21.playbackRate=speed21;reel21.muted=true;
  reel21.currentTime=k?6:4;if(!paused20)reel21.play().catch(()=>{});
  $('#tour-status').textContent='07 / 10   Demo 0'+(k+1)
 }else if(track21>=0)closeReel21();
 markScene26(k);if(chapter21===index20)return;chapter21=index20;
 ping21(392+index20*22);speak21(index20);
 if(motion){
  const el=chapters20[index20];
  if(index20)passLight25();
  const dust21=$('#dust21');for(let j=0;j<17;j++){
   const star=document.createElement('i');dust21.append(star);
   star.style.left=Math.random()*100+'%';star.style.top=(Math.random()*70+20)+'%';
   star.animate([{opacity:0},{opacity:.7,offset:.35},{opacity:0,transform:'translate(26px,-96px) scale(.2)'}],{duration:900+Math.random()*800}).onfinish=()=>star.remove()
  }
 }
}
function music21(){
 ambient21=!ambient21;
 if(!ambient21)silence();
 else if(!sound||$('#sound').getAttribute('aria-pressed')!=='true')$('#sound').click();
 $('#audio21').textContent=ambient21?'Music on':'Music off'
}
$('#audio21').onclick=music21;
$('#voice21').onclick=()=>{if(!window.speechSynthesis)return;voice21=!voice21;$('#voice21').textContent=voice21?'Voice on':'Voice off';if(voice21)speak21(running?index20:0);else speechSynthesis.cancel()};
if(!window.speechSynthesis)$('#voice21').disabled=true;
$('#speed21').onchange=e=>{speed21=Number(e.target.value);reel21.playbackRate=speed21};
$('#language21').onclick=()=>{lang21=!lang21;language21()};
$('#settings21').onclick=()=>{options21.hidden=!options21.hidden;$('#settings21').setAttribute('aria-expanded',String(!options21.hidden))};
$('#hide21').onclick=()=>$('#settings21').click();
$('#full21').onclick=()=>$('#expand').click();if(!document.fullscreenEnabled)$('#full21').hidden=true;
$('#deck21').onclick=()=>{options21.hidden=true;$('#settings21').setAttribute('aria-expanded','false');if(!running&&motion){resetChapters20();initReveal();play20()}else stopTour()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')options21.hidden=true});
document.addEventListener('click',e=>{if(!options21.contains(e.target)&&!e.target.closest('#settings21,#sound,#expand')){options21.hidden=true;$('#settings21').setAttribute('aria-expanded','false')}if(e.target.closest('button,a'))ping21(520)});
const interviews21=[
 ['Tell me about yourself.','I’m Bala Kamalesh M, a B.Tech CSE graduate in Chennai. I built a network monitoring platform and a Linux authentication monitor. I’m looking for an entry-level role where I can investigate alerts and support users.','நான் பால கமலேஷ். கணினி அறிவியல் பட்டதாரி. நெட்வொர்க் கண்காணிப்புக்கும் உள்நுழைவு ஆய்வுக்கும் இரண்டு திட்டங்களை உருவாக்கியுள்ளேன்.'],
 ['What did you learn during your internship?','During three months at FITA Academy I built TraceForge. I learned to group failed logins by time and source, separate live records from synthetic ones and document incidents in JSON and CSV.','மூன்று மாதப் பயிற்சியில் உள்நுழைவுத் தோல்விகளை நேரம் மற்றும் மூலத்தின் அடிப்படையில் இணைத்து அறிக்கை உருவாக்கக் கற்றேன்.'],
 ['How does Cyber Sentinel X work?','I capture network flow details with Scapy. Rules, behaviour analysis and event correlation identify unusual activity. An analyst can review the risk score, related asset and supporting evidence in the Flask dashboard.','Scapy மூலம் போக்குவரத்து விவரங்களைச் சேகரித்து விதிகளின் அடிப்படையில் மதிப்பிடுகிறேன். Flask திரையில் ஆதாரங்களைப் பார்க்கலாம்.'],
 ['How would you investigate an alert?','I check the timestamp, user, asset and original logs. For repeated login failures, I look for a later success and confirm the activity with the owner. I document the evidence and escalate according to the response plan.','நேரம், பயனர், சாதனம் மற்றும் பதிவுகளைச் சரிபார்ப்பேன். சந்தேகத்திற்குரிய செயல்பாட்டை ஆதாரங்களுடன் மேலதிக ஆய்வுக்கு அனுப்புவேன்.'],
 ['Which tools have you used?','I used Python, Linux, Flask, Scapy and SQLite. My practical work includes packet analysis and log correlation. My SIEM and EDR knowledge is foundational.','Python, Linux, Flask, Scapy, SQLite பயன்படுத்தியுள்ளேன். SIEM, EDR பற்றிய அடிப்படை அறிவு உள்ளது.'],
 ['Why should we hire you?','I can show how I turned log data into evidence, tested detection rules and documented results. I’m ready to learn a team’s tools and follow its escalation procedures.','பதிவுகளை ஆதாரமாக மாற்றி, சோதித்து அறிக்கையிடும் திறனை எனது திட்டங்களில் காட்ட முடியும். குழுவின் நடைமுறைகளைக் கற்கத் தயாராக இருக்கிறேன்.']
];
const paths21=[
 [['Traffic','Network interface','Observe network flow metadata.'],['Capture','Scapy','Extract source and destination addresses, ports and protocol.'],['Detection','Python rules','Evaluate activity against rules and behavioural patterns.'],['Scoring','Risk engine','Prioritize alerts using risk and severity.'],['Context','Threat intelligence','Review asset information and available IP context.'],['Dashboard','Flask + SQLite','Display the event and related evidence for review.'],['Response','Analyst review','Review options and act only with approval.']],
 [['Journal','Linux systemd','Read Linux authentication events from the journal.'],['Parse','Python','Extract the timestamp, account and IP address.'],['Correlate','Time window','Group related attempts and compare counts with the configured threshold.'],['Detect','Pattern checks','Flag activity such as a successful login following repeated failures.'],['Incident','Evidence timeline','Group the relevant records for analyst review.'],['Export','JSON + CSV','Save structured incidents for reporting and further investigation.']]
];
function explore21(key){
 if(key==='interview'){
  view.innerHTML='<h2>Interview me</h2><p>Prepared answers from my projects and internship.</p><div class="question21"></div>';
  for(const [i,item] of interviews21.entries()){
   const el=document.createElement('details');el.open=i===0;el.innerHTML='<summary>0'+(i+1)+' &nbsp; '+item[0]+'</summary><p>'+item[lang21?2:1]+'</p>';el.ontoggle=()=>{if(el.open)for(const other of view.querySelectorAll('details'))if(other!==el)other.open=false};$('.question21').append(el)
  }return 'Interview'
 }
 if(key==='card'){
  const hosted=/^https?:$/.test(location.protocol)&&!['localhost','127.0.0.1'].includes(location.hostname);
  const url=hosted?location.href.split('#')[0]:'https://www.linkedin.com/in/bala-kamalesh';
  const card=['BEGIN:VCARD','VERSION:3.0','N:Kamalesh M;Bala;;;','FN:Bala Kamalesh M','EMAIL:kamaleshmbala@gmail.com','URL:'+url,'END:VCARD',''].join('\r\n');
  const qr=qrcode(0,'M');qr.addData(url);qr.make();
  view.innerHTML='<div class="visit21"><div><span class="ey18">CHENNAI · INDIA</span><h2>Bala Kamalesh M</h2><p>Security operations · Network support</p><a href="mailto:kamaleshmbala@gmail.com">kamaleshmbala@gmail.com</a><p>github.com/Bala09777</p><a class="btn primary" download="Bala_Kamalesh.vcf" href="data:text/vcard;charset=utf-8,'+encodeURIComponent(card)+'">Save contact ↓</a></div><div>'+qr.createSvgTag(5,20)+'<p>Scan for '+(hosted?'portfolio':'LinkedIn')+'</p></div></div>';
  return 'Digital business card'
 }
 if(key==='training')return training21();
 const i=Number(key.slice(-1)),steps=paths21[i];
 view.innerHTML='<h2>'+projectNames[i]+'</h2><p>Conceptual architecture · Select a stage to inspect the workflow.</p><div class="path21"></div><div class="node21" aria-live="polite"></div><div class="buttons18">'+button18('▷ Watch demo','film'+i)+'<button class="btn" id="repo21">Load GitHub stats ↗︎</button></div><p id="remote21"></p>';
 steps.forEach(([name,tool,info],j)=>{
  const btn=document.createElement('button');btn.innerHTML='<small>0'+(j+1)+'</small>'+name;$('.path21').append(btn);
  btn.onclick=()=>{$$('.path21 button').forEach(el=>el.setAttribute('aria-pressed',String(el===btn)));$('.node21').innerHTML='<span class="ey18">'+tool+'</span><h3>'+name+'</h3><p>'+info+'</p>';if(motion)$('.node21').animate([{opacity:.4,translate:'0 6px'},{opacity:1,translate:'none'}],{duration:390})};if(j===0)btn.click()
 });
 $('#repo21').onclick=async()=>{const out=$('#remote21');out.textContent='Checking GitHub…';try{const res=await fetch('https://api.github.com/repos/Bala09777/'+(i?'TraceForge':'cyber-sentinel-x'),{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(6500)});if(!res.ok)throw Error();const data=await res.json();out.textContent=data.stargazers_count+' stars · '+data.forks_count+' forks · Last push '+data.pushed_at.slice(0,10)}catch{out.textContent='Public statistics unavailable. Check the project repository or retry online.'}};
 return 'Architecture'
}
function training21(){
 view.innerHTML='<h2>Investigation desk</h2><p>Simulated evidence · No live monitoring</p><div class="chips18" id="practice21"></div><div id="evidence21"></div>';
 const buttons=['Risk & timeline','Packet review','Phishing check'];
 buttons.forEach((name,i)=>{
 const btn=document.createElement('button');btn.textContent=name;$('#practice21').append(btn);
 btn.onclick=()=>{
  $$('#practice21 button').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));
  const box=$('#evidence21');
  if(i===0){
   box.innerHTML='<div class="risk21"><div id="score21"></div><div><strong>Sample SSH timeline</strong><p>10:19 · Nine login failures<br>10:21 · Login succeeds<br>10:28 · Owner denies access</p><small>Illustrative score only. Toggle the evidence.</small></div></div>'+['Repeated failures +25','Later success +35','Owner denies activity +30'].map((s,k)=>'<label><input type="checkbox" checked value="'+[25,35,30][k]+'"> '+s+'</label>').join('')+'<p>MITRE ATT&amp;CK · Possible T1110 (Brute Force) and T1078 (Valid Accounts). Validate the session before drawing conclusions.</p>';
   const recalc=()=>{let val=$$('#evidence21 input:checked').reduce((a,x)=>a+Number(x.value),0);$('#score21').style.setProperty('--risk',val+'%');$('#score21').innerHTML='<b>'+val+' / 100</b>'};
   box.onchange=recalc;recalc()
  }else{
   box.onchange=null;
   const quiz=i===1?['10.0.0.8:51022 → 192.0.2.25:443 · TCP · 02:10','What can this record establish?',['A TCP flow to destination port 443','Confirmed data theft','A verified safe website'],0,'Flow metadata identifies endpoints and protocol. Review proxy and endpoint logs before classifying the traffic.']:['From payroll@payroll-review.example · Reply to verify@unrelated.example · “Verify your account in ten minutes.”','Which indicators deserve investigation?',['The message mentions payroll','The short deadline and unrelated reply domain','The message is short'],1,'Verify the request through a known contact channel and report the suspicious message.'];
   box.innerHTML='<div class="node21">'+quiz[0]+'</div><h3>'+quiz[1]+'</h3><div class="choices21"></div><p role="status" id="result21"></p>';
   quiz[2].forEach((a,k)=>{const el=document.createElement('button');el.className='btn';el.textContent=a;el.onclick=()=>$('#result21').textContent=(k===quiz[3]?'Correct. ':'Review the evidence again. ')+quiz[4];$('.choices21').append(el)})
  }
 };if(i===0)btn.click()
 });return 'SOC exercises'
}
$$('.project').forEach((el,i)=>el.querySelector('[data-open18]').insertAdjacentHTML('afterend',button18('Architecture ↗︎','arch'+i)));
$('#lab .section-head').insertAdjacentHTML('afterend','<div class="practiceBar21">'+button18('Risk · Packets · Phishing  ↗︎','training')+'</div>');
$('#contact .actions').insertAdjacentHTML('beforeend',button18('Digital card','card'));
const canvas21=$('#map21'),ctx21=canvas21.getContext('2d');
function paint21(){
 const c=ctx21;c.clearRect(0,0,480,200);c.fillStyle='#fc547978';
 for(let i=0;i<land.length*8;i++)if(land.charCodeAt(i>>3)&(128>>(i%8)))c.fillRect(i%240*2,Math.floor(i/240)*2,1.5,1.5);
 const src=[[115,55],[243,43],[381,65],[160,132]][ci];
 c.strokeStyle='#ff476b';c.lineWidth=2;c.beginPath();c.moveTo(...src);c.quadraticCurveTo(263,0,345,95);c.stroke();
 for(const [x,y] of [src,[345,95]]){c.fillStyle='#fff';c.beginPath();c.arc(x,y,5,0,Math.PI*2);c.fill()}
}
new MutationObserver(paint21).observe($('#phase'),{childList:true});paint21();
const details21=$('#sample18').parentElement;details21.after($('#globe21'));
// Static hosting uses the standard email draft form.
// Pointer-responsive constellation follows the hero, while the portrait moves more slowly.
const net21=$('#network-canvas'),pen21=net21.getContext('2d'),hero21=$('.hero');
const nodes21=Array.from({length:46},(_,i)=>({x:((i*179+19)%457)/457,y:((i*71+53)%311)/311}));
let mx21=-1,my21=-1,stamp21=0;
hero21.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){const r=net21.getBoundingClientRect();mx21=e.clientX-r.left;my21=e.clientY-r.top}});
hero21.addEventListener('pointerleave',()=>{mx21=my21=-1});
function drawNet21(now){
 requestAnimationFrame(drawNet21);
 if(!entered||!motion||document.hidden||hub.open||scrollY>innerHeight*1.6||now-stamp21<45)return;
 stamp21=now;
 let w=net21.clientWidth,h=net21.clientHeight;if(!w||!h)return;
 if(net21.width!==w||net21.height!==h){net21.width=w;net21.height=h}
 pen21.clearRect(0,0,w,h);
 const pts=nodes21.slice(0,w>700?46:23).map((p,i)=>[w*p.x+Math.sin(i+now/4000)*18,h*p.y+Math.cos(i+now/5000)*16]);
 if(mx21>0)pts.push([mx21,my21]);
 pts.forEach(([x,y],i)=>{
 pen21.fillStyle='#ff637f9a';pen21.fillRect(x,y,2,2);
 for(let j=0;j<i;j++){const [u,v]=pts[j],d=Math.hypot(x-u,y-v);if(d>164)continue;
 pen21.strokeStyle='rgba(255,73,110,'+(1-d/164)*(x===mx21?.94:.35)+')';pen21.beginPath();pen21.moveTo(x,y);pen21.lineTo(u,v);pen21.stroke()}
 })
}
requestAnimationFrame(drawNet21);
const parallax21=()=>{if(!motion)return;const y=Math.min(scrollY,innerHeight);
 hero21.style.setProperty('--depth21',Math.round(y*.09)+'px');
 hero21.style.setProperty('--lens21',String(1+y/innerHeight*.055))
};
addEventListener('scroll',parallax21,{passive:true});
document.addEventListener('visibilitychange',()=>{if(!sound)return;if(document.hidden)sound.suspend();else if(ambient21)sound.resume().catch(()=>{})});

// Midnight Crimson | ambient motion and navigation
const portrait23=$('.hero .visual');
portrait23.insertAdjacentHTML('afterbegin','<div class="halo23" aria-hidden="true"><i></i><i></i><i></i><em></em></div>');
$('.hero').insertAdjacentHTML('afterbegin','<div class="dawn23" aria-hidden="true"></div>');
const studio23=$('#controls21');
studio23.querySelector('div').insertAdjacentHTML('beforeend','<button id="light23" aria-pressed="true">Glow · High</button><button id="jump23">Chapters</button>');
$('#light23').onclick=e=>{const low=b.classList.toggle('low23');e.currentTarget.textContent=low?'Glow · Soft':'Glow · High';e.currentTarget.setAttribute('aria-pressed',String(!low))};
const jump23=$('#jumpMenu23');
function menu23(){stopTour();studio23.hidden=true;$('#settings21').setAttribute('aria-expanded','false');jump23.showModal()}
$('#jump23').onclick=menu23;
$('#exit23').onclick=()=>jump23.close();
chapters20.forEach((el,i)=>{
 const btn=document.createElement('button');
 btn.innerHTML='<small>'+String(i+1).padStart(2,'0')+'</small> '+names20[i]+'<span>↗︎</span>';
 btn.onclick=()=>{jump23.close();if(i)el.scrollIntoView({behavior:motion?'smooth':'instant'});else window.scrollTo({top:0,behavior:motion?'smooth':'instant'})};
 $('#jumpList23').append(btn)
});
$('#top23').onclick=()=>{stopTour();window.scrollTo({top:0,behavior:motion?'smooth':'instant'})};
addEventListener('scroll',()=>$('#top23').hidden=scrollY<innerHeight*.72,{passive:true});
$('#menu').addEventListener('click',()=>{if(motion&&nav.classList.contains('open'))nav.animate([{opacity:0,translate:'0 -15px'},{opacity:1,translate:'0 0'}],{duration:360,easing:'ease-out'})});
for(const el of $$('.hero .actions .btn,.contact .actions .btn')){
 el.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!motion)return;const r=el.getBoundingClientRect();el.style.transform='translate('+(e.clientX-r.left-r.width/2)*.09+'px,'+(e.clientY-r.top-r.height/2)*.15+'px)'});
 el.addEventListener('pointerleave',()=>el.style.transform='')
}
const links23=$('#contact .actions');
for(const [name,url] of [['LinkedIn','https://www.linkedin.com/in/bala-kamalesh'],['GitHub','https://github.com/Bala09777']]){
 const link=document.createElement('a');link.href=url;link.textContent=name+' ↗︎';link.target='_blank';link.rel='noopener';link.className='btn';links23.append(link)
}
Array.from(links23.children).forEach((el,i)=>el.style.setProperty('--n23',i));
// Recorded project excerpts load only on user interaction
covers.forEach((cover,i)=>{
 const visual=cover.querySelector('.cover-visual');
 const play=document.createElement('button');play.className='movie23';play.dataset.open18='film'+i;
 play.setAttribute('aria-label','Play '+projectNames[i]+' demo');
 const video=document.createElement('video');video.muted=true;video.playsInline=true;video.loop=true;video.preload='none';video.poster=file18('poster'+i);
 play.append(video);play.insertAdjacentHTML('beforeend','<span aria-hidden="true"></span><small>RECORDED DEMO &nbsp; / &nbsp; '+(i?'01:28':'00:56')+'</small>');
 visual.prepend(play);
 play.onpointerenter=e=>{if(!motion||e.pointerType!=='mouse'||!cover.classList.contains('active'))return;if(!video.src)video.src=file18('film'+i);video.play().catch(()=>{})};
 play.onpointerleave=play.onclick=()=>video.pause();
 cover.addEventListener('focusin',()=>{if(idx!==i)select(i)});
 cover.addEventListener('click',e=>{if(!e.target.closest('a,button'))select(i)});
 new IntersectionObserver(es=>{if(!es[0].isIntersecting)video.pause()}).observe(cover)
});
// Layered certificate gallery. The complete grid stays available.
const grid23=$('.cert-grid'),gallery23=$('#gallery23'),deck23=$('#deck23'),caption23=$('#caption23');
let current23=0,items23=[],tiles23=[],showGrid23=false,inside23=false,drag23=null,block23=0;
function arrange23(index){
 const n=items23.length;if(!n)return;
 current23=(index+n)%n;
 tiles23.forEach((el,i)=>{
  let pos=(i-current23+n)%n;if(pos>n/2)pos-=n;
  el.dataset.place=String(pos);el.style.setProperty('--pos',pos);el.style.setProperty('--abs',Math.abs(pos));
  el.tabIndex=pos===0?0:-1;el.setAttribute('aria-hidden',String(pos!==0));
 });
 const info=items23[current23];
 markStrip26();caption23.replaceChildren();
 for(const query of ['.kicker','h3','small','a.link']){
  const node=info.querySelector(query);if(node)caption23.append(node.cloneNode(true))
 }
 $('#total23').textContent=String(current23+1).padStart(2,'0')+' / '+String(n).padStart(2,'0');
 for(const el of $$('#gallery23 .arrow23'))el.disabled=n<2;
 if(motion)caption23.animate([{opacity:.2,translate:'0 7px'},{opacity:1,translate:'none'}],{duration:430})
}
function refresh23(){
 items23=certs.filter(c=>!c.hidden&&c.dataset.doc);deck23.replaceChildren();
 gallery23.hidden=!items23.length||showGrid23;grid23.hidden=!gallery23.hidden;
 $('#view23').textContent=showGrid23?'Carousel view':'Grid view';$('#view23').hidden=!items23.length;
 $('#course23').hidden=!!gallery23.hidden||certs.find(c=>!c.dataset.doc).hidden;
 tiles23=items23.map((card,i)=>{
  const el=document.createElement('button');el.className='tile23';el.type='button';
  const img=card.querySelector('img').cloneNode();img.loading='lazy';el.append(img);
  el.setAttribute('aria-label','Open '+card.querySelector('h3').textContent);
  el.onclick=()=>{if(performance.now()<block23)return;if(i===current23)renderHub('pdf'+card.dataset.doc);else arrange23(i)};
  deck23.append(el);return el
 });
 rebuildStrip26();arrange23(0)
}
$('#filters').addEventListener('click',refresh23);$('#view23').onclick=()=>{showGrid23=!showGrid23;refresh23()};
$('#prev23').onclick=()=>arrange23(current23-1);$('#next23').onclick=()=>arrange23(current23+1);
deck23.onpointerdown=e=>{if(e.button!==0)return;drag23=[e.clientX,e.clientY];e.target.setPointerCapture(e.pointerId)};
deck23.onpointerup=e=>{if(!drag23)return;const dx=e.clientX-drag23[0],dy=e.clientY-drag23[1];drag23=null;if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)){block23=performance.now()+450;arrange23(current23+(dx<0?1:-1))}};
deck23.onpointercancel=()=>drag23=null;
deck23.ondragstart=e=>e.preventDefault();
new IntersectionObserver(es=>inside23=es[0].isIntersecting,{threshold:.33}).observe(gallery23);
setInterval(()=>{if(motion&&inside23&&!document.hidden&&!gallery23.hidden&&!hub.open&&!jump23.open&&!paused20&&!drag23&&!gallery23.matches(':hover,:focus-within')&&items23.length>1)arrange23(current23+1)},4700);
refresh23();
function tools23(i){
 const pic=view.querySelector('.sheet18'),toolbar=document.createElement('div');toolbar.className='tools23';
 const wrap=document.createElement('div');wrap.className='zoom23';pic.before(toolbar,wrap);wrap.append(pic);
 let zoom=1;
 function control(label,fn){const btn=document.createElement('button');btn.textContent=label;btn.onclick=fn;toolbar.append(btn);return btn}
 function scale23(v){zoom=Math.min(3,Math.max(1,v));pic.style.setProperty('--zoom23',zoom);pic.style.width=zoom*100+'%';reset.textContent=Math.round(zoom*100)+'%'}
 const set=items23.some(c=>+c.dataset.doc===i)?items23:certs.filter(c=>c.dataset.doc);
 if(i!==5&&set.length>1){
 const move=d=>{const dest=set[(set.findIndex(c=>+c.dataset.doc===i)+d+set.length)%set.length];if(set===items23)arrange23(set.indexOf(dest));renderHub('pdf'+dest.dataset.doc)};
 control('‹ Prev',()=>move(-1)).id='left23';control('Next ›',()=>move(1)).id='right23'
 }
 control('−',()=>scale23(zoom-.25));const reset=control('100%',()=>scale23(1));control('+',()=>scale23(zoom+.25));
 control(hub.classList.contains('wide23')?'Fit window':'Full screen',e=>{const wide=hub.classList.toggle('wide23');e.currentTarget.textContent=wide?'Fit window':'Full screen';scale23(1)});
 pic.ondblclick=()=>scale23(zoom===1?2:1);
 const verify=certs.find(c=>+c.dataset.doc===i)?.querySelector('a.link');
 if(verify)toolbar.append(verify.cloneNode(true))
}
hub.addEventListener('close',()=>hub.classList.remove('wide23'));
document.addEventListener('keydown',e=>{
 if(e.target.matches('input,select,textarea,[contenteditable]')||e.altKey||e.ctrlKey||e.metaKey)return;
 if(hub.open){if(e.key==='ArrowRight')$('#right23')?.click();if(e.key==='ArrowLeft')$('#left23')?.click();return}
 if(!opening.hidden||dialog.open||jump23.open)return;
 if(e.key.toLowerCase()==='k'){e.preventDefault();menu23()}
 if(inside23&&!gallery23.hidden&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();arrange23(current23+(e.key==='ArrowRight'?1:-1))}
});

// Each glint is drawn from the same small sprite. Size and luminance follow the intro clock.
const flare25=document.createElement('canvas');
flare25.width=512;flare25.height=144;
{
 const c=flare25.getContext('2d');
 c.translate(256,72);
 const lens=(w,h,stops)=>{
   c.save();c.scale(w,h);const grad=c.createRadialGradient(0,0,0,0,0,1);
   for(const [offset,col] of stops)grad.addColorStop(offset,col);
   c.fillStyle=grad;c.fillRect(-1,-1,2,2);c.restore()
 };
 lens(114,72,[[0,'#ff3658aa'],[.36,'#ff36583d'],[1,'#ff365800']]);
 lens(256,3.4,[[0,'#fff6f3'],[.15,'#ff8094ea'],[.54,'#ff365869'],[1,'#ff365800']]);
 lens(18,18,[[0,'#fff6f3'],[.16,'#ffe0e5'],[.45,'#ff445d90'],[1,'#ff365800']]);
 lens(2,29,[[0,'#fff6f3'],[1,'#ff527100']]);
}
function glint25(x,y,w,opacity){
 if(opacity<.005)return;
 g.save();g.globalAlpha=Math.min(1,opacity)*(b.classList.contains('low23')?.24:1);
 g.drawImage(flare25,x-w/2,y-w*.140625,w,w*.28125);g.restore()
}
function orbitLight25(t,ease){
 const entrance=ease(4.5,.86)*(1-ease(11.95,.94));
 if(entrance<=0)return;
 for(const side of [-1,1]){
   const angle=-1.43+(t-4.5)*.27+(side<0?.72:0);
   const radius=R*(side<0?1.09:.94);
   const x=side*radius*Math.cos(angle),y=radius*Math.sin(angle);
   glint25(x,y,R*(side<0?1.32:1.78),entrance*(.52+.42*Math.cos(angle*3.7)));
 }
}
function titleLight25(t,ease,ny,size,ty,fs){
 const k=ease(5.18,1.85),w=Math.min(W*.81,size*7.4);
 glint25((k-.5)*w,ny+size*.39,Math.min(W*.4,345),Math.sin(k*Math.PI)*.93);
 const a=ease(7.49,1.16);
 glint25(fs*10*(a*2-1),ty+fs,Math.min(W*.58,415),Math.sin(a*Math.PI)*.92)
}
// Decorative elements never intercept the pointer or alter the document flow.
function decor25(parent,cls){
 const n=document.createElement('span');n.setAttribute('aria-hidden','true');n.className=cls;parent.append(n);return n
}
decor25($('.hero .visual .halo23'),'horizon25');
decor25($('.hero .dawn23'),'shaft25');
const transition25=decor25($('#dust21'),'pass25');
function passLight25(){
 if(!motion||b.classList.contains('low23'))return;
 transition25.getAnimations().forEach(a=>a.cancel());
 transition25.animate([{opacity:0,transform:'translateY(80vh)'},{opacity:.8,offset:.42},{opacity:0,transform:'translateY(-12vh)'}],{duration:1320/speed21,easing:'cubic-bezier(.44,0,.2,1)'})
}
function reelEntry25(){
 if(!motion)return;
 for(const el of [reel21,$('#title21')]){
  el.animate([{opacity:0,transform:'translateY(10px) scale(.975)'},{opacity:1,transform:'none'}],{duration:860,easing:'cubic-bezier(.16,.8,.22,1)',fill:'backwards',delay:el===reel21?150:0})
 }
}
for(const card of $$('.project,.episode,.stat,.cert,.panel,#gallery23,.cover')){
 if(getComputedStyle(card).position==='static')card.classList.add('anchor25');
 decor25(card,'edge25');
}
for(const h of $$('.section-head h2,#contact h2'))decor25(h,'line25');
const hover25=matchMedia('(hover:hover) and (pointer:fine)');
const cards25=$$('.project,.episode,.stat,.cert,.panel,.cover,#gallery23');
for(const c of cards25){
 let frame=0,px=0;
 c.addEventListener('pointermove',e=>{
  if(!motion||!hover25.matches||b.classList.contains('low23'))return;
  px=e.clientX;if(frame)return;
  frame=requestAnimationFrame(()=>{
   frame=0;const r=c.getBoundingClientRect();
   if(r.width)c.style.setProperty('--spot25',Math.min(100,Math.max(0,(px-r.left)*100/r.width))+'%')
  })
 },{passive:true})
}

// Crimson Signature. The portrait travels along one continuous path from film to page.
function transfer26(fly,x,y,u,v,ratio){
 const dx=u-x,dy=v-y;
 const path=[],falloff=Math.min(innerHeight*.064,Math.abs(dx)*.15);
 for(let i=0;i<=50;i++){
  const t=i/50,s=t*t*t*(10+t*(-15+6*t)),lift=Math.sin(Math.PI*s);
  path.push({transform:'translate3d('+(dx*s)+'px,'+(dy*s-lift*falloff)+'px,0) scale('+(1+(ratio-1)*s+.034*lift)+')',offset:t})
 }
 fly.animate(path,{duration:2100,fill:'both'});
 if(!b.classList.contains('low23')){
   const iris=decor25(b,'bridge26');
   const effect=iris.animate([{transform:'translate3d('+x+'px,'+y+'px,0) scale(.48)',opacity:0},
    {transform:'translate3d('+(x+dx*.5)+'px,'+(y+dy*.5-falloff)+'px,0) scale(1.07)',opacity:.95,offset:.51},
    {transform:'translate3d('+u+'px,'+v+'px,0) scale(1.55)',opacity:0}],{duration:2050,easing:'cubic-bezier(.44,0,.42,1)'});
   effect.onfinish=effect.oncancel=()=>iris.remove()
 }
}
// The camera marks and twin signal arcs use the same clock as the original name reveal.
function intro26(t,ease){
 const k=ease(4.5,1.3)*(1-ease(11.7,1.2));
 if(k<=0)return;
 g.save();g.globalAlpha=k*(b.classList.contains('low23')?.28:.87);
 g.strokeStyle='#ff8094';g.lineWidth=1.4;
 for(let i=0;i<2;i++){
  const r=R*(1.115+i*.085),a=(i?1:-1)*(1.6+t*.53)+i*2;
  g.beginPath();g.arc(0,0,r,a,a+.58*k);g.stroke();
  glint25(r*Math.cos(a+.58*k),r*Math.sin(a+.58*k),R*.72,k*.78)
 }
 if(!portrait){
  const xx=W*.43,yy=H*.15;
  for(const side of [-1,1]){
   g.save();g.translate(xx*side,0);g.scale(-side,1);g.strokeStyle='#ff809482';
   for(const sy of [-1,1]){
    g.beginPath();g.moveTo(0,(yy-16)*sy);g.lineTo(0,yy*sy);g.lineTo(22*k,yy*sy);g.stroke()
   }
   g.restore()
  }
 }
 g.restore()
}
function rebuildStrip26(){
 const strip=$('#filmstrip26');strip.replaceChildren();
 strip.hidden=items23.length<2;
 items23.forEach((c,i)=>{
   const thumb=document.createElement('button');thumb.type='button';
   const title=c.querySelector('h3').textContent,im=c.querySelector('img').cloneNode();
   thumb.title=title;thumb.setAttribute('aria-label','Select '+title);im.alt='';im.loading='lazy';thumb.append(im);
   thumb.onclick=()=>arrange23(i);
   thumb.onkeydown=e=>{
     if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
     e.preventDefault();e.stopPropagation();
     const target=e.key==='Home'?0:e.key==='End'?items23.length-1:i+(e.key==='ArrowRight'?1:-1);
     arrange23(target);strip.children[current23]?.focus({preventScroll:true})
   };
   strip.append(thumb)
 })
}
function markStrip26(){
 const strip=$('#filmstrip26');
 Array.from(strip.children).forEach((x,j)=>{
  x.setAttribute('aria-pressed',String(j===current23));x.tabIndex=j===current23?0:-1
 });
 const el=strip.children[current23];
 if(el&&!strip.hidden&&strip.clientWidth)strip.scrollTo({left:el.offsetLeft+(el.clientWidth-strip.clientWidth)/2,behavior:motion?'smooth':'instant'})
}
// A playable chapter index that follows the same stops as the next/previous buttons.
const nav26=$('#chapters26');
for(const [i,label] of names20.entries()){
 const btn=document.createElement('button');btn.type='button';btn.title=label;
 btn.setAttribute('aria-label','Jump to '+label);
 btn.dataset.label=String(i+1).padStart(2,'0')+'  '+label;
 btn.onclick=()=>{
  const slot=plan20.findIndex(v=>v.i===i);
  if(slot<0)return;
  jump20(slot-slot20)
 };
 nav26.append(btn)
}
function progress26(k){
 if(!running)return;
 const first=plan20.findIndex(p=>p.i===index20),count=plan20.filter(p=>p.i===index20).length;
 nav26.children[index20].style.setProperty('--pct26',((slot20-first+k)/count*100)+'%');
}
function markScene26(movie){
 Array.from(nav26.children).forEach((el,i)=>{
   el.classList.toggle('watched26',i<index20);
   el.setAttribute('aria-current',i===index20?'step':'false')
 });
 progress26(0);
 if(movie!==undefined){
  $('#caption21').textContent=movie?'02   /   LINUX AUTHENTICATION':'01   /   NETWORK MONITORING';
  const row=$('#filmDetails26');row.replaceChildren();
  for(const [i,label] of (movie?['SSH log review','Event correlation','Incident report']:['Packet capture','Risk scoring','Alert review']).entries()){
   let span=document.createElement('span');span.textContent=label;span.style.setProperty('--order26',i);row.append(span)
  }
 }
}
const navProjects26=document.createElement('div');navProjects26.id='choose26';
navProjects26.setAttribute('role','group');navProjects26.setAttribute('aria-label','Select project');
for(const [i,c] of covers.entries()){
 const tab=document.createElement('button');tab.type='button';tab.textContent=projectNames[i];tab.setAttribute('aria-pressed',String(i===idx));
 tab.onclick=()=>{select(i);if(auto)$('#cover-toggle').click()};
 navProjects26.append(tab);
 const body=c.querySelector('.cover-text'),desc=document.createElement('p');
 desc.textContent=i?'Groups repeated SSH failures from Linux logs and exports incidents for review.':'Connects captured network traffic to risk scores, correlated events and alerts.';
 const tags=document.createElement('div');tags.className='tech26';
 for(const txt of (i?['Python','Linux','JSON / CSV']:['Flask','Scapy','SQLite'])){
  const el=document.createElement('small');el.textContent=txt;tags.append(el)
 }
 const link=body.querySelector('a');link.textContent='Case study ↗︎';
 const watch=document.createElement('button');watch.className='play26';watch.dataset.open18='film'+i;
 watch.textContent='Watch demo';
 const row=document.createElement('div');row.className='caseActions26';row.append(watch,link);
 body.append(desc,tags,row)
}
$('.showcase-top').append(navProjects26);
$('#coverflow').addEventListener('keydown',e=>{
 if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
 e.preventDefault();select(idx+(e.key==='ArrowRight'?1:-1));covers[idx].querySelector('.movie23').focus({preventScroll:true})
});
const linkrow26=$('.quick18'), replay26=$('#replay-intro');
replay26.className='';replay26.textContent='↺ Replay intro';linkrow26.append(replay26);
// Narrow luminous bands behind the globe add depth without tinting the photograph.
const orbit26=decor25($('.hero .visual'),'orbit26');
orbit26.innerHTML='<svg viewBox="0 0 600 600" aria-hidden="true" fill="none"><circle cx="300" cy="300" r="288" stroke="#ff80947d" stroke-dasharray="1 9.05" stroke-width="5"/><circle cx="300" cy="300" r="298" stroke="#ff5574a6" stroke-dasharray="62 406.1"/><circle cx="300" cy="300" r="278" stroke="#ff456477" stroke-dasharray="118 318.7"/></svg>';
const arc26=decor25($('.hero .dawn23'),'traces26');
arc26.innerHTML='<svg viewBox="0 0 1600 800" preserveAspectRatio="none" aria-hidden="true" fill="none"><defs><linearGradient id="trace26"><stop stop-color="#ff3658" stop-opacity="0"/><stop offset=".28" stop-color="#ff3658" stop-opacity=".48"/><stop offset=".54" stop-color="#ff3658" stop-opacity=".12"/><stop offset=".82" stop-color="#ff7389"/><stop offset="1" stop-color="#ff3658" stop-opacity="0"/></linearGradient></defs>'+Array.from({length:12},(_,i)=>'<path d="M-130 '+(710+i*8)+' Q390 '+(920-i*10)+' 829 '+(633+i*5)+' T1820 '+(70+22*i)+'" stroke="url(#trace26)" stroke-width="'+(i===6?1.65:.85)+'" opacity="'+(i===6?.9:.31)+'"/>').join('')+'</svg>';
const crest26=decor25($('.portrait-label'),'mark26');
crest26.innerHTML='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3 34 9V19Q34 30 20 37Q6 30 6 19V9Z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m12 20 6 6 10-12" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

function expandLinkedStory(){
 const hash=location.hash;
 if(hash==='#case-csx'||hash==='#case-trace'){
 const story=document.querySelector(hash+' .project-story');
 if(story)story.open=true;
 }
}
window.addEventListener('hashchange',expandLinkedStory);
if(location.hash){expandLinkedStory();enter(location.hash.slice(1))}else playIntro();syncMotion();
})();
