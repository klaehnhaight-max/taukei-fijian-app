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

  const rows = await api(`${DOCS}:runQuery`, { method: 'POST', body: JSON.stringify({
    structuredQuery: {
      from: [{ collectionId: 'pushSubscriptions' }],
      where: { fieldFilter: { field: { fieldPath: 'on' }, op: 'EQUAL', value: { booleanValue: true } } }
    }
  }) }, token);

  if (!Array.isArray(rows)) throw new Error('Unexpected query response');
  const now = new Date();
  let sent = 0, removed = 0, checked = 0, dropped = 0;
  for (const row of rows) {
    if (!row.document) continue;
    checked++;
    const name = row.document.name; // projects/.../documents/pushSubscriptions/<id>
    const sub = fromFields(row.document.fields);
    if (!isDue(sub, now)) continue;
    if (!pushServiceAllowed(sub.endpoint)) {
      // The rules no longer accept such a document; drop any written before.
      await api(`https://firestore.googleapis.com/v1/${name}`, { method: 'DELETE' }, token).catch(() => {});
      dropped++;
      continue;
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
        await api(`https://firestore.googleapis.com/v1/${name}`, { method: 'DELETE' }, token).catch(() => {});
        removed++;
      } else {
        console.log(`Could not send one reminder: ${e.statusCode || ''} ${e.message}`.replace(/[\r\n]+/g, ' ').slice(0, 200));
      }
      continue;
    }
    // Sent: note it, so the next run doesn't send it again. Kept apart from
    // the send so a failed note isn't reported as a failed send.
    await api(`https://firestore.googleapis.com/v1/${name}?updateMask.fieldPaths=lastSentDay&currentDocument.exists=true`,
      { method: 'PATCH', body: JSON.stringify({ fields: { lastSentDay: { stringValue: today } } }) }, token)
      .catch(e => console.log(`Could not record a sent reminder: ${e.message}`.replace(/[\r\n]+/g, ' ').slice(0, 200)));
  }
  console.log(`Checked ${checked} device(s); sent ${sent} reminder(s); removed ${removed} expired; dropped ${dropped} with an unknown push service.`);
}

module.exports = { localNow, isDue, fromFields, pushServiceAllowed };
if (require.main === module) {
  main().catch(err => { console.error(err.message); process.exit(1); });
}
