require('./env');
const fs=require('fs');const {chromium}=require('playwright');(async()=>{const s=fs.readFileSync(ROOT+'/index.html','utf8').replace('/* 시작: 새 버전','window.__x={MENU,pair,st,recList,evalAll,inferMenu};\n/* 시작: 새 버전');fs.writeFileSync('dbg3.html',s);
const b=await chromium.launch();const p=await b.newPage();const er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+OUT+'/dbg3.html');
console.log(await p.evaluate(()=>{const {MENU,st,recList,evalAll}=__x;const out=[];const base=()=>{st.p={cond:{},meds:{},al:[],etc:{},until:{},drugs:[],conf:{al:'none',meds:'none'}};st.body=[];st.mood='';st.time='eve';st.mode=[];st.fb={}};
const run=(l,f,n=22)=>{base();f(st);const r=recList(evalAll()).slice(0,n);out.push('['+l+'] '+r.map(e=>e.m.n+e.sc+(e.m.nu?`(${e.m.nu.kcal}k,Na${e.m.nu.na},s${e.m.nu.sug},c${e.m.nu.carb},f${e.m.nu.fat},p${e.m.nu.pro},K${e.m.nu.k})`:'')).join(' '))};
for(const t of ['am','noon','eve','night'])run('없음 '+t,s=>s.time=t);
for(const c of ['dm','htn','ldl','tg','gout','gerd','ckd','ckd_d','hf','liver','immu','rai'])run(c,s=>s.p.cond[c]=true);
for(const m of ['warf','maoi','raas'])run(m,s=>s.p.meds[m]=true);
run('preg',s=>s.p.etc.preg=true);run('veg',s=>s.p.etc.veg=true);
for(const b of ['hang','cold','indig','drain','sleep','gym','period','noap'])run(b,s=>s.body=[b]);
for(const m of ['stress','down','joy','tired','comfort'])run(m,s=>s.mood=m);
return out.join('\n')}),er);await b.close()})()
