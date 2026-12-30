const C='celia-v30';
const FILES=['./','index.html','math.html','math-en.html','grammar.html','grammar-data.js','intro.jpg','stories.js','celia.css','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
// يمسح نسخ الكاش القديمة الخاصة بالتطبيق فقط، ولا يلمس LocalStorage
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('celia-v')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request;
  if(q.method!=='GET')return;
  if(q.url.endsWith('.mp4'))return;
  const u=new URL(q.url);
  if(u.origin!==location.origin&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
  e.respondWith(fetch(q).then(r=>{
    if(r.status===200||r.type==='opaque'){const copy=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,copy)))}
    return r;
  }).catch(()=>caches.match(q,{ignoreSearch:u.origin===location.origin}).then(r=>r||Response.error())));
});
