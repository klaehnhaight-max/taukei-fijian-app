// Run with node scripts/test-usage-dashboard.cjs. No Firebase credentials or live reads.
const assert = require('node:assert/strict');
const {fijiDay, read, summarize, duration} = require('../usage-dashboard.js');
const now = '2027-01-02';
const base = {
  device:'a'.repeat(32), session:'b'.repeat(32), firstDay:'2027-01-01', day:now,
  seconds:0, starts:0, finishes:0, mode:'browser'
};
const sample = [
  // One session continues across midnight, another starts with no elapsed time yet.
  {...base,day:'2027-01-01',seconds:25,starts:1},
  {...base,seconds:20}, {...base,seconds:15,finishes:1}, {...base,session:'c'.repeat(32)},
  // A second browser with the same sample session string should still count separately.
  {...base,device:'d'.repeat(32),firstDay:'2026-12-01',seconds:70,mode:'app'},
  {...base,device:'e'.repeat(32),day:'2026-12-26',firstDay:'2026-12-26',seconds:35}
];

assert.equal(fijiDay(new Date('2026-12-31T11:59:59Z')),'2026-12-31');
assert.equal(fijiDay(new Date('2026-12-31T12:00:00Z')),'2027-01-01');
const week = summarize(sample,now,7);
assert.equal(week.browsers,2);
assert.equal(week.visits,3);
assert.equal(week.appVisits,1);
assert.equal(week.newBrowsers,1);
assert.equal(week.returning,2);
assert.equal(week.seconds,130);
assert.equal(week.median,60);
assert.equal(week.average,130/3);
assert.equal(week.frequency,1.5);
assert.equal(week.activeDays,1.5);
assert.equal(week.starts,1);
assert.equal(week.finishes,1);
assert.equal(week.trend.length,7);
assert.deepEqual(week.trend[0],{day:'2026-12-27',browsers:0,visits:0,seconds:0});
assert.deepEqual(week.trend[6],{day:now,browsers:2,visits:3,seconds:105});
assert.equal(summarize(sample,now,1).newBrowsers,0);
assert.equal(summarize(sample,now,1).median,35);
assert.equal(summarize(sample,now,30).median,47.5);
assert.equal(summarize(sample,now,30).browsers,3);
assert.equal(summarize([],now,30).average,null);
assert.equal(summarize([],now,30).frequency,null);
assert.equal(summarize([base],now,7).visits,1);
assert.equal(duration(null),'—');
assert.equal(duration(0),'0s');
assert.equal(duration(119.5),'2m 0s');
assert.equal(duration(3601),'1h 0m');

// Simulate Firestore cursors. Deliberately share one day across page boundaries.
function mock(records, expectedStart = '2026-12-27') {
  const calls = [];
  const docs = records.map(row => ({data:() => row}));
  let cursor = 0, max = 0;
  return {
    calls,
    collection(name) { assert.equal(name,'betaUsage'); return this; },
    where(field,op,value) {
      assert.equal(field,'day');
      assert.deepEqual([op,value],op === '>=' ? ['>=',expectedStart] : ['<=',now]);
      return this;
    },
    orderBy(field,order) { assert.deepEqual([field,order],['day','desc']); return this; },
    startAfter(doc) { cursor = docs.indexOf(doc)+1; assert.ok(cursor); return this; },
    limit(n) { max = n; return this; },
    async get(options) {
      assert.deepEqual(options,{source:'server'});
      calls.push([cursor,max]);
      return {docs:docs.slice(cursor,cursor+max)};
    }
  };
}
(async () => {
  const db = mock([...Array(250).fill({...base,seconds:1}), {...base,seconds:3}]);
  const data = await read(db,now,7,()=>true);
  assert.deepEqual(db.calls,[[0,250],[250,250]]);
  assert.equal(data[7].visits,1);
  assert.equal(data[7].seconds,253);
  assert.equal(data.partial,false);
  assert.equal(data[30],undefined);
  assert.ok(!JSON.stringify(data).includes(base.device));
  const all = await read(mock(sample,'2026-12-04'),now,30,()=>true);
  assert.equal(all[30].browsers,3);
  const historical = await read(mock([...sample,
    {...base,device:'f'.repeat(32),firstDay:'1900-02-01',day:'1900-02-01',seconds:10,starts:1}
  ],null),now,0,()=>true);
  assert.equal(historical[0].trend.length,30);
  assert.equal(historical[0].browsers,4);
  assert.equal(historical[0].newBrowsers,4);
  assert.equal(historical[0].activeDays,5/4);
  assert.equal(historical[0].returning,2);
  assert.equal(historical[0].visits,5);
  assert.equal(historical[0].starts,2);
  assert.equal(historical[30].browsers,3);
  const bad = await read(mock([
    base, {...base,firstDay:'2026-02-30'}, {...base,firstDay:'2027-01-03'}, {...base,seconds:3601},
    {...base,starts:-1}, {...base,finishes:1.1}, {...base,mode:'x'}, {...base,device:'x'}
  ]),now,7,()=>true);
  assert.equal(bad.partial,true);
  assert.deepEqual(bad[7],summarize([base],now,7));
  for (const count of [5000,5001]) {
    const many = mock(Array(count).fill({...base,seconds:1}));
    const results = await read(many,now,7,()=>true);
    assert.equal(results.partial,count>5000);
    assert.equal(results[7].seconds,5000);
    assert.deepEqual(many.calls.at(-1),[5000,1]);
  }
  const stale = mock(Array(500).fill(base));
  assert.equal(await read(stale,now,7,()=>!stale.calls.length),null);
  assert.equal(stale.calls.length,1);
  const offline = mock([]);
  offline.get = async () => { throw Error('offline'); };
  await assert.rejects(read(offline,now,7,()=>true),/offline/);
  console.log('Beta usage dashboard aggregation, Fiji dates, paging, caps and stale reads passed');
})().catch(err => { console.error(err); process.exitCode=1; });
