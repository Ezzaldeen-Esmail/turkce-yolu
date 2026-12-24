/* C1 · 3A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-3a', {
tag: 'c1-yorsa', min: 100, sittings: 3,
can: [['Set a condition on what is true now', 'أن تضع شرطًا على ما هو صحيح الآن'], ['Say “no matter what …”', 'أن تقول «مهما …»'], ['Agree on a condition like a contract', 'أن تتفق على شرط كما في العقد'], ['Give your opinion: bana kalırsa', 'أن تعطي رأيك: ‏bana kalırsa']],
warm: [
  ['b1-sart', ['fill', 'Yağmur yağar___ evde kalırız.', 'sa', 'if', 'yağar-sa.', 'yağar-sa.', { stem: 'yağar' }]],
  ['c1-maliymis', ['tr', 'I should rest more, I’m told.', 'يقال إن عليّ أن أستريح أكثر.', 'Daha çok dinlenmeliymişim.|Daha fazla dinlenmeliymişim.']],
  ['b2-dolayli-isim', ['mc', 'Bana ___ söyledi.', ['geleceğini', 'gelecek', 'gelmek'], 0, 'that he will come', 'أنه سيأتي', { no: { 'gelecek': ['The person and the case are missing.', 'ينقص الشخص والحالة.'], 'gelmek': ['That is “to come”.', 'هذه «أن يأتي».'] } }]]
],
intro: {
  title: 'Bir şartım var', en: 'I have one condition', ar: 'لديّ شرط واحد',
  scene: ['Yusuf wants to borrow Lina’s car. It is old, red and has a name: Kiraz.', 'يريد يوسف استعارة سيارة لينا. إنها قديمة وحمراء ولها اسم: كرزة.'],
  lines: [
    ['Yusuf', 'Bu akşam arabanı kullanmıyorsan alabilir miyim?', 'If you aren’t using your car tonight, can I take it?', 'إن كنتِ لا تستخدمين سيارتك الليلة، فهل يمكنني أخذها؟'],
    ['Lina', 'Alabilirsin. Yavaş sürmen şartıyla.', 'You can. On condition that you drive slowly.', 'يمكنك. بشرط أن تقود ببطء.'],
    ['Yusuf', 'Tabii! Başka?', 'Of course! Anything else?', 'بالطبع! وماذا أيضًا؟'],
    ['Lina', 'Radyoya dokunmamak şartıyla. Ne olursa olsun!', 'On condition that you don’t touch the radio. No matter what!', 'وبشرط ألا تلمس الراديو. مهما حدث!'],
    ['Yusuf', 'Bana kalırsa otobüs daha rahat …', 'If you ask me, the bus is more relaxing …', 'برأيي الحافلة أريح …'],
    ['Lina', 'Bana güveniyorsan al, güvenmiyorsan yürü!', 'If you trust me take it; if you don’t, walk!', 'إن كنت تثق بي فخذها، وإلا فامشِ!']
  ],
  notice: [
    ['mc', '“Arabanı kullanmıyorsan …” What does Yusuf ask about?', [['right now, tonight', 'الآن، هذه الليلة'], ['always', 'دائمًا'], ['last week', 'الأسبوع الماضي']], 0, '-mIyorsA: if it is true now.', '‎-mIyorsA: إن كان صحيحًا الآن.', { plain: true, pr: '\u200e“Arabanı kullanmıyorsan …”\u200e عمّ يسأل يوسف؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Lina’nın şartı ne?', ['Yavaş sürmek ve radyoya dokunmamak', 'Arabayı yıkamak', 'Para vermek'], 0, '“Yavaş sürmen şartıyla … radyoya dokunmamak şartıyla.”', '«Yavaş sürmen şartıyla … radyoya dokunmamak şartıyla.»']
  ]
},
rules: [
  { h: ['True now: sıkılıyorsan', 'صحيح الآن: ‏sıkılıyorsan'],
    p: [['-Iyor + sA + person: a condition on what is going on. Sıkılıyorsan gidelim. No: istemiyorsan.', '‎-Iyor + sA + الشخص: شرط على ما يجري. ‏Sıkılıyorsan gidelim.‎ والنفي: ‏istemiyorsan.']],
    parts: [[[['bil', 's', 'know', 'يعرف'], ['iyor', 't', 'now', 'الآن'], ['sa', 't', 'if', 'إن'], ['n', 'e', 'you', 'أنت']], 'if you know', 'إن كنت تعرف']],
    check: [['mc', 'Şu an beni ___ cevap ver.', ['duyuyorsan', 'duyarsan', 'duysaydın'], 0, 'Right now: -Iyorsa.', 'الآن: ‎-Iyorsa.', { skill: 'now', no: { 'duyarsan': ['That is for what may happen later.', 'هذه لما قد يحدث لاحقًا.'], 'duysaydın': ['That is unreal: you didn’t hear.', 'هذه غير حقيقية: لم تسمع.'] } }]] },
  { h: ['Now or maybe later?', 'الآن أم ربما لاحقًا؟'],
    p: [['Sıkılıyorsan gidelim: you look bored already. Sıkılırsan beni ara: perhaps you will be.', '‏Sıkılıyorsan gidelim: تبدو ضجرًا الآن. ‏Sıkılırsan beni ara: ربما تضجر لاحقًا.']],
    pair: [['Üşüyorsan ceketimi al.', 'If you’re cold, take my jacket. (I can see it)', 'إن كنت تشعر بالبرد فخذ سترتي. (أرى ذلك)'], ['Üşürsen ceketim arabada.', 'If you get cold, my jacket is in the car. (maybe)', 'إن شعرت بالبرد فسترتي في السيارة. (ربما)']],
    check: [['mc', 'Yolda ___ bana telefon et. (belki)', ['kaybolursan', 'kayboluyorsan', 'kaybolmuştun'], 0, 'It may happen: -(I/A)rsa.', 'قد يحدث: ‎-(I/A)rsa.', { skill: 'now', no: { 'kayboluyorsan': ['He hasn’t left yet.', 'لم ينطلق بعد.'], 'kaybolmuştun': ['That is “you had got lost”.', 'هذه «كنت قد ضعت».'] } }]] },
  { h: ['No matter: ne derse desin', 'مهما: ‏ne derse desin'],
    p: [['Question word + -(I/A)rsa + the same verb with -sIn: Ne olursa olsun, no matter what happens. Kim gelirse gelsin açma. For sen: Nereye gidersen git.', 'أداة سؤال + ‎-(I/A)rsa + الفعل نفسه مع ‎-sIn: ‏Ne olursa olsun مهما حدث. ‏Kim gelirse gelsin açma.‎ ومع sen: ‏Nereye gidersen git.']],
    check: [['mc', 'Kim ___ kapıyı açma!', ['gelirse gelsin', 'gelse geldi', 'geliyorsa gel'], 0, 'whoever comes', 'أيًّا كان القادم', { skill: 'matter', no: { 'gelse geldi': ['First -(I/A)rsa, then -sIn.', 'أولًا ‎-(I/A)rsa ثم ‎-sIn.'], 'geliyorsa gel': ['kim is o: gelsin.', '‏kim هي o: ‏gelsin.'] } }]] },
  { h: ['Like a contract: şartıyla', 'كما في العقد: ‏şartıyla'],
    p: [['Same person: -mAk şartıyla. Geri vermek şartıyla aldım. Different or named person: -mA + ending: Yavaş sürmen şartıyla veririm. koşuluyla is the same and more formal.', 'الشخص نفسه: ‎-mAk şartıyla. ‏Geri vermek şartıyla aldım.‎ شخص آخر أو مذكور: ‎-mA + لاحقة: ‏Yavaş sürmen şartıyla veririm.‎ و koşuluyla بالمعنى نفسه وأكثر رسمية.']],
    check: [['c1-sartiyla', ['mc', 'Sana anlatırım; kimseye ___ şartıyla.', ['söylememen', 'söylememem', 'söylemezsen'], 0, 'You don’t tell: söylememe-n.', 'أنت لا تخبر: ‏söylememe-n.', { skill: 'deal', no: { 'söylememem': ['That is “that I don’t tell”.', 'هذه «ألا أخبر أنا».'], 'söylemezsen': ['Before şartıyla comes -mA + person.', 'قبل şartıyla تأتي ‎-mA + الشخص.'] } }]]] },
  { h: ['Fixed: bana kalırsa', 'عبارة ثابتة: ‏bana kalırsa'],
    p: [['bana kalırsa, if you ask me. Also: istersen (if you like), mümkünse (if possible), aksi hâlde (otherwise).', '‏bana kalırsa برأيي. وأيضًا: ‏istersen (إن شئت)، ‏mümkünse (إن أمكن)، ‏aksi hâlde (وإلا).']],
    check: [['mc', '“___ bu evi alma, çok nemli.”', ['Bana kalırsa', 'Benim kalırsa', 'Bana kalıyorsa'], 0, 'A fixed phrase: if you ask me.', 'عبارة ثابتة: برأيي.', { skill: 'matter', no: { 'Benim kalırsa': ['It is bana.', 'الصواب bana.'], 'Bana kalıyorsa': ['The phrase never changes.', 'العبارة لا تتغير.'] } }]] }
],
graded: [
  { h: ['1. If … now', '1. إن كان … الآن'], ex: [['Yorgunsan otur.', 'If you’re tired, sit down.', 'إن كنت متعبًا فاجلس.'], ['Bana güveniyorsan imzala.', 'If you trust me, sign.', 'إن كنت تثق بي فوقّع.'], ['İstemiyorsan söyle.', 'If you don’t want to, say so.', 'إن كنت لا تريد فقل.']] },
  { h: ['2. No matter', '2. مهما'], ex: [['Ne olursa olsun yanındayım.', 'Whatever happens I’m by your side.', 'مهما حدث فأنا بجانبك.'], ['Nereye gidersen git, bizi ara.', 'Wherever you go, call us.', 'أينما ذهبت اتصل بنا.']] },
  { h: ['3. Conditions', '3. شروط'], ex: [['Geri vermek şartıyla aldım.', 'I took it on condition that I give it back.', 'أخذته بشرط أن أعيده.'], ['Sessiz olmanız koşuluyla kalabilirsiniz.', 'You may stay on condition that you are quiet.', 'يمكنكم البقاء بشرط أن تكونوا هادئين.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Köpeğime iki gün bakar mısın?', 'Will you look after my dog for two days?', 'هل تعتني بكلبي يومين؟'], ['— Bakarım; yatağımda uyumaması şartıyla.', 'I will; on condition that he doesn’t sleep in my bed.', 'نعم، بشرط ألا ينام في سريري.'], ['— Uyumaz. Sen de onun koltuğuna oturmazsan sorun yok.', 'He won’t. And if you don’t sit in his armchair, there’s no problem.', 'لن ينام. وإن لم تجلس أنت على أريكته فلا مشكلة.'], ['— Onun koltuğu mu var?!', 'He has an armchair?!', 'لديه أريكة؟!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Paran seni değiştiriyorsa, belki de onu sen değil, o seni kazanmıştır.', 'If your money is changing you, perhaps you haven’t won it; it has won you.', 'إن كان مالك يغيّرك، فلعلك لم تربحه بل هو الذي ربحك.'], ['Ne kadar kazanırsan kazan, pazar sabahları telefonunu kapatmak şartıyla mutlu olabilirsin.', 'However much you earn, you can be happy on condition that you switch off your phone on Sunday mornings.', 'مهما كسبت، يمكنك أن تكون سعيدًا بشرط أن تغلق هاتفك صباح الأحد.']] }
],
later: ['If something is already done (or you suppose so), you need bittiyse and bitmişse: 3B.', 'إن كان الأمر قد تم (أو تظن ذلك) فتحتاج bittiyse و bitmişse: 3B.', [['bit', 's', 'end', 'ينتهي'], ['ti', 't', 'past', 'ماضٍ'], ['yse', 't', 'if', 'إن']]],
coreNote: ['Money, papers and helping.', 'المال والأوراق والمساعدة.'],
core: [
  { h: ['Money', 'المال'], w: [['mal varlığı', [['mal varlığını', 'his assets', 'ثروته']], [['bütün mal varlığı', 'all his assets', 'كل ثروته']]], ['çek bozdurmak', [['çeki bozdurdum', 'I cashed the cheque', 'صرفت الشيك']], [['bankada çek bozdurmak', 'to cash a cheque at the bank', 'صرف شيك في البنك']]], ['karşılık olarak', [['buna karşılık olarak', 'in return for this', 'مقابل ذلك']], [['yardımına karşılık olarak', 'in return for his help', 'مقابل مساعدته']]], ['hayırsever', [['hayırseverler', 'benefactors', 'محسنون']], [['hayırsever bir iş insanı', 'a charitable businessperson', 'رجل أعمال محسن']]]] },
  { h: ['Yes or no', 'نعم أو لا'], w: [['onaylamak', [['onayladı', 'she approved it', 'وافقت عليه']], [['teklifi onaylamak', 'to approve the offer', 'الموافقة على العرض']]], ['geri çevirmek', [['geri çevirdi', 'he turned it down', 'رفضه']], [['teklifi geri çevirmek', 'to turn down the offer', 'رفض العرض']]], ['geçersiz', [['geçersiz oldu', 'it became invalid', 'صار لاغيًا']], [['geçersiz bir bilet', 'an invalid ticket', 'تذكرة غير صالحة']]], ['desteklemek', [['beni destekledi', 'he supported me', 'دعمني']], [['ailesini desteklemek', 'to support one’s family', 'دعم العائلة']]]] },
  { h: ['Living and telling', 'العيش والسرد'], w: [['özetlemek', [['özetledi', 'he summarised', 'لخّص']], [['haberi özetlemek', 'to summarise the news', 'تلخيص الخبر']]], ['işleri yolunda olmak', [['işlerim yolunda', 'things are going well for me', 'أموري على ما يرام']], [['İşler yolunda mı?', 'Is everything all right?', 'هل الأمور على ما يرام؟']]], ['uzak durmak', [['ondan uzak dur', 'keep away from him', 'ابتعد عنه']], [['tehlikeden uzak durmak', 'to keep away from danger', 'الابتعاد عن الخطر']]], ['zarf', [['zarfın içinde', 'in the envelope', 'داخل الظرف']], [['zarfı açmak', 'to open the envelope', 'فتح الظرف']]]] }
],
extra: [['şart / koşul', 'condition', 'شرط'], ['bana kalırsa', 'if you ask me', 'برأيي'], ['ne olursa olsun', 'no matter what', 'مهما حدث'], ['mümkünse', 'if possible', 'إن أمكن'], ['aksi hâlde', 'otherwise', 'وإلا'], ['ikramiye', 'prize, bonus', 'جائزة، مكافأة'], ['danışman', 'adviser', 'مستشار'], ['cömert', 'generous', 'كريم']],
guided: [
  ['match', [['geliyorsan', 'if you are coming · إن كنت آتيًا'], ['gelirsen', 'if you come (maybe) · إن أتيت (ربما)'], ['gelmen şartıyla', 'on condition that you come · بشرط أن تأتي'], ['kim gelirse gelsin', 'whoever comes · أيًّا كان القادم'], ['bana kalırsa', 'if you ask me · برأيي']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['fill', 'Yardım istiyor___ söyle. (sen)', 'san', 'if, sen', 'istiyor-sa-n.', 'istiyor-sa-n.', { stem: 'istiyor', skill: 'now', hint: ['The last vowel is o: sa. Then sen.', 'آخر حركة o: ‏sa. ثم sen.'] }],
  ['mc', 'Bebek şimdi ___ sessiz konuşalım.', ['uyuyorsa', 'uyursa', 'uyusaydı'], 0, 'True now.', 'صحيح الآن.', { skill: 'now', hint: ['“şimdi”', '‏“şimdi”: الآن'], see: ['Bana güveniyorsan imzala.', 'If you trust me, sign.', 'إن كنت تثق بي فوقّع.'], no: { 'uyursa': ['That is for later, maybe.', 'هذه لما قد يحدث لاحقًا.'], 'uyusaydı': ['That says he is not asleep.', 'هذه تعني أنه غير نائم.'] } }],
  ['order', 'Ne olursa olsun sınava gireceğim.', 'Whatever happens I’ll take the exam.', 'مهما حدث سأدخل الامتحان.', { hint: ['The fixed phrase first.', 'العبارة الثابتة أولًا.'] }],
  ['fill', 'Ne derse de___ ona inanmıyorum.', 'sin', 'whatever he says', 'derse desin.', '‏derse desin.', { stem: 'de', skill: 'matter', hint: ['The same verb with the wish ending of o.', 'الفعل نفسه بلاحقة التمني لـ o.'] }],
  ['c1-sartiyla', ['mc', 'Kitabı bir hafta sonra geri ___ şartıyla aldım. (ben)', ['vermek', 'vermen', 'verirsem'], 0, 'Same person: -mek.', 'الشخص نفسه: ‎-mek.', { skill: 'deal', hint: ['Who takes it, who gives it back?', 'مَن يأخذه ومَن يعيده؟'], no: { 'vermen': ['That is “that you give”.', 'هذه «أن تعطي أنت».'], 'verirsem': ['Before şartıyla comes -mAk or -mA.', 'قبل şartıyla تأتي ‎-mAk أو ‎-mA.'] } }]],
  ['c1-sartiyla', ['fill', 'Erken dönme___ şartıyla gidebilirsiniz.', 'niz', 'siz', 'dönme-niz.', 'dönme-niz.', { stem: 'dönme', skill: 'deal', hint: ['gidebilirsiniz: siz.', '‏gidebilirsiniz تعني siz.'] }]],
  ['mc', 'Give your opinion gently: “___ biraz daha bekleyelim.”', ['Bana kalırsa', 'Ne olursa olsun', 'Aksi hâlde'], 0, 'if you ask me', 'برأيي', { pr: 'أعطِ رأيك بلطف: ‏“___ biraz daha bekleyelim.”', skill: 'matter', hint: ['Your opinion, not an order.', 'رأيك لا أمر.'], no: { 'Ne olursa olsun': ['That is “no matter what”: very strong.', 'هذه «مهما حدث»: قوية جدًا.'], 'Aksi hâlde': ['That is “otherwise”.', 'هذه «وإلا».'] } }]
],
practice: [
  ['do', 'Make it “if … now” (sen)', 'اجعلها «إن كنت … الآن»', 'Üşüyorsun. / Pencereyi kapatayım.', 'Üşüyorsan pencereyi kapatayım.|Üşüyorsan, pencereyi kapatayım.', 'üşüyor-sa-n.', '‏üşüyor-sa-n.', { skill: 'now' }],
  ['do', 'Say “whoever calls”', 'قل «أيًّا كان المتصل»', 'Kim ara- ara- / telefonu açma.', 'Kim ararsa arasın telefonu açma.|Kim ararsa arasın, telefonu açma.', 'ararsa arasın.', '‏ararsa arasın.', { skill: 'matter' }],
  ['c1-sartiyla', ['do', 'Make it a condition (sen)', 'اجعله شرطًا', 'Bisikletimi al. Kilitle.', 'Bisikletimi kilitlemen şartıyla alabilirsin.|Kilitlemen şartıyla bisikletimi alabilirsin.|Bisikletimi kilitlemek şartıyla alabilirsin.|Kilitlemek şartıyla bisikletimi alabilirsin.|Kilitlemen koşuluyla bisikletimi alabilirsin.', 'kilitleme-n şartıyla.', '‏kilitleme-n şartıyla.', { skill: 'deal' }]],
  ['fill', 'Beni anlamıyor___ başka türlü anlatayım. (siz)', 'sanız', 'if, siz', 'anlamıyor-sa-nız.', 'anlamıyor-sa-nız.', { stem: 'anlamıyor', skill: 'now' }],
  ['c1-sartiyla', ['fill', 'Çocukların sessiz olma___ şartıyla gelebilirsiniz. (onlar)', 'ları', 'they', 'olma-ları.', 'olma-ları.', { stem: 'olma', skill: 'deal' }]],
  ['tr', 'If you’re bored, let’s go. (sen)', 'إن كنت ضجرًا فلنذهب.', 'Sıkılıyorsan gidelim.|Eğer sıkılıyorsan gidelim.|Sıkıldıysan gidelim.', { skill: 'now' }],
  ['tr', 'Wherever you go, call me. (sen)', 'أينما ذهبت اتصل بي.', 'Nereye gidersen git beni ara.|Nereye gidersen git, beni ara.', { skill: 'matter' }],
  ['tr', 'If you ask me, this is too expensive.', 'برأيي هذا غالٍ جدًا.', 'Bana kalırsa bu çok pahalı.', { skill: 'matter' }],
  ['fix', 'Şu an ders çalışırsan sonra ararım.', 'Şu an ders çalışıyorsan sonra ararım.', 'Right now: çalışıyorsan.', 'الآن: ‏çalışıyorsan.', { skill: 'now' }],
  ['c1-sartiyla', ['fix', 'Kimseye söylemezsen şartıyla anlatırım.', 'Kimseye söylememen şartıyla anlatırım.', 'söylememe-n şartıyla.', '‏söylememe-n şartıyla.', { skill: 'deal' }]],
  ['build', 'ne kadar / ısrar et- / et- (siz) / söyle- (ben, −, geniş zaman)', 'Ne kadar ısrar ederseniz edin söylemem.|Ne kadar ısrar ederseniz edin, söylemem.', 'You will keep a secret, however much they insist.', 'ستكتم سرًا مهما ألحّوا.', { skill: 'matter' }]
],
dictation: [['İstemiyorsan söyle.', 'If you don’t want to, say so.', 'إن كنت لا تريد فقل.'], ['Ne olursa olsun yanındayım.', 'Whatever happens I’m by your side.', 'مهما حدث فأنا بجانبك.'], ['Geri vermek şartıyla aldım.', 'I took it on condition that I give it back.', 'أخذته بشرط أن أعيده.']],
readMore: [
  ['mc', 'Why does Rezzan tell about Sait last?', [['He shows what winning can also mean', 'يبيّن معنى آخر للربح'], ['He won the least', 'ربح الأقل'], ['He is her relative', 'هو قريبها']], 0, '“O hâlde siz de kazandınız.”', '«O hâlde siz de kazandınız.»', { plain: true, pr: 'لماذا تحكي رزان عن سعيد في الأخير؟', ask: ['The plan of the text', 'خطة النص'] }],
  ['mc', 'What does the title “küçük harfler” suggest?', [['There is something you should read carefully', 'هناك ما ينبغي قراءته بعناية'], ['The prize is small', 'الجائزة صغيرة'], ['The text is for children', 'النص للأطفال']], 0, 'As in a contract: the dangers.', 'كما في العقد: المخاطر.', { plain: true, pr: 'إلامَ يلمّح العنوان ‏“küçük harfler”؟', ask: ['The title', 'العنوان'] }]
],
summary: { task: ['Close the text. Tell what Rezzan does, two sad stories, her three rules and Sait’s condition.', 'أغلق النص. احكِ ماذا تعمل رزان وقصتين حزينتين وقواعدها الثلاث وشرط سعيد.'], model: 'Rezzan Hanım büyük ikramiyeyi kazananlara danışmanlık yapıyor. Bir kadın, kimseye söylememek şartıyla kocasına anlatmış; ertesi gün on dört akraba gelmiş. Bir emekli zarfı açmamış, bileti geçersiz olmuş. Rezzan Hanım’a göre ilk yıl hiçbir şey değiştirmemeliymişiz. Sait ise borçlu teknelere, adını kimsenin bilmemesi şartıyla yardım etmiş. Kendine yalnız bir ağ almış.' },
mission: { title: ['The deal', 'الصفقة'], task: ['A friend asks you for something big: your flat for a week, money, your bicycle. Say yes, with conditions. Aloud first, then as a message.', 'يطلب منك صديق شيئًا كبيرًا: بيتك لأسبوع أو مالًا أو دراجتك. وافق بشروط. بصوت عالٍ أولًا ثم كرسالة.'],
  steps: [['Yes, and why', 'نعم، ولماذا'], ['Two conditions: … şartıyla', 'شرطان: ‏… şartıyla'], ['If something is unclear now: -Iyorsan', 'إن كان شيء غير واضح الآن: ‎-Iyorsan'], ['If something goes wrong: -(I/A)rsa', 'إن حدث خطأ: ‎-(I/A)rsa'], ['One “no matter”: ne olursa olsun', '«مهما» واحدة: ‏ne olursa olsun']],
  model: 'Sevgili Karim, evimde bir hafta kalabilirsin; hatta çok sevinirim. Yalnız iki şartım var. Birincisi, çiçeklerle her sabah konuşman şartıyla. Gülme, ciddiyim! İkincisi, komşum Nermin Teyze ne pişirirse pişirsin “çok güzel” demen şartıyla. Kombiyi bilmiyorsan notu oku, buzdolabının üstünde. Elektrik kesilirse mumlar ikinci çekmecede. Ne olursa olsun mavi vazoya dokunma; onu ben kırdım ve henüz kimseye söylemedim. Anlaştıysak anahtar bakkalda. Kendini evinde hissetmiyorsan koltuğun yerini değiştir.' },
aloud: ['Sıkılıyorsan gidelim.', 'Ne olursa olsun yanındayım.', 'Bir şartım var.', 'Bana kalırsa bu çok pahalı.'],
auto: { min: 65, need: [['any', 2, 'şartıyla|koşuluyla', 'şartıyla twice', '‏şartıyla مرتين'], ['end', 1, 'ıyorsan|iyorsan|uyorsan|üyorsan|ıyorsa|iyorsa|uyorsa|üyorsa|ıyorsanız|iyorsanız|uyorsanız|üyorsanız', '-IyorsA', '‎-IyorsA'], ['any', 1, 'olursa|kalırsa|pişirirse|gelirse|derse', '… olursa olsun', '‏… olursa olsun']] },
slips: [
  { who: 'ar', bad: 'Eğer sen istiyorsan ki …', good: 'İstiyorsan …', why: ['The ending -sA is the “in”; eğer is only an extra.', 'اللاحقة ‎-sA هي «إن»؛ و eğer زيادة اختيارية.'] },
  { who: 'en', bad: 'Yavaş sürersen şartıyla', good: 'Yavaş sürmen şartıyla', why: ['“On condition that you …”: -mA + person, no -sA.', '«بشرط أن …»: ‎-mA + الشخص دون ‎-sA.'] },
  { who: 'all', bad: 'istiyorse', good: 'istiyorsa', why: ['After -yor always -sa.', 'بعد ‎-yor دائمًا ‎-sa.'] },
  { who: 'all', bad: 'ne olursa olur', good: 'ne olursa olsun', why: ['The second verb is a wish: -sIn.', 'الفعل الثاني تمنٍّ: ‎-sIn.'] }
],
test: [
  ['mc', 'Bu kahveyi ___ ben içerim.', ['içmiyorsan', 'içmeseydin', 'içmemen'], 0, 'True now.', 'صحيح الآن.', { skill: 'now' }],
  ['mc', 'Ne kadar uzak ___ yürüyeceğim.', ['olursa olsun', 'olsa oldu', 'oluyorsa ol'], 0, 'however far', 'مهما كان بعيدًا', { skill: 'matter' }],
  ['c1-sartiyla', ['mc', 'Odayı temiz ___ şartıyla kiralıyorum, dedi ev sahibi bana.', ['tutmam', 'tutmak mı', 'tutarsan'], 0, 'I keep it clean: tutma-m.', 'أنا أبقيه نظيفًا: ‏tutma-m.', { skill: 'deal' }]],
  ['mc', 'İleride paraya ihtiyacın ___ bana söyle.', ['olursa', 'oluyorsa', 'olmuş'], 0, 'Maybe, later.', 'ربما لاحقًا.', { skill: 'now' }],
  ['fill', 'Bana kalır___ en iyisi beklemek.', 'sa', 'fixed phrase', 'bana kalırsa.', '‏bana kalırsa.', { stem: 'kalır', skill: 'matter' }],
  ['c1-sartiyla', ['fill', 'Sigara içmeme___ koşuluyla burada oturabilirsiniz.', 'niz', 'siz', 'içmeme-niz.', 'içmeme-niz.', { stem: 'içmeme', skill: 'deal' }]],
  ['do', 'Make it “if … now” (siz)', 'اجعلها «إن كنتم … الآن»', 'Arıyorsunuz. / Anahtar masada.', 'Anahtarı arıyorsanız masada.|Arıyorsanız anahtar masada.', 'arıyor-sa-nız.', '‏arıyor-sa-nız.', { skill: 'now' }],
  ['tr', 'Whatever he says, I don’t believe him.', 'مهما قال لا أصدقه.', 'Ne derse desin ona inanmıyorum.|Ne derse desin, ona inanmıyorum.|Ne derse desin inanmıyorum.|Ne derse desin ona inanmam.|Ne derse desin inanmam.', { skill: 'matter' }],
  ['tr', 'If you trust me, sign. (sen)', 'إن كنت تثق بي فوقّع.', 'Bana güveniyorsan imzala.|Eğer bana güveniyorsan imzala.', { skill: 'now' }],
  ['c1-sartiyla', ['fix', 'Sen geri vermem şartıyla alabilirsin.', 'Geri vermen şartıyla alabilirsin.|Geri vermek şartıyla alabilirsin.|Senin geri vermen şartıyla alabilirsin.', 'You give it back: verme-n.', 'أنت تعيده: ‏verme-n.', { skill: 'deal' }]]
],
recall: [['If you’re bored, let’s go. (sen)', 'إن كنت ضجرًا فلنذهب.', 'Sıkılıyorsan gidelim.'], ['Whatever happens I’m by your side.', 'مهما حدث فأنا بجانبك.', 'Ne olursa olsun yanındayım.'], ['I have one condition.', 'لديّ شرط واحد.', 'Bir şartım var.'], ['I took it on condition that I give it back.', 'أخذته بشرط أن أعيده.', 'Geri vermek şartıyla aldım.'], ['If you ask me, this is too expensive.', 'برأيي هذا غالٍ جدًا.', 'Bana kalırsa bu çok pahalı.'], ['Is everything all right?', 'هل الأمور على ما يرام؟', 'İşler yolunda mı?'], ['to turn down the offer', 'رفض العرض', 'teklifi geri çevirmek']],
skills: { now: ['now or maybe', 'الآن أم ربما'], matter: ['no matter; my opinion', 'مهما؛ رأيي'], deal: ['conditions', 'شروط'] }
});
