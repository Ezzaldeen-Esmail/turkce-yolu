/* A1 · 2A · The full teaching sequence. Original text and exercises.
   Every ending in this file is checked by tools/check-lesson.js. Format: docs/LESSON-TEMPLATE.md
   Parts of a word: [letters, role, English, Arabic]. Roles: s stem, p plural, o possessive, n linking letter, c case, e person, q question. */
TY.enrich('a1-2a', {
min: 100, sittings: 3,
can: [
  ['Ask where a person, a thing or a room is, and understand the answer', 'أن تسأل عن مكان شخص أو شيء أو غرفة وتفهم الجواب'],
  ['Say where something is with the right ending: -da, -de, -ta or -te', 'أن تذكر مكان الشيء باللاحقة الصحيحة: ‎-da أو ‎-de أو ‎-ta أو ‎-te'],
  ['Say what there is and what there is not in a place', 'أن تقول ما يوجد وما لا يوجد في مكان'],
  ['Find your way around a university or office building', 'أن تجد طريقك في مبنى جامعة أو دائرة']
],
/* Retrieval from earlier lessons, before anything new */
warm: [
  ['a1-harmony', ['mc', 'Which vowels are in the same group as “a”?', ['ı, o, u', 'e, i, ö', 'ü, i, e'], 0, 'a, ı, o, u are the back vowels. You need this group today.', 'الحركات a, ı, o, u مجموعة واحدة، وستحتاج إليها اليوم.', { pr: 'أي حركات في مجموعة a نفسها؟', ask: ['From lesson 1B', 'من الدرس 1B'] }]],
  ['a1-mi', ['order', 'Burası kütüphane mi?', 'Is this place a library?', 'هل هذا المكان مكتبة؟']],
  ['a1-plural', ['fill', 'Üç sandalye, beş masa, iki pencere. Bu sandalye___ yeni.', 'ler', 'plural', 'sandalye ends in e, so -ler: these chairs.', 'تنتهي sandalye بـ e لذلك ‎-ler.', { hint: ['More than one chair. What is the last vowel of sandalye?', 'أكثر من كرسي. ما آخر حركة في sandalye؟'] }]]
],
intro: {
  title: 'İlk gün', en: 'The first day', ar: 'اليوم الأول',
  scene: ['It is Yusuf’s first day at the university. He has a form in his hand and he is lost.', 'إنه اليوم الأول ليوسف في الجامعة. في يده استمارة وهو تائه.'],
  lines: [
    ['Yusuf', 'Affedersiniz, öğrenci işleri nerede?', 'Excuse me, where is student affairs?', 'عفوًا، أين شؤون الطلاب؟'],
    ['Görevli', 'Üst katta, sağda.', 'On the upper floor, on the right.', 'في الطابق العلوي، على اليمين.'],
    ['Yusuf', 'Teşekkürler. Burada kantin var mı?', 'Thank you. Is there a canteen here?', 'شكرًا. هل يوجد مقصف هنا؟'],
    ['Görevli', 'Var, alt katta. Ama bugün kantinde çay yok!', 'Yes, on the lower floor. But there is no tea in the canteen today!', 'نعم، في الطابق السفلي. لكن لا يوجد شاي في المقصف اليوم!'],
    ['Yusuf', 'Sorun değil. Kütüphane bu binada mı?', 'No problem. Is the library in this building?', 'لا مشكلة. هل المكتبة في هذا المبنى؟'],
    ['Görevli', 'Hayır, kütüphane bahçede, küçük binada.', 'No, the library is in the garden, in the small building.', 'لا، المكتبة في الحديقة، في المبنى الصغير.'],
    ['Yusuf', 'Çok teşekkürler, kolay gelsin!', 'Thank you very much, and may your work go easily!', 'شكرًا جزيلًا، أعانك الله!'],
    ['Görevli', 'Rica ederim, iyi günler!', 'You’re welcome, have a nice day!', 'عفوًا، طاب يومك!']
  ],
  notice: [
    ['a1-loc', ['mc', 'Look at katta, binada, kantinde, bahçede. What do they all tell us?', [['where', 'المكان'], ['when', 'الزمان'], ['how many', 'العدد']], 0, 'All four answer “Nerede?”, where. You have just found today’s ending.', 'الأربع تجيب عن «Nerede?» أي أين. لقد اكتشفت لاحقة اليوم.', { pr: 'انظر إلى ‎katta, binada, kantinde, bahçede‎. بماذا تخبرنا كلها؟', plain: true, ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }]],
    ['a1-loc', ['mc', 'Öğrenci işleri nerede?', ['Üst katta', 'Alt katta', 'Bahçede'], 0, '“Üst katta, sağda.”', '«Üst katta, sağda.»', { no: { 'Alt katta': ['That is where the canteen is: “Var, alt katta.”', 'هناك المقصف: ‏«Var, alt katta.»'], 'Bahçede': ['The library is in the garden.', 'المكتبة هي التي في الحديقة.'] } }]],
    ['a1-var-yok', ['mc', 'Kantinde ne yok?', ['Çay', 'Masa', 'Kapı'], 0, '“Bugün kantinde çay yok!”', '«Bugün kantinde çay yok!»']]
  ]
},
/* Small cards; each one ends with a question */
rules: [
  {
    h: ['What the ending means', 'ماذا تعني اللاحقة'],
    p: [
      ['English puts a small word in front: in the house, on the table, at school. Turkish puts one ending at the back of the word. It covers in, on and at.', 'العربية تضع حرف الجر قبل الكلمة: في البيت، على الطاولة، عند الباب. التركية تضع لاحقة واحدة في آخر الكلمة وتغني عن «في» و«على» و«عند».'],
      ['Read the word from left to right: first the thing, then its place.', 'اقرأ الكلمة من اليسار إلى اليمين: الشيء أولًا ثم المكان.']
    ],
    parts: [
      [[['ev', 's', 'house', 'بيت'], ['de', 'c', 'in', 'في']], 'in the house, at home', 'في البيت'],
      [[['masa', 's', 'table', 'طاولة'], ['da', 'c', 'on', 'على']], 'on the table', 'على الطاولة'],
      [[['okul', 's', 'school', 'مدرسة'], ['da', 'c', 'at', 'في']], 'at school', 'في المدرسة']
    ],
    check: [['a1-loc', ['mc', '“Çantada” means …', [['in the bag', 'في الحقيبة'], ['the bags', 'الحقائب'], ['a bag', 'حقيبة']], 0, 'çanta + da: in the bag.', 'çanta + da: في الحقيبة.', { pr: '‏«çantada» تعني …', plain: true, no: { 'the bags': ['“Bags” is çantalar. The ending -da tells the place.', '«حقائب» هي çantalar. اللاحقة ‎-da تدل على المكان.'], 'a bag': ['That is only çanta. What does -da add?', 'هذه çanta فقط. ماذا تضيف ‎-da؟'] } }]]]
  },
  {
    h: ['When to use it, and when not', 'متى نستخدمها ومتى لا'],
    p: [
      ['Use it to answer Nerede? (where?). The person or thing is already there and stays there.', 'استخدمها جوابًا عن Nerede? (أين؟). الشخص أو الشيء موجود هناك وباقٍ.'],
      ['Do not use it for movement. Going to a place needs another ending, which you will learn in lesson 3B: okula, to school. For now, only remember that the two are different.', 'لا تستخدمها للحركة. الذهاب إلى مكان يحتاج لاحقة أخرى ستتعلمها في الدرس 3B: ‏okula، إلى المدرسة. تذكّر الآن فقط أنهما مختلفتان.']
    ],
    pair: [['okulda', 'at school: he is there', 'في المدرسة: هو هناك'], ['okula', 'to school: he is on the way (lesson 3B)', 'إلى المدرسة: هو في الطريق (الدرس 3B)']],
    check: [['a1-loc', ['mc', 'In which sentence do you need -da or -de?', [['The cat is in the garden.', 'القطة في الحديقة.'], ['The cat is going to the garden.', 'القطة ذاهبة إلى الحديقة.'], ['This is a garden.', 'هذه حديقة.']], 0, 'The cat is there. That is a place, not a movement.', 'القطة هناك. هذا مكان وليس حركة.', { pr: 'في أي جملة تحتاج إلى ‎-da أو ‎-de؟', plain: true, skill: 'use', no: { 'The cat is going to the garden.': ['That is movement: where to? It needs the ending of lesson 3B.', 'هذه حركة: إلى أين؟ تحتاج لاحقة الدرس 3B.'], 'This is a garden.': ['This says what it is, not where something is.', 'هذه تقول ما هو الشيء، لا أين هو.'] } }]]]
  },
  {
    h: ['First choice: a or e?', 'الاختيار الأول: a أم e؟'],
    p: [
      ['Look at the last vowel of the word. After a, ı, o, u the ending has a. After e, i, ö, ü it has e. This is the vowel harmony of lesson 1B.', 'انظر إلى آخر حركة في الكلمة. بعد a, ı, o, u تأخذ اللاحقة a، وبعد e, i, ö, ü تأخذ e. هذا هو توافق الحركات من الدرس 1B.'],
      ['Only the last vowel counts: in kitap the i does not matter, the a decides.', 'المهم آخر حركة فقط: في kitap لا أهمية لـ i، بل a هي التي تقرر.']
    ],
    table: { head: ['Last vowel', 'Ending', 'Examples'], rows: [['a, ı, o, u', '-da', 'masada, kapıda, banyoda, okulda'], ['e, i, ö, ü', '-de', 'bahçede, evde, şoförde, müzede']] },
    check: [['a1-loc', ['suf', 'Kedi banyo___.', 'da', ['da', 'de'], 'banyo: the last vowel is o, so a.', 'banyo: آخر حركة o إذن a.', { skill: 'vowel', hint: ['What is the last vowel of banyo?', 'ما آخر حركة في banyo؟'] }]], ['a1-loc', ['suf', 'Selin kütüphane___.', 'de', ['da', 'de'], 'kütüphane has an a inside, but the last vowel is e.', 'في kütüphane حركة a في الوسط، لكن آخر حركة هي e.', { skill: 'vowel', hint: ['Do not look at the middle of the word. Which vowel comes last?', 'لا تنظر إلى وسط الكلمة. ما الحركة الأخيرة؟'] }]]]
  },
  {
    h: ['Second choice: d or t?', 'الاختيار الثاني: d أم t؟'],
    p: [
      ['Now look at the very last letter. After f, s, t, k, ç, ş, h or p, the d becomes t. These letters are hard: put a hand on your throat and say sss. It does not vibrate. After them, t is easier to say than d.', 'انظر الآن إلى آخر حرف. بعد f, s, t, k, ç, ş, h, p يتحول d إلى t. هذه حروف مهموسة: ضع يدك على حلقك وقل «سسس»، لا يهتز. ولهذا يسهل بعدها t أكثر من d.'],
      ['A Turkish trick to remember them: Fıstıkçı Şahap, “Şahap the pistachio seller”. All eight letters are in his name.', 'حيلة تركية لحفظها: ‏Fıstıkçı Şahap أي «شهاب بائع الفستق». الحروف الثمانية كلها في اسمه.']
    ],
    parts: [
      [[['sınıf', 's', 'classroom', 'صف'], ['ta', 'c', 'in', 'في']], 'in the classroom', 'في الصف'],
      [[['ofis', 's', 'office', 'مكتب'], ['te', 'c', 'in', 'في']], 'in the office', 'في المكتب'],
      [[['dolap', 's', 'cupboard', 'خزانة'], ['ta', 'c', 'in', 'في']], 'in the cupboard', 'في الخزانة']
    ],
    build: ['masa', 'mutfak', 'ofis', 'bahçe', 'park', 'köy', 'sınıf', 'otobüs', 'balkon', 'market'],
    check: [['a1-loc', ['suf', 'Çocuklar park___.', 'ta', ['da', 'de', 'ta', 'te'], 'park: last vowel a, last letter k (hard).', 'park: آخر حركة a وآخر حرف k (مهموس).', { skill: 'hard', hint: [['First the vowel: what is the last vowel?', 'الحركة أولًا: ما آخر حركة؟'], ['Now the last letter: is it in Fıstıkçı Şahap?', 'والآن آخر حرف: هل هو في Fıstıkçı Şahap؟']] }]]]
  },
  {
    h: ['Names, people and small exceptions', 'الأسماء والأشخاص واستثناءات قليلة'],
    p: [
      ['With a proper name, write an apostrophe before the ending: İstanbul’da, Merve’de, Ahmet’te. Say it as one word.', 'مع اسم العلم اكتب فاصلة عليا قبل اللاحقة: ‏İstanbul’da, Merve’de, Ahmet’te. وتُنطق كلمة واحدة.'],
      ['With a person it means “has it on them”: Anahtar kimde? Anahtar Selin’de. (Who has the key? Selin has it.)', 'مع الشخص تعني «معه»: ‏Anahtar kimde? Anahtar Selin’de.‎ (مع من المفتاح؟ مع سيلين.)'],
      ['Two things to learn by heart: saat takes e (saatte, not saatta), and names made of two nouns add n (buzdolabı, buzdolabında: in the fridge).', 'أمران يُحفظان: ‏saat تأخذ e ‏(saatte وليس saatta)، والأسماء المركبة من اسمين تضيف n ‏(buzdolabı, buzdolabında: في الثلاجة).']
    ],
    parts: [
      [[['İstanbul', 's', 'İstanbul', 'إسطنبول'], ['’da', 'c', 'in', 'في']], 'in İstanbul', 'في إسطنبول'],
      [[['buzdolabı', 's', 'fridge', 'ثلاجة'], ['n', 'n', 'linking letter', 'حرف وصل'], ['da', 'c', 'in', 'في']], 'in the fridge', 'في الثلاجة'],
      [[['kim', 's', 'who', 'من'], ['de', 'c', 'with', 'مع']], 'who has it?', 'مع من؟']
    ],
    check: [['a1-loc', ['mc', 'Which one is written correctly?', ['Mehmet’te', 'Mehmetde', 'Mehmette'], 0, 'A name needs the apostrophe, and t is a hard consonant.', 'اسم العلم يحتاج فاصلة عليا، و t حرف مهموس.', { pr: 'أيها مكتوب بشكل صحيح؟', ask: ['Choose the right spelling', 'اختر الكتابة الصحيحة'], skill: 'names', no: { 'Mehmetde': ['Two things: the apostrophe is missing, and after t the ending is -te.', 'أمران: الفاصلة العليا ناقصة، وبعد t تصبح اللاحقة ‎-te.'], 'Mehmette': ['The ending is right. What does a name need before it?', 'اللاحقة صحيحة. ماذا يحتاج اسم العلم قبلها؟'] } }]]]
  },
  {
    h: ['Var and yok: what is in the place', 'Var و yok: ماذا يوجد في المكان'],
    p: [
      ['Var means there is or there are. Yok means there is not. They stay at the end and never change: Odada bir masa var. Odada masa yok.', '‏var تعني يوجد، و yok تعني لا يوجد. تأتيان في آخر الجملة ولا تتغيران: ‏Odada bir masa var. Odada masa yok.'],
      ['Compare two sentences that look alike. Masa odada answers “Where is the table?” You both know the table. Odada masa var answers “What is in the room?” The table is news.', 'قارن جملتين متشابهتين. ‏Masa odada جواب «أين الطاولة؟» وكلاكما يعرف الطاولة. ‏Odada masa var جواب «ماذا في الغرفة؟» والطاولة خبر جديد.']
    ],
    table: { head: ['Question', 'Yes · نعم', 'No · لا'], rows: [['Masa nerede?', 'Masa odada.', 'Masa odada değil.'], ['Odada ne var?', 'Odada masa var.', 'Odada masa yok.'], ['Odada masa var mı?', 'Evet, var.', 'Hayır, yok.']] },
    check: [['a1-var-yok', ['mc', 'Your friend asks: “Buzdolabında ne var?” You answer: …', ['Süt var.', 'Süt buzdolabında.', 'Süt değil.'], 0, 'The question is “what is there?”, so the answer needs var.', 'السؤال «ماذا يوجد؟» لذلك يحتاج الجواب إلى var.', { pr: 'يسألك صديقك: ‎“Buzdolabında ne var?”‎ فتجيب: …', ask: ['Choose the natural answer', 'اختر الجواب الطبيعي'], skill: 'news', no: { 'Süt buzdolabında.': ['That answers “Süt nerede?”, where is the milk?', 'هذا جواب ‏«Süt nerede?»‎ أي أين الحليب؟'], 'Süt değil.': ['That means “It isn’t milk.” For “there isn’t” use yok.', 'هذا يعني «ليس حليبًا». أما «لا يوجد» فهي yok.'] } }]], ['a1-var-yok', ['mc', 'Ekmek var mı? — Hayır, ekmek ___.', ['yok', 'değil', 'var değil'], 0, 'The opposite of var is yok.', 'عكس var هو yok.', { skill: 'yok', no: { 'değil': ['Değil means “is not”: Bu ekmek değil, this isn’t bread. “There is not” is one word: yok.', '‏değil تعني «ليس»: ‏Bu ekmek değil‎ (هذا ليس خبزًا). أما «لا يوجد» فكلمة واحدة: ‏yok.'], 'var değil': ['Turkish has one word for this: yok.', 'في التركية كلمة واحدة لهذا: ‏yok.'] } }]]]
  }
],
/* From easy to challenging */
graded: [
  { h: ['1. Saying where', '1. تحديد المكان'], ex: [['Kitap masada.', 'The book is on the table.', 'الكتاب على الطاولة.'], ['Selin kütüphanede.', 'Selin is in the library.', 'سيلين في المكتبة.'], ['Anahtarlar çantada.', 'The keys are in the bag.', 'المفاتيح في الحقيبة.'], ['Müdür ofiste.', 'The manager is in the office.', 'المدير في المكتب.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Telefon çantada değil.', 'The phone is not in the bag.', 'الهاتف ليس في الحقيبة.'], ['Bugün kantinde çay yok.', 'There is no tea in the canteen today.', 'لا يوجد شاي في المقصف اليوم.'], ['Sınıfta kimse yok.', 'There is nobody in the classroom.', 'لا أحد في الصف.'], ['Yusuf evde değil, okulda.', 'Yusuf is not at home, he is at school.', 'يوسف ليس في البيت، بل في المدرسة.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Kedi nerede?', 'Where is the cat?', 'أين القطة؟'], ['Öğretmen sınıfta mı?', 'Is the teacher in the classroom?', 'هل المعلم في الصف؟'], ['Buzdolabında süt var mı?', 'Is there any milk in the fridge?', 'هل يوجد حليب في الثلاجة؟'], ['Anahtar kimde?', 'Who has the key?', 'مع من المفتاح؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Affedersiniz, tuvalet nerede?', 'Excuse me, where is the toilet?', 'عفوًا، أين دورة المياه؟'], ['— Alt katta, solda.', 'On the lower floor, on the left.', 'في الطابق السفلي، على اليسار.'], ['— Burada asansör var mı?', 'Is there a lift here?', 'هل يوجد مصعد هنا؟'], ['— Yok, ama merdiven şurada.', 'No, but the stairs are over there.', 'لا، لكن الدرج هناك.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Kantinde yer yok ama bahçede boş masalar var.', 'There is no room in the canteen, but there are free tables in the garden.', 'لا مكان في المقصف، لكن في الحديقة طاولات فارغة.'], ['Çantada defter ve kalem var, sözlük evde.', 'There are a notebook and a pen in the bag; the dictionary is at home.', 'في الحقيبة دفتر وقلم، أما القاموس ففي البيت.'], ['Öğrenci işleri üst katta ama bugün orada kimse yok.', 'Student affairs is on the upper floor, but there is nobody there today.', 'شؤون الطلاب في الطابق العلوي، لكن لا أحد هناك اليوم.']] }
],
later: ['Evdeyim. (I’m at home.) You will hear this every day. Learn it now as one phrase; lesson 2C explains the ending -yim.', '‏Evdeyim‎ (أنا في البيت). ستسمعها كل يوم. احفظها الآن عبارةً واحدة، ويشرح الدرس 2C اللاحقة ‎-yim.', [['ev', 's', 'house', 'بيت'], ['de', 'c', 'in', 'في'], ['y', 'n', 'linking letter', 'حرف وصل'], ['im', 'e', 'I am', 'أنا']]],
/* Words taught inside use: [word, [[form, en, ar]…], [[collocation, en, ar]…]] */
core: [
  { h: ['Around the building', 'في المبنى'], w: [
    ['kantin', [['kantinde', 'in the canteen', 'في المقصف']], [['kantinde çay içmek', 'to have tea in the canteen', 'شرب الشاي في المقصف']]],
    ['koridor', [['koridorda', 'in the corridor', 'في الممر']], [['uzun bir koridor', 'a long corridor', 'ممر طويل']]],
    ['ofis', [['ofiste', 'in the office', 'في المكتب']], [['ofiste olmak', 'to be in the office', 'أن تكون في المكتب']]],
    ['bölüm', [['bölümde', 'in the department', 'في القسم']], [['tarih bölümü', 'the history department', 'قسم التاريخ']]],
    ['alt', [['alt katta', 'on the lower floor', 'في الطابق السفلي']], [['alt kat', 'the lower floor', 'الطابق السفلي']]],
    ['üst', [['üst katta', 'on the upper floor', 'في الطابق العلوي']], [['üst kat', 'the upper floor', 'الطابق العلوي']]]] },
  { h: ['In a room', 'في الغرفة'], w: [
    ['duvar', [['duvarda', 'on the wall', 'على الجدار']], [['duvar saati', 'a wall clock', 'ساعة حائط']]],
    ['sehpa', [['sehpada', 'on the coffee table', 'على الطاولة الصغيرة']], [['küçük bir sehpa', 'a small coffee table', 'طاولة صغيرة']]],
    ['kitaplık', [['kitaplıkta', 'on the bookshelf', 'في خزانة الكتب']], [['büyük bir kitaplık', 'a big bookcase', 'خزانة كتب كبيرة']]],
    ['eşya', [['eşyalar', 'things, furniture', 'الأغراض / الأثاث']], [['eşyalı ev', 'a furnished flat', 'شقة مفروشة']]]] },
  { h: ['In your bag', 'في حقيبتك'], w: [
    ['anahtar', [['anahtarda', 'on the key', 'في المفتاح'], ['anahtarlar', 'the keys', 'المفاتيح']], [['ev anahtarı', 'the house key', 'مفتاح البيت']]],
    ['gazete', [['gazetede', 'in the newspaper', 'في الجريدة']], [['gazete okumak', 'to read a newspaper', 'قراءة الجريدة']]],
    ['form', [['formda', 'on the form', 'في الاستمارة']], [['form doldurmak', 'to fill in a form', 'ملء استمارة']]]] }
],
/* Words the lesson uses that are not in the word lists yet */
extra: [['kat', 'floor', 'طابق'], ['sağda', 'on the right', 'على اليمين'], ['solda', 'on the left', 'على اليسار'], ['ama', 'but', 'لكن'], ['sadece', 'only', 'فقط'], ['kimse yok', 'nobody is there', 'لا أحد'], ['buzdolabı', 'fridge', 'ثلاجة'], ['süt', 'milk', 'حليب'], ['tuvalet', 'toilet', 'دورة مياه'], ['affedersiniz', 'excuse me', 'عفوًا / المعذرة']],
/* With hints */
guided: [
  ['a1-loc', ['match', [['on the table', 'masada'], ['in the office', 'ofiste'], ['at home', 'evde'], ['in the park', 'parkta'], ['in the kitchen', 'mutfakta']], 'Match the place with the Turkish word.', 'صل المكان بالكلمة التركية.']],
  ['a1-loc', ['suf', 'Telefon masa___.', 'da', ['da', 'de', 'ta', 'te'], 'Last vowel a, and the word ends in a vowel, so d stays.', 'آخر حركة a وتنتهي الكلمة بحركة فيبقى d.', { skill: 'vowel', hint: [['Last vowel?', 'ما آخر حركة؟'], ['Is the last letter in Fıstıkçı Şahap?', 'هل آخر حرف في Fıstıkçı Şahap؟']], see: ['Kitap masada.', 'The book is on the table.', 'الكتاب على الطاولة.'] }]],
  ['a1-loc', ['suf', 'Annem bahçe___.', 'de', ['da', 'de', 'ta', 'te'], 'bahçe: the last vowel is e. The ç is not the last letter.', 'bahçe: آخر حركة e، و ç ليس الحرف الأخير.', { skill: 'vowel', hint: [['Last vowel?', 'ما آخر حركة؟'], ['The last letter is e, not ç.', 'آخر حرف هو e وليس ç.']], see: ['Kedi bahçede.', 'The cat is in the garden.', 'القطة في الحديقة.'] }]],
  ['a1-loc', ['suf', 'Çocuklar otobüs___.', 'te', ['da', 'de', 'ta', 'te'], 'otobüs: last vowel ü, last letter s (hard).', 'otobüs: آخر حركة ü وآخر حرف s (مهموس).', { skill: 'hard', hint: [['Two choices: first a or e, then d or t.', 'اختياران: a أم e أولًا، ثم d أم t.'], ['s is in Fıstıkçı Şahap.', 'الحرف s موجود في Fıstıkçı Şahap.']], see: ['Sekreter ofiste.', 'The secretary is in the office.', 'السكرتيرة في المكتب.'] }]],
  ['a1-loc', ['suf', 'Defter dolap___.', 'ta', ['da', 'de', 'ta', 'te'], 'dolap: last vowel a, last letter p (hard).', 'dolap: آخر حركة a وآخر حرف p (مهموس).', { skill: 'hard', hint: ['Which letter comes last? Is it hard?', 'ما آخر حرف؟ هل هو مهموس؟'], see: ['Kitap dolapta.', 'The book is in the cupboard.', 'الكتاب في الخزانة.'] }]],
  ['a1-var-yok', ['mc', 'Sınıfta bilgisayar ___, sadece telefon var.', ['yok', 'değil', 'var'], 0, '“Only a phone” tells you that there is no computer.', '«هاتف فقط» تعني أنه لا يوجد حاسوب.', { skill: 'yok', hint: ['sadece means “only”. So is there a computer?', '‏sadece تعني «فقط». فهل يوجد حاسوب؟'], no: { 'değil': ['Değil is for “is not”. Here you need “there is not”.', '‏değil تعني «ليس». تحتاج هنا «لا يوجد».'], 'var': ['Then there would be a computer too. Look at sadece, only.', 'عندئذ يكون هناك حاسوب أيضًا. انظر إلى sadece أي فقط.'] } }]],
  ['a1-var-yok', ['mc', 'Your friend has lost her glasses. You see them. You say: …', ['Gözlük masada.', 'Masada gözlük var.', 'Masa gözlükte.'], 0, 'She knows the glasses and asks where they are, so the place comes last.', 'هي تعرف النظارة وتسأل عن مكانها، لذلك يأتي المكان في الأخير.', { pr: 'أضاعت صديقتك نظارتها وأنت تراها. تقول: …', ask: ['Which sentence fits the situation?', 'أي جملة تناسب الموقف؟'], skill: 'news', hint: ['Is the question “where are the glasses?” or “what is on the table?”', 'هل السؤال «أين النظارة؟» أم «ماذا على الطاولة؟»'], no: { 'Masada gözlük var.': ['Correct Turkish, but it means “There is a pair of glasses on the table”, as if you did not know whose.', 'جملة صحيحة، لكنها تعني «توجد نظارة على الطاولة» كأنك لا تعرف لمن هي.'], 'Masa gözlükte.': ['That puts the table on the glasses! The place takes the ending.', 'هذه تضع الطاولة على النظارة! المكان هو الذي يأخذ اللاحقة.'] } }]],
  ['a1-var-yok', ['order', 'Bu sınıfta on sandalye var.', 'There are ten chairs in this classroom.', 'في هذا الصف عشرة كراسي.', { hint: ['Place first, then the thing, and var at the very end.', 'المكان أولًا ثم الشيء، و var في آخر الجملة.'] }]],
  ['a1-loc', ['fill', 'Yusuf ev___ değil.', 'de', 'suffix', 'ev: last vowel e, and v is not a hard consonant.', 'ev: آخر حركة e، و v ليس حرفًا مهموسًا.', { stem: 'ev', skill: 'vowel', hint: ['ev has only one vowel. And is v in Fıstıkçı Şahap?', 'في ev حركة واحدة. وهل v في Fıstıkçı Şahap؟'] }]],
  ['a1-loc', ['order', 'Öğretmen şimdi sınıfta mı?', 'Is the teacher in the classroom now?', 'هل المعلم في الصف الآن؟', { hint: ['mı comes after the word you ask about.', 'تأتي mı بعد الكلمة التي تسأل عنها.'] }]]
],
/* No hints; more to produce */
practice: [
  ['a1-loc', ['fill', 'Bilgisayar ofis___.', 'te', 'suffix', 'ofis: i, then s (hard).', 'ofis: حركة i ثم s (مهموس).', { stem: 'ofis', skill: 'hard' }]],
  ['a1-loc', ['fill', 'Ahmet Ankara___.', '’da', 'a name', 'A name: apostrophe, then -da.', 'اسم علم: فاصلة عليا ثم ‎-da.', { stem: 'Ankara', skill: 'names' }]],
  ['a1-loc', ['do', 'Say that it is not there', 'قل إنه ليس هناك', 'Kedi balkonda.', 'Kedi balkonda değil.', 'A person or thing that is not in a place: değil.', 'شخص أو شيء ليس في مكان: ‏değil.', { skill: 'not' }]],
  ['a1-var-yok', ['do', 'Say that there is none', 'قل إنه لا يوجد', 'Odada halı var.', 'Odada halı yok.', 'The opposite of var is yok.', 'عكس var هو yok.', { skill: 'yok' }]],
  ['a1-loc', ['do', 'Turn it into a yes/no question', 'حوّلها إلى سؤال بنعم أو لا', 'Ayşe mutfakta.', 'Ayşe mutfakta mı?', 'mı follows the last vowel, a, and stands alone.', '‏mı تتبع آخر حركة a وتُكتب منفصلة.', { skill: 'ask' }]],
  ['a1-loc', ['tr', 'The newspaper is on the coffee table.', 'الجريدة على الطاولة الصغيرة.', 'Gazete sehpada.', { skill: 'vowel' }]],
  ['a1-var-yok', ['tr', 'There is no water in the bottle.', 'لا يوجد ماء في الزجاجة.', 'Şişede su yok.', { skill: 'yok' }]],
  ['a1-loc', ['fix', 'Öğrenciler kitaplıkda.', 'Öğrenciler kitaplıkta.', 'k is a hard consonant, so -ta.', '‏k حرف مهموس، إذن ‎-ta.', { skill: 'hard' }]],
  ['a1-var-yok', ['fix', 'Kantinde yer değil.', 'Kantinde yer yok.', '“There is no room” needs yok.', '«لا يوجد مكان» تحتاج yok.', { skill: 'yok' }]],
  ['a1-loc', ['build', 'form / sekreter', 'Form sekreterde.', 'Say who has the form.', 'قل مع من الاستمارة.', { skill: 'vowel' }]],
  ['a1-var-yok', ['build', 'çanta / iki / anahtar / var', 'Çantada iki anahtar var.', 'Say what is in the bag.', 'قل ماذا في الحقيبة.', { skill: 'news' }]],
  ['a1-var-yok', ['mc', 'You want to know if there is a pharmacy near here. You ask: …', ['Burada eczane var mı?', 'Eczane burada mı?', 'Burası eczane mi?'], 0, 'You do not know if one exists, so var mı?', 'لا تعرف هل توجد صيدلية، لذلك var mı?', { pr: 'تريد أن تعرف هل توجد صيدلية قريبة. تسأل: …', ask: ['Which question fits the situation?', 'أي سؤال يناسب الموقف؟'], skill: 'news', no: { 'Eczane burada mı?': ['That asks whether a certain pharmacy is here.', 'هذا يسأل هل صيدلية معيّنة موجودة هنا.'], 'Burası eczane mi?': ['That asks whether this place is a pharmacy.', 'هذا يسأل هل هذا المكان صيدلية.'] } }]]
],
/* Only computer-readable sentences the learner has met */
dictation: [['Anahtar çantada.', 'The key is in the bag.', 'المفتاح في الحقيبة.'], ['Sınıfta kimse yok.', 'There is nobody in the classroom.', 'لا أحد في الصف.'], ['Kütüphane üst katta mı?', 'Is the library on the upper floor?', 'هل المكتبة في الطابق العلوي؟']],
readMore: [
  ['mc', 'Bu metin ne hakkında?', ['Bir kurs ve binası', 'Bir kedi', 'Bir ev'], 0, 'The course and its building come in every paragraph; the cat only at the end.', 'الدورة ومبناها في كل فقرة، أما القطة ففي النهاية فقط.', { ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', '“Kocaman” ne demek?', [['very big', 'كبير جدًا'], ['very old', 'قديم جدًا'], ['green', 'أخضر']], 0, 'Kocaman is stronger than büyük.', '‏kocaman أقوى من büyük.', { plain: true, ask: ['Word in context', 'كلمة في سياقها'] }]
],
summary: { task: ['Close the text and say in two sentences: where is the course, and what is in it?', 'أغلق النص وقل في جملتين: أين الدورة؟ وماذا فيها؟'], model: 'Kurs Beşiktaş’ta, eski bir binada. Binada sınıflar ve küçük bir kütüphane var.' },
mission: {
  title: ['Five places in your life', 'خمسة أماكن في حياتك'],
  task: ['Tell a Turkish friend, aloud, where things and people in your life are. Prepare first; then look away from the screen and say it.', 'أخبر صديقًا تركيًا بصوت عالٍ أين الأشياء والأشخاص في حياتك. حضّر أولًا، ثم ارفع نظرك عن الشاشة وقلها.'],
  steps: [['Your home: Evim … (city). What is there in it, and what isn’t there?', 'بيتك: ‏Evim …‎ (المدينة). ماذا يوجد فيه وماذا لا يوجد؟'], ['The place where you study or work: … nerede?', 'مكان دراستك أو عملك: ‏… nerede?'], ['Your phone right now', 'هاتفك الآن'], ['Your best friend right now', 'أفضل أصدقائك الآن'], ['A place you like: what is there in it?', 'مكان تحبه: ماذا يوجد فيه؟']],
  model: 'Evim Ankara’da. Evde üç oda var, balkon yok. Okul Kızılay’da. Telefon masada. Emre şimdi kafede. Bir park var, çok güzel. Parkta büyük ağaçlar ve kediler var.'
},
aloud: ['Kitap masada.', 'Yusuf evde değil, okulda.', 'Buzdolabında süt var mı?', 'Affedersiniz, öğrenci işleri nerede?'],
/* Reliable pattern checks only. See TY.autoCheck in js/views/guided.js */
auto: { min: 20, need: [['loc', 3], ['any', 1, 'var', 'var', 'var'], ['any', 1, 'yok', 'yok', 'yok']] },
slips: [
  { who: 'ar', bad: 'da okul', good: 'okulda', why: ['“In” comes at the end in Turkish, joined to the word.', 'في العربية «في» قبل الاسم ومنفصلة، أما في التركية فتأتي في آخر الكلمة وملتصقة بها.'] },
  { who: 'ar', bad: 'Evde ekmek değil.', good: 'Evde ekmek yok.', why: ['“There is not” is yok. Değil means “is not”.', '«ليس في البيت خبز» في العربية تستعمل «ليس»، أما في التركية فـ «لا يوجد» هي yok دائمًا.'] },
  { who: 'en', bad: 'Kitap masada var.', good: 'Kitap masada.', why: ['Turkish needs no word for “is” here. Var is only for “there is”.', 'لا حاجة إلى فعل كون هنا، و var تعني «يوجد» فقط.'] },
  { who: 'en', bad: 'Masada bir kitaplar var.', good: 'Masada kitaplar var.', why: ['bir goes with one thing only.', '‏bir مع المفرد فقط.'] },
  { who: 'all', bad: 'Kitap dolapda.', good: 'Kitap dolapta.', why: ['After a hard consonant, d becomes t.', 'بعد الحرف المهموس يتحول d إلى t.'] },
  { who: 'all', bad: 'Babam İstanbulda.', good: 'Babam İstanbul’da.', why: ['Names need an apostrophe before the ending.', 'أسماء العلم تحتاج فاصلة عليا قبل اللاحقة.'] },
  { who: 'later', at: '3B', bad: 'Ben okulda gidiyorum.', good: 'Ben okula gidiyorum.', why: ['Okulda says you are there; okula says you are on the way. You will study this in lesson 3B, but many learners make this mistake for months, so look at it once now.', '‏okulda تعني أنك هناك، و okula تعني أنك في الطريق إليها. ستدرس هذا في الدرس 3B، لكن كثيرين يخطئون فيه أشهرًا، فانظر إليه مرة الآن.'] }
],
/* Questions that appear nowhere else in the lesson */
test: [
  ['a1-loc', ['suf', 'Doktor hastane___.', 'de', ['da', 'de', 'ta', 'te'], 'hastane: last vowel e, last letter a vowel.', 'hastane: آخر حركة e وآخر حرف حركة.', { skill: 'vowel' }]],
  ['a1-loc', ['suf', 'Sandalye balkon___.', 'da', ['da', 'de', 'ta', 'te'], 'balkon: last vowel o, and n is not hard.', 'balkon: آخر حركة o، و n ليس مهموسًا.', { skill: 'vowel' }]],
  ['a1-loc', ['fill', 'Taksi sokak___.', 'ta', 'suffix', 'sokak: a, then k (hard).', 'sokak: حركة a ثم k (مهموس).', { stem: 'sokak', skill: 'hard' }]],
  ['a1-loc', ['fill', 'Lina market___, evde değil.', 'te', 'suffix', 'market: e, then t (hard).', 'market: حركة e ثم t (مهموس).', { stem: 'market', skill: 'hard' }]],
  ['a1-loc', ['fill', 'Kerem İzmir___.', '’de', 'a name', 'A name: apostrophe; last vowel i.', 'اسم علم: فاصلة عليا، وآخر حركة i.', { stem: 'İzmir', skill: 'names' }]],
  ['a1-loc', ['do', 'Say that he is not there', 'قل إنه ليس هناك', 'Can bahçede.', 'Can bahçede değil.', 'değil for “is not there”.', '‏değil لـ «ليس هناك».', { skill: 'not' }]],
  ['a1-var-yok', ['do', 'Ask if there is one', 'اسأل هل يوجد', 'Bu katta tuvalet var.', 'Bu katta tuvalet var mı?', 'var, then mı as a separate word.', '‏var ثم mı كلمة منفصلة.', { skill: 'ask' }]],
  ['a1-loc', ['tr', 'Where is the canteen? On the lower floor.', 'أين المقصف؟ في الطابق السفلي.', 'Kantin nerede? Alt katta.|Kantin nerede? Kantin alt katta.', { skill: 'vowel' }]],
  ['a1-var-yok', ['tr', 'There is nobody in the office.', 'لا أحد في المكتب.', 'Ofiste kimse yok.', { skill: 'yok' }]],
  ['a1-loc', ['fix', 'Şemsiye arabata.', 'Şemsiye arabada.', 'araba ends in a vowel, so d stays.', 'تنتهي araba بحركة فيبقى d.', { skill: 'hard' }]],
  ['a1-var-yok', ['fix', 'Sokakta park değil.', 'Sokakta park yok.', '“There is no park” needs yok.', '«لا توجد حديقة» تحتاج yok.', { skill: 'yok' }]],
  ['a1-var-yok', ['mc', 'Someone asks: “Kahve nerede?” The best answer is …', ['Kahve dolapta.', 'Dolapta kahve var.', 'Kahve var.'], 0, 'The question is “where?”, so give the place.', 'السؤال «أين؟» فاذكر المكان.', { pr: 'يسألك شخص: ‎“Kahve nerede?”‎ أفضل جواب هو …', ask: ['Choose the natural answer', 'اختر الجواب الطبيعي'], skill: 'news' }]]
],
/* Say it from memory, then look */
recall: [
  ['at home', 'في البيت', 'evde'], ['in the classroom', 'في الصف', 'sınıfta'], ['in the office', 'في المكتب', 'ofiste'],
  ['The keys are in the bag.', 'المفاتيح في الحقيبة.', 'Anahtarlar çantada.'],
  ['Is there a canteen here?', 'هل يوجد مقصف هنا؟', 'Burada kantin var mı?'],
  ['There is nobody in the corridor.', 'لا أحد في الممر.', 'Koridorda kimse yok.'],
  ['Excuse me, where is student affairs?', 'عفوًا، أين شؤون الطلاب؟', 'Affedersiniz, öğrenci işleri nerede?'],
  ['Which eight letters turn d into t?', 'ما الحروف الثمانية التي تحوّل d إلى t؟', 'f, s, t, k, ç, ş, h, p (Fıstıkçı Şahap)']
],
skills: { vowel: ['a or e', 'a أم e'], hard: ['d or t', 'd أم t'], names: ['names and the apostrophe', 'الأسماء والفاصلة العليا'], yok: ['yok, not değil', 'yok وليس değil'], news: ['“where is it?” or “what is there?”', '«أين هو؟» أم «ماذا يوجد؟»'], not: ['saying it is not there', 'نفي المكان'], ask: ['asking', 'السؤال'], use: ['place, not movement', 'مكان لا حركة'] }
});
