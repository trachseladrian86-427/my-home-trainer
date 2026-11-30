const CACHE='my-home-trainer-v6';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png',
 './images/kniebeugen.jpg','./images/liegestuetze.jpg','./images/ausfallschritte.jpg',
 './images/plank.jpg','./images/rueckenstrecker.jpg','./images/seitstuetz.jpg',\n './images/reverse-crunch.jpg','./images/pike-pushups.jpg','./images/glute-bridge.jpg','./images/dead-bug.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(x=>x!==CACHE).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
