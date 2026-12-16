#!/usr/bin/env node
/**
 * build-lexicon.js — builds lexicon.js, the master word list with permanent ids.
 *
 *   node scripts/build-lexicon.js                     rebuild lexicon.js from data.js
 *   node scripts/build-lexicon.js --check             exit 1 if lexicon.js is out of date
 *   node scripts/build-lexicon.js --data <file>       read another data.js
 *   node scripts/build-lexicon.js --replay <commit>…  rebuild from scratch by replaying
 *                                                     data.js at each commit in order
 *
 * Words are extracted exactly like index.html's App.buildVocabPool and keyed by
 * normalizeForCompare(fijian). Each key keeps its id forever. When a key
 * disappears and a new key with an overlapping gloss appears in one of its
 * units, the new key is treated as a respelling: it takes over the old id and
 * the old key becomes an alias. Keys that vanish without a match are retired
 * (kept, with units: [], so their id is never reused).
 */

'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

// Respellings the automatic rule can't see (the gloss changed too):
// new key -> old keys it replaces. Applied before automatic rename detection.
const ALIAS_OVERRIDES = {
};

const ROOT = path.join(__dirname, '..');
const DATA_PATH = path.join(ROOT, 'data.js');
const LEXICON_PATH = path.join(ROOT, 'lexicon.js');
const MANUAL_SOURCE = '[14]';

// ─── normalizeForCompare — must match index.html exactly ───────────
function normalize(s) {
  return String(s).trim().toLowerCase().replace(/\s+/g, ' ')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^\w\s]/g, '');
}

function loadLessons(text) {
  const wrapper = `(function() { ${text}; return typeof LESSONS !== 'undefined' ? LESSONS : {}; })()`;
  // eslint-disable-next-line no-eval
  return eval(wrapper);
}

function loadLexicon(text) {
  const wrapper = `(function() { ${text}; return typeof LEXICON !== 'undefined' ? LEXICON : []; })()`;
  // eslint-disable-next-line no-eval
  return eval(wrapper);
}

// ─── vocabSlotOf — copied from index.html ──────────────────────────
function vocabSlotOf(ex) {
  if (!ex || !ex.prompt) return null;
  let m;
  if (ex.type === 'multiple_choice' && Array.isArray(ex.choices)) {
    if (ex.vocabFijian) return { fijian: ex.vocabFijian, english: ex.choices[ex.answer] };
    if ((m = ex.prompt.match(/^What does '(.+)' mean\?$/))) return { fijian: m[1], english: ex.choices[ex.answer] };
    if ((m = ex.prompt.match(/^(Which word means|How do you say) '(.+)'\??$/))) return { fijian: ex.choices[ex.answer], english: ex.vocabGloss || m[2] };
  }
  if (ex.type === 'typing' && (m = ex.prompt.match(/^Type the Fijian word for '(.+)'$/))) return { fijian: ex.answer, english: m[1] };
  return null;
}

const unitNum = (u) => parseInt(String(u).replace(/^\D+/, ''), 10);
const sourceNum = (s) => parseInt(String(s).replace(/\D/g, ''), 10);

// Per unit, in unit-number order: [{ unit, words: [{ key, fijian, english, sources }] }]
function extractUnits(lessons) {
  return Object.keys(lessons || {}).sort((a, b) => unitNum(a) - unitNum(b)).map(unit => {
    const words = [];
    const add = (fijian, english, ex) => {
      if (!fijian || !english) return;
      const key = normalize(fijian);
      if (!key) return;
      words.push({ key, fijian: String(fijian), english: String(english), sources: ex.sources || [] });
    };
    (lessons[unit].exercises || []).forEach(ex => {
      if (ex.type === 'matching' && Array.isArray(ex.pairs)) {
        // Reply and verb-form drills store Fijian on both sides.
        if (ex.pairType) return;
        ex.pairs.forEach(p => add(p.fijian, p.english, ex));
        return;
      }
      const slot = vocabSlotOf(ex);
      if (slot) add(slot.fijian, slot.english, ex);
    });
    return { unit, words };
  });
}

// Pick the most common form, preferring forms seen in manual-sourced exercises.
// `counts` is a Map form -> { n, manual, first } in first-seen order.
function rankForms(counts) {
  return [...counts.entries()].sort((a, b) =>
    (b[1].manual > 0) - (a[1].manual > 0) || b[1].n - a[1].n || a[1].first - b[1].first);
}

