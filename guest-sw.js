const cacheName='nautilus-guest-v1'
const files=['/puddle.mjs','/captain.mjs','/ship.mjs','/voyage.mjs','/voyage-core.mjs','/pilot.mjs','/junior','/junior.css','/junior.mjs','/junior-core.mjs','/discover','/discover-bg','/discoveries.mjs','/discover.js','/discover.css','/guest.js','/guest.css','/favicon.svg','/guest.webmanifest','/stories','/stories.js','/stories.css','/story-data.mjs','/ocean.css','/learn','/learning.js','/learning-core.mjs','/learning.css','/brain-games','/brain-games-bg','/reef-games.mjs','/reef-games.js','/reef-games.css','/robots','/robots-bg','/robot-art.mjs','/robot-core.mjs','/robots.css','/robots.js','/recap','/recap.js','/adventure','/adventure.js','/reef-recap.mjs']
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('message',event=>{
 if(event.data!=='save'||!event.ports[0])return
 event.waitUntil((async()=>{
  try{
   const cache=await caches.open(cacheName)
   await cache.addAll(files.map(path=>new Request(path,{credentials:'omit',cache:'reload',referrerPolicy:'no-referrer'})))
   event.ports[0].postMessage(true)
  }catch{event.ports[0].postMessage(false)}
 })())
})
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(event.request.method!=='GET'||url.origin!==self.location.origin||!files.includes(url.pathname))return
 event.respondWith(fetch(event.request).catch(async()=>await caches.match(url.pathname,{cacheName})||Response.error()))
})
