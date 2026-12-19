const CACHE_NAME = 'bsh-v9';
const PRECACHE = [
  './index.html',
  './bible.html',
  './women.html',
  './leadership.html',
  './men.html',
  './apostles.html',
  './body.html',
  './saints.html',
  './covenants.html',
  './spirit.html',
  './prayer.html',
  './warfare.html',
  './money.html',
  './marriage.html',
  './suffering.html',
  './anxiety.html',
  './fasting.html',
  './sacrifice.html',
  './spokenword.html',
  './Experienced_Deliverance.html',
  './Angelic-Ministry.html',
  './Faith-That-Moves-Mountains.html',
  './Jesus-Christ.html',
  './Foundations_of_Faith.pdf',
  './The_Bible_Study_Companion.pdf',
  './Walking_in_Victory.pdf',
  './manifest.json',
  './favicon.ico',
  './icon-192.png',
  './icon-512.png',
  './img/abraham.jpg',
  './img/angel-stirs.jpg',
  './img/anna.jpg',
  './img/bartimaeus.jpg',
  './img/canaanite-woman.jpg',
  './img/carmel.jpg',
  './img/daniel-lions.jpg',
  './img/daniel-window.jpg',
  './img/elijah.jpg',
  './img/faith-works.jpg',
  './img/four-friends.jpg',
  './img/gideon.jpg',
  './img/hagar.jpg',
  './img/hannah-prays.jpg',
  './img/header.png',
  './img/hem.jpg',
  './img/hwm.png',
  './img/jacob-wrestles.jpg',
  './img/jairus.jpg',
  './img/jericho.jpg',
  './img/jonah.jpg',
  './img/lot.jpg',
  './img/mary-annunciation.jpg',
  './img/moriah.jpg',
  './img/new-heaven.jpg',
  './img/nobleman.jpg',
  './img/peace-still.jpg',
  './img/philip.jpg',
  './img/red-sea.jpg',
  './img/rise-walk.jpg',
  './img/ten-lepers.jpg',
  './img/thief-cross.jpg',
  './img/jc01.png',
  './img/jc02.png',
  './img/jc03.png',
  './img/jc04.png',
  './img/jc05.png',
  './img/jc06.png',
  './img/jc07.png',
  './img/jc08.png',
  './img/jc09.png',
  './img/jc10.png',
  './img/jc11.png',
  './img/jc12.png',
  './img/jc13.png',
  './img/jc14.png',
  './img/jc15.png',
  './img/jc16.png',
  './img/jc17.png',
  './img/jc18.png',
  './img/jc19.png',
  './img/jc20.png',
  './img/jc21.png',
  './img/jc22.png',
  './img/jc23.png',
  './img/jc24.png',
  './img/jc25.png'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(PRECACHE))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      const u = new URL(event.request.url);
      return caches.match(u.origin + u.pathname).then(noQuery => {
        if (noQuery) return noQuery;
        return fetch(event.request).then(response => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
          }
          return response;
        }).catch(() => caches.match('./index.html'));
      });
    })
  );
});