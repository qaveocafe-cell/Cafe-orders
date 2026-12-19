// يخلّي الإشعار يفتح لوحة الطلبات لما تضغط عليه
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const c = list.find(w => w.url.includes('staff.html'));
    return c ? c.focus() : self.clients.openWindow('staff.html');
  }));
});
