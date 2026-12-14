// 仅缓存本作品集访问过的资源。视频保留浏览器的分段请求。
const REV = "90e3b84a9ca8"
const PREFIX="binghan-pages-"+self.registration.scope+"-"
const KEY=PREFIX+REV
const base=new URL(self.registration.scope)
const allowed=url=>url.startsWith(base.href)&&/\.(js|woff2|webp|jpg)$/.test(new URL(url).pathname)&&url!==self.location.href
const isHome=url=>{const u=new URL(url);return u.origin===base.origin&&(u.pathname===base.pathname||u.pathname===base.pathname+"index.html")}
const valid=r=>r&&r.status===200&&!r.redirected&&r.type!=="opaque"
self.addEventListener("install",e=>e.waitUntil(self.skipWaiting()))
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(PREFIX)&&name!==KEY)await caches.delete(name)
 await self.clients.claim()
})()))
// 首次访问只拷贝浏览器本地已有的副本，避免为缓存再次联网。
self.addEventListener("message",e=>{
 if(e.data?.type!=="remember"||!Array.isArray(e.data.urls))return
 e.waitUntil((async()=>{
  const cache=await caches.open(KEY)
  for(const url of new Set(e.data.urls)){
   if(!allowed(url)&&!isHome(url))continue
   const key=isHome(url)?base.href:url
   if(await cache.match(key))continue
   try{
    const r=await fetch(url,{cache:"only-if-cached",mode:"same-origin",redirect:"follow"})
    if(valid(r))await cache.put(key,r)
   }catch{}
  }
 })().catch(()=>{}))
})
self.addEventListener("fetch",e=>{
 const r=e.request
 if(r.method!=="GET"||r.headers.has("range"))return
 if(r.mode==="navigate"&&isHome(r.url)){
  // 优先获取最新页面。线路超时或不可用时，先返回上次成功访问的版本。
  const previous=caches.match(base.href,{cacheName:KEY}).catch(()=>undefined)
  const fresh=fetch(r)
  e.waitUntil(fresh.then(async res=>{
   if(valid(res)){const copy=res.clone();await (await caches.open(KEY)).put(base.href,copy)}
  }).catch(()=>{}))
  e.respondWith((async()=>{
   const cached=await previous
   if(!cached)return fresh
   return Promise.race([fresh.then(v=>v.ok?v:cached).catch(()=>cached),new Promise(ok=>setTimeout(()=>ok(cached),1150))])
  })())
 }else if(allowed(r.url)){
  const asset=(async()=>{
   const stored=await caches.match(r,{cacheName:KEY}).catch(()=>undefined)
   if(stored)return {response:stored}
   const response=await fetch(r)
   return {response,copy:valid(response)?response.clone():null}
  })()
  e.waitUntil(asset.then(async x=>{if(x.copy)await (await caches.open(KEY)).put(r,x.copy)}).catch(()=>{}))
  e.respondWith(asset.then(x=>x.response))
 }
})
