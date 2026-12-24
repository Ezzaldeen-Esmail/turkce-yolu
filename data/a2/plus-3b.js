/* A2 · 3B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a2-3b', {
tag: 'a2-olacak', min: 100, sittings: 3,
can: [['Say where you will be and how things will be', 'أن تقول أين ستكون وكيف ستكون الأشياء'], ['Ask a travel agency the right questions', 'أن تسأل وكالة السفر الأسئلة المناسبة'], ['Plan a trip day by day', 'أن تخطط لرحلة يومًا بيوم'], ['Say what there will and won’t be', 'أن تقول ما سيكون موجودًا وما لن يكون']],
warm: [
  ['a2-acak', ['fill', 'Biz yarın Trabzon’a uç___.', 'acağız', 'will, biz', 'uç: u; k → ğ.', 'uç: حركة u؛ ‏k ← ğ.', { stem: 'uç' }]],
  ['a2-idi', ['mc', 'Dün hava güzel___, bugün değil.', ['di', 'dim', 'miydi'], 0, 'was: güzeldi.', 'كان: ‏güzeldi.']],
  ['a2-lik', ['tr', 'a room for two', 'غرفة لشخصين', 'iki kişilik bir oda|iki kişilik oda']]
],
intro: {
  title: 'Otel nasıl olacak?', en: 'What will the hotel be like?', ar: 'كيف سيكون الفندق؟',
  scene: ['Yusuf calls a small hotel in Cappadocia before he books.', 'يتصل يوسف بفندق صغير في كابادوكيا قبل الحجز.'],
  lines: [
    ['Yusuf', 'Merhaba. Cuma akşamı orada olacağız, üç kişi.', 'Hello. We’ll be there on Friday evening, three people.', 'مرحبًا. سنكون هناك مساء الجمعة، ثلاثة أشخاص.'],
    ['Resepsiyon', 'Odanız hazır olacak efendim.', 'Your room will be ready, sir.', 'ستكون غرفتكم جاهزة يا سيدي.'],
    ['Yusuf', 'Kahvaltı olacak mı?', 'Will there be breakfast?', 'هل سيكون هناك فطور؟'],
    ['Resepsiyon', 'Elbette. Cumartesi balon turu da olacak.', 'Of course. On Saturday there’ll be a balloon tour too.', 'بالتأكيد. وسيكون هناك يوم السبت جولة بالمنطاد أيضًا.'],
    ['Yusuf', 'Hava soğuk olacak mı?', 'Will the weather be cold?', 'هل سيكون الجو باردًا؟'],
    ['Resepsiyon', 'Sabahları serin olacak, ama güneş var. Kabansız gelmeyin!', 'It’ll be cool in the mornings, but there’s sun. Don’t come without a coat!', 'سيكون باردًا قليلًا صباحًا لكن الشمس موجودة. لا تأتوا بلا معطف!']
  ],
  notice: [
    ['mc', 'Odanız hazır. → Odanız hazır olacak. What does olacak do?', [['it moves the sentence to later', 'ينقل الجملة إلى المستقبل'], ['it makes a question', 'يصنع سؤالًا'], ['it makes it polite', 'يجعلها مهذبة']], 0, 'hazır: ready; hazır olacak: will be ready.', '‏hazır: جاهز؛ ‏hazır olacak: سيكون جاهزًا.', { plain: true, pr: '‏Odanız hazır. ← Odanız hazır olacak.‎ ماذا تفعل olacak؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Cumartesi ne olacak?', ['Balon turu', 'Müze gezisi', 'Toplantı'], 0, '“Cumartesi balon turu da olacak.”', '«Cumartesi balon turu da olacak.»']
  ]
},
rules: [
  { h: ['Will be: olacak', 'سيكون: ‏olacak'],
    p: [['Verbs take -(y)AcAk. Everything else (an adjective, a place, a job) stays as it is, and olacak follows: güzel olacak, evde olacağım, doktor olacaksın.', 'الأفعال تأخذ ‎-(y)AcAk. وكل ما عداها (صفة أو مكان أو مهنة) يبقى كما هو وتأتي بعده olacak: ‏güzel olacak, evde olacağım, doktor olacaksın.'], ['olacak changes with the person: olacağım, olacaksın, olacak, olacağız, olacaksınız, olacaklar.', '‏olacak تتغير مع الشخص: ‏olacağım, olacaksın, olacak, olacağız, olacaksınız, olacaklar.']],
    table: { head: ['Now', 'Later'], rows: [['Evdeyim.', 'Evde olacağım.'], ['Hazırız.', 'Hazır olacağız.'], ['Hava sıcak.', 'Hava sıcak olacak.'], ['Öğretmenim.', 'Öğretmen olacağım.']] },
    check: [['mc', 'Yarın bu saatte uçakta ___. (ben)', ['olacağım', 'yacağım', 'olacak'], 0, 'A place + olacağım.', 'مكان + olacağım.', { skill: 'be', no: { 'yacağım': ['-(y)AcAk goes on a verb. uçakta is a place.', '‎-(y)AcAk تأتي على فعل، و uçakta مكان.'], 'olacak': ['Who will be there? ben.', 'من سيكون هناك؟ ‏ben.'] } }]] },
  { h: ['There will be, there won’t be', 'سيكون هناك، لن يكون'],
    p: [['var disappears: Ders var → Ders olacak. yok becomes olmayacak: Ders yok → Ders olmayacak. Also with “my”: Vaktim olacak, I’ll have time.', 'تختفي var: ‏Ders var ← Ders olacak.‎ وتصبح yok ‏olmayacak: ‏Ders yok ← Ders olmayacak.‎ وكذلك مع «ـي»: ‏Vaktim olacak‎ سيكون لدي وقت.']],
    check: [['mc', 'Pazartesi bayram, okulda ders ___.', ['olmayacak', 'yok olacak', 'değil olacak'], 0, 'yok → olmayacak.', '‏yok ← olmayacak.', { skill: 'there', no: { 'yok olacak': ['Careful: yok olmak is “to vanish”.', 'انتبه: ‏yok olmak تعني «يختفي».'], 'değil olacak': ['The “not” goes inside olmak.', 'النفي داخل olmak.'] } }]] },
  { h: ['Not, and questions', 'النفي والسؤال'],
    p: [['Zor olmayacak, it won’t be hard. Zor olacak mı? Will it be hard? Hazır olacak mısın? Will you be ready? With a question word no mı: Hava nasıl olacak?', '‏Zor olmayacak‎ لن يكون صعبًا. ‏Zor olacak mı?‎ هل سيكون صعبًا؟ ‏Hazır olacak mısın?‎ هل ستكون جاهزًا؟ ومع كلمة استفهام بدون mı: ‏Hava nasıl olacak?']],
    parts: [[[['ol', 's', 'be', 'يكون'], ['ma', 'x', 'not', 'لا'], ['yacak', 't', 'will', 'سـ'], ['sın', 'e', 'you', 'أنت']], 'you won’t be', 'لن تكون']],
    check: [['mc', 'Akşam sekizde hazır ___?', ['olacak mısın', 'olacaksın mı', 'mısın olacak'], 0, 'The person goes on mı.', 'الشخص على mı.', { skill: 'be', no: { 'olacaksın mı': ['The same rule as gelecek misin.', 'القاعدة نفسها: ‏gelecek misin.'], 'mısın olacak': ['mı comes last.', '‏mı تأتي في النهاية.'] } }]] },
  { h: ['Three times side by side', 'الأزمنة الثلاثة جنبًا إلى جنب'],
    p: [['Yesterday, today, tomorrow. Say each line aloud with your own place.', 'أمس، اليوم، غدًا. قل كل سطر بصوت عالٍ مع مكانك أنت.']],
    table: { head: ['Dün', 'Bugün', 'Yarın'], rows: [['Evdeydim.', 'Evdeyim.', 'Evde olacağım.'], ['Hava güzeldi.', 'Hava güzel.', 'Hava güzel olacak.'], ['Sınav vardı.', 'Sınav var.', 'Sınav olacak.'], ['Param yoktu.', 'Param yok.', 'Param olmayacak.']] },
    check: [['mc', 'Dün hava kötüydü, yarın daha iyi ___.', ['olacak', 'ydi', 'var olacak'], 0, 'Tomorrow, an adjective.', 'غدًا، مع صفة.', { skill: 'be', no: { 'ydi': ['That is yesterday.', 'هذه للأمس.'], 'var olacak': ['No var with an adjective.', 'لا var مع الصفة.'] } }]] },
  { h: ['Travel questions', 'أسئلة السفر'],
    p: [['Tur kaç gün sürecek? How long will the tour take? Kahvaltı dahil mi? Is breakfast included? Vize gerekli mi? Is a visa needed? Nerede kalacağız? Where will we stay? Kaçta yola çıkacağız? When do we set off?', '‏Tur kaç gün sürecek?‎ كم يومًا ستستغرق الجولة؟ ‏Kahvaltı dahil mi?‎ هل الفطور مشمول؟ ‏Vize gerekli mi?‎ هل التأشيرة لازمة؟ ‏Nerede kalacağız?‎ أين سنقيم؟ ‏Kaçta yola çıkacağız?‎ متى سننطلق؟']],
    check: [['mc', 'You want to know if you must pay extra for breakfast: …', ['Kahvaltı dahil mi?', 'Kahvaltı kaçta?', 'Kahvaltı nasıldı?'], 0, 'dahil: included.', '‏dahil: مشمول.', { pr: 'تريد أن تعرف إن كنت ستدفع مبلغًا إضافيًا للفطور: …', skill: 'trip', no: { 'Kahvaltı kaçta?': ['That asks the time.', 'هذه تسأل عن الوقت.'], 'Kahvaltı nasıldı?': ['That asks how it was.', 'هذه تسأل كيف كان.'] } }]] }
],
graded: [
  { h: ['1. How it will be', '1. كيف سيكون'], ex: [['Akşam evde olacağım.', 'I’ll be at home this evening.', 'سأكون في البيت مساءً.'], ['Yemekler çok baharatlı olacak.', 'The food will be very spicy.', 'سيكون الطعام حارًا جدًا بالتوابل.'], ['Yarın önemli bir toplantı olacak.', 'There’ll be an important meeting tomorrow.', 'سيكون هناك اجتماع مهم غدًا.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Korkma, zor olmayacak.', 'Don’t be afraid, it won’t be hard.', 'لا تخف، لن يكون صعبًا.'], ['Çadırda elektrik olmayacak.', 'There won’t be electricity in the tent.', 'لن تكون هناك كهرباء في الخيمة.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Oda deniz manzaralı olacak mı?', 'Will the room have a sea view?', 'هل ستكون الغرفة مطلة على البحر؟'], ['Hava nasıl olacak?', 'What will the weather be like?', 'كيف سيكون الجو؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Cumartesi partide olacak mısın?', 'Will you be at the party on Saturday?', 'هل ستكون في الحفلة يوم السبت؟'], ['— Biraz geç olacak ama geleceğim.', 'It will be a little late, but I’ll come.', 'سيكون الوقت متأخرًا قليلًا لكنني سآتي.'], ['— Müzik olacak mı?', 'Will there be music?', 'هل ستكون هناك موسيقى؟'], ['— Olacak, Emre gitar çalacak.', 'There will, Emre’s going to play the guitar.', 'نعم، سيعزف إمره على الغيتار.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['İlk iki gün dağda olacağız, bu yüzden kalın bir kazak alacağım.', 'We’ll be in the mountains for the first two days, so I’ll take a thick jumper.', 'سنكون في الجبل أول يومين لذلك سآخذ كنزة سميكة.'], ['Otel küçük olacak ama plaja çok yakın.', 'The hotel will be small, but it’s very near the beach.', 'سيكون الفندق صغيرًا لكنه قريب جدًا من الشاطئ.']] }
],
coreNote: ['Pack your suitcase in Turkish.', 'جهز حقيبتك بالتركية.'],
core: [
  { h: ['The journey', 'السفر'], w: [['valiz', [['valizim', 'my suitcase', 'حقيبتي']], [['valiz hazırlamak', 'to pack', 'تجهيز الحقيبة']]], ['vize', [['vizem var', 'I have a visa', 'لدي تأشيرة']], [['vize almak', 'to get a visa', 'الحصول على تأشيرة']]], ['çadır', [['çadırda', 'in the tent', 'في الخيمة']], [['çadır kurmak', 'to put up a tent', 'نصب خيمة']]], ['bölge', [['bu bölgede', 'in this region', 'في هذه المنطقة']], [['Karadeniz Bölgesi', 'the Black Sea region', 'منطقة البحر الأسود']]]] },
  { h: ['By the water', 'عند الماء'], w: [['plaj', [['plajda', 'on the beach', 'على الشاطئ']], [['plaja gitmek', 'to go to the beach', 'الذهاب إلى الشاطئ']]], ['güneşlenmek', [['güneşleneceğim', 'I’ll sunbathe', 'سأتشمس']], [['plajda güneşlenmek', 'to sunbathe on the beach', 'التشمس على الشاطئ']]], ['balık tutmak', [['balık tutacağız', 'we’ll go fishing', 'سنصطاد السمك']], [['gölde balık tutmak', 'to fish in the lake', 'صيد السمك في البحيرة']]], ['şelale', [['şelaleye', 'to the waterfall', 'إلى الشلال']], [['büyük bir şelale', 'a big waterfall', 'شلال كبير']]]] },
  { h: ['Food and customs', 'الطعام والعادات'], w: [['yöresel', [['yöresel yemekler', 'local dishes', 'أطباق محلية']], [['yöresel bir tat', 'a local taste', 'مذاق محلي']]], ['bal', [['balla', 'with honey', 'مع العسل']], [['bir kavanoz bal', 'a jar of honey', 'مرطبان عسل']]], ['gelenek', [['gelenekler', 'traditions', 'التقاليد']], [['eski bir gelenek', 'an old tradition', 'تقليد قديم']]], ['festival', [['festivalde', 'at the festival', 'في المهرجان']], [['müzik festivali', 'a music festival', 'مهرجان موسيقي']]]] }
],
extra: [['dahil', 'included', 'مشمول'], ['sürmek', 'to take (time)', 'يستغرق'], ['yola çıkmak', 'to set off', 'ينطلق'], ['kalmak', 'to stay', 'يقيم'], ['manzaralı', 'with a view', 'مطل على'], ['hazır', 'ready', 'جاهز'], ['tur', 'tour', 'جولة'], ['rehber', 'guide', 'مرشد']],
guided: [
  ['match', [['evdeydim', 'I was at home · كنت في البيت'], ['evdeyim', 'I’m at home · أنا في البيت'], ['evde olacağım', 'I’ll be at home · سأكون في البيت'], ['evde olmayacağım', 'I won’t be at home · لن أكون في البيت'], ['evde olacak mısın?', 'will you be at home? · هل ستكون في البيت؟']], 'Match the sentence with its time.', 'صل الجملة بزمنها.'],
  ['mc', 'Yarın Antalya çok sıcak ___.', ['olacak', 'yacak', 'var olacak'], 0, 'Adjective + olacak.', 'صفة + olacak.', { skill: 'be', hint: ['sıcak is not a verb.', '‏sıcak ليست فعلًا.'], see: ['Hava güzel olacak.', 'The weather will be nice.', 'سيكون الجو جميلًا.'], no: { 'yacak': ['That goes on verbs only.', 'هذه للأفعال فقط.'], 'var olacak': ['var is for “there is”.', '‏var لـ «يوجد».'] } }],
  ['fill', 'Biz saat onda otogarda ol___.', 'acağız', 'will be, biz', 'ol-acağız.', 'ol-acağız.', { stem: 'ol', skill: 'be', hint: ['Do not forget what happens to k.', 'لا تنسَ ما يحدث لـ k.'] }],
  ['order', 'Yarın hava yağmurlu olacak mı?', 'Will it be rainy tomorrow?', 'هل سيكون الجو ممطرًا غدًا؟', { hint: ['When, what, how, olacak, mı.', 'متى، ماذا، كيف، ‏olacak، ثم mı.'] }],
  ['mc', 'Köyde internet ___, kitap al!', ['olmayacak', 'yoktu', 'olacak'], 0, 'Take a book: there won’t be any.', 'خذ كتابًا: لن يكون هناك إنترنت.', { skill: 'there', hint: ['Why take a book?', 'لماذا تأخذ كتابًا؟'], no: { 'yoktu': ['That is the past. The trip is still to come.', 'هذا ماضٍ، والرحلة لم تأتِ بعد.'], 'olacak': ['Then you don’t need the book so much.', 'عندها لا تحتاج الكتاب كثيرًا.'] } }],
  ['mc', '— Tur kaç gün ___? — Beş gün.', ['sürecek', 'olacak mı', 'kalacak'], 0, 'sürmek: to take time.', '‏sürmek: يستغرق.', { skill: 'trip', hint: ['Which verb goes with a length of time?', 'أي فعل يأتي مع المدة؟'], no: { 'olacak mı': ['kaç is already the question.', '‏kaç هي السؤال أصلًا.'], 'kalacak': ['People stay; a tour lasts.', 'الناس يقيمون، أما الجولة فتستغرق.'] } }],
  ['fill', 'Bir gün çok param ol___!', 'acak', 'will', 'Param olacak: I will have money.', '‏Param olacak: سيكون لدي مال.', { stem: 'ol', skill: 'there', hint: ['The money “will be”: third person.', 'المال «سيكون»: للغائب.'] }],
  ['mc', 'Yarın saat üçte müsait ___? (siz)', ['olacak mısınız', 'olacaksınız mı', 'mısınız'], 0, 'The person goes on mı.', 'الشخص على mı.', { skill: 'be', hint: ['Like gelecek misiniz.', 'مثل gelecek misiniz.'], no: { 'olacaksınız mı': ['The person moves.', 'الشخص ينتقل.'], 'mısınız': ['That asks about now.', 'هذه تسأل عن الآن.'] } }]
],
practice: [
  ['do', 'Say it about tomorrow', 'قلها عن الغد', 'Bugün evdeyim.', 'Yarın evde olacağım.|Ben yarın evde olacağım.', 'evde + olacağım.', 'evde + olacağım.', { skill: 'be' }],
  ['do', 'Say it about tomorrow', 'قلها عن الغد', 'Bugün ders var.', 'Yarın ders olacak.', 'var → olacak.', '‏var ← olacak.', { skill: 'there' }],
  ['do', 'Say it about tomorrow', 'قلها عن الغد', 'Bugün vaktim yok.', 'Yarın vaktim olmayacak.', 'yok → olmayacak.', '‏yok ← olmayacak.', { skill: 'there' }],
  ['do', 'Ask the question', 'اطرح السؤال', 'Hayır, sınav zor olmayacak.', 'Sınav zor olacak mı?', 'olacak mı?', 'olacak mı?', { skill: 'be' }],
  ['fill', 'Kardeşim gelecek yıl on sekiz yaşında ol___.', 'acak', 'will be', 'ol-acak.', 'ol-acak.', { stem: 'ol', skill: 'be' }],
  ['tr', 'We’ll be ready at eight.', 'سنكون جاهزين في الثامنة.', 'Saat sekizde hazır olacağız.|Sekizde hazır olacağız.|Biz saat sekizde hazır olacağız.|Biz sekizde hazır olacağız.', { skill: 'be' }],
  ['tr', 'Is breakfast included?', 'هل الفطور مشمول؟', 'Kahvaltı dahil mi?', { skill: 'trip' }],
  ['tr', 'What will the weather be like tomorrow?', 'كيف سيكون الجو غدًا؟', 'Yarın hava nasıl olacak?|Hava yarın nasıl olacak?', { skill: 'be' }],
  ['fix', 'Yarın parti var olacak.', 'Yarın parti olacak.', 'Drop var.', 'احذف var.', { skill: 'there' }],
  ['fix', 'Yarın Bursa’dayacağım.', 'Yarın Bursa’da olacağım.', 'A place needs olacağım.', 'المكان يحتاج olacağım.', { skill: 'be' }],
  ['build', 'ben / bir gün / iyi / öğretmen', 'Bir gün iyi bir öğretmen olacağım.|Ben bir gün iyi bir öğretmen olacağım.|Bir gün iyi öğretmen olacağım.', 'Say your dream.', 'قل حلمك.', { skill: 'be' }]
],
dictation: [['Yarın hava nasıl olacak?', 'What will the weather be like tomorrow?', 'كيف سيكون الجو غدًا؟'], ['Akşam evde olacağız.', 'We’ll be at home this evening.', 'سنكون في البيت مساءً.'], ['Otelde internet olmayacak.', 'There won’t be internet at the hotel.', 'لن يكون هناك إنترنت في الفندق.']],
readMore: [
  ['mc', 'Which day would a tea lover like best?', [['the fourth', 'الرابع'], ['the first', 'الأول'], ['the fifth', 'الخامس']], 0, 'On the fourth day they see the tea gardens in Rize.', 'في اليوم الرابع يرون بساتين الشاي في ريزة.', { plain: true, pr: 'أي يوم سيحبه عاشق الشاي أكثر؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', '“Diyet olmayacak!” means …', [['we will eat a lot', 'سنأكل كثيرًا'], ['the food will be light', 'سيكون الطعام خفيفًا'], ['there is no food', 'لا يوجد طعام']], 0, 'Cheese, butter … the diet can wait.', 'جبن وزبدة … فلتنتظر الحمية.', { plain: true, pr: 'معنى \u200e“Diyet olmayacak!”\u200e هو …', ask: ['A phrase in its context', 'عبارة في سياقها'] }]
],
summary: { task: ['Close the text. Write where the family will be on each day, one short sentence each.', 'أغلق النص واكتب أين ستكون العائلة كل يوم، جملة قصيرة لكل يوم.'], model: 'Birinci gün Trabzon’da olacaklar. İkinci ve üçüncü gün Uzungöl’de kalacaklar. Dördüncü gün Rize’de çay bahçelerini görecekler. Beşinci gün eve dönecekler.' },
mission: { title: ['Three days somewhere', 'ثلاثة أيام في مكان ما'], task: ['Plan a short trip for you and two friends. Present it aloud, day by day, then write it.', 'خطط لرحلة قصيرة لك ولصديقين. اعرضها بصوت عالٍ يومًا بيوم ثم اكتبها.'],
  steps: [['Where and how you will travel', 'إلى أين وكيف ستسافرون'], ['Where you will be each day', 'أين ستكونون كل يوم'], ['The weather, and what you will take', 'الجو وماذا ستأخذون'], ['One thing there will not be', 'شيء لن يكون موجودًا'], ['How you will feel at the end', 'كيف ستكونون في النهاية']],
  model: 'Üç günlük Van gezisi. Birinci gün uçakla gideceğiz, öğlen Van’da olacağız. Hava serin olacak, bu yüzden kazak alacağız. İkinci gün gemiyle adaya gideceğiz, orada lokanta olmayacak, yemeğimizi hazırlayacağız. Üçüncü gün ünlü Van kahvaltısı olacak! Akşam evde olacağız, yorgun ama mutlu.' },
aloud: ['Akşam evde olacağım.', 'Hava nasıl olacak?', 'Kahvaltı dahil mi?', 'Tur kaç gün sürecek?'],
auto: { min: 45, need: [['any', 2, 'olacak|olacağım|olacağız|olmayacak', 'olacak twice', 'olacak مرتين'], ['any', 2, 'acağız|eceğiz|acağım|eceğim|acak|ecek|yacağız|yeceğiz', 'two plans', 'خطتان']] },
slips: [
  { who: 'ar', bad: 'Yarın hava güzel.', good: 'Yarın hava güzel olacak.', why: ['“Sa-yakūn” cannot be left out.', '«سيكون» لا تُحذف.'] },
  { who: 'en', bad: 'Orada olacak bir sınav.', good: 'Orada bir sınav olacak.', why: ['“There will be” comes last.', '«سيكون هناك» تأتي في النهاية.'] },
  { who: 'all', bad: 'var olacak, yok olacak', good: 'olacak, olmayacak', why: ['var and yok disappear in the future.', 'تختفي var و yok في المستقبل.'] },
  { who: 'all', bad: 'evdeyeceğim', good: 'evde olacağım', why: ['-(y)AcAk goes only on verbs.', '‎-(y)AcAk للأفعال فقط.'] }
],
test: [
  ['mc', 'Bu sene yaz çok kısa ___.', ['olacak', 'ıyacak', 'var'], 0, 'Adjective + olacak.', 'صفة + olacak.', { skill: 'be' }],
  ['mc', 'Dağda telefon ___, merak etme!', ['olmayacak', 'olacak değil', 'yok olacak'], 0, 'yok → olmayacak.', '‏yok ← olmayacak.', { skill: 'there' }],
  ['fill', 'Yarın akşam çok yorgun ol___.', 'acaksın', 'will be, sen', 'ol-acak-sın.', 'ol-acak-sın.', { stem: 'ol', skill: 'be' }],
  ['mc', 'You ask the agency about papers: …', ['Vize gerekli mi?', 'Valiz ağır mı?', 'Vize nasıldı?'], 0, 'gerekli: necessary.', '‏gerekli: لازم.', { pr: 'تسأل الوكالة عن الأوراق: …', skill: 'trip' }],
  ['do', 'Put it in the future', 'ضعها في المستقبل', 'Dün hava kötüydü.', 'Yarın hava kötü olacak.|Hava kötü olacak.', 'kötü olacak.', 'kötü olacak.', { skill: 'be' }],
  ['do', 'Say the opposite', 'قل العكس', 'Partide yemek olacak.', 'Partide yemek olmayacak.', 'olmayacak.', 'olmayacak.', { skill: 'there' }],
  ['tr', 'Will you be at home this evening? (sen)', 'هل ستكون في البيت هذا المساء؟', 'Bu akşam evde olacak mısın?|Sen bu akşam evde olacak mısın?|Akşam evde olacak mısın?', { skill: 'be' }],
  ['tr', 'Where will we stay?', 'أين سنقيم؟', 'Nerede kalacağız?|Biz nerede kalacağız?', { skill: 'trip' }],
  ['fix', 'Yarın hazır olacaksınız mı?', 'Yarın hazır olacak mısınız?', 'The person goes on mı.', 'الشخص على mı.', { skill: 'be' }],
  ['fix', 'Otelde havuz var olacak mı?', 'Otelde havuz olacak mı?', 'Drop var.', 'احذف var.', { skill: 'there' }]
],
recall: [['I’ll be at home.', 'سأكون في البيت.', 'Evde olacağım.'], ['The weather will be nice.', 'سيكون الجو جميلًا.', 'Hava güzel olacak.'], ['There won’t be a lesson tomorrow.', 'لن يكون هناك درس غدًا.', 'Yarın ders olmayacak.'], ['Will you be ready? (sen)', 'هل ستكون جاهزًا؟', 'Hazır olacak mısın?'], ['How many days will the tour take?', 'كم يومًا ستستغرق الجولة؟', 'Tur kaç gün sürecek?'], ['Is breakfast included?', 'هل الفطور مشمول؟', 'Kahvaltı dahil mi?'], ['It won’t be hard.', 'لن يكون صعبًا.', 'Zor olmayacak.']],
skills: { be: ['will be', 'سيكون'], there: ['there will be', 'سيكون هناك'], trip: ['travel questions', 'أسئلة السفر'] }
});
