/* A1 · 5C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a1-5c', {
tag: 'a1-once', min: 120, sittings: 4,
can: [['Put events in order: before, after', 'أن ترتب الأحداث: قبل وبعد'], ['Say how long something has lasted, and since when', 'أن تقول منذ متى يستمر الشيء وكم مدته'], ['Talk about what you do in summer, in winter, in the evenings', 'أن تتحدث عما تفعله صيفًا وشتاءً ومساءً'], ['Congratulate people on a birthday or a wedding', 'أن تهنئ الناس بعيد ميلاد أو زواج']],
warm: [
  ['a1-di', ['suf', 'Selin mezun ol___.', 'du', ['dı', 'du', 'tu', 'dü'], 'ol-: o, and l is not hard.', 'ol-: حركة o و l ليس مهموسًا.', { stem: 'ol' }]],
  ['a1-dat-abl', ['fill', 'Ders___ sonra eve gidiyorum.', 'ten', '-DAn', 'ders: e, and s is hard.', 'ders: حركة e و s مهموس.', { stem: 'Ders', hint: ['You heard dersten sonra in 3B.', 'سمعت dersten sonra في 3B.'] }]],
  ['a1-saat', ['tr', 'from morning to evening', 'من الصباح إلى المساء', 'sabahtan akşama kadar']]
],
intro: {
  title: 'Gizli plan', en: 'A secret plan', ar: 'خطة سرية',
  scene: ['It is Can’s birthday. Selin and her mother have prepared a surprise for weeks.', 'اليوم عيد ميلاد جان. سيلين وأمها تحضّران مفاجأة منذ أسابيع.'],
  lines: [
    ['Anne', 'Can nerede?', 'Where is Can?', 'أين جان؟'],
    ['Selin', 'Okulda. Okuldan sonra maçı var, altıdan önce gelmiyor.', 'At school. After school he has a match; he won’t come before six.', 'في المدرسة. بعد المدرسة لديه مباراة ولن يأتي قبل السادسة.'],
    ['Anne', 'Güzel! O gelmeden önce pastayı hazırlıyoruz.', 'Good! Before he comes, we make the cake.', 'جيد! نحضّر الكعكة قبل أن يأتي.'],
    ['Selin', 'Ben odayı süsledikten sonra arkadaşlarını arıyorum.', 'After I decorate the room, I’ll call his friends.', 'بعد أن أزين الغرفة أتصل بأصدقائه.'],
    ['Anne', 'Üç haftadır bu günü bekliyorum!', 'I’ve been waiting for this day for three weeks!', 'أنتظر هذا اليوم منذ ثلاثة أسابيع!'],
    ['Selin', 'Ben sabahtan beri çalışıyorum… Aa, kapı! Can geldi!', 'I’ve been working since this morning… Oh, the door! Can is here!', 'أعمل منذ الصباح… آه، الباب! جاء جان!'],
    ['Can', 'Merhaba, maç erken bitti. Bu pasta ne?', 'Hi, the match finished early. What’s this cake?', 'مرحبًا، انتهت المباراة باكرًا. ما هذه الكعكة؟']
  ],
  notice: [
    ['mc', 'gelmeden önce, süsledikten sonra: which one happens first, the coming or the cake?', [['the cake, then he comes', 'الكعكة أولًا ثم يأتي'], ['he comes, then the cake', 'يأتي أولًا ثم الكعكة'], ['both at the same time', 'في الوقت نفسه']], 0, 'gelmeden önce: before he comes. That was the plan, at least!', '‏gelmeden önce: قبل أن يأتي. هكذا كانت الخطة على الأقل!', { plain: true, pr: '‏O gelmeden önce pastayı hazırlıyoruz: ماذا يحدث أولًا، مجيئه أم الكعكة؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['a1-beri', ['mc', 'Anne ne zamandır bekliyor?', ['Üç haftadır', 'Üç gündür', 'Sabahtan beri'], 0, '“Üç haftadır bu günü bekliyorum!”', '«Üç haftadır bu günü bekliyorum!»', { no: { 'Sabahtan beri': ['That is Selin, and she is working.', 'هذه سيلين، وهي تعمل.'] } }]]
  ]
},
rules: [
  { h: ['Before and after a thing', 'قبل شيء وبعد شيء'],
    p: [['önce is before, sonra is after. Turkish says “from the lesson before, from the lesson after”: dersten önce, dersten sonra. So the noun takes -DAn and stands first.', '‏önce قبل و sonra بعد. تقول التركية «من الدرس قبلُ»: ‏dersten önce, dersten sonra.‎ إذن يأخذ الاسم ‎-DAn ويأتي أولًا، بعكس العربية.']],
    build: { ends: ['dan', 'den', 'tan', 'ten'], words: [['yemek', 'ten'], ['okul', 'dan'], ['iş', 'ten'], ['sınav', 'dan'], ['maç', 'tan'], ['bayram', 'dan'], ['düğün', 'den']] },
    check: [['mc', 'You wash your hands, then you eat. Ellerimi ___ yıkıyorum.', ['yemekten önce', 'önce yemek', 'yemekten sonra'], 0, 'yemek + ten + önce.', 'yemek + ten + önce.', { pr: 'تغسل يديك ثم تأكل. ‏Ellerimi ___ yıkıyorum.', skill: 'noun', no: { 'önce yemek': ['That means “first the meal”.', 'هذه تعني «الطعام أولًا».'], 'yemekten sonra': ['That is after the meal.', 'هذه بعد الطعام.'] } }]] },
  { h: ['Before doing: -mAdAn önce', 'قبل أن تفعل: ‎-mAdAn önce'],
    p: [['With a verb: gel-meden önce, before coming; çık-madan önce, before leaving. It looks like “not”, but it is not negative.', 'مع الفعل: ‏gel-meden önce قبل المجيء، çık-madan önce قبل الخروج. تشبه النفي لكنها ليست نفيًا.'], ['It has no person. The main verb shows who: Çıkmadan önce ışığı kapattım, before I left, I turned off the light.', 'بلا لاحقة شخص؛ الفعل الرئيسي يدل عليه: ‏Çıkmadan önce ışığı kapattım‎ قبل أن أخرج أطفأت النور.']],
    build: { ends: ['madan', 'meden'], words: [['yat', 'madan'], ['git', 'meden'], ['çık', 'madan'], ['ye', 'meden'], ['başla', 'madan'], ['öde', 'meden'], ['otur', 'madan']] },
    check: [['suf', 'Uyu___ önce kitap okuyorum.', 'madan', ['madan', 'meden', 'duktan'], 'uyu-: u, so a.', 'uyu-: حركة u إذن a.', { stem: 'uyu', skill: 'before', hint: ['Last vowel of uyu-?', 'ما آخر حركة في uyu-؟'], no: { 'duktan': ['That goes with sonra.', 'هذه مع sonra.'] } }]] },
  { h: ['After doing: -DIktAn sonra', 'بعد أن تفعل: ‎-DIktAn sonra'],
    p: [['Take the past gel-di-k, forget the “we”, and add -ten: geldikten sonra. bitti → bittikten sonra, aldı → aldıktan sonra.', 'خذ الماضي ‏gel-di-k وانسَ معنى «نحن» وأضف ‎-ten: ‏geldikten sonra.‎ ‏bitti → bittikten sonra, aldı → aldıktan sonra.'], ['No person here either.', 'وهنا أيضًا بلا لاحقة شخص.']],
    parts: [[[['bit', 's', 'finish', 'انتهى'], ['tik', 't', 'done', 'تم'], ['ten', 'c', 'from', 'من']], 'after finishing (+ sonra)', 'بعد الانتهاء (+ sonra)'], [[['gör', 's', 'see', 'رأى'], ['me', 'x', 'before', 'قبل'], ['den', 'c', 'from', 'من']], 'before seeing (+ önce)', 'قبل الرؤية (+ önce)']],
    build: { ends: ['dıktan', 'dikten', 'duktan', 'dükten', 'tıktan', 'tikten'], words: [['al', 'dıktan'], ['gel', 'dikten'], ['bit', 'tikten'], ['oku', 'duktan'], ['gör', 'dükten'], ['yap', 'tıktan'], ['ye', 'dikten']] },
    check: [['mc', 'First the shower, then breakfast: Duş ___ sonra kahvaltı ettim.', ['aldıktan', 'almadan', 'aldım'], 0, 'After: -DIktAn sonra.', 'بعد: ‎-DIktAn sonra.', { pr: 'الاستحمام أولًا ثم الفطور: ‏Duş ___ sonra kahvaltı ettim.', skill: 'after', no: { 'almadan': ['That goes with önce.', 'هذه مع önce.'], 'aldım': ['A verb with a person cannot stand before sonra.', 'فعل مع لاحقة شخص لا يأتي قبل sonra هكذا.'] } }]] },
  { h: ['Since when, how long: beri and -DIr', 'منذ متى وكم مدة: beri و ‎-DIr'],
    p: [['A starting point: -DAn beri. sabahtan beri, since the morning; 2023’ten beri, since 2023.', 'نقطة بداية: ‎-DAn beri.‎ ‏sabahtan beri منذ الصباح، ‏2023’ten beri منذ 2023.'], ['A length of time: -DIr. iki saattir, for two hours; üç yıldır, for three years. The thing still goes on, so the verb is -Iyor, not past.', 'مدة: ‎-DIr.‎ ‏iki saattir منذ ساعتين، ‏üç yıldır منذ ثلاث سنوات. والأمر ما زال مستمرًا، لذلك الفعل بـ ‎-Iyor لا بالماضي.']],
    build: { ends: ['dır', 'dir', 'dur', 'dür', 'tir'], words: [['yıl', 'dır'], ['ay', 'dır'], ['gün', 'dür'], ['hafta', 'dır'], ['dakika', 'dır'], ['saat', 'tir']] },
    check: [['a1-beri', ['mc', 'Two years ago you came to İstanbul, and you still live here: İki ___ İstanbul’da yaşıyorum.', ['yıldır', 'yıldan önce', 'yılda'], 0, 'A length of time that goes on: -dır.', 'مدة مستمرة: ‎-dır.', { pr: 'جئت إلى إسطنبول قبل سنتين وما زلت تعيش هنا: ‏İki ___ İstanbul’da yaşıyorum.', skill: 'since', no: { 'yıldan önce': ['“Ago” is iki yıl önce, and it needs the past: İki yıl önce geldim.', '«قبل سنتين» هي ‏iki yıl önce مع الماضي: ‏İki yıl önce geldim.'], 'yılda': ['That is “in two years”.', 'هذه «في سنتين».'] } }]]] },
  { h: ['In summer, in winter, in the evenings', 'صيفًا وشتاءً ومساءً'],
    p: [['yazın, in summer; kışın, in winter; but ilkbaharda, sonbaharda. For something that happens again and again: akşamları, sabahları, pazar günleri.', '‏yazın صيفًا و kışın شتاءً، لكن ‏ilkbaharda و sonbaharda. ولما يتكرر: ‏akşamları مساءً دائمًا، ‏sabahları, pazar günleri.']],
    table: { head: ['Once', 'Again and again'], rows: [['bu akşam', 'akşamları'], ['bu sabah', 'sabahları'], ['pazar günü', 'pazar günleri'], ['bu yaz', 'yazın, her yaz']] },
    check: [['a1-zaman', ['mc', '___ kar yağıyor, dışarı çıkmıyoruz.', ['Kışın', 'Kışta', 'Kışları mı'], 0, 'in winter: kışın.', 'شتاءً: ‏kışın.', { skill: 'time' }]]] }
],
graded: [
  { h: ['1. Order', '1. الترتيب'], ex: [['Dersten sonra kantine gidiyoruz.', 'After class we go to the canteen.', 'بعد الدرس نذهب إلى المقصف.'], ['Uyumadan önce dişlerimi fırçalıyorum.', 'Before sleeping I brush my teeth.', 'أفرش أسناني قبل النوم.'], ['Film bittikten sonra eve gittik.', 'After the film finished, we went home.', 'بعد انتهاء الفيلم ذهبنا إلى البيت.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Sabahtan beri hiçbir şey yemedim.', 'I haven’t eaten anything since the morning.', 'لم آكل شيئًا منذ الصباح.'], ['Yemekten önce tatlı yok!', 'No dessert before the meal!', 'لا حلوى قبل الطعام!']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Ne zamandır Türkiye’desin?', 'How long have you been in Türkiye?', 'منذ متى وأنت في تركيا؟'], ['İşten sonra ne yapıyorsun?', 'What are you doing after work?', 'ماذا تفعل بعد العمل؟'], ['Kışın nereye gidiyorsunuz?', 'Where do you go in winter?', 'إلى أين تذهبون شتاءً؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— İyi ki doğdun Can!', 'Happy birthday, Can!', 'عيد ميلاد سعيد يا جان!'], ['— Teşekkürler! Bu benim için mi?', 'Thanks! Is this for me?', 'شكرًا! هل هذا لي؟'], ['— Evet, ama mumları üfledikten sonra aç!', 'Yes, but open it after you blow out the candles!', 'نعم، لكن افتحها بعد أن تطفئ الشموع!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Mezun olduktan sonra Ankara’ya taşındı, beş yıldır orada çalışıyor.', 'After graduating he moved to Ankara; he has worked there for five years.', 'بعد أن تخرج انتقل إلى أنقرة ويعمل هناك منذ خمس سنوات.'], ['Yazın erken kalkıyorum ve işe gitmeden önce yüzüyorum.', 'In summer I get up early and swim before I go to work.', 'أستيقظ باكرًا صيفًا وأسبح قبل الذهاب إلى العمل.']] }
],
coreNote: ['Learn each word with the special day it belongs to.', 'احفظ كل كلمة مع المناسبة التي تخصها.'],
core: [
  { h: ['Special days', 'المناسبات'], w: [['evlenmek', [['evlendiler', 'they got married', 'تزوجا']], [['Mutluluklar!', 'wish for a couple', 'تهنئة للعروسين']]], ['yıl dönümü', [['yıl dönümümüz', 'our anniversary', 'ذكرى زواجنا']], [['evlilik yıl dönümü', 'a wedding anniversary', 'ذكرى الزواج']]], ['mezuniyet', [['mezuniyetten sonra', 'after graduation', 'بعد التخرج']], [['mezuniyet töreni', 'a graduation ceremony', 'حفل تخرج']]], ['sürpriz', [['sürpriz yaptık', 'we made a surprise', 'صنعنا مفاجأة']], [['Sürpriz!', 'Surprise!', 'مفاجأة!']]]] },
  { h: ['Doing', 'الأفعال'], w: [['satın almak', [['bir hediye satın aldım', 'I bought a present', 'اشتريت هدية']], [['internetten satın almak', 'to buy online', 'الشراء عبر الإنترنت']]], ['eğlenmek', [['çok eğlendik', 'we had a lot of fun', 'استمتعنا كثيرًا']], [['İyi eğlenceler!', 'Have fun!', 'استمتع بوقتك!']]], ['sürmek', [['iki saat sürüyor', 'it takes two hours', 'يستغرق ساعتين']], [['araba sürmek', 'to drive a car', 'قيادة السيارة']]]] }
],
extra: [['önce', 'before; ago', 'قبل'], ['sonra', 'after; later', 'بعد'], ['ne zamandır?', 'since when? how long?', 'منذ متى؟'], ['hiçbir şey', 'nothing, anything', 'لا شيء'], ['İyi ki doğdun!', 'Happy birthday!', 'عيد ميلاد سعيد!'], ['mum', 'candle', 'شمعة'], ['süslemek', 'to decorate', 'يزين'], ['hemen', 'at once', 'فورًا'], ['pasta', 'cake', 'كعكة']],
sets: [
  { h: ['Special days', 'المناسبات'], from: 'evlilik', to: 'heyecan', tip: ['Begin here. Think of a wedding you were at.', 'ابدأ هنا. فكر في حفل زواج حضرته.'] },
  { h: ['Other words from the book', 'كلمات أخرى من الكتاب'], from: 'dolunay', to: 'son kullanma tarihi', opt: true, tip: ['Read them once. “Son kullanma tarihi” you find on food.', 'اقرأها مرة. ‏«Son kullanma tarihi»‎ تجدها على الأطعمة.'] },
  { h: ['Verbs', 'الأفعال'], from: 'doğmak', to: 'uğur getirmek', tip: ['Say each one in the past: doğdum, evlendik …', 'قل كل فعل بالماضي: ‏doğdum, evlendik …'] }
],
guided: [
  ['match', [['yemekten önce', 'yemekten sonra'], ['sabahtan', 'beri'], ['üç', 'aydır'], ['yazın', 'kışın'], ['gelmeden', 'önce']], 'Match what belongs together.', 'صل ما يتلاءم.'],
  ['suf', 'Maç___ sonra çok yorgunum.', 'tan', ['dan', 'tan', 'ta', 'ten'], 'maç: a, and ç is hard.', 'maç: حركة a و ç مهموس.', { stem: 'Maç', skill: 'noun', hint: ['“From the match, after.”', '«من المباراة، بعد».'], see: ['İşten sonra.', 'After work.', 'بعد العمل.'], no: { 'ta': ['sonra needs “from”: -tan.', '‏sonra تحتاج «من»: ‎-tan.'] } }],
  ['suf', 'Evden çık___ önce pencereleri kapat!', 'madan', ['madan', 'meden', 'tıktan'], 'çık-: ı, so -madan.', 'çık-: حركة ı إذن ‎-madan.', { stem: 'çık', skill: 'before', hint: ['Before: which piece goes with önce?', 'قبل: أي قطعة تأتي مع önce؟'], see: ['Yatmadan önce.', 'Before going to bed.', 'قبل النوم.'], no: { 'tıktan': ['That goes with sonra.', 'هذه مع sonra.'] } }],
  ['mc', 'Ödevimi ___ sonra televizyon izledim.', ['bitirdikten', 'bitirmeden', 'bitirdim'], 0, 'After finishing.', 'بعد الإنهاء.', { skill: 'after', hint: ['sonra: which piece?', '‏sonra: أي قطعة؟'], no: { 'bitirmeden': ['That goes with önce.', 'هذه مع önce.'], 'bitirdim': ['No person before sonra.', 'لا لاحقة شخص قبل sonra.'] } }],
  ['a1-beri', ['suf', 'Beş dakika___ seni bekliyorum.', 'dır', ['dır', 'dir', 'dan', 'da'], 'A length of time: -DIr.', 'مدة: ‎-DIr.', { stem: 'dakika', skill: 'since', hint: ['Is “five minutes” a point or a length?', 'هل «خمس دقائق» نقطة أم مدة؟'], see: ['İki gündür hastayım.', 'I’ve been ill for two days.', 'أنا مريض منذ يومين.'], no: { 'dan': ['Only together with beri: beş dakikadan beri.', 'فقط مع beri: ‏beş dakikadan beri.'], 'da': ['That is “in five minutes”.', 'هذه «في خمس دقائق».'] } }]],
  ['a1-beri', ['mc', 'Pazartesi___ beri yağmur yağıyor.', ['den', 'dir', 'ye'], 0, 'A starting point: -DAn beri.', 'نقطة بداية: ‎-DAn beri.', { skill: 'since', hint: ['Is Monday a point or a length?', 'هل الاثنين نقطة أم مدة؟'], no: { 'dir': ['-dir is for a length of time.', '‎-dir للمدة.'], 'ye': ['That goes with kadar.', 'هذه مع kadar.'] } }]],
  ['order', 'İşe gitmeden önce kahvaltı ediyorum.', 'I have breakfast before I go to work.', 'أفطر قبل أن أذهب إلى العمل.', { hint: ['The “before” part comes first.', 'جزء «قبل» يأتي أولًا.'] }],
  ['a1-zaman', ['fill', 'Pazar günler___ geç kalkıyoruz.', 'i', 'every Sunday', 'günleri: again and again.', '‏günleri: كل مرة.', { skill: 'time', hint: ['Every Sunday, not only this one.', 'كل أحد وليس هذا فقط.'] }]]
],
practice: [
  ['fill', 'Sınav___ önce çok heyecanlandım.', 'dan', '-DAn', 'sınav: a, and v is not hard.', 'sınav: حركة a و v ليس مهموسًا.', { stem: 'Sınav', skill: 'noun' }],
  ['fill', 'Yemek ye___ önce ellerini yıka!', 'meden', '-mAdAn', 'ye-: e.', 'ye-: حركة e.', { stem: 'ye', skill: 'before' }],
  ['fill', 'Kitabı oku___ sonra sana veriyorum.', 'duktan', '-DIktAn', 'oku-: u, d.', 'oku-: حركة u و d.', { stem: 'oku', skill: 'after' }],
  ['a1-beri', ['fill', 'Üç ay___ Türkçe öğreniyorum.', 'dır', 'how long', 'ay: a.', 'ay: حركة a.', { stem: 'ay', skill: 'since' }]],
  ['do', 'Turn it round, with önce', 'اقلبها باستخدام önce', 'Yemekten sonra kahve içiyoruz.', 'Kahve içmeden önce yemek yiyoruz.|Kahveden önce yemek yiyoruz.', 'First the meal, then coffee.', 'الطعام أولًا ثم القهوة.', { skill: 'before' }],
  ['do', 'Make one sentence with sonra', 'كوّن جملة واحدة باستخدام sonra', 'Ders bitti. Eve gittim.', 'Ders bittikten sonra eve gittim.|Dersten sonra eve gittim.', 'bittikten sonra.', '‏bittikten sonra.', { skill: 'after' }],
  ['tr', 'after work', 'بعد العمل', 'işten sonra', { skill: 'noun' }],
  ['a1-beri', ['tr', 'I have been ill for two days.', 'أنا مريض منذ يومين.', 'İki gündür hastayım.|İki günden beri hastayım.|Ben iki gündür hastayım.', { skill: 'since' }]],
  ['a1-beri', ['fix', 'Sabahtır çalışıyorum.', 'Sabahtan beri çalışıyorum.', 'A point: -DAn beri.', 'نقطة: ‎-DAn beri.', { skill: 'since' }]],
  ['fix', 'Yattım önce süt içtim.', 'Yatmadan önce süt içtim.', 'No person before önce.', 'لا لاحقة شخص قبل önce.', { skill: 'before' }],
  ['a1-zaman', ['build', 'biz / yaz / köy / git-', 'Biz yazın köye gidiyoruz.|Yazın köye gidiyoruz.', 'Say where you go in summer.', 'قل إلى أين تذهبون صيفًا.', { skill: 'time' }]]
],
dictation: [['Dersten sonra eve gidiyorum.', 'I go home after class.', 'أذهب إلى البيت بعد الدرس.'], ['Üç aydır Türkçe öğreniyorum.', 'I’ve been learning Turkish for three months.', 'أتعلم التركية منذ ثلاثة أشهر.'], ['Yatmadan önce kitap okuyorum.', 'I read before going to bed.', 'أقرأ قبل النوم.']],
readMore: [
  ['mc', 'Was Hasan Amca really going to buy bread?', [['No, that was an excuse', 'لا، كان ذلك عذرًا'], ['Yes, and he brought it', 'نعم، وأحضره'], ['Yes, but the baker was closed', 'نعم، لكن المخبز كان مغلقًا']], 0, 'He went for roses and a photo. At the end Nermin asks for the bread!', 'ذهب من أجل الورد والصورة. وفي النهاية تسأل نرمين عن الخبز!', { plain: true, pr: 'هل كان العم حسن ذاهبًا فعلًا لشراء الخبز؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', 'In which order? Flowers, photographer, phone call …', [['flowers, photographer, call', 'الورد ثم المصور ثم الاتصال'], ['photographer, call, flowers', 'المصور ثم الاتصال ثم الورد'], ['call, flowers, photographer', 'الاتصال ثم الورد ثم المصور']], 0, 'Gülleri aldıktan sonra fotoğrafçıya gitti; eve dönmeden önce kızını aradı.', '‏Gülleri aldıktan sonra fotoğrafçıya gitti; eve dönmeden önce kızını aradı.', { plain: true, pr: 'بأي ترتيب؟ الورد، المصور، الاتصال …', ask: ['Order', 'الترتيب'] }]
],
summary: { task: ['Close the text and tell the surprise in three sentences with önce and sonra.', 'أغلق النص واحكِ المفاجأة في ثلاث جمل مع önce و sonra.'], model: 'Hasan Amca kahvaltıdan sonra çıktı. Gül aldıktan sonra fotoğrafçıya gitti. Eve dönmeden önce kızını aradı.' },
mission: { title: ['A special day', 'يوم مميز'], task: ['Tell about a birthday, a wedding or a graduation, aloud.', 'احكِ بصوت عالٍ عن عيد ميلاد أو زواج أو تخرج.'],
  steps: [['Whose day was it, and when?', 'لمن كان اليوم؟ ومتى؟'], ['What did you do before it?', 'ماذا فعلت قبله؟'], ['What happened, in order?', 'ماذا حدث بالترتيب؟'], ['What did you do after it?', 'ماذا فعلت بعده؟'], ['How long have you known this person?', 'منذ متى تعرف هذا الشخص؟']],
  model: 'Geçen ay arkadaşım Lina evlendi. Düğünden önce bir hediye satın aldım. Düğün salonunda yemek yedik, sonra dans ettik. Pastayı kestikten sonra fotoğraf çektik. Lina’yı on yıldır tanıyorum. Çok mutluydu!' },
aloud: ['İyi ki doğdun!', 'Ne zamandır Türkiye’desin?', 'Sabahtan beri hiçbir şey yemedim.', 'Yatmadan önce dişlerimi fırçalıyorum.'],
auto: { min: 35, need: [['any', 1, 'önce', 'önce', 'önce'], ['any', 1, 'sonra', 'sonra', 'sonra'], ['any', 1, 'beri|yıldır|aydır|haftadır|gündür|saattir', 'beri or -DIr', '‏beri أو ‎-DIr']] },
slips: [
  { who: 'ar', bad: 'önce yemek ellerimi yıkıyorum', good: 'yemekten önce ellerimi yıkıyorum', why: ['The noun comes first, with -ten.', '«قبل الطعام» تنعكس: ‏yemekten önce.'] },
  { who: 'en', bad: 'İki yıldır burada yaşadım.', good: 'İki yıldır burada yaşıyorum.', why: ['It still goes on, so -Iyor.', 'ما زال مستمرًا إذن ‎-Iyor.'] },
  { who: 'all', bad: 'yemek yedim sonra', good: 'yemek yedikten sonra', why: ['Before sonra: -DIktAn.', 'قبل sonra: ‎-DIktAn.'] },
  { who: 'all', bad: 'yazda', good: 'yazın', why: ['In summer and in winter: yazın, kışın.', 'صيفًا وشتاءً: ‏yazın, kışın.'] }
],
test: [
  ['suf', 'Bayram___ sonra okul başlıyor.', 'dan', ['dan', 'den', 'tan', 'da'], 'bayram: a, and m is not hard.', 'bayram: حركة a و m ليس مهموسًا.', { stem: 'Bayram', skill: 'noun' }],
  ['suf', 'Karar ver___ önce düşün!', 'meden', ['madan', 'meden', 'dikten'], 'ver-: e, and önce.', 'ver-: حركة e مع önce.', { stem: 'ver', skill: 'before' }],
  ['fill', 'Mumları üfle___ sonra hediyeleri açtı.', 'dikten', '-DIktAn', 'üfle-: e, d.', 'üfle-: حركة e و d.', { stem: 'üfle', skill: 'after' }],
  ['a1-beri', ['fill', 'Dört hafta___ bu evde oturuyoruz.', 'dır', 'how long', 'hafta: a.', 'hafta: حركة a.', { stem: 'hafta', skill: 'since' }]],
  ['a1-beri', ['mc', '2022’___ beri burada çalışıyor.', ['den', 'dir', 'de'], 0, 'A point: -DAn beri.', 'نقطة: ‎-DAn beri.', { skill: 'since' }]],
  ['a1-zaman', ['mc', '___ parklarda laleler var.', ['İlkbaharda', 'İlkbaharın', 'İlkbaharı'], 0, 'ilkbahar takes -da.', '‏ilkbahar تأخذ ‎-da.', { skill: 'time' }]],
  ['do', 'Make one sentence with sonra', 'كوّن جملة واحدة باستخدام sonra', 'Duş aldım. Kahvaltı yaptım.', 'Duş aldıktan sonra kahvaltı yaptım.|Duştan sonra kahvaltı yaptım.', 'aldıktan sonra.', '‏aldıktan sonra.', { skill: 'after' }],
  ['tr', 'before the exam', 'قبل الامتحان', 'sınavdan önce', { skill: 'noun' }],
  ['a1-beri', ['tr', 'We have been waiting since the morning.', 'ننتظر منذ الصباح.', 'Sabahtan beri bekliyoruz.|Biz sabahtan beri bekliyoruz.', { skill: 'since' }]],
  ['fix', 'Türkiye’ye geldim önce Türkçe öğrendim.', 'Türkiye’ye gelmeden önce Türkçe öğrendim.', 'Before önce: -mAdAn.', 'قبل önce: ‎-mAdAn.', { skill: 'before' }]
],
recall: [['before the lesson, after the lesson', 'قبل الدرس، بعد الدرس', 'dersten önce, dersten sonra'], ['before sleeping', 'قبل النوم', 'uyumadan önce'], ['after eating', 'بعد الأكل', 'yemek yedikten sonra'], ['for two years', 'منذ سنتين', 'iki yıldır'], ['since the morning', 'منذ الصباح', 'sabahtan beri'], ['in summer, in winter', 'صيفًا، شتاءً', 'yazın, kışın'], ['Happy birthday!', 'عيد ميلاد سعيد!', 'İyi ki doğdun!']],
skills: { noun: ['before and after a thing', 'قبل وبعد شيء'], before: ['before doing', 'قبل أن تفعل'], after: ['after doing', 'بعد أن تفعل'], since: ['since and how long', 'منذ متى وكم مدة'], time: ['in summer, in the evenings', 'صيفًا ومساءً'] }
});
