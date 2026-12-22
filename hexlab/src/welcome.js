export const WELCOME_LINES=[
 '너도 해커가 되고 싶어?',
 '좋아. 여기서는 누구나 해커가 될 수 있어.',
 '사실, 너도 누군가의 시스템을 해킹해 보고 싶었잖아.',
 '누구에게나 숨겨둔 어두운 호기심이 있어.',
 '그 어두운 마음, 여기서 마음껏 풀어봐.',
 '이곳은 가상의 시스템이 네 무대가 되는 해킹 월드야.',
 '무너뜨려 보고, 고쳐 보고, 다시 지켜내 봐.',
 '네 첫 번째 미션, 지금 시작할까?'
];

export function renderWelcome(icon){
 return `<style>body.welcome-mode #main-content{padding:0;isolation:isolate}
body.welcome-mode .app-shell{padding-bottom:0}
.welcome-stage.hx-gate{--edge:max(20px,5vw,calc((100% - 1600px)/2));display:block;position:relative;isolation:isolate;overflow:hidden;max-width:none;width:100%;height:100vh;height:100svh;min-height:540px;background:radial-gradient(ellipse at 57% 43%,#0a674b 0%,#04362aff 28%,#031914f5 52%,#010906ef 77%);color:#effff8}
.hx-gate .welcome-top{position:absolute;z-index:6;inset:0 var(--edge) auto;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:clamp(18px,3.2vh,42px) 0;border:0}
.hx-gate .intro-logo{font-size:clamp(18px,2vw,30px)}
.hx-gate .welcome-top>span{color:#a9cfbd;margin-left:auto;margin-right:22px;letter-spacing:.12em}
.hx-gate .welcome-quick-entry{width:auto;min-width:0;height:auto;padding:12px 20px;display:flex;align-items:center;gap:14px;border-radius:40px;background:#031b15a8;color:white;border:1px solid #b8ffe260;text-decoration:none;font:600 14px var(--sans);transition:.3s}
.hx-art{position:absolute;inset:0;pointer-events:none;z-index:-1}
.hx-art img{display:block;position:absolute;left:56%;top:42%;height:99%;width:min(95vw,134vh);transform:translate(-50%,-50%);object-fit:cover;object-position:50% 43%;mask-image:radial-gradient(ellipse closest-side,black 18%,#000c 44%,transparent 88%);opacity:.87;filter:saturate(1.28);animation:gate-arrive 1.55s ease-out}
.hx-art canvas{display:block;width:100%;height:100%;position:absolute;inset:0}
.hx-loupe{position:absolute;width:min(32vw,480px);aspect-ratio:1;mask-image:radial-gradient(black,transparent 68%);backdrop-filter:blur(13px);opacity:0;transform:translate(-50%,-50%);transition:opacity .35s;pointer-events:none}
.hx-art:after{content:'';position:absolute;inset:0;background:linear-gradient(0deg,#010906 0%,transparent 44%)}
.hx-gate .hx-intro-text{position:absolute;top:18%;left:var(--edge);width:36%;word-break:keep-all;text-shadow:0 2px 18px #02120d}
.hx-gate .hx-intro-text small{font:11px var(--mono);color:#70ffc0;letter-spacing:.14em}
.hx-gate #welcome-title{font:650 clamp(22px,2.45vw,48px)/1.35 var(--sans);letter-spacing:-.055em;color:#f3fff9;margin:16px 0 0;max-width:15em;text-wrap:balance}
.hx-gate [data-greeting-line]{display:none}
.hx-gate [data-greeting-line].is-current{display:block;animation:gate-lift .72s cubic-bezier(.18,.76,.25,1) both}
.hx-gate .gate-word{position:absolute;bottom:14.5%;left:0;width:100%;font:700 min(23.2vw,30svh)/.92 Arial,sans-serif;letter-spacing:-.045em;text-align:center;padding-right:.045em;background:linear-gradient(175deg,#f6fff9 26%,#b8ffe5 60%,#37ffaf 92%);background-clip:text;-webkit-text-fill-color:transparent;animation:gate-lift 1.05s .12s both;pointer-events:none}
.hx-gate .gate-bottom{position:absolute;bottom:max(4svh,env(safe-area-inset-bottom));left:var(--edge);right:calc(var(--edge) + 58px);display:flex;align-items:center;gap:24px}
.hx-gate .gate-progress{display:flex;align-items:center;gap:12px;font:12px var(--mono);color:#98c5ae}
.gate-progress b{color:#57ffc0;font-weight:500}
.gate-bar{width:clamp(80px,12vw,240px);height:2px;background:#b0ffdf42;overflow:hidden}
.gate-bar i{display:block;background:#58ffad;width:100%;height:100%;transform-origin:left;transition:transform .65s}
.hx-gate #welcome-skip{background:none;border:0;padding:10px 0;font:500 13px var(--sans);color:#c9e4d6}
.hx-gate #welcome-enter{display:flex;align-items:center;justify-content:center;gap:25px;padding:0 24px;min-height:52px;color:#001d13;background:#55ffc1;border:0;border-radius:100px;font:700 16px var(--sans);margin-left:auto;transition:.3s;white-space:nowrap}
.hx-gate #welcome-enter svg{width:19px;height:19px;transition:transform .3s}
.hx-gate #welcome-enter:hover,.hx-gate .welcome-quick-entry:hover{background:white;color:#002217;box-shadow:0 0 36px #42ffc534}
.hx-gate #welcome-enter:hover svg{transform:translateX(4px)}
.hx-gate button:focus-visible,.hx-gate a:focus-visible{outline:2px solid #fff;outline-offset:5px}
.welcome-mode #bgm-player:not(:hover):not(:focus-within){width:44px;min-width:0;height:44px;display:grid;place-content:center;padding:0;border:0;right:14px;background:transparent}
.welcome-mode #bgm-player:not(:hover):not(:focus-within) :is(.bgm-heading,.bgm-volume,.bgm-caption){display:none}
.welcome-mode #bgm-player:not(:hover):not(:focus-within) .bgm-controls{margin:0}
.welcome-mode #bgm-player:not(:hover):not(:focus-within) .bgm-toggle{border-radius:50%;background:#031910}
@keyframes gate-lift{from{opacity:0;translate:0 25px;filter:blur(12px)}to{opacity:1;translate:0 0;filter:none}}
@keyframes gate-arrive{from{opacity:0;scale:1.12;filter:blur(20px)}}
@media(max-width:1000px) and (orientation:portrait){
.hx-gate .hx-intro-text{top:13%;width:86%;left:7%;text-align:center}
.hx-gate #welcome-title{margin:10px auto;max-width:none;font-size:clamp(21px,4vw,34px)}
.hx-art img{top:49%;left:50%;width:125vw;height:72%}
.hx-gate .gate-word{bottom:16%;font-size:23vw}
.hx-loupe{display:none}}
@media(max-width:720px){
.hx-gate .welcome-top>span{display:none}
.hx-gate .welcome-quick-entry{font-size:12px;padding:10px 14px;gap:8px}
.hx-gate .gate-bottom{left:var(--edge);right:var(--edge);bottom:4%;gap:10px;flex-wrap:wrap}
.hx-gate #welcome-enter{min-height:48px;font-size:14px;gap:10px;padding:0 20px;margin:0}
.hx-gate .gate-progress{width:100%;font-size:10px;gap:10px}
.hx-gate .gate-bar{flex:1}
.hx-gate #welcome-skip{order:3;font-size:12px}
.hx-gate .gate-word{bottom:20%;font-size:22vw}
.hx-art img{width:146vw;height:64%}
.hx-gate .hx-intro-text small{font-size:10px}
.hx-gate #welcome-title{font-size:clamp(19px,5vw,30px)}
}
@media(max-width:370px){.hx-gate #welcome-enter{padding:0 12px;font-size:13px}.hx-gate #welcome-skip{font-size:11px}}
@media(max-height:600px) and (orientation:landscape){
.welcome-stage.hx-gate{min-height:360px}
.hx-gate .welcome-top{padding:10px 0}.hx-gate .welcome-top>span{display:none}
.hx-gate .hx-intro-text{top:22%;width:42%}.hx-gate #welcome-title{margin-top:6px;font-size:clamp(16px,2.4vw,22px)}
.hx-gate .gate-word{font-size:24svh;bottom:20%}.hx-art img{left:63%;width:70vw;height:98%}
.hx-gate .gate-bottom{flex-wrap:nowrap;bottom:3%;right:70px;gap:12px}
.hx-gate .gate-progress{width:auto}.hx-gate .gate-bar{flex:auto;width:60px}
.hx-gate #welcome-enter{margin-left:auto;min-height:40px;padding:0 15px;font-size:13px}
.hx-gate #welcome-skip{order:0;font-size:12px}}
@media(prefers-reduced-motion:reduce){.hx-gate *{animation:none!important;transition:none!important}.hx-loupe{display:none}}
@media(max-width:720px){.hx-gate .hx-intro-text{top:max(86px,13%)}.hx-gate .gate-word{bottom:max(115px,19%)}.hx-gate .gate-bottom{bottom:3.5%}.hx-gate .gate-progress{margin-right:54px}.hx-gate .hx-art img{height:62%;top:48%}}
@media(max-height:650px) and (orientation:portrait){.hx-gate #welcome-title{font-size:18px;margin-top:5px}.hx-gate .hx-intro-text{top:75px}.hx-gate .gate-word{bottom:96px;font-size:min(21vw,12vh)}}
@media(max-height:600px) and (orientation:landscape){.hx-gate .gate-word{bottom:20%;font-size:24svh}.hx-gate .hx-intro-text{top:22%}.hx-gate .gate-progress{margin-right:0}}
</style>
<section class="welcome-stage hx-gate" aria-labelledby="welcome-title">
<div class="welcome-top"><a class="intro-logo" href="#/">${icon('terminal')} HEX<span>LAB</span></a><span><i class="signal-dot"></i> SECURE CHANNEL / CONNECTED</span><a class="welcome-quick-entry" href="#/home">메인 바로 입장 →</a></div>
<div class="hx-art" aria-hidden="true"><img src="./anonymous.png" alt="" fetchpriority="high"><canvas></canvas><div class="hx-loupe"></div></div>
<div class="hx-intro-text"><small>01　/　WELCOME, OPERATOR</small><h1 id="welcome-title"><span class="sr-only">${WELCOME_LINES.join(' ')}</span>${WELCOME_LINES.map((s,i)=>`<span data-greeting-line="${i}" class="${i?'':'is-current'}" aria-hidden="true">${s}</span>`).join('')}</h1></div>
<div class="gate-word" aria-hidden="true">HEXLAB</div>
<div class="gate-bottom"><div class="gate-progress" aria-hidden="true"><b>01</b><div class="gate-bar"><i></i></div>08</div><button id="welcome-skip">인사말 건너뛰기</button><button id="welcome-enter">메인으로 입장 ${icon('arrow')}</button></div>
</section>`;
}

