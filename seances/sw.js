// Réponse immédiate depuis le téléphone, mise à jour en arrière-plan : l'appli marche sans réseau.
// Le site « 2027 » partage le même domaine : ne toucher qu'aux caches « seances- ».
const C='seances-v1';
const F=['./','index.html','manifest.json','three.min.js','barlow-500.woff2','barlow-600.woff2','barlow-700.woff2','barlow-condensed-700.woff2','barlow-condensed-800.woff2','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('seances-')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}
    return net;
  }));
});
