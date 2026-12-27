// 근거 자료 페이지: 적힌 판정이 앱과 같은지, 출처가 이어지는지, 앱에서 열고 돌아오는지
const {run}=require('./lib'),fs=require('fs'),{chromium}=require('playwright');
(async()=>{const W=fs.readFileSync(ROOT+'/sources.html','utf8'),T=fs.readFileSync(ROOT+'/tests/interactions.js','utf8').match(/const T=`([\s\S]*?)`/)[1];
const say=(l,v,x)=>console.log((v?'ok   ':'FAIL ')+l+(v?'':' '+(x||'')));
say('검수 안 받음 고지',/의사·약사의 검수를 받은 자료가 아닙니다/.test(W)&&/Not reviewed by a doctor or pharmacist/.test(W));
say('의료기기 아님 고지',/의료기기가 아니며/.test(W)&&/not a medical device/.test(W));
const miss=[...W.matchAll(/href="#(\w+)"/g)].map(m=>m[1]).filter(i=>!W.includes(`id="${i}"`));say('출처 번호가 모두 이어짐',!miss.length,miss.join());
const ex=[...W.matchAll(/href="(https?:[^"]+)"/g)].map(m=>m[1]);say('바깥 연결은 https',ex.length>50&&ex.every(u=>u.startsWith('https://')));
fs.writeFileSync('zsr.html',fs.readFileSync(ROOT+'/index.html','utf8').replace('/* 시작: 새 버전',"window.__i={pair,st,findMenu,getM};\n/* 시작: 새 버전"));
const b=await chromium.launch(),p=await b.newPage();await p.goto('file://'+OUT+'/zsr.html');
const rows=[...W.matchAll(/data-t="([^"]+)"/g)].map(m=>m[1].split('|'));
const r=await p.evaluate(rows=>{const {pair,st,findMenu,getM}=__i,Z=()=>({cond:{},meds:{},al:[],etc:{},until:{},drugs:[],conf:{}});st.body=[];st.mood='';
 return rows.map(([k,q,want,t])=>{st.time=t;const ev=()=>{const f=findMenu(q);return pair(f?f.m:getM(q))};st.p=Z();const B=new Set(ev().L.h.map(y=>y[1])),z=Z();if(k==='unk'||k==='ALL')z.drugs=[{n:'모르는약',ing:'',unk:1}];else z.meds={[k]:true};st.p=z;const e=ev(),x=e.L.h.filter(y=>y[0]<0&&!B.has(y[1]));
  const L=x.map(y=>e.flags.some(f=>f.l==='h'&&f.lv==='orange'&&f.why===y[1])?'O':'G');return [k,q,want,e.hard.length?'H':L.includes(want)?want:L.join()||'N']})},rows);
for(const [k,q,w,g] of r)say(`판정 같음 ${k} × ${q} = ${w}`,w===g,'앱 '+g);await b.close();
// 앱이 확인하는 조합의 판정이 페이지에도 있는지
const has=new Set(rows.map(x=>x[0]+x[2])),lack=[...new Set(T.split('\n').filter(l=>!l.startsWith('c:')).flatMap(l=>{const [k,x]=l.split('|');return x.split(',').map(c=>[c.slice(0,-2),k+c.slice(-1)]).filter(([q,i])=>!i.endsWith('N')&&!/맥주|소주|와인|치맥|막걸리/.test(q)&&!has.has(i)).map(x=>x[1]+' '+x[0])}))];say('앱의 약·음식 판정이 페이지에 모두 있음',!lack.length,lack.join());
await run('src',async({p,ok,w,T,S})=>{await p.click('[data-nav=set]');await w();await p.click('text=안전 안내와 출처');await w();await p.click('.srcl');await p.waitForSelector('.drug');ok('opens',/sources\.html$/.test(p.url()));
 ok('no side scroll',await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await S('src-top');
 await p.fill('#q','와파린');ok('search',await p.$$eval('.drug:not([hidden])',e=>e.length)===1);await S('src-warf',1);await p.fill('#q','아스피린');ok('not listed says ask',await p.isVisible('#none'));await p.fill('#q','');
 await p.click('#back');await w(900);ok('back to app',/index\.html/.test(p.url())&&await p.isVisible('#view'));await S('src-back')})})();
