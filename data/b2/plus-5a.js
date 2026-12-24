/* B2 · 5A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b2-5a', {
tag: 'b2-dolayli', min: 110, sittings: 3,
can: [['Report what somebody said', 'أن تنقل ما قاله شخص'], ['Say “I know that …, I heard that …”', 'أن تقول «أعرف أن …، سمعت أن …»'], ['Report plans', 'أن تنقل الخطط'], ['Keep facts and legends apart', 'أن تفصل الحقائق عن الأساطير']],
warm: [
  ['b2-dik', ['fill', 'Aldığ___ bilet nerede? (ben)', 'ım', 'ending, ben', 'aldığ-ım.', 'aldığ-ım.', { stem: 'aldığ' }]],
  ['b1-dolayli-emir', ['mc', '“Otur!” → Bana ___ söyledi.', ['oturmamı', 'oturmak', 'oturduğumu'], 0, 'A command: -mA.', 'أمر: ‎-mA.', { no: { 'oturmak': ['The person is missing.', 'ينقص الشخص.'], 'oturduğumu': ['That reports a fact, not a command.', 'هذه تنقل خبرًا لا أمرًا.'] } }]],
  ['b1-mak-ma', ['fill', 'Senin gel___ istiyorum.', 'meni', 'your coming + object', 'gel-me-n-i.', 'gel-me-n-i.', { stem: 'gel' }]]
],
intro: {
  title: 'Ne dedi, ne dedi?', en: 'What did she say?', ar: 'ماذا قالت؟',
  scene: ['Grandma is on the phone from Van. The line is bad, and only Selin can hear her. Emre is waiting impatiently.', 'الجدة على الهاتف من وان. الخط سيئ وسيلين وحدها تسمعها. إمره ينتظر بفارغ الصبر.'],
  lines: [
    ['Büyükanne', 'Sizi çok özledim!', 'I miss you both so much!', 'اشتقت إليكما كثيرًا!'],
    ['Selin', 'Emre, bizi çok özlediğini söylüyor.', 'Emre, she says that she misses us a lot.', 'إمره، تقول إنها اشتاقت إلينا كثيرًا.'],
    ['Büyükanne', 'Gelecek hafta geleceğim. Peynir de getireceğim!', 'I’m coming next week. I’ll bring cheese too!', 'سآتي الأسبوع القادم. وسأحضر الجبن أيضًا!'],
    ['Selin', 'Gelecek hafta geleceğini ve peynir getireceğini söylüyor.', 'She says that she’s coming next week and will bring cheese.', 'تقول إنها ستأتي الأسبوع القادم وستحضر الجبن.'],
    ['Emre', 'Harika! Ona yatağımı vereceğimi söyle!', 'Great! Tell her that I’ll give her my bed!', 'رائع! قولي لها إنني سأعطيها سريري!'],
    ['Selin', 'Büyükanne, Emre senin börek yapacağını umuyor!', 'Grandma, Emre is hoping that you’ll make börek!', 'جدتي، إمره يأمل أن تصنعي البورك!']
  ],
  notice: [
    ['mc', '“Geleceğim” → … söylüyor.', ['geleceğini', 'geleceğim', 'gelmesini'], 0, 'I → she; the future stays.', 'أنا ← هي؛ ويبقى المستقبل.', { pr: 'انقل: \u200e“Geleceğim” ← … söylüyor.', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Büyükanne ne getirecek?', ['Peynir', 'Börek', 'Yatak'], 0, '“Peynir de getireceğim!”', '«Peynir de getireceğim!»']
  ]
},
rules: [
  { h: ['He said that …: -DIğInI söyledi', 'قال إنه …: ‎-DIğInI söyledi'],
    p: [['Take -DIK + person (you know it) and add the object ending -(y)I: geldiğ-im-i, geldiğ-in-i, geldiğ-i-ni, geldiğ-imiz-i, geldiğ-iniz-i, geldik-leri-ni. “Geldim” dedi. → Geldiğini söyledi.', 'خذ ‎-DIK + الشخص (تعرفها) وأضف لاحقة المفعول به ‎-(y)I: ‏geldiğ-im-i, geldiğ-in-i, geldiğ-i-ni, geldiğ-imiz-i, geldiğ-iniz-i, geldik-leri-ni.‎ ‏“Geldim” dedi. ← Geldiğini söyledi.']],
    parts: [[[['gel', 's', 'come', 'يأتي'], ['diğ', 'n', 'that …', 'أن'], ['i', 'o', 'he', 'ـه'], ['ni', 'c', '(object)', 'مفعول به']], 'that he came', 'أنه أتى']],
    table: { head: ['Who', 'past, present', 'future'], rows: [['ben', 'gittiğimi', 'gideceğimi'], ['sen', 'gittiğini', 'gideceğini'], ['o', 'gittiğini', 'gideceğini'], ['biz', 'gittiğimizi', 'gideceğimizi'], ['siz', 'gittiğinizi', 'gideceğinizi'], ['onlar', 'gittiklerini', 'gideceklerini']] },
    check: [['mc', 'Ali: “Filmi beğendim.” → Ali filmi ___ söyledi.', ['beğendiğini', 'beğendiğimi', 'beğendi'], 0, 'I → he: -diğini.', 'أنا ← هو: ‎-diğini.', { skill: 'form', no: { 'beğendiğimi': ['That is “that I liked it”.', 'هذه «أنني أعجبت به».'], 'beğendi': ['The link is missing.', 'ينقص الرابط.'] } }]] },
  { h: ['Two times only', 'زمنان فقط'],
    p: [['gidiyorum, gittim, giderim → gittiğini. gideceğim → gideceğini. Turkish does not push the time back as English does.', '‏gidiyorum, gittim, giderim ← gittiğini.‎ ‏gideceğim ← gideceğini.‎ لا تُرجع التركية الزمن إلى الوراء كما تفعل الإنجليزية.']],
    check: [['mc', 'Mei: “Çay içiyorum.” → Mei çay ___ söyledi.', ['içtiğini', 'içeceğini', 'içmesini'], 0, 'Present → -tiğini.', 'الحاضر ← ‎-tiğini.', { skill: 'time', no: { 'içeceğini': ['That is for içeceğim.', 'هذه لـ içeceğim.'], 'içmesini': ['That is for a command: Çay iç!', 'هذه للأمر: ‏Çay iç!'] } }]] },
  { h: ['Who does it: -(n)In', 'مَن الفاعل: ‎-(n)In'],
    p: [['A different person takes -(n)In: Ali’nin geldiğini duydum, I heard that Ali came. Senin haklı olduğunu biliyorum. olmak works in the same way: hasta olduğunu.', 'الشخص المختلف يأخذ ‎-(n)In: ‏Ali’nin geldiğini duydum سمعت أن علي أتى. ‏Senin haklı olduğunu biliyorum.‎ وكذلك olmak: ‏hasta olduğunu.']],
    check: [['mc', '___ evlendiğini duydun mu?', ['Can’ın', 'Can', 'Can’ı'], 0, 'Can takes -ın.', '‏Can يأخذ ‎-ın.', { skill: 'form', no: { 'Can': ['Then you can’t see whose wedding it is.', 'عندها لا نعرف مَن تزوج.'], 'Can’ı': ['He is not an object here.', 'ليس مفعولًا به هنا.'] } }]] },
  { h: ['Not only söylemek', 'ليس söylemek فقط'],
    p: [['The same form follows bilmek, duymak, sanmak (to think wrongly), düşünmek, öğrenmek, unutmak, görmek: Geleceğini bilmiyordum. Seni gördüğümü sandım.', 'الصيغة نفسها بعد bilmek, duymak, sanmak (يظن خطأً), düşünmek, öğrenmek, unutmak, görmek: ‏Geleceğini bilmiyordum. Seni gördüğümü sandım.']],
    check: [['mc', 'Türkçe ___ bilmiyordum! Ne zaman öğrendin?', ['bildiğini', 'bildin', 'bilmeni'], 0, 'I didn’t know that you …', 'لم أكن أعرف أنك …', { skill: 'form', no: { 'bildin': ['The link is missing.', 'ينقص الرابط.'], 'bilmeni': ['That goes with istiyorum.', 'هذه مع istiyorum.'] } }]] },
  { h: ['Fact or command?', 'خبر أم أمر؟'],
    p: [['“Geldim” → geldiğini söyledi (a fact). “Gel!” → gelmemi söyledi (a command, B1). And: demek keeps the exact words, söylemek takes -DIğInI: “Geldim” dedi / Geldiğini söyledi.', '‏“Geldim” ← geldiğini söyledi (خبر). ‏“Gel!” ← gelmemi söyledi (أمر، B1). و demek تحفظ الكلمات كما هي، و söylemek تأخذ ‎-DIğInI: ‏“Geldim” dedi / Geldiğini söyledi.']],
    pair: [['Beni beklediğini söyledi.', 'She said that she was waiting for me.', 'قالت إنها تنتظرني.'], ['Beni beklemeni söyledi.', 'She told you to wait for me.', 'طلبت منك أن تنتظرني.']],
    check: [['mc', 'Doktor: “Bol su için!” → Doktor bol su ___ söyledi.', ['içmemizi', 'içtiğimizi', 'içeceğimizi'], 0, 'A command: -mA.', 'أمر: ‎-mA.', { skill: 'time', no: { 'içtiğimizi': ['That says that we do drink it.', 'هذه تعني أننا نشربه فعلًا.'], 'içeceğimizi': ['That says that we are going to.', 'هذه تعني أننا سنفعل.'] } }]] }
],
graded: [
  { h: ['1. He said …', '1. قال …'], ex: [['Yorgun olduğunu söyledi.', 'He said that he was tired.', 'قال إنه متعب.'], ['Yarın geleceğini yazdı.', 'She wrote that she would come tomorrow.', 'كتبت أنها ستأتي غدًا.'], ['Rehber mağaranın kışın kapandığını söyledi.', 'The guide said that the cave closes in winter.', 'قال المرشد إن الكهف يُغلق شتاءً.']] },
  { h: ['2. I know, I heard', '2. أعرف، سمعت'], ex: [['Senin burada olduğunu bilmiyordum.', 'I didn’t know that you were here.', 'لم أكن أعرف أنك هنا.'], ['Ali’nin iş bulduğunu duydum.', 'I heard that Ali had found a job.', 'سمعت أن علي وجد عملًا.']] },
  { h: ['3. Not, and questions', '3. النفي والأسئلة'], ex: [['Balık yemediğini söyledi.', 'He said that he doesn’t eat fish.', 'قال إنه لا يأكل السمك.'], ['Benim geldiğimi nasıl anladın?', 'How did you realise that I had come?', 'كيف عرفت أنني أتيت؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Tomás geç kalacağını söyledi.', 'Tomás said that he would be late.', 'قال توماس إنه سيتأخر.'], ['— Yine mi? Dün de otobüsün gelmediğini söyledi.', 'Again? Yesterday he said that the bus hadn’t come.', 'مرة أخرى؟ أمس قال إن الحافلة لم تأتِ.'], ['— Bugün de otobüsün çok erken geldiğini söylüyor!', 'Today he says that the bus came too early!', 'واليوم يقول إن الحافلة أتت مبكرًا جدًا!'], ['— Şoförün işi zor!', 'The driver has a hard job!', 'عمل السائق صعب!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Bilim insanları, bu kayaların milyonlarca yıl önce volkanlardan oluştuğunu açıklıyor.', 'Scientists explain that these rocks were formed from volcanoes millions of years ago.', 'يوضح العلماء أن هذه الصخور تكوّنت من البراكين قبل ملايين السنين.'], ['Annem, küçükken geceleri yıldızlarla konuştuğumu, sabah da hiçbir şey hatırlamadığımı anlatıyor.', 'My mother tells people that as a child I talked to the stars at night and remembered nothing in the morning.', 'تحكي أمي أنني كنت أكلم النجوم ليلًا في صغري ولا أتذكر شيئًا في الصباح.']] }
],
later: ['Gelip gelmeyeceğini sordu. (He asked whether she would come.) Reported questions are the next lesson.', '‏Gelip gelmeyeceğini sordu.‎ (سأل هل ستأتي أم لا.) الأسئلة المنقولة في الدرس القادم.', [['gel', 's', 'come', 'يأتي'], ['ip', 'n', 'and', 'و'], [' gelme', 'x', 'not come', 'لا يأتي'], ['yeceğ', 't', 'will', 'سـ'], ['i', 'o', 'she', 'ـها'], ['ni', 'c', '(object)', 'مفعول به']]],
coreNote: ['Nature words you need for travelling in Anatolia.', 'كلمات الطبيعة التي تحتاجها للسفر في الأناضول.'],
core: [
  { h: ['Landscape', 'المناظر'], w: [['kaya', [['kayalar', 'rocks', 'صخور']], [['kayaya tırmanmak', 'to climb a rock', 'تسلق صخرة']]], ['mağara', [['mağarada', 'in the cave', 'في الكهف']], [['mağarayı gezmek', 'to visit the cave', 'زيارة الكهف']]], ['vadi', [['vadide', 'in the valley', 'في الوادي']], [['yeşil bir vadi', 'a green valley', 'وادٍ أخضر']]], ['volkan', [['volkanik', 'volcanic', 'بركاني']], [['sönmüş volkan', 'an extinct volcano', 'بركان خامد']]], ['peri bacası', [['peri bacaları', 'fairy chimneys', 'مداخن الجنيات']], [['peri bacalarını görmek', 'to see the fairy chimneys', 'رؤية مداخن الجنيات']]], ['sivri', [['sivri uçlu', 'with a sharp point', 'ذو طرف مدبب']], [['sivri kayalar', 'pointed rocks', 'صخور مدببة']]]] },
  { h: ['Stories', 'حكايات'], w: [['rivayet', [['rivayete göre', 'according to legend', 'تقول الرواية']], [['eski bir rivayet', 'an old legend', 'رواية قديمة']]], ['söylenti', [['söylentiler', 'rumours', 'إشاعات']], [['söylenti yaymak', 'to spread a rumour', 'نشر إشاعة']]], ['atasözü', [['atasözleri', 'proverbs', 'أمثال']], [['eski bir atasözü', 'an old proverb', 'مثل قديم']]], ['dev', [['dev gibi', 'like a giant', 'كالعملاق']], [['dev bir ağaç', 'a gigantic tree', 'شجرة عملاقة']]]] },
  { h: ['Strong words', 'كلمات قوية'], w: [['çığlık atmak', [['çığlık attı', 'he screamed', 'صرخ']], [['korkudan çığlık atmak', 'to scream with fear', 'يصرخ من الخوف']]], ['göz kamaştırmak', [['göz kamaştırıcı', 'dazzling', 'مبهر']], [['güzelliğiyle göz kamaştırmak', 'to dazzle with beauty', 'يبهر بجماله']]], ['bitkin', [['bitkinim', 'I’m exhausted', 'أنا منهك']], [['bitkin düşmek', 'to be worn out', 'ينهار تعبًا']]]] }
],
extra: [['sanmak', 'to think, suppose (often wrongly)', 'يظن'], ['inanmak (-(y)A)', 'to believe', 'يصدق'], ['duymak', 'to hear', 'يسمع'], ['anlatmak', 'to tell, explain', 'يحكي'], ['açıklamak', 'to explain, announce', 'يوضح'], ['fark etmek', 'to notice', 'يلاحظ'], ['kül', 'ash', 'رماد'], ['sis', 'fog, mist', 'ضباب']],
guided: [
  ['match', [['“Geldim.”', 'geldiğini söyledi'], ['“Geleceğim.”', 'geleceğini söyledi'], ['“Gel!”', 'gelmemi söyledi'], ['“Gelmedim.”', 'gelmediğini söyledi'], ['“Geldik.”', 'geldiklerini söylediler']], 'Match the words with the report.', 'صل الكلام بنقله.'],
  ['fill', 'Hana: “Seni gördüm.” → Hana beni gördüğü___ söyledi.', 'nü', 'object ending', 'gördüğ-ü-nü.', 'gördüğ-ü-nü.', { stem: 'gördüğü', skill: 'form', hint: ['After “her” -ü comes n + the object ending.', 'بعد «ـها» ‎-ü تأتي n + لاحقة المفعول به.'], see: ['Yorgun olduğunu söyledi.', 'He said that he was tired.', 'قال إنه متعب.'] }],
  ['mc', 'Yusuf: “Yarın döneceğim.” → Yusuf yarın ___ söyledi.', ['döneceğini', 'döndüğünü', 'dönmesini'], 0, 'The future stays: -eceğini.', 'يبقى المستقبل: ‎-eceğini.', { skill: 'time', hint: ['yarın: has it happened?', '‏yarın: هل حدث؟'], no: { 'döndüğünü': ['That is past or present.', 'هذه ماضٍ أو حاضر.'], 'dönmesini': ['That is a command to somebody.', 'هذه أمر لشخص.'] } }],
  ['order', 'Doktor ameliyatın iyi geçtiğini söyledi.', 'The doctor said that the operation had gone well.', 'قال الطبيب إن العملية سارت جيدًا.', { hint: ['Who, what (-ın), how, that …, said.', 'مَن، ماذا ‎(-ın)، كيف، أن …، قال.'] }],
  ['mc', 'Senin bu kadar iyi yemek ___ bilmiyordum!', ['yaptığını', 'yaptığın', 'yapmak'], 0, 'bilmek takes an object: -ı.', '‏bilmek تأخذ مفعولًا به: ‎-ı.', { skill: 'form', hint: ['What didn’t you know? An object.', 'ما الذي لم تعرفه؟ مفعول به.'], no: { 'yaptığın': ['The object ending is missing.', 'تنقص لاحقة المفعول به.'], 'yapmak': ['Then you didn’t know how to cook.', 'عندها أنت من لا يعرف الطبخ.'] } }],
  ['fill', 'Anneme geç kalacağım___ söyledim.', 'ı', 'object ending', 'kalacağ-ım-ı.', 'kalacağ-ım-ı.', { stem: 'kalacağım', skill: 'form', hint: ['As in kitabım, object.', 'كما في kitabım مع المفعول به.'] }],
  ['mc', 'Öğretmen: “Kitaplarınızı açın!” → Öğretmen kitaplarımızı ___ söyledi.', ['açmamızı', 'açtığımızı', 'açacağımızı'], 0, 'A command: -mamızı.', 'أمر: ‎-mamızı.', { skill: 'time', hint: ['Is it a fact or a command?', 'هل هو خبر أم أمر؟'], no: { 'açtığımızı': ['Then we have opened them.', 'عندها نكون قد فتحناها.'], 'açacağımızı': ['Then it is a plan.', 'عندها تكون خطة.'] } }],
  ['mc', 'Which one is right?', ['Hasta olduğunu söyledi.', 'Hasta olduğunu dedi.', 'Hasta oldu söyledi.'], 0, 'söylemek takes -DIğInI.', '‏söylemek تأخذ ‎-DIğInI.', { pr: 'أيها صحيح؟', skill: 'form', hint: ['demek keeps the exact words.', '‏demek تحفظ الكلمات كما هي.'], no: { 'Hasta olduğunu dedi.': ['With -DIğInI use söylemek.', 'مع ‎-DIğInI نستخدم söylemek.'], 'Hasta oldu söyledi.': ['The link is missing.', 'ينقص الرابط.'] } }]
],
practice: [
  ['do', 'Report it: Lina …', 'انقل الكلام: ‏Lina …', 'Lina: “Çok çalışıyorum.”', 'Lina çok çalıştığını söyledi.', 'çalış-tığ-ı-nı.', 'çalış-tığ-ı-nı.', { skill: 'form' }],
  ['do', 'Report it: Babam …', 'انقل الكلام: ‏Babam …', 'Babam: “Araba alacağım.”', 'Babam araba alacağını söyledi.', 'al-acağ-ı-nı.', 'al-acağ-ı-nı.', { skill: 'time' }],
  ['do', 'Report it: Komşular …', 'انقل الكلام: ‏Komşular …', 'Komşular: “Gürültüyü duymadık.”', 'Komşular gürültüyü duymadıklarını söyledi.|Komşular gürültüyü duymadıklarını söylediler.', 'duy-ma-dık-ları-nı.', 'duy-ma-dık-ları-nı.', { skill: 'form' }],
  ['do', 'Report it: Doktor bana …', 'انقل الكلام: ‏Doktor bana …', 'Doktor: “Dinlen!”', 'Doktor bana dinlenmemi söyledi.|Doktor dinlenmemi söyledi.', 'A command: dinlen-me-m-i.', 'أمر: ‏dinlen-me-m-i.', { skill: 'time' }],
  ['fill', 'Kerem oyunun güzel geçtiği___ söyledi.', 'ni', 'object ending', 'geçtiğ-i-ni.', 'geçtiğ-i-ni.', { stem: 'geçtiği', skill: 'form' }],
  ['fill', 'Sen___ haklı olduğunu biliyorum.', 'in', 'who? of', 'sen-in.', 'sen-in.', { stem: 'sen', skill: 'form' }],
  ['tr', 'He said that he was tired.', 'قال إنه متعب.', 'Yorgun olduğunu söyledi.|O yorgun olduğunu söyledi.', { skill: 'form' }],
  ['tr', 'I didn’t know that you were here. (sen)', 'لم أكن أعرف أنك هنا.', 'Burada olduğunu bilmiyordum.|Senin burada olduğunu bilmiyordum.|Ben senin burada olduğunu bilmiyordum.', { skill: 'form' }],
  ['tr', 'She said that she would call me.', 'قالت إنها ستتصل بي.', 'Beni arayacağını söyledi.|O beni arayacağını söyledi.|Bana telefon edeceğini söyledi.', { skill: 'time' }],
  ['fix', 'Bana geldiğini dedi.', 'Bana geldiğini söyledi.', 'With -DIğInI: söylemek.', 'مع ‎-DIğInI: ‏söylemek.', { skill: 'form' }],
  ['fix', 'Selin yarın taşındığını söyledi.', 'Selin yarın taşınacağını söyledi.', 'Tomorrow: -acağını.', 'غدًا: ‎-acağını.', { skill: 'time' }],
  ['build', 'annem / ben / çocukken / hiç / ağla- (−) / anlat- (geniş zaman)', 'Annem benim çocukken hiç ağlamadığımı anlatır.|Annem çocukken hiç ağlamadığımı anlatır.', 'Your mother always tells that you never cried as a child.', 'تحكي أمك دائمًا أنك لم تبكِ أبدًا في طفولتك.', { skill: 'form' }]
],
dictation: [['Yorgun olduğunu söyledi.', 'He said that he was tired.', 'قال إنه متعب.'], ['Yarın geleceğini yazdı.', 'She wrote that she would come tomorrow.', 'كتبت أنها ستأتي غدًا.'], ['Senin burada olduğunu bilmiyordum.', 'I didn’t know that you were here.', 'لم أكن أعرف أنك هنا.']],
readMore: [
  ['mc', 'Why does the writer tell about Ferda and not about the rocks?', [['She still sees something new', 'ما زالت ترى شيئًا جديدًا'], ['The rocks were ugly', 'كانت الصخور قبيحة'], ['She paid for the trip', 'دفعت ثمن الرحلة']], 0, '“Her seferinde başka bir şey görüyorum.”', '«Her seferinde başka bir şey görüyorum.»', { plain: true, pr: 'لماذا يحكي الكاتب عن فردا لا عن الصخور؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', '“Dağın bir nefesi bizim bütün tarihimizden uzun.” What does this say?', [['Nature has another sense of time', 'للطبيعة زمن آخر'], ['The mountain is alive', 'الجبل كائن حي'], ['The air is clean', 'الهواء نقي']], 0, 'We live too fast to see it change.', 'نعيش بسرعة فلا نرى تغيّره.', { plain: true, pr: '\u200e“Dağın bir nefesi bizim bütün tarihimizden uzun.”\u200e ماذا يعني هذا؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Report what the pilot said and what Ferda said, in five sentences with -DIğInI.', 'أغلق النص. انقل ما قاله الطيار وما قالته فردا في خمس جمل مع ‎-DIğInI.'], model: 'Pilot, eski köylülerin perilere inandığını anlattı. Perilerin güvercine dönüştüğünü söyledi. Ferda Hanım ise bölgeyi volkanların külle kapladığını söyledi. Yağmurun yumuşak taşı aşındırdığını anlattı. Sonunda iki masala da inandığını söyledi.' },
mission: { title: ['Two minutes of a friend', 'دقيقتان مع صديق'], task: ['Ask somebody to tell you about a place for two minutes. Then report it to a third person. Aloud first, then in writing.', 'اطلب من شخص أن يحدثك عن مكان دقيقتين. ثم انقل ذلك لشخص ثالث. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['Who told you, and about which place', 'مَن حدثك وعن أي مكان'], ['Three facts: … -DIğInI söyledi / anlattı', 'ثلاث حقائق: ‏… -DIğInI söyledi / anlattı'], ['One plan: … -(y)AcAğInI söyledi', 'خطة: ‏… -(y)AcAğInI söyledi'], ['A legend: rivayete göre …', 'أسطورة: ‏rivayete göre …'], ['What you think yourself: … düşünüyorum', 'رأيك أنت: ‏… düşünüyorum']],
  model: 'Dün komşum Rana bana Petra’yı anlattı. Orada büyüdüğünü ve her taşı tanıdığını söyledi. Kayaların sabah pembe, akşam kırmızı olduğunu anlattı. Rivayete göre büyük kapının üstündeki taşın içinde altın varmış; Rana buna hiç inanmadığını söyledi. Gelecek bahar oraya yine gideceğini, bana da bir taş getireceğini söyledi. Ben taşı değil, onun sesindeki özlemi unutmayacağımı düşünüyorum.' },
aloud: ['Yorgun olduğunu söyledi.', 'Yarın geleceğini yazdı.', 'Senin burada olduğunu bilmiyordum.', 'Ali’nin iş bulduğunu duydum.'],
auto: { min: 50, need: [['any', 3, 'dığını|diğini|duğunu|düğünü|tığını|tiğini|tuğunu|tüğünü|dığımı|diğimi|duğumu|düğümü|klarını|klerini', '-DIğInI three times', '‎-DIğInI ثلاث مرات'], ['any', 1, 'acağını|eceğini|acağımı|eceğimi', '-(y)AcAğInI', '‎-(y)AcAğInI']] },
slips: [
  { who: 'ar', bad: 'O söyledi ki yorgun.', good: 'Yorgun olduğunu söyledi.', why: ['“Qāla innahu …” opens with the verb; Turkish ends with it.', '«قال إنه …» تبدأ بالفعل، والتركية تختم به.'] },
  { who: 'en', bad: 'Geleceğini söyledi. (he came already)', good: 'Geldiğini söyledi.', why: ['Do not follow English “would”; ask: was it future for him?', 'اسأل: هل كان الأمر مستقبلًا عند المتكلم؟'] },
  { who: 'all', bad: 'Geldiğini dedi.', good: 'Geldiğini söyledi. / “Geldim” dedi.', why: ['demek only with the exact words.', '‏demek مع الكلمات كما هي فقط.'] },
  { who: 'all', bad: 'Ali geldiğini duydum.', good: 'Ali’nin geldiğini duydum.', why: ['Another person takes -(n)In.', 'الشخص الآخر يأخذ ‎-(n)In.'] }
],
test: [
  ['mc', 'Omar: “Çok acıktım.” → Omar çok ___ söyledi.', ['acıktığını', 'acıktığımı', 'acıkmasını'], 0, 'I → he.', 'أنا ← هو.', { skill: 'form' }],
  ['mc', 'Öğrenciler: “Sınava gireceğiz.” → Öğrenciler sınava ___ söyledi.', ['gireceklerini', 'girdiklerini', 'girmelerini'], 0, 'we → they, future.', 'نحن ← هم، مستقبل.', { skill: 'time' }],
  ['mc', '___ yalan söylediğini anladım.', ['Onun', 'O', 'Onu'], 0, 'The doer takes “of”.', 'الفاعل يأخذ لاحقة الإضافة.', { skill: 'form' }],
  ['fill', 'Sana inandığım___ biliyorsun.', 'ı', 'object ending', 'inandığ-ım-ı.', 'inandığ-ım-ı.', { stem: 'inandığım', skill: 'form' }],
  ['do', 'Report it: Kız …', 'انقل الكلام: ‏Kız …', 'Kız: “Adımı unuttum.”', 'Kız adını unuttuğunu söyledi.|Kız, adını unuttuğunu söyledi.', 'my → her: adını.', 'ـي ← ـها: ‏adını.', { skill: 'form' }],
  ['do', 'Report it: Annem bana …', 'انقل الكلام: ‏Annem bana …', 'Annem: “Beni ara!”', 'Annem bana onu aramamı söyledi.|Annem onu aramamı söyledi.', 'A command: ara-ma-m-ı.', 'أمر: ‏ara-ma-m-ı.', { skill: 'time' }],
  ['tr', 'I heard that you had moved. (siz)', 'سمعت أنكم انتقلتم.', 'Taşındığınızı duydum.|Sizin taşındığınızı duydum.|Ben taşındığınızı duydum.', { skill: 'form' }],
  ['tr', 'He said that he would help us.', 'قال إنه سيساعدنا.', 'Bize yardım edeceğini söyledi.|O bize yardım edeceğini söyledi.', { skill: 'time' }],
  ['fix', 'Can evlendi duydum.', 'Can’ın evlendiğini duydum.', 'Can’ın evlen-diğ-i-ni.', '‏Can’ın evlen-diğ-i-ni.', { skill: 'form' }],
  ['fix', 'Yarın kar yağdığını söylediler.', 'Yarın kar yağacağını söylediler.', 'Tomorrow: -acağını.', 'غدًا: ‎-acağını.', { skill: 'time' }]
],
recall: [['He said that he was tired.', 'قال إنه متعب.', 'Yorgun olduğunu söyledi.'], ['She said that she would come tomorrow.', 'قالت إنها ستأتي غدًا.', 'Yarın geleceğini söyledi.'], ['I didn’t know that you were here. (sen)', 'لم أكن أعرف أنك هنا.', 'Senin burada olduğunu bilmiyordum.'], ['I heard that Ali had found a job.', 'سمعت أن علي وجد عملًا.', 'Ali’nin iş bulduğunu duydum.'], ['The doctor told me to rest.', 'طلب الطبيب مني أن أستريح.', 'Doktor dinlenmemi söyledi.'], ['according to legend', 'تقول الرواية', 'rivayete göre'], ['an old proverb', 'مثل قديم', 'eski bir atasözü']],
skills: { form: ['the form and the person', 'الصيغة والشخص'], time: ['fact, plan or command', 'خبر أم خطة أم أمر'] }
});
