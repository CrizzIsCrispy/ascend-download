self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
// Display-only worker. No push subscription, polling, or background scheduler.
self.addEventListener('notificationclick',event=>{event.notification.close();event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{const c=list.find(x=>x.url.includes('preview-v13.8-lock-in-prayer-v12.html'));return c?c.focus():self.clients.openWindow('./preview-v13.8-lock-in-prayer-v12.html')}))});
