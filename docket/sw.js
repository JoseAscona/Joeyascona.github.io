// Subí el número de versión cuando cambies íconos o fuente.
const P='jose-tareas-',C=P+'1',A=['./','manifest.webmanifest','figtree.woff2','icons/icon.svg','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
// borra solo las versiones viejas de esta app: el dominio se comparte con otras
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate')e.respondWith((async()=>{const c=await caches.open(C),old=await c.match('./');
    const net=fetch('./',{cache:'no-cache'}).then(async x=>{if(x.ok)await c.put('./',x.clone());return x});
    e.waitUntil(net.catch(()=>{}));
    if(!old)return net;
    return Promise.race([net.then(x=>x.ok?x:old).catch(()=>old),new Promise(f=>setTimeout(f,2500,old))])})());
  else e.respondWith((async()=>{const c=await caches.open(C),x=await c.match(r);if(x)return x;const n=await fetch(r);if(n.ok)e.waitUntil(c.put(r,n.clone()));return n})())});
