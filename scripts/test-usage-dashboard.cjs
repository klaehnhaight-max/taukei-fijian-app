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

// The same browser can report multiple packets for a day and keep a session
// across midnight. Count browsers once and use exact, completed Fiji dates.
function packet(id, firstDay, day = firstDay, starts = 0, finishes = 0) {
  return {...base,device:id.repeat(32),firstDay,day,starts,finishes};
}
const dec25 = '2026-12-25', dec26 = '2026-12-26', dec30 = '2026-12-30', jan1 = '2027-01-01';
const cohort = [
  packet('a',dec25,jan1,0,1), packet('a',dec25,jan1,0,1),
  packet('a',dec25,dec26), packet('a',dec25,'2026-12-28'),
  packet('a',dec25,dec25,2,1), packet('a',dec25),
  packet('b',dec25), packet('b',dec25,'2026-12-27',1), packet('b',dec25,jan1,0,2),
  packet('c',dec25), // No return still contributes to all eligible denominators.
  packet('d',dec26), packet('d',dec26,now),
  packet('e',dec30), packet('e',dec30,'2026-12-31'), packet('e',dec30,now),
  packet('f',jan1), packet('f',jan1,now,0,1)
];
const month = summarize(cohort,now,30);
assert.deepEqual(month.lessons,{started:2,finished:3,repeat:1});
assert.deepEqual(month.retention,{
  excluded:0,
  checkpoints:[
    {day:1,eligible:5,active:2,available:'2027-01-03'},
    {day:3,eligible:4,active:1,available:'2027-01-03'},
    {day:7,eligible:3,active:2,available:'2027-01-03'}
  ]
});
assert.deepEqual(summarize([...cohort].reverse(),now,0).retention,month.retention);
const next = summarize(cohort,'2027-01-03',30);
assert.deepEqual(next.retention.checkpoints.map(c => [c.eligible,c.active]),[[6,3],[5,2],[4,3]]);
const short = summarize(cohort,now,7);
assert.deepEqual(short.lessons,{started:1,finished:3,repeat:0});
assert.equal(short.retention.excluded,0);
assert.deepEqual(short.retention.checkpoints.map(c => [c.eligible,c.active]),[[1,1],[0,0],[0,0]]);
assert.equal(short.retention.checkpoints[2].available,'2027-01-07');
assert.deepEqual(summarize(cohort,now,1).lessons,{started:0,finished:1,repeat:0});
assert.deepEqual(summarize([],now,7).lessons,{started:0,finished:0,repeat:0});

// Keep an unobserved first day or conflicting first days out of every cohort.
const gaps = summarize([
  packet('a',dec25,jan1), packet('b',dec25), packet('b',dec26), packet('b',dec25,jan1),
  packet('c',dec25)
],now,30);
assert.equal(gaps.retention.excluded,2);
for (const point of gaps.retention.checkpoints) {
  assert.deepEqual([point.eligible,point.active,point.available],[1,0,null]);
}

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
      assert.deepEqual({...options},{source:'server'});
      calls.push([cursor,max]);
      return {docs:docs.slice(cursor,cursor+max)};
    }
  };
}

// Check the visible states through the real controller, without opening a
// Firebase connection. Use the dashboard's element IDs so missing markup fails.
async function testInsights() {
  const fs = require('node:fs');
  const vm = require('node:vm');
  function element() {
    return {
      children:[], textContent:'', style:{}, classList:{toggle(){},remove(){},add(){}},
      append(...nodes) { this.children.push(...nodes); },
      replaceChildren(...nodes) { this.textContent = ''; this.children = nodes; },
      setAttribute(k,v) { this[k] = v; }, getAttribute(k) { return this[k]; },
      querySelectorAll() { return []; }, focus(){}, click(){ this.onclick(); },
      find(text) { return this.textContent === text ? this : this.children.map(c => c.find(text)).find(Boolean); },
      get text() { return [this.textContent,...this.children.map(c => c.text)].join(' ').trim(); }
    };
  }
  const html = fs.readFileSync(require.resolve('../dashboard.html'),'utf8');
  const fields = Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(m => [m[1],element()]));
  const buttons = [...html.matchAll(/data-days="(\d+)"/g)].map(m =>
    ({...element(),dataset:{days:m[1]},'aria-pressed':String(m[1] === '7')}));
  const period = fields['usage-period'], insights = fields['usage-insights'];
  period.querySelectorAll = () => buttons;
  period.querySelector = selector => buttons.find(b => selector === '[data-days="' + b.dataset.days + '"]');
  const controller = vm.runInNewContext(
    fs.readFileSync(require.resolve('../usage-dashboard.js'),'utf8') + '\nBetaUsageDashboard.create()', {
      document:{getElementById:id => fields[id],createElement:element},
      Date:class extends Date { constructor(value = now) { super(value); } }
    });
  const db = mock(cohort);
  await controller.refresh(db);
  assert.match(insights.text,/Active on Day 1 1 of 1 100%/);
  assert.match(insights.text,/Active on Day 3 From 3 Jan/);
  assert.match(insights.text,/View 30 days/);
  assert.equal(db.calls.length,1);
  buttons.find(b => b.dataset.days === '1').click();
  assert.match(insights.text,/Started a lesson 0 of 3 0%/);
  assert.doesNotMatch(insights.text,/Finished on 2\+/);
  assert.equal(db.calls.length,1);
  Object.assign(db,mock(cohort,'2026-12-04'));
  insights.find('View 30 days').click();
  await new Promise(resolve => setImmediate(resolve));
  assert.match(insights.text,/Active on Day 7 2 of 3 67%/);
  assert.match(insights.text,/Finished on 2\+ days 1 of 6 17%/);
  assert.doesNotMatch(insights.text,/[a-f0-9]{32}/);
  await controller.refresh(mock([...cohort,{...base,day:''}],'2026-12-04'));
  assert.match(insights.text,/incomplete/);
  assert.doesNotMatch(insights.text,/%/);
  controller.reset();
  assert.equal(insights.text,'');
  assert.equal(fields.usage.hidden,true);
}
(async () => {
  await testInsights();
  const db = mock([...Array(250).fill({...base,seconds:1}), {...base,seconds:3}]);
  const data = await read(db,now,7,()=>true);
  assert.deepEqual(db.calls,[[0,250],[250,250]]);
  assert.equal(data[7].visits,1);
  assert.equal(data[7].seconds,253);
  assert.equal(data.partial,false);
  assert.equal(data[30],undefined);
  assert.ok(!JSON.stringify(data).includes(base.device));
  const compiled = await read(mock(cohort,'2026-12-04'),now,30,()=>true);
  assert.deepEqual(compiled[30].retention,month.retention);
  assert.deepEqual(compiled[7].retention,short.retention);
  assert.deepEqual(compiled[1].lessons,{started:0,finished:1,repeat:0});
  assert.doesNotMatch(JSON.stringify(compiled),/[a-f0-9]{32}/);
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
