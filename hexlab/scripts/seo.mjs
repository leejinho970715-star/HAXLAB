const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
export const SEARCH_PAGES=[
 {path:'',title:'HEXLAB — 웹 보안 분석 & 모의해킹 실습',description:'웹 보안 분석, 웹 복제 실습, 바이러스·백신 시뮬레이션과 개발자 도구를 브라우저에서 경험하는 보안 학습 공간입니다.'},
 {path:'home',title:'콘텐츠 안내 — HEXLAB',description:'보안 분석, 모의해킹, 코드 비교, 개념 카드와 개발자 보안 도구함까지 HEXLAB의 아홉 가지 콘텐츠와 이용 방법을 살펴보세요.'},
 {path:'scan',title:'웹사이트 보안 분석 — HEXLAB',description:'공개 웹사이트 응답의 보안 헤더와 HTTPS 설정을 관찰하고 장점·보완점·개선 우선순위가 담긴 분석 리포트를 확인하세요.'},
 {path:'lab/web',title:'웹 복제·코드 편집 실습 — HEXLAB',description:'공개 웹 화면을 독립된 실습 프로젝트로 재구성하고 HTML·CSS·React·Vue 등의 예제를 편집하며 코드 패턴을 살펴보세요.'},
 {path:'lab/bio',title:'바이러스·백신 시뮬레이션 — HEXLAB',description:'가상 파일의 감염·잠금·탐지·격리와 정상 백업 복구를 체험하며 악성코드와 백신의 동작 개념을 학습하세요.'},
 {path:'code',title:'해킹 코드 타이핑·네온 지도 — HEXLAB',description:'타이핑에 반응하는 코드 보드와 네온 도시·세계 지도, 가상 카메라·네온 거미 모션을 경험하는 코드 연출 공간입니다.'},
 {path:'mail',title:'해킹 메일 감염 체험 — HEXLAB',description:'가상 메일의 붉은 감염 경고와 바이러스·네온 거미 연출을 체험하고 백신 검사·격리·백업 복구 과정을 확인하세요.'},
 {path:'game',title:'모의 해킹 게임 — HEXLAB',description:'가상 봇을 상대로 여섯 라운드의 공격·방어를 진행하세요. 가상 정보 확보와 바이러스·백신 카드 대응을 게임으로 체험합니다.'},
 {path:'compare',title:'감염 전후 코드 비교 — HEXLAB',description:'원본과 변조 이후 코드를 줄 단위로 비교하고 격리·복구 상태를 관찰하세요. 통합 보기, 변경 줄 필터와 가상 파일 비교를 지원합니다.'},
 {path:'learn',title:'웹 보안 개념 카드·OWASP 학습 — HEXLAB',description:'XSS·SQL Injection·접근 제어·세션 등 11개 보안 개념을 OWASP 2025 유형·방어 코드·실습과 연결한 카드 라이브러리입니다.'},
 {path:'tools',title:'개발자 보안 도구함 — HEXLAB',description:'HTTP 헤더 분석, JWT 구조 확인, JSON 포맷 검사, URL 인코딩·디코딩과 정규표현식 테스트를 설치 없이 브라우저에서 사용하세요.'}
];
export function searchPageFile(path,isVercel){return !path?'index.html':isVercel?'search-pages/'+path.replaceAll('/','-')+'.html':path+'/index.html';}
export function buildSearchAssets(template,siteOrigin,{isVercel=false}={}){
 const parsed=new URL(siteOrigin);if(!['https:','http:'].includes(parsed.protocol)||parsed.search||parsed.hash||parsed.username||parsed.password)throw new Error('SITE_ORIGIN must be an HTTP(S) site URL without query, fragment or credentials.');
 const origin=parsed.href.replace(/\/$/,''),basePath=parsed.pathname.replace(/\/$/,'')+'/',files=new Map();
 const pageUrl=path=>origin+'/'+(path?(path+(isVercel?'':'/')):'');
 const linkPages=SEARCH_PAGES.filter(page=>page.path);
 for(const page of SEARCH_PAGES){
  const url=pageUrl(page.path);let html=template.replace(/\s*<base\b[^>]*>/i,'');
  html=html.replace('<head>','<head>\n  <base href="'+escape(basePath)+'">\n  <link rel="canonical" href="'+escape(url)+'">');
  html=html.replace(/<title>[^<]*<\/title>/,'<title>'+escape(page.title)+'</title>');
  html=html.replace(/(<meta name="description" content=")[^"]*("\s*\/?>)/,'$1'+escape(page.description)+'$2');
  for(const [attribute,key,value]of [['property','og:title',page.title],['property','og:description',page.description],['property','og:url',url],['name','twitter:title',page.title],['name','twitter:description',page.description]])html=html.replace(new RegExp('(<meta '+attribute+'="'+key+'" content=")[^"]*("\\s*\\/?>)'),'$1'+escape(value)+'$2');
  html=html.replace(/href="#\/([^"#]*)"/g,(match,path)=>{const route=path==='lab'?'lab/web':path;return SEARCH_PAGES.some(page=>page.path===route)?'href="'+escape(pageUrl(route))+'"':match;});
  const summary='<section class="search-page-summary"><div class="eyebrow">HEXLAB / SECURITY PLAYGROUND</div><h1>'+escape(page.title)+'</h1><p>'+escape(page.description)+'</p><p>이 사이트는 브라우저에서 동작하는 보안 학습 공간입니다. JavaScript를 켜면 분석·편집·가상 실습·도구를 사용할 수 있습니다.</p><nav aria-label="콘텐츠 바로가기">'+linkPages.map(target=>'<a href="'+escape(pageUrl(target.path))+'">'+escape(target.title.replace(' — HEXLAB',''))+'</a>').join('')+'</nav></section>';
  html=html.replace('<main id="main-content"></main>','<main id="main-content">'+summary+'</main>');
  files.set(searchPageFile(page.path,isVercel),html);
 }
 const entries=SEARCH_PAGES.map(page=>'  <url><loc>'+escape(pageUrl(page.path))+'</loc></url>').join('\n');
 files.set('sitemap-pages.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+entries+'\n</urlset>\n');
 files.set('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap><loc>'+escape(origin+'/sitemap-pages.xml')+'</loc></sitemap>\n</sitemapindex>\n');
 files.set('robots.txt','User-agent: *\nAllow: /\nDisallow: '+basePath+'api/\n'+(isVercel?'Disallow: '+basePath+'search-pages/\n':'')+'\nSitemap: '+origin+'/sitemap.xml\n');
 return files;
}
