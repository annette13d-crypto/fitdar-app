/* What we ask every partner, in one place: business types, training niches, questions per niche, what is inside,
   insurance, declarations. Used by the app (prototype/app.js), the website (website/apply.js) and the founders' dashboard.
   Every text is "Hebrew|Arabic|Russian|English". The ids are what we save, so never rename one that is live. */
(() => {
const LANG = ['he', 'ar', 'ru', 'en'];
const split = text => text.split('|');
const rows = text => text.trim().split('\n').map(line => line.trim()).filter(Boolean);
/* "id text" */
const pairs = text => rows(text).map(line => { const at = line.indexOf(' '); return { id: line.slice(0, at), t: split(line.slice(at + 1).trim()) }; });

/* The ids are the kinds of the table businesses. */
const KINDS = pairs(`
pt מאמן/ת אישי/ת|مدرب/ة شخصي/ة|Персональный тренер|Personal trainer
group אקדמיה או קבוצת אימון|أكاديمية أو مجموعة تدريب|Академия или группа|Academy or training group
gym חדר כושר|نادي لياقة|Тренажёрный зал|Gym
studio עסק עם סטודיו|مصلحة مع استوديو|Бизнес со студией|Business with a studio
center מרכז ספורט, מגרשים או בריכה|مركز رياضي، ملاعب أو بركة|Спортцентр, корты или бассейн|Sports centre, courts or pool`);
const KIND_SUB = {
  pt: split('עובדים לבד, בלי צוות ובלי מקום קבוע משלכם|تعملون لوحدكم، بدون طاقم وبدون مكان ثابت لكم|Работаете сами, без команды и своего помещения|You work on your own, with no team or space'),
  group: split('כמה מאמנים שמאמנים קבוצות, במקום קבוע או בחוץ|عدة مدربين يدربون مجموعات، في مكان ثابت أو في الخارج|Несколько тренеров ведут группы, в зале или на улице|Several coaches training groups, indoors or outdoors'),
  gym: split('מקום עם ציוד, מנויים וצוות|مكان مع أجهزة واشتراكات وطاقم|Помещение с оборудованием, абонементами и командой|A place with equipment, memberships and staff'),
  studio: split('יוגה, פילאטיס, ריקוד, לחימה ועוד|يوغا، بيلاتس، رقص، فنون قتالية وغيرها|Йога, пилатес, танцы, единоборства и другое|Yoga, Pilates, dance, martial arts and more'),
  center: split('טניס, פאדל, שחייה, טיפוס ועוד|تنس، بادل، سباحة، تسلق وغيرها|Теннис, падел, плавание, скалолазание и другое|Tennis, padel, swimming, climbing and more')
};

/* id, set of questions, id in SPORTS of the app, names, other words people type (any language) */
const NICHES = rows(`
gymtrain;strength;gym;אימון בחדר כושר|تدريب في نادي لياقة|Тренировки в зале|Gym training;כושר משקולות fitness حديد тренажёры
strength;strength;gym;אימוני כוח|تمارين قوة|Силовые тренировки|Strength training;כח שרירים weights قوة
bodybuild;strength;gym;פיתוח גוף|كمال أجسام|Бодибилдинг|Bodybuilding;שריר muscle عضلات
powerlift;strength;gym;פאוורליפטינג והרמת משקולות|رفع أثقال|Пауэрлифтинг и тяжёлая атлетика|Powerlifting and weightlifting;olympic הנפה דדליפט
weightloss;strength;pt;ירידה במשקל וחיטוב|إنزال وزن ونحت الجسم|Похудение и тонус|Weight loss and toning;דיאטה הרזיה رجيم fat
gymfloor;gym;gym;חדר כושר ומכשירים|نادي وأجهزة|Тренажёрный зал|Gym floor;מכון machines אירובי cardio
crossfit;crossfit;crossfit;קרוספיט|كروسفيت|Кроссфит|CrossFit;cross fit wod
functional;crossfit;crossfit;אימון פונקציונלי ו-HIIT|تدريب وظيفي و-HIIT|Функциональный тренинг и HIIT|Functional training and HIIT;היט tabata טבטה
hyrox;crossfit;crossfit;הירוקס|هايروكس|Hyrox|Hyrox;הירוקס hyrox
trx;crossfit;crossfit;TRX|TRX|TRX|TRX;רצועות suspension
calisthenics;crossfit;crossfit;קליסטניקס ומשקל גוף|كاليستنكس ووزن الجسم|Калистеника|Calisthenics;מתח street workout
yoga;yoga;yoga;יוגה|يوغا|Йога|Yoga;ויניאסה אשטנגה vinyasa ashtanga
yogatherapy;yoga;yoga;יוגה תרפיה|يوغا علاجية|Йогатерапия|Yoga therapy;טיפולי therapy
aerialyoga;yoga;yoga;יוגה אווירית|يوغا هوائية|Аэройога|Aerial yoga;ערסל hammock
meditation;yoga;yoga;מדיטציה ונשימה|تأمل وتنفس|Медитация и дыхание|Meditation and breathwork;מיינדפולנס breath
pilates;pilates;pilates;פילאטיס מזרן|بيلاتس على فرشة|Пилатес на коврике|Mat Pilates;פילטיס pilates mat
reformer;pilates;pilates;פילאטיס מכשירים (רפורמר)|بيلاتس أجهزة (ريفورمر)|Пилатес на реформере|Reformer Pilates;פילטיס מיטות reformer
barre;pilates;pilates;בר (Barre)|بار (Barre)|Барре|Barre;ballet
spinning;spinning;spinning;ספינינג|سبينينغ|Сайклинг|Spinning;אופניים indoor cycling
cycling;bike;tri;רכיבת כביש|دراجات طريق|Шоссейный велоспорт|Road cycling;אופני כביש bike
mtb;bike;tri;אופני שטח|دراجات جبلية|Маунтинбайк|Mountain biking;mtb שטח
swimming;swim;swim;שחייה|سباحة|Плавание|Swimming;שחיה בריכה pool لياقة
babyswim;swim;swim;שחיית תינוקות וילדים|سباحة أطفال ورضّع|Плавание для малышей и детей|Baby and kids swimming;תינוקות baby
openwater;swim;swim;שחייה במים פתוחים|سباحة في المياه المفتوحة|Плавание на открытой воде|Open water swimming;ים sea
aqua;swim;swim;התעמלות במים|تمارين مائية|Аквааэробика|Aqua fitness;אקווה הידרותרפיה hydro
running;run;run;ריצה|ركض|Бег|Running;ריצות מרתון marathon جري
trail;run;run;ריצת שטח|ركض في الطبيعة|Трейлраннинг|Trail running;הרים trail
triathlon;tri;tri;טריאתלון|ترياتلون|Триатлон|Triathlon;איירונמן ironman triathlon
walking;run;run;הליכה והליכה נורדית|مشي ومشي نوردي|Ходьба и скандинавская ходьба|Walking and Nordic walking;nordic הליכות
boxing;combat;combat;אגרוף|ملاكمة|Бокс|Boxing;איגרוף box بوكس
kickboxing;combat;combat;קיקבוקס|كيك بوكسينغ|Кикбоксинг|Kickboxing;kick
muaythai;combat;combat;איגרוף תאילנדי|مواي تاي|Тайский бокс|Muay Thai;תאילנדי thai
bjj;combat;combat;ג'יו ג'יטסו|جيو جيتسو|Джиу-джитсу|Jiu-jitsu;bjj גוגיטסו grappling
mma;combat;combat;MMA|MMA|MMA|MMA;mixed martial arts
judo;combat;combat;ג'ודו|جودو|Дзюдо|Judo;גודו
karate;combat;combat;קראטה|كاراتيه|Карате|Karate;קרטה
taekwondo;combat;combat;טאקוונדו|تايكواندو|Тхэквондо|Taekwondo;טקוונדו
kravmaga;combat;combat;קרב מגע והגנה עצמית|كراف ماغا ودفاع عن النفس|Крав-мага и самооборона|Krav Maga and self-defence;self defense
wrestling;combat;combat;היאבקות|مصارعة|Борьба|Wrestling;
dance;dance;dance;ריקוד|رقص|Танцы|Dance;ריקודים הופעה
hiphop;dance;dance;היפ הופ|هيب هوب|Хип-хоп|Hip hop;hiphop street
ballet;dance;dance;בלט ומחול מודרני|باليه ورقص حديث|Балет и модерн|Ballet and modern dance;מחול
latin;dance;dance;סלסה, בצ'אטה וריקודים לטיניים|سالسا وباتشاتا ورقص لاتيني|Сальса, бачата, латина|Salsa, bachata and Latin;בצאטה salsa
zumba;dance;dance;זומבה|زومبا|Зумба|Zumba;אירובי
pole;dance;dance;ריקוד על עמוד ואקרובטיקה אווירית|رقص على العمود وأكروبات هوائية|Пилон и воздушная акробатика|Pole and aerial;pole עמוד silks
dabke;dance;dance;דבקה וריקודי עם|دبكة ورقص شعبي|Дабка и народные танцы|Dabke and folk dance;דבקה
padel;racket;racket;פאדל|بادل|Падел|Padel;פדל paddle padel
tennis;racket;racket;טניס|تنس|Теннис|Tennis;tenis
tabletennis;racket;racket;טניס שולחן|تنس طاولة|Настольный теннис|Table tennis;פינג פונג ping pong
squash;racket;racket;סקווש|سكواش|Сквош|Squash;
badminton;racket;racket;בדמינטון|ريشة طائرة|Бадминтон|Badminton;נוצה
pickleball;racket;racket;פיקלבול|بيكلبول|Пиклбол|Pickleball;
surfing;water;surf;גלישת גלים|ركوب أمواج|Сёрфинг|Surfing;גלישה surf
sup;water;surf;סאפ|ساب|Сапсёрфинг|Stand-up paddle;sup paddle
kite;water;surf;קייטסרפינג ורוח|كايت سيرف ورياضات الريح|Кайт и виндсёрфинг|Kite and windsurfing;windsurf רוח
diving;water;surf;צלילה|غوص|Дайвинг|Diving;freediving scuba
kayak;water;surf;קיאקים וחתירה|كاياك وتجديف|Каякинг и гребля|Kayaking and rowing;חתירה row
football;team;other;כדורגל|كرة قدم|Футбол|Football;soccer
basketball;team;other;כדורסל|كرة سلة|Баскетбол|Basketball;
volleyball;team;other;כדורעף וכדורעף חופים|كرة طائرة وطائرة شاطئية|Волейбол и пляжный волейбол|Volleyball and beach volleyball;beach
handball;team;other;כדוריד|كرة يد|Гандбол|Handball;
footvolley;team;other;פוצ'יוולי וקט רגל|فوتشي فولي وكرة قدم مصغّرة|Футволей и мини-футбол|Footvolley and five-a-side;פוציוולי futsal
climbing;climb;other;טיפוס ובולדרינג|تسلق وبولدر|Скалолазание и болдеринг|Climbing and bouldering;קיר boulder
gymnastics;gymnast;other;התעמלות קרקע ומכשירים|جمباز|Гимнастика|Gymnastics;גימנסטיקה اقروبات אקרובטיקה
kids;gymnast;other;כושר וספורט לילדים|لياقة ورياضة للأطفال|Спорт для детей|Kids fitness and sport;חוג ילדים اولاد
parkour;gymnast;other;פארקור ונינג'ה|باركور ونينجا|Паркур и ниндзя|Parkour and ninja;נינגה ninja
athletics;run;run;אתלטיקה קלה|ألعاب قوى|Лёгкая атлетика|Athletics;קפיצה
riding;horse;other;רכיבה על סוסים|ركوب خيل|Верховая езда|Horse riding;סוס חווה horse
bootcamp;outdoor;crossfit;אימון חוץ ובוטקמפ|تدريب خارجي وبوت كامب|Тренировки на улице|Outdoor training and bootcamp;פארק park
hiking;outdoor;other;טיולים והליכות בטבע|مسارات في الطبيعة|Походы|Hiking;טבע
rehab;care;pt;אימון שיקומי ואחרי פציעה|تدريب تأهيلي وبعد إصابة|Восстановление после травм|Rehab and post-injury training;שיקום פיזיותרפיה injury
prenatal;care;pt;הריון ואחרי לידה|حمل وبعد الولادة|Беременность и после родов|Prenatal and postnatal;לידה pregnancy
seniors;care;pt;גיל שלישי|كبار السن|Для пожилых|Seniors;מבוגרים קשישים elderly
adaptive;care;pt;אימון מותאם למוגבלויות|تدريب ملائم لذوي الإعاقة|Адаптивный спорт|Adaptive training;נגישות נכים disability
nutrition;care;pt;ליווי תזונה לצד אימון|مرافقة تغذية مع التدريب|Питание вместе с тренировками|Nutrition alongside training;תזונה diet
other;other;other;משהו אחר|شيء آخر|Другое|Something else;אחר other`)
  .map(line => { const [id, set, sport, names, words] = line.split(';'); return { id, set, sport, t: split(names), words: words || '' }; });

/* Questions. "# set", then "? id type text" and the options below it.
   Types: m = choose several, o = choose one, n = number, t = text. "!" = must be answered. */
const QUESTIONS = `
# common
? level m! לאילו רמות?|لأي مستويات؟|Для какого уровня?|For which levels?
beg מתחילים|مبتدئون|Начинающие|Beginners
mid בינוניים|متوسطون|Средний уровень|Intermediate
adv מתקדמים|متقدمون|Продвинутые|Advanced
comp תחרותיים|تنافسيون|Соревнующиеся|Competitive
? who m! למי זה מתאים?|لمن يناسب؟|Кому подходит?|Who is it for?
adults מבוגרים|بالغون|Взрослые|Adults
teens בני נוער|شبيبة|Подростки|Teens
kids ילדים|أطفال|Дети|Children
senior גיל שלישי|كبار السن|Пожилые|Seniors
women יש שעות לנשים בלבד|توجد ساعات للنساء فقط|Есть часы только для женщин|Women-only hours
men יש שעות לגברים בלבד|توجد ساعات للرجال فقط|Есть часы только для мужчин|Men-only hours
preg נשים בהריון|حوامل|Беременные|Pregnant women
access אנשים עם מוגבלות|أشخاص ذوو إعاقة|Люди с инвалидностью|People with disabilities
? format m! איך מתאמנים?|كيف يكون التدريب؟|Формат занятий?|How do you train?
one אחד על אחד|واحد لواحد|Индивидуально|One-on-one
pair זוגות|أزواج|В паре|Pairs
small קבוצה קטנה (עד 8)|مجموعة صغيرة (حتى 8)|Малая группа (до 8)|Small group (up to 8)
big קבוצה גדולה|مجموعة كبيرة|Большая группа|Large group
free אימון עצמאי|تدريب ذاتي|Самостоятельно|Train on your own

# strength
? place m! באילו מקומות אתם מאמנים?|في أي أماكن تدرّبون؟|В каких местах вы тренируете?|What kinds of places do you train in?
mygym בחדר כושר שאני עובד/ת בו|في نادٍ أعمل فيه|В зале, где я работаю|At a gym I work from
theirs בחדר הכושר של המתאמן/ת|في نادي المتدرب/ة|В зале клиента|At the client's gym
home בבית המתאמן/ת|في بيت المتدرب/ة|У клиента дома|At the client's home
out בחוץ|في الخارج|На улице|Outdoors
? entry o! צריך לשלם גם כניסה למקום?|هل يجب دفع دخول للمكان أيضًا؟|Нужно ли отдельно платить за вход?|Is there a separate entry fee?
no לא, הכול במחיר|لا، كل شيء ضمن السعر|Нет, всё включено|No, it's all included
yes כן, בנפרד|نعم، بشكل منفصل|Да, отдельно|Yes, separately
? extra m מה כלול בליווי?|ماذا تشمل المرافقة؟|Что входит?|What's included?
plan תוכנית אימונים אישית|برنامج تدريب شخصي|Личный план|Personal plan
food ליווי תזונה|مرافقة تغذية|Питание|Nutrition support
body מדידות ומעקב|قياسات ومتابعة|Замеры и прогресс|Measurements and tracking
chat זמינות בהודעות בין אימונים|تواصل بالرسائل بين التدريبات|Связь между тренировками|Messages between sessions

# gym
? zones m! מה יש בחדר הכושר?|ماذا يوجد في النادي؟|Что есть в зале?|What's in the gym?
mach מכשירי כוח|أجهزة قوة|Силовые тренажёры|Strength machines
free משקולות חופשיות|أوزان حرة|Свободные веса|Free weights
cardio מכשירי אירובי|أجهزة كارديو|Кардио|Cardio
func אזור פונקציונלי|منطقة تدريب وظيفي|Функциональная зона|Functional area
women אזור לנשים|منطقة للنساء|Женская зона|Women's area
class חדר שיעורים|قاعة دروس|Зал для классов|Class room
pool בריכה|بركة سباحة|Бассейн|Pool
sauna סאונה|ساونا|Сауна|Sauna
? intro o! מתחילים מקבלים הדרכה ותוכנית?|هل يحصل المبتدئون على إرشاد وبرنامج؟|Есть ли вводная тренировка и план?|Do beginners get an induction and a plan?
incl כן, במחיר|نعم، ضمن السعر|Да, включено|Yes, included
paid כן, בתשלום|نعم، مقابل دفع|Да, платно|Yes, for a fee
no לא|لا|Нет|No
? age n! מאיזה גיל אפשר להתאמן?|من أي عمر يمكن التدرب؟|С какого возраста можно?|Minimum age to train?
? all24 o פתוח 24 שעות?|مفتوح 24 ساعة؟|Открыто круглосуточно?|Open 24 hours?
yes כן|نعم|Да|Yes
no לא|لا|Нет|No

# crossfit
? type m! מה מתאמנים אצלכם?|ماذا تدربون عندكم؟|Что вы тренируете?|What do you run?
wod WOD יומי|WOD يومي|Ежедневный WOD|Daily WOD
lift הרמות אולימפיות|رفعات أولمبية|Тяжёлая атлетика|Olympic lifting
gymn ג'ימנסטיקס|جمناستكس|Гимнастика|Gymnastics
hiit HIIT|HIIT|HIIT|HIIT
hyrox הכנה ל-Hyrox|تحضير لـ-Hyrox|Подготовка к Hyrox|Hyrox prep
open זמן אימון חופשי|وقت تدريب حر|Свободный зал|Open gym
? found o! יש קורס יסודות למתחילים?|هل توجد دورة أساسيات للمبتدئين؟|Есть ли курс для новичков?|Is there a foundations course?
must כן, חובה לפני שמצטרפים|نعم، إلزامي قبل الانضمام|Да, обязателен|Yes, required before joining
opt כן, לא חובה|نعم، غير إلزامي|Да, по желанию|Yes, optional
no לא צריך, מתאימים כל תרגיל|لا حاجة، نلائم كل تمرين|Не нужен, упражнения адаптируем|Not needed, we scale every workout
? cap n! כמה מתאמנים לכל היותר על מאמן/ת?|كم متدربًا كحد أقصى لكل مدرب/ة؟|Сколько человек максимум на тренера?|Most athletes per coach?
? aff o קופסה רשמית של CrossFit?|هل أنتم فرع CrossFit رسمي؟|Официальный аффилиат CrossFit?|Official CrossFit affiliate?
yes כן|نعم|Да|Yes
no לא|لا|Нет|No

# yoga
? style m! אילו סגנונות?|أي أنماط؟|Какие стили?|Which styles?
hatha האטה|هاثا|Хатха|Hatha
vin ויניאסה|فينياسا|Виньяса|Vinyasa
asht אשטנגה|أشتانغا|Аштанга|Ashtanga
yin יין|يين|Инь|Yin
rest רסטורטיבית|يوغا استرخاء|Восстановительная|Restorative
iyen איינגאר|آينغار|Айенгар|Iyengar
kund קונדליני|كونداليني|Кундалини|Kundalini
hot יוגה חמה|يوغا ساخنة|Горячая йога|Hot yoga
aerial אווירית|هوائية|Аэройога|Aerial
preg הריון|للحوامل|Для беременных|Prenatal
? pace o! מה הקצב?|ما الإيقاع؟|Какой темп?|What's the pace?
calm רגוע|هادئ|Спокойный|Calm
flow זורם|متدفق|Плавный|Flowing
hard מאתגר|متحدٍّ|Интенсивный|Challenging
mix תלוי בשיעור|حسب الدرس|Зависит от занятия|Depends on the class
? inc m מה עוד יש בשיעור?|ماذا يوجد أيضًا في الدرس؟|Что ещё есть на занятии?|What else is in the class?
med מדיטציה|تأمل|Медитация|Meditation
breath תרגול נשימה|تمارين تنفس|Дыхание|Breathwork
live מוזיקה חיה|موسيقى حية|Живая музыка|Live music
sav הרפיה מודרכת בסוף|استرخاء موجّه في النهاية|Релаксация в конце|Guided relaxation at the end
? mats o! יש מזרנים במקום?|هل توجد فرشات في المكان؟|Есть ли коврики?|Are mats provided?
free כן, בחינם|نعم، مجانًا|Да, бесплатно|Yes, free
rent כן, בתשלום|نعم، مقابل دفع|Да, за плату|Yes, for rent
no לא, מביאים מהבית|لا، تُحضر من البيت|Нет, приносите свой|No, bring your own

# pilates
? kit m! על מה מתאמנים?|على ماذا يكون التدريب؟|На чём занимаются?|What do you train on?
mat מזרן|فرشة|Коврик|Mat
ref רפורמר|ريفورمر|Реформер|Reformer
cad קדילק|كاديلاك|Кадиллак|Cadillac
chair צ'ייר|تشير|Стул|Chair
barrel בארל|باريل|Баррель|Barrel
? cap n! כמה משתתפים לכל היותר בשיעור?|كم مشاركًا كحد أقصى في الدرس؟|Сколько человек максимум в классе?|Most people in a class?
? first o! חייבים שיעור היכרות לפני קבוצת מכשירים?|هل يلزم درس تعارف قبل مجموعة الأجهزة؟|Нужно ли вводное занятие перед группой?|Is an intro lesson required before group reformer?
yes כן|نعم|Да|Yes
no לא|لا|Нет|No
? care m יש התאמה ל:|توجد ملاءمة لـ:|Подходит при:|Adapted for:
back כאבי גב|آلام الظهر|Боли в спине|Back pain
preg הריון|الحمل|Беременность|Pregnancy
post אחרי לידה|بعد الولادة|После родов|After birth
inj אחרי פציעה|بعد إصابة|После травмы|After injury
? socks o צריך גרביים עם אחיזה?|هل يلزم جوارب مانعة للانزلاق؟|Нужны нескользящие носки?|Are grip socks needed?
yes כן, אפשר לקנות במקום|نعم، يمكن شراؤها في المكان|Да, можно купить на месте|Yes, sold on site
own כן, מביאים מהבית|نعم، تُحضر من البيت|Да, приносите свои|Yes, bring your own
no לא|لا|Нет|No

# spinning
? bikes n! כמה אופניים יש?|كم دراجة يوجد؟|Сколько велотренажёров?|How many bikes?
? feel m! איך השיעור?|كيف الدرس؟|Какое занятие?|What's the class like?
music לפי הקצב של המוזיקה|على إيقاع الموسيقى|Под ритм музыки|Rhythm ride
watt לפי נתונים וואט|حسب البيانات والواط|По ваттам и данным|Power and data
hill טיפוסים ואינטרוולים|صعود وفترات|Подъёмы и интервалы|Climbs and intervals
? shoes o! אילו נעליים צריך?|أي أحذية مطلوبة؟|Какая обувь нужна?|Which shoes are needed?
any נעלי ספורט רגילות|أحذية رياضية عادية|Обычные кроссовки|Regular trainers
clip קליטים, יש להשאלה|كليبس، يمكن استعارتها|Контактные, есть прокат|Cleats, we lend them
own קליטים, מביאים מהבית|كليبس، تُحضر من البيت|Контактные, свои|Cleats, bring your own

# bike
? type m! מה רוכבים?|أي نوع ركوب؟|Какая езда?|What kind of riding?
road כביש|طريق|Шоссе|Road
mtb שטח|جبلي|Маунтинбайк|Mountain
grav גראבל|غرافل|Гравел|Gravel
tech טכניקה ובטיחות למתחילים|تقنية وأمان للمبتدئين|Техника для новичков|Beginner skills
? bike o! יש אופניים להשכרה?|هل توجد دراجات للإيجار؟|Есть прокат велосипедов?|Are bikes available to rent?
yes כן|نعم|Да|Yes
no לא, מגיעים עם אופניים|لا، تأتون مع دراجة|Нет, со своим|No, bring your own
? safe m! מה חובה להביא?|ما الذي يجب إحضاره؟|Что обязательно?|What's required?
helm קסדה|خوذة|Шлем|Helmet
light אורות|أضواء|Фонари|Lights
kit ערכת תיקונים|عدة تصليح|Ремкомплект|Repair kit
? car o יש רכב ליווי?|هل توجد سيارة مرافقة؟|Есть машина сопровождения?|Is there a support car?
yes כן|نعم|Да|Yes
some בחלק מהרכיבות|في بعض الجولات|Иногда|On some rides
no לא|لا|Нет|No

# swim
? water m! איפה שוחים?|أين تسبحون؟|Где плавают?|Where do you swim?
in בריכה מקורה|بركة مسقوفة|Крытый бассейн|Indoor pool
outp בריכה פתוחה|بركة مكشوفة|Открытый бассейн|Outdoor pool
heat בריכה מחוממת|بركة مدفّأة|Подогреваемый бассейн|Heated pool
sea ים|بحر|Море|Sea
home בריכה בבית המתאמן/ת|بركة في بيت المتدرب/ة|Бассейн клиента|Client's own pool
? teach m! מה מלמדים?|ماذا تعلّمون؟|Чему учите?|What do you teach?
learn לימוד שחייה מאפס|تعليم سباحة من الصفر|С нуля|Learn to swim
tech שיפור סגנון|تحسين الأسلوب|Техника|Stroke technique
fear פחד ממים|الخوف من الماء|Страх воды|Fear of water
baby תינוקות עם הורה|رضّع مع أهل|Малыши с родителем|Babies with a parent
race אימון תחרותי|تدريب تنافسي|Спортивное|Competitive
? guard o! יש מציל/ה בזמן השיעור?|هل يوجد منقذ/ة وقت الدرس؟|Есть ли спасатель во время занятия?|Is a lifeguard present during lessons?
yes כן, תמיד|نعم، دائمًا|Да, всегда|Yes, always
no לא|لا|Нет|No
? age n! מאיזה גיל מקבלים?|من أي عمر تستقبلون؟|С какого возраста?|From what age?
? entry o! הכניסה לבריכה כלולה?|هل الدخول للبركة مشمول؟|Вход в бассейн включён?|Is pool entry included?
yes כן|نعم|Да|Yes
no לא, משלמים בנפרד|لا، يُدفع بشكل منفصل|Нет, отдельно|No, paid separately

# water
? gear m! איזה ציוד כלול?|أي عتاد مشمول؟|Какое снаряжение включено?|What gear is included?
board גלשן או סאפ|لوح أمواج أو ساب|Доска|Board
suit חליפה|بدلة|Гидрокостюм|Wetsuit
vest אפוד ציפה|سترة نجاة|Жилет|Life vest
tank ציוד צלילה|عتاد غوص|Снаряжение для дайвинга|Dive gear
none אין, מביאים מהבית|لا يوجد، يُحضر من البيت|Ничего, своё|None, bring your own
? swim o! חייבים לדעת לשחות?|هل يجب إتقان السباحة؟|Нужно уметь плавать?|Do you need to know how to swim?
yes כן|نعم|Да|Yes
no לא|لا|Нет|No
? sea o! מה קורה כשהים לא מתאים?|ماذا يحدث عندما لا يناسب البحر؟|Что, если море не подходит?|What if the sea isn't right?
move קובעים מועד אחר|نحدد موعدًا آخر|Переносим|We reschedule
back מקבלים החזר|تستردون المبلغ|Возвращаем деньги|You get a refund
pick המתאמן/ת בוחר/ת|المتدرب/ة يختار|На выбор клиента|Your choice
? age n! מאיזה גיל?|من أي عمر؟|С какого возраста?|From what age?

# run
? dist m! לאילו מטרות?|لأي أهداف؟|Для каких целей?|Which goals?
zero מתחילים לרוץ|البدء بالركض|Начать бегать|Start running
k5 5 עד 10 ק״מ|5 حتى 10 كم|5–10 км|5 to 10 km
half חצי מרתון|نصف ماراثون|Полумарафон|Half marathon
full מרתון|ماراثون|Марафон|Marathon
trail שטח|مسارات طبيعية|Трейл|Trail
speed מהירות ואתלטיקה|سرعة وألعاب قوى|Скорость и лёгкая атлетика|Speed and track
? pace m! אילו קצבים יש בקבוצה?|أي سرعات توجد في المجموعة؟|Какой темп в группе?|Which paces does the group have?
walk הליכה וריצה|مشي وركض|Ходьба и бег|Walk and run
p7 7 דק׳ לק״מ ומעלה|7 دقائق للكيلومتر وأكثر|7 мин/км и медленнее|7 min/km and slower
p6 5:30 עד 7 דק׳ לק״מ|5:30 حتى 7 دقائق للكيلومتر|5:30–7 мин/км|5:30 to 7 min/km
p5 מהר מ-5:30|أسرع من 5:30|Быстрее 5:30|Faster than 5:30
? plan o מקבלים תוכנית אישית?|هل تحصلون على برنامج شخصي؟|Даёте личный план?|Do people get a personal plan?
yes כן|نعم|Да|Yes
no לא|لا|Нет|No

# tri
? dist m! לאילו מרחקים מכינים?|لأي مسافات تحضّرون؟|К каким дистанциям готовите?|Which distances do you prepare for?
spr ספרינט|سبرنت|Спринт|Sprint
oly אולימפי|أولمبي|Олимпийская|Olympic
half חצי איש ברזל|نصف آيرونمان|Половинка|Half distance
full איש ברזל|آيرونمان|Полная|Full distance
? part m! אילו אימונים יש?|أي تدريبات توجد؟|Какие тренировки?|Which sessions do you run?
swim שחייה בבריכה|سباحة في بركة|Бассейн|Pool swim
open מים פתוחים|مياه مفتوحة|Открытая вода|Open water
bike אופניים|دراجات|Велосипед|Bike
run ריצה|ركض|Бег|Run
brick אימון משולב|تدريب مدمج|Брик|Brick
gym כוח|قوة|Силовая|Strength
? app t באיזו מערכת שולחים את התוכנית?|بأي نظام ترسلون البرنامج؟|Где присылаете план?|Which app do you plan in?
? need m! מה צריך כדי להתחיל?|ماذا يلزم للبدء؟|Что нужно, чтобы начать?|What do people need to start?
bike אופניים|دراجة|Велосипед|A bike
swim לדעת לשחות|إتقان السباحة|Уметь плавать|To know how to swim
med אישור רפואי|تصريح طبي|Медсправка|Medical clearance
none כלום, מתחילים מאפס|لا شيء، نبدأ من الصفر|Ничего, с нуля|Nothing, start from zero

# combat
? cont o! כמה מגע יש?|ما مقدار الاحتكاك؟|Насколько контактно?|How much contact is there?
none בלי מגע, טכניקה וכושר|بدون احتكاك، تقنية ولياقة|Без контакта|None, technique and fitness
light מגע קל|احتكاك خفيف|Лёгкий контакт|Light
full קרבות מלאים (ספארינג)|نزالات كاملة (سبارينغ)|Полный спарринг|Full sparring
pick לפי בחירה|حسب الاختيار|По выбору|Your choice
? gear m! איזה ציוד צריך?|أي عتاد مطلوب؟|Какая экипировка нужна?|What gear is needed?
glove כפפות|قفازات|Перчатки|Gloves
gi חליפה (גי)|بدلة (غي)|Кимоно|Gi
mouth מגן שיניים|واقي أسنان|Капа|Mouthguard
shin מגיני שוקיים|واقي ساق|Щитки|Shin guards
none אין צורך|لا حاجة|Не нужна|None
? lend o! יש ציוד להשאלה למתחילים?|هل يوجد عتاد للإعارة للمبتدئين؟|Есть экипировка напрокат?|Can beginners borrow gear?
yes כן|نعم|Да|Yes
no לא|لا|Нет|No
? belt o יש דרגות וחגורות?|هل توجد درجات وأحزمة؟|Есть пояса и аттестация?|Are there belts or grading?
yes כן|نعم|Да|Yes
no לא|لا|Нет|No

# dance
? style m! אילו סגנונות?|أي أنماط؟|Какие стили?|Which styles?
hip היפ הופ|هيب هوب|Хип-хоп|Hip hop
bal בלט|باليه|Балет|Ballet
mod מודרני|حديث|Модерн|Modern
lat לטיני|لاتيني|Латина|Latin
ball סלוני|رقص قاعات|Бальные|Ballroom
belly ריקודי בטן|رقص شرقي|Танец живота|Belly dance
folk דבקה וריקודי עם|دبكة ورقص شعبي|Народные|Folk and dabke
zumba זומבה|زومبا|Зумба|Zumba
pole עמוד ואווירי|عمود وهوائي|Пилон и воздушная|Pole and aerial
? pair o! צריך לבוא עם בן או בת זוג?|هل يجب القدوم مع شريك/ة؟|Нужен ли партнёр?|Do you need a partner?
no לא|لا|Нет|No
yes כן|نعم|Да|Yes
find עוזרים למצוא|نساعد في إيجاد شريك/ة|Поможем найти|We help you find one
? show o יש הופעת סיום?|هل يوجد عرض ختامي؟|Есть отчётный концерт?|Is there an end-of-year show?
yes כן|نعم|Да|Yes
no לא|لا|Нет|No
? shoes t! מה נועלים ולובשים?|ماذا تلبسون وتنتعلون؟|Какая обувь и одежда?|What shoes and clothes?

# racket
? offer m! מה אפשר לקבוע?|ماذا يمكن أن يُحجز؟|Что можно забронировать?|What can people book?
one שיעור פרטי|درس خاص|Индивидуальный урок|Private lesson
group שיעור קבוצתי|درس جماعي|Групповой урок|Group lesson
court השכרת מגרש|استئجار ملعب|Аренда корта|Court rental
match מציאת שותפים למשחק|إيجاد شركاء للعب|Поиск партнёров|Finding players
tour טורנירים וליגה|بطولات ودوري|Турниры и лига|Tournaments and leagues
? court m! אילו מגרשים?|أي ملاعب؟|Какие корты?|Which courts?
in מקורה|مسقوف|Крытые|Indoor
outd פתוח|مكشوف|Открытые|Outdoor
hard קשיח|أرضية صلبة|Хард|Hard
clay חימר|ترابي|Грунт|Clay
grass דשא סינתטי|عشب صناعي|Искусственная трава|Artificial grass
glass זכוכית|زجاج|Стекло|Glass
? num n כמה מגרשים?|كم ملعبًا؟|Сколько кортов?|How many courts?
? rac o! יש מחבטים וכדורים?|هل توجد مضارب وكرات؟|Есть ракетки и мячи?|Are rackets and balls provided?
free כן, כלול|نعم، مشمول|Да, включено|Yes, included
rent כן, בתשלום|نعم، مقابل دفع|Да, прокат|Yes, for rent
no לא|لا|Нет|No
? light o יש תאורה בערב?|هل توجد إضاءة مساءً؟|Есть освещение вечером?|Are there lights at night?
yes כן|نعم|Да|Yes
no לא|لا|Нет|No

# team
? offer m! מה מציעים?|ماذا تقدمون؟|Что предлагаете?|What do you offer?
train אימוני קבוצה|تدريبات فريق|Тренировки команды|Team training
one אימון אישי|تدريب شخصي|Индивидуально|One-on-one
league ליגה ומשחקים|دوري ومباريات|Лига и игры|League and matches
pick משחק פתוח לכולם|لعبة مفتوحة للجميع|Открытая игра|Open play
field השכרת מגרש|استئجار ملعب|Аренда поля|Pitch rental
? ages t! אילו גילאים או קבוצות?|أي أعمار أو فئات؟|Какие возрасты или группы?|Which ages or squads?
? kit o! הביגוד כלול?|هل الزي مشمول؟|Форма включена?|Is the kit included?
yes כן|نعم|Да|Yes
no לא|لا|Нет|No
? union o רשומים באיגוד או בהתאחדות?|مسجلون في اتحاد؟|Состоите в федерации?|Registered with a federation?
yes כן|نعم|Да|Yes
no לא|لا|Нет|No

# climb
? type m! מה יש אצלכם?|ماذا يوجد عندكم؟|Что у вас есть?|What do you have?
bould בולדר|بولدر|Болдеринг|Bouldering
rope חבל עליון|حبل علوي|Верхняя верёвка|Top rope
lead הובלה|تسلق قيادي|Лидирование|Lead
auto אבטחה אוטומטית|تأمين تلقائي|Автостраховка|Auto-belay
rock סלע טבעי|صخر طبيعي|Скалы|Outdoor rock
? brief o! יש הדרכת בטיחות לפני הפעם הראשונה?|هل يوجد إرشاد أمان قبل المرة الأولى؟|Есть ли инструктаж перед первым разом?|Is there a safety briefing first?
must כן, חובה|نعم، إلزامي|Да, обязательно|Yes, required
no לא|لا|Нет|No
? rent m! מה אפשר לשכור?|ماذا يمكن استئجاره؟|Что можно взять напрокат?|What can people rent?
shoe נעלי טיפוס|أحذية تسلق|Скальники|Climbing shoes
harn רתמה|حزام أمان|Обвязка|Harness
none כלום|لا شيء|Ничего|Nothing
? age n! מאיזה גיל?|من أي عمر؟|С какого возраста?|From what age?

# gymnast
? ages t! אילו גילאים?|أي أعمار؟|Какой возраст?|Which ages?
? par o! הורים נשארים באימון?|هل يبقى الأهل في التدريب؟|Родители остаются?|Do parents stay?
yes כן, חובה|نعم، إلزامي|Да, обязательно|Yes, required
can אפשר|ممكن|Можно|They can
no לא|لا|Нет|No
? ratio n! כמה ילדים לכל היותר על מדריך/ה?|كم طفلًا كحد أقصى لكل مرشد/ة؟|Сколько детей максимум на тренера?|Most children per coach?
? kit m! מה יש במקום?|ماذا يوجد في المكان؟|Что есть в зале?|What's in the space?
mat מזרנים ומשטח קפיצי|فرشات وأرضية نابضة|Маты и пружинный пол|Mats and sprung floor
tramp טרמפולינה|ترامبولين|Батут|Trampoline
app מכשירי התעמלות|أجهزة جمباز|Снаряды|Apparatus
ninja מסלול נינג'ה|مسار نينجا|Полоса ниндзя|Ninja course

# horse
? type m! מה מציעים?|ماذا تقدمون؟|Что предлагаете?|What do you offer?
learn לימוד רכיבה|تعليم ركوب|Обучение|Riding lessons
trip טיולי רכיבה|جولات ركوب|Прогулки|Trail rides
ther רכיבה טיפולית|ركوب علاجي|Иппотерапия|Therapeutic riding
jump קפיצות ותחרויות|قفز ومسابقات|Конкур|Jumping and shows
? helm o! קסדות במקום?|هل توجد خوذ في المكان؟|Есть ли шлемы?|Are helmets provided?
yes כן|نعم|Да|Yes
no לא, מביאים מהבית|لا، تُحضر من البيت|Нет, свои|No, bring your own
? max n יש משקל מרבי (ק״ג)?|هل يوجد وزن أقصى (كغم)؟|Максимальный вес (кг)?|Maximum weight (kg)?
? age n! מאיזה גיל?|من أي عمر؟|С какого возраста?|From what age?

# outdoor
? rain o! מה קורה בגשם או בחום?|ماذا يحدث في المطر أو الحر؟|Что в дождь или жару?|What happens in rain or heat?
in עוברים למקום מקורה|ننتقل لمكان مسقوف|Идём в помещение|We move indoors
move קובעים מועד אחר|نحدد موعدًا آخر|Переносим|We reschedule
go מתאמנים כרגיל|نتدرب كالعادة|Тренируемся|We train anyway
? gear o! מי מביא את הציוד?|من يُحضر العتاد؟|Кто приносит снаряжение?|Who brings the equipment?
us אנחנו|نحن|Мы|We do
you המתאמנים|المتدربون|Клиенты|You do
? near m מה יש בסביבה?|ماذا يوجد بالقرب؟|Что рядом?|What's nearby?
wc שירותים|مراحيض|Туалет|Toilets
tap ברז מים|حنفية ماء|Вода|Water tap
park חניה|موقف سيارات|Парковка|Parking
shade צל|ظل|Тень|Shade

# care
? exp m! באילו מצבים יש לכם הכשרה מיוחדת?|بأي حالات لديكم تأهيل خاص؟|В чём у вас специальная подготовка?|What are you specially trained in?
back גב וצוואר|ظهر ورقبة|Спина и шея|Back and neck
knee ברכיים ומפרקים|ركب ومفاصل|Колени и суставы|Knees and joints
preg הריון ואחרי לידה|حمل وبعد ولادة|Беременность и роды|Pregnancy and birth
heart לב וסוכרת|قلب وسكري|Сердце и диабет|Heart and diabetes
bal שיווי משקל ונפילות|توازن ومنع سقوط|Равновесие|Balance and falls
dis מוגבלויות|إعاقات|Инвалидность|Disabilities
food תזונה|تغذية|Питание|Nutrition
? med o! צריך אישור רפואי לפני שמתחילים?|هل يلزم تصريح طبي قبل البدء؟|Нужна медсправка?|Is medical clearance needed first?
always כן, תמיד|نعم، دائمًا|Да, всегда|Yes, always
some לפי המצב|حسب الحالة|По ситуации|Depends on the case
no לא|لا|Нет|No
? home o! מגיעים עד הבית?|هل تصلون إلى البيت؟|Приезжаете на дом?|Do you come to the home?
yes כן|نعم|Да|Yes
no לא|لا|Нет|No
? pro t הכשרה רפואית או טיפולית (פיזיותרפיה, תזונה)|تأهيل طبي أو علاجي (علاج طبيعي، تغذية)|Медицинское образование (физиотерапия, диетология)|Medical or therapy training (physio, dietetics)

# other
? what t! מה הענף, ומה עושים באימון?|ما هو الفرع وماذا يحدث في التدريب؟|Что за вид спорта и как проходит занятие?|What is it, and what happens in a session?
? gear t מה צריך להביא?|ماذا يجب إحضاره؟|Что принести?|What should people bring?
? age n מאיזה גיל?|من أي عمر؟|С какого возраста?|From what age?
`;
const SETS = {};
{
  let set, question;
  for (const line of rows(QUESTIONS)) {
    const [a, b, c] = line.split(' ');
    if (a === '#') SETS[set = b] = [];
    else if (a === '?') {
      question = { id: `${set}.${b}`, type: c[0], must: c.includes('!'), t: split(line.slice(line.indexOf(c, 2 + b.length) + c.length + 1)), options: [] };
      SETS[set].push(question);
    } else question.options.push(pairs(line)[0]);
  }
}
/* Asked together with the place, so no niche asks "where do we meet" again. */
const MODE = { id: 'place.mode', type: 'o', must: true, t: split('אימון פרונטלי או אונליין?|تدريب وجاهي أم أونلاين؟|Тренировки очно или онлайн?|In person or online?'), options: pairs(`
phys פרונטלי, במקום|وجاهي، في المكان|Очно, на месте|In person
online אונליין|أونلاين|Онлайн|Online
both גם וגם|الاثنان معًا|И так, и так|Both`) };
/* These make no sense when everything is online. */
const ON_SITE = ['strength.place', 'strength.entry', 'yoga.mats', 'outdoor.rain', 'outdoor.near', 'care.home'];
const SET_NAMES = Object.fromEntries(pairs(`
common האימון אצלכם|التدريب عندكم|Ваши тренировки|Your training
strength אימוני כוח וכושר|تمارين قوة ولياقة|Силовые тренировки|Strength and fitness
gym חדר הכושר|النادي|Тренажёрный зал|The gym
crossfit קרוספיט ופונקציונלי|كروسفيت وتدريب وظيفي|Кроссфит и функциональный тренинг|CrossFit and functional
yoga יוגה|يوغا|Йога|Yoga
pilates פילאטיס|بيلاتس|Пилатес|Pilates
spinning ספינינג|سبينينغ|Сайклинг|Spinning
bike רכיבה|ركوب دراجات|Велоспорт|Cycling
swim שחייה|سباحة|Плавание|Swimming
water ספורט ימי|رياضات بحرية|Водный спорт|Water sports
run ריצה והליכה|ركض ومشي|Бег и ходьба|Running and walking
tri טריאתלון|ترياتلون|Триатлон|Triathlon
combat אומנויות לחימה|فنون قتالية|Единоборства|Martial arts
dance ריקוד|رقص|Танцы|Dance
racket טניס, פאדל ומחבטים|تنس وبادل ومضارب|Теннис, падел, ракетки|Tennis, padel and rackets
team משחקי כדור|ألعاب كرة|Игровые виды|Team sports
climb טיפוס|تسلق|Скалолазание|Climbing
gymnast התעמלות וילדים|جمباز وأطفال|Гимнастика и дети|Gymnastics and kids
horse רכיבה על סוסים|ركوب خيل|Верховая езда|Horse riding
outdoor אימון בחוץ|تدريب في الخارج|На улице|Outdoor training
care אימון מותאם ושיקומי|تدريب ملائم وتأهيلي|Адаптивные и восстановительные|Adapted and rehab training
other הענף שלכם|فرعكم|Ваш вид спорта|Your sport`).map(x => [x.id, x.t]));

const AMENITIES = pairs(`
shower מקלחות|دوشات|Душ|Showers
change מלתחות|غرف ملابس|Раздевалки|Changing rooms
locker לוקרים|خزائن|Шкафчики|Lockers
parking חניה|موقف سيارات|Парковка|Parking
access נגישות לכיסא גלגלים|وصول لكرسي متحرك|Доступ для колясок|Wheelchair access
ac מיזוג|تكييف|Кондиционер|Air conditioning
water מים לשתייה|ماء للشرب|Питьевая вода|Drinking water
towel מגבות|مناشف|Полотенца|Towels
wifi אינטרנט אלחוטי|واي فاي|Wi-Fi|Wi-Fi
cafe בית קפה או חנות|مقهى أو دكان|Кафе или магазин|Café or shop
kidsroom פינת ילדים|زاوية أطفال|Детский уголок|Kids' corner
aed דפיברילטור|جهاز إنعاش القلب|Дефибриллятор|Defibrillator
firstaid ערכת עזרה ראשונה|حقيبة إسعاف أولي|Аптечка|First aid kit
bus תחבורה ציבורית קרובה|مواصلات عامة قريبة|Транспорт рядом|Public transport nearby`);

const PAPERS = pairs(`
registration אישור עוסק או תעודת התאגדות|شهادة مشتغل أو تسجيل شركة|Свидетельство о регистрации бизнеса|Business registration
licence רישיון עסק|رخصة مصلحة|Лицензия на бизнес|Business licence
insurance אישור ביטוח בתוקף|شهادة تأمين سارية|Действующий страховой полис|Valid insurance certificate
nonprofit אישור ניהול תקין או אישור עמותה|شهادة إدارة سليمة أو شهادة جمعية|Документ некоммерческой организации|Nonprofit registration`);
const PAPERS_OF = { pt: ['registration', 'insurance'], group: ['registration', 'insurance'], studio: ['registration', 'insurance'], gym: ['registration', 'licence', 'insurance'], center: ['registration', 'licence', 'insurance'] };

/* Insurance and rules people see before they book. Same shape as the niche questions. */
const COVER = [
  ['ins.biz', 'o', 1, 'יש לכם ביטוח צד שלישי ואחריות מקצועית?|هل لديكم تأمين طرف ثالث ومسؤولية مهنية؟|Есть ли у вас страхование ответственности?|Do you have third-party and professional liability insurance?', `
both כן, שניהם|نعم، كلاهما|Да, оба|Yes, both
third רק צד שלישי|طرف ثالث فقط|Только перед третьими лицами|Third party only
prof רק אחריות מקצועית|مسؤولية مهنية فقط|Только профессиональная|Professional only
no עוד לא|ليس بعد|Пока нет|Not yet`],
  ['ins.client', 'o', 1, 'המתאמנים מבוטחים בתאונה אישית אצלכם?|هل المتدربون مؤمّنون عندكم ضد الحوادث الشخصية؟|Застрахованы ли клиенты от несчастного случая?|Are your clients insured for personal accidents?', `
incl כן, כלול במחיר|نعم، ضمن السعر|Да, включено в цену|Yes, included in the price
extra אפשר להוסיף בתשלום|يمكن إضافته مقابل دفع|Можно добавить за плату|Can be added for a fee
no לא, כל אחד בביטוח שלו|لا، كل شخص بتأمينه|Нет, у каждого свой полис|No, clients use their own insurance`],
  ['pol.health', 'o', 1, 'איך מטפלים בהצהרת בריאות?|كيف تتعاملون مع التصريح الصحي؟|Как оформляете декларацию о здоровье?|How do you handle health declarations?', `
before כולם ממלאים לפני האימון הראשון|الجميع يعبّئون قبل التدريب الأول|Все заполняют до первой тренировки|Everyone signs before the first session
doctor הצהרה, ואישור רופא כשצריך|تصريح، وموافقة طبيب عند الحاجة|Декларация и справка при необходимости|A declaration, plus a doctor's note when needed
none עוד אין לנו נוהל|لا يوجد لدينا إجراء بعد|Пока нет процедуры|We don't have a process yet`],
  /* each business sets its own cancellation terms: until when it is free, and what is charged after that */
  ['pol.cancel', 'o', 1, 'עד מתי אפשר לבטל בלי תשלום?|حتى متى يمكن الإلغاء بدون دفع؟|До какого момента можно отменить бесплатно?|How late can people cancel for free?', `
any עד תחילת האימון|حتى بداية التدريب|До начала тренировки|Until the session starts
h2 עד שעתיים לפני|حتى ساعتين قبل التدريب|Не позже чем за 2 часа|Up to 2 hours before
h6 עד 6 שעות לפני|حتى 6 ساعات قبل التدريب|Не позже чем за 6 часов|Up to 6 hours before
h12 עד 12 שעות לפני|حتى 12 ساعة قبل التدريب|Не позже чем за 12 часов|Up to 12 hours before
h24 עד 24 שעות לפני|حتى 24 ساعة قبل التدريب|Не позже чем за 24 часа|Up to 24 hours before
h48 עד 48 שעות לפני|حتى 48 ساعة قبل التدريب|Не позже чем за 48 часов|Up to 48 hours before`],
  ['pol.late', 'o', 1, 'וכמה משלם מי שמבטל אחרי זה, או לא מגיע?|وكم يدفع من يلغي بعد ذلك أو لا يحضر؟|Сколько платит тот, кто отменил позже или не пришёл?|What does someone pay for cancelling after that, or not showing up?', `
half ביטול מאוחר 50%, לא הגיעו 100%|إلغاء متأخر 50%، عدم حضور 100%|Поздняя отмена 50%, неявка 100%|50% for a late cancellation, 100% for a no-show
full 100% מהמחיר בשני המקרים|100% من السعر في الحالتين|100% цены в обоих случаях|100% of the price in both cases
low 50% מהמחיר בשני המקרים|50% من السعر في الحالتين|50% цены в обоих случаях|50% of the price in both cases
none לא גובים כלום|لا نأخذ شيئًا|Ничего не берём|We don't charge anything`],
  ['pol.minors', 'o', 1, 'מתאמנים אצלכם קטינים (מתחת לגיל 18)?|هل يتدرب عندكم قاصرون (تحت 18)؟|Тренируются ли у вас дети до 18 лет?|Do minors (under 18) train with you?', `
parent כן, באישור הורה בכתב|نعم، بموافقة خطية من الأهل|Да, с письменного согласия родителей|Yes, with a parent's written consent
no לא|لا|Нет|No`],
  ['pol.aid', 'o', 1, 'יש מישהו עם עזרה ראשונה בזמן האימונים?|هل يوجد من يجيد الإسعاف الأولي وقت التدريب؟|Есть ли на занятиях человек, обученный первой помощи?|Is someone trained in first aid during sessions?', `
yes כן, תמיד|نعم، دائمًا|Да, всегда|Yes, always
some לפעמים|أحيانًا|Иногда|Sometimes
no לא|لا|Нет|No`]
].map(([id, type, must, t, options]) => ({ id, type, must: !!must, t: split(t), options: pairs(options) }));

/* Draft for the lawyer. DECL_VERSION is saved with every signature: raise it when a text changes. */
const DECL_VERSION = '2026-12-28';
const DECLARATIONS = pairs(`
true כל הפרטים והמסמכים ששלחתי נכונים ומעודכנים, ואעדכן את Fitdar על כל שינוי.|كل التفاصيل والمستندات التي أرسلتها صحيحة ومحدّثة، وسأبلغ Fitdar بأي تغيير.|Все данные и документы верны и актуальны, и я сообщу Fitdar о любых изменениях.|Everything I sent is true and up to date, and I will tell Fitdar about any change.
allowed מותר לי לייצג את העסק ולהצטרף בשמו.|يحق لي تمثيل المصلحة والانضمام باسمها.|Я имею право представлять этот бизнес.|I am authorised to represent this business and join on its behalf.
licensed לי ולצוות יש כל התעודות, הרישיונות והאישורים שהחוק דורש, והם בתוקף.|لدي ولدى الطاقم كل الشهادات والرخص والتصاريح التي يتطلبها القانون، وهي سارية.|У меня и у команды есть все требуемые законом сертификаты, лицензии и разрешения, и они действуют.|My team and I hold every certificate, licence and permit the law requires, and they are valid.
insured יש לי ביטוח מתאים לפעילות, או שיהיה לי לפני שהעמוד עולה, ואשמור עליו בתוקף.|لدي تأمين ملائم للنشاط، أو سيكون لدي قبل نشر الصفحة، وسأبقيه ساريًا.|У меня есть подходящая страховка или будет до публикации страницы, и я буду её продлевать.|I have suitable insurance, or will have it before the page goes live, and will keep it valid.
safety האחריות על האימונים, על הבטיחות ועל המתאמנים היא שלי. Fitdar היא פלטפורמה שמחברת בינינו, ואינה צד לאימון.|المسؤولية عن التدريبات والأمان والمتدربين هي مسؤوليتي. Fitdar منصة تربط بيننا وليست طرفًا في التدريب.|За тренировки, безопасность и клиентов отвечаю я. Fitdar только соединяет нас и не участвует в тренировке.|I am responsible for the training, for safety and for my clients. Fitdar is a platform that connects us and is not a party to the training.
minors אם אצלי מתאמנים קטינים או אנשים שזקוקים להגנה, אפעל לפי החוק, כולל אישורי משטרה לעובדים שהחוק מחייב.|إذا تدرّب عندي قاصرون أو أشخاص يحتاجون لحماية، سأعمل حسب القانون، بما في ذلك تصاريح الشرطة للعاملين الذين يلزمهم القانون بها.|Если у меня тренируются дети или люди, нуждающиеся в защите, я соблюдаю закон, включая справки из полиции для сотрудников, где это требуется.|If minors or vulnerable people train with me, I follow the law, including police clearance for staff where the law requires it.
photos התמונות שלי, ומי שמופיע בהן הסכים. אנשי הצוות יודעים שהפרטים שלהם נשלחו.|الصور ملكي، ومن يظهر فيها وافق. أفراد الطاقم يعرفون أن تفاصيلهم أُرسلت.|Фото принадлежат мне, и люди на них согласны. Команда знает, что их данные отправлены.|The photos are mine and the people in them agreed. My team knows their details were sent.`);

/* What may still be missing after a submission; it must be there before the page goes live.
   missing(): papers we ask for ourselves. later(): what partners fill in from their dashboard, after we open their account. */
const MISSING = Object.fromEntries(pairs(`
cert תעודת אימון|شهادة تدريب|Сертификат тренера|A coaching certificate
services שירותים, חבילות ומחירים|خدمات وباقات وأسعار|Услуги, пакеты и цены|Services, packages and prices
special כמה שאלות על האימונים שלכם|بعض الأسئلة عن تدريباتكم|Несколько вопросов о ваших тренировках|A few questions about your training
photos תמונות מהאימונים|صور من التدريبات|Фото с тренировок|Photos of your training
about כמה מילים עליכם|بعض الكلمات عنكم|Несколько слов о вас|A few words about you
team פרופילים של כל אנשי הצוות|ملفات كل أفراد الطاقم|Профили всех членов команды|A profile for every team member
teamcert תעודה לכל מאמן/ת בצוות|شهادة لكل مدرب/ة في الطاقم|Сертификат каждого тренера|A certificate for every coach
hours שעות פעילות|ساعات العمل|Часы работы|Opening hours
registration אישור עוסק או תעודת התאגדות|شهادة مشتغل أو تسجيل شركة|Документ о регистрации бизнеса|Business registration
licence רישיון עסק|رخصة مصلحة|Лицензия на бизнес|Business licence
insurance אישור ביטוח בתוקף|شهادة تأمين سارية|Действующая страховка|A valid insurance certificate
nonprofit אישור ניהול תקין או אישור עמותה|شهادة إدارة سليمة أو شهادة جمعية|Документ некоммерческой организации|Nonprofit registration
health נוהל הצהרת בריאות|إجراء للتصريح الصحي|Порядок с декларацией о здоровье|A health declaration process`).map(x => [x.id, x.t]));

const KEYS = NICHES.map(n => [...n.t, ...n.words.split(' ')].join('|').toLowerCase());
const fold = text => String(text || '').toLowerCase().replace(/["'׳״`]/g, '').replace(/[أإآ]/g, 'ا').replace(/ё/g, 'е').trim();
const api = {
  KINDS, KIND_SUB, NICHES, SETS, SET_NAMES, AMENITIES, PAPERS, PAPERS_OF, MODE, COVER, DECLARATIONS, DECL_VERSION, MISSING,
  /* a text in the language of the screen */
  say: (t, lang) => (t && (t[LANG.indexOf(lang)] || t[0])) || '',
  niche: id => NICHES.find(n => n.id === id),
  /* first the names that start with what was typed, then the rest */
  search(text) {
    const q = fold(text);
    if (!q) return NICHES;
    const starts = NICHES.filter((_, i) => fold(KEYS[i]).split(/[|\s]/).some(w => w.startsWith(q)));
    return [...starts, ...NICHES.filter((n, i) => !starts.includes(n) && fold(KEYS[i]).includes(q))];
  },
  setsOf: ids => [...new Set(ids.map(id => (api.niche(id) || {}).set).filter(Boolean))],
  sportsOf: ids => [...new Set(ids.map(id => (api.niche(id) || {}).sport).filter(Boolean))],
  question: id => (api.byId ||= Object.fromEntries([...Object.values(SETS).flat(), MODE, ...COVER].map(q => [q.id, q])))[id],
  isOnline: facts => (facts || {})[MODE.id] === 'online',
  /* the questions of one set, for a business with these answers */
  questions: (set, facts) => SETS[set].filter(q => !api.isOnline(facts) || !ON_SITE.includes(q.id)),
  /* one name in two boxes: the first word, and the rest */
  nameParts(name) { const [first = '', ...last] = String(name || '').trim().split(/\s+/); return { first, last: last.join(' ') }; },
  answered: value => Array.isArray(value) ? value.length > 0 : value !== undefined && value !== null && String(value).trim() !== '',
  /* the papers a submission from the website still lacks, as ids of MISSING */
  missing(d) {
    const papers = d.papers || {};
    return [
      d.kind === 'pt' && !(d.certs || []).some(c => c && c.file) && 'cert',
      ...[...PAPERS_OF[d.kind] || [], d.nonprofit && 'nonprofit'].map(k => k && !(papers[k] && papers[k].file) && k),
      (d.facts || {})['pol.health'] === 'none' && 'health'
    ].filter(Boolean);
  },
  /* what the page still needs, filled in by the partner once the account is open; also as ids of MISSING */
  later(d) {
    const team = (d.team || []).filter(m => m && m.name && m.role), facts = d.facts || {};
    return [
      !(d.services || []).length && 'services',
      !(d.hours || []).some(Boolean) && 'hours',
      !(d.photos || []).length && 'photos',
      !(d.about || (d.owner && d.owner.about)) && 'about',
      !api.answered(facts['common.level']) && 'special',
      d.kind !== 'pt' && (!team.length || team.length < (d.teamSize || 0)) && 'team',
      d.kind !== 'pt' && team.some(m => m.coach !== false && !m.cert) && 'teamcert'
    ].filter(Boolean);
  },
  /* the answer as people read it */
  answer(question, value, lang) {
    if (!question.options.length) return String(value);
    return [].concat(value).map(id => question.options.find(o => o.id === id)).filter(Boolean).map(o => api.say(o.t, lang)).join(', ');
  },
  /* Israeli company, nonprofit and self-employed numbers share the check digit of the ID number */
  validId(text) {
    const id = String(text || '').replace(/\D/g, '');
    if (id.length < 8 || id.length > 9 || !+id) return false;
    return [...id.padStart(9, '0')].reduce((sum, d, i) => { const n = d * (i % 2 + 1); return sum + (n > 9 ? n - 9 : n); }, 0) % 10 === 0;
  }
};
globalThis.FITDAR_PARTNER = api;
})();
