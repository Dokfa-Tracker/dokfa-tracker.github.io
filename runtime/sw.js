"use strict";
// Bump RELEASE and update REQUIRED when publishing any new application version.
// Keep a single coherent offline version; do not activate an update while old tabs are open.
const RELEASE = "1.16.21";
const SCOPE = self.registration.scope;
const PREFIX = "lwpt-shell:" + SCOPE + ":";
if(SCOPE!=="https://dokfa-tracker.github.io/") throw Error("Unexpected scope");
const CACHE=PREFIX+"standard-b527cd69c5f37706719f:"+RELEASE;
const absolute = path => new URL(path, SCOPE).href;
const OCR = {
  "assets/ocr/5.1.1/eng.traineddata.gz": "sha256-RbTLNGckrBd08cNvQvGCuIe82yjr5j5v/5CsQfP8/5E=",
  "assets/ocr/5.1.1/ocr-licenses.txt": "sha256-EvFXFvyWoVxQ+Of0AdJSMn2cZ4HDbMYL9PIEZS6/oZw=",
  "assets/ocr/5.1.1/tesseract-core-lstm.wasm.js": "sha256-jwSqDMgee94z+A6S+gGnpmXwtIhNCYrPXenHEEoR36o=",
  "assets/ocr/5.1.1/tesseract-core-simd-lstm.wasm.js": "sha256-ziDtqVM8vtHmwrQnb7rh4K3GG2dUtVEwhL5gF4e0V88=",
  "assets/ocr/5.1.1/tesseract.min.js": "sha256-qOKZGNCYsrBuEBK9rv+0rsBEXF1WVHCQI+C9H0QqgOg=",
  "assets/ocr/5.1.1/worker.min.js": "sha256-rKEiljn8mQfYb5boJZVaK3xXFtF/O8Os1x+cerZhgfw=",
};
const REQUIRED = [
  ...Object.keys(OCR), "privacy.html", "profiles/config.js?v=accounts13", "app-icon-32.png?v=1.16.11", "app-icon-maskable.png?v=1.16.11",
  "index.html", "section-guides.js?v=1.16.20",
  "i18n.js?v=1.16.20", "portraits.js?v=1.7.9", "wall-scan.js?v=1.16.3",
  "strategy.js?v=1.15.12", "inventory.js?v=1.16.20",
  "drone-data.js?v=1.15.12", "drone.js?v=1.15.12", "drone-ocr.js?v=1.15.14",
  "drone-ui.js?v=1.16.2", "offline.js?v=1.16.16",
  "manifest.webmanifest?v=1.16.11", "app-icon-192.png?v=1.16.11", "app-icon-512.png?v=1.16.11",
  "assets/import-examples/ew.webp", "assets/import-examples/gear.webp",
  "assets/import-examples/skills.webp", "assets/import-examples/wall.webp"
];
REQUIRED.push("profiles/index.html",
  "profiles/app.mjs?v=accounts13", "profiles/engine.mjs?v=accounts3");
