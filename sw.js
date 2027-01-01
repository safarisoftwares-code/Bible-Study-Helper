const CACHE_NAME = 'bsh-v74';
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
  './Prayer-Warriors.html',
  './Prayers.html',
  './music.js',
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
  './img/prayers-bible.png',
  './img/helper.png',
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
  './img/gbg.png',
  './img/hs01.jpg',
  './img/hs02.jpg',
  './img/hs03.jpg',
  './img/hs04.jpg',
  './img/hs05.jpg',
  './img/hs06.jpg',
  './img/hs07.jpg',
  './img/hs08.jpg',
  './img/hs09.jpg',
  './img/hs10.jpg',
  './img/hs11.jpg',
  './img/hs12.jpg',
  './img/hs13.jpg',
  './img/hs14.jpg',
  './img/hs15.jpg',
  './img/hs16.jpg',
  './img/hs17.jpg',
  './img/hs18.jpg',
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
  './audio/prayers.json',
  './audio/prayer-01.mp3',
  './audio/prayer-02.mp3',
  './audio/prayer-03.mp3',
  './audio/prayer-04.mp3',
  './audio/prayer-05.mp3',
  './audio/prayer-06.mp3',
  './audio/prayer-07.mp3',
  './audio/prayer-08.mp3',
  './audio/prayer-09.mp3',
  './audio/prayer-10.mp3',
  './audio/prayer-11.mp3',
  './audio/prayer-12.mp3',
  './audio/prayer-13.mp3',
  './audio/prayer-14.mp3',
  './audio/prayer-15.mp3',
  './audio/prayer-16.mp3',
  './audio/prayer-17.mp3',
  './audio/prayer-18.mp3',
  './audio/prayer-19.mp3',
  './audio/prayer-20.mp3',
  './audio/prayer-21.mp3',
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return Promise.all(PRECACHE.map(url =>
        cache.add(url).catch(err => console.warn('precache skip', url, err))
      ));
    })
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
  const isAudio = url.pathname.endsWith('.mp3') && url.pathname.indexOf('/audio/') !== -1;
  if (isAudio) {
    event.respondWith(
      caches.open('bsh-audio').then(ac => ac.match(event.request)).then(cached => {
        if (cached) return cached;
        return caches.match(event.request).then(mainCached => {
          if (mainCached) return mainCached;
          return fetch(event.request).then(resp => {
            if (resp && resp.status === 200) { ac.put(event.request, resp.clone()); }
            return resp;
          });
        });
      })
    );
    return;
  }
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      const u = new URL(event.request.url);
      return caches.match(u.origin + u.pathname).then(noQuery => {
        if (noQuery) return noQuery;
        return fetch(event.request).then(resp => {
          if (resp && resp.status === 200 && resp.type === 'basic') {
            const copy = resp.clone();
            caches.open(CACHE_NAME).then(c => c.put(event.request, copy));
          }
          return resp;
        }).catch(() => caches.match('./index.html'));
      });
    })
  );
});