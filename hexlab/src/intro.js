const steps=items=>`<ol class="experience-steps">${items.map(([title,copy],i)=>`<li><span>0${i+1}</span><div><strong>${title}</strong><p>${copy}</p></div></li>`).join('')}</ol>`;
const scenes={SCAN:['scan-core','빛나는 스캔 링과 보안 방패에 둘러싸인 3D 지구'],SANDBOX:['web-workspace','코드와 웹 화면이 떠 있는 유리 큐브 실습 공간'],DEFENSE:['defense-core','가상 파일을 보호하는 녹색 방패와 붉은 악성코드 상징'],OPERATOR:['code-terminal','코드가 쏟아지는 홀로그램 터미널과 키보드']};
const pane=(label,content,foot)=>{const [scene,alt]=scenes[label.split(' /')[0]];return `<div class="experience-demo"><div class="tour-pane-top"><span><i></i><i></i><i></i></span><b>${label}</b><em>PREVIEW</em></div><div class="tour-scene"><img class="tour-floating" src="./sections/${scene}.png" alt="${alt}" width="1536" height="1024" loading="lazy" decoding="async"></div>${content}<div class="tour-pane-foot"><span class="signal-dot"></span>${foot}</div></div>`;};

export function renderIntroDetails(icon){
 return `<style>body:has(.hx-cover) #main-content{overflow:clip;padding-top:0}
body:has(.hx-cover) .intro-container{width:100%;max-width:1600px;margin:auto;position:relative}
body:has(.hx-cover) .intro-topline{position:absolute;top:22px;left:0;right:0;z-index:4;margin:0}
body:has(.hx-cover) .intro-logo{font-size:clamp(18px,2vw,30px)}
.hx-toplink,.hx-link{display:inline-flex;align-items:center;justify-content:center;border:1px solid #b8ffe263;border-radius:100px;padding:12px 20px;color:#e9fff8;text-decoration:none;font-weight:700;font-size:14px;background:#04140fad;gap:18px;transition:.3s}
.hx-link{background:#55ffc1;color:#031810;border-color:transparent}
.hx-toplink:hover,.hx-link:hover{background:white;color:#031810;transform:translateY(-2px)}
.intro-container .intro-hero.hx-cover{--zoom:1;position:relative;display:block;height:calc(100svh - 56px);min-height:610px;margin:0;padding:0;isolation:isolate}
.hx-cover:before{content:'';position:absolute;inset:0 calc(50% - 50vw);z-index:-3;background:radial-gradient(ellipse at 67% 43%,#075440,#00251cca 31%,#010a08eb 68%)}
.hx-cover .intro-visual{position:absolute!important;inset:0 calc(50% - 50vw)!important;width:100vw!important;height:100%!important;min-height:0;aspect-ratio:auto;max-width:none;overflow:hidden;border:0;box-shadow:none;background:transparent;border-radius:0;z-index:-1;margin:0;pointer-events:none}
.hx-cover .intro-visual>img{position:absolute;top:0;left:63%;width:max(78vw,760px);height:110%;max-width:none;object-fit:cover;object-position:50% 40%;transform:translateX(-50%) scale(var(--zoom,1));mask-image:radial-gradient(ellipse closest-side,#000 40%,transparent 100%);animation:none;filter:saturate(1.3) brightness(1.2);opacity:1}
.hx-cover .intro-visual:before,.hx-cover .intro-visual:after,.hx-cover .intro-visual>:not(img),.hx-cover .intro-system,.hx-cover .eyebrow{display:none!important}
.hx-cover .intro-copy{position:static;display:block;padding:0;max-width:none;color:white}
.hx-cover .intro-copy>p{padding:0;margin:0;position:absolute;left:0;top:20%;font:600 calc(clamp(19px,2vw,35px) + 2px)/1.55 Arial,sans-serif;color:#eefff9;letter-spacing:-.05em;text-shadow:0 2px 18px #00140d;animation:hx-rise .85s both}
.hx-cover .intro-copy h1{position:absolute;bottom:8%;left:0;right:0;white-space:nowrap;font:700 min(23vw,32svh,402px)/.95 Arial,sans-serif;letter-spacing:-.042em;margin:0;color:#f1fff9;text-align:center;background:linear-gradient(175deg,#f4fff9 32%,#b8ffe5 58%,#37ffaf 90%);background-clip:text;-webkit-text-fill-color:transparent;animation:hx-rise 1s .16s both;pointer-events:none;filter:drop-shadow(0 5px 25px #001c1855)}
.hx-actions{display:flex;gap:10px;position:absolute;left:0;top:calc(20% + clamp(86px,7.8vw,145px));animation:hx-rise .9s .12s both}
.hx-actions #intro-guide{min-height:44px;border-radius:50px;white-space:nowrap;margin:0;padding:0 18px;color:#eafff3;background:#04140f8c;border:1px solid #ceffe65c}
.hx-orbits{position:absolute;left:64%;top:45%;width:min(80vw,116vh);aspect-ratio:1;transform:translate(-50%,-50%) rotate(-25deg);z-index:-2}
.hx-orbits i{position:absolute;inset:0;border:1px solid #69ffd648;border-radius:50%;transform:rotate(var(--a)) scaleY(.56);animation:hx-flux 10s ease-in-out infinite alternate}
.hx-orbits i:nth-child(5n){border-color:#71ffd69e;box-shadow:inset 0 0 25px #00ffa81a}
@keyframes hx-flux{to{transform:rotate(calc(var(--a) + 38deg)) scaleY(.74)}}
@keyframes hx-rise{from{opacity:0;translate:0 38px;clip-path:inset(0 0 100%)}to{opacity:1;translate:0;clip-path:inset(0)}}
.hx-lens{position:absolute;pointer-events:none;width:32vw;aspect-ratio:1;backdrop-filter:blur(14px);mask-image:radial-gradient(black,transparent 69%);transform:translate(-50%,-50%);opacity:0;transition:opacity .25s;z-index:-1}
.hx-story{height:175svh;position:relative;margin-bottom:7vh}
.hx-statement{position:sticky;top:0;display:grid;align-content:center;justify-items:center;text-align:center;height:100svh;font:700 clamp(24px,4.7vw,85px)/1.4 Arial,sans-serif;letter-spacing:-.065em;color:#f1fff6}
.hx-statement span:last-child{color:#45ffae}
.hx-statement:before{content:'';width:100%;height:100%;position:absolute;z-index:-1;background:radial-gradient(ellipse closest-side,#005f392e,transparent)}
.intro-container:has(.hx-cover) .choose-heading{margin:0 0 36px;display:flex;align-items:end;gap:20px;flex-wrap:wrap;scroll-margin-top:100px}
.intro-container:has(.hx-cover) .choose-heading h2{font:700 clamp(34px,5.5vw,95px)/1.06 Arial;letter-spacing:-.07em;color:#e5fff4}



.intro-container:has(.hx-cover) .intro-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(16px,1.6vw,28px);margin:0 0 7vh;overflow:visible}
.intro-container:has(.hx-cover) .intro-card{min-width:0;min-height:clamp(264px,20vw,324px);border-radius:25px;padding:clamp(22px,2.1vw,36px);background:radial-gradient(ellipse at right top,#0c392b,#061310 72%);transition:transform .35s,border-color .35s}
.intro-container:has(.hx-cover) .intro-card:hover{transform:translateY(-7px);border-color:#51ffb0}
.intro-container:has(.hx-cover) .intro-card h3{font-size:clamp(20px,1.9vw,32px);line-height:1.35;letter-spacing:-.055em}
.intro-container:has(.hx-cover) .experience-section{scroll-margin-top:100px;border-top:1px solid #57ffb81c;padding-block:clamp(64px,10vw,175px)}
.intro-container:has(.hx-cover) .experience-demo{border-radius:28px}
.intro-container:has(.hx-cover) .experience-nav{max-width:100%;width:fit-content;display:flex;flex-wrap:nowrap;overflow-x:auto;justify-content:start;scrollbar-width:thin}
.intro-container:has(.hx-cover) .experience-nav button{flex-shrink:0}
body:has(.hx-cover) #bgm-player:not(:hover):not(:focus-within){width:48px;padding:5px;min-width:0;right:14px;border-radius:50%}
body:has(.hx-cover) #bgm-player:not(:hover):not(:focus-within) :is(.bgm-heading,.bgm-caption,.bgm-volume){display:none}
body:has(.hx-cover) #bgm-player .bgm-controls{margin:0}
@media(max-width:1024px){.intro-container:has(.hx-cover) .intro-card{min-width:0}.hx-cover .intro-visual>img{left:68%}.intro-container:has(.hx-cover) .tour-progress{display:none}}
@media(max-width:700px){
.hx-cover .intro-visual>img{top:19%;left:54%;width:165vw;height:78%;object-position:center}
.hx-orbits{width:135vw;top:58%;left:51%}
.hx-cover .intro-copy h1{font-size:22vw;bottom:10%}
.hx-cover .intro-copy>p{top:14%;font-size:calc(clamp(16px,4.55vw,24px) + 2px)}
.hx-actions{top:calc(14% + 17vw);gap:7px}
.hx-actions #intro-guide,.hx-link,.hx-toplink{font-size:12px;padding:0 13px;min-height:39px;gap:6px}
.hx-actions #intro-guide svg{display:none}
.hx-statement{font-size:5.6vw}
.intro-container:has(.hx-cover) .intro-card{min-height:266px}
.intro-container:has(.hx-cover) .choose-heading{gap:14px}
.intro-container:has(.hx-cover) .choose-heading h2{width:100%}

.hx-lens{display:none}}
@media(prefers-reduced-motion:reduce){.hx-cover *{animation:none!important}.hx-lens{display:none}.hx-story,.hx-statement{height:65svh}}
.intro-container:has(.hx-cover) .intro-card{overflow:hidden;position:relative;isolation:isolate}
.intro-container:has(.hx-cover) .intro-card:after{content:'';position:absolute;inset:20% -20% -12% 14%;background:var(--scene) center/contain no-repeat;opacity:.36;mask-image:radial-gradient(ellipse,#000 28%,transparent 68%);pointer-events:none;transition:transform .65s,opacity .45s;z-index:-1}
.intro-container:has(.hx-cover) .intro-card:hover:after{transform:scale(1.12);opacity:.6}
.intro-container:has(.hx-cover) .intro-card p{font-size:14px;line-height:1.65;text-shadow:0 1px 6px #001b0d}
.intro-container:has(.hx-cover) .intro-card-bottom{color:#d8ffec}
.hx-cover .intro-copy h1{padding-right:.04em}
.hx-actions #intro-guide{min-width:0;width:auto}
body:has(.hx-cover) #bgm-player:not(:hover):not(:focus-within){display:grid;place-content:center;padding:0;width:44px;height:44px;border:none;background:transparent}
body:has(.hx-cover) #bgm-player:not(:hover):not(:focus-within) .bgm-toggle{border-radius:50%;background:#031910}
@media(max-width:375px){.hx-cover .intro-copy>p{font-size:16px}.hx-cover .intro-copy>p,.hx-actions{translate:0 14px}}

body.intro-mode:not(.welcome-mode) #main-content,body.intro-mode .topbar{padding-inline:max(20px,4vw,calc((100% - 1600px)/2))}
body.intro-mode .app-shell footer{margin-inline:max(20px,4vw,calc((100% - 1600px)/2))}
.intro-container:has(.hx-cover) .intro-card>.card-number{flex-wrap:wrap;gap:8px}
@media(max-width:960px){.intro-container:has(.hx-cover) .intro-cards{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:620px){.intro-container:has(.hx-cover) .intro-cards{grid-template-columns:minmax(0,1fr)}}
.intro-container .intro-cards .intro-card p br{display:block}
.intro-container :is(.intro-card p,.experience-description,.experience-steps p,.experience-copy small,.experience-finale p){word-break:keep-all;overflow-wrap:anywhere}
.intro-container .intro-cards .intro-card p{max-width:100%}
</style><div class="intro-details" id="intro-details">
 <div class="experience-intro"><div class="eyebrow">// TEN WAYS TO THINK LIKE AN OPERATOR</div><h2>궁금한 웹에서,<br><span>당신의 첫 실험까지.</span></h2><p>분석으로 시작해 실험으로 이해하고, 방어로 완성하세요.<br>각 콘텐츠가 어떤 경험을 제공하는지 먼저 살펴보세요.</p><span class="tour-scroll-cue">SCROLL TO EXPLORE ${icon('arrow')}</span></div>
 <nav class="experience-nav" aria-label="콘텐츠 소개 바로가기"><button data-tour-jump="tour-scan"><span>01</span> RECON</button><button data-tour-jump="tour-web"><span>02</span> SANDBOX</button><button data-tour-jump="tour-bio"><span>03</span> DEFENSE</button><button data-tour-jump="tour-code"><span>04</span> CODE</button><button data-tour-jump="tour-mail"><span>05</span> MAIL</button><button data-tour-jump="tour-game"><span>06</span> DUEL</button><button data-tour-jump="tour-compare"><span>07</span> DIFF</button><button data-tour-jump="tour-learn"><span>08</span> LEARN</button><button data-tour-jump="tour-tools"><span>09</span> TOOLS</button><button data-tour-jump="tour-news"><span>10</span> NEWS</button></nav>
 <div class="tour-scroll-track" aria-hidden="true"><i class="tour-progress-fill"></i></div>
 <section class="experience-section" id="tour-scan" aria-labelledby="tour-scan-title">
  <div class="experience-copy"><div class="experience-kicker"><span>01</span> RECONNAISSANCE / SECURITY SCAN</div><h2 id="tour-scan-title">웹의 보안을,<br><em>근거와 함께 읽다.</em></h2><p class="experience-description">URL 하나로 공개 웹페이지의 응답을 살펴보세요. 보안 헤더와 HTTPS 설정을 확인하고, 점수 뒤에 있는 관측 근거와 개선 방법까지 연결합니다.</p><div class="experience-tags"><span>HTTP HEADERS</span><span>EVIDENCE</span><span>REPORT</span></div>${steps([['URL 입력','분석할 공개 웹사이트 주소를 입력하세요.'],['응답과 설정 확인','CSP·HSTS·프레임 보호 등 관측된 항목을 읽으세요.'],['개선 가이드 활용','장점·단점과 개선 우선순위를 읽고 JSON·HTML 리포트를 저장하세요.']])}<button class="primary-button" data-start="scan">웹사이트 분석 시작 ${icon('arrow')}</button><small>공개 HTTP 응답 기준의 점검입니다. 전체 보안 수준을 보증하는 등급은 아닙니다.</small></div>
  ${pane('SCAN / example.com',`<div class="tour-scan-target">${icon('globe')} https://example.com <span>GET / 200</span></div><div class="tour-score"><div class="tour-score-orb tour-floating"><svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="67"/><circle class="tour-score-arc" cx="80" cy="80" r="67"/></svg><div><b data-tour-count="72">72</b><span>/ 100</span></div></div><div><span class="tour-micro">SECURITY SCORE</span><strong>B+</strong><small>OBSERVE. UNDERSTAND. IMPROVE.</small></div></div><div class="tour-check-list"><div><span>CSP policy</span><b class="medium">REVIEW</b></div><div><span>HTTPS connection</span><b>VERIFIED</b></div><div><span>Frame protection</span><b class="medium">REVIEW</b></div></div><div class="tour-evidence"><span>// OBSERVED → RECOMMENDED</span><p>헤더 누락을 발견했다면,<br>설정 방법과 확인할 사항까지 함께.</p></div>`,'학습용 샘플 리포트 / 실제 대상 분석 결과와 구분')}
 </section>
 <section class="experience-section" id="tour-web" aria-labelledby="tour-web-title">
  <div class="experience-copy"><div class="experience-kicker"><span>02</span> EXPERIMENT / WEB SANDBOX</div><h2 id="tour-web-title">같은 웹페이지,<br><em>당신만의 실험실.</em></h2><p class="experience-description">공개 페이지의 기술 흔적을 읽고 React·TypeScript·Vue·Next.js 프로젝트로 재구성하세요. 컴포넌트를 편집해 실제 미리보기에서 실행하고 소스 ZIP을 저장할 수 있습니다.</p><div class="experience-tags"><span>CLONE & EDIT</span><span>LIVE PREVIEW</span><span>CODE INSPECTION</span></div>${steps([['복제하거나 예제로 시작','공개 URL 또는 Studio·Shop·Login 예제를 선택하세요.'],['직접 바꾸고 확인','프로젝트 형식을 선택하고 컴포넌트·스타일을 직접 편집하세요.'],['위험한 패턴 개선','코드 검사를 실행하고 발견된 패턴을 수정해 비교하세요.']])}<button class="primary-button" data-start="web">웹 실습실 입장 ${icon('arrow')}</button><small>복제는 정적 HTML·CSS 스냅샷입니다. 원본 서버, 로그인과 동적 기능은 포함되지 않습니다.</small></div>
  ${pane('SANDBOX / INDEPENDENT WORKSPACE',`<div class="tour-web-grid"><div class="tour-site-preview"><span>NEXUS<span>®</span></span><small>DIGITAL STUDIO</small><h3>Your idea.<br><em>Your rules.</em></h3><p>Change the code.<br>See what happens.</p><div class="tour-fake-button">LET'S BUILD ↗</div><div class="tour-site-grid"></div></div><div class="tour-mini-editor"><div>HTML <span>CSS</span> JS</div><pre><span class="tour-code-comment">// make it your own</span>\n<span class="tour-code-keyword">const</span> title =\n  document.querySelector('h1');\n\ntitle.<span class="tour-code-accent">textContent</span> =\n  'Your rules.';\n\n<span class="tour-code-comment">// inspect & improve</span>\nrenderPreview(project);</pre></div></div><div class="tour-pipeline"><span>CLONE</span><i></i><span>EDIT</span><i></i><span>INSPECT</span></div><div class="tour-findings"><span>${icon('shield')} SAFE OUTPUT</span><p>innerHTML → <b>textContent</b></p></div>`,'원본과 분리된 미리보기 / 브라우저에 프로젝트 저장')}
 </section>
 <section class="experience-section" id="tour-bio" aria-labelledby="tour-bio-title">
  <div class="experience-copy"><div class="experience-kicker"><span>03</span> DEFENSE / MALWARE & ANTIVIRUS</div><h2 id="tour-bio-title">감염을 이해하고,<br><em>방어를 설계하다.</em></h2><p class="experience-description">바이러스·웜·트로이목마·WannaCry의 개념과 백신의 탐지 방식을 살펴보세요. 가상 파일과 직접 편집한 규칙으로 감염된 데스크톱을 열고 파일 잠금, 백신 검사·격리, 백업 복구의 흐름을 직접 체험합니다.</p><div class="experience-tags"><span>6 CONCEPT MODELS</span><span>VIRTUAL FILES</span><span>DETECT & RESTORE</span></div>${steps([['개념 모델 선택','3D 아이콘과 역할 설명을 읽고 실습 프리셋을 불러오세요.'],['감염·탐지 규칙 설계','표시자, 가상 잠금·복제, 시그니처·행위 규칙을 편집하세요.'],['검사하고 복구','가상 파일의 변화를 비교하고 격리·복구 과정을 확인하세요.']])}<button class="primary-button" data-start="bio">바이러스 & 백신 실험 ${icon('arrow')}</button><small>가상 파일로 재현하는 학습 모델입니다. 실제 악성코드나 백신 엔진을 실행하지 않습니다.</small></div>
  ${pane('DEFENSE / VIRTUAL FILESYSTEM',`<div class="tour-model-duel"><div class="tour-model"><img class="tour-floating" src="./icons/virus.png" alt="파일 바이러스의 붉은 3D 상징 아이콘" loading="lazy"><span>MALWARE</span><b>SIMULATE</b></div><div class="tour-duel-connector">${icon('arrow')}<span>OBSERVE<br>& DEFEND</span></div><div class="tour-model"><img class="tour-floating" src="./icons/defender.png" alt="탐지와 방어를 상징하는 녹색 3D 방패 아이콘" loading="lazy"><span>ANTIVIRUS</span><b>DETECT</b></div></div><div class="tour-files"><div><span>${icon('file')} index.html</span><b>CLEAN</b></div><div><span>${icon('file')} invoice.pdf</span><b class="high">LOCKED</b></div><div><span>${icon('file')} backup.zip</span><b class="medium">QUARANTINED</b></div></div><div class="tour-pipeline"><span>CREATE</span><i></i><span>DETECT</span><i></i><span>RESTORE</span></div>`,'8개 가상 파일 / 표시·탐지·격리·복구 개념 실험')}
 </section>
 <section class="experience-section" id="tour-code" aria-labelledby="tour-code-title">
  <div class="experience-copy"><div class="experience-kicker"><span>04</span> CODE THEATRE / HACKER TYPING BOARD</div><h2 id="tour-code-title">아무 키나 누르세요.<br><em>코드가 쏟아집니다.</em></h2><p class="experience-description">코드를 작성하면 3D 네온 지도가 깨어납니다. 8줄부터 좌표 이동·회전·줌과 가상 CCTV 시점이 이어지고, 입력할수록 새로운 탐색 연출이 반복됩니다.</p><div class="experience-tags"><span>RANDOM CODE</span><span>3 FORMATS</span><span>YOUR PACE</span></div>${steps([['빈 보드에 입장','키보드 입력이 가능한 빈 터미널을 열어보세요.'],['마음대로 타이핑','아무 글자나 입력하면 랜덤 코드가 연속으로 나타납니다.'],['나만의 연출 선택','연출 타이핑·직접 코드 입력을 선택하고 lat·lng 좌표를 바꿔보세요.']])}<button class="primary-button" data-start="code">해킹 코드 삽입 시작 ${icon('arrow')}</button><small>예제 코드는 화면에 표시하는 연출용 텍스트입니다.</small></div>
  ${pane('OPERATOR / CODE THEATRE',`<div class="tour-typing-toolbar"><span>RANDOM MIX</span><span>FAST <i class="signal-dot"></i></span></div><pre class="tour-typing-preview"><span class="tour-code-line tour-code-comment">// integrity-check.js</span><span class="tour-code-line"><b>async function</b> fingerprint(text) {</span><span class="tour-code-line">  const bytes = new TextEncoder()</span><span class="tour-code-line">    .encode(text);</span><span class="tour-code-line">  const digest = await crypto.subtle</span><span class="tour-code-line">    .digest('SHA-256', bytes);</span><span class="tour-code-line">  return digest;</span><span class="tour-code-line">}</span><span class="tour-code-line tour-code-comment">// one key. a whole new flow.</span><span class="tour-code-line">operator@hexlab:~$ <i>▌</i></span></pre><div class="tour-keyboard" aria-hidden="true"><span>Q</span><span>W</span><span>E</span><span>R</span><span>T</span><span>Y</span><span>↵</span></div>`,'CODE → 3D MAP → SYNTHETIC CAMERA / 입력량에 반응하는 연출')}
 </section>
 <section class="experience-section" id="tour-mail" aria-labelledby="tour-mail-title">
  <div class="experience-copy"><div class="experience-kicker"><span>05</span> INCIDENT / HACKING MAIL</div><h2 id="tour-mail-title">한 번의 클릭,<br><em>화면을 덮치는 경고.</em></h2><p class="experience-description">가상 메일을 여는 순간, 붉은 경고 화면과 경보음이 나타납니다. 화면을 돌아다니는 바이러스를 관찰하고, 백신으로 검사·격리한 뒤 정상 백업으로 복구해보세요.</p><div class="experience-tags"><span>FULLSCREEN INCIDENT</span><span>ROAMING VIRUSES</span><span>RECOVERY</span></div>${steps([["수상한 메일 열기","청구서·배송·보안 업데이트 메일 중 하나를 선택하세요."],["감염 화면 체험","전체 화면의 경고와 움직이는 바이러스를 확인하세요."],["탐지·격리·복구","백신을 선택해 파일의 정상 복구까지 확인하세요."]])}<button class="primary-button" data-start="mail">해킹 메일 체험 시작 ${icon("arrow")}</button><small>경보음은 최대 8초입니다. 음소거와 Esc 종료를 언제든 사용할 수 있습니다.</small></div>
  ${pane("DEFENSE / MAIL INCIDENT",`<div class="tour-mission-preview"><div class="tour-mission-models"><img src="./icons/trojan.png" alt="메일 위협의 3D 상징"><span>→</span><img src="./icons/clamav.png" alt="백신 탐지의 3D 상징"></div><strong>OPEN → INFECTED → RECOVERED</strong><p>위장된 실행 파일. 붉은 경보. 가상 파일 8개. 직접 검사하고 원래 상태로 되돌리세요.</p></div>`,"VIRTUAL MAIL / 실제 메일 전송·파일 실행 없음")}
 </section>
 <section class="experience-section" id="tour-game" aria-labelledby="tour-game-title">
  <div class="experience-copy"><div class="experience-kicker"><span>06</span> CYBER DUEL / ATTACK × DEFENSE</div><h2 id="tour-game-title">공격의 순간,<br><em>방어의 선택.</em></h2><p class="experience-description">가상 봇과 두 컴퓨터 사이에서 펼쳐지는 공방전. 바이러스 카드로 방화벽을 낮추고 가상 정보를 확보하세요. 상대의 반격에는 위협의 특징에 맞는 백신 카드를 선택해 대응합니다.</p><div class="experience-tags"><span>6 ROUNDS</span><span>SYNTHETIC INTEL</span><span>VIRUS × ANTIVIRUS</span></div>${steps([["미션 선택","공격·방어 공방전 또는 백신 방어 미션을 시작하세요."],["전략적으로 공격","바이러스로 방화벽을 낮추고 가상 문서를 확보하세요."],["백신으로 격파","움직이는 바이러스를 클릭하고 알맞은 백신으로 대응하세요."]])}<button class="primary-button" data-start="game">모의 해킹 게임 시작 ${icon("arrow")}</button><small>상대, 정보, 공격과 방어 효과는 모두 게임 안의 가상 데이터입니다.</small></div>
  ${pane("OPERATOR / CYBER DUEL",`<div class="tour-mission-preview"><div class="tour-mission-models"><img src="./icons/wannacry.png" alt="랜섬웨어 카드의 3D 상징"><span>VS</span><img src="./icons/defender.png" alt="백신 카드의 3D 상징"></div><strong>BREACH. CAPTURE. SURVIVE.</strong><p>가상 정보 3개 확보와 생존. 혹은 6웨이브 방어. 당신의 다음 카드가 승부를 바꿉니다.</p></div>`,"BOT OPPONENT / 최고 점수는 이 브라우저에 저장")}
 </section>
 <section class="experience-section" id="tour-compare" aria-labelledby="tour-compare-title">
 <div class="experience-copy"><div class="experience-kicker"><span>07</span> FORENSICS / CODE COMPARISON</div><h2 id="tour-compare-title">변화의 흔적을,<br><em>한 줄씩 추적하세요.</em></h2><p class="experience-description">원본과 감염 이후 코드를 나란히 비교하세요. 바뀐 줄을 확인하고 백신 격리와 백업 복구가 어떻게 다른지 관찰합니다. 바이러스 실습실의 가상 파일도 그대로 불러올 수 있습니다.</p><div class="experience-tags"><span>LINE DIFF</span><span>QUARANTINE ≠ RESTORE</span><span>LAB SNAPSHOT</span></div>${steps([['비교 대상 선택','웹 문서·설정 예제 또는 실습실 가상 파일을 선택하세요.'],['침투 흔적 관찰','추가·삭제된 줄과 잠금·격리 상태를 비교하세요.'],['복구하고 다시 비교','백업 복구 후 원본과 현재 코드가 일치하는지 확인하세요.']])}<button class="primary-button" data-start="compare">감염 전후 코드 비교 ${icon('arrow')}</button><small>변조는 학습용 텍스트와 가상 파일 상태에만 적용됩니다.</small></div>
 ${pane('DEFENSE / CODE FORENSICS',`<div class="tour-mission-preview"><div class="tour-mission-models"><img src="./icons/virus.png" alt="감염을 상징하는 에셋"><span>→</span><img src="./icons/clamav.png" alt="탐지와 복구를 상징하는 에셋"></div><strong>ORIGINAL. MODIFIED. RESTORED.</strong><p>삭제·교체 전은 붉게, 추가·교체 후는 녹색으로. 내용과 파일 상태를 함께 읽어보세요.</p></div>`,'INERT SOURCE VIEW / 표시된 코드는 실행하지 않음')}
 </section>
 <section class="experience-section" id="tour-learn" aria-labelledby="tour-learn-title">
 <div class="experience-copy"><div class="experience-kicker"><span>08</span> KNOWLEDGE / SECURITY FIELD GUIDE</div><h2 id="tour-learn-title">읽는 개념에서,<br><em>고치는 실력으로.</em></h2><p class="experience-description">XSS·SQL Injection·접근 제어부터 공급망·세션·오류 처리까지. 용어, 공격 원리, 방어 방법, 코드 예제와 OWASP 유형을 연결한 11개 카드에서 실습 경로를 찾아보세요.</p><div class="experience-tags"><span>11 CONCEPTS</span><span>OWASP 2025</span><span>CODE MISSIONS</span></div>${steps([['개념 검색·저장','주제와 OWASP 유형으로 탐색하고 관심 카드를 저장하세요.'],['코드 직접 수정','카드의 예제를 고치고 지정된 방어 패턴을 확인하세요.'],['관련 실습으로 이동','취약·방어 코드 비교와 연결된 실습을 이어가세요.']])}<button class="primary-button" data-start="learn">웹 보안 개념 카드 열기 ${icon('arrow')}</button><small>코드 미션은 제한된 학습 패턴 확인이며 전체 보안 검증을 대신하지 않습니다.</small></div>
 ${pane('OPERATOR / SECURITY KNOWLEDGE',`<div class="tour-mission-preview"><div class="tour-mission-models"><img src="./icons/defender.png" alt="방어 지식을 상징하는 에셋"><span>↔</span><img src="./icons/worm.png" alt="위협 원리를 상징하는 에셋"></div><strong>CONCEPT → CODE → PRACTICE</strong><p>OWASP Top 10:2025의 10개 분류와 연결된 카드. 관련 개념을 따라가며 학습의 흐름을 만드세요.</p></div>`,'LOCAL LEARNING / 저장 카드와 패턴 확인 이력은 이 브라우저에 보관')}
 </section>
 <section class="experience-section" id="tour-tools" aria-labelledby="tour-tools-title">
 <div class="experience-copy"><div class="experience-kicker"><span>09</span> UTILITIES / DEVELOPER TOOLBOX</div><h2 id="tour-tools-title">작은 보안 작업,<br><em>필요한 순간 바로.</em></h2><p class="experience-description">HTTP 헤더를 살펴보고, JWT 구조를 읽고, JSON을 정렬하세요. URL 변환과 정규표현식 테스트까지 설치 없이 이 브라우저에서 처리합니다.</p><div class="experience-tags"><span>5 UTILITIES</span><span>LOCAL PROCESSING</span><span>NO INSTALL</span></div>${steps([['도구 선택','헤더·JWT·JSON·URL·정규식 도구 중 필요한 것을 고르세요.'],['입력과 결과 확인','직접 입력하거나 가상 예제로 결과와 검토 사항을 확인하세요.'],['복사하고 이어서 학습','결과를 복사하고 관련 보안 개념으로 연결해보세요.']])}<button class="primary-button" data-start="tools">개발자 도구함 열기 ${icon('arrow')}</button><small>도구의 입력은 외부 전송·저장 없이 브라우저에서 처리합니다. JWT 디코딩은 서명 검증이 아닙니다.</small></div>
 ${pane('SANDBOX / DEVELOPER UTILITIES',`<div class="tour-mission-preview"><div class="tour-mission-models"><img src="./icons/defender.png" alt="개발자 보안 도구를 상징하는 녹색 방패"><span>{ }</span><img src="./icons/clamav.png" alt="분석을 상징하는 백신 에셋"></div><strong>INSPECT. FORMAT. TRANSFORM.</strong><p>HEADERS · JWT · JSON · URL · REGEX<br>브라우저에서 일상적인 보안 작업을 마무리하세요.</p></div>`,'REGEX WORKER / 응답 없는 패턴은 시간 제한 후 중지')}
 </section>
 <section class="experience-section" id="tour-news" aria-labelledby="tour-news-title">
 <div class="experience-copy"><div class="experience-kicker"><span>10</span> HAXLAB / SECURITY NEWS</div><h2 id="tour-news-title">오늘의 보안 뉴스,<br><em>실제 피해에서 배우기.</em></h2><p class="experience-description">국내외 해킹 피해 사례를 매일 모아 소개합니다.<br>어떤 정보가 유출됐고 어떻게 대응했는지 살펴보며 내게도 일어날 수 있는 위험을 확인하세요.</p><div class="experience-tags"><span>KOREA + GLOBAL</span><span>DAILY</span><span>2020 — NOW</span></div>${steps([['사건 찾기','한국 사례부터 살펴보거나 국가와 날짜를 선택하세요.'],['피해 유형 비교','랜섬웨어와 개인정보 유출 등 관심 있는 유형을 골라보세요.'],['근거자료 확인','사건별로 모은 기관 발표와 언론 보도를 함께 읽어보세요.']])}<a class="primary-button" style="text-decoration:none;display:inline-flex;max-width:100%;align-items:center" href="https://leejinho970715-star.github.io/hacking_list/" target="_blank" rel="noopener noreferrer">해킹·보안 뉴스 보기 ${icon('arrow')}</a><small>새 탭에서 HAXLAB 해킹 피해 아카이브가 열립니다.</small></div>
 ${pane('SCAN / INCIDENT ARCHIVE',`<div class="tour-mission-preview"><strong>SECURITY NEWS</strong><p>대한민국 · 전 세계<br>사고일 / 피해 유형 / 대응 / 원문</p></div>`,'DAILY UPDATE / 공식 자료와 언론 보도')}
 </section>
 <div class="experience-finale"><span class="eyebrow">// YOUR NEXT LEVEL STARTS HERE</span><h2>읽었다면,<br><em>이제 직접 경험하세요.</em></h2><p>하나의 URL, 한 번의 수정, 하나의 규칙.<br>작은 실험이 더 깊은 이해로 이어집니다.</p><div><button class="primary-button" data-start="scan">첫 보안 분석 시작 ${icon('arrow')}</button><button class="outline-button" data-tour-jump="mission-selector">다른 미션 선택 ${icon('arrow')}</button></div><span class="tour-finale-caption">PRACTICE. LEARN. SECURE.</span></div>
 </div>`;
}

export function mountIntroMotion(root){
 const {gsap,ScrollTrigger}=window;
 const lifecycle=new AbortController();
 const hero=root.querySelector('.intro-hero'),opts={signal:lifecycle.signal};
 if(hero){
  hero.classList.add('hx-cover');
  const logo=root.querySelector('.intro-topline'),guide=root.querySelector('#intro-guide'),cards=root.querySelector('.intro-cards'),heading=root.querySelector('#mission-selector');
  logo.lastElementChild.outerHTML='<a class="hx-toplink" href="https://leejinho970715-star.github.io/hacking_list/" target="_blank" rel="noopener noreferrer">보안 뉴스 ↗</a>';
  hero.querySelector('h1').textContent='HEXLAB';
  hero.querySelector('.intro-copy>p').innerHTML='실제 위협을 가상 환경에서 만나고,<br>직접 실험하며 방어하는 법을 배웁니다.';
  const actions=document.createElement('div');actions.className='hx-actions';
  actions.innerHTML='<button type="button" class="hx-link" data-tour-jump="mission-selector">실습 선택 ↓</button>';
  guide.textContent='이용 가이드';guide.after(actions);actions.append(guide);
  hero.insertAdjacentHTML('afterbegin','<div class="hx-orbits" aria-hidden="true">'+Array.from({length:22},(_,i)=>'<i style="--a:'+i*4+'deg"></i>').join('')+'</div>');
  hero.querySelector('.intro-visual').insertAdjacentHTML('afterend','<div class="hx-lens"></div>');
  const lens=hero.querySelector('.hx-lens');
  hero.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const b=hero.getBoundingClientRect();lens.style.cssText='opacity:1;left:'+(e.clientX-b.left)+'px;top:'+(e.clientY-b.top)+'px'},opts);
  hero.addEventListener('pointerleave',()=>lens.style.opacity='0',opts);
  hero.insertAdjacentHTML('afterend','<div class="hx-story"><div class="hx-statement"><span>위험을 발견하고,</span><span>공격이 미치는 영향을 살펴보고,</span><span>직접 방어해 보세요.</span></div></div>');
  const scenes=['scan-core','web-workspace','defense-core','code-terminal'];
  Array.from(cards.children).forEach((c,i)=>c.style.setProperty('--scene','url("./sections/'+scenes[i%4]+'.png")'));
  heading.querySelector('h2').textContent='Select your mission';

 }

 root.querySelectorAll('[data-tour-jump]').forEach(button=>button.addEventListener('click',()=>{
  root.querySelector('#'+button.dataset.tourJump)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
 },{signal:lifecycle.signal}));
 const nav=root.querySelector('.experience-nav');
 if(nav){
  const links=Array.from(nav.querySelectorAll('[data-tour-jump]'));
  const sections=links.map(link=>root.querySelector('#'+link.dataset.tourJump));
  let active=null,frame=0;
  function updateMenu(){
   frame=0;
   const box=nav.getBoundingClientRect();
   const line=Math.max(nav.offsetHeight+50,innerHeight*.32);
   const idx=sections.findIndex(section=>{
    if(!section)return false;
    const rect=section.getBoundingClientRect();
    return rect.top<=line && rect.bottom>line;
   });
   const next=links[idx]||null;
   if(active===next)return;
   active?.removeAttribute('aria-current');
   active=next;
   if(!active)return;
   active.setAttribute('aria-current','location');
   const item=active.getBoundingClientRect();
   if(item.left<box.left+4||item.right>box.right-4){
    nav.scrollTo({left:nav.scrollLeft+item.left-box.left+(item.width-box.width)/2,behavior:'instant'});
   }
  }
  function requestMenu(){if(!frame)frame=requestAnimationFrame(updateMenu)}
  window.addEventListener('scroll',requestMenu,{...opts,passive:true});
  window.addEventListener('resize',()=>{active?.removeAttribute('aria-current');active=null;requestMenu()},opts);
  lifecycle.signal.addEventListener('abort',()=>cancelAnimationFrame(frame),{once:true});
  requestMenu();
 }
 if(!gsap||!ScrollTrigger)return()=>lifecycle.abort();
 gsap.registerPlugin(ScrollTrigger);
 const media=gsap.matchMedia();let disposed=false;
 media.add({motion:'(prefers-reduced-motion: no-preference)',desktop:'(min-width: 761px)'},context=>{
  if(!context.conditions.motion)return;
  const distance=context.conditions.desktop?46:24;
  if(hero){
   gsap.to(hero,{'--zoom':1.17,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:.45}});
   gsap.fromTo('.hx-statement span',{y:52,opacity:.04,filter:'blur(14px)'},{y:0,opacity:1,filter:'blur(0px)',stagger:.42,ease:'power1.out',scrollTrigger:{trigger:'.hx-story',start:'top 75%',end:'top -42%',scrub:.32}});
  }
  gsap.from('.experience-intro > *',{y:distance,opacity:0,duration:.8,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:'.experience-intro',start:'top 85%',toggleActions:'play none none reverse'}});
  root.querySelectorAll('.experience-section').forEach(section=>{
   const timeline=gsap.timeline({scrollTrigger:{trigger:section,start:'top 82%',toggleActions:'play none none reverse'},defaults:{ease:'power3.out'}});
   timeline.from(section.querySelectorAll('.experience-copy > *'),{y:distance,opacity:0,duration:.75,stagger:.08},0)
    .from(section.querySelector('.experience-demo'),{x:0,y:24,opacity:0,duration:1},.12);
   const connectors=section.querySelectorAll('.tour-pipeline i');
   if(connectors.length)timeline.from(connectors,{scaleX:0,transformOrigin:'left',duration:.6,stagger:.1},.55);
   const lines=section.querySelectorAll('.tour-code-line');
   if(lines.length)timeline.from(lines,{opacity:0,x:-8,stagger:.09,duration:.25},.65);
   const number=section.querySelector('[data-tour-count]');
   if(number){timeline.from(number,{textContent:0,snap:{textContent:1},duration:1.3},.35);timeline.from(section.querySelector('.tour-score-arc'),{strokeDashoffset:421,duration:1.4},.3);}
   const floating=section.querySelectorAll('.tour-floating');
   if(floating.length)gsap.fromTo(floating,{y:12},{y:-12,ease:'none',scrollTrigger:{trigger:section,start:'top bottom',end:'bottom top',scrub:1}});
  });
  gsap.fromTo('.tour-progress-fill',{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:'.intro-details',start:'top center',end:'bottom bottom',scrub:.4}});
  gsap.from('.experience-finale > *',{y:distance,opacity:0,duration:.8,stagger:.1,scrollTrigger:{trigger:'.experience-finale',start:'top 82%',toggleActions:'play none none reverse'}});
 },root);
 const refresh=()=>{if(!disposed)ScrollTrigger.refresh();};
 document.fonts?.ready.then(refresh);
 return()=>{disposed=true;lifecycle.abort();media.revert();};
}

// Apply sentence boundaries to visible Korean prose only. Preserve controls, editors and code.
if(typeof document!=='undefined' && document.body){
 const layout=document.createElement('style');
 layout.textContent=`
 body:not(.intro-mode) .app-shell:not(:has(.page-heading)) #main-content{width:100%;max-width:calc(1600px + 2 * clamp(18px,3vw,64px));padding-inline:clamp(18px,3vw,64px);margin-inline:auto}
 body:not(.intro-mode) .app-shell:has(.page-heading){--workspace-edge:max(20px,4%,calc(50% - 800px))}
 body:not(.intro-mode) .app-shell:has(.page-heading) :is(#main-content,.topbar){box-sizing:border-box;width:100%;max-width:none;padding-inline:var(--workspace-edge);margin-inline:0}
 body:not(.intro-mode) .app-shell:has(.page-heading) footer{width:auto;max-width:none;margin-inline:var(--workspace-edge)}
 #main-content .intro-container .experience-nav button[aria-current="location"]{background:#56ffc0;color:#021c12;border-color:#56ffc0;border-radius:9px;box-shadow:0 0 16px #34ffaf40}
 #main-content .intro-container .experience-nav button[aria-current="location"] span{color:#074b34}
 
 `;
 document.head.append(layout);
 const excluded='style,script,code,pre,textarea,input,button,select,svg,kbd,samp,[contenteditable],.sr-only,[data-greeting-line],.hx-statement,.code-editor,.terminal-output';
 function format(text){
  const el=text.parentElement;
  if(!el||!el.closest('p,li,dd,small,blockquote,h1,h2,h3,h4,td,label,article,section,dialog,.toast')||(el.closest(excluded)&&!el.closest(".intro-card p")))return;
  const sentences=text.data.split(/(?<=[요다][.!?。])\s+(?=\S)/u);
  if(sentences.length===1)return;
  const group=document.createDocumentFragment();
  sentences.forEach((s,i)=>{if(i)group.append(document.createElement('br'));group.append(s)});
  text.replaceWith(group)
 }
 function flow(node){
  if(node.nodeType===3){if(/[요다][.!?。]/.test(node.data))format(node);return}
  if(node.nodeType!==1||node.matches(excluded))return;
  const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
  const list=[];while(walker.nextNode())if(/[요다][.!?。]/.test(walker.currentNode.data))list.push(walker.currentNode);
  list.forEach(format)
 }
 flow(document.body);
 new MutationObserver(records=>{for(const record of records)for(const node of record.addedNodes)flow(node)}).observe(document.body,{subtree:true,childList:true});
}

// Shared practice workspace. Keep the visual layer independent of each simulator.
if(typeof document!=='undefined' && document.body){
 const theme=document.createElement('style');
 theme.textContent=`
 #main-content .intro-container .intro-card p{font-size:16px;line-height:1.62}
 #main-content .intro-container .guide-caption p,
 #main-content .intro-container .experience-steps p{font-size:14px}
 #main-content .intro-container .experience-description{font-size:16px}
 #main-content .intro-container :is(.experience-intro,.experience-finale) p{font-size:17px}
 @media(761px <= width <= 1000px){#main-content .intro-container .experience-description{font-size:15px}}
 @media(max-width:760px){#main-content .intro-container :is(.experience-intro,.experience-finale) p{font-size:15px}}
 @media(max-width:520px){
 #main-content .workflow-steps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
 #main-content .workflow-step{min-width:0;justify-content:flex-start;padding:6px 0}
 #main-content .workflow-step:after{display:none}
 #main-content .experience-nav{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));height:auto;gap:3px}
 #main-content .experience-nav button{min-width:0;padding:5px 0;font-size:9px;letter-spacing:0}
 }
 body:not(.intro-mode) #bgm-player:not(:focus-within){width:50px;min-width:0;height:50px;padding:2px;display:grid;place-items:center;border-radius:50%}
 body:not(.intro-mode) #bgm-player:not(:focus-within)>:not(.bgm-controls),
 body:not(.intro-mode) #bgm-player:not(:focus-within) .bgm-volume{display:none}
 body:not(.intro-mode) #bgm-player:not(:focus-within) .bgm-controls{display:block;margin:0}
 body:not(.intro-mode) #bgm-player:not(:focus-within) .bgm-toggle{border-radius:50%;width:44px;height:44px}
 body:not(.intro-mode) #bgm-player:focus-within .bgm-controls{display:flex;align-items:center;gap:12px}
 body:not(.intro-mode) #bgm-player:focus-within .bgm-volume{flex:1;min-width:0}
 body:not(.intro-mode) #bgm-player:focus-within .bgm-toggle{position:absolute;right:2px;bottom:2px;width:44px;height:44px;border-radius:50%}
 body:not(.intro-mode) #bgm-player:focus-within{padding-right:54px}
@media (max-width:760px), (pointer:coarse) and (max-width:1440px){
 #main-content:has(.hx-cover) .intro-code-rain{opacity:.22}
 #main-content:has(.hx-cover) .code-rain-stream:nth-child(even){display:none}
 #main-content .intro-container .experience-nav{display:flex;width:100%;max-width:100%;box-sizing:border-box;overflow-x:auto;scroll-snap-type:x proximity;scroll-padding-inline:6px;height:auto;gap:4px;padding:5px;top:6px;background:#04100ef7;border-radius:16px;z-index:5}
 #main-content .intro-container .experience-nav button{flex:1 0 auto;scroll-snap-align:start;min-height:46px;padding:6px 14px;display:flex;align-items:center;justify-content:center;gap:7px;font:600 13px/1.25 Arial,sans-serif;letter-spacing:0;white-space:nowrap;border-radius:11px}
 #main-content .experience-nav button span{font:500 11px monospace}
 #main-content .experience-nav button:is(:focus-visible,:active){background:#143b2b;color:#72ffc1}
 #main-content .intro-container .experience-section{gap:clamp(28px,4vw,64px);scroll-margin-top:74px;padding-block:clamp(48px,7vw,90px)}
 #main-content .experience-copy :is(p,small,h2){word-break:keep-all;overflow-wrap:anywhere;text-wrap:pretty}
 #main-content .intro-container .experience-description{font-size:16px;line-height:1.8}
 #main-content .experience-steps p{line-height:1.65}
 @media (max-width:960px),(orientation:portrait){
 #main-content .intro-container .experience-section{display:flex;flex-direction:column;align-items:center}
 #main-content .experience-section :is(.experience-copy,.experience-demo){width:100%;min-width:0;max-width:680px;order:0;box-sizing:border-box}
 #main-content .experience-section .experience-demo{order:1}
 }
 @media (orientation:portrait) and (max-width:760px){
 #main-content .intro-hero.hx-cover{min-height:480px;height:calc(100svh - 56px)}
 #main-content .hx-cover .intro-copy h1{bottom:10%;font-size:min(21vw,12svh)}
 #main-content .hx-cover .hx-actions{top:calc(14% + max(58px,18vw))}
 @media (max-height:690px){
 body:has(.hx-cover) #main-content .intro-topline{top:8px;min-height:0;height:44px}
 #main-content .hx-cover .intro-copy>p{top:68px;translate:none;font-size:16px}
 #main-content .hx-cover .hx-actions{top:126px;translate:none}
 #main-content .hx-cover .intro-visual>img{top:23%;height:70%;width:140vw}
 }
 }
 @media (orientation:landscape){
 body:has(.hx-cover) .topbar{display:none}
 body:has(.hx-cover) #main-content .intro-topline{top:clamp(6px,2svh,20px);height:44px;min-height:0;padding:0}
 #main-content .intro-hero.hx-cover{height:100svh;min-height:310px}
 #main-content .hx-cover .intro-visual>img{min-width:0;min-height:0;left:73%;top:1%;height:96%;width:60vw;object-fit:contain;object-position:center}
 .hx-cover .hx-orbits{width:min(62vw,102svh);top:48%;left:72%}
 #main-content .hx-cover .intro-copy>p{top:max(60px,21svh);font-size:clamp(14px,min(2.3vw,4.6svh),26px);line-height:1.42;translate:none}
 #main-content .hx-cover .hx-actions{top:calc(max(60px,21svh) + clamp(52px,min(8vw,16svh),96px));translate:none;gap:8px}
 #main-content .hx-cover .intro-copy h1{bottom:6%;font-size:min(11vw,21svh);text-align:left;right:auto}
 #main-content :is(.hx-toplink,.hx-link,.hx-actions #intro-guide){font-size:13px;min-height:44px;padding:0 14px}
 }
 }

 #main-content .intro-container .experience-intro{margin-inline:auto;text-align:center;padding-bottom:clamp(28px,3vw,48px)}
 #main-content .experience-intro :is(.eyebrow,p,.tour-scroll-cue){margin-inline:auto;justify-content:center}
 #main-content .intro-container .experience-nav{width:100%;box-sizing:border-box;margin-inline:auto;margin-bottom:clamp(16px,2vw,30px)}
 #main-content .intro-container .experience-nav button{flex:1 0 auto;justify-content:center}
 #main-content .intro-container .experience-section{grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:clamp(28px,3.2vw,52px);padding-block:clamp(44px,5vw,86px)}
 #main-content .intro-container .experience-section :is(.experience-copy,.experience-demo){box-sizing:border-box;min-width:0;max-width:none;width:100%}
 #main-content .intro-container .intro-details{padding-top:clamp(50px,5vw,84px)}
 @media(max-width:960px){
 #main-content .intro-container .experience-section{display:flex;flex-direction:column;align-items:stretch;gap:32px}
 }
 @keyframes hxArrival{from{opacity:0;translate:0 14px}}
 @keyframes hxSpin{to{rotate:360deg}}
 body:not(.intro-mode) .app-shell:has(.page-heading){background:radial-gradient(ellipse 65vw 460px at 80% 0,#07382975,transparent),#030706}
 body:not(.intro-mode) #sidebar{background-color:#050b09;border-color:#163127}
 #sidebar :is(button,a):focus-visible,#main-content:has(.page-heading) :is(button,a,input,textarea,select):focus-visible{outline:2px solid #83ffd0;outline-offset:3px}
 #sidebar .nav-item{border-radius:10px;transition:color .22s,background-color .22s}
 #sidebar .nav-item.active{background:linear-gradient(100deg,#26ff9e26,#1dff9106);color:#65ffc3}
 #main-content .page-heading{
 position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:center;justify-content:space-between;
 padding:clamp(24px,3vw,54px) clamp(22px,3vw,50px);margin:0 0 clamp(20px,2vw,32px);
 background:radial-gradient(ellipse at var(--halo,84% 35%),#0be59d22,transparent 52%),linear-gradient(105deg,#07110f,#071c16);
 border:1px solid #214438;border-radius:24px;gap:16px}
 #main-content .page-heading>div:first-child{min-width:0;max-width:78%}
 #main-content .page-heading .eyebrow{font:600 12px/1.4 monospace;color:#61ffb3;letter-spacing:.13em;display:flex;align-items:center;gap:10px}
 #main-content .page-heading .eyebrow:before{content:'';width:26px;height:2px;background:#52ffac;box-shadow:0 0 12px #21ff98}
 #main-content .page-heading h1{font:750 clamp(32px,3.75vw,72px)/1.02 Arial,sans-serif;letter-spacing:-.061em;color:#effff8;margin:16px 0;overflow-wrap:anywhere;text-wrap:balance;word-break:keep-all}
 #main-content .page-heading .terminal-chevron{display:none}
 #main-content .page-heading p{font-size:clamp(15px,1.08vw,19px);line-height:1.65;color:#bed8cf;word-break:keep-all;overflow-wrap:anywhere}
 #main-content .header-badge{background:#03100de8;border:1px solid #48ffa45c;color:#adffdb;border-radius:99px;padding:10px 14px;font-size:11px}
 .hx-orbit{position:absolute;pointer-events:none;z-index:-1;width:clamp(380px,42%,710px);right:-5%;top:50%;translate:0 -50%;color:#32ffac;opacity:.78;mask-image:linear-gradient(90deg,transparent,#000 55%);transition:transform .5s ease-out}
 .hx-orbit svg{display:block;width:100%;height:auto}
 #main-content:has(.page-heading) :is(.panel,.input-panel,.game-lobby,.learning-banner,.concept-card,.compare-intro,.tool-workspace,.game-howto article,.mission-introduction,.compare-workspace,.toolbox-privacy){
 border-radius:18px;border-color:#204336;background-color:#08120f;box-shadow:inset 0 1px #aeffdb08,0 12px 40px #0002}
 #main-content:has(.page-heading) .panel-header{background:linear-gradient(100deg,#143a2b66,transparent);border-color:#234438}
 #main-content:has(.page-heading) :is(.primary-button,.outline-button,.lab-tab,.toolbox-tabs button){border-radius:99px;transition:background-color .2s,border-color .2s,box-shadow .2s,translate .2s}
 #main-content:has(.page-heading) .primary-button:enabled{background:#4affa9;color:#03150d;font-weight:750}
 #main-content:has(.page-heading) :is(.panel,.input-panel,.concept-card):focus-within{border-color:#44d69c}
 @media(hover:hover){
 #main-content:has(.page-heading) :is(.primary-button,.outline-button,.lab-tab,.toolbox-tabs button):enabled:hover{box-shadow:0 0 22px #1bffa433;border-color:#61ffc4}
 #main-content:has(.page-heading) :is(.concept-card,.mail-message,.workflow-step):hover{border-color:#48dfa3;background-color:#102a20}
 }
 @media(prefers-reduced-motion:no-preference){
 .hx-orbit svg{animation:hxSpin 48s linear infinite}
 #main-content .page-heading>div:first-child,#main-content .page-heading+*{animation:hxArrival .52s cubic-bezier(.22,1,.36,1) backwards}
 #main-content .page-heading+*{animation-delay:.09s}
 #main-content:has(.page-heading) :is(.primary-button,.outline-button,.lab-tab):enabled:active{translate:0 2px}
 }
 @media(max-width:1120px){
 #main-content .page-heading{flex-direction:column;align-items:flex-start}
 #main-content .page-heading>div:first-child{max-width:88%}
 #main-content .page-heading .header-badge{display:none}
 .hx-orbit{opacity:.52;right:-115px}
 }
 @media(max-width:640px){
 #main-content .page-heading{padding:24px 18px;border-radius:18px}
 #main-content .page-heading>div:first-child{max-width:100%}
 #main-content .page-heading h1{font-size:clamp(25px,7.7vw,38px);margin:12px 0}
 #main-content .page-heading .eyebrow{font-size:10px;letter-spacing:.08em}
 #main-content .page-heading p{font-size:14px}
 .hx-orbit{opacity:.32;right:-212px}
 }
 @media(pointer:coarse){#main-content:has(.page-heading) :is(.primary-button,.outline-button,.lab-tab,.toolbox-tabs button){min-height:44px}}
 `;
 document.head.append(theme);
 function decorate(){
  const head=document.querySelector('#main-content .page-heading');
  if(!head||head.querySelector('.hx-orbit'))return;
  const art=document.createElement('div');
  art.className='hx-orbit';
  art.setAttribute('aria-hidden','true');
  const phase=Array.from(location.hash).reduce((a,c)=>a+c.charCodeAt(0),0)%30;
  art.innerHTML='<svg viewBox="0 0 600 600" fill="none" stroke="currentColor">'+Array.from({length:44},(_,i)=>
   `<ellipse cx="300" cy="300" rx="${95+phase+38*Math.sin(i*.14)}" ry="282" transform="rotate(${i*4.1} 300 300)" stroke-opacity="${.16+.5*i/44}"/>`
  ).join('')+'</svg>';
  head.append(art);
  if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
   head.addEventListener('pointermove',e=>{
    const r=head.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    head.style.setProperty('--halo',x+'px '+y+'px');
    art.style.transform='translate('+(x/r.width-.5)*48+'px,'+(y/r.height-.5)*32+'px)';
   });
   head.addEventListener('pointerleave',()=>{art.style.transform='';head.style.removeProperty('--halo')});
  }
 }
 decorate();
 new MutationObserver(records=>{
  if(records.some(r=>Array.from(r.addedNodes).some(n=>n.nodeType===1&&(n.matches('.page-heading')||n.querySelector('.page-heading')))))decorate();
 }).observe(document.body,{subtree:true,childList:true});
}
