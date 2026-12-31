const main=document.querySelector('main'),flow=document.getElementById('flow');
const A='stroke="var(--accent)" stroke-width="1.5"',B='fill="var(--bg)"';
const P=d=>`<path d="${d}"/>`,box=(x,y,w,h)=>`<path ${B} d="M${x} ${y}h${w}v${h}h${-w}z"/>`;
const rep=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const at=(x,y,a,inner,sx=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${sx} 1)" ${A}>${inner}</g>`;
const bundle=(p,n=3)=>[[19,'accent'],[16,'bg'],[11,'accent'],[8,'bg'],[2,'accent']].slice(n===3?0:2).map(([w,c])=>`<path d="${p}" stroke="var(--${c})" stroke-width="${w}"/>`).join('');
const rect=box(0,-13,10,26)+box(10,-22,28,44)+P(rep(6,i=>`M${14+i*4} -22v44`))+box(38,-27,10,54)+rep(7,i=>P(`M48 ${-21+i*7}h8`)+`<circle cx="57" cy="${-21+i*7}" r="1.5"/>`);
const circ=box(0,-11,14,22)+P('M3-11l8 22M11-11l-8 22')+box(14,-18,10,36)+box(24,-24,22,48)+P(rep(10,i=>`M24 ${-20+i*4.4}h22`))+box(46,-19,14,38)+P('M50-19v38M60-10h6M60 0h6M60 10h6');
const dsub=box(0,-24,14,48)+`<path ${B} d="M14-34h18v68H14z"/><circle cx="23" cy="-27" r="4"/><circle cx="23" cy="27" r="4"/><path d="M32-21l14 4v34l-14 4z"/>`+P(rep(5,i=>`M36 ${-12+i*6}h6`));
const lugs=[-19,0,19].map(o=>P(`M0 0C25 0 25 ${o} 55 ${o}`)+box(55,o-4,20,8)+P(`M60 ${o-4}v8M65 ${o-4}v8`)+`<circle ${B} cx="83" cy="${o}" r="9"/><circle cx="83" cy="${o}" r="3.5"/>`).join('');
const braid=box(0,-14,90,28)+P(rep(12,i=>`M${i*7} -14l13 28M${i*7} 14l13-28`))+box(-6,-12,6,24)+box(90,-12,6,24);
const shrink=box(0,-13,70,26)+P('M5-13v26M65-13v26M18-5h34M18 2h24');
const spiral=P(rep(11,i=>`M${i*10} -14q12 8 6 28`));
const splice=box(0,-9,12,18)+box(12,-15,26,30)+P('M18-15v30M25-15v30M32-15v30')+box(38,-9,12,18);
const flag=P('M0-12v24M5-12v24')+box(-6,-42,44,24)+P('M2-18v6M0-35h30M0-28h20');
const tie=P('M0-13v26M4-13v26M0-13l5-6');
function draw(){
 const W=main.clientWidth,H=main.clientHeight,L=24,R=W-24,r=60;
 const y0=main.querySelector('.lane').offsetTop+70;
 const s=[...main.querySelectorAll(':scope>section')].map(e=>e.offsetTop);
 const c=s[2],end=H-40,ex=W*.55,a1=f=>y0+(c-y0)*f,a2=f=>c+(end-c)*f;
 const d=`M62 ${y0}H${R-r}Q${R} ${y0} ${R} ${y0+r}V${c-r}Q${R} ${c} ${R-r} ${c}H${L+r}Q${L} ${c} ${L} ${c+r}V${end-r}Q${L} ${end} ${L+r} ${end}H${ex}`;
 const br=(x,y,dx,dy)=>bundle(`M${x} ${y}C${x+dx/2} ${y} ${x+dx/2} ${y+dy} ${x+dx} ${y+dy}`,2);
 let o=br(W*.42,y0,90,-40)+at(W*.42+90,y0-40,0,rect)
  +br(W*.62,c,-70,40)+at(W*.62-70,c+40,180,lugs,1)
  +br(W*.36,c,-70,-40)+at(W*.36-70,c-40,180,circ)
  +bundle(d);
 o+=at(62,y0,180,rect)+at(Math.max(80,W*.14),y0,0,braid)
  +(W>600?at(W*.72,y0,0,flag):'')
  +at(R,a1(.36),90,shrink)+at(R,a1(.74),90,splice)
  +at(L,a2(.07),90,spiral)+at(L,a2(.46),90,shrink)+at(L,a2(.74),90,splice)
  +at(ex,end,0,dsub);
 for(const [x,y,a] of [[W*.33,y0,0],[W*.82,y0,0],[R,a1(.2),90],[R,a1(.6),90],[W*.8,c,0],[W*.17,c,0],[L,a2(.24),90],[L,a2(.62),90],[L,a2(.9),90],[W*.3,end,0]])o+=at(x,y,a,tie);
 if(W>600){
 const t=(x,y,v,a='start')=>`<text x="${x}" y="${y}" text-anchor="${a}">${v}</text>`,m=W*.42;
 o+=t(8,y0-36,'P1')+t(m+155,y0-36,'P2')+t(W*.62-170,c+45,'E1–E3','end')+t(W*.36-138,c-36,'J3','end')+t(ex+50,end+5,'J4')
 +`<path stroke="var(--ink)" stroke-opacity=".8" stroke-width="1.5" fill="none" d="M62 ${y0-38}v12M${m} ${y0-38}v22M62 ${y0-32}H${m}M71 ${y0-35}l-9 3 9 3M${m-9} ${y0-35}l9 3-9 3"/>`+t((62+m)/2,y0-37,'250 [9.84]','middle');
 }
 const x0=W*.62-70,run=`M62 ${y0}`,over=`${run}H${R-r}Q${R} ${y0} ${R} ${y0+r}V${c-r}Q${R} ${c} ${R-r} ${c}`;
 const sig=[[d,ex+22,end],
  [`${run}H${W*.42}C${W*.42+45} ${y0} ${W*.42+45} ${y0-40} ${W*.42+90} ${y0-40}`,W*.42+114,y0-40],
  [`${over}H${W*.36}C${W*.36-35} ${c} ${W*.36-35} ${c-40} ${W*.36-70} ${c-40}`,W*.36-100,c-40],
  [`${over}H${W*.62}C${W*.62-35} ${c} ${W*.62-35} ${c+40} ${x0} ${c+40}C${x0-25} ${c+40} ${x0-25} ${c+59} ${x0-55} ${c+59}H${x0-83}`,x0-83,c+59]];
 o+=sig.map(([p,x,y])=>`<path class="pulse" d="${p}" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/><circle class="hit" cx="${x}" cy="${y}" r="18" fill="var(--accent)" opacity="0"/>`).join('');
 flow.innerHTML=o;
 const ps=flow.querySelectorAll('.pulse'),hs=flow.querySelectorAll('.hit'),v=600,T=(ps[0].getTotalLength()+45)/v;
 ps.forEach((p,i)=>{const len=p.getTotalLength(),wait=-i*T/4;
  p.style.cssText=`stroke-dasharray:45 ${T*v+90};--end:${45-T*v}px;animation-duration:${T}s;animation-delay:${wait}s`;
  hs[i].style.cssText=`animation-duration:${T}s;animation-delay:${wait+len/v}s`;});
}
new ResizeObserver(draw).observe(main);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const sheet=document.querySelector('.sheet .scroll svg');
 sheet.querySelectorAll('path,circle').forEach(e=>e.setAttribute('pathLength','1'));
 sheet.classList.add('plot');
 new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){sheet.classList.add('go');o.disconnect();}},{threshold:.2}).observe(sheet);
 const cinch=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('cinch')),{rootMargin:'0px 0px -20% 0px'});
 let line,total=0,shown=0,pts=[];
 new MutationObserver(()=>{
  const d=flow.querySelector('path[stroke-width="19"][d^="M62"]');if(!d||flow.querySelector('mask'))return;
  const ns='http://www.w3.org/2000/svg',g=document.createElementNS(ns,'g');
  g.append(...flow.childNodes);g.setAttribute('mask','url(#grow)');
  flow.innerHTML=`<mask id="grow" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%"><path d="${d.getAttribute('d')}" fill="none" stroke="#fff" stroke-width="160" stroke-linecap="round"/></mask>`;
  flow.append(g);line=flow.querySelector('mask path');total=line.getTotalLength();
  pts=Array.from({length:301},(_,i)=>line.getPointAtLength(total*i/300).y);
  flow.querySelectorAll('path[d="M0-13v26M4-13v26M0-13l5-6"]').forEach(t=>{t.classList.add('tw');cinch.observe(t);});
 }).observe(flow,{childList:true});
 (function grow(now=0,last=now){
  if(line){
   const r=flow.getBoundingClientRect(),limit=Math.max(innerHeight*.9-r.top,r.top+pts[0]-70<innerHeight?pts[0]+1:0);
   let i=0;while(i<300&&pts[i+1]<=limit)i++;
   const gap=(r.bottom<=innerHeight+100?total:total*i/300)-shown;
   if(gap>0)shown+=Math.min(gap,Math.max(2,Math.min(gap*.03,11))*Math.min(now-last,50)/16.7);
   line.style.strokeDasharray=`${shown} ${total+200}`;
   line.style.opacity=shown?1:0;
  }
  requestAnimationFrame(t=>grow(t,now||t));
 })();
}
if(matchMedia('(prefers-reduced-motion:reduce)').matches){for(const [q,t] of [['svg.crimp',3.3],['svg.insert',3],['svg.solder',2.3]]){const c=document.querySelector(q);c.setCurrentTime(t);c.pauseAnimations();}}
