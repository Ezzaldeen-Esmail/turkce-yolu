/* A1 · 4A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a1-4a', {
tag: 'a1-poss', min: 110, sittings: 4,
can: [['Introduce your family', 'أن تعرّف بعائلتك'], ['Say what is yours, his or ours', 'أن تقول ما لك وما له وما لنا'], ['Say what you have and do not have', 'أن تقول ما تملك وما لا تملك'], ['Use the right Turkish word for aunt and uncle', 'أن تستخدم الكلمة الصحيحة للخالة والعمة والخال والعم']],
warm: [
  ['a1-var-yok', ['tr', 'There are three rooms in the house.', 'في البيت ثلاث غرف.', 'Evde üç oda var.']],
  ['a1-numbers', ['fill', '— Kaç yaşında? — Yirmi beş ___.', 'yaşında', 'age', 'He is 25: yirmi beş yaşında.', 'عمره 25: ‏yirmi beş yaşında.', { hint: ['Look at the question.', 'انظر إلى السؤال.'] }]],
  ['a1-tobe', ['fix', 'Ben çok mutlu.', 'Ben çok mutluyum.', '“I am” needs -yum.', '«أنا» تحتاج ‎-yum.']]
],
intro: {
  title: 'Bu kim?', en: 'Who is this?', ar: 'من هذا؟',
  scene: ['Hana and Selin are looking at the photos on Hana’s phone.', 'تنظر هنا وسيلين إلى الصور في هاتف هنا.'],
  lines: [
    ['Selin', 'Bu kim? Çok güzel!', 'Who is this? She’s very pretty!', 'من هذه؟ جميلة جدًا!'],
    ['Hana', 'Ablam. Adı Sara, yirmi sekiz yaşında.', 'My older sister. Her name is Sara, she’s twenty-eight.', 'أختي الكبرى. اسمها سارة وعمرها ثمانية وعشرون.'],
    ['Selin', 'Yanındaki adam kocası mı?', 'Is the man next to her her husband?', 'هل الرجل بجانبها زوجها؟'],
    ['Hana', 'Hayır, o dayım! Annemin kardeşi. Çok komik.', 'No, that’s my uncle! My mother’s brother. He’s very funny.', 'لا، إنه خالي! أخو أمي. مضحك جدًا.'],
    ['Selin', 'Senin kardeşin var mı?', 'Do you have brothers or sisters?', 'هل لديك إخوة؟'],
    ['Hana', 'Bir ablam ve iki ağabeyim var. Senin?', 'I have an older sister and two older brothers. You?', 'لدي أخت كبرى وأخوان أكبر مني. وأنتِ؟'],
    ['Selin', 'Benim bir kardeşim var, Can. Bizim evimiz hep gürültülü!', 'I have one little brother, Can. Our home is always noisy!', 'لدي أخ واحد، جان. بيتنا صاخب دائمًا!']
  ],
  notice: [
    ['mc', 'ablam, dayım, kardeşim: what does the m at the end say?', [['it belongs to me', 'يخصني أنا'], ['it is many', 'هو جمع'], ['it is a question', 'هو سؤال']], 0, 'The m says “my”.', 'مثل ياء المتكلم في العربية: خالي، أختي.', { plain: true, pr: '‏ablam, dayım, kardeşim: ماذا يقول حرف m في الآخر؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Dayı kim?', [['the mother’s brother', 'أخو الأم'], ['the father’s brother', 'أخو الأب'], ['the older brother', 'الأخ الأكبر']], 0, '“O dayım! Annemin kardeşi.”', '«O dayım! Annemin kardeşi.»', { plain: true, pr: 'من هو dayı؟' }]
  ]
},
rules: [
  { h: ['My, your: the ending on the thing', 'لي، لك: اللاحقة على الشيء'],
    p: [['Turkish puts “my” at the end of the thing: ev-im. After a vowel only -m: araba-m.', 'التركية مثل العربية: «ـي» في آخر الكلمة: ‏ev-im بيتي. وبعد حركة ‎-m فقط: ‏araba-m سيارتي.'], ['Benim is not needed. Say it only to stress it: Benim telefonum, seninki değil. But never forget the ending.', '‏benim ليست ضرورية، نقولها للتأكيد فقط. أما اللاحقة فلا بد منها.']],
    table: { head: ['', 'ev', 'okul', 'araba'], rows: [['benim', 'evim', 'okulum', 'arabam'], ['senin', 'evin', 'okulun', 'araban'], ['onun', 'evi', 'okulu', 'arabası'], ['bizim', 'evimiz', 'okulumuz', 'arabamız'], ['sizin', 'eviniz', 'okulunuz', 'arabanız']] },
    build: { ends: ['ım', 'im', 'um', 'üm', 'm'], words: [['ev', 'im'], ['kız', 'ım'], ['okul', 'um'], ['göz', 'üm'], ['araba', 'm'], ['kardeş', 'im'], ['anne', 'm'], ['dost', 'um']] },
    check: [['suf', 'Benim telefon___ nerede?', 'um', ['ım', 'im', 'um', 'm'], 'telefon: o, and it ends in a consonant.', 'telefon: حركة o وتنتهي بحرف ساكن.', { stem: 'telefon', skill: 'form', hint: ['Does telefon end in a vowel? And which is the last vowel?', 'هل تنتهي telefon بحركة؟ وما آخر حركة؟'], no: { 'm': ['-m alone comes after a vowel: arabam.', '‎-m وحدها تأتي بعد حركة: ‏arabam.'] } }]] },
  { h: ['His, her: -I or -sI', 'له، لها: ‎-I أو ‎-sI'],
    p: [['After a consonant -ı, -i, -u, -ü: evi. After a vowel put s: arabası, annesi.', 'بعد حرف ساكن ‎-ı, -i, -u, -ü: ‏evi.‎ وبعد حركة نضع s: ‏arabası, annesi.'], ['Turkish has one form for his and her: annesi is “his mother” and “her mother”.', 'صيغة واحدة للمذكر والمؤنث: ‏annesi تعني «أمه» و«أمها».']],
    parts: [[[['anne', 's', 'mother', 'أم'], ['s', 'n', 'linking letter', 'حرف وصل'], ['i', 'o', 'his, her', 'ـه / ـها']], 'his mother, her mother', 'أمه / أمها'], [[['dost', 's', 'friend', 'صديق'], ['u', 'o', 'his, her', 'ـه / ـها']], 'his friend, her friend', 'صديقه / صديقها']],
    build: { ends: ['ı', 'i', 'u', 'ü', 'sı', 'si', 'su', 'sü'], words: [['ev', 'i'], ['oda', 'sı'], ['anne', 'si'], ['kız', 'ı'], ['okul', 'u'], ['göz', 'ü'], ['soru', 'su'], ['ütü', 'sü']] },
    check: [['suf', 'Yusuf ve baba___ balkonda.', 'sı', ['ı', 'sı', 'si', 'm'], 'baba ends in a vowel: s, then ı.', 'تنتهي baba بحركة: ‏s ثم ı.', { stem: 'baba', skill: 'his', hint: ['Two vowels would meet. Which letter stands between?', 'ستلتقي حركتان. ما الحرف بينهما؟'], no: { 'm': ['That is my father. The sentence is about Yusuf.', 'هذه «أبي»، والجملة عن يوسف.'] } }]] },
  { h: ['Having: var and yok', 'الامتلاك: var و yok'],
    p: [['There is no verb “to have”. Say “my … exists”: Bir kardeşim var, I have a brother. Arabam yok, I have no car.', 'لا يوجد فعل بمعنى «يملك». نقول «… ـي موجود»: ‏Bir kardeşim var‎ لدي أخ. ‏Arabam yok‎ ليس لدي سيارة.'], ['Asking: Kardeşin var mı?', 'للسؤال: ‏Kardeşin var mı?']],
    check: [['mc', 'You have an exam tomorrow. You say: …', ['Yarın sınavım var.', 'Yarın sınav varım.', 'Yarın sınavım varım.'], 0, 'The ending is on the thing, not on var.', 'اللاحقة على الشيء لا على var.', { pr: 'لديك امتحان غدًا فتقول: …', skill: 'have', no: { 'Yarın sınav varım.': ['Var never takes a person here. Put -ım on sınav.', '‏var لا تأخذ لاحقة هنا. ضع ‎-ım على sınav.'], 'Yarın sınavım varım.': ['Once is enough: on sınav.', 'مرة واحدة تكفي: على sınav.'] } }]] },
  { h: ['With a place: n after “his, her”', 'مع المكان: n بعد «ـه / ـها»'],
    p: [['My, your, our: the place ending simply follows: evimde, odanda. After his and her comes n: evinde, odasında.', 'مع «ـي، ـك، ـنا» نضيف لاحقة المكان مباشرة: ‏evimde, odanda.‎ وبعد «ـه / ـها» نضع n: ‏evinde, odasında.']],
    parts: [[[['oda', 's', 'room', 'غرفة'], ['m', 'o', 'my', 'ـي'], ['da', 'c', 'in', 'في']], 'in my room', 'في غرفتي'], [[['oda', 's', 'room', 'غرفة'], ['sı', 'o', 'his, her', 'ـه / ـها'], ['n', 'n', 'linking letter', 'حرف وصل'], ['da', 'c', 'in', 'في']], 'in his room, in her room', 'في غرفته / غرفتها']],
    check: [['mc', 'Selin is in the garden of her house: Selin …', ['bahçesinde', 'bahçeside', 'bahçemde'], 0, 'bahçe-si-n-de.', 'bahçe-si-n-de.', { pr: 'سيلين في حديقة بيتها: ‏Selin …', skill: 'place', no: { 'bahçeside': ['Almost: n is missing before -de.', 'تقريبًا: ينقص n قبل ‎-de.'], 'bahçemde': ['That is “in my garden”.', 'هذه «في حديقتي».'] } }]] },
  { h: ['Words that lose a vowel, and family names', 'كلمات تفقد حركة، وكلمات العائلة'],
    p: [['Some words of two syllables drop the second vowel: burun, burnum; ağız, ağzım; oğul, oğlum; şehir, şehrim.', 'بعض الكلمات ذات المقطعين تفقد الحركة الثانية: ‏burun, burnum; ağız, ağzım; oğul, oğlum; şehir, şehrim.'], ['Turkish, like Arabic, has two words for uncle and aunt: amca and hala on the father’s side, dayı and teyze on the mother’s side.', 'مثل العربية تمامًا: ‏amca عم، ‏hala عمة، ‏dayı خال، ‏teyze خالة.']],
    table: { head: ['Father’s side', 'Mother’s side'], rows: [['babaanne', 'anneanne'], ['amca', 'dayı'], ['hala', 'teyze']] },
    check: [['mc', 'Your mother’s sister is your …', ['teyze', 'hala', 'yenge'], 0, 'teyze: on the mother’s side.', '‏teyze: من جهة الأم.', { pr: 'أخت أمك هي …', skill: 'family', no: { 'hala': ['That is your father’s sister.', 'هذه أخت أبيك.'], 'yenge': ['That is your uncle’s wife.', 'هذه زوجة عمك أو خالك.'] } }]] }
],
graded: [
  { h: ['1. My family', '1. عائلتي'], ex: [['Annem öğretmen.', 'My mother is a teacher.', 'أمي معلمة.'], ['Kardeşimin adı Can.', 'My brother’s name is Can.', 'اسم أخي جان.'], ['Dedem köyde yaşıyor.', 'My grandfather lives in the village.', 'جدي يعيش في القرية.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Arabam yok.', 'I don’t have a car.', 'ليس لدي سيارة.'], ['Ablam evli değil.', 'My older sister is not married.', 'أختي الكبرى ليست متزوجة.'], ['Bugün vaktim yok.', 'I have no time today.', 'ليس لدي وقت اليوم.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Kardeşin var mı?', 'Do you have brothers or sisters?', 'هل لديك إخوة؟'], ['Annen nasıl?', 'How is your mother?', 'كيف حال أمك؟'], ['Eviniz nerede?', 'Where is your house?', 'أين بيتكم؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Oğlunuz kaç yaşında?', 'How old is your son?', 'كم عمر ابنكم؟'], ['— Beş yaşında. Adı Emir.', 'He’s five. His name is Emir.', 'عمره خمس سنوات واسمه أمير.'], ['— Maşallah! Çok tatlı.', 'Bless him! He’s so sweet.', 'ما شاء الله! لطيف جدًا.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Amcamın iki oğlu ve bir kızı var.', 'My uncle has two sons and a daughter.', 'لدى عمي ابنان وبنت.'], ['Selin odasında ders çalışıyor, annesi mutfakta.', 'Selin is studying in her room, her mother is in the kitchen.', 'سيلين تدرس في غرفتها وأمها في المطبخ.'], ['Ailem Ürdün’de yaşıyor ama teyzem İstanbul’da.', 'My family lives in Jordan, but my aunt is in İstanbul.', 'عائلتي تعيش في الأردن لكن خالتي في إسطنبول.']] }
],
coreNote: ['Learn each word with “my”, and think of a real person.', 'احفظ كل كلمة مع «ـي» وفكر في شخص حقيقي.'],
core: [
  { h: ['Close family', 'العائلة القريبة'], w: [['abla', [['ablam', 'my older sister', 'أختي الكبرى']], [['Abla, bakar mısınız?', 'friendly way to call a woman', 'نداء ودي لامرأة']]], ['ağabey', [['ağabeyim', 'my older brother', 'أخي الأكبر']], [['abi', 'how people say and write it', 'هكذا تُلفظ وتُكتب يوميًا']]], ['dede', [['dedem', 'my grandfather', 'جدي']], [['büyükbaba', 'the same: grandfather', 'المعنى نفسه: جد']]]] },
  { h: ['Aunts and uncles', 'الأعمام والأخوال'], w: [['amca', [['amcam', 'my father’s brother', 'عمي']], [['Amca, kaç lira?', 'friendly, to an older man', 'نداء ودي لرجل كبير']]], ['teyze', [['teyzem', 'my mother’s sister', 'خالتي']], [['Teyze, buyurun.', 'friendly, to an older woman', 'نداء ودي لامرأة كبيرة']]], ['dayı', [['dayım', 'my mother’s brother', 'خالي']], [['dayımın oğlu', 'my uncle’s son', 'ابن خالي']]]] }
],
extra: [['benim, senin, onun', 'my, your, his/her', 'ـي، ـك، ـه / ـها'], ['bizim, sizin, onların', 'our, your, their', 'ـنا، ـكم، ـهم'], ['yeğen', 'nephew, niece', 'ابن/بنت الأخ أو الأخت'], ['yanındaki', 'the one next to him/her', 'الذي بجانبه / بجانبها'], ['Maşallah!', 'said when you praise a child', 'ما شاء الله!'], ['vaktim yok', 'I have no time', 'ليس لدي وقت']],
guided: [
  ['match', [['benim', 'odam'], ['senin', 'odan'], ['onun', 'odası'], ['bizim', 'odamız'], ['sizin', 'odanız']], 'Match the owner with the form.', 'صل المالك بالصيغة.'],
  ['suf', 'Benim kedi___ çok tatlı.', 'm', ['m', 'im', 'si', 'n'], 'kedi ends in a vowel: only -m.', 'تنتهي kedi بحركة: ‎-m فقط.', { stem: 'kedi', skill: 'form', hint: ['Does kedi end in a vowel?', 'هل تنتهي kedi بحركة؟'], see: ['Arabam yeni.', 'My car is new.', 'سيارتي جديدة.'], no: { 'im': ['Two vowels would meet. One m is enough.', 'ستلتقي حركتان. m واحدة تكفي.'], 'si': ['That is his cat. Look at benim.', 'هذه «قطته». انظر إلى benim.'], 'n': ['That is your cat.', 'هذه «قطتك».'] } }],
  ['suf', 'Bizim okul___ çok büyük.', 'umuz', ['umuz', 'unuz', 'um', 'u'], 'bizim: okulumuz.', '‏bizim: okulumuz.', { stem: 'okul', skill: 'form', hint: ['Whose school? Look at the first word.', 'مدرسة من؟ انظر إلى أول كلمة.'], see: ['Evimiz küçük.', 'Our house is small.', 'بيتنا صغير.'], no: { 'unuz': ['That is your school (sizin).', 'هذه «مدرستكم».'], 'um': ['That is my school.', 'هذه «مدرستي».'], 'u': ['That is his school.', 'هذه «مدرسته».'] } }],
  ['suf', 'Can’ın abla___ avukat.', 'sı', ['ı', 'sı', 'm', 'mız'], 'abla ends in a vowel: -sı.', 'تنتهي abla بحركة: ‎-sı.', { stem: 'abla', skill: 'his', hint: ['Can’s sister: his. And abla ends in a vowel.', 'أخت جان: ‏«ـه». و abla تنتهي بحركة.'], see: ['Annesi doktor.', 'His mother is a doctor.', 'أمه طبيبة.'], no: { 'm': ['Not my sister: Can’s.', 'ليست أختي بل أخت جان.'], 'mız': ['Not our sister: Can’s.', 'ليست أختنا بل أخت جان.'] } }],
  ['mc', '— Kardeşin var mı? — Hayır, ___.', ['kardeşim yok', 'kardeşin yok', 'kardeş değilim'], 0, 'You answer about yourself: kardeşim.', 'تجيب عن نفسك: ‏kardeşim.', { skill: 'have', hint: ['The question says “your”. What does the answer say?', 'السؤال يقول «ـك». فماذا يقول الجواب؟'], no: { 'kardeşin yok': ['That says “you have no brother”.', 'هذه تعني «ليس لديك أخ».'], 'kardeş değilim': ['That says “I am not a brother”.', 'هذه تعني «أنا لست أخًا».'] } }],
  ['order', 'Benim iki kız kardeşim var.', 'I have two sisters.', 'لدي أختان.', { hint: ['Var comes last.', '‏var في الآخر.'] }],
  ['fill', 'Senin burn___ kırmızı, hasta mısın?', 'un', '“your”', 'burun loses its second u: burnun.', 'تفقد burun حركة u الثانية: ‏burnun.', { stem: 'burn', skill: 'form', hint: ['senin …; the vowel left in burn- is u.', '‏senin …؛ الحركة الباقية في burn- هي u.'] }],
  ['mc', 'Onun ___ çok kitap var.', ['odasında', 'odasıda', 'odada'], 0, 'oda-sı-n-da.', 'oda-sı-n-da.', { skill: 'place', hint: ['What comes between -sı and -da?', 'ماذا يأتي بين ‎-sı و ‎-da؟'], no: { 'odasıda': ['n is missing.', 'ينقص n.'], 'odada': ['Onun needs the ending -sı on the room.', '‏onun تحتاج إلى ‎-sı على الغرفة.'] } }]
],
practice: [
  ['fill', 'Benim baba___ çok çalışkan.', 'm', '“my”', 'After a vowel -m.', 'بعد حركة ‎-m.', { stem: 'baba', skill: 'form' }],
  ['fill', 'Sizin kız___ kaç yaşında?', 'ınız', '“your” (siz)', 'kız: ı, so -ınız.', 'kız: حركة ı إذن ‎-ınız.', { stem: 'kız', skill: 'form' }],
  ['fill', 'Selin ve kedi___ uyuyor.', 'si', '“her”', 'kedi + s + i.', 'kedi + s + i.', { stem: 'kedi', skill: 'his' }],
  ['do', 'Say that you have it', 'قل إنك تملكه', 'bir bisiklet', 'Bir bisikletim var.|Benim bir bisikletim var.', 'The ending on the thing, then var.', 'اللاحقة على الشيء ثم var.', { skill: 'have' }],
  ['do', 'Say that you do not have it', 'قل إنك لا تملكه', 'araba', 'Arabam yok.|Benim arabam yok.', 'araba-m yok.', 'araba-m yok.', { skill: 'have' }],
  ['do', 'Speak about her, not about yourself', 'تحدث عنها لا عن نفسك', 'Annem evimde.', 'Annesi evinde.|Onun annesi evinde.', 'anne-si, ev-i-n-de.', 'anne-si, ev-i-n-de.', { skill: 'place' }],
  ['tr', 'My older brother is an engineer.', 'أخي الأكبر مهندس.', 'Ağabeyim mühendis.|Benim ağabeyim mühendis.|Abim mühendis.', { skill: 'family' }],
  ['tr', 'Do you have a question? (sen)', 'هل لديك سؤال؟', 'Bir sorun var mı?|Sorun var mı?|Senin bir sorun var mı?', { skill: 'have' }],
  ['fix', 'Benim ev çok küçük.', 'Benim evim çok küçük.|Evim çok küçük.', 'Benim is not enough: evim.', '‏benim لا تكفي: ‏evim.', { skill: 'form' }],
  ['fix', 'Kerem arabasıda.', 'Kerem arabasında.', 'n between -sı and -da.', 'نضع n بين ‎-sı و ‎-da.', { skill: 'place' }],
  ['build', 'benim / teyze / üç / çocuk / var', 'Benim teyzemin üç çocuğu var.|Teyzemin üç çocuğu var.', 'Say that your aunt has three children. (Look at “Amcamın iki oğlu var”.)', 'قل إن لخالتك ثلاثة أطفال. ‏(انظر إلى ‏Amcamın iki oğlu var)', { skill: 'have' }]
],
dictation: [['Benim bir ablam var.', 'I have an older sister.', 'لدي أخت كبرى.'], ['Adınız ne?', 'What is your name?', 'ما اسمكم؟'], ['Annem ve babam evde.', 'My mother and father are at home.', 'أمي وأبي في البيت.']],
readMore: [
  ['mc', 'Why is Yusuf’s mother not in the photo?', [['She is taking it', 'هي التي تلتقطها'], ['She is at work', 'هي في العمل'], ['She is ill', 'هي مريضة']], 0, '“Fotoğrafı annem çekiyor!”', '«Fotoğrafı annem çekiyor!»', { plain: true, pr: 'لماذا لا تظهر أم يوسف في الصورة؟', ask: ['Read to the end', 'اقرأ حتى النهاية'] }],
  ['mc', 'Selin says “Yani sen dayısın!”. How does she know?', [['His sister has children', 'لأن لأخته أطفالًا'], ['His brother has children', 'لأن لأخيه أطفالًا'], ['He is old', 'لأنه كبير']], 0, 'For your sister’s children you are dayı.', 'أنت dayı (خال) لأولاد أختك.', { plain: true, pr: 'تقول سيلين \u200e“Yani sen dayısın!”\u200e. كيف عرفت؟', ask: ['Put two facts together', 'اجمع معلومتين'] }]
],
summary: { task: ['Close the text and write: who has a café, and who are the two boys?', 'أغلق النص واكتب: من لديه مقهى؟ ومن الولدان؟'], model: 'Yusuf’un halasının bir kafesi var. İki çocuk ablasının oğulları.' },
mission: { title: ['Three faces', 'ثلاثة وجوه'], task: ['Open a family photo on your phone and present three people aloud.', 'افتح صورة عائلية في هاتفك وعرّف بثلاثة أشخاص بصوت عالٍ.'],
  steps: [['Who is it? Bu benim …', 'من هو؟ ‏Bu benim …'], ['Name and age', 'الاسم والعمر'], ['Job, or school', 'العمل أو المدرسة'], ['One word about the character', 'كلمة عن شخصيته'], ['Something this person has: … var', 'شيء يملكه: ‏… var']],
  model: 'Bu benim ablam. Adı Sara, yirmi sekiz yaşında. O doktor, çok çalışkan. Bir kedisi var. Bu da dayım. Dayım çok komik, iki çocuğu var. Bu annem. Annem ev hanımı, yemekleri harika!' },
aloud: ['Bir ablam ve iki ağabeyim var.', 'Kardeşin var mı?', 'Bugün vaktim yok.', 'Annesi doktor, babası öğretmen.'],
auto: { min: 25, need: [['any', 1, 'var|yok', 'var or yok', '‏var أو yok'], ['any', 1, 'annem|babam|ablam|ağabeyim|kardeşim|dedem|amcam|dayım|teyzem|halam|eşim|kızım|oğlum', 'a family word with “my”', 'كلمة عائلة مع «ـي»']] },
slips: [
  { who: 'ar', bad: 'anne benim', good: 'annem', why: ['“My” is an ending: anne-m.', '«ـي» لاحقة ملتصقة كما في العربية: ‏anne-m.'] },
  { who: 'en', bad: 'benim anne', good: 'benim annem', why: ['Benim alone is not enough.', '‏benim وحدها لا تكفي.'] },
  { who: 'all', bad: 'Ben bir araba var.', good: 'Benim bir arabam var.', why: ['Owner benim, and -m on the thing.', 'المالك benim، و ‎-m على الشيء.'] },
  { who: 'all', bad: 'onun annei', good: 'onun annesi', why: ['s between two vowels.', 'نضع s بين حركتين.'] },
  { who: 'all', bad: 'burunum', good: 'burnum', why: ['The second vowel falls away.', 'تسقط الحركة الثانية.'] }
],
test: [
  ['suf', 'Benim saat___ bozuk.', 'im', ['ım', 'im', 'm', 'i'], 'saat is an exception and takes i.', '‏saat استثناء ويأخذ i.', { skill: 'form', stem: 'saat', no: { 'i': ['That is his watch.', 'هذه «ساعته».'], 'm': ['saat ends in a consonant.', 'تنتهي saat بحرف ساكن.'] } }],
  ['suf', 'Ayşe’nin araba___ kırmızı.', 'sı', ['ı', 'sı', 'si', 'm'], 'araba + s + ı.', 'araba + s + ı.', { stem: 'araba', skill: 'his' }],
  ['fill', 'Bizim bahçe___ çok yeşil.', 'miz', '“our”', 'After a vowel -miz.', 'بعد حركة ‎-miz.', { stem: 'bahçe', skill: 'form' }],
  ['fill', 'Senin göz___ yeşil mi?', 'ün', '“your”', 'göz: ö, so -ün.', 'göz: حركة ö إذن ‎-ün.', { stem: 'göz', skill: 'form' }],
  ['mc', 'Babamın erkek kardeşi benim ___.', ['amcam', 'dayım', 'halam'], 0, 'The father’s brother: amca.', 'أخو الأب: ‏amca.', { skill: 'family' }],
  ['do', 'Say that you do not have it', 'قل إنك لا تملكه', 'para', 'Param yok.|Benim param yok.', 'para-m yok.', 'para-m yok.', { skill: 'have' }],
  ['tr', 'I have two cats.', 'لدي قطتان.', 'İki kedim var.|Benim iki kedim var.', { skill: 'have' }],
  ['tr', 'How old is your sister? (kız kardeş, sen)', 'كم عمر أختك؟', 'Kız kardeşin kaç yaşında?|Senin kız kardeşin kaç yaşında?', { skill: 'family' }],
  ['fix', 'Selin okuluda.', 'Selin okulunda.', 'n between -u and -da.', 'نضع n بين ‎-u و ‎-da.', { skill: 'place' }],
  ['fix', 'Bizim ev dördüncü katta.', 'Bizim evimiz dördüncü katta.|Evimiz dördüncü katta.', 'In writing: evimiz. (In speech you also hear bizim ev.)', 'في الكتابة: ‏evimiz.‎ (وفي الكلام تسمع أيضًا bizim ev)', { skill: 'form' }]
],
recall: [['my mother, your mother, his mother', 'أمي، أمك، أمه', 'annem, annen, annesi'], ['I have a sister.', 'لدي أخت.', 'Bir kız kardeşim var.'], ['I have no time.', 'ليس لدي وقت.', 'Vaktim yok.'], ['Do you have a car? (sen)', 'هل لديك سيارة؟', 'Araban var mı?'], ['in his room', 'في غرفته', 'odasında'], ['our house', 'بيتنا', 'evimiz'], ['mother’s brother, father’s brother', 'خال، عم', 'dayı, amca']],
skills: { form: ['the ending for my, your, our', 'لاحقة ـي، ـك، ـنا'], his: ['his and her', 'ـه / ـها'], have: ['having', 'الامتلاك'], place: ['place after his, her', 'المكان بعد ـه / ـها'], family: ['family words', 'كلمات العائلة'] }
});
