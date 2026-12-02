const V='yawmiya-v2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(['icon-180.png','icon-192.png','icon-512.png','manifest.webmanifest'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
/* صفحة البرنامج وملف الإصدار: دايمًا من السيرفر مباشرة (من غير كاش المتصفح)، والنسخة المحفوظة للطوارئ بس لو مفيش نت */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const page=r.mode==='navigate'||/\/(index\.html|version\.json|sw\.js)?$/.test(u.pathname)||/\.json$/.test(u.pathname);
 e.respondWith(fetch(page?new Request(u.href,{cache:'no-store',credentials:r.credentials}):r).then(res=>{if(res.ok){const cp=res.clone();const key=page&&r.mode==='navigate'?'index.html':r;caches.open(V).then(c=>c.put(key,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))))});
