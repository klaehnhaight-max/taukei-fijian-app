// node scripts/test-beta-rules.cjs /path/to/firestore.jar (Java 21)
// A demo project with no credentials. Only the two public beta snippets are loaded.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {spawn} = require('node:child_process');
const {setTimeout: wait} = require('node:timers/promises');
const assert = require('node:assert/strict');
const jar = process.argv[2];
if (!jar || !fs.existsSync(jar)) throw Error('Pass a Firestore emulator jar path');
const project = 'demo-itaukei';
const root = 'projects/' + project + '/databases/(default)/documents';
const api = 'http://127.0.0.1:8787/v1/' + root;
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'itaukei-rules-'));
const rules = path.join(temp, 'firestore.rules');
const snippet = name => fs.readFileSync(path.resolve(__dirname,'../beta-' + name + '.rules'),'utf8');
fs.writeFileSync(rules, "rules_version = '2';\nservice cloud.firestore { match /databases/{database}/documents {\n" +
  snippet('feedback') + '\n' + snippet('usage') + '\n}}\n');
const emulator = spawn('java', ['-jar', path.resolve(jar), '--host','127.0.0.1','--port','8787',
  '--project_id',project,'--rules',rules], {cwd:temp, stdio:['ignore','inherit','inherit']});
async function submit(collection, id, data, expect) {
  const fields = Object.fromEntries(Object.entries(data).map(([key,value]) =>
    [key, typeof value === 'string' ? {stringValue:value} : {integerValue:String(value)}]));
  const write = {update:{name:root+'/'+collection+'/'+id,fields},
    updateTransforms:[{fieldPath:'createdAt',setToServerValue:'REQUEST_TIME'}]};
  const res = await fetch(api + ':commit', {method:'POST', headers:{'Content-Type':'application/json'},
    body:JSON.stringify({writes:[write]})});
  assert.equal(res.status,expect,await res.text());
}
(async () => {
  for (let i=0; i<80; i++) {
    if (emulator.exitCode !== null) throw Error('Emulator stopped early');
    try { await fetch('http://127.0.0.1:8787/'); break; }
    catch { await wait(250); }
  }
  const row = {device:'a'.repeat(32),session:'b'.repeat(32),firstDay:'2026-09-08',
    day:'2026-12-17',mode:'browser',seconds:0,starts:0,finishes:0};
  const id = '1'.repeat(32);
  await submit('betaUsage',id,row,200);
  await submit('betaUsage','2'.repeat(32),{...row,mode:'app',seconds:172,starts:2,finishes:1},200);
  await submit('betaUsage',id,{...row,seconds:20},403);
  for (const change of [{starts:-1},{finishes:101},{seconds:3601},{day:'invalid'},{day:'2026-02-31'},
      {mode:'unknown'},{device:'bad'},{firstDay:'2027-01-01'},{extra:'unwanted'}]) {
    await submit('betaUsage','3'.repeat(32),{...row,...change},403);
  }
  await submit('betaFeedback',id,{kind:'idea',message:'Test',rating:0,context:'Learn',version:'16'},200);
  for (const collection of ['betaUsage','betaFeedback']) {
    const url = api + '/' + collection;
    assert.equal((await fetch(url)).status,403);
    assert.equal((await fetch(url+'/'+id)).status,403);
    assert.equal((await fetch(url+'/'+id,{method:'DELETE'})).status,403);
  }
  console.log('Beta rules passed in the Firestore emulator.');
})().catch(e => {console.error(e);process.exitCode=1;}).finally(() => {
  emulator.kill();
  fs.rmSync(temp,{recursive:true,force:true});
});
