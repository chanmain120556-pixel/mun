// 인터넷이 되면 새 것을, 안 되거나 3초 넘게 느리면 저장해 둔 것을 쓴다. 판 69899eb7
const F=['./','cards.enc','start.enc','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open('v1').then(c=>c.addAll(F.map(f=>new Request(f,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||e.request.url.includes('v.txt')||new URL(e.request.url).origin!==location.origin)return;
  const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open('v1').then(k=>k.put(e.request,c)))}return r}),old=()=>caches.match(e.request,{ignoreSearch:true});
  e.respondWith(Promise.race([net.catch(()=>null),new Promise(r=>setTimeout(r,3000,null))]).then(async r=>r||await old()||net));
});
