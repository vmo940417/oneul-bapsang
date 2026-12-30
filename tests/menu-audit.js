/* 메뉴 전체 점검: 그림·특성·알레르기·고기 표시가 이름과 맞는지, 이상한 음식이 한 끼로 추천되지 않는지 */
require('./env');
const {chromium}=require('playwright'),fs=require('fs');(async()=>{
const h=fs.readFileSync(ROOT+'/index.html','utf8').replace('function recList(all){',"window.__y={MENU,pair,st,COND,BODY,MOOD,recBy,condRecs,findMenu,get evalAll(){return evalAll},get pkBase(){return pkBase},get byName(){return byName},get emo(){return emo}};\nfunction recList(all){");fs.writeFileSync('zma.html',h);
const b=await chromium.launch(),p=await b.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+process.cwd()+'/zma.html');
const r=await p.evaluate(()=>{const {MENU,pair,st,COND,BODY,MOOD,recBy,condRecs,findMenu,emo,evalAll,pkBase,byName}=__y,o=[];
 const rule=(name,sel,ok)=>{const L=MENU.filter(m=>!m.drink&&sel(m)),x=L.filter(m=>!ok(m));o.push([name+' ('+L.length+'종)',L.length>0,x.map(m=>m.n+emo(m))])},n=(re,not)=>m=>re.test(m.n)&&!(not&&not.test(m.n)),A=a=>m=>m.al.includes(a);
 // 그림
 rule('간식은 케이크 그림이 케이크류뿐',m=>m.cat==='간식'&&emo(m)==='🍰',n(/케이크|카스텔라/));
 rule('생선구이는 생선 그림',m=>m.cat==='구이'&&/갈치|고등어|삼치|연어|조기|꽁치|가자미/.test(m.n),m=>emo(m)==='🐟');
 rule('채소·버섯 요리에 고기 그림 없음',n(/^(감자|버섯|더덕|우엉|옥수수|채소|두부|브로콜리|호박)/,/고기|닭/),m=>!/🥩|🍖|🍗/.test(emo(m)));
 rule('김치 요리는 김 그림이 아님',n(/김치/),m=>emo(m)!=='🍙');
 rule('비빔밥·볶음밥은 흰밥 그림이 아님',n(/비빔밥|볶음밥/),m=>emo(m)!=='🍚');
 rule('빈 그림 없음',()=>true,m=>!!emo(m)&&emo(m)!=='🍽️');
 // 특성
 rule('국물은 냉국·물회 말고는 따뜻함',m=>m.cat==='국물'&&!/냉국|묵국|묵말이|물회|냉채/.test(m.n)||/어묵국/.test(m.n),m=>m.warm&&!m.cold);
 rule('찬 음식은 따뜻하지 않음',m=>m.cold,m=>!m.warm);
 rule('기름지거나 매운 음식은 가볍다고 하지 않음',m=>m.light,m=>!(m.oil>=2||m.fat>=2||m.sp>=2));
 rule('튀김은 기름진 음식',n(/튀김$|돈가스|까스$/),m=>m.oil>=2);
 // 고기·해산물 (채식)
 rule('고기·해산물 이름은 채식에서 빠짐',n(/고기|갈비|삼겹|돼지|닭|오리|생선|새우|오징어|낙지|문어|조개|굴(?!비)|햄|소시지|베이컨|멸치|곱창|순대|해물/,/고기맛|콩고기/),m=>!!m.meat);
 // 알레르기
 rule('새우·게 → 갑각류',n(/새우|꽃게|게살|게장|게찜|게조림/),A('갑각류'));
 rule('조개·굴·홍합 → 조개류',n(/조개|굴(?!비)|홍합|바지락|전복|꼬막/),A('조개류'));
 rule('두부·된장 → 대두',n(/두부|된장|청국장|콩나물|유부/),A('대두'));
 rule('빵·면·튀김옷 → 밀',n(/빵|우동|칼국수|라면|스파게티|샌드위치|토스트|만두|돈가스|수제비|짜장|짬뽕/,/밥$|라면땅/),A('밀'));
 rule('빵·과자 → 달걀',n(/케이크|카스텔라|도넛|머핀|크림빵|샌드위치|츄러스/),A('달걀'));
 rule('치즈·크림·버터 → 우유',n(/치즈|크림|버터|요거트|피자/),A('우유'));
 rule('메밀 → 메밀',n(/메밀|막국수/),A('메밀'));rule('어묵국은 메밀 아님',n(/어묵국/),m=>!A('메밀')(m));
 // 추천
 const set=(c,t,x={})=>{st.p={cond:c?{[c]:true}:{},meds:{},al:[],etc:{},until:{},drugs:[],conf:{},...x};st.time=t;st.body=[];st.mood='';st.mode=[]},top=k=>recBy(MENU.map(m=>pair(m)),[]).filter(e=>e.sc>=70).slice(0,k);
 const bad=(name,re,t,k=20)=>{const x=[];for(const c of ['',...COND.map(y=>y[0])]){set(c,t);for(const e of top(k))if(re(e.m))x.push((c||'없음')+':'+e.m.n)}o.push([name,true,x])};
 bad('맨밥·반찬·떡·과자는 한 끼로 추천하지 않음',m=>m.side||/^(쌀|현미|보리|잡곡)밥$|멸치|부각|튀각|장조림|(?<!빈대)떡$|약과|케이크|도넛/.test(m.n),'noon',60);
 bad('아침에 매운탕·장어·초밥·구운 고기 없음',m=>/매운탕|장어|초밥|삼겹|스테이크|튀김|치킨|까스/.test(m.n)||m.raw>=2,'am',400);
 bad('질환이 있을 때 튀김은 위에 없음',m=>m.oil>=3,'noon',15);
 set('','noon',{etc:{veg:true}});o.push(['채식에 고기·해산물 없음',true,recBy(MENU.map(m=>pair(m)),[]).filter(e=>/고기|닭|새우|생선|멸치|갈비|해물|굴(?!비)/.test(e.m.n)||e.m.meat).map(e=>e.m.n)]);
 set('','noon',{etc:{preg:true}});o.push(['임신 중 날음식 없음',true,recBy(MENU.map(m=>pair(m)),[]).filter(e=>e.sc>=70&&e.m.raw>=1).map(e=>e.m.n)]);
 for(const k of ['stress','joy'])for(const c of ['','dm','htn','gerd','gout','hf']){set(c,'am');st.mood=k;const L=condRecs(recBy(MENU.map(m=>pair(m)),[]),[k]);o.push(['아침 '+k+' '+(c||'질환 없음')+' 추천 10가지 이상 ('+L.length+')',true,L.length>=10?[]:[String(L.length)]])}
 // 컨디션마다 고를 것이 넉넉하고, 비슷한 메뉴가 줄지어 나오지 않는다. 지병이 있으면 몸에 안 맞는 것은 빠지므로 기준을 낮춘다
 for(const t of ['noon','eve','night'])for(const c of ['','dm','htn','gerd','gout','liver','immu']){const x=[];for(const [k] of [...BODY,...MOOD]){set(c,t);const md=MOOD.some(y=>y[0]===k);if(md)st.mood=k;else st.body=[k];const L=condRecs(recBy(MENU.map(m=>pair(m)),[]),[k]);if(L.length<(c?25:40))x.push(k+' '+L.length);
   for(const w of [/매운탕/,/죽$/,/스테이크/,/회덮밥/])if(L.slice(0,12).filter(e=>w.test(e.m.n)).length>5)x.push(k+' 비슷한 것 '+w);
   for(const e of L)if(e.pos.some(z=>/개운한 국물/.test(z))&&!['국물','면'].includes(e.m.cat))x.push(k+' 국물 아님 '+e.m.n)}o.push([t+' '+(c||'질환 없음')+' 컨디션별 추천이 넉넉함',true,x])}
 // 이름을 합친 메뉴도 검색된다
 for(const [q,w] of [['닭도리탕','닭볶음탕'],['자장밥','짜장밥'],['북어국','북엇국'],['삼겹살구이','삼겹살'],['소세지빵','소시지빵'],['모밀국수','메밀소바']]){const f=findMenu(q);o.push([q+' → '+w,true,f&&f.m.n===w?[]:[f?f.m.n:'없음']])}
 const dup=MENU.map(m=>m.n).filter((x,i,a)=>a.indexOf(x)!==i);o.push(['같은 이름 없음',true,dup]);
 o.push(['검색 전용 음식은 추천·분류 목록에 없음',true,[...evalAll().filter(e=>e.m.so).map(e=>e.m.n),...pkBase('cat','회').filter(m=>m.so).map(m=>m.n)]]);
 o.push(['술상 음식이 이름 그대로 검색됨',true,['치라시즈시','보쌈 / 수육','연어회','굴라시','쭈꾸미볶음'].filter(q=>(findMenu(q)||{}).how!=='exact')]);
 o.push(['넓은 낱말은 새 음식 하나로 판정하지 않음',true,['갈비','튀김','두부','치즈','오징어','묵은지','녹차'].filter(q=>(findMenu(q)||{m:{}}).m.so)]);
 o.push(['이름 겹침으로 잘못된 표시 없음',true,[['브라우니','raw'],['립아이 스테이크','cold'],['브레사올라 루콜라','caf']].filter(([n,k])=>byName(n)[k]).map(x=>x.join(' '))]);
 return o});
for(const [nm,has,x] of r)console.log((has&&!x.length?'ok ':'FAIL ')+nm+' '+x.slice(0,15).join(', '));
console.log((er.length?'FAIL ':'ok ')+'오류 없음 '+er.join());await b.close()})()
