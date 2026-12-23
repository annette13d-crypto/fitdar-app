// Every town and village in Israel, one per line: Hebrew|English|Arabic|Russian.
// The Hebrew name is what we save. Bigger and Arab towns come first with all four names;
// the rest fall back to English (or Hebrew) where there is no translation yet.
// Names and spelling: official list of localities, via the MIT npm package israel-geolocation.
const TOWNS=`תל אביב-יפו|Tel Aviv-Yafo|تل أبيب-يافا|Тель-Авив — Яффо
ירושלים|Jerusalem|القدس|Иерусалим
חיפה|Haifa|حيفا|Хайфа
נצרת|Nazareth|الناصرة|Назарет
נוף הגליל|Nof HaGalil|نوف هجليل|Ноф-ха-Галиль
ראשון לציון|Rishon LeZion|ريشون لتسيون|Ришон-ле-Цион
פתח תקווה|Petah Tikva|بيتح تكفا|Петах-Тиква
אשדוד|Ashdod|أشدود|Ашдод
נתניה|Netanya|نتانيا|Нетания
באר שבע|Beersheba|بئر السبع|Беэр-Шева
בני ברק|Bnei Brak|بني براك|Бней-Брак
חולון|Holon|حولون|Холон
רמת גן|Ramat Gan|رمات غان|Рамат-Ган
אשקלון|Ashkelon|عسقلان|Ашкелон
רחובות|Rehovot|رحوفوت|Реховот
בת ים|Bat Yam|بات يام|Бат-Ям
בית שמש|Beit Shemesh|بيت شيمش|Бейт-Шемеш
כפר סבא|Kfar Saba|كفار سابا|Кфар-Сава
הרצליה|Herzliya|هرتسليا|Герцлия
חדרה|Hadera|الخضيرة|Хадера
מודיעין-מכבים-רעות|Modi'in-Maccabim-Re'ut|موديعين مكابيم رعوت|Модиин-Маккабим-Реут
לוד|Lod|اللد|Лод
רמלה|Ramla|الرملة|Рамла
רעננה|Ra'anana|رعنانا|Раанана
רהט|Rahat|رهط|Рахат
הוד השרון|Hod HaSharon|هود هشارون|Ход-ха-Шарон
גבעתיים|Givatayim|جفعاتايم|Гиватаим
קריית אתא|Kiryat Ata|كريات آتا|Кирьят-Ата
קריית גת|Kiryat Gat|كريات جات|Кирьят-Гат
קריית ביאליק|Kiryat Bialik|كريات بياليك|Кирьят-Бялик
קריית ים|Kiryat Yam|كريات يام|Кирьят-Ям
קריית מוצקין|Kiryat Motzkin|كريات موتسكين|Кирьят-Моцкин
קריית שמונה|Kiryat Shmona|كريات شمونة|Кирьят-Шмона
קריית מלאכי|Kiryat Malakhi|كريات ملاخي|Кирьят-Малахи
קריית אונו|Kiryat Ono|كريات أونو|Кирьят-Оно
קריית טבעון|Kiryat Tiv'on|كريات طبعون|Кирьят-Тивон
קריית עקרון|Kiryat Ekron|كريات عكرون|Кирьят-Экрон
קריית יערים|Kiryat Ye'arim|كريات يعاريم|Кирьят-Йеарим
קריית ארבע|Kiryat Arba|كريات أربع|Кирьят-Арба
נהריה|Nahariya|نهاريا|Нагария
עכו|Acre|عكا|Акко
אום אל-פחם|Umm al-Fahm|أم الفحم|Умм-эль-Фахм
אילת|Eilat|إيلات|Эйлат
ראש העין|Rosh HaAyin|روش هعاين|Рош-ха-Аин
נס ציונה|Ness Ziona|نيس تسيونا|Нес-Циона
עפולה|Afula|العفولة|Афула
טבריה|Tiberias|طبريا|Тверия
יבנה|Yavne|يفنه|Явне
אלעד|El'ad|إلعاد|Эльад
רמת השרון|Ramat HaSharon|رمات هشارون|Рамат-ха-Шарон
כרמיאל|Karmiel|كرميئيل|Кармиэль
טייבה|Tayibe|الطيبة|Тайбе
שפרעם|Shefa-Amr|شفاعمرو|Шфарам
דימונה|Dimona|ديمونا|Димона
טמרה|Tamra|طمرة|Тамра
נתיבות|Netivot|نتيفوت|Нетивот
סח'נין|Sakhnin|سخنين|Сахнин
אופקים|Ofakim|أوفاكيم|Офаким
אור יהודה|Or Yehuda|أور يهودا|Ор-Йехуда
צפת|Safed|صفد|Цфат
באקה אל-גרביה|Baqa al-Gharbiyye|باقة الغربية|Бака-эль-Гарбия
גבעת שמואל|Giv'at Shmuel|جفعات شموئيل|Гиват-Шмуэль
ערד|Arad|عراد|Арад
שדרות|Sderot|سديروت|Сдерот
טירה|Tira|الطيرة|Тира
יהוד-מונוסון|Yehud-Monosson|يهود مونوسون|Йехуд-Моноссон
עראבה|Arraba|عرابة|Арраба
מגדל העמק|Migdal HaEmek|مجدال هعيمق|Мигдаль-ха-Эмек
טירת כרמל|Tirat Carmel|طيرة الكرمل|Тират-Кармель
כפר יונה|Kfar Yona|كفار يونا|Кфар-Йона
יקנעם עילית|Yokneam Illit|يوكنعام عيليت|Йокнеам-Илит
קלנסווה|Qalansawe|قلنسوة|Калансуа
כפר קאסם|Kafr Qasim|كفر قاسم|Кафр-Касем
נשר|Nesher|نيشر|Нешер
מעלות-תרשיחא|Ma'alot-Tarshiha|معالوت ترشيحا|Маалот-Таршиха
אור עקיבא|Or Akiva|أور عكيفا|Ор-Акива
מע'אר|Maghar|المغار|Маггар
בית שאן|Beit She'an|بيسان|Бейт-Шеан
כפר כנא|Kafr Kanna|كفر كنا|Кафр-Кана
דאלית אל-כרמל|Daliyat al-Karmel|دالية الكرمل|Далият-эль-Кармель
עספיא|Isfiya|عسفيا|Усфия
ערערה|Ar'ara|عرعرة|Арара
ערערה-בנגב|Ar'arat an-Naqab|عرعرة النقب|Арара-ба-Негев
כפר קרע|Kafr Qara|كفر قرع|Кафр-Кара
יפיע|Yafa an-Naseriyye|يافة الناصرة|Яфиа
ריינה|Reineh|الرينة|Рейна
עילוט|Ilut|عيلوط|Илут
עין מאהל|Ein Mahil|عين ماهل|Эйн-Махиль
אכסאל|Iksal|إكسال|Иксаль
דבורייה|Daburiyya|دبورية|Дабурия
משהד|Mashhad|المشهد|Машхад
טורעאן|Tur'an|طرعان|Туран
אעבלין|I'billin|عبلين|Абалин
כאבול|Kabul|كابول|Кабул
כפר מנדא|Kafr Manda|كفر مندا|Кафр-Манда
בועיינה-נוג'ידאת|Bu'eine Nujeidat|البعينة نجيدات|Буэйна-Нуджейдат
עילבון|Eilabun|عيلبون|Эйлабун
דייר חנא|Deir Hanna|دير حنا|Дейр-Ханна
מג'ד אל-כרום|Majd al-Krum|مجد الكروم|Мадждаль-Крум
דייר אל-אסד|Deir al-Asad|دير الأسد|Дейр-эль-Асад
בענה|Bi'ina|البعنة|Биина
נחף|Nahf|نحف|Нахф
ראמה|Rameh|الرامة|Рама
סאג'ור|Sajur|ساجور|Саджур
ג'דיידה-מכר|Jadeidi-Makr|الجديدة المكر|Джудейда-Макр
אבו סנאן|Abu Snan|أبو سنان|Абу-Снан
כפר יאסיף|Kafr Yasif|كفر ياسيف|Кафр-Ясиф
ירכא|Yarka|يركا|Ярка
ג'וליס|Julis|جولس|Джулис
ג'לג'וליה|Jaljulia|جلجولية|Джальджулия
כפר ברא|Kafr Bara|كفر برا|Кафр-Бара
ג'ת|Jatt|جت|Джатт
זמר|Zemer|زيمر|Земер
פוריידיס|Fureidis|الفريديس|Фурейдис
ג'סר א-זרקא|Jisr az-Zarqa|جسر الزرقاء|Джиср-эз-Зарка
אבו גוש|Abu Ghosh|أبو غوش|Абу-Гош
בית ג'ן|Beit Jann|بيت جن|Бейт-Джан
חורפיש|Hurfeish|حرفيش|Хурфейш
פקיעין|Peki'in|البقيعة|Пкиин
ג'ש (גוש חלב)|Jish (Gush Halav)|الجش|Джиш (Гуш-Халав)
מג'דל שמס|Majdal Shams|مجدل شمس|Мадждаль-Шамс
מסעדה|Mas'ade|مسعدة|Масаде
בוקעאתא|Buq'ata|بقعاثا|Буката
ביר אל-מכסור|Bir al-Maksur|بئر المكسور|Бир-эль-Максур
בסמת טבעון|Basmat Tab'un|بسمة طبعون|Басмат-Тавун
זרזיר|Zarzir|زرازير|Зарзир
שעב|Sha'ab|شعب|Шааб
שבלי - אום אל-גנם|Shibli-Umm al-Ghanam|الشبلي أم الغنم|Шибли — Умм-эль-Ганам
נין|Nein|نين|Наин
סולם|Sulam|سولم|Сулам
טובא-זנגריה|Tuba-Zangariyye|طوبا الزنغرية|Туба-Зангария
כסייפה|Kuseife|كسيفة|Ксейфа
חורה|Hura|حورة|Хура
לקיה|Lakiya|اللقية|Лакия
תל שבע|Tel Sheva|تل السبع|Тель-Шева
שגב-שלום|Segev Shalom|شقيب السلام|Сегев-Шалом
זכרון יעקב|Zikhron Ya'akov|زخرون يعقوب|Зихрон-Яаков
פרדס חנה-כרכור|Pardes Hanna-Karkur|برديس حنا كركور|Пардес-Хана-Каркур
בנימינה-גבעת עדה|Binyamina-Giv'at Ada|بنيامينا جفعات عدا|Биньямина-Гиват-Ада
קיסריה|Caesarea|قيسارية|Кейсария
עתלית|Atlit|عتليت|Атлит
גדרה|Gedera|جديرا|Гедера
גן יבנה|Gan Yavne|جان يفنه|Ган-Явне
מזכרת בתיה|Mazkeret Batya|مزكيرت باتيا|Мазкерет-Батья
באר יעקב|Be'er Ya'akov|بئير يعقوب|Беэр-Яаков
שוהם|Shoham|شوهم|Шохам
מבשרת ציון|Mevaseret Zion|مفسيرت تسيون|Мевасерет-Цион
אבן יהודה|Even Yehuda|إيفن يهودا|Эвен-Йехуда
תל מונד|Tel Mond|تل موند|Тель-Монд
קדימה-צורן|Kadima-Zoran|كديما تسوران|Кадима-Цоран
פרדסיה|Pardesiya|برديسيا|Пардесия
כוכב יאיר-צור יגאל|Kokhav Ya'ir-Tzur Yigal|كوخاف يائير تسور يجآل|Кохав-Яир — Цур-Игаль
סביון|Savyon|سافيون|Савьон
גני תקווה|Ganei Tikva|جاني تكفا|Ганей-Тиква
אזור|Azor|أزور|Азор
כפר שמריהו|Kfar Shmaryahu|كفار شمرياهو|Кфар-Шмарьяху
רמת ישי|Ramat Yishai|رمات يشاي|Рамат-Ишай
כפר תבור|Kfar Tavor|كفار تافور|Кфар-Тавор
ראש פינה|Rosh Pina|روش بينا|Рош-Пина
חצור הגלילית|Hatzor HaGlilit|حتسور هجليليت|Хацор-ха-Глилит
קצרין|Katzrin|كتسرين|Кацрин
שלומי|Shlomi|شلومي|Шломи
מטולה|Metula|المطلة|Метула
ירוחם|Yeruham|يروحام|Йерухам
מצפה רמון|Mitzpe Ramon|متسبيه رامون|Мицпе-Рамон
עומר|Omer|عومر|Омер
להבים|Lehavim|لهافيم|Лехавим
מיתר|Meitar|ميتار|Мейтар
אריאל|Ariel|أريئيل|Ариэль
מעלה אדומים|Ma'ale Adumim|معاليه أدوميم|Маале-Адумим
ביתר עילית|Beitar Illit|بيتار عيليت|Бейтар-Илит
מודיעין עילית|Modi'in Illit|موديعين عيليت|Модиин-Илит
אפרת|Efrat|إفرات|Эфрат
חריש|Harish|حريش|Хариш
קציר|Katzir|كتسير|Кацир
רכסים|Rekhasim|ريخاسيم|Рехасим
אבו תלול|Abu Tulul||
אבטין|Ibtin||
אבטליון|Avtalyon||
אביאל|Avi'el||
אביבים|Avivim||
אביגדור|Avigedor||
אביגיל|Avigayil||
אביחיל|Avihayil||
אביטל|Avital||
אביעזר|Avi'ezer||
אבירים|Abbirim||
אבן מנחם|Even Menahem||
אבן ספיר|Even Sappir||
אבן שמואל|Even Shemu'el||
אבני איתן|Avne Etan||
אבני חפץ|Avne Hefez||
אבשלום|Avshalom||
אדורה|Adora||
אדוריים|Adorayim||
אדירים|Addirim||
אדמית|Adamit||
אדרת|Adderet||
אובנת|Ovnat||
אודים|Udim||
אודם|Odem||
אוהד|Ohad||
אום אל-קוטוף|Umm Al-Qutuf||
אום בטין|Umm Batin||
אומן|Omen||
אומץ|Omez||
אור הגנוז|Or Haganuz||
אור הנר|Or Haner||
אורה|Ora||
אורות|Orot||
אורטל|Ortal||
אורים|Urim||
אורנים|Oranim||
אורנית|Oranit||
אושה|Usha||
אחווה|Ahawa||
אחוזם|Ahuzzam||
אחוזת ברק|Ahuzzat Baraq||
אחיה|Ahiya||
אחיהוד|Ahihud||
אחיטוב|Ahituv||
אחיסמך|Ahisamakh||
אחיעזר|Ahi'ezer||
איבי הנחל|Ibbe Hanahal||
איבים|Ibbim||
אייל|Eyal||
איילת השחר|Ayyelet Hashahar||
אילון|Elon||
אילות|Elot||
אילניה|Ilaniyya||
אירוס|Irus||
איתמר|Itamar||
איתן|Etan||
איתנים|Etanim||
אל סייד|Al Sayyid||
אל-עזי|Al-Azy||
אל-עריאן|Al-Aryan||
אל-רום|El-Rom||
אלומה|Alumma||
אלומות|Alummot||
אלון הגליל|Allon Hagalil||
אלון מורה|Elon More||
אלון שבות|Allon Shevut||
אלוני אבא|Allone Abba||
אלוני הבשן|Allone Habashan||
אלוני יצחק|Allone Yizhaq||
אלונים|Allonim||
אלי-עד|Eli-Ad||
אליאב|Eliav||
אליכין|Elyakhin||
אליפז|Elifaz||
אליפלט|Elifelet||
אליקים|Elyaqim||
אלישיב|Elyashiv||
אלישמע|Elishama||
אלמגור|Almagor||
אלמוג|Almog||
אלעזר|El'azar||
אלפי מנשה|Alfe Menashe||
אלקוש|Elqosh||
אלקנה|Elqana||
אמונים|Emunim||
אמירים|Amirim||
אמנון|Amnun||
אמציה|Amazya||
אניעם|Ani'am||
אספר|Asefar||
אפיק|Afiq||
אפיקים|Afiqim||
אפק|Afeq||
ארבל|Arbel||
ארגמן|Argaman||
ארז|Erez||
ארסוף|Arsuf||
אשבול|Eshbol||
אשבל|Nahal Eshbal||
אשדות יעקב (איחוד)|Ashdot Ya'aqov(Ihud)||
אשדות יעקב (מאוחד)|Ashdot Ya'aqov(Me'uh||
אשחר|Eshhar||
אשכולות|Eshkolot||
אשל הנשיא|Eshel Hanasi||
אשלים|Ashalim||
אשרת|Asherat||
אשתאול|Eshta'ol||
אתגר|Etgar||
באר אורה|Be'er Ora||
באר גנים|Beer Gannim||
באר טוביה|Be'er Tuveya||
באר מילכה|Be'er Milka||
בארות יצחק|Be'erot Yizhaq||
בארותיים|Be'erotayim||
בארי|Be'eri||
בוסתן הגליל|Bustan Hagalil||
בורגתה|Burgeta||
בחן|Bahan||
בטחה|Bitha||
ביצרון|Bizzaron||
ביר הדאג'|Bir Hadage||
ביריה|Biriyya||
בית אורן|Bet Oren||
בית אל|Bet El||
בית אלעזרי|Bet El'azari||
בית אלפא|Bet Alfa||
בית אריה|Bet Arye||
בית ברל|Bet Berl||
בית גוברין|Bet Guvrin||
בית גמליאל|Bet Gamli'el||
בית דגן|Bet Dagan||
בית הגדי|Bet Hagaddi||
בית הלוי|Bet Halevi||
בית הלל|Bet Hillel||
בית העמק|Bet Haemeq||
בית הערבה|Bet Haarava||
בית השיטה|Bet Hashitta||
בית זיד|Bet Zeid||
בית זית|Bet Zayit||
בית זרע|Bet Zera||
בית חוגלה|Bet Hogla||
בית חורון|Bet Horon||
בית חירות|Bet Herut||
בית חלקיה|Bet Hilqiyya||
בית חנן|Bet Hanan||
בית חנניה|Bet Hananya||
בית חשמונאי|Bet Hashmonay||
בית יהושע|Bet Yehoshua||
בית יוסף|Bet Yosef||
בית ינאי|Bet Yannay||
בית יצחק-שער חפר|Bet Yizhaq-Sh. Hefer||
בית יתיר|Bet Yattir||
בית לחם הגלילית|Bet Lehem Hagelilit||
בית מאיר|Bet Me'ir||
בית נחמיה|Bet Nehemya||
בית ניר|Bet Nir||
בית נקופה|Bet Neqofa||
בית עובד|Bet Oved||
בית עוזיאל|Bet Uzzi'el||
בית עזרא|Bet Ezra||
בית עריף|Bet Arif||
בית צבי|Bet Zevi||
בית קמה|Bet Qama||
בית קשת|Bet Qeshet||
בית רבן|Bet Rabban||
בית רימון|Bet Rimmon||
בית שערים|Bet She'arim||
בית שקמה|Bet Shiqma||
ביתן אהרן|Bitan Aharon||
בלפוריה|Balfuriyya||
בן זכאי|Ben Zakkay||
בן עמי|Ben Ammi||
בן שמן (מושב)|Ben Shemen (Moshav)||
בני דקלים|Bne Dkalim||
בני דרום|Bene Darom||
בני דרור|Bene Deror||
בני יהודה|Bene Yehuda||
בני נצרים|Bene Nezarim||
בני עטרות|Bene Atarot||
בני עיש|Bene Ayish||
בני ציון|Bene Ziyyon||
בני ראם|Bene Re'em||
בניה|Benaya||
בסמה|Basma||
בצרה|Bazra||
בצת|Bezet||
בקוע|Beqoa||
בקעות|Beqa'ot||
בר גיורא|Bar Giyyora||
בר יוחאי|Bar Yohay||
בר כוכבא|Bar Kokhva||
ברוכין|Brukhin||
ברור חיל|Beror Hayil||
ברוש|Berosh||
ברכה|Berakha||
ברכיה|Berekhya||
ברעם|Bar'am||
ברק|Baraq||
ברקאי|Barqay||
ברקן|Barqan||
ברקת|Bareqet||
בת הדר|Bat Hadar||
בת חן|Bat Hen||
בת חפר|Bat Hefer||
בת עין|Bat Ayin||
בת שלמה|Bat Shelomo||
גאולי תימן|Ge'ule Teman||
גאולים|Ge'ulim||
גאליה|Ge'alya||
גבולות|Gevulot||
גבים|Gevim||
גבע|Geva||
גבע בנימין|Geva Binyamin||
גבע כרמל|Geva Karmel||
גבעולים|Giv'olim||
גבעון החדשה|Giv'on Hahadasha||
גבעות בר|Geva'ot Bar||
גבעות הרואה|Giv'ot Haro'e||
גבעות עדן|Giv'ot Eden||
גבעת אבני|Giv'at Avni||
גבעת אלה|Giv'at Ela||
גבעת ברנר|Giv'at Brenner||
גבעת השלושה|Giv'at Hashelosha||
גבעת זאב|Giv'at Ze'ev||
גבעת חיים (איחוד)|Giv'at Hayyim (Ihud)||
גבעת חיים (מאוחד)|Giv'at Hayyim(Me'uha||
גבעת חן|Giv'at Hen||
גבעת יואב|Giv'at Yo'av||
גבעת יערים|Giv'at Ye'arim||
גבעת ישעיהו|Giv'at Yesha'yahu||
גבעת כח|Giv'at Koah||
גבעת נילי|Giv'at Nili||
גבעת עוז|Giv'at Oz||
גבעת שמש|Giv'at Shemesh||
גבעת שפירא|Giv'at Shappira||
גבעתי|Giv'ati||
גברעם|Gevar'am||
גבת|Gevat||
גדות|Gadot||
גדיש|Gadish||
גדעונה|Gid'ona||
גודר|Goder||
גונן|Gonen||
גורן|Goren||
גורנות הגליל|Gornot Hagalil||
גזית|Gazit||
גזר|Gezer||
גיאה|Ge'a||
גיבתון|Gibbeton||
גיזו|Gizo||
גילון|Gilon||
גילת|Gilat||
גינוסר|Ginnosar||
גיניגר|Ginnegar||
גינתון|Ginnaton||
גיתה|Gitta||
גיתית|Gittit||
גלאון|Gal'on||
גלגל|Gilgal||
גליל ים|Gelil Yam||
גלעד (אבן יצחק)|Even Yizhaq(Gal'ed)||
גמזו|Gimzo||
גן הדרום|Gan Hadarom||
גן השומרון|Gan Hashomeron||
גן חיים|Gan Hayyim||
גן יאשיה|Gan Yoshiyya||
גן נר|Gan Ner||
גן שורק|Gan Soreq||
גן שלמה|Gan Shelomo||
גן שמואל|Gan Shemu'el||
גנות|Gannot||
גנות הדר|Gannot Hadar||
גני הדר|Ganne Hadar||
גני טל|Ganne Tal||
גני יוחנן|Ganne Yohanan||
גני מודיעין|Ganne Modiin||
גני עם|Ganne Am||
געש|Ga'ash||
געתון|Ga'ton||
גפן|Gefen||
גרופית|Gerofit||
גשור|Geshur||
גשר|Gesher||
גשר הזיו|Gesher Haziw||
גת רימון|Gat Rimmon||
דבורה|Devora||
דביר|Dvir||
דברת|Daverat||
דגניה א'|Deganya Alef||
דגניה ב'|Deganya Bet||
דובב|Dovev||
דולב|Dolev||
דור|Dor||
דורות|Dorot||
דחי|Dahi||
דייר ראפאת|Deir Rafat||
דישון|Dishon||
דליה|Daliyya||
דלתון|Dalton||
דמיידה|Demeide||
דן|Dan||
דפנה|Dafna||
דקל|Deqel||
דריג'את|Derig'at||
האון|Haon||
הבונים|Habonim||
הגושרים|Hagosherim||
הדר עם|Hadar Am||
הודיה|Hodiyya||
הודיות|Hodayot||
הושעיה|Hosha'aya||
הזורע|Hazorea||
הזורעים|Hazore'im||
החותרים|Hahoterim||
היוגב|Hayogev||
הילה|Hilla||
המעפיל|Hama'pil||
הסוללים|Hasolelim||
העוגן|Haogen||
הר אדר|Har Adar||
הר גילה|Har Gillo||
הר עמשא|Har Amasa||
הראל|Har'el||
הרדוף|Harduf||
הררית|Hararit||
ורד יריחו|Wered Yeriho||
ורדון|Wardon||
זבדיאל|Zavdi'el||
זוהר|Zohar||
זיקים|Ziqim||
זיתן|Zetan||
זכריה|Zekharya||
זמרת|Zimrat||
זנוח|Zanoah||
זרועה|Zeru'a||
זרחיה|Zerahya||
ח'ואלד|Khawaled||
חבצלת השרון|Havazzelet Hasharon||
חבר|Hever||
חברון|||
חגור|Hagor||
חגי|Haggai||
חגלה|Hogla||
חד-נס|Had-Nes||
חדיד|Hadid||
חוג'ייראת (ד'הרה)|Hujeirat (Dahra)||
חולדה|Hulda||
חולית|Holit||
חולתה|Hulata||
חוסן|Hosen||
חוסנייה|Hussniyya||
חופית|Hofit||
חוקוק|Huqoq||
חורשים|Horeshim||
חזון|Hazon||
חיבת ציון|Hibbat Ziyyon||
חיננית|Hinnanit||
חירות|Herut||
חלוץ|Haluz||
חלץ|Helez||
חמאם|Hamam||
חמד|Hemed||
חמדיה|Hamadya||
חמדת|Nahal Hemdat||
חמרה|Hamra||
חניאל|Hanni'el||
חניתה|Hanita||
חנתון|Hannaton||
חספין|Haspin||
חפץ חיים|Hafez Hayyim||
חפצי-בה|Hefzi-Bah||
חצב|Hazav||
חצבה|Hazeva||
חצור-אשדוד|Hazor-Ashdod||
חצרים|Hazerim||
חרב לאת|Herev Le'et||
חרוצים|Haruzim||
חרמש|Hermesh||
חרשה|Haresha||
חרשים|Harashim||
חשמונאים|Hashmona'im||
טירת יהודה|Tirat Yehuda||
טירת צבי|Tirat Zevi||
טל מנשה|Tal Menashe||
טל שחר|Tal Shahar||
טל-אל|Tal-El||
טללים|Telalim||
טלמון|Talmon||
טנא|Tene||
טפחות|Tefahot||
יאנוח-ג'ת|Yanuh-Jat||
יבול|Yevul||
יבנאל|Yavne'el||
יגור|Yagur||
יגל|Yagel||
יד בנימין|Yad Binyamin||
יד השמונה|Yad Hashemona||
יד חנה|Yad Hanna||
יד מרדכי|Yad Mordekhay||
יד נתן|Yad Natan||
יד רמבם|Yad Rambam||
ידידה|Yedida||
יהל|Yahel||
יובל|Yuval||
יובלים|Yuvalim||
יודפת|Yodefat||
יונתן|Yonatan||
יושיביה|Yoshivya||
יזרעאל|Yizre'el||
יחיעם|Yehi'am||
יטבתה|Yotvata||
ייטב|Yitav||
יכיני|Yakhini||
ינוב|Yanuv||
ינון|Yinnon||
יסוד המעלה|Yesud Hama'ala||
יסודות|Yesodot||
יסעור|Yas'ur||
יעד|Ya'ad||
יעל|Ya'el||
יעף|Ye'af||
יערה|Ya'ara||
יפית|Yafit||
יפעת|Yif'at||
יפתח|Yiftah||
יצהר|Yizhar||
יציץ|Yaziz||
יקום|Yaqum||
יקיר|Yaqir||
יקנעם (מושבה)|Yoqne'am(Moshava)||
יראון|Yir'on||
ירדנה|Yardena||
ירחיב|Yarhiv||
ירקונה|Yarqona||
ישע|Yesha||
ישעי|Yish'i||
ישרש|Yashresh||
יתד|Yated||
כאוכב אבו אל-היג'א|Kaokab Abu Al-Hija||
כברי|Kabri||
כדורי|Kadoorie||
כדיתה|Kaddita||
כוכב השחר|Kokhav Hashahar||
כוכב יעקב|Kokhav Ya'aqov||
כוכב מיכאל|Kokhav Mikha'el||
כורזים|Korazim||
כחל|Kahal||
כחלה|Kochlea||
כיסופים|Kissufim||
כישור|Kishor||
כליל|Kelil||
כלנית|Kallanit||
כמאנה|||
כמהין|Kemehin||
כמון|Kammon||
כנות|Kannot||
כנף|Kanaf||
כנרת (מושבה)|Kinneret(Moshava)||
כנרת (קבוצה)|Kinneret(Qevuza)||
כסלון|Kesalon||
כסרא-סמיע|Kisra-Sumei||
כעביה-טבאש-חג'אג'רה|Ka'abiyye-Tabbash-Ha||
כפר אביב|Kefar Aviv||
כפר אדומים|Kefar Adummim||
כפר אוריה|Kefar Uriyya||
כפר אחים|Kefar Ahim||
כפר ביאליק|Kefar Bialik||
כפר בילו|Kefar Bilu||
כפר בלום|Kefar Blum||
כפר בן נון|Kefar Bin Nun||
כפר ברוך|Kefar Barukh||
כפר גדעון|Kefar Gid'on||
כפר גלים|Kefar Gallim||
כפר גליקסון|Kefar Glikson||
כפר גלעדי|Kefar Gil'adi||
כפר דניאל|Kefar Daniyyel||
כפר האורנים|Kefar Haoranim||
כפר החורש|Kefar Hahoresh||
כפר המכבי|Kefar Hamakkabi||
כפר הנגיד|Kefar Hanagid||
כפר הנוער הדתי|Kefar Hano'ar Hadati||
כפר הנשיא|Kefar Hanasi||
כפר הס|Kefar Hess||
כפר הראה|Kefar Haro'e||
כפר הריף|Kefar Harif||
כפר ויתקין|Kefar Vitkin||
כפר ורבורג|Kefar Warburg||
כפר ורדים|Kefar Weradim||
כפר זוהרים|Kefar Zoharim||
כפר זיתים|Kefar Zetim||
כפר חבד|Kefar Habad||
כפר חושן|Kefar Hoshen||
כפר חיטים|Kefar Hittim||
כפר חיים|Kefar Hayyim||
כפר חנניה|Kefar Hananya||
כפר חסידים א'|Kefar Hasidim Alef||
כפר חסידים ב'|Kefar Hasidim Bet||
כפר חרוב|Kefar Haruv||
כפר טרומן|Kefar Truman||
כפר ידידיה|Yedidya||
כפר יהושע|Kefar Yehoshua||
כפר יחזקאל|Kefar Yehezqel||
כפר יעבץ|Kefar Ya'bez||
כפר כמא|Kafar Kama||
כפר מונש|Kefar Monash||
כפר מימון|Kefar Maymon||
כפר מלל|Kefar Malal||
כפר מנחם|Kefar Menahem||
כפר מסריק|Kefar Masaryk||
כפר מצר|Kafar Misr||
כפר מרדכי|Kefar Mordekhay||
כפר נטר|Kefar Netter||
כפר סאלד|Kefar Szold||
כפר סילבר|Kefar Silver||
כפר סירקין|Kefar Sirkin||
כפר עזה|Kefar Azza||
כפר עציון|Kefar Ezyon||
כפר פינס|Kefar Pines||
כפר קיש|Kefar Kish||
כפר ראש הנקרה|Kefar Rosh Haniqra||
כפר רוזנואלד (זרעית)|Kefar Rozenwald(Zar.||
כפר רופין|Kefar Ruppin||
כפר רות|Kefar Rut||
כפר שמאי|Kefar Shammay||
כפר שמואל|Kefar Shemu'el||
כפר תפוח|Kefar Tappuah||
כרכום|Karkom||
כרם בן זמרה|Kerem Ben Zimra||
כרם בן שמן|Kerem Ben Shemen||
כרם מהרל|Kerem Maharal||
כרם רעים|Kerem Re'im||
כרם שלום|Kerem Shalom||
כרמי יוסף|Karme Yosef||
כרמי צור|Karme Zur||
כרמי קטיף|Karme Qatif||
כרמיה|Karmiyya||
כרמים|Keramim||
כרמל|Karmel||
לבון|Lavon||
לביא|Lavi||
לבנים|Livnim||
להב|Lahav||
להבות הבשן|Lahavot Habashan||
להבות חביבה|Lahavot Haviva||
לוזית|Luzit||
לוחמי הגיטאות|Lohame Hageta'ot||
לוטם|Lotem||
לוטן|Lotan||
לימן|Liman||
לכיש|Lakhish||
לפיד|Lappid||
לפידות|Lappidot||
לשם|Leshem||
מאור|Ma'or||
מאיר שפיה|Me'ir Shefeya||
מבוא ביתר|Mevo Betar||
מבוא דותן|Mevo Dotan||
מבוא חורון|Mevo Horon||
מבוא חמה|Mevo Hamma||
מבוא מודיעים|Mevo Modi'im||
מבואות ים|Mevo'ot Yam||
מבואות יריחו|Mevo'ot Yeriho||
מבועים|Mabbu'im||
מבטחים|Mivtahim||
מבקיעים|Mavqi'im||
מגדים|Megadim||
מגדל|Migdal||
מגדל עוז|Migdal Oz||
מגדלים|Migdalim||
מגידו|Megiddo||
מגל|Maggal||
מגן|Magen||
מגן שאול|Magen Sha'ul||
מגרון|Migron||
מגשימים|Magshimim||
מדרך עוז|Midrakh Oz||
מדרשת בן גוריון|Midreshet Ben Gurion||
מדרשת רופין|Midreshet Ruppin||
מולדת|Moledet||
מוצא עילית|Moza Illit||
מוקייבלה|Muqeible||
מורן|Moran||
מורשת|Moreshet||
מזור|Mazor||
מזרע|Mizra||
מזרעה|Mazra'a||
מחולה|Mehola||
מחנה הילה|Mahane Hilla||
מחנה טלי|Mahane Tali||
מחנה יהודית|Mahane Yehudit||
מחנה יתיר|Mahane Yattir||
מחנה מרים|Mahane Miryam||
מחנה תל נוף|Mahane Tel Nof||
מחניים|Mahanayim||
מחסיה|Mahseya||
מטע|Matta||
מי עמי|Me Ammi||
מיטב|Metav||
מיטל|Metal||
מייסר|Meiser||
מיצר|Mezar||
מירב|Merav||
מירון|Meron||
מישר|Meshar||
מכורה|Mekhora||
מכחול|Makchul||
מכמורת|Mikhmoret||
מכמנים|Mikhmannim||
מלאה|Mele'a||
מלילות|Melilot||
מלכיה|Malkiyya||
מנוחה|Menuha||
מנוף|Manof||
מנות|Manot||
מנחמיה|Menahemya||
מנרה|Mennara||
מנשית זבדה|Manshiyyet Zabda||
מסד|Massad||
מסדה|Massada||
מסילות|Mesillot||
מסילת ציון|Mesillat Ziyyon||
מסלול|Maslul||
מסעודין אל-עזאזמה|Mas'udin Al-'azazme||
מעברות|Ma'barot||
מעגלים|Ma'galim||
מעגן|Ma'agan||
מעגן מיכאל|Ma'agan Mikha'el||
מעוז חיים|Ma'oz Hayyim||
מעון|Ma'on||
מעונה|Me'ona||
מעיליא|Mi'elya||
מעין ברוך|Ma'yan Barukh||
מעין צבי|Ma'yan Zevi||
מעלה אפרים|Ma'ale Efrayim||
מעלה גלבוע|Ma'ale Gilboa||
מעלה גמלא|Ma'ale Gamla||
מעלה החמישה|Ma'ale Hahamisha||
מעלה לבונה|Ma'ale Levona||
מעלה מכמש|Ma'ale Mikhmas||
מעלה עירון|Ma'ale Iron||
מעלה עמוס|Ma'ale Amos||
מענית|Ma'anit||
מעש|Ma'as||
מפלסים|Mefallesim||
מצובה|Mazzuva||
מצליח|Mazliah||
מצפה|Mizpa||
מצפה אביב|Mizpe Aviv||
מצפה אילן|Mitspe Ilan||
מצפה יריחו|Mizpe Yeriho||
מצפה נטופה|Mizpe Netofa||
מצפה שלם|Mizpe Shalem||
מצר|Mezer||
מקווה ישראל|Miqwe Yisra'el||
מרגליות|Margaliyyot||
מרום גולן|Merom Golan||
מרחב עם|Merhav Am||
מרחביה (מושב)|Merhavya(Moshav)||
מרחביה (קיבוץ)|Merhavya(Qibbuz)||
מרכז שפירא|Merkaz Shappira||
משאבי שדה|Mash'abbe Sade||
משגב דב|Misgav Dov||
משגב עם|Misgav Am||
משואה|Massu'a||
משואות יצחק|Massuot Yizhaq||
משכיות|Maskiyyot||
משמר איילון|Mishmar Ayyalon||
משמר דוד|Mishmar Dawid||
משמר הירדן|Mishmar Hayarden||
משמר הנגב|Mishmar Hanegev||
משמר העמק|Mishmar Haemeq||
משמר השבעה|Mishmar Hashiv'a||
משמר השרון|Mishmar Hasharon||
משמר יהודה|Mishmar Yehuda||
משמרות|Mishmarot||
משמרת|Mishmeret||
משען|Mash'en||
מתן|Mattan||
מתת|Mattat||
מתתיהו|Mattityahu||
נאות גולן|Ne'ot Golan||
נאות הכיכר|Ne'ot Hakikkar||
נאות מרדכי|Ne'ot Mordekhay||
נאות סמדר|Shizzafon||
נאעורה|Na'ura||
נבטים|Nevatim||
נגבה|Negba||
נגוהות|Negohot||
נהורה|Nehora||
נהלל|Nahalal||
נוב|Nov||
נוגה|Nogah||
נוה צוף|Neve Tsuf||
נווה|Nave||
נווה אבות|Newe Avot||
נווה אור|Newe Ur||
נווה אטיב|Newe Ativ||
נווה אילן|Newe Ilan||
נווה איתן|Newe Etan||
נווה דניאל|Newe Daniyyel||
נווה זוהר|Newe Zohar||
נווה זיו|Newe Ziv||
נווה חריף|Newe Harif||
נווה ים|Newe Yam||
נווה ימין|Newe Yamin||
נווה ירק|Newe Yaraq||
נווה מבטח|Newe Mivtah||
נווה מיכאל|Newe Mikha'el||
נווה שלום|Newe Shalom||
נועם|No'am||
נוף איילון|Nof Ayyalon||
נופי פרת|Nofe Prat||
נופים|Nofim||
נופית|Nofit||
נופך|Nofekh||
נוקדים|Noqedim||
נורדיה|Nordiyya||
נורית|Nurit||
נחושה|Nehusha||
נחל עוז|Nahal Oz||
נחלה|Nahala||
נחליאל|Nahali'el||
נחלים|Nehalim||
נחם|Naham||
נחשולים|Nahsholim||
נחשון|Nahshon||
נחשונים|Nahshonim||
נטועה|Netu'a||
נטור|Natur||
נטע|Neta||
נטעים|Neta'im||
נטף|Nataf||
נילי|Nili||
ניצן|Nizzan||
ניצן ב'|Nizzan B||
ניצני סיני|Nizzane Sinay||
ניצני עוז|Nizzane Oz||
ניצנים|Nizzanim||
ניר אליהו|Nir Eliyyahu||
ניר בנים|Nir Banim||
ניר גלים|Nir Gallim||
ניר דוד (תל עמל)|Nir Dawid (Tel Amal)||
ניר חן|Nir Hen||
ניר יפה|Nir Yafe||
ניר יצחק|Nir Yizhaq||
ניר ישראל|Nir Yisra'el||
ניר משה|Nir Moshe||
ניר עוז|Nir Oz||
ניר עם|Nir Am||
ניר עציון|Nir Ezyon||
ניר עקיבא|Nir Aqiva||
ניר צבי|Nir Zevi||
נירים|Nirim||
נירית|Nirit||
נמרוד|Nimrod||
נס הרים|Nes Harim||
נס עמים|Nes Ammim||
נעורים|Ne'urim||
נעלה|Na'ale||
נעמה|Naama||
נען|Na'an||
נערן|Na'aran||
נצר חזני|Nezer Hazzani||
נצר סרני|Nezer Sereni||
נריה|Neriya||
נתיב הגדוד|Netiv Hagedud||
נתיב הלה|Netiv Halamed-He||
נתיב העשרה|Netiv Haasara||
נתיב השיירה|Netiv Hashayyara||
סאסא|Sasa||
סגולה|Segula||
סואעד (חמירה)|Sawa'id (Humayra)||
סוסיה|Suseya||
סופה|Sufa||
סלמה|Sallama||
סלעית|Sal'it||
סמר|Samar||
סנסנה|||
סעד|Sa'ad||
סעוה|Sa'wa||
סער|Sa'ar||
ספיר|Sappir||
סתריה|Sitriyya||
ע'ג'ר|Ghajar||
עבדון|Avdon||
עברון|Evron||
עגור|Agur||
עדי|Adi||
עדי עד|Ade Ad||
עדנים|Adanim||
עוזה|Uza||
עוזייר|Uzeir||
עולש|Olesh||
עופר|Ofer||
עופרה|Ofra||
עוצם|Ozem||
עוקבי (בנו עוקבה)|Uqbi (Banu Uqba)||
עזוז|Ezuz||
עזר|Ezer||
עזריאל|Azri'el||
עזריה|Azarya||
עזריקם|Azriqam||
עטרת|Ateret||
עידן|Iddan||
עיינות|Ayanot||
עין איילה|En Ayyala||
עין אל-אסד|Ein Al-Asad||
עין גב|En Gev||
עין גדי|En Gedi||
עין דור|En Dor||
עין הבשור|En Habesor||
עין הוד|En Hod||
עין החורש|En Hahoresh||
עין המפרץ|En Hamifraz||
עין הנציב|En Hanaziv||
עין העמק|En Haemeq||
עין השופט|En Hashofet||
עין השלושה|En Hashelosha||
עין ורד|En Wered||
עין זיוון|En Ziwan||
עין חוד|Ein Hod||
עין חצבה|En Hazeva||
עין חרוד (איחוד)|En Harod (Ihud)||
עין חרוד (מאוחד)|En Harod(Me'uhad)||
עין יהב|En Yahav||
עין יעקב|En Ya'aqov||
עין כרם-ביס חקלאי|En Karem-B.s.haqla'i||
עין כרמל|En Karmel||
עין נקובא|Ein Naqquba||
עין עירון|En Iron||
עין צורים|En Zurim||
עין קנייא|Ein Qiniyye||
עין ראפה|Ein Rafa||
עין שמר|En Shemer||
עין שריד|En Sarid||
עין תמר|En Tamar||
עינת|Enat||
עיר אובות|Ir Ovot||
עלומים|Alumim||
עלי|Eli||
עלי זהב|Ale Zahav||
עלמה|Alma||
עלמון|Almon||
עמוקה|Amuqqa||
עמיחי|Ammihay||
עמינדב|Amminadav||
עמיעד|Ammi'ad||
עמיעוז|Ammi'oz||
עמיקם|Ammiqam||
עמיר|Amir||
עמנואל|Immanu'el||
עמקה|Amqa||
ענב|Enav||
עצמון שגב|Atsmon-Segev||
עראמשה|Aramsha||
ערב אל נעים|Arrab Al Naim||
ערוגות|Arugot||
עשהאל|Asa'el||
עשרת|Aseret||
עתניאל|Otni'el||
פארן|Paran||
פדואל|Pedu'el||
פדויים|Peduyim||
פדיה|Pedaya||
פוריה - נווה עובד|Poriyya-Newe Oved||
פוריה עילית|Poriyya Illit||
פורת|Porat||
פטיש|Pattish||
פלך|Pelekh||
פלמחים|Palmahim||
פני חבר|Pene Hever||
פסגות|Pesagot||
פסוטה|Fassuta||
פעמי תשז|Pa'ame Tashaz||
פצאל|Peza'el||
פקיעין חדשה|Peqi'in Hadasha||
פרוד|Parod||
פרזון|Perazon||
פרי גן|Peri Gan||
פרשים|Parashim||
פתחיה|Petahya||
צאלים|Ze'elim||
צביה|Zviyya||
צבעון|Ziv'on||
צובה|Zova||
צוחר|Zohar||
צופיה|Zofiyya||
צופים|Zufin||
צופית|Zofit||
צופר|Zofar||
צוקי ים|Shoshannat Haamaqim(||
צוקים|Mahane Bildad||
צור הדסה|Zur Hadassa||
צור יצחק|Zur Yizhaq||
צור משה|Zur Moshe||
צור נתן|Zur Natan||
צוריאל|Zuri'el||
צורית|Zurit||
ציפורי|Zippori||
צלפון|Zelafon||
צנדלה|Sandala||
צפריה|Zafriyya||
צפרירים|Zafririm||
צרופה|Zerufa||
צרעה|Zor'a||
קבוצת יבנה|Qevuzat Yavne||
קדומים|Qedumim||
קדמה|Qedma||
קדמת צבי|Qidmat Zevi||
קדר|Qedar||
קדרון|Qidron||
קדרים|Qaddarim||
קוממיות|Qomemiyyut||
קורנית|Qoranit||
קטורה|Qetura||
קלחים|Qelahim||
קליה|Qalya||
קלע|Qela||
קצר א-סר|||
קרית נטפים|Qiryat Netafim||
קרית ענבים|Qiryat Anavim||
קרית שלמה|Qiryat Shelomo||
קרני שומרון|Qarne Shomeron||
קשת|Qeshet||
ראס אל-עין|Ras Al-Ein||
ראס עלי|Ras Ali||
ראש צורים|Rosh Zurim||
רבבה|Revava||
רבדים|Revadim||
רביבים|Revivim||
רביד|Ravid||
רגבה|Regba||
רגבים|Regavim||
רווחה|Rewaha||
רוויה|Rewaya||
רוח מדבר|Ruah Midbar||
רוחמה|Ruhama||
רומאנה|Rummane||
רומת הייב|Rumat Heib||
רועי|Ro'i||
רותם|Rotem||
רחוב|Rehov||
רחלים|Rehelim||
ריחאניה|Reihaniyye||
ריחן|Rehan||
רימונים|Rimmonim||
רינתיה|Rinnatya||
רם-און|Ram-On||
רמות|Ramot||
רמות השבים|Ramot Hashavim||
רמות מאיר|Ramot Me'ir||
רמות מנשה|Ramot Menashe||
רמות נפתלי|Ramot Naftali||
רמת דוד|Ramat Dawid||
רמת הכובש|Ramat Hakovesh||
רמת הנשיא טראמפ|President Trump Hei||
רמת השופט|Ramat Hashofet||
רמת יוחנן|Ramat Yohanan||
רמת מגשימים|Ramat Magshimim||
רמת צבי|Ramat Zevi||
רמת רזיאל|Ramat Razi'el||
רמת רחל|Ramat Rahel||
רנן|Rannen||
רעים|Re'im||
רקפת|Raqefet||
רשפון|Rishpon||
רשפים|Reshafim||
רתמים|Retamim||
שא-נור|Sa-Nur||
שאר ישוב|She'ar Yashuv||
שבות רחל|Shvut Rahel||
שבי דרום|Shave Darom||
שבי ציון|Shave Ziyyon||
שבי שומרון|Shave Shomeron||
שדה אילן|Sede Ilan||
שדה אליהו|Sede Eliyyahu||
שדה אליעזר|Sede Eli'ezer||
שדה בוקר|Sede Boqer||
שדה דוד|Sede Dawid||
שדה ורבורג|Sede Warburg||
שדה יואב|Sede Yo'av||
שדה יעקב|Sede Ya'aqov||
שדה יצחק|Sede Yizhaq||
שדה משה|Sede Moshe||
שדה נחום|Sede Nahum||
שדה נחמיה|Sede Nehemya||
שדה ניצן|Sede Nizzan||
שדה עוזיהו|Sede Uzziyyahu||
שדה צבי|Sede Zevi||
שדות ים|Sedot Yam||
שדות מיכה|Sedot Mikha||
שדי אברהם|Sede Avraham||
שדי חמד|Sede Hemed||
שדי תרומות|Sede Terumot||
שדמה|Shedema||
שדמות דבורה|Shadmot Devora||
שדמות מחולה|Shadmot Mehola||
שואבה|Sho'eva||
שובה|Shuva||
שובל|Shoval||
שומרה|Shomera||
שומריה|Shomeriyya||
שוקדה|Shoqeda||
שורש|Shoresh||
שורשים|Shorashim||
שושנת העמקים|Shoshannat Haamaqim||
שזור|Shezor||
שחר|Shahar||
שחרות|Shaharut||
שחרית|Shaharit||
שיבולים|Shibbolim||
שיזף|Shezaf||
שיטים|Nahal Shittim||
שייח' דנון|Sheikh Dannun||
שילה|Shilo||
שילת|Shilat||
שכניה|Shekhanya||
שלווה|Shalwa||
שלווה במדבר|Shalva Bamidbar||
שלוחות|Sheluhot||
שלומית|Shlomit||
שמיר|Shamir||
שמרת|Shamerat||
שמשית|Shimshit||
שני|Shani||
שניר|Senir||
שעל|Sha'al||
שעלבים|Sha'alvim||
שער אפרים|Sha'ar Efrayim||
שער הגולן|Sha'ar Hagolan||
שער העמקים|Sha'ar Haamaqim||
שער מנשה|Sha'ar Menashe||
שער שומרון|Sha'ar Shomron||
שפיים|Shefayim||
שפיר|Shafir||
שפר|Shefer||
שקד|Shaqed||
שקף|Sheqef||
שרונה|Sharona||
שריגים (לי-און)|Li-On||
שריד|Sarid||
שרשרת|Sharsheret||
שתולה|Shetula||
שתולים|Shetulim||
תאשור|Te'ashur||
תדהר|Tidhar||
תובל|Tuval||
תומר|Tomer||
תושיה|Tushiyya||
תימורים|Timmorim||
תירוש|Tirosh||
תל יוסף|Tel Yosef||
תל יצחק|Tel Yizhaq||
תל עדשים|Tel Adashim||
תל ציון|Tel Tsiyon||
תל קציר|Tel Qazir||
תל תאומים|Tel Te'omim||
תלם|Telem||
תלמי אליהו|Talme Eliyyahu||
תלמי אלעזר|Talme El'azar||
תלמי בילו|Talme Bilu||
תלמי יוסף|Talme Yosef||
תלמי יחיאל|Talme Yehi'el||
תלמי יפה|Talme Yafe||
תלמים|Telamim||
תמרת|Timrat||
תנובות|Tenuvot||
תעוז|Ta'oz||
תפרח|Tifrah||
תקומה|Tequma||
תקוע|Teqoa||
תרום|Tarum||`.split("\n").map(r=>{const [he,en,ar,ru]=r.split("|");return {he,en,ar,ru}});
