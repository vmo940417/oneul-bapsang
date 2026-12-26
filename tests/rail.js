require('./env');
const {run}=require('./lib');run('raw',async({p,ok,w,T})=>{const r=await p.$$eval('#recs .mc',x=>x.map(y=>y.dataset.open));console.log(r.join(','));ok('no raw in top',!r.some(x=>!/유부|장어/.test(x)&&/육회|회덮밥|초밥|물회|홍어무침|연어롤/.test(x)))},{view:'user',p:{cond:{ckd_d:true},meds:{},al:['갑각류'],etc:{},conf:{al:'set',meds:'none',cond:'set'}}})

run('badge',async({p,ok,w,S})=>{await p.reload();await w(500);   // 하루 한 번 뜨는 소비기한 알림은 다시 열면 안 나온다
 await p.click('[data-more]');await w(400);
 const r=await p.evaluate(()=>{const e=document.querySelector('.rec .bdg'),a=e.getBoundingClientRect(),c=e.closest('.rec').getBoundingClientRect(),t=document.querySelector('#t-fridge .bdg');return {pos:getComputedStyle(e).position,top:a.top-c.top,over:e.scrollHeight-e.clientHeight,text:e.textContent,tab:t&&[t.textContent,getComputedStyle(t).position,t.offsetHeight]}});
 console.log(JSON.stringify(r));ok('추천 표시가 잘리지 않음',r.pos==='static'&&r.top>=8&&r.over<=1&&/2번째/.test(r.text));ok('냉장고 탭 숫자는 그대로',!!r.tab&&r.tab[0]==='1'&&r.tab[1]==='absolute'&&r.tab[2]===18);
 await p.$eval('.rec',e=>e.scrollIntoView({block:'center'}));await w(400);await S('badge')},{view:'food',fridge:[{id:'a',n:'두부',z:'r',t:'ing',d:new Date(Date.now()+864e5).toISOString().slice(0,10)}]});
