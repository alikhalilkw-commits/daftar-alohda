// يخلي المتصفح يعتبر الدفتر تطبيق قابل للتثبيت، ويستقبل تنبيهات مدير النظام. ما يخزّن شي، والبيانات دايماً من السيستم مباشرة.
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('push',function(e){
  var d={};try{var j=e.data?e.data.json():{};d=j.data||j.notification||j}catch(x){d={body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||'دفتر العهدة',{body:d.body||'',icon:'icon-c-192.png',badge:'icon-c-192.png',tag:d.tag||undefined,dir:'rtl',lang:'ar',data:{url:d.url||'./?adm=log'}}))});
self.addEventListener('notificationclick',function(e){e.notification.close();var u=new URL((e.notification.data&&e.notification.data.url)||'./?adm=log',self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(L){for(var i=0;i<L.length;i++){var c=L[i];if(c.url.indexOf(self.registration.scope)===0){c.postMessage({t:'adm-log'});return c.focus()}}return self.clients.openWindow(u)}))});
