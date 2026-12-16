// node scripts/test-usage.cjs. The clock, storage, browser lifecycle and REST endpoint are local fakes.
const assert = require('node:assert/strict');
const vm = require('node:vm');
const {summarize} = require('../usage-dashboard.js');
const source = require('node:fs').readFileSync(require.resolve('../usage.js'), 'utf8');
const settle = () => new Promise(resolve => setImmediate(resolve));
const base = Date.parse('2026-12-17T10:00:00+12:00');
let seq = 0;
function app({now = base, store = new Map(), frame = false, focused = true, browser = {}, path = '/taukei-fijian-app/',
              origin = 'https://klaehnhaight-max.github.io', offline = false, blocked = false} = {}) {
  const events = {}, writes = [], replies = [];
  const on = (name, fn) => { events[name] = fn; };
  const emit = (name, data) => events[name]?.(data);
  const document = {hidden:false, hasFocus:() => focused, addEventListener:on};
  const navigator = {onLine:!offline, ...browser};
  let timer, counting = true;
  const ctx = {
    document, navigator, Date:class extends Date { static now() { return now; } },
    location:{origin, pathname:path}, addEventListener:on,
    Insights:{enabled:() => counting, offKey:'insights_off'},
    firebaseConfig:{projectId:'app', apiKey:'public-key'},
    crypto:{randomUUID:() => (++seq).toString(16).padStart(32,'0')},
    localStorage:{
      getItem:key => { if (blocked) throw Error(); return store.get(key) ?? null; },
      setItem:(key,v) => { if (blocked) throw Error(); store.set(key,v); },
      removeItem:key => store.delete(key)
    },
    setInterval(fn, ms) { assert.equal(ms,15000); timer = fn; return 1; },
    clearInterval() { timer = null; }, setTimeout(){}, clearTimeout(){}, AbortController,
    async fetch(url, init) {
      const {writes:[write]} = JSON.parse(init.body);
      const fields = Object.fromEntries(Object.entries(write.update.fields).map(([k,v]) =>
        [k,v.stringValue ?? Number(v.integerValue)]));
      writes.push({url, init, write, fields});
      const status = replies.shift() ?? 200;
      if (status === 'offline') throw Error('connection lost');
      return {ok:status === 200, status};
    }
  };
  ctx.window = ctx;
  ctx.top = frame ? {} : ctx;
  vm.runInNewContext(source, ctx);
  return {
    usage:ctx.BetaUsage, store, emit, replies, writes, navigator,
    advance(seconds) { now += seconds * 1000; timer?.(); },
    show(visible) { document.hidden = !visible; emit('visibilitychange'); },
    focus(on) { focused = on; emit(on ? 'focus' : 'blur'); },
    count(on) { counting = on; ctx.BetaUsage.sync(); },
    get data() { return writes.map(w => w.fields); }
  };
}

