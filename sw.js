const CACHE = "dmc-gospel-history-v31";
const CORE = ["./", "./index.html", "./manifest.json", "./icons/dmc-app-icon.png", "./bible-stories.js?v=17", "./dmc-search.js?v=1", "./quiz.js?v=19", "./rhythms.js?v=17", "./hymnal-library.js?v=3", "./dmc-translate.js", "./prophecies.js?v=3", "./restore-content.js?v=24", "./bible-satellite-explorer.js?v=2"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(CORE)));
  self.skipWaiting();
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))));
  self.clients.claim();
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin === self.location.origin) {
    event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put(event.request, copy));
      return response;
    }).catch(() => caches.match("./index.html"))));
  }
});