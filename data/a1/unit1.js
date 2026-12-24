/* A1 · Unit 1 · Original texts and exercises. Topics and grammar follow the course book; see `pages`. */
TY.add('a1', {
unit: 1,
grammar: [
{
  id: 'a1-sen-siz', lesson: 'a1-1a', title: 'Sen mi, siz mi? · -lI', en: 'Informal and formal “you”; saying where you are from', ar: 'المخاطب غير الرسمي والرسمي؛ ذكر البلد', extra: true,
  text: [
    ['Use sen with friends, family and children. Use siz with strangers, teachers and older people, or with two or more people.', 'استخدم sen مع الأصدقاء والعائلة والأطفال، واستخدم siz مع الغرباء والمعلمين وكبار السن أو مع أكثر من شخص.'],
    ['Add -lI to a country or city to say where someone is from. The vowel copies the last vowel: -lı, -li, -lu, -lü.', 'أضف ‎-lI‎ إلى اسم البلد أو المدينة لتذكر من أين الشخص. تتغير الحركة حسب آخر حركة في الكلمة: ‎-lı, -li, -lu, -lü.']
  ],
  tables: [{ head: ['', 'sen (informal)', 'siz (formal)'], rows: [['How are you?', 'Nasılsın?', 'Nasılsınız?'], ['Where are you from?', 'Nerelisin?', 'Nerelisiniz?'], ['What is your name?', 'Senin adın ne?', 'Sizin adınız ne?']] }],
  ex: [['Ben Ürdünlüyüm.', 'I am from Jordan.', 'أنا من الأردن.'], ['Mei Çinli.', 'Mei is Chinese.', 'مي صينية.'], ['Siz nerelisiniz?', 'Where are you from? (formal)', 'من أين حضرتك؟']],
  notes: [['Many nationalities have their own word: Türk, Alman, Arap, Rus, İngiliz. Do not add -lI to them.', 'لكثير من الجنسيات كلمة خاصة: Türk, Alman, Arap, Rus, İngiliz، ولا نضيف إليها ‎-lI.']],
  mistakes: [['Ben Türkiyeyim.', 'Ben Türkiyeliyim.', 'The country name alone does not mean “from”.', 'اسم البلد وحده لا يعني «من».'], ['Öğretmenim, nasılsın?', 'Öğretmenim, nasılsınız?', 'Use siz with your teacher.', 'استخدم siz مع معلمك.']],
  items: [
    ['mc', 'You ask your teacher how she is: …', ['Nasılsın?', 'Nasılsınız?', 'Ne haber?'], 1, 'A teacher takes the formal form.', 'نستخدم الصيغة الرسمية مع المعلم.', { pr: 'تسأل معلمتك عن حالها: …' }],
    ['mc', 'Ben Suriye___.', ['liyim', 'luyum', 'lüyüm'], 0, 'The last vowel is e, so -li + -(y)im.', 'آخر حركة e، إذن ‎-li‎ ثم ‎-(y)im.'],
    ['mc', 'Ben Ürdün___.', ['lıyım', 'luyum', 'lüyüm'], 2, 'The last vowel is ü, so -lü.', 'آخر حركة ü، إذن ‎-lü.'],
    ['fill', 'Senin adın ___?', 'ne', 'question word', 'Ne means “what”.', '‏ne تعني «ما».'],
    ['match', [['Hoş geldin!', 'Hoş bulduk!'], ['Teşekkürler.', 'Rica ederim.'], ['Nasılsın?', 'İyiyim, sen?'], ['Memnun oldum.', 'Ben de memnun oldum.']]],
    ['order', 'Benim adım Yusuf, senin adın ne?', 'My name is Yusuf, what is yours?', 'اسمي يوسف، ما اسمك؟'],
    ['tr', 'Where are you from? (informal)', 'من أين أنت؟ (غير رسمي)', 'Nerelisin?|Sen nerelisin?'],
    ['fix', 'Ben Mısırım.', 'Ben Mısırlıyım.', 'Add -lı to the country, then the personal ending.', 'أضف ‎-lı‎ إلى البلد ثم لاحقة الشخص.']
  ]
},
{
  id: 'a1-harmony', lesson: 'a1-1b', title: 'Türk alfabesi ve ünlü uyumu', en: 'The alphabet and vowel harmony', ar: 'الأبجدية وتوافق الحركات',
  text: [
    ['Turkish has 29 letters: 8 vowels and 21 consonants. Each letter has one sound, so you read a word as it is written.', 'في التركية 29 حرفًا: 8 حركات و21 حرفًا ساكنًا. لكل حرف صوت واحد، فتُقرأ الكلمة كما تُكتب.'],
    ['Suffixes change their vowel to match the last vowel of the word. This is vowel harmony, and it runs through all of Turkish.', 'تغيّر اللواحق حركتها لتوافق آخر حركة في الكلمة. هذا هو توافق الحركات، وهو أساس اللغة التركية كلها.'],
    ['There are two patterns. In this course a capital A means a or e, and a capital I means ı, i, u or ü.', 'هناك نمطان. في هذه الدورة الحرف الكبير A يعني a أو e، والحرف الكبير I يعني ı أو i أو u أو ü.']
  ],
  tables: [
    { head: ['Last vowel', 'A pattern', 'I pattern'], rows: [['a, ı', 'a: kitaplar', 'ı: kitap mı?'], ['o, u', 'a: okullar', 'u: okul mu?'], ['e, i', 'e: evler', 'i: ev mi?'], ['ö, ü', 'e: güller', 'ü: gül mü?']] },
    { head: ['Letter', 'Sound', 'Example'], rows: [['c', 'j in “jam” · ج', 'cam'], ['ç', 'ch in “chair” · تش', 'çay'], ['ğ', 'silent, lengthens the vowel before it · يطيل الحركة قبله', 'dağ'], ['ı', 'like the e in “open” · كسرة مفخمة', 'kız'], ['j', 's in “measure” · ج معطشة', 'jeton'], ['ö', 'German ö · بين o و e', 'göz'], ['ş', 'sh in “shop” · ش', 'şişe'], ['ü', 'French u · بين u و i', 'gün']] }
  ],
  ex: [['çay, çanta, çocuk', 'tea, bag, child', 'شاي، حقيبة، طفل'], ['dağ, bağ, ağaç', 'mountain, vineyard, tree', 'جبل، كرم، شجرة'], ['ılık, kız, sıra', 'lukewarm, girl, desk', 'فاتر، بنت، مقعد']],
  notes: [['i and ı are two different letters, also in capitals: İ and I. “Sınır” (border) and “sinir” (nerve) are different words.', 'الحرفان i و ı مختلفان، حتى في الأحرف الكبيرة: İ و I. كلمة sınır (حدود) غير كلمة sinir (عصب).']],
  mistakes: [['istanbul', 'İstanbul', 'A capital i keeps its dot.', 'يحتفظ حرف i الكبير بنقطته.'], ['okulmi?', 'okul mu?', 'After u, use mu, and write it separately.', 'بعد u نستخدم mu ونكتبها منفصلة.']],
  items: [
    ['mc', 'How many letters does the Turkish alphabet have?', ['26', '28', '29'], 2, '8 vowels and 21 consonants make 29.', '8 حركات و21 حرفًا ساكنًا = 29.', { pr: 'كم حرفًا في الأبجدية التركية؟' }],
    ['mc', 'Which one is a vowel?', ['ğ', 'ı', 'ş'], 1, 'The vowels are a, e, ı, i, o, ö, u, ü.', 'الحركات هي a, e, ı, i, o, ö, u, ü.', { pr: 'أيها حركة؟' }],
    ['mc', 'bir göz, iki göz … → ___', ['gözlar', 'gözler', 'gözlır'], 1, 'After ö the A pattern gives e.', 'بعد ö يعطي النمط A الحرف e.'],
    ['mc', 'In which word is the a long?', ['dağ', 'dar', 'dal'], 0, 'Ğ lengthens the vowel before it.', 'الحرف ğ يطيل الحركة التي قبله.', { pr: 'في أي كلمة تكون a طويلة؟' }],
    ['match', [['ocak', 'şubat'], ['pazartesi', 'salı'], ['ilkbahar', 'yaz'], ['sabah', 'akşam']], 'Which one comes next?', 'ما الذي يأتي بعده؟'],
    ['fill', 'Pazartesi, salı, ___, perşembe', 'çarşamba', 'day', 'Wednesday comes after Tuesday.', 'الأربعاء يأتي بعد الثلاثاء.'],
    ['fill', 'Bir yılda ___ mevsim var.', 'dört', 'number', 'There are four seasons.', 'هناك أربعة فصول.'],
    ['fix', 'istanbul çok güzel.', 'İstanbul çok güzel.', 'Place names take a capital, and i becomes İ.', 'أسماء الأماكن تبدأ بحرف كبير، و i تصبح İ.']
  ]
},
{
  id: 'a1-bu-su-o', lesson: 'a1-1c', title: 'Bu, şu, o · Burası neresi?', en: 'This, that, that over there; what place is this?', ar: 'هذا، ذاك، ذلك؛ ما هذا المكان؟',
  text: [
    ['Bu is near you. Şu is a little further, often something you point at. O is far away, or already mentioned.', '‏bu للقريب منك، وşu للأبعد قليلًا وغالبًا مع الإشارة، وo للبعيد أو لما سبق ذكره.'],
    ['For places, use burası, şurası, orası and ask Burası neresi?', 'للأماكن نستخدم burası, şurası, orası ونسأل Burası neresi?'],
    ['Ne asks about things and animals. Kim asks about people.', '‏ne للسؤال عن الأشياء والحيوانات، وkim للسؤال عن الأشخاص.']
  ],
  tables: [{ head: ['', 'near', 'further', 'far'], rows: [['one thing', 'bu', 'şu', 'o'], ['more than one', 'bunlar', 'şunlar', 'onlar'], ['a place', 'burası', 'şurası', 'orası']] }],
  ex: [['Bu ne? Bu bir sözlük.', 'What is this? This is a dictionary.', 'ما هذا؟ هذا قاموس.'], ['O kim? O Selin.', 'Who is that? That is Selin.', 'من تلك؟ تلك سيلين.'], ['Burası neresi? Burası kütüphane.', 'What place is this? This is the library.', 'ما هذا المكان؟ هذه المكتبة.']],
  notes: [['Turkish has no gender: o means he, she and it.', 'لا يوجد مذكر ومؤنث في التركية: o تعني هو وهي.']],
  mistakes: [['Bu kim? Bu kedi.', 'Bu ne? Bu kedi.', 'Animals take ne, not kim.', 'نسأل عن الحيوان بـ ne وليس kim.'], ['Bu ev büyük. Bu neresi?', 'Burası neresi?', 'For a place, use burası.', 'للمكان نستخدم burası.']],
  items: [
    ['mc', '— ___ neresi? — Burası çarşı.', ['Bu', 'Burası', 'Burada'], 1, 'Neresi asks about a place, so use burası.', '‏neresi تسأل عن مكان، لذلك نستخدم burası.'],
    ['mc', '— Şunlar ___? — Onlar öğrenci.', ['ne', 'kim', 'neresi'], 1, 'Students are people.', 'الطلاب أشخاص، لذلك kim.'],
    ['mc', 'You point at a building far away: “___ bir otel.”', ['Bu', 'O', 'Burası'], 1, 'O is for things far away.', '‏o للبعيد.', { pr: 'تشير إلى مبنى بعيد: ‎“___ bir otel.”' }],
    ['fill', '— Bu ___? — Bu bir harita.', 'ne', 'question word', 'A map is a thing.', 'الخريطة شيء، لذلك ne.'],
    ['order', 'Burası kafe değil, mağaza.', 'This is not a café, it is a shop.', 'هذا ليس مقهى بل متجر.'],
    ['tr', 'Who is that? (far away)', 'من ذلك؟ (بعيد)', 'O kim?'],
    ['tr', 'These are books.', 'هذه كتب.', 'Bunlar kitap.|Bunlar kitaplar.'],
    ['fix', 'Bu kim? Bu bir köpek.', 'Bu ne? Bu bir köpek.', 'Use ne for animals.', 'استخدم ne للحيوانات.']
  ]
},
{
  id: 'a1-plural', lesson: 'a1-1c', title: 'Çoğul eki -lAr', en: 'The plural', ar: 'الجمع',
  text: [
    ['Add -lar after a, ı, o, u and -ler after e, i, ö, ü.', 'أضف ‎-lar‎ بعد a, ı, o, u و‎-ler‎ بعد e, i, ö, ü.'],
    ['Do not use the plural after a number or after çok, az, birkaç, kaç. The number already shows the amount.', 'لا نستخدم الجمع بعد العدد أو بعد çok, az, birkaç, kaç، فالعدد يكفي.']
  ],
  tables: [{ head: ['-lar', '-ler'], rows: [['kitaplar', 'evler'], ['kızlar', 'kediler'], ['doktorlar', 'gözler'], ['okullar', 'güller']] }],
  ex: [['Kalemler yeni.', 'The pens are new.', 'الأقلام جديدة.'], ['Üç öğrenci burada.', 'Three students are here.', 'ثلاثة طلاب هنا.'], ['Çok araba var.', 'There are many cars.', 'هناك سيارات كثيرة.']],
  notes: [['Some borrowed words take -ler although their last vowel is a, o or u: saatler, roller, kalpler, seyahatler, meşguller.', 'بعض الكلمات الدخيلة تأخذ ‎-ler‎ مع أن آخر حركة فيها a أو o أو u: saatler, roller, kalpler, seyahatler, meşguller.']],
  mistakes: [['üç kitaplar', 'üç kitap', 'No plural after a number.', 'لا جمع بعد العدد.'], ['saatlar', 'saatler', 'Saat is an exception.', '‏saat استثناء.']],
  items: [
    ['mc', 'çanta → ___', ['çantalar', 'çantaler', 'çantalır'], 0, 'The last vowel is a.', 'آخر حركة a.'],
    ['mc', 'saat → ___', ['saatlar', 'saatler', 'saatlır'], 1, 'Saat is an exception.', '‏saat استثناء.'],
    ['mc', 'Burada on ___ var.', ['öğrenci', 'öğrenciler', 'öğrencilar'], 0, 'No plural after a number.', 'لا جمع بعد العدد.'],
    ['fill', 'pencere → pencere___', 'ler', 'suffix', 'The last vowel is e.', 'آخر حركة e.'],
    ['fill', 'okul → okul___', 'lar', 'suffix', 'The last vowel is u.', 'آخر حركة u.'],
    ['fix', 'Burada beş kalemler var.', 'Burada beş kalem var.', 'After a number the noun stays singular.', 'بعد العدد يبقى الاسم مفردًا.'],
    ['tr', 'two cats', 'قطتان', 'iki kedi']
  ]
},
{
  id: 'a1-mi', lesson: 'a1-1c', title: 'Soru eki mI · değil', en: 'Yes/no questions and “not”', ar: 'السؤال بنعم أو لا؛ والنفي',
  text: [
    ['Put mı, mi, mu or mü after the word you ask about. It is a separate word, and it follows vowel harmony.', 'ضع mı أو mi أو mu أو mü بعد الكلمة التي تسأل عنها. تُكتب منفصلة وتتبع توافق الحركات.'],
    ['To say “not” with nouns and adjectives, use değil after the word.', 'لنفي الأسماء والصفات نستخدم değil بعد الكلمة.']
  ],
  tables: [{ head: ['Last vowel', 'Question', 'Example'], rows: [['a, ı', 'mı', 'Bu masa mı?'], ['e, i', 'mi', 'O öğretmen mi?'], ['o, u', 'mu', 'Burası salon mu?'], ['ö, ü', 'mü', 'Bu yüzük mü?']] }],
  ex: [['Burası banka mı?', 'Is this a bank?', 'هل هذا بنك؟'], ['Hayır, burası banka değil.', 'No, this is not a bank.', 'لا، هذا ليس بنكًا.'], ['Bu mavi mi, yeşil mi?', 'Is this blue or green?', 'هل هذا أزرق أم أخضر؟']],
  notes: [['Moving mI changes the question. Bu mu yeni? asks which one is new; Bu yeni mi? asks if it is new.', 'تغيير مكان mI يغيّر السؤال: ‏Bu mu yeni?‎ تسأل أيهما الجديد، و Bu yeni mi? تسأل هل هو جديد.']],
  mistakes: [['Bu kitapmı?', 'Bu kitap mı?', 'Write mI separately.', 'اكتب mI منفصلة.'], ['Bu ne mi?', 'Bu ne?', 'Do not use mI with ne, kim, nerede, kaç.', 'لا تستخدم mI مع ne, kim, nerede, kaç.']],
  items: [
    ['mc', 'Bu ördek ___?', ['mi', 'mı', 'mü'], 0, 'The last vowel is e.', 'آخر حركة e.'],
    ['mc', 'Burası okul ___?', ['mı', 'mu', 'mü'], 1, 'The last vowel is u.', 'آخر حركة u.'],
    ['mc', 'Bu yüzük ___?', ['mu', 'mi', 'mü'], 2, 'The last vowel is ü.', 'آخر حركة ü.'],
    ['fill', '— Bu elma mı? — Hayır, elma ___, portakal.', 'değil', 'not', 'Değil makes a noun negative.', '‏değil تنفي الاسم.'],
    ['order', 'Şurası yatak odası mı?', 'Is that the bedroom?', 'هل تلك غرفة النوم؟'],
    ['fix', 'Bu ne mi?', 'Bu ne?', 'Ne is already a question word.', '‏ne أداة سؤال بنفسها.'],
    ['tr', 'Is this new?', 'هل هذا جديد؟', 'Bu yeni mi?'],
    ['build', 'burası / kütüphane / (soru)', 'Burası kütüphane mi?', 'Make a yes/no question.', 'كوّن سؤالًا بنعم أو لا.']
  ]
}],
lessons: [
{
  id: 'a1-1a', pages: '12–15', min: 40,
  goals: [['Greet people and say goodbye', 'التحية والوداع'], ['Say your name and where you are from', 'ذكر الاسم والبلد'], ['Choose between sen and siz', 'الاختيار بين sen و siz']],
  reading: {
    title: 'Yurtta ilk gün', en: 'First day at the dormitory', ar: 'اليوم الأول في السكن',
    p: [
      ['Yusuf yurtta. Kapıda bir kız var.', 'Yusuf is at the dormitory. There is a girl at the door.', 'يوسف في السكن. عند الباب فتاة.'],
      ['— Merhaba! Ben Selin. Hoş geldin!', '— Hello! I am Selin. Welcome!', '— مرحبًا! أنا سيلين. أهلًا بك!'],
      ['— Hoş bulduk! Benim adım Yusuf. Memnun oldum.', '— Thank you! My name is Yusuf. Nice to meet you.', '— أهلًا بكِ! اسمي يوسف. تشرفت بمعرفتك.'],
      ['— Ben de memnun oldum. Nerelisin Yusuf?', '— Nice to meet you too. Where are you from, Yusuf?', '— وأنا أيضًا. من أين أنت يا يوسف؟'],
      ['— Ürdünlüyüm. Sen Türk müsün?', '— I am from Jordan. Are you Turkish?', '— أنا من الأردن. هل أنتِ تركية؟'],
      ['— Evet, Türküm. Bu da Mei. Mei Çinli, mühendis.', '— Yes, I am Turkish. And this is Mei. Mei is Chinese, she is an engineer.', '— نعم، أنا تركية. وهذه مي. مي صينية، وهي مهندسة.'],
      ['— Merhaba Yusuf! Nasılsın? — İyiyim, teşekkür ederim.', '— Hello Yusuf! How are you? — I am fine, thank you.', '— مرحبًا يا يوسف! كيف حالك؟ — بخير، شكرًا.'],
      ['— Tamam, akşam görüşürüz. İyi günler!', '— OK, see you this evening. Have a good day!', '— حسنًا، نلتقي مساءً. يومًا سعيدًا!']
    ],
    notes: [['Memnun oldum', 'Said when you meet someone for the first time. The reply is Ben de memnun oldum.', 'تُقال عند التعارف لأول مرة، والرد Ben de memnun oldum.'], ['Bu da …', '“And this is …”. Da adds one more person or thing.', '«وهذا …». تضيف da شخصًا أو شيئًا آخر.']],
    q: [
      ['mc', 'Yusuf nereli?', ['Türkiyeli', 'Ürdünlü', 'Çinli'], 1, 'He says “Ürdünlüyüm”.', 'يقول «Ürdünlüyüm».'],
      ['mc', 'Mei ne iş yapıyor?', ['Öğretmen', 'Doktor', 'Mühendis'], 2, 'Selin says “Mei Çinli, mühendis”.', 'تقول سيلين: «Mei Çinli, mühendis».'],
      ['tf', 'Selin Türk.', true, 'She says “Evet, Türküm”.', 'تقول «Evet, Türküm».'],
      ['tf', 'Yusuf ve Selin eski arkadaş.', false, 'They meet for the first time.', 'يلتقيان لأول مرة.']
    ]
  },
  listening: {
    title: 'Kursta tanışma', en: 'Meeting at the course', ar: 'تعارف في الدورة',
    prep: ['Hoş geldin.', 'öğretmen'],
    lines: [['Kadın', 'İyi günler, hoş geldiniz. Ben Zeynep. Türkçe öğretmeniyim.', 'Good day, welcome. I am Zeynep. I am the Turkish teacher.', 'نهاركم سعيد، أهلًا بكم. أنا زينب، معلمة التركية.'], ['Erkek', 'Hoş bulduk. Benim adım Tomás. İspanyolum.', 'Thank you. My name is Tomás. I am Spanish.', 'أهلًا بك. اسمي توماس. أنا إسباني.'], ['Kadın', 'Memnun oldum Tomás. Nasılsınız?', 'Nice to meet you, Tomás. How are you?', 'تشرفت يا توماس. كيف حالك؟'], ['Erkek', 'Teşekkür ederim, iyiyim. Siz nasılsınız?', 'Thank you, I am fine. How are you?', 'شكرًا، بخير. كيف حالك أنت؟'], ['Kadın', 'Ben de iyiyim. Ders saat onda. Görüşmek üzere!', 'I am fine too. The lesson is at ten. See you!', 'أنا بخير أيضًا. الدرس في العاشرة. إلى اللقاء!']],
    q: [['mc', 'Zeynep kim?', ['Öğrenci', 'Öğretmen', 'Doktor'], 1, 'She says “Türkçe öğretmeniyim”.', 'تقول «Türkçe öğretmeniyim».'], ['mc', 'Tomás nereli?', ['İtalyan', 'Fransız', 'İspanyol'], 2, 'He says “İspanyolum”.', 'يقول «İspanyolum».'], ['mc', 'Ders saat kaçta?', ['Dokuzda', 'Onda', 'On birde'], 1, 'She says “saat onda”.', 'تقول «saat onda».'], ['tf', 'Burada “siz” var, “sen” yok.', true, 'Both say “nasılsınız”.', 'كلاهما يقول «nasılsınız».']]
  },
  speaking: {
    scene: ['You are at a friend’s party in Kadıköy. You meet Deniz.', 'أنت في حفلة صديق في كاديكوي وتتعرف على دنيز.'],
    dialog: [['Deniz', 'Merhaba! Ben Deniz. Senin adın ne?'], ['Sen', 'Merhaba! Benim adım …', 'Say hello and give your name.', 'سلّم واذكر اسمك.'], ['Deniz', 'Memnun oldum. Nerelisin?'], ['Sen', 'Ben de memnun oldum. …liyim.', 'Reply and say where you are from.', 'ردّ واذكر بلدك.'], ['Deniz', 'Çok güzel! Nasılsın, İstanbul nasıl?'], ['Sen', 'İyiyim, teşekkürler. İstanbul çok güzel!', 'Say how you are and what you think of the city.', 'قل كيف حالك ورأيك في المدينة.'], ['Deniz', 'Harika. Görüşürüz!'], ['Sen', 'Görüşürüz, hoşça kal!', 'Say goodbye.', 'ودّعه.']],
    phrases: [['Ne haber?', 'What’s up?', 'ما الأخبار؟'], ['İyilik, senden?', 'All good, and you?', 'بخير، وأنت؟'], ['Kendine iyi bak.', 'Take care.', 'اعتنِ بنفسك.']],
    prompts: [['Introduce yourself in four sentences.', 'عرّف بنفسك في أربع جمل.'], ['Introduce a friend: name, country, job.', 'عرّف بصديق: الاسم والبلد والعمل.']]
  },
  writing: {
    task: ['Write a short message to your new class group. Give your name, country and job, and greet everyone.', 'اكتب رسالة قصيرة لمجموعة صفك الجديدة: اسمك وبلدك وعملك مع تحية للجميع.'], words: '10–25',
    model: 'Herkese merhaba! Benim adım Yusuf. Ben Ürdünlüyüm. Öğrenciyim. Şimdi İstanbul’dayım. Memnun oldum. Görüşmek üzere!',
    phrases: [['Herkese merhaba!', 'Hello everyone!', 'مرحبًا بالجميع!'], ['Ben …liyim.', 'I am from …', 'أنا من …']],
    check: [['I greeted the group.', 'حييت المجموعة.'], ['My name, country and job are there.', 'ذكرت اسمي وبلدي وعملي.'], ['My personal endings follow vowel harmony (-yim, -yım, -yum, -yüm).', 'لواحق الشخص تتبع توافق الحركات.'], ['Names start with a capital letter.', 'الأسماء تبدأ بحرف كبير.']]
  }
},
{
  id: 'a1-1b', pages: '16–18', min: 35,
  goals: [['Read any Turkish word aloud', 'قراءة أي كلمة تركية'], ['Name days, months and seasons', 'أسماء الأيام والشهور والفصول'], ['Spell your name', 'تهجئة اسمك']],
  reading: {
    title: 'Mei’nin takvimi', en: 'Mei’s calendar', ar: 'تقويم مي',
    p: [
      ['Merhaba, ben Mei. Bu benim takvimim.', 'Hello, I am Mei. This is my calendar.', 'مرحبًا، أنا مي. هذا تقويمي.'],
      ['Pazartesi, çarşamba ve cuma Türkçe dersi var. Salı ve perşembe iş var.', 'There is a Turkish lesson on Monday, Wednesday and Friday. There is work on Tuesday and Thursday.', 'يوجد درس تركية يوم الاثنين والأربعاء والجمعة، ويوجد عمل يوم الثلاثاء والخميس.'],
      ['Cumartesi günü çarşı çok kalabalık. Pazar günü park çok güzel.', 'The bazaar is very crowded on Saturday. The park is lovely on Sunday.', 'السوق مزدحم جدًا يوم السبت، والحديقة جميلة جدًا يوم الأحد.'],
      ['Şimdi nisan. Nisan ilkbahar ayı. İstanbul’da laleler var: kırmızı, sarı, mor, beyaz!', 'Now it is April. April is a spring month. There are tulips in İstanbul: red, yellow, purple, white!', 'نحن الآن في أبريل، وهو من شهور الربيع. في إسطنبول أزهار توليب: حمراء وصفراء وبنفسجية وبيضاء!'],
      ['Benim doğum günüm 12 Ağustos. Ağustos çok sıcak.', 'My birthday is 12 August. August is very hot.', 'عيد ميلادي 12 أغسطس. أغسطس حار جدًا.']
    ],
    notes: [['cumartesi günü', '“On Saturday”. Use günü after the day name.', '«يوم السبت». نضع günü بعد اسم اليوم.'], ['12 Ağustos', 'In dates the day comes first, without “of”.', 'في التاريخ يأتي اليوم أولًا دون كلمة إضافية.']],
    q: [['mc', 'Çarşamba günü ne var?', ['İş', 'Türkçe dersi', 'Sınav'], 1, 'The lessons are on Monday, Wednesday and Friday.', 'الدروس الاثنين والأربعاء والجمعة.'], ['mc', 'Nisan hangi mevsimde?', ['Kış', 'İlkbahar', 'Yaz'], 1, '“Nisan ilkbahar ayı.”', '«Nisan ilkbahar ayı.»'], ['mc', 'Mei’nin doğum günü ne zaman?', ['12 Nisan', '2 Ağustos', '12 Ağustos'], 2, 'She writes “12 Ağustos”.', 'تكتب «12 Ağustos».'], ['tf', 'Cumartesi günü çarşı boş.', false, 'It is very crowded.', 'السوق مزدحم جدًا.']]
  },
  listening: {
    title: 'Adınızı kodlar mısınız?', en: 'Could you spell your name?', ar: 'هل تتهجى اسمك؟',
    prep: ['numara', 'Lütfen.', 'Tamam.'],
    lines: [['Erkek', 'Adınız ne?', 'What is your name?', 'ما اسمك؟'], ['Kadın', 'Benim adım Işıl.', 'My name is Işıl.', 'اسمي إشيل.'], ['Erkek', 'Kodlar mısınız, lütfen?', 'Could you spell it, please?', 'هل يمكنك تهجئته من فضلك؟'], ['Kadın', 'I, Ş, I, L. Işıl.', 'I, Ş, I, L. Işıl.', 'I, Ş, I, L. Işıl.'], ['Erkek', 'Teşekkürler. Kurs perşembe günü. Numaranız on dört.', 'Thank you. The course is on Thursday. Your number is fourteen.', 'شكرًا. الدورة يوم الخميس، ورقمك أربعة عشر.'], ['Kadın', 'Tamam, perşembe görüşürüz.', 'OK, see you on Thursday.', 'حسنًا، نلتقي الخميس.']],
    q: [['mc', 'Kadının adı ne?', ['İşil', 'Işıl', 'Aşıl'], 1, 'I – Ş – I – L, without dots.', 'I – Ş – I – L بدون نقاط.'], ['mc', 'Kurs hangi gün?', ['Salı', 'Çarşamba', 'Perşembe'], 2, 'He says “perşembe günü”.', 'يقول «perşembe günü».'], ['mc', 'Numara kaç?', ['14', '4', '40'], 0, 'On dört is 14.', '‏on dört تعني 14.']]
  },
  speaking: {
    scene: ['You are at a university office. The clerk needs your details.', 'أنت في مكتب الجامعة والموظف يحتاج إلى بياناتك.'],
    dialog: [['Memur', 'İyi günler. Adınız ne?'], ['Sen', 'İyi günler. Benim adım …', 'Give your name.', 'اذكر اسمك.'], ['Memur', 'Kodlar mısınız?'], ['Sen', '(Harf harf söyle.)', 'Spell your name letter by letter.', 'تهجَّ اسمك حرفًا حرفًا.'], ['Memur', 'Doğum gününüz ne zaman?'], ['Sen', '… (gün) … (ay)', 'Say the day and the month.', 'اذكر اليوم والشهر.'], ['Memur', 'Tamam, teşekkürler.'], ['Sen', 'Rica ederim. İyi günler!', 'End politely.', 'اختم بأدب.']],
    phrases: [['Kodlar mısınız?', 'Could you spell it?', 'هل يمكنك تهجئته؟'], ['Bir daha, lütfen.', 'Once more, please.', 'مرة أخرى من فضلك.'], ['Yavaş, lütfen.', 'Slowly, please.', 'ببطء من فضلك.']],
    prompts: [['Say the days of the week, then backwards.', 'قل أيام الأسبوع ثم بالعكس.'], ['Say which months are hot and cold in your country.', 'قل أي الشهور حار وأيها بارد في بلدك.']]
  },
  writing: {
    task: ['Write your week: what is there on each day? Use “… günü … var”.', 'اكتب أسبوعك: ماذا يوجد في كل يوم؟ استخدم «… günü … var».'], words: '20–35',
    model: 'Pazartesi günü Türkçe dersi var. Salı günü iş var. Çarşamba günü sinema var. Cuma günü sınav var. Pazar günü tatil!',
    phrases: [['… günü … var.', 'There is … on …', 'يوجد … يوم …'], ['… günü boşum.', 'I am free on …', 'أنا متفرغ يوم …']],
    check: [['I used at least five days.', 'استخدمت خمسة أيام على الأقل.'], ['I wrote ı, i, ş, ç and ü correctly.', 'كتبت ı, i, ş, ç, ü بشكل صحيح.'], ['Each sentence ends with var or yok.', 'كل جملة تنتهي بـ var أو yok.']]
  }
},
{
  id: 'a1-1c', pages: '19–23', min: 45,
  goals: [['Ask what and who something is', 'السؤال عن الأشياء والأشخاص'], ['Name rooms, objects and colours', 'أسماء الغرف والأشياء والألوان'], ['Ask and answer yes/no questions', 'السؤال والجواب بنعم أو لا']],
  reading: {
    title: 'Burası bizim ev', en: 'This is our home', ar: 'هذا بيتنا',
    p: [
      ['Selin: Yusuf, hoş geldin! Burası bizim ev.', 'Selin: Yusuf, welcome! This is our home.', 'سيلين: أهلًا يا يوسف! هذا بيتنا.'],
      ['Yusuf: Hoş bulduk! Burası salon mu?', 'Yusuf: Thank you! Is this the living room?', 'يوسف: أهلًا بك! هل هذه الصالة؟'],
      ['Selin: Evet, salon. Şurası mutfak, orası balkon.', 'Selin: Yes, the living room. That is the kitchen, and over there is the balcony.', 'سيلين: نعم، الصالة. ذاك المطبخ، وهناك الشرفة.'],
      ['Yusuf: Bu halı çok güzel! Kırmızı ve lacivert.', 'Yusuf: This carpet is very beautiful! Red and navy blue.', 'يوسف: هذه السجادة جميلة جدًا! حمراء وكحلية.'],
      ['Selin: Teşekkürler, eski bir halı. Şunlar da benim kitaplar.', 'Selin: Thanks, it is an old carpet. And those are my books.', 'سيلين: شكرًا، إنها سجادة قديمة. وتلك كتبي.'],
      ['Yusuf: Bunlar roman mı? Selin: Hayır, roman değil. Sözlük!', 'Yusuf: Are these novels? Selin: No, not novels. Dictionaries!', 'يوسف: هل هذه روايات؟ سيلين: لا، ليست روايات. قواميس!'],
      ['Yusuf: Şu kim? Selin: Şu mu? O Pamuk. Bizim kedi!', 'Yusuf: Who is that? Selin: That one? That is Pamuk. Our cat!', 'يوسف: من ذاك؟ سيلين: ذاك؟ إنه باموك، قطتنا!']
    ],
    notes: [['bizim ev', '“Our home”. In everyday speech the noun often stays without an ending here.', '«بيتنا». في الكلام اليومي يبقى الاسم غالبًا دون لاحقة هنا.'], ['Pamuk', 'It means “cotton” and is a common name for a white cat.', 'تعني «قطن» وهو اسم شائع لقطة بيضاء.']],
    q: [['mc', 'Şurası neresi?', ['Salon', 'Mutfak', 'Balkon'], 1, '“Şurası mutfak.”', '«Şurası mutfak.»'], ['mc', 'Halı ne renk?', ['Kırmızı ve lacivert', 'Mavi ve sarı', 'Kırmızı ve yeşil'], 0, 'Yusuf says “Kırmızı ve lacivert”.', 'يقول يوسف «Kırmızı ve lacivert».'], ['tf', 'Kitaplar roman.', false, 'They are dictionaries.', 'إنها قواميس.'], ['mc', 'Pamuk kim?', ['Bir çocuk', 'Bir komşu', 'Bir kedi'], 2, '“Bizim kedi!”', '«Bizim kedi!»'], ['tf', 'Halı yeni.', false, 'Selin says it is old.', 'تقول سيلين إنها قديمة.']]
  },
  listening: {
    title: 'Mısır Çarşısı’nda', en: 'At the Spice Bazaar', ar: 'في السوق المصري',
    prep: ['çarşı', 'turist', 'fındık'],
    lines: [['Kadın', 'Affedersiniz, burası neresi?', 'Excuse me, what place is this?', 'عفوًا، ما هذا المكان؟'], ['Erkek', 'Burası Mısır Çarşısı.', 'This is the Spice Bazaar.', 'هذا السوق المصري.'], ['Kadın', 'Çok kalabalık! Bunlar turist mi?', 'It is very crowded! Are these tourists?', 'مزدحم جدًا! هل هؤلاء سياح؟'], ['Erkek', 'Evet, çok turist var.', 'Yes, there are many tourists.', 'نعم، هناك سياح كثيرون.'], ['Kadın', 'Şu ne? Fındık mı?', 'What is that? Hazelnuts?', 'ما ذاك؟ بندق؟'], ['Erkek', 'Hayır, fındık değil. Ceviz. Buyurun!', 'No, not hazelnuts. Walnuts. Here you are!', 'لا، ليس بندقًا. جوز. تفضلي!'], ['Kadın', 'Teşekkürler, çok güzel!', 'Thanks, very nice!', 'شكرًا، لذيذ جدًا!']],
    q: [['mc', 'Onlar nerede?', ['Markette', 'Mısır Çarşısı’nda', 'Müzede'], 1, '“Burası Mısır Çarşısı.”', '«Burası Mısır Çarşısı.»'], ['mc', 'Şu ne?', ['Fındık', 'Üzüm', 'Ceviz'], 2, 'He says “Ceviz”.', 'يقول «Ceviz».'], ['tf', 'Çarşı çok kalabalık.', true, 'The woman says so.', 'تقول المرأة ذلك.']]
  },
  speaking: {
    scene: ['Show a new friend around your home on a video call.', 'عرّف صديقًا جديدًا على بيتك في مكالمة فيديو.'],
    dialog: [['Mei', 'Merhaba! Burası senin evin mi?'], ['Sen', 'Evet, burası benim evim. Hoş geldin!', 'Confirm and welcome her.', 'أكّد ورحّب بها.'], ['Mei', 'Şurası neresi?'], ['Sen', 'Şurası …', 'Name a room.', 'اذكر اسم غرفة.'], ['Mei', 'Şu ne? Yeni mi?'], ['Sen', 'O bir … Evet, yeni. / Hayır, yeni değil.', 'Name an object and say if it is new.', 'اذكر شيئًا وقل إن كان جديدًا.'], ['Mei', 'Ne renk?'], ['Sen', '… (renk). Çok güzel, değil mi?', 'Say the colour.', 'اذكر اللون.']],
    phrases: [['… , değil mi?', '… , isn’t it?', '… أليس كذلك؟'], ['… Türkçe ne demek?', 'What is … in Turkish?', 'ماذا تعني … بالتركية؟'], ['Buyurun.', 'Here you are. / Come in.', 'تفضل.']],
    prompts: [['Point to ten things around you and say Bu …', 'أشر إلى عشرة أشياء حولك وقل Bu …'], ['Ask yes/no questions until you guess an object.', 'اطرح أسئلة بنعم أو لا حتى تخمّن شيئًا.']]
  },
  writing: {
    task: ['Describe your home or room. What is it? What is there? What colours?', 'صف بيتك أو غرفتك: ما المكان؟ ماذا يوجد فيه؟ ما الألوان؟'], words: '20–35',
    model: 'Burası benim odam. Oda küçük ama güzel. Bu masa kahverengi. Şu sandalye mavi. Bunlar benim kitaplar. Burası büyük değil, ama çok temiz!',
    phrases: [['Burası …', 'This (place) is …', 'هذا (المكان) …'], ['… ama …', '… but …', '… لكن …']],
    check: [['I used bu, şu or o correctly.', 'استخدمت bu أو şu أو o بشكل صحيح.'], ['I used burası or şurası for places.', 'استخدمت burası أو şurası للأماكن.'], ['There are at least two colours.', 'ذكرت لونين على الأقل.'], ['I used değil once.', 'استخدمت değil مرة.']]
  }
}]
});
