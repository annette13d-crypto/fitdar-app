/* Partner sign-up, one step at a time. The questions themselves are in partner-form.js, shared with the app.
   Files go up as soon as they are picked (edge function partner-apply), the rest is kept in this browser until it is sent.
   A direct link can choose the language: ?lang=ar#apply */
(() => {
const P = window.FITDAR_PARTNER;
const API = 'https://rbnjexnzefwlpkawwstj.supabase.co/functions/v1/partner-apply';
const STORE = 'fitdar-partner', THUMBS = 'fitdar-partner-photos';
const LANGS = [['he', 'עברית'], ['ar', 'العربية'], ['ru', 'Русский'], ['en', 'English']];
const PHOTOS = { min: 3, max: 6 }, TEAM_MAX = 20, NICHES_MAX = 10, SERVICES_MAX = 20, CERTS_MAX = 8, FILE_MAX = 10 * 1024 * 1024;

/* key, then Hebrew|Arabic|Russian|English. # stands for a number or a name. */
const TEXT = Object.fromEntries(`
h מצטרפים בצעדים קצרים|انضموا بخطوات قصيرة|Подключение по шагам|Join in short steps
p עונים על שאלה אחרי שאלה, לפי מה שאתם מאמנים. בסוף אנחנו עוברים על הכול וחוזרים אליכם.|تجيبون سؤالًا بعد سؤال، حسب ما تدربونه. في النهاية نراجع كل شيء ونعود إليكم.|Отвечайте шаг за шагом, вопросы зависят от вашего вида спорта. Потом мы всё проверим и свяжемся с вами.|Answer one step at a time, with questions that fit what you teach. Then we review it all and get back to you.
start מתחילים: הגישו את העסק שלכם|ابدأوا الآن: قدّموا مصلحتكم|Начать: добавить свой бизнес|Start: submit your business now
goon ממשיכים מאיפה שעצרתם|تابعوا من حيث توقفتم|Продолжить с того же места|Continue where you left off
in כבר שותפים?|شركاء بالفعل؟|Уже партнёр?|Already a partner?
inb כניסה ללוח הבקרה|الدخول إلى لوحة التحكم|Войти в кабинет|Log in to your dashboard
t1 3 החודשים הראשונים בלי עמלה, כל התשלום אצלכם|أول 3 أشهر بدون عمولة، كل المبلغ لكم|Первые 3 месяца без комиссии: вся оплата ваша|No commission for the first 3 months: you keep the full amount
t2 בלי דמי מנוי ובלי התחייבות|بدون اشتراك وبدون التزام|Без абонплаты и обязательств|No subscription, no commitment
t3 אפשר לעצור ולהמשיך אחר כך|يمكن التوقف والمتابعة لاحقًا|Можно прерваться и продолжить позже|Stop any time and continue later
have כדאי להכין מראש|يُفضّل التحضير مسبقًا|Приготовьте заранее|Good to have ready
have1 תמונה שלכם ולפחות 3 תמונות מהאימונים|صورتكم وعلى الأقل 3 صور من التدريبات|Ваше фото и не меньше 3 фото с тренировок|A photo of you and at least 3 training photos
have2 תעודות אימון, אישור עוסק ואישור ביטוח|شهادات تدريب، شهادة مشتغل وشهادة تأمين|Сертификаты тренера, регистрация бизнеса и страховка|Coaching certificates, business registration and insurance
have3 שירותים, חבילות ומחירים|الخدمات والباقات والأسعار|Услуги, пакеты и цены|Services, packages and prices
next ממשיכים|متابعة|Далее|Continue
back חזרה|رجوع|Назад|Back
exit יציאה, הכול נשמר|خروج، كل شيء محفوظ|Выйти, всё сохранено|Exit, it's all saved
step שלב # מתוך #|خطوة # من #|Шаг # из #|Step # of #
opt לא חובה|اختياري|необязательно|optional
yes כן|نعم|Да|Yes
no לא|لا|Нет|No
add הוספה|إضافة|Добавить|Add
del הסרה|إزالة|Удалить|Remove
save שמירה|حفظ|Сохранить|Save
c1 מי אתם|من أنتم|О вас|About you
c2 העסק|المصلحة|Бизнес|Your business
c3 האימונים|التدريبات|Тренировки|Your training
c4 בטיחות ומסמכים|الأمان والمستندات|Безопасность и документы|Safety and papers
c5 שליחה|الإرسال|Отправка|Send
kind.h מה הכי מתאר אתכם?|ما الذي يصفكم أكثر؟|Что вам больше подходит?|What describes you best?
kind.p השאלות הבאות תלויות בבחירה הזו.|الأسئلة التالية تعتمد على هذا الاختيار.|От этого зависят следующие вопросы.|The next questions depend on this.
nonprofit אנחנו עמותה או מלכ״ר|نحن جمعية أو مؤسسة غير ربحية|Мы некоммерческая организация|We are a nonprofit organisation
nonprofit.p עמותות ומלכ״רים לא משלמים לנו עמלה. נבקש אישור רשמי.|الجمعيات والمؤسسات غير الربحية لا تدفع لنا عمولة. سنطلب شهادة رسمية.|С некоммерческих организаций мы не берём комиссию. Попросим подтверждающий документ.|Nonprofits pay us no commission. We'll ask for an official document.
niche.pt באיזה תחום מאמנים?|بأي مجال تدربون؟|Что вы тренируете?|What do you coach?
niche.h מה מתאמנים אצלכם?|على ماذا يتدربون عندكم؟|Чем у вас занимаются?|What do people train in with you?
niche.p בחרו עד 10. נשאל רק את מה שקשור לתחום שלכם.|اختاروا حتى 10. سنسأل فقط ما يتعلق بمجالكم.|Выберите до 10. Спросим только то, что относится к вашему виду спорта.|Choose up to 10. We'll only ask what fits your field.
niche.s חיפוש: פאדל, יוגה, טריאתלון…|بحث: بادل، يوغا، ترياتلون…|Поиск: падел, йога, триатлон…|Search: padel, yoga, triathlon…
niche.none לא מצאנו. בחרו "משהו אחר" ונשאל מה זה.|لم نجد. اختاروا "شيء آخر" وسنسأل ما هو.|Не нашли. Выберите «Другое», и мы спросим.|Not found. Choose "Something else" and we'll ask.
you.pt נעים להכיר|تشرفنا بمعرفتكم|Познакомимся|Nice to meet you
you.h מי מנהל/ת את העסק?|من يدير المصلحة؟|Кто руководит бизнесом?|Who runs the business?
you.p כך נדע עם מי אנחנו מדברים.|هكذا نعرف مع من نتحدث.|Чтобы мы знали, с кем говорим.|So we know who we're talking to.
first שם פרטי|الاسم الشخصي|Имя|First name
last שם משפחה|اسم العائلة|Фамилия|Last name
role תפקיד|الوظيفة|Должность|Role
role.x בעלים, מנהל/ת, מאמן/ת ראשי/ת|صاحب/ة المصلحة، مدير/ة، مدرب/ة رئيسي/ة|Владелец, управляющий, главный тренер|Owner, manager, head coach
phone טלפון נייד|رقم الجوال|Мобильный телефон|Mobile number
email מייל עסקי|بريد إلكتروني للعمل|Рабочий email|Business email
about.pt כמה מילים עליכם|بضع كلمات عنكم|Пара слов о себе|A few words about you
about.x ניסיון, גישה, ולמי אתם עוזרים. לפחות 20 תווים.|الخبرة، الأسلوب، ومن تساعدون. على الأقل 20 حرفًا.|Опыт, подход и кому вы помогаете. Не меньше 20 знаков.|Experience, approach and who you help. At least 20 characters.
photo תמונת פרופיל|صورة شخصية|Фото профиля|Profile photo
photo.p פנים ברורות, בלי משקפי שמש|وجه واضح، بدون نظارات شمسية|Лицо хорошо видно, без тёмных очков|A clear face, no sunglasses
pick בחירת תמונה|اختيار صورة|Выбрать фото|Choose a photo
pickfile צילום או PDF|صورة أو PDF|Фото или PDF|Photo or PDF
up מעלים…|جارٍ الرفع…|Загружаем…|Uploading…
sent הקובץ התקבל|تم استلام الملف|Файл получен|File received
cert.h התעודות שלכם|شهاداتكم|Ваши сертификаты|Your certificates
cert.p התעודה מראה שמותר לכם לאמן, והיא מה שבונה אמון. רק הצוות שלנו רואה אותה, עד שתבחרו אחרת.|الشهادة تثبت أنه يحق لكم التدريب وتبني الثقة. فقط طاقمنا يراها، إلا إذا اخترتم غير ذلك.|Сертификат показывает, что вы вправе тренировать, и вызывает доверие. Его видит только наша команда, пока вы не решите иначе.|A certificate shows you're qualified and builds trust. Only our team sees it unless you choose otherwise.
cert.n שם התעודה|اسم الشهادة|Название сертификата|Certificate name
cert.nx למשל: מדריך/ת חדר כושר|مثلًا: مرشد/ة نادي لياقة|Например: инструктор тренажёрного зала|For example: certified gym instructor
cert.by מי הנפיק ומתי|من أصدرها ومتى|Кто выдал и когда|Issued by, and when
cert.byx למשל: מכון וינגייט, 2021|مثلًا: معهد وينجيت، 2021|Например: Институт Вингейт, 2021|For example: Wingate Institute, 2021
cert.add הוספת תעודה|إضافة شهادة|Добавить сертификат|Add a certificate
biz.h פרטי העסק|تفاصيل المصلحة|О бизнесе|About the business
biz.p המספר משמש אותנו לאימות ולא מופיע בעמוד.|نستخدم الرقم للتحقق ولا يظهر في الصفحة.|Номер нужен нам для проверки, на странице его не видно.|We use the number for verification. It never appears on your page.
biz.n שם העסק|اسم المصلحة|Название бизнеса|Business name
biz.nx מאמנים לבד? אפשר לכתוב את השם שלכם|تدرّبون لوحدكم؟ يمكن كتابة اسمكم|Работаете сами? Можно указать своё имя|On your own? You can write your name
biz.reg מספר עוסק, חברה או עמותה|رقم مشتغل أو شركة أو جمعية|Номер бизнеса, компании или НКО|Business, company or nonprofit number
biz.years כמה שנים אתם פעילים?|منذ كم سنة تعملون؟|Сколько лет работаете?|Years in business
biz.yearspt כמה שנים אתם מאמנים?|منذ كم سنة تدربون؟|Сколько лет тренируете?|Years coaching
biz.web אתר או אינסטגרם|موقع أو إنستغرام|Сайт или Instagram|Website or Instagram
biz.about על העסק|عن المصلحة|О бизнесе|About the business
place.h איפה ומתי מתאמנים?|أين ومتى التدريب؟|Где и когда проходят тренировки?|Where and when do people train?
place.p כך מתאמנים ימצאו אתכם במקום ובזמן שמתאימים להם.|هكذا يجدكم المتدربون في المكان والوقت المناسبين لهم.|Так люди найдут вас там и тогда, когда им удобно.|So people find you at a place and time that suit them.
city עיר או יישוב|المدينة أو البلدة|Город|City or town
city.x מתחילים להקליד ובוחרים מהרשימה|ابدأوا الكتابة واختاروا من القائمة|Начните вводить и выберите из списка|Start typing and choose from the list
city.none לא מצאנו. נסו כתיב אחר.|لم نجد. جرّبوا كتابة أخرى.|Не нашли. Попробуйте иначе.|Not found. Try another spelling.
addr רחוב ומספר|الشارع والرقم|Улица и дом|Street and number
addr.pt המקום הקבוע או נקודת המפגש|المكان الثابت أو نقطة اللقاء|Постоянное место или точка встречи|Your regular place or meeting point
addr.ptx למשל: חוף דדו, חיפה|مثلًا: شاطئ دادو، حيفا|Например: пляж Дадо, Хайфа|For example: Dado Beach, Haifa
area לאן עוד אתם מגיעים?|إلى أين تصلون أيضًا؟|Куда ещё приезжаете?|Where else do you travel to?
team.h כמה אנשים בצוות?|كم شخصًا في الطاقم؟|Сколько человек в команде?|How many people are on your team?
team.p לכל אחד פרופיל משלו, עם תעודה למי שמאמן.|لكل شخص ملف خاص به، مع شهادة لمن يدرب.|У каждого свой профиль, у тренеров ещё сертификат.|Everyone gets a profile, and coaches need a certificate.
team.n פרופיל #|ملف #|Профиль #|Profile #
team.todo ללחוץ ולמלא|اضغطوا للتعبئة|Нажмите, чтобы заполнить|Tap to fill in
team.skip אפשר להמשיך ולהשלים את הפרופילים אחר כך. העמוד יעלה אחרי שכולם מולאו.|يمكنكم المتابعة وإكمال الملفات لاحقًا. تُنشر الصفحة بعد تعبئة الجميع.|Можно продолжить и заполнить профили позже. Страница выйдет, когда все будут готовы.|You can continue and finish the profiles later. The page goes live once they are all filled in.
team.role מה התפקיד?|ما الوظيفة؟|Роль|Role
team.rolex למשל: מאמנת יוגה, מנהל משמרת|مثلًا: مدربة يوغا، مدير وردية|Например: тренер по йоге, администратор|For example: yoga teacher, shift manager
team.about כמה מילים|بضع كلمات|Пара слов|A few words
team.coach מאמן/ת מתאמנים|يدرب/تدرب المتدربين|Проводит тренировки|Coaches clients
team.cert תעודת אימון|شهادة تدريب|Сертификат тренера|Coaching certificate
svc.h שירותים, חבילות ומחירים|الخدمات والباقات والأسعار|Услуги, пакеты и цены|Services, packages and prices
svc.p הוסיפו לפחות אחד. אפשר לשנות אחר כך.|أضيفوا واحدًا على الأقل. يمكن التغيير لاحقًا.|Добавьте хотя бы одну. Потом можно изменить.|Add at least one. You can change them later.
svc.add הוספת שירות או חבילה|إضافة خدمة أو باقة|Добавить услугу или пакет|Add a service or package
svc.k סוג|النوع|Тип|Type
svc.session אימון בודד|تدريب واحد|Разовое занятие|Single session
svc.pass כרטיסייה|باقة تدريبات|Пакет занятий|Pack of sessions
svc.membership מנוי חודשי|اشتراك شهري|Месячный абонемент|Monthly membership
svc.course קורס|دورة|Курс|Course
svc.online ליווי אונליין|مرافقة أونلاين|Онлайн-ведение|Online coaching
svc.n איך קוראים לזה?|ما الاسم؟|Название|What is it called?
svc.nx למשל: אימון אישי, 60 דקות|مثلًا: تدريب شخصي، 60 دقيقة|Например: личная тренировка, 60 минут|For example: personal session, 60 minutes
svc.price מחיר בש״ח|السعر بالشيكل|Цена в шекелях|Price in ₪
svc.pricem מחיר לחודש בש״ח|السعر للشهر بالشيكل|Цена в месяц, ₪|Price per month in ₪
svc.min כמה דקות?|كم دقيقة؟|Сколько минут?|How many minutes?
svc.count כמה אימונים?|كم تدريبًا؟|Сколько занятий?|How many sessions?
svc.months בתוקף כמה חודשים?|صالحة لكم شهر؟|Срок, месяцев|Valid for how many months?
svc.max כמה משתתפים לכל היותר?|كم مشاركًا كحد أقصى؟|Сколько участников максимум?|Most participants
svc.about מה כלול?|ماذا يشمل؟|Что входит?|What's included?
q.p כך מתאמנים יודעים שזה בדיוק בשבילם.|هكذا يعرف المتدربون أن هذا يناسبهم تمامًا.|Так люди поймут, что это именно для них.|This is how people know it's right for them.
inside.h מה יש במקום?|ماذا يوجد في المكان؟|Что есть на месте?|What's at your place?
inside.p סמנו כל מה שמתאמן/ת ימצאו אצלכם.|اختاروا كل ما سيجده المتدربون عندكم.|Отметьте всё, что найдут у вас клиенты.|Tick everything people will find there.
time.h באילו שפות אתם מדברים עם מתאמנים?|بأي لغات تتحدثون مع المتدربين؟|На каких языках вы говорите с клиентами?|Which languages do you speak with clients?
time.p נציע אתכם למתאמנים שמדברים את השפות שלכם.|سنقترحكم على متدربين يتكلمون لغاتكم.|Мы предложим вас тем, кто говорит на ваших языках.|We'll suggest you to people who speak your languages.
time.o מתי מתאמנים אצלכם?|متى التدريب عندكم؟|Когда проходят тренировки?|When do people train with you?
time.on מתי אתם זמינים אונליין?|متى أنتم متاحون أونلاين؟|Когда вы доступны онлайн?|When are you available online?
time.p2 הפעילו את הימים שבהם אתם מאמנים ובחרו שעות.|فعّلوا الأيام التي تدرّبون فيها واختاروا الساعات.|Включите дни, когда вы тренируете, и выберите часы.|Switch on the days you coach and choose the hours.
time.later אפשר להשלים אחר כך|يمكن الإكمال لاحقًا|Можно заполнить позже|You can add these later
closed סגור|مغلق|Закрыто|Closed
pics.h תמונות מהאימונים|صور من التدريبات|Фото с тренировок|Training photos
pics.p לפחות 3, עד 6. הראשונה היא התמונה הראשית. רק תמונות שלכם, באישור מי שמופיע בהן.|على الأقل 3 وحتى 6. الأولى هي الصورة الرئيسية. فقط صوركم، بموافقة من يظهر فيها.|От 3 до 6. Первая будет главной. Только ваши фото, с согласия людей на них.|3 to 6. The first is the main one. Only your own photos, with permission from people in them.
main ראשית|الرئيسية|Главная|Main
cover.h ביטוח וכללים|التأمين والقواعد|Страховка и правила|Insurance and rules
cover.p מתאמנים רוצים לדעת אם הם מבוטחים, עוד לפני שהם מגיעים.|المتدربون يريدون أن يعرفوا إن كانوا مؤمّنين قبل أن يصلوا.|Люди хотят знать, застрахованы ли они, ещё до визита.|People want to know whether they're insured before they come.
rules כללים שחשוב לכם שנדע|قواعد مهم لكم أن نعرفها|Важные для вас правила|Rules you want people to know
rules.x איחורים, הקפאת מנוי, לבוש, הבאת ילדים, כל מה שמיוחד אצלכם|التأخير، تجميد الاشتراك، اللباس، إحضار الأطفال، كل ما هو خاص بكم|Опоздания, заморозка абонемента, одежда, дети, всё особенное|Lateness, freezing a membership, dress code, bringing children, anything special
paper.h המסמכים של העסק|مستندات المصلحة|Документы бизнеса|Your business papers
paper.p רק הצוות שלנו רואה אותם. הם נשמרים בתיקייה פרטית.|فقط طاقمنا يراها. تُحفظ في مجلد خاص.|Их видит только наша команда, они хранятся в закрытой папке.|Only our team sees them. They are kept in a private folder.
paper.later אין לי כרגע, אשלח אחר כך|ليست لدي الآن، سأرسلها لاحقًا|Сейчас нет, пришлю позже|I don't have it now, I'll send it later
decl.h האישורים שלכם|إقراراتكم|Ваши подтверждения|Your confirmations
decl.read לקריאה:|للقراءة:|Прочитать:|Read:
decl.p אלה מגינים עליכם, על המתאמנים ועלינו. קראו ואשרו כל אחד.|هذه تحميكم وتحمي المتدربين وتحمينا. اقرأوا ووافقوا على كل بند.|Это защищает вас, клиентов и нас. Прочитайте и подтвердите каждый пункт.|These protect you, your clients and us. Read and confirm each one.
decl.terms1 קראתי ואני מסכים/ה ל|قرأت وأوافق على |Я прочитал(а) и принимаю |I have read and agree to the 
decl.terms2 תנאי השותפים|شروط الشركاء|условия для партнёров|partner terms
decl.terms3 ול| و| и |and the 
decl.terms4 מדיניות הפרטיות|سياسة الخصوصية|политику конфиденциальности|privacy policy
decl.news אשמח לקבל מ-Fitdar טיפים ועדכונים לעסקים|أرغب بتلقي نصائح وتحديثات للمصالح من Fitdar|Хочу получать от Fitdar советы и новости для бизнеса|Send me tips and news for businesses from Fitdar
decl.sign חתימה: השם המלא שלכם|التوقيع: اسمكم الكامل|Подпись: ваше полное имя|Signature: your full name
decl.note השם והמועד נשמרים כחתימה.|يُحفظ الاسم والوقت كتوقيع.|Имя и время сохраняются как подпись.|Your name and the time are saved as your signature.
end.h עוד מבט אחד, ושולחים|نظرة أخيرة ثم نرسل|Проверьте и отправляйте|One last look, then send
end.p אפשר ללחוץ על כל חלק כדי לתקן. הבדיקה אורכת כ-48 שעות עסקים.|يمكن الضغط على كل قسم للتعديل. تستغرق المراجعة حوالي 48 ساعة عمل.|Нажмите на раздел, чтобы исправить. Проверка занимает около 48 рабочих часов.|Tap any part to change it. The review takes about 48 business hours.
ok.miss לפני שהעמוד עולה עוד חסר:|قبل نشر الصفحة ما زال ينقص:|До публикации ещё не хватает:|Before the page goes live we still need:
end.miss אפשר לשלוח כבר עכשיו. לפני שהעמוד עולה יחסר:|يمكن الإرسال الآن. قبل نشر الصفحة سينقص:|Можно отправить сейчас. До публикации не хватает:|You can send it now. Before the page goes live we'll still need:
send שליחה לבדיקה|إرسال للمراجعة|Отправить на проверку|Send for review
sending שולחים…|جارٍ الإرسال…|Отправляем…|Sending…
ok.h קיבלנו, תודה!|استلمنا، شكرًا!|Получили, спасибо!|We got it, thank you!
ok.no מספר הבקשה שלכם|رقم طلبكم|Номер вашей заявки|Your submission number
ok.1 אנחנו עוברים על הפרטים והמסמכים. הבדיקה אורכת כ-48 שעות עסקים.|نراجع التفاصيل والمستندات. تستغرق المراجعة حوالي 48 ساعة عمل.|Мы проверяем данные и документы. Проверка занимает около 48 рабочих часов.|We review your details and papers. The review takes about 48 business hours.
ok.2 אם משהו חסר, נכתוב לכם במייל או נתקשר לנייד.|إذا نقص شيء، نكتب لكم بالبريد أو نتصل بالجوال.|Если чего-то не хватает, напишем на email или позвоним.|If anything is missing, we'll email you or call your mobile.
ok.3 3 החודשים בלי עמלה מתחילים רק אחרי שהעמוד אושר ועלה לאפליקציה, לא מיום השליחה.|تبدأ الأشهر الثلاثة بدون عمولة فقط بعد الموافقة على الصفحة وظهورها في التطبيق، وليس من يوم الإرسال.|3 месяца без комиссии начнутся только после того, как страницу одобрят и она появится в приложении, а не со дня отправки.|Your 3 months without commission start only once your page is approved and live in the app, not on the day you send it.
ok.more השלמת מה שחסר|إكمال ما ينقص|Дополнить|Add what's missing
ok.new הגשת עסק נוסף|تقديم مصلحة أخرى|Добавить другой бизнес|Submit another business
privacy הפרטים משמשים את Fitdar לבדיקה, ליצירת קשר ולבניית העמוד שלכם. אין חובה חוקית למסור אותם, אבל בלעדיהם לא נוכל לצרף אתכם.|تستخدم Fitdar التفاصيل للمراجعة والتواصل وبناء صفحتكم. لا يوجد واجب قانوني لتقديمها، لكن بدونها لا يمكننا ضمّكم.|Fitdar использует данные для проверки, связи и создания вашей страницы. По закону вы не обязаны их давать, но без них мы не сможем вас подключить.|Fitdar uses these details to review, contact you and build your page. You aren't legally required to give them, but we can't add you without them.
e.must צריך לענות כדי להמשיך|يجب الإجابة للمتابعة|Ответьте, чтобы продолжить|Please answer this to continue
e.kind בחרו אחת מהאפשרויות|اختاروا أحد الخيارات|Выберите один вариант|Choose one of the options
e.niche בחרו לפחות תחום אחד|اختاروا مجالًا واحدًا على الأقل|Выберите хотя бы одно направление|Choose at least one
e.phone נא לכתוב מספר נייד ישראלי מלא, למשל 050-1234567|الرجاء كتابة رقم جوال كامل، مثلًا 050-1234567|Введите полный мобильный номер, например 050-1234567|Please enter a full Israeli mobile number, for example 050-1234567
e.email נא לכתוב כתובת מייל תקינה|الرجاء كتابة بريد إلكتروني صحيح|Введите правильный email|Please enter a valid email address
e.about נא לכתוב לפחות 20 תווים|الرجاء كتابة 20 حرفًا على الأقل|Напишите не меньше 20 знаков|Please write at least 20 characters
e.photo נא להוסיף תמונה|الرجاء إضافة صورة|Добавьте фото|Please add a photo
e.cert צריך לפחות תעודה אחת, עם שם וקובץ|يلزم شهادة واحدة على الأقل، مع اسم وملف|Нужен хотя бы один сертификат с названием и файлом|At least one certificate is needed, with a name and a file
e.reg המספר לא תקין. בדקו שוב את 9 הספרות|الرقم غير صحيح. تحققوا من الأرقام التسعة|Номер неверный. Проверьте 9 цифр|That number isn't valid. Check the 9 digits
e.city בחרו עיר מהרשימה|اختاروا مدينة من القائمة|Выберите город из списка|Choose a city from the list
e.svc הוסיפו לפחות שירות אחד עם מחיר|أضيفوا خدمة واحدة على الأقل مع سعر|Добавьте хотя бы одну услугу с ценой|Add at least one service with a price
intro.t כמה עולה שיחת היכרות אצלכם? בש״ח|كم سعر مكالمة التعارف عندكم؟ بالشيكل|Сколько стоит ознакомительный звонок? В шекелях|How much is your intro call? In ₪
intro.p לפני שמתחילים אימונים אישיים או ליווי אונליין, תמיד מדברים פעם אחת כדי להכיר. אתם קובעים את המחיר, ואפשר גם 0, בחינם.|قبل بدء التدريب الشخصي أو المرافقة أونلاين، تتحدثون دائمًا مرة واحدة للتعارف. أنتم تحددون السعر، ويمكن أيضًا 0، مجانًا.|Перед персональными тренировками или онлайн-ведением вы всегда один раз созваниваетесь, чтобы познакомиться. Цену назначаете вы, можно и 0, бесплатно.|Before one-on-one training or online coaching, you always have one call to get to know each other. You set the price, and it can also be 0, free.
intro.s שיחת היכרות|مكالمة تعارف|Ознакомительный звонок|Intro call
e.intro נא לכתוב מחיר לשיחה, או 0 אם היא בחינם|الرجاء كتابة سعر المكالمة، أو 0 إذا كانت مجانية|Укажите цену звонка или 0, если он бесплатный|Please enter a price for the call, or 0 if it's free
e.item נא למלא שם ומחיר|الرجاء تعبئة الاسم والسعر|Укажите название и цену|Please fill in a name and a price
e.member נא למלא שם פרטי, שם משפחה ותפקיד|الرجاء تعبئة الاسم الشخصي واسم العائلة والوظيفة|Укажите имя, фамилию и роль|Please fill in a first name, last name and role
e.lang בחרו לפחות שפה אחת|اختاروا لغة واحدة على الأقل|Выберите хотя бы один язык|Choose at least one language
e.pics צריך לפחות 3 תמונות|يلزم 3 صور على الأقل|Нужно не меньше 3 фото|At least 3 photos are needed
e.paper צרפו קובץ, או סמנו שתשלחו אחר כך|أرفقوا ملفًا أو حددوا أنكم سترسلونه لاحقًا|Добавьте файл или отметьте, что пришлёте позже|Add a file, or tick that you'll send it later
e.tick הסעיף הזה עוד לא סומן. לחצו עליו כדי לאשר|هذا البند لم يُحدَّد بعد. اضغطوا عليه للموافقة|Этот пункт ещё не отмечен. Нажмите, чтобы подтвердить|This one is not ticked yet. Tap it to confirm
e.sign כתבו את השם שלכם כחתימה|اكتبوا اسمكم كتوقيع|Напишите своё имя как подпись|Write your name as your signature
e.hours בחרו לפחות יום אחד|اختاروا يومًا واحدًا على الأقل|Выберите хотя бы один день|Choose at least one day
e.file הקובץ לא נפתח. נסו תמונה או PDF עד 10 מ״ב|لم يُفتح الملف. جرّبوا صورة أو PDF حتى 10 ميغابايت|Файл не открылся. Нужны фото или PDF до 10 МБ|The file didn't open. Try a photo or a PDF up to 10 MB
e.net החיבור נפל. מה שמילאתם שמור, נסו שוב|انقطع الاتصال. ما عبّأتموه محفوظ، حاولوا مجددًا|Нет связи. Всё сохранено, попробуйте ещё раз|The connection dropped. Your answers are saved, please try again
e.many יותר מדי ניסיונות. נסו שוב בעוד שעה|محاولات كثيرة. حاولوا بعد ساعة|Слишком много попыток. Попробуйте через час|Too many tries. Please try again in an hour
e.closed הבקשה הזו כבר טופלה. לשינויים כתבו לנו|تمت معالجة هذا الطلب. للتغييرات اكتبوا لنا|Заявка уже обработана. Для изменений напишите нам|This submission was already handled. Write to us for changes
e.busy רגע, קובץ עוד עולה|لحظة، الملف ما زال يُرفع|Подождите, файл загружается|One moment, a file is still uploading`
  .trim().split('\n').map(line => { const at = line.indexOf(' '); return [line.slice(0, at), line.slice(at + 1).split('|')]; }));
const DAYS = { he: ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'], ar: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'], ru: ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] };
const LINE = {
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>', plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', cam: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  doc: '<path d="M7 3h7l4 4v14H7zM14 3v4h4"/>', search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', pen: '<path d="M5 19l1-4L16 5l3 3L9 18z"/>', lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  pt: '<circle cx="12" cy="7" r="3.5"/><path d="M5 20c0-4 3-6.5 7-6.5s7 2.500 7 6.500"/>', group: '<circle cx="8.500" cy="8" r="3"/><circle cx="16.500" cy="9" r="2.500"/><path d="M3 19c0-3.500 2.500-5.500 5.500-5.500S14 15.500 14 19M15 14c3.500-.5 6 1.500 6 5"/>',
  gym: '<path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"/>', studio: '<path d="M4 20V9l8-5 8 5v11zM10 20v-6h4v6"/>', center: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M12 5v14M3 10h4v4H3M21 10h-4v4h4"/>'
};
const ic = name => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${LINE[name]}</svg>`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

/* ---------- what is remembered ---------- */
const asked = new URLSearchParams(location.search).get('lang');
const blank = ui => ({ kind: '', nonprofit: false, niches: [], owner: {}, team: [], teamSize: 0, certs: [{}], services: [], facts: {}, langs: [ui], hours: Array(7).fill(null), photos: [], papers: {}, rules: '', declarations: { items: [] } });
const fresh = ui => ({ draft: crypto.randomUUID(), ui, step: 0, on: false, no: 0, d: blank(ui) });
const read = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
let S = read(STORE), thumbs = read(THUMBS) || {};
/* a form started before the name had two boxes */
if (S?.d?.owner?.name && S.d.owner.first === undefined) Object.assign(S.d.owner, P.nameParts(S.d.owner.name));
if (!S || !S.draft || !S.d) S = fresh(P && LANGS.some(l => l[0] === asked) ? asked : 'he');
else if (LANGS.some(l => l[0] === asked)) S.ui = asked;
const M = { err: {}, busy: 0, item: null, q: '', sending: false }; // of this moment only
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
/* `path` is where in S.d it is saved, or i.… for the window that is open */
const val = path => path.startsWith('i.') ? M.item.v[path.slice(2)] : get(path);
const field = (path, label, { opt, hint = '', attrs = '', ltr, area } = {}) => {
  const common = `data-f="${path}" ${attrs} ${hint ? `placeholder="${esc(hint)}"` : ''} ${ltr ? 'dir="ltr"' : ''} ${M.err[path] ? `aria-invalid="true" aria-describedby="e-${path}"` : ''}`;
  return `<label><span>${label}${opt ? ` <small>(${t('opt')})</small>` : ''}</span>${area ? `<textarea rows="4" ${common}>${esc(val(path))}</textarea>` : `<input ${common} value="${esc(val(path))}">`}${error(path)}</label>`;
};
const chip = (act, value, text, on) => `<button type="button" class="chip ${on ? 'on' : ''}" aria-pressed="${!!on}" data-ap="${act}" data-v="${value}">${text}</button>`;
const tickRow = (act, value, on, text, wrong) => `<button type="button" class="ap-tick ${on ? 'on' : ''} ${wrong ? 'bad' : ''}" role="checkbox" aria-checked="${!!on}" data-ap="${act}" data-v="${value}"><i>${ic('check')}</i><span>${text}</span></button>`;
const drop = (to, { file, round, label, sub = '', pdf } = {}) => `<label class="ap-drop ${round ? 'round' : ''} ${file ? 'has' : ''}">${file && thumbs[file] ? `<img src="${thumbs[file]}" alt="">` : `<i>${ic(file ? 'check' : pdf ? 'doc' : 'cam')}</i>`}<span><b>${M.up === to ? t('up') : file ? t('sent') : label}</b>${sub ? `<small>${sub}</small>` : ''}</span><input type="file" accept="image/*${pdf ? ',application/pdf' : ''}" data-up="${to}" ${M.busy ? 'disabled' : ''}></label>`;

function question(q) {
  const value = S.d.facts[q.id], must = q.must ? '' : ` <small>(${t('opt')})</small>`;
  if (q.options.length) return `<fieldset class="ap-q" id="q-${q.id}"><legend>${say(q.t)}${must}</legend><div class="chips">${q.options.map(o => chip('fact', `${q.id}:${o.id}`, say(o.t), q.type === 'm' ? (value || []).includes(o.id) : value === o.id)).join('')}</div>${error(q.id)}</fieldset>`;
  return `<label class="ap-q" id="q-${q.id}"><span>${say(q.t)}${must}</span><input data-fact="${q.id}" ${q.type === 'n' ? 'inputmode="numeric" maxlength="4" class="ap-num"' : 'maxlength="160"'} value="${esc(value)}">${error(q.id)}</label>`;
}
const TIMES = Array.from({ length: 48 }, (_, i) => `${String(i >> 1).padStart(2, '0')}:${i % 2 ? '30' : '00'}`).concat('23:59');
const clock = (day, end) => `<select data-hour="${day}:${end}" aria-label="${DAYS[S.ui][day]}">${TIMES.map(x => `<option ${S.d.hours[day][end] === x ? 'selected' : ''}>${x}</option>`).join('')}</select>`;
const checkQuestions = list => { for (const q of list) if (q.must && !P.answered(S.d.facts[q.id])) M.err[q.id] = 'e.must'; };

const hours = () => `<fieldset class="ap-q"><legend>${online() ? `${t('time.on')} <small>(${t('time.later')})</small>` : t('time.o')}</legend><p class="note">${t('time.p2')}</p><div class="ap-hours">${S.d.hours.map((h, i) => `<div><button type="button" class="ap-sw ${h ? 'on' : ''}" role="switch" aria-checked="${!!h}" aria-label="${DAYS[S.ui][i]}" data-ap="day" data-v="${i}"></button><span>${DAYS[S.ui][i]}</span>${h ? `<span class="ap-times" dir="ltr">${clock(i, 0)}<i>–</i>${clock(i, 1)}</span>` : `<small>${t('closed')}</small>`}</div>`).join('')}</div>${error('hours')}</fieldset>`;

/* ---------- the steps: chapter, title, when, body, check ---------- */
const pt = () => S.d.kind === 'pt';
const papersNeeded = () => [...P.PAPERS_OF[S.d.kind] || [], ...(S.d.nonprofit ? ['nonprofit'] : [])];
/* one name, two boxes, both needed */
const nameBoxes = (at, auto = '') => `<div class="row2">${field(at + '.first', t('first'), { attrs: `${auto && 'autocomplete="given-name"'} maxlength="40"` })}${field(at + '.last', t('last'), { attrs: `${auto && 'autocomplete="family-name"'} maxlength="40"` })}</div>`;
const fullName = x => [x.first, x.last].map(n => (n || '').trim()).filter(Boolean).join(' ');
const online = () => P.isOnline(S.d.facts);
const memberDone = m => m?.name && m?.role;
const cityName = he => { const x = TOWNS.find(x => x.he === he); return x ? x[S.ui] || x.en || x.he : he || ''; };
/* one-on-one training starts with an intro call at the coach's price: always for a personal trainer, otherwise by what is sold (facts 'intro.price', 0 is free) */
const needsIntro = () => pt() || S.d.services.some(s => s.kind === 'online' || s.max === 1);
const introPrice = () => { const n = digits(S.d.intro); return n !== '' && Number(n) <= 10000 ? Math.round(Number(n)) : null; };
const price = s => `${Number(s.price).toLocaleString('en-US')} ₪`;
function STEPS() {
  const d = S.d;
  return [
    { id: 'kind', c: 1, h: 'kind.h', p: 'kind.p',
      body: () => `<div class="ap-kinds">${P.KINDS.map(k => `<button type="button" class="ap-kind ${d.kind === k.id ? 'on' : ''}" aria-pressed="${d.kind === k.id}" data-ap="kind" data-v="${k.id}"><i>${ic(k.id)}</i><span><b>${say(k.t)}</b><small>${say(P.KIND_SUB[k.id])}</small></span></button>`).join('')}</div>${error('kind')}
        ${tickRow('nonprofit', 1, d.nonprofit, `<b>${t('nonprofit')}</b><small>${t('nonprofit.p')}</small>`)}<p class="note">${ic('lock')} ${t('privacy')}</p>`,
      check: () => { if (!d.kind) M.err.kind = 'e.kind'; } },
    { id: 'niche', c: 1, h: pt() ? 'niche.pt' : 'niche.h', p: 'niche.p',
      body: () => `${d.niches.length ? `<div class="chips ap-picked">${d.niches.map(id => `<button type="button" class="chip on" data-ap="niche" data-v="${id}" aria-label="${t('del')}: ${say(P.niche(id).t)}">${say(P.niche(id).t)}${ic('x')}</button>`).join('')}</div>` : ''}
        <div class="ap-search">${ic('search')}<input data-niche role="combobox" aria-expanded="true" aria-controls="ap-niches" autocomplete="off" placeholder="${t('niche.s')}" value="${esc(M.q)}" aria-label="${t('niche.s')}"></div>
        <div class="ap-list" id="ap-niches" role="listbox" aria-multiselectable="true">${nicheList()}</div>${error('niche')}`,
      check: () => { if (!d.niches.length) M.err.niche = 'e.niche'; } },
    { id: 'you', c: 1, h: pt() ? 'you.pt' : 'you.h', p: 'you.p',
      body: () => `${drop('owner.photo', { file: d.owner.photo, round: true, label: t('photo'), sub: t('photo.p') })}${error('owner.photo')}
        ${nameBoxes('owner', true)}${pt() ? '' : field('owner.role', t('role'), { hint: t('role.x'), attrs: 'maxlength="60"' })}
        <div class="row2">${field('phone', t('phone'), { ltr: true, attrs: 'type="tel" inputmode="tel" autocomplete="tel" maxlength="20"' })}${field('email', t('email'), { ltr: true, attrs: 'type="email" inputmode="email" autocomplete="email" maxlength="200"' })}</div>
        ${field('owner.about', t('about.pt'), { area: true, hint: t('about.x'), opt: !pt(), attrs: 'maxlength="800"' })}`,
      check: () => {
        const o = d.owner;
        for (const k of ['first', 'last']) if (!(o[k] || '').trim()) M.err['owner.' + k] = 'e.must';
        o.name = fullName(o);
        if (!pt() && !(o.role || '').trim()) M.err['owner.role'] = 'e.must';
        d.phone = mobile(d.phone); if (!/^05\d{8}$/.test(d.phone)) M.err.phone = 'e.phone';
        d.email = (d.email || '').trim(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) M.err.email = 'e.email';
        if (pt() && (o.about || '').trim().length < 20) M.err['owner.about'] = 'e.about';
        if (pt() && !o.photo) M.err['owner.photo'] = 'e.photo';
      } },
    pt() && { id: 'cert', c: 1, h: 'cert.h', p: 'cert.p',
      body: () => `${d.certs.map((c, i) => `<div class="ap-card">${d.certs.length > 1 ? `<button type="button" class="ap-x" data-ap="delcert" data-v="${i}" aria-label="${t('del')}">${ic('x')}</button>` : ''}<div class="row2">${field(`certs.${i}.name`, t('cert.n'), { hint: t('cert.nx'), attrs: 'maxlength="100"' })}${field(`certs.${i}.by`, t('cert.by'), { hint: t('cert.byx'), opt: true, attrs: 'maxlength="100"' })}</div>${drop(`certs.${i}.file`, { file: c.file, pdf: true, label: t('pickfile') })}</div>`).join('')}${error('certs')}
        ${d.certs.length < CERTS_MAX ? `<button type="button" class="btn ghost" data-ap="addcert">${ic('plus')}${t('cert.add')}</button>` : ''}`,
      check: () => { d.certs = d.certs.filter((c, i) => c.name || c.by || c.file || !i); if (d.certs.some(c => !(c.name || '').trim() || !c.file)) M.err.certs = 'e.cert'; } },
    { id: 'biz', c: 2, h: 'biz.h', p: 'biz.p',
      body: () => `${field('name', t('biz.n'), { hint: pt() ? t('biz.nx') : '', attrs: 'autocomplete="organization" maxlength="100"' })}
        <div class="row2">${field('reg', t('biz.reg'), { ltr: true, attrs: 'inputmode="numeric" maxlength="12"' })}${field('years', pt() ? t('biz.yearspt') : t('biz.years'), { attrs: 'inputmode="numeric" maxlength="2"' })}</div>
        ${field('web', t('biz.web'), { opt: true, ltr: true, attrs: 'maxlength="200"' })}
        ${pt() ? '' : field('about', t('biz.about'), { area: true, hint: t('about.x'), attrs: 'maxlength="1000"' })}`,
      check: () => {
        if (!(d.name || '').trim()) M.err.name = 'e.must';
        d.reg = digits(d.reg).replace(/\D/g, ''); if (!P.validId(d.reg)) M.err.reg = 'e.reg';
        d.years = digits(d.years); if (d.years === '') M.err.years = 'e.must';
        if (!pt() && (d.about || '').trim().length < 20) M.err.about = 'e.about';
      } },
    { id: 'place', c: 2, h: 'place.h', p: 'place.p',
      body: () => { const mode = d.facts[P.MODE.id]; return `${question(P.MODE)}${mode ? `<div class="ap-town"><label>${t('city')}<input data-town role="combobox" aria-expanded="false" aria-controls="ap-towns" autocomplete="off" placeholder="${t('city.x')}" value="${esc(cityName(d.city))}" ${M.err.city ? 'aria-invalid="true"' : ''}></label><div class="ap-list" id="ap-towns" role="listbox" hidden></div>${error('city')}</div>
        ${online() ? '' : field('address', kindIs('pt', 'group') ? t('addr.pt') : t('addr'), { hint: kindIs('pt', 'group') ? t('addr.ptx') : '', attrs: 'maxlength="160" autocomplete="off"' })}
        ${!online() && kindIs('pt', 'group') ? field('area', t('area'), { opt: true, attrs: 'maxlength="160"' }) : ''}${hours()}` : ''}`; },
      check: () => {
        checkQuestions([P.MODE]); if (M.err[P.MODE.id]) return;
        if (!d.city) M.err.city = 'e.city';
        if (!online() && !(d.address || '').trim()) M.err.address = 'e.must';
        if (!online() && !d.hours.some(Boolean)) M.err.hours = 'e.hours';
      } },
    !pt() && { id: 'team', c: 2, h: 'team.h', p: 'team.p',
      body: () => `<div class="ap-count"><button type="button" class="icon-btn" data-ap="size" data-v="-1" aria-label="−" ${d.teamSize < 2 ? 'disabled' : ''}>−</button><b aria-live="polite">${d.teamSize || 1}</b><button type="button" class="icon-btn" data-ap="size" data-v="1" aria-label="+" ${d.teamSize >= TEAM_MAX ? 'disabled' : ''}>+</button></div>
        <div class="ap-team">${Array.from({ length: d.teamSize || 1 }, (_, i) => { const m = d.team[i] || {}; return `<button type="button" class="ap-member ${memberDone(m) ? 'done' : ''}" data-ap="member" data-v="${i}">${m.photo && thumbs[m.photo] ? `<img src="${thumbs[m.photo]}" alt="">` : `<i>${memberDone(m) ? esc([...m.name][0]) : ic('plus')}</i>`}<span><b>${memberDone(m) ? esc(m.name) : t('team.n', i + 1)}</b><small>${memberDone(m) ? esc(m.role) : t('team.todo')}</small></span></button>`; }).join('')}</div><p class="note">${t('team.skip')}</p>`,
      check: () => { d.teamSize ||= 1; } },
    kindIs('gym', 'studio', 'center', 'group') && !online() && { id: 'inside', c: 2, h: 'inside.h', p: 'inside.p',
      body: () => `<div class="chips">${P.AMENITIES.map(a => chip('amen', a.id, say(a.t), (d.facts.amenities || []).includes(a.id))).join('')}</div>`, check: () => {} },
    { id: 'svc', c: 3, h: 'svc.h', p: 'svc.p',
      body: () => `${d.services.map((s, i) => `<div class="ap-row"><button type="button" class="ap-main" data-ap="svc" data-v="${i}"><b>${esc(s.name)}</b><small>${t('svc.' + s.kind)}</small></button><b>${price(s)}</b><button type="button" class="ap-x" data-ap="delsvc" data-v="${i}" aria-label="${t('del')}: ${esc(s.name)}">${ic('x')}</button></div>`).join('')}${error('services')}
        ${d.services.length < SERVICES_MAX ? `<button type="button" class="btn ${d.services.length ? 'ghost' : ''}" data-ap="svc" data-v="-1">${ic('plus')}${t('svc.add')}</button>` : ''}
        ${needsIntro() ? `<div class="ap-q">${field('intro', t('intro.t'), { attrs: 'inputmode="numeric" maxlength="5"' })}<p class="note" style="margin-top:8px">${t('intro.p')}</p></div>` : ''}`,
      check: () => { if (!d.services.length) M.err.services = 'e.svc'; if (needsIntro() && introPrice() === null) M.err.intro = 'e.intro'; } },
    ...P.setsOf(d.niches).map(set => ({ id: 'q-' + set, c: 3, title: say(P.SET_NAMES[set]), p: 'q.p', body: () => P.questions(set, d.facts).map(question).join(''), check: () => checkQuestions(P.questions(set, d.facts)) })),
    { id: 'q-common', c: 3, title: say(P.SET_NAMES.common), p: 'q.p', body: () => P.SETS.common.map(question).join(''), check: () => checkQuestions(P.SETS.common) },
    { id: 'time', c: 3, h: 'time.h', p: 'time.p',
      body: () => `<div class="chips" role="group" aria-label="${t('time.h')}">${LANGS.map(([k, n]) => chip('lang', k, n, d.langs.includes(k))).join('')}</div>${error('langs')}`,
      check: () => { if (!d.langs.length) M.err.langs = 'e.lang'; } },
    { id: 'pics', c: 3, h: 'pics.h', p: 'pics.p',
      body: () => `<div class="ap-pics">${d.photos.map((f, i) => `<div class="ap-pic"><img src="${thumbs[f] || ''}" alt="">${i ? '' : `<em>${t('main')}</em>`}<button type="button" class="ap-x" data-ap="delpic" data-v="${i}" aria-label="${t('del')}">${ic('x')}</button></div>`).join('')}${Array.from({ length: Math.max(0, PHOTOS.max - d.photos.length) }, (_, i) => `<label class="ap-pic empty">${M.up === 'photos' && !i ? `<span>${t('up')}</span>` : ic(i ? 'plus' : 'cam')}<input type="file" accept="image/*" multiple data-up="photos" aria-label="${t('pick')}" ${M.busy ? 'disabled' : ''}></label>`).join('')}</div>${error('photos')}`,
      check: () => { if (d.photos.length < PHOTOS.min) M.err.photos = 'e.pics'; } },
    { id: 'cover', c: 4, h: 'cover.h', p: 'cover.p',
      body: () => `${P.COVER.map(question).join('')}${field('rules', t('rules'), { area: true, opt: true, hint: t('rules.x'), attrs: 'maxlength="1500"' })}`, check: () => checkQuestions(P.COVER) },
    { id: 'paper', c: 4, h: 'paper.h', p: 'paper.p',
      body: () => papersNeeded().map(k => { const p = d.papers[k] || {}; return `<div class="ap-card"><b>${say(P.PAPERS.find(x => x.id === k).t)}</b>${drop(`papers.${k}.file`, { file: p.file, pdf: true, label: t('pickfile') })}${p.file ? '' : tickRow('later', k, p.later, t('paper.later'))}${error('papers.' + k)}</div>`; }).join(''),
      check: () => { for (const k of papersNeeded()) if (!d.papers[k]?.file && !d.papers[k]?.later) M.err['papers.' + k] = 'e.paper'; } },
    { id: 'decl', c: 5, h: 'decl.h', p: 'decl.p',
      /* what is missing is marked where it is; the links stay outside the row, so a tap on the row always ticks it */
      body: () => { const x = d.declarations; x.name ??= fullName(d.owner); return `${P.DECLARATIONS.map(q => tickRow('decl', q.id, x.items.includes(q.id), say(q.t), M.err['decl.' + q.id]) + error('decl.' + q.id)).join('')}
        ${tickRow('terms', 1, x.terms, `${t('decl.terms1')}${t('decl.terms2')} ${t('decl.terms3')}${t('decl.terms4')}`, M.err.terms)}${error('terms')}
        <p class="note">${t('decl.read')} <a class="link" href="#partner-terms" target="_blank" rel="noopener">${t('decl.terms2')}</a> <a class="link" href="#privacy" target="_blank" rel="noopener">${t('decl.terms4')}</a></p>
        ${tickRow('news', 1, x.news, `${t('decl.news')} <small>(${t('opt')})</small>`)}
        ${field('declarations.name', t('decl.sign'), { attrs: 'autocomplete="name" maxlength="120"' })}<p class="note">${t('decl.note')}</p>`; },
      check: () => {
        const x = d.declarations; x.version = P.DECL_VERSION;
        for (const q of P.DECLARATIONS) if (!x.items.includes(q.id)) M.err['decl.' + q.id] = 'e.tick';
        if (!x.terms) M.err.terms = 'e.tick';
        if ((x.name || '').trim().length < 2) M.err['declarations.name'] = 'e.sign';
      } },
    { id: 'end', c: 5, h: 'end.h', p: 'end.p', body: review, check: () => {} }
  ].filter(Boolean);
}
const nicheList = () => { const L = P.search(M.q); return L.map(n => `<button type="button" role="option" aria-selected="${S.d.niches.includes(n.id)}" data-ap="niche" data-v="${n.id}"><span>${say(n.t)}</span>${S.d.niches.includes(n.id) ? ic('check') : ''}</button>`).join('') || `<p>${t('niche.none')}</p><button type="button" role="option" data-ap="niche" data-v="other"><span>${say(P.niche('other').t)}</span></button>`; };

function review() {
  const d = S.d, steps = STEPS(), at = id => steps.findIndex(s => s.id === id), missing = P.missing(d);
  const part = (id, title, lines) => at(id) < 0 ? '' : `<button type="button" class="ap-part" data-ap="go" data-v="${at(id)}"><span><b>${title}</b>${lines.filter(Boolean).map(l => `<small>${l}</small>`).join('')}</span>${ic('pen')}</button>`;
  return `${missing.length ? `<div class="ap-miss"><b>${t('end.miss')}</b><ul>${missing.map(m => `<li>${say(P.MISSING[m])}</li>`).join('')}</ul></div>` : ''}
    ${part('kind', say(P.KINDS.find(k => k.id === d.kind).t), [d.nonprofit && t('nonprofit')])}
    ${part('niche', t(pt() ? 'niche.pt' : 'niche.h'), [d.niches.map(n => say(P.niche(n).t)).join(', ')])}
    ${part('you', esc(fullName(d.owner)), [`<bdi dir="ltr">${esc(d.phone)}</bdi>`, `<bdi>${esc(d.email)}</bdi>`])}
    ${part('cert', t('cert.h'), d.certs.map(c => esc(c.name)))}
    ${part('biz', d.name ? esc(d.name) : t('biz.h'), [`<bdi dir="ltr">${esc(d.reg)}</bdi>`])}
    ${part('place', t('place.h'), [d.facts[P.MODE.id] && say(P.MODE.options.find(o => o.id === d.facts[P.MODE.id]).t), esc([!online() && d.address, cityName(d.city)].filter(Boolean).join(', ')), d.hours.map((h, i) => h && `${DAYS[S.ui][i]} <bdi dir="ltr">${h.join('–')}</bdi>`).filter(Boolean).join(', ')])}
    ${part('team', t('team.h'), [`${d.team.slice(0, d.teamSize).filter(memberDone).length} / ${d.teamSize}`])}
    ${part('svc', t('svc.h'), [...d.services.map(s => `${esc(s.name)} · ${price(s)}`), needsIntro() && introPrice() !== null && `${t('intro.s')} · ${price({ price: introPrice() })}`])}
    ${steps.filter(s => s.id.startsWith('q-')).map(s => part(s.id, s.title, P.questions(s.id.slice(2), d.facts).filter(q => P.answered(d.facts[q.id])).slice(0, 3).map(q => `${say(q.t)} ${esc(P.answer(q, d.facts[q.id], S.ui))}`))).join('')}
    ${part('time', t('time.h'), [LANGS.filter(l => d.langs.includes(l[0])).map(l => l[1]).join(', ')])}
    ${part('pics', t('pics.h'), [String(d.photos.length)])}
    ${part('cover', t('cover.h'), P.COVER.slice(0, 2).map(q => `${say(q.t)} ${esc(P.answer(q, d.facts[q.id], S.ui))}`))}
    ${part('paper', t('paper.h'), [`${papersNeeded().filter(k => d.papers[k]?.file).length} / ${papersNeeded().length}`])}
    ${error('send')}`;
}

/* ---------- a window for one service or one person ---------- */
const COUNTED = { session: ['min', 'max'], pass: ['count', 'months', 'max'], membership: ['max'], course: ['count', 'max'], online: [] };
function sheet() {
  const { type, i, v } = M.item;
  const body = type === 'svc' ? `<fieldset class="ap-q"><legend>${t('svc.k')}</legend><div class="chips">${Object.keys(COUNTED).map(k => chip('svckind', k, t('svc.' + k), v.kind === k)).join('')}</div></fieldset>
      ${field('i.name', t('svc.n'), { hint: t('svc.nx'), attrs: 'maxlength="80"' })}
      <div class="row2">${field('i.price', t(['membership', 'online'].includes(v.kind) ? 'svc.pricem' : 'svc.price'), { attrs: 'inputmode="decimal" maxlength="7"' })}${COUNTED[v.kind].map(k => field('i.' + k, t('svc.' + k), { opt: k !== 'count', attrs: 'inputmode="numeric" maxlength="3"' })).join('')}</div>
      ${field('i.about', t('svc.about'), { area: true, opt: true, attrs: 'maxlength="500"' })}`
    : `${drop('i.photo', { file: v.photo, round: true, label: t('photo'), sub: t('photo.p') })}
      ${nameBoxes('i')}${field('i.role', t('team.role'), { hint: t('team.rolex'), attrs: 'maxlength="80"' })}
      ${field('i.about', t('team.about'), { area: true, opt: true, attrs: 'maxlength="300"' })}
      ${tickRow('coach', 1, v.coach !== false, t('team.coach'))}
      ${v.coach === false ? '' : `<div class="ap-card"><b>${t('team.cert')}</b>${drop('i.cert', { file: v.cert, pdf: true, label: t('pickfile') })}</div>`}`;
  return `<div class="ap-back"><div class="ap-sheet" role="dialog" aria-modal="true" aria-label="${type === 'svc' ? t('svc.add') : t('team.n', i + 1)}"><button type="button" class="ap-x" data-ap="shut" aria-label="${t('back')}">${ic('x')}</button><h3>${type === 'svc' ? t('svc.add') : t('team.n', i + 1)}</h3>${body}${error('item')}<button type="button" class="btn block" data-ap="saveitem">${t('save')}</button></div></div>`;
}

/* ---------- the page ---------- */
const languages = () => `<div class="chips ap-ui" role="group">${LANGS.map(([k, n]) => `<button type="button" class="chip ${k === S.ui ? 'on' : ''}" aria-pressed="${k === S.ui}" data-ap="ui" data-v="${k}" lang="${k}">${n}</button>`).join('')}</div>`;
function inner() {
  if (S.no && !S.on) {
    const missing = P.missing(S.d);
    return `<div class="ap-box ap-done" role="status" tabindex="-1"><i class="ap-big">${ic('check')}</i><h1>${t('ok.h')}</h1><p>${t('ok.no')}: <b dir="ltr">FP-${S.no}</b></p><ol><li>${t('ok.1')}</li><li>${t('ok.2')}</li><li>${t('ok.3')}</li></ol>
      ${missing.length ? `<div class="ap-miss"><b>${t('ok.miss')}</b><ul>${missing.map(m => `<li>${say(P.MISSING[m])}</li>`).join('')}</ul></div><button type="button" class="btn block" data-ap="more">${t('ok.more')}</button>` : ''}
      <button type="button" class="btn ghost block" data-ap="new">${t('ok.new')}</button></div>`;
  }
  const steps = STEPS(); S.step = Math.min(S.step, steps.length - 1);
  const s = steps[S.step], last = s.id === 'end';
  return `<div class="ap-box"><div class="ap-top">${languages()}<a class="link" href="#partners">${t('exit')}</a></div>
    <div class="ap-bar" role="progressbar" aria-valuemin="1" aria-valuemax="${steps.length}" aria-valuenow="${S.step + 1}"><i style="width:${(S.step + 1) / steps.length * 100}%"></i></div>
    <p class="ap-at"><b>${t('c' + s.c)}</b><span>${t('step', S.step + 1, steps.length)}</span></p>
    <h1 tabindex="-1">${s.title || t(s.h)}</h1><p class="ap-sub">${t(s.p)}</p>
    <div class="ap-body">${s.body()}</div>
    <div class="ap-foot">${S.step ? `<button type="button" class="btn ghost" data-ap="prev">${t('back')}</button>` : ''}<button type="button" class="btn" data-ap="${last ? 'send' : 'next'}" ${M.sending ? 'disabled' : ''}>${M.sending ? t('sending') : last ? t('send') : t('next')}</button></div></div>${M.item ? sheet() : ''}`;
}
const dir = () => S.ui === 'he' || S.ui === 'ar' ? 'rtl' : 'ltr';
const page = () => `<section class="sec ap" id="ap" lang="${S.ui}" dir="${dir()}"><div class="wrap">${inner()}</div></section>`;
const intro = () => `<div class="join jwrap" id="ap-intro" lang="${S.ui}" dir="${dir()}"><div><h2>${t('h')}</h2><p>${t('p')}</p><ul class="ticks">${['t1', 't2', 't3'].map(k => `<li>${ic('check')}${t(k)}</li>`).join('')}</ul></div>
  <div class="panel">${languages()}<h3>${t('have')}</h3><ul class="ap-have">${['have1', 'have2', 'have3'].map(k => `<li>${t(k)}</li>`).join('')}</ul><a class="btn block" href="#apply">${S.step && !S.no ? t('goon') : t('start')}</a><p class="p-in">${t('in')} <a href="/partners/?lang=${S.ui}">${t('inb')}</a></p></div></div>`;
function draw() {
  keep();
  const a = document.getElementById('ap'), b = document.getElementById('ap-intro');
  if (a) { const y = document.querySelector('.ap-sheet')?.scrollTop; a.outerHTML = page(); if (y) { const s = document.querySelector('.ap-sheet'); if (s) s.scrollTop = y; } }
  if (b) b.outerHTML = intro();
  document.documentElement.classList.toggle('ap-lock', !!(a && M.item));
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
  const to = input.dataset.up, files = [...input.files], item = M.item;
  if (!files.length || M.busy) return;
  M.busy = 1; M.up = to; M.err = {}; draw();
  const errorAt = to === 'photos' ? 'photos' : to.startsWith('i.') ? 'item' : to.startsWith('certs') ? 'certs' : to.replace(/\.file$/, '');
  try {
    for (const file of to === 'photos' ? files.slice(0, PHOTOS.max - S.d.photos.length) : files.slice(0, 1)) {
      const path = await upload(file);
      if (to === 'photos') S.d.photos.push(path);
      else if (to.startsWith('i.')) item.v[to.slice(2)] = path;
      else set(to, path);
      draw();
    }
  } catch (x) { console.warn('upload', x); M.err[errorAt] = x.key || 'e.net'; }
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
    if (needsIntro()) d.facts['intro.price'] = introPrice();
    delete d.intro;
    d.team = pt() ? [] : d.team.slice(0, d.teamSize).filter(memberDone);
    if (!pt()) d.certs = [];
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
  ui: v => { if (!S.step && S.d.langs.length === 1) S.d.langs = [v]; S.ui = v; },
  kind: v => { S.d.kind = v; },
  nonprofit: () => { S.d.nonprofit = !S.d.nonprofit; },
  niche: v => { if (S.d.niches.includes(v) || S.d.niches.length < NICHES_MAX) S.d.niches = flip(S.d.niches, v); M.q = ''; },
  fact: v => {
    const at = v.lastIndexOf(':'), id = v.slice(0, at), option = v.slice(at + 1), q = P.question(id), f = S.d.facts;
    if (q.type === 'm') { f[id] = flip(f[id] || [], option); if (option === 'none') f[id] = f[id].filter(x => x === 'none'); else f[id] = f[id].filter(x => x !== 'none' || !q.options.some(o => o.id === 'none')); if (!f[id].length) delete f[id]; }
    else if (f[id] === option && !q.must) delete f[id]; else f[id] = option;
  },
  amen: v => { const L = flip(S.d.facts.amenities || [], v); if (L.length) S.d.facts.amenities = L; else delete S.d.facts.amenities; },
  lang: v => { S.d.langs = flip(S.d.langs, v); },
  day: v => { const before = S.d.hours.slice(0, v).filter(Boolean).pop(); S.d.hours[v] = S.d.hours[v] ? null : [...(before || ['07:00', '21:00'])]; },
  addcert: () => { S.d.certs.push({}); },
  delcert: v => { S.d.certs.splice(v, 1); },
  delsvc: v => { S.d.services.splice(v, 1); },
  delpic: v => { S.d.photos.splice(v, 1); },
  later: v => { const p = S.d.papers[v] ||= {}; p.later = !p.later; },
  decl: v => { const x = S.d.declarations; x.items = flip(x.items, v); },
  terms: () => { S.d.declarations.terms = !S.d.declarations.terms; },
  news: () => { S.d.declarations.news = !S.d.declarations.news; },
  size: v => { S.d.teamSize = Math.max(1, Math.min(TEAM_MAX, (S.d.teamSize || 1) + +v)); },
  member: v => { M.item = { type: 'member', i: +v, v: { ...P.nameParts(S.d.team[v]?.name), ...S.d.team[v] } }; },
  svc: v => { M.item = { type: 'svc', i: +v, v: { kind: 'session', ...S.d.services[v] } }; },
  svckind: v => { M.item.v.kind = v; },
  coach: () => { M.item.v.coach = M.item.v.coach === false; },
  shut: () => { M.item = null; },
  saveitem: () => {
    const { type, i, v } = M.item, name = type === 'svc' ? (v.name || '').trim() : fullName(v);
    if (M.busy) { M.err.item = 'e.busy'; return showError(); }
    if (type === 'svc') {
      const n = Number(digits(v.price));
      if (!name || digits(v.price) === '' || !(n >= 0) || v.kind === 'pass' && !+digits(v.count)) { M.err.item = 'e.item'; return showError(); }
      const s = { kind: v.kind, name, price: n, about: (v.about || '').trim() };
      for (const k of COUNTED[v.kind]) if (+digits(v[k])) s[k] = +digits(v[k]);
      if (i < 0) S.d.services.push(s); else S.d.services[i] = s;
    } else {
      if (!(v.first || '').trim() || !(v.last || '').trim() || !(v.role || '').trim()) { M.err.item = 'e.member'; return showError(); }
      while (S.d.team.length <= i) S.d.team.push({});
      S.d.team[i] = { ...v, name, role: v.role.trim(), coach: v.coach !== false };
    }
    M.item = null;
  },
  go: v => { S.step = +v; return top(); },
  prev: () => { S.step--; return top(); },
  next: () => { STEPS()[S.step].check(); if (Object.keys(M.err).length) return showError(); S.on = true; S.step++; return top(); },
  send: () => send(),
  more: () => { S.on = true; S.step = STEPS().length - 1; return top(); },
  new: () => { restart(); return top(); }
};
document.addEventListener('click', e => {
  if (e.target.classList?.contains('ap-back')) { M.item = null; return draw(); }
  const b = e.target.closest('[data-ap]');
  if (!b || e.target.closest('a.link')) return;
  const { ap, v } = b.dataset;
  /* ticking one confirmation leaves the marks on the others */
  if (ap === 'decl' || ap === 'terms') delete M.err[ap === 'decl' ? 'decl.' + v : ap]; else M.err = {};
  const marks = Object.keys(M.err).length;
  if (DO[ap](v) !== undefined || ['go', 'prev', 'next', 'send', 'more', 'new'].includes(ap) || Object.keys(M.err).length > marks) return;
  draw();
  if (ap === 'member' || ap === 'svc') return document.querySelector('.ap-sheet [data-f="i.first"], .ap-sheet [data-f="i.name"]')?.focus({ preventScroll: true });
  [...document.querySelectorAll(`#ap [data-ap="${ap}"], #ap-intro [data-ap="${ap}"]`)].find(x => x.dataset.v === v)?.focus({ preventScroll: true });
});
const towns = text => { const q = text.trim().toLowerCase(); if (!q) return []; const has = (x, f) => [x.he, x.en, x.ar, x.ru].some(n => n && f(n.toLowerCase())); const a = TOWNS.filter(x => has(x, n => n.startsWith(q))); return [...a, ...TOWNS.filter(x => !a.includes(x) && has(x, n => n.includes(q)))].slice(0, 7); };
document.addEventListener('input', e => {
  const el = e.target, s = el.dataset; if (!el.closest?.('#ap')) return;
  /* what was wrong is being fixed */
  const wrong = s.f || s.fact || ('town' in s ? 'city' : '');
  if (M.err[wrong]) { delete M.err[wrong]; el.removeAttribute('aria-invalid'); document.getElementById('e-' + wrong)?.remove(); }
  if (s.f) { if (s.f.startsWith('i.')) M.item.v[s.f.slice(2)] = el.value; else set(s.f, el.value); }
  else if (s.fact) { const v = P.question(s.fact).type === 'n' ? digits(el.value) : el.value; if (v === '') delete S.d.facts[s.fact]; else S.d.facts[s.fact] = P.question(s.fact).type === 'n' ? +v : v; }
  else if (s.hour) { const [i, k] = s.hour.split(':'); if (el.value) S.d.hours[i][k] = el.value; }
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
  if (e.key === 'Escape' && M.item) { M.item = null; draw(); }
  if (e.key === 'Enter' && e.target.matches?.('#ap input:not([type=file])')) {
    e.preventDefault();
    if ('niche' in e.target.dataset && M.q) { const n = P.search(M.q)[0]; if (n) { DO.niche(n.id); draw(); document.querySelector('[data-niche]')?.focus(); } }
    else if ('town' in e.target.dataset) document.querySelector('[data-town-pick]')?.click();
    else e.target.closest('.ap-sheet') ? document.querySelector('[data-ap=saveitem]').click() : document.querySelector('.ap-foot .btn:last-child').click();
  }
});
/* "We got it" is shown only right after sending. Leaving the page, loading it again or pressing "join" there gives a new, empty form. */
const sent = () => S.no && !S.on;
function restart() { S = fresh(S.ui); thumbs = {}; M.err = {}; M.q = ''; keep(); }
if (sent()) restart();
addEventListener('hashchange', () => { M.item = null; document.documentElement.classList.remove('ap-lock'); if (sent()) { restart(); draw(); } });
addEventListener('pageshow', e => { if (e.persisted && sent()) { restart(); draw(); } });
document.addEventListener('click', e => { if (sent() && location.hash === '#apply' && e.target.closest?.('a[href="#apply"]')) { e.preventDefault(); restart(); top(); } });
window.FitdarJoin = { section: () => `<section class="sec" id="partners-join"><div class="wrap">${intro()}</div></section>`, page };
})();
