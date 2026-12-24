// Service worker : l'app s'ouvre même sans connexion (la vérification de prononciation, elle, a besoin d'Internet).
const CACHE = "eh-v1";
const ASSETS = ["./", "index.html", "css/style.css", "js/app.js", "js/content.js", "js/speech.js", "js/db.js", "js/fx.js", "js/phoneme.js", "js/phonedict.js", "js/emoji.js", "js/comic.js", "js/episodes.js", "js/cartoon.js", "js/art.js", "js/aloud.js", "js/coach.js", "fonts/bangers.woff2", "fonts/atkinson-400.woff2", "fonts/atkinson-700.woff2", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))); self.skipWaiting(); });
// On n'efface que nos caches (eh-…) : English Fighter partage la même origine github.io.
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("eh-") && k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
// Partage Android (LibreTube) : les fichiers reçus sont mis dans IndexedDB, puis l'app ouvre l'écran d'import.
function idb() {
  return new Promise((res, rej) => {
    const r = indexedDB.open("english-heroes", 1);
    r.onupgradeneeded = () => {
      if (!r.result.objectStoreNames.contains("rec")) r.result.createObjectStore("rec");
      if (!r.result.objectStoreNames.contains("media")) r.result.createObjectStore("media");
    };
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
async function receiveShare(request) {
  const fd = await request.formData();
  const files = fd.getAll("media").filter(f => f && typeof f !== "string");
  const db = await idb();
  await new Promise(res => { const t = db.transaction("media", "readwrite"); t.objectStore("media").put({ files, at: Date.now() }, "inbox"); t.oncomplete = res; t.onerror = res; });
  return Response.redirect("./#/import", 303);
}
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method === "POST" && url.pathname.endsWith("/share-target")) { e.respondWith(receiveShare(e.request)); return; }
  if (e.request.method !== "GET" || url.hostname.endsWith("supabase.co")) return;
  // Réseau d'abord (pour recevoir les mises à jour), cache en secours.
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && (url.origin === location.origin || url.hostname === "cdn.jsdelivr.net")) { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(e.request, c)); }
    return r;
  }).catch(() => caches.open(CACHE).then(ca => ca.match(e.request, { ignoreSearch: true }))));
});
