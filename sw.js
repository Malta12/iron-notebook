// IRON NOTEBOOK: funciona sin internet. Cambiar la versión fuerza a bajar la app nueva.
const CACHE='iron-notebook-202612101432';
const APP=['./','./index.html','./app.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./font-BarlowCondensed-600.woff2','./font-BarlowCondensed-700.woff2','./font-BarlowCondensed-700i.woff2','./font-BarlowCondensed-800.woff2','./font-BarlowCondensed-800i.woff2','./font-Inter.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(APP)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  // Solo se guardan archivos de la propia app; lo de afuera (estudios) va directo a internet.
  if(u.origin!==location.origin)return;
  const guardar=res=>{if(res&&res.ok&&res.type==='basic'){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res};
  e.respondWith(fetch(r).then(guardar).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));
});
