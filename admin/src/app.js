'use strict';
/* Founders' dashboard. What each role may do is enforced by the database; the screens only follow it. */
const URL_ = 'https://rbnjexnzefwlpkawwstj.supabase.co';
const KEY = 'sb_publishable_2FLrQsImwwWhf4LYkxTXww_CDiNnX_x'; // public by design
const sb = supabase.createClient(URL_, KEY, { auth: { flowType: 'pkce' } });

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const SPORTS = { gym: 'חדר כושר', crossfit: 'קרוספיט', pilates: 'פילאטיס', yoga: 'יוגה', spinning: 'ספינינג ורכיבה', swim: 'שחייה', run: 'ריצה', tri: 'טריאתלון', pt: 'אימון אישי', combat: 'אגרוף ואומנויות לחימה', dance: 'ריקוד', surf: 'גלישה', racket: 'טניס ופאדל', other: 'ספורט אחר' };
const KINDS = { gym: 'חדר כושר', studio: 'עסק עם סטודיו', pt: 'מאמן/ת אישי/ת', group: 'אקדמיה או קבוצת אימון', center: 'מרכז ספורט' };
const LANGS = { he: 'עברית', ar: 'العربية', ru: 'Русский', en: 'English' };
const SELLS = { session: 'אימון בודד', pass: 'כרטיסייה', membership: 'מנוי חודשי', course: 'קורס', online: 'ליווי אונליין' };
const ROLES = { owner: 'מייסד/ת', admin: 'מנהל/ת', editor: 'עורך/ת' };
const ROLE_NOTE = { owner: 'גישה להכול, כולל ניהול הצוות', admin: 'עסקים, מתאמנים והכנסות', editor: 'עסקים ומתאמנים בלבד' };
const DAYS = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
const MODES = { place: 'פנים אל פנים', online: 'אונליין', both: 'פנים אל פנים או אונליין' };
const PAPERS = { registration: 'רישום העסק', licence: 'רישיון עסק', insurance: 'ביטוח', nonprofit: 'אישור עמותה', other: 'אישור נוסף' };
const PAPER_NOTE = { registration: 'תעודת עוסק, או תעודת התאגדות של חברה או עמותה', licence: 'הרישיון מהעירייה או מהמועצה, עם אישורי הבטיחות', insurance: 'אישור ביטוח בתוקף שמכסה את המתאמנים', nonprofit: 'אישור ניהול תקין או תעודת עמותה. נדרש רק כדי לא לגבות עמלה', other: 'לא חובה. למשל אישור כיבוי אש, או אישור משרד הבריאות לבריכה' };
const MAX_PICS = 6, MAX_TEAM = 20;
const VAT = 0.18;

const ICON = {
  home: 'M3 11l9-8 9 8M5 9.5V21h14V9.5M10 21v-6h4v6', biz: 'M4 9v12h16V9M2 9l2-6h16l2 6M2 9a3.3 3.3 0 0 0 6.7 0 3.3 3.3 0 0 0 6.6 0A3.3 3.3 0 0 0 22 9M10 21v-6h4v6',
  people: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M16 3.2a4 4 0 0 1 0 7.6M22 21v-1a6 6 0 0 0-4-5.6',
  books: 'M4 6h16v15H4zM4 11h16M8 3v5M16 3v5', news: 'M4 10v4h4l8 5V5L8 10zM19 9.5a4 4 0 0 1 0 5',
  apps: 'M7 3h10v18H7zM10 8h4M10 12h4M10 16h2', signups: 'M4 5h16v14H4zM4 7l8 6 8-6', down: 'M12 4v11M7 11l5 5 5-5M5 20h14',
  money: 'M3 6h18v13H3zM3 10h18M7 15h4', team: 'M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6zM9 12l2 2 4-4', plus: 'M12 5v14M5 12h14', out: 'M10 4H5v16h5M15 8l4 4-4 4M19 12H9', key: 'M8 19a4 4 0 1 0 0-8 4 4 0 0 0 0 8M11 12l9-9M16 7l3 3', refresh: 'M20 11a8 8 0 1 0-2 6M20 5v6h-6',
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[n]}"/></svg>`;

/* ---------- state ---------- */
const S = { me: null, tab: 'home', biz: [], contacts: {}, people: [], accounts: {}, signups: [], apps: [], books: [], sales: [], rates: {}, team: [], reviews: [], aq: '', ast: 'open', q: '', st: 'all', kind: '', cat: '', city: '', gq: '', pq: '', pcity: '', psport: '', per: 'month', sbiz: '' };
const isOwner = () => S.me?.staff_role === 'owner';
const isAdmin = () => ['owner', 'admin'].includes(S.me?.staff_role);

/* ---------- small helpers ---------- */
const nis = a => '₪' + (a / 100).toLocaleString('he-IL', { minimumFractionDigits: a % 100 ? 2 : 0, maximumFractionDigits: 2 });
const day = d => new Date(d).toLocaleDateString('he-IL', { day: 'numeric', month: 'numeric', year: 'numeric' });
const isoDay = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const nameOf = p => p.full_name || [p.first_name, p.last_name].filter(Boolean).join(' ') || '';
const initials = n => String(n || '?').trim().split(/\s+/).slice(0, 2).map(w => [...w][0]).join('').toUpperCase();
const opts = (o, cur, first) => (first !== undefined ? `<option value="">${first}</option>` : '') + Object.entries(o).map(([k, v]) => `<option value="${esc(k)}" ${k === cur ? 'selected' : ''}>${esc(v)}</option>`).join('');
const same = l => Object.fromEntries([...new Set(l.filter(Boolean))].sort((a, b) => a.localeCompare(b, 'he')).map(x => [x, x]));
const agorot = v => Math.round(parseFloat(v) * 100);
const intOr = v => (v === '' || v == null ? null : parseInt(v, 10));
let toastT;
function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 3500); }
function ask(html, small) { const d = $('#dlg'); d.className = small ? 's' : ''; d.innerHTML = html; if (!d.open) d.showModal(); d.scrollTop = 0; }
const closeDlg = () => { const d = $('#dlg'); if (d.open) d.close(); d.innerHTML = ''; };
const why = e => {
  const m = e?.message || '';
  if (/Invalid login/i.test(m)) return 'המייל או הסיסמה לא נכונים.';
  if (/fetch|network/i.test(m)) return 'אין חיבור לשרת. בדקו את האינטרנט ונסו שוב.';
  if (e?.code === 'same_password') return 'הסיסמה החדשה זהה לקודמת. בחרו סיסמה אחרת.';
  if (e?.code === 'weak_password') return 'הסיסמה חלשה מדי. בחרו סיסמה ארוכה יותר.';
  if (e?.code === 'reauthentication_needed') return 'עבר זמן מאז הכניסה. צאו, היכנסו שוב ונסו מחדש.';
  if (/papers_missing/.test(m)) return 'אי אפשר לפרסם: חסרות תעודות או מסמכים של העסק.';
  if (/too_many_files/.test(m)) return 'יש לעסק יותר מדי קבצים. הסירו קבצים ישנים ונסו שוב.';
  if (/missing_details/.test(m)) return 'כתבו לשותף מה צריך לתקן.';
  if (/too_late/.test(m)) return 'עבר הזמן לענות, או שהלקוח ביטל. רעננו את הדף.';
  if (/too_soon/.test(m)) return 'המועד קרוב מדי או שכבר עבר.';
  if (/bad_time/.test(m)) return 'אפשר לקבוע עד 60 יום קדימה.';
  if (/arrived/.test(m)) return 'הלקוח כבר הגיע, אי אפשר לבטל.';
  if (e?.code === '42501' || /not_allowed/.test(m)) return 'אין לכם הרשאה לפעולה הזאת.';
  return 'הפעולה לא הצליחה. נסו שוב.';
};

/* ---------- loading ---------- */
async function all(table, cols, order) {
  const out = [];
  for (let from = 0; ; from += 1000) { // the server returns at most 1,000 rows at a time
    const { data, error } = await sb.from(table).select(cols).order(order, { ascending: false }).order(table === 'business_contacts' ? 'business_id' : table === 'commission_rates' ? 'kind' : 'id').range(from, from + 999);
    if (error) throw error;
    out.push(...data);
    if (data.length < 1000) return out;
  }
}
async function load() {
  const [biz, contacts, people, rates, signups, reviews, sales, apps, books, launch] = await Promise.all([
    all('businesses', '*, listings(*), certificates(*)', 'created_at'),
    all('business_contacts', '*', 'business_id'),
    all('profiles', 'id, email, full_name, first_name, last_name, phone, city, sports, staff_role, active, created_at, deletion_requested_at', 'created_at'),
    all('commission_rates', '*', 'kind'),
    all('launch_signups', '*', 'created_at'),
    all('reviews', '*', 'created_at'),
    isAdmin() ? all('sales', '*', 'sold_on') : [],
    all('partner_applications', '*', 'created_at'),
    sb.rpc('load_bookings', { p_side: 's' }).then(must),
    sb.from('app_launch').select('launched_at').single().then(must),
  ]);
  biz.forEach(b => b.listings.sort((x, y) => x.created_at.localeCompare(y.created_at)));
  S.biz = biz; S.sales = sales; S.reviews = reviews; S.apps = apps; S.books = books; S.launchedAt = launch?.launched_at || null;
  S.signups = signups.filter(p => !p.email.endsWith('@example.com')); // our own test of the form
  S.contacts = Object.fromEntries(contacts.map(c => [c.business_id, c]));
  S.rates = Object.fromEntries(rates.map(r => [r.kind, r]));
  S.team = people.filter(p => p.staff_role);
  S.accounts = Object.fromEntries(people.map(p => [p.id, p]));
  // the same email can be a partner and a trainee; only trainees fill in a city
  const owners = new Set(biz.map(b => b.owner_id).filter(Boolean));
  S.people = people.filter(p => !p.staff_role && (!owners.has(p.id) || p.city) && !/@fitdar\.test$/.test(p.email || '')); // .test = our own test sign-ins
}
async function reload(msg) { try { await load(); draw(); if (msg) toast(msg); } catch (e) { console.warn(e); toast(why(e)); } }

/* ---------- sign-in ---------- */
const logo = '<img class="logo" src="logo.svg" alt="Fitdar">';
function vLogin(err = '', mail = '') {
  $('#app').innerHTML = `<div class="auth"><form data-form="login">${logo}<h1>כניסה לניהול</h1>
    <label>מייל<input name="email" type="email" dir="ltr" autocomplete="username" required value="${esc(mail)}"></label>
    <label>סיסמה<input name="password" type="password" dir="ltr" autocomplete="current-password" required></label>
    <p class="err" role="alert">${esc(err)}</p><button class="btn">כניסה</button>
    <div class="or">או</div><button type="button" class="btn g" data-act="google">כניסה עם Google</button>
    <p class="small mute">שכחתם סיסמה? היכנסו עם Google, או בקשו מהמייסד/ת השני/ה סיסמה חדשה מתוך מסך הצוות.</p></form></div>`;
}
function vDenied(mail) {
  $('#app').innerHTML = `<div class="auth"><div class="box">${logo}<h1>אין לחשבון הזה גישה</h1><p>נכנסתם עם <span class="ltr">${esc(mail)}</span>. האזור הזה פתוח רק לצוות Fitdar.</p><button class="btn" data-act="logout">כניסה עם חשבון אחר</button></div></div>`;
}
const pwFields = `<label>סיסמה חדשה<input name="p1" type="password" dir="ltr" autocomplete="new-password" minlength="10" required></label>
  <label>שוב, לאימות<input name="p2" type="password" dir="ltr" autocomplete="new-password" minlength="10" required></label><p class="small mute">לפחות 10 תווים.</p><p class="err" role="alert"></p>`;
