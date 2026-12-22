#!/usr/bin/env node
/**
 * validate-data.js — Static validation for exercises in data.js
 *
 * Run: node validate-data.js
 *
 * Loads data.js, then checks:
 *   1. Every sentence_builder exercise: words can be rearranged to form the answer
 *      (using the SAME normalization as index.html's normalizeForCompare).
 *   2. Every multiple_choice exercise: the `answer` index is within bounds of `choices`.
 *   3. Every matching exercise: no duplicate English or Fijian values within pairs.
 *   4. Every exercise's `sources` array: each source key exists in `SOURCES`.
 *   5. Every matching exercise: between 2 and 6 pairs (split requirement).
 *   6. Every sentence_builder exercise: prompt does not contain the answer.
 *   7. Every matching/typing/sentence_builder exercise: has a non-empty explanation.
 *   8. Every cloze exercise: has explanation, translation, blank marker, and prompt does not leak answer.
 *   9. Every exercise has an id, and no two exercises share one (progress is keyed by id).
 *  10. Every exercise cites at least one source.
 *  11. Every unit's grammar note names its chapter; culture notes cite known sources.
 *  12. lexicon.js (the master word list) is up to date with data.js, so every
 *      word question has a permanent word id (run node scripts/build-lexicon.js).
 *  13. Every multiple_choice choiceNotes key is one of its choices (not the
 *      answer), and each note is at most 2 sentences / 160 characters.
 *  15. No question asks about the manual or a dialogue the learner can't see.
 *  14. Every dialogue: turns have speaker + Fijian; player turns have 3-4 choices and an in-range answer.
 *
 * Exits non-zero and prints offending ids if any check fails.
 */

'use strict';
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'data.js');
const raw = fs.readFileSync(dataPath, 'utf8');

const wrapper = `(function() { ${raw}; return { SKILL_TREE, LESSONS: typeof LESSONS !== 'undefined' ? LESSONS : {}, SOURCES: typeof SOURCES !== 'undefined' ? SOURCES : {} }; })()`;

// eslint-disable-next-line no-eval
let namespace;
try {
  namespace = eval(wrapper);
} catch (e) {
  console.error('Failed to evaluate data.js:', e.message);
  process.exit(2);
}

const LESSONS = namespace.LESSONS;
const SOURCES = namespace.SOURCES;

// Checkpoint IDs protect saved progress. Their display order follows the
// topics, verified in test.html, rather than the original numeric sequence.
const pathIds = namespace.SKILL_TREE.map(s => s.id);
const expected = Array.from({length: 40}, (_, i) => 'unit' + (i + 1));
if (Object.keys(LESSONS).length !== expected.length || pathIds.length !== expected.length ||
    expected.some(id => !LESSONS[id]?.exercises?.length || !pathIds.includes(id)) ||
    namespace.SKILL_TREE.some((s, i) =>
      JSON.stringify(s.prerequisites) !== JSON.stringify(i ? [pathIds[i-1]] : []) ||
      s.title !== LESSONS[s.id].title || s.description !== LESSONS[s.id].description ||
      !LESSONS[s.id].noteSources?.length || LESSONS[s.id].noteSources.some(k => !SOURCES[k]))) {
  console.error('Keep all 40 unique checkpoint IDs, sequential prerequisites, matching titles and goals, and valid note citations.');
  process.exit(1);
}

// ─── normalizeForCompare — must match index.html exactly ───────────
function normalizeForCompare(s) {
  return String(s).trim().toLowerCase().replace(/\s+/g, ' ')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s]/g, '');
}

// ─── normalizeSentence — matches index.html's normalizeSentence ─────
// Strips all whitespace, punctuation, and diacritics — used by
// renderSentenceBuilder where placed words are concatenated without spaces.
function normalizeSentence(s) {
  return normalizeForCompare(s).replace(/[^\w]/g, '');
}