// Collapse the extracted words into one record per key.
function collect(units) {
  const byKey = new Map();
  let seq = 0;
  units.forEach(({ unit, words }) => words.forEach(w => {
    let rec = byKey.get(w.key);
    if (!rec) {
      rec = { key: w.key, order: seq, forms: new Map(), glosses: new Map(), units: [], sources: new Set() };
      byKey.set(w.key, rec);
    }
    seq++;
    const manual = w.sources.includes(MANUAL_SOURCE) ? 1 : 0;
    const f = rec.forms.get(w.fijian) || { n: 0, manual: 0, first: seq };
    f.n++; f.manual += manual;
    rec.forms.set(w.fijian, f);
    const gk = normalize(w.english);
    if (gk) {
      const g = rec.glosses.get(gk) || { n: 0, manual: 0, first: seq, forms: new Map() };
      g.n++; g.manual += manual;
      const gf = g.forms.get(w.english) || { n: 0, manual: 0, first: seq };
      gf.n++; gf.manual += manual;
      g.forms.set(w.english, gf);
      rec.glosses.set(gk, g);
    }
    if (!rec.units.includes(unit)) rec.units.push(unit);
    w.sources.forEach(s => rec.sources.add(s));
  }));
  byKey.forEach(rec => {
    rec.fijian = rankForms(rec.forms)[0][0];
    rec.english = rankForms(rec.glosses).map(([, g]) => rankForms(g.forms)[0][0]);
    rec.sources = [...rec.sources].sort((a, b) => sourceNum(a) - sourceNum(b) || (a < b ? -1 : a > b ? 1 : 0));
  });
  return byKey;
}

// Normalized glosses plus their / ; , parts, as App.glossesOverlap compares them.
function glossParts(glosses) {
  const out = new Set();
  glosses.forEach(g => {
    const k = normalize(g);
    if (k) out.add(k);
    String(g).split(/[/;,]/).map(normalize).filter(Boolean).forEach(p => out.add(p));
  });
  return out;
}

function overlap(a, b) {
  const pa = glossParts(a);
  let n = 0;
  glossParts(b).forEach(p => { if (pa.has(p)) n++; });
  return n;
}

const idNum = (id) => parseInt(String(id).slice(1), 10);
const formatId = (n) => 'w' + String(n).padStart(4, '0');

/**
 * build(lessons, previous = [], { overrides }) -> { entries, renames, retired, added, ambiguous, merges }
 * `previous` is the current LEXICON array (or []). Ids in it are kept.
 */
