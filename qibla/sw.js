const V='qiblati-2',F=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('qiblati-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
  const old=()=>caches.open(V).then(c=>c.match(q,{ignoreSearch:true}));
  if(q.mode==='navigate'){e.respondWith(Promise.race([fetch(q,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;const k=r.clone();caches.open(V).then(c=>c.put('./',k));return r;}),new Promise((_,x)=>setTimeout(x,3000))]).catch(()=>old().then(r=>r||fetch(q))));return;}
  e.respondWith(old().then(r=>r||fetch(q)));});
