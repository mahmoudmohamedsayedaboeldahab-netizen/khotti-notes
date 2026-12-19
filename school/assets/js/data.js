/* بيانات البوابة */
const CDN = 'https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/';

const SUBJECTS = [
  { id:'ar', name:'اللغة العربية', emoji:'📖', c1:'#ff8a3d', c2:'#ff4d8d', tag:'عربي',
    books:[
      {t:'كتاب اللغة العربية', f:'arabic_1sec_t1.pdf', s:'10 م.ب'},
      {t:'النحو', f:'naho_general_TR1_1sec.pdf', s:'24 م.ب'},
      {t:'القصة', f:'Arabic_language_STORY_Sec1_Tr1.pdf', s:'7 م.ب'}
    ]},
  { id:'en', name:'اللغة الإنجليزية', emoji:'🔤', c1:'#5b8cff', c2:'#3ddc97', tag:'إنجليزي',
    books:[
      {t:'كتاب اللغة الإنجليزية', f:'English_1sec_t1.pdf', s:'5 م.ب'},
      {t:'English as a Second Language', f:'English_second_language_secondary1.pdf', s:'3.8 م.ب'}
    ]},
  { id:'fr', name:'اللغة الفرنسية', emoji:'🇫🇷', c1:'#2aa6ff', c2:'#a78bfa', tag:'فرنساوي',
    books:[
      {t:'اللغة الفرنسية (لغة أولى)', f:'Premiere_langue_francaise_Sec1_Tr1.pdf.pdf', s:'14 م.ب'},
      {t:'قصة الفرنساوي', f:'Premiere_langue_francaise_STORY_Sec1_Tr1.pdf', s:'9.8 م.ب'},
      {t:'كتاب التدريبات', f:'Premiere_langue_francaise_WB_Sec1_Tr1.pdf', s:'3.1 م.ب'},
      {t:'الفرنسية (لغة تانية)', f:'Une_deuxieme_langue_francaise_Sec1_Tr1.pdf', s:'23 م.ب'}
    ]},
  { id:'math', name:'الرياضيات', emoji:'➗', c1:'#a78bfa', c2:'#5b8cff', tag:'رياضة',
    books:[
      {t:'الرياضيات (عربي)', f:'Mathematics_AR_Tr1_Secondary.pdf', s:'25 م.ب'},
      {t:'Mathematics (English)', f:'Mathematics_EN_Tr1_Secondary.pdf', s:'28 م.ب'},
      {t:'Mathématiques (Français)', f:'Mathematics_FR_Tr1_Secondary.pdf', s:'32 م.ب'}
    ]},
  { id:'sci', name:'العلوم المتكاملة', emoji:'🔬', c1:'#3ddc97', c2:'#2aa6ff', tag:'علوم',
    books:[
      {t:'العلوم المتكاملة (عربي)', f:'integratedscience_ARABIC_1_Secondary_TR1.pdf', s:'20 م.ب'},
      {t:'Integrated Science (English)', f:'integratedscience_EN_1_Secondary_TR1.pdf', s:'29 م.ب'},
      {t:'Sciences Intégrées (Français)', f:'integratedscience_FR_1_Secondary_TR1.pdf', s:'21 م.ب'}
    ]},
  { id:'hist', name:'التاريخ', emoji:'🏛️', c1:'#e0a84f', c2:'#c0562f', tag:'تاريخ',
    books:[{t:'كتاب التاريخ', f:'History_Sec1_Tr1.pdf', s:'36 م.ب'}]},
  { id:'phil', name:'الفلسفة والمنطق', emoji:'🤔', c1:'#8e7cff', c2:'#4d6bff', tag:'فلسفة',
    books:[{t:'الفلسفة والمنطق', f:'Philosophy_and_Logic_Tr1_1sec.pdf', s:'4.7 م.ب'}]},
  { id:'ict', name:'الحاسب الآلي', emoji:'💻', c1:'#3ddc97', c2:'#0f9b6c', tag:'حاسب',
    books:[
      {t:'ICT (عربي)', f:'ICT_AR__Sec1_Tr1.pdf', s:'6.9 م.ب'},
      {t:'ICT (English)', f:'ICT_EN__Sec1_Tr1.pdf', s:'6.9 م.ب'}
    ]},
  { id:'islam', name:'التربية الدينية الإسلامية', emoji:'🕌', c1:'#2bb673', c2:'#0d7a52', tag:'دين',
    books:[{t:'التربية الدينية الإسلامية (الترمين)', f:'deen_islamy_1sec_t1_t2.pdf', s:'95 م.ب'}]},
  { id:'christ', name:'التربية الدينية المسيحية', emoji:'✝️', c1:'#c9a227', c2:'#8a6d1f', tag:'دين',
    books:[{t:'التربية الدينية المسيحية', f:'Christian_1sec_t1.pdf', s:'31 م.ب'}]},
  { id:'de', name:'اللغة الألمانية', emoji:'🇩🇪', c1:'#f0c419', c2:'#b8860b', tag:'ألماني',
    books:[{t:'Deutsch', f:'Deutschl_anguage_Sec1_Tr1.pdf', s:'12 م.ب'}]},
  { id:'es', name:'اللغة الإسبانية', emoji:'🇪🇸', c1:'#e8503a', c2:'#a8301f', tag:'إسباني',
    books:[{t:'Español', f:'Espanol_language_Sec1_Tr1.pdf', s:'6.1 م.ب'}]},
  { id:'it', name:'اللغة الإيطالية', emoji:'🇮🇹', c1:'#2bb673', c2:'#c0392b', tag:'إيطالي',
    books:[{t:'Italiano', f:'Italiano_language_Sec1_Tr1.pdf', s:'28 م.ب'}]}
];

