/* C1 · 4A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-4a', {
tag: 'c1-olmak', min: 100, sittings: 3,
can: [['Say what you will be in the middle of doing', 'أن تقول ما ستكون منشغلًا به'], ['Say what will be finished by then', 'أن تقول ما سيكون قد انتهى حتى ذلك الوقت'], ['Tell about a new habit', 'أن تحكي عن عادة جديدة'], ['Write a petition', 'أن تكتب عريضة']],
warm: [
  ['c1-acaksa', ['fill', 'Geç kalacak___ haber ver. (sen)', 'san', 'if, sen', 'kalacak-sa-n.', 'kalacak-sa-n.', { stem: 'kalacak' }]],
  ['c1-misti', ['mc', 'Eve vardığımda herkes ___.', ['uyumuştu', 'uyurdu', 'uyuyacak'], 0, 'They slept before I came.', 'ناموا قبل مجيئي.', { no: { 'uyurdu': ['That is a habit.', 'هذه عادة.'], 'uyuyacak': ['That is the future.', 'هذه المستقبل.'] } }]],
  ['b2-ar-mis', ['fix', 'Yarın bu saatte uçakta uçacağım olacak.', 'Yarın bu saatte uçakta uçuyor olacağım.', 'uçuyor + olacağım.', '‏uçuyor + olacağım: سأكون طائرًا.']]
],
intro: {
  title: 'Yarın bu saatte …', en: 'This time tomorrow …', ar: 'غدًا في مثل هذا الوقت …',
  scene: ['Sunday evening. Lina’s holiday begins tomorrow; Yusuf has to work.', 'مساء الأحد. تبدأ إجازة لينا غدًا، أما يوسف فعليه العمل.'],
  lines: [
    ['Lina', 'Yarın bu saatte denizde yüzüyor olacağım.', 'This time tomorrow I’ll be swimming in the sea.', 'غدًا في مثل هذا الوقت سأكون أسبح في البحر.'],
    ['Yusuf', 'Ben de rapor yazıyor olacağım. Son zamanlarda seninle konuşmaz oldum, biliyor musun?', 'And I’ll be writing a report. I’ve stopped wanting to talk to you lately, do you know that?', 'وأنا سأكون أكتب تقريرًا. صرت لا أكلمك مؤخرًا، هل تعلمين؟'],
    ['Lina', 'Raporu bu gece bitirirsen sabaha kurtulmuş olursun.', 'If you finish the report tonight you’ll be free of it by morning.', 'إن أنهيت التقرير الليلة فستكون قد تخلصت منه بحلول الصباح.'],
    ['Yusuf', 'Tam başlayacak oldum, sen aradın.', 'I was just about to start when you called.', 'كنت على وشك البدء فاتصلتِ.'],
    ['Lina', 'Peki, kapatıyorum. Böylece sana yardım etmiş oldum!', 'All right, I’m hanging up. That way I’ve helped you!', 'حسنًا، سأغلق. وبذلك أكون قد ساعدتك!'],
    ['Yusuf', 'Bir dakika! Orada hava kaç derece?', 'Just a minute! How warm is it there?', 'لحظة! كم درجة الحرارة هناك؟']
  ],
  notice: [
    ['mc', '“Yüzüyor olacağım.” What picture do you see?', [['Lina in the water, in the middle of it', 'لينا في الماء، في منتصف السباحة'], ['Lina after her swim', 'لينا بعد السباحة'], ['Lina packing', 'لينا تحزم حقيبتها']], 0, '-Iyor + olacağım: in the middle of it.', '‎-Iyor + olacağım: في منتصف الفعل.', { plain: true, pr: '\u200e“Yüzüyor olacağım.”\u200e أي صورة ترى؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Yusuf rapora başladı mı?', ['Hayır, tam başlayacaktı', 'Evet, bitirdi', 'Evet, yarısını yazdı'], 0, '“Tam başlayacak oldum”: he was about to.', '«Tam başlayacak oldum»: كان على وشك البدء.']
  ]
},
rules: [
  { h: ['In the middle of it: uçuyor olacağım', 'في منتصف الفعل: ‏uçuyor olacağım'],
    p: [['-Iyor + olacak + person. A point in the future, and the action is going on: Saat sekizde yemek yiyor olacağız. The person stands on olmak, not on the first verb.', '‎-Iyor + olacak + الشخص. نقطة في المستقبل والفعل مستمر: ‏Saat sekizde yemek yiyor olacağız.‎ والشخص على olmak لا على الفعل الأول.']],
    parts: [[[['uç', 's', 'fly', 'يطير'], ['uyor', 't', 'going on', 'مستمر'], ['ol', 's', 'be', 'يكون'], ['acağ', 't', 'will', 'سـ'], ['ım', 'e', 'I', 'أنا']], 'I will be flying', 'سأكون طائرًا']],
    check: [['mc', 'Saat dokuzda beni arama, ders ___.', ['çalışıyor olacağım', 'çalışacağım olacak', 'çalışıyorum olacak'], 0, 'The person goes on olmak.', 'الشخص على olmak.', { skill: 'mid', no: { 'çalışacağım olacak': ['First -Iyor, then olacağım.', 'أولًا ‎-Iyor ثم olacağım.'], 'çalışıyorum olacak': ['The person must stand at the end.', 'الشخص يأتي في الآخر.'] } }]] },
  { h: ['Finished by then: bitirmiş olurum', 'منتهٍ حتى ذلك الوقت: ‏bitirmiş olurum'],
    p: [['-mIş + olacak / olur: Sen gelene kadar yemeği yapmış olurum. With oldu it sums up: Böylece tanışmış olduk, so now we’ve met.', '‎-mIş + olacak / olur: ‏Sen gelene kadar yemeği yapmış olurum.‎ ومع oldu تُجمل النتيجة: ‏Böylece tanışmış olduk وبهذا نكون قد تعارفنا.']],
    pair: [['Beşte raporu yazıyor olacağım.', 'At five I’ll be writing the report.', 'في الخامسة سأكون أكتب التقرير.'], ['Beşte raporu yazmış olacağım.', 'At five I’ll have written the report.', 'في الخامسة سأكون قد كتبت التقرير.']],
    check: [['mc', 'Film onda bitiyor. On birde eve ___ oluruz.', ['varmış', 'varıyor', 'varacak'], 0, 'Finished by eleven.', 'منتهٍ بحلول الحادية عشرة.', { skill: 'done', no: { 'varıyor': ['By eleven you are there already.', 'في الحادية عشرة تكون قد وصلت.'], 'varacak': ['That means “be about to”.', 'هذه تعني «على وشك».'] } }]] },
  { h: ['A new habit: aramaz oldu', 'عادة جديدة: ‏aramaz oldu'],
    p: [['-(I/A)r oldu: he has begun to. Bebek artık gülümser oldu. -mAz oldu: he has stopped. Bizi aramaz oldu. The “no” stands on the first verb.', '‎-(I/A)r oldu: صار يفعل. ‏Bebek artık gülümser oldu.‎ و ‎-mAz oldu: صار لا يفعل. ‏Bizi aramaz oldu.‎ والنفي على الفعل الأول.']],
    check: [['mc', 'Eskiden her gün yazardı. Artık hiç ___ oldu.', ['yazmaz', 'yazar', 'yazmış'], 0, 'He has stopped writing.', 'صار لا يكتب.', { skill: 'habit', no: { 'yazar': ['hiç needs a “no”.', '‏hiç تحتاج نفيًا.'], 'yazmış': ['That means “finished by then”.', 'هذه تعني «منتهٍ حتى ذلك الوقت».'] } }]] },
  { h: ['About to, but: konuşacak oldum', 'على وشك، لكن: ‏konuşacak oldum'],
    p: [['-(y)AcAk oldu: for a moment you wanted to. Tam konuşacak oldum, sustum. Compare 1B: konuşacaktım was a plan; this is one short moment.', '‎-(y)AcAk oldu: أردت ذلك للحظة. ‏Tam konuşacak oldum, sustum.‎ قارن 1B: ‏konuşacaktım خطة، أما هذه فلحظة قصيرة.']],
    check: [['mc', 'Bir şey ___ oldu, sonra vazgeçti.', ['söyleyecek', 'söyler', 'söylemiş'], 0, 'For a moment he wanted to.', 'أراد ذلك للحظة.', { skill: 'habit', no: { 'söyler': ['That is a new habit.', 'هذه عادة جديدة.'], 'söylemiş': ['Then he would have said it.', 'عندها لكان قد قاله.'] } }]] },
  { h: ['The petition: dilekçe', 'العريضة: ‏dilekçe'],
    p: [['Office in capitals → facts with numbers → request → arz ederim → date, name, signature. No anger, no adjectives. To an equal or lower office: rica ederim.', 'الجهة بأحرف كبيرة ← حقائق بأرقام ← الطلب ← ‏arz ederim ← التاريخ والاسم والتوقيع. بلا غضب ولا صفات. ولجهة مساوية أو أدنى: ‏rica ederim.']],
    check: [['mc', 'Which sentence belongs in a petition?', ['Sokak lambası 3 Mart’tan beri yanmamaktadır.', 'Bu rezalet yeter artık!', 'Lamba falan yanmıyor işte.'], 0, 'A fact with a date.', 'حقيقة مع تاريخ.', { pr: 'أي جملة تناسب العريضة؟', skill: 'write', no: { 'Bu rezalet yeter artık!': ['Anger, and no fact.', 'غضب دون حقيقة.'], 'Lamba falan yanmıyor işte.': ['falan and işte are spoken words.', '‏falan و işte كلمتان محكيتان.'] } }]] }
],
graded: [
  { h: ['1. In the middle of it', '1. في منتصف الفعل'], ex: [['Yarın bu saatte uçuyor olacağım.', 'This time tomorrow I’ll be flying.', 'غدًا في مثل هذا الوقت سأكون طائرًا.'], ['Sen geldiğinde ben çalışıyor olacağım.', 'When you come I’ll be working.', 'عندما تأتي سأكون أعمل.']] },
  { h: ['2. Finished by then', '2. منتهٍ حتى ذلك الوقت'], ex: [['Akşama bitirmiş olurum.', 'I’ll have finished by evening.', 'سأكون قد انتهيت بحلول المساء.'], ['Böylece tanışmış olduk.', 'So now we’ve met.', 'وبهذا نكون قد تعارفنا.']] },
  { h: ['3. New habit; about to', '3. عادة جديدة؛ على وشك'], ex: [['Son zamanlarda çok unutur oldum.', 'I’ve become very forgetful lately.', 'صرت أنسى كثيرًا مؤخرًا.'], ['Bizi hiç aramaz oldu.', 'He has stopped calling us.', 'صار لا يتصل بنا أبدًا.'], ['Tam itiraz edecek oldum, sustum.', 'I was about to object, and fell silent.', 'كنت على وشك الاعتراض فصمتّ.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Bavulunu hazırladın mı?', 'Have you packed your suitcase?', 'هل جهزت حقيبتك؟'], ['— Sen gelene kadar hazırlamış olurum.', 'I’ll have packed by the time you come.', 'سأكون قد جهزتها حتى تأتي.'], ['— Ben kapıdayım!', 'I’m at the door!', 'أنا عند الباب!'], ['— O zaman yavaş yavaş zile bas …', 'Then ring the bell slowly …', 'إذن اضغط على الجرس ببطء …']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['On yıl sonra bugünü düşündüğümüzde neye kızdığımızı değil, kiminle güldüğümüzü hatırlıyor olacağız.', 'When we think of today in ten years we’ll be remembering not what made us angry but whom we laughed with.', 'عندما نفكر في هذا اليوم بعد عشر سنوات سنكون نتذكر لا ما أغضبنا بل مع مَن ضحكنا.'], ['Dilekçeni kayıt numarası almadan bırakırsan, oraya hiç gitmemiş olursun.', 'If you leave your petition without getting a registration number, it will be as if you had never been there.', 'إن تركت عريضتك دون أخذ رقم تسجيل فكأنك لم تذهب إلى هناك قط.']] }
],
coreNote: ['Many words here are from Ottoman times: understand them. For an office today you need these.', 'كثير من الكلمات هنا عثمانية: يكفي فهمها. أما في الدوائر اليوم فتحتاج هذه.'],
core: [
  { h: ['At an office', 'في الدائرة'], w: [['bizzat', [['bizzat gelin', 'come in person', 'تعالوا شخصيًا']], [['bizzat başvurmak', 'to apply in person', 'التقديم شخصيًا']]], ['arz etmek', [['arz ederim', 'I respectfully submit', 'أرفع إليكم']], [['Gereğini arz ederim.', 'I submit this for the necessary action.', 'أرفع هذا لاتخاذ اللازم.']]], ['makam', [['makamına', 'to the office of', 'إلى مقام']], [['valilik makamı', 'the governor’s office', 'مقام الوالي']]], ['atanma', [['atanması', 'his appointment', 'تعيينه']], [['yeni bir göreve atanma', 'appointment to a new post', 'التعيين في منصب جديد']]]] },
  { h: ['Trouble and help', 'الهم والعون'], w: [['çare aramak', [['çare arıyor', 'he is looking for a way out', 'يبحث عن حل']], [['bu soruna çare aramak', 'to look for a remedy for this problem', 'البحث عن حل لهذه المشكلة']]], ['derdine çare olmak', [['derdime çare oldu', 'it solved my trouble', 'حلّ همّي']], [['birinin derdine çare olmak', 'to help someone in trouble', 'أن يكون حلًا لهمّ أحد']]], ['biçare', [['biçare adam', 'the poor man', 'الرجل المسكين']], [['biçare kalmak', 'to be left helpless', 'أن يبقى عاجزًا']]]] },
  { h: ['In the workshop', 'في الورشة'], w: [['çırak', [['çırağı', 'his apprentice', 'صبيّه المتدرب']], [['çırak olarak başlamak', 'to start as an apprentice', 'البدء صبيًا متدربًا']]], ['tabure', [['tabureye oturdu', 'he sat down on the stool', 'جلس على الكرسي الصغير']], [['küçük bir tabure', 'a small stool', 'كرسي صغير بلا ظهر']]], ['hasır', [['hasır şapka', 'a straw hat', 'قبعة قش']], [['yere hasır sermek', 'to spread a mat on the floor', 'فرش حصير على الأرض']]]] }
],
extra: [['dilekçe', 'petition, application', 'عريضة، طلب'], ['kayıt numarası', 'registration number', 'رقم التسجيل'], ['memur', 'official', 'موظف'], ['imza', 'signature', 'توقيع'], ['böylece', 'in this way, so', 'وبهذا'], ['son zamanlarda', 'lately', 'مؤخرًا'], ['bu saatte', 'at this time', 'في مثل هذا الوقت'], ['ek', 'enclosure, attachment', 'مرفق']],
guided: [
  ['match', [['yazıyor olacak', 'will be writing · سيكون يكتب'], ['yazmış olacak', 'will have written · سيكون قد كتب'], ['yazar oldu', 'has begun to write · صار يكتب'], ['yazmaz oldu', 'has stopped writing · صار لا يكتب'], ['yazacak oldu', 'was about to write · كان على وشك الكتابة']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['mc', 'Yarın gece bu saatte trende ___ olacağız.', ['uyuyor', 'uyumaz', 'uyudu'], 0, 'In the middle of the night.', 'في منتصف النوم.', { skill: 'mid', hint: ['What will be going on?', 'ماذا سيكون جاريًا؟'], see: ['Yarın bu saatte uçuyor olacağım.', 'This time tomorrow I’ll be flying.', 'غدًا في مثل هذا الوقت سأكون طائرًا.'], no: { 'uyumaz': ['That is “stop sleeping”.', 'هذه «يصير لا ينام».'], 'uyudu': ['-DI never stands before olmak.', '‎-DI لا تأتي قبل olmak.'] } }],
  ['fill', 'Sen dönene kadar biz odayı boyamış olur___.', 'uz', 'ending, biz', 'olur-uz.', 'olur-uz.', { stem: 'olur', skill: 'done', hint: ['The person goes on olmak.', 'الشخص على olmak.'] }],
  ['order', 'Son aylarda erken yatar oldum.', 'In recent months I’ve begun to go to bed early.', 'صرت أنام مبكرًا في الأشهر الأخيرة.', { hint: ['The time first, oldum last.', 'الوقت أولًا و oldum آخرًا.'] }],
  ['mc', 'Kavgadan sonra bize selam ___ oldu.', ['vermez', 'veriyor', 'vermiş'], 0, 'He has stopped greeting us.', 'صار لا يسلّم علينا.', { skill: 'habit', hint: ['After a quarrel: more or less?', 'بعد الشجار: أكثر أم أقل؟'], no: { 'veriyor': ['With oldu it needs -(I/A)r or -mAz.', 'مع oldu تحتاج ‎-(I/A)r أو ‎-mAz.'], 'vermiş': ['That would mean “so he has greeted us”.', 'هذه تعني «وبهذا يكون قد سلّم».'] } }],
  ['fill', 'Tam kapıyı çalacak ol___, içeriden kahkaha geldi. (ben)', 'dum', 'past, ben', 'ol-du-m.', 'ol-du-m.', { stem: 'ol', skill: 'habit', hint: ['olmak in the past, with ben', '‏olmak في الماضي مع ben'] }],
  ['mc', 'Hem yürüdük hem konuştuk. Böylece spor da ___ olduk.', ['yapmış', 'yapıyor', 'yapacak'], 0, 'So we have done sport too.', 'وبهذا نكون قد مارسنا الرياضة.', { skill: 'done', hint: ['böylece sums up.', '‏böylece تُجمل النتيجة.'], no: { 'yapıyor': ['It is over; you sum up.', 'لقد انتهى وأنت تُجمل.'], 'yapacak': ['That is “we were about to”.', 'هذه «كنا على وشك».'] } }],
  ['mc', 'Bir müdürlüğe yazıyorsun. Son cümle: “Yolun onarılmasını ___.”', ['arz ederim', 'istiyorum işte', 'yapın hemen'], 0, 'To a higher office: arz ederim.', 'لجهة أعلى: ‏arz ederim.', { skill: 'write', hint: ['The fixed phrase of petitions.', 'العبارة الثابتة في العرائض.'], no: { 'istiyorum işte': ['That is how a child talks.', 'هكذا يتكلم طفل.'], 'yapın hemen': ['That is an order.', 'هذا أمر.'] } }]
],
practice: [
  ['do', 'In the middle of it, tomorrow at ten', 'في منتصف الفعل، غدًا في العاشرة', 'sınava gir- (ben)', 'Yarın onda sınava giriyor olacağım.|Yarın saat onda sınava giriyor olacağım.', 'giriyor olacağım.', '‏giriyor olacağım.', { skill: 'mid' }],
  ['do', 'Finished by evening', 'منتهٍ بحلول المساء', 'Evi temizleyeceğiz.', 'Akşama evi temizlemiş olacağız.|Akşama evi temizlemiş oluruz.|Akşama kadar evi temizlemiş olacağız.|Akşama kadar evi temizlemiş oluruz.', 'temizlemiş ol-.', '‏temizlemiş ol-.', { skill: 'done' }],
  ['do', 'He has stopped (Artık …)', 'صار لا يفعل', 'O gülmüyor.', 'Artık gülmez oldu.|O artık gülmez oldu.|Artık o gülmez oldu.', 'gülmez oldu.', '‏gülmez oldu.', { skill: 'habit' }],
  ['fill', 'Saat altıda onlar yola çıkmış ola___.', 'caklar', 'will, onlar', 'ol-acak-lar.', 'ol-acak-lar.', { skill: 'done' }],
  ['fill', 'Bebek yeni sesler çıkarır ol___.', 'du', 'past', 'ol-du.', 'ol-du.', { stem: 'ol', skill: 'habit' }],
  ['tr', 'This time tomorrow I’ll be flying.', 'غدًا في مثل هذا الوقت سأكون طائرًا.', 'Yarın bu saatte uçuyor olacağım.|Yarın bu saatlerde uçuyor olacağım.', { skill: 'mid' }],
  ['tr', 'I’ll have finished by evening.', 'سأكون قد انتهيت بحلول المساء.', 'Akşama bitirmiş olurum.|Akşama bitirmiş olacağım.|Akşama kadar bitirmiş olurum.|Akşama kadar bitirmiş olacağım.', { skill: 'done' }],
  ['tr', 'I’ve become very forgetful lately. (unutmak)', 'صرت أنسى كثيرًا مؤخرًا.', 'Son zamanlarda çok unutur oldum.', { skill: 'habit' }],
  ['fix', 'Sekizde yemek yiyoruz olacak.', 'Sekizde yemek yiyor olacağız.|Saat sekizde yemek yiyor olacağız.', 'The person goes on olmak.', 'الشخص على olmak.', { skill: 'mid' }],
  ['fix', 'Bizi arar olmadı.', 'Bizi aramaz oldu.', 'The “no” goes on the first verb.', 'النفي على الفعل الأول.', { skill: 'habit' }],
  ['build', 'tam / telefon- / kapat- (ben) / annem / ağla- / başla- (-(y)AcAk oldum)', 'Tam telefonu kapatacak oldum, annem ağlamaya başladı.|Tam telefonu kapatacak oldum ki annem ağlamaya başladı.', 'You wanted to hang up; then something happened.', 'أردت إغلاق الهاتف فحدث شيء.', { skill: 'habit' }]
],
dictation: [['Yarın bu saatte uçuyor olacağım.', 'This time tomorrow I’ll be flying.', 'غدًا في مثل هذا الوقت سأكون طائرًا.'], ['Böylece tanışmış olduk.', 'So now we’ve met.', 'وبهذا نكون قد تعارفنا.'], ['Bizi hiç aramaz oldu.', 'He has stopped calling us.', 'صار لا يتصل بنا أبدًا.']],
readMore: [
  ['mc', 'Why does the third petition work?', [['It has numbers and one little girl', 'فيها أرقام وطفلة واحدة'], ['It is the longest', 'هي الأطول'], ['It is written by an app', 'كتبها تطبيق']], 0, 'Seventeen children, and “kızım”.', 'سبعة عشر طفلًا و«kızım».', { plain: true, pr: 'لماذا تنجح العريضة الجديدة؟', ask: ['The writer’s craft', 'صنعة الكتابة'] }],
  ['mc', '“Kimseye çay vermiyor.” What is missing in the app?', [['Listening to people', 'الإصغاء إلى الناس'], ['Correct spelling', 'الإملاء الصحيح'], ['A printer', 'طابعة']], 0, 'He listens for half an hour first.', 'هو يصغي نصف ساعة أولًا.', { plain: true, pr: '\u200e“Kimseye çay vermiyor.”\u200e ماذا ينقص التطبيق؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Who is Cemil, what was wrong with the shepherd’s petitions, what changed, and what will the writer remember?', 'أغلق النص. مَن هو جميل، وما مشكلة عرائض الراعي، وماذا تغيّر، وماذا سيتذكر الكاتب؟'], model: 'Cemil Usta kırk dört yıldır başkaları için dilekçe yazıyor. Köyünün yolu kapalı olan bir çoban üç kez yazmış ama cevap alamamış. Usta yeni dilekçeye öfke değil, sayılar koydu. Böylece çobanın sesi duyulmuş oldu ve yol yapıldı. Yazar yıllar sonra dilekçeyi değil, yarım cevizi hatırlıyor olacak.' },
mission: { title: ['Half a page for the office', 'نصف صفحة للدائرة'], task: ['Something in your street or your building does not work. Say it aloud in one minute, with all your anger. Then write the petition, without it.', 'شيء في شارعك أو مبناك لا يعمل. قله بصوت عالٍ في دقيقة بكل غضبك، ثم اكتب العريضة دون غضب.'],
  steps: [['The office, in capitals', 'الجهة بأحرف كبيرة'], ['The problem with a date and a number', 'المشكلة مع تاريخ ورقم'], ['Who suffers: one real person', 'مَن يتضرر: شخص حقيقي واحد'], ['What will have happened by then: -mIş olacak', 'ماذا سيكون قد حدث حتى ذلك الوقت: ‎-mIş olacak'], ['The request + arz ederim, date, name', 'الطلب + ‏arz ederim والتاريخ والاسم']],
  model: 'YENİMAHALLE BELEDİYESİ FEN İŞLERİ MÜDÜRLÜĞÜNE. Gül Sokak 12 numaradaki parkın iki lambası 4 Kasım’dan beri yanmamaktadır. Kursa giden dokuz çocuk her akşam bu parktan karanlıkta geçmektedir. Alt kat komşumuz Nezihe Hanım, 81 yaşındadır ve artık akşamları dışarı çıkmaz oldu. 20 Aralık’ta kar bekleniyor; o tarihe kadar lambalar onarılmazsa merdivenler de buz tutmuş olacak. Lambaların bu tarihten önce onarılmasını arz ederim. 1 Aralık 2026. Samir Haddad (imza). Ek: İki fotoğraf.' },
aloud: ['Yarın bu saatte uçuyor olacağım.', 'Akşama bitirmiş olurum.', 'Böylece tanışmış olduk.', 'Son zamanlarda çok unutur oldum.'],
auto: { min: 60, need: [['any', 1, 'olacak|olacağım|olacağız|olur|olurum|oluruz|oldu|oldum|olduk|olacaklar', 'olmak after a verb', '‏olmak بعد فعل'], ['any', 1, 'arz|rica', 'arz ederim', '‏arz ederim']] },
slips: [
  { who: 'ar', bad: 'Yarın bu saatte olacağım uçuyorum.', good: 'Yarın bu saatte uçuyor olacağım.', why: ['Arabic puts “I will be” first; Turkish puts it last.', '«سأكون» أولًا في العربية وآخرًا في التركية.'] },
  { who: 'en', bad: 'Durdu bizi aramak. (he stopped calling us)', good: 'Bizi aramaz oldu.', why: ['“Has stopped doing” = -mAz oldu.', '«كفّ عن الفعل» = ‎-mAz oldu.'] },
  { who: 'all', bad: 'bitirdi olurum', good: 'bitirmiş olurum', why: ['Before olmak stands -mIş, never -DI.', 'قبل olmak تأتي ‎-mIş لا ‎-DI.'] },
  { who: 'all', bad: 'Dilekçe: Selamlar, nasılsınız?', good: '… MÜDÜRLÜĞÜNE', why: ['A petition begins with the office, not with a greeting.', 'تبدأ العريضة بالجهة لا بالتحية.'] }
],
test: [
  ['mc', 'Sen bu mesajı okurken ben sınavda soru ___ olacağım.', ['çözüyor', 'çözmez', 'çözdü'], 0, 'In the middle of it.', 'في منتصف الفعل.', { skill: 'mid' }],
  ['mc', 'Haziranda üniversiteyi ___ olacak, sonra iş arayacak.', ['bitirmiş', 'bitiriyor', 'bitirmez'], 0, 'Finished by then.', 'منتهٍ حتى ذلك الوقت.', { skill: 'done' }],
  ['mc', 'Çocuk dişçiden sonra şeker ___ oldu.', ['yemez', 'yemiş', 'yiyecek'], 0, 'He has stopped.', 'صار لا يأكل.', { skill: 'habit' }],
  ['mc', '“Tam ağlayacak oldu, annesini gördü.” Did the child cry?', [['No, almost', 'لا، كاد'], ['Yes, a lot', 'نعم، كثيرًا'], ['Every day', 'كل يوم']], 0, 'For a moment he was about to.', 'كان على وشك ذلك للحظة.', { plain: true, pr: '\u200e“Tam ağlayacak oldu, annesini gördü.”\u200e هل بكى الطفل؟', skill: 'habit' }],
  ['fill', 'Gece yarısı hepimiz uyuyor olaca___. (biz)', 'ğız', 'ending, biz', 'olacağız.', '‏olacağız.', { skill: 'mid' }],
  ['fill', 'Böylece bir şey daha öğrenmiş ol___. (biz)', 'duk', 'past, biz', 'ol-du-k.', 'ol-du-k.', { stem: 'ol', skill: 'done' }],
  ['do', 'Finished by Friday', 'منتهٍ بحلول الجمعة', 'Kitabı okuyacağım.', 'Cumaya kitabı okumuş olurum.|Cumaya kitabı okumuş olacağım.|Cumaya kadar kitabı okumuş olurum.|Cumaya kadar kitabı okumuş olacağım.|Cuma gününe kadar kitabı okumuş olacağım.', 'okumuş ol-.', '‏okumuş ol-.', { skill: 'done' }],
  ['tr', 'When you come I’ll be working. (sen)', 'عندما تأتي سأكون أعمل.', 'Sen geldiğinde ben çalışıyor olacağım.|Sen geldiğinde çalışıyor olacağım.|Geldiğinde çalışıyor olacağım.|Geldiğinde ben çalışıyor olacağım.', { skill: 'mid' }],
  ['tr', 'He has stopped calling us.', 'صار لا يتصل بنا.', 'Bizi aramaz oldu.|O bizi aramaz oldu.|Artık bizi aramaz oldu.', { skill: 'habit' }],
  ['fix', 'Bavulu hazırladı olurum.', 'Bavulu hazırlamış olurum.', '-mIş before olmak.', '‎-mIş قبل olmak.', { skill: 'done' }]
],
recall: [['This time tomorrow I’ll be flying.', 'غدًا في مثل هذا الوقت سأكون طائرًا.', 'Yarın bu saatte uçuyor olacağım.'], ['I’ll have finished by evening.', 'سأكون قد انتهيت بحلول المساء.', 'Akşama bitirmiş olurum.'], ['So now we’ve met.', 'وبهذا نكون قد تعارفنا.', 'Böylece tanışmış olduk.'], ['He has stopped calling us.', 'صار لا يتصل بنا.', 'Bizi aramaz oldu.'], ['I was about to object, and fell silent.', 'كنت على وشك الاعتراض فصمتّ.', 'Tam itiraz edecek oldum, sustum.'], ['I submit this for the necessary action.', 'أرفع هذا لاتخاذ اللازم.', 'Gereğini arz ederim.'], ['to apply in person', 'التقديم شخصيًا', 'bizzat başvurmak']],
skills: { mid: ['in the middle of it', 'في منتصف الفعل'], done: ['finished by then', 'منتهٍ حتى ذلك الوقت'], habit: ['new habit; about to', 'عادة جديدة؛ على وشك'], write: ['the petition', 'العريضة'] }
});
