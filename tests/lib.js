require('./env');
const {chromium}=require('playwright');
exports.run=async(name,fn,seed,vp)=>{const b=await chromium.launch();const c=await b.newContext({viewport:vp||{width:390,height:844},hasTouch:true,isMobile:true});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.setDefaultTimeout(12000);
const U='file://'+ROOT+'/index.html';await p.goto(U);if(seed!==null){await p.evaluate(s=>localStorage.setItem('oneulsiktak.v1',JSON.stringify(s)),Object.assign({ack:1,ob:'skip',view:'food',p:{cond:{},meds:{},al:[],etc:{},conf:{al:'none',meds:'none'}}},seed));await p.reload()}await p.waitForTimeout(500);if(seed===null&&name!=='ack')await p.click('#ackb');
const ok=(l,v)=>console.log((v?'ok   ':'FAIL ')+name+': '+l+(v?'':' '+JSON.stringify(v)));const w=(ms=250)=>p.waitForTimeout(ms);const T=()=>p.$eval('#view',e=>e.innerText);const S=(n,f)=>p.screenshot({path:n+'.png',fullPage:!!f});
try{await fn({p,ok,w,T,S})}catch(e){console.log('FAIL '+name+' threw '+e.message.split('\n').slice(0,4).join(' | '))}ok('no page errors '+errs.join(';'),!errs.length);await b.close()};
