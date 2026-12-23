const C='mc-v2',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','fonts/atkinson-next-latin.woff2','fonts/atkinson-next-latin-ext.woff2','fonts/noto-sans-devanagari.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request))));
