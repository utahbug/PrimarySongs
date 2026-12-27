const CACHE_PREFIX = "primary-music-helper-shell-";
const CACHE_NAME = `${CACHE_PREFIX}v535`;

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles-v528.css?v=531",
  "./assets/pdf.min.js?v=3.11.174",
  "./assets/pdf.worker.min.js?v=3.11.174",
  "./lyrics-cards.js?v=primary-2026-101",
  "./lyrics-2027.js?v=534",
  "./script-v528.js?v=535",
  "./library.json",
  "./manifest.json",
  "./favicon.ico",
  "./assets/icon.svg",
  "./assets/musicdocs-social-card.png",
  "./assets/apple-touch-icon.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/jazz-ensemble-puzzle.webp",
  "./assets/jazz-ensemble-puzzle-2.webp",
  "./assets/jazz-ensemble-puzzle-3.webp",
  "./assets/jazz-ensemble-puzzle-4.webp",
  "./assets/jazz-ensemble-puzzle-5.webp",
  "./assets/jazz-ensemble-puzzle-6.webp",
  "./assets/jazz-ensemble-puzzle-7.webp",
  "./assets/AtkinsonHyperlegible-Regular.woff2",
  "./assets/AtkinsonHyperlegible-Italic.woff2",
  "./assets/AtkinsonHyperlegible-Bold.woff2",
  "./assets/AtkinsonHyperlegible-BoldItalic.woff2"
];

const OFFLINE_PDFS = [
  "./music/Primary-2027/004 - I Lived in Heaven.pdf",
  "./music/Primary-2027/005 - I Know My Father Lives.pdf",
  "./music/Primary-2027/014 - I Pray in Faith.pdf",
  "./music/Primary-2027/019 - We Thank Thee, O God, for a Prophet.pdf",
  "./music/Primary-2027/044 - Mary’s Lullaby.pdf",
  "./music/Primary-2027/061 - Jesus Said Love Everyone.pdf",
  "./music/Primary-2027/096 - Faith.pdf",
  "./music/Primary-2027/1002 - When the Savior Comes Again.pdf",
  "./music/Primary-2027/1024 - I Have Faith in the Lord Jesus Christ.pdf",
  "./music/Primary-2027/1026 - Holy Places.pdf",
  "./music/Primary-2027/1037 - I’m Gonna Live So God Can Use Me.pdf",
  "./music/Primary-2027/105 - The Holy Ghost.pdf",
  "./music/Primary-2027/116 - Come, Follow Me.pdf",
  "./music/Primary-2027/116 - The Books in the New Testament.pdf",
  "./music/Primary-2027/142 - Sweet Hour of Prayer.pdf",
  "./music/Primary-2027/145b - Kindness Begins with Me.pdf",
  "./music/Primary-2027/160 - Choose the Right Way.pdf",
  "./music/Primary-2027/177 - Teach Me to Walk in the Light.pdf",
  "./music/Primary-2027/190 - Love Is Spoken Here.pdf",
  "./music/Primary-2027/192 - Home.pdf",
  "./music/Primary-2027/198b - When We’re Helping.pdf",
  "./music/Primary-2027/239 - Choose the Right.pdf",
  "./music/Primary-2027/294 - Love at Home.pdf",
  "./music/Primary-2027/301 - I Am a Child of God.pdf",
  "./music/Primary-2027/304 - Teach Me to Walk in the Light.pdf",

  "./music/Primary-2027/089 - The Priesthood Is Restored.pdf",
  "./music/Primary-2027/100 - Baptism.pdf",
  "./music/Primary-2027/146 - Keep the Commandments.pdf",
  "./music/Primary-2027/188 - Families Can Be Together Forever.pdf",
  "./music/Primary-2027/223 - Have I Done Any Good.pdf",
  "./music/Primary-2026/called-to-serve-hymnbook-174.pdf",
  "./music/Primary-2026/called-to-serve-249.pdf",
  "./music/Primary-2026/choose-to-serve-the-lord.pdf",
  "./music/Primary-2026/i-feel-my-saviors-love-74.pdf",
  "./music/Primary-2026/i-will-follow-gods-plan-for-me-165.pdf",
  "./music/Primary-2026/i-will-walk-with-jesus-1004.pdf",
  "./music/Primary-2026/search-ponder-and-pray-109.pdf",
  "./music/Primary-2026/the-wise-man-and-the-foolish-man-281.pdf",
  "./music/Primary-2026/this-little-light-of-mine-1028.pdf",
  "./music/Primary-favorites/build-an-ark-1060.pdf",
  "./music/Primary-favorites/do-as-im-doing-276.pdf",
  "./music/Primary-favorites/follow-the-prophet-110.pdf",
  "./music/Primary-favorites/give-said-the-little-stream-236.pdf",
  "./music/Primary-favorites/head-shoulders-knees-and-toes-275a.pdf",
  "./music/Primary-favorites/hello-song-260.pdf",
  "./music/Primary-favorites/if-youre-happy-266.pdf",
  "./music/Primary-favorites/once-there-was-a-snowman-249.pdf",
  "./music/Primary-favorites/popcorn-popping-242.pdf",
  "./music/Primary-favorites/the-handcart-song-220.pdf",
  "./music/Just-for-fun/a-childs-prayer-12.pdf",
  "./music/Just-for-fun/beauty-everywhere-232.pdf",
  "./music/Just-for-fun/children-all-over-the-world-16.pdf",
  "./music/Just-for-fun/gethsemane-1009.pdf",
  "./music/Just-for-fun/he-sent-his-son-34.pdf",
  "./music/Just-for-fun/holding-hands-around-the-world-1011.pdf",
  "./music/Primary-favorites/i-am-a-child-of-god-2.pdf",
  "./music/Just-for-fun/i-belong-to-the-church-of-jesus-christ-77.pdf",
  "./music/Just-for-fun/i-hope-they-call-me-on-a-mission-169.pdf",
  "./music/Just-for-fun/i-love-to-see-the-temple-95.pdf",
  "./music/Just-for-fun/i-need-my-heavenly-father-18.pdf",
  "./music/Just-for-fun/i-thank-thee-dear-father-7.pdf",
  "./music/Just-for-fun/i-want-to-be-a-missionary-now-168.pdf",
  "./music/Just-for-fun/im-trying-to-be-like-jesus-78.pdf",
  "./music/Just-for-fun/jesus-has-risen-70.pdf",
  "./music/Just-for-fun/jesus-wants-me-for-a-sunbeam-60.pdf",
  "./music/Just-for-fun/little-purple-pansies-244.pdf",
  "./music/Just-for-fun/my-heavenly-father-loves-me-228.pdf",
  "./music/Just-for-fun/scripture-power.pdf",
  "./music/Just-for-fun/when-he-comes-again-82.pdf",
  "./music/Just-for-fun/when-i-am-baptized-103.pdf",
  "./music/Just-for-fun/where-love-is-138.pdf",
  "./music/Primary-2026/HymnsForHomeAndChurch July 23, 2026).pdf"
];

