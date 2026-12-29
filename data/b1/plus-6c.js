/* B1 · 6C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b1-6c', {
tag: 'b1-beri', min: 100, sittings: 3,
can: [['Say since when: “since I came”', 'أن تقول منذ متى: «منذ أتيت»'], ['Say how long it has been', 'أن تقول كم مضى على أمر'], ['Talk to neighbours', 'أن تتحدث مع الجيران'], ['Discuss life in a big city', 'أن تناقش حياة المدينة الكبيرة']],
warm: [
  ['a1-beri', ['mc', 'Pazartesi___ beri hastayım.', ['den', 'dan', 'ye'], 0, 'since Monday: -den.', 'منذ الاثنين: ‎-den.', { no: { 'dan': ['The last vowel is i.', 'آخر حركة هي i.'], 'ye': ['beri wants -DAn.', '‏beri تطلب ‎-DAn.'] } }]],
  ['b1-inca', ['fill', 'Yeni eve taşın___ parti yaptık.', 'ınca', 'when', 'taşın-ınca.', 'taşın-ınca.', { stem: 'taşın' }]],
  ['b1-irmaz', ['tr', 'as soon as I arrive (gelmek)', 'ما إن أصل', 'gelir gelmez']]
],
intro: {
  title: 'Taşınalı bir ay oldu', en: 'It’s been a month since I moved in', ar: 'مضى شهر منذ انتقلت',
  scene: ['Olga meets her upstairs neighbour, Nermin Hanım, for the first time.', 'تلتقي أولغا بجارتها في الطابق الأعلى، السيدة نرمين، للمرة الأولى.'],
  lines: [
    ['Nermin Hanım', 'Hoş geldin kızım! Taşınalı çok oldu mu?', 'Welcome, my dear! Is it long since you moved in?', 'أهلًا بك يا ابنتي! هل مضى وقت طويل منذ انتقلت؟'],
    ['Olga', 'Taşınalı bir ay oldu. Geldiğimden beri sizinle tanışmak istiyorum.', 'It’s been a month. Since I came I’ve been wanting to meet you.', 'مضى شهر. منذ أتيت أريد أن أتعرف إليك.'],
    ['Nermin Hanım', 'Ben de seni merak ediyorum. Sen geldiğinden beri binadan güzel piyano sesi geliyor!', 'I’ve been wondering about you too. Since you came there has been lovely piano music in the building!', 'وأنا أيضًا أتساءل عنك. منذ أتيتِ يُسمع في المبنى صوت بيانو جميل!'],
    ['Olga', 'Rahatsız etmiyorum, değil mi?', 'I’m not disturbing you, am I?', 'لست أزعجك، أليس كذلك؟'],
    ['Nermin Hanım', 'Hayır! Eşim öldüğünden beri ev çok sessizdi. Şimdi her akşam konser var.', 'No! Since my husband died the flat had been very quiet. Now there’s a concert every evening.', 'لا! منذ توفي زوجي كان البيت هادئًا جدًا. والآن هناك حفلة كل مساء.'],
    ['Olga', 'O zaman bir gün piyanoya siz gelin, çay benden!', 'Then come to the piano one day, the tea is on me!', 'إذن تعالي يومًا إلى البيانو، والشاي عليّ!']
  ],
  notice: [
    ['mc', '“Taşınalı bir ay oldu.” When did Olga move in?', [['a month ago', 'قبل شهر'], ['for a month only', 'لشهر واحد فقط'], ['next month', 'الشهر القادم']], 0, 'It has been a month since then.', 'مضى شهر منذ ذلك الحين.', { plain: true, pr: '\u200e“Taşınalı bir ay oldu.”\u200e متى انتقلت أولغا؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Nermin Hanım müzikten rahatsız mı?', ['Hayır, çok mutlu', 'Evet, biraz', 'Hiç duymuyor'], 0, '“Şimdi her akşam konser var.”', '«Şimdi her akşam konser var.»']
  ]
},
rules: [
  { h: ['Since I …: -DIğImdAn beri', 'منذ …: ‎-DIğImdAn beri'],
    p: [['You know pazartesiden beri. With a verb: gel + diğ + im + den beri, since I came. The person sits in the middle: -diğim-, -diğin-, -diği(n)-, -diğimiz-, -diğiniz-, -dikleri(n)-.', 'تعرف pazartesiden beri. ومع فعل: ‏gel + diğ + im + den beri منذ أتيت. والشخص في الوسط: ‎-diğim-, -diğin-, -diği(n)-, -diğimiz-, -diğiniz-, -dikleri(n)-.'], ['The vowel follows harmony, d becomes t after f s t k ç ş h p: taşındığımdan, gittiğimden, okuduğumdan.', 'الحركة تتبع التوافق، و d تصبح t بعد f s t k ç ş h p: ‏taşındığımdan, gittiğimden, okuduğumdan.']],
    parts: [[[['gel', 's', 'come', 'يأتي'], ['diğ', 'n', '-ing (past)', 'ما أتيت'], ['im', 'o', 'my', 'ـي'], ['den', 'c', 'from', 'من'], [' beri', 'n', 'since', 'منذ']], 'since I came', 'منذ أتيت']],
    table: { head: ['Who', '… beri'], rows: [['ben', 'geldiğimden'], ['sen', 'geldiğinden'], ['o', 'geldiğinden'], ['biz', 'geldiğimizden'], ['siz', 'geldiğinizden'], ['onlar', 'geldiklerinden']] },
    check: [['mc', 'Biz bu şehre ___ beri mutluyuz.', ['geldiğimizden', 'geldiğimden', 'geldikten'], 0, 'biz: -diğimiz-den.', 'مع biz: ‏‎-diğimiz-den.', { skill: 'since', no: { 'geldiğimden': ['mutluyuz: we.', '‏mutluyuz: نحن.'], 'geldikten': ['That goes with sonra.', 'هذه مع sonra.'] } }]] },
  { h: ['The main verb: now, or “not since”', 'الفعل الرئيسي: الآن، أو «لم … منذ»'],
    p: [['It still goes on: -Iyor or -(y)Im. Geldiğimden beri çalışıyorum. It has not happened: -mAdI. Geldiğimden beri onu görmedim. Not a single finished action: ✗ Geldiğimden beri çalıştım (once).', 'ما زال مستمرًا: ‎-Iyor أو ‎-(y)Im. ‏Geldiğimden beri çalışıyorum.‎ ولم يحدث: ‎-mAdI. ‏Geldiğimden beri onu görmedim.‎ وليس فعلًا واحدًا منتهيًا.']],
    check: [['mc', 'Türkiye’ye geldiğimden beri her gün çay ___.', ['içiyorum', 'içtim', 'içeceğim'], 0, 'Every day, until now.', 'كل يوم حتى الآن.', { skill: 'since', no: { 'içtim': ['beri runs up to today: -iyorum.', '‏beri تمتد إلى اليوم: ‎-iyorum.'], 'içeceğim': ['beri looks back.', '‏beri تنظر إلى الماضي.'] } }]] },
  { h: ['How long it has been: -(y)AlI … oldu', 'كم مضى: ‎-(y)AlI … oldu'],
    p: [['Verb + -(y)alı / -(y)eli, no person: Buraya geleli iki yıl oldu, it’s been two years since I came here. Name another person: Sen gideli … oldu. Question: Taşınalı ne kadar oldu?', 'الفعل + ‎-(y)alı / -(y)eli بلا شخص: ‏Buraya geleli iki yıl oldu مضت سنتان منذ أتيت. واذكر الشخص الآخر: ‏Sen gideli … oldu.‎ والسؤال: ‏Taşınalı ne kadar oldu?']],
    build: { ends: ['alı', 'eli', 'yalı', 'yeli'], words: [['gel', 'eli'], ['tanış', 'alı'], ['başla', 'yalı'], ['evlen', 'eli'], ['ye', 'yeli'], ['mezun ol', 'alı']] },
    check: [['mc', 'Biz ___ on yıl oldu.', ['evleneli', 'evlendiğimizden', 'evlenince'], 0, '-(y)eli … oldu.', '‏‎-(y)eli … oldu.', { skill: 'long', no: { 'evlendiğimizden': ['Then beri must follow.', 'عندها يجب أن تتبعها beri.'], 'evlenince': ['That is “when we married”.', 'هذه «عندما تزوجنا».'] } }]] },
  { h: ['geldim geleli', 'مع تكرار الفعل: ‏geldim geleli'],
    p: [['Everyday speech doubles the verb: Bu şehre geldim geleli kar yağmadı, ever since I came to this city it hasn’t snowed. Here the past form carries the person: geldim, geldin, geldi.', 'الكلام اليومي يكرر الفعل: ‏Bu şehre geldim geleli kar yağmadı لم تثلج منذ أتيت إلى هذه المدينة. وهنا يحمل الماضي الشخص: ‏geldim, geldin, geldi.']],
    check: [['mc', 'Onu ___ hiç değişmedi.', ['tanıdım tanıyalı', 'tanırım tanıyalı', 'tanıyalı tanıdım'], 0, 'Past first, then -(y)alı.', 'الماضي أولًا ثم ‎-(y)alı.', { skill: 'long', no: { 'tanırım tanıyalı': ['The first part is a past form.', 'الجزء الأول ماضٍ.'], 'tanıyalı tanıdım': ['The other way round.', 'العكس هو الصحيح.'] } }]] },
  { h: ['Three ways to say “since / for”', 'ثلاث طرق لـ «منذ»'],
    p: [['iki yıldır (for two years) · 2023’ten beri (since a date) · geldiğimden beri (since an event).', '‏iki yıldır (منذ سنتين، مدة) · ‏2023’ten beri (منذ تاريخ) · ‏geldiğimden beri (منذ حدث).']],
    pair: [['Üç yıldır burada yaşıyorum.', 'I’ve lived here for three years.', 'أعيش هنا منذ ثلاث سنوات.'], ['Evlendiğimden beri burada yaşıyorum.', 'I’ve lived here since I got married.', 'أعيش هنا منذ تزوجت.']],
    check: [['mc', 'Üç ay___ Türkçe öğreniyorum.', ['dır', 'dan', 'dığından beri'], 0, 'A length of time: -dır. Üç aydan beri is right too.', 'مدة زمنية: ‎-dır. و ‏Üç aydan beri‎ صحيحة أيضًا.', { skill: 'since', no: { 'dan': ['-dan needs beri after it: üç aydan beri.', '‎-dan تحتاج beri بعدها: ‏üç aydan beri.'], 'dığından beri': ['ay is not a verb.', '‏ay ليست فعلًا.'] } }]] }
],
graded: [
  { h: ['1. Since', '1. منذ'], ex: [['Geldiğimden beri her gün çay içiyorum.', 'I’ve drunk tea every day since I came.', 'أشرب الشاي كل يوم منذ أتيت.'], ['Seni tanıdığımdan beri daha çok gülüyorum.', 'I’ve laughed more since I met you.', 'أضحك أكثر منذ عرفتك.'], ['Mezun olalı iki yıl oldu.', 'It’s been two years since I graduated.', 'مضت سنتان منذ تخرجت.']] },
  { h: ['2. Not since', '2. لم … منذ'], ex: [['Taşındığından beri bizi aramadı.', 'He hasn’t called us since he moved.', 'لم يتصل بنا منذ انتقل.'], ['Sen gittiğinden beri kimse gülmüyor.', 'Nobody has laughed since you left.', 'لا أحد يضحك منذ ذهبت.']] },
  { h: ['3. Questions', '3. أسئلة'], ex: [['Buraya geleli ne kadar oldu?', 'How long is it since you came here?', 'كم مضى منذ أتيت إلى هنا؟'], ['Başladığından beri ne öğrendin?', 'What have you learnt since you started?', 'ماذا تعلمت منذ بدأت؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Sigarayı bıraktın mı?', 'Have you given up smoking?', 'هل تركت التدخين؟'], ['— Evet, bırakalı üç ay oldu.', 'Yes, it’s been three months.', 'نعم، مضت ثلاثة أشهر.'], ['— Harika! Bıraktığından beri nasılsın?', 'Great! How have you been since you gave it up?', 'رائع! كيف حالك منذ تركته؟'], ['— Çok iyiyim, ama bıraktığımdan beri hep yemek yiyorum!', 'Very well, but I’ve been eating all the time since!', 'بخير جدًا، لكنني آكل طوال الوقت منذ تركته!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Bu mahalleye taşındığımızdan beri çocuklarım sokakta oynuyor ve herkesi tanıyor.', 'Since we moved to this neighbourhood my children play in the street and know everybody.', 'منذ انتقلنا إلى هذا الحي يلعب أطفالي في الشارع ويعرفون الجميع.'], ['Emekli olalı beş yıl oldu ama hâlâ her sabah altıda uyanıyorum.', 'It’s been five years since I retired, but I still wake up at six every morning.', 'مضت خمس سنوات منذ تقاعدت لكنني ما زلت أستيقظ في السادسة كل صباح.']] }
],
later: ['geldiğim gün, the day (when) I came: the same -DIK without beri describes a noun. That is a big topic of B2, unit 4.', '‏geldiğim gün اليوم الذي أتيت فيه: ‏‎-DIK نفسها بلا beri تصف اسمًا. وهذا موضوع كبير في B2، الوحدة 4.', [['gel', 's', 'come', 'يأتي'], ['diğ', 'n', 'that', 'الذي'], ['im', 'o', 'I', 'أنا'], [' gün', 's', 'day', 'يوم']]],
coreNote: ['Words for neighbours and guests.', 'كلمات للجيران والضيوف.'],
core: [
  { h: ['Neighbours and guests', 'الجيران والضيوف'], w: [['zahmet', [['zahmet oldu', 'it was a trouble (for you)', 'أتعبناك']], [['zahmet etmek', 'to take the trouble', 'يتكلف العناء']]], ['mangal', [['mangalda', 'on the barbecue', 'على الشواء']], [['mangal yapmak', 'to have a barbecue', 'يشوي']]], ['eli boş gitmek', [['elim boş', 'I’m empty-handed', 'يداي فارغتان']], [['misafirliğe eli boş gitmemek', 'not to visit empty-handed', 'ألا يزور خالي اليدين']]], ['hoş karşılamak', [['hoş karşıladılar', 'they welcomed it', 'رحبوا به']], [['yeni komşuyu hoş karşılamak', 'to welcome the new neighbour', 'الترحيب بالجار الجديد']]], ['görenek', [['gelenek ve görenekler', 'customs and traditions', 'العادات والتقاليد']], [['eski bir görenek', 'an old custom', 'عادة قديمة']]]] },
  { h: ['City and society', 'المدينة والمجتمع'], w: [['nadir', [['nadiren', 'rarely', 'نادرًا']], [['nadir bir kuş', 'a rare bird', 'طائر نادر']]], ['çarpıcı', [['çarpıcıydı', 'it was striking', 'كان لافتًا']], [['çarpıcı bir örnek', 'a striking example', 'مثال لافت']]], ['vefa', [['vefalı', 'loyal', 'وفيّ']], [['vefalı bir dost', 'a loyal friend', 'صديق وفي']]], ['yoğunlaşmak', [['yoğunlaştı', 'it became heavier', 'اشتد']], [['trafik yoğunlaşıyor', 'traffic is getting heavier', 'الازدحام يشتد']]], ['inkâr etmek', [['inkâr etmedi', 'he didn’t deny it', 'لم ينكر']], [['hatasını inkâr etmek', 'to deny one’s mistake', 'ينكر خطأه']]]] }
],
extra: [['-DIğIndAn beri', 'since', 'منذ'], ['ne kadar oldu?', 'how long has it been?', 'كم مضى؟'], ['karşı komşu', 'neighbour opposite', 'الجار المقابل'], ['rahatsız etmek', 'to disturb', 'يزعج'], ['yalnızlık', 'loneliness', 'الوحدة'], ['mahalle', 'neighbourhood', 'حي'], ['emekli olmak', 'to retire', 'يتقاعد'], ['güle güle oturun', 'said to people in a new home', 'تُقال لأصحاب البيت الجديد']],
guided: [
  ['match', [['geldiğimden beri', 'since I came · منذ أتيت'], ['geldiğinden beri', 'since you came · منذ أتيتَ'], ['geldiklerinden beri', 'since they came · منذ أتوا'], ['geleli bir yıl oldu', 'it’s been a year since · مضت سنة منذ'], ['gelince', 'when he came · عندما أتى']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['fill', 'Onu gördüğüm___ beri düşünüyorum.', 'den', 'from', 'gördüğüm: ü → e.', 'gördüğüm: حركة ü ← ‏e.', { stem: 'gördüğüm', skill: 'since', hint: ['Which case does beri want?', 'أي حالة تطلب beri؟'], see: ['Geldiğimden beri her gün çay içiyorum.', 'I’ve drunk tea every day since I came.', 'أشرب الشاي كل يوم منذ أتيت.'] }],
  ['mc', 'Siz bu işe ___ beri çok yorgunsunuz.', ['başladığınızdan', 'başladığından', 'başlayalı'], 0, 'siz: -dığınız-dan.', 'مع siz: ‏‎-dığınız-dan.', { skill: 'since', hint: ['Look at the last word: which person?', 'انظر إلى الكلمة الأخيرة: أي شخص؟'], no: { 'başladığından': ['That is sen or o.', 'هذه sen أو o.'], 'başlayalı': ['It stands without beri.', 'تأتي بلا beri.'] } }],
  ['suf', 'Seni göre___ iki ay oldu.', 'li', ['li', 'lı', 'lü', 'den beri'], 'göreli.', '‏göreli.', { stem: 'göre', skill: 'long', hint: ['“It has been two months since …”', '«مضى شهران منذ …»'], no: { 'den beri': ['With … oldu use -(y)eli.', 'مع … oldu نستخدم ‎-(y)eli.'] } }],
  ['order', 'Türkçeye başladığımdan beri her gün kelime ezberliyorum.', 'I’ve learnt words by heart every day since I started Turkish.', 'أحفظ كلمات كل يوم منذ بدأت التركية.', { hint: ['Start with the event, end with the verb.', 'ابدأ بالحدث واختم بالفعل.'] }],
  ['mc', 'O mektubu aldığından beri hiç ___.', ['konuşmuyor', 'konuştu', 'konuşacak'], 0, 'until today.', 'حتى اليوم.', { skill: 'since', hint: ['Is it still so today?', 'هل ما زال كذلك اليوم؟'], no: { 'konuştu': ['hiç needs a negative, beri runs until now.', '‏hiç تحتاج نفيًا، و beri تمتد إلى الآن.'], 'konuşacak': ['beri looks back.', '‏beri تنظر إلى الماضي.'] } }],
  ['fill', 'Annem emekli ol___ üç yıl oldu.', 'alı', 'it’s been … since', 'ol-alı.', 'ol-alı.', { stem: 'ol', skill: 'long', hint: ['o in the verb: which half, -alı or -eli?', 'في الفعل o: أيهما ‎-alı أم ‎-eli؟'] }],
  ['mc', 'Komşun yeni taşındı. Kapısını çalıyorsun. Ne dersin?', ['Hoş geldiniz! Bir şeye ihtiyacınız olursa buradayım.', 'Çok gürültü yaptınız!', 'Ne zaman taşınıyorsunuz?'], 0, 'Welcome and offer help.', 'رحّب واعرض المساعدة.', { skill: 'long', hint: ['The first sentence decides about years.', 'الجملة الأولى تحسم سنوات.'], no: { 'Çok gürültü yaptınız!': ['Not a good beginning.', 'ليست بداية جيدة.'], 'Ne zaman taşınıyorsunuz?': ['They have just moved in!', 'لقد انتقلوا للتو!'] } }]
],
practice: [
  ['do', 'Say it with … beri (ben)', 'قلها بـ … beri', 'Spora başladım. O günden beri iyi uyuyorum.', 'Spora başladığımdan beri iyi uyuyorum.|Ben spora başladığımdan beri iyi uyuyorum.', 'başla-dığ-ım-dan beri.', 'başla-dığ-ım-dan beri.', { skill: 'since' }],
  ['do', 'Say it with -(y)AlI … oldu', 'قلها بـ ‎-(y)AlI … oldu', 'Üç yıl önce evlendik.', 'Evleneli üç yıl oldu.|Biz evleneli üç yıl oldu.', 'evlen-eli üç yıl oldu.', 'evlen-eli üç yıl oldu.', { skill: 'long' }],
  ['do', 'Say it with … beri (onlar)', 'قلها بـ … beri', 'Tatilden döndüler. O günden beri çok mutlular.', 'Tatilden döndüklerinden beri çok mutlular.|Onlar tatilden döndüklerinden beri çok mutlular.', 'dön-dük-leri-n-den beri.', 'dön-dük-leri-n-den beri.', { skill: 'since' }],
  ['fill', 'Bu kitabı oku___ beri farklı düşünüyorum. (ben)', 'duğumdan', 'since I read', 'oku-duğ-um-dan.', 'oku-duğ-um-dan.', { stem: 'oku', skill: 'since' }],
  ['fill', 'Sınava hazırlan___ iki hafta oldu.', 'alı', 'it’s been … since', 'hazırlan-alı.', 'hazırlan-alı.', { stem: 'hazırlan', skill: 'long' }],
  ['tr', 'since you called (sen)', 'منذ اتصلت', 'aradığından beri|sen aradığından beri|beni aradığından beri|sen beni aradığından beri', { skill: 'since' }],
  ['tr', 'How long is it since you came?', 'كم مضى منذ أتيت؟', 'Geleli ne kadar oldu?|Buraya geleli ne kadar oldu?|Sen geleli ne kadar oldu?', { skill: 'long' }],
  ['tr', 'I haven’t seen him since we moved.', 'لم أره منذ انتقلنا.', 'Taşındığımızdan beri onu görmedim.|Biz taşındığımızdan beri onu görmedim.|Taşındığımızdan beri onu hiç görmedim.|Biz taşınalı onu görmedim.', { skill: 'since' }],
  ['fix', 'İşe başladım beri erken kalkıyorum.', 'İşe başladığımdan beri erken kalkıyorum.|İşe başlayalı erken kalkıyorum.', 'başladığımdan beri.', '‏başladığımdan beri.', { skill: 'since' }],
  ['fix', 'Tanışalı beri beş yıl oldu.', 'Tanışalı beş yıl oldu.', 'With … oldu there is no beri.', 'مع … oldu لا تأتي beri.', { skill: 'long' }],
  ['build', 'Ali / yeni telefon / al- / biz- / hiç / konuş- (−, şimdiki zaman, beri)', 'Ali yeni telefon aldığından beri bizimle hiç konuşmuyor.|Ali yeni telefonu aldığından beri bizimle hiç konuşmuyor.|Ali yeni bir telefon aldığından beri bizimle hiç konuşmuyor.', 'His new phone has changed him.', 'هاتفه الجديد غيّره.', { skill: 'since' }]
],
dictation: [['Geldiğimden beri mutluyum.', 'I’ve been happy since I came.', 'أنا سعيد منذ أتيت.'], ['Taşınalı bir yıl oldu.', 'It’s been a year since I moved in.', 'مضت سنة منذ انتقلت.'], ['Seni tanıdığımdan beri gülüyorum.', 'I’ve been laughing since I met you.', 'أضحك منذ عرفتك.']],
readMore: [
  ['mc', 'What does the writer regret about the first six years?', [['Seeing but not stopping', 'أنه كان يرى ولا يتوقف'], ['Buying newspapers', 'شراء الصحف'], ['Moving to the city', 'الانتقال إلى المدينة']], 0, '“Görüyorum ama durmuyorum.”', '«Görüyorum ama durmuyorum.»', { plain: true, pr: 'على ماذا يندم الكاتب في السنوات الست الأولى؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', '“Bu akşam güzel bir akşam.” What does the last sentence ask you to do?', [['Knock on a neighbour’s door', 'أن تطرق باب جار'], ['Go to bed early', 'أن تنام مبكرًا'], ['Read the paper', 'أن تقرأ الصحيفة']], 0, 'It is an invitation to the reader.', 'هي دعوة للقارئ.', { plain: true, pr: '\u200e“Bu akşam güzel bir akşam.”\u200e ماذا تطلب منك الجملة الأخيرة؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Tell in five sentences what happened at door 7, with one … beri.', 'أغلق النص. احكِ في خمس جمل ما حدث عند الباب 7 مع … beri مرة واحدة.'], model: 'Deniz bu binaya taşındığından beri 7 numarayı tanımıyordu. Bir gün kapıda dört gazete gördü ve merak etti. Kapıyı çalınca Cevat Bey’le tanıştı. Yaşlı adam ayağını burkmuş, evde yalnızdı. O salıdan beri komşular her perşembe birlikte çay içiyor.' },
mission: { title: ['The door opposite', 'الباب المقابل'], task: ['Introduce yourself to a neighbour, or act it out. Then write a short note for the noticeboard of your building.', 'عرّف جارًا بنفسك أو مثّل ذلك. ثم اكتب ملاحظة قصيرة للوحة إعلانات مبناك.'],
  steps: [['Who you are and which flat', 'من أنت وأي شقة'], ['How long it has been: -(y)AlI … oldu', 'كم مضى: ‎-(y)AlI … oldu'], ['What has been good since then: … beri', 'ما الجيد منذ ذلك الحين: ‏… beri'], ['An idea for everybody', 'فكرة للجميع'], ['Day, time, place', 'اليوم والساعة والمكان']],
  model: 'Merhaba komşular! Ben 12 numaradan Omar. Bu binaya taşınalı sekiz ay oldu. Geldiğimden beri herkes asansörde bana gülümsüyor, çok teşekkür ederim. Ama çoğunuzun adını hâlâ bilmiyorum. Bir fikrim var: Cumartesi günü saat dörtte bahçede birlikte çay içelim. Ben annemin tarifiyle tatlı yapacağım. Elinizde bir şey varsa getirin, yoksa sadece gelin. Görüşmek üzere!' },
aloud: ['Geldiğimden beri her gün çay içiyorum.', 'Taşınalı bir yıl oldu.', 'Buraya geleli ne kadar oldu?', 'Bir şeye ihtiyacınız olursa buradayım.'],
auto: { min: 50, need: [['any', 1, 'beri', 'beri', 'beri'], ['any', 1, 'alı|eli', '-(y)AlI', '‎-(y)AlI']] },
slips: [
  { who: 'ar', bad: 'Beri geldim …', good: 'Geldiğimden beri …', why: ['“Mundhu” comes first in Arabic, beri last in Turkish.', '«منذ» تأتي أولًا في العربية، و beri تأتي أخيرًا في التركية.'] },
  { who: 'en', bad: 'Geldiğimden beri çok çalıştım. (still)', good: 'Geldiğimden beri çok çalışıyorum.', why: ['“I have worked” still goes on: -ıyor.', 'ما زال مستمرًا: ‎-ıyor.'] },
  { who: 'all', bad: 'geldiğimiz beri', good: 'geldiğimizden beri', why: ['beri always wants -DAn.', '‏beri تطلب دائمًا ‎-DAn.'] },
  { who: 'all', bad: 'geldikten beri', good: 'geldiğimden beri', why: ['-dikten goes with sonra.', '‎-dikten تأتي مع sonra.'] }
],
test: [
  ['mc', 'Ben araba ___ beri otobüse binmedim.', ['aldığımdan', 'aldıktan', 'alınca'], 0, 'al-dığ-ım-dan.', 'al-dığ-ım-dan.', { skill: 'since' }],
  ['suf', 'Okula başla___ dört yıl oldu.', 'yalı', ['yalı', 'yeli', 'alı', 'dan'], 'başla ends in a: y + alı.', 'تنتهي başla بـ a: ‏y + alı.', { stem: 'başla', skill: 'long', no: { 'dan': ['That is a case for nouns.', 'هذه حالة للأسماء.'] } }],
  ['mc', 'Çocuklar tatile ___ beri ev çok sessiz.', ['gittiklerinden', 'gittiğimizden', 'gitmeden'], 0, 'onlar: -tikleri-n-den.', 'مع onlar: ‏‎-tikleri-n-den.', { skill: 'since' }],
  ['mc', 'Beş gün___ yağmur yağıyor.', ['dür', 'den', 'lük'], 0, 'A length of time: -dür. Beş günden beri is right too.', 'مدة زمنية: ‎-dür. و ‏Beş günden beri‎ صحيحة أيضًا.', { skill: 'since', no: { 'den': ['-den needs beri after it: beş günden beri.', '‎-den تحتاج beri بعدها: ‏beş günden beri.'] } }],
  ['fill', 'Ayşe’yle tanıştığım___ beri hiç sıkılmadım.', 'dan', 'from', 'tanıştığım: ı → a.', 'tanıştığım: حركة ı ← ‏a.', { stem: 'tanıştığım', skill: 'since' }],
  ['do', 'Say it with -(y)AlI … oldu', 'قلها بـ ‎-(y)AlI … oldu', 'Altı ay önce işe başladım.', 'İşe başlayalı altı ay oldu.|Ben işe başlayalı altı ay oldu.', 'başla-yalı.', 'başla-yalı.', { skill: 'long' }],
  ['tr', 'It’s been a week since we talked.', 'مضى أسبوع منذ تحدثنا.', 'Konuşalı bir hafta oldu.|Biz konuşalı bir hafta oldu.|Görüşeli bir hafta oldu.', { skill: 'long' }],
  ['tr', 'I’ve been very tired since I started work.', 'أنا متعب جدًا منذ بدأت العمل.', 'İşe başladığımdan beri çok yorgunum.|Çalışmaya başladığımdan beri çok yorgunum.', { skill: 'since' }],
  ['fix', 'Sen geldiğin beri her şey güzel.', 'Sen geldiğinden beri her şey güzel.', 'geldiğin-den beri.', '‏geldiğin-den beri.', { skill: 'since' }],
  ['fix', 'Mezun olunca iki yıl oldu.', 'Mezun olalı iki yıl oldu.', '-(y)alı … oldu.', '‏‎-(y)alı … oldu.', { skill: 'long' }]
],
recall: [['since I came', 'منذ أتيت', 'geldiğimden beri'], ['It’s been a year since I moved in.', 'مضت سنة منذ انتقلت.', 'Taşınalı bir yıl oldu.'], ['How long is it since you came here?', 'كم مضى منذ أتيت إلى هنا؟', 'Buraya geleli ne kadar oldu?'], ['He hasn’t called us since he moved.', 'لم يتصل بنا منذ انتقل.', 'Taşındığından beri bizi aramadı.'], ['since we met', 'منذ تعارفنا', 'tanıştığımızdan beri'], ['If you need anything, I’m here. (siz)', 'إن احتجتم إلى شيء فأنا هنا.', 'Bir şeye ihtiyacınız olursa buradayım.'], ['a loyal friend', 'صديق وفي', 'vefalı bir dost']],
skills: { since: ['since: … beri', 'منذ: ‏… beri'], long: ['how long it has been', 'كم مضى'] }
});