function build(lessons, previous, opts) {
  const overrides = (opts && opts.overrides) || ALIAS_OVERRIDES;
  const current = collect(extractUnits(lessons));
  const prev = (previous || []).map(e => Object.assign({}, e, { aliases: (e.aliases || []).slice() }));

  const prevByKey = new Map();
  prev.forEach(e => prevByKey.set(normalize(e.fijian), e));
  // A key that is an alias of an entry whose own key is gone takes that entry back.
  const aliasOf = new Map();
  prev.forEach(e => e.aliases.forEach(a => aliasOf.set(a, e)));

  const keyOf = new Map(); // entry -> current key
  const entryOf = new Map(); // current key -> entry
  const claim = (key, entry) => { keyOf.set(entry, key); entryOf.set(key, entry); };

  current.forEach((rec, key) => { if (prevByKey.has(key)) claim(key, prevByKey.get(key)); });
  current.forEach((rec, key) => {
    if (entryOf.has(key) || !aliasOf.has(key)) return;
    const e = aliasOf.get(key);
    if (!keyOf.has(e)) claim(key, e);
  });

  const renames = [];
  const takeOver = (newKey, e, how) => {
    const oldKey = normalize(e.fijian);
    renames.push({ id: e.id, from: oldKey, to: newKey, unit: (e.units || [])[0] || null, how,
      oldGloss: e.english, newGloss: current.get(newKey).english });
    claim(newKey, e);
  };

  // Manual overrides first.
  Object.keys(overrides).sort().forEach(newKey => {
    if (!current.has(newKey) || entryOf.has(newKey) || prevByKey.has(newKey)) return;
    for (const oldKey of overrides[newKey]) {
      const e = prevByKey.get(oldKey);
      if (e && !keyOf.has(e)) { takeOver(newKey, e, 'override'); break; }
    }
  });

  // Automatic rename detection: vanished keys (that were live) vs brand-new keys.
  const vanished = prev.filter(e => !keyOf.has(e) && (e.units || []).length && !e.retired);
  const fresh = [...current.keys()].filter(k => !entryOf.has(k) && !prevByKey.has(k) && !aliasOf.has(k));
  const cands = [];
  vanished.forEach(e => fresh.forEach(k => {
    const rec = current.get(k);
    if (!rec.units.some(u => e.units.includes(u))) return;
    const score = overlap(e.english, rec.english);
    if (score > 0) cands.push({ e, k, score });
  }));
  const ambiguous = [];
  vanished.forEach(e => {
    const mine = cands.filter(c => c.e === e);
    if (mine.length > 1) ambiguous.push({ from: normalize(e.fijian), options: mine.map(c => c.k + ' (' + c.score + ')') });
  });
  cands.sort((a, b) => b.score - a.score || idNum(a.e.id) - idNum(b.e.id) || (a.k < b.k ? -1 : 1));
  cands.forEach(c => {
    if (keyOf.has(c.e) || entryOf.has(c.k)) return;
    takeOver(c.k, c.e, 'gloss');
  });

  // Merges: a vanished key replaced by a spelling that already had its own
  // entry elsewhere (e.g. "i viu" in unit15 -> "iviu", already in unit24).
  // Both ids existed, so the old one retires (mergedInto the survivor) and
  // its key becomes an alias of the survivor. The survivor must be new to
  // that unit, so a word deleted next to an old synonym is not merged.
  const merges = []; // { e, into }
  const mergeCands = [];
  prev.filter(e => !keyOf.has(e) && (e.units || []).length && !e.retired).forEach(e => {
    const forced = Object.keys(overrides).filter(k => overrides[k].includes(normalize(e.fijian)));
    current.forEach((rec, k) => {
      const into = entryOf.get(k);
      if (!into || !prevByKey.has(k) || into === e) return;
      const forcedHere = forced.includes(k);
      const newUnits = rec.units.filter(u => e.units.includes(u) && !(into.units || []).includes(u));
      const score = overlap(e.english, rec.english);
      if (forcedHere || (newUnits.length && score > 0)) {
        mergeCands.push({ e, into, k, score: forcedHere ? Infinity : score });
      }
    });
  });
  mergeCands.sort((a, b) => b.score - a.score || idNum(a.e.id) - idNum(b.e.id) || (a.k < b.k ? -1 : 1));
  const merged = new Set();
  mergeCands.forEach(c => {
    if (merged.has(c.e)) return;
    merged.add(c.e);
    merges.push(c);
    renames.push({ id: c.e.id, from: normalize(c.e.fijian), to: c.k, unit: (c.e.units || [])[0] || null,
      how: (c.score === Infinity ? 'override' : 'gloss') + ', merged into ' + c.into.id,
      oldGloss: c.e.english, newGloss: current.get(c.k).english });
  });

  // New ids for the rest, in order of first appearance.
  let next = prev.reduce((m, e) => Math.max(m, idNum(e.id)), 0) + 1;
  const added = [];
  [...current.values()].sort((a, b) => a.order - b.order).forEach(rec => {
    if (entryOf.has(rec.key)) return;
    const e = { id: formatId(next++), fijian: rec.fijian, english: [], units: [], sources: [], aliases: [] };
    prev.push(e);
    added.push(rec.key);
    claim(rec.key, e);
  });

  const retired = [];
  const entries = prev.map(e => {
    const key = keyOf.get(e);
    if (key === undefined) {
      if ((e.units || []).length && !e.retired && !merges.some(x => x.e === e)) {
        retired.push({ id: e.id, key: normalize(e.fijian), units: e.units, english: e.english });
      }
      const m = merges.find(x => x.e === e);
      const out = { id: e.id, fijian: e.fijian, english: e.english, units: [], sources: e.sources,
        aliases: e.aliases, retired: true };
      if (m) out.mergedInto = m.into.id;
      else if (e.mergedInto) out.mergedInto = e.mergedInto;
      return out;
    }
    const rec = current.get(key);
    const oldKey = normalize(e.fijian);
    let aliases = e.aliases.filter(a => a !== key && !current.has(a));
    if (oldKey !== key && !aliases.includes(oldKey)) aliases.push(oldKey);
    merges.filter(x => x.into === e).forEach(x => {
      [normalize(x.e.fijian)].concat(x.e.aliases).forEach(a => { if (!aliases.includes(a)) aliases.push(a); });
    });
    aliases = aliases.filter(a => !current.has(a)).sort();
    return { id: e.id, fijian: rec.fijian, english: rec.english, units: rec.units,
      sources: rec.sources, aliases };
  }).sort((a, b) => idNum(a.id) - idNum(b.id));

  return { entries, renames, retired, added, ambiguous, merges: merges.length };
}

