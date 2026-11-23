import test from 'node:test';
import assert from 'node:assert/strict';
import {CONCEPTS,OWASP_2025,filterConcepts,checkLesson} from '../src/learning-data.js';
import {diffLines,comparisonFiles,simulateMutation,snapshotFiles} from '../src/code-diff.js';
import {createVirtualFiles,infectFiles,scanVirtualFiles,restoreVirtualFiles} from '../src/core.js';
test('diff reconstructs both texts with correct counts, blank lines, deletion, addition and replacement',()=>{
 for(const [before,after]of [['',''],['','a'],['a',''],['a\nb\na','a\nc\na'],['same\n','same\n'],['a\n\nb','\na\nb\n'],['<script>inert</script>','<h1>changed</h1>']]){
  const diff=diffLines(before,after);assert.equal(diff.rows.filter(row=>row.type!=='add').map(row=>row.text).join('\n'),before);assert.equal(diff.rows.filter(row=>row.type!=='remove').map(row=>row.text).join('\n'),after);
  assert.equal(diff.added,diff.rows.filter(row=>row.type==='add').length);assert.equal(diff.removed,diff.rows.filter(row=>row.type==='remove').length);
 }
 assert.throws(()=>diffLines('x\n'.repeat(501),'x'));assert.deepEqual(diffLines('a\nb','a\nc').rows.map(row=>row.type),['same','remove','add']);
});
test('virtual mutation changes code; quarantine preserves changes and backup recovery restores originals',()=>{
 for(const preset of ['banner','config']){const original=comparisonFiles(preset),mutated=simulateMutation(original,preset);assert(mutated.every(file=>file.original!==file.content));assert(original.every(file=>file.original===file.content));const scan=scanVirtualFiles(mutated,[{name:'change',type:'behavior',match:'file_write',action:'quarantine'}]);assert.equal(scan.quarantined,2);assert(scan.files.every(file=>file.content!==file.original));assert(restoreVirtualFiles(scan.files).every(file=>file.content===file.original));}
 const live=infectFiles(createVirtualFiles(),{name:'test',marker:'TEST_MARKER',effect:'lock',spread:2}).files,copy=snapshotFiles(live);copy[0].events.push('copied');assert(!live[0].events.includes('copied'));assert.equal(diffLines(copy[0].original,copy[0].content).added,1);
});
test('concepts cover official 2025 categories, valid links and connected practices',()=>{
 assert.equal(new Set(CONCEPTS.map(item=>item.id)).size,CONCEPTS.length);assert.equal(new Set(CONCEPTS.map(item=>item.owasp)).size,10);
 for(const item of CONCEPTS){assert(OWASP_2025.some(type=>type.id===item.owasp));assert(item.related.every(id=>CONCEPTS.some(other=>other.id===id)));assert(item.source.startsWith('https://cheatsheetseries.owasp.org/'));assert(['web','scan','compare','mail','game'].includes(item.route));assert.equal(checkLesson(item.id,item.vulnerable).passed,false,item.id+' should need work');assert.equal(checkLesson(item.id,item.fixed).passed,true,item.id+' defensive pattern');}
});
test('library filtering intersects query, topic, category and saved selection',()=>{
 assert.equal(filterConcepts({query:'xss',owasp:'A05'}).length,1);assert.equal(filterConcepts({query:'없는검색어'}).length,0);assert.equal(filterConcepts({savedOnly:true,saved:['auth']})[0].id,'auth');assert.equal(filterConcepts({category:'인증·권한',owasp:'A05'}).length,0);assert.equal(filterConcepts({query:'SQL 바인딩'}).length,1);
 assert.equal(checkLesson('xss','// output.textContent = message;\noutput.innerHTML = message;').passed,false);assert.throws(()=>checkLesson('unknown',''));assert.throws(()=>checkLesson('xss','x'.repeat(12001)));
});
