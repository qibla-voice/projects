// Hub-only worker. Scope is /projects/. No caching: everything goes to the network.
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(function(){
    return new Response('<!DOCTYPE html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="background:#000;color:#fff;font-size:1.6rem;padding:20px"><p>لا يوجد اتصال بالإنترنت. افتح الصفحة مرة أخرى عند عودة الاتصال.</p></body></html>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8'}});
  }));
});
