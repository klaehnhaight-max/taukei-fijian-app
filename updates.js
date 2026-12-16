// Loaded once after App.init(). A worker can install in the background
// without restarting a lesson, replacing a form or dismissing an open sheet.
(() => {
  'use strict';
  if (!window.App || window.AppUpdates) return;

  const note = 'Usage sharing is off by default. You can now share visit and lesson counts to help improve the beta.';
  const workers = navigator.serviceWorker;
  let ready = false;
  let timer;
  let registration;
  let lastCheck = 0;
  const CHECK_INTERVAL = 30 * 60 * 1000;
  const IDLE_MS = 12000;

  function canRefresh() {
    if (document.visibilityState !== 'visible' || App.currentScreen !== 'home') return false;
    if (window.Overlay?.stack?.length || window.TabBar?.menuOpen || window.Drawer?.isOpen()) return false;
    if (document.querySelector('dialog[open], [role="dialog"][aria-modal="true"], .home-hero .intro-card')) return false;
    if (document.activeElement?.matches('input, textarea, select, [contenteditable="true"], :focus-visible')) return false;
    if (window.DataManager?._storageWarningShown || document.getElementById('scroller')?.scrollTop > 0) return false;
    const sync = window.FirebaseSync;
    return !(sync?.syncInProgress || sync?._syncDebounceTimer || sync?._resyncNeeded || sync?._retryOnline);
  }

  window.AppUpdates = {
    canRefresh,
    settingsRow() {
      const row = App.makeRow({
        title: 'What’s new · Beta 16',
        sub: note + (ready ? ' Update ready. Return to Learn or reopen the app to finish.' : '')
      });
      row.dataset.release = '16';
      return row;
    }
  };

  // Avoid running a second worker lifecycle for the hidden test frame.
  if (!workers || window.top !== window || !/^https?:$/.test(location.protocol)) return;
  let controlled = Boolean(workers.controller);

  function schedule() {
    if (!ready) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!ready || !canRefresh()) return;
      ready = false;
      location.reload();
    }, IDLE_MS);
  }
  workers.addEventListener('controllerchange', () => {
    if (!workers.controller) return;
    // The first installation claims this window too. It isn't an upgrade.
    if (!controlled) { controlled = true; return; }
    ready = true;
    schedule();
  });

  function check() {
    schedule();
    if (!registration || navigator.onLine === false || document.visibilityState !== 'visible') return;
    if (Date.now() - lastCheck < CHECK_INTERVAL) return;
    lastCheck = Date.now();
    registration.update().catch(() => { lastCheck = 0; });
  }

  // Only an activated upgrade arms the timer. Return to Learn and pause
  // before reloading. If busy, the next interaction or resume retries.
  for (const event of ['pointerdown', 'pointerup', 'keydown', 'scroll', 'focusin']) {
    document.addEventListener(event, schedule, {capture: true, passive: true});
  }
  window.addEventListener('online', check);
  window.addEventListener('pageshow', check);
  document.addEventListener('visibilitychange', check);
  workers.register('sw.js', {updateViaCache: 'none'}).then(reg => {
    registration = reg;
    lastCheck = Date.now();
    setInterval(check, CHECK_INTERVAL);
  }).catch(() => {
    // Offline or unsupported. The current page and saved progress stay usable.
    console.warn('iTaukei could not check for offline updates.');
  });
})();
