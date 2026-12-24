/* A1 · 3C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a1-3c', {
tag: 'a1-istemek', min: 100, sittings: 3,
can: [['Say what you want and do not want to do', 'أن تقول ماذا تريد أن تفعل وما لا تريد'], ['Invite somebody, accept and refuse kindly', 'أن تدعو شخصًا وتقبل وترفض بلطف'], ['Ask for something politely in a café, shop or office', 'أن تطلب شيئًا بأدب في مقهى أو متجر أو دائرة'], ['Buy a ticket', 'أن تشتري تذكرة']],
warm: [
  ['a1-dat-abl', ['fill', 'Hafta sonu müze___ gidiyoruz.', 'ye', '-(y)A', 'To the museum: y, e.', 'إلى المتحف: ‏y ثم e.', { stem: 'müze', hint: ['Two vowels would meet.', 'ستلتقي حركتان.'] }]],
  ['a1-iyor', ['do', 'Say that it is not so', 'انفِ الجملة', 'Kahve içiyorum.', 'Kahve içmiyorum.', '-mi- before -yor.', '‎-mi- قبل ‎-yor.']],
  ['a1-iyor', ['tr', 'What are you doing tomorrow? (sen)', 'ماذا تفعل غدًا؟', 'Yarın ne yapıyorsun?|Sen yarın ne yapıyorsun?']]
],
intro: {
  title: 'Benimle gelmek istiyor musun?', en: 'Do you want to come with me?', ar: 'هل تريد أن تأتي معي؟',
  scene: ['Lina has two concert tickets. She calls Yusuf.', 'لدى لينا تذكرتان لحفلة موسيقية. تتصل بيوسف.'],
  lines: [
    ['Lina', 'Yusuf, cuma akşamı müsait misin?', 'Yusuf, are you free on Friday evening?', 'يوسف، هل أنت متفرغ مساء الجمعة؟'],
    ['Yusuf', 'Evet, neden?', 'Yes, why?', 'نعم، لماذا؟'],
    ['Lina', 'Konsere gitmek istiyorum ama yalnız gitmek istemiyorum. Gelmek istiyor musun?', 'I want to go to a concert, but I don’t want to go alone. Do you want to come?', 'أريد الذهاب إلى حفلة لكنني لا أريد الذهاب وحدي. هل تريد أن تأتي؟'],
    ['Yusuf', 'Çok istiyorum! Biletler pahalı mı?', 'I’d love to! Are the tickets expensive?', 'أريد كثيرًا! هل التذاكر غالية؟'],
    ['Lina', 'Hayır, hediye!', 'No, they’re a present!', 'لا، إنها هدية!'],
    ['Yusuf', 'Harika! Önce bir şey yemek istiyor musun?', 'Great! Do you want to eat something first?', 'رائع! هل تريدين أن نأكل شيئًا أولًا؟'],
    ['Lina', 'Olur. Altı buçuk uygun mu?', 'OK. Is half past six all right?', 'حسنًا. هل السادسة والنصف مناسبة؟'],
    ['Yusuf', 'Çok uygun. Görüşürüz!', 'Perfect. See you!', 'مناسبة جدًا. إلى اللقاء!']
  ],
  notice: [
    ['mc', 'gitmek istiyorum, gelmek istiyor musun: what form does the first verb have?', [['the dictionary form, with -mek', 'صيغة القاموس مع ‎-mek'], ['the form with -yor', 'الصيغة مع ‎-yor'], ['the bare verb', 'الفعل المجرد']], 0, 'Only istemek changes. The other verb stays as you find it in the dictionary.', 'فقط istemek يتغير، والفعل الآخر يبقى كما في القاموس.', { plain: true, pr: '‏gitmek istiyorum, gelmek istiyor musun: ما صيغة الفعل الأول؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Lina neden Yusuf’u arıyor?', [['She doesn’t want to go alone', 'لا تريد الذهاب وحدها'], ['She has no ticket', 'ليس لديها تذكرة'], ['She is ill', 'هي مريضة']], 0, '“Yalnız gitmek istemiyorum.”', '«Yalnız gitmek istemiyorum.»', { plain: true, pr: 'لماذا تتصل لينا بيوسف؟' }]
  ]
},
rules: [
  { h: ['I want a tea, I want to drink tea', 'أريد شايًا، أريد أن أشرب شايًا'],
    p: [['With a thing: Bir çay istiyorum. With an action: verb + -mek or -mak, then istemek: Çay içmek istiyorum.', 'مع شيء: ‏Bir çay istiyorum.‎ ومع فعل: الفعل + ‎-mek أو ‎-mak ثم istemek: ‏Çay içmek istiyorum.'], ['The first verb never changes. Only istemek shows who, when and not.', 'الفعل الأول لا يتغير. في العربية نقول «أريد أن أشرب» ونصرّف الفعلين، أما في التركية فنصرّف istemek فقط.']],
    parts: [[[['iç', 's', 'drink', 'شرب'], ['mek', 'c', 'to', 'أن']], 'to drink', 'أن يشرب'], [[['al', 's', 'buy', 'شراء'], ['mak', 'c', 'to', 'أن']], 'to buy', 'أن يشتري']],
    build: { ends: ['mak', 'mek'], words: [['git', 'mek'], ['al', 'mak'], ['otur', 'mak'], ['gör', 'mek'], ['çalış', 'mak'], ['ye', 'mek'], ['uyu', 'mak'], ['izle', 'mek']] },
    check: [['mc', 'You are tired. You say: …', ['Uyumak istiyorum.', 'Uyuyorum istiyorum.', 'Uyu istiyorum.'], 0, 'uyumak + istiyorum.', '‏uyumak + istiyorum.', { pr: 'أنت متعب فتقول: …', skill: 'form', no: { 'Uyuyorum istiyorum.': ['Only one verb shows the person.', 'فعل واحد فقط يحمل لاحقة الشخص.'], 'Uyu istiyorum.': ['The first verb needs -mak.', 'الفعل الأول يحتاج ‎-mak.'] } }]] },
  { h: ['Not wanting, and asking', 'عدم الرغبة والسؤال'],
    p: [['“Not” stands on istemek: Gitmek istemiyorum. The question too: Gitmek istiyor musun?', 'النفي على istemek: ‏Gitmek istemiyorum.‎ وكذلك السؤال: ‏Gitmek istiyor musun?']],
    table: { head: ['', 'Yes', 'No', 'Question'], rows: [['ben', 'gitmek istiyorum', 'gitmek istemiyorum', '–'], ['sen', 'gitmek istiyorsun', 'gitmek istemiyorsun', 'gitmek istiyor musun?'], ['biz', 'gitmek istiyoruz', 'gitmek istemiyoruz', 'gitmek istiyor muyuz?'], ['siz', 'gitmek istiyorsunuz', 'gitmek istemiyorsunuz', 'gitmek istiyor musunuz?']] },
    check: [['mc', 'It is raining. We don’t want to go out: …', ['Dışarı çıkmak istemiyoruz.', 'Dışarı çıkmamak istiyoruz.', 'Dışarı çıkmıyoruz istiyoruz.'], 0, 'istemek carries “not” and “we”.', '‏istemek تحمل النفي و«نحن».', { pr: 'المطر يهطل ولا نريد الخروج: …', skill: 'not', no: { 'Dışarı çıkmamak istiyoruz.': ['Possible only if you mean “we want to stay in”. The normal sentence puts “not” on istemek.', 'ممكنة فقط بمعنى «نريد ألا نخرج». الجملة المعتادة تضع النفي على istemek.'], 'Dışarı çıkmıyoruz istiyoruz.': ['Two verbs with a person: one is enough.', 'فعلان مصرّفان: واحد يكفي.'] } }]] },
  { h: ['Softer: may I have …?', 'ألطف: هل يمكنني …؟'],
    p: [['… alabilir miyim? is the polite sentence for cafés and shops: Bir çay alabilir miyim? For other actions: Girebilir miyim? (May I come in?) Oturabilir miyim? (May I sit down?)', '‏… alabilir miyim?‎ هي الجملة المهذبة في المقاهي والمتاجر: ‏Bir çay alabilir miyim?‎ ولأفعال أخرى: ‏Girebilir miyim?‎ (هل يمكنني الدخول؟) ‏Oturabilir miyim?‎ (هل يمكنني الجلوس؟)'], ['To ask the other person to do something, end with misiniz: Tekrar edebilir misiniz? (Could you repeat?) Learn these as ready phrases.', 'لتطلب من الآخر أن يفعل شيئًا اختم بـ misiniz: ‏Tekrar edebilir misiniz?‎ (هل يمكنك أن تعيد؟). احفظها عبارات جاهزة.']],
    pair: [['Alabilir miyim?', 'I do it: may I have?', 'أنا أفعل: هل يمكنني أن آخذ؟'], ['Verebilir misiniz?', 'you do it: could you give?', 'أنت تفعل: هل يمكنك أن تعطي؟']],
    check: [['a1-rica', ['mc', 'You did not hear the clerk. You say: …', ['Tekrar edebilir misiniz?', 'Tekrar edebilir miyim?', 'Tekrar ediyorsunuz?'], 0, 'The clerk repeats: misiniz.', 'الموظف هو من يعيد: ‏misiniz.', { pr: 'لم تسمع الموظف فتقول: …', skill: 'polite', no: { 'Tekrar edebilir miyim?': ['That means “May I repeat?”', 'هذه تعني «هل يمكنني أن أعيد؟»'], 'Tekrar ediyorsunuz?': ['That says “You are repeating?”', 'هذه تعني «أنت تعيد؟»'] } }]]] },
  { h: ['Yes, no, maybe', 'نعم، لا، ربما'],
    p: [['To accept: Olur. Çok isterim! Harika fikir! To refuse kindly, give a reason: Çok isterim ama yarın sınavım var.', 'للقبول: ‏Olur. Çok isterim! Harika fikir!‎ وللرفض بلطف اذكر سببًا: ‏Çok isterim ama yarın sınavım var.'], ['A bare Hayır, istemiyorum sounds hard to a friend.', '‏Hayır, istemiyorum‎ وحدها تبدو جافة لصديق.']],
    check: [['mc', 'A friend invites you, but you have an exam tomorrow. The kind answer is …', ['Çok isterim ama yarın sınavım var.', 'İstemiyorum.', 'Hayır.'], 0, 'First the wish, then the reason.', 'الرغبة أولًا ثم السبب.', { pr: 'يدعوك صديق لكن عندك امتحان غدًا. الجواب اللطيف هو …', skill: 'invite', no: { 'İstemiyorum.': ['Correct, but it sounds as if you do not like him.', 'صحيحة، لكنها توحي بأنك لا تحبه.'], 'Hayır.': ['Too short for a friend. Give a reason.', 'قصيرة جدًا لصديق. اذكر سببًا.'] } }]] }
],
graded: [
  { h: ['1. I want', '1. أريد'], ex: [['Su istiyorum.', 'I want water.', 'أريد ماء.'], ['Türkçe öğrenmek istiyorum.', 'I want to learn Turkish.', 'أريد أن أتعلم التركية.'], ['Vapura binmek istiyoruz.', 'We want to take the ferry.', 'نريد أن نركب العبّارة.']] },
  { h: ['2. I don’t want', '2. لا أريد'], ex: [['Bugün yemek yapmak istemiyorum.', 'I don’t want to cook today.', 'لا أريد أن أطبخ اليوم.'], ['Çocuk uyumak istemiyor.', 'The child doesn’t want to sleep.', 'الطفل لا يريد أن ينام.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Ne içmek istiyorsunuz?', 'What would you like to drink?', 'ماذا تريدون أن تشربوا؟'], ['Bizimle gelmek istiyor musun?', 'Do you want to come with us?', 'هل تريد أن تأتي معنا؟'], ['Bir şey sorabilir miyim?', 'May I ask something?', 'هل يمكنني أن أسأل سؤالًا؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Hoş geldiniz, ne istiyorsunuz?', 'Welcome, what would you like?', 'أهلًا، ماذا تريدون؟'], ['— Bir Türk kahvesi alabilir miyim?', 'May I have a Turkish coffee?', 'هل يمكنني أن آخذ قهوة تركية؟'], ['— Tabii. Şekerli mi, sade mi?', 'Of course. With sugar or plain?', 'طبعًا. بسكر أم سادة؟'], ['— Orta, lütfen.', 'Medium, please.', 'وسط من فضلك.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Hafta sonu müzeye gitmek istiyorum ama hava çok güzel!', 'At the weekend I want to go to the museum, but the weather is so nice!', 'أريد الذهاب إلى المتحف في العطلة لكن الجو جميل جدًا!'], ['Yalnız gitmek istemiyorum, benimle gelmek istiyor musun?', 'I don’t want to go alone; do you want to come with me?', 'لا أريد الذهاب وحدي، هل تريد أن تأتي معي؟']] }
],
coreNote: ['Learn each word in an invitation or a request.', 'تعلّم كل كلمة داخل دعوة أو طلب.'],
core: [
  { h: ['Going out', 'الخروج'], w: [['konser', [['konsere gitmek', 'to go to a concert', 'الذهاب إلى حفلة']], [['konser bileti', 'a concert ticket', 'تذكرة حفلة']]], ['müze', [['müzeyi gezmek', 'to visit the museum', 'زيارة المتحف']], [['müze kart', 'a museum pass', 'بطاقة المتاحف']]], ['seans', [['saat dokuz seansı', 'the nine o’clock showing', 'عرض التاسعة']], [['akşam seansı', 'the evening showing', 'العرض المسائي']]]] },
  { h: ['Arranging', 'الترتيب'], w: [['müsait', [['müsaitim', 'I’m free', 'أنا متفرغ']], [['Müsait misin?', 'Are you free?', 'هل أنت متفرغ؟']]], ['uygun', [['uygun mu?', 'is it all right?', 'هل هو مناسب؟']], [['uygun fiyat', 'a reasonable price', 'سعر مناسب']]], ['rezervasyon', [['rezervasyon yapmak', 'to make a reservation', 'القيام بحجز']], [['iki kişilik', 'for two people', 'لشخصين']]], ['fikir', [['güzel fikir!', 'good idea!', 'فكرة جميلة!']], [['bir fikir vermek', 'to give an idea', 'إعطاء فكرة']]]] }
],
extra: [['yalnız', 'alone', 'وحيدًا'], ['benimle, seninle', 'with me, with you', 'معي، معك'], ['Olur.', 'OK, all right.', 'حسنًا.'], ['Çok isterim!', 'I’d love to!', 'يسعدني ذلك!'], ['bir şey', 'something', 'شيء'], ['tam bilet', 'full-price ticket', 'تذكرة كاملة'], ['önde, arkada', 'in front, at the back', 'في الأمام، في الخلف'], ['İyi seyirler!', 'Enjoy the film!', 'مشاهدة ممتعة!'], ['sade, orta, şekerli', 'plain, medium, sweet (coffee)', 'سادة، وسط، حلوة (قهوة)']],
guided: [
  ['match', [['Gelmek istiyor musun?', 'Çok isterim!'], ['Ne içmek istiyorsunuz?', 'Bir çay, lütfen.'], ['Saat yedi uygun mu?', 'Evet, çok uygun.'], ['Girebilir miyim?', 'Tabii, buyurun!'], ['Müsait misin?', 'Hayır, çalışıyorum.']], 'Match the question with the answer.', 'صل السؤال بالجواب.'],
  ['suf', 'Yeni bir telefon al___ istiyorum.', 'mak', ['mak', 'mek', 'ıyor'], 'al-: a, so -mak.', 'al-: حركة a إذن ‎-mak.', { stem: 'al', skill: 'form', hint: ['Last vowel of al-?', 'ما آخر حركة في al-؟'], see: ['Kahve almak istiyorum.', 'I want to buy coffee.', 'أريد أن أشتري قهوة.'], no: { 'ıyor': ['Before istemek the verb keeps its dictionary form.', 'قبل istemek يبقى الفعل بصيغة القاموس.'] } }],
  ['suf', 'Biz bu filmi izle___ istemiyoruz.', 'mek', ['mak', 'mek', 'me'], 'izle-: e, so -mek.', 'izle-: حركة e إذن ‎-mek.', { stem: 'izle', skill: 'form', hint: ['Last vowel of izle-?', 'ما آخر حركة في izle-؟'], see: ['Yemek istemiyorum.', 'I don’t want to eat.', 'لا أريد أن آكل.'], no: { 'me': ['“Not” is already on istemek.', 'النفي موجود على istemek.'] } }],
  ['order', 'Benimle tiyatroya gelmek istiyor musun?', 'Do you want to come to the theatre with me?', 'هل تريد أن تأتي معي إلى المسرح؟', { hint: ['With whom, where to, what, and istemek at the end.', 'مع من، إلى أين، ماذا، و istemek في الآخر.'] }],
  ['fill', 'Çok yorgunum, dışarı çıkmak iste___.', 'miyorum', 'not', 'iste- + mi + yor + um.', 'iste- + mi + yor + um.', { skill: 'not', hint: ['You are tired. Do you want to go out?', 'أنت متعب. هل تريد الخروج؟'] }],
  ['a1-rica', ['mc', 'You want to sit next to a stranger on the bus. You ask: …', ['Oturabilir miyim?', 'Oturabilir misiniz?', 'Otur!'], 0, 'You sit: miyim.', 'أنت تجلس: ‏miyim.', { pr: 'تريد الجلوس بجانب شخص غريب في الحافلة فتسأل: …', skill: 'polite', hint: ['Who will sit down: you or the stranger?', 'من سيجلس: أنت أم الغريب؟'], no: { 'Oturabilir misiniz?': ['That asks the stranger to sit down.', 'هذه تطلب من الغريب أن يجلس.'], 'Otur!': ['That is an order.', 'هذا أمر.'] } }]],
  ['a1-rica', ['order', 'Hesabı alabilir miyim, lütfen?', 'May I have the bill, please?', 'هل يمكنني الحصول على الحساب من فضلك؟', { hint: ['The thing first, lütfen last.', 'الشيء أولًا و lütfen أخيرًا.'] }]],
  ['fill', 'Onlar ne yapmak istiyor___?', 'lar', '“they”', 'they: istiyorlar.', 'هم: ‏istiyorlar.', { skill: 'not', hint: ['The sentence is about onlar.', 'الجملة عن onlar.'] }]
],
practice: [
  ['fill', 'Bir bilet ___ istiyorum. (almak)', 'almak', 'verb', 'The dictionary form stays.', 'تبقى صيغة القاموس.', { skill: 'form' }],
  ['fill', 'Siz ne yemek istiyor___?', 'sunuz', '“you”', 'With ne: istiyorsunuz.', 'مع ne: ‏istiyorsunuz.', { skill: 'form' }],
  ['do', 'Say that you want to do it', 'قل إنك تريد أن تفعل ذلك', 'Denizde yüzüyorum.', 'Denizde yüzmek istiyorum.|Ben denizde yüzmek istiyorum.', 'yüzmek + istiyorum.', '‏yüzmek + istiyorum.', { skill: 'form' }],
  ['do', 'Say that you do not want to do it', 'قل إنك لا تريد أن تفعل ذلك', 'Erken kalkıyorum.', 'Erken kalkmak istemiyorum.|Ben erken kalkmak istemiyorum.', 'kalkmak + istemiyorum.', '‏kalkmak + istemiyorum.', { skill: 'not' }],
  ['do', 'Invite a friend to do it with you', 'ادعُ صديقًا ليفعل ذلك معك', 'Maça gidiyorum.', 'Benimle maça gelmek istiyor musun?|Maça gelmek istiyor musun?', 'gelmek istiyor musun?', '‏gelmek istiyor musun?', { skill: 'invite' }],
  ['a1-rica', ['tr', 'May I have a glass of water?', 'هل يمكنني أن آخذ كوب ماء؟', 'Bir bardak su alabilir miyim?', { skill: 'polite' }]],
  ['tr', 'I want to learn Turkish.', 'أريد أن أتعلم التركية.', 'Türkçe öğrenmek istiyorum.|Ben Türkçe öğrenmek istiyorum.', { skill: 'form' }],
  ['tr', 'Do you want to come? (siz)', 'هل تريدون أن تأتوا؟', 'Gelmek istiyor musunuz?|Siz gelmek istiyor musunuz?', { skill: 'invite' }],
  ['fix', 'Sinemaya gidiyorum istiyorum.', 'Sinemaya gitmek istiyorum.', 'The first verb keeps -mek.', 'الفعل الأول يبقى مع ‎-mek.', { skill: 'form' }],
  ['a1-rica', ['fix', 'Bir çay alabilirim mi?', 'Bir çay alabilir miyim?', 'The person goes to mi.', 'تنتقل اللاحقة إلى mi.', { skill: 'polite' }]],
  ['build', 'biz / konser / iki bilet / istemek', 'Biz konsere iki bilet istiyoruz.|Konsere iki bilet istiyoruz.', 'Ask for two concert tickets.', 'اطلب تذكرتين للحفلة.', { skill: 'form' }]
],
dictation: [['Bir çay alabilir miyim?', 'May I have a tea?', 'هل يمكنني أن آخذ شايًا؟'], ['Bizimle gelmek istiyor musun?', 'Do you want to come with us?', 'هل تريد أن تأتي معنا؟'], ['Yalnız gitmek istemiyorum.', 'I don’t want to go alone.', 'لا أريد الذهاب وحدي.']],
readMore: [
  ['mc', 'What do they decide in the end?', [['to meet at eleven at the pier', 'اللقاء في الحادية عشرة عند الرصيف'], ['to meet at ten at the museum', 'اللقاء في العاشرة عند المتحف'], ['to stay at home', 'البقاء في البيت']], 0, '“On birde Beşiktaş İskelesi’nde buluşuyoruz.”', '«On birde Beşiktaş İskelesi’nde buluşuyoruz.»', { plain: true, pr: 'ماذا قرروا في النهاية؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Mei wants “simit atmak”. To whom?', [['to the seagulls', 'للنوارس'], ['to Yusuf', 'ليوسف'], ['to the cats', 'للقطط']], 0, 'martılara: to the seagulls. People throw them simit from the ferry.', '‏martılara: للنوارس. يرمي الناس لها السميط من العبّارة.', { plain: true, pr: 'تريد مي أن ترمي السميط \u200e(simit atmak)\u200e. لمن؟', ask: ['Detail', 'تفصيل'] }]
],
summary: { task: ['Close the text and write: what does Mei want to do on Saturday, and what doesn’t she want?', 'أغلق النص واكتب: ماذا تريد مي أن تفعل يوم السبت؟ وماذا لا تريد؟'], model: 'Mei vapura binmek ve simit yemek istiyor. Yalnız gitmek istemiyor.' },
mission: { title: ['An invitation', 'دعوة'], task: ['Invite a real person this week, in Turkish if you can. First practise aloud.', 'ادعُ شخصًا حقيقيًا هذا الأسبوع، بالتركية إن استطعت. تدرّب أولًا بصوت عالٍ.'],
  steps: [['Ask if the person is free', 'اسأل هل الشخص متفرغ'], ['Say what you want to do', 'قل ماذا تريد أن تفعل'], ['Ask if he or she wants to come', 'اسأل هل يريد أن يأتي'], ['Suggest a day and a time', 'اقترح يومًا ووقتًا'], ['Now play the friend who cannot come: refuse kindly', 'العب الآن دور الصديق الذي لا يستطيع: ارفض بلطف']],
  model: 'Selam Elif! Cumartesi müsait misin? Sahile gitmek ve balık ekmek yemek istiyorum. Gelmek istiyor musun? Saat iki uygun mu? — Çok isterim ama cumartesi çalışıyorum. Pazar günü uygun mu?' },
aloud: ['Bir Türk kahvesi alabilir miyim?', 'Tekrar edebilir misiniz?', 'Bizimle gelmek istiyor musun?', 'Çok isterim ama yarın çalışıyorum.'],
auto: { min: 20, need: [['any', 1, 'istiyorum|istiyoruz', 'istiyorum', 'istiyorum'], ['any', 1, 'musun|musunuz|mu|mı|mi', 'a question with mI', 'سؤال مع mI']] },
slips: [
  { who: 'ar', bad: 'İstiyorum gidiyorum.', good: 'Gitmek istiyorum.', why: ['The wanted action comes first, with -mek.', 'في العربية «أريد أن أذهب» بفعلين مصرّفين. في التركية الفعل المطلوب أولًا مع ‎-mek.'] },
  { who: 'en', bad: 'Ben istiyorum için gitmek.', good: 'Gitmek istiyorum.', why: ['No word for “to”: -mek already says it.', 'لا كلمة زائدة، ‎-mek تكفي.'] },
  { who: 'all', bad: 'Gitmek istiyorsun mu?', good: 'Gitmek istiyor musun?', why: ['The person goes to mu.', 'تنتقل اللاحقة إلى mu.'] },
  { who: 'all', bad: 'Su istiyorum!', good: 'Su alabilir miyim, lütfen?', why: ['Correct, but in a café the softer sentence is better.', 'صحيحة، لكن الجملة الألطف أفضل في المقهى.'] }
],
test: [
  ['suf', 'Bavul taşı___ istemiyorum.', 'mak', ['mak', 'mek'], 'taşı-: ı, so -mak.', 'taşı-: حركة ı إذن ‎-mak.', { stem: 'taşı', skill: 'form' }],
  ['fill', 'Biz denize git___ istiyoruz.', 'mek', 'verb', 'git-: i, so -mek.', 'git-: حركة i إذن ‎-mek.', { stem: 'git', skill: 'form' }],
  ['mc', 'Selin et yemiyor. Selin et yemek ___.', ['istemiyor', 'istemiyorum', 'istiyor'], 0, 'Selin: no person ending; and not.', 'سيلين: بلا لاحقة شخص مع النفي.', { skill: 'not' }],
  ['a1-rica', ['mc', 'You call a hotel. You say: …', ['Rezervasyon yapmak istiyorum.', 'Rezervasyon yapıyorsunuz.', 'Rezervasyon yap!'], 0, 'A clear and polite start.', 'بداية واضحة ومهذبة.', { pr: 'تتصل بفندق فتقول: …', skill: 'polite' }]],
  ['do', 'Say that you do not want to do it', 'قل إنك لا تريد أن تفعل ذلك', 'Televizyon izliyorum.', 'Televizyon izlemek istemiyorum.|Ben televizyon izlemek istemiyorum.', 'izlemek + istemiyorum.', '‏izlemek + istemiyorum.', { skill: 'not' }],
  ['a1-rica', ['do', 'Ask for it softly', 'اطلبه بلطف', 'Bir kahve istiyorum.', 'Bir kahve alabilir miyim?|Bir kahve alabilir miyim, lütfen?', '… alabilir miyim?', '‏… alabilir miyim?', { skill: 'polite' }]],
  ['tr', 'What do you want to drink? (sen)', 'ماذا تريد أن تشرب؟', 'Ne içmek istiyorsun?|Sen ne içmek istiyorsun?', { skill: 'invite' }],
  ['tr', 'I want to go to the museum.', 'أريد الذهاب إلى المتحف.', 'Müzeye gitmek istiyorum.|Ben müzeye gitmek istiyorum.', { skill: 'form' }],
  ['fix', 'Dans etmek istemiyorsun mu?', 'Dans etmek istemiyor musun?', 'The person goes to mu.', 'تنتقل اللاحقة إلى mu.', { skill: 'not' }],
  ['fix', 'Ben ev almak istiyor.', 'Ben ev almak istiyorum.', 'ben: -um.', '‏ben: ‎-um.', { skill: 'form' }]
],
recall: [['I want to go home.', 'أريد الذهاب إلى البيت.', 'Eve gitmek istiyorum.'], ['I don’t want to work.', 'لا أريد أن أعمل.', 'Çalışmak istemiyorum.'], ['May I have a tea?', 'هل يمكنني أن آخذ شايًا؟', 'Bir çay alabilir miyim?'], ['Could you repeat?', 'هل يمكنك أن تعيد؟', 'Tekrar edebilir misiniz?'], ['Are you free? (sen)', 'هل أنت متفرغ؟', 'Müsait misin?'], ['I’d love to, but …', 'يسعدني ذلك، لكن …', 'Çok isterim ama …'], ['May I come in?', 'هل يمكنني الدخول؟', 'Girebilir miyim?']],
skills: { form: ['-mak + istemek', '‎-mak + istemek'], not: ['not wanting', 'عدم الرغبة'], polite: ['polite requests', 'طلبات مهذبة'], invite: ['inviting and answering', 'الدعوة والرد'] }
});
