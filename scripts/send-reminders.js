// Sends daily reminder notifications (Web Push) to devices that turned the
// reminder on and haven't practised yet today. Run every 15 minutes by
// .github/workflows/reminders.yml.
//
// Each device that turns the reminder on writes one document to the
// Firestore collection pushSubscriptions (see push/firestore.rules): its push
// endpoint and keys, reminder time, time zone, and the last local day it
// practised. Only the reminder bot's Firebase account can read that
// collection, so this script signs in as the bot first.
//
// Each document also has nextDue, the time (ISO, UTC) its reminder is next
// due, so a run reads only the documents that are due (query nextDue <= now)
// instead of every subscription 96 times a day. After a document is handled,
// nextDue moves to tomorrow's reminder time.
//
// Needs the repository secret PUSH_SECRET, a JSON object:
//   { "email": "...", "password": "...", "vapidPrivateKey": "..." }
// Without it the script says so and exits without error.
'use strict';

const API_KEY = 'AIzaSyC41DGvskOwRMasJwpvzpLKIhMpUWa1N-U'; // public web key, same as index.html
const PROJECT = 'fijian-langue-app';
const VAPID_PUBLIC_KEY = 'BHWC2VMZSBr9M-VIYWqWz4nFclhSdWwHvg_iy0fAw2e-76oJ0Z-y3OXTv6Y1wj6oyK3G1CaFvXAFmsnw_vncBzA';
const VAPID_SUBJECT = 'https://klaehnhaight-max.github.io/taukei-fijian-app/';
const DOCS = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`;
// A reminder that couldn't go out at its time (a late run) still goes out
// for up to this many minutes; after that the day is skipped.
const LATE_WINDOW_MIN = 6 * 60;
// Anyone can write a subscription document, so only send to the browsers'
// own push services (Chrome/Edge/Android: FCM, Firefox: Mozilla, Safari:
// Apple, legacy Edge: WNS). Keep in step with push/firestore.rules.
const PUSH_HOSTS = /^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|[a-z0-9.-]+\.push\.apple\.com|[a-z0-9-]+\.notify\.windows\.com)$/;
// One slow or silent push server must not hold up everyone else's reminder.
const PUSH_TIMEOUT_MS = 10000;
// Pushes sent at once, and how long a run may keep starting new ones (the
// workflow's timeout-minutes is 5, and setup takes about a minute).
const SEND_CONCURRENCY = 20;
const TIME_BUDGET_MS = 3 * 60 * 1000;

// Local date ("2026-12-15") and minutes since midnight in a time zone.
function localNow(timeZone, now = new Date()) {
  let parts;
  try {
    parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
      timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(now).map(p => [p.type, p.value]));
  } catch (e) {
    return null; // unknown time zone
  }
  return { day: `${parts.year}-${parts.month}-${parts.day}`, minutes: (+parts.hour % 24) * 60 + +parts.minute };
}

// Should this subscription get a reminder now?
function isDue(sub, now = new Date()) {
  if (!sub.on || !sub.endpoint || !/^\d{2}:\d{2}$/.test(sub.time || '')) return false;
  const local = localNow(sub.tz || 'UTC', now);
  if (!local) return false;
  const [h, m] = sub.time.split(':').map(Number);
  const late = local.minutes - (h * 60 + m);
  return late >= 0 && late < LATE_WINDOW_MIN &&
    sub.practisedDay !== local.day && sub.lastSentDay !== local.day;
}

// Is this endpoint a real browser push service (https, default port)?
function pushServiceAllowed(endpoint) {
  let u;
  try { u = new URL(endpoint); } catch (e) { return false; }
  return u.protocol === 'https:' && u.port === '' && !u.username && !u.password && PUSH_HOSTS.test(u.hostname);
}

// The UTC instant (Date) at which the wall clock in timeZone shows
// "day" ("2026-12-15") at "time" ("19:00"). Handles DST by re-checking the
// zone's offset at the first guess.
function zonedInstant(day, time, timeZone) {
  const [y, mo, d] = day.split('-').map(Number);
  const [h, m] = time.split(':').map(Number);
  const wall = Date.UTC(y, mo - 1, d, h, m);
  const offset = t => {
    const l = localNow(timeZone, new Date(t));
    const [ly, lmo, ld] = l.day.split('-').map(Number);
    return Date.UTC(ly, lmo - 1, ld) + l.minutes * 60000 - Math.floor(t / 60000) * 60000;
  };
  let t = wall - offset(wall);
  const o2 = offset(t);
  if (wall - o2 !== t) t = wall - o2;
  return new Date(t);
}

// The day after "2026-12-15".
function nextDay(day) {
  const [y, mo, d] = day.split('-').map(Number);
  return new Date(Date.UTC(y, mo - 1, d + 1)).toISOString().slice(0, 10);
}

// When this subscription should next be looked at, as an ISO string the
// job's query compares with "now" (nextDue <= now). 'never' sorts after
// every date, so turned-off devices are never read. A reminder still due
// today keeps today's time; otherwise it moves to tomorrow's.
function nextDueFor(sub, now = new Date()) {
  if (!sub.on || !sub.endpoint || !/^\d{2}:\d{2}$/.test(sub.time || '')) return 'never';
  const local = localNow(sub.tz || 'UTC', now);
  if (!local) return 'never';
  const today = zonedInstant(local.day, sub.time, sub.tz || 'UTC');
  const doneToday = sub.practisedDay === local.day || sub.lastSentDay === local.day ||
    now.getTime() - today.getTime() >= LATE_WINDOW_MIN * 60000;
  return (doneToday ? zonedInstant(nextDay(local.day), sub.time, sub.tz || 'UTC') : today).toISOString();
}

// Runs fn over items with at most `limit` running at once.
async function pool(items, limit, fn) {
  let i = 0;
  const worker = async () => { while (i < items.length) { const item = items[i++]; await fn(item); } };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
}

// Firestore REST values <-> plain values (strings, booleans, maps only).
function fromFields(fields = {}) {
  const out = {};
  for (const [k, v] of Object.entries(fields)) {
    if ('stringValue' in v) out[k] = v.stringValue;
    else if ('booleanValue' in v) out[k] = v.booleanValue;
    else if ('integerValue' in v) out[k] = Number(v.integerValue);
    else if ('mapValue' in v) out[k] = fromFields(v.mapValue.fields);
  }
  return out;
}

async function api(url, opts, token) {
  const res = await fetch(url, {
    ...opts,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${res.status} ${JSON.stringify(body.error || body).slice(0, 200)}`);
  return body;
}

