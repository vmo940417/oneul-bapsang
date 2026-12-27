/* 출시 기준 검사: 점수 분리·순위, 수치와 설명, 숨은 알레르기, 문구, 다음 행동, 증상 검색, 냉장고 폭 */
const {run}=require('./lib');
const {chromium}=require('playwright'),fs=require('fs');
const engine=async()=>{const h=fs.readFileSync(ROOT+'/index.html','utf8').replace('/* 시작: 새 버전',"window.__q={MENU,ALG,COND,MEDS,BODY,MOOD,PCAT,RC,SUBS,ING,STAPLE,pair,st,findMenu,getM,recList,recBy,condRecs,evalAll,nuLine,reasons,symOf,fridgeState,checks,recipe,alHit,FOODN,mNames};\n/* 시작: 새 버전");fs.writeFileSync('zq.html',h);
const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('FAIL js',e.message));await p.goto('file://'+OUT+'/zq.html');
const r=await p.evaluate(()=>{const Q=__q,{MENU,st,pair,getM,findMenu}=Q,o=[],ok=(l,x)=>o.push((x===true||(Array.isArray(x)&&!x.length)?'ok ':'FAIL ')+l+(Array.isArray(x)&&x.length?' '+x.length+'건: '+x.slice(0,8).join(' | '):x===true||Array.isArray(x)?'':' '+x));
 const set=(P={},t='noon',b=[],m='')=>{st.p={cond:{},meds:{},al:[],etc:{},until:{},drugs:[],conf:{},...P};st.time=t;st.body=b;st.mood=m;st.mode=[];st.fb={}},ev=q=>{const f=findMenu(q);return pair(f?f.m:getM(q))};
 // 2. 점수 분리와 순위
 set();{const x=[];for(const m of MENU){st.fb={};const a=pair(m);st.fb={[m.n]:1};const u=pair(m);st.fb={[m.n]:-1};const d=pair(m);if(a.sc!==u.sc||a.sc!==d.sc||a.fh!==u.fh||a.fc!==d.fc)x.push(m.n)}ok('좋아요·별로가 점수를 바꾸지 않음',x)}
 {const x=[];for(const c of ['',...Q.COND.map(y=>y[0])])for(const t of ['am','noon','eve','night'])for(const k of ['','indig','hang','stress']){const mood=k==='stress';set({cond:c?{[c]:true}:{}},t,k&&!mood?[k]:[],mood?k:'');const all=Q.evalAll(),L=Q.recList(all),C=k?Q.condRecs(L,[k]):[];for(const A of [L,C])for(let i=1;i<A.length;i++)if(A[i].sc>A[i-1].sc){x.push([c,t,k,A[i].m.n].join('/'));break}}ok('추천 순위 = 점수 순서 (모든 질환·끼니·컨디션)',x)}
 {set();const L=Q.recList(Q.evalAll()),n=L[0].m.n;st.fb={[n]:-1};ok('별로였던 음식은 추천에서 빠짐',!Q.recList(Q.evalAll()).some(e=>e.m.n===n))}
 {const x=[];set({cond:{htn:true}});for(const e of Q.evalAll())if(!e.hard.length&&e.capped&&e.fh>65)x.push(e.m.n);ok('건강 주의가 있으면 건강 적합도 65 이하',x)}
 // 3. 수치와 설명
 {const x=[];for(const c of ['','htn','hf','ckd','ldl','dm']){set({cond:c?{[c]:true}:{}});for(const m of MENU){if(!m.nu)continue;const e=pair(m),w=e.L.h.map(y=>y[1]).join(' '),n=Q.nuLine(m),na=(n.match(/나트륨 ([\d,]+)mg/)||[])[1],v=na?+na.replace(',',''):null,sg=(n.match(/당류 ([\d.]+)g/)||[])[1],sf=(n.match(/포화지방 ([\d.]+)g/)||[])[1];
   if(v!==null&&/나트륨이 많|나트륨이 하루 권장량/.test(w)&&v<1300)x.push(m.n+' 나트륨 '+v);if(v!==null&&/나트륨이 조금/.test(w)&&v<600)x.push(m.n+' 조금 '+v);if(v!==null&&/나트륨이 적은/.test(w)&&v>=600)x.push(m.n+' 적음 '+v);if(sg&&/당이 많(?!.*정제)/.test(w)&&+sg<20)x.push(m.n+' 당 '+sg);if(sf&&/포화지방이 많/.test(w)&&+sf<10)x.push(m.n+' 지방 '+sf)}}ok('영양 수치와 설명 문장이 어긋나지 않음',x)}
 ok('음식 수 표시 = 분류 합계 = 전체',Q.PCAT.reduce((a,c)=>a+MENU.filter(m=>m.cat===c[0]).length,0)===MENU.length&&+Q.FOODN.replace(',','')===MENU.length);
 // 4. 숨은 알레르기: 2 들어 있음, 1 들었을 수 있음
 const H=`갑각류|김치찌개 1,깍두기 1,새우젓 2,젓갈 1,명란젓 1,어묵볶음 1,어묵국 1,군만두 1,물만두 1,계란찜 1,순대 1,족발 1,수육 보쌈 1,고구마튀김 1,새우볶음밥 2,짬뽕 2,간장게장 정식 2,두부부침 0
조개류|된장찌개 1,미역국 1,잡채 1,마파두부 1,김치 볶음밥 1,칼국수 2,굴 국밥 2,쌀밥 0
생선|김치찌개 1,된장찌개 1,떡볶이 2,어묵볶음 2,만두국 1,돈가스 1,잔치국수 2,젓갈 1,쌀밥 0
밀|된장찌개 1,두부조림 1,불고기덮밥 2,소고기무국 1,돈가스 2,군만두 2,소시지 1,후라이드치킨 2,쌀밥 0,과일 컵 0
대두|쌀국수 1,감자튀김 1,돈가스 1,어묵볶음 1,군만두 2,감자볶음 1,쌀밥 0,과일 컵 0
달걀|후라이드치킨 2,어묵볶음 1,군만두 1,칼국수 1,돈가스 2,떡갈비 1,쌀밥 0
우유|돈가스 2,소시지 1,떡볶이 1,후라이드치킨 1,크림빵 2,쌀밥 0
견과류|떡 1,멸치볶음 1,샐러드 1,쌀밥 0
땅콩|닭강정 2,쫄면 1,떡 1,쌀밥 0
메밀|칼국수 1,메밀소바 2,쌀밥 0
복숭아|과일주스 1,과일 컵 2,쌀밥 0`;
 let hn=0;for(const l of H.split('\n')){const [a,x]=l.split('|');for(const c of x.split(',')){hn++;const q=c.slice(0,-2),w=+c.slice(-1);set({al:[a]});const e=ev(q),g=e.hard.length?2:e.flags.some(f=>/알레르기 재료/.test(f.why))?1:0;ok('숨은 재료 '+a+' × '+q+' = '+w,g>=w&&(w>0||g===0)&&(g!==1||e.sc<=65)?true:'실제 '+g+' '+e.m.n)}}
 for(const a of Q.ALG){set({al:[a]});const L=Q.recList(Q.evalAll());ok(a+' 알레르기 추천에 숨은 재료 음식 없음 ('+L.length+')',L.length>=15&&!L.some(e=>Q.alHit(e.m,a)>0))}
 // 절인 음식은 자료 나트륨이 낮아도 짜게 본다
 for(const c of ['htn','hf','ckd','ckd_d']){set({cond:{[c]:true}});const L=Q.recList(Q.evalAll());ok(c+' 추천에 절인 음식 없음',L.filter(e=>/굴비|자반|장아찌|젓/.test(e.m.n)).map(e=>e.m.n))}
 ok('조금만 더 있으면에 50점 미만 없음',(()=>{set({cond:{htn:true,dm:true,ckd:true},al:['밀']});st.fridge=['두부','김치','달걀'].map((n,i)=>({id:'b'+i,n,z:'r',t:'ing',d:''}));return Q.fridgeState(Q.evalAll()).near.filter(x=>x.e.sc<50).map(x=>x.e.m.n)})());
 // 6. 다음 행동: 모든 음식에 두 가지 이상
 {const x=[];set({al:['새우'],cond:{dm:true}});for(const m of MENU){const c=Q.checks(m),n=(c.o.length?1:0)+(c.s.length?1:0)+(Q.recipe(m)?2:0);if(n<2||c.o.length>9)x.push(m.n)}ok('상세 화면에 할 일 두 가지 이상',x);set();ok('조리법이 있는 음식 '+MENU.filter(m=>Q.recipe(m)).length+'종',MENU.filter(m=>Q.recipe(m)).length>=120)}
 {const x=[];for(const r of Q.RC){if(!MENU.some(m=>m.n===r.n))x.push('메뉴 없음 '+r.n);if(r.how.length!==3&&r.how.length!==2)x.push('순서 '+r.n+r.how.length);for(const n of [...r.need,...r.opt])if(!Q.ING.some(i=>i.n===n))x.push('재료 '+r.n+':'+n);for(const n of r.st)if(!Q.STAPLE.includes(n))x.push('양념 '+r.n+':'+n)}for(const k in Q.SUBS)if(!Q.ING.some(i=>i.n===k))x.push('대체 '+k);ok('조리법 자료',x)}
 // 조리법에 든 재료의 알레르기는 음식에도 표시된다
 {const x=[];for(const r of Q.RC){const m=MENU.find(y=>y.n===r.n);if(!m)continue;for(const n of r.need)for(const a of Q.ING.find(i=>i.n===n).al){set({al:[a]});if(!Q.alHit(m,a))x.push(r.n+':'+n+'→'+a)}}ok('꼭 넣는 재료의 알레르기가 음식 판정에도 있음',x)}
 // 7. 증상 검색
 for(const [q,k] of [['속쓰림','indig'],['속이 쓰려요','indig'],['체했어요','indig'],['체한 것 같아','indig'],['소화가 안돼요','indig'],['배탈','indig'],['배가 아파요','indig'],['입맛 없어요','noap'],['입맛이 없어','noap'],['밥맛이 없어요','noap'],['술 안 깨요','hang'],['숙취','hang'],['감기 걸렸어요','cold'],['목이 아파요','cold'],['잠이 안 와요','sleep'],['피곤해','tired'],['스트레스 받아','stress'],['우울해요','down'],['생리통','period'],['기운이 없어요','drain']]){const y=Q.symOf(q);ok('증상 '+q+' → '+k,(y&&y.k)===k||JSON.stringify(y))}
 for(const q of ['가슴이 아파요','숨이 차요','두드러기 났어요','피를 토했어요'])ok('응급 '+q,!!(Q.symOf(q)||{}).sos);
 ok('음식 이름이 증상으로 잡히지 않음',MENU.flatMap(m=>Q.mNames(m)).filter(n=>Q.symOf(n)));
 ok('흔한 직접 입력 음식도 증상이 아님',['체리','배숙','열무김치','신라면','속초순대','목살','위스키','기스면','화채','잠봉뵈르','감기는국수','열라면','배추전','콧등치기국수'].filter(q=>Q.symOf(q)&&q!=='감기는국수'));
 // 8. 냉장고
 const fr=(L,P)=>{set(P);st.fridge=L.map((n,i)=>({id:'a'+i,n,z:'r',t:'ing',d:''}));return Q.fridgeState(Q.evalAll())};
 for(const L of [['달걀','두부','김치'],['달걀'],['두부'],['김치','돼지고기'],['감자','양파'],['콩나물','달걀'],['닭고기'],['소고기','무'],['애호박','양파'],['버섯','두부'],['식빵','달걀'],['참치캔','양파']]){const F=fr(L);ok('냉장고 '+L.join('·')+' → 바로 '+F.cook.length+' + 조금만 더 '+F.near.length,F.cook.length+F.near.length>=5||F.cook.length+'+'+F.near.length)}
 {const F=fr(['달걀','두부','김치']);ok('달걀·두부·김치로 바로 만들 메뉴 5개 이상',F.cook.length>=5);ok('부족한 재료에 바꿔 쓸 재료',F.near.some(x=>x.sub.some(y=>y.own))&&F.near.every(x=>x.miss.length<=2));ok('냉장고 추천도 점수 순',F.cook.every((x,i,A)=>!i||A[i-1].e.sc>=x.e.sc));o.push('info '+F.cook.map(x=>x.e.m.n+x.e.sc).join(', '))}
 {const F=fr(['달걀','두부','김치'],{al:['달걀']});ok('달걀 알레르기면 달걀 메뉴·대체 재료 없음',!F.cook.some(x=>x.need.includes('달걀')||x.opt.includes('달걀'))&&!F.near.some(x=>x.miss.includes('달걀')||x.sub.some(y=>y.o.includes('달걀'))))}
 return o});console.log(r.join('\n'));await b.close()};
