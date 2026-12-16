// This endpoint is independent of progress sync, including for signed-in learners.
window.BetaInbox = {
  async submit({kind, message, rating, context}) {
    const root = 'projects/' + firebaseConfig.projectId + '/databases/(default)/documents';
    const id = crypto.randomUUID().replaceAll('-', '');
    const write = {
      update: {
        name:root + '/betaFeedback/' + id,
        fields:{
          kind:{stringValue:kind}, message:{stringValue:message},
          rating:{integerValue:String(rating)}, context:{stringValue:context},
          version:{stringValue:'16'}
        }
      },
      currentDocument:{exists:false},
      updateTransforms:[{fieldPath:'createdAt',setToServerValue:'REQUEST_TIME'}]
    };
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch('https://firestore.googleapis.com/v1/' + root + ':commit?key=' + firebaseConfig.apiKey, {
        method:'POST', credentials:'omit', referrerPolicy:'no-referrer',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({writes:[write]}), signal:controller.signal
      });
      if (!response.ok) throw new Error('Feedback delivery failed');
      const result = await response.json();
      if (!result.commitTime || !result.writeResults?.[0]?.updateTime) throw new Error('Unconfirmed write');
      return true;
    } finally { clearTimeout(timeout); }
  }
};
