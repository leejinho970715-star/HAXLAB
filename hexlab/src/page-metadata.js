export const SEARCH_PAGES=[
 {path:'',title:'HAXLAB — 웹 보안 분석 & 모의해킹 실습',description:'웹 보안 분석, 웹 복제 실습, 바이러스·백신 시뮬레이션과 개발자 도구를 브라우저에서 경험하는 보안 학습 공간입니다.'},
 {path:'home',title:'콘텐츠 안내 — HAXLAB',description:'보안 분석, 모의해킹, 코드 비교, 개념 카드와 개발자 보안 도구함까지 HAXLAB의 아홉 가지 콘텐츠와 이용 방법을 살펴보세요.'},
 {path:'scan',title:'웹사이트 보안 분석 — HAXLAB',description:'공개 웹사이트 응답의 보안 헤더와 HTTPS 설정을 관찰하고 장점·보완점·개선 우선순위가 담긴 분석 리포트를 확인하세요.'},
 {path:'lab/web',title:'웹 복제·코드 편집 실습 — HAXLAB',description:'공개 웹 화면을 독립된 실습 프로젝트로 재구성하고 HTML·CSS·React·Vue 등의 예제를 편집하며 코드 패턴을 살펴보세요.'},
 {path:'lab/bio',title:'바이러스·백신 시뮬레이션 — HAXLAB',description:'가상 파일의 감염·잠금·탐지·격리와 정상 백업 복구를 체험하며 악성코드와 백신의 동작 개념을 학습하세요.'},
 {path:'code',title:'해킹 코드 타이핑·네온 지도 — HAXLAB',description:'타이핑에 반응하는 코드 보드와 네온 도시·세계 지도, 가상 카메라·네온 거미 모션을 경험하는 코드 연출 공간입니다.'},
 {path:'mail',title:'해킹 메일 감염 체험 — HAXLAB',description:'가상 메일의 붉은 감염 경고와 바이러스·네온 거미 연출을 체험하고 백신 검사·격리·백업 복구 과정을 확인하세요.'},
 {path:'game',title:'모의 해킹 게임 — HAXLAB',description:'가상 봇을 상대로 여섯 라운드의 공격·방어를 진행하세요. 가상 정보 확보와 바이러스·백신 카드 대응을 게임으로 체험합니다.'},
 {path:'compare',title:'감염 전후 코드 비교 — HAXLAB',description:'원본과 변조 이후 코드를 줄 단위로 비교하고 격리·복구 상태를 관찰하세요. 통합 보기, 변경 줄 필터와 가상 파일 비교를 지원합니다.'},
 {path:'learn',title:'웹 보안 개념 카드·OWASP 학습 — HAXLAB',description:'XSS·SQL Injection·접근 제어·세션 등 11개 보안 개념을 OWASP 2025 유형·방어 코드·실습과 연결한 카드 라이브러리입니다.'},
 {path:'tools',title:'개발자 보안 도구함 — HAXLAB',description:'HTTP 헤더 분석, JWT 구조 확인, JSON 포맷 검사, URL 인코딩·디코딩과 정규표현식 테스트를 설치 없이 브라우저에서 사용하세요.'}
];
export const INDEX_ROBOTS='index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
export function pageMetadata(path,origin,{isVercel=true}={}){
 const page=SEARCH_PAGES.find(page=>page.path===path)||SEARCH_PAGES[0],site=origin.replace(/\/$/,''),url=site+'/'+(page.path?page.path+(isVercel?'':'/'):''),image=site+'/og.png';
 const graph=[{'@type':'WebSite','@id':site+'/#website',url:site+'/',name:'HAXLAB',inLanguage:'ko-KR',description:SEARCH_PAGES[0].description},
 {'@type':page.path==='home'||page.path==='learn'?'CollectionPage':'WebPage','@id':url+'#webpage',url,name:page.title,description:page.description,inLanguage:'ko-KR',isPartOf:{'@id':site+'/#website'},primaryImageOfPage:{'@type':'ImageObject',url:image,width:1733,height:907}}];
 if(page.path){graph.push({'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:[{'@type':'ListItem',position:1,name:'HAXLAB',item:site+'/'},{'@type':'ListItem',position:2,name:page.title.replace(' — HAXLAB',''),item:url}]});graph[1].breadcrumb={'@id':url+'#breadcrumb'};}
 return {...page,url,image,structured:{'@context':'https://schema.org','@graph':graph}};
}
export const safeJson=value=>JSON.stringify(value).replace(/</g,'\\u003c');
export function updatePageMetadata(route,mode='web'){
 // A custom 404 keeps its noindex directive even when the app initializes.
 if(document.querySelector('meta[name="robots"]')?.content.includes('noindex'))return;
 const image=document.querySelector('meta[property="og:image"]')?.content;let origin;
 try{const parsed=new URL(image);if(!['http:','https:'].includes(parsed.protocol)||!parsed.pathname.endsWith('/og.png'))return;origin=parsed.href.slice(0,-7);}catch{return;}
 const path=route==='welcome'?'':route==='intro'?'home':route==='lab'?'lab/'+mode:route;
 const metadata=pageMetadata(path,origin,{isVercel:!new URL(origin).pathname.replace(/\//g,'')});
 document.title=metadata.title;
 const setMeta=(attribute,name,content)=>{let node=document.querySelector(`meta[${attribute}="${name}"]`);if(!node){node=document.createElement('meta');node.setAttribute(attribute,name);document.head.append(node);}node.content=content;};
 for(const [attribute,key,value]of [['name','description',metadata.description],['property','og:title',metadata.title],['property','og:description',metadata.description],['property','og:url',metadata.url],['name','twitter:title',metadata.title],['name','twitter:description',metadata.description]])setMeta(attribute,key,value);
 let canonical=document.querySelector('link[rel="canonical"]');if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.append(canonical);}canonical.href=metadata.url;
 let structured=document.querySelector('#site-structured-data');if(!structured){structured=document.createElement('script');structured.id='site-structured-data';structured.type='application/ld+json';document.head.append(structured);}structured.textContent=safeJson(metadata.structured);
}
