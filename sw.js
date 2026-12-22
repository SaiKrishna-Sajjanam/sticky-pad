// Keeps a copy of the page so it opens without internet. Notes never pass through here.
const C='pad-7';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','config.js?v=2'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const key=u.pathname===new URL('./',self.registration.scope).pathname?'./':e.request;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,x)))}return r}).catch(()=>caches.match(key).then(r=>r||Response.error())))});
