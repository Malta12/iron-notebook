// IRON NOTEBOOK: funciona sin internet. Cambiar la versión fuerza a bajar la app nueva.
const CACHE='iron-notebook-202612082043';
const APP=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(APP)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  const guardar=res=>{if(res&&res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res};
  // La app: primero internet (así llegan las actualizaciones); sin conexión, lo guardado.
  if(u.origin===location.origin){e.respondWith(fetch(r).then(guardar).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));return}
  // Tipografías: primero lo guardado.
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.host)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(guardar)))}
});
