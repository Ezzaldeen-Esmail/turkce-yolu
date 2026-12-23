/* A1 · Points the book teaches in its unit reviews, plus extra sentence-building tasks. Original texts. */
TY.add('a1', {
unit: 0,
lessons: [],
grammar: [
{
  id: 'a1-rica', lesson: 'a1-3c', title: '-(y)Abilir miyim?', en: 'Polite requests', ar: 'الطلب المهذب',
  text: [
    ['Add -(y)abilir miyim? to a verb to ask for permission: Girebilir miyim? (May I come in?)', 'أضف ‎-(y)abilir miyim?‎ إلى الفعل لطلب الإذن: ‏Girebilir miyim?‎ (هل يمكنني الدخول؟)'],
    ['Use -(y)abilir misiniz? to ask someone to do something: Tekrar edebilir misiniz?', 'واستخدم ‎-(y)abilir misiniz?‎ لتطلب من شخص أن يفعل شيئًا: ‏Tekrar edebilir misiniz?']
  ],
  tables: [{ head: ['Verb', 'May I …?', 'Could you …?'], rows: [['al-', 'alabilir miyim?', 'alabilir misiniz?'], ['gir-', 'girebilir miyim?', 'girebilir misiniz?'], ['aç-', 'açabilir miyim?', 'açabilir misiniz?'], ['bekle-', 'bekleyebilir miyim?', 'bekleyebilir misiniz?']] }],
  ex: [['Bir çay alabilir miyim?', 'May I have a tea?', 'هل يمكنني أن آخذ شايًا؟'], ['Pencereyi açabilir misiniz?', 'Could you open the window?', 'هل يمكنك فتح النافذة؟'], ['Yavaş konuşabilir misiniz, lütfen?', 'Could you speak slowly, please?', 'هل يمكنك التحدث ببطء من فضلك؟']],
  notes: [['Learn these as ready phrases now. The full ability form comes in A2, Unit 6.', 'احفظها الآن كعبارات جاهزة، وستدرس الصيغة كاملة في الوحدة السادسة من A2.']],
  mistakes: [['Çay alabilirim mi?', 'Çay alabilir miyim?', 'The personal ending goes on mi.', 'لاحقة الشخص تأتي على mi.']],
  items: [
    ['mc', 'Affedersiniz, buraya otur___ miyim?', ['abilir', 'ebilir', 'yabilir'], 0, 'The last vowel is u, so -abilir.', 'آخر حركة u، إذن ‎-abilir.'],
    ['mc', 'Garsona: “Hesabı alabilir ___, lütfen?”', ['misin', 'miyim', 'mı'], 1, 'You ask for yourself: miyim.', 'تطلب لنفسك: ‏miyim.'],
    ['fill', 'Kapıyı kapat___ misiniz?', 'abilir', 'suffix', 'kapatabilir misiniz?', '‏kapatabilir misiniz?'],
    ['order', 'Bir bardak su alabilir miyim?', 'May I have a glass of water?', 'هل يمكنني أن آخذ كوب ماء؟'],
    ['tr', 'May I come in?', 'هل يمكنني الدخول؟', 'Girebilir miyim?|İçeri girebilir miyim?'],
    ['fix', 'Bir kahve alabilirim mi?', 'Bir kahve alabilir miyim?', 'Move the ending to mi.', 'انقل اللاحقة إلى mi.']
  ]
},
{
  id: 'a1-hepsi', lesson: 'a1-4c', title: 'Hepsi, hepimiz, bütün, herkes', en: 'All, all of us, everyone', ar: 'الكل، كلنا، الجميع',
  text: [
    ['Bütün comes before a plural noun: bütün öğrenciler. Hepsi stands alone: Hepsi geldi.', '‏bütün تأتي قبل اسم جمع: ‏bütün öğrenciler، أما hepsi فتأتي وحدها: ‏Hepsi geldi.'],
    ['Hepimiz means all of us, hepiniz all of you. Herkes means everyone, and its verb is singular.', '‏hepimiz تعني كلنا، و hepiniz كلكم، و herkes الجميع وفعلها مفرد.']
  ],
  tables: [{ head: ['Word', 'Verb', 'Example'], rows: [['hepimiz', 'biz', 'Hepimiz geliyoruz.'], ['hepiniz', 'siz', 'Hepiniz geliyorsunuz.'], ['hepsi', 'o / onlar', 'Hepsi geliyor.'], ['herkes', 'o', 'Herkes geliyor.'], ['bütün + çoğul', 'onlar', 'Bütün öğrenciler geliyor.']] }],
  ex: [['Bütün arkadaşlarım burada.', 'All my friends are here.', 'كل أصدقائي هنا.'], ['Hepimiz çok yorgunuz.', 'We are all very tired.', 'كلنا متعبون جدًا.'], ['Herkes seni bekliyor.', 'Everyone is waiting for you.', 'الجميع ينتظرك.']],
  notes: [['Bütün with a singular noun means “whole”: bütün gün, all day.', 'مع اسم مفرد تعني bütün «كامل»: ‏bütün gün، طوال اليوم.']],
  mistakes: [['Herkes geliyorlar.', 'Herkes geliyor.', 'Herkes takes a singular verb.', '‏herkes فعلها مفرد.'], ['hepsi öğrenciler', 'bütün öğrenciler', 'Use bütün before a noun.', 'استخدم bütün قبل الاسم.']],
  items: [
    ['mc', '___ öğrenciler sınıfta.', ['Hepsi', 'Bütün', 'Herkes'], 1, 'Before a noun: bütün.', 'قبل الاسم: ‏bütün.'],
    ['mc', 'Hepimiz seni ___.', ['özlüyorlar', 'özlüyoruz', 'özlüyorsunuz'], 1, 'Hepimiz goes with biz.', '‏hepimiz مع biz.'],
    ['mc', 'Herkes bugün çok mutlu___.', ['–', 'lar', 'yuz'], 0, 'Herkes is singular, so there is no ending.', '‏herkes مفرد، فلا لاحقة.'],
    ['fill', 'Hep___ hoş geldiniz! (siz)', 'iniz', 'ending', 'hepiniz: all of you.', '‏hepiniz: كلكم.'],
    ['order', 'Bütün komşularımızı çok seviyoruz.', 'We like all our neighbours very much.', 'نحب كل جيراننا كثيرًا.'],
    ['fix', 'Herkes futbol oynuyorlar.', 'Herkes futbol oynuyor.', 'Use a singular verb.', 'استخدم فعلًا مفردًا.']
  ]
},
{
  id: 'a1-zaman', lesson: 'a1-5c', title: 'Sabahleyin, kışın, akşamları', en: 'Time words: in the morning, in winter', ar: 'ظروف الزمن: صباحًا، شتاءً',
  text: [
    ['Parts of the day: sabah(leyin), öğleyin, akşam(leyin), gece(leyin).', 'أوقات اليوم: ‏sabah(leyin), öğleyin, akşam(leyin), gece(leyin).'],
    ['Seasons: yazın and kışın, but ilkbaharda and sonbaharda.', 'الفصول: ‏yazın و kışın، لكن ilkbaharda و sonbaharda.'],
    ['Plural + -ı means “on … in general”: akşamları, pazar günleri.', 'الجمع + ‎-ı‎ يعني عادةً: ‏akşamları, pazar günleri.']
  ],
  tables: [{ head: ['When?', 'Every time'], rows: [['bu sabah', 'sabahları'], ['bu akşam', 'akşamları'], ['pazar günü', 'pazar günleri'], ['bu hafta sonu', 'hafta sonları']] }],
  ex: [['Kışın çok kar yağıyor.', 'It snows a lot in winter.', 'يتساقط الثلج كثيرًا في الشتاء.'], ['İlkbaharda parklar çok güzel.', 'The parks are lovely in spring.', 'الحدائق جميلة جدًا في الربيع.'], ['Akşamları yürüyüş yapıyorum.', 'I go for a walk in the evenings.', 'أتمشى في المساء.']],
  notes: [['Months take -DA: ocakta, haziranda. Years too: 2024’te.', 'الشهور تأخذ ‎-DA: ‏ocakta, haziranda، وكذلك السنوات: ‏2024’te.']],
  mistakes: [['yazda', 'yazın', 'Yaz and kış take -ın.', '‏yaz و kış تأخذان ‎-ın.'], ['ilkbaharın gidiyoruz', 'ilkbaharda gidiyoruz', 'İlkbahar takes -da.', '‏ilkbahar تأخذ ‎-da.']],
  items: [
    ['mc', 'Kış___ kayak yapıyoruz.', ['ta', 'ın', 'ları'], 1, 'Kışın: in winter.', '‏kışın: في الشتاء.'],
    ['mc', 'Sonbahar___ okullar açılıyor.', ['da', 'ın', 'a'], 0, 'Sonbahar takes -da.', '‏sonbahar تأخذ ‎-da.'],
    ['fill', 'Pazar gün___ geç kalkıyorum. (her pazar)', 'leri', 'ending', 'pazar günleri: on Sundays.', '‏pazar günleri: أيام الأحد.'],
    ['order', 'Yazın her gün denize giriyoruz.', 'In summer we swim in the sea every day.', 'في الصيف نسبح في البحر كل يوم.'],
    ['tr', 'in winter', 'في الشتاء', 'kışın'],
    ['fix', 'Yazda hava çok sıcak.', 'Yazın hava çok sıcak.', 'Yaz takes -ın.', '‏yaz تأخذ ‎-ın.']
  ]
}],
build: [
  ['a1-sen-siz', ['build', 'ben / Mısır (-lI)', 'Ben Mısırlıyım.|Mısırlıyım.', 'Say where you are from.', 'قل من أين أنت.']],
  ['a1-bu-su-o', ['build', 'şu / ne (soru)', 'Şu ne?|Şu nedir?', 'Ask about a thing.', 'اسأل عن شيء.']],
  ['a1-loc', ['build', 'telefon / çanta', 'Telefon çantada.', 'Say where the phone is.', 'قل أين الهاتف.']],
  ['a1-var-yok', ['build', 'sınıf / televizyon / (yok)', 'Sınıfta televizyon yok.', 'Say there is no television in the classroom.', 'قل إنه لا يوجد تلفاز في الصف.']],
  ['a1-numbers', ['build', 'ev / üçüncü kat', 'Ev üçüncü katta.', 'Say which floor the flat is on.', 'قل في أي طابق البيت.']],
  ['a1-tobe', ['build', 'biz / öğrenci / (değil)', 'Biz öğrenci değiliz.|Öğrenci değiliz.', 'Say you are not students.', 'قل إنكم لستم طلابًا.']],
  ['a1-iyor', ['build', 'annem / yemek / yap-', 'Annem yemek yapıyor.', 'Use the present tense.', 'استخدم المضارع.']],
  ['a1-dat-abl', ['build', 'ben / ev / çık-', 'Ben evden çıkıyorum.|Evden çıkıyorum.', 'Say you are leaving home.', 'قل إنك تخرج من البيت.']],
  ['a1-istemek', ['build', 'biz / tatil / çık- / istemek', 'Biz tatile çıkmak istiyoruz.|Tatile çıkmak istiyoruz.', 'Say you want to go on holiday.', 'قل إنكم تريدون الذهاب في عطلة.']],
  ['a1-poss', ['build', 'benim / kardeş / Ankara / yaşa-', 'Benim kardeşim Ankara’da yaşıyor.|Kardeşim Ankara’da yaşıyor.', 'Use the present tense.', 'استخدم المضارع.']],
  ['a1-dil', ['build', 'Olga / Rus / Almanca / bil-', 'Olga Rus ve Almanca biliyor.|Olga Rus, Almanca biliyor.', 'Join the two facts with ve.', 'اربط المعلومتين بـ ve.']],
  ['a1-acc', ['build', 'ben / sen / özle-', 'Ben seni özlüyorum.|Seni özlüyorum.', 'Say you miss someone.', 'قل إنك تشتاق إلى شخص.']],
  ['a1-saat', ['build', 'ders / dokuz / on iki / kadar', 'Ders dokuzdan on ikiye kadar.', 'Say from when until when.', 'قل من متى إلى متى.']],
  ['a1-di', ['build', 'dün / ben / sinema / git-', 'Dün ben sinemaya gittim.|Dün sinemaya gittim.|Ben dün sinemaya gittim.', 'Use the past tense.', 'استخدم الماضي.']],
  ['a1-once', ['build', 'ders / sonra / biz / kahve / iç-', 'Dersten sonra biz kahve içiyoruz.|Dersten sonra kahve içiyoruz.|Biz dersten sonra kahve içiyoruz.', 'Use the present tense.', 'استخدم المضارع.']],
  ['a1-beri', ['build', 'iki yıl / ben / İstanbul / yaşa-', 'İki yıldır İstanbul’da yaşıyorum.|İki yıldır ben İstanbul’da yaşıyorum.|Ben iki yıldır İstanbul’da yaşıyorum.|İki yıldan beri İstanbul’da yaşıyorum.|Ben iki yıldan beri İstanbul’da yaşıyorum.', 'Say for how long.', 'قل منذ متى.']],
  ['a1-konum', ['build', 'banka / okul / karşı', 'Banka okulun karşısında.', 'Say the bank is opposite the school.', 'قل إن البنك مقابل المدرسة.']],
  ['a1-ki', ['build', 'masa / kitap / kim (soru)', 'Masadaki kitap kimin?', 'Ask whose the book on the table is.', 'اسأل لمن الكتاب الذي على الطاولة.']],
  ['a1-daha', ['build', 'uçak / tren / hızlı', 'Uçak trenden daha hızlı.|Uçak, trenden daha hızlı.|Uçak trenden hızlı.', 'Compare the two.', 'قارن بين الاثنين.']],
  ['a1-mi', ['build', 'bu / otobüs / Taksim / git- / (soru)', 'Bu otobüs Taksim’e gidiyor mu?', 'Ask about the bus.', 'اسأل عن الحافلة.']]
]
});
