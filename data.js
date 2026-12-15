// ============================================================
// iTaukei (Na Vosa Vaka-Viti) Language Learning App
// Data Module — All lesson content with source citations
// ============================================================

// Sources reference:
//  [1] Schütz & Komaitai, Lessons in Fijian (Peace Corps, 1968) / ERIC ED131693
//      — ALL grammar and pronunciation rules in this app come from [1] only.
//  [2] Fijian Reference Grammar, Albert J. Schütz (2015, 2nd ed.)
//  [3] Vosavakaviti.com online dictionary
//  [4] PolyglotClub Wiki — Fijian vocabulary
//  [5] Wikibooks Fijian (grammar, pronouns, phrases)
//  [6] Pacific Learners (pacificlearners.co.nz)
//  [7] 101 Languages — Fijian word list
//  [8] TranslateWatu.com — Fijian phrases with pronunciation
//  [9] Fiji Guide (fijiguide.com) — Schütz-verified phrases
//  [10] Glosbe — Fijian-English dictionary
//  [11] Wiktionary
//  [12] Twinkl Fijian Colour Display Posters
//  [13] Gatty, Fijian-English Dictionary (2009)
//  [14] U.S. Peace Corps / Fiji, iTaukei Language Training Manual, Group 101
//       (revised March 2026) — the #1 source. Where it differs from any other
//       source, the manual wins. Units 22 onward are built from it.

// ============================================================
// COLOR DISCREPANCY NOTE
// PolyglotClub [4] lists different color words (drau=white, iro=black,
// lolo=red, wailevu=green) that conflict with [7], [8], Quizlet, and
// a YouTube song. Glosbe [10] confirms "drau" means "leaf/needle" not
// "white". We use the cross-verified set from [7,8,Quizlet,YT] and
// flag [4]'s color list as potentially erroneous.
// ============================================================

const LESSONS = {
  "unit1": {
    title: "Greetings & Basic Phrases",
    description: "Learn essential Fijian greetings for everyday use",
    xp: 100,
    sessionSize: 9, // number of exercises drawn from the pool per practice attempt (matches original lesson length)
    skills: [1, 3, 4],
    note: "Greetings come in pairs: Sa bula → Ni sa bula, Sa yadra → Ni sa yadra, Sa moce → Ni sa moce. Ni is the polite or plural 'you'. Add saka ('sir, madam') for respect, and mada or beka to soften a request (Lessons in Fijian, Ch. 1). The training manual's version of these words is in the unit “Greetings and Saying Goodbye”; where they differ, use that one.",
    // Culture notes: each line cites its numbered source (see SOURCES).
    culture: [
      { text: "Bula literally means 'health' or 'life'.", sources: ["[9]"] },
      { text: "Ni sa bula is respectful: ni speaks to several people, or politely to one. Sa bula is for close friends, much like tu and du in French and German.", sources: ["[9]"] },
      { text: "Fijian does have everyday ways to ask 'How are you?': formally O'ni bulabula vinaka tiko? ('Are you well?'), informally Vakacava tiko? (2026 Peace Corps manual, p. 12-13). Friends who meet on the street also ask O sā lako i vei? 'Where are you going?', as much a greeting as a question. No rudeness is meant, though it can sound abrupt in English.", sources: ["[14]", "[9]"] },
      { text: "Say tulou (or tilou) whenever you pass something, stand, or reach over another person's head.", sources: ["[1]"], ref: "Ch. 1" }
    ],
    exercises: [
      {
        type: "matching",
        id: "unit1-1",
        prompt: "Match the Fijian greeting to its English meaning",
        pairs: [
          { fijian: "Bula", english: "Hello / Life" },
          { fijian: "Ni sa bula", english: "Good day (formal)" },
          { fijian: "Ni sa yadra", english: "Good morning" },
          { fijian: "Ni sa bogi", english: "Good evening / Good night" },
          { fijian: "Moce", english: "Goodbye" },
          { fijian: "Sota tale", english: "See you later" }
        ],
        sources: ["[1]", "[8]", "[9]"],
        explanation: 'Bula means hello but literally means life — the same word is used for both greeting and responding.',
      },
      {
        type: "multiple_choice",
        id: "unit1-2",
        prompt: "Which word means 'thank you'?",
        choices: ["Io", "Sega", "Vinaka", "Kerekere"],
        answer: 2,
        explanation: "Vinaka literally means 'good' but is the standard way to say 'thank you'. [1][8][9]",
        sources: ["[1]", "[8]", "[9]"]
      },
      {
        type: "multiple_choice",
        id: "unit1-3",
        prompt: "Which word means 'no'?",
        choices: ["Io", "Sega", "Kerekere", "Moce"],
        answer: 1,
        explanation: "Sega means 'no'. The 'g' is pronounced as in 'sing'. [8][9]",
        sources: ["[8]", "[9]"]
      },
      {
        type: "sentence_builder",
        id: "unit1-4",
        prompt: "Build the reply to 'Sa yadra' (Good morning)",
        words: ["ni", "sa", "yadra", "bogi", "moce", "dalo"],
        answer: "Ni sa yadra",
        explanation: "Greetings come in pairs: one person says 'Sa yadra', the other replies 'Ni sa yadra'. The same pattern gives Sa bula → Ni sa bula and Sa moce → Ni sa moce. Ni is the polite / plural 'you' (Lessons in Fijian, Ch. 1).",
        sources: ["[1]", "[8]", "[9]"],
      },
      {
        type: "typing",
        id: "unit1-5",
        prompt: "Type the Fijian word for 'Goodbye'",
        answer: "moce",
        note: "Remember: C is pronounced 'th', so 'moce' = 'mo-they'",
        sources: ["[1]", "[8]", "[9]"],
        explanation: 'Moce is the standard Fijian word for goodbye, used when departing or ending a conversation.',
      },
      {
        type: "multiple_choice",
        id: "unit1-6",
        prompt: "How do you say 'Nice to meet you'?",
        choices: ["Au sega ni kila", "Au marau sara", "O cei ko iko?", "Sota tale"],
        answer: 1,
        explanation: "'Au marau sara' means 'Nice to meet you' — literally 'I am very glad'. Au is the subject marker for 'I', marau means 'pleasure, happiness', and sara after a word means 'very' [8][1].",
        sources: ["[8]", "[1]"],
      },
      {
        type: "cloze",
        id: "unit1-6b",
        prompt: "Ni sa ___",
        translation: "Good morning",
        answer: "yadra",
        explanation: "'Yadra' means morning — as in 'Ni sa yadra' (good morning), a standard greeting taught alongside 'Ni sa bula' (good day). [1][8][9]",
        sources: ["[1]", "[8]", "[9]"]
      },
      {
        type: "multiple_choice",
        id: "unit1-7",
        prompt: "What does 'Vinaka' mean?",
        choices: ["hello", "thank you", "goodbye", "see you later"],
        answer: 1,
        explanation: "'Vinaka' is the standard Fijian word for 'thank you' — first tested in unit1-2's multiple choice exercise. [1][8]",
        sources: ["[1]", "[8]"]
      },
      {
        type: "multiple_choice",
        id: "unit1-8",
        prompt: "What does 'Moce' mean?",
        choices: ["hello", "good morning", "goodbye", "see you later"],
        answer: 2,
        explanation: "'Moce' means goodbye — one of the six basic greetings taught in unit1-1's matching exercise, paired with 'bula' (hello) and 'sota tale' (see you later). [1][8]",
        sources: ["[1]", "[8]"]
      },
    
      {
        type: "multiple_choice",
        id: "unit1-pool1",
        prompt: "What does 'Bula' mean?",
        choices: ["Good morning", "See you later", "Good evening / Good night", "Hello / Life"],
        answer: 3,
        explanation: "'Bula' means Hello / Life — from the vocabulary taught in unit1-1's matching exercise.",
        sources: ["[1]", "[8]", "[9]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-pool2",
        prompt: "What does 'Ni sa bula' mean?",
        choices: ["Good day (formal)", "Good evening / Good night", "Goodbye", "See you later"],
        answer: 0,
        explanation: "'Ni sa bula' means Good day (formal) — from the vocabulary taught in unit1-1's matching exercise.",
        sources: ["[1]", "[8]", "[9]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-pool3",
        prompt: "What does 'Ni sa yadra' mean?",
        choices: ["Good evening / Good night", "Good morning", "See you later", "Good day (formal)"],
        answer: 1,
        explanation: "'Ni sa yadra' means Good morning — from the vocabulary taught in unit1-1's matching exercise.",
        sources: ["[1]", "[8]", "[9]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-pool4",
        prompt: "What does 'Ni sa bogi' mean?",
        choices: ["Good morning", "Hello / Life", "Good evening / Good night", "See you later"],
        answer: 2,
        explanation: "'Ni sa bogi' means Good evening / Good night — from the vocabulary taught in unit1-1's matching exercise.",
        sources: ["[1]", "[8]", "[9]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-pool5",
        prompt: "What does 'Sota tale' mean?",
        choices: ["Goodbye", "See you later", "Good morning", "Good evening / Good night"],
        answer: 1,
        explanation: "'Sota tale' means See you later — from the vocabulary taught in unit1-1's matching exercise.",
        sources: ["[1]", "[8]", "[9]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-g1",
        prompt: "Someone greets you with 'Sa bula'. What is the usual reply?",
        choices: ["Ni sa bula", "Sa moce", "Io, sega", "Vinaka mada"],
        answer: 0,
        explanation: "The reply repeats the greeting with ni (polite 'you'): Sa bula → Ni sa bula; Sa yadra → Ni sa yadra; Sa moce → Ni sa moce (Lessons in Fijian, Ch. 1).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-g2",
        prompt: "Which greeting is for exactly TWO people?",
        choices: ["Drau bula", "Dou bula", "Ni sa bula", "Sa bula, saka"],
        answer: 0,
        explanation: "Drau bula greets two people, Dou bula greets three or a few, and Ni sa bula greets a crowd. The greeting changes with the number of people, like the pronouns (Lessons in Fijian, Ch. 1).",
        choiceNotes: { "Dou bula": "Dou bula greets three or a few people, not two.", "Ni sa bula": "Ni sa bula greets a crowd, or one person politely." },
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-g3",
        prompt: "What does 'saka' add in 'Sa yadra, saka'?",
        choices: ["respect: 'sir' or 'madam'", "a question: 'right?'", "the past: 'was'", "'very much'"],
        answer: 0,
        explanation: "Saka means 'sir, madam' and makes a greeting respectful: Sa yadra, saka 'Good morning, sir'; Sa moce, saka 'Goodbye, sir' (Lessons in Fijian, Ch. 1).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-g4",
        prompt: "When do you say 'Tulou'?",
        choices: ["When you reach or pass over someone's head", "To get someone's attention", "To say goodbye", "To apologise for being rude"],
        answer: 0,
        explanation: "Tulou is said when you pass something, stand, or reach over another person's head — especially a person of high rank — or when walking through a crowded space. It is NOT used to get attention, take leave, or apologise (Lessons in Fijian, Ch. 1).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-g5",
        prompt: "What does 'mada' do in 'Tale mada' (Again, please)?",
        choices: ["It makes the request less abrupt", "It makes it past tense", "It means \"not\"", "It means \"two people\""],
        answer: 0,
        explanation: "Mada softens a command or request, like English 'would you mind…?'. Beka does something similar: E vei beka na mākete? 'Where's the market, please?' (Lessons in Fijian, Ch. 1).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-g6",
        prompt: "You're invited: 'Ni mai kana mada' (Come and eat). Which reply usually means 'Yes, thanks'?",
        choices: ["Io, kerekere", "Sa vinaka", "Ni sa moce", "Tulou"],
        answer: 0,
        explanation: "A bare 'vinaka' in answer to an offer of food or drink is usually taken to mean 'No, thanks'. To accept, say 'Io' followed by 'kerekere' (2026 Peace Corps manual, p. 26).",
        sources: ["[14]", "[1]"],
      },
      {
        type: "matching",
        id: "unit1-pc1-a",
        prompt: "Match the new Fijian greetings and expressions to their English meaning (Part 1 of 3) — from Lessons in Fijian",
        pairs: [
          { fijian: "Yalo vinaka", english: "Please" },
          { fijian: "Vinaka vaka-levu", english: "Thank you very much" },
          { fijian: "Tale mada", english: "Again, please" },
          { fijian: "Vaka-mālua", english: "Slowly, please" },
          { fijian: "Io", english: "Yes" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): Yalo vinaka (Please), Vinaka vaka-levu (Thank you very much), Tale mada (Again, please), Vaka-mālua (Slowly, please), Io (Yes).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit1-pc1-b",
        prompt: "Match the new Fijian greetings and expressions to their English meaning (Part 2 of 3) — from Lessons in Fijian",
        pairs: [
          { fijian: "saka", english: "sir / madam" },
          { fijian: "Vosoti au", english: "Pardon me" },
          { fijian: "Tulou", english: "Excuse me (passing over someone)" },
          { fijian: "E sega ni macala", english: "I don't understand" },
          { fijian: "Sā dodonu?", english: "Is it right?" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): saka (sir / madam), Vosoti au (Pardon me), Tulou (Excuse me (passing over someone)), E sega ni macala (I don't understand), Sā dodonu? (Is it right?).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit1-pc1-c",
        prompt: "Match the new Fijian greetings and expressions to their English meaning (Part 3 of 3) — from Lessons in Fijian",
        pairs: [
          { fijian: "Daru sota tale", english: "You and I will meet again" },
          { fijian: "Drau bula", english: "Hello (to two people)" },
          { fijian: "Dou bula", english: "Hello (to a few people)" },
          { fijian: "vosa vaka-Viti", english: "the Fijian language" },
          { fijian: "vosa vaka-Vālagi", english: "the English language" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): Daru sota tale (You and I will meet again), Drau bula (Hello (to two people)), Dou bula (Hello (to a few people)), vosa vaka-Viti (the Fijian language), vosa vaka-Vālagi (the English language).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-pc1-mc1",
        prompt: "What does 'Yalo vinaka' mean?",
        choices: ["Excuse me (passing over someone)", "Please", "Is it right?", "Good morning"],
        answer: 1,
        explanation: "'Yalo vinaka' means Please — from the Peace Corps course, Lessons in Fijian (1968), Ch. 1.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-pc1-mc2",
        prompt: "What does 'Vinaka vaka-levu' mean?",
        choices: ["Good day (formal)", "Good evening / Good night", "Thank you very much", "Pardon me"],
        answer: 2,
        explanation: "'Vinaka vaka-levu' means Thank you very much — from the Peace Corps course, Lessons in Fijian (1968), Ch. 1.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-pc1-mc3",
        prompt: "What does 'Tale mada' mean?",
        choices: ["Again, please", "the English language", "Goodbye", "sir / madam"],
        answer: 0,
        explanation: "'Tale mada' means Again, please — from the Peace Corps course, Lessons in Fijian (1968), Ch. 1.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-pc1-mc4",
        prompt: "What does 'Vaka-mālua' mean?",
        choices: ["Slowly, please", "the Fijian language", "Good day (formal)", "Pardon me"],
        answer: 0,
        explanation: "'Vaka-mālua' means Slowly, please — from the Peace Corps course, Lessons in Fijian (1968), Ch. 1.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-pc1-mc5",
        prompt: "What does 'Io' mean?",
        choices: ["Good morning", "sir / madam", "Yes", "Pardon me"],
        answer: 2,
        explanation: "'Io' means Yes — from the Peace Corps course, Lessons in Fijian (1968), Ch. 1.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-pc1-mc6",
        prompt: "What does 'saka' mean?",
        choices: ["Excuse me (passing over someone)", "sir / madam", "the English language", "Hello / Life"],
        answer: 1,
        explanation: "'saka' means sir / madam — from the Peace Corps course, Lessons in Fijian (1968), Ch. 1.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-pc1-mc7",
        prompt: "What does 'Vosoti au' mean?",
        choices: ["Is it right?", "Excuse me", "the Fijian language", "Good evening / Good night"],
        answer: 1,
        explanation: "'Vosoti au' means Excuse me (the training manual's gloss) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 1.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-pc1-mc8",
        prompt: "What does 'Tulou' mean?",
        choices: ["Excuse me (passing over someone)", "I don't understand", "Hello / Life", "Slowly, please"],
        answer: 0,
        explanation: "'Tulou' means Excuse me (passing over someone) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 1.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-pc1-mc9",
        prompt: "What does 'E sega ni macala' mean?",
        choices: ["the Fijian language", "I don't understand", "You and I will meet again", "Hello (to a few people)"],
        answer: 1,
        explanation: "'E sega ni macala' means I don't understand — from the Peace Corps course, Lessons in Fijian (1968), Ch. 1.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-pc1-mc10",
        prompt: "What does 'Sā dodonu?' mean?",
        choices: ["Good evening / Good night", "I don't understand", "Is it right?", "Good day (formal)"],
        answer: 2,
        explanation: "'Sā dodonu?' means Is it right? — from the Peace Corps course, Lessons in Fijian (1968), Ch. 1.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-pc1-mc11",
        prompt: "What does 'Daru sota tale' mean?",
        choices: ["Is it right?", "Please", "You and I will meet again", "I don't understand"],
        answer: 2,
        explanation: "'Daru sota tale' means You and I will meet again — from the Peace Corps course, Lessons in Fijian (1968), Ch. 1.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-pc1-mc12",
        prompt: "What does 'Drau bula' mean?",
        choices: ["Yes", "Is it right?", "Thank you very much", "Hello (to two people)"],
        answer: 3,
        explanation: "'Drau bula' means Hello (to two people) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 1.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-pc1-mc13",
        prompt: "What does 'Dou bula' mean?",
        choices: ["See you later", "I don't understand", "Hello (to a few people)", "Again, please"],
        answer: 2,
        explanation: "'Dou bula' means Hello (to a few people) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 1.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-pc1-mc14",
        prompt: "What does 'vosa vaka-Viti' mean?",
        choices: ["Please", "the Fijian language", "sir / madam", "the English language"],
        answer: 1,
        explanation: "'vosa vaka-Viti' means the Fijian language — from the Peace Corps course, Lessons in Fijian (1968), Ch. 1.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit1-pc1-mc15",
        prompt: "What does 'vosa vaka-Vālagi' mean?",
        choices: ["Excuse me (passing over someone)", "the English language", "Yes", "Goodbye"],
        answer: 1,
        explanation: "'vosa vaka-Vālagi' means the English language — from the Peace Corps course, Lessons in Fijian (1968), Ch. 1.",
        sources: ["[1]"],
      },
    ],
  },

  "unit2": {
    title: "Numbers 1-20",
    description: "Count from one to twenty in Fijian",
    xp: 100,
    sessionSize: 6, // number of exercises drawn from the pool per practice attempt (matches original lesson length)
    skills: [2],
    note: "Numbers work like verbs: E rua na gone means 'There are two children' (literally 'are-two the children'). E dua na before a noun means 'a / an'. 11–19 are tinika + number (tinikadua = 11); tens put the number first, then sagavulu: ruasagavulu = 20 (iTaukei Language Training Manual, Lesson 9; Lessons in Fijian, Ch. 2, 3, 8). The training manual's version of these words is in the unit “Numbers and counting”; where they differ, use that one.",
    exercises: [
            {
        type: "matching",
        id: "unit2-1-a",
        prompt: "Match the number to its Fijian word (Part 1 of 2)",
        pairs: [
          { english: "1 (one)", fijian: "dua" },
          { english: "2 (two)", fijian: "rua" },
          { english: "3 (three)", fijian: "tolu" },
          { english: "4 (four)", fijian: "va" },
          { english: "5 (five)", fijian: "lima" },
          { english: "6 (six)", fijian: "ono" }
        ],
        sources: ["[1]", "[7]", "[8]"],
        explanation: 'Fijian numbers from 1 to 6: dua, rua, tolu, va, lima, ono.',
      },
      {
        type: "matching",
        id: "unit2-1-b",
        prompt: "Match the number to its Fijian word (Part 2 of 2)",
        pairs: [
          { fijian: "vitu", english: "7 (seven)" },
          { fijian: "walu", english: "8 (eight)" },
          { fijian: "ciwa", english: "9 (nine)" },
          { fijian: "tini", english: "10 (ten)" },
        ],
        explanation: "Numbers 7 to 10: vitu, walu, ciwa, tini. Tini is the word for ten on its own; in bigger numbers 'ten' becomes sagavulu (Lessons in Fijian, Ch. 8).",
        sources: ["[1]", "[7]", "[8]"],
      },
            {
        type: "multiple_choice",
        id: "unit2-2",
        prompt: "What is the number 5 in Fijian?",
        choices: ["ono", "lima", "tini", "ciwa"],
        answer: 1,
        explanation: "'lima' = five. [1][7][8]",
        sources: ["[1]", "[7]", "[8]"]
      },
      {
        type: "typing",
        id: "unit2-3",
        prompt: "Type the Fijian word for 'three'",
        answer: "tolu",
        sources: ["[1]", "[7]", "[8]"],
        explanation: 'Tolu is the Fijian word for three, following dua (one) and rua (two) in the counting sequence.',
      },
      {
        type: "sentence_builder",
        id: "unit2-4",
        prompt: "Build the number 11 ('ten and one')",
        words: ["tinikadua", "tinikarua", "ruasagavulu", "tolu"],
        answer: "tinikadua",
        note: "Tens use sagavulu: ruasagavulu (20), tolusagavulu (30) … ciwasagavulu (90). Add ka for the rest: ruasagavulu ka tolu (23). Tini is used only for 10 itself (Lessons in Fijian, Ch. 8).",
        explanation: "Eleven to nineteen are 'ten and ___': tinikadua (11), tinikalima (15), tinikaciwa (19). Ka means 'and' (Lessons in Fijian, Ch. 8), (Lessons in Fijian, Ch. 14).",
        sources: ["[1]"],
      },
      {
        type: "cloze",
        id: "unit2-5",
        prompt: "tini ___ lima",
        translation: "Fifteen (ten and five)",
        answer: "ka",
        explanation: "Ka means 'and': tinikalima = 15. Numbers from 11 to 19 always use ka between tini and the second number (Lessons in Fijian, Ch. 14).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit2-6",
        prompt: "What does 'lima' mean?",
        choices: ["one", "two", "five", "six"],
        answer: 2,
        explanation: "'Lima' means five. Numbers act like verbs in a sentence: E lima na vale 'There are five houses' (literally 'are-five the houses') (Lessons in Fijian, Ch. 3).",
        sources: ["[1]", "[2]", "[7]"],
      },
    
      {
        type: "multiple_choice",
        id: "unit2-pool1",
        prompt: "What does 'dua' mean?",
        choices: ["10 (ten)", "5 (five)", "1 (one)", "4 (four)"],
        answer: 2,
        explanation: "'dua' means 1 (one) — from the vocabulary taught in unit2-1-a's matching exercise.",
        sources: ["[1]", "[7]", "[8]"],
      },
      {
        type: "multiple_choice",
        id: "unit2-pool2",
        prompt: "What does 'rua' mean?",
        choices: ["3 (three)", "9 (nine)", "6 (six)", "2 (two)"],
        answer: 3,
        explanation: "'rua' means 2 (two) — from the vocabulary taught in unit2-1-a's matching exercise.",
        sources: ["[1]", "[7]", "[8]"],
      },
      {
        type: "multiple_choice",
        id: "unit2-pool3",
        prompt: "What does 'va' mean?",
        choices: ["2 (two)", "8 (eight)", "4 (four)", "1 (one)"],
        answer: 2,
        explanation: "'va' means 4 (four) — from the vocabulary taught in unit2-1-a's matching exercise.",
        sources: ["[1]", "[7]", "[8]"],
      },
      {
        type: "multiple_choice",
        id: "unit2-pool4",
        prompt: "What does 'ono' mean?",
        choices: ["10 (ten)", "9 (nine)", "6 (six)", "3 (three)"],
        answer: 2,
        explanation: "'ono' means 6 (six) — from the vocabulary taught in unit2-1-a's matching exercise.",
        sources: ["[1]", "[7]", "[8]"],
      },
      {
        type: "multiple_choice",
        id: "unit2-pool5",
        prompt: "What does 'vitu' mean?",
        choices: ["3 (three)", "7 (seven)", "6 (six)", "2 (two)"],
        answer: 1,
        explanation: "'vitu' means 7 (seven) — from the vocabulary taught in unit2-1-b's matching exercise.",
        sources: ["[1]", "[7]", "[8]"],
      },
      {
        type: "multiple_choice",
        id: "unit2-pool6",
        prompt: "What does 'walu' mean?",
        choices: ["1 (one)", "8 (eight)", "6 (six)", "4 (four)"],
        answer: 1,
        explanation: "'walu' means 8 (eight) — from the vocabulary taught in unit2-1-b's matching exercise.",
        sources: ["[1]", "[7]", "[8]"],
      },
      {
        type: "multiple_choice",
        id: "unit2-pool7",
        prompt: "What does 'ciwa' mean?",
        choices: ["10 (ten)", "9 (nine)", "5 (five)", "6 (six)"],
        answer: 1,
        explanation: "'ciwa' means 9 (nine) — from the vocabulary taught in unit2-1-b's matching exercise.",
        sources: ["[1]", "[7]", "[8]"],
      },
      {
        type: "multiple_choice",
        id: "unit2-g1",
        prompt: "What does 'E rua na gone' mean?",
        choices: ["There are two children", "The second child", "Two of the children left", "The child is two"],
        answer: 0,
        explanation: "Numbers fill the same slot as verbs. E rua na gone is literally 'are-two the children', i.e. 'two children / there are two children' (Lessons in Fijian, Ch. 3).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit2-g2",
        prompt: "How do you say 20?",
        choices: ["ruasagavulu", "rua tini", "tini rua", "sagavulu rua"],
        answer: 0,
        explanation: "Tens use sagavulu after the number: ruasagavulu (20), tolusagavulu (30) … ciwasagavulu (90). Tini is used only for 10 itself (Lessons in Fijian, Ch. 8).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit2-g3",
        prompt: "How do you say 'a child'?",
        choices: ["e dua na gone", "na gone dua", "dua gone", "na dua gone"],
        answer: 0,
        explanation: "Dua 'one' before a noun works as the indefinite article: e dua na tamata 'a person', e dua na koro 'a village' (Lessons in Fijian, Ch. 2).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit2-g4",
        prompt: "What does 'i ka rua' mean?",
        choices: ["second", "twice", "two things", "twenty"],
        answer: 0,
        explanation: "i ka + a number makes an ordinal: i ka rua 'second'. The book's chapters are titled this way: A i ka rua ni lēsoni 'The second lesson' (Lessons in Fijian, Ch. 2).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit2-g5",
        prompt: "What does 'E lewe vica?' ask about?",
        choices: ["How many PEOPLE", "How much money", "What time it is", "How old someone is"],
        answer: 0,
        explanation: "Lewe comes before numbers that count people: e lewe ono 'six people', E lewe vica? 'How many people?' (Lessons in Fijian, Ch. 14, 15).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit2-pc1-a",
        prompt: "Match the new Fijian numbers to their English meaning (Part 1 of 2) — from Lessons in Fijian",
        pairs: [
          { fijian: "tinikadua", english: "11 (eleven)" },
          { fijian: "tinikalima", english: "15 (fifteen)" },
          { fijian: "ruasagavulu", english: "20 (twenty)" },
          { fijian: "tolusagavulu", english: "30 (thirty)" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): tinikadua (11 (eleven)), tinikalima (15 (fifteen)), ruasagavulu (20 (twenty)), tolusagavulu (30 (thirty)).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit2-pc1-b",
        prompt: "Match the new Fijian numbers to their English meaning (Part 2 of 2) — from Lessons in Fijian",
        pairs: [
          { fijian: "limasagavulu", english: "50 (fifty)" },
          { fijian: "duanadrau", english: "100 (hundred)" },
          { fijian: "udolu", english: "1,000 (thousand)" },
          { fijian: "veimāmā", english: "half" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): limasagavulu (50 (fifty)), duanadrau (100 (hundred)), udolu (1,000 (thousand)), veimāmā (half).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit2-pc1-mc1",
        prompt: "What does 'tinikadua' mean?",
        choices: ["11 (eleven)", "8 (eight)", "7 (seven)", "6 (six)"],
        answer: 0,
        explanation: "'tinikadua' means 11 (eleven) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit2-pc1-mc2",
        prompt: "What does 'tinikalima' mean?",
        choices: ["20 (twenty)", "30 (thirty)", "15 (fifteen)", "100 (hundred)"],
        answer: 2,
        explanation: "'tinikalima' means 15 (fifteen) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 14.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit2-pc1-mc3",
        prompt: "What does 'ruasagavulu' mean?",
        choices: ["100 (hundred)", "2 (two)", "half", "20 (twenty)"],
        answer: 3,
        explanation: "'ruasagavulu' means 20 (twenty) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit2-pc1-mc4",
        prompt: "What does 'tolusagavulu' mean?",
        choices: ["100 (hundred)", "20 (twenty)", "6 (six)", "30 (thirty)"],
        answer: 3,
        explanation: "'tolusagavulu' means 30 (thirty) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit2-pc1-mc5",
        prompt: "What does 'limasagavulu' mean?",
        choices: ["30 (thirty)", "1,000 (thousand)", "7 (seven)", "50 (fifty)"],
        answer: 3,
        explanation: "'limasagavulu' means 50 (fifty) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 13.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit2-pc1-mc6",
        prompt: "What does 'drau' mean when counting?",
        choices: ["100 (hundred)", "4 (four)", "7 (seven)", "15 (fifteen)"],
        answer: 0,
        explanation: "'duanadrau' means 100 (hundred) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit2-pc1-mc7",
        prompt: "What does 'udolu' mean?",
        choices: ["2 (two)", "1,000 (thousand)", "4 (four)", "9 (nine)"],
        answer: 1,
        explanation: "'udolu' means 1,000 (thousand) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit2-pc1-mc8",
        prompt: "What does 'veimāmā' mean?",
        choices: ["4 (four)", "20 (twenty)", "7 (seven)", "half"],
        answer: 3,
        explanation: "'veimāmā' means half — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
    ],
  },

  "unit3": {
    title: "Personal Pronouns",
    description: "Learn who is speaking — I, you, he, she, we, they",
    xp: 100,
    sessionSize: 7, // number of exercises drawn from the pool per practice attempt (matches original lesson length)
    skills: [4],
    note: "Fijian pronouns count people: one, two, a few, or many. 'We' has two kinds: inclusive forms (daru 'you and I', datou, keda) include the listener; exclusive forms (keirau, keitou, keimami) leave the listener out. Before a verb, short subject markers are used: au 'I', o 'you', e 'he/she', era 'they' (Lessons in Fijian, Ch. 1, 2, 15).",
    exercises: [
            {
              type: "matching",
              id: "unit3-1-a",
              prompt: "Match the pronoun to its meaning (Part 1 of 2)",
              pairs: [
                { fijian: "au", english: "I / me" },
                { fijian: "iko", english: "you (one person)" },
                { fijian: "koya", english: "he / she / him / her" },
                { fijian: "keda", english: "we (many, including you)" },
                { fijian: "ira", english: "they (many)" },
              ],
              explanation: "Fijian pronouns mark how many people are meant: one, two, a few, or many. iko is 'you' for one person; ira is 'they' for many people (Lessons in Fijian, Ch. 1), (Lessons in Fijian, Ch. 2).",
              sources: ["[1]"],
            },
      {
        type: "matching",
        id: "unit3-1-b",
        prompt: "Match the pronoun to its meaning (Part 2 of 2)",
        pairs: [
          { fijian: "keirau", english: "we two (not you)" },
          { fijian: "daru", english: "you and I" },
          { fijian: "drau", english: "you two" },
          { fijian: "rau", english: "they two" },
          { fijian: "kemuni", english: "you (plural/polite)" },
        ],
        explanation: "'We' has two kinds. Inclusive daru means 'you and I'; exclusive keirau means 'he/she and I, but not you'. The two-person forms are drau 'you two' and rau 'they two' (Lessons in Fijian, Ch. 1), (Lessons in Fijian, Ch. 6).",
        sources: ["[1]"],
      },
            {
              type: "multiple_choice",
              id: "unit3-2",
              prompt: "What does 'keirau' mean?",
              choices: ["you and I", "we two (not you)", "they two", "you two"],
              answer: 1,
              explanation: "'keirau' is 'we two' WITHOUT the person you are talking to. 'You and I' is daru, which the book calls 'inclusive' because it includes the listener (Lessons in Fijian, Ch. 1), (Lessons in Fijian, Ch. 6).",
              sources: ["[1]"],
            },
      {
        type: "sentence_builder",
        id: "unit3-3",
        prompt: "Build the phrase for: 'I am going'",
        words: ["au", "lako", "koya", "kana", "talo"],
        answer: "Au lako",
        note: "Au is the subject marker for 'I'. It comes before the verb, and tense markers can come between them: Au na lako 'I will go' (Lessons in Fijian, Ch. 4).",
        explanation: "Au lako = 'I go / I am going'. For 'I', the marker au stands before the verb (Lessons in Fijian, Ch. 1).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit3-4",
        prompt: "How do you say 'we (many people, including you)'?",
        choices: ["keirau", "ira", "keda", "au"],
        answer: 2,
        explanation: "'keda' is inclusive 'we' for many people (the listener is included). keirau is only two people and leaves the listener out (Lessons in Fijian, Ch. 5).",
        sources: ["[1]"],
      },
      {
        type: "cloze",
        id: "unit3-5",
        prompt: "___ lako mai Hawaii.",
        translation: "I come from Hawaii.",
        answer: "Au",
        explanation: "Au marks 'I' as the doer and comes before the verb: Au lako mai Hawaii 'I come from Hawaii' (Lessons in Fijian, Ch. 1).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit3-6",
        prompt: "What does 'koya' mean?",
        choices: ["I", "you", "he/she", "we (inclusive)"],
        answer: 2,
        explanation: "'Koya' means he or she. As the topic it is marked with o: E cakacaka tiko o koya 'He is working' (Lessons in Fijian, Ch. 3).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit3-7",
        prompt: "What does 'iko' mean?",
        choices: ["I", "you", "he/she", "they"],
        answer: 1,
        explanation: "'Iko' means 'you' for one person. Before a verb the short form o is used: O lako mai vei? 'Where do you come from?' (Lessons in Fijian, Ch. 2), (Lessons in Fijian, Ch. 13).",
        sources: ["[1]"],
      },
    
      {
        type: "multiple_choice",
        id: "unit3-pool1",
        prompt: "What does 'kemuni' mean?",
        choices: ["they (plural)", "you (plural/polite)", "I / me", "you (singular)"],
        answer: 1,
        explanation: "'kemuni' means 'you' for many people — and it is also the polite way to address one person, like onī in Onī lako mai vei? (Lessons in Fijian, Ch. 1).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit3-pool2",
        prompt: "What does 'ira' mean?",
        choices: ["we (exclusive)", "they (many)", "you (plural/polite)", "he / she / him / her"],
        answer: 1,
        explanation: "'ira' means 'they' (many people): O cei o ira? 'Who are they?' Before a verb, the form is era: Era lako mai Lau 'They come from Lau' (Lessons in Fijian, Ch. 2), (Lessons in Fijian, Ch. 3).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit3-g1",
        prompt: "Which word is 'you' for THREE (or a few) people?",
        choices: ["dou", "drau", "iko", "onī"],
        answer: 0,
        explanation: "Fijian has separate forms for one, two, a few and many. Dou is 'you few' (Dou bula 'Hello, you three'); drau is 'you two'; iko is 'you' for one (Lessons in Fijian, Ch. 1).",
        choiceNotes: { "drau": "Drau is 'you two', for exactly two people.", "iko": "Iko is 'you' for one person.", "onī": "Onī is 'you' for many, or polite 'you' for one." },
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit3-g2",
        prompt: "In 'Onī lako mai vei?' asked of ONE person, why is onī used?",
        choices: ["It is the polite 'you'", "It means \"he\"", "It marks the past tense", "It means \"from\""],
        answer: 0,
        explanation: "Onī can be plural, but here it is a polite form for one person. Many o- pronouns also have ko- forms (konī), used in slower speech, with no difference in meaning (Lessons in Fijian, Ch. 1).",
        sources: ["[1]"],
      },
      {
        type: "sentence_builder",
        id: "unit3-g3",
        prompt: "Build the question: 'Who are they?' (many people)",
        words: ["o", "cei", "o", "ira", "rau", "koya"],
        answer: "O cei o ira?",
        explanation: "O cei o ira? = 'Who are they?' O marks a name or a personal pronoun used as the topic, so it appears before both cei and ira (Lessons in Fijian, Ch. 1, 2).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit3-g4",
        prompt: "Which word goes before the verb for 'they' (many)? '___ lako mai Lau na gone vuli.'",
        choices: ["Era", "Ira", "Rau", "Koya"],
        answer: 0,
        explanation: "Era lako mai Lau na gone vuli 'The students come from Lau'. Era is the 'they' that goes before a verb; ira is the form used elsewhere (O cei o ira?) (Lessons in Fijian, Ch. 2, 3).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit3-g5",
        prompt: "What does o do in 'O Pita' or 'o koya'?",
        choices: ["Marks a name or personal pronoun", "Means 'and'", "Marks a question", "Marks the future"],
        answer: 0,
        explanation: "O (ko in slower speech) comes before proper nouns, koya 'he/she' and cei 'who', unless another marker is already there — so Au lako mai Hawaii has no o, because mai is used (Lessons in Fijian, Ch. 1).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit3-g6",
        prompt: "Two children: 'E lewe rua na gone oqō, ___ a tū mai Niu Siladi.'",
        choices: ["e rau", "era", "e ratou", "au"],
        answer: 0,
        explanation: "The pronoun agrees in number with the topic: two → e rau, a few → e ratou, many → era. E lewe rua na gone oqō, e rau a tū mai Niu Siladi 'These two children were in New Zealand' (Lessons in Fijian, Ch. 15).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit3-g7",
        prompt: "'You, Timoci and I will leave' (three people, including you): '___ na biuta e ke.'",
        choices: ["datou", "keitou", "daru", "dou"],
        answer: 0,
        explanation: "Datou is 'we few' INCLUDING the listener; keitou is 'we few' WITHOUT the listener; daru is only two people (you and I) (Lessons in Fijian, Ch. 7, 15).",
        choiceNotes: { "keitou": "Keitou is 'we few' WITHOUT the listener, but here the listener is going too.", "daru": "Daru is only two people: you and I.", "dou": "Dou is 'you few': it leaves out the speaker." },
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit3-g8",
        prompt: "In 'Oiau, o Jone' (I'm John), what is oiau?",
        choices: ["o + au: 'I' as the topic", "A greeting", "'You'", "'Yes'"],
        answer: 0,
        explanation: "Oiau is a contraction of ko + au, the 'I' used as a topic: Oiau, o Jone 'I'm John' (Lessons in Fijian, Ch. 1).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit3-pc1-a",
        prompt: "Match the new Fijian pronouns to their English meaning — from Lessons in Fijian",
        pairs: [
          { fijian: "keitou", english: "we few (not you)" },
          { fijian: "datou", english: "we few (including you)" },
          { fijian: "keimami", english: "we many (not you)" },
          { fijian: "ratou", english: "they few" },
          { fijian: "dou", english: "you few" },
          { fijian: "era", english: "they (before a verb)" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): keitou (we few (not you)), datou (we few (including you)), keimami (we many (not you)), ratou (they few), dou (you few), era (they (before a verb)).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit3-pc1-mc1",
        prompt: "What does 'keitou' mean?",
        choices: ["we few (not you)", "they two", "you (plural/polite)", "you two"],
        answer: 0,
        explanation: "'keitou' means we few (not you) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 7.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit3-pc1-mc2",
        prompt: "What does 'datou' mean?",
        choices: ["they two", "we (many, including you)", "they (many)", "we few (including you)"],
        answer: 3,
        explanation: "'datou' means we few (including you) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 7.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit3-pc1-mc3",
        prompt: "What does 'keimami' mean?",
        choices: ["they few", "they two", "we many (not you)", "you two"],
        answer: 2,
        explanation: "'keimami' means we many (not you) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 7.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit3-pc1-mc4",
        prompt: "What does 'ratou' mean?",
        choices: ["we few (not you)", "they few", "they (many)", "you (one person)"],
        answer: 1,
        explanation: "'ratou' means they few — from the Peace Corps course, Lessons in Fijian (1968), Ch. 7.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit3-pc1-mc5",
        prompt: "What does 'dou' mean?",
        choices: ["they (before a verb)", "we many (not you)", "you few", "he / she / him / her"],
        answer: 2,
        explanation: "'dou' means you few — from the Peace Corps course, Lessons in Fijian (1968), Ch. 1.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit3-pc1-mc6",
        prompt: "What does 'era' mean?",
        choices: ["we (many, including you)", "we few (not you)", "they (before a verb)", "they two"],
        answer: 2,
        explanation: "'era' means they (before a verb) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
    ],
  },

  "unit4": {
    title: "Family Terms",
    description: "Talk about your family — parents, children, grandparents",
    xp: 120,
    sessionSize: 5, // number of exercises drawn from the pool per practice attempt (matches original lesson length)
    skills: [1, 2, 5, 6],
    note: "Family words take the possessive as an ending, not a separate word: tama 'father' → tamaqu 'my father', tamamu 'your father', tamana 'his/her father'. With a person's name, add -i: tinai Jone 'John's mother' (Lessons in Fijian, Ch. 6). The training manual's version of these words is in the unit “Talking about my family”; where they differ, use that one.",
    exercises: [
            {
              type: "matching",
              id: "unit4-1-a",
              prompt: "Match the Fijian family word to its English meaning (Part 1 of 2)",
              pairs: [
                { fijian: "vuvale", english: "family" },
                { fijian: "tamaqu", english: "my father" },
                { fijian: "tinaqu", english: "my mother" },
                { fijian: "luvequ tagane", english: "my son" },
                { fijian: "luvequ yalewa", english: "my daughter" },
                { fijian: "tukaqu", english: "my grandfather" },
              ],
              explanation: "Kin terms take the possessive as an ending: tama 'father' + -qu 'my' = tamaqu 'my father'. The stress moves when the ending is added (Lessons in Fijian, Ch. 6).",
              sources: ["[6]", "[1]"],
            },
      {
        type: "matching",
        id: "unit4-1-b",
        prompt: "Match the Fijian family word to its English meaning (Part 2 of 2)",
        pairs: [
          { fijian: "tubuqu", english: "my grandmother" },
          { fijian: "ganequ", english: "my brother or sister (opposite sex)" },
          { fijian: "taciqu", english: "my younger brother or sister (same sex)" },
          { fijian: "makubuqu", english: "my grandchild" },
        ],
        explanation: "Each of these ends in -qu 'my'. Kin terms are never used with noqu: say taciqu, not noqu taci (Lessons in Fijian, Ch. 6). Per the 2026 Peace Corps manual (p. 33-34), taciqu is a younger sibling of the same sex and ganequ a sibling of the opposite sex: a man's taciqu is his brother and his ganequ his sister; for a woman it is the other way round.",
        sources: ["[14]", "[6]", "[1]"],
      },
            {
        type: "multiple_choice",
        id: "unit4-2",
        prompt: "What is 'tinaqu' in English?",
        choices: ["my father", "my mother", "my grandmother", "my sister"],
        answer: 1,
        explanation: "Tinaqu means 'my mother'. The '-qu' is a possessive suffix meaning 'my'. [6]",
        sources: ["[6]"]
      },
      {
        type: "sentence_builder",
        id: "unit4-3",
        prompt: "Build the sentence: 'He's my father'",
        words: ["o", "koya", "na", "tamaqu", "noqu", "tama"],
        answer: "O koya na tamaqu",
        note: "noqu 'my' is for ordinary things (noqu vale 'my house'). Family words and body parts take the ending instead: tamaqu, tinaqu, uluqu (Lessons in Fijian, Ch. 5), (Lessons in Fijian, Ch. 6).",
        explanation: "O koya na tamaqu = 'He is my father' — straight from the book's lesson on kin terms. 'My father' is tamaqu (suffix), not noqu tama (Lessons in Fijian, Ch. 6).",
        sources: ["[1]"],
      },
      {
        type: "typing",
        id: "unit4-4",
        prompt: "Type the Fijian word for 'my brother or sister of the opposite sex'",
        answer: "ganequ",
        explanation: "Ganequ = gane + -qu 'my'. Like all kin terms, it takes the possessive as an ending (Lessons in Fijian, Ch. 6). Per the 2026 Peace Corps manual (p. 33), gane- is a sibling of the opposite sex: a man's ganequ is his sister, a woman's ganequ is her brother.",
        sources: ["[14]", "[6]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit4-5",
        prompt: "How do you say 'my grandchild' in Fijian?",
        choices: ["tukaqu", "tubuqu", "makubuqu", "ganequ"],
        answer: 2,
        explanation: "'Makubuqu' means my grandchild. 'tukaqu' is my grandfather, 'tubuqu' is my grandmother. [6]",
        sources: ["[6]"]
      },
    
      {
        type: "multiple_choice",
        id: "unit4-pool1",
        prompt: "What does 'vuvale' mean?",
        choices: ["my sister", "family", "my daughter", "my grandmother"],
        answer: 1,
        explanation: "'vuvale' means family — from the vocabulary taught in unit4-1-a's matching exercise.",
        sources: ["[6]"],
      },
      {
        type: "multiple_choice",
        id: "unit4-pool2",
        prompt: "What does 'tamaqu' mean?",
        choices: ["my grandmother", "my daughter", "my brother", "my father"],
        answer: 3,
        explanation: "'tamaqu' means my father — from the vocabulary taught in unit4-1-a's matching exercise.",
        sources: ["[6]"],
      },
      {
        type: "multiple_choice",
        id: "unit4-pool3",
        prompt: "What does 'luvequ tagane' mean?",
        choices: ["my brother", "my son", "my grandmother", "my mother"],
        answer: 1,
        explanation: "'luvequ tagane' means my son — from the vocabulary taught in unit4-1-a's matching exercise.",
        sources: ["[6]"],
      },
      {
        type: "multiple_choice",
        id: "unit4-pool4",
        prompt: "What does 'luvequ yalewa' mean?",
        choices: ["my mother", "my son", "my daughter", "my father"],
        answer: 2,
        explanation: "'luvequ yalewa' means my daughter — from the vocabulary taught in unit4-1-a's matching exercise.",
        sources: ["[6]"],
      },
      {
        type: "multiple_choice",
        id: "unit4-pool5",
        prompt: "What does 'tukaqu' mean?",
        choices: ["my grandchild", "family", "my daughter", "my grandfather"],
        answer: 3,
        explanation: "'tukaqu' means my grandfather — from the vocabulary taught in unit4-1-a's matching exercise.",
        sources: ["[6]"],
      },
      {
        type: "multiple_choice",
        id: "unit4-pool6",
        prompt: "What does 'tubuqu' mean?",
        choices: ["my mother", "my grandmother", "my father", "my daughter"],
        answer: 1,
        explanation: "'tubuqu' means my grandmother — from the vocabulary taught in unit4-1-b's matching exercise.",
        sources: ["[6]"],
      },
      {
        type: "multiple_choice",
        id: "unit4-pool7",
        prompt: "What does 'taciqu' mean?",
        choices: ["my younger brother or sister (same sex)", "family", "my father", "my grandfather"],
        answer: 0,
        explanation: "'taciqu' means my younger brother or sister of the same sex (2026 Peace Corps manual, p. 33-34; Lessons in Fijian, Ch. 6): a man's taciqu is his younger brother, a woman's her younger sister.",
        sources: ["[14]", "[6]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit4-g1",
        prompt: "How do you say 'my mother'?",
        choices: ["tinaqu", "noqu tina", "tina noqu", "kequ tina"],
        answer: 0,
        explanation: "Kin terms take the possessive as an ending: tina + -qu = tinaqu. Noqu is for ordinary things, and kequ is for food (Lessons in Fijian, Ch. 5, 6).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit4-g2",
        prompt: "How do you say 'your father' (one person)?",
        choices: ["tamamu", "tamaqu", "tamana", "nomu tama"],
        answer: 0,
        explanation: "The endings match the no- possessives: -qu 'my', -mu 'your', -na 'his/her'. So tamamu = 'your father' (Lessons in Fijian, Ch. 6).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit4-g3",
        prompt: "How do you say 'his / her mother'?",
        choices: ["tinana", "tinaqu", "tinamu", "nona tina"],
        answer: 0,
        explanation: "-na is 'his/her': tinana 'his mother', tamana 'his father', luvena 'his child' (Lessons in Fijian, Ch. 6).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit4-g4",
        prompt: "How do you say 'John's mother'?",
        choices: ["tinai Jone", "tinana Jone", "na tina nei Jone", "noqu tina Jone"],
        answer: 0,
        explanation: "With a person's name, a kin term adds -i: tinai Jone, tamai Jone, luvei Sakiasi. Nei is for ordinary possessions (na waqa nei Saimone) (Lessons in Fijian, Ch. 6, 12).",
        sources: ["[1]"],
      },
      {
        type: "cloze",
        id: "unit4-g5",
        prompt: "E vei na ___?",
        translation: "Where is your mother?",
        answer: "tinamu",
        explanation: "Tina + -mu 'your' = tinamu. E vei na tinamu? 'Where is your mother?' is straight from the book's drills (Lessons in Fijian, Ch. 6).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit4-g6",
        prompt: "What does 'Sa bulabula vinaka na tinamu?' mean?",
        choices: ["Is your mother well?", "Where is your mother?", "Who is your mother?", "Is your mother working?"],
        answer: 0,
        explanation: "Bulabula 'healthy' + vinaka 'well'. The question keeps statement order and uses question intonation (Lessons in Fijian, Ch. 6).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit4-pc1-a",
        prompt: "Match the new Fijian family words to their English meaning — from Lessons in Fijian",
        pairs: [
          { fijian: "watiqu", english: "my spouse (husband or wife)" },
          { fijian: "vugoqu", english: "my in-law, niece or nephew" },
          { fijian: "luvequ", english: "my child" },
          { fijian: "veitacini", english: "siblings" },
          { fijian: "matavūvale", english: "family group (household)" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): watiqu (my spouse (husband or wife)), vugoqu (my in-law, niece or nephew), luvequ (my child), veitacini (siblings), matavūvale (family group (household)).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit4-pc1-mc1",
        prompt: "What does 'watiqu' mean?",
        choices: ["family", "my husband/my wife", "family group (household)", "my grandchild"],
        answer: 1,
        explanation: "'watiqu' means my husband/my wife — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit4-pc1-mc2",
        prompt: "What does 'vugoqu' mean?",
        choices: ["my in-law, niece or nephew", "siblings", "my child", "family"],
        answer: 0,
        explanation: "'vugoqu' means my in-law, niece or nephew — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit4-pc1-mc3",
        prompt: "What does 'luvequ' mean?",
        choices: ["my in-law, niece or nephew", "family group (household)", "my son/daughter", "my grandfather"],
        answer: 2,
        explanation: "'luvequ' means my son/daughter (my child) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit4-pc1-mc4",
        prompt: "What does 'veitacini' mean?",
        choices: ["siblings", "my father", "my mother", "my grandmother"],
        answer: 0,
        explanation: "'veitacini' means siblings — from the Peace Corps course, Lessons in Fijian (1968), Ch. 12.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit4-pc1-mc5",
        prompt: "What does 'matavūvale' mean?",
        choices: ["my son", "family group (household)", "my father", "my brother"],
        answer: 1,
        explanation: "'matavūvale' means family group (household) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 16.",
        sources: ["[1]"],
      },
    ]
  },

  "unit5": {
    title: "Body Parts",
    description: "Learn the names of body parts in Fijian",
    xp: 110,
    sessionSize: 5, // number of exercises drawn from the pool per practice attempt (matches original lesson length)
    skills: [2],
    note: "Body parts work like family words: the possessive is an ending. uluqu 'my head', ligamu 'your hand', matana 'his/her eye', matai Jone 'John's eye'. Sa mosi na uluqu = 'My head aches' (Lessons in Fijian, Ch. 6). The training manual's version of these words is in the unit “Lesson 13: Body parts and possessive suffixes”; where they differ, use that one.",
    exercises: [
            {
        type: "matching",
        id: "unit5-1-a",
        prompt: "Match the body part to its Fijian word (Part 1 of 2)",
        pairs: [
          { english: "head", fijian: "ulu" },
          { english: "eye", fijian: "mata" },
          { english: "nose", fijian: "ucu" },
          { english: "mouth", fijian: "gusu" },
          { english: "tooth", fijian: "bati" },
          { english: "tongue", fijian: "yame" }
        ],
        sources: ["[6]", "[7]", "[11]"],
        explanation: 'Upper body parts: ulu (head), mata (eye), ucu (nose), gusu (mouth), bati (tooth), yame (tongue).',
      },
      {
        type: "matching",
        id: "unit5-1-b",
        prompt: "Match the body part to its Fijian word (Part 2 of 2)",
        pairs: [
          { fijian: "daliga", english: "ear" },
          { fijian: "liga", english: "hand" },
          { fijian: "yava", english: "leg / foot" },
          { fijian: "uto", english: "heart" },
          { fijian: "duru", english: "knee" },
          { fijian: "kete", english: "stomach" },
        ],
        explanation: "Other body parts: daliga (ear), liga (forearm and hand), yava (leg, foot), uto (heart), duru (knee), kete (stomach) (Lessons in Fijian, Ch. 6).",
        sources: ["[6]", "[7]", "[11]", "[1]"],
      },
            {
        type: "multiple_choice",
        id: "unit5-2",
        prompt: "What does 'mata' mean?",
        choices: ["mouth", "eye", "ear", "head"],
        answer: 1,
        explanation: "'mata' = eye. [6][7][11]",
        sources: ["[6]", "[7]", "[11]"]
      },
      {
        type: "typing",
        id: "unit5-3",
        prompt: "Type the Fijian word for 'heart'",
        answer: "uto",
        sources: ["[6]", "[7]"],
        explanation: 'Uto means heart, the body part where Fijian speakers feel emotions — traditionally yate (liver) was the seat of feelings, but uto is used in modern speech for love.',
      },
      {
        type: "sentence_builder",
        id: "unit5-4",
        prompt: "Build: 'My head aches'",
        words: ["sa", "mosi", "na", "uluqu", "noqu", "ulu"],
        answer: "Sa mosi na uluqu",
        note: "Swap the body part to say what hurts: Sa mosi na matana 'His eye hurts'; Sa mosi na ketequ 'My stomach aches' (Lessons in Fijian, Ch. 6).",
        explanation: "Sa mosi na uluqu = 'My head aches'. Body parts take the possessive as an ending (ulu + -qu), so 'my head' is uluqu, never noqu ulu (Lessons in Fijian, Ch. 6).",
        sources: ["[1]"],
      },
      {
        type: "typing",
        id: "unit5-5",
        prompt: "What is 'ulu' in English?",
        answer: "head",
        explanation: "'Ulu' means head — a basic body part taught alongside mata (eye), ucu (nose), and the other words in unit5-1's matching exercise. [6][7][11]",
        sources: ["[6]", "[7]", "[11]"]
      },
    
      {
        type: "multiple_choice",
        id: "unit5-pool1",
        prompt: "What does 'ucu' mean?",
        choices: ["knee", "mouth", "tongue", "nose"],
        answer: 3,
        explanation: "'ucu' means nose — from the vocabulary taught in unit5-1-a's matching exercise.",
        sources: ["[6]", "[7]", "[11]"],
      },
      {
        type: "multiple_choice",
        id: "unit5-pool2",
        prompt: "What does 'gusu' mean?",
        choices: ["eye", "ear", "hand", "mouth"],
        answer: 3,
        explanation: "'gusu' means mouth — from the vocabulary taught in unit5-1-a's matching exercise.",
        sources: ["[6]", "[7]", "[11]"],
      },
      {
        type: "multiple_choice",
        id: "unit5-pool3",
        prompt: "What does 'bati' mean?",
        choices: ["ear", "eye", "teeth", "leg / foot"],
        answer: 2,
        explanation: "'bati' means teeth (the training manual's gloss) — from the vocabulary taught in unit5-1-a's matching exercise.",
        sources: ["[6]", "[7]", "[11]"],
      },
      {
        type: "multiple_choice",
        id: "unit5-pool4",
        prompt: "What does 'yame' mean?",
        choices: ["tongue", "throat", "ear", "tooth"],
        answer: 0,
        explanation: "'yame' means tongue — from the vocabulary taught in unit5-1-a's matching exercise.",
        sources: ["[6]", "[7]", "[11]"],
      },
      {
        type: "multiple_choice",
        id: "unit5-pool5",
        prompt: "What does 'daliga' mean?",
        choices: ["throat", "nose", "hand", "ear"],
        answer: 3,
        explanation: "'daliga' means ear — from the vocabulary taught in unit5-1-b's matching exercise.",
        sources: ["[6]", "[7]", "[11]"],
      },
      {
        type: "multiple_choice",
        id: "unit5-pool6",
        prompt: "What does 'liga' mean?",
        choices: ["leg / foot", "hand", "eye", "nose"],
        answer: 1,
        explanation: "'liga' means hand — from the vocabulary taught in unit5-1-b's matching exercise.",
        sources: ["[6]", "[7]", "[11]"],
      },
      {
        type: "multiple_choice",
        id: "unit5-pool7",
        prompt: "What does 'yava' mean?",
        choices: ["head", "tooth", "leg / foot", "knee"],
        answer: 2,
        explanation: "'yava' means leg / foot — from the vocabulary taught in unit5-1-b's matching exercise.",
        sources: ["[6]", "[7]", "[11]"],
      },
      {
        type: "multiple_choice",
        id: "unit5-pool8",
        prompt: "What does 'duru' mean?",
        choices: ["head", "knee", "throat", "heart"],
        answer: 1,
        explanation: "'duru' means knee — from the vocabulary taught in unit5-1-b's matching exercise.",
        sources: ["[6]", "[7]", "[11]"],
      },
      {
        type: "multiple_choice",
        id: "unit5-pool9",
        prompt: "What does 'kete' mean?",
        choices: ["ear", "leg / foot", "tooth", "stomach"],
        answer: 3,
        explanation: "'kete' means stomach: Sa mosi na ketena 'His stomach hurts' (Lessons in Fijian, Ch. 6).",
        sources: ["[1]"],
      },
    
      {
        type: "matching",
        id: "unit5-d1",
        prompt: "Match the new Fijian body-related words to its English meaning — from Gatty's dictionary",
        pairs: [
          { fijian: "vacu ni mata", english: "eyebrow" },
          { fijian: "bou", english: "lower abdomen" },
          { fijian: "bola", english: "ulcer / blister" },
        ],
        sources: ["[14]", "[13]"],
        explanation: "New vocabulary from Gatty's Fijian-English Dictionary (2009): vacu ni mata (eyebrow), bou (lower abdomen), bola (ulcer / blister).",
      },
      {
        type: "multiple_choice",
        id: "unit5-d1-mc1",
        prompt: "What does 'vacu ni mata' mean?",
        choices: ["leg / foot", "lower abdomen", "hand", "eyebrow"],
        answer: 3,
        explanation: "'vacu ni mata' means eyebrow — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[14]", "[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit5-d1-mc2",
        prompt: "What does 'bou' mean?",
        choices: ["nose", "knee", "lower abdomen", "eye"],
        answer: 2,
        explanation: "'bou' means lower abdomen — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit5-d1-mc3",
        prompt: "What does 'bola' mean?",
        choices: ["eye", "knee", "ulcer / blister", "heart"],
        answer: 2,
        explanation: "'bola' means ulcer / blister — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit5-g1",
        prompt: "How do you say 'my head'?",
        choices: ["uluqu", "noqu ulu", "ulu noqu", "nona ulu"],
        answer: 0,
        explanation: "Body parts take the possessive as an ending, like kin terms: ulu + -qu = uluqu (Lessons in Fijian, Ch. 6).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit5-g2",
        prompt: "How do you say 'his / her hand'?",
        choices: ["ligana", "ligaqu", "ligamu", "nona liga"],
        answer: 0,
        explanation: "-na = 'his/her': ligana 'his hand', matana 'his eye', yavana 'his foot' (Lessons in Fijian, Ch. 6).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit5-g3",
        prompt: "How do you say 'John's eye'?",
        choices: ["matai Jone", "matana Jone", "na mata nei Jone", "mataqu Jone"],
        answer: 0,
        explanation: "With a name, a body part adds -i, the same as kin terms: matai Jone, daligai Jone (Lessons in Fijian, Ch. 6).",
        sources: ["[1]"],
      },
      {
        type: "cloze",
        id: "unit5-g4",
        prompt: "Sa mosi na ___.",
        translation: "My stomach aches.",
        answer: "ketequ",
        explanation: "Kete 'stomach' + -qu 'my' = ketequ. Sa mosi na ketequ 'My stomach aches' (Lessons in Fijian, Ch. 6).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit5-g5",
        prompt: "Your teacher points at your hand and asks 'A cava oqori?' What do you answer?",
        choices: ["Oqō, na ligaqu", "Oqori, na ligaqu", "Oya, na ligana", "Oqō, na noqu liga"],
        answer: 0,
        explanation: "Oqori is 'that (near you)', so you answer with oqō 'this (near me)': Oqō, na ligaqu 'This is my hand' (Lessons in Fijian, Ch. 6, 13).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit5-pc1-a",
        prompt: "Match the new Fijian body words to their English meaning — from Lessons in Fijian",
        pairs: [
          { fijian: "draunilulu", english: "hair (of the head)" },
          { fijian: "daku", english: "back (of the body)" },
          { fijian: "tolo", english: "waist, trunk" },
          { fijian: "yate", english: "liver" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): draunilulu (hair (of the head)), daku (back (of the body)), tolo (waist, trunk), yate (liver).",
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit5-pc1-mc1",
        prompt: "What does 'draunilulu' mean?",
        choices: ["hair (of the head)", "mouth", "liver", "hand"],
        answer: 0,
        explanation: "'draunilulu' means hair (of the head) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit5-pc1-mc2",
        prompt: "What does 'daku' mean?",
        choices: ["head", "ulcer / blister", "back (of the body)", "hair (of the head)"],
        answer: 2,
        explanation: "'daku' means back (of the body) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 13.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit5-pc1-mc3",
        prompt: "What does 'tolo' mean?",
        choices: ["ulcer / blister", "hair (of the head)", "waist, trunk", "knee"],
        answer: 2,
        explanation: "'tolo' means waist, trunk — from the Peace Corps course, Lessons in Fijian (1968), Ch. 9.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit5-pc1-mc4",
        prompt: "What does 'yate' mean?",
        choices: ["liver", "head", "ulcer / blister", "eyebrow"],
        answer: 0,
        explanation: "'yate' means liver — from the Peace Corps course, Lessons in Fijian (1968), Spelling and Pronunciation.",
        sources: ["[1]"],
      },
    ],
  },

  "unit6": {
    title: "Colors",
    description: "Learn basic colors in Fijian",
    xp: 110,
    sessionSize: 5, // number of exercises drawn from the pool per practice attempt (matches original lesson length)
    skills: [2],
    note: "A colour word follows the noun: na waqa damudamu 'the red boat'. It can also stand at the front of the sentence like a verb: Sa vulavula na vale 'The house is white' (Lessons in Fijian, Ch. 2, 3).",
    exercises: [
            {
        type: "matching",
        id: "unit6-1-a",
        prompt: "Match the color to its Fijian word (Part 1 of 2)",
        pairs: [
          { english: "white", fijian: "vulavula" },
          { english: "black", fijian: "loaloa" },
          { english: "red", fijian: "damudamu" },
          { english: "blue", fijian: "karakarawa" },
          { english: "green", fijian: "drokadroka" },
          { english: "yellow", fijian: "dromodromo" }
        ],
        sources: ["[7]", "[12]"],
        explanation: 'Basic colors: vulavula (white), loaloa (black), damudamu (red), karakarawa (blue), drokadroka (green), dromodromo (yellow).',
      },
      {
        type: "matching",
        id: "unit6-1-b",
        prompt: "Match the color to its Fijian word (Part 2 of 2)",
        pairs: [
          { english: "purple", fijian: "lokaloka" },
          { english: "orange", fijian: "seninawanawa" },
          { english: "brown", fijian: "masikuvui" },
          { english: "pink", fijian: "piqi" }
        ],
        sources: ["[7]", "[12]"],
        explanation: 'Secondary colors: lovaloka (purple), seninawanawa (orange), masikuvui (brown), piqi (pink) — piqi is a loanword from English.',
      },
            {
        type: "multiple_choice",
        id: "unit6-2",
        prompt: "Which word means 'red'?",
        choices: ["loaloa", "damudamu", "karakarawa", "drokadroka"],
        answer: 1,
        explanation: "'damudamu' means red. Cross-verified from [7] and [12].",
        sources: ["[7]", "[12]"]
      },
      {
        type: "typing",
        id: "unit6-3",
        prompt: "Type the Fijian word for 'green'",
        answer: "drokadroka",
        explanation: "Drokadroka means green. The Peace Corps course notes it can sometimes cover blue, just as karakarawa 'blue' can sometimes cover green (Lessons in Fijian, Ch. 8).",
        sources: ["[7]", "[12]", "[1]"],
      },
      {
        type: "sentence_builder",
        id: "unit6-4",
        prompt: "Build: 'The red boat'",
        words: ["na", "waqa", "damudamu", "vutu", "munita", "qele"],
        answer: "Na waqa damudamu",
        note: "Waqa means boat or canoe; a car is motokā (Lessons in Fijian, Ch. 3).",
        explanation: "Na waqa damudamu = 'the red boat'. The describing word comes AFTER the noun: na vale levu 'the big house' (Lessons in Fijian, Ch. 2).",
        sources: ["[7]", "[1]"],
      },
      {
        type: "typing",
        id: "unit6-5",
        prompt: "Type the Fijian word for 'red'",
        answer: "damudamu",
        explanation: "Damudamu means red — one of the six basic colors taught in unit6-1's matching exercise, and it appears in the sentence 'Na waqa damudamu' (the red car). [7][12]",
        sources: ["[7]", "[12]"]
      },
    
      {
        type: "multiple_choice",
        id: "unit6-pool1",
        prompt: "What does 'vulavula' mean?",
        choices: ["orange", "green", "white", "pink"],
        answer: 2,
        explanation: "'vulavula' means white — from the vocabulary taught in unit6-1-a's matching exercise.",
        sources: ["[7]", "[12]"],
      },
      {
        type: "multiple_choice",
        id: "unit6-pool2",
        prompt: "What does 'loaloa' mean?",
        choices: ["white", "brown", "black", "yellow"],
        answer: 2,
        explanation: "'loaloa' means black — from the vocabulary taught in unit6-1-a's matching exercise.",
        sources: ["[7]", "[12]"],
      },
      {
        type: "multiple_choice",
        id: "unit6-pool3",
        prompt: "What does 'karakarawa' mean?",
        choices: ["brown", "blue", "purple", "yellow"],
        answer: 1,
        explanation: "'karakarawa' means blue — from the vocabulary taught in unit6-1-a's matching exercise.",
        sources: ["[7]", "[12]"],
      },
      {
        type: "multiple_choice",
        id: "unit6-pool4",
        prompt: "What does 'dromodromo' mean?",
        choices: ["red", "yellow", "pink", "purple"],
        answer: 1,
        explanation: "'dromodromo' means yellow — from the vocabulary taught in unit6-1-a's matching exercise.",
        sources: ["[7]", "[12]"],
      },
      {
        type: "multiple_choice",
        id: "unit6-pool5",
        prompt: "What does 'lokaloka' mean?",
        choices: ["black", "brown", "purple", "blue"],
        answer: 2,
        explanation: "'lokaloka' means purple — from the vocabulary taught in unit6-1-b's matching exercise.",
        sources: ["[7]", "[12]"],
      },
      {
        type: "multiple_choice",
        id: "unit6-pool6",
        prompt: "What does 'seninawanawa' mean?",
        choices: ["orange", "black", "brown", "blue"],
        answer: 0,
        explanation: "'seninawanawa' means orange — from the vocabulary taught in unit6-1-b's matching exercise.",
        sources: ["[7]", "[12]"],
      },
      {
        type: "multiple_choice",
        id: "unit6-pool7",
        prompt: "What does 'masikuvui' mean?",
        choices: ["white", "brown", "pink", "purple"],
        answer: 1,
        explanation: "'masikuvui' means brown — from the vocabulary taught in unit6-1-b's matching exercise.",
        sources: ["[7]", "[12]"],
      },
      {
        type: "multiple_choice",
        id: "unit6-pool8",
        prompt: "What does 'piqi' mean?",
        choices: ["white", "blue", "orange", "pink"],
        answer: 3,
        explanation: "'piqi' means pink — from the vocabulary taught in unit6-1-b's matching exercise.",
        sources: ["[7]", "[12]"],
      },
      {
        type: "cloze",
        id: "unit6-g1",
        prompt: "Sa ___ na vale.",
        translation: "The house is white.",
        answer: "vulavula",
        explanation: "A describing word can take the verb slot at the front: Sa vulavula na vale, just like Sa levu na vale 'The house is big' (Lessons in Fijian, Ch. 3).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit6-g2",
        prompt: "Where does the colour word go in 'the red house'?",
        choices: ["After the noun: na vale damudamu", "Before the noun: na damudamu vale", "At the very start: damudamu na vale", "After na: na damudamu na vale"],
        answer: 0,
        explanation: "Attribution: the describing word follows the noun — na vale levu 'the big house', na vale damudamu 'the red house' (Lessons in Fijian, Ch. 2).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit6-g3",
        prompt: "In 'na yanuyanu nuku vula', what does 'vula' describe?",
        choices: ["The sand is white", "The island is new", "The moon is out", "The sand is wet"],
        answer: 0,
        explanation: "Vula (short for vulavula) is used as an adjective in compounds: nuku vula 'white sand', so na yanuyanu nuku vula is 'the white-sand island' (Lessons in Fijian, Ch. 5).",
        sources: ["[1]"],
      },
    ],
  },

  "unit7": {
    title: "Food & Drink",
    description: "Learn words for common foods, drinks, and meals",
    xp: 120,
    sessionSize: 7, // number of exercises drawn from the pool per practice attempt (matches original lesson length)
    skills: [1, 4],
    note: "Food and drink have their own words for 'my': kequ for things you eat (na kequ dalo 'my taro') and mequ for things you drink (na mequ wai 'my water'). Want to eat? Au via kana. Want food? Au vinakata na kakana — via takes a verb, vinakata takes a noun (Lessons in Fijian, Ch. 4, 5).",
    culture: [
      { text: "Yaqona (kava) has its own drinking house, the vale ni yaqona.", sources: ["[1]"], ref: "Ch. 3" },
      { text: "It is also a cash crop: Na yaqona e dau volitaki me rawa kina na lavo 'Yaqona is often sold to earn money'.", sources: ["[1]"], ref: "Ch. 7" }
    ],
    exercises: [
            {
        type: "matching",
        id: "unit7-1-a",
        prompt: "Match the Fijian food word to its English (Part 1 of 3)",
        pairs: [
          { english: "food / eat", fijian: "kakana" },
          { english: "fish", fijian: "ika" },
          { english: "meat", fijian: "lewe" },
          { english: "taro", fijian: "dalo" },
          { english: "cassava", fijian: "tavioka" }
        ],
        sources: ["[1]", "[6]", "[7]", "[8]"],
        explanation: 'Staple foods: kakana (food), ika (fish), lewe (meat), dalo (taro), tavioka (cassava) — dalo is the traditional ceremonial food.',
      },
      {
        type: "matching",
        id: "unit7-1-b",
        prompt: "Match the Fijian food word to its English (Part 2 of 3)",
        pairs: [
          { english: "coconut", fijian: "niu" },
          { english: "water", fijian: "wai" },
          { english: "rice", fijian: "raisi" },
          { english: "bread", fijian: "madrai" }
        ],
        sources: ["[14]", "[1]", "[6]", "[7]", "[8]"],
        explanation: 'Derived foods: niu (coconut), wai (water), rais (rice), madrai (bread) — rais and madrai are English loanwords.',
      },
      {
        type: "matching",
        id: "unit7-1-c",
        prompt: "Match the Fijian food word to its English (Part 3 of 3)",
        pairs: [
          { english: "coffee", fijian: "kofi" },
          { english: "tea", fijian: "ti" },
          { english: "beer", fijian: "bia" },
          { english: "greens (Fijian spinach)", fijian: "bele" }
        ],
        sources: ["[1]", "[6]", "[7]", "[8]"],
        explanation: 'Drinks and greens: kofi (coffee), ti (tea), bia (beer), bele (Fijian spinach) — ti and bia are English loanwords.',
      },
                  {
        type: "multiple_choice",
        id: "unit7-2",
        prompt: "What does 'dalo' mean?",
        choices: ["cassava", "taro", "breadfruit", "coconut"],
        answer: 1,
        explanation: "Dalo is the Fijian word for taro, a staple root crop. [1][6][8]",
        sources: ["[1]", "[6]", "[8]"]
      },
      {
        type: "sentence_builder",
        id: "unit7-3",
        prompt: "Build: 'I eat'",
        words: ["au", "kana", "rogo", "vaka", "tukana"],
        answer: "Au kana",
        note: "kana is 'eat' with no object. With an object it changes to kania: Au kania na dalo 'I eat the taro' (Lessons in Fijian, Ch. 6).",
        explanation: "Au kana = 'I eat'. Au marks 'I' and comes before the verb (Lessons in Fijian, Ch. 1).",
        sources: ["[1]"],
      },
      {
        type: "typing",
        id: "unit7-4",
        prompt: "Type the Fijian word for 'water'",
        answer: "wai",
        sources: ["[1]", "[7]", "[8]"],
        explanation: 'Wai simply means water — a basic noun cognate across most Austronesian languages.',
      },
      {
        type: "multiple_choice",
        id: "unit7-5",
        prompt: "How do you say 'I am hungry (I want to eat)'?",
        choices: ["Au via kana", "Au via gunu", "Au kana", "Au vinakata kana"],
        answer: 0,
        explanation: "Au via kana = 'I want to eat / I'm hungry'. Via 'want' is followed only by a verb; Au via gunu means 'I'm thirsty'. With a noun use vinakata: Au vinakata na kakana (Lessons in Fijian, Ch. 4).",
        sources: ["[1]"],
      },
      {
        type: "cloze",
        id: "unit7-6",
        prompt: "Au ___ na dalo.",
        translation: "I eat the taro.",
        answer: "kania",
        explanation: "With an object, kana 'eat' takes its transitive form kania: Au kania na dalo. Without an object it stays kana: Au kana 'I eat' (Lessons in Fijian, Ch. 6).",
        sources: ["[1]"],
      },
      {
        type: "typing",
        id: "unit7-7",
        prompt: "What is 'dalo' in English?",
        answer: "taro",
        explanation: "'Dalo' means taro — a staple food taught in unit7-1-a's matching exercise alongside ika (fish), lewe (meat), and other food words. [1][6][7]",
        sources: ["[1]", "[6]", "[7]"]
      },
    
      {
        type: "multiple_choice",
        id: "unit7-pool1",
        prompt: "What does 'kakana' mean?",
        choices: ["beer", "food / eat", "fish", "bread"],
        answer: 1,
        explanation: "'kakana' means food / eat — from the vocabulary taught in unit7-1-a's matching exercise.",
        sources: ["[1]", "[6]", "[7]", "[8]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pool2",
        prompt: "What does 'ika' mean?",
        choices: ["beer", "fish", "food / eat", "tea"],
        answer: 1,
        explanation: "'ika' means fish — from the vocabulary taught in unit7-1-a's matching exercise.",
        sources: ["[1]", "[6]", "[7]", "[8]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pool3",
        prompt: "What does 'lewe' mean?",
        choices: ["coffee", "greens (Fijian spinach)", "food / eat", "meat"],
        answer: 3,
        explanation: "'lewe' means meat — from the vocabulary taught in unit7-1-a's matching exercise.",
        sources: ["[1]", "[6]", "[7]", "[8]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pool4",
        prompt: "What does 'tavioka' mean?",
        choices: ["coconut", "cassava", "taro", "beer"],
        answer: 1,
        explanation: "'tavioka' means cassava — from the vocabulary taught in unit7-1-a's matching exercise.",
        sources: ["[1]", "[6]", "[7]", "[8]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pool5",
        prompt: "What does 'niu' mean?",
        choices: ["bread", "meat", "coconut", "coffee"],
        answer: 2,
        explanation: "'niu' means coconut — from the vocabulary taught in unit7-1-b's matching exercise.",
        sources: ["[1]", "[6]", "[7]", "[8]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pool6",
        prompt: "What does 'raisi' mean?",
        choices: ["meat", "rice", "beer", "taro"],
        answer: 1,
        explanation: "'raisi' means rice — from the vocabulary taught in unit7-1-b's matching exercise.",
        sources: ["[14]", "[1]", "[6]", "[7]", "[8]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pool7",
        prompt: "What does 'madrai' mean?",
        choices: ["meat", "bread", "rice", "food / eat"],
        answer: 1,
        explanation: "'madrai' means bread — from the vocabulary taught in unit7-1-b's matching exercise.",
        sources: ["[1]", "[6]", "[7]", "[8]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pool8",
        prompt: "What does 'kofi' mean?",
        choices: ["food / eat", "greens (Fijian spinach)", "coffee", "water"],
        answer: 2,
        explanation: "'kofi' means coffee — from the vocabulary taught in unit7-1-c's matching exercise.",
        sources: ["[1]", "[6]", "[7]", "[8]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pool9",
        prompt: "What does 'ti' mean?",
        choices: ["meat", "water", "tea", "greens (Fijian spinach)"],
        answer: 2,
        explanation: "'ti' means tea — from the vocabulary taught in unit7-1-c's matching exercise.",
        sources: ["[1]", "[6]", "[7]", "[8]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pool10",
        prompt: "What does 'bia' mean?",
        choices: ["greens (Fijian spinach)", "tea", "coffee", "beer"],
        answer: 3,
        explanation: "'bia' means beer — from the vocabulary taught in unit7-1-c's matching exercise.",
        sources: ["[1]", "[6]", "[7]", "[8]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pool11",
        prompt: "What does 'bele' mean?",
        choices: ["greens (Fijian spinach)", "taro", "cassava", "bread"],
        answer: 0,
        explanation: "'bele' means greens (Fijian spinach) — from the vocabulary taught in unit7-1-c's matching exercise.",
        sources: ["[1]", "[6]", "[7]", "[8]"],
      },
    
      {
        type: "matching",
        id: "unit7-d1-a",
        prompt: "Match the new Fijian food and drink words to its English meaning (Part 1 of 2) — from Gatty's dictionary",
        pairs: [
          { fijian: "apolo", english: "apple" },
          { fijian: "aisi", english: "ice" },
          { fijian: "kawai", english: "yam" },
          { fijian: "kulu", english: "breadfruit" },
          { fijian: "bini", english: "peas / beans" },
          { fijian: "bisikete", english: "biscuit" },
        ],
        sources: ["[13]"],
        explanation: "New vocabulary from Gatty's Fijian-English Dictionary (2009): apolo (apple), aisi (ice), kawai (yam), kulu (breadfruit), bini (peas / beans), bisikete (biscuit).",
      },
      {
        type: "matching",
        id: "unit7-d1-b",
        prompt: "Match the new Fijian food and drink words to its English meaning (Part 2 of 2) — from Gatty's dictionary",
        pairs: [
          { fijian: "boro", english: "cabbage / mustard greens" },
          { fijian: "bu", english: "drinking coconut" },
        ],
        sources: ["[13]"],
        explanation: "New vocabulary from Gatty's Fijian-English Dictionary (2009): boro (cabbage / mustard greens), bu (drinking coconut).",
      },
      {
        type: "multiple_choice",
        id: "unit7-d1-mc1",
        prompt: "What does 'apolo' mean?",
        choices: ["apple", "cassava", "water", "yam"],
        answer: 0,
        explanation: "'apolo' means apple — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-d1-mc2",
        prompt: "What does 'aisi' mean?",
        choices: ["breadfruit", "apple", "ice", "food / eat"],
        answer: 2,
        explanation: "'aisi' means ice — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-d1-mc3",
        prompt: "What does 'kawai' mean?",
        choices: ["yam", "food / eat", "cabbage / mustard greens", "biscuit"],
        answer: 0,
        explanation: "'kawai' means yam — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-d1-mc4",
        prompt: "What does 'kulu' mean?",
        choices: ["apple", "coffee", "cabbage / mustard greens", "breadfruit"],
        answer: 3,
        explanation: "'kulu' means breadfruit — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-d1-mc5",
        prompt: "What does 'bini' mean?",
        choices: ["beer", "peas / beans", "breadfruit", "drinking coconut"],
        answer: 1,
        explanation: "'bini' means peas / beans — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-d1-mc6",
        prompt: "What does 'bisikete' mean?",
        choices: ["biscuit", "meat", "beer", "rice"],
        answer: 0,
        explanation: "'bisikete' means biscuit — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-d1-mc7",
        prompt: "What does 'boro' mean?",
        choices: ["meat", "rice", "fish", "cabbage / mustard greens"],
        answer: 3,
        explanation: "'boro' means cabbage / mustard greens — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-d1-mc8",
        prompt: "What does 'bu' mean?",
        choices: ["greens (Fijian spinach)", "drinking coconut", "breadfruit", "water"],
        answer: 1,
        explanation: "'bu' means drinking coconut — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-g1",
        prompt: "How do you say 'my taro'?",
        choices: ["na kequ dalo", "na noqu dalo", "na mequ dalo", "na daloqu"],
        answer: 0,
        explanation: "Things you eat take the ke- possessive: kequ 'my', kemu 'your', kena 'his/her' (Lessons in Fijian, Ch. 5).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-g2",
        prompt: "How do you say 'your water'?",
        choices: ["na memu wai", "na kemu wai", "na nomu wai", "na waimu"],
        answer: 0,
        explanation: "Things you drink take the me- possessive: mequ, memu, mena (Lessons in Fijian, Ch. 5).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-g3",
        prompt: "Which possessive does tavako 'tobacco' take?",
        choices: ["ke- (like food): na kena tavako", "me- (like drinks): na mena tavako", "no- (other things): na nona tavako", "An ending: na tavakona"],
        answer: 0,
        explanation: "The classes can surprise English speakers: tobacco is classed with edibles, so it's na kena tavako; Sa oti na kequ tavako 'I'm out of cigarettes' (Lessons in Fijian, Ch. 5).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-g4",
        prompt: "Which possessive does moli 'citrus fruit' take?",
        choices: ["me- (like drinks)", "ke- (like food)", "no- (other things)", "An ending"],
        answer: 0,
        explanation: "Moli is classed as a drinkable: na mena moli. The book advises learning each noun with its marker, like gender in French or German (Lessons in Fijian, Ch. 5).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-g5",
        prompt: "Taro is normally food (na kena dalo). Which possessive is used when taro is a product for SALE at market?",
        choices: ["no- : na nona dalo", "ke- : na kena dalo", "me- : na mena dalo", "none"],
        answer: 0,
        explanation: "Classes are fairly rigid, but they can cross over: dalo spoken of as a marketable product takes the no- possessive (Lessons in Fijian, Ch. 5).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-g6",
        prompt: "Which means 'I want food'?",
        choices: ["Au vinakata na kakana", "Au via kakana", "Au via na kakana", "Au kana vinakata"],
        answer: 0,
        explanation: "Via 'want' is followed only by a verb (Au via kana 'I want to eat'). With a noun as the object, use vinakata: Au vinakata na kakana (Lessons in Fijian, Ch. 4).",
        sources: ["[1]"],
      },
      {
        type: "sentence_builder",
        id: "unit7-g7",
        prompt: "Build: 'I'm thirsty' (I want to drink)",
        words: ["au", "via", "gunu", "vinakata", "kana", "na"],
        answer: "Au via gunu",
        explanation: "Au via gunu = 'I want to drink / I'm thirsty'. Via goes straight before the verb (Lessons in Fijian, Ch. 4).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-g8",
        prompt: "What does 'na qau i katalau' mean?",
        choices: ["my breakfast", "your breakfast", "his breakfast", "the breakfast table"],
        answer: 0,
        explanation: "Qau is another word for kequ 'my (food)' and is used wherever the ke- possessive is needed: Vaka-rautaka na qau i katalau 'Get my breakfast ready' (Lessons in Fijian, Ch. 18).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit7-pc1-a",
        prompt: "Match the new Fijian food and drink words to their English meaning (Part 1 of 4) — from Lessons in Fijian",
        pairs: [
          { fijian: "uvi", english: "yam" },
          { fijian: "dovu", english: "sugar cane" },
          { fijian: "maqo", english: "mango" },
          { fijian: "meleni", english: "melon" },
          { fijian: "weleti", english: "papaya" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): uvi (yam), dovu (sugar cane), maqo (mango), meleni (melon), weleti (papaya).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit7-pc1-b",
        prompt: "Match the new Fijian food and drink words to their English meaning (Part 2 of 4) — from Lessons in Fijian",
        pairs: [
          { fijian: "vudi", english: "a kind of banana" },
          { fijian: "jaina", english: "Chinese banana" },
          { fijian: "rourou", english: "taro leaves" },
          { fijian: "moli", english: "citrus fruit" },
          { fijian: "wai ni moli", english: "lemon juice" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): vudi (a kind of banana), jaina (Chinese banana), rourou (taro leaves), moli (citrus fruit), wai ni moli (lemon juice).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit7-pc1-c",
        prompt: "Match the new Fijian food and drink words to their English meaning (Part 3 of 4) — from Lessons in Fijian",
        pairs: [
          { fijian: "suka", english: "sugar" },
          { fijian: "yaqona", english: "kava" },
          { fijian: "i coi", english: "fish or meat eaten with a starch" },
          { fijian: "vavi", english: "cooked in an earth oven" },
          { fijian: "vaka-lolo", english: "cooked in coconut milk" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): suka (sugar), yaqona (kava), i coi (fish or meat eaten with a starch), vavi (cooked in an earth oven), vaka-lolo (cooked in coconut milk).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit7-pc1-d",
        prompt: "Match the new Fijian food and drink words to their English meaning (Part 4 of 4) — from Lessons in Fijian",
        pairs: [
          { fijian: "tavuteke", english: "fried" },
          { fijian: "buta", english: "cooked, ready to eat" },
          { fijian: "i katalau", english: "breakfast" },
          { fijian: "vaka-sigalevu", english: "lunch (midday meal)" },
          { fijian: "vaka-yakavi", english: "dinner (evening meal)" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): tavuteke (fried), buta (cooked, ready to eat), i katalau (breakfast), vaka-sigalevu (lunch (midday meal)), vaka-yakavi (dinner (evening meal)).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pc1-mc1",
        prompt: "What does 'uvi' mean?",
        choices: ["fried", "Chinese banana", "sugar", "yam"],
        answer: 3,
        explanation: "'uvi' means yam — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pc1-mc2",
        prompt: "What does 'dovu' mean?",
        choices: ["coconut", "sugar cane", "cabbage / mustard greens", "coffee"],
        answer: 1,
        explanation: "'dovu' means sugar cane — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pc1-mc3",
        prompt: "What does 'maqo' mean?",
        choices: ["coffee", "taro", "peas / beans", "mango"],
        answer: 3,
        explanation: "'maqo' means mango — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pc1-mc4",
        prompt: "What does 'meleni' mean?",
        choices: ["dinner (evening meal)", "fried", "taro", "melon"],
        answer: 3,
        explanation: "'meleni' means melon — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pc1-mc5",
        prompt: "What does 'weleti' mean?",
        choices: ["papaya", "ice", "a kind of banana", "sugar"],
        answer: 0,
        explanation: "'weleti' means papaya — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pc1-mc6",
        prompt: "What does 'vudi' mean?",
        choices: ["water", "cassava", "sugar", "a kind of banana"],
        answer: 3,
        explanation: "'vudi' means a kind of banana — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pc1-mc7",
        prompt: "What does 'jaina' mean?",
        choices: ["apple", "citrus fruit", "Chinese banana", "food / eat"],
        answer: 2,
        explanation: "'jaina' means Chinese banana — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pc1-mc8",
        prompt: "What does 'rourou' mean?",
        choices: ["Chinese banana", "fish", "taro leaves", "sugar"],
        answer: 2,
        explanation: "'rourou' means taro leaves — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pc1-mc9",
        prompt: "What does 'moli' mean?",
        choices: ["citrus fruit", "meat", "rice", "cassava"],
        answer: 0,
        explanation: "'moli' means citrus fruit — from the Peace Corps course, Lessons in Fijian (1968), Ch. 4.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pc1-mc10",
        prompt: "What does 'wai ni moli' mean?",
        choices: ["cooked in coconut milk", "coffee", "lemon juice", "meat"],
        answer: 2,
        explanation: "'wai ni moli' means lemon juice — from the Peace Corps course, Lessons in Fijian (1968), Ch. 4.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pc1-mc11",
        prompt: "What does 'suka' mean?",
        choices: ["coffee", "sugar", "peas / beans", "papaya"],
        answer: 1,
        explanation: "'suka' means sugar — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pc1-mc12",
        prompt: "What does 'yaqona' mean?",
        choices: ["breadfruit", "kava", "beer", "lunch (midday meal)"],
        answer: 1,
        explanation: "'yaqona' means kava — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pc1-mc13",
        prompt: "What does 'i coi' mean?",
        choices: ["drinking coconut", "taro leaves", "taro", "fish or meat eaten with a starch"],
        answer: 3,
        explanation: "'i coi' means fish or meat eaten with a starch — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pc1-mc14",
        prompt: "What does 'vavi' mean?",
        choices: ["breadfruit", "biscuit", "cooked in an earth oven", "coconut"],
        answer: 2,
        explanation: "'vavi' means cooked in an earth oven — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pc1-mc15",
        prompt: "What does 'vaka-lolo' mean?",
        choices: ["cooked in coconut milk", "sugar", "fish", "mango"],
        answer: 0,
        explanation: "'vaka-lolo' means cooked in coconut milk — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pc1-mc16",
        prompt: "What does 'tavuteke' mean?",
        choices: ["fried", "citrus fruit", "yam", "cabbage / mustard greens"],
        answer: 0,
        explanation: "'tavuteke' means fried — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pc1-mc17",
        prompt: "What does 'buta' mean?",
        choices: ["cassava", "cooked, ready to eat", "coffee", "apple"],
        answer: 1,
        explanation: "'buta' means cooked, ready to eat — from the Peace Corps course, Lessons in Fijian (1968), Ch. 7.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pc1-mc18",
        prompt: "What does 'i katalau' mean?",
        choices: ["breakfast", "coffee", "coconut", "kava"],
        answer: 0,
        explanation: "'i katalau' means breakfast — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pc1-mc19",
        prompt: "What does 'vaka-sigalevu' mean?",
        choices: ["lunch (midday meal)", "drinking coconut", "Chinese banana", "ice"],
        answer: 0,
        explanation: "'vaka-sigalevu' means lunch (midday meal) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 10.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit7-pc1-mc20",
        prompt: "What does 'vaka-yakavi' mean?",
        choices: ["breadfruit", "tea", "kava", "dinner (evening meal)"],
        answer: 3,
        explanation: "'vaka-yakavi' means dinner (evening meal) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 10.",
        sources: ["[1]"],
      },
    ],
  },

  "unit8": {
    title: "Question Words",
    description: "Ask 'what', 'who', 'where', 'when', and 'how many'",
    xp: 110,
    sessionSize: 6, // number of exercises drawn from the pool per practice attempt (matches original lesson length)
    skills: [3, 4],
    note: "Questions keep the statement's word order, and yes/no questions just use question intonation. Question words: cava 'what', cei 'who', vei 'where', naica 'when', vica 'how many'. After a noun, cava means 'which': Na koro cava? 'Which village?' (Lessons in Fijian, Ch. 2, 14).",
    culture: [
      { text: "Beka softens a question so it doesn't sound abrupt: A cava beka oqō? 'What's this, please?'", sources: ["[1]", "[9]"], ref: "Ch. 1" },
      { text: "Kai means someone from a place, so E kai vei o koya? asks 'Where is he from?'. It was once said only of men; now it is used for women too.", sources: ["[1]"], ref: "Ch. 2" }
    ],
    exercises: [
            {
              type: "matching",
              id: "unit8-1-a",
              prompt: "Match the question word to its meaning (Part 1 of 2)",
              pairs: [
                { fijian: "cava", english: "what" },
                { fijian: "cei", english: "who" },
                { fijian: "vei", english: "where" },
                { fijian: "naica", english: "when" },
              ],
              explanation: "Question words: cava 'what', cei 'who', vei 'where', naica 'when'. E vei na mākete? 'Where's the market?' (Lessons in Fijian, Ch. 1), (Lessons in Fijian, Ch. 14).",
              sources: ["[1]"],
            },
      {
        type: "matching",
        id: "unit8-1-b",
        prompt: "Match the question word to its meaning (Part 2 of 2)",
        pairs: [
          { fijian: "e vica", english: "how many / how much" },
          { fijian: "vakacava", english: "how" },
          { fijian: "sega ni", english: "not" },
        ],
        explanation: "vica asks 'how many / how much' (E vica na isau? 'How much is it?'); vaka-cava asks 'how' or 'what about'; sega ni makes a verb negative (Lessons in Fijian, Ch. 4), (Lessons in Fijian, Ch. 14).",
        sources: ["[1]"],
      },
            {
        type: "multiple_choice",
        id: "unit8-2",
        prompt: "Which word means 'what'?",
        choices: ["cei", "cava", "naica", "vakacava"],
        answer: 1,
        explanation: "'cava' = what. Remember C is pronounced 'th'. [1][5][8][9]",
        sources: ["[1]", "[5]", "[8]", "[9]"]
      },
      {
        type: "sentence_builder",
        id: "unit8-3",
        prompt: "Build the question: 'What is your name?' (polite)",
        words: ["o", "cei", "na", "yacamunī", "ko", "iko"],
        answer: "O cei na yacamunī?",
        note: "-munī is the polite 'your'; to a friend you can say O cei na yacamu? (Lessons in Fijian, Ch. 1), (Lessons in Fijian, Ch. 6).",
        explanation: "O cei na yacamunī? asks 'What's your name?' — literally 'Who is your name?'. Fijian uses cei 'who' for names. Reply: Na yacaqu o Rusi 'My name is Rusi' (Lessons in Fijian, Ch. 1).",
        sources: ["[1]"],
      },
      {
        type: "typing",
        id: "unit8-4",
        prompt: "Type the Fijian word for 'how many'",
        answer: "e vica",
        explanation: "E vica ...? = 'How many / how much ...?'. Vica takes the same slot as a number: E vica na gone? 'How many children?' — answer E rua na gone 'There are two children' (Lessons in Fijian, Ch. 3), (Lessons in Fijian, Ch. 14).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit8-5",
        prompt: "How do you say 'Where are you from?' (polite)",
        choices: ["Onī lako mai vei?", "O iko mai vei?", "Cei sa mai?", "Ko iko mai vei?"],
        answer: 0,
        explanation: "Onī lako mai vei? = 'Where do you come from?' Onī is the polite 'you' for one person; vei means 'where'. Answer: Au lako mai Hawaii (Lessons in Fijian, Ch. 1).",
        sources: ["[1]"],
      },
      {
        type: "typing",
        id: "unit8-6",
        prompt: "Type the Fijian word for 'what'",
        answer: "cava",
        explanation: "'Cava' means what: A cava oqō? 'What's this?'. After a noun it means 'which': Na koro cava? 'Which village?' (Lessons in Fijian, Ch. 2).",
        sources: ["[1]"],
      },
    
      {
        type: "multiple_choice",
        id: "unit8-pool1",
        prompt: "What does 'cei' mean?",
        choices: ["what", "who", "how many / how much", "not"],
        answer: 1,
        explanation: "'cei' means who — from the vocabulary taught in unit8-1-a's matching exercise.",
        sources: ["[1]", "[5]", "[8]", "[9]"],
      },
      {
        type: "multiple_choice",
        id: "unit8-pool2",
        prompt: "What does 'vei' mean?",
        choices: ["how", "where", "who", "not"],
        answer: 1,
        explanation: "'vei' means where: E vei na nomu vale? 'Where is your house?' (Lessons in Fijian, Ch. 14).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit8-pool3",
        prompt: "What does 'naica' mean?",
        choices: ["when", "how", "where / this place", "how many / how much"],
        answer: 0,
        explanation: "'naica' means when — from the vocabulary taught in unit8-1-a's matching exercise.",
        sources: ["[1]", "[5]", "[8]", "[9]"],
      },
      {
        type: "multiple_choice",
        id: "unit8-pool4",
        prompt: "What does 'vakacava' mean?",
        choices: ["what", "how", "who", "where"],
        answer: 1,
        explanation: "'vaka-cava' means 'how' or 'what about': E mavoa vaka-cava? 'How was he hurt?'; Vaka-cava na nomu waqa? 'What about your boat?' (Lessons in Fijian, Ch. 6), (Lessons in Fijian, Ch. 12).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit8-pool5",
        prompt: "What does 'sega ni' mean?",
        choices: ["where / this place", "how", "when", "not"],
        answer: 3,
        explanation: "'sega ni' means not — from the vocabulary taught in unit8-1-b's matching exercise.",
        sources: ["[1]", "[5]", "[8]", "[9]"],
      },
      {
        type: "multiple_choice",
        id: "unit8-g1",
        prompt: "What does 'Na koro cava?' mean?",
        choices: ["Which village?", "What is a village?", "Where is the village?", "Whose village?"],
        answer: 0,
        explanation: "After a noun, cava means 'which': Na koro cava? 'Which village?', Na lēsoni cava? 'Which lesson?' (Lessons in Fijian, Ch. 2).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit8-g2",
        prompt: "What does 'O sā yabaki vica?' mean?",
        choices: ["How old are you?", "How many years ago?", "What year is it?", "How long will you stay?"],
        answer: 0,
        explanation: "Literally 'You are how-many years?' — vica asks 'how many' (Lessons in Fijian, Ch. 14).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit8-g3",
        prompt: "What does 'Sā vica beka na kaloko?' mean?",
        choices: ["What time is it?", "How many clocks are there?", "When does it start?", "How much is the clock?"],
        answer: 0,
        explanation: "Kaloko is 'clock' (from English); beka softens the question (Lessons in Fijian, Ch. 1, 14).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit8-g4",
        prompt: "What does 'E kai vei o koya?' mean?",
        choices: ["Where is he from?", "Where is he going?", "Who is he?", "When did he come?"],
        answer: 0,
        explanation: "Kai means 'native of a place', so E kai vei? asks where someone is from. E kai Viti o koya 'He's Fijian' (Lessons in Fijian, Ch. 2, 14).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit8-g5",
        prompt: "How do you turn 'E kai Viti o koya' (He's Fijian) into 'Is he Fijian?'",
        choices: ["Say the same words with question intonation", "Put cava at the start", "Move o koya to the front", "Add se at the end"],
        answer: 0,
        explanation: "Yes/no questions keep the statement's word order; only the intonation changes. To answer yes, add Io and use statement intonation: Io, e kai Viti o koya (Lessons in Fijian, Ch. 2).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit8-g6",
        prompt: "'E a sega ni lako?' (Didn't he go?) He did NOT go. How do you answer?",
        choices: ["Io, e a sega ni lako", "Sega, e a sega ni lako", "Io, e a lako", "Sega, e a lako"],
        answer: 0,
        explanation: "English answers the sense ('No, he didn't'). Fijian answers the construction: 'Yes (that's right), he didn't go' = Io, e a sega ni lako (Lessons in Fijian, Ch. 4).",
        sources: ["[1]"],
      },
      {
        type: "sentence_builder",
        id: "unit8-g7",
        prompt: "Build the question: 'Whose house is this?'",
        words: ["na", "vale", "nei", "cei", "oqō", "noqu"],
        answer: "Na vale nei cei oqō?",
        explanation: "Nei cei? = 'whose?' — nei is the possessive used with names and cei. For food it's kei cei, for drinks mei cei (Lessons in Fijian, Ch. 12, 14).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit8-g8",
        prompt: "What does 'A cava oqō?' mean?",
        choices: ["What's this?", "What's that over there?", "Who is this?", "Where is this?"],
        answer: 0,
        explanation: "Oqō is 'this (near me)'; the answer starts with oqori 'that (near you)': Oqori na vū ni niu 'That's a coconut tree' (Lessons in Fijian, Ch. 2).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit8-g9",
        prompt: "What does 'Baleta na cava?' mean?",
        choices: ["Why?", "What for?", "Which one?", "How?"],
        answer: 0,
        explanation: "Baleta means 'because', so Baleta na cava? is 'Because of what? — Why?' (Lessons in Fijian, Ch. 6, 8).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit8-g10",
        prompt: "What does 'E naica o lako kina?' mean?",
        choices: ["When are you going?", "Where are you going?", "Why are you going?", "Who is going?"],
        answer: 0,
        explanation: "Naica = when. When the question word comes first, kina fills the gap the time phrase left behind (Lessons in Fijian, Ch. 14).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit8-pc1-a",
        prompt: "Match the new Fijian question words to their English meaning — from Lessons in Fijian",
        pairs: [
          { fijian: "baleta na cava", english: "why" },
          { fijian: "vaka-evei", english: "how about / how" },
          { fijian: "na gauna cava", english: "what time / when" },
          { fijian: "se", english: "or / whether" },
          { fijian: "beka", english: "perhaps (softens a question)" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): baleta na cava (why), vaka-evei (how about / how), na gauna cava (what time / when), se (or / whether), beka (perhaps (softens a question)).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit8-pc1-mc1",
        prompt: "What does 'baleta na cava' mean?",
        choices: ["why", "perhaps (softens a question)", "not", "where"],
        answer: 0,
        explanation: "'baleta na cava' means why — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit8-pc1-mc2",
        prompt: "What does 'vaka-evei' mean?",
        choices: ["perhaps (softens a question)", "why", "not", "how about / how"],
        answer: 3,
        explanation: "'vaka-evei' means how about / how — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit8-pc1-mc3",
        prompt: "What does 'na gauna cava' mean?",
        choices: ["who", "what time / when", "not", "how"],
        answer: 1,
        explanation: "'na gauna cava' means what time / when — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit8-pc1-mc4",
        prompt: "What does 'se' mean?",
        choices: ["perhaps (softens a question)", "or / whether", "why", "not"],
        answer: 1,
        explanation: "'se' means or / whether — from the Peace Corps course, Lessons in Fijian (1968), Ch. 12.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit8-pc1-mc5",
        prompt: "What does 'beka' mean in a question?",
        choices: ["how about / how", "who", "why", "perhaps (softens a question)"],
        answer: 3,
        explanation: "'beka' means perhaps (softens a question) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 1.",
        sources: ["[1]"],
      },
    ],
  },

  "unit9": {
    title: "Basic Verbs",
    description: "Learn common verbs — eat, drink, go, come, see, know, and more",
    xp: 130,
    sessionSize: 6, // number of exercises drawn from the pool per practice attempt (matches original lesson length)
    skills: [7, 9, 10],
    note: "The verb usually comes first and the doer last: E cakacaka tiko o koya 'He is working'. Tense markers follow the subject marker: a = past, na = future (E a lako 'he went', E na lako 'he will go'). Tiko after a verb shows ongoing or habitual action. Sa and e are often interchangeable (Lessons in Fijian, Ch. 3, 4).",
    exercises: [
            {
              type: "matching",
              id: "unit9-1-a",
              prompt: "Match the Fijian verb to its English meaning (Part 1 of 2)",
              pairs: [
                { fijian: "kana", english: "eat" },
                { fijian: "gunu", english: "drink" },
                { fijian: "lako", english: "go" },
                { fijian: "mai", english: "come" },
                { fijian: "rai", english: "see" },
                { fijian: "rogo", english: "hear" },
              ],
              explanation: "Basic verbs. Mai is really a direction word meaning 'toward the speaker' — lako mai 'come (here)' (Lessons in Fijian, Ch. 3), (Lessons in Fijian, Ch. 6).",
              sources: ["[1]", "[5]", "[7]", "[9]"],
            },
      {
        type: "matching",
        id: "unit9-1-b",
        prompt: "Match the Fijian verb to its English meaning (Part 2 of 2)",
        pairs: [
          { fijian: "kila", english: "know" },
          { fijian: "nanuma", english: "think/remember" },
          { fijian: "cakacaka", english: "work/do" },
          { fijian: "vosa", english: "speak" },
          { fijian: "tau", english: "fall (of rain)" },
        ],
        explanation: "More verbs. With an object, many verbs add an ending: kila → kilā 'know it', caka → cakava 'do it' (Lessons in Fijian, Ch. 6). Per the 2026 Peace Corps manual, vosa is 'speak' (p. 21) and tau is 'fall' (E tau na uca 'The rain falls', p. 53).",
        sources: ["[14]", "[1]", "[5]", "[7]", "[9]"],
      },
            {
        type: "multiple_choice",
        id: "unit9-2",
        prompt: "Which verb means 'go'?",
        choices: ["mai", "lako", "kana", "rai"],
        answer: 1,
        explanation: "'lako' = go. 'mai' = come. Remember the 'c' in 'cakacaka' is 'th'. [1][7][9]",
        sources: ["[1]", "[7]", "[9]"]
      },
      {
        type: "sentence_builder",
        id: "unit9-3",
        prompt: "Build: 'I go'",
        words: ["au", "lako", "koya", "kana", "talo"],
        answer: "Au lako",
        note: "Add a tense marker after au when you need one: Au a lako 'I went', Au na lako 'I will go' (Lessons in Fijian, Ch. 4).",
        explanation: "Au lako = 'I go'. The marker au ('I') comes first, then the verb (Lessons in Fijian, Ch. 1).",
        sources: ["[1]"],
      },
      {
        type: "typing",
        id: "unit9-4",
        prompt: "Type the Fijian verb for 'to hear/listen'",
        answer: "rogo",
        explanation: "Rogo means hear. With an object it becomes rogoca: O rogoca vei cei na i tukutuku oqō? 'Who did you hear this news from?' (Lessons in Fijian, Ch. 10), (Lessons in Fijian, Ch. 14).",
        sources: ["[7]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit9-5",
        prompt: "How do you say 'Can you speak English?'",
        choices: ["E rawa ni o vosa vaka-Vālagi?", "Au sega ni kilā", "O sā bula?", "Kerekere vosa"],
        answer: 0,
        explanation: "E rawa ni o ... ? = 'Can you ...?' (literally 'Is it possible that you ...?'). Vosa vaka-Vālagi means 'speak English' (Lessons in Fijian, Ch. 1), (Lessons in Fijian, Ch. 7).",
        sources: ["[1]"],
      },
      {
        type: "typing",
        id: "unit9-6",
        prompt: "Type the Fijian word for 'drink'",
        answer: "gunu",
        explanation: "'Gunu' means drink — one of the basic action verbs taught in unit9-1-a's matching exercise alongside kana (eat), lako (go), and mai (come). [1][5][7][9]",
        sources: ["[1]", "[5]", "[7]", "[9]"]
      },
    
      {
        type: "multiple_choice",
        id: "unit9-pool1",
        prompt: "What does 'kana' mean?",
        choices: ["see", "work/do", "eat", "think/remember"],
        answer: 2,
        explanation: "'kana' means eat — from the vocabulary taught in unit9-1-a's matching exercise.",
        sources: ["[1]", "[5]", "[7]", "[9]"],
      },
      {
        type: "multiple_choice",
        id: "unit9-pool2",
        prompt: "What does 'mai' mean?",
        choices: ["go", "come", "give", "know"],
        answer: 1,
        explanation: "'mai' means come — from the vocabulary taught in unit9-1-a's matching exercise.",
        sources: ["[1]", "[5]", "[7]", "[9]"],
      },
      {
        type: "multiple_choice",
        id: "unit9-pool3",
        prompt: "What does 'rai' mean?",
        choices: ["say/tell", "know", "see", "think/remember"],
        answer: 2,
        explanation: "'rai' means see — from the vocabulary taught in unit9-1-a's matching exercise.",
        sources: ["[1]", "[5]", "[7]", "[9]"],
      },
      {
        type: "multiple_choice",
        id: "unit9-pool4",
        prompt: "What does 'kila' mean?",
        choices: ["know", "come", "eat", "give"],
        answer: 0,
        explanation: "'kila' means know — from the vocabulary taught in unit9-1-b's matching exercise.",
        sources: ["[1]", "[5]", "[7]", "[9]"],
      },
      {
        type: "multiple_choice",
        id: "unit9-pool5",
        prompt: "What does 'nanuma' mean?",
        choices: ["give", "see", "drink", "think/remember"],
        answer: 3,
        explanation: "'nanuma' means think/remember — from the vocabulary taught in unit9-1-b's matching exercise.",
        sources: ["[1]", "[5]", "[7]", "[9]"],
      },
      {
        type: "multiple_choice",
        id: "unit9-pool6",
        prompt: "What does 'cakacaka' mean?",
        choices: ["eat", "know", "drink", "work/do"],
        answer: 3,
        explanation: "'cakacaka' means work/do — from the vocabulary taught in unit9-1-b's matching exercise.",
        sources: ["[1]", "[5]", "[7]", "[9]"],
      },
      {
        type: "multiple_choice",
        id: "unit9-pool7",
        prompt: "What does 'vosa' mean?",
        choices: ["speak", "hear", "give", "drink"],
        answer: 0,
        explanation: "'vosa' means speak — from the vocabulary taught in unit9-1-b's matching exercise.",
        sources: ["[14]", "[1]", "[5]", "[7]", "[9]"],
      },
      {
        type: "multiple_choice",
        id: "unit9-pool8",
        prompt: "What does 'tau' mean?",
        choices: ["go", "know", "fall (of rain)", "see"],
        answer: 2,
        explanation: "'tau' means fall (of rain: E tau na uca) — from the vocabulary taught in unit9-1-b's matching exercise.",
        sources: ["[14]", "[1]", "[5]", "[7]", "[9]"],
      },
      {
        type: "multiple_choice",
        id: "unit9-g1",
        prompt: "What does 'E a lako' mean?",
        choices: ["He went", "He will go", "He is going", "He didn't go"],
        answer: 0,
        explanation: "A after the subject marker = past tense: E a lako e nanoa 'He went yesterday' (Lessons in Fijian, Ch. 4).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit9-g2",
        prompt: "What does 'E na lako' mean?",
        choices: ["He will go", "He went", "He is going", "He wants to go"],
        answer: 0,
        explanation: "Na after the subject marker = future tense: E na lako nimataka 'He'll go tomorrow' (Lessons in Fijian, Ch. 4).",
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit9-g3",
        prompt: "What does 'E cakacaka tiko o koya' mean?",
        choices: ["He is working", "He worked", "He will work", "He doesn't work"],
        answer: 0,
        explanation: "Tiko (literally 'stay') after a verb shows an action in progress or a habit (Lessons in Fijian, Ch. 3).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit9-g4",
        prompt: "In 'E moce tiko o Rusi', where is the person doing the action?",
        choices: ["At the end of the sentence", "At the start of the sentence", "Right before the verb", "It is left out"],
        answer: 0,
        explanation: "The comment (E moce tiko 'is sleeping') comes first and the topic (o Rusi) comes last — the reverse of English (Lessons in Fijian, Ch. 3).",
        sources: ["[1]"],
      },
      {
        type: "sentence_builder",
        id: "unit9-g5",
        prompt: "Build: 'Rusi is sleeping'",
        words: ["e", "moce", "tiko", "o", "rusi", "lako", "na"],
        answer: "E moce tiko o Rusi",
        explanation: "E moce tiko o Rusi. Verb phrase first, then the topic, marked with o because Rusi is a name (Lessons in Fijian, Ch. 3).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit9-pc1-a",
        prompt: "Match the new Fijian everyday verbs to their English meaning (Part 1 of 2) — from Lessons in Fijian",
        pairs: [
          { fijian: "cici", english: "run" },
          { fijian: "lesu", english: "return, go back" },
          { fijian: "sili", english: "bathe" },
          { fijian: "vuli", english: "learn, study" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): cici (run), lesu (return, go back), sili (bathe), vuli (learn, study).",
        sources: ["[14]", "[1]"],
      },
      {
        type: "matching",
        id: "unit9-pc1-b",
        prompt: "Match the new Fijian everyday verbs to their English meaning (Part 2 of 2) — from Lessons in Fijian",
        pairs: [
          { fijian: "vola", english: "write" },
          { fijian: "tukuna", english: "say, tell" },
          { fijian: "cakava", english: "do or make (it)" },
          { fijian: "kune", english: "find" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): vola (write), tukuna (say, tell), cakava (do or make (it)), kune (find).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit9-pc1-mc1",
        prompt: "What does 'cici' mean?",
        choices: ["hear", "run", "drink", "know"],
        answer: 1,
        explanation: "'cici' means run — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit9-pc1-mc2",
        prompt: "What does 'lesu' mean?",
        choices: ["say, tell", "return, go back", "do or make (it)", "drink"],
        answer: 1,
        explanation: "'lesu' means return, go back — from the Peace Corps course, Lessons in Fijian (1968), Ch. 4.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit9-pc1-mc3",
        prompt: "What does 'sili' mean?",
        choices: ["eat", "learn, study", "bathe", "drink"],
        answer: 2,
        explanation: "'sili' means bathe — from the Peace Corps course, Lessons in Fijian (1968), Ch. 4.",
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit9-pc1-mc4",
        prompt: "What does 'vuli' mean?",
        choices: ["give", "learn, study", "find", "see"],
        answer: 1,
        explanation: "'vuli' means learn, study — from the Peace Corps course, Lessons in Fijian (1968), Ch. 2.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit9-pc1-mc5",
        prompt: "What does 'vola' mean?",
        choices: ["bathe", "work/do", "write", "hear"],
        answer: 2,
        explanation: "'vola' means write — from the Peace Corps course, Lessons in Fijian (1968), Ch. 7.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit9-pc1-mc6",
        prompt: "What does 'tukuna' mean?",
        choices: ["do or make (it)", "hear", "run", "say, tell"],
        answer: 3,
        explanation: "'tukuna' means say, tell — from the Peace Corps course, Lessons in Fijian (1968), Ch. 7.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit9-pc1-mc7",
        prompt: "What does 'cakava' mean?",
        choices: ["drink", "eat", "return, go back", "do or make (it)"],
        answer: 3,
        explanation: "'cakava' means do or make (it) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit9-pc1-mc8",
        prompt: "What does 'kune' mean?",
        choices: ["bathe", "find", "say, tell", "give"],
        answer: 1,
        explanation: "'kune' means find — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
    ]
  },

  "unit10": {
    title: "Simple Sentences & Grammar",
    description: "Build simple sentences using pronouns, verbs, and nouns",
    xp: 140,
    sessionSize: 6, // number of exercises drawn from the pool per practice attempt (matches original lesson length)
    skills: [8, 9, 10, 11],
    note: "A Fijian sentence has a comment (what is happening) and a topic (who or what it is about). English puts the topic first; Fijian usually puts it last: E cici tiko na gone 'The child is running'. In conversation the topic is often left out. Equational sentences link two phrases: O cei oya? 'Who's that?' (Lessons in Fijian, Ch. 2, 3).",
    exercises: [
      {
        type: "sentence_builder",
        id: "unit10-1",
        prompt: "Build: 'I come from New Zealand'",
        words: ["au", "lako", "mai", "niu", "siladi", "tavioca", "yalo", "dalo"],
        answer: "Au lako mai Niu Siladi",
        note: "No o goes before the place name, because mai is already there: Au lako mai Hawaii (Lessons in Fijian, Ch. 1).",
        explanation: "Au lako mai Niu Siladi = 'I come from New Zealand'. Mai marks movement from a place, or toward the speaker (Lessons in Fijian, Ch. 1), (Lessons in Fijian, Ch. 3).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit10-2",
        prompt: "Which is the correct sentence for 'He is a teacher'?",
        choices: ["Au na qase ni vuli", "E qase ni vuli o koya", "O koya qase ni vuli", "Qase ni vuli e koya"],
        answer: 1,
        explanation: "E qase ni vuli o koya = 'He's a teacher'. The describing part comes first and the person (topic) comes last, marked with o (Lessons in Fijian, Ch. 2), (Lessons in Fijian, Ch. 3).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit10-3",
        prompt: "Match the Fijian sentence pattern to its English meaning",
        pairs: [
          { fijian: "Au lako mai ...", english: "I come from ..." },
          { fijian: "O lako mai vei?", english: "Where do you come from?" },
          { fijian: "E vica na isau?", english: "How much does it cost?" },
          { fijian: "Au sega ni kilā", english: "I don't know" },
          { fijian: "Sā macala", english: "I understand (it is clear)" },
        ],
        explanation: "Useful sentence patterns from the Peace Corps course. To say you don't understand: E sega ni macala 'It's not clear' (Lessons in Fijian, Ch. 1), (Lessons in Fijian, Ch. 13).",
        sources: ["[1]"],
      },
      {
        type: "typing",
        id: "unit10-4",
        prompt: "Type the Fijian for: 'Where do you come from?'",
        answer: "o lako mai vei",
        altAnswers: ["oni lako mai vei", "oni sa lako mai vei"],
        explanation: "O lako mai vei? — o is 'you' before a verb, lako mai 'come', vei 'where'. Politely: Onī lako mai vei? (Lessons in Fijian, Ch. 1), (Lessons in Fijian, Ch. 13).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit10-5",
        prompt: "What does 'Au sega ni kila' mean?",
        choices: ["I understand", "I don't know", "I am from", "I am hungry"],
        answer: 1,
        explanation: "Au sega ni kilā = 'I don't know'. Sega ni makes the verb negative. 'I don't understand' is E sega ni macala ('It isn't clear') (Lessons in Fijian, Ch. 1).",
        sources: ["[1]"],
      },
      {
        type: "cloze",
        id: "unit10-6",
        prompt: "Au lako ___ Niu Siladi",
        translation: "I am from New Zealand",
        answer: "mai",
        explanation: "Mai is a direction word: 'from' a place or 'toward the speaker'. Lako mai = come; Au lako mai Niu Siladi = I come from New Zealand (Lessons in Fijian, Ch. 1), (Lessons in Fijian, Ch. 3).",
        sources: ["[1]"],
      },
    
      {
        type: "multiple_choice",
        id: "unit10-pool1",
        prompt: "What does 'Au lako mai ...' mean?",
        choices: ["How much does it cost?", "I don't know", "I understand (it is clear)", "I come from ..."],
        answer: 3,
        explanation: "'Au lako mai ...' means 'I come from ...' (Lessons in Fijian, Ch. 1).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit10-pool2",
        prompt: "What does 'O lako mai vei?' mean?",
        choices: ["I don't know", "Where do you come from?", "I understand (it is clear)", "How much does it cost?"],
        answer: 1,
        explanation: "'O lako mai vei?' means 'Where do you come from?' (Lessons in Fijian, Ch. 13).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit10-pool3",
        prompt: "What does 'E vica na isau?' mean?",
        choices: ["How much does it cost?", "I don't know", "Where do you come from?", "I understand (it is clear)"],
        answer: 0,
        explanation: "'E vica na isau?' means 'How much does it cost?' — isau is 'payment, price' (Lessons in Fijian, Ch. 6), (Lessons in Fijian, Ch. 14).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit10-pool4",
        prompt: "What does 'Sā macala' mean?",
        choices: ["I don't know", "I understand (it is clear)", "Where do you come from?", "I come from ..."],
        answer: 1,
        explanation: "'Sā macala' means 'It's clear', i.e. 'I understand'. The negative is E sega ni macala 'I don't understand' (Lessons in Fijian, Ch. 1).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit10-g1",
        prompt: "Which sentence means 'The child is running'?",
        choices: ["E cici tiko na gone", "Na gone cici tiko", "Gone e cici tiko na", "O gone e cici"],
        answer: 0,
        explanation: "Comment first, topic last: E cici tiko 'is running' + na gone 'the child'. Common nouns take na; names take o (Lessons in Fijian, Ch. 1, 3).",
        sources: ["[1]"],
      },
      {
        type: "sentence_builder",
        id: "unit10-g2",
        prompt: "Build: 'The house is big'",
        words: ["e", "levu", "na", "vale", "lailai", "o"],
        answer: "E levu na vale",
        explanation: "An adjective fits the same slot as a verb: E levu na vale has the same shape as Sa kama na vale 'The house is burning' (Lessons in Fijian, Ch. 3).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit10-g3",
        prompt: "What does 'O cei oya?' mean?",
        choices: ["Who's that?", "What's that?", "Where is that?", "Whose is that?"],
        answer: 0,
        explanation: "An equational sentence joins two phrases: (o cei) 'who' + (oya) 'that one' (Lessons in Fijian, Ch. 2).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit10-g4",
        prompt: "What does 'E dua na qase ni vuli o koya' mean?",
        choices: ["He's a teacher", "He's the only teacher", "He has one teacher", "He wants a teacher"],
        answer: 0,
        explanation: "E dua na ... = 'a ...' in the comment slot; o koya is the topic. Same pattern: E dua na kai Viti o Pita 'Peter is a Fijian' (Lessons in Fijian, Ch. 2).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit10-g5",
        prompt: "In a conversation someone says just 'E cakacaka tiko' with no o koya. What does it mean?",
        choices: ["He's working (the topic is understood)", "It isn't a complete sentence", "I'm working", "Work is going on everywhere"],
        answer: 0,
        explanation: "Leaving out a topic that's already known is normal conversation; repeating it in every sentence sounds stilted (Lessons in Fijian, Ch. 3).",
        sources: ["[1]"],
      },
    ],
  },

  "unit11": {
    title: "Animals",
    description: "Learn animal vocabulary — manumanu, ika, kolī, gata, and more",
    xp: 110,
    sessionSize: 6, // number of exercises drawn from the pool per practice attempt (matches original lesson length)
    skills: [11],
    note: "To count animals, put the number in the verb slot: E tolu na ika 'There are three fish'. The line over ī in kolī is a macron: it marks a long vowel, not a plural (Lessons in Fijian, Ch. 3).",
    exercises: [
      {
        type: "matching",
        id: "unit11-1",
        prompt: "Match the Fijian animal to its English meaning",
        pairs: [
          { english: "animal", fijian: "manumanu" },
          { english: "fish", fijian: "ika" },
          { english: "bird", fijian: "manumanuvuka" },
          { english: "dog", fijian: "kolī" },
          { english: "snake", fijian: "gata" },
          { english: "worm", fijian: "baca ni qele" }
        ],
        sources: ["[7]", "[10]"],
        explanation: 'Animals: manumanu (animal), ika (fish), manumanuvuka (bird), kolī (dog), gata (snake), baca ni qele (worm).',
      },
      {
        type: "multiple_choice",
        id: "unit11-2",
        prompt: "What does 'kolī' mean?",
        choices: ["snake", "dog", "bird", "fish"],
        answer: 1,
        explanation: "'Kolī' means dog. The line over ī is a macron: it marks a LONG vowel, not a plural. Long and short vowels can change a word's meaning (Lessons in Fijian, Ch. 5); see the Pronunciation Guide.",
        sources: ["[7]", "[10]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit11-3",
        prompt: "Which animal is 'gata'?",
        choices: ["dog", "snake", "bird", "fish"],
        answer: 1,
        explanation: "'Gata' = snake [10]. The Peace Corps course also lists a second word gata meaning 'sharp' (Lessons in Fijian, Ch. 3) — two words that share one spelling.",
        sources: ["[7]", "[10]", "[1]"],
      },
      {
        type: "typing",
        id: "unit11-4",
        prompt: "Type the Fijian word for 'fish'",
        answer: "ika",
        sources: ["[7]", "[10]"],
        explanation: 'Ika means fish — a basic vocabulary word preserved across all Austronesian languages.',
      },
      {
        type: "sentence_builder",
        id: "unit11-5",
        prompt: "Build the phrase: 'a big dog'",
        words: ["e", "dua", "na", "kolī", "levu", "rua"],
        answer: "e dua na kolī levu",
        note: "Compare na kolī levu 'the big dog' — na alone is 'the' (Lessons in Fijian, Ch. 1), (Lessons in Fijian, Ch. 2).",
        explanation: "e dua na kolī levu = 'a big dog'. Dua 'one' before a noun works as 'a / an', and the describing word follows the noun (Lessons in Fijian, Ch. 2).",
        sources: ["[1]"],
      },
      {
        type: "typing",
        id: "unit11-6",
        prompt: "Type the Fijian word for 'dog'",
        answer: "kolī",
        explanation: "'Kolī' means dog — one of the animal words taught in unit11-1's matching exercise alongside manumanu (animal), ika (fish), and gata (snake). [7][10]",
        sources: ["[7]", "[10]"]
      },
    
      {
        type: "multiple_choice",
        id: "unit11-pool1",
        prompt: "What does 'manumanu' mean?",
        choices: ["bird", "animal", "snake", "worm"],
        answer: 1,
        explanation: "'manumanu' means animal — from the vocabulary taught in unit11-1's matching exercise.",
        sources: ["[7]", "[10]"],
      },
      {
        type: "multiple_choice",
        id: "unit11-pool2",
        prompt: "What does 'manumanuvuka' mean?",
        choices: ["snake", "fish", "bird", "dog"],
        answer: 2,
        explanation: "'manumanuvuka' means bird — from the vocabulary taught in unit11-1's matching exercise.",
        sources: ["[7]", "[10]"],
      },
      {
        type: "multiple_choice",
        id: "unit11-pool3",
        prompt: "What does 'gata' mean (the animal)?",
        choices: ["snake", "animal", "dog", "worm"],
        answer: 0,
        explanation: "'gata' means snake — from the vocabulary taught in unit11-1's matching exercise.",
        sources: ["[7]", "[10]"],
      },
      {
        type: "multiple_choice",
        id: "unit11-pool4",
        prompt: "What does 'baca ni qele' mean?",
        choices: ["worm", "animal", "bird", "dog"],
        answer: 0,
        explanation: "'baca ni qele' means worm — from the vocabulary taught in unit11-1's matching exercise.",
        sources: ["[7]", "[10]"],
      },
    
      {
        type: "matching",
        id: "unit11-d1",
        prompt: "Match the new Fijian animal words to its English meaning — from Gatty's dictionary",
        pairs: [
          { fijian: "bebe", english: "butterfly" },
          { fijian: "beka", english: "flying fox / fruit bat" },
          { fijian: "boto", english: "frog" },
        ],
        sources: ["[13]"],
        explanation: "New vocabulary from Gatty's Fijian-English Dictionary (2009): bebe (butterfly), beka (flying fox / fruit bat), boto (frog).",
      },
      {
        type: "multiple_choice",
        id: "unit11-d1-mc1",
        prompt: "What does 'bebe' mean?",
        choices: ["butterfly", "bird", "snake", "animal"],
        answer: 0,
        explanation: "'bebe' means butterfly — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit11-d1-mc2",
        prompt: "What does 'beka' mean (the animal)?",
        choices: ["bird", "frog", "flying fox / fruit bat", "fish"],
        answer: 2,
        explanation: "'beka' means flying fox / fruit bat — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit11-d1-mc3",
        prompt: "What does 'boto' mean?",
        choices: ["worm", "frog", "bird", "animal"],
        answer: 1,
        explanation: "'boto' means frog — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit11-g1",
        prompt: "What does 'E tolu na ika' mean?",
        choices: ["There are three fish", "The third fish", "Three fish swim", "The fish is three"],
        answer: 0,
        explanation: "The number takes the verb slot: E tolu na ika, literally 'are-three the fish' (Lessons in Fijian, Ch. 3).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit11-g2",
        prompt: "What does 'Sa levu na ika' usually mean?",
        choices: ["There are lots of fish", "I want a fish", "Where is the fish?", "The fish is mine"],
        answer: 0,
        explanation: "Levu in the verb slot can mean 'big' or 'many': E levu na vale is 'The house is big' or 'There are a lot of houses' (Lessons in Fijian, Ch. 3).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit11-pc1-a",
        prompt: "Match the new Fijian animal words to their English meaning (Part 1 of 2) — from Lessons in Fijian",
        pairs: [
          { fijian: "vuaka", english: "pig" },
          { fijian: "bulumakau", english: "cattle, cow" },
          { fijian: "ose", english: "horse" },
          { fijian: "kalavo", english: "rat" },
          { fijian: "teri", english: "swamp hen" },
          { fijian: "vasua", english: "giant clam" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): vuaka (pig), bulumakau (cattle, cow), ose (horse), kalavo (rat), teri (swamp hen), vasua (giant clam).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit11-pc1-b",
        prompt: "Match the new Fijian animal words to their English meaning (Part 2 of 2) — from Lessons in Fijian",
        pairs: [
          { fijian: "vonu", english: "turtle" },
          { fijian: "qio", english: "shark" },
          { fijian: "duna", english: "eel" },
          { fijian: "mē", english: "goat" },
          { fijian: "kakā", english: "parrot" },
          { fijian: "vivili", english: "sea shells" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): vonu (turtle), qio (shark), duna (eel), mē (goat), kakā (parrot), vivili (sea shells).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit11-pc1-mc1",
        prompt: "What does 'vuaka' mean?",
        choices: ["horse", "pig", "dog", "fish"],
        answer: 1,
        explanation: "'vuaka' means pig — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit11-pc1-mc2",
        prompt: "What does 'bulumakau' mean?",
        choices: ["butterfly", "pig", "sea shells", "cattle, cow"],
        answer: 3,
        explanation: "'bulumakau' means cattle, cow — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit11-pc1-mc3",
        prompt: "What does 'ose' mean?",
        choices: ["dog", "eel", "horse", "worm"],
        answer: 2,
        explanation: "'ose' means horse — from the Peace Corps course, Lessons in Fijian (1968), Ch. 16.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit11-pc1-mc4",
        prompt: "What does 'kalavo' mean?",
        choices: ["sea shells", "snake", "rat", "butterfly"],
        answer: 2,
        explanation: "'kalavo' means rat — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit11-pc1-mc5",
        prompt: "What does 'teri' mean?",
        choices: ["animal", "giant clam", "swamp hen", "flying fox / fruit bat"],
        answer: 2,
        explanation: "'teri' means swamp hen — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit11-pc1-mc6",
        prompt: "What does 'vasua' mean?",
        choices: ["eel", "frog", "goat", "giant clam"],
        answer: 3,
        explanation: "'vasua' means giant clam — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit11-pc1-mc7",
        prompt: "What does 'vonu' mean?",
        choices: ["turtle", "goat", "cattle, cow", "snake"],
        answer: 0,
        explanation: "'vonu' means turtle — from the Peace Corps course, Lessons in Fijian (1968), Ch. 13.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit11-pc1-mc8",
        prompt: "What does 'qio' mean?",
        choices: ["giant clam", "eel", "rat", "shark"],
        answer: 3,
        explanation: "'qio' means shark — from the Peace Corps course, Lessons in Fijian (1968), Ch. 10.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit11-pc1-mc9",
        prompt: "What does 'duna' mean?",
        choices: ["horse", "eel", "flying fox / fruit bat", "parrot"],
        answer: 1,
        explanation: "'duna' means eel — from the Peace Corps course, Lessons in Fijian (1968), Ch. 10.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit11-pc1-mc10",
        prompt: "What does 'mē' mean (the animal)?",
        choices: ["bird", "goat", "pig", "rat"],
        answer: 1,
        explanation: "'mē' means goat — from the Peace Corps course, Lessons in Fijian (1968), Spelling and Pronunciation.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit11-pc1-mc11",
        prompt: "What does 'kakā' mean?",
        choices: ["worm", "dog", "shark", "parrot"],
        answer: 3,
        explanation: "'kakā' means parrot — from the Peace Corps course, Lessons in Fijian (1968), Spelling and Pronunciation.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit11-pc1-mc12",
        prompt: "What does 'vivili' mean?",
        choices: ["bird", "butterfly", "animal", "sea shells"],
        answer: 3,
        explanation: "'vivili' means sea shells — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
    ],
  },

  "unit12": {
    title: "Nature & Weather",
    description: "Learn about the sun, moon, stars, water, rain, and seasons",
    xp: 120,
    sessionSize: 6, // number of exercises drawn from the pool per practice attempt (matches original lesson length)
    skills: [12],
    note: "Weather sentences put the describing word first: Sa levu na uca 'It's raining hard', Sa buto na vanua 'It's dark'. E tau na uca = 'It's raining' (tau 'fall') (Lessons in Fijian, Ch. 3, 7).",
    exercises: [
            {
        type: "matching",
        id: "unit12-1-a",
        prompt: "Match the Fijian nature word to its English meaning (Part 1 of 2)",
        pairs: [
          { english: "sun / day", fijian: "siga" },
          { english: "moon", fijian: "vula" },
          { english: "star", fijian: "kalokalo" },
          { english: "water", fijian: "wai" },
          { english: "rain", fijian: "uca" },
          { english: "river", fijian: "uciwai" }
        ],
        sources: ["[7]"],
        explanation: 'Nature terms (part 1): siga (sun), vula (moon), kalokalo (star), wai (water), uca (rain), uciwai (river).',
      },
      {
        type: "matching",
        id: "unit12-1-b",
        prompt: "Match the Fijian nature word to its English meaning (Part 2 of 2)",
        pairs: [
          { english: "sea", fijian: "waitui" },
          { english: "cloud", fijian: "ō" },
          { english: "wind", fijian: "cagi" },
          { english: "fire", fijian: "kama" },
          { english: "night", fijian: "bogi" },
          { english: "year", fijian: "yabaki" }
        ],
        sources: ["[7]"],
        explanation: 'Nature terms (part 2): waitui (sea), ō (cloud), cagi (wind), kama (fire), bogi (night), yabaki (year).',
      },
            {
              type: "multiple_choice",
              id: "unit12-2",
              prompt: "Which word means both 'sun' and 'day'?",
              choices: ["vula", "siga", "kalokalo", "bogi"],
              answer: 1,
              explanation: "'Siga' covers sun and day; the Peace Corps course also gives 'daylight, sunny, stop raining' (Lessons in Fijian, Ch. 3). Sigalevu (literally 'big day') means midday (Lessons in Fijian, Ch. 4).",
              sources: ["[7]", "[10]", "[1]"],
            },
      {
        type: "multiple_choice",
        id: "unit12-3",
        prompt: "What is 'vula' in English?",
        choices: ["sun", "moon", "star", "cloud"],
        answer: 1,
        explanation: "'Vula' = moon. [7][10]",
        sources: ["[7]", "[10]"]
      },
      {
        type: "typing",
        id: "unit12-4",
        prompt: "Type the Fijian word for 'rain'",
        answer: "uca",
        sources: ["[7]"],
        explanation: 'Uca means rain — a common Austronesian root also found in related Polynesian languages.',
      },
      {
        type: "sentence_builder",
        id: "unit12-5",
        prompt: "Build: 'It's raining hard' (literally 'the rain is big')",
        words: ["sa", "levu", "na", "uca", "siga", "vula"],
        answer: "Sa levu na uca",
        note: "Another weather pattern: E tau na uca 'It's raining' (tau = fall, of rain) (Lessons in Fijian, Ch. 7).",
        explanation: "Sa levu na uca. Describing words sit in the same slot as verbs, before the thing described — just like Sa kama na vale 'The house is burning' (Lessons in Fijian, Ch. 3).",
        sources: ["[1]"],
      },
      {
        type: "typing",
        id: "unit12-6",
        prompt: "What is 'siga' in English?",
        answer: "sun",
        explanation: "'Siga' means sun or day — one of the six nature words taught in unit12-1-a's matching exercise alongside vula (moon), kalokalo (star), and uca (rain). [7]",
        sources: ["[7]"]
      },
    
      {
        type: "multiple_choice",
        id: "unit12-pool1",
        prompt: "What does 'kalokalo' mean?",
        choices: ["star", "year", "rain", "night"],
        answer: 0,
        explanation: "'kalokalo' means star — from the vocabulary taught in unit12-1-a's matching exercise.",
        sources: ["[7]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pool2",
        prompt: "What does 'wai' mean?",
        choices: ["wind", "night", "sea", "water"],
        answer: 3,
        explanation: "'wai' means water — from the vocabulary taught in unit12-1-a's matching exercise.",
        sources: ["[7]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pool3",
        prompt: "What does 'uciwai' mean?",
        choices: ["sea", "cloud", "star", "river"],
        answer: 3,
        explanation: "'uciwai' means river — from the vocabulary taught in unit12-1-a's matching exercise.",
        sources: ["[7]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pool4",
        prompt: "What does 'waitui' mean?",
        choices: ["sea", "cloud", "year", "night"],
        answer: 0,
        explanation: "'waitui' means sea — from the vocabulary taught in unit12-1-b's matching exercise.",
        sources: ["[7]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pool5",
        prompt: "What does 'ō' mean?",
        choices: ["cloud", "rain", "wind", "river"],
        answer: 0,
        explanation: "'ō' means cloud — from the vocabulary taught in unit12-1-b's matching exercise.",
        sources: ["[7]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pool6",
        prompt: "What does 'cagi' mean?",
        choices: ["fire", "rain", "river", "wind"],
        answer: 3,
        explanation: "'cagi' means wind — from the vocabulary taught in unit12-1-b's matching exercise.",
        sources: ["[7]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pool7",
        prompt: "What does 'kama' mean?",
        choices: ["sea", "fire", "sun / day", "cloud"],
        answer: 1,
        explanation: "'kama' means fire — from the vocabulary taught in unit12-1-b's matching exercise.",
        sources: ["[7]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pool8",
        prompt: "What does 'bogi' mean?",
        choices: ["wind", "year", "night", "star"],
        answer: 2,
        explanation: "'bogi' means night — from the vocabulary taught in unit12-1-b's matching exercise.",
        sources: ["[7]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pool9",
        prompt: "What does 'yabaki' mean?",
        choices: ["wind", "night", "year", "fire"],
        answer: 2,
        explanation: "'yabaki' means year — from the vocabulary taught in unit12-1-b's matching exercise.",
        sources: ["[7]"],
      },
    
      {
        type: "matching",
        id: "unit12-d1",
        prompt: "Match the new Fijian nature words to its English meaning — from Gatty's dictionary",
        pairs: [
          { fijian: "bitu", english: "bamboo" },
          { fijian: "bonu", english: "swamp / mud" },
        ],
        sources: ["[13]"],
        explanation: "New vocabulary from Gatty's Fijian-English Dictionary (2009): bitu (bamboo), bonu (swamp / mud).",
      },
      {
        type: "multiple_choice",
        id: "unit12-d1-mc1",
        prompt: "What does 'bitu' mean?",
        choices: ["star", "bamboo", "rain", "sea"],
        answer: 1,
        explanation: "'bitu' means bamboo — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-d1-mc2",
        prompt: "What does 'bonu' mean?",
        choices: ["moon", "night", "swamp / mud", "fire"],
        answer: 2,
        explanation: "'bonu' means swamp / mud — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-g1",
        prompt: "What does 'E tau na uca' mean?",
        choices: ["It's raining", "The rain stopped", "It will rain", "It isn't raining"],
        answer: 0,
        explanation: "Tau means 'fall (of rain)': E tau na uca 'The rain is falling' (Lessons in Fijian, Ch. 7).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-g2",
        prompt: "What does 'Sa buto na vanua' mean?",
        choices: ["It's dark (the place is dark)", "The land is far", "The ground is wet", "The country is big"],
        answer: 0,
        explanation: "Buto 'dark' in the verb slot, then na vanua 'the place/land' — a typical weather sentence (Lessons in Fijian, Ch. 3).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-g3",
        prompt: "What does 'E sa rui batabata dina na draki' mean?",
        choices: ["The weather is really very cold", "The weather was good", "The weather is a bit cool", "What is the weather like?"],
        answer: 0,
        explanation: "Rui 'very, too' comes BEFORE the word it modifies, and dina 'really' after it (Lessons in Fijian, Ch. 16).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit12-pc1-a",
        prompt: "Match the new Fijian nature words to their English meaning (Part 1 of 3) — from Lessons in Fijian",
        pairs: [
          { fijian: "vanua", english: "land, place" },
          { fijian: "yanuyanu", english: "island" },
          { fijian: "wasawasa", english: "ocean" },
          { fijian: "cakau", english: "reef" },
          { fijian: "baravi", english: "beach, shore" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): vanua (land, place), yanuyanu (island), wasawasa (ocean), cakau (reef), baravi (beach, shore).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit12-pc1-b",
        prompt: "Match the new Fijian nature words to their English meaning (Part 2 of 3) — from Lessons in Fijian",
        pairs: [
          { fijian: "nuku", english: "sand" },
          { fijian: "qele", english: "soil, earth" },
          { fijian: "veikau", english: "forest" },
          { fijian: "vatu", english: "stone" },
          { fijian: "kau", english: "tree, wood" },
          { fijian: "drau", english: "leaf" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): nuku (sand), qele (soil, earth), veikau (forest), vatu (stone), kau (tree, wood), drau (leaf).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit12-pc1-c",
        prompt: "Match the new Fijian nature words to their English meaning (Part 3 of 3) — from Lessons in Fijian",
        pairs: [
          { fijian: "vua", english: "fruit, seed" },
          { fijian: "waka", english: "root" },
          { fijian: "draki", english: "weather" },
          { fijian: "butobutō", english: "darkness" },
          { fijian: "karobo", english: "dusk" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): vua (fruit, seed), waka (root), draki (weather), butobutō (darkness), karobo (dusk).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pc1-mc1",
        prompt: "What does 'vanua' mean?",
        choices: ["rain", "soil, earth", "land, place", "ocean"],
        answer: 2,
        explanation: "'vanua' means land, place — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pc1-mc2",
        prompt: "What does 'yanuyanu' mean?",
        choices: ["island", "tree, wood", "cloud", "star"],
        answer: 0,
        explanation: "'yanuyanu' means island — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pc1-mc3",
        prompt: "What does 'wasawasa' mean?",
        choices: ["soil, earth", "night", "ocean", "sun / day"],
        answer: 2,
        explanation: "'wasawasa' means ocean — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pc1-mc4",
        prompt: "What does 'cakau' mean?",
        choices: ["reef", "weather", "cloud", "swamp / mud"],
        answer: 0,
        explanation: "'cakau' means reef — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pc1-mc5",
        prompt: "What does 'baravi' mean?",
        choices: ["forest", "sun / day", "leaf", "beach, shore"],
        answer: 3,
        explanation: "'baravi' means beach, shore — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pc1-mc6",
        prompt: "What does 'nuku' mean?",
        choices: ["soil, earth", "sand", "bamboo", "swamp / mud"],
        answer: 1,
        explanation: "'nuku' means sand — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pc1-mc7",
        prompt: "What does 'qele' mean?",
        choices: ["rain", "fruit, seed", "cloud", "soil, earth"],
        answer: 3,
        explanation: "'qele' means soil, earth — from the Peace Corps course, Lessons in Fijian (1968), Ch. 9.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pc1-mc8",
        prompt: "What does 'veikau' mean?",
        choices: ["root", "forest", "land, place", "leaf"],
        answer: 1,
        explanation: "'veikau' means forest — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pc1-mc9",
        prompt: "What does 'vatu' mean?",
        choices: ["year", "river", "stone", "tree, wood"],
        answer: 2,
        explanation: "'vatu' means stone — from the Peace Corps course, Lessons in Fijian (1968), Ch. 10.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pc1-mc10",
        prompt: "What does 'kau' mean?",
        choices: ["land, place", "cloud", "tree, wood", "soil, earth"],
        answer: 2,
        explanation: "'kau' means tree, wood — from the Peace Corps course, Lessons in Fijian (1968), Ch. 2.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pc1-mc11",
        prompt: "What does 'drau' mean?",
        choices: ["star", "cloud", "fire", "leaf"],
        answer: 3,
        explanation: "'drau' means leaf — from the Peace Corps course, Lessons in Fijian (1968), Ch. 9.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pc1-mc12",
        prompt: "What does 'vua' mean?",
        choices: ["rain", "fruit, seed", "leaf", "reef"],
        answer: 1,
        explanation: "'vua' means fruit, seed — from the Peace Corps course, Lessons in Fijian (1968), Ch. 9.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pc1-mc13",
        prompt: "What does 'waka' mean?",
        choices: ["river", "root", "ocean", "night"],
        answer: 1,
        explanation: "'waka' means root — from the Peace Corps course, Lessons in Fijian (1968), Ch. 9.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pc1-mc14",
        prompt: "What does 'draki' mean?",
        choices: ["sea", "weather", "reef", "water"],
        answer: 1,
        explanation: "'draki' means weather — from the Peace Corps course, Lessons in Fijian (1968), Ch. 2.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pc1-mc15",
        prompt: "What does 'butobutō' mean?",
        choices: ["darkness", "moon", "beach, shore", "dusk"],
        answer: 0,
        explanation: "'butobutō' means darkness — from the Peace Corps course, Lessons in Fijian (1968), Ch. 16.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit12-pc1-mc16",
        prompt: "What does 'karobo' mean?",
        choices: ["land, place", "bamboo", "dusk", "soil, earth"],
        answer: 2,
        explanation: "'karobo' means dusk — from the Peace Corps course, Lessons in Fijian (1968), Ch. 16.",
        sources: ["[1]"],
      },
    ],
  },

  "unit13": {
    title: "Descriptive Adjectives",
    description: "Learn adjectives — big, small, long, short, new, old, and more",
    xp: 120,
    sessionSize: 6, // number of exercises drawn from the pool per practice attempt (matches original lesson length)
    skills: [13],
    note: "Adjectives follow the noun (na vale levu 'the big house') or take the verb slot (E levu na vale 'The house is big'). Some have plural forms for more than one thing: levu → lelevu, lailai → lalai (Lessons in Fijian, Ch. 2, 3, 9, 11).",
    exercises: [
            {
        type: "matching",
        id: "unit13-1-a",
        prompt: "Match the Fijian adjective to its English meaning (Part 1 of 2)",
        pairs: [
          { english: "big / many", fijian: "levu" },
          { english: "small", fijian: "lailai" },
          { english: "long / tall", fijian: "balavu" },
          { english: "short", fijian: "leka" },
          { english: "wide", fijian: "rabalevu" },
          { english: "narrow", fijian: "rabalailai" }
        ],
        sources: ["[7]"],
        explanation: 'Adjectives (part 1): levu (big), lailai (small), balavu (long), leka (short), rabalevu (wide), rabalailai (narrow).',
      },
      {
        type: "matching",
        id: "unit13-1-b",
        prompt: "Match the Fijian adjective to its English meaning (Part 2 of 2)",
        pairs: [
          { english: "heavy", fijian: "bībī" },
          { english: "thin (person)", fijian: "lila" },
          { english: "good", fijian: "vinaka" },
          { english: "bad", fijian: "cā" },
          { english: "new", fijian: "vou" },
          { english: "old (person)", fijian: "qase" }
        ],
        sources: ["[7]"],
        explanation: 'Adjectives (part 2): bībī (heavy), lila (thin), vinaka (good), cā (bad), vou (new), qase (old for people).',
      },
            {
              type: "multiple_choice",
              id: "unit13-2",
              prompt: "Which word means 'big'?",
              choices: ["lailai", "levu", "balavu", "leka"],
              answer: 1,
              explanation: "'Levu' = big. It can follow a noun (na vale levu 'the big house') or act like a verb: E levu na vale 'The house is big' — which can also mean 'There are many houses' (Lessons in Fijian, Ch. 2), (Lessons in Fijian, Ch. 3).",
              sources: ["[1]", "[7]"],
            },
      {
        type: "multiple_choice",
        id: "unit13-3",
        prompt: "How do you say 'new' in Fijian?",
        choices: ["vou", "qase", "makawa", "vinaka"],
        answer: 0,
        explanation: "'Vou' = new. 'Qase' means 'old' (for people), 'makawa' means 'old' (for things). [7]",
        sources: ["[7]"]
      },
      {
        type: "typing",
        id: "unit13-4",
        prompt: "Type the Fijian word for 'good'",
        answer: "vinaka",
        explanation: "Vinaka means good (and 'thank you'). After a noun: na vale vinaka 'the good house'; as the comment: E vinaka na vale 'The house is good' (Lessons in Fijian, Ch. 2), (Lessons in Fijian, Ch. 3).",
        sources: ["[1]", "[7]"],
      },
      {
        type: "sentence_builder",
        id: "unit13-5",
        prompt: "Build: 'The water is good'",
        words: ["e", "vinaka", "na", "wai", "uto", "yalo"],
        answer: "E vinaka na wai",
        note: "For 'good water' as a phrase, the adjective follows the noun: na wai vinaka (Lessons in Fijian, Ch. 2).",
        explanation: "E vinaka na wai = 'The water is good'. A describing word can take the verb slot at the front of the sentence, with the thing described after it (Lessons in Fijian, Ch. 3).",
        sources: ["[1]"],
      },
      {
        type: "typing",
        id: "unit13-6",
        prompt: "Type the Fijian word for 'big'",
        answer: "levu",
        explanation: "'Levu' means big or many — one of the six basic adjectives taught in unit13-1-a's matching exercise alongside lailai (small), balavu (long), and leka (short). [7]",
        sources: ["[7]"]
      },
    
      {
        type: "multiple_choice",
        id: "unit13-pool1",
        prompt: "What does 'lailai' mean?",
        choices: ["small", "old (person)", "narrow", "new"],
        answer: 0,
        explanation: "'lailai' means small — from the vocabulary taught in unit13-1-a's matching exercise.",
        sources: ["[7]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pool2",
        prompt: "What does 'balavu' mean?",
        choices: ["old (person)", "thin (person)", "long / tall", "big / many"],
        answer: 2,
        explanation: "'balavu' means long / tall — from the vocabulary taught in unit13-1-a's matching exercise.",
        sources: ["[7]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pool3",
        prompt: "What does 'leka' mean?",
        choices: ["long / tall", "wide", "short", "heavy"],
        answer: 2,
        explanation: "'leka' means short — from the vocabulary taught in unit13-1-a's matching exercise.",
        sources: ["[7]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pool4",
        prompt: "What does 'rabalevu' mean?",
        choices: ["big / many", "thin (person)", "old (person)", "wide"],
        answer: 3,
        explanation: "'rabalevu' means wide — from the vocabulary taught in unit13-1-a's matching exercise.",
        sources: ["[7]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pool5",
        prompt: "What does 'rabalailai' mean?",
        choices: ["narrow", "new", "bad", "wide"],
        answer: 0,
        explanation: "'rabalailai' means narrow — from the vocabulary taught in unit13-1-a's matching exercise.",
        sources: ["[7]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pool6",
        prompt: "What does 'bībī' mean?",
        choices: ["heavy", "big / many", "wide", "long / tall"],
        answer: 0,
        explanation: "'bībī' means heavy — from the vocabulary taught in unit13-1-b's matching exercise.",
        sources: ["[7]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pool7",
        prompt: "What does 'lila' mean?",
        choices: ["new", "big / many", "thin (person)", "wide"],
        answer: 2,
        explanation: "'lila' means thin (person) — from the vocabulary taught in unit13-1-b's matching exercise.",
        sources: ["[7]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pool8",
        prompt: "What does 'cā' mean?",
        choices: ["small", "thin (person)", "bad", "short"],
        answer: 2,
        explanation: "'cā' means bad — from the vocabulary taught in unit13-1-b's matching exercise.",
        sources: ["[7]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pool9",
        prompt: "What does 'qase' mean?",
        choices: ["heavy", "long / tall", "old (person)", "wide"],
        answer: 2,
        explanation: "'qase' means old (person) — from the vocabulary taught in unit13-1-b's matching exercise.",
        sources: ["[7]"],
      },
    
      {
        type: "matching",
        id: "unit13-d1",
        prompt: "Match the new Fijian descriptive words to its English meaning — from Gatty's dictionary",
        pairs: [
          { fijian: "bera", english: "late" },
          { fijian: "boi", english: "smelly" },
          { fijian: "bowai", english: "dizzy" },
        ],
        sources: ["[13]"],
        explanation: "New vocabulary from Gatty's Fijian-English Dictionary (2009): bera (late), boi (smelly), bowai (dizzy).",
      },
      {
        type: "multiple_choice",
        id: "unit13-d1-mc1",
        prompt: "What does 'bera' mean?",
        choices: ["thin (person)", "long / tall", "late", "dizzy"],
        answer: 2,
        explanation: "'bera' means late — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-d1-mc2",
        prompt: "What does 'boi' mean?",
        choices: ["dizzy", "old (person)", "smelly", "narrow"],
        answer: 2,
        explanation: "'boi' means smelly — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-d1-mc3",
        prompt: "What does 'bowai' mean?",
        choices: ["small", "late", "bad", "dizzy"],
        answer: 3,
        explanation: "'bowai' means dizzy — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-g1",
        prompt: "Which phrase means 'the big chief'?",
        choices: ["na tūraga levu", "na levu tūraga", "levu na tūraga", "na tūraga na levu"],
        answer: 0,
        explanation: "The adjective follows the noun: na tūraga levu 'the big chief', na vale vinaka 'the good house' (Lessons in Fijian, Ch. 2).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-g2",
        prompt: "'E rua na taunī lelevu mai Viti' — why lelevu and not levu?",
        choices: ["Lelevu is the plural form, for more than one", "Lelevu means \"very big\"", "Lelevu is the past tense", "Lelevu is used for people only"],
        answer: 0,
        explanation: "Some adjectives have plural forms: levu → lelevu, lailai → lalai. 'There are two big towns in Fiji' (Lessons in Fijian, Ch. 9, 11).",
        sources: ["[1]"],
      },
      {
        type: "cloze",
        id: "unit13-g3",
        prompt: "E ___ na vale.",
        translation: "The house is big.",
        answer: "levu",
        explanation: "Adjectives can take the verb slot at the front: E levu na vale (Lessons in Fijian, Ch. 3).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit13-pc1-a",
        prompt: "Match the new Fijian describing words to their English meaning (Part 1 of 8) — from Lessons in Fijian",
        pairs: [
          { fijian: "makawa", english: "old (of things)" },
          { fijian: "katakata", english: "hot" },
          { fijian: "batabata", english: "cold" },
          { fijian: "totolo", english: "fast" },
          { fijian: "berabera", english: "slow" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): makawa (old (of things)), katakata (hot), batabata (cold), totolo (fast), berabera (slow).",
        sources: ["[14]", "[1]"],
      },
      {
        type: "matching",
        id: "unit13-pc1-b",
        prompt: "Match the new Fijian describing words to their English meaning (Part 2 of 8) — from Lessons in Fijian",
        pairs: [
          { fijian: "galala", english: "empty, free" },
          { fijian: "osooso", english: "busy, full" },
          { fijian: "savasavā", english: "clean" },
          { fijian: "duka", english: "dirty" },
          { fijian: "drēdrē", english: "difficult" },
          { fijian: "rawarawa", english: "easy" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): galala (empty, free), osooso (busy, full), savasavā (clean), duka (dirty), drēdrē (difficult), rawarawa (easy).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit13-pc1-c",
        prompt: "Match the new Fijian describing words to their English meaning (Part 3 of 8) — from Lessons in Fijian",
        pairs: [
          { fijian: "cere", english: "high" },
          { fijian: "tītobu", english: "deep" },
          { fijian: "raba", english: "wide, thick" },
          { fijian: "qīqō", english: "narrow" },
          { fijian: "totoka", english: "pretty, handsome" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): cere (high), tītobu (deep), raba (wide, thick), qīqō (narrow), totoka (pretty, handsome).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit13-pc1-d",
        prompt: "Match the new Fijian describing words to their English meaning (Part 4 of 8) — from Lessons in Fijian",
        pairs: [
          { fijian: "bulabula", english: "healthy" },
          { fijian: "malumalumu", english: "weak" },
          { fijian: "kaukauwa", english: "strong" },
          { fijian: "levulevu", english: "fat, stout" },
          { fijian: "vucesā", english: "lazy" },
          { fijian: "maqosa", english: "clever, careful" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): bulabula (healthy), malumalumu (weak), kaukauwa (strong), levulevu (fat, stout), vucesā (lazy), maqosa (clever, careful).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit13-pc1-e",
        prompt: "Match the new Fijian describing words to their English meaning (Part 5 of 8) — from Lessons in Fijian",
        pairs: [
          { fijian: "yawa", english: "far" },
          { fijian: "vōleka", english: "near" },
          { fijian: "gata", english: "sharp" },
          { fijian: "kamikamica", english: "sweet" },
          { fijian: "dreu", english: "ripe" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): yawa (far), vōleka (near), gata (sharp), kamikamica (sweet), dreu (ripe).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit13-pc1-f",
        prompt: "Match the new Fijian describing words to their English meaning (Part 6 of 8) — from Lessons in Fijian",
        pairs: [
          { fijian: "lekaleka", english: "short" },
          { fijian: "oca", english: "tired" },
          { fijian: "māmāduā", english: "shy" },
          { fijian: "suasua", english: "wet" },
          { fijian: "mamaca", english: "dry" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): lekaleka (short), oca (tired), māmāduā (shy), suasua (wet), mamaca (dry).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit13-pc1-g",
        prompt: "Match the new Fijian describing words to their English meaning (Part 7 of 8) — from Lessons in Fijian",
        pairs: [
          { fijian: "dravudravua", english: "poor" },
          { fijian: "duidui", english: "different" },
          { fijian: "tautauvata", english: "equal, the same" },
          { fijian: "cudrucudru", english: "quick-tempered" },
          { fijian: "māmāqī", english: "stingy" },
          { fijian: "loma levu", english: "spacious" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): dravudravua (poor), duidui (different), tautauvata (equal, the same), cudrucudru (quick-tempered), māmāqī (stingy), loma levu (spacious).",
        sources: ["[14]", "[1]"],
      },
      {
        type: "matching",
        id: "unit13-pc1-h",
        prompt: "Match the new Fijian describing words to their English meaning (Part 8 of 8) — from Lessons in Fijian",
        pairs: [
          { fijian: "yāvala", english: "active, hard-working" },
          { fijian: "mamau", english: "full (after eating)" },
          { fijian: "mavoa", english: "injured" },
          { fijian: "tauvimate", english: "ill, sick" },
          { fijian: "kidacala", english: "surprised" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): yāvala (active, hard-working), mamau (full (after eating)), mavoa (injured), tauvimate (ill, sick), kidacala (surprised).",
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc1",
        prompt: "What does 'makawa' mean?",
        choices: ["easy", "shy", "old (of things)", "narrow"],
        answer: 2,
        explanation: "'makawa' means old (of things) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc2",
        prompt: "What does 'katakata' mean?",
        choices: ["hot", "empty, free", "slow", "wet"],
        answer: 0,
        explanation: "'katakata' means hot — from the Peace Corps course, Lessons in Fijian (1968), Ch. 2.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc3",
        prompt: "What does 'batabata' mean?",
        choices: ["cold", "surprised", "quick-tempered", "dry"],
        answer: 0,
        explanation: "'batabata' means cold — from the Peace Corps course, Lessons in Fijian (1968), Ch. 2.",
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc4",
        prompt: "What does 'totolo' mean?",
        choices: ["old (person)", "fast", "good", "ill, sick"],
        answer: 1,
        explanation: "'totolo' means fast — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc5",
        prompt: "What does 'berabera' mean?",
        choices: ["spacious", "slow", "stingy", "busy, full"],
        answer: 1,
        explanation: "'berabera' means slow — from the Peace Corps course, Lessons in Fijian (1968), Ch. 12.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc6",
        prompt: "What does 'galala' mean?",
        choices: ["near", "empty, free", "different", "wide, thick"],
        answer: 1,
        explanation: "'galala' means empty, free — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc7",
        prompt: "What does 'osooso' mean?",
        choices: ["far", "slow", "busy, full", "long / tall"],
        answer: 2,
        explanation: "'osooso' means busy, full — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc8",
        prompt: "What does 'savasavā' mean?",
        choices: ["clean", "injured", "clever, careful", "slow"],
        answer: 0,
        explanation: "'savasavā' means clean — from the Peace Corps course, Lessons in Fijian (1968), Ch. 4.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc9",
        prompt: "What does 'duka' mean?",
        choices: ["dirty", "dizzy", "injured", "ripe"],
        answer: 0,
        explanation: "'duka' means dirty — from the Peace Corps course, Lessons in Fijian (1968), Ch. 12.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc10",
        prompt: "What does 'drēdrē' mean?",
        choices: ["small", "difficult", "wide, thick", "sharp"],
        answer: 1,
        explanation: "'drēdrē' means difficult — from the Peace Corps course, Lessons in Fijian (1968), Ch. 12.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc11",
        prompt: "What does 'rawarawa' mean?",
        choices: ["easy", "high", "short", "stingy"],
        answer: 0,
        explanation: "'rawarawa' means easy — from the Peace Corps course, Lessons in Fijian (1968), Ch. 12.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc12",
        prompt: "What does 'cere' mean?",
        choices: ["pretty, handsome", "ill, sick", "poor", "high"],
        answer: 3,
        explanation: "'cere' means high — from the Peace Corps course, Lessons in Fijian (1968), Ch. 12.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc13",
        prompt: "What does 'tītobu' mean?",
        choices: ["difficult", "ripe", "poor", "deep"],
        answer: 3,
        explanation: "'tītobu' means deep — from the Peace Corps course, Lessons in Fijian (1968), Ch. 14.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc14",
        prompt: "What does 'raba' mean?",
        choices: ["new", "wide, thick", "thin (person)", "sweet"],
        answer: 1,
        explanation: "'raba' means wide, thick — from the Peace Corps course, Lessons in Fijian (1968), Ch. 12.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc15",
        prompt: "What does 'qīqō' mean?",
        choices: ["narrow", "near", "fat, stout", "dirty"],
        answer: 0,
        explanation: "'qīqō' means narrow — from the Peace Corps course, Lessons in Fijian (1968), Ch. 12.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc16",
        prompt: "What does 'totoka' mean?",
        choices: ["fat, stout", "pretty, handsome", "thin (person)", "stingy"],
        answer: 1,
        explanation: "'totoka' means pretty, handsome — from the Peace Corps course, Lessons in Fijian (1968), Ch. 12.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc17",
        prompt: "What does 'bulabula' mean?",
        choices: ["big / many", "good", "healthy", "narrow"],
        answer: 2,
        explanation: "'bulabula' means healthy — from the Peace Corps course, Lessons in Fijian (1968), Ch. 12.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc18",
        prompt: "What does 'malumalumu' mean?",
        choices: ["ripe", "spacious", "injured", "weak"],
        answer: 3,
        explanation: "'malumalumu' means weak — from the Peace Corps course, Lessons in Fijian (1968), Ch. 12.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc19",
        prompt: "What does 'kaukauwa' mean?",
        choices: ["difficult", "wet", "full (after eating)", "strong"],
        answer: 3,
        explanation: "'kaukauwa' means strong — from the Peace Corps course, Lessons in Fijian (1968), Ch. 10.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc20",
        prompt: "What does 'levulevu' mean?",
        choices: ["lazy", "thin (person)", "fat, stout", "strong"],
        answer: 2,
        explanation: "'levulevu' means fat, stout — from the Peace Corps course, Lessons in Fijian (1968), Ch. 12.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc21",
        prompt: "What does 'vucesā' mean?",
        choices: ["near", "lazy", "smelly", "long / tall"],
        answer: 1,
        explanation: "'vucesā' means lazy — from the Peace Corps course, Lessons in Fijian (1968), Ch. 10.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc22",
        prompt: "What does 'maqosa' mean?",
        choices: ["wide", "ripe", "sharp", "clever, careful"],
        answer: 3,
        explanation: "'maqosa' means clever, careful — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc23",
        prompt: "What does 'yawa' mean?",
        choices: ["dry", "dizzy", "far", "wide, thick"],
        answer: 2,
        explanation: "'yawa' means far — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc24",
        prompt: "What does 'vōleka' mean?",
        choices: ["near", "full (after eating)", "hot", "injured"],
        answer: 0,
        explanation: "'vōleka' means near — from the Peace Corps course, Lessons in Fijian (1968), Ch. 7.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc25",
        prompt: "What does 'gata' mean?",
        choices: ["empty, free", "sharp", "short", "far"],
        answer: 1,
        explanation: "'gata' means sharp — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc26",
        prompt: "What does 'kamikamica' mean?",
        choices: ["thin (person)", "high", "sweet", "lazy"],
        answer: 2,
        explanation: "'kamikamica' means sweet — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc27",
        prompt: "What does 'dreu' mean?",
        choices: ["far", "sweet", "big / many", "ripe"],
        answer: 3,
        explanation: "'dreu' means ripe — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc28",
        prompt: "What does 'lekaleka' mean?",
        choices: ["fat, stout", "cold", "short", "thin (person)"],
        answer: 2,
        explanation: "'lekaleka' means short — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc29",
        prompt: "What does 'oca' mean?",
        choices: ["pretty, handsome", "ripe", "hot", "tired"],
        answer: 3,
        explanation: "'oca' means tired — from the Peace Corps course, Lessons in Fijian (1968), Ch. 16.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc30",
        prompt: "What does 'māmāduā' mean?",
        choices: ["shy", "poor", "busy, full", "clean"],
        answer: 0,
        explanation: "'māmāduā' means shy — from the Peace Corps course, Lessons in Fijian (1968), Ch. 10.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc31",
        prompt: "What does 'suasua' mean?",
        choices: ["wet", "clean", "ill, sick", "wide, thick"],
        answer: 0,
        explanation: "'suasua' means wet — from the Peace Corps course, Lessons in Fijian (1968), Ch. 7.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc32",
        prompt: "What does 'mamaca' mean?",
        choices: ["equal, the same", "different", "big / many", "dry"],
        answer: 3,
        explanation: "'mamaca' means dry — from the Peace Corps course, Lessons in Fijian (1968), Ch. 9.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc33",
        prompt: "What does 'dravudravua' mean?",
        choices: ["poor", "ripe", "busy, full", "late"],
        answer: 0,
        explanation: "'dravudravua' means poor — from the Peace Corps course, Lessons in Fijian (1968), Ch. 17.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc34",
        prompt: "What does 'duidui' mean?",
        choices: ["cold", "poor", "different", "shy"],
        answer: 2,
        explanation: "'duidui' means different — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc35",
        prompt: "What does 'tautauvata' mean?",
        choices: ["equal, the same", "poor", "hot", "empty, free"],
        answer: 0,
        explanation: "'tautauvata' means equal, the same — from the Peace Corps course, Lessons in Fijian (1968), Ch. 12.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc36",
        prompt: "What does 'cudrucudru' mean?",
        choices: ["quick-tempered", "shy", "healthy", "ill, sick"],
        answer: 0,
        explanation: "'cudrucudru' means quick-tempered — from the Peace Corps course, Lessons in Fijian (1968), Ch. 10.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc37",
        prompt: "What does 'māmāqī' mean?",
        choices: ["stingy", "difficult", "easy", "new"],
        answer: 0,
        explanation: "'māmāqī' means stingy — from the Peace Corps course, Lessons in Fijian (1968), Ch. 12.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc38",
        prompt: "What does 'loma levu' mean?",
        choices: ["long / tall", "near", "bad", "spacious"],
        answer: 3,
        explanation: "'loma levu' means spacious — from the Peace Corps course, Lessons in Fijian (1968), Ch. 12.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc39",
        prompt: "What does 'yāvala' mean?",
        choices: ["fat, stout", "active, hard-working", "quick-tempered", "pretty, handsome"],
        answer: 1,
        explanation: "'yāvala' means active, hard-working — from the Peace Corps course, Lessons in Fijian (1968), Ch. 15.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc40",
        prompt: "What does 'mamau' mean?",
        choices: ["thin (person)", "good", "full (after eating)", "old (person)"],
        answer: 2,
        explanation: "'mamau' means full (after eating) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc41",
        prompt: "What does 'mavoa' mean?",
        choices: ["injured", "old (of things)", "clean", "easy"],
        answer: 0,
        explanation: "'mavoa' means injured — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc42",
        prompt: "What does 'tauvimate' mean?",
        choices: ["dirty", "dizzy", "late", "ill, sick"],
        answer: 3,
        explanation: "'tauvimate' means ill, sick — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit13-pc1-mc43",
        prompt: "What does 'kidacala' mean?",
        choices: ["weak", "pretty, handsome", "surprised", "difficult"],
        answer: 2,
        explanation: "'kidacala' means surprised — from the Peace Corps course, Lessons in Fijian (1968), Ch. 18.",
        sources: ["[1]"],
      },
    ],
  },

  "unit14": {
    title: "Expanded Verbs",
    description: "Learn action verbs — swim, fly, walk, sit, stand, give, hold, and more",
    xp: 130,
    sessionSize: 6, // number of exercises drawn from the pool per practice attempt (matches original lesson length)
    skills: [14],
    note: "Many verbs add an ending when they have an object: gunu 'drink' → gunuva na bia 'drink the beer'. The consonant in the ending is fixed for each verb, so learn the full form. Before a pronoun or a person's name the ending is -i: Au raici Jone 'I see John' (Lessons in Fijian, Ch. 6).",
    exercises: [
            {
              type: "matching",
              id: "unit14-1-a",
              prompt: "Match the Fijian verb phrase to its English meaning (Part 1 of 3)",
              pairs: [
                { fijian: "qalo-va", english: "to swim" },
                { fijian: "vuka", english: "to fly" },
                { fijian: "taubale", english: "to walk" },
                { fijian: "lako mai", english: "to come" },
                { fijian: "dabe", english: "to sit" },
              ],
              explanation: "A hyphen marks the ending a verb takes when it has an object: qalo 'swim', qalova 'swim to/for something' (Lessons in Fijian, Ch. 6).",
              sources: ["[7]", "[10]", "[1]"],
            },
      {
        type: "matching",
        id: "unit14-1-b",
        prompt: "Match the Fijian verb phrase to its English meaning (Part 2 of 3)",
        pairs: [
          { fijian: "tū", english: "to stand" },
          { fijian: "soli-a", english: "to give" },
          { fijian: "taura", english: "to hold" },
          { fijian: "viri-taka", english: "to throw" },
          { fijian: "laga-ta", english: "to sing" },
        ],
        explanation: "soli + -a = solia 'give it'; laga + -ta = lagata 'sing it'. Each verb has its own fixed consonant in the ending, so learn the full form (Lessons in Fijian, Ch. 6).",
        sources: ["[7]", "[10]", "[1]"],
      },
      {
        type: "matching",
        id: "unit14-1-c",
        prompt: "Match the Fijian verb phrase to its English meaning (Part 3 of 3)",
        pairs: [
          { fijian: "rai-ca", english: "to see" },
          { fijian: "rogo-ca", english: "to hear" },
          { fijian: "kilā", english: "to know" },
          { fijian: "nanuma", english: "think/remember" },
          { fijian: "rere-vaka", english: "to fear" },
        ],
        explanation: "rai → raica, rogo → rogoca. Some verbs ending in -a just lengthen the vowel: kila → kilā 'know it' (Lessons in Fijian, Ch. 6).",
        sources: ["[7]", "[10]", "[1]"],
      },
                  {
        type: "multiple_choice",
        id: "unit14-2",
        prompt: "Which verb means 'to swim'?",
        choices: ["dabe", "qalo-va", "taubale", "vuka"],
        answer: 1,
        explanation: "'Qalo-va' = to swim. [7][10]",
        sources: ["[7]", "[10]"]
      },
      {
        type: "multiple_choice",
        id: "unit14-3",
        prompt: "How do you say 'to come' in Fijian?",
        choices: ["lako", "yani", "lako mai", "vuka"],
        answer: 2,
        explanation: "Lako mai = come. Mai points toward the speaker and yani points away, so lako yani = go over there (Lessons in Fijian, Ch. 6), (Lessons in Fijian, Ch. 13).",
        sources: ["[1]"],
      },
      {
        type: "typing",
        id: "unit14-4",
        prompt: "Type the Fijian verb for 'to stand'",
        answer: "tū",
        altAnswers: ["tūcake", "tū cake"],
        note: "Also accepts 'tū cake' (stand up).",
        explanation: "Tū means stand; tū cake = stand up (cake 'up'). After another verb, tū shows a state that continues: Na cava o a cakava tū e nanoa? (Lessons in Fijian, Ch. 3), (Lessons in Fijian, Ch. 15).",
        sources: ["[1]"],
      },
      {
        type: "sentence_builder",
        id: "unit14-5",
        prompt: "Build: 'I saw him'",
        words: ["au", "a", "raici", "koya", "raica", "na"],
        answer: "Au a raici koya",
        explanation: "Au a raici koya = 'I saw him'. Before a pronoun or a person's name, the transitive ending is -i instead of -a: raica na vale but raici koya (Lessons in Fijian, Ch. 6).",
        sources: ["[1]"],
      },
    
      {
        type: "multiple_choice",
        id: "unit14-pool1",
        prompt: "What does 'vuka' mean?",
        choices: ["to fly", "to swim", "to sing", "to walk"],
        answer: 0,
        explanation: "'vuka' means to fly — from the vocabulary taught in unit14-1-a's matching exercise.",
        sources: ["[7]", "[10]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pool2",
        prompt: "What does 'taubale' mean?",
        choices: ["to give", "to walk", "to hold", "to know"],
        answer: 1,
        explanation: "'taubale' means to walk — from the vocabulary taught in unit14-1-a's matching exercise.",
        sources: ["[7]", "[10]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pool3",
        prompt: "What does 'dabe' mean?",
        choices: ["to sit", "to give", "to fear", "to hold"],
        answer: 0,
        explanation: "'dabe' means to sit — from the vocabulary taught in unit14-1-a's matching exercise.",
        sources: ["[7]", "[10]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pool4",
        prompt: "What does 'soli-a' mean?",
        choices: ["to know", "to sit", "to sing", "to give"],
        answer: 3,
        explanation: "'soli-a' means to give — from the vocabulary taught in unit14-1-b's matching exercise.",
        sources: ["[7]", "[10]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pool5",
        prompt: "What does 'taura' mean?",
        choices: ["to give", "to fly", "to hold", "to walk"],
        answer: 2,
        explanation: "'taura' means to hold — from the vocabulary taught in unit14-1-b's matching exercise.",
        sources: ["[7]", "[10]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pool6",
        prompt: "What does 'viri-taka' mean?",
        choices: ["to know", "to throw", "to fly", "to hear"],
        answer: 1,
        explanation: "'viri-taka' means to throw — from the vocabulary taught in unit14-1-b's matching exercise.",
        sources: ["[7]", "[10]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pool7",
        prompt: "What does 'laga-ta' mean?",
        choices: ["to sing", "think/remember", "to know", "to hear"],
        answer: 0,
        explanation: "'laga-ta' means to sing — from the vocabulary taught in unit14-1-b's matching exercise.",
        sources: ["[7]", "[10]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pool8",
        prompt: "What does 'rai-ca' mean?",
        choices: ["to know", "to see", "to throw", "to come"],
        answer: 1,
        explanation: "'rai-ca' means to see — from the vocabulary taught in unit14-1-c's matching exercise.",
        sources: ["[7]", "[10]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pool9",
        prompt: "What does 'rogo-ca' mean?",
        choices: ["to fly", "to see", "to throw", "to hear"],
        answer: 3,
        explanation: "'rogo-ca' means to hear — from the vocabulary taught in unit14-1-c's matching exercise.",
        sources: ["[7]", "[10]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pool10",
        prompt: "What does 'kilā' mean?",
        choices: ["to hear", "to walk", "to know", "to swim"],
        answer: 2,
        explanation: "'kilā' means to know — from the vocabulary taught in unit14-1-c's matching exercise.",
        sources: ["[7]", "[10]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pool11",
        prompt: "What does 'nanuma' mean?",
        choices: ["to walk", "to hold", "to know", "think/remember"],
        answer: 3,
        explanation: "'nanuma' means think/remember — from the vocabulary taught in unit14-1-c's matching exercise.",
        sources: ["[7]", "[10]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pool12",
        prompt: "What does 'rere-vaka' mean?",
        choices: ["to fear", "to hear", "to come", "to stand"],
        answer: 0,
        explanation: "'rere-vaka' means to fear — from the vocabulary taught in unit14-1-c's matching exercise.",
        sources: ["[7]", "[10]"],
      },
    
      {
        type: "matching",
        id: "unit14-d1-a",
        prompt: "Match the new Fijian verbs to its English meaning (Part 1 of 2) — from Gatty's dictionary",
        pairs: [
          { fijian: "bese", english: "to refuse" },
          { fijian: "biu", english: "to put / leave / discard" },
          { fijian: "boka", english: "to squeeze" },
          { fijian: "boko", english: "to turn off / extinguish" },
          { fijian: "bole", english: "to challenge" },
          { fijian: "bona", english: "to stuff / plug up" },
        ],
        sources: ["[13]"],
        explanation: "New vocabulary from Gatty's Fijian-English Dictionary (2009): bese (to refuse), biu (to put / leave / discard), boka (to squeeze), boko (to turn off / extinguish), bole (to challenge), bona (to stuff / plug up).",
      },
      {
        type: "matching",
        id: "unit14-d1-b",
        prompt: "Match the new Fijian verbs to its English meaning (Part 2 of 2) — from Gatty's dictionary",
        pairs: [
          { fijian: "bore", english: "to wash / rinse" },
          { fijian: "bota", english: "to paste / stick" },
          { fijian: "bote", english: "to break / snap" },
        ],
        sources: ["[13]"],
        explanation: "New vocabulary from Gatty's Fijian-English Dictionary (2009): bore (to wash / rinse), bota (to paste / stick), bote (to break / snap).",
      },
      {
        type: "multiple_choice",
        id: "unit14-d1-mc1",
        prompt: "What does 'bese' mean?",
        choices: ["to give", "to fly", "to come", "to refuse"],
        answer: 3,
        explanation: "'bese' means to refuse — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-d1-mc2",
        prompt: "What does 'biu' mean?",
        choices: ["to come", "to put / leave / discard", "to squeeze", "to paste / stick"],
        answer: 1,
        explanation: "'biu' means to put / leave / discard — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-d1-mc3",
        prompt: "What does 'boka' mean?",
        choices: ["to know", "to give", "to squeeze", "to challenge"],
        answer: 2,
        explanation: "'boka' means to squeeze — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-d1-mc4",
        prompt: "What does 'boko' mean?",
        choices: ["to fear", "to stuff / plug up", "to refuse", "to turn off / extinguish"],
        answer: 3,
        explanation: "'boko' means to turn off / extinguish — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-d1-mc5",
        prompt: "What does 'bole' mean?",
        choices: ["to challenge", "to come", "to squeeze", "to sing"],
        answer: 0,
        explanation: "'bole' means to challenge — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-d1-mc6",
        prompt: "What does 'bona' mean?",
        choices: ["to stuff / plug up", "to refuse", "to sing", "to hold"],
        answer: 0,
        explanation: "'bona' means to stuff / plug up — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-d1-mc7",
        prompt: "What does 'bore' mean?",
        choices: ["to wash / rinse", "to stand", "to come", "to fly"],
        answer: 0,
        explanation: "'bore' means to wash / rinse — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-d1-mc8",
        prompt: "What does 'bota' mean?",
        choices: ["to hold", "to paste / stick", "to challenge", "to break / snap"],
        answer: 1,
        explanation: "'bota' means to paste / stick — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-d1-mc9",
        prompt: "What does 'bote' mean?",
        choices: ["to wash / rinse", "to put / leave / discard", "to throw", "to break / snap"],
        answer: 3,
        explanation: "'bote' means to break / snap — new vocabulary from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-g1",
        prompt: "Which sentence means 'He is drinking the beer'?",
        choices: ["Sa gunuva na bia o koya", "Sa gunu na bia o koya", "Sa gunuvi na bia o koya", "Sa bia gunu o koya"],
        answer: 0,
        explanation: "With an object, gunu 'drink' takes its transitive ending: gunuva. Without an object it stays gunu: Sa gunu tiko na tamamu (Lessons in Fijian, Ch. 6).",
        choiceNotes: { "Sa gunu na bia o koya": "Gunu without an ending is for no object: Sa gunu tiko na tamamu." },
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-g2",
        prompt: "Why is it 'Au raici Jone' and not 'Au raica Jone'?",
        choices: ["Names and pronouns take -i instead of -a", "Raici is the past tense", "Raici means \"see again\"", "Jone is plural"],
        answer: 0,
        explanation: "Transitive verbs end in -i before proper nouns and pronouns: Au raici Jone, Au raici koya, Au raici tamaqu — but Au raica na vale (Lessons in Fijian, Ch. 6).",
        choiceNotes: { "Raici is the past tense": "Raici is not a tense: au raici iko means 'I see you' or 'I saw you'." },
        sources: ["[1]"],
      },
      {
        type: "cloze",
        id: "unit14-g3",
        prompt: "Au ___ Jone.",
        translation: "I see John.",
        answer: "raici",
        explanation: "Raica becomes raici before a person's name or a pronoun (Lessons in Fijian, Ch. 6).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit14-pc1-a",
        prompt: "Match the new Fijian action verbs to their English meaning (Part 1 of 10) — from Lessons in Fijian",
        pairs: [
          { fijian: "qoli", english: "fish with a net" },
          { fijian: "siwa", english: "fish with a line" },
          { fijian: "soko", english: "sail" },
          { fijian: "tara", english: "build" },
          { fijian: "tea", english: "plant (it)" },
          { fijian: "tagi", english: "cry" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): qoli (fish with a net), siwa (fish with a line), soko (sail), tara (build), tea (plant (it)), tagi (cry).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit14-pc1-b",
        prompt: "Match the new Fijian action verbs to their English meaning (Part 2 of 10) — from Lessons in Fijian",
        pairs: [
          { fijian: "dredre", english: "laugh, smile" },
          { fijian: "cudru", english: "be angry" },
          { fijian: "luvu", english: "drown" },
          { fijian: "curu", english: "enter" },
          { fijian: "lululu", english: "shake hands" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): dredre (laugh, smile), cudru (be angry), luvu (drown), curu (enter), lululu (shake hands).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit14-pc1-c",
        prompt: "Match the new Fijian action verbs to their English meaning (Part 3 of 10) — from Lessons in Fijian",
        pairs: [
          { fijian: "samaka", english: "sweep (it)" },
          { fijian: "savata", english: "wash (it)" },
          { fijian: "tekivū", english: "start, begin" },
          { fijian: "vaka-otia", english: "finish (it)" },
          { fijian: "tovolea", english: "try" },
          { fijian: "wāraka", english: "wait for" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): samaka (sweep (it)), savata (wash (it)), tekivū (start, begin), vaka-otia (finish (it)), tovolea (try), wāraka (wait for).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit14-pc1-d",
        prompt: "Match the new Fijian action verbs to their English meaning (Part 4 of 10) — from Lessons in Fijian",
        pairs: [
          { fijian: "muria", english: "follow (it)" },
          { fijian: "toki", english: "move house" },
          { fijian: "vodo", english: "board, ride" },
          { fijian: "yaco", english: "arrive, happen" },
          { fijian: "sota", english: "meet" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): muria (follow (it)), toki (move house), vodo (board, ride), yaco (arrive, happen), sota (meet).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit14-pc1-e",
        prompt: "Match the new Fijian action verbs to their English meaning (Part 5 of 10) — from Lessons in Fijian",
        pairs: [
          { fijian: "kaciva", english: "call (someone)" },
          { fijian: "kerea", english: "ask for (something)" },
          { fijian: "taroga", english: "ask (a question)" },
          { fijian: "vukea", english: "help (someone)" },
          { fijian: "kauta", english: "carry" },
          { fijian: "voli", english: "buy" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): kaciva (call (someone)), kerea (ask for (something)), taroga (ask (a question)), vukea (help (someone)), kauta (carry), voli (buy).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit14-pc1-f",
        prompt: "Match the new Fijian action verbs to their English meaning (Part 6 of 10) — from Lessons in Fijian",
        pairs: [
          { fijian: "volitaka", english: "sell" },
          { fijian: "gādē", english: "stroll, go for a walk" },
          { fijian: "cabe", english: "climb" },
          { fijian: "keli", english: "dig" },
          { fijian: "mamā", english: "chew" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): volitaka (sell), gādē (stroll, go for a walk), cabe (climb), keli (dig), mamā (chew).",
        sources: ["[14]", "[1]"],
      },
      {
        type: "matching",
        id: "unit14-pc1-g",
        prompt: "Match the new Fijian action verbs to their English meaning (Part 7 of 10) — from Lessons in Fijian",
        pairs: [
          { fijian: "tiloma", english: "swallow (it)" },
          { fijian: "guilecava", english: "forget" },
          { fijian: "qito", english: "play" },
          { fijian: "vaka-cegu", english: "rest" },
          { fijian: "wilika", english: "count, read (it)" },
          { fijian: "vaka-vulica", english: "teach (someone)" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): tiloma (swallow (it)), guilecava (forget), qito (play), vaka-cegu (rest), wilika (count, read (it)), vaka-vulica (teach (someone)).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit14-pc1-h",
        prompt: "Match the new Fijian action verbs to their English meaning (Part 8 of 10) — from Lessons in Fijian",
        pairs: [
          { fijian: "maroroya", english: "keep safe, look after (it)" },
          { fijian: "vunia", english: "hide (it)" },
          { fijian: "laveta", english: "lift (it) up" },
          { fijian: "tubu", english: "grow (of plants)" },
          { fijian: "sogo", english: "close, shut" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): maroroya (keep safe, look after (it)), vunia (hide (it)), laveta (lift (it) up), tubu (grow (of plants)), sogo (close, shut).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit14-pc1-i",
        prompt: "Match the new Fijian action verbs to their English meaning (Part 9 of 10) — from Lessons in Fijian",
        pairs: [
          { fijian: "dolava", english: "open (it)" },
          { fijian: "nuitaka", english: "hope" },
          { fijian: "vaka-bauta", english: "believe" },
          { fijian: "lomana", english: "love, care for" },
          { fijian: "qarava", english: "look after, attend to" },
          { fijian: "were", english: "weed, cut grass" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): dolava (open (it)), nuitaka (hope), vaka-bauta (believe), lomana (love, care for), qarava (look after, attend to), were (weed, cut grass).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit14-pc1-j",
        prompt: "Match the new Fijian action verbs to their English meaning (Part 10 of 10) — from Lessons in Fijian",
        pairs: [
          { fijian: "vaka-sasaqa", english: "cook, boil" },
          { fijian: "dromu", english: "sink; set (of the sun)" },
          { fijian: "liwa", english: "blow (of the wind)" },
          { fijian: "taukena", english: "own (it)" },
          { fijian: "draiva", english: "drive" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): vaka-sasaqa (cook, boil), dromu (sink; set (of the sun)), liwa (blow (of the wind)), taukena (own (it)), draiva (drive).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc1",
        prompt: "What does 'qoli' mean?",
        choices: ["stroll, go for a walk", "ask for (something)", "to know", "to fish"],
        answer: 3,
        explanation: "'qoli' means to fish (the training manual's gloss; Lessons in Fijian adds: with a net) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc2",
        prompt: "What does 'siwa' mean?",
        choices: ["hide (it)", "buy", "fish with a line", "own (it)"],
        answer: 2,
        explanation: "'siwa' means fish with a line — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc3",
        prompt: "What does 'soko' mean?",
        choices: ["to stand", "open (it)", "sail", "be angry"],
        answer: 2,
        explanation: "'soko' means sail — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc4",
        prompt: "What does 'tara' mean?",
        choices: ["build", "carry", "help (someone)", "finish (it)"],
        answer: 0,
        explanation: "'tara' means build — from the Peace Corps course, Lessons in Fijian (1968), Ch. 4.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc5",
        prompt: "What does 'tea' mean?",
        choices: ["plant (it)", "ask for (something)", "to hear", "to challenge"],
        answer: 0,
        explanation: "'tea' means plant (it) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc6",
        prompt: "What does 'tagi' mean?",
        choices: ["to fear", "wash (it)", "cry", "grow (of plants)"],
        answer: 2,
        explanation: "'tagi' means cry — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc7",
        prompt: "What does 'dredre' mean?",
        choices: ["teach (someone)", "sell", "laugh, smile", "look after, attend to"],
        answer: 2,
        explanation: "'dredre' means laugh, smile — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc8",
        prompt: "What does 'cudru' mean?",
        choices: ["to fear", "be angry, frustrated", "sail", "wash (it)"],
        answer: 1,
        explanation: "'cudru' means be angry, frustrated — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc9",
        prompt: "What does 'luvu' mean?",
        choices: ["climb", "to put / leave / discard", "try", "drown"],
        answer: 3,
        explanation: "'luvu' means drown — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc10",
        prompt: "What does 'curu' mean?",
        choices: ["arrive, happen", "love, care for", "enter", "sweep (it)"],
        answer: 2,
        explanation: "'curu' means enter — from the Peace Corps course, Lessons in Fijian (1968), Ch. 9.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc11",
        prompt: "What does 'lululu' mean?",
        choices: ["shake hands", "to wash / rinse", "carry", "think/remember"],
        answer: 0,
        explanation: "'lululu' means shake hands — from the Peace Corps course, Lessons in Fijian (1968), Ch. 9.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc12",
        prompt: "What does 'samaka' mean?",
        choices: ["swallow (it)", "sweep (it)", "to swim", "grow (of plants)"],
        answer: 1,
        explanation: "'samaka' means sweep (it) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 9.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc13",
        prompt: "What does 'savata' mean?",
        choices: ["teach (someone)", "call (someone)", "sweep (it)", "wash (it)"],
        answer: 3,
        explanation: "'savata' means wash (it) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc14",
        prompt: "What does 'tekivū' mean?",
        choices: ["teach (someone)", "to hold", "start, begin", "forget"],
        answer: 2,
        explanation: "'tekivū' means start, begin — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc15",
        prompt: "What does 'vaka-otia' mean?",
        choices: ["finish (it)", "to see", "start, begin", "cook, boil"],
        answer: 0,
        explanation: "'vaka-otia' means finish (it) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 9.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc16",
        prompt: "What does 'tovolea' mean?",
        choices: ["to refuse", "try", "love, care for", "rest"],
        answer: 1,
        explanation: "'tovolea' means try — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc17",
        prompt: "What does 'wāraka' mean?",
        choices: ["call (someone)", "arrive, happen", "swallow (it)", "wait for"],
        answer: 3,
        explanation: "'wāraka' means wait for — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc18",
        prompt: "What does 'muria' mean?",
        choices: ["count, read (it)", "follow (it)", "weed, cut grass", "to put / leave / discard"],
        answer: 1,
        explanation: "'muria' means follow (it) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 4.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc19",
        prompt: "What does 'toki' mean?",
        choices: ["to fly", "move house", "board, ride", "forget"],
        answer: 1,
        explanation: "'toki' means move house — from the Peace Corps course, Lessons in Fijian (1968), Ch. 7.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc20",
        prompt: "What does 'vodo' mean?",
        choices: ["own (it)", "to fear", "board, ride", "cook, boil"],
        answer: 2,
        explanation: "'vodo' means board, ride — from the Peace Corps course, Lessons in Fijian (1968), Ch. 7.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc21",
        prompt: "What does 'yaco' mean?",
        choices: ["believe", "arrive, happen", "to sit", "to sing"],
        answer: 1,
        explanation: "'yaco' means arrive, happen — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc22",
        prompt: "What does 'sota' mean?",
        choices: ["chew", "hide (it)", "meet", "to wash / rinse"],
        answer: 2,
        explanation: "'sota' means meet — from the Peace Corps course, Lessons in Fijian (1968), Ch. 7.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc23",
        prompt: "What does 'kaciva' mean?",
        choices: ["cook, boil", "to break / snap", "to turn off / extinguish", "call (someone)"],
        answer: 3,
        explanation: "'kaciva' means call (someone) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc24",
        prompt: "What does 'kerea' mean?",
        choices: ["to request, ask for", "to swim", "love, care for", "to fear"],
        answer: 0,
        explanation: "'kerea' means to request, ask for (something) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc25",
        prompt: "What does 'taroga' mean?",
        choices: ["board, ride", "to break / snap", "to know", "ask (a question)"],
        answer: 3,
        explanation: "'taroga' means ask (a question) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc26",
        prompt: "What does 'vukea' mean?",
        choices: ["love, care for", "open (it)", "blow (of the wind)", "help (someone)"],
        answer: 3,
        explanation: "'vukea' means help (someone) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc27",
        prompt: "What does 'kauta' mean?",
        choices: ["believe", "to turn off / extinguish", "carry", "be angry"],
        answer: 2,
        explanation: "'kauta' means carry — from the Peace Corps course, Lessons in Fijian (1968), Ch. 7.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc28",
        prompt: "What does 'voli' mean?",
        choices: ["to swim", "close, shut", "buy", "to refuse"],
        answer: 2,
        explanation: "'voli' means buy — from the Peace Corps course, Lessons in Fijian (1968), Ch. 7.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc29",
        prompt: "What does 'volitaka' mean?",
        choices: ["think/remember", "sell", "plant (it)", "cook, boil"],
        answer: 1,
        explanation: "'volitaka' means sell — from the Peace Corps course, Lessons in Fijian (1968), Ch. 7.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc30",
        prompt: "What does 'gādē' mean?",
        choices: ["build", "to know", "to challenge", "stroll, go for a walk"],
        answer: 3,
        explanation: "'gādē' means stroll, go for a walk — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc31",
        prompt: "What does 'cabe' mean?",
        choices: ["laugh, smile", "climb", "to squeeze", "think/remember"],
        answer: 1,
        explanation: "'cabe' means climb — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc32",
        prompt: "What does 'keli' mean?",
        choices: ["dig", "call (someone)", "move house", "carry"],
        answer: 0,
        explanation: "'keli' means dig — from the Peace Corps course, Lessons in Fijian (1968), Ch. 16.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc33",
        prompt: "What does 'mamā' mean?",
        choices: ["to refuse", "cook, boil", "chew", "wash (it)"],
        answer: 2,
        explanation: "'mamā' means chew — from the Peace Corps course, Lessons in Fijian (1968), Ch. 17.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc34",
        prompt: "What does 'tiloma' mean?",
        choices: ["finish (it)", "ask for (something)", "swallow (it)", "to stand"],
        answer: 2,
        explanation: "'tiloma' means swallow (it) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 17.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc35",
        prompt: "What does 'guilecava' mean?",
        choices: ["to stuff / plug up", "to challenge", "to swim", "forget"],
        answer: 3,
        explanation: "'guilecava' means forget — from the Peace Corps course, Lessons in Fijian (1968), Ch. 17.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc36",
        prompt: "What does 'qito' mean?",
        choices: ["start, begin", "to break / snap", "grow (of plants)", "play"],
        answer: 3,
        explanation: "'qito' means play — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc37",
        prompt: "What does 'vaka-cegu' mean?",
        choices: ["rest", "swallow (it)", "help (someone)", "to paste / stick"],
        answer: 0,
        explanation: "'vaka-cegu' means rest — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc38",
        prompt: "What does 'wilika' mean?",
        choices: ["think/remember", "to walk", "believe", "count, read (it)"],
        answer: 3,
        explanation: "'wilika' means count, read (it) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc39",
        prompt: "What does 'vaka-vulica' mean?",
        choices: ["teach (someone)", "to walk", "sail", "weed, cut grass"],
        answer: 0,
        explanation: "'vaka-vulica' means teach (someone) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 14.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc40",
        prompt: "What does 'maroroya' mean?",
        choices: ["move house", "to give", "keep safe, look after (it)", "stroll, go for a walk"],
        answer: 2,
        explanation: "'maroroya' means keep safe, look after (it) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 13.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc41",
        prompt: "What does 'vunia' mean?",
        choices: ["to fly", "enter", "open (it)", "hide (it)"],
        answer: 3,
        explanation: "'vunia' means hide (it) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 13.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc42",
        prompt: "What does 'laveta' mean?",
        choices: ["lift (it) up", "dig", "to know", "start, begin"],
        answer: 0,
        explanation: "'laveta' means lift (it) up — from the Peace Corps course, Lessons in Fijian (1968), Ch. 10.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc43",
        prompt: "What does 'tubu' mean?",
        choices: ["climb", "start, begin", "to sit", "grow (of plants)"],
        answer: 3,
        explanation: "'tubu' means grow (of plants) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 9.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc44",
        prompt: "What does 'sogo' mean?",
        choices: ["lift (it) up", "close, shut", "cook, boil", "to give"],
        answer: 1,
        explanation: "'sogo' means close, shut — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc45",
        prompt: "What does 'dolava' mean?",
        choices: ["follow (it)", "open (it)", "fish with a line", "drive"],
        answer: 1,
        explanation: "'dolava' means open (it) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 11.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc46",
        prompt: "What does 'nuitaka' mean?",
        choices: ["sink; set (of the sun)", "hope", "to stand", "to throw"],
        answer: 1,
        explanation: "'nuitaka' means hope — from the Peace Corps course, Lessons in Fijian (1968), Ch. 7.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc47",
        prompt: "What does 'vaka-bauta' mean?",
        choices: ["to swim", "believe", "to squeeze", "to sit"],
        answer: 1,
        explanation: "'vaka-bauta' means believe — from the Peace Corps course, Lessons in Fijian (1968), Ch. 7.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc48",
        prompt: "What does 'lomana' mean?",
        choices: ["wash (it)", "love, care for", "build", "lift (it) up"],
        answer: 1,
        explanation: "'lomana' means love, care for — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc49",
        prompt: "What does 'qarava' mean?",
        choices: ["sail", "to see", "drive", "look after, attend to"],
        answer: 3,
        explanation: "'qarava' means look after, attend to — from the Peace Corps course, Lessons in Fijian (1968), Ch. 6.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc50",
        prompt: "What does 'were' mean?",
        choices: ["fish with a line", "be angry", "laugh, smile", "weed, cut grass"],
        answer: 3,
        explanation: "'were' means weed, cut grass — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc51",
        prompt: "What does 'vaka-sasaqa' mean?",
        choices: ["cook, boil", "build", "fish with a line", "count, read (it)"],
        answer: 0,
        explanation: "'vaka-sasaqa' means cook, boil — from the Peace Corps course, Lessons in Fijian (1968), Ch. 9.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc52",
        prompt: "What does 'dromu' mean?",
        choices: ["fish with a net", "count, read (it)", "stroll, go for a walk", "sink; set (of the sun)"],
        answer: 3,
        explanation: "'dromu' means sink; set (of the sun) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 15.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc53",
        prompt: "What does 'liwa' mean?",
        choices: ["stroll, go for a walk", "blow (of the wind)", "sweep (it)", "believe"],
        answer: 1,
        explanation: "'liwa' means blow (of the wind) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 15.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc54",
        prompt: "What does 'taukena' mean?",
        choices: ["close, shut", "own (it)", "cook, boil", "sell"],
        answer: 1,
        explanation: "'taukena' means own (it) — from the Peace Corps course, Lessons in Fijian (1968), Ch. 16.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit14-pc1-mc55",
        prompt: "What does 'draiva' mean?",
        choices: ["drive", "to turn off / extinguish", "help (someone)", "to hear"],
        answer: 0,
        explanation: "'draiva' means drive — from the Peace Corps course, Lessons in Fijian (1968), Ch. 13.",
        sources: ["[1]"],
      },
    ]
  },

  "unit15": {
    title: "Everyday Objects",
    description: "Learn words for common household items and objects",
    xp: 110,
    sessionSize: 6, // number of exercises drawn from the pool per practice attempt
    skills: [15],
    note: "Several object words are written with i in front (i sele 'knife', ivola 'book'). Ordinary things take no- for 'my': na noqu i sele 'my knife'. Many objects are English borrowings reshaped to Fijian sounds: teveli 'table', kī 'key', kōvate 'cupboard' (Lessons in Fijian, Ch. 5, 13).",
    exercises: [
      {
        type: "matching",
        id: "unit15-1-a",
        prompt: "Match the Fijian word to its English meaning (Part 1 of 2)",
        pairs: [
          { fijian: "bausa", english: "purse / wallet" },
          { fijian: "belo", english: "bell" },
          { fijian: "beseni", english: "basin" },
          { fijian: "beteri", english: "battery" },
        ],
        sources: ["[14]", "[13]"],
        explanation: "Everyday object vocabulary from Gatty's Fijian-English Dictionary (2009): bausa (purse / wallet), belo (bell), beseni (basin), beteri (battery).",
      },
      {
        type: "matching",
        id: "unit15-1-b",
        prompt: "Match the Fijian word to its English meaning (Part 2 of 2)",
        pairs: [
          { fijian: "bilo", english: "cup" },
          { fijian: "boti", english: "canoe" },
          { fijian: "benu", english: "garbage / rubbish" },
        ],
        sources: ["[13]"],
        explanation: "Everyday object vocabulary from Gatty's Fijian-English Dictionary (2009): bilo (cup), boti (canoe), benu (garbage / rubbish).",
      },
      {
        type: "multiple_choice",
        id: "unit15-2",
        prompt: "What does 'bausa' mean?",
        choices: ["canoe", "garbage / rubbish", "bell", "purse / wallet"],
        answer: 3,
        explanation: "'bausa' means purse / wallet — from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-3",
        prompt: "What does 'belo' mean?",
        choices: ["cup", "basin", "garbage / rubbish", "bell"],
        answer: 3,
        explanation: "'belo' means bell — from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-4",
        prompt: "What does 'beseni' mean?",
        choices: ["battery", "canoe", "garbage / rubbish", "basin"],
        answer: 3,
        explanation: "'beseni' means basin — from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-5",
        prompt: "What does 'beteri' mean?",
        choices: ["cup", "garbage / rubbish", "basin", "battery"],
        answer: 3,
        explanation: "'beteri' means battery — from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-6",
        prompt: "What does 'bilo' mean?",
        choices: ["garbage / rubbish", "battery", "purse / wallet", "cup"],
        answer: 3,
        explanation: "'bilo' means cup — from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-7",
        prompt: "What does 'boti' mean?",
        choices: ["garbage / rubbish", "basin", "canoe", "battery"],
        answer: 2,
        explanation: "'boti' means canoe — from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-8",
        prompt: "What does 'benu' mean?",
        choices: ["garbage / rubbish", "battery", "canoe", "basin"],
        answer: 0,
        explanation: "'benu' means garbage / rubbish — from Gatty's Fijian-English Dictionary (2009).",
        sources: ["[13]"],
      },
      {
        type: "typing",
        id: "unit15-typing1",
        prompt: "Type the Fijian word for 'purse / wallet'",
        answer: "bausa",
        sources: ["[13]"],
        explanation: "'bausa' means purse / wallet — everyday object vocabulary from Gatty's Fijian-English Dictionary (2009).",
      },
      {
        type: "typing",
        id: "unit15-typing2",
        prompt: "Type the Fijian word for 'bell'",
        answer: "belo",
        sources: ["[13]"],
        explanation: "'belo' means bell — everyday object vocabulary from Gatty's Fijian-English Dictionary (2009).",
      },
      {
        type: "matching",
        id: "unit15-pc1-a",
        prompt: "Match the new Fijian object words to their English meaning (Part 1 of 6) — from Lessons in Fijian",
        pairs: [
          { fijian: "i sele", english: "knife" },
          { fijian: "ivola", english: "book, letter" },
          { fijian: "i vāvā", english: "shoe" },
          { fijian: "sote", english: "shirt" },
          { fijian: "tarausese", english: "trousers" },
          { fijian: "vinivo", english: "dress" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): i sele (knife), ivola (book, letter), i vāvā (shoe), sote (shirt), tarausese (trousers), vinivo (dress).",
        sources: ["[14]", "[1]"],
      },
      {
        type: "matching",
        id: "unit15-pc1-b",
        prompt: "Match the new Fijian object words to their English meaning (Part 2 of 6) — from Lessons in Fijian",
        pairs: [
          { fijian: "isulu", english: "clothes" },
          { fijian: "kato", english: "box, basket, suitcase" },
          { fijian: "kuro", english: "cooking pot" },
          { fijian: "tānoa", english: "kava bowl" },
          { fijian: "i mocemoce", english: "bed" },
          { fijian: "kī", english: "key" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): isulu (clothes), kato (box, basket, suitcase), kuro (cooking pot), tānoa (kava bowl), i mocemoce (bed), kī (key).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit15-pc1-c",
        prompt: "Match the new Fijian object words to their English meaning (Part 3 of 6) — from Lessons in Fijian",
        pairs: [
          { fijian: "kōvate", english: "cupboard" },
          { fijian: "teveli", english: "table" },
          { fijian: "cina", english: "lamp, torch" },
          { fijian: "iviu", english: "umbrella" },
          { fijian: "māsese", english: "matches" },
          { fijian: "sovu", english: "soap" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): kōvate (cupboard), teveli (table), cina (lamp, torch), iviu (umbrella), māsese (matches), sovu (soap).",
        sources: ["[14]", "[1]"],
      },
      {
        type: "matching",
        id: "unit15-pc1-d",
        prompt: "Match the new Fijian object words to their English meaning (Part 4 of 6) — from Lessons in Fijian",
        pairs: [
          { fijian: "taga", english: "bag, pocket" },
          { fijian: "i iloilo", english: "glass, mirror" },
          { fijian: "mata iloilo", english: "spectacles" },
          { fijian: "i lavo", english: "money" },
          { fijian: "taunamu", english: "mosquito net" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): taga (bag, pocket), i iloilo (glass, mirror), mata iloilo (spectacles), i lavo (money), taunamu (mosquito net).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit15-pc1-e",
        prompt: "Match the new Fijian object words to their English meaning (Part 5 of 6) — from Lessons in Fijian",
        pairs: [
          { fijian: "masi", english: "tapa cloth" },
          { fijian: "wā ni siwa", english: "fishing line" },
          { fijian: "baca", english: "bait" },
          { fijian: "moto", english: "spear" },
          { fijian: "tabua", english: "whale's tooth" },
          { fijian: "i sū", english: "coconut-leaf basket" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): masi (tapa cloth), wā ni siwa (fishing line), baca (bait), moto (spear), tabua (whale's tooth), i sū (coconut-leaf basket).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit15-pc1-f",
        prompt: "Match the new Fijian object words to their English meaning (Part 6 of 6) — from Lessons in Fijian",
        pairs: [
          { fijian: "itataviraki", english: "broom" },
          { fijian: "i yāyā", english: "belongings, luggage" },
          { fijian: "kaloko", english: "clock" },
          { fijian: "peni", english: "pen" },
          { fijian: "motokā", english: "car" },
          { fijian: "waqa", english: "boat" },
        ],
        explanation: "New vocabulary from the Peace Corps course, Lessons in Fijian (1968): itataviraki (broom), i yāyā (belongings, luggage), kaloko (clock), peni (pen), motokā (car), waqa (boat).",
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc1",
        prompt: "What does 'i sele' mean?",
        choices: ["spectacles", "soap", "bait", "knife"],
        answer: 3,
        explanation: "'i sele' means knife — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc2",
        prompt: "What does 'ivola' mean?",
        choices: ["bed", "fishing line", "book, letter", "cup"],
        answer: 2,
        explanation: "'ivola' means book, letter — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc3",
        prompt: "What does 'i vāvā' mean?",
        choices: ["shoe", "battery", "broom", "spectacles"],
        answer: 0,
        explanation: "'i vāvā' means shoe — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc4",
        prompt: "What does 'sote' mean?",
        choices: ["umbrella", "boat", "whale's tooth", "shirt"],
        answer: 3,
        explanation: "'sote' means shirt — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc5",
        prompt: "What does 'tarausese' mean?",
        choices: ["glass, mirror", "bag, pocket", "trousers", "table"],
        answer: 2,
        explanation: "'tarausese' means trousers — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc6",
        prompt: "What does 'vinivo' mean?",
        choices: ["dress", "coconut-leaf basket", "spectacles", "boat"],
        answer: 0,
        explanation: "'vinivo' means dress — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc7",
        prompt: "What does 'isulu' mean?",
        choices: ["mosquito net", "box, basket, suitcase", "coconut-leaf basket", "clothes"],
        answer: 3,
        explanation: "'isulu' means clothes — from the Peace Corps course, Lessons in Fijian (1968), Ch. 8.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc8",
        prompt: "What does 'kato' mean?",
        choices: ["bait", "spear", "bed", "box, basket, suitcase"],
        answer: 3,
        explanation: "'kato' means box, basket, suitcase — from the Peace Corps course, Lessons in Fijian (1968), Ch. 13.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc9",
        prompt: "What does 'kuro' mean?",
        choices: ["book, letter", "bait", "coconut-leaf basket", "cooking pot"],
        answer: 3,
        explanation: "'kuro' means cooking pot — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc10",
        prompt: "What does 'tānoa' mean?",
        choices: ["clock", "garbage / rubbish", "kava bowl", "soap"],
        answer: 2,
        explanation: "'tānoa' means kava bowl — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc11",
        prompt: "What does 'i mocemoce' mean?",
        choices: ["battery", "bed", "shirt", "basin"],
        answer: 1,
        explanation: "'i mocemoce' means bed — from the Peace Corps course, Lessons in Fijian (1968), Ch. 4.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc12",
        prompt: "What does 'kī' mean?",
        choices: ["battery", "dress", "whale's tooth", "key"],
        answer: 3,
        explanation: "'kī' means key — from the Peace Corps course, Lessons in Fijian (1968), Ch. 13.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc13",
        prompt: "What does 'kōvate' mean?",
        choices: ["soap", "boat", "spectacles", "cupboard"],
        answer: 3,
        explanation: "'kōvate' means cupboard — from the Peace Corps course, Lessons in Fijian (1968), Ch. 13.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc14",
        prompt: "What does 'teveli' mean?",
        choices: ["table", "coconut-leaf basket", "clothes", "pen"],
        answer: 0,
        explanation: "'teveli' means table — from the Peace Corps course, Lessons in Fijian (1968), Ch. 13.",
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc15",
        prompt: "What does 'cina' mean?",
        choices: ["knife", "purse / wallet", "pen", "lamp, torch"],
        answer: 3,
        explanation: "'cina' means lamp, torch — from the Peace Corps course, Lessons in Fijian (1968), Ch. 13.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc16",
        prompt: "What does 'iviu' mean?",
        choices: ["basin", "umbrella", "money", "coconut-leaf basket"],
        answer: 1,
        explanation: "'iviu' means umbrella — from the Peace Corps course, Lessons in Fijian (1968), Ch. 13.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc17",
        prompt: "What does 'māsese' mean?",
        choices: ["key", "bed", "lamp, torch", "matches"],
        answer: 3,
        explanation: "'māsese' means matches — from the Peace Corps course, Lessons in Fijian (1968), Ch. 9.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc18",
        prompt: "What does 'sovu' mean?",
        choices: ["mosquito net", "soap", "broom", "canoe"],
        answer: 1,
        explanation: "'sovu' means soap — from the Peace Corps course, Lessons in Fijian (1968), Ch. 9.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc19",
        prompt: "What does 'taga' mean?",
        choices: ["bag, pocket", "trousers", "cupboard", "garbage / rubbish"],
        answer: 0,
        explanation: "'taga' means bag, pocket — from the Peace Corps course, Lessons in Fijian (1968), Ch. 10.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc20",
        prompt: "What does 'i iloilo' mean?",
        choices: ["clothes", "glass, mirror", "car", "bell"],
        answer: 1,
        explanation: "'i iloilo' means glass, mirror — from the Peace Corps course, Lessons in Fijian (1968), Ch. 13.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc21",
        prompt: "What does 'mata iloilo' mean?",
        choices: ["umbrella", "spectacles", "bait", "garbage / rubbish"],
        answer: 1,
        explanation: "'mata iloilo' means spectacles — from the Peace Corps course, Lessons in Fijian (1968), Ch. 13.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc22",
        prompt: "What does 'i lavo' mean?",
        choices: ["clothes", "car", "bed", "money"],
        answer: 3,
        explanation: "'i lavo' means money — from the Peace Corps course, Lessons in Fijian (1968), Ch. 7.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc23",
        prompt: "What does 'taunamu' mean?",
        choices: ["mosquito net", "tapa cloth", "bell", "soap"],
        answer: 0,
        explanation: "'taunamu' means mosquito net — from the Peace Corps course, Lessons in Fijian (1968), Ch. 11.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc24",
        prompt: "What does 'masi' mean?",
        choices: ["tapa cloth", "box, basket, suitcase", "cupboard", "table"],
        answer: 0,
        explanation: "'masi' means tapa cloth — from the Peace Corps course, Lessons in Fijian (1968), Ch. 11.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc25",
        prompt: "What does 'wā ni siwa' mean?",
        choices: ["clothes", "fishing line", "purse / wallet", "knife"],
        answer: 1,
        explanation: "'wā ni siwa' means fishing line — from the Peace Corps course, Lessons in Fijian (1968), Ch. 4.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc26",
        prompt: "What does 'baca' mean?",
        choices: ["table", "bait", "basin", "box, basket, suitcase"],
        answer: 1,
        explanation: "'baca' means bait — from the Peace Corps course, Lessons in Fijian (1968), Ch. 7.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc27",
        prompt: "What does 'moto' mean?",
        choices: ["canoe", "umbrella", "soap", "spear"],
        answer: 3,
        explanation: "'moto' means spear — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc28",
        prompt: "What does 'tabua' mean?",
        choices: ["soap", "battery", "bell", "whale's tooth"],
        answer: 3,
        explanation: "'tabua' means whale's tooth — from the Peace Corps course, Lessons in Fijian (1968), Ch. 13.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc29",
        prompt: "What does 'i sū' mean?",
        choices: ["belongings, luggage", "dress", "coconut-leaf basket", "pen"],
        answer: 2,
        explanation: "'i sū' means coconut-leaf basket — from the Peace Corps course, Lessons in Fijian (1968), Ch. 5.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc30",
        prompt: "What does 'itataviraki' mean?",
        choices: ["kava bowl", "soap", "canoe", "broom"],
        answer: 3,
        explanation: "'itataviraki' means broom — from the Peace Corps course, Lessons in Fijian (1968), Ch. 9.",
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc31",
        prompt: "What does 'i yāyā' mean?",
        choices: ["bag, pocket", "fishing line", "kava bowl", "belongings, luggage"],
        answer: 3,
        explanation: "'i yāyā' means belongings, luggage — from the Peace Corps course, Lessons in Fijian (1968), Ch. 9.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc32",
        prompt: "What does 'kaloko' mean?",
        choices: ["glass, mirror", "clock", "bed", "trousers"],
        answer: 1,
        explanation: "'kaloko' means clock — from the Peace Corps course, Lessons in Fijian (1968), Ch. 4.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc33",
        prompt: "What does 'peni' mean?",
        choices: ["umbrella", "pen", "knife", "spear"],
        answer: 1,
        explanation: "'peni' means pen — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc34",
        prompt: "What does 'motokā' mean?",
        choices: ["soap", "purse / wallet", "belongings, luggage", "car"],
        answer: 3,
        explanation: "'motokā' means car — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit15-pc1-mc35",
        prompt: "What does 'waqa' mean?",
        choices: ["clock", "boat", "mosquito net", "garbage / rubbish"],
        answer: 1,
        explanation: "'waqa' means boat — from the Peace Corps course, Lessons in Fijian (1968), Ch. 3.",
        sources: ["[1]"],
      },
    ],
  },
  "unit16": {
    title: "Grammar: Possession",
    description: "Four ways to say 'my' — food, drink, things and family",
    xp: 140,
    sessionSize: 8, // number of exercises drawn from the pool per practice attempt
    skills: [1],
    note: "Fijian has four ways to say 'my', depending on what is owned: kequ for things you eat, mequ for things you drink, noqu for other things, and an ending (-qu) for family and body parts. With names use nei (or kei / mei for food and drink). Order: possessive + noun + adjective: na kemu vuaka vavi 'your baked pork' (Lessons in Fijian, Ch. 5, 6, 12).",
    exercises: [
      {
        type: "multiple_choice",
        id: "unit16-1",
        prompt: "How many different ways does Fijian have to say 'my'?",
        choices: ["Four", "One", "Two", "Six"],
        answer: 0,
        explanation: "'My' can be kequ (food), mequ (drink), noqu (other things) or the ending -qu (body parts and family). The book says to treat the classes like gender in French or German (Lessons in Fijian, Ch. 5).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit16-2",
        prompt: "Match the Fijian to its meaning — four kinds of 'my'",
        pairs: [
          { fijian: "na kequ dalo", english: "my taro" },
          { fijian: "na mequ wai", english: "my water" },
          { fijian: "na noqu vale", english: "my house" },
          { fijian: "tamaqu", english: "my father" },
          { fijian: "uluqu", english: "my head" },
        ],
        explanation: "Food → ke-, drink → me-, other things → no-, family and body → ending (Lessons in Fijian, Ch. 5, 6).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit16-3",
        prompt: "How do you say 'our house' (you and I)?",
        choices: ["na nodaru vale", "na nodra vale", "na nona vale", "na neirau vale"],
        answer: 0,
        explanation: "The possessive changes with the person and number: nodaru 'ours (you and I)', neirau 'ours (he/she and I, not you)', nodra 'theirs' (Lessons in Fijian, Ch. 5, 12).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit16-4",
        prompt: "How do you say 'their island' (many people)?",
        choices: ["na nodra yanuyanu", "na nodrau yanuyanu", "na nona yanuyanu", "na nomudou yanuyanu"],
        answer: 0,
        explanation: "Nodra = 'their' (many); nodrau = 'their' (two). Oya na nodra yanuyanu 'That's their island' (Lessons in Fijian, Ch. 5).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit16-5",
        prompt: "How do you say 'your knife' to someone you speak to politely?",
        choices: ["na nomunī i sele", "na noqu i sele", "na kemunī i sele", "na i selemunī"],
        answer: 0,
        explanation: "A knife takes no-; -munī is the polite or plural 'your': Na nomunī i sele e duidui 'Your knife is different' (Lessons in Fijian, Ch. 5).",
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit16-6",
        prompt: "What does 'Nei cei?' ask?",
        choices: ["Whose?", "Who?", "Which?", "Where?"],
        answer: 0,
        explanation: "Nei cei? = 'whose?' — the drill leader points at things and asks Nei cei?; you answer Na noqu, Na nona … (Lessons in Fijian, Ch. 5).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit16-7",
        prompt: "How do you say 'Simon's boat'?",
        choices: ["na waqa nei Saimone", "na waqai Saimone", "na Saimone waqa", "na waqa kei Saimone"],
        answer: 0,
        explanation: "Nei is used with names for ordinary things: na waqa nei Saimone. Kei is for food (na dalo kei Pita), and -i is for family and body parts (tinai Jone) (Lessons in Fijian, Ch. 12).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit16-8",
        prompt: "How do you say 'Peter's taro'?",
        choices: ["na dalo kei Pita", "na dalo nei Pita", "na dalo mei Pita", "na daloi Pita"],
        answer: 0,
        explanation: "For food the name-possessive is kei; for drinks it is mei: na wai ni moli mei Tomu 'Tom's lemon juice' (Lessons in Fijian, Ch. 12).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit16-9",
        prompt: "What does 'na kena balebale' mean?",
        choices: ["its meaning", "his food", "the meal", "her answer"],
        answer: 0,
        explanation: "The k- forms reach beyond food to the qualities of a thing: na kena balebale 'its meaning', na kena levu 'its size' (Lessons in Fijian, Ch. 12).",
        sources: ["[1]"],
      },
      {
        type: "sentence_builder",
        id: "unit16-10",
        prompt: "Build: 'This is my house'",
        words: ["oqō", "na", "noqu", "vale", "kequ", "nomu"],
        answer: "Oqō na noqu vale",
        explanation: "Oqō na noqu vale. A house is an ordinary possession, so it takes noqu, not kequ (Lessons in Fijian, Ch. 5).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit16-11",
        prompt: "Which is the correct order for 'your baked pork'?",
        choices: ["na kemu vuaka vavi", "na vuaka kemu vavi", "na kemu vavi vuaka", "na nomu vuaka vavi"],
        answer: 0,
        explanation: "Possessive, then noun, then describing word. Pork is food, so kemu (Lessons in Fijian, Ch. 5).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit16-12",
        prompt: "How do you say 'our boat' (he and I, NOT you)?",
        choices: ["na neirau waqa", "na nodaru waqa", "na nodrau waqa", "na nomudrau waqa"],
        answer: 0,
        explanation: "The exclusive 'our' forms start with nei-: neirau (two), neitou (a few), neimami (many). Na neitou waqa na waqa totolo duadua 'Our boat is the fastest' (Lessons in Fijian, Ch. 12).",
        sources: ["[1]"],
      },
      {
        type: "cloze",
        id: "unit16-13",
        prompt: "Oya na ___ yanuyanu.",
        translation: "That's their island.",
        answer: "nodra",
        explanation: "Nodra = 'their' (many people) for ordinary things (Lessons in Fijian, Ch. 5).",
        sources: ["[1]"],
      },
    ],
  },

  "unit17": {
    title: "Grammar: Time & Tense",
    description: "Past, future, ongoing action and time words",
    xp: 140,
    sessionSize: 8, // number of exercises drawn from the pool per practice attempt
    skills: [1],
    note: "Tense markers follow the subject marker: a = past (E a lako e nanoa 'He went yesterday'), na = future (E na lako nimataka 'He'll go tomorrow'). Sega ni makes a negative: E a sega ni lako. Tiko after a verb = ongoing or habitual action; tū is similar but less definite about place. Sa and e are often interchangeable (Lessons in Fijian, Ch. 3, 4, 15).",
    exercises: [
      {
        type: "multiple_choice",
        id: "unit17-1",
        prompt: "What does 'E a lako e nanoa' mean?",
        choices: ["He went yesterday", "He will go tomorrow", "He is going today", "He didn't go yesterday"],
        answer: 0,
        explanation: "A = past; e nanoa = yesterday (Lessons in Fijian, Ch. 4).",
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit17-2",
        prompt: "What does 'E na lako nimataka' mean?",
        choices: ["He'll go tomorrow", "He went this morning", "He goes every morning", "He won't go tomorrow"],
        answer: 0,
        explanation: "Na = future; nimataka = tomorrow (e na mataka = in the morning) (Lessons in Fijian, Ch. 4).",
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit17-3",
        prompt: "Fill the tense marker: 'He came back last week' = E ___ lesu mai e na mācawa sā oti.",
        choices: ["a", "na", "tiko", "sega"],
        answer: 0,
        explanation: "Last week is past, so a: E a lesu mai e na mācawa sā oti (Lessons in Fijian, Ch. 4).",
        choiceNotes: { "na": "Na marks the future; last week needs the past marker a." },
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit17-4",
        prompt: "Match the time words",
        pairs: [
          { fijian: "e nanoa", english: "yesterday" },
          { fijian: "nikua", english: "today" },
          { fijian: "nimataka", english: "tomorrow" },
          { fijian: "e na mataka", english: "in the morning" },
          { fijian: "e na yakavi", english: "in the evening" },
          { fijian: "e na bogi", english: "at night" },
        ],
        explanation: "Time phrases usually come after the verb phrase: E a lako e nanoa. Daidai also means 'today' (Lessons in Fijian, Ch. 4).",
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit17-5",
        prompt: "What does 'e na yabaki mai oqō' mean?",
        choices: ["next year", "last year", "this year", "every year"],
        answer: 0,
        explanation: "Mai oqō = 'coming' (next): e na mācawa mai oqō 'next week'. Sā oti = 'finished' (last): e na yabaki sā oti 'last year' (Lessons in Fijian, Ch. 4).",
        sources: ["[1]"],
      },
      {
        type: "sentence_builder",
        id: "unit17-6",
        prompt: "Build: 'He didn't go yesterday'",
        words: ["e", "a", "sega", "ni", "lako", "e", "nanoa", "na"],
        answer: "E a sega ni lako e nanoa",
        explanation: "The negative sega ni comes after the tense marker and before the verb: E a sega ni lako (Lessons in Fijian, Ch. 4).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit17-7",
        prompt: "In many sentences, what is true of sa and e (as in Sa levu / E levu)?",
        choices: ["They are often interchangeable; sa can be more emphatic", "Sa is always past, e is always future", "Sa is for people, e for things", "E is only used in questions"],
        answer: 0,
        explanation: "The book says sa and e are interchangeable in many sentences; at times sa is more emphatic, and attempts to explain the difference more exactly have usually failed (Lessons in Fijian, Ch. 3).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit17-8",
        prompt: "What does 'O dau siwa?' ask?",
        choices: ["Do you (usually) go fishing?", "Did you go fishing?", "Will you go fishing?", "Where do you fish?"],
        answer: 0,
        explanation: "Dau before a verb shows a habit. O dau siwa? is the more common way to ask than O vinakata na siwa? (Lessons in Fijian, Ch. 4, 9).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit17-9",
        prompt: "After a verb, which word is usually MORE definite about an ongoing action and where it happens?",
        choices: ["tiko", "tū", "ga", "mada"],
        answer: 0,
        explanation: "Both can follow a verb. The tiko/tū distinction is not clear-cut, but tiko is usually more explicit about location; Na cava o a cakava tū e nanoa? sounds doubtful, while …tiko e nanoa? asks definitely (Lessons in Fijian, Ch. 15).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit17-10",
        prompt: "What does 'E a lako e naica?' mean?",
        choices: ["When did he go?", "When will he go?", "Where did he go?", "Why did he go?"],
        answer: 0,
        explanation: "Naica 'when' + a (past). For the future: E na lesu tale mai e naica? 'When will he come back?' (Lessons in Fijian, Ch. 4).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit17-11",
        prompt: "Which sentence means 'I will not go fishing tomorrow'?",
        choices: ["Au na sega ni la'ki siwa nimataka", "Au sega na la'ki siwa nimataka", "Au na la'ki sega siwa nimataka", "Sega au na la'ki siwa nimataka"],
        answer: 0,
        explanation: "Order: subject marker (au) + tense (na) + sega ni + verb (Lessons in Fijian, Ch. 4).",
        sources: ["[14]", "[1]"],
      },
    ],
  },

  "unit18": {
    title: "Grammar: Verb Endings",
    description: "Transitive, passive and vaka- forms",
    xp: 150,
    sessionSize: 8, // number of exercises drawn from the pool per practice attempt
    skills: [1],
    note: "With an object, a verb takes a transitive ending (usually a consonant + a): gunu → gunuva. Before names and pronouns it ends in -i: Au raici Jone. Change the final -a to -i for the passive: E vaka-yagataka 'He uses it' → E vaka-yagataki 'It is used'. Vaka- often means 'cause to': bera 'late' → vaka-bera 'delay' (Lessons in Fijian, Ch. 6, 9, 18).",
    culture: [
      { text: "The book's reading on the coconut quotes the saying vinaka vaka-niu, sega e biu: 'good like the coconut, none of it thrown away'. Its meat is eaten or dried and sold, and other parts are used too.", sources: ["[1]", "[13]"], ref: "Ch. 9" }
    ],
    exercises: [
      {
        type: "multiple_choice",
        id: "unit18-1",
        prompt: "What is the form of gunu 'drink' when it has an object?",
        choices: ["gunuva", "gunua", "gunuta", "gunuka"],
        answer: 0,
        explanation: "The ending is usually a consonant + a, and the consonant is fixed for each verb — so learn gunuva together with gunu (Lessons in Fijian, Ch. 6).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit18-2",
        prompt: "Match the transitive verb to its meaning",
        pairs: [
          { fijian: "kaciva", english: "call (someone)" },
          { fijian: "kerea", english: "ask for (something)" },
          { fijian: "taroga", english: "ask (a question)" },
          { fijian: "vukea", english: "help (someone)" },
          { fijian: "muria", english: "follow (it)" },
          { fijian: "tagica", english: "cry for" },
        ],
        explanation: "kaci → kaciva, kere → kerea, taro → taroga, vuke → vukea, muri → muria, tagi → tagica (Lessons in Fijian, Ch. 4, 6).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit18-3",
        prompt: "What is 'kila' (know) when it has an object?",
        choices: ["kilā", "kilava", "kilata", "kilaka"],
        answer: 0,
        explanation: "Some verbs ending in -a just lengthen the final vowel: kila → kilā 'know it' (Lessons in Fijian, Ch. 6).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit18-4",
        prompt: "What is 'kana' (eat) when it has an object?",
        choices: ["kania", "kanava", "kanā", "kanata"],
        answer: 0,
        explanation: "Kana is irregular: Au kania na dalo 'I eat the taro' (Lessons in Fijian, Ch. 6).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit18-5",
        prompt: "'I helped him' = Au a ___ koya.",
        choices: ["vukei", "vukea", "vuke", "vukeva"],
        answer: 0,
        explanation: "Before a pronoun or name, -i replaces -a: Au a vukei koya; but Au a vukea na gone oqō (Lessons in Fijian, Ch. 6, 10).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit18-6",
        prompt: "A transitive verb with no object, like 'kania', means…",
        choices: ["eat it (the object is understood)", "eat (no object at all)", "was eaten", "make someone eat"],
        answer: 0,
        explanation: "When the transitive form appears without an object, the object is understood: kania 'eat it', kilā 'know it' (Lessons in Fijian, Ch. 6).",
        choiceNotes: { "eat (no object at all)": "That is plain kana; kania without an object still means 'eat it'." },
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit18-7",
        prompt: "What does 'E vaka-yagataki na lewena' mean?",
        choices: ["Its meat is used", "He uses its meat", "Use its meat!", "Its meat is useless"],
        answer: 0,
        explanation: "Passive: final -a → -i. E vaka-yagataka 'He uses it' → E vaka-yagataki 'It is used' (Lessons in Fijian, Ch. 9).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit18-8",
        prompt: "What is the passive of raica 'see it'?",
        choices: ["raici", "raicai", "rairai", "raicava"],
        answer: 0,
        explanation: "-a → -i: raica → raici 'be seen'. Verbs ending in long -ā, like kilā, use -ai: kilai 'be known' (Lessons in Fijian, Ch. 9).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit18-9",
        prompt: "What does 'E volitaki na lewena' mean?",
        choices: ["Its meat is sold", "He buys its meat", "Its meat is cooked", "The meat is fresh"],
        answer: 0,
        explanation: "-taki is causative: voli 'be bought' → voli-taki 'caused to be bought' = sold (Lessons in Fijian, Ch. 9).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit18-10",
        prompt: "Rai means 'see'. What does vaka-rai-taka mean?",
        choices: ["show / reveal (cause to be seen)", "look again", "be seen", "blind"],
        answer: 0,
        explanation: "Vaka- + base often means 'cause to': rai → vaka-rai-taka 'show', bera 'late' → vaka-bera 'delay', mate 'die' → vaka-matea 'kill' (Lessons in Fijian, Ch. 18).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit18-11",
        prompt: "What does 'Va-gunuva mada na noqu ose' mean?",
        choices: ["Please give my horse a drink", "Please drink with my horse", "My horse is drinking", "Please wash my horse"],
        answer: 0,
        explanation: "Before k and g the prefix is often va-: va-gunuva 'give a drink to', va-kania 'feed' (Lessons in Fijian, Ch. 18).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit18-12",
        prompt: "In 'E tau vaka-levu na uca', what does vaka-levu do?",
        choices: ["It describes HOW: 'heavily, a lot'", "It means 'very big rain'", "It makes the verb past", "It is the topic"],
        answer: 0,
        explanation: "Vaka- + base can modify the verb: vaka-levu 'greatly', vaka-totolo 'quickly', vaka-mālua 'slowly' (Lessons in Fijian, Ch. 1, 18).",
        sources: ["[1]"],
      },
      {
        type: "sentence_builder",
        id: "unit18-13",
        prompt: "Build: 'The coconut is used a lot'",
        words: ["e", "vaka-yagataki", "vaka-levu", "na", "niu", "vaka-yagataka"],
        answer: "E vaka-yagataki vaka-levu na niu",
        explanation: "Passive (-i) + vaka-levu 'a lot' + the topic. From the book's talanoa on the uses of the coconut (Lessons in Fijian, Ch. 9).",
        sources: ["[1]"],
      },
    ],
  },

  "unit19": {
    title: "Grammar: Joining Ideas",
    description: "if, that, when, so that, and, or, lest",
    xp: 150,
    sessionSize: 8, // number of exercises drawn from the pool per practice attempt
    skills: [1],
    note: "ke = if; ni = that / when / because; me = so that / should (me'u, mo for I / you); kua or kakua ni = don't; E rawa ni … = it's possible / can; ka = 'and' between sentences or verb phrases, kei = 'and' between nouns; se = or / whether; de = lest / or else (Lessons in Fijian, Ch. 7, 8, 9, 17).",
    exercises: [
      {
        type: "multiple_choice",
        id: "unit19-1",
        prompt: "What does 'Au na lako ke vinaka na draki' mean?",
        choices: ["I'll go if the weather is good", "I'll go when the weather is good", "I went because the weather was good", "I won't go in good weather"],
        answer: 0,
        explanation: "Ke = if (Lessons in Fijian, Ch. 7).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit19-2",
        prompt: "What does 'E rawa ni'u lako tale ga?' mean?",
        choices: ["May I go too?", "I can never go again", "Should I go back?", "Did I go too?"],
        answer: 0,
        explanation: "E rawa ni … = 'It is possible that … / Can … / May …'. 'u is au after ni (Lessons in Fijian, Ch. 7).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit19-3",
        prompt: "What does 'Au kilā ni sa oti na cakacaka' mean?",
        choices: ["I know that the work is finished", "I know when the work finishes", "I'll finish the work", "I don't know about the work"],
        answer: 0,
        explanation: "Ni introduces 'that'-clauses after kilā, nanuma, tukuna, nuitaka, vaka-bauta (Lessons in Fijian, Ch. 7).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit19-4",
        prompt: "What does 'Au na lako ni oti na bose' mean?",
        choices: ["I'll go when the meeting is over", "I'll go to the meeting", "I'll go before the meeting", "I'll go if there's a meeting"],
        answer: 0,
        explanation: "Ni also means 'when': ni oti na bose 'when the meeting is finished' (Lessons in Fijian, Ch. 8).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit19-5",
        prompt: "What does 'E dodonu me vaka-totolo mai' mean?",
        choices: ["He'd better hurry", "He hurried here", "He doesn't hurry", "He came slowly"],
        answer: 0,
        explanation: "Me introduces purpose or 'should' clauses: E dodonu me … 'It's right that he … / he should …' (Lessons in Fijian, Ch. 8).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit19-6",
        prompt: "What does 'Au vinakata me daru vaka-totolo' mean?",
        choices: ["I want us (you and me) to hurry", "I want to hurry alone", "We hurried", "Don't hurry"],
        answer: 0,
        explanation: "Au vinakata me … = 'I want (someone) to …'. With 'I' and 'you' it contracts: me'u, mo (Lessons in Fijian, Ch. 8).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit19-7",
        prompt: "What does 'Kua ni draiva vaka-totolo' mean?",
        choices: ["Don't drive fast", "Drive fast", "He doesn't drive fast", "Can you drive fast?"],
        answer: 0,
        explanation: "Kakua or kua ni … = don't …: Au vinakata mo kua ni lako 'I want you not to go' (Lessons in Fijian, Ch. 8, 17).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit19-8",
        prompt: "How do you say 'the woman and the child'?",
        choices: ["na yalewa kei na gone", "na yalewa ka na gone", "na yalewa se na gone", "na yalewa ni na gone"],
        answer: 0,
        explanation: "Kei joins noun phrases; ka joins sentences or verb phrases (Lessons in Fijian, Ch. 9).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit19-9",
        prompt: "What does 'Mo lako ka lesu mai vaka-totolo' mean?",
        choices: ["Go and come back quickly", "Go or come back quickly", "Don't come back", "He went and came back"],
        answer: 0,
        explanation: "Ka joins the two verb phrases, and the verb marker (mo) is not repeated after ka (Lessons in Fijian, Ch. 9).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit19-10",
        prompt: "What does 'Au sega ni kilā se'u na lako se sega' mean?",
        choices: ["I don't know whether I'll go or not", "I know I won't go", "I will go, not him", "Don't go"],
        answer: 0,
        explanation: "Se between bases = 'or'; introducing a clause = 'whether'. Se'u = se + au (Lessons in Fijian, Ch. 17).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit19-11",
        prompt: "What does 'Mo vaka-totolo de o bera ki na sitoa' mean?",
        choices: ["Hurry or you'll be late for the store", "Hurry to the store", "The store is late", "You're late for the store"],
        answer: 0,
        explanation: "De = 'lest, so as not to, or else' (Lessons in Fijian, Ch. 17).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit19-12",
        prompt: "What does 'ni sa bera na bogi' mean?",
        choices: ["before dark", "after dark", "every night", "last night"],
        answer: 0,
        explanation: "Ni bera = 'before': Au na via lako ni sa bera na bogi 'I'd like to go before dark' (Lessons in Fijian, Ch. 8).",
        sources: ["[1]"],
      },
      {
        type: "sentence_builder",
        id: "unit19-13",
        prompt: "Build: 'I'll go if the weather is good'",
        words: ["au", "na", "lako", "ke", "vinaka", "na", "draki", "ni"],
        answer: "Au na lako ke vinaka na draki",
        explanation: "Main clause first, then ke + the condition (Lessons in Fijian, Ch. 7).",
        sources: ["[1]"],
      },
    ],
  },

  "unit20": {
    title: "Grammar: Places & Directions",
    description: "to, from, here, there, up, down, left, right",
    xp: 140,
    sessionSize: 8, // number of exercises drawn from the pool per practice attempt
    skills: [1],
    note: "ki = to (ki na mākete, but ki Suva — place names need no na). mai = from / toward the speaker; yani = away from the speaker; tani = away. Use e for where you are (E tiko e Suva) and mai for somewhere else. e ke 'here', e keri 'there (by you)', e keyā 'over there'. oqō 'this (by me)', oqori 'that (by you)', oya 'that (over there)' (Lessons in Fijian, Ch. 3, 13, 15).",
    exercises: [
      {
        type: "multiple_choice",
        id: "unit20-1",
        prompt: "What does 'E lako ki na mākete o koya' mean?",
        choices: ["He's going to the market", "He's coming from the market", "He's at the market", "He likes the market"],
        answer: 0,
        explanation: "Ki = to / towards (Lessons in Fijian, Ch. 1, 3).",
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit20-2",
        prompt: "Why is it 'ki Suva' but 'ki na mākete'?",
        choices: ["Place names take no extra marker after a direction word", "Suva is plural", "Mākete is a name", "Na means \"to\""],
        answer: 0,
        explanation: "Place names need no na (or o) after ki, mai or e: ki na mākete, ki Suva (Lessons in Fijian, Ch. 3).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit20-3",
        prompt: "You are in Suva, talking about someone in Nadi. 'He lives in Nadi' =",
        choices: ["E tiko mai Nadi o koya", "E tiko e Nadi o koya", "E tiko ki Nadi o koya", "E tiko na Nadi o koya"],
        answer: 0,
        explanation: "Mai is used for places away from the speaker; e for the place where the speaker is (or the whole country he is in): E tiko e Suva (Lessons in Fijian, Ch. 3).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit20-4",
        prompt: "Match the place words",
        pairs: [
          { fijian: "e ke", english: "here (by me)" },
          { fijian: "e keri", english: "there (by you)" },
          { fijian: "e keyā", english: "over there (away from us)" },
          { fijian: "e loma", english: "inside" },
          { fijian: "e tuba", english: "outside" },
          { fijian: "e cake", english: "up, above" },
        ],
        explanation: "These follow the speaker / listener / elsewhere pattern of oqō, oqori and oya (Lessons in Fijian, Ch. 13).",
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit20-5",
        prompt: "What does 'Oqori na nomu moto' mean?",
        choices: ["That's your spear (the one by you)", "This is my spear", "That's his spear over there", "Where is your spear?"],
        answer: 0,
        explanation: "Oqō 'this, by me'; oqori 'that, by you'; oya 'that, away from us both'. Oqō can also mean near in time (Lessons in Fijian, Ch. 2, 13).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit20-6",
        prompt: "What does 'e dela ni teveli' mean?",
        choices: ["on top of the table", "under the table", "beside the table", "inside the table"],
        answer: 0,
        explanation: "Dela = top or surface; ruku = the space under: e ruku ni teveli 'under the table' (Lessons in Fijian, Ch. 13).",
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit20-7",
        prompt: "What does 'Lako yani vua' mean?",
        choices: ["Go over to him", "Come here to me", "Go away from him", "He went to him"],
        answer: 0,
        explanation: "Yani = away from the speaker; mai = toward the speaker: Lako mai vei au 'Come to me' (Lessons in Fijian, Ch. 13).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit20-8",
        prompt: "What does 'Lako tani' mean?",
        choices: ["Go away", "Come back", "Go up", "Stay here"],
        answer: 0,
        explanation: "Tani, like yani, points away from the speaker but is less specific about the place (Lessons in Fijian, Ch. 13).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit20-9",
        prompt: "What does 'Draiva e na yasana imatau' mean?",
        choices: ["Drive on the right-hand side", "Drive on the left-hand side", "Drive to the province", "Drive straight ahead"],
        answer: 0,
        explanation: "imatau = right, i mawi = left (Lessons in Fijian, Ch. 15).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit20-10",
        prompt: "Match the compass directions",
        pairs: [
          { fijian: "vualiku", english: "north" },
          { fijian: "ceva", english: "south" },
          { fijian: "tokalau", english: "east" },
          { fijian: "ra", english: "west" },
        ],
        explanation: "Na cagi i ra 'the west wind'; Vanua Levu e koto e na ceva kei Rotuma 'Vanua Levu lies south of Rotuma' (Lessons in Fijian, Ch. 13, 15).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit20-11",
        prompt: "What does 'E datou na lako e wai se e vanua?' mean?",
        choices: ["Are we going by sea or by land?", "Are we going to the water or the village?", "Is the land wet?", "Will we swim or walk?"],
        answer: 0,
        explanation: "e wai 'by sea', e vanua 'by land'; lako ki vanua 'go ashore / inland' (Lessons in Fijian, Ch. 15).",
        sources: ["[1]"],
      },
      {
        type: "sentence_builder",
        id: "unit20-12",
        prompt: "Build: 'Come inside'",
        words: ["lako", "mai", "loma", "tuba", "yani"],
        answer: "Lako mai loma",
        explanation: "Mai 'toward the speaker' + loma 'inside'. Its opposite: Lako mai tuba 'Come outside' (Lessons in Fijian, Ch. 13).",
        sources: ["[1]"],
      },
    ],
  },

  "unit21": {
    title: "Grammar: Comparing & Emphasis",
    description: "bigger, biggest, very, just, also, each",
    xp: 150,
    sessionSize: 8, // number of exercises drawn from the pool per practice attempt
    skills: [1],
    note: "Compare with cake … mai: Na noqu vale e levu cake mai na nomu 'My house is bigger than yours' (sobu for 'less'). duadua = most / -est. 'Not as … as' = sega ni … me vaka. rui 'too, very' comes BEFORE the word; ga after a word = 'just'. To emphasise a phrase, move it to the front (Lessons in Fijian, Ch. 11, 12, 16).",
    exercises: [
      {
        type: "multiple_choice",
        id: "unit21-1",
        prompt: "What does 'Na noqu vale e levu cake mai na nomu vale' mean?",
        choices: ["My house is bigger than your house", "My house is as big as yours", "Your house is bigger than mine", "My house is up the hill"],
        answer: 0,
        explanation: "Adjective + cake + mai 'than' (Lessons in Fijian, Ch. 12).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit21-2",
        prompt: "How do you say 'the fastest boat'?",
        choices: ["na waqa totolo duadua", "na waqa totolo cake", "na waqa rui totolo", "na duadua waqa totolo"],
        answer: 0,
        explanation: "Duadua 'only, alone' shows the most: na ika levu duadua 'the biggest fish' (Lessons in Fijian, Ch. 5, 12).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit21-3",
        prompt: "What does 'E lailai sobu na tinamu mai vei tinaqu' mean?",
        choices: ["Your mother is smaller than my mother", "Your mother is bigger than mine", "Your mother went down to mine", "My mother is smaller"],
        answer: 0,
        explanation: "Sobu 'down' marks 'less': E gone sobu … 'younger than' (Lessons in Fijian, Ch. 12).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit21-4",
        prompt: "What does 'Na nomu vale e sega ni levu me vaka na noqu' mean?",
        choices: ["Your house isn't as big as mine", "Your house is bigger than mine", "My house is not big", "Your house is like mine"],
        answer: 0,
        explanation: "sega ni + adjective + me vaka = 'not as … as' (Lessons in Fijian, Ch. 12).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit21-5",
        prompt: "What does 'E levu na nodrau koro ka lailai na nomudrau koro' suggest?",
        choices: ["Their village is bigger than yours", "Both villages are small", "Your village is bigger", "They live in your village"],
        answer: 0,
        explanation: "Putting two items side by side is another way to compare: 'A is good and B is bad' = 'A is better than B' (Lessons in Fijian, Ch. 12).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit21-6",
        prompt: "Where does rui ('too, very') go?",
        choices: ["Before the word it modifies: rui levu", "After the word: levu rui", "At the end of the sentence", "Only before nouns"],
        answer: 0,
        explanation: "Unlike most modifiers, rui precedes the base: E sa rui batabata dina na draki (Lessons in Fijian, Ch. 16).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit21-7",
        prompt: "What does 'Au sega ga ni rawata' mean?",
        choices: ["I just can't do it", "I can do it too", "I can only do it", "I did it again"],
        answer: 0,
        explanation: "Ga directly after a word usually means 'just' (Lessons in Fijian, Ch. 11).",
        sources: ["[1]"],
      },
      {
        type: "matching",
        id: "unit21-8",
        prompt: "Match the ga phrases",
        pairs: [
          { fijian: "tale ga", english: "also" },
          { fijian: "wale ga", english: "only" },
          { fijian: "sara ga", english: "very, exactly" },
          { fijian: "kece ga", english: "all, every one" },
          { fijian: "dina ga ni", english: "in spite of" },
        ],
        explanation: "E dina ga ni draki ca, keirau a lako ga 'In spite of the bad weather, we still went' (Lessons in Fijian, Ch. 11).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit21-9",
        prompt: "How do you emphasise 'tomorrow' in 'E na lako ki Suva o koya nimataka'?",
        choices: ["Move it to the front: Nimataka, e na lako kina ki Suva o koya", "Say nimataka louder", "Repeat nimataka twice", "Add rui before nimataka"],
        answer: 0,
        explanation: "Fijian emphasises by moving a phrase to the beginning (English uses stress). Kina fills the gap left by the time phrase (Lessons in Fijian, Ch. 11).",
        sources: ["[14]", "[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit21-10",
        prompt: "What does 'E yavica na ivodovodo?' mean?",
        choices: ["How much is the fare (each)?", "How many buses are there?", "When does the bus leave?", "How far is it?"],
        answer: 0,
        explanation: "Ya- before a number means 'each': e yalima na silini 'five shillings each'. Tauya- = 'one for each' (Lessons in Fijian, Ch. 16).",
        sources: ["[1]"],
      },
      {
        type: "multiple_choice",
        id: "unit21-11",
        prompt: "What does 'Keirau a lesu mai Niu Siladi kei Samu' mean?",
        choices: ["Sam and I returned from New Zealand", "We two and Sam returned", "Sam returned to New Zealand", "I returned without Sam"],
        answer: 0,
        explanation: "Keirau 'we two (excl.)' + kei Samu names the other person: 'he (Sam) and I' (Lessons in Fijian, Ch. 16).",
        sources: ["[1]"],
      },
      {
        type: "sentence_builder",
        id: "unit21-12",
        prompt: "Build: 'My house is bigger than yours'",
        words: ["na", "noqu", "vale", "e", "levu", "cake", "mai", "na", "nomu", "duadua"],
        answer: "Na noqu vale e levu cake mai na nomu",
        explanation: "Topic first here for emphasis, then e levu cake mai 'is bigger than', then na nomu 'yours' (Lessons in Fijian, Ch. 12).",
        sources: ["[1]"],
      },
    ],
  },

  // ── Units from the 2026 Peace Corps iTaukei Language Training Manual [14] ──
  "unit22": {
    "title": "Grammar Review",
    "description": "Parts of speech, tense markers, prepositions, conjunctions and demonstratives",
    "xp": 150,
    "note": "In Fijian the adjective always follows the noun, nouns have no separate plural form (dalo can mean one or several), and pronouns are not gender-specific. Verb tense is shown by markers such as a (past), na (future), sa (new development) and se (still). The prepositions are i, mai, vei and kei, and the demonstratives distinguish near the speaker, near the hearer and distant. (iTaukei Language Training Manual, p. 4-10)",
    "culture": [
      {
        "text": "Listen to how iTaukei is spoken and do not immediately try to translate; if you do not understand, guess from context and the words you do know.",
        "sources": [
          "[14]"
        ],
        "ref": "p. 6"
      },
      {
        "text": "Seek help from Fijian friends and talk with children; cross-check word usage with several sources, and read Fijian books and listen to the radio.",
        "sources": [
          "[14]"
        ],
        "ref": "p. 6"
      },
      {
        "text": "If people laugh at your mistakes, do not get angry; keep smiling and laugh with them. Fijian people love to laugh at a person's discomfort, and they are laughing with you, not at you.",
        "sources": [
          "[14]"
        ],
        "ref": "p. 6"
      },
      {
        "text": "Do not worry about mistakes: they are a natural part of learning and show exactly what you still need to work on. Do not let guilt or competition with others divert you from learning Fijian.",
        "sources": [
          "[14]"
        ],
        "ref": "p. 6"
      }
    ],
    "exercises": [
      {
        "type": "matching",
        "id": "unit22-m-1",
        "prompt": "Match the tense marker to its meaning.",
        "pairs": [
          {
            "fijian": "a",
            "english": "past tense"
          },
          {
            "fijian": "na",
            "english": "future tense"
          },
          {
            "fijian": "sa",
            "english": "event is a new development"
          },
          {
            "fijian": "se",
            "english": "event is continuing or 'still'"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "The manual lists a as past, na as future, sa as a new development and se as continuing."
      },
      {
        "type": "matching",
        "id": "unit22-m-2",
        "prompt": "Match the tense words to their meanings.",
        "pairs": [
          {
            "fijian": "qai",
            "english": "'then, next'"
          },
          {
            "fijian": "sa...qai",
            "english": "'at least, finally'"
          },
          {
            "fijian": "se...qai",
            "english": "'just now, recently, just previously'"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "These are the combined tense markers listed in the Grammar Review."
      },
      {
        "type": "matching",
        "id": "unit22-m-3",
        "prompt": "Match the preposition to its use.",
        "pairs": [
          {
            "fijian": "i",
            "english": "used with things and places"
          },
          {
            "fijian": "mai",
            "english": "used with distant things and places"
          },
          {
            "fijian": "vei",
            "english": "used with people (including pronouns)"
          },
          {
            "fijian": "kei",
            "english": "'together with'"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "The four Fijian prepositions are i, mai, vei and kei."
      },
      {
        "type": "matching",
        "id": "unit22-m-4",
        "prompt": "Match the conjunction to its meaning.",
        "pairs": [
          {
            "fijian": "ni",
            "english": "that, when, because"
          },
          {
            "fijian": "me",
            "english": "so that"
          },
          {
            "fijian": "mo",
            "english": "so that you"
          },
          {
            "fijian": "se",
            "english": "or, whether"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Conjunctions join shorter sentences into longer ones."
      },
      {
        "type": "matching",
        "id": "unit22-m-5",
        "prompt": "Match the conjunction to its meaning.",
        "pairs": [
          {
            "fijian": "ke (vaka)",
            "english": "if"
          },
          {
            "fijian": "de",
            "english": "in case, might, or else"
          },
          {
            "fijian": "ka",
            "english": "and (for verbs)"
          },
          {
            "fijian": "kei",
            "english": "and (for nouns)"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "ka joins verbs, while kei joins nouns."
      },
      {
        "type": "matching",
        "id": "unit22-m-6",
        "prompt": "Match the demonstrative to its meaning.",
        "pairs": [
          {
            "fijian": "(o)qo",
            "english": "this"
          },
          {
            "fijian": "(o)qori",
            "english": "that (close to the speaker)"
          },
          {
            "fijian": "(o)ya",
            "english": "that (distant)"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Demonstratives depend on where the object is."
      },
      {
        "type": "matching",
        "id": "unit22-m-7",
        "prompt": "Match the place word to its meaning.",
        "pairs": [
          {
            "fijian": "(e)ke",
            "english": "here"
          },
          {
            "fijian": "(e)keri",
            "english": "there (close to the speaker)"
          },
          {
            "fijian": "(e)kea",
            "english": "there (distant)"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "These are the place demonstratives."
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-8",
        "prompt": "Which tense marker shows the future?",
        "choices": [
          "a",
          "na",
          "se",
          "sa"
        ],
        "answer": 1,
        "explanation": "na is the future tense marker.",
        "choiceNotes": { "a": "a marks the past tense.", "se": "se means the event is continuing or 'still'.", "sa": "sa means the event is a new development." },
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-9",
        "prompt": "Which tense marker shows the past?",
        "choices": [
          "a",
          "na",
          "se",
          "qai"
        ],
        "answer": 0,
        "explanation": "a is the past tense marker.",
        "choiceNotes": { "na": "na marks the future tense.", "se": "se means the event is continuing or 'still'.", "qai": "qai means 'then, next'." },
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-10",
        "prompt": "Which marker means the event is a new development?",
        "choices": [
          "se",
          "na",
          "a",
          "sa"
        ],
        "answer": 3,
        "explanation": "sa marks a new development.",
        "choiceNotes": { "se": "se means the event is continuing or 'still'.", "na": "na marks the future tense.", "a": "a marks the past tense." },
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-11",
        "prompt": "Which marker means the event is continuing or 'still'?",
        "choices": [
          "sa",
          "na",
          "se",
          "qai"
        ],
        "answer": 2,
        "explanation": "se means continuing or 'still'.",
        "choiceNotes": { "sa": "sa means the event is a new development.", "na": "na marks the future tense.", "qai": "qai means 'then, next'." },
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-12",
        "prompt": "What does 'qai' mean?",
        "choices": [
          "past tense",
          "then, next",
          "if",
          "together with"
        ],
        "answer": 1,
        "explanation": "qai means 'then, next'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-13",
        "prompt": "What does 'sa...qai' mean?",
        "choices": [
          "at least, finally",
          "just now, recently",
          "so that you",
          "in case"
        ],
        "answer": 0,
        "explanation": "sa...qai means 'at least, finally'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-14",
        "prompt": "What does 'se...qai' mean?",
        "choices": [
          "at least, finally",
          "or, whether",
          "distant",
          "just now, recently, just previously"
        ],
        "answer": 3,
        "explanation": "se...qai means 'just now, recently, just previously'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-15",
        "prompt": "Which preposition is used with people (including pronouns)?",
        "choices": [
          "i",
          "mai",
          "vei",
          "kei"
        ],
        "answer": 2,
        "explanation": "vei is used with people.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-16",
        "prompt": "Which preposition is used with things and places?",
        "choices": [
          "vei",
          "i",
          "kei",
          "mai"
        ],
        "answer": 1,
        "explanation": "i is used with things and places.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-17",
        "prompt": "Which preposition is used with distant things and places?",
        "choices": [
          "mai",
          "i",
          "vei",
          "kei"
        ],
        "answer": 0,
        "explanation": "mai is for distant things and places.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-18",
        "prompt": "Which preposition means 'together with'?",
        "choices": [
          "vei",
          "i",
          "mai",
          "kei"
        ],
        "answer": 3,
        "explanation": "kei means 'together with'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-19",
        "prompt": "Which conjunction means 'if'?",
        "choices": [
          "ni",
          "me",
          "ke (vaka)",
          "de"
        ],
        "answer": 2,
        "explanation": "ke (vaka) means 'if'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-20",
        "prompt": "Which conjunction means 'and' when joining verbs?",
        "choices": [
          "kei",
          "ka",
          "se",
          "mo"
        ],
        "answer": 1,
        "explanation": "ka is 'and (for verbs)'; kei is 'and (for nouns)'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-21",
        "prompt": "Which conjunction means 'and' when joining nouns?",
        "choices": [
          "kei",
          "ka",
          "me",
          "ni"
        ],
        "answer": 0,
        "explanation": "kei is 'and (for nouns)'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-22",
        "prompt": "Which conjunction means 'so that you'?",
        "choices": [
          "me",
          "ni",
          "de",
          "mo"
        ],
        "answer": 3,
        "explanation": "mo means 'so that you', while me means 'so that'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-23",
        "prompt": "What does the conjunction 'ni' mean?",
        "choices": [
          "or, whether",
          "if",
          "that, when, because",
          "and (for verbs)"
        ],
        "answer": 2,
        "explanation": "ni means 'that, when, because'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-24",
        "prompt": "What does the conjunction 'se' mean?",
        "choices": [
          "so that",
          "or, whether",
          "in case",
          "and (for nouns)"
        ],
        "answer": 1,
        "explanation": "se as a conjunction means 'or, whether'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-25",
        "prompt": "Which demonstrative means 'that (distant)'?",
        "choices": [
          "(o)ya",
          "(o)qo",
          "(o)qori",
          "(e)ke"
        ],
        "answer": 0,
        "explanation": "(o)ya is 'that (distant)'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-26",
        "prompt": "Which word means 'here'?",
        "choices": [
          "(e)keri",
          "(e)kea",
          "(o)qo",
          "(e)ke"
        ],
        "answer": 3,
        "explanation": "(e)ke means 'here'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-27",
        "prompt": "Which word means 'there (distant)'?",
        "choices": [
          "(e)ke",
          "(e)keri",
          "(e)kea",
          "(o)ya"
        ],
        "answer": 2,
        "explanation": "(e)kea means 'there (distant)'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-28",
        "prompt": "Where does the adjective go in a Fijian phrase?",
        "choices": [
          "Before the noun",
          "After the noun",
          "At the end of the sentence",
          "Before the verb"
        ],
        "answer": 1,
        "explanation": "In Fijian the adjective always follows the noun.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-29",
        "prompt": "What does 'dalo' mean, since Fijian has no separate plural forms of nouns?",
        "choices": [
          "One dalo or several dalo",
          "Only one dalo",
          "Only many dalo",
          "Two dalo"
        ],
        "answer": 0,
        "explanation": "There are no separate plural forms, so dalo can mean one or several.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-30",
        "prompt": "Are Fijian pronouns gender-specific?",
        "choices": [
          "Yes, always",
          "Only in the plural",
          "Only for the third person",
          "No, they are not gender-specific"
        ],
        "answer": 3,
        "explanation": "Fijian differs from English in that pronouns are not gender-specific.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-31",
        "prompt": "Which verb type is never used with a direct object?",
        "choices": [
          "Active transitive verbs",
          "Passive transitive verbs",
          "Simple (intransitive) verbs",
          "Stative verbs"
        ],
        "answer": 2,
        "explanation": "Simple (intransitive) verbs never take a direct object and do not change form.",
        "choiceNotes": { "Active transitive verbs": "Active transitive verbs add a suffix when they have a direct object.", "Passive transitive verbs": "Passive transitive verbs add a suffix when they have a direct object.", "Stative verbs": "Stative verbs describe the object's state, much like English adjectives." },
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-32",
        "prompt": "Which verbs describe the object in some way, its 'state' of being?",
        "choices": [
          "Simple verbs",
          "Stative verbs",
          "Active transitive verbs",
          "Passive transitive verbs"
        ],
        "answer": 1,
        "explanation": "Stative verbs would often be considered adjectives in English.",
        "choiceNotes": { "Simple verbs": "Simple verbs are never used with a direct object and do not change form.", "Active transitive verbs": "Active transitive verbs add a suffix when they have a direct object." },
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-33",
        "prompt": "What is added to an active transitive verb when it has a direct object?",
        "choices": [
          "A suffix",
          "A prefix",
          "Nothing",
          "The article na"
        ],
        "answer": 0,
        "explanation": "Active transitive verbs add a suffix when there is a direct object.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit22-m-34",
        "prompt": "What does 'inclusive' mean for a Fijian pronoun?",
        "choices": [
          "The listener is not included",
          "It refers to one person",
          "It refers to a place",
          "The listener is included"
        ],
        "answer": 3,
        "explanation": "Fijian pronouns depend on whether or not the listener is included (inclusive or exclusive).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit22-m-35",
        "prompt": "Type the Fijian marker for the future tense.",
        "answer": "na",
        "explanation": "na is the future tense marker.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit22-m-36",
        "prompt": "Type the Fijian marker for the past tense.",
        "answer": "a",
        "explanation": "a is the past tense marker.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit22-m-37",
        "prompt": "Type the Fijian preposition 'together with'.",
        "answer": "kei",
        "explanation": "kei means 'together with'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit22-m-38",
        "prompt": "Type the Fijian preposition used with people.",
        "answer": "vei",
        "explanation": "vei is used with people (including pronouns).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit22-m-39",
        "prompt": "Type the Fijian conjunction 'and (for verbs)'.",
        "answer": "ka",
        "explanation": "ka joins verbs.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit22-m-40",
        "prompt": "Keitou na lako i ___.",
        "translation": "We (group) will go home.",
        "answer": "vale",
        "explanation": "vale means house/home; i is used with things and places.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit22-m-41",
        "prompt": "Keirau ___ lako i vale. (future tense)",
        "translation": "We (two) will go home.",
        "answer": "na",
        "explanation": "na is the future tense marker.",
        "sources": [
          "[14]"
        ]
      }
    ],
    "sessionSize": 10,
    "skills": [
      22
    ],
    "manualPages": "4-6"
  },
  "unit23": {
    "title": "Tricky Pronouns and Possession",
    "description": "Short pronouns, long pronouns and possessive forms",
    "xp": 150,
    "note": "Fijian pronouns distinguish singular, dual (two), paucal (a small number) and plural (many), and the first person has an inclusive form that includes the listener. Short pronouns are subjects of verbs (au kila, 'I know'); long pronouns are used on their own after o or as objects, when the verb's final vowel changes from a to i (raica becomes raici). Possession has at least four types: suffixed (tama-, ulu-), general (noqu, nomu), eaten things (ke-) and drunk things (me-), and with names the words i, nei, kei and mei are used. (iTaukei Language Training Manual, p. 4-10)",
    "culture": [
      {
        "text": "The manual says pronouns are unavoidable: you cannot really say a sentence in Fijian without a pronoun, other than the one-word expressions and exclamations.",
        "sources": [
          "[14]"
        ],
        "ref": "p. 7"
      },
      {
        "text": "Even the strongest motivation will wane at times. Acknowledge it, change something in your routine, and remember you already learned one language and know much more Fijian than a short while ago.",
        "sources": [
          "[14]"
        ],
        "ref": "p. 7"
      },
      {
        "text": "Picture yourself giving speeches, teaching, shopping and mingling around a grog session while speaking the language; talking at ease with your counterpart and community is a step toward making it real.",
        "sources": [
          "[14]"
        ],
        "ref": "p. 7"
      },
      {
        "text": "The hyphens in possessive examples only show where the noun ends and the suffix begins; normally the hyphen is not written.",
        "sources": [
          "[14]"
        ],
        "ref": "p. 10"
      }
    ],
    "exercises": [
      {
        "type": "matching",
        "id": "unit23-m-1",
        "prompt": "Match the short pronoun (1st person).",
        "pairs": [
          {
            "fijian": "au, u",
            "english": "I"
          },
          {
            "fijian": "keirau",
            "english": "we (two)"
          },
          {
            "fijian": "keitou",
            "english": "we (group)"
          },
          {
            "fijian": "keimami",
            "english": "we (many)"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "The 1st person short pronouns by number."
      },
      {
        "type": "matching",
        "id": "unit23-m-2",
        "prompt": "Match the short pronoun (1st inclusive).",
        "pairs": [
          {
            "fijian": "daru, edaru",
            "english": "you and I (two)"
          },
          {
            "fijian": "tou, (e)datou",
            "english": "you, I and another or some others"
          },
          {
            "fijian": "da, eda",
            "english": "you, I and many others"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Inclusive forms include the listener."
      },
      {
        "type": "matching",
        "id": "unit23-m-3",
        "prompt": "Match the short pronoun (2nd person).",
        "pairs": [
          {
            "fijian": "o",
            "english": "you (one person)"
          },
          {
            "fijian": "drau, odrau",
            "english": "you (two)"
          },
          {
            "fijian": "dou, odou",
            "english": "you (group)"
          },
          {
            "fijian": "ni, oni",
            "english": "you (many, or respectful to one)"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "The 2nd person short pronouns."
      },
      {
        "type": "matching",
        "id": "unit23-m-4",
        "prompt": "Match the short pronoun (3rd person).",
        "pairs": [
          {
            "fijian": "e",
            "english": "he, she, it"
          },
          {
            "fijian": "rau, erau",
            "english": "they (two)"
          },
          {
            "fijian": "ratou, eratou",
            "english": "they (group)"
          },
          {
            "fijian": "ra, era",
            "english": "they (many)"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Pronouns are not gender-specific, so e covers he, she and it."
      },
      {
        "type": "matching",
        "id": "unit23-m-5",
        "prompt": "Match the Fijian to the English.",
        "pairs": [
          {
            "fijian": "au kila",
            "english": "I know"
          },
          {
            "fijian": "o kila?",
            "english": "do you know?"
          },
          {
            "fijian": "e kila",
            "english": "he/she knows"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Short pronouns are the subjects of verbs."
      },
      {
        "type": "matching",
        "id": "unit23-m-6",
        "prompt": "Match the Fijian to the English.",
        "pairs": [
          {
            "fijian": "keirau na lako i vale",
            "english": "we (two) will go home"
          },
          {
            "fijian": "keitou na lako i vale",
            "english": "we (group) will go home"
          },
          {
            "fijian": "keimami na lako i vale",
            "english": "we (many) will go home"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "The three first-person forms differ by number."
      },
      {
        "type": "matching",
        "id": "unit23-m-7",
        "prompt": "Match the Fijian to the English.",
        "pairs": [
          {
            "fijian": "daru lako",
            "english": "let's go (you & I)"
          },
          {
            "fijian": "tou lako",
            "english": "let's go (you & I & another or some others)"
          },
          {
            "fijian": "da lako",
            "english": "let's go (you & I & many others)"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Inclusive pronouns include the person spoken to."
      },
      {
        "type": "matching",
        "id": "unit23-m-8",
        "prompt": "Match the Fijian to the English.",
        "pairs": [
          {
            "fijian": "drau mai kana!",
            "english": "come and eat (you two)"
          },
          {
            "fijian": "dou mai kana!",
            "english": "come and eat (you group)"
          },
          {
            "fijian": "ni mai kana!",
            "english": "come and eat (you many or respectful to one)"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "The pronoun changes with the number of people addressed."
      },
      {
        "type": "matching",
        "id": "unit23-m-9",
        "prompt": "Match the Fijian to the English.",
        "pairs": [
          {
            "fijian": "rau lako ivei?",
            "english": "where are they (two) going?"
          },
          {
            "fijian": "ratou lako ivei?",
            "english": "where are they (group) going?"
          },
          {
            "fijian": "era lako ivei?",
            "english": "where are they (many) going?"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "The 3rd person pronouns by number."
      },
      {
        "type": "matching",
        "id": "unit23-m-10",
        "prompt": "Match the long pronoun.",
        "pairs": [
          {
            "fijian": "yau",
            "english": "I (1st singular)"
          },
          {
            "fijian": "iko",
            "english": "you (2nd singular)"
          },
          {
            "fijian": "koya",
            "english": "he, she (3rd singular)"
          },
          {
            "fijian": "ira",
            "english": "they (3rd plural)"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Long pronouns are used after o or as objects of verbs."
      },
      {
        "type": "matching",
        "id": "unit23-m-11",
        "prompt": "Match the long pronoun (inclusive).",
        "pairs": [
          {
            "fijian": "kedaru",
            "english": "you and I (two)"
          },
          {
            "fijian": "kedatou",
            "english": "you, I and another or some others"
          },
          {
            "fijian": "keda",
            "english": "you, I and many others"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Long inclusive pronouns."
      },
      {
        "type": "matching",
        "id": "unit23-m-12",
        "prompt": "Match the long pronoun (2nd person).",
        "pairs": [
          {
            "fijian": "kemudrau",
            "english": "you (two)"
          },
          {
            "fijian": "kemudou",
            "english": "you (group)"
          },
          {
            "fijian": "kemuni",
            "english": "you (many)"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Long 2nd person pronouns dual, paucal and plural."
      },
      {
        "type": "matching",
        "id": "unit23-m-13",
        "prompt": "Match the suffixed possessive pronoun.",
        "pairs": [
          {
            "fijian": "qu",
            "english": "my (1st singular)"
          },
          {
            "fijian": "mu",
            "english": "your (2nd singular)"
          },
          {
            "fijian": "na",
            "english": "his/her/its (3rd singular)"
          },
          {
            "fijian": "dra",
            "english": "their (3rd plural)"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Suffixed possessives attach to the noun."
      },
      {
        "type": "matching",
        "id": "unit23-m-14",
        "prompt": "Match the Fijian to the English.",
        "pairs": [
          {
            "fijian": "na luve-qu",
            "english": "my child (son or daughter)"
          },
          {
            "fijian": "na ulu-mu",
            "english": "your head"
          },
          {
            "fijian": "na drau-na",
            "english": "its leaf/leaves"
          },
          {
            "fijian": "na liga-dra",
            "english": "their hands"
          },
          {
            "fijian": "taura na liga-qu",
            "english": "take my hand, hold my hand"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Suffix possession is used with relationships, body parts and parts of things."
      },
      {
        "type": "matching",
        "id": "unit23-m-15",
        "prompt": "Match the general possessive pronoun.",
        "pairs": [
          {
            "fijian": "noqu",
            "english": "my"
          },
          {
            "fijian": "nomu",
            "english": "your (singular)"
          },
          {
            "fijian": "nona",
            "english": "his/her"
          },
          {
            "fijian": "neitou",
            "english": "our (group, not you)"
          },
          {
            "fijian": "nodra",
            "english": "their (many)"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "General possession is used when you simply own or use something."
      },
      {
        "type": "matching",
        "id": "unit23-m-16",
        "prompt": "Match the Fijian to the English.",
        "pairs": [
          {
            "fijian": "(na) noqu motoka",
            "english": "my car"
          },
          {
            "fijian": "(na) nomu lori",
            "english": "your (singular) lorry/truck"
          },
          {
            "fijian": "(na) neitou vale",
            "english": "our house (group, family)"
          },
          {
            "fijian": "(na) nodratou rarawa",
            "english": "their (group) sadness"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "General possessives come before the noun."
      },
      {
        "type": "matching",
        "id": "unit23-m-17",
        "prompt": "Match the possessive for food.",
        "pairs": [
          {
            "fijian": "(na) kequ tavioka",
            "english": "my cassava"
          },
          {
            "fijian": "(na) keda kakana",
            "english": "our (many, including you) food"
          },
          {
            "fijian": "(na) kedratou ika",
            "english": "their (group) fish"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "For something eaten, no changes to ke-."
      },
      {
        "type": "matching",
        "id": "unit23-m-18",
        "prompt": "Match the possessive for drinks.",
        "pairs": [
          {
            "fijian": "(na) mequ wai",
            "english": "my water (which I drink)"
          },
          {
            "fijian": "(na) meirau yaqona",
            "english": "our (two, not you) kava"
          },
          {
            "fijian": "(na) memuni ti",
            "english": "your (polite, or many) tea"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "For something drunk, no changes to me-."
      },
      {
        "type": "matching",
        "id": "unit23-m-19",
        "prompt": "Match the possessor with a name.",
        "pairs": [
          {
            "fijian": "na mata i Jo",
            "english": "Jo's eye"
          },
          {
            "fijian": "na vinivo nei Mere",
            "english": "Mary's dress/frock"
          },
          {
            "fijian": "na keke kei Samu",
            "english": "Samu's cake (which he eats)"
          },
          {
            "fijian": "na bia mei Isoa",
            "english": "Isoa's beer (which he drinks)"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "With names the words i, nei, kei and mei are used."
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-20",
        "prompt": "Which pronoun means 'we (two)' (not including you)?",
        "choices": [
          "keitou",
          "keirau",
          "daru",
          "drau"
        ],
        "answer": 1,
        "explanation": "keirau is 1st person dual.",
        "choiceNotes": { "keitou": "keitou is 'we (group)', more than two.", "daru": "daru is 'you and I', so it includes the listener.", "drau": "drau is 'you two'." },
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-21",
        "prompt": "Which pronoun means 'we (many)' (not including you)?",
        "choices": [
          "keimami",
          "keirau",
          "da",
          "ra"
        ],
        "answer": 0,
        "explanation": "keimami is 1st person plural.",
        "choiceNotes": { "keirau": "keirau is 'we (two)'.", "da": "da is 'you and I and many others', so it includes the listener.", "ra": "ra is 'they (many)'." },
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-22",
        "prompt": "Which short pronoun means 'you and I' (two)?",
        "choices": [
          "keirau",
          "drau",
          "rau",
          "daru"
        ],
        "answer": 3,
        "explanation": "daru is 1st inclusive dual.",
        "choiceNotes": { "keirau": "keirau is 'we (two)' without the listener.", "drau": "drau is 'you two'.", "rau": "rau is 'they (two)'." },
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-23",
        "prompt": "Which pronoun is used for 'he/she knows' in 'e kila'?",
        "choices": [
          "o",
          "au",
          "e",
          "ra"
        ],
        "answer": 2,
        "explanation": "e is the 3rd person singular and is not gender-specific.",
        "choiceNotes": { "o": "o is 'you' for one person, as in o kila, 'do you know'.", "au": "au is 'I': au kila 'I know'.", "ra": "ra is 'they (many)'." },
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-24",
        "prompt": "What does 'o kila?' mean?",
        "choices": [
          "I know",
          "do you know?",
          "he/she knows",
          "let's go"
        ],
        "answer": 1,
        "explanation": "o is the 2nd person singular short pronoun.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-25",
        "prompt": "What does 'au kila' mean?",
        "choices": [
          "I know",
          "do you know?",
          "he/she knows",
          "they know"
        ],
        "answer": 0,
        "explanation": "au is the 1st person singular.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-26",
        "prompt": "What does 'daru lako' mean?",
        "choices": [
          "we (two) will go home",
          "come and eat (you two)",
          "where are they (two) going?",
          "let's go (you & I)"
        ],
        "answer": 3,
        "explanation": "daru is the inclusive dual pronoun.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-27",
        "prompt": "What does 'da lako' mean?",
        "choices": [
          "let's go (you & I)",
          "we (many) will go home",
          "let's go (you & I & many others)",
          "they (many) go"
        ],
        "answer": 2,
        "explanation": "da is the inclusive plural.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-28",
        "prompt": "What does 'dou mai kana!' mean?",
        "choices": [
          "come and eat (you two)",
          "come and eat (you group)",
          "come and eat (you many or respectful to one)",
          "let's go (you & I)"
        ],
        "answer": 1,
        "explanation": "dou is the 2nd person paucal.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-29",
        "prompt": "Which pronoun is 'respectful to one' as well as 'you many'?",
        "choices": [
          "ni",
          "dou",
          "drau",
          "o"
        ],
        "answer": 0,
        "explanation": "ni mai kana! means 'come and eat (you many or respectful to one)'.",
        "choiceNotes": { "dou": "dou is 'you (group)', a few people.", "drau": "drau is 'you two'.", "o": "o is 'you' for one person; ni is the respectful form." },
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-30",
        "prompt": "What does 'era lako ivei?' mean?",
        "choices": [
          "where are they (two) going?",
          "where are they (group) going?",
          "where are you going?",
          "where are they (many) going?"
        ],
        "answer": 3,
        "explanation": "era is the 3rd person plural.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-31",
        "prompt": "What does 'rau lako ivei?' mean?",
        "choices": [
          "where are they (many) going?",
          "where are they (group) going?",
          "where are they (two) going?",
          "we (two) will go home"
        ],
        "answer": 2,
        "explanation": "rau is the 3rd person dual.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-32",
        "prompt": "When is the final vowel of a verb changed from a to i?",
        "choices": [
          "When it is in the past tense",
          "When it is followed by a pronoun object",
          "When it is negative",
          "When it follows na"
        ],
        "answer": 1,
        "explanation": "raica ('see') changes to raici because it is followed by a pronoun.",
        "choiceNotes": { "When it is in the past tense": "Au raici iko means 'I see you' or 'I saw you', so tense is not the reason." },
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-33",
        "prompt": "What does 'au raici iko' mean?",
        "choices": [
          "I see you / I saw you",
          "do you see us?",
          "I heard them",
          "he sees me"
        ],
        "answer": 0,
        "explanation": "raici is raica 'see' followed by the pronoun iko.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-34",
        "prompt": "What does 'o iko' mean?",
        "choices": [
          "I",
          "they",
          "we two",
          "you (one person)"
        ],
        "answer": 3,
        "explanation": "o iko is the long pronoun for one person 'you'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-35",
        "prompt": "Answer 'O cei e lako?' (Who's going?) with 'We (two) are.'",
        "choices": [
          "O yau.",
          "O iko.",
          "O keirau.",
          "O koya."
        ],
        "answer": 2,
        "explanation": "The long pronoun is used on its own after o.",
        "choiceNotes": { "O yau.": "O yau means 'I am'.", "O iko.": "iko is 'you' (one person).", "O koya.": "koya is 'he/she'." },
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-36",
        "prompt": "What does 'O yau' mean in answer to 'O cei e lako?'",
        "choices": [
          "We (two) are",
          "I am",
          "You are",
          "He is"
        ],
        "answer": 1,
        "explanation": "O yau means 'I am'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-37",
        "prompt": "What does 'Kemudrau kei cei?' mean?",
        "choices": [
          "You and who else? (literally, you two with who?)",
          "Who's going?",
          "What's your name?",
          "Do you see us?"
        ],
        "answer": 0,
        "explanation": "kemudrau is the long dual 'you two'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-38",
        "prompt": "What does 'O raici keitou?' mean?",
        "choices": [
          "I heard them (many)",
          "He's telling lies to you and me",
          "Who's going?",
          "Do you see us (group)?"
        ],
        "answer": 3,
        "explanation": "keitou is used here as the object of the verb.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-39",
        "prompt": "What does 'Au rogoci ira.' mean?",
        "choices": [
          "Do you see us (group)?",
          "I see you",
          "I heard them (many)",
          "He's telling lies to you and me"
        ],
        "answer": 2,
        "explanation": "ira is the long pronoun 'they (many)' used as object.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-40",
        "prompt": "What does 'E lasutaki kedaru.' mean?",
        "choices": [
          "I heard them (many).",
          "He's telling lies to you and me.",
          "Do you see us (group)?",
          "We (two) are."
        ],
        "answer": 1,
        "explanation": "kedaru is the long inclusive dual.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-41",
        "prompt": "How many main types of possession does the manual say Fijian has?",
        "choices": [
          "At least four",
          "Only one",
          "Two",
          "Exactly ten"
        ],
        "answer": 0,
        "explanation": "In English there is really only one type, but in Fijian there are at least four.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-42",
        "prompt": "Suffixed possession is used only with which kinds of nouns?",
        "choices": [
          "Foods and drinks",
          "Names of places",
          "Vehicles",
          "Relationships, body parts and parts of things"
        ],
        "answer": 3,
        "explanation": "Examples are tama- 'father', ulu- 'head' and drau- 'leaf'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-43",
        "prompt": "What does 'tama-' mean?",
        "choices": [
          "head",
          "leaf",
          "father",
          "child"
        ],
        "answer": 2,
        "explanation": "tama- is a suffix-possessed noun meaning father.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-44",
        "prompt": "What does 'ulu-' mean?",
        "choices": [
          "father",
          "head",
          "leaf",
          "hand"
        ],
        "answer": 1,
        "explanation": "ulu- means head.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-45",
        "prompt": "What does 'drau-' mean?",
        "choices": [
          "leaf",
          "head",
          "father",
          "eye"
        ],
        "answer": 0,
        "explanation": "drau- means leaf.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-46",
        "prompt": "What does 'na luve-qu' mean?",
        "choices": [
          "your head",
          "its leaf/leaves",
          "their hands",
          "my child (son or daughter)"
        ],
        "answer": 3,
        "explanation": "qu is the 1st person singular suffix.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-47",
        "prompt": "What does 'na ulu-mu' mean?",
        "choices": [
          "my child",
          "its leaf",
          "your head",
          "their hands"
        ],
        "answer": 2,
        "explanation": "mu is the 2nd person singular suffix.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-48",
        "prompt": "What does 'na drau-na' mean?",
        "choices": [
          "your head",
          "its leaf/leaves",
          "their hands",
          "my child"
        ],
        "answer": 1,
        "explanation": "na is the 3rd person singular suffix.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-49",
        "prompt": "What does 'na liga-dra' mean?",
        "choices": [
          "their hands",
          "its leaf",
          "your head",
          "my hand"
        ],
        "answer": 0,
        "explanation": "dra is the 3rd person plural suffix.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-50",
        "prompt": "What does 'taura na liga-qu' mean?",
        "choices": [
          "their hands",
          "your head",
          "my child",
          "take my hand, hold my hand"
        ],
        "answer": 3,
        "explanation": "liga-qu means 'my hand'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-51",
        "prompt": "Which general possessive means 'my'?",
        "choices": [
          "nomu",
          "nona",
          "noqu",
          "kequ"
        ],
        "answer": 2,
        "explanation": "noqu is the general possessive 1st singular.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-52",
        "prompt": "Which general possessive means 'your' (singular)?",
        "choices": [
          "noqu",
          "nomu",
          "nona",
          "mequ"
        ],
        "answer": 1,
        "explanation": "nomu is the 2nd singular.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-53",
        "prompt": "What does 'neitou vale' mean?",
        "choices": [
          "our house (group, family)",
          "my car",
          "your lorry",
          "their sadness"
        ],
        "answer": 0,
        "explanation": "neitou is the general possessive 1st paucal.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-54",
        "prompt": "What does 'nodratou rarawa' mean?",
        "choices": [
          "our house",
          "my car",
          "your lorry",
          "their (group) sadness"
        ],
        "answer": 3,
        "explanation": "nodratou is 3rd paucal.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-55",
        "prompt": "What does 'noqu motoka' mean?",
        "choices": [
          "your lorry/truck",
          "our house",
          "my car",
          "their sadness"
        ],
        "answer": 2,
        "explanation": "noqu means my.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-56",
        "prompt": "What does 'nomu lori' mean?",
        "choices": [
          "my car",
          "your (singular) lorry/truck",
          "our house",
          "their sadness"
        ],
        "answer": 1,
        "explanation": "nomu means your (singular).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-57",
        "prompt": "If the person eats the noun, no changes to what?",
        "choices": [
          "ke-",
          "me-",
          "mu-",
          "qu"
        ],
        "answer": 0,
        "explanation": "For something eaten, no becomes ke-.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-58",
        "prompt": "If the person drinks the noun, no changes to what?",
        "choices": [
          "ke-",
          "mu-",
          "nei",
          "me-"
        ],
        "answer": 3,
        "explanation": "For something drunk, no becomes me-.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-59",
        "prompt": "What does 'kequ tavioka' mean?",
        "choices": [
          "my water",
          "my car",
          "my cassava",
          "their fish"
        ],
        "answer": 2,
        "explanation": "kequ uses the eating possessive.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-60",
        "prompt": "What does 'keda kakana' mean?",
        "choices": [
          "our (two, not you) kava",
          "our (many, including you) food",
          "their fish",
          "my cassava"
        ],
        "answer": 1,
        "explanation": "keda is ke- plus the inclusive plural.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-61",
        "prompt": "What does 'kedratou ika' mean?",
        "choices": [
          "their (group) fish",
          "our food",
          "my cassava",
          "your tea"
        ],
        "answer": 0,
        "explanation": "kedratou is ke- plus the 3rd paucal.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-62",
        "prompt": "What does 'mequ wai' mean?",
        "choices": [
          "my cassava",
          "our kava",
          "your tea",
          "my water (which I drink)"
        ],
        "answer": 3,
        "explanation": "mequ uses the drinking possessive.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-63",
        "prompt": "What does 'meirau yaqona' mean?",
        "choices": [
          "my water",
          "your tea",
          "our (two, not you) kava",
          "their fish"
        ],
        "answer": 2,
        "explanation": "meirau is me- plus the 1st dual.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-64",
        "prompt": "What does 'memuni ti' mean?",
        "choices": [
          "our kava",
          "your (polite, or many) tea",
          "my water",
          "their fish"
        ],
        "answer": 1,
        "explanation": "memuni is me- plus the 2nd plural.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-65",
        "prompt": "Which words are used when the possessor is a person's name?",
        "choices": [
          "i, nei, kei, mei",
          "qu, mu, na",
          "ke, me, no",
          "au, o, e"
        ],
        "answer": 0,
        "explanation": "The words are i, nei, kei and mei.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-66",
        "prompt": "What does 'na mata i Jo' mean?",
        "choices": [
          "Mary's dress",
          "Samu's cake",
          "Isoa's beer",
          "Jo's eye"
        ],
        "answer": 3,
        "explanation": "i is used with mata 'eye'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-67",
        "prompt": "What does 'na vinivo nei Mere' mean?",
        "choices": [
          "Jo's eye",
          "Samu's cake",
          "Mary's dress/frock",
          "Isoa's beer"
        ],
        "answer": 2,
        "explanation": "nei is used with vinivo.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-68",
        "prompt": "What does 'na keke kei Samu' mean?",
        "choices": [
          "Isoa's beer",
          "Samu's cake (which he eats)",
          "Mary's dress",
          "Jo's eye"
        ],
        "answer": 1,
        "explanation": "kei is used for something eaten.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit23-m-69",
        "prompt": "What does 'na bia mei Isoa' mean?",
        "choices": [
          "Isoa's beer (which he drinks)",
          "Samu's cake",
          "Mary's dress",
          "Jo's eye"
        ],
        "answer": 0,
        "explanation": "mei is used for something drunk.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit23-m-70",
        "prompt": "Type the Fijian for 'I know'.",
        "answer": "au kila",
        "explanation": "au is the short pronoun 'I'; kila is 'know'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit23-m-71",
        "prompt": "Type the Fijian for 'my cassava'.",
        "answer": "kequ tavioka",
        "explanation": "kequ is the eating possessive.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit23-m-72",
        "prompt": "Type the Fijian for 'my car'.",
        "answer": "noqu motoka",
        "explanation": "noqu means my.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit23-m-73",
        "prompt": "Type the Fijian for 'your head'.",
        "answer": "ulumu",
        "explanation": "The manual writes ulu-mu; the hyphen is normally not written.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit23-m-74",
        "prompt": "Type the Fijian for 'Who's going?'",
        "answer": "O cei e lako?",
        "explanation": "o cei? means 'who?'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit23-m-75",
        "prompt": "Build: 'We (two) will go home.'",
        "words": [
          "vale",
          "au",
          "keitou",
          "keirau",
          "na",
          "lako",
          "i"
        ],
        "answer": "keirau na lako i vale",
        "explanation": "keirau is 1st person dual.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit23-m-76",
        "prompt": "Build: 'Where are they (many) going?'",
        "words": [
          "rau",
          "ra",
          "ivei",
          "era",
          "lako"
        ],
        "answer": "era lako ivei",
        "explanation": "era is the 3rd person plural.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit23-m-77",
        "prompt": "Build: 'Come and eat (you group)!'",
        "words": [
          "ni",
          "drau",
          "kana",
          "dou",
          "mai"
        ],
        "answer": "dou mai kana",
        "explanation": "dou is the 2nd paucal.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit23-m-78",
        "prompt": "Build: 'I heard them (many).'",
        "words": [
          "yau",
          "iko",
          "ira",
          "au",
          "rogoci"
        ],
        "answer": "au rogoci ira",
        "explanation": "ira is the long pronoun for they (many).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit23-m-80",
        "prompt": "Au ___ iko. (I see you)",
        "translation": "I see you.",
        "answer": "raici",
        "explanation": "raici is raica with the final vowel changed to i before a pronoun.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit23-m-81",
        "prompt": "Na ___ i Jo",
        "translation": "Jo's eye",
        "answer": "mata",
        "explanation": "mata 'eye' with i for possession by a name.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit23-m-82",
        "prompt": "Na bia ___ Isoa",
        "translation": "Isoa's beer (which he drinks)",
        "answer": "mei",
        "explanation": "mei is used for a drunk item possessed by a name.",
        "sources": [
          "[14]"
        ]
      }
    ],
    "sessionSize": 10,
    "skills": [
      23
    ],
    "manualPages": "7-10"
  },
  "unit24": {
    "title": "Greetings and Saying Goodbye",
    "description": "Formal and informal greetings, replies and common exclamations",
    "xp": 150,
    "note": "Formal greetings (Ni bula, O'ni bulabula vinaka tiko?) are used with people you meet for the first time or who are respected by the community; informal greetings (Bula!, Vacava tiko?) are for relatives and friends. The grammar focus is personal pronouns and the verb 'to be', as in O yau talega ('me too'). The word tiko marks a present situation (bulabula vinaka tiko, 'healthy now'). (iTaukei Language Training Manual, Lesson 1)",
    "culture": [
      {
        "text": "Formal greetings are for people you are meeting for the first time or people respected by the community; informal greetings are for relatives and friends.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 1"
      },
      {
        "text": "In a social setting (village, market, town, playground, bus, taxi) you can greet first or be greeted. In a formal setting such as church, a village meeting or a local workshop, wait for the person to greet you; you may not be given an opportunity to respond.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 1"
      },
      {
        "text": "Greetings show how much you respect and welcome people. Going straight into business without greeting is seen as disrespectful, and you capture the hearts of people when you greet them.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 1"
      },
      {
        "text": "Saying goodbye shows how much you value the person you are talking to. Introduce yourself immediately after greetings, because knowing people's names shows you care.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 1"
      }
    ],
    "exercises": [
      {
        "type": "dialogue",
        "id": "unit24-dialogue",
        "title": "Meeting someone formally",
        "prompt": "Meeting someone formally: pick each of your replies.",
        "turns": [
          {
            "speaker": "A",
            "fijian": "Ni Bula",
            "english": "Greetings, hello"
          },
          {
            "speaker": "B",
            "fijian": "Ni Bula",
            "english": "Hello",
            "choices": [
              "Io, moce mada",
              "Ni Bula",
              "Io, o yau talega."
            ],
            "answer": 1
          },
          {
            "speaker": "A",
            "fijian": "O'ni bulabula vinaka tiko?",
            "english": "How are you?"
          },
          {
            "speaker": "B",
            "fijian": "Io, au bula vinaka tiko. O kemuni?",
            "english": "Yes, I'm fine. What about you?",
            "choices": [
              "Io, au bula vinaka tiko. O kemuni?",
              "Au la'i taoni. Oni lai vei?",
              "Io, moce mada"
            ],
            "answer": 0
          },
          {
            "speaker": "A",
            "fijian": "Io, o yau talega.",
            "english": "Yes, me too."
          },
          {
            "speaker": "A",
            "fijian": "Oni la'i vei?",
            "english": "Where are you going?"
          },
          {
            "speaker": "B",
            "fijian": "Au la'i taoni. Oni lai vei?",
            "english": "I'm going to town. Where are you going?",
            "choices": [
              "Io, au bula vinaka tiko. O kemuni?",
              "Ni Bula",
              "Au la'i taoni. Oni lai vei?"
            ],
            "answer": 2
          },
          {
            "speaker": "A",
            "fijian": "Au la'i cakacaka.",
            "english": "I'm going to work."
          },
          {
            "speaker": "A",
            "fijian": "Ni moce",
            "english": "Bye."
          },
          {
            "speaker": "B",
            "fijian": "Io, moce mada",
            "english": "Ok! Bye for now.",
            "choices": [
              "Au la'i taoni. Oni lai vei?",
              "Io, moce mada",
              "Io, au bula vinaka tiko. O kemuni?"
            ],
            "answer": 1
          }
        ],
        "sources": [
          "[14]"
        ],
        "note": "Dialogue 1, formal greetings (iTaukei Language Training Manual, p. 12)."
      },
      {
        "type": "matching",
        "id": "unit24-m-1",
        "prompt": "Match the formal Dialogue 1 lines.",
        "pairs": [
          {
            "fijian": "Ni bula",
            "english": "Greetings, hello"
          },
          {
            "fijian": "O'ni bulabula vinaka tiko?",
            "english": "How are you?"
          },
          {
            "fijian": "Io, au bula vinaka tiko.",
            "english": "Yes, I'm fine."
          },
          {
            "fijian": "Io, o yau talega.",
            "english": "Yes, me too."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Dialogue 1 is the formal greeting."
      },
      {
        "type": "matching",
        "id": "unit24-m-2",
        "prompt": "Match the formal Dialogue 1 lines.",
        "pairs": [
          {
            "fijian": "Oni la'i vei?",
            "english": "Where are you going?"
          },
          {
            "fijian": "Au la'i taoni.",
            "english": "I'm going to town."
          },
          {
            "fijian": "Au la'i cakacaka.",
            "english": "I'm going to work."
          },
          {
            "fijian": "Ni moce",
            "english": "Bye."
          },
          {
            "fijian": "Io, moce mada",
            "english": "Ok! Bye for now."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Dialogue 1 ends with goodbyes."
      },
      {
        "type": "matching",
        "id": "unit24-m-3",
        "prompt": "Match the informal Dialogue 2 lines.",
        "pairs": [
          {
            "fijian": "Bula!",
            "english": "Hello"
          },
          {
            "fijian": "Vacava tiko?",
            "english": "How are you?"
          },
          {
            "fijian": "Io, set tiko. O iko?",
            "english": "Great! And you?"
          },
          {
            "fijian": "Sega. Wavoki tu ga!",
            "english": "Nothing! Just roaming around!"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Dialogue 2 is the informal greeting."
      },
      {
        "type": "matching",
        "id": "unit24-m-4",
        "prompt": "Match the replies to 'Vakacava tiko?'",
        "pairs": [
          {
            "fijian": "Wananavu",
            "english": "excellent"
          },
          {
            "fijian": "Totoka tu",
            "english": "fine"
          },
          {
            "fijian": "Toso vakamalua",
            "english": "not so bad (literally: moving slowly)"
          },
          {
            "fijian": "Set tiko",
            "english": "great"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "These are replies to 'How are things?'."
      },
      {
        "type": "matching",
        "id": "unit24-m-5",
        "prompt": "Match the exclamation.",
        "pairs": [
          {
            "fijian": "De'dua!",
            "english": "maybe"
          },
          {
            "fijian": "dou!",
            "english": "good heavens, wow!"
          },
          {
            "fijian": "io",
            "english": "yes"
          },
          {
            "fijian": "isa!",
            "english": "how charming, how sad, what a pity"
          },
          {
            "fijian": "Ne'u",
            "english": "how disgusting"
          },
          {
            "fijian": "oi",
            "english": "I see"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "These are common one-word expressions."
      },
      {
        "type": "matching",
        "id": "unit24-m-6",
        "prompt": "Match the exclamation.",
        "pairs": [
          {
            "fijian": "o",
            "english": "yes (when your name is called)"
          },
          {
            "fijian": "sa",
            "english": "you're joking"
          },
          {
            "fijian": "sa dina",
            "english": "really"
          },
          {
            "fijian": "sega",
            "english": "no"
          },
          {
            "fijian": "se bera",
            "english": "not yet"
          },
          {
            "fijian": "iee!",
            "english": "good heavens, wow!"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "More one-word expressions."
      },
      {
        "type": "matching",
        "id": "unit24-m-7",
        "prompt": "Match the vocabulary.",
        "pairs": [
          {
            "fijian": "Ni sa bula",
            "english": "greeting, hello"
          },
          {
            "fijian": "Oni",
            "english": "you (plural/formal)"
          },
          {
            "fijian": "vinaka",
            "english": "good, thank you"
          },
          {
            "fijian": "moce",
            "english": "goodbye, sleep"
          },
          {
            "fijian": "mada",
            "english": "polite word used to soften commands"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Lesson 1 vocabulary."
      },
      {
        "type": "matching",
        "id": "unit24-m-8",
        "prompt": "Match the vocabulary.",
        "pairs": [
          {
            "fijian": "la'i",
            "english": "go (to)"
          },
          {
            "fijian": "vei",
            "english": "where (to)?"
          },
          {
            "fijian": "la'i taoni",
            "english": "going to town"
          },
          {
            "fijian": "la'i cakacaka",
            "english": "going to work"
          },
          {
            "fijian": "tale ga",
            "english": "also"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Lesson 1 vocabulary."
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-9",
        "prompt": "What does 'Ni bula' mean?",
        "choices": [
          "Bye",
          "Greetings, hello",
          "Where are you going?",
          "Thank you"
        ],
        "answer": 1,
        "explanation": "Ni bula literally means 'life'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-10",
        "prompt": "What is the literal meaning of 'bula'?",
        "choices": [
          "life",
          "sleep",
          "wake up",
          "food"
        ],
        "answer": 0,
        "explanation": "The manual notes 'Ni Bula' is literally 'life'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-11",
        "prompt": "How do you say 'How are you?' formally?",
        "choices": [
          "Vacava tiko?",
          "Oni la'i vei?",
          "Ni moce",
          "O'ni bulabula vinaka tiko?"
        ],
        "answer": 3,
        "explanation": "Literally 'Are you well?'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-12",
        "prompt": "What does 'Io, au bula vinaka tiko. O kemuni?' mean?",
        "choices": [
          "Yes, me too.",
          "I'm going to town.",
          "Yes, I'm fine. What about you?",
          "Where are you going?"
        ],
        "answer": 2,
        "explanation": "O kemuni? asks 'what about you?'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-13",
        "prompt": "What does 'Io, o yau talega.' mean?",
        "choices": [
          "Yes, I'm fine.",
          "Yes, me too.",
          "Where are you going?",
          "Bye for now."
        ],
        "answer": 1,
        "explanation": "talega means also/too.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-14",
        "prompt": "What does 'Oni la'i vei?' mean?",
        "choices": [
          "Where are you going?",
          "How are you?",
          "I'm going to work.",
          "Say it again."
        ],
        "answer": 0,
        "explanation": "vei means where (to)?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-15",
        "prompt": "What does 'Au la'i taoni.' mean?",
        "choices": [
          "I'm going to work.",
          "I'm fine.",
          "Hello",
          "I'm going to town."
        ],
        "answer": 3,
        "explanation": "taoni is town.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-16",
        "prompt": "What does 'Au la'i cakacaka.' mean?",
        "choices": [
          "I'm going to town.",
          "Where are you going?",
          "I'm going to work.",
          "Bye."
        ],
        "answer": 2,
        "explanation": "cakacaka is work.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-17",
        "prompt": "What does 'Ni moce' mean?",
        "choices": [
          "Hello",
          "Bye.",
          "Thank you",
          "Yes"
        ],
        "answer": 1,
        "explanation": "moce means goodbye or sleep.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-18",
        "prompt": "What does 'Io, moce mada' mean?",
        "choices": [
          "Ok! Bye for now.",
          "Hello",
          "Yes, me too.",
          "How are you?"
        ],
        "answer": 0,
        "explanation": "mada softens the command.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-19",
        "prompt": "What does 'Bula!' mean in Dialogue 2?",
        "choices": [
          "Goodbye",
          "Thank you",
          "Great",
          "Hello"
        ],
        "answer": 3,
        "explanation": "Informal hello.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-20",
        "prompt": "What does 'Vacava tiko?' mean?",
        "choices": [
          "Where are you going?",
          "Hello",
          "How are you?",
          "Nothing!"
        ],
        "answer": 2,
        "explanation": "Informal greeting.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-21",
        "prompt": "What does 'Io, set tiko. O iko?' mean?",
        "choices": [
          "Yes, me too.",
          "Great! And you?",
          "Nothing!",
          "How are you?"
        ],
        "answer": 1,
        "explanation": "set tiko means great.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-22",
        "prompt": "What does 'Yeah! Me too.' translate to (Dialogue 2)?",
        "choices": [
          "Io, o yau talega.",
          "Au la'i taoni.",
          "Sega.",
          "Bula!"
        ],
        "answer": 0,
        "explanation": "The same phrase as in Dialogue 1.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-23",
        "prompt": "What does 'O la'i vei?' mean?",
        "choices": [
          "And you?",
          "How are you?",
          "Hello",
          "Where are you going?"
        ],
        "answer": 3,
        "explanation": "Informal 'where are you going?'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-24",
        "prompt": "What does 'Au la'i taoni. O iko?' mean?",
        "choices": [
          "Nothing!",
          "I'm going to work.",
          "I'm going to town. And you?",
          "Where are you going?"
        ],
        "answer": 2,
        "explanation": "O iko? is informal 'and you?'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-25",
        "prompt": "What does 'Sega. Wavoki tu ga!' mean?",
        "choices": [
          "No, thank you!",
          "Nothing! Just roaming around!",
          "I'm going to town.",
          "Great!"
        ],
        "answer": 1,
        "explanation": "Informal reply to 'where are you going?'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-26",
        "prompt": "Which reply to 'Vakacava tiko?' means 'excellent'?",
        "choices": [
          "Wananavu",
          "Totoka tu",
          "Set tiko",
          "Toso vakamalua"
        ],
        "answer": 0,
        "explanation": "Wananavu means excellent.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-27",
        "prompt": "What does 'Totoka tu' mean?",
        "choices": [
          "excellent",
          "great",
          "maybe",
          "fine"
        ],
        "answer": 3,
        "explanation": "A reply to 'How are things?'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-28",
        "prompt": "What does 'Toso vakamalua' mean?",
        "choices": [
          "great",
          "fine",
          "not so bad (literally: moving slowly)",
          "excellent"
        ],
        "answer": 2,
        "explanation": "Literally moving slowly.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-29",
        "prompt": "What does 'Set tiko' mean?",
        "choices": [
          "fine",
          "great",
          "excellent",
          "not so bad"
        ],
        "answer": 1,
        "explanation": "A reply to 'How are things?'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-30",
        "prompt": "What does 'Vakacava tiko?' (the other common greeting) mean?",
        "choices": [
          "How are things?",
          "Where are you going?",
          "Thank you",
          "Maybe"
        ],
        "answer": 0,
        "explanation": "Usually to someone you know.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-31",
        "prompt": "Which exclamation means 'maybe'?",
        "choices": [
          "Sega",
          "Io",
          "Isa!",
          "De'dua!"
        ],
        "answer": 3,
        "explanation": "De'dua means maybe.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-32",
        "prompt": "Which exclamation means 'yes'?",
        "choices": [
          "sega",
          "oi",
          "io",
          "sa"
        ],
        "answer": 2,
        "explanation": "io means yes.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-33",
        "prompt": "Which exclamation means 'no'?",
        "choices": [
          "io",
          "sega",
          "oi",
          "se bera"
        ],
        "answer": 1,
        "explanation": "sega means no.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-34",
        "prompt": "Which means 'not yet'?",
        "choices": [
          "se bera",
          "sega",
          "sa dina",
          "oi"
        ],
        "answer": 0,
        "explanation": "se bera is not yet.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-35",
        "prompt": "Which means 'really'?",
        "choices": [
          "sa",
          "oi",
          "sega",
          "sa dina"
        ],
        "answer": 3,
        "explanation": "sa dina means really.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-36",
        "prompt": "Which means 'you're joking'?",
        "choices": [
          "sa dina",
          "oi",
          "sa",
          "isa!"
        ],
        "answer": 2,
        "explanation": "sa as an exclamation means you're joking.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-37",
        "prompt": "Which means 'I see'?",
        "choices": [
          "o",
          "oi",
          "io",
          "sa"
        ],
        "answer": 1,
        "explanation": "oi means I see.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-38",
        "prompt": "Which means 'yes' when your name is called?",
        "choices": [
          "o",
          "moce",
          "oi",
          "sega"
        ],
        "answer": 0,
        "explanation": "o is used when your name is called.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-39",
        "prompt": "Which means 'how disgusting'?",
        "choices": [
          "Isa!",
          "Dou!",
          "Oi",
          "Ne'u"
        ],
        "answer": 3,
        "explanation": "Ne'u means how disgusting.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-40",
        "prompt": "Which means 'how charming, how sad, what a pity'?",
        "choices": [
          "iee!",
          "Ne'u",
          "isa!",
          "sa"
        ],
        "answer": 2,
        "explanation": "isa! is an expression of sympathy or charm.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-41",
        "prompt": "Which means 'good heavens, wow!'?",
        "choices": [
          "isa!",
          "dou!",
          "oi",
          "Ne'u"
        ],
        "answer": 1,
        "explanation": "dou! and iee! both mean good heavens, wow!",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-42",
        "prompt": "What does 'Oni' mean in the vocabulary list?",
        "choices": [
          "you (plural/formal)",
          "I, me",
          "where",
          "also"
        ],
        "answer": 0,
        "explanation": "Oni is the formal/plural you.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-43",
        "prompt": "What does 'Au, yau' mean?",
        "choices": [
          "you",
          "he/she",
          "we",
          "I, me"
        ],
        "answer": 3,
        "explanation": "Au and yau are I/me.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-44",
        "prompt": "What does 'vinaka' mean?",
        "choices": [
          "goodbye",
          "where",
          "good, thank you",
          "yes"
        ],
        "answer": 2,
        "explanation": "vinaka means good or thank you.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-45",
        "prompt": "What does 'moce' mean?",
        "choices": [
          "hello",
          "goodbye, sleep",
          "thank you",
          "yes"
        ],
        "answer": 1,
        "explanation": "moce means goodbye or sleep.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-46",
        "prompt": "What does 'mada' do?",
        "choices": [
          "It is a polite word used to soften commands",
          "It means 'where'",
          "It means 'yes'",
          "It means 'town'"
        ],
        "answer": 0,
        "explanation": "mada softens commands.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-47",
        "prompt": "What does 'vei' mean?",
        "choices": [
          "who",
          "also",
          "yes",
          "where (to)?"
        ],
        "answer": 3,
        "explanation": "vei is where (to)?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-48",
        "prompt": "What does 'tale ga' mean?",
        "choices": [
          "again",
          "where",
          "also",
          "not yet"
        ],
        "answer": 2,
        "explanation": "O yau tale ga means 'Me too!'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-49",
        "prompt": "What does 'tiko' indicate?",
        "choices": [
          "a past event",
          "a present situation",
          "a question",
          "a place"
        ],
        "answer": 1,
        "explanation": "bulabula vinaka tiko means 'healthy now'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-50",
        "prompt": "What does 'bulabula vinaka tiko' mean?",
        "choices": [
          "healthy now",
          "going to town",
          "not yet",
          "thank you"
        ],
        "answer": 0,
        "explanation": "tiko indicates the present situation.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-51",
        "prompt": "What does 'La'i' mean?",
        "choices": [
          "return",
          "where",
          "also",
          "go (to)"
        ],
        "answer": 3,
        "explanation": "La'i is go (to).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit24-m-52",
        "prompt": "What does 'sa' mean as a verb marker?",
        "choices": [
          "a question word",
          "the word for 'no'",
          "an emphatic indicator that emphasizes the action done",
          "the word for 'town'"
        ],
        "answer": 2,
        "explanation": "The manual lists sa as a verb marker.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit24-m-53",
        "prompt": "Type the Fijian for 'Hello' (informal).",
        "answer": "Bula",
        "explanation": "Bula is the informal hello.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit24-m-54",
        "prompt": "Type the Fijian for 'yes'.",
        "answer": "io",
        "explanation": "io means yes.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit24-m-55",
        "prompt": "Type the Fijian for 'no'.",
        "answer": "sega",
        "explanation": "sega means no.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit24-m-56",
        "prompt": "Type the Fijian for 'maybe'.",
        "answer": "De'dua",
        "explanation": "De'dua means maybe.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit24-m-57",
        "prompt": "Type the Fijian for 'excellent'.",
        "answer": "Wananavu",
        "explanation": "A reply to Vakacava tiko?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit24-m-58",
        "prompt": "Type the Fijian for 'where (to)?'",
        "answer": "vei",
        "explanation": "vei means where (to)?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit24-m-59",
        "prompt": "Build: 'I'm going to town.'",
        "words": [
          "cakacaka",
          "oni",
          "taoni",
          "au",
          "la'i"
        ],
        "answer": "Au la'i taoni",
        "explanation": "taoni means town.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit24-m-60",
        "prompt": "Build: 'I'm going to work.'",
        "words": [
          "vei",
          "taoni",
          "cakacaka",
          "au",
          "la'i"
        ],
        "answer": "Au la'i cakacaka",
        "explanation": "cakacaka means work.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit24-m-61",
        "prompt": "Build: 'Where are you going?' (formal)",
        "words": [
          "iko",
          "au",
          "vei",
          "oni",
          "la'i"
        ],
        "answer": "Oni la'i vei",
        "explanation": "vei means where.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit24-m-62",
        "prompt": "Build: 'Yes, me too.'",
        "words": [
          "iko",
          "talega",
          "sega",
          "io",
          "o",
          "yau"
        ],
        "answer": "Io o yau talega",
        "explanation": "talega means also.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit24-m-63",
        "prompt": "Build: 'Ok! Bye for now.'",
        "words": [
          "vinaka",
          "ni",
          "mada",
          "io",
          "moce"
        ],
        "answer": "Io moce mada",
        "explanation": "mada softens the goodbye.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit24-m-64",
        "prompt": "Au ___ taoni.",
        "translation": "I'm going to town.",
        "answer": "la'i",
        "explanation": "la'i means go (to).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit24-m-65",
        "prompt": "Io, o yau ___.",
        "translation": "Yes, me too.",
        "answer": "talega",
        "explanation": "talega means also / too.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit24-m-66",
        "prompt": "Io, ___ mada",
        "translation": "Ok! Bye for now.",
        "answer": "moce",
        "explanation": "moce means goodbye.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit24-m-67",
        "prompt": "Oni la'i ___?",
        "translation": "Where are you going?",
        "answer": "vei",
        "explanation": "vei means where (to)?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit24-m-68",
        "prompt": "Io, set ___. O iko?",
        "translation": "Great! And you?",
        "answer": "tiko",
        "explanation": "tiko marks a present situation.",
        "sources": [
          "[14]"
        ]
      }
    ],
    "sessionSize": 10,
    "skills": [
      24
    ],
    "manualPages": "11-14"
  },
  "unit25": {
    "title": "More Greetings and Introductions",
    "description": "Morning greetings, where you are coming from, and asking names",
    "xp": 150,
    "note": "The morning greeting is (Ni) Yadra! ('wake up'), answered (Ni) Yadra vinaka!. The word beka softens a question (O cei beka na yacamu? 'What might your name be?'). Names are introduced with the article o, and the Who question is O cei? answered by O plus the name. Sentence structure: subject pronoun + verb + tiko/mai + preposition + noun (Au lako tiko i Nausori; Au lesu mai na sitoa). (iTaukei Language Training Manual, Lesson 1)",
    "culture": [
      {
        "text": "Greeting someone in the morning uses (Ni) Yadra!, literally 'wake up'. The formal version is used with people you meet for the first time or who are respected.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 1"
      },
      {
        "text": "Introducing yourself comes immediately after the greetings. In a social setting you can introduce yourself first or wait for the other person; in a formal setting it depends on the person leading the program.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 1"
      },
      {
        "text": "Knowing people's names shows that you care, and your daily activities will be favored by the people when you call them by their names.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 1"
      },
      {
        "text": "The reply to thanks is 'Sega na leqa!', literally 'no problem', meaning 'you're welcome'.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 1"
      }
    ],
    "exercises": [
      {
        "type": "dialogue",
        "id": "unit25-dialogue",
        "title": "Good morning, where are you going?",
        "prompt": "Good morning, where are you going?: pick each of your replies.",
        "turns": [
          {
            "speaker": "A",
            "fijian": "(Ni) Yadra!",
            "english": "Good morning (formal)"
          },
          {
            "speaker": "B",
            "fijian": "(Ni) Yadra vinaka!",
            "english": "Good morning (formal)",
            "choices": [
              "(Ni) Yadra vinaka!",
              "Moce mada",
              "O (ni) lesu mai vei?"
            ],
            "answer": 0
          },
          {
            "speaker": "A",
            "fijian": "Vakacava tiko?",
            "english": "How are you?"
          },
          {
            "speaker": "B",
            "fijian": "Daumaka tiko! O kemuni (iko)?",
            "english": "Good! What about you? (formal)",
            "choices": [
              "O (ni) lesu mai vei?",
              "Moce mada",
              "Daumaka tiko! O kemuni (iko)?"
            ],
            "answer": 2
          },
          {
            "speaker": "A",
            "fijian": "Io, vakalailai.",
            "english": "So, so"
          },
          {
            "speaker": "B",
            "fijian": "O (ni) lai vei?",
            "english": "Where are you going?",
            "choices": [
              "(Ni) Yadra vinaka!",
              "O (ni) lai vei?",
              "Daumaka tiko! O kemuni (iko)?"
            ],
            "answer": 1
          },
          {
            "speaker": "A",
            "fijian": "Au lako tiko i Nausori.",
            "english": "I'm going to Nausori."
          },
          {
            "speaker": "B",
            "fijian": "O (ni) lesu mai vei?",
            "english": "Where are you returning from?",
            "choices": [
              "O (ni) lesu mai vei?",
              "Daumaka tiko! O kemuni (iko)?",
              "(Ni) Yadra vinaka!"
            ],
            "answer": 0
          },
          {
            "speaker": "A",
            "fijian": "Au lesu mai na sitoa",
            "english": "I'm returning from the store"
          },
          {
            "speaker": "B",
            "fijian": "Vinaka, au sa lako.",
            "english": "Thank you, I'm going.",
            "choices": [
              "(Ni) Yadra vinaka!",
              "O (ni) lai vei?",
              "Vinaka, au sa lako."
            ],
            "answer": 2
          },
          {
            "speaker": "A",
            "fijian": "Io, vinaka.",
            "english": "Yes, thank you."
          },
          {
            "speaker": "B",
            "fijian": "Moce mada",
            "english": "Bye for now",
            "choices": [
              "Daumaka tiko! O kemuni (iko)?",
              "Moce mada",
              "O (ni) lesu mai vei?"
            ],
            "answer": 1
          },
          {
            "speaker": "A",
            "fijian": "Moce.",
            "english": "Bye."
          }
        ],
        "sources": [
          "[14]"
        ],
        "note": "Dialogue 3, a morning greeting (iTaukei Language Training Manual, p. 15)."
      },
      {
        "type": "matching",
        "id": "unit25-m-1",
        "prompt": "Match the Dialogue 3 lines (morning greeting).",
        "pairs": [
          {
            "fijian": "(Ni) Yadra!",
            "english": "Good morning (formal)"
          },
          {
            "fijian": "Vakacava tiko?",
            "english": "How are you?"
          },
          {
            "fijian": "Io, vakalailai.",
            "english": "So, so"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Dialogue 3 starts with a morning greeting."
      },
      {
        "type": "matching",
        "id": "unit25-m-2",
        "prompt": "Match the Dialogue 3 lines.",
        "pairs": [
          {
            "fijian": "Daumaka tiko! O kemuni (iko)?",
            "english": "Good! What about you? (formal)"
          },
          {
            "fijian": "O (ni) lai vei?",
            "english": "Where are you going?"
          },
          {
            "fijian": "Au lako tiko i Nausori.",
            "english": "I'm going to Nausori."
          },
          {
            "fijian": "O (ni) lesu mai vei?",
            "english": "Where are you returning from?"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Dialogue 3 about travel."
      },
      {
        "type": "matching",
        "id": "unit25-m-3",
        "prompt": "Match the Dialogue 3 closing lines.",
        "pairs": [
          {
            "fijian": "Au lesu mai na sitoa",
            "english": "I'm returning from the store"
          },
          {
            "fijian": "Vinaka, au sa lako.",
            "english": "Thank you, I'm going."
          },
          {
            "fijian": "Io, vinaka.",
            "english": "Yes, thank you."
          },
          {
            "fijian": "Moce mada",
            "english": "Bye for now"
          },
          {
            "fijian": "Moce.",
            "english": "Bye."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "The dialogue ends politely."
      },
      {
        "type": "matching",
        "id": "unit25-m-4",
        "prompt": "Match the name dialogue lines.",
        "pairs": [
          {
            "fijian": "O cei beka na yacamu (ni)?",
            "english": "What's your name?"
          },
          {
            "fijian": "Na yacaqu o Meri.",
            "english": "My name is Mary."
          },
          {
            "fijian": "O yau o Pita.",
            "english": "I'm Peter."
          },
          {
            "fijian": "O cei beka na yacana?",
            "english": "What's his/her name?"
          },
          {
            "fijian": "Na yacana o Maikeli.",
            "english": "His name's Michael."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Asking and giving names."
      },
      {
        "type": "matching",
        "id": "unit25-m-5",
        "prompt": "Match the name dialogue lines.",
        "pairs": [
          {
            "fijian": "O cei?",
            "english": "Who?"
          },
          {
            "fijian": "O Maikeli.",
            "english": "Michael."
          },
          {
            "fijian": "Tukuna tale mada.",
            "english": "Say it again please."
          },
          {
            "fijian": "O Maikeli na yacana.",
            "english": "Michael is his name."
          },
          {
            "fijian": "Oi, vinaka.",
            "english": "Ok, thank you."
          },
          {
            "fijian": "Sega na leqa!",
            "english": "No problem!"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Name dialogue, second part."
      },
      {
        "type": "matching",
        "id": "unit25-m-6",
        "prompt": "Match the vocabulary.",
        "pairs": [
          {
            "fijian": "(ni) yadra!",
            "english": "good morning (literally 'wake up')"
          },
          {
            "fijian": "vakacava",
            "english": "how?"
          },
          {
            "fijian": "vakalailai",
            "english": "so-so, not too bad"
          },
          {
            "fijian": "vinaka",
            "english": "thank you"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Lesson 1 vocabulary."
      },
      {
        "type": "matching",
        "id": "unit25-m-7",
        "prompt": "Match the vocabulary.",
        "pairs": [
          {
            "fijian": "cei?",
            "english": "who?"
          },
          {
            "fijian": "na yaca",
            "english": "(the) name"
          },
          {
            "fijian": "yacana",
            "english": "his/her name"
          },
          {
            "fijian": "yacamu (ni)",
            "english": "your name (plural/formal)"
          },
          {
            "fijian": "yacaqu",
            "english": "my name"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Name vocabulary."
      },
      {
        "type": "matching",
        "id": "unit25-m-8",
        "prompt": "Match the vocabulary.",
        "pairs": [
          {
            "fijian": "tukuna",
            "english": "(to) say"
          },
          {
            "fijian": "tale",
            "english": "again"
          },
          {
            "fijian": "lesu",
            "english": "return"
          },
          {
            "fijian": "na sitoa",
            "english": "the shop (store)"
          },
          {
            "fijian": "sega na leqa",
            "english": "you're welcome (literally 'no problem')"
          },
          {
            "fijian": "beka",
            "english": "word indicating question (perhaps)"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "More vocabulary."
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-9",
        "prompt": "What does '(Ni) Yadra!' mean?",
        "choices": [
          "Good night",
          "Good morning (literally 'wake up')",
          "Thank you",
          "Goodbye"
        ],
        "answer": 1,
        "explanation": "Yadra means wake up.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-10",
        "prompt": "What is the reply to '(Ni) Yadra!'?",
        "choices": [
          "(Ni) Yadra vinaka!",
          "Sega na leqa!",
          "Moce mada",
          "Vakalailai"
        ],
        "answer": 0,
        "explanation": "The reply adds vinaka.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-11",
        "prompt": "What does 'Daumaka tiko!' mean?",
        "choices": [
          "So, so",
          "Bye",
          "No problem",
          "Good!"
        ],
        "answer": 3,
        "explanation": "Used as a positive answer to 'How are you?'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-12",
        "prompt": "What does 'Io, vakalailai.' mean?",
        "choices": [
          "Great",
          "Yes, thank you",
          "So, so",
          "Excellent"
        ],
        "answer": 2,
        "explanation": "vakalailai means so-so, not too bad.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-13",
        "prompt": "What does 'vakalailai' mean?",
        "choices": [
          "excellent",
          "so-so, not too bad",
          "again",
          "thank you"
        ],
        "answer": 1,
        "explanation": "A middling answer to 'How are you?'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-14",
        "prompt": "What does 'vakacava' mean?",
        "choices": [
          "how?",
          "where?",
          "who?",
          "what?"
        ],
        "answer": 0,
        "explanation": "Sa vakacava tiko? means 'How is it?'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-15",
        "prompt": "What does 'O (ni) lesu mai vei?' mean?",
        "choices": [
          "Where are you going?",
          "Who are you?",
          "What's your name?",
          "Where are you returning from?"
        ],
        "answer": 3,
        "explanation": "lesu means return.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-16",
        "prompt": "What does 'Au lako tiko i Nausori.' mean?",
        "choices": [
          "I'm returning from the store.",
          "I'm going to town.",
          "I'm going to Nausori.",
          "I'm Peter."
        ],
        "answer": 2,
        "explanation": "i is used with places.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-17",
        "prompt": "What does 'Au lesu mai na sitoa' mean?",
        "choices": [
          "I'm going to Nausori",
          "I'm returning from the store",
          "I'm going to work",
          "Michael is his name"
        ],
        "answer": 1,
        "explanation": "na sitoa is the shop.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-18",
        "prompt": "What does 'Vinaka, au sa lako.' mean?",
        "choices": [
          "Thank you, I'm going.",
          "Yes, thank you.",
          "Bye.",
          "Say it again."
        ],
        "answer": 0,
        "explanation": "sa lako: I'm going.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-19",
        "prompt": "What does 'O cei beka na yacamu (ni)?' mean?",
        "choices": [
          "What's his/her name?",
          "Who?",
          "Where are you going?",
          "What's your name?"
        ],
        "answer": 3,
        "explanation": "yacamu is your name.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-20",
        "prompt": "What does 'Na yacaqu o Meri.' mean?",
        "choices": [
          "His name's Michael.",
          "I'm Peter.",
          "My name is Mary.",
          "Who?"
        ],
        "answer": 2,
        "explanation": "yacaqu is my name.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-21",
        "prompt": "What does 'O yau o Pita.' mean?",
        "choices": [
          "My name is Mary.",
          "I'm Peter.",
          "His name's Michael.",
          "Who?"
        ],
        "answer": 1,
        "explanation": "O yau o + name introduces yourself.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-22",
        "prompt": "What does 'O cei beka na yacana?' mean?",
        "choices": [
          "What's his/her name?",
          "What's your name?",
          "Who?",
          "I'm Peter."
        ],
        "answer": 0,
        "explanation": "yacana is his/her name.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-23",
        "prompt": "What does 'Na yacana o Maikeli.' mean?",
        "choices": [
          "My name is Mary.",
          "I'm Peter.",
          "What's your name?",
          "His name's Michael."
        ],
        "answer": 3,
        "explanation": "yacana is his/her name.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-24",
        "prompt": "What does 'O cei?' mean?",
        "choices": [
          "What?",
          "Where?",
          "Who?",
          "Again"
        ],
        "answer": 2,
        "explanation": "cei means who.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-25",
        "prompt": "What does 'Tukuna tale mada.' mean?",
        "choices": [
          "Thank you.",
          "Say it again please.",
          "No problem!",
          "Who?"
        ],
        "answer": 1,
        "explanation": "tukuna is to say, tale is again.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-26",
        "prompt": "What does 'O Maikeli na yacana.' mean?",
        "choices": [
          "Michael is his name.",
          "His name's Michael.",
          "I'm Peter.",
          "Who?"
        ],
        "answer": 0,
        "explanation": "The order is reversed for emphasis.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-27",
        "prompt": "What does 'Sega na leqa!' mean?",
        "choices": [
          "Say it again",
          "Thank you",
          "Who?",
          "No problem!"
        ],
        "answer": 3,
        "explanation": "Literally 'no problem', meaning 'you're welcome'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-28",
        "prompt": "What does 'Oi, vinaka.' mean?",
        "choices": [
          "No problem!",
          "Say it again please.",
          "Ok, thank you.",
          "Who?"
        ],
        "answer": 2,
        "explanation": "oi means I see.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-29",
        "prompt": "What does 'beka' indicate?",
        "choices": [
          "a command",
          "a question (uncertainty, perhaps)",
          "the past tense",
          "a place"
        ],
        "answer": 1,
        "explanation": "beka is a word indicating question (uncertainty - perhaps).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-30",
        "prompt": "What does 'yacamu (ni)' mean?",
        "choices": [
          "your name (plural/formal)",
          "my name",
          "his/her name",
          "the name"
        ],
        "answer": 0,
        "explanation": "yacamu is your name.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-31",
        "prompt": "What does 'na yaca' mean?",
        "choices": [
          "who",
          "again",
          "the shop",
          "(the) name"
        ],
        "answer": 3,
        "explanation": "yaca is name.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-32",
        "prompt": "What does 'na sitoa' mean?",
        "choices": [
          "the name",
          "return",
          "the shop (store)",
          "town"
        ],
        "answer": 2,
        "explanation": "sitoa is shop.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-33",
        "prompt": "What does 'tukuna' mean?",
        "choices": [
          "return",
          "(to) say",
          "again",
          "who"
        ],
        "answer": 1,
        "explanation": "tukuna means to say.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-34",
        "prompt": "What does 'tale' mean?",
        "choices": [
          "again",
          "who",
          "say",
          "no"
        ],
        "answer": 0,
        "explanation": "tale means again.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-35",
        "prompt": "What does 'lesu' mean?",
        "choices": [
          "go",
          "say",
          "name",
          "return"
        ],
        "answer": 3,
        "explanation": "lesu means return.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-36",
        "prompt": "What does 'sega' mean in the vocabulary list?",
        "choices": [
          "yes",
          "who",
          "no, none",
          "thank you"
        ],
        "answer": 2,
        "explanation": "sega means no, none.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-37",
        "prompt": "In 'Au lako tiko i Nausori', what kind of word is 'i'?",
        "choices": [
          "a subject pronoun",
          "a preposition before the place",
          "a verb",
          "a noun"
        ],
        "answer": 1,
        "explanation": "Structure: pronoun + verb + tiko + preposition + noun.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-38",
        "prompt": "In the structure 'Au lesu mai na sitoa', which word is the subject pronoun?",
        "choices": [
          "Au",
          "lesu",
          "mai",
          "sitoa"
        ],
        "answer": 0,
        "explanation": "Au is the subject pronoun.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit25-m-39",
        "prompt": "How do you answer the question 'O cei?'",
        "choices": [
          "Sega na leqa",
          "Vinaka",
          "Tale mada",
          "O + the name (e.g. O Maikeli)"
        ],
        "answer": 3,
        "explanation": "The Who question is O cei? answered O + name.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit25-m-40",
        "prompt": "Type the Fijian for 'Who?'",
        "answer": "cei",
        "explanation": "cei means who.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit25-m-41",
        "prompt": "Type the Fijian for 'again'.",
        "answer": "tale",
        "explanation": "tale means again.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit25-m-42",
        "prompt": "Type the Fijian for 'my name'.",
        "answer": "yacaqu",
        "explanation": "yacaqu is my name.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit25-m-43",
        "prompt": "Type the Fijian for 'his/her name'.",
        "answer": "yacana",
        "explanation": "yacana is his/her name.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit25-m-44",
        "prompt": "Type the Fijian for 'return'.",
        "answer": "lesu",
        "explanation": "lesu means return.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit25-m-45",
        "prompt": "Type the Fijian for 'the shop (store)'.",
        "answer": "na sitoa",
        "explanation": "sitoa means shop.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit25-m-46",
        "prompt": "Build: 'I'm going to Nausori.'",
        "words": [
          "nausori",
          "mai",
          "lesu",
          "au",
          "lako",
          "tiko",
          "i"
        ],
        "answer": "Au lako tiko i Nausori",
        "explanation": "i is used with places.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit25-m-47",
        "prompt": "Build: 'I'm returning from the store.'",
        "words": [
          "sitoa",
          "tiko",
          "lako",
          "au",
          "lesu",
          "mai",
          "na"
        ],
        "answer": "Au lesu mai na sitoa",
        "explanation": "mai marks 'from'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit25-m-48",
        "prompt": "Build: 'What's your name?' (softened with beka)",
        "words": [
          "yacamu",
          "yacaqu",
          "yacana",
          "o",
          "cei",
          "beka",
          "na"
        ],
        "answer": "O cei beka na yacamu",
        "explanation": "beka softens the question.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit25-m-49",
        "prompt": "Build: 'No problem!'",
        "words": [
          "tale",
          "vinaka",
          "leqa",
          "sega",
          "na"
        ],
        "answer": "Sega na leqa",
        "explanation": "Also 'you're welcome'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit25-m-50",
        "prompt": "Build: 'Say it again please.'",
        "words": [
          "vinaka",
          "lesu",
          "mada",
          "tukuna",
          "tale"
        ],
        "answer": "Tukuna tale mada",
        "explanation": "mada softens the command.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit25-m-51",
        "prompt": "Oni la'i ___?",
        "translation": "Where are you going?",
        "answer": "vei",
        "explanation": "Activity 1B: the missing word is vei.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit25-m-52",
        "prompt": "Oni ___ vinaka tiko?",
        "translation": "How are you? (formal)",
        "answer": "bulabula",
        "explanation": "Activity 1B: Oni bulabula vinaka tiko?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit25-m-53",
        "prompt": "Au ___ cakacaka.",
        "translation": "I'm going to work.",
        "answer": "la'i",
        "explanation": "Activity 1B: Au la'i cakacaka.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit25-m-54",
        "prompt": "Io, au ___ vinaka tiko.",
        "translation": "Yes, I'm fine.",
        "answer": "bula",
        "explanation": "Activity 1B: Io, au bula vinaka tiko.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit25-m-55",
        "prompt": "O Maikeli na ___.",
        "translation": "Michael is his name.",
        "answer": "yacana",
        "explanation": "Activity B: yacana fills the blank.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit25-m-56",
        "prompt": "Tukuna ___ mada.",
        "translation": "Say it again please.",
        "answer": "tale",
        "explanation": "Activity B: tale fills the blank.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit25-m-57",
        "prompt": "E ___ na leqa.",
        "translation": "No problem.",
        "answer": "sega",
        "explanation": "Activity B: sega fills the blank.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit25-m-58",
        "prompt": "Sa ___.",
        "translation": "Good (thank you).",
        "answer": "vinaka",
        "explanation": "Activity B: vinaka fills the blank.",
        "sources": [
          "[14]"
        ]
      }
    ],
    "sessionSize": 10,
    "skills": [
      25
    ],
    "manualPages": "15-18"
  },
  "unit26": {
    "title": "What is this?",
    "description": "Asking and answering the names of common objects",
    "xp": 150,
    "note": "The demonstratives are qo (this, near the speaker), qori (that, near the person being spoken to) and ya (that, away from both). Common nouns, which are all nouns that are not names, are usually preceded by the article na, which means both 'the' and 'a/an'; use e dua na for 'one, not more' or 'an unknown one'. The word beka softens a question. (iTaukei Language Training Manual, Lesson 2)",
    "culture": [
      {
        "text": "Asking about the names of objects is vital for communication in second language learning, and knowing the names helps you understand the phrases or conversations people are engaged in.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 2"
      },
      {
        "text": "Use these questions when conversing or working with friends, relatives, guests and strangers, in social settings such as homes, markets and playgrounds.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 2"
      },
      {
        "text": "Knowing the name of an object can enable you to understand what is meant in a second-language sentence or phrase.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 2"
      }
    ],
    "exercises": [
      {
        "type": "dialogue",
        "id": "unit26-dialogue",
        "title": "What is this?",
        "prompt": "What is this?: pick each of your replies.",
        "turns": [
          {
            "speaker": "A",
            "fijian": "Na cava (beka) qo?",
            "english": "What is this? (near the speaker)"
          },
          {
            "speaker": "B",
            "fijian": "Oqori na peni.",
            "english": "That is a pen.",
            "choices": [
              "Oqori na peni.",
              "Oqo na rula.",
              "Ya na vale."
            ],
            "answer": 0
          },
          {
            "speaker": "A",
            "fijian": "Na cava (beka) qori?",
            "english": "What is that? (near the listener)"
          },
          {
            "speaker": "B",
            "fijian": "Oqo na rula.",
            "english": "This is a ruler.",
            "choices": [
              "Oqori na peni.",
              "Oqo na rula.",
              "Ya na vale."
            ],
            "answer": 1
          },
          {
            "speaker": "A",
            "fijian": "Na cava beka ya?",
            "english": "What is that (over there)"
          },
          {
            "speaker": "B",
            "fijian": "Ya na vale.",
            "english": "That is a house.",
            "choices": [
              "Oqo na rula.",
              "Oqori na peni.",
              "Ya na vale."
            ],
            "answer": 2
          },
          {
            "speaker": "A",
            "fijian": "Na ivola cava (beka) qo?",
            "english": "What book is this?"
          },
          {
            "speaker": "B",
            "fijian": "Oqori na ivolanivuli.",
            "english": "That is a school book.",
            "choices": [
              "Oqori na ivolanivuli.",
              "Oqori na peni.",
              "Ya na vale."
            ],
            "answer": 0
          },
          {
            "speaker": "A",
            "fijian": "Tukuna tale mada!",
            "english": "Say it again!"
          },
          {
            "speaker": "B",
            "fijian": "Na ivolanivuli.",
            "english": "A school book.",
            "choices": [
              "Oqo na rula.",
              "Na ivolanivuli.",
              "Ya na vale."
            ],
            "answer": 1
          },
          {
            "speaker": "A",
            "fijian": "Vosa mada vakamalua.",
            "english": "Please speak slowly."
          },
          {
            "speaker": "B",
            "fijian": "Na i-vola-ni-vuli.",
            "english": "A-school-book.",
            "choices": [
              "Oqori na peni.",
              "Oqo na rula.",
              "Na i-vola-ni-vuli."
            ],
            "answer": 2
          },
          {
            "speaker": "A",
            "fijian": "Vinaka na veivuke.",
            "english": "Thank you for your help."
          }
        ],
        "sources": [
          "[14]"
        ],
        "note": "Dialogue 1: qo is near the speaker, qori near the listener, ya over there (iTaukei Language Training Manual, p. 20)."
      },
      {
        "type": "matching",
        "id": "unit26-m-1",
        "prompt": "Match the demonstratives.",
        "pairs": [
          {
            "fijian": "qo (oqo)",
            "english": "this (near the speaker)"
          },
          {
            "fijian": "qori (oqori)",
            "english": "that (near the person being spoken to)"
          },
          {
            "fijian": "ya (oya)",
            "english": "that (away from both the speaker and the listener)"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Fijian has three demonstratives."
      },
      {
        "type": "matching",
        "id": "unit26-m-2",
        "prompt": "Match the vocabulary.",
        "pairs": [
          {
            "fijian": "na",
            "english": "the"
          },
          {
            "fijian": "ka",
            "english": "thing, object"
          },
          {
            "fijian": "cava",
            "english": "what"
          },
          {
            "fijian": "vosa",
            "english": "speak"
          },
          {
            "fijian": "vakamalua",
            "english": "slowly"
          },
          {
            "fijian": "na veivuke",
            "english": "the help"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Lesson 2 vocabulary."
      },
      {
        "type": "matching",
        "id": "unit26-m-3",
        "prompt": "Match the nouns.",
        "pairs": [
          {
            "fijian": "na ivola",
            "english": "the book"
          },
          {
            "fijian": "na rula",
            "english": "the ruler"
          },
          {
            "fijian": "na vale",
            "english": "the house"
          },
          {
            "fijian": "na ivolanivuli",
            "english": "the schoolbook (literally: the book of learning)"
          },
          {
            "fijian": "na peni",
            "english": "the pen"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Lesson 2 nouns."
      },
      {
        "type": "matching",
        "id": "unit26-m-4",
        "prompt": "Match the Dialogue 1 questions.",
        "pairs": [
          {
            "fijian": "Na cava (beka) qo?",
            "english": "What is this? (near the speaker)"
          },
          {
            "fijian": "Na cava (beka) qori?",
            "english": "What is that? (near the listener)"
          },
          {
            "fijian": "Na cava beka ya?",
            "english": "What is that (over there)"
          },
          {
            "fijian": "Na ivola cava (beka) qo?",
            "english": "What book is this?"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "The 'what' questions."
      },
      {
        "type": "matching",
        "id": "unit26-m-5",
        "prompt": "Match the Dialogue 1 answers.",
        "pairs": [
          {
            "fijian": "Oqori na peni.",
            "english": "That is a pen."
          },
          {
            "fijian": "Oqo na rula.",
            "english": "This is a ruler."
          },
          {
            "fijian": "Ya na vale.",
            "english": "That is a house."
          },
          {
            "fijian": "Oqori na ivolanivuli.",
            "english": "That is a school book."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "The answers name the object."
      },
      {
        "type": "matching",
        "id": "unit26-m-6",
        "prompt": "Match the Dialogue 1 requests.",
        "pairs": [
          {
            "fijian": "Tukuna tale mada!",
            "english": "Say it again!"
          },
          {
            "fijian": "Vosa mada vakamalua.",
            "english": "Please speak slowly."
          },
          {
            "fijian": "Vinaka na veivuke.",
            "english": "Thank you for your help."
          },
          {
            "fijian": "Na i-vola-ni-vuli.",
            "english": "A-school-book."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Polite requests in the classroom."
      },
      {
        "type": "matching",
        "id": "unit26-m-7",
        "prompt": "Match the Fijian to the English.",
        "pairs": [
          {
            "fijian": "na vale",
            "english": "a/the house, houses"
          },
          {
            "fijian": "na ivola",
            "english": "a/the book, books"
          },
          {
            "fijian": "e dua na ivola",
            "english": "one book"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "na is both 'the' and 'a/an'; e dua na is 'one, not more'."
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-8",
        "prompt": "What does 'qo' mean?",
        "choices": [
          "that (near the listener)",
          "this (near the speaker)",
          "that (far away)",
          "what"
        ],
        "answer": 1,
        "explanation": "qo is near the speaker.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-9",
        "prompt": "What does 'qori' mean?",
        "choices": [
          "that (near the person being spoken to)",
          "this (near the speaker)",
          "that (far from both)",
          "the"
        ],
        "answer": 0,
        "explanation": "qori is near the listener.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-10",
        "prompt": "What does 'ya' mean?",
        "choices": [
          "this",
          "that (near the listener)",
          "thing",
          "that (away from the speaker and the listener)"
        ],
        "answer": 3,
        "explanation": "ya is distant from both.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-11",
        "prompt": "Which demonstrative means 'this'?",
        "choices": [
          "qori",
          "ya",
          "qo",
          "na"
        ],
        "answer": 2,
        "explanation": "qo is this.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-12",
        "prompt": "Which demonstrative points to something near the listener?",
        "choices": [
          "qo",
          "qori",
          "ya",
          "cava"
        ],
        "answer": 1,
        "explanation": "qori is that (near the listener).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-13",
        "prompt": "Which demonstrative points to something far from both people?",
        "choices": [
          "ya",
          "qo",
          "qori",
          "na"
        ],
        "answer": 0,
        "explanation": "ya is over there.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-14",
        "prompt": "What does 'na cava qo?' mean?",
        "choices": [
          "what is that?",
          "who is that?",
          "where is it?",
          "what is this?"
        ],
        "answer": 3,
        "explanation": "qo is this.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-15",
        "prompt": "What does 'Na cava (beka) qo?' mean?",
        "choices": [
          "What is that? (near the listener)",
          "What book is this?",
          "What is this? (near the speaker)",
          "Who is this?"
        ],
        "answer": 2,
        "explanation": "qo is near the speaker.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-16",
        "prompt": "What does 'Na cava (beka) qori?' mean?",
        "choices": [
          "What is this?",
          "What is that? (near the listener)",
          "What is that (over there)",
          "Say it again"
        ],
        "answer": 1,
        "explanation": "qori is near the listener.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-17",
        "prompt": "What does 'Na cava beka ya?' mean?",
        "choices": [
          "What is that (over there)",
          "What is this?",
          "What book is this?",
          "What is that? (near the listener)"
        ],
        "answer": 0,
        "explanation": "ya is far from both.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-18",
        "prompt": "What does 'Na ivola cava (beka) qo?' mean?",
        "choices": [
          "What is this?",
          "Say it again",
          "Thank you for your help",
          "What book is this?"
        ],
        "answer": 3,
        "explanation": "cava follows the noun.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-19",
        "prompt": "What does 'Oqori na peni.' mean?",
        "choices": [
          "This is a ruler.",
          "That is a house.",
          "That is a pen.",
          "That is a school book."
        ],
        "answer": 2,
        "explanation": "peni is pen.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-20",
        "prompt": "What does 'Oqo na rula.' mean?",
        "choices": [
          "That is a pen.",
          "This is a ruler.",
          "That is a house.",
          "This is a pen."
        ],
        "answer": 1,
        "explanation": "rula is ruler.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-21",
        "prompt": "What does 'Ya na vale.' mean?",
        "choices": [
          "That is a house.",
          "That is a pen.",
          "This is a ruler.",
          "That is a school book."
        ],
        "answer": 0,
        "explanation": "vale is house.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-22",
        "prompt": "What does 'Oqori na ivolanivuli.' mean?",
        "choices": [
          "That is a pen.",
          "This is a ruler.",
          "That is a house.",
          "That is a school book."
        ],
        "answer": 3,
        "explanation": "ivolanivuli is school book.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-23",
        "prompt": "What is 'na ivolanivuli' literally?",
        "choices": [
          "the house of learning",
          "the pen of the school",
          "the book of learning",
          "the ruler"
        ],
        "answer": 2,
        "explanation": "A compound: i-vola-ni-vuli.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-24",
        "prompt": "What does 'Tukuna tale mada!' mean?",
        "choices": [
          "Please speak slowly.",
          "Say it again!",
          "Thank you for your help.",
          "What is this?"
        ],
        "answer": 1,
        "explanation": "tukuna tale = say again.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-25",
        "prompt": "What does 'Vosa mada vakamalua.' mean?",
        "choices": [
          "Please speak slowly.",
          "Say it again!",
          "Thank you for your help.",
          "What is that?"
        ],
        "answer": 0,
        "explanation": "vosa is speak, vakamalua is slowly.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-26",
        "prompt": "What does 'Vinaka na veivuke.' mean?",
        "choices": [
          "Please speak slowly.",
          "Say it again!",
          "What is this?",
          "Thank you for your help."
        ],
        "answer": 3,
        "explanation": "veivuke is the help.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-27",
        "prompt": "What does 'vosa' mean?",
        "choices": [
          "slowly",
          "again",
          "speak",
          "help"
        ],
        "answer": 2,
        "explanation": "vosa is speak.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-28",
        "prompt": "What does 'vakamalua' mean?",
        "choices": [
          "speak",
          "slowly",
          "help",
          "what"
        ],
        "answer": 1,
        "explanation": "vakamalua is slowly.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-29",
        "prompt": "What does 'ka' mean?",
        "choices": [
          "thing, object",
          "what",
          "the",
          "house"
        ],
        "answer": 0,
        "explanation": "ka is thing, object.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-30",
        "prompt": "What does 'cava' mean?",
        "choices": [
          "who",
          "where",
          "thing",
          "what"
        ],
        "answer": 3,
        "explanation": "cava is what.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-31",
        "prompt": "What does 'na veivuke' mean?",
        "choices": [
          "the book",
          "the house",
          "the help",
          "the ruler"
        ],
        "answer": 2,
        "explanation": "veivuke is help.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-32",
        "prompt": "What does 'na ivola' mean?",
        "choices": [
          "the ruler",
          "the book",
          "the house",
          "the pen"
        ],
        "answer": 1,
        "explanation": "ivola is book.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-33",
        "prompt": "What does 'na rula' mean?",
        "choices": [
          "the ruler",
          "the book",
          "the house",
          "the pen"
        ],
        "answer": 0,
        "explanation": "rula is ruler.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-34",
        "prompt": "What does 'na vale' mean?",
        "choices": [
          "the book",
          "the ruler",
          "the help",
          "the house"
        ],
        "answer": 3,
        "explanation": "vale is house.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-35",
        "prompt": "Which article usually precedes common nouns?",
        "choices": [
          "o",
          "e",
          "na",
          "ka"
        ],
        "answer": 2,
        "explanation": "Common nouns are usually preceded by the article na.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-36",
        "prompt": "What are 'common nouns'?",
        "choices": [
          "Only names of people",
          "All nouns which are not names",
          "Only names of places",
          "Only verbs"
        ],
        "answer": 1,
        "explanation": "They are the general words.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-37",
        "prompt": "Na means:",
        "choices": [
          "both 'the' and 'a/an'",
          "only 'the'",
          "only 'a/an'",
          "only 'this'"
        ],
        "answer": 0,
        "explanation": "The one article na is both definite and indefinite.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-38",
        "prompt": "What do you use for 'one, not more' or 'an unknown one'?",
        "choices": [
          "na only",
          "o",
          "qo",
          "e dua na"
        ],
        "answer": 3,
        "explanation": "If a/an means specifically one, use e dua na.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-39",
        "prompt": "What does 'e dua na vale' mean?",
        "choices": [
          "the house",
          "this house",
          "one house",
          "that house"
        ],
        "answer": 2,
        "explanation": "e dua na gives a specific 'one'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-40",
        "prompt": "In 'Na ivola cava beka qo?', where does 'cava' go in relation to the noun?",
        "choices": [
          "Before the noun",
          "After the noun (ivola)",
          "At the very end",
          "It is not used"
        ],
        "answer": 1,
        "explanation": "Structure: article + noun + cava + beka + demonstrative.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-41",
        "prompt": "What is the order of the 'what is this?' question?",
        "choices": [
          "Na cava beka qo",
          "Qo beka cava na",
          "Beka na qo cava",
          "Cava qo na beka"
        ],
        "answer": 0,
        "explanation": "Question word 'what' + softener + demonstrative.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-42",
        "prompt": "Which word is the 'softner' in the question?",
        "choices": [
          "na",
          "cava",
          "qo",
          "beka"
        ],
        "answer": 3,
        "explanation": "beka reduces the harshness of the question.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-43",
        "prompt": "Select the appropriate answer to 'Sa vakacava tiko?'",
        "choices": [
          "O Maciu",
          "Oqo na ivolanivuli",
          "Daumaka tiko",
          "Oqori na peni"
        ],
        "answer": 2,
        "explanation": "Practice 3D answers 'How are you?' with Daumaka tiko.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit26-m-44",
        "prompt": "Select the appropriate answer to 'O cei na yacana?'",
        "choices": [
          "Daumaka tiko",
          "O Maciu",
          "Oqo na ivolanivuli",
          "Oqori na peni"
        ],
        "answer": 1,
        "explanation": "The 'who' question is answered with o plus the name.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit26-m-45",
        "prompt": "Type the Fijian for 'speak'.",
        "answer": "vosa",
        "explanation": "vosa means speak.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit26-m-46",
        "prompt": "Type the Fijian for 'slowly'.",
        "answer": "vakamalua",
        "explanation": "vakamalua means slowly.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit26-m-47",
        "prompt": "Type the Fijian for 'what'.",
        "answer": "cava",
        "explanation": "cava means what.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit26-m-48",
        "prompt": "Type the Fijian for 'the house'.",
        "answer": "na vale",
        "explanation": "vale is house.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit26-m-49",
        "prompt": "Type the Fijian for 'the ruler'.",
        "answer": "na rula",
        "explanation": "rula is ruler.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit26-m-50",
        "prompt": "Type the Fijian for 'the book'.",
        "answer": "na ivola",
        "explanation": "ivola is book.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit26-m-51",
        "prompt": "Build: 'What book is this?'",
        "words": [
          "qo",
          "ya",
          "qori",
          "na",
          "ivola",
          "cava",
          "beka"
        ],
        "answer": "Na ivola cava beka qo",
        "explanation": "Practice 3C: unscrambled question.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit26-m-52",
        "prompt": "Build: 'One house.'",
        "words": [
          "ivola",
          "vale",
          "qo",
          "e",
          "dua",
          "na"
        ],
        "answer": "E dua na vale",
        "explanation": "Practice 3C: e dua na vale.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit26-m-53",
        "prompt": "Build: 'What is that? (near the listener)'",
        "words": [
          "qo",
          "qori",
          "ya",
          "na",
          "cava",
          "beka"
        ],
        "answer": "Na cava beka qori",
        "explanation": "Practice 3C: unscrambled question.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit26-m-54",
        "prompt": "Build: 'What is that (over there)?' (softened with beka)",
        "words": [
          "qo",
          "ya",
          "qori",
          "na",
          "cava",
          "beka"
        ],
        "answer": "Na cava beka ya",
        "explanation": "Practice 3C: unscrambled question.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit26-m-55",
        "prompt": "Build: 'Please speak slowly.'",
        "words": [
          "tale",
          "tukuna",
          "vakamalua",
          "vosa",
          "mada"
        ],
        "answer": "Vosa mada vakamalua",
        "explanation": "Practice 3C: unscrambled request.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit26-m-56",
        "prompt": "Na cava ___ qo?",
        "translation": "What (perhaps) is this?",
        "answer": "beka",
        "explanation": "Practice 3B: beka softens the question.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit26-m-57",
        "prompt": "Tukuna ___ mada.",
        "translation": "Say it again please.",
        "answer": "tale",
        "explanation": "Practice 3B: tale means again.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit26-m-58",
        "prompt": "___ mada vakamalua.",
        "translation": "Please speak slowly.",
        "answer": "Vosa",
        "explanation": "Practice 3B: vosa is speak.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit26-m-59",
        "prompt": "Vinaka na ___.",
        "translation": "Thank you for your help.",
        "answer": "veivuke",
        "explanation": "Practice 3B: veivuke is the help.",
        "sources": [
          "[14]"
        ]
      }
    ],
    "sessionSize": 10,
    "skills": [
      26
    ],
    "manualPages": "19-22"
  },
  "unit27": {
    "title": "Likes and Dislikes",
    "description": "Eating, drinking, wanting (via) and being full (mamau)",
    "xp": 150,
    "note": "Via 'want' is followed only by verbs (Au via kana, 'I want to eat'; Au via gunu, 'I'm thirsty'). Negatives use sega ni: Au sega ni via kana, 'I am not hungry'. When a noun is the object of 'want', vinakata is used (Au vinakata na ka qo, 'I want this thing'). Fijian answers to negative questions fit the structure of the question, so E a sega ni lako? is answered Io, e a sega ni lako. The word beka softens questions, like 'perhaps' or 'might be'. (iTaukei Language Training Manual, Lesson 3)",
    "culture": [
      {
        "text": "Mai kana! is a common expression throughout the Pacific, especially if you arrive at someone's home and they are already eating. It is considered impolite to eat in front of someone without inviting them to eat, and even people passing an open-sided house may hear 'Mai kana!'.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 3"
      },
      {
        "text": "The invitation is usually just a polite acknowledgement, so do not feel pressure to accept; the polite answer is 'Vinaka vakalevu.' Use discernment if you do accept.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 3"
      },
      {
        "text": "If you are asked whether you would like to eat or drink and you simply answer 'vinaka', in most cases that means 'No, thanks' and you won't get what is offered. If you want it, say 'Io,' followed by 'kerekere.'",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 3"
      },
      {
        "text": "Knowing the local names of foods and drinks is important because market vendors, shop owners and villagers may only know the local names.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 3"
      },
      {
        "text": "Expressing likes and dislikes is important to get the right services and preferences.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 3"
      }
    ],
    "exercises": [
      {
        "type": "dialogue",
        "id": "unit27-dialogue",
        "title": "Come and eat!",
        "prompt": "Come and eat!: pick each of your replies.",
        "turns": [
          {
            "speaker": "A",
            "fijian": "Lako mai, kana!"
          },
          {
            "speaker": "B",
            "fijian": "Vinaka vakalevu. Au sa mamau.",
            "english": "Thank you very much. I am full (satisfied).",
            "choices": [
              "Vinaka vakalevu. Au sa mamau.",
              "Au kana mai taoni.",
              "O sa mamau?"
            ],
            "answer": 0
          },
          {
            "speaker": "A",
            "fijian": "O kana mai vei?"
          },
          {
            "speaker": "B",
            "fijian": "Au kana mai taoni.",
            "choices": [
              "Au kana kari toa kei na raisi.",
              "Au kana mai taoni.",
              "Kana vakalevu."
            ],
            "answer": 1
          },
          {
            "speaker": "A",
            "fijian": "O kana cava?"
          },
          {
            "speaker": "B",
            "fijian": "Au kana kari toa kei na raisi.",
            "choices": [
              "Au kana mai taoni.",
              "Lako mai, mai gunu.",
              "Au kana kari toa kei na raisi."
            ],
            "answer": 2
          },
          {
            "speaker": "A",
            "fijian": "Oi vinaka!",
            "english": "Ok, thank you."
          }
        ],
        "sources": [
          "[14]"
        ],
        "note": "The manual prints this dialogue in Fijian only, so some lines have no English (iTaukei Language Training Manual, p. 23)."
      },
      {
        "type": "matching",
        "id": "unit27-m-1",
        "prompt": "Match the vocabulary.",
        "pairs": [
          {
            "fijian": "kana",
            "english": "eat"
          },
          {
            "fijian": "kakana",
            "english": "food"
          },
          {
            "fijian": "gunu",
            "english": "drink"
          },
          {
            "fijian": "via",
            "english": "to desire or wish, to want to"
          },
          {
            "fijian": "mamau",
            "english": "to be satisfied, full (food)"
          },
          {
            "fijian": "vei?",
            "english": "where? (question marker)"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Lesson 3 vocabulary."
      },
      {
        "type": "matching",
        "id": "unit27-m-2",
        "prompt": "Match the vocabulary.",
        "pairs": [
          {
            "fijian": "via gunu",
            "english": "to be thirsty; want to drink"
          },
          {
            "fijian": "oti",
            "english": "completed, accomplished, already"
          },
          {
            "fijian": "kana vinaka",
            "english": "tasty, good, appetizing, delicious"
          },
          {
            "fijian": "vinaka vakalevu",
            "english": "thanks a lot, thank you very much"
          },
          {
            "fijian": "sa oti toka qo",
            "english": "I have already eaten"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Lesson 3 vocabulary phrases."
      },
      {
        "type": "matching",
        "id": "unit27-m-3",
        "prompt": "Match the Fijian to the English.",
        "pairs": [
          {
            "fijian": "Au via kana",
            "english": "I want to eat"
          },
          {
            "fijian": "Au via gunu",
            "english": "I'm thirsty (I want to drink)"
          },
          {
            "fijian": "Au sega ni via kana",
            "english": "I am not hungry"
          },
          {
            "fijian": "Au sega ni via gunu",
            "english": "I am not thirsty"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Via 'want' is followed by verbs; sega ni makes it negative."
      },
      {
        "type": "matching",
        "id": "unit27-m-4",
        "prompt": "Match each question with its answer (dialogue).",
        "pairs": [
          {
            "fijian": "Lako mai, kana!",
            "english": "Vinaka vakalevu. Au sa mamau."
          },
          {
            "fijian": "O kana mai vei?",
            "english": "Au kana mai taoni."
          },
          {
            "fijian": "O kana cava?",
            "english": "Au kana kari toa kei na raisi."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Dialogue 1 pairs of lines."
      },
      {
        "type": "matching",
        "id": "unit27-m-5",
        "prompt": "Match each question with its answer (dialogue 2).",
        "pairs": [
          {
            "fijian": "Au via kana!",
            "english": "Lako mai, kana!"
          },
          {
            "fijian": "Au via gunu talega!",
            "english": "Lako mai, mai gunu."
          },
          {
            "fijian": "Kana vinaka dina na kakana!",
            "english": "Kana vakalevu."
          },
          {
            "fijian": "O sa mamau?",
            "english": "Io, vinaka."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Dialogue 2 pairs of lines."
      },
      {
        "type": "matching",
        "id": "unit27-m-6",
        "prompt": "Match the drill prompt (T) with the answer (S).",
        "pairs": [
          {
            "fijian": "O kana mai vei?",
            "english": "Au kana mai vale."
          },
          {
            "fijian": "Kana.",
            "english": "Sa oti toka qo."
          },
          {
            "fijian": "Kana vakalevu",
            "english": "Vinaka vakalevu. Au sa mamau."
          },
          {
            "fijian": "O sa mamau?",
            "english": "Io, vinaka! Kana vinaka dina na kakana."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Question-answer drill."
      },
      {
        "type": "matching",
        "id": "unit27-m-7",
        "prompt": "Match the spelling-exercise words.",
        "pairs": [
          {
            "fijian": "taubale",
            "english": "walk"
          },
          {
            "fijian": "dredre",
            "english": "laugh"
          },
          {
            "fijian": "sogota",
            "english": "to close"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Words glossed in the Lesson 3 practice."
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-8",
        "prompt": "What does 'Au via kana!' mean?",
        "choices": [
          "I want to drink!",
          "I want to eat!",
          "I am full.",
          "I am not hungry."
        ],
        "answer": 1,
        "explanation": "via means want to; kana means eat.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-9",
        "prompt": "What does 'Au via gunu!' mean?",
        "choices": [
          "I'm thirsty (I want to drink)!",
          "I want to eat!",
          "I have already eaten.",
          "I am full."
        ],
        "answer": 0,
        "explanation": "gunu is drink.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-10",
        "prompt": "What does 'via' mean?",
        "choices": [
          "to be full",
          "to eat",
          "to drink",
          "to desire or wish, to want to"
        ],
        "answer": 3,
        "explanation": "via is followed only by verbs.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-11",
        "prompt": "What does 'kana' mean?",
        "choices": [
          "food",
          "drink",
          "eat",
          "full"
        ],
        "answer": 2,
        "explanation": "kana is the verb eat.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-12",
        "prompt": "What does 'kakana' mean?",
        "choices": [
          "eat",
          "food",
          "drink",
          "full"
        ],
        "answer": 1,
        "explanation": "kakana is the noun food.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-13",
        "prompt": "What does 'gunu' mean?",
        "choices": [
          "drink",
          "eat",
          "food",
          "thirsty"
        ],
        "answer": 0,
        "explanation": "gunu is the verb drink.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-14",
        "prompt": "What does 'via gunu' mean?",
        "choices": [
          "to be full",
          "to eat",
          "to go",
          "to be thirsty; want to drink"
        ],
        "answer": 3,
        "explanation": "via gunu: thirsty.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-15",
        "prompt": "What does 'mamau' mean?",
        "choices": [
          "thirsty",
          "hungry",
          "to be satisfied, full (food)",
          "tasty"
        ],
        "answer": 2,
        "explanation": "mamau is full.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-16",
        "prompt": "What does 'Au sa mamau.' mean?",
        "choices": [
          "I am thirsty.",
          "I am full (satisfied).",
          "I want to eat.",
          "I am not hungry."
        ],
        "answer": 1,
        "explanation": "mamau is satisfied, full.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-17",
        "prompt": "What does 'O sa mamau?' ask?",
        "choices": [
          "Are you full (satisfied)?",
          "Are you thirsty?",
          "Where are you going?",
          "What are you eating?"
        ],
        "answer": 0,
        "explanation": "mamau is full.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-18",
        "prompt": "What does 'Kana vinaka' mean?",
        "choices": [
          "eat a lot",
          "I am full",
          "I have already eaten",
          "tasty, good, appetizing, delicious"
        ],
        "answer": 3,
        "explanation": "Kana vinaka (adj) is tasty.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-19",
        "prompt": "What does 'Vinaka vakalevu' mean?",
        "choices": [
          "it is delicious",
          "I am full",
          "thanks a lot, thank you very much",
          "I want to eat"
        ],
        "answer": 2,
        "explanation": "vakalevu adds 'a lot'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-20",
        "prompt": "What does 'Sa oti toka qo' mean?",
        "choices": [
          "I am thirsty",
          "I have already eaten",
          "I want to eat",
          "I am not hungry"
        ],
        "answer": 1,
        "explanation": "oti is completed.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-21",
        "prompt": "What does 'oti' mean?",
        "choices": [
          "completed, accomplished, already",
          "to want",
          "to eat",
          "food"
        ],
        "answer": 0,
        "explanation": "oti is completed.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-22",
        "prompt": "What does 'Vei?' mean?",
        "choices": [
          "who?",
          "what?",
          "when?",
          "where? (question marker)"
        ],
        "answer": 3,
        "explanation": "vei is a question marker.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-23",
        "prompt": "What is the polite answer to 'Mai kana!'?",
        "choices": [
          "Sega.",
          "Kerekere.",
          "Vinaka vakalevu.",
          "Moce mada."
        ],
        "answer": 2,
        "explanation": "The culture note gives Vinaka vakalevu.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-24",
        "prompt": "If you reply only 'vinaka' to an offer of food or drink, it is usually understood as:",
        "choices": [
          "Yes, please",
          "No, thanks",
          "Maybe",
          "Thank you very much, I'll have it"
        ],
        "answer": 1,
        "explanation": "If you want it, say 'Io' followed by 'kerekere'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-25",
        "prompt": "How do you say you do want what is offered?",
        "choices": [
          "Io, followed by kerekere",
          "Vinaka only",
          "Sega",
          "Moce"
        ],
        "answer": 0,
        "explanation": "The manual says to say Io, then kerekere.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-26",
        "prompt": "Why is 'Mai kana!' said?",
        "choices": [
          "It means goodbye",
          "It means 'I'm hungry'",
          "It is only said in church",
          "It is a polite invitation to eat, especially if you arrive while people are eating"
        ],
        "answer": 3,
        "explanation": "It is considered impolite to eat in front of someone without inviting them.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-27",
        "prompt": "Which verb is used when the object of 'want' is a noun?",
        "choices": [
          "via",
          "kana",
          "vinakata",
          "gunu"
        ],
        "answer": 2,
        "explanation": "Au vinakata na ka qo, 'I want this thing'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-28",
        "prompt": "What does 'Au vinakata na ka qo' mean?",
        "choices": [
          "I want to eat",
          "I want this thing",
          "I am thirsty",
          "I have already eaten"
        ],
        "answer": 1,
        "explanation": "vinakata is used with nouns.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-29",
        "prompt": "'Via' want is followed only by:",
        "choices": [
          "verbs",
          "nouns",
          "adjectives",
          "names"
        ],
        "answer": 0,
        "explanation": "A noun object needs vinakata.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-30",
        "prompt": "What does 'Au sega ni via kana' mean?",
        "choices": [
          "I am full",
          "I want to eat",
          "I have eaten",
          "I am not hungry"
        ],
        "answer": 3,
        "explanation": "sega ni makes via negative.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-31",
        "prompt": "What does 'Au sega ni via gunu' mean?",
        "choices": [
          "I want to drink",
          "I am hungry",
          "I am not thirsty",
          "I am full"
        ],
        "answer": 2,
        "explanation": "sega is no, not.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-32",
        "prompt": "How is a negative formed with 'via'?",
        "choices": [
          "Au + via + sega ni + verb",
          "Au + sega ni + via + verb",
          "Sega + au + via",
          "Au + via + verb + sega"
        ],
        "answer": 1,
        "explanation": "The subject is followed by sega ni and then via.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-33",
        "prompt": "How does the Fijian answer to a negative question differ from English?",
        "choices": [
          "It fits the structure of the question",
          "It fits the sense of the question",
          "It is always 'sega'",
          "It is always 'vinaka'"
        ],
        "answer": 0,
        "explanation": "The English answer fits the sense; the Fijian answer fits the structure.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-34",
        "prompt": "What does 'E a sega ni lako?' mean?",
        "choices": [
          "Will he go?",
          "Where is he going?",
          "He went.",
          "Didn't he go?"
        ],
        "answer": 3,
        "explanation": "A negative question.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-35",
        "prompt": "How is 'Didn't he go?' answered 'No, he didn't' in Fijian?",
        "choices": [
          "Sega, e a sega ni lako.",
          "Io, e lako.",
          "Io, e a sega ni lako.",
          "Sega ni."
        ],
        "answer": 2,
        "explanation": "Fijian answers fit the structure, so 'Io' is used.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-36",
        "prompt": "What does 'beka' do in a question?",
        "choices": [
          "It makes the question negative",
          "It reduces the harshness of the question",
          "It marks the past tense",
          "It means 'where'"
        ],
        "answer": 1,
        "explanation": "The nearest meaning is 'perhaps' or 'might be'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-37",
        "prompt": "Where does 'beka' fall in a question?",
        "choices": [
          "Immediately after the question words",
          "At the end of the sentence",
          "Before the verb 'kana'",
          "Before the noun"
        ],
        "answer": 0,
        "explanation": "'Beka' immediately falls after the question words or interrogative pronouns.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-38",
        "prompt": "What does 'Kana vinaka dina na kakana!' mean?",
        "choices": [
          "I have already eaten.",
          "I want to eat!",
          "Where are you eating?",
          "The food is really delicious!"
        ],
        "answer": 3,
        "explanation": "kana vinaka is tasty; dina is really.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-39",
        "prompt": "Which word is 'walk' in the spelling list?",
        "choices": [
          "dredre",
          "sogota",
          "taubale",
          "tucake"
        ],
        "answer": 2,
        "explanation": "Taubale (walk).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-40",
        "prompt": "Which word is 'laugh'?",
        "choices": [
          "taubale",
          "dredre",
          "sogota",
          "vakalevu"
        ],
        "answer": 1,
        "explanation": "dredre (laugh).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-41",
        "prompt": "Which word is 'to close'?",
        "choices": [
          "sogota",
          "taubale",
          "dredre",
          "mamau"
        ],
        "answer": 0,
        "explanation": "sogota (to close).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit27-m-42",
        "prompt": "What does 'Lako mai, mai gunu.' invite someone to do?",
        "choices": [
          "Come and eat",
          "Go home",
          "Say it again",
          "Come and drink"
        ],
        "answer": 3,
        "explanation": "gunu is drink.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit27-m-43",
        "prompt": "Type the Fijian for 'eat'.",
        "answer": "kana",
        "explanation": "kana is eat.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit27-m-44",
        "prompt": "Type the Fijian for 'drink'.",
        "answer": "gunu",
        "explanation": "gunu is drink.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit27-m-45",
        "prompt": "Type the Fijian for 'food'.",
        "answer": "kakana",
        "explanation": "kakana is food.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit27-m-46",
        "prompt": "Type the Fijian for 'to be full (satisfied)'.",
        "answer": "mamau",
        "explanation": "mamau is full.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit27-m-47",
        "prompt": "Type the Fijian for 'thank you very much'.",
        "answer": "vinaka vakalevu",
        "explanation": "Vinaka vakalevu.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit27-m-48",
        "prompt": "Type the Fijian for 'I want to eat'.",
        "answer": "Au via kana",
        "explanation": "via is want to.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit27-m-49",
        "prompt": "Build: 'I want to drink.'",
        "words": [
          "mamau",
          "kana",
          "gunu",
          "au",
          "via"
        ],
        "answer": "Au via gunu",
        "explanation": "via + verb.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit27-m-50",
        "prompt": "Build: 'I am not hungry.'",
        "words": [
          "kana",
          "sa",
          "gunu",
          "au",
          "sega",
          "ni",
          "via"
        ],
        "answer": "Au sega ni via kana",
        "explanation": "sega ni via.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit27-m-51",
        "prompt": "Build: 'I have already eaten.'",
        "words": [
          "kana",
          "qo",
          "au",
          "sa",
          "oti",
          "toka"
        ],
        "answer": "Sa oti toka qo",
        "explanation": "oti is completed.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit27-m-52",
        "prompt": "Build: 'I want this thing.'",
        "words": [
          "qo",
          "cava",
          "via",
          "au",
          "vinakata",
          "na",
          "ka"
        ],
        "answer": "Au vinakata na ka qo",
        "explanation": "vinakata for noun objects.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit27-m-53",
        "prompt": "Au ___ kana!",
        "translation": "I want to eat!",
        "answer": "via",
        "explanation": "via means want to.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit27-m-54",
        "prompt": "Au sega ni ___ gunu.",
        "translation": "I am not thirsty.",
        "answer": "via",
        "explanation": "sega ni via + verb.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit27-m-55",
        "prompt": "Vinaka ___.",
        "translation": "Thank you very much.",
        "answer": "vakalevu",
        "explanation": "vakalevu adds 'a lot'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit27-m-56",
        "prompt": "Au sa ___.",
        "translation": "I am full (satisfied).",
        "answer": "mamau",
        "explanation": "mamau is full.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit27-m-57",
        "prompt": "Au ___ na ka qo.",
        "translation": "I want this thing.",
        "answer": "vinakata",
        "explanation": "vinakata is used when a noun is the object of 'want'.",
        "sources": [
          "[14]"
        ]
      }
    ],
    "sessionSize": 10,
    "skills": [
      27
    ],
    "manualPages": "23-27"
  },
  "unit28": {
    "title": "Where are you going?",
    "description": "Asking and telling where you are going, plus common places",
    "xp": 150,
    "note": "Vei is an interrogative meaning 'where?' (O lako i vei? or O lai vei? 'Where are you going?'; O tiko mai vei? 'Where do you live?'; O lesu mai vei? 'Where have you returned from?'). Lai is a contraction of 'lako ki' (go to). Proper nouns, including names of people and places, independent pronouns and the word for 'who', are usually preceded by the article o (O Viti, O iko, O cei?). (iTaukei Language Training Manual, Lesson 4)",
    "culture": [
      {
        "text": "Use these questions when being asked where you are going or coming from, or when you ask someone else; they are used in villages, towns, markets and shops.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 4"
      },
      {
        "text": "Knowing the names of places lets you ask about whereabouts in villages and towns, even though you cannot yet converse fluently in the local dialect.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 4"
      },
      {
        "text": "The word mokusiga means 'killing time', to do nothing in particular.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 4"
      }
    ],
    "exercises": [
      {
        "type": "dialogue",
        "id": "unit28-dialogue",
        "title": "Where are you going?",
        "prompt": "Where are you going?: pick each of your replies.",
        "turns": [
          {
            "speaker": "A",
            "fijian": "O (ni) lai vei?",
            "english": "Where are you going?"
          },
          {
            "speaker": "B",
            "fijian": "Au la'i cakacaka. O iko (kemuni)?",
            "english": "I'm going to work. And you?",
            "choices": [
              "Au la'i cakacaka. O iko (kemuni)?",
              "Sa donu!",
              "Io, moce."
            ],
            "answer": 0
          },
          {
            "speaker": "A",
            "fijian": "Au se lako mada va qo!"
          },
          {
            "speaker": "B",
            "fijian": "Au sa liu",
            "english": "I'm going first (taking the lead).",
            "choices": [
              "Au la'i cakacaka. O iko (kemuni)?",
              "Au sa liu",
              "O (ni) lai vei?"
            ],
            "answer": 1
          },
          {
            "speaker": "A",
            "fijian": "Oi, au na muri yani."
          },
          {
            "speaker": "B",
            "fijian": "Sa donu!",
            "english": "Ok!",
            "choices": [
              "O (ni) lai vei?",
              "Au la'i cakacaka. O iko (kemuni)?",
              "Sa donu!"
            ],
            "answer": 2
          },
          {
            "speaker": "A",
            "fijian": "Moce mada!",
            "english": "Bye."
          },
          {
            "speaker": "B",
            "fijian": "Io, moce.",
            "english": "Ok, bye!",
            "choices": [
              "Io, moce.",
              "Au sa liu",
              "O (ni) lai vei?"
            ],
            "answer": 0
          }
        ],
        "sources": [
          "[14]"
        ],
        "note": "The manual prints this dialogue in Fijian only, so some lines have no English (iTaukei Language Training Manual, p. 28)."
      },
      {
        "type": "matching",
        "id": "unit28-m-1",
        "prompt": "Match the places you can go.",
        "pairs": [
          {
            "fijian": "Au la'i na makete",
            "english": "I'm going to the market."
          },
          {
            "fijian": "Au la'i na sitoa",
            "english": "I'm going to the store (shop)"
          },
          {
            "fijian": "Au la'i na koro",
            "english": "I'm going to the village."
          },
          {
            "fijian": "Au la'i na positovesi",
            "english": "I'm going to the post office."
          },
          {
            "fijian": "Au la'i valenibula",
            "english": "I'm going to the hospital."
          },
          {
            "fijian": "Au la'i na valenisoqo",
            "english": "I'm going to the community hall"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "These are the sentences in Lesson 4."
      },
      {
        "type": "matching",
        "id": "unit28-m-2",
        "prompt": "Match the places.",
        "pairs": [
          {
            "fijian": "koro",
            "english": "village"
          },
          {
            "fijian": "koronivuli",
            "english": "school"
          },
          {
            "fijian": "baqe",
            "english": "bank"
          },
          {
            "fijian": "waqa",
            "english": "boat"
          },
          {
            "fijian": "positovesi",
            "english": "post office"
          },
          {
            "fijian": "gaunisala",
            "english": "road"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Places for the question 'where's the...?'."
      },
      {
        "type": "matching",
        "id": "unit28-m-3",
        "prompt": "Match the vocabulary.",
        "pairs": [
          {
            "fijian": "cakacaka",
            "english": "work, action, occupation; to work, operate, do"
          },
          {
            "fijian": "cava",
            "english": "what?"
          },
          {
            "fijian": "cakava",
            "english": "to do, make, perform"
          },
          {
            "fijian": "liu",
            "english": "to go first, take the lead"
          },
          {
            "fijian": "muri yani",
            "english": "to go (follow) later"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Lesson 4 vocabulary."
      },
      {
        "type": "matching",
        "id": "unit28-m-4",
        "prompt": "Match the vocabulary.",
        "pairs": [
          {
            "fijian": "osooso",
            "english": "busy"
          },
          {
            "fijian": "va qo",
            "english": "over here (the side where you are)"
          },
          {
            "fijian": "mokusiga",
            "english": "'killing time' - to do nothing in particular"
          },
          {
            "fijian": "lai",
            "english": "contraction of 'lako ki', go to"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Lesson 4 vocabulary."
      },
      {
        "type": "matching",
        "id": "unit28-m-5",
        "prompt": "Match the words with the meanings (Practice 5B).",
        "pairs": [
          {
            "fijian": "cakacaka",
            "english": "work, job"
          },
          {
            "fijian": "muri yani",
            "english": "to go (follow later)"
          },
          {
            "fijian": "osooso",
            "english": "busy"
          },
          {
            "fijian": "liu",
            "english": "taking the lead"
          },
          {
            "fijian": "baqe",
            "english": "bank"
          },
          {
            "fijian": "positovesi",
            "english": "post office"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "The manual's own matching exercise."
      },
      {
        "type": "matching",
        "id": "unit28-m-6",
        "prompt": "Match the questions with the answers (Dialogue).",
        "pairs": [
          {
            "fijian": "O (ni) lai vei?",
            "english": "Au la'i cakacaka. O iko (kemuni)?"
          },
          {
            "fijian": "Au se lako mada va qo!",
            "english": "Au sa liu"
          },
          {
            "fijian": "Oi, au na muri yani.",
            "english": "Sa donu!"
          },
          {
            "fijian": "Moce mada!",
            "english": "Io, moce."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Dialogue 1 pairs."
      },
      {
        "type": "matching",
        "id": "unit28-m-7",
        "prompt": "Match the 'where' questions.",
        "pairs": [
          {
            "fijian": "O tiko mai vei?",
            "english": "Where do you live?"
          },
          {
            "fijian": "O lako i vei?",
            "english": "Where are you going?"
          },
          {
            "fijian": "O lai vei?",
            "english": "Where are you going? (contracted)"
          },
          {
            "fijian": "O lesu mai vei?",
            "english": "Where have you returned/come back from?"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "All use the question marker vei."
      },
      {
        "type": "matching",
        "id": "unit28-m-8",
        "prompt": "Match the proper nouns.",
        "pairs": [
          {
            "fijian": "O Viti",
            "english": "Fiji"
          },
          {
            "fijian": "O iko",
            "english": "you (singular)"
          },
          {
            "fijian": "O cei?",
            "english": "Who?"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Proper nouns are preceded by o."
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-9",
        "prompt": "What does 'O (ni) lai vei?' mean?",
        "choices": [
          "Where do you live?",
          "Where are you going?",
          "Who are you?",
          "What is this?"
        ],
        "answer": 1,
        "explanation": "vei is where.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-10",
        "prompt": "What does 'Au la'i cakacaka' mean?",
        "choices": [
          "I'm going to work",
          "I'm going to town",
          "I'm going to the market",
          "I'm busy"
        ],
        "answer": 0,
        "explanation": "cakacaka is work.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-11",
        "prompt": "What does 'Au la'i na makete' mean?",
        "choices": [
          "I'm going to the village.",
          "I'm going to the store.",
          "I'm going to the post office.",
          "I'm going to the market."
        ],
        "answer": 3,
        "explanation": "makete is market.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-12",
        "prompt": "What does 'Au la'i na sitoa' mean?",
        "choices": [
          "I'm going to the market.",
          "I'm going to the village.",
          "I'm going to the store (shop)",
          "I'm going to the hospital."
        ],
        "answer": 2,
        "explanation": "sitoa is shop.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-13",
        "prompt": "What does 'Au la'i na koro' mean?",
        "choices": [
          "I'm going to the market.",
          "I'm going to the village.",
          "I'm going to the hospital.",
          "I'm going to the bank."
        ],
        "answer": 1,
        "explanation": "koro is village.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-14",
        "prompt": "What does 'Au la'i na positovesi' mean?",
        "choices": [
          "I'm going to the post office.",
          "I'm going to the village.",
          "I'm going to the market.",
          "I'm going to the hospital."
        ],
        "answer": 0,
        "explanation": "positovesi is post office.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-15",
        "prompt": "What does 'Au la'i valenibula' mean?",
        "choices": [
          "I'm going to the community hall",
          "I'm going to the market.",
          "I'm going to the village.",
          "I'm going to the hospital."
        ],
        "answer": 3,
        "explanation": "valenibula is hospital.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-16",
        "prompt": "What does 'Au la'i na valenisoqo' mean?",
        "choices": [
          "I'm going to the hospital.",
          "I'm going to the village.",
          "I'm going to the community hall",
          "I'm going to work"
        ],
        "answer": 2,
        "explanation": "valenisoqo is community hall.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-17",
        "prompt": "What is the Fijian for 'hospital'?",
        "choices": [
          "valenisoqo",
          "valenibula",
          "positovesi",
          "koronivuli"
        ],
        "answer": 1,
        "explanation": "valenibula is hospital.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-18",
        "prompt": "What is the Fijian for 'community hall'?",
        "choices": [
          "valenisoqo",
          "valenibula",
          "koronivuli",
          "makete"
        ],
        "answer": 0,
        "explanation": "valenisoqo is community hall.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-19",
        "prompt": "What is the Fijian for 'market'?",
        "choices": [
          "sitoa",
          "koro",
          "baqe",
          "makete"
        ],
        "answer": 3,
        "explanation": "makete is market.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-20",
        "prompt": "What does 'koronivuli' mean?",
        "choices": [
          "village",
          "bank",
          "school",
          "hospital"
        ],
        "answer": 2,
        "explanation": "koronivuli is school.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-21",
        "prompt": "What does 'baqe' mean?",
        "choices": [
          "boat",
          "bank",
          "road",
          "school"
        ],
        "answer": 1,
        "explanation": "baqe is bank.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-22",
        "prompt": "What does 'waqa' mean?",
        "choices": [
          "boat",
          "bank",
          "road",
          "village"
        ],
        "answer": 0,
        "explanation": "waqa is boat.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-23",
        "prompt": "What does 'gaunisala' mean?",
        "choices": [
          "boat",
          "bank",
          "village",
          "road"
        ],
        "answer": 3,
        "explanation": "gaunisala is road.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-24",
        "prompt": "What does 'cakacaka' mean?",
        "choices": [
          "busy",
          "to do nothing",
          "work, action, occupation",
          "to go first"
        ],
        "answer": 2,
        "explanation": "cakacaka is work.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-25",
        "prompt": "What does 'cakava' mean?",
        "choices": [
          "to go first",
          "to do, make, perform",
          "busy",
          "what"
        ],
        "answer": 1,
        "explanation": "cakava is a verb.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-26",
        "prompt": "What does 'liu' mean?",
        "choices": [
          "to go first, take the lead",
          "to follow later",
          "busy",
          "over here"
        ],
        "answer": 0,
        "explanation": "liu is to lead.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-27",
        "prompt": "What does 'muri yani' mean?",
        "choices": [
          "to go first",
          "busy",
          "bank",
          "to go (follow) later"
        ],
        "answer": 3,
        "explanation": "muri yani is to follow later.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-28",
        "prompt": "What does 'osooso' mean?",
        "choices": [
          "slow",
          "work",
          "busy",
          "bank"
        ],
        "answer": 2,
        "explanation": "osooso is busy.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-29",
        "prompt": "What does 'va qo' mean?",
        "choices": [
          "over there",
          "over here (the side where you are)",
          "what",
          "school"
        ],
        "answer": 1,
        "explanation": "va qo is over here.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-30",
        "prompt": "What does 'mokusiga' mean?",
        "choices": [
          "'killing time' - to do nothing in particular",
          "busy",
          "to go first",
          "to work"
        ],
        "answer": 0,
        "explanation": "mokusiga is killing time.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-31",
        "prompt": "What is 'lai' a contraction of?",
        "choices": [
          "lako mai",
          "lesu mai",
          "la'i cakacaka",
          "lako ki, 'go to'"
        ],
        "answer": 3,
        "explanation": "Lai is a contraction of 'lako ki' go to.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-32",
        "prompt": "What does 'O tiko mai vei?' mean?",
        "choices": [
          "Where are you going?",
          "Who are you?",
          "Where do you live?",
          "What is this?"
        ],
        "answer": 2,
        "explanation": "Literally, 'You live where?'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-33",
        "prompt": "What does 'O lesu mai vei?' mean?",
        "choices": [
          "Where do you live?",
          "Where have you returned/come back from?",
          "Where are you going?",
          "Who is going?"
        ],
        "answer": 1,
        "explanation": "lesu is return.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-34",
        "prompt": "What is the pattern for 'Please, where's the ...?'",
        "choices": [
          "E (I) vei beka na ...?",
          "O cei beka na ...?",
          "Na cava beka ...?",
          "Au la'i na ..."
        ],
        "answer": 0,
        "explanation": "E (I) vei beka na.......?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-35",
        "prompt": "What is the pattern for 'Please, where's [a person's name]?'",
        "choices": [
          "Na cava beka o (name)?",
          "Au la'i o (name)",
          "O cei beka na (name)?",
          "E (I) vei beka o (name)?"
        ],
        "answer": 3,
        "explanation": "For people the article is o.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-36",
        "prompt": "Which article usually precedes proper nouns?",
        "choices": [
          "na",
          "e",
          "o",
          "i"
        ],
        "answer": 2,
        "explanation": "Proper nouns are usually preceded by the article o.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-37",
        "prompt": "What does 'O Viti' mean?",
        "choices": [
          "Pita",
          "Fiji",
          "Suva",
          "you"
        ],
        "answer": 1,
        "explanation": "Viti is Fiji.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-38",
        "prompt": "What does 'O iko' mean?",
        "choices": [
          "you (singular)",
          "Fiji",
          "who",
          "I"
        ],
        "answer": 0,
        "explanation": "independent pronouns take o.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-39",
        "prompt": "What does 'O cei?' mean?",
        "choices": [
          "What?",
          "Where?",
          "You",
          "Who?"
        ],
        "answer": 3,
        "explanation": "cei is who.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-40",
        "prompt": "What does the word 'sega' do in 'Sega'?",
        "choices": [
          "It means where",
          "It means yes",
          "It means no",
          "It means busy"
        ],
        "answer": 2,
        "explanation": "sega is no.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit28-m-41",
        "prompt": "In the Bible language, the proper noun article 'o' becomes:",
        "choices": [
          "na",
          "ko",
          "i",
          "e"
        ],
        "answer": 1,
        "explanation": "The manual says 'o' (or in the Bible language 'ko').",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit28-m-42",
        "prompt": "Type the Fijian for 'village'.",
        "answer": "koro",
        "explanation": "koro is village.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit28-m-43",
        "prompt": "Type the Fijian for 'bank'.",
        "answer": "baqe",
        "explanation": "baqe is bank.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit28-m-44",
        "prompt": "Type the Fijian for 'boat'.",
        "answer": "waqa",
        "explanation": "waqa is boat.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit28-m-45",
        "prompt": "Type the Fijian for 'road'.",
        "answer": "gaunisala",
        "explanation": "gaunisala is road.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit28-m-46",
        "prompt": "Type the Fijian for 'busy'.",
        "answer": "osooso",
        "explanation": "osooso is busy.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit28-m-47",
        "prompt": "Type the Fijian for 'work'.",
        "answer": "cakacaka",
        "explanation": "cakacaka is work.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit28-m-48",
        "prompt": "Type the Fijian for 'post office'.",
        "answer": "positovesi",
        "explanation": "positovesi is post office.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit28-m-49",
        "prompt": "Build: 'I'm going to the market.'",
        "words": [
          "koro",
          "makete",
          "vei",
          "au",
          "la'i",
          "na"
        ],
        "answer": "Au la'i na makete",
        "explanation": "makete is market.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit28-m-50",
        "prompt": "Build: 'I'm going to the village.'",
        "words": [
          "makete",
          "koro",
          "sitoa",
          "au",
          "la'i",
          "na"
        ],
        "answer": "Au la'i na koro",
        "explanation": "koro is village.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit28-m-51",
        "prompt": "Build: 'I'm going to work.'",
        "words": [
          "na",
          "osooso",
          "cakacaka",
          "au",
          "la'i"
        ],
        "answer": "Au la'i cakacaka",
        "explanation": "cakacaka is work.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit28-m-52",
        "prompt": "Build: 'I'm going first (taking the lead).'",
        "words": [
          "yani",
          "muri",
          "liu",
          "au",
          "sa"
        ],
        "answer": "Au sa liu",
        "explanation": "liu is to lead.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit28-m-53",
        "prompt": "Build: 'I will follow later.'",
        "words": [
          "liu",
          "yani",
          "sa",
          "au",
          "na",
          "muri"
        ],
        "answer": "Au na muri yani",
        "explanation": "muri yani is to follow later.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit28-m-54",
        "prompt": "Build: 'Where have you returned from?'",
        "words": [
          "lako",
          "vei",
          "tiko",
          "o",
          "lesu",
          "mai"
        ],
        "answer": "O lesu mai vei",
        "explanation": "vei is where.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit28-m-55",
        "prompt": "Build: 'I'm going over here, please.'",
        "words": [
          "qo",
          "liu",
          "muri",
          "au",
          "lako",
          "mada",
          "va"
        ],
        "answer": "Au lako mada va qo",
        "explanation": "va qo is over here.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit28-m-56",
        "prompt": "O (ni) la'i ___?",
        "translation": "Where are you going?",
        "answer": "vei",
        "explanation": "vei is where.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit28-m-57",
        "prompt": "Au la'i na ___.",
        "translation": "I'm going to the village.",
        "answer": "koro",
        "explanation": "koro is village.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit28-m-58",
        "prompt": "Au la'i ___.",
        "translation": "I'm going to the hospital.",
        "answer": "valenibula",
        "explanation": "valenibula is hospital.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit28-m-59",
        "prompt": "O tiko mai ___?",
        "translation": "Where do you live?",
        "answer": "vei",
        "explanation": "vei is where.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit28-m-60",
        "prompt": "Au na ___ yani.",
        "translation": "I will follow later.",
        "answer": "muri",
        "explanation": "muri yani is to follow later.",
        "sources": [
          "[14]"
        ]
      }
    ],
    "sessionSize": 10,
    "skills": [
      28
    ],
    "manualPages": "28-32"
  },
  "unit29": {
    "title": "Talking about my family",
    "description": "Family words, possessive suffixes qu, mu, na and asking about names of relatives",
    "xp": 150,
    "note": "Family words take possessive suffixes: -qu (my), -mu (your), -na (his/her), e.g. taciqu, tamamu, yacana. Taci-na is a younger sibling of the same sex, tuaka-na an older sibling of the same sex, and gane-na a sibling of the opposite sex (a male saying ganequ means 'my sister', a female means 'my brother'). The pattern for a relative's name is Na yaca i tamaqu o William, using the possessive marker i and the proper noun article o. (iTaukei Language Training Manual, Lesson 5)",
    "culture": [
      {
        "text": "Knowing people and their families is vital to working with iTaukei people.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 5"
      },
      {
        "text": "Mentioning your family members and how you relate to them is part of introducing yourself: after asking for your name, people will move on to your family members.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 5"
      },
      {
        "text": "Talk about family in informal discussions with friends, guests and relatives, and in both formal and informal discussions when responding to questions about your family.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 5"
      },
      {
        "text": "The manual's homework is to draw your host family's family tree, write how each person is related, and bring it to class to tell your LCF and fellow PCTs.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 5"
      }
    ],
    "exercises": [
      {
        "type": "dialogue",
        "id": "unit29-dialogue",
        "title": "Kini asks David about his family",
        "prompt": "Kini asks David about his family: pick each of your replies.",
        "turns": [
          {
            "speaker": "Kini",
            "fijian": "O cei beka na yaca i tamamu?",
            "english": "What is your father's name?"
          },
          {
            "speaker": "David",
            "fijian": "Na yaca i tamaqu o William.",
            "english": "My father's name is William.",
            "choices": [
              "Na yaca i tamaqu o William.",
              "Na yaca I tinaqu o Nancy.",
              "Na yaca i ganequ o Nicole."
            ],
            "answer": 0
          },
          {
            "speaker": "Kini",
            "fijian": "O cei beka na yaca i tinamu?",
            "english": "What is your mother's name?"
          },
          {
            "speaker": "David",
            "fijian": "Na yaca I tinaqu o Nancy.",
            "english": "My mother's name is Nancy.",
            "choices": [
              "Na yaca i tamaqu o William.",
              "Na yaca I tinaqu o Nancy.",
              "Na yaca i taciqu o Andrew"
            ],
            "answer": 1
          },
          {
            "speaker": "Kini",
            "fijian": "O cei beka na yaca I tacimu?",
            "english": "What is your brother's name?"
          },
          {
            "speaker": "David",
            "fijian": "Na yaca i taciqu o Andrew",
            "english": "My brother's name is Andrew.",
            "choices": [
              "Na yaca i ganequ o Nicole.",
              "Na yaca I tinaqu o Nancy.",
              "Na yaca i taciqu o Andrew"
            ],
            "answer": 2
          },
          {
            "speaker": "Kini",
            "fijian": "O cei beka na yaca i ganemu?",
            "english": "What is your sister's name?"
          },
          {
            "speaker": "David",
            "fijian": "Na yaca i ganequ o Nicole.",
            "english": "My sister's name is Nicole.",
            "choices": [
              "Na yaca i taciqu o Andrew",
              "Na yaca i ganequ o Nicole.",
              "Na yaca i tamaqu o William."
            ],
            "answer": 1
          }
        ],
        "sources": [
          "[14]"
        ],
        "note": "Spelled as printed, with the manual's handwritten fix of taca to yaca (iTaukei Language Training Manual, p. 35)."
      },
      {
        "type": "matching",
        "id": "unit29-m-1",
        "prompt": "Match the family words.",
        "pairs": [
          {
            "fijian": "vuvale",
            "english": "family"
          },
          {
            "fijian": "itubutubu",
            "english": "parents"
          },
          {
            "fijian": "tina",
            "english": "mother"
          },
          {
            "fijian": "tama",
            "english": "father"
          },
          {
            "fijian": "watiqu",
            "english": "my husband/my wife"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Lesson 5 vocabulary."
      },
      {
        "type": "matching",
        "id": "unit29-m-2",
        "prompt": "Match the family words.",
        "pairs": [
          {
            "fijian": "tuakaqu",
            "english": "my older brother/sister (same sex)"
          },
          {
            "fijian": "ganequ",
            "english": "my brother/sister (opposite sex)"
          },
          {
            "fijian": "taciqu",
            "english": "my younger brother/sister (same sex)"
          },
          {
            "fijian": "luvequ (tagane/yalewa)",
            "english": "my son/daughter"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Siblings are named by age and sex relative to the speaker."
      },
      {
        "type": "matching",
        "id": "unit29-m-3",
        "prompt": "Match the suffixed words.",
        "pairs": [
          {
            "fijian": "taci-na",
            "english": "his younger brother/her younger sister"
          },
          {
            "fijian": "tuaka-na",
            "english": "his older brother/sister"
          },
          {
            "fijian": "gane-na",
            "english": "her brother or his sister"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Third person forms from the grammar focus."
      },
      {
        "type": "matching",
        "id": "unit29-m-4",
        "prompt": "Match the first-person suffixed words.",
        "pairs": [
          {
            "fijian": "taci-qu",
            "english": "my younger brother/sister (same sex)"
          },
          {
            "fijian": "tuaka-qu",
            "english": "my older brother/sister (same sex)"
          },
          {
            "fijian": "gane-qu",
            "english": "my sibling of the opposite sex"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "-qu means my."
      },
      {
        "type": "matching",
        "id": "unit29-m-5",
        "prompt": "Match the Kini and David lines.",
        "pairs": [
          {
            "fijian": "O cei beka na yaca i tamamu?",
            "english": "What is your father's name?"
          },
          {
            "fijian": "Na yaca i tamaqu o William.",
            "english": "My father's name is William."
          },
          {
            "fijian": "O cei beka na yaca i tinamu?",
            "english": "What is your mother's name?"
          },
          {
            "fijian": "Na yaca i tinaqu o Nancy.",
            "english": "My mother's name is Nancy."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Dialogue about parents."
      },
      {
        "type": "matching",
        "id": "unit29-m-6",
        "prompt": "Match the Kini and David lines.",
        "pairs": [
          {
            "fijian": "O cei beka na yaca i tacimu?",
            "english": "What is your brother's name?"
          },
          {
            "fijian": "Na yaca i taciqu o Andrew",
            "english": "My brother's name is Andrew."
          },
          {
            "fijian": "O cei beka na yaca i ganemu?",
            "english": "What is your sister's name?"
          },
          {
            "fijian": "Na yaca i ganequ o Nicole.",
            "english": "My sister's name is Nicole."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Dialogue about siblings."
      },
      {
        "type": "matching",
        "id": "unit29-m-7",
        "prompt": "Match the patterns.",
        "pairs": [
          {
            "fijian": "Oqo o ___",
            "english": "This is my ___"
          },
          {
            "fijian": "Na yacana o ___",
            "english": "Her name is ___"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Patterns for introducing family."
      },
      {
        "type": "matching",
        "id": "unit29-m-8",
        "prompt": "Match the useful expressions.",
        "pairs": [
          {
            "fijian": "Sa mate o Buqu",
            "english": "My (grandmother) passed away."
          },
          {
            "fijian": "Isa...Au rarawa talega!",
            "english": "I'm sorry to hear that."
          },
          {
            "fijian": "E vakawati o koya",
            "english": "He/She's married."
          },
          {
            "fijian": "E sega ni vakawati",
            "english": "He/She's single."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Useful expressions about family."
      },
      {
        "type": "matching",
        "id": "unit29-m-9",
        "prompt": "Match the notes.",
        "pairs": [
          {
            "fijian": "E sega na taciqu/tuakaqu/ganequ",
            "english": "I don't have any siblings"
          },
          {
            "fijian": "Au le dua ga",
            "english": "I'm the only child."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Practice note."
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-10",
        "prompt": "What does 'vuvale' mean?",
        "choices": [
          "parents",
          "family",
          "father",
          "mother"
        ],
        "answer": 1,
        "explanation": "vuvale is family.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-11",
        "prompt": "What does 'itubutubu' mean?",
        "choices": [
          "parents",
          "family",
          "mother",
          "my husband/my wife"
        ],
        "answer": 0,
        "explanation": "itubutubu is parents.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-12",
        "prompt": "What does 'tina' mean?",
        "choices": [
          "father",
          "parents",
          "family",
          "mother"
        ],
        "answer": 3,
        "explanation": "tina is mother.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-13",
        "prompt": "What does 'tama' mean?",
        "choices": [
          "mother",
          "parents",
          "father",
          "son"
        ],
        "answer": 2,
        "explanation": "tama is father.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-14",
        "prompt": "What does 'watiqu' mean?",
        "choices": [
          "my father",
          "my husband/my wife",
          "my parents",
          "my family"
        ],
        "answer": 1,
        "explanation": "wati is spouse; -qu is my.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-15",
        "prompt": "What does 'tuakaqu' mean?",
        "choices": [
          "my older brother/sister (same sex)",
          "my younger brother/sister",
          "my brother/sister (opposite sex)",
          "my son/daughter"
        ],
        "answer": 0,
        "explanation": "tuaka- is older.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-16",
        "prompt": "What does 'ganequ' mean?",
        "choices": [
          "my older brother/sister (same sex)",
          "my younger brother/sister (same sex)",
          "my husband/wife",
          "my brother/sister (opposite sex)"
        ],
        "answer": 3,
        "explanation": "gane- is opposite sex.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-17",
        "prompt": "What does 'taciqu' mean?",
        "choices": [
          "my older brother/sister (same sex)",
          "my brother/sister (opposite sex)",
          "my younger brother/sister (same sex)",
          "my child"
        ],
        "answer": 2,
        "explanation": "taci- is younger, same sex.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-18",
        "prompt": "What does 'luvequ' mean?",
        "choices": [
          "my brother",
          "my son/daughter",
          "my parents",
          "my husband"
        ],
        "answer": 1,
        "explanation": "luve- is child; tagane is son and yalewa is daughter.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-19",
        "prompt": "What does 'taci-na' mean?",
        "choices": [
          "his younger brother/her younger sister",
          "his older brother/sister",
          "her brother or his sister",
          "my younger sibling"
        ],
        "answer": 0,
        "explanation": "-na is his/her.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-20",
        "prompt": "What does 'tuaka-na' mean?",
        "choices": [
          "his younger brother",
          "her brother",
          "my older brother",
          "his older brother/sister"
        ],
        "answer": 3,
        "explanation": "tuaka- is older.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-21",
        "prompt": "What does 'gane-na' mean?",
        "choices": [
          "his older brother",
          "her younger sister",
          "her brother or his sister",
          "my sister"
        ],
        "answer": 2,
        "explanation": "Opposite sex sibling.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-22",
        "prompt": "A male says 'ganequ'. What does he mean?",
        "choices": [
          "my brother",
          "my sister",
          "my father",
          "my wife"
        ],
        "answer": 1,
        "explanation": "Opposite sex sibling: a male's gane is a sister.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-23",
        "prompt": "A female says 'ganequ'. What does she mean?",
        "choices": [
          "my brother",
          "my sister",
          "my mother",
          "my husband"
        ],
        "answer": 0,
        "explanation": "Opposite sex sibling: a female's gane is a brother.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-24",
        "prompt": "For a male, 'taciqu' means:",
        "choices": [
          "my sister",
          "my mother",
          "my wife",
          "my brother"
        ],
        "answer": 3,
        "explanation": "Same sex sibling.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-25",
        "prompt": "For a female, 'taciqu' means:",
        "choices": [
          "my brother",
          "my father",
          "my sister",
          "my husband"
        ],
        "answer": 2,
        "explanation": "Same sex sibling.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-26",
        "prompt": "Which suffix means 'my'?",
        "choices": [
          "-mu",
          "-qu",
          "-na",
          "-dra"
        ],
        "answer": 1,
        "explanation": "-qu is first person singular.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-27",
        "prompt": "Which suffix means 'your'?",
        "choices": [
          "-mu",
          "-qu",
          "-na",
          "-dra"
        ],
        "answer": 0,
        "explanation": "-mu is second person singular.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-28",
        "prompt": "Which suffix means 'his/her'?",
        "choices": [
          "-qu",
          "-mu",
          "-dra",
          "-na"
        ],
        "answer": 3,
        "explanation": "-na is third person singular.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-29",
        "prompt": "What does 'O cei beka na yaca i tamamu?' mean?",
        "choices": [
          "What is your mother's name?",
          "What is your brother's name?",
          "What is your father's name?",
          "What is your sister's name?"
        ],
        "answer": 2,
        "explanation": "tamamu is your father.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-30",
        "prompt": "What does 'O cei beka na yaca i tinamu?' mean?",
        "choices": [
          "What is your father's name?",
          "What is your mother's name?",
          "What is your brother's name?",
          "What is your sister's name?"
        ],
        "answer": 1,
        "explanation": "tinamu is your mother.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-31",
        "prompt": "What does 'O cei beka na yaca i tacimu?' mean?",
        "choices": [
          "What is your brother's name?",
          "What is your father's name?",
          "What is your sister's name?",
          "What is your mother's name?"
        ],
        "answer": 0,
        "explanation": "tacimu is your younger sibling.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-32",
        "prompt": "What does 'O cei beka na yaca i ganemu?' mean?",
        "choices": [
          "What is your brother's name?",
          "What is your father's name?",
          "What is your mother's name?",
          "What is your sister's name?"
        ],
        "answer": 3,
        "explanation": "ganemu is your opposite sex sibling.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-33",
        "prompt": "What does 'Na yaca i tamaqu o William.' mean?",
        "choices": [
          "My mother's name is Nancy.",
          "My brother's name is Andrew.",
          "My father's name is William.",
          "My sister's name is Nicole."
        ],
        "answer": 2,
        "explanation": "tamaqu is my father.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-34",
        "prompt": "What does 'Na yaca i tinaqu o Nancy.' mean?",
        "choices": [
          "My father's name is William.",
          "My mother's name is Nancy.",
          "My brother's name is Andrew.",
          "My sister's name is Nicole."
        ],
        "answer": 1,
        "explanation": "tinaqu is my mother.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-35",
        "prompt": "What does 'Na yaca i taciqu o Andrew' mean?",
        "choices": [
          "My brother's name is Andrew.",
          "My father's name is William.",
          "My mother's name is Nancy.",
          "My sister's name is Nicole."
        ],
        "answer": 0,
        "explanation": "taciqu is my brother.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-36",
        "prompt": "What does 'Na yaca i ganequ o Nicole.' mean?",
        "choices": [
          "My brother's name is Andrew.",
          "My mother's name is Nancy.",
          "My father's name is William.",
          "My sister's name is Nicole."
        ],
        "answer": 3,
        "explanation": "ganequ is my opposite sex sibling.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-37",
        "prompt": "What does 'Oqo o ___' mean?",
        "choices": [
          "Her name is ___",
          "Where is ___?",
          "This is my ___",
          "I want ___"
        ],
        "answer": 2,
        "explanation": "A pattern for introducing family.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-38",
        "prompt": "What does 'Na yacana o ___' mean?",
        "choices": [
          "This is my ___",
          "Her name is ___",
          "Who is ___?",
          "Where is ___?"
        ],
        "answer": 1,
        "explanation": "yacana is his/her name.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-39",
        "prompt": "Which word in 'O cei beka na yaca i tamamu?' is the possessive marker?",
        "choices": [
          "i",
          "na",
          "o",
          "beka"
        ],
        "answer": 0,
        "explanation": "i links the possessed noun to the possessor.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-40",
        "prompt": "Which word is the proper noun article in 'Na yaca i tamaqu o William'?",
        "choices": [
          "na",
          "i",
          "qu",
          "o"
        ],
        "answer": 3,
        "explanation": "o precedes names.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-41",
        "prompt": "What does 'E sega na taciqu/tuakaqu/ganequ' mean?",
        "choices": [
          "I'm the only child",
          "He's married",
          "I don't have any siblings",
          "My grandmother passed away"
        ],
        "answer": 2,
        "explanation": "sega is none.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-42",
        "prompt": "What does 'Au le dua ga' mean?",
        "choices": [
          "I don't have any siblings",
          "I'm the only child.",
          "I'm married",
          "I'm sorry"
        ],
        "answer": 1,
        "explanation": "Au le dua ga.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-43",
        "prompt": "What does 'Sa mate o Buqu' mean?",
        "choices": [
          "My (grandmother) passed away.",
          "I'm sorry to hear that.",
          "He/She's married.",
          "He/She's single."
        ],
        "answer": 0,
        "explanation": "buqu is my grandmother.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-44",
        "prompt": "What does 'Isa...Au rarawa talega!' mean?",
        "choices": [
          "My grandmother passed away.",
          "He/She's married.",
          "He/She's single.",
          "I'm sorry to hear that."
        ],
        "answer": 3,
        "explanation": "A sympathy expression.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-45",
        "prompt": "What does 'E vakawati o koya' mean?",
        "choices": [
          "He/She's single.",
          "I'm sorry to hear that.",
          "He/She's married.",
          "I'm the only child."
        ],
        "answer": 2,
        "explanation": "vakawati is married.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-46",
        "prompt": "What does 'E sega ni vakawati' mean?",
        "choices": [
          "He/She's married.",
          "He/She's single.",
          "I'm sorry to hear that.",
          "I'm the only child."
        ],
        "answer": 1,
        "explanation": "sega ni vakawati is not married.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-47",
        "prompt": "Practice 7: 'O cei o Maciu? E ___na Sera.' (He is Sera's husband)",
        "choices": [
          "wati",
          "tina",
          "gane",
          "taci"
        ],
        "answer": 0,
        "explanation": "wati is spouse.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-48",
        "prompt": "Practice 7: 'O cei o Sera? E ___na Daiana.' (She is Diana's mother)",
        "choices": [
          "wati",
          "gane",
          "luve",
          "tina"
        ],
        "answer": 3,
        "explanation": "tina is mother.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-49",
        "prompt": "Practice 7: 'O cei o Daiana? E ___na Maikeli.' (She is Maikeli's sister)",
        "choices": [
          "taci",
          "wati",
          "gane",
          "tina"
        ],
        "answer": 2,
        "explanation": "Opposite sex sibling.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-50",
        "prompt": "Practice 7: 'O cei o Etuate? E ___na Tomasi.' (He is Tomasi's brother)",
        "choices": [
          "gane",
          "taci",
          "wati",
          "luve"
        ],
        "answer": 1,
        "explanation": "Same sex sibling (both male).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit29-m-51",
        "prompt": "Practice 7: 'O cei o Maciu? E ___na Etuate.' (He is Etuate's grandfather)",
        "choices": [
          "bu",
          "tina",
          "taci",
          "wati"
        ],
        "answer": 0,
        "explanation": "bu is a grandparent (buqu is my grandmother).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit29-m-52",
        "prompt": "Type the Fijian for 'mother'.",
        "answer": "tina",
        "explanation": "tina is mother.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit29-m-53",
        "prompt": "Type the Fijian for 'father'.",
        "answer": "tama",
        "explanation": "tama is father.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit29-m-54",
        "prompt": "Type the Fijian for 'family'.",
        "answer": "vuvale",
        "explanation": "vuvale is family.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit29-m-55",
        "prompt": "Type the Fijian for 'parents'.",
        "answer": "itubutubu",
        "explanation": "itubutubu is parents.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit29-m-56",
        "prompt": "Type the Fijian for 'my husband/my wife'.",
        "answer": "watiqu",
        "explanation": "watiqu.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit29-m-57",
        "prompt": "Type the Fijian for 'my younger brother/sister (same sex)'.",
        "answer": "taciqu",
        "explanation": "taciqu.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit29-m-58",
        "prompt": "Type the Fijian for 'my older brother/sister (same sex)'.",
        "answer": "tuakaqu",
        "explanation": "tuakaqu.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit29-m-59",
        "prompt": "Build: 'My father's name is William.'",
        "words": [
          "taciqu",
          "tinaqu",
          "william",
          "na",
          "yaca",
          "i",
          "tamaqu",
          "o"
        ],
        "answer": "Na yaca i tamaqu o William",
        "explanation": "tamaqu is my father.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit29-m-60",
        "prompt": "Build: 'What is your mother's name?'",
        "words": [
          "tamamu",
          "tinamu",
          "ganemu",
          "o",
          "cei",
          "beka",
          "na",
          "yaca",
          "i"
        ],
        "answer": "O cei beka na yaca i tinamu",
        "explanation": "tinamu is your mother.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit29-m-61",
        "prompt": "Build: 'My sister's name is Nicole.'",
        "words": [
          "tamaqu",
          "taciqu",
          "nicole",
          "na",
          "yaca",
          "i",
          "ganequ",
          "o"
        ],
        "answer": "Na yaca i ganequ o Nicole",
        "explanation": "ganequ is my opposite sex sibling.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit29-m-62",
        "prompt": "Build: 'I'm the only child.'",
        "words": [
          "sega",
          "ga",
          "na",
          "au",
          "le",
          "dua"
        ],
        "answer": "Au le dua ga",
        "explanation": "Au le dua ga.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit29-m-63",
        "prompt": "Build: 'He/She's single.'",
        "words": [
          "o",
          "vakawati",
          "koya",
          "e",
          "sega",
          "ni"
        ],
        "answer": "E sega ni vakawati",
        "explanation": "sega ni vakawati.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit29-m-64",
        "prompt": "Na yaca i tamaqu o ___.",
        "translation": "My father's name is William.",
        "answer": "William",
        "explanation": "The name follows the proper noun article o.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit29-m-65",
        "prompt": "O cei beka na yaca i ___?",
        "translation": "What is your mother's name?",
        "answer": "tinamu",
        "explanation": "tinamu is your mother.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit29-m-66",
        "prompt": "E ___ o koya.",
        "translation": "He/She's married.",
        "answer": "vakawati",
        "explanation": "vakawati is married.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit29-m-67",
        "prompt": "O cei o Sera? E ___na Daiana.",
        "translation": "Who is Sera? She is Diana's mother.",
        "answer": "tina",
        "explanation": "tina is mother.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit29-m-68",
        "prompt": "O cei o Sulueti? E ___na Maikeli.",
        "translation": "Who is Sulueti? She is Maikeli's wife.",
        "answer": "wati",
        "explanation": "wati is spouse.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit29-m-69",
        "prompt": "O cei o Maikeli? E ___na Daiana.",
        "translation": "Who is Maikeli? He is Diana's brother.",
        "answer": "gane",
        "explanation": "gane is the opposite sex sibling.",
        "sources": [
          "[14]"
        ]
      }
    ],
    "sessionSize": 10,
    "skills": [
      29
    ],
    "manualPages": "33-38"
  },
  "unit30": {
    "title": "Catching a bus / boat",
    "description": "Ask and answer how to get somewhere and whether it is near or far.",
    "xp": 150,
    "sessionSize": 10,
    "note": "Fijian has no verb 'to be', so to ask about distance you use a subject and an adverb: E yawa? (Is it far?) and E voleka? (Is it near?). Fijians often use the contraction 'lai' for 'lako ki' or 'lako i' (go to), as in Au la'i Nausori. Add 'beka' after the verb and before the preposition to ask politely; without it you sound rude and forceful. With no question word, intonation alone marks a question. (iTaukei Language Training Manual, Lesson 6)",
    "culture": [
      {
        "text": "Lesson 6 helps you ask and answer questions about how to get to a certain place so you can reach your destination safely, and ask whether a place is near or far when making travel plans.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 6"
      },
      {
        "text": "Use these questions when visiting a new place or guiding someone there: in towns, villages, vans, buses and shops.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 6"
      },
      {
        "text": "The manual says that using 'beka' makes a question polite; without it you sound rude and forceful.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 6"
      }
    ],
    "exercises": [
      {
        "type": "dialogue",
        "id": "unit30-dialogue",
        "title": "On the bus to Vunidawa",
        "prompt": "On the bus to Vunidawa: pick each of your replies.",
        "turns": [
          {
            "speaker": "A",
            "fijian": "O la'i Nausori?",
            "english": "Are you going to Nausori?"
          },
          {
            "speaker": "B",
            "fijian": "Sega, au la'i Vunidawa. O iko?",
            "english": "No, I'm going to Vunidawa. And you?",
            "choices": [
              "Sega, au la'i Vunidawa. O iko?",
              "Qo beka o Sawani?",
              "Io, moce."
            ],
            "answer": 0
          },
          {
            "speaker": "A",
            "fijian": "Au la'i Serea.",
            "english": "I'm going to Serea."
          },
          {
            "speaker": "B",
            "fijian": "Sa voleka?",
            "english": "Is it getting close?",
            "choices": [
              "Io, moce.",
              "Sa voleka?",
              "Oi, vinaka! Au sa sobu ike!"
            ],
            "answer": 1
          },
          {
            "speaker": "A",
            "fijian": "Sega, e se yawa.",
            "english": "No, it's still far."
          },
          {
            "speaker": "B",
            "fijian": "Qo beka o Sawani?",
            "english": "Is this Sawani?",
            "choices": [
              "Io, moce.",
              "Sega, au la'i Vunidawa. O iko?",
              "Qo beka o Sawani?"
            ],
            "answer": 2
          },
          {
            "speaker": "A",
            "fijian": "Sega, o Navatuvula.",
            "english": "No, it's Navatuvula."
          },
          {
            "speaker": "B",
            "fijian": "E lako beka i Matailobau na basi qo?",
            "english": "Does this bus go to Matailobau?",
            "choices": [
              "E lako beka i Matailobau na basi qo?",
              "Io, moce.",
              "Sega, au la'i Vunidawa. O iko?"
            ],
            "answer": 0
          },
          {
            "speaker": "A",
            "fijian": "Io.",
            "english": "Yes."
          },
          {
            "speaker": "B",
            "fijian": "Oi, vinaka! Au sa sobu ike!",
            "english": "Thank you. I'm getting off here!",
            "choices": [
              "Qo beka o Sawani?",
              "Oi, vinaka! Au sa sobu ike!",
              "Sega, au la'i Vunidawa. O iko?"
            ],
            "answer": 1
          },
          {
            "speaker": "A",
            "fijian": "Moce mada.",
            "english": "Bye."
          },
          {
            "speaker": "B",
            "fijian": "Io, moce.",
            "english": "Ok, bye!",
            "choices": [
              "Sa voleka?",
              "Qo beka o Sawani?",
              "Io, moce."
            ],
            "answer": 2
          }
        ],
        "sources": [
          "[14]"
        ],
        "note": "Dialogue 1, on the bus from Nausori towards Korovou (iTaukei Language Training Manual, p. 39-40)."
      },
      {
        "type": "matching",
        "id": "unit30-m-1",
        "prompt": "Match the question to its meaning.",
        "pairs": [
          {
            "fijian": "O la'i Nausori?",
            "english": "Are you going to Nausori?"
          },
          {
            "fijian": "Sa voleka?",
            "english": "Is it getting close?"
          },
          {
            "fijian": "E yawa?",
            "english": "Is it far?"
          },
          {
            "fijian": "E voleka?",
            "english": "Is it close?"
          },
          {
            "fijian": "E se yawa.",
            "english": "It's still far."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit30-m-2",
        "prompt": "Match the Fijian to the English.",
        "pairs": [
          {
            "fijian": "Io",
            "english": "Yes"
          },
          {
            "fijian": "Moce mada",
            "english": "Bye"
          },
          {
            "fijian": "Se bera",
            "english": "Not yet"
          },
          {
            "fijian": "Sa vinaka",
            "english": "Ok"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit30-m-3",
        "prompt": "Match the bus phrases.",
        "pairs": [
          {
            "fijian": "Au sa sobu i ke.",
            "english": "I'm getting off here."
          },
          {
            "fijian": "E vica na ivodovodo?",
            "english": "How much is the fare?"
          },
          {
            "fijian": "E ya rua na dola.",
            "english": "Two dollars."
          },
          {
            "fijian": "I vei na ikelekele ni basi?",
            "english": "Where's the bus stand/bus stop?"
          },
          {
            "fijian": "I vei na sala i Nadi?",
            "english": "How do I get to Nadi?"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit30-m-4",
        "prompt": "Match the dialogue lines.",
        "pairs": [
          {
            "fijian": "Au la'i Serea.",
            "english": "I'm going to Serea."
          },
          {
            "fijian": "Qo beka o Sawani?",
            "english": "Is this Sawani?"
          },
          {
            "fijian": "Sega, o Navatuvula.",
            "english": "No, it's Navatuvula."
          },
          {
            "fijian": "Oni la'i vei?",
            "english": "Where are you going? (formal)"
          },
          {
            "fijian": "Au la'i Nausori.",
            "english": "I'm going to Nausori."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-5",
        "prompt": "What does 'O la'i Nausori?' mean?",
        "choices": [
          "Is it far?",
          "Are you going to Nausori?",
          "Where's the bus stop?",
          "I'm getting off here."
        ],
        "answer": 1,
        "explanation": "Dialogue 1 line A: 'Are you going to Nausori?'",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-6",
        "prompt": "What does 'Sa voleka?' mean?",
        "choices": [
          "Is it getting close?",
          "Is it far?",
          "How much is the fare?",
          "Not yet."
        ],
        "answer": 0,
        "explanation": "The manual glosses 'Sa voleka?' as 'Is it getting close?'",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-7",
        "prompt": "How do you say 'Is it far?'",
        "choices": [
          "E voleka?",
          "Sa voleka?",
          "Se bera.",
          "E yawa?"
        ],
        "answer": 3,
        "explanation": "E + yawa: subject plus adverb, 'Is it far?'",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-8",
        "prompt": "How do you say 'Is it close?'",
        "choices": [
          "E yawa?",
          "E se yawa.",
          "E voleka?",
          "Au sa sobu i ke."
        ],
        "answer": 2,
        "explanation": "E + voleka: subject plus adverb, 'Is it near?'",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-9",
        "prompt": "What does 'E se yawa.' mean?",
        "choices": [
          "Is it far?",
          "It's still far.",
          "It's getting close.",
          "Not yet."
        ],
        "answer": 1,
        "explanation": "Sega, e se yawa = No, it's still far.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-10",
        "prompt": "What does 'Sega, au la'i Vunidawa.' mean?",
        "choices": [
          "No, I'm going to Vunidawa.",
          "No, it's Navatuvula.",
          "Yes, I'm going to Nausori.",
          "No, I'm going to Serea."
        ],
        "answer": 0,
        "explanation": "Speaker B answers: 'No, I'm going to Vunidawa.'",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-11",
        "prompt": "What does 'Qo beka o Sawani?' mean?",
        "choices": [
          "Is this bus going to Matailobau?",
          "What place is this?",
          "Is it getting close?",
          "Is this Sawani?"
        ],
        "answer": 3,
        "explanation": "The manual translates it 'Is this Sawani?'",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-12",
        "prompt": "What does 'E lako beka i Matailobau na basi qo?' mean?",
        "choices": [
          "Is this Matailobau?",
          "Are you going to Matailobau?",
          "Does this bus go to Matailobau?",
          "Where's the bus stop?"
        ],
        "answer": 2,
        "explanation": "The manual translates it 'Does this bus go to Matailobau?'",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-13",
        "prompt": "What does 'Au sa sobu i ke.' mean?",
        "choices": [
          "I'm going to Suva.",
          "I'm getting off here.",
          "Not yet.",
          "It's still far."
        ],
        "answer": 1,
        "explanation": "'Au sa sobu i ke' = I'm getting off here.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-14",
        "prompt": "What does 'Se bera.' mean?",
        "choices": [
          "Not yet.",
          "Yes.",
          "Bye.",
          "Ok."
        ],
        "answer": 0,
        "explanation": "'Se bera' = Not yet.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-15",
        "prompt": "What does 'E vica na ivodovodo?' mean?",
        "choices": [
          "Where's the bus stop?",
          "How do I get to Nadi?",
          "Is it far?",
          "How much is the fare?"
        ],
        "answer": 3,
        "explanation": "'ivodovodo' is the fare in 'How much is the fare?'",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-16",
        "prompt": "What does 'E ya rua na dola.' mean?",
        "choices": [
          "Two buses.",
          "It's two o'clock.",
          "Two dollars.",
          "Not yet."
        ],
        "answer": 2,
        "explanation": "The manual glosses it 'Two dollars.'",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-17",
        "prompt": "How do you ask 'Where's the bus stand/bus stop?'",
        "choices": [
          "I vei na sala i Nadi?",
          "I vei na ikelekele ni basi?",
          "E vica na ivodovodo?",
          "Oni la'i vei?"
        ],
        "answer": 1,
        "explanation": "The manual gives 'I vei na ikelekele ni basi?'",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-18",
        "prompt": "How do you ask 'How do I get to Nadi?'",
        "choices": [
          "I vei na sala i Nadi?",
          "I vei na ikelekele ni basi?",
          "O la'i Nadi?",
          "E vica na ivodovodo?"
        ],
        "answer": 0,
        "explanation": "The manual gives 'I vei na sala i Nadi?'",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-19",
        "prompt": "Which word makes a question polite, used after the verb and before the preposition?",
        "choices": [
          "sega",
          "mada",
          "lai",
          "beka"
        ],
        "answer": 3,
        "explanation": "The manual: 'beka' is used when we ask questions politely; without it you sound rude and forceful.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-20",
        "prompt": "In Fijian, 'lai' means the same as which pair?",
        "choices": [
          "sa oti",
          "e se yawa",
          "lako ki / lako i",
          "qo beka"
        ],
        "answer": 2,
        "explanation": "'Lai, lako ki or lako i' means 'go to'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-21",
        "prompt": "How does the manual say a yes/no question without a question word is shown?",
        "choices": [
          "By adding 'beka' only",
          "By intonation",
          "By adding the verb 'to be'",
          "By dropping the subject"
        ],
        "answer": 1,
        "explanation": "Grammar focus: 'Questions without question words, intonation is used.'",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-22",
        "prompt": "Why is there no word for 'is' in 'E yawa?'",
        "choices": [
          "Fijian has no verb 'to be'",
          "'E' means 'is'",
          "The verb is hidden",
          "It is a command"
        ],
        "answer": 0,
        "explanation": "There is no verb to be in Fijian; a subject and an adverb are used.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-23",
        "prompt": "What does 'Oni la'i vei?' mean?",
        "choices": [
          "Are you going to Suva?",
          "Where's the bus stop?",
          "What time is it?",
          "Where are you going? (formal)"
        ],
        "answer": 3,
        "explanation": "The manual labels 'Oni la'i vei?' as formal.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-24",
        "prompt": "Which means 'Bye'?",
        "choices": [
          "Se bera",
          "Vinaka",
          "Moce mada",
          "Io"
        ],
        "answer": 2,
        "explanation": "Speaker A says 'Moce mada.' = Bye.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-25",
        "prompt": "Correct the spelling: 'E vica ni ivodovodo?' should be",
        "choices": [
          "E vica ni ivodovodo?",
          "E vica na ivodovodo?",
          "E vika na ivodovodo?",
          "E vica na ivodavoda?"
        ],
        "answer": 1,
        "explanation": "Homework D: the article is 'na': E vica na ivodovodo?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-26",
        "prompt": "Correct the spelling: 'E volika?' should be",
        "choices": [
          "E voleka?",
          "E volika?",
          "E vulika?",
          "E voleki?"
        ],
        "answer": 0,
        "explanation": "Homework D: the word is 'voleka' (near).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit30-m-27",
        "prompt": "Type the Fijian for 'Is it far?'",
        "answer": "E yawa?",
        "explanation": "E + yawa = Is it far?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit30-m-28",
        "prompt": "Type the Fijian for 'Not yet.'",
        "answer": "Se bera",
        "explanation": "'Se bera' = Not yet.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit30-m-29",
        "prompt": "Type the Fijian for 'Bye.'",
        "answer": "Moce mada",
        "explanation": "Moce mada = Bye.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit30-m-30",
        "prompt": "Type the Fijian for 'Yes.'",
        "answer": "Io",
        "explanation": "'Io' = Yes.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit30-m-31",
        "prompt": "Build: 'Where's the bus stand/bus stop?'",
        "words": [
          "i",
          "vei",
          "na",
          "ikelekele",
          "ni",
          "basi",
          "sala",
          "qo"
        ],
        "answer": "I vei na ikelekele ni basi?",
        "explanation": "Homework C unscramble: I vei na ikelekele ni basi?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit30-m-32",
        "prompt": "Build: 'I'm going to Serea.'",
        "words": [
          "au",
          "la'i",
          "serea",
          "lako",
          "sobu"
        ],
        "answer": "Au la'i Serea.",
        "explanation": "Dialogue 1: Au la'i Serea.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit30-m-33",
        "prompt": "Build: 'Does this bus go to Matailobau?'",
        "words": [
          "e",
          "lako",
          "beka",
          "i",
          "matailobau",
          "na",
          "basi",
          "qo",
          "sa",
          "yawa"
        ],
        "answer": "E lako beka i Matailobau na basi qo?",
        "explanation": "The polite 'beka' follows the verb 'lako' and precedes the preposition 'i'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit30-m-34",
        "prompt": "Build: 'How much is the fare?'",
        "words": [
          "e",
          "vica",
          "na",
          "ivodovodo",
          "ni",
          "dola"
        ],
        "answer": "E vica na ivodovodo?",
        "explanation": "E vica na ivodovodo? = How much is the fare?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit30-m-37",
        "prompt": "Au ___ sobu i ke.",
        "translation": "I'm getting off here.",
        "answer": "sa",
        "explanation": "Homework B: Au sa sobu i ke.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit30-m-38",
        "prompt": "E lako ___ i Matailobau na basi qo?",
        "translation": "Does this bus go to Matailobau?",
        "answer": "beka",
        "explanation": "'beka' makes the question polite.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit30-m-39",
        "prompt": "Sega, au ___ Vunidawa.",
        "translation": "No, I'm going to Vunidawa.",
        "answer": "la'i",
        "explanation": "Dialogue 1: Sega, au la'i Vunidawa.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-40",
        "prompt": "What does 'Sa vinaka.' mean?",
        "choices": [
          "Not yet.",
          "Bye.",
          "Yes.",
          "Ok."
        ],
        "answer": 3,
        "explanation": "The translation table glosses 'Sa vinaka' as 'Ok.'",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-41",
        "prompt": "Translate: 'Au la'i Nausori.'",
        "choices": [
          "Are you going to Nausori?",
          "Is this Nausori?",
          "I'm going to Nausori.",
          "I'm getting off here."
        ],
        "answer": 2,
        "explanation": "Au la'i Nausori = I'm going to Nausori.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit30-m-42",
        "prompt": "What does 'Sega, o Navatuvula.' mean?",
        "choices": [
          "No, it's still far.",
          "No, it's Navatuvula.",
          "Is this Navatuvula?",
          "No, I'm going to Serea."
        ],
        "answer": 1,
        "explanation": "Speaker A's answer to 'Is this Sawani?'",
        "sources": [
          "[14]"
        ]
      }
    ],
    "skills": [
      30
    ],
    "manualPages": "39-42"
  },
  "unit31": {
    "title": "Talking about the weather",
    "description": "Ask and answer about the weather and compare places.",
    "xp": 150,
    "sessionSize": 10,
    "note": "To ask about the weather use the question word 'vakacava' (how): E vakacava na draki nikua? Answer with E draki + vinaka/ca/katakata. The marker 'a' shows the past (E a tau na uca = It rained) and 'na' shows the future (E na vakacava na draki ni mataka?). 'dau' means usually and, in front of verbs, adjectives, adverbs and times, can also mean an expert or a habit: daunivakasala = advisor, daukana = big eater. (iTaukei Language Training Manual, Lesson 8)",
    "culture": [
      {
        "text": "Asking about the weather helps you plan daily activities, travel timing and duration, and what clothes to prepare.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 8"
      },
      {
        "text": "Comparing weather in different places is useful for general information, or when you are about to travel to a new place and need to make arrangements.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 8"
      },
      {
        "text": "In the dialogue, Jeff says it is always hot in Fiji, while in America it sometimes snows and is very cold.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 8"
      }
    ],
    "exercises": [
      {
        "type": "dialogue",
        "id": "unit31-dialogue",
        "title": "Talking about the weather",
        "prompt": "Talking about the weather: pick each of your replies.",
        "turns": [
          {
            "speaker": "Jo",
            "fijian": "E a vakacava na draki e nanoa?",
            "english": "What was yesterday's weather like?"
          },
          {
            "speaker": "Emosi",
            "fijian": "E a cila katakata na siga, ia ena yakavi, e a taubi na uca ka bula talega na cagi.",
            "english": "The sunshine was hot, but it rained and was windy in the afternoon.",
            "choices": [
              "E a cila katakata na siga, ia ena yakavi, e a taubi na uca ka bula talega na cagi.",
              "Ena draki vinaka. Au nanuma ni na katakata tale ga na siga.",
              "Sega! E duidui sara."
            ],
            "answer": 0
          },
          {
            "speaker": "Jo",
            "fijian": "E na vakacava na draki ni mataka?",
            "english": "How about tomorrow's weather?"
          },
          {
            "speaker": "Emosi",
            "fijian": "Ena draki vinaka. Au nanuma ni na katakata tale ga na siga.",
            "english": "It will be good. I think the sunshine will be bright and hot.",
            "choices": [
              "E a cila katakata na siga, ia ena yakavi, e a taubi na uca ka bula talega na cagi.",
              "Ena draki vinaka. Au nanuma ni na katakata tale ga na siga.",
              "E duidui vakacava?"
            ],
            "answer": 1
          },
          {
            "speaker": "Jo",
            "fijian": "Jeff, vakacava na draki mai Merika, e tautauvata kei na draki i Viti?",
            "english": "What's the weather like in America, Jeff? Is it the same as in Fiji?"
          },
          {
            "speaker": "Jeff",
            "fijian": "Sega! E duidui sara.",
            "english": "No! It's totally different."
          },
          {
            "speaker": "Emosi",
            "fijian": "E duidui vakacava?",
            "english": "How different?",
            "choices": [
              "E na vakacava na draki ni mataka?",
              "Ena draki vinaka. Au nanuma ni na katakata tale ga na siga.",
              "E duidui vakacava?"
            ],
            "answer": 2
          },
          {
            "speaker": "Jeff",
            "fijian": "E katakata sara i Viti ena levu na gauna, ia mai Merika, e dau lutu na uca cevata ena vula i batabata.",
            "english": "It's always hot in Fiji, but sometimes it snows in America and it's very cold."
          }
        ],
        "sources": [
          "[14]"
        ],
        "note": "Dialogue 1: you are Emosi, talking with Jo and Jeff (iTaukei Language Training Manual, p. 51-52)."
      },
      {
        "type": "matching",
        "id": "unit31-m-1",
        "prompt": "Match the weather words.",
        "pairs": [
          {
            "fijian": "draki",
            "english": "weather"
          },
          {
            "fijian": "cila",
            "english": "to shine"
          },
          {
            "fijian": "uca",
            "english": "rain"
          },
          {
            "fijian": "uca cevata",
            "english": "snow"
          },
          {
            "fijian": "batabata",
            "english": "cold"
          },
          {
            "fijian": "bula ni cagi",
            "english": "strong wind"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit31-m-2",
        "prompt": "Match the weather words.",
        "pairs": [
          {
            "fijian": "katakata, tunumaka",
            "english": "hot, humid"
          },
          {
            "fijian": "taubi",
            "english": "downpour"
          },
          {
            "fijian": "tautauvata",
            "english": "same"
          },
          {
            "fijian": "duidui",
            "english": "different"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit31-m-3",
        "prompt": "Match the weather questions.",
        "pairs": [
          {
            "fijian": "E vakacava na draki nikua?",
            "english": "How is the weather today?"
          },
          {
            "fijian": "E a vakacava na draki e nanoa?",
            "english": "How was the weather yesterday?"
          },
          {
            "fijian": "E na vakacava na draki ni mataka?",
            "english": "How will the weather be tomorrow?"
          },
          {
            "fijian": "E vakacava na draki mai Merika?",
            "english": "How's the weather in America?"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit31-m-4",
        "prompt": "Match the weather sentences.",
        "pairs": [
          {
            "fijian": "E a tau na uca.",
            "english": "It rained."
          },
          {
            "fijian": "E a lidi na yaseyase",
            "english": "There was lightening"
          },
          {
            "fijian": "E a draki vinaka",
            "english": "It was a good weather"
          },
          {
            "fijian": "E dau tau na uca",
            "english": "It usually rains"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit31-m-5",
        "prompt": "Match the seasons and directions.",
        "pairs": [
          {
            "fijian": "Vula itubutubu",
            "english": "spring"
          },
          {
            "fijian": "Vula ikatakata",
            "english": "summer"
          },
          {
            "fijian": "Vula ibotabota",
            "english": "autumn/fall"
          },
          {
            "fijian": "Vula ibatabata",
            "english": "winter"
          },
          {
            "fijian": "Vualiku",
            "english": "north"
          },
          {
            "fijian": "Ceva",
            "english": "south"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit31-m-6",
        "prompt": "Match the directions and sky words.",
        "pairs": [
          {
            "fijian": "Tokalau",
            "english": "east"
          },
          {
            "fijian": "Ra",
            "english": "west"
          },
          {
            "fijian": "Lomalagi",
            "english": "sky"
          },
          {
            "fijian": "Vunilagi",
            "english": "horizon"
          },
          {
            "fijian": "Iviu",
            "english": "umbrella"
          },
          {
            "fijian": "Jakete",
            "english": "jacket"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit31-m-7",
        "prompt": "Match the sea and storm words.",
        "pairs": [
          {
            "fijian": "cagilaba /cava",
            "english": "cyclone"
          },
          {
            "fijian": "uto-ni-cagi",
            "english": "centre of the cyclone"
          },
          {
            "fijian": "wasawasa",
            "english": "sea/ocean"
          },
          {
            "fijian": "nota",
            "english": "knots"
          },
          {
            "fijian": "voravora",
            "english": "rough"
          },
          {
            "fijian": "veisokoyaki",
            "english": "sailing to & from"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit31-m-8",
        "prompt": "Match the remaining weather words.",
        "pairs": [
          {
            "fijian": "vagauna/vakagauna",
            "english": "at times/occasionally"
          },
          {
            "fijian": "vakaroti",
            "english": "advised"
          },
          {
            "fijian": "toso",
            "english": "to move"
          },
          {
            "fijian": "sivia",
            "english": "to go pass/surpass"
          },
          {
            "fijian": "vakasalataki",
            "english": "to be advised/advisory"
          },
          {
            "fijian": "laurai",
            "english": "to be seen"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit31-m-9",
        "prompt": "Match the 'dau' words.",
        "pairs": [
          {
            "fijian": "daunivakasala",
            "english": "advisor"
          },
          {
            "fijian": "daunifika",
            "english": "accountant"
          },
          {
            "fijian": "daumoce",
            "english": "sleepy head"
          },
          {
            "fijian": "daukana",
            "english": "big eater"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-10",
        "prompt": "What does 'draki' mean?",
        "choices": [
          "rain",
          "weather",
          "wind",
          "sky"
        ],
        "answer": 1,
        "explanation": "draki = Weather.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-11",
        "prompt": "What does 'uca' mean?",
        "choices": [
          "rain",
          "snow",
          "cold",
          "cyclone"
        ],
        "answer": 0,
        "explanation": "uca = Rain.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-12",
        "prompt": "What does 'uca cevata' mean?",
        "choices": [
          "rain",
          "downpour",
          "cold",
          "snow"
        ],
        "answer": 3,
        "explanation": "uca cevata = Snow.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-13",
        "prompt": "What does 'batabata' mean?",
        "choices": [
          "hot, humid",
          "different",
          "cold",
          "same"
        ],
        "answer": 2,
        "explanation": "batabata = Cold.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-14",
        "prompt": "What does 'katakata' mean?",
        "choices": [
          "cold",
          "hot, humid",
          "rough",
          "free"
        ],
        "answer": 1,
        "explanation": "katakata, tunumaka = hot, humid.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-15",
        "prompt": "What does 'tautauvata' mean?",
        "choices": [
          "same",
          "different",
          "strong wind",
          "to shine"
        ],
        "answer": 0,
        "explanation": "tautauvata = Same.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-16",
        "prompt": "What does 'duidui' mean?",
        "choices": [
          "same",
          "weather",
          "cold",
          "different"
        ],
        "answer": 3,
        "explanation": "duidui = Different.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-17",
        "prompt": "What does 'taubi' mean?",
        "choices": [
          "drizzling",
          "snow",
          "downpour",
          "to flash"
        ],
        "answer": 2,
        "explanation": "taubi = downpour.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-18",
        "prompt": "What does 'cila' mean?",
        "choices": [
          "to blow",
          "to shine",
          "to fall",
          "to flash"
        ],
        "answer": 1,
        "explanation": "cila = to shine.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-19",
        "prompt": "Which word means 'strong wind'?",
        "choices": [
          "bula ni cagi",
          "cagilaba",
          "uca cevata",
          "taubi"
        ],
        "answer": 0,
        "explanation": "bula ni cagi = strong wind.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-20",
        "prompt": "Which question word means 'how'?",
        "choices": [
          "cava",
          "vica",
          "vei",
          "vakacava"
        ],
        "answer": 3,
        "explanation": "The manual: question word 'vakacava' (how).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-21",
        "prompt": "What does 'E vakacava na draki nikua?' mean?",
        "choices": [
          "How was the weather yesterday?",
          "How will the weather be tomorrow?",
          "How is the weather today?",
          "How's the weather in America?"
        ],
        "answer": 2,
        "explanation": "nikua = today.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-22",
        "prompt": "What does 'E a vakacava na draki e nanoa?' mean?",
        "choices": [
          "How is the weather today?",
          "How was the weather yesterday?",
          "How will the weather be tomorrow?",
          "How's the weather in Fiji?"
        ],
        "answer": 1,
        "explanation": "The past marker 'a' and 'e nanoa' (yesterday).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-23",
        "prompt": "What does 'E na vakacava na draki ni mataka?' mean?",
        "choices": [
          "How will the weather be tomorrow?",
          "How was the weather yesterday?",
          "How is the weather today?",
          "How's the weather in America?"
        ],
        "answer": 0,
        "explanation": "'na' marks the future and 'ni mataka' is tomorrow.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-24",
        "prompt": "What does 'E vakacava na draki mai Merika?' mean?",
        "choices": [
          "How is the weather today?",
          "Is it the same as in Fiji?",
          "How will the weather be tomorrow?",
          "How's the weather in America?"
        ],
        "answer": 3,
        "explanation": "mai Merika = in America.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-25",
        "prompt": "Which letter is the past tense marker?",
        "choices": [
          "e",
          "na",
          "a",
          "ga"
        ],
        "answer": 2,
        "explanation": "The manual: a = past tense marker.",
        "choiceNotes": { "na": "na marks the future tense." },
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-26",
        "prompt": "What does 'E a tau na uca.' mean?",
        "choices": [
          "It is raining.",
          "It rained.",
          "It usually rains.",
          "It snowed."
        ],
        "answer": 1,
        "explanation": "E a tau na uca = It rained.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-27",
        "prompt": "What does 'E dau tau na uca' mean?",
        "choices": [
          "It usually rains",
          "It rained",
          "It is a downpour",
          "It will rain"
        ],
        "answer": 0,
        "explanation": "dau = usually.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-28",
        "prompt": "What does 'dau' mean?",
        "choices": [
          "yesterday",
          "different",
          "free",
          "usually"
        ],
        "answer": 3,
        "explanation": "dau = usually.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-29",
        "prompt": "What does 'daunivakasala' mean?",
        "choices": [
          "accountant",
          "sleepy head",
          "advisor",
          "big eater"
        ],
        "answer": 2,
        "explanation": "daunivakasala = advisor.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-30",
        "prompt": "What does 'daukana' mean?",
        "choices": [
          "advisor",
          "big eater",
          "accountant",
          "sleepy head"
        ],
        "answer": 1,
        "explanation": "daukana = big eater.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-31",
        "prompt": "What does 'daumoce' mean?",
        "choices": [
          "sleepy head",
          "advisor",
          "accountant",
          "big eater"
        ],
        "answer": 0,
        "explanation": "daumoce = sleepy head.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-32",
        "prompt": "What does 'daunifika' mean?",
        "choices": [
          "advisor",
          "sleepy head",
          "big eater",
          "accountant"
        ],
        "answer": 3,
        "explanation": "daunifika = accountant.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-33",
        "prompt": "Which is the correct fill for 'E draki ___' meaning the weather is good?",
        "choices": [
          "cila",
          "uca",
          "vinaka",
          "liwa"
        ],
        "answer": 2,
        "explanation": "E draki + vinaka/ca/katakata = the weather is good/bad/hot.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-34",
        "prompt": "What does 'E a lidi na yaseyase' mean?",
        "choices": [
          "It rained",
          "There was lightening",
          "It was a good weather",
          "The wind is blowing"
        ],
        "answer": 1,
        "explanation": "The manual's gloss: There was lightening.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-35",
        "prompt": "What does 'E liwa na cagi' mean?",
        "choices": [
          "The wind is blowing",
          "It's a strong wind",
          "The rain is falling",
          "The moon is shining"
        ],
        "answer": 0,
        "explanation": "liwa = to blow.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-36",
        "prompt": "What does 'E kaukaua na cagi' mean?",
        "choices": [
          "The wind is blowing gently",
          "The wind is blowing",
          "The rain is drizzling",
          "It's a strong wind"
        ],
        "answer": 3,
        "explanation": "kaukaua = strong.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-37",
        "prompt": "What does 'E mudre na cagi' mean?",
        "choices": [
          "It's a strong wind",
          "The wind is blowing",
          "The wind is blowing gently",
          "The rain is falling heavily"
        ],
        "answer": 2,
        "explanation": "mudre = blow gently.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-38",
        "prompt": "What does 'E tau bi na uca' mean?",
        "choices": [
          "The rain is drizzling",
          "The rain is falling heavily",
          "The rain is falling",
          "It's a strong wind"
        ],
        "answer": 1,
        "explanation": "tau bi = heavy fall.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-39",
        "prompt": "What does 'E mirimiri na uca' mean?",
        "choices": [
          "The rain is drizzling",
          "The rain is falling heavily",
          "The sun is shining",
          "The lightning flashes"
        ],
        "answer": 0,
        "explanation": "mirimiri = drizzling.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-40",
        "prompt": "What does 'E tibi na liva' mean?",
        "choices": [
          "The wind is blowing",
          "The rain is drizzling",
          "The moon is shining",
          "The lightning flashes"
        ],
        "answer": 3,
        "explanation": "tibi = to flash.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-41",
        "prompt": "Practice 4 (dina or lasu): 'E cila na vula.' The moon is shining.",
        "choices": [
          "lasu (false)",
          "it means the sun",
          "dina (true)",
          "it is a question"
        ],
        "answer": 2,
        "explanation": "cila na siga/kalokalo/vula: the sun, stars or moon shine.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-42",
        "prompt": "Practice 4 (dina or lasu): 'E mirimiri na siga.'",
        "choices": [
          "dina (true)",
          "lasu (false)",
          "dina, it is heavy rain",
          "it is a question"
        ],
        "answer": 1,
        "explanation": "mirimiri describes drizzling rain, not the sun.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-43",
        "prompt": "Practice 4 (dina or lasu): 'E cila na cagi.'",
        "choices": [
          "lasu (false)",
          "dina (true)",
          "dina, the wind shines",
          "it means the rain"
        ],
        "answer": 0,
        "explanation": "cila goes with siga, kalokalo or vula; the wind blows (liwa).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-44",
        "prompt": "What does 'dina se lasu' ask you to decide?",
        "choices": [
          "day or night",
          "hot or cold",
          "near or far",
          "true or false"
        ],
        "answer": 3,
        "explanation": "Practice 4: True or False (dina se lasu).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-45",
        "prompt": "What does 'iviu' mean?",
        "choices": [
          "jacket",
          "sky",
          "umbrella",
          "horizon"
        ],
        "answer": 2,
        "explanation": "Iviu = umbrella.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-46",
        "prompt": "What does 'wasawasa' mean?",
        "choices": [
          "sky",
          "sea/ocean",
          "horizon",
          "rough"
        ],
        "answer": 1,
        "explanation": "wasawasa = sea/ocean.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-47",
        "prompt": "What does 'Vualiku' mean?",
        "choices": [
          "north",
          "south",
          "east",
          "west"
        ],
        "answer": 0,
        "explanation": "Vualiku = north.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-48",
        "prompt": "What does 'Tokalau' mean?",
        "choices": [
          "north",
          "south",
          "west",
          "east"
        ],
        "answer": 3,
        "explanation": "Tokalau = east.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-49",
        "prompt": "What does 'cagilaba /cava' mean?",
        "choices": [
          "strong wind",
          "knots",
          "cyclone",
          "sea/ocean"
        ],
        "answer": 2,
        "explanation": "cagilaba/cava = cyclone.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit31-m-50",
        "prompt": "Type the Fijian for 'weather'",
        "answer": "draki",
        "explanation": "draki = Weather.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit31-m-51",
        "prompt": "Type the Fijian for 'rain'",
        "answer": "uca",
        "explanation": "uca = Rain.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit31-m-52",
        "prompt": "Type the Fijian for 'cold'",
        "answer": "batabata",
        "explanation": "batabata = Cold.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit31-m-53",
        "prompt": "Type the Fijian for 'umbrella'",
        "answer": "iviu",
        "explanation": "Iviu = umbrella.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit31-m-54",
        "prompt": "Type the Fijian for 'to shine'",
        "answer": "cila",
        "explanation": "cila = to shine.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit31-m-55",
        "prompt": "Type the Fijian for 'different'",
        "answer": "duidui",
        "explanation": "duidui = Different.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit31-m-56",
        "prompt": "Build: 'How is the weather today?'",
        "words": [
          "e",
          "vakacava",
          "na",
          "draki",
          "nikua",
          "a",
          "mataka"
        ],
        "answer": "E vakacava na draki nikua?",
        "explanation": "vakacava = how; nikua = today.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit31-m-57",
        "prompt": "Build: 'How was the weather yesterday?'",
        "words": [
          "e",
          "a",
          "vakacava",
          "na",
          "draki",
          "e",
          "nanoa",
          "na",
          "nikua"
        ],
        "answer": "E a vakacava na draki e nanoa?",
        "explanation": "The past marker 'a' follows E.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit31-m-58",
        "prompt": "Build: 'It rained.'",
        "words": [
          "e",
          "a",
          "tau",
          "na",
          "uca",
          "dau",
          "cila"
        ],
        "answer": "E a tau na uca.",
        "explanation": "E a tau na uca = It rained.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit31-m-59",
        "prompt": "Build: 'The wind is blowing.'",
        "words": [
          "e",
          "liwa",
          "na",
          "cagi",
          "tau",
          "uca"
        ],
        "answer": "E liwa na cagi.",
        "explanation": "liwa = to blow.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit31-m-60",
        "prompt": "E vakacava na ___ nikua?",
        "translation": "How is the weather today?",
        "answer": "draki",
        "explanation": "draki = Weather.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit31-m-62",
        "prompt": "E ___ na siga.",
        "translation": "The sun is shining.",
        "answer": "cila",
        "explanation": "cila = to shine.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit31-m-63",
        "prompt": "E tau na ___.",
        "translation": "The rain is falling.",
        "answer": "uca",
        "explanation": "uca = Rain.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit31-m-64",
        "prompt": "E ___ na cagi.",
        "translation": "The wind is blowing.",
        "answer": "liwa",
        "explanation": "liwa = to blow.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit31-m-65",
        "prompt": "E ___ sara.",
        "translation": "It's totally different.",
        "answer": "duidui",
        "explanation": "Jeff: E duidui sara.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-66",
        "prompt": "What does 'Sega! E duidui sara.' mean?",
        "choices": [
          "No! It's the same.",
          "No! It's totally different.",
          "Yes, it is cold.",
          "How different?"
        ],
        "answer": 1,
        "explanation": "Jeff's answer in the dialogue.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-67",
        "prompt": "What does 'E duidui vakacava?' mean?",
        "choices": [
          "How different?",
          "Is it the same as in Fiji?",
          "How is the weather today?",
          "It's totally different."
        ],
        "answer": 0,
        "explanation": "vakacava = how.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-68",
        "prompt": "What does 'Ena draki vinaka.' mean?",
        "choices": [
          "It was good.",
          "It rained.",
          "It is cold.",
          "It will be good."
        ],
        "answer": 3,
        "explanation": "Emosi's answer about tomorrow: 'It will be good.'",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-69",
        "prompt": "What does 'E tautauvata kei na draki i Viti?' ask in the dialogue?",
        "choices": [
          "Is it different from America?",
          "How is Fiji?",
          "Is it the same as in Fiji?",
          "Is it cold in Fiji?"
        ],
        "answer": 2,
        "explanation": "Jo asks Jeff: is it the same as in Fiji?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-70",
        "prompt": "In the dialogue, what does Emosi say about yesterday's afternoon?",
        "choices": [
          "It snowed",
          "It rained and was windy",
          "It was cold",
          "It was calm and dry"
        ],
        "answer": 1,
        "explanation": "E a taubi na uca ka bula talega na cagi.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-71",
        "prompt": "In the dialogue, 'E dau lutu na uca cevata ena vula i batabata' says what about America?",
        "choices": [
          "It sometimes snows",
          "It is always hot",
          "It never rains",
          "It is humid"
        ],
        "answer": 0,
        "explanation": "uca cevata = snow; the dialogue says it snows and is very cold in America.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit31-m-72",
        "prompt": "What does 'E katakata sara i Viti' say?",
        "choices": [
          "It's very cold in Fiji",
          "It snows in Fiji",
          "Fiji is the same as America",
          "It's very hot in Fiji"
        ],
        "answer": 3,
        "explanation": "katakata = hot.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit31-m-73",
        "prompt": "Build: 'No! It's totally different.'",
        "words": [
          "sega",
          "e",
          "duidui",
          "sara",
          "tautauvata",
          "na"
        ],
        "answer": "Sega! E duidui sara.",
        "explanation": "Jeff's answer.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit31-m-74",
        "prompt": "Build: 'How different?'",
        "words": [
          "e",
          "duidui",
          "vakacava",
          "a",
          "draki"
        ],
        "answer": "E duidui vakacava?",
        "explanation": "Emosi's question.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit31-m-75",
        "prompt": "Build: 'It will be good.'",
        "words": [
          "ena",
          "draki",
          "vinaka",
          "a",
          "uca"
        ],
        "answer": "Ena draki vinaka.",
        "explanation": "Emosi's answer.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit31-m-76",
        "prompt": "Ena draki ___.",
        "translation": "It will be good.",
        "answer": "vinaka",
        "explanation": "Emosi: Ena draki vinaka.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit31-m-77",
        "prompt": "E duidui ___?",
        "translation": "How different?",
        "answer": "vakacava",
        "explanation": "vakacava = how.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit31-m-78",
        "prompt": "Vakacava na draki mai ___?",
        "translation": "What's the weather like in America?",
        "answer": "Merika",
        "explanation": "Jo's question to Jeff.",
        "sources": [
          "[14]"
        ]
      }
    ],
    "skills": [
      31
    ],
    "manualPages": "51-55"
  },
  "unit32": {
    "title": "Numbers and counting",
    "description": "Count from 1 to 100 and ask how many.",
    "xp": 150,
    "sessionSize": 10,
    "note": "Numbers 1-10 are dua, rua, tolu, va, lima, ono, vitu, walu, ciwa, tini. For 11-19 add tini and ka (and) in front of the number: tinikadua, tinikarua. Twenty and up put the number first and add sagavulu (-ty): ruasagavulu, tolusagavulu; 21 is ruasagavulu ka dua and 100 is duanadrau. Unlike adjectives, numbers come before the noun after the verbal particle 'e': E rua na motoka. Fijian has no separate plural noun form, so the number shows singular or plural; 'sega' replaces the number for none, and 'vica' means how many (with people add 'lewe'). (iTaukei Language Training Manual, Lesson 9)",
    "culture": [
      {
        "text": "Fijian time as they say is the enemy of progress; when engaging with the locals it is important to work with time or else there will be no moving forward.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 9"
      },
      {
        "text": "Counting is used when shopping in canteens, supermarkets and markets, and when selling goods and providing services.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 9"
      },
      {
        "text": "Understanding counting in iTaukei keeps buying and selling of goods and services flowing when you communicate with locals.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 9"
      }
    ],
    "exercises": [
      {
        "type": "matching",
        "id": "unit32-m-1",
        "prompt": "Match the numbers 1-5.",
        "pairs": [
          {
            "fijian": "Dua",
            "english": "One"
          },
          {
            "fijian": "Rua",
            "english": "Two"
          },
          {
            "fijian": "Tolu",
            "english": "Three"
          },
          {
            "fijian": "Va",
            "english": "Four"
          },
          {
            "fijian": "Lima",
            "english": "Five"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit32-m-2",
        "prompt": "Match the numbers 6-10.",
        "pairs": [
          {
            "fijian": "Ono",
            "english": "Six"
          },
          {
            "fijian": "Vitu",
            "english": "Seven"
          },
          {
            "fijian": "Walu",
            "english": "Eight"
          },
          {
            "fijian": "Ciwa",
            "english": "Nine"
          },
          {
            "fijian": "Tini",
            "english": "Ten"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit32-m-3",
        "prompt": "Match the numbers 11-15.",
        "pairs": [
          {
            "fijian": "Tinikadua",
            "english": "11"
          },
          {
            "fijian": "Tinikarua",
            "english": "12"
          },
          {
            "fijian": "Tinikatolu",
            "english": "13"
          },
          {
            "fijian": "Tinikava",
            "english": "14"
          },
          {
            "fijian": "Tinikalima",
            "english": "15"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit32-m-4",
        "prompt": "Match the numbers 16-20.",
        "pairs": [
          {
            "fijian": "Tinikaono",
            "english": "16"
          },
          {
            "fijian": "Tinikavitu",
            "english": "17"
          },
          {
            "fijian": "Tinikawalu",
            "english": "18"
          },
          {
            "fijian": "Tinikaciwa",
            "english": "19"
          },
          {
            "fijian": "Ruasagavulu",
            "english": "20"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit32-m-5",
        "prompt": "Match the tens.",
        "pairs": [
          {
            "fijian": "Tolusagavulu",
            "english": "30"
          },
          {
            "fijian": "Vasagavulu",
            "english": "40"
          },
          {
            "fijian": "Limasagavulu",
            "english": "50"
          },
          {
            "fijian": "Onosagavulu",
            "english": "60"
          },
          {
            "fijian": "Vitusagavulu",
            "english": "70"
          },
          {
            "fijian": "Walusagavulu",
            "english": "80"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit32-m-6",
        "prompt": "Match the large numbers.",
        "pairs": [
          {
            "fijian": "Ciwasagavulu",
            "english": "90"
          },
          {
            "fijian": "Duanadrau",
            "english": "100"
          },
          {
            "fijian": "Ruasagavulu ka dua",
            "english": "21"
          },
          {
            "fijian": "Ruasagavulu ka rua",
            "english": "22"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit32-m-7",
        "prompt": "Match the sentences.",
        "pairs": [
          {
            "fijian": "E rua na motoka.",
            "english": "There are two cars."
          },
          {
            "fijian": "E rua na noqu lori.",
            "english": "I have two trucks."
          },
          {
            "fijian": "E dua na nomu koli.",
            "english": "You have one dog."
          },
          {
            "fijian": "E tolu na nona talevoni.",
            "english": "She has three phones."
          },
          {
            "fijian": "E sega na kakana.",
            "english": "There is no food."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit32-m-8",
        "prompt": "Match the 'how many' questions.",
        "pairs": [
          {
            "fijian": "E vica na koli?",
            "english": "How many dogs are there?"
          },
          {
            "fijian": "E vica na nomu koli?",
            "english": "How many dogs do you have?"
          },
          {
            "fijian": "E lewe vica na gone?",
            "english": "How many children are there?"
          },
          {
            "fijian": "E lewe vica na luvemu?",
            "english": "How many children do you have?"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-9",
        "prompt": "What does 'Dua' mean?",
        "choices": [
          "Four",
          "One",
          "Six",
          "Eight"
        ],
        "answer": 1,
        "explanation": "Dua = One (1).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-10",
        "prompt": "What does 'Rua' mean?",
        "choices": [
          "Two",
          "Five",
          "Seven",
          "Nine"
        ],
        "answer": 0,
        "explanation": "Rua = Two (2).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-11",
        "prompt": "What does 'Tolu' mean?",
        "choices": [
          "Six",
          "Eight",
          "Ten",
          "Three"
        ],
        "answer": 3,
        "explanation": "Tolu = Three (3).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-12",
        "prompt": "What does 'Va' mean?",
        "choices": [
          "Seven",
          "Nine",
          "Four",
          "One"
        ],
        "answer": 2,
        "explanation": "Va = Four (4).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-13",
        "prompt": "What does 'Lima' mean?",
        "choices": [
          "Eight",
          "Five",
          "Ten",
          "Two"
        ],
        "answer": 1,
        "explanation": "Lima = Five (5).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-14",
        "prompt": "What does 'Ono' mean?",
        "choices": [
          "Six",
          "Nine",
          "One",
          "Three"
        ],
        "answer": 0,
        "explanation": "Ono = Six (6).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-15",
        "prompt": "What does 'Vitu' mean?",
        "choices": [
          "Ten",
          "Two",
          "Four",
          "Seven"
        ],
        "answer": 3,
        "explanation": "Vitu = Seven (7).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-16",
        "prompt": "What does 'Walu' mean?",
        "choices": [
          "One",
          "Three",
          "Eight",
          "Five"
        ],
        "answer": 2,
        "explanation": "Walu = Eight (8).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-17",
        "prompt": "What does 'Ciwa' mean?",
        "choices": [
          "Two",
          "Nine",
          "Four",
          "Six"
        ],
        "answer": 1,
        "explanation": "Ciwa = Nine (9).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-18",
        "prompt": "What does 'Tini' mean?",
        "choices": [
          "Ten",
          "Three",
          "Five",
          "Seven"
        ],
        "answer": 0,
        "explanation": "Tini = Ten (10).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-19",
        "prompt": "How do you say '1' in Fijian?",
        "choices": [
          "Tolu",
          "Lima",
          "Vitu",
          "Dua"
        ],
        "answer": 3,
        "explanation": "1 is Dua.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-20",
        "prompt": "How do you say '3' in Fijian?",
        "choices": [
          "Lima",
          "Vitu",
          "Tolu",
          "Ciwa"
        ],
        "answer": 2,
        "explanation": "3 is Tolu.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-21",
        "prompt": "How do you say '5' in Fijian?",
        "choices": [
          "Vitu",
          "Lima",
          "Ciwa",
          "Dua"
        ],
        "answer": 1,
        "explanation": "5 is Lima.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-22",
        "prompt": "How do you say '7' in Fijian?",
        "choices": [
          "Vitu",
          "Ciwa",
          "Dua",
          "Tolu"
        ],
        "answer": 0,
        "explanation": "7 is Vitu.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-23",
        "prompt": "How do you say '9' in Fijian?",
        "choices": [
          "Dua",
          "Tolu",
          "Lima",
          "Ciwa"
        ],
        "answer": 3,
        "explanation": "9 is Ciwa.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit32-m-24",
        "prompt": "Type the Fijian for 'one' (1)",
        "answer": "dua",
        "explanation": "Dua = One.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit32-m-25",
        "prompt": "Type the Fijian for 'three' (3)",
        "answer": "tolu",
        "explanation": "Tolu = Three.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit32-m-26",
        "prompt": "Type the Fijian for 'five' (5)",
        "answer": "lima",
        "explanation": "Lima = Five.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit32-m-27",
        "prompt": "Type the Fijian for 'seven' (7)",
        "answer": "vitu",
        "explanation": "Vitu = Seven.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit32-m-28",
        "prompt": "Type the Fijian for 'nine' (9)",
        "answer": "ciwa",
        "explanation": "Ciwa = Nine.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit32-m-29",
        "prompt": "Type the Fijian for 'eleven' (11)",
        "answer": "tinikadua",
        "explanation": "11-19 are formed with tini + ka + the number.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit32-m-30",
        "prompt": "Type the Fijian for 'fifteen' (15)",
        "answer": "tinikalima",
        "explanation": "tini + ka + lima.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit32-m-31",
        "prompt": "Type the Fijian for 'nineteen' (19)",
        "answer": "tinikaciwa",
        "explanation": "tini + ka + ciwa.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit32-m-32",
        "prompt": "Type the Fijian for 'twenty' (20)",
        "answer": "ruasagavulu",
        "explanation": "rua (two) + sagavulu (-ty).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit32-m-33",
        "prompt": "Type the Fijian for 'fifty' (50)",
        "answer": "limasagavulu",
        "explanation": "lima (five) + sagavulu.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit32-m-34",
        "prompt": "Type the Fijian for 'one hundred' (100)",
        "answer": "duanadrau",
        "explanation": "100 is Duanadrau.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-35",
        "prompt": "What number is 'Tinikatolu'?",
        "choices": [
          "11",
          "12",
          "13",
          "15"
        ],
        "answer": 2,
        "explanation": "Tinikatolu = tini + ka + the number = 13.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-36",
        "prompt": "What number is 'Tinikava'?",
        "choices": [
          "11",
          "14",
          "12",
          "15"
        ],
        "answer": 1,
        "explanation": "Tinikava = tini + ka + the number = 14.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-37",
        "prompt": "What number is 'Tinikaono'?",
        "choices": [
          "16",
          "11",
          "12",
          "15"
        ],
        "answer": 0,
        "explanation": "Tinikaono = tini + ka + the number = 16.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-38",
        "prompt": "What number is 'Tinikavitu'?",
        "choices": [
          "11",
          "12",
          "15",
          "17"
        ],
        "answer": 3,
        "explanation": "Tinikavitu = tini + ka + the number = 17.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-39",
        "prompt": "What number is 'Tinikawalu'?",
        "choices": [
          "11",
          "12",
          "18",
          "15"
        ],
        "answer": 2,
        "explanation": "Tinikawalu = tini + ka + the number = 18.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-40",
        "prompt": "What number is 'Ruasagavulu ka dua'?",
        "choices": [
          "22",
          "21",
          "12",
          "20"
        ],
        "answer": 1,
        "explanation": "Ruasagavulu ka dua = 21 (twenty and one).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-41",
        "prompt": "What number is 'Ruasagavulu ka rua'?",
        "choices": [
          "22",
          "21",
          "12",
          "20"
        ],
        "answer": 0,
        "explanation": "Ruasagavulu ka rua = 22.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-42",
        "prompt": "What number is 'Tolusagavulu'?",
        "choices": [
          "20",
          "40",
          "50",
          "30"
        ],
        "answer": 3,
        "explanation": "Tolusagavulu = 30.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-43",
        "prompt": "What number is 'Vasagavulu'?",
        "choices": [
          "30",
          "50",
          "40",
          "60"
        ],
        "answer": 2,
        "explanation": "Vasagavulu = 40.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-44",
        "prompt": "What number is 'Limasagavulu'?",
        "choices": [
          "40",
          "50",
          "60",
          "70"
        ],
        "answer": 1,
        "explanation": "Limasagavulu = 50.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-45",
        "prompt": "What number is 'Onosagavulu'?",
        "choices": [
          "60",
          "20",
          "30",
          "40"
        ],
        "answer": 0,
        "explanation": "Onosagavulu = 60.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-46",
        "prompt": "What number is 'Vitusagavulu'?",
        "choices": [
          "30",
          "40",
          "50",
          "70"
        ],
        "answer": 3,
        "explanation": "Vitusagavulu = 70.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-47",
        "prompt": "What number is 'Walusagavulu'?",
        "choices": [
          "40",
          "50",
          "80",
          "60"
        ],
        "answer": 2,
        "explanation": "Walusagavulu = 80.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-48",
        "prompt": "What are 11-19 formed from?",
        "choices": [
          "the number plus sagavulu",
          "tini and ka (and) plus the number",
          "sega plus the number",
          "lewe plus the number"
        ],
        "answer": 1,
        "explanation": "11-19 are formed by adding tini (ten) and ka (and) to the cardinal number.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-49",
        "prompt": "What does 'sagavulu' correspond to?",
        "choices": [
          "-ty (as in twenty)",
          "and",
          "ten",
          "hundred"
        ],
        "answer": 0,
        "explanation": "Rua (two) followed by sagavulu (-ty).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-50",
        "prompt": "Where do numbers go relative to the noun?",
        "choices": [
          "After the noun",
          "At the end of the sentence",
          "Replacing the noun",
          "Before the noun"
        ],
        "answer": 3,
        "explanation": "Numbers are an exception to the rule that adjectives follow nouns; they precede the noun.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-51",
        "prompt": "Which particle is used before numbers rather than 'na'?",
        "choices": [
          "sa",
          "ni",
          "e",
          "mai"
        ],
        "answer": 2,
        "explanation": "The verbal particle 'e' is used before numbers; 'na' precedes the noun.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-52",
        "prompt": "What does 'E rua na motoka.' mean?",
        "choices": [
          "I have two cars.",
          "There are two cars.",
          "There is no car.",
          "How many cars?"
        ],
        "answer": 1,
        "explanation": "E rua na motoka = There are two cars.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-53",
        "prompt": "What does 'E rua na noqu lori.' mean?",
        "choices": [
          "I have two trucks.",
          "You have two trucks.",
          "There are two trucks.",
          "She has two trucks."
        ],
        "answer": 0,
        "explanation": "noqu marks 'my'; E rua na noqu lori = I have two trucks.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-54",
        "prompt": "What does 'E dua na nomu koli.' mean?",
        "choices": [
          "I have one dog.",
          "She has one dog.",
          "There is no dog.",
          "You have one dog."
        ],
        "answer": 3,
        "explanation": "nomu = your: You have one dog.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-55",
        "prompt": "What does 'E tolu na nona talevoni.' mean?",
        "choices": [
          "I have three phones.",
          "You have three phones.",
          "She has three phones.",
          "There are three dogs."
        ],
        "answer": 2,
        "explanation": "nona = her: She has three phones.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-56",
        "prompt": "Which possessive is used in 'I have two trucks'?",
        "choices": [
          "nomu",
          "noqu",
          "nona",
          "na"
        ],
        "answer": 1,
        "explanation": "E rua na noqu lori.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-57",
        "prompt": "Which possessive is used in 'You have one dog'?",
        "choices": [
          "nomu",
          "noqu",
          "nona",
          "na"
        ],
        "answer": 0,
        "explanation": "E dua na nomu koli.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-58",
        "prompt": "Which possessive is used in 'She has three phones'?",
        "choices": [
          "noqu",
          "nomu",
          "na",
          "nona"
        ],
        "answer": 3,
        "explanation": "E tolu na nona talevoni.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-59",
        "prompt": "What does 'motoka' mean in 'E rua na motoka'?",
        "choices": [
          "truck",
          "phone",
          "car",
          "dog"
        ],
        "answer": 2,
        "explanation": "E rua na motoka = There are two cars.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-60",
        "prompt": "What does 'lori' mean in 'E rua na noqu lori'?",
        "choices": [
          "car",
          "truck",
          "phone",
          "dog"
        ],
        "answer": 1,
        "explanation": "I have two trucks.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-61",
        "prompt": "What does 'koli' mean?",
        "choices": [
          "dog",
          "truck",
          "phone",
          "food"
        ],
        "answer": 0,
        "explanation": "E dua na nomu koli = You have one dog.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-62",
        "prompt": "What does 'talevoni' mean?",
        "choices": [
          "car",
          "dog",
          "child",
          "phone"
        ],
        "answer": 3,
        "explanation": "E tolu na nona talevoni = She has three phones.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-63",
        "prompt": "What does 'kakana' mean?",
        "choices": [
          "dog",
          "phone",
          "food",
          "truck"
        ],
        "answer": 2,
        "explanation": "E sega na kakana = There is no food.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-64",
        "prompt": "What does 'E sega na kakana.' mean?",
        "choices": [
          "There are two foods.",
          "There is no food.",
          "I have food.",
          "How much food?"
        ],
        "answer": 1,
        "explanation": "'sega' replaces the number to say there is none.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-65",
        "prompt": "What word replaces the number to say there is none of something?",
        "choices": [
          "sega",
          "lewe",
          "vica",
          "sa"
        ],
        "answer": 0,
        "explanation": "Negative numeral: use sega in place of the number.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-66",
        "prompt": "What does 'vica' mean?",
        "choices": [
          "how",
          "where",
          "what",
          "how many"
        ],
        "answer": 3,
        "explanation": "The interrogative 'vica' means how many.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-67",
        "prompt": "Which word is added with people (how many people)?",
        "choices": [
          "sega",
          "noqu",
          "lewe",
          "tini"
        ],
        "answer": 2,
        "explanation": "With people, add the word lewe.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-68",
        "prompt": "What does 'E vica na koli?' mean?",
        "choices": [
          "How many dogs do you have?",
          "How many dogs are there?",
          "How many children are there?",
          "There are two dogs."
        ],
        "answer": 1,
        "explanation": "E vica na koli?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-69",
        "prompt": "What does 'E vica na nomu koli?' mean?",
        "choices": [
          "How many dogs do you have?",
          "How many dogs are there?",
          "How many children do you have?",
          "You have one dog."
        ],
        "answer": 0,
        "explanation": "nomu = your.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-70",
        "prompt": "What does 'E lewe vica na gone?' mean?",
        "choices": [
          "How many dogs are there?",
          "How many children do you have?",
          "I have two children.",
          "How many children are there?"
        ],
        "answer": 3,
        "explanation": "gone = children (child).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-71",
        "prompt": "What does 'E lewe vica na luvemu?' mean?",
        "choices": [
          "How many children are there?",
          "How many dogs do you have?",
          "How many children do you have?",
          "She has three children."
        ],
        "answer": 2,
        "explanation": "luvemu = your children.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit32-m-72",
        "prompt": "How do Fijian nouns show plural?",
        "choices": [
          "An 's' is added",
          "The number before the noun shows it",
          "A special plural ending",
          "The article changes to 'ni'"
        ],
        "answer": 1,
        "explanation": "There are no separate singular and plural noun forms; the number coming before the noun indicates which.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit32-m-73",
        "prompt": "Build: 'There are two cars.'",
        "words": [
          "e",
          "rua",
          "na",
          "motoka",
          "tolu",
          "koli"
        ],
        "answer": "E rua na motoka.",
        "explanation": "E + number + na + noun.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit32-m-74",
        "prompt": "Build: 'I have two trucks.'",
        "words": [
          "e",
          "rua",
          "na",
          "noqu",
          "lori",
          "nomu",
          "koli"
        ],
        "answer": "E rua na noqu lori.",
        "explanation": "Add the possessive before the noun.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit32-m-75",
        "prompt": "Build: 'You have one dog.'",
        "words": [
          "e",
          "dua",
          "na",
          "nomu",
          "koli",
          "noqu",
          "lori"
        ],
        "answer": "E dua na nomu koli.",
        "explanation": "nomu = your.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit32-m-76",
        "prompt": "Build: 'She has three phones.'",
        "words": [
          "e",
          "tolu",
          "na",
          "nona",
          "talevoni",
          "noqu",
          "motoka"
        ],
        "answer": "E tolu na nona talevoni.",
        "explanation": "nona = her.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit32-m-77",
        "prompt": "Build: 'There is no food.'",
        "words": [
          "e",
          "sega",
          "na",
          "kakana",
          "dua",
          "koli"
        ],
        "answer": "E sega na kakana.",
        "explanation": "sega replaces the number.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit32-m-78",
        "prompt": "Build: 'How many dogs do you have?'",
        "words": [
          "e",
          "vica",
          "na",
          "nomu",
          "koli",
          "lewe",
          "gone"
        ],
        "answer": "E vica na nomu koli?",
        "explanation": "vica = how many.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit32-m-79",
        "prompt": "E ___ na motoka.",
        "translation": "There are two cars.",
        "answer": "rua",
        "explanation": "E rua na motoka.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit32-m-80",
        "prompt": "E dua na ___ koli.",
        "translation": "You have one dog.",
        "answer": "nomu",
        "explanation": "nomu = your.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit32-m-81",
        "prompt": "E tolu na ___ talevoni.",
        "translation": "She has three phones.",
        "answer": "nona",
        "explanation": "nona = her.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit32-m-82",
        "prompt": "E ___ na kakana.",
        "translation": "There is no food.",
        "answer": "sega",
        "explanation": "sega replaces the number.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit32-m-83",
        "prompt": "E ___ na koli?",
        "translation": "How many dogs are there?",
        "answer": "vica",
        "explanation": "vica = how many.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit32-m-84",
        "prompt": "E lewe vica na ___?",
        "translation": "How many children are there?",
        "answer": "gone",
        "explanation": "With people, add lewe.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit32-m-85",
        "prompt": "E rua na ___ lori.",
        "translation": "I have two trucks.",
        "answer": "noqu",
        "explanation": "noqu = my.",
        "sources": [
          "[14]"
        ]
      }
    ],
    "skills": [
      32
    ],
    "manualPages": "56-60"
  },
  "unit33": {
    "title": "Telling time, days and months",
    "description": "Ask the time, name days and months, and talk about birthdays.",
    "xp": 150,
    "sessionSize": 10,
    "note": "Telling time uses e + number + na + noun, with 'e' replaced by 'sa' for the present: Sa vica beka na kaloko? Sa tolu na kaloko. For minutes past use Sa oti na (hour) ena (minutes) na miniti; for minutes to use Sa vo e (minutes) na miniti me (hour); half past is Sa veimama na (hour). Ask the day with Na siga cava nikua? Ordinals are formed with 'i ka' before a number (Na i ka va ni siga), first is imatai, and the prefix 'vaka' makes numbers of frequency (vakatolu, vakarua). (iTaukei Language Training Manual, Lesson 9)",
    "culture": [
      {
        "text": "Fijian time as they say is the enemy of progress; when engaging with the locals it is important to work with time or else there will be no moving forward.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 9"
      },
      {
        "text": "Days and months are important so that activity planning and delivery are effective; use them when conversing with relatives, friends and counterparts.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 9"
      },
      {
        "text": "The manual's homework asks you to write the time you usually go to bed, get up, and have breakfast and dinner, and share it in class the next day.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 9"
      },
      {
        "text": "The manual suggests explaining other non-verbal gestures you know, for example what a wink means to Fijians in general.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 9"
      }
    ],
    "exercises": [
      {
        "type": "dialogue",
        "id": "unit33-dialogue",
        "title": "When is your birthday?",
        "prompt": "When is your birthday?: pick each of your replies.",
        "turns": [
          {
            "speaker": "Savenaca",
            "fijian": "O sa yabaki vica?",
            "english": "How old are you?"
          },
          {
            "speaker": "Carl",
            "fijian": "Au sa yabaki ruasagavulukalima. O iko?",
            "english": "I'm 25 years old. How about you?",
            "choices": [
              "Au sa yabaki ruasagavulukalima. O iko?",
              "Na i ka tinikalima ni siga ni vula o Okosita.",
              "Sa tolu na kaloko."
            ],
            "answer": 0
          },
          {
            "speaker": "Savenaca",
            "fijian": "Au sa yabaki tinikawalu.",
            "english": "I'm 18."
          },
          {
            "speaker": "Carl",
            "fijian": "O a sucu ena gauna cava?",
            "english": "When is your birthday?",
            "choices": [
              "O sa yabaki vica?",
              "O a sucu ena gauna cava?",
              "Sa vica beka na kaloko?"
            ],
            "answer": 1
          },
          {
            "speaker": "Savenaca",
            "fijian": "Na i ka tinikalima ni siga ni vula o Okosita.",
            "english": "August 15th."
          }
        ],
        "sources": [
          "[14]"
        ],
        "note": "Carl and Savenaca ask about age and birthdays (iTaukei Language Training Manual, p. 69)."
      },
      {
        "type": "matching",
        "id": "unit33-m-1",
        "prompt": "Match the days of the week.",
        "pairs": [
          {
            "fijian": "Moniti",
            "english": "Monday"
          },
          {
            "fijian": "Tusiti",
            "english": "Tuesday"
          },
          {
            "fijian": "Vukelulu",
            "english": "Wednesday"
          },
          {
            "fijian": "Lotulevu",
            "english": "Thursday"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit33-m-2",
        "prompt": "Match the days of the week.",
        "pairs": [
          {
            "fijian": "Vakaraubuka",
            "english": "Friday"
          },
          {
            "fijian": "Vakarauwai",
            "english": "Saturday"
          },
          {
            "fijian": "Sigatabu",
            "english": "Sunday"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit33-m-3",
        "prompt": "Match the months.",
        "pairs": [
          {
            "fijian": "Janueri",
            "english": "January"
          },
          {
            "fijian": "Veverueri",
            "english": "February"
          },
          {
            "fijian": "Maji",
            "english": "March"
          },
          {
            "fijian": "Epereli",
            "english": "April"
          },
          {
            "fijian": "Me",
            "english": "May"
          },
          {
            "fijian": "Jiune",
            "english": "June"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit33-m-4",
        "prompt": "Match the months.",
        "pairs": [
          {
            "fijian": "Jiulai",
            "english": "July"
          },
          {
            "fijian": "Okosita",
            "english": "August"
          },
          {
            "fijian": "Seviteba",
            "english": "September"
          },
          {
            "fijian": "Okotova",
            "english": "October"
          },
          {
            "fijian": "Noveba",
            "english": "November"
          },
          {
            "fijian": "Tiseba",
            "english": "December"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit33-m-5",
        "prompt": "Match the time words.",
        "pairs": [
          {
            "fijian": "gauna qo",
            "english": "this time"
          },
          {
            "fijian": "ena bogi",
            "english": "last night"
          },
          {
            "fijian": "bogi nikua",
            "english": "tonight"
          },
          {
            "fijian": "sigalevu",
            "english": "noon"
          },
          {
            "fijian": "nimataka",
            "english": "tomorrow"
          },
          {
            "fijian": "nikua",
            "english": "today"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit33-m-6",
        "prompt": "Match the time words.",
        "pairs": [
          {
            "fijian": "nanoa",
            "english": "yesterday"
          },
          {
            "fijian": "macawa qo",
            "english": "this week"
          },
          {
            "fijian": "ena so na gauna",
            "english": "sometimes"
          },
          {
            "fijian": "dau",
            "english": "usually"
          },
          {
            "fijian": "gauna",
            "english": "time"
          },
          {
            "fijian": "siga",
            "english": "day"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit33-m-7",
        "prompt": "Match the time words.",
        "pairs": [
          {
            "fijian": "mataka",
            "english": "morning"
          },
          {
            "fijian": "bogi",
            "english": "night"
          },
          {
            "fijian": "macawa",
            "english": "week"
          },
          {
            "fijian": "vula",
            "english": "month"
          },
          {
            "fijian": "yabaki",
            "english": "year"
          },
          {
            "fijian": "yakavi",
            "english": "afternoon/ evening"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit33-m-8",
        "prompt": "Match the time to the Fijian (1).",
        "pairs": [
          {
            "fijian": "Sa oti na dua ena lima na miniti",
            "english": "1:05"
          },
          {
            "fijian": "Sa vo e tinikalima na miniti me tolu",
            "english": "2:45"
          },
          {
            "fijian": "Sa oti na tolu ena ruasagavulu na miniti",
            "english": "3:20"
          },
          {
            "fijian": "Sa vo e tini na miniti me lima",
            "english": "4:50"
          },
          {
            "fijian": "Sa oti na lima ena tinikalima na miniti",
            "english": "5:15"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit33-m-9",
        "prompt": "Match the time to the Fijian (2).",
        "pairs": [
          {
            "fijian": "Sa veimama na vitu",
            "english": "7:30"
          },
          {
            "fijian": "Sa vo e tinikalima na miniti me ciwa",
            "english": "8:45"
          },
          {
            "fijian": "Sa ciwa na kaloko",
            "english": "9:00"
          },
          {
            "fijian": "Sa veimama na tini",
            "english": "10:30"
          },
          {
            "fijian": "Sa oti na tinikadua ena tinikalima na miniti",
            "english": "11:15"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit33-m-10",
        "prompt": "Match the time questions.",
        "pairs": [
          {
            "fijian": "Sa vica beka na kaloko?",
            "english": "What time is it?"
          },
          {
            "fijian": "Sa tolu na kaloko.",
            "english": "It's three o'clock."
          },
          {
            "fijian": "Sa veimama na ono.",
            "english": "It's half past six."
          },
          {
            "fijian": "Sa vo e lima na miniti me ciwa",
            "english": "It's five minutes to nine"
          },
          {
            "fijian": "Sa oti na tolu ena tini na miniti.",
            "english": "It's 3:10"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit33-m-11",
        "prompt": "Match the birthday dialogue.",
        "pairs": [
          {
            "fijian": "O sa yabaki vica?",
            "english": "How old are you?"
          },
          {
            "fijian": "Au sa yabaki ruasagavulukalima.",
            "english": "I'm 25 years old."
          },
          {
            "fijian": "Au sa yabaki tinikawalu.",
            "english": "I'm 18."
          },
          {
            "fijian": "O a sucu ena gauna cava?",
            "english": "When is your birthday?"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-12",
        "prompt": "What does 'Moniti' mean?",
        "choices": [
          "Tuesday",
          "Monday",
          "Friday",
          "Sunday"
        ],
        "answer": 1,
        "explanation": "Moniti = Monday.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-13",
        "prompt": "What does 'Tusiti' mean?",
        "choices": [
          "Tuesday",
          "Wednesday",
          "Saturday",
          "Monday"
        ],
        "answer": 0,
        "explanation": "Tusiti = Tuesday.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-14",
        "prompt": "What does 'Vukelulu' mean?",
        "choices": [
          "Thursday",
          "Sunday",
          "Tuesday",
          "Wednesday"
        ],
        "answer": 3,
        "explanation": "Vukelulu = Wednesday.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-15",
        "prompt": "What does 'Lotulevu' mean?",
        "choices": [
          "Friday",
          "Monday",
          "Thursday",
          "Wednesday"
        ],
        "answer": 2,
        "explanation": "Lotulevu = Thursday.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-16",
        "prompt": "What does 'Vakaraubuka' mean?",
        "choices": [
          "Saturday",
          "Friday",
          "Tuesday",
          "Thursday"
        ],
        "answer": 1,
        "explanation": "Vakaraubuka = Friday.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-17",
        "prompt": "What does 'Vakarauwai' mean?",
        "choices": [
          "Saturday",
          "Sunday",
          "Wednesday",
          "Friday"
        ],
        "answer": 0,
        "explanation": "Vakarauwai = Saturday.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-18",
        "prompt": "What does 'Sigatabu' mean?",
        "choices": [
          "Monday",
          "Thursday",
          "Saturday",
          "Sunday"
        ],
        "answer": 3,
        "explanation": "Sigatabu = Sunday.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-19",
        "prompt": "What does 'Janueri' mean?",
        "choices": [
          "February",
          "May",
          "January",
          "July"
        ],
        "answer": 2,
        "explanation": "Janueri = January.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-20",
        "prompt": "How do you say 'February' in Fijian?",
        "choices": [
          "Maji",
          "Veverueri",
          "Jiune",
          "Okosita"
        ],
        "answer": 1,
        "explanation": "February is Veverueri.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-21",
        "prompt": "What does 'Maji' mean?",
        "choices": [
          "March",
          "April",
          "July",
          "September"
        ],
        "answer": 0,
        "explanation": "Maji = March.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-22",
        "prompt": "How do you say 'April' in Fijian?",
        "choices": [
          "Me",
          "Okosita",
          "Okotova",
          "Epereli"
        ],
        "answer": 3,
        "explanation": "April is Epereli.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-23",
        "prompt": "What does 'Me' mean (the month)?",
        "choices": [
          "June",
          "September",
          "May",
          "November"
        ],
        "answer": 2,
        "explanation": "Me = May.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-24",
        "prompt": "How do you say 'June' in Fijian?",
        "choices": [
          "Jiulai",
          "Jiune",
          "Okotova",
          "Tiseba"
        ],
        "answer": 1,
        "explanation": "June is Jiune.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-25",
        "prompt": "What does 'Jiulai' mean?",
        "choices": [
          "July",
          "August",
          "November",
          "January"
        ],
        "answer": 0,
        "explanation": "Jiulai = July.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-26",
        "prompt": "How do you say 'August' in Fijian?",
        "choices": [
          "Seviteba",
          "Tiseba",
          "Veverueri",
          "Okosita"
        ],
        "answer": 3,
        "explanation": "August is Okosita.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-27",
        "prompt": "What does 'Seviteba' mean?",
        "choices": [
          "October",
          "January",
          "September",
          "March"
        ],
        "answer": 2,
        "explanation": "Seviteba = September.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-28",
        "prompt": "How do you say 'October' in Fijian?",
        "choices": [
          "Noveba",
          "Okotova",
          "Veverueri",
          "Epereli"
        ],
        "answer": 1,
        "explanation": "October is Okotova.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-29",
        "prompt": "What does 'Noveba' mean?",
        "choices": [
          "November",
          "December",
          "March",
          "May"
        ],
        "answer": 0,
        "explanation": "Noveba = November.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-30",
        "prompt": "How do you say 'December' in Fijian?",
        "choices": [
          "Janueri",
          "Epereli",
          "Jiune",
          "Tiseba"
        ],
        "answer": 3,
        "explanation": "December is Tiseba.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-31",
        "prompt": "What does 'gauna qo' mean?",
        "choices": [
          "last night",
          "tomorrow",
          "this time",
          "yesterday"
        ],
        "answer": 2,
        "explanation": "gauna qo = this time.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-32",
        "prompt": "What does 'bogi nikua' mean?",
        "choices": [
          "noon",
          "tonight",
          "yesterday",
          "sometimes"
        ],
        "answer": 1,
        "explanation": "bogi nikua = tonight.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-33",
        "prompt": "What does 'nimataka' mean?",
        "choices": [
          "tomorrow",
          "today",
          "sometimes",
          "time"
        ],
        "answer": 0,
        "explanation": "nimataka = tomorrow.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-34",
        "prompt": "What does 'nanoa' mean?",
        "choices": [
          "this week",
          "time",
          "morning",
          "yesterday"
        ],
        "answer": 3,
        "explanation": "nanoa = yesterday.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-35",
        "prompt": "What does 'ena so na gauna' mean?",
        "choices": [
          "usually",
          "morning",
          "sometimes",
          "week"
        ],
        "answer": 2,
        "explanation": "ena so na gauna = sometimes.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-36",
        "prompt": "What does 'gauna' mean?",
        "choices": [
          "day",
          "time",
          "week",
          "year"
        ],
        "answer": 1,
        "explanation": "gauna = time.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-37",
        "prompt": "What does 'mataka' mean?",
        "choices": [
          "morning",
          "night",
          "year",
          "this time"
        ],
        "answer": 0,
        "explanation": "mataka = morning.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-38",
        "prompt": "What does 'macawa' mean?",
        "choices": [
          "month",
          "this time",
          "tonight",
          "week"
        ],
        "answer": 3,
        "explanation": "macawa = week.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-39",
        "prompt": "What does 'yabaki' mean?",
        "choices": [
          "afternoon/ evening",
          "tonight",
          "year",
          "tomorrow"
        ],
        "answer": 2,
        "explanation": "yabaki = year.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-40",
        "prompt": "How do you say 'tomorrow'?",
        "choices": [
          "nanoa",
          "nimataka",
          "nikua",
          "mataka"
        ],
        "answer": 1,
        "explanation": "nimataka = tomorrow (mataka alone is morning).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-41",
        "prompt": "How do you say 'yesterday'?",
        "choices": [
          "nanoa",
          "nikua",
          "nimataka",
          "yakavi"
        ],
        "answer": 0,
        "explanation": "nanoa = yesterday.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-42",
        "prompt": "How do you say 'today'?",
        "choices": [
          "nanoa",
          "nimataka",
          "sigalevu",
          "nikua"
        ],
        "answer": 3,
        "explanation": "nikua = today.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-43",
        "prompt": "How do you say 'week'?",
        "choices": [
          "vula",
          "yabaki",
          "macawa",
          "siga"
        ],
        "answer": 2,
        "explanation": "macawa = week.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-44",
        "prompt": "How do you say 'year'?",
        "choices": [
          "vula",
          "yabaki",
          "macawa",
          "siga"
        ],
        "answer": 1,
        "explanation": "yabaki = year.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-45",
        "prompt": "How do you say 'afternoon/ evening'?",
        "choices": [
          "yakavi",
          "mataka",
          "bogi",
          "sigalevu"
        ],
        "answer": 0,
        "explanation": "yakavi = afternoon/ evening.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-46",
        "prompt": "What does 'Na siga cava nikua?' ask?",
        "choices": [
          "What time is it?",
          "When is your birthday?",
          "How old are you?",
          "What day is today?"
        ],
        "answer": 3,
        "explanation": "Na siga cava nikua? = The day what today?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-47",
        "prompt": "What does 'Na siga cava enanoa?' ask?",
        "choices": [
          "What day is today?",
          "What day is tomorrow?",
          "What day was yesterday?",
          "What time is it?"
        ],
        "answer": 2,
        "explanation": "enanoa = yesterday.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-48",
        "prompt": "What does 'Na siga cava nimataka?' ask?",
        "choices": [
          "What day is today?",
          "What day is tomorrow?",
          "What day was yesterday?",
          "When is your birthday?"
        ],
        "answer": 1,
        "explanation": "nimataka = tomorrow.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-49",
        "prompt": "What does 'Nikua na siga Moniti.' say?",
        "choices": [
          "Today is Monday.",
          "Tomorrow is Monday.",
          "Yesterday was Monday.",
          "This week is Monday."
        ],
        "answer": 0,
        "explanation": "Time expression + na siga + day.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-50",
        "prompt": "What does 'Sa vica beka na kaloko?' mean?",
        "choices": [
          "How old are you?",
          "What day is it?",
          "How many are there?",
          "What time is it?"
        ],
        "answer": 3,
        "explanation": "kaloko = clock.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-51",
        "prompt": "What does 'Sa tolu na kaloko.' mean?",
        "choices": [
          "It's half past three.",
          "It's three minutes.",
          "It's three o'clock.",
          "There are three clocks."
        ],
        "answer": 2,
        "explanation": "Sa + number + na kaloko.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-52",
        "prompt": "What does 'Sa ciwa na kaloko' mean?",
        "choices": [
          "It's half past nine.",
          "It's nine o'clock.",
          "It's five to nine.",
          "It's nine minutes."
        ],
        "answer": 1,
        "explanation": "Sa ciwa na kaloko = 9:00.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-53",
        "prompt": "What does 'Sa veimama na ono.' mean?",
        "choices": [
          "It's half past six.",
          "It's six o'clock.",
          "It's ten past six.",
          "It's five to six."
        ],
        "answer": 0,
        "explanation": "veimama = half past.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-54",
        "prompt": "What does 'veimama' indicate?",
        "choices": [
          "o'clock",
          "minutes to",
          "minutes past",
          "half past"
        ],
        "answer": 3,
        "explanation": "Listen and Practice: half past.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-55",
        "prompt": "What does 'Sa oti na va ena tini na miniti.' mean?",
        "choices": [
          "It's ten to four",
          "It's half past four",
          "It's 4:10",
          "It's four o'clock"
        ],
        "answer": 2,
        "explanation": "Sa oti na (hour) ena (minutes) na miniti.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-56",
        "prompt": "What does 'Sa oti na tolu ena tini na miniti.' mean?",
        "choices": [
          "It's ten to three",
          "It's 3:10",
          "It's half past three",
          "It's 10:03"
        ],
        "answer": 1,
        "explanation": "oti = finish/past.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-57",
        "prompt": "Which formula gives minutes past the hour?",
        "choices": [
          "Sa oti na (hour) ena (minutes) na miniti.",
          "Sa vo e (minutes) na miniti me (hour).",
          "Sa veimama na (hour).",
          "Sa (hour) na kaloko."
        ],
        "answer": 0,
        "explanation": "The manual's formula for minutes past the hour.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-58",
        "prompt": "Which formula gives minutes to the hour?",
        "choices": [
          "Sa oti na (hour) ena (minutes) na miniti.",
          "Sa veimama na (hour).",
          "Na siga cava nikua?",
          "Sa vo e (minutes) na miniti me (hour) na kaloko."
        ],
        "answer": 3,
        "explanation": "vo e = left/before; me = to.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-59",
        "prompt": "What does 'Sa vo e lima na miniti me ciwa' mean?",
        "choices": [
          "It's nine past five",
          "It's 5:09",
          "It's five minutes to nine",
          "It's half past nine"
        ],
        "answer": 2,
        "explanation": "vo e = left/before; me = to.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-60",
        "prompt": "What does 'oti' mean in 'Sa oti na tolu...'?",
        "choices": [
          "left/before",
          "finish/past",
          "half",
          "minutes"
        ],
        "answer": 1,
        "explanation": "Structure table: oti = finish/past.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-61",
        "prompt": "What does 'miniti' mean?",
        "choices": [
          "minutes",
          "hours",
          "half",
          "days"
        ],
        "answer": 0,
        "explanation": "na miniti = the minutes.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-62",
        "prompt": "In 'Sa vica beka na kaloko?', what does 'beka' do?",
        "choices": [
          "It means how many",
          "It means clock",
          "It means is",
          "It is a softener (please)"
        ],
        "answer": 3,
        "explanation": "Softner in the grammar table; the translation gives 'please'.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-63",
        "prompt": "Why is 'e' replaced by 'sa' when telling the time?",
        "choices": [
          "To show the past",
          "To show a negative",
          "To emphasize the immediate present",
          "To show a question"
        ],
        "answer": 2,
        "explanation": "The grammar note says sa emphasizes that the time is the immediate present.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-64",
        "prompt": "What does 'O sa yabaki vica?' mean?",
        "choices": [
          "When is your birthday?",
          "How old are you?",
          "What time is it?",
          "How many are there?"
        ],
        "answer": 1,
        "explanation": "yabaki = year.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-65",
        "prompt": "What does 'Au sa yabaki ruasagavulukalima.' mean?",
        "choices": [
          "I'm 25 years old.",
          "I'm 15 years old.",
          "I'm 18 years old.",
          "I have 25 dogs."
        ],
        "answer": 0,
        "explanation": "ruasagavulukalima = twenty-five.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-66",
        "prompt": "What does 'Au sa yabaki tinikawalu.' mean?",
        "choices": [
          "I'm 25.",
          "I'm 28.",
          "I'm 8.",
          "I'm 18."
        ],
        "answer": 3,
        "explanation": "tinikawalu = 18.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-67",
        "prompt": "What does 'O a sucu ena gauna cava?' mean?",
        "choices": [
          "How old are you?",
          "What time is it?",
          "When is your birthday?",
          "What day is it?"
        ],
        "answer": 2,
        "explanation": "Carl asks Savenaca.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-68",
        "prompt": "What does 'Na i ka tinikalima ni siga ni vula o Okosita.' mean?",
        "choices": [
          "May 15th.",
          "August 15th.",
          "August 5th.",
          "The fifth of August."
        ],
        "answer": 1,
        "explanation": "Okosita = August; i ka + tinikalima = fifteenth.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-69",
        "prompt": "How are ordinal numbers formed?",
        "choices": [
          "Place 'i ka' before a number",
          "Add 'vaka' to a number",
          "Add 'sega' before a number",
          "Place 'lewe' before a number"
        ],
        "answer": 0,
        "explanation": "Ordinals are formed by placing i ka before a number.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-70",
        "prompt": "What does 'Na i ka va ni siga' mean?",
        "choices": [
          "The four days",
          "Four times a day",
          "The fortieth day",
          "The fourth day"
        ],
        "answer": 3,
        "explanation": "i ka + va = fourth.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-71",
        "prompt": "What does 'Na i ka ruasagavulu ni gone' mean?",
        "choices": [
          "The twenty children.",
          "The second child.",
          "The twentieth child.",
          "Twenty times a child."
        ],
        "answer": 2,
        "explanation": "i ka + ruasagavulu = twentieth.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-72",
        "prompt": "What is the word for 'first'?",
        "choices": [
          "i ka dua",
          "imatai",
          "vakadua",
          "tinika"
        ],
        "answer": 1,
        "explanation": "The word for first is imatai.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-73",
        "prompt": "What does 'Na imatai ni vula' mean?",
        "choices": [
          "The first month.",
          "The first day.",
          "The first child.",
          "The one month."
        ],
        "answer": 0,
        "explanation": "imatai = first.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-74",
        "prompt": "How are numbers of frequency formed?",
        "choices": [
          "Place 'i ka' before the number",
          "Add 'sagavulu'",
          "Add 'lewe'",
          "Place the prefix 'vaka' onto the number"
        ],
        "answer": 3,
        "explanation": "E.g. vakatolu = three times.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-75",
        "prompt": "What does 'E a kana ika vakatolu.' mean?",
        "choices": [
          "He ate three fish",
          "She showers twice a day",
          "He ate fish three times",
          "He is eating fish"
        ],
        "answer": 2,
        "explanation": "vakatolu = three times.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit33-m-76",
        "prompt": "What does 'E dau sili vakarua ena dua na siga' mean?",
        "choices": [
          "He ate fish three times",
          "She showers twice a day.",
          "She showered yesterday",
          "She has two baths"
        ],
        "answer": 1,
        "explanation": "vakarua = twice.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit33-m-77",
        "prompt": "Type the Fijian for 'Monday'",
        "answer": "Moniti",
        "explanation": "Moniti = Monday.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit33-m-78",
        "prompt": "Type the Fijian for 'Sunday'",
        "answer": "Sigatabu",
        "explanation": "Sigatabu = Sunday.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit33-m-79",
        "prompt": "Type the Fijian for 'January'",
        "answer": "Janueri",
        "explanation": "Janueri = January.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit33-m-80",
        "prompt": "Type the Fijian for 'December'",
        "answer": "Tiseba",
        "explanation": "Tiseba = December.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit33-m-81",
        "prompt": "Type the Fijian for 'today'",
        "answer": "nikua",
        "explanation": "nikua = today.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit33-m-82",
        "prompt": "Type the Fijian for 'half past'",
        "answer": "veimama",
        "explanation": "veimama = half past.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit33-m-83",
        "prompt": "Type the Fijian for 'first' (ordinal)",
        "answer": "imatai",
        "explanation": "The word for first is imatai.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit33-m-84",
        "prompt": "Build: 'What time is it?'",
        "words": [
          "sa",
          "vica",
          "beka",
          "na",
          "kaloko",
          "tolu",
          "e"
        ],
        "answer": "Sa vica beka na kaloko?",
        "explanation": "Sa + vica + beka + na + kaloko.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit33-m-85",
        "prompt": "Build: 'It's three o'clock.'",
        "words": [
          "sa",
          "tolu",
          "na",
          "kaloko",
          "vica",
          "beka"
        ],
        "answer": "Sa tolu na kaloko.",
        "explanation": "Sa + number + na + kaloko.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit33-m-86",
        "prompt": "Build: 'It's half past six.'",
        "words": [
          "sa",
          "veimama",
          "na",
          "ono",
          "oti",
          "kaloko"
        ],
        "answer": "Sa veimama na ono.",
        "explanation": "veimama = half past.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit33-m-87",
        "prompt": "Build: 'It's five minutes to nine'",
        "words": [
          "sa",
          "vo",
          "e",
          "lima",
          "na",
          "miniti",
          "me",
          "ciwa",
          "oti",
          "ena"
        ],
        "answer": "Sa vo e lima na miniti me ciwa",
        "explanation": "Sa vo e (minutes) na miniti me (hour).",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit33-m-88",
        "prompt": "Build: 'It's 3:10'",
        "words": [
          "sa",
          "oti",
          "na",
          "tolu",
          "ena",
          "tini",
          "na",
          "miniti",
          "vo",
          "me"
        ],
        "answer": "Sa oti na tolu ena tini na miniti.",
        "explanation": "Sa oti na (hour) ena (minutes) na miniti.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit33-m-89",
        "prompt": "Build: 'How old are you?'",
        "words": [
          "o",
          "sa",
          "yabaki",
          "vica",
          "kaloko",
          "na"
        ],
        "answer": "O sa yabaki vica?",
        "explanation": "yabaki = year.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit33-m-90",
        "prompt": "Build: 'I'm 18.'",
        "words": [
          "au",
          "sa",
          "yabaki",
          "tinikawalu",
          "ruasagavulu",
          "vica"
        ],
        "answer": "Au sa yabaki tinikawalu.",
        "explanation": "Au sa yabaki + number.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit33-m-91",
        "prompt": "Build: 'When is your birthday?'",
        "words": [
          "o",
          "a",
          "sucu",
          "ena",
          "gauna",
          "cava",
          "vica",
          "siga"
        ],
        "answer": "O a sucu ena gauna cava?",
        "explanation": "Carl's question.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit33-m-92",
        "prompt": "Sa ___ beka na kaloko?",
        "translation": "What time is it?",
        "answer": "vica",
        "explanation": "vica = how many.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit33-m-93",
        "prompt": "Sa ___ na kaloko.",
        "translation": "It's three o'clock.",
        "answer": "tolu",
        "explanation": "tolu = three.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit33-m-94",
        "prompt": "Sa ___ na ono.",
        "translation": "It's half past six.",
        "answer": "veimama",
        "explanation": "veimama = half past.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit33-m-95",
        "prompt": "Sa ___ na tolu ena tini na miniti.",
        "translation": "It's 3:10",
        "answer": "oti",
        "explanation": "oti = finish/past.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit33-m-96",
        "prompt": "Sa vo e lima na miniti ___ ciwa",
        "translation": "It's five minutes to nine",
        "answer": "me",
        "explanation": "me = to.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit33-m-97",
        "prompt": "Na siga cava ___?",
        "translation": "What day is today?",
        "answer": "nikua",
        "explanation": "nikua = today.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit33-m-98",
        "prompt": "Nikua na siga ___.",
        "translation": "Today is Monday.",
        "answer": "Moniti",
        "explanation": "Moniti = Monday.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit33-m-99",
        "prompt": "Au sa ___ tinikawalu.",
        "translation": "I'm 18.",
        "answer": "yabaki",
        "explanation": "yabaki = year.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit33-m-100",
        "prompt": "E dau sili ___ ena dua na siga",
        "translation": "She showers twice a day.",
        "answer": "vakarua",
        "explanation": "vaka + rua = twice.",
        "sources": [
          "[14]"
        ]
      }
    ],
    "skills": [
      33
    ],
    "manualPages": "61-70"
  },
  "unit34": {
    "title": "Recreation, expressions, gestures",
    "description": "Talk about free time, use common short phrases and read gestures.",
    "xp": 150,
    "sessionSize": 10,
    "note": "'dau' means usually and sits between the subject pronoun and the verb: Au dau qiri qita (I usually play guitar). For negative statements add 'sega ni' before 'dau': Au sega ni dau qiri qita. The singular subject pronouns are Au (1st person), O (2nd person) and E (3rd person). Short common phrases show people that you are part of their community, and non-verbal gestures are an important part of learning Fijian. (iTaukei Language Training Manual, Lesson 11)",
    "culture": [
      {
        "text": "Knowing a person's favorite activities tells you what kind of personality he or she has, which helps you build relationships in your community.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 11"
      },
      {
        "text": "Speaking common short phrases tells community members that you are part of them; you have captured their hearts and trust. Use them in villages, plantations, church and other social settings.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 11"
      },
      {
        "text": "Gestures in the manual: yes = raise eyebrows; no = shake head side to side; come here = palm of hand down, waving towards your body; good/okay = nod head, thumbs up; money = palm outstretched; hailing a bus = arm stretched out towards bus; done/finished = both palms up; goodbye = wave hand.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 11"
      },
      {
        "text": "More gestures: I don't like it = turn away and push hand backward; crazy = finger in circles near head; reprimanding someone = pointed or wagging finger. Go away, shhh and listen are the same as in the U.S.A. and Australia. Confirm gestures with Fijian friends, as there may be differences.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 11"
      },
      {
        "text": "Often the real meaning in a conversation is communicated by gestures, facial expressions and body posture, not by words.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 11"
      }
    ],
    "exercises": [
      {
        "type": "dialogue",
        "id": "unit34-dialogue",
        "title": "Free time",
        "prompt": "Free time: pick each of your replies.",
        "turns": [
          {
            "speaker": "A",
            "fijian": "Na cava o dau cakava ena nomu gauna galala?",
            "english": "What do you usually do in your free time?"
          },
          {
            "speaker": "B",
            "fijian": "Au dau wilivola se sara iyaloyalo. O iko?",
            "english": "I usually read or watch movies. What about you?",
            "choices": [
              "Au dau wilivola se sara iyaloyalo. O iko?",
              "Au dau taleitaka na iyaloyalo ni ivalu. Na sere vakacava o dau lagata?",
              "Au dau taleitaka na laga sere ni lotu."
            ],
            "answer": 0
          },
          {
            "speaker": "A",
            "fijian": "Au dau qiri qita se lagasere. Na iyaloyalo vakacava o dau taleitaka?",
            "english": "I usually play guitar and sing. What kind of movies do you like?"
          },
          {
            "speaker": "B",
            "fijian": "Au dau taleitaka na iyaloyalo ni ivalu. Na sere vakacava o dau lagata?",
            "english": "I like watching war movies. What kind of songs do you sing?",
            "choices": [
              "Au dau wilivola se sara iyaloyalo. O iko?",
              "Au dau taleitaka na iyaloyalo ni ivalu. Na sere vakacava o dau lagata?",
              "Na cava o dau cakava ena nomu gauna galala?"
            ],
            "answer": 1
          },
          {
            "speaker": "A",
            "fijian": "Au dau taleitaka na laga sere ni lotu.",
            "english": "I like singing gospel songs."
          }
        ],
        "sources": [
          "[14]"
        ],
        "note": "Dialogue 1 on hobbies, with dau 'usually' (iTaukei Language Training Manual, p. 78)."
      },
      {
        "type": "matching",
        "id": "unit34-m-1",
        "prompt": "Match the vocabulary.",
        "pairs": [
          {
            "fijian": "dau",
            "english": "usually"
          },
          {
            "fijian": "gauna",
            "english": "time"
          },
          {
            "fijian": "galala",
            "english": "free"
          },
          {
            "fijian": "wilivola",
            "english": "reading"
          },
          {
            "fijian": "qiri qita",
            "english": "play guitar"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit34-m-2",
        "prompt": "Match the vocabulary.",
        "pairs": [
          {
            "fijian": "lagasere",
            "english": "sing a song"
          },
          {
            "fijian": "iyaloyalo",
            "english": "movie"
          },
          {
            "fijian": "taleitaka",
            "english": "like"
          },
          {
            "fijian": "ivalu",
            "english": "war"
          },
          {
            "fijian": "sere ni lotu",
            "english": "gospel song"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit34-m-3",
        "prompt": "Match the phrases.",
        "pairs": [
          {
            "fijian": "E dua beka e tiko i vale?",
            "english": "Anybody home?"
          },
          {
            "fijian": "Au sa lako sara ga qo.",
            "english": "I'm going now. (immediately act on)"
          },
          {
            "fijian": "Me'u vukei iko?",
            "english": "Can I help you?"
          },
          {
            "fijian": "Sa bogi levu.",
            "english": "It's getting late (in the night)"
          },
          {
            "fijian": "E rawa beka ni'u curu yani?",
            "english": "Can I come in?"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit34-m-4",
        "prompt": "Match the phrases.",
        "pairs": [
          {
            "fijian": "Dabe mada.",
            "english": "Please, sit down."
          },
          {
            "fijian": "Daru qai sota tale.",
            "english": "We'll meet again later."
          },
          {
            "fijian": "O lako beka i nakoro?",
            "english": "Are you going to the village?"
          },
          {
            "fijian": "Au via tarogi iko ena dua naka.",
            "english": "May I ask you something?"
          },
          {
            "fijian": "O rawa ni vakaraitaka vei au na vanua e tiko kina?",
            "english": "Please show me the place."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit34-m-5",
        "prompt": "Match the phrases.",
        "pairs": [
          {
            "fijian": "E tiko ena koro e tarava.",
            "english": "It's in the next village."
          },
          {
            "fijian": "Gole na imawi.",
            "english": "Turn to the left."
          },
          {
            "fijian": "Gole na imatau.",
            "english": "Turn to the right."
          },
          {
            "fijian": "O cei na vanua qo?",
            "english": "What place is this?"
          },
          {
            "fijian": "O cei na yaca ni koro qo?",
            "english": "What's the name of this village?"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit34-m-6",
        "prompt": "Match the phrases.",
        "pairs": [
          {
            "fijian": "Au na la'i sobu ivei?",
            "english": "Where will I get off?"
          },
          {
            "fijian": "Vosoti au.",
            "english": "Excuse me./ I'm sorry."
          },
          {
            "fijian": "Kemuni.",
            "english": "I beg you pardon. (To get someone's attention)"
          },
          {
            "fijian": "Vosota.",
            "english": "I'm sorry (for offending, hurting someone)"
          },
          {
            "fijian": "Au sega ni kila.",
            "english": "I don't know."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit34-m-7",
        "prompt": "Match the phrases.",
        "pairs": [
          {
            "fijian": "Wawa mada.",
            "english": "Just a minute/ One moment please."
          },
          {
            "fijian": "Tilou (Jilou).",
            "english": "Sorry. (If invading someone's space)"
          },
          {
            "fijian": "Au sega ni taura rawa.",
            "english": "I didn't get it."
          },
          {
            "fijian": "Au lako mada yani.",
            "english": "Excuse me (may I go past you)?"
          },
          {
            "fijian": "Mai!",
            "english": "Sure (you may come past me)!"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit34-m-8",
        "prompt": "Match the phrases.",
        "pairs": [
          {
            "fijian": "Au sega ni taura rawa.",
            "english": "I didn't get it."
          },
          {
            "fijian": "Au lako mada yani.",
            "english": "Excuse me (may I go past you)?"
          },
          {
            "fijian": "Mai!",
            "english": "Sure (you may come past me)!"
          },
          {
            "fijian": "Tukuna tale mada.",
            "english": "Please repeat."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit34-m-9",
        "prompt": "Match the dialogue lines.",
        "pairs": [
          {
            "fijian": "Na cava o dau cakava ena nomu gauna galala?",
            "english": "What do you usually do in your free time?"
          },
          {
            "fijian": "Au dau wilivola se sara iyaloyalo.",
            "english": "I usually read or watch movies."
          },
          {
            "fijian": "Au dau qiri qita se lagasere.",
            "english": "I usually play guitar and sing."
          },
          {
            "fijian": "Au dau taleitaka na iyaloyalo ni ivalu.",
            "english": "I like watching war movies."
          },
          {
            "fijian": "Au dau taleitaka na laga sere ni lotu.",
            "english": "I like singing gospel songs."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-10",
        "prompt": "What does 'dau' mean?",
        "choices": [
          "reading",
          "usually",
          "like",
          "time"
        ],
        "answer": 1,
        "explanation": "dau = usually.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-11",
        "prompt": "How do you say 'time' in Fijian?",
        "choices": [
          "gauna",
          "qiri qita",
          "ivalu",
          "galala"
        ],
        "answer": 0,
        "explanation": "time is gauna.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-12",
        "prompt": "What does 'galala' mean?",
        "choices": [
          "sing a song",
          "gospel song",
          "reading",
          "free"
        ],
        "answer": 3,
        "explanation": "galala = free.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-13",
        "prompt": "How do you say 'reading' in Fijian?",
        "choices": [
          "iyaloyalo",
          "dau",
          "wilivola",
          "qiri qita"
        ],
        "answer": 2,
        "explanation": "reading is wilivola.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-14",
        "prompt": "What does 'qiri qita' mean?",
        "choices": [
          "like",
          "play guitar",
          "time",
          "sing a song"
        ],
        "answer": 1,
        "explanation": "qiri qita = play guitar.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-15",
        "prompt": "How do you say 'sing a song' in Fijian?",
        "choices": [
          "lagasere",
          "ivalu",
          "galala",
          "iyaloyalo"
        ],
        "answer": 0,
        "explanation": "sing a song is lagasere.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-16",
        "prompt": "What does 'iyaloyalo' mean?",
        "choices": [
          "gospel song",
          "reading",
          "like",
          "movie"
        ],
        "answer": 3,
        "explanation": "iyaloyalo = movie.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-17",
        "prompt": "How do you say 'like' in Fijian?",
        "choices": [
          "dau",
          "qiri qita",
          "taleitaka",
          "ivalu"
        ],
        "answer": 2,
        "explanation": "like is taleitaka.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-18",
        "prompt": "What does 'ivalu' mean?",
        "choices": [
          "time",
          "war",
          "sing a song",
          "gospel song"
        ],
        "answer": 1,
        "explanation": "ivalu = war.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-19",
        "prompt": "How do you say 'gospel song' in Fijian?",
        "choices": [
          "sere ni lotu",
          "galala",
          "iyaloyalo",
          "dau"
        ],
        "answer": 0,
        "explanation": "gospel song is sere ni lotu.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-20",
        "prompt": "What does 'E dua beka e tiko i vale?' mean?",
        "choices": [
          "It's getting late (in the night)",
          "Are you going to the village?",
          "Turn to the left.",
          "Anybody home?"
        ],
        "answer": 3,
        "explanation": "The manual translates it: Anybody home?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-21",
        "prompt": "How do you say 'I'm going now. (immediately act on)'?",
        "choices": [
          "E rawa beka ni'u curu yani?",
          "Au via tarogi iko ena dua naka.",
          "Au sa lako sara ga qo.",
          "Gole na imatau."
        ],
        "answer": 2,
        "explanation": "The manual gives: Au sa lako sara ga qo.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-22",
        "prompt": "What does 'Me'u vukei iko?' mean?",
        "choices": [
          "Please, sit down.",
          "Can I help you?",
          "Please show me the place.",
          "What place is this?"
        ],
        "answer": 1,
        "explanation": "The manual translates it: Can I help you?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-23",
        "prompt": "What does 'Sa bogi levu.' mean?",
        "choices": [
          "It's getting late (in the night)",
          "We'll meet again later.",
          "It's in the next village.",
          "What's the name of this village?"
        ],
        "answer": 0,
        "explanation": "The manual translates it: It's getting late (in the night)",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-24",
        "prompt": "How do you say 'Can I come in?'?",
        "choices": [
          "O lako beka i nakoro?",
          "Gole na imawi.",
          "Au na la'i sobu ivei?",
          "E rawa beka ni'u curu yani?"
        ],
        "answer": 3,
        "explanation": "The manual gives: E rawa beka ni'u curu yani?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-25",
        "prompt": "What does 'Dabe mada.' mean?",
        "choices": [
          "May I ask you something?",
          "Turn to the right.",
          "Please, sit down.",
          "Excuse me./ I'm sorry."
        ],
        "answer": 2,
        "explanation": "The manual translates it: Please, sit down.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-26",
        "prompt": "What does 'Daru qai sota tale.' mean?",
        "choices": [
          "Please show me the place.",
          "We'll meet again later.",
          "What place is this?",
          "I beg you pardon. (To get someone's attention)"
        ],
        "answer": 1,
        "explanation": "The manual translates it: We'll meet again later.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-27",
        "prompt": "How do you say 'Are you going to the village?'?",
        "choices": [
          "O lako beka i nakoro?",
          "E tiko ena koro e tarava.",
          "O cei na yaca ni koro qo?",
          "Vosota."
        ],
        "answer": 0,
        "explanation": "The manual gives: O lako beka i nakoro?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-28",
        "prompt": "What does 'Au via tarogi iko ena dua naka.' mean?",
        "choices": [
          "Turn to the left.",
          "Where will I get off?",
          "I don't know.",
          "May I ask you something?"
        ],
        "answer": 3,
        "explanation": "The manual translates it: May I ask you something?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-29",
        "prompt": "What does 'O rawa ni vakaraitaka vei au na vanua e tiko kina?' mean?",
        "choices": [
          "Turn to the right.",
          "Excuse me./ I'm sorry.",
          "Please show me the place.",
          "Just a minute/ One moment please."
        ],
        "answer": 2,
        "explanation": "The manual translates it: Please show me the place.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-30",
        "prompt": "How do you say 'It's in the next village.'?",
        "choices": [
          "O cei na vanua qo?",
          "E tiko ena koro e tarava.",
          "Kemuni.",
          "Tilou (Jilou)."
        ],
        "answer": 1,
        "explanation": "The manual gives: E tiko ena koro e tarava.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-31",
        "prompt": "What does 'Gole na imawi.' mean?",
        "choices": [
          "Turn to the left.",
          "What's the name of this village?",
          "I'm sorry (for offending, hurting someone)",
          "I didn't get it."
        ],
        "answer": 0,
        "explanation": "The manual translates it: Turn to the left.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-32",
        "prompt": "What does 'Gole na imatau.' mean?",
        "choices": [
          "Where will I get off?",
          "I don't know.",
          "Excuse me (may I go past you)?",
          "Turn to the right."
        ],
        "answer": 3,
        "explanation": "The manual translates it: Turn to the right.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-33",
        "prompt": "How do you say 'What place is this?'?",
        "choices": [
          "Vosoti au.",
          "Wawa mada.",
          "O cei na vanua qo?",
          "Mai!"
        ],
        "answer": 2,
        "explanation": "The manual gives: O cei na vanua qo?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-34",
        "prompt": "What does 'O cei na yaca ni koro qo?' mean?",
        "choices": [
          "I beg you pardon. (To get someone's attention)",
          "What's the name of this village?",
          "Sorry. (If invading someone's space)",
          "Please repeat."
        ],
        "answer": 1,
        "explanation": "The manual translates it: What's the name of this village?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-35",
        "prompt": "What does 'Au na la'i sobu ivei?' mean?",
        "choices": [
          "Where will I get off?",
          "I'm sorry (for offending, hurting someone)",
          "I didn't get it.",
          "Anybody home?"
        ],
        "answer": 0,
        "explanation": "The manual translates it: Where will I get off?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-36",
        "prompt": "How do you say 'Excuse me./ I'm sorry.'?",
        "choices": [
          "Au sega ni kila.",
          "Au sa lako sara ga qo.",
          "Dabe mada.",
          "Vosoti au."
        ],
        "answer": 3,
        "explanation": "The manual gives: Vosoti au.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-37",
        "prompt": "What does 'Kemuni.' mean when said on its own?",
        "choices": [
          "Just a minute/ One moment please.",
          "Sure (you may come past me)!",
          "I beg you pardon. (To get someone's attention)",
          "Can I help you?"
        ],
        "answer": 2,
        "explanation": "The manual translates it: I beg you pardon. (To get someone's attention)",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-38",
        "prompt": "What does 'Vosota.' mean?",
        "choices": [
          "Please repeat.",
          "I'm sorry (for offending, hurting someone)",
          "It's getting late (in the night)",
          "Are you going to the village?"
        ],
        "answer": 1,
        "explanation": "The manual translates it: I'm sorry (for offending, hurting someone)",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-39",
        "prompt": "How do you say 'I don't know.'?",
        "choices": [
          "Au sega ni kila.",
          "Au sega ni taura rawa.",
          "E dua beka e tiko i vale?",
          "E rawa beka ni'u curu yani?"
        ],
        "answer": 0,
        "explanation": "The manual gives: Au sega ni kila.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-40",
        "prompt": "What does 'Wawa mada.' mean?",
        "choices": [
          "Excuse me (may I go past you)?",
          "I'm going now. (immediately act on)",
          "Please, sit down.",
          "Just a minute/ One moment please."
        ],
        "answer": 3,
        "explanation": "The manual translates it: Just a minute/ One moment please.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-41",
        "prompt": "What does 'Tilou (Jilou).' mean?",
        "choices": [
          "Sure (you may come past me)!",
          "Can I help you?",
          "Sorry. (If invading someone's space)",
          "We'll meet again later."
        ],
        "answer": 2,
        "explanation": "The manual translates it: Sorry. (If invading someone's space)",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-42",
        "prompt": "How do you say 'I didn't get it.'?",
        "choices": [
          "Tukuna tale mada.",
          "Au sega ni taura rawa.",
          "Sa bogi levu.",
          "O lako beka i nakoro?"
        ],
        "answer": 1,
        "explanation": "The manual gives: Au sega ni taura rawa.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-43",
        "prompt": "What does 'Au lako mada yani.' mean?",
        "choices": [
          "Excuse me (may I go past you)?",
          "Anybody home?",
          "Can I come in?",
          "May I ask you something?"
        ],
        "answer": 0,
        "explanation": "The manual translates it: Excuse me (may I go past you)?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-44",
        "prompt": "What does 'Mai!' mean as a reply?",
        "choices": [
          "I'm going now. (immediately act on)",
          "Please, sit down.",
          "Please show me the place.",
          "Sure (you may come past me)!"
        ],
        "answer": 3,
        "explanation": "The manual translates it: Sure (you may come past me)!",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-45",
        "prompt": "How do you say 'Please repeat.'?",
        "choices": [
          "Me'u vukei iko?",
          "Daru qai sota tale.",
          "Tukuna tale mada.",
          "E tiko ena koro e tarava."
        ],
        "answer": 2,
        "explanation": "The manual gives: Tukuna tale mada.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-46",
        "prompt": "What does 'Na cava o dau cakava ena nomu gauna galala?' mean?",
        "choices": [
          "What do you like to watch?",
          "What do you usually do in your free time?",
          "What songs do you sing?",
          "What is your name?"
        ],
        "answer": 1,
        "explanation": "dau = usually; gauna galala = free time.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-47",
        "prompt": "What does 'Au dau wilivola se sara iyaloyalo.' mean?",
        "choices": [
          "I usually read or watch movies.",
          "I like war movies.",
          "I usually play guitar and sing.",
          "I don't usually read."
        ],
        "answer": 0,
        "explanation": "wilivola = reading; iyaloyalo = movie.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-48",
        "prompt": "What does 'Au dau qiri qita se lagasere.' mean?",
        "choices": [
          "I usually read or watch movies.",
          "I like gospel songs.",
          "I sing every day.",
          "I usually play guitar and sing."
        ],
        "answer": 3,
        "explanation": "qiri qita = play guitar; lagasere = sing a song.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-49",
        "prompt": "What does 'Na iyaloyalo vakacava o dau taleitaka?' ask?",
        "choices": [
          "What songs do you sing?",
          "What do you do in free time?",
          "What kind of movies do you like?",
          "Do you read?"
        ],
        "answer": 2,
        "explanation": "taleitaka = like.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-50",
        "prompt": "What does 'Na sere vakacava o dau lagata?' ask?",
        "choices": [
          "What kind of movies do you like?",
          "What kind of songs do you sing?",
          "What do you usually do?",
          "Where do you sing?"
        ],
        "answer": 1,
        "explanation": "The kind of song you sing.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-51",
        "prompt": "What does 'Au dau taleitaka na iyaloyalo ni ivalu.' mean?",
        "choices": [
          "I like watching war movies.",
          "I like gospel songs.",
          "I usually play guitar.",
          "I don't like movies."
        ],
        "answer": 0,
        "explanation": "ivalu = war.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-52",
        "prompt": "What does 'Au dau taleitaka na laga sere ni lotu.' mean?",
        "choices": [
          "I like watching war movies.",
          "I usually read.",
          "I sing and play guitar.",
          "I like singing gospel songs."
        ],
        "answer": 3,
        "explanation": "sere ni lotu = gospel song.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-53",
        "prompt": "Where does 'dau' go in a sentence?",
        "choices": [
          "At the end of the sentence",
          "Before the subject pronoun",
          "Between the subject pronoun and the verb",
          "After the noun"
        ],
        "answer": 2,
        "explanation": "Au dau qiri qita: pronoun + dau + verb + noun.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-54",
        "prompt": "How do you make a statement negative with 'dau'?",
        "choices": [
          "Add 'sega ni' after the verb",
          "Add 'sega ni' before 'dau'",
          "Replace 'dau' with 'sega'",
          "Add 'mada'"
        ],
        "answer": 1,
        "explanation": "Au sega ni dau qiri qita.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-55",
        "prompt": "What does 'Au sega ni dau qiri qita.' mean?",
        "choices": [
          "I don't usually play guitar.",
          "I usually play guitar.",
          "I played guitar.",
          "I will play guitar."
        ],
        "answer": 0,
        "explanation": "sega ni dau = negative of dau.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-56",
        "prompt": "Which subject pronoun is 1st person singular?",
        "choices": [
          "O",
          "E",
          "Dau",
          "Au"
        ],
        "answer": 3,
        "explanation": "Au - 1st Person.",
        "choiceNotes": { "O": "O is 2nd person: 'you'.", "E": "E is 3rd person: 'he/she'.", "Dau": "Dau is not a pronoun; it goes between the pronoun and the verb." },
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-57",
        "prompt": "Which subject pronoun is 2nd person singular?",
        "choices": [
          "Au",
          "E",
          "O",
          "Sega"
        ],
        "answer": 2,
        "explanation": "O - 2nd Person.",
        "choiceNotes": { "Au": "Au is 1st person: 'I'.", "E": "E is 3rd person: 'he/she'." },
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-58",
        "prompt": "Which subject pronoun is 3rd person singular?",
        "choices": [
          "Au",
          "E",
          "O",
          "Dau"
        ],
        "answer": 1,
        "explanation": "E - 3rd Person.",
        "choiceNotes": { "Au": "Au is 1st person: 'I'.", "O": "O is 2nd person: 'you'.", "Dau": "Dau is not a pronoun; it goes between the pronoun and the verb." },
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-59",
        "prompt": "What does 'Au sega ni kila.' mean?",
        "choices": [
          "I don't know.",
          "I didn't get it.",
          "I'm sorry.",
          "Please repeat."
        ],
        "answer": 0,
        "explanation": "sega ni = negative.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-60",
        "prompt": "What is a phrase, according to the manual?",
        "choices": [
          "A single word",
          "A question word",
          "A gesture",
          "A unit of meaning that can be put together to make sentences"
        ],
        "answer": 3,
        "explanation": "Phrases are units of meaning that can be put together to make up sentences.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-61",
        "prompt": "In the gestures list, how do you indicate 'yes'?",
        "choices": [
          "Shake head side to side",
          "Wave hand",
          "Raise eyebrows",
          "Finger in circles near head"
        ],
        "answer": 2,
        "explanation": "Gestures table: yes = raise eyebrows.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-62",
        "prompt": "In the gestures list, how do you indicate 'money'?",
        "choices": [
          "Both palms up",
          "Palm outstretched",
          "Wave hand",
          "Arm stretched out"
        ],
        "answer": 1,
        "explanation": "Gestures table: money = palm outstretched.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit34-m-63",
        "prompt": "In the gestures list, what does 'both palms up' mean?",
        "choices": [
          "Done, finished",
          "Yes",
          "Come here",
          "Goodbye"
        ],
        "answer": 0,
        "explanation": "Gestures table: done, finished = both palms up.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit34-m-64",
        "prompt": "Type the Fijian for 'usually'",
        "answer": "dau",
        "explanation": "dau = usually.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit34-m-65",
        "prompt": "Type the Fijian for 'free'",
        "answer": "galala",
        "explanation": "galala = free.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit34-m-66",
        "prompt": "Type the Fijian for 'like'",
        "answer": "taleitaka",
        "explanation": "taleitaka = like.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit34-m-67",
        "prompt": "Type the Fijian for 'war'",
        "answer": "ivalu",
        "explanation": "ivalu = war.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit34-m-68",
        "prompt": "Type the Fijian for 'Please, sit down.'",
        "answer": "Dabe mada",
        "explanation": "Dabe mada. = Please, sit down.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit34-m-69",
        "prompt": "Type the Fijian for 'Please repeat.'",
        "answer": "Tukuna tale mada",
        "explanation": "Tukuna tale mada. = Please repeat.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit34-m-70",
        "prompt": "Type the Fijian for 'I don't know.'",
        "answer": "Au sega ni kila",
        "explanation": "Au sega ni kila.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit34-m-71",
        "prompt": "Type the Fijian for 'Sure (you may come past me)!'",
        "answer": "Mai",
        "explanation": "Mai! = Sure (you may come past me)!",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit34-m-72",
        "prompt": "Build: 'I usually play guitar and sing.'",
        "words": [
          "au",
          "dau",
          "qiri",
          "qita",
          "se",
          "lagasere",
          "sega",
          "ni"
        ],
        "answer": "Au dau qiri qita se lagasere.",
        "explanation": "se = or.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit34-m-73",
        "prompt": "Build: 'I don't usually play guitar.'",
        "words": [
          "au",
          "sega",
          "ni",
          "dau",
          "qiri",
          "qita",
          "wili",
          "e"
        ],
        "answer": "Au sega ni dau qiri qita.",
        "explanation": "sega ni goes before dau.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit34-m-74",
        "prompt": "Build: 'Turn to the left.'",
        "words": [
          "gole",
          "na",
          "imawi",
          "imatau",
          "mada"
        ],
        "answer": "Gole na imawi.",
        "explanation": "Gole na imawi.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit34-m-75",
        "prompt": "Build: 'Turn to the right.'",
        "words": [
          "gole",
          "na",
          "imatau",
          "imawi",
          "mada"
        ],
        "answer": "Gole na imatau.",
        "explanation": "Gole na imatau.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit34-m-76",
        "prompt": "Build: 'I don't know.'",
        "words": [
          "au",
          "sega",
          "ni",
          "kila",
          "dau",
          "taura"
        ],
        "answer": "Au sega ni kila.",
        "explanation": "Au sega ni kila.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit34-m-77",
        "prompt": "Build: 'Please, sit down.'",
        "words": [
          "dabe",
          "mada",
          "wawa",
          "tale"
        ],
        "answer": "Dabe mada.",
        "explanation": "Dabe mada.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit34-m-78",
        "prompt": "Build: 'What place is this?'",
        "words": [
          "o",
          "cei",
          "na",
          "vanua",
          "qo",
          "yaca",
          "koro"
        ],
        "answer": "O cei na vanua qo?",
        "explanation": "O cei na vanua qo?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit34-m-79",
        "prompt": "Build: 'Can I help you?'",
        "words": [
          "me'u",
          "vukei",
          "iko",
          "lako",
          "sa"
        ],
        "answer": "Me'u vukei iko?",
        "explanation": "Me'u vukei iko?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit34-m-80",
        "prompt": "Au ___ qiri qita.",
        "translation": "I usually play guitar.",
        "answer": "dau",
        "explanation": "dau = usually.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit34-m-81",
        "prompt": "Au sega ni dau ___ qita.",
        "translation": "I don't usually play guitar.",
        "answer": "qiri",
        "explanation": "qiri qita = play guitar.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit34-m-82",
        "prompt": "Au dau ___ na iyaloyalo ni ivalu.",
        "translation": "I like watching war movies.",
        "answer": "taleitaka",
        "explanation": "taleitaka = like.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit34-m-83",
        "prompt": "Gole na ___.",
        "translation": "Turn to the left.",
        "answer": "imawi",
        "explanation": "imawi = left.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit34-m-84",
        "prompt": "Gole na ___.",
        "translation": "Turn to the right.",
        "answer": "imatau",
        "explanation": "imatau = right.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit34-m-85",
        "prompt": "Wawa ___.",
        "translation": "Just a minute/ One moment please.",
        "answer": "mada",
        "explanation": "Wawa mada.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit34-m-86",
        "prompt": "Au sega ni ___.",
        "translation": "I don't know.",
        "answer": "kila",
        "explanation": "Au sega ni kila.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit34-m-87",
        "prompt": "O cei na ___ ni koro qo?",
        "translation": "What's the name of this village?",
        "answer": "yaca",
        "explanation": "yaca = name.",
        "sources": [
          "[14]"
        ]
      }
    ],
    "skills": [
      34
    ],
    "manualPages": "77-82"
  },
  "unit35": {
    "title": "Borrowing and Lending Things",
    "description": "Ask to borrow household objects and ask for help with housing problems.",
    "xp": 150,
    "sessionSize": 10,
    "note": "In Fijian we don't say 'Can you do me a favor?'; we say 'kerekere', a word that introduces a request. The pattern is a polite apology, a subject pronoun, a verb, a possessive pronoun and a noun: Vosoti au! Au kerea nomu vokete! There is no auxiliary verb in Fijian: E ca tu means 'It is not working'. 'Tu' indicates a state of being, to exist, implying it has been that way for a while, or in that place for a while, as in E lako tu (He/She is gone). (iTaukei Language Training Manual, Lesson 12)",
    "culture": [
      {
        "text": "Borrowing, or 'Kerekere', is a Fijian custom arising from living communally; villagers live interdependently rather than independently.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 12"
      },
      {
        "text": "In villages, no man is an island: everyone borrows and lends, so knowing the common housing problems is vital for Volunteers.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 12"
      },
      {
        "text": "Use these phrases when talking to friends and community members, out and about in the village, towns and cities, and in the house when in need of something.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 12"
      }
    ],
    "exercises": [
      {
        "type": "dialogue",
        "id": "unit35-dialogue",
        "title": "Lending a bucket",
        "prompt": "Lending a bucket: pick each of your replies.",
        "turns": [
          {
            "speaker": "A",
            "fijian": "Vosoti au!",
            "english": "Excuse me!"
          },
          {
            "speaker": "B",
            "fijian": "Io!",
            "english": "Yes!",
            "choices": [
              "Io!",
              "Sega na leqa.",
              "Isa…E ca tu."
            ],
            "answer": 0
          },
          {
            "speaker": "A",
            "fijian": "Au kerekere. Au kerea nomu vokete.",
            "english": "Can I borrow your bucket?"
          },
          {
            "speaker": "B",
            "fijian": "Io! Wawa mada! Qo!",
            "english": "Sure! Wait a minute. Here you are.",
            "choices": [
              "Sega na leqa.",
              "Io! Wawa mada! Qo!",
              "Vinaka."
            ],
            "answer": 1
          },
          {
            "speaker": "A",
            "fijian": "Vinaka vakalevu.",
            "english": "Thank you very much."
          },
          {
            "speaker": "B",
            "fijian": "Sega na leqa.",
            "english": "No problem.",
            "choices": [
              "Io! Wawa mada! Qo!",
              "Isa…E ca tu.",
              "Sega na leqa."
            ],
            "answer": 2
          }
        ],
        "sources": [
          "[14]"
        ],
        "note": "Dialogue 1: someone asks to borrow your bucket (iTaukei Language Training Manual, p. 85)."
      },
      {
        "type": "matching",
        "id": "unit35-m-1",
        "prompt": "Match the household items.",
        "pairs": [
          {
            "fijian": "Vatu ni yayani",
            "english": "clothes iron"
          },
          {
            "fijian": "teveli",
            "english": "table"
          },
          {
            "fijian": "barasi ni savasava",
            "english": "scrubbing brush"
          },
          {
            "fijian": "itataviraki",
            "english": "broom"
          },
          {
            "fijian": "Vokete",
            "english": "bucket"
          },
          {
            "fijian": "veleti",
            "english": "plate"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit35-m-2",
        "prompt": "Match the household items.",
        "pairs": [
          {
            "fijian": "bilo",
            "english": "cup/mug"
          },
          {
            "fijian": "sitovu",
            "english": "stove/oven"
          },
          {
            "fijian": "gas",
            "english": "gas burner flame"
          },
          {
            "fijian": "cina",
            "english": "light bulb"
          },
          {
            "fijian": "wai",
            "english": "water tap"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit35-m-3",
        "prompt": "Match the dialogue lines.",
        "pairs": [
          {
            "fijian": "Vosoti au!",
            "english": "Excuse me!"
          },
          {
            "fijian": "Io!",
            "english": "Yes!"
          },
          {
            "fijian": "Vinaka vakalevu.",
            "english": "Thank you very much."
          },
          {
            "fijian": "Sega na leqa.",
            "english": "No problem."
          },
          {
            "fijian": "Wawa mada!",
            "english": "Wait a minute."
          },
          {
            "fijian": "Qo!",
            "english": "Here you are."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit35-m-4",
        "prompt": "Match the borrowing lines.",
        "pairs": [
          {
            "fijian": "Au kerea nomu vokete.",
            "english": "Can I borrow your bucket?"
          },
          {
            "fijian": "Au kerea nomu vatu ni yayani.",
            "english": "Can I borrow your iron?"
          },
          {
            "fijian": "Isa…E ca tu.",
            "english": "I'm sorry! It's not working!"
          },
          {
            "fijian": "Sa donu",
            "english": "Ok!"
          },
          {
            "fijian": "Vinaka.",
            "english": "Thank you."
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "matching",
        "id": "unit35-m-5",
        "prompt": "Match the housing problems.",
        "pairs": [
          {
            "fijian": "Au kerea nomu veivuke",
            "english": "Can you help me?"
          },
          {
            "fijian": "Sa boko na livaliva.",
            "english": "There is no power"
          },
          {
            "fijian": "Sa ca na noqu sitovu.",
            "english": "My stove isn't working."
          },
          {
            "fijian": "Sa maca na wai.",
            "english": "There is no water."
          },
          {
            "fijian": "E tiko nomu sitovu?",
            "english": "Do you have a stove?"
          }
        ],
        "sources": [
          "[14]"
        ],
        "explanation": "Matched exactly as printed in the manual."
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-6",
        "prompt": "What does 'Vatu ni yayani' mean?",
        "choices": [
          "scrubbing brush",
          "clothes iron",
          "plate",
          "gas burner flame"
        ],
        "answer": 1,
        "explanation": "Vatu ni yayani = clothes iron.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-7",
        "prompt": "What is the Fijian for 'table'?",
        "choices": [
          "teveli",
          "itataviraki",
          "bilo",
          "cina"
        ],
        "answer": 0,
        "explanation": "table is teveli.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-8",
        "prompt": "What does 'barasi ni savasava' mean?",
        "choices": [
          "bucket",
          "stove/oven",
          "water tap",
          "scrubbing brush"
        ],
        "answer": 3,
        "explanation": "barasi ni savasava = scrubbing brush.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-9",
        "prompt": "What is the Fijian for 'broom'?",
        "choices": [
          "veleti",
          "gas",
          "itataviraki",
          "Vatu ni yayani"
        ],
        "answer": 2,
        "explanation": "broom is itataviraki.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-10",
        "prompt": "What does 'Vokete' mean?",
        "choices": [
          "cup/mug",
          "bucket",
          "light bulb",
          "table"
        ],
        "answer": 1,
        "explanation": "Vokete = bucket.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-11",
        "prompt": "What is the Fijian for 'plate'?",
        "choices": [
          "veleti",
          "sitovu",
          "wai",
          "barasi ni savasava"
        ],
        "answer": 0,
        "explanation": "plate is veleti.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-12",
        "prompt": "What does 'bilo' mean?",
        "choices": [
          "gas burner flame",
          "clothes iron",
          "broom",
          "cup/mug"
        ],
        "answer": 3,
        "explanation": "bilo = cup/mug.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-13",
        "prompt": "What is the Fijian for 'stove/oven'?",
        "choices": [
          "cina",
          "teveli",
          "sitovu",
          "Vokete"
        ],
        "answer": 2,
        "explanation": "stove/oven is sitovu.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-14",
        "prompt": "What does 'gas' mean?",
        "choices": [
          "water tap",
          "gas burner flame",
          "scrubbing brush",
          "plate"
        ],
        "answer": 1,
        "explanation": "gas = gas burner flame.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-15",
        "prompt": "What is the Fijian for 'light bulb'?",
        "choices": [
          "cina",
          "Vatu ni yayani",
          "itataviraki",
          "bilo"
        ],
        "answer": 0,
        "explanation": "light bulb is cina.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-16",
        "prompt": "What does 'wai' mean around the house?",
        "choices": [
          "table",
          "bucket",
          "stove/oven",
          "water tap"
        ],
        "answer": 3,
        "explanation": "wai = water tap.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-17",
        "prompt": "What does 'kerekere' introduce?",
        "choices": [
          "A greeting",
          "A question about time",
          "A request",
          "A farewell"
        ],
        "answer": 2,
        "explanation": "We don't say 'Can you do me a favor?'; we say 'kerekere', a word that introduces a request.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-18",
        "prompt": "What does 'Vosoti au!' mean?",
        "choices": [
          "Thank you!",
          "Excuse me!",
          "Here you are.",
          "No problem."
        ],
        "answer": 1,
        "explanation": "Dialogue 1: Vosoti au! = Excuse me!",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-19",
        "prompt": "What does 'Au kerea nomu vokete.' mean?",
        "choices": [
          "Can I borrow your bucket?",
          "Do you have a bucket?",
          "Here is a bucket.",
          "I have no bucket."
        ],
        "answer": 0,
        "explanation": "kerea = ask for/borrow; nomu = your.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-20",
        "prompt": "What does 'Wawa mada! Qo!' mean?",
        "choices": [
          "Excuse me. No problem.",
          "Thank you very much.",
          "I'm sorry! It's not working!",
          "Wait a minute. Here you are."
        ],
        "answer": 3,
        "explanation": "B hands over the bucket.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-21",
        "prompt": "What does 'Vinaka vakalevu.' mean?",
        "choices": [
          "No problem.",
          "Excuse me!",
          "Thank you very much.",
          "Ok!"
        ],
        "answer": 2,
        "explanation": "vakalevu = very much.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-22",
        "prompt": "What does 'Sega na leqa.' mean?",
        "choices": [
          "Thank you very much.",
          "No problem.",
          "I'm sorry!",
          "Here you are."
        ],
        "answer": 1,
        "explanation": "Sega na leqa = No problem.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-23",
        "prompt": "What does 'Isa…E ca tu.' mean?",
        "choices": [
          "I'm sorry! It's not working!",
          "No problem.",
          "Here you are.",
          "Sure!"
        ],
        "answer": 0,
        "explanation": "Dialogue 2: B refuses; the iron is not working.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-24",
        "prompt": "What does 'Sa donu' mean?",
        "choices": [
          "No problem.",
          "Thank you.",
          "Excuse me!",
          "Ok!"
        ],
        "answer": 3,
        "explanation": "Sa donu = Ok!",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-25",
        "prompt": "What does 'Au kerea nomu vatu ni yayani.' mean?",
        "choices": [
          "Can I borrow your bucket?",
          "Do you have an iron?",
          "Can I borrow your iron?",
          "My iron isn't working."
        ],
        "answer": 2,
        "explanation": "vatu ni yayani = clothes iron.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-26",
        "prompt": "What does 'Au kerea nomu veivuke' mean?",
        "choices": [
          "Can I borrow your iron?",
          "Can you help me?",
          "There is no power",
          "Do you have a stove?"
        ],
        "answer": 1,
        "explanation": "veivuke = help.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-27",
        "prompt": "What does 'Sa boko na livaliva.' mean?",
        "choices": [
          "There is no power",
          "There is no water.",
          "My stove isn't working.",
          "Do you have a stove?"
        ],
        "answer": 0,
        "explanation": "Practice 10 expression.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-28",
        "prompt": "What does 'Sa ca na noqu sitovu.' mean?",
        "choices": [
          "There is no power",
          "There is no water.",
          "Do you have a stove?",
          "My stove isn't working."
        ],
        "answer": 3,
        "explanation": "noqu = my.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-29",
        "prompt": "What does 'Sa maca na wai.' mean?",
        "choices": [
          "There is no power",
          "My stove isn't working.",
          "There is no water.",
          "Can you help me?"
        ],
        "answer": 2,
        "explanation": "wai = water.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-30",
        "prompt": "What does 'E tiko nomu sitovu?' mean?",
        "choices": [
          "Is your stove working?",
          "Do you have a stove?",
          "Where is my stove?",
          "There is no power"
        ],
        "answer": 1,
        "explanation": "E + tiko + possessive + noun.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-31",
        "prompt": "What does 'E ca tu' mean literally in the grammar table?",
        "choices": [
          "It is not working",
          "It is gone",
          "It is here",
          "It is mine"
        ],
        "answer": 0,
        "explanation": "Subject E + negative word ca + tu: It is not working; there is no auxiliary verb.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-32",
        "prompt": "What does 'Tu' indicate?",
        "choices": [
          "A question",
          "The past tense",
          "Possession",
          "A state of being, existing for a while"
        ],
        "answer": 3,
        "explanation": "'Tu' = to be, a state of being, implying it has been that way for a while.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-33",
        "prompt": "What does 'E lako tu.' mean?",
        "choices": [
          "He/ She is coming.",
          "It is not working.",
          "He/ She is gone.",
          "There is no water."
        ],
        "answer": 2,
        "explanation": "The manual's example for tu.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-34",
        "prompt": "Is there an auxiliary verb in Fijian?",
        "choices": [
          "Yes, 'tu'",
          "No, there is none",
          "Yes, 'kerea'",
          "Yes, 'ca'"
        ],
        "answer": 1,
        "explanation": "There is no auxillary verb in Fijian.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "id": "unit35-m-35",
        "prompt": "What is the sentence pattern for asking to borrow?",
        "choices": [
          "Polite apology + subject + verb + possessive + noun",
          "Noun + verb + article",
          "Question word + number",
          "Possessive + sega + noun"
        ],
        "answer": 0,
        "explanation": "Vosoti au! Au kerea nomu vokete!",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit35-m-36",
        "prompt": "Type the Fijian for 'bucket'",
        "answer": "vokete",
        "explanation": "Vokete = bucket.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit35-m-37",
        "prompt": "Type the Fijian for 'table'",
        "answer": "teveli",
        "explanation": "teveli = table.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit35-m-38",
        "prompt": "Type the Fijian for 'plate'",
        "answer": "veleti",
        "explanation": "veleti = plate.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit35-m-39",
        "prompt": "Type the Fijian for 'cup/mug'",
        "answer": "bilo",
        "explanation": "bilo = cup/mug.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit35-m-40",
        "prompt": "Type the Fijian for 'broom'",
        "answer": "itataviraki",
        "explanation": "itataviraki = broom.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit35-m-41",
        "prompt": "Type the Fijian for 'light bulb'",
        "answer": "cina",
        "explanation": "cina = light bulb.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit35-m-42",
        "prompt": "Type the Fijian for 'water tap'",
        "answer": "wai",
        "explanation": "wai = water tap.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit35-m-43",
        "prompt": "Type the Fijian for 'Excuse me!'",
        "answer": "Vosoti au",
        "explanation": "Vosoti au! = Excuse me!",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "id": "unit35-m-44",
        "prompt": "Type the Fijian for 'Thank you very much.'",
        "answer": "Vinaka vakalevu",
        "explanation": "Vinaka vakalevu.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit35-m-45",
        "prompt": "Build: 'Can I borrow your bucket?'",
        "words": [
          "au",
          "kerea",
          "nomu",
          "vokete",
          "noqu",
          "teveli"
        ],
        "answer": "Au kerea nomu vokete.",
        "explanation": "Au kerea + nomu + noun.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit35-m-46",
        "prompt": "Build: 'Can I borrow your iron?'",
        "words": [
          "au",
          "kerea",
          "nomu",
          "vatu",
          "ni",
          "yayani",
          "bilo",
          "ca"
        ],
        "answer": "Au kerea nomu vatu ni yayani.",
        "explanation": "vatu ni yayani = clothes iron.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit35-m-47",
        "prompt": "Build: 'My stove isn't working.'",
        "words": [
          "sa",
          "ca",
          "na",
          "noqu",
          "sitovu",
          "nomu",
          "maca"
        ],
        "answer": "Sa ca na noqu sitovu.",
        "explanation": "noqu = my.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit35-m-48",
        "prompt": "Build: 'There is no water.'",
        "words": [
          "sa",
          "maca",
          "na",
          "wai",
          "boko",
          "cina"
        ],
        "answer": "Sa maca na wai.",
        "explanation": "Sa maca na wai.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit35-m-49",
        "prompt": "Build: 'Do you have a stove?'",
        "words": [
          "e",
          "tiko",
          "nomu",
          "sitovu",
          "noqu",
          "ca"
        ],
        "answer": "E tiko nomu sitovu?",
        "explanation": "E tiko nomu sitovu?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit35-m-50",
        "prompt": "Build: 'No problem.'",
        "words": [
          "sega",
          "na",
          "leqa",
          "vinaka",
          "donu"
        ],
        "answer": "Sega na leqa.",
        "explanation": "Sega na leqa.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "id": "unit35-m-51",
        "prompt": "Build: 'Thank you very much.'",
        "words": [
          "vinaka",
          "vakalevu",
          "sega",
          "leqa"
        ],
        "answer": "Vinaka vakalevu.",
        "explanation": "Vinaka vakalevu.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit35-m-52",
        "prompt": "Au kerea nomu ___.",
        "translation": "Can I borrow your bucket?",
        "answer": "vokete",
        "explanation": "Vokete = bucket.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit35-m-53",
        "prompt": "Au ___ nomu vokete.",
        "translation": "Can I borrow your bucket?",
        "answer": "kerea",
        "explanation": "Au kerea nomu vokete = Can I borrow your bucket?",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit35-m-54",
        "prompt": "Isa…E ___ tu.",
        "translation": "I'm sorry! It's not working!",
        "answer": "ca",
        "explanation": "E ca tu = It is not working.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit35-m-55",
        "prompt": "Sa ___ na wai.",
        "translation": "There is no water.",
        "answer": "maca",
        "explanation": "Sa maca na wai = There is no water.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit35-m-56",
        "prompt": "Sa ___ na livaliva.",
        "translation": "There is no power",
        "answer": "boko",
        "explanation": "Sa boko na livaliva.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit35-m-57",
        "prompt": "E tiko nomu ___?",
        "translation": "Do you have a stove?",
        "answer": "sitovu",
        "explanation": "sitovu = stove/oven.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit35-m-58",
        "prompt": "___ na leqa.",
        "translation": "No problem.",
        "answer": "Sega",
        "explanation": "Sega na leqa.",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "id": "unit35-m-59",
        "prompt": "Au kerea ___ veivuke",
        "translation": "Can you help me?",
        "answer": "nomu",
        "explanation": "Au kerea nomu veivuke.",
        "sources": [
          "[14]"
        ]
      }
    ],
    "skills": [
      35
    ],
    "manualPages": "83-87"
  },
  "unit36": {
    "title": "Lesson 13: Body parts and possessive suffixes",
    "description": "External and internal body parts, the question 'What part of the body is this?', and possessive suffixes like ligaqu and uluqu.",
    "xp": 150,
    "sessionSize": 10,
    "note": "Body parts take possessive suffixes: -qu (my), -mu (your), -na (his/her), and the dual, paucal and plural forms such as -drau, -daru, -dratou, -datou, -dra and -da, as in liga + qu = ligaqu (my hand). The suffixes attach to the names of the major body parts and internal parts of the body, with a few exceptions. To ask 'What part of the body is this?' say Na tiki ni yago cava qo? (iTaukei Language Training Manual, Lesson 13)",
    "culture": [
      {
        "text": "Asking about someone's wellbeing is an expression of kindness and shows that you care; since most villagers find it hard to ask this in English, it is better to know the iTaukei expression, and you can also express your own wellbeing if they ask. Use it when talking to friends and community members, out and about in villages, towns and cities.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 13"
      },
      {
        "text": "Knowing the iTaukei body parts is important because most conversation and activities in the community evolve around body parts. Use them when talking to friends and community members in the house, village and towns.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 13"
      },
      {
        "text": "In Fijian culture, talking about private body parts is taboo and is not openly discussed in certain settings such as with the family. Taboo relationships include brothers and sisters, parents with their children's spouses, and children with their Momo (uncle) and Nei (aunt). In other settings a euphemism is normally used to refer to private body parts.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 13"
      },
      {
        "text": "Your LCF will point at each part of the body and say its name; listen and repeat after him/her for pronunciation.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 13"
      }
    ],
    "exercises": [
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "ulu",
            "english": "head"
          },
          {
            "fijian": "ucu",
            "english": "nose"
          },
          {
            "fijian": "gusu",
            "english": "mouth"
          },
          {
            "fijian": "domo",
            "english": "neck"
          },
          {
            "fijian": "daku",
            "english": "back"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit36-m-1",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "kete",
            "english": "stomach"
          },
          {
            "fijian": "liga",
            "english": "hand"
          },
          {
            "fijian": "duru",
            "english": "knee"
          },
          {
            "fijian": "yava",
            "english": "leg"
          },
          {
            "fijian": "draunilulu",
            "english": "hair"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit36-m-2",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "yadre",
            "english": "forehead"
          },
          {
            "fijian": "mata",
            "english": "face"
          },
          {
            "fijian": "daliga",
            "english": "ear"
          },
          {
            "fijian": "balu",
            "english": "cheek"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit36-m-3",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'ulu' mean?",
        "choices": [
          "stomach",
          "head",
          "face",
          "neck"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"ulu\" as \"head\".",
        "id": "unit36-m-4",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'nose'?",
        "choices": [
          "liga",
          "ucu",
          "daliga",
          "daku"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"ucu\" as \"nose\".",
        "id": "unit36-m-5",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'gusu' mean?",
        "choices": [
          "knee",
          "cheek",
          "stomach",
          "mouth"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"gusu\" as \"mouth\".",
        "id": "unit36-m-6",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'neck'?",
        "choices": [
          "yava",
          "ulu",
          "liga",
          "domo"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"domo\" as \"neck\".",
        "id": "unit36-m-7",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'daku' mean?",
        "choices": [
          "hair",
          "back",
          "nose",
          "knee"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"daku\" as \"back\".",
        "id": "unit36-m-8",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'stomach'?",
        "choices": [
          "yadre",
          "kete",
          "gusu",
          "yava"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"kete\" as \"stomach\".",
        "id": "unit36-m-9",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'liga' mean?",
        "choices": [
          "face",
          "neck",
          "hair",
          "hand"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"liga\" as \"hand\".",
        "id": "unit36-m-10",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'knee'?",
        "choices": [
          "daliga",
          "daku",
          "yadre",
          "duru"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"duru\" as \"knee\".",
        "id": "unit36-m-11",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'yava' mean?",
        "choices": [
          "cheek",
          "leg",
          "stomach",
          "face"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"yava\" as \"leg\".",
        "id": "unit36-m-12",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'hair'?",
        "choices": [
          "ulu",
          "draunilulu",
          "liga",
          "daliga"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"draunilulu\" as \"hair\".",
        "id": "unit36-m-13",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'yadre' mean?",
        "choices": [
          "nose",
          "knee",
          "cheek",
          "forehead"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"yadre\" as \"forehead\".",
        "id": "unit36-m-14",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'face'?",
        "choices": [
          "gusu",
          "yava",
          "ulu",
          "mata"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"mata\" as \"face\".",
        "id": "unit36-m-15",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'daliga' mean?",
        "choices": [
          "neck",
          "ear",
          "hair",
          "nose"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"daliga\" as \"ear\".",
        "id": "unit36-m-16",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'cheek'?",
        "choices": [
          "daku",
          "balu",
          "yadre",
          "gusu"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"balu\" as \"cheek\".",
        "id": "unit36-m-17",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'head'",
        "answer": "ulu",
        "explanation": "The manual glosses \"ulu\" as \"head\".",
        "id": "unit36-m-18",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'stomach'",
        "answer": "kete",
        "explanation": "The manual glosses \"kete\" as \"stomach\".",
        "id": "unit36-m-19",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'hand'",
        "answer": "liga",
        "explanation": "The manual glosses \"liga\" as \"hand\".",
        "id": "unit36-m-20",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "dra",
            "english": "blood"
          },
          {
            "fijian": "sui",
            "english": "bone"
          },
          {
            "fijian": "uto",
            "english": "heart"
          },
          {
            "fijian": "ivi",
            "english": "kidney"
          },
          {
            "fijian": "yate",
            "english": "liver"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit36-m-21",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "yatevuso",
            "english": "lung"
          },
          {
            "fijian": "saresare",
            "english": "rib"
          },
          {
            "fijian": "kuli",
            "english": "skin"
          },
          {
            "fijian": "bati",
            "english": "teeth"
          },
          {
            "fijian": "itilotilo",
            "english": "throat"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit36-m-22",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "yame",
            "english": "tongue"
          },
          {
            "fijian": "wawa",
            "english": "intestine"
          },
          {
            "fijian": "mona",
            "english": "brains"
          },
          {
            "fijian": "ua",
            "english": "veins"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit36-m-23",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'dra' mean?",
        "choices": [
          "lung",
          "blood",
          "intestine",
          "kidney"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"dra\" as \"blood\".",
        "id": "unit36-m-24",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'bone'?",
        "choices": [
          "saresare",
          "sui",
          "mona",
          "yate"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"sui\" as \"bone\".",
        "id": "unit36-m-25",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'uto' mean?",
        "choices": [
          "skin",
          "veins",
          "lung",
          "heart"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"uto\" as \"heart\".",
        "id": "unit36-m-26",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'kidney'?",
        "choices": [
          "bati",
          "dra",
          "saresare",
          "ivi"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"ivi\" as \"kidney\".",
        "id": "unit36-m-27",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'yate' mean?",
        "choices": [
          "throat",
          "liver",
          "bone",
          "skin"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"yate\" as \"liver\".",
        "id": "unit36-m-28",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'lung'?",
        "choices": [
          "yame",
          "yatevuso",
          "uto",
          "bati"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"yatevuso\" as \"lung\".",
        "id": "unit36-m-29",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'saresare' mean?",
        "choices": [
          "intestine",
          "kidney",
          "throat",
          "rib"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"saresare\" as \"rib\".",
        "id": "unit36-m-30",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'skin'?",
        "choices": [
          "mona",
          "yate",
          "yame",
          "kuli"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"kuli\" as \"skin\".",
        "id": "unit36-m-31",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'bati' mean?",
        "choices": [
          "veins",
          "teeth",
          "lung",
          "intestine"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"bati\" as \"teeth\".",
        "id": "unit36-m-32",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'throat'?",
        "choices": [
          "dra",
          "itilotilo",
          "saresare",
          "mona"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"itilotilo\" as \"throat\".",
        "id": "unit36-m-33",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'yame' mean?",
        "choices": [
          "bone",
          "skin",
          "veins",
          "tongue"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"yame\" as \"tongue\".",
        "id": "unit36-m-34",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'intestine'?",
        "choices": [
          "uto",
          "bati",
          "dra",
          "wawa"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"wawa\" as \"intestine\".",
        "id": "unit36-m-35",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'mona' mean?",
        "choices": [
          "kidney",
          "brains",
          "throat",
          "bone"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"mona\" as \"brains\".",
        "id": "unit36-m-36",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'veins'?",
        "choices": [
          "yate",
          "ua",
          "yame",
          "uto"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"ua\" as \"veins\".",
        "id": "unit36-m-37",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'heart'",
        "answer": "uto",
        "explanation": "The manual glosses \"uto\" as \"heart\".",
        "id": "unit36-m-38",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'liver'",
        "answer": "yate",
        "explanation": "The manual glosses \"yate\" as \"liver\".",
        "id": "unit36-m-39",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Which Fijian word names the 'head', the word used in the one word build-up (uluqu, ulumu, uluna)?",
        "choices": [
          "liga",
          "duru",
          "ulu",
          "kete"
        ],
        "answer": 2,
        "explanation": "The one word build-up on p. 91 starts from \"ulu\" (head).",
        "id": "unit36-m-40",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'What part of the body is this?'",
        "words": [
          "na",
          "tiki",
          "ni",
          "yago",
          "cava",
          "qo",
          "kete",
          "uluqu",
          "oqo"
        ],
        "answer": "Na tiki ni yago cava qo?",
        "explanation": "Printed as \"What part of the body is this?\" (the, part, of, body, what, this).",
        "id": "unit36-m-41",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "Na tiki ni ___ cava qo?",
        "translation": "What part of the body is this?",
        "answer": "yago",
        "explanation": "\"yago\" is the body; the question is literally \"the part of body what this\".",
        "id": "unit36-m-42",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Filipe points at the stomach and asks 'Na tiki ni yago cava qo?'. What does Isoa answer?",
        "choices": [
          "Liga",
          "Ulu",
          "Duru",
          "Kete"
        ],
        "answer": 3,
        "explanation": "Dialogue 1: Isoa answers \"Kete\" (stomach).",
        "id": "unit36-m-43",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'Na tiki ni yago cava qo?' mean?",
        "choices": [
          "What part of the body is this?",
          "What is your name?",
          "How much is this?",
          "What sickness do you have?"
        ],
        "answer": 0,
        "explanation": "Printed gloss: \"What part of the body is this?\"",
        "id": "unit36-m-44",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "In 'Na tiki ni yago cava qo?', which word is the question word 'what'?",
        "choices": [
          "tiki",
          "cava",
          "yago",
          "qo"
        ],
        "answer": 1,
        "explanation": "The grammar table glosses cava as \"what\" and qo as \"this\".",
        "id": "unit36-m-45",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "In 'Na tiki ni yago cava qo?', what does 'tiki' mean?",
        "choices": [
          "body",
          "what",
          "part",
          "this"
        ],
        "answer": 2,
        "explanation": "The grammar table glosses tiki as \"part\".",
        "id": "unit36-m-46",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "In 'Na tiki ni yago cava qo?', which word is the function word 'of'?",
        "choices": [
          "na",
          "ni",
          "qo",
          "cava"
        ],
        "answer": 1,
        "explanation": "The grammar table lists ni as the function word \"of\".",
        "id": "unit36-m-47",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Which suffix means 'my', as in ligaqu (my hand)?",
        "choices": [
          "-qu",
          "-na",
          "-mu",
          "-da"
        ],
        "answer": 0,
        "explanation": "ligaqu is printed as \"my hand\".",
        "id": "unit36-m-48",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'ligana' mean?",
        "choices": [
          "his/her hand",
          "my hand",
          "your hand",
          "our hands (many)"
        ],
        "answer": 0,
        "explanation": "The suffix -na gives \"his/her hand\".",
        "id": "unit36-m-49",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'ligamu' mean?",
        "choices": [
          "my hand",
          "your hand",
          "his/her hand",
          "their hands (many)"
        ],
        "answer": 1,
        "explanation": "The suffix -mu gives \"your hand\".",
        "id": "unit36-m-50",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'ligadrau' mean?",
        "choices": [
          "our hands (dual)",
          "their hands (paucal)",
          "their hands (dual)",
          "your hand"
        ],
        "answer": 2,
        "explanation": "The suffix -drau gives \"their hands (dual)\".",
        "id": "unit36-m-51",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'ligadaru' mean?",
        "choices": [
          "their hands (dual)",
          "our hands (many)",
          "his/her hand",
          "our hands (dual)"
        ],
        "answer": 3,
        "explanation": "The suffix -daru gives \"our hands (dual)\".",
        "id": "unit36-m-52",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'ligadratou' mean?",
        "choices": [
          "their hands (paucal)",
          "our hands (paucal)",
          "their hands (many)",
          "my hand"
        ],
        "answer": 0,
        "explanation": "The suffix -dratou gives \"their hands (paucal)\".",
        "id": "unit36-m-53",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'ligadatou' mean?",
        "choices": [
          "their hands (paucal)",
          "our hands (paucal)",
          "our hands (many)",
          "your hand"
        ],
        "answer": 1,
        "explanation": "The suffix -datou gives \"our hands (paucal)\".",
        "id": "unit36-m-54",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'ligadra' mean?",
        "choices": [
          "our hands (many)",
          "their hands (dual)",
          "their hands (many)",
          "my hand"
        ],
        "answer": 2,
        "explanation": "The suffix -dra gives \"their hands (many)\".",
        "id": "unit36-m-55",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'ligada' mean?",
        "choices": [
          "their hands (many)",
          "our hands (dual)",
          "his/her hand",
          "our hands (many)"
        ],
        "answer": 3,
        "explanation": "The suffix -da gives \"our hands (many)\".",
        "id": "unit36-m-56",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match each possessive form of 'liga' with its English.",
        "pairs": [
          {
            "fijian": "ligaqu",
            "english": "my hand"
          },
          {
            "fijian": "ligana",
            "english": "his/ her hand"
          },
          {
            "fijian": "ligamu",
            "english": "your hand"
          },
          {
            "fijian": "ligadrau",
            "english": "their hands (dual)"
          },
          {
            "fijian": "ligadaru",
            "english": "our hands (dual)"
          }
        ],
        "explanation": "The suffix after liga shows the owner.",
        "id": "unit36-m-57",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the possessive forms with the English.",
        "pairs": [
          {
            "fijian": "ligadratou",
            "english": "their hands (paucal)"
          },
          {
            "fijian": "ligadatou",
            "english": "our hands (paucal)"
          },
          {
            "fijian": "ligadra",
            "english": "their hands (many)"
          },
          {
            "fijian": "ligada",
            "english": "our hands (many)"
          }
        ],
        "explanation": "The -dratou/-datou/-dra/-da suffixes are paucal and plural owners.",
        "id": "unit36-m-58",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'my hand'",
        "answer": "ligaqu",
        "explanation": "liga + qu = ligaqu, \"my hand\".",
        "id": "unit36-m-59",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'your hand'",
        "answer": "ligamu",
        "explanation": "liga + mu = ligamu, \"your hand\".",
        "id": "unit36-m-60",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Which suffix means 'our hands (many)' on 'liga'?",
        "choices": [
          "dra",
          "datou",
          "da",
          "daru"
        ],
        "answer": 2,
        "explanation": "ligada is \"our hands (many)\".",
        "id": "unit36-m-61",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the examples of possessive suffixes on internal body parts.",
        "pairs": [
          {
            "fijian": "noqu wawa",
            "english": "my intestine"
          },
          {
            "fijian": "nomudrau mona",
            "english": "your (2) brains"
          },
          {
            "fijian": "noda yatevuso",
            "english": "our (many) lungs"
          },
          {
            "fijian": "nona ua",
            "english": "his/ her veins"
          },
          {
            "fijian": "nodra ivi",
            "english": "their (many) kidneys"
          }
        ],
        "explanation": "These examples are printed on p. 91.",
        "id": "unit36-m-62",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'noda yatevuso' mean?",
        "choices": [
          "their (many) kidneys",
          "our (many) lungs",
          "my intestine",
          "his/ her veins"
        ],
        "answer": 1,
        "explanation": "Printed gloss: \"our(many) lungs\".",
        "id": "unit36-m-63",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'their (many) kidneys'?",
        "choices": [
          "noda ivi",
          "nona ivi",
          "noqu ivi",
          "nodra ivi"
        ],
        "answer": 3,
        "explanation": "nodra ivi = their (many) kidneys.",
        "id": "unit36-m-64",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'nomudrau mona' mean?",
        "choices": [
          "your (2) brains",
          "my brains",
          "his/ her brains",
          "our (many) brains"
        ],
        "answer": 0,
        "explanation": "Printed gloss: \"your (2) brains\".",
        "id": "unit36-m-65",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'nona ua' mean?",
        "choices": [
          "my veins",
          "your (2) veins",
          "his/ her veins",
          "their (many) veins"
        ],
        "answer": 2,
        "explanation": "Printed gloss: \"his/ her veins\".",
        "id": "unit36-m-66",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'my intestine'",
        "answer": "noqu wawa",
        "explanation": "Printed example: \"noqu wawa\" = my intestine.",
        "id": "unit36-m-67",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the one word build-up words.",
        "pairs": [
          {
            "fijian": "uluqu",
            "english": "my head"
          },
          {
            "fijian": "ulumu",
            "english": "your head"
          },
          {
            "fijian": "uluna",
            "english": "his/ her head"
          },
          {
            "fijian": "ulu",
            "english": "head"
          }
        ],
        "explanation": "Practice 5 builds from ulu (head).",
        "id": "unit36-m-68",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the build-up phrases with the English.",
        "pairs": [
          {
            "fijian": "na uluqu",
            "english": "(the) my head"
          },
          {
            "fijian": "oqo na uluqu",
            "english": "this is my head"
          },
          {
            "fijian": "oqori na ulumu",
            "english": "that is your head"
          },
          {
            "fijian": "oya na uluna",
            "english": "that is his/ her head"
          }
        ],
        "explanation": "oqo = this, oqori = that (near you), oya = that (over there).",
        "id": "unit36-m-69",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'uluna' mean?",
        "choices": [
          "my head",
          "your head",
          "head",
          "his/ her head"
        ],
        "answer": 3,
        "explanation": "Practice 5: uluna = his/ her head.",
        "id": "unit36-m-70",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'your head'?",
        "choices": [
          "uluqu",
          "ulumu",
          "uluna",
          "ulu"
        ],
        "answer": 1,
        "explanation": "Practice 5: ulumu = your head.",
        "id": "unit36-m-71",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'this is my head'?",
        "choices": [
          "oqo na uluqu",
          "oqori na ulumu",
          "oya na uluna",
          "na uluqu"
        ],
        "answer": 0,
        "explanation": "Practice 5: oqo na uluqu = this is my head.",
        "id": "unit36-m-72",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Which phrase means 'that is his/ her head'?",
        "choices": [
          "oqo na uluqu",
          "oqori na ulumu",
          "oya na uluna",
          "na ulumu"
        ],
        "answer": 2,
        "explanation": "Practice 5: oya na uluna = that is his/ her head.",
        "id": "unit36-m-73",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'This is my head.'",
        "words": [
          "oqo",
          "na",
          "uluqu",
          "oya",
          "ulumu",
          "oqori"
        ],
        "answer": "Oqo na uluqu.",
        "explanation": "Practice 5: oqo na uluqu = this is my head.",
        "id": "unit36-m-74",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'That is your head.'",
        "words": [
          "oqori",
          "na",
          "ulumu",
          "oqo",
          "uluna",
          "oya"
        ],
        "answer": "Oqori na ulumu.",
        "explanation": "Practice 5: oqori na ulumu = that is your head.",
        "id": "unit36-m-75",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "Oya na ___.",
        "translation": "That is his/ her head.",
        "answer": "uluna",
        "explanation": "oya na uluna = that is his/ her head.",
        "id": "unit36-m-76",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "Oqo na ___.",
        "translation": "This is my head.",
        "answer": "uluqu",
        "explanation": "oqo na uluqu = this is my head.",
        "id": "unit36-m-77",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'your head'",
        "answer": "ulumu",
        "explanation": "Practice 5: ulumu = your head.",
        "id": "unit36-m-78",
        "sources": [
          "[14]"
        ]
      }
    ],
    "skills": [
      36
    ],
    "manualPages": "88-91"
  },
  "unit37": {
    "title": "Lesson 13: Sickness and symptoms",
    "description": "Ask what is wrong, describe pain and injuries, and name symptoms like vuce and drakusi.",
    "xp": 150,
    "sessionSize": 10,
    "note": "Ask about illness with O tauvimate cava? (What sickness do you have?) or Na cava e manati iko? (What is the matter with you?). Describe symptoms with Au tauvimate (I am sick), E mosi na ____ (My ____ hurts, lit. It hurts, my ____), Au mavoa (I am hurt) and E ramusu na ____ (My ____ is broken), putting a possessive body part such as ketequ, uluqu, ligaqu or yavaqu in the blank. For other people use koya, rau, ratou or ira with Na cava e manati ... ? (iTaukei Language Training Manual, Lesson 13)",
    "culture": [
      {
        "text": "The manual has you practise the sickness dialogues with a classmate, switching roles and talking about the minor ailments you face while staying with your host family.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 13"
      },
      {
        "text": "Your LCF teaches a song about body parts (Uluqu, tabaqu, duruqu, yavaqu) and leads a Simon says game; you can substitute other body parts and possessive pronouns.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 13"
      }
    ],
    "exercises": [
      {
        "type": "dialogue",
        "id": "unit37-dialogue",
        "title": "Filipe and Mita at the hospital",
        "prompt": "Filipe and Mita at the hospital: pick each of your replies.",
        "turns": [
          {
            "speaker": "Filipe",
            "fijian": "Yadra vinaka Mita. Na cava e manati iko?",
            "english": "Good morning Mita. What is the matter with you?"
          },
          {
            "speaker": "Mita",
            "fijian": "Yadra Filipe. Au tauvimate.",
            "english": "Morning Filipe. I am sick.",
            "choices": [
              "Yadra Filipe. Au tauvimate.",
              "E vuce levu na yavaqu.",
              "O tauvimate cava?"
            ],
            "answer": 0
          },
          {
            "speaker": "Filipe",
            "fijian": "O tauvimate cava?",
            "english": "What sickness do you have?"
          },
          {
            "speaker": "Mita",
            "fijian": "E mosi na ketequ. Au sega ni moce ena bogi. O tauvimate cava?",
            "choices": [
              "Yadra Filipe. Au tauvimate.",
              "E mosi na ketequ. Au sega ni moce ena bogi. O tauvimate cava?",
              "Na cava e manati iko?"
            ],
            "answer": 1
          },
          {
            "speaker": "Filipe",
            "fijian": "E vuce levu na yavaqu."
          }
        ],
        "sources": [
          "[14]"
        ],
        "note": "You are Mita. Lines the manual does not gloss have no English (iTaukei Language Training Manual, p. 92)."
      },
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "vulaci",
            "english": "pale"
          },
          {
            "fijian": "buno batabata",
            "english": "cold sweat"
          },
          {
            "fijian": "vuce",
            "english": "swollen"
          },
          {
            "fijian": "wadadamu",
            "english": "reddish"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit37-m-1",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "buno",
            "english": "sweat"
          },
          {
            "fijian": "drakusi",
            "english": "rash"
          },
          {
            "fijian": "damudamu",
            "english": "red"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit37-m-2",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'vulaci' mean?",
        "choices": [
          "rash",
          "pale",
          "sweat",
          "reddish"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"vulaci\" as \"pale\".",
        "id": "unit37-m-3",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'cold sweat'?",
        "choices": [
          "damudamu",
          "buno batabata",
          "drakusi",
          "vulaci"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"buno batabata\" as \"cold sweat\".",
        "id": "unit37-m-4",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'vuce' mean?",
        "choices": [
          "pale",
          "red",
          "rash",
          "swollen"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"vuce\" as \"swollen\".",
        "id": "unit37-m-5",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'reddish'?",
        "choices": [
          "buno batabata",
          "vulaci",
          "vuce",
          "wadadamu"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"wadadamu\" as \"reddish\".",
        "id": "unit37-m-6",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'buno' mean?",
        "choices": [
          "swollen",
          "sweat",
          "pale",
          "reddish"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"buno\" as \"sweat\".",
        "id": "unit37-m-7",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'rash'?",
        "choices": [
          "wadadamu",
          "drakusi",
          "vuce",
          "buno batabata"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"drakusi\" as \"rash\".",
        "id": "unit37-m-8",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'damudamu' mean?",
        "choices": [
          "sweat",
          "swollen",
          "rash",
          "red"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"damudamu\" as \"red\".",
        "id": "unit37-m-9",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'pale'",
        "answer": "vulaci",
        "explanation": "The manual glosses \"vulaci\" as \"pale\".",
        "id": "unit37-m-10",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'rash'",
        "answer": "drakusi",
        "explanation": "The manual glosses \"drakusi\" as \"rash\".",
        "id": "unit37-m-11",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the questions about symptoms with the English.",
        "pairs": [
          {
            "fijian": "O tauvimate cava?",
            "english": "What sickness do you have?"
          },
          {
            "fijian": "Na cava e manati iko?",
            "english": "What is the matter with you?"
          },
          {
            "fijian": "Na mate cava e tauvi iko?",
            "english": "What sickness do you catch?"
          }
        ],
        "explanation": "Three ways to ask about symptoms (p. 92).",
        "id": "unit37-m-12",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the phrases with the English.",
        "pairs": [
          {
            "fijian": "Au tauvimate.",
            "english": "I am sick."
          },
          {
            "fijian": "Au mavoa.",
            "english": "I am hurt. (I have a wound)"
          }
        ],
        "explanation": "Phrases for describing symptoms (p. 92).",
        "id": "unit37-m-13",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'O tauvimate cava?' mean?",
        "choices": [
          "What sickness do you have?",
          "What is the matter with you?",
          "I am sick.",
          "I am hurt."
        ],
        "answer": 0,
        "explanation": "Printed gloss: \"What sickness do you have?\"",
        "id": "unit37-m-14",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'Na cava e manati iko?' mean?",
        "choices": [
          "What sickness do you have?",
          "What is the matter with you?",
          "My head hurts.",
          "I am sick."
        ],
        "answer": 1,
        "explanation": "Printed gloss: \"What is the matter with you?\"",
        "id": "unit37-m-15",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'Na mate cava e tauvi iko?' mean?",
        "choices": [
          "What is the matter with you?",
          "I am hurt.",
          "What sickness do you catch?",
          "What's your name?"
        ],
        "answer": 2,
        "explanation": "Printed gloss: \"What sickness do you catch?\"",
        "id": "unit37-m-16",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'I am sick'?",
        "choices": [
          "Au mavoa.",
          "E mosi na uluqu.",
          "O tauvimate cava?",
          "Au tauvimate."
        ],
        "answer": 3,
        "explanation": "Au tauvimate = I am sick.",
        "id": "unit37-m-17",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'Au mavoa.' mean?",
        "choices": [
          "I am sick.",
          "I am hurt. (I have a wound)",
          "My leg is broken.",
          "My head hurts."
        ],
        "answer": 1,
        "explanation": "Printed gloss: \"I am hurt. (I have a wound)\"",
        "id": "unit37-m-18",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'E mosi na ketequ' mean?",
        "choices": [
          "My stomach is broken.",
          "My head hurts.",
          "My stomach hurts.",
          "I am sick."
        ],
        "answer": 2,
        "explanation": "E mosi na ____ = My ____ hurts; ketequ is \"my stomach\" (kete + qu).",
        "id": "unit37-m-19",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'E mosi na uluqu' mean?",
        "choices": [
          "My head hurts.",
          "My hand is broken.",
          "My stomach hurts.",
          "I am hurt."
        ],
        "answer": 0,
        "explanation": "E mosi na ____ = My ____ hurts; uluqu is \"my head\".",
        "id": "unit37-m-20",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'E ramusu na ligaqu' mean?",
        "choices": [
          "My hand hurts.",
          "My leg is broken.",
          "My head hurts.",
          "My hand is broken."
        ],
        "answer": 3,
        "explanation": "E ramusu na ____ = My ____ is broken; ligaqu is \"my hand\".",
        "id": "unit37-m-21",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'E ramusu na yavaqu' mean?",
        "choices": [
          "My hand is broken.",
          "My leg is broken.",
          "My leg hurts.",
          "I am hurt."
        ],
        "answer": 1,
        "explanation": "E ramusu na ____ = My ____ is broken; yavaqu is \"my leg\" (yava + qu).",
        "id": "unit37-m-22",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Which word means 'hurts' in 'E ____ na ketequ'?",
        "choices": [
          "ramusu",
          "mavoa",
          "mosi",
          "vuce"
        ],
        "answer": 2,
        "explanation": "E mosi na ____ = My ____ hurts.",
        "id": "unit37-m-23",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Which word means 'is broken' in 'E ____ na ligaqu'?",
        "choices": [
          "ramusu",
          "mosi",
          "mavoa",
          "buno"
        ],
        "answer": 0,
        "explanation": "E ramusu na ____ = My ____ is broken.",
        "id": "unit37-m-24",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'My head hurts.'",
        "words": [
          "e",
          "mosi",
          "na",
          "uluqu",
          "ramusu",
          "ketequ",
          "ligaqu"
        ],
        "answer": "E mosi na uluqu.",
        "explanation": "E mosi na ____ = My ____ hurts.",
        "id": "unit37-m-25",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'My hand is broken.'",
        "words": [
          "e",
          "ramusu",
          "na",
          "ligaqu",
          "mosi",
          "yavaqu",
          "uluqu"
        ],
        "answer": "E ramusu na ligaqu.",
        "explanation": "E ramusu na ____ = My ____ is broken.",
        "id": "unit37-m-26",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'My stomach hurts.'",
        "words": [
          "e",
          "mosi",
          "na",
          "ketequ",
          "ramusu",
          "yavaqu",
          "uluqu"
        ],
        "answer": "E mosi na ketequ.",
        "explanation": "E mosi na ____ = My ____ hurts.",
        "id": "unit37-m-27",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'What is the matter with you?'",
        "words": [
          "na",
          "cava",
          "e",
          "manati",
          "iko",
          "tauvimate",
          "mosi",
          "mavoa"
        ],
        "answer": "Na cava e manati iko?",
        "explanation": "Printed gloss: \"What is the matter with you?\"",
        "id": "unit37-m-28",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'What sickness do you have?'",
        "words": [
          "o",
          "tauvimate",
          "cava",
          "manati",
          "iko",
          "mosi"
        ],
        "answer": "O tauvimate cava?",
        "explanation": "Printed gloss: \"What sickness do you have?\"",
        "id": "unit37-m-29",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "E ramusu na ___.",
        "translation": "My leg is broken.",
        "answer": "yavaqu",
        "explanation": "The practice phrase lists ligaqu and yavaqu after \"E ramusu na\".",
        "id": "unit37-m-30",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "E ___ na ketequ.",
        "translation": "My stomach hurts.",
        "answer": "mosi",
        "explanation": "E mosi na ____ = My ____ hurts.",
        "id": "unit37-m-31",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "O ___ cava?",
        "translation": "What sickness do you have?",
        "answer": "tauvimate",
        "explanation": "O tauvimate cava? = What sickness do you have?",
        "id": "unit37-m-32",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "Au ___.",
        "translation": "I am hurt. (I have a wound)",
        "answer": "mavoa",
        "explanation": "Au mavoa = I am hurt (I have a wound).",
        "id": "unit37-m-33",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'I am sick'",
        "answer": "Au tauvimate",
        "explanation": "Au tauvimate = I am sick.",
        "id": "unit37-m-34",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'My head hurts' (3 words)",
        "answer": "E mosi na uluqu",
        "explanation": "E mosi na ____ = My ____ hurts.",
        "id": "unit37-m-35",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "In the dialogue, Filipe greets Mita with 'Yadra vinaka Mita. Na cava e manati iko?'. What does the second sentence ask?",
        "choices": [
          "What is your name?",
          "How much is it?",
          "What is the matter with you?",
          "What sickness do you catch?"
        ],
        "answer": 2,
        "explanation": "Na cava e manati iko? = What is the matter with you?",
        "id": "unit37-m-36",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "In the dialogue, Mita says 'Au tauvimate.' What is she telling Filipe?",
        "choices": [
          "I am sick.",
          "I am hurt.",
          "My head hurts.",
          "Good morning."
        ],
        "answer": 0,
        "explanation": "Au tauvimate = I am sick.",
        "id": "unit37-m-37",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "In the dialogue, Mita says 'E mosi na ketequ.' Which body part hurts?",
        "choices": [
          "head",
          "stomach",
          "leg",
          "hand"
        ],
        "answer": 1,
        "explanation": "ketequ = my stomach (kete + qu).",
        "id": "unit37-m-38",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "In the dialogue, Filipe says 'E vuce levu na yavaqu.' Which body part is affected?",
        "choices": [
          "stomach",
          "head",
          "hand",
          "leg"
        ],
        "answer": 3,
        "explanation": "yavaqu = my leg; vuce = swollen.",
        "id": "unit37-m-39",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "In the second dialogue Epeli says 'Au tauvimate tiko.' What does the printed table gloss this as?",
        "choices": [
          "I am hurt.",
          "What sickness do you have?",
          "I am sick.",
          "My stomach hurts."
        ],
        "answer": 2,
        "explanation": "The table glosses \"Au tauvimate tiko.\" as \"I am sick.\"",
        "id": "unit37-m-40",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "In the second dialogue, Maciu answers 'E mosi na ketequ' to the question 'Na cava e manati iko?'. What is he saying?",
        "choices": [
          "My stomach hurts.",
          "My head hurts.",
          "My leg is broken.",
          "I am hurt."
        ],
        "answer": 0,
        "explanation": "E mosi na ketequ = My stomach hurts.",
        "id": "unit37-m-41",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'I am sick.' (with tiko)",
        "words": [
          "au",
          "tauvimate",
          "tiko",
          "mavoa",
          "mosi",
          "iko"
        ],
        "answer": "Au tauvimate tiko.",
        "explanation": "The second dialogue and table use \"Au tauvimate tiko.\"",
        "id": "unit37-m-42",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "In 'Na cava e manati koya?' what does 'koya' refer to?",
        "choices": [
          "they (two)",
          "he/she (one person)",
          "they (few)",
          "they (many)"
        ],
        "answer": 1,
        "explanation": "koya is the 3rd person singular long pronoun.",
        "id": "unit37-m-43",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "In 'Na cava e manati rau?' what does 'rau' refer to?",
        "choices": [
          "they (two)",
          "he/she",
          "they (few)",
          "they (many)"
        ],
        "answer": 0,
        "explanation": "rau is the 3rd person dual long pronoun.",
        "id": "unit37-m-44",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "In 'Na cava e manati ratou?' what does 'ratou' refer to?",
        "choices": [
          "he/she",
          "they (two)",
          "they (a few, paucal)",
          "they (many)"
        ],
        "answer": 2,
        "explanation": "ratou is the 3rd person paucal long pronoun.",
        "id": "unit37-m-45",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "In 'Na cava e manati ira?' what does 'ira' refer to?",
        "choices": [
          "he/she",
          "they (two)",
          "they (a few, paucal)",
          "they (many)"
        ],
        "answer": 3,
        "explanation": "ira is the 3rd person plural long pronoun.",
        "id": "unit37-m-46",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "The practice example answers 'Na cava e manati koya?' with 'E mosi na uluna.' What does the answer say?",
        "choices": [
          "My head hurts.",
          "His/her head hurts.",
          "His/her hand is broken.",
          "Their heads are swollen."
        ],
        "answer": 1,
        "explanation": "uluna = his/ her head; so the answer is \"His/her head hurts.\"",
        "id": "unit37-m-47",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'His/her head hurts.'",
        "words": [
          "e",
          "mosi",
          "na",
          "uluna",
          "uluqu",
          "ramusu",
          "ligana"
        ],
        "answer": "E mosi na uluna.",
        "explanation": "Practice 13's printed example answer: E mosi na uluna.",
        "id": "unit37-m-48",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "Na cava e manati ___?",
        "translation": "What is the matter with him/her?",
        "answer": "koya",
        "explanation": "koya is the singular 3rd person pronoun (he/she).",
        "id": "unit37-m-49",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "Na cava e manati ___?",
        "translation": "What is the matter with them (two)?",
        "answer": "rau",
        "explanation": "rau is the dual 3rd person pronoun.",
        "id": "unit37-m-50",
        "sources": [
          "[14]"
        ]
      }
    ],
    "skills": [
      37
    ],
    "manualPages": "92-97"
  },
  "unit38": {
    "title": "Lesson 13: Questionnaire, story and emotions",
    "description": "Ask a health questionnaire, read a story about sick children, and learn emotion words and their cultural meaning.",
    "xp": 150,
    "sessionSize": 10,
    "note": "The village questionnaire asks name (O cei na yacamu?), age (O sa yabaki vica?), family size, how many are working, and whether the person was sick in the last five years (O bau tauvimate ena lima na yabaki sa oti?). Some emotions do not translate directly: for example dokadoka means both 'proud' and 'show-off', cudru covers both 'frustrated' and 'anger', and madua means 'embarrassed' but more closely 'ashamed'. (iTaukei Language Training Manual, Lesson 13)",
    "culture": [
      {
        "text": "Use formal language with chiefs, people of high status, strangers and the elderly; use informal language with children and people you know well.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 13"
      },
      {
        "text": "Basic emotions such as happiness, anger, sadness, fear and surprise translate across most languages, but some emotions and the words describing them are culturally defined and do not translate directly between English and Fijian.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 13"
      },
      {
        "text": "In Fijian 'stressed' is rendered as 'tired inside'; 'proud' uses the same word as 'show-off'; 'frustrated' uses the word for anger; 'bored' means something like 'making you lazy'. In America boredom is usually associated with being anxious for something to do.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 13"
      },
      {
        "text": "'Sorry', 'regret' and 'remorse' are covered by veivutuni, closer to 'repentant'. 'Curious' (viavia kila) is positive in English but in Fiji tends to mean 'nosy' or 'wanting to know too much'; madua ('embarrassed') means more 'ashamed'. Keep these differences in mind in both languages, since the same language can carry completely different meanings.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 13"
      },
      {
        "text": "Homework: use the questionnaire to ask at least four people from different families in your village.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 13"
      }
    ],
    "exercises": [
      {
        "type": "matching",
        "prompt": "Match the questionnaire questions with the English.",
        "pairs": [
          {
            "fijian": "O cei na yacamu?",
            "english": "What's your name?"
          },
          {
            "fijian": "O sa yabaki vica?",
            "english": "How old are you?"
          },
          {
            "fijian": "Dou lewe vica na lewe ni vuvale?",
            "english": "How many are there in the family?"
          }
        ],
        "explanation": "Homework questionnaire, p. 97.",
        "id": "unit38-m-1",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the questionnaire questions with the English.",
        "pairs": [
          {
            "fijian": "E vica e cakacaka tiko?",
            "english": "How many are working?"
          },
          {
            "fijian": "O bau tauvimate ena lima na yabaki sa oti?",
            "english": "Did you get sick in the last 5 years?"
          },
          {
            "fijian": "Ke io, o a tauvimate cava?",
            "english": "If yes, what sickness did you get?"
          }
        ],
        "explanation": "Homework questionnaire, pp. 97-98.",
        "id": "unit38-m-2",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'O cei na yacamu?' mean?",
        "choices": [
          "How many are there in the family?",
          "What's your name?",
          "How many are working?",
          "Did you get sick in the last 5 years?"
        ],
        "answer": 1,
        "explanation": "Printed gloss: \"What's your name?\"",
        "id": "unit38-m-3",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you ask: 'How old are you?'",
        "choices": [
          "Dou lewe vica na lewe ni vuvale?",
          "O bau tauvimate ena lima na yabaki sa oti?",
          "O cei na yacamu?",
          "O sa yabaki vica?"
        ],
        "answer": 3,
        "explanation": "Printed gloss: \"How old are you?\"",
        "id": "unit38-m-4",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'Dou lewe vica na lewe ni vuvale?' mean?",
        "choices": [
          "Did you get sick in the last 5 years?",
          "If yes, what sickness did you get?",
          "What's your name?",
          "How many are there in the family?"
        ],
        "answer": 3,
        "explanation": "Printed gloss: \"How many are there in the family?\"",
        "id": "unit38-m-5",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you ask: 'How many are working?'",
        "choices": [
          "O bau tauvimate ena lima na yabaki sa oti?",
          "E vica e cakacaka tiko?",
          "O cei na yacamu?",
          "Dou lewe vica na lewe ni vuvale?"
        ],
        "answer": 1,
        "explanation": "Printed gloss: \"How many are working?\"",
        "id": "unit38-m-6",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'O bau tauvimate ena lima na yabaki sa oti?' mean?",
        "choices": [
          "What's your name?",
          "Did you get sick in the last 5 years?",
          "How old are you?",
          "How many are there in the family?"
        ],
        "answer": 1,
        "explanation": "Printed gloss: \"Did you get sick in the last 5 years?\"",
        "id": "unit38-m-7",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you ask: 'If yes, what sickness did you get?'",
        "choices": [
          "O cei na yacamu?",
          "Dou lewe vica na lewe ni vuvale?",
          "O bau tauvimate ena lima na yabaki sa oti?",
          "Ke io, o a tauvimate cava?"
        ],
        "answer": 3,
        "explanation": "Printed gloss: \"If yes, what sickness did you get?\"",
        "id": "unit38-m-8",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'What's your name?'",
        "words": [
          "o",
          "cei",
          "na",
          "yacamu",
          "yabaki",
          "vica",
          "sa"
        ],
        "answer": "O cei na yacamu?",
        "explanation": "Printed gloss: \"What's your name?\"",
        "id": "unit38-m-9",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'How old are you?'",
        "words": [
          "o",
          "sa",
          "yabaki",
          "vica",
          "cei",
          "yacamu",
          "na"
        ],
        "answer": "O sa yabaki vica?",
        "explanation": "Printed gloss: \"How old are you?\"",
        "id": "unit38-m-10",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'How many are working?'",
        "words": [
          "e",
          "vica",
          "e",
          "cakacaka",
          "tiko",
          "lewe",
          "vuvale",
          "dou"
        ],
        "answer": "E vica e cakacaka tiko?",
        "explanation": "Printed gloss: \"How many are working?\"",
        "id": "unit38-m-11",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "O ___ na yacamu?",
        "translation": "What's your name?",
        "answer": "cei",
        "explanation": "O cei na yacamu? = What's your name?",
        "id": "unit38-m-12",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "O sa yabaki ___?",
        "translation": "How old are you?",
        "answer": "vica",
        "explanation": "O sa yabaki vica? = How old are you?",
        "id": "unit38-m-13",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "Dou lewe vica na lewe ni ___?",
        "translation": "How many are there in the family?",
        "answer": "vuvale",
        "explanation": "vuvale = family.",
        "id": "unit38-m-14",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'How old are you?'",
        "answer": "O sa yabaki vica",
        "explanation": "O sa yabaki vica? = How old are you?",
        "id": "unit38-m-15",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Which Fijian word in the questionnaire means 'family'?",
        "choices": [
          "vuvale",
          "yabaki",
          "yacamu",
          "cakacaka"
        ],
        "answer": 0,
        "explanation": "The questionnaire uses lewe ni vuvale for the number in the family.",
        "id": "unit38-m-16",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the emotion words with their English.",
        "pairs": [
          {
            "fijian": "dokadoka",
            "english": "proud (also show-off)"
          },
          {
            "fijian": "cudru",
            "english": "frustrated (same word as anger)"
          },
          {
            "fijian": "vakavucesa",
            "english": "bored (making you lazy)"
          }
        ],
        "explanation": "Emotion words from the cultural note on pp. 101-102.",
        "id": "unit38-m-17",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the emotion words with their English.",
        "pairs": [
          {
            "fijian": "veivutuni",
            "english": "sorry, regret, remorse (repentant)"
          },
          {
            "fijian": "viavia kila",
            "english": "curious (nosy)"
          },
          {
            "fijian": "madua",
            "english": "embarrassed (ashamed)"
          }
        ],
        "explanation": "Emotion words from the cultural note on pp. 101-102.",
        "id": "unit38-m-18",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How is the English 'proud' translated in the manual?",
        "choices": [
          "vakavucesa",
          "dokadoka",
          "veivutuni",
          "madua"
        ],
        "answer": 1,
        "explanation": "The manual translates \"proud\" as dokadoka.",
        "id": "unit38-m-19",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'cudru' mean?",
        "choices": [
          "sorry",
          "curious",
          "proud",
          "frustrated"
        ],
        "answer": 3,
        "explanation": "The manual translates \"frustrated\" as cudru.",
        "id": "unit38-m-20",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How is the English 'bored' translated in the manual?",
        "choices": [
          "viavia kila",
          "madua",
          "cudru",
          "vakavucesa"
        ],
        "answer": 3,
        "explanation": "The manual translates \"bored\" as vakavucesa.",
        "id": "unit38-m-21",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'veivutuni' mean?",
        "choices": [
          "embarrassed",
          "sorry",
          "proud",
          "bored"
        ],
        "answer": 1,
        "explanation": "The manual translates \"sorry\" as veivutuni.",
        "id": "unit38-m-22",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How is the English 'curious' translated in the manual?",
        "choices": [
          "dokadoka",
          "viavia kila",
          "cudru",
          "veivutuni"
        ],
        "answer": 1,
        "explanation": "The manual translates \"curious\" as viavia kila.",
        "id": "unit38-m-23",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'madua' mean?",
        "choices": [
          "frustrated",
          "bored",
          "curious",
          "embarrassed"
        ],
        "answer": 3,
        "explanation": "The manual translates \"embarrassed\" as madua.",
        "id": "unit38-m-24",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Which word is used for both 'proud' and for someone who is a 'show-off'?",
        "choices": [
          "madua",
          "dokadoka",
          "cudru",
          "veivutuni"
        ],
        "answer": 1,
        "explanation": "\"Proud\" is translated as dokadoka, the same word used to indicate a show-off.",
        "id": "unit38-m-25",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Which word is used for 'frustrated' and also for 'anger'?",
        "choices": [
          "dokadoka",
          "vakavucesa",
          "madua",
          "cudru"
        ],
        "answer": 3,
        "explanation": "\"Frustrated\" is translated as the same word for anger, cudru.",
        "id": "unit38-m-26",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Which word means something like 'making you lazy' and translates 'bored'?",
        "choices": [
          "vakavucesa",
          "viavia kila",
          "veivutuni",
          "cudru"
        ],
        "answer": 0,
        "explanation": "vakavucesa means something like \"making you lazy\".",
        "id": "unit38-m-27",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Which word, closer to 'repentant', is used instead of 'sorry', 'regret' or 'remorse'?",
        "choices": [
          "madua",
          "dokadoka",
          "veivutuni",
          "vakavucesa"
        ],
        "answer": 2,
        "explanation": "veivutuni can also be a verb, \"to repent\".",
        "id": "unit38-m-28",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "In Fiji, which word for 'curious' tends to mean 'nosy' or 'wanting to know too much'?",
        "choices": [
          "madua",
          "viavia kila",
          "cudru",
          "dokadoka"
        ],
        "answer": 1,
        "explanation": "viavia kila has a negative connotation in Fiji.",
        "id": "unit38-m-29",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Which word translates 'embarrassed' but more closely means 'ashamed'?",
        "choices": [
          "veivutuni",
          "cudru",
          "vakavucesa",
          "madua"
        ],
        "answer": 3,
        "explanation": "There is no separate Fijian word for the milder English 'embarrassment'.",
        "id": "unit38-m-30",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian word for 'ashamed / embarrassed'",
        "answer": "madua",
        "explanation": "madua translates 'embarrassed' but more closely means 'ashamed'.",
        "id": "unit38-m-31",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian word for 'bored'",
        "answer": "vakavucesa",
        "explanation": "vakavucesa = bored (making you lazy).",
        "id": "unit38-m-32",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Story: 'E rau veiwatini o Jone kei Mere. E tolu na luvedrau...' How many children do Jone and Mere have, answering 'E vica na luvei Jone kei Mere?'",
        "choices": [
          "E rua na luvedrau.",
          "E lima na luvedrau.",
          "E tolu na luvedrau.",
          "E vitu na luvedrau."
        ],
        "answer": 2,
        "explanation": "The story says \"E tolu na luvedrau\".",
        "id": "unit38-m-33",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Story question: 'Na cava e manati Pita?' What does the story say?",
        "choices": [
          "E mosi na tabana.",
          "E buno katakata o koya.",
          "E vulaci na yagona.",
          "E sa oca o rau."
        ],
        "answer": 0,
        "explanation": "Pita (age ten, yabaki tini): \"E mosi na tabana.\"",
        "id": "unit38-m-34",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Story question: 'Na mate cava e tauvi Ana?' What does the story say?",
        "choices": [
          "E mosi na tabana.",
          "E buno katakata o koya.",
          "E vulaci na yagona.",
          "E vuce na baluna."
        ],
        "answer": 1,
        "explanation": "Ana (age five): \"E buno katakata o koya.\"",
        "id": "unit38-m-35",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Story question: 'Na cava e manati Miri?' What does the story say?",
        "choices": [
          "E mosi na tabana.",
          "E buno katakata o koya.",
          "E tolu na luvedrau.",
          "E vulaci na yagona ka vuce na baluna."
        ],
        "answer": 3,
        "explanation": "Miri: \"E vulaci na yagona ka vuce na baluna.\"",
        "id": "unit38-m-36",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Complete: 'E sa yabaki ___ o Ana.'",
        "choices": [
          "lima",
          "vitu",
          "ono",
          "tinikarua"
        ],
        "answer": 0,
        "explanation": "Story: \"Na luvedrau yabaki lima o Ana.\"",
        "id": "unit38-m-37",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Complete: 'E rau sa ___ na veiwatini.'",
        "choices": [
          "marau",
          "tauvimate",
          "oca",
          "rarawa"
        ],
        "answer": 2,
        "explanation": "The story ends: \"E sa oca o rau na veiwatini.\"",
        "id": "unit38-m-38",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Story: 'E ratou tiko e vei na matavuvale nei Jone kei Mere?' What is the printed answer?",
        "choices": [
          "E ratou tiko e vale na matavuvale nei Jone kei Mere.",
          "E ratou tiko e valenibula kei Vuniwai na matavuvale nei Jone kei Mere.",
          "E rau veiwatini o Jone kei Mere.",
          "E sa oca o rau na veiwatini."
        ],
        "answer": 1,
        "explanation": "The manual prints this as the example answer.",
        "id": "unit38-m-39",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "True or false? 'E luvei Jone kei Mere o Pita. E buno katakata o koya.' (Pita has a fever.)",
        "choices": [
          "False",
          "True",
          "Not stated",
          "Both Pita and Ana"
        ],
        "answer": 0,
        "explanation": "Pita has a sore tabana; it is Ana who is buno katakata.",
        "id": "unit38-m-40",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "True or false? 'E buno katakata o Ana.'",
        "choices": [
          "True",
          "False",
          "Not stated",
          "Only Miri"
        ],
        "answer": 0,
        "explanation": "Story: \"Na luvedrau yabaki lima o Ana. E buno katakata o koya.\"",
        "id": "unit38-m-41",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "In the story, which two parents' names appear in 'E rau veiwatini o ___ kei ___'?",
        "choices": [
          "Pita kei Ana",
          "Ana kei Miri",
          "Mere kei Pita",
          "Jone kei Mere"
        ],
        "answer": 3,
        "explanation": "The story opens: \"E rau veiwatini o Jone kei Mere.\"",
        "id": "unit38-m-42",
        "sources": [
          "[14]"
        ]
      }
    ],
    "skills": [
      38
    ],
    "manualPages": "97-102"
  },
  "unit39": {
    "title": "Lesson 15: Shopping",
    "description": "Ask the cost of things, name clothes and colours, and say money amounts.",
    "xp": 150,
    "sessionSize": 10,
    "note": "Ask the price with E vica na isau ni dua na ______? (What's the cost of one ______?), E ya vica na ______? or E vica na kena isau? (What's the price of this?); the answer is E rua na dola ($2). Kena ('its') often comes before the thing it refers to, as in Na kena isau na dalo (the dalo price). Say money as number + na dola and number + na sede, e.g. 10 na dola, 30 na sede. Colours follow the noun: vinivo karakarawa (blue dress). (iTaukei Language Training Manual, Lesson 15)",
    "culture": [
      {
        "text": "Asking and answering questions about goods in iTaukei will enhance your services when you deal with shopkeepers, canteen owners and market vendors; it is necessary to know this up front because you will be involved in the new CEEP program.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 15"
      },
      {
        "text": "Bargaining can be done in the market (for non-food items), duty free shops, retail shops and roadside stalls and vendors, but not in the market for food items, supermarkets and food stores. Ask for the 'special price' and use the Fijian phrases you learn to get a better deal.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 15"
      },
      {
        "text": "After buying it is almost a norm to express satisfaction or dissatisfaction (price, size, quality, etc.), in most cases satisfaction; when selling, it is important to understand your customers' feedback.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 15"
      },
      {
        "text": "What people wear in cities and towns differs greatly from village clothing. Women and young girls in the village would never wear clothes that expose a lot of their body or wear shorts or slacks, and villagers do not appreciate visitors from urban areas dressing this way.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 15"
      },
      {
        "text": "Homework: practise the one word build-up with your host family, ask them to make up their own, and read it in class the next day.",
        "sources": [
          "[14]"
        ],
        "ref": "Lesson 15"
      }
    ],
    "exercises": [
      {
        "type": "dialogue",
        "id": "unit39-dialogue",
        "title": "Buying mangoes",
        "prompt": "Buying mangoes: pick each of your replies.",
        "turns": [
          {
            "speaker": "Peter",
            "fijian": "Yadra",
            "english": "Morning",
            "choices": [
              "Yadra",
              "Vinaka.",
              "Au kerea e dua na ibinibini."
            ],
            "answer": 0
          },
          {
            "speaker": "Tomasi",
            "fijian": "Yadra vinaka!",
            "english": "Good morning!"
          },
          {
            "speaker": "Peter",
            "fijian": "E vica na isau ni dua na ibinibini maqo?",
            "english": "How much is the cost of one heap of mangoes?",
            "choices": [
              "I vei na sitoa ni volitaki sote?",
              "E vica na isau ni dua na ibinibini maqo?",
              "Vinaka."
            ],
            "answer": 1
          },
          {
            "speaker": "Tomasi",
            "fijian": "E rua na dola. ($2)",
            "english": "It's $2:00"
          },
          {
            "speaker": "Peter",
            "fijian": "Au kerea e dua na ibinibini.",
            "english": "Can I have one heap?",
            "choices": [
              "E vica na isau ni dua na ibinibini maqo?",
              "I vei na sitoa ni volitaki sote?",
              "Au kerea e dua na ibinibini."
            ],
            "answer": 2
          },
          {
            "speaker": "Tomasi",
            "fijian": "Qori. Vinaka vakalevu na volivoli.",
            "english": "There you are! Thank you very much for shopping."
          },
          {
            "speaker": "Peter",
            "fijian": "Vinaka.",
            "english": "Thank you.",
            "choices": [
              "Vinaka.",
              "Yadra",
              "E vica na isau ni dua na ibinibini maqo?"
            ],
            "answer": 0
          }
        ],
        "sources": [
          "[14]"
        ],
        "note": "Dialogue 1 at the market: you are Peter (iTaukei Language Training Manual, p. 108)."
      },
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "sote",
            "english": "shirt"
          },
          {
            "fijian": "tarausese balavu",
            "english": "long trousers"
          },
          {
            "fijian": "tarausese lekaleka",
            "english": "short trousers"
          },
          {
            "fijian": "sitokini",
            "english": "socks"
          },
          {
            "fijian": "sulu vakataga",
            "english": "sulu with pockets"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit39-m-1",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "beleti",
            "english": "belt"
          },
          {
            "fijian": "neketai",
            "english": "necktie"
          },
          {
            "fijian": "siqeleti",
            "english": "T-shirt"
          },
          {
            "fijian": "vinivo",
            "english": "dress"
          },
          {
            "fijian": "liku",
            "english": "skirt"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit39-m-2",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "suluira",
            "english": "long skirt"
          },
          {
            "fijian": "suluvakatoga",
            "english": "wrap around sulu"
          },
          {
            "fijian": "tavoi",
            "english": "handkerchief"
          },
          {
            "fijian": "kote",
            "english": "top"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit39-m-3",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'sote' mean?",
        "choices": [
          "belt",
          "shirt",
          "wrap around sulu",
          "socks"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"sote\" as \"shirt\".",
        "id": "unit39-m-4",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'long trousers'?",
        "choices": [
          "neketai",
          "tarausese balavu",
          "tavoi",
          "sulu vakataga"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"tarausese balavu\" as \"long trousers\".",
        "id": "unit39-m-5",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'tarausese lekaleka' mean?",
        "choices": [
          "T-shirt",
          "top",
          "belt",
          "short trousers"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"tarausese lekaleka\" as \"short trousers\".",
        "id": "unit39-m-6",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'socks'?",
        "choices": [
          "vinivo",
          "sote",
          "neketai",
          "sitokini"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"sitokini\" as \"socks\".",
        "id": "unit39-m-7",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'sulu vakataga' mean?",
        "choices": [
          "skirt",
          "sulu with pockets",
          "long trousers",
          "T-shirt"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"sulu vakataga\" as \"sulu with pockets\".",
        "id": "unit39-m-8",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'belt'?",
        "choices": [
          "suluira",
          "beleti",
          "tarausese lekaleka",
          "vinivo"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"beleti\" as \"belt\".",
        "id": "unit39-m-9",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'neketai' mean?",
        "choices": [
          "wrap around sulu",
          "socks",
          "skirt",
          "necktie"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"neketai\" as \"necktie\".",
        "id": "unit39-m-10",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'T-shirt'?",
        "choices": [
          "tavoi",
          "sulu vakataga",
          "suluira",
          "siqeleti"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"siqeleti\" as \"T-shirt\".",
        "id": "unit39-m-11",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'vinivo' mean?",
        "choices": [
          "top",
          "dress",
          "belt",
          "wrap around sulu"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"vinivo\" as \"dress\".",
        "id": "unit39-m-12",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'skirt'?",
        "choices": [
          "sote",
          "liku",
          "neketai",
          "tavoi"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"liku\" as \"skirt\".",
        "id": "unit39-m-13",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'suluira' mean?",
        "choices": [
          "long trousers",
          "T-shirt",
          "top",
          "long skirt"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"suluira\" as \"long skirt\".",
        "id": "unit39-m-14",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'wrap around sulu'?",
        "choices": [
          "tarausese lekaleka",
          "vinivo",
          "sote",
          "suluvakatoga"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"suluvakatoga\" as \"wrap around sulu\".",
        "id": "unit39-m-15",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'tavoi' mean?",
        "choices": [
          "socks",
          "handkerchief",
          "skirt",
          "long trousers"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"tavoi\" as \"handkerchief\".",
        "id": "unit39-m-16",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'top'?",
        "choices": [
          "sulu vakataga",
          "kote",
          "suluira",
          "tarausese lekaleka"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"kote\" as \"top\".",
        "id": "unit39-m-17",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'shirt'",
        "answer": "sote",
        "explanation": "The manual glosses \"sote\" as \"shirt\".",
        "id": "unit39-m-18",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'socks'",
        "answer": "sitokini",
        "explanation": "The manual glosses \"sitokini\" as \"socks\".",
        "id": "unit39-m-19",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'dress'",
        "answer": "vinivo",
        "explanation": "The manual glosses \"vinivo\" as \"dress\".",
        "id": "unit39-m-20",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "loaloa",
            "english": "black"
          },
          {
            "fijian": "vulavula",
            "english": "white"
          },
          {
            "fijian": "karakarawa",
            "english": "blue"
          },
          {
            "fijian": "drokadroka",
            "english": "green"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit39-m-21",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "lokaloka",
            "english": "purple"
          },
          {
            "fijian": "damudamu",
            "english": "red"
          },
          {
            "fijian": "dromodromo",
            "english": "yellow"
          },
          {
            "fijian": "masikuvui",
            "english": "brown"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit39-m-22",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "seninawanawa",
            "english": "orange"
          },
          {
            "fijian": "tavutonotono",
            "english": "spotted"
          },
          {
            "fijian": "oriori",
            "english": "striped"
          },
          {
            "fijian": "duiroka",
            "english": "multicolored"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit39-m-23",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'loaloa' mean?",
        "choices": [
          "red",
          "black",
          "multicolored",
          "green"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"loaloa\" as \"black\".",
        "id": "unit39-m-24",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'white'?",
        "choices": [
          "dromodromo",
          "vulavula",
          "loaloa",
          "lokaloka"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"vulavula\" as \"white\".",
        "id": "unit39-m-25",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'karakarawa' mean?",
        "choices": [
          "brown",
          "white",
          "red",
          "blue"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"karakarawa\" as \"blue\".",
        "id": "unit39-m-26",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'green'?",
        "choices": [
          "seninawanawa",
          "karakarawa",
          "dromodromo",
          "drokadroka"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"drokadroka\" as \"green\".",
        "id": "unit39-m-27",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'lokaloka' mean?",
        "choices": [
          "spotted",
          "purple",
          "green",
          "brown"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"lokaloka\" as \"purple\".",
        "id": "unit39-m-28",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'red'?",
        "choices": [
          "oriori",
          "damudamu",
          "lokaloka",
          "seninawanawa"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"damudamu\" as \"red\".",
        "id": "unit39-m-29",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'dromodromo' mean?",
        "choices": [
          "multicolored",
          "red",
          "spotted",
          "yellow"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"dromodromo\" as \"yellow\".",
        "id": "unit39-m-30",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'brown'?",
        "choices": [
          "loaloa",
          "dromodromo",
          "oriori",
          "masikuvui"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"masikuvui\" as \"brown\".",
        "id": "unit39-m-31",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'seninawanawa' mean?",
        "choices": [
          "white",
          "orange",
          "multicolored",
          "green"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"seninawanawa\" as \"orange\".",
        "id": "unit39-m-32",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'spotted'?",
        "choices": [
          "karakarawa",
          "tavutonotono",
          "seninawanawa",
          "loaloa"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"tavutonotono\" as \"spotted\".",
        "id": "unit39-m-33",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'oriori' mean?",
        "choices": [
          "green",
          "white",
          "red",
          "striped"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"oriori\" as \"striped\".",
        "id": "unit39-m-34",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'multicolored'?",
        "choices": [
          "lokaloka",
          "karakarawa",
          "dromodromo",
          "duiroka"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"duiroka\" as \"multicolored\".",
        "id": "unit39-m-35",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'blue'",
        "answer": "karakarawa",
        "explanation": "The manual glosses \"karakarawa\" as \"blue\".",
        "id": "unit39-m-36",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'red'",
        "answer": "damudamu",
        "explanation": "The manual glosses \"damudamu\" as \"red\".",
        "id": "unit39-m-37",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the shop dialogue lines with the English.",
        "pairs": [
          {
            "fijian": "Yadra vinaka!",
            "english": "Good morning!"
          },
          {
            "fijian": "Au kerea e dua na ibinibini.",
            "english": "Can I have one heap?"
          },
          {
            "fijian": "Qori.",
            "english": "There you are!"
          },
          {
            "fijian": "Vinaka vakalevu na volivoli.",
            "english": "Thank you very much for shopping."
          }
        ],
        "explanation": "Dialogue 1, pp. 108-109.",
        "id": "unit39-m-38",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'E vica na isau ni dua na ibinibini maqo?' mean?",
        "choices": [
          "How much is the cost of one heap of mangoes?",
          "Can I have one heap?",
          "It's $2.00",
          "Where can one buy a shirt?"
        ],
        "answer": 0,
        "explanation": "Printed gloss on p. 108.",
        "id": "unit39-m-39",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'It's $2:00'?",
        "choices": [
          "E tini na dola.",
          "E rua na dola.",
          "E vica na dola.",
          "E ruasagavulu na dola."
        ],
        "answer": 1,
        "explanation": "Tomasi answers \"E rua na dola.\"",
        "id": "unit39-m-40",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'Au kerea e dua na ibinibini' mean?",
        "choices": [
          "How much is one heap?",
          "There you are!",
          "Can I have one heap?",
          "Thank you very much."
        ],
        "answer": 2,
        "explanation": "Printed gloss: \"Can I have one heap?\"",
        "id": "unit39-m-41",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'Qori. Vinaka vakalevu na volivoli.' mean?",
        "choices": [
          "Good morning! It's $2.",
          "Can I have one heap?",
          "How much is the cost?",
          "There you are! Thank you very much for shopping."
        ],
        "answer": 3,
        "explanation": "Printed gloss on p. 108.",
        "id": "unit39-m-42",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'How much is the cost of one heap of mangoes?'",
        "words": [
          "e",
          "vica",
          "na",
          "isau",
          "ni",
          "dua",
          "na",
          "ibinibini",
          "maqo",
          "dola",
          "kerea",
          "qori"
        ],
        "answer": "E vica na isau ni dua na ibinibini maqo?",
        "explanation": "Dialogue 1, Peter's question.",
        "id": "unit39-m-43",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'It is two dollars.'",
        "words": [
          "e",
          "rua",
          "na",
          "dola",
          "vica",
          "isau",
          "ni"
        ],
        "answer": "E rua na dola.",
        "explanation": "Dialogue 1: E rua na dola.",
        "id": "unit39-m-44",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'Can I have one heap?'",
        "words": [
          "au",
          "kerea",
          "e",
          "dua",
          "na",
          "ibinibini",
          "isau",
          "dola",
          "vica"
        ],
        "answer": "Au kerea e dua na ibinibini.",
        "explanation": "Dialogue 1, Peter's request.",
        "id": "unit39-m-45",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "E vica na ___ ni dua na ibinibini maqo?",
        "translation": "How much is the cost of one heap of mangoes?",
        "answer": "isau",
        "explanation": "isau = cost.",
        "id": "unit39-m-46",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "Au ___ e dua na ibinibini.",
        "translation": "Can I have one heap?",
        "answer": "kerea",
        "explanation": "kerea = request (word-by-word gloss \"I request\").",
        "id": "unit39-m-47",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "Qori. Vinaka vakalevu na ___.",
        "translation": "There you are. Thank you very much for shopping.",
        "answer": "volivoli",
        "explanation": "volivoli = shopping.",
        "id": "unit39-m-48",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the words from the 'how much' structure with their English.",
        "pairs": [
          {
            "fijian": "E vica",
            "english": "how much"
          },
          {
            "fijian": "isau",
            "english": "cost"
          },
          {
            "fijian": "ibinibini",
            "english": "heap"
          },
          {
            "fijian": "dola",
            "english": "dollars"
          },
          {
            "fijian": "vakalevu",
            "english": "very much"
          }
        ],
        "explanation": "Word-by-word glosses on p. 109.",
        "id": "unit39-m-49",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "In 'E vica na isau ni dua na ibinibini maqo?' which word is 'the cost'?",
        "choices": [
          "ibinibini",
          "maqo",
          "isau",
          "dua"
        ],
        "answer": 2,
        "explanation": "The structure table glosses isau as \"cost\".",
        "id": "unit39-m-50",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Which phrase asks 'What's the price of this?'",
        "choices": [
          "E vica na kena isau?",
          "E vica na dola?",
          "E rua na dola.",
          "Na cava qo?"
        ],
        "answer": 0,
        "explanation": "Printed in the list of ways to ask for the cost.",
        "id": "unit39-m-51",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'E ya vica na ________?' mean?",
        "choices": [
          "What's the price of this?",
          "How much is the __________?",
          "Can there be a discount?",
          "What is this?"
        ],
        "answer": 1,
        "explanation": "Printed in the list of ways to ask for cost.",
        "id": "unit39-m-52",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'E vica na isau ni dua na ______?' ask?",
        "choices": [
          "How much is the __________?",
          "What's the price of this?",
          "Where can one buy ______?",
          "What's the cost of one ______?"
        ],
        "answer": 3,
        "explanation": "Printed gloss: \"What's the cost of one ______?\"",
        "id": "unit39-m-53",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Which word can be translated as 'its' and often precedes the thing it refers to?",
        "choices": [
          "isau",
          "vica",
          "kena",
          "qori"
        ],
        "answer": 2,
        "explanation": "The manual calls kena the possessive pronoun \"its\".",
        "id": "unit39-m-54",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'Na kena levu na sote' mean?",
        "choices": [
          "shirt size (big)",
          "the dalo price",
          "the shirt is cheap",
          "its price the dalo"
        ],
        "answer": 0,
        "explanation": "Lit. \"its bigness the shirt\".",
        "id": "unit39-m-55",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'Na kena isau na dalo' mean?",
        "choices": [
          "shirt size (big)",
          "the dalo price",
          "how much is the dalo",
          "its bigness the shirt"
        ],
        "answer": 1,
        "explanation": "Lit. \"its price the dalo\".",
        "id": "unit39-m-56",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'its price' (the possessive word, two words)",
        "answer": "kena isau",
        "explanation": "kena isau = its price (Na kena isau na dalo).",
        "id": "unit39-m-57",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say $10.30 in the manual's formula?",
        "choices": [
          "30 na dola, 10 na sede",
          "10 na sede, 30 na dola",
          "1030 na dola",
          "10 na dola, 30 na sede"
        ],
        "answer": 3,
        "explanation": "Printed: \"$10.30 - 10 na dola, 30 na sede\".",
        "id": "unit39-m-58",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the Fijian for $38.00?",
        "choices": [
          "tolusagavulu ka walu na dola",
          "ciwasagavulu ka lima na sede",
          "walusagavulu ka tolu na dola",
          "38 na sede"
        ],
        "answer": 0,
        "explanation": "Printed on p. 110.",
        "id": "unit39-m-59",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the Fijian for $0.95?",
        "choices": [
          "tolusagavulu ka walu na dola",
          "ciwasagavulu ka lima na sede",
          "95 na dola",
          "lima na sede"
        ],
        "answer": 1,
        "explanation": "Printed: \"$0.95 - 95 na sede ciwasagavulu ka lima na sede.\"",
        "id": "unit39-m-60",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the money words.",
        "pairs": [
          {
            "fijian": "dola",
            "english": "dollar"
          },
          {
            "fijian": "sede",
            "english": "cents"
          }
        ],
        "explanation": "Money is said as number + na dola, then number + na sede.",
        "id": "unit39-m-61",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "In '30 na sede', what does 'sede' mean?",
        "choices": [
          "dollars",
          "shirt",
          "cents",
          "heap"
        ],
        "answer": 2,
        "explanation": "sede is used for cents in the money formula.",
        "id": "unit39-m-62",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the Dialogue 2 lines with the English.",
        "pairs": [
          {
            "fijian": "I vei na sitoa ni volitaki sote?",
            "english": "Where can one buy a shirt?"
          },
          {
            "fijian": "O rawa ni voli sote vei Jacks.",
            "english": "You can buy a shirt from Jacks."
          },
          {
            "fijian": "E sau vinaka?",
            "english": "Is it a good price?"
          },
          {
            "fijian": "E rawa ni lutusobu?",
            "english": "Can there be a discount?"
          }
        ],
        "explanation": "Dialogue 2, pp. 111.",
        "id": "unit39-m-63",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'I vei na sitoa ni volitaki sote?' mean?",
        "choices": [
          "Is it a good price?",
          "Where can one buy a shirt?",
          "Can there be a discount?",
          "What is this?"
        ],
        "answer": 1,
        "explanation": "Printed gloss on p. 111.",
        "id": "unit39-m-64",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you ask 'Is it a good price?'",
        "choices": [
          "E sau vinaka?",
          "E rawa ni lutusobu?",
          "E vica na kena isau?",
          "Na cava qo?"
        ],
        "answer": 0,
        "explanation": "E sau vinaka? = Is it a good price?",
        "id": "unit39-m-65",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you ask 'Can there be a discount?'",
        "choices": [
          "E sau vinaka?",
          "E vica na isau?",
          "Au kerea e dua.",
          "E rawa ni lutusobu?"
        ],
        "answer": 3,
        "explanation": "E rawa ni lutu sobu? = It can/possible fall down?",
        "id": "unit39-m-66",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'O rawa ni voli sote vei Jacks' mean?",
        "choices": [
          "Can there be a discount?",
          "Where can one buy a shirt?",
          "You can buy a shirt from Jacks.",
          "It is a good price."
        ],
        "answer": 2,
        "explanation": "Printed gloss: \"You can buy a shirt from Jacks.\"",
        "id": "unit39-m-67",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "In Dialogue 2 the shirt costs 'e ruasagavulu na dola'. How much is that?",
        "choices": [
          "$10",
          "$20",
          "$2",
          "$200"
        ],
        "answer": 1,
        "explanation": "ruasagavulu is twenty.",
        "id": "unit39-m-68",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Mela says 'Io! E tini na dola ke lutusobu.' What is the price with a discount?",
        "choices": [
          "$10",
          "$20",
          "$2",
          "$100"
        ],
        "answer": 0,
        "explanation": "tini = ten.",
        "id": "unit39-m-69",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'Where can one buy a shirt?'",
        "words": [
          "i",
          "vei",
          "na",
          "sitoa",
          "ni",
          "volitaki",
          "sote",
          "voli",
          "vei",
          "dola"
        ],
        "answer": "I vei na sitoa ni volitaki sote?",
        "explanation": "Dialogue 2, Ura's question.",
        "id": "unit39-m-70",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'Can there be a discount?'",
        "words": [
          "e",
          "rawa",
          "ni",
          "lutusobu",
          "sau",
          "vinaka",
          "voli"
        ],
        "answer": "E rawa ni lutusobu?",
        "explanation": "Dialogue 2: E rawa ni lutusobu?",
        "id": "unit39-m-71",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "E ___ vinaka?",
        "translation": "Is it a good price?",
        "answer": "sau",
        "explanation": "sau = price (\"good price?\").",
        "id": "unit39-m-72",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "O rawa ni voli sote ___ Jacks.",
        "translation": "You can buy a shirt from Jacks.",
        "answer": "vei",
        "explanation": "vei = from.",
        "id": "unit39-m-73",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "E rawa ni ___?",
        "translation": "Can there be a discount?",
        "answer": "lutusobu",
        "explanation": "lutu sobu = fall down; used for a discount.",
        "id": "unit39-m-74",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'shop' (as in 'sitoa ni volitaki sote'): the word for shop",
        "answer": "sitoa",
        "explanation": "The structure table glosses sitoa as \"shop\".",
        "id": "unit39-m-75",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the Dialogue 3 questions with the English.",
        "pairs": [
          {
            "fijian": "Na cava qo?",
            "english": "What is this?"
          },
          {
            "fijian": "Na cava qori?",
            "english": "What is that (near you)?"
          },
          {
            "fijian": "Na cava oya?",
            "english": "What is that (over there)?"
          },
          {
            "fijian": "Na isulu cava qo?",
            "english": "What clothing is this?"
          },
          {
            "fijian": "Na tarausese cava?",
            "english": "What trousers are these?"
          }
        ],
        "explanation": "Dialogue 3, p. 112.",
        "id": "unit39-m-76",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the answers with the English.",
        "pairs": [
          {
            "fijian": "Qori na kote.",
            "english": "That's a top."
          },
          {
            "fijian": "Qo na vinivo.",
            "english": "This is a dress."
          },
          {
            "fijian": "Oya na sitokini.",
            "english": "Those are a pair of socks."
          },
          {
            "fijian": "Na tarausese lekaleka.",
            "english": "Short trousers."
          },
          {
            "fijian": "Na vinivo balavu.",
            "english": "It's a long dress."
          }
        ],
        "explanation": "Dialogue 3, p. 112.",
        "id": "unit39-m-77",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Which word means 'this' in Dialogue 3?",
        "choices": [
          "qo",
          "qori",
          "oya",
          "cava"
        ],
        "answer": 0,
        "explanation": "qo = this, qori = that (near you), oya = that (over there).",
        "id": "unit39-m-78",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Which word means 'that (near you)'?",
        "choices": [
          "qo",
          "qori",
          "oya",
          "na"
        ],
        "answer": 1,
        "explanation": "Na cava qori? = What is that (near you)?",
        "id": "unit39-m-79",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Which word means 'that (over there)'?",
        "choices": [
          "qo",
          "qori",
          "oya",
          "cava"
        ],
        "answer": 2,
        "explanation": "Na cava oya? = What is that (over there)?",
        "id": "unit39-m-80",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'What clothing is this?'",
        "choices": [
          "Na cava qo?",
          "Na tarausese cava?",
          "Na vinivo cava?",
          "Na isulu cava qo?"
        ],
        "answer": 3,
        "explanation": "Printed gloss: \"What clothing is this?\"",
        "id": "unit39-m-81",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'Na tarausese cava?' mean?",
        "choices": [
          "What clothing is this?",
          "What trousers are these?",
          "What dress is this?",
          "What is that?"
        ],
        "answer": 1,
        "explanation": "Printed gloss: \"What trousers are these?\"",
        "id": "unit39-m-82",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'Na vinivo cava?' mean?",
        "choices": [
          "What dress is this?",
          "What trousers are these?",
          "What clothing is this?",
          "What is this?"
        ],
        "answer": 0,
        "explanation": "Printed gloss: \"What dress is this?\"",
        "id": "unit39-m-83",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'Qori na siqeleti.' mean in Dialogue 3?",
        "choices": [
          "That's a top.",
          "Those are a pair of socks.",
          "That's a singlet.",
          "It's a long dress."
        ],
        "answer": 2,
        "explanation": "Dialogue 3 glosses it as \"That's a singlet.\" (the vocabulary list glosses siqeleti as T-shirt).",
        "id": "unit39-m-84",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'Oya na sitokini.' mean?",
        "choices": [
          "That's a top.",
          "This is a dress.",
          "Short trousers.",
          "Those are a pair of socks."
        ],
        "answer": 3,
        "explanation": "Printed gloss: \"Those are a pair of socks.\"",
        "id": "unit39-m-85",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'This is a dress.'",
        "words": [
          "qo",
          "na",
          "vinivo",
          "qori",
          "kote",
          "oya"
        ],
        "answer": "Qo na vinivo.",
        "explanation": "Dialogue 3: Qo na vinivo.",
        "id": "unit39-m-86",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'That is a top.'",
        "words": [
          "qori",
          "na",
          "kote",
          "qo",
          "vinivo",
          "oya"
        ],
        "answer": "Qori na kote.",
        "explanation": "Dialogue 3: Qori na kote.",
        "id": "unit39-m-87",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'What is that (over there)?'",
        "words": [
          "na",
          "cava",
          "oya",
          "qo",
          "qori",
          "vinivo"
        ],
        "answer": "Na cava oya?",
        "explanation": "Dialogue 3: Na cava oya?",
        "id": "unit39-m-88",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "Na ___ qori?",
        "translation": "What is that (near you)?",
        "answer": "cava",
        "explanation": "cava = what.",
        "id": "unit39-m-89",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "Na tarausese ___.",
        "translation": "Short trousers.",
        "answer": "lekaleka",
        "explanation": "tarausese lekaleka = short trousers.",
        "id": "unit39-m-90",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "Na vinivo ___.",
        "translation": "It's a long dress.",
        "answer": "balavu",
        "explanation": "balavu = long.",
        "id": "unit39-m-91",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the one word build-up lines with the English.",
        "pairs": [
          {
            "fijian": "karakarawa",
            "english": "blue"
          },
          {
            "fijian": "vinivo karakarawa",
            "english": "blue dress"
          },
          {
            "fijian": "noqu vinivo karakarawa",
            "english": "my blue dress"
          },
          {
            "fijian": "na noqu vinivo karakarawa",
            "english": "(the) my blue dress"
          }
        ],
        "explanation": "Practice 15 builds up a sentence from the colour word.",
        "id": "unit39-m-92",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'na noqu vinivo e karakarawa' mean?",
        "choices": [
          "(the) my blue dress",
          "(the) my dress is blue",
          "my blue dress",
          "blue dress"
        ],
        "answer": 1,
        "explanation": "Printed gloss on p. 114.",
        "id": "unit39-m-93",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'na noqu vinivo e roka karakarawa' mean?",
        "choices": [
          "(the) my dress is blue",
          "my blue dress",
          "(the) my dress is blue in color",
          "blue dress"
        ],
        "answer": 2,
        "explanation": "Printed gloss on p. 114.",
        "id": "unit39-m-94",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'blue dress'?",
        "choices": [
          "vinivo karakarawa",
          "karakarawa vinivo",
          "noqu vinivo",
          "vinivo e karakarawa"
        ],
        "answer": 0,
        "explanation": "Practice 15: vinivo karakarawa = blue dress.",
        "id": "unit39-m-95",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'my blue dress'?",
        "choices": [
          "vinivo karakarawa",
          "na noqu vinivo",
          "vinivo noqu",
          "noqu vinivo karakarawa"
        ],
        "answer": 3,
        "explanation": "Practice 15: noqu vinivo karakarawa = my blue dress.",
        "id": "unit39-m-96",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: '(the) my dress is blue'",
        "words": [
          "na",
          "noqu",
          "vinivo",
          "e",
          "karakarawa",
          "roka",
          "vulavula",
          "sote"
        ],
        "answer": "na noqu vinivo e karakarawa",
        "explanation": "Practice 15 build-up.",
        "id": "unit39-m-97",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "sentence_builder",
        "prompt": "Build: 'blue dress'",
        "words": [
          "vinivo",
          "karakarawa",
          "noqu",
          "na",
          "loaloa"
        ],
        "answer": "vinivo karakarawa",
        "explanation": "Practice 15 build-up.",
        "id": "unit39-m-98",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "cloze",
        "prompt": "na noqu vinivo e ___",
        "translation": "(the) my dress is blue",
        "answer": "karakarawa",
        "explanation": "The colour word comes after e.",
        "id": "unit39-m-99",
        "sources": [
          "[14]"
        ]
      }
    ],
    "skills": [
      39
    ],
    "manualPages": "107-114"
  },
  "unit40": {
    "title": "Appendix 2: Handy list of Fijian verbs",
    "description": "32 base verbs with their English meanings and intransitive and transitive forms, plus the history of the Fijian language.",
    "xp": 150,
    "sessionSize": 10,
    "note": "The handy list gives each base verb with its English meaning, an intransitive form and a transitive form, for example voli (to buy, shop) with volivoli/veivoli (intransitive) and voli-a (transitive). Some verbs have no intransitive form (shown as --), such as vakayaga (to use), whose transitive form is vakayaga-taka. (iTaukei Language Training Manual, Appendix 2)",
    "culture": [
      {
        "text": "Fijian belongs to the Austronesian language family (Oceanic sub-family), which spreads from Madagascar to Hawaii and Easter Island; the languages in this family are mutually indecipherable but share some common words.",
        "sources": [
          "[14]"
        ],
        "ref": "Appendix 1"
      },
      {
        "text": "Little is known about Fijian before European and American traders arrived in the late 18th and early 19th century and first wrote the words down. The 'standard' language used in the manual was chosen from several dialects, and Fijian is still strongest in its oral rather than written tradition.",
        "sources": [
          "[14]"
        ],
        "ref": "Appendix 1"
      },
      {
        "text": "Methodist missionaries David Cargill and William Cross arrived at Lakeba (Lau) in 1835 from Tonga. Cargill, the more accomplished linguist, developed through trial and error the consistent alphabet still in use today and wrote the first dictionary and grammar.",
        "sources": [
          "[14]"
        ],
        "ref": "Appendix 1"
      },
      {
        "text": "Cargill thought one Bible translation in the Lauan dialect would serve all Fijians, but his successor John Hunt disagreed. In the mid-1840s the missionaries chose a single dialect, Bauan, partly because of its similarity to other dialects and the political power of the chiefs of that little island.",
        "sources": [
          "[14]"
        ],
        "ref": "Appendix 1"
      },
      {
        "text": "The standard Fijian used in the Bible translation (and today) is not identical to na Vosa Vakabau, but because David Hazelwood codified it in his grammar and dictionary it is still usually called 'Bauan'.",
        "sources": [
          "[14]"
        ],
        "ref": "Appendix 1"
      },
      {
        "text": "In the early 20th century European residents and colonial officials complained that the spelling did not follow English phonetics, but Cargill's alphabet stayed in use except on colonial documents and some government maps, where Nadi is spelled 'Nandi' and Sigatoka 'Singatoka'.",
        "sources": [
          "[14]"
        ],
        "ref": "Appendix 1"
      },
      {
        "text": "The most notable recent additions are borrowed English words, some Fijianized like veleti (plate) and some unchanged like 'fit tiko' (in good shape).",
        "sources": [
          "[14]"
        ],
        "ref": "Appendix 1"
      },
      {
        "text": "Vernacular documents common in Fijian households include the Bible, the Methodist hymn book, the weekly newspaper Nai Lalakai, the monthly magazine Na Mata and the Na Viti school books; government and NGO documents in Fijian and English are also good resources to expand your vocabulary at your site.",
        "sources": [
          "[14]"
        ],
        "ref": "Appendix 1"
      }
    ],
    "exercises": [
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "voli",
            "english": "to buy, shop"
          },
          {
            "fijian": "kau",
            "english": "to take"
          },
          {
            "fijian": "biu",
            "english": "to leave, to place, to put"
          },
          {
            "fijian": "tei",
            "english": "to farm, to plant"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit40-m-1",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "lave",
            "english": "to lift, raise"
          },
          {
            "fijian": "caqe",
            "english": "to kick"
          },
          {
            "fijian": "vakayaga",
            "english": "to use"
          },
          {
            "fijian": "talei",
            "english": "to treasure, to value"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit40-m-2",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "qoli",
            "english": "to fish"
          },
          {
            "fijian": "vakania",
            "english": "to feed"
          },
          {
            "fijian": "susu",
            "english": "to raise, to grow"
          },
          {
            "fijian": "siko",
            "english": "to visit"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit40-m-3",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "vuli",
            "english": "to study"
          },
          {
            "fijian": "gunu",
            "english": "to drink"
          },
          {
            "fijian": "kerea",
            "english": "to request"
          },
          {
            "fijian": "vinakata",
            "english": "to want, to need"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit40-m-4",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "rai",
            "english": "to see"
          },
          {
            "fijian": "kila",
            "english": "to know, to understand"
          },
          {
            "fijian": "sara",
            "english": "to observe, to witness"
          },
          {
            "fijian": "keli",
            "english": "to dig"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit40-m-5",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "vakamacala",
            "english": "to explain"
          },
          {
            "fijian": "vakarai",
            "english": "to show, display"
          },
          {
            "fijian": "rere",
            "english": "to fear"
          },
          {
            "fijian": "vesu",
            "english": "to tie"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit40-m-6",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "taro",
            "english": "to ask, to question"
          },
          {
            "fijian": "sau",
            "english": "to answer, to respond"
          },
          {
            "fijian": "caka",
            "english": "to do, to make"
          },
          {
            "fijian": "sava",
            "english": "to clean clothes"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit40-m-7",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match the Fijian with the English.",
        "pairs": [
          {
            "fijian": "were",
            "english": "to weed, cut grass"
          },
          {
            "fijian": "sogo",
            "english": "to close"
          },
          {
            "fijian": "dola",
            "english": "to open"
          },
          {
            "fijian": "cabe",
            "english": "to climb, to ascend"
          }
        ],
        "explanation": "These pairs are printed together in the manual's vocabulary.",
        "id": "unit40-m-8",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'voli' mean?",
        "choices": [
          "to kick",
          "to buy, shop",
          "to visit",
          "to know, to understand"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"voli\" as \"to buy, shop\".",
        "id": "unit40-m-9",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'to take'?",
        "choices": [
          "vakayaga",
          "kau",
          "vuli",
          "sara"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"kau\" as \"to take\".",
        "id": "unit40-m-10",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'biu' mean?",
        "choices": [
          "to treasure, to value",
          "to drink",
          "to dig",
          "to leave, to place, to put"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"biu\" as \"to leave, to place, to put\".",
        "id": "unit40-m-11",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'to farm, to plant'?",
        "choices": [
          "qoli",
          "kerea",
          "vakamacala",
          "tei"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"tei\" as \"to farm, to plant\".",
        "id": "unit40-m-12",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'lave' mean?",
        "choices": [
          "to feed",
          "to lift, raise",
          "to want, to need",
          "to show, display"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"lave\" as \"to lift, raise\".",
        "id": "unit40-m-13",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'to kick'?",
        "choices": [
          "susu",
          "caqe",
          "rai",
          "rere"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"caqe\" as \"to kick\".",
        "id": "unit40-m-14",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'vakayaga' mean?",
        "choices": [
          "to visit",
          "to know, to understand",
          "to tie",
          "to use"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"vakayaga\" as \"to use\".",
        "id": "unit40-m-15",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'to treasure, to value'?",
        "choices": [
          "vuli",
          "sara",
          "taro",
          "talei"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"talei\" as \"to treasure, to value\".",
        "id": "unit40-m-16",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'qoli' mean?",
        "choices": [
          "to drink",
          "to fish",
          "to dig",
          "to answer, to respond"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"qoli\" as \"to fish\".",
        "id": "unit40-m-17",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'to feed'?",
        "choices": [
          "kerea",
          "vakania",
          "vakamacala",
          "caka"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"vakania\" as \"to feed\".",
        "id": "unit40-m-18",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'susu' mean?",
        "choices": [
          "to want, to need",
          "to show, display",
          "to clean clothes",
          "to raise, to grow"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"susu\" as \"to raise, to grow\".",
        "id": "unit40-m-19",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'to visit'?",
        "choices": [
          "rai",
          "rere",
          "were",
          "siko"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"siko\" as \"to visit\".",
        "id": "unit40-m-20",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'vuli' mean?",
        "choices": [
          "to know, to understand",
          "to study",
          "to tie",
          "to close"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"vuli\" as \"to study\".",
        "id": "unit40-m-21",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'to drink'?",
        "choices": [
          "sara",
          "gunu",
          "taro",
          "dola"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"gunu\" as \"to drink\".",
        "id": "unit40-m-22",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'kerea' mean?",
        "choices": [
          "to dig",
          "to climb, to ascend",
          "to know, to understand",
          "to request"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"kerea\" as \"to request\".",
        "id": "unit40-m-23",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'to want, to need'?",
        "choices": [
          "vakamacala",
          "caka",
          "voli",
          "vinakata"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"vinakata\" as \"to want, to need\".",
        "id": "unit40-m-24",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'rai' mean?",
        "choices": [
          "to clean clothes",
          "to see",
          "to take",
          "to dig"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"rai\" as \"to see\".",
        "id": "unit40-m-25",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'to know, to understand'?",
        "choices": [
          "rere",
          "kila",
          "were",
          "biu"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"kila\" as \"to know, to understand\".",
        "id": "unit40-m-26",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'sara' mean?",
        "choices": [
          "to tie",
          "to close",
          "to farm, to plant",
          "to observe, to witness"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"sara\" as \"to observe, to witness\".",
        "id": "unit40-m-27",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'to dig'?",
        "choices": [
          "taro",
          "dola",
          "lave",
          "keli"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"keli\" as \"to dig\".",
        "id": "unit40-m-28",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'vakamacala' mean?",
        "choices": [
          "to answer, to respond",
          "to explain",
          "to climb, to ascend",
          "to kick"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"vakamacala\" as \"to explain\".",
        "id": "unit40-m-29",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'to show, display'?",
        "choices": [
          "caka",
          "vakarai",
          "voli",
          "vakayaga"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"vakarai\" as \"to show, display\".",
        "id": "unit40-m-30",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'rere' mean?",
        "choices": [
          "to clean clothes",
          "to take",
          "to treasure, to value",
          "to fear"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"rere\" as \"to fear\".",
        "id": "unit40-m-31",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'to tie'?",
        "choices": [
          "were",
          "biu",
          "qoli",
          "vesu"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"vesu\" as \"to tie\".",
        "id": "unit40-m-32",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'taro' mean?",
        "choices": [
          "to close",
          "to ask, to question",
          "to farm, to plant",
          "to feed"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"taro\" as \"to ask, to question\".",
        "id": "unit40-m-33",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'to answer, to respond'?",
        "choices": [
          "dola",
          "sau",
          "lave",
          "susu"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"sau\" as \"to answer, to respond\".",
        "id": "unit40-m-34",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'caka' mean?",
        "choices": [
          "to climb, to ascend",
          "to kick",
          "to visit",
          "to do, to make"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"caka\" as \"to do, to make\".",
        "id": "unit40-m-35",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'to clean clothes'?",
        "choices": [
          "voli",
          "vakayaga",
          "vuli",
          "sava"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"sava\" as \"to clean clothes\".",
        "id": "unit40-m-36",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'were' mean?",
        "choices": [
          "to take",
          "to weed, cut grass",
          "to treasure, to value",
          "to drink"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"were\" as \"to weed, cut grass\".",
        "id": "unit40-m-37",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'to close'?",
        "choices": [
          "biu",
          "sogo",
          "qoli",
          "kerea"
        ],
        "answer": 1,
        "explanation": "The manual glosses \"sogo\" as \"to close\".",
        "id": "unit40-m-38",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What does 'dola' mean?",
        "choices": [
          "to farm, to plant",
          "to feed",
          "to want, to need",
          "to open"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"dola\" as \"to open\".",
        "id": "unit40-m-39",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "How do you say 'to climb, to ascend'?",
        "choices": [
          "susu",
          "rai",
          "biu",
          "cabe"
        ],
        "answer": 3,
        "explanation": "The manual glosses \"cabe\" as \"to climb, to ascend\".",
        "id": "unit40-m-40",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'to buy, shop'",
        "answer": "voli",
        "explanation": "The manual glosses \"voli\" as \"to buy, shop\".",
        "id": "unit40-m-41",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'to study'",
        "answer": "vuli",
        "explanation": "The manual glosses \"vuli\" as \"to study\".",
        "id": "unit40-m-42",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'to drink'",
        "answer": "gunu",
        "explanation": "The manual glosses \"gunu\" as \"to drink\".",
        "id": "unit40-m-43",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'to see'",
        "answer": "rai",
        "explanation": "The manual glosses \"rai\" as \"to see\".",
        "id": "unit40-m-44",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'to ask, to question'",
        "answer": "taro",
        "explanation": "The manual glosses \"taro\" as \"to ask, to question\".",
        "id": "unit40-m-45",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the Fijian for 'to open'",
        "answer": "dola",
        "explanation": "The manual glosses \"dola\" as \"to open\".",
        "id": "unit40-m-46",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match each base verb with its transitive form.",
        "pairs": [
          {
            "fijian": "voli",
            "english": "voli-a"
          },
          {
            "fijian": "kau",
            "english": "kau-ta"
          },
          {
            "fijian": "qoli",
            "english": "qoli-va"
          },
          {
            "fijian": "gunu",
            "english": "gunu-va"
          }
        ],
        "explanation": "Transitive forms are printed in the Transitive column of Appendix 2.",
        "id": "unit40-m-47",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match each base verb with its transitive form.",
        "pairs": [
          {
            "fijian": "rai",
            "english": "rai-ca"
          },
          {
            "fijian": "keli",
            "english": "keli-a"
          },
          {
            "fijian": "vesu",
            "english": "vesu-ka"
          },
          {
            "fijian": "taro",
            "english": "taro-ga"
          }
        ],
        "explanation": "Transitive forms are printed in the Transitive column of Appendix 2.",
        "id": "unit40-m-48",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match each base verb with its transitive form.",
        "pairs": [
          {
            "fijian": "sau",
            "english": "sau-ma"
          },
          {
            "fijian": "sogo",
            "english": "sogo-ta"
          },
          {
            "fijian": "dola",
            "english": "dola-va"
          },
          {
            "fijian": "cabe",
            "english": "cabe-ta"
          }
        ],
        "explanation": "Transitive forms are printed in the Transitive column of Appendix 2.",
        "id": "unit40-m-49",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the transitive form of 'voli' in Appendix 2?",
        "choices": [
          "gunu-va",
          "voli-a",
          "vesu-ka",
          "sogo-ta"
        ],
        "answer": 1,
        "explanation": "The manual lists voli with the transitive form voli-a.",
        "id": "unit40-m-50",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the transitive form of 'kau' in Appendix 2?",
        "choices": [
          "rai-ca",
          "taro-ga",
          "kau-ta",
          "dola-va"
        ],
        "answer": 2,
        "explanation": "The manual lists kau with the transitive form kau-ta.",
        "id": "unit40-m-51",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the transitive form of 'qoli' in Appendix 2?",
        "choices": [
          "keli-a",
          "sau-ma",
          "cabe-ta",
          "qoli-va"
        ],
        "answer": 3,
        "explanation": "The manual lists qoli with the transitive form qoli-va.",
        "id": "unit40-m-52",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the transitive form of 'gunu' in Appendix 2?",
        "choices": [
          "gunu-va",
          "vesu-ka",
          "sogo-ta",
          "voli-a"
        ],
        "answer": 0,
        "explanation": "The manual lists gunu with the transitive form gunu-va.",
        "id": "unit40-m-53",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the transitive form of 'rai' in Appendix 2?",
        "choices": [
          "taro-ga",
          "rai-ca",
          "dola-va",
          "kau-ta"
        ],
        "answer": 1,
        "explanation": "The manual lists rai with the transitive form rai-ca.",
        "id": "unit40-m-54",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the transitive form of 'keli' in Appendix 2?",
        "choices": [
          "sau-ma",
          "cabe-ta",
          "keli-a",
          "qoli-va"
        ],
        "answer": 2,
        "explanation": "The manual lists keli with the transitive form keli-a.",
        "id": "unit40-m-55",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the transitive form of 'vesu' in Appendix 2?",
        "choices": [
          "sogo-ta",
          "voli-a",
          "gunu-va",
          "vesu-ka"
        ],
        "answer": 3,
        "explanation": "The manual lists vesu with the transitive form vesu-ka.",
        "id": "unit40-m-56",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the transitive form of 'taro' in Appendix 2?",
        "choices": [
          "taro-ga",
          "dola-va",
          "kau-ta",
          "rai-ca"
        ],
        "answer": 0,
        "explanation": "The manual lists taro with the transitive form taro-ga.",
        "id": "unit40-m-57",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the transitive form of 'sau' in Appendix 2?",
        "choices": [
          "cabe-ta",
          "sau-ma",
          "qoli-va",
          "keli-a"
        ],
        "answer": 1,
        "explanation": "The manual lists sau with the transitive form sau-ma.",
        "id": "unit40-m-58",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the transitive form of 'sogo' in Appendix 2?",
        "choices": [
          "voli-a",
          "gunu-va",
          "sogo-ta",
          "vesu-ka"
        ],
        "answer": 2,
        "explanation": "The manual lists sogo with the transitive form sogo-ta.",
        "id": "unit40-m-59",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the transitive form of 'dola' in Appendix 2?",
        "choices": [
          "kau-ta",
          "rai-ca",
          "taro-ga",
          "dola-va"
        ],
        "answer": 3,
        "explanation": "The manual lists dola with the transitive form dola-va.",
        "id": "unit40-m-60",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the transitive form of 'cabe' in Appendix 2?",
        "choices": [
          "cabe-ta",
          "qoli-va",
          "keli-a",
          "sau-ma"
        ],
        "answer": 0,
        "explanation": "The manual lists cabe with the transitive form cabe-ta.",
        "id": "unit40-m-61",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match each base verb with its intransitive form.",
        "pairs": [
          {
            "fijian": "voli",
            "english": "volivoli, veivoli"
          },
          {
            "fijian": "tei",
            "english": "teitei"
          },
          {
            "fijian": "kerea",
            "english": "kerekere"
          },
          {
            "fijian": "siko",
            "english": "veisiko"
          }
        ],
        "explanation": "Intransitive forms are printed in the Intransitive column of Appendix 2.",
        "id": "unit40-m-62",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "matching",
        "prompt": "Match each base verb with its intransitive form.",
        "pairs": [
          {
            "fijian": "sara",
            "english": "sarasara"
          },
          {
            "fijian": "keli",
            "english": "kelikeli"
          },
          {
            "fijian": "vesu",
            "english": "vesuvesu"
          },
          {
            "fijian": "sava",
            "english": "savasava"
          }
        ],
        "explanation": "Intransitive forms are printed in the Intransitive column of Appendix 2.",
        "id": "unit40-m-63",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the intransitive form of 'voli' in Appendix 2?",
        "choices": [
          "kerekere",
          "sarasara",
          "volivoli, veivoli",
          "vesuvesu"
        ],
        "answer": 2,
        "explanation": "The manual lists voli with the intransitive form volivoli, veivoli.",
        "id": "unit40-m-64",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the intransitive form of 'tei' in Appendix 2?",
        "choices": [
          "veisiko",
          "kelikeli",
          "savasava",
          "teitei"
        ],
        "answer": 3,
        "explanation": "The manual lists tei with the intransitive form teitei.",
        "id": "unit40-m-65",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the intransitive form of 'kerea' in Appendix 2?",
        "choices": [
          "kerekere",
          "sarasara",
          "vesuvesu",
          "volivoli, veivoli"
        ],
        "answer": 0,
        "explanation": "The manual lists kerea with the intransitive form kerekere.",
        "id": "unit40-m-66",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the intransitive form of 'siko' in Appendix 2?",
        "choices": [
          "kelikeli",
          "veisiko",
          "savasava",
          "teitei"
        ],
        "answer": 1,
        "explanation": "The manual lists siko with the intransitive form veisiko.",
        "id": "unit40-m-67",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the intransitive form of 'sara' in Appendix 2?",
        "choices": [
          "vesuvesu",
          "volivoli, veivoli",
          "sarasara",
          "kerekere"
        ],
        "answer": 2,
        "explanation": "The manual lists sara with the intransitive form sarasara.",
        "id": "unit40-m-68",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the intransitive form of 'keli' in Appendix 2?",
        "choices": [
          "savasava",
          "teitei",
          "veisiko",
          "kelikeli"
        ],
        "answer": 3,
        "explanation": "The manual lists keli with the intransitive form kelikeli.",
        "id": "unit40-m-69",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the intransitive form of 'vesu' in Appendix 2?",
        "choices": [
          "vesuvesu",
          "volivoli, veivoli",
          "kerekere",
          "sarasara"
        ],
        "answer": 0,
        "explanation": "The manual lists vesu with the intransitive form vesuvesu.",
        "id": "unit40-m-70",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the intransitive form of 'sava' in Appendix 2?",
        "choices": [
          "teitei",
          "savasava",
          "veisiko",
          "kelikeli"
        ],
        "answer": 1,
        "explanation": "The manual lists sava with the intransitive form savasava.",
        "id": "unit40-m-71",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "Which of these verbs has no intransitive form (printed '--') in Appendix 2?",
        "choices": [
          "vakayaga",
          "gunu",
          "rai",
          "cabe"
        ],
        "answer": 0,
        "explanation": "vakayaga (to use) shows \"--\" for intransitive and vakayaga-taka as transitive.",
        "id": "unit40-m-72",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the transitive form of 'vakayaga' (to use)?",
        "choices": [
          "vakayaga-ta",
          "vakayaga-taka",
          "vakayaga-va",
          "vakayaga-ka"
        ],
        "answer": 1,
        "explanation": "Printed as vakayaga-taka.",
        "id": "unit40-m-73",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the transitive form of 'vakarai' (to show, display)?",
        "choices": [
          "vakarai-ca",
          "vakarai-ta",
          "vakarai-taka",
          "vakarai-va"
        ],
        "answer": 2,
        "explanation": "Printed as vakarai-taka.",
        "id": "unit40-m-74",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the transitive form of 'talei' (to treasure, to value)?",
        "choices": [
          "talei-ta",
          "talei-va",
          "talei-ga",
          "talei-taka"
        ],
        "answer": 3,
        "explanation": "Printed as talei-taka.",
        "id": "unit40-m-75",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "multiple_choice",
        "prompt": "What is the transitive form of 'rere' (to fear)?",
        "choices": [
          "rere-vaka",
          "rere-ta",
          "rere-va",
          "rere-ka"
        ],
        "answer": 0,
        "explanation": "Printed as rere-vaka.",
        "id": "unit40-m-76",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the base verb for 'to dig'",
        "answer": "keli",
        "explanation": "keli = to dig; transitive keli-a.",
        "id": "unit40-m-77",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the base verb for 'to climb, to ascend'",
        "answer": "cabe",
        "explanation": "cabe = to climb, to ascend.",
        "id": "unit40-m-78",
        "sources": [
          "[14]"
        ]
      },
      {
        "type": "typing",
        "prompt": "Type the base verb for 'to visit'",
        "answer": "siko",
        "explanation": "siko = to visit; intransitive veisiko.",
        "id": "unit40-m-79",
        "sources": [
          "[14]"
        ]
      }
    ],
    "skills": [
      40
    ],
    "manualPages": "115-117"
  }

};

// Skill tree structure for the home page
const SKILL_TREE = [
  {
    id: "unit1",
    title: "Greetings",
    description: "Say hello, goodbye, and thank you",
    icon: "👋",
    xp: 100,
    prerequisites: [],
    unlocked: true
  },
  {
    id: "unit2",
    title: "Numbers",
    description: "Count from 1 to 20",
    icon: "🔢",
    xp: 100,
    prerequisites: ["unit1"],
    unlocked: false
  },
  {
    id: "unit3",
    title: "Pronouns",
    description: "I, you, he, she, we, they",
    icon: "🙋",
    xp: 100,
    prerequisites: ["unit2"],
    unlocked: false
  },
  {
    id: "unit4",
    title: "Family",
    description: "Family members and relationships",
    icon: "👨‍👩‍👧",
    xp: 120,
    prerequisites: ["unit3"],
    unlocked: false
  },
  {
    id: "unit5",
    title: "Body Parts",
    description: "Name parts of the body",
    icon: "💪",
    xp: 110,
    prerequisites: ["unit4"],
    unlocked: false
  },
  {
    id: "unit6",
    title: "Colors",
    description: "Basic color vocabulary",
    icon: "🎨",
    xp: 110,
    prerequisites: ["unit5"],
    unlocked: false
  },
  {
    id: "unit7",
    title: "Food",
    description: "Foods, drinks, and meals",
    icon: "🍽️",
    xp: 120,
    prerequisites: ["unit6"],
    unlocked: false
  },
  {
    id: "unit8",
    title: "Questions",
    description: "Ask 'what', 'who', 'where', 'when'",
    icon: "❓",
    xp: 110,
    prerequisites: ["unit7"],
    unlocked: false
  },
  {
    id: "unit9",
    title: "Verbs",
    description: "Eat, drink, go, come, see, know",
    icon: "🏃",
    xp: 130,
    prerequisites: ["unit8"],
    unlocked: false
  },
  {
    id: "unit10",
    title: "Sentences",
    description: "Build simple Fijian sentences",
    icon: "📝",
    xp: 140,
    prerequisites: ["unit9"],
    unlocked: false
  },
  {
    id: "unit11",
    title: "Animals",
    description: "Learn animal vocabulary — manumanu, ika, kolī, gata, and more",
    icon: "🐾",
    xp: 110,
    prerequisites: ["unit10"],
    unlocked: false
  },
  {
    id: "unit12",
    title: "Nature & Weather",
    description: "Learn about the sun, moon, stars, water, rain, and seasons",
    icon: "🌤️",
    xp: 120,
    prerequisites: ["unit11"],
    unlocked: false
  },
  {
    id: "unit13",
    title: "Adjectives",
    description: "Learn descriptive adjectives — big, small, long, short, new, old",
    icon: "📏",
    xp: 120,
    prerequisites: ["unit12"],
    unlocked: false
  },
  {
    id: "unit14",
    title: "Expanded Verbs",
    description: "Learn action verbs — swim, fly, walk, sit, stand, give, hold, throw",
    icon: "🏊",
    xp: 130,
    prerequisites: ["unit13"],
    unlocked: false
  },
  {
    id: "unit15",
    title: "Everyday Objects",
    description: "Learn words for common household items and objects",
    icon: "🏠",
    xp: 110,
    prerequisites: ["unit14"],
    unlocked: false
  },
  {
    id: "unit16",
    title: "Possession",
    description: "Four ways to say 'my'",
    icon: "🔑",
    xp: 140,
    prerequisites: ["unit15"],
    unlocked: false
  },
  {
    id: "unit17",
    title: "Time & Tense",
    description: "Past, future and ongoing actions",
    icon: "⏳",
    xp: 140,
    prerequisites: ["unit16"],
    unlocked: false
  },
  {
    id: "unit18",
    title: "Verb Endings",
    description: "Transitive, passive and vaka-",
    icon: "🔧",
    xp: 150,
    prerequisites: ["unit17"],
    unlocked: false
  },
  {
    id: "unit19",
    title: "Joining Ideas",
    description: "if, that, when, so that, or",
    icon: "🔗",
    xp: 150,
    prerequisites: ["unit18"],
    unlocked: false
  },
  {
    id: "unit20",
    title: "Directions",
    description: "to, from, here, there, up, down",
    icon: "🧭",
    xp: 140,
    prerequisites: ["unit19"],
    unlocked: false
  },
  {
    id: "unit21",
    title: "Comparing",
    description: "bigger, biggest, very, just",
    icon: "⚖️",
    xp: 150,
    prerequisites: ["unit20"],
    unlocked: false
  },
  {
    id: "unit22",
    title: "Grammar Basics",
    description: "Tense markers, prepositions, conjunctions and demonstratives",
    icon: "📘",
    xp: 150,
    prerequisites: ["unit21"],
    unlocked: false
  },
  {
    id: "unit23",
    title: "Pronouns & Possession",
    description: "Short and long pronouns, and the types of possession",
    icon: "👥",
    xp: 150,
    prerequisites: ["unit22"],
    unlocked: false
  },
  {
    id: "unit24",
    title: "Greetings",
    description: "Formal and informal hello, how are you, goodbye",
    icon: "👋",
    xp: 150,
    prerequisites: ["unit23"],
    unlocked: false
  },
  {
    id: "unit25",
    title: "Morning & Names",
    description: "Good morning, returning, asking someone's name",
    icon: "🌅",
    xp: 150,
    prerequisites: ["unit24"],
    unlocked: false
  },
  {
    id: "unit26",
    title: "What is this?",
    description: "Naming objects with qo, qori and ya",
    icon: "📖",
    xp: 150,
    prerequisites: ["unit25"],
    unlocked: false
  },
  {
    id: "unit27",
    title: "Likes & Dislikes",
    description: "Food, drink, wanting and being full",
    icon: "🍽️",
    xp: 150,
    prerequisites: ["unit26"],
    unlocked: false
  },
  {
    id: "unit28",
    title: "Where are you going?",
    description: "Places, directions and the question word vei",
    icon: "🧭",
    xp: 150,
    prerequisites: ["unit27"],
    unlocked: false
  },
  {
    id: "unit29",
    title: "My Family",
    description: "Family members and possessive suffixes",
    icon: "👨‍👩‍👧",
    xp: 150,
    prerequisites: ["unit28"],
    unlocked: false
  },
  {
    id: "unit30",
    title: "Catching a bus",
    description: "Ask where a bus goes and how far it is",
    icon: "🚌",
    xp: 150,
    prerequisites: ["unit29"],
    unlocked: false
  },
  {
    id: "unit31",
    title: "The weather",
    description: "Talk about today's, past and future weather",
    icon: "🌦️",
    xp: 150,
    prerequisites: ["unit30"],
    unlocked: false
  },
  {
    id: "unit32",
    title: "Numbers 1-100",
    description: "Count, possession and 'how many'",
    icon: "🔢",
    xp: 150,
    prerequisites: ["unit31"],
    unlocked: false
  },
  {
    id: "unit33",
    title: "Time, days, months",
    description: "Tell the time, days, months and birthdays",
    icon: "🕒",
    xp: 150,
    prerequisites: ["unit32"],
    unlocked: false
  },
  {
    id: "unit34",
    title: "Recreation & phrases",
    description: "Hobbies, common phrases and gestures",
    icon: "🎸",
    xp: 150,
    prerequisites: ["unit33"],
    unlocked: false
  },
  {
    id: "unit35",
    title: "Borrowing & lending",
    description: "Kerekere: ask to borrow household items",
    icon: "🪣",
    xp: 150,
    prerequisites: ["unit34"],
    unlocked: false
  },
  {
    id: "unit36",
    title: "Body Parts",
    description: "Name body parts and add possessive suffixes",
    icon: "🧍",
    xp: 150,
    prerequisites: ["unit35"],
    unlocked: false
  },
  {
    id: "unit37",
    title: "Sickness",
    description: "Describe symptoms and ask what is wrong",
    icon: "🤒",
    xp: 150,
    prerequisites: ["unit36"],
    unlocked: false
  },
  {
    id: "unit38",
    title: "Survey & Emotions",
    description: "Health questionnaire, a story and emotion words",
    icon: "📋",
    xp: 150,
    prerequisites: ["unit37"],
    unlocked: false
  },
  {
    id: "unit39",
    title: "Shopping",
    description: "Prices, clothes, colours and bargaining",
    icon: "🛍️",
    xp: 150,
    prerequisites: ["unit38"],
    unlocked: false
  },
  {
    id: "unit40",
    title: "Handy Verbs",
    description: "Common verbs and their transitive forms",
    icon: "📝",
    xp: 150,
    prerequisites: ["unit39"],
    unlocked: false
  }

];

// Sources reference object for in-app display
const SOURCES = {
  "[1]": "Schütz & Komaitai, Lessons in Fijian (Peace Corps, 1968; ERIC ED131693) — source of all grammar rules",
  "[2]": "Fijian Reference Grammar, Albert J. Schütz (2015, 2nd ed.)",
  "[3]": "Vosavakaviti.com online dictionary",
  "[4]": "PolyglotClub Wiki - Fijian vocabulary",
  "[5]": "Wikibooks Fijian",
  "[6]": "Pacific Learners (pacificlearners.co.nz)",
  "[7]": "101 Languages - Fijian word list",
  "[8]": "TranslateWatu.com - Fijian phrases",
  "[9]": "Fiji Guide (fijiguide.com)",
  "[10]": "Glosbe - Fijian-English dictionary",
  "[11]": "Wiktionary",
  "[12]": "Twinkl Fijian Colour Display Posters",
  "[13]": "Gatty, Ronald. Fijian-English Dictionary: with notes on Fijian culture and natural history. Suva, Fiji: R. Gatty, 2009.",
  "[14]": "U.S. Peace Corps / Fiji, iTaukei Language Training Manual, Group 101 (revised March 2026) — primary source; wins over every other source where they differ"
};

// Pronunciation Guide — from Lessons in Fijian [1], "Spelling and Pronunciation"
const PRONUNCIATION = {
  vowels: [
    { char: "a", sound: "ah", example: "as in 'father' — no glide" },
    { char: "e", sound: "eh", example: "the start of 'make', without the glide into 'ee'" },
    { char: "i", sound: "ee", example: "the start of 'eat', without a glide" },
    { char: "o", sound: "oh", example: "the start of 'boat', without the glide into 'oo'" },
    { char: "u", sound: "oo", example: "as in 'move', without a glide" }
  ],
  consonants: [
    { char: "c", sound: "th", example: "as in 'THEN' (voiced) — moce, cava" },
    { char: "g", sound: "ng", example: "as in 'siNG', even at the start of a word — gone, gunu" },
    { char: "q", sound: "ngg", example: "as in 'fiNGer' — qase, qalo" },
    { char: "b", sound: "mb", example: "as in 'meMBer' — bula, bogi" },
    { char: "d", sound: "nd", example: "as in 'caNDy' — dua, dalo" },
    { char: "dr", sound: "ndr", example: "one sound, n followed by a trilled r — drau, vadra" },
    { char: "r", sound: "r", example: "trilled or tapped with the tongue tip, as in Spanish — rua, koro" },
    { char: "v", sound: "v", example: "made with both lips, lips spread, not lip and teeth — vale" },
    { char: "t", sound: "t", example: "tongue tip on the back of the teeth, little breath, like 'sTone' — tolu" },
    { char: "k", sound: "k", example: "like 'sKi'; may soften in fast speech — kana" },
    { char: "l", sound: "l", example: "tongue tip touching the back of the teeth — lako" },
    { char: "y", sound: "y", example: "softer than English y; only comes before a — yalo, yaca" },
    { char: "p", sound: "p", example: "only in borrowed words; like 'sPin' (no puff of air)" }
  ],
  tips: [
    "Long vowels last longer and are marked with a line (macron): ā ē ī ō ū. Length changes meaning: kila 'wild' / kilā 'know', tara 'built' / tarā 'touch'.",
    "Stress falls on a long vowel; otherwise on the second-to-last vowel. Four-syllable words are also stressed on the first syllable.",
    "Every syllable is a vowel alone or a consonant + vowel. Words never end in a consonant and have no consonant clusters — dr is a single sound.",
    "Vowels side by side keep two peaks: tau 'fall (rain)' is not quite English 'town'.",
    "Keep final -e and -i apart: qase 'old person' / qasi 'crawl', yate 'liver' / yati 'move slowly'.",
    "English loanwords are reshaped to fit: lēsoni 'lesson', mākete 'market', motokā 'car', sitoa 'store'.",
    "The English examples are only approximations: model your pronunciation on a Fijian speaker.",
    "Source for every rule on this page: Schütz & Komaitai, Lessons in Fijian (Peace Corps, 1968), Spelling and Pronunciation."
  ]
};

// Export for browser
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { LESSONS, SKILL_TREE, SOURCES, PRONUNCIATION };
}