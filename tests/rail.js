require('./env');
const {run}=require('./lib');run('raw',async({p,ok,w,T})=>{const r=await p.$$eval('#recs .mc',x=>x.map(y=>y.dataset.open));console.log(r.join(','));ok('no raw in top',!r.some(x=>!/유부|장어/.test(x)&&/육회|회덮밥|초밥|물회|홍어무침|연어롤/.test(x)))},{view:'user',p:{cond:{ckd_d:true},meds:{},al:['갑각류'],etc:{},conf:{al:'set',meds:'none',cond:'set'}}})

run('badge',async({p,ok,w})=>{await p.reload();await w(500);   // 하루 한 번 뜨는 소비기한 알림은 다시 열면 안 나온다
 const t=await p.evaluate(()=>{const t=document.querySelector('#t-fridge .bdg');return t&&[t.textContent,getComputedStyle(t).position,t.offsetHeight]});
 ok('냉장고 탭 숫자',!!t&&t[0]==='1'&&t[1]==='absolute'&&t[2]===18)},{view:'food',fridge:[{id:'a',n:'두부',z:'r',t:'ing',d:new Date(Date.now()+864e5).toISOString().slice(0,10)}]});
