(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const status = text => { el('status').textContent = text; };
  const labels = {feedback:'General', bug:'Bug', idea:'Idea', survey:'First-week survey'};
  const batch = 100;
  let auth, db, last, rows = [], generation = 0;
  const node = (tag, value) => {
    const n = document.createElement(tag);
    n.textContent = value;
    return n;
  };
  function render() {
    const surveys = rows.filter(x => x.kind === 'survey');
    el('total').textContent = rows.length;
    el('bugs').textContent = rows.filter(x => x.kind === 'bug').length;
    el('surveys').textContent = surveys.length;
    el('average').textContent = surveys.length
      ? (surveys.reduce((sum,x) => sum + x.rating, 0) / surveys.length).toFixed(1) + '/5' : '—';
    const topic = el('topic').value, query = el('search').value.trim().toLowerCase();
    const matches = rows.filter(x => (!topic || x.kind === topic)
      && (x.context + ' ' + x.message).toLowerCase().includes(query));
    el('count').textContent = !rows.length ? 'No responses yet. Refresh after a tester sends feedback.'
      : matches.length + ' of ' + rows.length + ' loaded responses · Newest first';
    const feed = document.createDocumentFragment();
    for (const item of matches) {
      const card = document.createElement('article');
      const info = document.createElement('div');
      info.className = 'meta';
      info.append(node('b', labels[item.kind]));
      if (item.rating) info.append(node('strong', item.rating + '/5'));
      if (item.context) info.append(node('span',item.context));
      info.append(node('span','Beta ' + item.version),node('time',item.createdAt.toDate().toLocaleString()));
      card.append(info,node('p',item.message));
      feed.append(card);
    }
    el('messages').replaceChildren(feed);
  }
  function clear() {
    generation++;
    rows = [];
    last = null;
    el('inbox').hidden = true;
    el('search').value = '';
    el('topic').value = '';
    render();
  }
  async function load(older = false) {
    const user = auth.currentUser;
    if (!user) return;
    const request = ++generation;
    el('refresh').disabled = el('older').disabled = true;
    status('Fetching feedback…');
    try {
      let q = db.collection('betaFeedback').orderBy('createdAt','desc').limit(batch);
      if (older && last) q = q.startAfter(last);
      const result = await q.get({source:'server'});
      if (request !== generation || user !== auth.currentUser) return;
      rows = (older ? rows : []).concat(result.docs.map(doc => doc.data()));
      last = result.docs[result.docs.length - 1];
      el('older').hidden = result.size < batch;
      render();
      el('inbox').hidden = false;
      status('Updated ' + new Date().toLocaleTimeString() + ' · Totals cover all loaded responses.');
    } catch (err) {
      if (request !== generation) return;
      clear();
      if (err.code === 'permission-denied') {
        status('This account does not have dashboard access. For setup, your Firebase user ID is ' + user.uid + '.');
      } else status('Could not load feedback. Check your connection and refresh.');
    } finally {
      if (request === generation || el('inbox').hidden) el('refresh').disabled = el('older').disabled = false;
    }
  }
  async function start() {
    // A separate app and in-memory sign-in keep learner sessions independent.
    const app = firebase.initializeApp(firebaseConfig, 'betaDashboard');
    auth = app.auth();
    db = app.firestore();
    await auth.setPersistence(firebase.auth.Auth.Persistence.NONE);
    el('login').onclick = async () => {
      el('login').disabled = true;
      try {
        const provider = new firebase.auth.GoogleAuthProvider();
        provider.setCustomParameters({prompt:'select_account'});
        await auth.signInWithPopup(provider);
      } catch {
        status('Sign-in did not finish. Allow the Google pop-up and try again.');
      } finally { el('login').disabled = false; }
    };
    el('logout').onclick = async () => {
      clear();
      try { await auth.signOut(); }
      catch { status('Please close this tab to finish signing out.'); }
    };
    el('refresh').onclick = () => load();
    el('older').onclick = () => load(true);
    el('search').oninput = el('topic').onchange = render;
    auth.onAuthStateChanged(user => {
      clear();
      el('login').hidden = !!user;
      el('refresh').hidden = el('logout').hidden = !user;
      if (user) load();
      else status('Sign in with the approved Google account to read comments, bug reports and first-week surveys.');
    });
  }
  window.addEventListener('pagehide',clear);
  window.addEventListener('pageshow',e => { if (e.persisted) location.reload(); });
  start().catch(() => status('Dashboard unavailable. Check your internet connection and reload this page.'));
})();
