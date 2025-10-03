const CACHE_NAME = "birthday-v1";
const ASSETS = [
  "/",
  "/index.html",
  "/style.css",
  "/script.js",
  "/birthday_music.mp3",
  "https://cdn.jsdelivr.net/npm/tsparticles@2/tsparticles.bundle.min.js",
  "https://cdn.jsdelivr.net/npm/typed.js@2.0.12",
  "https://fonts.loli.net/css2?family=Noto+Serif+SC:wght@400;700&family=Zhi+Mang+Xing&family=Great+Vibes&display=swap"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(resp => {
      return resp || fetch(event.request).catch(() => resp);
    })
  );
});
