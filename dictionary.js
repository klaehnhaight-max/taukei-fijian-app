// The Words tab is a read-only view. Build its index once, on first use,
// without changing the lexicon IDs used by the learner's review schedule.
const Dictionary = (() => {
  'use strict';
  const key = value => String(value || '').toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/(\d),(?=\d)/g, '$1')
    .replace(/['’‘()-]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  // Older course snapshots include a quoted fill-in prompt after two glosses.
  const gloss = text => text.replace(/' in '.*_{2,}.*$/, '').replace('I beg you pardon', 'I beg your pardon');
  const contains = (text, word) => (' ' + text + ' ').includes(' ' + word + ' ');
  const unique = items => [...new Set(items)];

  function terms(text) {
    // A comma inside a usage note or a number is not a new meaning.
    const base = text.replace(/\([^)]*\)/g, ' ').replace(/(\d),(?=\d)/g, '$1');
    return unique([key(text), ...base.split(/[/,;]/).map(key)].filter(Boolean));
  }

  function build(lexicon, lessons, tree, vocabSlotOf) {
    const byPair = new Map(), sentences = new Map();
    const pairKey = (fj, en) => key(fj) + '|' + key(gloss(en));
    const unitLabels = new Map(tree.map(({id}, i) => [id, 'Unit ' + (i+1) + ' · ' + lessons[id].title]));

    function example(fijian, english, ex, unit, phrase = false) {
      if (!fijian || !english || !ex.sources?.length || /__|\.\.\.|…|\//.test(fijian + english)) return;
      const f = key(fijian), en = key(english.replace(/\([^)]*\)/g,''));
      if (!f.includes(' ') || !en.includes(' ') || f === en || /,/.test(fijian) && !/[.?!]/.test(fijian)) return;
      const id = pairKey(fijian,english);
      if (!sentences.has(id) || !phrase) sentences.set(id, {fijian,english,unit,sources:ex.sources,f,en,phrase});
    }
    for (const {id:unit} of tree) {
      for (const ex of lessons[unit].exercises) {
        // Some matching tasks store a Fijian reply or a verb form in the
        // "english" field. Only bilingual pairs can support a definition.
        if (ex.type === 'matching' && /with (?:its|the) answers?\b|with its (?:in)?transitive form\b/i.test(ex.prompt)) continue;
        if (ex.type === 'dialogue') {
          for (const turn of ex.turns) example(turn.fijian,turn.english,ex,unit);
        } else if (ex.type === 'sentence_builder') {
          const match = ex.prompt.match(/^Build: '(.+)'$/);
          if (match) example(ex.answer,match[1],ex,unit);
        } else if (ex.type === 'cloze' && ex.prompt.split('___').length === 2) {
          example(ex.prompt.replace('___', ex.answer),ex.translation,ex,unit);
        }
        const pairs = ex.type === 'matching' ? ex.pairs : [vocabSlotOf(ex)];
        for (const pair of pairs) {
          if (!pair?.fijian || !pair.english || !ex.sources?.length) continue;
          const id = pairKey(pair.fijian,pair.english);
          if (!byPair.has(id)) byPair.set(id, {units:new Set(), sources:new Set()});
          const ref = byPair.get(id);
          ref.units.add(unit);
          ex.sources.forEach(s => ref.sources.add(s));
          example(pair.fijian, gloss(pair.english), ex, unit, true);
        }
      }
    }

    const words = [];
    for (const raw of lexicon) {
      if (raw.retired) continue;
      const meanings = [];
      for (const english of raw.english) {
        const ref = byPair.get(pairKey(raw.fijian,english));
        if (!ref) continue;
        const text = gloss(english);
        meanings.push({text, terms:terms(text), sources:[...ref.sources], units:[...ref.units]});
      }
      if (!meanings.length) continue;
      const e = {...raw, english:meanings.map(m => m.text), units:unique(meanings.flatMap(m => m.units)),
        sources:unique(meanings.flatMap(m => m.sources))};
      words.push({e, meanings, f:key(e.fijian), alias:e.aliases.map(key)});
    }
    words.sort((a,b) => a.f.localeCompare(b.f));

    const lines = [...sentences.values()].sort((a,b) => a.phrase - b.phrase);
    function examples(word) {
      if (word.f.length < 2 || /__|\.\.\.|…/.test(word.e.fijian)) return [];
      // Require the whole Fijian term AND a corresponding English meaning.
      // Never manufacture a translation by joining unrelated exercises.
      const matches = [];
      const used = new Set();
      for (const meaning of word.meanings) {
        const glosses = meaning.terms.map(t => t.replace(/^to /,'')).filter(g => g && !/^\d+$/.test(g));
        let best;
        for (const line of lines) {
          if (line.f === word.f || used.has(line.f) || !contains(line.f,word.f)) continue;
          if (!glosses.some(g => contains(line.en,g))) continue;
          // Prefer an example from the lesson teaching this particular sense.
          if (!best) best = line;
          if (meaning.units.includes(line.unit)) { best = line; break; }
        }
        if (best) {
          matches.push(best);
          used.add(best.f);
        }
        if (matches.length === 3) break;
      }
      return matches;
    }
    return {words, unitLabels, examples};
  }

  function score(text, query) {
    if (text === query) return 0;
    if (text.startsWith(query)) return 1;
    if (contains(text,query)) return 2;
    if (text.includes(' ' + query)) return 3;
    return text.includes(query) ? 4 : Infinity;
  }

  function search(words, query, topic, language = 'both') {
    const q = key(query);
    if (!q && String(query || '').trim()) return [];
    const results = [];
    for (const word of words) {
      if (topic && (!word.e.units.some(u => topic.units.includes(u)) ||
          (topic.phrasesOnly && !word.f.includes(' ')))) continue;
      if (!q) { results.push(word); continue; }
      let rank = Infinity;
      let matched = null;
      if (language !== 'en') {
        rank = score(word.f,q);
        for (const alias of word.alias) rank = Math.min(rank,score(alias,q) + 0.5);
      }
      if (language !== 'fj') {
        for (const meaning of word.meanings) {
          for (const t of meaning.terms) {
            // Prefer direct translations over a qualified sense, e.g. "yes"
            // before "yes (when your name is called)".
            const n = score(t,q) + (t === meaning.terms[0] ? 0 : 0.25);
            if (n < rank) { rank = n; matched = meaning; }
          }
        }
      }
      if (Number.isFinite(rank)) results.push({...word,rank,matched});
    }
    if (q) results.sort((a,b) => a.rank - b.rank || a.f.length - b.f.length || a.f.localeCompare(b.f));
    else if (language === 'en') results.sort((a,b) => a.meanings[0].terms[0].localeCompare(b.meanings[0].terms[0]));
    return results;
  }

  // Dynamic strings, including learner queries, are only written as text.
  function node(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text != null) el.textContent = text;
    return el;
  }
  function button(className, title, action) {
    const b = node('button',className,title);
    b.type = 'button';
    b.addEventListener('click',action);
    return b;
  }

  function details(word, index, sources, schedule) {
    const body = node('div','dictionary-detail');
    const term = node('h3','dictionary-term',word.e.fijian);
    term.lang = 'fj';
    body.append(term);
    if (schedule) body.append(node('p','dictionary-progress',schedule.mastered ? 'Mastered' : 'On your review schedule'));
    const refs = new Set(word.e.sources);
    const cite = (units,ids) => node('p','dictionary-cite',
      units.map(u => index.unitLabels.get(u)).join('  ·  ') + '  ' + ids.join(' '));
    body.append(node('h4','eyebrow',word.meanings.length === 1 ? 'Meaning' : 'Meanings by lesson'));
    for (const {text,units,sources:ids} of word.meanings) {
      const line = node('div','dictionary-meaning');
      line.append(node('p','',text),cite(units,ids));
      body.append(line);
    }
    const examples = index.examples(word);
    if (examples.length) body.append(node('h4','eyebrow','In context'));
    for (const ex of examples) {
      const card = node('div','dictionary-example');
      const fj = node('strong','',ex.fijian);
      fj.lang = 'fj';
      card.append(fj,node('p','',ex.english),cite([ex.unit],ex.sources));
      ex.sources.forEach(id => refs.add(id));
      body.append(card);
    }
    const citations = node('details','dictionary-sources');
    citations.append(node('summary','','Sources (' + refs.size + ')'));
    for (const id of refs) citations.append(node('p','',id + ' ' + sources[id]));
    body.append(citations);
    return body;
  }

  function render(app, sheet, sources, progress) {
    const index = app.dictionaryIndex();
    const page = node('div','home-screen words-screen');
    page.append(app.pageHead('Words','Fijian–English dictionary · Available offline'));
    const bar = node('div','words-search');
    const input = node('input','typing-input');
    input.type = 'search';
    input.id = 'words-input';
    input.autocomplete = 'off';
    input.autocapitalize = 'off';
    input.spellcheck = false;
    input.value = app.wordsQuery;
    input.setAttribute('aria-label','Search words');
    const languages = node('div','words-languages no-swipe');
    languages.setAttribute('role','group');
    languages.setAttribute('aria-label','Search language');
    const topics = node('div','words-topics');
    topics.setAttribute('role','group');
    topics.setAttribute('aria-label','Topics');
    const status = node('p','words-count');
    status.setAttribute('role','status');
    const results = node('div','words-results');
    bar.append(input);
    page.append(bar,languages,topics,status,results);

    function row(word) {
      const {e,matched} = word;
      const sense = matched || word.meanings[0];
      const english = sense.text;
      const reverse = app.wordsLanguage === 'en';
      const el = app.makeRow({
        title:reverse ? english : e.fijian,
        sub:reverse ? e.fijian : english,
        chevron:true,
        onClick:() => sheet.open({title:'Dictionary', body:details(word,index,sources,progress.words?.[e.id])})
      });
      el.classList.add('word-row');
      el.setAttribute('aria-haspopup','dialog');
      el.querySelector(reverse ? '.row-sub' : '.row-title').lang = 'fj';
      const meta = index.unitLabels.get(sense.units[0]) + '  ' + sense.sources.join(' ');
      el.querySelector('.row-main').append(node('span','row-meta',meta));
      if (word.meanings.length > 1) {
        const count = node('span','dictionary-count','+' + (word.meanings.length-1));
        count.lang = 'en';
        count.setAttribute('aria-label',word.meanings.length + ' definitions');
        el.querySelector('.row-title').append(' ',count);
      }
      return el;
    }

    function update(changed = true) {
      if (changed) {
        app.wordsVisible = app.WORDS_LIMIT;
        // A sticky search bar can also receive input deep in the list.
        const scroller = page.closest('#scroller');
        if (scroller) scroller.scrollTop = 0;
      }
      for (const b of languages.children) b.setAttribute('aria-pressed',String(app.wordsLanguage === b.dataset.language));
      for (const b of topics.children) b.setAttribute('aria-pressed',String((app.wordsTopic || '') === b.dataset.topic));
      input.placeholder = {both:'Try vinaka or thank you', en:'Try thank you', fj:'Try vinaka'}[app.wordsLanguage];
      const found = app.searchWords(app.wordsQuery,app.wordsTopic,app.wordsLanguage);
      results.replaceChildren();
      if (!found.length) {
        const filtered = app.wordsTopic || app.wordsLanguage !== 'both';
        const broader = filtered && app.searchWords(app.wordsQuery,null,'both').length > 0;
        status.textContent = 'No matches';
        const empty = node('div','words-empty');
        empty.append(node('p','',broader ? 'This search has matches outside your filters.' :
          'Try a shorter word or another spelling. You can leave out the macrons.'));
        empty.append(button('words-reset btn btn-secondary',broader ? 'Search all entries' : 'Clear search',() => {
          app.wordsLanguage = 'both';
          app.wordsTopic = null;
          topics.scrollLeft = 0;
          if (!broader) input.value = app.wordsQuery = '';
          update();
          input.focus();
        }));
        results.append(empty);
        return;
      }
      const group = app.makeGroup(results,null,[]);
      const more = button('words-more btn btn-secondary btn-block','',() => {
        const first = group.children.length;
        app.wordsVisible += app.WORDS_LIMIT;
        appendPage();
        group.children[first]?.focus({preventScroll:true});
      });
      results.append(more);
      function appendPage() {
        const end = Math.min(found.length,app.wordsVisible);
        group.append(...found.slice(group.children.length,end).map(row));
        const total = found.length.toLocaleString('en');
        const left = found.length - end;
        status.textContent = left ? 'Showing ' + end + ' of ' + total + ' entries' :
          total + (found.length === 1 ? ' entry' : ' entries');
        more.hidden = !left;
        if (left) more.textContent = 'Show ' + Math.min(app.WORDS_LIMIT,left) + ' more';
      }
      appendPage();
    }

    for (const [id, label] of [['both','Both'],['fj','Fijian'],['en','English']]) {
      const b = button('words-language',label,() => { app.wordsLanguage = id; update(); });
      b.dataset.language = id;
      languages.append(b);
    }
    for (const topic of [{id:'',label:'All'},...app.WORD_TOPICS]) {
      const b = button('words-topic',topic.label,() => { app.wordsTopic = topic.id || null; update(); });
      b.dataset.topic = topic.id;
      topics.append(b);
    }
    input.addEventListener('input',() => { app.wordsQuery = input.value; update(); });
    input.addEventListener('keydown',e => { if (e.key === 'Enter') input.blur(); });
    update(false);
    return page;
  }

  return {build,search,render,key};
})();
if (typeof module !== 'undefined') module.exports = Dictionary;
