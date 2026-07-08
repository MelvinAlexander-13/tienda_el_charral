const CACHE_NAME = "granos-basicos-v1";

const urlsToCache = [

  "index.html",
  "productos.html",
  "carrito.html",
  "contacto.html",
  "css/estilos.css",
  "js/app.js",
  "js/carrito.js",
  "productos.json"

];

/* ================= INSTALAR ================= */

self.addEventListener("install", event => {

  event.waitUntil(

    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })

  );

});

/* ================= ACTIVAR ================= */

self.addEventListener("activate", event => {

  event.waitUntil(

    caches.keys().then(keys => {

      return Promise.all(

        keys.map(key => {

          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }

        })

      );

    })

  );

});

/* ================= FETCH OFFLINE ================= */

self.addEventListener("fetch", event => {

  event.respondWith(

    caches.match(event.request)
      .then(response => {

        return response || fetch(event.request);

      })

  );

});