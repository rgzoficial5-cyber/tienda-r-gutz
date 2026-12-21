/* R-GUTZ · Dirección visual de portada.
 * Este archivo controla solamente el efecto visual inicial.
 * Cambiar los tonos aquí no modifica catálogo, ERP, precios ni pedidos.
 */
(() => {
  'use strict';
  const VISUAL = {
    enabled: true,
    background: '#252b22',
    backgroundLight: '#434b39',
    button: '#a14e40',
    silk: {
      shadow: [59, 31, 24],
      mid: [166, 86, 54],
      light: [248, 192, 141],
      seam: '#ebc39c'
    },
    fallSeconds: 2.8,
    swaySeconds: 10,
    maxFps: 24
  };
  const hero = document.querySelector('#inicio .hero');
  if (!hero || !VISUAL.enabled) return;
  const media = document.createElement('div');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', {alpha:true});
  if (!ctx) return;
  media.className = 'rgutz-textile';
  media.setAttribute('aria-hidden', 'true');
  canvas.setAttribute('aria-hidden', 'true');
  media.append(canvas);
  const content = document.createElement('div');
  content.className = 'rgutz-hero-copy';
  while (hero.firstChild) content.append(hero.firstChild);
  hero.append(content, media);
  hero.classList.add('rgutz-visual');
  hero.style.setProperty('--rgutz-bg', VISUAL.background);
  hero.style.setProperty('--rgutz-bg-light', VISUAL.backgroundLight);
  hero.style.setProperty('--rgutz-cta', VISUAL.button);
  const css = document.createElement('style');
  css.textContent = `
  #inicio .hero.rgutz-visual{
    isolation:isolate;display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,.88fr);
    align-items:center;gap:clamp(8px,2vw,28px);min-height:490px;
    background:radial-gradient(ellipse at 85% 35%,var(--rgutz-bg-light) 0%,var(--rgutz-bg) 64%);
    padding:clamp(36px,5vw,72px);border-radius:4px 75px 4px 4px;
  }
  #inicio .hero.rgutz-visual::after{display:none}
  #inicio .rgutz-hero-copy{position:relative;z-index:2;min-width:0}
  #inicio .rgutz-hero-copy small{display:block;color:#e7c9ad;letter-spacing:.095em;font-size:12px;font-weight:650}
  #inicio .rgutz-hero-copy h1{color:#f8f1e5;font-size:clamp(40px,5.1vw,72px);line-height:1.04;letter-spacing:-.035em;margin:20px 0}
  #inicio .rgutz-hero-copy p{color:#e8dfd0;margin:0 0 26px;font-size:clamp(16px,1.8vw,19px)}
  #inicio .rgutz-hero-copy button{margin:0 6px 8px 0;font-weight:600;background:transparent;border:1px solid #d6c7b2;color:#fff}
  #inicio .rgutz-hero-copy button.cta{background:var(--rgutz-cta);border-color:var(--rgutz-cta)}
  #inicio .rgutz-textile{position:relative;align-self:stretch;min-height:390px;pointer-events:none;overflow:hidden;margin:-25px -24px -28px 0}
  #inicio .rgutz-textile canvas{display:block;position:absolute;inset:0;width:100%;height:100%}
  @media(max-width:760px){
    #inicio .hero.rgutz-visual{display:flex;flex-direction:column;align-items:stretch;gap:0;padding:30px 24px 0;min-height:0;border-radius:4px 48px 4px 4px}
    #inicio .rgutz-hero-copy h1{font-size:clamp(36px,8.4vw,58px);margin:15px 0}
    #inicio .rgutz-hero-copy p{margin-bottom:18px}
    #inicio .rgutz-textile{margin:0 -24px;min-height:clamp(180px,52vw,300px)}
    #inicio .rgutz-hero-copy button{font-size:14px;padding:10px 13px}
  }
  @media(prefers-reduced-motion:reduce){#inicio .rgutz-visual *{animation:none!important;transition:none!important}}
  `;
  document.head.append(css);

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const TAU=2*Math.PI;
  const COLS=100, ROWS=34, REF_W=520, REF_H=565;
  let frame=0, onscreen=true, start=0, last=0, w=0, h=0;
  let rendered=false;
  const clamp=(v,min=0,max=1)=>Math.max(min,Math.min(max,v));
  const blend=(a,b,k)=>a.map((v,i)=>Math.round(v+(b[i]-v)*k));
  const rgb=a=>'rgb('+a.join(',')+')';
  const ease=x=>1-Math.pow(1-clamp(x),3);

  // Parametric fabric: longitudinal folds, curved hem and a restrained sway.
  function point(u,v,t,drop){
    const phase=t*TAU/VISUAL.swaySeconds;
    const f=(u*4.55+v*.31+Math.sin(v*3.2)*.19)*TAU + .20*Math.sin(phase+v*2.2);
    const width=315+103*Math.sin(v*Math.PI*.93);
    const center=297-72*v+31*Math.sin(v*Math.PI);
    const sway=12*Math.sin(phase*.72+v*3.2)*v*v;
    const x=center+(u-.5)*width + 13*Math.sin(f)*(.4+.6*v) + sway;
    const top=-64 + (u-.5)*52;
    const hem=25*Math.sin(u*TAU*2.15+.52)+9*Math.cos(u*TAU*5);
    const y=top+v*570+hem*Math.pow(v,6)+drop;
    return {x,y,f};
  }
  function silkColor(u,v,t){
    const phase=t*TAU/VISUAL.swaySeconds;
    const f=(u*4.55+v*.31+Math.sin(v*3.2)*.19)*TAU + .20*Math.sin(phase+v*2.2);
    const ridge=Math.sin(f+.28);
    // Soft grazing light over the cloth plus small satin highlights.
    const broad=clamp(.48+.43*ridge+.08*Math.sin(u*TAU*1.2-v*2.5));
    const sheen=Math.pow(clamp((ridge+.1)/1.1),7)*.56;
    let c=blend(VISUAL.silk.shadow,VISUAL.silk.mid,broad);
    c=blend(c,VISUAL.silk.light,clamp(sheen+Math.max(0,broad-.55)*.38));
    const depth=clamp(.82+.18*Math.cos(v*Math.PI*.72)+.06*Math.sin(u*4));
    return rgb(c.map(n=>Math.round(n*depth)));
  }
  function traceOutline(t,drop){
    ctx.beginPath();
    let p=point(0,0,t,drop);ctx.moveTo(p.x,p.y);
    for(let j=1;j<=ROWS;j++){p=point(0,j/ROWS,t,drop);ctx.lineTo(p.x,p.y)}
    for(let i=1;i<=COLS;i++){p=point(i/COLS,1,t,drop);ctx.lineTo(p.x,p.y)}
    for(let j=ROWS-1;j>=0;j--){p=point(1,j/ROWS,t,drop);ctx.lineTo(p.x,p.y)}
    for(let i=COLS-1;i>=0;i--){p=point(i/COLS,0,t,drop);ctx.lineTo(p.x,p.y)}
    ctx.closePath();
  }
  function draw(t){
    if(!w||!h)return;
    const dpr=Math.min(devicePixelRatio||1,1.75);
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
    const scale=Math.max(.01,Math.min(w/REF_W,h/REF_H));
    ctx.save();ctx.translate((w-REF_W*scale)/2,(h-REF_H*scale)/2);ctx.scale(scale,scale);
    const drop=motion.matches?0:-280*(1-ease(t/VISUAL.fallSeconds));
    // A gentle floor shadow anchors the descending silhouette.
    ctx.save();ctx.translate(243,548);ctx.scale(1,.14);
    const shadow=ctx.createRadialGradient(0,0,8,0,0,170);shadow.addColorStop(0,'rgba(5,8,5,.42)');shadow.addColorStop(1,'rgba(5,8,5,0)');
    ctx.fillStyle=shadow;ctx.fillRect(-180,-180,360,360);ctx.restore();
    traceOutline(t,drop);ctx.save();ctx.shadowBlur=28;ctx.shadowOffsetX=12;ctx.shadowOffsetY=19;ctx.shadowColor='rgba(0,0,0,.38)';ctx.fillStyle=rgb(VISUAL.silk.shadow);ctx.fill();ctx.restore();
    ctx.save();traceOutline(t,drop);ctx.clip();
    // Each strip has a curved perspective and its own woven-satin lighting.
    for(let i=0;i<COLS;i++){
      const u=i/COLS, u1=Math.min(1,(i+1.12)/COLS);
      const g=ctx.createLinearGradient(0,-60+drop,0,510+drop);
      for(let j=0;j<=6;j++)g.addColorStop(j/6,silkColor((u+u1)/2,j/6,t));
      ctx.beginPath();
      let p=point(u,0,t,drop);ctx.moveTo(p.x,p.y);
      for(let j=1;j<=ROWS;j++){p=point(u,j/ROWS,t,drop);ctx.lineTo(p.x,p.y)}
      for(let j=ROWS;j>=0;j--){p=point(u1,j/ROWS,t,drop);ctx.lineTo(p.x,p.y)}
      ctx.closePath();ctx.fillStyle=g;ctx.fill();
    }
    // Faint warp threads and a narrow sewn hem evoke real confection.
    ctx.globalAlpha=.055;ctx.strokeStyle='#fff3d9';ctx.lineWidth=.65;
    for(let i=0;i<=72;i++){ctx.beginPath();for(let j=0;j<=14;j++){const p=point(i/72,j/14,t,drop);j?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y)}ctx.stroke()}
    ctx.globalAlpha=.55;ctx.strokeStyle=VISUAL.silk.seam;ctx.lineWidth=1.05;ctx.setLineDash([2.1,3.2]);ctx.beginPath();
    for(let i=0;i<=COLS;i++){const p=point(i/COLS,.981,t,drop);i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y)}ctx.stroke();
    ctx.restore();ctx.restore();
    rendered=true;
  }
  function resize(){
    const r=media.getBoundingClientRect();if(r.width<1||r.height<1)return;
    const dpr=Math.min(devicePixelRatio||1,1.75);
    if(Math.abs(w-r.width)<.5&&Math.abs(h-r.height)<.5&&rendered)return;
    if(!start)start=performance.now();w=r.width;h=r.height;canvas.width=Math.ceil(w*dpr);canvas.height=Math.ceil(h*dpr);draw(motion.matches?VISUAL.fallSeconds:Math.max(0,(performance.now()-start)/1000));
  }
  function stop(){if(frame)cancelAnimationFrame(frame);frame=0}
  function tick(now){
    frame=0;if(!onscreen||document.hidden||motion.matches||!w||!h)return;
    if(now-last>=1000/VISUAL.maxFps){draw((now-start)/1000);last=now}
    frame=requestAnimationFrame(tick);
  }
  function resume(){
    if(motion.matches){stop();draw(VISUAL.fallSeconds);return}
    if(!frame&&onscreen&&!document.hidden&&w&&h){if(!start)start=performance.now();frame=requestAnimationFrame(tick)}
  }
  if('ResizeObserver' in window)new ResizeObserver(()=>{resize();resume()}).observe(media);else window.addEventListener('resize',resize);
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{onscreen=entry.isIntersecting;onscreen?resume():stop()},{threshold:.01}).observe(hero);
  document.addEventListener('visibilitychange',()=>document.hidden?stop():resume());
  if(motion.addEventListener)motion.addEventListener('change',()=>{stop();resize();resume()});
  resize();resume();
})();
