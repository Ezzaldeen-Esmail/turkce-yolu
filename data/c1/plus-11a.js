/* C1 · 11A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-11a', {
tag: 'c1-gereksiz', min: 85, sittings: 3,
can: [['Cut the word that adds nothing', 'أن تحذف الكلمة التي لا تضيف شيئًا'], ['Hear when two words fight', 'أن تنتبه حين تتناقض كلمتان'], ['Choose: led to, or made possible', 'أن تختار: أدى إلى، أم أتاح'], ['Tell how an idea changed over time', 'أن تحكي كيف تغيّرت فكرة عبر الزمن']],
warm: [
  ['c1-masindan-once', ['tr', 'from tomorrow on', 'اعتبارًا من الغد', 'yarından itibaren']],
  ['c1-mis-gibi', ['fill', 'Uyuyor___ gibi yaptım.', 'muş', 'I pretended to be asleep', 'uyuyor-muş gibi.', '‏uyuyor-muş gibi.', { stem: 'uyuyor' }]],
  ['b1-istes', ['mc', 'İki takım yarın ___.', ['karşılaşacak', 'karşılayacak', 'karşılanacak'], 0, 'each other', 'أحدهما الآخر', { no: { 'karşılayacak': ['That is “to welcome”.', 'هذه «يستقبل».'], 'karşılanacak': ['That is “to be welcomed”.', 'هذه «يُستقبل».'] } }]]
],
intro: {
  title: 'Aşağı yukarı tam üç kişi', en: 'Roughly exactly three people', ar: 'نحو ثلاثة أشخاص بالضبط',
  scene: ['Tomás has written a speech for the astronomy club. Ayla has a red pen.', 'كتب توماس كلمة لنادي الفلك. ومع أيلا قلم أحمر.'],
  lines: [
    ['Tomás', '“Değerli ve kıymetli misafirler, dünya küresel bir küredir …”', '“Dear and dear guests, the earth is a spherical sphere …”', '«الضيوف الأعزاء والأعزاء، الأرض كرة كروية …»'],
    ['Ayla', 'Dur. “Değerli” yeter. Küre zaten yuvarlaktır.', 'Stop. “Dear” is enough. A sphere is round anyway.', 'توقف. «الأعزاء» تكفي. والكرة مستديرة أصلًا.'],
    ['Tomás', '“Kulübümüzün aşağı yukarı tam yirmi üyesi var.”', '“Our club has roughly exactly twenty members.”', '«في نادينا نحو عشرين عضوًا بالضبط.»'],
    ['Ayla', 'Aşağı yukarı mı, tam mı?', 'Roughly or exactly?', 'نحو أم بالضبط؟'],
    ['Tomás', 'Üç kişiyiz.', 'There are three of us.', 'نحن ثلاثة.'],
    ['Ayla', 'O zaman “tam” yaz.', 'Then write “exactly”.', 'إذن اكتب «بالضبط».'],
    ['Tomás', '“Yağmur, geçen toplantının iptal edilmesini sağladı.”', '“Thanks to the rain the last meeting was cancelled.”', '«أتاح المطر إلغاء الاجتماع الماضي.»'],
    ['Ayla', 'Sen gelmek istemiyordun, değil mi?', 'You didn’t want to come, did you?', 'لم تكن تريد المجيء، أليس كذلك؟']
  ],
  notice: [
    ['mc', 'Ayla “Aşağı yukarı mı, tam mı?” diye soruyor. Why?', [['The two words contradict each other', 'الكلمتان متناقضتان'], ['She can’t count', 'لا تعرف العد'], ['The number is wrong', 'العدد خطأ']], 0, 'Roughly or exactly: choose one.', 'تقريبًا أم بالضبط: اختر واحدة.', { plain: true, pr: 'تسأل أيلا: ‏“Aşağı yukarı mı, tam mı?”‎ لماذا؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Ayla neden “Sen gelmek istemiyordun” diyor?', ['“sağladı” iyi sonuçlar için kullanılır.', 'Tomás geç geldi.', 'Toplantı çok uzundu.'], 0, 'sağlamak: a good result. So he was glad!', '‏sağlamak لنتيجة جيدة. إذن كان مسرورًا!']
  ]
},
rules: [
  { h: ['1. A word too many', '1. كلمة زائدة'],
    p: [['Read the sentence without it. Nothing lost? Then cut it: annemle birlikte → annemle; geri iade etmek → iade etmek; ilk önce → önce.', 'اقرأ الجملة دونها. لم ينقص شيء؟ احذفها: ‏annemle birlikte ← annemle؛ ‏geri iade etmek ← iade etmek؛ ‏ilk önce ← önce.']],
    pair: [['Kulağıma sessizce fısıldadı.', 'She whispered quietly into my ear.', 'همست في أذني بصوت خافت.'], ['Kulağıma fısıldadı.', 'She whispered into my ear. (enough!)', 'همست في أذني. (يكفي!)']],
    check: [['mc', 'Hangi kelime gereksiz? “Paketi geri iade ettim.”', ['geri', 'paketi', 'ettim'], 0, 'iade etmek already means to give back.', '‏iade etmek تعني الإرجاع أصلًا.', { skill: 'extra', no: { 'paketi': ['Then we don’t know what.', 'عندها لا نعرف ماذا.'], 'ettim': ['That is the verb.', 'هذا هو الفعل.'] } }]] },
  { h: ['2. Words that fight', '2. كلمات تتشاجر'],
    p: [['aşağı yukarı ↔ tam, kesinlikle ↔ belki, eminim ↔ galiba, şüphesiz ↔ olabilir. Decide how sure you are, then say it once.', '‏aşağı yukarı ↔ tam, kesinlikle ↔ belki, eminim ↔ galiba, şüphesiz ↔ olabilir. قرّر درجة يقينك ثم قلها مرة واحدة.']],
    check: [['mc', 'Hangi cümle çelişkisiz?', ['Galiba yarın gelir.', 'Eminim, galiba gelir.', 'Kesinlikle belki gelir.'], 0, 'One degree of certainty.', 'درجة يقين واحدة.', { skill: 'extra', no: { 'Eminim, galiba gelir.': ['Sure and not sure.', 'واثق وغير واثق.'], 'Kesinlikle belki gelir.': ['Certainly perhaps?', 'حتمًا ربما؟'] } }]] },
  { h: ['3. Good result, bad result', '3. نتيجة جيدة ونتيجة سيئة'],
    p: [['Good: sağlamak, sayesinde. Bad: neden olmak, yol açmak, yüzünden. neden olmak and yol açmak take -(y)A: göçe yol açtı.', 'جيدة: ‏sağlamak, sayesinde. سيئة: ‏neden olmak, yol açmak, yüzünden. و neden olmak و yol açmak تأخذان ‎-(y)A: ‏göçe yol açtı.']],
    parts: [[[['göç', 's', 'migration', 'هجرة'], ['e', 'c', 'to', 'إلى'], ['yol', 'o', 'way', 'طريق'], ['aç', 's', 'open', 'يفتح'], ['tı', 't', 'past', 'ماضٍ']], 'it led to migration', 'أدى إلى الهجرة']],
    check: [['mc', 'Yeni köprü, köyün gelişmesini ___.', ['sağladı', 'neden oldu', 'yüzünden'], 0, 'A good result, and -(y)I.', 'نتيجة جيدة ومعها ‎-(y)I.', { skill: 'word', no: { 'neden oldu': ['For bad results, and with -(y)A.', 'للنتائج السيئة ومع ‎-(y)A.'], 'yüzünden': ['That is not a verb.', 'هذه ليست فعلًا.'] } }]] },
  { h: ['4. Near twins', '4. توائم متقاربة'],
    p: [['tanışmak: to meet (ile). tanıtmak: to introduce, present (-(y)I). tanıştırmak: to introduce two people. öğrenim: what you do at university; öğretim: what the teacher does.', '‏tanışmak: يتعرف (مع ile). ‏tanıtmak: يعرّف بـ (‎-(y)I). ‏tanıştırmak: يعرّف شخصين ببعضهما. ‏öğrenim: ما يفعله الطالب؛ ‏öğretim: ما يفعله المعلم.']],
    check: [['mc', 'Seni kardeşimle ___.', ['tanıştırayım', 'tanıtayım', 'tanışayım'], 0, 'I bring two people together.', 'أجمع بين شخصين.', { skill: 'word', no: { 'tanıtayım': ['With ile you need the “each other” verb.', 'مع ile تحتاج فعل «أحدهما الآخر».'], 'tanışayım': ['That is “let me meet”.', 'هذه «دعني أتعرف».'] } }]] },
  { h: ['5. One verb, two endings', '5. فعلان بلاحقتين مختلفتين'],
    p: [['Ona güvenir ve onu severim: güvenmek wants -(y)A, sevmek -(y)I, so you need two words. It is the mistake even careful writers make.', '‏Ona güvenir ve onu severim: ‏güvenmek تطلب ‎-(y)A و sevmek ‎-(y)I فتحتاج كلمتين. وهو خطأ يقع فيه حتى الكتّاب المتأنون.']],
    check: [['mc', 'Bizi izledi ve ___ güldü.', ['bize', 'bizi', 'bizden'], 0, 'gülmek wants -(y)A.', '‏gülmek تطلب ‎-(y)A.', { skill: 'word', no: { 'bizi': ['That belongs to izledi.', 'هذه لـ izledi.'], 'bizden': ['Not “from us”.', 'ليست «منا».'] } }]] }
],
graded: [
  { h: ['1. Shorter is better', '1. الأقصر أفضل'], ex: [['Annemle geldim.', 'I came with my mother.', 'جئت مع أمي.'], ['Paketi iade ettim.', 'I returned the parcel.', 'أرجعت الطرد.']] },
  { h: ['2. Say it once', '2. قلها مرة'], ex: [['Aşağı yukarı yüz kişi vardı.', 'There were about a hundred people.', 'كان هناك نحو مئة شخص.'], ['Sınıfta tam yirmi kişi var.', 'There are exactly twenty people in class.', 'في الصف عشرون شخصًا بالضبط.']] },
  { h: ['3. The right verb', '3. الفعل الصحيح'], ex: [['Kuraklık göçe yol açtı.', 'Drought led to migration.', 'أدى الجفاف إلى الهجرة.'], ['Bu burs okumamı sağladı.', 'This scholarship made it possible for me to study.', 'أتاحت لي هذه المنحة أن أدرس.'], ['Kendimi tanıtayım.', 'Let me introduce myself.', 'دعني أعرّف بنفسي.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Yazımı okudun mu?', 'Have you read my text?', 'هل قرأت نصي؟'], ['— Okudum. İlk cümle çok uzun ve çok uzun.', 'I have. The first sentence is very long and very long.', 'قرأته. الجملة الأولى طويلة جدًا وطويلة جدًا.'], ['— Aynı şeyi iki kez söyledin!', 'You said the same thing twice!', 'قلت الشيء نفسه مرتين!'], ['— Sen de.', 'So did you.', 'وأنت كذلك.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['İnsan bilmediği bir şeye bir hayvan koyar, bildikçe hayvanı çeker, yerine bir sayı koyar.', 'Where people do not know something they put an animal; as they learn they take the animal away and put a number in its place.', 'يضع الإنسان حيوانًا مكان ما لا يعرفه، وكلما عرف سحب الحيوان ووضع مكانه رقمًا.'], ['Bir kütüphaneci, bir çubukla ve bir gölgeyle, hiç yerinden kalkmadan dünyanın çevresini hesapladı.', 'A librarian worked out the distance round the earth with a stick and a shadow, without ever getting up.', 'حسب أمين مكتبة محيط الأرض بعصا وظل دون أن يقوم من مكانه.']] }
],
coreNote: ['The first group is geography, the second you will meet in any article. küremsi, elipsoid, topografik, sapma: just recognise them.', 'المجموعة الأولى جغرافيا، والثانية تلقاها في أي مقال. أما küremsi, elipsoid, topografik, sapma فيكفي أن تتعرف عليها.'],
core: [
  { h: ['The Earth', 'الأرض'], w: [['yerküre', [['yerküremiz', 'our globe', 'كرتنا الأرضية']], [['yerkürenin çevresi', 'the distance round the globe', 'محيط الكرة الأرضية']]], ['küre', [['küresel', 'global; spherical', 'عالمي؛ كروي']], [['küresel ısınma', 'global warming', 'الاحترار العالمي']]], ['kutup', [['kutuplar', 'the poles', 'القطبان']], [['Kuzey Kutbu', 'the North Pole', 'القطب الشمالي']]], ['ekvator', [['ekvatorda', 'on the equator', 'على خط الاستواء']], [['ekvatora yakın', 'close to the equator', 'قريب من خط الاستواء']]], ['yerçekimi', [['yerçekimsiz', 'without gravity', 'بلا جاذبية']], [['yerçekimi kuvveti', 'the force of gravity', 'قوة الجاذبية']]], ['çap', [['çapı', 'its diameter', 'قطره']], [['on metre çapında', 'ten metres across', 'قطره عشرة أمتار']]]] },
  { h: ['Ideas', 'الأفكار'], w: [['inanış', [['inanışa göre', 'according to the belief', 'حسب الاعتقاد']], [['eski bir inanış', 'an old belief', 'اعتقاد قديم']]], ['milat', [['milattan önce', 'BC', 'قبل الميلاد']], [['hayatımın miladı', 'the turning point of my life', 'نقطة تحول حياتي']]], ['aşina', [['aşinayım', 'I am familiar with it', 'أنا على معرفة به']], [['bu konuya aşina', 'familiar with this subject', 'مطّلع على هذا الموضوع']]], ['kıyas', [['kıyasla', 'compared to', 'مقارنةً بـ']], [['geçen yıla kıyasla', 'compared to last year', 'مقارنةً بالعام الماضي']]], ['oluşum', [['oluşumu', 'its formation', 'تكوّنه']], [['dağların oluşumu', 'the formation of mountains', 'تكوّن الجبال']]], ['ritüel', [['ritüeli', 'its ritual', 'طقسه']], [['sabah ritüeli', 'a morning ritual', 'طقس الصباح']]]] }
],
extra: [['gereksiz', 'unnecessary', 'غير ضروري'], ['çelişmek', 'to contradict', 'يتناقض'], ['yol açmak', 'to lead to (bad)', 'يؤدي إلى (سيئ)'], ['neden olmak', 'to cause (bad)', 'يسبب (سيئًا)'], ['sağlamak', 'to make possible (good)', 'يتيح (جيدًا)'], ['tanıtmak', 'to introduce, present', 'يعرّف بـ'], ['ufuk', 'horizon', 'أفق'], ['uydu', 'satellite', 'قمر صناعي']],
guided: [
  ['match', [['ilk önce', 'önce'], ['geri iade etmek', 'iade etmek'], ['fikir ve düşünceler', 'düşünceler'], ['annemle birlikte', 'annemle'], ['kötü sonucu sağlamak', 'kötü sonuca yol açmak']], 'Match the long version with the better one.', 'صل الصيغة الطويلة بالأفضل.'],
  ['mc', 'Hangi kelime gereksiz? “Karşılıklı selamlaştık.”', ['karşılıklı', 'selamlaştık', 'Hiçbiri'], 0, '-lAş already means each other.', '‎-lAş تعني «أحدنا الآخر» أصلًا.', { skill: 'extra', hint: ['What does -laş already say?', 'ماذا تقول ‎-laş أصلًا؟'], no: { 'selamlaştık': ['Then there is no verb.', 'عندها لا فعل.'], 'Hiçbiri': ['Cut one word: nothing is lost.', 'احذف كلمة: لا يضيع شيء.'] } }],
  ['mc', 'Sigara birçok hastalığa ___.', ['yol açıyor', 'imkân veriyor', 'sağlıyor'], 0, 'Bad result.', 'نتيجة سيئة.', { skill: 'word', hint: ['Is it a gift?', 'هل هي هدية؟'], see: ['Kuraklık göçe yol açtı.', 'Drought led to migration.', 'أدى الجفاف إلى الهجرة.'], no: { 'imkân veriyor': ['As if illness were a chance!', 'كأن المرض فرصة!'], 'sağlıyor': ['Only for good results.', 'للنتائج الجيدة فقط.'] } }],
  ['fill', 'Fırtına, elektriğin kesilmesi___ neden oldu.', 'ne', 'to', 'kesilmesi-ne neden oldu.', '‏kesilmesi-ne neden oldu.', { stem: 'kesilmesi', skill: 'word', hint: ['After -sI comes n first.', 'بعد ‎-sI تأتي n أولًا.'] }],
  ['order', 'Seni en yakın arkadaşımla tanıştırmak istiyorum.', 'I want to introduce you to my closest friend.', 'أريد أن أعرّفك بأقرب صديق لي.', { hint: ['The person with -(y)lA stands before the verb.', 'الشخص مع ‎-(y)lA يقف قبل الفعل.'] }],
  ['mc', '“Eminim, belki kazanırız.” Nasıl düzeltirsin?', ['Belki kazanırız.', 'Eminim, galiba kazanırız.', 'Kesinlikle belki kazanırız.'], 0, 'One degree only.', 'درجة واحدة فقط.', { skill: 'extra', hint: ['Sure or not?', 'واثق أم لا؟'], no: { 'Eminim, galiba kazanırız.': ['Still two degrees.', 'ما زالتا درجتين.'], 'Kesinlikle belki kazanırız.': ['Even worse.', 'أسوأ.'] } }],
  ['fill', 'Ona inanıyor ve ___ seviyorum.', 'onu', 'sevmek wants …', 'ona inanmak, onu sevmek.', '‏ona inanmak, onu sevmek.', { skill: 'word', hint: ['Whom do I love?', 'مَن أحب؟'] }],
  ['mc', 'Teyzem Ankara’da ___ görüyor; kimya okuyor.', ['öğrenim', 'öğretim', 'öğretmen'], 0, 'What a student does.', 'ما يفعله الطالب.', { skill: 'word', hint: ['She is the student.', 'هي الطالبة.'], no: { 'öğretim': ['That is teaching.', 'هذا التدريس.'], 'öğretmen': ['That is a person.', 'هذا شخص.'] } }]
],
practice: [
  ['fix', 'Ona ilk önce ben söyledim.', 'Ona önce ben söyledim.|Ona ilk ben söyledim.', 'One of the two.', 'واحدة من الاثنتين.', { skill: 'extra' }],
  ['fix', 'Aşağı yukarı tam bin lira ödedim.', 'Aşağı yukarı bin lira ödedim.|Tam bin lira ödedim.', 'Roughly or exactly.', 'تقريبًا أم بالضبط.', { skill: 'extra' }],
  ['fix', 'Yağmur, maçın iptal edilmesini sağladı.', 'Yağmur, maçın iptal edilmesine neden oldu.|Yağmur, maçın iptal edilmesine yol açtı.|Yağmur maçın iptal edilmesine neden oldu.|Yağmur maçın iptal edilmesine yol açtı.', 'A bad result: -(y)A neden oldu.', 'نتيجة سيئة: ‎-(y)A neden oldu.', { skill: 'word' }],
  ['fix', 'Senin sayende treni kaçırdık.', 'Senin yüzünden treni kaçırdık.', 'A bad result: yüzünden.', 'نتيجة سيئة: ‏yüzünden.', { skill: 'word' }],
  ['fix', 'Çocukları sever ve ilgilenirim.', 'Çocukları sever ve onlarla ilgilenirim.', 'ilgilenmek wants ile.', '‏ilgilenmek تطلب ile.', { skill: 'word' }],
  ['fill', 'Kaza, yolun kapanması___ yol açtı.', 'na', 'to', 'kapanması-na yol açtı.', '‏kapanması-na yol açtı.', { stem: 'kapanması', skill: 'word' }],
  ['fill', 'Küçük bir hata büyük bir soruna yol ___. (geçmiş)', 'açtı', 'led to', 'yol açmak.', '‏yol açmak: يؤدي إلى.', { skill: 'word' }],
  ['tr', 'Let me introduce myself. (kendi, tanıtmak)', 'دعني أعرّف بنفسي.', 'Kendimi tanıtayım.|Size kendimi tanıtayım.', { skill: 'word' }],
  ['tr', 'Drought led to migration. (kuraklık, göç)', 'أدى الجفاف إلى الهجرة.', 'Kuraklık göçe yol açtı.|Kuraklık göçe neden oldu.', { skill: 'word' }],
  ['tr', 'There were about a hundred people. (aşağı yukarı)', 'كان هناك نحو مئة شخص.', 'Aşağı yukarı yüz kişi vardı.|Orada aşağı yukarı yüz kişi vardı.', { skill: 'extra' }],
  ['build', 'bu / burs / ben / üniversite / oku- / sağla- (geçmiş)', 'Bu burs üniversitede okumamı sağladı.|Bu burs benim üniversitede okumamı sağladı.|Bu burs üniversite okumamı sağladı.', 'Thank for the scholarship with the right verb.', 'اشكر على المنحة بالفعل الصحيح.', { skill: 'word' }]
],
dictation: [['Kuraklık göçe yol açtı.', 'Drought led to migration.', 'أدى الجفاف إلى الهجرة.'], ['Kendimi tanıtayım.', 'Let me introduce myself.', 'دعني أعرّف بنفسي.'], ['Yerküre kutuplardan basıktır.', 'The globe is flattened at the poles.', 'الكرة الأرضية مفلطحة عند القطبين.']],
readMore: [
  ['mc', 'What does the writer think of the old beliefs?', [['They were answers to a serious question', 'كانت إجابات عن سؤال جاد'], ['They were stupid', 'كانت غبية'], ['They were true', 'كانت صحيحة']], 0, '“Biz neyin üstünde duruyoruz?”', '«Biz neyin üstünde duruyoruz?» على ماذا نقف؟', { plain: true, pr: 'ما رأي الكاتب في المعتقدات القديمة؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Why does the writer say there is nothing missing in the drawing?', [['Every child needs a story under the number', 'تحت كل رقم يحتاج الطفل إلى حكاية'], ['The turtle is there', 'السلحفاة موجودة'], ['It is scientifically exact', 'لأنه دقيق علميًا']], 0, 'Gravity bored her; the boat did not.', 'أملّتها الجاذبية، أما القارب فلا.', { plain: true, pr: 'لماذا يقول الكاتب إن الرسم لا ينقصه شيء؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. The ship, the old beliefs, the stick and the shadow, the drawing. No unnecessary word!', 'أغلق النص. السفينة، المعتقدات القديمة، العصا والظل، الرسم. ولا كلمة زائدة!'], model: 'Yazarın balıkçı dedesi, dünyanın yuvarlak olduğunu uzaklaşan gemilerin direklerinden öğrenmiş. Eski insanlar dünyayı bir hayvanın sırtına koyardı. Sonra bir kütüphaneci, bir çubuk ve bir gölgeyle dünyanın çevresini hesapladı. Yazar kızına yerçekimini anlatınca kız esnedi, gemiyi anlatınca bir resim çizdi. Resimde dünya, dedesinin kayığını taşıyor.' },
mission: { title: ['What people used to believe', 'ما كان الناس يعتقدونه'], task: ['Tell one old belief about nature (from your country or invented) and how people learned better. Speak for a minute, write it, then cut at least two words and say which.', 'احكِ معتقدًا قديمًا عن الطبيعة (من بلدك أو من خيالك) وكيف عرف الناس الصواب. تحدث دقيقة ثم اكتب، ثم احذف كلمتين على الأقل واذكرهما.'],
  steps: [['The belief', 'المعتقد'], ['What it explained, and what it led to: yol açmak', 'ماذا كان يفسر وإلى ماذا أدى: ‏yol açmak'], ['Who asked the first question?', 'مَن طرح السؤال الأول؟'], ['What we know today', 'ما نعرفه اليوم'], ['The words you cut', 'الكلمات التي حذفتها']],
  model: 'Köyümüzün yaşlıları, kuyuda ay olduğuna inanırdı. Ay kuyuya düşmüş, geceleri çıkıyormuş; bu yüzden akşamdan sonra kimse su çekmezdi. Bu inanış, yazın kavgalara yol açardı: Herkes gündüz kuyunun başında sıra beklerdi. Bir gece ninem, daha yedi yaşındayken, uyuyamamış ve bir kova su çekmiş. Kovanın içinde ay varmış. Kovayı eve taşımış, içeri girince ay kaybolmuş. “Ay kuyuda değil” demiş sabah, “gökte; su yalnızca ona bakıyor.” Bugün buna yansıma diyoruz. Ninemin cümlesi bence daha güzel. — Sildiklerim: “ilk önce” yerine “önce” yazdım, sonra onu da attım. “Kendi ninem” ifadesinde “kendi”ye gerek yoktu.' },
aloud: ['Kuraklık göçe yol açtı.', 'Kendimi tanıtayım.', 'Aşağı yukarı yüz kişi vardı.', 'Seni kardeşimle tanıştırayım.'],
auto: { min: 65, need: [['any', 1, 'yol açtı|yol açar|yol açardı|yol açıyor|yol açmış|yol açıyordu|neden oldu|neden olur|neden olurdu|neden oluyor|neden olmuş|sağladı|sağlar|sağlıyor', 'yol açmak, neden olmak or sağlamak', '‏yol açmak أو neden olmak أو sağlamak'], ['any', 1, 'çünkü|bu yüzden|bu nedenle|böylece|oysa|bugün', 'a word that joins ideas', 'كلمة تربط الأفكار']] },
slips: [
  { who: 'ar', bad: 'Fikir ve düşüncelerimi yazdım.', good: 'Düşüncelerimi yazdım.', why: ['Arabic likes pairs of near-synonyms; Turkish prose prefers one word.', 'العربية تحب أزواج المترادفات، أما النثر التركي فيفضّل كلمة واحدة.'] },
  { who: 'en', bad: 'Kendimi tanıştırayım. (introduce myself)', good: 'Kendimi tanıtayım.', why: ['English has one “introduce”; Turkish has two.', 'الإنجليزية فيها introduce واحدة، والتركية فيها اثنتان.'] },
  { who: 'all', bad: 'Yağmur kazayı sağladı.', good: 'Yağmur kazaya neden oldu.', why: ['sağlamak is only for good things.', '‏sağlamak للأشياء الجيدة فقط.'] },
  { who: 'all', bad: 'Ona güvenir ve severim.', good: 'Ona güvenir ve onu severim.', why: ['Each verb asks for its own ending.', 'كل فعل يطلب لاحقته.'] }
],
test: [
  ['mc', 'Hangi cümle yalın?', ['Bizi evine davet etti.', 'Bizi evine gelmemiz için davet etti.', 'Bizi kendi evine gelmeye çağırıp davet etti.'], 0, 'davet etmek already says “come”.', '‏davet etmek تعني «تعالوا» أصلًا.', { skill: 'extra' }],
  ['mc', '“Kesinlikle geç kalmış olabilir.” Sorun ne?', ['İki kelime çelişiyor.', 'Özne eksik.', 'Zaman yanlış.'], 0, 'certain ↔ possible', 'مؤكد ↔ ممكن', { skill: 'extra' }],
  ['mc', 'Bu ilaç hastanın iyileşmesini ___.', ['sağladı', 'yol açtı', 'neden oldu'], 0, 'A good result, -(y)I.', 'نتيجة جيدة ومعها ‎-(y)I.', { skill: 'word' }],
  ['mc', 'Firma yeni telefonunu yarın ___.', ['tanıtacak', 'tanışacak', 'tanıştıracak'], 0, 'tanıtmak: to present.', '‏tanıtmak: يعرض ويعرّف.', { skill: 'word' }],
  ['fill', 'Yanlış ilaç, ölüm___ neden olabilir.', 'e', 'to', 'ölüm-e neden olmak.', '‏ölüm-e neden olmak.', { stem: 'ölüm', skill: 'word' }],
  ['fix', 'Kitabı kütüphaneye geri iade ettim.', 'Kitabı kütüphaneye iade ettim.|Kitabı kütüphaneye geri verdim.', 'iade = geri vermek.', '‏iade = ‏geri vermek أي الإرجاع.', { skill: 'extra' }],
  ['fix', 'Sana inanır ve severim.', 'Sana inanır ve seni severim.|Sana inanırım ve seni severim.', 'sevmek wants seni.', '‏sevmek تطلب seni.', { skill: 'word' }],
  ['fix', 'Kar, okulların kapanmasını sağladı. (kötü sonuç)', 'Kar, okulların kapanmasına neden oldu.|Kar, okulların kapanmasına yol açtı.|Kar okulların kapanmasına neden oldu.|Kar okulların kapanmasına yol açtı.', '-(y)A neden oldu.', '‎-(y)A neden oldu: سبّب.', { skill: 'word' }],
  ['tr', 'I returned the parcel. (iade etmek)', 'أرجعت الطرد.', 'Paketi iade ettim.|Ben paketi iade ettim.', { skill: 'extra' }],
  ['tr', 'I want to introduce you to my brother. (sen, kardeşim, tanıştırmak)', 'أريد أن أعرّفك بأخي.', 'Seni kardeşimle tanıştırmak istiyorum.|Ben seni kardeşimle tanıştırmak istiyorum.', { skill: 'word' }]
],
recall: [['Drought led to migration.', 'أدى الجفاف إلى الهجرة.', 'Kuraklık göçe yol açtı.'], ['Let me introduce myself.', 'دعني أعرّف بنفسي.', 'Kendimi tanıtayım.'], ['There were about a hundred people.', 'كان هناك نحو مئة شخص.', 'Aşağı yukarı yüz kişi vardı.'], ['This scholarship made it possible for me to study.', 'أتاحت لي هذه المنحة أن أدرس.', 'Bu burs okumamı sağladı.'], ['compared to last year', 'مقارنةً بالعام الماضي', 'geçen yıla kıyasla'], ['global warming', 'الاحترار العالمي', 'küresel ısınma'], ['I trust him and I love him.', 'أثق به وأحبه.', 'Ona güvenir ve onu severim.']],
skills: { extra: ['extra and clashing words', 'كلمات زائدة ومتناقضة'], word: ['the right word and ending', 'الكلمة واللاحقة الصحيحتان'] }
});
