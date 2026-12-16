/* Load after App and BetaInbox. The inbox resolves submit({kind, message,
   rating, context}) ONLY after confirmed storage. Reject on transport errors,
   permission failures or timeout. No drafts or identifiers in storage. */
(() => {
  'use strict';
  const root = document.getElementById('app-container');
  if (!root || !window.App || window.BetaFeedback) return;
  const screens = {home:'Learn', review:'Review', completion:'Results', settings:'Settings'};
  const surveyKey = 'taukei_beta_survey_v1';
  const day = d => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
  // Only a first-use calendar number and a one-time invitation flag stay local.
  // Failure to persist should never create a recurring prompt.
  function schedule(now = new Date(), storage, consume = false) {
    try {
      storage = storage || window.localStorage;
      const today = day(now);
      const state = JSON.parse(storage.getItem(surveyKey) || 'null');
      if (state?.offered) return false;
      if (!Number.isInteger(state?.first)) {
        storage.setItem(surveyKey, JSON.stringify({first:today}));
        return false;
      }
      if (today - state.first < 7) return false;
      if (consume) storage.setItem(surveyKey, '{"offered":true}');
      return true;
    } catch { return false; }
  }

  function dismiss() {
    try { localStorage.setItem(surveyKey, '{"offered":true}'); } catch { /* unavailable */ }
    root.querySelector('.beta-invitation')?.remove();
  }

  function action(label, click) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'link-btn beta-link';
    button.textContent = label;
    button.onclick = click;
    return button;
  }

  function open(survey = false) {
    if (document.querySelector('dialog[open]')) return;
    const screen = screens[window.App.currentScreen] || '';
    const dialog = document.createElement('dialog');
    dialog.className = 'beta-dialog';
    dialog.setAttribute('aria-labelledby','beta-title');
    dialog.setAttribute('aria-describedby','beta-privacy');
    dialog.innerHTML = `
      <form novalidate>
        <h2 id="beta-title">${survey ? 'Your first week' : 'Beta feedback'}</h2>
        <p id="beta-privacy">Sent to the app team only when you choose Send. Leave out names and contact details. No screenshots or account data are attached.</p>
        ${survey ? `<label>How useful was the app this week?
          <select name="rating">
            <option value="0">Choose a rating</option>
            <option value="1">1 · Not useful</option>
            <option value="2">2 · A little useful</option>
            <option value="3">3 · Somewhat useful</option>
            <option value="4">4 · Very useful</option>
            <option value="5">5 · Extremely useful</option>
          </select></label>` : `<label>Topic
          <select name="kind">
            <option value="feedback">General comment</option>
            <option value="bug">Report a bug</option>
            <option value="idea">Suggest an improvement</option>
          </select></label>`}
        <label>${survey ? 'What helped or got in your way? (optional)' : 'What would you like us to know?'}
          <textarea name="message" rows="4" maxlength="1500" aria-describedby="beta-limit"></textarea>
        </label>
        <small id="beta-limit">Up to 1,500 characters</small>
        <label class="beta-context"><input name="context" type="checkbox">Include screen name · <span></span></label>
        <p role="status" aria-live="polite" aria-atomic="true"></p>
        <div class="beta-actions">
          <button type="button" class="link-btn beta-link">${survey ? 'Skip' : 'Cancel'}</button>
          <button type="submit" class="btn btn-primary">${survey ? 'Send survey' : 'Send feedback'}</button>
        </div>
      </form>`;
    const form = dialog.querySelector('form');
    const field = name => form.elements.namedItem(name);
    const status = form.querySelector('[role=status]');
    const send = form.querySelector('[type=submit]');
    const cancel = form.querySelector('[type=button]');
    form.querySelector('.beta-context span').textContent = screen;
    form.querySelector('.beta-context').hidden = survey || !screen;
    const controls = [...form.querySelectorAll('input,select,textarea')];
    let sending = false, sent = false;
    function show(text) {
      status.textContent = text;
      status.scrollIntoView({block:'nearest'});
    }
    cancel.onclick = () => dialog.close();
    dialog.onkeydown = e => e.stopPropagation();
    dialog.onclose = () => {
      dialog.remove();
      if (survey) dismiss();
    };
    form.onsubmit = async e => {
      e.preventDefault();
      if (sending || sent) return;
      const note = field('message').value.trim();
      const rating = survey ? Number(field('rating').value) : 0;
      if (survey && !rating) {
        show('Choose a rating or skip this survey.');
        field('rating').focus();
        return;
      }
      if ((!note && !survey) || note.length > 1500) {
        show('Please enter a message of 1 to 1,500 characters.');
        field('message').focus();
        return;
      }
      const payload = {
        kind:survey ? 'survey' : field('kind').value,
        message:note || 'Rating only',
        rating,
        context:!survey && field('context').checked ? screen : ''
      };
      sending = true;
      controls.forEach(el => el.disabled = true);
      send.disabled = true;
      cancel.textContent = 'Close';
      show('Sending… Closing will not cancel this request.');
      try {
        const request = window.BetaInbox.submit(payload);
        if (typeof request?.then !== 'function') throw new Error('No confirmation');
        const result = await request;
        if (result === false || result?.ok === false) throw new Error('Unconfirmed');
        sent = true;
        if (survey) dismiss();
        controls.forEach(el => el.closest('label').hidden = true);
        form.querySelector('small').hidden = true;
        send.hidden = true;
        show('Vinaka! The app team received your ' + (survey ? 'survey.' : 'feedback.'));
        cancel.focus();
      } catch {
        controls.forEach(el => el.disabled = false);
        send.disabled = false;
        send.textContent = 'Try again';
        show('Delivery unconfirmed. Check your connection and try again. Your draft stays here until you close.');
      } finally { sending = false; }
    };
    document.body.appendChild(dialog);
    dialog.showModal();
  }

  const usageDetails = 'Share visit dates, active time, app or browser use and lesson counts with the owner. Random IDs link visits on this browser. No names or answers.';

  function usageRow() {
    const usage = window.BetaUsage;
    if (!usage) return;
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'switch';
    toggle.setAttribute('role', 'switch');
    toggle.setAttribute('aria-label', 'Share beta usage');
    toggle.setAttribute('aria-describedby', 'usage-explanation');
    const row = App.makeRow({title:'Share beta usage', sub:usageDetails, trailing:toggle});
    const note = row.querySelector('.row-sub');
    note.id = 'usage-explanation';
    note.setAttribute('aria-live','polite');
    const update = () => {
      toggle.setAttribute('aria-checked', String(usage.isEnabled()));
      toggle.disabled = !window.Insights.enabled();
      note.textContent = toggle.disabled
        ? (window.Insights.browserOptOut() ? 'Off by browser preference.' : 'Resume local counting in Progress to enable sharing.')
        : usageDetails + ' Turning this off stops future sharing and clears unsent counts.';
    };
    update();
    toggle.onclick = () => {
      const saved = usage.isEnabled() ? usage.disable() : usage.enable();
      update();
      if (!saved) note.textContent = 'Could not save this choice. Check your browser storage.';
    };
    return row;
  }

  // Keep the lesson and tour usable without a decision. Only an explicit
  // opt-in can create the first visit. Declining never disables feedback.
  function offerUsage(host) {
    const usage = window.BetaUsage;
    if (!usage || usage.choice() !== null || !window.Insights.enabled()) return;
    if (host.querySelector('.usage-invite, .beta-invitation')) return;
    const card = document.createElement('section');
    card.className = 'sources-note usage-invite';
    card.setAttribute('aria-labelledby','usage-title');
    card.innerHTML = '<strong id="usage-title">Share usage to improve the beta?</strong><p></p><div></div>';
    const detail = card.querySelector('p');
    detail.textContent = usageDetails + ' Change this in Settings.';
    const choose = on => {
      const saved = on ? usage.enable() : usage.disable();
      if (!saved) {
        detail.setAttribute('role','status');
        detail.textContent = 'Could not save this choice. Sharing stays off.';
        card.querySelector('div').remove();
        return;
      }
      card.remove();
      host.querySelector('.beta-links button')?.focus({preventScroll:true});
    };
    card.querySelector('div').append(action('No thanks', () => choose(false)), action('Share usage', () => choose(true)));
    host.querySelector('.beta-links').before(card);
  }

  function refresh(now = new Date()) {
    const screen = window.App.currentScreen;
    const page = root.firstElementChild;
    if (!page || !Object.prototype.hasOwnProperty.call(screens,screen)) return;
    const home = screen === 'home';
    const host = home ? page.querySelector('.hero-center') : page;
    if (!host) return;
    if (!host.querySelector('.beta-links')) {
      const links = document.createElement('div');
      links.className = 'beta-links';
      links.append(action('Beta feedback', () => open(false)));
      if (screen === 'settings') links.append(action('First-week survey', () => open(true)));
      if (screen === 'settings' || screen === 'review') host.querySelector('.page-head')?.after(links);
      else host.append(links);
    }
    if (!home || document.hidden || host.querySelector('.beta-invitation')) return;
    if (!schedule(now, undefined, true)) return offerUsage(host);
    host.querySelector('.usage-invite')?.remove();
    const invite = document.createElement('section');
    invite.className = 'beta-invitation';
    invite.setAttribute('aria-label','Optional first-week survey');
    invite.innerHTML = '<strong>How was your first week?</strong><p>Two quick questions. You can also find them in Settings.</p>';
    invite.append(action('Take survey', () => open(true)), action('Skip', () => {
      dismiss();
      host.querySelector('.beta-links button')?.focus();
    }));
    host.querySelector('.beta-links').before(invite);
  }
  window.BetaFeedback = {schedule, refresh, open, usageRow};
  // No re-rendering or wrapping App methods. Observe only page replacements.
  new MutationObserver(() => refresh()).observe(root,{childList:true});
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
  window.addEventListener('pageshow', () => refresh());
  // A learner may leave Learn open overnight without triggering a new render.
  function checkAtMidnight() {
    const now = new Date();
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    setTimeout(() => { refresh(); checkAtMidnight(); }, midnight - now + 1000);
  }
  schedule();
  refresh();
  checkAtMidnight();
})();
