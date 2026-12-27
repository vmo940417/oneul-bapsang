require('../env');
// 스토어용 화면 사진 6장(1080x1920)과 대표 이미지(1024x500) 만들기: node tests/tools/store.js (howto.sh를 먼저 돌려 글꼴을 받아 둔다)
const {chromium}=require('playwright'),fs=require('fs');const P=OUT+'/pret/package/dist/web/variable/',D=ROOT+'/store/images/';
const b64=f=>'data:image/webp;base64,'+fs.readFileSync(f).toString('base64');
(async()=>{fs.mkdirSync(D,{recursive:true});const b=await chromium.launch();
const ctx=async(w,h,s)=>{const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:s,isMobile:true,hasTouch:true,colorScheme:'light'});
 await c.route('https://cdn.jsdelivr.net/**',r=>{const q=P+r.request().url().split('/variable/')[1].replace('.min.css','.css');return fs.existsSync(q)?r.fulfill({body:fs.readFileSync(q),headers:{'access-control-allow-origin':'*','content-type':/css$/.test(q)?'text/css':'font/woff2'}}):r.abort()});return c};
const CSS='<meta charset="utf-8"><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"><style>*{box-sizing:border-box;margin:0}body{font-family:"Pretendard Variable";word-break:keep-all;overflow:hidden}</style>';
const F=[['두부',3],['달걀',9],['애호박',4],['양파',10],['김치',20],['돼지고기',2],['대파',6]].map(([n,d],i)=>({id:'x'+i,n,z:'r',t:'ing',d:new Date(Date.parse('2026-12-26')+d*864e5).toISOString().slice(0,10)}));
const H={cond:{htn:true},al:['갑각류'],conf:{al:'some',meds:'none'}};
const go=async(n,title,seed,steps)=>{const p=await (await ctx(400,612,2.4)).newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>console.log('ERR',n,e.message));await p.clock.setFixedTime(new Date('2026-12-26T12:10:00'));
 await p.goto('file://'+ROOT+'/index.html');await p.evaluate(s=>localStorage.setItem('oneulsiktak.v1',JSON.stringify(s)),Object.assign({ack:1,ob:'skip',exp:{on:false,days:2},day:'2026-12-26',p:{conf:{al:'none',meds:'none'}}},seed));await p.reload();await p.waitForSelector('#view .top');await p.waitForTimeout(400);
 await steps(p);await p.waitForTimeout(500);await p.evaluate(()=>document.fonts.ready);const img='data:image/png;base64,'+(await p.screenshot()).toString('base64');
 const q=await (await ctx(1080,1920,1)).newPage();await q.goto('file://'+ROOT+'/privacy.html');await q.setContent(CSS+`<body style="width:1080px;height:1920px;background:#7fb23c"><h1 style="height:391px;display:grid;place-items:center;text-align:center;color:#fff;font-size:72px;line-height:1.3;font-weight:800;white-space:pre-line;text-shadow:0 2px 10px #2c581366">${title}</h1><img src="${img}" style="display:block;margin:0 auto;width:960px;height:1469px;border-radius:48px 48px 0 0;box-shadow:0 0 60px #1e3f0d55">`);
 await q.evaluate(()=>document.fonts.ready);await q.waitForTimeout(300);await q.screenshot({path:D+n+'.png'})};
const top=(p,s,d=16)=>p.evaluate(([s,d])=>scrollTo(0,document.querySelector(s).getBoundingClientRect().top+scrollY-d),[s,d]);
await Promise.all([
 go('screen-1','오늘 뭐 먹지?\n음식부터 찾아보세요',{},async p=>{}),
 go('screen-2','점수와 이유를\n한눈에',{p:H},async p=>{await p.fill('#q','비빔밥');await p.press('#q','Enter');await p.waitForTimeout(400);await top(p,'#pk')}),
 go('screen-3','지금 컨디션에\n어울리는 한 끼',{view:'user',p:H,body:['cold']},async p=>{await top(p,'#fwhy',56)}),
 go('screen-4','알레르기·복용 약까지\n함께 확인해요',{p:H},async p=>{await p.click('[data-nav=set]');await p.click('[data-nav=prof]')}),
 go('screen-5','냉장고 재료로\n만들 수 있는 메뉴',{view:'fridge',fridge:F},async p=>{}),
 go('screen-6','종류나 상황으로\n골라 보세요',{},async p=>{await p.click('#catb')}),
 (async()=>{const q=await (await ctx(1024,500,1)).newPage();await q.goto('file://'+ROOT+'/privacy.html');await q.setContent(CSS+`<body style="width:1024px;height:500px;background:#7fb23c;position:relative"><div style="position:absolute;left:72px;top:128px;color:#fff"><div style="font-size:104px;font-weight:800;letter-spacing:-3px;line-height:1.15">오늘밥상</div><div style="font-size:38px;font-weight:600;margin-top:18px;line-height:1.4">내 상태에 맞는 음식을<br>점수로 골라 보세요</div></div><img src="${b64(ROOT+'/splash/bowl.webp')}" style="position:absolute;right:0;top:0;width:480px;height:500px;object-fit:cover;object-position:50% 100%;-webkit-mask:linear-gradient(90deg,transparent,#000 90px)">`);await q.evaluate(()=>document.fonts.ready);await q.waitForTimeout(300);await q.screenshot({path:D+'feature.png'})})()
]);await b.close()})().catch(e=>{console.error(e);process.exit(1)})
