/* B2 · 4B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b2-4b', {
tag: 'b2-dik', min: 110, sittings: 3,
can: [['Say “the book that I read”', 'أن تقول «الكتاب الذي قرأته»'], ['Choose between okuyan and okuduğum', 'أن تختار بين okuyan و okuduğum'], ['Talk about places and days: the city where …', 'أن تتحدث عن أماكن وأيام: المدينة التي …'], ['Discuss buying and needing', 'أن تناقش الشراء والحاجة']],
warm: [
  ['b2-an', ['do', 'Turn it into “the … who …”', 'حوّلها إلى «الـ… الذي …»', 'Adam gülüyor.', 'gülen adam', 'gül-en.', 'gül-en.']],
  ['b2-digi-icin', ['fill', 'Bana yardım ettiğ___ için teşekkürler. (sen)', 'in', 'ending, sen', 'ettiğ-in.', 'ettiğ-in.', { stem: 'ettiğ' }]],
  ['a1-tamlama', ['fill', 'Ayşe___ çantası', '’nin', 'of', 'Ayşe’nin.', '‏Ayşe’nin.', { stem: 'Ayşe' }]]
],
intro: {
  title: 'Verdiğin kitabı bitirdim', en: 'I’ve finished the book you gave me', ar: 'أنهيت الكتاب الذي أعطيتني إياه',
  scene: ['Yusuf is helping Selin to pack for her move. Every thing has a story.', 'يساعد يوسف سيلين في حزم أغراضها للانتقال. لكل شيء قصة.'],
  lines: [
    ['Yusuf', 'Bu kırık fincanı atalım mı?', 'Shall we throw away this broken cup?', 'هل نرمي هذا الفنجان المكسور؟'],
    ['Selin', 'Olmaz! O, dedemin kullandığı fincan.', 'No way! That’s the cup my grandfather used.', 'مستحيل! هذا الفنجان الذي كان جدي يستخدمه.'],
    ['Yusuf', 'Peki hiç giymediğin bu sarı bot?', 'And these yellow boots that you never wear?', 'وهذا الحذاء الأصفر الذي لا تلبسينه أبدًا؟'],
    ['Selin', 'İstanbul’a geldiğim gün aldım. Kalsın.', 'I bought them the day I came to İstanbul. They stay.', 'اشتريته يوم أتيت إلى إسطنبول. ليبقَ.'],
    ['Yusuf', 'Selin, atabileceğimiz bir şey var mı?', 'Selin, is there anything we can throw away?', 'سيلين، هل هناك شيء يمكننا رميه؟'],
    ['Selin', 'Var. Bana geçen yıl aldığın o çirkin vazo!', 'Yes. That ugly vase you bought me last year!', 'نعم. تلك المزهرية القبيحة التي اشتريتها لي العام الماضي!']
  ],
  notice: [
    ['mc', '“aldığın vazo”: who bought it?', [['you', 'أنت'], ['the vase', 'المزهرية'], ['I', 'أنا']], 0, 'The vase did nothing; -ın shows “you”.', 'المزهرية لم تفعل شيئًا، و ‎-ın تدل على «أنت».', { plain: true, pr: '\u200e“aldığın vazo”: مَن اشتراها؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Selin sarı botu ne zaman aldı?', ['İstanbul’a geldiği gün', 'Geçen yıl', 'Dün'], 0, '“İstanbul’a geldiğim gün aldım.”', '«İstanbul’a geldiğim gün aldım.»']
  ]
},
rules: [
  { h: ['The thing that I …: -DIğIm', 'الشيء الذي أفعله: ‎-DIğIm'],
    p: [['You know the form from geldiğim zaman. Now put any noun after it: okuduğum kitap, the book that I read. aldığın, aldığı, aldığımız, aldığınız, aldıkları … It covers past and present.', 'تعرف الصيغة من geldiğim zaman. والآن ضع أي اسم بعدها: ‏okuduğum kitap الكتاب الذي قرأته. ‏aldığın, aldığı, aldığımız, aldığınız, aldıkları …‎ وتشمل الماضي والحاضر.']],
    parts: [[[['oku', 's', 'read', 'يقرأ'], ['duğ', 'n', 'that', 'الذي'], ['um', 'o', 'I', 'أنا'], [' kitap', 's', 'book', 'كتاب']], 'the book that I read', 'الكتاب الذي قرأته']],
    table: { head: ['Whose action', '-DIK', '-(y)AcAK'], rows: [['benim', 'aldığım', 'alacağım'], ['senin', 'aldığın', 'alacağın'], ['onun', 'aldığı', 'alacağı'], ['bizim', 'aldığımız', 'alacağımız'], ['sizin', 'aldığınız', 'alacağınız'], ['onların', 'aldıkları', 'alacakları']] },
    check: [['mc', 'Dün ___ film çok güzeldi. (biz)', ['izlediğimiz', 'izleyen', 'izledik'], 0, 'We watched it.', 'نحن شاهدناه.', { skill: 'form', no: { 'izleyen': ['Did the film watch something?', 'هل شاهد الفيلم شيئًا؟'], 'izledik': ['No plain past before a noun.', 'لا ماضي بسيط قبل اسم.'] } }]] },
  { h: ['-(y)An or -DIK?', '‎-(y)An أم ‎-DIK؟'],
    p: [['Ask: does the noun do it? Yes → -(y)An: beni seven kız, the girl who loves me. No, somebody else does → -DIK: sevdiğim kız, the girl I love.', 'اسأل: هل الاسم هو الفاعل؟ نعم ← ‎-(y)An: ‏beni seven kız الفتاة التي تحبني. لا، شخص آخر ← ‎-DIK: ‏sevdiğim kız الفتاة التي أحبها.']],
    pair: [['bizi davet eden arkadaş', 'the friend who invited us', 'الصديق الذي دعانا'], ['davet ettiğimiz arkadaş', 'the friend whom we invited', 'الصديق الذي دعوناه']],
    check: [['mc', '“the woman I helped”: …', ['yardım ettiğim kadın', 'yardım eden kadın', 'yardım ettim kadın'], 0, 'I did it, not the woman.', 'أنا فعلت لا المرأة.', { pr: '«المرأة التي ساعدتها»: …', skill: 'which', no: { 'yardım eden kadın': ['That is “the woman who helped”.', 'هذه «المرأة التي ساعدت».'], 'yardım ettim kadın': ['Two sentences stuck together.', 'جملتان ملتصقتان.'] } }]] },
  { h: ['Name the doer: -(n)In', 'اذكر الفاعل: ‎-(n)In'],
    p: [['As in Ayşe’nin çantası: Ayşe’nin aldığı çanta, the bag that Ayşe bought. annemin yaptığı börek. Compare: Annem börek yaptı.', 'كما في Ayşe’nin çantası: ‏Ayşe’nin aldığı çanta الحقيبة التي اشترتها عائشة. ‏annemin yaptığı börek.‎ قارن: ‏Annem börek yaptı.']],
    check: [['mc', '___ yazdığı şarkı çok ünlü oldu.', ['Kardeşimin', 'Kardeşim', 'Kardeşimi'], 0, 'The doer takes -in.', 'الفاعل يأخذ ‎-in.', { skill: 'form', no: { 'Kardeşim': ['Here the doer needs “of”.', 'هنا يحتاج الفاعل لاحقة الإضافة.'], 'Kardeşimi': ['That is an object.', 'هذه مفعول به.'] } }]] },
  { h: ['Later: -(y)AcAğIm', 'لاحقًا: ‎-(y)AcAğIm'],
    p: [['okuyacağım kitap, the book I’m going to read; kalacağımız otel, the hotel we’re going to stay at. Also “to”: yapacak bir şey yok, there is nothing to do.', '‏okuyacağım kitap الكتاب الذي سأقرؤه؛ ‏kalacağımız otel الفندق الذي سنقيم فيه. وأيضًا: ‏yapacak bir şey yok لا شيء يُفعل.']],
    check: [['mc', 'Yarın ___ elbiseyi ütüledin mi? (sen)', ['giyeceğin', 'giydiğin', 'giyen'], 0, 'Tomorrow: -(y)eceğin.', 'غدًا: ‎-(y)eceğin.', { skill: 'form', no: { 'giydiğin': ['That is now or before.', 'هذه الآن أو من قبل.'], 'giyen': ['The dress wears nothing.', 'الفستان لا يلبس شيئًا.'] } }]] },
  { h: ['Places and days', 'أماكن وأيام'],
    p: [['yaşadığım şehir, the city I live in; tanıştığımız gün, the day we met; oturduğun sandalye, the chair you’re sitting on. No word for “in” or “on” is needed.', '‏yaşadığım şehir المدينة التي أعيش فيها؛ ‏tanıştığımız gün يوم تعارفنا؛ ‏oturduğun sandalye الكرسي الذي تجلس عليه. لا حاجة إلى كلمة «فيها» أو «عليه».']],
    check: [['mc', '“the house where I was born”: …', ['doğduğum ev', 'doğduğum evde', 'doğan ev'], 0, 'No extra word for “where”.', 'بلا كلمة إضافية لـ «فيه».', { pr: '«البيت الذي وُلدت فيه»: …', skill: 'which', no: { 'doğduğum evde': ['That is “in the house where I was born”.', 'هذه «في البيت الذي وُلدت فيه».'], 'doğan ev': ['Then the house was born.', 'عندها البيت هو الذي وُلد.'] } }]] }
],
graded: [
  { h: ['1. The thing I …', '1. الشيء الذي …'], ex: [['Bana verdiğin kitabı bitirdim.', 'I’ve finished the book you gave me.', 'أنهيت الكتاب الذي أعطيتني إياه.'], ['Annemin yaptığı börek harika.', 'The börek my mother makes is wonderful.', 'البورك الذي تصنعه أمي رائع.'], ['Kalacağımız otel denize yakın.', 'The hotel we’re going to stay at is near the sea.', 'الفندق الذي سنقيم فيه قريب من البحر.']] },
  { h: ['2. Not', '2. النفي'], ex: [['Hiç giymediğim kıyafetleri verdim.', 'I gave away the clothes I never wear.', 'أعطيت الملابس التي لا ألبسها أبدًا.'], ['Selin’in tanımadığı bir adam geldi.', 'A man whom Selin didn’t know came.', 'جاء رجل لا تعرفه سيلين.']] },
  { h: ['3. Questions', '3. أسئلة'], ex: [['En çok sevdiğin renk ne?', 'What colour do you like most?', 'ما اللون الذي تحبه أكثر؟'], ['Dün konuştuğun adam kimdi?', 'Who was the man you were talking to yesterday?', 'مَن الرجل الذي تحدثت معه أمس؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Aradığınız kitabı bulduk!', 'We’ve found the book you were looking for!', 'وجدنا الكتاب الذي تبحث عنه!'], ['— Harika! Kaç lira?', 'Great! How much is it?', 'رائع! بكم؟'], ['— Dört yüz.', 'Four hundred.', 'أربعمئة.'], ['— Aradığım kitap o değilmiş.', 'It seems that isn’t the book I was looking for.', 'يبدو أنه ليس الكتاب الذي أبحث عنه.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['İlk maaşımla aldığım ayakkabıları on yıl geçmesine rağmen hâlâ saklıyorum.', 'I still keep the shoes I bought with my first salary although ten years have passed.', 'ما زلت أحتفظ بالحذاء الذي اشتريته بأول راتب رغم مرور عشر سنوات.'], ['Tanıştığımız günü, oturduğumuz masayı, hatta içtiğimiz çayı bile hatırlıyorum.', 'I remember the day we met, the table we sat at, even the tea we drank.', 'أتذكر يوم تعارفنا والطاولة التي جلسنا إليها وحتى الشاي الذي شربناه.']] }
],
coreNote: ['Words for buying, saving and wanting.', 'كلمات الشراء والتوفير والرغبة.'],
core: [
  { h: ['Money', 'المال'], w: [['tasarruf etmek', [['tasarruf', 'saving', 'توفير']], [['enerjiden tasarruf etmek', 'to save energy', 'توفير الطاقة']]], ['abonelik', [['abone olmak', 'to subscribe', 'يشترك']], [['aboneliği iptal etmek', 'to cancel a subscription', 'إلغاء الاشتراك']]], ['yok satmak', [['yok satıyor', 'it’s selling out', 'ينفد من السوق']], [['bir haftada yok satmak', 'to sell out in a week', 'ينفد في أسبوع']]], ['risk almak', [['risk alma', 'don’t take risks', 'لا تخاطر']], [['büyük bir risk almak', 'to take a big risk', 'مخاطرة كبيرة']]]] },
  { h: ['Wanting', 'الرغبة'], w: [['dürtü', [['dürtüyle', 'on impulse', 'باندفاع']], [['ani bir dürtü', 'a sudden urge', 'رغبة مفاجئة']]], ['takıntı', [['takıntım var', 'I’m obsessed', 'لدي هوس']], [['temizlik takıntısı', 'an obsession with cleaning', 'هوس النظافة']]], ['bilinçli', [['bilinçsiz', 'unaware', 'غير واعٍ']], [['bilinçli tüketici', 'a conscious consumer', 'مستهلك واعٍ']]]] },
  { h: ['Deciding', 'القرار'], w: [['öncelik vermek', [['öncelik', 'priority', 'أولوية']], [['ailesine öncelik vermek', 'to give priority to one’s family', 'إعطاء الأولوية للعائلة']]], ['ele almak', [['ele aldık', 'we dealt with it', 'تناولناه']], [['bir konuyu ele almak', 'to take up a subject', 'تناول موضوع']]], ['yönelmek', [['yöneldi', 'he turned to', 'اتجه إلى']], [['kapıya yönelmek', 'to head for the door', 'التوجه إلى الباب']]]] }
],
extra: [['sepet', 'basket', 'سلة'], ['etiket', 'price tag', 'بطاقة السعر'], ['indirim', 'discount', 'تخفيض'], ['ihtiyaç', 'need', 'حاجة'], ['istek', 'wish, want', 'رغبة'], ['maaş', 'salary', 'راتب'], ['taksit', 'instalment', 'قسط'], ['bildirim', 'notification', 'إشعار']],
guided: [
  ['match', [['okuyan çocuk', 'the child who reads · الطفل الذي يقرأ'], ['okuduğum kitap', 'the book I read · الكتاب الذي قرأته'], ['okuyacağım kitap', 'the book I’m going to read · الكتاب الذي سأقرؤه'], ['okuduğun kitap', 'the book you read · الكتاب الذي قرأتَه'], ['okumadığım kitap', 'the book I haven’t read · الكتاب الذي لم أقرأه']], 'Match the phrase with its meaning.', 'صل العبارة بمعناها.'],
  ['fill', 'Senin en çok sevdiğ___ yemek ne?', 'in', 'ending, sen', 'sevdiğ-in.', 'sevdiğ-in.', { stem: 'sevdiğ', skill: 'form', hint: ['senin … shows the person.', '‏senin … تدل على الشخص.'], see: ['Bana verdiğin kitabı bitirdim.', 'I’ve finished the book you gave me.', 'أنهيت الكتاب الذي أعطيتني إياه.'] }],
  ['mc', 'Bana çiçek ___ adam eski öğretmenim.', ['veren', 'verdiğim', 'verdiği'], 0, 'The man gave: -en.', 'الرجل هو من أعطى: ‎-en.', { skill: 'which', hint: ['Who gave the flowers?', 'مَن أعطى الزهور؟'], no: { 'verdiğim': ['Then I gave.', 'عندها أنا من أعطى.'], 'verdiği': ['Then somebody else gave.', 'عندها أعطى شخص آخر.'] } }],
  ['mc', 'Çiçek ___ adam eski öğretmenim. (ben verdim)', ['verdiğim', 'veren', 'verdim'], 0, 'I gave: -diğim.', 'أنا من أعطى: ‎-diğim.', { skill: 'which', hint: ['The man did nothing.', 'الرجل لم يفعل شيئًا.'], no: { 'veren': ['Then the man gave.', 'عندها الرجل هو من أعطى.'], 'verdim': ['No plain past before a noun.', 'لا ماضي بسيط قبل اسم.'] } }],
  ['order', 'Annemin yaptığı çorbayı çok özledim.', 'I miss the soup my mother makes very much.', 'اشتقت كثيرًا إلى الحساء الذي تصنعه أمي.', { hint: ['Whose cooking, what, then the feeling.', 'مَن صنع، ماذا، ثم الشعور.'] }],
  ['fill', 'Yarın gideceğ___ yer çok uzak. (biz)', 'imiz', 'ending, biz', 'gideceğ-imiz.', 'gideceğ-imiz.', { stem: 'gideceğ', skill: 'form', hint: ['As in evimiz.', 'كما في evimiz.'] }],
  ['suf', 'Ali___ aldığı araba çok eski.', '’nin', ['’nin', '’yi', '’ye', '’nın'], 'The doer takes -(n)In: Ali’nin.', 'الفاعل يأخذ ‎-(n)In: ‏Ali’nin.', { stem: 'Ali', skill: 'form', hint: ['As in “Ali’s car”.', 'كما في «سيارة علي».'], no: { '’yi': ['That is an object.', 'هذه مفعول به.'], '’ye': ['That is a direction.', 'هذه اتجاه.'] } }],
  ['mc', 'Arkadaşın pahalı bir mont istiyor. İyi bir soru: …', ['Geçen yıl aldığın montu neden giymiyorsun?', 'Geçen yıl alan mont nerede?', 'Paran yok ki!'], 0, 'A question that makes one think.', 'سؤال يدعو إلى التفكير.', { skill: 'which', hint: ['She bought a coat last year.', 'اشترت معطفًا العام الماضي.'], no: { 'Geçen yıl alan mont nerede?': ['The coat bought nothing.', 'المعطف لم يشترِ شيئًا.'], 'Paran yok ki!': ['That only hurts.', 'هذه تجرح فقط.'] } }]
],
practice: [
  ['do', 'Turn it into “the … that I …”', 'حوّلها إلى «الـ… الذي …» (أنا)', 'Film izledim.', 'izlediğim film|benim izlediğim film', 'izle-diğ-im film.', '‏izle-diğ-im film.', { skill: 'form' }],
  ['do', 'Turn it into “the … that Ayşe …”', 'حوّلها إلى «الـ… الذي …» (عائشة)', 'Ayşe mektup yazdı.', 'Ayşe’nin yazdığı mektup', 'Ayşe’nin yaz-dığ-ı.', '‏Ayşe’nin yaz-dığ-ı.', { skill: 'form' }],
  ['do', 'Make one sentence', 'اجعلهما جملة واحدة', 'Geçen hafta bir ceket aldım. Ceket çok güzel.', 'Geçen hafta aldığım ceket çok güzel.|Benim geçen hafta aldığım ceket çok güzel.', 'aldığım ceket.', '‏aldığım ceket.', { skill: 'form' }],
  ['do', 'Make one sentence', 'اجعلهما جملة واحدة', 'Bir kadın beni aradı. Kadın avukat.', 'Beni arayan kadın avukat.', 'The woman called: arayan.', 'المرأة اتصلت: ‏arayan.', { skill: 'which' }],
  ['fill', 'Yaşadığ___ şehir çok kalabalık. (ben)', 'ım', 'ending, ben', 'yaşadığ-ım.', 'yaşadığ-ım.', { stem: 'yaşadığ', skill: 'form' }],
  ['fill', 'Bilme___ kelimeleri deftere yazıyorum. (ben)', 'diğim', 'that I don’t know', 'bilme-diğ-im.', 'bilme-diğ-im.', { skill: 'form' }],
  ['tr', 'the city I live in', 'المدينة التي أعيش فيها', 'yaşadığım şehir|benim yaşadığım şehir|oturduğum şehir', { skill: 'form' }],
  ['tr', 'the people who live in this city', 'الناس الذين يعيشون في هذه المدينة', 'bu şehirde yaşayan insanlar|bu şehirde yaşayanlar', { skill: 'which' }],
  ['tr', 'Who was the man you were talking to? (sen, konuşmak)', 'مَن الرجل الذي كنت تتحدث معه؟', 'Konuştuğun adam kimdi?|Senin konuştuğun adam kimdi?|Konuştuğun adam kim?', { skill: 'form' }],
  ['fix', 'Ben okuduk kitap çok ilginç.', 'Benim okuduğum kitap çok ilginç.|Okuduğum kitap çok ilginç.', 'benim oku-duğ-um.', '‏benim oku-duğ-um.', { skill: 'form' }],
  ['fix', 'Dedem yapan masa hâlâ sağlam.', 'Dedemin yaptığı masa hâlâ sağlam.', 'Grandfather made it, not the table.', 'الجد صنعها لا الطاولة.', { skill: 'which' }],
  ['build', 'siz / dün / ye- / tatlı / kim / yap- (geçmiş)', 'Sizin dün yediğiniz tatlıyı kim yaptı?|Dün yediğiniz tatlıyı kim yaptı?', 'Ask who made the dessert they ate yesterday.', 'اسأل مَن صنع الحلوى التي أكلوها أمس.', { skill: 'form' }]
],
dictation: [['Bana verdiğin kitabı bitirdim.', 'I’ve finished the book you gave me.', 'أنهيت الكتاب الذي أعطيتني إياه.'], ['Yaşadığım şehir çok kalabalık.', 'The city I live in is very crowded.', 'المدينة التي أعيش فيها مزدحمة جدًا.'], ['En çok sevdiğin renk ne?', 'What colour do you like most?', 'ما اللون الذي تحبه أكثر؟']],
readMore: [
  ['mc', '“Kötü günlerime birer bant yapıştırmışım.” What does she mean?', [['She bought clothes to feel better', 'اشترت الملابس لتشعر بتحسن'], ['She was often injured', 'كانت تُجرح كثيرًا'], ['Her clothes were torn', 'كانت ملابسها ممزقة']], 0, 'A plaster covers, but does not heal.', 'الضمادة تغطي ولا تشفي.', { plain: true, pr: '\u200e“Kötü günlerime birer bant yapıştırmışım.”\u200e ماذا تقصد؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', 'What helped her most?', [['Naming the feeling behind each wish', 'تسمية الشعور خلف كل رغبة'], ['A cheaper shop', 'متجر أرخص'], ['A bigger wardrobe', 'خزانة أكبر']], 0, '“Kırmızı bot, yalnızlık.”', '«Kırmızı bot, yalnızlık.»', { plain: true, pr: 'ما الذي ساعدها أكثر؟', ask: ['Main idea', 'الفكرة الرئيسية'] }]
],
summary: { task: ['Close the text. What was in the wardrobe, what rule did she make, how did it end? Five sentences with three -DIK forms.', 'أغلق النص. ماذا كان في الخزانة وما القاعدة وكيف انتهى الأمر؟ خمس جمل مع ثلاث صيغ ‎-DIK.'], model: 'Yazar dolabında hiç giymediği otuz bir parça buldu. Bunları kötü günlerinde almış. Altı ay yeni giysi almadı ve almak istediği her şeyi bir deftere yazdı. Biriktirdiği parayla annesiyle Bozcaada’ya gitti. Mavi ceketi ise terfi ettiği gün giydi.' },
mission: { title: ['Five things from my room', 'خمسة أشياء من غرفتي'], task: ['Choose five things around you. Say who gave them, when you got them or what you do with them. Aloud first, then in writing.', 'اختر خمسة أشياء حولك. قل مَن أعطاك إياها أو متى حصلت عليها أو ماذا تفعل بها. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['Three things with -DIğIm / -DIğI', 'ثلاثة أشياء بـ ‎-DIğIm / -DIğI'], ['One person who gave you something: -(y)An', 'شخص أعطاك شيئًا: ‎-(y)An'], ['One thing you are going to use: -(y)AcAğIm', 'شيء ستستخدمه: ‎-(y)AcAğIm'], ['One thing you never use, and why you keep it', 'شيء لا تستخدمه أبدًا ولماذا تحتفظ به'], ['Which one would you save first?', 'أيها تنقذ أولًا؟']],
  model: 'Masamda her sabah çay içtiğim eski bir bardak var. Onu bana ilk Türkçe öğretmenim verdi. Duvarda, kardeşimin çektiği bir fotoğraf asılı: Doğduğum köy, kar altında. Bana bu halıyı satan adam çok komikti, bir saat pazarlık yaptık. Dolapta hiç kullanmadığım bir gitar duruyor; bir gün çalacağım gitar o! Yangın çıksa önce fotoğrafı alırım. Çünkü bardağın yenisi bulunur, ama o gün bir daha gelmez.' },
aloud: ['Bana verdiğin kitabı bitirdim.', 'En çok sevdiğin yemek ne?', 'Annemin yaptığı börek harika.', 'Kalacağımız otel nerede?'],
auto: { min: 60, need: [['any', 3, 'dığım|diğim|duğum|düğüm|tığım|tiğim|tuğum|tüğüm|dığı|diği|duğu|düğü|tığı|tiği|tuğu|tüğü|dığın|diğin', '-DIğIm / -DIğI three times', '‎-DIğIm / -DIğI ثلاث مرات'], ['any', 1, 'acağım|eceğim|acağı|eceği|an|en', '-(y)AcAğIm or -(y)An', '‎-(y)AcAğIm أو ‎-(y)An']] },
slips: [
  { who: 'ar', bad: 'okuduğum onu kitap', good: 'okuduğum kitap', why: ['Arabic adds a pronoun (qaraʾtuhu). Turkish does not.', 'العربية تضيف ضميرًا (قرأتُه)، والتركية لا.'] },
  { who: 'en', bad: 'ben okudum kitap', good: 'okuduğum kitap', why: ['“The book I read” needs -duğ- + person.', '«الكتاب الذي قرأته» يحتاج ‎-duğ- + الشخص.'] },
  { who: 'all', bad: 'Ali aldığı araba', good: 'Ali’nin aldığı araba', why: ['The doer takes -(n)In.', 'الفاعل يأخذ ‎-(n)In.'] },
  { who: 'all', bad: 'içinde yaşadığım şehirde güzel', good: 'yaşadığım şehir güzel', why: ['No “in” for the place itself.', 'لا «في» للمكان نفسه.'] }
],
test: [
  ['mc', 'Dün bize yemek ___ kadın kim?', ['yapan', 'yaptığı', 'yaptığımız'], 0, 'The woman cooked.', 'المرأة هي من طبخت.', { skill: 'which' }],
  ['mc', 'Bizim ___ ev çok küçüktü.', ['oturduğumuz', 'oturan', 'oturduk'], 0, 'We lived there.', 'نحن سكنّا هناك.', { skill: 'which' }],
  ['mc', 'Yazın ___ kitapları şimdiden seçtim.', ['okuyacağım', 'okuduğum', 'okuyan'], 0, 'Still to come.', 'لم يأتِ بعد.', { skill: 'form' }],
  ['fill', 'Onun söylediğ___ her şeye inanma.', 'i', 'ending, o', 'söylediğ-i.', 'söylediğ-i.', { stem: 'söylediğ', skill: 'form' }],
  ['suf', 'Babam___ çalıştığı fabrika kapandı.', 'ın', ['ın', 'in', 'ı', 'a'], 'The doer takes -ın: babam-ın.', 'الفاعل يأخذ ‎-ın: ‏babam-ın.', { stem: 'babam', skill: 'form', no: { 'ı': ['That is an object.', 'هذه مفعول به.'], 'a': ['That is a direction.', 'هذه اتجاه.'] } }],
  ['do', 'Make one sentence', 'اجعلهما جملة واحدة', 'Bana bir hediye aldın. Hediye çok güzel.', 'Bana aldığın hediye çok güzel.|Senin bana aldığın hediye çok güzel.', 'aldığın hediye.', '‏aldığın hediye.', { skill: 'form' }],
  ['tr', 'the day we met', 'يوم تعارفنا', 'tanıştığımız gün|bizim tanıştığımız gün', { skill: 'form' }],
  ['tr', 'I didn’t like the film we watched yesterday.', 'لم يعجبني الفيلم الذي شاهدناه أمس.', 'Dün izlediğimiz filmi beğenmedim.|Dün izlediğimiz filmi sevmedim.|Bizim dün izlediğimiz filmi beğenmedim.', { skill: 'form' }],
  ['fix', 'Selin alan çanta çok pahalı.', 'Selin’in aldığı çanta çok pahalı.', 'Selin bought it.', 'سيلين اشترتها.', { skill: 'which' }],
  ['fix', 'Sen tanıdığım adam geldi. (sen tanıyorsun)', 'Senin tanıdığın adam geldi.|Tanıdığın adam geldi.', 'senin tanı-dığ-ın.', '‏senin tanı-dığ-ın.', { skill: 'form' }]
],
recall: [['I’ve finished the book you gave me. (sen)', 'أنهيت الكتاب الذي أعطيتني إياه.', 'Bana verdiğin kitabı bitirdim.'], ['the city I live in', 'المدينة التي أعيش فيها', 'yaşadığım şehir'], ['the bag that Ayşe bought', 'الحقيبة التي اشترتها عائشة', 'Ayşe’nin aldığı çanta'], ['the hotel we’re going to stay at', 'الفندق الذي سنقيم فيه', 'kalacağımız otel'], ['What colour do you like most? (sen)', 'ما اللون الذي تحبه أكثر؟', 'En çok sevdiğin renk ne?'], ['the girl who loves me', 'الفتاة التي تحبني', 'beni seven kız'], ['to cancel a subscription', 'إلغاء الاشتراك', 'aboneliği iptal etmek']],
skills: { form: ['the form and the person', 'الصيغة والشخص'], which: ['-(y)An or -DIK', '‎-(y)An أم ‎-DIK'] }
});
