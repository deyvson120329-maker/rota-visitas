const C="rota-v155";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","./index.html","./manifest.json","./logo-a.png","./icon.png","./logo-a-verde.png","./lr.js","./mg.js","./mg.css","./logo-a-noite.png"])))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=="rota-share"&&!x.startsWith("apos-")).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(u.pathname.includes("/apos/"))return;
  // recebe arquivo/texto vindo do "Compartilhar" do Android
  if(e.request.method==="POST"&&u.pathname.endsWith("/share")){
    e.respondWith((async()=>{try{const f=await e.request.formData(),c=await caches.open("rota-share");
      const t=[f.get("title"),f.get("text"),f.get("url")].filter(Boolean).join("\n");
      await c.put("./shared-text",new Response(t||""));
      const file=f.get("file");if(file&&file.size){await c.put("./shared-file",new Response(file,{headers:{"x-name":encodeURIComponent(file.name||"arquivo"),"content-type":file.type||"application/octet-stream"}}))}else{await c.delete("./shared-file")}
    }catch(err){}return Response.redirect("./?compartilhado=1",303)})());return}
  if(e.request.method!=="GET")return;
  if(u.origin===location.origin){e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("./index.html"))));}
  else if(/fonts\.|cdnjs/.test(u.hostname)){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(x=>{const cp=x.clone();caches.open(C).then(c=>c.put(e.request,cp));return x})))}
});
