/* C1 · 9A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-9a', {
tag: 'c1-ikileme', min: 90, sittings: 3,
can: [['Use fixed word pairs', 'أن تستخدم الأزواج اللفظية الثابتة'], ['Say “tea or something”: çay may', 'أن تقول «شاي أو شيء كهذا»: ‏çay may'], ['Paint with sounds: çıtır çıtır', 'أن ترسم بالأصوات: ‏çıtır çıtır'], ['Tell a joke with its point at the end', 'أن تحكي نكتة ونهايتها في آخرها']],
warm: [
  ['b1-a-a', ['fill', 'Çocuk koşa ___ geldi.', 'koşa', 'running', 'koşa koşa.', '‏koşa koşa: راكضًا.']],
  ['c1-cift-ettirgen', ['fill', 'Babam kilidi değiş___ti.', 'tirt', 'got it changed', 'değiş-tir-t-ti.', '‏değiş-tir-t-ti.']],
  ['a2-pekistirme', ['mc', 'Hava ___ sıcak.', ['sımsıcak', 'sırsıcak', 'sıcacık değil'], 0, 'sımsıcak: very warm.', '‏sımsıcak: دافئ جدًا.', { plain: true, ask: ['Choose the strengthened word', 'اختر الكلمة المؤكَّدة'], no: { 'sırsıcak': ['The letter is m.', 'الحرف هو m.'], 'sıcacık değil': ['That says the opposite.', 'هذه تقول العكس.'] } }]]
],
intro: {
  title: 'Yavaş yavaş anlat!', en: 'Tell it slowly!', ar: 'احكِها ببطء!',
  scene: ['Tomás wants to tell his first Turkish joke. Karim and Lina are the audience, and there is a bag of crisps.', 'يريد توماس أن يحكي نكتته الأولى بالتركية. كريم ولينا هما الجمهور، ومعهما كيس بطاطس.'],
  lines: [
    ['Tomás', 'Bir adam doktora gitmiş. Koşa koşa! Çünkü …', 'A man went to the doctor. Running! Because …', 'ذهب رجل إلى الطبيب. راكضًا! لأن …'],
    ['Lina', 'Yavaş yavaş anlat, heyecanlanma.', 'Tell it slowly, don’t get excited.', 'احكِها ببطء ولا تتحمس.'],
    ['Karim', '(çıtır çıtır cips yiyerek) Devam et, dinliyoruz.', '(crunching crisps) Go on, we’re listening.', '(يقرمش البطاطس) أكمل، نحن نستمع.'],
    ['Tomás', 'Doktor bey, demiş, her sabah aşağı yukarı on kahve içiyorum, gece gündüz uyuyamıyorum …', 'Doctor, he said, every morning I drink about ten coffees, and I can’t sleep day or night …', 'قال: يا دكتور، أشرب كل صباح نحو عشرة فناجين قهوة ولا أنام ليلًا ولا نهارًا …'],
    ['Lina', 'Ee?', 'And?', 'وبعد؟'],
    ['Tomás', 'Sonunu unuttum. Çay may içelim mi?', 'I’ve forgotten the end. Shall we have some tea or something?', 'نسيت النهاية. هل نشرب شايًا أو شيئًا؟'],
    ['Karim', 'En komik kısmı buydu!', 'That was the funniest part!', 'كان هذا أكثر جزء إضحاكًا!']
  ],
  notice: [
    ['mc', '“Aşağı yukarı on kahve” means …', [['about ten', 'نحو عشرة'], ['first down, then up', 'أسفل ثم أعلى'], ['exactly ten', 'عشرة تمامًا']], 0, 'Two opposites, one new meaning.', 'كلمتان متضادتان ومعنى واحد جديد.', { plain: true, pr: '\u200e“Aşağı yukarı on kahve”\u200e تعني …', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Tomás fıkrayı neden bitirmedi?', ['Sonunu unuttu', 'Cipsi bitti', 'Doktora gitti'], 0, '“Sonunu unuttum.”', '«Sonunu unuttum.» نسيت النهاية.']
  ]
},
rules: [
  { h: ['The same word twice', 'الكلمة نفسها مرتين'],
    p: [['yavaş yavaş (slowly, bit by bit), koşa koşa (running), sık sık (often), tatlı tatlı (sweetly). No comma, no ve.', '‏yavaş yavaş (ببطء، شيئًا فشيئًا)، ‏koşa koşa (راكضًا)، ‏sık sık (كثيرًا)، ‏tatlı tatlı (بحلاوة). دون فاصلة ودون ve.']],
    check: [['mc', 'Which is written correctly?', ['Yavaş yavaş yürüdü.', 'Yavaş, yavaş yürüdü.', 'Yavaş ve yavaş yürüdü.'], 0, 'No comma and no ve.', 'دون فاصلة ودون ve.', { pr: 'أيها مكتوبة صحيحًا؟', skill: 'pairs', no: { 'Yavaş, yavaş yürüdü.': ['No comma inside a pair.', 'لا فاصلة داخل الزوج.'], 'Yavaş ve yavaş yürüdü.': ['No ve inside a pair.', 'لا ve داخل الزوج.'] } }]] },
  { h: ['Two words, one meaning', 'كلمتان ومعنى واحد'],
    p: [['Synonyms: ses seda, güçlü kuvvetli. Opposites: aşağı yukarı (roughly), gece gündüz (day and night). Real + echo: eski püskü, çoluk çocuk. The order is fixed.', 'مترادفات: ‏ses seda, güçlü kuvvetli. متضادات: ‏aşağı yukarı (تقريبًا)، ‏gece gündüz (ليل نهار). كلمة + صدى: ‏eski püskü, çoluk çocuk. والترتيب ثابت.']],
    check: [['mc', 'Bana ___ bir ceket ver, bunu giyemem!', ['doğru dürüst', 'gece gündüz', 'çoluk çocuk'], 0, 'a proper one', 'سترة لائقة', { skill: 'pairs', no: { 'gece gündüz': ['That is “day and night”.', 'هذه «ليل نهار».'], 'çoluk çocuk': ['That is “wife and children, the family”.', 'هذه «الأهل والعيال».'] } }]] },
  { h: ['Sounds and pictures', 'أصوات وصور'],
    p: [['şırıl şırıl (water), gümbür gümbür (drums, thunder), çıtır çıtır (crisp bread), fısır fısır (whispering), tıklım tıklım (packed full).', '‏şırıl şırıl (ماء)، ‏gümbür gümbür (طبول ورعد)، ‏çıtır çıtır (خبز مقرمش)، ‏fısır fısır (همس)، ‏tıklım tıklım (مكتظ).']],
    check: [['mc', 'İki kız arkada ___ konuşuyordu.', ['fısır fısır', 'gümbür gümbür', 'şırıl şırıl'], 0, 'They whispered.', 'كانتا تتهامسان.', { skill: 'sound', no: { 'gümbür gümbür': ['Drums!', 'هذه للطبول!'], 'şırıl şırıl': ['Water flows like that.', 'هكذا يجري الماء.'] } }]] },
  { h: ['Tea or something: çay may', 'شاي أو شيء كهذا: ‏çay may'],
    p: [['Say the word again with m- in front: kitap mitap, para mara. If it begins with a vowel, just add m: ekmek mekmek. If it begins with m, say falan: masa falan.', 'كرر الكلمة مع m في أولها: ‏kitap mitap, para mara. وإن بدأت بحركة فأضف m فقط: ‏ekmek mekmek. وإن بدأت بـ m فقل falan: ‏masa falan.']],
    pair: [['Çay içelim.', 'Let’s have tea.', 'لنشرب الشاي.'], ['Çay may içelim.', 'Let’s have tea or something.', 'لنشرب شايًا أو شيئًا كهذا.']],
    check: [['mc', '“Bende ___ yok!” (money and the like)', ['para mara', 'para para', 'mara para'], 0, 'para, then mara.', '‏para ثم mara.', { pr: '\u200e“Bende ___ yok!”\u200e (مال وما شابه)', skill: 'pairs', no: { 'para para': ['The second one needs m-.', 'الثانية تحتاج m.'], 'mara para': ['The real word comes first.', 'الكلمة الحقيقية أولًا.'] } }]] },
  { h: ['Where the joke sits', 'أين تجلس النكتة'],
    p: [['Short sentences, -mIş, and the surprise in the very last word. Don’t explain it, and don’t laugh first.', 'جمل قصيرة و ‎-mIş والمفاجأة في آخر كلمة تمامًا. لا تشرحها ولا تضحك أولًا.']],
    check: [['mc', 'Which ending keeps the joke alive?', ['… Papağan da “Ben alıcıyım” demiş.', '… Papağan “Ben alıcıyım” demiş, çünkü almak istiyormuş.', '… Papağan bir şey demiş, çok komik!'], 0, 'The surprise is the last thing.', 'المفاجأة هي آخر شيء.', { pr: 'أي خاتمة تُبقي النكتة حية؟', skill: 'sound', no: { '… Papağan “Ben alıcıyım” demiş, çünkü almak istiyormuş.': ['Explained jokes die.', 'النكتة المشروحة تموت.'], '… Papağan bir şey demiş, çok komik!': ['What did it say?', 'ماذا قال؟'] } }]] }
],
graded: [
  { h: ['1. How?', '1. كيف؟'], ex: [['Çocuk ağlaya ağlaya eve geldi.', 'The child came home crying and crying.', 'أتى الطفل إلى البيت باكيًا.'], ['Sık sık görüşüyoruz.', 'We see each other often.', 'نلتقي كثيرًا.']] },
  { h: ['2. Fixed pairs', '2. أزواج ثابتة'], ex: [['Aşağı yukarı yüz kişi vardı.', 'There were roughly a hundred people.', 'كان هناك نحو مئة شخص.'], ['Üstünde eski püskü bir ceket vardı.', 'He was wearing a shabby old jacket.', 'كان يرتدي سترة بالية.']] },
  { h: ['3. Sounds, and m-', '3. أصوات، و m'], ex: [['Ekmek çıtır çıtır olmuş.', 'The bread has turned out nice and crisp.', 'صار الخبز مقرمشًا.'], ['Mum mum yok, el feneri var.', 'There are no candles or anything, there’s a torch.', 'لا شموع ولا شيء، هناك مصباح يدوي.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Kaç kişi geldi?', 'How many came?', 'كم شخصًا أتى؟'], ['— Aşağı yukarı elli.', 'About fifty.', 'نحو خمسين.'], ['— Elli mi?! Ev tıklım tıklım dolmuştur!', 'Fifty?! The house must have been packed!', 'خمسون؟! لا بد أن البيت كان مكتظًا!'], ['— Yok canım, kırk dokuzu dayımın fotoğrafıydı!', 'Oh no, forty-nine of them were photos of my uncle!', 'لا يا عزيزي، تسعة وأربعون منهم كانوا صورًا لخالي!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Yaşlı adam karanlıkta öyle bir espri yaptı ki altı yabancı ağlaya ağlaya güldü ve korku yavaş yavaş hafifledi.', 'In the dark the old man made such a joke that six strangers laughed until they cried, and the fear slowly grew lighter.', 'ألقى العجوز في الظلام نكتة جعلت ستة غرباء يضحكون حتى البكاء، فخفّ الخوف شيئًا فشيئًا.'], ['Doğru dürüst Türkçe konuşamadığım günlerde bile pazarcılarla şakalaşır, bol bol gülerdim.', 'Even in the days when I couldn’t speak proper Turkish I would joke with the market sellers and laugh a lot.', 'حتى في الأيام التي لم أكن أتكلم فيها تركية سليمة كنت أمازح الباعة وأضحك كثيرًا.']] }
],
coreNote: ['The laughing phrases are worth gold in conversation.', 'تعابير الضحك تساوي ذهبًا في المحادثة.'],
core: [
  { h: ['Humour', 'الفكاهة'], w: [['espri', [['esprili', 'witty', 'ظريف']], [['espri yapmak', 'to make a joke', 'يلقي نكتة']]], ['mizah', [['mizahı', 'his humour', 'فكاهته']], [['mizah duygusu', 'sense of humour', 'حس الفكاهة']]], ['gülmekten kırılmak', [['gülmekten kırıldık', 'we were in fits of laughter', 'متنا من الضحك']], [['gülmekten kırılmak', 'to be in fits of laughter', 'أن يموت من الضحك']]], ['şaka kaldırmak', [['şaka kaldırmaz', 'he can’t take a joke', 'لا يتقبل المزاح']], [['şaka kaldırmayan biri', 'somebody who can’t take a joke', 'شخص لا يتقبل المزاح']]], ['şakaya vurmak', [['şakaya vurdu', 'he laughed it off', 'حوّل الأمر إلى مزحة']], [['üzüntüsünü şakaya vurmak', 'to laugh off one’s sadness', 'يخفي حزنه بالمزاح']]]] },
  { h: ['Manners', 'آداب'], w: [['nezaket', [['nezaketen', 'out of politeness', 'من باب المجاملة']], [['nezaket göstermek', 'to be courteous', 'يُظهر لباقة']]], ['mazeret', [['mazereti var', 'he has an excuse', 'لديه عذر']], [['mazeret bulmak', 'to find an excuse', 'إيجاد عذر']]], ['tereddüt', [['tereddüt etti', 'he hesitated', 'تردد']], [['tereddüt etmeden', 'without hesitating', 'دون تردد']]]] },
  { h: ['Faces', 'وجوه'], w: [['gözlerinin içi gülmek', [['gözlerinin içi gülüyor', 'she is beaming', 'عيناها تضحكان']], [['Gözlerinin içi gülüyor.', 'You’re beaming with joy.', 'عيناك تضحكان من الفرح.']]], ['bıyık altından gülmek', [['bıyık altından güldü', 'he laughed up his sleeve', 'ضحك خفية']], [['bıyık altından gülmek', 'to laugh up one’s sleeve', 'الضحك خفية']]]] }
],
extra: [['fıkra', 'joke, funny story', 'نكتة، طرفة'], ['tıklım tıklım', 'packed full', 'مكتظ'], ['abur cubur', 'junk food', 'أطعمة غير مفيدة'], ['aşağı yukarı', 'roughly', 'تقريبًا'], ['doğru dürüst', 'proper(ly)', 'كما ينبغي'], ['sık sık', 'often', 'كثيرًا'], ['bol bol', 'plenty, a lot', 'بوفرة'], ['kahkaha', 'loud laughter', 'قهقهة']],
guided: [
  ['match', [['aşağı yukarı', 'roughly · تقريبًا'], ['eski püskü', 'shabby · بالٍ'], ['abur cubur', 'junk food · أطعمة غير مفيدة'], ['tıklım tıklım', 'packed · مكتظ'], ['çay may', 'tea or something · شاي أو نحوه']], 'Match the pair with its meaning.', 'صل الزوج بمعناه.'],
  ['mc', 'Dere ___ akıyordu.', ['şırıl şırıl', 'fısır fısır', 'eski püskü'], 0, 'The sound of water.', 'صوت الماء.', { skill: 'sound', hint: ['Listen to the water.', 'استمع إلى الماء.'], see: ['Ekmek çıtır çıtır olmuş.', 'The bread has turned out nice and crisp.', 'صار الخبز مقرمشًا.'], no: { 'fısır fısır': ['People whisper like that.', 'هكذا يهمس الناس.'], 'eski püskü': ['That is for old things.', 'هذه للأشياء القديمة.'] } }],
  ['fill', 'Sınavdan önce gece ___ çalıştı.', 'gündüz', 'the other half', 'gece gündüz.', '‏gece gündüz: ليل نهار.', { skill: 'pairs', hint: ['The opposite of night.', 'عكس الليل.'] }],
  ['order', 'Dedem masalları tatlı tatlı anlatırdı.', 'My grandfather used to tell tales sweetly.', 'كان جدي يحكي الحكايات بحلاوة.', { hint: ['The pair stands before the verb.', 'الزوج يأتي قبل الفعل.'] }],
  ['fill', 'Kahve ___ içer misin? (kahve gibi şeyler)', 'mahve', 'with m-', 'kahve mahve.', '‏kahve mahve: قهوة أو نحوها.', { skill: 'pairs', hint: ['Change the first letter.', 'غيّر الحرف الأول.'] }],
  ['mc', 'Bu evde ___ bir tencere yok!', ['doğru dürüst', 'güçlü kuvvetli', 'aşağı yukarı'], 0, 'not one proper pot', 'لا قدر لائقًا واحدًا', { skill: 'pairs', hint: ['You are complaining about the kitchen.', 'تشتكي من المطبخ.'], no: { 'güçlü kuvvetli': ['Strong people are like that.', 'هذه للأشخاص الأقوياء.'], 'aşağı yukarı': ['That is for numbers.', 'هذه للأعداد.'] } }],
  ['mc', '“masa” ile hangisi doğru?', ['masa falan', 'masa masa', 'masa basa'], 0, 'It begins with m already.', 'تبدأ بـ m أصلًا.', { skill: 'pairs', hint: ['m- can’t be added to m-.', 'لا يمكن إضافة m إلى m.'], no: { 'masa masa': ['That is “table by table”.', 'هذه «طاولة طاولة».'], 'masa basa': ['The echo letter is m.', 'حرف الصدى هو m.'] } }],
  ['mc', 'Bir fıkra anlatıyorsun. En iyi son: …', ['Kısa bir cümle, sonra sessizlik', 'Uzun bir açıklama', 'Önce kendin gülmek'], 0, 'The surprise needs room.', 'المفاجأة تحتاج مساحة.', { skill: 'sound', hint: ['What do good comedians do?', 'ماذا يفعل الكوميديون الجيدون؟'], no: { 'Uzun bir açıklama': ['Explained jokes die.', 'النكتة المشروحة تموت.'], 'Önce kendin gülmek': ['Leave the laughing to them.', 'اترك الضحك لهم.'] } }]
],
practice: [
  ['do', 'Say “roughly”', 'قل «تقريبًا»', 'yirmi kişi', 'aşağı yukarı yirmi kişi', 'The order is fixed.', 'الترتيب ثابت.', { skill: 'pairs' }],
  ['do', 'Add “or something” with m-', 'أضف «أو نحوه» بـ m', 'kitap', 'kitap mitap', 'k → m: mitap.', '‏k ← m: ‏mitap.', { skill: 'pairs' }],
  ['do', 'Do it running: koş-', 'افعلها راكضًا', 'Otobüse yetişti.', 'Otobüse koşa koşa yetişti.|Koşa koşa otobüse yetişti.', 'koşa koşa.', '‏koşa koşa: راكضًا.', { skill: 'pairs' }],
  ['fill', 'Salon ___ tıklım doluydu.', 'tıklım', 'packed', 'tıklım tıklım.', '‏tıklım tıklım: مكتظ.', { skill: 'sound' }],
  ['fill', 'Eski ___ bir arabası vardı.', 'püskü', 'the echo', 'eski püskü.', '‏eski püskü: بالٍ.', { skill: 'pairs' }],
  ['tr', 'We see each other often. (pair)', 'نلتقي كثيرًا.', 'Sık sık görüşüyoruz.|Biz sık sık görüşüyoruz.|Sık sık buluşuyoruz.', { skill: 'pairs' }],
  ['tr', 'He can’t take a joke.', 'لا يتقبل المزاح.', 'Şaka kaldırmıyor.|Şaka kaldırmaz.|O şaka kaldırmaz.|O şaka kaldırmıyor.', { skill: 'sound' }],
  ['tr', 'Shall we have some tea or something?', 'هل نشرب شايًا أو شيئًا كهذا؟', 'Çay may içelim mi?|Çay falan içelim mi?', { skill: 'pairs' }],
  ['fix', 'Yukarı aşağı on dakika sürer.', 'Aşağı yukarı on dakika sürer.', 'aşağı first.', '‏aşağı أولًا.', { skill: 'pairs' }],
  ['fix', 'Davullar gümbür, gümbür çalıyordu.', 'Davullar gümbür gümbür çalıyordu.', 'No comma.', 'دون فاصلة.', { skill: 'pairs' }],
  ['build', 'biz / fıkra / dinle- / gülmek- / kırıl- (-(y)IncA, geçmiş)', 'Fıkrayı dinleyince gülmekten kırıldık.|Biz fıkrayı dinleyince gülmekten kırıldık.', 'Say how good the joke was.', 'قل كم كانت النكتة جيدة.', { skill: 'sound' }]
],
dictation: [['Aşağı yukarı yüz kişi vardı.', 'There were roughly a hundred people.', 'كان هناك نحو مئة شخص.'], ['Yavaş yavaş anlat, dinliyorum.', 'Tell it slowly, I’m listening.', 'احكِ ببطء، أنا أستمع.'], ['Gülmekten kırıldık.', 'We were in fits of laughter.', 'متنا من الضحك.']],
readMore: [
  ['mc', '“Espri, korkuyu yok etmedi.” What did it do then?', [['It made the fear something shared', 'جعل الخوف شيئًا مشتركًا'], ['It opened the door', 'فتح الباب'], ['It made people angry', 'أغضب الناس']], 0, 'Six people held one end each.', 'أمسك كل من الستة بطرف منه.', { plain: true, pr: '\u200e“Espri, korkuyu yok etmedi.”\u200e فماذا فعلت النكتة إذن؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Why do they take the stairs in the end?', [['To be together a little longer', 'ليبقوا معًا مدة أطول'], ['The lift is broken again', 'تعطل المصعد ثانية'], ['Tevfik is in a hurry', 'توفيق مستعجل']], 0, 'The lift was working.', 'كان المصعد يعمل.', { plain: true, pr: 'لماذا يصعدون الدرج في النهاية؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. The lift, the joke, the twenty minutes, the week after. Use three pairs.', 'أغلق النص. المصعد، النكتة، الدقائق العشرون، الأسبوع التالي. استخدم ثلاثة أزواج.'], model: 'Hastanenin asansörü birden durdu ve altı yabancı karanlıkta kaldı. Yaşlı bir adam ameliyatıyla ilgili bir espri yapınca hepsi ağlaya ağlaya güldü. Aşağı yukarı yirmi dakika boyunca birbirlerini tanıdılar. Adam sonra koşa koşa ameliyata götürüldü. Ertesi hafta aynı saatte yine buluştular ve bu kez yavaş yavaş merdivenden çıktılar.' },
mission: { title: ['The day I laughed at myself', 'يوم ضحكت من نفسي'], task: ['Tell a funny mistake of yours in Turkish. Aloud first, twice: the second time shorter. Then write it. The surprise belongs in the last sentence.', 'احكِ خطأً مضحكًا لك في التركية. بصوت عالٍ مرتين، والثانية أقصر. ثم اكتبه. والمفاجأة في الجملة الأخيرة.'],
  steps: [['Where and when, in one sentence', 'أين ومتى في جملة واحدة'], ['What you wanted to say', 'ماذا أردت أن تقول'], ['What you said', 'ماذا قلت'], ['Faces and sounds: four pairs', 'وجوه وأصوات: أربعة أزواج'], ['The last sentence', 'الجملة الأخيرة']],
  model: 'İlk ayımda berbere gittim. Salon tıklım tıklımdı, televizyonda maç vardı. “Kısa kısa kes” demek istiyordum; gece gündüz o cümleyi çalışmıştım. Koltuğa oturdum, aynaya baktım ve gür bir sesle “Kısa kısa küs!” dedim. Berber makası indirdi. “Neden küseyim abi?” dedi. Arkadakiler kıkır kıkır gülmeye başladı. Ben de ne olduğunu anlamadan bol bol başımı salladım: “Evet, evet, küs!” Adam gerçekten küstü: Yarım saat boyunca hiç konuşmadan kesti. Hayatımın en huzurlu tıraşıydı. Şimdi her ay gidiyorum ve kapıdan girer girmez aynı şeyi söylüyorum.' },
aloud: ['Yavaş yavaş anlat.', 'Aşağı yukarı yüz kişi vardı.', 'Çay may içelim mi?', 'Gülmekten kırıldık.'],
auto: { min: 65, need: [['any', 3, 'yavaş yavaş|gece gündüz|aşağı yukarı|tıklım tıklım|koşa koşa|bol bol|kısa kısa|sık sık|doğru dürüst|eski püskü|kıkır kıkır|çıtır çıtır|fısır fısır|ağlaya ağlaya|abur cubur|gümbür gümbür', 'three pairs', 'ثلاثة أزواج']] },
slips: [
  { who: 'ar', bad: 'Yavaş ve yavaş', good: 'yavaş yavaş', why: ['As in “shwayya shwayya”: no “and”.', 'كما في «شوية شوية»: دون واو.'] },
  { who: 'en', bad: 'yukarı ve aşağı on (“up and down ten”)', good: 'aşağı yukarı on', why: ['“Roughly” is aşağı yukarı, always in this order.', '«تقريبًا» هي aşağı yukarı وبهذا الترتيب دائمًا.'] },
  { who: 'all', bad: 'para bara', good: 'para mara', why: ['The echo letter is always m.', 'حرف الصدى دائمًا m.'] },
  { who: 'all', bad: 'Müdürüm, rapor mapor hazır.', good: 'Müdürüm, rapor hazır.', why: ['m- sounds careless: not at work.', 'صيغة m تبدو مستهترة: ليست للعمل.'] }
],
test: [
  ['mc', 'Dolapta yalnız ___ var, yemek yok.', ['abur cubur', 'gece gündüz', 'güle güle'], 0, 'junk food', 'أطعمة غير مفيدة', { skill: 'pairs' }],
  ['mc', 'Gök gürültüsü ___ geldi.', ['gümbür gümbür', 'fısır fısır', 'şırıl şırıl'], 0, 'Thunder is loud.', 'الرعد صوته عالٍ.', { skill: 'sound' }],
  ['mc', 'Hangisi doğru?', ['gece gündüz', 'gündüz gece', 'gece ve gündüzlü'], 0, 'The order is fixed.', 'الترتيب ثابت.', { skill: 'pairs' }],
  ['mc', '“Bana hediye mediye alma.” The speaker …', [['wants no present or anything', 'لا يريد هدية ولا شيئًا'], ['wants two presents', 'يريد هديتين'], ['likes the present', 'أعجبته الهدية']], 0, 'm-: and things like that.', '‏m: وما شابه.', { plain: true, pr: '\u200e“Bana hediye mediye alma.”\u200e المتكلم …', skill: 'pairs' }],
  ['fill', 'Çocuklar güle ___ içeri girdi.', 'güle', 'laughing', 'güle güle: laughing.', '‏güle güle: ضاحكين.', { skill: 'pairs' }],
  ['fill', 'Çoluk ___ hep beraber pikniğe gittik.', 'çocuk', 'the other half', 'çoluk çocuk: the whole family.', '‏çoluk çocuk: العائلة كلها.', { skill: 'pairs' }],
  ['do', 'Add “or something” with m-', 'أضف «أو نحوه» بـ m', 'şeker', 'şeker meker', 'ş → m: meker.', '‏ş ← m: ‏meker.', { skill: 'pairs' }],
  ['tr', 'There were roughly fifty people.', 'كان هناك نحو خمسين شخصًا.', 'Aşağı yukarı elli kişi vardı.', { skill: 'pairs' }],
  ['tr', 'We were in fits of laughter.', 'متنا من الضحك.', 'Gülmekten kırıldık.|Biz gülmekten kırıldık.', { skill: 'sound' }],
  ['fix', 'Para bara istemem.', 'Para mara istemem.', 'The echo letter is m.', 'حرف الصدى هو m.', { skill: 'pairs' }]
],
recall: [['There were roughly a hundred people.', 'كان هناك نحو مئة شخص.', 'Aşağı yukarı yüz kişi vardı.'], ['Shall we have some tea or something?', 'هل نشرب شايًا أو شيئًا كهذا؟', 'Çay may içelim mi?'], ['Tell it slowly.', 'احكِ ببطء.', 'Yavaş yavaş anlat.'], ['We were in fits of laughter.', 'متنا من الضحك.', 'Gülmekten kırıldık.'], ['He can’t take a joke.', 'لا يتقبل المزاح.', 'Şaka kaldırmıyor.'], ['The hall was packed.', 'كانت القاعة مكتظة.', 'Salon tıklım tıklımdı.'], ['without hesitating', 'دون تردد', 'tereddüt etmeden']],
skills: { pairs: ['fixed pairs, m-', 'أزواج ثابتة، و m'], sound: ['sounds and laughter', 'أصوات وضحك'] }
});
