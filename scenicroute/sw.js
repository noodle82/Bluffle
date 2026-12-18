importScripts('./local-sounds.js','./host-audio.js');
const scopePath=new URL(self.registration.scope).pathname;
const cachePrefix="scenic-route@"+scopePath+"@";
const cacheName = cachePrefix+"marketing-1-"+(globalThis.SCENIC_HOST_AUDIO?.revision||'draft');
const appFiles = ["./","./index.html","./play.html","./app.js?v=57","./games.js?v=52","./recordings.js?v=37","./host-script.js?v=52","./host-audio.js?v=37","./narration.js?v=44","./spotter-art.js?v=50","./soundtrack.js?v=58","./silence.wav","./style.css?v=55","./hero.webp","./mini-profile.webp","./route-yellow-192.png","./route-yellow-512.png","./manifest.webmanifest?v=19"];
const artwork=["noise","animal","defend","shout","trivia","threes","debate","wrong","spotter","tennis","match","clues","closest","story","adventure","finale","medal","break"];
appFiles.push('./local-sounds.js',...globalThis.SCENIC_LOCAL_SOUNDS,...Object.values(globalThis.SCENIC_HOST_AUDIO?.assets||{}),...Object.values(globalThis.SCENIC_HOST_AUDIO?.voicePacks||{}).flatMap(pack=>Object.values(pack.assets||{})));
appFiles.push('./audio/music/elevator-lobby-v4.mp3','./audio/music/elevator-bossa-v4.mp3','./audio/music/elevator-classic-v4.mp3','./audio/music/CREDITS.md');
appFiles.push('./audio/ui/listen.wav','./speech-input.js?v=37');
appFiles.push('./sound-check.html','./sound-check.js?v=38','./recordings.js?v=36','./spotter-art.js?v=50','./questions.html','./questions.js?v=46','./questions.css?v=36','./question-bank.json');
appFiles.push(...artwork.map(name=>`./art/${name}.webp`));
async function installFiles(){
 const cache=await caches.open(cacheName),files=[...new Set(appFiles)],media=files.filter(file=>/\.(mp3|wav)$/.test(file));
 await cache.addAll(files.filter(file=>!media.includes(file)).map(file=>new Request(new URL(file,self.registration.scope),{cache:'reload'})));
 let next=0;
 // Reuse existing recordings and limit background downloads so the host can play promptly.
 await Promise.all(Array.from({length:3},async()=>{while(next<media.length){const file=media[next++],url=new URL(file,self.registration.scope).href;const saved=await caches.match(url);if(saved&&saved.status===200)await cache.put(url,saved);else await cache.add(url);}}));
 await self.skipWaiting();
}
self.addEventListener("install",event=>event.waitUntil(installFiles()));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(names=>Promise.all(names.filter(name=>(name.startsWith(cachePrefix)||scopePath==='/'&&/^scenic-route-\d+-/.test(name))&&name!==cacheName).map(name=>caches.delete(name)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 const requestUrl=new URL(event.request.url);
 if(event.request.method!=="GET"||requestUrl.origin!==self.location.origin||!requestUrl.pathname.startsWith(scopePath)||requestUrl.pathname.startsWith('/studio-api/'))return;
 if(/\.(mp3|wav)$/.test(requestUrl.pathname)){
  event.respondWith(caches.match(requestUrl.href).then(response=>response?mediaResponse(event.request,response):fetch(event.request)));return;
 }
 event.respondWith(fetch(event.request).catch(()=>caches.match(event.request).then(response=>response||(event.request.mode==="navigate"?caches.match(new URL("./play.html",self.registration.scope).href):Response.error()))));
});
async function mediaResponse(request,response){
 const range=request.headers.get('Range');if(!range)return response;
 const match=range.match(/^bytes=(\d*)-(\d*)$/);if(!match)return response;
 const bytes=await response.arrayBuffer(),total=bytes.byteLength;
 let start=match[1]?Number(match[1]):Math.max(0,total-Number(match[2])),end=match[1]?(match[2]?Math.min(total-1,Number(match[2])):total-1):total-1;
 if(start>end||start>=total||!total)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+total}});
 const headers=new Headers(response.headers);headers.delete('Content-Encoding');headers.set('Accept-Ranges','bytes');headers.set('Content-Range','bytes '+start+'-'+end+'/'+total);headers.set('Content-Length',String(end-start+1));
 return new Response(bytes.slice(start,end+1),{status:206,headers});
}
