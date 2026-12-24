/* B1 · 5A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b1-5a', {
tag: 'b1-sa', min: 95, sittings: 3,
can: [['Make a wish: keşke', 'أن تتمنى: ‏keşke'], ['Imagine: if I were …', 'أن تتخيل: لو كنت …'], ['Ask for ideas: Ne yapsak?', 'أن تطلب أفكارًا: ‏Ne yapsak?'], ['Suggest something gently', 'أن تقترح شيئًا بلطف']],
warm: [
  ['b1-sa-bile', ['suf', 'Beni ara___ bile gelmem. (sen)', 'san', ['san', 'sen', 'sam', 'sa'], 'ara: a; you: -san.', 'ara: حركة a؛ أنت: ‎-san.', { stem: 'ara', no: { 'sam': ['That is “I”.', 'هذه «أنا».'], 'sa': ['That is “he”.', 'هذه «هو».'] } }]],
  ['a2-ar', ['fill', 'Ben her yaz denizde yüz___.', 'erim', 'aorist, ben', 'yüz-er-im.', 'yüz-er-im.', { stem: 'yüz' }]],
  ['a2-istek', ['tr', 'Let’s go!', 'لنذهب!', 'Gidelim!|Gidelim.|Hadi gidelim!']]
],
intro: {
  title: 'Keşke yaz olsa!', en: 'If only it were summer!', ar: 'ليته الصيف!',
  scene: ['January, a cold student kitchen. The heating has been broken since the morning.', 'يناير، مطبخ طلابي بارد. التدفئة معطلة منذ الصباح.'],
  lines: [
    ['Lina', 'Çok üşüyorum. Keşke yaz olsa!', 'I’m freezing. If only it were summer!', 'أشعر ببرد شديد. ليته الصيف!'],
    ['Omar', 'Keşke şimdi sahilde olsak. Güneş, deniz, karpuz …', 'If only we were on the beach now. Sun, sea, watermelon …', 'ليتنا الآن على الشاطئ. شمس وبحر وبطيخ …'],
    ['Lina', 'Çok param olsa sıcak bir adada yaşarım.', 'If I had lots of money I’d live on a warm island.', 'لو كان لدي مال كثير لعشت في جزيرة دافئة.'],
    ['Omar', 'Ben gelmesem sıkılırsın ama!', 'But if I didn’t come you’d be bored!', 'لكن لو لم آتِ لشعرتِ بالملل!'],
    ['Lina', 'Doğru. Peki şimdi ne yapsak? Çorba mı pişirsek?', 'True. So what could we do now? Shall we maybe cook soup?', 'صحيح. وماذا نفعل الآن؟ هل نطبخ حساءً؟'],
    ['Omar', 'Önce kaloriferciyi arasak?', 'What if we called the heating man first?', 'ما رأيك أن نتصل بعامل التدفئة أولًا؟']
  ],
  notice: [
    ['mc', '“Keşke yaz olsa!” Is it summer now?', [['No, it is a wish', 'لا، إنها أمنية'], ['Yes', 'نعم'], ['It was summer', 'كان صيفًا']], 0, 'January, and freezing.', 'يناير وبرد شديد.', { plain: true, pr: '\u200e“Keşke yaz olsa!”\u200e هل هو الصيف الآن؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Omar ne öneriyor?', ['Kaloriferciyi aramayı', 'Sahile gitmeyi', 'Karpuz almayı'], 0, '“Kaloriferciyi arasak?”', '«Kaloriferciyi arasak?»']
  ]
},
rules: [
  { h: ['A wish: keşke … -sA', 'أمنية: ‏keşke … -sA'],
    p: [['Take the -sA you know from “gelse bile” and put keşke in front: Keşke gelse, I wish he would come. It is a wish for now or later. Persons: -sam, -san, -sa, -sak, -sanız, -salar.', 'خذ ‎-sA التي تعرفها من «gelse bile» وضع keşke في الأول: ‏Keşke gelse ليته يأتي. وهي أمنية للآن أو لما بعد. الضمائر: ‎-sam, -san, -sa, -sak, -sanız, -salar.']],
    parts: [[[['gel', 's', 'come', 'يأتي'], ['se', 't', 'if only', 'ليت'], ['n', 'e', 'you', 'أنت']], '(keşke) if only you came', '(keşke) ليتك تأتي']],
    build: { ends: ['sam', 'sem'], words: [['uyu', 'sam'], ['bil', 'sem'], ['kal', 'sam'], ['gör', 'sem'], ['uç', 'sam'], ['ye', 'sem']] },
    check: [['mc', 'Keşke sen de bizimle ___.', ['gelsen', 'geliyorsun', 'gelsem'], 0, 'keşke + -sA, you: gelse-n.', '‏keşke + ‎-sA مع أنت: ‏gelse-n.', { skill: 'wish', no: { 'geliyorsun': ['That says it is happening.', 'هذه تعني أن الأمر يحدث.'], 'gelsem': ['That is “I”.', 'هذه «أنا».'] } }]] },
  { h: ['With nouns, var and yok', 'مع الأسماء و var و yok'],
    p: [['olsa carries the wish: Keşke zengin olsam. Keşke param olsa (var → olsa). Keşke bu kadar soğuk olmasa (not: olmasa).', '‏olsa تحمل الأمنية: ‏Keşke zengin olsam.‎ ‏Keşke param olsa (var ← olsa).‎ ‏Keşke bu kadar soğuk olmasa (والنفي olmasa).']],
    check: [['mc', 'Bugün pazartesi. Keşke pazar ___!', ['olsa', 'var', 'olur'], 0, 'A noun needs olsa.', 'الاسم يحتاج olsa.', { skill: 'wish', no: { 'var': ['That is “there is”.', 'هذه «يوجد».'], 'olur': ['keşke goes with -sA.', '‏keşke تأتي مع ‎-sA.'] } }]] },
  { h: ['A dream and its result', 'حلم ونتيجته'],
    p: [['Without keşke: -sA, then the aorist. Zengin olsam dünyayı gezerim, if I were rich I’d travel round the world.', 'بلا keşke: ‏‎-sA ثم المضارع العام. ‏Zengin olsam dünyayı gezerim لو كنت غنيًا لطفت العالم.']],
    check: [['mc', 'Sihirli bir halım ___ her gün başka bir ülkede kahvaltı ederim.', ['olsa', 'olsam', 'var'], 0, 'My carpet: it, so olsa.', 'سجادتي: هي، إذن olsa.', { skill: 'dream', no: { 'olsam': ['Then you are the carpet.', 'عندها تكون أنت السجادة.'], 'var': ['Two sentences need a link.', 'الجملتان تحتاجان رابطًا.'] } }]] },
  { h: ['Ne yapsam? Asking for ideas', '‏Ne yapsam?‎ طلب الأفكار'],
    p: [['-sam and -sak as a question: Ne giysem? What could I wear? Gitsem mi, kalsam mı? Shall I go or stay?', '‎-sam و ‎-sak في سؤال: ‏Ne giysem?‎ ماذا ألبس يا ترى؟ ‏Gitsem mi, kalsam mı?‎ أأذهب أم أبقى؟']],
    check: [['mc', 'Buzdolabı boş. Akşam ne ___?', ['yesek', 'yesen', 'yeriz mi'], 0, 'Asking for ideas: we.', 'نطلب أفكارًا: نحن.', { skill: 'idea', no: { 'yesen': ['One does not ask with -sen here.', 'لا نسأل هنا بـ ‎-sen.'], 'yeriz mi': ['ne already asks; no mi.', '‏ne تسأل أصلًا، فلا mi.'] } }]] },
  { h: ['A gentle suggestion', 'اقتراح لطيف'],
    p: [['Biraz dinlensen, maybe you should rest a little. Doktora gitsen? It is softer than gitmelisin.', '‏Biraz dinlensen لعلك تستريح قليلًا. ‏Doktora gitsen?‎ وهي ألطف من gitmelisin.']],
    check: [['mc', 'The softest: …', ['Biraz uyusan?', 'Uyumalısın!', 'Uyu!'], 0, 'Only an idea, no pressure.', 'مجرد فكرة بلا ضغط.', { pr: 'الألطف: …', skill: 'idea', no: { 'Uyumalısın!': ['That is strong advice.', 'هذه نصيحة قوية.'], 'Uyu!': ['An order.', 'أمر.'] } }]] }
],
graded: [
  { h: ['1. Wishes', '1. الأمنيات'], ex: [['Keşke burada olsan!', 'I wish you were here!', 'ليتك هنا!'], ['Keşke daha çok vaktim olsa.', 'I wish I had more time.', 'ليت لدي وقتًا أكثر.'], ['Keşke uçabilsem!', 'I wish I could fly!', 'ليتني أستطيع الطيران!']] },
  { h: ['2. Wishes with “not”', '2. أمنيات منفية'], ex: [['Keşke yarın sınav olmasa.', 'I wish there were no exam tomorrow.', 'ليت لا امتحان غدًا.'], ['Keşke bu kadar çok konuşmasa!', 'I wish he wouldn’t talk so much!', 'ليته لا يتكلم كثيرًا هكذا!']] },
  { h: ['3. Questions and ideas', '3. أسئلة وأفكار'], ex: [['Akşam ne pişirsem?', 'What could I cook tonight?', 'ماذا أطبخ مساءً يا ترى؟'], ['Onu arasam mı, mesaj mı yazsam?', 'Should I call her or write a message?', 'أأتصل بها أم أكتب رسالة؟'], ['Biraz yürüsek?', 'What about a little walk?', 'ما رأيك أن نمشي قليلًا؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Bir dilek hakkın olsa ne istersin?', 'If you had one wish, what would you ask for?', 'لو كانت لك أمنية واحدة فماذا تطلب؟'], ['— Ailem burada olsa yeter.', 'If my family were here, that would be enough.', 'لو كانت عائلتي هنا لكفاني.'], ['— Onları görüntülü arasan?', 'What if you video-called them?', 'ما رأيك أن تتصل بهم بالفيديو؟'], ['— Haklısın. Şimdi arasam mı?', 'You’re right. Shall I call now?', 'معك حق. هل أتصل الآن؟']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Evim denize yakın olsa her sabah işe gitmeden önce yüzerim.', 'If my house were near the sea I’d swim every morning before going to work.', 'لو كان بيتي قريبًا من البحر لسبحت كل صباح قبل الذهاب إلى العمل.'], ['Keşke herkes senin gibi sabırlı olsa, o zaman hayat daha kolay olur.', 'I wish everyone were as patient as you; then life would be easier.', 'ليت الجميع صبورون مثلك، عندها تكون الحياة أسهل.']] }
],
coreNote: ['Three small expressions carry the lesson: to daydream, to enjoy, to be dying to.', 'ثلاثة تعابير صغيرة تحمل الدرس: أحلام اليقظة، الاستمتاع، والتوق.'],
core: [
  { h: ['Dreams', 'أحلام'], w: [['hayal kurmak', [['hayal kuruyorum', 'I’m daydreaming', 'أحلم']], [['büyük hayaller kurmak', 'to dream big', 'يحلم أحلامًا كبيرة']]], ['piyango', [['piyangoyu kazandı', 'he won the lottery', 'فاز باليانصيب']], [['piyango bileti', 'a lottery ticket', 'تذكرة يانصيب']]], ['tekne', [['teknede', 'on the boat', 'في القارب']], [['tekne turu', 'a boat trip', 'رحلة بالقارب']]], ['can atmak', [['can atıyorum', 'I’m dying to', 'أتوق بشدة']], [['gitmeye can atmak', 'to be dying to go', 'يتوق إلى الذهاب']]]] },
  { h: ['Here and now', 'هنا والآن'], w: [['tadını çıkarmak', [['tadını çıkar', 'enjoy it', 'استمتع به']], [['tatilin tadını çıkarmak', 'to enjoy the holiday', 'الاستمتاع بالعطلة']]], ['konsantre olmak', [['konsantre olamıyorum', 'I can’t concentrate', 'لا أستطيع التركيز']], [['derse konsantre olmak', 'to concentrate on the lesson', 'التركيز على الدرس']]], ['tebessüm', [['bir tebessümle', 'with a smile', 'بابتسامة']], [['tebessüm etmek', 'to smile', 'يبتسم']]]] }
],
extra: [['keşke', 'if only, I wish', 'ليت'], ['dilek', 'wish', 'أمنية'], ['dilek tutmak', 'to make a wish', 'يتمنى أمنية'], ['görünmez', 'invisible', 'غير مرئي'], ['yeter', 'that is enough', 'يكفي'], ['bir günlüğüne', 'for a day', 'ليوم واحد'], ['aslında', 'actually', 'في الواقع'], ['ada', 'island', 'جزيرة']],
guided: [
  ['match', [['Keşke gelsen.', 'I wish you’d come. · ليتك تأتي.'], ['Gelsen bile …', 'Even if you come … · حتى لو أتيت …'], ['Gelsen?', 'What if you came? · ما رأيك أن تأتي؟'], ['Gelmelisin.', 'You should come. · ينبغي أن تأتي.'], ['Gelmesen de olur.', 'You needn’t come. · لا بأس إن لم تأتِ.']], 'Match the sentence with its meaning.', 'صل الجملة بمعناها.'],
  ['suf', 'Keşke Türkçeyi daha hızlı öğren___. (ben)', 'sem', ['sem', 'sam', 'sen', 'dim'], 'öğren: e; I: -sem.', 'öğren: حركة e؛ أنا: ‎-sem.', { stem: 'öğren', skill: 'wish', hint: ['Who wishes to learn?', 'من يتمنى أن يتعلم؟'], see: ['Keşke uçabilsem!', 'I wish I could fly!', 'ليتني أستطيع الطيران!'], no: { 'sen': ['That is “you”.', 'هذه «أنت».'], 'dim': ['That already happened.', 'هذا حدث فعلًا.'] } }],
  ['mc', 'Yağmur yağıyor. Keşke ___.', ['yağmasa', 'yağsa', 'yağmaz'], 0, 'It is raining and you don’t like it.', 'إنها تمطر ولا يعجبك ذلك.', { skill: 'wish', hint: ['What do you wish: rain or no rain?', 'ماذا تتمنى: المطر أم عدمه؟'], no: { 'yağsa': ['It is raining already.', 'إنها تمطر أصلًا.'], 'yağmaz': ['keşke needs -sA.', '‏keşke تحتاج ‎-sA.'] } }],
  ['order', 'Keşke komşumuz geceleri şarkı söylemese.', 'I wish our neighbour wouldn’t sing at night.', 'ليت جارنا لا يغني في الليل.', { hint: ['Wish, who, when, what.', 'الأمنية، من، متى، ماذا.'] }],
  ['mc', 'Çok param olsa bir okul ___.', ['açarım', 'açtım', 'açsam'], 0, 'After -sA the result is in the aorist.', 'بعد ‎-sA تأتي النتيجة بالمضارع العام.', { skill: 'dream', hint: ['What form has the result?', 'ما صيغة النتيجة؟'], no: { 'açtım': ['That really happened.', 'هذا حدث فعلًا.'], 'açsam': ['The second half needs a result.', 'النصف الثاني يحتاج نتيجة.'] } }],
  ['fill', 'Düğüne ne giy___? Hiç güzel elbisem yok.', 'sem', 'asking for ideas, ben', 'giy-sem.', 'giy-sem.', { stem: 'giy', skill: 'idea', hint: ['Ask yourself: “What could I …?”', 'اسأل نفسك: «ماذا … يا ترى؟»'] }],
  ['mc', 'Arkadaşın çok yorgun. Ne dersin?', ['Biraz dinlensen?', 'Keşke dinlensem.', 'Ne dinlensem?'], 0, 'A gentle idea for him.', 'فكرة لطيفة له.', { skill: 'idea', hint: ['The idea is for your friend.', 'الفكرة لصديقك.'], no: { 'Keşke dinlensem.': ['That is your own wish.', 'هذه أمنيتك أنت.'], 'Ne dinlensem?': ['That asks something odd about yourself.', 'هذا سؤال غريب عن نفسك.'] } }],
  ['fill', 'Keşke bugün hava bu kadar sıcak olma___.', 'sa', 'wish, it', 'olma-sa.', 'olma-sa.', { stem: 'olma', skill: 'wish', hint: ['Third person: no ending after it.', 'للغائب: بلا لاحقة بعدها.'] }]
],
practice: [
  ['do', 'Make a wish with keşke', 'عبّر عن أمنية بـ keşke', 'Param yok.', 'Keşke param olsa.|Keşke param olsa!|Keşke çok param olsa.', 'yok → olsa.', '‏yok ← olsa.', { skill: 'wish' }],
  ['do', 'Make a wish with keşke', 'عبّر عن أمنية بـ keşke', 'Sen uzaktasın.', 'Keşke uzakta olmasan.|Keşke sen uzakta olmasan.|Keşke yakında olsan.|Keşke burada olsan.|Keşke yakın olsan.', 'olma-san.', 'olma-san.', { skill: 'wish' }],
  ['do', 'Turn the advice into a gentle suggestion', 'حوّل النصيحة إلى اقتراح لطيف', 'Erken yatmalısın.', 'Erken yatsan?|Erken yatsan.|Biraz erken yatsan?', 'yat-san.', 'yat-san.', { skill: 'idea' }],
  ['fill', 'Bir hayvan ol___ hangi hayvan olursun?', 'san', 'imagine, sen', 'ol-san.', 'ol-san.', { stem: 'ol', skill: 'dream' }],
  ['fill', 'Taksiye mi bin___, yürüsek mi?', 'sek', 'idea, biz', 'bin-sek.', 'bin-sek.', { stem: 'bin', skill: 'idea' }],
  ['tr', 'I wish you were here. (sen)', 'ليتك هنا.', 'Keşke burada olsan.|Keşke sen burada olsan.', { skill: 'wish' }],
  ['tr', 'If I had time I’d learn the piano.', 'لو كان لدي وقت لتعلمت البيانو.', 'Vaktim olsa piyano öğrenirim.|Zamanım olsa piyano öğrenirim.|Vaktim olsa piyano çalmayı öğrenirim.|Zamanım olsa piyano çalmayı öğrenirim.', { skill: 'dream' }],
  ['tr', 'What could we do tonight?', 'ماذا نفعل الليلة يا ترى؟', 'Bu akşam ne yapsak?|Bu gece ne yapsak?', { skill: 'idea' }],
  ['fix', 'Keşke bugün cuma.', 'Keşke bugün cuma olsa.', 'A noun needs olsa.', 'الاسم يحتاج olsa.', { skill: 'wish' }],
  ['fix', 'Zengin olsam hep seyahat etsem.', 'Zengin olsam hep seyahat ederim.', 'The result: aorist.', 'النتيجة بالمضارع العام.', { skill: 'dream' }],
  ['build', 'sen / ben- / yer- / ol- / ne yap- (hayal)', 'Sen benim yerimde olsan ne yaparsın?|Benim yerimde olsan ne yaparsın?', 'Ask a friend for advice: “in my place”.', 'اطلب نصيحة من صديق: «لو كنت مكاني».', { skill: 'dream' }]
],
dictation: [['Keşke burada olsan!', 'I wish you were here!', 'ليتك هنا!'], ['Akşam ne pişirsem?', 'What could I cook tonight?', 'ماذا أطبخ مساءً يا ترى؟'], ['Çok param olsa dünyayı gezerim.', 'If I had lots of money I’d travel round the world.', 'لو كان لدي مال كثير لطفت العالم.']],
readMore: [
  ['mc', 'Why does the writer find the mistake so quickly?', [['The break did him good', 'أفادته الاستراحة'], ['Tarık showed it to him', 'أراه إياه طارق'], ['The manager told him', 'أخبره المدير']], 0, 'Five minutes on the boat, and he saw it.', 'خمس دقائق في القارب ثم رآه.', { plain: true, pr: 'لماذا يجد الكاتب الخطأ بهذه السرعة؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', '“Ben tabloya bakıyorum.” What is tablo here?', [['a table with numbers', 'جدول أرقام'], ['a painting', 'لوحة فنية'], ['a dining table', 'مائدة طعام']], 0, 'It is on the screen, with a wrong number.', 'على الشاشة وفيه رقم خاطئ.', { plain: true, pr: '\u200e“Ben tabloya bakıyorum.”\u200e ما معنى tablo هنا؟', ask: ['A word in its context', 'كلمة في سياقها'] }]
],
summary: { task: ['Close the text. What does the writer dream of, and what does Tarık? Four sentences.', 'أغلق النص. بمَ يحلم الكاتب وبمَ يحلم طارق؟ أربع جمل.'], model: 'Yazar her gün saat on beşte hayal kuruyor. Küçük bir teknede olmak istiyor. Tarık’a piyango çıksa önce annesinin evini tamir eder, sonra klima alır. Ama yine de ofise gelir.' },
mission: { title: ['My day without rules', 'يومي بلا قواعد'], task: ['Imagine that tomorrow everything is possible. Tell your day from morning to night. Aloud first, then in writing.', 'تخيّل أن كل شيء ممكن غدًا. احكِ يومك من الصباح إلى الليل. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['Three wishes with keşke', 'ثلاث أمنيات بـ keşke'], ['Where would you wake up?', 'أين تستيقظ؟'], ['Two dreams with a result: … olsa … -(A/I)rIm', 'حلمان مع نتيجة: ‏… olsa … -(A/I)rIm'], ['Whom would you take with you?', 'من تأخذ معك؟'], ['One small part that you can really do tomorrow', 'جزء صغير تستطيع فعله حقًا غدًا']],
  model: 'Keşke yarın her şey mümkün olsa! Sabah bir dağ evinde uyansam, pencereden karı izlesem. Uçabilsem kahvaltı için Van’a giderim, öğle yemeğini annemle Amman’da yerim. Öğleden sonra bütün arkadaşlarım bir teknede olsa, birlikte şarkı söyleriz. Akşam ne yapsam? Belki sadece yıldızlara bakarım. Bunların hepsi hayal. Ama yarın sabah annemi arayıp onunla kahvaltı edebilirim, telefonda bile olsa.' },
aloud: ['Keşke burada olsan!', 'Çok param olsa dünyayı gezerim.', 'Akşam ne pişirsek?', 'Biraz dinlensen?'],
auto: { min: 55, need: [['any', 2, 'keşke', 'keşke twice', 'keşke مرتين'], ['any', 2, 'olsa|olsam|olsak|sam|sem|sak|sek', '-sA twice', '‎-sA مرتين']] },
slips: [
  { who: 'ar', bad: 'Keşke ben zengin.', good: 'Keşke zengin olsam.', why: ['“Laytanī ghaniyyan” has no verb; Turkish needs olsam.', '«ليتني غنيًا» بلا فعل، والتركية تحتاج olsam.'] },
  { who: 'en', bad: 'Keşke sen buradaydın.', good: 'Keşke burada olsan.', why: ['English uses “were”, a past form. Turkish uses -sA.', 'الإنجليزية تستخدم صيغة ماضية، والتركية تستخدم ‎-sA.'] },
  { who: 'all', bad: 'Zengin olsam gezsem.', good: 'Zengin olsam gezerim.', why: ['The result is in the aorist.', 'النتيجة بالمضارع العام.'] },
  { who: 'all', bad: 'Ne yapsam mı?', good: 'Ne yapsam?', why: ['ne already asks.', '‏ne تسأل أصلًا.'] }
],
test: [
  ['suf', 'Keşke bugün evde kal___. (biz)', 'sak', ['sak', 'sek', 'salar', 'dık'], 'kal: a; we: -sak.', 'kal: حركة a؛ نحن: ‎-sak.', { stem: 'kal', skill: 'wish', no: { 'salar': ['That is “they”.', 'هذه «هم».'], 'dık': ['That already happened.', 'هذا حدث فعلًا.'] } }],
  ['mc', 'Sesin çok güzel. Keşke daha sık şarkı ___.', ['söylesen', 'söylemesen', 'söylüyorsun'], 0, 'You want more songs.', 'تريد المزيد من الأغاني.', { skill: 'wish' }],
  ['mc', 'Kedim konuşabilse benden ne ___ acaba?', ['ister', 'istese', 'istedi'], 0, 'The result: aorist.', 'النتيجة بالمضارع العام.', { skill: 'dream' }],
  ['mc', 'Karar veremiyorsun. Kendine ne sorarsın?', ['Kırmızıyı mı alsam?', 'Kırmızıyı al!', 'Keşke kırmızı!'], 0, 'Asking yourself with -sam.', 'تسأل نفسك بـ ‎-sam.', { skill: 'idea' }],
  ['fill', 'Yarın dünyanın son günü ol___ ne yaparsın?', 'sa', 'imagine', 'ol-sa.', 'ol-sa.', { stem: 'ol', skill: 'dream' }],
  ['do', 'Make a wish with keşke', 'عبّر عن أمنية بـ keşke', 'Komşum çok gürültü yapıyor.', 'Keşke komşum çok gürültü yapmasa.|Keşke komşum bu kadar gürültü yapmasa.|Keşke komşum gürültü yapmasa.|Keşke komşum bu kadar çok gürültü yapmasa.', 'yap-ma-sa.', 'yap-ma-sa.', { skill: 'wish' }],
  ['tr', 'I wish I could sleep.', 'ليتني أستطيع النوم.', 'Keşke uyuyabilsem.|Keşke ben uyuyabilsem.', { skill: 'wish' }],
  ['tr', 'Should I call him? (idea)', 'هل أتصل به يا ترى؟', 'Onu arasam mı?|Arasam mı?', { skill: 'idea' }],
  ['fix', 'Keşke daha uzun boylu.', 'Keşke daha uzun boylu olsam.|Keşke daha uzun boylu olsa.|Keşke daha uzun boylu olsan.', 'A noun or adjective needs olsa.', 'الاسم أو الصفة يحتاج olsa.', { skill: 'wish' }],
  ['fix', 'Evim olsa bir köpek alsam.', 'Evim olsa bir köpek alırım.', 'The result: aorist.', 'النتيجة بالمضارع العام.', { skill: 'dream' }]
],
recall: [['I wish you were here! (sen)', 'ليتك هنا!', 'Keşke burada olsan!'], ['I wish I had more time.', 'ليت لدي وقتًا أكثر.', 'Keşke daha çok vaktim olsa.'], ['If I were rich I’d travel round the world.', 'لو كنت غنيًا لطفت العالم.', 'Zengin olsam dünyayı gezerim.'], ['What could we do tonight?', 'ماذا نفعل الليلة يا ترى؟', 'Bu akşam ne yapsak?'], ['Why don’t you rest a little? (sen)', 'لعلك تستريح قليلًا؟', 'Biraz dinlensen?'], ['to daydream', 'أحلام اليقظة', 'hayal kurmak'], ['What would you do in my place? (sen)', 'ماذا تفعل لو كنت مكاني؟', 'Benim yerimde olsan ne yaparsın?']],
skills: { wish: ['wishes', 'الأمنيات'], dream: ['a dream and its result', 'حلم ونتيجته'], idea: ['ideas and suggestions', 'أفكار واقتراحات'] }
});
