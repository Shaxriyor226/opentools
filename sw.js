const CACHE='opentools-0.8.1';const ASSETS=['./','./index.html','./app.js','./ui.js','./extras.js','./locale-extra.js','./locale-global.js','./locale-names.js','./locale-finish.js','./locale-details.js','./style.css','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./vendor/qrcode.js','./vendor/qrcode_UTF8.js','./vendor/pdf-lib.min.js'];self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('opentools-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});





