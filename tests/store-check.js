// 구글 플레이에 올리기 직전 점검: node tests/store-check.js [--live]
// 스토어 문안, 앱 안 고지, 근거 자료, 이미지가 빠지지 않았는지 본다. 실패가 하나라도 있으면 올리지 않는다.
// 오늘밥상과 오늘찻상이 같은 파일을 쓴다. 한쪽을 고치면 다른 쪽도 고친다.
const fs=require('fs'),path=require('path'),ROOT=path.resolve(__dirname,'..'),rd=f=>{try{return fs.readFileSync(path.join(ROOT,f),'utf8')}catch(e){return ''}};
const man=JSON.parse(rd('manifest.webmanifest')||'{}'),bap=/밥상/.test(man.name||''),slug=bap?'oneul-bapsang':'oneul-chatsang',BASE=`https://vmo940417.github.io/${slug}/`;
let bad=0,n=0;const ok=(l,v)=>{n++;if(!v)bad++;console.log((v?'통과 ':'실패 ')+l)};
const doc=rd('store/play-store.md'),sec=re=>{const m=doc.split(/^## /m).find(s=>re.test(s.split('\n')[0]));return m?m.split('\n').slice(1).join('\n').trim():''};
const name=sec(/앱 이름/),short=sec(/간단한 설명/),full=sec(/자세한 설명/),W=rd('sources.html'),app=rd('index.html')+rd('app.js'),sw=rd('sw.js');
ok(`앱 이름 30자 이내 (${name.length})`,name&&name.length<=30);ok(`간단한 설명 80자 이내 (${short.length})`,short&&short.length<=80);ok(`자세한 설명 4,000자 이내 (${full.length})`,full&&full.length<=4000);
const DEV=/의료기기가 아니며 질병을 진단, 치료, 완화, 예방하지 않습니다/,ASK=bap?/의사, 약사, 영양사와 상담하세요/:/의사, 약사와 상담하세요/;
ok('설명: 의료기기 아님',DEV.test(full));ok('설명 첫머리에도 의료기기 아님 (앞 500자)',DEV.test(full.slice(0,500)));ok('설명: 전문가와 상담',ASK.test(full));ok('설명: 약을 끊거나 바꾸지 말 것',/약을 끊거나 바꾸지 마세요/.test(full));ok('설명: 의사·약사 검수를 받지 않음',/의사·약사의 검수를 받(?:지 않|은 자료는 아)/.test(full));ok('설명: 근거 자료 안내',/안전 안내와 출처/.test(full));ok('설명: 119 안내',/119/.test(full));
ok('설명: 치료·예방 효과를 내세우지 않음',!/(치료|예방|완치|개선)(?:해 ?(?:줘|드)|에 (?:효과|좋)|효과)/.test(full));
ok('앱 안: 의료기기 아님',/의료기기가 아니며/.test(app));ok('앱 안: 의사·약사와 상담',/의사[·, ]+약사/.test(app)&&/상담/.test(app));ok('앱 안: 근거 자료로 가는 길',/href="sources\.html"/.test(app));
ok('근거 자료: 의료기기 아님 (한국어·영어)',/의료기기가 아니며/.test(W)&&/not a medical device/.test(W));ok('근거 자료: 검수 안 받음 (한국어·영어)',/의사·약사의 검수를 받은 자료가 아닙니다/.test(W)&&/Not reviewed by a doctor or pharmacist/.test(W));
const src=(W.match(/<ol class="src">[\s\S]*?<\/ol>/)||[''])[0],items=src.split('<li').slice(1);ok(`근거 자료: 출처 ${items.length}개 모두 주소와 확인 정도가 있음`,items.length>=30&&items.every(s=>/href="https:/.test(s)&&/class="ev">[^<]+</.test(s)));
ok('근거 자료 확인한 지 1년이 안 됨',(()=>{const m=W.match(/확인한 날 (\d+)년 (\d+)월 (\d+)일/);return m&&Date.now()-new Date(+m[1],m[2]-1,+m[3])<365*864e5})());
ok('오프라인 저장에 개인정보처리방침·근거 자료 포함',/privacy\.html/.test(sw)&&/sources\.html/.test(sw));ok('개인정보처리방침',/개인정보처리방침/.test(rd('privacy.html')));ok('문안에 심사 답변용 근거 주소',doc.includes(BASE+'sources.html'));
const size=f=>{try{const b=fs.readFileSync(path.join(ROOT,f));return b.readUInt32BE(16)+'x'+b.readUInt32BE(20)}catch(e){return '없음'}},I=bap?['store/images/icon-512.png','store/images/feature.png','store/images/screen-']:['icon-512.png','store/feature-1024x500.png','store/phone-'];
ok('아이콘 512×512',size(I[0])==='512x512');ok('대표 이미지 1024×500',size(I[1])==='1024x500');let k=0;while(size(I[2]+(k+1)+'.png')==='1080x1920')k++;ok(`휴대폰 화면 1080×1920 ${k}장 (4장 이상)`,k>=4);
(async()=>{if(process.argv.includes('--live'))for(const f of ['index.html','sources.html','privacy.html']){let t='';try{t=await (await fetch(BASE+f+'?t='+Date.now())).text()}catch(e){}ok('공개 주소가 저장소와 같음: '+f,t===rd(f))}
 if(process.argv.includes('--live')){const L=[...new Set([...src.matchAll(/href="(https:[^"]+)"/g)].map(m=>m[1].replace(/&amp;/g,'&')))],dead=[];let shut=0;await Promise.all(L.map(async u=>{try{const r=await fetch(u,{signal:AbortSignal.timeout(15000),headers:{'user-agent':'Mozilla/5.0'}});if(r.status===404||r.status===410)dead.push(u);else if(!r.ok)shut++}catch(e){shut++}}));ok(`출처 주소 ${L.length}개 중 없어진 주소 없음 (열어 보지 못한 곳 ${shut}개는 직접 확인) `+dead.join(' '),!dead.length)}
 const todo=doc.split('\n').filter(l=>/\[ \]/.test(l)&&!/표시는/.test(l)).map(l=>l.replace(/^[-|\s]*/,'').slice(0,110));console.log(`\n사람이 직접 확인할 것 ${todo.length}가지`);todo.forEach(l=>console.log(' '+l));
 console.log(`\n통과 ${n-bad}, 실패 ${bad}`+(bad?' → 아직 올리면 안 됩니다':''));process.exit(bad?1:0)})();
