/* Satellite Field: works offline after the first launch */
/* LUX-U2: cache name bumped for update-002 (panel-size rework); precache list still names ONLY
   files that exist in this build (see the LUX-U1 note below). */
/* LUX-U1: cache name is newer than the live line's sf-v3.5f-icon4, and the precache list names ONLY
   files that exist in this build (the icon rename broke the old list — caches.addAll failed on the
   missing icon-*.png names and the new worker never installed). */
const C='sf-v3.6-lux-u17'; /* update-006 / v3.00 EXPANSION: LUX-U17-FSD + LUX-U17-FUEL + LUX-U17-CAVES + LUX-U18-SCANTAP; precache unchanged (no new files) */ /* update-005 / v2.89: LUX-U15-DAYLOGIN + LUX-U16-VARIATIONS; precache adds ./sf-variations.js (exists in this build) */ /* LUX-U3; LUX-U10-ACCOUNTS: bumped j for the accounts/support layer in index.html (precache list unchanged — still names only files that exist) */
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./sfapp-icon-192.png','./sfapp-icon-512.png','./sfapp-icon-180.png','./apple-touch-icon.png','./apple-touch-icon-precomposed.png','./favicon-32.png','./sf-variations.js'])));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim();});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok&&(e.request.url.startsWith(self.location.origin)||e.request.url.includes('fonts.g'))){const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));}return n;}).catch(()=>r)));});