function vFirst() {
  $('#app').innerHTML = `<div class="auth"><form data-form="password">${logo}<h1>בוחרים סיסמה אישית</h1><p class="mute">נכנסתם עם סיסמה זמנית. מעכשיו תשתמשו בסיסמה שתבחרו כאן.</p>${pwFields}<button class="btn">שמירה וכניסה</button></form></div>`;
}
let started = false;
async function start() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) { started = false; S.me = null; return vLogin(); }
  if (started) return;
  started = true;
  try {
    const { data, error } = await sb.from('profiles').select('*').eq('id', session.user.id).single();
    if (error) throw error;
    if (!data.staff_role || !data.active) { started = false; return vDenied(session.user.email); }
    S.me = data;
    if (session.user.user_metadata.must_change) return vFirst();
    await load(); draw();
  } catch (e) {
    console.warn(e); started = false;
    $('#app').innerHTML = `<div class="auth"><div class="box">${logo}<p class="err">${why(e)}</p><button class="btn" data-act="retry">ניסיון נוסף</button></div></div>`;
  }
}

/* ---------- frame ---------- */
const TABS = () => [['home', 'סקירה'], ['apps', 'בקשות'], ['biz', 'עסקים'], ['books', 'הזמנות'], ['people', 'מתאמנים'], ['signups', 'נרשמים'], ...(isAdmin() ? [['money', 'הכנסות'], ['news', 'חדשות']] : []), ['team', 'צוות']];
function draw() {
  const tabs = TABS(); if (!tabs.some(([k]) => k === S.tab)) S.tab = 'home';
  const wait = { biz: S.biz.filter(b => sent(b) || unchecked(b)).length, apps: S.apps.filter(a => a.status === 'new').length, books: S.books.filter(asking).length }, focus = document.activeElement?.dataset?.f, y = scrollY;
  $('#app').innerHTML = `<div class="shell"><aside class="side">${logo}
    <nav class="nav" aria-label="ראשי" style="--n:${tabs.length}">${tabs.map(([k, t]) => `<button data-act="tab" data-v="${k}" ${S.tab === k ? 'aria-current="page"' : ''}>${ic(k)}${t}${wait[k] ? `<b title="${{ apps: 'בקשות חדשות', books: 'מחכות לתשובה' }[k] || 'ממתינים לאישור'}">${wait[k]}</b>` : ''}</button>`).join('')}</nav>
    <div class="me"><div class="row who"><span class="av">${esc(initials(nameOf(S.me) || S.me.email))}</span><div><strong>${esc(nameOf(S.me) || S.me.email)}</strong><span class="small mute">${ROLES[S.me.staff_role]}</span></div></div>
    <div class="row"><button class="btn g s" data-act="pw">${ic('key')}סיסמה</button><button class="btn g s" data-act="logout">${ic('out')}יציאה</button></div></div></aside>
    <main>${{ home: vHome, apps: vApps, biz: vBiz, books: vBookings, news: vNews, people: vPeople, signups: vSignups, money: vMoney, team: vTeam }[S.tab]()}</main></div>`;
  if (focus) { const e = $(`[data-f="${focus}"]`); if (e) { e.focus(); if (e.type === 'search') e.setSelectionRange(e.value.length, e.value.length); } }
  scrollTo(0, y);
}
const head = (t, extra = '') => `<div class="head"><h1>${t}</h1><button class="btn g" data-act="refresh" aria-label="רענון">${ic('refresh')}</button>${extra}</div>`;
const addBiz = `<button class="btn" data-act="biz-new">${ic('plus')}הוספת עסק</button>`;
const sent = b => !b.published && !!b.submitted_at;
const unchecked = b => b.published && b.certificates.some(c => !c.verified_at); // a page already in the app with files we have not looked at
/* what the database asks for before a page may be published, in words; the same rules as papers_missing() */
function lacking(b) {
  const has = f => b.certificates.some(f), coaches = (b.team || []).filter(m => m.coach !== false), out = [];
  if (!b.kind) out.push('סוג העסק');
  if (b.kind === 'pt' && !has(c => c.kind === 'coach' && !c.member)) out.push('תעודת מאמן/ת');
  if (['studio', 'group'].includes(b.kind) && !coaches.length) out.push('פרופיל של מאמן/ת אחד/ת לפחות, עם תעודה');
  for (const m of coaches) if (!has(c => c.member === m.id)) out.push(`תעודה של ${m.name || 'מאמן/ת בלי שם'}`);
  if (['gym', 'center'].includes(b.kind)) for (const k of ['registration', 'licence', 'insurance']) if (!has(c => c.kind === k)) out.push(PAPERS[k]);
  return out;
}
/* what trainees need to see on a page; it is filled in by the partner after the account is open, so it is checked only before publishing */
const POLICY = ['pol.cancel', 'pol.late']; // every business sets its own cancellation terms
const vPolicy = k => { const q = FITDAR_PARTNER.question(k); return `<label>${esc(FITDAR_PARTNER.say(q.t, 'he'))}<select name="${k}"><option value="">עוד לא נקבע</option>${q.options.map(o => `<option value="${o.id}" ${D.facts?.[k] === o.id ? 'selected' : ''}>${esc(FITDAR_PARTNER.say(o.t, 'he'))}</option>`).join('')}</select></label>`; };
const empty = b => [!b.listings.length && 'שירותים ומחירים', !(b.open_hours || []).some(Boolean) && 'שעות פעילות', (b.photos || []).length + (b.files || []).length < 3 && '3 תמונות', (b.bio || '').trim().length < 20 && 'כמה מילים על העסק', !POLICY.every(k => b.facts?.[k]) && 'תנאי הביטול של העסק'].filter(Boolean);
const unready = b => [...lacking(b), ...empty(b)];
const docs = b => unchecked(b) || (b.published && lacking(b).length > 0);
const status = b => b.published ? '<span class="tag on">באפליקציה</span>' : sent(b) ? '<span class="tag wait">מחכה לאישור</span>' : `<span class="tag">${b.review_note ? 'הוחזר לתיקון' : b.owner_id ? 'השותף עוד ממלא' : 'טיוטה'}</span>`;
const sportsOf = b => (b.cats?.length ? b.cats : [b.cat]).map(c => SPORTS[c] || c).join(', ');

