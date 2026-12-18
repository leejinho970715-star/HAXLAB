# HEXLAB · Web Security Playground

검은 화면과 네온 그린 터미널을 테마로 한 보안 학습 사이트입니다. GitHub 저장소 이름은 **HAXLAB**, 서비스 브랜드는 **HEXLAB**입니다.

## 화면

- **인트로**: 첫 접속 시 실사 어나니머스 가이드가 타이핑 인사말로 반깁니다. 건너뛰기·다시 보기와 메인 입장을 지원하며, `#/home`에서 기능 선택과 이용 안내를 보여줍니다.
- **보안 분석**: 공개 응답의 관측 근거를 장점·단점·생활 속 영향·개선 우선순위로 설명합니다. 전체 리포트에서 개선 항목을 선택해 예상 점수를 비교하고 JSON 및 읽기용 HTML로 저장할 수 있습니다. 실제 점수와 개선 시나리오는 구분합니다.
- **웹 실습**: HTML·CSS 스냅샷의 기술 흔적을 표시하고 React JSX·React TypeScript·Vue SFC·Next.js TSX 프로젝트로 재구성합니다. Babel과 실제 React·Vue 런타임을 로컬 호스팅하며 코드는 격리된 iframe에서 실행합니다. 프로젝트 형식별 편집 내용은 전환 시 보관되고, 실제 개발 프로젝트를 ZIP으로 내보낼 수 있습니다.
- **바이러스·백신 실험**: 파일 잠금·감염 표시·복제 이벤트에 따라 색과 경고가 바뀌는 가상 데스크톱. 파일을 직접 열어 감염 전후를 비교하고, 백신 검사·격리 후 정상 백업에서 복원합니다. JSON 규칙, 유형 4종과 탐지 방식 2종의 3D 아이콘 및 역할 설명도 제공합니다.
- **리포트·미션·플레이북**: 요약에서 전체 펼쳐보기, 저장된 리포트의 상세 창 직접 열기, 대상·연결 점검·개선 비교·원본 데이터 전체 펼침. 브라우저 로컬 저장, 개별·전체 삭제 및 실행 취소, 다운로드.
- **해킹 코드 삽입**: 연출 타이핑과 직접 코드 입력 두 모드를 지원합니다. 비어 있지 않은 코드 8줄부터 프로시저럴 3D 네온 도시 지도가 활성화되고, 출력량에 따라 이동·회전·줌·가상 CCTV 시점이 바뀝니다. lat·lng 텍스트는 표시 좌표와 장면 변형에 반영됩니다. 실제 코드 실행, 위치 추적 또는 비공개 CCTV 접속은 없습니다.

콘텐츠 박스는 10px 모서리의 반투명 글래스모피즘이며, 인트로 배경에는 초록색 코드가 떨어지는 모션이 표시됩니다. 시스템의 모션 감소 설정을 존중합니다.

코드 지도는 네온 3D 도시·Natural Earth 세계 지도·Esri 공개 위성 이미지의 세 가지 보기와 확대·축소를 지원합니다. 8줄부터 네온 SVG 거미가 화면을 탐방하며 코드 조각을 떨어뜨립니다. 거미 모션을 끄거나 보드를 비우면 사라지고 페이지 전환 시 정리됩니다. 위성 뷰는 네트워크 연결이 필요하며 실시간 영상이 아닙니다.

악성코드·백신 도감의 `lab.infect({...})` / `lab.scan({...})` 코드는 JSON 설정을 해석해 가상 실험 엔진에 적용합니다. 편집한 표시자·감염 범위·잠금·복제 또는 탐지 규칙이 체험창에 반영됩니다. 백신은 검사·격리 후 선택적으로 정상 백업을 복원하며 미탐이면 복원 완료로 표시하지 않습니다. 도감에는 실습 엔진의 실제 JavaScript 구현도 보여줍니다. 원본 악성코드나 상용 백신 소스는 아닙니다.

