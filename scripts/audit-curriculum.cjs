#!/usr/bin/env node
// Offline audit. No browser data or Firebase connection. See references/curriculum-audit.md.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { LESSONS, SKILL_TREE, SOURCES } = require('../data.js');
const { normalize } = require('./build-lexicon.js');
const LEXICON = require('../lexicon.js');
const { findContradictions, formatWarnings } = require('./check-contradictions.js');
const trials = 20;
// Reviewed matches where the right side is a reply or a verb form.
const drills = new Set(['unit27-m-4','unit27-m-5','unit27-m-6','unit28-m-6',
  'unit40-m-47','unit40-m-48','unit40-m-49','unit40-m-62','unit40-m-63']);
const root = path.resolve(__dirname, '..');

// Use the app's actual sampler, including whole groups, replay memory,
// generated exercises and time budget. No scripts for startup, storage or UI.
function sampler() {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const constants = html.match(/const MAX_(?:LESSON_QUESTIONS|GROUP_PARTS) = \d+;/g);
  const methods = html.match(/const App = \{[\s\S]*?window\.App = App;/);
  assert.equal(constants?.length, 2, 'Check sampler limits in index.html');
  assert(methods, 'Check App declaration in index.html');
  let seed;
  const data = new Map();
  const progress = {};
  const app = vm.runInNewContext([...constants, methods[0]].join('\n'), {
    LESSONS, LEXICON, window:{}, DataManager:{progress}, HardMode:{isOn:() => false}, Insights:{},
    normalizeForCompare:normalize,
    Math:Object.assign(Object.create(Math), {
      random:() => ((seed = (Math.imul(seed,1664525) + 1013904223) >>> 0) / 2**32)
    }),
    localStorage:{getItem:k => data.get(k), setItem:(k,v) => data.set(k,v)}
  });
  app.render = () => {};
  function round(id) {
    app.startLesson(id);
    const qs = app.currentLesson.exercises;
    assert(qs.length, 'Empty round for ' + id);
    return qs;
  }
  return {
    pair(id, trial, done) {
      seed = 20261217 + Number(id.slice(4))*1000 + trial;
      data.clear();
      app.lastPracticeOrder = {};
      progress.completedLessons = [...done];
      const first = round(id);
      progress.completedLessons.push(id);
      return [first,round(id)];
    },
    vocab:qs => app.buildVocabPool(qs).entries,
    review(wordId) {
      seed = 20261217;
      const entry = app.lexEntry(wordId);
      if (!entry) return null;
      progress.completedLessons = entry.units;
      return app.wordReviewExercise(wordId);
    }
  };
}

// Ignore distractors and wording of feedback. Preserve vowel length.
const clean = x => String(x ?? '').normalize('NFC').trim().replace(/\s+/g,' ').toLowerCase();
function signature(q) {
  if (q.pairs) return JSON.stringify(q.pairs.map(p => [clean(p.fijian),clean(p.english)]).sort());
  if (q.turns) return JSON.stringify(q.turns.map(t => [t.speaker,clean(t.fijian),clean(t.english)]));
  const answer = q.type === 'multiple_choice' ? q.choices[q.answer] : q.answer;
  return JSON.stringify([q.type,clean(q.prompt),clean(q.translation),clean(answer)]);
}

// A screening heuristic, not a claim that a learner cannot infer the answer.
// Give credit even for material merely available in earlier units.
const tokens = x => ' ' + normalize(x || '').replace(/[^a-z0-9]+/g,' ').trim() + ' ';
function notes(l) {
  return [l.note,...(l.culture || []).map(x => x.text)].filter(Boolean).map(tokens);
}
function exposure(q) {
  return [q.prompt, q.translation, ...(q.choices || []), ...(q.words || []),
    typeof q.answer === 'string' && q.answer, q.explanation,
    ...(q.pairs || []).map(p => p.fijian), ...(q.turns || []).map(t => t.fijian),
    q.type === 'cloze' && q.prompt.replace('___',q.answer)].filter(Boolean).map(tokens);
}
function uncued(qs, prior) {
  const seen = prior.slice(), missed = {};
  for (const q of qs) {
    if (q.type === 'cloze' || (q.type === 'typing' && /^Type the (?:Fijian|base verb)/i.test(q.prompt))) {
      const targets = [q.answer,...(q.altAnswers || [])].map(tokens);
      if (!targets.some(x => seen.some(s => s.includes(x)))) missed[q.type] ||= q.answer;
    }
    seen.push(...exposure(q));
  }
  return missed;
}

function audit() {
  const draw = sampler();
  const earlier = [], available = [], signatures = new Map(), used = new Set(), ids = new Set();
  const rows = [], duplicates = [], warnings = [];
  const all = SKILL_TREE.flatMap(s => LESSONS[s.id].exercises);
  assert.deepEqual(SKILL_TREE.map(s => s.id).sort(),Object.keys(LESSONS).sort(), 'Check path coverage');
  for (const skill of SKILL_TREE) {
    const {id,title} = skill, unit = LESSONS[id], qs = unit.exercises;
    assert(skill.prerequisites.every(p => earlier.includes(p)), 'Check prerequisites for ' + id);
    available.push(...notes(unit));
    const pool = draw.vocab(qs);
    const introduced = pool.filter(entry => !used.has(entry.key)).length;
    for (const e of pool) used.add(e.key);
    for (const q of qs) {
      assert(q.id && !ids.has(q.id), 'Missing or repeated id in ' + id);
      ids.add(q.id);
      if (!q.sources?.length || q.sources.some(s => !SOURCES[s])) warnings.push(q.id);
      const sig = signature(q);
      if (signatures.has(sig)) duplicates.push([signatures.get(sig),q.id]);
      else signatures.set(sig,q.id);
    }
    const replies = new Set(qs.filter(q => drills.has(q.id)).flatMap(q => (q.pairs || []).map(p => p.english)));
    let leaks = 0;
    let repeat = 0, replayCount = 0, firstCount = 0, cold = 0, blanks = 0, sample;
    for (let trial=0;trial<trials;trial++) {
      const [first, replay] = draw.pair(id,trial,earlier);
      // Only count replies/forms actually used as target glosses, not distractors.
      if (replies.size) for (const round of [first,replay]) {
        if (round.some(q => q.generated && draw.vocab([q]).some(e => replies.has(e.english)))) leaks++;
      }
      const original = new Set(first.map(signature));
      repeat += replay.filter(q => original.has(signature(q))).length;
      replayCount += replay.length;
      firstCount += first.length;
      const missed = uncued(first,available);
      if (missed.typing) cold++;
      if (missed.cloze) blanks++;
      sample ||= missed.typing || missed.cloze;
    }
    const recall = qs.filter(q => ['typing','cloze'].includes(q.type)).length;
    rows.push({id,title,total:qs.length,introduced,recall,mean:(firstCount/trials).toFixed(1),
      cold,blanks,sample,leaks,repeat:Math.round(100*repeat/replayCount)});
    earlier.push(id);
    for (const q of qs) available.push(...exposure(q));
  }
  const terms = ['water','market','bus','hospital','phone','taxi','ticket','airport','hotel',
    'bathroom','toilet','restaurant','doctor','pharmacy','lost','emergency'];
  const corpus = all.map(q => JSON.stringify(q)).join(' ');
  const present = terms.filter(t => new RegExp('\\b'+t+'\\b','i').test(corpus));
  const clashes = formatWarnings(findContradictions(LESSONS));
  // Exercise both sorts of non-translation match, plus a contextual prompt.
  const reviews = ['w0679','w0683','w0175','w0983','w0984'].map(id => {
    const q = draw.review(id);
    const key = !q ? 'No review card' : q.type === 'multiple_choice' ? q.choices[q.answer] : q.answer;
    return {id,prompt:q?.prompt,key};
  });
  return {rows,duplicates,warnings,clashes,reviews,present,missing:terms.filter(t => !present.includes(t)),
    total:all.length,keys:used.size};
}

function markdown({rows,duplicates,warnings,clashes,reviews,present,missing,total,keys}) {
  const fmt = value => String(value).replaceAll('|','\\|');
  const lines = [
    '# Curriculum measurements',
    '',
    'Generated by `node scripts/audit-curriculum.cjs`. See the [review queue](curriculum-audit.md) for decisions and limits.',
    '',
    `The learning path has ${rows.length} units, ${total} authored exercises and ${keys} distinct normalized vocabulary keys. All units are reachable in prerequisite order. The table combines authored content with simulated draws. No learner data is used.`,
    '',
    '## Reading the table',
    '',
    '- **Bank** counts all authored exercises. **New** counts vocabulary keys first available here, including phrases. A round samples only part of this bank.',
    '- **Recall** counts authored typing and fill-in exercises. **Round** is the average number of questions on a first attempt.',
    `- **Type** and **Fill** count first attempts out of ${trials} with a typed Fijian or fill-in answer that had no prior text match. A round can count in both. The example is one such answer. A dash means none were flagged.`,
    '- **Repeat** is the share of replay questions matching a question in the preceding attempt, ignoring distractors and feedback.',
    '',
    '| Step | Unit | ID | Bank | New | Recall | Round | Type | Fill | Example | Repeat |',
    '|---:|---|---|---:|---:|---:|---:|---:|---:|---|---:|',
    ...rows.map((r,i) => `| ${i+1} | ${fmt(r.title)} | ${r.id} | ${r.total} | ${r.introduced} | ${r.recall} | ${r.mean} | ${r.cold} | ${r.blanks} | ${fmt(r.sample || '—')} | ${r.repeat}% |`),
    '',
    '## Generated translation checks',
    '',
    `Of ${2*trials} sampled rounds per unit, these included at least one generated vocabulary target whose English slot contained a reply or verb form from the nine reviewed matching drills. This excludes distractors and original matching activities.`,
    '',
    ...rows.filter(r => [...drills].some(id => id.startsWith(r.id+'-'))).map(r => `- ${r.id} · ${r.leaks}/${2*trials}`),
    '',
    'Stage-zero Review cards with each word’s listed units marked complete, using the same app methods as practice.',
    '',
    '| Word ID | Prompt | Accepted answer |',
    '|---|---|---|',
    ...reviews.map(r => `| ${r.id} | ${fmt(r.prompt || '—')} | ${fmt(r.key)} |`),
    '',
    '## Cross-checks',
    '',
    `- Missing or unknown exercise source IDs — ${warnings.length}${warnings.length ? ' · '+warnings.join(', ') : ''}`,
    `- Warnings from the repository contradiction checker — ${clashes.length}`,
    ...clashes.map(x => '- '+x),
    `- English search terms found somewhere in the exercise data — ${present.join(', ')}`,
    `- English search terms with no whole-word match — ${missing.join(', ')}`,
    '',
    `## Repeated authored questions (${duplicates.length})`,
    '',
    'Pairs use the earliest occurrence in path order. A deliberate review may be useful.',
    '',
    '| First occurrence | Also appears in |',
    '|---|---|',
    ...duplicates.map(([a,b]) => `| ${a} | ${b} |`),
    ''
  ];
  return lines.join('\n');
}

const result = audit();
if (process.argv.includes('--check')) {
  const expected = fs.readFileSync(path.join(root,'references/curriculum-metrics.md'),'utf8');
  if (expected !== markdown(result)) {
    console.error('Curriculum measurements changed. Regenerate the table and review the queue.');
    process.exitCode = 1;
  } else console.log('Curriculum measurements match all ' + result.rows.length + ' path units.');
} else process.stdout.write(markdown(result));
