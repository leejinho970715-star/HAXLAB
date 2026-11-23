# Assets

- `src/favicon.svg`: 직접 작성한 네온 그린 터미널 SVG 심볼.
- `src/og.png`: 내장 imagegen 생성. 1733 × 907, 약 1.91:1. Prompt: Original raster HEXLAB social sharing card; nearly black #030806, sparse subtle mint technical grid, thin framing corners, glowing wireframe globe on right, terminal cursor above crisp HEXLAB typography on left, WEB SECURITY PLAYGROUND subtitle, SCAN. SIMULATE. SECURE. slogan. High contrast neon mint #32ff9b, generous negative space. No people, unrelated text, watermark or UI screenshot.
- `src/anonymous.png`: 내장 imagegen 생성. Prompt: Photorealistic cinematic upper-body portrait of an anonymous adult facing the viewer, black hood and ivory Guy Fawkes style mask. Pitch-black #050a08 background fading to black edges, blurred unreadable terminal fragments, neon green #38f899 rim lighting, reflected mask illumination, realistic cloth and mask, square composition for cropping. No text, logos, watermark, UI screenshot, weapons or extra characters. 가상의 안내 캐릭터이며 특정 단체와의 연계를 나타내지 않습니다.

## 3D 개념 아이콘

`src/icons/`의 6개 아이콘도 내장 imagegen으로 각각 생성했습니다. 모두 1254 × 1254 PNG이며 실제 alpha 투명도를 확인했습니다. 공식 제품 로고가 아닌 역할별 상징 아이콘입니다.

공통 프롬프트: One premium chunky 3D cyber security icon, centered square composition, three-quarter front view, metallic charcoal and graphite materials, beveled edges, soft reflections, colored neon rim lighting, complete clean silhouette, actual transparent alpha background. No ground plane, environment, text, labels, logos, watermark, UI, border, or additional icons.

- `virus.png`: Red glowing spiky metallic sphere with red illuminated seams.
- `wannacry.png`: Orange illuminated padlock enclosing a folded-corner document cube.
- `worm.png`: Acid-lime illuminated segmented technological capsule cable curled into a loop; no organic anatomy.
- `trojan.png`: Amber metallic horse chess knight bust with a subtle open circuit chamber.
- `defender.png`: Mint-green beveled security shield with a thick raised checkmark; original generic design.
- `clamav.png`: Cyan open sculptural clamshell containing a small security shield crossed by a scanning beam.

사용자 시안은 디자인 참고 자료이며 해당 이미지 자체를 사이트에 삽입하지 않았습니다.

## 콘텐츠 소개 3D 장면

내장 `image_gen`으로 각각 생성한 1536 × 1024 PNG 4개를 `src/sections/`에 저장했습니다. 공식 제품 이미지가 아닌 교육용 상징 장면입니다. 각 소개 카드의 상단에서 표시하며 GSAP 스크롤 모션을 적용했습니다.

- `scan-core.png`: Create one premium 3D rendered hero illustration for a hacker education website, wide landscape 1536x1024 composition. An isometric polished dark titanium globe enclosed in concentric luminous emerald scanning rings, small glass shield emblem, thin laser scan plane, futuristic security sensor pedestal. Cohesive black and neon mint green art direction, cinematic soft green rim lighting, detailed glass reflections, brushed metal, premium restrained product rendering. Object centered with generous negative space, almost pure black background seamlessly fading at all edges, no floor horizon, no humans, no branding, no readable words, no watermark. Real depth and rich material texture, elegant uncluttered composition. This is a symbolic educational visualization.

- `web-workspace.png`: Create one premium 3D rendered hero illustration for a hacker education website, wide landscape 1536x1024 composition. Three floating smoked-glass browser windows surrounding a mint-lit transparent cube; abstract colored code lines on one pane, miniature geometric web layout on another, modular layer editor on third. Cohesive black and neon mint green art direction, cinematic soft green rim lighting, detailed glass reflections, brushed metal, premium restrained product rendering. Object centered with generous negative space, almost pure black background seamlessly fading at all edges, no floor horizon, no humans, no branding, no readable words, no watermark. Real depth and rich material texture, elegant uncluttered composition. This is a symbolic educational visualization.

