const C="fryday-58986ce2d0",A=["./","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","intro-kepek.js"];
addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:"reload"})))).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("fryday-")&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request.mode==="navigate"?"./":e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
