/* C1 · 11C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-11c', {
tag: 'c1-imali-mi', min: 85, sittings: 3,
can: [['Hear that a question is an answer', 'أن تسمع أن السؤال جواب'], ['Say “of course I miss you” warmly', 'أن تقول «طبعًا أشتاق إليك» بحرارة'], ['Tell a surprise: telefon çalmaz mı!', 'أن تحكي مفاجأة: ‏telefon çalmaz mı!'], ['Talk about space and its price', 'أن تتحدث عن الفضاء وثمنه']],
warm: [
  ['c1-belirsizlik', ['fill', '___ geldiğini duydum. (o)', 'Onun|onun', 'whose?', 'Onun geldiğini.', '‏Onun geldiğini.']],
  ['b1-saydi', ['mc', 'Bilsem ___.', ['söylerdim', 'söyledim', 'söyleyeceğim'], 0, 'unreal: -(A/I)rdI', 'غير حقيقي: ‎-(A/I)rdI', { no: { 'söyledim': ['Too real.', 'حقيقي أكثر من اللازم.'], 'söyleyeceğim': ['Not after an unreal if.', 'لا تأتي بعد شرط غير حقيقي.'] } }]],
  ['c1-gereksiz', ['tr', 'Drought led to migration. (kuraklık, göç)', 'أدى الجفاف إلى الهجرة.', 'Kuraklık göçe yol açtı.|Kuraklık göçe neden oldu.']]
],
intro: {
  title: 'Hiç özlemez miyim?', en: 'Would I not miss you?', ar: 'وهل يمكن ألا أشتاق إليكم؟',
  scene: ['Lina’s last evening before a month abroad. Defne has packed her a bag.', 'آخر مساء للينا قبل شهر في الخارج. جهّزت لها دفنه حقيبة.'],
  lines: [
    ['Defne', 'Bizi özleyecek misin?', 'Will you miss us?', 'هل ستشتاقين إلينا؟'],
    ['Lina', 'Hiç özlemez miyim?', 'How could I not miss you?', 'وهل يمكن ألا أشتاق إليكم؟'],
    ['Defne', 'Bak, sana dolma koydum. Seni aç bırakır mıyım?', 'Look, I’ve put in stuffed vegetables. Would I let you go hungry?', 'انظري، وضعت لك محشيًا. هل أتركك جائعة؟'],
    ['Lina', 'Defne, bu on iki kilo!', 'Defne, this is twelve kilos!', 'دفنه، هذه اثنا عشر كيلوغرامًا!'],
    ['Defne', 'Uçakta paylaşırsın. Az mı koysaydım?', 'You’ll share it on the plane. Should I have put in less?', 'ستتقاسمينها في الطائرة. هل كان عليّ أن أضع أقل؟'],
    ['Lina', 'Geçen sefer ne oldu, biliyor musun? Tam kontrolden geçiyordum, turşu kavanozu patlamaz mı!', 'Do you know what happened last time? I was just going through security when, believe it or not, the pickle jar burst!', 'هل تعرفين ماذا حدث المرة الماضية؟ كنت أمرّ من التفتيش، وإذا بمرطبان المخلل ينفجر!'],
    ['Defne', 'Bu sefer turşu yok. Yani … çok az var.', 'No pickles this time. I mean … very few.', 'لا مخلل هذه المرة. أعني … قليل جدًا.']
  ],
  notice: [
    ['mc', '“Hiç özlemez miyim?” What does Lina mean?', [['Of course I’ll miss you', 'طبعًا سأشتاق إليكم'], ['I won’t miss you', 'لن أشتاق إليكم'], ['She doesn’t know', 'لا تعرف']], 0, 'A negative question, a strong yes.', 'سؤال منفي و«نعم» قوية.', { plain: true, pr: '\u200e“Hiç özlemez miyim?”\u200e ماذا تعني لينا؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', '“Turşu kavanozu patlamaz mı!” Kavanoz patladı mı?', ['Evet', 'Hayır', 'Belli değil'], 0, 'It did, to everybody’s surprise.', 'نعم، وبمفاجأة للجميع.']
  ]
},
rules: [
  { h: ['Negative question = strong yes', 'سؤال منفي = «نعم» قوية'],
    p: [['Sevmez miyim? I love it! Bilmez miyim? Of course I know. hiç makes it stronger. It is the opposite of a real question: your voice falls.', '‏Sevmez miyim?‎ أحبه جدًا! ‏Bilmez miyim?‎ طبعًا أعرف. و hiç تزيدها قوة. وهي عكس السؤال الحقيقي: الصوت ينخفض.']],
    parts: [[[['öz', 's', 'miss', 'يشتاق'], ['le', 's', '(verb)', '(فعل)'], ['mez', 'x', 'not', 'لا'], ['mi', 'q', '?', 'هل'], ['yim', 'e', 'I', 'أنا']], 'how could I not miss (you)?', 'وهل يمكن ألا أشتاق؟']],
    check: [['mc', '“— Çay içer misin? — İçmez miyim!” Cevap …', ['Evet, hemen!', 'Hayır, teşekkürler.', 'Belki sonra.'], 0, 'negative question, strong yes', 'سؤال منفي، «نعم» قوية', { skill: 'mean', no: { 'Hayır, teşekkürler.': ['Look again: negative + mi.', 'انظر ثانية: منفي + ‏mi.'], 'Belki sonra.': ['It is stronger than that.', 'أقوى من ذلك.'] } }]] },
  { h: ['Positive question = strong no', 'سؤال مثبت = «لا» قوية'],
    p: [['Sana yalan söyler miyim? I’d never lie to you. İnsan arkadaşını bırakır mı? One doesn’t leave a friend. Olur mu öyle şey? Out of the question!', '‏Sana yalan söyler miyim?‎ لا أكذب عليك أبدًا. ‏İnsan arkadaşını bırakır mı?‎ المرء لا يترك صديقه. ‏Olur mu öyle şey?‎ هذا غير وارد!']],
    pair: [['Beni unutur musun?', 'Will you forget me? (a real question)', 'هل ستنساني؟ (سؤال حقيقي)'], ['Seni hiç unutur muyum?', 'I’d never forget you.', 'لن أنساك أبدًا.']],
    check: [['mc', '“Seni burada yalnız bırakır mıyım?” Yani …', ['Bırakmam.', 'Bırakırım.', 'Bıraktım.'], 0, 'positive question, strong no', 'سؤال مثبت، «لا» قوية', { skill: 'mean', no: { 'Bırakırım.': ['The opposite is meant.', 'المقصود العكس.'], 'Bıraktım.': ['Nothing has happened.', 'لم يحدث شيء.'] } }]] },
  { h: ['-mAz olur mu: the strongest yes', '‏‎-mAz olur mu: أقوى «نعم»'],
    p: [['İstemez olur muyum! Özlemez olur muyuz! The first verb stays the same, olmak takes the person.', '‏İstemez olur muyum!‎ ‏Özlemez olur muyuz!‎ الفعل الأول ثابت و olmak يأخذ الشخص.']],
    check: [['mc', '“— Onu tanıyor musunuz? — Tanımaz ___!” (biz)', ['olur muyuz', 'olur musunuz', 'olur mu'], 0, 'biz: muyuz, for “we”.', '‏biz: ‏muyuz مع نحن.', { pr: '\u200e“— Onu tanıyor musunuz? — Tanımaz ___!”\u200e (نحن)', skill: 'form', no: { 'olur musunuz': ['That is siz.', 'هذه siz.'], 'olur mu': ['That is o.', 'هذه o.'] } }]] },
  { h: ['If I had … would I not?', 'لو كان عندي … أما كنت؟'],
    p: [['Bilsem söylemez miydim? I don’t know, so I can’t tell you. Param olsa almaz mıydım? I have no money. The past ending stands after mi.', '‏Bilsem söylemez miydim?‎ لا أعرف فلا أستطيع إخبارك. ‏Param olsa almaz mıydım?‎ لا مال لدي. ولاحقة الماضي بعد mi.']],
    check: [['mc', 'Vaktim olsa sana yardım ___? (ben)', ['etmez miydim', 'etmez miyim', 'eder miyim'], 0, 'unreal: miydim', 'غير حقيقي: ‏miydim', { skill: 'form', no: { 'etmez miyim': ['After -sA the past ending.', 'بعد ‎-sA لاحقة الماضي.'], 'eder miyim': ['Then you wouldn’t help.', 'عندها لن تساعد.'] } }]] },
  { h: ['In a story: surprise', 'في القصة: مفاجأة'],
    p: [['Tam … -yordum, … -mAz mı! It really happened, and suddenly. Written with ! and not ?. Bir de ne göreyim: and what do I see!', '‏Tam … ‎-yordum, … ‎-mAz mı!‎ حدث ذلك فعلًا وفجأة. وتُكتب بـ ! لا بـ ؟. ‏Bir de ne göreyim: وإذا بي أرى!']],
    check: [['mc', '“Duşa girdim, su kesilmez mi!” Ne oldu?', ['Su birden kesildi.', 'Su kesilmedi.', 'Su çok sıcaktı.'], 0, 'surprise: it happened', 'مفاجأة: حدث فعلًا', { skill: 'mean', no: { 'Su kesilmedi.': ['The negative is only for surprise.', 'النفي للمفاجأة فقط.'], 'Su çok sıcaktı.': ['Nobody says that.', 'لا أحد يقول ذلك.'] } }]] }
],
graded: [
  { h: ['1. Strong yes', '1. «نعم» قوية'], ex: [['Seni sevmez miyim?', 'How could I not love you?', 'وهل يمكن ألا أحبك؟'], ['Bilmez miyim!', 'Don’t I know it!', 'وكيف لا أعرف!']] },
  { h: ['2. Strong no', '2. «لا» قوية'], ex: [['Seni hiç unutur muyum?', 'I’d never forget you.', 'لن أنساك أبدًا.'], ['Olur mu öyle şey?', 'Out of the question!', 'هذا غير وارد!']] },
  { h: ['3. If only; surprise', '3. لو؛ مفاجأة'], ex: [['Bilsem söylemez miydim?', 'If I knew, wouldn’t I have told you?', 'لو كنت أعرف أما كنت أخبرتك؟'], ['Param olsa almaz mıydım?', 'If I had the money, wouldn’t I buy it?', 'لو كان معي مال أما كنت اشتريته؟'], ['Tam çıkıyordum, telefon çalmaz mı!', 'I was just leaving when the phone rang, of all things!', 'كنت على وشك الخروج، وإذا بالهاتف يرن!']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Mars’a gitmek ister misin?', 'Would you like to go to Mars?', 'هل تريد الذهاب إلى المريخ؟'], ['— İstemez olur muyum!', 'Would I ever!', 'وكيف لا أريد!'], ['— Dönüş yok ama.', 'There’s no way back, though.', 'لكن لا عودة.'], ['— Orada çay var mı?', 'Is there tea there?', 'هل يوجد شاي هناك؟'], ['— Olur mu hiç?', 'How could there be?', 'وكيف يكون؟'], ['— O zaman kalsın.', 'Then never mind.', 'إذن دعك من ذلك.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Burada kuruyan bir göl varken bir çöle su götürmek için neden bu kadar uzağa gidiyoruz?', 'While there is a lake drying up here, why do we go so far to take water to a desert?', 'بينما هناك بحيرة تجف هنا، لماذا نذهب بعيدًا إلى هذا الحد لننقل الماء إلى صحراء؟'], ['Bütün kavgalarınız, aşklarınız, trafiğiniz o küçük mavi noktanın içinde; ona iyi bakmaz olur musunuz?', 'All your quarrels, your loves, your traffic are inside that little blue dot; how could you not look after it?', 'كل خصاماتكم وغرامياتكم وازدحامكم داخل تلك النقطة الزرقاء الصغيرة، فكيف لا تعتنون بها؟']] }
],
coreNote: ['Many of these you half know from other languages. eksantrik, kardiyovasküler: just recognise them.', 'تعرف نصف هذه الكلمات من لغات أخرى. أما eksantrik و kardiyovasküler فيكفي أن تتعرف عليهما.'],
core: [
  { h: ['In space', 'في الفضاء'], w: [['uydu', [['uydular', 'satellites', 'أقمار صناعية']], [['uydu fotoğrafı', 'a satellite photo', 'صورة قمر صناعي']]], ['mürettebat', [['mürettebatı', 'its crew', 'طاقمها']], [['geminin mürettebatı', 'the ship’s crew', 'طاقم السفينة']]], ['kozmonot', [['kozmonotlar', 'cosmonauts', 'رواد الفضاء']], [['ilk kadın kozmonot', 'the first woman cosmonaut', 'أول رائدة فضاء']]], ['simülasyon', [['simülasyonda', 'in the simulation', 'في المحاكاة']], [['uçuş simülasyonu', 'a flight simulation', 'محاكاة طيران']]], ['zirve', [['zirveye', 'to the summit', 'إلى القمة']], [['dağın zirvesi', 'the summit of the mountain', 'قمة الجبل']]]] },
  { h: ['Body and character', 'الجسم والطبع'], w: [['solunum', [['solunumu', 'his breathing', 'تنفسه']], [['solunum yolu', 'the airways', 'المجرى التنفسي']]], ['doku', [['dokusu', 'its texture', 'ملمسه']], [['kas dokusu', 'muscle tissue', 'نسيج عضلي']]], ['klostrofobi', [['klostrofobisi var', 'he is claustrophobic', 'لديه رهاب الأماكن المغلقة']], [['asansörde klostrofobi', 'claustrophobia in the lift', 'رهاب الأماكن المغلقة في المصعد']]], ['maceraperest', [['maceraperestler', 'adventurers', 'مغامرون']], [['maceraperest bir genç', 'an adventurous young person', 'شاب مغامر']]], ['sağ salim', [['sağ salim döndü', 'he came back safe and sound', 'عاد سالمًا']], [['Sağ salim gelin.', 'Come safe and sound.', 'تعالوا سالمين.']]]] }
],
extra: [['uzay', 'space', 'الفضاء'], ['gezegen', 'planet', 'كوكب'], ['dönüş', 'return', 'عودة'], ['başvurmak', 'to apply', 'يتقدم بطلب'], ['aday', 'candidate', 'مرشح'], ['yedek', 'spare', 'احتياطي'], ['dayanmak', 'to hold out', 'يصمد'], ['gurur duymak', 'to be proud', 'يفخر']],
guided: [
  ['match', [['Özlemez miyim?', 'Çok özlerim.'], ['Özler miyim hiç?', 'Özlemem.'], ['Param olsa almaz mıydım?', 'Param yok.'], ['Kapı çalmaz mı!', 'Birden çaldı.'], ['Olur mu öyle şey?', 'Olmaz!']], 'Match the question with what it really says.', 'صل السؤال بما يقوله حقًا.'],
  ['mc', '“Bir anne çocuğunu bırakır mı?” Yani …', ['Bırakmaz.', 'Bırakır.', 'Bırakmış.'], 0, 'positive question, strong no', 'سؤال مثبت، «لا» قوية', { skill: 'mean', hint: ['Turn it round.', 'اعكسها.'], no: { 'Bırakır.': ['The opposite is meant.', 'المقصود العكس.'], 'Bırakmış.': ['It is a general truth.', 'إنها حقيقة عامة.'] } }],
  ['fill', 'Bu şarkıyı bilmez mi___? Annem hep söylerdi. (ben)', 'yim', 'person, ben', 'bilmez miyim?', '‏bilmez miyim?', { stem: 'mi', skill: 'form', hint: ['The person stands after mi.', 'الشخص بعد mi.'] }],
  ['order', 'Seni hiç yalnız bırakır mıyım?', 'I’d never leave you alone.', 'لن أتركك وحدك أبدًا.', { hint: ['hiç stands before the verb.', '‏hiç قبل الفعل.'] }],
  ['fill', 'Adresini bilsem sana gelmez mi___? (ben)', 'ydim', 'unreal, ben', 'gelmez miydim?', '‏gelmez miydim?', { stem: 'mi', skill: 'form', hint: ['mi + past + person', '‏mi + ماضٍ + الشخص'] }],
  ['mc', '“Tam fotoğraf çekiyordum, kuş uçmaz mı!”', ['Kuş uçtu.', 'Kuş uçmadı.', 'Kuş uçamıyor.'], 0, 'surprise: it happened', 'مفاجأة: حدث فعلًا', { skill: 'mean', hint: ['Is the photo any good?', 'هل نجحت الصورة؟'], see: ['Tam çıkıyordum, telefon çalmaz mı!', 'I was just leaving when the phone rang!', 'كنت على وشك الخروج، وإذا بالهاتف يرن!'], no: { 'Kuş uçmadı.': ['Then there is no story.', 'عندها لا قصة.'], 'Kuş uçamıyor.': ['It can, and it did.', 'تستطيع وقد طارت.'] } }],
  ['mc', 'A friend asks: “Beni özledin mi?” Warm answer:', ['Özlemez olur muyum!', 'Özler miyim?', 'Özlemedim mi?'], 0, 'the strongest yes', 'أقوى «نعم»', { pr: 'يسألك صديق: ‏“Beni özledin mi?”‎ الجواب الدافئ:', skill: 'mean', hint: ['negative + olur mu', 'منفي + ‏olur mu'], no: { 'Özler miyim?': ['Ouch: that means no!', 'آه: هذه تعني لا!'], 'Özlemedim mi?': ['That asks him.', 'هذه تسأله هو.'] } }],
  ['fill', 'Bu güzel gezegen bırakılır ___? (soru)', 'mı', 'question', 'bırakılır mı?', '‏bırakılır mı?', { skill: 'form', hint: ['Follow the vowel ı.', 'اتبع الحركة ı.'] }]
],
practice: [
  ['do', 'Say it as a question that means yes', 'قلها كسؤال يعني «نعم»', 'Seni çok özlerim.', 'Seni özlemez miyim?|Seni hiç özlemez miyim?|Seni özlemez olur muyum?|Hiç özlemez miyim?', 'özlemez miyim?', '‏özlemez miyim?', { skill: 'form' }],
  ['do', 'Say it as a question that means no', 'قلها كسؤال يعني «لا»', 'Sana yalan söylemem.', 'Sana yalan söyler miyim?|Sana hiç yalan söyler miyim?|Ben sana yalan söyler miyim?|Ben sana hiç yalan söyler miyim?', 'söyler miyim?', '‏söyler miyim?', { skill: 'form' }],
  ['do', 'Tell the surprise: … -mAz mı!', 'احكِ المفاجأة', 'Tam uyuyordum. Kapı çaldı.', 'Tam uyuyordum, kapı çalmaz mı!|Tam uyuyordum kapı çalmaz mı!|Tam uyuyordum, kapı çalmaz mı?', 'kapı çalmaz mı!', '‏kapı çalmaz mı!', { skill: 'form' }],
  ['fill', 'Biz seni hiç unutur mu___?', 'yuz', 'person, biz', 'unutur muyuz?', '‏unutur muyuz?', { stem: 'mu', skill: 'form' }],
  ['fill', 'Davet ettiler, gitmez ___ muyum! (olmak)', 'olur', 'the strongest yes', 'gitmez olur muyum!', '‏gitmez olur muyum!', { skill: 'form' }],
  ['tr', 'I’d never forget you. (imalı soru: hiç, unutmak)', 'لن أنساك أبدًا. (سؤال)', 'Seni hiç unutur muyum?|Hiç seni unutur muyum?|Ben seni hiç unutur muyum?', { skill: 'form' }],
  ['tr', 'If I knew, wouldn’t I have told you? (söylemek)', 'لو كنت أعرف أما كنت أخبرتك؟', 'Bilsem söylemez miydim?|Bilsem sana söylemez miydim?', { skill: 'form' }],
  ['tr', 'He came back safe and sound.', 'عاد سالمًا.', 'Sağ salim döndü.|O sağ salim döndü.|Sağ salim geri döndü.', { skill: 'mean' }],
  ['fix', 'Bilsem söylemez miyim?', 'Bilsem söylemez miydim?', 'After -sA: miydim.', 'بعد ‎-sA: ‏miydim.', { skill: 'form' }],
  ['fix', 'Seni unutur hiç muyum?', 'Seni hiç unutur muyum?', 'mI follows the verb directly.', '‏mI بعد الفعل مباشرة.', { skill: 'form' }],
  ['build', 'param / ol- / ben / bu / ev / al- (-sA … -mAz mIydIm)', 'Param olsa bu evi almaz mıydım?|Param olsa ben bu evi almaz mıydım?', 'Answer someone who asks why you don’t buy it.', 'أجب مَن يسأل لماذا لا تشتريه.', { skill: 'form' }]
],
dictation: [['Seni hiç unutur muyum?', 'I’d never forget you.', 'لن أنساك أبدًا.'], ['Bilsem söylemez miydim?', 'If I knew, wouldn’t I have told you?', 'لو كنت أعرف أما كنت أخبرتك؟'], ['Tam çıkıyordum, telefon çalmaz mı!', 'I was just leaving when the phone rang, of all things!', 'كنت على وشك الخروج، وإذا بالهاتف يرن!']],
readMore: [
  ['mc', 'Why does Şermin stay on Earth?', [['What she learned is needed here', 'ما تعلمته مطلوب هنا'], ['She is afraid of lifts', 'تخاف من المصاعد'], ['She wasn’t chosen', 'لم تُختر']], 0, '“Bunu bilen biri neden gitsin?”', '«Bunu bilen biri neden gitsin?» لماذا يذهب مَن يعرف هذا؟', { plain: true, pr: 'لماذا تبقى شرمين على الأرض؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', '“Komşu bahçe.” What does she call Mars, and how?', [['the garden next door, with affection', 'حديقة الجيران، بمودة'], ['an enemy, with anger', 'عدوًا، بغضب'], ['a mistake, with regret', 'خطأً، بندم']], 0, 'She looks at it every night.', 'تنظر إليه كل ليلة.', { plain: true, pr: '\u200e“Komşu bahçe.”\u200e ماذا تسمي المريخ وبأي نبرة؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. The advertisement, the simulation, the jar, the daughter’s question, the decision. Use one question that isn’t a question.', 'أغلق النص. الإعلان، المحاكاة، المرطبان، سؤال الابنة، القرار. استخدم سؤالًا ليس سؤالًا.'], model: 'Altmış bir yaşındaki botanik öğretmeni Şermin, Mars yolculuğuna başvurdu. Adaylar sekiz ay penceresiz bir yerde yaşadı. Kaan kapıyı yumruklayınca Şermin ona toprak kokusunu verdi. O da özlemez miydi? Sonunda seçildi, ama kızı kuruyan gölü sordu. Şermin öğrendiklerini orada kullanmak için yerini başkasına bıraktı.' },
mission: { title: ['A message from far away', 'رسالة من بعيد'], task: ['You are on another planet, day 100. Leave a voice message for the people at home, then write it down. Two questions with mI that are not questions.', 'أنت على كوكب آخر، اليوم المئة. اترك رسالة صوتية لأهلك ثم اكتبها. سؤالان بـ mI ليسا سؤالين.'],
  steps: [['Say that you are well', 'قل إنك بخير'], ['Something that went wrong: … -mAz mı!', 'شيء لم ينجح: ‏… ‎-mAz mı!'], ['What you miss: özlemez miyim?', 'ما تشتاق إليه: ‏özlemez miyim?'], ['What you have understood from up there', 'ما فهمته من هناك'], ['A request for those at home', 'طلب من أهلك']],
  model: 'Sevgili ev halkı, burada yüzüncü günüm, sağ salimim. Dün büyük bir sorun yaşadık: Tam akşam yemeğine oturuyorduk, kahve makinesi bozulmaz mı! Altı kişi üç saat onu tamir etti; oksijen makinesi bozulduğunda bu kadar telaşlanmamıştık. Beni özleyip özlemediğimi soruyorsunuz. Hiç özlemez miyim? Yağmuru özlüyorum, kapı zilini, hatta üst kattaki komşunun matkabını. Buradan bakınca sizi tek bir nokta olarak görüyorum. Parmağımı kaldırıyorum, hepiniz arkasında kalıyorsunuz: ev, okul, bütün kavgalarımız. İnsan bu kadar küçük bir şeye kızar mı? Sizden bir şey istiyorum: Yarın sabah pencereyi açın ve beş dakika hiçbir şey yapmadan nefes alın. Benim yerime.' },
aloud: ['Seni hiç unutur muyum?', 'Bilsem söylemez miydim?', 'İstemez olur muyum!', 'Tam çıkıyordum, telefon çalmaz mı!'],
auto: { min: 65, need: [['any', 1, 'mı|mi|mu|mü|mıyım|miyim|muyum|müyüm|mıyız|miyiz|muyuz|müyüz|mıydım|miydim|muydum|müydüm|mıydı|miydi|muydu|müydü', 'a question with mI', 'سؤال بـ mI']] },
slips: [
  { who: 'ar', bad: 'Nasıl seni unuturum! (question)', good: 'Seni hiç unutur muyum?', why: ['“Kayfa ansāk!”: Turkish does it with -r mI.', '«كيف أنساك!»: التركية تفعلها بـ ‎-r mI.'] },
  { who: 'en', bad: 'Seni özler miyim! (= of course I do)', good: 'Seni özlemez miyim!', why: ['For a strong yes the verb is negative.', 'لـ«نعم» قوية يكون الفعل منفيًا.'] },
  { who: 'all', bad: 'Bilsem söylemez miyim?', good: 'Bilsem söylemez miydim?', why: ['Unreal: the past ending after mi.', 'غير حقيقي: لاحقة الماضي بعد mi.'] },
  { who: 'all', bad: 'Kapı çalmaz mıydı! (surprise)', good: 'Kapı çalmaz mı!', why: ['The surprise has no past ending.', 'المفاجأة بلا لاحقة ماضٍ.'] }
],
test: [
  ['mc', '“— Kedileri sever misin? — Sevmez miyim!”', ['Çok sever.', 'Hiç sevmez.', 'Emin değil.'], 0, 'negative question, strong yes', 'سؤال منفي، «نعم» قوية', { skill: 'mean' }],
  ['mc', '“İnsan hiç kendi evini yakar mı?” Yani …', ['Yakmaz.', 'Yakar.', 'Yakmış.'], 0, 'positive question, strong no', 'سؤال مثبت، «لا» قوية', { skill: 'mean' }],
  ['mc', '“Zamanım olsa gelmez miydim?” Bu kişi …', ['gelemiyor.', 'geliyor.', 'geldi.'], 0, 'He has no time.', 'ليس لديه وقت.', { skill: 'mean' }],
  ['mc', 'Tam bavulu kapattım, fermuar ___!', ['bozulmaz mı', 'bozulur mu', 'bozulsa mı'], 0, 'surprise in a story', 'مفاجأة في قصة', { skill: 'form' }],
  ['fill', 'Sana hiç kızar mı___? (ben)', 'yım', 'person, ben', 'kızar mıyım?', '‏kızar mıyım?', { stem: 'mı', skill: 'form' }],
  ['fill', 'Uçabilsem uçmaz mı___? (ben)', 'ydım', 'unreal, ben', 'uçmaz mıydım?', '‏uçmaz mıydım?', { stem: 'mı', skill: 'form' }],
  ['do', 'Say it as a question that means yes', 'قلها كسؤال يعني «نعم»', 'Bu filmi bilirim.', 'Bu filmi bilmez miyim?|Bu filmi hiç bilmez miyim?|Ben bu filmi bilmez miyim?|Bu filmi bilmez olur muyum?', 'bilmez miyim?', '‏bilmez miyim?', { skill: 'form' }],
  ['tr', 'Would I ever leave you alone? (yalnız bırakmak, hiç)', 'وهل أتركك وحدك أبدًا؟', 'Seni hiç yalnız bırakır mıyım?|Hiç seni yalnız bırakır mıyım?|Ben seni hiç yalnız bırakır mıyım?', { skill: 'form' }],
  ['tr', 'If I had the money, wouldn’t I buy it? (almak)', 'لو كان معي مال أما كنت اشتريته؟', 'Param olsa almaz mıydım?|Param olsa onu almaz mıydım?', { skill: 'form' }],
  ['fix', 'Seni özlemez muyum?', 'Seni özlemez miyim?', 'After e: miyim.', 'بعد e: ‏miyim.', { skill: 'form' }]
],
recall: [['I’d never forget you. (soru)', 'لن أنساك أبدًا. (سؤال)', 'Seni hiç unutur muyum?'], ['How could I not miss you? (hiç)', 'وهل يمكن ألا أشتاق إليك؟', 'Seni hiç özlemez miyim?'], ['If I knew, wouldn’t I have told you?', 'لو كنت أعرف أما كنت أخبرتك؟', 'Bilsem söylemez miydim?'], ['I was just leaving when the phone rang, of all things!', 'كنت على وشك الخروج، وإذا بالهاتف يرن!', 'Tam çıkıyordum, telefon çalmaz mı!'], ['Out of the question!', 'هذا غير وارد!', 'Olur mu öyle şey?'], ['He came back safe and sound.', 'عاد سالمًا.', 'Sağ salim döndü.'], ['a satellite photo', 'صورة قمر صناعي', 'uydu fotoğrafı']],
skills: { mean: ['what the question really says', 'ما يقوله السؤال حقًا'], form: ['mI and its person', '‏mI وشخصها'] }
});
