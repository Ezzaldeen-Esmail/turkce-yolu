/* A1 · 1B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a1-1b', {
min: 110, sittings: 4,
can: [
  ['Read any Turkish word aloud, even one you do not know', 'أن تقرأ أي كلمة تركية بصوت عالٍ حتى لو لم تعرف معناها'],
  ['Hear and write the letters that Arabic and English do not have', 'أن تسمع وتكتب الحروف التي لا توجد في العربية والإنجليزية'],
  ['Spell your name at an office', 'أن تتهجى اسمك في دائرة'],
  ['Choose the vowel of an ending: the key to all of Turkish', 'أن تختار حركة اللاحقة، وهي مفتاح اللغة التركية كلها'],
  ['Name the days, the months and the seasons', 'أن تسمي الأيام والشهور والفصول']
],
warm: [
  ['a1-sen-siz', ['mc', '— Hoş geldiniz! — ___', ['Hoş bulduk!', 'Güle güle!', 'Rica ederim.'], 0, 'The guest answers Hoş bulduk.', 'يجيب الضيف Hoş bulduk.', { ask: ['From lesson 1A', 'من الدرس 1A'] }]],
  ['a1-sen-siz', ['fill', 'Ben Mısırlı___.', 'yım', '“I am”', 'Mısırlı ends in ı, so -yım.', 'تنتهي Mısırlı بـ ı إذن ‎-yım.', { hint: ['What is the last vowel of Mısırlı?', 'ما آخر حركة في Mısırlı؟'] }]],
  ['a1-sen-siz', ['tr', 'What is your name? (to a clerk)', 'ما اسم حضرتك؟ (لموظف)', 'Adınız ne?|Sizin adınız ne?']]
],
intro: {
  title: 'I mı, İ mi?', en: 'I or İ?', ar: 'I أم İ؟',
  scene: ['Işıl is at a post office. The clerk writes her name on a form, and he gets it wrong.', 'إشيل في مكتب البريد. يكتب الموظف اسمها في الاستمارة ويخطئ فيه.'],
  lines: [
    ['Memur', 'Adınız ne?', 'What is your name?', 'ما اسمك؟'],
    ['Işıl', 'Işıl.', 'Işıl.', 'إشيل (Işıl).'],
    ['Memur', 'İşil mi?', 'İşil?', 'İşil؟'],
    ['Işıl', 'Hayır, Işıl. Nokta yok!', 'No, Işıl. No dots!', 'لا، Işıl. بلا نقاط!'],
    ['Memur', 'Kodlar mısınız, lütfen?', 'Could you spell it, please?', 'هل يمكنك تهجئته من فضلك؟'],
    ['Işıl', 'I, Ş, I, L.', 'I, Ş, I, L.', 'تتهجى: ‏I, Ş, I, L.'],
    ['Memur', 'Tamam. Doğum gününüz ne zaman?', 'OK. When is your birthday?', 'حسنًا. متى عيد ميلادك؟'],
    ['Işıl', 'On üç Kasım.', 'The thirteenth of November.', 'الثالث عشر من نوفمبر.'],
    ['Memur', 'Teşekkürler. İyi günler, Işıl Hanım!', 'Thank you. Have a good day, Işıl Hanım!', 'شكرًا. طاب يومك يا إشيل هانم!']
  ],
  notice: [
    ['a1-harmony', ['mc', 'Why does Işıl say “Nokta yok”?', [['I and İ are two different letters', 'I و İ حرفان مختلفان'], ['Her name has no vowel', 'لا توجد حركة في اسمها'], ['The clerk writes too small', 'خط الموظف صغير جدًا']], 0, 'The dot is part of the letter, also in capitals. Today you learn to hear the difference.', 'النقطة جزء من الحرف، حتى في الأحرف الكبيرة. ستتعلم اليوم أن تسمع الفرق.', { plain: true, pr: 'لماذا تقول إشيل \u200e“Nokta yok”\u200e؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }]],
    ['a1-harmony', ['mc', 'Doğum günü ne zaman?', ['13 Kasım', '3 Kasım', '13 Ocak'], 0, '“On üç Kasım.” On is 10, üç is 3.', '«On üç Kasım.» ‏on عشرة و üç ثلاثة.', { no: { '3 Kasım': ['She says on üç, not only üç.', 'تقول on üç وليس üç فقط.'], '13 Ocak': ['Listen to the month again: Kasım.', 'انتبه إلى الشهر: ‏Kasım.'] } }]]
  ]
},
rules: [
  {
    h: ['One letter, one sound', 'لكل حرف صوت واحد'],
    p: [
      ['Turkish has 29 letters. You read every letter, and each one always sounds the same. So you can read a word before you know what it means.', 'في التركية 29 حرفًا. كل حرف يُقرأ، وصوته لا يتغير. لذلك تستطيع قراءة الكلمة قبل أن تعرف معناها.'],
      ['Unlike Arabic, short vowels are always written. Unlike English, there are no silent letters, except ğ. The letters q, w and x do not exist.', 'بخلاف العربية تُكتب الحركات القصيرة دائمًا، وبخلاف الإنجليزية لا توجد حروف صامتة ما عدا ğ. ولا وجود للحروف q و w و x.']
    ],
    table: { head: ['Letter', 'Sound', 'Example'], rows: [['c', 'j in “jam” · ج', 'cam, cuma'], ['ç', 'ch in “chair” · تش', 'çay, üç'], ['ş', 'sh in “shop” · ش', 'şişe, kuş'], ['j', 's in “measure” · ج معطشة', 'jilet'], ['g', 'g in “go” · گ', 'gül, göz']] },
    check: [['a1-harmony', ['mc', 'How do you say cuma?', [['like “juma”', 'مثل «جُمَع»: ‏juma'], ['like “kuma”', 'مثل «كُما»: ‏kuma'], ['like “suma”', 'مثل «سُما»: ‏suma']], 0, 'c is always j. cuma means Friday.', 'حرف c هو ج دائمًا. الكلمة من العربية: ‏cuma هي الجمعة.', { plain: true, pr: 'كيف تُنطق cuma؟', skill: 'sound', no: { 'like “kuma”': ['That is English c. In Turkish k is written k.', 'هذا c الإنجليزي. في التركية يُكتب صوت الكاف k.'], 'like “suma”': ['s is written s.', 'يُكتب صوت السين s.'] } }]]]
  },
  {
    h: ['Eight vowels', 'ثماني حركات'],
    p: [
      ['There are two groups. For a, ı, o, u the tongue is at the back; for e, i, ö, ü it is at the front. Say u, keep your lips round, and try to say i: you get ü. Say o, keep your lips round, and try to say e: you get ö.', 'هناك مجموعتان: مع a, ı, o, u يكون اللسان في الخلف، ومع e, i, ö, ü يكون في الأمام. قل u وأبقِ شفتيك مدورتين وحاول أن تقول i فتحصل على ü. وقل o وأبقِ شفتيك مدورتين وحاول أن تقول e فتحصل على ö.'],
      ['ı has no dot. It sounds like the e in “open”. Say i, then pull the tongue back, and do not smile.', '‏ı بلا نقطة. قل i ثم اسحب لسانك إلى الخلف دون أن تبتسم.']
    ],
    table: { head: ['', 'lips flat', 'lips round'], rows: [['back', 'a, ı', 'o, u'], ['front', 'e, i', 'ö, ü']] },
    check: [['a1-harmony', ['mc', 'Which group belongs together?', ['a, ı, o, u', 'a, e, i, u', 'ı, i, ö, ü'], 0, 'The back vowels. You will need this group in every lesson.', 'الحركات الخلفية. ستحتاج إلى هذه المجموعة في كل درس.', { pr: 'أي مجموعة صحيحة؟', skill: 'group', no: { 'a, e, i, u': ['Is your tongue at the back for e and i?', 'هل يكون لسانك في الخلف مع e و i؟'], 'ı, i, ö, ü': ['ı is a back vowel, the others are front vowels.', '‏ı حركة خلفية والباقي أمامية.'] } }]]]
  },
  {
    h: ['Small marks, new words', 'علامات صغيرة تغيّر المعنى'],
    p: [
      ['A dot is not decoration. It makes another letter, and often another word.', 'النقطة ليست زينة، بل تصنع حرفًا آخر وكلمة أخرى غالبًا.']
    ],
    pair: [['sınır', 'border', 'حدود'], ['sinir', 'nerve', 'عصب'], ['on', 'ten', 'عشرة'], ['ön', 'front', 'أمام'], ['oldu', 'it happened', 'حدث'], ['öldü', 'he died', 'مات']],
    check: [['a1-harmony', ['mc', 'You write to a hotel in the city. Which one is right?', ['İstanbul', 'Istanbul', 'istanbul'], 0, 'A capital i keeps its dot: İ.', 'يحتفظ حرف i الكبير بنقطته: ‏İ.', { pr: 'تكتب إلى فندق في المدينة. أيها صحيح؟', skill: 'dots', no: { 'Istanbul': ['Without the dot it is the letter ı.', 'بلا نقطة يصبح الحرف ı.'], 'istanbul': ['A name starts with a capital letter.', 'اسم العلم يبدأ بحرف كبير.'] } }]]]
  },
  {
    h: ['Soft g: ğ', 'الحرف ğ'],
    p: [
      ['ğ has no sound of its own. It makes the vowel before it long: dağ is “daa”. A word never begins with ğ.', '‏ğ ليس له صوت خاص، بل يطيل الحركة التي قبله: ‏dağ تُنطق «داا». ولا تبدأ به أي كلمة.'],
      ['Arabic speakers often read it as gh. In standard Turkish you do not hear it: yağmur is “yaamur”.', 'كثير من المتحدثين بالعربية يقرؤونه غ. في التركية الفصيحة لا يُسمع: ‏yağmur تُنطق «يامُر» بألف طويلة.']
    ],
    check: [['a1-harmony', ['mc', 'How do you say dağ (mountain)?', [['daa, with a long a', 'داا بألف طويلة'], ['dag, with a hard g', 'داگ'], ['dagh, with a rough gh', 'داغ مثل غ']], 0, 'ğ only makes the a longer.', 'حرف ğ يطيل a فقط.', { plain: true, pr: 'كيف تُنطق dağ (جبل)؟', skill: 'sound' }]]]
  },
  {
    h: ['Vowel harmony: the a/e pattern', 'توافق الحركات: نمط a/e'],
    p: [
      ['Endings change their vowel to go with the word. Look at the last vowel: after a, ı, o, u the ending takes a; after e, i, ö, ü it takes e. The tongue stays where it is, so the word is easy to say.', 'تغيّر اللواحق حركتها لتناسب الكلمة. انظر إلى آخر حركة: بعد a, ı, o, u تأخذ اللاحقة a، وبعد e, i, ö, ü تأخذ e. يبقى اللسان في مكانه فتسهل الكلمة.'],
      ['Try it with the plural, -lar or -ler. You will study the plural itself in lesson 1C.', 'جرّبها مع لاحقة الجمع ‎-lar أو ‎-ler. وستدرس الجمع نفسه في الدرس 1C.']
    ],
    parts: [
      [[['kuş', 's', 'bird', 'طائر'], ['lar', 'p', 'more than one', 'أكثر من واحد']], 'birds', 'طيور'],
      [[['kedi', 's', 'cat', 'قطة'], ['ler', 'p', 'more than one', 'أكثر من واحد']], 'cats', 'قطط']
    ],
    build: { ends: ['lar', 'ler'], words: [['elma', 'lar'], ['göz', 'ler'], ['otobüs', 'ler'], ['yıldız', 'lar'], ['limon', 'lar'], ['çiçek', 'ler'], ['top', 'lar'], ['şemsiye', 'ler'], ['saat', 'ler']] },
    check: [['a1-harmony', ['suf', 'lale → lale___', 'ler', ['lar', 'ler'], 'lale: there is an a, but the last vowel is e.', 'lale: فيها a لكن آخر حركة هي e.', { stem: 'lale', skill: 'ae', hint: ['Only the last vowel counts.', 'المهم آخر حركة فقط.'] }]]]
  },
  {
    h: ['Vowel harmony: the ı/i/u/ü pattern', 'توافق الحركات: نمط ı/i/u/ü'],
    p: [
      ['Other endings have four forms. You met them in 1A: Mısırlı, Suriyeli, Tunuslu, Ürdünlü. After a or ı comes ı, after e or i comes i, after o or u comes u, after ö or ü comes ü.', 'للواحق أخرى أربعة أشكال قابلتها في 1A: ‏Mısırlı, Suriyeli, Tunuslu, Ürdünlü.‎ بعد a أو ı تأتي ı، وبعد e أو i تأتي i، وبعد o أو u تأتي u، وبعد ö أو ü تأتي ü.'],
      ['In this course a capital A in an ending means “a or e”, and a capital I means “ı, i, u or ü”. So -lAr and -lI are short names for all the forms.', 'في هذه الدورة الحرف الكبير A في اللاحقة يعني «a أو e»، والحرف I يعني «ı أو i أو u أو ü». إذن ‎-lAr و ‎-lI اسمان مختصران لكل الأشكال.']
    ],
    table: { head: ['Last vowel', 'A pattern', 'I pattern'], rows: [['a, ı', 'a', 'ı'], ['o, u', 'a', 'u'], ['e, i', 'e', 'i'], ['ö, ü', 'e', 'ü']] },
    build: { ends: ['mı', 'mi', 'mu', 'mü'], sep: true, words: [['kahve', 'mi'], ['limon', 'mu'], ['balık', 'mı'], ['gül', 'mü'], ['nar', 'mı'], ['kuş', 'mu'], ['ekmek', 'mi'], ['göz', 'mü']] },
    check: [['a1-harmony', ['suf', 'Çay ___, kahve mi?', 'mı', ['mı', 'mi', 'mu', 'mü'], 'çay: the last vowel is a, so mı. “Tea or coffee?”', 'çay: آخر حركة a إذن mı. «شاي أم قهوة؟»', { stem: 'çay', sep: true, skill: 'i4', hint: ['Four choices: go back to the table. Which row has a?', 'أربعة خيارات: ارجع إلى الجدول. في أي صف حرف a؟'] }]]]
  }
],
graded: [
  { h: ['1. Read aloud: short words', '1. اقرأ بصوت عالٍ: كلمات قصيرة'], ex: [['çay, üç, saç', 'tea, three, hair', 'شاي، ثلاثة، شعر'], ['kış, yaz, ay', 'winter, summer, month', 'شتاء، صيف، شهر'], ['göz, gül, süt', 'eye, rose, milk', 'عين، وردة، حليب'], ['dağ, yağmur, ağaç', 'mountain, rain, tree', 'جبل، مطر، شجرة']] },
  { h: ['2. Longer words, syllable by syllable', '2. كلمات أطول مقطعًا مقطعًا'], ex: [['per-şem-be', 'Thursday', 'الخميس'], ['cu-mar-te-si', 'Saturday', 'السبت'], ['son-ba-har', 'autumn', 'الخريف'], ['u-çurt-ma', 'kite', 'طائرة ورقية']] },
  { h: ['3. Days and months in sentences', '3. الأيام والشهور في جمل'], ex: [['Bugün pazartesi.', 'Today is Monday.', 'اليوم الاثنين.'], ['Yarın salı değil, çarşamba.', 'Tomorrow is not Tuesday, it is Wednesday.', 'غدًا ليس الثلاثاء بل الأربعاء.'], ['Şimdi hangi ay? Nisan.', 'Which month is it now? April.', 'أي شهر نحن فيه؟ أبريل.'], ['Cuma günü ders yok.', 'There is no lesson on Friday.', 'لا يوجد درس يوم الجمعة.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Sınav ne zaman?', 'When is the exam?', 'متى الامتحان؟'], ['— Perşembe günü.', 'On Thursday.', 'يوم الخميس.'], ['— Bugün çarşamba mı?', 'Is it Wednesday today?', 'هل اليوم الأربعاء؟'], ['— Evet! Bol şanslar!', 'Yes! Good luck!', 'نعم! حظًا سعيدًا!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Kış soğuk, yaz sıcak, ilkbahar çok güzel.', 'Winter is cold, summer is hot, spring is lovely.', 'الشتاء بارد والصيف حار والربيع جميل جدًا.'], ['Pazartesi ve çarşamba günü ders var, salı günü ders yok.', 'There are lessons on Monday and Wednesday, but not on Tuesday.', 'يوجد درس يومي الاثنين والأربعاء، ولا يوجد يوم الثلاثاء.']] }
],
later: ['Doğum günüm 5 Mayıs. (My birthday is 5 May.) Say it with your own date. The ending -üm, “my”, comes in lesson 4A.', '‏Doğum günüm 5 Mayıs‎ (عيد ميلادي 5 مايو). قلها بتاريخك أنت. اللاحقة ‎-üm بمعنى «ـي» تأتي في الدرس 4A.', [['doğum', 's', 'birth', 'ميلاد'], ['günü', 's', 'day of', 'يوم'], ['m', 'o', 'my', 'ـي']]],
coreNote: ['Read each word aloud with its partner.', 'اقرأ كل كلمة بصوت عالٍ مع ما يرافقها.'],
core: [
  { h: ['Talking about days', 'الحديث عن الأيام'], w: [
    ['pazartesi', [['pazartesi günü', 'on Monday', 'يوم الاثنين']], [['her pazartesi', 'every Monday', 'كل اثنين']]],
    ['cuma', [['cuma günü', 'on Friday', 'يوم الجمعة']], [['cuma namazı', 'the Friday prayer', 'صلاة الجمعة']]],
    ['sabah', [['bu sabah', 'this morning', 'هذا الصباح']], [['her sabah', 'every morning', 'كل صباح']]],
    ['akşam', [['bu akşam', 'this evening', 'هذا المساء']], [['İyi akşamlar!', 'Good evening!', 'مساء الخير!']]]] },
  { h: ['Months and seasons', 'الشهور والفصول'], w: [
    ['ocak', [['5 Ocak', '5 January', '5 يناير']], [['ocak ayı', 'the month of January', 'شهر يناير']]],
    ['yaz', [['bu yaz', 'this summer', 'هذا الصيف']], [['yaz tatili', 'the summer holiday', 'عطلة الصيف']]],
    ['yıl', [['bu yıl', 'this year', 'هذه السنة']], [['Mutlu yıllar!', 'Happy New Year! / Happy birthday!', 'سنة سعيدة! / عيد ميلاد سعيد!']]]] },
  { h: ['At a café', 'في المقهى'], w: [
    ['çay', [['iki çay', 'two teas', 'كوبا شاي']], [['bir bardak çay', 'a glass of tea', 'كوب شاي']]],
    ['kahve', [['bir kahve', 'a coffee', 'فنجان قهوة']], [['Türk kahvesi', 'Turkish coffee', 'قهوة تركية']]],
    ['ekmek', [['bir ekmek', 'a loaf', 'رغيف']], [['taze ekmek', 'fresh bread', 'خبز طازج']]]] }
],
extra: [['harf', 'letter', 'حرف'], ['nokta', 'dot', 'نقطة'], ['var / yok', 'there is / there isn’t (lesson 2A)', 'يوجد / لا يوجد (الدرس 2A)'], ['bugün, yarın', 'today, tomorrow', 'اليوم، غدًا'], ['şimdi', 'now', 'الآن'], ['ay', 'month', 'شهر'], ['ne zaman?', 'when?', 'متى؟'], ['hangi?', 'which?', 'أي؟'], ['kaç?', 'how many?', 'كم؟'], ['benim takvimim', 'my calendar', 'تقويمي'], ['on üç, on dört', 'thirteen, fourteen (lesson 2B)', 'ثلاثة عشر، أربعة عشر (الدرس 2B)'], ['Kodlar mısınız?', 'Could you spell it?', 'هل يمكنك تهجئته؟']],
sets: [
  { h: ['Days, months, seasons, time', 'الأيام والشهور والفصول والوقت'], from: 'pazartesi', to: 'akşam', tip: ['Learn them in order, aloud, like a song: pazartesi, salı, çarşamba … Then start in the middle.', 'احفظها بالترتيب وبصوت عالٍ كأنها أنشودة: ‏pazartesi, salı, çarşamba …‎ ثم ابدأ من الوسط.'] },
  { h: ['Food and drink', 'الطعام والشراب'], from: 'ceviz', to: 'zeytin', tip: ['For the second sitting. You will need them in shops and cafés.', 'للجلسة الثانية. ستحتاج إليها في المتاجر والمقاهي.'] },
  { h: ['Animals and nature', 'الحيوانات والطبيعة'], from: 'alkol', to: 'yıldız', tip: ['Good for practising ö, ü, ı and ş.', 'مناسبة للتدرب على ö و ü و ı و ş.'], opt: true },
  { h: ['Things from A to Z', 'أشياء من A إلى Z'], from: 'araba', to: 'kalp', tip: ['The course book uses these to show the letters. Read them aloud; learn them later.', 'يستخدمها الكتاب لتوضيح الحروف. اقرأها بصوت عالٍ واحفظها لاحقًا.'], opt: true }
],
guided: [
  ['a1-harmony', ['match', [['c', 'j · ج'], ['ç', 'ch · تش'], ['ş', 'sh · ش'], ['s', 's · س'], ['g', 'g · گ']], 'Match the letter with its sound.', 'صل الحرف بصوته.']],
  ['a1-harmony', ['mc', 'Which word begins with the sound of “chair”?', ['çarşamba', 'cuma', 'şubat'], 0, 'ç is ch.', '‏ç هو تش.', { pr: 'أي كلمة تبدأ بصوت «تش»؟', skill: 'sound', hint: ['Which letter has a tail and is not s?', 'أي حرف له ذيل وليس s؟'], no: { 'cuma': ['c is j.', '‏c هو ج.'], 'şubat': ['ş is sh.', '‏ş هو ش.'] } }]],
  ['a1-harmony', ['mc', 'Which one is a front vowel?', ['ü', 'u', 'ı'], 0, 'The dots tell you: ü is u at the front.', 'النقطتان دليلك: ‏ü هي u في الأمام.', { pr: 'أيها حركة أمامية؟', skill: 'group', hint: ['Say all three. Where is your tongue?', 'قل الثلاثة. أين لسانك؟'], no: { 'u': ['For u the tongue is at the back.', 'مع u يكون اللسان في الخلف.'], 'ı': ['ı has no dot and is a back vowel.', '‏ı بلا نقطة وهي حركة خلفية.'] } }]],
  ['a1-harmony', ['suf', 'portakal → portakal___', 'lar', ['lar', 'ler'], 'portakal: the last vowel is a.', 'portakal: آخر حركة a.', { stem: 'portakal', skill: 'ae', hint: ['There are three vowels. Take the last one.', 'هناك ثلاث حركات. خذ الأخيرة.'], see: ['elma, elmalar', 'apple, apples', 'تفاحة، تفاحات'] }]],
  ['a1-harmony', ['suf', 'ördek → ördek___', 'ler', ['lar', 'ler'], 'ördek: the last vowel is e.', 'ördek: آخر حركة e.', { stem: 'ördek', skill: 'ae', hint: ['Is the last vowel at the back or at the front?', 'هل آخر حركة خلفية أم أمامية؟'], see: ['kedi, kediler', 'cat, cats', 'قطة، قطط'] }]],
  ['a1-harmony', ['suf', 'Bu balık ___, tavuk mu?', 'mı', ['mı', 'mi', 'mu', 'mü'], 'balık: the last vowel is ı.', 'balık: آخر حركة ı.', { stem: 'balık', sep: true, skill: 'i4', hint: ['Look closely: is there a dot on the last vowel?', 'دقق النظر: هل على آخر حركة نقطة؟'], see: ['Bu nar mı?', 'Is this a pomegranate?', 'هل هذا رمان؟'] }]],
  ['a1-harmony', ['fill', 'Salı, çarşamba, ___, cuma', 'perşembe', 'day', 'perşembe is Thursday.', '‏perşembe هو الخميس.', { hint: ['It begins with p and has a ş.', 'يبدأ بـ p وفيه ş.'] }]],
  ['a1-harmony', ['fill', 'Haziran, ___, ağustos', 'temmuz', 'month', 'temmuz is July. Arabic has the same name for this month.', '‏temmuz هو يوليو، وهو نفس كلمة «تموز».', { hint: ['You know it from the Arabic name of the month.', 'تعرفه من الاسم العربي للشهر.'] }]],
  ['a1-harmony', ['mc', 'Which months are in winter?', ['aralık, ocak, şubat', 'nisan, mayıs, haziran', 'eylül, ekim, kasım'], 0, 'December, January, February.', 'ديسمبر ويناير وفبراير.', { pr: 'أي الشهور في الشتاء؟', skill: 'time', hint: ['Kış begins in December.', 'يبدأ kış في ديسمبر.'] }]],
  ['a1-harmony', ['order', 'Çarşamba günü sınav var.', 'There is an exam on Wednesday.', 'يوجد امتحان يوم الأربعاء.', { hint: ['The day comes first, var comes last.', 'اليوم أولًا و var في الآخر.'] }]]
],
practice: [
  ['a1-harmony', ['suf', 'gün → gün___', 'ler', ['lar', 'ler'], 'gün: ü is a front vowel.', 'gün: ‏ü حركة أمامية.', { stem: 'gün', skill: 'ae' }]],
  ['a1-harmony', ['do', 'Say it for more than one', 'قلها لأكثر من واحد', 'ay', 'aylar', 'ay: the vowel is a.', 'ay: الحركة a.', { skill: 'ae' }]],
  ['a1-harmony', ['do', 'Say it for more than one', 'قلها لأكثر من واحد', 'mevsim', 'mevsimler', 'mevsim: the last vowel is i.', 'mevsim: آخر حركة i.', { skill: 'ae' }]],
  ['a1-harmony', ['suf', 'Bugün salı ___?', 'mı', ['mı', 'mi', 'mu', 'mü'], 'salı: the last vowel is ı.', 'salı: آخر حركة ı.', { stem: 'salı', sep: true, skill: 'i4' }]],
  ['a1-harmony', ['suf', 'Bu gül ___, lale mi?', 'mü', ['mı', 'mi', 'mu', 'mü'], 'gül: the vowel is ü.', 'gül: الحركة ü.', { stem: 'gül', sep: true, skill: 'i4' }]],
  ['a1-harmony', ['fix', 'Izmir çok güzel.', 'İzmir çok güzel.', 'A capital i keeps its dot.', 'يحتفظ حرف i الكبير بنقطته.', { skill: 'dots' }]],
  ['a1-harmony', ['fix', 'Bugün persembe.', 'Bugün perşembe.', 'perşembe has ş.', 'في perşembe حرف ş.', { skill: 'dots' }]],
  ['a1-harmony', ['fill', 'Cuma, ___, pazar', 'cumartesi', 'day', 'cumartesi is Saturday.', '‏cumartesi هو السبت.', { skill: 'time' }]],
  ['a1-harmony', ['fill', 'İlkbahar, ___, sonbahar, kış', 'yaz', 'season', 'yaz is summer.', '‏yaz هو الصيف.', { skill: 'time' }]],
  ['a1-harmony', ['tr', 'Today is Friday.', 'اليوم الجمعة.', 'Bugün cuma.|Bugün cuma günü.', { skill: 'time' }]],
  ['a1-harmony', ['tr', 'Two teas, please.', 'كوبان من الشاي من فضلك.', 'İki çay, lütfen.|İki çay lütfen.', { skill: 'time' }]],
  ['a1-harmony', ['build', 'pazar / günü / ders / yok', 'Pazar günü ders yok.', 'Say that there is no lesson on Sunday.', 'قل إنه لا يوجد درس يوم الأحد.', { skill: 'time' }]]
],
dictation: [['Bugün perşembe.', 'Today is Thursday.', 'اليوم الخميس.'], ['Kış çok soğuk.', 'Winter is very cold.', 'الشتاء بارد جدًا.'], ['Üç çay, lütfen.', 'Three teas, please.', 'ثلاثة أكواب شاي من فضلك.']],
readMore: [
  ['mc', 'What does Mei write about?', [['her week and her year', 'أسبوعها وسنتها'], ['her family', 'عائلتها'], ['her home', 'بيتها']], 0, 'Days first, then months.', 'الأيام أولًا ثم الشهور.', { plain: true, pr: 'عمّ تكتب مي؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'On how many days does Mei have lessons?', ['3', '2', '5'], 0, 'pazartesi, çarşamba, cuma.', '‏pazartesi, çarşamba, cuma.', { pr: 'كم يومًا في الأسبوع عند مي دروس؟', ask: ['Detail', 'تفصيل'] }]
],
summary: { task: ['Close the text and write two sentences: when are Mei’s lessons, and which month is it now?', 'أغلق النص واكتب جملتين: متى دروس مي؟ وفي أي شهر نحن؟'], model: 'Pazartesi, çarşamba ve cuma günü ders var. Şimdi nisan.' },
mission: {
  title: ['Your name and your week', 'اسمك وأسبوعك'],
  task: ['You are at an office. Say all of this aloud, without stopping.', 'أنت في دائرة. قل كل ما يلي بصوت عالٍ دون توقف.'],
  steps: [['Say your name and spell it, letter by letter', 'اذكر اسمك وتهجّه حرفًا حرفًا'], ['Say your birthday: the day and the month', 'اذكر عيد ميلادك: اليوم والشهر'], ['Say what there is on three days of your week', 'قل ماذا يوجد في ثلاثة أيام من أسبوعك'], ['Say which day it is today and which tomorrow', 'قل أي يوم اليوم وأي يوم غدًا'], ['Name your favourite season and one word about it', 'اذكر فصلك المفضل وصفه بكلمة']],
  model: 'Benim adım Hana. H, A, N, A. Doğum günüm on Mayıs. Pazartesi günü ders var, salı günü iş var, pazar günü tatil. Bugün çarşamba, yarın perşembe. İlkbahar çok güzel!'
},
aloud: ['Işıl, I, Ş, I, L.', 'Bugün çarşamba.', 'Ağustos çok sıcak.', 'Üç kuş, dört ördek.'],
auto: { min: 20, need: [['any', 5, 'pazartesi|salı|çarşamba|perşembe|cuma|cumartesi|pazar', 'days of the week', 'أيام الأسبوع'], ['any', 4, 'var|yok', 'var or yok', '‏var أو yok']] },
slips: [
  { who: 'ar', bad: 'yağmur: “yaghmur”', good: 'yağmur: “yaamur”', why: ['ğ is not a rough gh. It only makes the a long.', '‏ğ ليس غ، بل يطيل a فقط.'] },
  { who: 'ar', bad: 'Bir bardak su, lutfen.', good: 'Bir bardak su, lütfen.', why: ['u and ü are different letters. Arabic writes both with the letter waw, so listen carefully.', '‏u و ü حرفان مختلفان. نكتبهما في العربية بالواو، فانتبه إلى الفرق.'] },
  { who: 'en', bad: 'cam: “kam”', good: 'cam: “jam”', why: ['Turkish c is always j. The word means glass.', 'حرف c هو ج دائمًا. الكلمة تعني زجاج.'] },
  { who: 'all', bad: 'Istanbul', good: 'İstanbul', why: ['The capital of i is İ.', 'الحرف الكبير من i هو İ.'] },
  { who: 'all', bad: 'gözlar', good: 'gözler', why: ['ö is a front vowel, so e.', '‏ö حركة أمامية إذن e.'] },
  { who: 'all', bad: 'Pazartesi’de ders var.', good: 'Pazartesi günü ders var.', why: ['For “on Monday” say pazartesi günü.', 'لقول «يوم الاثنين» نستخدم pazartesi günü.'] }
],
test: [
  ['a1-harmony', ['mc', 'Which word has the sound of “jam”?', ['ocak', 'kaç', 'kış'], 0, 'c is j.', '‏c هو ج.', { pr: 'في أي كلمة صوت ج؟', skill: 'sound' }]],
  ['a1-harmony', ['mc', 'Which group has only front vowels?', ['e, i, ö, ü', 'a, e, ö, ü', 'ı, i, u, ü'], 0, 'e, i, ö, ü are at the front.', '‏e, i, ö, ü أمامية.', { pr: 'أي مجموعة كلها حركات أمامية؟', skill: 'group' }]],
  ['a1-harmony', ['suf', 'köpek → köpek___', 'ler', ['lar', 'ler'], 'köpek: the last vowel is e.', 'köpek: آخر حركة e.', { stem: 'köpek', skill: 'ae' }]],
  ['a1-harmony', ['suf', 'havuç → havuç___', 'lar', ['lar', 'ler'], 'havuç: the last vowel is u.', 'havuç: آخر حركة u.', { stem: 'havuç', skill: 'ae' }]],
  ['a1-harmony', ['do', 'Say it for more than one', 'قلها لأكثر من واحد', 'şişe', 'şişeler', 'şişe: the last vowel is e.', 'şişe: آخر حركة e.', { skill: 'ae' }]],
  ['a1-harmony', ['suf', 'Bu limon ___, portakal mı?', 'mu', ['mı', 'mi', 'mu', 'mü'], 'limon: the last vowel is o.', 'limon: آخر حركة o.', { stem: 'limon', sep: true, skill: 'i4' }]],
  ['a1-harmony', ['suf', 'Şimdi eylül ___?', 'mü', ['mı', 'mi', 'mu', 'mü'], 'eylül: the last vowel is ü.', 'eylül: آخر حركة ü.', { stem: 'eylül', sep: true, skill: 'i4' }]],
  ['a1-harmony', ['fill', 'Eylül, ekim, ___, aralık', 'kasım', 'month', 'kasım is November.', '‏kasım هو نوفمبر.', { skill: 'time' }]],
  ['a1-harmony', ['fix', 'Bugün carşamba.', 'Bugün çarşamba.', 'çarşamba begins with ç.', 'تبدأ çarşamba بـ ç.', { skill: 'dots' }]],
  ['a1-harmony', ['fix', 'Ispanya çok sıcak.', 'İspanya çok sıcak.', 'İspanya has a dotted İ.', 'تبدأ İspanya بـ İ المنقوطة.', { skill: 'dots' }]],
  ['a1-harmony', ['tr', 'There is a lesson on Tuesday.', 'يوجد درس يوم الثلاثاء.', 'Salı günü ders var.', { skill: 'time' }]],
  ['a1-harmony', ['tr', 'Summer is very hot.', 'الصيف حار جدًا.', 'Yaz çok sıcak.', { skill: 'time' }]]
],
recall: [
  ['The seven days, in order', 'الأيام السبعة بالترتيب', 'pazartesi, salı, çarşamba, perşembe, cuma, cumartesi, pazar'],
  ['The four seasons', 'الفصول الأربعة', 'ilkbahar, yaz, sonbahar, kış'],
  ['The four back vowels', 'الحركات الخلفية الأربع', 'a, ı, o, u'],
  ['The four front vowels', 'الحركات الأمامية الأربع', 'e, i, ö, ü'],
  ['Today is Thursday.', 'اليوم الخميس.', 'Bugün perşembe.'],
  ['on Monday', 'يوم الاثنين', 'pazartesi günü'],
  ['Could you spell it, please?', 'هل يمكنك تهجئته من فضلك؟', 'Kodlar mısınız, lütfen?'],
  ['Two teas, please.', 'كوبان من الشاي من فضلك.', 'İki çay, lütfen.']
],
skills: { sound: ['letters and sounds', 'الحروف والأصوات'], group: ['back and front vowels', 'الحركات الخلفية والأمامية'], dots: ['dots and marks', 'النقاط والعلامات'], ae: ['the a/e pattern', 'نمط a/e'], i4: ['the ı/i/u/ü pattern', 'نمط ı/i/u/ü'], time: ['days, months, seasons', 'الأيام والشهور والفصول'] }
});
