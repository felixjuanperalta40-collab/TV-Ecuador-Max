const CACHE='biblia-profetica-v2';
const FILES=['./','./index.html','./manifest.webmanifest'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.hostname==='api.midvash.com'){
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   try{const response=await fetch(request);if(response.ok)await cache.put(request,response.clone());return response;}
   catch(error){const saved=await cache.match(request);if(saved)return saved;return new Response(JSON.stringify({error:true,message:'Sin conexión y capítulo no guardado previamente.'}),{status:503,headers:{'Content-Type':'application/json'}});}
  })());
  return;
 }
 if(url.origin===self.location.origin){
  event.respondWith((async()=>{const cached=await caches.match(request);if(cached)return cached;try{return await fetch(request);}catch(error){return caches.match('./index.html');}})());
 }
});
