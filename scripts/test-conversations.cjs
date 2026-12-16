// Check every route offline using the same lesson data as the app.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {LESSONS} = require('../data.js');
const build = require('../conversations.js');
const original = JSON.stringify(LESSONS);
const scenes = build(LESSONS);
const all = new Set();
for (const n of [24,25,26,30,39]) {
  const dialogue = LESSONS['unit' + n].exercises.find(e => e.type === 'dialogue');
  assert(dialogue.sources.includes('[14]'));
  dialogue.turns.forEach(t => all.add(t.fijian.replace('(beka)','beka').replace(' ($2)','')));
}
function checkLine(line) {
  assert(all.has(line.fijian), 'use a sourced phrase: ' + line.fijian);
  assert(line.english?.trim());
}
const expected = {hello:2, book:2, bus:3, market:2};
assert.deepEqual(scenes.map(s => s.id), Object.keys(expected));
for (const scene of scenes) {
  const reached = new Set(), transcripts = new Set();
  scene.opening.forEach(checkLine);
  function visit(key, path, lines) {
    assert(!path.includes(key), 'loop in ' + scene.id);
    const step = scene.steps[key];
    assert(step?.goal, 'missing turn ' + key);
    reached.add(key);
    assert.equal(step.choices.length,3);
    assert.equal(new Set(step.choices.map(c => c.line.fijian)).size,3);
    assert(step.choices.some(c => !c.hint));
    for (const choice of step.choices) {
      checkLine(choice.line);
      if (choice.hint) {
        assert.equal(choice.next, undefined);
        assert(choice.hint.length > 12);
        continue;
      }
      choice.response.forEach(checkLine);
      const conversation = [...lines,choice.line,...choice.response];
      if (choice.next !== null) {
        assert(choice.response.length, 'partner should respond before next prompt');
        visit(choice.next,[...path,key],conversation);
      } else {
        assert(path.length >= 2, 'at least three learner turns');
        transcripts.add(conversation.map(t => t.fijian).join('|'));
      }
    }
  }
  visit('start',[],scene.opening);
  assert.equal(reached.size, Object.keys(scene.steps).length);
  assert.equal(transcripts.size, expected[scene.id]);
}
assert.equal(JSON.stringify(LESSONS),original, 'practice must not change lessons');
const sw = fs.readFileSync(require.resolve('../sw.js'),'utf8');
for (const asset of ['conversations.js','conversations.css']) assert(sw.includes("'" + asset + "'"));
console.log('Conversation practice passed: four scenes, nine routes, source coverage and offline assets.');
