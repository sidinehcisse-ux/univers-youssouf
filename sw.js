/* Garde l'appli sur la tablette pour qu'elle marche sans internet */
const CACHE="univers-v71";
const FILES=["./","./index.html","./logo.svg","./data.js","./jeux3d.js","./perso/youssouf.jpg","./monde.js","./animaux.js","./savoirs.js","./monuments.js","./aliments.js","./villes.js","./carte/maplibre-gl.js","./carte/maplibre-gl.css","./planetes/soleil.jpg","./planetes/mercure.jpg","./planetes/venus.jpg","./planetes/mars.jpg","./planetes/jupiter.jpg","./planetes/saturne.jpg","./planetes/uranus.jpg","./planetes/neptune.jpg","./planetes/lune.jpg","./planetes/anneaux.png","./illus.js","./emo.js","./videos.js","./recettes.js","./geolib.js","./globe-data.js","./three-lite.js","./globe/terre.jpg","./globe/relief.jpg","./globe/eau.jpg","./globe/nuages.jpg","./fonts/baloo-2-latin-500-normal.woff2","./fonts/baloo-2-latin-700-normal.woff2","./fonts/baloo-2-latin-800-normal.woff2","./fonts/noto-naskh-arabic-arabic-600-normal.woff2","./manifest.webmanifest","./icon-192.png","./icon-512.png","./apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==="opaque")){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit);
    return hit||net;
  }));
});
