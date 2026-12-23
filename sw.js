// Service Worker: App läuft auch ohne Internet.
// index.html: erst Netz (damit Updates ankommen), sonst Zwischenspeicher. Symbole: Zwischenspeicher zuerst.
const V="drei-fragezeichen-v1",DATEIEN=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(DATEIEN)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  if(r.mode==="navigate"||/index\.html$/.test(r.url)){
    e.respondWith(fetch(r).then(a=>{const k=a.clone();caches.open(V).then(c=>c.put("index.html",k));return a}).catch(()=>caches.match("index.html").then(m=>m||caches.match("./"))));
    return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(a=>{const k=a.clone();caches.open(V).then(c=>c.put(r,k));return a})));
});
