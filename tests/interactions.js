/* 약·질환 × 음식 조합표. 기대값: H 위험(점수 없음) · O 큰 주의(65점 이하, 추천 제외) · G 가벼운 주의(이유 표시) · N 약 때문에 붙는 주의 없음
   규칙을 고칠 때 이 표가 깨지면 출시하지 않는다. 표는 앱 규칙의 기준이며 의·약사 검토를 대신하지 않는다. */
require('./env');
const {chromium}=require('playwright'),fs=require('fs');
const T=`warf|망고 G,망고주스 G,생강차 G,자몽주스 O,자몽 O,자몽에이드 O,자몽차 O,자몽 샐러드 O,그레이프프루트 주스 O,크랜베리주스 O,크랜베리 O,홍삼 O,인삼차 O,홍삼액 O,낫토 O,청국장 O,청국장 정식 O,두부 청국장찌개 O,케일 녹즙 O,녹즙 O,시금치·케일 샐러드 O,삼계탕 G,맥주 H,소주 한 잔 H,와인 H,치맥 H,생막걸리 H,흰죽 N,콩나물국 G,두부부침 N
noac|자몽주스 G,맥주 H,시금치·케일 샐러드 N,흰죽 N
stat_sl|자몽주스 H,자몽 H,자몽 샐러드 H,자몽차 H,포멜로 H,흰죽 N,오렌지주스 N
stat_a|자몽주스 O,자몽에이드 O,흰죽 N
stat_u|자몽주스 H
stat_r|자몽주스 N
ccb_fn|자몽주스 H,자몽청 H,흰죽 N
ccb_am|자몽주스 O
bp_u|자몽주스 H,바나나 O,토마토주스 O
gfa|자몽주스 H,자몽쥬스 H,자몽 샐러드 H,흰죽 N
gfc|자몽주스 O,자몽 O,흰죽 N
imsup|자몽주스 H,모둠회 H,육회비빔밥 H,생굴 H,간장게장 정식 H,연어 포케 H,바나나 O,흰죽 N
raas|바나나 O,토마토주스 O,감자구이 O,코코넛워터 O,오렌지주스 O,쌀밥 N
ksp|바나나 O,과일주스 O,감자조림 N,쌀밥 N
maoi|숙성 치즈 플래터 H,명란젓 H,젓갈 H,홍어회 H,묵은지 H,맥주 H,청국장 H,청국장찌개 H,낫토 H,페퍼로니 피자 H,요거트 O,그릭요거트 볼 O,소간 채소볶음 O,피자 O,김치찌개 O,된장찌개 O,아메리카노 G,쌀밥 N
inh|숙성 치즈 플래터 O,참치회 O,고등어구이 정식 O,꽁치조림 O,명란젓 O,김치찌개 O,된장찌개 O,부대찌개 O,쌀밥 N
lith|아메리카노 G,에너지음료 G,쌀밥 N
levo|아메리카노 G,두유 G,우유 G,두부부침 N,녹차 G,자몽주스 G,쌀밥 N
abx|우유 O,그릭요거트 볼 O,숙성 치즈 플래터 O,아메리카노 G,쌀밥 N
theo|아메리카노 O,에너지음료 O,녹차 O,쌀밥 N
ldopa|소고기 등심구이 G,족발 G,쌀밥 N
iron|아메리카노 G,녹차 G,우유 G,쌀밥 N
fexo|오렌지주스 O,자몽주스 O,사과주스 O,과일주스 O,쌀밥 N
dig|감초차 O,쌀밥 N
hypo|맥주 H,쌀밥 N
sglt2|맥주 H,쌀밥 N
c:ckd|스타프루트 H,바나나 O,코코넛워터 O,토마토주스 O
c:ckd_d|스타프루트 H,과일주스 O,모둠회 O
c:gout|곱창구이 H,맥주 H,과일주스 O
c:gerd|아메리카노 O,탄산음료 O,떡볶이 O
c:liver|모둠회 H,생굴 H,와인 H
c:immu|모둠회 H,육회 H
c:rai|미역국 H,김밥 H
c:dm|탄산음료 O,과일주스 O
c:htn|라면 O,감초차 O
c:hf|라면 O,감초차 O`;
(async()=>{const h=fs.readFileSync(ROOT+'/index.html','utf8').replace('/* 시작: 새 버전',"window.__i={MENU,DRUG,MEDS,pair,st,findMenu,getM,recList,evalAll,reasons,addDrug,notices};\n/* 시작: 새 버전");fs.writeFileSync('zin.html',h);
const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('FAIL js',e.message));await p.goto('file://'+OUT+'/zin.html');
const r=await p.evaluate(T=>{const {MENU,DRUG,MEDS,pair,st,findMenu,getM,recList,evalAll,reasons}=__i,o=[];let n=0;
 const P=(k)=>{const c=k.startsWith('c:');return {cond:c?{[k.slice(2)]:true}:{},meds:c?{}:{[k]:true},al:[],etc:{},until:{},drugs:[],conf:{}}},Z={cond:{},meds:{},al:[],etc:{},until:{},drugs:[],conf:{}},ev=q=>{const f=findMenu(q);return pair(f?f.m:getM(q))};
 st.time='noon';st.body=[];st.mood='';
 for(const l of T.split('\n')){const [k,x]=l.split('|');for(const c of x.split(',')){n++;const q=c.slice(0,-2),w=c.slice(-1);st.p=P(k);const e=ev(q);st.p=Z;const base=new Set(ev(q).L.h.map(y=>y[1]));
   const extra=e.L.h.filter(y=>y[0]<0&&!base.has(y[1])),or=e.flags.some(f=>f.l==='h'&&f.lv==='orange'&&extra.some(y=>y[1]===f.why));
   const got=e.hard.length?'H':or?'O':extra.length?'G':'N',okk=got===w&&(w!=='O'||e.sc<=65);
   o.push((okk?'ok ':'FAIL ')+k+' × '+q+' = '+w+(okk?'':' (실제 '+got+' '+e.sc+' '+e.m.n+' '+extra.map(y=>y[1]).join('/')+')'))}}
 // 약을 먹는 사람에게 '걸리는 점 없음'만 보이면 안 되는 조합은 이유가 반드시 화면에 나온다
 st.p=P('warf');const e=ev('자몽주스');o.push((/출혈/.test(reasons(e,6,true).map(x=>x[2]).join())?'ok ':'FAIL ')+'와파린×자몽 이유 문장');o.push((reasons(e,3,false).some(x=>x[0]==='no')?'ok ':'FAIL ')+'이유를 가려도 주의 표시');
 // 사전의 모든 약은 등록된 기준으로만 이어진다
 const keys=new Set(MEDS.map(x=>x[0])),bad=DRUG.filter(d=>d.keys.some(k=>!keys.has(k)));o.push((bad.length?'FAIL ':'ok ')+'약 사전 기준 이름 '+bad.map(d=>d.ing));
 // 추천 목록에는 위험·큰 주의 음식이 없다
 for(const [k] of MEDS){st.p=P(k);const L=recList(evalAll()),x=L.filter(e=>e.hard.length||e.flags.some(f=>f.lv==='orange'));o.push((x.length||L.length<20?'FAIL ':'ok ')+k+' 추천 목록 안전 ('+L.length+')')}
 // 칼륨 소금 안내: 칼륨을 올릴 수 있는 약이나 콩팥병이면 고혈압·심부전을 고르지 않아도 나온다
 for(const [k,want] of [['raas',1],['ksp',1],['bp_u',1],['imsup',1],['c:ckd',1],['c:ckd_d',1],['ccb_am',0],['warf',0],['c:htn',0]]){st.p=P(k);const has=/칼륨 소금/.test(__i.notices());o.push((has===!!want?'ok ':'FAIL ')+k+' 칼륨 소금 안내 '+(want?'있음':'없음'))}
 // 성분을 모르는 약 + 자몽
 st.p={...Z,drugs:[{n:'모르는약',ing:'',unk:1}]};o.push((ev('자몽주스').sc<=65?'ok ':'FAIL ')+'모르는 약 × 자몽은 65점 이하');
 o.push((n>=100?'ok ':'FAIL ')+'조합 '+n+'개');return o},T);
console.log(r.join('\n'));await b.close()})()
