/* Runs before the screens (prototype/app.js): keeps what they send until App.tsx, in native.js, listens. */
(() => {
  const url = location.href;
  const link = /[?&#](code|error)=/.test(url);
  window.FITDAR_WEB = { url, link, waiting: [], receive: null };
  if (link) history.replaceState(null, '', location.pathname);
  const lang = new URLSearchParams(location.search).get('lang');
  if (['he', 'ar', 'ru', 'en'].includes(lang) && !localStorage.getItem('fitdar-prefs')) {
    localStorage.setItem('fitdar-prefs', JSON.stringify({ ui: lang, languages: [lang], chosen: false }));
  }
  window.ReactNativeWebView = {
    postMessage(data) {
      const web = window.FITDAR_WEB;
      if (web.receive) web.receive(data);
      else web.waiting.push(data);
    },
  };
})();
