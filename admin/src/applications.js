'use strict';
/* Businesses that applied on the website (#apply). They are read here, answered by WhatsApp or email,
   and turned into a business page. The questions and their texts come from partner-form.js, a copy of prototype/partner-form.js. */
const P = FITDAR_PARTNER;
const he = t => P.say(t, 'he');
const KIND_OF = Object.fromEntries(P.KINDS.map(k => [k.id, k.t]));
const APP_ST = { new: 'חדשה', contacted: 'יצרנו קשר', missing: 'מחכים להשלמות', approved: 'נפתח עמוד', declined: 'לא מתאים' };
const APP_MSG = { // to the applicant, in the language they filled the form in
  he: ['שלום', 'כאן Fitdar. קיבלנו את הבקשה של', 'תודה!', 'כדי שהעמוד יעלה עוד חסר:', 'אפשר לשלוח לנו כאן בתשובה, ונמשיך משם. כשהכול אצלנו, הבדיקה אורכת כ-48 שעות עסקים.', 'הכול אצלנו. אנחנו עוברים על הפרטים. הבדיקה אורכת כ-48 שעות עסקים, וניצור קשר לפני שהעמוד עולה.', 'הבקשה שלכם ל-Fitdar'],
  ar: ['مرحبًا', 'معكم Fitdar. وصلنا طلب', 'شكرًا!', 'لنشر الصفحة ما زال ينقص:', 'يمكن إرسالها لنا هنا بالرد، ونكمل من هناك. بعد وصول كل شيء، تستغرق المراجعة حوالي 48 ساعة عمل.', 'كل شيء وصلنا. نراجع التفاصيل. تستغرق المراجعة حوالي 48 ساعة عمل، ونتواصل معكم قبل نشر الصفحة.', 'طلبكم في Fitdar'],
  ru: ['Здравствуйте', 'Это Fitdar. Мы получили заявку', 'Спасибо!', 'Чтобы опубликовать страницу, не хватает:', 'Можно прислать всё ответом на это сообщение. Когда всё будет у нас, проверка займёт около 48 рабочих часов.', 'У нас всё есть. Мы проверяем данные. Проверка занимает около 48 рабочих часов, и мы свяжемся с вами перед публикацией.', 'Ваша заявка в Fitdar'],
  en: ['Hi', 'This is Fitdar. We got the application of', 'Thank you!', 'To publish the page we still need:', 'You can send it here as a reply and we will take it from there. Once we have everything, the review takes about 48 business hours.', 'We have everything. We are reviewing the details. The review takes about 48 business hours, and we will contact you before the page goes live.', 'Your Fitdar application'],
};
const appNo = a => `FP-${a.no}`;
const appOpen = a => ['new', 'contacted', 'missing'].includes(a.status);
const appTag = a => `<span class="tag ${a.status === 'new' ? 'wait' : a.status === 'approved' ? 'on' : ''}">${APP_ST[a.status]}</span>`;
const appNiches = a => (a.data.niches || []).map(id => he(P.niche(id)?.t)).filter(Boolean).join(', ');
const APP_OPEN = { // once a page was opened: what is left to fill in is filled in by the partner. Address of the dashboard and email go in between
  he: ['החשבון של', 'ב-Fitdar נפתח!', 'נכנסים ללוח הבקרה כאן, עם חשבון Google של המייל:', 'מה נשאר למלא:', 'כשהכול מלא לוחצים על ״שליחה לאישור״, ואנחנו מעלים את העמוד. המייל הזה לא ב-Google? כתבו לנו כאן ונחבר אתכם.'],
  ar: ['حساب', 'في Fitdar أصبح مفتوحًا!', 'تدخلون إلى لوحة التحكم من هنا، بحساب Google للبريد:', 'ما بقي للتعبئة:', 'عندما يكتمل كل شيء اضغطوا على الإرسال للموافقة، وننشر الصفحة. هذا البريد ليس في Google؟ اكتبوا لنا هنا وسنربطكم.'],
  ru: ['Аккаунт', 'в Fitdar открыт!', 'Войдите в кабинет здесь, через аккаунт Google с почтой:', 'Что осталось заполнить:', 'Когда всё готово, отправьте страницу на одобрение, и мы её опубликуем. Эта почта не в Google? Напишите нам, и мы вас подключим.'],
  en: ['The account of', 'at Fitdar is open!', 'Log in to your dashboard here, with the Google account of this email:', 'What is left to fill in:', 'When it is all filled in, send it for approval and we publish your page. This email is not with Google? Write to us here and we will connect you.'],
};
function appText(a) {
  const m = APP_MSG[a.lang] || APP_MSG.he, miss = P.missing(a.data), list = ids => ids.map(k => '• ' + P.say(P.MISSING[k], a.lang)).join('\n');
  if (a.status === 'approved') {
    const o = APP_OPEN[a.lang] || APP_OPEN.he, left = [...P.later(a.data), ...miss];
    return `${m[0]} ${a.contact},\n${o[0]} ${a.name} ${o[1]}\n\n${o[2]} ${a.email}\nhttps://fitdar-il.vercel.app/partners/?lang=${a.lang}\n\n${left.length ? `${o[3]}\n${list(left)}\n\n` : ''}${o[4]}`;
  }
  return `${m[0]} ${a.contact},\n${m[1]} ${a.name} (${appNo(a)}). ${m[2]}\n\n${miss.length ? `${m[3]}\n${list(miss)}\n\n${m[4]}` : m[5]}`;
}

