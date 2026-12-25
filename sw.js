const P='kerstbingo-',C=P+'v7',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png','Kerstbingo-kaarten.pdf','Kerstbingo-kaarten-2.pdf','Muziekbingo-kaarten-3.pdf','Muziekbingo-kaarten-4.pdf','Muziekbingo-kaarten-5.pdf'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// Alleen eigen bestanden en lettertypen; Spotify gaat altijd rechtstreeks. Adressen met ?code= worden niet bewaard.
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),own=u.origin===location.origin,font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(e.request.method!=='GET'||!(own||font))return;
  e.respondWith(fetch(e.request).then(r=>{if((r.ok||r.type==='opaque')&&!(own&&u.search)){const k=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(e.request,k)))}return r}).catch(async()=>await caches.match(e.request,{ignoreSearch:own})||Response.error()));
});
