/* iTaukei PWA Service Worker

Strategy:
index.html, data.js, lexicon.js: NETWORK-FIRST, falling back to cache.
Users always get the newest content when online, and the app still
works offline because both files are ALSO pre-cached at install.
everything else (icons, manifest): cache-first.
On a slow connection the network gets NETWORK_TIMEOUT_MS; after that the
cached copy is served (if there is one) and the network response, when it
arrives, still refreshes the cache for next time.
Because index.html and data.js are network-first, a content-only change
reaches users without bumping APP_VERSION. Bump it anyway when you change
THIS file or the asset list, so the old cache is cleared.
*/
const APP_VERSION = 'v14';
const NETWORK_TIMEOUT_MS = 4000;
const CACHE_NAME = 'taukei-fijian-app-' + APP_VERSION;

// Resolve against the SW's own scope so this works at "/" and at
// "/taukei-fijian-app/" without any hardcoded deployment path.
const OFFLINE_URL = new URL('index.html', self.location).href;

const CORE_ASSETS = [
'index.html',
'data.js',
'lexicon.js',
'manifest.json',
'fonts/bricolage-latin.woff2',
'fonts/bricolage-latin-ext.woff2',
'icons/icon-192.png',
'icons/icon-512.png',
'icons/apple-touch-icon.png'
];

// NOTE: compare against RESOLVED pathnames. A bare 'index.html' will never
// equal url.pathname, which is always absolute ('/index.html').
const DYNAMIC_PATHS = ['index.html', 'data.js', 'lexicon.js']
.map(p => new URL(p, self.location).pathname);

// Only these navigations may replace the cached app shell. Other pages in
// scope (test.html, LICENSE, README.md...) must not become the offline app.
const SHELL_PATHS = ['./', 'index.html'].map(p => new URL(p, self.location).pathname);

// Pre-cache through the browser's HTTP cache (no { cache: 'reload' }): on a
// first visit the page has just downloaded the app and data.js, so they are
// not downloaded a second time (about 125 KB saved per new visitor). Most
// visitors open "./", not "./index.html", so the shell is fetched as "./"
// (same file on GitHub Pages) and stored under the index.html key.
// GitHub Pages sends max-age=600 with an ETag, so anything older is only
// revalidated, and index.html/data.js are network-first after install anyway.
self.addEventListener('install', event => {
event.waitUntil(
caches.open(CACHE_NAME)
.then(cache => Promise.all([
fetch(new URL('./', self.location).href).then(r => {
if (!r.ok) throw new Error('shell ' + r.status);
return cache.put(OFFLINE_URL, r);
}),
cache.addAll(CORE_ASSETS.filter(u => u !== 'index.html'))
]))
.then(() => self.skipWaiting())
);
});

self.addEventListener('activate', event => {
event.waitUntil(
caches.keys()
.then(names => Promise.all(names.map(n => n.startsWith('taukei-fijian-app-') && n !== CACHE_NAME ? caches.delete(n) : null)))
.then(() => self.clients.claim())
);
});

self.addEventListener('fetch', event => {
if (event.request.method !== 'GET') return;

const url = new URL(event.request.url);
if (url.origin !== self.location.origin) return; // let Firebase etc. through

const isNavigation = event.request.mode === 'navigate';
const isDynamic = isNavigation || DYNAMIC_PATHS.includes(url.pathname);

if (isDynamic) {
// A navigation to "/" is stored under the index.html key so the offline
// shell lookup below can always find it.
const key = isNavigation ? OFFLINE_URL : event.request;
const network = fetch(event.request);
// Registered now, while the event is still being handled: a response that
// arrives after the timeout below still refreshes the cache for next time.
event.waitUntil(network.then(response => {
if (response && response.status === 200 && response.type === 'basic' &&
(!isNavigation || SHELL_PATHS.includes(url.pathname))) {
const copy = response.clone(); // clone before the page reads the body
return caches.open(CACHE_NAME).then(cache => cache.put(key, copy));
}
}).catch(() => {}));
// data.js must never fall back to the HTML shell.
const cachedCopy = () => caches.match(key);
event.respondWith(new Promise(resolve => {
let settled = false;
const finish = r => { if (!settled && r) { settled = true; resolve(r); } };
// Slow network: serve the cached copy if there is one, otherwise keep waiting.
const timer = setTimeout(() => cachedCopy().then(finish), NETWORK_TIMEOUT_MS);
network
.then(r => { clearTimeout(timer); finish(r); })
.catch(async () => {
clearTimeout(timer);
finish((await cachedCopy()) || Response.error());
});
}));
return;
}

event.respondWith(
caches.match(event.request).then(cached => {
if (cached) return cached;
return fetch(event.request)
.then(response => {
if (response && response.status === 200 && response.type === 'basic') {
const clone = response.clone();
caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
}
return response;
})
.catch(() => Response.error());
})
);
});

// ─── Daily reminder ──────────────────────────────────────────
// Installed Chrome / Edge apps get a periodic background check. The page
// keeps the reminder setting and whether you practised today in a small
// cache entry (a service worker can't read localStorage). If the reminder
// time has passed today, you haven't practised and nothing was shown yet
// today, a notification is shown.
const REMINDER_CACHE = 'taukei-reminder';
const REMINDER_URL = new URL('reminder-state', self.location).href;

function localDayKey(d) {
const pad = n => String(n).padStart(2, '0');
return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

async function maybeRemind() {
const cache = await caches.open(REMINDER_CACHE);
const res = await cache.match(REMINDER_URL);
if (!res) return;
const state = await res.json();
if (!state.on || !state.time) return;
const now = new Date();
const today = localDayKey(now);
const [h, m] = state.time.split(':').map(Number);
const due = new Date(now); due.setHours(h, m, 0, 0);
if (now < due || state.practisedDay === today || state.notifiedDay === today) return;
await self.registration.showNotification('Time for Fijian', {
body: 'A few minutes of Fijian keeps your streak going. Bula!',
icon: 'icons/icon-192.png',
tag: 'daily-reminder'
});
await cache.put(REMINDER_URL, new Response(JSON.stringify({ ...state, notifiedDay: today }),
{ headers: { 'Content-Type': 'application/json' } }));
}

self.addEventListener('periodicsync', event => {
if (event.tag === 'daily-reminder') event.waitUntil(maybeRemind().catch(() => {}));
});

self.addEventListener('notificationclick', event => {
event.notification.close();
event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
const open = list.find(c => 'focus' in c);
return open ? open.focus() : self.clients.openWindow(new URL('./', self.location).href);
}));
});

// Reminders sent by the GitHub Actions job (scripts/send-reminders.js).
self.addEventListener('push', event => {
let data = {};
try { data = event.data ? event.data.json() : {}; } catch (e) { data = {}; }
event.waitUntil(self.registration.showNotification(data.title || 'Time for Fijian', {
body: data.body || 'A few minutes of Fijian keeps your streak going. Bula!',
icon: 'icons/icon-192.png',
tag: 'daily-reminder'
}));
});
