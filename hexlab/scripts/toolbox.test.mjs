import test from 'node:test';
import assert from 'node:assert/strict';
import {analyzeHeaders,decodeJwt,formatJson,transformUrl,runRegex,TOOL_EXAMPLES} from '../src/toolbox-core.js';
const part=value=>Buffer.from(JSON.stringify(value)).toString('base64url');
test('header analysis preserves repeats, redacts credentials and distinguishes missing settings from observed policies',()=>{
 const result=analyzeHeaders(TOOL_EXAMPLES.headers+'\nSet-Cookie: other=SECRET; Path=/\nAuthorization: Bearer TOKEN\nX-Api-Key: KEY\nnot a header');
 assert.equal(result.count,9);assert(result.normalized.includes('[VALUE HIDDEN]'));assert(!result.normalized.includes('SECRET'));assert(!result.normalized.includes('TOKEN'));assert(!result.normalized.includes(': KEY'));
 assert.equal(result.checks.find(check=>check.header==='set-cookie').state,'review');assert.equal(result.checks.find(check=>check.name==='프레임 포함 제한').state,'observed');assert.equal(result.checks.find(check=>check.header==='permissions-policy').state,'missing');assert(result.notices.some(note=>note.includes('줄')));
 const weak=analyzeHeaders("Content-Security-Policy: default-src *; script-src 'unsafe-inline'\nStrict-Transport-Security: max-age=0\nX-Frame-Options: ALLOWALL\nX-Frame-Options: DENY");assert.equal(weak.checks[0].state,'review');assert.equal(weak.checks[1].state,'review');assert(weak.notices.some(note=>note.includes('중복')));assert.throws(()=>analyzeHeaders('hello'));
});
test('JWT decoder handles UTF-8 claims and NumericDate without treating decoding as verification',()=>{
 const token=part({alg:'HS256',typ:'JWT'})+'.'+part({sub:'가상 사용자',exp:100,nbf:250,iat:1})+'.abcd';const result=decodeJwt('Bearer '+token,200);
 assert.equal(result.payload.sub,'가상 사용자');assert.equal(result.dates.find(date=>date.key==='exp').state,'expired');assert.equal(result.dates.find(date=>date.key==='nbf').state,'not-yet');assert.equal(result.signature,'서명 미검증');assert(result.warnings.some(message=>message.includes('검증하지')));
 assert(decodeJwt(TOOL_EXAMPLES.jwt).warnings.some(message=>message.includes('alg: none')));assert.throws(()=>decodeJwt('a.b.c.d.e'),/JWE/);assert.throws(()=>decodeJwt('%.e30.signature'));assert.throws(()=>decodeJwt(part([])+'.e30.'));assert.throws(()=>decodeJwt('not-a-jwt'));assert.throws(()=>decodeJwt(part({alg:'HS256'})+'.'+part({sub:'demo'})+'.x')); 
});
test('JSON formatter accepts primitives, rejects syntax errors, warns about precision and leaves source untouched',()=>{
 const source='{"a":1,"label":"<script>inert</script>"}',result=formatJson(source);assert.match(result.text,/\n  "a"/);assert.equal(formatJson(source,true).text,source);assert.equal(formatJson('null').type,'null');assert.equal(formatJson('true').type,'boolean');assert.equal(formatJson('[1,2]').type,'array');assert.throws(()=>formatJson('{"a":1,}'));
 assert(formatJson('{"id":9007199254740993}').warnings.some(message=>message.includes('정밀도')));assert.throws(()=>formatJson(' '.repeat(500001)));
});
test('URL codec roundtrips unicode, distinguishes component, URI and form semantics, and reports bad escapes',()=>{
 const text='보안 실습 + & / ?';for(const mode of ['component','uri','form'])assert.equal(transformUrl(transformUrl(text,{mode}),{mode,decode:true}),text);
 assert.equal(transformUrl('a+b',{decode:true}),'a+b');assert.equal(transformUrl('a+b',{mode:'form',decode:true}),'a b');assert.equal(transformUrl('a+b c',{mode:'form'}),'a%2Bb+c');assert.equal(transformUrl('https://example.com?q=a&x=b',{mode:'uri'}),'https://example.com?q=a&x=b');
 assert.throws(()=>transformUrl('%E0%A4%A',{decode:true}));assert.throws(()=>transformUrl('\ud800'));assert.throws(()=>transformUrl('x',{mode:'unknown'}));
});
test('regex results include captures and UTF-16 positions, cap output and advance safely for empty unicode matches',()=>{
 const result=runRegex({pattern:'WARN\\s+(?<message>.+)',flags:'gm',text:TOOL_EXAMPLES.regex});assert.equal(result.matches.length,2);assert.equal(result.matches[0].named.message,'header missing');assert.equal(result.matches[1].groups[0],'token expired');assert.equal(runRegex({pattern:'a',flags:'',text:'aaa'}).matches.length,1);
 assert.deepEqual(runRegex({pattern:'(?:)',flags:'gu',text:'😀'}).matches.map(match=>match.index),[0,2]);assert.equal(runRegex({pattern:'z',flags:'g',text:'abc'}).matches.length,0);assert.equal(runRegex({pattern:'a',flags:'g',text:'a'.repeat(205)}).truncated,true);
 assert.throws(()=>runRegex({pattern:'(',flags:'g',text:'a'}));assert.throws(()=>runRegex({pattern:'a',flags:'gg',text:'a'}));assert.throws(()=>runRegex({pattern:'a',flags:'x',text:'a'}));
});
