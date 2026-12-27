/*
 * The preview in the partners' dashboard: the real screens of the iPhone app (prototype/app.js), signed in as a made-up trainee
 * who sees one business, the partner's own. Runs before app.js, in an iframe of the dashboard, which holds the data (fitdarShow).
 * Nothing reaches a server from here, and nothing is saved.
 */
(() => {
  const SCREENS = ['t-place', 't-service', 't-ask', 't-search'];
  const NOT_HERE = ['rate', 'shareplace', 'onmap', 'route', 'reload'];
  const NOTE = 'זו תצוגה מקדימה. אצל המתאמנים הכפתור עובד';

  // The dashboard keeps its own settings in the same storage.
  Storage.prototype.getItem = () => null;
  Storage.prototype.setItem = () => {};
  history.replaceState = () => {}; // the address would become the dashboard's
  let answer = () => {};
  window.ReactNativeWebView = { postMessage: (message) => answer(JSON.parse(message)) };

  /** The page as it is once we approved it, also before that. */
  const approved = (business) => {
    if (business.published) return business;
    const now = new Date().toISOString();
    const certificates = (business.certificates || []).map((c) => ({ ...c, verified_at: c.verified_at || now }));
    const team = (business.team || []).map((m) => ({ ...m, checked: true }));
    return { ...business, published: true, certificates, team, rating: null, reviews_count: 0 };
  };

  const start = ({ S, setUser, go, render, toast, typing }) => {
    const load = () => {
      const { ui, business, reviews } = parent.fitdarShow();
      const shown = approved(business);
      Object.assign(S, { ui, places: [shown], place: shown.id, langs: shown.langs, city: shown.city || '' });
      S.reviews = reviews && { biz: shown.id, list: reviews };
    };
    // A request goes as far as it does in the app, with the pop-up about the introduction call, and stops where it would be sent.
    answer = ({ type }) => {
      if (type !== 'booking:new') return;
      S.busy = '';
      toast(NOTE);
    };
    document.addEventListener(
      'click',
      (event) => {
        const button = event.target.closest('[data-act]');
        if (!button || !NOT_HERE.includes(button.dataset.act.split(':')[0])) return;
        event.stopPropagation();
        toast(NOTE);
      },
      true,
    );
    setUser({
      id: 'demo', first: '', last: '', email: '', phone: '', sports: [], goals: [], city: '', address: '', bio: '',
      km: 5, photo: '', business: null, staff: null, onboarded: true, shareLocation: false, deletion: null,
    });
    S.role = 't';
    S.scr = 't-search'; // where the back arrow leads: the partner's card in the search
    load();
    go('t-place');
    load(); // opening the page asked for its reviews again
    render();
    window.fitdarDemo = () => {
      load();
      if (!S.sheet && !typing()) render();
    };
  };

  window.FITDAR_DEMO = { has: (screen) => SCREENS.includes(screen), note: NOTE, start };
})();
