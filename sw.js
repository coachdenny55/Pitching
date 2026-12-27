/* Keeps a copy of the app files so it opens without internet. Never touches team records.
   Change VERSION with every release, or devices keep the old files. */
const VERSION='1.10.0',PRE='pitcher-mobility-tracker-',CACHE=PRE+VERSION;
const FILES=['./','index.html','manifest.webmanifest','css/theme.css','css/style.css','js/theme.js','js/logic.js','js/share.js','js/library.js','js/routines.js','js/training.js','js/program.js','js/inbox.js','js/plan.js','js/store.js','js/app.js','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png',
 ...[400,500,600,700].map(w=>`fonts/ibm-plex-sans-latin-${w}-normal.woff2`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PRE)&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='go')self.skipWaiting()});
self.addEventListener('fetch',e=>{const S=self.registration.scope;if(e.request.method!=='GET'||!e.request.url.startsWith(S)||e.request.url.startsWith(S+'player/')||e.request.url.startsWith(S+'remind/'))return; // the player app has its own copy

 e.respondWith(caches.open(CACHE).then(async c=>await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&await c.match('index.html'))||fetch(e.request)))});
