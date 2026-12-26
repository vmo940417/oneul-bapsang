/* 내 건강 먼저 추천: 건강 정보가 먼저, 그다음 고른 컨디션에 도움이 되는 음식인지 모든 조합으로 확인 */
require('./env');
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const h=fs.readFileSync(ROOT+'/index.html','utf8').replace('function recList(all){',"window.__y={MENU,pair,st,COND,BODY,MOOD,recBy,condRecs,helps};\nfunction recList(all){");fs.writeFileSync('zcr.html',h);const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('FAIL js',e.message));await p.goto('file://'+OUT+'/zcr.html');
const r=await p.evaluate(()=>{const {MENU,pair,st,COND,BODY,MOOD,recBy,condRecs}=__y,o=[],bad=[],few=[],top={};let n=0;const K=[...BODY,...MOOD].map(x=>x[0]),mood=k=>MOOD.some(x=>x[0]===k);
 const set=ks=>{st.body=ks.filter(k=>!mood(k));st.mood=ks.find(mood)||''};
 for(const c of ['',...COND.map(x=>x[0])])for(const al of [[],['갑각류','우유','달걀']])for(const t of ['am','noon','eve','night'])for(const k of K){n++;st.p={cond:c?{[c]:true}:{},meds:{},al,etc:{},until:{},drugs:[],conf:{}};st.time=t;st.mode=['d'];set([k]);
  const L=condRecs(recBy(MENU.map(m=>pair(m)),[]),[k]);if(!c&&!al.length&&t==='noon')top[k]=L.slice(0,6).map(e=>e.m.n+' '+e.sc).join(', ')+' ('+L.length+')';if(L.length<3)few.push([c,al.length,t,k,L.length].join('/'));
  for(const e of L.slice(0,15)){const full=pair(e.m);if(full.hard.length||full.sc<70||full.sc!==e.sc||full.flags.some(f=>f.lv==='orange'))bad.push([c,k,e.m.n,full.sc].join('/'));if(['hang','cold','indig','drain','sleep','period'].includes(k)&&e.m.raw>=2)bad.push('raw '+k+' '+e.m.n);if(k==='cold'&&/햄|소시지|베이컨/.test(e.m.n)&&!e.m.warm)bad.push('ham '+e.m.n);if(!full.L[mood(k)?'m':'b'].some(x=>x[0]>=3))bad.push('no reason '+k+' '+e.m.n)}}
 // 다른 컨디션에 나쁜 음식은 하나만 골라 봐도 나오지 않는다
 set(['drain','indig']);st.p={cond:{},meds:{},al:[],etc:{},until:{},drugs:[],conf:{}};st.time='noon';for(const e of condRecs(recBy(MENU.map(m=>pair(m)),[]),['drain']).slice(0,15))if(pair(e.m).flags.some(f=>f.lv==='orange'))bad.push('drain vs indig '+e.m.n);
 return {n,bad,few,top}});
console.log((r.bad.length?'FAIL ':'ok ')+'safe and with a reason, '+r.n+' states '+r.bad.slice(0,8).join(' | '));for(const k in r.top)console.log(k,'→',r.top[k]);console.log('few',r.few.length,r.few.slice(0,12).join(' '));await b.close()})()
