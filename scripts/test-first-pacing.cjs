// Run with node scripts/test-first-pacing.cjs. Seeded draws, no browser, network or saved progress.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {LESSONS, SKILL_TREE, SOURCES} = require('../data.js');
const {normalize} = require('./build-lexicon.js');
const LEXICON = require('../lexicon.js');

// Exercise the real sampler and preview generator with isolated storage.
const html = fs.readFileSync(require.resolve('../index.html'),'utf8');
const limits = html.match(/const MAX_(?:LESSON_QUESTIONS|GROUP_PARTS) = \d+;/g);
const appSource = html.match(/const App = \{[\s\S]*?window\.App = App;/)[0];
const progress = {}, storage = new Map();
let seed;
const app = vm.runInNewContext([...limits,appSource].join('\n'), {
  LESSONS, SKILL_TREE, SOURCES, LEXICON, window:{}, DataManager:{progress}, Insights:{},
  HardMode:{isOn:() => false}, normalizeForCompare:normalize,
  Math:Object.assign(Object.create(Math), {
    random:() => (seed = (Math.imul(seed,1664525) + 1013904223) >>> 0) / 2**32
  }),
  localStorage:{getItem:k => storage.get(k), setItem:(k,v) => storage.set(k,v)}
});
app.render = () => {};

// Whole-word matches only. Never assume a learner saw every item in earlier units.
const tokens = s => ' ' + normalize(s).replace(/[^a-z0-9]+/g,' ').trim() + ' ';
const rendered = q => [q.prompt, q.translation, q.explanation, ...(q.choices || []),
  ...(q.words || []), typeof q.answer === 'string' && q.answer,
  ...(q.pairs || []).flatMap(p => [p.fijian,p.english]),
  ...(q.turns || []).flatMap(t => [t.fijian,t.english]),
  q.type === 'cloze' && q.prompt.replace('___',q.answer)].filter(Boolean).map(tokens);

const trials = 20;
let draws = 0, targets = 0, before = 0, after = 0, maxCards = 0;
const misses = [];
assert.equal(SKILL_TREE.length,40);
for (const [index,{id}] of SKILL_TREE.entries()) {
  for (let trial = 0; trial < trials; trial++) {
    seed = 20261217 + Number(id.slice(4))*1000 + trial;
    storage.clear();
    app.lastPracticeOrder = {};
    progress.completedLessons = SKILL_TREE.slice(0,index).map(s => s.id);
    app.startLesson(id);
    const lesson = app.currentLesson;
    assert.equal(app.introFor,id);
    assert(lesson.exercises.length);
    const cards = app.firstRecallPreview(lesson);
    maxCards = Math.max(maxCards,cards.length);
    for (const card of cards) {
      assert(card.fijian?.trim() && card.english?.trim(),id + ' needs a bilingual cue');
      assert(!card.fijian.includes('___'),id + ' needs a completed sentence');
      assert(card.sources?.length && card.sources.every(s => SOURCES[s]),id + ' needs a known source');
    }
    draws++;
    const seen = [lesson.note,...(lesson.culture || []).map(c => c.text)].filter(Boolean).map(tokens);
    for (const q of lesson.exercises) {
      if (q.type === 'typing' || q.type === 'cloze') {
        targets++;
        const answers = [q.answer,...(q.altAnswers || [])].map(tokens);
        if (!answers.some(a => seen.some(s => s.includes(a)))) {
          before++;
          const reverse = /in English\?/i.test(q.prompt);
          const covered = cards.some(c => q.type === 'cloze'
            ? tokens(c.fijian) === tokens(q.prompt.replace('___',q.answer))
            : answers.includes(tokens(reverse ? c.english : c.fijian)));
          if (!covered) {
            after++;
            if (misses.length < 8) misses.push(q.id + ' (' + q.answer + ')');
          }
        }
      }
      seen.push(...rendered(q));
    }
  }
}
console.log('%d first rounds, %d typed or fill-in targets, %d uncued before preview, %d after, up to %d cards.',
  draws, targets, before, after, maxCards);
assert(before > 0, 'Sample did not exercise the first-encounter problem');
assert.equal(after,0,'Missing first cues: ' + misses.join(', '));
