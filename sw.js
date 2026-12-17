const C='pagewriter-v1',F=['./','index.html','css/app.css','css/print.css','icon.svg','manifest.webmanifest',...['page','paginate','history','format','table','files','app'].map(n=>`js/${n}.js`)];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)));
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=C).map(n=>caches.delete(n)))));
// network first, so updates show up; cache when offline
self.onfetch=e=>{if(e.request.method=='GET')e.respondWith(fetch(e.request).then(r=>{const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy));return r}).catch(()=>caches.match(e.request)))};
