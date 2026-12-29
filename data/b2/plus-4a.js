/* B2 · 4A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b2-4a', {
tag: 'b2-an', min: 100, sittings: 3,
can: [['Say “the person who …, the thing that …”', 'أن تقول «الذي …، التي …»'], ['Use olan with var and with nouns', 'أن تستخدم olan مع var ومع الأسماء'], ['Find somebody in a crowd by describing them', 'أن تجد شخصًا في الزحام بوصفه'], ['Describe clothes', 'أن تصف الملابس']],
warm: [
  ['b2-ana-kadar', ['fill', 'Sen gel___ kadar bekledim.', 'ene', 'until', 'gel-ene.', 'gel-ene.', { stem: 'gel' }]],
  ['b2-sanki', ['mc', 'Bizi ___ gibi yaptı.', ['görmemiş', 'gördü', 'görmedi'], 0, 'He pretended not to have seen us.', 'تظاهر بأنه لم يرنا.', { no: { 'gördü': ['Pretending needs -mIş.', 'التظاهر يحتاج ‎-mIş.'], 'görmedi': ['Pretending needs -mIş.', 'التظاهر يحتاج ‎-mIş.'] } }]],
  ['a1-tamlama', ['tr', 'the woman’s red bag', 'حقيبة المرأة الحمراء', 'kadının kırmızı çantası']]
],
intro: {
  title: 'Şapka takan kim?', en: 'Who is the one wearing the hat?', ar: 'مَن الذي يلبس القبعة؟',
  scene: ['A wedding. Omar knows nobody. Hana knows everybody.', 'حفل زفاف. لا يعرف عمر أحدًا، وتعرف هنا الجميع.'],
  lines: [
    ['Omar', 'Şu büyük şapka takan kadın kim?', 'Who is that woman wearing the big hat?', 'مَن تلك المرأة التي تلبس القبعة الكبيرة؟'],
    ['Hana', 'O, gelinin teyzesi. Yanında duran adam da kocası.', 'That’s the bride’s aunt. And the man standing next to her is her husband.', 'هي خالة العروس. والرجل الواقف بجانبها زوجها.'],
    ['Omar', 'Peki pastanın yanında ağlayan çocuk?', 'And the child crying next to the cake?', 'والطفل الذي يبكي بجانب الكعكة؟'],
    ['Hana', 'Pasta isteyen çocuk! Benim yeğenim.', 'The child who wants cake! My nephew.', 'الطفل الذي يريد الكعك! ابن أختي.'],
    ['Omar', 'Bana bakıp gülen uzun boylu adam kim? Beni tanıyor mu?', 'Who’s the tall man who is looking at me and laughing? Does he know me?', 'مَن الرجل الطويل الذي ينظر إليّ ويضحك؟ هل يعرفني؟'],
    ['Hana', 'Hayır, ama ceketine bak: Damatla aynı ceket!', 'No, but look at your jacket: the same one as the groom’s!', 'لا، لكن انظر إلى سترتك: السترة نفسها التي على العريس!']
  ],
  notice: [
    ['mc', '“ağlayan çocuk”: who is crying?', [['the child', 'الطفل'], ['somebody else', 'شخص آخر'], ['nobody', 'لا أحد']], 0, 'The noun after -an does it.', 'الاسم الذي بعد ‎-an هو الفاعل.', { plain: true, pr: '\u200e“ağlayan çocuk”: مَن يبكي؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Uzun boylu adam neden gülüyor?', ['Omar’ın ceketi damadın ceketiyle aynı.', 'Omar’ı tanıyor.', 'Pasta yiyor.'], 0, '“Damatla aynı ceket!”', '«Damatla aynı ceket!»']
  ]
},
rules: [
  { h: ['The one who does it: -(y)An', 'الذي يفعل: ‎-(y)An'],
    p: [['Kadın gülüyor. → gülen kadın, the woman who is laughing. Verb + -an / -en, after a vowel -yan / -yen. It stands BEFORE the noun, like an adjective: kırmızı ceket, gülen kadın.', '‏Kadın gülüyor. ← gülen kadın المرأة التي تضحك. الفعل + ‎-an / -en، وبعد حركة ‎-yan / -yen. وتقف قبل الاسم كالصفة: ‏kırmızı ceket, gülen kadın.'], ['No person and no tense: gelen adam = the man who comes, came or is coming.', 'بلا شخص ولا زمن: ‏gelen adam = الرجل الذي يأتي أو أتى.']],
    parts: [[[['gül', 's', 'laugh', 'يضحك'], ['en', 'n', 'who', 'الذي'], [' kadın', 's', 'woman', 'امرأة']], 'the woman who is laughing', 'المرأة التي تضحك']],
    build: { ends: ['an', 'en', 'yan', 'yen'], words: [['konuş', 'an'], ['gel', 'en'], ['uyu', 'yan'], ['bekle', 'yen'], ['tak', 'an'], ['iste', 'yen']] },
    check: [['mc', 'Kapıda ___ çocuk kim?', ['bekleyen', 'bekliyor', 'bekledi'], 0, 'the child who is waiting.', 'الطفل الذي ينتظر.', { skill: 'form', no: { 'bekliyor': ['That ends a sentence; it can’t describe a noun.', 'هذه تنهي جملة ولا تصف اسمًا.'], 'bekledi': ['No tense before the noun.', 'لا زمن قبل الاسم.'] } }]] },
  { h: ['The whole part stands before the noun', 'كل الجزء يقف قبل الاسم'],
    p: [['Everything that belongs to it comes first: her gün işe otobüsle giden insanlar, people who go to work by bus every day. In Arabic and English it follows; in Turkish read backwards from the noun.', 'كل ما يتعلق بها يأتي أولًا: ‏her gün işe otobüsle giden insanlar الناس الذين يذهبون إلى العمل بالحافلة كل يوم. في العربية يأتي بعد الاسم، وفي التركية اقرأ من الاسم إلى الخلف.']],
    pair: [['Adam gazete okuyor.', 'The man is reading a newspaper.', 'الرجل يقرأ صحيفة.'], ['gazete okuyan adam', 'the man who is reading a newspaper', 'الرجل الذي يقرأ صحيفة']],
    check: [['mc', '“the woman who lives upstairs”: …', ['yukarıda oturan kadın', 'kadın yukarıda oturan', 'oturan yukarıda kadın'], 0, 'Place, verb, noun.', 'المكان ثم الفعل ثم الاسم.', { pr: '«المرأة التي تسكن في الأعلى»: …', skill: 'order', no: { 'kadın yukarıda oturan': ['The noun comes last.', 'الاسم يأتي أخيرًا.'], 'oturan yukarıda kadın': ['The place stands before the verb.', 'المكان يسبق الفعل.'] } }]] },
  { h: ['olan: with var, with nouns and adjectives', '‏olan: مع var والأسماء والصفات'],
    p: [['Evin bahçesi var. → bahçesi olan ev, a house that has a garden. yok → olmayan: bahçesi olmayan ev. Ablam doktor. → doktor olan ablam. Açık olan eczane.', '‏Evin bahçesi var. ← bahçesi olan ev بيت له حديقة. ‏yok ← olmayan: ‏bahçesi olmayan ev.‎ ‏Ablam doktor. ← doktor olan ablam. Açık olan eczane.']],
    check: [['mc', 'Arabası ___ komşumuz bizi götürdü.', ['olan', 'var', 'varan'], 0, 'In front of a noun var becomes olan.', '‏var ← olan للوصف.', { skill: 'olan', no: { 'var': ['var ends a sentence.', '‏var تنهي جملة.'], 'varan': ['That is from varmak, to arrive.', 'هذه من varmak «يصل».'] } }]] },
  { h: ['Not: -mAyAn', 'النفي: ‎-mAyAn'],
    p: [['uyumayan çocuk, the child who doesn’t sleep; Türkçe bilmeyen turist, a tourist who doesn’t know Turkish.', '‏uyumayan çocuk الطفل الذي لا ينام؛ ‏Türkçe bilmeyen turist سائح لا يعرف التركية.']],
    check: [['mc', 'Ben vejetaryenim. Et ___ insanlar için ne var?', ['yemeyen', 'yiyen', 'yemez'], 0, 'who don’t eat meat.', 'الذين لا يأكلون اللحم.', { skill: 'form', no: { 'yiyen': ['Then they do eat meat.', 'عندها يأكلون اللحم.'], 'yemez': ['That ends a sentence.', 'هذه تنهي جملة.'] } }]] },
  { h: ['Without a noun: the one who', 'بلا اسم: مَن'],
    p: [['The noun may fall away; then all endings go on -(y)An: Gelenler kim? Who are those who came? Bilene sor, ask one who knows. İsteyen var mı? Does anyone want some?', 'قد يسقط الاسم فتذهب كل اللواحق إلى ‎-(y)An: ‏Gelenler kim?‎ مَن الذين أتوا؟ ‏Bilene sor اسأل مَن يعرف. ‏İsteyen var mı?‎ هل من راغب؟']],
    check: [['mc', 'Çay ___ var mı?', ['isteyen', 'istiyor', 'ister'], 0, 'Is there anyone who wants tea?', 'هل هناك مَن يريد الشاي؟', { skill: 'olan', no: { 'istiyor': ['var mı needs a noun or -(y)An.', '‏var mı تحتاج اسمًا أو ‎-(y)An.'], 'ister': ['var mı needs a noun or -(y)An.', '‏var mı تحتاج اسمًا أو ‎-(y)An.'] } }]] }
],
graded: [
  { h: ['1. Who?', '1. مَن؟'], ex: [['Gülen kadın kim?', 'Who is the woman who is laughing?', 'مَن المرأة التي تضحك؟'], ['Kırmızı ceket giyen kadın benim teyzem.', 'The woman wearing the red jacket is my aunt.', 'المرأة التي تلبس السترة الحمراء خالتي.'], ['Telefon eden adam doktordu.', 'The man who phoned was a doctor.', 'الرجل الذي اتصل كان طبيبًا.']] },
  { h: ['2. olan, olmayan', '2. ‏olan, olmayan'], ex: [['Balkonu olan bir ev arıyoruz.', 'We’re looking for a flat that has a balcony.', 'نبحث عن بيت له شرفة.'], ['Bileti olmayanlar beklesin.', 'Those who have no ticket should wait.', 'لينتظر من لا تذكرة معهم.']] },
  { h: ['3. Questions', '3. أسئلة'], ex: [['Soru sormak isteyen var mı?', 'Is there anyone who wants to ask a question?', 'هل هناك مَن يريد أن يسأل؟'], ['Bu saatte açık olan bir eczane var mı?', 'Is there a pharmacy open at this hour?', 'هل هناك صيدلية مفتوحة في هذه الساعة؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Affedersiniz, Ankara’ya giden tren hangisi?', 'Excuse me, which is the train going to Ankara?', 'عفوًا، أي قطار يذهب إلى أنقرة؟'], ['— Şu mavi olan.', 'That blue one.', 'ذلك الأزرق.'], ['— O kalkıyor!', 'It’s leaving!', 'إنه يغادر!'], ['— O zaman Ankara’ya giden bir sonraki tren!', 'Then the next train going to Ankara!', 'إذن القطار التالي الذاهب إلى أنقرة!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Yanımda oturan yaşlı adam bütün yol boyunca bana gençliğini anlattı.', 'The old man sitting next to me told me about his youth the whole way.', 'حدثني الرجل العجوز الجالس بجانبي عن شبابه طوال الطريق.'], ['Türkçe öğrenmek isteyip vakti olmayan arkadaşlarım için kısa videolar hazırlıyorum.', 'I prepare short videos for my friends who want to learn Turkish but have no time.', 'أعد مقاطع قصيرة لأصدقائي الذين يريدون تعلم التركية ولا وقت لديهم.']] }
],
later: ['senin giydiğin ceket, the jacket you are wearing: here the jacket does nothing, you do. That form, -DIK, is the next lesson.', '‏senin giydiğin ceket السترة التي تلبسها أنت: السترة هنا لا تفعل شيئًا بل أنت. هذه الصيغة ‎-DIK في الدرس القادم.', [['giy', 's', 'wear', 'يلبس'], ['diğ', 'n', 'that', 'التي'], ['in', 'o', 'you', 'أنت'], [' ceket', 's', 'jacket', 'سترة']]],
coreNote: ['Clothes and style.', 'الملابس والأسلوب.'],
core: [
  { h: ['Clothes', 'الملابس'], w: [['kumaş', [['kumaşı', 'its fabric', 'قماشه']], [['pamuklu kumaş', 'cotton fabric', 'قماش قطني']]], ['örgü', [['örgü kazak', 'a knitted jumper', 'كنزة محبوكة']], [['örgü örmek', 'to knit', 'يحبك']]], ['puantiye', [['puantiyeli', 'with polka dots', 'منقّط']], [['puantiyeli elbise', 'a polka-dot dress', 'فستان منقط']]], ['tulum', [['tulumlu', 'in overalls', 'بلباس العمل']], [['tulum giymek', 'to wear overalls', 'لبس الأفرول']]]] },
  { h: ['Style', 'الأسلوب'], w: [['moda', [['modaya uygun', 'fashionable', 'على الموضة']], [['modası geçmek', 'to go out of fashion', 'تنتهي موضته']]], ['şık', [['çok şıksın', 'you look very smart', 'أنت أنيق جدًا']], [['şık giyinmek', 'to dress smartly', 'التأنق']]], ['sade', [['sade kahve', 'coffee without sugar', 'قهوة بلا سكر']], [['sade bir elbise', 'a simple dress', 'فستان بسيط']]], ['stil', [['kendi stili', 'his own style', 'أسلوبه الخاص']], [['farklı bir stil', 'a different style', 'أسلوب مختلف']]]] },
  { h: ['Making', 'الصناعة'], w: [['tasarım', [['tasarımı', 'its design', 'تصميمه']], [['yeni bir tasarım', 'a new design', 'تصميم جديد']]], ['tasarımcı', [['tasarımcılar', 'designers', 'مصممون']], [['ünlü bir tasarımcı', 'a famous designer', 'مصمم مشهور']]], ['akım', [['yeni akım', 'the new trend', 'التيار الجديد']], [['bir akım başlatmak', 'to start a trend', 'إطلاق تيار']]]] }
],
extra: [['takmak', 'to wear (hat, glasses, ring)', 'يلبس (قبعة، نظارة، خاتم)'], ['cep', 'pocket', 'جيب'], ['yakışmak (-(y)A)', 'to suit', 'يليق بـ'], ['etek', 'skirt', 'تنورة'], ['boylu', 'of … height', 'ذو قامة'], ['yan, yanında', 'side, next to', 'جانب، بجانب'], ['bir sonraki', 'the next', 'التالي'], ['kalabalık', 'crowd; crowded', 'زحام؛ مزدحم']],
guided: [
  ['match', [['gülen çocuk', 'the child who laughs · الطفل الذي يضحك'], ['gülmeyen çocuk', 'the child who doesn’t laugh · الطفل الذي لا يضحك'], ['oyuncağı olan çocuk', 'the child who has a toy · الطفل الذي لديه لعبة'], ['oyuncağı olmayan çocuk', 'the child who has no toy · الطفل الذي لا لعبة لديه'], ['çocuk gülüyor', 'the child is laughing · الطفل يضحك']], 'Match the phrase with its meaning.', 'صل العبارة بمعناها.'],
  ['suf', 'Yolda yürü___ kadın bana gülümsedi.', 'yen', ['yen', 'yan', 'en', 'düğü'], 'yürü ends in ü: y + en.', 'تنتهي yürü بـ ü: ‏y + en.', { stem: 'yürü', skill: 'form', hint: ['Two vowels meet.', 'تلتقي حركتان.'], see: ['Gülen kadın kim?', 'Who is the woman who is laughing?', 'مَن المرأة التي تضحك؟'], no: { 'düğü': ['The woman herself is walking.', 'المرأة نفسها هي التي تمشي.'] } }],
  ['mc', 'Bana yardım ___ polise teşekkür ettim.', ['eden', 'etti', 'ediyor'], 0, 'the policeman who helped me.', 'الشرطي الذي ساعدني.', { skill: 'form', hint: ['A noun follows: polis.', 'يتبعها اسم: ‏polis.'], no: { 'etti': ['No tense before the noun.', 'لا زمن قبل الاسم.'], 'ediyor': ['That ends a sentence.', 'هذه تنهي جملة.'] } }],
  ['order', 'Bahçede oynayan çocuklar benim kardeşlerim.', 'The children playing in the garden are my brothers and sisters.', 'الأطفال الذين يلعبون في الحديقة إخوتي.', { hint: ['Where, doing what, who … are what.', 'أين، ماذا يفعلون، مَن … هم مَن.'] }],
  ['fill', 'Asansörü ol___ bir bina istiyorum. (yok ✗)', 'an', 'that has', 'asansörü olan.', '‏asansörü olan.', { stem: 'ol', skill: 'olan', hint: ['var in front of a noun.', '‏var أمام اسم.'] }],
  ['mc', '“the man who is drinking coffee by the window”: …', ['pencerenin yanında kahve içen adam', 'adam pencerenin yanında kahve içen', 'kahve içen pencerenin adam'], 0, 'Place, thing, verb, man.', 'المكان، الشيء، الفعل، الرجل.', { pr: '«الرجل الذي يشرب القهوة بجانب النافذة»: …', skill: 'order', hint: ['The noun comes last.', 'الاسم يأتي أخيرًا.'], no: { 'adam pencerenin yanında kahve içen': ['adam must be the last word.', 'يجب أن تكون adam آخر كلمة.'], 'kahve içen pencerenin adam': ['The place got lost.', 'ضاع المكان.'] } }],
  ['fill', 'Gözlük takma___lar öne gelsin.', 'yan', 'those who don’t', 'takma-yan-lar.', 'takma-yan-lar.', { stem: 'takma', skill: 'form', hint: ['takma ends in a vowel.', 'تنتهي takma بحركة.'] }],
  ['mc', 'Pasta kaldı. Misafirlere ne sorarsın?', ['Bir dilim daha isteyen var mı?', 'Bir dilim daha istiyor var mı?', 'Kim yemedi?'], 0, 'Is there anyone who wants …?', 'هل هناك مَن يريد …؟', { skill: 'olan', hint: ['“anyone who wants”', '«مَن يريد»'], no: { 'Bir dilim daha istiyor var mı?': ['var mı needs -(y)An before it.', '‏var mı تحتاج ‎-(y)An قبلها.'], 'Kim yemedi?': ['That sounds like a police question.', 'هذه تبدو كسؤال شرطة.'] } }]
],
practice: [
  ['do', 'Turn it into “the … who …”', 'حوّلها إلى «الـ… الذي …»', 'Kız kitap okuyor.', 'kitap okuyan kız', 'oku-yan kız.', '‏oku-yan kız.', { skill: 'order' }],
  ['do', 'Turn it into “the … that …”', 'حوّلها إلى «الـ… الذي …»', 'Tren geç kaldı.', 'geç kalan tren', 'kal-an tren.', '‏kal-an tren.', { skill: 'form' }],
  ['do', 'Turn it into “a … that has …”', 'حوّلها إلى «… له …»', 'Otelin havuzu var.', 'havuzu olan otel|havuzu olan bir otel', 'var → olan.', '‏var ← olan.', { skill: 'olan' }],
  ['do', 'Make one sentence', 'اجعلهما جملة واحدة', 'Bir adam geldi. Adam seni soruyor.', 'Seni soran bir adam geldi.|Seni soran adam geldi.', 'seni soran bir adam.', '‏seni soran bir adam.', { skill: 'order' }],
  ['fill', 'Uyu___ köpeği uyandırma!', 'yan', 'that is sleeping', 'uyu-yan.', 'uyu-yan.', { stem: 'uyu', skill: 'form' }],
  ['fill', 'Bana mektup yaz___ kimse yok.', 'an', 'who writes', 'yaz-an.', 'yaz-an.', { stem: 'yaz', skill: 'form' }],
  ['tr', 'the child who is crying', 'الطفل الذي يبكي', 'ağlayan çocuk', { skill: 'form' }],
  ['tr', 'Is there anyone who speaks Arabic? (bilmek)', 'هل هناك مَن يعرف العربية؟', 'Arapça bilen var mı?|Arapça bilen biri var mı?|Arapça bilen kimse var mı?', { skill: 'olan' }],
  ['tr', 'the woman wearing glasses', 'المرأة التي تلبس نظارة', 'gözlük takan kadın|gözlüklü kadın', { skill: 'order' }],
  ['fix', 'Adam konuşan benim babam.', 'Konuşan adam benim babam.', 'The describing part comes first.', 'الجزء الواصف يأتي أولًا.', { skill: 'order' }],
  ['fix', 'Dün geldiyen misafir çok komikti.', 'Dün gelen misafir çok komikti.', 'gel-en, no tense.', '‏gel-en بلا زمن.', { skill: 'form' }],
  ['build', 'park / satranç / oyna- / yaşlılar / her gün / gel- (geniş zaman)', 'Parkta satranç oynayan yaşlılar her gün gelir.', 'Say that the old people who play chess in the park come every day.', 'قل إن المسنين الذين يلعبون الشطرنج في الحديقة يأتون كل يوم.', { skill: 'order' }]
],
dictation: [['Gülen kadın kim?', 'Who is the woman who is laughing?', 'مَن المرأة التي تضحك؟'], ['Balkonu olan bir ev arıyoruz.', 'We’re looking for a flat that has a balcony.', 'نبحث عن بيت له شرفة.'], ['Soru sormak isteyen var mı?', 'Is there anyone who wants to ask a question?', 'هل هناك مَن يريد أن يسأل؟']],
readMore: [
  ['mc', 'What does a pocket stand for in this text?', [['independence', 'الاستقلال'], ['wealth', 'الثراء'], ['fashion', 'الموضة']], 0, '“Cebi olmayan kadın, birinden bir şey ister.”', '«Cebi olmayan kadın, birinden bir şey ister.»', { plain: true, pr: 'إلى ماذا يرمز الجيب في هذا النص؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', 'Who understood the idea at once?', [['those who work with their hands', 'من يعملون بأيديهم'], ['the famous designer', 'المصمم المشهور'], ['the producer', 'المنتج']], 0, 'The cleaner and the nurses.', 'عاملة النظافة والممرضات.', { plain: true, pr: 'مَن فهم الفكرة فورًا؟', ask: ['Main idea', 'الفكرة الرئيسية'] }]
],
summary: { task: ['Close the text. Who are the women in this story? Describe four of them, each with -(y)An.', 'أغلق النص. مَن النساء في هذه القصة؟ صف أربعًا منهن، كل واحدة بـ ‎-(y)An.'], model: 'Zehra, moda okuyan bir öğrenci. Anneannesi, elbiselerine cep diken bir muhtardı. Savaşta fabrikada çalışan kadınlar tulum giydi. Salonun arkasında oturan temizlik görevlisi de bir elbise istedi. En sonunda gece çalışan hemşireler için sipariş geldi.' },
mission: { title: ['Lost in the crowd', 'ضائع في الزحام'], task: ['Look at a photo with many people, or a busy square. Describe five of them so well that a friend can find them. Aloud first, then in writing.', 'انظر إلى صورة فيها ناس كثيرون أو إلى ساحة مزدحمة. صف خمسة منهم بدقة حتى يجدهم صديقك. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['The place, in one sentence', 'المكان في جملة'], ['Four people with -(y)An', 'أربعة أشخاص بـ ‎-(y)An'], ['One with olan or olmayan', 'واحد بـ olan أو olmayan'], ['The one who interests you most, and why', 'مَن يثير اهتمامك أكثر ولماذا'], ['A question to your friend', 'سؤال لصديقك']],
  model: 'Meydanda büyük bir çeşme var. Çeşmenin önünde fotoğraf çeken iki turist duruyor. Bankta gazete okuyan yaşlı bir adam oturuyor. Yanında simit yiyen küçük bir kız var, onun kuşlara bakan bir köpeği de var. Şemsiyesi olmayan bir kadın yağmurda koşuyor. Beni en çok merak ettiren kişi, elinde çiçekle bekleyen genç adam. Saatine bakıp duruyor. Sence o kişi gelecek mi?' },
aloud: ['Gülen kadın kim?', 'Soru sormak isteyen var mı?', 'Balkonu olan bir ev arıyoruz.', 'Kırmızı ceket giyen kadın teyzem.'],
auto: { min: 55, need: [['any', 4, 'yan|yen|çeken|okuyan|giyen|duran|oturan|bakan|bekleyen|takan|koşan|gelen|gülen|satan|içen|olan', '-(y)An four times', '‎-(y)An أربع مرات'], ['any', 1, 'olan|olmayan', 'olan, olmayan', 'olan, olmayan']] },
slips: [
  { who: 'ar', bad: 'kadın ki gülüyor', good: 'gülen kadın', why: ['“Allatī taḍḥak” follows in Arabic; in Turkish it comes first, without a word for “who”.', '«التي تضحك» تتبع الاسم في العربية، وفي التركية تسبقه بلا كلمة «التي».'] },
  { who: 'en', bad: 'adam kim konuşuyor', good: 'konuşan adam', why: ['kim only asks. “Who” is the ending -an here.', '‏kim للسؤال فقط، و«الذي» هنا هي اللاحقة ‎-an.'] },
  { who: 'all', bad: 'arabası var adam', good: 'arabası olan adam', why: ['Before a noun var becomes olan.', 'قبل الاسم تصبح var ‏olan.'] },
  { who: 'all', bad: 'geliyoran adam', good: 'gelen adam', why: ['-(y)An goes on the bare verb.', '‎-(y)An على الفعل المجرد.'] }
],
test: [
  ['suf', 'Telefonda konuş___ kadın benim müdürüm.', 'an', ['an', 'en', 'yan', 'uyor'], 'konuş: u → a.', 'konuş: حركة u ← ‏a.', { stem: 'konuş', skill: 'form', no: { 'uyor': ['That ends a sentence.', 'هذه تنهي جملة.'] } }],
  ['mc', 'Parası ___ öğrenciler için burs var.', ['olmayan', 'yok', 'olmadı'], 0, 'who have no money.', 'الذين لا مال لديهم.', { skill: 'olan' }],
  ['mc', '“people who live in big cities”: …', ['büyük şehirlerde yaşayan insanlar', 'insanlar büyük şehirlerde yaşayan', 'yaşayan büyük şehirler insanlar'], 0, 'Where, verb, people.', 'أين، الفعل، الناس.', { pr: '«الناس الذين يعيشون في المدن الكبيرة»: …', skill: 'order' }],
  ['fill', 'Bu soruyu bil___ kimse var mı?', 'en', 'who knows', 'bil-en.', 'bil-en.', { stem: 'bil', skill: 'form' }],
  ['do', 'Turn it into “the … who …”', 'حوّلها إلى «الـ… الذي …»', 'Çocuk uyumuyor.', 'uyumayan çocuk', 'uyu-ma-yan.', 'uyu-ma-yan.', { skill: 'form' }],
  ['do', 'Make one sentence', 'اجعلهما جملة واحدة', 'Komşumuz var. Komşumuz keman çalıyor.', 'Keman çalan bir komşumuz var.|Keman çalan komşumuz var.', 'keman çalan bir komşumuz.', '‏keman çalan bir komşumuz.', { skill: 'order' }],
  ['tr', 'Who is the man who called?', 'مَن الرجل الذي اتصل؟', 'Arayan adam kim?|Telefon eden adam kim?|Arayan adam kimdi?|Telefon eden adam kimdi?', { skill: 'form' }],
  ['tr', 'a flat that has a garden', 'بيت له حديقة', 'bahçesi olan bir ev|bahçesi olan ev|bahçesi olan bir daire', { skill: 'olan' }],
  ['fix', 'Kız dans eden çok yetenekli.', 'Dans eden kız çok yetenekli.', 'The noun comes last.', 'الاسم يأتي أخيرًا.', { skill: 'order' }],
  ['fix', 'Doktor var komşum bana yardım etti.', 'Doktor olan komşum bana yardım etti.', 'Noun + olan.', 'اسم + olan.', { skill: 'olan' }]
],
recall: [['Who is the woman who is laughing?', 'مَن المرأة التي تضحك؟', 'Gülen kadın kim?'], ['Is there anyone who wants tea?', 'هل هناك مَن يريد الشاي؟', 'Çay isteyen var mı?'], ['a flat that has a balcony', 'بيت له شرفة', 'balkonu olan bir ev'], ['the train going to Ankara', 'القطار الذاهب إلى أنقرة', 'Ankara’ya giden tren'], ['the child who doesn’t sleep', 'الطفل الذي لا ينام', 'uyumayan çocuk'], ['It suits you very well. (sen)', 'يليق بك كثيرًا.', 'Sana çok yakışmış.'], ['to go out of fashion', 'تنتهي موضته', 'modası geçmek']],
skills: { form: ['the ending -(y)An', 'اللاحقة ‎-(y)An'], order: ['the order of the words', 'ترتيب الكلمات'], olan: ['olan; without a noun', '‏olan؛ وبلا اسم'] }
});
