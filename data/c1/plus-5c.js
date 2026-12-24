/* C1 · 5C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-5c', {
tag: 'c1-iver', min: 95, sittings: 3,
can: [['Ask lightly: Kapatıver', 'أن تطلب بخفة: ‏Kapatıver'], ['Tell of sudden things: unutuverdim', 'أن تحكي عن المفاجئ: ‏unutuverdim'], ['Say “carry on” and “I froze”', 'أن تقول «واصلوا» و«تجمدت»'], ['Compare a book with its film', 'أن تقارن كتابًا بفيلمه']],
warm: [
  ['c1-demek-ki', ['mc', 'Işık yanıyor; ___ evdeler.', ['demek ki', 'yeter ki', 'kaldı ki'], 0, 'A conclusion.', 'استنتاج.', { no: { 'yeter ki': ['That sets a condition.', 'هذه تضع شرطًا.'], 'kaldı ki': ['That adds an argument.', 'هذه تضيف حجة.'] } }]],
  ['c1-ardi', ['fix', 'Az kalsın düştüm.', 'Az kalsın düşüyordum.', 'nearly: -Iyordu.', 'كاد: ‎-Iyordu.']],
  ['c1-ki', ['tr', 'But you didn’t ask me! (sen)', 'لكنك لم تسألني!', 'Bana sormadın ki!|Bana sormadın ki.']]
],
intro: {
  title: 'Bir bölüm izleyiverelim', en: 'Let’s just watch one episode', ar: 'لنشاهد حلقة سريعًا',
  scene: ['Eleven in the evening. Lina has an exam tomorrow; Yusuf has the remote control.', 'الحادية عشرة مساءً. لدى لينا امتحان غدًا، ولدى يوسف جهاز التحكم.'],
  lines: [
    ['Yusuf', 'Bir bölüm izleyiverelim. Yirmi dakika sürer.', 'Let’s just watch one episode. It only takes twenty minutes.', 'لنشاهد حلقة سريعًا. تستغرق عشرين دقيقة.'],
    ['Lina', 'Sen izleyedur, ben çalışacağım.', 'You go on watching, I’m going to study.', 'واصل أنت المشاهدة، أنا سأدرس.'],
    ['Yusuf', 'Tamam. Işığı kapatıver lütfen.', 'All right. Just turn off the light, please.', 'حسنًا. أطفئي الضوء من فضلك.'],
    ['Lina', '(ekrana bakarak) Aa! Kız neden donakaldı?', '(looking at the screen) Oh! Why has the girl frozen?', '(تنظر إلى الشاشة) آه! لماذا تجمدت الفتاة؟'],
    ['Yusuf', 'Babası çıkageldi. On yıl sonra!', 'Her father turned up. After ten years!', 'ظهر أبوها فجأة. بعد عشر سنوات!'],
    ['Lina', 'Kay biraz. Yalnız bir bölüm …', 'Move over a bit. Just one episode …', 'تزحزح قليلًا. حلقة واحدة فقط …']
  ],
  notice: [
    ['mc', '“Işığı kapatıver.” How does it sound?', [['light and friendly', 'خفيف وودي'], ['very strict', 'صارم جدًا'], ['formal', 'رسمي']], 0, '-Iver: just quickly, no trouble.', '‎-Iver: سريعًا ودون عناء.', { plain: true, pr: '\u200e“Işığı kapatıver.”\u200e كيف يبدو الطلب؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Lina sonunda ne yapıyor?', ['Diziyi izliyor', 'Ders çalışıyor', 'Uyuyor'], 0, '“Kay biraz. Yalnız bir bölüm …”', '«Kay biraz.» تجلس معه.']
  ]
},
rules: [
  { h: ['Quickly, just like that: aç-ı-ver', 'سريعًا وبسهولة: ‏aç-ı-ver'],
    p: [['Verb + -(y)I + ver-, one word: açıver, okuyuver, söyleyiver. Then any tense: unutuverdim, bitiveriyor. Quick, easy or sudden.', 'فعل + ‎-(y)I + ver- كلمة واحدة: ‏açıver, okuyuver, söyleyiver. ثم أي زمن: ‏unutuverdim, bitiveriyor. سريع أو سهل أو مفاجئ.']],
    parts: [[[['unut', 's', 'forget', 'ينسى'], ['u', 'n', 'link', 'وصل'], ['ver', 't', 'suddenly', 'فجأة'], ['di', 't', 'past', 'ماضٍ'], ['m', 'e', 'I', 'أنا']], 'I suddenly forgot', 'نسيت فجأة']],
    check: [['mc', 'Bardak elimden ___.', ['düşüverdi', 'düşverdi', 'düş verdi'], 0, 'düş-ü-ver-di: suddenly.', '‏düş-ü-ver-di: فجأة.', { skill: 'quick', no: { 'düşverdi': ['The linking vowel is missing.', 'ينقص حرف الوصل.'], 'düş verdi': ['One word, with a linking vowel.', 'كلمة واحدة مع حرف وصل.'] } }]] },
  { h: ['A light request: alıver', 'طلب خفيف: ‏alıver'],
    p: [['To friends and family: Bakkaldan ekmek alıver. It means “no big thing”. Not to your boss: there say alabilir misiniz? The negative is an advice: Bu akşam da gitmeyiver, just don’t go.', 'للأصدقاء والعائلة: ‏Bakkaldan ekmek alıver.‎ أي «أمر بسيط». لا لمديرك: قل له ‏alabilir misiniz?‎ والنفي نصيحة: ‏Bu akşam da gitmeyiver لا تذهب وحسب.']],
    check: [['mc', 'To your brother: “Kapı çalıyor, ___!”', ['bakıver', 'bakadur', 'bakakal'], 0, 'Just have a quick look.', 'انظر سريعًا.', { pr: 'لأخيك: ‏“Kapı çalıyor, ___!”', skill: 'quick', no: { 'bakadur': ['That is “go on looking meanwhile”.', 'هذه «واصل النظر ريثما».'], 'bakakal': ['That is “stand and stare”.', 'هذه «ابقَ محدّقًا».'] } }]] },
  { h: ['Turned up: çıkageldi', 'ظهر فجأة: ‏çıkageldi'],
    p: [['A fixed verb for somebody you didn’t expect: Dün akşam dayım çıkageldi. Learn it whole.', 'فعل ثابت لمن لم تتوقعه: ‏Dün akşam dayım çıkageldi.‎ تعلّمه كاملًا.']],
    check: [['mc', 'Tam yemeğe oturduk, kayıp kedimiz ___!', ['çıkageldi', 'çıkıverdim', 'çıkakaldı'], 0, 'Nobody expected it.', 'لم يتوقعه أحد.', { skill: 'quick', no: { 'çıkıverdim': ['The cat, not I.', 'القطة لا أنا.'], 'çıkakaldı': ['There is no such verb.', 'لا يوجد فعل كهذا.'] } }]] },
  { h: ['Carry on: -(y)Adur; froze: -(y)Akal', 'واصل: ‏‎-(y)Adur؛ تجمّد: ‏‎-(y)Akal'],
    p: [['Siz yiyedurun, ben geliyorum: go on meanwhile. And you stop as you are: donakaldım (froze), şaşakaldık (were amazed), bakakaldı (stared), uyuyakalmışım (fell asleep).', '‏Siz yiyedurun, ben geliyorum:‎ واصلوا ريثما آتي. وتبقى كما أنت: ‏donakaldım (تجمدت)، şaşakaldık (ذُهلنا)، bakakaldı (حدّق)، uyuyakalmışım (غفوت).']],
    check: [['c1-adur', ['mc', 'Sen ___, ben sana yetişirim.', ['gidedur', 'gidekal', 'gidiverdin'], 0, 'Go on ahead meanwhile.', 'تابع السير ريثما ألحق بك.', { skill: 'stay', no: { 'gidekal': ['There is no such verb.', 'لا يوجد فعل كهذا.'], 'gidiverdin': ['That is “you just went”.', 'هذه «ذهبت فجأة».'] } }]]] },
  { h: ['Again and again; since ever', 'مرارًا؛ ومنذ القدم'],
    p: [['-(y)Ip dur-: Aynı şeyi söyleyip duruyor, he keeps saying the same thing. -(y)Agel-: yüzyıllardır anlatılagelen bir masal, told for centuries. For “nearly” say az kalsın.', '‎-(y)Ip dur-: ‏Aynı şeyi söyleyip duruyor يظل يقول الشيء نفسه. ‎-(y)Agel-: ‏yüzyıllardır anlatılagelen bir masal تُروى منذ قرون. ولـ«كاد» قل az kalsın.']],
    pair: [['Soruyor.', 'He asks.', 'يسأل.'], ['Sorup duruyor.', 'He keeps asking. (it annoys me)', 'يظل يسأل. (يزعجني)']],
    check: [['c1-adur', ['mc', 'Komşunun köpeği sabahtan beri ___.', ['havlayıp duruyor', 'havlayıverdi', 'havlayakaldı'], 0, 'Again and again.', 'مرارًا وتكرارًا.', { skill: 'stay', no: { 'havlayıverdi': ['That is once, suddenly.', 'هذه مرة واحدة فجأة.'], 'havlayakaldı': ['Only a few verbs take -Akal.', 'أفعال قليلة تأخذ ‎-Akal.'] } }]]] }
],
graded: [
  { h: ['1. Just like that', '1. هكذا بسهولة'], ex: [['Adını birden unutuverdim.', 'I suddenly forgot his name.', 'نسيت اسمه فجأة.'], ['Şu pencereyi açıver.', 'Just open that window, would you.', 'افتح تلك النافذة من فضلك.'], ['Yaz bitiverdi.', 'The summer was over in no time.', 'انتهى الصيف بسرعة.']] },
  { h: ['2. Carry on', '2. واصل'], ex: [['Siz başlayadurun, ben ellerimi yıkıyorum.', 'You start, I’m washing my hands.', 'ابدؤوا أنتم، أنا أغسل يديّ.'], ['Aynı şarkıyı söyleyip duruyor.', 'He keeps singing the same song.', 'يظل يغني الأغنية نفسها.']] },
  { h: ['3. As if turned to stone', '3. كأنه تحجّر'], ex: [['Haberi duyunca donakaldım.', 'When I heard the news I froze.', 'تجمدت عندما سمعت الخبر.'], ['Koltukta uyuyakalmışım.', 'I seem to have fallen asleep in the armchair.', 'يبدو أنني غفوت على الأريكة.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Çayı getiriver!', 'Just bring the tea!', 'أحضر الشاي من فضلك!'], ['— Siz konuşadurun, getiriyorum.', 'You go on talking, I’m bringing it.', 'واصلوا الحديث، سأحضره.'], ['— Yarım saat oldu! Ne yapıyorsun?', 'It’s been half an hour! What are you doing?', 'مضت نصف ساعة! ماذا تفعل؟'], ['— Mutfaktaki televizyona dalıvermişim …', 'I got lost in the television in the kitchen …', 'سرحت مع التلفاز في المطبخ …']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Kahraman uçurumun kenarında kalakalır, dizi biter, biz de ekrana bakakalırız.', 'The hero is left standing at the edge of the cliff, the episode ends, and we are left staring at the screen.', 'يبقى البطل واقفًا على حافة الهاوية وتنتهي الحلقة ونبقى نحن محدّقين في الشاشة.'], ['Yüzyıllardır anlatılagelen bu masalı yönetmen iki saate sığdırıvermiş; ama ninemin sustuğu yerler eksik.', 'The director has simply squeezed this tale, told for centuries, into two hours; but the places where my grandmother fell silent are missing.', 'حشر المخرج هذه الحكاية التي تُروى منذ قرون في ساعتين هكذا؛ لكن تنقصها المواضع التي كانت جدتي تصمت فيها.']] }
],
coreNote: ['A short list this time. Use the phrases about a film you know.', 'قائمة قصيرة هذه المرة. استخدم العبارات عن فيلم تعرفه.'],
core: [
  { h: ['About series', 'عن المسلسلات'], w: [['bağımlılık yapan', [['bağımlılık yapar', 'it is addictive', 'يسبب الإدمان']], [['bağımlılık yapan bir dizi', 'an addictive series', 'مسلسل يسبب الإدمان']]], ['trajikomik', [['trajikomikti', 'it was tragicomic', 'كان مأساويًا مضحكًا']], [['trajikomik bir son', 'a tragicomic ending', 'نهاية مأساوية مضحكة']]], ['sönük kalmak', [['sönük kaldı', 'it paled', 'بدا باهتًا']], [['kitabın yanında sönük kalmak', 'to pale beside the book', 'يبدو باهتًا بجانب الكتاب']]], ['göz önüne serilmek', [['göz önüne serildi', 'it was laid bare', 'انكشف أمام الأعين']], [['gerçekler göz önüne serildi', 'the facts were laid bare', 'انكشفت الحقائق']]]] },
  { h: ['Talking', 'الحديث'], w: [['iki laf etmek', [['iki laf edelim', 'let’s have a little chat', 'لندردش قليلًا']], [['komşuyla iki laf etmek', 'to have a chat with the neighbour', 'الدردشة مع الجار']]], ['tutturmak', [['tutturdu', 'he kept insisting', 'أصرّ']], [['“Dondurma!” diye tutturmak', 'to keep on: “Ice cream!”', 'الإلحاح: «بوظة!»']]], ['canı gönülden', [['canı gönülden istiyorum', 'I want it with all my heart', 'أريده من كل قلبي']], [['canı gönülden kutlamak', 'to congratulate wholeheartedly', 'التهنئة من كل القلب']]], ['sınırlı tutmak', [['sınırlı tuttum', 'I kept it limited', 'أبقيته محدودًا']], [['ekran süresini sınırlı tutmak', 'to limit screen time', 'تحديد وقت الشاشة']]]] },
  { h: ['And two more', 'واثنتان أخريان'], w: [['mantar', [['mantarlı', 'with mushrooms', 'بالفطر']], [['mantar gibi çoğalmak', 'to spring up like mushrooms', 'يتكاثر كالفطر']]], ['uzantı', [['uzantısı', 'its extension', 'امتداده']], [['kolun uzantısı', 'an extension of the arm', 'امتداد للذراع']]]] }
],
extra: [['bölüm', 'episode', 'حلقة'], ['uyarlama', 'adaptation', 'اقتباس'], ['roman', 'novel', 'رواية'], ['kahraman', 'hero', 'بطل'], ['birden', 'suddenly', 'فجأة'], ['uyuyakalmak', 'to fall asleep (unintentionally)', 'يغفو'], ['donakalmak', 'to freeze', 'يتجمد'], ['dalmak', 'to be absorbed, lost in', 'يسرح، ينغمس']],
guided: [
  ['c1-adur', ['match', [['yapıver', 'just do it · افعلها سريعًا'], ['yapadur', 'go on doing it meanwhile · واصل ريثما'], ['yapıp duruyor', 'he keeps doing it · يظل يفعل'], ['donakaldı', 'he froze · تجمّد'], ['çıkageldi', 'he turned up · ظهر فجأة']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.']],
  ['fill', 'Kapı açık kalmış, kapat___ver.', 'ı', 'linking vowel', 'kapat-ı-ver.', 'kapat-ı-ver.', { stem: 'kapat', skill: 'quick', hint: ['The last vowel is a.', 'آخر حركة هي a.'] }],
  ['mc', 'Çocuklar ne çabuk ___!', ['büyüyüverdi', 'büyüyedurdu', 'büyüyakaldı'], 0, 'In no time.', 'بسرعة كبيرة.', { skill: 'quick', hint: ['“ne çabuk”: how quickly!', '‏“ne çabuk”: ما أسرع!'], see: ['Yaz bitiverdi.', 'The summer was over in no time.', 'انتهى الصيف بسرعة.'], no: { 'büyüyedurdu': ['That is “went on growing meanwhile”.', 'هذه «واصل النمو ريثما».'], 'büyüyakaldı': ['There is no such verb.', 'لا يوجد فعل كهذا.'] } }],
  ['fill', 'Bana bir masal oku___ver.', 'yu', 'after a vowel', 'oku-yu-ver.', 'oku-yu-ver.', { stem: 'oku', skill: 'quick', hint: ['Two vowels need a y.', 'بين الحركتين y.'] }],
  ['c1-adur', ['order', 'Siz çayınızı içedurun, ben hemen geliyorum.', 'You go on drinking your tea, I’m coming at once.', 'واصلوا شرب الشاي، سآتي فورًا.', { hint: ['siz … -Adurun, then ben.', '‏siz … -Adurun ثم ben.'] }]],
  ['c1-adur', ['mc', 'Fiyatı duyunca vitrinin önünde ___.', ['donakaldık', 'donadurduk', 'donup duruyoruz'], 0, 'Frozen with surprise.', 'تجمدنا من الدهشة.', { skill: 'stay', hint: ['They cannot move.', 'لا يستطيعون الحركة.'], no: { 'donadurduk': ['That is “went on freezing meanwhile”.', 'هذه «واصلنا التجمد ريثما».'], 'donup duruyoruz': ['That is again and again.', 'هذه مرارًا.'] } }]],
  ['c1-adur', ['fill', 'Aynı soruyu sorup dur___! (sen, −)', 'ma', 'stop doing', 'sorup dur-ma.', 'sorup dur-ma.', { stem: 'dur', skill: 'stay', hint: ['An order with “no”.', 'أمر منفي.'] }]],
  ['mc', 'Müdürüne: “Bu belgeyi ___?”', ['imzalayabilir misiniz', 'imzalayıver', 'imzalayadur'], 0, 'To a boss: a polite question.', 'للمدير: سؤال مهذب.', { skill: 'quick', hint: ['Who is listening?', 'مَن يستمع؟'], no: { 'imzalayıver': ['Too familiar for a boss.', 'حميمية أكثر من اللازم للمدير.'], 'imzalayadur': ['“Go on signing …”', '«واصل التوقيع …»'] } }]
],
practice: [
  ['do', 'Ask lightly: -(y)Iver', 'اطلب بخفة: ‎-(y)Iver', 'Tuzu ver-.', 'Tuzu veriver.|Tuzu uzatıver.', 'ver-i-ver.', '‏ver-i-ver.', { skill: 'quick' }],
  ['do', 'Make it sudden', 'اجعله مفاجئًا', 'Elektrik kesildi.', 'Elektrik kesiliverdi.|Elektrik birden kesiliverdi.', 'kesil-i-ver-di.', '‏kesil-i-ver-di.', { skill: 'quick' }],
  ['c1-adur', ['do', 'He keeps doing it: -(y)Ip dur-', 'يظل يفعل: ‎-(y)Ip dur-', 'Kardeşim şikâyet ediyor.', 'Kardeşim şikâyet edip duruyor.', 'edip duruyor.', '‏edip duruyor.', { skill: 'stay' }]],
  ['fill', 'Şu şarkıyı bir daha söyle___ver.', 'yi', 'after a vowel', 'söyle-yi-ver.', 'söyle-yi-ver.', { stem: 'söyle', skill: 'quick' }],
  ['c1-adur', ['fill', 'Otobüste uyuya___mışım, son durağa gittim.', 'kal', 'fell asleep', 'uyuya-kal-mış-ım.', '‏uyuya-kal-mış-ım.', { skill: 'stay' }]],
  ['tr', 'Just open the window, would you. (sen)', 'افتح النافذة من فضلك.', 'Pencereyi açıver.|Şu pencereyi açıver.|Pencereyi açıver lütfen.', { skill: 'quick' }],
  ['c1-adur', ['tr', 'You go on eating, I’m coming. (siz)', 'واصلوا الأكل، أنا قادم.', 'Siz yiyedurun, ben geliyorum.|Siz yemeye devam edin, ben geliyorum.|Yiyedurun, ben geliyorum.|Yiyedurun, geliyorum.', { skill: 'stay' }]],
  ['c1-adur', ['tr', 'When I heard the news I froze.', 'تجمدت عندما سمعت الخبر.', 'Haberi duyunca donakaldım.|Haberi duyduğumda donakaldım.', { skill: 'stay' }]],
  ['fix', 'Işığı kapat ver.', 'Işığı kapatıver.', 'One word: kapat-ı-ver.', 'كلمة واحدة: ‏kapat-ı-ver.', { skill: 'quick' }],
  ['c1-adur', ['fix', 'Siz konuşadur, ben çay yapayım.', 'Siz konuşadurun, ben çay yapayım.', 'siz: -durun.', '‏siz تأخذ ‎-durun.', { skill: 'stay' }]],
  ['build', 'tam / film / bit- / eski / arkadaş / çık(agel)- (biz: -mIz)', 'Tam film biterken eski arkadaşımız çıkageldi.|Tam film bitti, eski arkadaşımız çıkageldi.|Tam film bitmişti, eski arkadaşımız çıkageldi.|Film tam biterken eski arkadaşımız çıkageldi.', 'The film ends, and who comes?', 'ينتهي الفيلم، ومن يأتي؟', { skill: 'quick' }]
],
dictation: [['Şu pencereyi açıver.', 'Just open that window, would you.', 'افتح تلك النافذة من فضلك.'], ['Haberi duyunca donakaldım.', 'When I heard the news I froze.', 'تجمدت عندما سمعت الخبر.'], ['Aynı şarkıyı söyleyip duruyor.', 'He keeps singing the same song.', 'يظل يغني الأغنية نفسها.']],
readMore: [
  ['mc', 'What did readers have that viewers don’t?', [['a week to imagine the ending', 'أسبوع لتخيل النهاية'], ['better light', 'إضاءة أفضل'], ['cheaper books', 'كتب أرخص']], 0, 'They saved the hero themselves.', 'كانوا ينقذون البطل بأنفسهم.', { plain: true, pr: 'ماذا كان لدى القراء وليس لدى المشاهدين؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', '“Siz okuyadurun …” The last sentence is addressed to …', [['us, the readers', 'نحن القراء'], ['the grandmother', 'الجدة'], ['the director', 'المخرج']], 0, 'He does with us what his grandmother did.', 'يفعل بنا ما كانت تفعله جدته.', { plain: true, pr: '\u200e“Siz okuyadurun …”\u200e الجملة الأخيرة موجهة إلى …', ask: ['The writer and you', 'الكاتب وأنت'] }]
],
summary: { task: ['Close the text. What did the writer plan, what happened, what did the grandmother tell, and what is the new rule?', 'أغلق النص. ماذا خطط الكاتب، وماذا حدث، وماذا حكت الجدة، وما القاعدة الجديدة؟'], model: 'Yazar kışın klasik bir roman okuyacaktı, ama dizisini izleyiverdi ve koltukta uyuyakaldı. Ona göre eskiden okur bir hafta bekler, hikâyeyi kendisi tamamlardı. Babaannesinin ninesi de masalı en heyecanlı yerinde keserdi. Şimdi yazar her bölümden sonra mutfağa yürüyor ve sonraki bölümü kendisi kuruyor.' },
mission: { title: ['The book, the film and me', 'الكتاب والفيلم وأنا'], task: ['Think of a story you know in two forms: told and filmed, or read and played. Retell one scene, then say which is better. Aloud first, then in writing.', 'فكّر في قصة تعرفها بشكلين: مروية ومصورة أو مقروءة وممثلة. أعد رواية مشهد ثم قل أيهما أفضل. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['Which story, which two forms', 'أي قصة وأي شكلين'], ['One scene with something sudden: -Iverdi, çıkageldi', 'مشهد فيه مفاجأة: ‎-Iverdi, çıkageldi'], ['Your face: donakaldım, bakakaldım', 'وجهك: ‏donakaldım, bakakaldım'], ['What the film adds, what it loses', 'ماذا يضيف الفيلم وماذا يفقد'], ['Your verdict', 'حكمك']],
  model: 'Dedem bize denizci Sinbad’ı anlatırdı. En sevdiğim yerde Sinbad bir adaya çıkar, ateş yakar ve ada birden kımıldayıverir: Meğer ada bir balıkmış! Dedem tam burada susar, çayını içerdi. Biz donakalırdık. Yıllar sonra filmini izledim. Balık müthişti, dalgalar perdeden taşıyordu. Ama film o kadar hızlıydı ki korkmaya zaman kalmadı; balık çıkıverdi, battı, bitti. Müzik de çalıp duruyordu. Bence filmin eksiği dedemin çayı. Bir hikâyeyi korkunç yapan balık değil, ondan önceki sessizliktir.' },
aloud: ['Şu pencereyi açıver.', 'Siz yiyedurun, ben geliyorum.', 'Haberi duyunca donakaldım.', 'Dün akşam dayım çıkageldi.'],
auto: { min: 65, need: [['in', 1, 'ıver|iver|uver|üver', '-(y)Iver', '‎-(y)Iver'], ['in', 1, 'akal|ekal|akald|çıkagel|adur|edur', 'donakal-, çıkagel-, -Adur', '‏donakal-, çıkagel-, -Adur']] },
slips: [
  { who: 'ar', bad: 'Birden ben unuttum ve verdim.', good: 'Birden unutuverdim.', why: ['ver- here does not give anything: it means “suddenly”.', '‏ver- هنا لا تعني «أعطى» بل «فجأة».'] },
  { who: 'en', bad: 'Sadece aç pencereyi. (just open)', good: 'Pencereyi açıver.', why: ['The light English “just” is -(y)Iver, not sadece.', '«فقط» الخفيفة في الطلب هي ‎-(y)Iver لا sadece.'] },
  { who: 'all', bad: 'söyleiver, okuver', good: 'söyleyiver, okuyuver', why: ['After a vowel: y.', 'بعد الحركة: ‏y.'] },
  { who: 'all', bad: 'uyuya kalmışım', good: 'uyuyakalmışım', why: ['All these verbs are one word; only -(y)Ip dur- is two.', 'كلها كلمة واحدة، إلا ‎-(y)Ip dur- فكلمتان.'] }
],
test: [
  ['mc', 'Sınavda bütün bildiklerimi ___.', ['unutuverdim', 'unutadurdum', 'unutup durun'], 0, 'Suddenly.', 'فجأة.', { skill: 'quick' }],
  ['c1-adur', ['mc', 'Ben park yeri arayayım, siz sinemaya ___.', ['giredurun', 'girekalın', 'giriverdiniz'], 0, 'Go in meanwhile.', 'ادخلوا ريثما أجد.', { skill: 'stay' }]],
  ['mc', 'On yıldır görmediğim teyzem düğünde ___.', ['çıkageldi', 'çıkadurdu', 'çıkıp duruyor'], 0, 'Turned up.', 'ظهرت فجأة.', { skill: 'quick' }],
  ['c1-adur', ['mc', '“Telefonuna bakıp duruyor.” It means …', [['again and again', 'مرارًا وتكرارًا'], ['once', 'مرة واحدة'], ['nearly', 'كاد']], 0, 'He can’t stop.', 'لا يستطيع التوقف.', { plain: true, pr: '\u200e“Telefonuna bakıp duruyor.”\u200e معناها …', skill: 'stay' }]],
  ['fill', 'Sana zahmet, çöpü at___ver.', 'ı', 'linking vowel', 'at-ı-ver.', 'at-ı-ver.', { stem: 'at', skill: 'quick' }],
  ['c1-adur', ['fill', 'Sihirbazı görünce hepimiz şaşa___dık.', 'kal', 'stood amazed', 'şaşa-kal-dık.', '‏şaşa-kal-dık.', { skill: 'stay' }]],
  ['do', 'Ask lightly: -(y)Iver', 'اطلب بخفة: ‎-(y)Iver', 'Bana bir kalem bul-.', 'Bana bir kalem buluver.', 'bul-u-ver.', '‏bul-u-ver.', { skill: 'quick' }],
  ['c1-adur', ['tr', 'He keeps asking the same question.', 'يظل يسأل السؤال نفسه.', 'Aynı soruyu sorup duruyor.|O aynı soruyu sorup duruyor.', { skill: 'stay' }]],
  ['tr', 'I suddenly forgot his name.', 'نسيت اسمه فجأة.', 'Adını birden unutuverdim.|Birden adını unutuverdim.|Adını unutuverdim.|İsmini birden unutuverdim.', { skill: 'quick' }],
  ['fix', 'Bu mektubu okuver.', 'Bu mektubu okuyuver.', 'oku-yu-ver.', '‏oku-yu-ver.', { skill: 'quick' }]
],
recall: [['Just open that window, would you.', 'افتح تلك النافذة من فضلك.', 'Şu pencereyi açıver.'], ['I suddenly forgot his name.', 'نسيت اسمه فجأة.', 'Adını birden unutuverdim.'], ['You go on eating, I’m coming. (siz)', 'واصلوا الأكل، أنا قادم.', 'Siz yiyedurun, ben geliyorum.'], ['When I heard the news I froze.', 'تجمدت عندما سمعت الخبر.', 'Haberi duyunca donakaldım.'], ['My uncle turned up yesterday evening. (dayı)', 'ظهر خالي فجأة مساء أمس.', 'Dün akşam dayım çıkageldi.'], ['He keeps singing the same song.', 'يظل يغني الأغنية نفسها.', 'Aynı şarkıyı söyleyip duruyor.'], ['to pale beside the book', 'يبدو باهتًا بجانب الكتاب', 'kitabın yanında sönük kalmak']],
skills: { quick: ['quick, light, sudden', 'سريع، خفيف، مفاجئ'], stay: ['carry on; freeze; again and again', 'واصل؛ تجمّد؛ مرارًا'] }
});
