const C='daybreak-1',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','figtree-latin-wght-normal.woff2','figtree-latin-ext-wght-normal.woff2','gabarito-latin-wght-normal.woff2','gabarito-latin-ext-wght-normal.woff2'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('daybreak-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Opens instantly from the saved copy, and refreshes that copy in the background.
addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;const k=q.mode==='navigate'?'./':q;const net=fetch(q).then(async r=>{if(r.ok&&!r.redirected)(await caches.open(C)).put(k,r.clone());return r});e.respondWith(caches.match(k).then(h=>h||net));e.waitUntil(net.catch(()=>{}))});
