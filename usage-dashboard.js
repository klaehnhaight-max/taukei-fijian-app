// Each betaUsage document adds a delta. A visit can span several documents or dates.
const BetaUsageDashboard = (() => {
  'use strict';
  const DAY = 86400000;
  const MAX_READS = 5000;
  const dateFormat = new Intl.DateTimeFormat('en-GB', {day:'numeric', month:'short', timeZone:'UTC'});
  const label = day => dateFormat.format(new Date(day));
  function fijiDay(now = new Date()) {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone:'Pacific/Fiji', year:'numeric', month:'2-digit', day:'2-digit'
    }).formatToParts(now);
    const value = type => parts.find(p => p.type === type).value;
    return [value('year'),value('month'),value('day')].join('-');
  }
  const earlier = (day,n) => new Date(Date.parse(day) - n * DAY).toISOString().slice(0,10);
  const validDate = day => typeof day === 'string' && /^\d{4}-\d\d-\d\d$/.test(day)
    && Number.isFinite(Date.parse(day)) && earlier(day,0) === day;
  const validCount = (n,max) => Number.isInteger(n) && n >= 0 && n <= max;
  const validId = id => typeof id === 'string' && /^[a-f0-9]{32}$/.test(id);
  function valid(row) {
    return row && validId(row.device) && validId(row.session)
      && validDate(row.day) && validDate(row.firstDay) && row.firstDay <= row.day
      && validCount(row.seconds,3600) && validCount(row.starts,100) && validCount(row.finishes,100)
      && ['browser','app'].includes(row.mode);
  }

  // Only observed opt-ins belong in a cohort. A late first packet would
  // otherwise put returning browsers in the denominator more often than others.
  function retention(profiles, today, from) {
    const checkpoints = [1,3,7].map(day => ({day, eligible:0, active:0, available:null}));
    let excluded = 0;
    for (const {firstDay, dates} of profiles.values()) {
      if (firstDay && from && firstDay < from) continue;
      if (!firstDay || !dates.has(firstDay)) {
        excluded++;
        continue;
      }
      for (const item of checkpoints) {
        const target = earlier(firstDay,-item.day);
        // Today's incomplete observation could unfairly count as a miss.
        if (target >= today) {
          const next = earlier(target,-1);
          if (!item.available || next < item.available) item.available = next;
          continue;
        }
        item.eligible++;
        if (dates.has(target)) item.active++;
      }
    }
    return {checkpoints, excluded};
  }

  function summarize(rows, today, days) {
    const daily = new Map();
    // Zero selects all history. Keep the chart bounded even then.
    for (let i = (days || 30)-1; i >= 0; i--) {
      daily.set(earlier(today,i), {browsers:new Set(), visits:new Set(), seconds:0});
    }
    const profiles = new Map(), fresh = new Set(), returning = new Set();
    const visits = new Map(), appVisits = new Set();
    let starts = 0, finishes = 0, seconds = 0;
    for (const r of rows) {
      const day = daily.get(r.day);
      if (!day && (days || r.day > today)) continue;
      const visit = r.device + r.session;
      if (day) {
        day.browsers.add(r.device);
        day.visits.add(visit);
        day.seconds += r.seconds;
      }
      let profile = profiles.get(r.device);
      if (!profile) {
        profile = {firstDay:r.firstDay, dates:new Set(), started:false, finished:new Set()};
        profiles.set(r.device,profile);
      }
      if (profile.firstDay !== r.firstDay) profile.firstDay = null;
      profile.dates.add(r.day);
      if (r.starts) profile.started = true;
      if (r.finishes) profile.finished.add(r.day);
      if (!days || daily.has(r.firstDay)) fresh.add(r.device);
      if (r.firstDay < r.day) returning.add(r.device);
      visits.set(visit,(visits.get(visit) || 0) + r.seconds);
      if (r.mode === 'app') appVisits.add(visit);
      seconds += r.seconds;
      starts += r.starts;
      finishes += r.finishes;
    }
    const trend = Array.from(daily, ([day,row]) => ({
      day, browsers:row.browsers.size, visits:row.visits.size, seconds:row.seconds
    }));
    const durations = [...visits.values()].sort((a,b) => a-b);
    const middle = Math.floor(durations.length / 2);
    const median = !durations.length ? null : durations.length % 2 ? durations[middle]
      : (durations[middle-1] + durations[middle]) / 2;
    const lessons = {started:0, finished:0, repeat:0};
    let browserDays = 0;
    for (const profile of profiles.values()) {
      browserDays += profile.dates.size;
      if (profile.started) lessons.started++;
      if (profile.finished.size) lessons.finished++;
      if (profile.finished.size >= 2) lessons.repeat++;
    }
    return {
      browsers:profiles.size, newBrowsers:fresh.size, returning:returning.size,
      visits:visits.size, appVisits:appVisits.size, starts, finishes, seconds, median,
      average:visits.size ? seconds/visits.size : null,
      frequency:profiles.size ? visits.size/profiles.size : null,
      activeDays:profiles.size ? browserDays/profiles.size : null,
      lessons, retention:retention(profiles,today,days ? trend[0].day : null),
      trend
    };
  }

  // Limit reads per refresh. Use a document cursor so same-day reports paginate correctly.
  // Store only aggregates between renders, never device or session identifiers.
  async function read(db, today, days, current) {
    let source = db.collection('betaUsage');
    if (days) source = source.where('day','>=',earlier(today,days-1));
    source = source.where('day','<=',today).orderBy('day','desc');
    const rows = [];
    let last, scanned = 0, partial = false;
    while (current()) {
      const limit = Math.min(250, MAX_READS+1-scanned);
      const query = last ? source.startAfter(last) : source;
      const {docs} = await query.limit(limit).get({source:'server'});
      if (!current()) return null;
      for (const doc of docs) {
        if (++scanned > MAX_READS) { partial = true; break; }
        const row = doc.data();
        if (valid(row)) rows.push(row);
        else partial = true;
      }
      if (docs.length < limit || scanned > MAX_READS) break;
      last = docs[docs.length-1];
    }
    const summary = {today, partial};
    for (const n of [1,7,30]) if (!days || n <= days) summary[n] = summarize(rows,today,n);
    if (!days) summary[0] = summarize(rows,today,0);
    return summary;
  }

  function duration(seconds) {
    if (seconds === null) return '—';
    const n = Math.round(seconds);
    if (n < 60) return n + 's';
    if (n < 3600) return Math.floor(n/60) + 'm ' + n%60 + 's';
    return Math.floor(n/3600) + 'h ' + Math.floor(n%3600/60) + 'm';
  }
  const el = id => document.getElementById(id);
  const node = (tag, text) => {
    const n = document.createElement(tag);
    n.textContent = text;
    return n;
  };
  function measure(title, count, total, empty) {
    const row = node('div','');
    row.className = 'activity-measure';
    row.append(node('span',title));
    if (!total) {
      const pending = node('span',empty);
      pending.className = 'measure-pending';
      row.append(pending);
      return row;
    }
    const pct = 100 * count / total;
    const rate = pct > 0 && pct < 1 ? '<1%' : pct > 99 && pct < 100 ? '>99%' : Math.round(pct) + '%';
    row.append(node('span',count + ' of ' + total),node('b',rate));
    const track = node('div','');
    track.setAttribute('aria-hidden','true');
    const fill = node('div','');
    fill.style.width = pct + '%';
    track.append(fill);
    row.append(track);
    return row;
  }
  function drawInsights(data,days) {
    const host = el('usage-insights');
    host.replaceChildren();
    if (data.partial) {
      host.append(node('p','Lesson activity and retention are hidden because the report is incomplete.'));
      return;
    }
    const s = data[days];
    // Reuse the chart's seven-day query on Today. Expanding the window is opt-in.
    const cohort = data[days === 1 ? 7 : days];
    if (!cohort.browsers) return;
    function panel(title, caption) {
      const p = node('section','');
      p.className = 'activity-panel';
      p.append(node('h3',title),node('p',caption));
      host.append(p);
      return p;
    }
    const practice = panel('Lesson activity','Share of active browsers in the selected period.');
    if (s.browsers) {
      practice.append(measure('Started a lesson',s.lessons.started,s.browsers),
        measure('Finished a lesson',s.lessons.finished,s.browsers));
      if (days !== 1) practice.append(measure('Finished on 2+ days',s.lessons.repeat,s.browsers));
    } else {
      practice.append(node('p','No activity reported today.'));
    }
    const range = days ? label(cohort.trend[0].day) + ' – ' + label(data.today) : 'All time';
    const returns = panel('Browser retention','First shared · ' + range + '. Only completed Fiji days count.');
    for (const item of cohort.retention.checkpoints) {
      if (item.day === 7 && days && days <= 7) {
        const longer = node('button','View 30 days');
        longer.type = 'button';
        longer.onclick = () => {
          const target = el('usage-period').querySelector('[data-days="30"]');
          target.focus();
          target.click();
        };
        const more = node('div','');
        more.className = 'retention-more';
        more.append(node('span','Day 7 needs a longer window.'),longer);
        returns.append(more);
        continue;
      }
      returns.append(measure('Active on Day ' + item.day,item.active,item.eligible,
        item.available ? 'From ' + label(item.available) : 'None eligible'));
    }
    if (cohort.retention.excluded) {
      returns.append(node('p','Excluded from retention due to missing or conflicting first-day reports · ' +
        cohort.retention.excluded));
    }
  }
  function draw(data, days) {
    const s = data[days];
    const dates = !days ? 'Since reporting began' : days === 1 ? label(data.today)
      : label(s.trend[0].day) + ' – ' + label(data.today);
    const msg = el('usage-status');
    msg.classList.toggle('warning',data.partial);
    msg.textContent = dates + ' · Fiji time' + (data.partial
      ? ' · Partial results. Some reports are missing or the read limit was reached.'
      : s.browsers ? '' : ' · No opt-in activity reported for this period.');
    el('usage-overview').replaceChildren(...[
      ['Active browsers',s.browsers], days ? ['New browsers',s.newBrowsers] : ['New in 7 days',data[7].newBrowsers],
      ['Returning',s.returning], ['Visits',s.visits]
    ].map(([title,count]) => {
      const card = node('div',title);
      card.append(node('b',count));
      return card;
    }));
    const perBrowser = value => value === null ? '—' : value.toFixed(1);
    el('usage-stats').replaceChildren(...[
      ['Visits per browser',perBrowser(s.frequency)], ['Active days per browser',perBrowser(s.activeDays)],
      ['Average time per visit',duration(s.average)], ['Median time per visit',duration(s.median)],
      ['Total active time',duration(s.seconds)], ['Lessons started',s.starts], ['Lessons finished',s.finishes],
      ['App / browser visits',s.appVisits + ' / ' + (s.visits-s.appVisits)]
    ].map(([title,value]) => {
      const row = document.createElement('div');
      row.append(node('dt',title),node('dd',value));
      return row;
    }));

    // Retain a week of context for Today. The chart always states its own range.
    const {trend} = data[days === 1 ? 7 : days];
    el('usage-title').textContent = 'Daily active browsers · ' + trend.length + ' days';
    el('usage-caption').textContent = 'Last ' + trend.length + ' Fiji dates. A browser can be active on more than one day.';
    el('usage-recent').textContent = data[1].browsers + ' today · ' + data[7].browsers + ' in the last 7 days';
    const peak = Math.max(1,...trend.map(d => d.browsers));
    el('usage-chart').classList.toggle('week',trend.length === 7);
    el('usage-chart').replaceChildren(...trend.map(d => {
      const bar = document.createElement('span');
      bar.title = label(d.day) + ' · ' + d.browsers;
      bar.setAttribute('data-count',d.browsers);
      bar.style.height = 100*d.browsers/peak + '%';
      if (!d.browsers) bar.style.visibility = 'hidden';
      return bar;
    }));
    el('usage-axis').replaceChildren(node('span',label(trend[0].day)),node('span',label(data.today) + ' · Today'));
    el('usage-days').replaceChildren(...trend.slice().reverse().map(d => {
      const tr = document.createElement('tr');
      const date = node('th',label(d.day));
      date.scope = 'row';
      tr.append(date,node('td',d.browsers),node('td',d.visits),node('td',duration(d.seconds)));
      return tr;
    }));
    el('usage-detail').hidden = !s.browsers && !data[7].browsers;
    drawInsights(data,days);
    el('usage-results').hidden = data.partial && !s.browsers;
  }

  function create() {
    let generation = 0, cache, db, days = 7;
    const buttons = el('usage-period').querySelectorAll('button');
    function select(n) {
      days = n;
      for (const b of buttons) b.setAttribute('aria-pressed',String(+b.dataset.days === days));
    }
    function reset() {
      generation++;
      cache = db = null;
      el('usage').hidden = el('usage-results').hidden = true;
      for (const id of ['usage-status','usage-overview','usage-stats','usage-title','usage-caption','usage-recent','usage-chart','usage-axis','usage-days','usage-insights']) {
        el(id).replaceChildren();
      }
      for (const d of el('usage').querySelectorAll('details')) d.open = false;
      select(7);
    }
    async function load(database) {
      const request = ++generation;
      db = database;
      const current = () => generation === request;
      el('usage').hidden = false;
      const today = fijiDay();
      if (cache?.today === today && cache[days]) return draw(cache,days);
      el('usage-results').hidden = true;
      const msg = el('usage-status');
      msg.classList.remove('warning');
      msg.textContent = 'Loading activity…';
      try {
        const data = await read(db,today,days === 1 ? 7 : days,current);
        if (!current()) return;
        cache = data;
        draw(data,days);
      } catch {
        if (!current()) return;
        msg.classList.add('warning');
        msg.textContent = 'Activity unavailable. Check dashboard access and your connection, then refresh.';
      }
    }
    for (const b of buttons) b.onclick = () => {
      if (!db || b.getAttribute('aria-pressed') === 'true') return;
      select(+b.dataset.days);
      load(db);
    };
    return {
      refresh(database) { cache = null; return load(database); },
      reset
    };
  }
  return {create, fijiDay, read, summarize, duration};
})();
if (typeof module !== 'undefined') module.exports = BetaUsageDashboard;
