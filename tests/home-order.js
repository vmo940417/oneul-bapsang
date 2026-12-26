// 음식 먼저: 몸 상태를 먼저 넣고 추천을 보도록 검색 → 내 상태 → 추천 순서인지
const {run}=require('./lib');
run('home-order',async({p,ok})=>{const y=s=>p.$eval(s,e=>{const r=e.getBoundingClientRect();return [r.top,r.bottom]});
 const a=await y('#catb'),m=await y('.mine'),r=await y('.rec');
 ok('검색 → 내 상태 → 추천',a[1]<=m[0]&&m[1]<=r[0]);
},{},{width:384,height:832});
