// Checks when send-reminders.js decides a reminder is due. Run: node scripts/send-reminders.test.js
'use strict';
const assert = require('assert');
const { localNow, isDue, fromFields, pushServiceAllowed } = require('./send-reminders');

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

console.log('send-reminders: all checks passed');
