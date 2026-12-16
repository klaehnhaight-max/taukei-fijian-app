// A read-only view of the existing schedules. Never store a learner's answers.
(() => {
  'use strict';
  const title = 'Mistake notebook';
  const kinds = { multiple_choice:'Multiple choice', typing:'Typing', cloze:'Fill in the blank',
    sentence_builder:'Sentence building', dialogue:'Conversation' };
  const date = new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short'});
  const pageSize = 16;
  const count = n => n + (n === 1 ? ' item' : ' items');

  function entries(now = Date.now()) {
    const p = DataManager.progress;
    const items = new Map();
    for (const [id, card] of Object.entries(p.words || {})) {
      if (!card || card.mastered || !(card.lapses > 0) || !App.lexEntry(id)) continue;
      const w = App.wordEntry(id);
      if (!w) continue;
      items.set(id, {id, kind:'Words', unit:App.wordUnitOf(id), prompt:w.fijian,
        answer:w.english, note:w.explanation, updated:card.updatedAt, next:card.due,
        review:{wordId:id,exerciseId:id,nextReviewAt:card.due}});
    }
    // Despite its name, wrongAnswers also holds perfectly correct attempts.
    // Only take open questions with no clean repetition since their last slip.
    for (const q of p.wrongAnswers || []) {
      const id = q.exerciseId;
      if (q.mastered || q.correctReps !== 0 || !q.timestamp || !q.nextReviewAt ||
          q.lastCorrect > q.timestamp || items.has(id)) continue;
      const ex = ExerciseIndex.resolve(id);
      if (!ex || !kinds[ex.type] || App.wordIdOf(ex) || !ex.prompt) continue;
      const lines = ex.turns?.filter(t => t.choices).map(t => [t.fijian,t.english]);
      const answer = ex.type === 'multiple_choice' ? ex.choices[ex.answer] : ex.answer;
      if (!answer && !lines?.length) continue;
      items.set(id,{id,kind:'Questions',unit:App.lessonIdOf(id),prompt:ex.prompt,
        type:kinds[ex.type], answer, lines, translation:ex.translation, note:ex.explanation || ex.note,
        updated:q.updatedAt || q.timestamp,next:q.nextReviewAt,review:{exerciseId:id,nextReviewAt:q.nextReviewAt}});
    }
    return [...items.values()].map(item => ({...item,due:item.next <= now}))
      .sort((a,b) => Number(b.due)-Number(a.due) || b.updated-a.updated || a.id.localeCompare(b.id));
  }

  function element(tag, css, text) {
    const el = document.createElement(tag);
    if (css) el.className = css;
    if (text) el.textContent = text;
    return el;
  }
  function button(text, css, press) {
    const el = element('button',css,text);
    el.type = 'button';
    el.onclick = press;
    return el;
  }

  function open() {
    const body = element('div','notebook');
    const items = entries();
    let layer;
    if (!items.length) {
      body.append(element('h3','','A fresh page'),
        element('p','notebook-note','When you miss a word or need another try at a question, come back here to see the answer and practise it.'),
        button('Go to lessons','btn btn-secondary btn-block', () => {
          layer.close();
          App.switchTab('home');
        }));
      layer = Sheet.open({title,body});
      return;
    }

    const filters = element('div','notebook-filters');
    filters.setAttribute('role','group');
    filters.setAttribute('aria-label','Filter notebook');
    const status = element('p','notebook-count');
    status.setAttribute('role','status');
    const list = element('div','notebook-list');
    const batch = button('','btn btn-secondary btn-block',() => practise(filtered.slice(0,5)));
    const more = button('Show more','link-btn notebook-more',() => {
      const first = shown;
      nextPage();
      list.children[first]?.querySelector('button')?.focus();
    });
    body.append(element('p','notebook-note','Revisit missed or skipped words and questions, including spelling slips. Tap an entry to reveal its answer.'),
      filters, status, batch, element('p','notebook-note notebook-policy','Only due items change your schedule. Retries earn no XP.'), list, more);
    let filtered, shown;

    function practise(selected) {
      // Re-check the active schedule in case it changed while the sheet was open.
      const current = new Map(entries().map(item => [item.id,item]));
      const ready = selected.map(item => current.get(item.id)).filter(item => {
        if (!item) return false;
        if (!item.review.wordId) return true;
        const ex = App.wordReviewExercise(item.id);
        return ex && App.wordIdOf(ex) === item.id;
      });
      if (!ready.length) {
        status.textContent = 'These items are no longer available for practice. Reopen the notebook to refresh.';
        return;
      }
      layer.close();
      App._transition = 'cover';
      App.startReviewWith(ready.map(item => item.review));
      Object.assign(App.currentLesson,{title, isNotebook:true, xp:0});
      App.render();
    }

    function card(item) {
      const article = element('article','notebook-item');
      const answer = element('div','notebook-answer');
      answer.hidden = true;
      const toggle = button('','notebook-toggle',() => {
        answer.hidden = !answer.hidden;
        toggle.setAttribute('aria-expanded',String(!answer.hidden));
        layer.height = layer.panel.offsetHeight;
        if (!answer.hidden && article.offsetHeight <= body.parentElement.clientHeight) {
          article.scrollIntoView({block:'nearest'});
        }
      });
      toggle.setAttribute('aria-expanded','false');
      const when = item.due ? 'Due now' : Number.isFinite(new Date(item.next).getTime()) ? 'Due ' + date.format(item.next) : 'Scheduled';
      const meta = element('span','notebook-meta');
      meta.append(element('span','',item.type || 'Word'),element('span',item.due ? 'notebook-due' : '',when));
      const prompt = element('span','notebook-prompt',item.prompt);
      if (item.kind === 'Words') prompt.lang = 'fj';
      toggle.append(meta,prompt);
      if (item.translation) toggle.append(element('span','notebook-note',item.translation));
      if (item.lines) {
        answer.append(element('strong','','Your practice lines'));
        for (const [fj,en] of item.lines) {
          const line = element('p','notebook-key',fj);
          line.lang = 'fj';
          answer.append(line,element('p','notebook-note',en));
        }
      } else {
        answer.append(element('p','notebook-key',item.answer));
      }
      if (item.note) answer.append(element('p','notebook-explanation',item.note));
      const unit = LESSONS[item.unit];
      if (unit) answer.append(element('p','notebook-note','From ' + unit.title));
      answer.append(button('Practise this','btn btn-secondary btn-block',() => practise([item])));
      article.append(toggle,answer);
      return article;
    }

    function nextPage() {
      filtered.slice(shown,shown + pageSize).forEach(item => list.append(card(item)));
      shown = list.childElementCount;
      more.hidden = shown === filtered.length;
      if (layer) layer.height = layer.panel.offsetHeight;
    }
    function select(filter) {
      for (const b of filters.children) b.setAttribute('aria-pressed',String(b.textContent === filter));
      filtered = items.filter(item => filter === 'All' || item.kind === filter);
      shown = 0;
      list.replaceChildren();
      status.textContent = filtered.length ? count(filtered.length) + ' · ' + filtered.filter(i => i.due).length + ' due now'
        : 'No ' + filter.toLowerCase() + ' to revisit.';
      batch.hidden = !filtered.length;
      batch.textContent = 'Practise ' + count(Math.min(5,filtered.length));
      nextPage();
    }
    for (const filter of ['All','Words','Questions']) filters.append(button(filter,'',() => select(filter)));
    select('All');
    layer = Sheet.open({title, body});
  }

  window.MistakeNotebook = {
    entries,
    addCard(div) {
      const n = entries().length;
      const row = App.makeRow({title, icon:'📝', chevron:true, onClick:open,
        sub:n ? count(n) + ' to revisit' : 'See corrections and try again.'});
      row.classList.add('notebook-row');
      row.setAttribute('aria-haspopup','dialog');
      div.append(row);
    }
  };
})();