export function mountWelcome(root,onEnter){
 const lifecycle=new AbortController(),opts={signal:lifecycle.signal},reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const find=q=>root.querySelector(q),stage=find('.hx-gate'),lines=[...root.querySelectorAll('[data-greeting-line]')],skip=find('#welcome-skip'),bar=find('.gate-bar i'),count=find('.gate-progress b');
 const canvas=find('.hx-art canvas'),ctx=canvas.getContext('2d'),lens=find('.hx-loupe');
 let w,h,frame=0,timer=0,index=0,mx=0,my=0,leaving=false,prev=-100;
 function draw(t){
  if(!ctx||lifecycle.signal.aborted)return;
  if(!reduced.matches)frame=requestAnimationFrame(draw);
  if(t-prev<30&&!reduced.matches)return;prev=t;
  ctx.clearRect(0,0,w,h);
  const narrow=w<=1000&&h>w,clock=reduced.matches?1:t*.00036;
  ctx.save();ctx.translate(w*(narrow?.5:.56)+mx*14,h*(narrow?.48:.42)+my*12);
  ctx.globalCompositeOperation='lighter';
  const size=Math.min(w*(narrow?.66:.47),h*(narrow?.37:.59));
  for(let j=0;j<44;j++){
   let k=j/43,a=clock*.55+k*1.32;
   ctx.beginPath();
   for(let n=0;n<=132;n++){
    let u=n*Math.PI/66,rad=size*(.82+.16*k+.12*Math.sin(4*u+clock+3*k)+.05*Math.sin(3*u-clock)),x=rad*Math.cos(u),y=rad*Math.sin(u)*(.73+.12*Math.sin(3*k+clock));
    ctx.lineTo(x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a))
   }
   ctx.closePath();ctx.strokeStyle='rgba(47,255,176,'+(.07+.25*Math.pow(Math.cos(5*k+clock),8))+')';ctx.lineWidth=.9;ctx.stroke();
  }
  ctx.restore();
 }
 function resize(){
  cancelAnimationFrame(frame);w=stage.clientWidth;h=stage.clientHeight;let dpr=Math.min(devicePixelRatio||1,2);
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx?.setTransform(dpr,0,0,dpr,0,0);prev=-100;draw(performance.now())
 }
 const observer=new ResizeObserver(resize);observer.observe(stage);resize();
 stage.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||reduced.matches)return;
  let b=stage.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;mx=x/w-.5;my=y/h-.5;
  lens.style.cssText='opacity:1;left:'+x+'px;top:'+y+'px'
 },opts);
 stage.addEventListener('pointerleave',()=>{mx=my=0;lens.style.opacity=0},opts);
 function show(i){
  clearTimeout(timer);index=i;
  lines.forEach((n,k)=>n.classList.toggle('is-current',k===i));
  count.textContent=String(i+1).padStart(2,'0');bar.style.transform='scaleX('+((i+1)/lines.length)+')';
  let done=i===lines.length-1;
  skip.textContent=done?'인사 다시 보기':reduced.matches?'다음 인사말':'인사말 건너뛰기';
  if(!done&&!reduced.matches)timer=setTimeout(()=>show(i+1),Math.max(2400,WELCOME_LINES[i].length*108))
 }
 skip.addEventListener('click',()=>show(index===lines.length-1?0:reduced.matches?index+1:lines.length-1),opts);
 reduced.addEventListener('change',()=>{resize();show(index)},opts);
 function enter(event){
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();if(leaving)return;leaving=true;
  const photo=find('.hx-art img'),word=find('.gate-word'),before=[photo,word].map(el=>el.getBoundingClientRect());
  const animate=!reduced.matches&&typeof stage.animate==='function';
  let cover;
  if(animate){
   cover=document.createElement('div');cover.setAttribute('aria-hidden','true');
   cover.style.cssText='position:fixed;inset:0;z-index:500;pointer-events:none;background:radial-gradient(ellipse at 56% 42%,#094833,#010a08 77%);overflow:hidden';
   const copy=canvas.cloneNode();copy.getContext('2d')?.drawImage(canvas,0,0);copy.style.cssText='width:100%;height:100%;display:block';cover.append(copy);
   for(const el of [photo,word]){
    let r=el.getBoundingClientRect(),style=getComputedStyle(el),ghost=el.cloneNode(true);
    ghost.style.cssText='position:absolute;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;pointer-events:none;';
    for(const prop of ['font','letter-spacing','background','background-clip','-webkit-text-fill-color','padding-right','text-align','mask-image','object-fit','object-position','opacity','filter'])ghost.style.setProperty(prop,style.getPropertyValue(prop));
    cover.append(ghost)
   }
   document.body.append(cover);
  }
  try{onEnter()}catch(e){cover?.remove();throw e}
  const title=find('.hx-cover h1'),image=find('.hx-cover .intro-visual img');
  if(title){title.tabIndex=-1;title.focus({preventScroll:true})}
  if(!cover||!title||!image){cover?.remove();return}
  const timing={duration:970,easing:'cubic-bezier(.22,.72,.16,1)',fill:'both'};
  title.style.animation='none';title.style.outline='none';
  [image,title].forEach((el,i)=>{
   const to=el.getBoundingClientRect(),from=before[i],dx=from.left+from.width/2-to.left-to.width/2,dy=from.top+from.height/2-to.top-to.height/2;
   if(!to.width||!to.height)return;
   let start='translate('+dx+'px,'+dy+'px) scale('+from.width/to.width+','+from.height/to.height+')';
   const base=getComputedStyle(el).transform;
   el.animate([{transform:start+' '+(base==='none'?'':base)},{transform:base}],{...timing,fill:'none'});
   cover.children[i+1].animate([{transform:'none'},{transform:'translate('+(-dx)+'px,'+(-dy)+'px) scale('+to.width/from.width+','+to.height/from.height+')'}],timing)
  });
  cover.animate([{opacity:1},{opacity:0}],{duration:740,easing:'ease-in-out',fill:'forwards'}).finished.then(()=>cover.remove(),()=>cover.remove());
 }
 find('#welcome-enter').addEventListener('click',enter,opts);find('.welcome-quick-entry').addEventListener('click',enter,opts);
 show(0);return()=>{clearTimeout(timer);cancelAnimationFrame(frame);observer.disconnect();lifecycle.abort()};
}