/* A2 · 6A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a2-6a', {
tag: 'a2-abil', min: 110, sittings: 3,
can: [['Say what you can and can’t do', 'أن تقول ما تستطيعه وما لا تستطيعه'], ['Say that you managed or couldn’t', 'أن تقول إنك تمكنت أو لم تتمكن'], ['Read a job advertisement', 'أن تقرأ إعلان وظيفة'], ['Answer simple interview questions', 'أن تجيب عن أسئلة مقابلة بسيطة']],
warm: [
  ['a2-ar', ['mc', 'Ben araba ___. (olumsuz)', ['kullanmam', 'kullanmazım', 'kullanmaz'], 0, 'ben: -mam.', '‏ben: ‎-mam.', { no: { 'kullanmaz': ['That is “he”.', 'هذه «هو».'] } }]],
  ['a2-rica', ['tr', 'Would you help me? (siz)', 'هل تساعدونني؟', 'Bana yardım eder misiniz?|Yardım eder misiniz?']],
  ['a2-dir', ['mc', 'Mei gelmedi. Herhâlde işi var___.', ['dır', 'mış', 'dı'], 0, 'A guess: vardır.', 'تخمين: ‏vardır.']]
],
intro: {
  title: 'Kim ne yapabilir?', en: 'Who can do what?', ar: 'من يستطيع ماذا؟',
  scene: ['The course is planning a farewell party. Everybody must help.', 'تخطط الدورة لحفلة وداع وعلى الجميع أن يساعد.'],
  lines: [
    ['Lina', 'Arkadaşlar, kim müzik yapabilir?', 'Guys, who can make music?', 'يا أصدقاء، من يستطيع أن يعزف؟'],
    ['Emre', 'Ben gitar çalabilirim ama şarkı söyleyemem.', 'I can play the guitar, but I can’t sing.', 'أستطيع العزف على الغيتار لكنني لا أستطيع الغناء.'],
    ['Olga', 'Ben söyleyebilirim! Sen çalarsın, ben söylerim.', 'I can! You play, I’ll sing.', 'أنا أستطيع! أنت تعزف وأنا أغني.'],
    ['Lina', 'Harika. Omar, pasta yapabilir misin?', 'Great. Omar, can you make a cake?', 'رائع. عمر، هل تستطيع إعداد كعكة؟'],
    ['Omar', 'Geçen sefer yapamadım, çok kötü oldu!', 'Last time I couldn’t, it turned out awful!', 'لم أستطع في المرة الماضية، كانت سيئة جدًا!'],
    ['Lina', 'O zaman sen balonları şişirebilirsin.', 'Then you can blow up the balloons.', 'إذن تستطيع أنت نفخ البالونات.']
  ],
  notice: [
    ['mc', 'söyleyebilirim / söyleyemem. How do they differ?', [['can / can’t', 'أستطيع / لا أستطيع'], ['now / later', 'الآن / لاحقًا'], ['I / you', 'أنا / أنت']], 0, 'In the negative the piece bil disappears.', 'في النفي يختفي الجزء bil.', { plain: true, pr: '‏söyleyebilirim / söyleyemem.‎ ما الفرق؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Omar partide ne yapacak?', ['Balonları şişirecek.', 'Pasta yapacak.', 'Şarkı söyleyecek.'], 0, '“Sen balonları şişirebilirsin.”', '«Sen balonları şişirebilirsin.»']
  ]
},
rules: [
  { h: ['Can: -(y)Abil', 'يستطيع: ‎-(y)Abil'],
    p: [['Verb + -abil / -ebil + the aorist: yap-abil-ir-im, I can do it; gel-ebil-ir-im, I can come. After a vowel y: oku-yabilirim.', 'الفعل + ‎-abil / -ebil + ‎-ir: ‏yap-abil-ir-im أستطيع أن أفعل؛ ‏gel-ebil-ir-im أستطيع المجيء. وبعد حركة y: ‏oku-yabilirim.'], ['With -iyor it is about these days, very common for languages: Üç dil konuşabiliyorum.', 'مع ‎-iyor عن هذه الأيام وشائعة مع اللغات: ‏Üç dil konuşabiliyorum.']],
    parts: [[[['yüz', 's', 'swim', 'يسبح'], ['ebil', 't', 'can', 'يستطيع'], ['ir', 't', 'in general', 'عمومًا'], ['im', 'e', 'I', 'أنا']], 'I can swim', 'أستطيع السباحة']],
    build: { ends: ['abilir', 'ebilir', 'yabilir', 'yebilir'], words: [['yap', 'abilir'], ['gel', 'ebilir'], ['oku', 'yabilir'], ['bekle', 'yebilir'], ['çöz', 'ebilir'], ['çal', 'abilir'], ['taşı', 'yabilir']] },
    check: [['suf', 'Selin bu soruyu çöz___.', 'ebilir', ['ebilir', 'abilir', 'yebilir', 'emez'], 'çöz: ö, so -ebilir.', 'çöz: حركة ö إذن ‎-ebilir.', { stem: 'çöz', skill: 'can', no: { 'emez': ['That says she can’t. Possible, but we are looking for “can”.', 'هذه تعني أنها لا تستطيع. ممكنة لكننا نريد «تستطيع».'] }, hint: ['Say that she CAN.', 'قل إنها تستطيع.'] }]] },
  { h: ['Can’t: -(y)AmA, no bil', 'لا يستطيع: ‎-(y)AmA بدون bil'],
    p: [['The negative is short: yap-ama-m, I can’t do it; gel-eme-m, I can’t come. gelemezsin, gelemez, gelemeyiz, gelemezsiniz, gelemezler: the same endings as içmem, içmezsin …', 'النفي قصير: ‏yap-ama-m لا أستطيع؛ ‏gel-eme-m لا أستطيع المجيء. ‏gelemezsin, gelemez, gelemeyiz, gelemezsiniz, gelemezler: نفس لواحق içmem, içmezsin …'], ['At this moment: gelemiyorum, uyuyamıyorum.', 'في هذه اللحظة: ‏gelemiyorum, uyuyamıyorum.']],
    pair: [['Gelmem.', 'I don’t come. I won’t.', 'لا آتي. لا أريد.'], ['Gelemem.', 'I can’t come. (I’m working)', 'لا أستطيع المجيء. (أعمل)']],
    check: [['mc', 'The box is too heavy: Bu kutuyu ___.', ['taşıyamam', 'taşıyabilmem', 'taşımam'], 0, 'can’t: -yamam.', 'لا أستطيع: ‎-yamam.', { pr: 'الصندوق ثقيل جدًا: ‏Bu kutuyu ___.', skill: 'cant', no: { 'taşıyabilmem': ['bil disappears in the negative.', 'يختفي bil في النفي.'], 'taşımam': ['That sounds as if you did not want to.', 'تبدو كأنك لا تريد.'] } }]] },
  { h: ['Can you?', 'هل تستطيع؟'],
    p: [['Araba kullanabilir misin? Can you drive? Kaç dil konuşabiliyorsunuz? With a request it is a little more formal than açar mısınız: Kapıyı açabilir misiniz?', '‏Araba kullanabilir misin?‎ هل تستطيع القيادة؟ ‏Kaç dil konuşabiliyorsunuz?‎ وفي الطلب أكثر رسمية قليلًا من açar mısınız: ‏Kapıyı açabilir misiniz?']],
    check: [['mc', 'In an interview: Hafta sonu ___?', ['çalışabilir misiniz', 'çalışabilirsiniz mi', 'çalışır mı'], 0, 'The person goes on mi.', 'الشخص على mi.', { pr: 'في مقابلة عمل: ‏Hafta sonu ___?', skill: 'ask', no: { 'çalışabilirsiniz mi': ['Like bekler misiniz: the person moves.', 'مثل bekler misiniz: ينتقل الشخص.'], 'çalışır mı': ['That asks about him.', 'هذه تسأل عن «هو».'] } }]] },
  { h: ['Could, couldn’t, will be able to', 'استطاع، لم يستطع، سيستطيع'],
    p: [['Past: bulabildim, I managed to find it; bulamadım, I couldn’t find it. Future: gelebileceğim, I’ll be able to come; gelemeyeceğim, I won’t be able to come.', 'الماضي: ‏bulabildim تمكنت من إيجاده؛ ‏bulamadım لم أستطع إيجاده. المستقبل: ‏gelebileceğim سأستطيع المجيء؛ ‏gelemeyeceğim لن أستطيع المجيء.']],
    table: { head: ['Time', 'can', 'can’t'], rows: [['in general', 'yapabilirim', 'yapamam'], ['now', 'yapabiliyorum', 'yapamıyorum'], ['past', 'yapabildim', 'yapamadım'], ['future', 'yapabileceğim', 'yapamayacağım']] },
    check: [['mc', 'Dün gece çok gürültü vardı, hiç ___.', ['uyuyamadım', 'uyuyabilmedim', 'uyuyamam'], 0, 'Last night: -yamadım.', 'الليلة الماضية: ‎-yamadım.', { skill: 'cant', no: { 'uyuyabilmedim': ['No bil in the negative.', 'لا bil في النفي.'], 'uyuyamam': ['That is in general, not last night.', 'هذه عمومًا لا الليلة الماضية.'] } }]] },
  { h: ['A learnt skill: -mAyI bilmek', 'مهارة متعلَّمة: ‎-mAyI bilmek'],
    p: [['For something you have learnt you can also say: Yüzmeyi biliyorum, I know how to swim. Araba kullanmayı bilmiyorum. For today’s circumstances only -(y)Abil works: Bugün yüzemem, hastayım.', 'لما تعلمته يمكنك القول أيضًا: ‏Yüzmeyi biliyorum‎ أعرف السباحة. ‏Araba kullanmayı bilmiyorum.‎ أما لظروف اليوم فلا يصلح إلا ‎-(y)Abil: ‏Bugün yüzemem, hastayım.']],
    check: [['mc', 'You swim well, but today your arm is in plaster: Bugün ___.', ['yüzemem', 'yüzmeyi bilmiyorum', 'yüzebilirim'], 0, 'You know how; today you can’t.', 'أنت تعرف السباحة لكنك اليوم لا تستطيع.', { pr: 'أنت تسبح جيدًا لكن ذراعك اليوم في الجبس: ‏Bugün ___.', skill: 'cant', no: { 'yüzmeyi bilmiyorum': ['But you have learnt it.', 'لكنك تعلمتها.'], 'yüzebilirim': ['With that arm?', 'بهذه الذراع؟'] } }]] }
],
graded: [
  { h: ['1. Can', '1. أستطيع'], ex: [['Üç dil konuşabiliyorum.', 'I can speak three languages.', 'أستطيع التكلم بثلاث لغات.'], ['Ablam çok güzel dikiş dikebilir.', 'My sister can sew beautifully.', 'أختي تستطيع الخياطة بشكل جميل جدًا.'], ['Yarın erken gelebilirim.', 'I can come early tomorrow.', 'أستطيع المجيء مبكرًا غدًا.']] },
  { h: ['2. Can’t, couldn’t', '2. لا أستطيع، لم أستطع'], ex: [['Bu akşam gelemem, çalışıyorum.', 'I can’t come this evening, I’m working.', 'لا أستطيع المجيء مساءً، أنا أعمل.'], ['Anahtarı bulamadım.', 'I couldn’t find the key.', 'لم أستطع إيجاد المفتاح.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Araba kullanabilir misin?', 'Can you drive?', 'هل تستطيع القيادة؟'], ['Ne zaman başlayabilirsiniz?', 'When can you start?', 'متى تستطيعون البدء؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Bilgisayar kullanabiliyor musunuz?', 'Can you use a computer?', 'هل تستطيعون استخدام الحاسوب؟'], ['— Evet, iyi kullanabiliyorum.', 'Yes, I can use one well.', 'نعم، أستخدمه جيدًا.'], ['— Akşamları çalışabilir misiniz?', 'Can you work in the evenings?', 'هل تستطيعون العمل مساءً؟'], ['— Salı hariç çalışabilirim, salı günü kursum var.', 'I can, except Tuesday; I have a course on Tuesdays.', 'أستطيع ما عدا الثلاثاء، لدي دورة يوم الثلاثاء.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Fransızca okuyabiliyorum ama hızlı konuşamıyorum.', 'I can read French, but I can’t speak it fast.', 'أستطيع قراءة الفرنسية لكنني لا أتكلمها بسرعة.'], ['Otobüsü kaçırdık, bu yüzden filme yetişemedik.', 'We missed the bus, so we couldn’t make it to the film.', 'فاتتنا الحافلة لذلك لم نلحق بالفيلم.']] }
],
later: ['Bilgisayar kullanabilen rehber arıyoruz. (We’re looking for a guide who can use a computer.) Every job advertisement uses this. The ending -(y)An comes in B1.', '‏Bilgisayar kullanabilen rehber arıyoruz.‎ (نبحث عن مرشد يستطيع استخدام الحاسوب.) كل إعلانات الوظائف تستخدمها. واللاحقة ‎-(y)An تأتي في B1.', [['kullan', 's', 'use', 'يستخدم'], ['abil', 't', 'can', 'يستطيع'], ['en', 'n', 'who …s', 'الذي']]],
coreNote: ['Say each skill with yapabilirim or yapamam.', 'قل كل مهارة مع «أستطيع» أو «لا أستطيع».'],
core: [
  { h: ['Work', 'العمل'], w: [['iş ilanı', [['iş ilanları', 'job advertisements', 'إعلانات الوظائف']], [['iş ilanına başvurmak', 'to answer a job advertisement', 'التقدم إلى إعلان وظيفة']]], ['deneyim', [['deneyimim var', 'I have experience', 'لدي خبرة']], [['iş deneyimi', 'work experience', 'خبرة عمل']]], ['ekip', [['ekibimiz', 'our team', 'فريقنا']], [['ekip çalışması', 'teamwork', 'العمل الجماعي']]], ['sözleşme', [['sözleşmeyi', 'the contract', 'العقد']], [['sözleşme imzalamak', 'to sign a contract', 'توقيع عقد']]], ['ehliyet', [['ehliyetim yok', 'I have no driving licence', 'ليس لدي رخصة قيادة']], [['ehliyet almak', 'to get a driving licence', 'الحصول على رخصة قيادة']]]] },
  { h: ['Skills', 'مهارات'], w: [['gitar çalmak', [['gitar çalabilirim', 'I can play the guitar', 'أستطيع العزف على الغيتار']], [['güzel gitar çalmak', 'to play the guitar well', 'العزف جيدًا']]], ['dikiş dikmek', [['dikiş dikemem', 'I can’t sew', 'لا أستطيع الخياطة']], [['makineyle dikiş dikmek', 'to sew with a machine', 'الخياطة بالآلة']]], ['çözmek', [['çözemedim', 'I couldn’t solve it', 'لم أستطع حله']], [['soru çözmek', 'to solve a question', 'حل سؤال'], ['sorun çözmek', 'to solve a problem', 'حل مشكلة']]], ['ütülemek', [['ütüleyebilirim', 'I can iron', 'أستطيع الكي']], [['gömlek ütülemek', 'to iron a shirt', 'كي قميص']]]] },
  { h: ['In time', 'في الوقت'], w: [['bitirmek', [['bitirebilirim', 'I can finish', 'أستطيع أن أنهي']], [['işi bitirmek', 'to finish the work', 'إنهاء العمل']]], ['yetişmek', [['yetişemedim', 'I didn’t make it', 'لم ألحق']], [['otobüse yetişmek', 'to catch the bus', 'اللحاق بالحافلة']]]] }
],
extra: [['görüşme', 'interview, meeting', 'مقابلة'], ['başvurmak', 'to apply', 'يتقدم بطلب'], ['maaş', 'salary', 'راتب'], ['tam / yarı zamanlı', 'full / part time', 'دوام كامل / جزئي'], ['araba kullanmak', 'to drive', 'يقود السيارة'], ['yüzmek', 'to swim', 'يسبح'], ['hariç', 'except', 'ما عدا'], ['ana dil', 'mother tongue', 'اللغة الأم']],
guided: [
  ['match', [['gelebilirim', 'I can come · أستطيع المجيء'], ['gelemem', 'I can’t come · لا أستطيع المجيء'], ['gelmem', 'I don’t come, I won’t · لا آتي'], ['gelemedim', 'I couldn’t come · لم أستطع المجيء'], ['gelebilir misin?', 'can you come? · هل تستطيع المجيء؟']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['suf', 'Ben gitar çal___.', 'abilirim', ['abilirim', 'ebilirim', 'yabilirim', 'amam'], 'çal: a. “I can”.', 'çal: حركة a. «أستطيع».', { stem: 'çal', skill: 'can', hint: ['Say that you CAN play.', 'قل إنك تستطيع العزف.'], see: ['Yüzebilirim.', 'I can swim.', 'أستطيع السباحة.'], no: { 'amam': ['That is “I can’t”.', 'هذه «لا أستطيع».'] } }],
  ['mc', 'Bebek daha ___, bir yaşında bile değil.', ['konuşamaz', 'konuşabilmez', 'konuşabilir'], 0, 'can’t: -amaz.', 'لا يستطيع: ‎-amaz.', { skill: 'cant', hint: ['Does a small baby speak?', 'هل يتكلم الرضيع؟'], no: { 'konuşabilmez': ['bil disappears.', 'يختفي bil.'], 'konuşabilir': ['At that age?', 'في هذا العمر؟'] } }],
  ['fill', 'Bu masa çok ağır, biz kaldır___yız.', 'ama', 'can’t', 'kaldır-ama-yız.', 'kaldır-ama-yız.', { stem: 'kaldır', skill: 'cant', hint: ['Two times the same vowel, with m between.', 'الحركة نفسها مرتين وبينهما m.'] }],
  ['order', 'Pazartesi günü işe başlayabilir misiniz?', 'Can you start work on Monday?', 'هل تستطيعون بدء العمل يوم الاثنين؟', { hint: ['When, to what, verb, question.', 'متى، إلى ماذا، الفعل، ثم السؤال.'] }],
  ['mc', 'Dün seni çok aradım ama ___.', ['bulamadım', 'bulabildim', 'bulmadım'], 0, 'Tried, but couldn’t.', 'حاولت ولم أستطع.', { skill: 'cant', hint: ['ama tells you it did not work.', '‏ama تدل على أن الأمر لم ينجح.'], no: { 'bulabildim': ['Then ama makes no sense.', 'عندها لا معنى لـ ama.'], 'bulmadım': ['You did try: “couldn’t”.', 'أنت حاولت: «لم أستطع».'] } }],
  ['fill', 'Sen araba kullan___ misin?', 'abilir', 'can', 'kullan: a.', 'kullan: حركة a.', { stem: 'kullan', skill: 'ask', hint: ['Before misin comes the bare “can”.', 'قبل misin تأتي «يستطيع» مجردة.'] }],
  ['mc', 'Ehliyetim yok, bu yüzden araba ___.', ['kullanamam', 'kullanabilirim', 'kullanabildim'], 0, 'No licence: can’t.', 'بلا رخصة: لا أستطيع.', { skill: 'cant', hint: ['bu yüzden brings the result.', '‏bu yüzden تأتي بالنتيجة.'], no: { 'kullanabilirim': ['Without a licence?', 'بدون رخصة؟'], 'kullanabildim': ['That is the past, and positive.', 'هذا ماضٍ ومثبت.'] } }]
],
practice: [
  ['fill', 'Biz yarın sana yardım ed___.', 'ebiliriz', 'can, biz', 'ed-ebilir-iz.', 'ed-ebilir-iz.', { stem: 'ed', skill: 'can' }],
  ['fill', 'Kedi ağaçtan in___, bize bakıyor.', 'emiyor', 'can’t, now', 'in-emi-yor.', 'in-emi-yor.', { stem: 'in', skill: 'cant' }],
  ['do', 'Say that you can', 'قل إنك تستطيع', 'Üç dil konuşuyorum.', 'Üç dil konuşabiliyorum.|Üç dil konuşabilirim.|Ben üç dil konuşabiliyorum.|Ben üç dil konuşabilirim.', 'konuş + abiliyorum.', 'konuş + abiliyorum.', { skill: 'can' }],
  ['do', 'Say the opposite', 'قل العكس', 'Yarın gelebilirim.', 'Yarın gelemem.|Ben yarın gelemem.', 'gel-eme-m.', 'gel-eme-m.', { skill: 'cant' }],
  ['do', 'Say the opposite', 'قل العكس', 'Kapıyı açabildim.', 'Kapıyı açamadım.|Ben kapıyı açamadım.', 'aç-ama-dım.', 'aç-ama-dım.', { skill: 'cant' }],
  ['tr', 'Can you swim? (sen)', 'هل تستطيع السباحة؟', 'Yüzebilir misin?|Yüzebiliyor musun?|Sen yüzebilir misin?|Yüzmeyi biliyor musun?', { skill: 'ask' }],
  ['tr', 'I can’t find my glasses.', 'لا أستطيع إيجاد نظارتي.', 'Gözlüğümü bulamıyorum.|Ben gözlüğümü bulamıyorum.', { skill: 'cant' }],
  ['tr', 'When can you start? (siz)', 'متى تستطيعون البدء؟', 'Ne zaman başlayabilirsiniz?|Siz ne zaman başlayabilirsiniz?', { skill: 'ask' }],
  ['fix', 'Bugün gelebilmem.', 'Bugün gelemem.', 'No bil in the negative.', 'لا bil في النفي.', { skill: 'cant' }],
  ['fix', 'Piyano çalabilirsin mi?', 'Piyano çalabilir misin?', 'The person goes on mi.', 'الشخص على mi.', { skill: 'ask' }],
  ['build', 'ben / dün gece / hiç / uyu- (−, -(y)AmA, geçmiş)', 'Dün gece hiç uyuyamadım.|Ben dün gece hiç uyuyamadım.', 'Say that you couldn’t sleep at all last night.', 'قل إنك لم تستطع النوم أبدًا الليلة الماضية.', { skill: 'cant' }]
],
dictation: [['Üç dil konuşabiliyorum.', 'I can speak three languages.', 'أستطيع التكلم بثلاث لغات.'], ['Bu akşam gelemem.', 'I can’t come this evening.', 'لا أستطيع المجيء هذا المساء.'], ['Ne zaman başlayabilirsiniz?', 'When can you start?', 'متى تستطيعون البدء؟']],
readMore: [
  ['mc', 'Why does Sevgi Hanım give Mei the job?', [['Mei is able and honest', 'مي قادرة وصادقة'], ['Mei can drive', 'مي تقود السيارة'], ['Mei sings well', 'مي تغني جيدًا']], 0, '“Dürüst insanları severim.”', '«Dürüst insanları severim.»', { plain: true, pr: 'لماذا تعطي السيدة سفغي الوظيفة لمي؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Selin knew it without words. How?', [['Mei was too excited to speak', 'كانت مي متحمسة جدًا فلم تستطع الكلام'], ['She read it in the paper', 'قرأته في الجريدة'], ['Sevgi Hanım called her', 'اتصلت بها السيدة سفغي']], 0, '“Heyecandan konuşamadı.”', '«Heyecandan konuşamadı.»', { plain: true, pr: 'عرفت سيلين دون كلام. كيف؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Write three things Mei can do and two she can’t.', 'أغلق النص واكتب ثلاثة أشياء تستطيعها مي وشيئين لا تستطيعهما.'], model: 'Mei Türkçe ve İngilizce konuşabiliyor. Cumartesi çalışabilir ve kalabalık bir grubu yönetebilir. Ama araba kullanamaz ve pazar günleri çalışamaz.' },
mission: { title: ['Why should we take you?', 'لماذا نختارك؟'], task: ['Choose a job you would really like. Answer the interviewer aloud for one minute, then write a short application.', 'اختر عملًا تريده فعلًا. أجب المحاور بصوت عالٍ لمدة دقيقة ثم اكتب طلبًا قصيرًا.'],
  steps: [['Who you are', 'من أنت'], ['Languages and skills: -(y)Abil, three times', 'اللغات والمهارات: ‎-(y)Abil ثلاث مرات'], ['One honest “can’t”', '«لا أستطيع» واحدة بصدق'], ['Experience: what you did before', 'الخبرة: ماذا عملت من قبل'], ['When you can start', 'متى تستطيع البدء']],
  model: 'Merhaba, adım Lina, yirmi iki yaşındayım. Kitapçı ilanınız için geldim. Arapça, İngilizce ve Türkçe konuşabiliyorum. Kasa kullanabilirim ve ekiple iyi çalışabilirim. Ağır kutuları tek başıma taşıyamam ama müşterilere iyi kitaplar önerebilirim. Geçen yıl bir kütüphanede çalıştım. Hafta içi öğleden sonra gelebilirim. Gelecek hafta başlayabilirim.' },
aloud: ['Üç dil konuşabiliyorum.', 'Araba kullanamam.', 'Hafta sonu çalışabilir misiniz?', 'Dün gece uyuyamadım.'],
auto: { min: 45, need: [['any', 2, 'abilirim|ebilirim|yabilirim|yebilirim|abiliyorum|ebiliyorum|yabiliyorum|yebiliyorum', 'can, twice', '«أستطيع» مرتين'], ['any', 1, 'amam|emem|yamam|yemem|amıyorum|emiyorum|yamıyorum|yemiyorum', 'can’t, once', '«لا أستطيع» مرة']] },
slips: [
  { who: 'ar', bad: 'Ben yapabilirim konuşmak.', good: 'Konuşabilirim.', why: ['“Astaṭīʿ an” is not a second verb: it goes inside.', '«أستطيع أن» ليست فعلًا ثانيًا بل تدخل في الفعل.'] },
  { who: 'en', bad: 'Can sen yüz?', good: 'Yüzebilir misin?', why: ['No word in front; everything is in the ending.', 'لا كلمة في البداية، كل شيء في اللاحقة.'] },
  { who: 'all', bad: 'yapabilmem, gelebilmedim', good: 'yapamam, gelemedim', why: ['The negative has no bil.', 'النفي بلا bil.'] },
  { who: 'all', bad: 'Gelmem, çalışıyorum.', good: 'Gelemem, çalışıyorum.', why: ['gelmem sounds like “I don’t want to”.', '‏gelmem تبدو مثل «لا أريد».'] }
],
test: [
  ['suf', 'Emre bozuk bilgisayarı tamir ed___, çok iyi bilir.', 'ebilir', ['ebilir', 'abilir', 'emez', 'yebilir'], 'ed: e, and he knows it well.', 'ed: حركة e وهو يعرف جيدًا.', { stem: 'ed', skill: 'can', no: { 'emez': ['He knows it very well.', 'هو يعرف جيدًا.'] } }],
  ['mc', 'Kolum ağrıyor, bugün tenis ___.', ['oynayamam', 'oynayabilirim', 'oynayabilmem'], 0, 'can’t.', 'لا أستطيع.', { skill: 'cant' }],
  ['mc', 'Sınavda son soruyu ___ mi?', ['çözebildin', 'çözebilir', 'çözemez'], 0, 'The exam is over: past, sen.', 'الامتحان انتهى: ماضٍ مع sen.', { skill: 'ask' }],
  ['fill', 'Üzgünüm, partine gel___yeceğim.', 'eme', 'won’t be able to', 'gel-eme-yeceğim.', 'gel-eme-yeceğim.', { stem: 'gel', skill: 'cant' }],
  ['do', 'Say that you can', 'قل إنك تستطيع', 'Türkçe okurum.', 'Türkçe okuyabilirim.|Ben Türkçe okuyabilirim.|Türkçe okuyabiliyorum.', 'oku + yabilirim.', 'oku + yabilirim.', { skill: 'can' }],
  ['do', 'Say the opposite', 'قل العكس', 'Seni duyabiliyorum.', 'Seni duyamıyorum.', 'duy-amı-yorum.', 'duy-amı-yorum.', { skill: 'cant' }],
  ['tr', 'We couldn’t catch the bus.', 'لم نستطع اللحاق بالحافلة.', 'Otobüse yetişemedik.|Biz otobüse yetişemedik.', { skill: 'cant' }],
  ['tr', 'Can you work on Saturdays? (siz)', 'هل تستطيعون العمل أيام السبت؟', 'Cumartesi günleri çalışabilir misiniz?|Cumartesileri çalışabilir misiniz?|Cumartesi günü çalışabilir misiniz?|Cumartesi çalışabilir misiniz?', { skill: 'ask' }],
  ['fix', 'Annem İngilizce konuşabilmez.', 'Annem İngilizce konuşamaz.', 'No bil in the negative.', 'لا bil في النفي.', { skill: 'cant' }],
  ['fix', 'Ben çok hızlı koşabilir.', 'Ben çok hızlı koşabilirim.|Çok hızlı koşabilirim.', 'ben: -im.', '‏ben: ‎-im.', { skill: 'can' }]
],
recall: [['I can speak three languages.', 'أستطيع التكلم بثلاث لغات.', 'Üç dil konuşabiliyorum.'], ['I can’t come this evening.', 'لا أستطيع المجيء هذا المساء.', 'Bu akşam gelemem.'], ['Can you drive? (sen)', 'هل تستطيع القيادة؟', 'Araba kullanabilir misin?'], ['I couldn’t sleep.', 'لم أستطع النوم.', 'Uyuyamadım.'], ['I couldn’t find it.', 'لم أستطع إيجاده.', 'Bulamadım.'], ['When can you start? (siz)', 'متى تستطيعون البدء؟', 'Ne zaman başlayabilirsiniz?'], ['I have experience.', 'لدي خبرة.', 'Deneyimim var.']],
skills: { can: ['can', 'أستطيع'], cant: ['can’t and couldn’t', 'لا أستطيع ولم أستطع'], ask: ['can you?', 'هل تستطيع؟'] }
});
