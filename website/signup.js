/* Early sign-up for trainees, before the app is out. Saves mobile + email in Supabase (function join_launch, which can only add).
   A direct link can choose the language: ?lang=ar#signup */
(() => {
const API = 'https://rbnjexnzefwlpkawwstj.supabase.co/rest/v1/rpc/join_launch';
const KEY = 'sb_publishable_2FLrQsImwwWhf4LYkxTXww_CDiNnX_x'; // public by design
const LANGS = [['he', 'עברית'], ['ar', 'العربية'], ['ru', 'Русский'], ['en', 'English']];
const T = {
he: { who: 'למתאמנים', biz: ['יש לך עסק או שאת/ה מאמן/ת?', 'ההרשמה לעסקים כאן'], h: 'נרשמים לפני כולם', p: 'ההרשמה הזו למי שרוצה להתאמן. משאירים נייד ומייל, ונעדכן אותך ברגע שהאפליקציה של Fitdar עולה.', t: ['בחינם ובלי התחייבות', 'חדרי כושר, סטודיו ומאמנים קרוב אליך', 'שפת האימון לבחירתך'],
  phone: 'טלפון נייד', mail: 'מייל', terms: ['קראתי ואני מסכים/ה ל', 'תנאי השימוש', ' ול', 'מדיניות הפרטיות', ''], go: 'הירשמו עכשיו', wait: 'רגע, שומרים…', note: 'נשתמש בפרטים רק לעדכונים על ההשקה וכדי לעזור לך להתחיל.',
  ePhone: 'נא לכתוב מספר נייד ישראלי מלא, למשל 050-1234567', eMail: 'נא לכתוב כתובת מייל תקינה', eTerms: 'כדי להירשם צריך לאשר את התנאים ואת מדיניות הפרטיות', eNet: ['ההרשמה לא נשמרה. נסו שוב, או', 'שלחו לנו מייל'],
  ok: 'נרשמת, תודה!', okp: 'נעדכן אותך ברגע שהאפליקציה עולה.', more: 'רישום של עוד מישהו' },
ar: { who: 'للمتدربين', biz: ['لديكم مصلحة أو أنتم مدربون؟', 'تسجيل المصالح هنا'], h: 'سجّلوا قبل الجميع', p: 'هذا التسجيل لمن يريد أن يتدرب. اتركوا رقم الجوال والبريد الإلكتروني، ونخبركم فور إطلاق تطبيق Fitdar.', t: ['مجانًا وبدون التزام', 'نوادٍ رياضية واستوديوهات ومدربون بالقرب منكم', 'تتدرّبون باللغة التي تناسبكم'],
  phone: 'رقم الجوال', mail: 'البريد الإلكتروني', terms: ['قرأت وأوافق على ', 'شروط الاستخدام', ' و', 'سياسة الخصوصية', ''], go: 'سجّلوا الآن', wait: 'لحظة، نحفظ التفاصيل…', note: 'نستخدم التفاصيل فقط لإخباركم عن الإطلاق ولمساعدتكم على البدء.',
  ePhone: 'الرجاء كتابة رقم جوال كامل، مثلًا 050-1234567', eMail: 'الرجاء كتابة بريد إلكتروني صحيح', eTerms: 'للتسجيل يجب الموافقة على الشروط وسياسة الخصوصية', eNet: ['لم يُحفظ التسجيل. حاولوا مرة أخرى، أو', 'أرسلوا لنا بريدًا'],
  ok: 'تم التسجيل، شكرًا!', okp: 'نخبركم فور إطلاق التطبيق.', more: 'تسجيل شخص آخر' },
ru: { who: 'Для тех, кто тренируется', biz: ['У вас бизнес или вы тренер?', 'Регистрация для бизнеса'], h: 'Станьте одним из первых', p: 'Эта форма для тех, кто хочет тренироваться. Оставьте мобильный и email, и мы сообщим вам, как только выйдет приложение Fitdar.', t: ['Бесплатно и без обязательств', 'Залы, студии и тренеры рядом с вами', 'Тренировки на удобном вам языке'],
  phone: 'Мобильный телефон', mail: 'Email', terms: ['Я прочитал(а) и принимаю ', 'условия использования', ' и ', 'политику конфиденциальности', ''], go: 'Зарегистрироваться', wait: 'Секунду, сохраняем…', note: 'Используем данные только для новостей о запуске и чтобы помочь вам начать.',
  ePhone: 'Введите полный израильский мобильный номер, например 050-1234567', eMail: 'Введите правильный email', eTerms: 'Чтобы зарегистрироваться, примите условия и политику конфиденциальности', eNet: ['Не удалось сохранить. Попробуйте ещё раз или', 'напишите нам'],
  ok: 'Готово, спасибо!', okp: 'Сообщим, как только приложение выйдет.', more: 'Записать ещё кого-то' },
en: { who: 'For people who train', biz: ['Have a business, or are you a trainer?', 'Business sign-up is here'], h: 'Be first in line', p: "This sign-up is for people who want to train. Leave your mobile and email, and we'll let you know the moment the Fitdar app is out.", t: ['Free, no commitment', 'Gyms, studios and trainers near you', 'Train in the language you prefer'],
  phone: 'Mobile number', mail: 'Email', terms: ['I have read and agree to the ', 'terms of use', ' and the ', 'privacy policy', ''], go: 'Sign up now', wait: 'One moment, saving…', note: "We'll only use your details for launch updates and to help you get started.",
  ePhone: 'Please enter a full Israeli mobile number, for example 050-1234567', eMail: 'Please enter a valid email address', eTerms: 'To sign up, please accept the terms and the privacy policy', eNet: ["Your sign-up wasn't saved. Try again, or", 'email us'],
  ok: "You're on the list!", okp: "We'll let you know the moment the app is out.", more: 'Sign up someone else' }
};
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const tick = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
const asked = new URLSearchParams(location.search).get('lang');
const J = { ui: T[asked] ? asked : 'he', phone: '', email: '', ok: false, err: '', busy: false, done: false, mail: '' };
/* 050-123 4567, +972 50…, 00972…, and Arabic digits all become 0501234567 */
const mobile = v => v.replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632).replace(/\D/g, '').replace(/^(00)?97[02]0?/, '0');

function inner() {
  const t = T[J.ui], e = t.eNet;
  const err = J.err === 'eNet' ? `${e[0]} <a class="link" href="${esc(`mailto:${J.mail}?subject=${encodeURIComponent('הרשמה מוקדמת ל-Fitdar')}&body=${encodeURIComponent(`${t.phone}: ${J.phone}\r\n${t.mail}: ${J.email}`)}`)}">${e[1]}</a>` : J.err ? t[J.err] : '';
  return `<div><span class="who-tag">${t.who}</span><h2>${t.h}</h2><p>${t.p}</p><ul class="ticks">${t.t.map(x => `<li>${tick}${x}</li>`).join('')}</ul></div>
  <div class="panel"><div class="chips" role="group">${LANGS.map(([k, n]) => `<button type="button" class="chip ${k === J.ui ? 'on' : ''}" aria-pressed="${k === J.ui}" data-su="ui" data-v="${k}" lang="${k}">${n}</button>`).join('')}</div>
  ${J.done ? `<div class="sent" role="status" tabindex="-1"><h3>${t.ok}</h3><p>${t.okp}</p><button type="button" class="btn ghost" data-su="again">${t.more}</button></div>` : `
  <form class="form" id="su-form" novalidate>
    <label>${t.phone}<input name="phone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" maxlength="25" required value="${esc(J.phone)}" ${J.err === 'ePhone' ? 'aria-invalid="true"' : ''}></label>
    <label>${t.mail}<input name="email" type="email" inputmode="email" autocomplete="email" dir="ltr" maxlength="254" required value="${esc(J.email)}" ${J.err === 'eMail' ? 'aria-invalid="true"' : ''}></label>
    <label class="ck terms-ck"><input type="checkbox" name="terms" style="flex:none" ${J.ok ? 'checked' : ''}><span>${t.terms[0]}<a class="link" href="#terms">${t.terms[1]}</a>${t.terms[2]}<a class="link" href="#privacy">${t.terms[3]}</a>${t.terms[4]}</span></label>
    <p class="err" role="alert">${err}</p>
    <button class="btn block" type="submit" ${J.busy ? 'disabled' : ''}>${J.busy ? t.wait : t.go}</button>
    <p class="note">${t.note}</p>
    <p class="note">${t.biz[0]} <a class="link" href="#apply">${t.biz[1]}</a></p>
  </form>`}</div>`;
}
const box = () => `<div class="join jwrap" id="su" lang="${J.ui}" dir="${J.ui === 'he' || J.ui === 'ar' ? 'rtl' : 'ltr'}">${inner()}</div>`;
const draw = () => { const e = document.getElementById('su'); if (e) e.outerHTML = box(); };

document.addEventListener('input', e => { if (!e.target.closest('#su-form')) return; const n = e.target.name; if (n === 'terms') J.ok = e.target.checked; else if (n === 'phone' || n === 'email') J[n] = e.target.value; });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-su]'); if (!b) return;
  J.err = '';
  if (b.dataset.su === 'ui') J.ui = b.dataset.v; else Object.assign(J, { done: false, phone: '', email: '', ok: false });
  draw();
  document.querySelector(b.dataset.su === 'ui' ? `#su [data-v="${J.ui}"]` : '#su [name=phone]')?.focus({ preventScroll: true });
});
document.addEventListener('submit', async e => {
  if (e.target.id !== 'su-form') return;
  e.preventDefault(); e.stopPropagation();
  if (J.busy) return;
  const f = e.target.elements; J.phone = f.phone.value; J.email = f.email.value; J.ok = f.terms.checked; // autofill may skip the input event
  const phone = mobile(J.phone), email = J.email.trim();
  J.err = !/^05\d{8}$/.test(phone) ? 'ePhone' : !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? 'eMail' : !J.ok ? 'eTerms' : '';
  if (J.err) { draw(); return document.querySelector(`#su [name=${{ ePhone: 'phone', eMail: 'email', eTerms: 'terms' }[J.err]}]`).focus(); }
  J.busy = true; draw();
  try {
    const r = await fetch(API, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_phone: phone, p_email: email, p_lang: J.ui, p_agreed: true }), signal: AbortSignal.timeout?.(20000) });
    if (!r.ok) throw new Error(r.status);
    J.done = true;
  } catch (x) { console.warn('signup', x); J.err = 'eNet'; }
  J.busy = false; draw();
  if (J.done) { const m = document.querySelector('#su .sent'); m?.focus({ preventScroll: true }); m?.scrollIntoView({ block: 'center' }); }
}, true);
window.FitdarSignup = { section(mail) { J.mail = mail; return `<section class="sec" id="signup"><div class="wrap">${box()}</div></section>`; } };
})();
