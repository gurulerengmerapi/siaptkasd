/* Service worker minimal Siap TKA SD.
   Tujuannya hanya agar Chrome mau memasang situs ini sebagai aplikasi. Tidak menyimpan (cache) apa pun
   dan tidak mencegat permintaan, sehingga aplikasi selalu memuat versi terbaru dari situs. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* sengaja kosong: biarkan peramban mengambil langsung dari jaringan */ });