function appRows() {
  const q = S.aq.trim().toLowerCase();
  return S.apps.filter(a => (S.ast === 'all' || (S.ast === 'open' ? appOpen(a) : a.status === S.ast)) && (!q || [a.name, a.contact, a.city, a.phone, a.email, appNo(a)].join(' ').toLowerCase().includes(q)));
}
function vApps() {
  const rows = appRows(), n = f => S.apps.filter(f).length;
  return `${head('בקשות הצטרפות')}<p class="note" style="margin-bottom:16px">עסקים שמילאו את הטופס באתר. בודקים, משלימים מסמכים ופותחים להם עמוד. שירותים, מחירים ותמונות הם ממלאים אחר כך בלוח הבקרה שלהם. מי שנרשם דרך האפליקציה מופיע במסך העסקים, תחת ״מחכים לאישור״.</p>
  <div class="bar"><div class="seg">${[['open', 'לטיפול', n(appOpen)], ...Object.entries(APP_ST).map(([k, t]) => [k, t, n(a => a.status === k)]), ['all', 'הכול', S.apps.length]].map(([k, t, c]) => `<button data-act="ast" data-v="${k}" aria-pressed="${S.ast === k}">${t} ${c}</button>`).join('')}</div>
    <input type="search" data-f="aq" placeholder="חיפוש לפי שם, עיר, טלפון או מספר בקשה" aria-label="חיפוש בקשה" value="${esc(S.aq)}"></div>
  <div class="card">${rows.length ? `<div class="scroll"><table><thead><tr><th>עסק</th><th>תחום</th><th>עיר</th><th>איש קשר</th><th>נשלחה</th><th>חסר</th><th>מצב</th><th><span hidden>פעולות</span></th></tr></thead><tbody>${rows.map(a => {
    const miss = P.missing(a.data).length;
    return `<tr><td><strong>${esc(a.name)}</strong><br><span class="small mute">${he(KIND_OF[a.kind])}${a.data.nonprofit ? ', עמותה' : ''} · <span class="ltr">${appNo(a)}</span></span></td><td>${esc(appNiches(a))}</td><td>${esc(a.city)}</td><td>${esc(a.contact)}<br><a class="ltr small" href="tel:${esc(a.phone)}">${esc(a.phone)}</a></td><td class="n">${day(a.created_at)}</td><td>${miss === 1 ? "פריט אחד" : miss ? `${miss} פריטים` : 'כל המסמכים'}</td><td>${appTag(a)}</td><td><div class="acts"><button class="btn ${a.status === 'new' ? '' : 'g'} s" data-act="app" data-v="${a.id}">פתיחה</button></div></td></tr>`;
  }).join('')}</tbody></table></div>` : `<p class="empty">${S.apps.length ? 'אין בקשות שמתאימות לסינון.' : 'עוד אין בקשות. עסק שימלא את הטופס באתר יופיע כאן, ותקבלו התראה לטלפון.'}</p>`}</div>`;
}

