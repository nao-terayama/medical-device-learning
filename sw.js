/* =========================================
   Medical Device Learning - Service Worker
   アプリ本体(HTML/CSS/JS)をキャッシュして
   オフラインでも学習できるようにする。
   ========================================= */

const CACHE_NAME = 'mdl-cache-v6';

/* GitHub Pages のサブパス配信に対応するため相対パスで指定 */
const APP_SHELL = [
  './',
  './index.html',
  './css/style.css',
  './js/db.js',
  './js/seed.js',
  './js/speech.js',
  './js/srs.js',
  './js/knowledge.js',
  './js/edit.js',
  './js/study.js',
  './js/stats.js',
  './js/app.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  // 古いバージョンのキャッシュを削除
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  // キャッシュ優先・なければネットワーク(取得できたらキャッシュに保存)
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response.ok && event.request.url.startsWith(self.location.origin)) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      });
    })
  );
});
