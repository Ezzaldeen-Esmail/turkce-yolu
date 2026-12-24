/* A2 · 2B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a2-2b', {
tag: 'a2-idi', min: 115, sittings: 3,
can: [['Say how things were: the weather, a film, a place', 'أن تقول كيف كانت الأشياء: الجو أو فيلم أو مكان'], ['Say where you were and who was there', 'أن تقول أين كنت ومن كان هناك'], ['Give a reason and a result', 'أن تذكر السبب والنتيجة'], ['Say “when I was a child”', 'أن تقول «عندما كنت طفلًا»']],
warm: [
  ['a2-di', ['tr', 'I never went to Kars.', 'لم أذهب إلى قارص قط.', 'Hiç Kars’a gitmedim.|Kars’a hiç gitmedim.|Ben hiç Kars’a gitmedim.']],
  ['a1-tobe', ['mc', 'Ben yorgun___.', ['um', 'dum', 'sun'], 0, 'I am tired, now: yorgunum.', 'أنا متعب الآن: ‏yorgunum.', { no: { 'dum': ['That is “I was”. It is today’s new form!', 'هذه «كنت»، وهي صيغة اليوم الجديدة!'] }, pr: 'أنا متعب الآن: ‏Ben yorgun___.' }]],
  ['a1-var-yok', ['fill', 'Evde ekmek ___, markete gidiyorum.', 'yok', 'there is no', 'No bread: yok.', 'لا خبز: ‏yok.']]
],
intro: {
  title: 'Neredeydin?', en: 'Where were you?', ar: 'أين كنت؟',
  scene: ['Monday morning. Emre looks tired, and Mei wants to know why.', 'صباح الاثنين. يبدو إمره متعبًا وتريد مي أن تعرف السبب.'],
  lines: [
    ['Mei', 'Dün neredeydin? Seni aradım, telefonun kapalıydı.', 'Where were you yesterday? I called you, your phone was off.', 'أين كنت أمس؟ اتصلت بك وكان هاتفك مغلقًا.'],
    ['Emre', 'Uludağ’daydık. Orada internet yoktu.', 'We were on Uludağ. There was no internet there.', 'كنا في أولوداغ. لم يكن هناك إنترنت.'],
    ['Mei', 'Hava nasıldı? Soğuk muydu?', 'How was the weather? Was it cold?', 'كيف كان الجو؟ هل كان باردًا؟'],
    ['Emre', 'Çok soğuktu ama kar harikaydı!', 'It was very cold, but the snow was wonderful!', 'كان باردًا جدًا لكن الثلج كان رائعًا!'],
    ['Mei', 'Neden bu kadar yorgunsun?', 'Why are you so tired?', 'لماذا أنت متعب إلى هذا الحد؟'],
    ['Emre', 'Otobüs geç geldi, bu yüzden gece ikide evdeydim.', 'The bus came late, so I was home at two in the night.', 'تأخرت الحافلة، لذلك كنت في البيت في الثانية ليلًا.']
  ],
  notice: [
    ['mc', 'Soğuk → soğuktu. What does -tu add?', [['was', 'كان'], ['very', 'جدًا'], ['not', 'النفي']], 0, 'soğuk: cold; soğuktu: it was cold.', '‏soğuk: بارد؛ ‏soğuktu: كان باردًا.', { plain: true, pr: '‏soğuk ← soğuktu: ماذا تضيف ‎-tu؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Emre neden geç eve geldi?', ['Otobüs geç geldi.', 'Hava soğuktu.', 'İnternet yoktu.'], 0, '“Otobüs geç geldi, bu yüzden …”', '«Otobüs geç geldi, bu yüzden …»']
  ]
},
rules: [
  { h: ['Was / were: -(y)DI', 'كان: ‎-(y)DI'],
    p: [['Put -DI on an adjective, a noun or a place: güzel-di, soğuk-tu, öğretmen-di, park-ta-ydı. After a vowel comes y: evde-ydi, hasta-ydı.', 'ضع ‎-DI على صفة أو اسم أو مكان: ‏güzel-di, soğuk-tu, öğretmen-di, park-ta-ydı.‎ وبعد حركة تأتي y: ‏evde-ydi, hasta-ydı.'], ['Then the person, as in the past: hastaydım, hastaydın, hastaydı, hastaydık, hastaydınız, hastaydılar.', 'ثم الشخص كما في الماضي: ‏hastaydım, hastaydın, hastaydı, hastaydık, hastaydınız, hastaydılar.']],
    build: { ends: ['ydı', 'ydi', 'ydu', 'ydü', 'dı', 'di', 'du', 'dü', 'tı', 'ti', 'tu', 'tü'], words: [['güzel', 'di'], ['soğuk', 'tu'], ['hasta', 'ydı'], ['evde', 'ydi'], ['kötü', 'ydü'], ['yorgun', 'du'], ['açık', 'tı'], ['mutlu', 'ydu']] },
    check: [['suf', 'Lokanta çok pahalı___.', 'ydı', ['ydı', 'dı', 'ydi', 'tı'], 'pahalı ends in ı: y + dı.', 'تنتهي pahalı بـ ı: ‏y + dı.', { stem: 'pahalı', skill: 'was', hint: ['The word ends in a vowel.', 'تنتهي الكلمة بحركة.'] }]] },
  { h: ['There was, there was not: vardı, yoktu', 'كان هناك، لم يكن: ‏vardı, yoktu'],
    p: [['Partide çok kişi vardı. There were many people at the party. Yemek yoktu. There was no food. With “my”: Param yoktu, I had no money.', '‏Partide çok kişi vardı‎ كان في الحفلة أناس كثيرون. ‏Yemek yoktu‎ لم يكن هناك طعام. ومع «ـي»: ‏Param yoktu‎ لم يكن معي مال.']],
    check: [['mc', 'I wanted to buy tickets, but I had no money: Param ___.', ['yoktu', 'değildi', 'yok'], 0, 'var / yok in the past: vardı / yoktu.', 'ماضي var / yok: ‏vardı / yoktu.', { pr: 'أردت شراء تذاكر لكن لم يكن معي مال: ‏Param ___.', skill: 'var', no: { 'değildi': ['That is “it was not my money”.', 'هذه «لم يكن مالي».'], 'yok': ['That is now, today.', 'هذه الآن، اليوم.'] } }]] },
  { h: ['Was not? Was it?', 'النفي والسؤال'],
    p: [['Not: the ending moves to değil. Film güzel değildi. Yorgun değildim.', 'النفي: تنتقل اللاحقة إلى değil: ‏Film güzel değildi. Yorgun değildim.'], ['Question: the ending moves to mI, and you write it as one word: Film güzel miydi? Yorgun muydun? With a question word nothing is needed: Film nasıldı?', 'السؤال: تنتقل اللاحقة إلى mI وتُكتب كلمة واحدة: ‏Film güzel miydi? Yorgun muydun?‎ ومع كلمة استفهام لا حاجة إلى شيء: ‏Film nasıldı?']],
    pair: [['Güzeldi.', 'It was beautiful.', 'كان جميلًا.'], ['Güzel miydi?', 'Was it beautiful?', 'هل كان جميلًا؟']],
    check: [['mc', 'Sınav ___?', ['zor muydu', 'zordu mu', 'zor mudu'], 0, 'mu + y + du, one word.', '‏mu + y + du كلمة واحدة.', { skill: 'was', no: { 'zordu mu': ['With verbs yes: geldi mi? With an adjective the past goes on mu.', 'مع الأفعال نعم: ‏geldi mi?‎ أما مع الصفة فالماضي على mu.'], 'zor mudu': ['mu ends in a vowel. What stands between?', 'تنتهي mu بحركة. ما الذي يفصل بينهما؟'] } }]] },
  { h: ['A state or a change?', 'حالة أم تغيّر؟'],
    p: [['Hastaydım: I was ill, that was my state. Hasta oldum: I got ill, that is the moment it began. For “I was at home” always use evdeydim.', '‏Hastaydım: كنت مريضًا، حالتي آنذاك. ‏Hasta oldum: مرضت، لحظة بداية المرض. ولـ «كنت في البيت» قل دائمًا evdeydim.']],
    check: [['mc', 'Dün evde yemek yaptım, sonra bütün akşam ___.', ['evdeydim', 'evde oldum', 'evdeyim'], 0, 'Being somewhere: -ydim.', 'الوجود في مكان: ‎-ydim.', { skill: 'was', no: { 'evde oldum': ['olmak is to become. You did not become at home.', '‏olmak: يصير. وأنت لم «تصر» في البيت.'], 'evdeyim': ['That is now.', 'هذه الآن.'] } }]] },
  { h: ['çünkü and bu yüzden', 'çünkü و bu yüzden'],
    p: [['Result + çünkü + reason: Gelmedim çünkü hastaydım. Reason + bu yüzden + result: Hastaydım, bu yüzden gelmedim. The same story from two ends.', 'نتيجة + çünkü + سبب: ‏Gelmedim çünkü hastaydım.‎ سبب + bu yüzden + نتيجة: ‏Hastaydım, bu yüzden gelmedim.‎ القصة نفسها من طرفين.'], ['Do not begin a sentence with çünkü. Only in an answer: Neden? Çünkü …', 'لا تبدأ الجملة بـ çünkü إلا في الجواب: ‏Neden? Çünkü …']],
    check: [['a2-cunku', ['mc', 'Şemsiyem yoktu, ___ ıslandım.', ['bu yüzden', 'çünkü', 'ama'], 0, 'Getting wet is the result.', 'البلل هو النتيجة.', { skill: 'why', no: { 'çünkü': ['Then getting wet would be the reason for having no umbrella!', 'عندها يصبح البلل سبب عدم وجود المظلة!'], 'ama': ['No surprise here: it is a result.', 'لا مفاجأة هنا بل نتيجة.'] } }]]] },
  { h: ['When I was … : -(y)ken', 'عندما كنت …: ‎-(y)ken'],
    p: [['Add -ken, after a vowel -yken: çocukken, when I was a child; evdeyken, while at home. It never changes and takes no person: Çocukken köyde yaşadık.', 'أضف ‎-ken وبعد حركة ‎-yken: ‏çocukken عندما كنت طفلًا؛ ‏evdeyken وأنا في البيت. لا تتغير أبدًا ولا تأخذ ضميرًا: ‏Çocukken köyde yaşadık.']],
    check: [['a2-ken', ['mc', '___ çok kitap okudum.', ['Hastayken', 'Hastaykan', 'Hastaykenim'], 0, 'One form only: -yken.', 'صيغة واحدة فقط: ‎-yken.', { skill: 'ken', no: { 'Hastaykan': ['This ending ignores vowel harmony.', 'هذه اللاحقة لا تتبع التوافق الصوتي.'], 'Hastaykenim': ['The person is in okudum already.', 'الشخص موجود أصلًا في okudum.'] } }]]] }
],
graded: [
  { h: ['1. How it was', '1. كيف كان'], ex: [['Dün hava çok güzeldi.', 'The weather was lovely yesterday.', 'كان الجو جميلًا جدًا أمس.'], ['Biz de oradaydık.', 'We were there too.', 'كنا هناك أيضًا.'], ['Salonda yüz kişi vardı.', 'There were a hundred people in the hall.', 'كان في الصالة مئة شخص.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Bilet pahalı değildi.', 'The ticket wasn’t expensive.', 'لم تكن التذكرة غالية.'], ['Dün evde değildim.', 'I wasn’t at home yesterday.', 'لم أكن في البيت أمس.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Hafta sonun nasıldı?', 'How was your weekend?', 'كيف كانت عطلة نهاية أسبوعك؟'], ['Film güzel miydi?', 'Was the film good?', 'هل كان الفيلم جيدًا؟'], ['Partide kimler vardı?', 'Who was at the party?', 'من كان في الحفلة؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Neden dün derse gelmedin?', 'Why didn’t you come to class yesterday?', 'لماذا لم تأتِ إلى الدرس أمس؟'], ['— Çünkü hastaydım.', 'Because I was ill.', 'لأنني كنت مريضًا.'], ['— Geçmiş olsun! Çok mu kötüydün?', 'Get well soon! Were you very bad?', 'سلامتك! هل كنت سيئًا جدًا؟'], ['— Ateşim vardı ama şimdi iyiyim.', 'I had a fever, but I’m fine now.', 'كانت عندي حرارة لكنني الآن بخير.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Yollar çok kalabalıktı, bu yüzden iki saat geç kaldık.', 'The roads were very busy, so we were two hours late.', 'كانت الطرق مزدحمة جدًا لذلك تأخرنا ساعتين.'], ['Çocukken evimiz küçüktü ama bahçemiz kocamandı.', 'When I was a child our house was small, but our garden was huge.', 'عندما كنت طفلًا كان بيتنا صغيرًا لكن حديقتنا كانت ضخمة.']] }
],
coreNote: ['Words for talking about a weekend, a film or a match.', 'كلمات للحديث عن عطلة أو فيلم أو مباراة.'],
core: [
  { h: ['Films and matches', 'أفلام ومباريات'], w: [['çizgi film', [['çizgi filmler', 'cartoons', 'رسوم متحركة']], [['çizgi film izlemek', 'to watch cartoons', 'مشاهدة الرسوم المتحركة']]], ['başrol', [['başrolde', 'in the leading role', 'في دور البطولة']], [['başrol oyuncusu', 'the leading actor', 'ممثل دور البطولة']]], ['takım', [['takımımız', 'our team', 'فريقنا']], [['takım tutmak', 'to support a team', 'تشجيع فريق']]], ['puan', [['üç puan', 'three points', 'ثلاث نقاط']], [['puan almak', 'to score points', 'كسب نقاط']]]] },
  { h: ['On the way', 'في الطريق'], w: [['yolculuk', [['yolculuğumuz', 'our journey', 'رحلتنا']], [['iyi yolculuklar!', 'have a good journey!', 'رحلة سعيدة!']]], ['sahil', [['sahildeydik', 'we were at the seaside', 'كنا على الشاطئ']], [['sahilde yürümek', 'to walk along the shore', 'المشي على الشاطئ']]], ['lodos', [['lodos vardı', 'there was a south wind', 'كانت هناك رياح جنوبية']], [['lodos esmek', 'the lodos blows', 'هبوب اللودوس']]], ['konforlu', [['konforluydu', 'it was comfortable', 'كان مريحًا']], [['konforlu bir otobüs', 'a comfortable bus', 'حافلة مريحة']]]] },
  { h: ['At home', 'في البيت'], w: [['tavan', [['tavanda', 'on the ceiling', 'في السقف']], [['yüksek tavan', 'a high ceiling', 'سقف عالٍ']]], ['ampul', [['ampulü', 'the light bulb', 'المصباح']], [['ampulü değiştirmek', 'to change the bulb', 'تغيير المصباح']]]] }
],
extra: [['harika, berbat', 'wonderful, awful', 'رائع، سيئ جدًا'], ['kalabalık, boş', 'crowded, empty', 'مزدحم، فارغ'], ['üzücü, korkunç', 'sad, terrible', 'محزن، مرعب'], ['ıslanmak', 'to get wet', 'يبتل'], ['kaçırmak', 'to miss (a bus)', 'يفوته (الباص)'], ['neyse ki', 'luckily', 'لحسن الحظ'], ['bu yüzden, bu nedenle', 'so, for this reason', 'لذلك، لهذا السبب'], ['çocukken', 'as a child', 'في طفولتي']],
guided: [
  ['match', [['evdeydim', 'I was at home · كنت في البيت'], ['evde değildim', 'I wasn’t at home · لم أكن في البيت'], ['evde miydin?', 'were you at home? · هل كنت في البيت؟'], ['evdeyken', 'while at home · وأنا في البيت'], ['evdeyim', 'I’m at home · أنا في البيت']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['suf', 'Konser harika___!', 'ydı', ['ydı', 'dı', 'ydi', 'tı'], 'harika ends in a: y + dı.', 'تنتهي harika بـ a: ‏y + dı.', { stem: 'harika', skill: 'was', hint: ['A vowel at the end: what comes between?', 'حركة في النهاية: ما الذي يأتي بينهما؟'], see: ['Dün hastaydım.', 'I was ill yesterday.', 'كنت مريضًا أمس.'] }],
  ['suf', 'Dün market açık___.', 'tı', ['tı', 'dı', 'ti', 'ydı'], 'açık: ı, and k is hard.', 'açık: حركة ı و k مهموس.', { stem: 'açık', skill: 'was', hint: ['Is k hard or soft?', 'هل k مهموس؟'] }],
  ['mc', 'Otelde sıcak su ___, bu yüzden çok kızdım.', ['yoktu', 'vardı', 'değildi'], 0, 'I was angry: there was none.', 'غضبت لأنه لم يكن هناك ماء ساخن.', { skill: 'var', hint: ['Why was the guest angry?', 'لماذا غضب النزيل؟'], no: { 'vardı': ['Then there is no reason to be angry.', 'عندها لا سبب للغضب.'], 'değildi': ['değil goes with “was not something”, not with “there was not”.', '‏değil للوصف لا لعدم الوجود.'] } }],
  ['a2-cunku', ['mc', 'Taksiye bindim ___ otobüs yoktu.', ['çünkü', 'bu yüzden', 'ama'], 0, 'The reason comes second.', 'السبب جاء ثانيًا.', { skill: 'why', hint: ['Which half is the reason?', 'أي نصف هو السبب؟'], no: { 'bu yüzden': ['Then the missing bus would be the result of the taxi.', 'عندها يصبح غياب الحافلة نتيجة التاكسي.'], 'ama': ['Nothing is surprising here.', 'لا شيء مفاجئ هنا.'] } }]],
  ['order', 'Çocukken küçük bir köyde yaşadım.', 'As a child I lived in a small village.', 'عشت في طفولتي في قرية صغيرة.', { hint: ['When, where, verb.', 'متى، أين، ثم الفعل.'] }],
  ['fill', 'Dün siz neredey___?', 'diniz', 'past, siz', 'nerede + y + diniz.', 'nerede + y + diniz.', { skill: 'was', hint: ['The endings are those of the past: geldiniz.', 'اللواحق مثل الماضي: ‏geldiniz.'] }],
  ['mc', 'Yolculuk uzun ___?', ['muydu', 'mıydı', 'du mu'], 0, 'uzun: u, then y + du.', 'uzun: حركة u ثم y + du.', { skill: 'was', hint: ['mI takes the past.', '‏mI تأخذ الماضي.'], no: { 'mıydı': ['Look at the last vowel of uzun.', 'انظر إلى آخر حركة في uzun.'], 'du mu': ['That order is for verbs.', 'هذا الترتيب للأفعال.'] } }]
],
practice: [
  ['fill', 'Dün gece sokak çok sessiz___.', 'di', 'was', 'sessiz: i.', 'sessiz: حركة i.', { stem: 'sessiz', skill: 'was' }],
  ['fill', 'Biz bütün gün sahilde___.', 'ydik', 'were, biz', 'sahilde + y + dik.', 'sahilde + y + dik.', { stem: 'sahilde', skill: 'was' }],
  ['do', 'Put it in the past', 'ضعها في الماضي', 'Evde ekmek var.', 'Evde ekmek vardı.', 'var + dı.', 'var + dı.', { skill: 'var' }],
  ['do', 'Put it in the past', 'ضعها في الماضي', 'Yorgun değilim.', 'Yorgun değildim.|Ben yorgun değildim.', 'değil + dim.', 'değil + dim.', { skill: 'was' }],
  ['do', 'Ask the question', 'اطرح السؤال', 'Evet, film güzeldi.', 'Film güzel miydi?', 'mi + y + di.', 'mi + y + di.', { skill: 'was' }],
  ['tr', 'Where were you yesterday evening? (sen)', 'أين كنت مساء أمس؟', 'Dün akşam neredeydin?|Sen dün akşam neredeydin?', { skill: 'was' }],
  ['tr', 'There were no tickets.', 'لم تكن هناك تذاكر.', 'Bilet yoktu.|Biletler yoktu.|Hiç bilet yoktu.', { skill: 'var' }],
  ['a2-ken', ['tr', 'when I was a student', 'عندما كنت طالبًا', 'öğrenciyken|ben öğrenciyken', { skill: 'ken' }]],
  ['fix', 'Dün hastanede oldum.', 'Dün hastanedeydim.|Ben dün hastanedeydim.', 'Being somewhere: -ydim.', 'الوجود في مكان: ‎-ydim.', { skill: 'was' }],
  ['a2-cunku', ['fix', 'Çünkü açtım, bir pizza yedim.', 'Açtım, bu yüzden bir pizza yedim.|Bir pizza yedim çünkü açtım.|Açtım, bu nedenle bir pizza yedim.', 'Do not begin with çünkü.', 'لا تبدأ بـ çünkü.', { skill: 'why' }]],
  ['a2-cunku', ['do', 'Join them with bu yüzden', 'اربطهما بـ bu yüzden', 'Hava soğuktu. Evde kaldık.', 'Hava soğuktu, bu yüzden evde kaldık.', 'Reason first.', 'السبب أولًا.', { skill: 'why' }]],
  ['build', 'biz / geçen hafta / Antalya / hava / çok sıcak', 'Geçen hafta Antalya’daydık, hava çok sıcaktı.|Geçen hafta Antalya’daydık. Hava çok sıcaktı.|Biz geçen hafta Antalya’daydık, hava çok sıcaktı.|Biz geçen hafta Antalya’daydık. Hava çok sıcaktı.', 'Two short sentences: where, and how.', 'جملتان قصيرتان: أين وكيف.', { skill: 'was' }]
],
dictation: [['Dün hava çok soğuktu.', 'The weather was very cold yesterday.', 'كان الجو باردًا جدًا أمس.'], ['Film güzel miydi?', 'Was the film good?', 'هل كان الفيلم جيدًا؟'], ['Bilet yoktu, bu yüzden eve döndük.', 'There were no tickets, so we went home.', 'لم تكن هناك تذاكر لذلك عدنا إلى البيت.']],
readMore: [
  ['mc', 'What really happened on Saturday evening?', [['They waited at two different cinemas', 'انتظرا أمام سينمايين مختلفتين'], ['Kerem forgot the day', 'نسي كرم اليوم'], ['Olga did not want to come', 'لم ترد أولغا المجيء']], 0, 'Yıldız Sineması and Ay Sineması.', '‏Yıldız Sineması و Ay Sineması.', { plain: true, pr: 'ماذا حدث حقًا مساء السبت؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Asıl sen neredeydin? Here “asıl” means …', [['I should ask YOU that', 'بل أنا من يسألك'], ['I’m sorry', 'أنا آسف'], ['exactly there', 'هناك بالضبط']], 0, 'He turns the question round.', 'يعيد السؤال إليها.', { plain: true, pr: '‏Asıl sen neredeydin?‎ معنى asıl هنا …', ask: ['A word in its context', 'كلمة في سياقها'] }]
],
summary: { task: ['Close the text. Tell both evenings: how was Olga’s film, how was Kerem’s, and why did they not meet?', 'أغلق النص واروِ الأمسيتين: كيف كان فيلم أولغا وفيلم كرم ولماذا لم يلتقيا؟'], model: 'Olga Ay Sineması’ndaydı, filmi sakin ve üzücüydü. Kerem Yıldız Sineması’ndaydı, filmi korkunçtu. Farklı sinemalardaydılar, bu yüzden buluşmadılar.' },
mission: { title: ['My last weekend', 'عطلتي الماضية'], task: ['Somebody asks “Hafta sonun nasıldı?” Answer for one minute, aloud. Then write it.', 'يسألك أحدهم ‏“Hafta sonun nasıldı?”‎ أجب لمدة دقيقة بصوت عالٍ ثم اكتب.'],
  steps: [['Where you were, and with how many people', 'أين كنت ومع كم شخص'], ['The weather', 'الجو'], ['One thing there was, one there was not', 'شيء كان موجودًا وشيء لم يكن'], ['One problem, and bu yüzden …', 'مشكلة ثم ‏bu yüzden …'], ['How it was in the end', 'كيف كان الأمر في النهاية']],
  model: 'Hafta sonum güzeldi. Cumartesi iki arkadaşımla sahildeydik. Hava güneşliydi ama rüzgâr vardı. Yanımızda yemek yoktu, bu yüzden küçük bir lokantaya girdik. Balık çok lezzetliydi ama pahalıydı. Pazar günü evdeydim çünkü çok yorgundum. Kısa ama harika bir hafta sonuydu!' },
aloud: ['Dün neredeydin?', 'Hava nasıldı?', 'Gelmedim çünkü hastaydım.', 'Çocukken köyde yaşadık.'],
auto: { min: 45, need: [['any', 3, 'ydı|ydi|ydu|ydü|ydım|ydim|ydik|ydık|dı|di|du|dü|tı|ti|tu|tü|dum|dım', 'was / were three times', '«كان» ثلاث مرات'], ['any', 1, 'bu yüzden|çünkü', 'bu yüzden, çünkü', 'bu yüzden, çünkü']] },
slips: [
  { who: 'ar', bad: 'Dün kâna hava güzel.', good: 'Dün hava güzeldi.', why: ['“Kāna” is not a word at the front: it is the ending at the back.', '«كان» ليست كلمة في البداية بل لاحقة في النهاية.'] },
  { who: 'en', bad: 'Dün evde oldum.', good: 'Dün evdeydim.', why: ['“Was at home” is a state. olmak is “become”.', '«كنت في البيت» حالة، و olmak تعني «يصير».'] },
  { who: 'all', bad: 'Güzeldi mi?', good: 'Güzel miydi?', why: ['With adjectives and places the past goes on mI.', 'مع الصفات والأماكن يكون الماضي على mI.'] },
  { who: 'all', bad: 'gençkan, çocukkan', good: 'gençken, çocukken', why: ['-ken never changes.', '‎-ken لا تتغير.'] }
],
test: [
  ['suf', 'Kahve çok kötü___.', 'ydü', ['ydü', 'dü', 'ydi', 'tü'], 'kötü ends in ü: y + dü.', 'تنتهي kötü بـ ü: ‏y + dü.', { stem: 'kötü', skill: 'was' }],
  ['suf', 'Dün otobüs boş___.', 'tu', ['tu', 'du', 'ydu', 'tı'], 'boş: o, and ş is hard.', 'boş: حركة o و ş مهموس.', { stem: 'boş', skill: 'was' }],
  ['mc', 'Çocuklar parkta ___? Evet, oradaydılar.', ['mıydı', 'mı', 'dı mı'], 0, 'parkta: a, then y + dı.', 'parkta: حركة a ثم y + dı.', { skill: 'was', no: { 'mı': ['The answer is in the past.', 'الجواب في الماضي.'], 'dı mı': ['The past goes on mı.', 'الماضي على mı.'] } }],
  ['a2-cunku', ['mc', 'Çok kar yağdı, ___ okullar kapalıydı.', ['bu yüzden', 'çünkü', 'hiç'], 0, 'Closed schools are the result.', 'إغلاق المدارس هو النتيجة.', { skill: 'why' }]],
  ['a2-ken', ['fill', 'Ben otobüste___ telefon çaldı.', 'yken', 'while', 'otobüste ends in e.', 'تنتهي otobüste بـ e.', { skill: 'ken' }]],
  ['fill', 'Sınav hiç zor değil___.', 'di', 'was', 'değildi.', '‏değildi.', { stem: 'değil', skill: 'was' }],
  ['do', 'Put it in the past', 'ضعها في الماضي', 'Buzdolabında süt yok.', 'Buzdolabında süt yoktu.', 'yok + tu.', 'yok + tu.', { skill: 'var' }],
  ['tr', 'How was the weather?', 'كيف كان الجو؟', 'Hava nasıldı?', { skill: 'was' }],
  ['a2-cunku', ['tr', 'I went to bed early because I was tired.', 'نمت مبكرًا لأنني كنت متعبًا.', 'Erken yattım çünkü yorgundum.|Erken uyudum çünkü yorgundum.|Erken yattım çünkü çok yorgundum.', { skill: 'why' }]],
  ['fix', 'Dün akşam evdeyim.', 'Dün akşam evdeydim.', 'Yesterday: -ydim.', 'أمس: ‎-ydim.', { skill: 'was' }],
  ['fix', 'Oda temizdi mi?', 'Oda temiz miydi?', 'The past goes on mi.', 'الماضي على mi.', { skill: 'was' }]
],
recall: [['Where were you yesterday? (sen)', 'أين كنت أمس؟', 'Dün neredeydin?'], ['The weather was very cold.', 'كان الجو باردًا جدًا.', 'Hava çok soğuktu.'], ['Was the film good?', 'هل كان الفيلم جيدًا؟', 'Film güzel miydi?'], ['I wasn’t at home.', 'لم أكن في البيت.', 'Evde değildim.'], ['There was no food.', 'لم يكن هناك طعام.', 'Yemek yoktu.'], ['I didn’t come because I was ill.', 'لم آتِ لأنني كنت مريضًا.', 'Gelmedim çünkü hastaydım.'], ['when I was a child', 'عندما كنت طفلًا', 'çocukken']],
skills: { was: ['was and were', 'كان'], var: ['there was, there wasn’t', 'كان هناك ولم يكن'], why: ['reason and result', 'السبب والنتيجة'], ken: ['when I was …', 'عندما كنت …'] }
});
