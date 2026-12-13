// 注音小學堂 Service Worker：先預先快取程式，音檔首次播放時再快取，之後可離線使用。
const CACHE = 'zhuyin-v1';
const SHELL = ['./', 'Main.dc.html', 'Learn.dc.html', 'Game.dc.html', 'Parent.dc.html', 'Pinyin.dc.html',
  'support.js', 'mobile.css', 'mobile.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // 先用快取、背景更新（stale-while-revalidate）
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(req, { ignoreSearch: true });
    const net = fetch(req).then((r) => { if (r.ok && r.status === 200) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
