/* B1 · 2B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b1-2b', {
tag: 'b1-is', min: 95, sittings: 4,
can: [['Describe the way someone does something', 'أن تصف طريقة شخص في فعل شيء'], ['Tell a success story with a turning point', 'أن تروي قصة نجاح فيها نقطة تحول'], ['Recognise words like giriş, satış, anlayış', 'أن تتعرف على كلمات مثل giriş و satış و anlayış'], ['Talk about aims and obstacles', 'أن تتحدث عن الأهداف والعقبات']],
warm: [
  ['b1-mak-ma', ['suf', 'Annem çiçek yetiştir___ seviyor.', 'meyi', ['meyi', 'mayı', 'meye', 'mekten'], 'sevmek: -meyi.', '‏sevmek: ‎-meyi.', { stem: 'yetiştir' }]],
  ['b1-mak-ma', ['tr', 'I want you to come. (sen)', 'أريد أن تأتي.', 'Gelmeni istiyorum.|Senin gelmeni istiyorum.']],
  ['a2-lik', ['mc', 'güzel → beauty', ['güzellik', 'güzelli', 'güzelce'], 0, '-lik makes a quality.', '‎-lik تصنع صفة مجردة.', { pr: '‏güzel ← جمال' }]]
],
intro: {
  title: 'Onu gülüşünden tanıdım', en: 'I knew her by her smile', ar: 'عرفتها من ابتسامتها',
  scene: ['Selin sees an old lady at a market stall and stops.', 'ترى سيلين سيدة مسنة عند بسطة في السوق فتتوقف.'],
  lines: [
    ['Selin', 'Affedersiniz, siz Hatice Öğretmen misiniz?', 'Excuse me, are you Hatice, my old teacher?', 'عفوًا، هل أنتِ المعلمة خديجة؟'],
    ['Hatice Hanım', 'Evet kızım. Sen beni nasıl tanıdın?', 'Yes, my girl. How did you recognise me?', 'نعم يا بنتي. كيف عرفتِني؟'],
    ['Selin', 'Gülüşünüzden! Bakışınız da hiç değişmemiş.', 'By your smile! And the look in your eyes hasn’t changed at all.', 'من ابتسامتك! ونظرتك لم تتغير أبدًا.'],
    ['Hatice Hanım', 'Ama yürüyüşüm değişti. Artık yavaşım.', 'But my walk has changed. I’m slow now.', 'لكن مشيتي تغيرت. صرت بطيئة.'],
    ['Selin', 'Burada ne satıyorsunuz?', 'What are you selling here?', 'ماذا تبيعين هنا؟'],
    ['Hatice Hanım', 'Kendi reçellerimi. Satışlar iyi! Emeklilik benim için bir bitiş değil, bir başlangıç oldu.', 'My own jams. Sales are good! For me retirement wasn’t an end but a beginning.', 'مربياتي. المبيعات جيدة! لم يكن التقاعد نهاية لي بل بداية.']
  ],
  notice: [
    ['mc', 'gül-üş, bak-ış, yürü-yüş. What do they name?', [['the way of doing it', 'طريقة الفعل'], ['the person', 'الشخص'], ['the place', 'المكان']], 0, 'the way she smiles, looks, walks.', 'طريقة ابتسامها ونظرتها ومشيتها.', { plain: true, pr: '‏gül-üş, bak-ış, yürü-yüş.‎ ماذا تسمّي؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Hatice Hanım şimdi ne yapıyor?', ['Reçel satıyor.', 'Ders veriyor.', 'Hastanede yatıyor.'], 0, '“Kendi reçellerimi.”', '«Kendi reçellerimi.»']
  ]
},
rules: [
  { h: ['The way of doing: -(y)Iş', 'طريقة الفعل: ‎-(y)Iş'],
    p: [['Verb + -ış / -iş / -uş / -üş, after a vowel -yış / -yiş / -yuş / -yüş: bakış, gülüş, konuşuş, yürüyüş. Usually with a possessive: gülüşün, the way you smile.', 'الفعل + ‎-ış / -iş / -uş / -üş، وبعد حركة ‎-yış / -yiş / -yuş / -yüş: ‏bakış, gülüş, konuşuş, yürüyüş.‎ وغالبًا مع لاحقة ملكية: ‏gülüşün طريقة ابتسامك.']],
    parts: [[[['gül', 's', 'laugh, smile', 'يضحك، يبتسم'], ['üş', 'n', 'way of', 'طريقة'], ['ün', 'o', 'your', 'ـكَ']], 'your smile, the way you smile', 'ابتسامتك']],
    build: { ends: ['ış', 'iş', 'uş', 'üş', 'yış', 'yiş', 'yuş', 'yüş'], words: [['bak', 'ış'], ['gül', 'üş'], ['dur', 'uş'], ['gel', 'iş'], ['anla', 'yış'], ['yürü', 'yüş'], ['oku', 'yuş'], ['bekle', 'yiş']] },
    check: [['suf', 'Onun kahkaha at___ çok komik.', 'ışı', ['ışı', 'işi', 'uşu', 'mak'], 'at: a, so -ış, and “his”: -ı.', 'at: حركة a إذن ‎-ış ومعها «ـه»: ‎-ı.', { stem: 'at', skill: 'way', hint: ['The way he laughs out loud.', 'طريقة قهقهته.'], no: { 'mak': ['That is the verb in general, not his way.', 'هذا الفعل عمومًا لا طريقته.'] } }]] },
  { h: ['Doing, or the way of doing?', 'الفعل أم طريقته؟'],
    p: [['Yürümek sağlıklı: walking is healthy. Yürümem lazım: I must walk. Yürüyüşün babana benziyor: you walk like your father. Ask “how does it look?”: then -(y)Iş.', '‏Yürümek sağlıklı: المشي صحي. ‏Yürümem lazım: يجب أن أمشي. ‏Yürüyüşün babana benziyor: مشيتك تشبه مشية أبيك. اسأل «كيف يبدو؟» فتستخدم ‎-(y)Iş.']],
    pair: [['Gülmen iyi.', 'It’s good that you laugh.', 'من الجيد أن تضحك.'], ['Gülüşün güzel.', 'Your smile is beautiful.', 'ابتسامتك جميلة.']],
    check: [['mc', 'Her voice, her hands, everything when she speaks: ___ çok etkileyici.', ['Konuşuşu', 'Konuşmak', 'Konuşması lazım'], 0, 'The way she speaks.', 'طريقة كلامها.', { pr: 'صوتها ويداها وكل شيء عندما تتكلم: ‏___ çok etkileyici.', skill: 'way', no: { 'Konuşmak': ['That is speaking in general.', 'هذا الكلام عمومًا.'], 'Konuşması lazım': ['That says she must speak.', 'هذه تعني أن عليها الكلام.'] } }]] },
  { h: ['Everyday words with -(y)Iş', 'كلمات يومية فيها ‎-(y)Iş'],
    p: [['Many are simply words now: giriş, entrance; çıkış, exit; satış, sale; alışveriş, shopping; gidiş dönüş, return; yürüyüş, a walk; uçuş, flight; kalkış, departure; varış, arrival.', 'كثير منها صار كلمات عادية: ‏giriş مدخل؛ ‏çıkış مخرج؛ ‏satış بيع؛ ‏alışveriş تسوق؛ ‏gidiş dönüş ذهاب وإياب؛ ‏yürüyüş نزهة سيرًا؛ ‏uçuş رحلة جوية؛ ‏kalkış إقلاع؛ ‏varış وصول.']],
    table: { head: ['Verb', 'Word', 'Where you see it'], rows: [['girmek', 'giriş', 'doors, websites'], ['çıkmak', 'çıkış', 'doors, motorway'], ['uçmak', 'uçuş', 'airport'], ['kalkmak', 'kalkış', 'timetable'], ['varmak', 'varış', 'timetable']] },
    check: [['mc', 'On a timetable: ___ 09.15, varış 13.40.', ['Kalkış', 'Kalkmak', 'Kalkma'], 0, 'Departure: when it leaves.', 'الانطلاق: وقت المغادرة.', { pr: 'في جدول المواعيد: ‏___ 09.15, varış 13.40.', skill: 'word', no: { 'Kalkmak': ['That is the dictionary form.', 'هذه صيغة القاموس.'], 'Kalkma': ['That is also “don’t get up!”.', 'هذه تعني أيضًا «لا تنهض!».'] } }]] },
  { h: ['Ways of seeing', 'طرق النظر إلى الأمور'],
    p: [['bakış açısı, point of view; anlayış, understanding; anlayışlı, understanding (person); davranış, behaviour; yaşayış, way of life. They are very useful in B1 discussions.', '‏bakış açısı وجهة نظر؛ ‏anlayış تفهّم؛ ‏anlayışlı متفهّم؛ ‏davranış تصرف؛ ‏yaşayış أسلوب حياة. مفيدة جدًا في نقاشات B1.']],
    check: [['mc', 'My boss always listens and never gets angry: Müdürüm çok ___ biri.', ['anlayışlı', 'anlayış', 'anlamak'], 0, 'with understanding: -lı.', 'ذو تفهّم: ‎-lı.', { pr: 'مديري يستمع دائمًا ولا يغضب: ‏Müdürüm çok ___ biri.', skill: 'word', no: { 'anlayış': ['That is the quality, not the person.', 'هذه الصفة المجردة لا الشخص.'], 'anlamak': ['That is the verb.', 'هذا الفعل.'] } }]] }
],
graded: [
  { h: ['1. The way', '1. الطريقة'], ex: [['Gülüşün çok güzel.', 'Your smile is lovely.', 'ابتسامتك جميلة جدًا.'], ['Kapıyı çalışından seni tanıdım.', 'I knew you by the way you knock.', 'عرفتك من طريقة طرقك للباب.'], ['Çıkış solda.', 'The exit is on the left.', 'المخرج على اليسار.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Bu davranışını hiç beğenmedim.', 'I didn’t like this behaviour of yours at all.', 'لم يعجبني تصرفك هذا أبدًا.'], ['Satışlar bu ay iyi değil.', 'Sales aren’t good this month.', 'المبيعات ليست جيدة هذا الشهر.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Gidiş dönüş ne kadar?', 'How much is a return ticket?', 'كم سعر الذهاب والإياب؟'], ['Senin bakış açın ne?', 'What is your point of view?', 'ما وجهة نظرك؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Yemekten sonra kısa bir yürüyüş yapalım mı?', 'Shall we take a short walk after dinner?', 'هل نتمشى قليلًا بعد الأكل؟'], ['— Olur. Alışveriş de yapalım.', 'OK. Let’s do some shopping too.', 'حسنًا. ولنتسوق أيضًا.'], ['— Senin alışverişin iki saat sürüyor!', 'Your shopping takes two hours!', 'تسوقك يستغرق ساعتين!'], ['— Biraz anlayışlı ol lütfen!', 'Be a little understanding, please!', 'كن متفهمًا قليلًا من فضلك!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Babamın hayata bakışı bana hep cesaret verdi.', 'My father’s view of life has always given me courage.', 'نظرة أبي إلى الحياة منحتني الشجاعة دائمًا.'], ['Dükkânın kapanışı bizim için bir son değil, yeni bir başlangıç oldu.', 'The closing of the shop was not an end for us but a new beginning.', 'لم يكن إغلاق الدكان نهاية لنا بل بداية جديدة.']] }
],
coreNote: ['The words of every success story.', 'كلمات كل قصة نجاح.'],
core: [
  { h: ['The way up', 'طريق الصعود'], w: [['başarı', [['başarılı', 'successful', 'ناجح']], [['büyük bir başarı', 'a great success', 'نجاح كبير']]], ['hedef', [['hedefim', 'my goal', 'هدفي']], [['hedefe ulaşmak', 'to reach the goal', 'بلوغ الهدف']]], ['fırsat', [['fırsatı', 'the opportunity', 'الفرصة']], [['fırsatı kaçırmak', 'to miss the opportunity', 'تفويت الفرصة']]], ['engel', [['engeller', 'obstacles', 'العقبات']], [['engelleri aşmak', 'to overcome obstacles', 'تجاوز العقبات']]], ['destek', [['desteğin', 'your support', 'دعمك']], [['destek olmak', 'to support', 'الدعم']]], ['dönüm noktası', [['dönüm noktasıydı', 'it was the turning point', 'كانت نقطة التحول']], [['hayatımın dönüm noktası', 'the turning point of my life', 'نقطة التحول في حياتي']]]] },
  { h: ['People', 'الناس'], w: [['girişimci', [['girişimciyim', 'I’m an entrepreneur', 'أنا رائد أعمال']], [['genç bir girişimci', 'a young entrepreneur', 'رائد أعمال شاب']]], ['saygın', [['saygın biri', 'a respected person', 'شخص محترم']], [['saygın bir firma', 'a respected firm', 'شركة محترمة']]], ['etkileyici', [['etkileyiciydi', 'it was impressive', 'كان مؤثرًا']], [['etkileyici bir konuşma', 'an impressive speech', 'خطاب مؤثر']]]] },
  { h: ['Actions', 'أفعال'], w: [['kurmak', [['kurdu', 'he set up', 'أسس']], [['şirket kurmak', 'to found a company', 'تأسيس شركة']]], ['geliştirmek', [['geliştiriyor', 'she is developing', 'تطوّر']], [['Türkçesini geliştirmek', 'to improve one’s Turkish', 'تطوير لغته التركية']]], ['paylaşmak', [['paylaştık', 'we shared', 'تشاركنا']], [['sırrını paylaşmak', 'to share one’s secret', 'مشاركة السر']]]] }
],
extra: [['borç', 'debt', 'دين'], ['reddetmek', 'to refuse', 'يرفض'], ['bakış açısı', 'point of view', 'وجهة نظر'], ['benzemek (-(y)A)', 'to resemble', 'يشبه'], ['emeklilik', 'retirement', 'التقاعد'], ['başlangıç', 'beginning', 'بداية'], ['uçuş', 'flight', 'رحلة جوية'], ['varış', 'arrival', 'وصول']],
sets: [
  { h: ['Success and what it needs', 'النجاح وما يحتاجه'], from: 'başarı', to: 'benzerlik', tip: ['Take twelve today and tell a story with them.', 'خذ اثنتي عشرة كلمة اليوم واروِ بها قصة.'] },
  { h: ['Describing people and things', 'وصف الناس والأشياء'], from: 'girişimci', to: 'rastgele', tip: ['For the second sitting. Find a person you know for each word.', 'للجلسة الثانية. جد شخصًا تعرفه لكل كلمة.'] },
  { h: ['Verbs of change', 'أفعال التغيير'], from: 'ulaşmak', to: 'kırılmak', tip: ['For the third sitting. ulaşmak and dönüşmek take -(y)A: hedefe ulaşmak.', 'للجلسة الثالثة. ‏ulaşmak و dönüşmek تأخذان ‎-(y)A: ‏hedefe ulaşmak.'] }
],
guided: [
  ['match', [['girmek', 'giriş'], ['çıkmak', 'çıkış'], ['satmak', 'satış'], ['anlamak', 'anlayış'], ['yürümek', 'yürüyüş']], 'Match the verb with its noun.', 'صل الفعل باسمه.'],
  ['suf', 'Bebeğin uyu___ çok tatlı.', 'yuşu', ['yuşu', 'uşu', 'yışı', 'ması'], 'uyu ends in u: y + uş + u.', 'تنتهي uyu بـ u: ‏y + uş + u.', { stem: 'uyu', skill: 'way', hint: ['You are watching how it sleeps.', 'أنت تتأمل كيف ينام.'], see: ['Gülüşün çok güzel.', 'Your smile is lovely.', 'ابتسامتك جميلة جدًا.'], no: { 'ması': ['That is the fact that it sleeps. You are looking at the way.', 'هذه حقيقة نومه، وأنت تنظر إلى الطريقة.'] } }],
  ['mc', 'Uçak bileti gidiş ___ mü olsun?', ['dönüş', 'dönmek', 'döner'], 0, 'gidiş dönüş: return.', '‏gidiş dönüş: ذهاب وإياب.', { skill: 'word', hint: ['Two words with the same ending.', 'كلمتان بنفس اللاحقة.'], no: { 'dönmek': ['Look at gidiş: the same ending.', 'انظر إلى gidiş: نفس اللاحقة.'], 'döner': ['That is something to eat!', 'هذا طعام!'] } }],
  ['order', 'Yemekten sonra kısa bir yürüyüş yaptık.', 'We took a short walk after dinner.', 'تمشينا قليلًا بعد العشاء.', { hint: ['When, what kind of, what, verb.', 'متى، أي نوع، ماذا، ثم الفعل.'] }],
  ['mc', 'Bu soruna farklı bir ___ açısından bakalım.', ['bakış', 'bakmak', 'bakma'], 0, 'bakış açısı: point of view.', '‏bakış açısı: وجهة نظر.', { skill: 'word', hint: ['“Point of view”.', '«وجهة نظر».'], no: { 'bakmak': ['The fixed phrase has -ış.', 'العبارة الثابتة فيها ‎-ış.'], 'bakma': ['That is “don’t look!”.', 'هذه «لا تنظر!».'] } }],
  ['fill', 'Senin gül___ün babana benziyor.', 'üş', 'the way of', 'gül-üş-ün.', 'gül-üş-ün.', { stem: 'gül', skill: 'way', hint: ['The vowel of gül.', 'حركة gül.'] }],
  ['mc', '___ sağlık için iyi, günde yarım saat yeter.', ['Yürümek', 'Yürüyüşü', 'Yürümeyi'], 0, 'Walking in general.', 'المشي عمومًا.', { skill: 'way', hint: ['Is it about how somebody walks?', 'هل الكلام عن مشية شخص؟'], no: { 'Yürüyüşü': ['Whose walk? Nobody is named.', 'مشية من؟ لم يُذكر أحد.'], 'Yürümeyi': ['That is an object, as with sevmek.', 'هذه مفعول به كما مع sevmek.'] } }],
  ['fill', 'Kapıda yazıyor: Çık___ sağda.', 'ış', 'exit', 'çıkış.', '‏çıkış.', { stem: 'çık', skill: 'word', hint: ['The word on every motorway.', 'الكلمة على كل طريق سريع.'] }]
],
practice: [
  ['do', 'Make the noun', 'كوّن الاسم', 'uçmak', 'uçuş', 'u → -uş.', '‏u ← ‎-uş.', { skill: 'word' }],
  ['do', 'Make the noun', 'كوّن الاسم', 'anlamak', 'anlayış', 'a + y + ış.', '‏a + y + ış.', { skill: 'word' }],
  ['do', 'Say it about the way (sen)', 'قلها عن الطريقة', 'Sen güzel bakıyorsun.', 'Bakışın güzel.|Senin bakışın güzel.|Bakışın çok güzel.', 'bak-ış-ın.', 'bak-ış-ın.', { skill: 'way' }],
  ['fill', 'Selin’in anlat___ çok eğlenceli.', 'ışı', 'her way of telling', 'anlat-ış-ı.', 'anlat-ış-ı.', { stem: 'anlat', skill: 'way' }],
  ['fill', 'Yarın büyük mağazada satış___ başlıyor.', 'lar', 'plural', 'satış: ı.', 'satış: حركة ı.', { stem: 'satış', skill: 'word' }],
  ['tr', 'Your smile is very beautiful. (sen)', 'ابتسامتك جميلة جدًا.', 'Gülüşün çok güzel.|Senin gülüşün çok güzel.', { skill: 'way' }],
  ['tr', 'Where is the exit?', 'أين المخرج؟', 'Çıkış nerede?|Çıkış nerede', { skill: 'word' }],
  ['tr', 'That day was the turning point of my life.', 'كان ذلك اليوم نقطة التحول في حياتي.', 'O gün hayatımın dönüm noktasıydı.|O gün benim hayatımın dönüm noktasıydı.', { skill: 'word' }],
  ['fix', 'Onun yürümesi çok komik, ördek gibi! (the way he walks)', 'Onun yürüyüşü çok komik, ördek gibi!|Yürüyüşü çok komik, ördek gibi!', 'The way: yürüyüşü.', 'الطريقة: ‏yürüyüşü.', { skill: 'way' }],
  ['fix', 'Pazara alışverme için gidiyoruz.', 'Pazara alışveriş için gidiyoruz.', 'One fixed word: alışveriş.', 'كلمة ثابتة: ‏alışveriş.', { skill: 'word' }],
  ['build', 'ben / o / ses / konuş- / tanı- (geçmiş)', 'Onu konuşuşundan tanıdım.|Ben onu konuşuşundan tanıdım.|Onu sesinden ve konuşuşundan tanıdım.', 'You knew her by the way she speaks (-(y)IşIndAn).', 'عرفتها من طريقة كلامها (‎-(y)IşIndAn).', { skill: 'way' }]
],
dictation: [['Gülüşün çok güzel.', 'Your smile is lovely.', 'ابتسامتك جميلة جدًا.'], ['Gidiş dönüş ne kadar?', 'How much is a return ticket?', 'كم سعر الذهاب والإياب؟'], ['O gün hayatımın dönüm noktasıydı.', 'That day was the turning point of my life.', 'كان ذلك اليوم نقطة التحول في حياتي.']],
readMore: [
  ['mc', 'What does Hatice Hanım mean by “Sır, kalkışta”?', [['Everybody falls; what counts is getting up', 'الجميع يسقط، والمهم النهوض'], ['Get up early', 'استيقظ باكرًا'], ['Never fall', 'لا تسقط أبدًا']], 0, '“Düşüş kolay, herkes düşer.”', '«Düşüş kolay, herkes düşer.»', { plain: true, pr: 'ماذا تقصد السيدة خديجة بـ \u200e“Sır, kalkışta”\u200e؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', 'How many words with -(y)Iş describe her in the first line?', [['two', 'اثنتان'], ['none', 'لا شيء'], ['five', 'خمس']], 0, 'yürüyüşü yavaş, gülüşü genç (and her bakış right after).', '‏yürüyüşü yavaş, gülüşü genç‎ (ثم bakışı بعدها).', { plain: true, pr: 'كم كلمة بـ ‎-(y)Iş تصفها في السطر الأول؟', ask: ['Notice the form', 'لاحظ الصيغة'] }]
],
summary: { task: ['Close the text. Tell the story in five sentences: the start, the difficulty, the turning point, today, the secret.', 'أغلق النص واروِ القصة في خمس جمل: البداية والصعوبة ونقطة التحول واليوم والسر.'], model: 'Hatice Hanım elli yaşında sabun yapmaya başladı. İlk sabunların yarısı kırıldı. Otobüste bir turiste sabun verdi, bu onun dönüm noktasıydı. Bugün atölyesinde on iki kadın çalışıyor. Ona göre başarının sırrı her düşüşten sonra kalkmak.' },
mission: { title: ['Someone who got up again', 'شخص نهض من جديد'], task: ['Tell the story of someone who succeeded after a difficulty. Begin with how they look, walk, or laugh. Aloud first, then write.', 'احكِ قصة شخص نجح بعد صعوبة. ابدأ بوصف نظرته أو مشيته أو ضحكته. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['Two words with -(y)Iş about the person', 'كلمتان بـ ‎-(y)Iş عن الشخص'], ['How life was before: -Iyordu', 'كيف كانت الحياة: ‎-Iyordu'], ['The obstacle', 'العقبة'], ['The turning point', 'نقطة التحول'], ['What you learned from them', 'ماذا تعلمت منه']],
  model: 'Komşumuz Ayten Teyze’nin yürüyüşü hızlı, bakışı parlaktır. On yıl önce bir evde temizlik yapıyordu ve okuma yazma bilmiyordu. Bir gün torununun okuluna gitti ama kapıdaki yazıyı okuyamadı. Bu onun dönüm noktasıydı. Altmış yaşında kursa başladı. Bugün her akşam kitap okuyor ve bana mektup yazıyor! Ondan cesaret etmeyi öğrendim: Her gün yeni bir başlangıç!' },
aloud: ['Gülüşün çok güzel.', 'Çıkış solda.', 'Kısa bir yürüyüş yapalım mı?', 'O gün hayatımın dönüm noktasıydı.'],
auto: { min: 55, need: [['any', 2, 'yürüyüşü|bakışı|gülüşü|konuşuşu|duruşu|davranışı|gülüş|bakış|yürüyüş', '-(y)Iş twice', '‎-(y)Iş مرتين'], ['any', 1, 'noktasıydı|noktası', 'dönüm noktası', 'dönüm noktası']] },
slips: [
  { who: 'ar', bad: 'yürümenin yolu', good: 'yürüyüşü', why: ['“Ṭarīqat al-mashy” is one word: yürüyüş, like Arabic mishya.', '«طريقة المشي» كلمة واحدة: ‏yürüyüş مثل «مِشية».'] },
  { who: 'en', bad: 'yol o gülüyor', good: 'gülüşü', why: ['“The way she smiles” is one word.', '«طريقة ابتسامها» كلمة واحدة.'] },
  { who: 'all', bad: 'yürüüş, anlaış', good: 'yürüyüş, anlayış', why: ['After a vowel: y.', 'بعد حركة: ‏y.'] },
  { who: 'all', bad: 'Gülmen çok güzel. (the smile itself)', good: 'Gülüşün çok güzel.', why: ['For the way it looks: -(y)Iş.', 'لوصف الشكل: ‎-(y)Iş.'] }
],
test: [
  ['suf', 'Kedinin bana bak___ çok tatlıydı.', 'ışı', ['ışı', 'işi', 'yışı', 'uşu'], 'bak: a.', 'bak: حركة a.', { stem: 'bak', skill: 'way' }],
  ['suf', 'Bu konudaki duruş___ çok açık.', 'umuz', ['umuz', 'ümüz', 'ımız', 'imiz'], 'duruş: u, and “our”: -umuz.', 'duruş: حركة u ومعها «ـنا»: ‎-umuz.', { stem: 'duruş', skill: 'way' }],
  ['mc', 'Havaalanında: “İstanbul ___ iki saat sürecek.”', ['uçuşu', 'uçması lazım', 'uçar'], 0, 'the flight.', 'الرحلة.', { skill: 'word' }],
  ['mc', 'Öğretmenimiz çok ___, geç kaldım ama kızmadı.', ['anlayışlı', 'anlayışsız', 'anlayış'], 0, 'understanding.', 'متفهم.', { skill: 'word', no: { 'anlayışsız': ['Then he would have been angry.', 'عندها كان سيغضب.'] } }],
  ['do', 'Make the noun', 'كوّن الاسم', 'varmak', 'varış', 'a → -ış.', '‏a ← ‎-ış.', { skill: 'word' }],
  ['fill', 'Dedemin yürü___ yavaşladı.', 'yüşü', 'his way of walking', 'yürü-yüş-ü.', 'yürü-yüş-ü.', { stem: 'yürü', skill: 'way' }],
  ['tr', 'We went shopping yesterday.', 'تسوقنا أمس.', 'Dün alışveriş yaptık.|Biz dün alışveriş yaptık.|Dün alışverişe gittik.', { skill: 'word' }],
  ['tr', 'I like the way you speak. (sen)', 'تعجبني طريقة كلامك.', 'Konuşuşunu beğeniyorum.|Konuşuşunu seviyorum.|Senin konuşuşunu beğeniyorum.|Konuşma tarzını beğeniyorum.|Konuşma tarzını seviyorum.', { skill: 'way' }],
  ['fix', 'Giriyiş ücretsiz.', 'Giriş ücretsiz.', 'gir + iş: no y.', '‏gir + iş: بلا y.', { skill: 'word' }],
  ['fix', 'Onun gülmesini hiç unutmuyorum. (her smile)', 'Onun gülüşünü hiç unutmuyorum.', 'The smile: gülüşünü.', 'الابتسامة: ‏gülüşünü.', { skill: 'way' }]
],
recall: [['Your smile is lovely. (sen)', 'ابتسامتك جميلة جدًا.', 'Gülüşün çok güzel.'], ['entrance, exit', 'مدخل، مخرج', 'giriş, çıkış'], ['a return ticket', 'تذكرة ذهاب وإياب', 'gidiş dönüş bilet'], ['point of view', 'وجهة نظر', 'bakış açısı'], ['We took a short walk.', 'تمشينا قليلًا.', 'Kısa bir yürüyüş yaptık.'], ['the turning point of my life', 'نقطة التحول في حياتي', 'hayatımın dönüm noktası'], ['an understanding person', 'شخص متفهم', 'anlayışlı biri']],
skills: { way: ['the way of doing', 'طريقة الفعل'], word: ['words with -(y)Iş', 'كلمات بـ ‎-(y)Iş'] }
});
