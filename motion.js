'use strict';(() => {
 const m=matchMedia('(prefers-reduced-motion: reduce)');
 const items=[...document.querySelectorAll('.reveal')], hero=document.querySelector('.hero'), cards=[...document.querySelectorAll('.work-preview')];
 if(!hero)return;
 const clip=(x,a,b)=>Math.max(a,Math.min(b,x));let pending=false;
 function draw(){
  pending=false;const windowHeight=document.documentElement.clientHeight||1;
  const ease=x=>x*x*(3-2*x);
  const snap=m.matches;
  const top=hero.getBoundingClientRect().top, t=snap?0:clip(-top/(windowHeight*.91),0,1);
  hero.style.setProperty('--hero-word-y',(-74*t).toFixed(1)+'px');
  hero.style.setProperty('--hero-word-opacity',String(1-t*.64));
  hero.style.setProperty('--hero-portrait-y',(33*t).toFixed(1)+'px');
  hero.style.setProperty('--hero-copy-opacity',String(1-t*.36));
  hero.style.setProperty('--hero-grid-y',(-32*t).toFixed(1)+'px');
  for(const el of items){
   const rect=el.getBoundingClientRect(), y=rect.top-(el.flowY||0);
   const p=snap?1:ease(clip((windowHeight*.99-y)/(windowHeight*.26),0,1));
   el.flowY=(1-p)*25;el.style.setProperty('--motion-y',el.flowY.toFixed(1)+'px');el.style.setProperty('--motion-opacity',String(.34+p*.66));
  }
  for(const el of cards){const r=el.getBoundingClientRect();const p=snap?0:clip((r.top+r.height/2-windowHeight/2)/(windowHeight*.61),-1,1);el.style.setProperty('--art-y',(p*13).toFixed(1)+'px');}
 }
 function request(){if(!pending){pending=true;requestAnimationFrame(draw);}}
 document.documentElement.classList.add('enhanced');
 window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request,{passive:true});
 if(m.addEventListener)m.addEventListener('change',request);
 request();
})();
