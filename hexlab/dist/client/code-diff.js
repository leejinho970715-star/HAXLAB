export function diffLines(before,after){
 if(typeof before!=='string'||typeof after!=='string')throw new Error('Text required');
 const a=before===''?[]:before.split('\n'),b=after===''?[]:after.split('\n');
 if(a.length>500||b.length>500||before.length>30000||after.length>30000)throw new Error('비교는 파일당 500줄·30,000자까지 지원합니다.');
 const grid=Array.from({length:a.length+1},()=>new Uint16Array(b.length+1));
 for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)grid[i][j]=a[i]===b[j]?grid[i+1][j+1]+1:Math.max(grid[i+1][j],grid[i][j+1]);
 const rows=[];let i=0,j=0;
 while(i<a.length||j<b.length){if(i<a.length&&j<b.length&&a[i]===b[j]){rows.push({type:'same',text:a[i],old:++i,new:++j});}else if(i<a.length&&(j===b.length||grid[i+1][j]>=grid[i][j+1])){rows.push({type:'remove',text:a[i],old:++i,new:null});}else{rows.push({type:'add',text:b[j],old:null,new:++j});}}
 return {rows,added:rows.filter(row=>row.type==='add').length,removed:rows.filter(row=>row.type==='remove').length};
}
export const COMPARE_PRESETS={
 banner:{name:'웹 문서 변조',explain:'표제와 본문이 바뀌고 학습용 침투 표시가 추가됩니다. 렌더링·스크립트 실행 없이 텍스트로만 비교합니다.',files:[{name:'index.html',content:'<!doctype html>\n<html lang="ko">\n<head><title>HEXLAB Studio</title></head>\n<body>\n  <h1>Welcome to HEXLAB</h1>\n  <p>All systems operational.</p>\n</body>\n</html>'},{name:'theme.css',content:':root { --accent: #38f899; }\nbody { background: #050a08; color: #b4e2cc; }'}]},
 config:{name:'설정 파일 변조',explain:'진단·검사 설정이 바뀐 상황을 JSON 예제로 비교합니다. 실제 서비스 설정을 변경하지 않습니다.',files:[{name:'app.config.json',content:'{\n  "mode": "production",\n  "integrityCheck": true,\n  "auditEnabled": true,\n  "theme": "green"\n}'},{name:'status.js',content:'// 상태 표시 예제\nconst status = "healthy";\nexport { status };'}]}
};
export function comparisonFiles(preset='banner'){
 const sample=COMPARE_PRESETS[preset];if(!sample)throw new Error('Unknown comparison');
 return sample.files.map(file=>({...file,original:file.content,infected:false,locked:false,quarantined:false,detected:false,events:[]}));
}
export function simulateMutation(files,preset='banner'){
 if(!COMPARE_PRESETS[preset])throw new Error('Unknown comparison');
 return files.map(file=>{
 let content=file.original;
 if(preset==='banner')content=file.name.endsWith('.html')?content.replace('Welcome to HEXLAB','[SIM] Content changed').replace('All systems operational.','Training intrusion detected.').replace('</body>','  <!-- HEXLAB_DEMO_MUTATION: inert training marker -->\n</body>'):content.replace('#38f899','#ff605f');
 else content=file.name.endsWith('.json')?content.replace('"integrityCheck": true','"integrityCheck": false').replace('"auditEnabled": true','"auditEnabled": false').replace('"theme": "green"','"theme": "red"'):content.replace('"healthy"','"HEXLAB_DEMO_MUTATION"');
 return {...file,content,infected:true,locked:false,quarantined:false,detected:false,events:['file_write']};
 });
}
export function snapshotFiles(files){return files.map(file=>({...file,events:[...file.events]}));}
