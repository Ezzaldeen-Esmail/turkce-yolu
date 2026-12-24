/* A2 · 4A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a2-4a', {
tag: 'a2-mis', min: 110, sittings: 3,
can: [['Pass on news you did not see yourself', 'أن تنقل خبرًا لم تره بنفسك'], ['Guess what happened from what you see', 'أن تستنتج ما حدث مما تراه'], ['Show surprise: I must have fallen asleep!', 'أن تعبر عن المفاجأة: يبدو أنني نمت!'], ['Choose between -DI and -mIş', 'أن تختار بين ‎-DI و ‎-mIş']],
warm: [
  ['a2-di', ['suf', 'Dün komşumuz taşın___.', 'dı', ['dı', 'di', 'tı', 'dım'], 'taşın: ı.', 'taşın: حركة ı.', { stem: 'taşın' }]],
  ['a2-idi', ['tr', 'He was ill.', 'كان مريضًا.', 'Hastaydı.|O hastaydı.']],
  ['a2-gibi-kadar', ['mc', 'Bebek melek ___ uyuyor.', ['gibi', 'kadar', 'ile'], 0, 'Like an angel.', 'كالملاك.']]
],
intro: {
  title: 'Haberin var mı?', en: 'Have you heard?', ar: 'هل عندك خبر؟',
  scene: ['Mei and Selin meet on the stairs. Kerem’s door is open, and there are boxes everywhere.', 'تلتقي مي وسيلين على الدرج. باب كرم مفتوح والصناديق في كل مكان.'],
  lines: [
    ['Mei', 'Haberin var mı? Kerem taşınıyormuş!', 'Have you heard? Kerem is moving out, they say!', 'هل عندك خبر؟ يقال إن كرم سينتقل!'],
    ['Selin', 'Gerçekten mi? Kim söyledi?', 'Really? Who said so?', 'حقًا؟ من قال؟'],
    ['Mei', 'Kapıcı. Kerem Ankara’da bir tiyatroda iş bulmuş.', 'The caretaker. Apparently Kerem has found a job at a theatre in Ankara.', 'البواب. يبدو أن كرم وجد عملًا في مسرح بأنقرة.'],
    ['Selin', 'Aa, kapısı açık. Çantasını unutmuş, bak!', 'Oh, his door is open. He’s forgotten his bag, look!', 'أوه، بابه مفتوح. يبدو أنه نسي حقيبته، انظري!'],
    ['Mei', 'Ben onu bu sabah gördüm, bana hiçbir şey söylemedi.', 'I saw him this morning, he told me nothing.', 'رأيته هذا الصباح ولم يقل لي شيئًا.'],
    ['Kerem', 'Arkadaşlar, ben buradayım! Kutular için özür dilerim, evi boyuyorum!', 'Guys, I’m here! Sorry about the boxes, I’m painting the flat!', 'يا أصدقاء، أنا هنا! آسف على الصناديق، أنا أدهن البيت!']
  ],
  notice: [
    ['mc', 'Mei says “gördüm” but “iş bulmuş”. Why two forms?', [['she saw one, heard the other', 'رأت الأول وسمعت الثاني'], ['one is polite', 'أحدهما مهذب'], ['one is about tomorrow', 'أحدهما عن الغد']], 0, 'gör-düm: she was there. bul-muş: somebody told her.', '‏gör-düm: كانت حاضرة. ‏bul-muş: أخبرها أحد.', { plain: true, pr: 'تقول مي \u200e“gördüm”\u200e لكن \u200e“iş bulmuş”\u200e. لماذا صيغتان؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Kapıda neden kutular var?', ['Kerem evi boyuyor.', 'Kerem taşınıyor.', 'Kerem hasta.'], 0, '“Evi boyuyorum!”', '«Evi boyuyorum!»']
  ]
},
rules: [
  { h: ['I did not see it: -mIş', 'لم أره: ‎-mIş'],
    p: [['Turkish shows how you know something. Ali geldi: I saw him. Ali gelmiş: somebody told me, or I see his shoes at the door.', 'التركية تُظهر كيف عرفت الشيء. ‏Ali geldi: رأيته. ‏Ali gelmiş: أخبرني أحد، أو أرى حذاءه عند الباب.'], ['Verb + -mış / -miş / -muş / -müş. English says “apparently, I hear, it seems”; Turkish puts it in the verb.', 'الفعل + ‎-mış / -miş / -muş / -müş. في العربية نقول «يبدو أن، يقال إن»، وفي التركية هذا داخل الفعل.']],
    pair: [['Yağmur yağdı.', 'It rained. (I got wet)', 'أمطرت. (تبللتُ)'], ['Yağmur yağmış.', 'It has rained. (the street is wet)', 'يبدو أنها أمطرت. (الشارع مبلل)']],
    build: { ends: ['mış', 'miş', 'muş', 'müş'], words: [['al', 'mış'], ['git', 'miş'], ['unut', 'muş'], ['gör', 'müş'], ['bul', 'muş'], ['evlen', 'miş'], ['kazan', 'mış'], ['düş', 'müş']] },
    check: [['mc', 'The street is wet this morning, but you slept all night: Gece yağmur ___.', ['yağmış', 'yağdı', 'yağıyor'], 0, 'You see only the result.', 'ترى النتيجة فقط.', { pr: 'الشارع مبلل صباحًا وأنت نمت طوال الليل: ‏Gece yağmur ___.', skill: 'when', no: { 'yağdı': ['Then you were awake and saw it.', 'عندها كنت مستيقظًا ورأيتها.'], 'yağıyor': ['That is now.', 'هذه الآن.'] } }]] },
  { h: ['With persons, not, and questions', 'مع الأشخاص والنفي والسؤال'],
    p: [['gelmişim, gelmişsin, gelmiş, gelmişiz, gelmişsiniz, gelmişler. Not: gelmemiş. Question: Gelmiş mi?', '‏gelmişim, gelmişsin, gelmiş, gelmişiz, gelmişsiniz, gelmişler.‎ النفي: ‏gelmemiş.‎ السؤال: ‏Gelmiş mi?']],
    parts: [[[['unut', 's', 'forget', 'ينسى'], ['muş', 't', 'it seems', 'يبدو أن'], ['um', 'e', 'I', 'أنا']], 'I must have forgotten', 'يبدو أنني نسيت'], [[['duy', 's', 'hear', 'يسمع'], ['ma', 'x', 'not', 'لا'], ['mış', 't', 'it seems', 'يبدو أن'], ['lar', 'p', 'they', 'هم']], 'they didn’t hear, it seems', 'يبدو أنهم لم يسمعوا']],
    check: [['mc', 'Gazetede okudum: benzin fiyatı ___.', ['artmamış', 'artmışma', 'artmış değil'], 0, 'Verb + -ma + -mış.', 'الفعل + ‎-ma + ‎-mış.', { skill: 'form', no: { 'artmışma': ['First “not”, then -mış.', 'النفي أولًا ثم ‎-mış.'], 'artmış değil': ['Verbs take -mA.', 'الأفعال تأخذ ‎-mA.'] } }]] },
  { h: ['With “I”: surprise', 'مع «أنا»: المفاجأة'],
    p: [['You normally see what you do yourself, so you use -DI. -mIşIm says you did not notice: Uyumuşum! I must have fallen asleep! Anahtarı evde unutmuşum. I’ve left the key at home!', 'أنت عادةً ترى ما تفعله لذلك تستخدم ‎-DI. أما ‎-mIşIm فتعني أنك لم تنتبه: ‏Uyumuşum!‎ يبدو أنني نمت! ‏Anahtarı evde unutmuşum.‎ يبدو أنني نسيت المفتاح في البيت!']],
    check: [['mc', 'You sit in the bus and look for your wallet: Eyvah, cüzdanımı evde ___!', ['unutmuşum', 'unutmuş', 'unutacağım'], 0, 'I, and I notice it only now.', 'أنا، وانتبهت الآن فقط.', { pr: 'أنت في الحافلة وتبحث عن محفظتك: ‏Eyvah, cüzdanımı evde ___!', skill: 'form', no: { 'unutmuş': ['That is somebody else.', 'هذه لشخص آخر.'], 'unutacağım': ['Nobody plans to forget.', 'لا أحد يخطط للنسيان.'] } }]] },
  { h: ['He is ill, I hear: hastaymış', 'يقال إنه مريض: ‏hastaymış'],
    p: [['With adjectives, nouns, var and yok: -(y)mIş. Hastaymış, he is (or was) ill, they say. Zenginmiş. Evdeymiş. Çok kitabı varmış.', 'مع الصفات والأسماء و var و yok: ‎-(y)mIş. ‏Hastaymış يقال إنه مريض (أو كان). ‏Zenginmiş. Evdeymiş. Çok kitabı varmış.'], ['Also after -iyor and -acak: Taşınıyormuş, he’s moving, I hear. Gelecekmiş, he’s going to come, I hear.', 'وكذلك بعد ‎-iyor و ‎-acak: ‏Taşınıyormuş يقال إنه ينتقل. ‏Gelecekmiş يقال إنه سيأتي.']],
    build: { ends: ['ymış', 'ymiş', 'ymuş', 'ymüş', 'mış', 'miş', 'muş', 'müş'], words: [['hasta', 'ymış'], ['zengin', 'miş'], ['evde', 'ymiş'], ['yorgun', 'muş'], ['ünlü', 'ymüş'], ['var', 'mış'], ['mutlu', 'ymuş']] },
    check: [['suf', 'Mei söyledi: Omar’ın annesi doktor___.', 'muş', ['muş', 'ymuş', 'mış', 'du'], 'doktor: o. You heard it from Mei.', 'doktor: حركة o. سمعته من مي.', { stem: 'doktor', skill: 'noun', no: { 'du': ['That says she was one, and that you knew it yourself.', 'هذه تقول إنها كانت، وإنك تعرف ذلك بنفسك.'] } }]] },
  { h: ['Tales and compliments', 'الحكايات والمجاملات'],
    p: [['Nobody saw a tale happen: Bir varmış, bir yokmuş … The whole story stays in -mIş.', 'لم يرَ أحد أحداث الحكاية: ‏Bir varmış, bir yokmuş …‎ كلها بصيغة ‎-mIş.'], ['At the table and for new clothes: Çok güzel olmuş! It has turned out lovely. Sana çok yakışmış! It suits you.', 'على المائدة وللملابس الجديدة: ‏Çok güzel olmuş!‎ جاءت رائعة. ‏Sana çok yakışmış!‎ تناسبك جدًا.']],
    check: [['mc', 'You taste a friend’s soup: Çorba çok güzel ___!', ['olmuş', 'oldu', 'olacak'], 0, 'You see (and taste) only the result.', 'ترى النتيجة (وتذوقها) فقط.', { pr: 'تتذوق حساء صديقك: ‏Çorba çok güzel ___!', skill: 'when', no: { 'oldu': ['Correct too, but it sounds like a report. The compliment is olmuş.', 'صحيحة أيضًا لكنها تبدو تقريرًا. والمجاملة olmuş.'], 'olacak': ['You are tasting it already.', 'أنت تتذوقها الآن.'] } }]] }
],
graded: [
  { h: ['1. I heard it, I see it', '1. سمعته، أرى أثره'], ex: [['Komşumuz yeni bir araba almış.', 'Our neighbour has bought a new car, I hear.', 'يقال إن جارنا اشترى سيارة جديدة.'], ['Biri buraya çay dökmüş.', 'Somebody has spilt tea here.', 'يبدو أن أحدًا سكب شايًا هنا.'], ['Selin çok yorgunmuş.', 'Selin is very tired, she says.', 'تقول سيلين إنها متعبة جدًا.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Emre mesajımı okumamış.', 'It seems Emre hasn’t read my message.', 'يبدو أن إمره لم يقرأ رسالتي.'], ['Otelde yer yokmuş.', 'There’s no room at the hotel, they say.', 'يقال إنه لا مكان في الفندق.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Ne olmuş?', 'What has happened?', 'ماذا حدث يا ترى؟'], ['Mei eve gitmiş mi?', 'Has Mei gone home, do you know?', 'هل ذهبت مي إلى البيت؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Yarınki sınav iptal olmuş!', 'Tomorrow’s exam has been cancelled, I hear!', 'يقال إن امتحان الغد أُلغي!'], ['— Kim söyledi?', 'Who said so?', 'من قال؟'], ['— Kapıda yazıyormuş, Lina görmüş.', 'It says so on the door, Lina saw it.', 'مكتوب على الباب، رأته لينا.'], ['— Ben de gördüm. Sınav değil, toplantı iptal!', 'I saw it too. It’s the meeting that’s cancelled, not the exam!', 'وأنا رأيته أيضًا. الاجتماع هو الملغى لا الامتحان!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Dedem gençken bir gemide çalışmış ve bütün dünyayı gezmiş.', 'When he was young my grandfather worked on a ship and saw the whole world, they say.', 'عندما كان جدي شابًا عمل على سفينة وجال العالم كله كما يُروى.'], ['Kapıyı çaldım ama açmadılar, evde yoklarmış.', 'I knocked but they didn’t open; it turned out they weren’t in.', 'طرقت الباب ولم يفتحوا، تبين أنهم لم يكونوا في البيت.']] }
],
coreNote: ['Say each word in a piece of news: … almış, … olmuş.', 'قل كل كلمة في خبر: ‏… almış, … olmuş.'],
core: [
  { h: ['People', 'الناس'], w: [['yönetmen', [['yönetmenmiş', 'a director, they say', 'مخرج كما يقال']], [['film yönetmeni', 'film director', 'مخرج أفلام']]], ['hayran', [['hayranıyım', 'I’m a fan of …', 'أنا معجب بـ …']], [['birine hayran olmak', 'to admire someone', 'الإعجاب بشخص']]], ['nişanlı', [['nişanlım', 'my fiancé(e)', 'خطيبي / خطيبتي']], [['nişanlı olmak', 'to be engaged', 'أن يكون مخطوبًا']]]] },
  { h: ['In the building and the city', 'في البناية والمدينة'], w: [['asansör', [['asansörde', 'in the lift', 'في المصعد']], [['asansör bozuk', 'the lift is out of order', 'المصعد معطل']]], ['inşaat', [['inşaatta', 'at the building site', 'في موقع البناء']], [['inşaat işçisi', 'construction worker', 'عامل بناء']]], ['kasaba', [['kasabada', 'in the small town', 'في البلدة']], [['küçük bir kasaba', 'a small town', 'بلدة صغيرة']]], ['pansiyon', [['pansiyonda', 'at the guest house', 'في النُّزل']], [['pansiyonda kalmak', 'to stay at a guest house', 'الإقامة في نزل']]], ['ambulans', [['ambulans gelmiş', 'an ambulance came', 'جاءت سيارة إسعاف']], [['ambulans çağırmak', 'to call an ambulance', 'طلب الإسعاف']]]] },
  { h: ['Actions', 'أفعال'], w: [['şaşırmak', [['çok şaşırdım', 'I was very surprised', 'تفاجأت كثيرًا']], [['habere şaşırmak', 'to be surprised at the news', 'التفاجؤ بالخبر']]], ['yetiştirmek', [['yetiştiriyor', 'he grows', 'يزرع']], [['çiçek yetiştirmek', 'to grow flowers', 'زراعة الزهور']]], ['şımartmak', [['şımartma!', 'don’t spoil him!', 'لا تدلله!']], [['çocuğu şımartmak', 'to spoil a child', 'تدليل طفل']]]] }
],
extra: [['haber', 'news', 'خبر'], ['Haberin var mı?', 'Have you heard?', 'هل عندك خبر؟'], ['Eyvah!', 'Oh no!', 'يا إلهي!'], ['… göre', 'according to …', 'بحسب …'], ['unutmak', 'to forget', 'ينسى'], ['taşınmak', 'to move house', 'ينتقل إلى بيت'], ['iptal olmak', 'to be cancelled', 'يُلغى'], ['Sana yakışmış!', 'It suits you!', 'يناسبك!']],
guided: [
  ['match', [['geldi', 'I saw him come · رأيته يأتي'], ['gelmiş', 'he came, I hear · يقال إنه جاء'], ['gelecek', 'he will come · سيأتي'], ['gelecekmiş', 'he will come, I hear · يقال إنه سيأتي'], ['geliyormuş', 'he is coming, I hear · يقال إنه آتٍ']], 'Match the form with what you know.', 'صل الصيغة بما تعرفه.'],
  ['mc', 'I was at the party. Parti çok güzel___!', ['di', 'miş', 'ecek'], 0, 'You were there: -di.', 'كنت حاضرًا: ‎-di.', { pr: 'كنتُ في الحفلة. ‏Parti çok güzel___!', skill: 'when', hint: ['Did you see it yourself?', 'هل رأيتها بنفسك؟'], no: { 'miş': ['That says somebody told you.', 'هذه تعني أن أحدًا أخبرك.'], 'ecek': ['That goes on verbs, and the party is over.', 'هذه للأفعال، والحفلة انتهت.'] } }],
  ['suf', 'Duydun mu? Lina sınavı kazan___!', 'mış', ['mış', 'miş', 'dı', 'mışım'], 'kazan: a; you pass on news.', 'kazan: حركة a؛ تنقل خبرًا.', { stem: 'kazan', skill: 'form', hint: ['“Duydun mu?” tells you how you know it.', '«Duydun mu?» تدل كيف عرفت.'], see: ['Komşumuz taşınmış.', 'Our neighbour has moved, I hear.', 'يقال إن جارنا انتقل.'], no: { 'dı': ['Possible if you saw the list yourself.', 'ممكنة إن رأيت القائمة بنفسك.'], 'mışım': ['Who passed: you or Lina?', 'من نجح: أنت أم لينا؟'] } }],
  ['suf', 'Buzdolabı boş! Biri bütün pastayı ye___.', 'miş', ['miş', 'mış', 'müş', 'di'], 'ye: e. You see only the empty fridge.', 'ye: حركة e. ترى الثلاجة الفارغة فقط.', { stem: 'ye', skill: 'when', hint: ['Did you see who ate it?', 'هل رأيت من أكلها؟'], no: { 'di': ['Then you know who it was.', 'عندها تعرف من هو.'] } }],
  ['fill', 'Özür dilerim, kapıyı duyma___. (ben)', 'mışım', 'it seems I …', 'duy-ma-mış-ım.', 'duy-ma-mış-ım.', { stem: 'duyma', skill: 'form', hint: ['You did not notice, and it is “I”.', 'لم تنتبه، والفاعل «أنا».'] }],
  ['order', 'Yeni öğretmenimiz çok esprili biriymiş.', 'Our new teacher is a very witty person, they say.', 'يقال إن معلمنا الجديد شخص خفيف الظل.', { hint: ['Who, very, what kind of, a person.', 'من، جدًا، كيف، شخص.'] }],
  ['suf', 'Babası söyledi: Kerem evde___.', 'ymiş', ['ymiş', 'miş', 'ymış', 'ydi'], 'evde ends in e: y + miş.', 'تنتهي evde بـ e: ‏y + miş.', { stem: 'evde', skill: 'noun', hint: ['The word ends in a vowel, and you heard it.', 'تنتهي الكلمة بحركة، وقد سمعت الخبر.'], no: { 'ydi': ['That is your own knowledge about the past.', 'هذه معرفتك أنت عن الماضي.'] } }],
  ['fill', 'Bir varmış, bir yok___ …', 'muş', 'how a tale opens', 'yok: o.', 'yok: حركة o.', { stem: 'yok', skill: 'noun', hint: ['The vowel of yok.', 'حركة yok.'] }]
],
practice: [
  ['do', 'Pass it on: you only heard it', 'انقل الخبر: سمعته فقط', 'Mei hasta.', 'Mei hastaymış.', 'hasta + y + mış.', 'hasta + y + mış.', { skill: 'noun' }],
  ['do', 'Pass it on: you only heard it', 'انقل الخبر: سمعته فقط', 'Emre yeni bir ev buldu.', 'Emre yeni bir ev bulmuş.', 'bul + muş.', 'bul + muş.', { skill: 'form' }],
  ['do', 'Pass it on: you only heard it', 'انقل الخبر: سمعته فقط', 'Yarın ders yok.', 'Yarın ders yokmuş.', 'yok + muş.', 'yok + muş.', { skill: 'noun' }],
  ['fill', 'Bak, kar yağ___! Her yer beyaz.', 'mış', 'you see the result', 'yağ: a.', 'yağ: حركة a.', { stem: 'yağ', skill: 'when' }],
  ['fill', 'Saat on bir! Çok uyu___!', 'muşum', 'surprise, ben', 'uyu-muş-um.', 'uyu-muş-um.', { stem: 'uyu', skill: 'form' }],
  ['mc', 'Dün seninle konuştuk, ___?', ['hatırlıyor musun', 'hatırlamış', 'hatırlayacak'], 0, 'You were both there: konuştuk.', 'كنتما حاضرين: ‏konuştuk.', { skill: 'when' }],
  ['tr', 'Selin has got married, I hear.', 'يقال إن سيلين تزوجت.', 'Selin evlenmiş.', { skill: 'form' }],
  ['tr', 'Oh no, I’ve forgotten my phone!', 'يا إلهي، يبدو أنني نسيت هاتفي!', 'Eyvah, telefonumu unutmuşum!|Eyvah, telefonumu evde unutmuşum!', { skill: 'form' }],
  ['tr', 'It has turned out lovely! (soup)', 'جاء رائعًا! (الحساء)', 'Çok güzel olmuş!|Çorba çok güzel olmuş!|Çok lezzetli olmuş!', { skill: 'when' }],
  ['fix', 'Dün akşam ben sinemaya gitmişim, film çok güzeldi.', 'Dün akşam ben sinemaya gittim, film çok güzeldi.|Dün akşam sinemaya gittim, film çok güzeldi.', 'You were there and remember it: -DI.', 'كنت هناك وتتذكر: ‎-DI.', { skill: 'when' }],
  ['fix', 'Öğretmen hastamış.', 'Öğretmen hastaymış.', 'After a vowel: y.', 'بعد حركة: ‏y.', { skill: 'noun' }],
  ['build', 'komşu / köpek / kaybol- (duydum)', 'Komşunun köpeği kaybolmuş.|Komşumuzun köpeği kaybolmuş.', 'You heard that the neighbour’s dog is lost.', 'سمعت أن كلب الجار ضاع.', { skill: 'form' }]
],
dictation: [['Komşumuz taşınmış.', 'Our neighbour has moved, I hear.', 'يقال إن جارنا انتقل.'], ['Eyvah, uyumuşum!', 'Oh no, I must have fallen asleep!', 'يا إلهي، يبدو أنني نمت!'], ['Selin çok hastaymış.', 'Selin is very ill, they say.', 'يقال إن سيلين مريضة جدًا.']],
readMore: [
  ['mc', 'What is true about Tarık Bey?', [['He is a retired pastry cook', 'هو صانع حلويات متقاعد'], ['He is a former spy', 'هو جاسوس سابق'], ['He is a film director', 'هو مخرج']], 0, '“Ben Tarık, emekli pastacıyım.” The rest was gossip, all in -mış.', '«Ben Tarık, emekli pastacıyım.» والباقي كلام جيران، كله بـ ‎-mış.', { plain: true, pr: 'ما الصحيح عن السيد طارق؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Why does the text say “kapıyı açtı”, not “açmış”?', [['Nermin Teyze was there', 'الخالة نرمين كانت حاضرة'], ['It is a tale', 'لأنها حكاية'], ['It is about tomorrow', 'لأنها عن الغد']], 0, 'What the neighbours say is -mış; what happens in front of her is -dı.', 'كلام الجيران بـ ‎-mış وما يحدث أمامها بـ ‎-dı.', { plain: true, pr: 'لماذا يقول النص \u200e“kapıyı açtı”\u200e لا \u200e“açmış”\u200e؟', ask: ['Notice the form', 'لاحظ الصيغة'] }]
],
summary: { task: ['Close the text. Write three things the neighbours said (-mIş) and one thing that is really true (-DI or present).', 'أغلق النص واكتب ثلاثة أشياء قالها الجيران (‎-mIş) وشيئًا واحدًا صحيحًا فعلًا.'], model: 'Komşulara göre Tarık Bey gece üçte gelmiş, on kutu getirmiş ve eski bir casusmuş. Ama o casus değil, emekli bir pastacı.' },
mission: { title: ['The news of the week', 'أخبار الأسبوع'], task: ['Tell a friend some real news you heard this week: about a neighbour, a classmate or your home town. Say how you know it.', 'أخبر صديقًا بأخبار حقيقية سمعتها هذا الأسبوع عن جار أو زميل أو بلدتك. قل كيف عرفتها.'],
  steps: [['Open with: Have you heard?', 'ابدأ بـ: هل عندك خبر؟'], ['What happened: -mIş, twice', 'ماذا حدث: ‎-mIş مرتين'], ['Who told you', 'من أخبرك'], ['Something you saw yourself: -DI', 'شيء رأيته بنفسك: ‎-DI'], ['What you think about it', 'رأيك في ذلك']],
  model: 'Haberin var mı? Bizim sınıftan Olga bir yarışma kazanmış! Bana Emre söyledi. Bir fotoğraf göndermiş ve birinci olmuş. Ödül bir haftalık tatilmiş. Ben o fotoğrafı geçen ay gördüm, gerçekten çok güzeldi. Bugün Olga’yı aradım ama telefonu kapalıydı. Belki şimdi tatilde!' },
aloud: ['Haberin var mı?', 'Komşumuz yeni bir araba almış.', 'Eyvah, uyumuşum!', 'Çok güzel olmuş, elinize sağlık!'],
auto: { min: 40, need: [['any', 2, 'mış|miş|muş|müş|mışlar|mişler|muşum|mişim', '-mIş twice', '‎-mIş مرتين'], ['any', 1, 'dı|di|du|dü|tı|ti|tu|tü|dım|dim|düm|dum|tım|tim', '-DI once', '‎-DI مرة']] },
slips: [
  { who: 'ar', bad: 'Diyorlar ki Ali evlendi. (every time)', good: 'Ali evlenmiş.', why: ['“They say that” is already in -miş.', '«يقولون إن» موجودة أصلًا في ‎-miş.'] },
  { who: 'en', bad: 'Komşumuz taşındı. (you only heard it)', good: 'Komşumuz taşınmış.', why: ['With -dı you promise that you saw it.', 'بـ ‎-dı تؤكد أنك رأيت ذلك.'] },
  { who: 'all', bad: 'Dün seni aramışım.', good: 'Dün seni aradım.', why: ['Your own clear memory takes -DI.', 'ذاكرتك الواضحة تأخذ ‎-DI.'] },
  { who: 'all', bad: 'hastamış, güzelymiş', good: 'hastaymış, güzelmiş', why: ['y only after a vowel.', '‏y بعد حركة فقط.'] }
],
test: [
  ['suf', 'Dergide okudum: şarkıcı eskiden garson___.', 'muş', ['muş', 'ymuş', 'mış', 'müş'], 'garson: o.', 'garson: حركة o.', { stem: 'garson', skill: 'noun' }],
  ['suf', 'Bak, kedi sütü dök___!', 'müş', ['müş', 'muş', 'miş', 'mış'], 'dök: ö.', 'dök: حركة ö.', { stem: 'dök', skill: 'form' }],
  ['mc', 'Gözümle gördüm: hırsız pencereden ___.', ['girdi', 'girmiş', 'giriyormuş'], 0, 'gözümle gördüm: with my own eyes.', '‏gözümle gördüm: بأم عيني.', { skill: 'when', no: { 'girmiş': ['You saw it yourself.', 'رأيته بنفسك.'] } }],
  ['mc', 'A new dress: Bu elbise sana çok ___!', ['yakışmış', 'yakışacak mı', 'yakışma'], 0, 'The usual compliment.', 'المجاملة المعتادة.', { pr: 'فستان جديد: ‏Bu elbise sana çok ___!', skill: 'when' }],
  ['fill', 'Şemsiyemi otobüste bırak___!', 'mışım', 'surprise, ben', 'bırak-mış-ım.', 'bırak-mış-ım.', { stem: 'bırak', skill: 'form' }],
  ['do', 'Pass it on: you only heard it', 'انقل الخبر: سمعته فقط', 'Lina yarın gelecek.', 'Lina yarın gelecekmiş.', 'gelecek + miş.', 'gelecek + miş.', { skill: 'form' }],
  ['do', 'Pass it on: you only heard it', 'انقل الخبر: سمعته فقط', 'Omar evde değil.', 'Omar evde değilmiş.', 'değil + miş.', 'değil + miş.', { skill: 'noun' }],
  ['tr', 'It seems nobody came.', 'يبدو أن أحدًا لم يأتِ.', 'Kimse gelmemiş.|Hiç kimse gelmemiş.', { skill: 'form' }],
  ['fix', 'Bir vardı, bir yoktu … (opening of a tale)', 'Bir varmış, bir yokmuş.|Bir varmış bir yokmuş.', 'Learn the opening as one piece.', 'احفظ الافتتاحية كقطعة واحدة.', { skill: 'noun' }],
  ['fix', 'Komşular taşınmişler.', 'Komşular taşınmışlar.|Komşular taşınmış.', 'taşın: ı, so -mış.', 'taşın: حركة ı إذن ‎-mış.', { skill: 'form' }]
],
recall: [['Have you heard? (sen)', 'هل عندك خبر؟', 'Haberin var mı?'], ['Our neighbour has moved, I hear.', 'يقال إن جارنا انتقل.', 'Komşumuz taşınmış.'], ['Oh no, I must have fallen asleep!', 'يا إلهي، يبدو أنني نمت!', 'Eyvah, uyumuşum!'], ['He is ill, they say.', 'يقال إنه مريض.', 'Hastaymış.'], ['It has rained. (I see the wet street)', 'يبدو أنها أمطرت.', 'Yağmur yağmış.'], ['It has turned out lovely!', 'جاء رائعًا!', 'Çok güzel olmuş!'], ['Once upon a time …', 'كان يا ما كان …', 'Bir varmış, bir yokmuş …']],
skills: { when: ['seen or heard?', 'رأيته أم سمعته؟'], form: ['-mIş on verbs', '‎-mIş مع الأفعال'], noun: ['hastaymış, varmış', 'hastaymış, varmış'] }
});
