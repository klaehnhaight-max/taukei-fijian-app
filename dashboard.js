(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const status = text => { el('status').textContent = text; };
  const labels = {feedback:'General', bug:'Bug', idea:'Idea', survey:'First-week survey'};
  const batch = 100;
  const usage = typeof BetaUsageDashboard !== 'undefined' && el('usage') ? BetaUsageDashboard.create() : null;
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
    usage?.reset();
    if (el('jump')) el('jump').hidden = true;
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
    if (!user.emailVerified) {
      el('verify').hidden = false;
      status('Verify your app email first. Open the verification link, then sign out and sign back in here.');
      return;
    }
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
      if (!older && usage) {
        el('jump').hidden = false;
        usage.refresh(db);
      }
      status('Feedback updated ' + new Date().toLocaleTimeString() + ' · Inbox totals cover loaded responses.');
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
    el('credentials').onsubmit = async event => {
      event.preventDefault();
      if (el('login').disabled) return;
      el('login').disabled = true;
      status('Signing in…');
      try {
        await auth.signInWithEmailAndPassword(el('email').value.trim(), el('password').value);
        el('credentials').reset();
      } catch (err) {
        status(err.code === 'auth/network-request-failed'
          ? 'Check your connection and try again.'
          : 'Could not sign in. Use the email and password for your existing iTaukei account.');
      } finally {
        el('password').value = '';
        el('login').disabled = false;
      }
    };
    el('verify').onclick = async () => {
      const user = auth.currentUser;
      if (!user || user.emailVerified) return;
      el('verify').disabled = true;
      try {
        await user.sendEmailVerification();
        if (user === auth.currentUser) status('Check your email for a verification link. After verifying, sign out and sign back in here.');
      } catch {
        if (user === auth.currentUser) {
          status('Could not send the verification link. Try again later.');
          el('verify').disabled = false;
        }
      }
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
      el('credentials').hidden = !!user;
      el('verify').hidden = true;
      el('verify').disabled = false;
      el('refresh').hidden = !user?.emailVerified;
      el('logout').hidden = !user;
      if (user) load();
      else status('Use your approved iTaukei account to view opt-in activity, feedback and first-week surveys.');
    });
  }
  window.addEventListener('pagehide',clear);
  window.addEventListener('pageshow',e => { if (e.persisted) location.reload(); });
  start().catch(() => status('Dashboard unavailable. Check your internet connection and reload this page.'));
})();
