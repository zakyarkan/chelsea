// Service worker: makes the app installable and usable offline.
// - App files and season data: network first (always fresh when online), cached copy when offline.
// - Photos, fonts and icons: served from cache straight away, refreshed in the background.
const CACHE = "cfc-squads-v1";

self.CFC = {};
importScripts("data/manifest.js"); // gives CFC.manifest = list of season ids

const SHELL = [
  "./", "index.html", "manifest.webmanifest",
  "css/style.css", "js/registry.js", "js/formations.js", "js/app.js",
  "data/manifest.js", "data/players.js",
  "fonts/TwemojiCountryFlags.woff2",
  "icons/icon-192.png", "icons/icon-512.png",
  ...(self.CFC.manifest || []).map((id) => `data/seasons/${id}.js`),
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const isStatic = (url) => /\/(photos|fonts|icons)\//.test(url.pathname) ||
  url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin && !isStatic(url)) return;

  if (isStatic(url)) {
    // cache first, refresh in the background
    event.respondWith(
      caches.open(CACHE).then(async (c) => {
        const hit = await c.match(req);
        const net = fetch(req).then((res) => {
          if (res.ok || res.type === "opaque") c.put(req, res.clone());
          return res;
        }).catch(() => hit || Response.error());
        return hit || net;
      })
    );
    return;
  }

  // network first
  event.respondWith(
    fetch(req).then((res) => {
      if (res.ok) caches.open(CACHE).then((c) => c.put(req, res.clone()));
      return res;
    }).catch(async () => {
      const c = await caches.open(CACHE);
      return (await c.match(req, { ignoreSearch: true })) ||
        (req.mode === "navigate" ? await c.match("index.html") : undefined) ||
        Response.error();
    })
  );
});
