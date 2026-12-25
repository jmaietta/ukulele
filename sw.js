// Change VERSION whenever a sound, font or icon changes, so devices fetch it again.
const VERSION='ukulele-v1';
const FILES=['./','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png',
  ...['fredoka-600','nunito-400','nunito-700','nunito-800'].map(f=>`fonts/${f}.woff2`),
  ...[60,62,64,65,67,69,71,72].map(n=>`sounds/${n}.mp3`)];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));
});

// Only remove this app's old copies: other sites on the same github.io address share this storage.
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ukulele-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith((async()=>{
    const c=await caches.open(VERSION);
    if(e.request.mode==='navigate'){ // the page: newest version when online, saved copy when not
      try{const r=await fetch(e.request);if(r.ok)e.waitUntil(c.put('./',r.clone()));return r}
      catch{return await c.match('./')||Response.error()}
    }
    return await c.match(e.request)||fetch(e.request); // sounds, fonts, icons: saved copy first
  })());
});
