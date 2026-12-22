{
/* Fitdar app prototype: one phone, all screens. Plain JS, hash per screen. */
const P={
 home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
 map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>',
 pulse:'<path d="M3 12h4l3-8 4 16 3-8h4"/>',
 wallet:'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M16 15h2"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
 bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
 chart:'<path d="M3 21h18M6 17v-6M11 17V5M16 17v-9M20 17v-4"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c.8-3.5 3.5-5 7-5s6.2 1.5 7 5M16 4.5a3.5 3.5 0 0 1 0 7M18 15c2 .7 3.4 2.3 4 5"/>',
 qr:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',
 store:'<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 4 2.6M10 20v-5h4v5"/>',
 coin:'<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.3 1.7 3 2 3 .8 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v2M12 16v2"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7"/>',
 back:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 chev:'<path d="M15 6l-6 6 6 6"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
 fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',
 bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 gift:'<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8S10.5 3 8 3.8C6 4.5 7 8 12 8zM12 8s1.5-5 4-4.2C18 4.5 17 8 12 8z"/>',
 watch:'<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 6l1-4h4l1 4M9 18l1 4h4l1-4M12 9.5V12l1.5 1"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
 out:'<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 8l-4 4 4 4M6 12h10"/>',
 heart:'<path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20z"/>',
 share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 cam:'<rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.5" r="3.5"/><path d="M9 7l1.5-3h3L15 7"/>',
 edit:'<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>',
 filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',
 list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
 msg:'<path d="M4 5h16v11H9l-5 4z"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4c0 3 2 4 4 4M16 6h4c0 3-2 4-4 4M12 13v4M8 21h8"/>',
 moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
 flower:'<circle cx="12" cy="7" r="3"/><circle cx="17" cy="12" r="3"/><circle cx="12" cy="17" r="3"/><circle cx="7" cy="12" r="3"/><circle cx="12" cy="12" r="1"/>',
 wave:'<path d="M2 15c2 0 2-1.5 4-1.5S8 15 10 15s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M2 19.5c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/><circle cx="15" cy="7" r="2.5"/><path d="M5 12l4-4 3 2"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/>',
 star2:'<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6L3.2 9.4l6.1-.8z"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
 apple:'<path d="M12 7c1-2.5 3-3 4-3 0 1.5-.8 3-3 3.5M8 8c-2.5 0-4 2-4 5 0 4 2.5 8 4.5 8 1.3 0 2-.7 3.5-.7s2.2.7 3.5.7c2 0 4.5-4 4.5-8 0-3-1.5-5-4-5-1.5 0-2.5.8-4 .8S9.5 8 8 8z"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3.5 6 3.5 9s-.5 6-3.5 9c-3-3-3.5-6-3.5-9S9 6 12 3z"/>',
 alert:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.01"/>',
 card:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/>',
 phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>'
};
const DIRECTIONAL=['back','chev','out','list']; /* mirrored in left-to-right languages */
const ic=(n,c='')=>`<svg class="i ${c} ${DIRECTIONAL.includes(n)?'dir':''}" viewBox="0 0 24 24" aria-hidden="true">${P[n]||''}</svg>`;
const starSvg='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6L3.2 9.4l6.1-.8z"/></svg>';
/* Fitdar commission in % by what is sold, before VAT. The server decides the real one (commission_for in the
 * database); these are for showing. MIN_FEE is 0 until a new minimum is agreed. */
const RATE={session:20,pass:20,membership:20,course:12,online:12};
const COM=RATE.session,VAT=18,MIN_FEE=0,MAX_FEE=250,TALK=600;
const fee=(n,kind='session')=>RATE[kind]==COM?Math.min(MAX_FEE,Math.max(MIN_FEE,n*COM/100)):n*RATE[kind]/100;
const vat=n=>n*VAT/100;
const KINDS={session:'אימון',pass:'כרטיסייה',membership:'מנוי',course:'קורס',online:'ליווי אונליין'};
const nis=n=>'₪'+n.toLocaleString('en-US');

const PLACES=[
 {id:'galim',name:'סטודיו גלים',cat:'פילאטיס מכשירים',area:'חיפה, כרמל',km:0.8,rate:4.9,n:38,price:80,icon:'flower',cls:'t-b',ver:1,x:64,y:50,tab:'gym',langs:['he','en']},
 {id:'box',name:'בוקס האוס',cat:'קרוספיט',area:'חיפה, הדר',km:1.4,rate:4.8,n:52,price:65,icon:'bolt',cls:'t-l',ver:1,x:40,y:42,tab:'gym',langs:['he','ar','en']},
 {id:'dana',name:'דנה כהן',cat:'מאמנת אישית',area:'בחוץ או בפארק',km:2.1,rate:5.0,n:21,price:180,ini:'דכ',cls:'t-k',ver:1,x:70,y:62,tab:'pt',langs:['he','ru']},
 {id:'yoga',name:'יוגה בגינה',cat:'יוגה',area:'חיפה, נווה שאנן',km:2.6,rate:4.6,n:12,price:55,icon:'sun',cls:'t-l',ver:0,x:82,y:36,tab:'gym',langs:['ar','he']},
 {id:'yam',name:'שחייה בים השקט',cat:'שחייה',area:'בת גלים',km:3.0,rate:4.7,n:17,price:70,icon:'wave',cls:'t-p',ver:0,x:28,y:30,tab:'gym',langs:['ru']},
 {id:'omar',name:'עומר חטיב',cat:'מאמן כוח',area:'נצרת + אונליין',km:5.2,rate:4.9,n:30,price:150,ini:'עח',cls:'t-b',ver:1,x:56,y:72,tab:'online',langs:['ar']},
 {id:'swim',kind:'course',name:'בית הספר לשחייה גל',cat:'קורס שחייה למבוגרים',area:'חיפה, כרמל',km:1.9,rate:4.8,n:16,price:960,trial:60,meets:12,months:3,icon:'wave',cls:'t-b',ver:1,x:74,y:24,tab:'course',langs:['he','ar','en'],
  about:'לומדים לשחות נכון, מהנשימה ועד ארבעת הסגנונות. קבוצה קבועה עם אותו מאמן לאורך כל הקורס.',
  facts:[['users','קבוצה קבועה','עד 8 משתתפים'],['cal','12 מפגשים','3 חודשים, פעם בשבוע'],['shield','מאמן מוסמך','מציל ומדריך שחייה']],
  groups:[['ראשון 19:00','3 מקומות','4 בינואר'],['רביעי 20:00','5 מקומות','7 בינואר'],['שישי 09:00','2 מקומות','9 בינואר']]},
 {id:'tri',kind:'online',name:'מאיה רז',cat:'ליווי ריצה וטריאתלון',area:'אונליין',rate:4.9,n:27,price:390,ini:'מר',cls:'t-k',ver:1,tab:'online',langs:['he','en','ru'],
  about:'תוכנית אישית לריצה או לטריאתלון, שמתעדכנת כל שבוע לפי האימונים שלכם. מתאימה גם למי שגר רחוק.',
  facts:[['pulse','תוכנית שבועית','דרך TrainingPeaks'],['msg','ליווי בצ׳אט','תשובה תוך יום'],['trophy','לקראת מטרה','מ-5 ק״מ ועד איש הברזל']]}
];
/* how far, and what the price is for: courses are sold whole, online programs by the month */
const where=p=>p.kind=='online'?'מכל מקום':`${p.km} ק״מ`;
const per=p=>p.kind=='online'?'לחודש':p.kind=='course'?'לקורס':'החל מ־';
const DEV=[
 {id:'apple',name:'Apple Watch',sub:'דרך Apple Health',bg:'#14161B',lbl:'',icon:'apple',gets:'אימונים, דופק, שינה'},
 {id:'garmin',name:'Garmin',sub:'Garmin Connect',bg:'#1868B7',lbl:'GARMIN',gets:'אימונים, מסלולים, דופק, שינה'},
 {id:'strava',name:'Strava',sub:'ריצה, רכיבה ושחייה',bg:'#FC4C02',lbl:'STRAVA',gets:'אימונים, מרחקים וקצב'},
 {id:'whoop',name:'WHOOP',sub:'התאוששות ועומס',bg:'#3A3D45',lbl:'WHOOP',gets:'התאוששות, שינה, עומס יומי'}
];
const SCREENS=[
 ['welcome','מסך פתיחה','בחירה: מתאמן או שותף'],
 ['t-auth','הרשמה וכניסה','מתאמנים'],['t-details','הפרטים שלי','מתאמנים'],['t-onb','התאמה אישית','מתאמנים'],['t-devices','חיבור שעון ואפליקציות','מתאמנים'],
 ['t-home','בית','מתאמנים'],['t-search','חיפוש: רשימה','מתאמנים'],['t-map','חיפוש: מפה','מתאמנים'],['t-now','פנוי עכשיו','מתאמנים'],['t-place','עמוד מקום','מתאמנים'],
 ['t-book','הזמנת אימון','מתאמנים'],['t-ticket','קוד כניסה','מתאמנים'],['t-join','הרשמה לקורס או לליווי','מתאמנים'],['t-joined','נרשמתם','מתאמנים'],['t-activity','הפעילות שלי','מתאמנים'],['t-wallet','ארנק והטבות','מתאמנים'],['t-pay','תשלומים וחשבוניות','מתאמנים'],['t-profile','פרופיל','מתאמנים'],
 ['p-auth','הרשמה וכניסה','שותפים'],['p-home','לוח בקרה','שותפים'],['p-customers','לקוחות','שותפים'],['p-scan','סריקת קוד כניסה','שותפים'],['p-listing','העסק שלי','שותפים'],['p-money','עמלות ותשלומים','שותפים']
];
/* Languages. One list for everything: the app itself, what trainees speak, what businesses serve in. */
const LANGS=[['he','עברית'],['ar','العربية'],['ru','Русский'],['en','English']];
const langNames=l=>LANGS.filter(([k])=>l.includes(k)).map(([,n])=>n).join(' · ');
const rtl=()=>S.ui=='he'||S.ui=='ar';
/* a place is suggested when it serves in at least one language the trainee speaks */
const suits=p=>p.langs.some(l=>S.langs.includes(l));
const S={ui:'he',langs:['he'],langsSet:false,blangs:['he','en'],blangsSet:false,query:'',noshow:false,scr:'welcome',sheet:'',toast:'',auth:'up',onb:0,sports:['פילאטיס','ריצה'],goal:'להתחזק',w:{status:{},direct:{},workouts:[],recovery:{},failed:[]},wbusy:'',tab:'all',day:0,slot:2,pts:true,period:'m',cust:'all',scan:0,biz:'studio',modes:['own'],pass:8,rated:false,place:'galim',km:5,city:'חיפה',user:null,busy:'',f:{},err:{},ok:{},pay:null,group:0};
const SAMPLE_TRAINEE={sports:S.sports,goal:S.goal,city:S.city,km:S.km};
const hist=[];
/* the signed-in person (AppUser in src/account.ts); the sample trainee is shown until someone signs in */
const esc=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const myName=()=>S.user?esc(`${S.user.first} ${S.user.last}`.trim()||S.user.email.split('@')[0]):'נועה לוי';
const myFace=(px=44)=>S.user&&S.user.photo?`<img class="av" src="${esc(S.user.photo)}" alt="" style="width:${px}px;height:${px}px">`:`<span class="av" style="width:${px}px;height:${px}px;font-size:${Math.round(px*.38)}px">${[...tr(myName())][0]}</span>`;
const bizName=()=>S.user&&S.user.business?esc(S.user.business.name):'סטודיו גלים';
/* what a trainee must fill in before starting */
const complete=u=>!!(u.first&&u.last&&u.phone&&u.email&&u.photo);
const traineeStart=()=>!S.user?'t-home':!complete(S.user)?'t-details':!S.user.onboarded?'t-onb':'t-home';

/* shared pieces */
const back=(to,title,end='')=>`<div class="top"><button class="ib" data-act="back:${to}" aria-label="חזרה">${ic('back')}</button><div class="b" style="font-size:17px">${title}</div>${end||'<span style="width:44px"></span>'}</div>`;
const tTabs=on=>`<nav class="tabs" aria-label="ניווט">${[['t-home','home','בית'],['t-search','search','חיפוש'],['t-activity','pulse','פעילות'],['t-wallet','wallet','ארנק'],['t-profile','user','פרופיל']].map(([s,i,l])=>`<button data-go="${s}" class="${on==s?'on':''}">${ic(i)}${l}</button>`).join('')}</nav>`;
const pTabs=on=>`<nav class="tabs" aria-label="ניווט">${[['p-home','chart','לוח בקרה'],['p-customers','users','לקוחות'],['p-scan','qr','סריקה',1],['p-listing','store','העסק שלי'],['p-money','coin','כספים']].map(([s,i,l,f])=>f?`<button data-go="${s}" aria-label="${l}"><span class="fab">${ic(i)}</span>${l}</button>`:`<button data-go="${s}" class="${on==s?'on':''}">${ic(i)}${l}</button>`).join('')}</nav>`;
const sw=(on,act)=>`<button class="switch ${on?'on':''}" data-act="${act}" role="switch" aria-checked="${!!on}" aria-label="הפעלה"></button>`;
const thumb=(p,sz=64)=>p.ini?`<span class="tile ${p.cls}" style="width:${sz}px;height:${sz}px;border-radius:50%;font-weight:900;font-size:${sz/2.8}px">${p.ini}</span>`:`<span class="tile ${p.cls}" style="width:${sz}px;height:${sz}px">${ic(p.icon)}</span>`;
const rating=p=>`<span class="star">${starSvg}${p.rate.toFixed(1)}</span>`;
const ver=`<span class="verified">${ic('shield')}שותף מאומת</span>`;
const langLine=p=>`<span class="small langs ${suits(p)?'':'off'}">${ic('globe')}<bdi>${langNames(p.langs)}</bdi></span>`;
const langChips=(act,on)=>`<div class="chips wrap" role="group">${LANGS.map(([k,n])=>`<button class="chip ${on.includes(k)?'on':''}" data-act="${act}:${k}" aria-pressed="${on.includes(k)}" lang="${k}">${on.includes(k)?ic('check'):''}${n}</button>`).join('')}</div>`;
/* form fields: what is typed lives in S.f, so it survives a redraw; render() fills it back in */
const field=(k,label,attrs='',ltr)=>`<div class="field"><label for="f-${k}">${label}</label><input id="f-${k}" data-f="${k}" ${attrs} ${ltr?`dir="ltr" style="text-align:${rtl()?'right':'left'}"`:''} ${S.err[k]?`aria-invalid="true" aria-describedby="e-${k}"`:''}>${S.err[k]?`<span class="ferr" id="e-${k}">${S.err[k]}</span>`:''}</div>`;
const agree=(k,html)=>`<label class="row small" style="gap:10px;margin:4px 0 16px;color:var(--ink)"><input type="checkbox" data-ok="${k}" style="width:22px;height:22px;flex:none;accent-color:#2B5CFF"><span>${html}${S.err[k]?`<span class="ferr" style="display:block">${S.err[k]}</span>`:''}</span></label>`;
const legal=(k,l)=>`<button class="b" style="color:var(--blue);text-decoration:underline" data-act="legal:${k}">${l}</button>`;
const social=()=>`<div class="col" style="gap:8px;margin-bottom:16px">${[['apple',ic('apple'),'Apple'],['google','<b style="color:var(--blue);font-size:19px">G</b>','Google']].map(([k,i,l])=>`<button class="btn ghost" data-act="login:${k}" ${S.busy?'disabled':''}>${S.busy==k?'מתחברים…':`${i}המשך עם ${l}`}</button>`).join('')}</div>`;
const mailFields=()=>field('email','מייל','type="email" inputmode="email" autocomplete="username" autocapitalize="off" autocorrect="off"',1)+field('pass',S.auth=='up'?'סיסמה (לפחות 8 תווים)':'סיסמה',`type="password" autocomplete="${S.auth=='up'?'new-password':'current-password'}"`,1);
const forgot='<p class="small" style="margin:0 0 16px"><button class="b" style="color:var(--blue);min-height:44px" data-act="forgot">שכחתי סיסמה</button></p>';
const placeRow=p=>`<button class="card row" data-place="${p.id}" style="width:100%;text-align:start">${thumb(p)}<span class="col grow"><span class="row" style="gap:6px"><span class="b" style="font-size:17px">${p.name}</span></span><span class="small">${p.cat} · ${p.area}</span><span class="row" style="gap:8px;margin-top:4px"><span class="pill">${where(p)}</span>${rating(p)}<span class="small">(${p.n})</span>${p.ver?`<span class="verified" aria-label="שותף מאומת">${ic('shield')}</span>`:''}</span>${langLine(p)}</span><span class="col" style="align-items:flex-end">${p.kind?'':'<span class="small">החל מ־</span>'}<span class="b">${nis(p.price)}</span>${p.kind?`<span class="small">${per(p)}</span>`:''}</span></button>`;
/* watch and apps: S.w is what the iPhone app really read (src/wearables.ts) */
const isOn=id=>S.w.status[id]=='on';
const onCount=()=>DEV.filter(d=>isOn(d.id)).length;
const devLogo=d=>`<span class="lg" style="background:${d.bg}">${d.icon?ic(d.icon):d.lbl}</span>`;
const hhmm=t=>new Date(t).toLocaleTimeString('he-IL',{hour:'2-digit',minute:'2-digit'});
const devList=()=>DEV.map(d=>{const st=S.w.status[d.id];
 const sub=st=='on'?(S.w.failed.includes(d.id)?'מחובר · לא הצלחנו לעדכן כרגע':`מחובר · עודכן ב-${hhmm(S.w.syncedAt)}`):st=='waiting'?'ממתין לנתונים ראשונים':d.sub;
 const end=S.wbusy==d.id?'<span class="small b">מתחבר…</span>':st=='on'?`<button class="pill bl" style="min-height:44px" data-act="dev:${d.id}">${ic('check')}מחובר</button>`:`<button class="btn sm${st=='waiting'?' ghost" style="background:var(--paper)':''}" data-act="dev:${d.id}">${st=='waiting'?'פרטים':'חיבור'}</button>`;
 return `<div class="card dev">${devLogo(d)}<span class="col grow"><span class="b">${d.name}</span><span class="small">${sub}</span></span>${end}</div>`}).join('');
const SPORT=[[/walk|hik/i,'הליכה'],[/run/i,'ריצה'],[/cycl|ride|bik|spin/i,'רכיבה'],[/swim/i,'שחייה'],[/pilates|barre/i,'פילאטיס'],[/yoga/i,'יוגה'],[/box/i,'אגרוף'],[/martial|wrestl/i,'אומנויות לחימה'],[/interval|hiit|cross_?-?fit|functional/i,'אימון פונקציונלי'],[/strength|weight|power/i,'אימון כוח'],[/danc/i,'ריקוד'],[/surf/i,'גלישה'],[/pickleball/i,'פיקלבול'],[/tennis|padel/i,'טניס'],[/row/i,'חתירה'],[/soccer/i,'כדורגל'],[/basketball/i,'כדורסל'],[/elliptical/i,'אליפטיקל'],[/stair/i,'מדרגות']];
const sportName=t=>(SPORT.find(([r])=>r.test(t))||[0,'אימון'])[1];
const SRC={apple:['#14161B','AW'],garmin:['#1868B7','GRMN'],strava:['#FC4C02','STRV'],whoop:['#3A3D45','WHP'],other:['#5B5F6B','APP']};
const LOCALE={he:'he-IL',ar:'ar-u-nu-latn',ru:'ru-RU',en:'en-GB'};
const dayStart=t=>new Date(t).setHours(0,0,0,0);
const dayName=t=>{const n=Math.round((dayStart(Date.now())-dayStart(t))/864e5);return n==0?'היום':n==1?'אתמול':n<7?new Date(t).toLocaleDateString(LOCALE[S.ui],{weekday:'long'}):new Date(t).toLocaleDateString(LOCALE[S.ui],{day:'numeric',month:'long'})};
const xp=w=>Math.floor(w.minutes/10)*10;
const watchRow=w=>{const[c,l]=SRC[w.source];return `<span class="src" style="background:${c}">${l}</span><span class="col grow"><span class="b">${sportName(w.type)}${w.km>=.1?` · ${w.km.toFixed(1)} ק״מ`:''}</span><span class="small">${dayName(w.start)} ${hhmm(w.start)} · ${w.minutes} דק׳${w.heartRate?` · דופק ממוצע ${w.heartRate}`:''}</span></span>${xp(w)?`<span class="pill">+${xp(w)} XP</span>`:''}`};
function qr(){let s=7,o='';const r=()=>(s=(s*9301+49297)%233280)/233280,n=25;const f=(x,y)=>x<8&&y<8||x>n-9&&y<8||x<8&&y>n-9;for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(!f(x,y)&&r()>.5)o+=`<rect x="${x}" y="${y}" width="1" height="1"/>`;const F=(x,y)=>`<rect x="${x+.5}" y="${y+.5}" width="6" height="6" fill="none" stroke="#14161B" stroke-width="1"/><rect x="${x+2}" y="${y+2}" width="3" height="3"/>`;return `<svg class="qr" viewBox="-1 -1 ${n+2} ${n+2}" role="img" aria-label="קוד QR לכניסה"><g fill="#14161B">${o}${F(0,0)}${F(n-7,0)}${F(0,n-7)}</g></svg>`}

/* ---------- screens ---------- */
const V={};
V.welcome=()=>`<div class="screen"><div class="body hero-w" style="padding-top:60px">
 <div class="seg uil" role="group" aria-label="שפת האפליקציה">${LANGS.map(([k,n])=>`<button class="${S.ui==k?'on':''}" data-act="ui:${k}" lang="${k}">${n}</button>`).join('')}</div>
 <img src="fitdar-wordmark-black.svg" alt="Fitdar" style="height:40px;align-self:center">
 <div class="welcome-art">
  <span class="radar" style="width:300px;height:300px"></span><span class="radar" style="width:210px;height:210px"></span><span class="radar" style="width:120px;height:120px;background:#EEF2FF"></span><span class="sweep"></span>
  <img src="fitdar-mark-blue.svg" alt="" style="width:64px;position:relative">
  <span class="wpin" style="top:16%;right:4%;--at:.4s"><i></i>פילאטיס · ₪80</span>
  <span class="wpin" style="top:30%;left:0;--at:3.3s"><i style="background:var(--blue)"></i>מאמנת אישית</span>
  <span class="wpin" style="bottom:20%;right:10%;--at:1.6s"><i></i>קרוספיט · 1.4 ק״מ</span>
  <span class="wpin" style="bottom:10%;left:8%;--at:2.4s"><i style="background:var(--blue)"></i>יוגה בגינה</span>
 </div>
 <h2 class="t" style="text-align:center;font-size:30px">מוצאים <span class="mark">איפה להתאמן</span><br>קרוב אליכם.</h2>
 <p class="sub" style="text-align:center">חדרי כושר, סטודיו ומאמנים אישיים במקום אחד.</p>
 <div class="col" style="gap:10px">
  <button class="btn lime" data-go="t-auth">${ic('heart')}אני רוצה להתאמן</button>
  <button class="btn line" data-go="p-auth">${ic('store')}אני שותף: עסק או מאמן/ת</button>
 </div>
 <p class="small" style="text-align:center;margin:14px 0 0">כבר רשומים? <button class="b" style="color:var(--blue)" data-go="t-auth" data-auth="in">כניסה</button></p>
</div></div>`;

V['t-auth']=()=>`<div class="screen"><div class="body">${back('welcome','מתאמנים')}
 <h2 class="t">${S.auth=='up'?'בואו נתחיל לזוז':'טוב לראות אתכם שוב'}</h2><p class="sub">${S.auth=='up'?'חשבון אחד לכל המקומות, הנקודות וההטבות.':'כניסה לחשבון המתאמן שלכם.'}</p>
 <div class="seg" style="margin-bottom:16px"><button class="${S.auth=='up'?'on':''}" data-act="auth:up">הרשמה</button><button class="${S.auth=='in'?'on':''}" data-act="auth:in">כניסה</button></div>
 ${social()}
 <p class="small" style="text-align:center;margin:0 0 12px">או עם מייל וסיסמה</p>
 ${mailFields()}
 ${S.auth=='in'?forgot:''}
 <button class="btn" data-act="mail:t" ${S.busy?'disabled':''}>${S.busy=='mail'?'רגע…':S.auth=='up'?'יצירת חשבון':'כניסה'}</button>
 <p class="note" style="margin-top:14px"><span>בהרשמה אתם מאשרים:</span> ${legal('terms','תנאי השימוש')} · ${legal('privacy','מדיניות הפרטיות')}</p>
 <button class="small b" style="display:block;margin:10px auto 0;min-height:44px" data-go="t-home">להציץ בלי הרשמה</button>
</div></div>`;

V['t-details']=()=>{const ph=S.f.photo||S.user&&S.user.photo;return `<div class="screen"><div class="body">${back('t-profile','הפרטים שלי')}
 <h2 class="t">נעים להכיר</h2><p class="sub">כל השדות חובה. העסק שבו תזמינו ידע מי מגיע.</p>
 <label class="face">${ph?`<img src="${esc(ph)}" alt="">`:`<span>${ic('cam')}</span>`}<b>${ph?'החלפת תמונה':'הוספת תמונה'}</b><input type="file" accept="image/*" data-photo aria-label="תמונת פרופיל"></label>
 ${S.err.photo?`<p class="ferr" style="text-align:center;margin:-8px 0 12px">${S.err.photo}</p>`:''}
 ${field('first','שם פרטי','autocomplete="given-name" maxlength="60"')}
 ${field('last','שם משפחה','autocomplete="family-name" maxlength="60"')}
 ${field('phone','טלפון נייד','type="tel" inputmode="tel" autocomplete="tel" placeholder="050-0000000"',1)}
 ${S.user?`<div class="field"><label for="f-mail">מייל</label><input id="f-mail" data-f="mail" readonly dir="ltr" style="text-align:${rtl()?'right':'left'};background:transparent"></div>`:field('email','מייל','type="email" inputmode="email"',1)}
 <p class="note" style="margin:0 0 14px">${ic('lock')} התמונה והטלפון נראים רק לעסקים שהזמנתם אצלם.</p>
 <button class="btn" data-act="details" ${S.busy?'disabled':''}>${S.busy=='details'?'שומרים…':S.user&&S.user.onboarded?'שמירה':'המשך'}</button>
</div></div>`};

V['t-onb']=()=>{const st=S.onb;const sp=['פילאטיס','יוגה','קרוספיט','חדר כושר','ריצה','שחייה','אגרוף','גלישה','מאמן/ת אישי/ת','ריקוד','טניס','רכיבה'];
 const body=st==0?`<h2 class="t">אילו שפות אתם מדברים?</h2><p class="sub">סמנו את כל השפות שנוח לכם להתאמן בהן. נציע לכם מקומות שמדברים לפחות אחת מהן.</p>${langChips('lang',S.langs)}<p class="note" style="margin-top:14px">אפשר לשנות בכל רגע בפרופיל.</p>`
 :st==1?`<h2 class="t">מה בא לכם לעשות?</h2><p class="sub">בחרו כמה שרוצים. נתאים לכם המלצות.</p><div class="chips wrap">${sp.map(x=>`<button class="chip ${S.sports.includes(x)?'on':''}" data-act="sport:${x}">${x}</button>`).join('')}</div>`
 :st==2?`<h2 class="t">איפה ומה המטרה?</h2><p class="sub">אפשר לשנות בכל רגע.</p><div class="field"><label for="ct">איפה אתם מתאמנים?</label><input id="ct" value="${esc(S.city)}"></div><div class="field"><label for="rd">מרחק: עד <span id="km">${S.km}</span> ק״מ</label><input id="rd" type="range" min="1" max="30" value="${S.km}" style="min-height:30px;border:0;padding:0;accent-color:#2B5CFF"></div><label class="b" style="font-size:14px;display:block;margin:6px 0 8px">המטרה שלי</label><div class="chips wrap">${['להתחיל לזוז','להתחזק','לרדת במשקל','להתכונן לתחרות','גמישות ונשימה'].map(x=>`<button class="chip ${S.goal==x?'on':''}" data-act="goal:${x}">${x}</button>`).join('')}</div>`
 :`<h2 class="t">מתאמנים עם שעון?</h2><p class="sub">חברו אותו ונספור כל אימון: גם הריצה של הבוקר נכנסת לרצף ול-XP.</p>${devList()}<p class="note" style="margin-top:12px">${ic('lock')} אנחנו רק קוראים נתונים ולא משתפים אותם עם עסקים בלי אישור שלכם.</p>`;
 return `<div class="screen"><div class="body">${back('t-auth','התאמה אישית',`<button class="small b" data-act="onbdone" style="min-width:44px;min-height:44px">דלגו</button>`)}<div class="steps">${[0,1,2,3].map(i=>`<i class="${i<=st?'on':''}"></i>`).join('')}</div>${body}
 <div style="margin-top:22px"><button class="btn" data-act="${st<3?'onb:next':'onbdone'}" ${S.busy?'disabled':''}>${st<3?'המשך':S.busy=='onb'?'שומרים…':'סיימנו, יאללה'}</button></div></div></div>${S.sheet}`};

V['t-devices']=()=>{const any=onCount();return `<div class="screen"><div class="body">${back('t-profile','שעון ואפליקציות')}
 <h2 class="t">כל אימון נספר</h2><p class="sub">חברו את השעון או האפליקציה שלכם. אימונים מהם נכנסים לרצף, ל-XP ולסיכום השבועי.</p>
 ${devList()}
 <h3 class="st">מה מסונכרן</h3>
 <div class="card list">${[['pulse','אימונים','סוג, משך ומרחק'],['heart','דופק','דופק באימון ודופק במנוחה'],['moon','שינה','הלילה האחרון, אם השעון מודד שינה'],['trophy','XP ורצף','10 XP על כל 10 דקות אימון']].map(([i,a,b])=>`<div class="it"><span class="tile t-p" style="width:44px;height:44px;border-radius:12px">${ic(i)}</span><span class="col"><span class="b">${a}</span><span class="small">${b}</span></span></div>`).join('')}</div>
 <p class="note" style="margin-top:12px">${ic('lock')} ${any} מחוברים. אפשר לנתק בכל רגע. הנתונים נשארים אצלכם ולא מועברים לעסקים בלי אישור.</p>
</div>${tTabs('t-profile')}</div>`};

V['t-home']=()=>{const g=onCount(),last=S.w.workouts[0];return `<div class="screen"><div class="body">
 <div class="top"><img class="wm" src="fitdar-wordmark-black.svg" alt="Fitdar"><div class="acts"><button class="ib" aria-label="התראות">${ic('bell')}<span class="dot"></span></button><button data-go="t-profile" aria-label="פרופיל">${myFace()}</button></div></div>
 <h2 class="t">בוקר טוב, <bdi>${tr(myName()).split(' ')[0]}</bdi></h2><p class="sub">יום שני, 21 בדצמבר · 14° ונעים לריצה</p>
 <div class="streak"><div class="row"><span class="tile t-k" style="width:48px;height:48px;border-radius:14px">${ic('fire')}</span><span class="col grow"><span class="b" style="font-size:19px">רצף של 4 שבועות</span><span style="font-size:14px">עוד אימון אחד השבוע ושומרים עליו</span></span><span class="col" style="align-items:flex-end"><span class="b">רמה 3</span><span style="font-size:13px">640/1000 XP</span></span></div>
 <div class="wk">${['א','ב','ג','ד','ה','ו','ש'].map((d,i)=>`<span class="${[0,1].includes(i)?'d':''}">${d}</span>`).join('')}</div></div>
 <h3 class="st">האימון הבא <button data-go="t-ticket">קוד כניסה</button></h3>
 <div class="next row">${thumb(PLACES[0],56)}<span class="col grow"><span class="b">פילאטיס מכשירים</span><span class="small">סטודיו גלים · מחר 07:00</span><span class="small">0.8 ק״מ · 12 דק׳ הליכה</span></span><button class="ib" style="background:var(--lime)" data-go="t-ticket" aria-label="קוד כניסה">${ic('qr')}</button></div>
 ${g?`<h3 class="st">מהשעון שלך</h3><div class="card row">${last?watchRow(last):`<span class="small">מחובר. האימון הבא שלך יופיע כאן.</span>`}</div>`:''}
 <button class="card row" data-go="t-now" style="width:100%;margin-top:16px;text-align:start;border:2px solid var(--blue)"><span class="tile t-b" style="width:48px;height:48px;border-radius:14px">${ic('bolt')}</span><span class="col grow"><span class="b" style="font-size:17px">פנוי עכשיו · ${NOW.filter(nowSuits).length} אימונים</span><span class="small">מתחילים בשעתיים הקרובות, עד ${S.km} ק״מ ממך</span></span>${ic('chev')}</button>
 <div class="offer" style="margin-top:16px"><span class="pct">20%</span><span class="col grow"><span class="b">הנחה על האימון הראשון</span><span style="font-size:14px;color:#DCE4FF">בכל מקום חדש, רק כשמזמינים דרך Fitdar</span></span>${ic('chev')}</div>
 <h3 class="st">לחזור לאימון <button data-go="t-activity">היסטוריה</button></h3>
 <div class="chips">${[PLACES[1],PLACES[3]].map(p=>`<button class="chip" data-place="${p.id}" style="padding-inline-start:6px">${thumb(p,30)}${p.cat} · ${p.name}</button>`).join('')}</div>
 <h3 class="st">קרוב אליך <button data-go="t-map">למפה</button></h3>
 ${PLACES.some(suits)?'':noMatch()}<div class="hs">${PLACES.filter(p=>suits(p)&&!p.kind).slice(0,4).map(p=>`<button class="pc" data-place="${p.id}" style="text-align:start"><span class="cover ${p.cls}" style="display:grid">${p.ini?`<b style="font-size:34px">${p.ini}</b>`:ic(p.icon)}<span class="pill w">${p.km} ק״מ</span></span><span class="in col"><span class="b">${p.name}</span><span class="small">${p.cat}</span><span class="row" style="gap:6px;margin-top:4px">${rating(p)}<span class="small">· מ־${nis(p.price)}</span></span></span></button>`).join('')}</div>
 ${PLACES.some(p=>p.kind&&suits(p))?`<h3 class="st">קורסים וליווי לאורך זמן</h3>${PLACES.filter(p=>p.kind&&suits(p)).map(placeRow).join('')}`:''}
 <button class="card row" data-go="t-wallet" style="width:100%;margin-top:16px;text-align:start"><span class="tile t-l" style="width:48px;height:48px;border-radius:14px">${ic('coin')}</span><span class="col grow"><span class="b">320 נקודות בארנק</span><span class="small">שווה ₪32 בהזמנה הבאה</span></span>${ic('chev')}</button>
</div>${tTabs('t-home')}</div>`};

const searchTop=map=>`<div class="field" style="margin:0 0 10px;position:relative" ${map?'data-go="t-search"':''}><input id="sq" aria-label="חיפוש" value="${esc(S.query)}" ${map?'readonly':''} placeholder="מה בא לכם? פילאטיס, מאמן, שחייה…" style="padding-inline-start:46px;border:0"><span style="position:absolute;inset-inline-start:14px;top:15px;color:var(--mute)">${ic('search')}</span></div>
 <div class="chips"><button class="chip" data-go="t-now" style="background:var(--blue);color:#fff">${ic('bolt')}עכשיו</button>${[['all','הכול'],['pt','מאמנים אישיים'],['gym','חדרי כושר וסטודיו'],['course','קורסים'],['online','אונליין']].map(([k,l])=>`<button class="chip ${S.tab==k?'on':''}" data-act="tab:${k}">${l} <span style="opacity:.6">${PLACES.filter(p=>(k=='all'||p.tab==k)&&suits(p)).length}</span></button>`).join('')}</div>`;
/* the text search finds every place, in any app language, also the ones we do not suggest */
const found=p=>{const q=S.query.trim().toLowerCase();return !q||[p.name,p.cat,p.area].some(t=>(t+' '+tr(t)).toLowerCase().includes(q))};
const inTab=()=>PLACES.filter(p=>(S.tab=='all'||p.tab==S.tab)&&found(p));
const onMap=()=>inTab().filter(p=>p.kind!='online').filter(p=>S.query.trim()||suits(p));
const noMatch=()=>`<div class="card"><div class="b">עוד אין כאן מקומות בשפות שבחרתם</div><p class="small" style="margin:4px 0 12px">מקומות חדשים מצטרפים כל הזמן. אפשר גם להוסיף שפה.</p><button class="btn sm" data-act="langs">השפות שלי</button></div>`;
const results=()=>{const near=inTab().filter(suits),far=inTab().filter(p=>!suits(p));return `
 <div class="row" style="justify-content:space-between;margin:14px 0 10px"><span class="small b">${S.tab=='online'?`${near.length} אפשרויות אונליין`:near.length==1?'מקום אחד בחיפה והסביבה':`${near.length} מקומות בחיפה והסביבה`}</span><span class="small">מיון: הכי קרוב</span></div>
 ${near.map(placeRow).join('')||(far.length?'':S.query.trim()?`<div class="card"><div class="b">לא מצאנו מקום כזה</div><p class="small" style="margin:4px 0 0">נסו מילה אחרת או סוג אימון.</p></div>`:'')||(S.query.trim()?'':noMatch())}
 <p class="note" style="margin-top:12px">שותפים מאומתים מופיעים ראשונים. דירוגים רק ממי שהזמין דרך Fitdar.</p>
 ${far.length?`<h3 class="st">עוד מקומות, בשפות אחרות</h3><p class="small" style="margin:-4px 0 10px">השירות כאן ניתן בשפה שלא סימנתם, ולכן אולי פחות יתאים לכם. <button class="b" style="color:var(--blue)" data-act="langs">השפות שלי</button></p><div class="far">${far.map(placeRow).join('')}</div>`:''}`};
V['t-search']=()=>`<div class="screen"><div class="body">
 <div class="top"><h2 class="t" style="margin:0">חיפוש</h2><div class="acts"><button class="ib" aria-label="מסננים">${ic('filter')}</button><button class="ib" data-go="t-map" aria-label="מפה">${ic('map')}</button></div></div>
 ${searchTop()}
 <div id="res" style="padding-bottom:56px">${results()}</div>
</div><button class="btn sm" data-go="t-map" style="position:absolute;bottom:104px;left:50%;transform:translateX(-50%);background:var(--ink);border-radius:99px;box-shadow:0 8px 20px -8px #000">${ic('map')}מפה</button>${tTabs('t-search')}</div>`;

V['t-map']=()=>{const L=onMap(),sel=L.find(p=>p.id==S.place)||L[0];return `<div class="screen"><div class="body" style="padding:0;position:relative;overflow:hidden">
 <div class="map"><svg class="bg" viewBox="0 0 390 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <path d="M0 0H110C80 120 130 210 95 330S40 560 70 700H0Z" fill="#D6E2FF"/>
  <path d="M250 120c40-20 90 0 100 40s-30 60-70 55-60-75-30-95zM150 470c30-15 70 5 70 35s-40 45-70 30-25-50 0-65z" fill="#DCEAC6"/>
  <g stroke="#fff" stroke-linecap="round" fill="none"><path d="M120 0C150 200 170 400 150 700" stroke-width="12"/><path d="M110 260C220 240 300 280 390 250" stroke-width="10"/><path d="M200 0v700M300 0c-20 200 20 400 0 700M120 420h270M140 120h250M160 580h230" stroke-width="5"/></g>
 </svg>
 <span class="me" style="top:52%;left:52%"></span>
 ${L.map(p=>`<button class="ppin ${p.id==sel.id?'on':''}" data-act="pick:${p.id}" style="top:${p.y}%;right:${p.x}%"><span class="d ${p.cls}">${p.ini||ic(p.icon)}</span>${nis(p.price)}</button>`).join('')}
 </div>
 <div style="position:absolute;top:52px;left:14px;right:14px">${searchTop(1)}</div>
 <div style="position:absolute;bottom:12px;left:14px;right:14px"><div class="row" style="justify-content:space-between;margin-bottom:8px"><span class="pill w">${L.length} מקומות באזור הזה</span><button class="btn sm" data-go="t-search" style="background:var(--ink);border-radius:99px">${ic('list')}רשימה</button></div>${sel?placeRow(sel):noMatch()}</div>
</div>${tTabs('t-search')}</div>`};

const NOW=[
 {p:'box',what:'קרוספיט ערב',start:'20:00',in:'בעוד 15 דק׳',left:2,of:14,price:65},
 {p:'galim',what:'פילאטיס מכשירים',start:'20:15',in:'בעוד 30 דק׳',left:1,of:8,price:80},
 {p:'dana',what:'אימון אישי בפארק',start:'20:30',in:'בעוד 45 דק׳',left:1,of:1,price:180},
 {p:'yoga',what:'יוגה רכה לפני שינה',start:'20:45',in:'בעוד שעה',left:6,of:12,price:55},
 {p:'omar',what:'אימון כוח אונליין',start:'21:00',in:'בעוד שעה ורבע',left:4,of:10,price:60},
 {p:'yam',what:'שחייה חופשית',start:'21:15',in:'בעוד שעה וחצי',left:9,of:20,price:40},
 {p:'box',what:'קרוספיט מאוחר',start:'21:30',in:'בעוד שעה ו-45',left:5,of:14,price:65}];
const nowSuits=n=>suits(PLACES.find(p=>p.id==n.p));
V['t-now']=()=>{const win=S.win||2,L=NOW.filter((n,i)=>win==1?i<3:true).filter(nowSuits);return `<div class="screen"><div class="body">${back('t-home','פנוי עכשיו')}
 <div class="row" style="gap:10px;margin-bottom:6px"><span class="tile t-b" style="width:52px;height:52px;border-radius:16px">${ic('bolt')}</span><span class="col grow"><span class="b" style="font-size:22px">עכשיו 19:45</span><span class="small">מה מתחיל בקרוב ויש בו מקום</span></span></div>
 <div class="seg" style="margin:12px 0">${[[1,'בשעה הקרובה'],[2,'עד שעתיים'],[3,'עד 23:00']].map(([k,l])=>`<button class="${win==k?'on':''}" data-act="win:${k}">${l}</button>`).join('')}</div>
 <div class="chips" style="margin-bottom:12px">${['עד 5 ק״מ','הכול','סטודיו וחדר כושר','מאמנים','אונליין'].map((x,i)=>`<span class="chip ${i==1?'on':''}">${x}</span>`).join('')}</div>
 ${L.map(n=>{const p=PLACES.find(x=>x.id==n.p);return `<div class="card"><div class="row">${thumb(p,52)}<span class="col grow"><span class="b">${n.what}</span><span class="small">${p.name} · ${p.tab=='online'?'אונליין':p.km+' ק״מ'}</span></span><span class="col" style="align-items:flex-end"><span class="b" style="font-size:20px">${n.start}</span><span class="small" style="color:var(--blue);font-weight:700">${n.in}</span></span></div>
 <div class="row" style="margin-top:12px;gap:8px"><span class="pill ${n.left<=2?'':'g'}">${n.left==1?'מקום אחרון':`נשארו ${n.left} מקומות`}</span><span class="small grow">${nis(n.price)}</span><button class="btn sm" data-act="quick:${n.p}">הזמנה מהירה</button></div></div>`}).join('')||noMatch()}
 <p class="note" style="margin-top:12px">ההזמנה המהירה משתמשת בכרטיס השמור. אימון שמתחיל בפחות מ-8 שעות: ביטול חינם רק עד 30 דקות אחרי ההזמנה.</p>
</div>${tTabs('t-search')}</div>${S.sheet}`};
function quickSheet(id){const n=NOW.find(x=>x.p==id),p=PLACES.find(x=>x.id==id);return `<div class="sheet-bg" data-act="close"><div class="sheet" data-stop="1" role="dialog" aria-label="הזמנה מהירה"><div class="grab"></div>
 <div class="row">${thumb(p,52)}<span class="col grow"><span class="b" style="font-size:19px">${n.what}</span><span class="small">${p.name} · היום ${n.start} · ${n.in}</span></span></div>
 <div class="card sum" style="background:var(--paper);margin-top:14px"><div class="it"><span>אימון</span><span>${nis(n.price)}</span></div><div class="it"><span>כרטיס שמור •••• 4821</span><span class="small">Grow · חיוב אחרי האימון</span></div><div class="it tot"><span>לתשלום</span><span>${nis(n.price)}</span></div></div>
 <p class="note" style="margin:10px 0 8px">האימון מתחיל בפחות מ-8 שעות: ביטול חינם רק ב-30 הדקות הראשונות אחרי ההזמנה. אחר כך 50%, לא מגיעים: 100%.</p>
 <label class="row small" style="gap:10px;margin:0 0 14px;color:var(--ink)"><input type="checkbox" checked style="width:22px;height:22px;accent-color:#2B5CFF"><span>מסכים/ה ל<button class="b" style="color:var(--blue);text-decoration:underline" data-act="terms">תנאי הביטול וההחזרים</button></span></label>
 <button class="btn lime" data-act="quickok">הזמנה בלחיצה · ${nis(n.price)}</button></div></div>`}
V['t-place']=()=>{const p=PLACES.find(x=>x.id==S.place)||PLACES[0];if(p.kind)return program(p);return `<div class="screen"><div class="body" style="padding:0">
 <div class="cover hero ${p.cls}" style="height:230px">${p.ini?`<b style="font-size:64px">${p.ini}</b>`:ic(p.icon)}
  <button class="ib" data-act="back:t-search" aria-label="חזרה" style="position:absolute;top:52px;inset-inline-start:16px">${ic('back')}</button>
  <span style="position:absolute;top:52px;inset-inline-end:16px;display:flex;gap:8px"><button class="ib" aria-label="שיתוף">${ic('share')}</button><button class="ib" aria-label="שמירה">${ic('heart')}</button></span>
  <span class="pill w" style="bottom:14px;inset-inline-start:16px">1/6 תמונות</span></div>
 <div style="padding:18px">
  <div class="row" style="gap:8px">${p.ver?ver:''}<span class="pill g">${p.cat}</span></div>
  <h2 class="t" style="margin-top:8px">${p.name}</h2>
  <p class="sub" style="margin:0">${ic('pin')} ${p.area} · ${p.km} ק״מ ממך</p>
  <div class="row" style="gap:10px;margin:10px 0 0">${rating(p)}<span class="small">${p.n} ביקורות מאומתות</span></div>
  <div class="row" style="gap:8px;margin-top:10px">${ic('globe')}<span><span class="b">מדברים כאן:</span> <bdi>${langNames(p.langs)}</bdi></span></div>
  ${suits(p)?'':`<div class="warn" style="margin-top:12px">השירות כאן ניתן בשפה שלא סימנתם, ולכן אולי פחות יתאים לכם. <button class="b" style="color:var(--blue)" data-act="langs">השפות שלי</button></div>`}
  <div class="chips" style="margin-top:14px"><span class="chip">${ic('store')}במקום שלהם</span><span class="chip">${ic('sun')}בחוץ</span><span class="chip">${ic('users')}עד 8 משתתפים</span></div>
  <p style="margin:16px 0 0">סטודיו בוטיק קטן על הכרמל. אימונים בקבוצות קטנות על מכשירי רפורמר, למתחילים ולמתקדמים. מדריכות מוסמכות.</p>
  <h3 class="st">אימונים ומחירים</h3>
  ${[['פילאטיס מכשירים','50 דק׳ · קבוצה קטנה',80],['שיעור פרטי','55 דק׳ · אחד על אחד',220],['כרטיסייה 10 כניסות','תוקף 4 חודשים',690]].map(([a,b,c],i)=>`<div class="card row"><span class="col grow"><span class="b">${a}</span><span class="small">${b}</span>${i==0?`<span class="pill" style="align-self:flex-start;margin-top:6px">אימון ראשון ${nis(c*.8)} במקום ${nis(c)}</span>`:''}</span><span class="col" style="align-items:flex-end;gap:6px"><span class="b">${nis(c)}</span><button class="btn sm" data-go="t-book">הזמנה</button></span></div>`).join('')}
  <h3 class="st">מה אומרים מתאמנים <button>הכול</button></h3>
  <div class="card"><div class="row"><span class="av s b">מש</span><span class="col grow"><span class="b">מיכל ש.</span><span class="verified">${ic('check')}הזמינה דרך Fitdar</span></span><span class="star">${starSvg}5</span></div><p style="margin:10px 0 0;font-size:15px">קבוצות קטנות באמת, מתייחסים לכל אחת. הגעתי פעם ראשונה עם ההנחה ונשארתי.</p></div>
  <div class="card row" style="margin-top:16px"><span class="tile t-p" style="width:44px;height:44px;border-radius:12px">${ic('lock')}</span><span class="col grow"><span class="b">טלפון וכתובת מדויקת</span><span class="small">ייפתחו אחרי ההזמנה הראשונה ששולמה. עד אז מדברים בצ׳אט של Fitdar.</span></span></div>
  <div class="warn" style="margin-top:10px">Fitdar מחברת בין מתאמנים לעסקים ואינה צד לאימון. האחריות על האימון היא של המתאמן והעסק. מומלץ להתייעץ עם רופא לפני שמתחילים.</div>
 </div></div>
 <div style="background:#fff;padding:12px 18px 26px;border-top:1px solid var(--line)" class="row"><span class="col grow"><span class="small">אימון ראשון</span><span class="b" style="font-size:20px">${nis(p.price*.8)} <s class="small">${nis(p.price)}</s></span></span><button class="btn" style="width:auto" data-go="t-book">להזמנת אימון</button></div>
</div>${S.sheet}`};

/* a course (sold whole, in person, maybe with a paid trial) or an online program (monthly, from anywhere, no door code) */
const facts=l=>`<div class="card list">${l.map(([i,a,b])=>`<div class="it"><span class="tile t-p" style="width:44px;height:44px;border-radius:12px">${ic(i)}</span><span class="col grow"><span class="b">${a}</span><span class="small">${b}</span></span></div>`).join('')}</div>`;
const program=p=>`<div class="screen"><div class="body" style="padding:0">
 <div class="cover hero ${p.cls}" style="height:200px">${p.ini?`<b style="font-size:64px">${p.ini}</b>`:ic(p.icon)}<button class="ib" data-act="back:t-search" aria-label="חזרה" style="position:absolute;top:52px;inset-inline-start:16px">${ic('back')}</button></div>
 <div style="padding:18px">
  <div class="row" style="gap:8px">${p.ver?ver:''}<span class="pill g">${KINDS[p.kind]}</span></div>
  <h2 class="t" style="margin-top:8px">${p.cat}</h2><p class="sub" style="margin:0"><span>${p.name}</span> · <span>${where(p)}</span></p>
  <div class="row" style="gap:10px;margin:10px 0 0">${rating(p)}<span class="small">${p.n} ביקורות מאומתות</span></div>
  <div class="row" style="gap:8px;margin-top:10px">${ic('globe')}<span><span class="b">מדברים כאן:</span> <bdi>${langNames(p.langs)}</bdi></span></div>
  ${suits(p)?'':`<div class="warn" style="margin-top:12px">השירות כאן ניתן בשפה שלא סימנתם, ולכן אולי פחות יתאים לכם. <button class="b" style="color:var(--blue)" data-act="langs">השפות שלי</button></div>`}
  <p style="margin:16px 0">${p.about}</p>${facts(p.facts)}
  ${p.trial?`<div class="card row" style="margin-top:10px;background:var(--lime)"><span class="col grow"><span class="b">רוצים לנסות קודם?</span><span style="font-size:14px">מפגש ניסיון אחד, בלי להתחייב לקורס</span></span><button class="btn sm" style="background:var(--ink)" data-act="join:trial">ניסיון ב-${nis(p.trial)}</button></div>`:''}
  <div class="warn" style="margin-top:10px">Fitdar מחברת בין מתאמנים לעסקים ואינה צד לאימון. האחריות על האימון היא של המתאמן והעסק. מומלץ להתייעץ עם רופא לפני שמתחילים.</div>
 </div></div>
 <div style="background:#fff;padding:12px 18px 26px;border-top:1px solid var(--line)" class="row"><span class="col grow"><span class="b" style="font-size:20px">${nis(p.price)}</span><span class="small">${per(p)}</span></span><button class="btn" style="width:auto" data-act="join:full">${p.kind=='online'?'להתחיל ליווי':'להרשמה לקורס'}</button></div>
</div>${S.sheet}`;
const joinPlace=()=>{const p=PLACES.find(x=>x.id==S.place);return p&&p.kind?p:PLACES.find(x=>x.kind)};
V['t-join']=()=>{const p=joinPlace(),online=p.kind=='online',trial=S.plan=='trial'&&!!p.trial,sum=trial?p.trial:p.price;return `<div class="screen"><div class="body">${back('t-place',online?'התחלת ליווי':trial?'מפגש ניסיון':'הרשמה לקורס')}
 <div class="card row">${thumb(p,52)}<span class="col grow"><span class="b">${p.cat}</span><span class="small"><span>${p.name}</span> · <span>${where(p)}</span></span></span></div>
 ${p.groups?`<h3 class="st">באיזו קבוצה?</h3>${p.groups.map(([t,l,d],i)=>`<button class="card row" data-act="group:${i}" aria-pressed="${S.group==i}" style="width:100%;text-align:start;${S.group==i?'box-shadow:inset 0 0 0 2px var(--blue)':''}"><span class="col grow"><span class="b">${t}</span><span class="small">מתחילים ב-${d}</span></span><span class="pill ${S.group==i?'bl':'g'}">${l}</span></button>`).join('')}`:''}
 <h3 class="st">סיכום</h3>
 <div class="card sum"><div class="it"><span>${online?'ליווי חודשי':trial?'מפגש ניסיון':`קורס מלא, ${p.meets} מפגשים`}</span><span>${nis(sum)}</span></div><div class="it tot"><span>${online?'לתשלום כל חודש':'לתשלום'}</span><span>${nis(sum)}</span></div></div>
 <div class="card row" style="margin-top:10px"><span class="tile t-p" style="width:44px;height:44px;border-radius:12px">${ic('card')}</span><span class="col grow"><span class="b">כרטיס שמור •••• 4821</span><span class="small">תשלום מאובטח ב-Grow</span></span><button class="small b" style="color:var(--blue);min-height:44px" data-go="t-pay">שינוי</button></div>
 <h3 class="st">ביטול</h3>
 <div class="card list">${(online?[['wallet','מתחדש כל חודש','באותו תאריך ובאותו כרטיס'],['clock','מבטלים בכל רגע','החודש ששולם נשאר שלכם, ואין חיוב נוסף']]:trial?[['clock','ביטול חינם','עד 8 שעות לפני האימון'],['cal','ביטול מאוחר','פחות מ-8 שעות: 50% מהמחיר']]:[['cal','ביטול הקורס','לפי תנאי הביטול וחוק הגנת הצרכן'],['msg','לא מגיעים למפגש?','מעדכנים את המאמן בצ׳אט']]).map(([i,a,b])=>`<div class="it">${ic(i)}<span class="col grow"><span class="b">${a}</span><span class="small">${b}</span></span></div>`).join('')}</div>
 ${agree('join',`<span>קראתי ואני מאשר/ת:</span> ${legal('terms','תנאי השימוש')}`)}
 <button class="btn lime" data-act="joinok">${online?'התחלת ליווי':'הרשמה'} · ${nis(sum)}</button>
</div></div>`};
V['t-joined']=()=>{const p=joinPlace(),online=p.kind=='online',g=p.groups&&p.groups[S.group];return `<div class="screen"><div class="body">${back('t-home',KINDS[p.kind])}
 <div style="text-align:center"><span class="tile t-l" style="width:64px;height:64px;border-radius:50%;margin:0 auto">${ic('check')}</span><h2 class="t" style="margin-top:12px">נרשמתם</h2><p class="sub"><span>${p.cat}</span> · <span>${p.name}</span></p></div>
 ${facts(online?[['msg','המאמנת תכתוב לכם בצ׳אט','ותשלח הזמנה ל-TrainingPeaks'],['wallet','החיוב הבא בעוד חודש','אפשר לבטל עד אז בלי עלות'],['phone','בלי קוד כניסה','מתאמנים מכל מקום']]:[['cal',g[0],`מתחילים ב-${g[2]}`],['qr','קוד כניסה לכל מפגש','יופיע במסך הבית ביום המפגש'],['msg','שאלות למאמן','צ׳אט בתוך האפליקציה']])}
 <button class="btn" style="margin-top:14px" data-go="t-home">לדף הבית</button>
 ${online?`<button class="btn ghost" style="margin-top:8px" data-act="leave">ביטול הליווי</button>`:''}
</div>${tTabs('t-home')}</div>`};

const DAYS=[['ב',21],['ג',22],['ד',23],['ה',24],['ו',25],['ש',26],['א',27]];
const SLOTS=[['07:00','3 מקומות'],['08:15','מלא'],['09:30','5 מקומות'],['12:00','2 מקומות'],['18:00','4 מקומות'],['19:15','מקום אחרון']];
V['t-book']=()=>{const base=80,first=16,pts=S.pts?12:0,tot=base-first-pts;return `<div class="screen"><div class="body">${back('t-place','הזמנת אימון')}
 <div class="card row">${thumb(PLACES[0],52)}<span class="col grow"><span class="b">פילאטיס מכשירים</span><span class="small">סטודיו גלים · 50 דק׳</span></span></div>
 <h3 class="st">מתי? <span class="small">דצמבר 2026</span></h3>
 <div class="days">${DAYS.map(([d,n],i)=>`<button class="day ${S.day==i?'on':''}" data-act="day:${i}"><small>${d}</small>${n}</button>`).join('')}</div>
 <h3 class="st">שעה</h3>
 <div class="slots">${SLOTS.map(([t,l],i)=>`<button class="slot ${S.slot==i?'on':''} ${l=='מלא'?'full':''}" ${l=='מלא'?'disabled':`data-act="slot:${i}"`}>${t}<small>${l}</small></button>`).join('')}</div>
 <h3 class="st">סיכום</h3>
 <div class="card sum"><div class="it"><span>אימון</span><span>${nis(base)}</span></div><div class="it" style="color:var(--blue);font-weight:700"><span>אימון ראשון דרך Fitdar, 20%</span><span>−${nis(first)}</span></div>
 <div class="it" style="align-items:center"><span>שימוש ב-120 נקודות</span><span class="row" style="gap:10px">${S.pts?`−${nis(pts)}`:''}${sw(S.pts,'pts')}</span></div>
 <div class="it tot"><span>לתשלום</span><span>${nis(tot)}</span></div></div>
 <div class="card row" style="margin-top:10px"><span class="tile t-p" style="width:44px;height:44px;border-radius:12px">${ic('wallet')}</span><span class="col grow"><span class="b">כרטיס שמור •••• 4821</span><span class="small">החיוב בפועל רק אחרי האימון · תשלום מאובטח ב-Grow</span></span><button class="small b" style="color:var(--blue);min-height:44px" data-go="t-pay">שינוי</button></div>
 <h3 class="st">ביטול ואי-הגעה</h3>
 <div class="card list">${[['clock','ביטול חינם','עד 8 שעות לפני האימון'],['cal','ביטול מאוחר','פחות מ-8 שעות: 50% מהמחיר'],['user','לא הגעתם','100% מהמחיר, בלי קוד בכניסה']].map(([i,a,b])=>`<div class="it">${ic(i)}<span class="col grow"><span class="b">${a}</span><span class="small">${b}</span></span></div>`).join('')}</div>
 <label class="row small" style="gap:10px;margin:12px 0 0;color:var(--ink)"><input type="checkbox" checked style="width:22px;height:22px;accent-color:#2B5CFF"><span>קראתי ואני מסכים/ה ל<button class="b" style="color:var(--blue);text-decoration:underline" data-act="terms">תנאי הביטול וההחזרים</button></span></label>
 <p class="small" style="margin:12px 0">תקבלו ${Math.round(tot*.05*10)} נקודות ו-50 XP אחרי הכניסה. התשלום מאובטח על ידי Grow, נשמר ומועבר לסטודיו רק אחרי שהקוד נסרק.</p>
 <button class="btn lime" data-go="t-ticket">אישור הזמנה · ${nis(tot)}</button>
</div></div>`};

V['t-ticket']=()=>`<div class="screen"><div class="body">${back('t-home','קוד כניסה')}
 <div style="text-align:center"><span class="tile t-l" style="width:64px;height:64px;border-radius:50%;margin:0 auto">${ic('check')}</span><h2 class="t" style="margin-top:12px">ההזמנה אושרה</h2><p class="sub">${S.q?(()=>{const n=NOW.find(x=>x.p==S.q);return `היום ${n.start} · ${n.what} · ${PLACES.find(x=>x.id==S.q).name}`})():`${DAYS[S.day][0]==='ב'?'יום ב׳':'יום '+DAYS[S.day][0]+'׳'}, ${DAYS[S.day][1]} בדצמבר · ${SLOTS[S.slot][0]} · סטודיו גלים`}</p></div>
 <div class="card" style="text-align:center;padding:22px">${qr()}<div class="code" style="margin-top:12px">FD-4827</div><p class="small" style="margin:6px 0 0">הראו את הקוד בכניסה. הסריקה מאשרת את ההנחה ומעדכנת לכם XP ונקודות.</p></div>
 <div class="card row" style="margin-top:12px"><span class="tile t-l" style="width:44px;height:44px;border-radius:12px">${ic('pin')}</span><span class="col grow"><span class="b">שד׳ הנשיא 112, חיפה · קומה 2</span><span class="small">הכתובת והטלפון נפתחו אחרי ההזמנה · 04-000-0000</span></span></div>
 <div class="row" style="gap:10px;margin-top:10px"><button class="btn ghost">${ic('cal')}ליומן</button><button class="btn ghost">${ic('pin')}ניווט</button></div>
 <div class="card row" style="margin-top:12px"><span class="tile t-p" style="width:44px;height:44px;border-radius:12px">${ic('msg')}</span><span class="col grow"><span class="b">שאלה לסטודיו?</span><span class="small">צ׳אט בתוך האפליקציה</span></span>${ic('chev')}</div>
 <div class="card" style="margin-top:10px"><div class="row"><span class="col grow"><span class="b">ביטול חינם עד 8 שעות לפני</span><span class="small">אחר כך 50%. לא הגעתם: חיוב מלא.</span></span><button class="btn sm ghost" style="background:var(--paper)" data-act="cancel">ביטול</button></div></div>
</div>${tTabs('t-home')}</div>`;

V['t-activity']=()=>{const w=[30,50,0,45,0,60,0].map(m=>[m,0]),rc=S.w.recovery,today=new Date(),sunday=new Date(today.getFullYear(),today.getMonth(),today.getDate()-today.getDay()).getTime();
 S.w.workouts.forEach(x=>{if(x.start>=sunday)w[new Date(x.start).getDay()][1]+=x.minutes});
 const mx=Math.max(100,...w.map(([a,b])=>a+b)),sum=w.reduce((n,[a,b])=>n+a+b,0);
 const rest=[rc.recoveryScore!=null?`התאוששות ${rc.recoveryScore}%`:'',rc.sleepMinutes?`${Math.floor(rc.sleepMinutes/60)}:${String(rc.sleepMinutes%60).padStart(2,'0')} שעות שינה`:'',rc.restingHeartRate?`דופק במנוחה ${rc.restingHeartRate}`:''].filter(Boolean);return `<div class="screen"><div class="body">
 <div class="top"><h2 class="t" style="margin:0">הפעילות שלי</h2><button class="ib" data-go="t-devices" aria-label="שעון ואפליקציות">${ic('watch')}</button></div>
 <div class="lvl"><svg class="ring" viewBox="0 0 84 84" role="img" aria-label="64% לרמה הבאה"><circle cx="42" cy="42" r="34" fill="none" stroke="#EFEEE9" stroke-width="10"/><circle cx="42" cy="42" r="34" fill="none" stroke="#C8F542" stroke-width="10" stroke-dasharray="137 214" stroke-linecap="round" transform="rotate(-90 42 42)"/><text x="42" y="49" text-anchor="middle" font-weight="900" font-size="22" fill="#14161B">3</text></svg><span class="col grow"><span class="b" style="font-size:19px">רמה 3 · מתמידה</span><span class="small">עוד 360 XP לרמה 4</span><span class="row" style="gap:6px;margin-top:6px"><span class="pill">${ic('fire')}4 שבועות ברצף</span></span></span></div>
 <h3 class="st">השבוע <span class="small">${sum} דקות</span></h3>
 <div class="card"><div class="chart">${w.map(([a,b],i)=>`<div><b style="height:${b/mx*100}%;border-radius:8px 8px 0 0" class="l"></b><b style="height:${a/mx*100}%;margin-top:-6px"></b><span>${'אבגדהוש'[i]}</span></div>`).join('')}</div>
 <div class="row" style="gap:14px;margin-top:10px"><span class="small row" style="gap:6px"><i style="width:10px;height:10px;border-radius:3px;background:var(--blue);display:block"></i>אימונים דרך Fitdar</span><span class="small row" style="gap:6px"><i style="width:10px;height:10px;border-radius:3px;background:var(--lime);display:block"></i>מהשעון</span></div></div>
 ${rest.length?`<div class="card row" style="margin-top:10px"><span class="tile t-p" style="width:48px;height:48px;border-radius:14px">${ic(rc.sleepMinutes?'moon':'heart')}</span><span class="col grow"><span class="b">${rest[0]}</span>${rest.length>1?`<span class="small">${rest.slice(1).join(' · ')}</span>`:''}</span></div>`:''}
 <h3 class="st">אחרונים</h3>
 <div class="card list">
  ${S.w.workouts.slice(0,8).map(x=>`<div class="it">${watchRow(x)}</div>`).join('')}
  <div class="it"><span class="src" style="background:var(--blue)">${ic('bolt')}</span><span class="col grow"><span class="b">קרוספיט · בוקס האוס</span><span class="small">אתמול · נכנסת עם קוד FD</span></span>${S.rated?`<span class="pill bl">דורג</span>`:`<button class="btn sm lime" data-act="rate">לדרג</button>`}</div>
  <div class="it"><span class="src" style="background:var(--blue)">${ic('flower')}</span><span class="col grow"><span class="b">פילאטיס · סטודיו גלים</span><span class="small">חמישי · 50 דק׳</span></span><button class="btn sm ghost" style="background:var(--paper)" data-place="galim">שוב</button></div>
 </div>
 <h3 class="st">תגים</h3>
 <div class="row" style="gap:6px;justify-content:space-between">${[['flower','t-b','אימון ראשון',1],['fire','t-l','4 שבועות ברצף',1],['users','t-k','3 מקומות שונים',1],['trophy','t-p','50 ק״מ ריצה',0]].map(([i,c,l,on])=>`<span class="badge"><span class="${on?c:''}" style="${on?'':'background:#E8E7E1;color:#8A8D96'}">${ic(on?i:'lock')}</span>${l}</span>`).join('')}</div>
</div>${tTabs('t-activity')}</div>${S.sheet}`};

V['t-wallet']=()=>`<div class="screen"><div class="body">
 <div class="top"><h2 class="t" style="margin:0">ארנק והטבות</h2><span></span></div>
 <div class="wallet"><span style="font-size:14px;color:#DCE4FF">הנקודות שלי</span><div class="row" style="align-items:baseline;gap:8px"><span class="big">320</span><span class="b">= ₪32</span></div><p style="margin:6px 0 0;font-size:14px;color:#DCE4FF">5% חוזרים אליכם על כל הזמנה דרך Fitdar. משתמשים בהן בכל מקום.</p></div>
 <button class="card row" data-go="t-pay" style="width:100%;margin-top:10px;text-align:start"><span class="tile t-p" style="width:48px;height:48px;border-radius:14px">${ic('card')}</span><span class="col grow"><span class="b">תשלומים וחשבוניות</span><span class="small">כרטיסים שמורים והורדת חשבוניות</span></span>${ic('chev')}</button>
 <h3 class="st">חבר מביא חבר</h3>
 <div class="card" style="background:var(--lime)"><div class="row"><span class="tile t-k" style="width:48px;height:48px;border-radius:14px">${ic('gift')}</span><span class="col grow"><span class="b" style="font-size:17px">₪30 לך, ₪30 לחבר/ה</span><span style="font-size:14px">אחרי האימון הראשון שלהם דרך Fitdar</span></span></div>
 <div class="row" style="margin-top:12px;gap:8px"><span class="card grow" style="padding:12px;text-align:center;font-weight:900;letter-spacing:2px" dir="ltr">NOA30</span><button class="btn sm" style="background:var(--ink)">${ic('share')}שיתוף</button></div></div>
 <h3 class="st">תנועות</h3>
 <div class="card list">${[['+26','בוקס האוס','אתמול'],['+35','כרטיסייה 10 כניסות · סטודיו גלים','12 בדצמבר'],['−120','שימוש בהזמנה','10 בדצמבר'],['+300','חבר הביא חבר: יעל','2 בדצמבר']].map(([a,b,c])=>`<div class="it"><span class="col grow"><span class="b">${b}</span><span class="small">${c}</span></span><span class="b" style="color:${a[0]=='+'?'var(--blue)':'var(--ink)'}" dir="ltr">${a}</span></div>`).join('')}</div>
</div>${tTabs('t-wallet')}</div>`;

/* cards and invoices: S.pay comes from src/payments.ts; without an account this sample shows how it looks */
const SAMPLE_PAY={cards:[{id:'a',brand:'Visa',last4:'4821',exp_month:8,exp_year:2028,is_default:true},{id:'b',brand:'Mastercard',last4:'1173',exp_month:3,exp_year:2027,is_default:false}],
 invoices:[['1042','2026-12-20','בוקס האוס','קרוספיט',6500],['1037','2026-12-12','סטודיו גלים','כרטיסייה 10 כניסות',69000],['1021','2026-11-28','סטודיו גלים','פילאטיס מכשירים',8000]].map(([number,issued_at,seller,description,amount_agorot])=>({id:number,number:`FD-${number}`,issued_at,seller,description,amount_agorot,card_last4:'4821',status:'paid',buyer_name:'נועה לוי',pdf_url:null}))};
const paid=n=>'₪'+(n/100).toLocaleString('en-US',{minimumFractionDigits:n%100?2:0});
const longDate=t=>new Date(t).toLocaleDateString(LOCALE[S.ui],{day:'numeric',month:'long',year:'numeric'});
const cardRow=c=>`<button class="it" style="width:100%;text-align:start" data-act="card:${c.id}">${ic('card')}<span class="col grow"><span class="b"><bdi>${esc(c.brand)} •••• ${esc(c.last4)}</bdi></span><span class="small">בתוקף עד ${String(c.exp_month).padStart(2,'0')}/${c.exp_year}</span></span>${c.is_default?'<span class="pill bl">ראשי</span>':''}${ic('chev')}</button>`;
const invRow=i=>`<button class="it" style="width:100%;text-align:start" data-act="inv:${i.id}">${ic('list')}<span class="col grow"><span class="b">${esc(i.description)}</span><span class="small"><span>${esc(i.seller)}</span> · <span>${longDate(i.issued_at)}</span></span></span><span class="b">${paid(i.amount_agorot)}</span>${ic('chev')}</button>`;
V['t-pay']=()=>{const P=S.pay;return `<div class="screen"><div class="body">${back('t-profile','תשלומים וחשבוניות')}
 ${S.user?'':'<p class="note" style="margin:0 0 12px">כך זה נראה אחרי הרשמה. הכרטיסים והחשבוניות כאן הם דוגמה.</p>'}
 ${P===undefined?'<p class="sub">טוענים…</p>':P===null?`<div class="card"><div class="b">לא הצלחנו לטעון את התשלומים</div><button class="btn sm" style="margin-top:12px" data-act="payload">לנסות שוב</button></div>`:`
 <h3 class="st" style="margin-top:0">אמצעי תשלום</h3>
 <div class="card ${P.cards.length?'list':''}">${P.cards.map(cardRow).join('')||'<div class="b">עוד אין כרטיס שמור</div><p class="small" style="margin:4px 0 0">שומרים פעם אחת, ומזמינים בלחיצה.</p>'}</div>
 <button class="btn ghost" style="margin-top:10px" data-act="addcard">${ic('plus')}הוספת כרטיס</button>
 <p class="note" style="margin-top:10px">${ic('lock')} מספר הכרטיס המלא נשמר מוצפן רק אצל חברת הסליקה Grow. ב-Fitdar רואים רק את 4 הספרות האחרונות.</p>
 <h3 class="st">חשבוניות</h3>
 <div class="card ${P.invoices.length?'list':''}">${P.invoices.map(invRow).join('')||'<div class="b">עוד אין חשבוניות</div><p class="small" style="margin:4px 0 0">אחרי כל תשלום תופיע כאן חשבונית להורדה.</p>'}</div>`}
</div>${tTabs('t-profile')}</div>${S.sheet}`};
const sheet=(title,body)=>`<div class="sheet-bg" data-act="close"><div class="sheet" data-stop="1" role="dialog" aria-label="${title}" style="max-height:88%;overflow-y:auto"><div class="grab"></div><div class="b" style="font-size:20px;margin-bottom:6px">${title}</div>${body}</div></div>`;
const cardSheet=c=>sheet(`כרטיס •••• ${esc(c.last4)}`,`<p class="small" style="margin:0 0 14px"><bdi>${esc(c.brand)}</bdi> · <span>בתוקף עד ${String(c.exp_month).padStart(2,'0')}/${c.exp_year}</span></p>
 ${c.is_default?'<p class="note" style="margin:0 0 12px">זה הכרטיס הראשי שלכם.</p>':`<button class="btn" data-act="cardmain:${c.id}">הגדרה ככרטיס ראשי</button>`}
 <button class="btn ghost" style="background:var(--paper);margin-top:8px;color:#B3261E" data-act="cardoff:${c.id}">הסרת הכרטיס</button>`);
const addCardSheet=()=>sheet('הוספת כרטיס',`<p style="margin:0 0 10px">שמירת כרטיסים תיפתח יחד עם התשלומים באפליקציה.</p><div class="list" style="margin-bottom:12px">${[['lock','את מספר הכרטיס מזינים בדף המאובטח של Grow'],['shield','ב-Fitdar נשמרים רק סוג הכרטיס, 4 ספרות ותוקף'],['check','אפשר להסיר כרטיס בכל רגע']].map(([i,a])=>`<div class="it">${ic(i)}<span class="grow">${a}</span></div>`).join('')}</div><button class="btn" data-act="close">הבנתי</button>`);
/* Grow issues the invoice; its link (pdf_url) arrives shortly after the payment */
const invLines=i=>[['מספר',esc(i.number)],['תאריך',longDate(i.issued_at)],['העסק',esc(i.seller)],['שירות',esc(i.description)],['על שם',esc(i.buyer_name)],['שולם בכרטיס',i.card_last4?`•••• ${esc(i.card_last4)}`:''],['סטטוס',i.status=='refunded'?'הוחזר':'שולם']].filter(l=>l[1]);
const invSheet=i=>sheet('חשבונית',`<div class="list">${invLines(i).map(([a,b])=>`<div class="it"><span class="small" style="width:100px">${a}</span><span class="b grow">${b}</span></div>`).join('')}</div>
 <div class="row" style="justify-content:space-between;margin:12px 0 14px"><span class="b">סה״כ</span><span class="big">${paid(i.amount_agorot)}</span></div>
 ${S.user&&!i.pdf_url?'<p class="note" style="margin:0">החשבונית בהכנה ותופיע כאן בקרוב.</p>':`<button class="btn" data-act="invpdf:${i.id}" ${S.busy?'disabled':''}>${S.busy=='pdf'?'מכינים…':'הורדת PDF'}</button>`}`);

V['t-profile']=()=>{const n=onCount();return `<div class="screen"><div class="body">
 <div class="row" style="margin:6px 0 18px">${myFace(72)}<span class="col grow"><span class="b" style="font-size:22px">${myName()}</span><span class="small">${S.user?[esc(S.city),...S.sports].filter(Boolean).map(x=>`<span>${x}</span>`).join(' · '):'חיפה · פילאטיס, ריצה · רמה 3'}</span></span><button class="ib" data-go="t-details" aria-label="עריכה">${ic('edit')}</button></div>
 <div class="kpis" style="grid-template-columns:repeat(3,minmax(0,1fr))">${[['23','אימונים'],['6','מקומות'],['1,640','XP']].map(([a,b])=>`<div class="kpi" style="text-align:center"><div class="v" style="margin:0">${a}</div><span class="small">${b}</span></div>`).join('')}</div>
 <div class="card list" style="margin-top:14px">${[['watch','שעון ואפליקציות',`${n} מחוברים`,'t-devices'],['star2','הדירוג שלי כמתאמנת','4.9 · 0 ביטולים מאוחרים',''],['card','תשלומים וחשבוניות','','t-pay'],['heart','מקומות שמורים','4',''],['cal','ההזמנות שלי','1 קרובה','t-ticket'],['trophy','המטרה שלי',S.goal,''],['bell','התראות','תזכורת לחזור לאימון',''],['globe','השפות שלי',`<bdi>${langNames(S.langs)}</bdi>`,'','langs'],['gear','שפת האפליקציה',langNames([S.ui]),'','uis'],['lock','פרטיות ונתונים','','','legal:privacy'],['list','תנאי השימוש','','','legal:terms'],['store','עוברים לחשבון שותף','לעסק או מאמן/ת','p-auth']].map(([i,a,b,g,act])=>`<button class="it" style="width:100%;text-align:start" ${g?`data-go="${g}"`:act?`data-act="${act}"`:''}>${ic(i)}<span class="grow b">${a}</span><span class="small">${b}</span>${ic('chev')}</button>`).join('')}</div>
 ${S.user?`<button class="btn ghost" style="margin-top:14px" data-act="logout">${ic('out')}יציאה</button>`:`<button class="btn" style="margin-top:14px" data-go="t-auth">הרשמה או כניסה</button>`}
 <button class="small b" style="display:block;margin:14px auto 0;color:#B3261E;min-height:44px" data-act="del:t">מחיקת החשבון</button>
</div>${tTabs('t-profile')}</div>`};

/* ---------- partner ---------- */
V['p-auth']=()=>{const up=S.auth=='up'||!!S.user;return `<div class="screen"><div class="body">${back('welcome','שותפים')}
 <h2 class="t">${up?'מצטרפים ל-Fitdar':'כניסה לשותפים'}</h2><p class="sub">${up?'ההצטרפות חינם. משלמים עמלה רק על מה שנמכר דרך Fitdar.':'ניהול הלקוחות, הכניסות והעסק שלכם.'}</p>
 ${up?'<button class="small b" style="color:var(--blue);min-height:44px;margin:-14px 0 4px" data-act="fees">כמה זה עולה?</button>':''}
 ${S.user?`<p class="note" style="margin:0 0 14px"><span>מחוברים בתור</span> <bdi>${esc(S.user.email)}</bdi></p>`:`<div class="seg" style="margin-bottom:16px"><button class="${up?'on':''}" data-act="auth:up">הצטרפות</button><button class="${up?'':'on'}" data-act="auth:in">כניסה</button></div>${social()}<p class="small" style="text-align:center;margin:0 0 12px">או עם מייל וסיסמה</p>`}
 ${up?`${field('bname','שם העסק או המאמן/ת','maxlength="120"')}
 <label class="b" style="font-size:14px;display:block;margin-bottom:8px">סוג</label><div class="chips wrap" style="margin-bottom:14px">${[['gym','חדר כושר'],['studio','סטודיו'],['pt','מאמן/ת אישי/ת'],['group','קבוצת אימון']].map(([k,l])=>`<button class="chip ${S.biz==k?'on':''}" data-act="biz:${k}">${l}</button>`).join('')}</div>
 ${field('bcity','עיר','maxlength="80"')}
 <label class="b" style="font-size:14px;display:block;margin-bottom:8px">באילו שפות אתם נותנים שירות?</label>${langChips('blang',S.blangs)}<p class="note" style="margin:8px 0 14px">סמנו את כל השפות. נציע אתכם למתאמנים שמדברים לפחות אחת מהן.</p>`:''}
 ${S.user?'':mailFields()}
 ${up?agree('partner',`<span>קראתי ואני מאשר/ת:</span> ${legal('partner-terms','תנאי השותפים')} · ${legal('privacy','מדיניות הפרטיות')}`):forgot}
 <button class="btn" data-act="mail:p" ${S.busy?'disabled':''}>${S.busy=='mail'?'רגע…':up?'יצירת חשבון שותף':'כניסה'}</button>
 ${up?'<p class="note" style="margin-top:12px">אחרי ההרשמה הצוות שלנו בודק את הפרטים ומפרסם את העסק בחיפוש, בדרך כלל תוך יום עבודה.</p>':''}
 ${S.user?'':'<button class="small b" style="display:block;margin:10px auto 0;min-height:44px" data-go="p-home">להציץ בלי הרשמה</button>'}
</div></div>`};

V['p-home']=()=>{const D={m:[6840,14,52,0,'+18%'],l:[5790,11,44,0,'+9%'],q:[17920,37,139,0,'+24%']}[S.period];D[3]={m:1516,l:1290,q:3980}[S.period];const bars=[3.1,3.9,4.4,5.2,5.8,6.8];return `<div class="screen"><div class="body">
 <div class="top"><img class="wm" src="fitdar-wordmark-black.svg" alt="Fitdar"><div class="acts"><span class="pill bl" style="align-self:center">שותף</span><button class="ib" aria-label="הגדרות חשבון" data-act="pset">${ic('gear')}</button><button class="ib" aria-label="התראות">${ic('bell')}<span class="dot"></span></button></div></div>
 <h2 class="t"><span>שלום,</span> <bdi>${S.user?esc(S.user.first)||bizName():'רונית'}</bdi></h2><p class="sub"><bdi>${bizName()}</bdi> · ${!S.user||S.user.business&&S.user.business.published?ver:'<span>ממתין לאישור הצוות</span>'}</p>
 <div class="seg">${[['m','החודש'],['l','חודש שעבר'],['q','רבעון']].map(([k,l])=>`<button class="${S.period==k?'on':''}" data-act="period:${k}">${l}</button>`).join('')}</div>
 <div class="kpis" style="margin-top:12px"><div class="kpi hl"><span class="small" style="color:var(--ink)">הכנסות מלקוחות Fitdar</span><div class="v">${nis(D[0])}</div><span class="d" style="color:var(--ink)">${D[4]} מהתקופה הקודמת</span></div><div class="kpi"><span class="small">לקוחות חדשים</span><div class="v">${D[1]}</div><span class="d">+3</span></div><div class="kpi"><span class="small">כניסות</span><div class="v">${D[2]}</div><span class="d">+8</span></div><div class="kpi"><span class="small">עמלה לתשלום</span><div class="v">${nis(D[3])}</div><span class="small">לפני מע״מ</span></div></div>
 <h3 class="st">הכנסות לפי חודש <span class="small">באלפי ₪</span></h3>
 <div class="card"><div class="chart">${bars.map((v,i)=>`<div><b style="height:${v/7*100}%" class="${i==5?'':'l'}"></b><span>${['יולי','אוג׳','ספט׳','אוק׳','נוב׳','דצמ׳'][i]}</span></div>`).join('')}</div></div>
 <h3 class="st">היום בסטודיו <button data-go="p-scan">סריקה</button></h3>
 <div class="card list">${[['נל','נועה לוי','07:00 · פילאטיס מכשירים','אימון ראשון',0],['יב','יעל ברק','08:15 · פילאטיס מכשירים','נכנסה',1],['אח','אמל חורי','06:00 · שיעור פרטי','לא נסרק',2]].map(([a,b,c,d,ok])=>`<div class="it"><span class="av s ${ok==1?'':'b'}">${a}</span><span class="col grow"><span class="b">${b}</span><span class="small">${c}</span></span>${ok==1?`<span class="pill">${ic('check')}${d}</span>`:ok==2?(S.noshow?`<span class="pill g">חויב: לא הגיע</span>`:`<button class="btn sm ghost" style="background:var(--paper);font-size:13px" data-act="noshow">סימון: לא הגיע</button>`):`<span class="pill bl">${d}</span>`}</div>`).join('')}</div>
 <div class="card row" style="margin-top:12px"><svg class="ring" viewBox="0 0 84 84" role="img" aria-label="ציון שותף 86"><circle cx="42" cy="42" r="34" fill="none" stroke="#EEF2FF" stroke-width="10"/><circle cx="42" cy="42" r="34" fill="none" stroke="#2B5CFF" stroke-width="10" stroke-dasharray="184 214" stroke-linecap="round" transform="rotate(-90 42 42)"/><text x="42" y="49" text-anchor="middle" font-weight="900" font-size="22" fill="#14161B">86</text></svg><span class="col grow"><span class="b">ציון שותף</span><span class="small">מעל 70 = שותף מאומת. מופיעים ראשונים בחיפוש.</span></span></div>
 <button class="card row" data-go="p-listing" style="width:100%;margin-top:10px;text-align:start"><span class="col grow"><span class="b">העמוד שלכם מלא ב-80%</span><span class="small">הוסיפו 2 תמונות ושעות פעילות</span><span class="bar l" style="margin-top:8px"><i style="width:80%"></i></span></span>${ic('chev')}</button>
</div>${pTabs('p-home')}</div>`};

const CUST=[['נל','נועה לוי','חדשה','לקוחה חדשה · 21.12',1,80,'new','4.9'],['יב','יעל ברק','פעילה','מאז 2.11 · 9 כניסות',9,690,'act','5.0'],['אח','אמל חורי','פעילה','מאז 14.11 · 5 כניסות',5,349,'act','4.2 · אי-הגעה אחת'],['דמ','דניאל מור','חדש','לקוח חדש · 18.12',1,80,'new','חדש'],['סע','סמאח עודה','לא חזרה','כניסה אחרונה 20.11',2,160,'gone','4.7'],['רג','רועי גבאי','פעיל','מאז 30.10 · 11 כניסות',11,890,'act','4.8']];
V['p-customers']=()=>{const L=CUST.filter(c=>S.cust=='all'||c[6]==S.cust);return `<div class="screen"><div class="body">
 <div class="top"><h2 class="t" style="margin:0">לקוחות מ-Fitdar</h2><span class="pill">14 החודש</span></div>
 <div class="field" style="margin-bottom:10px;position:relative"><input aria-label="חיפוש לקוח" placeholder="חיפוש לפי שם או קוד" style="border:0;padding-inline-start:46px"><span style="position:absolute;inset-inline-start:14px;top:15px;color:var(--mute)">${ic('search')}</span></div>
 <div class="chips">${[['all','הכול'],['new','חדשים'],['act','פעילים'],['gone','לא חזרו']].map(([k,l])=>`<button class="chip ${S.cust==k?'on':''}" data-act="cust:${k}">${l} <span style="opacity:.6">${k=='all'?CUST.length:CUST.filter(c=>c[6]==k).length}</span></button>`).join('')}</div>
 <div class="card list" style="margin-top:12px">${L.map(c=>`<div class="it"><span class="av s ${c[6]=='new'?'':c[6]=='gone'?'k':'b'}">${c[0]}</span><span class="col grow"><span class="b">${c[1]}</span><span class="small">${c[3]}</span><span class="star" style="font-size:12.5px">${starSvg}${c[7]}</span></span><span class="col" style="align-items:flex-end"><span class="b">${nis(c[5])}</span><span class="small">${c[4]} כניסות</span></span></div>`).join('')}</div>
 ${S.cust=='gone'?'':`<div class="card row" style="margin-top:12px;background:var(--lime)"><span class="tile t-k" style="width:44px;height:44px;border-radius:12px">${ic('msg')}</span><span class="col grow"><span class="b">3 לקוחות לא חזרו חודש</span><span style="font-size:14px">שלחו להם הטבה לחזרה דרך האפליקציה</span></span><button class="btn sm" style="background:var(--ink)" data-act="cust:gone">לשלוח</button></div>`}
 <p class="note" style="margin-top:12px">פרטי הקשר נשארים באפליקציה. הודעות ללקוחות נשלחות דרך הצ׳אט של Fitdar.</p>
</div>${pTabs('p-customers')}</div>`};

V['p-scan']=()=>`<div class="screen"><div class="body">${back('p-home','סריקת קוד כניסה')}
 ${S.scan?`<div class="card" style="text-align:center;padding:22px"><span class="tile t-l" style="width:64px;height:64px;border-radius:50%;margin:0 auto">${ic('check')}</span><h2 class="t" style="margin-top:12px">קוד תקין</h2><div class="code" style="font-size:28px">FD-4827</div></div>
 <div class="card list" style="margin-top:10px">${[['לקוחה','נועה לוי'],['אימון','פילאטיס מכשירים · היום 07:00'],['הטבה','אימון ראשון דרך Fitdar, 20%'],['תשלום','₪52 שמור אצל Fitdar, יועבר אליכם אחרי הסריקה'],['דירוג','4.9 · 0 ביטולים מאוחרים'],['עמלת Fitdar',`${paid(fee(80)*100)} (${COM}%) + מע״מ ${paid(vat(fee(80))*100)}`]].map(([a,b])=>`<div class="it"><span class="small" style="width:80px">${a}</span><span class="b grow">${b}</span></div>`).join('')}</div>
 <button class="btn lime" style="margin-top:14px" data-act="checkin">${ic('check')}אישור כניסה</button><button class="btn ghost" style="margin-top:8px" data-act="scan:0">סריקה נוספת</button>`
 :`<div class="scan"><div class="fr"><i></i><i></i><i></i><i></i></div><span class="ln"></span><span class="small" style="position:absolute;bottom:16px">כוונו את המצלמה לקוד של הלקוח</span></div>
 <p class="small" style="text-align:center;margin:16px 0 10px">או הקלידו את הקוד</p>
 <div class="row" style="gap:8px"><div class="field grow" style="margin:0"><input aria-label="קוד כניסה" value="FD-4827" dir="ltr" style="text-align:center;font-weight:800;letter-spacing:2px;border:0"></div><button class="btn sm" style="min-height:52px" data-act="scan:1">בדיקה</button></div>
 <div class="card" style="margin-top:16px"><div class="b">למה סורקים?</div><p class="small" style="margin:6px 0 0">הסריקה מאשרת שהלקוח הגיע דרך Fitdar, נותנת לו XP ונקודות, ומעלה את ציון השותף שלכם.</p></div>`}
</div>${pTabs('')}</div>`;

V['p-listing']=()=>`<div class="screen"><div class="body">
 <div class="top"><h2 class="t" style="margin:0">העסק שלי</h2><button class="btn sm ghost" data-place="galim">תצוגה כמו ללקוח</button></div>
 <div class="card"><div class="row" style="justify-content:space-between"><span class="b">העמוד מלא ב-80%</span><span class="small">2 משימות</span></div><div class="bar l" style="margin-top:8px"><i style="width:80%"></i></div></div>
 <h3 class="st">תמונות <span class="small">4 מתוך 6</span></h3>
 <div class="photos"><span class="slotph t-b" style="border:0;color:#fff">${ic('flower')}</span><span class="slotph t-l" style="border:0">${ic('users')}</span><span class="slotph t-p" style="border:0">${ic('sun')}</span><span class="slotph t-k" style="border:0">${ic('store')}</span><button class="slotph">${ic('cam')}<br>הוספה</button><button class="slotph">${ic('cam')}<br>הוספה</button></div>
 <h3 class="st">אימונים ומחירים <button data-act="svc:new" aria-label="שירות חדש" style="min-width:44px;min-height:44px">${ic('plus')}</button></h3>
 ${S.services===undefined?'<p class="sub">טוענים…</p>':S.services===null?'<div class="card"><div class="b">לא הצלחנו לטעון את השירותים</div><button class="btn sm" style="margin-top:12px" data-act="svcload">לנסות שוב</button></div>':S.services.map(x=>`<div class="card row"><span class="col grow"><span class="b">${esc(x.name)}</span><span class="small">${svcLine(x).map(t=>`<span>${t}</span>`).join(' · ')}</span></span><span class="b">${paid(x.price_agorot)}</span><button class="ib" style="background:var(--paper)" data-act="svc:${x.id}" aria-label="עריכה">${ic('edit')}</button></div>`).join('')||'<div class="card"><div class="b">מה אתם מציעים?</div><p class="small" style="margin:4px 0 12px">אימון בודד, כרטיסייה, קורס שלם או ליווי אונליין.</p><button class="btn sm" data-act="svc:new">הוספת שירות</button></div>'}
 <h3 class="st">איך מתאמנים אצלכם</h3>
 <div class="chips wrap">${[['own','במקום שלנו'],['out','בחוץ או בפארק'],['online','אונליין']].map(([k,l])=>`<button class="chip ${S.modes.includes(k)?'on':''}" data-act="mode:${k}">${l}</button>`).join('')}</div>
 <h3 class="st">באילו שפות אתם נותנים שירות?</h3>
 ${langChips('blang',S.blangs)}<p class="note" style="margin:8px 0 0">סמנו את כל השפות. נציע אתכם למתאמנים שמדברים לפחות אחת מהן.</p>
 <div class="field" style="margin-top:14px"><label for="ab">על העסק</label><textarea id="ab">סטודיו בוטיק קטן על הכרמל. אימונים בקבוצות קטנות על מכשירי רפורמר, למתחילים ולמתקדמים.</textarea></div>
 <div class="card row"><span class="tile t-p" style="width:44px;height:44px;border-radius:12px">${ic('clock')}</span><span class="col grow"><span class="b">שעות פעילות</span><span class="small">עדיין לא מולא</span></span><button class="btn sm">הוספה</button></div>
 <p class="note" style="margin:12px 0">שינויים במחירים ובתמונות מופיעים באפליקציה אחרי בדיקה קצרה של צוות Fitdar.</p>
 <button class="btn" data-act="save">שמירה</button>
</div>${pTabs('p-listing')}</div>`;

V['p-money']=()=>`<div class="screen"><div class="body">
 <div class="top"><h2 class="t" style="margin:0">עמלות ותשלומים</h2><span></span></div>
 <div class="kpis"><div class="kpi hl"><span class="small" style="color:var(--ink)">יועבר אליכם ביום ה׳</span><div class="v">₪2,184</div><span class="small" style="color:var(--ink)">אימונים שנסרקו השבוע</span></div><div class="kpi"><span class="small">עמלת Fitdar החודש</span><div class="v">₪1,516</div><span class="small">לפני מע״מ · כבר נוכתה</span></div><div class="kpi"><span class="small">רכישות דרך Fitdar</span><div class="v">61</div><span class="small">אימונים, כרטיסיות ומנויים</span></div><div class="kpi"><span class="small">דמי ביטול ואי-הגעה (80% שלכם)</span><div class="v">₪264</div><span class="small">2 אי-הגעות, ביטול מאוחר 1</span></div></div>
 <div class="card" style="margin-top:10px"><div class="b" style="margin-bottom:4px">איך זה עובד</div>${feeInfo()}</div>
 <h3 class="st">רכישות בדצמבר <span class="small">61 רכישות</span></h3>
 <div class="card list">${[['נועה לוי','אימון בודד',80],['דניאל מור','אימון בודד',80],['יעל ברק','כרטיסייה 10 כניסות',690],['רועי גבאי','מנוי חודשי',890],['לינה סעד','קורס 12 מפגשים',960,'course'],['56 רכישות נוספות','',4140]].map(([a,b,p,k])=>[a,b?`${b} · ${nis(p)}`:`סה״כ ${nis(p)}`,paid(b?fee(p,k)*100:105280)]).map(([a,b,c])=>`<div class="it"><span class="col grow"><span class="b">${a}</span><span class="small">${b}</span></span><span class="b">${c}</span></div>`).join('')}</div>
 <h3 class="st">חשבוניות</h3>
 <div class="card list">${[['נובמבר 2026','₪498','שולם'],['אוקטובר 2026','₪356','שולם']].map(([a,b,c])=>`<div class="it"><span class="col grow"><span class="b">${a}</span><span class="small">${b} · ${c}</span></span><button class="small b" style="color:var(--blue)">PDF</button></div>`).join('')}</div>
 <p class="note" style="margin-top:12px">העמלות כאן לפני מע״מ.</p>
</div>${pTabs('p-money')}</div>`;

/* ---------- sheets ---------- */
const example=(n,kind)=>{const c=fee(n,kind),v=vat(c);return [['המחיר ללקוח',n],[`עמלת Fitdar ${RATE[kind]}%`,-c],[`מע״מ ${VAT}% על העמלה`,-v],['אתם מקבלים',n-c-v]].map(([a,b],i)=>`<div class="it ${i==3?'tot':''}"><span>${a}</span><span dir="ltr">${b<0?'−':''}${paid(Math.round(Math.abs(b)*100))}</span></div>`).join('')};
const talk=()=>`<p class="note" style="margin:10px 0 0"><span>קורס שעולה יותר מ-${nis(TALK)} לחודש? דברו איתנו ונקבע יחד אחוז שמתאים לשני הצדדים.</span> <button class="b" style="color:var(--blue);min-height:44px" data-act="contact">כתבו לנו</button></p>`;
const feeInfo=()=>`<p class="small" style="margin:0 0 6px">אין דמי הצטרפות ואין מנוי. העמלה היא רק על מה שנמכר דרך Fitdar.</p>
 <div class="list">${[['אימון, כרטיסייה או מנוי',RATE.session],['קורס',RATE.course],['ליווי אונליין חודשי',RATE.online]].map(([a,b])=>`<div class="it"><span class="grow">${a}</span><span class="b">${b}%</span></div>`).join('')}</div>
 <p class="small" style="margin:8px 0">המע״מ הוא על העמלה בלבד, לא על כל המחיר. דוגמה לאימון ב-₪100:</p><div class="sum">${example(100,'session')}</div>
 <p class="note" style="margin:8px 0 0">לפני עמלת הסליקה של Grow.</p>${talk()}`;
const feeSheet=()=>sheet('כמה זה עולה?',feeInfo()+'<button class="btn" style="margin-top:14px" data-act="close">הבנתי</button>');
/* what a partner sells. Signed in: src/listings.ts. Otherwise this sample. */
const SAMPLE_SERVICES=[{id:'1',kind:'session',name:'פילאטיס מכשירים',price_agorot:8000,group_size:8},{id:'2',kind:'pass',name:'כרטיסייה 10 כניסות',price_agorot:69000,sessions:10},{id:'3',kind:'course',name:'קורס פילאטיס למתחילים',price_agorot:96000,sessions:12,months:3,group_size:8,trial_agorot:6000}];
const svcLine=x=>[KINDS[x.kind],x.sessions&&`${x.sessions} מפגשים`,x.group_size&&`עד ${x.group_size} משתתפים`,x.trial_agorot&&`ניסיון ב-${paid(x.trial_agorot)}`,x.platform&&esc(x.platform),x.kind=='online'&&'לחודש'].filter(Boolean);
const num=k=>{const n=parseFloat(val(k).replace(',','.'));return n>0?n:0};
const svcCalc=()=>{const n=num('sprice'),k=S.skind,high=k=='course'&&n/(num('smonths')||1)>TALK;return `${n?`<div class="sum">${example(n,k)}</div><p class="note" style="margin:6px 0 0">לפני עמלת הסליקה של Grow.</p>`:''}${high?talk():''}`};
const svcSheet=()=>{const k=S.skind,course=k=='course',online=k=='online';return sheet(S.sid?'עריכת שירות':'שירות חדש',`
 <div class="chips wrap" role="group" aria-label="סוג" style="margin:8px 0 14px">${Object.entries(KINDS).map(([id,l])=>`<button class="chip ${k==id?'on':''}" style="${k==id?'':'background:var(--paper)'}" data-act="skind:${id}" aria-pressed="${k==id}">${l}</button>`).join('')}</div>
 ${course?'<p class="small" style="margin:0 0 12px">קבוצה קבועה לאורך זמן, שנמכרת ברכישה אחת. למשל קורס שחייה.</p>':online?'<p class="small" style="margin:0 0 12px">תוכנית מרחוק בתשלום חודשי. נציג אותה למתאמנים בשפות שלכם, מכל הארץ.</p>':''}
 ${field('sname','שם','maxlength="120"')}
 ${field('sprice',online?'מחיר לחודש, ₪':course?'מחיר לקורס, ₪':'מחיר, ₪','inputmode="decimal"',1)}
 ${course||k=='pass'?field('ssessions','כמה מפגשים?','inputmode="numeric"',1):''}
 ${course?field('smonths','כמה חודשים?','inputmode="numeric"',1):''}
 ${course||k=='session'?field('sgroup','עד כמה משתתפים? (לא חובה)','inputmode="numeric"',1):''}
 ${course?field('strial','מחיר מפגש ניסיון, ₪ (לא חובה)','inputmode="decimal"',1):''}
 ${online?field('splatform','דרך איזו אפליקציה? (לא חובה)','placeholder="TrainingPeaks" maxlength="60"',1):''}
 <div id="calc">${svcCalc()}</div>
 <button class="btn" style="margin-top:14px" data-act="svcok" ${S.busy?'disabled':''}>${S.busy=='svc'?'שומרים…':'שמירה'}</button>
 ${S.sid?`<button class="btn ghost" style="background:var(--paper);margin-top:8px;color:#B3261E" data-act="svcoff">הסרת השירות</button>`:''}`)};
const SHARE={garmin:['Garmin Connect','More ← Settings ← Connected Apps ← Apple Health'],strava:['Strava','You ← ⚙ ← Manage Apps and Devices ← Health'],whoop:['WHOOP','More ← App Settings ← Integrations ← Apple Health']};
function openDev(id){S.devId=id;S.sheet=S.devHtml=devSheet(id)}
function devSheet(id){const d=DEV.find(x=>x.id==id),st=S.w.status[id],share=!S.w.direct[id]&&SHARE[id];
 const step=(n,t,b,end='')=>`<div class="it" style="align-items:flex-start"><span class="tile t-p b" style="width:32px;height:32px;border-radius:50%">${n}</span><span class="col grow"><span class="b">${t}</span><span class="small">${b}</span>${end}</span></div>`;
 const off=`<button class="btn ghost" style="background:var(--paper);margin-top:8px" data-act="devoff:${id}">ניתוק</button>`;
 let body;
 if(st=='on')body=`<p class="small" style="margin:12px 0">עודכן ב-${hhmm(S.w.syncedAt)}. אימונים חדשים נכנסים בכל פתיחה של האפליקציה.</p><button class="btn" data-act="devsync">עדכון עכשיו</button>${off}`;
 else if(st=='waiting')body=`<p style="margin:12px 0 4px">עוד לא הגיעו נתונים מ-${d.name}.</p><div class="list" style="margin-bottom:12px">${share?step(1,`בודקים את השיתוף ב-${share[0]}`,`<span dir="ltr">${share[1].replace(/←/g,'›')}</span>`,`<button class="small b" style="color:var(--blue);min-height:44px;text-align:start" data-act="devopen:${id}">פתיחת ${share[0]}</button>`)+step(2,'מסנכרנים אימון חדש',id=='garmin'?'Garmin מעבירה רק אימונים מרגע ההפעלה והלאה.':'אימון חדש יופיע כאן אחרי הסנכרון.')+step(3,'בודקים שאישרתם ל-Fitdar','אפליקציית בריאות, בפרופיל שלכם, תחת אפליקציות.'):step(1,'בודקים שיש אימון או דופק מהשעון','באפליקציית בריאות באייפון.')+step(2,'בודקים שאישרתם ל-Fitdar','אפליקציית בריאות, בפרופיל שלכם, תחת אפליקציות.')}</div><button class="btn" data-act="devsync">בדיקה שוב</button>${off}`;
 else body=(share?`<p class="small" style="margin:12px 0 4px">הנתונים של ${d.name} מגיעים דרך אפליקציית הבריאות של Apple.</p><div class="list" style="margin-bottom:12px">${step(1,`מפעילים את Apple Health ב-${share[0]}`,`<span dir="ltr">${share[1].replace(/←/g,'›')}</span>`,`<button class="small b" style="color:var(--blue);min-height:44px;text-align:start" data-act="devopen:${id}">פתיחת ${share[0]}</button>`)}${step(2,'חוזרים לכאן ומחברים','Apple תשאל מה Fitdar יכולה לקרוא. מסמנים הכול.')}</div>`
  :`<p class="small" style="margin:12px 0 4px">${id=='apple'?'Apple תשאל מה Fitdar יכולה לקרוא. מסמנים הכול.':`ייפתח דף הכניסה של ${d.name}, ושם מאשרים.`}</p><div class="list" style="margin-bottom:12px">${d.gets.split(', ').map(g=>`<div class="it">${ic('check')}<span class="grow">${g}</span></div>`).join('')}</div>`)
  +`<p class="note" style="margin:0 0 14px">${ic('lock')} רק קריאה. אפשר לנתק בכל רגע.</p><button class="btn" data-act="devok:${id}">${share?'הפעלתי, אפשר לחבר':'חיבור'}</button>`;
 return `<div class="sheet-bg" data-act="close"><div class="sheet" data-stop="1" role="dialog" aria-label="${d.name}" style="max-height:88%;overflow-y:auto"><div class="grab"></div>
 <div class="row"><span class="dev">${devLogo(d)}</span><span class="b grow" style="font-size:19px">${st=='on'?`${d.name} מחובר`:`חיבור ${d.name}`}</span></div>${body}</div></div>`}
function rateCust(){return `<div class="sheet-bg" data-act="close"><div class="sheet" data-stop="1" role="dialog" aria-label="דירוג לקוחה"><div class="grab"></div>
 <div class="row"><span class="tile t-l" style="width:48px;height:48px;border-radius:50%">${ic('check')}</span><span class="col grow"><span class="b" style="font-size:19px">הכניסה אושרה</span><span class="small">נועה קיבלה 50 XP. ₪52 יועברו אליכם.</span></span></div>
 <p class="b" style="margin:16px 0 8px">איך הייתה נועה כמתאמנת?</p>
 <div class="row" style="gap:6px;justify-content:center;margin-bottom:12px">${[1,2,3,4,5].map(()=>`<span class="star" style="width:44px;height:44px;justify-content:center">${starSvg.replace('<svg','<svg style="width:36px;height:36px"')}</span>`).join('')}</div>
 <div class="chips wrap" style="margin-bottom:14px">${['הגיעה בזמן','מנומסת','שמרה על הציוד','איחרה'].map((x,i)=>`<span class="chip ${i<2?'on':''}">${x}</span>`).join('')}</div>
 <p class="note" style="margin:0 0 12px">הדירוג נראה רק לשותפים. מתאמנים עם הרבה ביטולים מאוחרים או אי-הגעות יורדים בדירוג.</p>
 <button class="btn" data-act="custrated">שמירת דירוג</button></div></div>`}
function termsSheet(){return `<div class="sheet-bg" data-act="close"><div class="sheet" data-stop="1" role="dialog" aria-label="תנאי ביטול והחזרים" style="max-height:86%;overflow-y:auto"><div class="grab"></div>
 <div class="b" style="font-size:20px;margin-bottom:6px">תנאי ביטול והחזרים</div><p class="small" style="margin:0 0 10px">חלים על כל הזמנה דרך Fitdar, בכל המקומות.</p>
 <div class="list">${[['מתי מחויבים','הכרטיס נשמר בהזמנה אצל חברת הסליקה Grow. Fitdar לא שומרת את פרטי הכרטיס. החיוב בפועל רק אחרי האימון, או לפי הסעיפים כאן.'],['ביטול חינם','עד 8 שעות לפני תחילת האימון. לא מחויבים בכלום.'],['ביטול מאוחר','פחות מ-8 שעות לפני האימון: חיוב 50% מהמחיר.'],['לא הגעתם','בלי סריקת קוד בכניסה: חיוב 100% מהמחיר.'],['הזמנה של הרגע האחרון','אימון שמתחיל בפחות מ-8 שעות: ביטול חינם רק ב-30 הדקות הראשונות אחרי ההזמנה.'],['העסק ביטל','החזר מלא, כולל נקודות שמומשו.'],['לאן הולך הכסף','80% מדמי הביטול ואי-ההגעה עוברים לעסק, 20% ל-Fitdar.'],['החזרים','החזר לכרטיס תוך עד 14 ימי עסקים.']].map(([a,b])=>`<div class="it" style="align-items:flex-start"><span class="col"><span class="b">${a}</span><span class="small">${b}</span></span></div>`).join('')}</div>
 <p class="note" style="margin:8px 0 14px">טיוטה לבדיקת עורך דין. כל זכות לפי חוק הגנת הצרכן נשמרת.</p>
 <button class="btn" data-act="close2">הבנתי</button></div></div>`}
function psetSheet(){return `<div class="sheet-bg" data-act="close"><div class="sheet" data-stop="1" role="dialog" aria-label="הגדרות חשבון"><div class="grab"></div>
 <div class="b" style="font-size:20px;margin-bottom:4px">הגדרות חשבון</div><p class="small" style="margin:0 0 6px"><bdi>${S.user?esc(S.user.email):'ronit@galim-studio.co.il'}</bdi></p>
 <div class="list">${[['user','פרטי בעל/ת העסק'],['users','צוות והרשאות'],['coin','פרטי בנק להעברות'],['bell','התראות'],['lock','תנאי שותפים ומדיניות פרטיות','legal:partner-terms'],['heart','עוברים לחשבון מתאמן','trainee']].map(([i,a,act])=>`<button class="it" style="width:100%;text-align:start" ${act?`data-act="${act}"`:''}>${ic(i)}<span class="grow b">${a}</span>${ic('chev')}</button>`).join('')}</div>
 <button class="btn ghost" style="background:var(--paper);margin-top:8px" data-act="logout">${ic('out')}יציאה</button>
 <button class="small b" style="display:block;margin:10px auto 0;color:#B3261E;min-height:44px" data-act="del:p">מחיקת חשבון השותף</button></div></div>`}
function delSheet(r){const t=r=='t';const gone=t?['הפרופיל, התמונה והעדפות האימון',...(S.user&&S.user.business?['עמוד העסק שלכם ב-Fitdar']:[]),'הנקודות בארנק וקוד חבר מביא חבר','היסטוריית אימונים, XP ותגים','החיבור לשעון ולאפליקציות והנתונים שיובאו מהם','כרטיס האשראי השמור']:['עמוד העסק, התמונות והמחירים, מהחיפוש ומהמפה','פרטי הצוות וההרשאות','רשימת הלקוחות שלכם באפליקציה','פרטי הבנק שלכם, אחרי ההעברה האחרונה','הביקורות שקיבלתם'];
 const kept=t?['קבלות וחשבוניות על רכישות: נשמרות 7 שנים כפי שמחייב החוק','ביקורות שכתבתם: נשארות בלי שם ובלי תמונה']:['חשבוניות ודוחות עמלה: נשמרים 7 שנים כפי שמחייב החוק','רישום רכישות הלקוחות שלכם: נשמר לצורכי חשבונאות והחזרים'];
 const before=t?'הזמנה עתידית אחת (מחר 07:00) תבוטל עכשיו. היא עדיין בטווח הביטול החינמי, כך שלא תחויבו.':'3 הזמנות עתידיות יבוטלו והלקוחות יקבלו החזר מלא. ₪2,184 שמגיעים לכם יועברו ביום ה׳ כרגיל.';
 return `<div class="sheet-bg" data-act="close"><div class="sheet" data-stop="1" role="dialog" aria-label="מחיקת חשבון" style="max-height:88%;overflow-y:auto"><div class="grab"></div>
 <div class="b" style="font-size:20px">${t?'למחוק את החשבון?':'למחוק את חשבון השותף?'}</div><p class="small" style="margin:4px 0 12px">המחיקה סופית ותושלם תוך 30 יום. אפשר לבטל אותה עד אז בכניסה חוזרת. התמונה והכרטיסים השמורים נמחקים מיד.</p>
 ${S.user?'':`<div class="warn" style="margin-bottom:12px">${before}</div>`}
 <div class="b" style="margin-bottom:4px">מה נמחק</div><div class="list">${gone.map(x=>`<div class="it" style="padding:8px 0">${ic('check')}<span class="small" style="color:var(--ink)">${x}</span></div>`).join('')}</div>
 <div class="b" style="margin:10px 0 4px">מה נשמר</div><div class="list">${kept.map(x=>`<div class="it" style="padding:8px 0">${ic('lock')}<span class="small" style="color:var(--ink)">${x}</span></div>`).join('')}</div>
 <div style="margin-top:12px">${field('del','כדי לאשר, כתבו "מחיקה"','autocomplete="off" autocapitalize="off"')}</div>
 <button class="btn" style="background:#B3261E" data-act="delok:${r}" ${S.busy?'disabled':''}>${S.busy=='del'?'רגע…':'מחיקת החשבון לצמיתות'}</button>
 <button class="btn ghost" style="background:var(--paper);margin-top:8px" data-act="close2">ביטול</button></div></div>`}
/* signed in again within the 30 days: they choose before anything else */
const keepSheet=()=>`<div class="sheet-bg"><div class="sheet" role="dialog" aria-label="החשבון בתהליך מחיקה"><div class="grab"></div>
 <div class="b" style="font-size:20px">החשבון בתהליך מחיקה</div><p style="margin:6px 0 16px"><span>הוא יימחק סופית בתאריך</span> <b>${longDate(S.user.deletion)}</b>.</p>
 <button class="btn" data-act="keep" ${S.busy?'disabled':''}>${S.busy=='keep'?'רגע…':'להשאיר את החשבון'}</button>
 <button class="btn ghost" style="background:var(--paper);margin-top:8px" data-act="logout">יציאה, המחיקה תימשך</button></div></div>`;
const mailSheet=reset=>sheet('שלחנו לכם מייל',`<p style="margin:0 0 8px"><bdi class="b">${esc(S.f.email)}</bdi></p><p class="sub">${reset?'פתחו אותו באייפון הזה ולחצו על הקישור כדי לבחור סיסמה חדשה.':'פתחו אותו באייפון הזה ולחצו על הקישור. הוא יחזיר אתכם לכאן, כבר מחוברים.'}</p><p class="note" style="margin:0 0 14px">לא הגיע? בדקו גם בספאם.</p><button class="btn" data-act="close">הבנתי</button>`);
const passSheet=()=>sheet('סיסמה חדשה',`${field('newpass','סיסמה (לפחות 8 תווים)','type="password" autocomplete="new-password"',1)}<button class="btn" data-act="newpass" ${S.busy?'disabled':''}>${S.busy=='mail'?'רגע…':'שמירה'}</button>`);
function rateSheet(){return `<div class="sheet-bg" data-act="close"><div class="sheet" data-stop="1" role="dialog" aria-label="דירוג אימון"><div class="grab"></div>
 <div class="b" style="font-size:19px">איך היה בבוקס האוס?</div><p class="small" style="margin:4px 0 12px">רק מי שנכנס עם קוד Fitdar יכול לדרג. ככה כל ביקורת אמיתית.</p>
 <div class="row" style="gap:6px;justify-content:center;margin-bottom:12px">${[1,2,3,4,5].map(()=>`<span class="star" style="width:44px;height:44px;justify-content:center">${starSvg.replace('<svg','<svg style="width:36px;height:36px"')}</span>`).join('')}</div>
 <div class="field"><label for="rv">כמה מילים (לא חובה)</label><textarea id="rv">מאמן מעולה, אווירה טובה. אחזור.</textarea></div>
 <button class="btn" data-act="rated">פרסום ביקורת · +20 XP</button></div></div>`}

const langSheet=()=>`<div class="sheet-bg" data-act="close"><div class="sheet" data-stop="1" role="dialog" aria-label="השפות שלי"><div class="grab"></div>
 <div class="b" style="font-size:20px">אילו שפות אתם מדברים?</div><p class="small" style="margin:4px 0 14px">סמנו את כל השפות שנוח לכם להתאמן בהן. נציע לכם מקומות שמדברים לפחות אחת מהן.</p>
 ${langChips('lang',S.langs)}
 <button class="btn" style="margin-top:18px" data-act="close">סיום</button></div></div>`;
const uiSheet=()=>`<div class="sheet-bg" data-act="close"><div class="sheet" data-stop="1" role="dialog" aria-label="שפת האפליקציה"><div class="grab"></div>
 <div class="b" style="font-size:20px;margin-bottom:6px">שפת האפליקציה</div>
 <div class="list">${LANGS.map(([k,n])=>`<button class="it" style="width:100%;text-align:start;min-height:52px" data-act="ui:${k}" lang="${k}"><span class="grow b">${n}</span>${S.ui==k?ic('check'):''}</button>`).join('')}</div></div></div>`;

/* ---------- app language: screens are written in Hebrew, i18n.js holds the other languages ---------- */
const NUM=/\d[\d,.:]*\d|\d/g;
function tr(text){
 if(S.ui=='he')return text;
 const one=t=>{const nums=t.match(NUM)||[],hit=window.FITDAR_I18N[t.replace(NUM,'#')];if(!hit)return null;
  let i=0;return hit[S.ui].replace(/#(\d)?/g,(_,n)=>nums[n?n-1:i++])};
 const t=text.trim().replace(/\s+/g,' ');if(!/[א-ת]/.test(t))return text;
 const out=one(t)??t.split(' · ').map(x=>one(x)??x).join(' · ');
 return text.replace(/^(\s*)[\s\S]*?(\s*)$/,(_,a,b)=>a+out+b);
}
function translate(root){
 if(S.ui=='he')return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);while(w.nextNode())w.currentNode.data=tr(w.currentNode.data);
 root.querySelectorAll('[placeholder],[aria-label],input[value],textarea').forEach(e=>{
  for(const a of ['placeholder','aria-label'])if(e.hasAttribute(a))e.setAttribute(a,tr(e.getAttribute(a)));
  if(e.matches('input[value]:not(#sq):not(#ct):not([data-f])'))e.value=tr(e.value);
 });
}
/* remembered on the phone, and on the account when signed in (App.tsx) */
function savePrefs(){const p={ui:S.ui,languages:S.langs,chosen:S.langsSet};try{localStorage.setItem('fitdar-prefs',JSON.stringify(p))}catch{}native({type:'prefs:save',prefs:p})}
function loadPrefs(p){if(!p||!LANGS.some(([k])=>k==p.ui))return;const l=(p.languages||[]).filter(x=>LANGS.some(([k])=>k==x));S.ui=p.ui;S.langs=l.length?l:[p.ui];S.langsSet=!!p.chosen}
const toggle=(list,v)=>{const n=list.includes(v)?list.filter(x=>x!=v):[...list,v];return n.length?n:list}; /* never empty */

/* ---------- render + events ---------- */
const phone=document.getElementById('phone');
/* signed in, these screens still show sample activity until bookings open */
const SAMPLE=['t-home','t-search','t-now','t-book','t-ticket','t-activity','t-wallet','t-profile','p-home','p-customers','p-scan','p-listing','p-money'];
const sampleNote=()=>`<div class="warn" style="margin-bottom:14px">${S.scr=='p-listing'?'השירותים שתוסיפו נשמרים. שאר העמוד כאן הוא דוגמה.':S.scr[0]=='p'?'הנתונים כאן הם דוגמה. המספרים שלכם יופיעו כשההזמנות ייפתחו.':'המקומות וההזמנות כאן הם דוגמה עד שההזמנות ייפתחו. שום דבר לא מחויב.'}</div>`;
function render(){const f=V[S.scr]||V.welcome;let h=f();if(S.user&&SAMPLE.includes(S.scr))h=h.replace('<div class="body">','<div class="body">'+sampleNote());if(S.sheet&&!h.includes(S.sheet))h+=S.sheet;if(S.toast)h+=`<div class="toast" role="status">${ic(S.toastBad?'alert':'check')}${S.toast}</div>`;phone.innerHTML=h;
 phone.querySelectorAll('[data-f]').forEach(i=>i.value=S.f[i.dataset.f]??'');phone.querySelectorAll('[data-ok]').forEach(i=>i.checked=!!S.ok[i.dataset.ok]);
 document.documentElement.lang=S.ui;document.documentElement.dir=rtl()?'rtl':'ltr';translate(phone);
 document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.go==S.scr));}