// ─── Check if words can be rearranged to form the answer ───────────
// The drop handler in renderSentenceBuilder concatenates placed words
// (joined with no separator — words are placed adjacent) and compares
// against normalizeForCompare(exercise.answer).
// So we need to check: can we permute `words` such that joining them
// (in that order, no separator) == normalizeForCompare(answer)?
// Actually: the app joins words as they're placed, then normalizes.
// Words are placed adjacent (no spaces), so:
//   placed = word1 + word2 + word3  (no separator)
//   normalizeForCompare(placed) should == normalizeForCompare(answer)
// normalizeForCompare strips spaces and punctuation, so the test is:
//   can we permute words so that concatenated lowercase words ==
//   answer with spaces/punctuation removed?
function canFormAnswer(words, answer) {
  // Split answer into tokens (by whitespace), normalize each
  const answerTokens = String(answer).split(/\s+/).map(normalizeSentence).filter(Boolean);
  
  // Build character frequency map from the tiles
  const tileCounts = {};
  for (const w of words) {
    const norm = normalizeSentence(w);
    if (norm) {
      tileCounts[norm] = (tileCounts[norm] || 0) + 1;
    }
  }
  
  // Check if we have enough of each answer token
  for (const token of answerTokens) {
    if (!tileCounts[token]) {
      return false;  // Tile for this answer word not available
    }
    tileCounts[token]--;  // Consume one tile (handles duplicates)
  }
  return true;  // All answer tokens are available; leftover tiles are allowed (distractors)
}

let failures = [];
let checked = 0;

// ─── Check 1: sentence_builder words can form answer ───────────────
for (const unitId of Object.keys(LESSONS)) {
  const unit = LESSONS[unitId];
  if (!unit || !unit.exercises) continue;
  for (const ex of unit.exercises) {
    if (ex.type === 'sentence_builder') {
      checked++;
      if (!canFormAnswer(ex.words, ex.answer)) {
        failures.push(`sentence_builder ${ex.id}: words [${ex.words.join(', ')}] cannot form answer "${ex.answer}"`);
      }
    }
  }
}

// ─── Check 2: multiple_choice answer index in bounds ───────────────
for (const unitId of Object.keys(LESSONS)) {
  const unit = LESSONS[unitId];
  if (!unit || !unit.exercises) continue;
  for (const ex of unit.exercises) {
    if (ex.type === 'multiple_choice') {
      checked++;
      if (typeof ex.answer === 'number') {
        const choices = ex.choices || [];
        if (ex.answer < 0 || ex.answer >= choices.length) {
          failures.push(`multiple_choice ${ex.id}: answer index ${ex.answer} out of bounds for ${choices.length} choices`);
        }
      }
    }
  }
}

// ─── Check 3: no duplicate English/Fijian values in matching pairs ──
for (const unitId of Object.keys(LESSONS)) {
  const unit = LESSONS[unitId];
  if (!unit || !unit.exercises) continue;
  for (const ex of unit.exercises) {
    if (ex.type === 'matching') {
      checked++;
      const pairs = ex.pairs || [];
      const seen = new Set();
      for (const pair of pairs) {
        const fijian = (pair.fijian || pair.english || '').trim().toLowerCase();
        const english = (pair.english || pair.fijian || '').trim().toLowerCase();
        if (seen.has('f:' + fijian)) {
          failures.push(`matching ${ex.id}: duplicate Fijian value "${fijian}"`);
        }
        if (seen.has('e:' + english)) {
          failures.push(`matching ${ex.id}: duplicate English value "${english}"`);
        }
        seen.add('f:' + fijian);
        seen.add('e:' + english);
      }
    }
  }
}

// ─── Check 4: every source key exists in SOURCES ───────────────────
for (const unitId of Object.keys(LESSONS)) {
  const unit = LESSONS[unitId];
  if (!unit || !unit.exercises) continue;
  for (const ex of unit.exercises) {
    if (ex.sources && Array.isArray(ex.sources)) {
      for (const src of ex.sources) {
        checked++;
        if (!(src in SOURCES)) {
          failures.push(`exercise ${ex.id || ex.type}: source '${src}' not found in SOURCES object`);
        }
      }
    }
  }
}

