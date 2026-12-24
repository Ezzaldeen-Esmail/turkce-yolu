/* C1 · 3B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-3b', {
tag: 'c1-diysa', min: 90, sittings: 3,
can: [['Set a condition on something finished', 'أن تضع شرطًا على أمر انتهى'], ['Suppose what has happened', 'أن تفترض ما حدث'], ['Say “whoever did it”', 'أن تقول «مَن فعل ذلك أيًّا كان»'], ['Apologise carefully', 'أن تعتذر بعناية']],
warm: [
  ['c1-yorsa', ['fill', 'İstemiyor___ söyle. (sen)', 'san', 'if, sen', 'istemiyor-sa-n.', 'istemiyor-sa-n.', { stem: 'istemiyor' }]],
  ['c1-sartiyla', ['mc', 'Yavaş ___ şartıyla veririm.', ['sürmen', 'sürersen', 'sürdün'], 0, '-mA + person before şartıyla.', '‎-mA + الشخص قبل şartıyla.', { no: { 'sürersen': ['Not -sA before şartıyla.', 'لا ‎-sA قبل şartıyla.'], 'sürdün': ['That is the past.', 'هذه الماضي.'] } }]],
  ['b1-saydi', ['tr', 'If I had known I would have come.', 'لو علمت لأتيت.', 'Bilseydim gelirdim.']]
],
intro: {
  title: 'Kim yediyse söylesin!', en: 'Whoever ate it should say so!', ar: 'من أكله فليقل!',
  scene: ['An office kitchen, half past twelve. Zehra’s lunch box is empty.', 'مطبخ مكتب، الثانية عشرة والنصف. علبة غداء زهرة فارغة.'],
  lines: [
    ['Zehra', 'Sarmalarım yok! Kim yediyse söylesin!', 'My stuffed vine leaves are gone! Whoever ate them should say so!', 'اختفى ورق العنب! من أكله فليقل!'],
    ['Tomás', 'Temizlikçi attıysa çöpte olur.', 'If the cleaner threw them away they’ll be in the bin.', 'إن كان عامل النظافة قد رماه فسيكون في القمامة.'],
    ['Zehra', 'Kutuyu yıkamışlar! Hırsız kutu yıkar mı?', 'They’ve washed the box! Does a thief wash boxes?', 'لقد غسلوا العلبة! هل يغسل اللص العلب؟'],
    ['Lina', 'Yıkamışsa vicdanlı biridir.', 'If he has washed it, he must be someone with a conscience.', 'إن كان قد غسلها فهو شخص ذو ضمير.'],
    ['Tomás', 'Üzdüysem özür dilerim … yani, üzdüyse.', 'If I’ve upset you I’m sorry … I mean, if he has.', 'إن كنت قد أزعجتك فأنا آسف … أعني إن كان قد أزعجك.'],
    ['Zehra', 'Tomás! Beğendiysen neden tarifini sormadın?', 'Tomás! If you liked them why didn’t you ask for the recipe?', 'توماس! إن كنت قد أحببته فلماذا لم تسأل عن الوصفة؟']
  ],
  notice: [
    ['mc', '“Kim yediyse söylesin!” Does Zehra know who?', [['No: whoever it was', 'لا: أيًّا كان'], ['Yes, Lina', 'نعم، لينا'], ['Nobody ate them', 'لم يأكله أحد']], 0, 'kim + -DIysA: whoever did it.', '‏kim + ‎-DIysA: مَن فعلها أيًّا كان.', { plain: true, pr: '\u200e“Kim yediyse söylesin!”\u200e هل تعرف زهرة الفاعل؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Tomás nasıl yakalandı?', ['“Üzdüysem” dedi', 'Kamera gördü', 'Lina söyledi'], 0, 'He said “ben” by mistake.', 'قال «أنا» خطأً.']
  ]
},
rules: [
  { h: ['It happened, or not: bitirdiysen', 'حدث أم لا: ‏bitirdiysen'],
    p: [['Past + (y)sA + person: bitirdi → bitirdiyse. The matter is settled; you just check it: Yemeğini bitirdiysen kalkabilirsin.', 'الماضي + ‎(y)sA + الشخص: ‏bitirdi ← bitirdiyse. الأمر محسوم وأنت تتحقق فقط: ‏Yemeğini bitirdiysen kalkabilirsin.']],
    parts: [[[['bitir', 's', 'finish', 'ينهي'], ['di', 't', 'past', 'ماضٍ'], ['yse', 't', 'if', 'إن'], ['n', 'e', 'you', 'أنت']], 'if you have finished', 'إن كنت قد أنهيت']],
    check: [['mc', 'Kitabı ___ bana ver, ben de okuyayım.', ['bitirdiysen', 'bitirsen', 'bitirseydin'], 0, 'Finished or not? Settled.', 'انتهى أم لا؟ محسوم.', { skill: 'done', no: { 'bitirsen': ['That is a wish or a suggestion.', 'هذا تمنٍّ أو اقتراح.'], 'bitirseydin': ['That says you did not finish.', 'هذه تعني أنك لم تنهِه.'] } }]] },
  { h: ['Real or unreal?', 'حقيقي أم غير حقيقي؟'],
    p: [['Geldiyse görürüm: maybe he came; I’ll see. Gelseydi görürdüm: he did not come. After -DIysA the answer is open.', '‏Geldiyse görürüm: ربما أتى وسأرى. ‏Gelseydi görürdüm: لم يأتِ. فبعد ‎-DIysA الجواب مفتوح.']],
    pair: [['Unuttuysa hatırlatırım.', 'If he has forgotten, I’ll remind him.', 'إن كان قد نسي فسأذكّره.'], ['Unutsaydı hatırlatırdım.', 'If he had forgotten I would have reminded him.', 'لو نسي لذكّرته.']],
    check: [['mc', '“Uçağı kaçırdıysa bizi arar.” Has he missed it?', [['We don’t know yet', 'لا نعرف بعد'], ['Yes', 'نعم'], ['No', 'لا']], 0, 'Open: we’ll see.', 'مفتوح: سنرى.', { plain: true, pr: '\u200e“Uçağı kaçırdıysa bizi arar.”\u200e هل فاتته؟', skill: 'done', no: { 'No': ['That would be: kaçırsaydı arardı.', 'هذه تكون: ‏kaçırsaydı arardı.'] } }]] },
  { h: ['You only suppose it: duymuşsa', 'تفترض فقط: ‏duymuşsa'],
    p: [['-mIşsA for what you did not see. Often the answer is a guess: Haberi duymuşsa çoktan yola çıkmıştır. In speech both forms meet; -mIşsA sounds more careful.', '‎-mIşsA لما لم تره. وغالبًا يكون الجواب تخمينًا: ‏Haberi duymuşsa çoktan yola çıkmıştır.‎ وفي الكلام تتقارب الصيغتان، و ‎-mIşsA أكثر تحفظًا.']],
    check: [['mc', 'Mektup postada ___ bir hafta sonra gelir.', ['kalmışsa', 'kalmıştı', 'kalarak'], 0, 'You suppose it.', 'تفترض ذلك.', { skill: 'suppose', no: { 'kalmıştı': ['That is “had stayed”; the “if” is missing.', 'هذه «كان قد بقي» وينقص الشرط.'], 'kalarak': ['That is “by staying”.', 'هذه «باقيًا».'] } }]] },
  { h: ['Whoever, whatever', 'مَن، ما، أيًّا كان'],
    p: [['Question word + -DIysA: Kim kırdıysa söylesin. Ne istediyse aldı. Nerede bıraktıysan oradadır.', 'أداة سؤال + ‎-DIysA: ‏Kim kırdıysa söylesin.‎ ‏Ne istediyse aldı.‎ ‏Nerede bıraktıysan oradadır.']],
    check: [['mc', 'Ne ___ olmadı, kapı açılmadı.', ['yaptıysam', 'yaparken', 'yapsaydım'], 0, 'whatever I did', 'مهما فعلت', { skill: 'who', no: { 'yaparken': ['That is “while doing”.', 'هذه «أثناء الفعل».'], 'yapsaydım': ['He really tried.', 'لقد حاول فعلًا.'] } }]] },
  { h: ['A careful sorry: Üzdüysem …', 'اعتذار حذر: ‏Üzdüysem …'],
    p: [['Seni üzdüysem özür dilerim is polite when you’re not sure. If you know that you did wrong, leave out the “if”: Seni üzdüm, özür dilerim.', '‏Seni üzdüysem özür dilerim مهذبة حين لا تكون متأكدًا. وإن كنت تعرف أنك أخطأت فاحذف الشرط: ‏Seni üzdüm, özür dilerim.']],
    check: [['mc', 'You broke her cup and she saw it. An honest sorry: …', ['Bardağını kırdım, çok özür dilerim.', 'Kırdıysam özür dilerim.', 'Kim kırdıysa özür dilesin.'], 0, 'No “if”: you know it.', 'دون شرط: أنت تعرف.', { pr: 'كسرت كوبها ورأتك. اعتذار صادق: …', skill: 'who', no: { 'Kırdıysam özür dilerim.': ['“If I broke it”: you did!', '«إن كنت كسرته»: لقد كسرته!'], 'Kim kırdıysa özür dilesin.': ['It was you.', 'أنت الفاعل.'] } }]] }
],
graded: [
  { h: ['1. If it is done', '1. إن كان قد تم'], ex: [['Bittiyse gidelim.', 'If it’s over, let’s go.', 'إن كان قد انتهى فلنذهب.'], ['Anladıysanız devam ediyorum.', 'If you’ve understood I’ll go on.', 'إن كنتم قد فهمتم فسأكمل.'], ['Seni üzdüysem özür dilerim.', 'If I have hurt you, I’m sorry.', 'إن كنت قد أحزنتك فأنا آسف.']] },
  { h: ['2. If I suppose right', '2. إن صح ظني'], ex: [['Uyumuşsa uyandırma.', 'If he has fallen asleep, don’t wake him.', 'إن كان قد نام فلا توقظه.'], ['Yola çıkmamışsa söyle, gelmesin.', 'If he hasn’t set off yet, tell him not to come.', 'إن لم يكن قد انطلق فقل له ألا يأتي.']] },
  { h: ['3. Whoever, whatever', '3. أيًّا كان'], ex: [['Kim kırdıysa söylesin.', 'Whoever broke it should say so.', 'من كسره فليقل.'], ['Ne dediysem dinlemedi.', 'Whatever I said, he didn’t listen.', 'مهما قلت لم يستمع.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Gözlüğümü gördün mü?', 'Have you seen my glasses?', 'هل رأيت نظارتي؟'], ['— En son nerede okuduysan oradadır.', 'They’ll be wherever you last read.', 'ستكون حيث قرأت آخر مرة.'], ['— Okumadım ki!', 'But I haven’t read!', 'لكنني لم أقرأ!'], ['— Okumadıysan başındadır. Evet, başında!', 'If you haven’t read, they’re on your head. Yes, on your head!', 'إن لم تكن قد قرأت فهي على رأسك. نعم، على رأسك!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['En doğru kararı verdiysen bile bazen işler kötü gidebilir; önemli olan o zaman ne yaptığındır.', 'Even if you’ve taken the best decision, things can sometimes go badly; what matters is what you do then.', 'حتى إن كنت قد اتخذت أصوب قرار فقد تسوء الأمور أحيانًا، والمهم ما تفعله عندها.'], ['Bu hikâye uydurulmuşsa bile yüzyıllardır anlatılıyor, demek ki insanların ona ihtiyacı var.', 'Even if this story was invented it has been told for centuries, so people must need it.', 'حتى إن كانت هذه القصة مختلقة فهي تُروى منذ قرون، إذن فالناس بحاجة إليها.']] }
],
later: ['If you mean a plan (“if you are going to go”), you need gideceksen: 3C.', 'إن قصدت خطة («إن كنت ستذهب») فتحتاج gideceksen: 3C.', [['gid', 's', 'go', 'يذهب'], ['ecek', 't', 'will', 'سـ'], ['se', 't', 'if', 'إن'], ['n', 'e', 'you', 'أنت']]],
coreNote: ['Take the words for arguing and deciding. The old trades can wait.', 'خذ كلمات النقاش والقرار. أما المهن القديمة فتنتظر.'],
core: [
  { h: ['Arguing', 'النقاش'], w: [['itiraz etmek', [['itiraz ediyorum', 'I object', 'أعترض']], [['karara itiraz etmek', 'to object to the decision', 'الاعتراض على القرار']]], ['ayırt etmek', [['ayırt edemiyorum', 'I can’t tell them apart', 'لا أستطيع التمييز بينهما']], [['ikizleri ayırt etmek', 'to tell the twins apart', 'التمييز بين التوأمين']]], ['ileri geri konuşmak', [['ileri geri konuşma', 'don’t talk out of turn', 'لا تتكلم بما لا يليق']], [['arkasından ileri geri konuşmak', 'to talk badly behind someone’s back', 'الكلام السيئ من وراء ظهره']]], ['küçük düşünmek', [['küçük düşünme', 'think bigger', 'لا تفكر بصغر']], [['hep küçük düşünmek', 'always to think small', 'التفكير الضيق دائمًا']]]] },
  { h: ['Sure or by chance', 'مؤكد أم مصادفة'], w: [['kesin', [['kesinleşti', 'it became definite', 'صار مؤكدًا']], [['kesin bir cevap', 'a definite answer', 'جواب قاطع']]], ['değişken', [['değişkendir', 'it is changeable', 'هو متقلب']], [['değişken bir hava', 'changeable weather', 'طقس متقلب']]], ['gelişigüzel', [['gelişigüzel seçti', 'he chose at random', 'اختار كيفما اتفق']], [['gelişigüzel bir cevap', 'a random answer', 'جواب عشوائي']]], ['hamle yapmak', [['hamle yaptı', 'he made a move', 'قام بنقلة']], [['yanlış bir hamle yapmak', 'to make a wrong move', 'القيام بنقلة خاطئة']]]] },
  { h: ['Face and honour', 'الوجه والتشريف'], w: [['suratını asmak', [['suratını asma', 'don’t pull a long face', 'لا تعبس']], [['bütün gün suratını asmak', 'to look sour all day', 'العبوس طوال اليوم']]], ['şeref vermek', [['şeref verdiniz', 'you have honoured us', 'شرّفتمونا']], [['Bize şeref verdiniz.', 'You have honoured us.', 'شرّفتمونا.']]], ['pul', [['pullar', 'counters; stamps', 'أحجار الطاولة؛ طوابع']], [['tavla pulu', 'a backgammon counter', 'حجر طاولة الزهر']]]] }
],
extra: [['tavla', 'backgammon', 'طاولة الزهر'], ['satranç', 'chess', 'شطرنج'], ['zar', 'dice', 'نرد'], ['şans', 'luck', 'حظ'], ['suçlu', 'guilty, to blame', 'مذنب'], ['çoktan', 'long ago, already', 'منذ زمن'], ['uydurmak', 'to make up, invent', 'يختلق'], ['belli', 'clear, known', 'واضح']],
guided: [
  ['match', [['geldiyse', 'if he has come (settled) · إن كان قد أتى'], ['gelmişse', 'if, as I suppose, he has come · إن كان قد أتى (أفترض)'], ['gelseydi', 'if he had come (he didn’t) · لو أتى (لم يأتِ)'], ['geliyorsa', 'if he is on his way · إن كان قادمًا'], ['kim geldiyse', 'whoever came · مَن أتى أيًّا كان']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['fill', 'Ödevini yaptıy___ dışarı çıkabilirsin.', 'san', 'if, sen', 'yaptı-y-sa-n.', 'yaptı-y-sa-n.', { stem: 'yaptıy', skill: 'done', hint: ['The last vowel is ı: sa. Then sen.', 'آخر حركة ı: ‏sa. ثم sen.'] }],
  ['mc', 'Selin henüz gelmedi. Treni ___ bir sonrakiyle gelir.', ['kaçırdıysa', 'kaçırsaydı', 'kaçırarak'], 0, 'Perhaps she did.', 'ربما فاتها.', { skill: 'done', hint: ['We don’t know, and the answer is open.', 'لا نعرف والجواب مفتوح.'], see: ['Bittiyse gidelim.', 'If it’s over, let’s go.', 'إن كان قد انتهى فلنذهب.'], no: { 'kaçırsaydı': ['Then: gelirdi. And it says she didn’t miss it.', 'عندها: ‏gelirdi، وتعني أنه لم يفتها.'], 'kaçırarak': ['That is “by missing”.', 'هذه «بتفويته».'] } }],
  ['order', 'Kapıyı kim açık bıraktıysa hemen kapatsın.', 'Whoever left the door open should close it at once.', 'من ترك الباب مفتوحًا فليغلقه فورًا.', { hint: ['The wish comes at the end.', 'الطلب في الآخر.'] }],
  ['fill', 'Çocuk uyumuş___ ışığı kapat.', 'sa', 'if, supposed', 'uyumuş-sa.', 'uyumuş-sa.', { stem: 'uyumuş', skill: 'suppose', hint: ['After ş no y is needed.', 'بعد ş لا حاجة إلى y.'] }],
  ['mc', 'Ne ___ aldı; oyuncakları odaya sığmıyor.', ['istediyse', 'isterken', 'istemiş'], 0, 'whatever he wanted', 'كل ما أراده', { skill: 'who', hint: ['Everything he ever asked for.', 'كل ما طلبه.'], no: { 'isterken': ['That is “while wanting”.', 'هذه «وهو يريد».'], 'istemiş': ['The link between the halves is missing.', 'ينقص الرابط بين النصفين.'] } }],
  ['fill', 'Yanlış bir şey söylediy___ özür dilerim. (ben)', 'sem', 'if, ben', 'söyledi-y-se-m.', 'söyledi-y-se-m.', { stem: 'söylediy', skill: 'who', hint: ['özür dilerim: ben.', '‏özür dilerim تعني ben.'] }],
  ['mc', 'O gelmedi, biliyorsun. “___ çok sevinirdim.”', ['Gelseydi', 'Geldiyse', 'Gelmişse'], 0, 'Unreal: he did not come.', 'غير حقيقي: لم يأتِ.', { skill: 'done', hint: ['You know that it did not happen.', 'تعرف أن ذلك لم يحدث.'], no: { 'Geldiyse': ['That leaves it open.', 'هذه تترك الأمر مفتوحًا.'], 'Gelmişse': ['That supposes he came.', 'هذه تفترض أنه أتى.'] } }]
],
practice: [
  ['do', 'Make it “if you have …” (siz)', 'اجعلها «إن كنتم قد …»', 'Yemeği beğendiniz. / Tarifini vereyim.', 'Yemeği beğendiyseniz tarifini vereyim.', 'beğendi-y-se-niz.', '‏beğendi-y-se-niz.', { skill: 'done' }],
  ['do', 'Say “whoever … should …”', 'قل «من … فليـ…»', 'Biri arabayı buraya park etti. (çek-)', 'Arabayı buraya kim park ettiyse çeksin.|Kim arabayı buraya park ettiyse çeksin.|Arabayı kim buraya park ettiyse çeksin.', 'kim … ettiyse çeksin.', '‏kim … ettiyse çeksin.', { skill: 'who' }],
  ['do', 'Only suppose it (-mIşsA)', 'افترض فقط', 'Belki paket kayboldu. / Yenisini göndeririz.', 'Paket kaybolmuşsa yenisini göndeririz.', 'kaybolmuş-sa.', '‏kaybolmuş-sa.', { skill: 'suppose' }],
  ['fill', 'Biletleri aldıy___ yola çıkalım. (biz)', 'sak', 'if, biz', 'aldı-y-sa-k.', 'aldı-y-sa-k.', { stem: 'aldıy', skill: 'done' }],
  ['fill', 'Yemek soğumuş___ ısıtayım.', 'sa', 'if', 'soğumuş-sa.', 'soğumuş-sa.', { stem: 'soğumuş', skill: 'suppose' }],
  ['tr', 'If it’s over, let’s go.', 'إن كان قد انتهى فلنذهب.', 'Bittiyse gidelim.|Eğer bittiyse gidelim.', { skill: 'done' }],
  ['tr', 'If I have hurt you, I’m sorry. (sen)', 'إن كنت قد أحزنتك فأنا آسف.', 'Seni üzdüysem özür dilerim.|Seni kırdıysam özür dilerim.|Seni incittiysem özür dilerim.', { skill: 'who' }],
  ['tr', 'Whoever broke it should say so.', 'من كسره فليقل.', 'Kim kırdıysa söylesin.|Bunu kim kırdıysa söylesin.|Onu kim kırdıysa söylesin.', { skill: 'who' }],
  ['fix', 'Dün geldiysen seni havaalanından alırdım. (gelmedin)', 'Dün gelseydin seni havaalanından alırdım.', 'Unreal: gelseydin.', 'غير حقيقي: ‏gelseydin.', { skill: 'done' }],
  ['fix', 'Bitirdisen kalk.', 'Bitirdiysen kalk.', 'A y stands between: bitirdi-y-sen.', 'بينهما y: ‏bitirdi-y-sen.', { skill: 'done' }],
  ['build', 'en son / nerede / kullan- (sen) / orada (-DIysA, -DIr)', 'En son nerede kullandıysan oradadır.|En son nerede kullandıysan orada.', 'Help somebody who has lost his phone.', 'ساعد من أضاع هاتفه.', { skill: 'who' }]
],
dictation: [['Bittiyse gidelim.', 'If it’s over, let’s go.', 'إن كان قد انتهى فلنذهب.'], ['Kim kırdıysa söylesin.', 'Whoever broke it should say so.', 'من كسره فليقل.'], ['Uyumuşsa uyandırma.', 'If he has fallen asleep, don’t wake him.', 'إن كان قد نام فلا توقظه.']],
readMore: [
  ['mc', '“Yanlış yok hâkim bey. Zar.” What does the captain mean?', [['Your wife’s death is not your fault', 'موت زوجتك ليس ذنبك'], ['You play badly', 'لعبك سيئ'], ['The dice are broken', 'النرد مكسور']], 0, 'He answers grief with the game.', 'يجيب عن الحزن باللعبة.', { plain: true, pr: '\u200e“Yanlış yok hâkim bey. Zar.”\u200e ماذا يقصد القبطان؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', '“Hastalansaydı kızı arardı, aramadıysa yalnız kalmak istemiştir.” How does he think?', [['step by step, from signs', 'خطوة خطوة من العلامات'], ['he has spoken to the daughter', 'تحدث مع الابنة'], ['he trusts to luck', 'يعتمد على الحظ']], 0, 'No call, so not ill, so alone.', 'لا اتصال، إذن ليس مريضًا، إذن يريد الوحدة.', { plain: true, pr: 'كيف يفكر القبطان في: \u200e“Hastalansaydı kızı arardı, aramadıysa yalnız kalmak istemiştir.”\u200e؟', ask: ['A chain of thought', 'سلسلة تفكير'] }]
],
summary: { task: ['Close the text. Compare the two games, tell the legend in one sentence and say what changed after November.', 'أغلق النص. قارن بين اللعبتين واحكِ الأسطورة في جملة وقل ماذا تغيّر بعد نوفمبر.'], model: 'Refik Bey’e göre satrançta kaybettiysen suçlu sensin. Dursun Kaptan’a göre ise hayatta şans da var. Efsaneye göre İran’ın veziri satranca karşılık tavlayı icat etmiş. Kasımda Refik Bey karısını kaybetti ve bir hafta gelmedi. Döndüğünde kaptan ona zarları uzattı. Artık iki oyunu da oynuyorlar.' },
mission: { title: ['The detective', 'المحقق'], task: ['Something has disappeared or gone wrong: a parcel, a cake, a friend who is late. Think aloud step by step. Then write it down.', 'اختفى شيء أو حدث خطأ: طرد أو كعكة أو صديق متأخر. فكّر بصوت عالٍ خطوة خطوة، ثم اكتب.'],
  steps: [['What has happened', 'ماذا حدث'], ['First possibility: -DIysA', 'الاحتمال الأول: ‎-DIysA'], ['Second, only supposed: -mIşsA', 'الثاني، افتراض فقط: ‎-mIşsA'], ['Whoever did it: kim … -DIysA', 'من فعلها: ‏kim … -DIysA'], ['The truth', 'الحقيقة']],
  model: 'Sabah kapımın önünde bir kedi vardı, boynunda da küçük bir çanta. Kaybolduysa sahibi onu arıyordur, dedim. Çantayı açtım: İçinde beş lira ve bir liste vardı, “Süt, ekmek”. Listeyi bir çocuk yazdıysa şaka olabilir. Ama yazı titrekti; yaşlı biri yazmışsa merdiven inemiyordur. Kediye süt ve ekmek bağladım, onu takip ettim. Dördüncü katta bir kapı açıldı. “Kim yardım ettiyse çay hazır!” diye bir ses geldi. O günden beri kediye liste yazmasına gerek yok; cumartesileri ben gidiyorum.' },
aloud: ['Bittiyse gidelim.', 'Seni üzdüysem özür dilerim.', 'Kim kırdıysa söylesin.', 'Suratını asma!'],
auto: { min: 65, need: [['end', 2, 'dıysa|diyse|duysa|düyse|tıysa|tiyse|tuysa|tüyse|dıysam|diysem|duysam|düysem|tıysam|tiysem|dıysan|diysen|duysan|düysen|tıysan|tiysen', '-DIysA twice', '‎-DIysA مرتين'], ['end', 1, 'mışsa|mişse|muşsa|müşse|mışsan|mişsen', '-mIşsA', '‎-mIşsA']] },
slips: [
  { who: 'ar', bad: 'Eğer bitirirsen yemeği, kalk. (it is finished)', good: 'Yemeğini bitirdiysen kalk.', why: ['“In kunta qad …”: the past ending comes before -sA.', '«إن كنت قد …»: لاحقة الماضي قبل ‎-sA.'] },
  { who: 'en', bad: 'Kim kırdı söylesin.', good: 'Kim kırdıysa söylesin.', why: ['“Whoever” is kim + -DIysA.', '«أيًّا كان» هي kim + ‎-DIysA.'] },
  { who: 'all', bad: 'bitirdisen', good: 'bitirdiysen', why: ['After the vowel: y.', 'بعد الحركة: ‏y.'] },
  { who: 'all', bad: 'Geldiyse sevinirdim.', good: 'Gelseydi sevinirdim.', why: ['sevinirdim needs the unreal -sAydI.', '‏sevinirdim تحتاج الشرط غير الحقيقي ‎-sAydI.'] }
],
test: [
  ['mc', 'İlacını ___ şimdi iç.', ['almadıysan', 'almasaydın', 'almadan'], 0, 'Settled; you check it.', 'محسوم وأنت تتحقق.', { skill: 'done' }],
  ['mc', 'Pasaportum nerede? Otelde ___ telefon ederler.', ['unutmuşsam', 'unutmuştum', 'unutarak'], 0, 'You only suppose it.', 'تفترض ذلك فقط.', { skill: 'suppose' }],
  ['mc', 'Nereye ___ bulamadım.', ['baktıysam', 'bakarken', 'baksaydım'], 0, 'wherever I looked', 'أينما نظرت', { skill: 'who' }],
  ['mc', '“Param olsaydı alırdım.” He …', [['has no money', 'لا مال لديه'], ['may have money', 'ربما لديه مال'], ['has bought it', 'اشتراه']], 0, 'Unreal.', 'غير حقيقي.', { plain: true, pr: '\u200e“Param olsaydı alırdım.”\u200e هو …', skill: 'done' }],
  ['fill', 'Sizi beklettiy___ kusura bakmayın. (biz)', 'sek', 'if, biz', 'beklettiysek.', '‏beklettiysek.', { stem: 'beklettiy', skill: 'done' }],
  ['fill', 'Karlar erimiş___ yol açıktır.', 'se', 'if, supposed', 'erimiş-se.', 'erimiş-se.', { stem: 'erimiş', skill: 'suppose' }],
  ['do', 'Say “whoever … should …”', 'قل «من … فليـ…»', 'Biri ışığı açtı. (kapat-)', 'Işığı kim açtıysa kapatsın.|Kim ışığı açtıysa kapatsın.', 'kim açtıysa kapatsın.', '‏kim açtıysa kapatsın.', { skill: 'who' }],
  ['tr', 'If you’ve understood I’ll go on. (siz)', 'إن كنتم قد فهمتم فسأكمل.', 'Anladıysanız devam ediyorum.|Anladıysanız devam edeceğim.|Anladıysanız devam ederim.', { skill: 'done' }],
  ['tr', 'Whatever I said, he didn’t listen.', 'مهما قلت لم يستمع.', 'Ne dediysem dinlemedi.|Ne söylediysem dinlemedi.', { skill: 'who' }],
  ['fix', 'Yorulduysanız dinlenirdik. (yorulmadınız)', 'Yorulsaydınız dinlenirdik.', 'Unreal: yorulsaydınız.', 'غير حقيقي: ‏yorulsaydınız.', { skill: 'done' }]
],
recall: [['If it’s over, let’s go.', 'إن كان قد انتهى فلنذهب.', 'Bittiyse gidelim.'], ['If I have hurt you, I’m sorry. (sen)', 'إن كنت قد أحزنتك فأنا آسف.', 'Seni üzdüysem özür dilerim.'], ['Whoever broke it should say so.', 'من كسره فليقل.', 'Kim kırdıysa söylesin.'], ['If he has fallen asleep, don’t wake him. (supposed)', 'إن كان قد نام فلا توقظه.', 'Uyumuşsa uyandırma.'], ['Whatever I said, he didn’t listen.', 'مهما قلت لم يستمع.', 'Ne dediysem dinlemedi.'], ['Don’t pull a long face! (sen)', 'لا تعبس!', 'Suratını asma!'], ['to tell the twins apart', 'التمييز بين التوأمين', 'ikizleri ayırt etmek']],
skills: { done: ['done, open or unreal', 'تم، مفتوح، أو غير حقيقي'], suppose: ['only supposed', 'افتراض فقط'], who: ['whoever; sorry', 'أيًّا كان؛ الاعتذار'] }
});
