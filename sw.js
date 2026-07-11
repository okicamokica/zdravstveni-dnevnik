const CACHE_NAME = 'zdravlje-v22';

// Prilikom instalacije service workera, spremamo sve ključne datoteke u cache za offline rad
self.addEventListener('install', e => {
    e.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll([
            './', 
            'index.html', 
            'manifest.json', 
            'ikona.png'
        ]))
    );
});

// Dohvaćanje datoteka - ako aplikacija nema interneta, povlači ih iz cachea
self.addEventListener('fetch', e => {
    e.respondWith(
        caches.match(e.request).then(res => res || fetch(e.request))
    );
});
