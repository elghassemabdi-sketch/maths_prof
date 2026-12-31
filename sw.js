// maths_prof 9.8 : s'ouvre tout de suite avec la copie du telephone, se met a jour en arriere-plan
const C='maths_prof-10.11',L=['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png', 'readex-arabic.woff2', 'readex-latin.woff2', 'stix-normal.woff2', 'stix-italic.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(L.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('maths_prof-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(/\.mp4$/.test(new URL(r.url).pathname))return;
 if(/\.pdf$/.test(new URL(r.url).pathname)&&r.mode==='navigate')return;
 if(r.mode==='navigate'){const net=fetch(r.url,{cache:'no-cache'}).then(async x=>{if(x.ok)await (await caches.open(C)).put('./',x.clone());return x});e.waitUntil(net.catch(()=>{}));
  // la copie du telephone d'abord : pas de page blanche quand le reseau est lent
  e.respondWith(caches.match('./',{cacheName:C}).then(x=>x||net));return}
 e.respondWith(caches.match(r,{cacheName:C}).then(x=>x||fetch(r).then(y=>{if(y.ok){const z=y.clone();caches.open(C).then(c=>c.put(r,z))}return y})))});
