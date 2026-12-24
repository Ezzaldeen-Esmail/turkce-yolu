/* B1 · 4B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b1-4b', {
tag: 'b1-ragmen', min: 100, sittings: 3,
can: [['Say “although, in spite of”', 'أن تقول «رغم، مع أن»'], ['Say what you would rather do', 'أن تقول ما تفضل فعله'], ['Compare Turkish with your own language', 'أن تقارن التركية بلغتك'], ['Laugh about a language mistake', 'أن تضحك من خطأ لغوي']],
warm: [
  ['b1-mak-icin', ['tr', 'so as not to be late', 'كي لا أتأخر', 'geç kalmamak için']],
  ['b1-mak-ma', ['fill', 'Benim gel___ onu sevindirdi.', 'mem', 'my coming', 'gel-me-m.', 'gel-me-m.', { stem: 'gel' }]],
  ['a2-cunku', ['mc', 'Çok çalıştı ___ sınavı kazanamadı.', ['ama', 'çünkü', 'bu yüzden'], 0, 'A surprise: ama.', 'مفاجأة: ‏ama.']]
],
intro: {
  title: 'Köpeğimiz kalmadı!', en: 'We’re out of dogs!', ar: 'نفدت الكلاب!',
  scene: ['Karim comes back from the market, red in the face. He wanted to buy pumpkin: kabak.', 'يعود كريم من السوق محمر الوجه. أراد شراء القرع: ‏kabak.'],
  lines: [
    ['Karim', 'Bugün markette “İki kilo köpek istiyorum” dedim!', 'Today at the market I said, “I’d like two kilos of dog”!', 'قلت اليوم في السوق «أريد كيلوين من الكلب»!'],
    ['Lina', 'Ne? Köpek mi?', 'What? Dog?', 'ماذا؟ كلب؟'],
    ['Karim', '“Kabak” demek istedim. Çok çalışmama rağmen hep karıştırıyorum.', 'I meant “kabak”. Although I study a lot, I always mix them up.', 'أردت أن أقول ‏“kabak”.‎ رغم أنني أدرس كثيرًا أخلط بينهما دائمًا.'],
    ['Lina', 'Satıcı ne dedi?', 'What did the seller say?', 'ماذا قال البائع؟'],
    ['Karim', 'Gülmesine rağmen çok nazikti: “Köpeğimiz kalmadı efendim” dedi.', 'Although he laughed he was very kind: “We’re out of dogs, sir,” he said.', 'رغم ضحكه كان لطيفًا جدًا: قال «نفدت الكلاب يا سيدي».'],
    ['Lina', 'Harika! Susmaktansa köpek istemek daha iyi!', 'Great! Better to ask for a dog than to keep silent!', 'رائع! أن تطلب كلبًا خير من أن تسكت!']
  ],
  notice: [
    ['mc', 'Çok çalışmama rağmen karıştırıyorum. Is this what you expect?', [['No, the opposite', 'لا، بل العكس'], ['Yes', 'نعم'], ['It is a question', 'إنه سؤال']], 0, 'He studies a lot, and still … : although.', 'يدرس كثيرًا ومع ذلك …: رغم.', { plain: true, pr: '‏Çok çalışmama rağmen karıştırıyorum.‎ هل هذا ما تتوقعه؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Karim aslında ne almak istedi?', ['Kabak', 'Köpek', 'Kapak'], 0, '“Kabak demek istedim.”', '«Kabak demek istedim.»']
  ]
},
rules: [
  { h: ['In spite of + noun: -(y)A rağmen', 'رغم + اسم: ‎-(y)A rağmen'],
    p: [['The noun takes -(y)A, then rağmen: yağmura rağmen, in spite of the rain; her şeye rağmen, in spite of everything; buna rağmen, in spite of this.', 'يأخذ الاسم ‎-(y)A ثم rağmen: ‏yağmura rağmen رغم المطر؛ ‏her şeye rağmen رغم كل شيء؛ ‏buna rağmen رغم ذلك.'], ['Arabic “raghm” is the same word. But in Turkish it comes after.', '«رغم» العربية هي الكلمة نفسها، لكنها في التركية تأتي بعد الاسم.']],
    build: { ends: ['a', 'e', 'ya', 'ye'], words: [['yağmur', 'a'], ['kar', 'a'], ['hava', 'ya'], ['her şey', 'e'], ['fırtına', 'ya'], ['gürültü', 'ye'], ['yorgunluk', 'a']] },
    check: [['mc', '___ rağmen denize girdik.', ['Soğuğa', 'Soğuk', 'Soğuktan'], 0, 'rağmen wants -(y)A; k → ğ.', '‏rağmen تطلب ‎-(y)A؛ ‏k ← ğ.', { skill: 'noun', no: { 'Soğuk': ['The ending is missing.', 'تنقص اللاحقة.'], 'Soğuktan': ['That is “from the cold”.', 'هذه «من البرد».'] } }]] },
  { h: ['Although + verb: -mAsInA rağmen', 'مع أن + فعل: ‎-mAsInA rağmen'],
    p: [['The verb becomes a noun with a person, then -A: çalışmama rağmen (I), çalışmana, çalışmasına, çalışmamıza, çalışmanıza, çalışmalarına rağmen.', 'يصبح الفعل اسمًا مع ضمير ثم ‎-A: ‏çalışmama rağmen (أنا)، ‏çalışmana, çalışmasına, çalışmamıza, çalışmanıza, çalışmalarına rağmen.'], ['The time comes from the main verb: Hasta olmasına rağmen geldi / geliyor.', 'والزمن من الفعل الرئيسي: ‏Hasta olmasına rağmen geldi / geliyor.']],
    parts: [[[['çalış', 's', 'study', 'يدرس'], ['ma', 'n', 'studying', 'الدراسة'], ['m', 'o', 'my', 'ـي'], ['a', 'c', 'to', 'إلى'], [' rağmen', 'n', 'in spite of', 'رغم']], 'although I study', 'رغم أنني أدرس']],
    table: { head: ['Who', '… rağmen'], rows: [['ben', 'gitmeme'], ['sen', 'gitmene'], ['o', 'gitmesine'], ['biz', 'gitmemize'], ['siz', 'gitmenize'], ['onlar', 'gitmelerine']] },
    check: [['mc', 'Çok yemek ___ rağmen hâlâ açım.', ['yememe', 'yemene', 'yedim'], 0, 'I ate: yeme-m-e.', 'أنا أكلت: ‏yeme-m-e.', { skill: 'verb', no: { 'yemene': ['açım: it is about me.', '‏açım: الكلام عني.'], 'yedim': ['rağmen wants a noun form.', '‏rağmen تطلب صيغة اسمية.'] } }]] },
  { h: ['The opposite of what you expect', 'عكس المتوقع'],
    p: [['Check the second half: it must surprise. Çok çalışmasına rağmen kazanamadı. With ama it is the same story: Çok çalıştı ama kazanamadı.', 'تأكد من النصف الثاني: يجب أن يفاجئ. ‏Çok çalışmasına rağmen kazanamadı.‎ وبـ ama القصة نفسها: ‏Çok çalıştı ama kazanamadı.']],
    check: [['mc', 'Erken yatmama rağmen ___.', ['çok yorgunum', 'çok dincim', 'iyi uyudum'], 0, 'The surprise.', 'المفاجأة.', { skill: 'sense', no: { 'çok dincim': ['That is what one expects.', 'هذا هو المتوقع.'], 'iyi uyudum': ['No surprise here.', 'لا مفاجأة هنا.'] } }]] },
  { h: ['Rather than: -mAktAnsA', 'بدلًا من أن: ‎-mAktAnsA'],
    p: [['-maktansa throws away the first idea and chooses the second: Beklemektense yürüyelim, rather than wait, let’s walk. The second part must be what you prefer.', '‎-maktansa ترفض الفكرة الأولى وتختار الثانية: ‏Beklemektense yürüyelim‎ بدل أن ننتظر لنمشِ. ويجب أن يكون الجزء الثاني ما تفضله.'], ['With nouns: çaydansa kahve. Without strong feeling: beklemek yerine, instead of waiting.', 'مع الأسماء: ‏çaydansa kahve.‎ وبلا شعور قوي: ‏beklemek yerine بدلًا من الانتظار.']],
    build: { ends: ['maktansa', 'mektense'], words: [['otur', 'maktansa'], ['bekle', 'mektense'], ['sus', 'maktansa'], ['yaz', 'maktansa'], ['üzül', 'mektense']] },
    check: [['b1-maktansa', ['mc', 'Bütün gün evde oturmaktansa ___.', ['parka gidelim', 'evde kalalım', 'çok sıkıldım'], 0, 'What you prefer.', 'ما تفضله.', { skill: 'rather', no: { 'evde kalalım': ['That is the idea you just rejected.', 'هذه الفكرة التي رفضتها للتو.'], 'çok sıkıldım': ['We need a better idea here.', 'نحتاج هنا فكرة أفضل.'] } }]]] }
],
graded: [
  { h: ['1. In spite of', '1. رغم'], ex: [['Yağmura rağmen pikniğe gittik.', 'We went on the picnic in spite of the rain.', 'ذهبنا إلى النزهة رغم المطر.'], ['Hasta olmasına rağmen derse geldi.', 'Although she was ill she came to class.', 'جاءت إلى الدرس رغم مرضها.'], ['Her şeye rağmen mutluyuz.', 'We’re happy in spite of everything.', 'نحن سعداء رغم كل شيء.']] },
  { h: ['2. With “not”', '2. مع النفي'], ex: [['Türkçe bilmememe rağmen onu anladım.', 'Although I don’t know Turkish I understood him.', 'فهمته مع أنني لا أعرف التركية.'], ['Seni aramama rağmen cevap vermedin.', 'Although I called you, you didn’t answer.', 'رغم أنني اتصلت بك لم تجب.']] },
  { h: ['3. Rather', '3. التفضيل'], ex: [['Mesaj yazmaktansa onu arayayım mı?', 'Shall I call him rather than write a message?', 'هل أتصل به بدل أن أكتب رسالة؟'], ['Pişman olmaktansa bir kez daha düşün.', 'Rather than regret it, think once more.', 'بدل أن تندم فكر مرة أخرى.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Taksiye binelim mi?', 'Shall we take a taxi?', 'هل نركب تاكسي؟'], ['— Trafikte beklemektense yürüyelim.', 'Rather than wait in traffic, let’s walk.', 'بدل الانتظار في الازدحام لنمشِ.'], ['— Bu soğuğa rağmen mi?', 'In spite of this cold?', 'رغم هذا البرد؟'], ['— Yürürken ısınırız!', 'We’ll warm up while walking!', 'سنتدفأ أثناء المشي!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Zorlanmasına rağmen vazgeçmedi ve altı ayda Türkçe konuşmaya başladı.', 'Although it was hard for him he didn’t give up, and in six months he began to speak Turkish.', 'رغم الصعوبة لم يستسلم وبدأ يتكلم التركية خلال ستة أشهر.'], ['Yanlış yapmaktansa susmak kolay ama susarak hiç kimse dil öğrenemez.', 'Keeping silent is easier than making mistakes, but nobody can learn a language by keeping silent.', 'السكوت أسهل من ارتكاب الأخطاء لكن لا أحد يتعلم لغة بالسكوت.']] }
],
coreNote: ['A short list about language and people.', 'قائمة قصيرة عن اللغة والناس.'],
core: [
  { h: ['Language', 'اللغة'], w: [['anadili', [['anadilim', 'my mother tongue', 'لغتي الأم']], [['anadili gibi konuşmak', 'to speak like a native', 'التكلم كأهل اللغة']]], ['telaffuz', [['telaffuzun', 'your pronunciation', 'نطقك']], [['telaffuzu düzeltmek', 'to correct pronunciation', 'تصحيح النطق']]], ['tekerleme', [['tekerlemeler', 'tongue twisters', 'عبارات صعبة النطق']], [['tekerleme söylemek', 'to say a tongue twister', 'قول عبارة صعبة النطق']]], ['mimik', [['mimikleri', 'his facial expressions', 'تعابير وجهه']], [['jest ve mimik', 'gesture and facial expression', 'الإيماءات وتعابير الوجه']]], ['jest', [['güzel bir jest', 'a nice gesture', 'لفتة جميلة']], [['jest yapmak', 'to make a gesture', 'القيام بلفتة']]]] },
  { h: ['Society', 'المجتمع'], w: [['siyaset', [['siyasette', 'in politics', 'في السياسة']], [['siyaset konuşmak', 'to talk politics', 'الحديث في السياسة']]], ['bağlılık', [['bağlılığı', 'his commitment', 'إخلاصه']], [['aileye bağlılık', 'commitment to family', 'الارتباط بالعائلة']]], ['varlık', [['varlığı', 'its existence', 'وجوده']], [['varlığını sürdürmek', 'to continue to exist', 'مواصلة الوجود']]]] }
],
extra: [['rağmen (-(y)A)', 'in spite of', 'رغم'], ['buna rağmen', 'in spite of this', 'رغم ذلك'], ['-mAk yerine', 'instead of doing', 'بدلًا من'], ['karıştırmak', 'to mix up', 'يخلط'], ['zorlanmak', 'to have difficulty', 'يجد صعوبة'], ['altyazı', 'subtitles', 'ترجمة مكتوبة'], ['fiil', 'verb', 'فعل'], ['nazik', 'polite, kind', 'لطيف']],
guided: [
  ['match', [['yağmura rağmen', 'in spite of the rain · رغم المطر'], ['yağmur yüzünden', 'because of the rain · بسبب المطر'], ['yağmurda', 'in the rain · في المطر'], ['yağmur için', 'for the rain · من أجل المطر'], ['yağmursuz', 'without rain · بدون مطر']], 'Match the phrase with its meaning.', 'صل العبارة بمعناها.'],
  ['suf', 'Fırtına___ rağmen uçak kalktı.', 'ya', ['ya', 'ye', 'yı', 'dan'], 'fırtına ends in a: y + a.', 'تنتهي fırtına بـ a: ‏y + a.', { stem: 'fırtına', skill: 'noun', hint: ['Which case does rağmen want?', 'أي حالة تطلب rağmen؟'], see: ['Yağmura rağmen gittik.', 'We went in spite of the rain.', 'ذهبنا رغم المطر.'], no: { 'yı': ['That is an object.', 'هذه مفعول به.'], 'dan': ['That is “from the storm”.', 'هذه «من العاصفة».'] } }],
  ['mc', 'Çok ___ rağmen trene yetişemedik.', ['koşmamıza', 'koşmanıza', 'koştuk'], 0, 'we: koşma-mız-a.', 'نحن: ‏koşma-mız-a.', { skill: 'verb', hint: ['yetişemedik: which person?', '‏yetişemedik: أي شخص؟'], no: { 'koşmanıza': ['That is “you”.', 'هذه «أنتم».'], 'koştuk': ['rağmen needs a noun form.', '‏rağmen تحتاج صيغة اسمية.'] } }],
  ['order', 'Pahalı olmasına rağmen onu aldım.', 'Although it was expensive I bought it.', 'اشتريته رغم أنه غالٍ.', { hint: ['Expensive, its being, in spite of, then what you did.', 'غالٍ، كونه، رغم، ثم ما فعلته.'] }],
  ['mc', 'Çok çalışmasına rağmen sınavı ___.', ['kazanamadı', 'kazandı', 'sevdi'], 0, 'The surprise.', 'المفاجأة.', { skill: 'sense', hint: ['What do you NOT expect?', 'ما الذي لا تتوقعه؟'], no: { 'kazandı': ['After hard work one expects that.', 'هذا متوقع بعد العمل الجاد.'], 'sevdi': ['No contrast with working hard.', 'لا تعارض مع العمل الجاد.'] } }],
  ['b1-maktansa', ['fill', 'Yalan söyle___ susarım.', 'mektense', 'rather than', 'söyle-mektense.', 'söyle-mektense.', { stem: 'söyle', skill: 'rather', hint: ['“Rather than lie …”', '«بدل أن أكذب …»'] }]],
  ['b1-maktansa', ['mc', 'Kötü bir film izlemektense ___.', ['kitap okurum', 'film izlerim', 'çok kötüydü'], 0, 'What you prefer.', 'ما تفضله.', { skill: 'rather', hint: ['The better idea comes second.', 'الفكرة الأفضل تأتي ثانيًا.'], no: { 'film izlerim': ['You just rejected that.', 'رفضت ذلك للتو.'], 'çok kötüydü': ['That is an opinion, not a choice.', 'هذا رأي لا اختيار.'] } }]],
  ['fill', 'Seni dinleme___ rağmen anlamadım. (ben)', 'me', 'my + to', 'dinle-me-m-e.', 'dinle-me-m-e.', { stem: 'dinleme', skill: 'verb', hint: ['“my”, then the case of rağmen.', '«ـي» ثم حالة rağmen.'] }]
],
practice: [
  ['do', 'Say it with rağmen', 'قلها بـ rağmen', 'Hava soğuktu ama yüzdük.', 'Hava soğuk olmasına rağmen yüzdük.|Havanın soğuk olmasına rağmen yüzdük.|Soğuk havaya rağmen yüzdük.|Soğuğa rağmen yüzdük.', 'olmasına rağmen.', '‏olmasına rağmen.', { skill: 'verb' }],
  ['do', 'Say it with rağmen (ben)', 'قلها بـ rağmen', 'Erken çıktım ama geç kaldım.', 'Erken çıkmama rağmen geç kaldım.|Ben erken çıkmama rağmen geç kaldım.', 'çık-ma-m-a rağmen.', 'çık-ma-m-a rağmen.', { skill: 'verb' }],
  ['b1-maktansa', ['do', 'Say what you prefer with -mAktAnsA (ben)', 'قل ما تفضله بـ ‎-mAktAnsA', 'beklemek ✗ / yürümek ✓', 'Beklemektense yürürüm.|Beklemektense yürümeyi tercih ederim.|Beklemektense yürüyeyim.|Beklemektense yürüyorum.', 'bekle-mektense.', 'bekle-mektense.', { skill: 'rather' }]],
  ['fill', 'Bütün zorluklar___ rağmen okulu bitirdi.', 'a', 'rağmen wants …', 'zorluklar: a.', 'zorluklar: حركة a.', { stem: 'zorluklar', skill: 'noun' }],
  ['fill', 'Yaşlı olma___ rağmen her gün yüzüyor. (o)', 'sına', 'his + to', 'olma-sı-n-a.', 'olma-sı-n-a.', { skill: 'verb' }],
  ['tr', 'in spite of everything', 'رغم كل شيء', 'her şeye rağmen', { skill: 'noun' }],
  ['tr', 'Although she was tired she came. (o)', 'جاءت رغم أنها كانت متعبة.', 'Yorgun olmasına rağmen geldi.|O yorgun olmasına rağmen geldi.', { skill: 'verb' }],
  ['b1-maktansa', ['tr', 'Rather than sit at home, let’s go out.', 'بدل أن نجلس في البيت لنخرج.', 'Evde oturmaktansa dışarı çıkalım.|Evde oturmaktansa çıkalım.', { skill: 'rather' }]],
  ['fix', 'Kar rağmen okula gittik.', 'Kara rağmen okula gittik.', 'rağmen wants -a.', '‏rağmen تطلب ‎-a.', { skill: 'noun' }],
  ['fix', 'Çok uyudum rağmen yorgunum.', 'Çok uyumama rağmen yorgunum.', 'uyu-ma-m-a rağmen.', 'uyu-ma-m-a rağmen.', { skill: 'verb' }],
  ['b1-maktansa', ['build', 'şikâyet et- / çözüm / bul- (sen)', 'Şikâyet etmektense çözüm bul.|Şikâyet etmektense bir çözüm bul.|Şikâyet etmektense çözüm bulmalısın.', 'Tell a friend to find a solution rather than complain.', 'قل لصديق أن يجد حلًا بدل الشكوى.', { skill: 'rather' }]]
],
dictation: [['Yağmura rağmen pikniğe gittik.', 'We went on the picnic in spite of the rain.', 'ذهبنا إلى النزهة رغم المطر.'], ['Hasta olmasına rağmen geldi.', 'Although she was ill she came.', 'جاءت رغم مرضها.'], ['Beklemektense yürüyelim.', 'Rather than wait, let’s walk.', 'بدل أن ننتظر لنمشِ.']],
readMore: [
  ['mc', 'What is Zeynep Hanım’s advice, in one line?', [['Speak, even with mistakes', 'تكلم ولو بأخطاء'], ['Wait until you are perfect', 'انتظر حتى تتقن'], ['Learn the grammar first', 'تعلم القواعد أولًا']], 0, '“Yanlış konuşmak, hiç konuşmamaktan iyidir.”', '«Yanlış konuşmak, hiç konuşmamaktan iyidir.»', { plain: true, pr: 'ما نصيحة السيدة زينب في سطر واحد؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Arabic speakers know “misafir”. What does it mean in Turkish?', [['guest', 'ضيف'], ['traveller', 'مسافر'], ['passenger', 'راكب']], 0, 'A false friend: passenger is yolcu.', 'كلمة مخادعة: الراكب والمسافر yolcu.', { plain: true, pr: 'يعرف العرب كلمة misafir. ما معناها في التركية؟', ask: ['A word in its context', 'كلمة في سياقها'] }]
],
summary: { task: ['Close the text. What does each of the three find easy or hard in Turkish? One sentence each.', 'أغلق النص. ما السهل أو الصعب في التركية لكل من الثلاثة؟ جملة لكل واحد.'], model: 'Tomás küçük parçaları birleştirmeyi seviyor. Aiko için fiilin yeri kolay ama ı ve i zor. Bilal birçok kelimeyi tanıyor ama bazı kelimeler onu kandırıyor.' },
mission: { title: ['What Turkish taught me', 'ما علمتني إياه التركية'], task: ['Compare Turkish with your language, and tell one funny mistake. Aloud first, then in writing.', 'قارن التركية بلغتك واحكِ خطأ مضحكًا. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['One thing that is easy for you', 'شيء سهل عليك'], ['One that is hard in spite of your work: … rağmen', 'شيء صعب رغم جهدك: ‏… rağmen'], ['The funny mistake', 'الخطأ المضحك'], ['What you do now rather than keep silent: -mAktAnsA', 'ما تفعله الآن بدل السكوت: ‎-mAktAnsA'], ['A tip for others', 'نصيحة للآخرين']],
  model: 'Arapçada fiil çoğu zaman başta, Türkçede sonda. Buna alıştım ama çok çalışmama rağmen p ve b seslerini karıştırıyorum. Bir gün garsona “Bir pardak su lütfen” dedim. Garson gülmesine rağmen hemen “bardağımı” getirdi. Şimdi susmaktansa ellerimle anlatıyorum. Size tavsiyem: Hata yapmaktan korkmayın, en güzel hikâyeler hatalardan çıkıyor.' },
aloud: ['Yağmura rağmen gittik.', 'Çok çalışmama rağmen karıştırıyorum.', 'Susmaktansa konuş!', 'Her şeye rağmen mutluyum.'],
auto: { min: 55, need: [['any', 1, 'rağmen', 'rağmen', 'rağmen'], ['any', 1, 'maktansa|mektense|susmaktansa|beklemektense', '-mAktAnsA', '‎-mAktAnsA']] },
slips: [
  { who: 'ar', bad: 'rağmen yağmur', good: 'yağmura rağmen', why: ['“Raghma” comes before in Arabic, after in Turkish.', '«رغم» تسبق في العربية وتأتي بعد الاسم في التركية.'] },
  { who: 'en', bad: 'Rağmen hastaydı, geldi.', good: 'Hasta olmasına rağmen geldi.', why: ['“Although” does not open the sentence.', '«رغم» لا تفتتح الجملة.'] },
  { who: 'all', bad: 'çalıştım rağmen', good: 'çalışmama rağmen', why: ['The verb must become a noun.', 'يجب أن يصبح الفعل اسمًا.'] },
  { who: 'all', bad: 'Çok yağmur yağmasına rağmen evde kaldık.', good: 'Çok yağmur yağdı, bu yüzden evde kaldık.', why: ['No surprise, no rağmen.', 'بلا مفاجأة لا rağmen.'] }
],
test: [
  ['suf', 'Bu gürültü___ rağmen uyudu.', 'ye', ['ye', 'ya', 'yü', 'de'], 'gürültü ends in ü: y + e.', 'تنتهي gürültü بـ ü: ‏y + e.', { stem: 'gürültü', skill: 'noun', no: { 'de': ['That is “in this noise”.', 'هذه «في هذا الضجيج».'] } }],
  ['mc', 'Zengin ___ rağmen küçük bir evde yaşıyor.', ['olmasına', 'olmama', 'olmak'], 0, 'he: olma-sı-n-a.', 'هو: ‏olma-sı-n-a.', { skill: 'verb' }],
  ['mc', 'Üç kez sormama rağmen ___.', ['cevap vermedi', 'cevap verdi', 'sordum'], 0, 'The surprise.', 'المفاجأة.', { skill: 'sense' }],
  ['b1-maktansa', ['mc', 'Taksiye çok para ___ yürürüm.', ['vermektense', 'vermek için', 'vermeme rağmen'], 0, 'I prefer to walk.', 'أفضل المشي.', { skill: 'rather' }]],
  ['do', 'Say it with rağmen (biz)', 'قلها بـ rağmen', 'Az uyuduk ama çok mutluyuz.', 'Az uyumamıza rağmen çok mutluyuz.|Biz az uyumamıza rağmen çok mutluyuz.', 'uyu-ma-mız-a rağmen.', 'uyu-ma-mız-a rağmen.', { skill: 'verb' }],
  ['fill', 'Sen söz verme___ rağmen gelmedin!', 'ne', 'your + to', 'verme-n-e.', 'verme-n-e.', { stem: 'verme', skill: 'verb' }],
  ['tr', 'in spite of the cold weather', 'رغم الجو البارد', 'soğuk havaya rağmen', { skill: 'noun' }],
  ['b1-maktansa', ['tr', 'I’d rather keep silent than lie.', 'أفضل السكوت على الكذب.', 'Yalan söylemektense susarım.|Yalan söylemektense susmayı tercih ederim.', { skill: 'rather' }]],
  ['fix', 'Onu sevmem rağmen ayrıldık.', 'Onu sevmeme rağmen ayrıldık.', 'sevme-m-e.', '‏sevme-m-e.', { skill: 'verb' }],
  ['b1-maktansa', ['fix', 'Evde kalmaktan sinemaya gidelim.', 'Evde kalmaktansa sinemaya gidelim.', 'Rather than: -maktansa.', 'بدل أن: ‎-maktansa.', { skill: 'rather' }]]
],
recall: [['in spite of the rain', 'رغم المطر', 'yağmura rağmen'], ['in spite of everything', 'رغم كل شيء', 'her şeye rağmen'], ['although I study a lot', 'رغم أنني أدرس كثيرًا', 'çok çalışmama rağmen'], ['Although she was ill she came.', 'جاءت رغم مرضها.', 'Hasta olmasına rağmen geldi.'], ['Rather than wait, let’s walk.', 'بدل أن ننتظر لنمشِ.', 'Beklemektense yürüyelim.'], ['my mother tongue', 'لغتي الأم', 'anadilim'], ['Better to speak than to keep silent!', 'تكلم بدل أن تسكت!', 'Susmaktansa konuş!']],
skills: { noun: ['in spite of + noun', 'رغم + اسم'], verb: ['although + verb', 'مع أن + فعل'], sense: ['the surprise', 'المفاجأة'], rather: ['rather than', 'بدلًا من أن'] }
});
