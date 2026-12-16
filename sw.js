/* iTaukei PWA. Bump APP_VERSION on release, including changes to offline
   assets. Install the complete set before taking control. Existing lessons
   stay in memory and the page decides when it can safely refresh. */
const APP_VERSION = 'v16.1-preview';
const CACHE_PREFIX = 'taukei-fijian-app-';
const CACHE_NAME = CACHE_PREFIX + APP_VERSION;
const NETWORK_TIMEOUT_MS = 4000;
const CORE_ASSETS = [
  'index.html', 'firebase-config.js', 'data.js', 'lexicon.js', 'manifest.json',
  'dictionary.js', 'dictionary.css',
  'beta.html', 'beta-qr.png', 'install.js', 'install.css',
  'feedback.js', 'feedback.css', 'onboarding.js', 'updates.js', 'inbox.js', 'usage.js',
  'conversations.js', 'conversations.css',
  'fonts/bricolage-latin.woff2', 'fonts/bricolage-latin-ext.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'
];
const assetURL = name => new URL(name, self.location.href).href;
const OFFLINE_URL = assetURL('index.html');
const assetKeys = new Set(CORE_ASSETS.map(assetURL));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Batch addition is atomic. If a download fails, keep the working release.
    await cache.addAll(CORE_ASSETS.map(name => new Request(assetURL(name), { cache: 'no-cache' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(n => n.startsWith(CACHE_PREFIX) && n !== CACHE_NAME)
      .map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});

// No app shell fallback for unrelated pages, scripts, or third-party requests.
// An installed beta link with a campaign query still gets its own offline page.
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  url.search = '';
  url.hash = '';
  const key = url.href === assetURL('./') ? OFFLINE_URL : url.href;
  if (!assetKeys.has(key)) return;
  const cache = caches.open(CACHE_NAME);
  const cached = cache.then(store => store.match(key)).catch(() => null);
  if (!/\.(?:html|js|css|json)$/.test(key)) {
    event.respondWith(cached.then(copy => copy || fetch(request)));
    return;
  }

  // Revalidate changing content even on a content-only deploy. Normalize the
  // key so a cache-busting query never creates another offline copy.
  const network = fetch(request, { cache: 'no-cache' });
  event.waitUntil(network.then(response => {
    if (response.status !== 200 || response.type !== 'basic' || response.redirected) return;
    const copy = response.clone();
    return cache.then(store => store.put(key, copy));
  }).catch(() => {}));
  event.respondWith(new Promise(resolve => {
    const fallback = async failed => {
      const copy = await cached;
      if (copy) resolve(copy);
      else if (failed) resolve(Response.error());
    };
    const timer = setTimeout(() => fallback(false), NETWORK_TIMEOUT_MS);
    network.then(async response => {
      clearTimeout(timer);
      resolve(response.ok ? response : (await cached) || response);
    }, () => {
      clearTimeout(timer);
      fallback(true);
    });
  }));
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
