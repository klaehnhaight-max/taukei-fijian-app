#!/usr/bin/env node
/**
 * check-contradictions.js — finds exercises that disagree with each other.
 *
 * Run: node scripts/check-contradictions.js
 * (validate-data.js also runs it and prints the results as warnings only.)
 *
 * Looks for three kinds of clash across all units in data.js:
 *   1. prompt:     the same prompt (after normalization) with different answers,
 *                  e.g. "What does 'Vinaka' mean?" = "thank you" in one unit and
 *                  "good, thank you" in another.
 *   2. distractor: a multiple-choice wrong choice that another exercise glosses
 *                  with the prompt's own target meaning, so the "wrong" choice
 *                  is also right (e.g. io = 'yes' offered as a wrong 'yes').
 *   3. spelling:   two Fijian answers one letter (or one space) apart with the
 *                  same English gloss, e.g. "oni lai vei" vs "o ni lai vei".
 *
 * KNOWN_VARIANTS lists pairs that are intentional (both forms are taught on
 * purpose, e.g. the manual's contracted spoken forms); they are skipped.
 */

'use strict';
const fs = require('fs');
const path = require('path');

// Pairs that are intentional. Keys are normalized (see norm()); order does not
// matter. Each entry says why both forms stay.
const KNOWN_VARIANTS = [
  ['iko', 'o iko'],             // o is the proper-noun/pronoun marker; both are taught
  ['cei', 'o cei'],             // same: "O cei?" is the full question
  ['e vica', 'vica'],           // e is the verbal marker; manual prints both
  ['e nanoa', 'nanoa'],         // same
  ['oni lai vei', 'o ni lai vei'], // manual prints both (Lessons 1 and 2)
];

// Prompts whose different answers are intentional: one prompt, several
// correct readings that depend on context the exercise itself supplies.
const KNOWN_PROMPTS = new Set([
  "what does dredre mean",      // drēdrē 'difficult' and dredre 'laugh' are different words (long vs short e)
]);

// Wrong choices that are fine because the prompt itself rules them out.
const KNOWN_DISTRACTORS = new Set([
  'unit24-m-11|Vacava tiko?',   // asks for the formal greeting; Vacava tiko? is the informal one
]);

function loadData(dataPath) {
  const raw = fs.readFileSync(dataPath || path.join(__dirname, '..', 'data.js'), 'utf8');
  // eslint-disable-next-line no-eval
  return eval(`(function() { ${raw}; return { LESSONS: typeof LESSONS !== 'undefined' ? LESSONS : {}, SOURCES: typeof SOURCES !== 'undefined' ? SOURCES : {} }; })()`);
}

// Same normalization as index.html's normalizeForCompare.
function norm(s) {
  return String(s == null ? '' : s).trim().toLowerCase().replace(/\s+/g, ' ')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^\w\s]/g, '').trim();
}
const squash = (s) => norm(s).replace(/\s+/g, '');

// Gloss alternatives: "Hello / Life" -> ["hello life", "hello", "life"].
function glossParts(s) {
  const whole = norm(s);
  const parts = String(s).split(/[\/;]/).map(norm).filter(Boolean);
  return [...new Set([whole, ...parts])];
}
// Looser match used for prompt clashes: two glosses are compatible when they
// share a core meaning once wording is stripped ("1 (one)" ~ "One",
// "leg / foot" ~ "leg", "see" ~ "to see", "my child" ~ "my son/daughter" is NOT).
function coreParts(s) {
  const str = String(s == null ? '' : s);
  const bits = [str, ...(str.match(/\(([^)]*)\)/g) || []).map(x => x.slice(1, -1)), str.replace(/\([^)]*\)/g, ' ')];
  const out = new Set();
  for (const b of bits) {
    for (const part of b.split(/[\/;,]|\bor\b|\band\b/i)) {
      const n = norm(part).replace(/^(to|be|a|an|the)\s+/, '').replace(/\s+(please|it)$/, '').trim();
      if (n) out.add(n);
    }
  }
  return out;
}
function compatible(a, b) {
  const pa = coreParts(a);
  return [...coreParts(b)].some(x => pa.has(x));
}
function sameGloss(a, b) {
  const pa = glossParts(a);
  return glossParts(b).some(x => pa.includes(x));
}

