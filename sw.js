const CACHE_NAME = 'shiwake-quest-v2-6-secret-stages';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './assets/gear/weapon_bronze_blade.png', './assets/gear/weapon_account_staff.png', './assets/gear/weapon_star_sword.png', './assets/gear/armor_travel_cloak.png', './assets/gear/armor_ledger_robe.png', './assets/gear/armor_moon_armor.png', './assets/gear/accessory_lucky_charm.png', './assets/gear/accessory_silver_ring.png', './assets/gear/accessory_star_pendant.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    if (response && response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy)); }
    return response;
  }).catch(() => caches.match('./index.html'))));
});
