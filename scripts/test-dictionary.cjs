// Local checks using the same vocabulary prompt parser as the app.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {LESSONS,SKILL_TREE,SOURCES} = require('../data.js');
const lexicon = require('../lexicon.js');
const Dictionary = require('../dictionary.js');
const html = fs.readFileSync(require.resolve('../index.html'),'utf8');
const parser = html.slice(html.indexOf('      vocabSlotOf(ex) {'),html.indexOf('      vocabKey(s) {'));
const {vocabSlotOf} = Function('return ({' + parser + '})')();
const initial = JSON.stringify(lexicon);
const {words,examples,unitLabels} = Dictionary.build(lexicon,LESSONS,SKILL_TREE,vocabSlotOf);
const byId = id => words.find(w => w.e.id === id);
const search = (q,lang) => Dictionary.search(words,q,null,lang);
const first = (q,lang) => search(q,lang)[0].e.id;
assert.equal(JSON.stringify(lexicon),initial);
assert.equal(new Set(words.map(w => w.e.id)).size,words.length);
assert(words.length > 1000);
assert.equal(search('  ').length,words.length);
assert.equal(search('?!').length,0);
assert.equal(search('  zzzqqq  ').length,0);
assert.equal(first('  thank   YOU! '),'w0007');
assert.equal(first('Vinaka','fj'),'w0007');
assert.equal(first('Yes','en'),'w0014');
assert.equal(first('Vaka-mālua.'),'w0013');
assert.equal(first('vaka-ma\u0304lua'),'w0013');
assert.equal(first('I DON’T Understand'),'w0018');
assert.equal(first('sota tale!'),'w0006');
assert.equal(first('1,000','en'),'w0044');
assert.equal(first('kaba','fj'),'w1061');
assert.equal(first('oya','fj'),'w0504');
assert.equal(byId('w0504').meanings.length,2);
assert.equal(search('thank you','fj').length,0);
assert.equal(search('vinaka','en').length,0);
assert.equal(first('taro','fj'),'w1057');
assert.equal(first('taro','en'),'w0114');
assert.equal(search('water tap','en')[0].matched.text,'water tap');
assert(byId('w0117').meanings.find(m => m.text === 'water tap').units.includes('unit35'));
assert.equal(first('hurts','en'),'w0983');
assert(byId('w0984').e.english.includes('is broken'));
assert(!byId('w0679')?.e.english.some(text => /Au kana mai/i.test(text))); // Fijian replies.
assert.equal(first('O sa mamau?', 'fj'), 'w0683');
assert.deepEqual(byId('w0683').e.english,['Are you full (satisfied)?']);
assert(!byId('w0175').e.english.includes('gunu-va'));
assert(!byId('w0124').e.english.includes('Lako mai, kana!'));
assert(!byId('w0038')); // A retired number with a replacement entry.
const english = search('','en').map(w => w.meanings[0].terms[0]);
assert.deepEqual(english,english.slice().sort((a,b) => a.localeCompare(b)));
const phrases = Dictionary.search(words,'',{units:['unit1'],phrasesOnly:true});
assert(phrases.length && phrases.every(w=>w.f.includes(' ') && w.e.units.includes('unit1')));

let linked = 0;
for (const word of words) {
  assert(!word.e.retired);
  assert(word.e.units.every(u => unitLabels.has(u) && !unitLabels.get(u).startsWith('Unit 0 ')));
  for (const meaning of word.meanings) {
    assert(meaning.text && meaning.units.length && meaning.sources.length && meaning.sources.every(id=>SOURCES[id]));
  }
  const lines = examples(word);
  if (lines.length) linked++;
  for (const line of lines) {
    assert(line.sources.length && line.sources.every(id=>SOURCES[id]) && unitLabels.has(line.unit));
    assert((' ' + line.f + ' ').includes(' ' + word.f + ' '));
    assert(!/___|…|\.\.\./.test(line.fijian + line.english));
  }
}
assert(linked > 100);
assert(examples(byId('w0007')).some(ex=>/thank you/i.test(ex.english)));
assert(examples(byId('w0117')).some(ex=>/water/i.test(ex.english)));
assert(!examples(byId('w1052')).some(line => /vinaka sara/i.test(line.fijian))); // An intensifier, not 'to observe'.
console.log('Dictionary checks passed for %d entries, %d with paired examples.',words.length,linked);
