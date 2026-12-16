// node scripts/test-replay.cjs — run the real sampler with independent, seeded learners.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {LESSONS, SKILL_TREE} = require('../data.js');
const {normalize} = require('./build-lexicon.js');
const html = fs.readFileSync(require.resolve('../index.html'),'utf8');
const limits = html.match(/const (?:MAX_LESSON_QUESTIONS|MAX_GROUP_PARTS|PLACEMENT_PER_UNIT) = \d+;/g);
const methods = html.match(/const App = \{[\s\S]*?window\.App = App;/);
assert(limits?.length === 3 && methods, 'Check sampler declarations in index.html');
let seed;
const data = new Map(), progress = {};
const app = vm.runInNewContext([...limits,methods[0]].join('\n'), {
  LESSONS, SKILL_TREE, LEXICON:require('../lexicon.js'), normalizeForCompare:normalize,
  window:{}, Insights:{}, DataManager:{progress}, HardMode:{isOn:() => false},
  Math:Object.assign(Object.create(Math), {
    random:() => ((seed = (Math.imul(seed,1664525) + 1013904223) >>> 0) / 2**32)
  }),
  localStorage:{getItem:k => data.get(k) ?? null, setItem:(k,v) => data.set(k,v), removeItem:k => data.delete(k)}
});
app.render = () => {};

// Same definition as the curriculum audit. Reordered choices, distractors,
// feedback and shuffled matching tiles do not make a new question.
const clean = x => String(x ?? '').normalize('NFC').trim().replace(/\s+/g,' ').toLowerCase();
function signature(q) {
  if (q.pairs) return JSON.stringify(q.pairs.map(p => [clean(p.fijian),clean(p.english)]).sort());
  if (q.turns) return JSON.stringify(q.turns.map(t => [t.speaker,clean(t.fijian),clean(t.english)]));
  const answer = q.type === 'multiple_choice' ? q.choices[q.answer] : q.answer;
  return JSON.stringify([q.type,clean(q.prompt),clean(q.translation),clean(answer)]);
}

// A long set is presented in consecutive pairs. Short sets must remain whole.
const parts = new Map();
for (const unit of Object.values(LESSONS)) for (const {id} of unit.exercises) {
  const base = id.replace(/-[a-z]$/,'');
  if (!parts.has(base)) parts.set(base,[]);
  parts.get(base).push(id);
}
const chunks = [];
for (const ids of parts.values()) if (ids.length > 1) {
  const size = ids.length > 3 ? 2 : ids.length;
  for (let i=0;i<ids.length;i+=size) chunks.push(ids.slice(i,i+size));
}
function draw(id) {
  app.startLesson(id);
  const qs = app.currentLesson.exercises;
  const ids = Array.from(qs,q => q.id);
  assert(qs.length && qs.length <= 10, id + ' question count');
  assert(qs.reduce((sum,q) => sum + app.effort(q),0) <= (app.introFor ? 260 : 285), id + ' effort budget');
  for (const chunk of chunks) {
    if (!chunk.some(key => ids.includes(key))) continue;
    const start = ids.indexOf(chunk[0]);
    assert(start >= 0 && chunk.every((key,i) => ids[start+i] === key), id + ' split group ' + chunk);
  }
  const seen = new Set(qs.map(signature));
  assert.equal(seen.size,qs.length,id + ' duplicated a question within a round');
  return seen;
}

// Before replay changes, 974/6,660 replay questions repeated, and the three
// highest rates were 113/180, 92/180 and 87/172. Also check replay after replay.
const focus = new Set(['unit17','unit18','unit16']);
const done = [], totals = [0,0,0], repeats = [0,0,0], trials = 20;
const problems = [];
const pct = (a,b) => (100*a/b).toFixed(1) + '%';
for (const {id,title} of SKILL_TREE) {
  const extra = new Set(LESSONS[id].exercises.filter(q => q.replayOnly).map(signature));
  const extraSeen = new Set();
  let overlap = 0, count = 0;
  for (let trial=0;trial<trials;trial++) {
    seed = 20261217 + Number(id.slice(4))*1000 + trial;
    data.clear();
    app.lastPracticeOrder = {};
    progress.completedLessons = [...done];
    let previous = draw(id);
    assert(![...previous].some(key => extra.has(key)), id + ' replay card in first attempt');
    totals[0] += previous.size;
    progress.completedLessons.push(id);
    for (const n of [1,2]) {
      // Simulate a reload after the first replay. Only device storage survives.
      if (n === 2) app.lastPracticeOrder = {};
      const next = draw(id);
      const hits = [...next].filter(q => previous.has(q)).length;
      repeats[n] += hits;
      totals[n] += next.size;
      if (n === 1) { count += next.size; overlap += hits; }
      for (const key of next) if (extra.has(key)) extraSeen.add(key);
      previous = next;
    }
    if (extra.size) {
      assert(!app.placementQuestions(id).some(q => extra.has(signature(q))), id + ' replay card in placement');
    }
  }
  if (focus.has(id)) {
    console.log(title, overlap + '/' + count, pct(overlap,count));
    if (count < 8 * trials) problems.push(id + ' replays became too short');
    if (!extra.size || extraSeen.size !== extra.size) problems.push(id + ' missing replay-only questions');
    if (overlap/count > 0.30) problems.push(id + ' repeated too much of the first round');
  }
  done.push(id);
}
// Keep at least 95% of the baseline average lengths, 7.63 and 8.33.
if (totals[0] < 7.25 * trials * done.length) problems.push('First rounds became too short');
for (const n of [1,2]) {
  console.log('Replay',n,repeats[n] + '/' + totals[n],pct(repeats[n],totals[n]));
  if (totals[n] < 7.91 * trials * done.length) problems.push('Replay ' + n + ' became too short');
  if (repeats[n]/totals[n] > 0.08) problems.push('Replay ' + n + ' repeated too much across the path');
}
assert.equal(problems.length,0,problems.join('\n'));