// ─── Check 5: matching exercise pair count constraints ────────────
for (const unitId of Object.keys(LESSONS)) {
  const unit = LESSONS[unitId];
  if (!unit || !unit.exercises) continue;
  for (const ex of unit.exercises) {
    if (ex.type === 'matching') {
      checked++;
      const pairs = ex.pairs || [];
      if (pairs.length > 6) {
        failures.push(`matching ${ex.id}: has ${pairs.length} pairs (max 6 allowed)`);
      }
      if (pairs.length < 2) {
        failures.push(`matching ${ex.id}: has ${pairs.length} pairs (min 2 required)`);
      }
    }
  }
}

// ─── Check 6: sentence_builder prompt does not leak the answer ────────
// The prompt must not contain a normalized form of the Fijian answer,
// so the learner must reconstruct the phrase from word tiles rather
// than reading it off the prompt. Uses normalizeSentence() — the same
// normalization the app's renderSentenceBuilder uses when comparing
// placed words against the answer.
for (const unitId of Object.keys(LESSONS)) {
  const unit = LESSONS[unitId];
  if (!unit || !unit.exercises) continue;
  for (const ex of unit.exercises) {
    if (ex.type === 'sentence_builder') {
      checked++;
      if (normalizeSentence(ex.prompt).includes(normalizeSentence(ex.answer))) {
        failures.push(`sentence_builder ${ex.id}: prompt leaks answer "${ex.answer}" — prompt text must not contain the Fijian answer`);
      }
    }
  }
}

// ─── Check 8: cloze exercises have explanation, translation, blank, and do not leak answer ─
for (const unitId of Object.keys(LESSONS)) {
  const unit = LESSONS[unitId];
  if (!unit || !unit.exercises) continue;
  for (const ex of unit.exercises) {
    if (ex.type === 'cloze') {
      checked++;
      if (!ex.explanation || ex.explanation.trim() === '') {
        failures.push(`cloze ${ex.id}: missing or empty explanation field`);
      }
      checked++;
      if (!ex.translation || ex.translation.trim() === '') {
        failures.push(`cloze ${ex.id}: missing translation field`);
      }
      checked++;
      if (ex.translation && ex.translation.includes('___')) {
        failures.push(`cloze ${ex.id}: translation contains blank marker — the translation must be complete`);
      }
      checked++;
      if (!ex.prompt.includes('___')) {
        failures.push(`cloze ${ex.id}: prompt must contain '___' blank marker`);
      }
      checked++;
      // The prompt (minus the blank) should not contain the answer text,
      // so the learner must recall the word, not read it from context.
      if (normalizeSentence(ex.prompt.replace(/___/g, '')).includes(normalizeSentence(ex.answer))) {
        failures.push(`cloze ${ex.id}: prompt leaks answer "${ex.answer}" — the blanked sentence must not contain the answer word`);
      }
    }
  }
}
// ─── Check 7: matching/typing/sentence_builder exercises have a non-empty explanation ─
// All non-multiple_choice exercise types must carry an explanation field
// so the app can render elaborated feedback (the same pattern multiple_choice
// uses in showFeedback). This is a permanent regression guard.
for (const unitId of Object.keys(LESSONS)) {
  const unit = LESSONS[unitId];
  if (!unit || !unit.exercises) continue;
  for (const ex of unit.exercises) {
    if (ex.type === 'matching' || ex.type === 'typing' || ex.type === 'sentence_builder') {
      checked++;
      if (!ex.explanation || ex.explanation.trim() === '') {
        failures.push(`${ex.type} ${ex.id}: missing or empty explanation field`);
      }
    }
  }
}

