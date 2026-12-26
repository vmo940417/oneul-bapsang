/* 좌우로 밀어서 탭 이동: 실제 손가락 입력(CDP)으로 확인 */
require('./env');
const {run}=require('./lib');const E={p:{cond:{gerd:true,htn:true},meds:{},al:[],etc:{},conf:{al:'none',meds:'none',cond:'set'}}};
const tab=p=>p.$eval('[data-tab][aria-selected=true]',e=>e.dataset.tab);
const mk=async p=>{const c=await p.context().newCDPSession(p);return async(x0,x1,y,{y1=y,ms=16,hold=0,shot}={})=>{const pt=(x,y)=>[{x,y}];await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:pt(x0,y)});
 for(let i=1;i<=10;i++){await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:pt(x0+(x1-x0)*i/10,y+(y1-y)*i/10)});await p.waitForTimeout(ms);if(shot&&i===6)await p.screenshot({path:shot})}
 if(hold)await p.waitForTimeout(hold);await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}};
(async()=>{await Promise.all([
run('swipe',async({p,ok,w,T})=>{const S=await mk(p);await S(330,60,60,{shot:'v1.png'});await w(150);await p.screenshot({path:'v2.png'});await w(400);ok('left → user',await tab(p)==='user'&&/지금 어떠세요/.test(await T()));ok('clean after',!(await p.$('.ghost'))&&await p.$eval('#view',e=>!e.style.transform));
 await S(330,60,60);await w(500);ok('left → fridge',await tab(p)==='fridge');await S(330,60,60);await w(500);ok('end stays',await tab(p)==='fridge'&&await p.$eval('#view',e=>!e.style.transform));
 await S(60,330,60);await w(500);ok('right → user',await tab(p)==='user');await S(60,330,60);await w(500);ok('right → food',await tab(p)==='food');await S(60,330,60);await w(500);ok('start stays',await tab(p)==='food');
 await S(200,140,60,{ms:40});await w(500);ok('short pull returns',await tab(p)==='food');await S(200,170,600,{y1:200});await w(500);ok('vertical scrolls only',await tab(p)==='food');
 await S(5,300,60);await w(500);ok('screen edge left alone',await tab(p)==='food');await p.goBack();await w(400);ok('back works as with tabs',await tab(p)==='user');ok('no overflow',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))},E),
run('rail',async({p,ok,w})=>{const S=await mk(p);await p.click('#t-user');await w();await p.$eval('#warns',e=>e.scrollIntoView({block:'center'}));await w();const y=await p.$eval('#warns',e=>{const r=e.getBoundingClientRect();return r.top+r.height/2});
 await S(330,60,y);await w(700);ok('row moves, tab stays',await tab(p)==='user'&&await p.$eval('#warns',e=>e.scrollLeft)>50);await p.$eval('#warns',e=>{e.style.scrollBehavior='auto';e.scrollLeft=9999});await w(300);await S(330,60,y);await w(600);ok('at its end the tab moves',await tab(p)==='fridge')},E),
run('anywhere',async({p,ok,w})=>{const S=await mk(p);await p.click('#t-fridge');await w();ok('blank area is outside the view',await p.evaluate(()=>!document.elementFromPoint(200,innerHeight-130).closest('#view')));
 await S(60,330,714);await w(500);ok('blank area swipes',await tab(p)==='user');await p.click('#t-fridge');await w();await S(60,330,808);await w(500);ok('on the tab bar fridge → user',await tab(p)==='user');await S(330,60,808);await w(500);ok('on the tab bar user → fridge',await tab(p)==='fridge');
 await p.click('#t-food');await w();ok('tap still works',await tab(p)==='food')},E),
run('blocked',async({p,ok,w,T})=>{const S=await mk(p);await p.fill('#q','라면');await p.press('#q','Enter');await w();const res=async()=>/오늘 .+으로 먹는다면/.test(await T()),find=async()=>{await p.click('#t-food');await w();await p.fill('#q','라면');await p.press('#q','Enter');await w()};
 await S(330,60,500);await w(500);ok('result left → user',await tab(p)==='user'&&!(await res()));await p.goBack();await w(500);ok('back returns to result',await res());
 await S(60,330,500);await w(500);ok('result right → food home',await tab(p)==='food'&&!(await res()));
 await p.click('#catb');await w();ok('category open',!!(await p.$('#cats')));await S(330,60,500);await w(500);ok('category left → user',await tab(p)==='user');await find();await p.click('[data-nav=set]');await w();await S(330,60,300);await w(500);ok('settings stays',/설정/.test(await T()));
 await p.goBack();await w();await p.goBack();await w();await p.click('#t-fridge');await w();await p.click('[data-fropen]');await w();await S(60,330,60);await w(500);ok('not under a sheet',await tab(p)==='fridge')},E)])})()
