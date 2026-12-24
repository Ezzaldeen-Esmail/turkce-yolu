/* A2 · 2A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a2-2a', {
tag: 'a2-di', min: 110, sittings: 3,
can: [['Tell someone’s life in the right order', 'أن تروي حياة شخص بالترتيب'], ['Say when something happened', 'أن تقول متى حدث شيء'], ['Talk about what you have never done', 'أن تتحدث عما لم تفعله قط'], ['Ask about someone’s past', 'أن تسأل عن ماضي شخص']],
warm: [
  ['a1-di', ['suf', 'Dün çok yürü___ (ben).', 'düm', ['düm', 'dum', 'tüm', 'dim'], 'yürü: ü.', 'yürü: حركة ü.', { stem: 'yürü' }]],
  ['a1-di', ['tr', 'I didn’t go.', 'لم أذهب.', 'Gitmedim.|Ben gitmedim.']],
  ['a2-li-siz', ['mc', 'A family with six children is a … aile.', ['altı çocuklu', 'altı çocuksuz', 'altı çocuk'], 0, 'With six children: -lu.', 'لها ستة أطفال: ‎-lu.', { pr: 'عائلة لها ستة أطفال: ‏… aile.' }]]
],
intro: {
  title: 'Dedemin fotoğrafı', en: 'My grandfather’s photo', ar: 'صورة جدي',
  scene: ['Selin shows Hana an old photo on the wall.', 'تعرض سيلين على هنا صورة قديمة على الحائط.'],
  lines: [
    ['Hana', 'Bu kim? Çok yakışıklı!', 'Who is this? Very handsome!', 'من هذا؟ وسيم جدًا!'],
    ['Selin', 'Dedem. 1950’de Rize’de doğdu, yirmi yaşında İstanbul’a geldi.', 'My grandfather. He was born in Rize in 1950 and came to İstanbul at twenty.', 'جدي. ولد في ريزة عام 1950 وجاء إلى إسطنبول في العشرين.'],
    ['Hana', 'Ne iş yaptı?', 'What work did he do?', 'ماذا عمل؟'],
    ['Selin', 'Önce balık sattı. On yıl sonra küçük bir lokanta açtı.', 'First he sold fish. Ten years later he opened a small restaurant.', 'باع السمك أولًا. وبعد عشر سنوات فتح مطعمًا صغيرًا.'],
    ['Hana', 'Zor zamanlar geçirdi mi?', 'Did he have hard times?', 'هل مر بأوقات صعبة؟'],
    ['Selin', 'Çok! Ama hiç vazgeçmedi.', 'Many! But he never gave up.', 'كثيرًا! لكنه لم يستسلم قط.']
  ],
  notice: [
    ['mc', 'hiç vazgeçmedi: why -me- after hiç?', [['hiç needs a negative verb', '‏hiç تحتاج إلى فعل منفي'], ['it is a question', 'لأنها سؤال'], ['it is polite', 'لأنها صيغة مهذبة']], 0, 'never + not: both together in Turkish.', '«قط» مع النفي، كما في العربية: لم … قط.', { plain: true, pr: '‏hiç vazgeçmedi: لماذا جاءت ‎-me- بعد hiç؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Dede lokantayı ne zaman açtı?', ['İstanbul’a geldi, on yıl sonra', 'Yirmi yaşında', '1950’de'], 0, '“On yıl sonra küçük bir lokanta açtı.”', '«On yıl sonra küçük bir lokanta açtı.»']
  ]
},
rules: [
  { h: ['-DI once more, step by step', '‎-DI مرة أخرى خطوة خطوة'],
    p: [['Verb + -DI + person: doğ-du-m, evlen-di-k. Four vowels (ı i u ü) and t after a hard consonant: sat-tı, geç-ti, koş-tu.', 'الفعل + ‎-DI + الشخص: ‏doğ-du-m, evlen-di-k.‎ أربع حركات (ı i u ü) و t بعد حرف مهموس: ‏sat-tı, geç-ti, koş-tu.'], ['One past is enough: gittim is both “I went” and “I have gone”.', 'ماضٍ واحد يكفي: ‏gittim تعني «ذهبتُ» و«قد ذهبت».']],
    build: { ends: ['dı', 'di', 'du', 'dü', 'tı', 'ti', 'tu', 'tü'], words: [['doğ', 'du'], ['büyü', 'dü'], ['evlen', 'di'], ['sat', 'tı'], ['geç', 'ti'], ['koş', 'tu'], ['kazan', 'dı'], ['düş', 'tü']] },
    check: [['suf', 'Dedem 1970’te askerden dön___.', 'dü', ['dü', 'du', 'tü', 'düm'], 'dön: ö; n is not hard.', 'dön: حركة ö، و n ليس مهموسًا.', { stem: 'dön', skill: 'form', no: { 'düm': ['That is “I”. Who came back?', 'هذه «أنا». من الذي عاد؟'] } }]] },
  { h: ['In which year? At what age?', 'في أي سنة؟ وفي أي عمر؟'],
    p: [['A year takes -DA after an apostrophe. Read the number aloud and follow its last word: 1990 (doksan) → 1990’da; 1995 (beş) → 1995’te; 2003 (üç) → 2003’te; 2026 (altı) → 2026’da.', 'السنة تأخذ ‎-DA بعد فاصلة عليا. اقرأ الرقم واتبع آخر كلمة: ‏1990 (doksan) ← 1990’da؛ ‏1995 (beş) ← 1995’te؛ ‏2003 (üç) ← 2003’te؛ ‏2026 (altı) ← 2026’da.'], ['Longer but easier: 1995 yılında. Age: yirmi yaşında evlendi, married at twenty. The question: Kaç yılında? Kaç yaşında?', 'أطول لكن أسهل: ‏1995 yılında.‎ والعمر: ‏yirmi yaşında evlendi‎ تزوج في العشرين. والسؤال: ‏Kaç yılında? Kaç yaşında?']],
    check: [['mc', 'Ablam ___ doğdu.', ['2004’te', '2004’de', '2004’ta'], 0, '2004 ends in dört: ö and a hard t, so -te.', 'تنتهي 2004 بـ dört: حركة ö و t مهموس إذن ‎-te.', { skill: 'when', no: { '2004’de': ['Read the last word: dört. Is t hard?', 'اقرأ آخر كلمة: ‏dört.‎ هل t مهموس؟'], '2004’ta': ['The vowel in dört is ö.', 'الحركة في dört هي ö.'] } }]] },
  { h: ['Ago, later, from … to', 'قبل، بعد، من … إلى'],
    p: [['üç yıl önce, three years ago; üç yıl sonra, three years later. No ending: just number + time + önce / sonra.', '‏üç yıl önce قبل ثلاث سنوات؛ ‏üç yıl sonra بعد ثلاث سنوات. بلا لواحق: عدد + وقت + önce / sonra.'], ['From … until: 2010’dan 2015’e kadar. The next one: ertesi gün, the next day; ertesi yıl, the next year. Use it in a story, not for tomorrow.', 'من … حتى: ‏2010’dan 2015’e kadar.‎ والتالي: ‏ertesi gün اليوم التالي؛ ‏ertesi yıl السنة التالية. تُستخدم في القصة لا بمعنى «غدًا».']],
    pair: [['iki yıl önce başladı', 'began two years ago', 'بدأ قبل سنتين'], ['iki yıl sonra bitirdi', 'finished two years later', 'أنهى بعد سنتين']],
    check: [['mc', 'He left school in 2015. In 2018 he opened a shop. Üç yıl ___ dükkân açtı.', ['sonra', 'önce', 'kadar'], 0, 'After 2015: later.', 'بعد 2015: ‏sonra.', { pr: 'ترك المدرسة عام 2015، وفي 2018 فتح دكانًا. ‏Üç yıl ___ dükkân açtı.', skill: 'when', no: { 'önce': ['That counts back from today or from the event.', 'هذه تعد إلى الوراء.'], 'kadar': ['kadar needs a point: 2018’e kadar.', '‏kadar تحتاج إلى نقطة زمنية: ‏2018’e kadar.'] } }]] },
  { h: ['Ever and never: hiç, daha önce', 'هل سبق؟ ولم … قط: ‏hiç, daha önce'],
    p: [['In a question hiç is “ever”: Hiç Kars’a gittin mi? In an answer it is “never”, and the verb is negative too: Hiç gitmedim. To say how many times: iki kez gittim.', 'في السؤال hiç تعني «هل سبق»: ‏Hiç Kars’a gittin mi?‎ وفي الجواب «قط» والفعل منفي أيضًا: ‏Hiç gitmedim.‎ ولعدد المرات: ‏iki kez gittim.'], ['daha önce, before: Bu filmi daha önce izledim.', '‏daha önce من قبل: ‏Bu filmi daha önce izledim.']],
    check: [['mc', '— Hiç deve sütü içtin mi? — Hayır, ___.', ['hiç içmedim', 'hiç içtim', 'daha önce içtim'], 0, 'hiç + negative verb.', '‏hiç + فعل منفي.', { skill: 'hic', no: { 'hiç içtim': ['Two parts are needed for “never”.', 'تحتاج «قط» إلى جزأين.'], 'daha önce içtim': ['That says yes, you have.', 'هذه تقول نعم، سبق لك ذلك.'] } }]] },
  { h: ['Words that join a story', 'كلمات تربط القصة'],
    p: [['önce, first; sonra, then; o yıllarda, in those years; sonunda, in the end; hatta, even; bugün, today. One of them at the start of every second sentence is enough.', '‏önce أولًا؛ ‏sonra ثم؛ ‏o yıllarda في تلك السنوات؛ ‏sonunda في النهاية؛ ‏hatta بل حتى؛ ‏bugün اليوم. تكفي كلمة منها في بداية كل جملة ثانية.']],
    check: [['mc', 'Üç bankaya gitti, hepsi “hayır” dedi. ___ dördüncü banka “evet” dedi.', ['Sonunda', 'Önce', 'O yıllarda'], 0, 'After many tries: in the end.', 'بعد محاولات كثيرة: في النهاية.', { skill: 'join', no: { 'Önce': ['The three banks came first.', 'البنوك الثلاثة جاءت أولًا.'], 'O yıllarda': ['That is a whole period, not one moment.', 'هذه فترة كاملة لا لحظة واحدة.'] } }]] }
],
graded: [
  { h: ['1. One event', '1. حدث واحد'], ex: [['Annem Konya’da doğdu.', 'My mother was born in Konya.', 'ولدت أمي في قونية.'], ['Ablam geçen yıl mezun oldu.', 'My sister graduated last year.', 'تخرجت أختي السنة الماضية.'], ['1999’da İzmir’e yerleştik.', 'We settled in İzmir in 1999.', 'استقررنا في إزمير عام 1999.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Üniversiteyi bitirmedi.', 'He didn’t finish university.', 'لم ينهِ الجامعة.'], ['Hiç vazgeçmedim.', 'I never gave up.', 'لم أستسلم قط.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Kaç yılında doğdunuz?', 'In what year were you born?', 'في أي سنة ولدت؟'], ['Hiç ödül kazandın mı?', 'Have you ever won a prize?', 'هل سبق أن فزت بجائزة؟'], ['Ampulü kim icat etti?', 'Who invented the light bulb?', 'من اخترع المصباح؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Türkiye’ye ne zaman geldin?', 'When did you come to Türkiye?', 'متى جئت إلى تركيا؟'], ['— İki yıl önce. Önce Bursa’da yaşadım.', 'Two years ago. First I lived in Bursa.', 'قبل سنتين. عشت أولًا في بورصة.'], ['— Sonra?', 'And then?', 'ثم؟'], ['— Sonra bir iş buldum ve buraya yerleştim.', 'Then I found a job and settled here.', 'ثم وجدت عملًا واستقررت هنا.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['2010’dan 2018’e kadar bir gazetede çalıştı, sonra ilk romanını yayımladı.', 'From 2010 to 2018 she worked for a newspaper, then she published her first novel.', 'عملت في صحيفة من 2010 إلى 2018 ثم نشرت روايتها الأولى.'], ['Sınavı kazanmadı, ertesi yıl yine denedi ve başardı.', 'He didn’t pass the exam; the next year he tried again and succeeded.', 'لم ينجح في الامتحان، وفي السنة التالية حاول مجددًا ونجح.']] }
],
later: ['Ortaokul yoktu. Ailesi fakirdi. (There was no middle school. Her family was poor.) You meet them in the reading. “Was / were” is the next lesson.', '‏Ortaokul yoktu. Ailesi fakirdi.‎ (لم تكن هناك مدرسة إعدادية. كانت عائلتها فقيرة.) ستجدها في نص القراءة. و«كان» موضوع الدرس التالي.', [['yok', 's', 'there is no', 'لا يوجد'], ['tu', 't', 'was', 'كان']]],
coreNote: ['With these words you can tell almost any life.', 'بهذه الكلمات تستطيع أن تروي حياة أي شخص تقريبًا.'],
core: [
  { h: ['Steps in a life', 'محطات في الحياة'], w: [['mezun olmak', [['mezun oldum', 'I graduated', 'تخرجت']], [['liseden mezun olmak', 'to finish high school', 'التخرج من الثانوية']]], ['yerleşmek', [['yerleştik', 'we settled', 'استقررنا']], [['şehre yerleşmek', 'to settle in the city', 'الاستقرار في المدينة']]], ['başvurmak', [['başvurdum', 'I applied', 'تقدمت بطلب']], [['bir işe başvurmak', 'to apply for a job', 'التقدم لعمل']]], ['kazanmak', [['kazandı', 'he won, passed', 'فاز، نجح']], [['sınavı kazanmak', 'to pass an entrance exam', 'النجاح في امتحان القبول'], ['para kazanmak', 'to earn money', 'كسب المال']]], ['vazgeçmek', [['vazgeçme!', 'don’t give up!', 'لا تستسلم!']], [['bir şeyden vazgeçmek', 'to give something up', 'التخلي عن شيء']]], ['ünlü olmak', [['ünlü oldu', 'became famous', 'أصبح مشهورًا']], [['çok ünlü olmak', 'to become very famous', 'أن يصبح مشهورًا جدًا']]]] },
  { h: ['People and success', 'الناس والنجاح'], w: [['kahraman', [['kahramanım', 'my hero', 'بطلي']], [['filmin kahramanı', 'the hero of the film', 'بطل الفيلم']]], ['usta', [['Zehra Usta', 'Zehra, master baker', 'الأسطى زهرة']], [['usta olmak', 'to become a master', 'أن يصبح معلم حرفة']]], ['hırsız', [['hırsızlar', 'thieves', 'اللصوص']], [['eve hırsız girdi', 'a thief broke in', 'دخل لص البيت']]], ['ödül', [['ödülü', 'the prize', 'الجائزة']], [['ödül almak', 'to receive a prize', 'الحصول على جائزة']]], ['müdür', [['müdürümüz', 'our manager', 'مديرنا']], [['okul müdürü', 'the school principal', 'مدير المدرسة']]], ['ilk', [['ilk kitabım', 'my first book', 'كتابي الأول']], [['ilk kez', 'for the first time', 'لأول مرة']]]] },
  { h: ['Ideas', 'أفكار'], w: [['icat etmek', [['icat etti', 'invented', 'اخترع']], [['telefonu icat etmek', 'to invent the telephone', 'اختراع الهاتف']]], ['keşfetmek', [['keşfettik', 'we discovered', 'اكتشفنا']], [['yeni bir yer keşfetmek', 'to discover a new place', 'اكتشاف مكان جديد']]]] }
],
extra: [['doğmak, büyümek', 'to be born, to grow up', 'يولد، يكبر'], ['evlenmek', 'to get married', 'يتزوج'], ['emekli olmak', 'to retire', 'يتقاعد'], ['… yaşında', 'at the age of …', 'في عمر …'], ['… yılında', 'in the year …', 'في سنة …'], ['ertesi gün', 'the next day', 'في اليوم التالي'], ['sonunda', 'in the end', 'في النهاية'], ['hiç', 'ever; never', 'هل سبق؛ قط']],
sets: [
  { h: ['People', 'الناس'], from: 'hükümdar', to: 'hayalci', tip: ['Say one thing each of them did: Mucit bir telefon icat etti.', 'قل شيئًا فعله كل منهم: ‏Mucit bir telefon icat etti.'] },
  { h: ['Ideas and actions', 'أفكار وأفعال'], from: 'icat', to: 'adım atmak', tip: ['For the second sitting. Learn the verbs in the past, with a year.', 'للجلسة الثانية. احفظ الأفعال في الماضي مع سنة.'] }
],
guided: [
  ['order', 'Dedem 1950’de Rize’de doğdu.', 'My grandfather was born in Rize in 1950.', 'ولد جدي في ريزة عام 1950.', { hint: ['Who, when, where, verb.', 'من، متى، أين، ثم الفعل.'] }],
  ['match', [['üç yıl önce', 'three years ago · قبل ثلاث سنوات'], ['üç yıl sonra', 'three years later · بعد ثلاث سنوات'], ['üç yaşında', 'at the age of three · في الثالثة من عمره'], ['üçüncü yıl', 'the third year · السنة الثالثة'], ['ertesi yıl', 'the next year · السنة التالية']], 'Match the time.', 'صل الوقت.'],
  ['suf', 'Babam fırında çalış___.', 'tı', ['tı', 'dı', 'ti', 'tım'], 'çalış: ı, and ş is hard.', 'çalış: حركة ı و ş مهموس.', { stem: 'çalış', skill: 'form', hint: ['Is ş hard or soft?', 'هل ş مهموس أم مجهور؟'], see: ['Evi sattı.', 'He sold the house.', 'باع البيت.'], no: { 'tım': ['That is “I worked”.', 'هذه «أنا عملت».'] } }],
  ['mc', 'Teyzem ___ yaşında ilk kitabını yazdı.', ['elli', 'ellinci', 'elliden'], 0, 'Age: number + yaşında.', 'العمر: العدد + yaşında.', { skill: 'when', hint: ['The plain number.', 'العدد كما هو.'], no: { 'ellinci': ['That is “the fiftieth”.', 'هذه «الخمسون» ترتيبًا.'], 'elliden': ['No ending on the number here.', 'لا لاحقة على العدد هنا.'] } }],
  ['suf', 'Bu okul 1998’___ kapandı.', 'de', ['de', 'da', 'te', 'den'], '1998 ends in sekiz: i, z is soft.', 'تنتهي 1998 بـ sekiz: حركة i و z مجهور.', { stem: 'sekiz', skill: 'when', hint: ['Read the last word of the year aloud.', 'اقرأ آخر كلمة من السنة بصوت عالٍ.'] }],
  ['fill', 'Ben daha önce hiç uçağa bin___dim.', 'me', '“not”', 'hiç needs -me-.', '‏hiç تحتاج ‎-me-.', { stem: 'bin', skill: 'hic', hint: ['What does hiç ask of the verb?', 'ماذا تطلب hiç من الفعل؟'] }],
  ['mc', 'Akşam eve geldim, çok yorgundum. ___ gün geç kalktım.', ['Ertesi', 'Yarın', 'Geçen'], 0, 'The day after, in a story.', 'اليوم التالي في القصة.', { skill: 'join', hint: ['It is a story about the past.', 'هذه قصة عن الماضي.'], no: { 'Yarın': ['Tomorrow has not come yet.', 'الغد لم يأتِ بعد.'], 'Geçen': ['geçen gün is “the other day”.', '‏geçen gün تعني «قبل أيام».'] } }],
  ['fill', 'Biz 2012’de evlen___.', 'dik', 'past, biz', 'evlen-dik.', 'evlen-dik.', { stem: 'evlen', skill: 'form', hint: ['For biz the past ends in -k.', 'مع biz ينتهي الماضي بـ ‎-k.'] }]
],
practice: [
  ['fill', 'Kaç yılında mezun ol___nuz?', 'du', 'past', 'ol: u.', 'ol: حركة u.', { stem: 'ol', skill: 'form' }],
  ['fill', 'Kardeşim 2010’___ doğdu.', 'da', '-DA', '2010 ends in on: o.', 'تنتهي 2010 بـ on: حركة o.', { stem: 'on', skill: 'when' }],
  ['do', 'Tell it in the past', 'اروِها في الماضي', 'Fırını açıyor.', 'Fırını açtı.|O fırını açtı.', 'aç + tı.', 'aç + tı.', { skill: 'form' }],
  ['do', 'Say that you have never done it', 'قل إنك لم تفعله قط', 'Ayran içtim.', 'Hiç ayran içmedim.|Ben hiç ayran içmedim.|Ayran hiç içmedim.', 'hiç + iç-me-dim.', 'hiç + iç-me-dim.', { skill: 'hic' }],
  ['tr', 'I came to Türkiye three years ago.', 'جئت إلى تركيا قبل ثلاث سنوات.', 'Türkiye’ye üç yıl önce geldim.|Üç yıl önce Türkiye’ye geldim.|Ben üç yıl önce Türkiye’ye geldim.|Üç sene önce Türkiye’ye geldim.', { skill: 'when' }],
  ['tr', 'Have you ever eaten fish soup? (sen)', 'هل سبق أن أكلت حساء السمك؟', 'Hiç balık çorbası yedin mi?|Hiç balık çorbası içtin mi?|Daha önce hiç balık çorbası içtin mi?|Daha önce balık çorbası içtin mi?', { skill: 'hic' }],
  ['tr', 'She got married at twenty-five.', 'تزوجت في الخامسة والعشرين.', 'Yirmi beş yaşında evlendi.|O yirmi beş yaşında evlendi.', { skill: 'when' }],
  ['fix', 'Hiç Kars’a gittim.', 'Hiç Kars’a gitmedim.|Kars’a hiç gitmedim.', 'never needs a negative verb.', '«قط» تحتاج فعلًا منفيًا.', { skill: 'hic' }],
  ['fix', 'Dedem 1945’de doğdu.', 'Dedem 1945’te doğdu.', 'beş ends in ş: hard.', 'تنتهي beş بـ ş وهو مهموس.', { skill: 'when' }],
  ['mc', 'Önce küçük bir dükkân açtı. ___ ikinci dükkânı da açtı.', ['İki yıl sonra', 'İki yıl önce', 'Hiç'], 0, 'The second shop came later.', 'الدكان الثاني جاء بعد ذلك.', { skill: 'join' }],
  ['build', 'biz / 2020 / bu ev / yerleş-', '2020’de bu eve yerleştik.|Biz 2020’de bu eve yerleştik.|Bu eve 2020’de yerleştik.|Biz bu eve 2020’de yerleştik.|2020 yılında bu eve yerleştik.', 'Say when you moved in here.', 'قل متى استقررتم هنا.', { skill: 'form' }]
],
dictation: [['Annem Konya’da doğdu.', 'My mother was born in Konya.', 'ولدت أمي في قونية.'], ['Üç yıl önce mezun oldum.', 'I graduated three years ago.', 'تخرجت قبل ثلاث سنوات.'], ['Hiç vazgeçmedim.', 'I never gave up.', 'لم أستسلم قط.']],
readMore: [
  ['mc', 'What is the best title for the text?', [['She never gave up', 'لم تستسلم قط'], ['A thief in the night', 'لص في الليل'], ['Bread recipes', 'وصفات خبز']], 0, 'From the bank manager who laughed to the university exam: she keeps going.', 'من المدير الذي ضحك إلى امتحان الجامعة: تواصل دائمًا.', { plain: true, pr: 'ما أفضل عنوان للنص؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Why did she not go to middle school?', [['There was none in the village', 'لم تكن هناك مدرسة في القرية'], ['She did not like school', 'لم تحب المدرسة'], ['She got married', 'تزوجت']], 0, '“Köyde ortaokul yoktu.”', '«Köyde ortaokul yoktu.»', { plain: true, pr: 'لماذا لم تذهب إلى المدرسة الإعدادية؟', ask: ['Detail', 'تفصيل'] }]
],
summary: { task: ['Close the text. Tell Zehra Usta’s life in five sentences, each with a time word.', 'أغلق النص واروِ حياة الأسطى زهرة في خمس جمل، في كل منها كلمة وقت.'], model: 'Zehra Usta 1958’de doğdu. On dokuz yaşında evlendi. 1994’te bankalara gitti ve sonunda kredi aldı. O yıl ilk fırınını açtı. Altmış yaşında liseye başladı.' },
mission: { title: ['A life I admire', 'حياة تعجبني'], task: ['Ask an older person in your family about their life, or think of someone you know well. Tell the story aloud, then write it.', 'اسأل شخصًا كبيرًا في عائلتك عن حياته أو فكر في شخص تعرفه جيدًا. اروِ القصة بصوت عالٍ ثم اكتبها.'],
  steps: [['Born when and where', 'متى وأين وُلد'], ['School and first job', 'المدرسة وأول عمل'], ['A hard moment', 'لحظة صعبة'], ['What came later: … yıl sonra, sonunda', 'ما جاء بعد ذلك: ‏… yıl sonra, sonunda'], ['Today, and why you admire them', 'اليوم، ولماذا يعجبك']],
  model: 'Teyzem Salma 1968’de Halep’te doğdu. On sekiz yaşında bir okulda işe başladı. 2013’te Türkiye’ye geldi. İlk yıl çok zor geçti ama Türkçe kursuna başladı. İki yıl sonra sınavı kazandı. Sonunda bir okulda iş buldu. Bugün emekli ama hâlâ çocuklara ders veriyor. O benim kahramanım.' },
aloud: ['1995’te Ankara’da doğdum.', 'Kaç yılında mezun oldunuz?', 'Hiç ödül kazandın mı?', 'On yıl sonra kendi dükkânını açtı.'],
auto: { min: 40, need: [['end', 4, 'dı|di|du|dü|tı|ti|tu|tü|dım|dim|dum|düm|tım|tim|tum|tüm', 'four past verbs', 'أربعة أفعال ماضية'], ['any', 1, 'önce|sonra|sonunda|ertesi', 'önce, sonra, sonunda', 'önce, sonra, sonunda']] },
slips: [
  { who: 'ar', bad: 'Hiç gittim oraya.', good: 'Oraya hiç gitmedim.', why: ['hiç does not make the sentence negative by itself.', '‏hiç وحدها لا تنفي الجملة.'] },
  { who: 'en', bad: 'Türkiye’de iki yıl yaşadım. (and I still live there)', good: 'İki yıldır Türkiye’de yaşıyorum.', why: ['“Have lived” that continues today is -iyor with -DIr.', 'ما بدأ في الماضي وما زال مستمرًا: ‎-iyor مع ‎-DIr.'] },
  { who: 'all', bad: '1995’de', good: '1995’te', why: ['Listen to the last word: beş.', 'اسمع آخر كلمة: ‏beş.'] },
  { who: 'all', bad: 'önce üç yıl', good: 'üç yıl önce', why: ['First the time, then önce.', 'الوقت أولًا ثم önce.'] }
],
test: [
  ['suf', 'Ünlü yazar yetmiş yaşında bir ödül kazan___.', 'dı', ['dı', 'di', 'tı', 'dım'], 'kazan: a.', 'kazan: حركة a.', { stem: 'kazan', skill: 'form' }],
  ['suf', 'Kuzenim 2006’___ doğdu.', 'da', ['da', 'de', 'ta', 'ya'], '2006 ends in altı: ı.', 'تنتهي 2006 بـ altı: حركة ı.', { stem: 'altı', skill: 'when' }],
  ['mc', 'Bugün 2026. Emre 2021’de mezun oldu. Emre ___ mezun oldu.', ['beş yıl önce', 'beş yıl sonra', 'beş yaşında'], 0, '2026 – 2021 = 5, back from today.', '‏2026 – 2021 = 5 إلى الوراء من اليوم.', { skill: 'when', no: { 'beş yaşında': ['Nobody graduates at five!', 'لا أحد يتخرج في الخامسة من عمره!'] } }],
  ['mc', '— Daha önce Konya’ya gittin mi? — Evet, ___.', ['iki kez gittim', 'hiç gittim', 'hiç gitmedim'], 0, 'Yes: how many times.', 'نعم: كم مرة.', { skill: 'hic' }],
  ['fill', 'Müdür işe geç gel___ (olumsuz, o).', 'medi', 'past, not', 'gel-me-di.', 'gel-me-di.', { skill: 'form' }],
  ['do', 'Ask a stranger in what year', 'اسأل شخصًا غريبًا في أي سنة', '1988’de doğdum.', 'Kaç yılında doğdunuz?|Siz kaç yılında doğdunuz?|Ne zaman doğdunuz?|Hangi yılda doğdunuz?', 'Kaç yılında …?', 'Kaç yılında …?', { skill: 'when' }],
  ['tr', 'He never gave up.', 'لم يستسلم قط.', 'Hiç vazgeçmedi.|O hiç vazgeçmedi.', { skill: 'hic' }],
  ['tr', 'We lived in Ankara for ten years.', 'عشنا في أنقرة عشر سنوات.', 'On yıl Ankara’da yaşadık.|Ankara’da on yıl yaşadık.|Biz on yıl Ankara’da yaşadık.|Biz Ankara’da on yıl yaşadık.', { skill: 'form' }],
  ['fix', 'Ben önce dört yıl mezun oldum.', 'Ben dört yıl önce mezun oldum.|Dört yıl önce mezun oldum.', 'Time first, then önce.', 'الوقت أولًا ثم önce.', { skill: 'when' }],
  ['fix', 'Onlar yeni bir ada keşfetdi.', 'Onlar yeni bir ada keşfetti.|Onlar yeni bir ada keşfettiler.', 't is hard: -ti.', 't مهموس: ‎-ti.', { skill: 'form' }]
],
recall: [['I was born in 2000.', 'ولدت عام 2000.', '2000’de doğdum.'], ['In what year did you graduate? (siz)', 'في أي سنة تخرجت؟', 'Kaç yılında mezun oldunuz?'], ['three years ago', 'قبل ثلاث سنوات', 'üç yıl önce'], ['the next day', 'اليوم التالي', 'ertesi gün'], ['Have you ever been to Kars?', 'هل سبق أن ذهبت إلى قارص؟', 'Hiç Kars’a gittin mi?'], ['I have never seen a camel.', 'لم أرَ جملًا قط.', 'Hiç deve görmedim.'], ['She got married at twenty.', 'تزوجت في العشرين.', 'Yirmi yaşında evlendi.']],
skills: { form: ['the past form', 'صيغة الماضي'], when: ['years, ages, ago, later', 'السنوات والأعمار وقبل وبعد'], hic: ['ever and never', 'هل سبق ولم قط'], join: ['joining a story', 'ربط القصة'] }
});
