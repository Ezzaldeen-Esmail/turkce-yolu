/* C1 · 9C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-9c', {
tag: 'c1-ad-aktarmasi', min: 85, sittings: 3,
can: [['Hear who is meant by “the hall”', 'أن تفهم مَن المقصود بـ«القاعة»'], ['Name the link: place, whole, author', 'أن تسمي العلاقة: مكان، كل، مؤلف'], ['Read headlines: Ankara açıkladı', 'أن تقرأ العناوين: ‏Ankara açıkladı'], ['Write a portrait', 'أن تكتب صورة قلمية لشخص']],
warm: [
  ['c1-mecaz', ['mc', 'Hangisinde “ağır” mecaz?', ['Sözleri ağırdı.', 'Bavul ağırdı.', 'Taş ağırdı.'], 0, 'Words can’t be weighed.', 'الكلام لا يوزن.', { no: { 'Bavul ağırdı.': ['A real weight.', 'وزن حقيقي.'], 'Taş ağırdı.': ['A real weight.', 'وزن حقيقي.'] } }]],
  ['c1-ikileme', ['fill', 'Salon tıklım ___ doluydu.', 'tıklım', 'packed', 'tıklım tıklım.', '‏tıklım tıklım: مكتظ.']],
  ['c1-mecaz', ['tr', 'You’ve hurt my feelings. (sen)', 'جرحت مشاعري.', 'Kalbimi kırdın.']]
],
intro: {
  title: 'Bütün salon ayağa kalktı', en: 'The whole hall stood up', ar: 'وقفت القاعة كلها',
  scene: ['After the show. Bilal is telling Lina about the comedian; Tomás is taking notes in his little book.', 'بعد العرض. بلال يحكي للينا عن الكوميدي، وتوماس يدوّن في دفتره الصغير.'],
  lines: [
    ['Bilal', 'Muhteşemdi! Sonunda bütün salon ayağa kalktı.', 'It was marvellous! At the end the whole hall stood up.', 'كان رائعًا! في النهاية وقفت القاعة كلها.'],
    ['Tomás', 'Salon mu? Duvarlar da mı?', 'The hall? The walls too?', 'القاعة؟ والجدران أيضًا؟'],
    ['Lina', 'Seyirciler, Tomás. Ad aktarması.', 'The audience, Tomás. It’s metonymy.', 'الجمهور يا توماس. إنه مجاز مرسل.'],
    ['Bilal', 'Sonra iki tabak yedim, bir de Nâzım okudum eve gelince.', 'Then I ate two plates, and when I got home I read some Nâzım.', 'ثم أكلت صحنين، وعندما عدت إلى البيت قرأت ناظم.'],
    ['Tomás', '(yazıyor) Tabak yemiş … Bir de adam okumuş …', '(writing) He’s eaten plates … And read a man …', '(يكتب) أكل صحونًا … وقرأ رجلًا …'],
    ['Lina', 'Bu defter bir gün çok satacak!', 'This notebook is going to sell very well one day!', 'سيُباع هذا الدفتر كثيرًا ذات يوم!']
  ],
  notice: [
    ['mc', '“Bütün salon ayağa kalktı.” Who stood up?', [['the people in it', 'الناس فيها'], ['the building', 'المبنى'], ['the comedian', 'الكوميدي']], 0, 'We name the place and mean the people.', 'نذكر المكان ونقصد الناس.', { plain: true, pr: '\u200e“Bütün salon ayağa kalktı.”\u200e مَن وقف؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Bilal eve gelince ne okudu?', ['Nâzım Hikmet’in şiirlerini', 'Bir adamın mektubunu', 'Bir menü'], 0, 'The author stands for his work.', 'المؤلف بدلًا من عمله.']
  ]
},
rules: [
  { h: ['One name for another', 'اسم بدل اسم'],
    p: [['We say one thing and mean another that belongs to it: Tencere kaynıyor (the water in it). Nothing is compared, so it is no “like”.', 'نقول شيئًا ونقصد آخر مرتبطًا به: ‏Tencere kaynıyor (الماء الذي فيه). لا تشبيه هنا، فلا «مثل».']],
    check: [['mc', '“Sobayı yaktı.” What really burned?', [['the wood in it', 'الحطب الذي فيها'], ['the stove itself', 'المدفأة نفسها'], ['the whole house', 'البيت كله']], 0, 'The container for its contents.', 'الوعاء بدل محتواه.', { plain: true, pr: '\u200e“Sobayı yaktı.”\u200e ما الذي احترق حقًا؟', skill: 'who', no: { 'the stove itself': ['Iron doesn’t burn.', 'الحديد لا يحترق.'], 'the whole house': ['Let’s hope not!', 'نرجو ألا يحدث ذلك!'] } }]] },
  { h: ['Place → people', 'المكان ← الناس'],
    p: [['Bütün mahalle geldi. Sınıf güldü. Köy uyuyor. And in the news a capital means the government: Ankara açıkladı.', '‏Bütün mahalle geldi. Sınıf güldü. Köy uyuyor.‎ وفي الأخبار تعني العاصمة الحكومة: ‏Ankara açıkladı.']],
    check: [['mc', 'A headline: “Paris bu öneriyi kabul etmedi.” Who said no?', [['the French government', 'الحكومة الفرنسية'], ['a girl called Paris', 'فتاة اسمها باريس'], ['the Eiffel Tower', 'برج إيفل']], 0, 'Capital for government.', 'العاصمة بدل الحكومة.', { plain: true, pr: 'عنوان: \u200e“Paris bu öneriyi kabul etmedi.”\u200e مَن رفض؟', skill: 'who', no: { 'a girl called Paris': ['Not in the news.', 'ليس في الأخبار.'] } }]] },
  { h: ['Part → whole, author → work', 'الجزء ← الكل، المؤلف ← العمل'],
    p: [['Bu işe yeni eller lazım (people who work). O dönemin en keskin kalemi (writer). Yunus Emre okuyorum (his poems).', '‏Bu işe yeni eller lazım (أشخاص يعملون). ‏O dönemin en keskin kalemi (كاتب). ‏Yunus Emre okuyorum (أشعاره).']],
    check: [['mc', '“Takıma taze ayaklar lazım.” What does the coach want?', [['new players', 'لاعبين جددًا'], ['new shoes', 'أحذية جديدة'], ['a doctor', 'طبيبًا']], 0, 'The foot for the player.', 'القدم بدل اللاعب.', { plain: true, pr: '\u200e“Takıma taze ayaklar lazım.”\u200e ماذا يريد المدرب؟', skill: 'link', no: { 'new shoes': ['He says feet, he means people.', 'يقول أقدامًا ويقصد أشخاصًا.'] } }]] },
  { h: ['Metonymy or simile?', 'مجاز مرسل أم تشبيه؟'],
    p: [['Aslan gibi adam: he is like a lion, a comparison. Aslanım! still compares. Bütün tribün bağırdı: nothing is like anything; one simply stands for the other.', '‏Aslan gibi adam: مثل الأسد، تشبيه. و Aslanım! تشبيه أيضًا. ‏Bütün tribün bağırdı: لا شيء يشبه شيئًا، بل أحدهما بدل الآخر.']],
    pair: [['Ay gibi bir yüzü var.', 'She has a face like the moon. (simile)', 'لها وجه كالقمر. (تشبيه)'], ['Bütün masa ona baktı.', 'The whole table looked at her. (metonymy)', 'نظرت إليها الطاولة كلها. (مجاز مرسل)']],
    check: [['mc', 'Which one is metonymy?', ['Bütün otobüs şarkı söyledi.', 'Otobüs gibi büyük bir araba.', 'Otobüsle geldik.'], 0, 'The passengers sang.', 'غنى الركاب.', { pr: 'أيها مجاز مرسل؟', skill: 'link', no: { 'Otobüs gibi büyük bir araba.': ['gibi: a comparison.', '‏gibi: تشبيه.'], 'Otobüsle geldik.': ['A real bus.', 'حافلة حقيقية.'] } }]] },
  { h: ['A portrait in four strokes', 'صورة قلمية بأربع ضربات'],
    p: [['One object (a handkerchief), one habit (-(I/A)rdI), one scene with the exact words, and an ending without praise. Let the reader say “what a person!”.', 'شيء واحد (منديل)، عادة (‎-(I/A)rdI)، مشهد بالكلمات الدقيقة، ونهاية دون مديح. دع القارئ يقول «يا له من إنسان!».']],
    check: [['mc', 'Which sentence draws the person?', ['Kapıdan girer girmez herkesin çayını tazelerdi.', 'Çok iyi bir insandı.', 'Herkes gibi biriydi.'], 0, 'We can see him doing it.', 'نحن نراه وهو يفعل ذلك.', { pr: 'أي جملة ترسم الشخص؟', skill: 'link', no: { 'Çok iyi bir insandı.': ['That praises, it doesn’t show.', 'هذه تمدح ولا تُظهر.'], 'Herkes gibi biriydi.': ['Then why write about him?', 'فلماذا نكتب عنه إذن؟'] } }]] }
],
graded: [
  { h: ['1. Place and people', '1. المكان والناس'], ex: [['Bütün köy düğüne geldi.', 'The whole village came to the wedding.', 'أتت القرية كلها إلى العرس.'], ['Sınıf bu espriye bayıldı.', 'The class loved this joke.', 'أعجبت النكتة الصف كثيرًا.']] },
  { h: ['2. Container and contents', '2. الوعاء والمحتوى'], ex: [['Bir tabak daha yer misin?', 'Will you have another plate?', 'هل تأكل صحنًا آخر؟'], ['Çaydanlık kaynıyor.', 'The kettle is boiling.', 'الإبريق يغلي.']] },
  { h: ['3. Author, part, capital', '3. مؤلف، جزء، عاصمة'], ex: [['Bu yaz hep Orhan Pamuk okudum.', 'I read nothing but Orhan Pamuk this summer.', 'لم أقرأ هذا الصيف إلا أورهان باموق.'], ['Evde yedi boğaz var.', 'There are seven mouths to feed at home.', 'في البيت سبعة أفواه.'], ['Ankara henüz cevap vermedi.', 'Ankara has not answered yet.', 'لم ترد أنقرة بعد.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Dün gece bütün apartman uyumadı.', 'The whole building didn’t sleep last night.', 'لم تنم البناية كلها ليلة أمس.'], ['— Neden?', 'Why?', 'لماذا؟'], ['— Dördüncü kat doğum yaptı.', 'The fourth floor had a baby.', 'أنجب الطابق الرابع.'], ['— Tebrikler! Kız mı, bodrum mu?', 'Congratulations! A girl or a basement?', 'مبارك! بنت أم قبو؟']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Yıllarca mutfağın güldüğü ama salonun yemeğine baktığı o adam, bugün Harbiye’yi ayağa kaldırıyor.', 'The man at whom the kitchen laughed for years while the dining room looked at its food now brings Harbiye to its feet.', 'ذلك الرجل الذي ظل المطبخ يضحك له سنوات بينما الصالة تنظر إلى طعامها، يوقف اليوم مسرح حربية على قدميه.'], ['Halam hastanedeyken dördüncü kat geceleri kahkahadan uyuyamıyor, hemşireler vardiyalarını değiştirmek istemiyordu.', 'When my aunt was in hospital the fourth floor couldn’t sleep at night for laughing, and the nurses didn’t want to change their shifts.', 'عندما كانت عمتي في المستشفى لم يكن الطابق الرابع ينام ليلًا من الضحك، ولم ترغب الممرضات في تبديل مناوباتهن.']] }
],
coreNote: ['Take the expressions of speaking; the old stage words are for reading.', 'خذ تعابير الكلام، أما كلمات المسرح القديم فللقراءة.'],
core: [
  { h: ['Speaking', 'الكلام'], w: [['dile getirmek', [['dile getirdi', 'he expressed it', 'عبّر عنه']], [['duygularını dile getirmek', 'to put one’s feelings into words', 'التعبير عن المشاعر']]], ['dilinden düşmemek', [['dilinden düşmüyor', 'he never stops talking about it', 'لا يفارق لسانه']], [['O şarkı dilimden düşmüyor.', 'I can’t stop singing that song.', 'تلك الأغنية لا تفارق لساني.']]], ['şive', [['şivesi', 'his accent', 'لهجته']], [['Karadeniz şivesi', 'the Black Sea accent', 'لهجة البحر الأسود']]], ['lafın altından kalkmak', [['lafın altından kalktı', 'he had a ready answer', 'رد على الكلام']], [['hiçbir lafın altından kalkamamak', 'never to find an answer', 'ألا يجد ردًا أبدًا']]]] },
  { h: ['On stage', 'على المسرح'], w: [['palyaço', [['palyaçolar', 'clowns', 'مهرجون']], [['üzgün bir palyaço', 'a sad clown', 'مهرج حزين']]], ['müsamere', [['müsameresi', 'its school show', 'حفله المدرسي']], [['okul müsameresi', 'the school show', 'الحفل المدرسي']]], ['meşhur etmek', [['onu meşhur etti', 'it made him famous', 'جعله مشهورًا']], [['bir şarkıyla meşhur etmek', 'to make famous with one song', 'يشهره بأغنية واحدة']]]] },
  { h: ['Everyday', 'يوميات'], w: [['koz', [['son kozu', 'his last trump card', 'ورقته الأخيرة']], [['son kozunu oynamak', 'to play one’s last card', 'لعب ورقته الأخيرة']]], ['mahsul', [['mahsulü', 'its crop', 'محصوله']], [['bu yılın mahsulü', 'this year’s crop', 'محصول هذا العام']]], ['iş çevirmek', [['iş çeviriyor', 'he is up to something', 'يدبر أمرًا']], [['gizli iş çevirmek', 'to be up to something in secret', 'تدبير أمر في الخفاء']]]] }
],
extra: [['seyirci', 'audience', 'جمهور'], ['sahne', 'stage', 'خشبة المسرح'], ['taklit etmek', 'to imitate', 'يقلّد'], ['alkışlamak', 'to applaud', 'يصفق'], ['ayağa kalkmak', 'to stand up', 'يقف'], ['mendil', 'handkerchief', 'منديل'], ['kampanya', 'campaign', 'حملة'], ['gelenek', 'tradition', 'تقليد']],
guided: [
  ['match', [['Salon güldü.', 'the audience · الجمهور'], ['Çaydanlık kaynadı.', 'the water in it · الماء الذي فيه'], ['Yaşar Kemal okuyorum.', 'his books · كتبه'], ['Ankara açıkladı.', 'the government · الحكومة'], ['Yeni eller lazım.', 'workers · عاملون']], 'What is really meant? Match.', 'ما المقصود حقًا؟ صل.'],
  ['mc', '“Bütün okul bahçeye çıktı.” Kim çıktı?', ['Öğrenciler ve öğretmenler', 'Bina', 'Müdürün arabası'], 0, 'Place for people.', 'المكان بدل الناس.', { skill: 'who', hint: ['Can a building walk?', 'هل يمشي المبنى؟'], see: ['Bütün köy düğüne geldi.', 'The whole village came to the wedding.', 'أتت القرية كلها إلى العرس.'], no: { 'Bina': ['It is still there.', 'ما زال مكانه.'], 'Müdürün arabası': ['One car is not the whole school.', 'سيارة واحدة ليست المدرسة كلها.'] } }],
  ['mc', 'Hangisinde ad aktarması yok?', ['Bardak masada duruyor.', 'İki bardak içtim.', 'Bardak taştı.'], 0, 'A real glass on a table.', 'كوب حقيقي على الطاولة.', { skill: 'link', hint: ['Where is the glass really a glass?', 'أين الكوب كوب حقًا؟'], no: { 'İki bardak içtim.': ['You drank what was in it.', 'شربت ما فيه.'], 'Bardak taştı.': ['The water ran over.', 'فاض الماء.'] } }],
  ['order', 'Bütün mahalle onun masasına bakardı.', 'The whole neighbourhood used to look at her table.', 'كان الحي كله ينظر إلى طاولتها.', { hint: ['Bütün + place, then the verb last.', '‏Bütün + مكان ثم الفعل آخرًا.'] }],
  ['fill', 'Dün gece ___ salon ayakta alkışladı.', 'bütün|tüm', 'the whole', 'bütün salon.', '‏bütün salon: القاعة كلها.', { skill: 'who', hint: ['The word for “whole”.', 'كلمة «كل».'] }],
  ['mc', '“O, basının en cesur kalemidir.” “Kalem” kim?', ['Bir gazeteci', 'Bir öğrenci', 'Bir ressam'], 0, 'The tool for the person.', 'الأداة بدل الشخص.', { skill: 'link', hint: ['basın: the press', '‏basın: الصحافة'], no: { 'Bir öğrenci': ['basın: the press.', '‏basın: الصحافة.'], 'Bir ressam': ['basın: the press.', '‏basın: الصحافة.'] } }],
  ['mc', 'Hangisi benzetme?', ['Arı gibi çalışıyor.', 'Bütün fabrika çalışıyor.', 'Bu evde üç maaş çalışıyor.'], 0, 'gibi: a comparison.', '‏gibi: تشبيه.', { skill: 'link', hint: ['Look for gibi.', 'ابحث عن gibi.'], no: { 'Bütün fabrika çalışıyor.': ['Place for people.', 'المكان بدل الناس.'], 'Bu evde üç maaş çalışıyor.': ['The salary for the person.', 'الراتب بدل الشخص.'] } }],
  ['fill', 'Sınıf bu haberi duyunca ayağa kalk___. (geçmiş)', 'tı', 'one verb, singular', 'kalk-tı: sınıf is o.', 'kalk-tı: ‏sınıf مفرد.', { stem: 'kalk', skill: 'who', hint: ['Many people, but one word: singular.', 'أشخاص كثيرون لكن كلمة واحدة: مفرد.'] }]
],
practice: [
  ['do', 'Say it with metonymy (salon)', 'قلها بمجاز مرسل', 'Seyircilerin hepsi güldü.', 'Bütün salon güldü.|Tüm salon güldü.|Salon güldü.', 'The place for the people.', 'المكان بدل الناس.', { skill: 'who' }],
  ['do', 'Say who is meant', 'قل مَن المقصود', 'Bütün otobüs uyudu. (yolcu)', 'Bütün yolcular uyudu.|Yolcuların hepsi uyudu.', 'the passengers', 'الركاب', { skill: 'who' }],
  ['do', 'Say it with metonymy (author)', 'قلها بمجاز مرسل', 'Yunus Emre’nin şiirlerini okuyorum.', 'Yunus Emre okuyorum.|Yunus Emre’yi okuyorum.', 'The author for the work.', 'المؤلف بدل عمله.', { skill: 'link' }],
  ['mc', '“Beyaz perde onu meşhur etti.” “Beyaz perde” nedir?', ['sinema', 'evin perdesi', 'televizyon masası'], 0, 'The screen for the cinema.', 'الشاشة بدل السينما.', { skill: 'link' }],
  ['mc', 'Hangisinde ad aktarması var?', ['Tencere taştı.', 'Tencereyi yıkadım.', 'Tencere pahalıydı.'], 0, 'The soup ran over.', 'فاض الحساء.', { skill: 'link' }],
  ['fill', 'Bir ___ daha yer misin? (yemeğin kabı)', 'tabak', 'the container', 'bir tabak daha.', '‏bir tabak daha: صحن آخر.', { skill: 'link' }],
  ['tr', 'The whole hall stood up. (salon)', 'وقفت القاعة كلها.', 'Bütün salon ayağa kalktı.|Tüm salon ayağa kalktı.', { skill: 'who' }],
  ['tr', 'The whole village came to the wedding.', 'أتت القرية كلها إلى العرس.', 'Bütün köy düğüne geldi.|Tüm köy düğüne geldi.', { skill: 'who' }],
  ['tr', 'Ankara has not answered yet.', 'لم ترد أنقرة بعد.', 'Ankara henüz cevap vermedi.|Ankara daha cevap vermedi.', { skill: 'who' }],
  ['fix', 'Bütün salon ayağa kalktılar.', 'Bütün salon ayağa kalktı.', 'salon is one: singular.', '‏salon مفرد.', { skill: 'who' }],
  ['build', 'halam / konuş- / bütün / sofra / sus- (-(y)IncA, geniş zamanın hikâyesi)', 'Halam konuşunca bütün sofra susardı.', 'Draw your aunt in one sentence.', 'ارسم عمتك في جملة.', { skill: 'who' }]
],
dictation: [['Bütün salon ayağa kalktı.', 'The whole hall stood up.', 'وقفت القاعة كلها.'], ['Bir tabak daha yer misin?', 'Will you have another plate?', 'هل تأكل صحنًا آخر؟'], ['Ankara henüz cevap vermedi.', 'Ankara has not answered yet.', 'لم ترد أنقرة بعد.']],
readMore: [
  ['mc', 'Why did Nejat go on stage three days after his father’s death?', [['To make him laugh once more', 'ليضحكه مرة أخرى'], ['For the money', 'من أجل المال'], ['He had forgotten to cancel', 'نسي الإلغاء']], 0, 'He speaks with his father’s accent.', 'يتكلم بلهجة أبيه.', { plain: true, pr: 'لماذا صعد نجات إلى المسرح بعد وفاة أبيه بثلاثة أيام؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', 'What does the handkerchief do in the last lines?', [['It becomes a real handkerchief', 'يصير منديلًا حقيقيًا'], ['It becomes a book', 'يصير كتابًا'], ['It falls down', 'يسقط']], 0, 'Not on his head, but to his eyes.', 'لا على رأسه بل إلى عينيه.', { plain: true, pr: 'ماذا يفعل المنديل في السطور الأخيرة؟', ask: ['An object and its meaning', 'شيء ومعناه'] }]
],
summary: { task: ['Close the text. What is a meddah, how did Nejat begin, what did the power cut change, how does the text end? Use two metonymies.', 'أغلق النص. ما الـ meddah، وكيف بدأ نجات، وماذا غيّر انقطاع الكهرباء، وكيف ينتهي النص؟ استخدم مجازين مرسلين.'], model: 'Meddah, tek başına bir mendil ve bir bastonla bütün kahveyi güldüren bir anlatıcıydı. Nejat Işıldak küçükken babasını taklit ederek onu güldürmüş. İstanbul’da yıllarca bir lokantada çalıştı; bir gece elektrikler kesilince sesiyle bütün lokantayı canlandırdı. Bugün büyük salonlar onu ayakta alkışlıyor. Babasını kaybettikten üç gün sonra onun şivesiyle konuştu ve mendiliyle gözünü sildi.' },
mission: { title: ['The one who makes us laugh', 'مَن يُضحكنا'], task: ['Draw a person from your family or your neighbourhood who makes everybody laugh. Aloud first; then write it with three metonymies and no word of praise.', 'ارسم شخصًا من عائلتك أو حيّك يُضحك الجميع. بصوت عالٍ أولًا، ثم اكتبه بثلاثة مجازات مرسلة دون كلمة مديح.'],
  steps: [['One object', 'شيء واحد'], ['One habit: -(I/A)rdI', 'عادة: ‎-(I/A)rdI'], ['One scene with exact words', 'مشهد بكلمات دقيقة'], ['Bütün sofra / sokak / sınıf …', '‏Bütün sofra / sokak / sınıf … (الجميع)'], ['An ending without praise', 'نهاية دون مديح']],
  model: 'Dedemin cebinde hep bir düdük olurdu. Maç hakemi değildi, bakkaldı. Biri kasada pazarlığa başlayınca düdüğü çalar, sarı bir peçete gösterirdi. Bütün dükkân gülerdi, pazarlık da biterdi. Sokak onu bu yüzden severdi, borcunu da bu yüzden hatırlardı. Bir gün belediye dükkânı kapattı. Dedem kapının önüne bir sandalye koydu ve her geçene sarı peçete gösterdi. Akşama kadar bütün mahalle oradaydı; ellerinde imzalarla. Dükkân açıldı. Son yıllarında çok az duyuyordu. Yatağının yanına gittim, düdüğü çaldım. Gözlerini açtı, elini yastığın altına soktu ve bana kırmızı peçeteyi gösterdi.' },
aloud: ['Bütün salon ayağa kalktı.', 'Bütün mahalle geldi.', 'Bir tabak daha yer misin?', 'Bu yaz hep Orhan Pamuk okudum.'],
auto: { min: 65, need: [['any', 1, 'bütün|tüm', 'bütün + place', '‏bütün + مكان'], ['end', 2, 'rdı|rdi|rdu|rdü|zdı|zdi', 'habits: -(I/A)rdI', 'عادات: ‎-(I/A)rdI']] },
slips: [
  { who: 'ar', bad: 'Bütün salon alkışladılar.', good: 'Bütün salon alkışladı.', why: ['Arabic may say “ṣaffaqū”; Turkish keeps the singular.', 'قد تقول العربية «صفقوا»، والتركية تبقي المفرد.'] },
  { who: 'en', bad: 'Bütün salonun insanları güldüler.', good: 'Bütün salon güldü.', why: ['No need to add “the people of”.', 'لا حاجة إلى «ناس».'] },
  { who: 'all', bad: 'Salon gibi güldü.', good: 'Bütün salon güldü.', why: ['gibi compares; metonymy replaces.', '‏gibi تشبّه، والمجاز المرسل يستبدل.'] },
  { who: 'all', bad: 'Ankara’lar açıkladı', good: 'Ankara açıkladı', why: ['The capital stands in the singular, without an ending.', 'العاصمة مفردة دون لاحقة.'] }
],
test: [
  ['mc', '“Tribünler ayağa kalktı.” Kim kalktı?', ['Seyirciler', 'Oyuncular', 'Koltuklar'], 0, 'Place for people.', 'المكان بدل الناس.', { skill: 'who' }],
  ['mc', 'Hangisinde ad aktarması var?', ['Bütün hastane onu severdi.', 'Hastane iki katlı.', 'Hastaneye gittik.'], 0, 'The people in the hospital.', 'الناس في المستشفى.', { skill: 'link' }],
  ['mc', '“Bu akşam Mozart çalacaklar.” Hangi ilişki?', ['sanatçı – eser', 'yer – insan', 'kap – içindeki'], 0, 'The composer for his music.', 'الملحّن بدل موسيقاه.', { skill: 'link' }],
  ['mc', 'Hangisi benzetme, ad aktarması değil?', ['Tilki gibi kurnaz bir adam.', 'Köy uyudu.', 'İki şişe içti.'], 0, 'gibi compares.', '‏gibi للتشبيه.', { skill: 'link' }],
  ['fill', 'Bütün apartman bu habere sevin___. (geçmiş)', 'di', 'singular', 'sevin-di.', 'sevin-di.', { stem: 'sevin', skill: 'who' }],
  ['fill', 'Evde beş ___ var, bir maaş yetmiyor. (yemek yiyen insan)', 'boğaz', 'mouths', 'beş boğaz: five mouths to feed.', '‏beş boğaz: خمسة أفواه.', { skill: 'link' }],
  ['do', 'Say it with metonymy (sınıf)', 'قلها بمجاز مرسل', 'Öğrencilerin hepsi alkışladı.', 'Bütün sınıf alkışladı.|Tüm sınıf alkışladı.|Sınıf alkışladı.', 'Place for people.', 'المكان بدل الناس.', { skill: 'who' }],
  ['tr', 'The class loved this joke. (bayılmak)', 'أعجبت النكتة الصف كثيرًا.', 'Sınıf bu espriye bayıldı.|Bütün sınıf bu espriye bayıldı.|Sınıf bu şakaya bayıldı.', { skill: 'who' }],
  ['tr', 'I read nothing but Orhan Pamuk this summer. (hep)', 'لم أقرأ هذا الصيف إلا أورهان باموق.', 'Bu yaz hep Orhan Pamuk okudum.', { skill: 'link' }],
  ['fix', 'Bütün mahalle düğüne geldiler.', 'Bütün mahalle düğüne geldi.', 'mahalle: singular.', '‏mahalle مفرد.', { skill: 'who' }]
],
recall: [['The whole hall stood up.', 'وقفت القاعة كلها.', 'Bütün salon ayağa kalktı.'], ['Will you have another plate? (sen)', 'هل تأكل صحنًا آخر؟', 'Bir tabak daha yer misin?'], ['The whole village came to the wedding.', 'أتت القرية كلها إلى العرس.', 'Bütün köy düğüne geldi.'], ['Ankara has not answered yet.', 'لم ترد أنقرة بعد.', 'Ankara henüz cevap vermedi.'], ['I can’t stop singing that song.', 'تلك الأغنية لا تفارق لساني.', 'O şarkı dilimden düşmüyor.'], ['to put one’s feelings into words', 'التعبير عن المشاعر', 'duygularını dile getirmek'], ['to play one’s last card', 'لعب ورقته الأخيرة', 'son kozunu oynamak']],
skills: { who: ['who is meant', 'مَن المقصود'], link: ['the link between the two', 'العلاقة بين الاثنين'] }
});
