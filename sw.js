const CACHE = "after-hours-visual-v3";
const APP_SHELL = [
  "./", "./index.html", "./manifest.webmanifest",
  "./assets/city-night.jpg", "./assets/rainy-street.jpg",
  "./assets/cinema-projector.jpg", "./assets/archive-camera.jpg",
  "./icons/icon.svg"
];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith("after-hours-") && key !== CACHE).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).catch(error => {
    if (request.mode === "navigate") return caches.match("./index.html");
    throw error;
  })));
});
