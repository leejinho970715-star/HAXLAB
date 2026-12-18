const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
import {SEARCH_PAGES,pageMetadata,safeJson} from '../src/page-metadata.js';
export {SEARCH_PAGES} from '../src/page-metadata.js';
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
  const metadata=pageMetadata(page.path,origin,{isVercel});
  html=html.replace('</head>','  <script type="application/ld+json" id="site-structured-data">'+safeJson(metadata.structured)+'</script>\n</head>');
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