const pins={"app-icon-192.png": "sha256-d0V2XouBw3eLaat9zT8KOe+aecyCMztCdwtfTSyiCRI=", "app-icon-32.png": "sha256-S01ziU5hQ4FEwc6wNDD/aauweNsPjMwSfOSGckFuTnc=", "app-icon-512.png": "sha256-Vb0V4vhFGtqVgAYdFqeHkRb186/ylhUGUp7oEW+kaqs=", "app-icon-maskable.png": "sha256-UZfUqIheLfFKB8H8EKVUZBctOx+1aXgZEVZkMohe14w=", "assets/import-examples/ew.webp": "sha256-OVpL0fEW/cIE82RDEu0SJfY/E7hVwh+Ra/21tbNEvts=", "assets/import-examples/gear.webp": "sha256-M35IfDgwkbCeWi2V+7K/WkPDHX42IeMTIZ7PsPsoeys=", "assets/import-examples/skills.webp": "sha256-T92fPpjrV+Eba80CTlx9NR46BJjrjbAI6bUsv2LiY0E=", "assets/import-examples/wall.webp": "sha256-RU7H09U2BDZ+I0wKrXLJBakqkR//Mch7/j3xIUgySSo=", "assets/ocr/5.1.1/eng.traineddata.gz": "sha256-RbTLNGckrBd08cNvQvGCuIe82yjr5j5v/5CsQfP8/5E=", "assets/ocr/5.1.1/ocr-licenses.txt": "sha256-EvFXFvyWoVxQ+Of0AdJSMn2cZ4HDbMYL9PIEZS6/oZw=", "assets/ocr/5.1.1/tesseract-core-lstm.wasm.js": "sha256-jwSqDMgee94z+A6S+gGnpmXwtIhNCYrPXenHEEoR36o=", "assets/ocr/5.1.1/tesseract-core-simd-lstm.wasm.js": "sha256-ziDtqVM8vtHmwrQnb7rh4K3GG2dUtVEwhL5gF4e0V88=", "assets/ocr/5.1.1/tesseract.min.js": "sha256-qOKZGNCYsrBuEBK9rv+0rsBEXF1WVHCQI+C9H0QqgOg=", "assets/ocr/5.1.1/worker.min.js": "sha256-rKEiljn8mQfYb5boJZVaK3xXFtF/O8Os1x+cerZhgfw=", "drone-data.js": "sha256-JJALB1eXrdHHUQsm7graLU1J0q1NjpPssibvZl9be70=", "drone-ocr.js": "sha256-KdD139e8RV63U0t9C2IOKlCfP6pLbuXnqQyIFGCDiLA=", "drone-ui.js": "sha256-Zi8j9N3mVrJqpxMIHce2MPVGYb193sTLTWGo6Fn+vU8=", "drone.js": "sha256-scZLA1/FZnMA/Jy4PwIY/kvXMo6/zTe/HBzA7n7de9I=", "i18n.js": "sha256-yvPml45PGxMyZR6YxZrV4cHp6nZrEiiXWH7Z2jDZ5hE=", "index.html": "sha256-NF/cYZ/LYzNi3SkXKKEgcPjjPE+Dx7q6ilQPhBESM/g=", "inventory.js": "sha256-OleS9vNMd/zOZZ/Oa/x3Crqzd8L8XJwxBFCBE25NnGM=", "manifest.webmanifest": "sha256-1g3RIOpbfKbKsQIPSIxt1pybQcfW0TFOp3YPHaKML9c=", "offline.js": "sha256-PRO3szZ5YA+IXlZHxTAN82sEifzfZ3yvwOWmsIW4/p0=", "portraits.js": "sha256-FZvHhON+1bTP98zE+1JtJRgReHqqvKqN20wOusSBGLk=", "privacy.html": "sha256-/f4Bk7jALUevZtzHIiu07lxhKhzgsQPhpqrVQxuG1sQ=", "profiles/app.mjs": "sha256-Yj9TvEhQqKEVL39c0mPGOGKAujJv5oRmKZYVMCgoHUg=", "profiles/config.js": "sha256-oBPy2WigrYOor/+YXY6LEl/ScJ2fszqvCD3eVpHR+SU=", "profiles/engine.mjs": "sha256-KSAyiukuw0bv0GrCPdtuzHzvVeMfumWwrT4PheAQMIA=", "profiles/index.html": "sha256-EqpiC2rDOjLylhXu/H/m1xFg9g8QoivtFNgbYGLmtKE=", "section-guides.js": "sha256-h1Eu+fqoLUZpmVctnmRw04pfE+h3Ov+wEMUM6mQQMqw=", "strategy.js": "sha256-hJcPhb4Ke87vr0Dg4EJHJ3kB59a8oYLmbmKTGmPBR3I=", "wall-example.svg": "sha256-sUGqlXRrBsWWl6AtCY3trfBrmMMaMhBTnCIwEoP85r4=", "wall-scan.js": "sha256-rmy7jse41XTfjKvwETd4eZbvN8Pwr07uJQFpHD5iKU8="};
const requiredUrls = new Set(REQUIRED.map(absolute));
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // An incomplete download must never be treated as offline-ready.
    try {
      await cache.addAll(REQUIRED.map(path => new Request(absolute(path), {cache: "reload", integrity: OCR[path] || pins[path.split("?")[0]]})));
      const html = await cache.match(absolute("index.html"));
      if (!html || !(await html.text()).includes("V" + RELEASE)) throw Error("Release mismatch");
    } catch (error) {
      await caches.delete(CACHE);
      throw error;
    }
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(PREFIX) && name !== CACHE) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  // Use only the cached static document. The browser keeps the callback URL
  // for one-time PKCE exchange. Never cache the code or the actual request.
  if(request.mode==='navigate' && [absolute('profiles/index.html'),absolute('profiles/')].includes(url.origin+url.pathname)){
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      return (await cache.match(absolute('profiles/index.html'))) || fetch(absolute('profiles/index.html'),{cache:'no-store'});
    })());
    return;
  }
  if(request.mode==="navigate" && url.origin+url.pathname===absolute("privacy.html") && !url.search){
    event.respondWith(caches.open(CACHE).then(async cache=>
      (await cache.match(absolute("privacy.html"))) || fetch(absolute("privacy.html"))));
    return;
  }
  // Never cache personal data, OCR uploads, cloud APIs or third-party requests.
  if (request.mode === "navigate" && (url.origin + url.pathname === SCOPE || url.origin + url.pathname === absolute("index.html"))) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match(absolute("index.html"))) || fetch(request);
    })());
  } else if (requiredUrls.has(url.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match(request)) || fetch(request);
    })());
  }
});
