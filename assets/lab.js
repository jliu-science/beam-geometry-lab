(() => {
  const $ = s => document.querySelector(s);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const svg = $('#bp-svg');
  if (svg) {
    const slider = $('.scan input'), button = $('.scan button');
    const parts = svg.parts.map(([id, side, radius]) => {
      const g = svg.querySelector('[data-comp="'+id+'"],[data-part="'+id+'"]');
      const {e:x,f:y}=g.firstElementChild.transform.baseVal.consolidate().matrix;
      return {g,side,radius,x,y};
    });
    const paths = [...svg.querySelectorAll(':scope > path')];
    const [fanA,fanB,edgesA,edgesB,line,flow] = paths;
    const arc = paths.slice(-2);
    const exit = line.cloneNode();
    line.after(exit);
    const moving = svg.querySelector('.flow'), returnFlow = moving?.cloneNode();
    if (moving) moving.after(returnFlow);
    for (const el of [fanB, edgesB, exit, returnFlow]) if(el) el.style.setProperty('--o-beam','var(--o-safe)');
    const draw = () => {
      const t = +slider.value, rad = t*Math.PI/180, c=Math.cos(rad), s=Math.sin(rad);
      const xy = (side,r) => [600+side*r*c,388-r*s];
      for (const {g,side,radius,x,y} of parts) {
        const [u,v] = xy(side,radius);
        g.setAttribute('transform','translate('+(u-x)+' '+(v-y)+')');
        g.firstElementChild.setAttribute('transform','translate('+x+' '+y+') rotate('+(-side*t)+')');
      }
      const a = xy(-1,491), b=xy(1,493);
      // Slits are 168 units from the sample. Leave room for the ray stroke
      // within each four-unit half opening, including the blade thickness.
      const slope = 3.2 / (493 - 168 + 4);
      const l = [600-491*slope/(s+c*slope),388];
      const r = [600+491*slope/(s-c*slope),388];
      const set = (el,d) => el?.setAttribute('d',d);
      set(fanA,'M'+a+'L'+l+'L'+r+'Z');
      set(fanB,'M'+l+'L'+r+'L'+b+'Z');
      set(edgesA,'M'+l+'L'+a+'L'+r);
      set(edgesB,'M'+l+'L'+b+'L'+r);
      for(const el of [line,moving]) set(el,'M'+a+'L600 388');
      for(const el of [exit,returnFlow]) set(el,'M600 388L'+b);
      set(arc[0],'M508 388A92 92 0 0 1 '+xy(-1,92));
      set(arc[1],'M'+xy(1,92)+'A92 92 0 0 1 692 388');
      $('.scan output').textContent='θ '+t.toFixed(1)+'°  ·  2θ '+(2*t).toFixed(1)+'°';
    };
    const speed=$('.rate select');
    const min=+slider.min, max=+slider.max;
    let active=false, angle=min, last=0, id, resetAt=0;
    function frame(now){
      if(!active) return;
      const dt=Math.min(80,now-last);
      last=now;
      if(resetAt){
        const elapsed=now-resetAt;
        if(elapsed>=600 && angle===max){
          svg.style.visibility=slider.style.visibility=$('.scan output').style.visibility='hidden';
          angle=min;
          slider.value=min;
          draw();
        }
        if(elapsed>=850){
          reveal();
          resetAt=0;
        }
      }else{
        angle=Math.min(max,angle+dt*0.002*Number(speed.value));
        slider.value=angle;
        draw();
        if(angle===max)resetAt=now;
      }
      id=requestAnimationFrame(frame);
    }
    function reveal(){
      svg.style.visibility=slider.style.visibility=$('.scan output').style.visibility='';
    }
    function play(on){
      cancelAnimationFrame(id);
      reveal();
      resetAt=0;
      active=on;
      button.textContent=on?'Pause':'Play';
      svg.classList.toggle('paused',!on);
      last=performance.now();
      if(on) id=requestAnimationFrame(frame);
    }
    slider.oninput=()=>{play(false);angle=+slider.value;draw()};
    button.onclick=()=>play(!active);
    draw(); play(!reduced);
    for(const a of document.querySelectorAll('.path a[data-comp]')){
      const link=document.createElement('a');
      link.href=a.href;
      link.textContent=({'ds as':'Fixed vs auto',sample:'Sample fit',ds:'Divergence',mask:'Masks'})[a.dataset.comp]||'Soller slits';
      $('.parts').append(link);
    }
  }
  const angle=$('#p-tth');
  if(angle){
    const run=document.createElement('button');
    run.className='sweep'; run.textContent='Run scan';
    angle.closest('.field').prepend(run);
    let timer;
    function stop(){clearInterval(timer);timer=null;run.textContent='Run scan'}
    angle.addEventListener('input',e=>{if(e.isTrusted)stop()});
    run.onclick=()=>{
      if(timer)return stop();
      run.textContent='Pause';
      if(+angle.value>=150) angle.value=2;
      timer=setInterval(()=>{
        angle.value=+angle.value+0.5;
        angle.dispatchEvent(new Event('input',{bubbles:true}));
        if(+angle.value>=150)stop();
      },55);
    };
  }
  const head=$('.page-head');
  if(head?.querySelector('p')){
    const d=document.createElement('details');
    d.innerHTML='<summary>How it works</summary>';
    d.append(...head.querySelectorAll(':scope > p'));
    head.append(d);
  }

})();
for(const tip of document.querySelectorAll('.tip')){
  const place=()=>{
    const r=tip.getBoundingClientRect(), edge=Math.min(125,innerWidth*.4)+16;
    tip.style.setProperty('--tip-x',Math.max(edge,Math.min(innerWidth-edge,r.left+r.width/2))-r.left+'px');
  };
  tip.addEventListener('focus',place);
  tip.addEventListener('mouseenter',place);
}

;(()=>{
 if(!matchMedia('(orientation: portrait) and (max-width: 740px) and (pointer: coarse)').matches || window.self!==window.top)return;
 const guide=document.createElement('button');
 guide.id='rotate-guide';
 guide.type='button';
 guide.style.cssText='position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;width:100%;height:100%;padding:16px;margin:0;border:none;border-radius:0;background:rgba(6,22,39,.42);color:white;text-align:center;touch-action:none;cursor:pointer;font:600 21px/1.3 system-ui';
 guide.innerHTML='<span style="box-sizing:border-box;width:min(100%,310px);padding:23px 14px;border:1px solid #ffffff44;border-radius:20px;background:rgba(9,32,51,.93);box-shadow:0 16px 54px #00152544"><svg style="display:block;width:68px;height:56px;margin:0 auto 12px" viewBox="0 0 68 56" fill="none" stroke="#64e0ca" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="19" width="54" height="32" rx="6"/><path d="M53 32v6M14 13Q30 -4 49 12m-11 0h11V2"/></svg>Rotate your phone<span style="display:block;color:#d0e2ec;font:400 15px/1.5 system-ui;margin:6px 0 18px">Use landscape for a wider view.</span><span style="display:inline-block;background:#66dfcb;color:#09273a;padding:11px 26px;border-radius:22px;font:600 15px system-ui">Tap to continue</span></span>';
 guide.onclick=()=>guide.remove();
 document.body.append(guide);
})();
