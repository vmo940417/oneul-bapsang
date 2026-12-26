/* 건강 정보 검색 입력: 알레르기·약·질환을 검색해서 고르기, 직접 넣기, 비슷한 소리로 찾기 */
require('./env');
const {run}=require('./lib');
const E={p:{cond:{},meds:{},al:[],etc:{},conf:{al:'none',meds:'none',cond:'none'}}};
const prof=async(p,w)=>{await p.click('[data-nav="set"]');await w();await p.click('[data-nav="prof"]');await w()};
const sv=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('oneulsiktak.v1')).p);
const list=(p,k)=>p.$eval('#pl-'+k,e=>e.innerText);
const score=async(p,w,n)=>{await p.fill('#q',n);await p.press('#q','Enter');await w();return p.$eval('#pk',e=>e.innerText)};
(async()=>{await Promise.all([
run('picker',async({p,ok,w,T,S})=>{await prof(p,w);ok('no chip wall',await p.$$eval('#p-al .chip,#p-meds .chip,#p-cond .chip',e=>e.length)===3);await S('a1');
 await p.click('#pq-al');await w();ok('full list on tap',await p.$$eval('#pl-al button',e=>e.length)>=30);ok('scrolls',await p.$eval('#pl-al',e=>e.scrollHeight>e.clientHeight+50));await S('a2');
 for(const [q,k] of [['새우','갑각류'],['계란','달걀'],['글루텐','밀'],['호두','견과류'],['고등어','생선'],['굴','조개류'],['콩','대두'],['소고기','쇠고기'],['ㅂㅅㅇ','복숭아'],['복숭와','복숭아']]){await p.fill('#pq-al',q);ok(q+' → '+k,await p.$eval('#pl-al button',e=>e.dataset.k)===k)}
 await p.fill('#pq-al','새우');await p.press('#pq-al','Enter');await w();ok('enter adds',(await sv(p)).al.join()==='갑각류');ok('cleared',await p.inputValue('#pq-al')==='');
 await p.click('h2:has-text("질환")');ok('closes outside',await p.$eval('#pl-al',e=>e.hidden));await p.click('#p-al .chip.x');await w();ok('chip removes',(await sv(p)).al.length===0&&await p.isVisible('#p-al [data-none]'));
 await p.click('[data-pkt="cond"]');await w();ok('list button',await p.$$eval('#pl-cond button',e=>e.length)===12);await p.fill('#pq-cond','콜레스테롤');await p.click('#pl-cond [data-k="ldl"]');await w();ok('cond',(await sv(p)).cond.ldl===true);
 await p.fill('#pq-cond','무좀');ok('unknown cond is honest',/반영하지 못해요/.test(await list(p,'cond'))&&await p.$$eval('#pl-cond button',e=>e.length)===0);await p.keyboard.press('Escape');ok('esc closes',await p.$eval('#pl-cond',e=>e.hidden));
 ok('no overflow',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))},E),
run('drug',async({p,ok,w,S})=>{await prof(p,w);await p.fill('#pq-meds','신지로이드');await S('b1');ok('synthroid by sound',await p.$eval('#pl-meds button',e=>/씬지로이드/.test(e.innerText)&&e.dataset.dadd==='씬지로이드'));ok('says similar',/비슷해요/.test(await list(p,'meds')));
 for(const [q,n] of [['신지록신','씬지록신'],['리피또','리피토'],['노바스코','노바스크'],['자랠토','자렐토'],['크래스토','크레스토'],['엘리키스','엘리퀴스'],['와파링','와파린']]){await p.fill('#pq-meds',q);const t=await list(p,'meds');ok(q+' → '+n,t.includes(n));ok(q+' asks to check',/비슷해요/.test(t));await p.press('#pq-meds','Enter');ok(q+' never auto added',!((await sv(p).catch(()=>({})))||{}).drugs?.length)}
 await p.fill('#pq-meds','씬지로이드');await p.press('#pq-meds','Enter');await w();let v=await sv(p);ok('added',v.drugs[0].n==='씬지로이드'&&v.meds.levo===true);
 await p.fill('#pq-meds','타이레놀');ok('direct entry warns',/확인하지 못해요/.test(await list(p,'meds')));await p.click('[data-cadd="meds"]');await w();v=await sv(p);ok('unknown kept',v.drugs.some(d=>d.n==='타이레놀'&&d.unk));ok('unknown noted',/점수에 반영하지 않았어요/.test(await p.$eval('#p-meds .pks',e=>e.innerText)));await S('b2');
 await p.click('#p-meds [data-drm="타이레놀"]');await w();ok('removed',!(await sv(p)).drugs.some(d=>d.unk));
 await p.fill('#pq-meds','조코');await p.press('#pq-meds','Enter');await p.fill('#pq-meds','리피토');await p.press('#pq-meds','Enter');await w();v=await sv(p);ok('one statin only',v.meds.stat_a&&!v.meds.stat_sl&&!v.drugs.some(d=>d.n==='조코'));
 await p.fill('#pq-meds','항생제');await p.click('#pl-meds [data-k="abx"]');await w();ok('until date',await p.isVisible('[data-until="abx"]'))},E),
run('custom',async({p,ok,w,T,S})=>{await prof(p,w);await p.fill('#pq-al','아스파라거스');await p.press('#pq-al','Enter');await p.fill('#pq-al','<b>x</b>');await p.press('#pq-al','Enter');await w();ok('escaped',await p.$$eval('#p-al .pks .chip.x > b',e=>e.length)===2);await p.click('#p-al .chip.x:nth-child(2)');await w();
 ok('custom kept',(await sv(p)).al.join()==='아스파라거스');ok('limits told',/놓칠 수 있으니/.test(await p.$eval('#p-al .pks',e=>e.innerText)));await S('c1');await p.click('[data-done]');await w();
 ok('hard by name',/드시지 마세요|위험/.test(await score(p,w,'아스파라거스구이')));const t=await score(p,w,'비빔밥');ok('visible caution',/이름으로만 확인해요/.test(t));ok('name not shown',!/아스파라거스/.test(t));await S('c2');
 await p.reload();await w(500);ok('kept',(await sv(p)).al.join()==='아스파라거스')},E),
...[['돼지고기',['삼겹살','제육볶음','돈가스','순대국밥','분짜'],['야채죽','고등어구이']],['쇠고기',['소고기 등심구이','설렁탕','육개장','햄버거 세트'],['삼계탕','고등어구이']],['닭고기',['삼계탕','후라이드치킨','찜닭'],['고등어구이','된장찌개']],['토마토',['토마토 스파게티'],['삼계탕','비빔밥']],['키위',['키위주스','과일 컵'],['삼계탕','비빔밥']]].map(([a,bad,good])=>
 run('x-'+a,async({p,ok,w})=>{for(const n of bad)ok(a+' ✕ '+n,/드시지 마세요|위험/.test(await score(p,w,n)));for(const n of good)ok(a+' ○ '+n,!/드시지 마세요/.test(await score(p,w,n)))},{p:{...E.p,al:[a],conf:{al:'set',meds:'none',cond:'none'}}})),
run('maybe',async({p,ok,w})=>{for(const n of ['김치찌개','샌드위치','국밥','카레라이스']){const t=await score(p,w,n);ok(n+' 주의',!/드시지 마세요/.test(t)&&/주의가 필요해요/.test(t)&&await p.$eval('.pk .ring b',e=>+e.textContent)<=65)}},{p:{...E.p,al:['돼지고기'],conf:{al:'set',meds:'none',cond:'none'}}}),
run('onboard',async({p,ok,w,S})=>{await p.click('[data-ob="next"]');ok('no chip wall',!(await p.$('#obb .chip')));await p.click('#pq-ob-al');await p.keyboard.type('새우');await p.click('#pl-ob-al button');await w();ok('chip shown',/갑각류/.test(await p.$eval('#obb .pks',e=>e.innerText)));ok('list closes on pick',await p.$eval('#pl-ob-al',e=>e.hidden));await S('d1');
 await p.click('[data-ob="next"]');await p.click('#pq-ob-meds');await p.keyboard.type('신지로이드');ok('typing keeps focus',await p.inputValue('#pq-ob-meds')==='신지로이드');await S('d2');await p.click('#pl-ob-meds button');await w();await p.click('[data-ob="next"]');
 await p.click('#pq-ob-cond');await p.click('#pl-ob-cond [data-k="gerd"]');await w();await p.click('[data-bubt="ob-etc"]');await p.click('#obb [data-g="etc"][data-k="veg"]');await w();ok('etc closes and shows',!(await p.$('#obb .bub'))&&/채식/.test(await p.$eval('[data-bubt="ob-etc"]',e=>e.innerText)));ok('next on',await p.$eval('[data-ob="next"]',e=>!e.disabled));
 const v=await sv(p);ok('all saved',v.al[0]==='갑각류'&&v.meds.levo&&v.cond.gerd)},null)])})()