## 로컬 실행

Node.js 22 이상. 외부 패키지를 설치할 필요가 없습니다.

```powershell
cd hexlab
npm run dev
# http://127.0.0.1:4173
npm test
npm run build
```

## 배포

Vercel은 저장소 루트 또는 `hexlab`을 Root Directory로 사용할 수 있습니다. 각 위치의 `vercel.json`이 빌드 명령과 `dist/client` 출력 경로를 지정합니다. Vercel에서는 `/api/health`, `/api/scan`, `/api/clone` Node 함수를 통해 기존 공개 분석 서버로 요청을 전달합니다. 화면은 같은 출처의 API를 사용하며 다른 출처의 브라우저 요청은 프록시가 거부합니다. `/scan`, `/code`, `/lab/web`, `/lab/bio` 직접 접속도 지원합니다. 공유 이미지 주소는 Vercel 프로덕션 도메인으로 생성됩니다.

`.github/workflows/pages.yml`이 main 브랜치의 변경을 검사·빌드하고 GitHub Pages로 배포합니다. 화면은 `hexlab/dist/client`이며 주소는 GitHub Pages 설정에서 확인하세요. `hexlab/src/config.js`의 API_BASE가 별도 HTTP API 서버를 지정합니다. API는 `hexlab/src/worker.mjs`이며 Cloudflare Workers 호환 ESM입니다. 같은 소스를 로컬 서버에서도 사용합니다.

GitHub Pages 프로젝트 하위 경로를 지원하도록 상대 경로 자산과 해시 라우팅을 사용합니다. favicon, 생성된 Anonymous 안내 이미지, og:image 및 X 공유 메타데이터를 포함합니다. 공유 미리보기는 각 SNS가 자체 캐시·수집 정책으로 처리합니다.

## 기능 범위

보안 점수는 공개 HTTP 응답에서 관측한 설정 기준의 **휴리스틱 점수**이며 전체 정보보안 등급이나 공격 성공 가능성을 보증하지 않습니다. 응답 쿠키 값은 리포트에 저장하지 않습니다. 포트 스캔, SQL 삽입, 외부 사이트 공격 요청을 수행하지 않습니다.

복제는 공개 정적 스냅샷입니다. 인증된 페이지, 원본 JavaScript, 서버 API, 동적 SPA 렌더링은 복제하지 않습니다. 일부 이미지·글꼴은 원래 공개 자산 URL로 표시되므로 차단 정책에 따라 보이지 않을 수 있습니다. HTML의 스크립트·이벤트 속성을 정리하고 opaque-origin iframe에서 실행합니다. 실습 JS는 부모 페이지나 원본 서버에 접근할 수 없고, 데이터 연결과 폼 전송은 CSP로 차단합니다. 가져온 문서가 믿을 수 없는 콘텐츠일 수 있으므로 실제 로그인 정보는 입력하지 마세요.

프레임워크 감지는 공개 HTML의 Next.js·Nuxt·React·Vue·Angular·Svelte·WordPress 마커를 기준으로 한 추정입니다. 원본 소스를 복구하거나 PHP·서버 언어를 확정하는 기능은 아닙니다. React·Vue는 실제 브라우저 런타임에서 실행하며, Next.js는 브라우저에서 React 클라이언트 컴포넌트를 미리보고 서버 기능은 내보낸 프로젝트에서 실행합니다. Vue 미리보기는 template·Options API script·style을 지원합니다. 추가 패키지 import와 script setup은 내보낸 프로젝트에서 설치·실행하세요.

악성코드 실험은 **메모리 내 가상 파일**만 바꿉니다. 실제 암호화, 전파, 악성 실행 파일, 프로세스 제어 및 시스템 접근 기능이 없습니다. WannaCry·웜·트로이목마 프리셋과 Microsoft Defender·ClamAV 프리셋은 공식 자료의 동작 원리를 인용한 학습용 모델이며 원본 악성코드 또는 실제 백신 엔진이 아닙니다.

