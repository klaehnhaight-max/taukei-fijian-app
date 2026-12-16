// Exercise the app's saved schedules and review code. No browser storage, network or credentials.
const assert = require('node:assert/strict');
const vm = require('node:vm');
const {readFileSync} = require('node:fs');
const read = f => readFileSync(require.resolve('../' + f),'utf8');
const html = read('index.html');
const part = (from,to) => html.slice(html.indexOf(from),html.indexOf(to) + to.length);
const ctx = vm.createContext({
  ...require('../data.js'), LEXICON: require('../lexicon.js'), window:{}, Insights:{practice(){}},
  HardMode:{isOn:()=>false}, normalizeForCompare:require('./build-lexicon.js').normalize
});
vm.runInContext(part('const DAY_MS =','window.DataManager = DataManager;') +
  part('const App = {','window.App = App;') + read('notebook.js'),ctx);
const {DataManager:D,App:A,MistakeNotebook:N,ExerciseIndex:questions} = ctx.window;
D._progressCache = D._defaultProgress();
D.saveProgress = () => {};
const p = D.progress;
const ids = () => Array.from(N.entries(),i=>i.id);
const build = questions.resolve('unit1-4');
const correct = questions.resolve('unit1-6b');
D.recordCorrectAnswer(correct);
D.recordWord('w0001', true);
D.recordWord('w0002', true, {hold:true});
D.recordWord('w0679', false); // retired
D.recordWord('w0003', false);
p.words.w0003.mastered = true;
assert.deepEqual(ids(),[]);
D.recordWord('w0007',false);
D.recordWord('w0007',false);
D.recordWrongAnswer(build);
const grammar = p.wrongAnswers.find(q=>q.exerciseId===build.id);
p.wrongAnswers.push({...grammar,exerciseId:'unit1-2'}, // also reviewed as w0007
  {...grammar,exerciseId:'unit1-retired',prompt:'stale'},
  {...grammar,exerciseId:'unit27-m-4::pair::0'});
const unchanged = JSON.stringify(p);
assert.deepEqual(ids().sort(),['unit1-4','w0007']);
assert.equal(N.entries().find(i=>i.id===build.id).answer,build.answer);
assert.equal(JSON.stringify(p),unchanged);
A.startReviewWith(N.entries().map(i=>i.review));
A.currentLesson.isNotebook = true;
assert.equal(A.currentLesson.exercises.length,2);
for (const ex of A.currentLesson.exercises) A.recordResult(ex,true);
assert.equal(JSON.stringify(p),unchanged); // even a first-ever correct answer, if early
grammar.nextReviewAt = 1;
assert.equal(ids()[0],build.id);
p.words.w0007.due = 1;
for (const ex of A.currentLesson.exercises) A.recordResult(ex,true);
assert.equal(p.words.w0007.stage,1);
assert.equal(grammar.correctReps,1);
assert.deepEqual(ids(),['w0007']);
D.recordWrongAnswer(build);
assert(ids().includes(build.id));
D._progressCache = D._defaultProgress();
assert.deepEqual(ids(),[]);
for (const asset of ['notebook.js','notebook.css']) {
  assert(read('sw.js').includes("'" + asset + "'"));
  assert(html.includes('"'+asset+'"'));
}
console.log('Notebook entries, duplicate and retired IDs, due and early retries, reset and offline assets passed');
