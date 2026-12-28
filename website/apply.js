/* Partner sign-up in six steps: who, where, papers, insurance, signature. Services, prices, photos, hours, the team and the questions
   about the training are filled in later, from the partner's dashboard (P.later). The questions themselves are in partner-form.js, shared with the app.
   Files go up as soon as they are picked (edge function partner-apply), the rest is kept in this browser until it is sent.
   The language is the one of the site (lang.js); a direct link can choose it: ?lang=ar#apply */
(() => {
const P = window.FITDAR_PARTNER;
const API = 'https://rbnjexnzefwlpkawwstj.supabase.co/functions/v1/partner-apply';
const STORE = 'fitdar-partner', THUMBS = 'fitdar-partner-photos';
const LANGS = [['he', 'עברית'], ['ar', 'العربية'], ['ru', 'Русский'], ['en', 'English']]; // also the training languages
const NICHES_MAX = 10, CERTS_MAX = 8, FILE_MAX = 10 * 1024 * 1024;

/* key, then Hebrew|Arabic|Russian|English. # stands for a number or a name. */
const TEXT = Object.fromEntries(`
h מצטרפים בצעדים קצרים|انضموا بخطوات قصيرة|Подключение по шагам|Join in short steps
p שישה מסכים קצרים, כמה דקות. את השירותים, המחירים והתמונות ממלאים אחר כך, מלוח הבקרה שלכם.|ست شاشات قصيرة، بضع دقائق. الخدمات والأسعار والصور تعبّئونها لاحقًا من لوحة التحكم.|Шесть коротких экранов, несколько минут. Услуги, цены и фото вы добавите позже в своём кабинете.|Six short screens, a few minutes. You add services, prices and photos later, from your dashboard.
start מתחילים: הגישו את העסק שלכם|ابدأوا الآن: قدّموا مصلحتكم|Начать: добавить свой бизнес|Start: submit your business now
goon ממשיכים מאיפה שעצרתם|تابعوا من حيث توقفتم|Продолжить с того же места|Continue where you left off
in כבר שותפים?|شركاء بالفعل؟|Уже партнёр?|Already a partner?
inb כניסה ללוח הבקרה|الدخول إلى لوحة التحكم|Войти в кабинет|Log in to your dashboard
t1 3 החודשים הראשונים בלי עמלה, כל התשלום אצלכם|أول 3 أشهر بدون عمولة، كل المبلغ لكم|Первые 3 месяца без комиссии: вся оплата ваша|No commission for the first 3 months: you keep the full amount
t2 בלי דמי מנוי ובלי התחייבות|بدون اشتراك وبدون التزام|Без абонплаты и обязательств|No subscription, no commitment
t3 אפשר לעצור ולהמשיך אחר כך|يمكن التوقف والمتابعة لاحقًا|Можно прерваться и продолжить позже|Stop any time and continue later
have כדאי להכין מראש|يُفضّل التحضير مسبقًا|Приготовьте заранее|Good to have ready
have1 מספר עוסק, חברה או עמותה|رقم المشتغل أو الشركة أو الجمعية|Номер бизнеса, компании или организации|Your business, company or nonprofit number
have2 תעודות אימון, אישור עוסק ואישור ביטוח|شهادات تدريب، شهادة مشتغل وشهادة تأمين|Сертификаты, регистрация и страховка|Coaching certificates, business registration and insurance
have3 אין לכם אותם עכשיו? אפשר לשלוח אחר כך|ليست معكم الآن؟ يمكن إرسالها لاحقًا|Нет под рукой? Можно прислать позже|Don't have them now? You can send them later
next ממשיכים|متابعة|Далее|Continue
back חזרה|رجوع|Назад|Back
exit יציאה, הכול נשמר|خروج، كل شيء محفوظ|Выйти, всё сохранено|Exit, it's all saved
step שלב # מתוך #|خطوة # من #|Шаг # из #|Step # of #
opt לא חובה|اختياري|необязательно|optional
del הסרה|إزالة|Удалить|Remove
kind.h מה אתם מאמנים?|ماذا تدرّبون؟|Что вы тренируете?|What do you coach?
kind.p כך נדע אילו מסמכים צריך, ולמי להציע אתכם.|هكذا نعرف أي مستندات نحتاج ولمن نقترحكم.|Так мы поймём, какие документы нужны и кому вас предлагать.|This tells us which papers we need and who to suggest you to.
kind.q מה הכי מתאר אתכם?|ما الذي يصفكم أكثر؟|Что описывает вас лучше всего?|What describes you best?
nonprofit אנחנו עמותה או מלכ״ר|نحن جمعية أو مؤسسة غير ربحية|Мы некоммерческая организация|We are a nonprofit organisation
nonprofit.p עמותות ומלכ״רים לא משלמים לנו עמלה. נבקש אישור רשמי.|الجمعيات والمؤسسات غير الربحية لا تدفع لنا عمولة. سنطلب شهادة رسمية.|С некоммерческих организаций мы не берём комиссию. Попросим подтверждающий документ.|Nonprofits pay us no commission. We'll ask for an official document.
niche.s חיפוש: פאדל, יוגה, טריאתלון…|بحث: بادل، يوغا، ترياتلون…|Поиск: падел, йога, триатлон…|Search: padel, yoga, triathlon…
niche.none לא מצאנו. בחרו "משהו אחר" ונשאל מה זה.|لم نجد. اختاروا "شيء آخر" وسنسأل ما هو.|Не нашли. Выберите «Другое», и мы спросим.|Not found. Choose "Something else" and we'll ask.
you.p הפרטים האלה בשבילנו. הנייד, המייל והמספר לא מופיעים בעמוד.|هذه التفاصيل لنا. الهاتف والبريد والرقم لا تظهر في الصفحة.|Эти данные только для нас. Телефон, почта и номер не видны на странице.|These details are for us. Your mobile, email and number never appear on your page.
first שם פרטי|الاسم الشخصي|Имя|First name
last שם משפחה|اسم العائلة|Фамилия|Last name
phone טלפון נייד|رقم الجوال|Мобильный телефон|Mobile number
email מייל עסקי|بريد إلكتروني للعمل|Рабочий email|Business email
pickfile צילום או PDF|صورة أو PDF|Фото или PDF|Photo or PDF
up מעלים…|جارٍ الرفع…|Загружаем…|Uploading…
sent הקובץ התקבל|تم استلام الملف|Файл получен|File received
cert.n שם התעודה|اسم الشهادة|Название сертификата|Certificate name
cert.nx למשל: מדריך/ת חדר כושר|مثلًا: مرشد/ة نادي لياقة|Например: инструктор тренажёрного зала|For example: certified gym instructor
cert.by מי הנפיק ומתי|من أصدرها ومتى|Кто выдал и когда|Issued by, and when
cert.byx למשל: מכון וינגייט, 2021|مثلًا: معهد وينجيت، 2021|Например: Институт Вингейт, 2021|For example: Wingate Institute, 2021
cert.add הוספת תעודה|إضافة شهادة|Добавить сертификат|Add a certificate
biz.n שם העסק|اسم المصلحة|Название бизнеса|Business name
biz.nx מאמנים לבד? אפשר לכתוב את השם שלכם|تدرّبون لوحدكم؟ يمكن كتابة اسمكم|Работаете сами? Можно указать своё имя|On your own? You can write your name
biz.reg מספר עוסק, חברה או עמותה|رقم مشتغل أو شركة أو جمعية|Номер бизнеса, компании или НКО|Business, company or nonprofit number
biz.web אתר או אינסטגרם|موقع أو إنستغرام|Сайт или Instagram|Website or Instagram
place.h איפה מתאמנים אצלכם?|أين يتدربون عندكم؟|Где проходят тренировки?|Where do people train with you?
place.p את הימים והשעות תוסיפו אחר כך.|الأيام والساعات تضيفونها لاحقًا.|Дни и часы вы добавите позже.|You'll add days and hours later.
city עיר או יישוב|المدينة أو البلدة|Город|City or town
city.x מתחילים להקליד ובוחרים מהרשימה|ابدأوا الكتابة واختاروا من القائمة|Начните вводить и выберите из списка|Start typing and choose from the list
city.none לא מצאנו. נסו כתיב אחר.|لم نجد. جرّبوا كتابة أخرى.|Не нашли. Попробуйте иначе.|Not found. Try another spelling.
addr רחוב ומספר|الشارع والرقم|Улица и дом|Street and number
addr.pt המקום הקבוע או נקודת המפגש|المكان الثابت أو نقطة اللقاء|Постоянное место или точка встречи|Your regular place or meeting point
addr.ptx למשל: חוף דדו, חיפה|مثلًا: شاطئ دادو، حيفا|Например: пляж Дадо, Хайфа|For example: Dado Beach, Haifa
area לאן עוד אתם מגיעים?|إلى أين تصلون أيضًا؟|Куда ещё приезжаете?|Where else do you travel to?
time.h באילו שפות אתם מדברים עם מתאמנים?|بأي لغات تتحدثون مع المتدربين؟|На каких языках вы говорите с клиентами?|Which languages do you speak with clients?
cover.h ביטוח, ביטולים וכללים|التأمين والإلغاء والقواعد|Страховка, отмена и правила|Insurance, cancellations and rules
cover.p אתם קובעים את תנאי הביטול שלכם. המתאמנים רואים את התשובות לפני שהם מזמינים.|أنتم تحددون شروط الإلغاء الخاصة بكم. يرى المتدربون الإجابات قبل الحجز.|Условия отмены устанавливаете вы. Клиенты видят ответы до записи.|You set your own cancellation terms. Trainees see these answers before they book.
rules.q הכללים שלכם|القواعد الخاصة بكم|Ваши правила|Your own rules
rules.x למשל: מגיעים 10 דקות לפני, נעליים נקיות|مثلًا: الحضور قبل 10 دقائق، حذاء نظيف|Например: приходить за 10 минут, чистая обувь|For example: arrive 10 minutes early, clean shoes
cover.n מתאמנים רואים את תנאי הביטול והכללים שלכם לפני ההזמנה, ומסכימים להם כשהם מזמינים.|يرى المتدربون شروط الإلغاء وقواعدكم قبل الحجز، ويوافقون عليها عند الحجز.|Клиенты видят ваши условия отмены и правила до записи и принимают их, когда записываются.|Trainees see your cancellation terms and rules before booking, and accept them when they book.
paper.h תעודות ומסמכים|شهادات ومستندات|Сертификаты и документы|Certificates and papers
paper.p רק הצוות שלנו רואה אותם. מה שאין לכם כרגע אפשר לשלוח אחר כך.|فريقنا فقط يراها. ما ليس معكم الآن يمكن إرساله لاحقًا.|Их видит только наша команда. Чего нет сейчас, можно прислать позже.|Only our team sees them. Anything you don't have now can come later.
paper.later אין לי כרגע, אשלח אחר כך|ليست لدي الآن، سأرسلها لاحقًا|Сейчас нет, пришлю позже|I don't have it now, I'll send it later
decl.h אישורים, ושולחים|تأكيدات، ثم نرسل|Подтвердите и отправьте|Confirm and send
decl.read לקריאה:|للقراءة:|Прочитать:|Read:
decl.p אלה מגינים עליכם, על המתאמנים ועלינו. קראו ואשרו כל אחד.|هذه تحميكم وتحمي المتدربين وتحمينا. اقرأوا ووافقوا على كل بند.|Это защищает вас, клиентов и нас. Прочитайте и подтвердите каждый пункт.|These protect you, your clients and us. Read and confirm each one.
decl.terms1 קראתי ואני מסכים/ה ל|قرأت وأوافق على |Я прочитал(а) и принимаю |I have read and agree to the 
decl.terms2 תנאי השותפים|شروط الشركاء|условия для партнёров|partner terms
decl.terms3 ול| و| и |and the 
decl.terms4 מדיניות הפרטיות|سياسة الخصوصية|политику конфиденциальности|privacy policy
decl.news אשמח לקבל מ-Fitdar טיפים ועדכונים לעסקים|أرغب بتلقي نصائح وتحديثات للمصالح من Fitdar|Хочу получать от Fitdar советы и новости для бизнеса|Send me tips and news for businesses from Fitdar
decl.sign חתימה: השם המלא שלכם|التوقيع: اسمكم الكامل|Подпись: ваше полное имя|Signature: your full name
decl.note השם והמועד נשמרים כחתימה.|يُحفظ الاسم والوقت كتوقيع.|Имя и время сохраняются как подпись.|Your name and the time are saved as your signature.
ok.miss מסמכים שעוד חסרים לנו:|مستندات ما زالت تنقصنا:|Каких документов не хватает:|Papers we still need:
end.miss אפשר לשלוח כבר עכשיו. מסמכים שעוד חסרים:|يمكن الإرسال الآن. مستندات ما زالت ناقصة:|Можно отправить уже сейчас. Каких документов не хватает:|You can send it now. Papers still missing:
send שליחה לבדיקה|إرسال للمراجعة|Отправить на проверку|Send for review
sending שולחים…|جارٍ الإرسال…|Отправляем…|Sending…
ok.h קיבלנו, תודה!|استلمنا، شكرًا!|Получили, спасибо!|We got it, thank you!
ok.no מספר הבקשה שלכם|رقم طلبكم|Номер вашей заявки|Your submission number
ok.1 אנחנו עוברים על הפרטים והמסמכים. הבדיקה אורכת כ-48 שעות עסקים.|نراجع التفاصيل والمستندات. تستغرق المراجعة حوالي 48 ساعة عمل.|Мы проверяем данные и документы. Проверка занимает около 48 рабочих часов.|We review your details and papers. The review takes about 48 business hours.
ok.2 אחרי האישור נפתח לכם חשבון. נכנסים ללוח הבקרה עם המייל שמילאתם, ומוסיפים שירותים, מחירים ותמונות.|بعد الموافقة نفتح لكم حسابًا. تدخلون إلى لوحة التحكم بالبريد الذي كتبتموه، وتضيفون الخدمات والأسعار والصور.|После одобрения мы откроем вам аккаунт. Войдите в кабинет с указанной почтой и добавьте услуги, цены и фото.|Once approved, we open your account. Log in to your dashboard with the email you gave, and add services, prices and photos.
ok.3 3 החודשים בלי עמלה מתחילים רק כשהאפליקציה זמינה ב-App Store והעמוד שלכם מאושר ובאוויר, לא מיום השליחה.|تبدأ الأشهر الثلاثة بدون عمولة فقط عندما يتوفّر التطبيق في App Store وتكون صفحتكم معتمدة ومنشورة، وليس من يوم الإرسال.|3 месяца без комиссии начнутся, только когда приложение выйдет в App Store, а ваша страница будет одобрена и опубликована, а не со дня отправки.|Your 3 months without commission start only once the app is in the App Store and your page is approved and live, not on the day you send it.
ok.more השלמת מה שחסר|إكمال ما ينقص|Дополнить|Add what's missing
ok.new הגשת עסק נוסף|تقديم مصلحة أخرى|Добавить другой бизнес|Submit another business
privacy הפרטים משמשים את Fitdar לבדיקה, ליצירת קשר ולבניית העמוד שלכם. אין חובה חוקית למסור אותם, אבל בלעדיהם לא נוכל לצרף אתכם.|تستخدم Fitdar التفاصيل للمراجعة والتواصل وبناء صفحتكم. لا يوجد واجب قانوني لتقديمها، لكن بدونها لا يمكننا ضمّكم.|Fitdar использует данные для проверки, связи и создания вашей страницы. По закону вы не обязаны их давать, но без них мы не сможем вас подключить.|Fitdar uses these details to review, contact you and build your page. You aren't legally required to give them, but we can't add you without them.
e.must צריך לענות כדי להמשיך|يجب الإجابة للمتابعة|Ответьте, чтобы продолжить|Please answer this to continue
e.kind בחרו אחת מהאפשרויות|اختاروا أحد الخيارات|Выберите один вариант|Choose one of the options
e.niche בחרו לפחות תחום אחד|اختاروا مجالًا واحدًا على الأقل|Выберите хотя бы одно направление|Choose at least one
e.phone נא לכתוב מספר נייד ישראלי מלא, למשל 050-1234567|الرجاء كتابة رقم جوال كامل، مثلًا 050-1234567|Введите полный мобильный номер, например 050-1234567|Please enter a full Israeli mobile number, for example 050-1234567
e.email נא לכתוב כתובת מייל תקינה|الرجاء كتابة بريد إلكتروني صحيح|Введите правильный email|Please enter a valid email address
e.cert כתבו את שם התעודה וצרפו קובץ, או סמנו שתשלחו אחר כך|اكتبوا اسم الشهادة وأرفقوا ملفًا، أو حدّدوا أنكم سترسلونها لاحقًا|Укажите название и приложите файл или отметьте, что пришлёте позже|Write the certificate's name and add a file, or tick that you'll send it later
e.reg המספר לא תקין. בדקו שוב את 9 הספרות|الرقم غير صحيح. تحققوا من الأرقام التسعة|Номер неверный. Проверьте 9 цифр|That number isn't valid. Check the 9 digits
e.city בחרו עיר מהרשימה|اختاروا مدينة من القائمة|Выберите город из списка|Choose a city from the list
e.lang בחרו לפחות שפה אחת|اختاروا لغة واحدة على الأقل|Выберите хотя бы один язык|Choose at least one language
e.paper צרפו קובץ, או סמנו שתשלחו אחר כך|أرفقوا ملفًا أو حددوا أنكم سترسلونه لاحقًا|Добавьте файл или отметьте, что пришлёте позже|Add a file, or tick that you'll send it later
e.tick הסעיף הזה עוד לא סומן. לחצו עליו כדי לאשר|هذا البند لم يُحدَّد بعد. اضغطوا عليه للموافقة|Этот пункт ещё не отмечен. Нажмите, чтобы подтвердить|This one is not ticked yet. Tap it to confirm
e.sign כתבו את השם שלכם כחתימה|اكتبوا اسمكم كتوقيع|Напишите своё имя как подпись|Write your name as your signature
e.file הקובץ לא נפתח. נסו תמונה או PDF עד 10 מ״ב|لم يُفتح الملف. جرّبوا صورة أو PDF حتى 10 ميغابايت|Файл не открылся. Нужны фото или PDF до 10 МБ|The file didn't open. Try a photo or a PDF up to 10 MB
e.net החיבור נפל. מה שמילאתם שמור, נסו שוב|انقطع الاتصال. ما عبّأتموه محفوظ، حاولوا مجددًا|Нет связи. Всё сохранено, попробуйте ещё раз|The connection dropped. Your answers are saved, please try again
e.many יותר מדי ניסיונות. נסו שוב בעוד שעה|محاولات كثيرة. حاولوا بعد ساعة|Слишком много попыток. Попробуйте через час|Too many tries. Please try again in an hour
e.closed הבקשה הזו כבר טופלה. לשינויים כתבו לנו|تمت معالجة هذا الطلب. للتغييرات اكتبوا لنا|Заявка уже обработана. Для изменений напишите нам|This submission was already handled. Write to us for changes
e.busy רגע, קובץ עוד עולה|لحظة، الملف ما زال يُرفع|Подождите, файл загружается|One moment, a file is still uploading
niche.q באילו תחומים? עד 10|في أي مجالات؟ حتى 10|Какие направления? До 10|Which fields? Up to 10
you.t נעים להכיר|تشرّفنا|Приятно познакомиться|Nice to meet you
email.p עם המייל הזה תיכנסו ללוח הבקרה. הכי נוח: מייל של Google.|بهذا البريد تدخلون إلى لوحة التحكم. الأسهل: بريد Google.|С этой почтой вы войдёте в кабинет. Удобнее всего почта Google.|You'll log in to your dashboard with this email. A Google email works best.
later.h אחרי שנפתח לכם חשבון תוסיפו מלוח הבקרה:|بعد أن نفتح لكم حسابًا تضيفون من لوحة التحكم:|Когда мы откроем вам аккаунт, вы добавите в кабинете:|Once we open your account, you'll add from your dashboard:
later.p העמוד עולה רק אחרי שהכול מלא ואושר.|تُنشر الصفحة فقط بعد اكتمال كل شيء والموافقة عليه.|Страница появится, только когда всё заполнено и одобрено.|Your page goes live only once it's all filled in and approved.`
  .trim().split('\n').map(line => { const at = line.indexOf(' '); return [line.slice(0, at), line.slice(at + 1).split('|')]; }));
const LINE = {
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>', plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  doc: '<path d="M7 3h7l4 4v14H7zM14 3v4h4"/>', search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', pen: '<path d="M5 19l1-4L16 5l3 3L9 18z"/>', lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  pt: '<circle cx="12" cy="7" r="3.5"/><path d="M5 20c0-4 3-6.5 7-6.5s7 2.500 7 6.500"/>', group: '<circle cx="8.500" cy="8" r="3"/><circle cx="16.500" cy="9" r="2.500"/><path d="M3 19c0-3.500 2.500-5.500 5.500-5.500S14 15.500 14 19M15 14c3.500-.5 6 1.500 6 5"/>',
  gym: '<path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"/>', studio: '<path d="M4 20V9l8-5 8 5v11zM10 20v-6h4v6"/>', center: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M12 5v14M3 10h4v4H3M21 10h-4v4h4"/>'
};
const ic = name => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${LINE[name]}</svg>`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

/* ---------- what is remembered ---------- */
const blank = ui => ({ kind: '', nonprofit: false, niches: [], owner: {}, team: [], teamSize: 0, certs: [{}], services: [], facts: {}, langs: [ui], hours: Array(7).fill(null), photos: [], papers: {}, rules: '', declarations: { items: [] } });
const fresh = ui => ({ draft: crypto.randomUUID(), ui, step: 0, on: false, no: 0, d: blank(ui) });
const read = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
let S = read(STORE), thumbs = read(THUMBS) || {};
/* a form started before the name had two boxes */
if (S?.d?.owner?.name && S.d.owner.first === undefined) Object.assign(S.d.owner, P.nameParts(S.d.owner.name));
if (!S || !S.draft || !S.d) S = fresh(window.FitdarLang.ui);
const M = { err: {}, busy: 0, q: '', sending: false }; // of this moment only
function keep() {
  try { localStorage.setItem(STORE, JSON.stringify(S)); localStorage.setItem(THUMBS, JSON.stringify(thumbs)); } catch { /* full or private: it still works, only without continuing later */ }
}
const t = (key, ...values) => { let i = 0; const x = TEXT[key]; return (x[LANGS.findIndex(l => l[0] === S.ui)] || x[0]).replace(/#/g, m => values[i++] ?? m); };
const say = x => P.say(x, S.ui);
const kindIs = (...k) => k.includes(S.d.kind);
/* 050-123 4567, +972 50…, and Arabic digits all become 0501234567 */
const digits = v => String(v || '').replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632).replace(/[^\d.]/g, '');
const mobile = v => digits(v).replace(/\D/g, '').replace(/^(00)?97[02]0?/, '0');

/* ---------- pieces ---------- */
const error = key => M.err[key] ? `<span class="err" id="e-${key}" role="alert">${t(M.err[key])}</span>` : '';
const get = path => path.split('.').reduce((o, k) => o?.[k], S.d);
function set(path, value) { const keys = path.split('.'), last = keys.pop(); keys.reduce((o, k) => o[k] ??= {}, S.d)[last] = value; }
const field = (path, label, { opt, hint = '', attrs = '', ltr, area } = {}) => {
  const common = `data-f="${path}" ${attrs} ${hint ? `placeholder="${esc(hint)}"` : ''} ${ltr ? 'dir="ltr"' : ''} ${M.err[path] ? `aria-invalid="true" aria-describedby="e-${path}"` : ''}`;
  return `<label><span>${label}${opt ? ` <small>(${t('opt')})</small>` : ''}</span>${area ? `<textarea rows="4" ${common}>${esc(get(path))}</textarea>` : `<input ${common} value="${esc(get(path))}">`}${error(path)}</label>`;
};
const chip = (act, value, text, on) => `<button type="button" class="chip ${on ? 'on' : ''}" aria-pressed="${!!on}" data-ap="${act}" data-v="${value}">${text}</button>`;
const tickRow = (act, value, on, text, wrong) => `<button type="button" class="ap-tick ${on ? 'on' : ''} ${wrong ? 'bad' : ''}" role="checkbox" aria-checked="${!!on}" data-ap="${act}" data-v="${value}"><i>${ic('check')}</i><span>${text}</span></button>`;
const drop = (to, { file } = {}) => `<label class="ap-drop ${file ? 'has' : ''}">${file && thumbs[file] ? `<img src="${thumbs[file]}" alt="">` : `<i>${ic(file ? 'check' : 'doc')}</i>`}<span><b>${M.up === to ? t('up') : file ? t('sent') : t('pickfile')}</b></span><input type="file" accept="image/*,application/pdf" data-up="${to}" ${M.busy ? 'disabled' : ''}></label>`;

function question(q) {
  const value = S.d.facts[q.id], must = q.must ? '' : ` <small>(${t('opt')})</small>`;
  if (q.options.length) return `<fieldset class="ap-q" id="q-${q.id}"><legend>${say(q.t)}${must}</legend><div class="chips">${q.options.map(o => chip('fact', `${q.id}:${o.id}`, say(o.t), q.type === 'm' ? (value || []).includes(o.id) : value === o.id)).join('')}</div>${error(q.id)}</fieldset>`;
  return `<label class="ap-q" id="q-${q.id}"><span>${say(q.t)}${must}</span><input data-fact="${q.id}" ${q.type === 'n' ? 'inputmode="numeric" maxlength="4" class="ap-num"' : 'maxlength="160"'} value="${esc(value)}">${error(q.id)}</label>`;
}
const checkQuestions = list => { for (const q of list) if (q.must && !P.answered(S.d.facts[q.id])) M.err[q.id] = 'e.must'; };

/* ---------- the steps: title, line under it, body, check ---------- */
const pt = () => S.d.kind === 'pt';
const papersNeeded = () => [...P.PAPERS_OF[S.d.kind] || [], ...(S.d.nonprofit ? ['nonprofit'] : [])];
/* one name, two boxes, both needed */
const nameFields = () => `<div class="row2">${field('owner.first', t('first'), { attrs: 'autocomplete="given-name" maxlength="40"' })}${field('owner.last', t('last'), { attrs: 'autocomplete="family-name" maxlength="40"' })}</div>`;
const fullName = x => [x.first, x.last].map(n => (n || '').trim()).filter(Boolean).join(' ');
const online = () => P.isOnline(S.d.facts);
const cityName = he => { const x = TOWNS.find(x => x.he === he); return x ? x[S.ui] || x.en || x.he : he || ''; };
function STEPS() {
  const d = S.d;
  return [
    { id: 'kind', h: 'kind.h', p: 'kind.p',
      body: () => `<fieldset class="ap-q"><legend>${t('kind.q')}</legend><div class="ap-kinds">${P.KINDS.map(k => `<button type="button" class="ap-kind ${d.kind === k.id ? 'on' : ''}" aria-pressed="${d.kind === k.id}" data-ap="kind" data-v="${k.id}"><i>${ic(k.id)}</i><span><b>${say(k.t)}</b><small>${say(P.KIND_SUB[k.id])}</small></span></button>`).join('')}</div>${error('kind')}</fieldset>
        <fieldset class="ap-q"><legend>${t('niche.q')}</legend>${d.niches.length ? `<div class="chips ap-picked">${d.niches.map(id => `<button type="button" class="chip on" data-ap="niche" data-v="${id}" aria-label="${t('del')}: ${say(P.niche(id).t)}">${say(P.niche(id).t)}${ic('x')}</button>`).join('')}</div>` : ''}
        <div class="ap-search">${ic('search')}<input data-niche role="combobox" aria-expanded="true" aria-controls="ap-niches" autocomplete="off" placeholder="${t('niche.s')}" value="${esc(M.q)}" aria-label="${t('niche.s')}"></div>
        <div class="ap-list" id="ap-niches" role="listbox" aria-multiselectable="true">${nicheList()}</div>${error('niche')}</fieldset>
        ${tickRow('nonprofit', 1, d.nonprofit, `<b>${t('nonprofit')}</b><small>${t('nonprofit.p')}</small>`)}<p class="note">${ic('lock')} ${t('privacy')}</p>`,
      check: () => { if (!d.kind) M.err.kind = 'e.kind'; if (!d.niches.length) M.err.niche = 'e.niche'; } },
    { id: 'you', h: 'you.t', p: 'you.p',
      body: () => `${nameFields()}
        <div class="row2">${field('phone', t('phone'), { ltr: true, attrs: 'type="tel" inputmode="tel" autocomplete="tel" maxlength="20"' })}${field('email', t('email'), { ltr: true, attrs: 'type="email" inputmode="email" autocomplete="email" maxlength="200"' })}</div><p class="note">${t('email.p')}</p>
        <div class="row2">${field('name', t('biz.n'), { hint: pt() ? t('biz.nx') : '', attrs: 'autocomplete="organization" maxlength="100"' })}${field('reg', t('biz.reg'), { ltr: true, attrs: 'inputmode="numeric" maxlength="12"' })}</div>
        ${field('web', t('biz.web'), { opt: true, ltr: true, attrs: 'maxlength="200"' })}`,
      check: () => {
        const o = d.owner;
        for (const k of ['first', 'last']) if (!(o[k] || '').trim()) M.err['owner.' + k] = 'e.must';
        o.name = fullName(o);
        d.phone = mobile(d.phone); if (!/^05\d{8}$/.test(d.phone)) M.err.phone = 'e.phone';
        d.email = (d.email || '').trim(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) M.err.email = 'e.email';
        if (!(d.name || '').trim()) M.err.name = 'e.must';
        d.reg = digits(d.reg).replace(/\D/g, ''); if (!P.validId(d.reg)) M.err.reg = 'e.reg';
      } },
    { id: 'place', h: 'place.h', p: 'place.p',
      body: () => `${question(P.MODE)}${d.facts[P.MODE.id] ? `<div class="ap-town"><label>${t('city')}<input data-town role="combobox" aria-expanded="false" aria-controls="ap-towns" autocomplete="off" placeholder="${t('city.x')}" value="${esc(cityName(d.city))}" ${M.err.city ? 'aria-invalid="true"' : ''}></label><div class="ap-list" id="ap-towns" role="listbox" hidden></div>${error('city')}</div>
        ${online() ? '' : field('address', kindIs('pt', 'group') ? t('addr.pt') : t('addr'), { hint: kindIs('pt', 'group') ? t('addr.ptx') : '', attrs: 'maxlength="160" autocomplete="off"' })}
        ${!online() && kindIs('pt', 'group') ? field('area', t('area'), { opt: true, attrs: 'maxlength="160"' }) : ''}` : ''}
        <fieldset class="ap-q"><legend>${t('time.h')}</legend><div class="chips">${LANGS.map(([k, n]) => chip('lang', k, n, d.langs.includes(k))).join('')}</div>${error('langs')}</fieldset>`,
      check: () => {
        checkQuestions([P.MODE]); if (!d.langs.length) M.err.langs = 'e.lang'; if (M.err[P.MODE.id]) return;
        if (!d.city) M.err.city = 'e.city';
        if (!online() && !(d.address || '').trim()) M.err.address = 'e.must';
      } },
    { id: 'paper', h: 'paper.h', p: 'paper.p',
      body: () => `${pt() ? `${d.certs.map((c, i) => `<div class="ap-card">${d.certs.length > 1 ? `<button type="button" class="ap-x" data-ap="delcert" data-v="${i}" aria-label="${t('del')}">${ic('x')}</button>` : ''}<div class="row2">${field(`certs.${i}.name`, t('cert.n'), { hint: t('cert.nx'), attrs: 'maxlength="100"' })}${field(`certs.${i}.by`, t('cert.by'), { hint: t('cert.byx'), opt: true, attrs: 'maxlength="100"' })}</div>${drop(`certs.${i}.file`, { file: c.file })}</div>`).join('')}
        ${d.certs.some(c => c.file) ? '' : tickRow('certlater', 1, d.certLater, t('paper.later'))}${error('certs')}
        ${d.certs.length < CERTS_MAX ? `<button type="button" class="btn ghost" data-ap="addcert">${ic('plus')}${t('cert.add')}</button>` : ''}` : ''}
        ${papersNeeded().map(k => { const p = d.papers[k] || {}; return `<div class="ap-card"><b>${say(P.PAPERS.find(x => x.id === k).t)}</b>${drop(`papers.${k}.file`, { file: p.file })}${p.file ? '' : tickRow('later', k, p.later, t('paper.later'))}${error('papers.' + k)}</div>`; }).join('')}`,
      check: () => {
        if (pt()) {
          d.certs = d.certs.filter((c, i) => c.name || c.by || c.file || !i);
          const later = d.certLater && !d.certs.some(c => c.file);
          if (!later && d.certs.some(c => !(c.name || '').trim() || !c.file)) M.err.certs = 'e.cert';
        }
        for (const k of papersNeeded()) if (!d.papers[k]?.file && !d.papers[k]?.later) M.err['papers.' + k] = 'e.paper';
      } },
    { id: 'cover', h: 'cover.h', p: 'cover.p', body: () => `${P.COVER.map(question).join('')}${field('rules', t('rules.q'), { opt: true, area: true, hint: t('rules.x'), attrs: 'maxlength="1500"' })}<p class="note">${t('cover.n')}</p>`, check: () => checkQuestions(P.COVER) },
    { id: 'decl', h: 'decl.h', p: 'decl.p',
      /* what is missing is marked where it is; the links stay outside the row, so a tap on the row always ticks it */
      body: () => { const x = d.declarations; x.name ??= fullName(d.owner); return `${P.DECLARATIONS.map(q => tickRow('decl', q.id, x.items.includes(q.id), say(q.t), M.err['decl.' + q.id]) + error('decl.' + q.id)).join('')}
        ${tickRow('terms', 1, x.terms, `${t('decl.terms1')}${t('decl.terms2')} ${t('decl.terms3')}${t('decl.terms4')}`, M.err.terms)}${error('terms')}
        <p class="note">${t('decl.read')} <a class="link" href="#partner-terms" target="_blank" rel="noopener">${t('decl.terms2')}</a> <a class="link" href="#privacy" target="_blank" rel="noopener">${t('decl.terms4')}</a></p>
        ${tickRow('news', 1, x.news, `${t('decl.news')} <small>(${t('opt')})</small>`)}
        ${field('declarations.name', t('decl.sign'), { attrs: 'autocomplete="name" maxlength="120"' })}<p class="note">${t('decl.note')}</p>${left('end.miss')}${error('send')}`; },
      check: () => {
        const x = d.declarations; x.version = P.DECL_VERSION;
        for (const q of P.DECLARATIONS) if (!x.items.includes(q.id)) M.err['decl.' + q.id] = 'e.tick';
        if (!x.terms) M.err.terms = 'e.tick';
        if ((x.name || '').trim().length < 2) M.err['declarations.name'] = 'e.sign';
      } }
  ];
}
/* what is still open: papers to send us, and what waits in the dashboard */
const listed = ids => `<ul>${ids.map(m => `<li>${say(P.MISSING[m])}</li>`).join('')}</ul>`;
function left(title) {
  const missing = P.missing(S.d), later = P.later(S.d);
  return `${missing.length ? `<div class="ap-miss"><b>${t(title)}</b>${listed(missing)}</div>` : ''}${later.length ? `<div class="ap-miss calm"><b>${t('later.h')}</b>${listed(later)}<p>${t('later.p')}</p></div>` : ''}`;
}
const nicheList = () => { const L = P.search(M.q); return L.map(n => `<button type="button" role="option" aria-selected="${S.d.niches.includes(n.id)}" data-ap="niche" data-v="${n.id}"><span>${say(n.t)}</span>${S.d.niches.includes(n.id) ? ic('check') : ''}</button>`).join('') || `<p>${t('niche.none')}</p><button type="button" role="option" data-ap="niche" data-v="other"><span>${say(P.niche('other').t)}</span></button>`; };

/* ---------- the page ---------- */
/* the form speaks the language of the site; a new form starts with it as the first training language */
function follow() { const ui = window.FitdarLang.ui; if (ui === S.ui) return; if (!S.step && S.d.langs.length === 1) S.d.langs = [ui]; S.ui = ui; keep(); }
function inner() {
  if (S.no && !S.on) {
    return `<div class="ap-box ap-done" role="status" tabindex="-1"><i class="ap-big">${ic('check')}</i><h1>${t('ok.h')}</h1><p>${t('ok.no')}: <b dir="ltr">FP-${S.no}</b></p><ol><li>${t('ok.1')}</li><li>${t('ok.2')}</li><li>${t('ok.3')}</li></ol>
      ${left('ok.miss')}${P.missing(S.d).length ? `<button type="button" class="btn block" data-ap="more">${t('ok.more')}</button>` : ''}
      <button type="button" class="btn ghost block" data-ap="new">${t('ok.new')}</button></div>`;
  }
  const steps = STEPS(); S.step = Math.min(S.step, steps.length - 1);
  const s = steps[S.step], last = S.step === steps.length - 1;
  return `<div class="ap-box"><div class="ap-top"><a class="link" href="#partners">${t('exit')}</a></div>
    <div class="ap-bar" role="progressbar" aria-valuemin="1" aria-valuemax="${steps.length}" aria-valuenow="${S.step + 1}"><i style="width:${(S.step + 1) / steps.length * 100}%"></i></div>
    <p class="ap-at"><b>${t('step', S.step + 1, steps.length)}</b></p>
    <h1 tabindex="-1">${t(s.h)}</h1><p class="ap-sub">${t(s.p)}</p>
    <div class="ap-body">${s.body()}</div>
    <div class="ap-foot">${S.step ? `<button type="button" class="btn ghost" data-ap="prev">${t('back')}</button>` : ''}<button type="button" class="btn" data-ap="${last ? 'send' : 'next'}" ${M.sending ? 'disabled' : ''}>${M.sending ? t('sending') : last ? t('send') : t('next')}</button></div></div>`;
}
const dir = () => S.ui === 'he' || S.ui === 'ar' ? 'rtl' : 'ltr';
const page = () => `<section class="sec ap" id="ap" data-own lang="${S.ui}" dir="${dir()}"><div class="wrap">${inner()}</div></section>`;
const intro = () => `<div class="join jwrap" id="ap-intro" data-own lang="${S.ui}" dir="${dir()}"><div><h2>${t('h')}</h2><p>${t('p')}</p><ul class="ticks">${['t1', 't2', 't3'].map(k => `<li>${ic('check')}${t(k)}</li>`).join('')}</ul></div>
  <div class="panel"><h3>${t('have')}</h3><ul class="ap-have">${['have1', 'have2', 'have3'].map(k => `<li>${t(k)}</li>`).join('')}</ul><a class="btn block" href="#apply">${S.step && !S.no ? t('goon') : t('start')}</a><p class="p-in">${t('in')} <a href="/partners/?lang=${S.ui}">${t('inb')}</a></p></div></div>`;
function draw() {
  keep();
  const a = document.getElementById('ap'), b = document.getElementById('ap-intro');
  if (a) a.outerHTML = page();
  if (b) b.outerHTML = intro();
}
function top() { draw(); scrollTo({ top: 0 }); document.querySelector('#ap h1')?.focus({ preventScroll: true }); }
function showError() {
  draw();
  const e = document.querySelector('#ap .err'), at = document.querySelector('#ap [aria-invalid="true"]') || e;
  e?.scrollIntoView({ block: 'center' }); at?.focus?.({ preventScroll: true });
}

/* ---------- files ---------- */
async function shrink(file, px, quality) {
  const url = URL.createObjectURL(file);
  try {
    const img = await createImageBitmap(file, { imageOrientation: 'from-image' }).catch(() => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = url; }));
    const k = Math.min(1, px / Math.max(img.width, img.height)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k));
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
    return { blob: await new Promise(ok => c.toBlob(ok, 'image/jpeg', quality)), canvas: c };
  } finally { URL.revokeObjectURL(url); }
}
function thumbOf(canvas) {
  const k = Math.min(1, 240 / Math.max(canvas.width, canvas.height)), c = document.createElement('canvas');
  c.width = Math.round(canvas.width * k); c.height = Math.round(canvas.height * k); c.getContext('2d').drawImage(canvas, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', .7);
}
async function call(body) {
  const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout?.(30000) });
  const answer = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(answer.error || r.status), { key: { too_many: 'e.many', closed: 'e.closed' }[answer.error] || 'e.net' });
  return answer;
}
async function upload(file) {
  let blob = file, thumb = '';
  if (file.type === 'application/pdf') { if (file.size > FILE_MAX) throw { key: 'e.file' }; }
  else try { const s = await shrink(file, 1800, .84); blob = s.blob; thumb = thumbOf(s.canvas); } catch { throw { key: 'e.file' }; }
  const pdf = file.type === 'application/pdf';
  const { path, url } = await call({ action: 'upload', draft: S.draft, ext: pdf ? 'pdf' : 'jpg' });
  const r = await fetch(url, { method: 'PUT', headers: { 'Content-Type': pdf ? 'application/pdf' : 'image/jpeg' }, body: blob });
  if (!r.ok) throw { key: 'e.net' };
  if (thumb) thumbs[path] = thumb;
  return path;
}
async function picked(input) {
  const to = input.dataset.up, file = input.files[0];
  if (!file || M.busy) return;
  M.busy = 1; M.up = to; M.err = {}; draw();
  try { set(to, await upload(file)); }
  catch (x) { console.warn('upload', x); M.err[to.startsWith('certs') ? 'certs' : to.replace(/\.file$/, '')] = x.key || 'e.net'; }
  M.busy = 0; M.up = ''; draw();
}

async function send() {
  if (M.busy) { M.err.send = 'e.busy'; return showError(); }
  /* everything again, because an earlier answer may have changed what is asked */
  const steps = STEPS();
  for (let i = 0; i < steps.length; i++) { M.err = {}; steps[i].check(); if (Object.keys(M.err).length) { S.step = i; return showError(); } }
  M.sending = true; draw();
  try {
    const d = structuredClone(S.d), asked = new Set([...P.setsOf(d.niches), 'common'].flatMap(s => P.questions(s, d.facts)).concat(P.MODE, P.COVER).map(q => q.id));
    d.facts = Object.fromEntries(Object.entries(d.facts).filter(([k, v]) => P.answered(v) && (asked.has(k) || k === 'amenities' && !pt() && !online())));
    delete d.intro;
    d.team = d.team.filter(m => m?.name && m.role);
    if (!pt()) d.certs = [];
    d.certs = d.certs.filter(c => c.file);
    d.papers = Object.fromEntries(papersNeeded().map(k => [k, d.papers[k]]));
    if (online()) { d.address = ''; d.area = ''; }
    const { no } = await call({ action: 'submit', draft: S.draft, lang: S.ui, data: d });
    S.no = no; S.on = false;
  } catch (x) { console.warn('submit', x); M.err.send = x.key || 'e.net'; }
  M.sending = false;
  M.err.send ? showError() : (draw(), scrollTo({ top: 0 }), document.querySelector('.ap-done')?.focus({ preventScroll: true }));
}

/* ---------- taps ---------- */
const flip = (list, v) => list.includes(v) ? list.filter(x => x !== v) : [...list, v];
const DO = {
  kind: v => { S.d.kind = v; },
  nonprofit: () => { S.d.nonprofit = !S.d.nonprofit; },
  niche: v => { if (S.d.niches.includes(v) || S.d.niches.length < NICHES_MAX) S.d.niches = flip(S.d.niches, v); M.q = ''; },
  fact: v => {
    const at = v.lastIndexOf(':'), id = v.slice(0, at), option = v.slice(at + 1), q = P.question(id), f = S.d.facts;
    if (q.type === 'm') { f[id] = flip(f[id] || [], option); if (option === 'none') f[id] = f[id].filter(x => x === 'none'); else f[id] = f[id].filter(x => x !== 'none' || !q.options.some(o => o.id === 'none')); if (!f[id].length) delete f[id]; }
    else if (f[id] === option && !q.must) delete f[id]; else f[id] = option;
  },
  lang: v => { S.d.langs = flip(S.d.langs, v); },
  addcert: () => { S.d.certs.push({}); },
  delcert: v => { S.d.certs.splice(v, 1); },
  certlater: () => { S.d.certLater = !S.d.certLater; },
  later: v => { const p = S.d.papers[v] ||= {}; p.later = !p.later; },
  decl: v => { const x = S.d.declarations; x.items = flip(x.items, v); },
  terms: () => { S.d.declarations.terms = !S.d.declarations.terms; },
  news: () => { S.d.declarations.news = !S.d.declarations.news; },
  prev: () => { S.step--; return top(); },
  next: () => { STEPS()[S.step].check(); if (Object.keys(M.err).length) return showError(); S.on = true; S.step++; return top(); },
  send: () => send(),
  more: () => { S.on = true; S.step = STEPS().findIndex(s => s.id === 'paper'); return top(); },
  new: () => { restart(); return top(); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-ap]');
  if (!b || e.target.closest('a.link')) return;
  const { ap, v } = b.dataset;
  /* ticking one confirmation leaves the marks on the others */
  if (ap === 'decl' || ap === 'terms') delete M.err[ap === 'decl' ? 'decl.' + v : ap]; else M.err = {};
  const marks = Object.keys(M.err).length;
  if (DO[ap](v) !== undefined || ['prev', 'next', 'send', 'more', 'new'].includes(ap) || Object.keys(M.err).length > marks) return;
  draw();
  [...document.querySelectorAll(`#ap [data-ap="${ap}"], #ap-intro [data-ap="${ap}"]`)].find(x => x.dataset.v === v)?.focus({ preventScroll: true });
});
const towns = text => { const q = text.trim().toLowerCase(); if (!q) return []; const has = (x, f) => [x.he, x.en, x.ar, x.ru].some(n => n && f(n.toLowerCase())); const a = TOWNS.filter(x => has(x, n => n.startsWith(q))); return [...a, ...TOWNS.filter(x => !a.includes(x) && has(x, n => n.includes(q)))].slice(0, 7); };
document.addEventListener('input', e => {
  const el = e.target, s = el.dataset; if (!el.closest?.('#ap')) return;
  /* what was wrong is being fixed */
  const wrong = s.f || s.fact || ('town' in s ? 'city' : '');
  if (M.err[wrong]) { delete M.err[wrong]; el.removeAttribute('aria-invalid'); document.getElementById('e-' + wrong)?.remove(); }
  if (s.f) set(s.f, el.value);
  else if (s.fact) { const v = P.question(s.fact).type === 'n' ? digits(el.value) : el.value; if (v === '') delete S.d.facts[s.fact]; else S.d.facts[s.fact] = P.question(s.fact).type === 'n' ? +v : v; }
  else if ('niche' in s) { M.q = el.value; document.getElementById('ap-niches').innerHTML = nicheList(); return; }
  else if ('town' in s) {
    S.d.city = ''; const box = document.getElementById('ap-towns'), L = towns(el.value);
    box.hidden = !el.value.trim(); el.setAttribute('aria-expanded', String(!box.hidden));
    box.innerHTML = L.map(x => `<button type="button" role="option" data-town-pick="${esc(x.he)}">${esc(x[S.ui] || x.en || x.he)}</button>`).join('') || `<p>${t('city.none')}</p>`;
  }
  keep();
});
document.addEventListener('click', e => { const b = e.target.closest?.('[data-town-pick]'); if (!b) return; S.d.city = b.dataset.townPick; M.err = {}; draw(); document.querySelector('[data-f="address"]')?.focus({ preventScroll: true }); });
document.addEventListener('change', e => { if (e.target.dataset?.up) picked(e.target); });
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.matches?.('#ap input:not([type=file])')) {
    e.preventDefault();
    if ('niche' in e.target.dataset && M.q) { const n = P.search(M.q)[0]; if (n) { DO.niche(n.id); draw(); document.querySelector('[data-niche]')?.focus(); } }
    else if ('town' in e.target.dataset) document.querySelector('[data-town-pick]')?.click();
    else document.querySelector('.ap-foot .btn:last-child').click();
  }
});
/* "We got it" is shown only right after sending. Leaving the page, loading it again or pressing "join" there gives a new, empty form. */
const sent = () => S.no && !S.on;
function restart() { S = fresh(S.ui); thumbs = {}; M.err = {}; M.q = ''; keep(); }
if (sent()) restart();
addEventListener('hashchange', () => { if (sent()) { restart(); draw(); } });
addEventListener('pageshow', e => { if (e.persisted && sent()) { restart(); draw(); } });
document.addEventListener('click', e => { if (sent() && location.hash === '#apply' && e.target.closest?.('a[href="#apply"]')) { e.preventDefault(); restart(); top(); } });
window.FitdarJoin = { section: () => { follow(); return `<section class="sec" id="partners-join"><div class="wrap">${intro()}</div></section>`; }, page: () => { follow(); return page(); } };
})();
