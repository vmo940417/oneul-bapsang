// 음식 먼저: 내 상태를 먼저 확인하고 → 음식을 고르고 → 판단한다. 고르기 전에는 추천하지 않는다.
// 알레르기·약을 확인하기 전에는 어느 화면에도 점수와 추천이 나오지 않는다(위험 표시는 나온다)
require('./env');
const {run}=require('./lib');const NO={cond:{},meds:{},al:[],etc:{},conf:{}},V={width:384,height:832},FR=['두부','달걀','김치','돼지고기'].map((n,i)=>({id:'x'+i,n,z:'r',t:'ing',d:''}));
const SC=/\d+\s*점/;
(async()=>{await Promise.all([
run('order',async({p,ok,w,T})=>{const y=s=>p.$eval(s,e=>{const r=e.getBoundingClientRect();return [r.top,r.bottom]});
 const m=await y('.mine'),q=await y('#qf'),r=await y('#torec');ok('내 상태 → 검색 → 추천 보러 가기',m[1]<=q[0]&&q[1]<=r[0]);ok('고르기 전 추천·점수 없음',!SC.test(await T())&&!(await p.$('[data-open]')));
 await p.click('.mine [data-fine]');await w();ok('괜찮아요 → 한 줄로 접힘',!!(await p.$('.mine.duo'))&&(await y('.mine')).reduce((a,b)=>b-a)<70);
 await p.click('#torec');await w();ok('추천은 내 건강 먼저에서',!!(await p.$('#pk .ring'))&&SC.test(await p.$eval('#pk',e=>e.innerText)))},{},V),
run('one',async({p,ok})=>{ok('하나만 빠져도 묻는다',/먼저 알레르기를 알려/.test(await p.$eval('.gate',e=>e.innerText)))},{ob:'',p:{...NO,conf:{meds:'none'}}},V),
...['food','user','fridge'].map(v=>run('unsure-'+v,async({p,ok,w,T})=>{if(await p.isVisible('#obskip')){await p.click('#obskip');await w()}const t=await T();ok('확인 안내',/먼저 알레르기·복용 약을/.test(t));ok('점수 없음',!SC.test(t));ok('추천 없음',!(await p.$('#pk,.mc,.near')))},{view:v,p:NO,fridge:FR,exp:{on:false,days:2}},V)),
run('unsure-result',async({p,ok,w,T})=>{if(await p.isVisible('#obskip')){await p.click('#obskip');await w()}
 for(const n of ['라면','두부 샐러드','커피']){await p.fill('#q',n);await p.press('#q','Enter');await w();const t=await T();ok(n+' 점수 없음',!SC.test(t)&&/확인 전/.test(await p.$eval('#pk',e=>e.innerText)));ok(n+' 좋다는 말 없음',!(await p.$$eval('#pk .ok b',L=>L.some(x=>x.textContent==='✓'))));ok(n+' 다른 추천·공유 없음',!(await p.$('[data-other],[data-share],[data-full],[data-fb]'))&&!(await p.$('#view .row')))}
 await p.click('#pk [data-obopen]');await w();ok('바로 입력',!(await p.$eval('#ob',e=>e.hidden)));await p.click('[data-ob=none]');await p.click('[data-ob=none]');await p.click('#obskip');await w();ok('확인하면 점수가 나온다',SC.test(await p.$eval('#pk',e=>e.innerText)))},{p:NO},V),
run('unsure-hard',async({p,ok,w})=>{if(await p.isVisible('#obskip')){await p.click('#obskip');await w()}await p.fill('#q','새우튀김');await p.press('#q','Enter');await w();ok('위험은 그대로 알린다',/위험/.test(await p.$eval('#pk',e=>e.innerText)))},{p:{...NO,al:['갑각류'],conf:{al:'set'}}},V),
])})();
