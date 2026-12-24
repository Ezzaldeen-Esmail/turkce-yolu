/* C1 · 2A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-2a', {
tag: 'c1-yormus', min: 95, sittings: 3,
can: [['Pass on what you have heard or read', 'أن تنقل ما سمعته أو قرأته'], ['Begin and tell a tale', 'أن تبدأ حكاية وترويها'], ['Show doubt with güya', 'أن تُظهر الشك بـ güya'], ['Keep “I saw it” apart from “I was told”', 'أن تفرّق بين «رأيت» و«قيل لي»']],
warm: [
  ['c1-misti', ['fill', 'Eve geldiğimde herkes yatmış___.', 'tı', 'had', 'yatmış-tı.', 'yatmış-tı.', { stem: 'yatmış' }]],
  ['c1-ardi', ['mc', 'Ninem bize masal ___.', ['anlatırdı', 'anlatacak', 'anlat'], 0, 'A habit that is over.', 'عادة انتهت.', { no: { 'anlatacak': ['That is the future.', 'هذه المستقبل.'], 'anlat': ['That is an order.', 'هذه أمر.'] } }]],
  ['a2-mis', ['tr', 'I heard that Ali has got married.', 'سمعت أن علي تزوج.', 'Ali evlenmiş.']]
],
intro: {
  title: 'Asansör her şeyi duyar', en: 'The lift hears everything', ar: 'المصعد يسمع كل شيء',
  scene: ['Two neighbours in the lift. The third passenger is standing behind a big plant.', 'جارتان في المصعد. والراكب الثالث يقف خلف نبتة كبيرة.'],
  lines: [
    ['Zehra', 'Duydun mu? Beşinci kattaki genç taşınıyormuş.', 'Have you heard? The young man on the fifth floor is moving out, they say.', 'هل سمعتِ؟ يقال إن شاب الطابق الخامس ينتقل.'],
    ['Defne', 'Neden? Evi çok seviyormuş.', 'Why? I hear he loves the flat.', 'لماذا؟ يقال إنه يحب البيت كثيرًا.'],
    ['Zehra', 'Geceleri davul çalıyormuş, komşular şikâyet ediyormuş.', 'He plays the drums at night, it seems, and the neighbours complain.', 'يقال إنه يعزف الطبل ليلًا والجيران يشتكون.'],
    ['Defne', 'Davul mu? Güya öğrenciymiş, her akşam ders çalışırmış!', 'Drums? And he’s supposed to be a student who studies every evening!', 'طبل؟ وهو طالب كما يزعم، يدرس كل مساء!'],
    ['Bilal', 'Merhaba. Beşinci kat benim. O ses çamaşır makinemmiş; bugün öğrendim.', 'Hello. The fifth floor is me. That noise is my washing machine, it turns out; I found out today.', 'مرحبًا. الطابق الخامس أنا. ذلك الصوت غسالتي كما تبيّن، عرفت ذلك اليوم.'],
    ['Zehra', 'Aa, Bilal! Biz de senin ne kadar iyi biri olduğunu söylüyorduk …', 'Oh, Bilal! We were just saying what a nice person you are …', 'آه، بلال! كنا نقول كم أنت إنسان طيب …']
  ],
  notice: [
    ['mc', '“Taşınıyormuş.” How does Zehra know?', [['Somebody told her', 'قال لها أحدهم'], ['She saw the boxes', 'رأت الصناديق'], ['She helped him', 'ساعدته']], 0, '-muş after the tense: hearsay.', '‎-muş بعد الزمن: خبر منقول.', { plain: true, pr: '\u200e“Taşınıyormuş.”\u200e من أين تعرف زهرة ذلك؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Geceleri gelen ses neydi?', ['Çamaşır makinesi', 'Davul', 'Televizyon'], 0, '“O ses çamaşır makinemmiş.”', '«O ses çamaşır makinemmiş.»']
  ]
},
rules: [
  { h: ['A tense + -mIş: they say', 'زمن + ‎-mIş: يقال إن'],
    p: [['geldi → gelmiş you know. Now the present: taşınıyor → taşınıyormuş, they say he is moving. Then the person: çalışıyormuşum, çalışıyormuşsun.', 'تعرف ‏geldi ← gelmiş. والآن الحاضر: ‏taşınıyor ← taşınıyormuş يقال إنه ينتقل. ثم الشخص: ‏çalışıyormuşum, çalışıyormuşsun.']],
    parts: [[[['yaş', 's', 'live', 'يعيش'], ['ıyor', 't', 'now', 'الآن'], ['muş', 't', 'they say', 'يقال']], 'they say he lives', 'يقال إنه يعيش']],
    check: [['mc', 'Selin aradı: Bugün hasta, evde ___.', ['yatıyormuş', 'yatıyorum', 'yatmıştım'], 0, 'You pass on her words.', 'تنقل كلامها.', { skill: 'form', no: { 'yatıyorum': ['That would be you.', 'هذه أنت.'], 'yatmıştım': ['That is “I had lain down”.', 'هذه «كنت قد استلقيت».'] } }]] },
  { h: ['Seen or heard?', 'رأيت أم سمعت؟'],
    p: [['-Iyordu: I was there. -Iyormuş: somebody told me, I read it, or I have only just noticed. The Turkish listener always hears this difference.', '‎-Iyordu: كنت هناك. ‎-Iyormuş: قيل لي أو قرأت أو لاحظت للتو. والمستمع التركي ينتبه دائمًا لهذا الفرق.']],
    pair: [['Çocuk ağlıyordu.', 'The child was crying. (I saw it)', 'كان الطفل يبكي. (رأيته)'], ['Çocuk ağlıyormuş.', 'The child was crying. (I was told)', 'كان الطفل يبكي. (قيل لي)']],
    check: [['mc', 'Ben orada değildim. Kaza olduğunda yağmur ___.', ['yağıyormuş', 'yağıyordu', 'yağar'], 0, 'You were not there.', 'لم تكن هناك.', { skill: 'heard', no: { 'yağıyordu': ['That says that you saw it.', 'هذه تقول إنك رأيت.'], 'yağar': ['That is a habit now.', 'هذه عادة الآن.'] } }]] },
  { h: ['Tales: her gece okurmuş', 'الحكايات: ‏her gece okurmuş'],
    p: [['-(I/A)r + -mIş: a habit that nobody alive has seen. Bir varmış, bir yokmuş. Kral her gece şiir okurmuş. No: okumazmış.', '‎-(I/A)r + -mIş: عادة لم يرها أحد من الأحياء. ‏Bir varmış, bir yokmuş. Kral her gece şiir okurmuş.‎ والنفي: ‏okumazmış.']],
    check: [['mc', 'Bir varmış, bir yokmuş. Bir kuş her sabah prensese şarkı ___.', ['söylermiş', 'söylerdi', 'söylüyor'], 0, 'The voice of tales.', 'صوت الحكايات.', { skill: 'heard', no: { 'söylerdi': ['Then you would have been there.', 'عندها لكنت هناك.'], 'söylüyor': ['A tale is not now.', 'الحكاية ليست الآن.'] } }]] },
  { h: ['Something new about yourself', 'شيء جديد عن نفسك'],
    p: [['With ben: I didn’t know it. Uykumda konuşuyormuşum! Çocukken çok ağlarmışım: my mother told me.', 'مع ben: لم أكن أعرف. ‏Uykumda konuşuyormuşum!‎ ‏Çocukken çok ağlarmışım:‎ أخبرتني أمي.']],
    check: [['mc', 'Annem söyledi: Küçükken hep saklan___.', ['ırmışım', 'ırdım', 'ıyorum'], 0, 'You don’t remember it yourself.', 'لا تتذكر ذلك بنفسك.', { skill: 'form', no: { 'ırdım': ['Only if you remember it.', 'فقط إن كنت تتذكر.'], 'ıyorum': ['That is now.', 'هذه الآن.'] } }]] },
  { h: ['güya: so they claim', '‏güya: كما يزعم'],
    p: [['Güya çok çalışıyormuş! The speaker doesn’t believe it. Careful: said about someone present, it is a small insult.', '‏Güya çok çalışıyormuş!‎ المتكلم لا يصدق. انتبه: إن قيلت عن شخص حاضر فهي إهانة صغيرة.']],
    check: [['mc', '“Güya hastaymış, ama sinemada gördüm.” The speaker …', [['doesn’t believe the excuse', 'لا يصدق العذر'], ['is worried about the illness', 'قلق بسبب المرض'], ['is ill himself', 'مريض هو نفسه']], 0, 'güya: doubt.', '‏güya: شك.', { plain: true, pr: '\u200e“Güya hastaymış, ama sinemada gördüm.”\u200e المتكلم …', skill: 'doubt', no: { 'is worried about the illness': ['He saw the “patient” at the cinema.', 'رأى «المريض» في السينما.'] } }]] }
],
graded: [
  { h: ['1. News', '1. أخبار'], ex: [['Can evleniyormuş!', 'Can is getting married, I hear!', 'سمعت أن جان سيتزوج!'], ['Yeni müdür çok gülüyormuş.', 'The new manager laughs a lot, they say.', 'يقال إن المدير الجديد يضحك كثيرًا.'], ['Orada su yokmuş.', 'There is no water there, they say.', 'يقال إنه لا ماء هناك.']] },
  { h: ['2. Old times', '2. الأيام القديمة'], ex: [['Eskiden burada insanlar yüzermiş.', 'People used to swim here, they say.', 'يقال إن الناس كانوا يسبحون هنا.'], ['Dedem hiç yalan söylemezmiş.', 'They say my grandfather never lied.', 'يقال إن جدي لم يكن يكذب أبدًا.']] },
  { h: ['3. About me; with doubt', '3. عني؛ مع الشك'], ex: [['Uykumda konuşuyormuşum.', 'Apparently I talk in my sleep.', 'يبدو أنني أتكلم في نومي.'], ['Güya beni çok özlüyormuş!', 'He misses me a lot, or so he says!', 'يزعم أنه يشتاق إليّ كثيرًا!']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Oğlun nasıl?', 'How is your son?', 'كيف حال ابنك؟'], ['— İyiymiş. Her gün spor yapıyormuş, erken yatıyormuş.', 'Fine, he says. He does sport every day and goes to bed early.', 'يقول إنه بخير. يمارس الرياضة كل يوم وينام مبكرًا.'], ['— Ne güzel! Kim söyledi?', 'How nice! Who told you?', 'ما أجمل ذلك! من قال؟'], ['— Kendisi. Sabahın üçünde!', 'He did. At three in the morning!', 'هو. في الثالثة صباحًا!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Bir araştırmaya göre kahkaha atanlar daha az acı duyuyormuş.', 'According to a study, those who laugh out loud feel less pain.', 'وفق دراسة، يشعر من يضحكون بصوت عالٍ بألم أقل.'], ['Anlatılana göre bu kapıdan yalnız çocuklar geçebilirmiş, büyükler eğilmek zorundaymış.', 'The story goes that only children could pass through this door, and grown-ups had to bow.', 'يُروى أن الأطفال وحدهم كانوا يستطيعون المرور من هذا الباب، وكان على الكبار أن ينحنوا.']] }
],
later: ['For plans and forecasts that you heard there is gelecekmiş (he is going to come, they say): 2B.', 'للخطط والتوقعات المنقولة هناك ‏gelecekmiş (يقال إنه سيأتي): 2B.', [['gel', 's', 'come', 'يأتي'], ['ecek', 't', 'will', 'سـ'], ['miş', 't', 'they say', 'يقال']]],
coreNote: ['The laboratory words are for reading; learn first what helps you to report and to doubt.', 'كلمات المختبر للقراءة؛ تعلّم أولًا ما يعينك على النقل والشك.'],
core: [
  { h: ['Claim and proof', 'ادعاء ودليل'], w: [['iddia etmek', [['iddia ediyor', 'he claims', 'يدّعي']], [['haklı olduğunu iddia etmek', 'to claim to be right', 'ادعاء أنه على حق']]], ['kaynak', [['kaynağı', 'its source', 'مصدره']], [['güvenilir bir kaynak', 'a reliable source', 'مصدر موثوق']]], ['ispat', [['ispat etti', 'he proved it', 'أثبته']], [['ispat etmek', 'to prove', 'يثبت']]], ['kanaat', [['kanaatim', 'my opinion', 'قناعتي']], [['benim kanaatime göre', 'in my opinion', 'في رأيي']]], ['kuşkucu', [['kuşkucuyum', 'I’m sceptical', 'أنا متشكك']], [['kuşkucu bir okur', 'a sceptical reader', 'قارئ متشكك']]]] },
  { h: ['People', 'أشخاص'], w: [['çekingen', [['çekingendi', 'he was shy', 'كان خجولًا']], [['çekingen bir komşu', 'a shy neighbour', 'جار خجول']]], ['takıntılı', [['temizlik takıntısı', 'an obsession with cleaning', 'هوس النظافة']], [['takıntılı biri', 'an obsessive person', 'شخص مهووس']]], ['bilinçaltı', [['bilinçaltında', 'in one’s subconscious', 'في اللاوعي']], [['bilinçaltına yerleşmek', 'to settle in the subconscious', 'الاستقرار في اللاوعي']]]] },
  { h: ['Everyday', 'يوميات'], w: [['emniyet kemeri', [['emniyet kemerinizi', 'your seat belt', 'حزام الأمان']], [['emniyet kemerini takmak', 'to fasten the seat belt', 'ربط حزام الأمان']]], ['lunapark', [['lunaparkta', 'at the amusement park', 'في مدينة الملاهي']], [['lunaparka gitmek', 'to go to the amusement park', 'الذهاب إلى مدينة الملاهي']]], ['alt tarafı', [['alt tarafı bir tango', 'it’s only a tango', 'إنها مجرد رقصة تانغو']], [['Alt tarafı bir sınav!', 'It’s only an exam!', 'إنه مجرد امتحان!']]], ['payını almak', [['payını aldı', 'he got his share', 'نال نصيبه']], [['herkes payını aldı', 'everybody got their share', 'نال كل واحد نصيبه']]]] }
],
extra: [['Duydun mu?', 'Have you heard?', 'هل سمعت؟'], ['güya', 'supposedly', 'كما يزعم'], ['dedikodu', 'gossip', 'نميمة'], ['anlatılana göre', 'as the story goes', 'كما يُروى'], ['araştırmaya göre', 'according to research', 'وفق دراسة'], ['Bir varmış, bir yokmuş', 'Once upon a time', 'كان يا ما كان'], ['kulağıma geldi', 'it came to my ears', 'بلغ مسامعي'], ['meğer', 'it turns out', 'تبيّن أن']],
guided: [
  ['match', [['çalışıyor', 'he is working · يعمل'], ['çalışıyordu', 'he was working (I saw it) · كان يعمل (رأيته)'], ['çalışıyormuş', 'he is working, they say · يقال إنه يعمل'], ['çalışırdı', 'he used to work (I know it) · كان يعمل عادة (أعرف)'], ['çalışırmış', 'he used to work, they say · يقال إنه كان يعمل عادة']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['fill', 'Komşumuz İtalya’da yaşıyor___. (öyle dediler)', 'muş', 'they say', 'yaşıyor-muş.', 'yaşıyor-muş.', { stem: 'yaşıyor', skill: 'form', hint: ['The last vowel is o.', 'آخر حركة هي o.'] }],
  ['mc', 'Dedemi hiç görmedim. Babama göre çok güzel şarkı ___.', ['söylermiş', 'söylerdi', 'söyler'], 0, 'You never saw him.', 'لم تره قط.', { skill: 'heard', hint: ['Who saw it: you or your father?', 'مَن رآه: أنت أم أبوك؟'], see: ['Dedem hiç yalan söylemezmiş.', 'They say my grandfather never lied.', 'يقال إن جدي لم يكن يكذب أبدًا.'], no: { 'söylerdi': ['That says that you heard him yourself.', 'هذه تقول إنك سمعته بنفسك.'], 'söyler': ['That is now.', 'هذه الآن.'] } }],
  ['order', 'Eskiden burada her cuma pazar kurulurmuş.', 'They say there used to be a market here every Friday.', 'يقال إن سوقًا كانت تُقام هنا كل جمعة.', { hint: ['The verb closes the tale.', 'الفعل يختم الحكاية.'] }],
  ['fill', 'Ev arkadaşım söyledi: Uyurken gülüyormuş___.', 'um', 'ending, ben', 'gülüyormuş-um.', 'gülüyormuş-um.', { stem: 'gülüyormuş', skill: 'form', hint: ['It is about me.', 'الكلام عني.'] }],
  ['mc', 'Penceredeydim, her şeyi gördüm: İki kişi ___.', ['kavga ediyordu', 'kavga ediyormuş', 'kavga edermiş'], 0, 'You saw it yourself.', 'رأيته بنفسك.', { skill: 'heard', hint: ['“I was at the window.”', '«كنت عند النافذة».'], no: { 'kavga ediyormuş': ['That says somebody told you.', 'هذه تقول إن أحدهم أخبرك.'], 'kavga edermiş': ['That is a tale.', 'هذه حكاية.'] } }],
  ['mc', '___ diyet yapıyormuş, her akşam baklava yiyor!', ['Güya', 'Neyse ki', 'Mademki'], 0, 'You don’t believe it.', 'لا تصدق ذلك.', { skill: 'doubt', hint: ['Do diet and baklava go together?', 'هل الحمية والبقلاوة تجتمعان؟'], no: { 'Neyse ki': ['That is “luckily”.', 'هذه «لحسن الحظ».'], 'Mademki': ['That is “since”.', 'هذه «ما دام».'] } }],
  ['fill', 'Bir varmış, bir yok___. Uzak bir ülkede bir balıkçı yaşarmış.', 'muş', 'how tales begin', 'Bir varmış, bir yokmuş.', '‏Bir varmış, bir yokmuş: كان يا ما كان.', { stem: 'yok', skill: 'heard', hint: ['The same ending as in varmış.', 'اللاحقة نفسها في varmış.'] }]
],
practice: [
  ['do', 'Pass it on: they say …', 'انقل الخبر: يقال …', 'Kemal piyano çalıyor.', 'Kemal piyano çalıyormuş.', 'çalıyor-muş.', '‏çalıyor-muş.', { skill: 'form' }],
  ['do', 'Tell it as a tale', 'اروِها كحكاية', 'Kral her gün ava giderdi.', 'Kral her gün ava gidermiş.', 'gider-miş.', '‏gider-miş.', { skill: 'form' }],
  ['do', 'You didn’t see it; say it with doubt (Güya …)', 'لم ترَ ذلك؛ قله بشك', 'Her sabah koşuyor.', 'Güya her sabah koşuyormuş.|Güya her sabah koşuyormuş!', 'güya + -Iyormuş.', '‏güya + ‎-Iyormuş.', { skill: 'doubt' }],
  ['fill', 'Annem anlattı: Bebekken hiç uyu___. (ben, −)', 'mazmışım', 'never used to', 'uyu-maz-mış-ım.', 'uyu-maz-mış-ım.', { stem: 'uyu', skill: 'form' }],
  ['fill', 'Bilim insanlarına göre balinalar şarkı söylüyor___.', 'muş', 'reported', 'söylüyor-muş.', 'söylüyor-muş.', { stem: 'söylüyor', skill: 'heard' }],
  ['tr', 'Have you heard? Selin is moving to Izmir!', 'هل سمعت؟ سيلين تنتقل إلى إزمير!', 'Duydun mu? Selin İzmir’e taşınıyormuş!|Duydun mu, Selin İzmir’e taşınıyormuş!', { skill: 'form' }],
  ['tr', 'Apparently I talk in my sleep.', 'يبدو أنني أتكلم في نومي.', 'Uykumda konuşuyormuşum.|Ben uykumda konuşuyormuşum.', { skill: 'form' }],
  ['tr', 'They say people used to swim here.', 'يقال إن الناس كانوا يسبحون هنا.', 'Eskiden burada insanlar yüzermiş.|Burada insanlar yüzermiş.|İnsanlar burada yüzermiş.|Eskiden insanlar burada yüzermiş.', { skill: 'heard' }],
  ['fix', 'Masal: Bir prenses varmış, her gün ağlardı.', 'Masal: Bir prenses varmış, her gün ağlarmış.', 'In a tale: ağlarmış.', 'في الحكاية: ‏ağlarmış.', { skill: 'heard' }],
  ['fix', 'Can geliyorlarmışum.', 'Can geliyormuş.', 'geliyor-muş: one person, he.', '‏geliyor-muş: شخص واحد.', { skill: 'form' }],
  ['build', 'yeni komşu / gece / keman / çal- (duydum)', 'Yeni komşu gece keman çalıyormuş.|Yeni komşu geceleri keman çalıyormuş.|Yeni komşumuz geceleri keman çalıyormuş.', 'Gossip about the new neighbour.', 'نميمة عن الجار الجديد.', { skill: 'heard' }]
],
dictation: [['Can evleniyormuş!', 'Can is getting married, I hear!', 'سمعت أن جان سيتزوج!'], ['Uykumda konuşuyormuşum.', 'Apparently I talk in my sleep.', 'يبدو أنني أتكلم في نومي.'], ['Eskiden burada insanlar yüzermiş.', 'People used to swim here, they say.', 'يقال إن الناس كانوا يسبحون هنا.']],
readMore: [
  ['mc', 'Why does the writer use -mIş in “avuçları terliyormuş”?', [['He passes on what Duru told him', 'ينقل ما قالته له دورو'], ['He is in love', 'هو عاشق'], ['He measured it himself', 'قاسه بنفسه']], 0, 'It is her research, not his.', 'البحث بحثها لا بحثه.', { plain: true, pr: 'لماذا يستخدم الكاتب ‎-mIş في \u200e“avuçları terliyormuş”\u200e؟', ask: ['The writer’s voice', 'صوت الكاتب'] }],
  ['mc', 'What do we learn about Duru at the end?', [['She likes Mert', 'هي معجبة بميرت'], ['She dislikes jokes', 'لا تحب النكات'], ['She has lost her work', 'فقدت عملها']], 0, 'The file falls, her palms are sweating.', 'سقط الملف وتعرّقت راحتاها.', { plain: true, pr: 'ماذا نعرف عن دورو في النهاية؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Report three findings from Duru’s laboratory with -Iyormuş, and the old doctors’ method with -(I/A)rmış.', 'أغلق النص. انقل ثلاث نتائج من مختبر دورو بـ ‎-Iyormuş وطريقة الأطباء القدماء بـ ‎-(I/A)rmış.'], model: 'Deneylere göre âşık insanın kalbi hızlanıyor, iştahı kesiliyormuş. Sevdiğinin fotoğrafına bakanlar daha az acı duyuyormuş. Kırk yıllık evli bir kadının beyninde ise korku bölgesi sessizmiş. Eski hekimler aşkı nabız tutarak anlarmış. Duru kendi kalbini ölçmediğini söyledi; ama Mert geçince elindeki dosya yere düştü.' },
mission: { title: ['They say that …', 'يقال إن …'], task: ['Pass on three things about your town, your family or science that you did not see yourself. One you believe, one you doubt. Aloud first, then in writing.', 'انقل ثلاثة أشياء عن بلدتك أو عائلتك أو العلم لم ترها بنفسك. تصدق أحدها وتشك في آخر. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['Where you know it from: … göre', 'من أين تعرف: ‏… göre'], ['How it was in old times: -(I/A)rmış', 'كيف كان قديمًا: ‎-(I/A)rmış'], ['What people say today: -Iyormuş', 'ماذا يقال اليوم: ‎-Iyormuş'], ['One claim you doubt: güya', 'ادعاء تشك فيه: ‏güya'], ['What you have seen yourself: no -mIş', 'ما رأيته بنفسك: دون ‎-mIş']],
  model: 'Köyümüzün ortasında yaşlı bir çınar var. Dedeme göre eskiden bütün düğünler onun altında yapılırmış. Küs olanlar aynı dala birer ip bağlar, ipler çürüyene kadar konuşmazmış. Şimdi gençler orada fotoğraf çekiyormuş, çünkü ağaç uğur getiriyormuş. Bir amca ise güya geceleri ağacın onunla konuştuğunu duyuyormuş! Ben geçen yaz oradaydım. Ağaç konuşmadı; ama dallarında yüzlerce ip gördüm, hiçbiri çürümemişti. Demek ki bizim köyde herkes hâlâ küs.' },
aloud: ['Duydun mu, Can evleniyormuş!', 'Eskiden burada insanlar yüzermiş.', 'Uykumda konuşuyormuşum.', 'Güya çok çalışıyormuş!'],
auto: { min: 60, need: [['end', 2, 'ıyormuş|iyormuş|uyormuş|üyormuş|ıyorlarmış|iyorlarmış|uyorlarmış', '-Iyormuş twice', '‎-Iyormuş مرتين'], ['end', 1, 'rmış|rmiş|rmuş|rmüş|zmış|zmiş', '-(I/A)rmış', '‎-(I/A)rmış']] },
slips: [
  { who: 'ar', bad: 'Diyorlar ki Can evleniyor. (yaqūlūna …, every time)', good: 'Can evleniyormuş.', why: ['You don’t need “they say”: the ending says it.', 'لا حاجة إلى «يقولون إن»: اللاحقة تقولها.'] },
  { who: 'en', bad: 'Atatürk 1881’de doğmuş. (in a history exam)', good: 'Atatürk 1881’de doğdu.', why: ['Well-known facts are told without -mIş in serious writing.', 'الحقائق المعروفة تُكتب دون ‎-mIş في الكتابة الجادة.'] },
  { who: 'all', bad: 'yaşayormuş', good: 'yaşıyormuş', why: ['Before -yor the a becomes ı.', 'قبل ‎-yor تصبح a ‏ı.'] },
  { who: 'all', bad: 'Dün seni görüyormuşum. (I saw you)', good: 'Dün seni gördüm.', why: ['You saw it yourself.', 'رأيته بنفسك.'] }
],
test: [
  ['mc', 'Teyzemden duydum: Kuzenim üniversiteyi ___.', ['bırakıyormuş', 'bırakıyordum', 'bırakıyorsun'], 0, 'You heard it from your aunt.', 'سمعته من خالتك.', { skill: 'heard' }],
  ['mc', 'Bir zamanlar bu ormanda bir dev ___.', ['yaşarmış', 'yaşardı', 'yaşıyor'], 0, 'A tale.', 'حكاية.', { skill: 'heard' }],
  ['mc', 'Dün balkondaydım; aşağıda çocuklar top ___.', ['oynuyordu', 'oynuyormuş', 'oynarmış'], 0, 'You saw them.', 'رأيتهم.', { skill: 'heard' }],
  ['mc', '“Güya bu krem insanı gençleştiriyormuş.” The speaker …', [['has doubts', 'يشك'], ['is selling it', 'يبيعها'], ['feels younger', 'يشعر أنه أصغر']], 0, 'güya: doubt.', '‏güya: شك.', { plain: true, pr: '\u200e“Güya bu krem insanı gençleştiriyormuş.”\u200e المتكلم …', skill: 'doubt' }],
  ['fill', 'Sen çocukken karanlıktan korkar___. (ninen söyledi)', 'mışsın', 'they say, sen', 'korkar-mış-sın.', 'korkar-mış-sın.', { stem: 'korkar', skill: 'form' }],
  ['fill', 'Onlar bizi bekliyorlar___.', 'mış', 'they say', 'bekliyorlar-mış.', 'bekliyorlar-mış.', { stem: 'bekliyorlar', skill: 'form' }],
  ['do', 'Pass it on: they say …', 'انقل الخبر: يقال …', 'Deniz kenarında kalıyorlar.', 'Deniz kenarında kalıyorlarmış.', 'kalıyorlar-mış.', '‏kalıyorlar-mış.', { skill: 'form' }],
  ['tr', 'They say he works at night.', 'يقال إنه يعمل ليلًا.', 'Gece çalışıyormuş.|Geceleri çalışıyormuş.|O gece çalışıyormuş.|O geceleri çalışıyormuş.', { skill: 'form' }],
  ['tr', 'He misses me, or so he says! (Güya)', 'يزعم أنه يشتاق إليّ!', 'Güya beni özlüyormuş!|Güya beni özlüyormuş.', { skill: 'doubt' }],
  ['fix', 'Nineme göre dedem hep gülümserdi, ben onu hiç görmedim.', 'Nineme göre dedem hep gülümsermiş, ben onu hiç görmedim.', 'You never saw him: -mış.', 'لم تره قط: ‎-miş.', { skill: 'heard' }]
],
recall: [['Can is getting married, I hear!', 'سمعت أن جان سيتزوج!', 'Can evleniyormuş!'], ['Apparently I talk in my sleep.', 'يبدو أنني أتكلم في نومي.', 'Uykumda konuşuyormuşum.'], ['People used to swim here, they say.', 'يقال إن الناس كانوا يسبحون هنا.', 'Eskiden burada insanlar yüzermiş.'], ['He misses me a lot, or so he says!', 'يزعم أنه يشتاق إليّ كثيرًا!', 'Güya beni çok özlüyormuş!'], ['Once upon a time …', 'كان يا ما كان …', 'Bir varmış, bir yokmuş …'], ['a reliable source', 'مصدر موثوق', 'güvenilir bir kaynak'], ['It’s only an exam!', 'إنه مجرد امتحان!', 'Alt tarafı bir sınav!']],
skills: { form: ['the form', 'الصيغة'], heard: ['seen, heard, told as a tale', 'رأيت، سمعت، حكاية'], doubt: ['doubt', 'الشك'] }
});
