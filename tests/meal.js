require('./env');
const {run}=require('./lib');const day=(()=>{const d=new Date(Date.now()-4*36e5);return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`})();const h=new Date().getHours(),slot=h>=21||h<5?'night':h<11?'am':h<16?'noon':'eve',other=slot==='am'?'night':'am';
const S=(mt,x)=>Object.assign({day,body:['hang'],mt},x);(async()=>{await Promise.all([
run('ask',async({p,ok,w,T,S})=>{ok('asked',/고른 숙취, 아직 그대로인가요/.test(await T()));await S('w1');await p.click('[data-still]');await w();ok('gone, kept',!/아직 그대로/.test(await T())&&/숙취/.test(await p.$eval('.mine.duo',e=>e.innerText)));await p.reload();await w(400);ok('not again',!/아직 그대로/.test(await T()))},S(other)),
run('better',async({p,ok,w,T,S})=>{await p.fill('#q','라면');await p.press('#q','Enter');await w();ok('asked on result',/아직 그대로/.test(await T()));await S('w2');const a=await p.$eval('#pk',e=>+e.dataset.sc);await p.click('[data-better]');await w();ok('rescored',await p.$eval('#pk',e=>+e.dataset.sc)>a);ok('fine',/괜찮아요/.test(await T())&&!/아직 그대로/.test(await T()))},S(other)),
run('same',async({p,ok,T})=>{ok('same meal no ask',!/아직 그대로/.test(await T()))},S(slot)),
run('foods',async({p,ok,w,T})=>{for(const n of ['스테이크','해장국','닭강정','단호박 수프','삼계죽','연어덮밥']){await p.fill('#q',n);await p.press('#q','Enter');await w(120);console.log(n,'→',(await p.$eval('.pk',e=>e.innerText)).replace(/\n+/g,' ').slice(0,150))}},{})])})()
