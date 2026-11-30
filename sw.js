// يخلي المتصفح يعتبر الدفتر تطبيق قابل للتثبيت. ما يخزّن شي، والبيانات دايماً من السيستم مباشرة.
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
