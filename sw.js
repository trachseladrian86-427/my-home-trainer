const CACHE='my-home-trainer-v8-cooldown';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png',
 './images/kniebeugen.jpg','./images/liegestuetze.jpg','./images/ausfallschritte.jpg',
 './images/plank.jpg','./images/rueckenstrecker.jpg','./images/seitstuetz.jpg',
 './images/reverse-crunch.jpg','./images/pike-pushups.jpg','./images/glute-bridge.jpg','./images/dead-bug.jpg','./images/aufwaermen.jpg','./images/abschluss.jpg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('my-home-trainer-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET') return;
 const url=new URL(request.url);
 if(request.mode==='navigate'||url.pathname.endsWith('/index.html')){
  event.respondWith(fetch(request).then(response=>{const copy=response.clone();caches.open(CACHE).then(cache=>cache.put('./index.html',copy));return response;}).catch(()=>caches.match('./index.html')));
  return;
 }
 event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{if(response.ok&&url.origin===location.origin){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy));}return response;})));
});
