/* C1 · 2C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-2c', {
tag: 'c1-maliymis', min: 95, sittings: 3,
can: [['Pass on advice: -mAlIymIş', 'أن تنقل نصيحة: ‎-mAlIymIş'], ['Pass on an “if”: -sAymIş', 'أن تنقل شرطًا: ‎-sAymIş'], ['Show plain disbelief: -mIşmIş', 'أن تُظهر عدم التصديق: ‎-mIşmIş'], ['Choose the right distance', 'أن تختار المسافة المناسبة']],
warm: [
  ['b1-mali', ['fill', 'Daha çok su iç___. (sen)', 'melisin', 'should, sen', 'iç-meli-sin.', 'iç-meli-sin.', { stem: 'iç' }]],
  ['c1-acakmis', ['tr', 'They say it will snow tomorrow.', 'يقال إن الثلج سيتساقط غدًا.', 'Yarın kar yağacakmış.']],
  ['c1-yormus', ['mc', '“Güya diyet yapıyormuş!” The speaker …', [['has doubts', 'يشك'], ['is on a diet', 'يتبع حمية'], ['is hungry', 'جائع']], 0, 'güya: doubt.', '‏güya: شك.', { plain: true, pr: '\u200e“Güya diyet yapıyormuş!”\u200e المتكلم …' }]]
],
intro: {
  title: 'Doktor ne dedi?', en: 'What did the doctor say?', ar: 'ماذا قال الطبيب؟',
  scene: ['Remzi has been to the doctor’s. His daughter Zehra wants to hear every word.', 'كان رمزي عند الطبيب. وابنته زهرة تريد سماع كل كلمة.'],
  lines: [
    ['Zehra', 'Baba, doktor ne dedi?', 'Dad, what did the doctor say?', 'أبي، ماذا قال الطبيب؟'],
    ['Remzi', 'Her gün yürümeliymişim, tuzu da azaltmalıymışım.', 'I should walk every day, he says, and cut down on salt.', 'يقول إن عليّ أن أمشي كل يوم وأقلل الملح.'],
    ['Zehra', 'Başka?', 'Anything else?', 'وماذا أيضًا؟'],
    ['Remzi', 'Biraz daha erken gitseymişim ilaç gerekmezmiş.', 'If I had gone a little earlier I wouldn’t have needed medicine, he says.', 'يقول إنني لو ذهبت أبكر قليلًا لما احتجت إلى دواء.'],
    ['Zehra', 'Peki bu kutudaki turşu ne?', 'Then what is this pickle in the box?', 'وما هذا المخلل في العلبة؟'],
    ['Remzi', 'Komşu bırakmış. Ben hiç görmemişim gibi yapalım.', 'The neighbour left it. Let’s pretend I never saw it.', 'تركه الجار. لنتظاهر بأنني لم أره قط.'],
    ['Zehra', 'Baba! Güya kavanoz kendi kendine açılmışmış!', 'Dad! And the jar opened by itself, I suppose!', 'أبي! وكأن المرطبان انفتح وحده!']
  ],
  notice: [
    ['mc', '“Her gün yürümeliymişim.” Whose advice is it?', [['the doctor’s', 'نصيحة الطبيب'], ['Remzi’s own', 'نصيحة رمزي نفسه'], ['Zehra’s', 'نصيحة زهرة']], 0, '-mişim: he passes it on.', '‎-mişim: ينقلها.', { plain: true, pr: '\u200e“Her gün yürümeliymişim.”\u200e نصيحة مَن؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Zehra kavanozun kendi kendine açıldığına inanıyor mu?', ['Hayır, hiç inanmıyor', 'Evet, inanıyor', 'Emin değil'], 0, 'açılmışmış: twice -mIş, no belief at all.', '‏açılmışmış: ‎-mIş مرتين، لا تصديق إطلاقًا.']
  ]
},
rules: [
  { h: ['Advice passed on: yürümeliymişim', 'نصيحة منقولة: ‏yürümeliymişim'],
    p: [['-mAlI + y + -mIş + person. Daha çok uyumalıymışım: I should sleep more, says the doctor. No: içmemeliymişim.', '‎-mAlI + y + -mIş + الشخص. ‏Daha çok uyumalıymışım:‎ يقول الطبيب إن عليّ أن أنام أكثر. والنفي: ‏içmemeliymişim.']],
    parts: [[[['yürü', 's', 'walk', 'يمشي'], ['meli', 't', 'should', 'يجب'], ['ymiş', 't', 'they say', 'يقال'], ['im', 'e', 'I', 'أنا']], 'I should walk, I’m told', 'يقال إن عليّ أن أمشي']],
    check: [['mc', 'Diş hekimi dedi ki: Daha az şeker ___.', ['yemeliymişim', 'yemeliydim', 'yemelisin'], 0, 'You pass on his advice.', 'تنقل نصيحته.', { skill: 'advice', no: { 'yemeliydim': ['That is your own regret.', 'هذا ندمك أنت.'], 'yemelisin': ['That is about sen.', 'هذه عن sen.'] } }]] },
  { h: ['Seen only now', 'أدركته الآن فقط'],
    p: [['The same form for a late discovery: Şemsiye almalıymışım! I should have taken an umbrella (now I see it). Compare almalıydım: I knew it before.', 'الصيغة نفسها لإدراك متأخر: ‏Şemsiye almalıymışım!‎ كان عليّ أن آخذ مظلة (أدركت الآن). قارن ‏almalıydım: كنت أعرف.']],
    check: [['mc', 'Telefonun şarjı bitti! Gece ___.', ['takmalıymışım', 'takarmışım', 'takmışsın'], 0, 'You see it only now.', 'تدرك ذلك الآن فقط.', { skill: 'advice', no: { 'takarmışım': ['That is a habit, they say.', 'هذه عادة منقولة.'], 'takmışsın': ['That is “you have plugged it in”.', 'هذه «لقد أوصلته أنت».'] } }]] },
  { h: ['An “if” passed on: gelseymiş', 'شرط منقول: ‏gelseymiş'],
    p: [['He said: Bilseydim gelirdim. You pass it on: Bilseymiş gelirmiş. Both halves change.', 'قال: ‏Bilseydim gelirdim. وتنقلها: ‏Bilseymiş gelirmiş. يتغير النصفان.']],
    pair: [['“Param olsaydı alırdım.”', '“If I had money I’d buy it.”', '«لو كان لدي مال لاشتريته».'], ['Parası olsaymış alırmış.', 'If he had money he’d buy it, he says.', 'يقول إنه لو كان لديه مال لاشتراه.']],
    check: [['mc', 'Ali diyor ki: Vakti olsaymış bize ___.', ['yardım edermiş', 'yardım ederdi', 'yardım edecek'], 0, 'The second half takes -mIş too.', 'والنصف الثاني يأخذ ‎-mIş أيضًا.', { skill: 'if', no: { 'yardım ederdi': ['The first half has -mış; so has the second.', 'النصف الأول بـ ‎-mış وكذلك الثاني.'], 'yardım edecek': ['It is unreal, not the future.', 'غير حقيقي لا مستقبل.'] } }]] },
  { h: ['Twice -mIş: not a word is true', '‎-mIş مرتين: لا كلمة صحيحة'],
    p: [['Güya beni aramışmış! He called me, or so he says. Only when speaking and with a smile or some anger; never in a formal text.', '‏Güya beni aramışmış!‎ يزعم أنه اتصل بي. في الكلام فقط ومع ابتسامة أو غضب، ولا تُكتب في نص رسمي.']],
    check: [['mc', 'Which speaker believes it least?', ['Bütün gece çalışmışmış!', 'Bütün gece çalışmış.', 'Bütün gece çalıştı.'], 0, 'Twice -mIş: no belief.', '‎-mIş مرتين: لا تصديق.', { pr: 'أي متكلم أقل تصديقًا؟', skill: 'doubt', no: { 'Bütün gece çalışmış.': ['He only passes it on.', 'ينقل الخبر فقط.'], 'Bütün gece çalıştı.': ['He knows it.', 'يعرف ذلك.'] } }]] },
  { h: ['How far away do you stand?', 'على أي مسافة تقف؟'],
    p: [['Hasta: I know it. Hastaymış: I was told. Güya hastaymış: I doubt it. Think first who is listening: the person himself may hear you.', '‏Hasta: أعرف. ‏Hastaymış: قيل لي. ‏Güya hastaymış: أشك. وفكّر أولًا مَن يستمع: قد يسمعك الشخص نفسه.']],
    check: [['mc', 'To your boss about a sick colleague: …', ['Ayşe Hanım bugün hastaymış, gelemeyecekmiş.', 'Güya hastaymış!', 'Hastaymışmış!'], 0, 'You pass it on without a comment.', 'تنقل الخبر دون تعليق.', { pr: 'لمديرك عن زميلة مريضة: …', skill: 'doubt', no: { 'Güya hastaymış!': ['You are calling her a liar.', 'تتهمها بالكذب.'], 'Hastaymışmış!': ['Mockery: not at work.', 'سخرية: ليس في العمل.'] } }]] }
],
graded: [
  { h: ['1. Advice', '1. نصائح'], ex: [['Daha çok dinlenmeliymişim.', 'I should rest more, I’m told.', 'يقال إن عليّ أن أستريح أكثر.'], ['Bu ilacı aç karnına almamalıymışız.', 'We shouldn’t take this medicine on an empty stomach, they say.', 'يقال إنه لا ينبغي أن نأخذ هذا الدواء على معدة فارغة.']] },
  { h: ['2. If', '2. لو'], ex: [['Bilseymiş gelirmiş.', 'If he had known he would have come, he says.', 'يقول إنه لو علم لأتى.'], ['Zengin olsaymış dünyayı gezermiş.', 'If she were rich she’d travel the world, she says.', 'تقول إنها لو كانت غنية لجالت العالم.']] },
  { h: ['3. Not a word is true', '3. لا كلمة صحيحة'], ex: [['Güya beni aramışmış!', 'He called me, or so he says!', 'يزعم أنه اتصل بي!'], ['Trafik varmışmış!', 'There was traffic, of course there was!', 'كان هناك ازدحام، طبعًا!']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Ustayı aradın mı?', 'Did you call the repairman?', 'هل اتصلت بالفني؟'], ['— Aradım. Dün gelmişmiş, biz evde yokmuşuz.', 'I did. He came yesterday, supposedly, and we weren’t at home.', 'اتصلت. يزعم أنه أتى أمس ولم نكن في البيت.'], ['— Biz bütün gün evdeydik!', 'We were at home all day!', 'كنا في البيت طوال اليوم!'], ['— Söyledim. Zili çalmalıymış, onu unutmuş!', 'I told him. He should have rung the bell; he forgot that!', 'قلت له. كان عليه أن يرن الجرس، ونسي ذلك!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Bütün kitaplara göre çocuklarımızla daha çok oynamalıymışız; o kitapları okuyacak zamanı nereden bulacağımızı ise kimse yazmamış.', 'According to all the books we ought to play with our children more; but nobody has written where to find the time to read those books.', 'وفق كل الكتب علينا أن نلعب مع أطفالنا أكثر، غير أن أحدًا لم يكتب من أين نجد الوقت لقراءة تلك الكتب.'], ['Ninem o trene binseymiş dedemle hiç tanışmazmış; yani biz bir gecikmenin çocuklarıyız.', 'If my grandmother had caught that train she would never have met my grandfather; so we are the children of a delay.', 'لو ركبت جدتي ذلك القطار لما تعرفت على جدي قط؛ أي إننا أبناء تأخير.']] }
],
coreNote: ['Many words on this list belong to old poetry and Sufism. Recognise them; the ones here you can use.', 'كثير من كلمات القائمة من الشعر القديم والتصوف. يكفي أن تتعرف عليها، أما هذه فيمكنك استخدامها.'],
core: [
  { h: ['Manner and character', 'السلوك والطبع'], w: [['tavır', [['tavrı', 'his attitude', 'سلوكه']], [['soğuk bir tavır', 'a cold manner', 'سلوك بارد']]], ['nazik', [['naziksiniz', 'you are kind', 'أنتم لطفاء']], [['nazik bir cevap', 'a polite answer', 'جواب مهذب']]], ['sır', [['sırrı', 'its secret', 'سره']], [['sır saklamak', 'to keep a secret', 'كتمان السر']]], ['vicdan azabı', [['vicdan azabı çekiyor', 'his conscience torments him', 'يعذبه ضميره']], [['vicdan azabı çekmek', 'to have a bad conscience', 'يعاني من تأنيب الضمير']]]] },
  { h: ['Useful in texts', 'مفيدة في النصوص'], w: [['bilhassa', [['bilhassa kışın', 'especially in winter', 'وخاصة في الشتاء']], [['bilhassa gençler', 'especially the young', 'وخاصة الشباب']]], ['öz', [['özü', 'its essence', 'جوهره']], [['işin özü', 'the heart of the matter', 'جوهر الأمر']]], ['maksat', [['maksadım', 'my intention', 'قصدي']], [['Maksadım bu değildi.', 'That wasn’t my intention.', 'لم يكن هذا قصدي.']]], ['övgü', [['övgüler', 'praise', 'مدائح']], [['övgü almak', 'to be praised', 'نيل المديح']]], ['tabir', [['tabiri', 'the expression', 'تعبيره']], [['tabiri caizse', 'if I may put it like that', 'إن صح التعبير']]]] },
  { h: ['Said with feeling', 'تقال بشعور'], w: [['Aşk olsun!', [['Aşk olsun sana!', 'How could you!', 'عيب عليك!']], [['Aşk olsun, neden aramadın?', 'Shame on you, why didn’t you call?', 'عيب عليك، لماذا لم تتصل؟']]], ['göz bebeği', [['göz bebeğim', 'the apple of my eye', 'قرة عيني']], [['ailenin göz bebeği', 'the family’s darling', 'قرة عين العائلة']]], ['Değmeyin keyfime!', [['keyfime', 'my pleasure', 'متعتي']], [['Çayım da var, değmeyin keyfime!', 'I’ve even got tea, leave me to my bliss!', 'ومعي شاي أيضًا، دعوني في متعتي!']]]] }
],
extra: [['doktora göre', 'according to the doctor', 'حسب الطبيب'], ['öğüt', 'advice', 'نصيحة'], ['sözde', 'supposedly, so-called', 'المزعوم، كما يُدّعى'], ['küsmek', 'to be offended, not to speak', 'يخاصم، يزعل'], ['tuzu azaltmak', 'to cut down on salt', 'تقليل الملح'], ['aç karnına', 'on an empty stomach', 'على معدة فارغة'], ['bir yastıkta kocamak', 'to grow old together', 'الشيخوخة معًا'], ['bana gelince', 'as for me', 'أما أنا']],
guided: [
  ['match', [['gitmeliyim', 'I must go (I say so) · يجب أن أذهب (رأيي)'], ['gitmeliymişim', 'I must go, I’m told · يقال إن عليّ أن أذهب'], ['gitmeliydim', 'I should have gone · كان عليّ أن أذهب'], ['gitseymiş', 'if he had gone, he says · يقول لو أنه ذهب'], ['gitmişmiş!', 'he went, yeah, right! · ذهب، نعم نعم!']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['fill', 'Doktora göre kahveyi bırakmalıy___.', 'mışım', 'they say, ben', 'bırakmalı-y-mış-ım.', 'bırakmalı-y-mış-ım.', { stem: 'bırakmalıy', skill: 'advice', hint: ['mış + the person ben', '‏mış + الشخص ben'] }],
  ['mc', 'Antrenöre göre maçtan önce iyi ___.', ['uyumalıymışız', 'uyumuşuz', 'uyuyalım mı'], 0, 'His advice, passed on.', 'نصيحته منقولة.', { skill: 'advice', hint: ['It is advice: should.', 'إنها نصيحة: يجب.'], see: ['Daha çok dinlenmeliymişim.', 'I should rest more, I’m told.', 'يقال إن عليّ أن أستريح أكثر.'], no: { 'uyumuşuz': ['That is “we have slept, it seems”.', 'هذه «يبدو أننا نمنا».'], 'uyuyalım mı': ['That is a suggestion of yours.', 'هذا اقتراح منك.'] } }],
  ['fill', 'Haberi ol___ hemen koşarmış.', 'saymış', 'if … he says', 'ol-sa-y-mış.', 'ol-sa-y-mış.', { stem: 'ol', skill: 'if', hint: ['olsaydı, passed on', '‏olsaydı منقولة'] }],
  ['order', 'Genç olsaymış o dağa tekrar çıkarmış.', 'If he were young he would climb that mountain again, he says.', 'يقول إنه لو كان شابًا لصعد ذلك الجبل ثانية.', { hint: ['The “if” first.', 'الشرط أولًا.'] }],
  ['mc', '“Ödevimi köpek yemiş___!”', ['miş', 'tir', 'ti'], 0, 'Nobody believes this one.', 'لا أحد يصدق هذه.', { skill: 'doubt', hint: ['Do you believe the dog story?', 'هل تصدق قصة الكلب؟'], no: { 'tir': ['That would be a serious guess.', 'هذا تخمين جاد.'], 'ti': ['That is a plain “had eaten”.', 'هذه «كان قد أكل» عادية.'] } }],
  ['mc', 'Otobüsü kaçırdın. Şimdi anladın: “Daha erken ___!”', ['çıkmalıymışım', 'çıkarmışım', 'çıkacakmışım'], 0, 'You see it only now.', 'تدرك ذلك الآن.', { skill: 'advice', hint: ['What should you have done?', 'ماذا كان عليك أن تفعل؟'], no: { 'çıkarmışım': ['That is a habit, they say.', 'هذه عادة منقولة.'], 'çıkacakmışım': ['That is somebody’s plan for you.', 'هذه خطة أحدهم لك.'] } }],
  ['mc', 'You write an official report. Which sentence fits?', ['Müşteri aradığını belirtti.', 'Müşteri güya aramışmış.', 'Müşteri aramışmış!'], 0, 'No irony in a report.', 'لا سخرية في تقرير.', { pr: 'تكتب تقريرًا رسميًا. أي جملة تناسب؟', skill: 'doubt', hint: ['A report gives no feelings away.', 'التقرير لا يكشف المشاعر.'], no: { 'Müşteri güya aramışmış.': ['That calls him a liar.', 'هذه تتهمه بالكذب.'], 'Müşteri aramışmış!': ['That is spoken mockery.', 'هذه سخرية محكية.'] } }]
],
practice: [
  ['do', 'Pass on the advice', 'انقل النصيحة', 'Doktor: “Sigarayı bırakmalısın.” (ben)', 'Doktora göre sigarayı bırakmalıymışım.|Sigarayı bırakmalıymışım.', 'bırakmalı-y-mış-ım.', '‏bırakmalı-y-mış-ım.', { skill: 'advice' }],
  ['do', 'Pass on what she said', 'انقل ما قالته', '“Bilseydim yardım ederdim.”', 'Bilseymiş yardım edermiş.', 'Both halves: -mIş.', 'النصفان: ‎-mIş.', { skill: 'if' }],
  ['do', 'Say that you don’t believe it (Güya …)', 'قل إنك لا تصدق', 'Çok üzülmüş.', 'Güya çok üzülmüşmüş!|Güya çok üzülmüşmüş.', 'üzülmüş-müş.', '‏üzülmüş-müş.', { skill: 'doubt' }],
  ['fill', 'Ustaya göre bu makineyi hiç almama___. (biz)', 'lıymışız', 'shouldn’t have, biz', 'alma-ma-lı-y-mış-ız.', 'alma-ma-lı-y-mış-ız.', { stem: 'almama', skill: 'advice' }],
  ['fill', 'Biletler ucuz olsa___ bütün aileyi getirirmiş.', 'ymış', 'if … he says', 'olsa-y-mış.', 'olsa-y-mış.', { stem: 'olsa', skill: 'if' }],
  ['tr', 'I should drink more water, I’m told.', 'يقال إن عليّ أن أشرب ماء أكثر.', 'Daha çok su içmeliymişim.|Daha fazla su içmeliymişim.', { skill: 'advice' }],
  ['tr', 'If he had known he would have come, he says.', 'يقول إنه لو علم لأتى.', 'Bilseymiş gelirmiş.', { skill: 'if' }],
  ['tr', 'He called me, or so he says! (Güya, -mIşmIş)', 'يزعم أنه اتصل بي!', 'Güya beni aramışmış!|Güya beni aramışmış.', { skill: 'doubt' }],
  ['fix', 'Bilseymiş gelirdi.', 'Bilseymiş gelirmiş.', 'Both halves alike.', 'النصفان متشابهان.', { skill: 'if' }],
  ['fix', 'Yürümeliymişim gerek.', 'Yürümeliymişim.', '-mAlI already says “should”.', '‎-mAlI تعني «يجب» وحدها.', { skill: 'advice' }],
  ['build', 'müdür- / göre / biz / daha erken / gel- (-mAlI, duydum)', 'Müdüre göre daha erken gelmeliymişiz.|Müdüre göre biz daha erken gelmeliymişiz.', 'Pass on the manager’s wish.', 'انقل رغبة المدير.', { skill: 'advice' }]
],
dictation: [['Daha çok dinlenmeliymişim.', 'I should rest more, I’m told.', 'يقال إن عليّ أن أستريح أكثر.'], ['Bilseymiş gelirmiş.', 'If he had known he would have come, he says.', 'يقول إنه لو علم لأتى.'], ['Güya beni aramışmış!', 'He called me, or so he says!', 'يزعم أنه اتصل بي!']],
readMore: [
  ['mc', 'Why did Zehra stay thirty years ago?', [['He cared, and left her free', 'اهتم بها وتركها حرة'], ['He locked the door', 'أقفل الباب'], ['She had no suitcase', 'لم تكن لديها حقيبة']], 0, '“O, ıslanmamamı istedi.”', '«O, ıslanmamamı istedi.»', { plain: true, pr: 'لماذا بقيت زهرة قبل ثلاثين سنة؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', 'Why are the couples’ answers funny side by side?', [['They contradict one another', 'يناقض بعضها بعضًا'], ['They are all the same', 'كلها متشابهة'], ['They are in rhyme', 'هي مقفاة']], 0, 'Never angry to bed; always angry to bed.', 'لا تناما متخاصمين؛ ناما متخاصمين.', { plain: true, pr: 'لماذا إجابات الأزواج مضحكة جنبًا إلى جنب؟', ask: ['The tone of the text', 'نبرة النص'] }]
],
summary: { task: ['Close the text. Pass on two pieces of advice, Zehra’s umbrella story and Halim’s denial. Then say what the secret is for you.', 'أغلق النص. انقل نصيحتين وقصة مظلة زهرة وإنكار حليم. ثم قل ما السر برأيك.'], model: 'Bir çifte göre insan küs yatmamalıymış, öbür çifte göre mutlaka küs yatmalıymış. Zehra Hanım bir gece evi terk edecekmiş. Halim Bey ona “Şemsiyeni unutma” demiş; o da merdivene oturup gülmüş. “Kal deseymiş gidermişim” diyor. Halim Bey ise güya bunu özel bir sebeple söylememişmiş. Bence sır, insanı tutmadan korumak.' },
mission: { title: ['What everybody tells me', 'ما يقوله لي الجميع'], task: ['Everybody has advice for you: family, doctor, internet. Pass on three pieces, one with irony, and give your answer. Aloud first, then in writing.', 'الجميع لديه نصائح لك: العائلة والطبيب والإنترنت. انقل ثلاثًا منها، إحداها بسخرية، وأعطِ جوابك. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['Who says it: … göre', 'مَن يقول: ‏… göre'], ['Two pieces of advice: -mAlIymIşIm', 'نصيحتان: ‎-mAlIymIşIm'], ['One “if”: -sAymIş … -(I/A)rmIş', 'شرط واحد: ‎-sAymIş … -(I/A)rmIş'], ['Something you don’t believe: güya', 'شيء لا تصدقه: ‏güya'], ['What you will really do', 'ماذا ستفعل حقًا']],
  model: 'Türkçe öğreniyorum, bu yüzden herkes bana öğüt veriyor. Öğretmenime göre her gün bir sayfa okumalıymışım. Komşuma göre kitapları bırakmalı, pazarda pazarlık yapmalıymışım. Amcam gençliğinde bu kitapları bulsaymış altı ayda şair olurmuş. Kuzenim ise güya Türkçeyi uykusunda öğrenmişmiş, dizileri açık bırakıyormuş! Hepsini denedim. Uyurken yalnızca bir kelime öğrendim: “Yeter!” Onu da duvarın arkasındaki komşu söylüyordu. Bugün pazara kitapla gittim. Satıcı bana hem indirim yaptı hem bir şiir okudu. Belki amcamın kitabını o bulmuş.' },
aloud: ['Daha çok dinlenmeliymişim.', 'Bilseymiş gelirmiş.', 'Güya beni aramışmış!', 'Aşk olsun, neden aramadın?'],
auto: { min: 65, need: [['end', 1, 'lıymış|liymiş|lıymışım|liymişim|lıymışız|liymişiz|lıymışsın|liymişsin', '-mAlIymIş', '‎-mAlIymIş'], ['end', 1, 'saymış|seymiş|saymışım|seymişim|saymışız|seymişiz', '-sAymIş', '‎-sAymIş'], ['any', 1, 'güya|sözde', 'güya', 'güya']] },
slips: [
  { who: 'ar', bad: 'Doktor dedi lazım yürümeliyim.', good: 'Yürümeliymişim.', why: ['“He said it is necessary that …”: Turkish needs one word.', '«قال إنه يلزم أن …»: تكفي كلمة واحدة في التركية.'] },
  { who: 'en', bad: 'Doktor diyor ben yürümeliyim.', good: 'Doktora göre yürümeliymişim.', why: ['Without -mIş it sounds like your own opinion.', 'دون ‎-mIş تبدو كأنها رأيك أنت.'] },
  { who: 'all', bad: 'yürümelimişim', good: 'yürümeliymişim', why: ['After the vowel: y.', 'بعد الحركة: ‏y.'] },
  { who: 'all', bad: 'Annem çok hastaymışmış. (really ill)', good: 'Annem çok hastaymış.', why: ['Twice -mIş mocks. Never for real trouble.', '‎-mIş مرتين سخرية، ولا تُقال في المصائب الحقيقية.'] }
],
test: [
  ['mc', 'Göz doktoruna göre gözlük ___.', ['takmalıymışım', 'takmalıydın', 'takmamış'], 0, 'His advice for me.', 'نصيحته لي.', { skill: 'advice' }],
  ['mc', 'Kardeşim diyor ki: Vakti olsaymış ___.', ['gelirmiş', 'gelirdim', 'gelsin'], 0, 'Both halves: -mIş.', 'النصفان: ‎-mIş.', { skill: 'if' }],
  ['mc', '“Güya vergi memuruymuş, kartını evde unutmuşmuş!” The speaker …', [['doesn’t believe a word', 'لا يصدق كلمة'], ['opens the door gladly', 'يفتح الباب بسرور'], ['is a tax officer', 'موظف ضرائب']], 0, 'Disbelief, and rightly so.', 'عدم تصديق وفي محله.', { plain: true, pr: '\u200e“Güya vergi memuruymuş, kartını evde unutmuşmuş!”\u200e المتكلم …', skill: 'doubt' }],
  ['mc', 'Which one is neutral?', ['Bugün gelemeyecekmiş.', 'Güya gelemeyecekmiş!', 'Gelememişmiş!'], 0, 'It only passes on the news.', 'تنقل الخبر فقط.', { pr: 'أي جملة محايدة؟', skill: 'doubt' }],
  ['fill', 'Avukata göre imzalamadan önce okumalıy___. (biz)', 'mışız', 'they say, biz', 'okumalı-y-mış-ız.', 'okumalı-y-mış-ız.', { stem: 'okumalıy', skill: 'advice' }],
  ['fill', 'Yanında para ol___ hepimize dondurma alırmış.', 'saymış', 'if … he says', 'ol-sa-y-mış.', 'ol-sa-y-mış.', { stem: 'ol', skill: 'if' }],
  ['do', 'Pass on the advice', 'انقل النصيحة', 'Ninem: “Kışın bere takmalısın.” (ben)', 'Nineme göre kışın bere takmalıymışım.|Kışın bere takmalıymışım.', 'takmalı-y-mış-ım.', '‏takmalı-y-mış-ım.', { skill: 'advice' }],
  ['tr', 'According to the doctor we should walk every day.', 'حسب الطبيب علينا أن نمشي كل يوم.', 'Doktora göre her gün yürümeliymişiz.', { skill: 'advice' }],
  ['tr', 'If she were rich she would travel the world, she says.', 'تقول إنها لو كانت غنية لجالت العالم.', 'Zengin olsaymış dünyayı gezermiş.|Zengin olsaymış dünyayı dolaşırmış.', { skill: 'if' }],
  ['fix', 'Dinlenmelimişsin.', 'Dinlenmeliymişsin.', 'After the vowel: y.', 'بعد الحركة: ‏y.', { skill: 'advice' }]
],
recall: [['I should rest more, I’m told.', 'يقال إن عليّ أن أستريح أكثر.', 'Daha çok dinlenmeliymişim.'], ['If he had known he would have come, he says.', 'يقول إنه لو علم لأتى.', 'Bilseymiş gelirmiş.'], ['He called me, or so he says! (disbelief)', 'يزعم أنه اتصل بي!', 'Güya beni aramışmış!'], ['How could you, why didn’t you call?', 'عيب عليك، لماذا لم تتصل؟', 'Aşk olsun, neden aramadın?'], ['That wasn’t my intention.', 'لم يكن هذا قصدي.', 'Maksadım bu değildi.'], ['to keep a secret', 'كتمان السر', 'sır saklamak'], ['if I may put it like that', 'إن صح التعبير', 'tabiri caizse']],
skills: { advice: ['advice passed on', 'نصيحة منقولة'], if: ['an “if” passed on', 'شرط منقول'], doubt: ['doubt and distance', 'الشك والمسافة'] }
});