// ─── Check 9: unique, well-formed exercise ids ─────────────────────
const idOwners = new Map();
for (const unitId of Object.keys(LESSONS)) {
  const unit = LESSONS[unitId];
  if (!unit || !unit.exercises) continue;
  for (const ex of unit.exercises) {
    checked++;
    if (!ex.id || /undefined|null/.test(ex.id)) {
      failures.push(`${unitId}: exercise "${(ex.prompt || '').slice(0, 40)}" has a missing or malformed id "${ex.id}"`);
      continue;
    }
    if (idOwners.has(ex.id)) {
      failures.push(`exercise id ${ex.id} is used twice (${idOwners.get(ex.id)} and ${unitId})`);
    }
    idOwners.set(ex.id, unitId);
  }
}

// ─── Check 10: every exercise cites at least one source ────────────
for (const unitId of Object.keys(LESSONS)) {
  const unit = LESSONS[unitId];
  if (!unit || !unit.exercises) continue;
  for (const ex of unit.exercises) {
    checked++;
    if (!Array.isArray(ex.sources) || ex.sources.length === 0) {
      failures.push(`exercise ${ex.id}: cites no sources`);
    }
  }
}

// ─── Check 14: dialogue exercises ─────────────────────────────────
// Each turn has a speaker and a Fijian line; a player turn (one with
// choices) offers 3-4 distinct lines, one of which is the turn's own line.
for (const unitId of Object.keys(LESSONS)) {
  const unit = LESSONS[unitId];
  if (!unit || !unit.exercises) continue;
  for (const ex of unit.exercises) {
    if (ex.type !== 'dialogue') continue;
    checked++;
    const where = `dialogue ${ex.id}`;
    if (!ex.title || !ex.prompt) failures.push(`${where}: needs a title and a prompt`);
    if (!Array.isArray(ex.turns) || ex.turns.length < 2) { failures.push(`${where}: needs at least 2 turns`); continue; }
    let playerTurns = 0;
    ex.turns.forEach((t, i) => {
      if (!t || !t.speaker || !t.fijian || typeof t.fijian !== 'string') failures.push(`${where}: turn ${i + 1} needs a speaker and a Fijian line`);
      if (t && t.english != null && (typeof t.english !== 'string' || !t.english.trim())) failures.push(`${where}: turn ${i + 1} has an empty English line`);
      if (!t || t.choices === undefined) return;
      playerTurns++;
      if (!Array.isArray(t.choices) || t.choices.length < 3 || t.choices.length > 4) {
        failures.push(`${where}: turn ${i + 1} needs 3-4 choices`);
        return;
      }
      if (new Set(t.choices).size !== t.choices.length) failures.push(`${where}: turn ${i + 1} repeats a choice`);
      if (!Number.isInteger(t.answer) || t.answer < 0 || t.answer >= t.choices.length) {
        failures.push(`${where}: turn ${i + 1} answer index out of range`);
      } else if (t.choices[t.answer] !== t.fijian) {
        failures.push(`${where}: turn ${i + 1} answer is not the turn's own line`);
      }
    });
    if (playerTurns === 0) failures.push(`${where}: has no player turns (turns with choices)`);
    if (!Array.isArray(ex.sources) || !ex.sources.length) failures.push(`${where}: cites no sources`);
  }
}

// ─── Check 11: unit notes ──────────────────────────────────────────
// Every unit has a grammar note that names its chapter of Lessons in
// Fijian, and every culture note cites numbered sources that exist.
for (const unitId of Object.keys(LESSONS)) {
  const unit = LESSONS[unitId];
  checked++;
  if (!unit.note || !/(Lessons in Fijian, Ch\. \d|iTaukei Language Training Manual, (Lesson \d+|p\. [\d-]+|Appendix \d))/.test(unit.note)) {
    failures.push(`${unitId}: grammar note must cite a chapter of Lessons in Fijian or a lesson of the iTaukei Language Training Manual`);
  }
  (unit.culture || []).forEach((c, i) => {
    checked++;
    if (!c || !c.text || !c.text.trim()) failures.push(`${unitId}: culture note ${i + 1} is empty`);
    if (!Array.isArray(c.sources) || !c.sources.length) failures.push(`${unitId}: culture note ${i + 1} cites no sources`);
    else c.sources.forEach(k => { if (!SOURCES[k]) failures.push(`${unitId}: culture note ${i + 1} cites unknown source ${k}`); });
  });
}

