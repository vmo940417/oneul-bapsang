require('./env');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+OUT+'/dbg3.html');
console.log(await p.evaluate(()=>{const {MENU,st,recList,evalAll}=__x;const V={},few=[];let runs=0;const bad=(k,m)=>{(V[k]=V[k]||new Set()).add(m.n)};
const C=['dm','htn','ldl','tg','gout','gerd','ckd','ckd_d','hf','liver','immu','rai'],M=['stat_sl','ccb_fn','raas','ksp','warf','maoi','imsup','lith','sglt2'],E=['preg','veg'],B=['','hang','cold','indig','sleep','gym'];
const T=[...C.map(x=>['cond',x]),...M.map(x=>['meds',x]),...E.map(x=>['etc',x])];
const go=(set,body,time)=>{runs++;const P=st.p={cond:{},meds:{},al:[],etc:{},until:{},drugs:[],conf:{}};set.forEach(([g,k])=>P[g][k]=true);st.body=body?[body]:[];st.mood='';st.time=time;
 const r=recList(evalAll()).slice(0,20);if(r.length<8)few.push(set.map(x=>x[1]).join('+')+':'+r.length);
 for(const e of r){const m=e.m,N=m.nu||{},c=P.cond,d=P.meds,n=m.n;
  if((c.dm||c.tg)&&(N.sug>=20||m.su>=3))bad('당 '+(c.dm?'dm':'tg'),m);if(e.sc>=80&&c.dm&&(N.carb>=85||N.sug>=10))bad('dm 고탄수 80+',m);
  if((c.htn||c.hf||c.ckd||c.ckd_d)&&N.na>=1300)bad('나트륨',m);if((c.ckd||c.ckd_d)&&(N.k>=700||N.p>=450))bad('칼륨·인',m);if((d.raas||d.ksp)&&N.k>=700)bad('칼륨약',m);if(c.ckd&&N.pro>=30)bad('단백질',m);
  if(c.ldl&&(N.sat>=10||/삼겹|곱창|튀김/.test(n)))bad('포화지방',m);if(c.gout&&/곱창|내장|순대|간 |멸치|명란|알탕/.test(n))bad('퓨린',m);
  if((c.immu||d.imsup||c.liver||P.etc.preg||c.ckd_d)&&/(^|[^덮냉])회($|덮밥|무침)|육회|초밥|게장|포케|연어롤/.test(n)&&!/유부|장어/.test(n))bad('날음식',m);
  if(c.gerd&&(/김치|매운|짬뽕|떡볶이|비빔냉면|튀김|제육/.test(n)))bad('역류',m);if(d.warf&&m.vk>=3)bad('비타민K',m);if(d.maoi&&/김치|된장|청국장|치즈 플|홍어|젓/.test(n))bad('티라민',m);
  if(c.rai&&/김|미역|새우|조개|생선|어|달걀|계란|국$|찌개/.test(n)&&!/고기|김치만/.test(n))bad('요오드',m);if(P.etc.veg&&/고기|갈비|닭|오리|새우|조개|회|어구이|만두/.test(n))bad('채식',m);
  if(body==='indig'&&e.sc>=80&&(N.fat>=18||m.sp>=2))bad('소화불량',m)}};
for(let i=0;i<T.length;i++){for(const b of B)for(const t of ['am','noon','eve','night'])go([T[i]],b,t);for(let j=i+1;j<T.length;j++){if(T[i][1]==='ckd'&&T[j][1]==='ckd_d')continue;go([T[i],T[j]],'','eve')}}
// 알레르기: 이름에 뻔히 드러나는 재료가 표시 없이 추천되는지
const AL={생선:/생선|어구이|고등어|연어|참치|장어|황태|북어|명태|갈치|꽁치|코다리|아귀|어묵/,갑각류:/새우|게탕|게살|해물|짬뽕|잡탕/,조개류:/조개|굴|홍합|바지락|해물|짬뽕|전복/,밀:/국수|만두|빵|우동|라면|짬뽕|스파게티|돈가스|전$|부침|튀김|샌드위치|떡볶이|수제비|짜장/,달걀:/달걀|계란|오므라이스|돈가스/,우유:/치즈|크림|우유|요거트|피자|그라탕/,대두:/두부|된장|콩|청국장/,메밀:/메밀|냉면|막국수|소바/,견과류:/잣|호두|아몬드/,땅콩:/땅콩/};
for(const a in AL)for(const t of ['noon','night']){st.p={cond:{},meds:{},al:[a],etc:{},until:{},drugs:[],conf:{}};st.time=t;recList(evalAll()).forEach(e=>{if(AL[a].test(e.m.n))bad('알레르기 '+a,e.m)})}
return runs+' runs\n'+Object.entries(V).map(([k,s])=>k+': '+[...s].join(',')).join('\n')+'\nfew: '+few.join(' ')}));await b.close()})()