const OFFLINE_ASSETS = [...CORE_ASSETS, ...OFFLINE_PDFS];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(async (cache) => {
        await cache.addAll(CORE_ASSETS.map(path => new Request(path, { cache: "reload" })));
        await Promise.allSettled(OFFLINE_PDFS.map((asset) => cache.add(asset)));
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
        .map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data?.type !== "CHECK_OFFLINE_READY") return;
  event.waitUntil(reportOfflineReadiness(event));
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(navigationNetworkFirst(request));
    return;
  }
  if (url.pathname.endsWith("/library.json")) {
    event.respondWith(networkFirst(request, "./library.json"));
    return;
  }
  if (url.pathname.includes("/music/") || url.pathname.endsWith("/pdf.worker.min.js")) {
    event.respondWith(cacheFirst(request));
    return;
  }
  event.respondWith(cacheFirst(request));
});

async function reportOfflineReadiness(event) {
  const cache = await caches.open(CACHE_NAME);
  const checks = await Promise.all(OFFLINE_ASSETS.map((asset) => cache.match(asset)));
  const missing = OFFLINE_ASSETS.filter((asset, index) => !checks[index]);
  event.ports[0]?.postMessage({
    type: "OFFLINE_READY_STATUS",
    ready: missing.length === 0,
    missingCount: missing.length,
    totalCount: OFFLINE_ASSETS.length
  });
}

async function navigationNetworkFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const response = await fetch(request, { cache: "no-store" });
    if (response?.ok) {
      await cache.put("./index.html", response.clone());
    }
    return response;
  } catch {
    return (await cache.match("./index.html")) || (await cache.match("./"));
  }
}

async function networkFirst(request, fallback) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const response = await fetch(request, { cache: "no-store" });
    if (response?.ok) {
      await cache.put(request, response.clone());
    }
    return response;
  } catch {
    return (await cache.match(request)) || (fallback ? cache.match(fallback) : undefined);
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response?.ok) {
    await cache.put(request, response.clone());
  }
  return response;
}
