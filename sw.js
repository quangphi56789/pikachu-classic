const CACHE='pikachu-classic-v1';
const SPRITES=[1,4,7,25,39,52,54,58,63,66,74,92,133,147,152,155,158,172,175,179,194,196,197,200,220,231,252,255,258,280];
const BASE='https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(['./','./index.html','./manifest.json','./icon.svg']);await Promise.all(SPRITES.map(async id=>{try{const r=await fetch(BASE+id+'.png',{mode:'no-cors'});await c.put(BASE+id+'.png',r)}catch(_){}}));self.skipWaiting()})())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{e.respondWith((async()=>{const hit=await caches.match(e.request);if(hit)return hit;try{const r=await fetch(e.request);if(new URL(e.request.url).origin===location.origin){const c=await caches.open(CACHE);c.put(e.request,r.clone())}return r}catch(_){return new Response('',{status:503})}})())});
