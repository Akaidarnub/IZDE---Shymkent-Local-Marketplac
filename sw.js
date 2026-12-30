
"use strict";

/* =====================================
   IZDE SERVICE WORKER
   Version: 1.0.0
   Kazakhstan Offline PWA
===================================== */

const CACHE_VERSION = "izde-pwa-v1";

const STATIC_CACHE = CACHE_VERSION + "-static";
const DATA_CACHE = CACHE_VERSION + "-data";

const APP_FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

/* =====================================
   INSTALL
===================================== */

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then(function (cache) {
        return cache.addAll(APP_FILES);
      })
      .then(function () {
        return self.skipWaiting();
      })
      .catch(function (error) {
        console.error(
          "IZDE cache installation error:",
          error
        );
        throw error;
      })
  );
});

/* =====================================
   ACTIVATE
===================================== */

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (cacheNames) {
      return Promise.all(
        cacheNames.map(function (cacheName) {
          if (
            cacheName !== STATIC_CACHE &&
            cacheName !== DATA_CACHE &&
            cacheName.startsWith("izde-pwa-")
          ) {
            return caches.delete(cacheName);
          }

          return Promise.resolve(false);
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

/* =====================================
   FETCH
   Network first for HTML navigation.
   Cache first for local static files.
===================================== */

self.addEventListener("fetch", function (event) {
  const request = event.request;

  if (request.method !== "GET") {
    return;
  }

  const url = new URL(request.url);

  /* Do not intercept external websites */
  if (url.origin !== self.location.origin) {
    return;
  }

  /* HTML page navigation */
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(function (response) {
          if (response && response.ok) {
            const copy = response.clone();

            caches.open(STATIC_CACHE)
              .then(function (cache) {
                cache.put(request, copy);
              });
          }

          return response;
        })
        .catch(function () {
          return caches.match(request)
            .then(function (cached) {
              return cached ||
                caches.match("./index.html");
            });
        })
    );

    return;
  }

  /* Static application files */
  event.respondWith(
    caches.match(request).then(function (cached) {
      if (cached) {
        return cached;
      }

      return fetch(request).then(function (response) {
        if (
          response &&
          response.ok &&
          response.type === "basic"
        ) {
          const copy = response.clone();

          caches.open(STATIC_CACHE)
            .then(function (cache) {
              cache.put(request, copy);
            });
        }

        return response;
      }).catch(function () {
        return new Response(
          "IZDE: Бұл файл офлайн режимде сақталмаған.",
          {
            status: 503,
            headers: {
              "Content-Type": "text/plain; charset=utf-8"
            }
          }
        );
      });
    })
  );
});

/* =====================================
   UPDATE MESSAGE
===================================== */

self.addEventListener("message", function (event) {
  const data = event.data || {};

  if (data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }

  if (data.type === "CLEAR_CACHE") {
    event.waitUntil(
      caches.keys().then(function (names) {
        return Promise.all(
          names.map(function (name) {
            if (name.startsWith("izde-pwa-")) {
              return caches.delete(name);
            }

            return Promise.resolve(false);
          })
        );
      })
    );
  }
});

/* =====================================
   BACKGROUND SYNC
   Reserved for future server integration.
===================================== */

self.addEventListener("sync", function (event) {
  if (event.tag === "izde-background-sync") {
    event.waitUntil(
      Promise.resolve().then(function () {
        /*
          Future:
          Send queued orders to IZDE server
          after internet connection returns.

          No server is connected yet.
        */
      })
    );
  }
});

/* =====================================
   PUSH NOTIFICATIONS
   Requires a real push server and subscription.
===================================== */

self.addEventListener("push", function (event) {
  let payload = {
    title: "IZDE хабарламасы",
    body: "Сізде жаңа хабарлама бар.",
    url: "./"
  };

  try {
    if (event.data) {
      const incoming = event.data.json();

      payload = {
        title: incoming.title || payload.title,
        body: incoming.body || payload.body,
        url: incoming.url || payload.url
      };
    }
  } catch (error) {
    console.warn("IZDE push data error:", error);
  }

  event.waitUntil(
    self.registration.showNotification(
      payload.title,
      {
        body: payload.body,
        icon: "./icon-192.png",
        badge: "./icon-192.png",
        data: {
          url: payload.url
        }
      }
    )
  );
});

/* =====================================
   NOTIFICATION CLICK
===================================== */

self.addEventListener(
  "notificationclick",
  function (event) {
    event.notification.close();

    const targetUrl =
      event.notification.data &&
      event.notification.data.url
        ? event.notification.data.url
        : "./";

    event.waitUntil(
      clients.matchAll({
        type: "window",
        includeUncontrolled: true
      }).then(function (windowClients) {
        for (const client of windowClients) {
          if ("focus" in client) {
            client.navigate(targetUrl);
            return client.focus();
          }
        }

        return clients.openWindow(targetUrl);
      })
    );
  }
);

console.log("IZDE Service Worker loaded:", CACHE_VERSION);

const CACHE_NAME = "izde-v3";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./fire-guard.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

// Қолданбаны орнату және жаңа файлдарды кэшке қосу
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(FILES_TO_CACHE))
      .then(() => self.skipWaiting())
  );
});

// Ескі кэшті тазалау
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// Файлдарды ашу
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);

  // Басқа сайттардың сұраныстарына араласпау
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;

      return fetch(event.request).then(response => {
        if (
          response &&
          response.status === 200 &&
          response.type === "basic"
        ) {
          const copy = response.clone();

          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, copy);
          });
        }

        return response;
      });
    })
  );
});