/* ---------- one application ---------- */
const appRow = (k, v) => v ? `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>` : '';
const appBox = (t, body) => body ? `<fieldset><legend>${esc(t)}</legend>${body}</fieldset>` : '';
const appFile = (path, label) => path ? `<button type="button" class="btn g s" data-act="app-file" data-v="${esc(path)}">${esc(label)}</button>` : '';
const appPic = (path, alt) => path ? `<div><img data-path="${esc(path)}" alt="${esc(alt)}"></div>` : '';
const factRows = (facts, only) => Object.entries(facts || {}).map(([id, v]) => {
  const q = P.question(id);
  return q && only(id) ? appRow(he(q.t), esc(P.answer(q, v, 'he'))) : '';
}).join('');
const modeText = facts => facts?.[P.MODE.id] ? esc(P.answer(P.MODE, facts[P.MODE.id], 'he')) : '';
const introText = facts => typeof facts?.['intro.price'] === 'number' ? facts['intro.price'] ? `${facts['intro.price']} ₪` : 'בחינם' : '';
const amenityText = facts => (facts?.amenities || []).map(id => he(P.AMENITIES.find(x => x.id === id)?.t)).filter(Boolean).join(', ');
const isCover = id => P.COVER.some(q => q.id === id);
function factBoxes(facts) {
  const sets = [...new Set(Object.keys(facts || {}).map(id => id.split('.')[0]))].filter(s => P.SETS[s]);
  return sets.map(s => appBox(he(P.SET_NAMES[s]), `<dl>${factRows(facts, id => id.split('.')[0] === s && !isCover(id))}</dl>`)).join('')
    + appBox('ביטוח וכללים', `<dl>${factRows(facts, isCover)}</dl>`);
}
const appPrice = s => `₪${esc(s.price)}${s.kind === 'membership' || s.kind === 'online' ? ' לחודש' : ''}`;
function vApp(a) {
  const d = a.data, miss = P.missing(d), o = d.owner || {}, sign = d.declarations || {}, page = S.biz.find(b => b.id === a.business_id);
  const web = /^https?:\/\//.test(d.web || '') ? d.web : '';
  ask(`<form data-form="app" data-id="${a.id}"><div class="row"><h1>${esc(a.name)}</h1>${appTag(a)}</div>
    <p class="mute">${he(KIND_OF[a.kind])} · ${esc(appNiches(a))} · ${esc(a.city)} · <span class="ltr">${appNo(a)}</span> · נשלחה ב-${day(a.created_at)}${a.updated_at.slice(0, 16) !== a.created_at.slice(0, 16) ? `, עודכנה ב-${day(a.updated_at)}` : ''}</p>
    ${page ? `<p class="note">נפתח עמוד: <button type="button" class="lnk" data-act="biz-edit" data-v="${page.id}">${esc(page.name)}</button></p>` : ''}
    <section class="note stack"><strong>${miss.length ? 'מסמכים שעוד חסרים' : 'כל המסמכים אצלנו'}</strong>${miss.length ? `<ul>${miss.map(k => `<li>${he(P.MISSING[k])}</li>`).join('')}</ul>` : ''}<span>${page ? 'העמוד נפתח. ההודעה מזמינה את השותפים להיכנס ללוח הבקרה ולמלא את השאר.' : 'בודקים את הפרטים והמסמכים, ופותחים עמוד. אחר כך השותפים נכנסים ללוח הבקרה עם חשבון Google של המייל שמילאו, וממלאים:'}</span>${P.later(d).length ? `<span class="mute">${P.later(d).map(k => he(P.MISSING[k])).join(', ')}</span>` : ''}
      <label>הודעה לעסק, בשפה שבה מילאו (${LANGS[a.lang]})<textarea name="msg" dir="auto" rows="8" maxlength="2000">${esc(appText(a))}</textarea></label>
      <div class="row"><button type="button" class="btn s" data-act="app-wa">שליחה בוואטסאפ</button><button type="button" class="btn g s" data-act="app-mail">שליחה במייל</button><a class="btn g s" href="tel:${esc(a.phone)}">שיחה <span class="ltr">${esc(a.phone)}</span></a></div></section>
    ${appBox('העסק', `<dl>${appRow('שם', esc(d.name || a.name))}${appRow('מספר עוסק, חברה או עמותה', `<span class="ltr">${esc(d.reg)}</span>`)}${appRow('ותק', d.years ? `${esc(d.years)} שנים` : '')}${appRow('איך מתאמנים', modeText(d.facts))}${appRow('כתובת', esc([d.address, a.city].filter(Boolean).join(', ')))}${appRow('איפה מאמנים', esc(d.area))}${appRow('מייל', `<a class="ltr" href="mailto:${esc(a.email)}">${esc(a.email)}</a>`)}${appRow('אתר או אינסטגרם', web ? `<a class="ltr" href="${esc(web)}" target="_blank" rel="noopener noreferrer">${esc(web)}</a>` : d.web ? `<span class="ltr">${esc(d.web)}</span>` : '')}${appRow('שפות', esc((d.langs || []).map(l => LANGS[l]).filter(Boolean).join(', ')))}${appRow('עמותה', d.nonprofit ? 'כן, לפי מה שמילאו. בודקים את האישור לפני שמסמנים ״בלי עמלה״.' : '')}${appRow('על העסק', esc(d.about))}</dl>`)}
    ${appBox('בעל/ת העסק', `<div class="row">${o.photo ? `<div class="pics">${appPic(o.photo, o.name)}</div>` : ''}<div class="t"><strong>${esc(o.name)}</strong><br><span class="mute">${esc(o.role)}</span>${o.about ? `<p>${esc(o.about)}</p>` : ''}</div></div>${(d.certs || []).map(c => `<div class="row"><div class="t"><strong>${esc(c.name)}</strong> <span class="mute">${esc(c.by)}</span></div>${appFile(c.file, 'פתיחת התעודה')}</div>`).join('')}`)}
    ${d.kind === 'pt' || !(d.team || []).some(m => m?.name) ? '' : appBox(`הצוות, ${(d.team || []).filter(m => m?.name).length} מתוך ${+d.teamSize || 0}`, `<div class="list">${(d.team || []).filter(m => m?.name).map(m => `<div>${m.photo ? `<div class="pics">${appPic(m.photo, m.name)}</div>` : ''}<div class="t"><strong>${esc(m.name)}</strong><br><span class="small mute">${esc(m.role)}</span>${m.about ? `<br>${esc(m.about)}` : ''}</div>${m.cert ? appFile(m.cert, 'תעודה') : `<span class="small mute">${m.coach === false ? 'לא מאמנים' : 'בלי תעודה'}</span>`}</div>`).join('') || '<p class="mute">עוד לא מילאו פרופילים.</p>'}</div>`)}
    ${appBox('שירותים ומחירים', !(d.services || []).length ? '' : `${introText(d.facts) ? `<p>שיחת היכרות: <strong>${introText(d.facts)}</strong></p>` : ''}<div class="list">${(d.services || []).map(s => `<div><div class="t"><strong>${esc(s.name)}</strong><br><span class="small mute">${esc([SELLS[s.kind], s.min && `${s.min} דקות`, s.max && `עד ${s.max} משתתפים`, s.count && `${s.count} ${s.kind === 'pass' ? 'כניסות' : 'מפגשים'}`, s.months && `${s.months} חודשים`].filter(Boolean).join(' · '))}</span>${s.about ? `<br>${esc(s.about)}` : ''}</div><strong>${appPrice(s)}</strong></div>`).join('')}</div>`)}
    ${factBoxes(d.facts)}
    ${appBox('מה יש במקום', amenityText(d.facts) ? `<p>${esc(amenityText(d.facts))}</p>` : '')}
    ${appBox('הכללים של העסק', d.rules ? `<p style="white-space:pre-line">${esc(d.rules)}</p>` : '')}
    ${appBox('שעות פעילות', (d.hours || []).some(Boolean) ? `<dl>${DAYS.map((t, i) => appRow(t, d.hours[i] ? `<span class="ltr">${esc(d.hours[i][0])} – ${esc(d.hours[i][1])}</span>` : 'סגור')).join('')}</dl>` : '')}
    ${appBox('תמונות', (d.photos || []).length ? `<div class="pics">${d.photos.map((p, i) => appPic(p, `תמונה ${i + 1}`)).join('')}</div>` : '')}
    ${appBox('מסמכים', `<div class="list">${P.PAPERS.filter(x => (P.PAPERS_OF[d.kind] || []).includes(x.id) || (x.id === 'nonprofit' && d.nonprofit) || d.papers?.[x.id]?.file).map(x => `<div><div class="t"><strong>${he(x.t)}</strong></div>${appFile(d.papers?.[x.id]?.file, 'פתיחה') || '<span class="small mute">ישלחו אחר כך</span>'}</div>`).join('')}</div>`)}
    ${appBox('הצהרות', `<p class="small mute">אושרו וחתומות בשם <strong>${esc(sign.name)}</strong>, ${sign.at ? new Date(sign.at).toLocaleString('he-IL', { dateStyle: 'short', timeStyle: 'short' }) : ''}, נוסח ${esc(sign.version)}. גם תנאי השותפים אושרו.</p><ul class="small">${P.DECLARATIONS.filter(x => sign.items?.includes(x.id)).map(x => `<li>${he(x.t)}</li>`).join('')}</ul>`)}
    <fieldset><legend>רק לצוות</legend><div class="grid"><label>מצב<select name="status">${opts(APP_ST, a.status)}</select></label><label>הערות<input name="note" maxlength="2000" value="${esc(a.staff_note)}"></label></div></fieldset>
    <div class="foot">${isAdmin() ? `<button type="button" class="btn gbad" data-act="app-del" data-v="${a.id}">מחיקה</button>` : ''}<span class="sp"></span><p class="err" role="alert"></p><button type="button" class="btn g" data-act="close">סגירה</button><button class="btn g">שמירה</button>${page ? '' : `<button type="button" class="btn" data-act="app-page" data-v="${a.id}">פתיחת עמוד לעסק</button>`}</div></form>`);
  showAppPics();
}
/* the files are private: every picture gets an address that lasts ten minutes */
async function showAppPics() {
  const imgs = $$('#dlg img[data-path]'); if (!imgs.length) return;
  const { data } = await sb.storage.from('applications').createSignedUrls(imgs.map(i => i.dataset.path), 600);
  imgs.forEach(i => { const u = data?.find(x => x.path === i.dataset.path)?.signedUrl; if (u) i.src = u; });
}
const appNow = () => S.apps.find(a => a.id === $('#dlg form').dataset.id);
async function saveApp(row) {
  const a = appNow();
  if (!must(await sb.from('partner_applications').update(row).eq('id', a.id).select('id')).length) throw { code: '42501' };
  Object.assign(a, row);
}
async function appSend(how) { // the message opens ready in WhatsApp or in the mail app, and a person presses send
  const a = appNow(), text = $('#dlg [name=msg]').value.trim();
  if (how === 'wa') open(`https://wa.me/972${a.phone.slice(1)}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  else location.href = `mailto:${encodeURIComponent(a.email)}?subject=${encodeURIComponent((APP_MSG[a.lang] || APP_MSG.he)[6])}&body=${encodeURIComponent(text)}`;
  if (a.status !== 'new') return;
  const status = P.missing(a.data).length ? 'missing' : 'contacted';
  await saveApp({ status }); $('#dlg [name=status]').value = status; draw();
}

/* ---------- from an application to a page ----------
   Fills the usual form. Nothing is saved until our staff look at it and press save. */
async function appPage(id) {
  const a = S.apps.find(x => x.id === id), d = a.data, lost = [];
  const get = async path => { const { data, error } = await sb.storage.from('applications').download(path); if (error) { console.warn(error); lost.push(path); return null; } return data; };
  const pic = async path => { const blob = path && await get(path); return blob ? { blob, src: URL.createObjectURL(blob) } : undefined; };
  toast('מעתיקים את הפרטים והקבצים…');
  openBiz();
  const paper = async (kind, member, name, path) => { const file = path && await get(path); return file && { id: crypto.randomUUID(), kind, member, name: (name || PAPERS[kind] || 'תעודת מאמן/ת').slice(0, 120), shown: false, verified_at: null, file }; };
  const o = d.owner || {}, team = [], certs = [], cats = P.sportsOf(d.niches || []);
  if (d.kind !== 'pt') team.push({ id: crypto.randomUUID(), name: o.name, role: o.role || 'בעלים', about: o.about || null, photo: null, coach: false, file: await pic(o.photo) });
  for (const m of (d.team || []).filter(m => m?.name && m.role)) {
    const x = { id: crypto.randomUUID(), name: m.name, role: m.role, about: m.about || null, photo: null, coach: m.coach !== false, file: await pic(m.photo) };
    team.push(x); if (m.cert) certs.push(await paper('coach', x.id, '', m.cert));
  }
  for (const c of d.certs || []) certs.push(await paper('coach', null, [c.name, c.by].filter(Boolean).join(', '), c.file));
  for (const [k, v] of Object.entries(d.papers || {})) if (v?.file) certs.push(await paper(k, null, '', v.file));
  const files = (await Promise.all([...(d.photos || []), ...(d.kind === 'pt' && o.photo ? [o.photo] : [])].slice(0, MAX_PICS).map(pic))).filter(Boolean);
  Object.assign(D, {
    app: a.id, name: a.name, kind: a.kind, cats: cats.length ? cats : ['other'], city: a.city, address: d.address || '', bio: (d.about || (d.kind === 'pt' && o.about) || '').slice(0, 1000), langs: d.langs?.length ? d.langs : ['he'],
    open_hours: d.hours?.length === 7 ? d.hours : Array(7).fill(null), files, team: team.slice(0, MAX_TEAM), certificates: certs.filter(Boolean), phone: a.phone, notes: `בקשה ${appNo(a)}`,
    niches: d.niches || [], facts: d.facts || {}, house_rules: d.rules || '', nonprofit_claimed: !!d.nonprofit, nonprofit: false, email: a.email, owner_name: a.contact, reg_no: d.reg || '',
    listings: (d.services || []).map(s => ({ ...newSell(), kind: s.kind, name: s.name, price_agorot: agorot(s.price), about: s.about || null, minutes: s.kind === 'online' ? null : +s.min || 60, group_size: +s.max || null, sessions: +s.count || null, months: ['pass', 'course'].includes(s.kind) ? +s.months || null : null, mode: s.kind === 'online' ? 'online' : 'place' })),
  });
  vBizForm(); $('#dlg').scrollTop = 0;
  toast(lost.length ? `${lost.length} קבצים לא נפתחו. בדקו בבקשה המקורית.` : 'הפרטים הועתקו. עברו עליהם ולחצו על שמירה.');
}

const APP_ACTIONS = {
  app: v => vApp(S.apps.find(a => a.id === v)), ast: v => { S.ast = v; draw(); },
  'app-wa': () => appSend('wa'), 'app-mail': () => appSend('mail'), 'app-page': appPage,
  'app-file': async v => { const w = open('', '_blank'); try { w.location = must(await sb.storage.from('applications').createSignedUrl(v, 300)).signedUrl; } catch (e) { w?.close(); throw e; } },
  'app-del': v => { const a = S.apps.find(x => x.id === v); sure('למחוק את הבקשה?', `הבקשה של <strong>${esc(a.name)}</strong> תימחק עם כל התמונות, המסמכים וההצהרות החתומות. אי אפשר לבטל.${a.business_id ? '<br><br><strong>שימו לב:</strong> העמוד שנפתח נשאר, אבל ההצהרות שנחתמו באתר נשמרות רק כאן.' : ''}`, 'app', v, 'מחיקה לצמיתות'); },
};
async function deleteApp(id) {
  const a = S.apps.find(x => x.id === id), { data } = await sb.storage.from('applications').list(a.draft, { limit: 200 });
  if (!must(await sb.from('partner_applications').delete().eq('id', id).select('id')).length) throw { code: '42501' };
  if (data?.length) await sb.storage.from('applications').remove(data.map(f => `${a.draft}/${f.name}`));
  closeDlg(); await reload('הבקשה נמחקה.');
}
