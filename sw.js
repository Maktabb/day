const V='yawmiya-v3';
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(['icon-180.png','icon-192.png','icon-512.png','manifest.webmanifest'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
/* صفحة البرنامج: من النسخة المحفوظة فورًا (من غير تحميل 2.8MB كل فتحة)، والتحديث بيوصل من فحص version.json داخل البرنامج، وكمان تحديث في الخلفية لو النسخة المحفوظة أقدم من يوم.
   ملف الإصدار والـjson: دايمًا من السيرفر مباشرة، والمحفوظ للطوارئ بس لو مفيش نت */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const fresh=()=>fetch(new Request(u.href,{cache:'no-store',credentials:r.credentials})).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp))}return res});
 if(r.mode==='navigate'){e.respondWith(caches.match('index.html').then(m=>{if(m){const age=Date.now()-(new Date(m.headers.get('date')||0).getTime()||0);if(age>864e5)e.waitUntil(fresh().catch(()=>{}));return m}return fresh().catch(()=>caches.match('index.html'))}));return}
 const page=/\/(index\.html|version\.json|sw\.js)?$/.test(u.pathname)||/\.json$/.test(u.pathname);
 e.respondWith(fetch(page?new Request(u.href,{cache:'no-store',credentials:r.credentials}):r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))))});
