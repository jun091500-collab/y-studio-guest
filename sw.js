const PREFIX='y-studio-guest-'+self.registration.scope+'-';
const CACHE=PREFIX+'rc10-77f4b61b185e';
const URLS=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
const INDEX=new URL('./index.html',self.registration.scope).href;
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(URLS.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'})));await self.skipWaiting();})());});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const key of await caches.keys()){if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);}await self.clients.claim();})());});
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
if(r.mode==='navigate'&&(u.pathname===new URL(self.registration.scope).pathname||u.pathname===new URL(INDEX).pathname)){event.respondWith((async()=>{try{const response=await fetch(r,{cache:'no-cache'});if(response.ok)return response;}catch{}return (await caches.open(CACHE)).match(INDEX).then(x=>x||Response.error());})());return;}
if(URLS.some(p=>new URL(p,self.registration.scope).href===u.href)){event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(r))||fetch(r);})());}
});
