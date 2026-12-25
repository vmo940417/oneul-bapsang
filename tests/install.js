require('./env');
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');const D=ROOT;
const T={'.html':'text/html;charset=utf-8','.js':'text/javascript','.webmanifest':'application/manifest+json','.png':'image/png','.webp':'image/webp'};
(async()=>{const srv=http.createServer((q,r)=>{let u=q.url.split(/[?#]/)[0];if(u.endsWith('/'))u+='index.html';const f=path.join(D,u);if(!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('content-type',T[path.extname(f)]||'application/octet-stream');r.end(fs.readFileSync(f))}).listen(0,'127.0.0.1');await new Promise(r=>srv.on('listening',r));const U=`http://127.0.0.1:${srv.address().port}/index.html`;
const ok=(l,v)=>console.log((v?'ok   ':'FAIL ')+l+(v?'':' '+JSON.stringify(v)));const b=await chromium.launch();
const mk=async(o={},human)=>{const c=await b.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,...o});await c.route('https://cdn.jsdelivr.net/**',r=>r.abort());if(human)await c.addInitScript(()=>Object.defineProperty(Navigator.prototype,'webdriver',{get:()=>false}));const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));p.setDefaultTimeout(8000);return [c,p]};
try{
 let [c,p]=await mk({},1);await p.goto(U);await p.waitForTimeout(1300);ok('splash up',!!(await p.$('#splash')));await p.screenshot({path:'sp1.png'});await p.waitForTimeout(1200);await p.screenshot({path:'sp2.png'});await p.waitForTimeout(1600);ok('splash gone',!(await p.$('#splash')));await p.reload();await p.waitForTimeout(200);ok('once per session',!(await p.$('#splash')));
 const s=await c.newCDPSession(p),m=await s.send('Page.getAppManifest');ok('manifest errors '+JSON.stringify(m.errors),!m.errors.length&&m.url.endsWith('manifest.webmanifest'));
 const inst=await s.send('Page.getInstallabilityErrors');ok('installable '+JSON.stringify(inst.installabilityErrors),!inst.installabilityErrors.filter(e=>e.errorId!=='in-incognito').length);
 await p.evaluate(()=>navigator.serviceWorker.ready);await p.reload();await p.waitForTimeout(500);ok('sw controls',await p.evaluate(()=>!!navigator.serviceWorker.controller));
 ok('cached all',await p.evaluate(async n=>(await (await caches.open(n)).keys()).length>=18,require('fs').readFileSync(ROOT+'/sw.js','utf8').match(/CACHE="([^"]+)/)[1]));
 await new Promise(r=>{srv.closeAllConnections();srv.close(r)});await p.reload();await p.waitForTimeout(600);ok('opens offline',/음식 먼저/.test(await p.$eval('body',e=>e.innerText)));ok('offline privacy',(await p.goto(U.replace('index','privacy'))).ok());ok('no errors '+p.errs,!p.errs.length);await c.close();
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));const V=`http://127.0.0.1:${srv.address().port}/index.html`;
 for(const [h,w] of [['user','지금 어떠세요'],['fridge','냉장고']]){[c,p]=await mk({serviceWorkers:'block'});await p.goto(V+'#t='+h);await p.waitForSelector('#view h1');ok('shortcut '+h,(await p.$eval('#view h1',e=>e.innerText)).includes(w)&&!p.url().includes('#t='));await c.close()}
 [c,p]=await mk({serviceWorkers:'block'},1);await p.goto(V);await p.waitForTimeout(300);await p.click('#splash');await p.waitForTimeout(600);ok('tap skips',!(await p.$('#splash')));await c.close();
 [c,p]=await mk({serviceWorkers:'block',colorScheme:'dark'});await p.goto(V);await p.waitForSelector('#view .top');ok('theme colour follows dark',await p.$eval('meta[name=theme-color]',e=>e.content)==='rgb(16, 20, 11)');
 ok('default style',await p.evaluate(()=>document.documentElement.dataset.style)==='sprout');
 for(const [u,w] of [[{style:'forest'},'sprout'],[{style:'forest',v:2},'forest'],[{style:'wine'},'wine']]){await p.evaluate(u=>localStorage.setItem('oneulsiktak.v1',JSON.stringify({ob:'skip',ui:u})),u);await p.reload();await p.waitForSelector('#view .top');ok('saved style '+JSON.stringify(u)+'→'+w,await p.evaluate(()=>document.documentElement.dataset.style)===w)}
 await c.close();
}catch(e){console.log('FAIL '+e.message.slice(0,400))}srv.closeAllConnections();srv.close();await b.close()})()
