/* Tiene l'app disponibile anche senza rete. Cambia VERSIONE a ogni aggiornamento dei file. */
const VERSIONE='progetti-122eec84',FILE=['./','index.html','manifest.webmanifest','progetti.json','icone/icona-192.png','icone/icona-512.png','foto/libreria.jpg','foto/libreria-orientale.jpg','foto/tavolino.jpg','foto/orologio.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSIONE).then(c=>c.addAll(FILE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('progetti-')&&x!==VERSIONE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  const mio=u.origin===location.origin,font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!mio&&!font)return;
  const salva=x=>{if(x.ok||x.type==='opaque'){const c=x.clone();caches.open(VERSIONE).then(k=>k.put(r,c))}return x};
  /* Pagina ed elenco: prima la rete, così gli aggiornamenti arrivano. Il resto: prima la copia salvata. */
  if(r.mode==='navigate'||u.pathname.endsWith('progetti.json'))e.respondWith(fetch(r).then(salva).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('index.html'))));
  else e.respondWith(caches.match(r,{ignoreVary:true}).then(x=>x||fetch(r).then(salva)))});
