'use strict';
/* Two jobs that are done only here and not in the app: answering requests for businesses
   that no partner account runs yet, and sending news or a deal to everyone in the app. */
const when = d => new Date(d).toLocaleString('he-IL', { weekday: 'long', day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });
const asking = b => b.status === 'pending' && new Date(b.expires_at) > Date.now();
const coming = b => b.status === 'approved' && (!b.starts_at || new Date(b.starts_at) > Date.now() - 864e5);
const BOOKED = { pending: 'לא נענתה בזמן', approved: 'אושרה', declined: 'נדחתה', expired: 'לא נענתה בזמן', cancelled: 'הלקוח ביטל', withdrawn: 'ביטלנו' };
const leftTo = b => { const m = Math.max(1, Math.round((new Date(b.expires_at) - Date.now()) / 6e4)); return m > 90 ? `נשארו ${Math.round(m / 60)} שעות לענות` : `נשארו ${m} דקות לענות`; };
/* one-on-one: the customer writes what suits them, and whoever answers sets the time */
const picksTime = b => b.personal && ['session', 'intro'].includes(b.kind);
const bookLine = b => `<div class="t"><strong>${esc(b.customer || 'בלי שם')}</strong>, ${esc(b.business)}<br><span class="small mute">${b.kind === 'intro' ? 'שיחת היכרות לפני ' : ''}${esc(b.service)}, ${nis(b.price_agorot)}${b.starts_at ? ', ' + when(b.starts_at) : ''}</span>${b.note ? `<br><span class="small">מתי נוח: ${esc(b.note)}</span>` : ''}</div>`;
function vBookings() {
  const ask = S.books.filter(asking), next = S.books.filter(coming), past = S.books.filter(b => !asking(b) && !coming(b)).slice(0, 30);
  return `${head('הזמנות')}<div class="stack"><p class="note">כאן עונים רק לעסקים שעוד אין להם חשבון שותף. לעסק עם חשבון, הבקשות מגיעות לשותף באפליקציה.</p>
    <section class="card"><h2>מחכות לתשובה</h2>${ask.length ? `<div class="list books">${ask.map(b => `<div>${bookLine(b)}<span class="tag wait">${leftTo(b)}</span><button class="btn s" data-act="book-yes" data-v="${b.id}">אישור</button><button class="btn g s" data-act="book-no" data-v="${b.id}">דחייה</button></div>`).join('')}</div>` : '<p class="empty">אין בקשות שמחכות.</p>'}</section>
    ${next.length ? `<section class="card"><h2>אושרו</h2><div class="list books">${next.map(b => `<div>${bookLine(b)}<button class="btn g s" data-act="book-off" data-v="${b.id}">ביטול</button></div>`).join('')}</div></section>` : ''}
    ${past.length ? `<section class="card"><h2>היו</h2><div class="list books">${past.map(b => `<div>${bookLine(b)}<span class="tag">${BOOKED[b.status] || ''}</span></div>`).join('')}</div></section>` : ''}</div>`;
}
const bookOf = id => S.books.find(b => b.id === id);
const answer = async (id, ok, at = null) => { must(await sb.rpc('answer_booking', { p_id: id, p_ok: ok, p_starts_at: at })); closeDlg(); await reload(ok ? 'ההזמנה אושרה. הלקוח קיבל הודעה.' : 'הבקשה נדחתה. הלקוח קיבל הודעה.'); };
const BOOK_ACTIONS = {
  'book-yes': id => {
    const b = bookOf(id);
    if (!picksTime(b)) return answer(id, true);
    ask(`<form data-form="booktime" data-id="${b.id}"><h1>מתי נפגשים?</h1><p>${esc(b.customer || '')}${b.note ? `, מתי נוח: ${esc(b.note)}` : ''}</p>
      <div class="grid"><label>יום<input type="date" name="day" required min="${isoDay()}"></label><label>שעה<input type="time" name="at" required></label></div>
      <div class="foot"><p class="err" role="alert"></p><span class="sp"></span><button type="button" class="btn g" data-act="close">ביטול</button><button class="btn">אישור ההזמנה</button></div></form>`, true);
  },
  'book-no': id => sure('לדחות את הבקשה?', `${esc(bookOf(id).customer || 'הלקוח')} יקבלו הודעה שההזמנה לא אושרה.`, 'book-no', id, 'דחייה'),
  'book-off': id => sure('לבטל את ההזמנה?', `${esc(bookOf(id).customer || 'הלקוח')} יקבלו הודעה שההזמנה בוטלה.`, 'book-off', id, 'ביטול ההזמנה'),
};
const BOOK_DO = {
  'book-no': id => answer(id, false),
  'book-off': async id => { must(await sb.rpc('withdraw_booking', { p_id: id, p_offer: null })); closeDlg(); await reload('ההזמנה בוטלה. הלקוח קיבל הודעה.'); },
};

