const CACHE_NAME = 'athkar-v2'; // ← غيّر الرقم مع كل تحديث
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  '/masbaha.png', // ← أضف الأيقونة الجديدة
];

// تثبيت الكاش لأول مرة أو عند التحديث
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('✅ تم إنشاء الكاش:', CACHE_NAME);
      return cache.addAll(urlsToCache);
    })
  );
});

// حذف الكاش القديم بعد التحديث
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          .filter(name => name !== CACHE_NAME)
          .map(name => {
            console.log('🗑️ حذف الكاش القديم:', name);
            return caches.delete(name);
          })
      );
    })
  );
});

// جلب الملفات من الكاش أو من الشبكة
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
