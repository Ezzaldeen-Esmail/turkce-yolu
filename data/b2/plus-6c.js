/* B2 · 6C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b2-6c', {
tag: 'b2-ustelik', min: 95, sittings: 3,
can: [['Add a stronger point: üstelik, hatta', 'أن تضيف ما هو أقوى: ‏üstelik, hatta'], ['Add one more point: ayrıca', 'أن تضيف نقطة أخرى: ‏ayrıca'], ['Say “even so”: bununla birlikte', 'أن تقول «ومع ذلك»: ‏bununla birlikte'], ['Present facts so that they get more surprising', 'أن تقدم الحقائق بإدهاش متصاعد']],
warm: [
  ['b2-oysaki', ['mc', 'Onu zengin sanıyorlar; ___ borcu var.', ['oysaki', 'neyse ki', 'mademki'], 0, 'Belief and truth.', 'ظن وحقيقة.', { no: { 'neyse ki': ['Debts are no luck.', 'الديون ليست حظًا.'], 'mademki': ['That is “since”.', 'هذه «ما دام».'] } }]],
  ['b2-da', ['fix', 'Bende geliyorum.', 'Ben de geliyorum.', 'me too: apart.', 'أنا أيضًا: منفصلة.']],
  ['b1-sa-bile', ['do', 'Add “even” to my father', 'أضف «حتى» إلى أبي', 'Babam güldü.', 'Babam bile güldü.', 'bile after the word.', '‏bile بعد الكلمة.']]
],
intro: {
  title: 'Üstelik bedava!', en: 'And it’s free on top of that!', ar: 'وفوق ذلك مجاني!',
  scene: ['Kerem has found a flat. He praises it on the phone; Yusuf is listening carefully to what is missing.', 'وجد كرم شقة. يمدحها على الهاتف، ويوسف يستمع بعناية إلى ما ينقص.'],
  lines: [
    ['Kerem', 'Harika bir ev buldum! Kirası ucuz, üstelik denize yakın.', 'I’ve found a wonderful flat! The rent is low, and what’s more it’s near the sea.', 'وجدت بيتًا رائعًا! إيجاره رخيص وفوق ذلك قريب من البحر.'],
    ['Yusuf', 'Ne kadar yakın?', 'How near?', 'كم هو قريب؟'],
    ['Kerem', 'Çok yakın. Hatta kışın deniz eve geliyor!', 'Very near. In winter the sea even comes to the flat!', 'قريب جدًا. بل إن البحر يأتي إلى البيت شتاءً!'],
    ['Yusuf', 'Kerem … Başka?', 'Kerem … Anything else?', 'كرم … وماذا أيضًا؟'],
    ['Kerem', 'Ayrıca çok aydınlık. Çatısı yok gibi.', 'Besides, it’s very light. It has hardly any roof.', 'وهو أيضًا مضيء جدًا. يكاد يكون بلا سقف.'],
    ['Yusuf', 'Ev kötü; bununla birlikte senin iyimserliğin harika.', 'The flat is bad; even so, your optimism is wonderful.', 'البيت سيئ، ومع ذلك فتفاؤلك رائع.']
  ],
  notice: [
    ['mc', '“Ucuz, üstelik denize yakın.” What does üstelik do?', [['adds a second plus', 'تضيف ميزة ثانية'], ['says the opposite', 'تقول العكس'], ['gives a reason', 'تعطي سببًا']], 0, 'And on top of that …', 'وفوق ذلك …', { plain: true, pr: '\u200e“Ucuz, üstelik denize yakın.”\u200e ماذا تفعل üstelik؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Ev neden aydınlık?', ['Çatısı neredeyse yok', 'Pencereleri büyük', 'Güneye bakıyor'], 0, '“Çatısı yok gibi.”', '«Çatısı yok gibi.»']
  ]
},
rules: [
  { h: ['üstelik: and on top of that', '‏üstelik: وفوق ذلك'],
    p: [['A second point in the same direction: good + good or bad + bad. Ucuz, üstelik lezzetli. Geç kaldı, üstelik özür dilemedi.', 'نقطة ثانية في الاتجاه نفسه: حسن + حسن أو سيئ + سيئ. ‏Ucuz, üstelik lezzetli.‎ ‏Geç kaldı, üstelik özür dilemedi.']],
    check: [['mc', 'Otel kirliydi, ___ çok pahalıydı.', ['üstelik', 'bununla birlikte', 'neyse ki'], 0, 'Two bad points together.', 'سيئ + سيئ.', { skill: 'add', no: { 'bununla birlikte': ['Dirty and expensive go the same way.', 'القذارة والغلاء في الاتجاه نفسه.'], 'neyse ki': ['Expensive is no luck.', 'الغلاء ليس حظًا.'] } }]] },
  { h: ['hatta: one step higher', '‏hatta: درجة أعلى'],
    p: [['After hatta comes something more surprising: Onu tanıyorum, hatta akrabayız. It must climb: Parası var, hatta çok zengin. Often with bile: Hatta babam bile güldü.', 'بعد hatta يأتي ما هو أكثر إدهاشًا: ‏Onu tanıyorum, hatta akrabayız.‎ ويجب أن تصعد: ‏Parası var, hatta çok zengin.‎ وكثيرًا مع bile: ‏Hatta babam bile güldü.']],
    pair: [['Yoruldum, hatta uyuyakaldım.', 'I got tired; I even fell asleep.', 'تعبت بل غلبني النوم.'], ['✗ Uyuyakaldım, hatta yoruldum.', 'It goes down the stairs: wrong.', 'هنا تنزل الدرجات: خطأ.']],
    check: [['mc', 'Bu dili anlıyor, ___ şiir yazıyor.', ['hatta', 'oysaki', 'çünkü'], 0, 'Poems are a step higher.', 'الشعر درجة أعلى.', { skill: 'climb', no: { 'oysaki': ['Nothing is contradicted.', 'لا تناقض.'], 'çünkü': ['Poems are no reason.', 'الشعر ليس سببًا.'] } }]] },
  { h: ['ayrıca: besides', '‏ayrıca: إضافة إلى ذلك'],
    p: [['Neutral: one more point, neither stronger nor more surprising. Good in letters and lists: Kira 9.000 lira. Ayrıca depozito var.', 'محايدة: نقطة أخرى لا أقوى ولا أكثر إدهاشًا. مناسبة للرسائل والقوائم: ‏Kira 9.000 lira. Ayrıca depozito var.']],
    check: [['mc', 'Bir e-postada: “Form ektedir. ___ kimliğinizin fotokopisi gerekiyor.”', ['Ayrıca', 'Hatta', 'Neyse ki'], 0, 'Just one more thing.', 'مجرد أمر آخر.', { skill: 'add', no: { 'Hatta': ['A photocopy is no surprise.', 'النسخة ليست مفاجأة.'], 'Neyse ki': ['That is “luckily”.', 'هذه «لحسن الحظ».'] } }]] },
  { h: ['bununla birlikte: even so', '‏bununla birlikte: ومع ذلك'],
    p: [['Both are true, though they pull in different directions: Bu iş zor; bununla birlikte çok şey öğreniyorum. Same meaning: bununla beraber, yine de.', 'كلاهما صحيح مع أنهما في اتجاهين مختلفين: ‏Bu iş zor; bununla birlikte çok şey öğreniyorum.‎ وبالمعنى نفسه: ‏bununla beraber, yine de.']],
    check: [['mc', 'İlaç pahalı; ___ çok etkili.', ['bununla birlikte', 'üstelik', 'ayrıca'], 0, 'minus + plus.', 'سلبي + إيجابي.', { skill: 'even', no: { 'üstelik': ['The two points go in different directions.', 'النقطتان في اتجاهين مختلفين.'], 'ayrıca': ['The contrast would be lost.', 'عندها يضيع التضاد.'] } }]] },
  { h: ['An order for telling facts', 'ترتيب لسرد الحقائق'],
    p: [['Fact → ayrıca (one more) → üstelik (stronger) → hatta (a surprise) → bununla birlikte (but still …). Do not use all of them in every text; two or three are enough.', 'حقيقة ← ayrıca (أخرى) ← üstelik (أقوى) ← hatta (مفاجأة) ← bununla birlikte (ومع ذلك …). لا تستخدمها كلها في كل نص، فاثنتان أو ثلاث تكفي.']],
    check: [['mc', 'Which order climbs?', ['Yürür, koşar, hatta uçar.', 'Uçar, hatta yürür.', 'Koşar, hatta durur.'], 0, 'From weak to strong.', 'من الأضعف إلى الأقوى.', { pr: 'أي ترتيب يتصاعد؟', skill: 'climb', no: { 'Uçar, hatta yürür.': ['Walking is less than flying.', 'المشي أقل من الطيران.'], 'Koşar, hatta durur.': ['Stopping is no higher step.', 'التوقف ليس درجة أعلى.'] } }]] }
],
graded: [
  { h: ['1. More of the same', '1. المزيد في الاتجاه نفسه'], ex: [['Ucuz, üstelik çok lezzetli.', 'It’s cheap, and what’s more very tasty.', 'رخيص وفوق ذلك لذيذ جدًا.'], ['Geç kaldı, üstelik özür dilemedi.', 'He was late, and on top of that he didn’t apologise.', 'تأخر وفوق ذلك لم يعتذر.']] },
  { h: ['2. One step higher', '2. درجة أعلى'], ex: [['Onu tanıyorum, hatta akrabayız.', 'I know him; we are even related.', 'أعرفه، بل نحن أقارب.'], ['Bu yemeği sevdim, hatta tarifini aldım.', 'I liked this dish; I even took the recipe.', 'أحببت هذا الطبق، بل أخذت وصفته.']] },
  { h: ['3. Besides; even so', '3. إضافة إلى ذلك؛ ومع ذلك'], ex: [['İlaç pahalı; ayrıca bulmak zor.', 'The medicine is expensive; besides, it’s hard to find.', 'الدواء غالٍ، إضافة إلى أن إيجاده صعب.'], ['Yoruldum; bununla birlikte mutluyum.', 'I’m tired; even so, I’m happy.', 'تعبت، ومع ذلك أنا سعيد.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Yeni müdür nasıl?', 'What’s the new manager like?', 'كيف المدير الجديد؟'], ['— Çok nazik. Hatta bugün bize çay yaptı!', 'Very polite. Today he even made us tea!', 'لطيف جدًا. بل أعد لنا الشاي اليوم!'], ['— Gerçekten mi?', 'Really?', 'حقًا؟'], ['— Evet, üstelik kötü bir haberi yokmuş!', 'Yes, and what’s more, he had no bad news!', 'نعم، وفوق ذلك لم يكن لديه خبر سيئ!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Karga akıllı bir kuştur; insan yüzlerini tanır, hatta kendisine iyi davrananı unutmaz.', 'The crow is a clever bird; it recognises human faces and doesn’t even forget those who treated it well.', 'الغراب طائر ذكي؛ يتعرف على وجوه البشر، بل لا ينسى من أحسن إليه.'], ['Bu köyde internet yok, market de uzak; bununla birlikte burada geçirdiğim yaz hayatımın en güzel yazıydı.', 'There is no internet in this village and the shop is far away; even so, the summer I spent here was the best of my life.', 'لا إنترنت في هذه القرية والمتجر بعيد، ومع ذلك كان الصيف الذي قضيته هنا أجمل صيف في حياتي.']] }
],
coreNote: ['Animals, and words for telling amazing things.', 'الحيوانات، وكلمات لسرد العجائب.'],
core: [
  { h: ['Animals', 'الحيوانات'], w: [['boğa', [['boğalar', 'bulls', 'ثيران']], [['kızgın bir boğa', 'an angry bull', 'ثور غاضب']]], ['denizatı', [['denizatları', 'seahorses', 'أحصنة البحر']], [['küçük bir denizatı', 'a little seahorse', 'حصان بحر صغير']]], ['sivrisinek', [['sivrisinekler', 'mosquitoes', 'بعوض']], [['sivrisinek ısırığı', 'a mosquito bite', 'لسعة بعوضة']]], ['yavru', [['yavruları', 'its young', 'صغاره']], [['yavru kedi', 'a kitten', 'قطة صغيرة']]], ['hörgüç', [['hörgücü', 'its hump', 'سنامه']], [['devenin hörgücü', 'the camel’s hump', 'سنام الجمل']]]] },
  { h: ['Telling amazing things', 'سرد العجائب'], w: [['şaşmak', [['şaştım', 'I was amazed', 'اندهشت']], [['bu işe şaşmak', 'to be amazed at this', 'يندهش لهذا الأمر']]], ['gerçek dışı', [['gerçek dışıydı', 'it was unreal', 'كان غير واقعي']], [['gerçek dışı bir hikâye', 'an untrue story', 'قصة غير حقيقية']]], ['dillere destan', [['dillere destandı', 'it was legendary', 'كان حديث الناس']], [['dillere destan bir düğün', 'a legendary wedding', 'زفاف يتحدث عنه الجميع']]], ['kelime hazinesi', [['kelime hazinesi geniş', 'with a large vocabulary', 'واسع المفردات']], [['kelime hazinesini geliştirmek', 'to build one’s vocabulary', 'تنمية المفردات']]]] },
  { h: ['Useful', 'مفيدة'], w: [['pekiştirmek', [['pekiştirdi', 'it reinforced', 'عزّز']], [['öğrendiklerini pekiştirmek', 'to consolidate what one has learnt', 'ترسيخ ما تعلمه']]], ['saydam', [['saydamdır', 'it is transparent', 'هو شفاف']], [['saydam bir poşet', 'a transparent bag', 'كيس شفاف']]], ['sahiplenmek', [['sahiplendik', 'we adopted it', 'تبنيناه']], [['sokak kedisini sahiplenmek', 'to adopt a stray cat', 'تبني قطة شاردة']]]] }
],
extra: [['üstelik', 'what is more', 'وفوق ذلك'], ['hatta', 'even', 'بل حتى'], ['ayrıca', 'besides, also', 'إضافة إلى ذلك'], ['bununla birlikte', 'even so', 'ومع ذلك'], ['yine de', 'still, nevertheless', 'مع ذلك'], ['karga', 'crow', 'غراب'], ['ahtapot', 'octopus', 'أخطبوط'], ['ceviz', 'walnut', 'جوز']],
guided: [
  ['match', [['üstelik', 'and on top of that · وفوق ذلك'], ['hatta', 'even · بل حتى'], ['ayrıca', 'one more point · نقطة أخرى'], ['bununla birlikte', 'even so · ومع ذلك'], ['oysaki', 'but in truth · بينما في الحقيقة']], 'Match the word with its job.', 'صل الكلمة بوظيفتها.'],
  ['mc', 'Bana yardım etti, ___ beni eve kadar bıraktı.', ['hatta', 'oysaki', 'bununla birlikte'], 0, 'A step higher.', 'درجة أعلى.', { skill: 'climb', hint: ['Is the second thing more than the first?', 'هل الثاني أكثر من الأول؟'], see: ['Onu tanıyorum, hatta akrabayız.', 'I know him; we are even related.', 'أعرفه، بل نحن أقارب.'], no: { 'oysaki': ['There is no wrong belief.', 'لا ظن خاطئًا هنا.'], 'bununla birlikte': ['The two don’t pull apart.', 'لا تضاد بينهما.'] } }],
  ['mc', 'Yol uzun, ___ yağmur yağıyor.', ['üstelik', 'bununla birlikte', 'neyse ki'], 0, 'bad + bad.', 'سيئ + سيئ.', { skill: 'add', hint: ['Do both points go the same way?', 'هل النقطتان في الاتجاه نفسه؟'], no: { 'bununla birlikte': ['There is no contrast.', 'لا تضاد.'], 'neyse ki': ['Rain is no luck here.', 'المطر ليس حظًا هنا.'] } }],
  ['order', 'Ev küçük; bununla birlikte bahçesi çok güzel.', 'The house is small; even so, its garden is very beautiful.', 'البيت صغير، ومع ذلك حديقته جميلة جدًا.', { hint: ['The minus first, then the plus.', 'السلبي أولًا ثم الإيجابي.'] }],
  ['fill', 'Sıcak, kalabalık, ___lik gürültülü bir yerdi.', 'üste', 'start of the word', 'üstelik.', '‏üstelik.', { skill: 'add', hint: ['Three bad points in a row.', 'ثلاث نقاط سيئة متتالية.'] }],
  ['mc', 'Çok güldük, ___ dedem bile güldü.', ['hatta', 'ayrıca', 'oysaki'], 0, 'hatta … bile.', '‏hatta … bile.', { skill: 'climb', hint: ['bile is a friend of one of these words.', '‏bile صديقة إحدى هذه الكلمات.'], no: { 'ayrıca': ['The surprise would be lost.', 'عندها تضيع المفاجأة.'], 'oysaki': ['Nothing is contradicted.', 'لا تناقض.'] } }],
  ['mc', 'Bu bilgi doğru mu, emin değilsin. En dürüst cümle: …', ['Bir yerde okudum, ama kaynağından emin değilim.', 'Kesinlikle doğru!', 'Herkes biliyor bunu.'], 0, 'Say where it comes from and how sure you are.', 'قل من أين أتى ومدى تأكدك.', { skill: 'even', hint: ['What do you really know?', 'ماذا تعرف حقًا؟'], no: { 'Kesinlikle doğru!': ['You said that you’re not sure.', 'قلت إنك لست متأكدًا.'], 'Herkes biliyor bunu.': ['That is no source.', 'هذا ليس مصدرًا.'] } }],
  ['fill', 'Yoruldum; bununla bir___ mutluyum.', 'likte', 'the rest of the word', 'bununla birlikte.', '‏bununla birlikte.', { skill: 'even', hint: ['“together with this”', '«مع هذا»'] }]
],
practice: [
  ['do', 'Join them with üstelik', 'اربطهما بـ üstelik', 'Bu telefon eski. Çok yavaş.', 'Bu telefon eski, üstelik çok yavaş.|Bu telefon eski; üstelik çok yavaş.|Bu telefon eski üstelik çok yavaş.|Bu telefon eski. Üstelik çok yavaş.', 'bad + bad.', 'سيئ + سيئ.', { skill: 'add' }],
  ['do', 'Put them in climbing order with hatta', 'رتبهما تصاعديًا بـ hatta', 'Çok iyi yüzüyor. / Yüzüyor.', 'Yüzüyor, hatta çok iyi yüzüyor.|Yüzüyor; hatta çok iyi yüzüyor.|Yüzüyor hatta çok iyi yüzüyor.', 'From weak to strong.', 'من الأضعف إلى الأقوى.', { skill: 'climb' }],
  ['do', 'Join them with bununla birlikte', 'اربطهما بـ bununla birlikte', 'Sınav zordu. Geçtim.', 'Sınav zordu; bununla birlikte geçtim.|Sınav zordu, bununla birlikte geçtim.|Sınav zordu bununla birlikte geçtim.|Sınav zordu. Bununla birlikte geçtim.', 'Hard, and still.', 'صعب ومع ذلك.', { skill: 'even' }],
  ['fill', 'Kahvaltı dahil. ___ havaalanından da alıyorlar.', 'Ayrıca|Üstelik|Hatta', 'one more point', 'Ayrıca: a neutral “besides”.', '‏Ayrıca: إضافة محايدة.', { skill: 'add' }],
  ['fill', 'Bu filmi beğendim, ___ iki kez izledim.', 'hatta|üstelik', 'even', 'Twice: a step higher.', 'مرتين: درجة أعلى.', { skill: 'climb' }],
  ['tr', 'It’s cheap, and what’s more it’s good.', 'رخيص وفوق ذلك جيد.', 'Ucuz, üstelik iyi.|Ucuz üstelik iyi.|Ucuz; üstelik iyi.|Ucuz, üstelik güzel.', { skill: 'add' }],
  ['tr', 'I know her; we are even neighbours.', 'أعرفها، بل نحن جيران.', 'Onu tanıyorum, hatta komşuyuz.|Onu tanıyorum hatta komşuyuz.|Onu tanıyorum; hatta komşuyuz.', { skill: 'climb' }],
  ['tr', 'Did you know? (siz)', 'هل كنتم تعرفون؟', 'Biliyor muydunuz?|Bunu biliyor muydunuz?', { skill: 'add' }],
  ['fix', 'Çok zengin, hatta biraz parası var.', 'Biraz parası var, hatta çok zengin.|Parası var, hatta çok zengin.', 'hatta must climb.', '‏hatta يجب أن تصعد.', { skill: 'climb' }],
  ['fix', 'Ev çok güzel, üstelik çok pahalı, alamam.', 'Ev çok güzel; bununla birlikte çok pahalı, alamam.|Ev çok güzel, bununla birlikte çok pahalı, alamam.|Ev çok güzel ama çok pahalı, alamam.|Ev çok güzel; ne var ki çok pahalı, alamam.', 'plus + minus: a contrast.', 'إيجابي + سلبي: تضاد.', { skill: 'even' }],
  ['build', 'karga / akıllı / üstelik / yüz- / unut- (−, geniş zaman)', 'Karga akıllıdır, üstelik yüzleri unutmaz.|Karga akıllıdır; üstelik yüzleri unutmaz.|Karga akıllı, üstelik yüzleri unutmaz.|Karga akıllı; üstelik yüzleri unutmaz.', 'Two facts about crows, the second stronger.', 'حقيقتان عن الغراب والثانية أقوى.', { skill: 'add' }]
],
dictation: [['Ucuz, üstelik çok lezzetli.', 'It’s cheap, and what’s more very tasty.', 'رخيص وفوق ذلك لذيذ جدًا.'], ['Onu tanıyorum, hatta akrabayız.', 'I know him; we are even related.', 'أعرفه، بل نحن أقارب.'], ['Yoruldum; bununla birlikte mutluyum.', 'I’m tired; even so, I’m happy.', 'تعبت، ومع ذلك أنا سعيد.']],
readMore: [
  ['mc', 'What does the text say about crows’ presents?', [['It happens, but nobody knows why', 'يحدث ذلك لكن لا أحد يعرف السبب'], ['Crows always pay for food', 'الغربان تدفع دائمًا ثمن الطعام'], ['It is only a legend', 'هي مجرد أسطورة']], 0, '“Nedenini kimse kesin olarak bilmiyor.”', '«Nedenini kimse kesin olarak bilmiyor.»', { plain: true, pr: 'ماذا يقول النص عن هدايا الغربان؟', ask: ['Fact or guess?', 'حقيقة أم تخمين؟'] }],
  ['mc', 'What does the last question do with the story?', [['It turns it upside down', 'يقلبها رأسًا على عقب'], ['It proves that crows can’t think', 'يثبت أن الغربان لا تفكر'], ['It asks for walnuts', 'يطلب الجوز']], 0, 'Who has been looking after whom?', 'مَن كان يرعى مَن؟', { plain: true, pr: 'ماذا يفعل السؤال الأخير بالقصة؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Tell three facts about crows and the end of the story, with üstelik and hatta.', 'أغلق النص. اذكر ثلاث حقائق عن الغربان ونهاية القصة مع üstelik و hatta.'], model: 'Kargalar cevizleri arabalara kırdırıyor, üstelik kırmızı ışığı bekliyorlar. İnsan yüzlerini tanıyor, hatta yıllarca unutmuyorlar. Bunu yavrularına da öğretiyorlar. Yazar hastalandıktan sonra balkonda mavi bir düğme buldu. Belki tesadüftü; bununla birlikte düğmeyi paltosuna dikti.' },
mission: { title: ['Did you know?', 'هل كنتم تعرفون؟'], task: ['Present an animal, a food or your town in one minute. Each sentence should surprise more than the last. Say where you know it from. Then write it.', 'قدّم حيوانًا أو طعامًا أو بلدتك في دقيقة. لتكن كل جملة أكثر إدهاشًا من سابقتها. قل من أين تعرف ذلك. ثم اكتبه.'],
  steps: [['A question to begin: Biliyor muydunuz?', 'سؤال للبداية: ‏Biliyor muydunuz?'], ['Fact, then ayrıca or üstelik', 'حقيقة ثم ayrıca أو üstelik'], ['The surprise: hatta', 'المفاجأة: ‏hatta'], ['An “even so”: bununla birlikte', 'ومع ذلك: ‏bununla birlikte'], ['Your source, and a personal thought', 'مصدرك وفكرة شخصية']],
  model: 'Hurma ağacının ne kadar sabırlı olduğunu biliyor muydunuz? Bir ağaç yaklaşık altı yıl meyve vermeden büyür. Sonra elli yıldan uzun süre meyve verir; ayrıca yapraklarından sepet yapılır. Üstelik çölün sıcağında yaşar, hatta tuzlu suya bile dayanır. Bunları dedemden ve bir tarım kitabından öğrendim. Bununla birlikte ağacın da bir isteği varmış: Dedeme göre “ayağı suda, başı güneşte” olmalı. Ben de öyleyim: Ayağım yeni bir şehirde, başım hâlâ köyümün güneşinde.' },
aloud: ['Ucuz, üstelik çok lezzetli.', 'Onu tanıyorum, hatta akrabayız.', 'Biliyor muydunuz?', 'Yoruldum; bununla birlikte mutluyum.'],
auto: { min: 65, need: [['any', 1, 'üstelik|ayrıca', 'üstelik, ayrıca', 'üstelik, ayrıca'], ['any', 1, 'hatta', 'hatta', 'hatta'], ['any', 1, 'bununla', 'bununla birlikte', 'bununla birlikte']] },
slips: [
  { who: 'ar', bad: 'Hatta seni bekledim. (until you)', good: 'Sen gelene kadar bekledim.', why: ['Arabic ḥattā is “until” and “even”; Turkish hatta is only “even”.', '«حتى» العربية للغاية وللمبالغة، و hatta التركية للمبالغة فقط.'] },
  { who: 'en', bad: 'Ucuz, ayrıca hatta iyi.', good: 'Ucuz, üstelik iyi.', why: ['One linking word is enough.', 'أداة ربط واحدة تكفي.'] },
  { who: 'all', bad: 'Çok yorgunum, hatta biraz yorgunum.', good: 'Yorgunum, hatta çok yorgunum.', why: ['hatta climbs.', '‏hatta تصعد.'] },
  { who: 'all', bad: 'Güzel, üstelik çirkin.', good: 'Güzel; bununla birlikte pahalı.', why: ['Opposite directions need bununla birlikte.', 'الاتجاهان المتعاكسان يحتاجان bununla birlikte.'] }
],
test: [
  ['mc', 'Yeni komşumuz çok sessiz, ___ çok yardımsever.', ['üstelik', 'oysaki', 'bununla birlikte'], 0, 'good + good.', 'حسن + حسن.', { skill: 'add' }],
  ['mc', 'Köpeğim beni anlıyor, ___ bazen cevap veriyor!', ['hatta', 'çünkü', 'bu yüzden'], 0, 'A surprise.', 'مفاجأة.', { skill: 'climb' }],
  ['mc', 'Şehir gürültülü; ___ burada yaşamayı seviyorum.', ['bununla birlikte', 'üstelik', 'ayrıca'], 0, 'minus + plus.', 'سلبي + إيجابي.', { skill: 'even' }],
  ['mc', 'Which sentence is built correctly?', ['Koştum, hatta uçtum.', 'Uçtum, hatta yürüdüm.', 'Çok sevdim, hatta biraz sevdim.'], 0, 'From weak to strong.', 'من الأضعف إلى الأقوى.', { pr: 'أي جملة صحيحة البناء؟', skill: 'climb' }],
  ['fill', 'Oda 500 lira, ___ ca kahvaltı 100 lira.', 'ayrı', 'start of the word', 'ayrıca.', '‏ayrıca.', { skill: 'add' }],
  ['do', 'Join them with üstelik', 'اربطهما بـ üstelik', 'Bana yalan söyledi. Güldü.', 'Bana yalan söyledi, üstelik güldü.|Bana yalan söyledi; üstelik güldü.|Bana yalan söyledi üstelik güldü.|Bana yalan söyledi. Üstelik güldü.', 'bad + worse.', 'سيئ + أسوأ.', { skill: 'add' }],
  ['tr', 'I liked the book; I even read it twice.', 'أحببت الكتاب، بل قرأته مرتين.', 'Kitabı sevdim, hatta iki kez okudum.|Kitabı beğendim, hatta iki kez okudum.|Kitabı sevdim, hatta iki kere okudum.|Kitabı beğendim, hatta iki kere okudum.', { skill: 'climb' }],
  ['tr', 'The flat is small; even so, we’re happy.', 'البيت صغير، ومع ذلك نحن سعداء.', 'Ev küçük; bununla birlikte mutluyuz.|Ev küçük, bununla birlikte mutluyuz.|Ev küçük; yine de mutluyuz.|Ev küçük, yine de mutluyuz.', { skill: 'even' }],
  ['fix', 'Sen gelene hatta bekledim.', 'Sen gelene kadar bekledim.', '“Until” is kadar.', '«حتى» للغاية هي kadar.', { skill: 'climb' }],
  ['fix', 'Yemek soğuktu; bununla birlikte tuzsuzdu.', 'Yemek soğuktu, üstelik tuzsuzdu.|Yemek soğuktu; üstelik tuzsuzdu.', 'bad + bad: üstelik.', 'سيئ + سيئ: ‏üstelik.', { skill: 'add' }]
],
recall: [['It’s cheap, and what’s more very tasty.', 'رخيص وفوق ذلك لذيذ جدًا.', 'Ucuz, üstelik çok lezzetli.'], ['I know him; we are even related.', 'أعرفه، بل نحن أقارب.', 'Onu tanıyorum, hatta akrabayız.'], ['I’m tired; even so, I’m happy.', 'تعبت، ومع ذلك أنا سعيد.', 'Yoruldum; bununla birlikte mutluyum.'], ['besides, it’s hard to find', 'إضافة إلى أن إيجاده صعب', 'ayrıca bulmak zor'], ['Did you know? (siz)', 'هل كنتم تعرفون؟', 'Biliyor muydunuz?'], ['to adopt a stray cat', 'تبني قطة شاردة', 'sokak kedisini sahiplenmek'], ['a legendary wedding', 'زفاف يتحدث عنه الجميع', 'dillere destan bir düğün']],
skills: { add: ['ayrıca, üstelik', 'ayrıca, üstelik'], climb: ['hatta', 'hatta'], even: ['bununla birlikte', 'bununla birlikte'] }
});
