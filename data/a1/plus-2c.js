/* A1 · 2C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a1-2c', {
tag: 'a1-tobe', min: 130, sittings: 5,
can: [['Say how you are and where you are', 'أن تقول كيف حالك وأين أنت'], ['Say what somebody is and is not', 'أن تصف شخصًا أو تنفي عنه صفة'], ['Ask a friend: are you hungry, ill, at home?', 'أن تسأل صديقًا: هل أنت جائع، مريض، في البيت؟'], ['Describe a person with opposites', 'أن تصف شخصًا بصفات متضادة']],
warm: [
  ['a1-sen-siz', ['fill', 'Ben Suriyeli___.', 'yim', '“I am”', 'You know this ending from 1A. Today you learn the whole family.', 'تعرف هذه اللاحقة من 1A، واليوم تتعلم العائلة كلها.', { hint: ['Last vowel i, and a vowel at the end.', 'آخر حركة i، والكلمة تنتهي بحركة.'] }]],
  ['a1-loc', ['suf', 'Selin otobüs___.', 'te', ['da', 'de', 'ta', 'te'], 'otobüs: ü, then s.', 'otobüs: حركة ü ثم s.']],
  ['a1-mi', ['do', 'Turn it into a yes/no question', 'حوّلها إلى سؤال بنعم أو لا', 'Bu soru kolay.', 'Bu soru kolay mı?', 'kolay: the last vowel is a.', 'kolay: آخر حركة a.']]
],
intro: {
  title: 'Neredesin?', en: 'Where are you?', ar: 'أين أنت؟',
  scene: ['Yusuf is waiting for Emre in front of the cinema. The film begins in ten minutes. He calls.', 'يوسف ينتظر إمره أمام السينما، والفيلم بعد عشر دقائق. يتصل به.'],
  lines: [
    ['Yusuf', 'Emre, neredesin?', 'Emre, where are you?', 'إمره، أين أنت؟'],
    ['Emre', 'Metrodayım. Sen sinemada mısın?', 'I’m on the metro. Are you at the cinema?', 'أنا في المترو. هل أنت في السينما؟'],
    ['Yusuf', 'Evet, buradayım. Biraz sinirliyim!', 'Yes, I’m here. I’m a bit angry!', 'نعم، أنا هنا. أنا غاضب قليلًا!'],
    ['Emre', 'Özür dilerim! Metro çok yavaş.', 'I’m sorry! The metro is very slow.', 'آسف! المترو بطيء جدًا.'],
    ['Yusuf', 'Aç mısın? Burada tost var.', 'Are you hungry? There are toasted sandwiches here.', 'هل أنت جائع؟ يوجد توست هنا.'],
    ['Emre', 'Aç değilim ama çok susuzum.', 'I’m not hungry, but I’m very thirsty.', 'لست جائعًا لكنني عطشان جدًا.'],
    ['Yusuf', 'Tamam. İki su! Biz Salon 3’teyiz.', 'OK. Two waters! We’re in Screen 3.', 'حسنًا. زجاجتا ماء! نحن في القاعة 3.']
  ],
  notice: [
    ['mc', 'Metrodayım, sinirliyim, susuzum. Who is speaking about whom?', [['The speaker about himself', 'المتكلم عن نفسه'], ['The speaker about his friend', 'المتكلم عن صديقه'], ['Two people about a third', 'اثنان عن شخص ثالث']], 0, 'The m at the end means “I”..', 'حرف m في الآخر يعني «أنا».', { plain: true, pr: '‏Metrodayım, sinirliyim, susuzum: من يتحدث عمّن؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Emre aç mı?', ['Hayır, aç değil.', 'Evet, çok aç.', 'Hayır, Emre yok.'], 0, '“Aç değilim ama çok susuzum.”', '«Aç değilim ama çok susuzum.»']
  ]
},
rules: [
  { h: ['The person is at the end', 'الشخص في آخر الكلمة'],
    p: [['Turkish has no word for “am, are, is”. A small ending on the last word says who it is: yorgunum, I am tired; yorgunsun, you are tired.', 'لا توجد كلمة بمعنى «أكون». لاحقة صغيرة على آخر كلمة تدل على الشخص: ‏yorgunum أنا متعب، yorgunsun أنت متعب.'], ['You do not need ben or sen, because the ending already says it. Use them only to compare: Ben açım, sen toksun. (I’m hungry, you’re full.)', 'لا حاجة إلى ben أو sen لأن اللاحقة تكفي. نستخدمهما للمقارنة: ‏Ben açım, sen toksun‎ (أنا جائع وأنت شبعان).']],
    table: { head: ['', 'mutlu (happy)', 'yorgun (tired)', 'aç (hungry)'], rows: [['ben', 'mutluyum', 'yorgunum', 'açım'], ['sen', 'mutlusun', 'yorgunsun', 'açsın'], ['o', 'mutlu', 'yorgun', 'aç'], ['biz', 'mutluyuz', 'yorgunuz', 'açız'], ['siz', 'mutlusunuz', 'yorgunsunuz', 'açsınız'], ['onlar', 'mutlu(lar)', 'yorgun(lar)', 'aç(lar)']] },
    check: [['mc', '“Hastasınız” means …', [['you are ill (siz)', 'حضرتك مريض / أنتم مرضى'], ['I am ill', 'أنا مريض'], ['we are ill', 'نحن مرضى']], 0, '-sınız belongs to siz.', '‎-sınız تخص siz.', { plain: true, pr: '‏«Hastasınız» تعني …', skill: 'who', no: { 'I am ill': ['I: hastayım, with m.', 'أنا: ‏hastayım بحرف m.'], 'we are ill': ['We: hastayız, with z only.', 'نحن: ‏hastayız بحرف z فقط.'] } }]] },
  { h: ['Four vowels, one rule', 'أربع حركات وقاعدة واحدة'],
    p: [['The vowel of the ending follows the last vowel, as with mI and -lI: a, ı → ı; e, i → i; o, u → u; ö, ü → ü.', 'حركة اللاحقة تتبع آخر حركة كما في mI و ‎-lI: ‏a, ı → ı;‎ ‏e, i → i;‎ ‏o, u → u;‎ ‏ö, ü → ü.'], ['After a vowel, ben and biz put a y in between: iyi-y-im, evde-y-iz.', 'بعد حركة نضع y مع ben و biz: ‏iyi-y-im, evde-y-iz.']],
    parts: [[[['evde', 's', 'at home', 'في البيت'], ['y', 'n', 'linking letter', 'حرف وصل'], ['im', 'e', 'I am', 'أنا']], 'I am at home', 'أنا في البيت'], [[['yorgun', 's', 'tired', 'متعب'], ['um', 'e', 'I am', 'أنا']], 'I am tired', 'أنا متعب'], [[['genç', 's', 'young', 'شاب'], ['siniz', 'e', 'you (siz) are', 'حضرتك']], 'you are young', 'حضرتك شاب']],
    build: { ends: ['ım', 'im', 'um', 'üm', 'yım', 'yim', 'yum', 'yüm'], words: [['yorgun', 'um'], ['evli', 'yim'], ['aç', 'ım'], ['hasta', 'yım'], ['genç', 'im'], ['mutlu', 'yum'], ['doktor', 'um'], ['Türk', 'üm']] },
    check: [['suf', 'Bugün çok mutlu___. (ben)', 'yum', ['yum', 'um', 'yım', 'yüm'], 'mutlu ends in u: y, then u.', 'تنتهي mutlu بـ u: ‏y ثم u.', { stem: 'mutlu', skill: 'vowel', hint: ['Two questions: last vowel? And does the word end in a vowel?', 'سؤالان: ما آخر حركة؟ وهل تنتهي الكلمة بحركة؟'] }]] },
  { h: ['Where I am: -DA + person', 'أين أنا: ‎-DA + الشخص'],
    p: [['Now you can say what you learned as a phrase in 2A: ev-de-y-im. First the place, then the person.', 'الآن تفهم العبارة التي حفظتها في 2A: ‏ev-de-y-im.‎ المكان أولًا ثم الشخص.'], ['Asking: Neredesin? Neredesiniz? The place word nerede takes the person too.', 'للسؤال: ‏Neredesin? Neredesiniz?‎ حتى nerede تأخذ لاحقة الشخص.']],
    parts: [[[['okul', 's', 'school', 'مدرسة'], ['da', 'c', 'at', 'في'], ['sın', 'e', 'you are', 'أنت']], 'you are at school', 'أنت في المدرسة'], [[['iş', 's', 'work', 'عمل'], ['te', 'c', 'at', 'في'], ['y', 'n', 'linking letter', 'حرف وصل'], ['iz', 'e', 'we are', 'نحن']], 'we are at work', 'نحن في العمل']],
    check: [['mc', 'Your mother calls. You are in the library. You say: …', ['Kütüphanedeyim.', 'Kütüphanede.', 'Kütüphaneyim.'], 0, 'Place + person: -de-yim.', 'المكان + الشخص: ‎-de-yim.', { pr: 'تتصل بك أمك وأنت في المكتبة فتقول: …', skill: 'place', no: { 'Kütüphanede.': ['That is “she is in the library”. Who is there now?', 'هذه تعني «هو/هي في المكتبة». من هناك الآن؟'], 'Kütüphaneyim.': ['That says “I am a library”!', 'هذه تعني «أنا مكتبة»!'] } }]] },
  { h: ['Not: the person moves to değil', 'النفي: الشخص ينتقل إلى değil'],
    p: [['The first word loses its ending, and değil takes it: Yorgunum. Yorgun değilim.', 'تفقد الكلمة الأولى لاحقتها وتأخذها değil: ‏Yorgunum. Yorgun değilim.']],
    table: { head: ['', 'Yes', 'No'], rows: [['ben', 'açım', 'aç değilim'], ['sen', 'açsın', 'aç değilsin'], ['o', 'aç', 'aç değil'], ['biz', 'açız', 'aç değiliz'], ['siz', 'açsınız', 'aç değilsiniz']] },
    check: [['mc', 'You feel well. You say: …', ['Hasta değilim.', 'Hastayım değil.', 'Hasta yokum.'], 0, 'The person stands on değil.', 'اللاحقة على değil.', { pr: 'أنت بصحة جيدة فتقول: …', skill: 'not', no: { 'Hastayım değil.': ['The ending cannot stay on hasta. Move it to değil.', 'لا تبقى اللاحقة على hasta، انقلها إلى değil.'], 'Hasta yokum.': ['Yok means “there is none”.', '‏yok تعني «لا يوجد».'] } }]] },
  { h: ['Asking: the person moves to mI', 'السؤال: الشخص ينتقل إلى mI'],
    p: [['In questions mI takes the ending of sen, siz, ben and biz: Aç mısın? Hasta mısınız? For ben: Geç miyim? (Am I late?)', 'في السؤال تأخذ mI لاحقة الشخص: ‏Aç mısın? Hasta mısınız?‎ ومع ben: ‏Geç miyim?‎ (هل أنا متأخر؟)'], ['Only onlar is different: Onlar evdeler mi?', 'فقط onlar تختلف: ‏Onlar evdeler mi?']],
    build: { ends: ['mısın', 'misin', 'musun', 'müsün'], sep: true, words: [['Aç', 'mısın'], ['Evli', 'misin'], ['Yorgun', 'musun'], ['Türk', 'müsün'], ['Evde', 'misin'], ['Okulda', 'mısın'], ['Mutlu', 'musun']] },
    check: [['suf', 'Sen öğrenci ___?', 'misin', ['mısın', 'misin', 'musun', 'müsün'], 'öğrenci: the last vowel is i.', 'öğrenci: آخر حركة i.', { stem: 'öğrenci', sep: true, skill: 'ask', hint: ['Last vowel of öğrenci?', 'ما آخر حركة في öğrenci؟'] }]] }
],
graded: [
  { h: ['1. How I am, where I am', '1. كيف أنا وأين أنا'], ex: [['İyiyim ama biraz yorgunum.', 'I’m fine, but a little tired.', 'أنا بخير لكنني متعب قليلًا.'], ['Biz kafedeyiz.', 'We are at the café.', 'نحن في المقهى.'], ['Sen çok çalışkansın.', 'You are very hard-working.', 'أنت مجتهد جدًا.'], ['Onlar kardeş.', 'They are brothers and sisters.', 'هم إخوة.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Evli değilim, bekârım.', 'I’m not married, I’m single.', 'لست متزوجًا، أنا أعزب.'], ['Bugün evde değiliz.', 'We are not at home today.', 'لسنا في البيت اليوم.'], ['Sen tembel değilsin.', 'You are not lazy.', 'أنت لست كسولًا.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Aç mısınız?', 'Are you hungry?', 'هل أنتم جائعون؟'], ['Neredesin?', 'Where are you?', 'أين أنت؟'], ['Geç miyim?', 'Am I late?', 'هل أنا متأخر؟'], ['Selin hasta mı?', 'Is Selin ill?', 'هل سيلين مريضة؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Alo, müsait misin?', 'Hello, are you free?', 'ألو، هل أنت متفرغ؟'], ['— Şu an toplantıdayım.', 'I’m in a meeting right now.', 'أنا الآن في اجتماع.'], ['— Tamam, sonra. Kolay gelsin!', 'OK, later. Good luck with your work!', 'حسنًا، لاحقًا. أعانك الله!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Ali zengin değil ama çok mutlu.', 'Ali is not rich, but he is very happy.', 'علي ليس غنيًا لكنه سعيد جدًا.'], ['Yorgun değilim, sadece biraz açım.', 'I’m not tired, just a little hungry.', 'لست متعبًا، فقط جائع قليلًا.'], ['Bugün evdeyim çünkü hastayım.', 'I’m at home today because I’m ill.', 'أنا في البيت اليوم لأنني مريض.']] }
],
coreNote: ['Learn each word with its opposite, and say it about yourself.', 'تعلّم كل كلمة مع ضدها وقلها عن نفسك.'],
core: [
  { h: ['How are you?', 'كيف أنت؟'], w: [['aç', [['açım', 'I’m hungry', 'أنا جائع']], [['tok', 'the opposite: full', 'العكس: شبعان']]], ['yorgun', [['yorgunum', 'I’m tired', 'أنا متعب']], [['çok yorgun', 'very tired', 'متعب جدًا']]], ['hasta', [['hastayım', 'I’m ill', 'أنا مريض']], [['Geçmiş olsun!', 'what you say to somebody ill', 'ما تقوله للمريض']]], ['mutlu', [['mutluyum', 'I’m happy', 'أنا سعيد']], [['mutsuz', 'the opposite: unhappy', 'العكس: حزين']]]] },
  { h: ['What is he like?', 'كيف هو؟'], w: [['çalışkan', [['çalışkansın', 'you are hard-working', 'أنت مجتهد']], [['tembel', 'the opposite: lazy', 'العكس: كسول']]], ['kibar', [['kibarsınız', 'you are polite', 'حضرتك مهذب']], [['kibar bir insan', 'a polite person', 'شخص مهذب']]], ['komik', [['komiksin', 'you are funny', 'أنت مضحك']], [['komik bir film', 'a funny film', 'فيلم مضحك']]]] },
  { h: ['In the city', 'في المدينة'], w: [['hastane', [['hastanedeyim', 'I’m at the hospital', 'أنا في المستشفى']], [['devlet hastanesi', 'a state hospital', 'مستشفى حكومي']]], ['durak', [['duraktayım', 'I’m at the stop', 'أنا في الموقف']], [['otobüs durağı', 'a bus stop', 'موقف الحافلات']]], ['market', [['marketteyiz', 'we are at the supermarket', 'نحن في السوبرماركت']], [['en yakın market', 'the nearest supermarket', 'أقرب سوبرماركت']]]] }
],
extra: [['neredesin?', 'where are you?', 'أين أنت؟'], ['susuz', 'thirsty', 'عطشان'], ['tok', 'full, not hungry', 'شبعان'], ['biraz', 'a little', 'قليلًا'], ['bence', 'I think, in my opinion', 'برأيي'], ['hâlâ', 'still', 'ما زال'], ['sen de', 'you too', 'أنت أيضًا'], ['nasıl biri?', 'what is he/she like?', 'كيف هو/هي؟'], ['müdür', 'manager', 'مدير'], ['Alo?', 'Hello? (on the phone)', 'ألو؟']],
sets: [
  { h: ['Places', 'الأماكن'], from: 'hastane', to: 'yer', tip: ['Say them with yourself: Hastanedeyim, marketteyim …', 'قلها عن نفسك: ‏Hastanedeyim, marketteyim …'] },
  { h: ['Jobs and people', 'المهن والناس'], from: 'aşçı', to: 'kardeş', tip: ['For the second sitting: Aşçıyım. Aşçı değilim.', 'للجلسة الثانية: ‏Aşçıyım. Aşçı değilim.'] },
  { h: ['Opposites, part 1', 'الأضداد، الجزء 1'], from: 'aç', to: 'zengin', tip: ['For the third sitting. Learn two at a time: açık, kapalı; dolu, boş.', 'للجلسة الثالثة. احفظ كلمتين معًا: ‏açık, kapalı; dolu, boş.'] },
  { h: ['Opposites, part 2', 'الأضداد، الجزء 2'], from: 'güçlü', to: 'konuşkan', tip: ['For the fourth sitting: uzun, kısa; hızlı, yavaş; kolay, zor.', 'للجلسة الرابعة: ‏uzun, kısa; hızlı, yavaş; kolay, zor.'] },
  { h: ['More describing words', 'صفات أخرى'], from: 'sessiz', to: 'aramak', tip: ['For the fifth sitting. Describe your day with them.', 'للجلسة الخامسة. صف يومك بها.'] }
],
guided: [
  ['match', [['ben', 'evdeyim'], ['sen', 'evdesin'], ['o', 'evde'], ['biz', 'evdeyiz'], ['siz', 'evdesiniz']], 'Match the person with the form.', 'صل الضمير بالصيغة.'],
  ['suf', 'Ben garson___.', 'um', ['ım', 'im', 'um', 'yum'], 'garson: last vowel o, and n is a consonant.', 'garson: آخر حركة o و n حرف ساكن.', { stem: 'garson', skill: 'vowel', hint: ['Does garson end in a vowel?', 'هل تنتهي garson بحركة؟'], see: ['Ben doktorum.', 'I am a doctor.', 'أنا طبيب.'] }],
  ['suf', 'Biz bugün işte___.', 'yiz', ['iz', 'yiz', 'yız', 'siniz'], 'işte ends in e: y, then -iz.', 'تنتهي işte بـ e: ‏y ثم ‎-iz.', { stem: 'işte', skill: 'vowel', hint: ['Two vowels would meet. What stands between?', 'ستلتقي حركتان. ما الذي يقف بينهما؟'], no: { 'siniz': ['That is for siz. The sentence begins with biz.', 'هذه مع siz، والجملة تبدأ بـ biz.'] } }],
  ['mc', 'Your friend looks pale. You ask: …', ['Hasta mısın?', 'Hastasın mı?', 'Hasta mı?'], 0, 'The person goes to mI.', 'تنتقل اللاحقة إلى mI.', { pr: 'يبدو صديقك شاحبًا فتسأله: …', skill: 'ask', hint: ['Where does -sın go in a question?', 'أين تذهب ‎-sın في السؤال؟'], no: { 'Hastasın mı?': ['Close! Move -sın from hasta to mI.', 'قريب! انقل ‎-sın من hasta إلى mI.'], 'Hasta mı?': ['That asks about him or her, not about your friend in front of you.', 'هذا يسأل عن «هو/هي» لا عن صديقك أمامك.'] } }],
  ['order', 'Biz bugün okulda değiliz.', 'We are not at school today.', 'لسنا في المدرسة اليوم.', { hint: ['Değil carries the person and comes last.', '‏değil تحمل لاحقة الشخص وتأتي أخيرًا.'] }],
  ['fill', 'Ben tembel ___, sadece yorgunum.', 'değilim', 'not', 'değil + im.', '‏değil + im.', { skill: 'not', hint: ['Say “not”, and say who.', 'انفِ واذكر الشخص.'] }],
  ['mc', '— Nasılsınız? — ___', ['İyiyiz, teşekkürler.', 'İyisiniz, teşekkürler.', 'İyi, siz.'], 0, 'Two people answer about themselves: biz.', 'شخصان يجيبان عن نفسيهما: ‏biz.', { skill: 'who', ask: ['A couple answers', 'زوجان يجيبان'], hint: ['They speak about themselves.', 'يتحدثان عن نفسيهما.'] }],
  ['order', 'Sen şimdi evde misin?', 'Are you at home now?', 'هل أنت في البيت الآن؟', { hint: ['mI comes after the word you ask about.', 'تأتي mI بعد الكلمة التي تسأل عنها.'] }]
],
practice: [
  ['fill', 'Ben hemşire___.', 'yim', '“I am”', 'After e: -yim.', 'بعد e: ‎-yim.', { stem: 'hemşire', skill: 'vowel' }],
  ['fill', 'Siz çok kibar___.', 'sınız', '“you are” (siz)', 'kibar: a, so -sınız.', 'kibar: حركة a إذن ‎-sınız.', { stem: 'kibar', skill: 'vowel' }],
  ['do', 'Say it about yourself', 'قلها عن نفسك', 'Selin çok yorgun.', 'Çok yorgunum.|Ben çok yorgunum.', 'ben: -um.', '‏ben: ‎-um.', { skill: 'who' }],
  ['do', 'Say that it is not so', 'انفِ الجملة', 'Açım.', 'Aç değilim.', 'The person goes to değil.', 'تنتقل اللاحقة إلى değil.', { skill: 'not' }],
  ['do', 'Say that it is not so', 'انفِ الجملة', 'Biz evdeyiz.', 'Biz evde değiliz.|Evde değiliz.', 'değil + iz.', '‏değil + iz.', { skill: 'not' }],
  ['do', 'Ask your friend if it is true', 'اسأل صديقك هل هذا صحيح', 'Mutlusun.', 'Mutlu musun?', 'The person goes to mI.', 'تنتقل اللاحقة إلى mI.', { skill: 'ask' }],
  ['tr', 'I am at the bus stop.', 'أنا في موقف الحافلة.', 'Duraktayım.|Ben duraktayım.|Otobüs durağındayım.', { skill: 'place' }],
  ['tr', 'Where are you? (siz)', 'أين أنتم؟', 'Neredesiniz?|Siz neredesiniz?', { skill: 'place' }],
  ['fix', 'Ben evde.', 'Ben evdeyim.', '“I am” needs its ending.', '«أنا» تحتاج إلى لاحقتها.', { skill: 'who' }],
  ['fix', 'Yorgunsun mu?', 'Yorgun musun?', 'The person goes to mI.', 'تنتقل اللاحقة إلى mI.', { skill: 'ask' }],
  ['build', 'siz / evli / (soru)', 'Siz evli misiniz?|Evli misiniz?', 'Ask politely if somebody is married.', 'اسأل بأدب هل الشخص متزوج.', { skill: 'ask' }]
],
dictation: [['Bugün çok yorgunum.', 'I’m very tired today.', 'أنا متعب جدًا اليوم.'], ['Neredesiniz?', 'Where are you?', 'أين أنتم؟'], ['Aç değilim, teşekkürler.', 'I’m not hungry, thanks.', 'لست جائعًا، شكرًا.']],
readMore: [
  ['mc', 'Who is really at the café?', [['only Selin', 'سيلين فقط'], ['Selin and Mei', 'سيلين ومي'], ['everybody', 'الجميع']], 0, 'The others are on the metro, at work and at home.', 'الآخرون في المترو والعمل والبيت.', { plain: true, pr: 'من موجود فعلًا في المقهى؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Yusuf is hungry, thirsty and tired. Why is he happy?', [['It is Friday', 'لأنه يوم الجمعة'], ['The metro is empty', 'لأن المترو فارغ'], ['He is at home', 'لأنه في البيت']], 0, '“Bugün cuma!” The weekend begins.', '«Bugün cuma!» تبدأ عطلة نهاية الأسبوع.', { plain: true, pr: 'يوسف جائع وعطشان ومتعب. لماذا هو سعيد؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text and write: where are Selin, Yusuf, Mei and Emre?', 'أغلق النص واكتب: أين سيلين ويوسف ومي وإمره؟'], model: 'Selin kafede, Yusuf metroda, Mei işte. Emre evde, çünkü hasta.' },
mission: { title: ['Me, right now', 'أنا الآن'], task: ['Send a real voice message to a friend, or record yourself: describe yourself at this moment.', 'أرسل رسالة صوتية حقيقية لصديق أو سجّل صوتك: صف نفسك في هذه اللحظة.'],
  steps: [['Where are you?', 'أين أنت؟'], ['How are you? Two words, and one with değil', 'كيف حالك؟ كلمتان، وواحدة مع değil'], ['What are you: student, worker, …?', 'ما عملك: طالب، عامل، …؟'], ['Describe one person near you', 'صف شخصًا قريبًا منك'], ['Ask your friend two questions', 'اسأل صديقك سؤالين']],
  model: 'Merhaba Ali! Ben şimdi evdeyim. Biraz yorgunum ama mutluyum. Aç değilim. Öğrenciyim, bugün ders yok. Emre de burada, o çok komik. Sen neredesin? İyi misin?' },
aloud: ['Neredesin?', 'Şu an toplantıdayım.', 'Aç mısınız?', 'Yorgun değilim, sadece biraz açım.'],
auto: { min: 25, need: [['any', 1, 'değil|değilim|değilsin|değiliz|değilsiniz', 'değil', 'değil'], ['any', 1, 'ama|çünkü', 'ama or çünkü', '‏ama أو çünkü']] },
slips: [
  { who: 'ar', bad: 'Ben yorgun.', good: 'Yorgunum.', why: ['The word alone means “he is tired”. Add the person.', 'في العربية «أنا متعب» تكفي. في التركية يجب أن تضيف لاحقة الشخص.'] },
  { who: 'en', bad: 'Ben am hasta.', good: 'Hastayım.', why: ['“Am” is the ending -yım.', 'لا كلمة مستقلة، بل اللاحقة ‎-yım.'] },
  { who: 'all', bad: 'Açsın mı?', good: 'Aç mısın?', why: ['The person goes to mI.', 'تنتقل اللاحقة إلى mI.'] },
  { who: 'all', bad: 'Hastayım değil.', good: 'Hasta değilim.', why: ['The person goes to değil.', 'تنتقل اللاحقة إلى değil.'] },
  { who: 'all', bad: 'Ben öğrenciim.', good: 'Ben öğrenciyim.', why: ['Two vowels cannot meet: y.', 'لا تلتقي حركتان: نضع y.'] }
],
test: [
  ['suf', 'Sen çok komik___.', 'sin', ['sın', 'sin', 'sun', 'sün'], 'komik: the last vowel is i.', 'komik: آخر حركة i.', { stem: 'komik', skill: 'vowel' }],
  ['suf', 'Ben aşçı___.', 'yım', ['ım', 'yım', 'yim', 'um'], 'aşçı ends in ı: -yım.', 'تنتهي aşçı بـ ı: ‎-yım.', { stem: 'aşçı', skill: 'vowel' }],
  ['fill', 'Biz çok mutlu___.', 'yuz', '“we are”', 'mutlu ends in u: -yuz.', 'تنتهي mutlu بـ u: ‎-yuz.', { stem: 'mutlu', skill: 'vowel' }],
  ['mc', 'A guest arrives. You ask politely: …', ['Yorgun musunuz?', 'Yorgunsunuz mu?', 'Yorgun musun?'], 0, 'siz: musunuz.', '‏siz: musunuz.', { pr: 'يصل ضيف فتسأله بأدب: …', skill: 'ask' }],
  ['do', 'Say that it is not so', 'انفِ الجملة', 'Sen yaşlısın.', 'Sen yaşlı değilsin.|Yaşlı değilsin.', 'değil + sin.', '‏değil + sin.', { skill: 'not' }],
  ['do', 'Ask a friend if it is true', 'اسأل صديقك هل هذا صحيح', 'Okuldasın.', 'Okulda mısın?', 'okulda: a, so mısın.', 'okulda: حركة a إذن mısın.', { skill: 'ask' }],
  ['tr', 'We are at the café.', 'نحن في المقهى.', 'Kafedeyiz.|Biz kafedeyiz.', { skill: 'place' }],
  ['tr', 'I am not ill, I am only tired.', 'لست مريضًا، أنا متعب فقط.', 'Hasta değilim, sadece yorgunum.|Hasta değilim, yalnızca yorgunum.|Ben hasta değilim, sadece yorgunum.', { skill: 'not' }],
  ['fix', 'Siz neredesin?', 'Siz neredesiniz?', 'siz: -siniz.', '‏siz: ‎-siniz.', { skill: 'who' }],
  ['fix', 'Ben mühendis.', 'Ben mühendisim.', '“I am” needs its ending.', '«أنا» تحتاج إلى لاحقتها.', { skill: 'who' }]
],
recall: [['I am tired.', 'أنا متعب.', 'Yorgunum.'], ['You are at home. (sen)', 'أنت في البيت.', 'Evdesin.'], ['We are students.', 'نحن طلاب.', 'Öğrenciyiz.'], ['I am not hungry.', 'لست جائعًا.', 'Aç değilim.'], ['Are you ill? (sen)', 'هل أنت مريض؟', 'Hasta mısın?'], ['Where are you? (siz)', 'أين أنتم؟', 'Neredesiniz?'], ['The endings of ben, sen, biz, siz', 'لواحق ben و sen و biz و siz', '-(y)Im, -sIn, -(y)Iz, -sInIz']],
skills: { who: ['which person', 'أي شخص'], vowel: ['the vowel and the y', 'الحركة وحرف y'], place: ['place + person', 'المكان + الشخص'], not: ['değil + person', '‏değil + الشخص'], ask: ['mI + person', 'mI + الشخص'] }
});
