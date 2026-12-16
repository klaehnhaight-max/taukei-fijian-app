// Optional practice in Review. Use the course's own dialogue turns and glosses.
// Only the routes, goals and coaching are new. No scores or saved state.
(() => {
  'use strict';

  function scenes(lessons) {
    const turns = n => lessons['unit' + n].exercises.find(e => e.id === 'unit' + n + '-dialogue').turns;
    const greet = turns(24), morning = turns(25), book = turns(26), bus = turns(30), shop = turns(39);
    // Use the polite form in the book question. Leave currency annotations out of speech.
    const whichBook = {...book[6], fijian:book[6].fijian.replace('(beka)', 'beka')};
    const price = {...shop[3], fijian:shop[3].fijian.replace(' ($2)', ''), english:'It’s two dollars.'};
    const say = (line, next, ...response) => ({line, next, response});
    const retry = (line, hint) => ({line, hint});
    const turn = (goal, ...choices) => ({goal, choices});

    return [
      {
        id:'hello', title:'On the way to town', partner:'Neighbour', pages:'12, 15',
        intro:'Greet a neighbour and choose where you’re going.',
        opening:[greet[0]],
        steps:{
          start:turn('Return the greeting politely.',
            say(greet[1], 'how', greet[2]),
            retry(greet[9], 'You’ve just met. Save your goodbye for the end.'),
            retry(greet[7], 'That tells them where you’re going. Say hello first.')),
          how:turn('Say you’re well and ask how they are.',
            say(greet[3], 'where', greet[4], greet[5]),
            retry(greet[6], 'That’s a destination. Look for the phrase about feeling well.'),
            retry(greet[9], 'This ends the conversation before you’ve answered.')),
          where:turn('Choose a destination. You can also ask about theirs.',
            say(greet[6], 'bye', greet[7], greet[8]),
            say(morning[6], 'bye', greet[8]),
            retry(morning[8], 'That says where you came from. They asked where you’re going.')),
          bye:turn('Return the farewell.',
            say(greet[9], null),
            retry(greet[1], 'That’s how you open the conversation. Look for “moce” to close it.'),
            retry(greet[7], 'They’ve already said goodbye. Wish them well as they leave.'))
        }
      },
      {
        id:'book', title:'A word you missed', partner:'Classmate', pages:'20',
        intro:'Ask about a book and get help with a new word.',
        opening:[],
        steps:{
          start:turn('You’re holding a book. Ask what kind of book it is.',
            say(whichBook, 'clarify', book[7]),
            retry(book[4], '“Ya” points to something over there. You’re holding the book.'),
            retry(book[12], 'Save your thanks until your classmate has helped you.')),
          clarify:turn('Ask to hear the word again or more slowly.',
            say(book[8], 'thanks', book[9]),
            say(book[10], 'thanks', book[11]),
            retry(book[4], 'That points to something else. Ask your classmate to repeat the word.')),
          thanks:turn('Thank your classmate for helping.',
            say(book[12], null),
            retry(book[8], 'That asks for another repetition. Use “vinaka” to thank them.'),
            retry(book[10], 'That asks them to slow down. Now let them know they’ve helped.'))
        }
      },
      {
        id:'bus', title:'On the bus', partner:'Passenger', pages:'39–40',
        intro:'Find your bearings on a bus ride to Vunidawa.',
        opening:[bus[0]],
        steps:{
          start:turn('Say you’re going to Vunidawa and ask about their stop.',
            say(bus[1], 'route', bus[2]),
            retry(bus[8], 'They asked if you’re going to Nausori. You’re going somewhere else.'),
            retry(bus[9], 'That says you’re getting off. You’ve just boarded.')),
          route:turn('Ask about the distance, the current stop or the route.',
            say(bus[3], 'stop', bus[4]),
            say(bus[5], 'stop', bus[6]),
            say(bus[7], 'stop', bus[8])),
          stop:turn('Later, it’s your stop. Thank the passenger and get off.',
            say(bus[9], 'bye', bus[10]),
            retry(bus[3], 'That asks whether you’re close. You’ve arrived.'),
            retry(bus[7], 'That checks the route. Tell them you’re getting off here.')),
          bye:turn('Say goodbye as you leave.',
            say(bus[11], null),
            retry(bus[8], 'A plain “yes” leaves out the farewell.'),
            retry(bus[5], 'That asks for the name of the stop. It’s time to say goodbye.'))
        }
      },
      {
        id:'market', title:'At the market', partner:'Vendor', pages:'15, 39–40, 108',
        intro:'Check the price of mangoes and decide whether to buy.',
        opening:[],
        steps:{
          start:turn('It’s early at the market. Greet the vendor.',
            say(shop[0], 'price', shop[1]),
            retry(shop[4], 'That places an order. Start with a morning greeting.'),
            retry(shop[6], 'This is a thank you. Greet the vendor first.')),
          price:turn('Find out how much one heap of mangoes costs.',
            say(shop[2], 'decide', price),
            retry(shop[4], 'That orders a heap. Ask how much it costs first.'),
            retry(bus[3], 'That asks about distance. “E vica” asks how much.')),
          decide:turn('Order one heap or thank the vendor and move on.',
            say(shop[4], 'thanks', shop[5]),
            say(shop[6], null, morning[11]),
            retry(shop[2], 'You’ve just asked the price. Now you can order or leave.')),
          thanks:turn('Thank the vendor for the mangoes.',
            say(shop[6], null),
            retry(shop[4], 'You’d be asking for another heap. You only need one.'),
            retry(shop[0], 'That’s a greeting. Finish the purchase with thanks.'))
        }
      }
    ];
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = scenes;
    return;
  }

  const activities = scenes(window.LESSONS);
  const icons = {
    chat:'M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-6 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z M8 9h8 M8 12h5',
    hello:'M2 17h20 M5 21h14 M6 14a6 6 0 0 1 12 0 M12 2v2 M3 6l2 2 M21 6l-2 2 M1 12h2 M21 12h2',
    book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14 M6 9h2 M6 13h2',
    bus:'M5 17V6q0-3 3-3h8q3 0 3 3v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z M5 7h14 M5 13h14 M8 16h1 M15 16h1 M7 19v2 M17 19v2',
    market:'M5 8h14l2 13H3L5 8Z M8 10V7a4 4 0 0 1 8 0v3'
  };
  function row(id, title, sub, onClick) {
    const el = App.makeRow({title, sub, onClick, chevron:true});
    el.classList.add('conversation-row', 'scene-' + id);
    const icon = document.createElement('span');
    icon.className = 'row-icon';
    icon.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="' + icons[id] + '"/></svg>';
    el.prepend(icon);
    return el;
  }
  function node(tag, cls, text) {
    const el = document.createElement(tag);
    el.className = cls;
    if (text) el.textContent = text;
    return el;
  }
  function button(title, cls, action) {
    const b = node('button', cls, title);
    b.type = 'button';
    b.onclick = action;
    return b;
  }

  function open() {
    const body = node('div', 'conversation');
    const title = 'Conversation practice';
    let layer, english = true;

    function menu(previous) {
      body.replaceChildren(node('p', 'conversation-intro', 'Choose a scene. Your replies shape the conversation.'));
      const rows = activities.map(scene => row(scene.id, scene.title, scene.intro, () => play(scene)));
      body.append(...rows, node('p', 'conversation-credit', 'Practice freely. This won’t change your XP or review schedule.'));
      if (!layer) return;
      layer.panel.querySelector('h2').textContent = title;
      layer.height = layer.panel.offsetHeight;
      body.parentElement.scrollTop = 0;
      rows[activities.indexOf(previous)].focus();
    }

    function play(scene) {
      const panel = layer.panel, pane = body.parentElement;
      panel.querySelector('h2').textContent = scene.title;
      const tools = node('div', 'conversation-tools');
      const toggle = button('English', 'conversation-toggle', () => {
        const atEnd = pane.scrollHeight - pane.scrollTop <= pane.clientHeight + 2;
        english = !english;
        showEnglish();
        if (atEnd) reveal();
      });
      toggle.setAttribute('aria-label', 'English translations');
      tools.append(button('‹ All scenes', 'conversation-back', () => menu(scene)), toggle);
      const log = node('div', 'dialogue-log');
      log.setAttribute('role', 'log');
      log.setAttribute('aria-label', 'Conversation with ' + scene.partner.toLowerCase());
      const controls = node('div', 'conversation-controls');
      body.replaceChildren(tools, log, controls);
      let replies = 0, retries = 0;

      function showEnglish() {
        toggle.setAttribute('aria-pressed', String(english));
        log.classList.toggle('fj-only', !english);
      }
      function speak(line, mine = false) {
        const bubble = node('div', 'dialogue-line' + (mine ? ' mine' : ''));
        const phrase = node('span', 'dialogue-fijian', line.fijian);
        phrase.lang = 'fj';
        bubble.append(node('span', 'dialogue-speaker', mine ? 'You' : scene.partner), phrase,
          node('span', 'dialogue-english', line.english));
        log.append(bubble);
      }

      function prompt(key) {
        const step = scene.steps[key];
        const heading = node('h3', 'conversation-goal', step ? step.goal : 'Conversation complete');
        heading.tabIndex = -1;
        controls.replaceChildren(heading);
        if (step) {
          const hint = node('p', 'conversation-hint');
          hint.setAttribute('role', 'status');
          controls.append(hint);
          let missed = false;
          for (const choice of App.shuffleArray([...step.choices])) {
            const option = button(choice.line.fijian, 'conversation-choice', () => {
              if (!option.isConnected || option.hasAttribute('aria-disabled')) return;
              if (choice.hint) {
                if (!missed) retries++;
                missed = true;
                option.setAttribute('aria-disabled', 'true');
                hint.textContent = '“' + choice.line.english + '” ' + choice.hint + ' Try again.';
                reveal();
                return;
              }
              replies++;
              speak(choice.line, true);
              choice.response.forEach(line => speak(line));
              prompt(choice.next);
            });
            option.lang = 'fj';
            controls.append(option);
          }
        } else {
          controls.append(node('p', 'conversation-score', (replies - retries) + ' of ' + replies + ' replies on the first try'),
            button('Play again', 'btn btn-primary btn-block', () => play(scene)),
            button('Done', 'btn btn-secondary btn-block', () => layer.close()),
            node('p', 'conversation-credit', 'Adapted from the iTaukei Language Training Manual, ' +
              (scene.pages.includes(',') || scene.pages.includes('–') ? 'pp. ' : 'p. ') + scene.pages + '.'));
        }
        heading.focus({preventScroll:true});
        reveal();
      }

      // Keep recent lines and controls together in a single native scroll area.
      function reveal() {
        layer.height = panel.offsetHeight;
        pane.scrollTop = pane.scrollHeight;
        const top = tools.getBoundingClientRect().bottom;
        const gap = controls.getBoundingClientRect().top - top;
        if (gap < 0) pane.scrollTop += gap - 8;
      }
      showEnglish();
      scene.opening.forEach(line => speak(line));
      prompt('start');
    }
    menu();
    layer = Sheet.open({title, body});
  }

  window.Conversations = {
    addCard(review) {
      const launch = row('chat', 'Conversation practice', 'Try four everyday situations in Fijian.', open);
      launch.setAttribute('aria-haspopup', 'dialog');
      review.insertBefore(launch, review.querySelector('.empty-state'));
    }
  };
})();
