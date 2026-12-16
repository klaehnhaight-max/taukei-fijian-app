# iTaukei Language Learning App

## Try the combined preview

This branch combines the four beta projects and the translation correction.
The GitHub Pages and installation links below still open the public beta.

1. [Download the preview ZIP](https://github.com/klaehnhaight-max/taukei-fijian-app/archive/refs/heads/preview/beta-next.zip) and extract it. From the extracted folder, run `python3 -m http.server 8080 --bind 127.0.0.1`, then open [the local app](http://127.0.0.1:8080/). Stay signed out to keep preview progress separate.
2. Open **Review → Conversation practice → At the market**. Ask for a price, then buy mangoes or leave. Replay to try the other ending.
3. Open **Words**. Look up **thank you** in English and **O sa mamau?** in Fijian. Open a result to see its sources.
4. Read the [curriculum findings](references/curriculum-audit.md) and [updated checks](references/curriculum-metrics.md).

Local app visits do not send beta usage. The owner dashboard still requires its approved account and, when signed in, reads the real inbox. Use `node scripts/test-usage-dashboard.cjs` for sample data checks without signing in.

A local, browser-based language-learning app modeled on Duolingo, for the iTaukei
(Na Vosa Vaka-Viti / Fijian) language — the indigenous language of Fiji.

## Try It Online (Recommended)

**The app is hosted on GitHub Pages and works in any modern browser — no installation
required.**

👉 **https://klaehnhaight-max.github.io/taukei-fijian-app/**

Open the link above, sign in (optional) with email and password for cloud sync,
and start learning. You can also install it as a PWA (see below).

### Install as an App (PWA)

Share the [permanent beta link](https://klaehnhaight-max.github.io/taukei-fijian-app/beta.html)
or [print the QR code](beta-qr.png). Both open the same page. Choose **Open
iTaukei** to start immediately, or use the installation steps for iPhone, iPad,
Android or computer. In the app, **Settings → Install iTaukei** shows the
same instructions when running in a browser. Open the installed app once
online to prepare for offline lessons. Export a backup in Settings before
changing browsers or installing if you've started learning.

The first visit offers a three-step, 30-second tour. Skip at any step and
replay it in Settings. No sign-in is required to learn or give feedback.

The app checks for releases on launch and periodically while active. A new
worker downloads the offline files together before activation. Once an update
is ready, the app can refresh after 12 idle seconds at the top of Learn, away
from lessons, dialogs, active forms and pending sync. Reopening also picks up
changes. Bump the worker version for each release and keep its asset list
current. A tab opened before Beta 15 needs to be reopened once.

## Running Locally (for development)

```bash
cd taukei-fijian-app
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

> **Note:** Lessons and saved progress work offline. Cloud sync, feedback delivery
> and the dashboard require a connection.

## Checks

Every pull request and push to `main` runs checks on GitHub Actions
(`.github/workflows/checks.yml`):

- `node validate-data.js`: checks the 40 checkpoint IDs, prerequisites, titles, note citations and exercise data.
- `node scripts/test-report.cjs` and `node scripts/update-csp.js --check` check reporting and inline scripts.
- `node scripts/test-usage.cjs` and `node scripts/test-usage-dashboard.cjs` check opt-in, timing, delivery and aggregation with synthetic data.
- `node scripts/test-beta-rules.cjs /path/to/firestore.jar` checks both beta collections in a local Firestore emulator with Java 21. The workflow pins the emulator and its checksum.
- After editing course material run `node scripts/build-lexicon.js` and verify with `node scripts/build-lexicon.js --check`. Keep existing IDs so review schedules survive.
- `node scripts/run-browser-tests.js`: opens `test.html` in headless Chromium and
  fails if any test fails. To run it locally, install Playwright first
  (`npm install --no-save playwright && npx playwright install chromium`).

Changes land through pull requests. A pull request merges into `main` (and so
goes live on GitHub Pages) only after all checks pass.

## Structure

- `index.html` — Learning app with local scripts for installation, onboarding, feedback and updates
- `data.js` — All lesson content, skill tree, sources, pronunciation guide
- `manifest.json` — PWA installability metadata
- `sw.js` — Service worker for offline caching
- `icons/` — PWA icons (192x192, 512x512, Apple touch icon)
- `README.md` — This file
- `lexicon.js` — Generated vocabulary index with persistent word IDs

## Offline dictionary

In **Words**, choose **Both**, **Fijian** or **English** and optionally select
a topic. English mode lists English first. Search accepts plain vowels in place
of macrons, handles punctuation and recognizes older spellings linked to the
current entry. Tap a result for its meanings by unit, source references and
any matching examples. **Show more** continues beyond the first 80 entries.

The dictionary uses the course vocabulary. It excludes retired IDs, Fijian
reply pairs and verb-form drills from English definitions. Examples require a
whole Fijian term and a matching English meaning in a sourced bilingual pair.
This automatic link can miss idioms or alternate wording. The dictionary
keeps queries in page memory and never adds entries to a review schedule.

Run `node scripts/test-dictionary.cjs` to check lookup, data filtering,
unit links and example coverage against the current lessons.

## Units

The scrolling path and topic browser follow the same sequence. Each part is a
short lesson. Internal IDs stay fixed, so someone who passed an earlier version
keeps their scores and resumes at the first unfinished part. Placement skips
completed parts. The learning path button scrolls to the recommended card.

| Topic | Lesson order |
| --- | --- |
| Meeting people | 1. Greetings → 2. Polite greetings → 3. Introductions |
| Counting | 4. Numbers 1–20 → 5. Counting and quantities |
| Who and whose | 6. Personal pronouns → 7. Saying “my” → 8. Pronouns and ownership |
| Family | 9. Family words → 10. My family |
| Body and health | 11. Body parts → 12. My body, your body → 13. At the clinic |
| Describing things | 14. Colors → 15. Describing things → 16. Making comparisons |
| Food and preferences | 17. Food and drink → 18. Food preferences |
| Asking questions | 19. Question words |
| Building sentences | 20. Everyday verbs → 21. First sentences |
| Animals | 22. Animals |
| Nature and weather | 23. Nature and weather → 24. Weather conversations |
| Verb forms | 25. Action verbs → 26. Verb endings → 27. Verbs in context |
| Objects and borrowing | 28. Everyday objects → 29. What is this? → 30. Borrowing and lending |
| Time and dates | 31. Time and tense → 32. Time and dates |
| Connecting ideas | 33. Joining ideas → 34. Grammar review |
| Getting around | 35. Places and directions → 36. Where are you going? → 37. Catching a bus |
| Recreation and gestures | 38. Free time and gestures |
| Stories and feelings | 39. Health and feelings |
| Shopping | 40. Shopping |

## Beta testing

- **Beta feedback** on Learn, Review, Results or Settings sends a private
  comment, bug report or idea. Only the message, topic, optional screen name,
  app version, rating and server timestamp go into the inbox. No exercise
  answers, learner profile or local insights are attached. Do not include
  personal information. Keep the form open until delivery is confirmed.
- After seven local calendar days from first use of this beta, Learn offers a
  survey once per browser profile. It asks for a usefulness rating and an
  optional comment. Skip it or open **Settings → First-week survey** at any
  time. Clearing site data resets the invitation. No email or push is sent.

- First attempts start with recognition when available. The sampler prioritizes
  typed recall or fill-in questions, with sentence building for grammar topics.
  Each lesson budgets about five minutes, including notes and feedback. These
  are estimates based on question format. There is no countdown.
- In **Review**, **Recommended for you** appears after a missed vocabulary word.
  Focused practice selects up to six unmastered words, prioritizing due dates,
  early learning stages and repeated misses. Early practice leaves the review
  date unchanged. The regular review XP cap applies.
- Use **Report a question** to preview a correction. Choose a recipient in the
  device share sheet or copy the report. No report is sent automatically.
- In **Settings → Progress → Learning insights**, a tester can pause local counts,
  clear them independently of their scores or copy a summary. No account is
  required. Insights are local to that browser, excluded from cloud sync and
  progress backups, and never sent to a central dashboard.
- **Share usage** on Learn is optional and off by default. Declining keeps every lesson, the tour, feedback and the survey available. Change the choice under **Settings → Beta → Share beta usage**. A browser privacy signal or pausing local counting turns sharing off. Resuming local counting does not opt you back in.
- Only after opt-in, the app sends random browser and visit IDs, Fiji activity and first-use dates since consent, standalone or browser mode, active seconds and counts of lesson starts and finishes. Firestore adds the submission time. The app sends no account details, answers, screen contents, lesson identifiers or prior activity with these counts. Only the published app sends usage. Up to 32 pending updates are retried for up to a week. Turning sharing off clears pending updates and the local IDs. It does not erase counts already received.

### Owner dashboard

Open the [beta dashboard](https://klaehnhaight-max.github.io/taukei-fijian-app/dashboard.html)
with the approved iTaukei email and password. If prompted, send a verification
link to your email, confirm it, then sign out and sign back in.
Use Refresh to fetch the newest entries. **App activity** covers Today, 7 days, 30 days or All time in Fiji. The chart and daily table show a week for Today and the latest 30 days for All time. Use **Go to feedback** to jump to the inbox.

Each opted-in browser profile counts once in the selected period. One person can use multiple devices, clear site data or opt in again after withdrawing. People may also share a device. Treat these counts as estimates of participation. They cannot measure sign-ups, installations or visits before opt-in.

**Lesson activity** shows how many active browsers started a lesson, finished one or finished on at least two distinct Fiji dates in the selected period. A replay can count. Starts and finishes may refer to different lessons. Without lesson IDs or answers, these totals cannot measure abandonment, mastery or which lessons are difficult.

**Browser retention** measures activity on Day 1, 3 and 7 after a browser first shared activity (Day 0). Each row counts browsers with a recorded Day 0 in the displayed window whose target Fiji date has fully ended, including those that never came back. The numerator counts those active on that exact date, even in a visit spanning midnight. For example, a first share on 17 December becomes eligible for Day 7 on 25 December, based on activity on 24 December. Missing or inconsistent first-day reports are excluded and flagged.

Today uses the same seven-day window as the chart for retention. Choose **View 30 days** or **All time** to include Day 7. These summaries reuse the selected activity query. No additional tracking is enabled. A partial query hides both panels to avoid misleading percentages.

A new visit follows 30 minutes of inactivity. Opting in starts counting in the current tab. Other open tabs wait for focus or interaction. The active clock pauses when the page loses focus, is hidden or has gone one minute without interaction. Returning means activity on a later Fiji date than the first recorded day. A browser can be new and return during the same week. Regular lesson starts include retries. Finishes count reaching results with at least one answer, regardless of score. Both exclude placement and review. Starts and finishes may fall on different days.

The dashboard reads up to 5,000 increments plus one to detect a partial result. It flags partial or unavailable data. Offline delivery may lag. Guest submissions are unauthenticated and self-reported. Monitor Firebase usage during testing.

Load older responses in batches of 100. Counts and the mean survey rating
cover the loaded entries. Filter by topic or search the text. The dashboard
uses a separate in-memory sign-in and requires an internet connection.

For deployment, compare the existing Firestore rules for the default database
with the repository before publishing. Merge [the feedback rules](beta-feedback.rules) and [the usage rules](beta-usage.rules)
inside the documents block and retain the current progress and reminder rules.
Ensure no broader match grants access to the inbox or admin records. Feedback
and opt-in usage submissions use separate create-only writes without a learner account. Only verified
accounts with an active administrator record can read either collection. Monitor
write volume during the pilot. This form has no server-side rate limiter.

For the owner, sign in to the dashboard once to obtain the Firebase user ID.
In the Firebase console, create `betaAdmins/{uid}` for that verified account
with the boolean field `active` set to true. Revoke by setting it to false.
Keep administrator data out of the repository. Before inviting testers,
confirm delivery and visibility with a sample note and a survey response.

### Reading the on-device learning insights

| Metric | Numerator | Denominator |
| --- | --- | --- |
| Chose Continue | Accepted Up next offers | Up next offers shown |
| Finished the next lesson | Continued rounds finished with at least one answer | Accepted offers |
| Practised the next day | Practice days with practice on the following local day | Practice days for which the following day has ended |

A practice day needs an answer in a lesson or review. Placement and skipped
questions do not qualify. Today and yesterday are excluded from the return
calculation. For a pilot, collect one voluntary summary per browser at the end.
Sum counts before dividing. These are activity rates, not a measure of recall.

## Exercise Types

- Multiple Choice
- Word Bank Sentence Building
- Translation Typing
- Matching Pairs
- Cloze (fill in the blank)
- Dialogue in context

Each practice attempt draws fresh content from the unit: vocab questions ask
about different words, matching questions use a new set of word pairs, and
sentence-building and fill-in questions use other sentences from the same
unit. Generated questions keep the numbered sources of the question their
words or sentence came from, and multi-part question sets stay as written.

## Progress Tracking

- XP per lesson, scaled by accuracy (full XP at 100%, 90% of it at 80%+)
- Daily streak counter
- Best score per lesson on the skill tree
- Spaced-repetition review of every word learned

All progress is saved in browser localStorage — no accounts or external services
required. Optionally sign in with an email/password Firebase account for
cloud sync across devices.

## Syncing Across Devices (Optional)

Sign in with email and password to sync your progress across devices. Google sign-in requires separately enabling that provider.
This is entirely optional — the app works fully offline without any account.

### How it works
- **Sign-in is opt-in**: Open Settings, then "Sign In / Enable Sync" to open
  the sign-in screen. Choose "Continue without an account" to skip forever.
- **Merge, not overwrite**: Every cloud write reads the cloud copy and merges it
  with this device's progress in a Firestore transaction: completed lessons from
  both are kept, the best score per lesson wins, XP never goes down, and for each
  review item and each word's schedule the most recently updated record wins. Using two devices doesn't
  wipe out either one's work. Importing a backup is the exception: it replaces
  the cloud copy.
- **Always writes to localStorage first**: Even when signed in, your progress
  is saved to localStorage immediately so the app works offline. Firestore sync
  happens in the background.
- **Offline fallback**: If you're signed in but offline, localStorage is used
  as the source of truth. A write that failed is retried when the connection
  comes back, and a waiting write is sent when the app is closed or hidden.

### Firebase setup (for self-hosters)
If you want to enable cloud sync, create a free Firebase project:
1. Go to [console.firebase.google.com](https://console.firebase.google.com/)
2. Create a project and add a web app
3. Enable Email/Password Authentication for the dashboard. Google is optional for learner sync.
4. Create a Firestore database (production mode)
5. Paste the config values into the `firebaseConfig` object in `firebase-config.js`

### Firestore security rules

The following example covers progress only. Preserve installed reminder and beta rules.

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### Firebase free-tier limits
The Firebase Spark (free) plan is sufficient for personal and family use:
- 1 GB Firestore storage (a learner who has answered every question once uses
  about 250 KB; one document is capped at 1 MB)
- 50,000 reads/day, 20,000 writes/day, 20,000 deletes/day
- 10 GB network egress/month

For a single user syncing across 2-3 devices, usage will be negligible. A paid
plan ($0.06/GB) would only be needed for heavy multi-user usage exceeding these
limits.

## Features

- **40 checkpoints across 19 topics** (see Units above), unlocked one at a time: finishing a
  unit opens the next. Each attempt draws up to 10 questions from the unit's
  larger pool
- **6 exercise types**: Multiple Choice, Matching, Sentence Builder (tap or drag;
  tap a placed word to take it back), Typing (translation input), Cloze and Dialogue
- **Placement test**: on the Learn tab (and on a locked unit's sheet), learners
  who know some Fijian can skip ahead. Starting at the first unit not done, it asks
  4 questions per unit (multiple choice, typing, fill-in); 3 right marks the unit
  done and moves on, and the first unit not passed is where to start. No XP; the
  answers feed review like any others. It can be ended any time, keeping the
  units passed so far
- **Progress page** (Settings → Progress, or the streak/XP button): words learned
  and mastered, units done, streak, and a chart of XP for each of the last 7
  days against your daily goal. XP per day is kept in progress (`xpByDay`) and
  merges across devices
- **Daily reminder** (Settings): pick a time. Add to Calendar downloads a daily
  repeating event with an alert, which works everywhere. Where the browser allows
  notifications, the app also notifies at that time while it is open, and
  installed Chrome/Edge apps check in the background (Periodic Background Sync).
  No notification is shown if you have already practised that day.
  **Push reminders** arrive even when the app is closed (iPhone: add the app to
  the Home Screen first, iOS 16.4+). Turning the reminder on saves the device's
  push subscription, time and time zone to Firestore `pushSubscriptions/`. A
  GitHub Actions job (`.github/workflows/reminders.yml`) runs every 15 minutes,
  and `scripts/send-reminders.js` sends the push to anyone whose time has come
  and who hasn't practised today. It needs no paid Firebase plan. One-time
  setup requires merging `push/firestore.rules` (with the reminder bot's uid) in the
  Firebase console, and add the repo secret `PUSH_SECRET` as JSON
  `{"email","password","vapidPrivateKey"}`. Until the secret exists the job
  does nothing. GitHub may run scheduled jobs a few minutes late
- **Unit notes**: the first time you open a unit, a short page shows its grammar
  note (from Lessons in Fijian [1]) and, where a cited source supports one,
  culture notes. Every note shows its numbered source. The unit's sheet on the
  Learn tab reopens them any time (Grammar & Culture Notes). Culture notes live
  in `data.js` as `culture: [{ text, sources, ref }]`, and `validate-data.js`
  checks every one cites a known source
- **Immediate feedback**: Right/wrong per question with correct answer shown on miss
- **Progress tracking**: XP, daily streak (with streak freeze forgiveness), best
  score per lesson (all in localStorage)
- **Real spaced repetition**: every word you meet gets one schedule, whichever
  question showed it (multiple choice, typing, a matching pair). It comes back
  after 1 day, then 3, 7, 14, 30 and 90 days (spread by up to 10% so words don't
  all land on one day); a miss starts it again, and a right answer at the 90-day
  step masters it. Review asks harder as a word settles: recognise it, then
  recall it, then type it. Grammar and sentence questions keep a schedule per
  question on the same intervals. The Review tab shows what is coming up
- **Review → Conversation practice** opens four short, offline scenes. Greet
  a neighbour, ask for help with a word, catch a bus or shop for mangoes.
  Try different replies to change the outcome. Toggle English to hide the
  transcript translations. A miss gives a hint and another try. Replay or
  close at any time. These scenes award no XP, add no lesson events, and
  leave saved progress and review dates untouched.
  The branches reuse course dialogue from the iTaukei Language Training
  Manual [14], pages 12, 15, 20, 39–40 and 108. Native-speaker review of
  the new combinations is still recommended. Run `node scripts/test-conversations.cjs`
  to check the nine routes against the course data.
- **Review queue**: Items due for review are surfaced based on elapsed time,
  not a fixed replay count. Correctly answered items get longer intervals;
  wrong or skipped answers reset to the shortest interval. One session shows up
  to 20 items, most overdue first. Progress stores only each question's id and
  schedule; review always shows the current wording from data.js, and a
  question removed from data.js drops out of review
- **Daily goal**: Set and track a daily XP goal (default 50 XP) with a progress bar
  on the home screen
- **Streak freezes**: Each covers one missed day and is used automatically. You
  start with 2, earn one per lesson finished with 80%+, and can hold at most 2
- **Pronunciation guide**: Inline phonetic respelling on typing and sentence-builder
  exercises (e.g., "moce" → "mo-they"), plus a dedicated Pronunciation Guide screen
- **Source attributions**: Every vocabulary exercise lists its source(s)
- **Dark mode**: Follows the device until you flip the Dark Mode switch in Settings; the choice is saved on the device
- **Mobile-responsive**: Works on phones and tablets, with accessible touch targets
- **Native-feeling interface**: Five tabs (Learn, Review, Words, Sounds, Settings);
  units open in a bottom sheet; lessons cover the full screen. Sheets, menus,
  alerts and page changes run on springs that can be interrupted at any time
  (closing something that is still opening reverses it at once), drags carry
  their momentum (a fast flick dismisses faster than a slow pull), and anything
  that floats dims and pushes back what is behind it. Swipe down to dismiss a
  sheet; swipe right anywhere to go back; swipe sideways between tabs. The floating tab bar
  shrinks while you scroll, The phone's Back button steps back inside the
  app (closes a sheet, asks before leaving a lesson) instead of closing it. Honours reduced-motion settings.
- **Check Answer button**: Typing exercises have both Enter-to-submit and a
  visible Check button for touch devices
- **Accessibility**: Basic aria-labels and keyboard handlers for matching and
  sentence-builder exercises
- **PWA**: Installable on phones, tablets, and desktops. Works offline for all
  exercises and progress tracking (cloud sync requires network).

## Source Verification

The [curriculum review](references/curriculum-audit.md) covers every unit, generated Review cards and replay variety. Run `node scripts/audit-curriculum.cjs --check` to compare the local course with the [recorded measurements](references/curriculum-metrics.md).

### Grammar and vocabulary

Lesson notes cite *Lessons in Fijian* [1], the *iTaukei Language Training
Manual* [14], or both. The numbers in the table above are display positions,
not the original IDs used in `data.js`. The in-app Sources page lists the
references. Automated checks catch structural errors and some conflicting
answers. Native speakers should still check natural phrasing and context.

### Sources:
1. Peace Corps Fiji Language Course (Schutz & Komaitai, 1968)
2. Fijian Reference Grammar, Albert J. Schütz (2015, 2nd ed.)
3. Vosavakaviti.com online dictionary
4. PolyglotClub Wiki — Fijian vocabulary
5. Wikibooks Fijian (grammar, pronouns, phrases)
6. Pacific Learners (pacificlearners.co.nz)
7. 101 Languages — Fijian word list
8. TranslateWatu.com — Fijian phrases with pronunciation
9. Fiji Guide (fijiguide.com) — Schütz-verified phrases
10. Glosbe — Fijian-English dictionary
11. Wiktionary
12. Twinkl Fijian Colour Display Posters
13. Gatty, Ronald. *Fijian-English Dictionary: with notes on Fijian culture and
    natural history*. Suva, Fiji: R. Gatty, 2009.
14. U.S. Peace Corps / Fiji, *iTaukei Language Training Manual*, Group 101 (March 2026).

### Known Discrepancy — Colors:
PolyglotClub [4] lists color words (drau=white, iro=black, etc.) that conflict
with cross-verified sources [7, 12] and are contradicted by Glosbe [10] (which
confirms "drau" means leaf/needle, not white). This app uses the cross-verified
set: vulavula=white, loaloa=black, damudamu=red, drokadroka=green, etc.

### Known Discrepancy — "sharp":
101 Languages [7] lists "sharp (as a knife) = gata", but Glosbe [10] confirms
"gata = snake". This appears to be a row error on 101 Languages' page. This app
uses "gata" = snake (per Glosbe [10] and the Fijian Wikipedia article on animals),
and "sharp" is excluded from Describing things until independently
verified from a third source.

### Known Quirk — "siga" double duty:
The word "siga" means both "sun" and "day" in Fijian — this is confirmed by
Glosbe [10] and is common across Austronesian languages. This is noted explicitly
in the Nature and weather exercises rather than treated as an error.

### Cross-verification for original IDs unit11–unit14:
Examples compared with 101 Languages [7] and Glosbe [10] include
- "kolī" = dog (confirmed [10])
- "gata" = snake (confirmed [10], contradicts [7]'s "sharp" listing)
- "siga" = sun/day (confirmed [10])
- "lako mai" = come (confirmed [10])
- "qalo-va" = to swim (confirmed [10])

## Pronunciation Notes

From *Lessons in Fijian* (Peace Corps, 1968), "Spelling and Pronunciation":

- Vowels: a (ah), e (eh), i (ee), o (oh), u (oo) — pure vowels with no English glide
- Long vowels are marked with a macron (ā ē ī ō ū) and can change meaning: kila 'wild' / kilā 'know'
- C = th as in "then" (voiced), NOT "see"
- G = ng as in "sing" (also at the start of a word: gone, gunu)
- Q = ng as in "finger" (ngg)
- B = mb as in "member"; D = nd as in "candy"; DR = n + trilled r
- R is trilled or tapped; V is made with both lips
- Stress falls on a long vowel, otherwise on the second-to-last vowel;
  four-syllable words are also stressed on the first syllable

## Files

- `index.html` — Complete self-contained web app (HTML + CSS + JS)
- `data.js` — All lesson content, skill tree, sources, pronunciation guide
- `manifest.json` — PWA installability metadata
- `sw.js` — Service worker for offline caching
- `icons/` — PWA icons (192x192, 512x512, Apple touch icon)
- `test.html` — Regression test suite (open over HTTP, not file://)
- `validate-data.js` — Static exercise validator (run `node validate-data.js`)
- `README.md` — This file

## License

Educational use. All content sourced from publicly available language documentation.