(async() => {
  // Consent can reach other visible tabs before the initiating tab saves its ID.
  const key = 'taukei_beta_usage_v1_choice';
  const learner = app(), peers = [app(),app()];
  const store = learner.store;
  const tabs = [learner,...peers];
  const advanceAll = seconds => tabs.forEach(tab => tab.advance(seconds));
  const totals = () => {
    // A packet retried across tabs still creates only one Firestore document.
    const packets = new Map(tabs.flatMap(tab => tab.writes.map(w => [w.write.update.name,w.fields])));
    const t = summarize([...packets.values()],'2026-12-17',1);
    return [t.browsers,t.visits,t.seconds,t.starts,t.finishes];
  };
  learner.usage.enable();
  for (const tab of peers) {
    tab.store.set(key,store.get(key));
    tab.emit('storage',{key});
  }
  await settle();
  assert.deepEqual(totals(),[1,1,0,0,0]);
  learner.usage.startLesson();
  advanceAll(60);
  await settle();
  assert.deepEqual(totals(),[1,1,60,1,0]);
  assert.ok(peers.every(tab => tab.writes.length === 0));
  learner.emit('pointerdown');
  advanceAll(15);
  learner.usage.finishLesson();
  learner.focus(false);
  await settle();
  assert.deepEqual(totals(),[1,1,75,1,1]);
  const background = app({store,now:base+75000,focused:false});
  tabs.push(background);
  background.emit('pageshow');
  background.emit('wheel');
  advanceAll(60);
  await settle();
  assert.deepEqual(totals(),[1,1,75,1,1]);
  assert.equal(background.writes.length,0);
  background.focus(true);
  advanceAll(15);
  background.focus(false);
  await settle();
  assert.deepEqual(totals(),[1,1,90,1,1]);
  background.emit('pointerdown');
  advanceAll(10);
  background.show(false);
  await settle();
  assert.deepEqual(totals(),[1,1,100,1,1]);
  background.show(true);
  background.focus(true);
  advanceAll(15);
  learner.usage.disable();
  background.emit('storage',{key});
  advanceAll(60);
  background.emit('pointerdown');
  background.usage.startLesson();
  background.show(false);
  assert.equal(store.size,1);
  assert.deepEqual(totals(),[1,1,100,1,1]);

  const a = app();
  assert.equal(a.usage.choice(),null);
  a.usage.startLesson();
  a.emit('pointerdown');
  a.advance(300);
  assert.equal(a.store.size,0);
  assert.equal(a.writes.length,0);
  assert.equal(a.usage.disable(),true);
  assert.equal(a.usage.choice(),'no');
  assert.equal(a.usage.isEnabled(),false);
  assert.equal(a.usage.enable(),true);
  await settle();
  const {url, init, write, fields} = a.writes[0];
  assert.equal(url,'https://firestore.googleapis.com/v1/projects/app/databases/(default)/documents:commit?key=public-key');
  assert.equal(init.credentials,'omit');
  assert.equal(init.referrerPolicy,'no-referrer');
  assert.equal(init.keepalive,true);
  assert.match(write.update.name,/\/betaUsage\/[0-9a-f]{32}$/);
  assert.deepEqual(write.currentDocument,{exists:false});
  assert.deepEqual(write.updateTransforms,[{fieldPath:'createdAt',setToServerValue:'REQUEST_TIME'}]);
  assert.match(fields.device,/^[0-9a-f]{32}$/);
  assert.notEqual(fields.device,fields.session);
  assert.deepEqual(fields,{device:fields.device, session:fields.session, day:'2026-12-17',
    firstDay:'2026-12-17', mode:'browser', seconds:0, starts:0, finishes:0});
  a.usage.startLesson();
  for (let i = 0; i < 300; i++) a.emit('keydown');
  a.advance(15);
  assert.equal(a.writes.length,1);
  a.usage.finishLesson();
  a.show(false);
  a.emit('pagehide');
  await settle();
  assert.equal(a.data.length,2);
  assert.deepEqual(a.data[1],{...fields,seconds:15,starts:1,finishes:1});
  a.advance(600);
  a.usage.startLesson();
  a.show(true);
  a.advance(180);
  await settle();
  assert.deepEqual(a.data[2],{...fields,seconds:60});
  a.advance(1800);
  assert.equal(a.writes.length,3);
  a.emit('pointerdown');
  await settle();
  assert.equal(a.data[3].device,fields.device);
  assert.notEqual(a.data[3].session,fields.session);
  a.show(false);

  const resumed = app({now:base + (300+15+600+180+1800+5)*1000,store:a.store});
  assert.equal(resumed.usage.choice(),'yes');
  assert.equal(resumed.writes.length,0);
  resumed.advance(10);
  resumed.show(false);
  assert.equal(resumed.data[0].session,a.data[3].session);
  resumed.usage.disable();
  assert.equal(resumed.writes[0].init.signal.aborted,true);
  assert.equal(a.store.size,1);
  resumed.show(true);
  resumed.emit('online');
  assert.equal(resumed.writes.length,1);
  resumed.usage.clear();
  assert.equal(resumed.usage.choice(),null);
  assert.equal(a.store.size,0);

  for (const opts of [{browser:{globalPrivacyControl:true}},{browser:{doNotTrack:'1'}},
                      {browser:{doNotTrack:'yes'}},{blocked:true}]) {
    const p = app(opts);
    assert.equal(p.usage.enable(),false);
    assert.equal(p.store.size,0);
    assert.equal(p.writes.length,0);
  }
  for (const opts of [{frame:true},{origin:'http://localhost'},{origin:'https://preview.example'},
      {path:'/taukei-fijian-app/test.html'},{path:'/taukei-fijian-app/preview/index.html'}]) {
    const p = app(opts);
    p.usage.enable();
    p.usage.startLesson();
    p.advance(180);
    p.show(false);
    assert.equal(p.writes.length,0);
    assert.equal(p.store.size,1);
    p.count(false);
    p.count(true);
    assert.equal(p.usage.choice(),'no');
  }
  const p = app({offline:true});
  p.usage.enable();
  p.count(false);
  p.count(true);
  p.navigator.onLine = true;
  p.emit('online');
  assert.equal(p.store.size,1);
  assert.equal(p.usage.isEnabled(),false);
  assert.equal(p.writes.length,0);

  const active = app({path:'/taukei-fijian-app/index.html'});
  active.usage.enable();
  await settle();
  for (let i = 0; i < 8; i++) {
    active.emit('touchstart');
    active.advance(15);
  }
  await settle();
  assert.deepEqual(active.data.map(x => x.seconds),[0,120]);
  active.navigator.globalPrivacyControl = true;
  active.usage.sync();
  assert.equal(active.usage.choice(),'no');
  assert.equal(active.store.size,1);
  active.advance(300);
  assert.equal(active.writes.length,2);

  const night = app({now:Date.parse('2026-12-17T23:59:50+12:00'),browser:{standalone:true}});
  night.usage.enable();
  await settle();
  night.usage.startLesson();
  night.advance(25);
  await settle();
  night.usage.finishLesson();
  night.show(false);
  await settle();
  assert.deepEqual(night.data.map(x => [x.day,x.seconds,x.starts,x.finishes]),
    [['2026-12-17',0,0,0],['2026-12-17',10,1,0],['2026-12-18',15,0,1]]);
  assert(night.data.every(x => x.mode === 'app' && x.firstDay === '2026-12-17'));

  const offline = app({offline:true});
  offline.usage.enable();
  offline.advance(30);
  offline.show(false);
  assert.equal(offline.writes.length,0);
  const retry = app({now:base+31000,store:offline.store,offline:true});
  retry.replies.push('offline',409,200);
  retry.navigator.onLine = true;
  retry.emit('online');
  await settle();
  retry.advance(15);
  await settle();
  assert.equal(retry.writes.length,3);
  assert.equal(retry.writes[0].init.body,retry.writes[1].init.body);
  assert.equal(retry.data[2].seconds,30);
  assert.equal(retry.store.size,2);

  const bounded = app({offline:true});
  bounded.usage.enable();
  for (let i = 0; i < 40; i++) {
    bounded.advance(60);
    bounded.emit('pointerdown');
  }
  bounded.navigator.onLine = true;
  bounded.emit('online');
  await settle();
  assert.equal(bounded.writes.length,32);
  const stale = app({offline:true});
  stale.usage.enable();
  stale.usage.startLesson();
  stale.show(false);
  const again = app({store:stale.store,now:base+8*86400000});
  await settle();
  assert.equal(again.data.length,1);
  assert.deepEqual([again.data[0].firstDay,again.data[0].day,again.data[0].starts],
    ['2026-12-17','2026-12-25',0]);
  console.log('Beta usage consent, privacy, activity, sessions, Fiji dates and delivery passed');
})().catch(err => { console.error(err); process.exitCode = 1; });
