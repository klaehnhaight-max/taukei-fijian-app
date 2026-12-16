// Independent of learner accounts, progress, feedback and device-only Insights.
// Increment packets are immutable. Retrying a packet reuses its document ID.
(() => {
  'use strict';
  if (window.BetaUsage) return;
  const prefix = 'taukei_beta_usage_v1_';
  const pref = prefix + 'choice', identity = prefix + 'identity', queue = prefix + 'queue';
  const production = window.top === window && location.origin === 'https://klaehnhaight-max.github.io'
    && /^\/taukei-fijian-app\/(index\.html)?$/.test(location.pathname);
  const idle = 60000, gap = 30 * 60000, dayMs = 86400000;
  const random = () => crypto.randomUUID().replaceAll('-', '');
  const id = s => typeof s === 'string' && /^[a-f0-9]{32}$/.test(s);
  const date = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
  // Fiji time (UTC+12), independent of the learner's device time zone.
  const day = ms => new Date(ms + 12 * 3600000).toISOString().slice(0,10);
  const mode = navigator.standalone || window.matchMedia?.('(display-mode: standalone)').matches ? 'app' : 'browser';
  let visit, pending, tick, timer, sending, retryAt = 0, delay = 15000;
  let mayResume = false;
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  }
  function save(key, value) {
    try {
      if (value == null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch { return false; }
  }
  function choice() {
    const value = read(pref);
    return value === 'yes' || value === 'no' ? value : null;
  }
  function allowed() {
    return !navigator.globalPrivacyControl && !['1','yes'].includes(navigator.doNotTrack)
      && window.doNotTrack !== '1'
      && window.Insights?.enabled() === true;
  }
  function isEnabled() { return choice() === 'yes' && allowed(); }
  function forget() {
    mayResume = false;
    clearInterval(timer);
    sending?.abort();
    timer = sending = visit = pending = null;
    retryAt = 0;
    delay = 15000;
    const removed = save(identity, null);
    return save(queue, null) && removed;
  }
  function disable() {
    // Forget a saved opt-in even if storage is too full to write a new choice.
    const saved = save(pref, 'no') || save(pref, null);
    return forget() && saved;
  }
  function clear() {
    const saved = save(pref, null);
    return forget() && saved;
  }

  // Keep at most 32 recent packets offline. Ignore malformed/foreign entries.
  function outbox() {
    const items = read(queue);
    if (!Array.isArray(items)) return [];
    const oldest = day(Date.now() - 7 * dayMs);
    return items.slice(-32).filter(x => id(x?.key)
      && x.device === visit.device && id(x.session) && date(x.day) && x.day >= oldest
      && x.firstDay === visit.firstDay && ['app','browser'].includes(x.mode)
      && [x.seconds,x.starts,x.finishes].every(n => Number.isInteger(n) && n >= 0)
      && x.seconds <= 3600 && x.starts <= 100 && x.finishes <= 100);
  }
  async function drain() {
    if (!production || !visit || sending || !isEnabled() || navigator.onLine === false
        || Date.now() < retryAt || typeof firebaseConfig === 'undefined') return;
    const x = outbox()[0];
    if (!x) return;
    const root = 'projects/' + firebaseConfig.projectId + '/databases/(default)/documents';
    const fields = {};
    for (const k of ['device','session','day','firstDay','mode']) fields[k] = {stringValue:x[k]};
    for (const k of ['seconds','starts','finishes']) fields[k] = {integerValue:String(x[k])};
    const write = {
      update: {name:root + '/betaUsage/' + x.key, fields},
      currentDocument:{exists:false},
      updateTransforms:[{fieldPath:'createdAt',setToServerValue:'REQUEST_TIME'}]
    };
    const job = sending = new AbortController();
    const timeout = setTimeout(() => job.abort(), 12000);
    try {
      const response = await fetch('https://firestore.googleapis.com/v1/' + root + ':commit?key=' + firebaseConfig.apiKey, {
        method:'POST', credentials:'omit', referrerPolicy:'no-referrer', keepalive:true,
        headers:{'Content-Type':'application/json'}, body:JSON.stringify({writes:[write]}), signal:job.signal
      });
      if (sending !== job || !isEnabled()) return;
      // A retry may find the first write already committed. Never re-key a packet.
      if (!response.ok && ![400,403,409].includes(response.status)) throw Error();
      const rest = outbox().filter(item => item.key !== x.key);
      if (!save(queue, rest.length ? rest : null)) throw Error();
      retryAt = 0;
      delay = 15000;
    } catch {
      if (sending === job) {
        retryAt = Date.now() + delay;
        delay = Math.min(delay * 2, 300000);
      }
      return;
    } finally {
      clearTimeout(timeout);
      if (sending === job) sending = null;
    }
    if (!document.hidden) drain();
  }
  function flush(initial = false) {
    if (!visit || !pending) return;
    if (!isEnabled()) return forget();
    const seconds = Math.floor(pending.ms / 1000);
    const {starts, finishes} = pending;
    if (initial || seconds || starts || finishes) {
      const packet = {key:random(), device:visit.device, session:visit.session,
        firstDay:visit.firstDay, day:pending.day, mode, seconds, starts, finishes};
      if (!save(queue, [...outbox().slice(-31), packet])) return;
      pending.ms %= 1000;
      pending.starts = pending.finishes = 0;
    }
    drain();
  }
  function begin(now) {
    const prior = read(identity);
    const known = id(prior?.device) && date(prior.firstDay) && prior.firstDay <= day(now);
    const resume = known && id(prior.session) && Number.isSafeInteger(prior.last)
      && now >= prior.last && now - prior.last < gap;
    visit = {device:known ? prior.device : random(), firstDay:known ? prior.firstDay : day(now),
      session:resume ? prior.session : random(), last:now};
    tick = now;
    pending = {day:day(now), ms:0, starts:0, finishes:0};
    if (!save(identity, visit)) return forget();
    flush(!resume);
  }
  function sample(now) {
    const end = Math.min(now, visit.last + idle);
    if (end > tick) {
      if (day(end) !== pending.day) {
        const midnight = Date.parse(day(end) + 'T00:00:00+12:00');
        pending.ms += Math.max(0, midnight - tick);
        flush();
        pending.day = day(end);
        tick = midnight;
      }
      pending.ms += end - tick;
    }
    tick = now;
  }
  function activity(counter) {
    if (document.hidden) return;
    // Some webviews deliver input before (or instead of) a window focus event.
    if (!timer && mayResume) sync(true);
    if (!timer || !visit) return;
    const now = Date.now();
    if (now - visit.last >= idle || counter) {
      if (!isEnabled()) return forget();
      sample(now);
      if (now - visit.last >= gap) {
        flush();
        begin(now);
        if (!visit) return;
      } else if (pending.day !== day(now)) {
        flush();
        pending.day = day(now);
      }
    }
    visit.last = now;
    if (counter && ++pending[counter] >= 100) flush();
  }
  function checkpoint(hide = false) {
    if (!timer || !visit) return;
    if (!isEnabled()) return forget();
    const now = Date.now();
    sample(now);
    const saved = read(identity);
    if (!saved || saved.last < visit.last) save(identity, visit);
    if (hide || pending.ms >= 120000 || now - visit.last >= idle || pending.finishes) flush();
    else drain();
    if (hide) {
      clearInterval(timer);
      timer = null;
    }
  }
  function sync(interaction = false) {
    if (!isEnabled()) {
      if (choice() === 'yes') disable();
      else forget();
      return;
    }
    mayResume = true;
    if (!production || document.hidden || timer || !window.crypto?.randomUUID) return;
    if (!interaction && !document.hasFocus()) return;
    begin(Date.now());
    if (visit) timer = setInterval(checkpoint, 15000);
  }
  function enable() {
    if (!allowed() || !save(pref, 'yes')) return false;
    sync(true);
    return isEnabled();
  }
  window.BetaUsage = {
    choice, enable, disable, isEnabled, clear, sync,
    startLesson:() => activity('starts'), finishLesson:() => activity('finishes')
  };
  if (!production) return;
  for (const type of ['pointerdown','keydown','wheel','touchstart']) {
    window.addEventListener(type, () => {
      // Scrolling over an unfocused window needn't move focus to it.
      if (timer || type !== 'wheel') activity();
    }, {passive:true,capture:true});
  }
  document.addEventListener('visibilitychange', () => document.hidden ? checkpoint(true) : sync());
  window.addEventListener('blur', () => checkpoint(true));
  window.addEventListener('focus', () => sync());
  window.addEventListener('pagehide', () => checkpoint(true));
  window.addEventListener('pageshow', () => sync());
  window.addEventListener('online', () => { retryAt = 0; drain(); });
  window.addEventListener('storage', e => {
    if (e.key && e.key !== pref && e.key !== window.Insights?.offKey) return;
    // A peer can see the opt-in before its new browser ID. Never start a
    // visit from a storage event, but apply opt-outs immediately in every tab.
    if (isEnabled()) mayResume = true;
    else sync();
  });
  sync();
})();