- `defense-core.png`: Create one premium 3D rendered hero illustration for a hacker education website, wide landscape 1536x1024 composition. A red faceted metallic computer-malware spore on the left confronting a radiant emerald translucent shield on the right, small floating document cubes behind a glass quarantine barrier. Cohesive black and neon mint green art direction, cinematic soft green rim lighting, detailed glass reflections, brushed metal, premium restrained product rendering. Object centered with generous negative space, almost pure black background seamlessly fading at all edges, no floor horizon, no humans, no branding, no readable words, no watermark. Real depth and rich material texture, elegant uncluttered composition. This is a symbolic educational visualization.

- `code-terminal.png`: Create one premium 3D rendered hero illustration for a hacker education website, wide landscape 1536x1024 composition. A holographic smoked-glass terminal hovering above a compact dark mechanical keyboard, dense luminous green abstract code lines cascading around the screen, floating emerald glyphs. Cohesive black and neon mint green art direction, cinematic soft green rim lighting, detailed glass reflections, brushed metal, premium restrained product rendering. Object centered with generous negative space, almost pure black background seamlessly fading at all edges, no floor horizon, no humans, no branding, no readable words, no watermark. Real depth and rich material texture, elegant uncluttered composition. This is a symbolic educational visualization.

## 마지막 CTA 배경

- `src/sections/finale-operations-room.png`: 내장 `image_gen`으로 생성한 검정/에메랄드 3D 사이버 운영실 배경. footer 바로 위 섹션에 사용하며 중앙 여백과 CSS 오버레이로 문구 가독성을 확보합니다.
- 최종 생성 프롬프트: Create a premium cinematic background image for the final call-to-action section of HEXLAB, a black and neon emerald green hacker education website. Extra wide landscape composition 1920x1024. An immersive futuristic cyber operations room, dark smoked glass server racks and subtle holographic data panels along the far left and far right edges, emerald green rim lighting, a faint luminous wireframe network globe at the far right, fine circuit traces across a reflective black floor, restrained haze and atmospheric depth. Keep the entire central 55 percent deliberately dark, spacious and free of objects so white Korean headline and green buttons can be overlaid with excellent legibility. The visual detail and lights should frame the center at the edges, soft black vignette fading all outer edges. Photorealistic polished 3D environment, elegant rather than cluttered, near-black charcoal materials, only mint/emerald accents. No people, no readable text, no typography, no logos, no watermark, no UI screenshot.

## 폰트와 모션

- Pretendard Variable v1.3.9: 한국어 본문/UI, SIL Open Font License. 공식 저장소: https://github.com/orioncactus/pretendard
- Orbitron: 디지털 로고/영문 헤드라인, SIL Open Font License. 공식 소스: https://github.com/google/fonts/tree/main/ofl/orbitron
- Share Tech Mono: 코드/터미널, SIL Open Font License. 공식 소스: https://github.com/google/fonts/tree/main/ofl/sharetechmono
- 위 폰트는 로컬 호스팅하며 라이선스를 `src/fonts/`에 함께 보관합니다.
- GSAP 3.15.0 및 ScrollTrigger: 공식 npm 패키지 dist 파일, 저작권 헤더 유지. https://gsap.com/standard-license 및 https://gsap.com/docs/v3/Plugins/ScrollTrigger/

## 프레임워크 실습 런타임

- React / React DOM 19.3.0, Vue 3.5.43, Babel Standalone 7.29.9, fflate 0.8.3: 공식 npm 패키지로부터 로컬 브라우저 런타임을 구성했습니다. 각 MIT 라이선스를 `src/vendor/`에 보관하며 버전은 `framework-versions.json`에 기록합니다.
- Babel은 JSX·TypeScript를 변환하고, React와 Vue는 격리된 iframe 안에서 컴포넌트를 실행합니다. fflate는 실행 가능한 재구성 프로젝트의 ZIP 내보내기에 사용합니다.
- 네온 도시 지도와 CCTV 장면은 `src/tracking.js`의 Canvas 코드로 직접 생성한 가상 3D 장면입니다. 외부 지도 타일·위치 추적·실제 CCTV 영상은 사용하지 않습니다.
- 감염 체험 화면은 직접 작성한 가상 데스크톱 UI와 기존 운영실 배경을 사용합니다. 파일·잠금·격리·복원 상태는 가상 파일 모델의 실제 시뮬레이션 결과와 연결됩니다.

