const CACHE = 'apex-v3';
const FILES = ['./','./index.html','./style.css','./motion.css','./login.css','./login.js','./Display.ttf','./Body.ttf','./Body-SemiBold.ttf','./OFL.txt','./app.js','./scene.js','./manifest.webmanifest','./icon.png','./icon192.png'];
self.addEventListener('install', e => {e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()))});
self.addEventListener('activate', e => {e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('apex-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()))});
self.addEventListener('fetch', e => {if(e.request.method === 'GET' && new URL(e.request.url).origin === self.location.origin) e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)))});



