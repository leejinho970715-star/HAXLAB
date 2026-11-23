export const OWASP_2025 = [
 ['A01','Broken Access Control','Broken_Access_Control'],['A02','Security Misconfiguration','Security_Misconfiguration'],
 ['A03','Software Supply Chain Failures','Software_Supply_Chain_Failures'],['A04','Cryptographic Failures','Cryptographic_Failures'],
 ['A05','Injection','Injection'],['A06','Insecure Design','Insecure_Design'],['A07','Authentication Failures','Authentication_Failures'],
 ['A08','Software or Data Integrity Failures','Software_or_Data_Integrity_Failures'],['A09','Security Logging and Alerting Failures','Security_Logging_and_Alerting_Failures'],
 ['A10','Mishandling of Exceptional Conditions','Mishandling_of_Exceptional_Conditions']
].map(([id,name,slug])=>({id,name,url:`https://top10.owasp.org/2025/${id}_2025-${slug}/`}));
const sheet=name=>`https://cheatsheetseries.owasp.org/cheatsheets/${name}_Cheat_Sheet.html`;
export const CONCEPTS = [
 {id:'xss',term:'XSS',title:'입력이 코드가 되는 순간',category:'입력·출력',level:'입문',owasp:'A05',tags:['DOM','출력 인코딩','textContent'],
 definition:'신뢰하지 않는 입력이 HTML이나 스크립트로 해석되어 브라우저의 동작을 바꾸는 취약점입니다.',
 principle:'댓글이나 검색어를 HTML 출력 함수에 그대로 전달하면 데이터와 마크업의 경계가 무너집니다.',
 defense:'일반 텍스트는 textContent로 출력하세요. HTML이 필요한 경우 검증된 정화 도구와 출력 맥락에 맞는 인코딩이 필요합니다. CSP는 추가 방어입니다.',
 vulnerable:'// 브라우저 코드 · 학습용\nconst message = userInput;\noutput.innerHTML = message;',
 fixed:'// 일반 텍스트를 HTML로 해석하지 않기\nconst message = userInput;\noutput.textContent = message;',
 task:'출력 부분을 수정해 입력을 HTML 대신 텍스트로 표시하세요.',checks:[['textContent로 출력','output.textContent=message;'],['HTML 출력 제거','!innerHTML']],
 fixture:'입력 <b>HELLO</b> → 텍스트 그대로 표시하는 패턴',related:['headers','integrity'],route:'web',source:sheet('Cross_Site_Scripting_Prevention')},
 {id:'sqli',term:'SQL Injection',title:'질의와 데이터를 분리하세요',category:'입력·출력',level:'기초',owasp:'A05',tags:['SQL','매개변수 바인딩','서버'],
 definition:'입력이 SQL 문법의 일부가 되어 질의 의미를 바꾸는 취약점입니다.',principle:'문자열로 SQL을 조합하면 입력을 데이터로 다룰 경계가 사라집니다.',
 defense:'드라이버의 매개변수 바인딩을 사용하세요. 테이블명·정렬 방향은 허용 목록으로 선택하고, DB 계정에는 최소 권한을 부여하세요.',
 vulnerable:'// 서버 · PostgreSQL 형태의 예제\nconst sql = "SELECT name FROM demo_users WHERE id = " + inputId;\nconst rows = await db.query(sql);',
 fixed:'// 질의 구조와 값을 분리합니다\nconst sql = "SELECT name FROM demo_users WHERE id = $1";\nconst rows = await db.query(sql, [inputId]);',
 task:'$1 자리표시자와 별도 매개변수 배열을 사용하세요.',checks:[['자리표시자 $1 사용','WHEREid=$1'],['입력을 별도 바인딩','db.query(sql,[inputId])'],['문자열 연결 제거','!+inputId']],
 fixture:'demo_users의 ID 입력이 SQL 구조가 아닌 값으로 바인딩됨',related:['access','errors'],route:'web',source:sheet('SQL_Injection_Prevention')},
 {id:'access',term:'IDOR / Authorization',title:'로그인과 접근 권한은 다릅니다',category:'인증·권한',level:'기초',owasp:'A01',tags:['소유권','서버 검사','인가'],
 definition:'요청의 식별자만 바꿔 다른 사람의 자원에 접근할 수 있는 권한 검사 누락입니다.',principle:'로그인 여부만 확인하고 요청한 문서의 소유자를 확인하지 않으면 다른 사용자의 문서도 노출됩니다.',
 defense:'신뢰할 수 있는 서버에서 요청마다 인증과 자원 소유권을 검사하세요. 기본값은 거부이며, UI에서 버튼을 숨기는 것으로 대체할 수 없습니다.',
 vulnerable:'// 서버 의사 코드 · 가상 문서\nconst doc = await documents.find(id);\nreturn doc;',
 fixed:'// 서버 의사 코드 · 소유권 검사\nconst doc = await documents.find(id);\nif (!session || doc.ownerId !== session.userId) {\n  throw new Forbidden();\n}\nreturn doc;',
 task:'문서를 반환하기 전에 세션과 소유권 불일치를 거부하세요.',checks:[['세션·소유권 조건 검사','if(!session||doc.ownerId!==session.userId)'],['접근 거부 처리','thrownewForbidden();']],
 fixture:'문서 소유자 user-b / 현재 사용자 user-a → 접근 거부 패턴',related:['auth','logging'],route:'web',source:sheet('Insecure_Direct_Object_Reference_Prevention')},
 {id:'headers',term:'CSP / Security Headers',title:'브라우저에도 방어 규칙을 전달하세요',category:'설정·무결성',level:'기초',owasp:'A02',tags:['CSP','보안 헤더','HTTP'],
 definition:'CSP는 브라우저가 로드할 리소스와 프레임 포함 등을 제한하는 응답 정책입니다.',principle:'과도하게 허용된 리소스 출처나 누락된 프레임 제한은 다른 취약점의 영향을 키울 수 있습니다.',
 defense:'애플리케이션의 실제 리소스를 파악한 뒤 정책을 설계하고 시험하세요. 아래 정책은 단순 예제로, 인라인 스크립트·외부 리소스가 있는 서비스에는 조정이 필요합니다.',
 vulnerable:'// 서버 응답 헤더 예제\nres.setHeader("Content-Security-Policy", "default-src *");',
 fixed:'// 서비스별 테스트가 필요한 최소 정책 예제\nres.setHeader("Content-Security-Policy", "default-src \'self\'; object-src \'none\'; frame-ancestors \'none\'");\nres.setHeader("X-Content-Type-Options", "nosniff");',
 task:'리소스를 self로 제한하고 object·frame 정책과 nosniff를 추가하세요.',checks:[['기본 출처 제한',"default-src'self'"],['object 로드 차단',"object-src'none'"],['프레임 포함 제한',"frame-ancestors'none'"],['MIME 추측 차단','nosniff']],
 fixture:'동일 출처 리소스 / object 차단 / 외부 프레임 제한 패턴',related:['xss','errors'],route:'scan',source:sheet('Content_Security_Policy')},
 {id:'supply',term:'Software Supply Chain',title:'내가 쓰지 않은 코드도 내 책임입니다',category:'설정·무결성',level:'기초',owasp:'A03',tags:['의존성','잠금 파일','빌드'],
 definition:'의존성·빌드 환경·배포 경로의 신뢰가 무너져 소프트웨어에 위험이 들어오는 문제입니다.',principle:'검증하지 않은 패키지나 바뀌는 버전, 손상된 빌드 경로가 애플리케이션 전체로 영향을 전달할 수 있습니다.',
 defense:'잠금 파일과 재현 가능한 설치, 의존성 검토, 출처 확인 및 CI 최소 권한을 함께 적용하세요. audit 결과만으로 공급망 전체가 검증되지는 않습니다.',
 vulnerable:'# CI 명령 예제 · 실행되지 않습니다\nnpm install\n# 검토 없이 곧바로 빌드\nnpm run build',
 fixed:'# 잠금 파일을 저장소에서 검토·관리합니다\nnpm ci --ignore-scripts\nnpm audit --audit-level=high\nnpm run build',
 task:'잠금 파일 기반 설치와 검토 단계를 추가하세요. 스크립트가 필요한 의존성은 별도 검토해야 합니다.',checks:[['잠금 파일 기반 설치','npmci--ignore-scripts'],['취약 의존성 확인','npmaudit--audit-level=high']],
 fixture:'잠금 파일 일치 설치와 알려진 취약 의존성 검토 단계',related:['integrity','logging'],route:'compare',source:sheet('Software_Supply_Chain_Security')},
 {id:'crypto',term:'Password Hashing',title:'암호화보다 먼저 저장 방식을 보세요',category:'인증·권한',level:'기초',owasp:'A04',tags:['Argon2id','해시','비밀번호'],
 definition:'비밀번호는 원문이나 복호화 가능한 형태로 저장하기보다 전용 비밀번호 해시로 검증하는 것이 기본입니다.',principle:'원문 비밀번호나 빠른 일반 해시만 저장하면 데이터 유출 시 공격자가 값을 알아내기 쉬워집니다.',
 defense:'검증된 라이브러리의 Argon2id 등 비밀번호 해시를 사용하고 salt·비용 설정은 라이브러리와 배포 환경 기준으로 관리하세요. 이 예제는 라이브러리 API 형태를 축약했습니다.',
 vulnerable:'// 서버 의사 코드\nconst record = { hash: password };\nawait users.save(record);',
 fixed:'// 라이브러리가 salt를 생성하는 서버 예제\nconst hash = await argon2.hash(password, { type: argon2.argon2id });\nconst record = { hash };\nawait users.save(record);',
 task:'원문 저장 대신 Argon2id 해시 결과를 저장하세요.',checks:[['전용 비밀번호 해시 사용','awaitargon2.hash(password,{type:argon2.argon2id})'],['원문을 직접 저장하지 않기','!hash:password']],
 fixture:'가상 계정의 원문 비밀번호 대신 전용 해시 저장 패턴',related:['auth','access'],route:'web',source:sheet('Password_Storage')},
 {id:'design',term:'Business Logic / Rate Limit',title:'정상 요청도 무제한이면 위험합니다',category:'설계·운영',level:'심화',owasp:'A06',tags:['업무 규칙','한도','원자성'],
 definition:'개별 입력은 정상이어도 업무 흐름의 한도·순서·중복 제어가 빠져 있으면 설계가 악용될 수 있습니다.',principle:'사용 횟수 확인과 쿠폰 처리를 분리하거나 서버 한도를 두지 않으면 반복·동시 요청이 기대한 제한을 넘을 수 있습니다.',
 defense:'업무 한도를 서버에서 강제하고, 사용 여부 확인과 변경을 원자적으로 처리하세요. 속도 제한은 보조 수단이며 정확한 상태 검사를 대체하지 않습니다.',
 vulnerable:'// 서버 의사 코드 · 가상 쿠폰\nawait grantCoupon(user.id);',
 fixed:'// claimOnce는 DB 트랜잭션·고유 제약으로 구현할 계약입니다\nawait rateLimit.require(user.id);\nawait coupons.claimOnce(user.id, campaign.id);',
 task:'서버 속도 제한과 원자적 1회 사용 계약을 함께 표현하세요.',checks:[['서버 한도 확인','awaitrateLimit.require(user.id)'],['원자적 1회 사용 계약','awaitcoupons.claimOnce(user.id,campaign.id)']],
 fixture:'같은 캠페인의 중복 요청 → 1회 처리 계약 패턴',related:['access','logging'],route:'game',source:sheet('Business_Logic_Security')},
 {id:'auth',term:'Session / Authentication',title:'로그인한 뒤에도 세션은 지켜야 합니다',category:'인증·권한',level:'입문',owasp:'A07',tags:['쿠키','세션','HttpOnly'],
 definition:'인증은 사용자를 확인하는 과정이고 세션은 이후 요청을 그 사용자와 연결합니다.',principle:'세션 식별자가 스크립트나 평문 전송에 노출되면 계정 보호가 약해질 수 있습니다.',
 defense:'세션 식별자를 안전하게 생성·교체하고 만료·로그아웃을 서버에서 처리하세요. HTTPS와 Secure·HttpOnly·적절한 SameSite 속성은 세션 보호의 일부입니다.',
 vulnerable:'// 서버 쿠키 예제\nres.cookie("session", sessionId);',
 fixed:'// HTTPS 전용 · 서버 만료/교체는 별도 구현\nres.cookie("session", sessionId, {\n  httpOnly: true, secure: true, sameSite: "lax"\n});',
 task:'쿠키에 HttpOnly·Secure·SameSite를 추가하세요.',checks:[['JS 쿠키 접근 제한','httpOnly:true'],['HTTPS 전용 전송','secure:true'],['교차 사이트 정책','sameSite:"lax"']],
 fixture:'세션 쿠키의 HttpOnly·Secure·SameSite 설정 패턴',related:['access','crypto'],route:'scan',source:sheet('Session_Management')},
 {id:'integrity',term:'Integrity / Tampering',title:'파일이 같아 보인다고 믿지 마세요',category:'설정·무결성',level:'기초',owasp:'A08',tags:['변조','서명','신뢰 경계'],
 definition:'코드나 데이터가 승인된 원본에서 바뀌었는지, 신뢰할 수 있는 경로로 전달됐는지 확인하는 속성입니다.',principle:'파일을 받은 뒤 출처나 서명을 검증하지 않고 적용하면 변조된 내용이 신뢰 영역으로 들어올 수 있습니다.',
 defense:'신뢰할 수 있는 키와 검증된 서명 구현으로 무결성과 출처를 확인한 뒤 적용하세요. 파일과 함께 받은 임의 해시 하나만 비교하면 진위를 보장하지 못합니다.',
 vulnerable:'// 서버 의사 코드 · 가상 업데이트\nawait applyUpdate(bundle);',
 fixed:'// verifySignature는 검증된 라이브러리로 구현할 계약입니다\nconst valid = await verifySignature(bundle, trustedPublicKey);\nif (!valid) throw new Error("Integrity check failed");\nawait applyUpdate(bundle);',
 task:'신뢰한 키로 검증한 뒤 실패 시 적용을 중단하세요.',checks:[['신뢰 키로 서명 검증','awaitverifySignature(bundle,trustedPublicKey)'],['실패 시 중단','if(!valid)thrownewError(']],
 fixture:'변조된 가상 업데이트 → 검증 실패 시 적용 중단 패턴',related:['supply','xss'],route:'compare',source:sheet('Software_Supply_Chain_Security')},
 {id:'logging',term:'Security Logging & Alerting',title:'막는 것만큼 발견하는 것도 중요합니다',category:'설계·운영',level:'기초',owasp:'A09',tags:['탐지','경보','민감정보'],
 definition:'보안 이벤트를 기록하고 이상 징후에 대응할 수 있도록 경보와 연결하는 운영 능력입니다.',principle:'반복된 실패를 남기지 않으면 사건을 알아채기 어렵고, 비밀번호·토큰까지 남기면 로그 자체가 유출 경로가 됩니다.',
 defense:'구조화된 이벤트와 최소한의 식별 정보를 기록하고 반복 실패 경보를 연결하세요. 비밀번호·세션 토큰은 로그에서 제외하고 접근과 보존 기간을 관리하세요.',
 vulnerable:'// 서버 의사 코드\nconsole.log("Login failed", password);',
 fixed:'// 비밀번호·토큰 없이 보안 이벤트 기록\naudit.warn({ event: "auth_failure", userId });\nalerts.observe("auth_failure", userId);',
 task:'원문 비밀번호를 빼고 구조화된 실패 이벤트와 경보를 연결하세요.',checks:[['실패 이벤트 기록','audit.warn({event:"auth_failure",userId})'],['경보 집계 연결','alerts.observe("auth_failure",userId)'],['비밀번호 로그 제거','!password']],
 fixture:'가상 로그인 실패 이벤트 → 기록 + 경보 집계 패턴',related:['auth','errors'],route:'mail',source:sheet('Logging')},
 {id:'errors',term:'Fail Closed / Error Handling',title:'오류가 났을 때도 문은 닫혀 있어야 합니다',category:'설계·운영',level:'심화',owasp:'A10',tags:['예외','실패 시 거부','가용성'],
 definition:'예외·자원 고갈·오류 상황을 예상하고 안전한 상태와 응답을 유지하는 설계입니다.',principle:'권한 검사 중 오류가 났는데 기본적으로 허용하면 장애가 권한 우회로 이어질 수 있습니다.',
 defense:'오류가 났을 때 기본적으로 거부하고 내부에 식별 가능한 이벤트를 기록하세요. 외부 응답에는 상세 스택이나 비밀 값을 노출하지 마세요.',
 vulnerable:'// 서버 의사 코드 · 권한 서비스 오류\ntry {\n  return await authorize(request);\n} catch (error) {\n  return true;\n}',
 fixed:'// 실패 시 거부 + 내부 이벤트 기록\ntry {\n  return await authorize(request);\n} catch (error) {\n  audit.error({ event: "authorization_error" });\n  return false;\n}',
 task:'예외 경로에서 허용하지 않고 보안 이벤트를 남기세요.',checks:[['실패 시 거부','returnfalse;'],['오류 이벤트 기록','audit.error({event:"authorization_error"})'],['허용 기본값 제거','!returntrue;']],
 fixture:'가상 권한 서비스 예외 → 허용 대신 거부 패턴',related:['access','logging'],route:'web',source:sheet('Error_Handling')}
];
export function conceptById(id){return CONCEPTS.find(item=>item.id===id);}
export function filterConcepts({query='',category='all',owasp='all',savedOnly=false,saved=[]}={}){
 const terms=String(query).toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
 return CONCEPTS.filter(item=>(category==='all'||item.category===category)&&(owasp==='all'||item.owasp===owasp)&&(!savedOnly||saved.includes(item.id))&&terms.every(term=>[item.term,item.title,item.definition,...item.tags,item.owasp].join(' ').toLocaleLowerCase().includes(term)));
}
// Teaching-pattern feedback only. Arbitrary code is never evaluated or executed.
export function checkLesson(id,code){
 const item=conceptById(id);if(!item)throw new Error('Unknown concept');
 if(typeof code!=='string'||code.length>12000)throw new Error('코드는 12,000자 이내로 입력하세요.');
 const normalized=code.replace(/\/\*[\s\S]*?\*\//g,'').replace(/^\s*(?:\/\/|#).*$/gm,'').replace(/\s+/g,'');
 const checks=item.checks.map(([label,pattern])=>({label,pass:pattern.startsWith('!')?!normalized.includes(pattern.slice(1)):normalized.includes(pattern)}));
 return {passed:checks.every(check=>check.pass),checks,fixture:item.fixture};
}