/* ---------- news and deals ---------- */
const N = {}; // t_he, b_he and so on; what is written stays while moving between tabs
function vNews() {
  return `${head('חדשות ומבצעים')}<div class="stack"><p class="note">ההודעה מופיעה באפליקציה אצל כולם, תחת הפעמון, ומקפיצה התראה למי שביקשו לקבל. כל אחד רואה אותה בשפה שלו, ולכן כדאי למלא את כל השפות.</p>
    <form class="card stack" data-form="news">${Object.entries(LANGS).map(([l, t]) => `<fieldset><legend>${t}</legend><label>כותרת<input name="t_${l}" data-n="t_${l}" maxlength="80" dir="auto" value="${esc(N['t_' + l] || '')}"></label><label>ההודעה<textarea name="b_${l}" data-n="b_${l}" maxlength="400" dir="auto">${esc(N['b_' + l] || '')}</textarea></label></fieldset>`).join('')}
      <div class="foot"><p class="err" role="alert"></p><span class="sp"></span><button class="btn">המשך לשליחה</button></div></form></div>`;
}
const newsTexts = k => Object.fromEntries(Object.keys(LANGS).map(l => [l, (N[k + '_' + l] || '').trim()]).filter(([, v]) => v));
function checkNews() {
  const t = newsTexts('t'), b = newsTexts('b'), half = Object.keys(LANGS).filter(l => !t[l] !== !b[l]);
  if (half.length) throw { say: `חסרה כותרת או הודעה: ${half.map(l => LANGS[l]).join(', ')}.` };
  if (!Object.keys(t).length) throw { say: 'כתבו את ההודעה לפחות בשפה אחת.' };
  const none = Object.keys(LANGS).filter(l => !t[l]);
  sure('לשלוח לכולם?', `<strong>${esc(Object.values(t)[0])}</strong><br>${esc(Object.values(b)[0])}${none.length ? `<br><br>בלי תרגום: ${none.map(l => LANGS[l]).join(', ')}. מי שמשתמשים בשפה הזו יקבלו את ההודעה בשפה אחרת.` : ''}<br><br>אחרי השליחה אי אפשר לבטל.`, 'news', '', 'שליחה', false);
}
async function sendNews() {
  const { data, error } = await sb.functions.invoke('notify', { body: { title: newsTexts('t'), body: newsTexts('b') } });
  if (error) { const j = await error.context?.json?.().catch(() => null); if (j?.error === 'too_many') throw { say: 'נשלחו יותר מדי הודעות בשעה האחרונה. נסו מאוחר יותר.' }; throw { code: j?.error === 'not_allowed' ? '42501' : '', message: error.message }; }
  for (const k in N) delete N[k];
  closeDlg(); draw();
  toast(data.push ? `נשלח. ${data.phones} טלפונים קיבלו התראה.` : 'ההודעה מופיעה באפליקציה, אבל בלי התראה לטלפונים.');
}
document.addEventListener('input', e => { const k = e.target.dataset?.n; if (k) N[k] = e.target.value; });
