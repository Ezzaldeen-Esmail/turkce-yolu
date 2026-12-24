/* A1 · 1C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a1-1c', {
min: 140, sittings: 5,
can: [
  ['Ask what something is, who somebody is and what a place is', 'أن تسأل عن شيء أو شخص أو مكان'],
  ['Point with bu, şu and o', 'أن تشير باستخدام bu و şu و o'],
  ['Ask yes/no questions and answer them, also with “no”', 'أن تسأل أسئلة بنعم أو لا وتجيب عنها، وأن تنفي'],
  ['Talk about more than one thing', 'أن تتحدث عن أكثر من شيء'],
  ['Learn a new word from a Turkish person: “Bu ne?”', 'أن تتعلم كلمة جديدة من شخص تركي بسؤال ‏«Bu ne?»']
],
warm: [
  ['a1-harmony', ['suf', 'gül → gül___', 'ler', ['lar', 'ler'], 'gül: ü is a front vowel.', 'gül: ‏ü حركة أمامية.', { stem: 'gül', hint: ['From lesson 1B: is ü at the back or at the front?', 'من الدرس 1B: هل ü خلفية أم أمامية؟'] }]],
  ['a1-harmony', ['suf', 'Çay ___?', 'mı', ['mı', 'mi', 'mu', 'mü'], 'çay: a, so mı.', 'çay: حركة a إذن mı.', { stem: 'Çay', sep: true, hint: ['After a or ı comes …', 'بعد a أو ı تأتي …'] }]],
  ['a1-sen-siz', ['tr', 'My name is Lina.', 'اسمي لينا.', 'Benim adım Lina.|Adım Lina.']]
],
intro: {
  title: 'Bu ne?', en: 'What is this?', ar: 'ما هذا؟',
  scene: ['Lina is in the kitchen of her new flatmate, Elif. Everything is new, and she wants to learn the words.', 'لينا في مطبخ رفيقة سكنها الجديدة أليف. كل شيء جديد وهي تريد أن تتعلم الكلمات.'],
  lines: [
    ['Lina', 'Elif, bu ne?', 'Elif, what is this?', 'أليف، ما هذا؟'],
    ['Elif', 'O bir cezve. Türk kahvesi için.', 'That is a cezve. For Turkish coffee.', 'هذه ركوة، للقهوة التركية.'],
    ['Lina', 'Bunlar bardak mı?', 'Are these glasses?', 'هل هذه أكواب؟'],
    ['Elif', 'Hayır, bardak değil, fincan. Bardaklar orada.', 'No, not glasses, they are coffee cups. The glasses are over there.', 'لا، ليست أكوابًا بل فناجين. الأكواب هناك.'],
    ['Lina', 'Şurası neresi? Balkon mu?', 'What is that place? The balcony?', 'ما ذاك المكان؟ هل هو الشرفة؟'],
    ['Elif', 'Evet, küçük bir balkon.', 'Yes, a small balcony.', 'نعم، شرفة صغيرة.'],
    ['Lina', 'Aa, şu kim?', 'Oh, who is that?', 'آه، من ذاك؟'],
    ['Elif', 'O mu? O Mırnav. Bizim kedi!', 'That one? That is Mırnav. Our cat!', 'ذاك؟ إنه مرناف، قطنا!']
  ],
  notice: [
    ['a1-bu-su-o', ['mc', 'Lina holds something and says bu. Elif looks from the other side and says o. Why?', [['Bu is near the speaker, o is far from the speaker', 'bu قريب من المتكلم، و o بعيد عنه'], ['Bu is for women, o is for men', 'bu للنساء و o للرجال'], ['Bu is a question, o is an answer', 'bu للسؤال و o للجواب']], 0, 'The word depends on where you stand, not on the thing.', 'الكلمة تتعلق بمكانك أنت، لا بالشيء نفسه.', { plain: true, pr: 'تمسك لينا شيئًا وتقول bu، وتنظر أليف من الجهة الأخرى وتقول o. لماذا؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }]],
    ['a1-mi', ['mc', '— Bunlar bardak mı? — Hayır, bardak ___.', ['değil', 'yok', 'mı'], 0, '“Hayır, bardak değil, fincan.”', '«Hayır, bardak değil, fincan.»']],
    ['a1-bu-su-o', ['mc', 'Mırnav kim?', ['Bir kedi', 'Bir çocuk', 'Bir komşu'], 0, '“Bizim kedi!” People say kim for their own cat, as a joke.', '«Bizim kedi!» يقول الناس kim عن قطتهم مزاحًا.']]
  ]
},
rules: [
  {
    h: ['Bu, şu, o: how far is it?', 'bu و şu و o: كم يبعد الشيء؟'],
    p: [
      ['Bu is near you: you can touch it. Şu is a little further: you point at it and the other person looks. O is far away, or you both already know what you mean.', '‏bu للقريب منك: تستطيع لمسه. ‏şu للأبعد قليلًا: تشير إليه فينظر الآخر. ‏o للبعيد، أو لما تعرفانه كلاكما.'],
      ['Many languages have a masculine and a feminine “this”. Turkish has no gender: bu, şu, o work for everything. O also means he and she.', 'في العربية «هذا» و«هذه». التركية بلا مذكر ومؤنث: ‏bu و şu و o لكل شيء، و o تعني أيضًا «هو» و«هي».']
    ],
    table: { head: ['', 'near', 'further, you point', 'far, or known'], rows: [['one', 'bu', 'şu', 'o'], ['more than one', 'bunlar', 'şunlar', 'onlar'], ['a place', 'burası', 'şurası', 'orası']] },
    check: [['a1-bu-su-o', ['mc', 'You hold a cup in your hand and ask: …', ['Bu ne?', 'Şu ne?', 'O ne?'], 0, 'It is in your hand: bu.', 'إنه في يدك: ‏bu.', { pr: 'تمسك فنجانًا في يدك وتسأل: …', skill: 'far', no: { 'Şu ne?': ['For that you would have to point at it.', 'هذه لشيء تشير إليه.'], 'O ne?': ['That is for something far away.', 'هذه لشيء بعيد.'] } }]]]
  },
  {
    h: ['Ne, kim, neresi: which question?', 'ne و kim و neresi: أي سؤال؟'],
    p: [
      ['Ne? asks about things and animals. Kim? asks about people. Neresi? asks about places, together with burası, şurası, orası.', '‏Ne?‎ للأشياء والحيوانات، و Kim? للأشخاص، و Neresi? للأماكن مع burası و şurası و orası.'],
      ['The answer keeps the same order: Bu ne? Bu bir kitap. There is no word for “is”. Bir, “a”, may be left out: Bu kitap.', 'يحافظ الجواب على الترتيب نفسه: ‏Bu ne? Bu bir kitap.‎ ولا توجد كلمة بمعنى «يكون»، ويمكن حذف bir: ‏Bu kitap.']
    ],
    table: { head: ['Question', 'Answer', 'About'], rows: [['Bu ne?', 'Bu bir sözlük.', 'thing · شيء'], ['O kim?', 'O Selin.', 'person · شخص'], ['Burası neresi?', 'Burası kütüphane.', 'place · مكان']] },
    check: [['a1-bu-su-o', ['mc', '— ___ — Orası çarşı.', ['Orası neresi?', 'O kim?', 'O ne?'], 0, 'The answer is a place, and it begins with orası.', 'الجواب مكان ويبدأ بـ orası.', { skill: 'which', no: { 'O kim?': ['That asks for a person.', 'هذا يسأل عن شخص.'], 'O ne?': ['That asks for a thing. The answer orası names a place.', 'هذا يسأل عن شيء، والجواب orası يدل على مكان.'] } }]]]
  },
  {
    h: ['More than one: -lar, -ler', 'أكثر من واحد: ‎-lar و ‎-ler'],
    p: [
      ['Use the a/e pattern of lesson 1B: kitaplar, evler.', 'استخدم نمط a/e من الدرس 1B: ‏kitaplar, evler.'],
      ['When you name what something is, the noun often stays without -lar: Bunlar kitap. The ending is already on bunlar.', 'عندما تقول ما هو الشيء يبقى الاسم غالبًا دون ‎-lar: ‏Bunlar kitap.‎ فاللاحقة موجودة في bunlar.']
    ],
    parts: [
      [[['kalem', 's', 'pen', 'قلم'], ['ler', 'p', 'more than one', 'أكثر من واحد']], 'pens', 'أقلام'],
      [[['kapı', 's', 'door', 'باب'], ['lar', 'p', 'more than one', 'أكثر من واحد']], 'doors', 'أبواب'],
      [[['bu', 's', 'this', 'هذا'], ['n', 'n', 'linking letter', 'حرف وصل'], ['lar', 'p', 'more than one', 'أكثر من واحد']], 'these', 'هؤلاء / هذه']
    ],
    build: { ends: ['lar', 'ler'], words: [['masa', 'lar'], ['pencere', 'ler'], ['koltuk', 'lar'], ['ev', 'ler'], ['soru', 'lar'], ['köy', 'ler'], ['resim', 'ler'], ['bardak', 'lar'], ['saat', 'ler'], ['rol', 'ler']] },
    check: [['a1-plural', ['suf', 'defter → defter___', 'ler', ['lar', 'ler'], 'defter: the last vowel is e.', 'defter: آخر حركة e.', { stem: 'defter', skill: 'ae', hint: ['Last vowel?', 'ما آخر حركة؟'] }]]]
  },
  {
    h: ['No plural after a number', 'لا جمع بعد العدد'],
    p: [
      ['Say üç kitap, three book. The number already tells you how many. The same after çok (many), az (few), kaç (how many).', 'قل üç kitap «ثلاثة كتاب». العدد يكفي. وكذلك بعد çok (كثير) و az (قليل) و kaç (كم).'],
      ['This feels strange if your language counts “three books”. Turkish does this with every number.', 'في العربية نقول «ثلاثة كتب»، لكننا نقول «عشرون كتابًا» بالمفرد. التركية تفعل ذلك دائمًا.']
    ],
    pair: [['kalemler', 'pens: no number', 'أقلام: بلا عدد'], ['beş kalem', 'five pens: number, no -ler', 'خمسة أقلام: عدد بلا ‎-ler']],
    check: [['a1-plural', ['mc', 'dört ___', ['sandalye', 'sandalyeler', 'sandalyelar'], 0, 'After dört the noun stays singular.', 'بعد dört يبقى الاسم مفردًا.', { skill: 'number', no: { 'sandalyeler': ['Good vowel, but dört already says “more than one”.', 'الحركة صحيحة، لكن dört تدل على العدد.'], 'sandalyelar': ['No ending after a number, and after e it would be -ler.', 'لا لاحقة بعد العدد، وبعد e تكون ‎-ler.'] } }]]]
  },
  {
    h: ['Is it …? mı, mi, mu, mü', 'هل هو …؟ mı, mi, mu, mü'],
    p: [
      ['Put mı, mi, mu or mü after the word you ask about. It comes after the word, not at the start of the sentence.', 'ضع mı أو mi أو mu أو mü بعد الكلمة التي تسأل عنها. تشبه «هل» في العربية، لكنها تأتي بعد الكلمة لا في أول الجملة.'],
      ['Write it as a separate word, but say it together with the word before. The vowel follows that word.', 'تُكتب كلمة منفصلة لكنها تُنطق مع الكلمة التي قبلها، وحركتها تتبع تلك الكلمة.'],
      ['Do not use it with ne, kim, neresi or kaç. They are questions already.', 'لا تستخدمها مع ne و kim و neresi و kaç، فهي أدوات سؤال أصلًا.']
    ],
    build: { ends: ['mı', 'mi', 'mu', 'mü'], sep: true, words: [['Bu masa', 'mı'], ['Bu yeni', 'mi'], ['Burası salon', 'mu'], ['Bu yüzük', 'mü'], ['O doktor', 'mu'], ['Orası park', 'mı'], ['Şu defter', 'mi'], ['Burası köy', 'mü']] },
    check: [['a1-mi', ['suf', 'Burası banyo ___?', 'mu', ['mı', 'mi', 'mu', 'mü'], 'banyo: the last vowel is o.', 'banyo: آخر حركة o.', { stem: 'banyo', sep: true, skill: 'i4', hint: ['Look only at the word before the gap.', 'انظر فقط إلى الكلمة التي قبل الفراغ.'] }]]]
  },
  {
    h: ['No, it is not: değil', 'لا، ليس كذلك: değil'],
    p: [
      ['Değil comes after the word: Bu kitap değil. It works like “not”, but it stands at the end.', 'تأتي değil بعد الكلمة: ‏Bu kitap değil.‎ وهي مثل «ليس» لكنها في الآخر.'],
      ['A good answer has three parts: Hayır, kitap değil, defter. No, not a book, a notebook.', 'الجواب الجيد له ثلاثة أجزاء: ‏Hayır, kitap değil, defter.‎ لا، ليس كتابًا، بل دفتر.']
    ],
    table: { head: ['Question', 'Yes', 'No'], rows: [['Burası banka mı?', 'Evet, banka.', 'Hayır, banka değil.'], ['Bu yeni mi?', 'Evet, yeni.', 'Hayır, yeni değil.'], ['O öğretmen mi?', 'Evet, öğretmen.', 'Hayır, öğretmen değil.']] },
    check: [['a1-mi', ['mc', '— Bu çanta yeni mi? — Hayır, ___.', ['yeni değil', 'değil yeni', 'yeni yok'], 0, 'First the word, then değil.', 'الكلمة أولًا ثم değil.', { skill: 'not', no: { 'değil yeni': ['English and Arabic say “not new”. Turkish says it the other way round.', 'في العربية «ليست جديدة»، وفي التركية العكس.'], 'yeni yok': ['Yok means “there is none”. You will meet it in lesson 2A.', '‏yok تعني «لا يوجد» وستقابلها في الدرس 2A.'] } }]]]
  }
],
graded: [
  { h: ['1. Naming things', '1. تسمية الأشياء'], ex: [['Bu bir kitap.', 'This is a book.', 'هذا كتاب.'], ['Şu benim çanta.', 'That one is my bag.', 'تلك حقيبتي.'], ['O Selin, bu Mei.', 'That is Selin, this is Mei.', 'تلك سيلين وهذه مي.'], ['Burası mutfak.', 'This is the kitchen.', 'هذا المطبخ.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Bu kalem değil, cetvel.', 'This isn’t a pen, it’s a ruler.', 'هذا ليس قلمًا بل مسطرة.'], ['Burası otel değil.', 'This is not a hotel.', 'هذا ليس فندقًا.'], ['Bunlar pahalı değil.', 'These are not expensive.', 'هذه ليست غالية.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Bu ne?', 'What is this?', 'ما هذا؟'], ['Şunlar kim?', 'Who are those people?', 'من أولئك؟'], ['Burası eczane mi?', 'Is this a pharmacy?', 'هل هذه صيدلية؟'], ['Bu masa kahverengi mi, siyah mı?', 'Is this table brown or black?', 'هل هذه الطاولة بنية أم سوداء؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Affedersiniz, bu Türkçe ne demek?', 'Excuse me, what does this mean in Turkish?', 'عفوًا، ماذا يعني هذا بالتركية؟'], ['— O “anahtar”.', 'That is “anahtar”, a key.', 'ذلك «anahtar» أي مفتاح.'], ['— Anahtar mı?', 'Anahtar?', 'مفتاح؟'], ['— Evet, anahtar. Çok güzel!', 'Yes, anahtar. Very good!', 'نعم، مفتاح. ممتاز!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Burası büyük bir ev ama odalar küçük.', 'This is a big house, but the rooms are small.', 'هذا بيت كبير لكن الغرف صغيرة.'], ['Bu kırmızı çanta yeni mi, eski mi?', 'Is this red bag new or old?', 'هل هذه الحقيبة الحمراء جديدة أم قديمة؟'], ['Bunlar kitap değil, defter; kitaplar orada.', 'These aren’t books, they’re notebooks; the books are over there.', 'هذه ليست كتبًا بل دفاتر، والكتب هناك.']] }
],
later: ['Bu benim evim. (This is my home.) In everyday speech you also hear bizim ev, without an ending. The ending -im, “my”, comes in lesson 4A.', '‏Bu benim evim‎ (هذا بيتي). وفي الكلام اليومي تسمع أيضًا bizim ev دون لاحقة. اللاحقة ‎-im بمعنى «ـي» تأتي في الدرس 4A.', [['ev', 's', 'house', 'بيت'], ['im', 'o', 'my', 'ـي']]],
coreNote: ['Learn each word with its plural and one partner word.', 'تعلّم كل كلمة مع جمعها ومع كلمة ترافقها.'],
core: [
  { h: ['At home', 'في البيت'], w: [
    ['oda', [['odalar', 'rooms', 'غرف']], [['boş oda', 'an empty room', 'غرفة فارغة']]],
    ['kapı', [['kapılar', 'doors', 'أبواب']], [['kapı açık', 'the door is open', 'الباب مفتوح']]],
    ['masa', [['masalar', 'tables', 'طاولات']], [['yemek masası', 'a dining table', 'طاولة طعام']]],
    ['bardak', [['bardaklar', 'glasses', 'أكواب']], [['bir bardak su', 'a glass of water', 'كوب ماء']]]] },
  { h: ['In class', 'في الصف'], w: [
    ['kitap', [['kitaplar', 'books', 'كتب']], [['ders kitabı', 'a course book', 'كتاب مدرسي']]],
    ['soru', [['sorular', 'questions', 'أسئلة']], [['Bir soru var.', 'I have a question.', 'لدي سؤال.']]],
    ['cevap', [['cevaplar', 'answers', 'أجوبة']], [['doğru cevap', 'the right answer', 'الجواب الصحيح']]]] },
  { h: ['In the street', 'في الشارع'], w: [
    ['eczane', [['eczaneler', 'pharmacies', 'صيدليات']], [['nöbetçi eczane', 'the pharmacy open at night', 'صيدلية مناوبة']]],
    ['banka', [['bankalar', 'banks', 'بنوك']], [['banka kartı', 'a bank card', 'بطاقة بنكية']]],
    ['bilet', [['biletler', 'tickets', 'تذاكر']], [['iki bilet', 'two tickets', 'تذكرتان']]]] },
  { h: ['Describing', 'الوصف'], w: [
    ['büyük', [['büyük bir ev', 'a big house', 'بيت كبير']], [['küçük', 'the opposite: small', 'العكس: صغير']]],
    ['yeni', [['yeni bir telefon', 'a new phone', 'هاتف جديد']], [['eski', 'the opposite: old', 'العكس: قديم']]],
    ['temiz', [['temiz bir oda', 'a clean room', 'غرفة نظيفة']], [['kirli', 'the opposite: dirty', 'العكس: متسخ']]]] }
],
extra: [['evet / hayır', 'yes / no', 'نعم / لا'], ['bir', 'a, one', 'واحد / أداة تنكير'], ['değil', 'not', 'ليس'], ['küçük', 'small', 'صغير'], ['eski', 'old (things)', 'قديم'], ['için', 'for', 'من أجل'], ['orada', 'over there (lesson 2A)', 'هناك (الدرس 2A)'], ['bizim', 'our', 'لنا / ـنا'], ['ne renk?', 'what colour?', 'ما اللون؟'], ['Buyurun!', 'Here you are! / Come in!', 'تفضل!']],
sets: [
  { h: ['In class', 'في الصف'], from: 'bilgisayar', to: 'resim', tip: ['Look around you while you learn: touch the thing and say Bu bir …', 'انظر حولك وأنت تتعلم: المس الشيء وقل ‏Bu bir …'] },
  { h: ['Rooms', 'الغرف'], from: 'ev', to: 'merdiven', tip: ['For the second sitting. Walk through your home and say Burası …', 'للجلسة الثانية. تجوّل في بيتك وقل ‏Burası …'] },
  { h: ['Furniture and things', 'الأثاث والأشياء'], from: 'masa', to: 'yüzük', tip: ['For the third sitting.', 'للجلسة الثالثة.'] },
  { h: ['In the city', 'في المدينة'], from: 'kira', to: 'seyahat', tip: ['For the fourth sitting. In the street, name what you see.', 'للجلسة الرابعة. سمِّ ما تراه في الشارع.'] },
  { h: ['Colours and describing words', 'الألوان والصفات'], from: 'kırmızı', to: 'hiç', tip: ['Learn each colour with one thing: mavi deniz, sarı limon.', 'تعلّم كل لون مع شيء: ‏mavi deniz, sarı limon.'] },
  { h: ['More words from the book', 'كلمات أخرى من الكتاب'], from: 'hayal', to: 'düğün', opt: true, tip: ['Read them once. Many take -ler although the last vowel is a or o: haller, hayaller, roller.', 'اقرأها مرة واحدة. بعضها يأخذ ‎-ler مع أن آخر حركة a أو o: ‏haller, hayaller, roller.'] },
  { h: ['Classroom instructions', 'تعليمات الصف'], from: 'açmak', to: 'olmak', opt: true, tip: ['You only need to understand these when your teacher says them. Verbs begin in lesson 3A.', 'يكفي أن تفهمها عندما يقولها المعلم. تبدأ الأفعال في الدرس 3A.'] }
],
guided: [
  ['a1-bu-su-o', ['match', [['Bu ne?', 'Bu bir roman.'], ['O kim?', 'O Ayşe Hanım.'], ['Burası neresi?', 'Burası büro.'], ['Bu yeni mi?', 'Hayır, yeni değil.'], ['Ne renk?', 'Mavi.']], 'Match the question with the answer.', 'صل السؤال بالجواب.']],
  ['a1-bu-su-o', ['mc', 'You see a building far away. You ask: …', ['Orası neresi?', 'Burası neresi?', 'O kim?'], 0, 'A place, far away: orası.', 'مكان بعيد: ‏orası.', { pr: 'ترى مبنى بعيدًا فتسأل: …', skill: 'far', hint: [['Is it a thing, a person or a place?', 'هل هو شيء أم شخص أم مكان؟'], ['Is it near or far?', 'هل هو قريب أم بعيد؟']], no: { 'Burası neresi?': ['Burası is where you stand.', '‏burası هو المكان الذي تقف فيه.'], 'O kim?': ['That asks about a person.', 'هذا يسأل عن شخص.'] } }]],
  ['a1-plural', ['suf', 'bilet → bilet___', 'ler', ['lar', 'ler'], 'bilet: the last vowel is e.', 'bilet: آخر حركة e.', { stem: 'bilet', skill: 'ae', hint: ['Back vowel or front vowel?', 'حركة خلفية أم أمامية؟'], see: ['ev, evler', 'house, houses', 'بيت، بيوت'] }]],
  ['a1-plural', ['suf', 'banka → banka___', 'lar', ['lar', 'ler'], 'banka: the last vowel is a.', 'banka: آخر حركة a.', { stem: 'banka', skill: 'ae', hint: ['Back vowel or front vowel?', 'حركة خلفية أم أمامية؟'], see: ['masa, masalar', 'table, tables', 'طاولة، طاولات'] }]],
  ['a1-plural', ['mc', '— Kaç ___ var? — İki.', ['bilet', 'biletler', 'biletlar'], 0, 'After kaç the noun stays singular.', 'بعد kaç يبقى الاسم مفردًا.', { skill: 'number', hint: ['Kaç is about number. What happens after a number?', '‏kaç عن العدد. ماذا يحدث بعد العدد؟'], no: { 'biletler': ['After “how many” Turkish uses the singular.', 'في العربية أيضًا نقول «كم تذكرةً» بالمفرد.'] } }]],
  ['a1-mi', ['suf', 'Burası kütüphane ___?', 'mi', ['mı', 'mi', 'mu', 'mü'], 'kütüphane: the last vowel is e.', 'kütüphane: آخر حركة e.', { stem: 'kütüphane', sep: true, skill: 'i4', hint: ['A long word, but only the last vowel counts.', 'كلمة طويلة، لكن المهم آخر حركة فقط.'], see: ['Bu ev mi?', 'Is this a house?', 'هل هذا بيت؟'] }]],
  ['a1-mi', ['suf', 'Bu makas ___?', 'mı', ['mı', 'mi', 'mu', 'mü'], 'makas: the last vowel is a.', 'makas: آخر حركة a.', { stem: 'makas', sep: true, skill: 'i4', hint: ['Look at the word before the gap.', 'انظر إلى الكلمة التي قبل الفراغ.'], see: ['Bu masa mı?', 'Is this a table?', 'هل هذه طاولة؟'] }]],
  ['a1-mi', ['order', 'Hayır, burası otel değil.', 'No, this is not a hotel.', 'لا، هذا ليس فندقًا.', { hint: ['Değil comes at the very end.', 'تأتي değil في آخر الجملة.'] }]],
  ['a1-mi', ['mc', 'Bu ___?', ['ne', 'ne mi', 'mi ne'], 0, 'Ne is already a question.', '‏ne سؤال أصلًا.', { skill: 'double', ask: ['Complete the question', 'أكمل السؤال'], hint: ['Do you need two question words?', 'هل تحتاج إلى أداتي سؤال؟'] }]],
  ['a1-bu-su-o', ['order', 'Şu yeşil çanta ne kadar?', 'How much is that green bag?', 'بكم تلك الحقيبة الخضراء؟', { hint: ['The colour comes before the thing.', 'اللون يأتي قبل الشيء.'] }]]
],
practice: [
  ['a1-bu-su-o', ['fill', '— Şu ___? — O bir cami.', 'ne', 'question word', 'A thing or building: ne.', 'شيء أو مبنى: ‏ne.', { skill: 'which' }]],
  ['a1-bu-su-o', ['fill', '— O ___? — O Murat Bey.', 'kim', 'question word', 'A person: kim.', 'شخص: ‏kim.', { skill: 'which' }]],
  ['a1-bu-su-o', ['fill', '— ___ neresi? — Burası çarşı.', 'Burası', 'place word', 'The answer begins with burası, so the question does too.', 'يبدأ الجواب بـ burası وكذلك السؤال.', { skill: 'which' }]],
  ['a1-plural', ['do', 'Say it for more than one', 'قلها لأكثر من واحد', 'çocuk', 'çocuklar', 'çocuk: the last vowel is u.', 'çocuk: آخر حركة u.', { skill: 'ae' }]],
  ['a1-plural', ['do', 'Say it for more than one', 'قلها لأكثر من واحد', 'gün', 'günler', 'gün: ü is a front vowel.', 'gün: ‏ü حركة أمامية.', { skill: 'ae' }]],
  ['a1-mi', ['do', 'Turn it into a yes/no question', 'حوّلها إلى سؤال بنعم أو لا', 'Burası balkon.', 'Burası balkon mu?', 'balkon: the last vowel is o.', 'balkon: آخر حركة o.', { skill: 'i4' }]],
  ['a1-mi', ['do', 'Say that it is not', 'انفِ الجملة', 'Bu kapı açık.', 'Bu kapı açık değil.', 'değil comes last.', '‏değil في الآخر.', { skill: 'not' }]],
  ['a1-bu-su-o', ['tr', 'Who is that? (far away)', 'من ذلك؟ (بعيد)', 'O kim?', { skill: 'which' }]],
  ['a1-mi', ['tr', 'Is this a pharmacy?', 'هل هذه صيدلية؟', 'Burası eczane mi?|Burası bir eczane mi?', { skill: 'i4' }]],
  ['a1-plural', ['fix', 'Üç çantalar var.', 'Üç çanta var.', 'No plural after a number.', 'لا جمع بعد العدد.', { skill: 'number' }]],
  ['a1-mi', ['fix', 'Bu telefonmu?', 'Bu telefon mu?', 'mI is a separate word.', '‏mI كلمة منفصلة.', { skill: 'double' }]],
  ['a1-mi', ['build', 'bu / halı / eski / (soru)', 'Bu halı eski mi?', 'Ask if this carpet is old.', 'اسأل هل هذه السجادة قديمة.', { skill: 'i4' }]]
],
dictation: [['Bu ne?', 'What is this?', 'ما هذا؟'], ['Burası banka mı?', 'Is this a bank?', 'هل هذا بنك؟'], ['Hayır, bu kitap değil, defter.', 'No, this isn’t a book, it’s a notebook.', 'لا، هذا ليس كتابًا بل دفتر.']],
readMore: [
  ['mc', 'What happens in this text?', [['Selin shows Yusuf her home', 'تُري سيلين يوسف بيتها'], ['Yusuf rents a room', 'يستأجر يوسف غرفة'], ['Selin buys a carpet', 'تشتري سيلين سجادة']], 0, 'She names the rooms one by one.', 'تسمي الغرف واحدة بعد أخرى.', { plain: true, pr: 'ماذا يحدث في النص؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'What does lacivert mean? Look at the word next to it.', [['a colour', 'لون'], ['a room', 'غرفة'], ['an animal', 'حيوان']], 0, '“Kırmızı ve lacivert”: a word that stands next to a colour is probably a colour too.', '«Kırmızı ve lacivert»: كلمة بجانب لون هي على الأرجح لون.', { plain: true, pr: 'ماذا تعني lacivert؟ انظر إلى الكلمة المجاورة.', ask: ['Word in context', 'كلمة في سياقها'] }]
],
summary: { task: ['Close the text and write two sentences: what is this place, and who is Pamuk?', 'أغلق النص واكتب جملتين: ما هذا المكان؟ ومن باموك؟'], model: 'Burası bir ev. Pamuk bir kedi.' },
mission: {
  title: ['A tour of your room', 'جولة في غرفتك'],
  task: ['Take your phone and film or just imagine it: show your room to a Turkish friend and talk all the time.', 'خذ هاتفك وصوّر، أو تخيّل فقط: اعرض غرفتك على صديق تركي وتكلم طوال الوقت.'],
  steps: [['Say what place it is: Burası …', 'قل ما المكان: ‏Burası …'], ['Touch three things and name them with bu', 'المس ثلاثة أشياء وسمّها مع bu'], ['Point at two things and name them with şu', 'أشر إلى شيئين وسمّهما مع şu'], ['Say the colour of one thing, and say that another one is not new', 'اذكر لون شيء، وقل إن شيئًا آخر ليس جديدًا'], ['Ask your friend one question with mI', 'اسأل صديقك سؤالًا مع mI']],
  model: 'Merhaba! Burası benim oda. Bu bir masa, bu bilgisayar, bunlar benim kitaplar. Şu dolap, şu da halı. Halı kırmızı. Bilgisayar yeni değil. Güzel mi?'
},
aloud: ['Affedersiniz, bu ne?', 'Burası neresi?', 'Bunlar bardak mı?', 'Hayır, bardak değil, fincan.'],
auto: { min: 20, need: [['any', 3, 'bu|şu|o|bunlar|şunlar|onlar|burası|şurası|orası', 'bu, şu, o, burası …', '‏bu, şu, o, burası …'], ['any', 1, 'değil', 'değil', 'değil'], ['any', 1, 'kırmızı|mavi|sarı|yeşil|beyaz|siyah|gri|mor|pembe|turuncu|kahverengi|lacivert', 'colours', 'ألوان']] },
slips: [
  { who: 'ar', bad: 'Mı bu kitap?', good: 'Bu kitap mı?', why: ['mI comes after the word, not at the start.', '«هل» في أول الجملة العربية، أما mI فتأتي بعد الكلمة.'] },
  { who: 'ar', bad: 'Bu değil kitap.', good: 'Bu kitap değil.', why: ['Değil comes after the word.', '«ليس» قبل الكلمة في العربية، أما değil فبعدها.'] },
  { who: 'en', bad: 'Bu is bir masa.', good: 'Bu bir masa.', why: ['There is no word for “is”.', 'لا توجد كلمة بمعنى «يكون».'] },
  { who: 'all', bad: 'beş kitaplar', good: 'beş kitap', why: ['No plural after a number.', 'لا جمع بعد العدد.'] },
  { who: 'all', bad: 'Bu neresi?', good: 'Burası neresi?', why: ['For a place use burası.', 'للمكان نستخدم burası.'] },
  { who: 'all', bad: 'Bu ev mı?', good: 'Bu ev mi?', why: ['The last vowel is e, so mi.', 'آخر حركة e إذن mi.'] }
],
test: [
  ['a1-bu-su-o', ['mc', 'You point at a coat in a shop window. You ask: …', ['Şu ne kadar?', 'Bu kim?', 'Orası neresi?'], 0, 'You point at a thing: şu.', 'تشير إلى شيء: ‏şu.', { pr: 'تشير إلى معطف في واجهة متجر وتسأل: …', skill: 'far' }]],
  ['a1-bu-su-o', ['fill', '— Bunlar ___? — Bunlar benim arkadaşlar.', 'kim', 'question word', 'Friends are people: kim.', 'الأصدقاء أشخاص: ‏kim.', { skill: 'which' }]],
  ['a1-bu-su-o', ['fill', '— Şurası ___? — Şurası eczane.', 'neresi', 'question word', 'A place: neresi.', 'مكان: ‏neresi.', { skill: 'which' }]],
  ['a1-plural', ['suf', 'sözlük → sözlük___', 'ler', ['lar', 'ler'], 'sözlük: the last vowel is ü.', 'sözlük: آخر حركة ü.', { stem: 'sözlük', skill: 'ae' }]],
  ['a1-plural', ['do', 'Say it for more than one', 'قلها لأكثر من واحد', 'sokak', 'sokaklar', 'sokak: the last vowel is a.', 'sokak: آخر حركة a.', { skill: 'ae' }]],
  ['a1-plural', ['fix', 'Yedi günler', 'Yedi gün', 'No plural after a number.', 'لا جمع بعد العدد.', { skill: 'number' }]],
  ['a1-mi', ['suf', 'Bu otobüs ___?', 'mü', ['mı', 'mi', 'mu', 'mü'], 'otobüs: the last vowel is ü.', 'otobüs: آخر حركة ü.', { stem: 'otobüs', sep: true, skill: 'i4' }]],
  ['a1-mi', ['suf', 'O kadın avukat ___?', 'mı', ['mı', 'mi', 'mu', 'mü'], 'avukat: the last vowel is a.', 'avukat: آخر حركة a.', { stem: 'avukat', sep: true, skill: 'i4' }]],
  ['a1-mi', ['do', 'Turn it into a yes/no question', 'حوّلها إلى سؤال بنعم أو لا', 'Bu soru zor.', 'Bu soru zor mu?', 'zor: the vowel is o.', 'zor: الحركة o.', { skill: 'i4' }]],
  ['a1-mi', ['tr', 'No, this is not a museum, it is a mosque.', 'لا، هذا ليس متحفًا بل مسجد.', 'Hayır, burası müze değil, cami.|Hayır, burası müze değil, burası cami.|Hayır, bu müze değil, cami.', { skill: 'not' }]],
  ['a1-bu-su-o', ['tr', 'What are these?', 'ما هذه الأشياء؟', 'Bunlar ne?', { skill: 'which' }]],
  ['a1-mi', ['fix', 'O kim mi?', 'O kim?', 'Kim is already a question.', '‏kim سؤال أصلًا.', { skill: 'double' }]]
],
recall: [
  ['What is this?', 'ما هذا؟', 'Bu ne?'],
  ['What place is this?', 'ما هذا المكان؟', 'Burası neresi?'],
  ['Who is that over there?', 'من ذلك هناك؟', 'O kim?'],
  ['Is this a bank?', 'هل هذا بنك؟', 'Burası banka mı?'],
  ['No, it is not new.', 'لا، ليس جديدًا.', 'Hayır, yeni değil.'],
  ['five books', 'خمسة كتب', 'beş kitap'],
  ['these are pens', 'هذه أقلام', 'Bunlar kalem.'],
  ['What does this mean in Turkish?', 'ماذا يعني هذا بالتركية؟', 'Bu Türkçe ne demek?']
],
skills: { far: ['near or far', 'قريب أم بعيد'], which: ['ne, kim or neresi', '‏ne أم kim أم neresi'], ae: ['-lar or -ler', '‎-lar أم ‎-ler'], number: ['no plural after a number', 'لا جمع بعد العدد'], i4: ['the vowel of mI', 'حركة mI'], not: ['the place of değil', 'موضع değil'], double: ['one question word is enough', 'أداة سؤال واحدة تكفي'] }
});
