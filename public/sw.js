self.addEventListener('push', (event) => {
  let payload = { title: 'New notification', body: '', url: '/admin/notifications' };
  try {
    payload = event.data ? event.data.json() : payload;
  } catch {}
  event.waitUntil(
    self.registration.showNotification(payload.title || 'New notification', {
      body: payload.body || '',
      icon: '/apple-icon.png',
      badge: '/apple-icon.png',
      data: { url: payload.url || '/admin/notifications' },
    })
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || '/admin/notifications';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if ('focus' in client) {
          client.focus();
          if ('navigate' in client) client.navigate(url);
          return;
        }
      }
      return clients.openWindow(url);
    })
  );
});