/* back arrows return to the screen you came from; screens with a tab bar start a new trail */
const ROOTS=['welcome','t-home','p-home'];
function go(s,isBack){
 if(s!=S.scr){if(ROOTS.includes(s))hist.length=0;else if(!isBack)hist.push(S.scr)}
 S.scr=s;S.sheet='';S.toast='';S.err={};enter(s);if(location.hash!=='#'+s)history.replaceState(null,'','#'+s);render();const b=phone.querySelector('.body');if(b)b.scrollTop=0;}
/* only the message goes away afterwards: redrawing would close the keyboard on someone typing */
let tt;function toast(m,bad){S.toast=m;S.toastBad=bad;render();clearTimeout(tt);tt=setTimeout(()=>{S.toast='';phone.querySelector('.toast')?.remove()},bad?4500:2600)}
function enter(s){
 if(s=='t-details')Object.assign(S.f,S.user?{first:S.user.first,last:S.user.last,phone:S.user.phone.replace(/^\+972/,'0'),mail:S.user.email,photo:''}:{first:'נועה',last:'לוי',phone:'050-1234567',email:'noa@example.com',photo:''});
 if(s=='t-pay'){if(S.user){S.pay=undefined;native({type:'pay:load'})}else S.pay??=structuredClone(SAMPLE_PAY)}
 if(s=='p-listing'){if(S.user&&S.user.business){S.services=undefined;native({type:'listings:load'})}else S.services??=structuredClone(SAMPLE_SERVICES)}
}
document.addEventListener('click',e=>{
 const st=e.target.closest('[data-stop]'),a=e.target.closest('[data-act],[data-go],[data-place]');if(!a)return;
 if(a.dataset.place){S.place=a.dataset.place;S.group=0;return go('t-place')}
 if(a.dataset.go){if(a.dataset.auth)S.auth=a.dataset.auth;else if(/auth$/.test(a.dataset.go))S.auth='up';if(a.dataset.go=='p-auth'&&!S.blangsSet)S.blangs=[S.ui];if(a.dataset.go=='t-onb'&&S.scr=='t-auth')S.onb=0;if(a.dataset.go=='t-ticket'&&S.scr=='t-book'){S.q='';S.scr='t-home';hist.length=0}/* never back into a paid booking */const to=a.dataset.go;return go(S.user&&to=='t-auth'?traineeStart():S.user&&S.user.business&&to=='p-auth'?'p-home':to)}
 if(st&&a.dataset.act=='close'&&a.contains(st))return;
 const[k,v]=a.dataset.act.split(':');
 if(k=='close'){S.sheet=''}
 else if(k=='ui'){S.ui=v;S.uiPicked=true;if(!S.langsSet)S.langs=[v];S.sheet='';savePrefs()}
 else if(k=='uis')S.sheet=uiSheet();
 else if(k=='langs')S.sheet=langSheet();
 else if(k=='lang'){S.langs=toggle(S.langs,v);S.langsSet=true;savePrefs();if(S.sheet)S.sheet=langSheet()}
 else if(k=='blang'){S.blangs=toggle(S.blangs,v);S.blangsSet=true}
 else if(k=='back'){if(S.scr=='t-onb'&&S.onb)S.onb--;else if(S.scr=='t-details'&&S.user&&!complete(S.user))return logout();else return go(hist.pop()||v,true)}
 else if(k=='login')return login(v);
 else if(k=='logout')return logout();
 else if(k=='auth'){S.auth=v;S.err={}}
 else if(k=='mail')return mailForm(v);
 else if(k=='forgot')return forgotPass();
 else if(k=='newpass')return newPass();
 else if(k=='details')return sendDetails();
 else if(k=='onbdone')return finishOnb();
 else if(k=='trainee')return go(traineeStart());
 else if(k=='join'){S.plan=v;return go('t-join')}
 else if(k=='group')S.group=+v;
 else if(k=='joinok'){if(check({join:S.ok.join?'':'צריך לאשר כדי להמשיך'})){S.ok.join=false;S.scr='t-home';hist.length=0;go('t-joined')}return}
 else if(k=='leave'){go('t-home');return toast('הליווי בוטל. לא יהיו חיובים נוספים')}
 else if(k=='fees')S.sheet=feeSheet();
 else if(k=='contact')return openPage('mailto:info@annettedemirjian.com?subject=Fitdar');
 else if(k=='svc')openService(v);
 else if(k=='svcload')enter('p-listing');
 else if(k=='skind'){S.skind=v;S.err={};S.sheet=svcSheet()}
 else if(k=='svcok')return saveService();
 else if(k=='svcoff')return removeService();
 else if(k=='legal')return openPage('https://fitdar-il.vercel.app/#'+v);
 else if(k=='keep'){S.busy='keep';S.sheet=keepSheet();native({type:'account:keep'})}
 else if(k=='payload'){enter('t-pay')}
 else if(k=='addcard')S.sheet=addCardSheet();
 else if(k=='card')S.sheet=cardSheet(S.pay.cards.find(c=>c.id==v));
 else if(k=='cardmain'||k=='cardoff')return changeCard(k,v);
 else if(k=='inv')S.sheet=invSheet(S.pay.invoices.find(i=>i.id==v));
 else if(k=='invpdf')return savePdf(S.pay.invoices.find(i=>i.id==v));
 else if(k=='onb')S.onb=Math.min(3,S.onb+1);
 else if(k=='sport'){S.sports=S.sports.includes(v)?S.sports.filter(x=>x!=v):[...S.sports,v]}
 else if(k=='goal')S.goal=v;
 else if(k=='dev'){openDev(v)}
 else if(k=='devok'||k=='devoff'||k=='devopen'||k=='devsync'){
  if(!inApp())return toast('החיבור פועל באפליקציה באייפון');
  if(k=='devopen')return native({type:'wearables:open',id:v});
  S.sheet='';
  if(k=='devok'){if(S.wbusy)return;S.wbusy=v;native({type:'wearables:connect',id:v})}
  else if(k=='devoff')native({type:'wearables:disconnect',id:v});
  else native({type:'wearables:refresh'});
 }
 else if(k=='tab')S.tab=v;
 else if(k=='win')S.win=+v;
 else if(k=='pset')S.sheet=psetSheet();
 else if(k=='del'){S.prev='';S.f.del='';S.err={};S.sheet=delSheet(v)}
 else if(k=='delok'){
  S.err=(S.f.del||'').trim().toLowerCase()==tr('מחיקה').toLowerCase()?{}:{del:'כדי למחוק צריך לכתוב את המילה כאן'};
  if(!S.err.del){if(!S.user){S.sheet='';return toast('זו תצוגה לדוגמה, אין חשבון למחוק',true)}S.busy='del';native({type:'account:delete'})}
  S.sheet=delSheet(v);
 }
 else if(k=='terms'){S.prev=S.sheet;S.sheet=termsSheet()}
 else if(k=='close2'){S.sheet=S.prev||'';S.prev=''}
 else if(k=='quick'){S.q=v;S.sheet=quickSheet(v)}
 else if(k=='quickok'){S.sheet='';const q=S.q;go('t-ticket');S.q=q;render();return}
 else if(k=='pick')S.place=v;
 else if(k=='day')S.day=+v;
 else if(k=='slot')S.slot=+v;
 else if(k=='pts')S.pts=!S.pts;
 else if(k=='pass')S.pass=+v;
 else if(k=='rate')S.sheet=rateSheet();
 else if(k=='rated'){S.sheet='';S.rated=true;return toast('הביקורת פורסמה עם תג "הזמינה דרך Fitdar"')}
 else if(k=='period')S.period=v;
 else if(k=='cust')S.cust=v;
 else if(k=='scan')S.scan=+v;
 else if(k=='checkin'){S.scan=0;S.sheet=rateCust();}
 else if(k=='custrated'){S.sheet='';return toast('תודה. הדירוג נשמר בפרופיל של נועה')}
 else if(k=='noshow'){S.noshow=true;return toast('סומן לא הגיע. אמל חויב ₪220, ₪176 (80%) יועברו אליכם')}
 else if(k=='cancel'){return toast('ביטול חינם: הכרטיס לא חויב')}
 else if(k=='biz')S.biz=v;
 else if(k=='mode'){S.modes=S.modes.includes(v)?S.modes.filter(x=>x!=v):[...S.modes,v]}
 else if(k=='save'){PLACES[0].langs=[...S.blangs];return toast('נשמר. השינויים יופיעו אחרי בדיקה')}
 render();
});
document.addEventListener('input',e=>{
 if(e.target.id=='rd'){S.km=+e.target.value;document.getElementById('km').textContent=S.km}
 if(e.target.id=='sq'){S.query=e.target.value;const r=document.getElementById('res');r.innerHTML=results();translate(r)}
 if(e.target.id=='ct')S.city=e.target.value;
 const k=e.target.dataset.f;if(k){S.f[k]=e.target.value;if(k[0]=='s'&&document.getElementById('calc')){const c=document.getElementById('calc');c.innerHTML=svcCalc();translate(c)}if(S.err[k]){delete S.err[k];e.target.removeAttribute('aria-invalid');document.getElementById('e-'+k)?.remove()}}
});
document.addEventListener('change',e=>{
 const k=e.target.dataset.ok;if(k){S.ok[k]=e.target.checked;if(S.err[k]){delete S.err[k];e.target.closest('label').querySelector('.ferr')?.remove()}}
 if('photo' in e.target.dataset&&e.target.files[0])readPhoto(e.target.files[0]);
});

