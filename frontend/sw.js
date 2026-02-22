// Service Worker for ProEdit AI
// يوفر دعم offline وتخزين مؤقت للملفات

const CACHE_NAME = 'proedit-ai-v2';
const URLS_TO_CACHE = [
  '/',
  '/index.html',
  '/style.css',
  '/script.js',
  '/manifest.json'
];

// Install event - تخزين الملفات الأساسية
self.addEventListener('install', event => {
  console.log('[Service Worker] تثبيت...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('[Service Worker] تخزين الملفات...');
        return cache.addAll(URLS_TO_CACHE);
      })
      .catch(err => console.log('[Service Worker] خطأ في التثبيت:', err))
  );
  self.skipWaiting();
});

// Activate event - تنظيف التخزين المؤقت القديم
self.addEventListener('activate', event => {
  console.log('[Service Worker] تفعيل...');
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('[Service Worker] حذف cache قديم:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event - خدمة الملفات من الـ cache أو من الشبكة
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  // تخطي API calls وليس الصور/الـ scripts
  if (url.pathname.startsWith('/api')) {
    event.respondWith(
      fetch(request)
        .catch(() => {
          return new Response(
            JSON.stringify({ error: 'Offline - API not available' }),
            { status: 503, contentType: 'application/json' }
          );
        })
    );
    return;
  }

  // Network First للملفات الديناميكية
  event.respondWith(
    fetch(request)
      .then(response => {
        // تخزين الملفات الجديدة
        if (response.ok) {
          const cache = caches.open(CACHE_NAME);
          cache.then(c => c.put(request, response.clone()));
        }
        return response;
      })
      .catch(() => {
        // استخدام الـ cache إذا كانت الشبكة معطلة
        return caches.match(request)
          .then(response => {
            return response || new Response(
              'تعذر التوصل إلى هذا الملف',
              { status: 404 }
            );
          });
      })
  );
});

// Background sync للملفات المعلقة
self.addEventListener('sync', event => {
  if (event.tag === 'sync-files') {
    event.waitUntil(
      // محاولة إعادة معالجة الملفات
      console.log('[Service Worker] محاولة مزامنة الملفات...')
    );
  }
});

console.log('[Service Worker] تم التحميل بنجاح!');
