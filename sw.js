// Guarda el juego completo en el dispositivo para jugar sin internet.
const CACHE = 'tiro-practico-de3dd6f05208';
const BASE = new URL('./', self.location).pathname;
const FILES = ["icon-192.png", "icon-512.png", "index.apple-touch-icon.png", "index.audio.position.worklet.js", "index.audio.worklet.js", "", "index.icon.png", "index.js", "index.pck", "index.png", "index.wasm", "manifest.webmanifest", "opinion.html"].map((f) => BASE + f);

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'no-cache' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('tiro-practico-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  const path = url.pathname === BASE + 'index.html' ? BASE : url.pathname;
  if (!FILES.includes(path)) return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(path)).then((r) => r || fetch(e.request)));
});