/* ---------- link to the iPhone app (App.tsx) ---------- */
const inApp=()=>!!window.ReactNativeWebView;
function native(m){if(inApp())window.ReactNativeWebView.postMessage(JSON.stringify(m))}
function openPage(url){if(inApp())native({type:'open',url});else open(url,'_blank','noopener')}
/* true when the app can do it; otherwise says so */
function needsApp(){if(inApp())return true;toast('הכניסה פועלת באפליקציה באייפון',true);return false}
function login(provider){
 if(S.busy||!needsApp())return;
 S.busy=provider;render();native({type:'auth:login',provider});
}
const EMAIL=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const val=k=>(S.f[k]||'').trim();
/* check(): shows what is missing next to each field, true when all is well */
function check(errors){S.err=Object.fromEntries(Object.entries(errors).filter(([,v])=>v));render();const first=phone.querySelector('.ferr');first?.scrollIntoView({block:'center'});return !first}
const badEmail=()=>EMAIL.test(val('email'))?'':'כתבו כתובת מייל מלאה';
const badPass=k=>(S.f[k]||'').length>=8?'':'לפחות 8 תווים';
function mailForm(who){
 const up=S.auth=='up',partner=who=='p';
 const e=S.user?{}:{email:badEmail(),pass:up?badPass('pass'):S.f.pass?'':'כתבו את הסיסמה'};
 const joins=partner&&(up||S.user);
 if(joins)Object.assign(e,{bname:val('bname')?'':'שדה חובה',bcity:val('bcity')?'':'שדה חובה',partner:S.ok.partner?'':'צריך לאשר כדי להמשיך'});
 if(!check(e)||!needsApp())return;
 const business=joins?{name:val('bname'),kind:S.biz,city:val('bcity'),langs:S.blangs}:null;
 S.busy='mail';render();
 if(S.user)native({type:'account:business',business});
 else if(up)native({type:'auth:signup',email:val('email'),password:S.f.pass,business});
 else native({type:'auth:password',email:val('email'),password:S.f.pass});
}
function forgotPass(){if(!check({email:badEmail()})||!needsApp())return;S.busy='mail';S.reset=true;render();native({type:'auth:forgot',email:val('email')})}
function newPass(){const e=badPass('newpass');S.err=e?{newpass:e}:{};if(!e){S.busy='mail';native({type:'auth:newpassword',password:S.f.newpass})}S.sheet=passSheet();render()}
/* 050-1234567, 9725..., +44...: kept as +country number, '' when it is not a phone number */
function phoneNumber(t){const d=t.replace(/[^\d+]/g,'');return /^0\d{8,9}$/.test(d)?'+972'+d.slice(1):/^972\d{8,9}$/.test(d)?'+'+d:/^\+[1-9]\d{7,14}$/.test(d)?d:''}
function sendDetails(){
 const number=phoneNumber(val('phone'));
 if(!check({photo:S.f.photo||S.user&&S.user.photo?'':'צריך להוסיף תמונה',first:val('first')?'':'שדה חובה',last:val('last')?'':'שדה חובה',phone:number?'':'כתבו מספר טלפון מלא'}))return;
 if(!S.user){go('t-profile',true);return toast('זו תצוגה לדוגמה. נרשמים כדי לשמור',true)}
 S.busy='details';render();
 native({type:'account:details',details:{first:val('first'),last:val('last'),phone:number,photo:S.f.photo?S.f.photo.split(',')[1]:null}});
}
/* a square of at most 640 px is plenty for a profile and quick to upload */
function readPhoto(file){
 const img=new Image(),url=URL.createObjectURL(file);
 img.onload=()=>{const side=Math.min(img.width,img.height),px=Math.min(640,side),c=document.createElement('canvas');c.width=c.height=px;
  c.getContext('2d').drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,px,px);URL.revokeObjectURL(url);
  S.f.photo=c.toDataURL('image/jpeg',.85);delete S.err.photo;render()};
 img.onerror=()=>{URL.revokeObjectURL(url);toast('לא הצלחנו לפתוח את התמונה. נסו תמונה אחרת',true)};
 img.src=url;
}
function finishOnb(){
 savePrefs();if(!S.user)return go('t-home');
 S.busy='onb';render();native({type:'account:training',training:{city:S.city.trim(),sports:S.sports,goal:S.goal,km:S.km}});
}
function setUser(u){
 S.user=u;S.pay=null;S.services=null;
 if(u)Object.assign(S,{sports:u.sports,goal:u.goal,city:u.city,km:u.km||5});
}
function logout(){native({type:'auth:logout'});setUser(null);S.f={};S.ok={};S.busy='';Object.assign(S,SAMPLE_TRAINEE);go('welcome')}
/* where someone lands once we know who they are */
function arrive(){
 if(S.user.deletion){go('welcome');S.sheet=keepSheet();return render()}
 if(S.user.business&&S.scr!='t-auth')return go('p-home');
 if(S.scr=='p-auth')return render(); /* signed in from the partner side: the business details are next */
 S.onb=0;go(traineeStart());
}
function changeCard(k,id){
 S.sheet='';S.payMsg=k=='cardmain'?'הכרטיס הראשי עודכן':'הכרטיס הוסר';
 if(S.user){native({type:k=='cardmain'?'pay:default':'pay:remove',id});return render()}
 if(k=='cardmain')S.pay.cards.forEach(c=>c.is_default=c.id==id);
 else S.pay.cards=S.pay.cards.filter(c=>c.id!=id);
 toast(S.payMsg);
}
const agorot=k=>Math.round(num(k)*100);
function openService(id){
 const x=id=='new'?{kind:'session'}:S.services.find(l=>l.id==id);if(!x)return;
 S.sid=x.id;S.skind=x.kind;S.err={};
 Object.assign(S.f,{sname:x.name||'',sprice:x.price_agorot?x.price_agorot/100:'',ssessions:x.sessions||'',smonths:x.months||'',sgroup:x.group_size||'',strial:x.trial_agorot?x.trial_agorot/100:'',splatform:x.platform||''});
 for(const k in S.f)S.f[k]=String(S.f[k]??'');
 S.sheet=svcSheet();
}
function saveService(){
 const k=S.skind,course=k=='course',need=on=>on?'':'שדה חובה';
 S.err=Object.fromEntries(Object.entries({sname:need(val('sname')),sprice:need(num('sprice')),ssessions:course||k=='pass'?need(num('ssessions')):'',smonths:course?need(num('smonths')):''}).filter(([,v])=>v));
 if(Object.keys(S.err).length){S.sheet=svcSheet();return render()}
 const whole=(on,f)=>on&&num(f)?Math.max(1,Math.round(num(f))):null;
 const listing={id:S.sid||null,kind:k,name:val('sname'),price_agorot:agorot('sprice'),sessions:whole(course||k=='pass','ssessions'),months:whole(course,'smonths'),group_size:whole(course||k=='session','sgroup'),trial_agorot:course&&num('strial')?agorot('strial'):null,platform:k=='online'&&val('splatform')||null};
 if(S.user){S.busy='svc';S.sheet=svcSheet();render();return native({type:'listings:save',listing})}
 if(S.sid)S.services=S.services.map(x=>x.id==S.sid?listing:x);else S.services.push({...listing,id:String(Date.now())});
 S.sheet='';toast('נשמר. השינויים יופיעו אחרי בדיקה');
}
function removeService(){
 S.sheet='';if(S.user){native({type:'listings:remove',id:S.sid});return render()}
 S.services=S.services.filter(x=>x.id!=S.sid);toast('השירות הוסר');
}
function savePdf(i){
 if(!i.pdf_url)return toast('זו חשבונית לדוגמה. אחרי תשלום אמיתי אפשר להוריד',true);
 if(!inApp())return openPage(i.pdf_url);
 S.busy='pdf';S.payMsg='';S.sheet=invSheet(i);render();native({type:'pay:invoice',number:i.number,url:i.pdf_url});
}
const ERRORS={network:'אין חיבור לאינטרנט. נסו שוב',invalid_credentials:'המייל או הסיסמה לא נכונים',email_not_confirmed:'צריך לאשר קודם את המייל ששלחנו לכם',user_already_exists:'כבר יש חשבון עם המייל הזה. עברו לכניסה',
 weak_password:'הסיסמה קלה מדי לניחוש. בחרו אחרת',same_password:'זו הסיסמה הקודמת. בחרו אחרת',email_address_invalid:'כתבו כתובת מייל מלאה',email_address_not_authorized:'עוד אי אפשר לשלוח מיילים לכתובת הזו. נסו Google או Apple',
 over_email_send_rate_limit:'נשלחו יותר מדי מיילים. נסו שוב בעוד שעה',bad_link:'הקישור כבר לא תקף. נסו להיכנס עם המייל והסיסמה',staff_account:'חשבון צוות של Fitdar לא נמחק מכאן. פנו לבעלי החשבון'};
