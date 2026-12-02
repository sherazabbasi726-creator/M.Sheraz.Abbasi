// The old Alomaier / Atlas apps have moved to msa-atlas/.
// This replaces the old offline helper: it clears the old saved copy, removes itself,
// and reloads any open old page so it lands on the new app.
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){
  e.waitUntil(
    caches.keys().then(function(K){return Promise.all(K.filter(function(k){return /^as2-/.test(k)}).map(function(k){return caches.delete(k)}))})
    .then(function(){return self.registration.unregister()})
    .then(function(){return self.clients.matchAll({type:'window'})})
    .then(function(C){C.forEach(function(c){try{c.navigate(c.url)}catch(err){}})})
  );
});
