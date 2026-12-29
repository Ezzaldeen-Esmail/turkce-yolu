/* A2 · 1C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a2-1c', {
tag: 'a2-li-siz', min: 110, sittings: 5,
can: [['Describe how someone looks', 'أن تصف شكل شخص'], ['Say with or without: sugar, lift, furniture', 'أن تقول «بـ» أو «بدون»: سكر، مصعد، أثاث'], ['Understand an ad for a room', 'أن تفهم إعلانًا عن غرفة'], ['Write a short profile of yourself', 'أن تكتب تعريفًا قصيرًا بنفسك']],
warm: [
  ['a1-sen-siz', ['mc', 'Ben Halep___.', ['liyim', 'deyim', 'denim'], 0, 'With a city, -lI says where you are from.', 'مع المدينة، ‎-lI تعني من أين أنت.', { ask: ['Say where you are from', 'قل من أين أنت'] }]],
  ['a1-var-yok', ['tr', 'There is no lift in this building.', 'لا يوجد مصعد في هذه البناية.', 'Bu binada asansör yok.|Bu apartmanda asansör yok.']],
  ['a2-emir', ['fill', 'Ev arkadaşım temiz ol___.', 'sun', 'let him, let her', 'ol: o, so -sun.', 'ol: حركة o إذن ‎-sun.', { stem: 'ol' }]]
],
intro: {
  title: 'Hangi Deniz?', en: 'Which Deniz?', ar: 'أي دنيز؟',
  scene: ['Yusuf is waiting for Deniz at a café. They only know each other from the internet. He calls.', 'ينتظر يوسف دنيز في مقهى، ولا يعرف أحدهما الآخر إلا من الإنترنت. يتصل به.'],
  lines: [
    ['Yusuf', 'Deniz, ben kafedeyim. Seni nasıl bulayım?', 'Deniz, I’m at the café. How shall I find you?', 'دنيز، أنا في المقهى. كيف أجدك؟'],
    ['Deniz', 'Uzun boylu, gözlüklü ve sakallıyım.', 'I’m tall, with glasses and a beard.', 'أنا طويل القامة، بنظارة ولحية.'],
    ['Yusuf', 'Burada üç kişi sakallı!', 'Three people here have a beard!', 'هنا ثلاثة أشخاص بلحية!'],
    ['Deniz', 'Mavi tişörtlüyüm. Masamda şekersiz bir kahve var.', 'I’m wearing a blue T-shirt. There’s a coffee without sugar on my table.', 'ألبس قميصًا أزرق، وعلى طاولتي قهوة بدون سكر.'],
    ['Yusuf', 'Kahve sütlü mü, sütsüz mü?', 'Is the coffee with or without milk?', 'هل القهوة بالحليب أم بدونه؟'],
    ['Deniz', 'Yusuf, arkana bak. İki kişilik masadayım!', 'Yusuf, look behind you. I’m at the table for two!', 'يوسف، انظر خلفك. أنا على الطاولة المخصصة لشخصين!']
  ],
  notice: [
    ['mc', 'şekersiz, sütlü: which one means “without”?', [['-siz', '-siz'], ['-lü', '-lü'], ['both', 'كلاهما']], 0, 'şeker-siz: without sugar.', '‏şeker-siz: بدون سكر.', { plain: true, pr: '‏şekersiz, sütlü: أي لاحقة تعني «بدون»؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Deniz nerede oturuyor?', ['İki kişilik masada', 'Kafenin önünde', 'Evde'], 0, '“İki kişilik masadayım!”', '«İki kişilik masadayım!»']
  ]
},
rules: [
  { h: ['With: -lI', 'بـ / ذو: ‎-lI'],
    p: [['Add -lı / -li / -lu / -lü to a noun and you get a describing word: süt → sütlü, with milk; gözlük → gözlüklü, with glasses. It stands before the noun, like every adjective: sütlü kahve.', 'أضف ‎-lı / -li / -lu / -lü إلى اسم فتحصل على صفة: ‏süt ← sütlü بالحليب؛ ‏gözlük ← gözlüklü بنظارة. وتأتي قبل الاسم مثل كل صفة: ‏sütlü kahve.'], ['It can also mean a lot of it: tuzlu çorba is salty soup. With a colour it is clothes: kırmızılı kız, the girl in red.', 'وقد تعني الكثرة: ‏tuzlu çorba حساء مالح. ومع اللون تعني الملابس: ‏kırmızılı kız الفتاة ذات الثوب الأحمر.']],
    build: { ends: ['lı', 'li', 'lu', 'lü'], words: [['şeker', 'li'], ['süt', 'lü'], ['tuz', 'lu'], ['limon', 'lu'], ['balkon', 'lu'], ['asansör', 'lü'], ['bıyık', 'lı'], ['eşya', 'lı']] },
    check: [['suf', 'Bulut___ bir gün.', 'lu', ['lu', 'lü', 'lı', 'suz'], 'bulut: u, so -lu: with clouds.', 'bulut: حركة u إذن ‎-lu: فيه غيوم.', { stem: 'bulut', skill: 'li', hint: ['The sky is full of clouds. With or without?', 'السماء مليئة بالغيوم. «بـ» أم «بدون»؟'], no: { 'suz': ['That is a clear day.', 'هذا يوم صافٍ.'] } }]] },
  { h: ['Without: -sIz', 'بدون: ‎-sIz'],
    p: [['-sız / -siz / -suz / -süz is the opposite: şekersiz çay, tea without sugar; asansörsüz bina, a building without a lift. No extra word for “without” is needed.', '‎-sız / -siz / -suz / -süz هي العكس: ‏şekersiz çay شاي بدون سكر؛ ‏asansörsüz bina بناية بلا مصعد. ولا حاجة إلى كلمة أخرى لـ «بدون».'], ['With people: bensiz, without me; sensiz, without you. As an adverb: Gözlüksüz okuyorum, I read without glasses.', 'مع الأشخاص: ‏bensiz بدوني، ‏sensiz بدونك. وكظرف: ‏Gözlüksüz okuyorum‎ أقرأ بدون نظارة.']],
    build: { ends: ['sız', 'siz', 'suz', 'süz'], words: [['şeker', 'siz'], ['süt', 'süz'], ['tuz', 'suz'], ['para', 'sız'], ['ev', 'siz'], ['telefon', 'suz'], ['gözlük', 'süz']] },
    check: [['mc', 'No sugar for you. You order: Bir çay, ___ lütfen.', ['şekersiz', 'şekerli', 'şeker değil'], 0, 'Without: -siz.', 'بدون: ‎-siz.', { pr: 'لا تريد سكرًا وتطلب: ‏Bir çay, ___ lütfen.', skill: 'siz', no: { 'şekerli': ['You will get a sweet tea.', 'ستحصل على شاي محلّى.'], 'şeker değil': ['That says “it is not sugar”.', 'هذه تعني «ليس سكرًا».'] } }]] },
  { h: ['Describing a person', 'وصف شخص'],
    p: [['Three words in this order: which + part + -lI. uzun boylu, tall; siyah saçlı, black-haired; mavi gözlü, blue-eyed. Then the noun: uzun boylu bir kız.', 'ثلاثة عناصر بهذا الترتيب: الصفة + العضو + ‎-lI: ‏uzun boylu طويل القامة؛ ‏siyah saçlı أسود الشعر؛ ‏mavi gözlü أزرق العينين. ثم الاسم: ‏uzun boylu bir kız.'], ['Or as a sentence: Emre uzun boylu. Yes or no: Gözlüklü mü? Not blue-eyed: mavi gözlü değil. Notice boy: a person is uzun boylu, a road is uzun.', 'أو كجملة: ‏Emre uzun boylu.‎ والسؤال: ‏Gözlüklü mü?‎ والنفي: ‏mavi gözlü değil.‎ لاحظ boy: الشخص uzun boylu أما الطريق فـ uzun.']],
    parts: [[[['kısa', 's', 'short', 'قصير'], ['saç', 's', 'hair', 'شعر'], ['lı', 'n', 'with', 'ذو']], 'with short hair', 'قصير الشعر']],
    check: [['mc', 'My sister has curly hair: Kardeşim ___.', ['kıvırcık saçlı', 'kıvırcık saç', 'saçlı kıvırcık'], 0, 'which + part + -lı.', 'الصفة + العضو + ‎-lı.', { pr: 'أختي مجعدة الشعر: ‏Kardeşim ___.', skill: 'look', no: { 'kıvırcık saç': ['That says your sister IS curly hair.', 'هذه تقول إن أختك هي الشعر نفسه.'], 'saçlı kıvırcık': ['First which hair, then hair.', 'أولًا نوع الشعر ثم الشعر.'] } }]] },
  { h: ['-lIk makes a new noun', '‎-lIk تصنع اسمًا جديدًا'],
    p: [['A quality: güzel → güzellik, beauty; arkadaş → arkadaşlık, friendship. A profession: öğretmen → öğretmenlik. A holder: tuz → tuzluk, salt shaker; kitap → kitaplık, bookcase.', 'صفة مجردة: ‏güzel ← güzellik جمال؛ ‏arkadaş ← arkadaşlık صداقة. مهنة: ‏öğretmen ← öğretmenlik.‎ وعاء أو مكان: ‏tuz ← tuzluk مملحة؛ ‏kitap ← kitaplık خزانة كتب.'], ['Be careful with one letter: tuzlu is salty, tuzluk holds the salt. Before a vowel k softens: gözlük, gözlüğüm.', 'انتبه لحرف واحد: ‏tuzlu مالح، و tuzluk مملحة. وقبل حركة تلين k: ‏gözlük, gözlüğüm.']],
    check: [['a2-lik', ['mc', 'Çorba tuzsuz. ___ nerede?', ['Tuzluk', 'Tuzlu', 'Tuzsuz'], 0, 'The thing that holds the salt.', 'الشيء الذي فيه الملح.', { skill: 'lik', no: { 'Tuzlu': ['Salty what? A describing word cannot stand alone here.', 'مالح ماذا؟ الصفة لا تكفي وحدها هنا.'], 'Tuzsuz': ['That means “without salt”. You want the thing that holds it.', 'هذه تعني «بلا ملح»، وأنت تريد الشيء الذي فيه الملح.'] } }]]] },
  { h: ['-lIk: for two, for rent', '‎-lIk: لشخصين، للإيجار'],
    p: [['With numbers and time it means “for”: iki kişilik oda, a room for two; üç günlük bilet, a ticket for three days. In ads: kiralık, for rent; satılık, for sale; aylık, per month.', 'مع الأعداد والوقت تعني «لـ»: ‏iki kişilik oda غرفة لشخصين؛ ‏üç günlük bilet تذكرة لثلاثة أيام. وفي الإعلانات: ‏kiralık للإيجار؛ ‏satılık للبيع؛ ‏aylık شهريًا.']],
    check: [['a2-lik', ['mc', 'Dört ___ bir masa, lütfen.', ['kişilik', 'kişili', 'kişi'], 0, 'For four people.', 'لأربعة أشخاص.', { skill: 'for', no: { 'kişili': ['-lI is “with”. You need “for”.', '‎-lI تعني «بـ»، وأنت تحتاج «لـ».'], 'kişi': ['“Four people a table”: the ending is missing.', 'اللاحقة ناقصة.'] } }]]] }
],
graded: [
  { h: ['1. With and without', '1. بـ وبدون'], ex: [['Ben kahveyi sütsüz içiyorum.', 'I drink coffee without milk.', 'أشرب القهوة بدون حليب.'], ['Balkonlu bir ev arıyoruz.', 'We’re looking for a flat with a balcony.', 'نبحث عن بيت بشرفة.'], ['Bugün hava bulutlu.', 'It’s cloudy today.', 'الجو غائم اليوم.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Bu oda eşyalı değil.', 'This room is not furnished.', 'هذه الغرفة غير مفروشة.'], ['Emre sakallı değil, bıyıklı.', 'Emre doesn’t have a beard, he has a moustache.', 'إمره ليس ملتحيًا بل ذو شارب.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Çayınız şekerli mi, şekersiz mi olsun?', 'Would you like your tea with or without sugar?', 'هل تريد شايك بسكر أم بدونه؟'], ['Aradığınız kişi kısa saçlı mı?', 'Does the person you’re looking for have short hair?', 'هل الشخص الذي تبحث عنه قصير الشعر؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Kiralık oda için arıyorum. Oda eşyalı mı?', 'I’m calling about the room for rent. Is it furnished?', 'أتصل بشأن الغرفة للإيجار. هل هي مفروشة؟'], ['— Eşyalı ve internetli.', 'It’s furnished and has internet.', 'مفروشة وفيها إنترنت.'], ['— Bina asansörlü mü?', 'Does the building have a lift?', 'هل في البناية مصعد؟'], ['— Maalesef asansörsüz ama ikinci kat.', 'Unfortunately not, but it’s on the second floor.', 'للأسف بلا مصعد لكنها في الطابق الثاني.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Kısa saçlı, gözlüklü bir kadın seni sordu.', 'A woman with short hair and glasses asked about you.', 'سألت عنك امرأة قصيرة الشعر بنظارة.'], ['Üç kişilik bir oda istiyoruz ama sigarasız olsun.', 'We’d like a room for three, but non-smoking.', 'نريد غرفة لثلاثة أشخاص لكن لغير المدخنين.']] }
],
later: ['Aradığınız kişi (the person you’re looking for). You hear it on the phone: “Aradığınız kişiye şu anda ulaşılamıyor.” The form -DIK comes in B2.', '‏Aradığınız kişi‎ (الشخص الذي تبحث عنه / تتصل به). تسمعها على الهاتف: ‏“Aradığınız kişiye şu anda ulaşılamıyor.”‎ والصيغة ‎-DIK تأتي في B2.', [['ara', 's', 'look for, call', 'يبحث، يتصل'], ['dığ', 'n', 'that', 'الذي'], ['ınız', 'o', 'your', 'ـكم']]],
coreNote: ['Learn each describing word with one person you know.', 'احفظ كل صفة مع شخص تعرفه.'],
core: [
  { h: ['Character', 'الشخصية'], w: [['dürüst', [['dürüst biri', 'an honest person', 'شخص صادق']], [['dürüst olmak', 'to be honest', 'أن تكون صادقًا']]], ['güvenilir', [['güvenilirim', 'I’m reliable', 'أنا موثوق']], [['güvenilir bir arkadaş', 'a reliable friend', 'صديق موثوق']]], ['esprili', [['çok esprili', 'very witty', 'خفيف الظل جدًا']], [['esprili konuşmak', 'to talk wittily', 'الكلام بظرافة']]], ['meraklı', [['meraklısın', 'you’re curious', 'أنت فضولي']], [['meraklı komşu', 'a nosy neighbour', 'جار فضولي']]], ['inatçı', [['inatçı değilim', 'I’m not stubborn', 'لست عنيدًا']], [['inatçı çocuk', 'a stubborn child', 'طفل عنيد']]], ['düşünceli', [['çok düşüncelisin', 'you’re very thoughtful', 'أنت مراعٍ جدًا للآخرين']], [['düşünceli davranmak', 'to act thoughtfully', 'التصرف بمراعاة']]]] },
  { h: ['Looks', 'المظهر'], w: [['gözlük', [['gözlüğüm', 'my glasses', 'نظارتي'], ['gözlüklü', 'with glasses', 'بنظارة']], [['gözlük takmak', 'to wear glasses', 'ارتداء النظارة']]], ['sakal', [['sakallı', 'bearded', 'ملتحٍ']], [['sakal bırakmak', 'to grow a beard', 'إطلاق اللحية']]], ['dalgalı', [['dalgalı saçlı', 'with wavy hair', 'متموج الشعر']], [['dalgalı deniz', 'a rough sea', 'بحر هائج']]]] },
  { h: ['Life', 'الحياة'], w: [['meslek', [['mesleğim', 'my profession', 'مهنتي']], [['meslek seçmek', 'to choose a profession', 'اختيار مهنة']]], ['hatırlamak', [['hatırlıyorum', 'I remember', 'أتذكر']], [['iyi hatırlamak', 'to remember well', 'التذكر جيدًا']]], ['merak etmek', [['merak etme', 'don’t worry', 'لا تقلق']], [['merak ediyorum', 'I wonder', 'أتساءل']]]] }
],
extra: [['uzun / kısa boylu', 'tall / short (person)', 'طويل / قصير القامة'], ['kıvırcık, düz', 'curly, straight', 'مجعد، أملس'], ['eşyalı', 'furnished', 'مفروش'], ['kiralık, satılık', 'for rent, for sale', 'للإيجار، للبيع'], ['iki kişilik', 'for two', 'لشخصين'], ['arkadaşlık', 'friendship', 'صداقة'], ['evcil hayvan', 'pet', 'حيوان أليف'], ['ilan', 'advert', 'إعلان']],
sets: [
  { h: ['What people are like', 'صفات الناس'], from: 'inatçı', to: 'ela', tip: ['Choose five that are you: Ben meraklıyım.', 'اختر خمسًا تصفك: ‏Ben meraklıyım.'] },
  { h: ['Looks and things at home', 'المظهر وأشياء البيت'], from: 'bıyık', to: 'klinik', tip: ['For the second sitting. Add -lI or -sIz: kemerli, perdesiz.', 'للجلسة الثانية. أضف ‎-lI أو ‎-sIz: ‏kemerli, perdesiz.'] },
  { h: ['Life and feelings', 'الحياة والمشاعر'], from: 'sigara', to: 'sosyal paylaşım', tip: ['For the third sitting. Add -sIz: sabırsız, saygısız, sevgisiz.', 'للجلسة الثالثة. أضف ‎-sIz: ‏sabırsız, saygısız, sevgisiz.'] },
  { h: ['Verbs', 'الأفعال'], from: 'usanmak', to: 'yağmak', tip: ['For the fourth sitting. Bıkmak and usanmak take -DAn: Bu işten bıktım.', 'للجلسة الرابعة. ‏bıkmak و usanmak تأخذان ‎-DAn: ‏Bu işten bıktım.'] },
  { h: ['Nature', 'الطبيعة'], from: 'ada', to: 'hayvan', tip: ['For the fifth sitting. Look out of the window: yağmurlu, rüzgârlı, bulutlu?', 'للجلسة الخامسة. انظر من النافذة: ‏yağmurlu, rüzgârlı, bulutlu?'] }
],
guided: [
  ['match', [['şekerli', 'with sugar · بسكر'], ['şekersiz', 'without sugar · بدون سكر'], ['şekerlik', 'sugar bowl · وعاء السكر'], ['kiralık', 'for rent · للإيجار'], ['arkadaşlık', 'friendship · صداقة']], 'Match the word with its meaning.', 'صل الكلمة بمعناها.'],
  ['suf', 'Limon___ çay içiyorum, boğazım ağrıyor.', 'lu', ['lu', 'suz', 'lı', 'luk'], 'limon: o.', 'limon: حركة o.', { stem: 'limon', skill: 'li', hint: ['What helps a sore throat: with or without lemon?', 'ما المفيد للحلق: بالليمون أم بدونه؟'], see: ['Sütlü kahve', 'coffee with milk', 'قهوة بالحليب'], no: { 'luk': ['That would be a holder for lemons.', 'هذه تعني وعاء لليمون.'] } }],
  ['mc', 'Babam şeker hastası, kahveyi ___ içiyor.', ['şekersiz', 'şekerli', 'şekerlik'], 0, 'No sugar for him.', 'لا سكر له.', { skill: 'siz', hint: ['Is sugar good for him?', 'هل السكر جيد له؟'], no: { 'şekerli': ['That is with sugar.', 'هذه بسكر.'], 'şekerlik': ['That is the bowl.', 'هذه الوعاء.'] } }],
  ['order', 'Uzun boylu, siyah saçlı bir öğrenci.', 'A tall student with black hair.', 'طالب طويل القامة أسود الشعر.', { hint: ['Two pairs, then bir, then the person.', 'زوجان من الكلمات ثم bir ثم الشخص.'] }],
  ['suf', 'Telefon___ bir gün çok sakin.', 'suz', ['suz', 'süz', 'sız', 'lu'], 'telefon: o.', 'telefon: حركة o.', { stem: 'telefon', skill: 'siz', hint: ['The day is calm. Why?', 'اليوم هادئ. لماذا؟'], no: { 'lu': ['With a phone the day is not so calm.', 'مع الهاتف ليس اليوم هادئًا هكذا.'] } }],
  ['a2-lik', ['mc', 'Money every month for a flat: this flat is …', ['kiralık', 'satılık', 'kiralı'], 0, 'kira is rent; -lık: for.', '‏kira إيجار، و ‎-lık: لـ.', { pr: 'مبلغ كل شهر مقابل بيت: هذا البيت …', skill: 'for', hint: ['Do you buy it?', 'هل تشتريه؟'], no: { 'satılık': ['Then you pay once and it is yours.', 'عندها تدفع مرة واحدة ويصبح لك.'], 'kiralı': ['You need “for”, not “with”.', 'تحتاج «لـ» لا «بـ».'] } }]],
  ['a2-lik', ['suf', 'Güzel___ geçici, dostluk kalıcı.', 'lik', ['lik', 'li', 'lık', 'siz'], 'Beauty: güzellik.', 'الجمال: ‏güzellik.', { stem: 'güzel', skill: 'lik', hint: ['“Beauty passes, friendship stays.” Look at dostluk.', '«الجمال يزول والصداقة تبقى». انظر إلى dostluk.'] }]],
  ['fill', 'Kardeşim yeşil göz___.', 'lü', 'with', 'göz: ö.', 'göz: حركة ö.', { stem: 'göz', skill: 'look', hint: ['Eyes: which vowel?', 'العين: أي حركة؟'] }]
],
practice: [
  ['do', 'Say it in one word: with salt', 'قلها بكلمة واحدة: بالملح', 'tuz +', 'tuzlu', 'u → -lu.', 'u ← ‎-lu.', { skill: 'li' }],
  ['do', 'Say the opposite', 'قل العكس', 'balkonlu ev', 'balkonsuz ev', '-lu → -suz.', '‎-lu ← ‎-suz.', { skill: 'siz' }],
  ['fill', 'Bina asansör___, beşinci kata yürüyoruz.', 'süz', 'with or without?', 'They walk up: no lift.', 'يصعدون مشيًا: لا مصعد.', { stem: 'asansör', skill: 'siz' }],
  ['fill', 'Dayım uzun boy___ ve çok zayıf.', 'lu', 'with', 'boy: o.', 'boy: حركة o.', { stem: 'boy', skill: 'look' }],
  ['a2-lik', ['fill', 'Beş gün___ bir tatil istiyorum.', 'lük', 'for', 'gün: ü.', 'gün: حركة ü.', { stem: 'gün', skill: 'for' }]],
  ['a2-lik', ['fill', 'Kitaplar kitap___.', 'lıkta', 'in the bookcase', 'kitap-lık-ta.', 'kitap-lık-ta.', { skill: 'lik' }]],
  ['tr', 'a coffee without milk', 'قهوة بدون حليب', 'sütsüz bir kahve|bir sütsüz kahve|sütsüz kahve', { skill: 'siz' }],
  ['tr', 'My brother has short hair.', 'أخي قصير الشعر.', 'Kardeşim kısa saçlı.|Erkek kardeşim kısa saçlı.|Abim kısa saçlı.|Ağabeyim kısa saçlı.', { skill: 'look' }],
  ['a2-lik', ['tr', 'a table for two', 'طاولة لشخصين', 'iki kişilik bir masa|iki kişilik masa', { skill: 'for' }]],
  ['fix', 'Annem yeşil göz bir kadın.', 'Annem yeşil gözlü bir kadın.', 'göz needs -lü.', 'تحتاج göz إلى ‎-lü.', { skill: 'look' }],
  ['a2-lik', ['fix', 'Benim gözlükim nerede?', 'Benim gözlüğüm nerede?|Gözlüğüm nerede?', 'k softens, and ü asks for -üm.', 'تلين k، وحركة ü تطلب ‎-üm.', { skill: 'lik' }]],
  ['build', 'ev / eşya / istemek / biz', 'Eşyalı bir ev istiyoruz.|Biz eşyalı bir ev istiyoruz.|Eşyalı ev istiyoruz.|Biz eşyalı ev istiyoruz.', 'Say that you want a furnished flat.', 'قل إنكم تريدون بيتًا مفروشًا.', { skill: 'li' }]
],
dictation: [['Şekersiz bir çay, lütfen.', 'A tea without sugar, please.', 'شاي بدون سكر من فضلك.'], ['Kardeşim uzun boylu ve gözlüklü.', 'My brother is tall and wears glasses.', 'أخي طويل القامة وبنظارة.'], ['İki kişilik bir oda istiyoruz.', 'We’d like a room for two.', 'نريد غرفة لشخصين.']],
readMore: [
  ['mc', 'Lina is tidy. Why does she still choose Bade?', [['She likes cats and company', 'تحب القطط والصحبة'], ['The rent is lower', 'الإيجار أقل'], ['The building has a lift', 'في البناية مصعد']], 0, '“Kedisiz bir hayat istemiyorum … arkadaşlık daha güzel.”', '«Kedisiz bir hayat istemiyorum … arkadaşlık daha güzel.»', { plain: true, pr: 'لينا مرتبة. فلماذا تختار بادِه؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', '“Neşesiz insanlar yazmasın” means …', [['only cheerful people, please', 'المرحون فقط من فضلكم'], ['write to me if you are sad', 'اكتب لي إن كنت حزينًا'], ['do not write letters', 'لا تكتبوا رسائل']], 0, 'neşe is joy; -siz: without; yazmasın: let them not write.', '‏neşe فرح؛ ‎-siz بدون؛ ‏yazmasın فلا يكتبوا.', { plain: true, pr: 'معنى \u200e“Neşesiz insanlar yazmasın”\u200e هو …', ask: ['A phrase in its context', 'عبارة في سياقها'] }]
],
summary: { task: ['Close the text. Write one sentence about each of the three homes, and say which one you would choose.', 'أغلق النص واكتب جملة عن كل بيت من الثلاثة، وقل أيها تختار.'], model: 'Ceren’in evi eşyalı, balkonlu ve sessiz. Bade’nin evinde iki kedi var. Hüseyin’in binası asansörsüz ama öğrencilere uygun. Ben Ceren’in evini istiyorum.' },
mission: { title: ['Find me in the crowd', 'جدني في الزحام'], task: ['Describe yourself so that a stranger can find you, then describe the home you are looking for.', 'صف نفسك ليجدك شخص غريب، ثم صف البيت الذي تبحث عنه.'],
  steps: [['Height, hair, glasses or beard', 'الطول والشعر والنظارة أو اللحية'], ['What you are wearing', 'ما تلبسه'], ['Three words for your character', 'ثلاث كلمات عن شخصيتك'], ['The home: two things with -lI', 'البيت: شيئان مع ‎-lI'], ['One thing you do not want, with -sIz', 'شيء لا تريده أو تريده بدونه، مع ‎-sIz']],
  model: 'Merhaba, ben Omar. Kısa boylu, siyah saçlı ve gözlüklüyüm. Bugün gri kazaklıyım. Sakin, dürüst ve biraz inatçıyım. Eşyalı ve internetli bir oda arıyorum. Tek kişilik olsun. Balkonsuz bir ev de uygun ama sigarasız olsun. Ev arkadaşım esprili olsun!' },
aloud: ['Şekersiz bir çay, lütfen.', 'Uzun boylu ve gözlüklüyüm.', 'Oda eşyalı mı?', 'İki kişilik bir masa istiyoruz.'],
auto: { min: 35, need: [['any', 2, 'lı|li|lu|lü|lıyım|liyim|luyum|lüyüm', '-lI twice', '‎-lI مرتين'], ['any', 1, 'sız|siz|suz|süz', '-sIz', '‎-sIz']] },
slips: [
  { who: 'ar', bad: 'şeker olmadan çay', good: 'şekersiz çay', why: ['“Without” is an ending. You do not need a separate word.', '«بدون» لاحقة، ولا تحتاج إلى كلمة منفصلة.'] },
  { who: 'en', bad: 'Benim kardeşim uzun.', good: 'Kardeşim uzun boylu.', why: ['For a person’s height Turkish adds boylu.', 'لطول الإنسان نضيف boylu.'] },
  { who: 'all', bad: 'mavi göz bir çocuk', good: 'mavi gözlü bir çocuk', why: ['The part of the body needs -lI.', 'عضو الجسم يحتاج ‎-lI.'] },
  { who: 'all', bad: 'Tuzlu verir misin?', good: 'Tuzluğu verir misin?', why: ['tuzlu: salty. tuzluk: the salt shaker.', '‏tuzlu: مالح. ‏tuzluk: المملحة.'] }
],
test: [
  ['suf', 'Bahçe___ bir evde oturuyoruz, çocuklar orada oynuyor.', 'li', ['li', 'siz', 'lı', 'lik'], 'bahçe: e.', 'bahçe: حركة e.', { stem: 'bahçe', skill: 'li' }],
  ['suf', 'Şemsiye___ çıkma, yağmur yağıyor!', 'siz', ['siz', 'li', 'sız', 'süz'], 'Don’t go out without one.', 'لا تخرج بدونها.', { stem: 'şemsiye', skill: 'siz', no: { 'li': ['It is raining: with an umbrella is a good idea!', 'السماء تمطر: الخروج بالمظلة فكرة جيدة!'] } }],
  ['mc', 'Dedem ___ bir adam.', ['beyaz sakallı', 'beyaz sakal', 'sakallı beyaz'], 0, 'which + part + -lı.', 'الصفة + العضو + ‎-lı.', { skill: 'look' }],
  ['a2-lik', ['mc', 'Kardeşim hastanede çalışıyor. Mesleği ___.', ['doktorluk', 'doktor', 'doktorlu'], 0, 'The profession: doktorluk. (Kardeşim doktor.)', 'المهنة: ‏doktorluk.‎ (‏Kardeşim doktor.)', { skill: 'lik', no: { 'doktor': ['You also hear this. The exact name of the profession has -luk.', 'تُسمع أيضًا، لكن اسم المهنة الدقيق ينتهي بـ ‎-luk.'] } }]],
  ['a2-lik', ['fill', 'Otelde üç kişi___ bir oda var mı?', 'lik', 'for', 'kişi: i.', 'kişi: حركة i.', { stem: 'kişi', skill: 'for' }]],
  ['do', 'Say the opposite', 'قل العكس', 'sütlü çikolata', 'sütsüz çikolata', '-lü → -süz.', '‎-lü ← ‎-süz.', { skill: 'siz' }],
  ['tr', 'a tall man with glasses', 'رجل طويل القامة بنظارة', 'uzun boylu, gözlüklü bir adam|uzun boylu gözlüklü bir adam|uzun boylu ve gözlüklü bir adam|gözlüklü, uzun boylu bir adam', { skill: 'look' }],
  ['tr', 'Is the room furnished?', 'هل الغرفة مفروشة؟', 'Oda eşyalı mı?', { skill: 'li' }],
  ['fix', 'Selin kıvırcık saç bir kız.', 'Selin kıvırcık saçlı bir kız.', 'saç needs -lı.', 'تحتاج saç إلى ‎-lı.', { skill: 'look' }],
  ['fix', 'Kahvemi süt yok içiyorum.', 'Kahvemi sütsüz içiyorum.', 'Without milk: sütsüz.', 'بدون حليب: ‏sütsüz.', { skill: 'siz' }]
],
recall: [['tea without sugar', 'شاي بدون سكر', 'şekersiz çay'], ['She is tall and has glasses.', 'هي طويلة القامة وبنظارة.', 'Uzun boylu ve gözlüklü.'], ['black-haired', 'أسود الشعر', 'siyah saçlı'], ['for rent', 'للإيجار', 'kiralık'], ['a table for four', 'طاولة لأربعة أشخاص', 'dört kişilik bir masa'], ['friendship', 'صداقة', 'arkadaşlık'], ['Is the building with a lift?', 'هل في البناية مصعد؟', 'Bina asansörlü mü?']],
skills: { li: ['with', 'بـ / ذو'], siz: ['without', 'بدون'], look: ['describing people', 'وصف الناس'], lik: ['new nouns with -lIk', 'أسماء جديدة بـ ‎-lIk'], for: ['for two, for rent', 'لشخصين، للإيجار'] }
});
