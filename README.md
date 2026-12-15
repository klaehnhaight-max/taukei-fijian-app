# iTaukei Language Learning App

A local, browser-based language-learning app modeled on Duolingo, for the iTaukei
(Na Vosa Vaka-Viti / Fijian) language — the indigenous language of Fiji.

## Try It Online (Recommended)

**The app is hosted on GitHub Pages and works in any modern browser — no installation
required.**

👉 **https://klaehnhaight-max.github.io/taukei-fijian-app/**

Open the link above, sign in (optional) with email/password or Google for cloud sync,
and start learning. You can also install it as a PWA (see below).

### Install as an App (PWA)

The app is a Progressive Web App. On mobile, tap the **Share** button and select
"Add to Home Screen." On desktop (Chrome/Edge), look for the **Install** button in
the address bar or the "App available" banner at the bottom of the screen. Once
installed, the app opens in a standalone window (no browser chrome) and works offline
for all exercises and progress tracking.

## Running Locally (for development)

```bash
cd /Users/calebklaehnhaight/.local/share/dev/fijian-app
python3 -m http.server PORT
```

Then open `http://localhost:PORT` in your browser.

> **Note:** Firebase cloud sync is optional. The app works fully offline with just
> localStorage. Sign-in is only needed if you want to sync progress across devices.

## Checks

Every pull request and push to `main` runs two checks on GitHub Actions
(`.github/workflows/checks.yml`):

- `node validate-data.js`: checks every exercise in `data.js`.
- `node scripts/run-browser-tests.js`: opens `test.html` in headless Chromium and
  fails if any test fails. To run it locally, install Playwright first
  (`npm install --no-save playwright && npx playwright install chromium`).

Changes land through pull requests. A pull request merges into `main` (and so
goes live on GitHub Pages) only after both checks pass.

## Structure

- `index.html` — Single self-contained HTML app (all HTML, CSS, JS in one file)
- `data.js` — All lesson content, skill tree, sources, pronunciation guide
- `manifest.json` — PWA installability metadata
- `sw.js` — Service worker for offline caching
- `icons/` — PWA icons (192x192, 512x512, Apple touch icon)
- `README.md` — This file
- `sources.md` — Full bibliography of verified sources used for vocabulary

## Units

1. Greetings & Basic Phrases
2. Numbers 1-20
3. Personal Pronouns & Basic Grammar
4. Family Terms
5. Body Parts
6. Colors
7. Food & Drink
8. Question Words & Simple Questions
9. Basic Verbs
10. Simple Sentence Construction
11. Animals
12. Nature & Weather
13. Descriptive Adjectives
14. Expanded Verbs
15. Everyday Objects
16. Possession
17. Time & Tense
18. Verb Endings
19. Joining Ideas
20. Directions
21. Comparing

## Exercise Types

- Multiple Choice
- Word Bank Sentence Building
- Translation Typing
- Matching Pairs
- Cloze (fill in the blank)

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
required. Optionally sign in with a Google or email/password Firebase account for
cloud sync across devices.

## Syncing Across Devices (Optional)

Sign in with Email/Password or Google to sync your progress across devices.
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
3. Enable Authentication (Email/Password + Google)
4. Create a Firestore database (production mode)
5. Paste the config values into the `firebaseConfig` object in `index.html`

### Firestore security rules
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

- **21 skill-tree units** (see Units above), unlocked one at a time: finishing a
  unit opens the next. Each attempt draws up to 10 questions from the unit's
  larger pool
- **5 exercise types**: Multiple Choice, Matching, Sentence Builder (tap or drag;
  tap a placed word to take it back), Typing (translation input), Cloze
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
  setup: publish `push/firestore.rules` (with the reminder bot's uid) in the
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
- **Dark mode**: Follows the device until you flip the Dark Mode switch in Settings (or the side drawer); the choice is saved on the device
- **Mobile-responsive**: Works on phones and tablets, with accessible touch targets
- **Native-feeling interface**: Four tabs (Learn, Review, Sounds, Settings);
  units open in a bottom sheet; lessons cover the full screen. Sheets, menus,
  alerts and page changes run on springs that can be interrupted at any time
  (closing something that is still opening reverses it at once), drags carry
  their momentum (a fast flick dismisses faster than a slow pull), and anything
  that floats dims and pushes back what is behind it. Swipe down to dismiss a
  sheet; swipe right anywhere to go back; swipe sideways between tabs. The floating tab bar
  shrinks while you scroll, and pressing and holding a tab grows it into a shortcuts menu. The menu
  button (or a right swipe on Learn) opens a side drawer that pushes the screen over. The phone's Back button steps back inside the
  app (closes a sheet, asks before leaving a lesson) instead of closing it. Honours reduced-motion settings.
- **Check Answer button**: Typing exercises have both Enter-to-submit and a
  visible Check button for touch devices
- **Accessibility**: Basic aria-labels and keyboard handlers for matching and
  sentence-builder exercises
- **PWA**: Installable on phones, tablets, and desktops. Works offline for all
  exercises and progress tracking (cloud sync requires network).

## Source Verification

### Grammar source
Every grammar and pronunciation rule in the app — lesson notes, explanations,
the Pronunciation Guide and the grammar units (16–21) — comes from a single
source: Schütz, Albert J. & Komaitai, Ratu Rusiate T., *Lessons in Fijian*
(Peace Corps, Honolulu, May 1968; ERIC ED131693), cited as [1]. Vocabulary from
that course that has no matching unit yet is kept in
`references/lessons-in-fijian-vocab-reserve.md`.

All vocabulary is verified from multiple independent sources. See `data.js` for
the full source list and `index.html` → Sources screen for attribution.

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

### Known Discrepancy — Colors:
PolyglotClub [4] lists color words (drau=white, iro=black, etc.) that conflict
with cross-verified sources [7, 12] and are contradicted by Glosbe [10] (which
confirms "drau" means leaf/needle, not white). This app uses the cross-verified
set: vulavula=white, loaloa=black, damudamu=red, drokadroka=green, etc.

### Known Discrepancy — "sharp":
101 Languages [7] lists "sharp (as a knife) = gata", but Glosbe [10] confirms
"gata = snake". This appears to be a row error on 101 Languages' page. This app
uses "gata" = snake (per Glosbe [10] and the Fijian Wikipedia article on animals),
and "sharp" is excluded from Unit 13 (Descriptive Adjectives) until independently
verified from a third source.

### Known Quirk — "siga" double duty:
The word "siga" means both "sun" and "day" in Fijian — this is confirmed by
Glosbe [10] and is common across Austronesian languages. This is noted explicitly
in Unit 12's exercises rather than treated as an error.

### Cross-verification for units 11-14:
All vocabulary in Units 11-14 is sourced from 101 Languages [7] and cross-checked
against Glosbe [10]. Specific checks:
- "kolī" = dog (confirmed [10])
- "gata" = snake (confirmed [10], contradicts [7]'s "sharp" listing)
- "siga" = sun/day (confirmed [10])
- "lako mai" = come (confirmed [10])
- "qalo-va" = to swim (confirmed [10])
- All other Unit 11-14 vocabulary matches [7] entries exactly.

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
