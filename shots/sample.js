/* App Store screenshots only, never in a release: a made-up trainee and made-up businesses, in the app's own screens.
 * shots/apply.js puts this at the end of prototype/app.js; App.tsx says which screen and language to show. Nothing is read or saved. */
window.fitdarShot=(shot,lang)=>{
 const at=new Date(2027,0,12,9,41).getTime(),RealDate=Date,off=at-RealDate.now(); /* a Tuesday morning */
 window.Date=class extends RealDate{constructor(...a){a.length?super(...a):super(RealDate.now()+off)}static now(){return RealDate.now()+off}};
 window.fitdarNative=()=>{};
 const LANGS2=lang=='he'?['he','en']:['he',lang];
 const P=__PHOTOS__,L=(he,ar,en,ru)=>({he,ar,en,ru})[lang],week=(a,b,fri='14:00')=>[0,1,2,3,4].map(()=>[a,b]).concat([[a,fri],null]);
 const service=(id,name,price,o={})=>({id,kind:'session',name,price_agorot:price*100,sessions:null,months:null,group_size:8,trial_agorot:null,minutes:50,times:[],platform:null,mode:'place',photo:null,about:null,includes:[],...o});
 const place=(id,name,kind,cats,photo,lat,lng,address,rating,reviews_count,langs,listings,o={})=>({id,name,kind,cat:cats[0],cats,phone:'',lat,lng,photos:P[photo]?[P[photo]]:[],logo:null,certificates:[],city:'חיפה',address,bio:'',langs,open_hours:week('06:30','22:00'),facts:{},team:[],paused:false,house_rules:'',certified:kind=='pt',published:true,submitted_at:null,review_note:null,rating,reviews_count,listings,...o});
 const T={
  reformer:L('פילאטיס מכשירים','بيلاتس على الأجهزة','Reformer Pilates','Пилатес на реформере'),
  galim:L('סטודיו גלים','استوديو أمواج','Galim Studio','Студия «Волны»'),
  hanasi:L('שד׳ הנשיא 112','جادة هنسي 112','112 HaNassi Blvd','бул. ха-Наси, 112')};
 const galim=place('galim',T.galim,'studio',['pilates','yoga'],'pilates',32.8015,34.9885,T.hanasi,4.9,38,LANGS2,[
  service('l1',T.reformer,80,{photo:P.pilates,times:[{day:2,at:'10:30'},{day:2,at:'18:00'},{day:4,at:'18:00'},{day:5,at:'09:00'}],
   about:L('אימון בקבוצה קטנה על מכשירי רפורמר. עובדים על יציבה, כוח ונשימה, בקצב שמתאים לכל אחד.','تدريب بمجموعة صغيرة على أجهزة الريفورمر. نعمل على القوام والقوة والتنفس، بوتيرة تناسب كل شخص.','A small-group class on reformer machines. We work on posture, strength and breathing, at a pace that suits everyone.','Занятие в небольшой группе на реформерах. Работаем над осанкой, силой и дыханием в удобном для каждого темпе.'),
   includes:[L('מגבת ומים','منشفة وماء','Towel and water','Полотенце и вода'),L('מקלחות','حمّامات للاستحمام','Showers','Душевые'),L('ציוד מלא','كل المعدّات','All equipment','Всё оборудование')]}),
  service('l2',L('יוגה בבוקר','يوغا صباحية','Morning yoga','Утренняя йога'),60,{photo:P.studio,times:[{day:0,at:'08:00'},{day:3,at:'08:00'}],group_size:12}),
  service('l3',L('כרטיסייה לפילאטיס','بطاقة دخول للبيلاتس','Pilates pass','Абонемент на пилатес'),690,{kind:'pass',sessions:10,months:4})],
  {bio:L('סטודיו בוטיק קטן על הכרמל. אימונים בקבוצות קטנות על מכשירי רפורמר, למתחילים ולמתקדמים.','استوديو صغير ومميّز على الكرمل. تدريبات بمجموعات صغيرة على أجهزة الريفورمر، للمبتدئين والمتقدمين.','A small boutique studio on Mount Carmel. Small-group reformer classes for beginners and advanced.','Небольшая уютная студия на горе Кармель. Занятия на реформерах в малых группах для новичков и опытных.'),
   photos:[P.pilates,P.studio],facts:{'common.level':['beg','mid'],amenities:['shower','ac','parking']},niches:['reformer']});
 const places=[galim,
  place('box',L('בוקס האוס','بوكس هاوس','Box House','Бокс Хаус'),'gym',['crossfit'],'crossfit',32.8095,34.999,L('הנביאים 20','شارع الأنبياء 20','20 HaNeviim St','ул. ха-Невиим, 20'),4.8,52,LANGS2,[service('b1',L('קרוספיט','كروسفت','CrossFit','Кроссфит'),65,{times:[{day:2,at:'18:30'}]})]),
  place('dana',L('דנה כהן','دانا كوهين','Dana Cohen','Дана Коэн'),'pt',['pt','run'],'pt',32.793,34.986,L('גן האם','حديقة الأم','Gan HaEm Park','парк Ган ха-Эм'),5,27,LANGS2,[service('d1',L('אימון אישי בפארק','تدريب شخصي في الحديقة','Personal training in the park','Персональная тренировка в парке'),180,{group_size:1})]),
  place('yoga',L('יוגה בגינה','يوغا في الحديقة','Yoga in the Garden','Йога в саду'),'group',['yoga'],'yoga',32.8125,34.9785,L('דרך הים 45','طريق البحر 45','45 Derech HaYam','Дерех ха-Ям, 45'),4.9,31,LANGS2,[service('y1',L('יוגה בחוץ','يوغا في الهواء الطلق','Outdoor yoga','Йога на воздухе'),55,{times:[{day:2,at:'17:30'}]})]),
  place('swim',L('שחייה בכרמל','سباحة الكرمل','Carmel Swim','Плавание Кармель'),'group',['swim'],'swim',32.826,34.985,L('בת גלים','بات غاليم','Bat Galim','Бат-Галим'),4.7,19,LANGS2,[service('s1',L('שיעור שחייה','درس سباحة','Swimming lesson','Урок плавания'),90)]),
  place('padel',L('פאדל בצפון','بادل الشمال','North Padel','Падел Север'),'group',['racket'],'racket',32.789,35.006,L('דרך אבא חושי 80','طريق آبا حوشي 80','80 Abba Hushi Ave','просп. Абба Хуши, 80'),4.8,44,LANGS2,[service('p1',L('אימון פאדל','تدريب بادل','Padel session','Тренировка по паделу'),95)]),
  place('ring',L('מועדון הזירה','نادي الحلبة','The Ring Club','Клуб «Ринг»'),'gym',['combat'],'combat',32.8175,34.9945,L('הרצל 60','شارع هرتسل 60','60 Herzl St','ул. Герцля, 60'),4.9,23,LANGS2,[service('r1',L('אגרוף','ملاكمة','Boxing','Бокс'),70,{times:[{day:2,at:'19:00'}]})]),
  place('omar',L('עומר חטיב','عمر خطيب','Omar Khatib','Омар Хатиб'),'pt',['gym','pt'],'gym',32.7996,35.001,L('מוריה 30','موريا 30','30 Moriah Ave','просп. Мория, 30'),4.9,16,LANGS2,[service('o1',L('אימון כוח אישי','تدريب قوة شخصي','Strength training','Силовая тренировка'),170,{group_size:1})])];
 const reviews=[[L('נועה','نور','Maya','Аня'),L('סטודיו קטן ונעים, ושירה שמה לב לכל תנועה. יצאתי עם גב הרבה יותר חופשי.','استوديو صغير ومريح، والمدرّبة تنتبه لكل حركة. خرجت وظهري مرتاح أكثر بكثير.','A small, friendly studio, and the coach notices every movement. My back feels so much better.','Маленькая уютная студия, тренер следит за каждым движением. Спине стало намного легче.'),3]].map(([author,body,n])=>({author,body,stars:5,mine:false,withdrawn:false,created_at:new Date(at-n*864e5).toISOString()}));
 const booked=o=>sampleBooking('galim','approved',{id:'bk',business_id:'galim',business:T.galim,service:T.reformer,photo:P.pilates,address:T.hanasi,phone:'0000000000',price_agorot:8000,starts_at:new Date(2027,0,12,18,0).toISOString(),...o});
 const guest=(id,status,customer,o={})=>booked({id,status,customer,photo:null,...o});
 const partner=shot.startsWith('p-');
 S.ui=lang;
 setUser({id:'shot',email:'',emailFixed:true,first:partner?L('שירה','رنا','Shira','Шира'):L('נועה','نور','Maya','Аня'),last:'',phone:'',photo:'',city:'חיפה',address:'',shareLocation:false,bio:'',sports:['pilates','yoga','crossfit'],goals:['strong'],km:10,friendCode:'',onboarded:true,staff:false,deletion:null,
  business:partner?{...galim,phone:'04-0000000',free_until:null,nonprofit:true,private:{email:'',owner:'',reg:'',signed:null}}:null});
 S.role=partner?'p':'t';S.langs=[lang];S.langsSet=true;S.place='galim';S.svc='l1';S.pin='galim';S.km=10;
 const fill=()=>{
  Object.assign(S,{places,reviews:{biz:'galim',list:reviews},center:{'חיפה':{lat:32.806,lng:34.991}},bk:'bk',services:galim.listings,credits:[],sales:[],busy:'',sheet:'',toast:''});
  S.book={t:shot=='t-home'?[]:[booked()],p:[guest('a1','pending',L('יעל ברק','ياسمين حدّاد','Emma Levy','Мария Левина'),{starts_at:new Date(2027,0,14,18,0).toISOString(),expires_at:new Date(at+24*6e4).toISOString()}),
   guest('a2','approved',L('דניאל מור','سامي نصّار','Daniel Mor','Даниил Мор'),{starts_at:new Date(2027,0,12,10,30).toISOString()}),guest('a3','approved',L('אמל חורי','أمل خوري','Amal Khoury','Амаль Хури')),
   guest('a4','approved',L('מיכל אדר','ليلى سمعان','Michelle Adar','Ольга Белкина')),guest('a5','approved',L('יונתן שגב','كريم زعبي','Jonathan Segev','Илья Маркин'),{starts_at:new Date(2027,0,14,18,0).toISOString()}),guest('a6','approved',L('רותם גל','هبة منصور','Rotem Gal','Ева Гальперина'),{starts_at:new Date(2027,0,15,9,0).toISOString()})]};
  S.news={on:true,denied:false,asked:true,allowed:true,news:[],seen:new Date(at).toISOString()};
  S.w={...S.w,status:{apple:'on'},workouts:[['Running',1,7,42,6.4],['Pilates',2,18,50],['Yoga',5,8,60],['Running',7,7,38,5.8],['Pilates',9,18,50],['Cycling',11,16,75,24.2],['Running',15,7,45,7.1],['Pilates',16,18,50],['Yoga',22,8,60]].map(([type,n,h,minutes,km],i)=>({id:'w'+i,type,start:new Date(2027,0,12-n,h,5).getTime(),minutes,km:km||0,source:'apple',heartRate:km?142:0})),recovery:{sleepMinutes:462,restingHeartRate:58}};
 };
 fill();go(shot);fill();render();
 for(const ms of [1500,3000,5000])setTimeout(()=>dispatchEvent(new Event('resize')),ms); // the safe area is known only a moment after launch, and the map must follow it
};