## 지도와 네온 거미

- `src/maps/world-land.json`: Natural Earth 1:110m land GeoJSON을 공식 데이터 저장소에서 가져왔습니다. public domain. Source: https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson · Terms: https://www.naturalearthdata.com/about/terms-of-use/
- 위성 뷰는 Esri World Imagery 공개 타일 서비스에 직접 연결합니다. 영상은 실시간 CCTV가 아닌 공개 위성·항공 촬영 이미지이며, 지도에 서비스와 데이터 출처를 표시합니다. 2026-10-06 서비스 메타데이터의 credit: Source: Esri, Vantor, Earthstar Geographics, and the GIS User Community.
- 2D 네온 거미, 관절 보행, 탐방 경로와 떨어지는 코드 조각은 `src/spider.js`에서 직접 작성했습니다. GrokBot의 캐릭터 모션 분위기를 참고한 독립적인 SVG 디자인이며 원본 코드·이미지를 복제하지 않았습니다.
- 환영 화면은 기존 `anonymous.png`의 실사 가이드 이미지와 새 타이핑 대사를 사용합니다. 대사는 `src/welcome.js`에 보관하며 모션 감소 설정에서는 즉시 표시합니다.

## 메일 체험과 게임 에셋

- 새 메일·게임 콘텐츠는 기존 imagegen 창작 에셋 `icons/virus.png`, `worm.png`, `trojan.png`, `wannacry.png`, `clamav.png`, `defender.png`를 사용합니다. 실제 악성코드 실행 파일 또는 제품 공식 로고가 아닌 역할을 상징하는 3D 아이콘입니다.
- 메일 경보는 직접 작성한 Web Audio 삼각파 사운드이며 외부 음원을 사용하지 않습니다. 붉은 경고 배경과 에셋 배회, 두 가상 컴퓨터·패킷 전송·백신 방어 모션은 CSS로 제작했습니다.
- 새 인트로 소개 섹션은 기존 방어·터미널 배경 이미지와 바이러스·백신 아이콘을 조합하며 기존 GSAP ScrollTrigger 모션을 사용합니다.

- 메일 감염 화면에는 코드 보드와 동일한 녹색 네온 SVG 거미 5마리가 서로 다른 속도·시작 시점으로 viewport를 순회합니다. 포인터 입력은 통과하며, 정상 복구·Esc 종료·페이지 이동 시 제거됩니다. 모션 감소 설정에서는 5마리를 정적인 위치에 표시합니다.

## 코드 비교와 개념 카드

- 기존 3D `virus.png`, `defender.png`, `clamav.png`, `worm.png` 에셋을 비교실·라이브러리 배너와 새 소개 섹션에 재사용했습니다. 코드 비교 표, 카드, 필터, 편집 실습 화면은 HTML/CSS로 구현했습니다.
- 라이브러리 개념 설명과 축약 코드 예제는 독립적으로 작성했습니다. OWASP Top 10:2025 공식 카테고리와 OWASP Cheat Sheet를 각 카드의 출처로 연결합니다. 확인 기준일: 2026-11-24.

## 개발자 보안 도구함

- 도구 선택의 HTTP/JWT/JSON/URL/Regex 글리프, 입출력 패널, 헤더 검토 카드와 정규식 강조는 HTML/CSS로 구현했습니다. 새 인트로 섹션은 기존 `web-workspace` 배경과 `defender.png`·`clamav.png`를 재사용합니다.
- 참고: OWASP HTTP Headers Cheat Sheet, RFC 7519, MDN JSON.parse/encodeURIComponent/RegExp 및 Worker. 도구별 하단에 공식 참고 링크를 제공합니다. 외부 라이브러리나 설치 패키지 없이 브라우저 표준 API를 사용합니다.
