/* B1 · 5C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b1-5c', {
tag: 'b1-sart', min: 100, sittings: 3,
can: [['Say “if” about real things', 'أن تقول «إذا» عن أمور واقعية'], ['Make offers and plans with “if”', 'أن تقدم عروضًا وخططًا بـ «إذا»'], ['Tell “if” from “I wish”', 'أن تميز «إذا» من «ليت»'], ['Talk about luck and superstition', 'أن تتحدث عن الحظ والخرافات']],
warm: [
  ['b1-saydi', ['mc', 'Bilseydim seni ___.', ['arardım', 'ararım', 'arasaydım'], 0, 'I would have called.', 'لاتصلت بك.', { no: { 'ararım': ['The past is missing.', 'ينقص الماضي.'], 'arasaydım': ['That is the first half.', 'هذه صيغة النصف الأول.'] } }]],
  ['a2-ar', ['fill', 'O her gün erken gel___.', 'ir', 'aorist, o', 'gel-ir.', 'gel-ir.', { stem: 'gel' }]],
  ['b1-sa', ['tr', 'I wish it were Sunday.', 'ليته الأحد.', 'Keşke pazar olsa.|Keşke bugün pazar olsa.']]
],
intro: {
  title: 'Sular kesikse ne yapıyoruz?', en: 'What do we do if the water is off?', ar: 'ماذا نفعل إن انقطع الماء؟',
  scene: ['Hana and Mei plan a dinner for eight people. Hana likes to have a plan B.', 'تخطط هنا ومي لعشاء لثمانية أشخاص. تحب هنا أن تكون لديها خطة بديلة.'],
  lines: [
    ['Hana', 'Hava güzel olursa balkonda yeriz.', 'If the weather is nice we’ll eat on the balcony.', 'إذا كان الجو جميلًا نأكل على الشرفة.'],
    ['Mei', 'Yağmur yağarsa?', 'And if it rains?', 'وإن أمطرت؟'],
    ['Hana', 'Yağarsa içeride yeriz. Vaktin varsa salatayı sen yapar mısın?', 'If it rains we’ll eat inside. If you have time, would you make the salad?', 'إن أمطرت نأكل في الداخل. إن كان لديك وقت فهل تعدّين السلطة؟'],
    ['Mei', 'Tabii. Domates aldıysan hemen başlarım.', 'Of course. If you’ve bought tomatoes I’ll start right away.', 'طبعًا. إن كنتِ اشتريتِ الطماطم أبدأ فورًا.'],
    ['Hana', 'Aldım. Yorgunsan önce bir çay içelim.', 'I have. If you’re tired let’s have tea first.', 'اشتريت. إن كنتِ متعبة فلنشرب الشاي أولًا.'],
    ['Mei', 'Çay varsa hiç yorgun değilim!', 'If there’s tea I’m not tired at all!', 'إن كان هناك شاي فلست متعبة أبدًا!']
  ],
  notice: [
    ['mc', '“Yağmur yağarsa …” Is it possible that it rains?', [['Yes, quite possible', 'نعم، ممكن فعلًا'], ['No, only a dream', 'لا، مجرد حلم'], ['It rained yesterday', 'أمطرت أمس']], 0, 'yağar + sa: a real possibility.', '‏yağar + sa: احتمال واقعي.', { plain: true, pr: '\u200e“Yağmur yağarsa …”\u200e هل المطر ممكن؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Hava kötü olursa nerede yemek yiyecekler?', ['İçeride', 'Balkonda', 'Lokantada'], 0, '“Yağarsa içeride yeriz.”', '«Yağarsa içeride yeriz.»']
  ]
},
rules: [
  { h: ['A real “if”: -(A/I)rsA', '«إذا» الواقعية: ‎-(A/I)rsA'],
    p: [['Aorist + -sa + person: gelir + se + n → gelirsen, if you come. Not: gelmez + se → gelmezsen, if you don’t come. The result: aorist, future, or an order.', 'المضارع العام + ‎-sa + الشخص: ‏gelir + se + n ← gelirsen إذا أتيت. والنفي: ‏gelmez + se ← gelmezsen إن لم تأتِ. والنتيجة: مضارع عام أو مستقبل أو أمر.']],
    parts: [[[['gel', 's', 'come', 'يأتي'], ['ir', 't', 'in general', 'عمومًا'], ['se', 't', 'if', 'إذا'], ['n', 'e', 'you', 'أنت']], 'if you come', 'إذا أتيت']],
    table: { head: ['Who', '+', '−'], rows: [['ben', 'gelirsem', 'gelmezsem'], ['sen', 'gelirsen', 'gelmezsen'], ['o', 'gelirse', 'gelmezse'], ['biz', 'gelirsek', 'gelmezsek'], ['siz', 'gelirseniz', 'gelmezseniz'], ['onlar', 'gelirlerse', 'gelmezlerse']] },
    check: [['mc', 'Acele ___ treni kaçırırız.', ['etmezsek', 'edersek', 'etmesek bile'], 0, 'if we don’t hurry.', 'إن لم نسرع.', { skill: 'real', no: { 'edersek': ['Hurrying helps!', 'الإسراع يفيد!'], 'etmesek bile': ['That is “even if we don’t”.', 'هذه «حتى لو لم نسرع».'] } }]] },
  { h: ['With nouns, var and yok', 'مع الأسماء و var و yok'],
    p: [['-(y)sa on the word itself: hastaysan, if you’re ill; yorgunsan; vaktin varsa, if you have time; vaktin yoksa; öğrenci değilsen, if you’re not a student. After a vowel: y.', '‎-(y)sa على الكلمة نفسها: ‏hastaysan إن كنت مريضًا؛ ‏yorgunsan؛ ‏vaktin varsa إن كان لديك وقت؛ ‏vaktin yoksa؛ ‏öğrenci değilsen إن لم تكن طالبًا. وبعد الحركة: ‏y.']],
    build: { ends: ['san', 'sen', 'ysan', 'ysen'], words: [['yorgun', 'san'], ['aç', 'san'], ['hasta', 'ysan'], ['evli', 'ysen'], ['mutsuz', 'san'], ['evde', 'ysen']] },
    check: [['mc', 'Araban ___ otobüsle gidelim.', ['yoksa', 'yoksan', 'değilse'], 0, 'Your car: it. yok + sa.', 'سيارتك: هي. ‏yok + sa.', { skill: 'noun', no: { 'yoksan': ['That is “if you are not there”.', 'هذه «إن لم تكن موجودًا».'], 'değilse': ['For having: var, yok.', 'للملكية: ‏var, yok.'] } }]] },
  { h: ['Other tenses', 'أزمنة أخرى'],
    p: [['The tense stays, then -sa: çalışıyorsan, if you’re working (now); geleceksen, if you’re going to come; bitirdiysen, if you’ve finished; gelmişse, if he has come.', 'يبقى الزمن ثم ‎-sa: ‏çalışıyorsan إن كنت تعمل (الآن)؛ ‏geleceksen إن كنت ستأتي؛ ‏bitirdiysen إن كنت أنهيت؛ ‏gelmişse إن كان قد أتى.']],
    parts: [[[['bitir', 's', 'finish', 'ينهي'], ['di', 't', 'past', 'ماضٍ'], ['yse', 't', 'if', 'إن'], ['n', 'e', 'you', 'أنت']], 'if you have finished', 'إن كنت أنهيت']],
    check: [['mc', 'Şu an ders ___ seni sonra arayayım.', ['çalışıyorsan', 'çalışırsan', 'çalıştıysan'], 0, 'Right now: -ıyor + san.', 'الآن: ‎-ıyor + san.', { skill: 'tense', no: { 'çalışırsan': ['şu an: at this moment.', '‏şu an: في هذه اللحظة.'], 'çalıştıysan': ['Then the studying is over.', 'عندها انتهت الدراسة.'] } }]] },
  { h: ['gelirsen or gelsen?', '‏gelirsen أم gelsen؟'],
    p: [['gelirsen: it may really happen. gelsen: a wish or a dream. Piyango çıkarsa (I have a ticket), piyango çıksa (I’m only dreaming).', '‏gelirsen: قد يحدث فعلًا. ‏gelsen: أمنية أو حلم. ‏Piyango çıkarsa (لدي تذكرة)، ‏piyango çıksa (أحلم فقط).']],
    pair: [['Yarın gelirsen konuşuruz.', 'If you come tomorrow we’ll talk.', 'إن أتيت غدًا نتحدث.'], ['Keşke yarın gelsen.', 'I wish you’d come tomorrow.', 'ليتك تأتي غدًا.']],
    check: [['mc', 'Bir sorun ___ beni arayın, telefonum açık.', ['olursa', 'olsa', 'olsaydı'], 0, 'It may really happen.', 'قد يحدث فعلًا.', { skill: 'real', no: { 'olsa': ['That is only imagining.', 'هذا مجرد تخيّل.'], 'olsaydı': ['That is over.', 'هذا انتهى.'] } }]] },
  { h: ['eğer and yoksa', '‏eğer و yoksa'],
    p: [['eğer only prepares the listener; -sa does the work and cannot be left out. yoksa at the start of the second sentence means “otherwise”: Acele et, yoksa geç kalırız.', '‏eğer تهيئ المستمع فقط، و‎-sa هي التي تحمل المعنى ولا يمكن حذفها. و yoksa في أول الجملة الثانية تعني «وإلا»: ‏Acele et, yoksa geç kalırız.']],
    check: [['mc', 'Montunu giy, ___ hasta olursun.', ['yoksa', 'eğer', 'varsa'], 0, '“Otherwise you’ll get ill.”', 'وإلا فستمرض.', { skill: 'real', no: { 'eğer': ['eğer needs -sa after it.', '‏eğer تحتاج ‎-sa بعدها.'], 'varsa': ['That is “if there is”.', 'هذه «إن وُجد».'] } }]] }
],
graded: [
  { h: ['1. If', '1. إذا'], ex: [['İstersen gidebiliriz.', 'If you want we can go.', 'إن أردت يمكننا الذهاب.'], ['Hava güzel olursa pikniğe gideriz.', 'If the weather is nice we’ll go for a picnic.', 'إذا كان الجو جميلًا نذهب في نزهة.'], ['Yorgunsan biraz uyu.', 'If you’re tired, sleep a little.', 'إن كنت متعبًا فنم قليلًا.']] },
  { h: ['2. If not', '2. إن لم'], ex: [['Cevap vermezse tekrar ara.', 'If he doesn’t answer, call again.', 'إن لم يجب فاتصل ثانيةً.'], ['Meşgul değilseniz bir şey sorabilir miyim?', 'If you’re not busy, may I ask something?', 'إن لم تكونوا مشغولين فهل لي بسؤال؟']] },
  { h: ['3. Questions', '3. أسئلة'], ex: [['Otobüs gelmezse ne yaparız?', 'What do we do if the bus doesn’t come?', 'ماذا نفعل إن لم تأتِ الحافلة؟'], ['Ya beğenmezse?', 'And what if she doesn’t like it?', 'وماذا إن لم يعجبها؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Yazı mı, tura mı? Tura gelirse bulaşıkları sen yıkarsın.', 'Heads or tails? If it’s tura you wash the dishes.', 'صورة أم كتابة؟ إن جاءت tura فأنت تغسل الصحون.'], ['— Yazı gelirse?', 'And if it’s yazı?', 'وإن جاءت yazı؟'], ['— Yazı gelirse yarın yıkarsın!', 'If it’s yazı you wash them tomorrow!', 'إن جاءت yazı فتغسلها غدًا!'], ['— Ha ha! Böyle oynuyorsak ben yokum.', 'Ha ha! If we’re playing like this, count me out.', 'ها ها! إن كنا نلعب هكذا فلا تحسبني.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Bu akşam erken gelecekseniz haber verin, yemeği ona göre hazırlayalım.', 'If you’re going to come early this evening let us know, and we’ll prepare dinner accordingly.', 'إن كنتم ستأتون مبكرًا هذا المساء فأخبرونا لنعدّ العشاء وفق ذلك.'], ['Ödevini bitirdiysen ve başka işin yoksa birlikte yürüyüşe çıkalım.', 'If you’ve finished your homework and have nothing else to do, let’s go for a walk together.', 'إن كنت أنهيت واجبك وليس لديك عمل آخر فلنخرج للمشي معًا.']] }
],
coreNote: ['Superstition, chance, luck: small talk that everybody enjoys.', 'الخرافات والمصادفة والحظ: أحاديث خفيفة يستمتع بها الجميع.'],
core: [
  { h: ['Luck', 'الحظ'], w: [['batıl inanç', [['batıl inançlar', 'superstitions', 'خرافات']], [['batıl inancı olmak', 'to be superstitious', 'يؤمن بالخرافات']]], ['tesadüf', [['tesadüfen', 'by chance', 'مصادفةً']], [['güzel bir tesadüf', 'a nice coincidence', 'مصادفة جميلة']]], ['talihsiz', [['talihsizlik', 'bad luck', 'سوء حظ']], [['talihsiz bir gün', 'an unlucky day', 'يوم سيئ الحظ']]], ['yonca', [['yoncayı buldu', 'he found the clover', 'وجد البرسيم']], [['dört yapraklı yonca', 'a four-leaf clover', 'برسيم رباعي الأوراق']]], ['tura', [['yazı tura', 'heads or tails', 'صورة أم كتابة']], [['yazı tura atmak', 'to toss a coin', 'يرمي قطعة نقد']]]] },
  { h: ['Ideas', 'أفكار'], w: [['teori', [['teoride', 'in theory', 'نظريًا']], [['yeni bir teori', 'a new theory', 'نظرية جديدة']]], ['slogan', [['sloganı', 'its slogan', 'شعاره']], [['bir slogan bulmak', 'to find a slogan', 'إيجاد شعار']]], ['anonim', [['anonim bir mektup', 'an anonymous letter', 'رسالة مجهولة الكاتب']], [['anonim yazmak', 'to write anonymously', 'الكتابة دون اسم']]]] }
],
extra: [['eğer', 'if (optional)', 'إذا (اختيارية)'], ['yoksa', 'otherwise; if not', 'وإلا؛ إن لم'], ['uğurlu', 'lucky', 'جالب للحظ'], ['uğursuz', 'unlucky', 'نذير شؤم'], ['şans', 'luck, chance', 'حظ'], ['ayna', 'mirror', 'مرآة'], ['kuyruk', 'queue; tail', 'طابور؛ ذيل'], ['ters gitmek', 'to go wrong', 'يسير بالعكس']],
guided: [
  ['match', [['gelirsen', 'if you come · إذا أتيت'], ['gelmezsen', 'if you don’t come · إن لم تأتِ'], ['geldiysen', 'if you have come · إن كنت أتيت'], ['geleceksen', 'if you’re going to come · إن كنت ستأتي'], ['gelsen bile', 'even if you come · حتى لو أتيت']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['suf', 'Beni ararsa___ hemen gelirim. (sen)', 'n', ['n', 'm', 'nız', 'k'], 'ararsa-n: you.', 'ararsa-n: أنت.', { stem: 'ararsa', skill: 'real', hint: ['Who calls?', 'من يتصل؟'], see: ['İstersen gidebiliriz.', 'If you want we can go.', 'إن أردت يمكننا الذهاب.'], no: { 'm': ['That is “I”.', 'هذه «أنا».'], 'k': ['That is “we”.', 'هذه «نحن».'], 'nız': ['That is siz.', 'هذه siz.'] } }],
  ['fill', 'Aç___ buzdolabında börek var. (sen)', 'san', 'if you’re …', 'aç-sa-n.', 'aç-sa-n.', { stem: 'aç', skill: 'noun', hint: ['aç is an adjective here: “hungry”.', '‏aç هنا صفة: «جائع».'] }],
  ['order', 'Yarın vaktin varsa birlikte kahve içelim.', 'If you have time tomorrow let’s have coffee together.', 'إن كان لديك وقت غدًا فلنشرب القهوة معًا.', { hint: ['When, the condition, then the idea.', 'متى، الشرط، ثم الفكرة.'] }],
  ['mc', 'Bir gün çok zengin ___ bir ada alırım. (sadece hayal)', ['olsam', 'olursam', 'olduysam'], 0, 'Only a dream: -sam.', 'مجرد حلم: ‎-sam.', { skill: 'real', hint: ['Real chance or daydream?', 'احتمال واقعي أم حلم يقظة؟'], no: { 'olursam': ['That treats it as a real plan.', 'هذه تعامله كخطة واقعية.'], 'olduysam': ['That is “if I have become”.', 'هذه «إن كنت قد أصبحت».'] } }],
  ['mc', 'Kitabı ___ bana geri verir misin?', ['okuduysan', 'okursan', 'okusan'], 0, 'if you have (already) read it.', 'إن كنت قرأته.', { skill: 'tense', hint: ['Is the reading finished?', 'هل انتهت القراءة؟'], no: { 'okursan': ['That is about later.', 'هذه عن المستقبل.'], 'okusan': ['That is a gentle “why don’t you read”.', 'هذه اقتراح لطيف بالقراءة.'] } }],
  ['fill', 'İlacını içmez___ iyileşmezsin.', 'sen', 'if you don’t', 'içmez-se-n.', 'içmez-se-n.', { stem: 'içmez', skill: 'real', hint: ['The person of iyileşmezsin.', 'شخص iyileşmezsin.'] }],
  ['mc', 'Sessiz ol, ___ bebek uyanır.', ['yoksa', 'eğer', 'çünkü'], 0, 'otherwise.', 'وإلا استيقظ.', { skill: 'real', hint: ['“… or else …”', '«… وإلا …»'], no: { 'eğer': ['eğer needs -sa.', '‏eğer تحتاج ‎-sa.'], 'çünkü': ['The baby is not awake yet.', 'الطفل لم يستيقظ بعد.'] } }]
],
practice: [
  ['do', 'Join them with “if”', 'اربطهما بـ «إذا»', 'Belki yağmur yağar. O zaman evde kalırız.', 'Yağmur yağarsa evde kalırız.|Eğer yağmur yağarsa evde kalırız.', 'yağar-sa.', 'yağar-sa.', { skill: 'real' }],
  ['do', 'Join them with “if”', 'اربطهما بـ «إذا»', 'Belki hastasın. O zaman doktora git.', 'Hastaysan doktora git.|Eğer hastaysan doktora git.|Hasta isen doktora git.', 'hasta-y-sa-n.', 'hasta-y-sa-n.', { skill: 'noun' }],
  ['do', 'Turn both halves round: “if you don’t …”', 'اقلب النصفين إلى النفي: «إن لم …»', 'Çalışırsan kazanırsın.', 'Çalışmazsan kazanamazsın.|Çalışmazsan kazanmazsın.', 'çalışmaz-san.', 'çalışmaz-san.', { skill: 'real' }],
  ['fill', 'Dışarı çıkıyor___ ekmek alır mısın? (sen)', 'san', 'if you’re … now', 'çıkıyor-sa-n.', 'çıkıyor-sa-n.', { stem: 'çıkıyor', skill: 'tense' }],
  ['fill', 'Bu ev sizin değil___ kimin?', 'se', 'if it isn’t', 'değil-se.', 'değil-se.', { stem: 'değil', skill: 'noun' }],
  ['tr', 'If you have a question, ask. (sen)', 'إن كان لديك سؤال فاسأل.', 'Sorun varsa sor.|Bir sorun varsa sor.|Soru varsa sor.', { skill: 'noun' }],
  ['tr', 'If I find it I’ll call you. (sen)', 'إن وجدته أتصل بك.', 'Bulursam seni ararım.|Onu bulursam seni ararım.|Bulursam seni arayacağım.|Onu bulursam seni arayacağım.', { skill: 'real' }],
  ['tr', 'Hurry up, otherwise we’ll be late. (sen)', 'أسرع وإلا تأخرنا.', 'Acele et, yoksa geç kalırız.|Acele et yoksa geç kalırız.|Acele et, yoksa geç kalacağız.', { skill: 'real' }],
  ['fix', 'Eğer yorgun, dinlen.', 'Eğer yorgunsan dinlen.|Yorgunsan dinlen.|Eğer yorgunsan, dinlen.', 'eğer alone is not enough: -san.', '‏eğer وحدها لا تكفي: ‎-san.', { skill: 'noun' }],
  ['fix', 'Yarın gelsen haber ver, yemek yapayım.', 'Yarın gelirsen haber ver, yemek yapayım.|Yarın geleceksen haber ver, yemek yapayım.', 'A real possibility: gelirsen.', 'احتمال واقعي: ‏gelirsen.', { skill: 'real' }],
  ['build', 'siz / iste- / ben / siz- / yardım et- (geniş zaman)', 'İsterseniz size yardım ederim.|Siz isterseniz ben size yardım ederim.|İsterseniz ben size yardım ederim.|Siz isterseniz size yardım ederim.|İsterseniz size yardım edebilirim.', 'Offer help politely.', 'اعرض المساعدة بلطف.', { skill: 'real' }]
],
dictation: [['İstersen gidebiliriz.', 'If you want we can go.', 'إن أردت يمكننا الذهاب.'], ['Yağmur yağarsa evde kalırız.', 'If it rains we’ll stay at home.', 'إن أمطرت نبقى في البيت.'], ['Vaktin yoksa sonra konuşuruz.', 'If you have no time we’ll talk later.', 'إن لم يكن لديك وقت نتحدث لاحقًا.']],
readMore: [
  ['mc', 'What is Aunt Nermin’s last rule really about?', [['You are not alone', 'لست وحدك'], ['How to make tea', 'طريقة إعداد الشاي'], ['Never knock on doors', 'لا تطرق الأبواب أبدًا']], 0, '“Kapıyı çal, ben evdeyim.”', '«Kapıyı çal, ben evdeyim.»', { plain: true, pr: 'عمَّ تتحدث القاعدة الأخيرة للخالة نرمين في الحقيقة؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', '“Hızlı kuyruğa girersen …” What is kuyruk here?', [['a queue of people', 'طابور من الناس'], ['the tail of a cat', 'ذيل قطة'], ['a fast road', 'طريق سريع']], 0, 'People stand in it at the till.', 'يقف فيه الناس عند الصندوق.', { plain: true, pr: '\u200e“Hızlı kuyruğa girersen …”\u200e ما معنى kuyruk هنا؟', ask: ['A word in its context', 'كلمة في سياقها'] }]
],
summary: { task: ['Close the text. Tell three rules from the notebook and one superstition of Uncle Hasan’s.', 'أغلق النص. اذكر ثلاث قواعد من الدفتر وخرافة واحدة للعم حسن.'], model: 'Şemsiye alırsan yağmur yağmaz. Telefon çalmıyorsa duşa gir. Her şey ters gidiyorsa çay koy. Hasan Amca siyah kedi görürse yolunu değiştiriyor.' },
mission: { title: ['Plan B', 'الخطة البديلة'], task: ['Plan a real day out with two friends. Say what you will do if things go wrong. Aloud first, then as a message.', 'خطط ليوم حقيقي مع صديقين. قل ماذا ستفعلون إن ساءت الأمور. بصوت عالٍ أولًا ثم كرسالة.'],
  steps: [['When and where', 'متى وأين'], ['The weather: two sentences with -sA', 'الطقس: جملتان مع ‎-sA'], ['Somebody is late or ill', 'أحدهم متأخر أو مريض'], ['An offer: İsterseniz …', 'عرض: ‏İsterseniz …'], ['One sentence with yoksa', 'جملة مع yoksa']],
  model: 'Arkadaşlar, cumartesi günü saat onda iskelede buluşalım. Hava güzel olursa adaya gideriz, yağmur yağarsa müzeye gireriz. Bisikletiniz varsa getirin, yoksa orada kiralarız. İsterseniz ben börek yaparım. Biriniz hastaysa haber versin, başka bir güne bırakırız. Vapur tam onda kalkıyor. Geç kalmayın, yoksa bir saat bekleriz! Bir sorun olursa beni arayın.' },
aloud: ['İstersen gidebiliriz.', 'Yağmur yağarsa evde kalırız.', 'Vaktin varsa bir kahve içelim.', 'Acele et, yoksa geç kalırız!'],
auto: { min: 45, need: [['any', 3, 'ursa|arsa|erse|irse|ırsa|ürse|varsa|yoksa|ysa|yse|rsen|rsan|rsanız|rseniz|rsek|rsak', '-(y)sA three times', '‎-(y)sA ثلاث مرات'], ['any', 1, 'yoksa', 'yoksa', 'yoksa']] },
slips: [
  { who: 'ar', bad: 'Eğer geliyorsun, haber ver.', good: 'Geliyorsan haber ver.', why: ['“Idhā” is enough in Arabic; Turkish needs -sa on the verb.', '«إذا» تكفي في العربية، والتركية تحتاج ‎-sa على الفعل.'] },
  { who: 'en', bad: 'Eğer yağmur yağar …', good: 'Yağmur yağarsa …', why: ['The “if” sits in the ending.', '«إذا» موجودة في اللاحقة.'] },
  { who: 'all', bad: 'Yarın yağmur yağsa gitmeyiz.', good: 'Yarın yağmur yağarsa gitmeyiz.', why: ['A real possibility needs the -r.', 'الاحتمال الواقعي يحتاج ‎-r.'] },
  { who: 'all', bad: 'hastasan', good: 'hastaysan', why: ['After a vowel: y.', 'بعد الحركة: ‏y.'] }
],
test: [
  ['suf', 'Hasta___ derse gelme. (sen)', 'ysan', ['ysan', 'san', 'ysen', 'ysam'], 'hasta ends in a: y + san.', 'تنتهي hasta بـ a: ‏y + san.', { stem: 'hasta', skill: 'noun', no: { 'ysam': ['That is “I”.', 'هذه «أنا».'] } }],
  ['mc', 'Köpek havlarsa ___.', ['korkma', 'korktu', 'korksa'], 0, 'After a real “if”: an order is fine.', 'بعد «إذا» الواقعية يصح الأمر.', { skill: 'real' }],
  ['mc', 'Akşam yemeğe ___ ekmek al lütfen.', ['geleceksen', 'geldiysen', 'gelseydin'], 0, 'if you are going to come.', 'إن كنت ستأتي.', { skill: 'tense' }],
  ['mc', 'Which one is a daydream?', ['Bir uçağım olsa …', 'Uçağım varsa …', 'Uçak gelirse …'], 0, 'Only -sa on the bare verb.', '‎-sa على الفعل المجرد فقط.', { pr: 'أيها حلم يقظة؟', skill: 'real' }],
  ['fill', 'Sınavı geçer___ büyük bir parti yapacağız! (biz)', 'sek', 'if, biz', 'geçer-se-k.', 'geçer-se-k.', { stem: 'geçer', skill: 'real' }],
  ['do', 'Join them with “if”', 'اربطهما بـ «إذا»', 'Belki paran yok. O zaman ben öderim.', 'Paran yoksa ben öderim.|Eğer paran yoksa ben öderim.', 'yok-sa.', 'yok-sa.', { skill: 'noun' }],
  ['tr', 'If you’re not tired let’s walk. (sen)', 'إن لم تكن متعبًا فلنمشِ.', 'Yorgun değilsen yürüyelim.|Eğer yorgun değilsen yürüyelim.', { skill: 'noun' }],
  ['tr', 'If he doesn’t come we’ll go without him.', 'إن لم يأتِ نذهب بدونه.', 'Gelmezse onsuz gideriz.|O gelmezse onsuz gideriz.|Gelmezse onsuz gideceğiz.|Eğer gelmezse onsuz gideriz.', { skill: 'real' }],
  ['fix', 'Yorgunsan değil, yardım et.', 'Yorgun değilsen yardım et.|Yorgun değilsen, yardım et.', 'The ending goes on değil.', 'اللاحقة على değil.', { skill: 'noun' }],
  ['fix', 'Kapı açık içeri gir.', 'Kapı açıksa içeri gir.', 'açık + sa.', '‏açık + sa.', { skill: 'noun' }]
],
recall: [['If you want we can go. (sen)', 'إن أردت يمكننا الذهاب.', 'İstersen gidebiliriz.'], ['If it rains we’ll stay at home.', 'إن أمطرت نبقى في البيت.', 'Yağmur yağarsa evde kalırız.'], ['If you’re tired, rest. (sen)', 'إن كنت متعبًا فاسترح.', 'Yorgunsan dinlen.'], ['if you have time (sen)', 'إن كان لديك وقت', 'vaktin varsa'], ['if you’ve finished (sen)', 'إن كنت أنهيت', 'bitirdiysen'], ['Hurry up, otherwise we’ll be late.', 'أسرع وإلا تأخرنا.', 'Acele et, yoksa geç kalırız.'], ['a nice coincidence', 'مصادفة جميلة', 'güzel bir tesadüf']],
skills: { real: ['a real “if”', '«إذا» الواقعية'], noun: ['if + noun, var, yok', '«إذا» مع اسم و var و yok'], tense: ['if + other tenses', '«إذا» مع أزمنة أخرى'] }
});
