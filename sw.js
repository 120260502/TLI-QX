const C='tliqx-28',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
// 換版時，把還停在舊版的畫面直接換成新版
self.addEventListener('activate',e=>e.waitUntil((async()=>{const old=(await caches.keys()).filter(x=>x.startsWith('tliqx-')&&x!==C);await Promise.all(old.map(x=>caches.delete(x)));await clients.claim();
if(old.length)for(const c of await clients.matchAll({type:'window'}))c.navigate(c.url.split('#')[0]).catch(()=>{})})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;const nav=r.mode==='navigate';
e.respondWith((nav?fetch(r.url,{cache:'no-cache'}):fetch(r,{cache:'no-cache'})).then(async x=>{if(x.ok)(await caches.open(C)).put(nav?'./':r,x.clone());return x}).catch(async()=>(await caches.match(nav?'./':r))||Response.error()))});
