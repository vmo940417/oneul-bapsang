/* 고르기 방식: 몇 개뿐이면 말풍선 목록(끼니·먹는 방법·화면 설정), 많으면 검색 + 스크롤 목록(컨디션) */
require('./env');
const {run}=require('./lib');const E={p:{cond:{},meds:{},al:[],etc:{},conf:{al:'none',meds:'none',cond:'none'}},fridge:[{id:'a',n:'두부',z:'r',t:'ing',d:''}]};
const sv=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('oneulsiktak.v1')));
const wide=p=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
const inView=(p,s)=>p.$eval(s,e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=innerHeight});
(async()=>{await Promise.all([
run('time',async({p,ok,w,T,S})=>{ok('next to title',await p.$eval('.h1r',e=>/오늘 뭐/.test(e.innerText)&&!!e.querySelector('[data-bubt=time]')));
 for(const [k,l] of [['am','아침'],['noon','점심'],['eve','저녁'],['night','야식']]){await p.click('[data-bubt=time]');ok('4 rows '+l,await p.$$eval('.bub button',e=>e.length)===4);if(k==='am'){await S('e1');ok('on screen',await inView(p,'.bub'))}await p.click(`.bub [data-k=${k}]`);await w();ok(l+' shown',await p.$eval('[data-bubt=time]',e=>e.innerText.trim())===l&&!(await p.$('.bub'))&&(await T()).includes(l+' 기준'))}
 await p.click('[data-bubt=time]');await p.click('.top .eb');ok('outside closes',!(await p.$('.bub')));await p.click('[data-bubt=time]');await p.keyboard.press('Escape');ok('esc closes',!(await p.$('.bub')));
 await p.fill('#q','라면');await p.press('#q','Enter');await w();await p.click('[data-bubt=time]');ok('result: on screen',await inView(p,'.bub'));await S('e2');await p.click('.bub [data-k=noon]');await w();ok('result follows',/오늘 점심으로/.test(await T()));
 for(const t of ['#t-user','#t-fridge']){await p.click(t);await w();ok(t+' has meal',await p.$eval('.h1r [data-bubt=time]',e=>e.innerText.trim())==='점심')}ok('no overflow',await wide(p))},E),
run('mode',async({p,ok,w,T,S})=>{await p.click('[data-bubt=mode]');await w();ok('4 choices',await p.$$eval('.bub button',e=>e.length)===4);await S('e3');
 await p.click('.bub [data-k=o]');await w();ok('closes on pick',!(await p.$('.bub')));ok('pill shows it',(await p.$eval('[data-bubt=mode]',e=>e.innerText)).trim()==='외식');
 await p.click('[data-bubt=mode]');await p.click('.bub [data-k=d]');await w();ok('only one',(await sv(p)).mode.join()==='d'&&(await T()).includes('배달 기준'));
 await p.click('#t-user');await w();ok('no mode in user tab',!(await p.$('[data-bubt=mode]')));await p.click('#t-food');await w();
 await p.click('[data-bubt=mode]');await p.click('.bub [data-k=""]');await w();ok('back to all',!(await sv(p)).mode.length)},E),
run('more',async({p,ok,w,S})=>{const name=()=>p.$eval('.rec b',e=>e.innerText),seen=[await name()];await p.$eval('[data-more]',e=>e.scrollIntoView({block:'center'}));
 for(let i=0;i<20;i++){await p.click('[data-more]');await w(60);const n=await name();if(n===seen[0])break;seen.push(n);ok('70+ '+n,+(await p.$eval('.rec .bd',e=>e.innerText.match(/궁합 (\d+)점/)[1]))>=70);if(i===0)await S('e10')}
 ok('cycles '+seen.length,seen.length>1&&seen.length<=15&&await name()===seen[0]);ok('no repeat',new Set(seen).size===seen.length)},E),
run('clock',async({p,ok,w})=>{const pill=()=>p.$eval('[data-bubt=time]',e=>e.innerText.trim()),auto=await pill(),other=auto==='아침'?'저녁':'아침';
 const away=ms=>p.evaluate(ms=>{const R=Date.now,v=x=>{Object.defineProperty(document,'visibilityState',{configurable:true,get:()=>x});document.dispatchEvent(new Event('visibilitychange'))};v('hidden');Date.now=()=>R()+ms;v('visible');Date.now=R},ms);
 await p.click('[data-bubt=time]');await p.click(`.bub button:has-text("${other}")`);await w();ok('picked by hand',await pill()===other);
 await away(5000);await w();ok('short trip keeps it',await pill()===other);await away(9e4);await w();ok('later visit follows the clock',await pill()===auto)},E),
run('focus',async({p,ok,w,S})=>{await p.click('#t-user');await w();const why=()=>p.$eval('#fwhy',e=>e.innerText);ok('hint before picking',/컨디션을 고르면/.test(await why())&&!(await p.$('[data-bubt=foc]')));
 const add=async k=>{await p.click('#pq-today');await p.click(`#pl-today [data-k=${k}]`);await w()};await add('hang');ok('one condition, no pill',/숙취에 도움/.test(await why())&&!(await p.$('[data-bubt=foc]')));
 await add('cold');await add('tired');await S('e4',1);await p.click('[data-bubt=foc]');await w();ok('picked ones to choose from',await p.$$eval('.bub button',e=>e.map(x=>x.innerText.replace(/\s*✓/,'').trim()).join())==='모든 컨디션,숙취,감기 기운,지침');await S('e11');
 await p.click('.bub [data-foc=cold]');await w();ok('pill',(await p.$eval('[data-bubt=foc]',e=>e.innerText)).trim()==='감기 기운');ok('card says so',/감기 기운에 도움/.test(await p.$eval('#pk .pe',e=>e.innerText)));ok('reason first',/감기|으슬으슬/.test(await p.$eval('#pk .ok li',e=>e.innerText)));await S('e12',1);
 const n=()=>p.$eval('#pk .pt b',e=>e.innerText),a=await n();await p.click('[data-next]');await w();ok('next',await n()!==a&&/2위/.test(await p.$eval('#pk .pe',e=>e.innerText)));
 await p.click('.mine .chip.x[data-k=cold]');await w();ok('dropped condition resets',(await p.$eval('[data-bubt=foc]',e=>e.innerText)).trim()==='모든 컨디션')},E),
run('old-mode',async({p,ok})=>{ok('several saved → all',(await p.$eval('[data-bubt=mode]',e=>e.innerText)).trim()==='전체 메뉴')},{...E,mode:['o','d']}),
run('cond',async({p,ok,w,T,S})=>{ok('one search box',!!(await p.$('.mine #pq-today'))&&!(await p.$('.mine .hs')));await p.click('#pq-today');await w();ok('all 14',await p.$$eval('#pl-today button',e=>e.length)===14);ok('no meals inside',!/아침|점심|저녁/.test(await p.$eval('#pl-today',e=>e.innerText)));await S('e5');
 for(const [q,k] of [['과음','hang'],['체했','indig'],['피로','drain'],['몸살','cold'],['짜증','stress'],['ㅅㅌㄹㅅ','stress'],['생리통','period'],['숙치','hang']]){await p.fill('#pq-today',q);ok(q+' → '+k,await p.$eval('#pl-today button',e=>e.dataset.k)===k)}
 await p.fill('#pq-today','숙취');await p.press('#pq-today','Enter');await w();ok('enter',(await sv(p)).body.join()==='hang');ok('list closes',await p.$eval('#pl-today',e=>e.hidden)&&await p.evaluate(()=>!document.activeElement.id.startsWith('pq-')));await p.fill('#pq-today','스트레스');await p.click('#pl-today button');await w();let v=await sv(p);ok('two kinds',v.mood==='stress'&&v.body[0]==='hang'&&await p.$$eval('.mine .chip.x',e=>e.length)===2);await S('e6');
 await p.click('#pq-today');await w();await p.click('#pl-today [data-fine]');await w();v=await sv(p);ok('fine clears',v.fine&&!v.mood&&!v.body.length);await p.fill('#pq-today','두통약');ok('honest',/반영하지 못해요/.test(await p.$eval('#pl-today',e=>e.innerText)));
 await p.click('#t-fridge');await w();await p.click('[data-state]');await w();ok('sheet: condition only',!/아침|점심|외식/.test(await p.$eval('#sh-state',e=>e.innerText)));await p.click('#pq-sh-today');await w();await S('e7');await p.click('#pl-sh-today [data-k=cold]');await w();await p.click('#sh-state [data-close]');await w();ok('pill',/감기 기운/.test(await p.$eval('.stp',e=>e.innerText)));
 await p.click('[data-fropen]');await w();ok('fridge list scrolls',await p.$eval('#fquick',e=>e.scrollHeight>e.clientHeight));await S('e8');await p.click('#fquick button');await w();ok('added',(await sv(p)).fridge.length===2);ok('no overflow',await wide(p))},E),
run('big',async({p,ok,w,S})=>{await p.click('[data-bubt=time]');await w();ok('bubble fits',await inView(p,'.bub'));ok('fits',await wide(p));await S('e9');await p.click('#t-fridge');await w();ok('fridge fits',await wide(p))},{...E,ui:{bright:'dark',fs:1.4,style:'sprout',v:2}},{width:320,height:700})])})()
