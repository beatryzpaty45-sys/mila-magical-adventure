
const CACHE_NAME = "mila-offline-v1";

const APP_FILES = [
    "./",
    "./index.html",
    "./manifest.webmanifest",

    "./css/style.css",
    "./css/animations.css",

    "./js/audio.js",
    "./js/physics.js",
    "./js/player.js",
    "./js/collectibles.js",
    "./js/enemies.js",
    "./js/levels.js",
    "./js/interface.js",
    "./js/game.js",
    "./js/menu.js",
    "./js/main.js",

    "./assets/images/interface/icon.png",
    "./assets/images/interface/icon-192.png",
    "./assets/images/interface/icon-512.png"
];

// Instala e guarda os ficheiros principais.
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(APP_FILES))
            .then(() => self.skipWaiting())
    );
});

// Ativa a nova versão e limpa caches antigos.
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys
                    .filter(key => key.startsWith("mila-offline-") && key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            )
        ).then(() => self.clients.claim())
    );
});

// Guarda os recursos carregados enquanto a pessoa joga.
self.addEventListener("fetch", event => {
    const request = event.request;
    const url = new URL(request.url);

    if (request.method !== "GET" || url.origin !== self.location.origin) {
        return;
    }

    // Para páginas, tenta a rede e usa a versão guardada se estiver offline.
    if (request.mode === "navigate") {
        event.respondWith(
            fetch(request)
                .then(response => {
                    if (response.ok) {
                        const copy = response.clone();
                        caches.open(CACHE_NAME).then(cache =>
                            cache.put("./index.html", copy)
                        );
                    }
                    return response;
                })
                .catch(() => caches.match("./index.html"))
        );
        return;
    }

    // Para imagens, scripts, estilos e outros recursos.
    event.respondWith(
        caches.match(request).then(cached => {
            if (cached) return cached;

            return fetch(request).then(response => {
                if (response.ok) {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then(cache =>
                        cache.put(request, copy)
                    );
                }
                return response;
            });
        })
    );
});
