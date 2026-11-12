// Service worker: shows contact-message push notifications as desktop bubbles, even when the site is closed.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))

self.addEventListener('push', e => {
  let d = {}
  try { d = e.data ? e.data.json() : {} } catch { d = { body: e.data && e.data.text() } }
  e.waitUntil(self.registration.showNotification(d.title || 'New message', {
    body: d.body || '',
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    tag: 'contact-message',
    renotify: true,
    requireInteraction: true,
    data: { url: d.url || '/#admin' },
  }))
})

self.addEventListener('notificationclick', e => {
  e.notification.close()
  const url = new URL(e.notification.data.url, self.location.origin).href
  e.waitUntil((async () => {
    const tabs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    const tab = tabs.find(c => new URL(c.url).origin === self.location.origin)
    if (tab) { await tab.focus(); try { await tab.navigate(url) } catch { /* not controlled yet */ } return }
    await self.clients.openWindow(url)
  })())
})
