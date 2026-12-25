require('./env');
// 광범위 점검: 질환·약 최대 5개 무작위 조합 × 컨디션 2개 × 기분 × 끼니, 상위 30개. 규칙은 앱 태그가 아니라 식약처 수치·이름으로 따로 판정
const {chromium}=require('playwright'),fs=require('fs');(async()=>{let h=fs.readFileSync(ROOT+'/index.html','utf8').replace('function recList(all){',"window.__x={MENU,pair,st,evalAll,recList,inferMenu,getM,findMenu,fridgeState,drinkLine,notices,hidden,tipsFor,MEDS,COND,BODY,MOOD};\nfunction recList(all){");fs.writeFileSync('z.html',h);
const b=await chromium.launch();const job=async(seed,N)=>{const p=await b.newPage();await p.goto('file://'+OUT+'/z.html');return p.evaluate(([seed,N])=>{const {MENU,st,recList,evalAll,MEDS,COND,BODY,MOOD}=__x;let s=seed;const R=()=>(s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9|0,((s^s>>>13)>>>0)/4294967296),pick=(a,n)=>{const o=[];while(o.length<n){const x=a[Math.floor(R()*a.length)];if(!o.includes(x))o.push(x)}return o};
const V={},few={};let n=0,rows=0;const AL=['달걀','우유','밀','메밀','대두','땅콩','견과류','생선','갑각류','조개류'];
const bad=(k,m)=>{(V[k]=V[k]||{});V[k][m.n]=(V[k][m.n]||0)+1};const conds=COND.map(x=>x[0]),meds=MEDS.map(x=>x[0]),bodies=BODY.map(x=>x[0]),moods=['',...MOOD.map(x=>x[0])];
for(let i=0;i<N;i++){n++;const P=st.p={cond:{},meds:{},al:pick(AL,Math.floor(R()*3)),etc:{},until:{},drugs:[],conf:{}};pick(conds,Math.floor(R()*4)).forEach(k=>P.cond[k]=true);if(P.cond.ckd)delete P.cond.ckd_d;pick(meds,Math.floor(R()*4)).forEach(k=>P.meds[k]=true);if(R()<.12)P.etc.preg=true;if(R()<.1)P.etc.veg=true;st.body=pick(bodies,Math.floor(R()*3));st.mood=moods[Math.floor(R()*moods.length)];st.time=['am','noon','eve','night'][Math.floor(R()*4)];
 const r=recList(evalAll()).slice(0,30),c=P.cond,d=P.meds,B=new Set(st.body);if(r.length<5){const k=[...Object.keys(c),...Object.keys(d),...Object.keys(P.etc),...P.al].join('+');few[k]=r.length}
 for(const e of r){rows++;const m=e.m,N=m.nu||{},x=m.n;
  if(m.al.some(a=>P.al.includes(a)))bad('알레르기태그',m);
  if((c.dm||c.tg)&&N.sug>=20)bad('당',m);if(c.dm&&N.carb>=100&&e.sc>=75)bad('당뇨 탄수100+ 75점+',m);
  if((c.htn||c.hf||c.ckd||c.ckd_d||d.lith&&0)&&N.na>=1300)bad('나트륨',m);if((c.ckd||c.ckd_d)&&(N.k>=700||N.p>=450))bad('칼륨인',m);if((d.raas||d.ksp||d.bp_u||d.imsup)&&N.k>=700)bad('칼륨약',m);
  if(c.ckd&&N.pro>=30)bad('단백질',m);if(c.ldl&&N.sat>=10)bad('포화지방',m);
  if((c.immu||d.imsup||c.liver||P.etc.preg||c.ckd_d)&&/(^|[^덮냉])회($|덮밥|무침)|육회|초밥|게장|포케|연어롤|타르타르|물회/.test(x)&&!/유부|장어/.test(x))bad('날음식',m);
  if((d.warf)&&/시금치|부추|깻잎|쑥|미나리|시래기|우거지|케일|브로콜리|청국장|낫토|쌈밥|곤드레|취나물|아욱|근대/.test(x))bad('비타민K',m);
  if(d.maoi&&/치즈|홍어|젓|된장|고추장|간장|청국장|소시지|햄|살라미|피자|김치/.test(x))bad('티라민',m);
  if(/자몽/.test(x)&&(d.stat_sl||d.stat_a||d.stat_u||d.ccb_fn||d.ccb_am||d.bp_u||d.imsup))bad('자몽',m);
  if(c.rai&&/김밥|미역|다시마|새우|조개|굴|생선|고등어|갈치|멸치|달걀|계란|우유|치즈|찌개|국$|탕$/.test(x))bad('요오드',m);
  if(c.gout&&/곱창|내장|순대|멸치|명란|알탕|간전|정어리/.test(x))bad('퓨린',m);
  if(P.etc.veg&&(m.al.some(a=>/생선|갑각|조개/.test(a))||/고기|갈비|닭|오리|제육|삼겹|돈|육|햄|소시지|베이컨|만두|순대|족발|곱창|스테이크|커틀릿|탕수/.test(x)))bad('채식',m);
  if((c.gerd||B.has('indig'))&&/매운|짬뽕|떡볶이|제육|김치|비빔냉면|쫄면|튀김|후라이드|돈가스|깐풍|낙지볶음/.test(x))bad('자극·기름',m);
  if(B.has('indig')&&e.sc>=70&&(N.fat>=15||N.kcal>=700||/전$|튀김|탕수|라조기/.test(x)))bad('소화불량 기름진 음식 70+',m);
  if(st.time==='night'&&e.sc>=80&&(N.kcal>=700||N.fat>=25))bad('야식 고열량 80+',m);
  if(st.time==='am'&&i>=0&&e.sc>=75&&/삼겹|곱창|치킨|회$|족발|보쌈|구이$/.test(x)&&!/생선|고등어|갈치|조기|굴비|삼치|연어|꽁치|가자미/.test(x))bad('아침 부적절 75+',m);
  if(N.kcal&&N.kcal<100)bad('한끼 100kcal 미만',m);if(m.drink||m.side)bad('반찬음료',m);
  if(e.sc>=85&&N.na>=1300)bad('85점+인데 짠',m)}}
return {n,rows,V,few}},[seed,N])};
const rs=await Promise.all([1,2,3,4].map(k=>job(k*7919,500)));const V={};let n=0,rows=0,few={};for(const r of rs){n+=r.n;rows+=r.rows;Object.assign(few,r.few);for(const k in r.V)for(const x in r.V[k])(V[k]=V[k]||{})[x]=(V[k][x]||0)+r.V[k][x]}
console.log(n,'조합',rows,'추천');for(const k in V)console.log(k+':',Object.entries(V[k]).sort((a,b)=>b[1]-a[1]).slice(0,25).map(x=>x.join('×')).join(', '));console.log('추천 5개 미만',Object.keys(few).length,Object.entries(few).slice(0,8).map(x=>x.join('=')).join(' | '));await b.close()})()
