const C='rpsc-v9';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','notes.js','cards.js','backup.js','pyq.js','manifest.webmanifest','icon.png','https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js'].map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.hostname.endsWith('supabase.co'))return;e.respondWith(caches.match(e.request).then(c=>{const n=fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(x=>x.put(e.request,k));return r}).catch(()=>c);return c||n}))});
