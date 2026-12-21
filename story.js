'use strict';(() => {
 const track=document.getElementById('story-track'), stage=document.getElementById('story-stage'), badge=document.getElementById('story-step');
 if(!track||!stage||!badge)return;
 const scenes=[...stage.querySelectorAll('.story-scene')], m=matchMedia('(prefers-reduced-motion: reduce)');
 let queued=false, span=0, at=-1, pinTop=57;
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),smooth=x=>x*x*(3-2*x);
 function configure(){
  if(m.matches){document.documentElement.classList.remove('story-on');for(const v of scenes){v.inert=false;v.removeAttribute('aria-hidden');}at=-1;return;}
  document.documentElement.classList.add('story-on');
  const h=document.documentElement.clientHeight||700;const nav=document.querySelector('.site-head');
  pinTop=nav?.offsetHeight||57;
  const size=Math.max(325,h-pinTop);
  const unit=clamp(h*.59,305,645);span=unit*(scenes.length-1);
  track.style.setProperty('--stage-height',size+'px');track.style.setProperty('--track-height',(span+size)+'px');
  stage.style.top=pinTop+'px';
  ask();
 }
 function paint(){
  queued=false;if(m.matches||!span)return;
  const progress=clamp((pinTop-track.getBoundingClientRect().top)/span,0,1), pos=progress*(scenes.length-1);
  const segment=Math.floor(pos), q=pos-segment, phase=segment+smooth(q), now=Math.round(phase);
  track.style.setProperty('--story-progress',String(progress));
  const middle=Math.sin(Math.PI*q);
  stage.style.setProperty('--shard-alpha',String(Math.pow(middle,1.75)*.30));
  stage.style.setProperty('--shard-x',((q-.5)*125).toFixed(2)+'%');
  if(now!==at){at=now;badge.textContent=scenes[now].dataset.chapter+' · '+(now+1)+' / '+scenes.length;}
  scenes.forEach((s,i)=>{
   const a=i-phase,delta=Math.min(1,Math.abs(a)),is=i===now;
   s.inert=!is;s.setAttribute('aria-hidden',String(!is));s.classList.toggle('is-active',is);
   const arc=Math.sin(Math.PI*delta/2)*Math.sign(a);
   s.style.setProperty('--s-y',(arc*25).toFixed(2)+'%');
   s.style.setProperty('--s-z',(-88*delta).toFixed(2)+'px');
   s.style.setProperty('--s-tilt',(-arc*7.5).toFixed(2)+'deg');
   s.style.setProperty('--visual-x',(arc*49).toFixed(2)+'%');
   s.style.setProperty('--visual-y',(-arc*42).toFixed(2)+'px');
   s.style.setProperty('--visual-spin',(-arc*11).toFixed(2)+'deg');
   s.style.setProperty('--visual-scale',String(1-.14*delta));
   s.style.setProperty('--copy-x',(-arc*32).toFixed(2)+'%');
   s.style.setProperty('--copy-y',(arc*43).toFixed(2)+'px');
   s.style.setProperty('--copy-spin',(arc*6).toFixed(2)+'deg');
   s.style.setProperty('--small-y',(arc*18).toFixed(2)+'px');
   s.style.setProperty('--s-opacity',String(1-Math.pow(delta,1.15)));
   s.style.zIndex=String(is?2:1);
  });
 }
 function ask(){if(!queued){queued=true;requestAnimationFrame(paint);}}
 function jump(i){
  const id=clamp(i,0,scenes.length-1), r=track.getBoundingClientRect();
  window.scrollTo({top:window.scrollY+r.top-pinTop+span*id/(scenes.length-1),behavior:m.matches?'auto':'smooth'});
 }
 for(const a of document.querySelectorAll('[data-chapter-link]'))a.addEventListener('click',e=>{if(m.matches)return;const i=scenes.findIndex(s=>s.id===a.getAttribute('href').slice(1));if(i<0)return;e.preventDefault();jump(i);});
 stage.addEventListener('keydown',e=>{if(e.target!==stage||m.matches)return;const keys={ArrowDown:1,ArrowUp:-1,PageDown:1,PageUp:-1};if(!(e.key in keys))return;e.preventDefault();jump(at+keys[e.key]);});
 stage.addEventListener('pointermove',e=>{
  if(m.matches||e.pointerType!=='mouse')return;
  const p=stage.getBoundingClientRect();
  stage.style.setProperty('--pointer-y',(clamp((e.clientX-p.left)/Math.max(1,p.width),0,1)*9-4.5).toFixed(2)+'deg');
  stage.style.setProperty('--pointer-x',(3.5-clamp((e.clientY-p.top)/Math.max(1,p.height),0,1)*7).toFixed(2)+'deg');
 },{passive:true});
 stage.addEventListener('pointerleave',()=>{stage.style.setProperty('--pointer-x','0deg');stage.style.setProperty('--pointer-y','0deg');});
 window.addEventListener('scroll',ask,{passive:true});window.addEventListener('resize',configure,{passive:true});
 if(m.addEventListener)m.addEventListener('change',configure);
 configure();
})();