function format(entries) {
  return [
    '// GENERATED FILE: do not edit by hand.',
    '// Regenerate with: node scripts/build-lexicon.js  (checked by: node scripts/build-lexicon.js --check)',
    '//',
    '// The master word list: one entry per Fijian word in data.js, keyed by',
    '// normalizeForCompare(fijian), with vocabulary extracted exactly like',
    "// index.html's App.buildVocabPool.",
    '//   id       permanent id (w0001...). Never reuse or renumber ids: learners\' review',
    '//            schedules are stored under them.',
    '//   fijian   display spelling (the iTaukei Language Training Manual [14] wins, else the most common)',
    '//   english  distinct glosses, [14] first, then by frequency',
    '//   units    units the word occurs in, in unit order',
    '//   sources  sources cited by the exercises the word occurs in',
    '//   aliases  normalized keys of older spellings of this word',
    '//   retired  true when the word no longer occurs anywhere (units is then [])',
    '//   mergedInto  on a retired entry: the id of the entry its spelling now belongs to',
    '//            (its key is listed in that entry\'s aliases; prefer that entry when migrating)',
    'const LEXICON = [',
    entries.map(e => '  ' + JSON.stringify(e)).join(',\n'),
    '];',
    "if (typeof module !== 'undefined') module.exports = LEXICON;",
    '',
  ].join('\n');
}

function readPrevious(lexiconPath) {
  return fs.existsSync(lexiconPath) ? loadLexicon(fs.readFileSync(lexiconPath, 'utf8')) : [];
}

/** check({ dataPath, lexiconPath }) -> { ok, message } */
function check(opts) {
  const dataPath = (opts && opts.dataPath) || DATA_PATH;
  const lexiconPath = (opts && opts.lexiconPath) || LEXICON_PATH;
  const existing = fs.existsSync(lexiconPath) ? fs.readFileSync(lexiconPath, 'utf8') : null;
  const { entries } = build(loadLessons(fs.readFileSync(dataPath, 'utf8')), existing ? loadLexicon(existing) : []);
  const ok = existing === format(entries);
  return { ok, message: ok ? 'lexicon.js is up to date (' + entries.length + ' entries)'
    : 'lexicon.js is out of date: run node scripts/build-lexicon.js' };
}

function printReport(label, r) {
  const lines = [];
  r.renames.forEach(x => lines.push(`  rename  ${x.id} ${x.from} -> ${x.to} (${x.unit}; ${x.how}; "${x.oldGloss.join(' | ')}" -> "${x.newGloss.join(' | ')}")`));
  r.retired.forEach(x => lines.push(`  retire  ${x.id} ${x.key} (${x.units.join(',')}; "${x.english.join(' | ')}")`));
  r.ambiguous.forEach(x => lines.push(`  ambiguous ${x.from}: ${x.options.join(', ')}`));
  console.log(`${label}: ${r.entries.length} entries, ${r.added.length} added, ${r.renames.length} renamed, ${r.retired.length} retired`);
  lines.forEach(l => console.log(l));
}

function main(argv) {
  if (argv.includes('--check')) {
    const res = check();
    (res.ok ? console.log : console.error)(res.message);
    return res.ok ? 0 : 1;
  }
  const r = argv.indexOf('--replay');
  if (r !== -1) {
    const commits = argv.slice(r + 1);
    if (!commits.length) { console.error('--replay needs at least one commit'); return 2; }
    let entries = [];
    commits.forEach(c => {
      const text = execFileSync('git', ['show', c + ':data.js'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 });
      const res = build(loadLessons(text), entries);
      printReport(c, res);
      entries = res.entries;
    });
    fs.writeFileSync(LEXICON_PATH, format(entries));
    console.log('wrote ' + path.relative(process.cwd(), LEXICON_PATH));
    return 0;
  }
  const d = argv.indexOf('--data');
  const dataPath = d !== -1 ? path.resolve(argv[d + 1]) : DATA_PATH;
  const res = build(loadLessons(fs.readFileSync(dataPath, 'utf8')), readPrevious(LEXICON_PATH));
  printReport('build', res);
  fs.writeFileSync(LEXICON_PATH, format(res.entries));
  console.log('wrote ' + path.relative(process.cwd(), LEXICON_PATH));
  return 0;
}

if (require.main === module) process.exit(main(process.argv.slice(2)));

module.exports = { build, extractUnits, normalize, check };
