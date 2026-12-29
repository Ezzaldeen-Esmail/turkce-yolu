/* B1 · 3B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b1-3b', {
tag: 'b1-gerek', min: 110, sittings: 3,
can: [['Say what you need to do today', 'أن تقول ما يلزمك فعله اليوم'], ['Say “you don’t have to” and “you must not”', 'أن تقول «لست مضطرًا» و«يجب ألا»'], ['Tell what you were forced to do', 'أن تحكي ما اضطررت إلى فعله'], ['Choose the right strength: should, need to, have to', 'أن تختار القوة المناسبة: ينبغي، يلزم، مضطر']],
warm: [
  ['b1-mali', ['mc', 'Çok yorgunsun, ___.', ['dinlenmelisin', 'dinlenmeli', 'dinlenmemelisin'], 0, 'Advice to you.', 'نصيحة لك.', { no: { 'dinlenmeli': ['The person is missing.', 'ينقص الشخص.'], 'dinlenmemelisin': ['Tired, and no rest?', 'متعب وبلا راحة؟'] } }]],
  ['b1-mak-ma', ['fill', 'Senin gel___ beni çok sevindirdi.', 'men', 'your coming', 'gel-me-n.', 'gel-me-n.', { stem: 'gel' }]],
  ['a1-loc', ['tr', 'at the bank', 'في البنك', 'bankada']]
],
intro: {
  title: 'Gelmek zorunda değilsin', en: 'You don’t have to come', ar: 'لست مضطرًا للمجيء',
  scene: ['Kerem has free tickets for Saturday, but everybody seems to be busy.', 'لدى كرم تذاكر مجانية ليوم السبت لكن يبدو أن الجميع مشغولون.'],
  lines: [
    ['Kerem', 'Cumartesi tiyatro var, geliyorsunuz, değil mi?', 'There’s theatre on Saturday, you’re coming, aren’t you?', 'يوم السبت مسرح، ستأتون أليس كذلك؟'],
    ['Mei', 'Çok isterim ama rapor yazmam lazım.', 'I’d love to, but I need to write a report.', 'أود ذلك كثيرًا لكن يلزمني أن أكتب تقريرًا.'],
    ['Emre', 'Bir arkadaşım taşınıyor, ona yardım etmem gerekiyor.', 'A friend of mine is moving; I need to help him.', 'أحد أصدقائي ينتقل، يلزمني أن أساعده.'],
    ['Kerem', 'Tamam, gelmek zorunda değilsiniz. Ama biletler bedava!', 'All right, you don’t have to come. But the tickets are free!', 'حسنًا، لستم مضطرين للمجيء. لكن التذاكر مجانية!'],
    ['Mei', 'Bedava mı? Raporu bu gece bitirmem gerek!', 'Free? I need to finish the report tonight!', 'مجانية؟ يلزمني أن أنهي التقرير الليلة!'],
    ['Emre', 'Arkadaşım pazar günü taşınmak zorunda kalacak!', 'My friend will have to move on Sunday!', 'سيضطر صديقي إلى الانتقال يوم الأحد!']
  ],
  notice: [
    ['mc', 'yazmam lazım, etmem gerekiyor: who needs to do it?', [['the speaker: -m', 'المتكلم: ‎-m'], ['everybody', 'الجميع'], ['Kerem', 'كرم']], 0, 'yaz-ma-m: “my writing” is necessary.', '‏yaz-ma-m: «كتابتي» لازمة.', { plain: true, pr: '‏yazmam lazım, etmem gerekiyor: من عليه أن يفعل؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Mei neden fikrini değiştirdi?', ['Biletler bedava.', 'Raporu bitti.', 'Kerem kızdı.'], 0, '“Bedava mı?”', '«Bedava mı?»']
  ]
},
rules: [
  { h: ['In general: -mAk lazım / gerek', 'عمومًا: ‎-mAk lazım / gerek'],
    p: [['Nobody in particular: Erken kalkmak lazım, one needs to get up early. lazım and gerek mean the same; lazım is a little more spoken.', 'بلا شخص محدد: ‏Erken kalkmak lazım‎ يلزم الاستيقاظ باكرًا. ‏lazım و gerek بالمعنى نفسه، و lazım أكثر شيوعًا في الكلام.']],
    check: [['mc', 'A general rule: Sınıfta sessiz ___ lazım.', ['olmak', 'olmam', 'olur'], 0, 'Nobody in particular: -mak.', 'بلا شخص محدد: ‎-mak.', { pr: 'قاعدة عامة: ‏Sınıfta sessiz ___ lazım.', skill: 'need', no: { 'olmam': ['That is only about me.', 'هذه عني فقط.'], 'olur': ['lazım needs a noun form.', '‏lazım تحتاج صيغة اسمية.'] } }]] },
  { h: ['I need to: -mAm lazım', 'يلزمني: ‎-mAm lazım'],
    p: [['For a person use -ma + possessive, as in 2A: gitmem lazım, gitmen, gitmesi, gitmemiz, gitmeniz, gitmeleri lazım. gerekiyor works the same way: gitmem gerekiyor.', 'لشخص محدد استخدم ‎-ma + الملكية كما في 2A: ‏gitmem lazım, gitmen, gitmesi, gitmemiz, gitmeniz, gitmeleri lazım.‎ و gerekiyor بالطريقة نفسها: ‏gitmem gerekiyor.']],
    parts: [[[['git', 's', 'go', 'يذهب'], ['me', 'n', 'going', 'الذهاب'], ['m', 'o', 'my', 'ـي']], 'my going (is necessary)', 'ذهابي (لازم)']],
    table: { head: ['Who', '… lazım / gerekiyor'], rows: [['ben', 'gitmem'], ['sen', 'gitmen'], ['o', 'gitmesi'], ['biz', 'gitmemiz'], ['siz', 'gitmeniz'], ['onlar', 'gitmeleri']] },
    check: [['mc', 'Selin hasta, doktora ___ lazım.', ['gitmesi', 'gitmem', 'gidiyor'], 0, 'her going: gitme-si.', 'ذهابها: ‏gitme-si.', { skill: 'need', no: { 'gitmem': ['Who is ill: Selin or I?', 'من المريض: سيلين أم أنا؟'], 'gidiyor': ['lazım needs a noun form: gitme-si.', '‏lazım تحتاج صيغة اسمية: ‏gitme-si.'] } }]] },
  { h: ['Yesterday and tomorrow', 'أمس وغدًا'],
    p: [['gerekmek is a verb: gitmem gerekti (yesterday), gitmem gerekecek (tomorrow). lazım is not: gitmem lazımdı.', '‏gerekmek فعل: ‏gitmem gerekti (أمس)، ‏gitmem gerekecek (غدًا). أما lazım فلا: ‏gitmem lazımdı.']],
    check: [['mc', 'Dün erken kalkmam ___.', ['gerekti', 'gerekecek', 'lazım'], 0, 'Yesterday: gerekti.', 'أمس: ‏gerekti.', { skill: 'need', no: { 'gerekecek': ['That is tomorrow.', 'هذه للغد.'], 'lazım': ['For yesterday: lazımdı.', 'للأمس: ‏lazımdı.'] } }]] },
  { h: ['Don’t need to, or must not?', 'لا يلزم أم يجب ألا؟'],
    p: [['Look where “not” stands. Gelmen gerekmiyor / gelmene gerek yok: you needn’t come. Gelmemen gerekiyor: you must NOT come. A small difference with big results.', 'انظر أين يقع النفي. ‏Gelmen gerekmiyor / gelmene gerek yok: لا يلزم أن تأتي. ‏Gelmemen gerekiyor: يجب ألا تأتي. فرق صغير ونتائج كبيرة.']],
    pair: [['Yemene gerek yok.', 'You don’t need to eat it.', 'لا داعي لأن تأكله.'], ['Yememen gerekiyor.', 'You must not eat it.', 'يجب ألا تأكله.']],
    check: [['mc', 'The doctor before an operation: “Gece hiçbir şey ___.” It is forbidden.', ['yememeniz gerekiyor', 'yemenize gerek yok', 'yemeniz lazım'], 0, 'must not: ye-me-me-niz.', 'يجب ألا: ‏ye-me-me-niz.', { pr: 'الطبيب قبل عملية: ‏“Gece hiçbir şey ___.”‎ وهو ممنوع.', skill: 'not', no: { 'yemenize gerek yok': ['That only says it is not necessary.', 'هذه تعني فقط أنه غير لازم.'], 'yemeniz lazım': ['That tells the patient to eat!', 'هذه تطلب من المريض أن يأكل!'] } }]] },
  { h: ['Have to: -mAk zorunda', 'مضطر: ‎-mAk zorunda'],
    p: [['A rule or the situation leaves no choice: Çalışmak zorundayım. zorundasın, zorunda, zorundayız … Not: zorunda değilim, I don’t have to.', 'قاعدة أو ظرف لا يترك خيارًا: ‏Çalışmak zorundayım. zorundasın, zorunda, zorundayız …‎ والنفي: ‏zorunda değilim لست مضطرًا.'], ['zorunda kaldım: I was forced to. Son otobüs gitti, yürümek zorunda kaldık. The same with -mAyA mecbur: Gitmeye mecburum.', '‏zorunda kaldım: اضطررت. ‏Son otobüs gitti, yürümek zorunda kaldık.‎ وبالمعنى نفسه ‎-mAyA mecbur: ‏Gitmeye mecburum.']],
    check: [['b1-zorunda', ['mc', 'Asansör bozuktu, merdivenle çıkmak ___.', ['zorunda kaldık', 'zorunda değiliz', 'zorundasın'], 0, 'We were forced to.', 'اضطررنا.', { skill: 'have', no: { 'zorunda değiliz': ['With a broken lift?', 'والمصعد معطل؟'], 'zorundasın': ['The story is about us, and past.', 'القصة عنا وفي الماضي.'] } }]]] }
],
graded: [
  { h: ['1. Need to', '1. يلزم'], ex: [['Bugün bankaya gitmem lazım.', 'I need to go to the bank today.', 'يلزمني الذهاب إلى البنك اليوم.'], ['Bu formu doldurmanız gerekiyor.', 'You need to fill in this form.', 'يلزمكم ملء هذه الاستمارة.'], ['Bazen durup dinlenmek lazım.', 'Sometimes one needs to stop and rest.', 'يلزم أحيانًا أن نتوقف ونستريح.']] },
  { h: ['2. Needn’t, don’t have to', '2. لا داعي، لست مضطرًا'], ex: [['Acele etmene gerek yok.', 'You don’t need to hurry.', 'لا داعي لأن تستعجل.'], ['Her şeyi bilmek zorunda değilsin.', 'You don’t have to know everything.', 'لست مضطرًا لمعرفة كل شيء.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Ne yapmam lazım?', 'What do I need to do?', 'ماذا يلزمني أن أفعل؟'], ['Bugün bitirmek zorunda mıyız?', 'Do we have to finish today?', 'هل نحن مضطرون للانتهاء اليوم؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Neden dün gelmedin?', 'Why didn’t you come yesterday?', 'لماذا لم تأتِ أمس؟'], ['— Çalışmak zorunda kaldım.', 'I had to work.', 'اضطررت إلى العمل.'], ['— Haber vermen lazımdı.', 'You needed to let me know.', 'كان يلزم أن تخبرني.'], ['— Haklısın, özür dilerim.', 'You’re right, I’m sorry.', 'معك حق، آسف.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Pasaportumu yenilemem gerekiyor ama randevu bulamıyorum.', 'I need to renew my passport, but I can’t find an appointment.', 'يلزمني تجديد جواز سفري لكنني لا أجد موعدًا.'], ['Yanlış otobüse bindik, bu yüzden iki kilometre yürümek zorunda kaldık.', 'We got on the wrong bus, so we had to walk two kilometres.', 'ركبنا الحافلة الخطأ لذلك اضطررنا إلى المشي كيلومترين.']] }
],
later: ['Uzun yaşamak için gülmek lazım. (To live long, one needs to laugh.) -mAk için, “in order to”, comes in the next unit.', '‏Uzun yaşamak için gülmek lazım.‎ (كي نعيش طويلًا يلزم أن نضحك.) ‎-mAk için «كي» تأتي في الوحدة التالية.', [['yaşa', 's', 'live', 'يعيش'], ['mak', 'n', 'to', 'أن'], [' için', 'n', 'in order', 'كي']]],
coreNote: ['Words for a long and good life.', 'كلمات لحياة طويلة وجيدة.'],
core: [
  { h: ['Life', 'الحياة'], w: [['ortalama', [['ortalaması', 'its average', 'متوسطه']], [['ortalama ömür', 'average life span', 'متوسط العمر']]], ['keyif', [['keyfim yerinde', 'I’m in good spirits', 'مزاجي جيد']], [['keyif almak', 'to enjoy', 'الاستمتاع']]], ['dönem', [['o dönemde', 'in that period', 'في تلك الفترة']], [['zor bir dönem', 'a hard period', 'فترة صعبة']]], ['biçim', [['biçimi', 'its form', 'شكله']], [['yaşam biçimi', 'way of life', 'أسلوب الحياة']]], ['sıkıntı', [['sıkıntılar', 'troubles', 'المتاعب']], [['sıkıntı çekmek', 'to have a hard time', 'المعاناة']]], ['uzman', [['uzmanlar', 'experts', 'الخبراء']], [['uzmana sormak', 'to ask an expert', 'سؤال خبير']]]] },
  { h: ['Describing', 'الوصف'], w: [['dinç', [['dinçti', 'he was vigorous', 'كان نشيطًا']], [['dinç kalmak', 'to stay fit', 'البقاء نشيطًا']]], ['şaşırtıcı', [['şaşırtıcıydı', 'it was surprising', 'كان مفاجئًا']], [['şaşırtıcı bir sonuç', 'a surprising result', 'نتيجة مفاجئة']]], ['kuşkusuz', [['kuşkusuz doğru', 'undoubtedly true', 'صحيح بلا شك']], [['kuşkusuz en iyisi', 'undoubtedly the best', 'الأفضل بلا شك']]]] },
  { h: ['Actions', 'أفعال'], w: [['gerçekleşmek', [['gerçekleşti', 'it came true', 'تحقق']], [['hayali gerçekleşmek', 'for a dream to come true', 'تحقق الحلم']]], ['yitirmek', [['yitirdik', 'we lost', 'فقدنا']], [['umudunu yitirmek', 'to lose hope', 'فقدان الأمل']]], ['odaklanmak', [['odaklanamıyorum', 'I can’t focus', 'لا أستطيع التركيز']], [['işe odaklanmak', 'to focus on work', 'التركيز على العمل']]]] }
],
extra: [['lazım, gerek', 'necessary', 'لازم'], ['gerekmek', 'to be necessary', 'يلزم'], ['mecbur (-mAyA)', 'obliged to', 'مجبر على'], ['zorunda kalmak', 'to be forced to', 'يضطر'], ['bedava', 'free of charge', 'مجاني'], ['haber vermek', 'to let know', 'يخبر'], ['ömür', 'life span', 'عمر'], ['yalnız kalmak', 'to be left alone', 'يبقى وحيدًا']],
sets: [
  { h: ['Life and time', 'الحياة والوقت'], from: 'genetik', to: 'kuşkusuz', tip: ['Take ten today. Use them about someone old whom you admire.', 'خذ عشرًا اليوم. استخدمها عن شخص مسن يعجبك.'] },
  { h: ['People and actions', 'الناس والأفعال'], from: 'uzman', to: 'izne çıkmak', tip: ['For the second sitting. Say what each person has to do.', 'للجلسة الثانية. قل ما على كل شخص أن يفعله.'] }
],
guided: [
  ['match', [['gitmem lazım', 'I need to go · يلزمني الذهاب'], ['gitmene gerek yok', 'you needn’t go · لا داعي لذهابك'], ['gitmemen lazım', 'you must not go · يجب ألا تذهب'], ['gitmek zorundayım', 'I have to go · أنا مضطر للذهاب'], ['gitmek zorunda kaldım', 'I was forced to go · اضطررت للذهاب']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['mc', 'Sınavım var, bu akşam ders ___ lazım.', ['çalışmam', 'çalışır', 'çalışman'], 0, 'My exam: çalışma-m.', 'امتحاني: ‏çalışma-m.', { skill: 'need', hint: ['Whose exam is it?', 'امتحان من؟'], see: ['Gitmem lazım.', 'I need to go.', 'يلزمني الذهاب.'], no: { 'çalışır': ['lazım needs a noun form.', '‏lazım تحتاج صيغة اسمية.'], 'çalışman': ['The exam is mine.', 'الامتحان لي.'] } }],
  ['fill', 'Senin biraz dinlen___ gerekiyor.', 'men', 'that you …', 'dinlen-me-n.', 'dinlen-me-n.', { stem: 'dinlen', skill: 'need', hint: ['The noun form first, then the ending for sen.', 'الصيغة الاسمية أولًا ثم لاحقة sen.'] }],
  ['mc', 'Kapı açık, zil çalmana ___.', ['gerek yok', 'lazım', 'zorunda'], 0, 'Open door: no need.', 'الباب مفتوح: لا داعي.', { skill: 'not', hint: ['The door is open already.', 'الباب مفتوح أصلًا.'], no: { 'lazım': ['With an open door?', 'والباب مفتوح؟'], 'zorunda': ['zorunda needs -mak.', '‏zorunda تحتاج ‎-mak.'] } }],
  ['b1-zorunda', ['fill', 'Yarın saat beşte kalkmak zorunda___. (ben)', 'yım', 'ending, ben', 'zorunda + y + ım.', '‏zorunda + y + ım.', { stem: 'zorunda', skill: 'have', hint: ['The word ends in a vowel, like evde.', 'تنتهي الكلمة بحركة مثل evde.'] }]],
  ['order', 'Bugün işe erken gitmem gerekiyor.', 'I need to go to work early today.', 'يلزمني الذهاب إلى العمل مبكرًا اليوم.', { hint: ['When, where to, early, my going, is necessary.', 'متى، إلى أين، باكرًا، ذهابي، لازم.'] }],
  ['b1-zorunda', ['mc', 'Avukatlar kanunu bilmeye ___.', ['mecbur', 'zorunda', 'gerek'], 0, '-mAyA goes with mecbur.', '‎-mAyA مع mecbur.', { skill: 'have', hint: ['Which one wants bilmeye?', 'أيها تطلب bilmeye؟'], no: { 'zorunda': ['zorunda wants bilmek.', '‏zorunda تطلب bilmek.'], 'gerek': ['gerek wants bilmeleri or bilmek.', '‏gerek تطلب bilmeleri أو bilmek.'] } }]],
  ['mc', 'Bu bir sır! Kimseye ___ lazım.', ['söylememen', 'söylemen', 'söylemene'], 0, 'must not: söyle-me-me-n.', 'يجب ألا: ‏söyle-me-me-n.', { skill: 'not', hint: ['A secret!', 'سر!'], no: { 'söylemen': ['Then it is no longer a secret.', 'عندها لن يبقى سرًا.'], 'söylemene': ['That goes with gerek yok.', 'هذه مع gerek yok.'] } }]
],
practice: [
  ['do', 'Say it about yourself with lazım', 'قلها عن نفسك بـ lazım', 'eve gitmek', 'Eve gitmem lazım.|Benim eve gitmem lazım.|Eve gitmem gerek.', 'git-me-m.', 'git-me-m.', { skill: 'need' }],
  ['do', 'Say that it isn’t necessary (sen)', 'قل إنه غير لازم', 'beklemek', 'Beklemene gerek yok.|Beklemen gerekmiyor.|Senin beklemene gerek yok.|Beklemek zorunda değilsin.', 'bekle-me-n-e gerek yok.', 'bekle-me-n-e gerek yok.', { skill: 'not' }],
  ['fill', 'Bizim daha dikkatli ol___ lazım.', 'mamız', 'that we …', 'ol-ma-mız.', 'ol-ma-mız.', { stem: 'ol', skill: 'need' }],
  ['fill', 'Dün hastaneye gitmem gerek___.', 'ti', 'past', 'k is hard: -ti.', '‏k مهموس: ‎-ti.', { stem: 'gerek', skill: 'need' }],
  ['b1-zorunda', ['do', 'Say that you were forced to (biz)', 'قل إنكم اضطررتم', 'taksiye binmek', 'Taksiye binmek zorunda kaldık.|Biz taksiye binmek zorunda kaldık.', '-mek zorunda kaldık.', '‎-mek zorunda kaldık.', { skill: 'have' }]],
  ['tr', 'What do I need to do?', 'ماذا يلزمني أن أفعل؟', 'Ne yapmam lazım?|Ne yapmam gerekiyor?|Ne yapmam gerek?|Benim ne yapmam lazım?', { skill: 'need' }],
  ['tr', 'You don’t need to hurry. (siz)', 'لا داعي لأن تستعجلوا.', 'Acele etmenize gerek yok.|Acele etmeniz gerekmiyor.|Acele etmek zorunda değilsiniz.', { skill: 'not' }],
  ['b1-zorunda', ['tr', 'I had to walk.', 'اضطررت إلى المشي.', 'Yürümek zorunda kaldım.|Ben yürümek zorunda kaldım.', { skill: 'have' }]],
  ['fix', 'Ben gitmek lazım.', 'Gitmem lazım.|Benim gitmem lazım.', 'For a person: gitmem.', 'لشخص محدد: ‏gitmem.', { skill: 'need' }],
  ['b1-zorunda', ['fix', 'Çalışmaya zorundayım.', 'Çalışmak zorundayım.|Çalışmaya mecburum.', 'zorunda wants -mak; mecbur wants -maya.', '‏zorunda تطلب ‎-mak و mecbur تطلب ‎-maya.', { skill: 'have' }]],
  ['build', 'siz / fotoğraf / getir- / gerek- (şimdiki zaman)', 'Fotoğraf getirmeniz gerekiyor.|Sizin fotoğraf getirmeniz gerekiyor.|Bir fotoğraf getirmeniz gerekiyor.', 'A clerk tells a visitor what is needed.', 'موظف يخبر زائرًا بما يلزم.', { skill: 'need' }]
],
dictation: [['Bugün bankaya gitmem lazım.', 'I need to go to the bank today.', 'يلزمني الذهاب إلى البنك اليوم.'], ['Acele etmene gerek yok.', 'You don’t need to hurry.', 'لا داعي لأن تستعجل.'], ['Yürümek zorunda kaldık.', 'We had to walk.', 'اضطررنا إلى المشي.']],
readMore: [
  ['mc', 'What do the old people and the doctor agree on?', [['Keep moving and don’t be alone', 'تحرك ولا تبقَ وحيدًا'], ['Buy organic food', 'اشترِ طعامًا عضويًا'], ['Good genes are everything', 'الجينات الجيدة كل شيء']], 0, '“Durmamak lazım” and “yalnız kalmamanız gerekiyor”.', '‏“Durmamak lazım” و “yalnız kalmamanız gerekiyor”.', { plain: true, pr: 'علامَ يتفق المسنون والطبيب؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', '“Ben vermek zorundayım, sen de almak zorundasın.” Fatma Nine is …', [['joking warmly', 'تمزح بدفء'], ['angry', 'غاضبة'], ['quoting a law', 'تقتبس قانونًا']], 0, '“Güldü”: hospitality leaves no choice!', '‏“Güldü”: الكرم لا يترك خيارًا!', { plain: true, pr: '\u200e“Ben vermek zorundayım, sen de almak zorundasın.”\u200e الجدة فاطمة …', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Write three rules for a long life from the village, with lazım or gerekiyor, and one thing you don’t have to do.', 'أغلق النص واكتب ثلاث قواعد لعمر طويل من القرية مع lazım أو gerekiyor وشيئًا لست مضطرًا إليه.'], model: 'Uzun bir hayat istiyor muyuz? Durmamak lazım. Az yememiz ve hareket etmemiz gerekiyor. Yalnız kalmamamız lazım. Ama pahalı şeyler almak zorunda değiliz.' },
mission: { title: ['My week: must, needn’t, had to', 'أسبوعي: يلزم، لا داعي، اضطررت'], task: ['Tell a friend about your week: what you need to do, what you luckily don’t have to do, and what you were forced to do last week. Aloud first, then write.', 'أخبر صديقًا عن أسبوعك: ما يلزمك وما لست مضطرًا إليه لحسن الحظ وما اضطررت إليه الأسبوع الماضي. بصوت عالٍ ثم كتابةً.'],
  steps: [['Two things with -mAm lazım / gerekiyor', 'شيئان مع ‎-mAm lazım / gerekiyor'], ['One thing you don’t have to do', 'شيء لست مضطرًا إليه'], ['One you were forced to do: zorunda kaldım', 'شيء اضطررت إليه: ‏zorunda kaldım'], ['One thing somebody else needs to do', 'شيء يلزم غيرك'], ['How you feel about it', 'شعورك تجاه ذلك']],
  model: 'Bu hafta çok yoğun. Salı günü sunum yapmam gerekiyor, perşembe de oturma iznimi uzatmam lazım. Neyse ki cumartesi çalışmak zorunda değilim! Geçen hafta kombi bozuldu, üç gün soğuk suyla yıkanmak zorunda kaldım. Ev sahibinin bunu daha hızlı çözmesi lazımdı. Hafta sonu hiçbir şey yapmama gerek yok. Sadece uyumam lazım!' },
aloud: ['Gitmem lazım.', 'Acele etmene gerek yok.', 'Gelmek zorunda değilsin.', 'Yürümek zorunda kaldık.'],
auto: { min: 45, need: [['any', 2, 'lazım|lazımdı|gerekiyor|gerek|gerekti|gerekecek', 'lazım, gerekiyor twice', 'lazım, gerekiyor مرتين'], ['any', 1, 'zorunda|zorundayım|zorundayız|mecbur|mecburum', 'zorunda', 'zorunda']] },
slips: [
  { who: 'ar', bad: 'Lazım ben gitmek.', good: 'Gitmem lazım.', why: ['Arabic “lāzim” comes first; in Turkish lazım comes last.', '«لازم» تسبق في العربية، وفي التركية تأتي lazım في النهاية.'] },
  { who: 'en', bad: 'Gelmemen gerekiyor. (you mean: you needn’t)', good: 'Gelmene gerek yok.', why: ['“Must not” and “don’t have to” are two different things.', '«يجب ألا» و«لست مضطرًا» شيئان مختلفان.'] },
  { who: 'all', bad: 'gitmek zorundam', good: 'gitmek zorundayım', why: ['Like evdeyim: y between the vowels.', 'مثل evdeyim: ‏y بين الحركتين.'] },
  { who: 'all', bad: 'gitmek mecburum', good: 'gitmeye mecburum', why: ['mecbur takes -(y)A.', '‏mecbur تأخذ ‎-(y)A.'] }
],
test: [
  ['mc', 'Çocukların erken ___ lazım, yarın okul var.', ['yatması', 'yatmam', 'yatmak'], 0, 'the children’s going to bed.', 'نوم الأطفال.', { skill: 'need' }],
  ['mc', 'Bu tablet acı, çiğneme! ___ gerekiyor.', ['Çiğnememen', 'Çiğnemen', 'Çiğnemene'], 0, 'must not.', 'يجب ألا.', { skill: 'not' }],
  ['b1-zorunda', ['mc', 'Bugün tatil, okula gitmek ___.', ['zorunda değiliz', 'zorundayız', 'zorunda kaldık'], 0, 'Holiday: we don’t have to.', 'عطلة: لسنا مضطرين.', { skill: 'have' }]],
  ['fill', 'Bizim bu akşam misafir için yemek yap___ gerekiyor.', 'mamız', 'that we …', 'yap-ma-mız.', 'yap-ma-mız.', { stem: 'yap', skill: 'need' }],
  ['do', 'Say that it isn’t necessary (siz)', 'قل إنه غير لازم (siz)', 'korkmak', 'Korkmanıza gerek yok.|Sizin korkmanıza gerek yok.|Korkmanız gerekmiyor.', 'kork-ma-nız-a gerek yok.', 'kork-ma-nız-a gerek yok.', { skill: 'not' }],
  ['b1-zorunda', ['do', 'Say that you were forced to (ben)', 'قل إنك اضطررت', 'evi satmak', 'Evi satmak zorunda kaldım.|Ben evi satmak zorunda kaldım.', '-mak zorunda kaldım.', '‎-mak zorunda kaldım.', { skill: 'have' }]],
  ['tr', 'I need to buy milk.', 'يلزمني شراء الحليب.', 'Süt almam lazım.|Süt almam gerekiyor.|Süt almam gerek.|Benim süt almam lazım.', { skill: 'need' }],
  ['b1-zorunda', ['tr', 'Do I have to come?', 'هل أنا مضطر للمجيء؟', 'Gelmek zorunda mıyım?|Gelmem gerekiyor mu?|Gelmem lazım mı?|Gelmem şart mı?', { skill: 'have' }]],
  ['fix', 'Biz beklemek gerekiyor.', 'Bizim beklememiz gerekiyor.|Beklememiz gerekiyor.', 'bizim … -memiz.', '‏bizim … ‎-memiz.', { skill: 'need' }],
  ['b1-zorunda', ['fix', 'Kurallara uymaya zorundasınız.', 'Kurallara uymak zorundasınız.|Kurallara uymaya mecbursunuz.', 'zorunda wants -mak.', '‏zorunda تطلب ‎-mak.', { skill: 'have' }]]
],
recall: [['I need to go.', 'يلزمني الذهاب.', 'Gitmem lazım.'], ['You need to fill in this form. (siz)', 'يلزمكم ملء هذه الاستمارة.', 'Bu formu doldurmanız gerekiyor.'], ['You don’t need to hurry. (sen)', 'لا داعي لأن تستعجل.', 'Acele etmene gerek yok.'], ['You don’t have to come. (sen)', 'لست مضطرًا للمجيء.', 'Gelmek zorunda değilsin.'], ['I had to work.', 'اضطررت إلى العمل.', 'Çalışmak zorunda kaldım.'], ['You must not eat it. (sen)', 'يجب ألا تأكله.', 'Yememen gerekiyor.'], ['What do I need to do?', 'ماذا يلزمني أن أفعل؟', 'Ne yapmam lazım?']],
skills: { need: ['need to', 'يلزم'], not: ['needn’t or must not', 'لا داعي أم يجب ألا'], have: ['have to, had to', 'مضطر، اضطر'] }
});
