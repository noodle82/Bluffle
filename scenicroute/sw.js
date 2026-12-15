importScripts('./local-sounds.js','./host-audio.js');
const scopePath=new URL(self.registration.scope).pathname;
const cachePrefix="scenic-route@"+scopePath+"@";
const cacheName = cachePrefix+"36-"+(globalThis.SCENIC_HOST_AUDIO?.revision||'draft');
const appFiles = ["./","./index.html","./app.js?v=36","./games.js?v=27","./recordings.js?v=36","./host-script.js?v=36","./host-audio.js?v=33","./narration.js?v=33","./spotter-art.js?v=36","./soundtrack.js?v=36","./silence.wav","./style.css?v=36","./hero.webp","./mini-profile.webp","./route-yellow-192.png","./route-yellow-512.png","./manifest.webmanifest?v=19"];
const artwork=["noise","animal","defend","shout","trivia","threes","debate","wrong","spotter","tennis","match","clues","closest","story","adventure","finale","medal","break"];
appFiles.push('./local-sounds.js',...globalThis.SCENIC_LOCAL_SOUNDS,...Object.values(globalThis.SCENIC_HOST_AUDIO?.assets||{}),...Object.values(globalThis.SCENIC_HOST_AUDIO?.voicePacks||{}).flatMap(pack=>Object.values(pack.assets||{})));
appFiles.push('./audio/music/thinking-theme.mp3');
appFiles.push('./sound-check.html','./sound-check.js?v=36','./questions.html','./questions.js?v=36','./questions.css?v=36','./question-bank.json');
appFiles.push(...artwork.map(name=>`./art/${name}.webp`));
self.addEventListener("install",event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll([...new Set(appFiles)] )).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(names=>Promise.all(names.filter(name=>(name.startsWith(cachePrefix)||scopePath==='/'&&/^scenic-route-\d+-/.test(name))&&name!==cacheName).map(name=>caches.delete(name)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 const requestUrl=new URL(event.request.url);
 if(event.request.method!=="GET"||requestUrl.origin!==self.location.origin||!requestUrl.pathname.startsWith(scopePath)||requestUrl.pathname.startsWith('/studio-api/'))return;
 event.respondWith(fetch(event.request).catch(()=>caches.match(event.request).then(response=>response||(event.request.mode==="navigate"?caches.match("./index.html"):Response.error()))));
});
