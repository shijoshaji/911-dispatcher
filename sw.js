const V="dispatch-v9",F=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F))));
self.addEventListener("fetch",e=>e.request.url.endsWith(".mp4")||e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
