// Checks when send-reminders.js decides a reminder is due. Run: node scripts/send-reminders.test.js
'use strict';
const assert = require('assert');
const { localNow, isDue, fromFields, pushServiceAllowed, zonedInstant, nextDueFor, pool } = require('./send-reminders');

const at = (iso) => new Date(iso);
// Fiji is UTC+12 in December.
const fiji = { on: true, endpoint: 'https://push.example/x', time: '19:00', tz: 'Pacific/Fiji' };

assert.deepStrictEqual(localNow('Pacific/Fiji', at('2026-12-15T07:30:00Z')), { day: '2026-12-15', minutes: 19 * 60 + 30 });
assert.strictEqual(localNow('Not/AZone', at('2026-12-15T07:30:00Z')), null);

assert.strictEqual(isDue(fiji, at('2026-12-15T06:45:00Z')), false, 'before 7 PM Fiji');
assert.strictEqual(isDue(fiji, at('2026-12-15T07:05:00Z')), true, 'just after 7 PM Fiji');
assert.strictEqual(isDue({ ...fiji, practisedDay: '2026-12-15' }, at('2026-12-15T07:05:00Z')), false, 'already practised today');
assert.strictEqual(isDue({ ...fiji, practisedDay: '2026-12-14' }, at('2026-12-15T07:05:00Z')), true, 'practised yesterday only');
assert.strictEqual(isDue({ ...fiji, lastSentDay: '2026-12-15' }, at('2026-12-15T07:20:00Z')), false, 'one reminder a day');
assert.strictEqual(isDue(fiji, at('2026-12-15T13:30:00Z')), false, 'more than 6 hours late: skip the day');
assert.strictEqual(isDue({ ...fiji, on: false }, at('2026-12-15T07:05:00Z')), false, 'turned off');
assert.strictEqual(isDue({ ...fiji, time: '7pm' }, at('2026-12-15T07:05:00Z')), false, 'bad time format');
assert.strictEqual(isDue({ ...fiji, tz: 'America/Los_Angeles' }, at('2026-12-16T03:05:00Z')), true, 'other time zones use their own clock');

assert.deepStrictEqual(fromFields({ on: { booleanValue: true }, keys: { mapValue: { fields: { auth: { stringValue: 'a' } } } } }),
  { on: true, keys: { auth: 'a' } });

assert.strictEqual(pushServiceAllowed('https://fcm.googleapis.com/fcm/send/abc:APA91b'), true, 'Chrome / Android');
assert.strictEqual(pushServiceAllowed('https://updates.push.services.mozilla.com/wpush/v2/gAAAA'), true, 'Firefox');
assert.strictEqual(pushServiceAllowed('https://web.push.apple.com/QGabc'), true, 'Safari');
assert.strictEqual(pushServiceAllowed('https://wns2-par02p.notify.windows.com/w/?token=abc'), true, 'Windows');
assert.strictEqual(pushServiceAllowed('https://attacker.example/x'), false, 'unknown host');
assert.strictEqual(pushServiceAllowed('https://fcm.googleapis.com.evil.com/x'), false, 'look-alike host');
assert.strictEqual(pushServiceAllowed('https://fcm.googleapis.com:8443/x'), false, 'other port');
assert.strictEqual(pushServiceAllowed('http://fcm.googleapis.com/x'), false, 'not https');
assert.strictEqual(pushServiceAllowed('not a url'), false, 'not a URL');

// nextDue: the instant the job's query starts returning a subscription.
assert.strictEqual(zonedInstant('2026-12-15', '19:00', 'Pacific/Fiji').toISOString(), '2026-12-15T07:00:00.000Z');
assert.strictEqual(zonedInstant('2026-07-01', '19:00', 'America/New_York').toISOString(), '2026-07-01T23:00:00.000Z', 'summer time');
assert.strictEqual(zonedInstant('2026-12-01', '19:00', 'America/New_York').toISOString(), '2026-12-02T00:00:00.000Z', 'winter time');
assert(['2026-03-08T06:30:00.000Z', '2026-03-08T07:30:00.000Z'].includes(zonedInstant('2026-03-08', '02:30', 'America/New_York').toISOString()), 'a time skipped by DST still gets an instant within the hour');
assert.strictEqual(nextDueFor(fiji, at('2026-12-15T05:00:00Z')), '2026-12-15T07:00:00.000Z', 'later today');
assert.strictEqual(nextDueFor(fiji, at('2026-12-15T07:05:00Z')), '2026-12-15T07:00:00.000Z', 'due now, not sent yet');
assert.strictEqual(nextDueFor({ ...fiji, lastSentDay: '2026-12-15' }, at('2026-12-15T07:05:00Z')), '2026-12-16T07:00:00.000Z', 'sent: tomorrow');
assert.strictEqual(nextDueFor({ ...fiji, practisedDay: '2026-12-15' }, at('2026-12-15T05:00:00Z')), '2026-12-16T07:00:00.000Z', 'practised: tomorrow');
assert.strictEqual(nextDueFor(fiji, at('2026-12-15T13:30:00Z')), '2026-12-16T07:00:00.000Z', 'too late today: tomorrow');
assert.strictEqual(nextDueFor({ ...fiji, on: false }, at('2026-12-15T05:00:00Z')), 'never');
assert('never' > '2099-12-31T00:00:00.000Z', "'never' sorts after every date");
// A due subscription's nextDue is never after "now", so the query finds it.
for (let mins = 0; mins < 24 * 60; mins += 15) {
  const now = new Date(Date.UTC(2026, 11, 15, 0, mins));
  const sub = { ...fiji, tz: 'America/Los_Angeles' };
  if (isDue(sub, now)) assert(nextDueFor(sub, now) <= now.toISOString(), 'due => found by the query at ' + now.toISOString());
}

(async () => {
  let running = 0, peak = 0; const done = [];
  await pool([...Array(50).keys()], 7, async n => { running++; peak = Math.max(peak, running); await new Promise(r => setTimeout(r, 2)); done.push(n); running--; });
  assert.strictEqual(done.length, 50); assert(peak <= 7 && peak > 1, 'pool runs in parallel up to its limit');
  console.log('send-reminders: all checks passed');
})();
