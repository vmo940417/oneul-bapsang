// 오늘밥상 서비스워커: 앱 파일만 저장해 인터넷 없이도 열리게 한다. 사용자가 입력한 정보는 여기 담지 않는다.
// 앱 파일을 바꾸면 CACHE 번호와 index.html의 APP_VERSION을 함께 올린다
const CACHE="oneulbapsang-v62";
const SHELL=["./", "index.html", "install.html", "privacy.html", "sources.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "sc-user.png", "sc-fridge.png", "splash/bowl.webp", "splash/steam-1.webp", "splash/steam-2.webp", "howto/01-home.webp", "howto/02-result.webp", "howto/03-cat.webp", "howto/04-user.webp", "howto/05-prof.webp", "howto/06-fridge.webp", "howto/07-add.webp", "howto/08-share.webp", "howto/09-set.webp"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("oneulbapsang-")&&k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
// 새 버전이 바로 반영되도록 인터넷 먼저, 안 되면 저장해 둔 것
self.addEventListener("fetch",e=>{const url=new URL(e.request.url);if(e.request.method!=="GET"||url.origin!==location.origin)return;
  const saved=()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||(e.request.mode==="navigate"?caches.match("index.html"):undefined));
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return r}return saved().then(m=>m||r)}).catch(()=>saved().then(m=>m||Response.error())))});