const errorText=(reason,provider)=>ERRORS[reason]||(provider?reason=='not_enabled'?`הכניסה עם ${provider} עדיין לא הופעלה`:`הכניסה עם ${provider} לא הצליחה. נסו שוב`:'משהו השתבש. נסו שוב');
window.fitdarNative=m=>{
 if(m.type=='prefs:load'){if(m.prefs)loadPrefs(S.uiPicked?{...m.prefs,ui:S.ui}:m.prefs);return render()} /* a language picked just now wins */
 if(m.type=='auth:session'){if(!m.user)return;setUser(m.user);if(S.scr=='welcome')arrive();return}
 if(m.type=='wearables:state'){S.w=m.state;
  // Arrives whenever the app is reopened, so it must not wipe text someone is typing.
  const devOpen=S.sheet&&S.sheet==S.devHtml;
  if(devOpen)openDev(S.devId);
  if(devOpen||!S.sheet&&(['t-home','t-activity','t-devices','t-profile'].includes(S.scr)||S.scr=='t-onb'&&S.onb==3)){const y=phone.querySelector('.body')?.scrollTop;render();const b=phone.querySelector('.body');if(b)b.scrollTop=y}
  return}
 if(m.type=='wearables:result'){S.wbusy='';const n=DEV.find(d=>d.id==m.id).name;
  if(m.result=='waiting'){openDev(m.id);return render()}
  return toast({on:`${n} מחובר`,cancelled:'החיבור בוטל',unavailable:'Apple Health לא זמין במכשיר הזה',error:`החיבור ל-${n} לא הצליח. נסו שוב`}[m.result])}
 if(m.type=='pay:state'){S.busy='';S.pay=m.payments;if(S.scr=='t-pay')render();return}
 if(m.type=='pay:done'){S.busy='';S.sheet='';return m.ok?S.payMsg?toast(S.payMsg):render():toast('משהו השתבש. נסו שוב',true)}
 if(m.type=='listings:state'){S.busy='';S.services=m.listings;if(S.scr!='p-listing')return;
  if(m.saved&&m.ok)S.sheet='';else if(m.saved&&S.sheet)S.sheet=svcSheet();
  if(m.saved)return m.ok?toast(m.saved=='removed'?'השירות הוסר':'נשמר. השינויים יופיעו אחרי בדיקה'):toast('משהו השתבש. נסו שוב',true);
  return render()}
 if(m.type=='account:result')return accountResult(m);
 if(m.type=='auth:result')return signInResult(m.result,m.provider);
};
function signInResult(r,provider){
 const reset=S.reset;S.busy='';S.reset=false;
 if(r.status=='check_email'){S.f.pass='';S.auth='in';S.sheet=mailSheet(reset);return render()}
 if(r.status=='error')return toast(errorText(r.reason,provider=='apple'?'Apple':provider&&'Google'),true);
 if(r.status=='cancelled')return render();
 S.f.pass='';S.f.newpass='';setUser(r.user);
 if(r.status=='new_password'){S.sheet=passSheet();return render()}
 arrive();
}
function accountResult({action,result,user}){
 S.busy='';
 if(result.status=='error'){if(action=='account:delete')S.sheet='';if(action=='account:keep')S.sheet=keepSheet();return toast(errorText(result.reason),true)}
 if(action=='account:delete'){logout();return toast('החשבון יימחק תוך 30 יום. כניסה עד אז תאפשר לבטל')}
 const editing=S.user.onboarded;
 if(user)setUser(user);
 if(action=='account:details'){if(!editing)return go(traineeStart());go(hist.pop()||'t-profile',true);return toast('הפרטים נשמרו')}
 if(action=='account:training')return go('t-home');
 if(action=='account:business')return go('p-home');
 S.sheet='';arrive();toast('החשבון נשאר. המחיקה בוטלה');
}

/* side navigation */
const nav=document.getElementById('nav');let grp='';
nav.innerHTML=SCREENS.map(([id,l,g],i)=>{let h='';if(g!=grp&&i){grp=g;h=`<h2>${g=='מתאמנים'?'אפליקציית מתאמנים':'אפליקציית שותפים (נייד)'}</h2>`}else if(!i)grp=g;return h+`<button data-go="${id}"><span class="n">${i+1}</span>${l}</button>`}).join('');
function fromHash(){const h=location.hash.slice(1);S.scr=V[h]?h:'welcome';S.sheet='';render()}
addEventListener('hashchange',fromHash);
try{loadPrefs(JSON.parse(localStorage.getItem('fitdar-prefs')))}catch{}
fromHash();
native({type:'auth:ready'});
native({type:'wearables:refresh'});
}
