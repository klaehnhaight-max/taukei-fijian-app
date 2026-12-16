// Loaded after App.init(). Upgrade the existing first-run card in place and
// use the same renderer on later home renders. No modal or forced navigation.
(() => {
  'use strict';
  const app = window.App;
  if (!app || window.Onboarding) return;

  const steps = [
    ['Welcome to iTaukei!', 'Bula means hello. Start with Greetings to learn how to greet someone and say goodbye.'],
    ['Follow the learning path', 'Scroll down on Learn to see upcoming lessons. Each round takes about five minutes. Pass one to unlock the next.'],
    ['Remember what you learn', 'Visit Review when words are due. Your progress saves on this device. Sign in only if you want to sync.']
  ];
  const key = 'taukei_intro_dismissed';
  function tour(replayRow) {
    const card = document.createElement('section');
    card.className = 'sources-note intro-card';
    card.setAttribute('aria-label', '30-second tour');
    card.innerHTML = `
      <div aria-live="polite" aria-atomic="true">
        <small></small><br><strong></strong>
        <p></p>
      </div>
      <div class="deck-top">
        <button type="button" class="btn btn-plain" data-tour-skip>Skip</button>
        <button type="button" class="btn btn-secondary" data-tour-next>Next</button>
      </div>`;
    let index = 0;
    const next = card.querySelector('[data-tour-next]');
    function show() {
      card.dataset.tourStep = String(index + 1);
      card.querySelector('small').textContent = '30-second tour · ' + (index + 1) + ' of ' + steps.length;
      card.querySelector('strong').textContent = steps[index][0];
      card.querySelector('p').textContent = steps[index][1];
      next.textContent = index === steps.length - 1 ? 'Done' : 'Next';
    }
    function close() {
      if (replayRow) {
        card.replaceWith(replayRow);
        replayRow.focus({ preventScroll: true });
        return;
      }
      try { localStorage.setItem(key, 'true'); } catch { /* Still dismiss this card. */ }
      const hero = card.closest('.home-hero');
      card.remove();
      if (hero && !hero.querySelector('.comeback-card')) hero.classList.remove('has-intro');
      hero?.querySelector('.today-card .btn-primary')?.focus({ preventScroll: true });
    }
    card.querySelector('[data-tour-skip]').onclick = close;
    next.onclick = () => { if (index + 1 === steps.length) close(); else { index++; show(); } };
    show();
    return card;
  }

  app.renderIntroCard = () => tour();
  window.Onboarding = {
    settingsRow() {
      const row = app.makeRow({
        title: 'Replay the 30-second tour',
        tint: true,
        onClick: () => {
          const card = tour(row);
          row.replaceWith(card);
          card.tabIndex = -1;
          card.focus({ preventScroll: true });
          card.scrollIntoView({ block: 'nearest' });
        }
      });
      row.dataset.tourReplay = '';
      return row;
    }
  };
  // The original renderHome gate already excluded returning learners and
  // anyone who dismissed the old banner. Never replace a welcome-back card.
  const first = document.querySelector('#app-container .home-hero > .intro-card');
  if (first) first.replaceWith(app.renderIntroCard());
})();
