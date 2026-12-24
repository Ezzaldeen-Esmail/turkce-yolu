/* A1 · 6C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md
   Teaches the language of a visit to the doctor. It gives no medical advice. */
TY.enrich('a1-6c', {
tag: 'a1-daha', min: 110, sittings: 4,
can: [['Say what hurts and since when', 'أن تقول ما يؤلمك ومنذ متى'], ['Understand a doctor’s and a pharmacist’s questions', 'أن تفهم أسئلة الطبيب والصيدلي'], ['Compare two things, and name the best one', 'أن تقارن بين شيئين وتذكر الأفضل'], ['Call in sick', 'أن تتصل لتخبر بأنك مريض']],
warm: [
  ['a1-poss', ['fill', 'Benim baş___ ağrıyor.', 'ım', '“my”', 'baş: a, so -ım. You need “my” for every pain.', 'baş: حركة a إذن ‎-ım.‎ تحتاج إلى «ـي» لكل ألم.', { stem: 'baş' }]],
  ['a1-beri', ['tr', 'for three days', 'منذ ثلاثة أيام', 'üç gündür|üç günden beri']],
  ['a1-tamlama', ['mc', 'A doctor for teeth is a … doktoru.', ['diş', 'dişin', 'dişi'], 0, 'A kind of doctor: diş doktoru.', 'نوع من الأطباء: ‏diş doktoru.', { pr: 'طبيب الأسنان هو … doktoru.' }]]
],
intro: {
  title: 'Dünden daha iyi misin?', en: 'Are you better than yesterday?', ar: 'هل أنت أفضل من أمس؟',
  scene: ['Lina has not come to class for two days. Hana calls her.', 'لم تأتِ لينا إلى الدرس منذ يومين فتتصل بها هنا.'],
  lines: [
    ['Hana', 'Lina, geçmiş olsun! Nasılsın?', 'Lina, get well soon! How are you?', 'لينا، سلامتك! كيف حالك؟'],
    ['Lina', 'Dünden daha iyiyim ama boğazım hâlâ ağrıyor.', 'I’m better than yesterday, but my throat still hurts.', 'أنا أفضل من أمس لكن حلقي ما زال يؤلمني.'],
    ['Hana', 'Doktora gittin mi?', 'Did you go to the doctor?', 'هل ذهبتِ إلى الطبيب؟'],
    ['Lina', 'Evet. “Grip” dedi. En çok su ve uyku önemli.', 'Yes. He said it’s flu. Water and sleep are the most important.', 'نعم. قال إنها إنفلونزا. الأهم الماء والنوم.'],
    ['Hana', 'Sana çorba getiriyorum. Mercimek mi, tavuk mu?', 'I’m bringing you soup. Lentil or chicken?', 'سأحضر لك حساء. عدس أم دجاج؟'],
    ['Lina', 'Tavuk çorbası daha iyi. Senin çorban dünyanın en iyi çorbası!', 'Chicken soup is better. Your soup is the best soup in the world!', 'حساء الدجاج أفضل. حساؤك أفضل حساء في العالم!']
  ],
  notice: [
    ['mc', 'Dünden daha iyiyim. Which piece says “than”?', [['-den', '-den'], ['daha', 'daha'], ['-yim', '-yim']], 0, 'dün-den: seen from yesterday. daha means “more”.', '‏dün-den: «من أمس»، كما في العربية «أفضل من أمس». و daha تعني «أكثر».', { plain: true, pr: '‏Dünden daha iyiyim: أي جزء يعني «من» في المقارنة؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Lina’nın neresi ağrıyor?', ['Boğazı', 'Başı', 'Karnı'], 0, '“Boğazım hâlâ ağrıyor.”', '«Boğazım hâlâ ağrıyor.»']
  ]
},
rules: [
  { h: ['It hurts: başım ağrıyor', 'يؤلمني: başım ağrıyor'],
    p: [['Turkish says “my head hurts”: Başım ağrıyor. The part of the body takes “my”, and the verb stays in the third person.', 'التركية تقول «رأسي يؤلم»: ‏Başım ağrıyor.‎ يأخذ عضو الجسم «ـي» ويبقى الفعل للغائب.'], ['Boğaz, throat: boğazım. Karın, stomach, loses a vowel: karnım. Asking: Neren ağrıyor? Where does it hurt?', '‏boğaz حلق: ‏boğazım.‎ ‏karın بطن تفقد حركة: ‏karnım.‎ للسؤال: ‏Neren ağrıyor?‎ أين يؤلمك؟']],
    table: { head: ['Part', 'My … hurts'], rows: [['baş', 'Başım ağrıyor.'], ['diş', 'Dişim ağrıyor.'], ['karın', 'Karnım ağrıyor.'], ['boğaz', 'Boğazım ağrıyor.'], ['kulak', 'Kulağım ağrıyor.']] },
    check: [['mc', 'You have a toothache. You say: …', ['Dişim ağrıyor.', 'Diş ağrıyorum.', 'Dişim ağrıyorum.'], 0, 'The tooth hurts, not “I”.', 'السن هو الذي يؤلم، لا «أنا».', { pr: 'أسنانك تؤلمك فتقول: …', skill: 'pain', no: { 'Diş ağrıyorum.': ['Who hurts? The tooth. And whose tooth?', 'ما الذي يؤلم؟ السن. وسن من؟'], 'Dişim ağrıyorum.': ['The verb goes with the tooth: ağrıyor.', 'الفعل للسن: ‏ağrıyor.'] } }]] },
  { h: ['More than: -DAn daha', 'أكثر من: ‎-DAn daha'],
    p: [['The thing you compare with takes -DAn: Uçak trenden daha hızlı, the plane is faster than the train.', 'ما تقارن به يأخذ ‎-DAn: ‏Uçak trenden daha hızlı‎ الطائرة أسرع من القطار.'], ['The adjective never changes. No “-er”: daha hızlı, daha güzel, daha pahalı. When both know what you compare with, daha alone is enough: Bu daha ucuz.', 'الصفة لا تتغير. وإذا كان المقارَن به معروفًا تكفي daha: ‏Bu daha ucuz.']],
    build: { ends: ['dan', 'den', 'tan', 'ten'], words: [['tren', 'den'], ['Ankara', 'dan'], ['yaz', 'dan'], ['kış', 'tan'], ['ekmek', 'ten'], ['çay', 'dan'], ['otobüs', 'ten']] },
    check: [['suf', 'Bisiklet araba___ daha yavaş.', 'dan', ['dan', 'den', 'da', 'ya'], 'araba: a. “Seen from the car”.', 'araba: حركة a. «من السيارة».', { stem: 'araba', skill: 'more', hint: ['“Than the car”: which case?', '«من السيارة»: أي لاحقة؟'], no: { 'da': ['That is “in the car”.', 'هذه «في السيارة».'], 'ya': ['That is “to the car”.', 'هذه «إلى السيارة».'] } }]] },
  { h: ['The most: en', 'الأكثر: en'],
    p: [['Put en before the adjective: en hızlı, the fastest. Often with a group in -(n)In and -(s)I: sınıfın en çalışkan öğrencisi, the most hard-working student of the class.', 'ضع en قبل الصفة: ‏en hızlı الأسرع. وغالبًا مع مجموعة: ‏sınıfın en çalışkan öğrencisi‎ أكثر طلاب الصف اجتهادًا.'], ['Never en and daha together.', 'لا تجمع en و daha معًا أبدًا.']],
    pair: [['daha iyi', 'better: one of two', 'أفضل: من اثنين'], ['en iyi', 'the best: of all', 'الأفضل: من الجميع']],
    check: [['mc', 'Everest dünyanın ___ yüksek dağı.', ['en', 'daha', 'en daha'], 0, 'Of all mountains: en.', 'من كل الجبال: ‏en.', { skill: 'most', no: { 'daha': ['daha compares two.', '‏daha تقارن بين اثنين.'], 'en daha': ['Choose one of them.', 'اختر واحدة فقط.'] } }]] },
  { h: ['Less, and as … as', 'أقل، ومثل'],
    p: [['Less is daha az: Bugün daha az öksürüyorum, I cough less today. Equal: … kadar: Senin kadar uzunum, I’m as tall as you. Kadar comes again in A2.', 'الأقل daha az: ‏Bugün daha az öksürüyorum‎ أسعل اليوم أقل. والتساوي … kadar: ‏Senin kadar uzunum‎ أنا طويل مثلك. وتعود kadar في A2.']],
    check: [['mc', 'Yesterday 39 degrees, today 37. Ateşim bugün ___.', ['daha düşük', 'daha yüksek', 'en yüksek'], 0, 'düşük is low: lower.', '‏düşük منخفض: أخفض.', { pr: 'أمس 39 درجة واليوم 37. ‏Ateşim bugün ___.', skill: 'more', no: { 'daha yüksek': ['Look at the numbers: it went down.', 'انظر إلى الأرقام: انخفضت.'], 'en yüksek': ['It was highest yesterday.', 'كانت الأعلى أمس.'] } }]] },
  { h: ['At the doctor’s and the pharmacy', 'عند الطبيب وفي الصيدلية'],
    p: [['The doctor asks: Şikâyetiniz nedir? (What is the problem?) Ne zamandır? (Since when?) Ateşiniz var mı? (Do you have a fever?) Alerjiniz var mı? (Do you have an allergy?)', 'يسأل الطبيب: ‏Şikâyetiniz nedir?‎ ما شكواك؟ ‏Ne zamandır?‎ منذ متى؟ ‏Ateşiniz var mı?‎ هل عندك حرارة؟ ‏Alerjiniz var mı?‎ هل عندك حساسية؟'], ['The pharmacist says how to take a medicine: günde iki kez, twice a day; aç karnına, on an empty stomach; tok karnına, after food. If you did not understand, ask: Tekrar edebilir misiniz? In an emergency in Türkiye call 112.', 'يقول الصيدلي كيف تأخذ الدواء: ‏günde iki kez مرتين يوميًا، aç karnına على معدة فارغة، tok karnına بعد الأكل. إذا لم تفهم فاسأل: ‏Tekrar edebilir misiniz?‎ وفي الطوارئ في تركيا اتصل بـ 112.']],
    check: [['mc', 'The pharmacist says “Günde üç kez, tok karnına”. That means …', [['three times a day, after food', 'ثلاث مرات يوميًا بعد الأكل'], ['three times a day, before food', 'ثلاث مرات يوميًا قبل الأكل'], ['every three days, after food', 'كل ثلاثة أيام بعد الأكل']], 0, 'günde: per day; tok: full.', '‏günde: في اليوم؛ ‏tok: شبعان.', { plain: true, pr: 'يقول الصيدلي \u200e“Günde üç kez, tok karnına”\u200e. هذا يعني …', skill: 'health', no: { 'three times a day, before food': ['That is aç karnına. With medicine this difference matters, so ask again if you are not sure.', 'هذه aç karnına. الفرق مهم مع الدواء، فاسأل مرة أخرى إن لم تكن متأكدًا.'], 'every three days, after food': ['günde is “in a day”.', '‏günde تعني «في اليوم».'] } }]] }
],
graded: [
  { h: ['1. Comparing', '1. المقارنة'], ex: [['Ankara İstanbul’dan daha küçük.', 'Ankara is smaller than İstanbul.', 'أنقرة أصغر من إسطنبول.'], ['Bugün hava daha sıcak.', 'It’s warmer today.', 'الجو أدفأ اليوم.'], ['En sevdiğim yemek mantı.', 'My favourite food is mantı.', 'طعامي المفضل المانتي.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Bugün dünden daha iyi değilim.', 'I’m not better today than yesterday.', 'لست اليوم أفضل من أمس.'], ['Ateşim yok ama öksürüyorum.', 'I have no fever, but I’m coughing.', 'ليس عندي حرارة لكنني أسعل.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Neren ağrıyor?', 'Where does it hurt?', 'أين يؤلمك؟'], ['Hangisi daha ucuz?', 'Which one is cheaper?', 'أيهما أرخص؟'], ['En yakın eczane nerede?', 'Where is the nearest pharmacy?', 'أين أقرب صيدلية؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Şikâyetiniz nedir?', 'What is the problem?', 'ما شكواك؟'], ['— Üç gündür karnım ağrıyor.', 'My stomach has hurt for three days.', 'بطني يؤلمني منذ ثلاثة أيام.'], ['— Alerjiniz var mı?', 'Do you have an allergy?', 'هل عندك حساسية؟'], ['— Evet, penisiline alerjim var.', 'Yes, I’m allergic to penicillin.', 'نعم، عندي حساسية من البنسلين.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Bu ilaç daha pahalı ama kutusu daha büyük.', 'This medicine is dearer, but the box is bigger.', 'هذا الدواء أغلى لكن علبته أكبر.'], ['Ailemizin en komik kişisi dayım, en sakin kişisi annem.', 'The funniest person in our family is my uncle, the calmest is my mother.', 'أطرف شخص في عائلتنا خالي وأهدأ شخص أمي.']] }
],
later: ['İşe gelemiyorum. (I can’t come to work.) You need it when you call in sick. The ending -emiyorum comes in A2, unit 6.', '‏İşe gelemiyorum‎ (لا أستطيع المجيء إلى العمل). تحتاجها عندما تتصل لتخبر بمرضك. اللاحقة ‎-emiyorum تأتي في A2 الوحدة 6.', [['gel', 's', 'come', 'جاء'], ['emi', 'x', 'cannot', 'لا يستطيع'], ['yor', 't', 'now', 'الآن'], ['um', 'e', 'I', 'أنا']]],
coreNote: ['Learn the parts of the body with your hand on them.', 'احفظ أعضاء الجسم ويدك عليها.'],
core: [
  { h: ['Body', 'الجسم'], w: [['karın', [['karnım ağrıyor', 'my stomach hurts', 'بطني يؤلمني']], [['karnım aç', 'I’m hungry', 'أنا جائع']]], ['kulak', [['kulağım ağrıyor', 'my ear hurts', 'أذني تؤلمني']], [['kulak ağrısı', 'earache', 'ألم الأذن']]], ['yüz', [['yüzüm', 'my face', 'وجهي']], [['yüzünü yıkamak', 'to wash one’s face', 'غسل الوجه']]]] },
  { h: ['Illness', 'المرض'], w: [['grip', [['grip oldum', 'I’ve got the flu', 'أصبت بالإنفلونزا']], [['grip aşısı', 'the flu vaccine', 'لقاح الإنفلونزا']]], ['reçete', [['reçetem var', 'I have a prescription', 'لدي وصفة']], [['reçete yazmak', 'to write a prescription', 'كتابة وصفة']]], ['öksürmek', [['öksürüyorum', 'I’m coughing', 'أسعل']], [['çok öksürmek', 'to cough a lot', 'السعال كثيرًا']]], ['ağrı kesici', [['bir ağrı kesici', 'a painkiller', 'مسكن']], [['ağrı kesici almak', 'to take a painkiller', 'أخذ مسكن']]]] }
],
extra: [['baş, boğaz', 'head, throat', 'رأس، حلق'], ['ilaç', 'medicine', 'دواء'], ['ateş', 'fever; fire', 'حرارة؛ نار'], ['alerji', 'allergy', 'حساسية'], ['günde iki kez', 'twice a day', 'مرتين يوميًا'], ['aç / tok karnına', 'before / after food', 'قبل / بعد الأكل'], ['düşük, yüksek', 'low, high', 'منخفض، مرتفع'], ['dünya', 'world', 'العالم'], ['hangisi?', 'which one?', 'أيهما؟']],
guided: [
  ['match', [['Başım ağrıyor.', 'head · رأس'], ['Dişim ağrıyor.', 'tooth · سن'], ['Karnım ağrıyor.', 'stomach · بطن'], ['Kulağım ağrıyor.', 'ear · أذن'], ['Boğazım ağrıyor.', 'throat · حلق']], 'Match the pain.', 'صل الألم.'],
  ['suf', 'Nil Nehri Dicle___ daha uzun.', 'den', ['dan', 'den', 'de', 'nin'], 'Dicle ends in e: -den.', 'تنتهي Dicle بـ e: ‎-den.', { stem: 'Dicle', skill: 'more', hint: ['Longer than the Tigris: which case is “than”?', 'أطول من دجلة: أي لاحقة هي «من»؟'], see: ['Uçak trenden daha hızlı.', 'The plane is faster than the train.', 'الطائرة أسرع من القطار.'], no: { 'de': ['That is “in the Tigris”.', 'هذه «في دجلة».'], 'nin': ['That is “of the Tigris”.', 'هذه «لدجلة».'] } }],
  ['mc', 'Üç kardeşiz. ___ büyük benim.', ['En', 'Daha', 'Çok'], 0, 'Of three: en.', 'من ثلاثة: ‏en.', { skill: 'most', hint: ['Of two or of all?', 'من اثنين أم من الجميع؟'], no: { 'Daha': ['There are three of us.', 'نحن ثلاثة.'], 'Çok': ['That only says “very”.', 'هذه تعني «جدًا» فقط.'] } }],
  ['order', 'Boğazım iki gündür ağrıyor.', 'My throat has hurt for two days.', 'حلقي يؤلمني منذ يومين.', { hint: ['What hurts, how long, verb.', 'ما يؤلم، المدة، ثم الفعل.'] }],
  ['mc', '— ___ — Karnım ağrıyor.', ['Şikâyetiniz nedir?', 'Reçeteniz var mı?', 'Hangisi daha iyi?'], 0, 'The doctor’s first question.', 'سؤال الطبيب الأول.', { skill: 'health', hint: ['Who asks this first at the doctor’s?', 'من يسأل هذا أولًا عند الطبيب؟'] }],
  ['fill', 'Bugün hava dün___ daha soğuk.', 'den', '-DAn', 'dün: ü, so -den.', 'dün: حركة ü إذن ‎-den.', { stem: 'dün', skill: 'more', hint: ['Than yesterday.', '«من أمس».'] }],
  ['order', 'Türkiye’nin en kalabalık şehri İstanbul.', 'The most crowded city in Türkiye is İstanbul.', 'أكثر مدن تركيا ازدحامًا إسطنبول.', { hint: ['The group first: Türkiye’nin.', 'المجموعة أولًا: ‏Türkiye’nin.'] }],
  ['fill', 'Bu ilaç günde ___ kez. (2)', 'iki', 'number', 'twice a day', 'مرتين في اليوم', { skill: 'health', hint: ['Write the number as a word.', 'اكتب العدد بالكلمات.'] }]
],
practice: [
  ['fill', 'Benim diş___ ağrıyor, dişçiye gidiyorum.', 'im', '“my”', 'diş: i.', 'diş: حركة i.', { stem: 'diş', skill: 'pain' }],
  ['fill', 'Benim karn___ çok ağrıyor.', 'ım', '“my”', 'karın loses a vowel: karnım.', 'تفقد karın حركة: ‏karnım.', { stem: 'karn', skill: 'pain' }],
  ['fill', 'Limon elma___ daha ekşi.', 'dan', '-DAn', 'elma: a.', 'elma: حركة a.', { stem: 'elma', skill: 'more' }],
  ['do', 'Compare them: which one is bigger?', 'قارن بينهما: أيهما أكبر؟', 'fil / kedi / büyük', 'Fil kediden daha büyük.|Fil kediden büyük.', 'kedi-den daha büyük.', 'kedi-den daha büyük.', { skill: 'more' }],
  ['do', 'Say that it is the best of all', 'قل إنه الأفضل من الجميع', 'iyi bir film', 'en iyi film', 'en + iyi.', 'en + iyi.', { skill: 'most' }],
  ['tr', 'My head hurts.', 'رأسي يؤلمني.', 'Başım ağrıyor.|Benim başım ağrıyor.', { skill: 'pain' }],
  ['tr', 'Today I am better than yesterday.', 'اليوم أنا أفضل من أمس.', 'Bugün dünden daha iyiyim.|Bugün dünden iyiyim.|Ben bugün dünden daha iyiyim.', { skill: 'more' }],
  ['tr', 'Which one is cheaper?', 'أيهما أرخص؟', 'Hangisi daha ucuz?', { skill: 'more' }],
  ['fix', 'Bu en daha güzel şehir.', 'Bu en güzel şehir.|Bu daha güzel şehir.', 'Only one of them.', 'واحدة منهما فقط.', { skill: 'most' }],
  ['fix', 'Başım ağrıyorum.', 'Başım ağrıyor.', 'The head hurts: third person.', 'الرأس يؤلم: للغائب.', { skill: 'pain' }],
  ['build', 'bu / otel / o / otel / ucuz', 'Bu otel o otelden daha ucuz.|Bu otel, o otelden daha ucuz.', 'Say that this hotel is cheaper than that one.', 'قل إن هذا الفندق أرخص من ذاك.', { skill: 'more' }]
],
dictation: [['Üç gündür başım ağrıyor.', 'My head has hurt for three days.', 'رأسي يؤلمني منذ ثلاثة أيام.'], ['Bugün daha iyiyim.', 'I’m better today.', 'أنا أفضل اليوم.'], ['En yakın eczane nerede?', 'Where is the nearest pharmacy?', 'أين أقرب صيدلية؟']],
readMore: [
  ['mc', 'What does the doctor say is the most important medicine?', [['rest', 'الراحة'], ['a syrup', 'شراب'], ['tea', 'الشاي']], 0, '“En önemli ilaç dinlenmek!”', '«En önemli ilaç dinlenmek!»', { plain: true, pr: 'ما أهم دواء برأي الطبيب؟', ask: ['Detail', 'تفصيل'] }],
  ['mc', 'Why does Emre say “Harika!”?', [['He is happy to stay at home', 'هو سعيد بالبقاء في البيت'], ['He is healthy again', 'شُفي'], ['The medicine is cheap', 'الدواء رخيص']], 0, 'Three days without the office, in his own bed.', 'ثلاثة أيام بلا مكتب، في سريره.', { plain: true, pr: 'لماذا يقول إمره \u200e“Harika!”\u200e؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text and write: what hurts, how long, and what does the doctor say?', 'أغلق النص واكتب: ماذا يؤلمه؟ منذ متى؟ وماذا يقول الطبيب؟'], model: 'Emre üç gündür hasta. Başı ve boğazı ağrıyor. Doktor “üç gün işe gitmeyin” diyor.' },
mission: { title: ['At the doctor’s', 'عند الطبيب'], task: ['Play patient and doctor, aloud. Then write down three words you missed.', 'العب دور المريض والطبيب بصوت عالٍ، ثم اكتب ثلاث كلمات احتجت إليها.'],
  steps: [['Greet, and say what hurts', 'سلّم وقل ما يؤلمك'], ['Say since when, and how it is compared with yesterday', 'قل منذ متى وكيف الحال مقارنة بأمس'], ['Answer: fever? allergy?', 'أجب: حرارة؟ حساسية؟'], ['Ask how to take the medicine, and repeat the answer', 'اسأل كيف تأخذ الدواء وكرر الجواب'], ['Thank the doctor', 'اشكر الطبيب']],
  model: 'İyi günler. Boğazım ağrıyor ve çok öksürüyorum. İki gündür hastayım, bugün dünden daha kötüyüm. Ateşim yok. Hayır, alerjim yok. Bu şurup günde kaç kez? Günde iki kez, yemekten sonra. Tamam, teşekkür ederim.' },
aloud: ['Başım ağrıyor.', 'Şikâyetiniz nedir?', 'Bu ilaç günde kaç kez?', 'Bugün dünden daha iyiyim.'],
auto: { min: 30, need: [['any', 1, 'ağrıyor', 'ağrıyor', 'ağrıyor'], ['any', 1, 'dünden', 'dünden', 'dünden'], ['any', 1, 'gündür|beri|haftadır', 'since when', 'منذ متى']] },
slips: [
  { who: 'ar', bad: 'Başım ağrıyor beni.', good: 'Başım ağrıyor.', why: ['No “me”: başım already says whose head.', 'لا نضيف «ـني»: ‏başım تكفي.'] },
  { who: 'en', bad: 'more güzel, güzeler', good: 'daha güzel', why: ['The adjective never changes.', 'الصفة لا تتغير.'] },
  { who: 'all', bad: 'Ali daha uzun Can.', good: 'Ali Can’dan daha uzun.', why: ['Than Can: Can’dan, before daha.', '«من جان»: ‏Can’dan قبل daha.'] },
  { who: 'all', bad: 'en daha iyi', good: 'en iyi', why: ['Never both.', 'لا تجمعهما.'] }
],
test: [
  ['suf', 'Metro otobüs___ daha hızlı.', 'ten', ['den', 'ten', 'tan', 'te'], 'otobüs: ü, and s is hard.', 'otobüs: حركة ü و s مهموس.', { stem: 'otobüs', skill: 'more', no: { 'te': ['That is “on the bus”.', 'هذه «في الحافلة».'] } }],
  ['suf', 'Benim kol___ ağrıyor.', 'um', ['ım', 'um', 'üm', 'u'], 'kol: o.', 'kol: حركة o.', { stem: 'kol', skill: 'pain', no: { 'u': ['That is his arm.', 'هذه «ذراعه».'] } }],
  ['mc', 'Ocak yılın ___ soğuk ayı.', ['en', 'daha', 'çok'], 0, 'Of all months.', 'من كل الشهور.', { skill: 'most' }],
  ['mc', 'You have no prescription and want something for a headache. You ask the pharmacist: …', ['Başım ağrıyor, ne önerirsiniz?', 'Reçetem var, buyurun.', 'Neren ağrıyor?'], 0, 'Say the problem and ask for advice.', 'اذكر المشكلة واطلب النصيحة.', { pr: 'ليس معك وصفة وتريد شيئًا للصداع. تسأل الصيدلي: …', skill: 'health' }],
  ['fill', 'Bu hafta geçen hafta___ daha yoğunum.', 'dan', '-DAn', 'hafta: a.', 'hafta: حركة a.', { stem: 'hafta', skill: 'more' }],
  ['do', 'Compare them: which one is hotter?', 'قارن بينهما: أيهما أحرّ؟', 'yaz / ilkbahar / sıcak', 'Yaz ilkbahardan daha sıcak.|Yaz, ilkbahardan daha sıcak.|Yaz ilkbahardan sıcak.', 'ilkbahar-dan daha sıcak.', 'ilkbahar-dan daha sıcak.', { skill: 'more' }],
  ['tr', 'My stomach hurts.', 'بطني يؤلمني.', 'Karnım ağrıyor.|Benim karnım ağrıyor.|Midem ağrıyor.', { skill: 'pain' }],
  ['tr', 'the most beautiful city in Türkiye', 'أجمل مدينة في تركيا', 'Türkiye’nin en güzel şehri', { skill: 'most' }],
  ['fix', 'Selin Lina daha genç.', 'Selin Lina’dan daha genç.|Selin, Lina’dan daha genç.', 'Than Lina: Lina’dan.', '«من لينا»: ‏Lina’dan.', { skill: 'more' }],
  ['fix', 'Kulakım ağrıyor.', 'Kulağım ağrıyor.', 'k softens to ğ.', 'تلين k إلى ğ.', { skill: 'pain' }]
],
recall: [['My head hurts.', 'رأسي يؤلمني.', 'Başım ağrıyor.'], ['Where does it hurt? (sen)', 'أين يؤلمك؟', 'Neren ağrıyor?'], ['better than yesterday', 'أفضل من أمس', 'dünden daha iyi'], ['the best', 'الأفضل', 'en iyi'], ['twice a day, after food', 'مرتين يوميًا بعد الأكل', 'günde iki kez, tok karnına'], ['Get well soon!', 'سلامتك!', 'Geçmiş olsun!'], ['Where is the nearest pharmacy?', 'أين أقرب صيدلية؟', 'En yakın eczane nerede?']],
skills: { pain: ['saying what hurts', 'ما يؤلمني'], more: ['comparing two', 'المقارنة بين اثنين'], most: ['the best of all', 'الأفضل من الجميع'], health: ['doctor and pharmacy', 'الطبيب والصيدلية'] }
});
