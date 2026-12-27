const KEY="pages-1ea23879c0b9a13d",FILES=["./app.html", "./apple-touch-icon.png", "./daycut-2c02afe29b.css", "./daycut-306ffe0cf1.js", "./icon-192.png", "./icon-512.png", "./licenses.txt", "./manifest.webmanifest", "./manrope-cyrillic-wght-normal-Dvxsihut.woff2", "./manrope-greek-wght-normal-DL7QRZyv.woff2", "./manrope-latin-ext-wght-normal-Ch3YOpNY.woff2", "./manrope-latin-wght-normal-DHIcAJRg.woff2", "./manrope-vietnamese-wght-normal-usUDDRr7.woff2", "./night.webp", "./wave.webp"]
const prefix='daycut:'+self.registration.scope+':'
const base=self.registration.scope
const allowed=new Set(FILES.map(f=>new URL(f,base).href))
self.addEventListener('install',e=>e.waitUntil(caches.open(prefix+KEY).then(c=>
 c.addAll(FILES.map(f=>new Request(new URL(f,base),{credentials:'same-origin',redirect:'error'})))
)))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==prefix+KEY)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const r=e.request
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return
 const u=new URL(r.url)
 u.hash=''
 u.search=''
 if(!allowed.has(u.href))return
 e.respondWith((async()=>{
   try {return await fetch(r)} catch(err) {
     const cache=await caches.open(prefix+KEY)
     const local=await cache.match(u.href,{ignoreVary:true})
     if(!local)throw err
     return local
   }
 })())
})
