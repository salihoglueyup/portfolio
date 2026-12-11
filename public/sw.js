// Eski sitenin (PWA) servis çalışanını kaldırır. Yeni site servis çalışanı kullanmıyor.
// Eski ziyaretçilerin tarayıcısı bu adresi güncelleme için yeniden indirir.
// Birkaç ay sonra (herkes en az bir kez uğradıktan sonra) bu dosya silinebilir.
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((key) => caches.delete(key)));
      await self.registration.unregister();
      const windows = await self.clients.matchAll({ type: "window" });
      await Promise.all(windows.map((client) => client.navigate(client.url)));
    })(),
  );
});