/* ملفات محفوظة جوه التطبيق */
const PDF_LOCAL = [
  {t:'مراجعة علوم متكاملة: من الخلية للمحيط', d:'مراجعة مصورة على منهج العلوم • PDF', f:'files/science-review-cell-to-ocean.pdf', s:'5 م.ب', emoji:'🔬', c1:'#3ddc97', c2:'#2aa6ff'}
];

/* ملخصات عملتها له */
const PDF_MADE = [
  {t:'قوانين الرياضيات الأساسية', d:'الجبر والهندسة والمثلثات في ورقتين', f:'files/summary-math.pdf', s:'PDF', emoji:'➗', c1:'#a78bfa', c2:'#5b8cff'},
  {t:'النحو: أساسيات الإعراب', d:'المرفوعات والمنصوبات وكان وإن', f:'files/summary-arabic.pdf', s:'PDF', emoji:'📖', c1:'#ff8a3d', c2:'#ff4d8d'},
  {t:'قواعد الإنجليزي المهمة', d:'الأزمنة وحروف الجر والكلمات الشاذة', f:'files/summary-english.pdf', s:'PDF', emoji:'🔤', c1:'#5b8cff', c2:'#3ddc97'},
  {t:'وحدات ورموز العلوم', d:'القياس والرموز والتحويلات', f:'files/summary-science.pdf', s:'PDF', emoji:'⚗️', c1:'#3ddc97', c2:'#12b981'},
  {t:'خطة مذاكرة ناجحة', d:'تنظيم الوقت والحفظ والمراجعة', f:'files/summary-study.pdf', s:'PDF', emoji:'⏰', c1:'#ffb020', c2:'#ff6b6b'}
];

/* مواقع بتجمع ملازم ومراجعات */
const PDF_WEB = [
  {t:'كتب الوزارة مجمّعة (ترم أول)', d:'trackademi.com', u:'https://www.trackademi.com/books/sec-1', emoji:'📚', c1:'#5b8cff', c2:'#a78bfa'},
  {t:'كتب ومراجعات أولى ثانوي', d:'myschool77.com', u:'https://www.myschool77.com/2026/08/download-first-sec-ministry-books-term-1-2027-pdf.html', emoji:'📄', c1:'#ff8a3d', c2:'#ff4d8d'},
  {t:'مكتبة أفدني — كتب أولى ثانوي', d:'eg.afedne.com', u:'https://eg.afedne.com/library/blog/855/%D8%AC%D9%85%D9%8A%D8%B9_%D8%A7%D9%84%D9%83%D8%AA%D8%A8_%D8%A7%D9%84%D8%AF%D8%B1%D8%A7%D8%B3%D9%8A%D8%A9_%D8%A7%D9%84%D8%B5%D9%81_%D8%A7%D9%84%D8%A7%D9%88%D9%84_%D8%A7%D9%84%D8%AB%D8%A7%D9%86%D9%88%D9%8A_%D8%A7%D9%84%D9%81%D8%B5%D9%84_%D8%A7%D9%84%D8%A7%D9%88%D9%84_2027', emoji:'🗂️', c1:'#3ddc97', c2:'#2aa6ff'}
];

