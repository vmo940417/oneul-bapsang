require('./env');
const {run}=require('./lib');run('raw',async({p,ok,w,T})=>{const r=await p.$$eval('#recs .mc',x=>x.map(y=>y.dataset.open));console.log(r.join(','));ok('no raw in top',!r.some(x=>!/유부|장어/.test(x)&&/육회|회덮밥|초밥|물회|홍어무침|연어롤/.test(x)))},{view:'user',p:{cond:{ckd_d:true},meds:{},al:['갑각류'],etc:{},conf:{al:'set',meds:'none',cond:'set'}}})

