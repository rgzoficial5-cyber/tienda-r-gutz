(() => {
  'use strict';
  const KEY = 'rgutz-new-year-welcome-2027';
  // Temporada de Año Nuevo, hora de El Salvador. Solo en la entrada principal.
  const now = Date.now();
  if (now < Date.parse('2027-01-01T00:00:00-06:00') ||
      now >= Date.parse('2027-01-08T00:00:00-06:00') ||
      (location.hash && location.hash !== '#inicio') ||
      document.querySelector('dialog[open]') ||
      !('HTMLDialogElement' in window)) return;
  try { if (sessionStorage.getItem(KEY)) return; } catch (_) {}

  const dialog = document.createElement('dialog');
  dialog.id = 'rg27-welcome';
  dialog.setAttribute('aria-label', 'Feliz Año Nuevo 2027 de R-GUTZ');
  dialog.innerHTML = '<canvas class="rg27-canvas" aria-hidden="true"></canvas>' +
    '<button class="rg27-close" type="button" aria-label="Cerrar bienvenida">×</button>' +
    '<div class="rg27-content"><img class="rg27-poster" alt="Gracias 2026. ¡Feliz Año Nuevo 2027! Salud, amor y prosperidad. Gutty Gutty, R-GUTZ.">' +
    '<button class="rg27-enter" type="button">Entrar a R-GUTZ</button></div>';
  const poster = dialog.querySelector('img');
  const source = new URL('bienvenida-2027.webp', document.currentScript.src).href;
  let frame = 0, timer = 0, loadTimeout = 0, closed = false;
  const onResize = () => fit();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = dialog.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, particles = [], last = 0, nextBurst = 0, began = 0;

  function fit() {
    if (!ctx) return;
    w = dialog.clientWidth; h = dialog.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(w*dpr); canvas.height = Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  const colors = ['#ffda85','#ffd052','#f0a443','#f7edce','#ffffff','#b3d6ff'];
  function burst(x,y,n=46) {
    if (particles.length > 390) return;
    const scale = Math.min(1.15,Math.max(.7,w/700));
    const base = Math.random()*Math.PI*2;
    for (let i=0;i<n;i++) {
      const a=base+i/n*Math.PI*2+(Math.random()-.5)*.16;
      const speed=(1.4+Math.random()*4.8)*scale;
      particles.push({x,y,px:x,py:y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,
        life:50+Math.random()*35,max:85,c:colors[Math.floor(Math.random()*colors.length)],r:.7+Math.random()*1.65});
    }
  }
  function fire(now) {
    if (closed || reduce.matches) return;
    frame=requestAnimationFrame(fire);
    if (now-last<30) return;
    const dt=last?Math.min((now-last)/16.67,2):1;
    last=now;
    if (now>nextBurst) {
      const sides = [[.12,.18],[.88,.20],[.07,.65],[.93,.65],[.25,.07],[.75,.88]];
      const p=sides[Math.floor(Math.random()*sides.length)];
      burst((p[0]+(Math.random()-.5)*.1)*w,(p[1]+(Math.random()-.5)*.12)*h);
      nextBurst=now+290+Math.random()*360;
    }
    ctx.clearRect(0,0,w,h);
    ctx.globalCompositeOperation='screen';
    for (const p of particles) {
      p.px=p.x;p.py=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;
      p.vx*=Math.pow(.981,dt);p.vy=p.vy*Math.pow(.981,dt)+.035*dt;p.life-=dt;
      ctx.globalAlpha=Math.max(0,Math.min(1,p.life/38))*.85;
      ctx.strokeStyle=p.c;ctx.lineWidth=p.r;ctx.beginPath();ctx.moveTo(p.px-p.vx*2,p.py-p.vy*2);ctx.lineTo(p.x,p.y);ctx.stroke();
      ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r*.8,0,Math.PI*2);ctx.fill();
    }
    particles=particles.filter(p=>p.life>0);
    ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  }
  function finish() {
    if (closed) return;
    closed=true;
    clearTimeout(timer);clearTimeout(loadTimeout);cancelAnimationFrame(frame);
    window.removeEventListener('resize',onResize);
    if (dialog.open) dialog.close();
    dialog.remove();
  }
  dialog.querySelectorAll('button').forEach(b=>b.addEventListener('click',finish));
  dialog.addEventListener('cancel',e=>{e.preventDefault();finish();});
  dialog.addEventListener('close',finish);
  poster.addEventListener('error',finish,{once:true});
  poster.addEventListener('load',()=>{
    if (closed || document.querySelector('dialog[open]')) { finish(); return; }
    clearTimeout(loadTimeout);
    document.body.append(dialog);
    try { dialog.showModal(); } catch (_) { finish(); return; }
    try { sessionStorage.setItem(KEY,'1'); } catch (_) {}
    dialog.querySelector('.rg27-enter').focus();
    if (ctx && !reduce.matches) {
      fit();window.addEventListener('resize',onResize,{passive:true});
      burst(w*.13,h*.25,65);burst(w*.87,h*.22,65);burst(w*.10,h*.73,50);burst(w*.90,h*.70,50);
      frame=requestAnimationFrame(fire);
    }
    timer=setTimeout(finish,12000);
  },{once:true});
  // Fail open: never obstruct the shop if the image cannot load.
  loadTimeout=setTimeout(finish,4500);
  poster.src=source;
})();