function lev(a, b) {
  if (Math.abs(a.length - b.length) > 1) return 2;
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = prev[j];
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1));
      diag = tmp;
    }
  }
  return prev[b.length];
}

function isKnownVariant(a, b) {
  const x = norm(a), y = norm(b);
  return KNOWN_VARIANTS.some(([p, q]) => (p === x && q === y) || (p === y && q === x));
}

function answerOf(ex) {
  if (ex.type === 'multiple_choice') {
    return typeof ex.answer === 'number' ? (ex.choices || [])[ex.answer] : ex.answer;
  }
  return ex.answer;
}
function acceptedAnswers(ex) {
  return [answerOf(ex), ...(ex.altAnswers || [])].map(norm);
}

// Which word does a prompt ask about, and in which direction?
//   f2e: Fijian word given, English answer.   e2f: English given, Fijian answer.
const Q = `['‘"“](.+?)['’"”]`;
const F2E = [new RegExp(`^What does ${Q} mean\\??$`, 'i'), new RegExp(`^What is ${Q} in English\\??$`, 'i')];
const E2F = [
  new RegExp(`^(?:How do you say|Which word means|Which means|What is the Fijian for|Which phrase means|Which verb means) ${Q}(?: [^'‘"“]*)?\\??$`, 'i'),
  new RegExp(`^Type the Fijian(?: word| verb)? for ${Q}\\.?\\s*$`, 'i'),
];
function slotOf(ex) {
  if (!ex.prompt || ex.type === 'matching' || ex.type === 'cloze' || ex.type === 'sentence_builder') return null;
  let m;
  for (const re of F2E) if ((m = ex.prompt.trim().match(re))) return { dir: 'f2e', fijian: m[1], english: answerOf(ex) };
  for (const re of E2F) if ((m = ex.prompt.trim().match(re))) return { dir: 'e2f', fijian: answerOf(ex), english: m[1] };
  return null;
}

