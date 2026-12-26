/* Offline cache for the CSIT 6 study app.
   Stale-while-revalidate: a page opens from cache instantly and refreshes in
   the background, so the app is usable with no signal and still picks up a
   deploy on the next visit. VERSION is rewritten by tools/deploy-site.mjs, so
   each deploy retires the previous cache. */

const VERSION = "202612261751";
const CACHE = "csit6-" + VERSION;

const SHELL = [
  "./",
  "./index.html",
  "./learn.html",
  "./exam.html",
  "./reader.html",
  "./cuts.html",
  "./cram.html",
  "./se-answers.html",
  "./se-map.html",
  "./se-predict.html",
  "./cdc-answers.html",
  "./cdc-predict.html",
  "./cdc-lab.html",
  "./cdc-logic.html",
  "./egov-cram.html",
  "./ncc-cram.html",
  "./ncc-visual.html",
  "./ncc-deep.html",
  "./ecom-revision.html",
  "./dedicated/",
  "./dedicated/index.html",
  "./dedicated/quizdata.js",
  "./dedicated/longdata.js",
  "./dedicated/tw.html",
  "./dedicated/twdata.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./data/qbank.js",
  "./data/answers.js",
  "./data/topics.js",
  "./data/logic.js",
  "./data/chain.js",
  "./data/repeats.js",
  "./data/sure.js",
  "./data/videos.js",
  "./data/visual.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    /* one missing file must not fail the whole install */
    await Promise.all(SHELL.map((url) => cache.add(new Request(url, { cache: "reload" })).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith("csit6-") && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    const network = fetch(req)
      .then((res) => {
        if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
        return res;
      })
      .catch(() => null);
    if (hit) { event.waitUntil(network); return hit; }
    const res = await network;
    if (res) return res;
    /* offline and uncached: any page request gets the dashboard */
    if (req.mode === "navigate") {
      const shell = await cache.match("./index.html", { ignoreSearch: true });
      if (shell) return shell;
    }
    return new Response("Offline", { status: 503, headers: { "content-type": "text/plain" } });
  })());
});

self.addEventListener("message", (event) => {
  if (event.data === "skip-waiting") self.skipWaiting();
});
