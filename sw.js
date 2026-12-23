// Pindah ke ndrapp.github.io: buang service worker lama
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));