API는 HTTP/HTTPS 기본 포트, 공개 도메인만 지원하며 각 리디렉션의 DNS 주소를 검사합니다. 요청·응답 크기 및 시간 제한이 있습니다. API의 메모리 기반 제한은 isolate별로 동작하며 영구적·글로벌 사용자 쿼터가 아닙니다. 실서비스 규모에서는 인증·영구 rate limiting 및 운영 모니터링을 추가하세요. 허용 브라우저 출처는 이 프로젝트의 GitHub Pages와 로컬 개발 서버입니다. CORS는 인증 수단이 아닙니다.

## 인용 자료

- [WannaCrypt ransomware worm · Microsoft](https://www.microsoft.com/en-us/security/blog/2017/05/12/wannacrypt-ransomware-worm-targets-out-of-date-systems/)
- [악성코드 유형 · CISA](https://www.cisa.gov/sites/default/files/publications/aa22-216a-2021-top-malware-strains.pdf)
- [ClamAV 시그니처 공식 문서](https://docs.clamav.net/manual/Signatures.html)
- [Microsoft Defender 행위 모니터링 공식 문서](https://learn.microsoft.com/en-us/defender-endpoint/behavior-monitor)

## 이미지 제작

OpenAI 내장 imagegen으로 생성했습니다. 프롬프트는 `hexlab/ASSETS.md`에 기록했습니다.

## 배경음악

인트로·보안 분석·웹 실습·백신 실험·코드 보드별 오리지널 전자음악 5곡을 사용합니다. 음원은 `hexlab/src/audio`의 로컬 WAV 파일이며 외부 음악 서비스에 의존하지 않습니다. `npm run compose:bgm`으로 동일한 음원을 다시 만들 수 있습니다. 첫 클릭·터치·키 입력 후 재생되며, 화면 우측 하단에서 음소거와 볼륨을 조절합니다. 설정은 이 브라우저에 저장됩니다. 페이지 전환 시 곡이 바뀌며 탭이 숨겨지면 일시 정지합니다.

## 메일 체험과 모의 해킹 게임

- `#/mail`: 가상 결제·배송·보안 업데이트 메일 3종. 메일을 열면 viewport 전체를 덮는 붉은 감염 대화상자, 최대 8초의 Web Audio 경보와 바이러스 3D 에셋의 배회 모션이 시작됩니다. 음소거, Esc 종료, 검사·격리·정상 백업 복구를 지원합니다. 시그니처 탐지와 행위 탐지는 실제 가상 파일 엔진을 사용하므로 탐지하지 못한 위협은 화면에 남고 다시 검사할 수 있습니다.
- `#/game`: 가상 봇 NOVA와 6라운드 공방전 또는 방어 미션. 웜·랜섬웨어 카드는 방화벽 약화, 파일 바이러스·트로이목마 카드는 임계값 아래의 방화벽에서 가상 정보 확보에 사용됩니다. 상대 바이러스 3개를 클릭하면 피해가 감소하며, 관측된 특징에 맞는 ClamAV·Microsoft Defender 카드를 선택해 대응합니다. 점수·승패·재시작과 로컬 최고 점수를 지원합니다.
- 모든 메일 주소는 `.invalid` 가상 주소이고 첨부파일은 텍스트입니다. 게임의 두 컴퓨터·문서는 메모리 안의 가상 데이터입니다. 실제 메일 송수신, 악성 파일 실행, 외부 컴퓨터 접근이나 정보 탈취 기능은 없습니다. 카드 상성은 게임 규칙이며 실제 제품의 성능 비교가 아닙니다.
- 메일은 DEFENSE MATRIX, 게임은 TERMINAL DRIVE 음원을 사용하며 기존 BGM 조절을 지원합니다. 감염 대화상자에서는 경보·종료 조작을 우선해 BGM 패널을 숨깁니다. 모션 감소 설정에서는 바이러스 배회와 전송 모션을 정지하고 게임 대기 시간을 줄입니다.

## 코드 비교와 웹 보안 개념 라이브러리

- `#/compare`: 웹 문서·설정 파일의 학습용 변조를 재현하고 원본/현재 코드를 줄 단위 diff로 비교합니다. 나란히/통합 보기, 변경 줄만 보기, 파일 선택, 격리/정상 백업 복구, JSON 내보내기를 지원합니다. 모든 코드는 이스케이프한 텍스트로 표시하며 실행하지 않습니다. 파일당 500줄·30,000자 제한을 적용합니다.
- 바이러스·백신 실습실의 `감염 전후 비교하기` 버튼은 현재 가상 파일 배열의 복사본을 비교실로 가져옵니다. 격리는 변경된 내용을 지우지 않으며 백업 복구가 원본을 복원합니다. 이곳의 작업은 원래 실습실 상태를 변경하지 않습니다.
- `#/learn`: 11개 보안 개념 카드. XSS, SQL Injection, IDOR, CSP, 공급망, 비밀번호 해시, 업무 규칙, 세션, 무결성, 로깅/경보, 예외 처리를 다룹니다. 검색·주제/OWASP 필터·카드 저장·확인 이력을 지원합니다. 관련 개념, 취약/방어 코드 비교와 기존 실습실로 이동할 수 있습니다.
- 카드 분류는 [OWASP Top 10:2025](https://top10.owasp.org/2025/)의 10개 유형에 연결했습니다. 각 카드에는 공식 Cheat Sheet와 카테고리 원문 링크를 제공합니다. 내용과 축약 코드 예제는 직접 작성했으며 공식 원문을 복사하지 않았습니다.
- 카드 미션은 입력 코드를 평가·실행하지 않고 지정된 문자열 패턴만 확인합니다. API/서버 의사 코드는 실제 라이브러리와 애플리케이션 구현이 필요하며, 패턴 통과가 코드 정확성·취약점 제거를 보증하지 않습니다. 저장 카드·패턴 확인 이력은 `hexlab-learning` 로컬 저장소 키로 이 브라우저에만 저장합니다.

## 개발자 보안 도구함

- `#/tools` / `/tools`: HTTP 헤더 분석, JWT 구조 확인, JSON 포맷 검사·압축, URL 인코딩·디코딩, JavaScript 정규표현식 테스트를 모았습니다. 메인 카드·GSAP 소개 섹션·좌측 메뉴에서 열 수 있습니다.
- 모든 입력은 도구 안의 메모리에서만 처리하며 API 요청·원격 전송·localStorage 저장을 하지 않습니다. 탭을 바꾸면 같은 페이지 안에서는 입력을 유지하고, 페이지를 나가거나 비우기를 누르면 제거합니다. 결과 복사는 사용자가 누를 때 클립보드에 기록합니다.
- HTTP: 응답 헤더를 붙여넣어 CSP·HSTS·프레임 제한·MIME·리퍼러·권한 정책과 쿠키 속성을 관찰합니다. 쿠키/Authorization/API 키 값은 결과에서 숨깁니다. 중복·잘못된 줄을 표시하며, 붙여넣은 정보만으로 실제 HTTPS·전체 보안 등급을 판정하지 않습니다. URL 요청은 기존 보안 분석에서 별도로 실행합니다.
- JWT: 3개 구간 JWS의 UTF-8 JSON Header·Payload와 NumericDate를 표시합니다. alg:none, 빈 서명, 만료 시각 등을 안내하지만 서명·발급자·수신자 검증을 수행하지 않습니다. JWE(5개 구간)는 지원하지 않습니다.
- JSON: JSON.parse/JSON.stringify로 문법 확인·정렬·압축합니다. 원문은 자동 덮어쓰지 않습니다. 숫자 정밀도와 중복 키의 마지막 값 처리에 주의 문구를 표시합니다. 입력 한도 500,000자입니다.
- URL: 매개변수 값(Component), 전체 URI, 폼 값(공백을 +로) 모드와 반대 변환을 지원합니다. 잘못된 퍼센트/UTF-8은 오류로 표시하고 주소로 이동하지 않습니다.
- Regex: module Worker에서 실행하며 1초(시작 시간 포함) 뒤에도 응답하지 않으면 terminate합니다. 입력 변경·도구 전환·페이지 이탈 시 작업을 취소합니다. 패턴 1,000자, 본문 65,536자, 최대 200개 일치. UTF-16 위치·캡처 그룹·일치 강조, 빈 문자열 일치의 Unicode 안전 진행을 지원합니다.

## 검색엔진 소유권 확인과 사이트맵

- 공통 HTML의 head에 사용자가 제공한 `google-site-verification` 메타태그를 유지합니다. 루트와 모든 콘텐츠별 생성 HTML에 포함됩니다. Search Console의 URL 접두어 속성에서 HTML 태그 확인에 사용할 수 있습니다.
- 빌드 시 `sitemap.xml`(사이트맵 색인), `sitemap-pages.xml`(11개 대표 페이지), `robots.txt`를 생성합니다. 실제 콘텐츠 수정 일자를 알 수 없으므로 임의의 lastmod는 넣지 않습니다.
- Vercel의 제출 주소: `https://haxlab-ten.vercel.app/sitemap.xml`. 콘텐츠는 `#/...`가 아닌 `/home`, `/scan`, `/lab/web`, `/lab/bio`, `/code`, `/mail`, `/game`, `/compare`, `/learn`, `/tools`와 루트 주소로 나열합니다.
- Vercel은 `search-pages/*.html`의 정적 페이지를 clean URL로 연결하고, Pages는 폴더별 index.html을 생성합니다. 각 HTML은 제목·설명·canonical·OG URL과 JavaScript 실행 전의 콘텐츠 소개/직접 링크를 포함합니다. 기존 해시 링크 진입과 앱 내 전환은 계속 지원합니다. 404 문서에는 noindex를 표시합니다.
- robots.txt는 API와 Vercel 내부 HTML 경로의 크롤링을 제외하고 사이트맵 색인 주소를 제공합니다. Pages 프로젝트 경로의 robots.txt는 도메인 루트 robots.txt를 대신하지 못하므로 Pages에서는 Search Console에 사이트맵을 직접 제출해야 합니다.
- 실제 소유권 확인 버튼과 사이트맵 제출은 Google Search Console에서 진행해야 하며, 파일 생성·배포 자체가 소유권 승인이나 검색 결과 반영을 뜻하지는 않습니다.
- 참고: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap · https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics · https://support.google.com/webmasters/answer/9008080

## SEO 메타정보 점검·보완

- 페이지별 고유 제목·설명과 canonical/OG URL은 `src/page-metadata.js`의 공통 데이터로 관리합니다. 빌드 결과와 앱 내부 화면 전환이 동일한 제목·설명·대표 URL·OG/Twitter 정보를 사용합니다. 공유 이미지 원본은 1733×907 PNG이며 실제 크기·형식·HTTPS URL·대체 설명을 함께 표시합니다.
- 검색 허용 페이지는 `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1`을 표시하며, 404는 하나의 robots 태그로 `noindex, follow`를 유지합니다. 소유권 인증 태그는 그대로 유지합니다.
- WebSite·WebPage/CollectionPage·비루트 페이지의 BreadcrumbList JSON-LD를 생성합니다. 사이트명·언어·설명·대표 URL과 이미지·탐색 경로를 연결하며, 실제로 없는 평점·리뷰·발행일·검색 기능을 만들지 않습니다. 메타태그나 구조화 데이터 추가가 검색 노출/순위를 보장하는 것은 아닙니다.
- 참고: https://developers.google.com/search/docs/appearance/snippet · https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag · https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics · https://developers.google.com/search/docs/appearance/site-names
