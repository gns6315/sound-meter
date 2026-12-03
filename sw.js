// 인터넷이 잠깐 끊겨도 열리도록 저장해 두기 (새 버전이 있으면 인터넷에서 먼저 받아요)
const C="sound-meter-v34";
const FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-180.png"];
self.addEventListener("install",e=>{ e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())); });
self.addEventListener("activate",e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET") return;
  // 브라우저에 저장된 옛 파일 말고 늘 서버에 새 버전이 있는지 물어봐요
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{ if(r.ok && new URL(e.request.url).origin===location.origin){ const cp=r.clone(); caches.open(C).then(c=>c.put(e.request,cp)); } return r; })
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))));
});
