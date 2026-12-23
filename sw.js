const prefix='taraz-'+self.registration.scope, version=prefix+'-3.1';
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon.png','./small.png']))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(version);
 try{const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r}
 catch{return (await c.match(e.request))|| (await c.match('./'))}})())
});
