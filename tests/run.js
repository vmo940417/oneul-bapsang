// node tests/run.js          통과·실패 검사 전체
// node tests/run.js report   추천 결과 점검표(사람이 읽고 판단)
const {spawn}=require('child_process'),path=require('path');
const one=n=>new Promise(r=>{let o='';const p=spawn(process.execPath,[path.join(__dirname,n+'.js')]);const t=setTimeout(()=>{o+='\nFAIL '+n+' 시간 초과';p.kill()},240000);p.stdout.on('data',d=>o+=d);p.stderr.on('data',d=>o+=d);p.on('close',c=>{clearTimeout(t);if(c)o+='\nFAIL '+n+' 종료 코드 '+c;r([n,o])})});
(async()=>{
 if(process.argv[2]==='report'){for(const n of ['report-top','report-pairs','report-random','report-names']){const [,o]=await one(n);console.log('\n===== '+n+'\n'+o)}return}
 const R=[];for(const g of [['app','dark-font-voice','category','result'],['drugs','history','meal','rail'],['share','food-rules','settings','health-search'],['choose','swipe','back','cond-recs','home-order'],['menu-audit','interactions','quality','sources'],['install']])R.push(...await Promise.all(g.map(one)));   // install은 3초짜리 시작 화면을 재므로 혼자 돌린다
 let ok=0,bad=0;for(const [n,o] of R){const L=o.split('\n'),f=L.filter(x=>/^FAIL|Error/.test(x)),k=L.filter(x=>/^ok/.test(x)).length;ok+=k;bad+=f.length;if(!k&&!f.length){f.push('FAIL 결과 없음');bad++}console.log((f.length?'✗ ':'✓ ')+n+' '+k);f.forEach(x=>console.log('   '+x.slice(0,300)))}
 console.log(`\n통과 ${ok}, 실패 ${bad}`);process.exit(bad?1:0)})();
