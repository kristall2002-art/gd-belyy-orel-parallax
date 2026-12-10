(()=>{
  // Мягкий параллакс первого экрана: три слоя одной фотографии (небо, море, берег).
  // Прокрутка — дальние слои отстают; на телефоне — лёгкий наклон, на компьютере — мышь.
  const hero=document.querySelector('.hero.plx'); if(!hero) return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const L=[...hero.querySelectorAll('.pl')];
  const K=[{s:.34,m:5},{s:.22,m:11},{s:.08,m:20}]; // доля прокрутки и размах наклона, px
  let on=true, tx=0, ty=0, mx=0, my=0, base=null, raf=0;
  new IntersectionObserver(e=>{on=e[0].isIntersecting; if(on) kick();}).observe(hero);
  const clamp=(v,a)=>Math.max(-a,Math.min(a,v));
  if(matchMedia('(pointer: fine)').matches){
    addEventListener('pointermove',e=>{tx=(e.clientX/innerWidth-.5)*2; ty=(e.clientY/innerHeight-.5)*2; kick();},{passive:true});
  } else if('DeviceOrientationEvent' in window){
    addEventListener('deviceorientation',e=>{
      if(e.gamma==null) return;
      if(!base) base={g:e.gamma,b:e.beta};
      base.g+=(e.gamma-base.g)*.004; base.b+=(e.beta-base.b)*.004; // медленно забываем, как держат телефон
      tx=clamp((e.gamma-base.g)/14,1); ty=clamp((e.beta-base.b)/14,1); kick();
    },{passive:true});
  }
  addEventListener('scroll',kick,{passive:true});
  function kick(){ if(!raf) raf=requestAnimationFrame(frame); }
  function frame(){
    raf=0; if(!on) return;
    mx+=(tx-mx)*.07; my+=(ty-my)*.07;
    const y=Math.max(0,Math.min(scrollY,hero.offsetHeight));
    L.forEach((el,i)=>{ el.style.transform=`translate3d(${(-mx*K[i].m).toFixed(2)}px,${(y*K[i].s-my*K[i].m*.6).toFixed(2)}px,0)`; });
    if(Math.abs(tx-mx)>.002||Math.abs(ty-my)>.002) kick();
  }
  kick();
})();
