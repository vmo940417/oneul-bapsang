// 음식 먼저: 추천이 검색 바로 아래, 내 상태 카드보다 위에 있고 첫 화면에 다 보이는지
const {run}=require('./lib');
run('home-order',async({p,ok})=>{const y=s=>p.$eval(s,e=>{const r=e.getBoundingClientRect();return [r.top,r.bottom]});
 const a=await y('#catb'),r=await y('.rec'),m=await y('.mine'),t=await y('nav.tb').catch(()=>[765]);
 ok('검색 → 추천 → 내 상태',a[1]<=r[0]&&r[1]<=m[0]);ok('첫 화면에 추천이 다 보임',r[1]<=t[0]);
},{},{width:384,height:832});
