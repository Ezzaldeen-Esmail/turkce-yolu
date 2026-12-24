/* C1 · 1C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-1c', {
tag: 'c1-misti', min: 100, sittings: 3,
can: [['Say what had happened before', 'أن تقول ما كان قد حدث قبل ذلك'], ['Tell a story on two levels of the past', 'أن تحكي قصة على مستويين من الماضي'], ['Choose among four past forms', 'أن تختار بين أربع صيغ للماضي'], ['Write a page of memories', 'أن تكتب صفحة من الذكريات']],
warm: [
  ['a2-mis', ['mc', 'Bak, kar ___! (sabah pencereden)', ['yağmış', 'yağacak', 'yağardı'], 0, 'You see the result.', 'ترى النتيجة.', { no: { 'yağacak': ['It is already lying there.', 'إنه موجود على الأرض.'], 'yağardı': ['That is a habit.', 'هذه عادة.'] } }]],
  ['c1-ardi', ['fill', 'Dedem her gün yürür___.', 'dü', 'past', 'yürür-dü.', 'yürür-dü.', { stem: 'yürür' }]],
  ['c1-acakti', ['tr', 'I was going to come.', 'كنت سآتي.', 'Gelecektim.|Ben gelecektim.']]
],
intro: {
  title: 'Biz seninle tanışmıştık', en: 'We had met before', ar: 'كنا قد تعارفنا من قبل',
  scene: ['A birthday party. Kerem has a feeling that he knows this woman.', 'حفلة عيد ميلاد. لدى كرم شعور بأنه يعرف هذه المرأة.'],
  lines: [
    ['Kerem', 'Affedersin, biz seninle daha önce tanışmış mıydık?', 'Excuse me, had we met before?', 'عذرًا، هل كنا قد تعارفنا من قبل؟'],
    ['Defne', 'Evet. Üç yıl önce trende. Sen uyuyakalmıştın.', 'Yes. Three years ago, on the train. You had fallen asleep.', 'نعم. قبل ثلاث سنوات في القطار. كنت قد غفوت.'],
    ['Kerem', 'Trende mi? Uyandığımda karşımdaki koltuk boştu!', 'On the train? When I woke up the seat opposite me was empty!', 'في القطار؟ عندما استيقظت كان المقعد المقابل خاليًا!'],
    ['Defne', 'Ben bir durak önce inmiştim. Ama cebine bir kâğıt koymuştum.', 'I had got off one stop earlier. But I had put a piece of paper in your pocket.', 'كنت قد نزلت قبل محطة. لكنني كنت قد وضعت ورقة في جيبك.'],
    ['Kerem', 'Kâğıt mı? O ceketi ertesi gün yıkamıştım …', 'A piece of paper? I had washed that jacket the next day …', 'ورقة؟ كنت قد غسلت تلك السترة في اليوم التالي …'],
    ['Defne', 'Neyse ki bu kez konuşuyoruz.', 'Luckily we’re talking this time.', 'لحسن الحظ نحن نتحدث هذه المرة.']
  ],
  notice: [
    ['mc', '“Uyandığımda sen inmiştin.” Which came first?', [['She got off', 'نزلت هي'], ['He woke up', 'استيقظ هو'], ['Both at the same time', 'كلاهما معًا']], 0, '-mIştI: earlier than the other past event.', '‎-mIştI: قبل الحدث الماضي الآخر.', { plain: true, pr: '\u200e“Uyandığımda sen inmiştin.”\u200e أيهما أولًا؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Kerem kâğıdı neden görmedi?', ['Ceketi yıkadı', 'Kâğıdı yırttı', 'Ceketi trende unuttu'], 0, '“O ceketi yıkamıştım.”', '«O ceketi yıkamıştım.»']
  ]
},
rules: [
  { h: ['One step further back: git-miş-ti', 'خطوة أبعد إلى الخلف: ‏git-miş-ti'],
    p: [['-mIş + -tI (after ş always t) + person: gitmiştim, gitmiştin, gitmiştik. Eve geldiğimde herkes uyumuştu: first they fell asleep, then I came.', '‎-mIş + -tI (بعد ş دائمًا t) + الشخص: ‏gitmiştim, gitmiştin, gitmiştik. ‏Eve geldiğimde herkes uyumuştu:‎ ناموا أولًا ثم أتيت.']],
    parts: [[[['uyu', 's', 'sleep', 'ينام'], ['muş', 't', 'done', 'تم'], ['tu', 't', 'past', 'ماضٍ'], ['k', 'e', 'we', 'نحن']], 'we had fallen asleep', 'كنا قد نمنا']],
    check: [['mc', 'Biz geldiğimizde film ___.', ['başlamıştı', 'başlamışdı', 'başlamıştu'], 0, 'başla-mış-tı: it had begun.', '‏başla-mış-tı: كان قد بدأ.', { skill: 'form', no: { 'başlamışdı': ['After ş: t.', 'بعد ş: ‏t.'], 'başlamıştu': ['The last vowel is ı, so -tı.', 'آخر حركة ı فاللاحقة ‎-tı.'] } }]] },
  { h: ['No and question', 'النفي والسؤال'],
    p: [['-mAmIştI: Daha önce hiç görmemiştim. Question: Görmüş müydün? Tanışmış mıydık?', '‎-mAmIştI: ‏Daha önce hiç görmemiştim.‎ والسؤال: ‏Görmüş müydün?‎ ‏Tanışmış mıydık?']],
    check: [['mc', 'O güne kadar hiç uçağa ___.', ['binmemiştim', 'binmişmemiştim', 'binmiştimme'], 0, 'bin-me-miş-ti-m.', '‏bin-me-miş-ti-m.', { skill: 'form', no: { 'binmişmemiştim': ['-miş comes once.', '‎-miş مرة واحدة.'], 'binmiştimme': ['The “no” comes right after the stem.', 'النفي بعد الجذر مباشرة.'] } }]] },
  { h: ['Two moments, two forms', 'لحظتان وصيغتان'],
    p: [['In a story -DI goes forward: Kapıyı açtı, girdi, oturdu. -mIştI looks back: Işıkları açık bırakmıştı. If you only list events in order, -DI is enough.', 'في القصة تمضي ‎-DI إلى الأمام: ‏Kapıyı açtı, girdi, oturdu.‎ وتنظر ‎-mIştI إلى الخلف: ‏Işıkları açık bırakmıştı.‎ وإن سردت الأحداث بترتيبها فـ ‎-DI تكفي.']],
    pair: [['Ben geldiğimde yemek yediler.', 'When I came they ate. (then)', 'عندما أتيت أكلوا. (بعدها)'], ['Ben geldiğimde yemek yemişlerdi.', 'When I came they had eaten. (before)', 'عندما أتيت كانوا قد أكلوا. (قبلها)']],
    check: [['mc', 'Otele vardık ama anahtarı evde ___.', ['unutmuştuk', 'unuturduk', 'unutacaktık'], 0, 'Forgotten before we arrived.', 'نسيناه قبل الوصول.', { skill: 'two', no: { 'unuturduk': ['That is a habit.', 'هذه عادة.'], 'unutacaktık': ['Nobody plans to forget.', 'لا أحد يخطط للنسيان.'] } }]] },
  { h: ['Sana söylemiştim! I told you so', '‏Sana söylemiştim! لقد قلت لك'],
    p: [['It also points to something distant that both know: Hani geçen yaz bir filme gitmiştik … In a shop or office it is polite: Ben randevu almıştım.', 'وتشير أيضًا إلى أمر بعيد يعرفه الطرفان: ‏Hani geçen yaz bir filme gitmiştik …‎ وفي متجر أو دائرة تكون مهذبة: ‏Ben randevu almıştım.']],
    check: [['mc', 'At the hairdresser’s: “Merhaba, ben randevu ___.”', ['almıştım', 'alırdım', 'alacaktım'], 0, 'I have an appointment.', 'لدي موعد.', { pr: 'عند الحلاق: ‏“Merhaba, ben randevu ___.”', skill: 'two', no: { 'alırdım': ['That is a habit.', 'هذه عادة.'], 'alacaktım': ['Then you have none!', 'عندها لا موعد لك!'] } }]] },
  { h: ['Four past forms, four jobs', 'أربع صيغ وأربع وظائف'],
    p: [['Yağmur yağıyordu (the picture). Dedem her akşam radyo dinlerdi (the habit). O gün radyo bozulmuştu (what had happened before). Birden kapı çaldı (the event).', '‏Yağmur yağıyordu (المشهد). ‏Dedem her akşam radyo dinlerdi (العادة). ‏O gün radyo bozulmuştu (ما سبق). ‏Birden kapı çaldı (الحدث).']],
    check: [['mc', 'Dedem her akşam yürüyüşe ___; o akşam ise evde kaldı.', ['çıkardı', 'çıkmıştı', 'çıkıyor'], 0, 'every evening: the habit.', 'كل مساء: العادة.', { skill: 'four', no: { 'çıkmıştı': ['That is one time, before something else.', 'هذه مرة واحدة قبل أمر آخر.'], 'çıkıyor': ['That is now.', 'هذه الآن.'] } }]] }
],
graded: [
  { h: ['1. Before that', '1. قبل ذلك'], ex: [['Uyandığımda güneş doğmuştu.', 'When I woke up the sun had risen.', 'عندما استيقظت كانت الشمس قد أشرقت.'], ['Daha önce hiç kar görmemiştim.', 'I had never seen snow before.', 'لم أكن قد رأيت الثلج من قبل.']] },
  { h: ['2. A reminder', '2. تذكير'], ex: [['Sana söylemiştim!', 'I told you so!', 'لقد قلت لك!'], ['Hani bir kitap vermiştin, onu bitirdim.', 'You know, you had given me a book; I’ve finished it.', 'كنت قد أعطيتني كتابًا، لقد أنهيته.']] },
  { h: ['3. Together with other past forms', '3. مع صيغ الماضي الأخرى'], ex: [['Kapıyı açtım; biri çiçek bırakmıştı.', 'I opened the door; someone had left flowers.', 'فتحت الباب، كان أحدهم قد ترك زهورًا.'], ['Herkes gitmişti, yalnız dedem oturuyordu.', 'Everyone had gone; only my grandfather was sitting there.', 'كان الجميع قد ذهبوا ولم يبقَ جالسًا إلا جدي.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Merhaba, bir masa ayırtmıştım.', 'Hello, I had booked a table.', 'مرحبًا، كنت قد حجزت طاولة.'], ['— Hangi isimle?', 'Under what name?', 'بأي اسم؟'], ['— Lina Haddad, saat sekiz için.', 'Lina Haddad, for eight o’clock.', 'لينا حداد، للساعة الثامنة.'], ['— Buldum. Ama siz dün için ayırtmışsınız!', 'I’ve found it. But you booked for yesterday!', 'وجدتها. لكنكم حجزتم لأمس!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Babamın yıllar önce yazdığı mektubu bulduğumda ev çoktan satılmıştı.', 'When I found the letter that my father had written years ago, the house had long been sold.', 'عندما وجدت الرسالة التي كتبها أبي قبل سنوات كان البيت قد بيع منذ زمن.'], ['Yıllarca aynı sokakta yaşamış, her sabah aynı otobüse binmiş, ama bir kez bile konuşmamıştık.', 'We had lived in the same street for years and taken the same bus every morning, but not once had we talked.', 'كنا قد عشنا سنوات في الشارع نفسه وركبنا الحافلة نفسها كل صباح، لكننا لم نتحدث ولو مرة.']] }
],
coreNote: ['The phrases below make a story come alive. Take five for your own memories.', 'العبارات التالية تحيي القصة. خذ خمسًا منها لذكرياتك.'],
core: [
  { h: ['Beginnings', 'بدايات'], w: [['ilgi duymak', [['müziğe ilgi duydu', 'she took an interest in music', 'اهتمت بالموسيقى']], [['yıldızlara ilgi duymak', 'to be interested in the stars', 'الاهتمام بالنجوم']]], ['ilham vermek', [['bana ilham verdi', 'it inspired me', 'ألهمني']], [['gençlere ilham vermek', 'to inspire the young', 'إلهام الشباب']]], ['merak uyandırmak', [['merak uyandırdı', 'it aroused curiosity', 'أثار الفضول']], [['çocuklarda merak uyandırmak', 'to make children curious', 'إثارة فضول الأطفال']]], ['ümidini kaybetmek', [['ümidini kaybetmedi', 'she didn’t lose hope', 'لم تفقد الأمل']], [['ümidini hiç kaybetmemek', 'never to lose hope', 'ألا يفقد الأمل أبدًا']]]] },
  { h: ['People', 'أشخاص'], w: [['işitme engelli', [['işitme engelliler', 'hearing-impaired people', 'ذوو الإعاقة السمعية']], [['işitme engelli bir çocuk', 'a hearing-impaired child', 'طفل ذو إعاقة سمعية']]], ['isyankâr', [['isyankârdı', 'he was rebellious', 'كان متمردًا']], [['isyankâr bir genç', 'a rebellious youth', 'شاب متمرد']]], ['göç', [['göçten sonra', 'after the migration', 'بعد الهجرة']], [['göç etmek', 'to migrate', 'يهاجر']]], ['piyanist', [['ünlü piyanist', 'the famous pianist', 'عازف البيانو الشهير']], [['genç bir piyanist', 'a young pianist', 'عازفة بيانو شابة']]]] },
  { h: ['Feelings in the body', 'مشاعر في الجسد'], w: [['kalbi küt küt atmak', [['kalbim küt küt atıyordu', 'my heart was pounding', 'كان قلبي يخفق بقوة']], [['Kalbim küt küt atıyor!', 'My heart is pounding!', 'قلبي يخفق بقوة!']]], ['zonklamak', [['dişim zonkluyor', 'my tooth is throbbing', 'سني ينبض ألمًا']], [['başı zonklamak', 'for one’s head to throb', 'ينبض رأسه ألمًا']]], ['doğrulmak', [['yatakta doğruldu', 'he sat up in bed', 'اعتدل في السرير']], [['yavaşça doğrulmak', 'to sit up slowly', 'يعتدل ببطء']]], ['çekip gitmek', [['çekip gitti', 'he just left', 'رحل فجأة']], [['bir gün çekip gitmek', 'to up and leave one day', 'أن يرحل ذات يوم']]]] }
],
extra: [['daha önce', 'before', 'من قبل'], ['çoktan', 'long since, already', 'منذ زمن، بالفعل'], ['o güne kadar', 'until that day', 'حتى ذلك اليوم'], ['yıllar önce', 'years ago', 'قبل سنوات'], ['titreşim', 'vibration', 'اهتزاز'], ['alkış', 'applause', 'تصفيق'], ['rastgele', 'at random', 'عشوائيًا'], ['anı', 'memory, memoir', 'ذكرى']],
guided: [
  ['match', [['gitti', 'he went · ذهب'], ['gitmişti', 'he had gone · كان قد ذهب'], ['giderdi', 'he used to go · كان يذهب عادة'], ['gidiyordu', 'he was going · كان ذاهبًا'], ['gidecekti', 'he was going to go · كان سيذهب']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['mc', 'Durağa koştum ama otobüs çoktan ___.', ['gitmişti', 'giderdi', 'gidecekti'], 0, 'It had gone before.', 'كانت قد ذهبت قبل ذلك.', { skill: 'two', hint: ['çoktan: long before.', '‏çoktan: قبل ذلك بزمن.'], see: ['Uyandığımda güneş doğmuştu.', 'When I woke up the sun had risen.', 'عندما استيقظت كانت الشمس قد أشرقت.'], no: { 'giderdi': ['That is a habit.', 'هذه عادة.'], 'gidecekti': ['Then it would still be there.', 'عندها لكانت ما زالت هناك.'] } }],
  ['fill', 'Kitabı daha önce okumuş___. (ben)', 'tum', 'past, ben', 'okumuş-tu-m.', 'okumuş-tu-m.', { stem: 'okumuş', skill: 'form', hint: ['After ş: t. The last vowel is u.', 'بعد ş: ‏t. وآخر حركة u.'] }],
  ['fill', 'O güne kadar hiç yalnız kalma___. (biz)', 'mıştık', 'had never, biz', 'kal-ma-mış-tı-k.', 'kal-ma-mış-tı-k.', { stem: 'kalma', skill: 'form', hint: ['“no” is there already; now mış + tı + biz.', 'النفي موجود؛ الآن mış + tı + biz.'] }],
  ['order', 'Eve döndüğümde çocuklar çoktan uyumuştu.', 'When I got home the children had long been asleep.', 'عندما عدت إلى البيت كان الأطفال قد ناموا منذ زمن.', { hint: ['The later event first, with -DIğIndA.', 'الحدث اللاحق أولًا مع ‎-DIğIndA.'] }],
  ['mc', 'Bankada: “İyi günler, dün telefonla ___.”', ['aramıştım', 'arardım', 'arayacağım'], 0, 'You remind him of your call.', 'تذكّره باتصالك.', { skill: 'two', hint: ['It is about yesterday, and it matters now.', 'عن أمس وله أهمية الآن.'], no: { 'arardım': ['That is a habit.', 'هذه عادة.'], 'arayacağım': ['Not for yesterday.', 'ليس لأمس.'] } }],
  ['mc', 'Ninem bize her kış masal ___.', ['anlatırdı', 'anlatmıştı', 'anlatıyor'], 0, 'every winter: habit.', 'كل شتاء: عادة.', { skill: 'four', hint: ['Once, or every winter?', 'مرة أم كل شتاء؟'], no: { 'anlatmıştı': ['That is one time, earlier.', 'هذه مرة واحدة سابقة.'], 'anlatıyor': ['That is now.', 'هذه الآن.'] } }],
  ['fill', 'Biz tanışmış ___?', 'mıydık', 'question, biz', 'mı-y-dı-k.', '‏mı-y-dı-k.', { skill: 'form', hint: ['As in yazar mıydık?', 'كما في ‏yazar mıydık?'] }]
],
practice: [
  ['do', 'It happened before I came', 'حدث قبل مجيئي', 'Ben geldiğimde / herkes git-', 'Ben geldiğimde herkes gitmişti.|Ben geldiğimde herkes gitmişti bile.', 'git-miş-ti.', '‏git-miş-ti.', { skill: 'two' }],
  ['do', 'Say “never before”', 'قل «لم … من قبل»', 'Deve sütü iç- (ben)', 'Daha önce hiç deve sütü içmemiştim.|Hiç deve sütü içmemiştim.|Daha önce deve sütü içmemiştim.', 'iç-me-miş-ti-m.', '‏iç-me-miş-ti-m.', { skill: 'form' }],
  ['do', 'Turn it into “had” (the letter came first)', 'حوّلها إلى «كان قد» (الرسالة أولًا)', 'Kapıyı açtım. Postacı mektup bıraktı.', 'Kapıyı açtım; postacı mektup bırakmıştı.|Kapıyı açtım, postacı mektup bırakmıştı.|Kapıyı açtım. Postacı mektup bırakmıştı.|Kapıyı açtığımda postacı mektup bırakmıştı.', 'bırak-mış-tı.', '‏bırak-mış-tı.', { skill: 'two' }],
  ['fill', 'Hani geçen yıl beraber Mardin’e gitmiş___!', 'tik', 'past, biz', 'gitmiş-ti-k.', 'gitmiş-ti-k.', { stem: 'gitmiş', skill: 'form' }],
  ['fill', 'Yağmur başladığında biz çadırı kurma___. (−, biz)', 'mıştık', 'had not', 'kur-ma-mış-tı-k.', 'kur-ma-mış-tı-k.', { stem: 'kurma', skill: 'form' }],
  ['tr', 'I told you so! (söylemek)', 'لقد قلت لك!', 'Sana söylemiştim!|Ben sana söylemiştim!', { skill: 'two' }],
  ['tr', 'When we arrived the film had begun.', 'عندما وصلنا كان الفيلم قد بدأ.', 'Vardığımızda film başlamıştı.|Biz vardığımızda film başlamıştı.|Geldiğimizde film başlamıştı.|Biz geldiğimizde film başlamıştı.', { skill: 'two' }],
  ['tr', 'I had booked a room.', 'كنت قد حجزت غرفة.', 'Bir oda ayırtmıştım.|Oda ayırtmıştım.|Ben bir oda ayırtmıştım.|Bir oda rezerve etmiştim.', { skill: 'two' }],
  ['fix', 'Hiç deniz görmemiştımdim.', 'Hiç deniz görmemiştim.', 'gör-me-miş-ti-m.', '‏gör-me-miş-ti-m.', { skill: 'form' }],
  ['fix', 'Her yaz köye gitmiştik. (habit)', 'Her yaz köye giderdik.', 'every summer: a habit.', 'كل صيف: عادة.', { skill: 'four' }],
  ['build', 'ben / ara- / sen / çık- (-DIğImdA, -mIştI)', 'Ben aradığımda sen çıkmıştın.|Aradığımda çıkmıştın.|Aradığımda sen çıkmıştın.|Seni aradığımda çıkmıştın.|Ben seni aradığımda sen çıkmıştın.', 'You called; the other had already left.', 'اتصلت وكان الآخر قد خرج.', { skill: 'two' }]
],
dictation: [['Uyandığımda güneş doğmuştu.', 'When I woke up the sun had risen.', 'عندما استيقظت كانت الشمس قد أشرقت.'], ['Daha önce hiç kar görmemiştim.', 'I had never seen snow before.', 'لم أكن قد رأيت الثلج من قبل.'], ['Biz tanışmış mıydık?', 'Had we met?', 'هل كنا قد تعارفنا؟']],
readMore: [
  ['mc', 'Which came first?', [['The illness', 'المرض'], ['The first big concert', 'الحفل الكبير الأول'], ['The closing of the practice', 'إغلاق العيادة']], 0, 'She was nine; the concert came twenty years later.', 'كانت في التاسعة، والحفل بعد عشرين سنة.', { plain: true, pr: 'أيها حدث أولًا؟', ask: ['The order of events', 'ترتيب الأحداث'] }],
  ['mc', 'Why does the text end with the father?', [['He was her first listener', 'كان أول مستمع لها'], ['He paid for the concert', 'دفع ثمن الحفل'], ['He sold the piano', 'باع البيانو']], 0, '“Kapıda durmuş, dinlemişti.”', '«Kapıda durmuş, dinlemişti.»', { plain: true, pr: 'لماذا ينتهي النص بالأب؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Tell Elif’s story in six sentences. Use -mIştI at least twice.', 'أغلق النص. احكِ قصة إليف في ست جمل. استخدم ‎-mIştI مرتين على الأقل.'], model: 'Elif Sayar’ın babası dişçiydi. Bekleme odasındaki piyanoyu bir hasta borcuna karşılık bırakmıştı. Elif dört yaşındayken ağlayan bir çocuğu susturmak için tuşlara basmıştı. Dokuz yaşında sol kulağı duyma gücünü kaybetti, ama o titreşimleri dinlemeyi öğrendi. Yıllar sonra büyük bir konserde sahneye ayakkabısız çıktı. Yine de en iyi konseri, babasının kapıda durup dinlediği o gündü.' },
mission: { title: ['The day before everything changed', 'اليوم الذي سبق تغيّر كل شيء'], task: ['Tell a memory in four pictures: the habit, the scene, what had happened before, the event. Aloud first, then in writing.', 'احكِ ذكرى في أربع صور: العادة، المشهد، ما سبق، الحدث. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['How it always was: -(I/A)rdI', 'كيف كان الأمر دائمًا: ‎-(I/A)rdI'], ['That day, the picture: -Iyordu', 'ذلك اليوم، المشهد: ‎-Iyordu'], ['What had already happened: -mIştI', 'ما كان قد حدث: ‎-mIştI'], ['The event: birden … -DI', 'الحدث: ‏birden … -DI'], ['What you know today', 'ما تعرفه اليوم']],
  model: 'Dedem her sabah limana iner, balıkçılarla çay içerdi. Bana da mutlaka bir taş getirirdi; çünkü taş biriktirdiğimi biliyordu. O sabah pencerede onu bekliyordum. Deniz çok sakindi, martılar bile susmuştu. Dedem gece sessizce kalkmış, masaya mavi bir taş bırakmıştı. Kapı çaldı, amcam içeri girdi ve hiçbir şey söylemeden şapkasını çıkardı. O zaman anladım. Dedem hasta olduğunu kimseye söylememişti. Yirmi yıl geçti. Mavi taş hâlâ cebimde; limana inen yolda bazen iki kişilik çay söylüyorum.' },
aloud: ['Sana söylemiştim!', 'Daha önce hiç kar görmemiştim.', 'Bir masa ayırtmıştım.', 'Biz tanışmış mıydık?'],
auto: { min: 65, need: [['end', 2, 'mıştı|mişti|muştu|müştü|mıştım|miştim|muştum|müştüm|mıştık|miştik|muştuk|müştük|mışlardı|mişlerdi|mıştın|miştin', '-mIştI twice', '‎-mIştI مرتين'], ['end', 1, 'rdı|rdi|rdu|rdü|rdım|rdim|rdık|rdik|rduk|zdı|zdi', '-(I/A)rdI', '‎-(I/A)rdI'], ['end', 1, 'yordu|yordum|yorduk|yorlardı', '-Iyordu', '‎-Iyordu']] },
slips: [
  { who: 'ar', bad: 'Geldiğimde o gitti. (kāna qad dhahaba)', good: 'Geldiğimde o gitmişti.', why: ['“Kāna qad …” is exactly -mIştI.', '«كان قد …» هي تمامًا ‎-mIştI.'] },
  { who: 'en', bad: 'Bu filmi görmüştüm. (I have seen it, plain fact)', good: 'Bu filmi gördüm.', why: ['English “have seen” is mostly -DI; -mIştI means “had seen” or a reminder.', '‎-DI للخبر العادي، و ‎-mIştI لـ «كنت قد» أو للتذكير.'] },
  { who: 'all', bad: 'gitmişdi', good: 'gitmişti', why: ['ş is a hard letter: t.', '‏ş حرف مهموس: ‏t.'] },
  { who: 'all', bad: 'Duymuştum ki … (I hear that …, gossip)', good: 'Duydum ki … / … evlenmiş.', why: ['News from others takes -mIş alone.', 'الخبر المنقول يأخذ ‎-mIş وحدها.'] }
],
test: [
  ['mc', 'Pastaneye gittik ama bütün pastalar ___.', ['satılmıştı', 'satılırdı', 'satılacaktı'], 0, 'Sold before we came.', 'بيعت قبل مجيئنا.', { skill: 'two' }],
  ['mc', 'O yaz her gün yüzmeye ___.', ['giderdik', 'gitmiştik', 'gidecektik'], 0, 'every day: a habit.', 'كل يوم: عادة.', { skill: 'four' }],
  ['mc', 'Ben içeri girdiğimde annem telefonda ___.', ['konuşuyordu', 'konuşmuştu', 'konuşurdu'], 0, 'The scene in progress.', 'مشهد مستمر.', { skill: 'four' }],
  ['mc', 'Geçen pazar seni ziyarete ___ ama hastalandım.', ['gelecektim', 'gelmiştim', 'gelirdim'], 0, 'A plan that failed.', 'خطة لم تتحقق.', { skill: 'four' }],
  ['fill', 'Ben o evi yıllar önce sat___.', 'mıştım', 'had, ben', 'sat-mış-tı-m.', 'sat-mış-tı-m.', { stem: 'sat', skill: 'form' }],
  ['fill', 'Bu şarkıyı daha önce duymuş ___? (sen)', 'muydun', 'question, sen', 'mu-y-du-n.', '‏mu-y-du-n.', { skill: 'form' }],
  ['do', 'It happened before I called', 'حدث قبل اتصالي', 'Aradığımda / o yat-', 'Aradığımda o yatmıştı.|Aradığımda yatmıştı.|Ben aradığımda o yatmıştı.', 'yat-mış-tı.', '‏yat-mış-tı.', { skill: 'two' }],
  ['tr', 'I had booked a table.', 'كنت قد حجزت طاولة.', 'Bir masa ayırtmıştım.|Masa ayırtmıştım.|Ben bir masa ayırtmıştım.', { skill: 'two' }],
  ['tr', 'We had never met before.', 'لم نكن قد تعارفنا من قبل.', 'Daha önce hiç tanışmamıştık.|Daha önce tanışmamıştık.|Biz daha önce hiç tanışmamıştık.|Hiç tanışmamıştık.', { skill: 'form' }],
  ['fix', 'Film başlamışdı.', 'Film başlamıştı.', 'After ş: t.', 'بعد ş: ‏t.', { skill: 'form' }]
],
recall: [['When I woke up the sun had risen.', 'عندما استيقظت كانت الشمس قد أشرقت.', 'Uyandığımda güneş doğmuştu.'], ['I told you so!', 'لقد قلت لك!', 'Sana söylemiştim!'], ['I had never seen snow before.', 'لم أكن قد رأيت الثلج من قبل.', 'Daha önce hiç kar görmemiştim.'], ['Had we met?', 'هل كنا قد تعارفنا؟', 'Biz tanışmış mıydık?'], ['I had booked a table.', 'كنت قد حجزت طاولة.', 'Bir masa ayırtmıştım.'], ['The bus had long gone.', 'كانت الحافلة قد ذهبت منذ زمن.', 'Otobüs çoktan gitmişti.'], ['My heart was pounding.', 'كان قلبي يخفق بقوة.', 'Kalbim küt küt atıyordu.']],
skills: { form: ['the form', 'الصيغة'], two: ['before the past', 'ما قبل الماضي'], four: ['choosing among the past forms', 'الاختيار بين صيغ الماضي'] }
});