// ─── Check 12: the master word list ────────────────────────────────
// Learners' review schedules are stored under lexicon.js word ids, so every
// word in data.js must be in it. Rebuilding keeps every id and records a
// respelled word's old spelling, so schedules carry over.
{
  checked++;
  const lex = require('./scripts/build-lexicon.js').check();
  if (!lex.ok) failures.push(lex.message);
}

// ─── Warnings: answers that contradict each other ─────────────────
// Printed only; never fails the run. See scripts/check-contradictions.js.
try {
  const cc = require('./scripts/check-contradictions.js');
  const warnings = cc.formatWarnings(cc.findContradictions(LESSONS));
  if (warnings.length) {
    console.warn('⚠️  ' + warnings.length + ' possible contradiction(s) between exercises (warnings only):');
    warnings.forEach(w => console.warn('  - ' + w));
  }
} catch (e) {
  console.warn('⚠️  contradiction check could not run: ' + e.message);
}

// ─── Check 13: choiceNotes on multiple_choice exercises ───────────
// A note explains why one wrong choice is wrong. The whole explanation the
// learner sees stays at most 2 short sentences, so each note is short too.
// Sentence counting matches index.html's sentenceCount.
function sentenceCount(text) {
  const t = String(text || '').replace(/\b(Ch|p|pp|e\.g|i\.e)\.\s/g, '$1 ').trim();
  if (!t) return 0;
  return (t.match(/[.!?]+['’"”)]*(?=\s|$)/g) || []).length || 1;
}
for (const unitId of Object.keys(LESSONS)) {
  const unit = LESSONS[unitId];
  if (!unit || !unit.exercises) continue;
  for (const ex of unit.exercises) {
    if (ex.choiceNotes === undefined) continue;
    checked++;
    if (ex.type !== 'multiple_choice' || !ex.choiceNotes || typeof ex.choiceNotes !== 'object') {
      failures.push(`${ex.id}: choiceNotes belongs only on multiple_choice exercises, as an object`);
      continue;
    }
    for (const [choice, note] of Object.entries(ex.choiceNotes)) {
      const idx = (ex.choices || []).indexOf(choice);
      if (idx === -1) failures.push(`${ex.id}: choiceNotes key "${choice}" is not one of its choices`);
      else if (idx === ex.answer) failures.push(`${ex.id}: choiceNotes key "${choice}" is the right answer`);
      if (typeof note !== 'string' || !note.trim()) { failures.push(`${ex.id}: choiceNotes "${choice}" is empty`); continue; }
      if (note.length > 160) failures.push(`${ex.id}: choiceNotes "${choice}" is ${note.length} characters (max 160)`);
      if (sentenceCount(note) > 2) failures.push(`${ex.id}: choiceNotes "${choice}" is more than 2 sentences`);
    }
  }
}

// ─── Check 15: questions stand on their own ───────────────────────
// Learners don't have the manual open: a question may not ask what it
// says, or point at its numbered dialogues, practices or lists.
for (const unitId of Object.keys(LESSONS)) {
  for (const ex of (LESSONS[unitId] && LESSONS[unitId].exercises) || []) {
    checked++;
    if (/\b(the manual|the (second )?dialogue\b|dialogue \d|practice \d|homework|printed (answer|table)|the (vocabulary|spelling|gestures) list|the questionnaire)/i.test(ex.prompt || '')) {
      failures.push(`${ex.id}: the question refers to something the learner can't see: "${ex.prompt}"`);
    }
  }
}

// ─── Report ────────────────────────────────────────────────────────
if (failures.length > 0) {
  console.error('❌ ' + failures.length + ' validation failure(s) found (' + checked + ' checks run):');
  failures.forEach(f => console.error('  - ' + f));
  process.exit(1);
} else {
  console.log('✅ All ' + checked + ' exercise checks passed — no sentence_builder, multiple_choice, matching, or source issues found.');
  process.exit(0);
}
