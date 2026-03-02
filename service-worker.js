const CACHE_NAME="srf-tools-v1";

const urlsToCache=[
"/",
"/index.html",
"/srf.html",
"/manifest.json",
"/icon.png"
];

self.addEventListener("install",e=>{
e.waitUntil(
caches.open(CACHE_NAME)
.then(cache=>cache.addAll(urlsToCache))
);
});

self.addEventListener("fetch",e=>{
e.respondWith(
caches.match(e.request)
.then(r=>r||fetch(e.request))
);
});