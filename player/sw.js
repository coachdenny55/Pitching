/* Keeps a copy of the app files so it opens without internet. Never touches the player's log.
   Change VERSION with every release, or phones keep the old files. That includes changes to the shared files in ../css and ../js. */
const VERSION='1.0.0',PRE='pitcher-arm-care-',CACHE=PRE+VERSION;
const FILES=['./','index.html','manifest.webmanifest','js/library.js','js/routines.js','js/pdf.js','js/store.js','js/app.js','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png','../css/theme.css','../css/style.css','../js/logic.js','../js/share.js',
 ...[400,500,600,700].map(w=>`../fonts/barlow-latin-${w}-normal.woff2`),...[600,700].map(w=>`../fonts/barlow-condensed-latin-${w}-normal.woff2`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PRE)&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='go')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=e.request.url;if(e.request.method!=='GET'||!u.startsWith(new URL('../',self.registration.scope).href))return;
 e.respondWith(caches.open(CACHE).then(async c=>await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&await c.match('index.html'))||fetch(e.request)))});
