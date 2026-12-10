/* صفحة الطالب القديمة اتلغت — الـservice worker ده بيشيل نفسه وبيمسح الكاش القديم */
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(ks){ return Promise.all(ks.map(function(k){ return caches.delete(k) })) })
      .then(function(){ return self.registration.unregister() })
      .then(function(){ return self.clients.matchAll({type:'window'}) })
      .then(function(cs){ cs.forEach(function(c){ try{ c.navigate('https://mrtarekdawoud.com/student/') }catch(err){} }) })
  );
});
self.addEventListener('fetch', function(e){
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(function(){ return Response.redirect('https://mrtarekdawoud.com/student/', 302) }));
  }
});
