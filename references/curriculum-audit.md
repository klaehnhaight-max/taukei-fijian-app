# iTaukei curriculum review

**Preview results.** The 40-unit path is connected and all 1,971 authored exercises carry recognized source IDs. The preview separates same-language exercises from translations. Repeating the baseline simulation yielded zero incorrect reply or verb-form targets across 120 sampled rounds in the three affected units. Native-speaker review is still important for meaning and context.

[All 40 units, 34 repeated question pairs, and sample Review cards](curriculum-metrics.md) · [Course data](../data.js) · [Manual transcript](peace-corps-itaukei-manual-2026.md)

## Translation issues found in Beta 16.1 and corrected in this preview

| Priority | Evidence in the beta | Change and acceptance test |
|---|---|---|
| 1 · Food preferences and Where are you going? | `unit27-m-4`, `unit27-m-5`, `unit27-m-6` and `unit28-m-6` match a line to a reply. The reply occupies the English field. In Review, `w0683` asks what “O sa mamau?” means and accepts “Io, vinaka.” The authored `unit27-m-17` asks the same thing and accepts “Are you full (satisfied)?” Compare manual pages 24–25. | Distinguish response pairs from translations. Retain the original dialogue exercises and exclude their reply fields from generated meaning prompts, distractors, dictionary entries and word scheduling. Test the old word IDs `w0679` and `w0683` against existing progress. A valid translation or a skipped review is safe. A response presented as a definition is a failure. |
| 1 · At the clinic | The extractor treats the context following the quoted gloss in `unit37-m-23` and `unit37-m-24` as part of its meaning. The resulting Review cards `w0983` and `w0984` show fragments such as “hurts' in 'E ____ na ketequ”. | Keep the full sentence in the original exercise. Store a separate meaning for each target or skip extraction. Test both cards for leftover blanks and embedded prompt text. |
| 2 · Verbs in context | `unit40-m-47` through `unit40-m-49` and `unit40-m-62` through `unit40-m-63` pair verbs with related forms, as in manual Appendix 2. The word list stores “gunu-va” alongside “drink” for `w0175`. In our Review probe, this word still produced “drink”. | Label verb-form drills separately. Preserve the form exercises and exclude verb forms from English definitions. Check both lookup directions and keep permanent IDs. |

Across the nine matching drills, **35 pairs** use the English field for other purposes. A generated target used one of these responses in **32 of 40** simulated Food preferences rounds and **19 of 40** Where are you going? rounds. None of the 40 Verbs in context rounds showed that fault. These are reproducible examples, not estimates of how many testers were affected.

The [lexicon builder](../scripts/build-lexicon.js), [lesson sampler and Review](../index.html), and [dictionary](../dictionary.js) now use the same drill metadata. The original matching activities remain available. Existing progress keeps its word IDs. Unsupported entries have been retired, and the corrected question and clinic entries have English meanings from the course.

## Improve the first attempt and replay

1. **Show a form before requesting it from memory.** In 14 of 20 first attempts in Greetings, a typed Fijian answer had no earlier text match. “Drau bula” was one example. Everyday objects had 20 such attempts. For beginners, introduce the chosen target in a short recognition question or the notes before asking for it. Keep unrestricted recall for replay.
2. **Make “their” unambiguous.** Saying “my” asked for `nodra` in `unit16-13` before showing it in all 20 first attempts. The English cue “That’s their island” also omits group size. Use the existing explanation from `unit16-4` before this blank and specify many owners. The next unit explicitly teaches this form in `unit23-m-15`.
3. **Add variety where the banks are smallest.** Time and tense has 11 authored exercises and repeated 63% of replay questions. Saying “my” and Verb endings each repeated 51%. Add context-based variations with worked examples, starting with past vs future and two vs many owners. Keep the current round length. Across all units the first draw averaged about seven to nine questions per unit.
4. **Keep deliberate review, vary the task.** Six pairs of authored questions recur across Body parts and My body, your body. For example, `unit5-pool2` and `unit36-m-6` both ask for the meaning of “gusu”. In the later unit, test the possessive pattern using an example a speaker has checked.

## Language review queue

- **Correct a copied English typo.** Manual page 80 and `unit34-m-6`, `unit34-m-26`, `unit34-m-34`, `unit34-m-37` say “I beg you pardon”. Use “I beg your pardon” in learner-facing text and leave the transcript intact.
- **Check picture labels with a speaker.** Manual page 87 labels a water-tap picture “wai”. `unit35-m-2`, `unit35-m-16` and `unit35-m-42` use “water tap”, while `unit7-4` teaches “water”. Confirm how a speaker would ask for each before using the picture caption as a general definition.
- **Retain the family dialogue context.** In `unit29-m-6`, “tacimu” occurs in a conversation about a brother. Compare the younger same-sex sibling distinction in `unit29-m-3` and `unit29-m-4`. Check standalone cards with a speaker for age and speaker context.
- **Choose practical additions from tester requests.** The exercise text has no whole-word English matches for “taxi”, “ticket”, “toilet” or “pharmacy”, among others. Start by asking testers what they needed after Catching a bus or At the clinic. A missing string may have a synonym. A mention may be just a distractor. Verify proposed phrases against the relevant book pages and with a speaker before publication.

## How to reproduce

The [original audit](https://github.com/klaehnhaight-max/taukei-fijian-app/blob/ffcf02a13ee9528f33ebaaab9650b0e75aaa476f/references/curriculum-metrics.md) used the Beta 16.1 baseline at commit `5316363`. The local table reflects the repaired preview. To reproduce it, run from the repository root with Node.js 20 or newer. No installation or credentials are needed.

```sh
node validate-data.js
node scripts/build-lexicon.js --check
node scripts/audit-curriculum.cjs --check
```

After course or sampler changes, regenerate with `node scripts/audit-curriculum.cjs > references/curriculum-metrics.md` and review the differences before updating this queue.

The [audit script](../scripts/audit-curriculum.cjs) runs the app’s normal-mode sampler with a fixed seed, in-memory storage and rendering disabled. For each unit, 20 independent first draws are each followed by an immediate replay with that unit marked complete. The 1,600 draws test content selection. They cannot measure difficulty, actual completion times or learner retention.

The prior-text check looks for each answer or alternative in notes, earlier questions in that draw and all earlier units, including choices and explanations. It folds case, punctuation and vowel marks. A match may be incidental, while an unmatched form may be inferable from grammar. Repetition compares format, prompt, translation and answer, or the matching set or dialogue text. This check preserves vowel length. Source checks verify identifiers only. Confirm natural wording, spelling variants and context with a fluent speaker.
