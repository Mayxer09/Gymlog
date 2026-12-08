const CACHE='gymlog-performance-red-v11';
const ASSETS=[
  './',
  './index.html',
  './gym-exercise-catalog.js',
  './gym-exercise-media.js',
  './gym-history-editor.js',
  './gym-enhancements.js',
  './gym-enhancements.css',
  './gym-theme-performance-red.css',
  './gym-nutrition.js',
  './gym-nutrition.css',
  './manifest.webmanifest',
  './favicon.png',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  './icon-1024.png'
];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(Promise.all([
  self.clients.claim(),
  caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
])));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 // External APIs and images are handled by the browser, not cached by GymLog.
 if(new URL(e.request.url).origin!==self.location.origin)return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(cached=>{
  if(cached)return cached;
  return fetch(e.request).then(response=>{
   if(response.ok){const clone=response.clone();caches.open(CACHE).then(c=>c.put(e.request,clone)).catch(()=>{});}
   return response;
  }).catch(()=>{
   if(e.request.mode==='navigate')return caches.match('./index.html');
   return Response.error();
  });
 }));
});
