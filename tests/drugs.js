require('./env');
const {run}=require('./lib');const H={p:{cond:{},meds:{},al:['갑각류'],etc:{},conf:{al:'set',meds:'none'}}};(async()=>{await Promise.all([
run('done',async({p,ok,w,T,S})=>{await S('q1');await p.click('.mine .mrow');await w();await S('q2');ok('done visible',await p.isVisible('[data-done]'));await p.fill('#pq-cond','고혈압');await p.click('#pl-cond [data-k="htn"]');await p.click('[data-done]');await w();ok('home',/오늘 뭐/.test(await T())&&!/고혈압/.test(await T()));
 await p.click('[data-nav="set"]');await w();ok('settings private',!/고혈압|갑각류/.test(await T()));await p.click('[data-nav="prof"]');await w();await p.click('[data-done]');await w();ok('via settings -> home',/오늘 뭐/.test(await T()));
 await p.fill('#q','라면');await p.press('#q','Enter');await w();const a=await p.$eval('.pk .ring b',e=>+e.textContent);await p.click('.mine .mrow');await w();await p.fill('#pq-cond','고혈압');await p.click('#pl-cond [data-k="htn"]');await p.click('[data-done]');await w();ok('back on result, rescored',a!==await p.$eval('.pk .ring b',e=>+e.textContent));
 await p.goBack();await w();ok('back home after',/오늘 뭐/.test(await T()))},H)])})()
