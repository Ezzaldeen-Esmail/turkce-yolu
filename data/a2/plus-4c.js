/* A2 · 4C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a2-4c', {
tag: 'a2-diye', min: 100, sittings: 3,
can: [['Quote what somebody said', 'أن تنقل كلام شخص'], ['Tell a short funny story', 'أن تروي قصة قصيرة مضحكة'], ['Say both, neither, either … or', 'أن تقول «كلا»، «لا … ولا»، «إما … أو»'], ['Understand a Nasreddin Hodja story', 'أن تفهم إحدى نوادر جحا']],
warm: [
  ['a2-mis', ['suf', 'Hoca pazara git___.', 'miş', ['miş', 'mış', 'müş', 'di'], 'git: i; a story.', 'git: حركة i؛ حكاية.', { stem: 'git' }]],
  ['a2-cik-ca', ['tr', 'In my opinion …', 'برأيي …', 'bence']],
  ['a1-di', ['mc', '“Geliyorum” ___ ve gitti.', ['dedi', 'yedi', 'verdi'], 0, 'demek: to say.', '‏demek: يقول.']]
],
intro: {
  title: 'Garson ne dedi?', en: 'What did the waiter say?', ar: 'ماذا قال النادل؟',
  scene: ['Omar tells Mei what happened to him at lunch.', 'يحكي عمر لمي ما حدث له وقت الغداء.'],
  lines: [
    ['Omar', 'Bugün lokantada çok komik bir şey oldu.', 'Something very funny happened at the restaurant today.', 'حدث اليوم شيء مضحك جدًا في المطعم.'],
    ['Mei', 'Ne oldu? Anlat!', 'What happened? Tell me!', 'ماذا حدث؟ احكِ!'],
    ['Omar', 'Garson “Ne içersiniz?” diye sordu. Ben “Bir ayna, lütfen” dedim!', '“What would you like to drink?” the waiter asked. I said “A mirror, please”!', 'سألني النادل «ماذا تشربون؟» فقلت «مرآة من فضلك»!'],
    ['Mei', 'Ayna mı? Ayran değil mi?', 'A mirror? Not ayran?', 'مرآة؟ أليس العيران؟'],
    ['Omar', 'Evet! Garson hem güldü hem de bana gerçekten bir ayna getirdi.', 'Yes! The waiter laughed and really brought me a mirror too.', 'نعم! ضحك النادل وأحضر لي مرآة فعلًا.'],
    ['Mei', 'Peki sen ne yaptın?', 'And what did you do?', 'وماذا فعلت أنت؟'],
    ['Omar', '“Çok yakışıklıyım ama hâlâ susuzum!” diye cevap verdim.', '“I’m very handsome, but still thirsty!” I answered.', 'أجبت: «أنا وسيم جدًا لكنني ما زلت عطشان!»']
  ],
  notice: [
    ['mc', '“…” diye sordu, but “…” dedim. When is there no diye?', [['before demek', 'قبل demek'], ['with a question', 'مع السؤال'], ['with ben', 'مع ben']], 0, 'dedi stands directly after the words.', '‏dedi تأتي بعد الكلام مباشرة.', { plain: true, pr: '\u200e“…” diye sordu\u200e لكن \u200e“…” dedim\u200e. متى لا نجد diye؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Omar ne istedi?', ['Ayran', 'Su', 'Çay'], 0, 'He mixed up ayna and ayran.', 'خلط بين ayna و ayran.']
  ]
},
rules: [
  { h: ['His words, then dedi', 'كلامه ثم dedi'],
    p: [['Repeat the words exactly, then dedi: “Yarın geliyorum” dedi. No “that”, no change of person or tense. This is the easiest way to report speech.', 'كرر الكلام كما هو ثم dedi: ‏“Yarın geliyorum” dedi.‎ بلا «أن» وبلا تغيير في الشخص أو الزمن. هذه أسهل طريقة لنقل الكلام.']],
    check: [['mc', 'Mei told you: “Çok açım.” Now you tell Emre: Mei “Çok ___” dedi.', ['açım', 'açmış', 'aç'], 0, 'Her own words, unchanged.', 'كلامها كما هو.', { pr: 'قالت لك مي: \u200e“Çok açım.”\u200e تخبر إمره: ‏Mei “Çok ___” dedi.', skill: 'dedi', no: { 'açmış': ['Between the quotation marks nothing changes.', 'بين علامتي الاقتباس لا يتغير شيء.'], 'aç': ['Her sentence had “I am”.', 'في جملتها «أنا».'] } }]] },
  { h: ['Other verbs need diye', 'الأفعال الأخرى تحتاج diye'],
    p: [['sormak, to ask; cevap vermek, to answer; bağırmak, to shout; düşünmek, to think; yazmak, to write. All of them: “…” diye sordu, “…” diye bağırdı.', '‏sormak يسأل؛ ‏cevap vermek يجيب؛ ‏bağırmak يصرخ؛ ‏düşünmek يفكر؛ ‏yazmak يكتب. كلها: ‏“…” diye sordu، ‏“…” diye bağırdı.'], ['Never “diye dedi”. And for signs: Kapıda “Kapalı” diye yazıyor, it says “closed” on the door.', 'لا تقل أبدًا ‏“diye dedi”.‎ وللافتات: ‏Kapıda “Kapalı” diye yazıyor‎ مكتوب على الباب «مغلق».']],
    table: { head: ['Words', 'Link', 'Verb'], rows: [['“Saat kaç?”', 'diye', 'sordu.'], ['“Yediyi beş geçiyor”', 'diye', 'cevap verdi.'], ['“Dikkat!”', 'diye', 'bağırdı.'], ['“Geç kalacağım”', 'diye', 'düşündü.'], ['“Tamam”', '—', 'dedi.']] },
    check: [['mc', 'Annem “Neredesin?” ___.', ['diye sordu', 'sordu', 'diye dedi'], 0, 'sormak needs diye.', '‏sormak تحتاج diye.', { skill: 'diye', no: { 'sordu': ['The link is missing.', 'الرابط ناقص.'], 'diye dedi': ['These two never meet.', 'هاتان لا تجتمعان أبدًا.'] } }]] },
  { h: ['Both: hem … hem (de)', 'كلا: ‏hem … hem (de)'],
    p: [['Put hem before each part: Hem ucuz hem (de) güzel, both cheap and nice. Hem çalışıyor hem okuyor.', 'ضع hem قبل كل جزء: ‏Hem ucuz hem (de) güzel‎ رخيص وجميل معًا. ‏Hem çalışıyor hem okuyor.']],
    check: [['a2-hemhem', ['mc', 'My brother studies and works at the same time: Kardeşim ___ okuyor ___ çalışıyor.', ['hem … hem', 'ne … ne', 'ya … ya'], 0, 'Both things.', 'الأمران معًا.', { pr: 'أخي يدرس ويعمل في الوقت نفسه: ‏Kardeşim ___ okuyor ___ çalışıyor.', skill: 'both', no: { 'ne … ne': ['Then he does nothing at all.', 'عندها لا يفعل شيئًا.'], 'ya … ya': ['Then he does only one of them.', 'عندها يفعل واحدًا فقط.'] } }]]] },
  { h: ['Neither … nor: ne … ne (de)', 'لا … ولا: ‏ne … ne (de)'],
    p: [['ne already means “not”, so the verb stays positive: Ne çay ne kahve içiyorum, I drink neither tea nor coffee. With var: Ne param var ne vaktim.', '‏ne تعني النفي أصلًا لذلك يبقى الفعل مثبتًا: ‏Ne çay ne kahve içiyorum‎ لا أشرب شايًا ولا قهوة. ومع var: ‏Ne param var ne vaktim.']],
    check: [['a2-hemhem', ['mc', 'Ne aradı ne mesaj ___.', ['yazdı', 'yazmadı', 'yazma'], 0, 'ne … ne with a positive verb.', '‏ne … ne مع فعل مثبت.', { skill: 'both', no: { 'yazmadı': ['Two “nots” are one too many.', 'نفيان أكثر من اللازم.'], 'yazma': ['That is an order.', 'هذا أمر.'] } }]]] },
  { h: ['Either … or: ya … ya (da)', 'إما … أو: ‏ya … ya (da)'],
    p: [['Ya bugün ya (da) yarın, either today or tomorrow. A single “or”: çay ya da kahve; in a question mI … mI: Çay mı, kahve mi?', '‏Ya bugün ya (da) yarın‎ إما اليوم أو غدًا. و«أو» وحدها: ‏çay ya da kahve؛ وفي السؤال mI … mI: ‏Çay mı, kahve mi?']],
    check: [['a2-hemhem', ['mc', '___ sen gel ___ ben geleyim, ama bugün buluşalım!', ['Ya … ya', 'Hem … hem', 'Ne … ne'], 0, 'One of the two.', 'واحد من الاثنين.', { skill: 'both', no: { 'Hem … hem': ['If both of us travel, we shall miss each other!', 'إن سافر كلانا فلن نلتقي!'], 'Ne … ne': ['Then nobody comes.', 'عندها لا يأتي أحد.'] } }]]] }
],
graded: [
  { h: ['1. Quoting', '1. نقل الكلام'], ex: [['Doktor “Çok su için” dedi.', '“Drink a lot of water,” said the doctor.', 'قال الطبيب «اشربوا ماء كثيرًا».'], ['“Adın ne?” diye sordum.', '“What’s your name?” I asked.', 'سألت «ما اسمك؟»'], ['Çocuk “Anne!” diye bağırdı.', '“Mum!” shouted the child.', 'صاح الطفل «أمي!»']] },
  { h: ['2. Neither, nor', '2. لا … ولا'], ex: [['Ne et ne balık yiyorum.', 'I eat neither meat nor fish.', 'لا آكل اللحم ولا السمك.'], ['Hiçbir şey demedi, sadece güldü.', 'She said nothing, she just laughed.', 'لم تقل شيئًا، ضحكت فقط.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Sana ne dedi?', 'What did she say to you?', 'ماذا قالت لك؟'], ['Kapıda ne yazıyor?', 'What does it say on the door?', 'ماذا كُتب على الباب؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Hoca neden kızdı?', 'Why did the teacher get angry?', 'لماذا غضب المعلم؟'], ['— Emre “Ödevimi kedi yedi” dedi.', 'Emre said “The cat ate my homework”.', 'قال إمره «أكلت القطة واجبي».'], ['— Hoca ne dedi?', 'What did the teacher say?', 'ماذا قال المعلم؟'], ['— “O zaman ya kediyi getir ya ödevi!” diye cevap verdi.', '“Then bring either the cat or the homework!” he answered.', 'أجاب «إذن أحضر إما القطة أو الواجب!»']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['“Bugün ne pişireyim?” diye düşündüm ama evde ne sebze vardı ne et.', '“What shall I cook today?” I thought, but there was neither vegetables nor meat at home.', 'فكرت «ماذا أطبخ اليوم؟» لكن لم يكن في البيت خضار ولا لحم.'], ['Yeni işim hem eve yakın hem de çok eğlenceli.', 'My new job is both near home and great fun.', 'عملي الجديد قريب من البيت وممتع جدًا أيضًا.']] }
],
later: ['Hiç kazan ölür mü? (Can a cauldron die?) The Hodja’s neighbour says it in the reading. -(I/A)r for what is always true comes in the next unit.', '‏Hiç kazan ölür mü?‎ (وهل تموت القدر؟) يقولها جار جحا في نص القراءة. والصيغة ‎-(I/A)r لما هو صحيح دائمًا تأتي في الوحدة التالية.', [['öl', 's', 'die', 'يموت'], ['ür', 't', 'does, by nature', 'بطبيعته'], ['mü', 'q', 'question', 'سؤال']]],
coreNote: ['A short list this time. Use each word in a joke or a riddle.', 'قائمة قصيرة هذه المرة. استخدم كل كلمة في نكتة أو لغز.'],
core: [
  { h: ['Funny things', 'أشياء مضحكة'], w: [['fıkra', [['fıkrası', 'his joke', 'نكتته']], [['fıkra anlatmak', 'to tell a joke', 'رواية نكتة']]], ['bilmece', [['bilmeceler', 'riddles', 'ألغاز']], [['bilmece sormak', 'to ask a riddle', 'طرح لغز']]], ['alay etmek', [['alay etme!', 'don’t make fun!', 'لا تسخر!']], [['biriyle alay etmek', 'to make fun of someone', 'السخرية من شخص']]], ['uslu', [['uslu dur', 'be good (to a child)', 'كن هادئًا (لطفل)']], [['uslu bir çocuk', 'a well-behaved child', 'طفل مهذب']]], ['deve', [['deveye', 'to the camel', 'إلى الجمل']], [['deveye binmek', 'to ride a camel', 'ركوب الجمل']]], ['yem', [['yemi', 'the feed', 'العلف']], [['yem vermek', 'to feed (animals)', 'إعطاء العلف']]]] }
],
extra: [['sormak', 'to ask', 'يسأل'], ['cevap vermek', 'to answer', 'يجيب'], ['bağırmak', 'to shout', 'يصرخ'], ['demek', 'to say', 'يقول'], ['anlatmak', 'to tell, explain', 'يحكي، يشرح'], ['şaka', 'joke, kidding', 'مزاح'], ['Şaka yaptım!', 'I was joking!', 'كنت أمزح!'], ['kazan', 'cauldron', 'قدر كبيرة']],
guided: [
  ['match', [['hem çay hem kahve', 'both tea and coffee · الشاي والقهوة معًا'], ['ne çay ne kahve', 'neither tea nor coffee · لا شاي ولا قهوة'], ['ya çay ya kahve', 'either tea or coffee · إما شاي أو قهوة'], ['çay mı, kahve mi?', 'tea or coffee? · شاي أم قهوة؟'], ['çaysız', 'without tea · بدون شاي']], 'Match the pair with its meaning.', 'صل العبارة بمعناها.'],
  ['mc', 'Polis “Durun!” ___ bağırdı.', ['diye', 'dedi', 'gibi'], 0, 'bağırmak needs diye.', '‏bağırmak تحتاج diye.', { skill: 'diye', hint: ['Which word links the words to the verb?', 'أي كلمة تربط الكلام بالفعل؟'], see: ['“Saat kaç?” diye sordu.', '“What time is it?” he asked.', 'سأل «كم الساعة؟»'], no: { 'dedi': ['Two verbs without a link.', 'فعلان بلا رابط.'], 'gibi': ['gibi is “like”.', '‏gibi تعني «مثل».'] } }],
  ['mc', 'Ablam “Bana su getir” ___.', ['dedi', 'diye dedi', 'diye'], 0, 'demek alone.', '‏demek وحدها.', { skill: 'dedi', hint: ['Is diye allowed before demek?', 'هل تأتي diye قبل demek؟'], no: { 'diye dedi': ['Never together.', 'لا تجتمعان أبدًا.'], 'diye': ['There is no verb yet.', 'لا يوجد فعل بعد.'] } }],
  ['fill', '“Acaba bugün gelecek mi?” diye düşün___ (ben, geçmiş).', 'düm', 'past, ben', 'düşün: ü.', 'düşün: حركة ü.', { stem: 'düşün', skill: 'diye', hint: ['The past, for “I”.', 'الماضي مع «أنا».'] }],
  ['a2-hemhem', ['mc', 'Ne sinemaya ne tiyatroya ___.', ['gidiyoruz', 'gitmiyoruz', 'gitme'], 0, 'Positive verb.', 'فعل مثبت.', { skill: 'both', hint: ['How many “nots” does the sentence need?', 'كم نفيًا تحتاج الجملة؟'], no: { 'gitmiyoruz': ['ne … ne has already said no.', '‏ne … ne نفت أصلًا.'], 'gitme': ['That is an order.', 'هذا أمر.'] } }]],
  ['order', 'Hoca “Kazan öldü” diye cevap vermiş.', '“The cauldron has died,” answered the Hodja.', 'أجاب جحا: «ماتت القدر».', { hint: ['Who, his words, the link, the verb.', 'من، كلامه، الرابط، ثم الفعل.'] }],
  ['a2-hemhem', ['fill', 'Bu ev ___ büyük hem de ucuz.', 'hem', 'both', 'hem … hem de.', '‏hem … hem de.', { skill: 'both', hint: ['The same word comes twice.', 'الكلمة نفسها تأتي مرتين.'] }]],
  ['a2-hemhem', ['mc', 'Akşam ___ film izleyeceğim ya da kitap okuyacağım.', ['ya', 'hem', 'ne'], 0, 'ya … ya da.', '‏ya … ya da.', { skill: 'both', hint: ['Look at the second half of the sentence.', 'انظر إلى النصف الثاني من الجملة.'], no: { 'hem': ['hem needs a second hem.', '‏hem تحتاج إلى hem ثانية.'], 'ne': ['ne needs a second ne.', '‏ne تحتاج إلى ne ثانية.'] } }]]
],
practice: [
  ['do', 'Quote him with sormak (o)', 'انقل كلامه بـ sormak', 'Mei: “Neredesin?”', 'Mei “Neredesin?” diye sordu.|Mei, “Neredesin?” diye sordu.', 'diye sordu.', '‏diye sordu.', { skill: 'diye' }],
  ['do', 'Quote him with demek (o)', 'انقل كلامه بـ demek', 'Emre: “Yorgunum.”', 'Emre “Yorgunum” dedi.|Emre, “Yorgunum” dedi.', 'No diye.', 'بلا diye.', { skill: 'dedi' }],
  ['fill', 'Kapıda “İtiniz” ___ yazıyor.', 'diye', 'the link', 'yazmak needs diye.', '‏yazmak تحتاج diye.', { skill: 'diye' }],
  ['a2-hemhem', ['do', 'Join with hem … hem', 'اربط بـ hem … hem', 'Omar gitar çalıyor. Omar şarkı söylüyor.', 'Omar hem gitar çalıyor hem şarkı söylüyor.|Omar hem gitar çalıyor hem de şarkı söylüyor.', 'hem before each verb phrase.', '‏hem قبل كل جزء.', { skill: 'both' }]],
  ['a2-hemhem', ['do', 'Join with ne … ne', 'اربط بـ ne … ne', 'Et yemiyorum. Balık yemiyorum.', 'Ne et ne balık yiyorum.|Ne et ne de balık yiyorum.|Ne et yiyorum ne balık.|Ne et yiyorum ne de balık.', 'The verb becomes positive.', 'يصبح الفعل مثبتًا.', { skill: 'both' }]],
  ['tr', '“Good morning!” he said.', 'قال: «صباح الخير!»', '“Günaydın!” dedi.|O “Günaydın!” dedi.|“Günaydın” dedi.', { skill: 'dedi' }],
  ['tr', '“How are you?” she asked. (siz)', 'سألت: «كيف حالكم؟»', '“Nasılsınız?” diye sordu.|O “Nasılsınız?” diye sordu.', { skill: 'diye' }],
  ['a2-hemhem', ['tr', 'either today or tomorrow', 'إما اليوم أو غدًا', 'ya bugün ya yarın|ya bugün ya da yarın', { skill: 'both' }]],
  ['fix', '“Hoş geldin” diye dedi.', '“Hoş geldin” dedi.', 'No diye before demek.', 'لا diye قبل demek.', { skill: 'dedi' }],
  ['a2-hemhem', ['fix', 'Ne Selin ne Mei gelmedi.', 'Ne Selin ne Mei geldi.|Ne Selin ne de Mei geldi.', 'Positive verb.', 'فعل مثبت.', { skill: 'both' }]],
  ['build', 'öğretmen / “Hazır mısınız?” / sor- (geçmiş)', 'Öğretmen “Hazır mısınız?” diye sordu.|Öğretmen, “Hazır mısınız?” diye sordu.', 'Quote the teacher.', 'انقل كلام المعلم.', { skill: 'diye' }]
],
dictation: [['“Saat kaç?” diye sordu.', '“What time is it?” he asked.', 'سأل: «كم الساعة؟»'], ['Ne çay ne kahve içiyorum.', 'I drink neither tea nor coffee.', 'لا أشرب شايًا ولا قهوة.'], ['Bu ev hem ucuz hem güzel.', 'This flat is both cheap and nice.', 'هذا البيت رخيص وجميل.']],
readMore: [
  ['mc', 'What does the Hodja show his neighbour in the first story?', [['You cannot believe only what suits you', 'لا يمكنك أن تصدق ما يناسبك فقط'], ['Cauldrons are expensive', 'القدور غالية'], ['Never lend anything', 'لا تُعر شيئًا أبدًا']], 0, 'He believed the first strange story because he gained from it.', 'صدّق القصة الغريبة الأولى لأنه ربح منها.', { plain: true, pr: 'ماذا يبيّن جحا لجاره في القصة الأولى؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', 'What is funny in the second story?', [['He looks where there is light, not where the ring is', 'يبحث حيث الضوء لا حيث الخاتم'], ['The ring is on his finger', 'الخاتم في إصبعه'], ['The neighbour took it', 'أخذه الجار']], 0, 'The ring is in the cellar, but the garden has moonlight.', 'الخاتم في القبو لكن ضوء القمر في الحديقة.', { plain: true, pr: 'ما المضحك في القصة الثانية؟', ask: ['Main idea', 'الفكرة الرئيسية'] }]
],
summary: { task: ['Close the text. Retell one of the two stories in five sentences, with at least one quotation.', 'أغلق النص وأعد رواية إحدى القصتين في خمس جمل مع اقتباس واحد على الأقل.'], model: 'Hoca bahçede yüzüğünü arıyormuş. Komşusu “Nerede kaybettin?” diye sormuş. Hoca “Bodrumda” demiş. Komşusu çok şaşırmış. Hoca “Orası karanlık, burada ise ay ışığı var” diye cevap vermiş.' },
mission: { title: ['The funniest thing', 'أطرف موقف'], task: ['Tell a joke from your country, or a funny misunderstanding of your own in Turkish. Aloud first; act the voices.', 'احكِ نكتة من بلدك أو سوء فهم مضحكًا حدث لك بالتركية. بصوت عالٍ أولًا، ومثّل الأصوات.'],
  steps: [['Who and where', 'من وأين'], ['The first quotation: diye sordu', 'الاقتباس الأول: ‏diye sordu'], ['The answer: dedi', 'الجواب: ‏dedi'], ['hem … hem or ne … ne', 'hem … hem أو ne … ne'], ['The surprise at the end', 'المفاجأة في النهاية']],
  model: 'Geçen ay pazardaydım. Satıcıya “Kaç yaşındasınız?” diye sordum. Adam çok şaşırdı: “Elli iki” dedi. Ben “Çok pahalı!” diye cevap verdim. Çünkü ben elmanın fiyatını sormak istedim ama “Kaç para?” yerine “Kaç yaşında?” dedim. Adam hem güldü hem de bana bir kilo elma hediye etti. Ne o gün ne bugün o soruyu unuttum!' },
aloud: ['“Adın ne?” diye sordu.', '“Tamam” dedi.', 'Ne param var ne vaktim.', 'Ya bugün ya yarın geleceğim.'],
auto: { min: 45, need: [['any', 1, 'diye', 'diye', 'diye'], ['any', 1, 'dedi|dedim|demiş', 'dedi, demiş', 'dedi, demiş'], ['any', 1, 'hem|ne|ya', 'hem … hem, ne … ne', 'hem … hem, ne … ne']] },
slips: [
  { who: 'ar', bad: 'Ali dedi ki o yorgun.', good: 'Ali “Yorgunum” dedi.', why: ['Keep his own words: “I am tired”. No “anna”.', 'احتفظ بكلامه نفسه: «أنا متعب»، بلا «أنّ».'] },
  { who: 'en', bad: 'Ne çay ne kahve içmiyorum.', good: 'Ne çay ne kahve içiyorum.', why: ['Like “neither … nor”: one “not” is enough.', 'مثل «لا … ولا» في التركية نفي واحد يكفي.'] },
  { who: 'all', bad: '“Evet” diye dedi.', good: '“Evet” dedi.', why: ['diye and demek never meet.', '‏diye و demek لا تجتمعان.'] },
  { who: 'all', bad: '“Nerede?” sordu.', good: '“Nerede?” diye sordu.', why: ['Every verb except demek needs diye.', 'كل الأفعال عدا demek تحتاج diye.'] }
],
test: [
  ['mc', 'Yolcu “İnecek var!” ___.', ['diye bağırdı', 'bağırdı', 'diye dedi'], 0, 'diye + bağırmak.', '‏diye + bağırmak.', { skill: 'diye' }],
  ['mc', 'Çocuk ___ “Oyuncak istiyorum” dedi.', ['babasına', 'diye', 'babasını'], 0, 'You say something “to” somebody.', 'تقول شيئًا «لـ» شخص.', { skill: 'dedi', no: { 'diye': ['No diye with demek.', 'لا diye مع demek.'], 'babasını': ['demek takes “to”: -(y)A.', '‏demek تأخذ ‎-(y)A.'] } }],
  ['a2-hemhem', ['mc', 'Çok yorgunum, dün gece ___ uyudum ne dinlendim.', ['ne', 'hem', 'ya'], 0, 'ne … ne: neither.', '‏ne … ne: لا … ولا.', { skill: 'both' }]],
  ['a2-hemhem', ['mc', 'Selin hem doktor ___ anne.', ['hem de', 'ne de', 'ya da'], 0, 'hem … hem de.', '‏hem … hem de.', { skill: 'both' }]],
  ['fill', '“İyi misin?” ___ sordum.', 'diye', 'the link', 'sormak needs diye.', '‏sormak تحتاج diye.', { skill: 'diye' }],
  ['do', 'Quote her with cevap vermek (o)', 'انقل كلامها بـ cevap vermek', 'Lina: “Bilmiyorum.”', 'Lina “Bilmiyorum” diye cevap verdi.|Lina, “Bilmiyorum” diye cevap verdi.', 'diye cevap verdi.', '‏diye cevap verdi.', { skill: 'diye' }],
  ['tr', '“I’m hungry,” I said.', 'قلت: «أنا جائع».', '“Açım” dedim.|Ben “Açım” dedim.|“Karnım aç” dedim.', { skill: 'dedi' }],
  ['a2-hemhem', ['tr', 'I have neither money nor time.', 'ليس عندي مال ولا وقت.', 'Ne param var ne vaktim.|Ne param ne vaktim var.|Ne param var ne de vaktim.|Ne param var ne zamanım.', { skill: 'both' }]],
  ['fix', 'Garson “Hoş geldiniz” diye dedi.', 'Garson “Hoş geldiniz” dedi.', 'No diye before demek.', 'لا diye قبل demek.', { skill: 'dedi' }],
  ['a2-hemhem', ['fix', 'Ya cumartesi hem pazar geleceğim.', 'Ya cumartesi ya pazar geleceğim.|Ya cumartesi ya da pazar geleceğim.|Hem cumartesi hem pazar geleceğim.', 'Use the same word twice.', 'استخدم الكلمة نفسها مرتين.', { skill: 'both' }]]
],
recall: [['“What’s your name?” he asked.', 'سأل: «ما اسمك؟»', '“Adın ne?” diye sordu.'], ['“OK,” she said.', 'قالت: «حسنًا».', '“Tamam” dedi.'], ['What did he say to you? (sen)', 'ماذا قال لك؟', 'Sana ne dedi?'], ['both cheap and nice', 'رخيص وجميل معًا', 'hem ucuz hem güzel'], ['neither tea nor coffee', 'لا شاي ولا قهوة', 'ne çay ne kahve'], ['either today or tomorrow', 'إما اليوم أو غدًا', 'ya bugün ya yarın'], ['It says “closed” on the door.', 'مكتوب على الباب «مغلق».', 'Kapıda “Kapalı” diye yazıyor.']],
skills: { dedi: ['quoting with demek', 'الاقتباس بـ demek'], diye: ['quoting with diye', 'الاقتباس بـ diye'], both: ['both, neither, either', 'كلا، لا ولا، إما أو'] }
});
