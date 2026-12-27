/* Motion algorithms ported from the approved standalone references.
 * Only decorative DOM is mutated; React owns buttons, selection and routing. */
export function createWorldMotion(root,world,effects){
 const motionAllowed=()=>effects==='Immersive'&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
 const modes=['Shop','For you','Social'];
 let lastMode=-1,lastIndex=-1,frame=0,sliderAnimation=null,ovalAnimation=null,animations=[],stopSignal=()=>{};
 let topFabric,bottomFabric;
 const cancelAnimations=()=>{animations.forEach(a=>a?.cancel());animations=[]};
 const animate=(el,frames,options)=>{if(!el||!motionAllowed())return;const a=el.animate(frames,options);animations.push(a);return a};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const reduced=()=>!motionAllowed();
function silk(svg,small){
const body=svg.querySelector('.wn-body'),clip=svg.querySelector('.wn-clip'),shadow=svg.querySelector('.wn-shadow'),fold=svg.querySelector('.wn-fold-light'),dark=svg.querySelector('.wn-fold-dark');
let state=small?{l:17,r:53,w:0,tilt:0}:{l:6,r:114,w:0,tilt:0},raf=0,targetIndex=0;
const step=small?70:120,offset=small?17:6,width=small?36:108;
function draw(s,phase=0){
state={...s};
let {l,r,w,tilt:a}=s,b=r-l;
const y=small?8:5,h=small?37:54,cy=y+h/2,fy=y+h;
const d=['M',l+2,cy+a*.3,
'C',l-1,y+h*.16+a*.3,l+b*.12,y-2+a*.5,l+b*.29,y+w*.35,
'C',l+b*.45,y+1-w,l+b*.60,y+w*.7,l+b*.76,y+1-w*.4,
'C',r-5,y-a*.4,r+1,y+h*.25-a*.3,r-1,cy-a*.3,
'C',r+1,fy-8-a*.5,r-b*.13,fy+1+w*.4,r-b*.3,fy-w*.7,
'C',l+b*.54,fy-2+w,l+b*.38,fy+2-w*.5,l+b*.22,fy-1+w*.4,
'C',l+5,fy-3+a*.3,l-1,fy-h*.25,l+2,cy+a*.3,'Z'].join(' ');
[body,clip,shadow].forEach(p=>p.setAttribute('d',d));
const f=l+b*(.2+phase*.52),fw=Math.min(small?45:70,b*.35);
fold.setAttribute('d','M '+(f-fw)+' 0 Q '+(f+fw*.4)+' '+cy+' '+(f-fw*.3)+' '+(fy+12)+' L '+(f+fw*.65)+' '+(fy+12)+' Q '+(f+fw*1.25)+' '+cy+' '+(f+fw*.1)+' 0 Z');
dark.setAttribute('d','M '+(f-fw*.6)+' 0 Q '+(f+fw*.45)+' '+cy+' '+(f-fw*.15)+' '+(fy+12)+' L '+(f+fw*.1)+' '+(fy+12)+' Q '+(f+fw*.7)+' '+cy+' '+(f-fw*.25)+' 0 Z');
const intensity=clamp((Math.abs(w)+Math.abs(a))/(small?7:12),0,1);
fold.setAttribute('opacity',intensity*.85);dark.setAttribute('opacity',intensity*.13);
}
function move(next,instant=false){
if(next===targetIndex&&!instant)return;
targetIndex=next;cancelAnimationFrame(raf);
const from={...state},target={l:next*step+offset,r:next*step+offset+width,w:0,tilt:0};
const dir=target.l+target.r>=from.l+from.r?1:-1,distance=Math.abs((target.l+target.r-from.l-from.r)/2);
if(reduced()||instant){draw(target);return}
const duration=small?490+Math.min(180,distance*.5):distance>150?850:720;
const start=performance.now();
function tick(now){
const t=clamp((now-start)/duration,0,1),leading=smooth(t/.70),trailing=smooth((t-.13)/.80);
let l=mix(from.l,target.l,dir>0?trailing:leading),r=mix(from.r,target.r,dir>0?leading:trailing);
const ripple=Math.sin(t*Math.PI*3.3)*Math.pow(1-t,1.6)*Math.sin(Math.min(1,t/.15)*Math.PI/2);
const settle=t>.72?Math.sin((t-.72)/.28*Math.PI*2)*(1-t)*(small?4:7):0;
l=clamp(l+settle,offset,(small?4:2)*step+offset);r=clamp(r-settle,offset+width,(small?4:2)*step+offset+width);
if(r-l<width*.7)r=l+width*.7;
const w=mix(from.w,0,smooth(t/.35))+ripple*(small?5:9),tilt=mix(from.tilt,0,smooth(t/.4))+dir*Math.sin(Math.PI*t)*(small?4:7);
draw({l,r,w,tilt},dir>0?t:1-t);
if(t<1)raf=requestAnimationFrame(tick);else draw(target);
}
raf=requestAnimationFrame(tick);
}
draw(state);
return {move,cancel:()=>cancelAnimationFrame(raf),clear:()=>{cancelAnimationFrame(raf);targetIndex=-1;[body,clip,shadow,fold,dark].forEach(p=>p.setAttribute('d',''))}};
}

function cyberSignal(root,mode,i,motion,scale=1){
 const route=root.querySelector('.wn-route'),pulse=root.querySelector('.wn-pulse'),feedback=root.querySelector('.wn-feedback');
 if(!route||!pulse)return ()=>{};
 const x=60+120*mode,y=36+72*i,branch=mode===0?'V8L66 14':mode===2?'V8L294 14':'V14';
 const line=i<0?'':'M'+x+' 0'+branch+'H'+y+'V26';
 route.setAttribute('d',line);pulse.setAttribute('d',line);
 route.style.strokeDasharray='none';route.setAttribute('opacity','.85');pulse.setAttribute('opacity','0');
 if(feedback)feedback.textContent='LINK ESTABLISHED';
 const bars=root.querySelector('.wn-power-bars');
 if(bars)bars.innerHTML=Array.from({length:19},(_,j)=>'<rect x="'+(122+j*6)+'" y="12" width="4" height="3" fill="#65f5ff" opacity="'+(j<(i+1)*3?.9:.13)+'"/>').join('');
 if(!motion||i<0)return ()=>{};
 const len=route.getTotalLength(),start=performance.now(),ms=460*scale;
 if(feedback)feedback.textContent='TRANSMITTING...';
 pulse.style.strokeDasharray='12 '+(len+12);route.style.strokeDasharray=len+' '+len;route.style.strokeDashoffset=String(len);pulse.style.strokeDashoffset='12';
 let raf=0;
 function tick(now){
 const t=Math.min(1,(now-start)/ms),v=1-Math.pow(1-t,2);
 route.style.strokeDashoffset=String(len*(1-v));route.setAttribute('opacity',String(.35+.5*v));
 pulse.style.strokeDashoffset=String(12-v*(len+12));pulse.setAttribute('opacity',String(Math.sin(Math.PI*t)));
 if(t<1)raf=requestAnimationFrame(tick);else{route.style.strokeDasharray='none';pulse.setAttribute('opacity','0');if(feedback)feedback.textContent='LINK ESTABLISHED'}
 }
 raf=requestAnimationFrame(tick);return ()=>cancelAnimationFrame(raf);
}
function cyberActivate(b,scale=1){
 if(!b)return;
 const opt=n=>({duration:n*scale,easing:'cubic-bezier(.2,.75,.2,1)'});
 const animations=[b.querySelector('.wn-bubble').animate([{opacity:.35,filter:'brightness(.7)'},{opacity:1,filter:'brightness(1.7)'},{opacity:1,filter:'brightness(1)'}],opt(420)),b.animate([{boxShadow:'inset 0 0 0 0 #65f5ff00'},{boxShadow:'inset 0 0 16px #65f5ff50'},{boxShadow:'inset 0 0 0 0 #65f5ff00'}],opt(520))];
 b.querySelectorAll('.wn-meter i').forEach((led,j)=>animations.push(led.animate([{opacity:.1},{opacity:1}],{...opt(180),delay:j*65*scale,fill:'backwards'})));
 return animations;
}

 if(world==='Editorial'){topFabric=silk(q('.wn-track .wn-fabric'),false);bottomFabric=silk(q('.wn-sections .wn-fabric'),true)}
 const route=q('.wn-route'),dot=q('.wn-traveler'),connector=q('.wn-connector');
 let topX=[60,180,300],bottomX=[36,108,180,252,324];
 const junctionY=13;
 const fullRoute=(m,i)=>[[topX[m],0],[topX[m],junctionY],[bottomX[i],junctionY],[bottomX[i],33]];
 const pathOf=p=>p.map((v,i)=>(i?'L':'M')+v[0]+' '+v[1]).join(' ');
 const lengthOf=p=>p.slice(1).reduce((n,b,i)=>n+Math.hypot(b[0]-p[i][0],b[1]-p[i][1]),0);
 function prefix(p,len){const out=[p[0]];for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],d=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d<.00001)continue;if(len>=d){out.push(b);len-=d}else{out.push([a[0]+(b[0]-a[0])*len/d,a[1]+(b[1]-a[1])*len/d]);break}}return out}
 function paint(p,dist,show){const pts=prefix(p,Math.max(0,dist));route.setAttribute('d',pathOf(pts));const v=pts[pts.length-1];dot.setAttribute('cx',v[0]);dot.setAttribute('cy',v[1]);dot.setAttribute('opacity',show?1:0)}
 function finalRoute(m,i){if(i<0){route.setAttribute('d','');dot.setAttribute('opacity',0);return}const p=fullRoute(m,i);paint(p,lengthOf(p),false)}
 function urbanGeometry(){
  const r=connector.getBoundingClientRect();if(!r.width)return false;
  const center=e=>{const b=e.getBoundingClientRect();return (b.left+b.width/2-r.left)*360/r.width};
  topX=all('.wn-tab').map(center);bottomX=all('.wn-section').map(center);
  if(topX.length!==3||bottomX.length!==5)return false;
  const xs=[...topX,...bottomX];
  q('.wn-roads').innerHTML='<path d="M'+Math.min(...xs)+' '+junctionY+' H'+Math.max(...xs)+'"/>'+topX.map(x=>'<path d="M'+x+' 0 V'+junctionY+'"/>').join('')+bottomX.map(x=>'<path d="M'+x+' '+junctionY+' V33"/>').join('');
  q('.wn-junctions').innerHTML=[...new Set(xs.map(x=>Math.round(x*100)/100))].map(x=>'<circle cx="'+x+'" cy="'+junctionY+'" r="1.4" fill="#55554d"/>').join('');
  return true;
 }
 function urbanMove(m,i,doMotion){
  cancelAnimationFrame(frame);if(!urbanGeometry())return;
  if(!doMotion||lastMode<0||lastIndex<0||i<0){finalRoute(m,i);return}
  const old=fullRoute(lastMode,lastIndex),next=fullRoute(m,i),oldLen=lengthOf(old),newLen=lengthOf(next);
  let shared=0;if(lastMode===m){shared=junctionY;const a=bottomX[lastIndex]-topX[m],b=bottomX[i]-topX[m];if(a*b>0)shared+=Math.min(Math.abs(a),Math.abs(b))}
  const retreat=Math.max(0,oldLen-shared),advance=Math.max(0,newLen-shared),total=retreat+advance;
  if(total<.1){finalRoute(m,i);return}
  const duration=Math.min(750,Math.max(360,280+total*.85)),start=performance.now();
  function tick(now){const t=Math.max(0,Math.min(1,(now-start)/duration)),distance=t*t*(3-2*t)*total;
   if(distance<retreat)paint(old,oldLen-distance,true);else paint(next,shared+distance-retreat,true);
   if(t<1)frame=requestAnimationFrame(tick);else finalRoute(m,i)}
  frame=requestAnimationFrame(tick);
 }
 if(world==='Urban'){
  q('.wn-barcode').innerHTML=Array.from({length:32},(_,i)=>'<rect x="'+(226+i*4)+'" y="9" width="'+(i%3?1:2)+'" height="9"/>').join('');
  q('.wn-spray').innerHTML=Array.from({length:15},(_,i)=>'<circle cx="'+(12+(i*47)%335)+'" cy="'+(5+(i*19)%43)+'" r="'+(.4+(i%3)*.35)+'" opacity="'+(.2+(i%4)*.13)+'"/>').join('');
 }
 const track=q('.wn-track');
 function slide(m,doMotion){
  if(world==='Hybrid'||world==='Social'){
   const el=q(world==='Hybrid'?'.wn-blob':'.wn-slider');if(!track?.clientWidth)return;
   const w=(track.clientWidth-(world==='Hybrid'?6:14))/3,goal=m*(w+(world==='Social'?4:0));
   const rect=el.getBoundingClientRect(),start=rect.left-track.getBoundingClientRect().left-3,startW=rect.width;
   sliderAnimation?.cancel();el.style.width=w+'px';el.style.transform='translateX('+goal+'px)';
   if(!doMotion)return;
   if(world==='Hybrid'){
    const dir=goal>=start?1:-1,stretch=w+Math.min(Math.abs(goal-start)*.4,w*.63);
    sliderAnimation=el.animate([{transform:'translateX('+start+'px)',width:startW+'px',borderRadius:'40px',offset:0},{transform:'translateX('+(start+(goal-start)*.24-(dir<0?stretch-w:0))+'px)',width:stretch+'px',borderRadius:'40px',offset:.27},{transform:'translateX('+(goal+(dir>0?-w*.14:w*.04))+'px)',width:w*1.14+'px',borderRadius:'40px',offset:.66},{transform:'translateX('+(goal+dir*w*.025)+'px)',width:w*.97+'px',offset:.85},{transform:'translateX('+goal+'px)',width:w+'px',borderRadius:'40px',offset:1}],{duration:440,easing:'cubic-bezier(.25,.65,.3,1)'});
   }else sliderAnimation=el.animate([{transform:'translateX('+start+'px) scale(.97)'},{transform:'translateX('+(goal+(goal>=start?4:-4))+'px) scale(1.02)'},{transform:'translateX('+goal+'px) scale(1)'}],{duration:430,easing:'cubic-bezier(.2,.7,.2,1)'});
  }
 }
 function oval(i,doMotion){
  const el=q('.wn-oval'),bridge=q('.wn-bridge');if(!el||!bridge)return;
  if(i<0){ovalAnimation?.cancel();el.style.opacity='0';return}
  const rect=bridge.getBoundingClientRect(),old=el.getBoundingClientRect(),goal=10+i*20,start=rect.width?(old.left+old.width/2-rect.left)/rect.width*100:goal;
  ovalAnimation?.cancel();el.style.opacity='1';el.style.left=goal+'%';
  if(doMotion&&Math.abs(start-goal)>.01)ovalAnimation=el.animate([{left:start+'%'},{left:goal+'%'}],{duration:480,easing:'cubic-bezier(.22,.8,.2,1)'});
 }
 function update(m,i,icons){
  const modeChanged=m!==lastMode,changed=modeChanged||i!==lastIndex;
  const doMotion=lastMode>=0&&motionAllowed();
  if(world==='Editorial'){
   if(modeChanged){const art=icons.map((icon,j)=>'<g transform="translate('+(35+70*j-10)+' 16) scale(.8333 1)">'+icon+'</g>').join('');
    q('.wn-icons-base').innerHTML=art;q('.wn-icons-light').innerHTML=art;topFabric.move(m,!doMotion)}
   if(changed){if(i<0)bottomFabric.clear();else bottomFabric.move(i,!doMotion||lastIndex<0)}
  }
  if(!changed)return;
  cancelAnimations();
  if(modeChanged)slide(m,doMotion);
  if(world==='Urban')urbanMove(m,i,doMotion);
  if(world==='Cyber'){stopSignal();stopSignal=cyberSignal(root,m,i,doMotion);const channel=q('.wn-channel');if(channel)channel.textContent='CHANNEL / '+modes[m].toUpperCase();if(doMotion&&i>=0)animations.push(...(cyberActivate(all('.wn-section')[i])||[]))}
  if(world==='Social'){
   oval(i,doMotion);
   if(doMotion&&i>=0)animate(all('.wn-bubble')[i],[{transform:'translateY(-8px) rotate(-9deg) scale(.94)'},{transform:'translateY(2px) rotate(3deg) scale(1.09)'},{transform:'translateY(0) rotate(0) scale(1.04)'}],{duration:460,easing:'cubic-bezier(.2,.7,.2,1)'})
  }
  if(doMotion&&modeChanged){
   if(world==='Hybrid')animate(q('.wn-shortcuts'),[{opacity:0,transform:'translateY(-3px)'},{opacity:1,transform:'translateY(0)'}],{duration:280,easing:'ease-out'});
   if(world==='Editorial')all('.wn-icons-base,.wn-icons-light,.wn-section').forEach(el=>animate(el,[{opacity:.25},{opacity:1}],{duration:320,easing:'ease-out'}));
   if(['Urban','Social','Cyber'].includes(world))all('.wn-section').forEach((el,j)=>animate(el,[{opacity:.2,transform:world==='Urban'?'none':'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:world==='Urban'?210:world==='Social'?280:260,delay:j*(world==='Urban'?22:world==='Social'?28:25),fill:'backwards',easing:'ease-out'}))
  }
  lastMode=m;lastIndex=i;
 }
 function resize(){if(lastMode<0)return;if(world==='Urban'){cancelAnimationFrame(frame);if(urbanGeometry())finalRoute(lastMode,lastIndex)}else slide(lastMode,false)}
 const observer=typeof ResizeObserver==='undefined'?null:new ResizeObserver(resize);
 if(track&&['Hybrid','Social'].includes(world))observer?.observe(track);
 if(connector)observer?.observe(connector);
 const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
 const changedMotion=()=>{if(!mq.matches)return;cancelAnimations();sliderAnimation?.cancel();ovalAnimation?.cancel();cancelAnimationFrame(frame);stopSignal();if(lastMode<0)return;slide(lastMode,false);if(world==='Urban'&&urbanGeometry())finalRoute(lastMode,lastIndex);if(world==='Cyber')stopSignal=cyberSignal(root,lastMode,lastIndex,false);if(world==='Editorial'){topFabric.move(lastMode,true);if(lastIndex>=0)bottomFabric.move(lastIndex,true);else bottomFabric.clear()}if(world==='Social')oval(lastIndex,false)};
 mq.addEventListener?.('change',changedMotion);
 return {update,dispose(){observer?.disconnect();mq.removeEventListener?.('change',changedMotion);cancelAnimationFrame(frame);sliderAnimation?.cancel();ovalAnimation?.cancel();cancelAnimations();stopSignal();topFabric?.cancel();bottomFabric?.cancel()}};
}
