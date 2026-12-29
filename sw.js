// Offline support: serve the app from the cache, refresh it in the background.
const CACHE = "vocab-v63";
const FILES = ["./", "index.html", "style.css", "app.js", "srs.js", "verbs.js", "gaps.js", "audio.js", "cloud.js", "audio/index.json", "lang/es-de.js", "lang/es-gaps.js", "lang/de-en.js", "lang/es-words.txt", "lang/es-de-dict.tsv", "manifest.webmanifest", "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-180.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("vocab-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
FILES.push("verb-sentences.js"); // gap sentences for the verb trainer
FILES.push("lang/es-gaps-more.js"); // further gap sentences for often-missed words
FILES.push("lang/es-lessons.js", "lang/es-grammar.js"); // further words and the grammar topics
FILES.push("lang/es-podcast.js"); // a lesson for each podcast episode
FILES.push("phrases.js", "lang/es-phrases.txt"); // expressions of several words for adding words
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  // The English learner apps in learn-spanish/ and learn-german/ have their own offline cache.
  if (/\/learn-(spanish|german)\//.test(url.pathname)) return;
  if (url.pathname.endsWith(".bin")) return; // recordings: audio.js keeps them in a cache of its own
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
