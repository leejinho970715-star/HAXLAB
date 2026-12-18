import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {SEARCH_PAGES,buildSearchAssets,searchPageFile} from './seo.mjs';
import {pageMetadata,safeJson} from '../src/page-metadata.js';
const token='4gqcY8VKXoFV2Ivc0zIj8YERD2zuq1ypm4NwhUWCjb8';
test('search assets expose index, crawlable canonical URLs and the supplied Google verification in every page',async()=>{
 const template=(await readFile(new URL('../src/index.html',import.meta.url),'utf8')).replaceAll('__SITE_ORIGIN__','https://haxlab-ten.vercel.app');
 const files=buildSearchAssets(template,'https://haxlab-ten.vercel.app',{isVercel:true});
 assert.match(files.get('sitemap.xml'),/<sitemapindex xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9">/);
 assert(files.get('sitemap.xml').includes('<loc>https://haxlab-ten.vercel.app/sitemap-pages.xml</loc>'));
 const sitemap=files.get('sitemap-pages.xml');assert.equal((sitemap.match(/<url>/g)||[]).length,SEARCH_PAGES.length);assert(!sitemap.includes('#'));assert(!sitemap.includes('search-pages'));assert(!sitemap.includes('lastmod'));
 for(const page of SEARCH_PAGES){const html=files.get(searchPageFile(page.path,true)),url='https://haxlab-ten.vercel.app/'+page.path;assert(html);assert(html.includes('name="google-site-verification" content="'+token+'"'));assert.equal((html.match(/rel="canonical"/g)||[]).length,1);assert(html.includes('rel="canonical" href="'+url+'"'));assert(html.includes('<title>'+page.title.replaceAll('&','&amp;')+'</title>'));assert(html.includes('<base href="/">'));assert(html.includes('class="search-page-summary"'));assert(html.includes('href="https://haxlab-ten.vercel.app/tools"'));assert(sitemap.includes('<loc>'+url+'</loc>'));}
 assert(files.get('robots.txt').includes('Sitemap: https://haxlab-ten.vercel.app/sitemap.xml'));assert(files.get('robots.txt').includes('Disallow: /api/'));assert(!files.get('robots.txt').includes('Disallow: /\n'));
});
test('Pages output uses repository base paths, stable filenames and its own sitemap origin',async()=>{
 const template=await readFile(new URL('../src/index.html',import.meta.url),'utf8');const origin='https://leejinho970715-star.github.io/HAXLAB',files=buildSearchAssets(template.replaceAll('__SITE_ORIGIN__',origin),origin);
 assert(files.get('tools/index.html').includes('<base href="/HAXLAB/">'));assert(files.get('lab/bio/index.html').includes('rel="canonical" href="'+origin+'/lab/bio/"'));assert(files.get('sitemap-pages.xml').includes('<loc>'+origin+'/tools/</loc>'));assert(!files.get('sitemap-pages.xml').includes('vercel.app'));assert(files.get('robots.txt').includes('Disallow: /HAXLAB/api/'));
});
test('Vercel routes resolve to generated HTML and reject invalid site origins',async()=>{
 const configuration=JSON.parse(await readFile(new URL('../../vercel.json',import.meta.url),'utf8'));const files=buildSearchAssets('<head><title>site</title></head><main id="main-content"></main>','https://example.com',{isVercel:true});
 for(const page of SEARCH_PAGES.filter(page=>page.path)){const route=configuration.rewrites.find(route=>route.source==='/'+page.path);assert(route,page.path);assert(files.has(route.destination.slice(1)),route.destination);}
 for(const value of ['javascript:alert(1)','https://user:password@example.com','https://example.com/?q=x','https://example.com/#/home'])assert.throws(()=>buildSearchAssets('',value));
});
test('every page has unique metadata, matching social images and truthful structured data',async()=>{
 const template=(await readFile(new URL('../src/index.html',import.meta.url),'utf8')).replaceAll('__SITE_ORIGIN__','https://haxlab-ten.vercel.app');
 const files=buildSearchAssets(template,'https://haxlab-ten.vercel.app',{isVercel:true});
 assert.equal(new Set(SEARCH_PAGES.map(page=>page.title)).size,SEARCH_PAGES.length);assert.equal(new Set(SEARCH_PAGES.map(page=>page.description)).size,SEARCH_PAGES.length);
 const image=await readFile(new URL('../src/og.png',import.meta.url));assert.equal(image.readUInt32BE(16),1733);assert.equal(image.readUInt32BE(20),907);
 for(const page of SEARCH_PAGES){const html=files.get(searchPageFile(page.path,true));assert.equal((html.match(/name="robots"/g)||[]).length,1);assert(html.includes('max-image-preview:large'));assert(html.includes('property="og:image:alt"'));assert(html.includes('name="twitter:image:alt"'));const data=JSON.parse(html.match(/id="site-structured-data">([^<]+)<\/script>/)[1]),webpage=data['@graph'][1];assert.equal(webpage.url,'https://haxlab-ten.vercel.app/'+page.path);assert.equal(webpage.name,page.title);assert.equal(webpage.inLanguage,'ko-KR');assert(!JSON.stringify(data).includes('aggregateRating'));assert.equal(data['@graph'].length,page.path?3:2);}
 const pages=pageMetadata('tools','https://example.com/HAXLAB',{isVercel:false});assert.equal(pages.url,'https://example.com/HAXLAB/tools/');assert.equal(safeJson({text:'</script>'}).includes('<'),false);
});
