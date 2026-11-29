const CACHE='ursinho-local-shell-v2';
const SHELL=['./','./index.html','./manifest.webmanifest','./icons/panda-180.png','./icons/panda-192.png','./icons/panda-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('ursinho-local-shell-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;if(req.mode==='navigate'){event.respondWith((async()=>{try{return await fetch(req);}catch{return (await caches.open(CACHE)).match('./index.html');}})());return;}if(SHELL.some(path=>new URL(path,self.registration.scope).href===req.url)){event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(req))||fetch(req);})());}});
