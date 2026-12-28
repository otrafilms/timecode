// Keeps the page on the phone, so it opens without internet. When there is internet, the saved copy is renewed for next time.
var C="otra-timecode-2",F=["./","index.html","manifest.webmanifest","icon-180.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.delete("otra-timecode-1").then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){if(e.request.method!=="GET")return;
  e.respondWith(caches.open(C).then(function(c){return c.match(e.request,{ignoreSearch:true}).then(function(hit){
    var net=fetch(e.request).then(function(r){if(r.ok)c.put(e.request,r.clone());return r});
    if(hit){e.waitUntil(net.catch(function(){}));return hit}
    return net})}))});
