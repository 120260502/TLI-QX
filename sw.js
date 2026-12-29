const C='tliqx-21',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tliqx-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;const nav=r.mode==='navigate';
e.respondWith((nav?fetch(r.url,{cache:'no-cache'}):fetch(r,{cache:'no-cache'})).then(async x=>{if(x.ok)(await caches.open(C)).put(nav?'./':r,x.clone());return x}).catch(async()=>(await caches.match(nav?'./':r))||Response.error()))});