/* مواقع */
const SITES = [
  {t:'يوتيوب', d:'youtube.com', u:'https://www.youtube.com/', emoji:'▶️', c1:'#ff3b30', c2:'#b3120c'},
  {t:'تيك توك', d:'tiktok.com', u:'https://www.tiktok.com/', emoji:'🎵', c1:'#25f4ee', c2:'#fe2c55'},
  {t:'واتساب', d:'web.whatsapp.com', u:'https://web.whatsapp.com/', emoji:'💬', c1:'#25d366', c2:'#0d8a45'},
  {t:'فيس بوك', d:'facebook.com', u:'https://www.facebook.com/', emoji:'👍', c1:'#1877f2', c2:'#0b4da2'},
  {t:'جوجل', d:'google.com', u:'https://www.google.com/', emoji:'🔍', c1:'#4285f4', c2:'#34a853'},
  {t:'ويكيبيديا', d:'ar.wikipedia.org', u:'https://ar.wikipedia.org/', emoji:'🌍', c1:'#9aa0a6', c2:'#5f6368'},
  {t:'نجوى', d:'nagwa.com', u:'https://www.nagwa.com/ar/', emoji:'🧮', c1:'#ff8a3d', c2:'#ff4d8d'},
  {t:'كتب الوزارة', d:'trackademi.com', u:'https://www.trackademi.com/books/sec-1', emoji:'📚', c1:'#5b8cff', c2:'#3ddc97'}
];

/* ألعاب جوه التطبيق (أوفلاين) */
const GAMES = [
  {t:'سباق الطريق', d:'اجري وجمع العملات', u:'games/runner.html', emoji:'🏃', c1:'#ff6b6b', c2:'#ff9f43'},
  {t:'مكعبات', d:'ركّب القطع وامسح الصفوف', u:'games/blocks.html', emoji:'🧩', c1:'#5b8cff', c2:'#a78bfa'},
  {t:'٢٠٤٨', d:'اجمع الأرقام المتشابهة', u:'games/2048.html', emoji:'🔢', c1:'#f6b93b', c2:'#e55039'},
  {t:'الثعبان', d:'كل واكبر من غير ما تخبط', u:'games/snake.html', emoji:'🐍', c1:'#3ddc97', c2:'#12b981'},
  {t:'تحدي الحساب', d:'حل أسرع من الوقت', u:'games/math.html', emoji:'➗', c1:'#a78bfa', c2:'#5b8cff'},
  {t:'الذاكرة', d:'طابق الكلمة بمعناها', u:'games/memory.html', emoji:'🧠', c1:'#ff4d8d', c2:'#ff8a3d'}
];

/* ألعاب من النت */
const GAMES_WEB = [
  {t:'Poki', d:'ألعاب مجانية في المتصفح', u:'https://poki.com/', emoji:'🕹️', c1:'#ff6b6b', c2:'#ff9f43'},
  {t:'CrazyGames', d:'ألعاب أونلاين كتير', u:'https://www.crazygames.com/', emoji:'🎯', c1:'#7b61ff', c2:'#ff4d8d'},
  {t:'2048', d:'اللعبة الأصلية', u:'https://play2048.co/', emoji:'🔢', c1:'#f6b93b', c2:'#e55039'},
  {t:'Lichess', d:'شطرنج مجاني', u:'https://lichess.org/', emoji:'♟️', c1:'#4a4a4a', c2:'#1a1a1a'},
  {t:'Smash Karts', d:'عربيات وقتال', u:'https://smashkarts.io/', emoji:'🚗', c1:'#ff8a3d', c2:'#ff4d8d'},
  {t:'Krunker', d:'تصويب أونلاين', u:'https://krunker.io/', emoji:'🔫', c1:'#2aa6ff', c2:'#5b8cff'},
  {t:'Coolmath Games', d:'ألعاب ذكاء', u:'https://www.coolmathgames.com/', emoji:'🧠', c1:'#3ddc97', c2:'#0f9b6c'}
];

const TIPS = [
  'اقرا الدرس ١٠ دقايق، وبعدها اقفل الكتاب واكتب اللي فهمته من غير ما تبص. اللي هتنساه ده بالظبط اللي محتاج ترجعله.',
  'المذاكرة على فترات أحسن من مرة واحدة طويلة: ٢٥ دقيقة مذاكرة و٥ راحة.',
  'حل مسألة بإيدك على ورق، مش بعينك بس. الورق بيكشف اللي انت فاكره إنك فاهمه.',
  'نام ٧ ساعات قبل الامتحان. السهر بيضيّع أكتر من اللي هتكسبه من مراجعة زيادة.',
  'قسّم المنهج لدروس صغيرة، وخلّص درس قبل ما تفتح الموبايل. مكافأة بعد الشغل، مش قبله.',
  'لما تحس إنك مش قادر تركز، قوم اتحرك ٥ دقايق وارجع. أحسن من ساعة بتبص فيها في نفس السطر.'
];