function findContradictions(LESSONS) {
  const all = [];
  for (const unitId of Object.keys(LESSONS)) {
    for (const ex of (LESSONS[unitId].exercises || [])) all.push({ unitId, ex });
  }

  // Gloss table: every (fijian, english) pair the data teaches, with its id.
  const glosses = [];
  for (const { ex } of all) {
    if (ex.type === 'matching') {
      (ex.pairs || []).forEach(p => p.fijian && p.english && glosses.push({ fijian: p.fijian, english: p.english, id: ex.id }));
      continue;
    }
    const s = slotOf(ex);
    if (s && s.fijian && s.english) glosses.push({ fijian: s.fijian, english: s.english, id: ex.id });
  }

  // 1. Same prompt, different answers.
  const prompts = [];
  const byPrompt = new Map();
  for (const { ex } of all) {
    if (ex.type === 'matching' || !ex.prompt) continue;
    const key = ex.type + '|' + norm(ex.prompt) + (ex.type === 'cloze' ? '|' + norm(ex.translation) : '');
    if (!byPrompt.has(key)) byPrompt.set(key, []);
    byPrompt.get(key).push(ex);
  }
  for (const [key, list] of byPrompt) {
    if (list.length < 2 || KNOWN_PROMPTS.has(key.split('|')[1])) continue;
    const answers = new Map();
    list.forEach(ex => {
      const a = norm(answerOf(ex));
      if (!answers.has(a)) answers.set(a, []);
      answers.get(a).push(ex);
    });
    if (answers.size < 2) continue;
    // Fine if every answer shares a core meaning with every other.
    const reps = [...answers.values()].map(exs => answerOf(exs[0]));
    if (reps.every(a => reps.every(b => compatible(a, b)))) continue;
    // Fine if every exercise accepts every answer (altAnswers).
    const allAnswers = [...answers.keys()];
    if (list.every(ex => allAnswers.every(a => acceptedAnswers(ex).includes(a)))) continue;
    const vals = [...answers.keys()];
    if (vals.length === 2 && isKnownVariant(vals[0], vals[1])) continue;
    prompts.push({
      kind: 'prompt',
      prompt: list[0].prompt,
      answers: [...answers.values()].map(exs => ({ answer: answerOf(exs[0]), ids: exs.map(e => e.id) })),
    });
  }

  // 2. Distractors that are glossed elsewhere as the prompt's target.
  const distractors = [];
  for (const { ex } of all) {
    if (ex.type !== 'multiple_choice' || typeof ex.answer !== 'number') continue;
    const s = slotOf(ex);
    if (!s) continue;
    (ex.choices || []).forEach((choice, i) => {
      if (i === ex.answer) return;
      let hit;
      if (s.dir === 'e2f') {
        if (norm(choice) === norm(s.fijian)) return;
        hit = glosses.find(g => norm(g.fijian) === norm(choice) && sameGloss(g.english, s.english));
      } else {
        if (sameGloss(choice, s.english)) return;
        hit = glosses.find(g => norm(g.fijian) === norm(s.fijian) && norm(g.english) === norm(choice));
      }
      if (hit && !KNOWN_DISTRACTORS.has(ex.id + '|' + choice) && !isKnownVariant(choice, s.dir === 'e2f' ? s.fijian : hit.english)) {
        distractors.push({ kind: 'distractor', id: ex.id, prompt: ex.prompt, choice, glossedBy: hit.id, gloss: `${hit.fijian} = ${hit.english}` });
      }
    });
  }

  // 3. Fijian forms one letter (or one space) apart with the same gloss.
  const spellings = [];
  const byGloss = new Map();
  for (const g of glosses) {
    const k = norm(g.english);
    if (!byGloss.has(k)) byGloss.set(k, new Map());
    const forms = byGloss.get(k);
    const f = norm(g.fijian);
    if (!forms.has(f)) forms.set(f, { fijian: g.fijian, ids: [] });
    forms.get(f).ids.push(g.id);
  }
  for (const [english, forms] of byGloss) {
    const list = [...forms.entries()];
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const [a, A] = list[i], [b, B] = list[j];
        if (isKnownVariant(a, b)) continue;
        const sa = squash(a), sb = squash(b);
        if (sa.length < 3 || sb.length < 3) continue;
        if (sa === sb || lev(sa, sb) === 1) {
          spellings.push({ kind: 'spelling', english, forms: [{ fijian: A.fijian, ids: A.ids }, { fijian: B.fijian, ids: B.ids }] });
        }
      }
    }
  }

  return { prompts, distractors, spellings };
}

function formatWarnings(r) {
  const lines = [];
  r.prompts.forEach(p => lines.push(`prompt "${p.prompt}" has different answers: ` +
    p.answers.map(a => `"${a.answer}" (${a.ids.join(', ')})`).join(' vs ')));
  r.distractors.forEach(d => lines.push(`distractor in ${d.id} ("${d.prompt}"): wrong choice "${d.choice}" is glossed in ${d.glossedBy} as ${d.gloss}`));
  r.spellings.forEach(s => lines.push(`spelling variants for "${s.english}": ` +
    s.forms.map(f => `"${f.fijian}" (${[...new Set(f.ids)].join(', ')})`).join(' vs ')));
  return lines;
}

module.exports = { findContradictions, formatWarnings, loadData, KNOWN_VARIANTS };

if (require.main === module) {
  const { LESSONS } = loadData();
  const r = findContradictions(LESSONS);
  formatWarnings(r).forEach(l => console.log('⚠️  ' + l));
  console.log(`\n${r.prompts.length} prompt clash(es), ${r.distractors.length} ambiguous distractor(s), ${r.spellings.length} spelling variant(s).`);
}
