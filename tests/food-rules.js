require('./env');
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const h=fs.readFileSync(ROOT+'/index.html','utf8').replace('function recList(all){',"window.__x={MENU,pair,st,inferMenu,findMenu,getM,recList:a=>recList(a)};\nfunction recList(all){");fs.writeFileSync('znm.html',h);const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('FAIL js',e.message));await p.goto('file://'+OUT+'/znm.html');
const r=await p.evaluate(()=>{const {MENU,recList,st,findMenu,inferMenu,getM,pair}=__x,o=[];const go=(q,P)=>{st.p={cond:{},meds:{},al:[],etc:{},until:{},drugs:[],conf:{},...P};st.body=P.body||[];const f=findMenu(q);return pair(getM(f?f.m.n:q))};
 const H=(q,P,t)=>{const e=go(q,P);o.push((e.hard.length?'ok ':'FAIL ')+t+' 위험: '+q)};
 for(const [q,a] of [['규동','달걀'],['텐동','갑각류'],['팟타이','땅콩'],['봉골레파스타','조개류'],['까르보나라','우유'],['까르보나라','달걀'],['반미','밀'],['오코노미야키','밀'],['꼬막비빔밥','조개류'],['바지락칼국수','조개류'],['새우버거','갑각류'],['시저샐러드','생선'],['로제떡볶이','우유'],['치즈돈까스','우유'],['간장계란밥','대두'],['불고기버거','밀'],['굴','조개류'],['케밥','밀'],['티라미수','달걀'],['마라샹궈','땅콩'],['나시고랭','갑각류'],['똠얌꿍','갑각류'],['누텔라','견과류'],['붕어빵','밀']])H(q,{al:[a]},a+' 알레르기');
 for(const q of ['석화','과메기','산낙지','멍게비빔밥','육사시미','연어회','성게알밥','육회','간장게장','카이센동'])H(q,{etc:{preg:true}},'임신');
 for(const q of ['맥주','와인','소주','막걸리'])H(q,{meds:{warf:true}},'약');
 for(const q of ['맥주','하이볼'])H(q,{body:['hang']},'숙취');
 const e=go('이름모를요리',{al:['땅콩']});o.push((!e.hard.length&&e.sc<=69?'ok ':'FAIL ')+'모르는 음식 상한 '+e.sc);
 for(const [q,w] of [['팬케이크','케이크'],['붕어빵','붕어찜'],['짜파게티','스파게티'],['불닭볶음면','닭볶음'],['감자','감자탕'],['연어회','연어롤'],['두부','두부 샐러드'],['고구마','고구마깻잎튀김']]){const f=findMenu(q);o.push((!f||f.m.n!==w?'ok ':'FAIL ')+q+'≠'+w)}
 for(const [q,w] of [['치킨','후라이드치킨'],['돈까스','돈가스'],['만둣국','만두국'],['아구찜','아귀찜'],['짜장면','짜장면'],['김치찌게','김치찌개'],['ㄱㅊㅉㄱ','김치찌개'],['칼국수','칼국수']]){const f=findMenu(q);o.push((f&&f.m.n===w?'ok ':'FAIL ')+q+'→'+(f&&f.m.n))}
 for(const q of ['조개구이','스테이크','곱창볶음','감바스','라면'])o.push((getM(q).fib?'FAIL ':'ok ')+'식이섬유 칭찬 없음 '+q);
 for(const q of ['비빔밥','버섯전골'])o.push('info '+q+' fib='+getM(q).fib);
 const slow=['장어 양념구이','라조기','동태전','버섯전','돼지갈비구이','탕수육','후라이드치킨','연어구이','깐풍기','돈까스'];
 for(const q of slow){const e=go(q,{body:['indig']});o.push((e.hard.length||e.sc<70?'ok ':'FAIL ')+'소화불량 70점 미만 '+q+' '+e.sc)}
 for(const q of ['닭죽','북엇국','계란찜','호박죽']){const e=go(q,{body:['indig']});o.push((e.sc>=80?'ok ':'FAIL ')+'소화불량에 편한 음식 '+q+' '+e.sc)}
 let hi=0,low=0,few=99,runs=0;const C=['','dm','htn','ldl','tg','gout','gerd','ckd','hf','liver'],B=['','indig','hang','cold','sleep','drain'];
 for(const c of C)for(const b of B)for(const t of ['am','noon','eve','night']){st.p={cond:c?{[c]:true}:{},meds:{},al:[],etc:{},until:{},drugs:[],conf:{}};st.body=b?[b]:[];st.time=t;st.mode=[];const all=MENU.map(m=>pair(m)),r=recList(all);runs++;few=Math.min(few,r.length);hi+=all.filter(e=>!e.hard.length&&e.capped&&e.sc>=70).length;low+=r.filter(e=>e.m.cat==='국물'&&e.m.nu&&e.m.nu.kcal<100).length}
 o.push((!hi?'ok ':'FAIL ')+'건강 주의 음식이 70점 이상 '+hi+'건');o.push((!low?'ok ':'FAIL ')+'100kcal 미만 국이 추천됨 '+low+'건');o.push((few>=8?'ok ':'FAIL ')+runs+'가지 상태에서 추천 최소 '+few+'개');
 return o});console.log(r.join('\n'));await b.close()})()
