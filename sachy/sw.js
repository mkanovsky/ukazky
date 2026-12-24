// Uloží celou hru do telefonu, aby šla hrát i bez internetu.
// Při každé změně hry zvyšte číslo verze.
const NAME = 'sachy-v2';
const FILES = ['./', 'chess.js', 'fonts.css', 'fonts/cabin-latin-400-normal.woff2', 'fonts/cabin-latin-700-normal.woff2', 'fonts/cabin-latin-ext-400-normal.woff2', 'fonts/cabin-latin-ext-700-normal.woff2', 'fonts/libre-caslon-text-latin-400-italic.woff2', 'fonts/libre-caslon-text-latin-400-normal.woff2', 'fonts/libre-caslon-text-latin-700-normal.woff2', 'fonts/libre-caslon-text-latin-ext-400-italic.woff2', 'fonts/libre-caslon-text-latin-ext-400-normal.woff2', 'fonts/libre-caslon-text-latin-ext-700-normal.woff2', 'manifest.webmanifest', 'questions.js', 'sf10/stockfish.js', 'sf10/stockfish.wasm', 'stockfish-19-lite-single.js', 'stockfish-19-lite-single.wasm', 'wood-dark.jpg', 'wood-light.jpg', 'wood-table.jpg', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('sachy-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  // Stránka: nejdřív internet (nová verze), jinak uložená. Ostatní: nejdřív uložené.
  e.respondWith(e.request.mode === 'navigate'
    ? fetch(e.request).catch(() => caches.match('./'))
    : caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
