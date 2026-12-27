/* The language of the whole website: one switch in the header. It is remembered in the browser and written in the address,
   so ?lang=ar opens the site in Arabic. The pages are written in Hebrew and translated here, line by line:
   Hebrew|Arabic|Russian|English. A text that is missing here stays in Hebrew, so add every new text.
   The sign-up forms (signup.js, apply.js), the questions (faq.js) and the terms (legal.js) carry their own four languages. */
(() => {
const LANGS = ['he', 'ar', 'ru', 'en'];
const TITLE = {
  he: ['Fitdar פיטדאר · מוצאים איפה להתאמן', 'פיטדאר: מוצאים חדר כושר, סטודיו או מאמן/ת אישי/ת קרוב אליכם. עסקי ספורט מצטרפים בחינם, ו-3 החודשים הראשונים בלי עמלה.'],
  ar: ['Fitdar · اعثروا على مكان للتدريب', 'Fitdar: اعثروا على نادٍ رياضي أو استوديو أو مدرب شخصي بالقرب منكم. مصالح الرياضة تنضم مجانًا، وأول 3 أشهر بدون عمولة.'],
  ru: ['Fitdar · Найдите, где тренироваться', 'Fitdar: найдите зал, студию или личного тренера рядом с вами. Спортивный бизнес подключается бесплатно, первые 3 месяца без комиссии.'],
  en: ['Fitdar · Find where to train', 'Fitdar: find a gym, a studio or a personal trainer near you. Sports businesses join for free, with no commission for the first 3 months.']
};
const TEXT = `
ראשי|الرئيسية|Главная|Home
חיפוש מקום|البحث عن مكان|Найти место|Find a place
בקרוב|قريبًا|Скоро|Coming soon
לשותפים|للشركاء|Партнёрам|For partners
אודות|من نحن|О нас|About
שאלות ותשובות|أسئلة وأجوبة|Вопросы|FAQ
כבר שותפים? כניסה ללוח הבקרה|شركاء بالفعل؟ الدخول إلى لوحة التحكم|Уже партнёр? Войти в кабинет|Already a partner? Log in to your dashboard
כבר שותפים?|شركاء بالفعل؟|Уже партнёр?|Already a partner?
כניסה ללוח הבקרה|الدخول إلى لوحة التحكم|Войти в кабинет|Log in to your dashboard
כניסת שותפים|دخول الشركاء|Вход для партнёров|Partner log in
הצטרפו כשותפים|انضموا كشركاء|Стать партнёром|Join as a partner
תפריט|القائمة|Меню|Menu
שפה|اللغة|Язык|Language
כל מקומות האימון|كل أماكن التدريب|Все места для тренировок|Every place to train,
במקום אחד.|في مكان واحد.|в одном месте.|all in one place.
חדרי כושר, סטודיו, מאמנים אישיים, גלישה ועוד, ליד הבית. בקרוב מחפשים כאן, וקובעים באפליקציה.|نوادٍ رياضية، استوديوهات، مدربون شخصيون، ركوب أمواج وغيرها، بالقرب من البيت. قريبًا تبحثون هنا وتحجزون في التطبيق.|Залы, студии, личные тренеры, сёрфинг и многое другое рядом с домом. Скоро: поиск здесь, запись в приложении.|Gyms, studios, personal trainers, surfing and more, close to home. Soon you'll search here and book in the app.
הרשמה מוקדמת למתאמנים|تسجيل مبكر للمتدربين|Ранняя запись для клиентов|Early sign-up for trainees
יש לי עסק|لديّ مصلحة|У меня бизнес|I have a business
החיפוש יעלה בקרוב|البحث متاح قريبًا|Поиск появится скоро|Search is coming soon
מה בא לך?|ماذا تحبون أن تتدربوا؟|Что хотите?|What are you in the mood for?
כל סוגי האימון|كل أنواع التدريب|Любые|All kinds of training
איפה?|أين؟|Где?|Where?
בכל הארץ|في كل البلاد|Вся страна|All over Israel
חיפוש|بحث|Найти|Search
להורדה מה-|التنزيل من|Загрузить в|Download on the
להורדה מ-|التنزيل من|Загрузить в|Get it on
בקרוב ב-App Store וב-Google Play|قريبًا في App Store وGoogle Play|Скоро в App Store и Google Play|Coming soon to the App Store and Google Play
מה אנחנו עושים|ماذا نفعل|Что мы делаем|What we do
מחברים בין|نربط بين|Соединяем тех,|We connect people
מי שרוצה להתאמן|من يريد أن يتدرب|кто хочет тренироваться,|who want to train
לבין מי שמאמן.|ومن يدرّب.|с теми, кто тренирует.|with people who coach.
מוצאים|تجدون|Находите|Find
כל סוגי האימון בכל הארץ, עם תמונות, מחירים, מאמנים, שפות וביקורות אמיתיות.|كل أنواع التدريب في كل البلاد، مع صور وأسعار ومدربين ولغات وتقييمات حقيقية.|Все виды тренировок по всей стране: фото, цены, тренеры, языки и настоящие отзывы.|Every kind of training all over the country, with photos, prices, coaches, languages and real reviews.
קובעים|تحجزون|Записываетесь|Book
מזמינים ומשלמים באפליקציה, ומקבלים קוד אישי שמציגים בכניסה. בלי טלפונים.|تحجزون وتدفعون في التطبيق، وتحصلون على رمز شخصي تعرضونه عند الدخول. بدون مكالمات.|Запись и оплата в приложении, а на входе вы показываете личный код. Без звонков.|Book and pay in the app, and get a personal code to show at the door. No phone calls.
מצמיחים|نساعدكم على النمو|Растём вместе|Grow
חדרי כושר, סטודיו ומאמנים מקבלים מתאמנים חדשים, ו-3 החודשים הראשונים בלי עמלה.|النوادي والاستوديوهات والمدربون يحصلون على متدربين جدد، وأول 3 أشهر بدون عمولة.|Залы, студии и тренеры получают новых клиентов, а первые 3 месяца без комиссии.|Gyms, studios and coaches get new clients, with no commission for the first 3 months.
השותפים שלכם לשיווק|شركاؤكم في التسويق|Ваши партнёры по маркетингу|Your marketing partners
אתם מרימים אנשים.|أنتم ترفعون الناس.|Вы поднимаете людей.|You raise people up.
אנחנו מרימים אתכם.|ونحن نرفعكم.|Мы поднимаем вас.|We raise you up.
אנשים רוצים להתאמן, אבל לא תמיד יודעים מה יש ליד הבית. פיטדאר שמה את העסק שלך מול כל מי שמחפש, משווקת אותו בשבילך ועוזרת לך לגדול. אין לך מה להפסיד, רק מה להרוויח.|الناس يريدون أن يتدربوا، لكنهم لا يعرفون دائمًا ما الموجود قرب البيت. Fitdar تضع مصلحتكم أمام كل من يبحث، وتسوّقها عنكم وتساعدكم على النمو. ليس لديكم ما تخسرونه، فقط ما تكسبونه.|Люди хотят тренироваться, но не всегда знают, что есть рядом с домом. Fitdar показывает ваш бизнес всем, кто ищет, продвигает его за вас и помогает расти. Терять нечего, можно только выиграть.|People want to train, but they don't always know what's close to home. Fitdar puts your business in front of everyone who is looking, markets it for you and helps you grow. You have nothing to lose and a lot to gain.
חשיפה|ظهور|Видимость|Exposure
מול מי שכבר מחפש|أمام من يبحث الآن|Перед теми, кто уже ищет|In front of people already looking
העסק שלך מופיע לכל מי שמחפש אימון באזור, עם תמונות, מחירים וביקורות.|تظهر مصلحتكم لكل من يبحث عن تدريب في المنطقة، مع صور وأسعار وتقييمات.|Ваш бизнес видят все, кто ищет тренировки поблизости: фото, цены и отзывы.|Your business shows up for everyone looking to train in the area, with photos, prices and reviews.
צמיחה|نمو|Рост|Growth
מתאמנים חדשים, עסק גדל|متدربون جدد، ومصلحة تكبر|Новые клиенты, растущий бизнес|New clients, a growing business
אנחנו משווקים, את/ה מאמן/ת. כל מתאמן חדש הוא עוד צעד בהרחבת העסק.|نحن نسوّق وأنتم تدرّبون. كل متدرب جديد هو خطوة أخرى في توسيع المصلحة.|Мы продвигаем, вы тренируете. Каждый новый клиент помогает бизнесу расти.|We do the marketing, you do the coaching. Every new client is another step forward.
אפס סיכון|بدون مخاطرة|Без риска|Zero risk
משלמים רק על הצלחה|تدفعون فقط عند النجاح|Платите только за результат|Pay only for success
בלי מנוי ובלי תקציב פרסום. 3 החודשים הראשונים בלי עמלה, וגם אחריהם משלמים רק על מתאמן שהגיע דרכנו.|بدون اشتراك وبدون ميزانية إعلانات. أول 3 أشهر بدون عمولة، وبعدها تدفعون فقط عن متدرب وصل عن طريقنا.|Без абонплаты и рекламного бюджета. Первые 3 месяца без комиссии, а потом вы платите только за клиентов, которые пришли через нас.|No subscription and no ad budget. The first 3 months have no commission, and after that you pay only for clients who came through us.
למתאמנים|للمتدربين|Для клиентов|For trainees
לחדרי כושר וסטודיו|للنوادي والاستوديوهات|Для залов и студий|For gyms and studios
למאמנים אישיים|للمدربين الشخصيين|Для личных тренеров|For personal trainers
כל האימונים.|كل التدريبات.|Все тренировки.|All your workouts.
בכיס אחד.|في جيب واحد.|В одном кармане.|In one pocket.
מוצאים חדר כושר, סטודיו או מאמן ליד הבית|تجدون ناديًا أو استوديو أو مدربًا قرب البيت|Зал, студия или тренер рядом с домом|Find a gym, a studio or a coach close to home
רואים מחיר ברור לפני שמזמינים|ترون سعرًا واضحًا قبل الحجز|Понятная цена ещё до записи|See a clear price before you book
צוברים קרדיט על כל אימון ומממשים אצל כל שותף|تجمعون رصيدًا عن كل تدريب وتستخدمونه عند كل شريك|Бонусы за каждую тренировку, тратить можно у любого партнёра|Earn credits on every workout and use them with any partner
משלמים באפליקציה, כל ההזמנות במקום אחד|تدفعون في التطبيق، وكل الحجوزات في مكان واحد|Оплата в приложении, все записи в одном месте|Pay in the app, with all your bookings in one place
חבר מביא חבר: קרדיט לשניכם|صديق يدعو صديقًا: رصيد لكليكما|Пригласите друга: бонусы вам обоим|Bring a friend: credits for both of you
ביקורות מאומתות, ביטול חינם עד 8 שעות לפני|تقييمات موثّقة، وإلغاء مجاني حتى 8 ساعات قبل التدريب|Проверенные отзывы и бесплатная отмена за 8 часов|Verified reviews, and free cancellation up to 8 hours before
מתאמנים חדשים.|متدربون جدد.|Новые клиенты.|New clients.
בלי תקציב פרסום.|بدون ميزانية إعلانات.|Без рекламного бюджета.|No ad budget.
פרופיל עסק עם תמונות, מחירים ומאמנים|صفحة للمصلحة مع صور وأسعار ومدربين|Страница бизнеса с фото, ценами и тренерами|A business page with photos, prices and coaches
רואים כל פנייה: מי קבע, מי הגיע ומי נרשם|ترون كل طلب: من حجز، من وصل ومن اشترك|Видно всё: кто записался, кто пришёл, кто купил абонемент|See everything: who booked, who came and who joined
3 החודשים הראשונים בלי עמלה: כל התשלום אצלכם|أول 3 أشهر بدون عمولة: كل المبلغ لكم|Первые 3 месяца без комиссии: вся оплата ваша|No commission for the first 3 months: you keep it all
שותפים מאומתים מופיעים ראשונים בחיפוש|الشركاء الموثّقون يظهرون أولًا في البحث|Проверенные партнёры первыми в поиске|Verified partners come first in search
מוגנים מביטולים ברגע האחרון|محميّون من الإلغاء في اللحظة الأخيرة|Защита от отмен в последний момент|Protected from last-minute cancellations
הגישו את העסק שלכם|قدّموا مصلحتكم|Добавить свой бизнес|Submit your business
הפרופיל שלך.|صفحتكم.|Ваша страница.|Your profile.
המתאמנים החדשים שלך.|متدربوكم الجدد.|Ваши новые клиенты.|Your new clients.
תעודות, ניסיון ומחירים במקום אחד|الشهادات والخبرة والأسعار في مكان واحد|Сертификаты, опыт и цены в одном месте|Certificates, experience and prices in one place
מאמנים בסטודיו, בחוץ או אונליין|تدريب في الاستوديو أو في الخارج أو أونلاين|Тренировки в студии, на улице или онлайн|Coach in a studio, outdoors or online
מתאמנים חדשים מוצאים אותך לבד|متدربون جدد يجدونكم بأنفسهم|Новые клиенты находят вас сами|New clients find you on their own
שאלות נפוצות|أسئلة شائعة|Частые вопросы|Common questions
מה שואלים אותנו|ماذا يسألوننا|О чём нас спрашивают|What people ask us
לכל השאלות והתשובות|كل الأسئلة والأجوبة|Все вопросы и ответы|All questions and answers
מתחילים עם פיטדאר|ابدأوا مع Fitdar|Начните с Fitdar|Get started with Fitdar
מתאמנים, חדרי כושר, סטודיו או מאמנים: בחרו את הדרך שלכם.|متدربون، نوادٍ، استوديوهات أو مدربون: اختاروا طريقكم.|Клиенты, залы, студии и тренеры: выберите свой путь.|Trainees, gyms, studios or coaches: pick your way in.
חיפוש מקום להתאמן מגיע בקרוב|البحث عن مكان للتدريب قريبًا|Поиск мест для тренировок скоро появится|Finding a place to train is coming soon
אנחנו מצרפים עכשיו חדרי כושר, סטודיו ומאמנים בכל הארץ. כאן תוכלו לחפש, להשוות ולבחור. בינתיים, זו הצצה איך זה ייראה.|نضيف الآن نوادي واستوديوهات ومدربين في كل البلاد. هنا ستتمكنون من البحث والمقارنة والاختيار. في هذه الأثناء، هذه لمحة عن شكلها.|Сейчас мы подключаем залы, студии и тренеров по всей стране. Здесь можно будет искать, сравнивать и выбирать. А пока посмотрите, как это будет.|We're signing up gyms, studios and coaches all over the country. This is where you'll search, compare and choose. Meanwhile, here's a peek at how it will look.
עדכנו אותי כשזה עולה|أخبروني عند الإطلاق|Сообщите мне о запуске|Tell me when it's live
נולדנו מחיפוש|وُلدنا من بحث|Всё началось с поиска|We were born from a search
של שישה חודשים.|دام ستة أشهر.|длиной в полгода.|that took six months.
פיטדאר נולדה כי מצאתי את המאמן שלי במקרה, באינסטגרם, אחרי חצי שנה של חיפושים. אף אחד לא צריך לחפש כל כך הרבה זמן.|وُلدت Fitdar لأنني وجدت مدربي بالصدفة، على إنستغرام، بعد نصف سنة من البحث. لا أحد يجب أن يبحث كل هذا الوقت.|Fitdar появился потому, что своего тренера я нашла случайно, в Instagram, после полугода поисков. Никто не должен искать так долго.|Fitdar was born because I found my coach by chance, on Instagram, after half a year of looking. Nobody should have to search for that long.
אנט בריצת שטח|أنيت في سباق جري في الطبيعة|Аннет на трейле|Annette trail running
אנט רוכבת בתחרות טריאתלון|أنيت على الدراجة في سباق ترايثلون|Аннет на велоэтапе триатлона|Annette cycling in a triathlon
המייסדת|المؤسِّسة|Основательница|The founder
נעים להכיר,|تشرّفنا،|Приятно познакомиться,|Nice to meet you,
אני אנט.|أنا أنيت.|я Аннет.|I'm Annette.
אני המייסדת של פיטדאר. ביום-יום אני אסטרטגית שיווק, ובונה לעסקים פתרונות דיגיטליים כמו חנויות אונליין ומערכות לניהול מלאי. אני יודעת כמה קשה לעסק קטן להגיע ללקוחות הנכונים.|أنا مؤسِّسة Fitdar. في حياتي اليومية أعمل في استراتيجية التسويق، وأبني للمصالح حلولًا رقمية مثل المتاجر الإلكترونية وأنظمة إدارة المخزون. أعرف كم يصعب على مصلحة صغيرة أن تصل إلى الزبائن المناسبين.|Я основала Fitdar. В обычной жизни я маркетолог-стратег и делаю для бизнеса цифровые решения: интернет-магазины и системы учёта товара. Я знаю, как трудно небольшому бизнесу найти своих клиентов.|I'm the founder of Fitdar. Day to day I'm a marketing strategist, and I build digital solutions for businesses, like online shops and stock systems. I know how hard it is for a small business to reach the right customers.
מחוץ לעבודה אני על האופניים, בריצה או במים. אני מתחרה בטריאתלון ובריצות, כמו Galil 100 ו-Banana Run בחוף הכרמל.|خارج العمل أنا على الدراجة، أو أركض، أو في الماء. أشارك في سباقات الترايثلون والجري، مثل Galil 100 وBanana Run في ساحل الكرمل.|Вне работы я на велосипеде, на пробежке или в воде. Участвую в триатлонах и забегах, таких как Galil 100 и Banana Run на побережье Кармель.|Outside work I'm on the bike, running or in the water. I race triathlons and runs, like Galil 100 and the Banana Run on the Carmel coast.
כשרציתי מאמן טוב, לקח לי שישה חודשים למצוא אותו, ובסוף זה קרה דרך אינסטגרם. זה הפריע לי מאוד: יש בארץ מאמנים מעולים, חדרי כושר וסטודיו, ואנשים פשוט לא יודעים שהם שם. אז החלטתי לבנות את הפתרון.|عندما أردت مدربًا جيدًا، احتجت ستة أشهر لأجده، وفي النهاية حدث ذلك عبر إنستغرام. أزعجني هذا كثيرًا: في البلاد مدربون ونوادٍ واستوديوهات ممتازة، والناس ببساطة لا يعرفون أنها موجودة. لذلك قررت أن أبني الحل.|Когда мне понадобился хороший тренер, на поиски ушло полгода, и в итоге помог Instagram. Меня это очень задело: в стране есть отличные тренеры, залы и студии, а люди просто не знают о них. И я решила создать решение.|When I wanted a good coach, it took me six months to find him, and in the end it happened through Instagram. That really bothered me: this country has great coaches, gyms and studios, and people simply don't know they're there. So I decided to build the solution.
המוטו שלנו|شعارنا|Наш девиз|Our motto
זו האמונה שלנו: כשמאמנים, חדרי כושר וסטודיו גדלים, יותר אנשים זזים. אנחנו לא עוד פלטפורמה. אנחנו השותפים שלכם לשיווק, ועולים ביחד.|هذا ما نؤمن به: عندما يكبر المدربون والنوادي والاستوديوهات، يتحرك عدد أكبر من الناس. نحن شركاؤكم في التسويق، ونصعد معًا.|Мы верим: когда растут тренеры, залы и студии, больше людей двигается. Мы ваши партнёры по маркетингу и растём вместе с вами.|This is what we believe: when coaches, gyms and studios grow, more people get moving. We're your marketing partners, and we rise together.
לחדרי כושר, סטודיו ומאמנים|للنوادي والاستوديوهات والمدربين|Для залов, студий и тренеров|For gyms, studios and coaches
יותר מתאמנים חדשים.|متدربون جدد أكثر.|Больше новых клиентов.|More new clients.
בלי לשלם על פרסום.|بدون دفع ثمن إعلانات.|Реклама не нужна.|Without paying for ads.
פיטדאר מביאה אליך אנשים שכבר מחפשים בדיוק את מה שאת/ה מציע/ה, ליד הבית שלהם. ההצטרפות בחינם, ו-3 החודשים הראשונים בלי עמלה: כל התשלום מגיע אליך.|تجلب لكم Fitdar أشخاصًا يبحثون الآن عمّا تقدّمونه بالضبط، قرب بيوتهم. الانضمام مجاني، وأول 3 أشهر بدون عمولة: كل المبلغ يصل إليكم.|Fitdar приводит к вам людей, которые уже ищут рядом с домом именно то, что вы предлагаете. Подключение бесплатное, первые 3 месяца без комиссии: вся оплата достаётся вам.|Fitdar brings you people who are already looking for exactly what you offer, close to where they live. Joining is free, with no commission for the first 3 months: the full payment is yours.
מתחילים: הגישו את העסק שלכם|ابدأوا: قدّموا مصلحتكم|Начать: добавить свой бизнес|Start: submit your business
איך זה עובד|كيف يعمل|Как это работает|How it works
למה להצטרף|لماذا الانضمام|Почему Fitdar|Why join
להיות במקום|كونوا في المكان|Будьте там,|Be in the place
שבו מחפשים אותך.|الذي يبحثون فيه عنكم.|где вас ищут.|where people look for you.
חשיפה במקום אחד|ظهور في مكان واحد|Всё о вас в одном месте|Exposure in one place
כל מי שמחפש אימון באזור שלך רואה אותך, עם תמונות, מחירים, מאמנים וביקורות.|كل من يبحث عن تدريب في منطقتكم يراكم، مع صور وأسعار ومدربين وتقييمات.|Вас видят все, кто ищет тренировки в вашем районе: фото, цены, тренеры и отзывы.|Everyone looking to train in your area sees you, with photos, prices, coaches and reviews.
בלי סיכון|بدون مخاطرة|Без риска|No risk
בלי דמי מנוי ובלי תקציב פרסום. 3 חודשים ראשונים בלי עמלה, ואחריהם משלמים רק על רכישה שנעשתה בפועל.|بدون رسوم اشتراك وبدون ميزانية إعلانات. أول 3 أشهر بدون عمولة، وبعدها تدفعون فقط عن عملية شراء تمّت فعلًا.|Без абонплаты и рекламного бюджета. Первые 3 месяца без комиссии, а потом вы платите только с реальных покупок.|No subscription fee and no ad budget. No commission for the first 3 months, and after that you pay only on purchases that were actually made.
רואים הכול|ترون كل شيء|Всё на виду|See everything
באפליקציה לעסקים: מי פנה, מי הגיע, מי נרשם וכמה שילמת.|في تطبيق المصالح: من توجّه، من وصل، من اشترك وكم دفعتم.|В приложении для бизнеса: кто обратился, кто пришёл, кто купил и сколько вы заплатили.|In the business app: who got in touch, who came, who joined and what you paid.
ארבעה צעדים פשוטים|أربع خطوات بسيطة|Четыре простых шага|Four simple steps
מגישים את העסק|تقدّمون المصلحة|Подаёте заявку|Submit your business
עונים על שאלות קצרות לפי מה שאתם מאמנים. הבדיקה אורכת כ-48 שעות עסקים, ואם משהו חסר חוזרים אליכם.|تجيبون عن أسئلة قصيرة بحسب ما تدرّبونه. تستغرق المراجعة حوالي 48 ساعة عمل، وإذا نقص شيء نعود إليكم.|Отвечаете на короткие вопросы о ваших тренировках. Проверка занимает около 48 рабочих часов. Если чего-то не хватает, мы свяжемся с вами.|Answer short questions about what you coach. The review takes about 48 business hours, and if something is missing we get back to you.
מתאמנים מוצאים אותך|المتدربون يجدونكم|Клиенты находят вас|Trainees find you
הם קובעים ומשלמים מראש באפליקציה, ומקבלים קוד אישי.|يحجزون ويدفعون مسبقًا في التطبيق، ويحصلون على رمز شخصي.|Они записываются, платят в приложении заранее и получают личный код.|They book and pay ahead in the app, and get a personal code.
צ׳ק-אין עם הקוד|تسجيل الدخول بالرمز|Вход по коду|Check-in with the code
המתאמן מציג את הקוד בכניסה, את/ה מאשר/ת, והתשלום משתחרר אליך.|يعرض المتدرب الرمز عند الدخول، تؤكدونه، ويُحوَّل المبلغ إليكم.|Клиент показывает код на входе, вы подтверждаете, и оплата переходит к вам.|The trainee shows the code at the door, you confirm it, and the payment is released to you.
3 חודשים ראשונים: הכול שלך|أول 3 أشهر: كل شيء لكم|Первые 3 месяца: всё ваше|First 3 months: it's all yours
כל התשלום מגיע אליך, בלי עמלה. גם אחר כך משלמים רק על מי שהגיע דרכנו.|كل المبلغ يصل إليكم بدون عمولة. وبعدها أيضًا تدفعون فقط عمّن وصل عن طريقنا.|Вся оплата достаётся вам, без комиссии. И потом вы платите только за тех, кто пришёл через нас.|The full payment is yours, with no commission. After that too, you pay only for people who came through us.
מחיר|السعر|Цена|Price
3 חודשים ראשונים בלי עמלה|أول 3 أشهر بدون عمولة|Первые 3 месяца без комиссии|No commission for the first 3 months
משתמשים בהכול, מקבלים מתאמנים, וכל התשלום מגיע אליכם.|تستخدمون كل شيء، تستقبلون متدربين، وكل المبلغ يصل إليكم.|Пользуйтесь всем, принимайте клиентов, и вся оплата достаётся вам.|Use everything, welcome new clients, and the full payment is yours.
ל-3 החודשים הראשונים. הספירה מתחילה רק כשהאפליקציה זמינה ב-App Store והעמוד שלכם מאושר ובאוויר.|لأول 3 أشهر. يبدأ العدّ فقط عندما يتوفّر التطبيق في App Store وتكون صفحتكم معتمدة ومنشورة.|за первые 3 месяца. Отсчёт начнётся, только когда приложение выйдет в App Store, а ваша страница будет одобрена и опубликована.|for the first 3 months. The count starts only once the app is in the App Store and your page is approved and live.
אין מנוי, אין דמי הקמה ואין התחייבות|بدون اشتراك وبدون رسوم تأسيس وبدون التزام|Нет абонплаты, платы за подключение и обязательств|No subscription, no set-up fee and no commitment
פרופיל מלא, אפליקציה לעסקים, צ׳ק-אין ודוחות, הכול כלול|صفحة كاملة، تطبيق للمصالح، تسجيل دخول وتقارير، كل شيء مشمول|Полная страница, приложение для бизнеса, вход по коду и отчёты: всё включено|A full profile, the business app, check-in and reports, all included
אחרי 3 חודשים: עמלה רק על מתאמן שהגיע דרכנו. התנאים לפי סוג העסק, ונסכם אותם אתכם בכתב מראש|بعد 3 أشهر: عمولة فقط عن متدرب وصل عن طريقنا. الشروط بحسب نوع المصلحة، ونتفق عليها معكم خطيًا مسبقًا|После 3 месяцев: комиссия только за клиентов, которые пришли через нас. Условия зависят от типа бизнеса, и мы заранее согласуем их с вами письменно|After 3 months: commission only on clients who came through us. The terms depend on your type of business, and we agree them with you in writing beforehand
עמותות ומלכ״רים: בלי עמלה|الجمعيات والمؤسسات غير الربحية: بدون عمولة|Некоммерческие организации: без комиссии|Nonprofits: no commission
כל מקומות האימון בישראל במקום אחד. בקרוב מחפשים באתר, וקובעים באפליקציה.|كل أماكن التدريب في إسرائيل في مكان واحد. قريبًا تبحثون في الموقع وتحجزون في التطبيق.|Все места для тренировок в Израиле в одном месте. Скоро: поиск на сайте, запись в приложении.|Every place to train in Israel, all in one place. Soon you'll search on the website and book in the app.
מתאמנים|متدربون|Клиентам|Trainees
חיפוש מקום (בקרוב)|البحث عن مكان (قريبًا)|Найти место (скоро)|Find a place (coming soon)
הרשמה מוקדמת לאפליקציה|تسجيل مبكر للتطبيق|Ранняя запись в приложение|Early sign-up for the app
שותפים|شركاء|Партнёрам|Partners
הגישו את העסק|قدّموا مصلحتكم|Добавить бизнес|Submit your business
צרו קשר|تواصلوا معنا|Связаться с нами|Contact us
פיטדאר היא פלטפורמה לחיפוש ולחיבור בלבד, ואינה צד לאימון. ההשתתפות באימון היא באחריות המתאמן/ת בלבד, יחד עם נותן/ת השירות. פיטדאר אינה אחראית לכל נזק, פציעה או בעיה שקורים באימון או בעקבותיו. מומלץ להתייעץ עם רופא לפני שמתחילים פעילות גופנית.|Fitdar هي منصة للبحث والربط فقط، وليست طرفًا في التدريب. المشاركة في التدريب على مسؤولية المتدرب وحده، مع مقدّم الخدمة. Fitdar غير مسؤولة عن أي ضرر أو إصابة أو مشكلة تحدث خلال التدريب أو بسببه. يُنصح باستشارة طبيب قبل البدء بنشاط بدني.|Fitdar помогает только искать и находить друг друга и не является стороной тренировки. Участие в тренировке происходит под ответственность клиента и того, кто оказывает услугу. Fitdar не отвечает за ущерб, травмы и проблемы во время тренировки или после неё. Перед началом занятий советуем проконсультироваться с врачом.|Fitdar is a platform for searching and connecting only, and is not a party to the training. Taking part is the responsibility of the trainee alone, together with the service provider. Fitdar is not responsible for any damage, injury or problem during training or because of it. We recommend talking to a doctor before you start exercising.
© 2026 פיטדאר. כל הזכויות שמורות.|© 2026 Fitdar. كل الحقوق محفوظة.|© 2026 Fitdar. Все права защищены.|© 2026 Fitdar. All rights reserved.
תנאי שימוש|شروط الاستخدام|Условия использования|Terms of use
תנאי שותפים|شروط الشركاء|Условия для партнёров|Partner terms
מדיניות פרטיות|سياسة الخصوصية|Конфиденциальность|Privacy policy
נגישות|إتاحة الوصول|Доступность|Accessibility
העמוד הזה יעלה בקרוב|هذه الصفحة متاحة قريبًا|Эта страница скоро появится|This page is coming soon
פיטדאר|Fitdar|Fitdar|Fitdar
חדר כושר|نادٍ رياضي|Зал|Gym
חדרי כושר|نوادٍ رياضية|Залы|Gyms
קרוספיט|كروسفت|Кроссфит|CrossFit
קרוספיט ופאנקשנל|كروسفت وتدريب وظيفي|Кроссфит и функционал|CrossFit and functional
מאמן/ת אישי/ת|مدرب شخصي|Личный тренер|Personal trainer
מאמנים אישיים|مدربون شخصيون|Личные тренеры|Personal trainers
יוגה|يوغا|Йога|Yoga
פילאטיס|بيلاتس|Пилатес|Pilates
אגרוף ולחימה|ملاكمة وفنون قتال|Бокс и единоборства|Boxing and martial arts
שחייה|سباحة|Плавание|Swimming
גלישה|ركوب الأمواج|Сёрфинг|Surfing
גלישה וסאפ|ركوب الأمواج وSUP|Сёрфинг и SUP|Surfing and SUP
קבוצת ריצה|مجموعة جري|Беговая группа|Running group
קבוצות ריצה|مجموعات جري|Беговые группы|Running groups
ריקוד|رقص|Танцы|Dance
טניס/פאדל|تنس/بادل|Теннис/падел|Tennis/padel
טניס ופאדל|تنس وبادل|Теннис и падел|Tennis and padel
תל אביב-יפו|تل أبيب-يافا|Тель-Авив|Tel Aviv
ירושלים|القدس|Иерусалим|Jerusalem
חיפה|حيفا|Хайфа|Haifa
נצרת|الناصرة|Назарет|Nazareth
באר שבע|بئر السبع|Беэр-Шева|Beer Sheva
נתניה|نتانيا|Нетания|Netanya
אום אל-פחם|أم الفحم|Умм-эль-Фахм|Umm al-Fahm
עכו|عكا|Акко|Acre
ראשון לציון|ريشون لتسيون|Ришон-ле-Цион|Rishon LeZion
רהט|رهط|Рахат|Rahat
טייבה|الطيبة|Тайбе|Tayibe
כפר סבא|كفار سابا|Кфар-Сава|Kfar Saba
אילת|إيلات|Эйлат|Eilat
`;
/* the made-up people and places in the phone mock-ups fit each language */
const MOCK = {
  he: { hi: 'שלום, נועה', where: 'איפה מתאמנים היום?', hint: 'יוגה, כושר, גלישה...', near: 'קרוב אליך', places: ['פאוור האוס', 'סטודיו זית', 'בית הגלים'],
    pick: 'בחרו שעה', slots: ['א׳', 'ג׳', 'ה׳'], book: 'הזמנה', code: 'הקוד שלך לכניסה',
    am: 'בוקר טוב', studio: 'הסטודיו שלך', asks: 'פניות החודש', joined: 'נרשמו', last: 'פניות אחרונות', via: 'דרך Fitdar',
    leads: [['נועה כ.', 'קבעה אימון', 'new'], ['אחמד ס.', 'הגיע', 'in'], ['דניאל ל.', 'נרשם', 'ok'], ['מאיה ר.', 'נרשמה', 'ok']],
    wallet: 'הארנק שלי', credit: 'קרדיט לאימון הבא', any: 'אצל כל שותף', next: 'האימון הבא', class: 'פילאטיס · ג׳ 18:30', streak: 'רצף של 4 שבועות', again: 'לקבוע שוב עם רנא?', at: 'ג׳ 18:30', ref: 'הזמינו חבר: ₪20 לכל אחד',
    coach: 'רנא ח.', job: 'מאמנת אישית · חיפה', years: 'שנות ניסיון', stars: 'דירוג', certs: 'תעודות', modes: ['בסטודיו', 'בחוץ', 'אונליין'], intro: 'שיחת היכרות', solo: 'אימון אישי, 60 דק׳', ask: 'שליחת בקשה' },
  ar: { hi: 'مرحبًا، ليان', where: 'أين نتدرب اليوم؟', hint: 'يوغا، لياقة، أمواج...', near: 'بالقرب منك', places: ['نادي القمة', 'استوديو زيتون', 'بيت الموج'],
    pick: 'اختاروا ساعة', slots: ['الأحد', 'الثلاثاء', 'الخميس'], book: 'حجز', code: 'رمز الدخول',
    am: 'صباح الخير', studio: 'الاستوديو', asks: 'طلبات هذا الشهر', joined: 'اشتركوا', last: 'آخر الطلبات', via: 'عبر Fitdar',
    leads: [['ليان خ.', 'حجزت تدريبًا', 'new'], ['أحمد س.', 'وصل', 'in'], ['كريم ز.', 'اشترك', 'ok'], ['نوعا ك.', 'اشتركت', 'ok']],
    wallet: 'محفظتي', credit: 'رصيد للتدريب القادم', any: 'عند كل شريك', next: 'التدريب القادم', class: 'بيلاتس · الثلاثاء 18:30', streak: '4 أسابيع متتالية', again: 'حجز آخر مع رنا؟', at: 'الثلاثاء', ref: 'ادعوا صديقًا: ₪20 لكل واحد',
    coach: 'رنا ح.', job: 'مدربة شخصية · حيفا', years: 'سنوات خبرة', stars: 'التقييم', certs: 'شهادات', modes: ['في الاستوديو', 'في الخارج', 'أونلاين'], intro: 'مكالمة تعارف', solo: 'تدريب شخصي، 60 دقيقة', ask: 'إرسال طلب' },
  ru: { hi: 'Привет, Анна', where: 'Где тренируемся?', hint: 'Йога, зал, сёрфинг...', near: 'Рядом с вами', places: ['Power House', 'Студия «Олива»', 'Дом волны'],
    pick: 'Выберите время', slots: ['вс', 'вт', 'чт'], book: 'Записаться', code: 'Ваш код для входа',
    am: 'Доброе утро', studio: 'Ваша студия', asks: 'заявок за месяц', joined: 'записались', last: 'Последние заявки', via: 'через Fitdar',
    leads: [['Анна К.', 'Записалась', 'new'], ['Дмитрий Л.', 'Пришёл', 'in'], ['Ноа Ш.', 'Абонемент', 'ok'], ['Игорь С.', 'Абонемент', 'ok']],
    wallet: 'Мой кошелёк', credit: 'Бонусы на тренировку', any: 'у любого партнёра', next: 'Ближайшая тренировка', class: 'Пилатес · вт 18:30', streak: '4 недели подряд', again: 'Снова к Марине?', at: 'вт 18:30', ref: 'Пригласите друга: по ₪20 каждому',
    coach: 'Марина Л.', job: 'Личный тренер · Хайфа', years: 'лет опыта', stars: 'рейтинг', certs: 'диплома', modes: ['В студии', 'На улице', 'Онлайн'], intro: 'Знакомство', solo: 'Личная, 60 мин', ask: 'Отправить запрос' },
  en: { hi: 'Hi, Noa', where: 'Where to train today?', hint: 'Yoga, gym, surfing...', near: 'Near you', places: ['Power House', 'Olive Studio', 'The Wave House'],
    pick: 'Pick a time', slots: ['Sun', 'Tue', 'Thu'], book: 'Book', code: 'Your entry code',
    am: 'Good morning', studio: 'Your studio', asks: 'requests this month', joined: 'joined', last: 'Latest requests', via: 'via Fitdar',
    leads: [['Noa K.', 'Booked', 'new'], ['Ahmad S.', 'Came', 'in'], ['Daniel L.', 'Joined', 'ok'], ['Maya R.', 'Joined', 'ok']],
    wallet: 'My wallet', credit: 'Credits for your next workout', any: 'with any partner', next: 'Next workout', class: 'Pilates · Tue 18:30', streak: '4 weeks in a row', again: 'Book Rana again?', at: 'Tue 18:30', ref: 'Invite a friend: ₪20 each',
    coach: 'Rana H.', job: 'Personal trainer · Haifa', years: 'years coaching', stars: 'rating', certs: 'certificates', modes: ['In a studio', 'Outdoors', 'Online'], intro: 'Intro call', solo: 'One-on-one, 60 min', ask: 'Send a request' }
};
const DICT = Object.fromEntries(TEXT.trim().split('\n').map(line => { const [he, ...rest] = line.split('|'); return [he, rest]; }));
const saved = () => { try { return localStorage.getItem('fitdar-lang'); } catch { return null; } };
const known = l => LANGS.includes(l);
const asked = new URLSearchParams(location.search).get('lang');
const L = {
  ui: known(asked) ? asked : known(saved()) ? saved() : 'he',
  get dir() { return this.ui === 'he' || this.ui === 'ar' ? 'rtl' : 'ltr'; },
  get mock() { return MOCK[this.ui]; },
  /* one text, or one of the four versions of a line */
  t: text => { if (L.ui === 'he') return text; const x = DICT[text.trim().replace(/\s+/g, ' ')]; return x ? x[LANGS.indexOf(L.ui) - 1] : text; },
  pick: versions => versions[LANGS.indexOf(L.ui)] || versions[0],
  /* translates what is on the page, except the parts that carry their own languages */
  page(root) {
    if (L.ui === 'he') return;
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeType === 1 && n.hasAttribute('data-own') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      if (n.nodeType === 3) { if (/[א-ת]/.test(n.data)) n.data = n.data.replace(/\S[\s\S]*\S|\S/, L.t); }
      else for (const a of ['aria-label', 'alt', 'title', 'placeholder']) if (n.hasAttribute(a)) n.setAttribute(a, L.t(n.getAttribute(a)));
    }
  },
  head() {
    const e = document.documentElement; e.lang = L.ui; e.dir = L.dir;
    [document.title] = TITLE[L.ui];
    document.querySelector('meta[name=description]')?.setAttribute('content', TITLE[L.ui][1]);
  },
  set(l) {
    if (!known(l)) return;
    L.ui = l;
    try { localStorage.setItem('fitdar-lang', l); } catch { /* private window: the address still remembers */ }
    const u = new URL(location.href); if (l === 'he') u.searchParams.delete('lang'); else u.searchParams.set('lang', l);
    history.replaceState(history.state, '', u);
    L.head();
  }
};
L.set(L.ui);
window.FitdarLang = L;
})();
