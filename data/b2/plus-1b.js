/* B2 · 1B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b2-1b', {
tag: 'b2-dikca', min: 100, sittings: 3,
can: [['Say “the more …, the more …”', 'أن تقول «كلما … كلما …»'], ['Say “as long as” and “unless”', 'أن تقول «ما دام» و«ما لم»'], ['Weigh benefits and harm', 'أن توازن بين الفوائد والأضرار'], ['Suggest rules for a place', 'أن تقترح قواعد لمكان']],
warm: [
  ['b1-beri', ['fill', 'Buraya geldiğ___ beri mutluyum. (ben)', 'imden', 'since I came', 'geldiğ-im-den.', 'geldiğ-im-den.', { skill: 'form' }]],
  ['b1-inca', ['do', 'Join them with -(y)IncA', 'اربطهما بـ ‎-(y)IncA', 'Yaz geldi. Köye gittik.', 'Yaz gelince köye gittik.', 'gel-ince.', 'gel-ince.']],
  ['b2-donuslu', ['mc', 'Çok yürüdük, ___.', ['yorulduk', 'yorduk', 'yorgunuz mu'], 0, 'We got tired.', 'تعبنا.', { no: { 'yorduk': ['Whom did you tire?', 'مَن أتعبتم؟'], 'yorgunuz mu': ['Not a question.', 'ليست سؤالًا.'] } }]]
],
intro: {
  title: 'Tanıdıkça seviyorum', en: 'The more I know it the more I like it', ar: 'كلما عرفتها أحببتها',
  scene: ['Olga has been working in a small guest house for three weeks. A guest wants to know how it is.', 'تعمل أولغا منذ ثلاثة أسابيع في نُزل صغير. يريد أحد الضيوف أن يعرف رأيها.'],
  lines: [
    ['Misafir', 'Küçük bir köyde yaşamak zor değil mi?', 'Isn’t it hard to live in a small village?', 'أليس العيش في قرية صغيرة صعبًا؟'],
    ['Olga', 'İlk hafta zordu. Ama köyü tanıdıkça daha çok seviyorum.', 'The first week was hard. But the more I get to know the village the more I like it.', 'كان الأسبوع الأول صعبًا. لكن كلما عرفت القرية أحببتها أكثر.'],
    ['Misafir', 'Çok misafir geliyor mu?', 'Do many guests come?', 'هل يأتي ضيوف كثيرون؟'],
    ['Olga', 'Evet, havalar ısındıkça telefon susmuyor!', 'Yes, the warmer it gets the more the phone rings!', 'نعم، كلما دفئ الجو لم يهدأ الهاتف!'],
    ['Misafir', 'Daha ne kadar kalacaksın?', 'How much longer will you stay?', 'كم ستبقين بعد؟'],
    ['Olga', 'Beni istedikleri sürece buradayım.', 'I’m here as long as they want me.', 'أنا هنا ما داموا يريدونني.']
  ],
  notice: [
    ['mc', '“Köyü tanıdıkça daha çok seviyorum.” What happens?', [['Two things grow together', 'أمران يزدادان معًا'], ['One thing ends', 'أمر ينتهي'], ['Nothing changes', 'لا شيء يتغير']], 0, 'knowing ↑, liking ↑.', 'المعرفة ↑ والمحبة ↑.', { plain: true, pr: '\u200e“Köyü tanıdıkça daha çok seviyorum.”\u200e ماذا يحدث؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Olga ne zaman gidecek?', ['Artık onu istemezlerse', 'Üç hafta sonra', 'Yarın'], 0, '“Beni istedikleri sürece buradayım.”', '«Beni istedikleri sürece buradayım.»']
  ]
},
rules: [
  { h: ['The more … the more: -DIkçA', 'كلما: ‎-DIkçA'],
    p: [['Verb + -dıkça / -dikçe / -dukça / -dükçe, with t after f s t k ç ş h p: okudukça, konuştukça. No person: Yaşadıkça öğreniyorum / öğreniyoruz.', 'الفعل + ‎-dıkça / -dikçe / -dukça / -dükçe، ومع t بعد f s t k ç ş h p: ‏okudukça, konuştukça.‎ بلا شخص: ‏Yaşadıkça öğreniyorum / öğreniyoruz.']],
    parts: [[[['oku', 's', 'read', 'يقرأ'], ['dukça', 'n', 'the more', 'كلما']], 'the more one reads', 'كلما قرأ']],
    build: { ends: ['dıkça', 'dikçe', 'dukça', 'dükçe', 'tıkça', 'tikçe', 'tukça', 'tükçe'], words: [['yaşa', 'dıkça'], ['konuş', 'tukça'], ['büyü', 'dükçe'], ['iç', 'tikçe'], ['oku', 'dukça'], ['yap', 'tıkça']] },
    check: [['mc', 'Pratik ___ hızlanırsın.', ['yaptıkça', 'yaptığın', 'yapınca bile'], 0, 'practice ↑, speed ↑.', 'التدريب ↑ والسرعة ↑.', { skill: 'more', no: { 'yaptığın': ['The ending -ça is missing.', 'تنقص ‎-ça.'], 'yapınca bile': ['bile does not belong here.', 'لا مكان لـ bile هنا.'] } }]] },
  { h: ['Two frozen words', 'كلمتان ثابتتان'],
    p: [['gittikçe (also: git gide), more and more: Hava gittikçe soğuyor. oldukça, rather, quite: Sınav oldukça zordu. They no longer have to do with going and being.', '‏gittikçe (أو git gide) أكثر فأكثر: ‏Hava gittikçe soğuyor.‎ ‏oldukça إلى حد ما، جدًا: ‏Sınav oldukça zordu.‎ ولم تعودا مرتبطتين بالذهاب والكون.']],
    check: [['mc', 'Bu lokanta ___ pahalı ama yemekleri harika.', ['oldukça', 'gittikçe', 'olunca'], 0, 'rather expensive.', 'غالٍ إلى حد ما.', { skill: 'more', no: { 'gittikçe': ['gittikçe wants a change: pahalılaşıyor.', '‏gittikçe تحتاج تغيّرًا: ‏pahalılaşıyor.'], 'olunca': ['That is “when it is”.', 'هذه «عندما يكون».'] } }]] },
  { h: ['As long as: -DIğI sürece', 'ما دام: ‎-DIğI sürece'],
    p: [['You know -diğim from geldiğimden beri. With sürece: burada olduğum sürece, as long as I’m here; sen istediğin sürece, as long as you want. Here the person is needed.', 'تعرف ‎-diğim من geldiğimden beri. ومع sürece: ‏burada olduğum sürece ما دمت هنا؛ ‏sen istediğin sürece ما دمت تريد. وهنا الشخص ضروري.']],
    table: { head: ['Who', '+', '−'], rows: [['ben', 'kaldığım sürece', 'kalmadığım sürece'], ['sen', 'kaldığın sürece', 'kalmadığın sürece'], ['o', 'kaldığı sürece', 'kalmadığı sürece'], ['biz', 'kaldığımız sürece', 'kalmadığımız sürece'], ['siz', 'kaldığınız sürece', 'kalmadığınız sürece'], ['onlar', 'kaldıkları sürece', 'kalmadıkları sürece']] },
    check: [['b2-surece', ['mc', 'Siz yanımda ___ sürece korkmam.', ['olduğunuz', 'olduğun', 'oldukça'], 0, 'siz: -duğunuz.', 'مع siz: ‏‎-duğunuz.', { skill: 'long', no: { 'olduğun': ['That is sen.', 'هذه sen.'], 'oldukça': ['That is “rather”.', 'هذه «إلى حد ما».'] } }]]] },
  { h: ['Unless: -mAdIğI sürece', 'ما لم: ‎-mAdIğI sürece'],
    p: [['With “not” it becomes a condition: Çalışmadığın sürece başaramazsın, unless you work you won’t succeed. Both halves are often negative.', 'مع النفي تصبح شرطًا: ‏Çalışmadığın sürece başaramazsın لن تنجح ما لم تجتهد. وغالبًا يكون النصفان منفيين.']],
    check: [['b2-surece', ['mc', 'Özür ___ sürece onunla konuşmam.', ['dilemediği', 'dilediği', 'dilemediğim'], 0, 'unless he apologises.', 'ما لم يعتذر.', { skill: 'long', no: { 'dilediği': ['Then his apology is the problem.', 'عندها يكون اعتذاره هو المشكلة.'], 'dilemediğim': ['Then you must apologise.', 'عندها أنت من عليه الاعتذار.'] } }]]] },
  { h: ['Which one?', 'أيهما؟'],
    p: [['Does something grow? -DIkçA. Does something stay the same during a time? -DIğI sürece. Is it only one moment? -(y)IncA.', 'هل يزداد شيء؟ ‎-DIkçA. هل يبقى شيء كما هو طوال مدة؟ ‎-DIğI sürece. هل هي لحظة واحدة؟ ‎-(y)IncA.']],
    pair: [['Konuştukça açılıyor.', 'The more he talks the more he opens up.', 'كلما تكلم انفتح.'], ['Konuştuğu sürece kimse uyumaz.', 'As long as he is talking nobody sleeps.', 'ما دام يتكلم لا ينام أحد.']],
    check: [['b2-surece', ['mc', 'Hava açık ___ yıldızları görebiliriz.', ['olduğu sürece', 'oldukça', 'olmadan'], 0, 'for all that time.', 'طوال ذلك الوقت.', { skill: 'long', no: { 'oldukça': ['As one word it means “rather”.', 'ككلمة واحدة تعني «إلى حد ما».'], 'olmadan': ['That is “without being”.', 'هذه «دون أن يكون».'] } }]]] }
],
graded: [
  { h: ['1. The more …', '1. كلما …'], ex: [['Yaşadıkça öğreniyoruz.', 'The longer we live the more we learn.', 'كلما عشنا تعلمنا.'], ['Hava gittikçe soğuyor.', 'The weather is getting colder and colder.', 'يزداد الجو برودة.'], ['Şehir büyüdükçe trafik artıyor.', 'As the city grows the traffic increases.', 'كلما كبرت المدينة زاد الازدحام.']] },
  { h: ['2. As long as, unless', '2. ما دام، ما لم'], ex: [['Burada kaldığınız sürece misafirimizsiniz.', 'You are our guests as long as you stay here.', 'أنتم ضيوفنا ما دمتم هنا.'], ['Sen istemediğin sürece kimse bilmeyecek.', 'Nobody will know unless you want it.', 'لن يعرف أحد ما لم ترد.']] },
  { h: ['3. Questions', '3. أسئلة'], ex: [['Büyüdükçe daha mı akıllı oluyoruz?', 'Do we get wiser as we grow up?', 'هل نصبح أعقل كلما كبرنا؟'], ['Misafir geldikçe yorulmuyor musunuz?', 'Don’t you get tired as more and more guests come?', 'ألا تتعبون كلما جاء الضيوف؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Bu çay çok acı!', 'This tea is very bitter!', 'هذا الشاي مر جدًا!'], ['— İçtikçe alışırsın.', 'You’ll get used to it the more you drink.', 'ستعتاد عليه كلما شربت.'], ['— Üç bardak içtim, hâlâ alışmadım.', 'I’ve drunk three glasses and still haven’t got used to it.', 'شربت ثلاثة أكواب ولم أعتد بعد.'], ['— Bardağın dolu olduğu sürece umut var!', 'As long as your glass is full there is hope!', 'ما دام كوبك مليئًا فهناك أمل!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Turist sayısı arttıkça kiralar da yükseldi ve gençler şehir merkezinden uzaklaştı.', 'As the number of tourists increased rents rose too, and young people moved away from the centre.', 'كلما زاد عدد السياح ارتفعت الإيجارات وابتعد الشباب عن مركز المدينة.'], ['Köylüler birlikte karar verdikleri sürece kimse bu koya büyük bir otel yapamaz.', 'As long as the villagers decide together nobody can build a big hotel on this bay.', 'ما دام القرويون يقررون معًا فلا أحد يستطيع بناء فندق كبير على هذا الخليج.']] }
],
coreNote: ['Words for talking about tourism and guests.', 'كلمات للحديث عن السياحة والضيوف.'],
core: [
  { h: ['Tourism', 'السياحة'], w: [['sektör', [['turizm sektörü', 'the tourism sector', 'قطاع السياحة']], [['özel sektör', 'the private sector', 'القطاع الخاص']]], ['yöre', [['yöresel', 'regional', 'محلي']], [['yörenin yemekleri', 'the food of the region', 'أطعمة المنطقة']]], ['sürdürülebilir', [['sürdürülebilirlik', 'sustainability', 'الاستدامة']], [['sürdürülebilir turizm', 'sustainable tourism', 'سياحة مستدامة']]], ['pazarlamak', [['pazarlıyorlar', 'they market it', 'يسوّقونه']], [['yöresel ürünleri pazarlamak', 'to market local products', 'تسويق المنتجات المحلية']]], ['gelir düzeyi', [['gelir', 'income', 'دخل']], [['gelir düzeyi yüksek', 'with a high income', 'ذو دخل مرتفع']]]] },
  { h: ['Guests', 'الضيوف'], w: [['konukseverlik', [['konuksever', 'hospitable', 'مضياف']], [['Türk konukseverliği', 'Turkish hospitality', 'الضيافة التركية']]], ['ağırlamak', [['bizi ağırladılar', 'they hosted us', 'استضافونا']], [['misafir ağırlamak', 'to host guests', 'استضافة الضيوف']]], ['çek-yat', [['çek-yatta', 'on the sofa bed', 'على الأريكة السرير']], [['çek-yatta yatmak', 'to sleep on the sofa bed', 'النوم على الأريكة']]], ['mütevazı', [['mütevazılık', 'modesty', 'تواضع']], [['mütevazı bir ev', 'a modest house', 'بيت متواضع']]]] },
  { h: ['Feelings', 'مشاعر'], w: [['heves', [['hevesli', 'keen', 'متحمس']], [['büyük bir hevesle', 'with great enthusiasm', 'بحماس كبير']]], ['bağlanmak', [['bağlandım', 'I got attached', 'تعلقت']], [['bir yere bağlanmak', 'to get attached to a place', 'التعلق بمكان']]]] }
],
extra: [['gittikçe', 'more and more', 'أكثر فأكثر'], ['oldukça', 'rather, quite', 'إلى حد ما، جدًا'], ['artmak', 'to increase', 'يزداد'], ['azalmak', 'to decrease', 'يقل'], ['bir yandan … bir yandan …', 'on the one hand … on the other …', 'من جهة … ومن جهة …'], ['yerel halk', 'local people', 'السكان المحليون'], ['zarar', 'harm', 'ضرر'], ['yarar', 'benefit', 'فائدة']],
guided: [
  ['match', [['okudukça', 'the more I read · كلما قرأت'], ['okuduğum sürece', 'as long as I read · ما دمت أقرأ'], ['okumadığım sürece', 'unless I read · ما لم أقرأ'], ['okuyunca', 'when I read · عندما أقرأ'], ['okuduğumdan beri', 'since I read · منذ قرأت']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['suf', 'Hava ısın___ kar eriyor.', 'dıkça', ['dıkça', 'dikçe', 'tıkça', 'dığı'], 'ısın: ı; n is soft.', 'ısın: حركة ı؛ و n ليس مهموسًا.', { stem: 'ısın', skill: 'more', hint: ['Last vowel ı; is n a hard consonant?', 'آخر حركة ı؛ هل n مهموس؟'], see: ['Şehir büyüdükçe trafik artıyor.', 'As the city grows the traffic increases.', 'كلما كبرت المدينة زاد الازدحام.'], no: { 'dığı': ['Then sürece must follow.', 'عندها يجب أن تتبعها sürece.'] } }],
  ['mc', 'Bu şarkıyı ___ daha çok beğeniyorum.', ['dinledikçe', 'dinlediğim sürece', 'dinlemeden'], 0, 'It grows each time.', 'يزداد في كل مرة.', { skill: 'more', hint: ['Does something grow?', 'هل يزداد شيء؟'], no: { 'dinlediğim sürece': ['That is for a state that stays the same.', 'هذه لحالة ثابتة.'], 'dinlemeden': ['That is “without listening”.', 'هذه «دون استماع».'] } }],
  ['b2-surece', ['fill', 'Biz birlikte olduğu___ sürece her şey kolay.', 'muz', 'ending, biz', 'olduğu-muz.', 'olduğu-muz.', { stem: 'olduğu', skill: 'long', hint: ['Like evimiz, with “we”.', 'مثل evimiz مع «نحن».'] }]],
  ['b2-surece', ['order', 'Sen yardım etmediğin sürece bu iş bitmez.', 'This work won’t end unless you help.', 'لن ينتهي هذا العمل ما لم تساعد.', { hint: ['The condition first.', 'الشرط أولًا.'] }]],
  ['mc', 'Köy ___ kalabalıklaşıyor.', ['gittikçe', 'oldukça', 'sürece'], 0, 'more and more.', 'أكثر فأكثر.', { skill: 'more', hint: ['kalabalıklaşıyor is a change.', '‏kalabalıklaşıyor تغيّر.'], no: { 'oldukça': ['oldukça goes with an adjective: oldukça kalabalık.', '‏oldukça تأتي مع صفة: ‏oldukça kalabalık.'], 'sürece': ['It cannot stand alone.', 'لا تأتي وحدها.'] } }],
  ['b2-surece', ['mc', 'Pasaportunu ___ sürece uçağa binemezsin.', ['bulmadığın', 'bulduğun', 'bulmadığım'], 0, 'unless you find it.', 'ما لم تجده.', { skill: 'long', hint: ['When can’t you board?', 'متى لا تستطيع الصعود؟'], no: { 'bulduğun': ['Then the passport would be the problem.', 'عندها يكون الجواز هو المشكلة.'], 'bulmadığım': ['pasaportunu: yours, and sen.', '‏pasaportunu: جوازك، ومع sen.'] } }]],
  ['fill', 'Dedem yaşlan___ daha çok hikâye anlatıyor.', 'dıkça', 'as he …', 'yaşlan-dıkça.', 'yaşlan-dıkça.', { stem: 'yaşlan', skill: 'more', hint: ['Age ↑, stories ↑.', 'العمر ↑ والحكايات ↑.'] }]
],
practice: [
  ['do', 'Join them with -DIkçA', 'اربطهما بـ ‎-DIkçA', 'Kitap okuyorum. Kelimelerim artıyor.', 'Kitap okudukça kelimelerim artıyor.|Ben kitap okudukça kelimelerim artıyor.', 'oku-dukça.', 'oku-dukça.', { skill: 'more' }],
  ['b2-surece', ['do', 'Join them with -DIğI sürece', 'اربطهما بـ ‎-DIğI sürece', 'Sen yanımdasın. Korkmuyorum.', 'Sen yanımda olduğun sürece korkmuyorum.|Yanımda olduğun sürece korkmuyorum.|Sen yanımda olduğun sürece korkmam.|Yanımda olduğun sürece korkmam.', 'ol-duğ-un sürece.', 'ol-duğ-un sürece.', { skill: 'long' }]],
  ['b2-surece', ['do', 'Say it with “unless”: -mAdIğI sürece', 'قلها بـ «ما لم»: ‎-mAdIğI sürece', 'Çalışmazsan para kazanamazsın.', 'Çalışmadığın sürece para kazanamazsın.|Sen çalışmadığın sürece para kazanamazsın.', 'çalış-ma-dığ-ın.', 'çalış-ma-dığ-ın.', { skill: 'long' }]],
  ['fill', 'Konuş___ rahatladım.', 'tukça', 'the more', 'konuş: ş → t.', 'konuş: بعد ş تأتي t.', { stem: 'konuş', skill: 'more' }],
  ['b2-surece', ['fill', 'Onlar gürültü yaptık___ sürece uyuyamayız.', 'ları', 'ending, onlar', 'yaptık-ları.', 'yaptık-ları.', { stem: 'yaptık', skill: 'long' }]],
  ['tr', 'The weather is getting hotter and hotter. (gittikçe)', 'يزداد الجو حرارة.', 'Hava gittikçe ısınıyor.|Hava gittikçe sıcaklaşıyor.|Havalar gittikçe ısınıyor.|Hava gittikçe daha sıcak oluyor.', { skill: 'more' }],
  ['b2-surece', ['tr', 'as long as I live', 'ما دمت حيًا', 'yaşadığım sürece|ben yaşadığım sürece|ben hayatta olduğum sürece|hayatta olduğum sürece', { skill: 'long' }]],
  ['tr', 'The more I get to know you the more I love you. (sen)', 'كلما عرفتك أحببتك أكثر.', 'Seni tanıdıkça daha çok seviyorum.|Seni tanıdıkça seni daha çok seviyorum.|Seni tanıdıkça daha çok seviyorum seni.', { skill: 'more' }],
  ['fix', 'Çalıştıkçam öğreniyorum.', 'Çalıştıkça öğreniyorum.', 'No person after -DIkçA.', 'لا شخص بعد ‎-DIkçA.', { skill: 'more' }],
  ['b2-surece', ['fix', 'Ben burada olduk sürece rahat olun.', 'Ben burada olduğum sürece rahat olun.', 'ol-duğ-um.', 'ol-duğ-um.', { skill: 'long' }]],
  ['build', 'şehir / kalabalıklaş- / insanlar / birbir- / uzaklaş- (-DIkçA, şimdiki zaman)', 'Şehir kalabalıklaştıkça insanlar birbirinden uzaklaşıyor.|Şehir kalabalıklaştıkça insanlar birbirlerinden uzaklaşıyor.', 'The more crowded, the lonelier.', 'كلما زاد الزحام زادت الوحدة.', { skill: 'more' }]
],
dictation: [['Yaşadıkça öğreniyoruz.', 'The longer we live the more we learn.', 'كلما عشنا تعلمنا.'], ['Hava gittikçe soğuyor.', 'It’s getting colder and colder.', 'يزداد الجو برودة.'], ['Sen yanımda olduğun sürece korkmam.', 'As long as you are with me I’m not afraid.', 'ما دمت بجانبي لا أخاف.']],
readMore: [
  ['mc', 'What makes this village different from a holiday resort?', [['The villagers decide the rules', 'القرويون يقررون القواعد'], ['It is cheaper', 'هي أرخص'], ['It is nearer the sea', 'هي أقرب إلى البحر']], 0, 'They wrote them together under the plane tree.', 'كتبوها معًا تحت شجرة الدلب.', { plain: true, pr: 'ما الذي يميز هذه القرية عن منتجع سياحي؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'What does Meryem mean with the second slice of bread?', [['Warmth cannot be bought', 'الدفء لا يُشترى'], ['Bread is expensive', 'الخبز غالٍ'], ['Guests eat too much', 'الضيوف يأكلون كثيرًا']], 0, 'There would be bread, but no Meryem.', 'سيبقى الخبز لكن دون مريم.', { plain: true, pr: 'ماذا تقصد مريم بالشريحة الثانية من الخبز؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. How did the village change, who is unhappy and why? Five sentences with one -DIkçA.', 'أغلق النص. كيف تغيرت القرية ومن غير الراضي ولماذا؟ خمس جمل مع ‎-DIkçA مرة.'], model: 'On yıl önce köyde sadece yirmi üç kişi vardı. Meryem Hanım iki öğrenciyi misafir etti ve her şey değişti. Misafirler çoğaldıkça köylüler de iş kurdu. Ama Rasim Dede’ye göre sessizlik azalıyor. Bu yüzden köyde aynı anda en fazla kırk misafir kalabiliyor.' },
mission: { title: ['Three rules for my town', 'ثلاث قواعد لبلدتي'], task: ['Think of a place you love. What changes when more and more people come? Suggest three rules. Speak first, then write.', 'فكر في مكان تحبه. ماذا يتغير كلما جاء الناس أكثر؟ اقترح ثلاث قواعد. تكلم أولًا ثم اكتب.'],
  steps: [['The place, in two sentences', 'المكان في جملتين'], ['What grows with the visitors: two -DIkçA', 'ما يزداد مع الزوار: مرتان ‎-DIkçA'], ['A benefit and a harm: bir yandan … bir yandan …', 'فائدة وضرر: ‏bir yandan … bir yandan …'], ['Three rules', 'ثلاث قواعد'], ['A condition: … -DIğI sürece …', 'شرط: ‏… -DIğI sürece …']],
  model: 'Ailem Ürdün’de küçük bir vadide yaşıyor. Eskiden orada sadece çobanlar vardı. Turistler geldikçe yeni kafeler açılıyor, gençler iş buluyor. Bir yandan bu çok güzel. Bir yandan da kalabalık arttıkça vadi kirleniyor. Bence üç kural lazım: Arabalar dışarıda kalsın, herkes çöpünü yanında götürsün ve rehberler köyden olsun. Misafirler bu kurallara uyduğu sürece kapımız herkese açık.' },
aloud: ['Yaşadıkça öğreniyoruz.', 'Hava gittikçe soğuyor.', 'Burada kaldığınız sürece misafirimizsiniz.', 'Çalışmadığın sürece başaramazsın.'],
auto: { min: 50, need: [['any', 2, 'dıkça|dikçe|dukça|dükçe|tıkça|tikçe|tukça|tükçe', '-DIkçA twice', '‎-DIkçA مرتين'], ['any', 1, 'sürece', 'sürece', 'sürece']] },
slips: [
  { who: 'ar', bad: 'Her ne zaman okurum, o zaman öğrenirim.', good: 'Okudukça öğreniyorum.', why: ['“Kullamā” is one ending in Turkish.', '«كلما» لاحقة واحدة في التركية.'] },
  { who: 'en', bad: 'Daha okurum, daha öğrenirim.', good: 'Okudukça daha çok öğreniyorum.', why: ['“The more, the more” is not said twice.', 'لا تتكرر «كلما» مرتين.'] },
  { who: 'all', bad: 'okudukçam', good: 'okudukça', why: ['No person.', 'بلا شخص.'] },
  { who: 'all', bad: 'sen istedik sürece', good: 'sen istediğin sürece', why: ['With sürece the person is needed.', 'مع sürece الشخص ضروري.'] }
],
test: [
  ['suf', 'Yemek piş___ mutfak güzel kokuyor.', 'tikçe', ['tikçe', 'dikçe', 'tıkça', 'tiği'], 'piş: i; ş → t.', 'piş: حركة i؛ وبعد ş تأتي t.', { stem: 'piş', skill: 'more', no: { 'tiği': ['Then sürece must follow.', 'عندها يجب أن تتبعها sürece.'] } }],
  ['b2-surece', ['mc', 'Biz bu evde ___ sürece kedi de burada kalacak.', ['yaşadığımız', 'yaşadıkça', 'yaşadığınız'], 0, 'biz: -dığımız.', 'مع biz: ‏‎-dığımız.', { skill: 'long' }]],
  ['mc', 'Türkçen ___ iyi, nerede öğrendin?', ['oldukça', 'gittikçe', 'olduğu sürece'], 0, 'rather, quite.', 'جيدة جدًا.', { skill: 'more' }],
  ['b2-surece', ['mc', '“Bana söylemediğin sürece yardım edemem.” means …', [['Tell me, then I can help', 'أخبرني فأستطيع المساعدة'], ['Don’t tell me', 'لا تخبرني'], ['I never help', 'لا أساعد أبدًا']], 0, 'unless you tell me.', 'ما لم تخبرني.', { plain: true, pr: 'معنى \u200e“Bana söylemediğin sürece yardım edemem.”\u200e هو …', skill: 'long' }]],
  ['fill', 'Para kazan___ daha çok harcıyoruz.', 'dıkça', 'the more', 'kazan-dıkça.', 'kazan-dıkça.', { stem: 'kazan', skill: 'more' }],
  ['b2-surece', ['do', 'Join them with -DIğI sürece', 'اربطهما بـ ‎-DIğI sürece', 'Yağmur yağıyor. Dışarı çıkmıyoruz.', 'Yağmur yağdığı sürece dışarı çıkmıyoruz.|Yağmur yağdığı sürece biz dışarı çıkmıyoruz.|Yağmur yağdığı sürece dışarı çıkmayız.', 'yağ-dığ-ı.', 'yağ-dığ-ı.', { skill: 'long' }]],
  ['tr', 'The more he talks the more tired I get.', 'كلما تكلم تعبت أكثر.', 'O konuştukça yoruluyorum.|O konuştukça daha çok yoruluyorum.|Konuştukça yoruluyorum.|O konuştukça ben yoruluyorum.|O konuştukça ben daha çok yoruluyorum.', { skill: 'more' }],
  ['b2-surece', ['tr', 'as long as you want (siz)', 'ما دمتم تريدون', 'istediğiniz sürece|siz istediğiniz sürece', { skill: 'long' }]],
  ['fix', 'Gezdiğimce mutlu oluyorum.', 'Gezdikçe mutlu oluyorum.', 'gez-dikçe.', '‏gez-dikçe بلا شخص.', { skill: 'more' }],
  ['b2-surece', ['fix', 'O gelmedik sürece başlamayız.', 'O gelmediği sürece başlamayız.', 'gel-me-diğ-i.', 'gel-me-diğ-i.', { skill: 'long' }]]
],
recall: [['The longer we live the more we learn.', 'كلما عشنا تعلمنا.', 'Yaşadıkça öğreniyoruz.'], ['It’s getting colder and colder.', 'يزداد الجو برودة.', 'Hava gittikçe soğuyor.'], ['The exam was rather hard.', 'كان الامتحان صعبًا إلى حد ما.', 'Sınav oldukça zordu.'], ['as long as I’m here', 'ما دمت هنا', 'ben burada olduğum sürece'], ['Unless you work you won’t succeed. (sen)', 'لن تنجح ما لم تجتهد.', 'Çalışmadığın sürece başaramazsın.'], ['sustainable tourism', 'سياحة مستدامة', 'sürdürülebilir turizm'], ['on the one hand … on the other …', 'من جهة … ومن جهة …', 'bir yandan … bir yandan …']],
skills: { more: ['the more …', 'كلما …'], long: ['as long as, unless', 'ما دام، ما لم'], form: ['the form', 'الصيغة'] }
});