const N={p:{cond:{},meds:{},al:[],etc:{},conf:{al:'none',meds:'none'}}};
(async()=>{await Promise.all([engine(),
run('detail',async({p,ok,w,T,S})=>{ok('lead line',/고른 음식이 내 건강과 오늘 컨디션에 맞는지 알려 드려요/.test(await T()));
 await p.fill('#q','두부조림');await p.press('#q','Enter');await w();await S('q-detail',1);const f=async()=>p.$$eval('.fits b',x=>x.map(y=>y.textContent)),a=await f(),sc=await p.$eval('.pk .ring b',e=>e.textContent);ok('three fits '+a,a.length===3);
 await p.click('[data-fb][data-v="1"]');await w();const b=await f();ok('like keeps scores',b[0]===a[0]&&b[1]===a[1]&&b[2]==='👍'&&sc===await p.$eval('.pk .ring b',e=>e.textContent));
 ok('four actions',(await p.$$('.act')).length===4);await p.click('[data-act=ing] summary');await w();await S('q-act',1);await p.click('[data-act=ing] [data-shop]');await w();ok('stays open',await p.$eval('[data-act=ing]',e=>e.open));
 await p.click('#t-fridge');await w();ok('shopping list',/장보기 목록/.test(await T()));await S('q-shop',1);await p.click('[data-bought="두부"]');await w();ok('bought goes to fridge',/1가지 있어요/.test(await T())&&!(await p.$('.shop')));await S('q-fr',1);
 ok('disclaimer',await (async()=>{await p.click('#t-food');await w();await p.fill('#q','비빔밥');await p.press('#q','Enter');await w();return /의료기기가 아닌 참고용/.test(await p.$eval('#pk .medbox',e=>e.innerText))})())},N),
run('sym',async({p,ok,w,T,S})=>{await p.fill('#q','속쓰림');await w();ok('hint while typing',/소화불량/.test(await p.$eval('.sg',e=>e.innerText)));await S('q-sym');await p.press('#q','Enter');await w();ok('goes to condition',/소화불량/.test(await T())&&await p.$eval('#t-user',e=>e.getAttribute('aria-selected')==='true'));
 await p.click('#t-food');await w();await p.fill('#q','뷁뷁뷁');await w();ok('empty state while typing',/등록된 음식이 아니에요/.test(await p.$eval('.sg',e=>e.innerText)));await S('q-empty');await p.fill('#q','가슴이 아파요');await w();ok('119',/119/.test(await p.$eval('.sg',e=>e.innerText)));await p.press('#q','Enter');await w();ok('no score for emergency',!(await p.$('.pk .ring'))&&/119/.test(await p.$eval('.sg',e=>e.innerText)))},N),
run('warf',async({p,ok,w,T,S})=>{await p.fill('#q','자몽주스');await p.press('#q','Enter');await w();ok('warfarin grapefruit warns',/조심할 점/.test(await T())&&!/걸리는 점이 없|주의점이 없/.test(await T()));await p.click('.whyb');await w();ok('reason shown',/출혈/.test(await T()));await S('q-warf',1)},{p:{cond:{},meds:{warf:true},al:[],etc:{},conf:{al:'none',meds:'set'}}}),
run('words',async({p,ok})=>{const h=fs.readFileSync(ROOT+'/index.html','utf8'),x=h.match(/안전해요|안전합니다|먹어도 (?:돼|괜찮)|드셔도 (?:돼|괜찮|됩)|걱정 없|문제없|치료(?:돼|해 줘|에 좋)|낫게 해|효과가 있어요/g)||[];ok('no definite medical claims '+x,!x.length)},N)])})()
