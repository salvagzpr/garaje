// Permite instalar la aplicación y abrirla sin cobertura. Primero la red; si falla, la copia guardada.
const C='garaje-12',FIJOS=['./','index.html','app.js','cuentas.js','datos.js','escena.js','mecanica.js','mugre.js','lluvia.js','vendor/three.min.js','vendor/qrcode.min.js','modelos/406.glb?v=4','modelos/motor.glb?v=2','modelos/moto.glb?v=2','manifest.json','icono-192.png','archivo.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FIJOS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('garaje-')&&k!=C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
  // Los modelos llevan versión en la dirección (?v=): si están guardados, no se vuelven a descargar.
  if(/\.glb$/.test(u.pathname)&&u.search)return e.respondWith(caches.open(C).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>c.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))));
  e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
