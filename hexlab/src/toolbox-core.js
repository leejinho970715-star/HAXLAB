const bounded=(value,max=65536)=>{if(typeof value!=='string'||value.length>max)throw new Error(`입력은 ${max.toLocaleString('ko-KR')}자 이내로 작성하세요.`);return value;};
const pretty=value=>JSON.stringify(value,null,2);
export function analyzeHeaders(input){
 bounded(input);if(!input.trim())throw new Error('HTTP 응답 헤더를 붙여넣으세요.');
 const headers=new Map(),invalid=[];let status='';
 input.split(/\r?\n/).forEach((line,index)=>{if(!line.trim())return;if(/^HTTP\/\S+\s+\d{3}\b/i.test(line)){status=line.trim();return;}
 const match=line.match(/^([!#$%&'*+.^_`|~\w-]+):\s*(.*)$/);if(!match){invalid.push(index+1);return;}const name=match[1].toLowerCase();if(!headers.has(name))headers.set(name,[]);headers.get(name).push(match[2].trim());});
 if(!headers.size)throw new Error('이름: 값 형식의 헤더를 찾지 못했습니다. 예: Content-Type: text/html');
 const values=name=>headers.get(name)||[],first=name=>values(name)[0]||'',checks=[];
 const check=(name,header,valid,reason,fix)=>{const value=first(header);checks.push({name,header,state:!value?'missing':valid?'observed':'review',value:value||'입력에 없음',reason,fix});};
 const csp=first('content-security-policy'),hsts=first('strict-transport-security'),xfo=first('x-frame-options');
 check('콘텐츠 보안 정책','content-security-policy',Boolean(csp)&&!/'unsafe-inline'|'unsafe-eval'|(?:^|;)\s*(?:default-src|script-src)\s+\*(?:\s|;|$)/i.test(csp),'CSP의 존재와 일부 넓은 허용 패턴을 확인합니다. 전체 정책의 안전성을 판정하지 않습니다.',"서비스 리소스에 맞는 CSP를 설계하고 먼저 테스트하세요. Report-Only는 강제 정책이 아닙니다.");
 check('HTTPS 강제 정책','strict-transport-security',/(?:^|;)\s*max-age\s*=\s*[1-9]\d*(?:\s*;|\s*$)/i.test(hsts),'max-age가 양수인지 확인합니다. HSTS의 효과는 유효한 HTTPS 응답 등 실제 전송 환경에 따라 달라집니다.','HTTPS를 확인한 뒤 적절한 max-age를 적용하세요. 하위 도메인 정책은 별도 검토하세요.');
 const ancestors=/(?:^|;)\s*frame-ancestors\s+([^;]+)/i.exec(csp);
 checks.push({name:'프레임 포함 제한',header:'frame-ancestors / x-frame-options',state:ancestors||xfo?(ancestors?!/\*/.test(ancestors[1]):/^(DENY|SAMEORIGIN)$/i.test(xfo))?'observed':'review':'missing',value:ancestors?'CSP frame-ancestors '+ancestors[1]:xfo||'입력에 없음',reason:'CSP frame-ancestors가 있으면 우선 관찰하고, 없으면 X-Frame-Options를 확인합니다.',fix:"포함이 필요 없다면 frame-ancestors 'none', 필요한 경우 승인된 출처로 제한하세요."});
 check('MIME 추측 제한','x-content-type-options',/^nosniff$/i.test(first('x-content-type-options')),'nosniff 값을 확인합니다. 올바른 Content-Type도 함께 필요합니다.','응답에 X-Content-Type-Options: nosniff를 설정하세요.');
 check('리퍼러 정보 제어','referrer-policy',/^(?:no-referrer|same-origin|strict-origin|strict-origin-when-cross-origin)$/i.test(first('referrer-policy')),'보수적인 정책의 단일 값을 확인합니다. 정책 목록이나 다른 값은 직접 검토하세요.','서비스 요구에 맞는 Referrer-Policy로 URL 정보 노출을 제한하세요.');
 check('브라우저 기능 제한','permissions-policy',Boolean(first('permissions-policy')),'정책의 존재만 관찰합니다. 기능별 허용 출처의 적절성은 직접 검토해야 합니다.','사용하지 않는 카메라·마이크 등 기능을 필요한 범위로 제한하세요.');
 const cookies=values('set-cookie');
 if(cookies.length){const complete=cookies.every(value=>/;\s*secure(?:;|$)/i.test(value)&&/;\s*httponly(?:;|$)/i.test(value)&&/;\s*samesite\s*=\s*(strict|lax|none)(?:;|$)/i.test(value));checks.push({name:'쿠키 보안 속성',header:'set-cookie',state:complete?'observed':'review',value:`${cookies.length}개 쿠키 · 값은 결과에서 숨김`,reason:'Secure·HttpOnly·SameSite를 확인합니다. 모든 쿠키의 용도를 알 수 없으므로 필요 여부는 직접 검토하세요.',fix:'세션 쿠키의 보호 속성과 SameSite=None일 때 Secure 조합을 확인하세요.'});}
 const notices=[];if(invalid.length)notices.push(`${invalid.join(', ')}번째 줄은 헤더 형식이 아니어서 제외했습니다.`);
 for(const [name,value]of headers)if(value.length>1&&name!=='set-cookie')notices.push(`${name} 헤더가 ${value.length}번 나타납니다. 중복 정책과 결합 규칙을 별도로 확인하세요.`);
 if(first('access-control-allow-origin')==='*')notices.push('CORS의 와일드카드 출처를 관찰했습니다. 공개 리소스인지 검토하세요. CORS는 인증을 대신하지 않습니다.');
 const redacted=[...headers].flatMap(([name,values])=>values.map(value=>name==='set-cookie'?`${name}: [VALUE HIDDEN]${value.includes(';')?'; '+value.split(';').slice(1).map(part=>part.trim()).join('; '):''}`:/^(authorization|proxy-authorization|cookie|x-api-key)$/i.test(name)?`${name}: [VALUE HIDDEN]`:`${name}: ${value}`));
 return {status:status||'상태 줄 미제공',count:[...headers.values()].reduce((sum,value)=>sum+value.length,0),checks,notices,normalized:redacted.join('\n')};
}
function decodePart(text,label){
 if(!text||!/^[A-Za-z0-9_-]+$/.test(text)||text.length%4===1)throw new Error(`${label}의 Base64url 형식이 올바르지 않습니다.`);
 try{const raw=atob(text.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-text.length%4)%4));const decoded=new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(raw,c=>c.charCodeAt(0)));const value=JSON.parse(decoded);if(!value||Array.isArray(value)||typeof value!=='object')throw new Error('object required');return value;}catch{throw new Error(`${label}를 UTF-8 JSON 객체로 읽을 수 없습니다.`);}
}
export function decodeJwt(input,now=Date.now()/1000){
 bounded(input);const token=input.trim().replace(/^Bearer\s+/i,'');const parts=token.split('.');
 if(parts.length===5)throw new Error('암호화된 JWE(5개 구간)입니다. 이 도구는 3개 구간의 JWS/JWT 구조만 읽습니다.');
 if(parts.length!==3)throw new Error('header.payload.signature 형식의 3개 구간을 입력하세요.');
 const header=decodePart(parts[0],'Header'),payload=decodePart(parts[1],'Payload');
 if(parts[2]&&(!/^[A-Za-z0-9_-]+$/.test(parts[2])||parts[2].length%4===1))throw new Error('Signature 구간의 Base64url 형식이 올바르지 않습니다.');
 const warnings=['구조만 디코딩했습니다. 서명, 발급자, 수신자 및 토큰의 신뢰성은 검증하지 않았습니다.'];
 if(typeof header.alg!=='string')warnings.push('alg가 없거나 문자열이 아닙니다.');else if(header.alg.toLowerCase()==='none')warnings.push('alg: none — 서명이 없는 구조를 관찰했습니다. 인증에 사용하지 마세요.');
 if(!parts[2])warnings.push('Signature 구간이 비어 있습니다.');
 const dates=['iat','nbf','exp'].filter(key=>Object.hasOwn(payload,key)).map(key=>{const value=payload[key];if(typeof value!=='number'||!Number.isFinite(value)||Math.abs(value)>8640000000000)return {key,value,utc:'유효한 NumericDate가 아님',state:'review'};const date=new Date(value*1000);return {key,value,utc:date.toISOString(),state:key==='exp'&&value<=now?'expired':key==='nbf'&&value>now?'not-yet':'observed'};});
 if(!Object.hasOwn(payload,'exp'))warnings.push('exp 만료 시간이 제공되지 않았습니다.');
 if(dates.some(date=>date.state==='expired'))warnings.push('입력된 exp 기준으로 만료되었습니다. 이 판단은 브라우저 시각에 의존합니다.');
 return {header,payload,dates,warnings,segments:parts.map(part=>part.length),signature:'서명 미검증',headerText:pretty(header),payloadText:pretty(payload)};
}
export function formatJson(input,compact=false){
 bounded(input,500000);if(!input.trim())throw new Error('검사할 JSON을 입력하세요.');
 let value;try{value=JSON.parse(input);}catch(error){throw new Error('유효하지 않은 JSON: '+error.message);}
 const warnings=[];let count=0,unsafe=false,deep=false;const pending=[{value,depth:0}];
 while(pending.length){const {value:item,depth}=pending.pop();count++;if(typeof item==='number'&&(!Number.isFinite(item)||(Number.isInteger(item)&&!Number.isSafeInteger(item))))unsafe=true;if(depth>100){deep=true;continue;}if(item&&typeof item==='object')for(const child of Object.values(item))pending.push({value:child,depth:depth+1});}
 if(unsafe)warnings.push('JavaScript에서 정밀도를 보장할 수 없는 숫자가 있습니다. 큰 ID·금액은 문자열로 보관하고 원본을 확인하세요.');
 if(deep)warnings.push('100단계를 넘는 구조의 일부는 통계에서 제외했습니다.');
 warnings.push('중복 키는 JSON.parse 규칙에 따라 마지막 값이 남습니다. 정렬·압축은 공백과 숫자 표기를 바꿀 수 있습니다.');
 let text;try{text=JSON.stringify(value,null,compact?0:2);}catch{throw new Error('중첩이 너무 깊어 포맷할 수 없습니다.');}
 return {text,type:value===null?'null':Array.isArray(value)?'array':typeof value,nodes:count,lines:input.split('\n').length,warnings};
}
export function transformUrl(input,{decode=false,mode='component'}={}){
 bounded(input);if(!['component','uri','form'].includes(mode))throw new Error('지원하지 않는 인코딩 모드입니다.');
 try{const result=decode?(mode==='uri'?decodeURI(input):decodeURIComponent(mode==='form'?input.replace(/\+/g,' '):input)):(mode==='uri'?encodeURI(input):mode==='form'?encodeURIComponent(input).replace(/%20/g,'+'):encodeURIComponent(input));return result;}catch{throw new Error(decode?'잘못된 % 이스케이프 또는 UTF-8 시퀀스입니다. 원문과 인코딩 모드를 확인하세요.':'인코딩할 수 없는 유니코드 문자입니다. 원문을 확인하세요.');}
}
// Run only in a terminable worker in the UI: a single RegExp.exec may be expensive.
export function runRegex({pattern,flags='g',text}){
 bounded(pattern,1000);bounded(text,65536);if(!/^[dgimsuy]*$/.test(flags)||new Set(flags).size!==flags.length)throw new Error('플래그는 d g i m s u y를 중복 없이 사용하세요.');
 let regex;try{regex=new RegExp(pattern,flags);}catch(error){throw new Error('정규표현식 오류: '+error.message);}
 const matches=[];let match,truncated=false;const repeat=regex.global||regex.sticky;
 while((match=regex.exec(text))!==null){if(matches.length===200){truncated=true;break;}matches.push({text:match[0],index:match.index,end:match.index+match[0].length,groups:match.slice(1).map(value=>value??null),named:match.groups?{...match.groups}:null});if(!repeat)break;
 if(match[0]===''){const position=regex.lastIndex,first=text.charCodeAt(position),second=text.charCodeAt(position+1);regex.lastIndex+=regex.unicode&&first>=0xd800&&first<=0xdbff&&second>=0xdc00&&second<=0xdfff?2:1;}
 }
 return {matches,truncated,flags:regex.flags,limit:200};
}
export const TOOL_EXAMPLES={
 headers:'HTTP/2 200\nContent-Type: text/html; charset=utf-8\nContent-Security-Policy: default-src \'self\'; object-src \'none\'; frame-ancestors \'none\'\nStrict-Transport-Security: max-age=31536000; includeSubDomains\nX-Content-Type-Options: nosniff\nReferrer-Policy: strict-origin-when-cross-origin\nSet-Cookie: demo=training-only; Secure; HttpOnly; SameSite=Lax',
 jwt:'eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiJkZW1vLXVzZXIiLCJuYW1lIjoiSEVYTEFCIiwiaWF0IjoxNzk1NDcyMDAwLCJleHAiOjE4OTM0NTYwMDB9.',
 json:'{"project":"HEXLAB","tools":["headers","jwt","json","url","regex"],"localOnly":true}',url:'https://example.com/search?q=보안 실습&mode=demo',regex:'INFO scan complete\nWARN header missing\nWARN token expired'
};
