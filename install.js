(() => {
  'use strict';
  const landing = document.querySelector('#beta-guide');
  const standalone = window.matchMedia('(display-mode: standalone)');
  const installed = () => standalone.matches || navigator.standalone === true;
  const base = new URL('./', location.href).href;
  const ua = navigator.userAgent;
  const apple = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const device = apple ? 'apple' : /Android/.test(ua) ? 'android' : 'desktop';
  const embedded = /FBAN|FBAV|Instagram|TikTok|Line\/|WhatsApp|; wv\)/i.test(ua);
  let invite = null;
  let accepted = false;
  const steps = {
    apple: [
      'Open iTaukei in <b>Safari</b>. Tap <b>Share</b> <svg width="18" height="20" viewBox="0 0 18 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M5 8H2v10h14V8h-3M9 13V2M5 6l4-4 4 4"/></svg>. If needed, tap <b>More</b> first.',
      'Scroll down and tap <b>Add to Home Screen</b>. If it’s missing, look under <b>Edit Actions</b>.',
      'Turn on <b>Open as Web App</b> if shown, then tap <b>Add</b>.'
    ],
    android: [
      'Open iTaukei in <b>Chrome</b> and tap the <b>⋮</b> menu.',
      'Choose <b>Install and create shortcut</b> or <b>Add to Home screen</b>.',
      'Tap <b>Install</b> and confirm. If only a shortcut is offered, you can still use the browser.'
    ],
    desktop: [
      'In <b>Chrome</b> or <b>Edge</b>, look for the install icon in the address bar. Select it and confirm.',
      'In <b>Chrome</b>, you can also use <b>⋮</b>, then <b>Cast, save, and share</b> and <b>Install page as app</b>.',
      'On a recent Mac, open <b>Safari</b> and choose <b>File → Add to Dock</b>.'
    ]
  };

  function guide() {
    const box = document.createElement('div');
    box.className = 'bi-guide';
    box.innerHTML = `
      <p class="bi-summary">Add an icon for quick access, or keep learning in your browser.</p>
      <button class="bi-install" type="button" hidden>Install iTaukei</button>
      <details class="bi-copy">
        <summary>Opened in a messaging app?</summary>
        <p>Open the link in Safari on iPhone or iPad, or Chrome on Android. If your app has no “Open in browser” option, copy this link and paste it into your browser.</p>
        <input type="text" aria-label="iTaukei link" readonly>
        <button type="button">Copy link</button>
      </details>
      <div class="bi-devices" role="group" aria-label="Show installation steps for">
        <button type="button" data-device="apple">iPhone / iPad</button>
        <button type="button" data-device="android">Android</button>
        <button type="button" data-device="desktop">Computer</button>
      </div>
      <ol aria-live="polite"></ol>
      <div class="bi-offline"><strong>Going offline?</strong>
      Open the app from its new icon while online. Let it load, then try opening it in airplane mode before you leave. Sync needs a connection.</div>
      <p class="bi-summary">Progress stays on this device unless you sign in. If you’ve already started, export a backup in Settings before switching browsers or installing.</p>
      <p class="bi-status" role="status"></p>`;
    const find = s => box.querySelector(s);
    const status = find('.bi-status');
    const copy = find('.bi-copy');
    copy.open = embedded;
    const input = find('input');
    input.value = landing ? new URL('beta.html', base).href : base;
    input.onclick = () => input.select();
    find('.bi-copy button').onclick = async () => {
      try {
        await navigator.clipboard.writeText(input.value);
        status.textContent = 'Link copied.';
        find('.bi-copy button').textContent = 'Copied';
      } catch {
        input.focus();
        input.select();
        status.textContent = 'Select the link and choose Copy.';
      }
    };
    const buttons = box.querySelectorAll('[data-device]');
    const select = name => {
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.device === name)));
      find('ol').innerHTML = steps[name].map(line => '<li>' + line + '</li>').join('');
      find('.bi-install').hidden = !invite || name !== device || accepted || installed();
    };
    buttons.forEach(b => { b.onclick = () => select(b.dataset.device); });
    select(device);
    find('.bi-install').onclick = async () => {
      if (!invite || installed()) return;
      const event = invite;
      invite = null;
      update();
      try {
        await event.prompt();
        const { outcome } = await event.userChoice;
        accepted = outcome === 'accepted';
        status.textContent = accepted ? 'Check your device for the iTaukei icon.' : 'You can keep using your browser.';
      } catch {
        status.textContent = 'Use the steps above to install from your browser.';
      }
    };
    return box;
  }

  function update() {
    document.querySelectorAll('.bi-install').forEach(b => {
      const active = b.closest('.bi-guide').querySelector('[aria-pressed="true"]');
      b.hidden = !invite || accepted || installed() || active?.dataset.device !== device;
    });
    document.querySelectorAll('.bi-settings').forEach(g => { g.hidden = accepted || installed(); });
    if (landing && installed()) location.replace(base);
  }

  window.BetaInstall = {
    open() {
      if (installed()) return;
      if (landing) landing.scrollIntoView({block: 'start'});
      else if (typeof Sheet !== 'undefined') Sheet.open({title:'Install iTaukei', body:guide()});
      else location.assign(new URL('beta.html', base).href);
    },
    addSettingsRow(app, parent) {
      if (installed() || accepted) return;
      const row = app.makeRow({ icon:'📱', title:'Install iTaukei', sub:'Quick access and offline tips',
        chevron:true, onClick:() => window.BetaInstall.open() });
      app.makeGroup(parent, null, [row]).classList.add('bi-settings');
    }
  };
  window.addEventListener('beforeinstallprompt', event => {
    if (installed() || accepted || typeof event.prompt !== 'function') return;
    event.preventDefault();
    invite = event;
    update();
  });
  window.addEventListener('appinstalled', () => {
    accepted = true;
    invite = null;
    update();
    document.querySelectorAll('.bi-guide .bi-status').forEach(el => {
      el.textContent = 'iTaukei installed. Open the new icon while online to prepare for offline use.';
    });
  });
  standalone.addEventListener?.('change', update);
  if (landing) {
    if (installed()) { location.replace(base); return; }
    try {
      const theme = localStorage.getItem('taukei_theme');
      if (theme === 'dark' || theme === 'light') document.documentElement.dataset.theme = theme;
    } catch { /* follow system appearance */ }
    landing.appendChild(guide());
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {
      landing.querySelector('.bi-status').textContent = 'Offline setup is unavailable. Try opening the app while online.';
    });
  }
})();
