/* C1 · 10C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-10c', {
tag: 'c1-masindan-once', min: 85, sittings: 3,
can: [['Say “before he comes”: gelmesinden önce', 'أن تقول «قبل مجيئه»: ‏gelmesinden önce'], ['Say “after the bills arrive”', 'أن تقول «بعد وصول الفواتير»'], ['Say “from … on”: itibaren', 'أن تقول «اعتبارًا من»: ‏itibaren'], ['Give advice on saving', 'أن تعطي نصائح للتوفير']],
warm: [
  ['c1-mis-gibi', ['tr', 'as if nothing had happened', 'كأن شيئًا لم يكن', 'hiçbir şey olmamış gibi|bir şey olmamış gibi']],
  ['a2-madan', ['fill', 'Çıkma___ önce ışığı kapat.', 'dan', 'before going out', 'çıkma-dan önce.', '‏çıkma-dan önce.', { stem: 'çıkma' }]],
  ['c1-durumunda', ['fill', 'Kabul edilme___ durumunda size yazacağız. (siz)', 'niz', 'siz', 'edilme-niz.', 'edilme-niz.', { stem: 'edilme' }]]
],
intro: {
  title: 'Maaşın yatmasından sonra', en: 'After the salary comes in', ar: 'بعد نزول الراتب',
  scene: ['Defne is drawing a curve on a sheet of paper. It is Yusuf’s money, day by day.', 'ترسم دفنه منحنى على ورقة. إنه مال يوسف يومًا بيوم.'],
  lines: [
    ['Defne', 'Bak: Maaşın yatmasından üç gün sonra paran yarıya iniyor.', 'Look: three days after your salary comes in your money is down to half.', 'انظر: بعد نزول راتبك بثلاثة أيام ينخفض مالك إلى النصف.'],
    ['Yusuf', 'O günler çok mutluyum!', 'I’m very happy on those days!', 'أكون سعيدًا جدًا في تلك الأيام!'],
    ['Defne', 'Ayın on beşinden itibaren de bizde yemek yiyorsun.', 'And from the fifteenth of the month on you eat at our place.', 'واعتبارًا من الخامس عشر تأكل عندنا.'],
    ['Yusuf', 'Yemekleriniz çok güzel.', 'Your food is very good.', 'طعامكم لذيذ جدًا.'],
    ['Defne', 'Faturaların gelmesinden önce bir plan yapalım. Kahve: 1.400 lira!', 'Let’s make a plan before the bills arrive. Coffee: 1,400 lira!', 'لنضع خطة قبل وصول الفواتير. قهوة: 1.400 ليرة!'],
    ['Yusuf', 'Tamam. Yarından itibaren çay içiyorum. Sizde.', 'All right. From tomorrow on I’m drinking tea. At your place.', 'حسنًا. اعتبارًا من الغد سأشرب الشاي. عندكم.']
  ],
  notice: [
    ['mc', '“Faturaların gelmesinden önce …” Who or what comes?', [['the bills', 'الفواتير'], ['Defne', 'دفنه'], ['Yusuf', 'يوسف']], 0, 'faturalar-ın: they have their own ending.', '‏faturalar-ın: لها لاحقتها الخاصة.', { plain: true, pr: '\u200e“Faturaların gelmesinden önce …”\u200e مَن أو ما الذي يأتي؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Yusuf ayın sonunda nerede yemek yiyor?', ['Defne’lerde', 'Lokantada', 'İşte'], 0, '“… bizde yemek yiyorsun.”', '«… bizde yemek yiyorsun.» عند دفنه.']
  ]
},
rules: [
  { h: ['Same person or another one?', 'الشخص نفسه أم غيره؟'],
    p: [['Same: Çıkmadan önce aradım (I went out, I called). Another one: Senin çıkmandan önce aradım (you went out, I called): -mA + person + -DAn.', 'الشخص نفسه: ‏Çıkmadan önce aradım (خرجت أنا واتصلت أنا). شخص آخر: ‏Senin çıkmandan önce aradım (خرجت أنت واتصلت أنا): ‎-mA + الشخص + ‎-DAn.']],
    parts: [[[['gel', 's', 'come', 'يأتي'], ['me', 'n', '-ing', 'مصدر'], ['si', 'o', 'his', 'ـه'], ['nden', 'c', 'from', 'من'], ['önce', 's', 'before', 'قبل']], 'before he comes', 'قبل مجيئه']],
    pair: [['Yemekten kalkmadan önce teşekkür etti.', 'Before leaving the table she thanked us. (same)', 'شكرتنا قبل أن تقوم عن المائدة. (الشخص نفسه)'], ['Misafirlerin kalkmasından önce tatlı geldi.', 'Before the guests got up the dessert came. (another)', 'أتت الحلوى قبل أن يقوم الضيوف. (غيره)']],
    check: [['mc', '___ önce evi toplayalım. (misafirler)', ['Misafirlerin gelmesinden', 'Misafirler gelmeden sonra', 'Misafirin geldiğinden'], 0, 'They come, we tidy.', 'هم يأتون ونحن نرتب.', { skill: 'who', no: { 'Misafirler gelmeden sonra': ['-mAdAn goes only with önce.', '‎-mAdAn مع önce فقط.'], 'Misafirin geldiğinden': ['önce wants -mA.', '‏önce تطلب ‎-mA.'] } }]] },
  { h: ['The six persons', 'الأشخاص الستة'],
    p: [['gelmemden, gelmenden, gelmesinden, gelmemizden, gelmenizden, gelmelerinden + önce / sonra. The owner takes -(n)In: benim, senin, onun …', '‏gelmemden, gelmenden, gelmesinden, gelmemizden, gelmenizden, gelmelerinden + ‏önce / sonra. والمالك يأخذ ‎-(n)In: ‏benim, senin, onun …']],
    check: [['mc', 'Bizim ___ sonra yağmur başladı.', ['çıkmamızdan', 'çıkmanızdan', 'çıkmasından'], 0, 'bizim: -mAmIzdAn.', '‏bizim: ‎-mAmIzdAn.', { skill: 'who', no: { 'çıkmanızdan': ['That is sizin.', 'هذه sizin.'], 'çıkmasından': ['That is onun.', 'هذه onun.'] } }]] },
  { h: ['From … on: itibaren', 'اعتبارًا من: ‏itibaren'],
    p: [['-DAn itibaren marks a starting point: yarından itibaren, 1 Ocak’tan itibaren, okulun açılmasından itibaren. Close to -DAn beri, but itibaren also looks to the future.', '‎-DAn itibaren نقطة بداية: ‏yarından itibaren, 1 Ocak’tan itibaren, okulun açılmasından itibaren. قريبة من ‎-DAn beri، لكن itibaren تنظر إلى المستقبل أيضًا.']],
    check: [['mc', 'Yeni tarife pazartesiden ___ geçerli olacak.', ['itibaren', 'beri', 'önceki'], 0, 'From Monday on: the future.', 'اعتبارًا من الاثنين: مستقبل.', { skill: 'from', no: { 'beri': ['beri looks only back.', '‏beri تنظر إلى الخلف فقط.'], 'önceki': ['That is “the previous”.', 'هذه «السابق».'] } }]] },
  { h: ['How long before? how long after?', 'قبل كم؟ بعد كم؟'],
    p: [['The measure stands between: gelmesinden iki gün önce, maaşın yatmasından üç gün sonra, sınavdan bir saat önce.', 'المدة تقف في الوسط: ‏gelmesinden iki gün önce, maaşın yatmasından üç gün sonra, sınavdan bir saat önce.']],
    check: [['mc', '“two hours after the shop opened”: dükkânın açılmasından ___', ['iki saat sonra', 'sonra iki saat', 'iki saatten sonra'], 0, 'The measure stands before sonra.', 'المدة تأتي قبل sonra.', { pr: '«بعد افتتاح المتجر بساعتين»: ‏dükkânın açılmasından ___', skill: 'from', no: { 'sonra iki saat': ['sonra closes the phrase.', '‏sonra تختم العبارة.'], 'iki saatten sonra': ['One -DAn is enough.', '‎-DAn واحدة تكفي.'] } }]] },
  { h: ['Tips people follow', 'نصائح يتبعها الناس'],
    p: [['Concrete, with a number and a reason: Parayı dört zarfa bölün. Not: Tasarruf edin. And one tip against too much saving, or nobody will believe you.', 'ملموسة مع رقم وسبب: ‏Parayı dört zarfa bölün. لا: ‏Tasarruf edin. وأضف نصيحة ضد الإفراط في التوفير وإلا لن يصدقك أحد.']],
    check: [['mc', 'Which tip will work?', ['Listeyi marketten önce yazın ve ona on dakika bakın.', 'Az harcayın.', 'Hiçbir şey almayın.'], 0, 'Concrete, small, with a number.', 'ملموسة وصغيرة مع رقم.', { pr: 'أي نصيحة ستنجح؟', skill: 'from', no: { 'Az harcayın.': ['How?', 'كيف؟'], 'Hiçbir şey almayın.': ['Nobody can do that for long.', 'لا أحد يستطيع ذلك طويلًا.'] } }]] }
],
graded: [
  { h: ['1. Before, after', '1. قبل، بعد'], ex: [['Annemin gelmesinden önce evi topladım.', 'I tidied the flat before my mother came.', 'رتبت البيت قبل مجيء أمي.'], ['Senin gitmenden sonra ev çok sessiz oldu.', 'After you left the house became very quiet.', 'صار البيت هادئًا جدًا بعد ذهابك.']] },
  { h: ['2. From … on', '2. اعتبارًا من'], ex: [['Yarından itibaren erken kalkacağım.', 'From tomorrow on I’ll get up early.', 'اعتبارًا من الغد سأستيقظ مبكرًا.'], ['Okulun açılmasından itibaren çok yoğunum.', 'I’ve been very busy since school began.', 'أنا مشغول جدًا منذ بدء المدرسة.']] },
  { h: ['3. With a measure', '3. مع مدة'], ex: [['Uçağın kalkmasından iki saat önce orada olun.', 'Be there two hours before the plane takes off.', 'كونوا هناك قبل إقلاع الطائرة بساعتين.'], ['Taşınmamızdan bir hafta sonra kar yağdı.', 'A week after we moved it snowed.', 'بعد انتقالنا بأسبوع تساقط الثلج.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Bugünden itibaren para biriktiriyorum.', 'From today on I’m saving money.', 'اعتبارًا من اليوم سأدخر المال.'], ['— Harika! Nasıl?', 'Great! How?', 'رائع! كيف؟'], ['— Bir kumbara aldım.', 'I’ve bought a money box.', 'اشتريت حصالة.'], ['— Ne kadara?', 'For how much?', 'بكم؟'], ['— Bütün parama …', 'For all my money …', 'بكل مالي …']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Ninemizin ölümünden sonra yastığın altından altın değil, yetmiş iki boş zarf çıktı.', 'After our grandmother’s death what came out from under the pillow was not gold but seventy-two empty envelopes.', 'بعد وفاة جدتنا لم يخرج من تحت الوسادة ذهب بل اثنان وسبعون ظرفًا فارغًا.'], ['Bursun yatmasından itibaren ilk üç gün hiçbir şey almayan öğrenci, ayın sonunu çok daha rahat getirir.', 'The student who buys nothing in the first three days after the scholarship comes in reaches the end of the month much more easily.', 'الطالب الذي لا يشتري شيئًا في الأيام الثلاثة الأولى من نزول المنحة يصل إلى نهاية الشهر براحة أكبر بكثير.']] }
],
coreNote: ['Seven everyday words, worth learning well.', 'سبع كلمات يومية تستحق أن تُتقن.'],
core: [
  { h: ['Saving and wasting', 'التوفير والإسراف'], w: [['harcama', [['harcamaları', 'his spending', 'نفقاته']], [['gereksiz harcama', 'unnecessary spending', 'إنفاق غير ضروري']]], ['israf', [['israf etme', 'don’t waste it', 'لا تُسرف']], [['ekmeği israf etmek', 'to waste bread', 'إهدار الخبز']]], ['kumbara', [['kumbaraya attı', 'he put it in the money box', 'وضعه في الحصالة']], [['kumbarada para biriktirmek', 'to save in a money box', 'ادخار المال في الحصالة']]], ['limit', [['limiti', 'its limit', 'حدّه']], [['kartın limiti', 'the card’s limit', 'حد البطاقة']]]] },
  { h: ['People and plans', 'الناس والخطط'], w: [['üşenmek', [['üşeniyorum', 'I can’t be bothered', 'أتكاسل']], [['yemek yapmaya üşenmek', 'to be too lazy to cook', 'التكاسل عن الطبخ']]], ['hatır', [['hatırın için', 'for your sake', 'من أجل خاطرك']], [['Senin hatırın için gelirim.', 'I’ll come for your sake.', 'سآتي من أجل خاطرك.']]], ['aksaklık', [['aksaklıklar', 'hitches', 'عراقيل']], [['küçük bir aksaklık', 'a little hitch', 'عائق صغير']]]] }
],
extra: [['tasarruf', 'saving', 'توفير'], ['itibaren', 'from … on', 'اعتبارًا من'], ['fatura', 'bill', 'فاتورة'], ['maaş', 'salary', 'راتب'], ['zarf', 'envelope', 'ظرف'], ['cimri', 'stingy', 'بخيل'], ['bütçe', 'budget', 'ميزانية'], ['ayırmak', 'to set aside', 'يخصص، يضع جانبًا']],
guided: [
  ['match', [['gelmeden önce', 'before coming (same person) · قبل المجيء (الشخص نفسه)'], ['gelmenden önce', 'before you come · قبل مجيئك'], ['gelmesinden sonra', 'after he came · بعد مجيئه'], ['yarından itibaren', 'from tomorrow on · اعتبارًا من الغد'], ['dünden beri', 'since yesterday · منذ أمس']], 'Match the phrase with its meaning.', 'صل العبارة بمعناها.'],
  ['fill', 'Babamın emekli olma___ sonra köye taşındık.', 'sından', 'his + from', 'olma-sı-ndan.', 'olma-sı-ndan.', { stem: 'olma', skill: 'who', hint: ['babamın …: his', '‏babamın …: ‏«ـه»'] }],
  ['mc', 'Filmin ___ önce mısır alalım.', ['başlamasından', 'başlamadan', 'başladığından'], 0, 'The film begins, we buy.', 'الفيلم يبدأ ونحن نشتري.', { skill: 'who', hint: ['filmin: it has an owner’s ending.', '‏filmin: معها لاحقة المالك.'], see: ['Annemin gelmesinden önce evi topladım.', 'I tidied the flat before my mother came.', 'رتبت البيت قبل مجيء أمي.'], no: { 'başlamadan': ['Without filmin: film başlamadan önce.', 'دون filmin: ‏film başlamadan önce.'], 'başladığından': ['önce wants -mA.', '‏önce تطلب ‎-mA.'] } }],
  ['order', 'Gelecek aydan itibaren her hafta yüz lira ayıracağım.', 'From next month on I’ll set aside a hundred lira every week.', 'اعتبارًا من الشهر القادم سأخصص مئة ليرة كل أسبوع.', { hint: ['The starting point first.', 'نقطة البداية أولًا.'] }],
  ['fill', 'Sizin gitme___ sonra kapıyı kilitledim.', 'nizden', 'your + from', 'gitme-niz-den.', 'gitme-niz-den.', { stem: 'gitme', skill: 'who', hint: ['sizin: -niz', '‏sizin: ‎-niz للمخاطبين'] }],
  ['mc', 'Yasa 1 Temmuz’dan ___ geçerlidir.', ['itibaren', 'önce iki', 'kadar'], 0, 'The starting point.', 'نقطة البداية.', { skill: 'from', hint: ['as from 1 July', 'اعتبارًا من 1 يوليو'], no: { 'önce iki': ['The measure stands before önce.', 'المدة تأتي قبل önce.'], 'kadar': ['kadar wants -(y)A.', '‏kadar تطلب ‎-(y)A.'] } }],
  ['mc', 'Doğru sıra: trenin kalkmasından …', ['on dakika önce', 'önce on dakika', 'on dakikadan önce'], 0, 'The measure, then önce.', 'المدة ثم önce.', { skill: 'from', hint: ['önce closes the phrase.', '‏önce تختم العبارة.'], no: { 'önce on dakika': ['Turn it round.', 'اعكسها.'], 'on dakikadan önce': ['One -DAn is enough.', '‎-DAn واحدة تكفي.'] } }],
  ['fill', 'Yarın___ itibaren şeker yok!', 'dan', 'from', 'yarın-dan itibaren.', '‏yarın-dan itibaren.', { stem: 'yarın', skill: 'from', hint: ['itibaren wants “from”.', '‏itibaren تطلب «من».'] }]
],
practice: [
  ['do', 'Another person: sen', 'شخص آخر: ‏sen', '(sen) gel- / önce / Her şeyi hazırladım.', 'Senin gelmenden önce her şeyi hazırladım.|Gelmenden önce her şeyi hazırladım.|Sen gelmeden önce her şeyi hazırladım.', 'gelmen-den önce.', '‏gelmen-den önce.', { skill: 'who' }],
  ['do', 'Join them with -mAsIndAn sonra', 'اربطهما بـ ‎-mAsIndAn sonra', 'Kar yağdı. Yollar kapandı.', 'Karın yağmasından sonra yollar kapandı.|Kar yağmasından sonra yollar kapandı.', 'yağması-ndan sonra.', '‏yağması-ndan sonra.', { skill: 'who' }],
  ['do', 'Give the starting point', 'اذكر نقطة البداية', 'Pazartesi diyete başlıyorum. (itibaren)', 'Pazartesiden itibaren diyetteyim.|Pazartesiden itibaren diyet yapıyorum.|Pazartesiden itibaren diyet yapacağım.|Pazartesinden itibaren diyet yapıyorum.', 'pazartesiden itibaren.', '‏pazartesiden itibaren.', { skill: 'from' }],
  ['fill', 'Kardeşimin doğma___ iki yıl önce bu eve geldik.', 'sından', 'his + from', 'doğma-sı-ndan.', 'doğma-sı-ndan.', { stem: 'doğma', skill: 'who' }],
  ['fill', 'Benim konuşma___ sonra kimse soru sormadı.', 'mdan', 'my + from', 'konuşma-m-dan.', 'konuşma-m-dan.', { stem: 'konuşma', skill: 'who' }],
  ['tr', 'from tomorrow on', 'اعتبارًا من الغد', 'yarından itibaren', { skill: 'from' }],
  ['tr', 'before the bills arrive (faturalar, gelmek)', 'قبل وصول الفواتير', 'faturaların gelmesinden önce|faturalar gelmeden önce', { skill: 'who' }],
  ['tr', 'After you left the house became quiet. (senin, gitmek)', 'صار البيت هادئًا بعد ذهابك.', 'Senin gitmenden sonra ev sessizleşti.|Senin gitmenden sonra ev sessiz oldu.|Senin gidişinden sonra ev sessizleşti.|Sen gittikten sonra ev sessizleşti.', { skill: 'who' }],
  ['fix', 'Onun geldikten önce çıktım.', 'Onun gelmesinden önce çıktım.|O gelmeden önce çıktım.', 'önce goes with -mA.', '‏önce مع ‎-mA.', { skill: 'who' }],
  ['fix', 'Yarına itibaren çalışıyorum.', 'Yarından itibaren çalışıyorum.', 'itibaren wants -DAn.', '‏itibaren تطلب ‎-DAn.', { skill: 'from' }],
  ['build', 'uçak / kalk- / iki saat / önce / havaalanı / ol- (siz, resmî emir)', 'Uçağın kalkmasından iki saat önce havaalanında olunuz.|Uçağın kalkmasından iki saat önce havaalanında olun.', 'Tell the passengers when to be there.', 'أخبر الركاب متى يكونون هناك.', { skill: 'from' }]
],
dictation: [['Yarından itibaren erken kalkacağım.', 'From tomorrow on I’ll get up early.', 'اعتبارًا من الغد سأستيقظ مبكرًا.'], ['Annemin gelmesinden önce evi topladım.', 'I tidied the flat before my mother came.', 'رتبت البيت قبل مجيء أمي.'], ['Senin gitmenden sonra ev sessizleşti.', 'After you left the house fell quiet.', 'بعد ذهابك هدأ البيت.']],
readMore: [
  ['mc', 'What had the grandmother saved?', [['the days on which she had helped', 'الأيام التي ساعدت فيها'], ['gold', 'الذهب'], ['paper', 'الورق']], 0, '“Verdiği günleri saklamıştı.”', '«Verdiği günleri saklamıştı.» حفظت أيام عطائها.', { plain: true, pr: 'ماذا كانت الجدة قد ادخرت؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', '“Hesap yapıyorum” dedi. Why is that not a lie?', [['He is counting what he gives now', 'يحسب الآن ما يعطيه'], ['He is a banker', 'هو مصرفي'], ['He is looking for gold', 'يبحث عن الذهب']], 0, 'Empty envelopes, a name on each.', 'ظروف فارغة على كل منها اسم.', { plain: true, pr: 'قال \u200e“Hesap yapıyorum”\u200e. لماذا ليست كذبة؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. What was under the pillow, what did the family think of the grandmother, what changed, and what is the uncle doing? Use -mAsIndAn or -ndAn sonra once.', 'أغلق النص. ماذا كان تحت الوسادة، وكيف كانت العائلة ترى الجدة، وماذا تغيّر، وماذا يفعل العم؟ استخدم ‎-mAsIndAn أو ‎-ndAn sonra مرة.'], model: 'Ninenin ölümünden sonra yastığının altından yetmiş iki boş zarf çıktı. Her birinin üstünde yardım ettiği birinin adı yazıyordu. Aile onu yıllarca cimri sanmıştı. Zarfların bulunmasından sonra evdekiler paralarını daha dikkatli harcamaya başladı. En çok altın bekleyen amca ise şimdi gizlice kendi zarflarını hazırlıyor.' },
mission: { title: ['The end of the month', 'نهاية الشهر'], task: ['A friend’s money is always gone by the fifteenth. Give five tips: aloud first, then as a short guide with numbers.', 'مال صديقك ينتهي دائمًا قبل الخامس عشر. أعطِ خمس نصائح: بصوت عالٍ أولًا ثم كدليل قصير مرقّم.'],
  steps: [['When the danger begins: -mAsIndAn sonra', 'متى يبدأ الخطر: ‎-mAsIndAn sonra'], ['Two tips with a number', 'نصيحتان مع رقم'], ['What to do before shopping: -mAdAn önce', 'ماذا تفعل قبل التسوق: ‎-mAdAn önce'], ['A tip against too much saving', 'نصيحة ضد الإفراط في التوفير'], ['A starting point: … itibaren', 'نقطة بداية: ‏… itibaren']],
  model: 'Bir: Paranın yatmasından sonraki ilk akşam dışarı çıkmayın; o akşam herkes kendini zengin sanır. İki: Kirayı ve faturaları ayırdıktan sonra kalanı otuza bölün, çıkan sayıyı kapının içine yazın. Üç: Markete gitmeden önce mutlaka yemek yiyin; aç insan üç kişilik alışveriş yapar. Dört: Buzdolabının en arkasındaki şeyi haftada bir öne alın, israfın adresi orasıdır. Beş: Ayda bir kez bir arkadaşınıza çay ısmarlayın. Hiç harcamayan da yorulur, sonra bir günde hepsini harcar. Bunlara yarından itibaren değil, bu akşamdan itibaren başlayın; çünkü yarın, benim de her ay başladığım gündür.' },
aloud: ['Yarından itibaren erken kalkacağım.', 'Annemin gelmesinden önce evi topladım.', 'Senin gitmenden sonra ev sessizleşti.', 'Yemek yapmaya üşeniyorum.'],
auto: { min: 65, need: [['any', 2, 'önce|sonra|sonraki|itibaren', 'önce, sonra, itibaren', '‏önce, sonra, itibaren'], ['any', 1, 'itibaren', 'itibaren', '‏itibaren: اعتبارًا من']] },
slips: [
  { who: 'ar', bad: 'Önce sen gelmek …', good: 'Senin gelmenden önce …', why: ['“Qabla majīʾika”: the same idea in the opposite order.', '«قبل مجيئك»: الفكرة نفسها بترتيب معكوس.'] },
  { who: 'en', bad: 'Yarından beri başlayacağım. (from tomorrow)', good: 'Yarından itibaren başlayacağım.', why: ['beri is “since”, only for the past.', '‏beri = منذ، للماضي فقط.'] },
  { who: 'all', bad: 'onun geldiğinden önce', good: 'onun gelmesinden önce', why: ['önce goes with -mA, never -DIK.', '‏önce مع ‎-mA لا ‎-DIK.'] },
  { who: 'all', bad: 'gelmesinden önce iki gün', good: 'gelmesinden iki gün önce', why: ['The measure stands before önce.', 'المدة تأتي قبل önce.'] }
],
test: [
  ['mc', 'Çocukların ___ sonra sessizce konuştuk.', ['uyumasından', 'uyuduğundan', 'uyumadan'], 0, 'They sleep, we talk.', 'هم ينامون ونحن نتحدث.', { skill: 'who' }],
  ['mc', 'Bugünden ___ kahveye şeker koymuyorum.', ['itibaren', 'önce', 'kadar'], 0, 'The starting point.', 'نقطة البداية.', { skill: 'from' }],
  ['mc', '“Çıkmadan önce ışığı kapattı.” Who went out?', [['the same person', 'الشخص نفسه'], ['somebody else', 'شخص آخر'], ['nobody', 'لا أحد']], 0, 'No person on the first verb: the same.', 'لا شخص على الفعل الأول: نفسه.', { plain: true, pr: '\u200e“Çıkmadan önce ışığı kapattı.”\u200e مَن خرج؟', skill: 'who' }],
  ['mc', 'Doğru olan: sınavın bitmesinden …', ['yarım saat sonra', 'sonra yarım saat', 'yarım saatten sonra'], 0, 'The measure, then sonra.', 'المدة ثم sonra.', { skill: 'from' }],
  ['fill', 'Senin arama___ önce ben de seni düşünüyordum.', 'ndan', 'your + from', 'arama-n-dan.', 'arama-n-dan.', { stem: 'arama', skill: 'who' }],
  ['fill', '15 Mart’___ itibaren vapurlar geç kalkacak.', 'tan', 'from', 'Mart’tan itibaren.', '‏Mart’tan itibaren.', { stem: 'Mart', sep: '’', skill: 'from' }],
  ['do', 'Join them with -mAsIndAn sonra', 'اربطهما بـ ‎-mAsIndAn sonra', 'Müdür çıktı. Herkes güldü.', 'Müdürün çıkmasından sonra herkes güldü.', 'müdürün çıkması-ndan sonra.', '‏müdürün çıkması-ndan sonra.', { skill: 'who' }],
  ['tr', 'I’ll come for your sake. (sen, hatır)', 'سآتي من أجل خاطرك.', 'Senin hatırın için gelirim.|Hatırın için gelirim.|Senin hatırın için geleceğim.|Hatırın için geleceğim.', { skill: 'from' }],
  ['tr', 'Be there two hours before the plane takes off. (siz, kalkmak, orada)', 'كونوا هناك قبل إقلاع الطائرة بساعتين.', 'Uçağın kalkmasından iki saat önce orada olun.|Uçağın kalkmasından iki saat önce orada olunuz.|Uçak kalkmadan iki saat önce orada olun.', { skill: 'from' }],
  ['fix', 'Bizim taşınmasından sonra kar yağdı.', 'Bizim taşınmamızdan sonra kar yağdı.|Taşınmamızdan sonra kar yağdı.', 'bizim: -mamızdan.', '‏bizim: ‎-mamızdan.', { skill: 'who' }]
],
recall: [['From tomorrow on I’ll get up early.', 'اعتبارًا من الغد سأستيقظ مبكرًا.', 'Yarından itibaren erken kalkacağım.'], ['I tidied the flat before my mother came.', 'رتبت البيت قبل مجيء أمي.', 'Annemin gelmesinden önce evi topladım.'], ['After you left the house fell quiet. (senin)', 'بعد ذهابك هدأ البيت.', 'Senin gitmenden sonra ev sessizleşti.'], ['before the bills arrive', 'قبل وصول الفواتير', 'faturaların gelmesinden önce'], ['I can’t be bothered to cook.', 'أتكاسل عن الطبخ.', 'Yemek yapmaya üşeniyorum.'], ['I’ll come for your sake. (sen)', 'سآتي من أجل خاطرك.', 'Senin hatırın için gelirim.'], ['unnecessary spending', 'إنفاق غير ضروري', 'gereksiz harcama']],
skills: { who: ['the same person or another', 'الشخص نفسه أم غيره'], from: ['itibaren and measures', '‏itibaren والمدد'] }
});
