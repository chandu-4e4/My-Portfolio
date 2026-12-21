'use strict';(() => {
 const track=document.getElementById('work'), stage=document.getElementById('film-stack'), count=document.getElementById('film-count');
 if(!track||!stage||!count)return;
 const cards=[...stage.querySelectorAll('.film-card')], mq=matchMedia('(prefers-reduced-motion: reduce)');
 if(cards.length<2)return;
 let queued=false,viewport=0,range=0,cur=-1;
 const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
 function cfg(){
  if(mq.matches){document.documentElement.classList.remove('film-enabled');for(const a of cards){a.inert=false;a.removeAttribute('aria-hidden');}cur=-1;count.textContent='';return;}
  document.documentElement.classList.add('film-enabled');
  const h=document.documentElement.clientHeight||700;
  viewport=clamp(h-(h<610?92:115),335,680);
  range=Math.max(355,h*.61)*(cards.length-1);
  track.style.setProperty('--film-stage',viewport+'px');
  track.style.setProperty('--film-length',(range+viewport+102)+'');
  ask();
 }
 function paint(){
  queued=false;
  if(mq.matches)return;
  const t=clamp((18-track.getBoundingClientRect().top)/range,0,1), idx=t*(cards.length-1), near=Math.round(idx);
  track.style.setProperty('--film-progress',String(t));
  if(cur!==near){cur=near;count.textContent=(cur+1)+' / '+cards.length;}
  cards.forEach((a,i)=>{
   const d=i-idx, abs=Math.abs(d), active=i===near;
   a.classList.toggle('is-current',active);a.inert=!active;a.setAttribute('aria-hidden',String(!active));
   a.style.setProperty('--scene-x',(clamp(d,-1,1)*92).toFixed(2)+'%');a.style.setProperty('--scene-z',(-125*Math.min(1,abs)).toFixed(2)+'px');a.style.setProperty('--scene-tilt',(clamp(d,-1,1)*-16).toFixed(2)+'deg');a.style.setProperty('--scene-alpha',String(abs>=1?0:1-Math.pow(abs,1.35)));
   a.style.zIndex=String(active?2:1);
  });
 }
 function ask(){if(!queued){queued=true;requestAnimationFrame(paint)}}
 window.addEventListener('resize',cfg,{passive:true});window.addEventListener('scroll',ask,{passive:true});
 if(mq.addEventListener)mq.addEventListener('change',cfg);
 cfg();
})();
