/* C1 · 7B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-7b', {
tag: 'c1-mis-oldugu', min: 85, sittings: 3,
can: [['Say formally “that I have done”', 'أن تقول رسميًا «الذي فعلته»'], ['Say “that you are listening to”', 'أن تقول «الذي تستمعون إليه»'], ['Choose olan or olduğu', 'أن تختار بين olan و olduğu'], ['Open an event with a short speech', 'أن تفتتح فعالية بكلمة قصيرة']],
warm: [
  ['c1-mis-olan', ['fill', 'Kaybolmakta ___ bir sanat.', 'olan', 'one word', '-mAktA olan.', '‎-mAktA olan: مستمر.']],
  ['b2-dik', ['fill', 'Oku___ kitap çok kalın. (ben)', 'duğum', 'that I am reading', 'oku-duğ-um.', 'oku-duğ-um.', { stem: 'oku' }]],
  ['c1-durumunda', ['tr', 'In case of fire use this door. (siz)', 'في حالة الحريق استخدموا هذا الباب.', 'Yangın durumunda bu kapıyı kullanınız.|Yangın durumunda bu kapıyı kullanın.|Yangın hâlinde bu kapıyı kullanınız.|Yangın hâlinde bu kapıyı kullanın.']]
],
intro: {
  title: 'Sayın yolcularımız', en: 'Dear passengers', ar: 'أعزاءنا الركاب',
  scene: ['On the ferry. The loudspeaker is speaking its best Turkish; Karim is translating it for Tomás.', 'على العبّارة. مكبّر الصوت يتكلم أفصح تركية، وكريم يترجمها لتوماس.'],
  lines: [
    ['Anons', 'Sayın yolcularımız, içinde bulunmakta olduğunuz gemi 1961 yılında yapılmıştır.', 'Dear passengers, the ship you are now on was built in 1961.', 'أعزاءنا الركاب، السفينة التي أنتم على متنها الآن بُنيت عام 1961.'],
    ['Tomás', 'Ne diyor?', 'What is he saying?', 'ماذا يقول؟'],
    ['Karim', '“Bu gemi eski” diyor.', 'He says, “This ship is old.”', 'يقول: «هذه السفينة قديمة».'],
    ['Anons', 'Göstermiş olduğunuz sabır için teşekkür ederiz.', 'We thank you for the patience you have shown.', 'نشكركم على الصبر الذي أبديتموه.'],
    ['Tomás', 'Peki bu?', 'And this?', 'وهذه؟'],
    ['Karim', '“Geç kaldık” diyor.', 'He says, “We’re late.”', 'يقول: «لقد تأخرنا».']
  ],
  notice: [
    ['mc', '“göstermiş olduğunuz sabır”. Who showed patience?', [['the passengers', 'الركاب'], ['the ship', 'السفينة'], ['Karim alone', 'كريم وحده']], 0, 'olduğ-unuz: you.', '‏olduğ-unuz: أنتم.', { plain: true, pr: '\u200e“göstermiş olduğunuz sabır”.\u200e مَن أبدى الصبر؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Gemi neden özür diliyor gibi?', ['Geç kaldığı için', 'Çok yeni olduğu için', 'Çayı bittiği için'], 0, 'Karim: “Geç kaldık” diyor.', 'كريم: يقول «لقد تأخرنا».']
  ]
},
rules: [
  { h: ['yazdığım and its formal sister', '‏yazdığım وأختها الرسمية'],
    p: [['yazdığım mektup: that I wrote or am writing. Make the time clear with olduğ- + person: yazmış olduğum (finished), yazmakta olduğum (in progress).', '‏yazdığım mektup: التي كتبتها أو أكتبها. أظهر الزمن بـ olduğ- + الشخص: ‏yazmış olduğum (منتهية)، ‏yazmakta olduğum (مستمرة).']],
    parts: [[[['göster', 's', 'show', 'يُبدي'], ['miş', 't', 'done', 'تم'], ['olduğ', 'n', 'that', 'الذي'], ['unuz', 'o', 'you', 'أنتم']], 'that you have shown', 'الذي أبديتموه']],
    check: [['mc', 'Bize ___ olduğunuz mektup ulaştı. (siz)', ['yollamış', 'yollayan', 'yolladı'], 0, 'A finished action by you.', 'فعل منتهٍ قمتم به.', { skill: 'form', no: { 'yollayan': ['Before olduğunuz stands a tense.', 'قبل olduğunuz يأتي زمن.'], 'yolladı': ['-DI never stands before ol-.', '‎-DI لا تأتي قبل ol-.'] } }]] },
  { h: ['In progress: dinlemekte olduğunuz', 'مستمر: ‏dinlemekte olduğunuz'],
    p: [['The voice of radios, planes and museums: Dinlemekte olduğunuz eser 1890’da bestelendi. In everyday Turkish: dinlediğiniz şarkı.', 'صوت الإذاعات والطائرات والمتاحف: ‏Dinlemekte olduğunuz eser 1890’da bestelendi.‎ وبالتركية اليومية: ‏dinlediğiniz şarkı.']],
    pair: [['Dinlediğin şarkı ne?', 'What’s the song you’re listening to? (to a friend)', 'ما الأغنية التي تستمع إليها؟ (لصديق)'], ['Dinlemekte olduğunuz eser Itrî’ye aittir.', 'The work you are listening to is by Itrî. (radio)', 'العمل الذي تستمعون إليه للعطري. (إذاعة)']],
    check: [['mc', 'Müze rehberi: “Önünde ___ olduğunuz vazo iki bin yaşında.”', ['durmakta', 'duran', 'durdu'], 0, 'Right now, formally.', 'الآن وبأسلوب رسمي.', { skill: 'form', no: { 'duran': ['Before olduğunuz stands a tense.', 'قبل olduğunuz يأتي زمن.'], 'durdu': ['-DI never stands before ol-.', '‎-DI لا تأتي قبل ol-.'] } }]] },
  { h: ['olan or olduğum?', '‏olan أم olduğum؟'],
    p: [['Does the noun do it? → olan: mektubu yazmış olan kişi. Does somebody else do it? → olduğu + person: kişinin yazmış olduğu mektup.', 'هل الاسم هو الفاعل؟ ← ‏olan: ‏mektubu yazmış olan kişi. هل الفاعل غيره؟ ← ‏olduğu + الشخص: ‏kişinin yazmış olduğu mektup.']],
    check: [['mc', 'Bu köprüyü yapmış ___ mimar kör olmuş.', ['olan', 'olduğu', 'olduğum'], 0, 'The architect did it: olan.', 'المهندس هو الفاعل: ‏olan.', { skill: 'who', no: { 'olduğu': ['Then: mimarın yapmış olduğu köprü.', 'عندها: ‏mimarın yapmış olduğu köprü.'], 'olduğum': ['Did you build it?', 'هل بنيته أنت؟'] } }]] },
  { h: ['Still to come: izleyeceğiniz', 'لم يأتِ بعد: ‏izleyeceğiniz'],
    p: [['izleyecek olduğunuz exists, but it is rare. Say izleyeceğiniz film (B2): shorter and better.', '‏izleyecek olduğunuz موجودة لكنها نادرة. قل ‏izleyeceğiniz film ‏(B2): أقصر وأفضل.']],
    check: [['mc', 'The more natural one: “Az sonra ___ oyun bir komedidir.”', ['izleyeceğiniz', 'izleyecek olduğunuz', 'izlemiş olduğunuz'], 0, 'Shorter and natural.', 'أقصر وطبيعية.', { pr: 'الأكثر طبيعية: ‏“Az sonra ___ oyun bir komedidir.”', skill: 'style', no: { 'izleyecek olduğunuz': ['Correct, but heavy.', 'صحيحة لكنها ثقيلة.'], 'izlemiş olduğunuz': ['They haven’t seen it yet.', 'لم يشاهدوها بعد.'] } }]] },
  { h: ['A dose for a speech', 'الجرعة المناسبة لكلمة'],
    p: [['Welcome → what stands here → who gave it → one little story → thanks. Two or three formal forms are enough: too many, and you sound like the loudspeaker.', 'ترحيب ← ماذا يوجد هنا ← مَن أعطاه ← قصة صغيرة ← شكر. صيغتان رسميتان أو ثلاث تكفي، وإلا بدوت كمكبّر الصوت.']],
    check: [['mc', 'To a friend about her cake: …', ['Yaptığın kek çok güzel.', 'Yapmış olduğun kek çok güzel.', 'Yapmakta olduğunuz kek çok güzel.'], 0, 'At home the short form.', 'في البيت الصيغة القصيرة.', { pr: 'لصديقة عن كعكتها: …', skill: 'style', no: { 'Yapmış olduğun kek çok güzel.': ['As if you were opening an exhibition.', 'كأنك تفتتح معرضًا.'], 'Yapmakta olduğunuz kek çok güzel.': ['And it isn’t even in the oven.', 'وهي ليست حتى في الفرن.'] } }]] }
],
graded: [
  { h: ['1. Finished', '1. منتهٍ'], ex: [['Göstermiş olduğunuz ilgiye teşekkür ederiz.', 'We thank you for the interest you have shown.', 'نشكركم على الاهتمام الذي أبديتموه.'], ['Yazmış olduğum mektup geri geldi.', 'The letter I had written came back.', 'عادت الرسالة التي كتبتها.']] },
  { h: ['2. In progress', '2. مستمر'], ex: [['Okumakta olduğum kitap çok eski.', 'The book I am reading is very old.', 'الكتاب الذي أقرؤه قديم جدًا.'], ['İçinde yaşamakta olduğumuz çağ hızlı değişiyor.', 'The age we are living in is changing fast.', 'العصر الذي نعيش فيه يتغير بسرعة.']] },
  { h: ['3. The same, every day', '3. الشيء نفسه يوميًا'], ex: [['Gösterdiğin ilgi için sağ ol.', 'Thanks for the interest you’ve shown.', 'شكرًا على اهتمامك.'], ['Okuduğum kitap çok eski.', 'The book I’m reading is very old.', 'الكتاب الذي أقرؤه قديم جدًا.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Aramakta olduğunuz kişiye şu anda ulaşılamıyor.', 'The person you are calling cannot be reached at the moment.', 'لا يمكن الوصول إلى الشخص الذي تتصلون به الآن.'], ['— Kerem, sesini tanıdım!', 'Kerem, I recognised your voice!', 'كرم، عرفت صوتك!'], ['— Lütfen daha sonra tekrar deneyiniz …', 'Please try again later …', 'يُرجى المحاولة لاحقًا …'], ['— Pizza aldım.', 'I’ve got pizza.', 'اشتريت بيتزا.'], ['— Neredesin?', 'Where are you?', 'أين أنت؟']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Yıllar önce kendi elleriyle yapmış olduğu dolap, bugün kütüphanenin en çok ziyaret edilen köşesinde duruyor.', 'The cupboard she had made with her own hands years ago now stands in the most visited corner of the library.', 'الخزانة التي صنعتها بيديها قبل سنوات تقف اليوم في أكثر ركن يُزار في المكتبة.'], ['Bakmakta olduğunuz ayakkabıları giymiş olan postacı, kırk yılda dünyanın çevresini iki kez dolaşmıştır.', 'The postman who wore the shoes you are looking at walked twice round the world in forty years.', 'ساعي البريد الذي لبس الحذاء الذي تنظرون إليه دار حول العالم مرتين في أربعين عامًا.']] }
],
coreNote: ['People and branches of art.', 'أهل الفن وفروعه.'],
core: [
  { h: ['Who makes it?', 'مَن يصنعه؟'], w: [['heykeltıraş', [['heykeltıraşı', 'its sculptor', 'نحّاته']], [['genç bir heykeltıraş', 'a young sculptor', 'نحّاتة شابة']]], ['besteci', [['bestecisi', 'its composer', 'ملحّنه']], [['ünlü bir besteci', 'a famous composer', 'ملحّن مشهور']]], ['yontucu', [['yontucusu', 'its carver', 'ناحته']], [['taş yontucusu', 'a stone carver', 'نحّات حجر']]], ['atölye', [['atölyede', 'in the studio', 'في الورشة']], [['ressamın atölyesi', 'the painter’s studio', 'مرسم الرسام']]]] },
  { h: ['Branches', 'الفروع'], w: [['mimari', [['mimarisi', 'its architecture', 'عمارته']], [['Osmanlı mimarisi', 'Ottoman architecture', 'العمارة العثمانية']]], ['edebiyat', [['edebiyatı', 'its literature', 'أدبه']], [['çocuk edebiyatı', 'children’s literature', 'أدب الأطفال']]], ['gösteri sanatları', [['gösteri', 'show, performance', 'عرض']], [['gösteri sanatları merkezi', 'performing arts centre', 'مركز الفنون الأدائية']]], ['çağdaş', [['çağdaşı', 'his contemporary', 'معاصره']], [['çağdaş sanat', 'contemporary art', 'الفن المعاصر']]]] }
],
extra: [['sayın', 'dear, esteemed', 'المحترم'], ['konuk', 'guest', 'ضيف'], ['ilgi', 'interest', 'اهتمام'], ['sabır', 'patience', 'صبر'], ['emek', 'work, effort', 'جهد'], ['raf', 'shelf', 'رف'], ['zanaat', 'craft', 'حِرفة'], ['eser', 'work (of art)', 'عمل فني']],
guided: [
  ['match', [['yazdığım mektup', 'everyday · يومية'], ['yazmış olduğum mektup', 'formal, finished · رسمية منتهية'], ['yazmakta olduğum mektup', 'formal, in progress · رسمية مستمرة'], ['yazacağım mektup', 'still to come · لم تأتِ بعد'], ['mektubu yazmış olan kişi', 'the person did it · الشخص هو الفاعل']], 'Match the form with its job.', 'صل الصيغة بوظيفتها.'],
  ['fill', 'Yaşamakta olduğu___ ev babamdan kaldı. (ben)', 'm', 'ben', 'olduğu-m.', 'olduğu-m.', { stem: 'olduğu', skill: 'form', hint: ['babamdan: my father.', '‏babamdan: من أبي أنا.'] }],
  ['mc', 'Kazanmış ___ ödülü öğrencilerinize verdiniz. (siz)', ['olduğunuz', 'olan', 'olduğu'], 0, 'You won it.', 'أنتم فزتم بها.', { skill: 'who', hint: ['Who won the prize?', 'مَن فاز بالجائزة؟'], see: ['Göstermiş olduğunuz ilgiye teşekkür ederiz.', 'We thank you for the interest you have shown.', 'نشكركم على الاهتمام الذي أبديتموه.'], no: { 'olan': ['The prize didn’t win anything.', 'الجائزة لم تفز بشيء.'], 'olduğu': ['That is “he”.', 'هذه «هو».'] } }],
  ['order', 'Bakmakta olduğunuz tablo bitmemiştir.', 'The picture you are looking at is unfinished.', 'اللوحة التي تنظرون إليها غير مكتملة.', { hint: ['Everything about the picture stands before tablo.', 'كل ما يصف اللوحة يأتي قبل tablo.'] }],
  ['mc', 'Bu besteyi yapmış ___ genç kız sağır.', ['olan', 'olduğu', 'olduğunuz'], 0, 'The girl did it: olan.', 'الفتاة هي الفاعل: ‏olan.', { skill: 'who', hint: ['Does the noun do it?', 'هل الاسم هو الفاعل؟'], no: { 'olduğu': ['Then: kızın yapmış olduğu beste.', 'عندها: ‏kızın yapmış olduğu beste.'], 'olduğunuz': ['Did you do it?', 'هل فعلتموها أنتم؟'] } }],
  ['fill', 'Kaybetmiş oldu___ çantayı bir çocuk bulmuş. (siz)', 'ğunuz', 'siz', 'oldu-ğ-unuz.', 'oldu-ğ-unuz.', { stem: 'oldu', skill: 'form', hint: ['your bag', 'حقيبتكم'] }],
  ['mc', 'Arkadaşına nasıl söylersin? “___ film nasıldı?”', ['İzlediğin', 'İzlemiş olduğunuz', 'İzlemekte olduğun'], 0, 'The short form for friends.', 'الصيغة القصيرة للأصدقاء.', { skill: 'style', hint: ['No loudspeaker at home!', 'لا مكبّر صوت في البيت!'], no: { 'İzlemiş olduğunuz': ['As if on the radio.', 'كأنك في الإذاعة.'], 'İzlemekte olduğun': ['nasıldı? The film is over.', '‏nasıldı? انتهى الفيلم.'] } }],
  ['mc', 'Bir sergi açıyorsun. İlk cümle: …', ['Değerli konuklar, hoş geldiniz.', 'Arkadaşlar, başlıyoruz işte.', 'Bakmakta olduğunuz ben, Lina.'], 0, 'A greeting, simple and warm.', 'تحية بسيطة ودافئة.', { skill: 'style', hint: ['First greet the guests.', 'رحّب بالضيوف أولًا.'], no: { 'Arkadaşlar, başlıyoruz işte.': ['Too casual for guests.', 'عفوية أكثر من اللازم للضيوف.'], 'Bakmakta olduğunuz ben, Lina.': ['That is only funny.', 'هذه مضحكة فقط.'] } }]
],
practice: [
  ['do', 'Make it formal, finished', 'اجعلها رسمية منتهية', 'verdiğiniz bilgiler', 'vermiş olduğunuz bilgiler', 'vermiş olduğunuz.', '‏vermiş olduğunuz.', { skill: 'form' }],
  ['do', 'Make it formal, in progress', 'اجعلها رسمية مستمرة', 'dinlediğiniz program', 'dinlemekte olduğunuz program', 'dinlemekte olduğunuz.', '‏dinlemekte olduğunuz.', { skill: 'form' }],
  ['do', 'Say it to a friend (sen)', 'قلها لصديق', 'göndermiş olduğunuz fotoğraf', 'gönderdiğin fotoğraf', 'gönderdiğin.', '‏gönderdiğin.', { skill: 'style' }],
  ['do', 'Begin with the letter', 'ابدأ بالرسالة', 'mektubu yazmış olan kadın', 'kadının yazmış olduğu mektup|kadının yazdığı mektup', 'kadın-ın … olduğ-u.', '‏kadın-ın … olduğ-u.', { skill: 'who' }],
  ['fill', 'Üzerinde çalışmakta olduğu___ proje bitiyor. (biz)', 'muz', 'biz', 'olduğu-muz.', 'olduğu-muz.', { stem: 'olduğu', skill: 'form' }],
  ['fill', 'Bu türküyü derlemiş ___ öğretmen hâlâ yaşıyor.', 'olan', 'olan or olduğu?', 'The teacher did it: olan.', 'المعلم هو الفاعل: ‏olan.', { skill: 'who' }],
  ['tr', 'We thank you for the patience you have shown. (siz, -mIş olduğu)', 'نشكركم على الصبر الذي أبديتموه.', 'Göstermiş olduğunuz sabra teşekkür ederiz.|Göstermiş olduğunuz sabır için teşekkür ederiz.', { skill: 'form' }],
  ['tr', 'the book that I am reading (-mAktA)', 'الكتاب الذي أقرؤه الآن', 'okumakta olduğum kitap', { skill: 'form' }],
  ['fix', 'Ben çizmiş olan resim kayboldu.', 'Çizmiş olduğum resim kayboldu.|Benim çizmiş olduğum resim kayboldu.|Çizdiğim resim kayboldu.', 'I drew it: olduğum.', 'أنا رسمتها: ‏olduğum.', { skill: 'who' }],
  ['fix', 'Beklemekte olan otobüs gelmedi. (the bus we are waiting for)', 'Beklemekte olduğumuz otobüs gelmedi.|Beklediğimiz otobüs gelmedi.', 'We are waiting: olduğumuz.', 'نحن ننتظر: ‏olduğumuz.', { skill: 'who' }],
  ['build', 'siz / içinde / bulun- / salon / 1923 / yap- (-mAktA olduğu; -mIştIr, edilgen)', 'İçinde bulunmakta olduğunuz salon 1923’te yapılmıştır.|İçinde bulunmakta olduğunuz salon 1923 yılında yapılmıştır.', 'You are a museum guide.', 'أنت مرشد في متحف.', { skill: 'form' }]
],
dictation: [['Göstermiş olduğunuz ilgiye teşekkür ederiz.', 'We thank you for the interest you have shown.', 'نشكركم على الاهتمام الذي أبديتموه.'], ['Okumakta olduğum kitap çok eski.', 'The book I am reading is very old.', 'الكتاب الذي أقرؤه قديم جدًا.'], ['Bakmakta olduğunuz tablo bitmemiştir.', 'The picture you are looking at is unfinished.', 'اللوحة التي تنظرون إليها غير مكتملة.']],
readMore: [
  ['mc', 'Why does the writer stand silently in front of the shelf?', [['He listens, as the composer wanted', 'يصغي كما أراد الملحّن'], ['He has forgotten the title', 'نسي العنوان'], ['He is tired', 'هو متعب']], 0, 'The music is the silence in the room.', 'الموسيقى هي صمت المكان.', { plain: true, pr: 'لماذا يقف الكاتب صامتًا أمام الرف؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', 'What does the text say about classes and labels?', [['They help until something real comes along', 'تفيد حتى يأتي شيء حقيقي'], ['They are never needed', 'لا حاجة إليها أبدًا'], ['Children should make them all', 'على الأطفال وضعها كلها']], 0, 'One shoe destroys the whole order.', 'حذاء واحد يهدم النظام كله.', { plain: true, pr: 'ماذا يقول النص عن التصنيفات والملصقات؟', ask: ['Main idea', 'الفكرة الرئيسية'] }]
],
summary: { task: ['Close the text. The task, the problem, the old cupboard, the eighth shelf. Use one formal form with olduğu.', 'أغلق النص. المهمة، المشكلة، الخزانة القديمة، الرف الثامن. استخدم صيغة رسمية واحدة مع olduğu.'], model: 'Yazar kütüphanede sanat kitaplarını yedi rafa yerleştirdi. Bir ayakkabı ustasını anlatan kitap hiçbir rafa uymadı. Müdür ona, yıllar önce yapmış olduğu bir dolabı gösterdi; hiçbir yere sığmayan kitapları oraya koyarmış. Şimdi girişte sekizinci bir raf var ve adını çocuklar koydu. Ayakkabı kitabı ise orada hiç durmuyor, çünkü hep birinin evinde.' },
mission: { title: ['The opening', 'الافتتاح'], task: ['You are opening a tiny exhibition: five things from your own life on a table. Give the speech aloud, standing. Then write it.', 'تفتتح معرضًا صغيرًا: خمسة أشياء من حياتك على طاولة. ألقِ الكلمة واقفًا بصوت عالٍ، ثم اكتبها.'],
  steps: [['Greeting', 'التحية'], ['The table: … -mAktA olduğunuz', 'الطاولة: ‏… -mAktA olduğunuz'], ['One thing and its story', 'شيء وقصته'], ['Who gave or made it: … -mIş olduğu / olan', 'مَن أعطاه أو صنعه: ‏… -mIş olduğu / olan'], ['Thanks, and one small request', 'شكر وطلب صغير']],
  model: 'Değerli konuklar, hoş geldiniz. Önünde durmakta olduğunuz masa benim mutfak masam; bu sabah üstünde kahvaltı ettim. Üzerinde beş eşya var. Şu anahtar artık hiçbir kapıyı açmıyor. Şu taş, kardeşimin bana denizden getirmiş olduğu ilk hediye. En sağda bir otobüs bileti duruyor: Onu kesmiş olan şoför bana “Hoş geldin” demişti; bu şehirde duyduğum ilk cümleydi. Bilet için değil, o cümle için sakladım. Göstermiş olduğunuz ilgiye teşekkür ederim. Küçük bir ricam var: Çıkarken cebinize bakın. Belki sizin serginiz de oradadır.' },
aloud: ['Göstermiş olduğunuz ilgiye teşekkür ederiz.', 'Değerli konuklar, hoş geldiniz.', 'Okuduğum kitap çok eski.', 'Dinlemekte olduğunuz eser 1890’da bestelendi.'],
auto: { min: 65, need: [['in', 2, 'olduğu|olduğum|olduğun|olan', 'olduğu, olan', '‏olduğu, olan'], ['end', 1, 'makta|mekte|mış|miş|muş|müş', '-mAktA or -mIş', '‎-mAktA أو ‎-mIş']] },
slips: [
  { who: 'ar', bad: 'Kitap ki okumaktayım', good: 'okumakta olduğum kitap', why: ['No “alladhī” after the noun: everything stands before it.', 'لا «الذي» بعد الاسم: كل شيء قبله.'] },
  { who: 'en', bad: 'Göstermiş olan ilginize teşekkürler', good: 'Göstermiş olduğunuz ilgiye teşekkürler', why: ['You showed it: olduğunuz, not olan.', 'أنتم أبديتموه: ‏olduğunuz لا olan.'] },
  { who: 'all', bad: 'Anne, yapmış olduğun çorba çok güzel.', good: 'Anne, yaptığın çorba çok güzel.', why: ['At home the short form.', 'في البيت الصيغة القصيرة.'] },
  { who: 'all', bad: 'yazdı olduğum', good: 'yazmış olduğum', why: ['Before ol-: -mIş, never -DI.', 'قبل ol-: ‏‎-mIş لا ‎-DI.'] }
],
test: [
  ['mc', 'Uçakta: “Şu anda ___ olduğumuz şehir Konya’dır.”', ['geçmekte', 'geçen', 'geçti'], 0, 'In progress, formal.', 'مستمر ورسمي.', { skill: 'form' }],
  ['mc', 'Bu binayı bağışlamış ___ kadın adını söylemedi.', ['olan', 'olduğu', 'olduğunuz'], 0, 'The woman did it.', 'المرأة هي الفاعل.', { skill: 'who' }],
  ['mc', 'Bağışlamış ___ kitaplar için teşekkür ederiz. (siz)', ['olduğunuz', 'olan', 'olduğum'], 0, 'You did it.', 'أنتم الفاعلون.', { skill: 'who' }],
  ['mc', 'Hangisi bir kafede arkadaşa söylenir?', ['İçtiğin kahve soğudu.', 'İçmekte olduğunuz kahve soğumuştur.', 'İçmiş olduğun kahve soğumakta.'], 0, 'The short form.', 'الصيغة القصيرة.', { skill: 'style' }],
  ['fill', 'İmzalamış oldu___ belgeyi saklayınız. (siz)', 'ğunuz', 'siz', 'oldu-ğ-unuz.', 'oldu-ğ-unuz.', { stem: 'oldu', skill: 'form' }],
  ['fill', 'Aramakta olduğu___ kitabı sonunda buldum. (ben)', 'm', 'ben', 'olduğu-m.', 'olduğu-m.', { stem: 'olduğu', skill: 'form' }],
  ['do', 'Make it formal, finished', 'اجعلها رسمية منتهية', 'yaptığınız yardım', 'yapmış olduğunuz yardım', 'yapmış olduğunuz.', '‏yapmış olduğunuz.', { skill: 'form' }],
  ['tr', 'The work you are listening to is very old. (siz, eser)', 'العمل الذي تستمعون إليه قديم جدًا.', 'Dinlemekte olduğunuz eser çok eski.|Dinlemekte olduğunuz eser çok eskidir.|Dinlediğiniz eser çok eski.', { skill: 'form' }],
  ['tr', 'The letter I had written came back. (-mIş olduğu)', 'عادت الرسالة التي كتبتها.', 'Yazmış olduğum mektup geri geldi.|Benim yazmış olduğum mektup geri geldi.', { skill: 'form' }],
  ['fix', 'Siz yollamış olan paket geldi.', 'Yollamış olduğunuz paket geldi.|Sizin yollamış olduğunuz paket geldi.|Yolladığınız paket geldi.', 'You sent it: olduğunuz.', 'أنتم أرسلتموه: ‏olduğunuz.', { skill: 'who' }]
],
recall: [['We thank you for the interest you have shown. (formal)', 'نشكركم على الاهتمام الذي أبديتموه.', 'Göstermiş olduğunuz ilgiye teşekkür ederiz.'], ['The picture you are looking at is unfinished. (formal)', 'اللوحة التي تنظرون إليها غير مكتملة.', 'Bakmakta olduğunuz tablo bitmemiştir.'], ['Dear guests, welcome.', 'ضيوفنا الأعزاء، أهلًا بكم.', 'Değerli konuklar, hoş geldiniz.'], ['the soup you made (to your mother)', 'الحساء الذي أعددتِه', 'yaptığın çorba'], ['the person who wrote the letter (formal, finished)', 'الشخص الذي كتب الرسالة', 'mektubu yazmış olan kişi'], ['contemporary art', 'الفن المعاصر', 'çağdaş sanat'], ['the painter’s studio', 'مرسم الرسام', 'ressamın atölyesi']],
skills: { form: ['the formal form', 'الصيغة الرسمية'], who: ['olan or olduğu', '‏olan أو olduğu'], style: ['the right dose', 'الجرعة المناسبة'] }
});