async function main() {
  let secret;
  try { secret = JSON.parse(process.env.PUSH_SECRET || ''); } catch (e) { secret = null; }
  if (!secret || !secret.email || !secret.password || !secret.vapidPrivateKey) {
    console.log('PUSH_SECRET is not set up yet, so no reminders were sent.');
    return;
  }
  // GitHub masks the whole secret, not the fields inside it; mask each one
  // so a value can never show up in the log on its own.
  for (const v of [secret.email, secret.password, secret.vapidPrivateKey]) console.log(`::add-mask::${v}`);
  const webpush = require('web-push');
  webpush.setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC_KEY, secret.vapidPrivateKey);

  const auth = await api(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${API_KEY}`,
    { method: 'POST', body: JSON.stringify({ email: secret.email, password: secret.password, returnSecureToken: true }) });
  const token = auth.idToken;

  const query = async where => {
    const rows = await api(`${DOCS}:runQuery`, { method: 'POST', body: JSON.stringify({
      structuredQuery: { from: [{ collectionId: 'pushSubscriptions' }], where }
    }) }, token);
    if (!Array.isArray(rows)) throw new Error('Unexpected query response');
    return rows;
  };
  const now = new Date();
  // Only documents whose reminder time has come (each costs one read), not
  // every subscription every 15 minutes.
  const rows = await query({ fieldFilter: { field: { fieldPath: 'nextDue' }, op: 'LESS_THAN_OR_EQUAL', value: { stringValue: now.toISOString() } } });
  // Once a day (12:00-12:14 UTC run), or when run by hand with FULL_SCAN=1,
  // also look at subscriptions saved before nextDue existed, and give them one.
  if (process.env.FULL_SCAN === '1' || (now.getUTCHours() === 12 && now.getUTCMinutes() < 15)) {
    const all = await query({ fieldFilter: { field: { fieldPath: 'on' }, op: 'EQUAL', value: { booleanValue: true } } });
    for (const row of all) if (row.document && !(row.document.fields || {}).nextDue) rows.push(row);
  }

  const started = Date.now();
  let sent = 0, removed = 0, checked = 0, dropped = 0, deferred = 0;
  const log = msg => console.log(msg.replace(/[\r\n]+/g, ' ').slice(0, 200));
  const remove = name => api(`https://firestore.googleapis.com/v1/${name}`, { method: 'DELETE' }, token).catch(() => {});
  const patch = (name, fields) => api(`https://firestore.googleapis.com/v1/${name}?` +
    Object.keys(fields).map(f => 'updateMask.fieldPaths=' + f).join('&') + '&currentDocument.exists=true',
    { method: 'PATCH', body: JSON.stringify({ fields }) }, token);
  await pool(rows.filter(r => r.document), SEND_CONCURRENCY, async row => {
    // Leave the rest for the next run rather than hit the job's timeout;
    // their nextDue is still in the past, so the next run picks them up.
    if (Date.now() - started > TIME_BUDGET_MS) { deferred++; return; }
    checked++;
    const name = row.document.name; // projects/.../documents/pushSubscriptions/<id>
    const sub = fromFields(row.document.fields);
    if (!isDue(sub, now)) {
      // Practised already, too late, or turned off: next look is tomorrow.
      await patch(name, { nextDue: { stringValue: nextDueFor(sub, now) } })
        .catch(e => log(`Could not move a reminder to tomorrow: ${e.message}`));
      return;
    }
    if (!pushServiceAllowed(sub.endpoint)) {
      // The rules no longer accept such a document; drop any written before.
      await remove(name);
      dropped++;
      return;
    }
    const today = localNow(sub.tz || 'UTC', now).day;
    try {
      await webpush.sendNotification(
        { endpoint: sub.endpoint, keys: { p256dh: sub.keys && sub.keys.p256dh, auth: sub.keys && sub.keys.auth } },
        JSON.stringify({ title: 'Time for Fijian', body: 'A few minutes of Fijian keeps your streak going. Bula!' }),
        { TTL: 6 * 60 * 60, urgency: 'normal', timeout: PUSH_TIMEOUT_MS });
      sent++;
    } catch (e) {
      // 404 / 410: the browser dropped this subscription; forget it.
      if (e.statusCode === 404 || e.statusCode === 410) {
        await remove(name);
        removed++;
      } else {
        log(`Could not send one reminder: ${e.statusCode || ''} ${e.message}`);
      }
      return;
    }
    // Sent: note it, so the next run doesn't send it again, and move nextDue
    // to tomorrow. Kept apart from the send so a failed note isn't reported
    // as a failed send.
    sub.lastSentDay = today;
    await patch(name, { lastSentDay: { stringValue: today }, nextDue: { stringValue: nextDueFor(sub, now) } })
      .catch(e => log(`Could not record a sent reminder: ${e.message}`));
  });
  console.log(`Checked ${checked} device(s); sent ${sent} reminder(s); removed ${removed} expired; dropped ${dropped} with an unknown push service; left ${deferred} for the next run.`);
}

module.exports = { localNow, isDue, fromFields, pushServiceAllowed, zonedInstant, nextDueFor, pool };
if (require.main === module) {
  main().catch(err => { console.error(err.message); process.exit(1); });
}