/* one series, so the title names it and there is no legend */
function bars(rows, fmt, label) {
  const W = 640, H = 180, base = 150, step = W / rows.length, bw = Math.min(34, step - 6), max = Math.max(...rows.map(r => r.v), 1);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}" direction="ltr"><line x1="0" x2="${W}" y1="${base}" y2="${base}" stroke="#E2E5E9"/>${rows.map((r, i) => {
    const x = i * step + (step - bw) / 2, h = r.v / max * 122, rr = Math.min(4, h), top = base - h;
    return `<g tabindex="0" data-tip="${esc(r.t + ': ' + fmt(r.v))}"><rect class="hit" x="${i * step}" y="0" width="${step}" height="${H}"/>${r.v ? `<path class="mark" fill="#2B5CFF" d="M${x} ${base}V${top + rr}q0 ${-rr} ${rr} ${-rr}h${bw - 2 * rr}q${rr} 0 ${rr} ${rr}V${base}z"/>` : ''}${r.v === max && r.v ? `<text x="${x + bw / 2}" y="${top - 7}" text-anchor="middle">${esc(fmt(r.v))}</text>` : ''}<text x="${x + bw / 2}" y="170" text-anchor="middle">${esc(r.l)}</text></g>`;
  }).join('')}</svg>`;
}

/* ---------- overview ---------- */
/* The day the app is in the App Store starts everybody's 3 months without commission. Founders only, once. */
const vLaunch = () => !isOwner() ? '' : S.launchedAt ? `<p class="small mute">האפליקציה ב-App Store מ-${day(S.launchedAt)}. מאז נספרים 3 החודשים בלי עמלה של כל עסק.</p>`
  : `<section class="card"><h2>יום ההשקה ב-App Store</h2><p>3 החודשים בלי עמלה עוד לא התחילו לאף עסק. לוחצים כאן פעם אחת, ביום שבו האפליקציה זמינה להורדה ב-App Store, והספירה מתחילה.</p><button class="btn" data-act="launch">האפליקציה ב-App Store</button></section>`;
function vHome() {
  const live = S.biz.filter(b => b.published), wait = S.biz.filter(sent), paper = S.biz.filter(docs), week = Date.now() - 7 * 864e5;
  const fresh = S.people.filter(p => new Date(p.created_at) > week).length, m = isoDay().slice(0, 7);
  const inc = S.sales.filter(s => s.sold_on.startsWith(m)).reduce((t, s) => t + s.commission_agorot, 0);
  const weeks = Array.from({ length: 12 }, (_, i) => { const to = Date.now() - (11 - i) * 7 * 864e5, from = to - 7 * 864e5; const d = new Date(from + 864e5);
    return { l: `${d.getDate()}.${d.getMonth() + 1}`, t: `שבוע מ-${d.getDate()}.${d.getMonth() + 1}`, v: S.people.filter(p => { const c = +new Date(p.created_at); return c > from && c <= to; }).length }; });
  const last = [...S.biz.map(b => ({ at: b.created_at, t: b.name, s: 'עסק חדש, ' + b.city, b })), ...S.people.map(p => ({ at: p.created_at, t: nameOf(p) || p.email || 'ללא שם', s: 'הצטרפות לאפליקציה' }))].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 6);
  return `${head(`שלום${S.me.first_name || S.me.full_name ? ' ' + esc(S.me.first_name || S.me.full_name.split(' ')[0]) : ''}`, addBiz)}<div class="stack">
    <div class="kpis"><button class="kpi ${S.apps.some(a => a.status === 'new') ? 'hot' : ''}" data-act="tab" data-v="apps"><b>${S.apps.filter(appOpen).length}</b><span>בקשות הצטרפות לטיפול</span></button><button class="kpi" data-act="go-biz" data-v="live"><b>${live.length}</b><span>עסקים באפליקציה</span></button>
      <button class="kpi ${wait.length ? 'hot' : ''}" data-act="go-biz" data-v="wait"><b>${wait.length}</b><span>עסקים שמחכים לאישור</span></button>
      <button class="kpi ${paper.length ? 'hot' : ''}" data-act="go-biz" data-v="docs"><b>${paper.length}</b><span>עסקים באפליקציה עם מסמכים לבדיקה או חסרים</span></button>
      <button class="kpi" data-act="tab" data-v="people"><b>${S.people.length}</b><span>מתאמנים רשומים</span></button>
      <button class="kpi" data-act="tab" data-v="signups"><b>${S.signups.length}</b><span>נרשמו מוקדם באתר</span></button>
      <div class="kpi"><b>${fresh}</b><span>מתאמנים חדשים בשבוע האחרון</span></div>
      ${isAdmin() ? `<button class="kpi" data-act="tab" data-v="money"><b>${nis(inc)}</b><span>העמלות שלנו החודש, לפני מע״מ</span></button>` : ''}</div>
    <div class="two"><section class="card"><h2>עסקים שמחכים לכם</h2>${wait.length ? `<div class="list">${wait.slice(0, 6).map(b => `<div><div class="t"><strong>${esc(b.name)}</strong><br><span class="small mute">${esc(sportsOf(b))}, ${esc(b.city)}</span></div>${status(b)}<button class="btn g s" data-act="biz-edit" data-v="${b.id}">בדיקה</button></div>`).join('')}</div>` : '<p class="empty">אין עסקים שמחכים לאישור.</p>'}</section>
    <section class="card"><h2>מה חדש</h2>${last.length ? `<div class="list">${last.map(x => `<div><div class="t"><strong>${esc(x.t)}</strong><br><span class="small mute">${esc(x.s)}</span></div><span class="small mute">${day(x.at)}</span></div>`).join('')}</div>` : '<p class="empty">כשיצטרפו עסקים ומתאמנים, תראו אותם כאן.</p>'}</section></div>
    <section class="card"><h2>מתאמנים חדשים לפי שבוע</h2>${S.people.length ? bars(weeks, v => v.toLocaleString('he-IL'), 'מתאמנים חדשים בכל שבוע, 12 שבועות אחרונים') : '<p class="empty">עוד אין מתאמנים רשומים באפליקציה.</p>'}</section>${vLaunch()}</div>`;
}

/* ---------- businesses ---------- */
function bizRows() {
  const q = S.q.trim().toLowerCase();
  return S.biz.filter(b => (S.st === 'all' || { live: b.published, wait: sent(b), rest: !b.published && !sent(b), solo: !b.owner_id, docs: docs(b) }[S.st]) && (!S.kind || b.kind === S.kind) && (!S.cat || b.cats.includes(S.cat)) && (!S.city || b.city === S.city) && (!q || [b.name, b.city, b.address, S.contacts[b.id]?.phone, S.accounts[b.owner_id]?.email].join(' ').toLowerCase().includes(q)));
}
const priceOf = b => { const p = b.listings.map(l => l.price_agorot); return p.length ? (p.length > 1 ? 'מ-' : '') + nis(Math.min(...p)) : '<span class="mute">אין</span>'; };
const accountCell = b => b.owner_id ? `${esc(accountName(b.owner_id))}<br><button class="lnk" data-act="link" data-v="${b.id}">ניהול החיבור</button>` : `<button class="btn g s" data-act="link" data-v="${b.id}">חיבור חשבון</button>`;
function vBiz() {
  const rows = bizRows(), n = f => S.biz.filter(f).length;
  return `${head('עסקים', addBiz)}<div class="bar"><div class="seg">${[['all', 'הכול', S.biz.length], ['wait', 'מחכים לאישור', n(sent)], ['docs', 'מסמכים לטיפול', n(docs)], ['live', 'באפליקציה', n(b => b.published)], ['rest', 'עוד לא נשלחו', n(b => !b.published && !sent(b))], ['solo', 'בלי חשבון שותף', n(b => !b.owner_id)]].map(([k, t, c]) => `<button data-act="st" data-v="${k}" aria-pressed="${S.st === k}">${t} ${c}</button>`).join('')}</div>
    <input type="search" data-f="q" placeholder="חיפוש לפי שם, עיר או טלפון" aria-label="חיפוש עסק" value="${esc(S.q)}">
    <select data-f="kind" aria-label="סוג עסק">${opts(KINDS, S.kind, 'כל סוגי העסקים')}</select><select data-f="cat" aria-label="ענף">${opts(SPORTS, S.cat, 'כל הענפים')}</select><select data-f="city" aria-label="עיר">${opts(same(S.biz.map(b => b.city)), S.city, 'כל הערים')}</select></div>
  <div class="card">${rows.length ? `<div class="scroll"><table><thead><tr><th>עסק</th><th>ענף</th><th>עיר</th><th>טלפון</th><th>מחיר</th><th>חשבון השותף</th><th>מצב</th><th><span hidden>פעולות</span></th></tr></thead><tbody>${rows.map(b => `<tr><td><strong>${esc(b.name)}</strong><br><span class="small mute">${esc(KINDS[b.kind] || 'סוג לא צוין')}</span></td><td>${esc(sportsOf(b))}</td><td>${esc(b.city)}${b.lat == null ? '<br><span class="small mute">לא על המפה</span>' : ''}</td><td class="n"><span class="ltr">${esc(S.contacts[b.id]?.phone || '')}</span></td><td class="n">${priceOf(b)}</td><td>${accountCell(b)}</td><td>${status(b)}${docs(b) ? `<br><span class="small mute">${unchecked(b) ? 'יש מסמכים לבדיקה' : 'חסרים מסמכים'}</span>` : ''}</td>
    <td><div class="acts">${sent(b) ? '' : `<button class="btn g s" data-act="pub" data-v="${b.id}">${b.published ? 'הסתרה' : 'פרסום'}</button>`}<button class="btn ${sent(b) ? '' : 'g'} s" data-act="biz-edit" data-v="${b.id}">${sent(b) ? 'בדיקה ואישור' : 'עריכה'}</button>${isAdmin() ? `<button class="btn gbad s" data-act="biz-del" data-v="${b.id}">מחיקה</button>` : ''}</div></td></tr>`).join('')}</tbody></table></div>` : `<div class="empty">${S.biz.length ? 'אין עסקים שמתאימים לסינון.<button class="btn g s" data-act="clear">ניקוי הסינון</button>' : 'עוד אין עסקים. הוסיפו את הראשון, והוא יופיע באפליקציה אחרי שתעלו את המסמכים ותפרסמו.' + addBiz}</div>`}</div>`;
}

let D = null; // the business being edited
const newSell = () => ({ id: null, kind: 'session', name: '', price_agorot: null, sessions: null, months: null, group_size: null, trial_agorot: null, minutes: 60, times: [], platform: null, mode: 'place', photo: null, about: null, includes: [] });
function openBiz(b) {
  D = b ? { ...structuredClone(b), phone: S.contacts[b.id]?.phone || '', notes: S.contacts[b.id]?.notes || '', email: S.contacts[b.id]?.email || '', owner_name: S.contacts[b.id]?.owner_name || '', reg_no: S.contacts[b.id]?.reg_no || '' } : { id: null, name: '', kind: 'studio', cats: ['gym'], city: '', address: '', bio: '', langs: ['he'], open_hours: null, photos: [], team: [], published: false, listings: [], certificates: [], niches: [], facts: {}, house_rules: '', nonprofit: false, nonprofit_claimed: false, phone: '', notes: '', email: '', owner_name: '', reg_no: '', lat: null, lng: null };
  D.open_hours ??= Array(7).fill(null); D.photos ??= []; D.team ??= []; D.files = []; D.gone = [];
  for (const m of D.team) { m.id ??= crypto.randomUUID(); m.coach ??= true; } D.known = D.city;
  vBizForm();
}
const num = (l, n, v, extra = '') => `<label>${l}<input type="number" inputmode="decimal" min="1" name="${n}" value="${v ?? ''}" ${extra}></label>`;
const vSell = (l, i) => `<div class="svc" data-i="${i}"><div class="grid"><label>מה מוכרים<select name="l_kind" data-f="lkind">${opts(SELLS, l.kind)}</select></label><label>שם<input name="l_name" maxlength="120" required value="${esc(l.name)}" placeholder="למשל: פילאטיס מכשירים"></label>${num({ session: 'מחיר בשקלים', pass: 'מחיר הכרטיסייה', membership: 'מחיר לחודש', course: 'מחיר הקורס כולו', online: 'מחיר לחודש' }[l.kind], 'l_price', l.price_agorot ? l.price_agorot / 100 : '', 'step="0.01" required')}
    ${['pass', 'course'].includes(l.kind) ? num(l.kind === 'pass' ? 'כמה כניסות' : 'כמה מפגשים', 'l_sessions', l.sessions, 'required') : ''}${l.kind === 'course' ? num('כמה חודשים', 'l_months', l.months, 'required') + num('מחיר אימון ניסיון (לא חובה)', 'l_trial', l.trial_agorot ? l.trial_agorot / 100 : '', 'step="0.01"') : l.kind === 'pass' ? num('לכמה חודשים בתוקף (לא חובה)', 'l_months', l.months) : ''}
    ${l.kind === 'online' ? `<label>באיזו אפליקציה (לא חובה)<input name="l_platform" maxlength="60" value="${esc(l.platform)}"></label>` : num('אורך בדקות', 'l_minutes', l.minutes, 'min="5" max="600"') + num('עד כמה משתתפים', 'l_group', l.group_size) + `<label>איך זה קורה<select name="l_mode">${opts(MODES, l.mode)}</select></label>`}</div>
    <label>מה מחכה למתאמנים? מופיע בעמוד של השירות<textarea name="l_about" maxlength="1000" placeholder="מה עושים, למי זה מתאים ומה כדאי להביא">${esc(l.about)}</textarea></label>
    <label>מה כלול? כל דבר בשורה חדשה<textarea name="l_includes" maxlength="1000" placeholder="ציוד, מגבת, תוכנית אישית">${esc((l.includes || []).join('\n'))}</textarea></label>
    ${['session', 'course'].includes(l.kind) ? `<div class="chips"><span class="small mute">שעות קבועות בשבוע:</span>${l.times.map((t, j) => `<span class="tag">${DAYS[t.day]} ${esc(t.at)}<button type="button" data-act="time-del" data-v="${j}" aria-label="הסרת השעה">✕</button></span>`).join('')}<select name="l_day" aria-label="יום">${opts(DAYS, '0')}</select><input type="time" name="l_at" value="18:00" aria-label="שעה"><button type="button" class="btn g s" data-act="time-add">הוספת שעה</button></div>` : ''}
    <div class="row"><div class="pics">${l.photo || l.file ? `<div><img src="${esc(l.file?.src || l.photo)}" alt="תמונת השירות"><button type="button" data-act="sell-pic-del" aria-label="הסרת התמונה">✕</button></div>` : ''}</div>${l.photo || l.file ? '' : '<label>תמונה לשירות (לא חובה)<input type="file" accept="image/*" data-f="spic"></label>'}</div>
    <button type="button" class="lnk" style="justify-self:start;color:var(--bad)" data-act="sell-del">הסרת השירות</button></div>`;
const vMember = (m, i) => `<div class="mem"><div class="grid"><label>שם מלא<input name="m_name" maxlength="80" required value="${esc(m.name)}"></label><label>תפקיד<input name="m_role" maxlength="80" required value="${esc(m.role)}" placeholder="למשל: מאמנת פילאטיס"></label></div>
    <label>כמה מילים (לא חובה)<textarea name="m_about" maxlength="300" placeholder="במה הם מתמחים ועם מי הם עובדים">${esc(m.about)}</textarea></label>
    <label class="ck"><input type="checkbox" name="m_coach" data-f="coach" ${m.coach ? 'checked' : ''}>מאמן/ת מתאמנים, ולכן צריך תעודה</label>
    ${m.coach ? `<div class="stack2"><strong class="small">תעודת הסמכה</strong>${fileRows(D.certificates.filter(c => c.member === m.id))}${addFile('coach:' + m.id, 'הוספת תעודה')}</div>` : ''}
    <div class="row">${m.photo || m.file ? `<div class="pics"><div><img src="${esc(m.file?.src || m.photo)}" alt="${esc(m.name)}"><button type="button" data-act="mem-pic-del" data-v="${i}" aria-label="הסרת התמונה">✕</button></div></div>` : `<label>תמונה (לא חובה)<input type="file" accept="image/*" data-f="mpic" data-v="${i}"></label>`}</div>
    <div class="row">${i ? `<button type="button" class="lnk" data-act="mem-up" data-v="${i}">להעלות ברשימה</button>` : ''}<button type="button" class="lnk" style="color:var(--bad)" data-act="mem-del" data-v="${i}">הסרה מהצוות</button></div></div>`;
/* sent for approval: check, call, then approve or send back */
const vReview = b => !b || !sent(b) ? '' : `<section class="note stack"><strong>נשלח לאישור ב-${day(b.submitted_at)}</strong><span>בודקים פרטים, תמונות, תעודות ומסמכים, ואפשר להתקשר${D.phone ? ` ל-<a class="ltr" href="tel:${esc(D.phone)}">${esc(D.phone)}</a>` : ''} לפני שמאשרים. האישור מאשר גם את התעודות והמסמכים.</span>
  <label>מה צריך לתקן? השותף יראה את זה באפליקציה<input name="note" maxlength="500"></label><div class="row"><button type="button" class="btn" data-act="approve">אישור ופרסום</button><button type="button" class="btn g" data-act="send-back">החזרה לתיקון</button></div></section>`;
/* the files are private, so each one opens through an address that lasts five minutes */
const fileRows = l => l.length ? `<div class="list">${l.map(c => `<div><div class="t">${c.file ? `<label class="small">שם המסמך<input data-cname="${c.id}" maxlength="120" required value="${esc(c.name)}"></label>` : `<strong>${esc(c.name)}</strong><br>`}<span class="small mute">${c.file ? 'יעלה בשמירה' : c.verified_at ? 'נבדק ואושר' : 'עוד לא נבדק'}</span>
      ${c.kind === 'coach' ? `<label class="ck small"><input type="checkbox" data-f="cshow" data-v="${c.id}" ${c.shown ? 'checked' : ''}>מתאמנים יכולים לפתוח את התעודה</label>` : ''}</div><button type="button" class="btn g s" data-act="cert-open" data-v="${c.id}">פתיחה</button>${c.verified_at || c.file ? '' : `<button type="button" class="btn s" data-act="cert-ok" data-v="${c.id}">אישור</button>`}<button type="button" class="btn gbad s" data-act="cert-del" data-v="${c.id}">הסרה</button></div>`).join('')}</div>` : '';
const addFile = (v, t) => `<label class="small">${t}, תמונה או PDF<input type="file" accept="image/*,application/pdf" data-f="cfile" data-v="${v}"></label>`;
const vCerts = () => { const l = D.certificates.filter(c => c.kind === 'coach' && !c.member); return D.kind === 'pt' || l.length ? `<fieldset><legend>תעודות מאמן/ת</legend>${fileRows(l)}${addFile('coach:', 'הוספת תעודה')}</fieldset>` : ''; };
const vPapers = () => ['gym', 'center'].includes(D.kind) || D.certificates.some(c => c.kind !== 'coach') ? `<fieldset><legend>מסמכי העסק</legend><p class="small mute">רק צוות Fitdar והעסק רואים אותם. מתאמנים לא רואים אותם אף פעם.</p>${Object.entries(PAPERS).map(([k, t]) => { const l = D.certificates.filter(c => c.kind === k); return `<div class="paper"><div><strong>${t}</strong><br><span class="small mute">${PAPER_NOTE[k]}</span></div>${fileRows(l)}${addFile(k, l.length ? 'הוספת קובץ' : 'העלאת המסמך')}</div>`; }).join('')}</fieldset>` : '';
const vLacking = () => { const l = D.published ? lacking(D) : unready(D); return l.length ? `<p class="note">${D.published ? 'חסר' : 'אי אפשר לפרסם עדיין. חסר'}: ${l.map(esc).join(', ')}.</p>` : ''; };
const vRevs = () => { const l = S.reviews.filter(x => x.business_id === D.id); return l.length ? `<fieldset><legend>ביקורות (${l.length}), דירוג ${esc(D.rating)}</legend><div class="list">${l.map(x => `<div><div class="t"><strong>${x.stars} מתוך 5</strong> <span class="small mute">${esc(reviewer(x))}, ${day(x.created_at)}</span>${x.body ? `<br>${esc(x.body)}` : ''}</div>${isAdmin() ? `<button type="button" class="btn gbad s" data-act="rev-del" data-v="${x.id}">מחיקה</button>` : ''}</div>`).join('')}</div></fieldset>` : ''; };
const reviewer = x => { const p = [...S.people, ...S.team].find(p => p.id === x.user_id); return p ? nameOf(p) || p.email : 'חשבון שנמחק או שותף'; };
function vBizForm() {
  const d = $('#dlg'), y = d.scrollTop, was = d.open;
  ask(`<form data-form="biz"><div class="row">${D.logo ? `<img class="cert" style="object-fit:contain" src="${esc(D.logo)}" alt="הלוגו של העסק">` : ''}<h1>${D.id ? 'עריכת עסק' : 'הוספת עסק'}</h1></div>${vReview(S.biz.find(b => b.id === D.id))}${D.id ? `<p class="small mute">חשבון השותף: ${D.owner_id ? esc(accountName(D.owner_id)) : 'עוד לא מחובר. מחברים מרשימת העסקים.'}</p>` : ''}
    <div class="grid"><label>שם העסק<input name="name" required maxlength="120" value="${esc(D.name)}"></label><label>סוג עסק<select name="kind" data-f="bkind">${opts(KINDS, D.kind, D.kind ? undefined : 'בחירה')}</select></label>
      <label>עיר<input name="city" required maxlength="80" list="cities" value="${esc(D.city)}"><datalist id="cities">${TOWNS.map(c => `<option value="${esc(c)}">`).join('')}</datalist></label><label>רחוב ומספר<input name="address" maxlength="160" value="${esc(D.address)}"></label></div>
    <label>על העסק<textarea name="bio" maxlength="1000">${esc(D.bio)}</textarea></label>
    <fieldset><legend>ענפים, אפשר לבחור כמה</legend><div class="cks">${Object.entries(SPORTS).map(([k, t]) => `<label class="ck"><input type="checkbox" name="cats" value="${k}" ${D.cats.includes(k) ? 'checked' : ''}>${t}</label>`).join('')}</div></fieldset>
    <fieldset><legend>שפות שירות</legend><div class="cks">${Object.entries(LANGS).map(([k, t]) => `<label class="ck"><input type="checkbox" name="langs" value="${k}" ${D.langs?.includes(k) ? 'checked' : ''}>${t}</label>`).join('')}</div></fieldset>
    <fieldset><legend>שירותים ומחירים</legend>${D.listings.map(vSell).join('')}<button type="button" class="btn g" style="justify-self:start" data-act="sell-add">${ic('plus')}הוספת שירות</button></fieldset>
    <fieldset><legend>שעות פתיחה</legend>${DAYS.map((t, i) => `<div class="hr"><label class="ck"><input type="checkbox" name="o${i}" data-f="oh" ${D.open_hours[i] ? 'checked' : ''}>${t}</label>${D.open_hours[i] ? `<input type="time" name="f${i}" value="${esc(D.open_hours[i][0])}" aria-label="פתיחה"><span>–</span><input type="time" name="t${i}" value="${esc(D.open_hours[i][1])}" aria-label="סגירה">` : '<span class="mute">סגור</span>'}</div>`).join('')}</fieldset>
    <fieldset><legend>תמונות</legend><div class="pics">${D.photos.map((p, i) => `<div><img src="${esc(p)}" alt=""><button type="button" data-act="pic-del" data-v="${i}" aria-label="הסרת התמונה">✕</button></div>`).join('')}${D.files.map((f, i) => `<div><img src="${f.src}" alt=""><button type="button" data-act="file-del" data-v="${i}" aria-label="הסרת התמונה">✕</button></div>`).join('')}</div>
      ${D.photos.length + D.files.length < MAX_PICS ? '<input type="file" name="pics" accept="image/*" multiple data-f="pics" aria-label="בחירת תמונות">' : ''}<p class="small mute">עד 6 תמונות כלליות. הראשונה מופיעה בחיפוש.</p></fieldset>
    <fieldset><legend>הצוות</legend><p class="small mute">המאמנים והעובדים שמופיעים בעמוד של העסק, לפי הסדר. מוסיפים רק מי שהסכימו להופיע.</p>${D.team.map(vMember).join('')}${D.team.length < MAX_TEAM ? `<button type="button" class="btn g" style="justify-self:start" data-act="mem-add">${ic('plus')}הוספה לצוות</button>` : ''}</fieldset>${vCerts()}${vPapers()}${vRevs()}
    ${modeText(D.facts) ? `<p class="note">איך מתאמנים: <strong>${modeText(D.facts)}</strong></p>` : ''}
    ${introText(D.facts) ? `<p class="note">שיחת היכרות: <strong>${introText(D.facts)}</strong></p>` : ''}
    ${factBoxes(D.facts)}
    <fieldset><legend>תנאי הביטול של העסק</legend>${POLICY.map(vPolicy).join('')}<p class="small mute">העסק קובע. מתאמנים רואים את התנאים לפני ההזמנה. בלי תנאים אין דמי ביטול. שינוי חל רק על הזמנות חדשות.</p></fieldset>
    <fieldset><legend>הכללים של העסק</legend><label>מה חשוב לדעת לפני שמזמינים? מופיע בעמוד<textarea name="house_rules" maxlength="1500">${esc(D.house_rules)}</textarea></label></fieldset>
    <fieldset><legend>עמלה</legend><label class="ck"><input type="checkbox" name="nonprofit" ${D.nonprofit ? 'checked' : ''}>עמותה או מלכ״ר שבדקנו, בלי עמלה</label>
      <p class="small mute">${D.nonprofit_claimed && !D.nonprofit ? 'העסק כתב שהוא עמותה. בדקו את האישור לפני שמסמנים. ' : ''}${D.nonprofit || D.free_until && !D.published ? '' : D.free_until ? new Date(D.free_until) > new Date() ? `בלי עמלה עד ${day(D.free_until)}, 3 החודשים הראשונים.` : `3 החודשים הראשונים נגמרו ב-${day(D.free_until)}.` : '3 החודשים הראשונים בלי עמלה. הספירה מתחילה רק כשהאפליקציה זמינה ב-App Store והעמוד מאושר ובאוויר.'}</p></fieldset>
    <fieldset><legend>רק לצוות</legend><div class="grid"><label>טלפון ליצירת קשר<input name="phone" type="tel" dir="ltr" maxlength="40" value="${esc(D.phone)}"></label><label>מייל<input name="email" type="email" dir="ltr" maxlength="200" value="${esc(D.email)}"></label><label>שם בעל/ת העסק<input name="owner_name" maxlength="120" value="${esc(D.owner_name)}"></label><label>מספר עוסק, חברה או עמותה<input name="reg_no" dir="ltr" inputmode="numeric" pattern="[0-9]{8,9}" value="${esc(D.reg_no)}"></label><label>הערות<input name="notes" maxlength="1000" value="${esc(D.notes)}"></label></div></fieldset>
    ${vLacking()}<div class="foot"><label class="ck"><input type="checkbox" name="published" ${D.published ? 'checked' : ''}>מופיע באפליקציה</label><span class="sp"></span><p class="err" role="alert"></p><button type="button" class="btn g" data-act="close">ביטול</button><button class="btn">שמירה</button></div></form>`);
  if (was) d.scrollTop = y;
}
/* what is typed goes back into D before the form is drawn again */
function pull() {
  const f = $('#dlg form'), v = n => f.elements[n]?.value ?? '';
  for (const k of ['name', 'kind', 'city', 'address', 'bio', 'phone', 'notes', 'house_rules', 'email', 'owner_name', 'reg_no']) D[k] = v(k).trim();
  D.facts = { ...D.facts }; for (const k of POLICY) if (v(k)) D.facts[k] = v(k); else delete D.facts[k];
  D.nonprofit = f.elements.nonprofit.checked;
  const on = $$('[name=cats]:checked', f).map(x => x.value); // the first one draws the icon on the map, so the order stays
  D.cats = [...D.cats.filter(c => on.includes(c)), ...on.filter(c => !D.cats.includes(c))]; D.note = v('note').trim();
  D.langs = $$('[name=langs]:checked', f).map(x => x.value); D.published = f.elements.published.checked;
  $$('.mem', f).forEach((el, i) => { const g = n => $(`[name=m_${n}]`, el).value.trim(); Object.assign(D.team[i], { name: g('name'), role: g('role'), about: g('about') || null, coach: $('[name=m_coach]', el).checked }); });
  $$('[data-cname]', f).forEach(el => { D.certificates.find(c => c.id === el.dataset.cname).name = el.value.trim(); });
  D.open_hours = DAYS.map((_, i) => f.elements['o' + i].checked ? [v('f' + i) || '06:00', v('t' + i) || '22:00'] : null);
  $$('.svc', f).forEach((el, i) => {
    const g = n => $(`[name=l_${n}]`, el)?.value ?? '', l = D.listings[i];
    Object.assign(l, { kind: g('kind'), name: g('name').trim(), price_agorot: g('price') ? agorot(g('price')) : null, sessions: intOr(g('sessions')), months: intOr(g('months')), group_size: intOr(g('group')), trial_agorot: g('trial') ? agorot(g('trial')) : null, minutes: intOr(g('minutes')), platform: g('platform').trim() || null, about: g('about').trim() || null, includes: g('includes').split('\n').map(t => t.trim().slice(0, 100)).filter(Boolean).slice(0, 12), mode: g('kind') === 'online' ? 'online' : g('mode') || 'place' });
    if (!['session', 'course'].includes(l.kind)) l.times = [];
    if (l.kind !== 'course') l.trial_agorot = null;
    if (!['course', 'pass'].includes(l.kind)) l.months = null;
  });
}
async function locate(address, city) {
  for (const q of [address && `${address}, ${city}`, city].filter(Boolean)) {
    try {
      const r = await (await fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=il&q=' + encodeURIComponent(q))).json();
      if (r[0]) return { lat: +r[0].lat, lng: +r[0].lon };
    } catch (e) { console.warn(e); }
  }
  return { lat: null, lng: null };
}
async function shrink(file, max = 1600) {
  const img = await createImageBitmap(file), k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas');
  c.width = img.width * k; c.height = img.height * k; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error('image')), 'image/jpeg', .85));
}
const picPath = u => u.split('/object/public/photos/')[1];
const upload = async blob => {
  const path = `biz/${crypto.randomUUID()}.jpg`;
  must(await sb.storage.from('photos').upload(path, blob, { contentType: 'image/jpeg' }));
  return sb.storage.from('photos').getPublicUrl(path).data.publicUrl;
};
const picsOf = b => [b?.logo, ...(b?.photos || []), ...(b?.listings || []).map(l => l.photo), ...(b?.team || []).map(m => m.photo)].filter(Boolean);
const must = r => { if (r.error) throw r.error; return r.data; };
async function addCert(c) { // a paper goes up first and its row right after; our own uploads count as checked
  const path = `${S.me.id}/${crypto.randomUUID()}.${c.file.type === 'application/pdf' ? 'pdf' : 'jpg'}`;
  must(await sb.storage.from('papers').upload(path, c.file, { contentType: c.file.type }));
  const { data, error } = await sb.rpc('add_certificate', { p_business: D.id, p_kind: c.kind, p_member: c.member, p_name: c.name, p_path: path, p_shown: c.shown });
  if (error) { await sb.storage.from('papers').remove([path]); throw error; }
  Object.assign(c, { id: data, path, verified_at: new Date().toISOString(), file: null });
}
async function saveCerts(old) {
  for (const c of D.certificates) if (c.file) await addCert(c); else if (old.find(x => x.id === c.id)?.shown === !c.shown) must(await sb.rpc('show_certificate', { p_id: c.id, p_shown: c.shown }));
  if (!D.gone.length) return;
  must(await sb.from('certificates').delete().in('id', D.gone.map(c => c.id)));
  await sb.storage.from('papers').remove(D.gone.map(c => c.path));
  D.gone = [];
}
async function saveBiz() {
  pull();
  if (!D.langs.length) throw { say: 'בחרו לפחות שפה אחת.' };
  if (!D.cats.length) throw { say: 'בחרו לפחות ענף אחד.' };
  if (D.city !== D.known && !TOWNS.includes(D.city)) throw { say: 'בחרו עיר מתוך הרשימה.' };
  const old = S.biz.find(b => b.id === D.id), lack = unready(D);
  if (D.published && !old?.published && lack.length) throw { say: `אי אפשר לפרסם. חסר: ${lack.join(', ')}. כדי לשמור בינתיים, בטלו את הסימון ״מופיע באפליקציה״.` };
  const row = { name: D.name, kind: D.kind || null, cat: D.cats[0], cats: D.cats, city: D.city, address: D.address || null, bio: D.bio || null, langs: D.langs, open_hours: D.open_hours.some(Boolean) ? D.open_hours : null, house_rules: D.house_rules || null, nonprofit: D.nonprofit, published: D.published && !!old?.published, updated_by: S.me.id };
  if (!old || old.lat == null || old.city !== row.city || (old.address || null) !== row.address) Object.assign(row, await locate(row.address, row.city));
  for (const f of [...D.files]) { D.photos.push(await upload(f.blob)); D.files.splice(D.files.indexOf(f), 1); }
  for (const l of D.listings) if (l.file) { l.photo = await upload(l.file.blob); delete l.file; }
  for (const m of D.team) if (m.file) { m.photo = await upload(m.file.blob); delete m.file; }
  row.photos = D.photos; row.team = D.team;
  if (POLICY.some(k => D.facts[k] !== old?.facts?.[k])) row.facts = { ...old?.facts, ...D.facts };
  if (D.app) Object.assign(row, { niches: D.niches, facts: D.facts, nonprofit_claimed: D.nonprofit_claimed });
  // stays hidden until its services and papers are in, so the app never shows half a business; D.id is kept so a retry does not add it twice
  if (D.id) { if (!must(await sb.from('businesses').update(row).eq('id', D.id).select('id')).length) throw { code: '42501' }; }
  else D.id = must(await sb.from('businesses').insert(row).select('id').single()).id;
  must(await sb.from('business_contacts').upsert({ business_id: D.id, phone: D.phone || null, notes: D.notes || null, email: D.email || null, owner_name: D.owner_name || null, reg_no: D.reg_no || null }));
  const gone = (old?.listings || []).filter(l => !D.listings.some(x => x.id === l.id)).map(l => l.id);
  if (gone.length) must(await sb.from('listings').delete().in('id', gone));
  for (const l of D.listings) {
    const { id, created_at, business_id, ...v } = l;
    if (id) must(await sb.from('listings').update(v).eq('id', id)); else l.id = must(await sb.from('listings').insert({ ...v, business_id: D.id }).select('id').single()).id;
  }
  await saveCerts(old?.certificates || []);
  if (D.published && !old?.published) must(await sb.from('businesses').update({ published: true }).eq('id', D.id));
  if (D.app) must(await sb.from('partner_applications').update({ status: 'approved', business_id: D.id }).eq('id', D.app));
  const dropped = picsOf(old).filter(p => !picsOf(D).includes(p)).map(picPath).filter(Boolean);
  if (dropped.length) await sb.storage.from('photos').remove(dropped);
  closeDlg();
  await reload(row.lat === null ? 'נשמר, אבל הכתובת לא נמצאה ולכן העסק לא על המפה.' : D.published ? 'נשמר. העסק מופיע באפליקציה.' : 'נשמר. העסק לא מופיע באפליקציה.');
  if (D.app && !D.published) vApp(S.apps.find(a => a.id === D.app)); // the message that invites the partner in is there, ready to send
}

/* ---------- which account runs a business ----------
   The app opens the oldest business of an account, so an account is kept to one business at a time. */
const accountName = id => { const p = S.accounts[id]; return p ? nameOf(p) || p.email || p.phone || 'חשבון בלי שם' : 'חשבון שלא נמצא'; };
const accountLines = p => `<strong>${esc(nameOf(p) || 'לא מילאו שם')}</strong>${p.staff_role ? ' <span class="mute">(צוות Fitdar)</span>' : ''}<br><span class="small mute">${[p.email, p.phone].filter(Boolean).map(x => `<span class="ltr">${esc(x)}</span>`).join(' · ')}${p.email || p.phone ? ' · ' : ''}הצטרפות ${day(p.created_at)}</span>`;
const bizOf = (pid, except) => S.biz.filter(b => b.owner_id === pid && b.id !== except);
const L = { biz: '', person: '', q: '' }; // what the window connects: a chosen business or a chosen account, and the search in it
function linkRows() {
  const q = L.q.trim().toLowerCase(), has = (...x) => !q || x.join(' ').toLowerCase().includes(q);
  if (L.person) {
    const l = S.biz.filter(b => b.owner_id !== L.person && has(b.name, b.city, S.contacts[b.id]?.phone)).sort((a, b) => !!a.owner_id - !!b.owner_id);
    return l.length ? l.slice(0, 30).map(b => `<div><div class="t"><strong>${esc(b.name)}</strong> ${status(b)}<br><span class="small mute">${esc(b.city)}${b.owner_id ? `, מחובר עכשיו ל-${esc(accountName(b.owner_id))}` : ''}</span></div><button type="button" class="btn g s" data-act="link-pick" data-v="${b.id}">בחירה</button></div>`).join('') : '<p class="empty">לא נמצא עסק מתאים.</p>';
  }
  const now = S.biz.find(b => b.id === L.biz).owner_id, l = Object.values(S.accounts).filter(p => p.id !== now && !p.deletion_requested_at && !/@fitdar\.test$/.test(p.email || '') && has(nameOf(p), p.email, p.phone, ...bizOf(p.id).map(b => b.name)));
  return l.length ? l.slice(0, 30).map(p => { const own = bizOf(p.id); return `<div><div class="t">${accountLines(p)}${own.length ? `<br><span class="small">העסק בחשבון: ${own.map(b => esc(b.name)).join(', ')}</span>` : ''}</div><button type="button" class="btn g s" data-act="link-pick" data-v="${p.id}">בחירה</button></div>`; }).join('') : '<p class="empty">לא נמצא חשבון. בדקו שהשותף כבר נרשם באפליקציה, ולחצו על רענון במסך העסקים.</p>';
}
function vLink() {
  const b = S.biz.find(x => x.id === L.biz), p = S.accounts[b ? b.owner_id : L.person];
  ask(`<div class="pad"><h1>${b ? `החשבון של ${esc(b.name)}` : 'חיבור לעסק'}</h1>
    ${b && b.owner_id ? `<section class="note stack"><div>${p ? accountLines(p) : accountName(b.owner_id)}</div><div class="row"><button type="button" class="btn gbad s" data-act="unlink" data-v="${b.id}">ניתוק החשבון</button></div></section><h2>החלפה לחשבון אחר</h2>` : b ? '<p class="mute">בחרו את החשבון שבעל העסק פתחו באפליקציה. אחרי החיבור העסק ייפתח אצלם, והם יוכלו לערוך אותו.</p>' : `<section class="note">${accountLines(p)}</section><p class="mute">איזה עסק החשבון הזה ינהל?</p>`}
    <input type="search" id="lq" placeholder="${b ? 'חיפוש לפי שם, מייל או טלפון' : 'חיפוש לפי שם העסק, עיר או טלפון'}" aria-label="חיפוש" value="${esc(L.q)}"><div class="list" id="lrows">${linkRows()}</div>
    <div class="foot"><span class="sp"></span><button type="button" class="btn g" data-act="close">סגירה</button></div></div>`);
}
function vLinkSure(bid, pid) {
  const b = S.biz.find(x => x.id === bid), p = S.accounts[pid], own = bizOf(pid, bid), drafts = own.filter(x => !x.published), live = own.filter(x => x.published);
  const names = l => l.map(x => `<strong>${esc(x.name)}</strong>`).join(', ');
  sure(`לחבר את ${esc(b.name)}?`, `${accountLines(p)}<br><br>החשבון הזה ינהל את <strong>${esc(b.name)}</strong> באפליקציה: פרטים, שירותים, מחירים והזמנות. ודאו שזה באמת החשבון של בעל העסק.
    ${b.owner_id ? `<br><br><strong>${esc(accountName(b.owner_id))}</strong> מחוברים לעסק עכשיו, ויאבדו את הגישה אליו.` : ''}
    ${drafts.length ? `<br><br>בחשבון יש כבר עסק שלא פורסם: ${names(drafts)}. הוא ינותק מהחשבון ויישאר כאן כטיוטה. מה שמילאו בו לא עובר לעסק החדש.` : ''}
    ${live.length ? `<br><br><strong>שימו לב:</strong> החשבון מנהל עכשיו עסק שמופיע באפליקציה: ${names(live)}. הוא ינותק מהחשבון, ימשיך להופיע, והצוות שלנו ינהל אותו.` : ''}`, 'link', `${bid}:${pid}`, 'חיבור', false);
}
const setOwner = async (b, owner, extra = {}) => { // only if nobody changed it since it was shown
  const q = sb.from('businesses').update({ owner_id: owner, updated_by: S.me.id, ...extra }).eq('id', b.id);
  return must(await (b.owner_id ? q.eq('owner_id', b.owner_id) : q.is('owner_id', null)).select('id')).length === 1;
};
const CHANGED = { say: 'החיבור השתנה בינתיים. סגרו, רעננו ונסו שוב.' };
async function linkAccount(bid, pid) {
  const b = S.biz.find(x => x.id === bid), known = bizOf(pid, bid).map(x => x.id).sort().join(), freed = [];
  const own = must(await sb.from('businesses').select('id, owner_id, published, submitted_at').eq('owner_id', pid).neq('id', bid));
  if (own.map(x => x.id).sort().join() !== known) throw CHANGED; // the partner has just made one: show it before taking it away
  try {
    for (const x of own) { if (!await setOwner(x, null, x.published ? {} : { submitted_at: null })) throw CHANGED; freed.push(x); }
    if (!await setOwner(b, pid)) throw CHANGED;
  } catch (e) {
    for (const x of freed) await setOwner({ id: x.id, owner_id: null }, pid, x.published ? {} : { submitted_at: x.submitted_at }).catch(console.warn);
    throw e;
  }
  closeDlg(); await reload('החשבון חובר. בעל העסק צריכים לסגור את האפליקציה ולפתוח אותה שוב.');
}

/* ---------- trainees ---------- */
function vPeople() {
  const q = S.pq.trim().toLowerCase(), rows = S.people.filter(p => (!S.pcity || p.city === S.pcity) && (!S.psport || p.sports?.includes(S.psport)) && (!q || [nameOf(p), p.email, p.phone].join(' ').toLowerCase().includes(q)));
  return `${head('מתאמנים')}<div class="bar"><input type="search" data-f="pq" placeholder="חיפוש לפי שם, מייל או טלפון" aria-label="חיפוש מתאמן" value="${esc(S.pq)}"><select data-f="pcity" aria-label="עיר">${opts(same(S.people.map(p => p.city)), S.pcity, 'כל הערים')}</select><select data-f="psport" aria-label="ענף">${opts(SPORTS, S.psport, 'כל הענפים')}</select></div>
  <div class="card">${rows.length ? `<div class="scroll"><table><thead><tr><th>שם</th><th>מייל</th><th>טלפון</th><th>עיר</th><th>מתאמנים ב</th><th>הצטרפות</th><th><span hidden>פעולות</span></th></tr></thead><tbody>${rows.map(p => `<tr><td><strong>${esc(nameOf(p) || 'לא מילאו שם')}</strong>${p.deletion_requested_at ? '<br><span class="tag bad">ביקשו למחוק את החשבון</span>' : ''}</td><td><span class="ltr">${esc(p.email)}</span></td><td class="n"><span class="ltr">${esc(p.phone)}</span></td><td>${esc(p.city)}</td><td>${esc((p.sports || []).map(s => SPORTS[s] || s).join(', '))}</td><td class="n">${day(p.created_at)}</td><td>${S.biz.length && !p.deletion_requested_at ? `<div class="acts"><button class="btn g s" data-act="link-person" data-v="${p.id}">חיבור לעסק</button></div>` : ''}</td></tr>`).join('')}</tbody></table></div>` : `<p class="empty">${S.people.length ? 'אין מתאמנים שמתאימים לסינון.' : 'עוד אין מתאמנים רשומים. מי שנרשם באפליקציה מופיע כאן.'}</p>`}</div>`;
}

/* ---------- early sign-ups from the website ---------- */
const signupRows = () => { const q = S.gq.trim().toLowerCase(), d = q.replace(/\D/g, ''); return S.signups.filter(p => !q || p.email.includes(q) || (d && p.phone.includes(d))); };
function vSignups() {
  const rows = signupRows();
  return `${head('הרשמה מוקדמת', S.signups.length ? `<button class="btn" data-act="signup-csv">${ic('down')}הורדה לאקסל</button>` : '')}<p class="note" style="margin-bottom:16px">מי שהשאירו נייד ומייל באתר לפני שהאפליקציה עלתה. כולם אישרו את התנאים ואת מדיניות הפרטיות.</p>
  <div class="bar"><input type="search" data-f="gq" placeholder="חיפוש לפי מייל או נייד" aria-label="חיפוש נרשמים" value="${esc(S.gq)}"></div>
  <div class="card">${rows.length ? `<div class="scroll"><table><thead><tr><th>נייד</th><th>מייל</th><th>שפה</th><th>נרשמו ב</th><th><span hidden>פעולות</span></th></tr></thead><tbody>${rows.map(p => `<tr><td class="n"><a class="ltr" href="tel:${esc(p.phone)}">${esc(p.phone)}</a></td><td><a class="ltr" href="mailto:${esc(p.email)}">${esc(p.email)}</a></td><td>${esc(LANGS[p.lang])}</td><td class="n">${day(p.created_at)}</td><td>${isAdmin() ? `<div class="acts"><button class="btn gbad s" data-act="signup-del" data-v="${p.id}">מחיקה</button></div>` : ''}</td></tr>`).join('')}</tbody></table></div>` : `<p class="empty">${S.signups.length ? 'אין נרשמים שמתאימים לחיפוש.' : 'עוד אין נרשמים. מי שממלא את הטופס באתר מופיע כאן.'}</p>`}</div>`;
}
function signupCsv() {
  const cell = v => `"${String(v).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`; // a leading = would run as a formula in Excel
  const csv = '\ufeff' + [['נייד', 'מייל', 'שפה', 'תאריך'], ...signupRows().map(p => ['972' + p.phone.slice(1), p.email, LANGS[p.lang], day(p.created_at)])].map(r => r.map(cell).join(',')).join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = `fitdar-signups-${isoDay()}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ---------- income ---------- */
const PERIODS = { month: 'החודש', last: 'חודש שעבר', quarter: 'הרבעון', year: 'השנה', all: 'הכול' };
function range() {
  const n = new Date(), y = n.getFullYear(), m = n.getMonth();
  return { month: [isoDay(new Date(y, m, 1)), '9999'], last: [isoDay(new Date(y, m - 1, 1)), isoDay(new Date(y, m, 1))], quarter: [isoDay(new Date(y, m - m % 3, 1)), '9999'], year: [`${y}-01-01`, '9999'], all: ['0', '9999'] }[S.per];
}
const salesRows = () => { const [a, b] = range(); return S.sales.filter(s => s.sold_on >= a && s.sold_on < b && (!S.sbiz || s.business_name === S.sbiz)); };
const sum = (l, k) => l.reduce((t, s) => t + s[k], 0);
function vMoney() {
  const rows = salesRows(), open = rows.filter(s => !s.collected), n = new Date();
  const months = Array.from({ length: 12 }, (_, i) => { const d = new Date(n.getFullYear(), n.getMonth() - 11 + i, 1), k = isoDay(d).slice(0, 7); return { l: `${d.getMonth() + 1}/${String(d.getFullYear()).slice(2)}`, t: d.toLocaleDateString('he-IL', { month: 'long', year: 'numeric' }), v: sum(S.sales.filter(s => s.sold_on.startsWith(k) && (!S.sbiz || s.business_name === S.sbiz)), 'commission_agorot') }; });
  const by = Object.entries(Object.groupBy(rows, s => s.business_name)).map(([k, l]) => ({ k, n: l.length, a: sum(l, 'amount_agorot'), c: sum(l, 'commission_agorot') })).sort((x, y) => y.c - x.c);
  return `${head('הכנסות', `<button class="btn" data-act="sale-new" ${S.biz.length ? '' : 'disabled'}>${ic('plus')}רישום מכירה</button>`)}<div class="stack"><p class="note">התשלומים באפליקציה עדיין לא פתוחים, ולכן מכירות נרשמות כאן ידנית.</p>
    <div class="bar" style="margin:0"><div class="seg">${Object.entries(PERIODS).map(([k, t]) => `<button data-act="per" data-v="${k}" aria-pressed="${S.per === k}">${t}</button>`).join('')}</div><select data-f="sbiz" aria-label="עסק">${opts(same(S.sales.map(s => s.business_name)), S.sbiz, 'כל העסקים')}</select></div>
    <div class="kpis"><div class="kpi"><b>${nis(sum(rows, 'commission_agorot'))}</b><span>העמלות שלנו, לפני מע״מ</span></div><div class="kpi"><b>${nis(sum(rows, 'vat_agorot'))}</b><span>מע״מ שגובים מהעסקים</span></div><div class="kpi"><b>${nis(sum(rows, 'amount_agorot'))}</b><span>שילמו המתאמנים</span></div><div class="kpi"><b>${rows.length}</b><span>מכירות</span></div><div class="kpi ${open.length ? 'hot' : ''}"><b>${nis(sum(open, 'commission_agorot') + sum(open, 'vat_agorot'))}</b><span>עוד לא נגבה, כולל מע״מ</span></div></div>
    <section class="card"><h2>העמלות שלנו לפי חודש</h2>${S.sales.length ? bars(months, nis, 'עמלות לפי חודש, 12 חודשים אחרונים') : '<p class="empty">כשתרשמו מכירה ראשונה, הגרף יתמלא.</p>'}</section>
    ${by.length ? `<section class="card"><h2 style="margin-bottom:16px">לפי עסק</h2><div class="scroll"><table><thead><tr><th>עסק</th><th>מכירות</th><th>שילמו המתאמנים</th><th>העמלה שלנו</th></tr></thead><tbody>${by.map(x => `<tr><td><strong>${esc(x.k)}</strong></td><td class="n">${x.n}</td><td class="n">${nis(x.a)}</td><td class="n">${nis(x.c)}</td></tr>`).join('')}</tbody></table></div></section>` : ''}
    <section class="card"><h2 style="margin-bottom:16px">מכירות</h2>${rows.length ? `<div class="scroll"><table><thead><tr><th>תאריך</th><th>עסק</th><th>מי קנה ומה</th><th>סכום</th><th>עמלה</th><th>מצב</th><th><span hidden>פעולות</span></th></tr></thead><tbody>${rows.map(s => `<tr><td class="n">${day(s.sold_on)}</td><td><strong>${esc(s.business_name)}</strong></td><td>${esc(s.customer || 'לא צוין')}<br><span class="small mute">${esc(s.item || SELLS[s.kind])}</span></td><td class="n">${nis(s.amount_agorot)}</td><td class="n">${nis(s.commission_agorot)}</td><td><button class="btn g s" data-act="paid" data-v="${s.id}">${s.collected ? 'נגבה' : 'סימון שנגבה'}</button></td><td><div class="acts"><button class="btn g s" data-act="sale-edit" data-v="${s.id}">עריכה</button><button class="btn gbad s" data-act="sale-del" data-v="${s.id}">מחיקה</button></div></td></tr>`).join('')}</tbody></table></div>` : '<p class="empty">אין מכירות בתקופה הזאת.</p>'}</section></div>`;
}
const fee = (kind, a) => { const r = S.rates[kind]; return r && a > 0 ? Math.min(a, r.max_agorot ?? a, Math.max(r.min_agorot ?? 0, Math.round(a * r.percent / 100))) : 0; };
function vSale(s) {
  const gone = s && !s.business_id ? s.business_name : '';
  ask(`<form data-form="sale" data-id="${s?.id || ''}"><h1>${s ? 'עריכת מכירה' : 'רישום מכירה'}</h1><div class="grid"><label>עסק<select name="business" required>${opts(Object.fromEntries(S.biz.map(b => [b.id, b.name])), s?.business_id, gone ? esc(gone) + ' (נמחק)' : 'בחירה')}</select></label><label>תאריך<input type="date" name="sold_on" required value="${s?.sold_on || isoDay()}"></label><label>מי קנה<input name="customer" maxlength="120" value="${esc(s?.customer)}"></label><label>מה נקנה<select name="kind" data-f="fee">${opts(SELLS, s?.kind || 'session')}</select></label><label>פירוט<input name="what" maxlength="160" value="${esc(s?.item)}"></label>
    <label>סכום ששולם בשקלים<input type="number" name="amount" min="0.01" step="0.01" required data-f="fee" value="${s ? s.amount_agorot / 100 : ''}"></label><label>העמלה שלנו לפני מע״מ<input type="number" name="commission" min="0" step="0.01" required value="${s ? s.commission_agorot / 100 : ''}"></label></div><p class="small mute">העמלה מחושבת לבד לפי האחוז שקבעתם, ואפשר לשנות אותה.</p><label>הערה<input name="note" maxlength="500" value="${esc(s?.note)}"></label>
    <div class="foot"><label class="ck"><input type="checkbox" name="collected" ${s?.collected ? 'checked' : ''}>כבר נגבה</label><span class="sp"></span><p class="err" role="alert"></p><button type="button" class="btn g" data-act="close">ביטול</button><button class="btn">שמירה</button></div></form>`);
  if (gone) $('#dlg [name=business]').required = false;
}

/* ---------- team ---------- */
function vTeam() {
  return `${head('צוות', isOwner() ? `<button class="btn" data-act="mate-new">${ic('plus')}הוספת איש צוות</button>` : '')}<div class="card"><div class="scroll"><table><thead><tr><th>שם</th><th>מייל לכניסה</th><th>תפקיד</th><th><span hidden>פעולות</span></th></tr></thead><tbody>${S.team.map(p => `<tr><td><strong>${esc(nameOf(p) || 'ללא שם')}</strong>${p.id === S.me.id ? ' <span class="mute">(זה החשבון שלכם)</span>' : ''}</td><td><span class="ltr">${esc(p.email)}</span></td><td>${ROLES[p.staff_role]}<br><span class="small mute">${ROLE_NOTE[p.staff_role]}</span></td><td>${isOwner() && p.id !== S.me.id ? `<div class="acts"><button class="btn g s" data-act="mate-pw" data-v="${p.id}">סיסמה חדשה</button><button class="btn gbad s" data-act="mate-del" data-v="${p.id}">הסרת גישה</button></div>` : ''}</td></tr>`).join('')}</tbody></table></div></div>`;
}
const vMate = () => ask(`<form data-form="mate"><h1>הוספת איש צוות</h1><label>שם<input name="name" required maxlength="80"></label><label>מייל<input name="email" type="email" dir="ltr" required></label><label>תפקיד<select name="role">${opts(Object.fromEntries(Object.entries(ROLES).map(([k, v]) => [k, `${v}: ${ROLE_NOTE[k]}`])), 'owner')}</select></label><div class="foot"><p class="err" role="alert"></p><span class="sp"></span><button type="button" class="btn g" data-act="close">ביטול</button><button class="btn">יצירת גישה</button></div></form>`, true);
const vPass = (name, mail, pw) => ask(`<form method="dialog"><h1>${esc(name)} יכולים להיכנס</h1>${pw ? `<p>מסרו את הסיסמה הזמנית. היא מוצגת רק עכשיו, ובכניסה הראשונה בוחרים סיסמה אישית.</p><p>מייל: <span class="ltr">${esc(mail)}</span></p><div class="pw">${esc(pw)}</div>` : `<p>ל-<span class="ltr">${esc(mail)}</span> כבר היה חשבון Fitdar. נכנסים כאן עם אותו חשבון.</p>`}<p>הכתובת: <span class="ltr">${esc(location.host)}</span></p><div class="foot"><span class="sp"></span><button class="btn">סגירה</button></div></form>`, true);
async function staffCall(body) {
  const { data, error } = await sb.functions.invoke('staff-accounts', { body });
  if (error) { const j = await error.context?.json?.().catch(() => null); throw { code: j?.error === 'not_allowed' ? '42501' : j?.error, message: error.message }; }
  return data;
}
const sure = (title, text, act, id, btn, bad = true) => ask(`<form data-form="sure" data-do="${act}" data-id="${id}"><h1>${title}</h1><p>${text}</p><div class="foot"><p class="err" role="alert"></p><span class="sp"></span><button type="button" class="btn g" data-act="close" autofocus>ביטול</button><button class="btn ${bad ? 'bad' : ''}">${btn}</button></div></form>`, true);

/* ---------- actions ---------- */
const dropCerts = f => { D.gone.push(...D.certificates.filter(c => f(c) && !c.file)); D.certificates = D.certificates.filter(c => !f(c)); };
const A = {
  google: async () => { const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + '/', queryParams: { prompt: 'select_account' } } }); if (error) vLogin(why(error)); },
  logout: async () => { await sb.auth.signOut({ scope: 'local' }); Object.assign(S, { me: null, biz: [], contacts: {}, people: [], accounts: {}, signups: [], apps: [], books: [], sales: [], team: [] }); started = false; closeDlg(); vLogin(); },
  ...APP_ACTIONS, ...BOOK_ACTIONS, retry: start, close: closeDlg, refresh: () => reload('מעודכן.'),
  tab: v => { S.tab = v; draw(); scrollTo(0, 0); }, 'go-biz': v => { Object.assign(S, { tab: 'biz', st: v, q: '', kind: '', cat: '', city: '' }); draw(); scrollTo(0, 0); },
  st: v => { S.st = v; draw(); }, per: v => { S.per = v; draw(); }, clear: () => { Object.assign(S, { st: 'all', q: '', kind: '', cat: '', city: '' }); draw(); },
  pw: () => ask(`<form data-form="password"><h1>החלפת סיסמה</h1>${pwFields}<div class="foot"><span class="sp"></span><button type="button" class="btn g" data-act="close">ביטול</button><button class="btn">שמירה</button></div></form>`, true),
  launch: () => sure('האפליקציה כבר ב-App Store?', `3 החודשים בלי עמלה יתחילו היום ל-${S.biz.filter(b => b.published).length} העסקים שבאוויר, ולכל עסק אחר ביום שהעמוד שלו עולה. אי אפשר לבטל.`, 'launch', '', 'כן, מתחילים לספור', false),
  'biz-new': () => openBiz(), 'biz-edit': v => openBiz(S.biz.find(b => b.id === v)),
  pub: async v => { const b = S.biz.find(x => x.id === v), l = unready(b); if (!b.published && l.length) return toast(`אי אפשר לפרסם. חסר: ${l.join(', ')}.`); must(await sb.from('businesses').update({ published: !b.published, updated_by: S.me.id }).eq('id', v)); await reload(b.published ? 'העסק הוסתר מהאפליקציה.' : 'העסק מופיע באפליקציה.'); },
  link: v => { Object.assign(L, { biz: v, person: '', q: '' }); vLink(); }, 'link-person': v => { Object.assign(L, { biz: '', person: v, q: '' }); vLink(); },
  'link-pick': v => L.person ? vLinkSure(v, L.person) : vLinkSure(L.biz, v),
  unlink: v => { const b = S.biz.find(x => x.id === v); sure('לנתק את החשבון?', `${esc(accountName(b.owner_id))} לא יוכלו יותר לנהל את <strong>${esc(b.name)}</strong> באפליקציה. העסק וכל מה שמולא בו נשארים, ${b.published ? 'הוא ממשיך להופיע באפליקציה, ' : ''}ואפשר לחבר שוב בכל רגע.`, 'unlink', v, 'ניתוק'); },
  'biz-del': v => { const b = S.biz.find(x => x.id === v); sure('למחוק את העסק?', `<strong>${esc(b.name)}</strong> יימחק מהאפליקציה עם כל השירותים, התמונות והפרטים שלו. אי אפשר לבטל. מכירות שנרשמו נשארות בהכנסות.<br><br>רוצים רק להסתיר אותו? סגרו ובחרו ״הסתרה״.`, 'biz', v, 'מחיקה לצמיתות'); },
  'sell-add': () => { pull(); D.listings.push(newSell()); vBizForm(); }, 'sell-del': (v, el) => { pull(); D.listings.splice(el.closest('.svc').dataset.i, 1); vBizForm(); },
  'time-add': (v, el) => { const s = el.closest('.svc'), t = { day: +$('[name=l_day]', s).value, at: $('[name=l_at]', s).value }; if (!t.at) return; pull(); const l = D.listings[s.dataset.i]; if (!l.times.some(x => x.day === t.day && x.at === t.at)) l.times.push(t); l.times.sort((a, b) => a.day - b.day || a.at.localeCompare(b.at)); vBizForm(); },
  'time-del': (v, el) => { pull(); D.listings[el.closest('.svc').dataset.i].times.splice(v, 1); vBizForm(); },
  'sell-pic-del': (v, el) => { pull(); const l = D.listings[el.closest('.svc').dataset.i]; l.photo = null; delete l.file; vBizForm(); },
  approve: async () => { must(await sb.rpc('review_business', { p_id: D.id, p_ok: true })); closeDlg(); await reload('אושר. העסק מופיע באפליקציה.'); },
  'send-back': async () => { pull(); if (!D.note) { $('#dlg [name=note]').focus(); return toast('כתבו לשותף מה צריך לתקן.'); } must(await sb.rpc('review_business', { p_id: D.id, p_ok: false, p_note: D.note })); closeDlg(); await reload('הוחזר לשותף עם ההערה.'); },
  'cert-ok': async v => { pull(); must(await sb.from('certificates').update({ verified_at: new Date().toISOString() }).eq('id', v)); D.certificates.find(c => c.id === v).verified_at = true; await load(); vBizForm(); toast('המסמך אושר.'); },
  'cert-del': v => { pull(); dropCerts(c => c.id === v); vBizForm(); toast('ההסרה תקרה כשתלחצו על שמירה.'); },
  'cert-open': async v => {
    const c = D.certificates.find(x => x.id === v), w = open('', '_blank'); // opened before the wait, or the browser blocks it
    try { w.location = c.file ? URL.createObjectURL(c.file) : must(await sb.storage.from('papers').createSignedUrl(c.path, 300)).signedUrl; } catch (e) { w?.close(); throw e; }
  },
  'rev-del': v => sure('למחוק את הביקורת?', 'היא תרד מהעמוד של העסק והדירוג יתעדכן. אי אפשר לבטל.', 'rev', v, 'מחיקה'),
  'mem-add': () => { pull(); D.team.push({ id: crypto.randomUUID(), name: '', role: '', about: null, photo: null, coach: true }); vBizForm(); }, 'mem-del': v => { pull(); const [m] = D.team.splice(v, 1); dropCerts(c => c.member === m.id); vBizForm(); },
  'mem-up': v => { pull(); D.team.splice(v - 1, 0, ...D.team.splice(v, 1)); vBizForm(); }, 'mem-pic-del': v => { pull(); D.team[v].photo = null; delete D.team[v].file; vBizForm(); },
  'pic-del': v => { pull(); D.photos.splice(v, 1); vBizForm(); }, 'file-del': v => { pull(); D.files.splice(v, 1); vBizForm(); },
  'signup-csv': signupCsv, 'signup-del': v => sure('למחוק מהרשימה?', 'הנייד והמייל יימחקו ולא יקבלו עדכון על ההשקה. אי אפשר לבטל.', 'signup', v, 'מחיקה'),
  'sale-new': () => vSale(), 'sale-edit': v => vSale(S.sales.find(s => s.id === v)), 'sale-del': v => sure('למחוק את המכירה?', 'היא תרד מכל הסיכומים. אי אפשר לבטל.', 'sale', v, 'מחיקה'),
  paid: async v => { const s = S.sales.find(x => x.id === v); must(await sb.from('sales').update({ collected: !s.collected }).eq('id', v)); await reload(); },
  'mate-new': vMate, 'mate-pw': async v => { const p = S.team.find(x => x.id === v); sure('להנפיק סיסמה חדשה?', `הסיסמה הנוכחית של ${esc(nameOf(p) || p.email)} תפסיק לעבוד.`, 'mate-pw', v, 'הנפקה'); },
  'mate-del': v => { const p = S.team.find(x => x.id === v); sure('להסיר את הגישה?', `${esc(nameOf(p) || p.email)} לא יוכלו להיכנס לניהול. אפשר להוסיף אותם שוב בכל רגע.`, 'mate', v, 'הסרת גישה'); },
};
const DO = {
  launch: async () => { must(await sb.rpc('launch_app')); closeDlg(); await reload('הספירה התחילה.'); },
  ...BOOK_DO, news: sendNews, app: deleteApp, link: id => linkAccount(...id.split(':')),
  unlink: async id => { if (!await setOwner(S.biz.find(x => x.id === id), null)) throw CHANGED; closeDlg(); await reload('החשבון נותק. העסק נשאר אצלנו.'); },
  rev: async id => { if (!must(await sb.from('reviews').delete().eq('id', id).select('id')).length) throw { code: '42501' }; closeDlg(); await reload('הביקורת נמחקה.'); },
  biz: async id => { const b = S.biz.find(x => x.id === id); if (!must(await sb.from('businesses').delete().eq('id', id).select('id')).length) throw { code: '42501' }; const p = picsOf(b).map(picPath).filter(Boolean); if (p.length) await sb.storage.from('photos').remove(p); const f = b.certificates.map(c => c.path).filter(Boolean); if (f.length) await sb.storage.from('papers').remove(f); closeDlg(); await reload('העסק נמחק.'); },
  signup: async id => { must(await sb.from('launch_signups').delete().eq('id', id)); closeDlg(); await reload('נמחק מהרשימה.'); },
  sale: async id => { must(await sb.from('sales').delete().eq('id', id)); closeDlg(); await reload('המכירה נמחקה.'); },
  mate: async id => { if (!must(await sb.from('profiles').update({ staff_role: null }).eq('id', id).select('id')).length) throw { code: '42501' }; closeDlg(); await reload('הגישה הוסרה.'); },
  'mate-pw': async id => { const p = S.team.find(x => x.id === id), r = await staffCall({ action: 'reset', id }); vPass(nameOf(p) || p.email, p.email, r.password); },
};
const F = {
  login: async f => { const { error } = await sb.auth.signInWithPassword({ email: f.email.value.trim(), password: f.password.value }); if (error) return vLogin(why(error), f.email.value.trim()); await start(); },
  password: async f => { if (f.p1.value !== f.p2.value) throw { say: 'הסיסמאות לא זהות.' }; must(await sb.auth.updateUser({ password: f.p1.value, data: { must_change: false } })); closeDlg(); await load(); draw(); toast('הסיסמה נשמרה.'); },
  biz: saveBiz, news: checkNews,
  booktime: (f, form) => answer(form.dataset.id, true, new Date(`${f.day.value}T${f.at.value}`).toISOString()),
  app: async f => { await saveApp({ status: f.status.value, staff_note: f.note.value.trim() || null }); closeDlg(); draw(); toast('נשמר.'); },
  sale: async (f, form) => { const b = S.biz.find(x => x.id === f.business.value), old = S.sales.find(s => s.id === form.dataset.id), a = agorot(f.amount.value), c = agorot(f.commission.value);
    if (c > a) throw { say: 'העמלה גבוהה מהסכום ששולם.' };
    const row = { sold_on: f.sold_on.value, business_id: b?.id || null, business_name: b?.name || old.business_name, customer: f.customer.value.trim() || null, item: f.what.value.trim() || null, kind: f.kind.value, amount_agorot: a, commission_agorot: c, collected: f.collected.checked, note: f.note.value.trim() || null };
    must(old ? await sb.from('sales').update(row).eq('id', old.id) : await sb.from('sales').insert(row)); closeDlg(); await reload('המכירה נשמרה.'); },
  mate: async f => { const name = f.name.value.trim(), email = f.email.value.trim().toLowerCase(), r = await staffCall({ action: 'create', name, email, role: f.role.value }); await reload(); vPass(name, email, r.password); },
  sure: (f, form) => DO[form.dataset.do](form.dataset.id),
};
document.addEventListener('click', async e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  try { await A[el.dataset.act]?.(el.dataset.v, el); } catch (x) { console.warn(x); toast(why(x)); }
});
document.addEventListener('submit', async e => {
  const form = e.target; if (!form.dataset.form) return;
  e.preventDefault();
  const btn = $('button:not([type=button])', form), err = $('.err', form); btn.disabled = true; if (err) err.textContent = '';
  try { await F[form.dataset.form](form.elements, form); } catch (x) { console.warn(x); if (err) err.textContent = x.say || why(x); } finally { btn.disabled = false; }
});
document.addEventListener('input', e => {
  if (e.target.id === 'lq') { L.q = e.target.value; $('#lrows').innerHTML = linkRows(); return; }
  const k = e.target.dataset.f; if (!k) return;
  if (k === 'fee') { const f = e.target.form.elements; f.commission.value = f.amount.value ? fee(f.kind.value, agorot(f.amount.value)) / 100 : ''; }
  else if (k in S) { S[k] = e.target.value; draw(); }
});
document.addEventListener('change', async e => {
  const k = e.target.dataset.f;
  if (['lkind', 'oh', 'bkind', 'coach'].includes(k)) { pull(); vBizForm(); }
  if (k === 'cshow') D.certificates.find(c => c.id === e.target.dataset.v).shown = e.target.checked;
  if (k === 'cfile' && e.target.files[0]) {
    const f = e.target.files[0], [kind, member] = e.target.dataset.v.split(':'); pull();
    try {
      const file = f.type === 'application/pdf' ? f : await shrink(f, 2400);
      if (file.size > 10 * 1024 * 1024) toast('הקובץ גדול מ-10MB. בחרו קובץ קטן יותר.');
      else D.certificates.push({ id: crypto.randomUUID(), kind, member: member || null, name: PAPERS[kind] || 'תעודת מאמן/ת', shown: false, verified_at: null, file });
    } catch { toast('הקובץ לא נפתח. נסו PDF, JPG או PNG.'); }
    vBizForm();
  }
  if (k === 'spic' && e.target.files[0]) {
    const i = e.target.closest('.svc').dataset.i, f = e.target.files[0]; pull();
    try { const blob = await shrink(f); D.listings[i].file = { blob, src: URL.createObjectURL(blob) }; } catch { toast('התמונה לא נפתחה. נסו JPG או PNG.'); }
    vBizForm();
  }
  if (k === 'mpic' && e.target.files[0]) {
    const m = D.team[e.target.dataset.v], f = e.target.files[0]; pull();
    try { const blob = await shrink(f); m.file = { blob, src: URL.createObjectURL(blob) }; } catch { toast('התמונה לא נפתחה. נסו JPG או PNG.'); }
    vBizForm();
  }
  if (k === 'pics') {
    const files = [...e.target.files].slice(0, MAX_PICS - D.photos.length - D.files.length); pull();
    for (const f of files) try { const blob = await shrink(f); D.files.push({ blob, src: URL.createObjectURL(blob) }); } catch { toast('אחת התמונות לא נפתחה. נסו JPG או PNG.'); }
    vBizForm();
  }
});
const tip = e => { const g = e.target.closest?.('[data-tip]'), t = $('#tip'); if (!g) return t.classList.remove('on'); const r = g.getBoundingClientRect(); t.textContent = g.dataset.tip; t.style.left = Math.min(innerWidth - 90, Math.max(90, r.left + r.width / 2)) + 'px'; t.style.top = r.top + 30 + 'px'; t.classList.add('on'); };
document.addEventListener('mouseover', tip); document.addEventListener('focusin', tip);
start();
