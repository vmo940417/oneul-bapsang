require('./env');
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const h=fs.readFileSync(ROOT+'/index.html','utf8').replace('function recList(all){',"window.__x={MENU,pair,st,inferMenu,findMenu,getM};\nfunction recList(all){");fs.writeFileSync('znm.html',h);const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('FAIL js',e.message));await p.goto('file://'+OUT+'/znm.html');
const r=await p.evaluate(()=>{const {st,findMenu,inferMenu,getM,pair}=__x,o=[];const go=(q,P)=>{st.p={cond:{},meds:{},al:[],etc:{},until:{},drugs:[],conf:{},...P};st.body=P.body||[];const f=findMenu(q);return pair(getM(f?f.m.n:q))};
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
 return o});console.log(r.join('\n'));await b.close()})()
