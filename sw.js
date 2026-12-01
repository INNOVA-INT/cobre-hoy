/* Cobre hoy: keeps the app working offline. Prices (data.json) always try the network first. */
const CACHE = "cobre-hoy-v1";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./favicon.png", "./data.json"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;
  const keep = key => res => { if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); } return res; };
  if (url.pathname.endsWith("/data.json")) {
    e.respondWith(fetch(req).then(keep("./data.json")).catch(() => caches.match("./data.json")));
  } else if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(keep("./index.html")).catch(() => caches.match("./index.html")));
  } else {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(keep(req))));
  }
});
