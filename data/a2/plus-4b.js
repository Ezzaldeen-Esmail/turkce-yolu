/* A2 · 4B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a2-4b', {
tag: 'a2-pekistirme', min: 100, sittings: 3,
can: [['Follow a tale and retell it', 'أن تتابع حكاية وترويها'], ['Describe vividly: snow-white, brand new', 'أن تصف بقوة: ناصع البياض، جديد تمامًا'], ['Give your opinion with bence', 'أن تعطي رأيك بـ bence'], ['Say how something is done: quietly, slowly', 'أن تقول كيف يُفعل الشيء: بهدوء، ببطء']],
warm: [
  ['a2-mis', ['suf', 'Bir zamanlar uzak bir ülkede bir kız yaşıyor___.', 'muş', ['muş', 'mış', 'müş', 'du'], 'yaşıyor: o; a tale.', 'yaşıyor: حركة o؛ حكاية.', { stem: 'yaşıyor', no: { 'du': ['Nobody saw a tale: -muş.', 'لا أحد رأى الحكاية: ‎-muş.'] } }]],
  ['a2-mis', ['fill', 'Bir var___, bir yokmuş.', 'mış', 'how a tale opens', 'var: a.', 'var: حركة a.', { stem: 'var' }]],
  ['a2-gibi-kadar', ['tr', 'white like snow', 'أبيض كالثلج', 'kar gibi beyaz']]
],
intro: {
  title: 'Bana bir masal anlat', en: 'Tell me a tale', ar: 'احكِ لي حكاية',
  scene: ['Selin is looking after her little cousin Can. It is bedtime.', 'تعتني سيلين بابن عمها الصغير جان. حان وقت النوم.'],
  lines: [
    ['Can', 'Selin abla, masal anlatsana!', 'Selin, tell me a tale!', 'سيلين، احكي لي حكاية!'],
    ['Selin', 'Peki. Bir varmış, bir yokmuş. Yemyeşil bir ormanda küçücük bir evcik varmış …', 'All right. Once upon a time, in a lush green forest, there was a tiny little house …', 'حسنًا. كان يا ما كان، في غابة شديدة الخضرة، بيت صغير جدًا …'],
    ['Can', 'Kapısı ne renkmiş?', 'What colour was its door?', 'ما لون بابه؟'],
    ['Selin', 'Kıpkırmızıymış! İçeride yapayalnız bir ayı yaşıyormuş.', 'Bright red! A bear lived inside, all alone.', 'أحمر قانٍ! وكان يعيش فيه دب وحيد تمامًا.'],
    ['Can', 'Bence ayı iyi biri.', 'I think the bear is a good one.', 'برأيي الدب طيب.'],
    ['Selin', 'Bence de! Şimdi yavaşça gözlerini kapat …', 'So do I! Now slowly close your eyes …', 'وبرأيي أيضًا! الآن أغمض عينيك ببطء …']
  ],
  notice: [
    ['mc', 'yeşil → yemyeşil, kırmızı → kıpkırmızı. What happens?', [['the beginning is doubled', 'يتكرر أول الكلمة'], ['the word becomes small', 'تصبح الكلمة مصغرة'], ['it becomes a question', 'تصبح سؤالًا']], 0, 'The first piece comes twice, and the colour gets stronger.', 'يأتي أول جزء مرتين فيقوى اللون.', { plain: true, pr: '‏yeşil ← yemyeşil، ‏kırmızı ← kıpkırmızı.‎ ماذا يحدث؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Ormandaki evde kim yaşıyormuş?', ['Bir ayı', 'Bir kız', 'Bir dev'], 0, '“Yapayalnız bir ayı yaşıyormuş.”', '«Yapayalnız bir ayı yaşıyormuş.»']
  ]
},
rules: [
  { h: ['Stronger: bembeyaz', 'أقوى: ‏bembeyaz'],
    p: [['Take the beginning of the word up to its first vowel, close it with m, p, s or r, and put it in front: be + m + beyaz = bembeyaz, white as snow. ye + p + yeni = yepyeni, brand new.', 'خذ بداية الكلمة حتى أول حركة، وأغلقها بـ m أو p أو s أو r وضعها في الأمام: ‏be + m + beyaz = bembeyaz ناصع البياض. ‏ye + p + yeni = yepyeni جديد تمامًا.'], ['Which of the four letters? There is no rule. Learn ten as whole words, and use only those you have heard.', 'أي حرف من الأربعة؟ لا قاعدة. احفظ عشر كلمات كاملة واستخدم ما سمعته فقط.']],
    table: { head: ['Normal', 'Strong'], rows: [['beyaz', 'bembeyaz'], ['siyah', 'simsiyah'], ['yeşil', 'yemyeşil'], ['mavi', 'masmavi'], ['kırmızı', 'kıpkırmızı'], ['sarı', 'sapsarı'], ['yeni', 'yepyeni'], ['temiz', 'tertemiz'], ['boş', 'bomboş'], ['yalnız', 'yapayalnız']] },
    check: [['mc', 'You cleaned for three hours. The kitchen is ___.', ['tertemiz', 'temtemiz', 'çok tertemiz'], 0, 'te + r + temiz.', '‏te + r + temiz.', { pr: 'نظفت ثلاث ساعات. المطبخ ___.', skill: 'strong', no: { 'temtemiz': ['The idea is right, the letter is r.', 'الفكرة صحيحة لكن الحرف r.'], 'çok tertemiz': ['It is already as strong as it can be: no çok.', 'هي في أقصى قوتها: لا حاجة إلى çok.'] } }]] },
  { h: ['Small and dear: -CIk', 'صغير ومحبوب: ‎-CIk'],
    p: [['ev → evcik, a little house; kedi → kedicik, a dear little cat. Often in tales and to children. Three words lose their k: küçük → küçücük, tiny; sıcak → sıcacık, nice and warm; ufak → ufacık.', '‏ev ← evcik بيت صغير؛ ‏kedi ← kedicik قطيطة. كثيرة في الحكايات ومع الأطفال. وتفقد ثلاث كلمات حرف k: ‏küçük ← küçücük صغير جدًا؛ ‏sıcak ← sıcacık دافئ لذيذ؛ ‏ufak ← ufacık.'], ['-cağız / -ceğiz adds pity: kızcağız, the poor girl; adamcağız, the poor man.', '‎-cağız / -ceğiz تضيف الشفقة: ‏kızcağız المسكينة؛ ‏adamcağız المسكين.']],
    check: [['a2-cik-ca', ['mc', 'Outside it snows; inside the soup is nice and warm: ___ çorba', ['sıcacık', 'sıcakcık', 'sıcakça'], 0, 'sıcak loses k: sıcacık.', 'تفقد sıcak حرف k: ‏sıcacık.', { pr: 'الثلج في الخارج، وفي الداخل حساء دافئ لذيذ: ‏___ çorba', skill: 'small', no: { 'sıcakcık': ['The k falls out.', 'يسقط حرف k.'], 'sıcakça': ['That is “rather hot”, not cosy.', 'هذه «حار نوعًا ما» لا «دافئ لذيذ».'] } }]]] },
  { h: ['How: -CA', 'كيف: ‎-CA'],
    p: [['After an adjective -ca / -ce / -ça / -çe tells how: sessizce, quietly; yavaşça, slowly; güzelce, nicely. ç after a hard consonant.', 'بعد صفة، ‎-ca / -ce / -ça / -çe تقول كيف: ‏sessizce بهدوء؛ ‏yavaşça ببطء؛ ‏güzelce جيدًا. و ç بعد حرف مهموس.'], ['With numbers and time it means “lots of”: saatlerce, for hours; yüzlerce insan, hundreds of people. With a group: ailece, the whole family together.', 'مع الأعداد والوقت تعني الكثرة: ‏saatlerce لساعات؛ ‏yüzlerce insan مئات الناس. ومع مجموعة: ‏ailece كل العائلة معًا.']],
    build: { ends: ['ca', 'ce', 'ça', 'çe'], words: [['sessiz', 'ce'], ['yavaş', 'ça'], ['güzel', 'ce'], ['kibar', 'ca'], ['açık', 'ça'], ['saatler', 'ce'], ['günler', 'ce']] },
    check: [['a2-cik-ca', ['suf', 'Bebek uyuyor, sessiz___ konuşalım.', 'ce', ['ce', 'ca', 'çe', 'cik'], 'sessiz: i, z is soft.', 'sessiz: حركة i و z مجهور.', { stem: 'sessiz', skill: 'how', no: { 'cik': ['We need “how”, not “small”.', 'نحتاج «كيف» لا التصغير.'] } }]]] },
  { h: ['In my opinion: bence', 'برأيي: ‏bence'],
    p: [['bence, in my opinion; sence, in yours; bizce, sizce. For other people: Selin’e göre, according to Selin. Asking: Sence hangisi daha güzel?', '‏bence برأيي؛ ‏sence برأيك؛ ‏bizce, sizce.‎ وللآخرين: ‏Selin’e göre بحسب سيلين. للسؤال: ‏Sence hangisi daha güzel?'], ['Agreeing: Bence de. So do I, I think so too. Not: Bence değil.', 'للموافقة: ‏Bence de‎ وأنا أيضًا أرى ذلك. وللاختلاف: ‏Bence değil.']],
    check: [['a2-cik-ca', ['mc', '___ bu film nasıl? (sen)', ['Sence', 'Senin gibi', 'Seninle'], 0, 'In your opinion.', 'برأيك.', { skill: 'opinion', no: { 'Senin gibi': ['That is “like you”.', 'هذه «مثلك».'], 'Seninle': ['That is “with you”.', 'هذه «معك».'] } }]]] },
  { h: ['How a tale begins and ends', 'كيف تبدأ الحكاية وتنتهي'],
    p: [['It opens: Bir varmış, bir yokmuş. It goes on: Günlerden bir gün …, one day; sonunda, in the end. It closes: Gökten üç elma düşmüş, three apples fell from the sky: one for the teller, one for the listener, one for the hero.', 'تبدأ: ‏Bir varmış, bir yokmuş.‎ وتستمر: ‏Günlerden bir gün … ذات يوم؛ ‏sonunda في النهاية. وتُختم: ‏Gökten üç elma düşmüş «سقطت من السماء ثلاث تفاحات»: واحدة للراوي وواحدة للمستمع وواحدة للبطل.']],
    check: [['a2-mis', ['mc', '“Gökten üç elma düşmüş.” Now the tale …', [['ends', 'تنتهي'], ['begins', 'تبدأ'], ['becomes frightening', 'تصبح مخيفة']], 0, 'The three apples always close it.', 'التفاحات الثلاث تختم الحكاية دائمًا.', { plain: true, pr: '\u200e“Gökten üç elma düşmüş.”\u200e الآن الحكاية …', skill: 'tale', no: { 'begins': ['It begins with bir varmış.', 'تبدأ بـ ‏bir varmış.'], 'becomes frightening': ['Apples for everybody: a happy moment.', 'تفاح للجميع: لحظة سعيدة.'] } }]]] }
],
graded: [
  { h: ['1. Strong pictures', '1. صور قوية'], ex: [['Deniz bugün masmavi.', 'The sea is deep blue today.', 'البحر اليوم شديد الزرقة.'], ['Sokak bomboştu.', 'The street was completely empty.', 'كان الشارع خاليًا تمامًا.'], ['Yepyeni bir bisiklet almış.', 'He’s bought a brand new bike, I hear.', 'يقال إنه اشترى دراجة جديدة تمامًا.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Bence bu masal çocuklar için değil.', 'I don’t think this tale is for children.', 'برأيي هذه الحكاية ليست للأطفال.'], ['Yavaşça yürüme, geç kalacağız!', 'Don’t walk slowly, we’ll be late!', 'لا تمشِ ببطء، سنتأخر!']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Sence hangisi daha güzel?', 'Which one is nicer, do you think?', 'أيهما أجمل برأيك؟'], ['Neden yapayalnız oturuyorsun?', 'Why are you sitting all alone?', 'لماذا تجلس وحيدًا تمامًا؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Yüzün kıpkırmızı! Ne oldu?', 'Your face is bright red! What happened?', 'وجهك محمر جدًا! ماذا حدث؟'], ['— Saatlerce güneşte yürüdüm.', 'I walked in the sun for hours.', 'مشيت لساعات تحت الشمس.'], ['— Bence biraz su iç.', 'I think you should drink some water.', 'برأيي اشرب بعض الماء.'], ['— Haklısın.', 'You’re right.', 'معك حق.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Kız sessizce kapıyı açmış, içeride koskocaman bir dev uyuyormuş.', 'The girl opened the door quietly; inside a huge giant was sleeping.', 'فتحت الفتاة الباب بهدوء، وكان في الداخل عملاق ضخم نائمًا.'], ['Bayramda ailece dedeme gidiyoruz ve sıcacık börekler yiyoruz.', 'At the holiday the whole family goes to my grandfather’s and we eat nice warm börek.', 'في العيد نذهب كل العائلة إلى جدي ونأكل البورك الدافئ.']] }
],
coreNote: ['Tale words: draw the scene while you learn them.', 'كلمات الحكايات: ارسم المشهد وأنت تتعلمها.'],
core: [
  { h: ['In a tale', 'في الحكاية'], w: [['efsane', [['efsanesi', 'its legend', 'أسطورته']], [['eski bir efsane', 'an old legend', 'أسطورة قديمة']]], ['macera', [['maceralar', 'adventures', 'مغامرات']], [['macera filmi', 'an adventure film', 'فيلم مغامرات']]], ['sihirli', [['sihirliymiş', 'it was magic', 'كان سحريًا']], [['sihirli lamba', 'the magic lamp', 'المصباح السحري']]], ['cin', [['cinler', 'genies', 'الجن']], [['lambanın cini', 'the genie of the lamp', 'مارد المصباح']]], ['ölümsüz', [['ölümsüz olmak', 'to become immortal', 'أن يصبح خالدًا']], [['ölümsüz aşk', 'undying love', 'حب خالد']]]] },
  { h: ['Places and nature', 'أماكن وطبيعة'], w: [['tepe', [['tepenin üstünde', 'on top of the hill', 'فوق التلة']], [['yüksek bir tepe', 'a high hill', 'تلة عالية']]], ['diyar', [['uzak diyarlar', 'faraway lands', 'ديار بعيدة']], [['diyar diyar gezmek', 'to wander from land to land', 'التجول من بلد إلى بلد']]], ['fırtına', [['fırtınada', 'in the storm', 'في العاصفة']], [['fırtına çıkmış', 'a storm broke out', 'هبت عاصفة']]], ['sürü', [['sürüsü', 'his flock', 'قطيعه']], [['koyun sürüsü', 'a flock of sheep', 'قطيع غنم']]]] },
  { h: ['Actions', 'أفعال'], w: [['fethetmek', [['fethetmiş', 'he conquered', 'فتح']], [['şehri fethetmek', 'to conquer the city', 'فتح المدينة']]], ['incitmek', [['incitme!', 'don’t hurt!', 'لا تؤذِ!']], [['birini incitmek', 'to hurt someone', 'إيذاء شخص']]]] }
],
extra: [['masal', 'tale', 'حكاية'], ['kral, kız, dev', 'king, girl, giant', 'ملك، فتاة، عملاق'], ['koskocaman', 'huge', 'ضخم جدًا'], ['yapayalnız', 'all alone', 'وحيد تمامًا'], ['sıcacık', 'nice and warm', 'دافئ لذيذ'], ['saatlerce', 'for hours', 'لساعات'], ['Bence de.', 'I think so too.', 'وأنا أرى ذلك أيضًا.'], ['Haklısın.', 'You’re right.', 'معك حق.']],
guided: [
  ['match', [['mavi', 'masmavi'], ['temiz', 'tertemiz'], ['boş', 'bomboş'], ['siyah', 'simsiyah'], ['sarı', 'sapsarı']], 'Match the word with its strong form.', 'صل الكلمة بصيغتها القوية.'],
  ['mc', 'Kar yağmış, her yer ___!', ['bembeyaz', 'simsiyah', 'yemyeşil'], 0, 'Snow: white.', 'الثلج: أبيض.', { skill: 'strong', hint: ['What colour is snow?', 'ما لون الثلج؟'], no: { 'simsiyah': ['That is jet black.', 'هذه أسود حالك.'], 'yemyeşil': ['That is spring.', 'هذا الربيع.'] } }],
  ['a2-cik-ca', ['suf', 'Kapıyı yavaş___ aç, ses çıkarma.', 'ça', ['ça', 'ca', 'çe', 'cık'], 'yavaş: a, and ş is hard.', 'yavaş: حركة a و ş مهموس.', { stem: 'yavaş', skill: 'how', hint: ['How should you open it? And is ş hard?', 'كيف تفتحه؟ وهل ş مهموس؟'], see: ['sessizce konuştu', 'he spoke quietly', 'تكلم بهدوء'] }]],
  ['a2-cik-ca', ['mc', '— Bu renk güzel mi? — ___ çok güzel!', ['Bence', 'Benimle', 'Benim gibi'], 0, 'In my opinion.', 'برأيي.', { skill: 'opinion', hint: ['You give your opinion.', 'تعطي رأيك.'], no: { 'Benimle': ['That is “with me”.', 'هذه «معي».'], 'Benim gibi': ['That is “like me”.', 'هذه «مثلي».'] } }]],
  ['a2-cik-ca', ['mc', 'Konsere ___ kişi geldi.', ['yüzlerce', 'yüzcük', 'yüzce'], 0, 'Hundreds of: yüz-ler-ce.', 'مئات: ‏yüz-ler-ce.', { skill: 'how', hint: ['Like saatlerce.', 'مثل saatlerce.'], no: { 'yüzcük': ['That would be “a dear little face”.', 'هذه تعني «وجهًا صغيرًا محبوبًا».'], 'yüzce': ['The plural -ler is missing.', 'تنقص لاحقة الجمع ‎-ler.'] } }]],
  ['order', 'Küçücük kız yapayalnız ormanda yürüyormuş.', 'The tiny girl was walking all alone in the forest.', 'كانت الفتاة الصغيرة جدًا تمشي وحيدة في الغابة.', { hint: ['Which girl, how, where, verb.', 'أي فتاة، كيف، أين، ثم الفعل.'] }],
  ['a2-cik-ca', ['fill', 'Bayramda aile___ yemek yiyoruz.', 'ce', 'all together', 'aile: e.', 'aile: حركة e.', { stem: 'aile', skill: 'how', hint: ['The whole family as one group.', 'العائلة كلها كمجموعة واحدة.'] }]],
  ['a2-cik-ca', ['mc', 'A tiny mouse: ___ bir fare', ['küçücük', 'küçükcük', 'koskocaman'], 0, 'küçük loses k.', 'تفقد küçük حرف k.', { pr: 'فأر صغير جدًا: ‏___ bir fare', skill: 'small', hint: ['The k disappears.', 'يختفي حرف k.'], no: { 'küçükcük': ['One k too many.', 'حرف k زائد.'], 'koskocaman': ['That is an enormous mouse!', 'هذا فأر ضخم!'] } }]]
],
practice: [
  ['do', 'Make it stronger', 'اجعلها أقوى', 'yeni bir ev', 'yepyeni bir ev', 'ye + p + yeni.', '‏ye + p + yeni.', { skill: 'strong' }],
  ['do', 'Make it stronger', 'اجعلها أقوى', 'yeşil orman', 'yemyeşil orman', 'ye + m + yeşil.', '‏ye + m + yeşil.', { skill: 'strong' }],
  ['fill', 'Utandı, yüzü kıp___ oldu.', 'kırmızı', 'the colour of a shy face', 'kıpkırmızı.', '‏kıpkırmızı.', { skill: 'strong' }],
  ['a2-cik-ca', ['do', 'Say how: turn it into an adverb', 'قل كيف: حوّلها إلى ظرف', 'sessiz', 'sessizce', 'z is soft: -ce.', '‏z مجهور: ‎-ce.', { skill: 'how' }]],
  ['a2-cik-ca', ['do', 'Make it small and dear', 'صغّرها بحنان', 'ev', 'evcik', 'ev + cik.', 'ev + cik.', { skill: 'small' }]],
  ['a2-cik-ca', ['tr', 'What do you think? Which film is better? (sen)', 'أي الفيلمين أفضل برأيك؟', 'Sence hangi film daha iyi?|Sence hangi film daha güzel?|Hangi film daha iyi sence?', { skill: 'opinion' }]],
  ['a2-cik-ca', ['tr', 'I waited for you for hours. (sen)', 'انتظرتك لساعات.', 'Seni saatlerce bekledim.|Saatlerce seni bekledim.|Ben seni saatlerce bekledim.', { skill: 'how' }]],
  ['tr', 'The street is completely empty.', 'الشارع خالٍ تمامًا.', 'Sokak bomboş.', { skill: 'strong' }],
  ['fix', 'Odam çok bembeyaz.', 'Odam bembeyaz.', 'No çok before a strong form.', 'لا çok قبل الصيغة القوية.', { skill: 'strong' }],
  ['a2-cik-ca', ['fix', 'Benim göre bu çok pahalı.', 'Bence bu çok pahalı.|Bana göre bu çok pahalı.', 'bence, or bana göre.', '‏bence أو bana göre.', { skill: 'opinion' }]],
  ['a2-cik-ca', ['build', 'dev / yavaş / kapı / aç- (masal)', 'Dev yavaşça kapıyı açmış.|Dev kapıyı yavaşça açmış.', 'A line from a tale: the giant opens the door slowly.', 'سطر من حكاية: يفتح العملاق الباب ببطء.', { skill: 'how' }]]
],
dictation: [['Bir varmış, bir yokmuş.', 'Once upon a time …', 'كان يا ما كان …'], ['Deniz bugün masmavi.', 'The sea is deep blue today.', 'البحر اليوم شديد الزرقة.'], ['Bence bu masal çok güzel.', 'I think this tale is very beautiful.', 'برأيي هذه الحكاية جميلة جدًا.']],
readMore: [
  ['mc', 'What does Elif understand about the giant?', [['he is lonely', 'أنه وحيد'], ['he is hungry', 'أنه جائع'], ['he is rich', 'أنه غني']], 0, 'He says “Yapayalnızım”, so she offers him friends, not gold.', 'يقول ‏“Yapayalnızım”‎ فتعرض عليه أصدقاء لا ذهبًا.', { plain: true, pr: 'ماذا تفهم أليف عن العملاق؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', 'Why is there no flour in the village?', [['The mill does not turn without wind', 'الطاحونة لا تدور بلا ريح'], ['The giant ate it', 'أكله العملاق'], ['Elif’s mother is ill', 'والدة أليف مريضة']], 0, '“Değirmen dönmemiş, un bitmiş.”', '«Değirmen dönmemiş, un bitmiş.»', { plain: true, pr: 'لماذا لا يوجد طحين في القرية؟', ask: ['Detail', 'تفصيل'] }]
],
summary: { task: ['Close the text. Retell the tale in five sentences with -mIş.', 'أغلق النص وأعد رواية الحكاية في خمس جمل بـ ‎-mIş.'], model: 'Bir köyde rüzgâr durmuş ve un bitmiş. Elif günlerce yürümüş ve mağarada bir dev bulmuş. Rüzgâr devin torbasındaymış. Elif yapayalnız devi köye götürmüş. Dev gülmüş ve rüzgâr geri gelmiş.' },
mission: { title: ['A tale from home', 'حكاية من بلدي'], task: ['Tell a short tale from your country or your childhood, the Turkish way. Aloud first, then in writing.', 'احكِ حكاية قصيرة من بلدك أو طفولتك على الطريقة التركية، بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['Open it like a Turkish tale', 'افتتحها كحكاية تركية'], ['Who and where, with one strong form', 'من وأين، مع صيغة قوية واحدة'], ['The problem', 'المشكلة'], ['How it ends: sonunda …', 'كيف تنتهي: ‏sonunda …'], ['Three apples, and your opinion: bence …', 'التفاحات الثلاث ورأيك: ‏bence …']],
  model: 'Bir varmış, bir yokmuş. Masmavi bir denizin kenarında küçücük bir evde Cuma adında bir balıkçı yaşıyormuş. Günlerce hiç balık tutmamış. Bir gün denizden yavaşça sapsarı, altın bir yüzük çıkmış. Bu, komşunun yüzüğüymüş. Balıkçı yüzüğü geri vermiş. Sonunda komşusu ona yepyeni bir sandal almış. Gökten üç elma düşmüş. Bence en güzel hediye dürüst bir komşu.' },
aloud: ['Bir varmış, bir yokmuş.', 'Kar yağmış, her yer bembeyaz.', 'Sence hangisi daha güzel?', 'Kapıyı yavaşça aç.'],
auto: { min: 45, need: [['any', 1, 'varmış', 'bir varmış', 'bir varmış'], ['any', 1, 'masmavi|bembeyaz|simsiyah|yemyeşil|kıpkırmızı|sapsarı|yepyeni|tertemiz|bomboş|yapayalnız|koskocaman|küçücük|sıcacık', 'one strong form', 'صيغة قوية واحدة'], ['any', 1, 'bence', 'bence', 'bence']] },
slips: [
  { who: 'ar', bad: 'Benim rey bu güzel.', good: 'Bence bu güzel.', why: ['“In my opinion” is one word.', '«برأيي» كلمة واحدة.'] },
  { who: 'en', bad: 'ben düşünüyorum güzel', good: 'Bence güzel.', why: ['“I think it’s nice” is simply bence güzel.', '«أظن أنه جميل» هي ببساطة bence güzel.'] },
  { who: 'all', bad: 'çok simsiyah', good: 'simsiyah', why: ['It is already the strongest.', 'هي الأقوى أصلًا.'] },
  { who: 'all', bad: 'yavaşca, küçükcük', good: 'yavaşça, küçücük', why: ['ç after ş; küçük loses k.', '‏ç بعد ş، وتفقد küçük حرف k.'] }
],
test: [
  ['mc', 'Gece elektrik yoktu, ev ___.', ['simsiyahtı', 'sapsarıydı', 'masmaviydi'], 0, 'No light: black.', 'لا ضوء: أسود.', { skill: 'strong' }],
  ['mc', 'Ağaçta ___ limonlar var.', ['sapsarı', 'samsarı', 'sarsarı'], 0, 'sa + p + sarı.', '‏sa + p + sarı.', { skill: 'strong' }],
  ['a2-cik-ca', ['suf', 'Bana kibar___ cevap verdi.', 'ca', ['ca', 'ce', 'ça', 'cık'], 'kibar: a, r is soft.', 'kibar: حركة a و r مجهور.', { stem: 'kibar', skill: 'how' }]],
  ['a2-cik-ca', ['mc', '— Bence bu otel çok iyi. — ___, temiz ve ucuz.', ['Bence de', 'Bence değil', 'Bende'], 0, 'You agree and give a reason.', 'توافق وتذكر سببًا.', { skill: 'opinion', no: { 'Bence değil': ['Your reasons are good ones.', 'أسبابك إيجابية.'], 'Bende': ['That is “on me, at my place”.', 'هذه «عندي».'] } }]],
  ['do', 'Make it stronger', 'اجعلها أقوى', 'boş bir sınıf', 'bomboş bir sınıf', 'bo + m + boş.', '‏bo + m + boş.', { skill: 'strong' }],
  ['a2-cik-ca', ['do', 'Say how: turn it into an adverb', 'قل كيف: حوّلها إلى ظرف', 'açık', 'açıkça', 'k is hard: -ça.', '‏k مهموس: ‎-ça.', { skill: 'how' }]],
  ['a2-cik-ca', ['tr', 'In my opinion Turkish is not difficult.', 'برأيي التركية ليست صعبة.', 'Bence Türkçe zor değil.', { skill: 'opinion' }]],
  ['tr', 'a brand new car', 'سيارة جديدة تمامًا', 'yepyeni bir araba', { skill: 'strong' }],
  ['a2-cik-ca', ['fix', 'Sıcakcık bir çay içelim.', 'Sıcacık bir çay içelim.', 'sıcak loses k.', 'تفقد sıcak حرف k.', { skill: 'small' }]],
  ['a2-cik-ca', ['fix', 'Günce yürümüş ve köye gelmiş. (for days)', 'Günlerce yürümüş ve köye gelmiş.', 'gün-ler-ce.', '‏gün-ler-ce.', { skill: 'how' }]]
],
recall: [['Once upon a time …', 'كان يا ما كان …', 'Bir varmış, bir yokmuş …'], ['snow-white', 'ناصع البياض', 'bembeyaz'], ['brand new', 'جديد تمامًا', 'yepyeni'], ['all alone', 'وحيد تمامًا', 'yapayalnız'], ['In my opinion it’s very good.', 'برأيي جيد جدًا.', 'Bence çok iyi.'], ['quietly', 'بهدوء', 'sessizce'], ['for hours', 'لساعات', 'saatlerce']],
skills: { strong: ['strong forms', 'الصيغ القوية'], small: ['small and dear', 'التصغير'], how: ['how, and lots of', 'كيف، والكثرة'], opinion: ['in my opinion', 'برأيي'], tale: ['tales', 'الحكايات'] }
});
