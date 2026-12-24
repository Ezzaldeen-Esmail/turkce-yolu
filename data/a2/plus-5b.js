/* A2 · 5B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a2-5b', {
tag: 'a2-rica', min: 95, sittings: 3,
can: [['Ask for a favour politely', 'أن تطلب معروفًا بأدب'], ['Say yes, or no without hurting', 'أن توافق أو ترفض دون إزعاج'], ['Talk about hobbies', 'أن تتحدث عن الهوايات'], ['Recognise the formal language of notices and news', 'أن تتعرف على اللغة الرسمية في الإعلانات والأخبار']],
warm: [
  ['a2-ar', ['mc', 'Ben her sabah koş___.', ['arım', 'urum', 'maz'], 0, 'koş: one syllable, -ar; ben: -ım.', 'koş: مقطع واحد ‎-ar؛ ‏ben: ‎-ım.']],
  ['a2-ar', ['do', 'Say the opposite', 'قل العكس', 'Ben gece kahve içerim.', 'Ben gece kahve içmem.|Gece kahve içmem.', 'iç-mem.', 'iç-mem.']],
  ['a2-emir', ['mc', 'To a stranger: Bir dakika ___.', ['bekleyin', 'bekle', 'beklesin'], 0, 'siz: -yin.', '‏siz: ‎-yin.', { pr: 'لشخص غريب: ‏Bir dakika ___.' }]]
],
intro: {
  title: 'Bana bir iyilik yapar mısın?', en: 'Would you do me a favour?', ar: 'هل تسدي لي معروفًا؟',
  scene: ['Lina is going away for a week. She knocks on Kerem’s door with a cat in her arms.', 'ستسافر لينا أسبوعًا. تطرق باب كرم وفي ذراعيها قطة.'],
  lines: [
    ['Lina', 'Kerem, bana bir iyilik yapar mısın?', 'Kerem, would you do me a favour?', 'كرم، هل تسدي لي معروفًا؟'],
    ['Kerem', 'Tabii, söyle.', 'Of course, tell me.', 'طبعًا، قولي.'],
    ['Lina', 'Bir hafta kedime bakar mısın? Çok uslu, hiç miyavlamaz.', 'Would you look after my cat for a week? She’s very good, she never miaows.', 'هل تعتني بقطتي أسبوعًا؟ هي هادئة جدًا ولا تموء أبدًا.'],
    ['Kerem', 'Ne yer?', 'What does she eat?', 'ماذا تأكل؟'],
    ['Lina', 'Günde iki kez mama yer, süt içmez. Geceleri senin yatağında uyur!', 'She eats cat food twice a day, she doesn’t drink milk. At night she sleeps in your bed!', 'تأكل طعام القطط مرتين يوميًا ولا تشرب الحليب. وتنام ليلًا في سريرك!'],
    ['Kerem', 'Benim yatağımda mı? Peki, memnuniyetle … Ama sen de bana Antep’ten baklava getirir misin?', 'In my bed? All right, with pleasure … But will you bring me baklava from Antep?', 'في سريري؟ حسنًا، بكل سرور … لكن هل تحضرين لي بقلاوة من عنتاب؟']
  ],
  notice: [
    ['mc', 'Bakar mısın? What does Lina want?', [['she asks for something politely', 'تطلب شيئًا بأدب'], ['she asks about his habits', 'تسأل عن عاداته'], ['she gives an order', 'تعطي أمرًا']], 0, 'The form is that of a habit; here it is a request.', 'الصيغة صيغة العادة، لكنها هنا طلب.', { plain: true, pr: '‏Bakar mısın?‎ ماذا تريد لينا؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Kedi ne içmez?', ['Süt', 'Su', 'Çay'], 0, '“Süt içmez.”', '«Süt içmez.»']
  ]
},
rules: [
  { h: ['A polite request: -(I/A)r mIsIn?', 'طلب مهذب: ‎-(I/A)r mIsIn?'],
    p: [['Take the aorist you know and ask a question: Kapıyı açar mısın? Would you open the door? To a stranger or to several people: açar mısınız?', 'خذ الصيغة التي تعرفها واجعلها سؤالًا: ‏Kapıyı açar mısın?‎ هل تفتح الباب من فضلك؟ وللغريب أو لعدة أشخاص: ‏açar mısınız?'], ['Order or request? Tuzu ver is fine in the family. Tuzu verir misin? is right everywhere.', 'أمر أم طلب؟ ‏Tuzu ver مقبولة في العائلة، أما ‏Tuzu verir misin?‎ فمناسبة في كل مكان.']],
    table: { head: ['Order', 'Request (sen)', 'Request (siz)'], rows: [['Bekle!', 'Bekler misin?', 'Bekler misiniz?'], ['Yardım et!', 'Yardım eder misin?', 'Yardım eder misiniz?'], ['Al!', 'Alır mısın?', 'Alır mısınız?'], ['Oku!', 'Okur musun?', 'Okur musunuz?']] },
    check: [['mc', 'To a stranger in the street: Fotoğrafımızı ___?', ['çeker misiniz', 'çek', 'çekiyor musun'], 0, 'Aorist + misiniz.', 'الصيغة + misiniz.', { pr: 'لشخص غريب في الشارع: ‏Fotoğrafımızı ___?', skill: 'ask', no: { 'çek': ['An order to a stranger is rude.', 'الأمر لشخص غريب فظ.'], 'çekiyor musun': ['That asks whether he is taking it right now.', 'هذه تسأل إن كان يصور الآن.'] } }]] },
  { h: ['Request, offer or habit?', 'طلب أم عرض أم عادة؟'],
    p: [['The same form does three jobs, and the situation tells you which. Çay içer misin? with the teapot in my hand: an offer. Çay yapar mısın? a request. Sabahları çay içer misin? a habit.', 'للصيغة نفسها ثلاثة استعمالات والموقف يحدد: ‏Çay içer misin?‎ والإبريق في يدي: عرض. ‏Çay yapar mısın?‎ طلب. ‏Sabahları çay içer misin?‎ عادة.']],
    check: [['mc', 'Your neighbour holds a plate of cake: “Pasta yer misiniz?” She is …', [['offering you some', 'تعرض عليك بعضًا منها'], ['asking about your habits', 'تسأل عن عاداتك'], ['asking you to bake', 'تطلب منك أن تخبز']], 0, 'The plate in her hand decides.', 'الطبق في يدها يحسم الأمر.', { plain: true, pr: 'جارتك تحمل طبق كعك: \u200e“Pasta yer misiniz?”\u200e هي …', skill: 'answer', no: { 'asking about your habits': ['Possible with “genellikle”, not with a plate.', 'ممكن مع genellikle لا مع طبق.'], 'asking you to bake': ['That would be yapar mısınız.', 'تلك تكون yapar mısınız.'] } }]] },
  { h: ['Yes, and a kind no', 'نعم، ورفض لطيف'],
    p: [['Yes: Tabii. Elbette. Memnuniyetle, with pleasure. No, softly: Maalesef, şimdi olmaz. Üzgünüm, çok işim var. Then offer something: Ama yarın yaparım.', 'نعم: ‏Tabii. Elbette. Memnuniyetle بكل سرور. ولا بلطف: ‏Maalesef, şimdi olmaz. Üzgünüm, çok işim var.‎ ثم اعرض بديلًا: ‏Ama yarın yaparım.']],
    check: [['mc', '— Bana yardım eder misin? You are busy. The kindest answer: …', ['Maalesef şimdi olmaz, ama akşam gelirim.', 'Hayır, etmem.', 'Olmaz.'], 0, 'A soft no and another time.', 'رفض لطيف مع وقت آخر.', { pr: '‏— Bana yardım eder misin?‎ أنت مشغول. ألطف جواب: …', skill: 'answer', no: { 'Hayır, etmem.': ['That says “no, I won’t”: very hard.', 'هذه «لا، لن أفعل»: قاسية جدًا.'], 'Olmaz.': ['Without a reason it closes the door.', 'بلا سبب تغلق الباب.'] } }]] },
  { h: ['Formal texts: -mAktA', 'النصوص الرسمية: ‎-mAktA'],
    p: [['In the news, on signs and in reports you read -mAktA(dIr) where people say -iyor: Nüfus artmaktadır = Nüfus artıyor. You need to understand it. In conversation it sounds like a newsreader at the breakfast table.', 'في الأخبار واللافتات والتقارير تقرأ ‎-mAktA(dIr) حيث يقول الناس ‎-iyor: ‏Nüfus artmaktadır = Nüfus artıyor.‎ يكفي أن تفهمها. وفي الكلام تبدو كمذيع أخبار على مائدة الفطور.']],
    pair: [['Fiyatlar artıyor.', 'Prices are rising. (you, to a friend)', 'الأسعار ترتفع. (أنت لصديق)'], ['Fiyatlar artmaktadır.', 'Prices are rising. (the newspaper)', 'الأسعار ترتفع. (الجريدة)']],
    check: [['a2-makta', ['mc', '“Asansör çalışmamaktadır.” Where do you read this?', [['on a sign in a building', 'على لافتة في بناية'], ['in a message from a friend', 'في رسالة من صديق'], ['in a love letter', 'في رسالة حب']], 0, 'A notice: the lift is out of order.', 'إعلان: المصعد معطل.', { plain: true, pr: '\u200e“Asansör çalışmamaktadır.”\u200e أين تقرأ هذه الجملة؟', skill: 'formal', no: { 'in a message from a friend': ['A friend writes: Asansör çalışmıyor.', 'الصديق يكتب: ‏Asansör çalışmıyor.'], 'in a love letter': ['Not very romantic!', 'ليست رومانسية جدًا!'] } }]]] },
  { h: ['Hobbies', 'الهوايات'],
    p: [['Boş zamanlarında ne yaparsın? Answers: Bulmaca çözerim. Belgesel izlerim. Pul biriktiririm, I collect stamps. En çok … severim. Hiç … yapmam.', '‏Boş zamanlarında ne yaparsın?‎ ماذا تفعل في وقت فراغك؟ الأجوبة: ‏Bulmaca çözerim‎ أحل الكلمات المتقاطعة. ‏Belgesel izlerim.‎ ‏Pul biriktiririm‎ أجمع الطوابع. ‏En çok … severim. Hiç … yapmam.']],
    check: [['a2-ar', ['mc', 'Selin bulmaca ___.', ['çözer', 'çözür', 'çözr'], 0, 'One syllable: -er.', 'مقطع واحد: ‎-er.', { skill: 'habit', no: { 'çözür': ['Not one of the thirteen.', 'ليس من الثلاثة عشر.'], 'çözr': ['A vowel is missing.', 'تنقص حركة.'] } }]]] }
],
graded: [
  { h: ['1. Requests', '1. طلبات'], ex: [['Tuzu uzatır mısın?', 'Would you pass the salt?', 'هل تناولني الملح؟'], ['Bir dakika bekler misiniz?', 'Would you wait a minute?', 'هل تنتظرون دقيقة؟'], ['Sesi biraz kısar mısın?', 'Would you turn the sound down a little?', 'هل تخفض الصوت قليلًا؟']] },
  { h: ['2. Saying no', '2. الرفض'], ex: [['Maalesef arabamı vermem.', 'I’m afraid I don’t lend my car.', 'للأسف لا أعير سيارتي.'], ['Üzgünüm, bu akşam olmaz.', 'Sorry, not this evening.', 'آسف، ليس هذا المساء.']] },
  { h: ['3. Offers', '3. عروض'], ex: [['Bir çay daha içer misiniz?', 'Would you like another tea?', 'هل ترغبون في شاي آخر؟'], ['Bizimle gelir misin?', 'Would you like to come with us?', 'هل تأتي معنا؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Affedersiniz, çantama bakar mısınız? İki dakika.', 'Excuse me, would you watch my bag? Two minutes.', 'عفوًا، هل تنتبهون لحقيبتي؟ دقيقتان.'], ['— Tabii, buyurun.', 'Of course, go ahead.', 'طبعًا، تفضلي.'], ['— Çok teşekkürler. Size bir kahve getireyim mi?', 'Thank you very much. Shall I bring you a coffee?', 'شكرًا جزيلًا. هل أحضر لكم قهوة؟'], ['— Çok iyi olur, sütsüz lütfen.', 'That would be great, without milk please.', 'سيكون ذلك رائعًا، بدون حليب من فضلك.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Boş zamanlarımda genellikle belgesel izlerim, korku filmi hiç izlemem.', 'In my free time I usually watch documentaries; I never watch horror films.', 'أشاهد الوثائقيات عادةً في وقت فراغي ولا أشاهد أفلام الرعب أبدًا.'], ['Bu formu doldurur ve imzalar mısınız?', 'Would you fill in this form and sign it?', 'هل تملؤون هذه الاستمارة وتوقعونها؟']] }
],
coreNote: ['Say what you like and what you never do with these words.', 'قل بهذه الكلمات ما تحبه وما لا تفعله أبدًا.'],
core: [
  { h: ['Free time', 'وقت الفراغ'], w: [['koleksiyon', [['koleksiyonum', 'my collection', 'مجموعتي']], [['koleksiyon yapmak', 'to collect things', 'جمع الأشياء']]], ['bulmaca', [['bulmacalar', 'puzzles', 'ألغاز']], [['bulmaca çözmek', 'to do a crossword', 'حل الكلمات المتقاطعة']]], ['belgesel', [['belgeseller', 'documentaries', 'وثائقيات']], [['belgesel izlemek', 'to watch a documentary', 'مشاهدة وثائقي']]], ['korku', [['korkusu', 'his fear', 'خوفه']], [['korku filmi', 'a horror film', 'فيلم رعب']]], ['günlük', [['günlüğüm', 'my diary', 'يومياتي']], [['günlük tutmak', 'to keep a diary', 'كتابة اليوميات']]]] },
  { h: ['Favours', 'خدمات'], w: [['taşımak', [['taşır mısın?', 'would you carry it?', 'هل تحمله؟']], [['kutu taşımak', 'to carry boxes', 'حمل الصناديق']]], ['imzalamak', [['imzalar mısınız?', 'would you sign?', 'هل توقعون؟']], [['formu imzalamak', 'to sign the form', 'توقيع الاستمارة']]], ['söndürmek', [['söndürür müsün?', 'would you switch it off?', 'هل تطفئه؟']], [['ışığı söndürmek', 'to switch off the light', 'إطفاء الضوء']]], ['ziyaret', [['ziyarete', 'for a visit', 'للزيارة']], [['ziyaret etmek', 'to visit', 'زيارة']]], ['dağıtmak', [['dağıtma!', 'don’t make a mess!', 'لا تُحدث فوضى!']], [['kitapları dağıtmak', 'to hand out the books', 'توزيع الكتب']]]] }
],
extra: [['iyilik', 'favour, kindness', 'معروف'], ['Memnuniyetle.', 'With pleasure.', 'بكل سرور.'], ['Tabii. Elbette.', 'Of course.', 'طبعًا.'], ['Maalesef.', 'Unfortunately.', 'للأسف.'], ['uzatmak', 'to pass (at table)', 'يناول'], ['sesi kısmak', 'to turn the sound down', 'يخفض الصوت'], ['boş zaman', 'free time', 'وقت الفراغ'], ['hafta sonları', 'at weekends', 'في عطل نهاية الأسبوع']],
guided: [
  ['match', [['Bekle!', 'wait! (order) · انتظر!'], ['Bekler misin?', 'would you wait? · هل تنتظر؟'], ['Bekleyelim mi?', 'shall we wait? · هل ننتظر؟'], ['Bekleyecek misin?', 'will you wait? · هل ستنتظر؟'], ['Bekliyor musun?', 'are you waiting? · هل أنت تنتظر؟']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['mc', 'To a friend: Pencereyi ___? Çok sıcak.', ['açar mısın', 'açıyor musun', 'açar mı'], 0, 'Aorist + mısın.', 'الصيغة + mısın.', { pr: 'لصديق: ‏Pencereyi ___? Çok sıcak.', skill: 'ask', hint: ['A request, and to “you”.', 'طلب موجه إلى «أنت».'], see: ['Kapıyı açar mısın?', 'Would you open the door?', 'هل تفتح الباب؟'], no: { 'açıyor musun': ['Are you opening it now?', 'هل تفتحها الآن؟'], 'açar mı': ['That asks about him.', 'هذه تسأل عن «هو».'] } }],
  ['fill', 'Bana yardım ed___ misin?', 'er', 'aorist', 'et → ed + er.', 'et ← ed + er.', { stem: 'ed', skill: 'ask', hint: ['One syllable: et-.', 'مقطع واحد: ‏et-.'] }],
  ['fill', 'Bana bir bardak su ver___ misiniz?', 'ir', 'aorist', 'vermek is one of the thirteen.', '‏vermek من الثلاثة عشر.', { stem: 'ver', skill: 'ask', hint: ['Is vermek in the chant of the thirteen?', 'هل vermek في أنشودة الثلاثة عشر؟'] }],
  ['order', 'Bu akşam bana biraz yardım eder misin?', 'Would you help me a little this evening?', 'هل تساعدني قليلًا هذا المساء؟', { hint: ['When, whom, how much, verb.', 'متى، من، كم، ثم الفعل.'] }],
  ['mc', '— Bir kahve daha içer misin? — ___, çok güzeldi.', ['Memnuniyetle', 'Maalesef', 'Asla'], 0, 'You accept.', 'توافق.', { skill: 'answer', hint: ['Was the coffee good?', 'هل كانت القهوة جيدة؟'], no: { 'Maalesef': ['That refuses.', 'هذه ترفض.'], 'Asla': ['Never! Very rude here.', 'أبدًا! فظة جدًا هنا.'] } }],
  ['a2-makta', ['mc', 'You tell a friend: Şirketimiz ___.', ['büyüyor', 'büyümektedir', 'büyüsene'], 0, 'In conversation: -iyor.', 'في الكلام: ‎-iyor.', { pr: 'تخبر صديقًا: ‏Şirketimiz ___.', skill: 'formal', hint: ['A friend, not a newspaper.', 'صديق لا جريدة.'], no: { 'büyümektedir': ['That is for the yearly report.', 'هذه للتقرير السنوي.'], 'büyüsene': ['That tells somebody to grow!', 'هذه تطلب من شخص أن يكبر!'] } }]],
  ['a2-ar', ['fill', 'Boş zamanlarımda günlük tut___. (ben)', 'arım', 'habit, ben', 'tut-ar-ım.', 'tut-ar-ım.', { stem: 'tut', skill: 'habit', hint: ['One syllable, then “I”.', 'مقطع واحد ثم «أنا».'] }]]
],
practice: [
  ['do', 'Make it a polite request (sen)', 'اجعلها طلبًا مهذبًا (sen)', 'Işığı söndür!', 'Işığı söndürür müsün?|Işığı söndürür müsün lütfen?', 'söndür + ür müsün?', 'söndür + ür müsün?', { skill: 'ask' }],
  ['do', 'Make it a polite request (siz)', 'اجعلها طلبًا مهذبًا (siz)', 'Burayı imzala!', 'Burayı imzalar mısınız?|Burayı imzalar mısınız lütfen?', 'imzala + r mısınız?', 'imzala + r mısınız?', { skill: 'ask' }],
  ['do', 'Make it a polite request (sen)', 'اجعلها طلبًا مهذبًا (sen)', 'Bana su getir!', 'Bana su getirir misin?|Bana su getirir misin lütfen?', 'getir + ir misin?', 'getir + ir misin?', { skill: 'ask' }],
  ['fill', 'Müziği biraz kıs___ mısınız?', 'ar', 'aorist', 'One syllable: kısar.', 'مقطع واحد: ‏kısar.', { stem: 'kıs', skill: 'ask' }],
  ['mc', 'Bana arabanı ___ misin?', ['verir', 'verer', 'veriyor'], 0, 'One of the thirteen.', 'من الثلاثة عشر.', { skill: 'ask' }],
  ['tr', 'Would you wait a minute, please? (siz)', 'هل تنتظرون دقيقة من فضلكم؟', 'Bir dakika bekler misiniz?|Bir dakika bekler misiniz lütfen?|Lütfen bir dakika bekler misiniz?|Bir dakika bekler misiniz, lütfen?', { skill: 'ask' }],
  ['tr', 'Would you like some tea? (sen)', 'هل تشرب الشاي؟', 'Çay içer misin?|Çay ister misin?|Biraz çay içer misin?', { skill: 'answer' }],
  ['a2-ar', ['tr', 'I never watch horror films.', 'لا أشاهد أفلام الرعب أبدًا.', 'Hiç korku filmi izlemem.|Korku filmi hiç izlemem.|Asla korku filmi izlemem.|Ben hiç korku filmi izlemem.', { skill: 'habit' }]],
  ['fix', 'Kapıyı açıyor musunuz lütfen?', 'Kapıyı açar mısınız lütfen?|Kapıyı açar mısınız, lütfen?', 'A request takes the aorist.', 'الطلب يأخذ هذه الصيغة.', { skill: 'ask' }],
  ['a2-makta', ['fix', 'Canım, yemek yapmaktayım, gel! (to your sister)', 'Canım, yemek yapıyorum, gel!', 'At home: -iyor.', 'في البيت: ‎-iyor.', { skill: 'formal' }]],
  ['build', 'siz / biz / fotoğraf / çek- (rica)', 'Bizim fotoğrafımızı çeker misiniz?|Fotoğrafımızı çeker misiniz?|Siz bizim fotoğrafımızı çeker misiniz?', 'Ask a stranger to take your photo.', 'اطلب من غريب أن يلتقط صورتكم.', { skill: 'ask' }]
],
dictation: [['Bana yardım eder misin?', 'Would you help me?', 'هل تساعدني؟'], ['Bir çay daha içer misiniz?', 'Would you like another tea?', 'هل ترغبون في شاي آخر؟'], ['Maalesef şimdi olmaz.', 'Unfortunately not now.', 'للأسف ليس الآن.']],
readMore: [
  ['mc', 'What do the three hobbies have in common?', [['They cost almost nothing and make people happy', 'لا تكلف شيئًا تقريبًا وتسعد الناس'], ['They are all sports', 'كلها رياضات'], ['They all need a team', 'كلها تحتاج فريقًا']], 0, 'Bus tickets, bread, silence.', 'تذاكر حافلات وخبز وصمت.', { plain: true, pr: 'ما المشترك بين الهوايات الثلاث؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Which sentence is in newspaper style?', [['… daha az hastalanmaktadır.', '… daha az hastalanmaktadır.'], ['Gece ekmek yaparım.', 'Gece ekmek yaparım.'], ['Bize yazar mısınız?', 'Bize yazar mısınız?']], 0, 'The doctor’s sentence has -maktadır.', 'جملة الطبيب فيها ‎-maktadır.', { plain: true, pr: 'أي جملة بأسلوب الجريدة؟', ask: ['Notice the form', 'لاحظ الصيغة'] }]
],
summary: { task: ['Close the text. Write one sentence about each person’s hobby, with the aorist.', 'أغلق النص واكتب جملة عن هواية كل شخص بصيغة ‎-(I/A)r.'], model: 'Sevim otobüs bileti koleksiyonu yapar. Barış geceleri ekmek yapar ve komşulara bırakır. Nilgün ormanda ve camide sessizliği kaydeder.' },
mission: { title: ['Three favours', 'ثلاث خدمات'], task: ['You are moving house on Saturday. Ask three different people for a favour, aloud: a friend, a neighbour, a stranger. Then write one message.', 'ستنتقل إلى بيت جديد يوم السبت. اطلب خدمة من ثلاثة أشخاص مختلفين بصوت عالٍ: صديق وجار وغريب. ثم اكتب رسالة واحدة.'],
  steps: [['Greet, and say what is happening', 'سلّم وقل ما الأمر'], ['Ask politely: sen or siz?', 'اطلب بأدب: ‏sen أم siz؟'], ['Offer something in return', 'اعرض شيئًا بالمقابل'], ['Make it easy to say no', 'اجعل الرفض سهلًا'], ['Thank them', 'اشكرهم']],
  model: 'Selam Emre! Cumartesi yeni eve taşınıyorum. Bana bir iyilik yapar mısın? Kutuları beraber taşır mıyız? Sabah onda başlarız, iki saat sürer. Sonra sana kebap ısmarlarım! Vaktin yok mu? Sorun değil, başka birine sorarım. Bir de büyük çantanı bir gün bana verir misin? Şimdiden çok teşekkürler!' },
aloud: ['Kapıyı açar mısın?', 'Bir dakika bekler misiniz?', 'Memnuniyetle!', 'Maalesef, şimdi olmaz.'],
auto: { min: 40, need: [['any', 1, 'mısın|misin|musun|müsün|mısınız|misiniz|musunuz|müsünüz|mıyız|miyiz', 'a request', 'طلب'], ['any', 1, 'teşekkürler|teşekkür|lütfen', 'please, thanks', 'من فضلك، شكرًا']] },
slips: [
  { who: 'ar', bad: 'Kapıyı aç lütfen. (to a stranger)', good: 'Kapıyı açar mısınız?', why: ['“Min faḍlak” with an order is still an order in Turkish.', '«من فضلك» مع الأمر تبقى أمرًا في التركية.'] },
  { who: 'en', bad: 'Yardım edecek misin? (as a request)', good: 'Yardım eder misin?', why: ['“Will you help?” sounds like checking a plan.', '«هل ستساعد؟» تبدو كالتأكد من خطة.'] },
  { who: 'all', bad: 'Bekler mısın?', good: 'Bekler misin?', why: ['mI follows the last vowel: bekler, e → mi.', '‏mI تتبع آخر حركة: ‏bekler, e ← mi.'] },
  { who: 'all', bad: 'verer misin, alar mısın', good: 'verir misin, alır mısın', why: ['Two of the thirteen.', 'اثنان من الثلاثة عشر.'] }
],
test: [
  ['mc', 'Affedersiniz, bana yolu ___?', ['tarif eder misiniz', 'tarif et', 'tarif ediyor musun'], 0, 'A request to a stranger.', 'طلب لشخص غريب.', { skill: 'ask' }],
  ['mc', 'Bu cümleyi ___ musunuz?', ['okur', 'yazar', 'söyler'], 0, 'musunuz follows u: okur.', '‏musunuz تتبع u: ‏okur.', { skill: 'ask' }],
  ['fill', 'Kitabını bana gönder___ misin?', 'ir', 'aorist', 'Two syllables: gönderir.', 'مقطعان: ‏gönderir.', { stem: 'gönder', skill: 'ask' }],
  ['mc', '— Bizimle yemeğe gelir misin? You can’t. A kind answer: …', ['Çok isterdim ama çalışıyorum. Başka zaman gelirim.', 'Gelmem.', 'Memnuniyetle.'], 0, 'A reason and another time. (Çok isterdim: I would have loved to.)', 'سبب ووقت آخر. (‏Çok isterdim: كنت أود ذلك كثيرًا.)', { pr: '‏— Bizimle yemeğe gelir misin?‎ لا تستطيع. جواب لطيف: …', skill: 'answer' }],
  ['a2-makta', ['mc', '“Kütüphane yenilenmektedir.” In daily language: Kütüphane ___.', ['yenileniyor', 'yenilendi', 'yenilesin'], 0, '-mektedir = -iyor.', '‎-mektedir = ‎-iyor.', { pr: '\u200e“Kütüphane yenilenmektedir.”\u200e باللغة اليومية: ‏Kütüphane ___.', skill: 'formal' }]],
  ['do', 'Make it a polite request (siz)', 'اجعلها طلبًا مهذبًا (siz)', 'Kapıyı kapat!', 'Kapıyı kapatır mısınız?|Kapıyı kapatır mısınız lütfen?', 'kapat + ır mısınız?', 'kapat + ır mısınız?', { skill: 'ask' }],
  ['tr', 'Would you pass the bread? (sen)', 'هل تناولني الخبز؟', 'Ekmeği uzatır mısın?|Ekmeği verir misin?|Bana ekmeği uzatır mısın?|Bana ekmeği verir misin?', { skill: 'ask' }],
  ['a2-ar', ['tr', 'What do you do in your free time? (sen)', 'ماذا تفعل في وقت فراغك؟', 'Boş zamanlarında ne yaparsın?|Boş zamanında ne yaparsın?|Sen boş zamanlarında ne yaparsın?', { skill: 'habit' }]],
  ['fix', 'Beni eve götürür mısın?', 'Beni eve götürür müsün?', 'ü → mü.', '‏ü ← mü.', { skill: 'ask' }],
  ['a2-ar', ['fix', 'Annem dedikodu sevmem.', 'Annem dedikodu sevmez.', 'She: -mez.', 'هي: ‎-mez.', { skill: 'habit' }]]
],
recall: [['Would you help me? (sen)', 'هل تساعدني؟', 'Bana yardım eder misin?'], ['Would you wait a minute? (siz)', 'هل تنتظرون دقيقة؟', 'Bir dakika bekler misiniz?'], ['With pleasure.', 'بكل سرور.', 'Memnuniyetle.'], ['Unfortunately not now.', 'للأسف ليس الآن.', 'Maalesef şimdi olmaz.'], ['Would you like another tea? (siz)', 'هل ترغبون في شاي آخر؟', 'Bir çay daha içer misiniz?'], ['Would you do me a favour? (sen)', 'هل تسدي لي معروفًا؟', 'Bana bir iyilik yapar mısın?'], ['Would you take our photo? (siz)', 'هل تلتقطون صورتنا؟', 'Fotoğrafımızı çeker misiniz?']],
skills: { ask: ['polite requests', 'الطلب المهذب'], answer: ['yes and a kind no', 'الموافقة والرفض اللطيف'], formal: ['newspaper language', 'لغة الجريدة'], habit: ['hobbies and habits', 'الهوايات والعادات'] }
});
