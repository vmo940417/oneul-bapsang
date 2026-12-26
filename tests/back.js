/* 휴대폰 '뒤로'를 이어서 네 번 누르면 종료, 세 번째에 안내 팝업 */
require('./env');
const {run}=require('./lib');
const tip=p=>p.evaluate(()=>{const t=document.querySelector('#toast');return !t.hidden&&t.textContent.includes('한 번 더 누르면 앱이 종료돼요')});
const tab=p=>p.$eval('[data-tab][aria-selected=true]',e=>e.dataset.tab);
const back=async p=>{await p.goBack().catch(()=>{});await p.waitForTimeout(400);return p.url()==='about:blank'?'종료':tab(p)};
const go=async(p,L)=>{for(const t of L){await p.click('#t-'+t);await p.waitForTimeout(200)}};
(async()=>{await Promise.all([
run('back',async({p,ok,T})=>{await p.goto('about:blank');await p.goto('file://'+ROOT+'/index.html');await p.waitForTimeout(500);await p.evaluate(()=>history.length);
 await go(p,['user','fridge','food','user','fridge','user']);const a=[await back(p),await back(p)];ok('두 번째까지 팝업 없음',!(await tip(p)));a.push(await back(p));ok('세 번째에 팝업',await tip(p));await p.screenshot({path:'back-tip.png'});
 ok('직전 화면으로 '+a,a.join()==='fridge,user,food');ok('화면 그대로',(await T()).length>50);ok('네 번째에 종료',await back(p)==='종료')}),
run('back-few',async({p,ok})=>{await p.goto('about:blank');await p.goto('file://'+ROOT+'/index.html');await p.waitForTimeout(500);await go(p,['user','fridge','user']);await back(p);await back(p);ok('팝업 없음',!(await tip(p)));await back(p);ok('첫 화면에 닿아도 팝업',await tip(p));ok('종료',await back(p)==='종료')}),
run('back-reset',async({p,ok})=>{await p.goto('about:blank');await p.goto('file://'+ROOT+'/index.html');await p.waitForTimeout(500);await go(p,['user','fridge','food','user','fridge','user','food']);await back(p);await back(p);await p.evaluate(()=>document.body.click());await back(p);ok('누르면 다시 셈',!(await tip(p)));await back(p);await back(p);ok('다시 세 번째에 팝업',await tip(p));
 await go(p,['food']);ok('팝업 뒤 다른 화면',await tab(p)==='food');await back(p);ok('한 칸 되돌아감',p.url()!=='about:blank');ok('종료',await back(p)==='종료')}),
run('back-reload',async({p,ok})=>{await p.goto('about:blank');await p.goto('file://'+ROOT+'/index.html');await p.waitForTimeout(500);await go(p,['user','fridge','food','user']);await p.reload();await p.waitForTimeout(500);await go(p,['fridge','food']);await back(p);await back(p);await back(p);ok('새로 고친 뒤에도 팝업',await tip(p));ok('종료',await back(p)==='종료')})])})()
