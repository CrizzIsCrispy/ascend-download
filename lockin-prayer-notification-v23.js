self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{const c=list.find(x=>x.url.includes('preview-v13.8-lock-in-tutorial-v23.html'));return c?c.focus():self.clients.openWindow('./preview-v13.8-lock-in-tutorial-v23.html')}))});
