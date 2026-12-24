// Blessing Store online: never cache HTML, Auth, API responses or customer data.
self.addEventListener("install",event=>event.waitUntil(self.skipWaiting()));
self.addEventListener("message",event=>{if(event.data?.type==="SKIP_WAITING")self.skipWaiting()});
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("blessing-data-")).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
