/* A1 · Unit 3 · Original texts and exercises. */
TY.add('a1', {
unit: 3,
grammar: [
{
  id: 'a1-iyor', lesson: 'a1-3a', title: 'Şimdiki zaman -Iyor', en: 'The present tense', ar: 'المضارع المستمر',
  text: [
    ['Use -Iyor for what is happening now, for near plans and, in daily speech, for routines.', 'نستخدم ‎-Iyor‎ لما يحدث الآن وللخطط القريبة، وفي الكلام اليومي للعادات أيضًا.'],
    ['Take the verb without -mek or -mak and add -ıyor, -iyor, -uyor or -üyor. The part -yor never changes.', 'احذف ‎-mek‎ أو ‎-mak‎ من الفعل وأضف ‎-ıyor, -iyor, -uyor, -üyor. أما ‎-yor‎ فلا تتغير أبدًا.'],
    ['If the verb ends in a or e, that vowel narrows: başla- → başlıyor, bekle- → bekliyor, oyna- → oynuyor, özle- → özlüyor.', 'إذا انتهى الفعل بـ a أو e تضيق هذه الحركة: ‏başla- → başlıyor, bekle- → bekliyor, oyna- → oynuyor, özle- → özlüyor.'],
    ['The negative -ma or -me also narrows: gelmiyor, okumuyor.', 'لاحقة النفي ‎-ma / -me‎ تضيق أيضًا: ‏gelmiyor, okumuyor.']
  ],
  tables: [{ head: ['', '+', '−', '?'], rows: [['ben', 'geliyorum', 'gelmiyorum', 'geliyor muyum?'], ['sen', 'geliyorsun', 'gelmiyorsun', 'geliyor musun?'], ['o', 'geliyor', 'gelmiyor', 'geliyor mu?'], ['biz', 'geliyoruz', 'gelmiyoruz', 'geliyor muyuz?'], ['siz', 'geliyorsunuz', 'gelmiyorsunuz', 'geliyor musunuz?'], ['onlar', 'geliyor(lar)', 'gelmiyor(lar)', 'geliyor(lar) mı?']] }],
  ex: [['Ne yapıyorsun? Çay içiyorum.', 'What are you doing? I am drinking tea.', 'ماذا تفعل؟ أشرب الشاي.'], ['Hafta sonu çalışmıyoruz.', 'We do not work at the weekend.', 'لا نعمل في نهاية الأسبوع.'], ['Türkçe biliyor musunuz?', 'Do you know Turkish?', 'هل تعرف التركية؟']],
  notes: [['Git-, et- and tat- soften t to d: gidiyor, ediyor, tadıyor.', 'في الأفعال git- و et- و tat- تتحول t إلى d: ‏gidiyor, ediyor, tadıyor.'], ['Ye- and de- become yiyor and diyor.', '‏ye- و de- تصبحان yiyor و diyor.']],
  mistakes: [['Ben Türkçe öğreniyor.', 'Ben Türkçe öğreniyorum.', 'Add the personal ending.', 'أضف لاحقة الشخص.'], ['Geliyorsun mu?', 'Geliyor musun?', 'The person goes on mu.', 'لاحقة الشخص تأتي على mu.'], ['başlayor', 'başlıyor', 'The final a narrows to ı.', 'تضيق a الأخيرة إلى ı.']],
  items: [
    ['mc', 'Selin her sabah kahve iç___.', ['iyor', 'ıyor', 'uyor'], 0, 'The last vowel is i.', 'آخر حركة i.'],
    ['mc', 'Çocuklar parkta ___. (oyna-)', ['oynayor', 'oynuyor', 'oynıyor'], 1, 'The a narrows, and the o before it gives u.', 'تضيق a، والحركة o قبلها تعطي u.'],
    ['mc', 'Sen beni ___?', ['duyuyorsun mu', 'duyuyor musun', 'duyor musun'], 1, 'The person ending goes on mu.', 'لاحقة الشخص على mu.'],
    ['mc', 'Biz pazar günü ___.', ['çalışmıyoruz', 'çalışmayoruz', 'çalışıyormuz'], 0, 'Negative -ma narrows to -mı.', 'لاحقة النفي ‎-ma‎ تضيق إلى ‎-mı.'],
    ['fill', 'Ben her gün okula ___. (git-)', 'gidiyorum', 'present, ben', 'T softens to d.', 'تتحول t إلى d.'],
    ['fill', 'Onlar et ye___yorlar. (olumsuz)', 'mi', 'negative', 'yemiyorlar.', '‏yemiyorlar.'],
    ['order', 'Akşam arkadaşlarımla film izliyoruz.', 'In the evening we watch a film with my friends.', 'في المساء نشاهد فيلمًا مع أصدقائي.'],
    ['tr', 'I am learning Turkish.', 'أتعلم التركية.', 'Türkçe öğreniyorum.|Ben Türkçe öğreniyorum.'],
    ['fix', 'Annem yemek yapıyorum.', 'Annem yemek yapıyor.', 'Annem is “she”, so no extra ending.', '‏Annem تعني «هي»، فلا لاحقة إضافية.'],
    ['build', 'biz / müzik / dinle- (−)', 'Biz müzik dinlemiyoruz.|Müzik dinlemiyoruz.', 'Make a negative sentence.', 'كوّن جملة منفية.']
  ]
},
{
  id: 'a1-dat-abl', lesson: 'a1-3b', title: 'Yönelme -(y)A · Uzaklaşma -DAn', en: 'To and from: dative and ablative', ar: 'إلى ومن: حالتا الاتجاه والابتعاد',
  text: [
    ['Add -(y)a or -(y)e for “to”: okula, eve, arabaya.', 'أضف ‎-(y)a‎ أو ‎-(y)e‎ لمعنى «إلى»: ‏okula, eve, arabaya.'],
    ['Add -dan or -den for “from”; after f s t k ç ş h p use -tan or -ten: evden, sınıftan.', 'أضف ‎-dan‎ أو ‎-den‎ لمعنى «من»، وبعد f s t k ç ş h p نستخدم ‎-tan / -ten: ‏evden, sınıftan.'],
    ['Many verbs choose their own case. Learn the verb with its case.', 'لكثير من الأفعال حالة خاصة بها، فاحفظ الفعل مع حالته.']
  ],
  tables: [
    { head: ['Where?', 'Where to?', 'Where from?'], rows: [['nerede? evde', 'nereye? eve', 'nereden? evden'], ['okulda', 'okula', 'okuldan'], ['parkta', 'parka', 'parktan'], ['bende', 'bana', 'benden'], ['onda', 'ona', 'ondan']] },
    { head: ['Verbs with -A', 'Verbs with -DAn'], rows: [['-A gitmek, gelmek, dönmek', '-DAn çıkmak, gelmek'], ['-A binmek (to get on)', '-DAn inmek (to get off)'], ['-A bakmak, başlamak', '-DAn korkmak'], ['-A yardım etmek, vermek', '-DAn hoşlanmak, nefret etmek'], ['-A bayılmak', '-DAn yardım istemek, almak']] }
  ],
  ex: [['Otobüse biniyorum, Taksim’de otobüsten iniyorum.', 'I get on the bus and get off at Taksim.', 'أركب الحافلة وأنزل منها في تقسيم.'], ['Nereden geliyorsun? Kütüphaneden geliyorum.', 'Where are you coming from? From the library.', 'من أين تأتي؟ من المكتبة.'], ['Kediye bakıyorum ama köpekten korkuyorum.', 'I look after the cat, but I am afraid of the dog.', 'أعتني بالقطة لكنني أخاف من الكلب.']],
  notes: [['Ben and sen change: bana, sana.', 'يتغير ben و sen: ‏bana, sana.'], ['Between two vowels p, ç, t, k often soften: kitap → kitaba, ağaç → ağaca, köpek → köpeğe.', 'بين حركتين كثيرًا ما تلين p, ç, t, k: ‏kitap → kitaba, ağaç → ağaca, köpek → köpeğe.']],
  mistakes: [['Otobüsü biniyorum.', 'Otobüse biniyorum.', 'Binmek takes -A.', '‏binmek يأخذ ‎-A.'], ['Ben sene yardım ediyorum.', 'Ben sana yardım ediyorum.', 'Sen becomes sana.', '‏sen تصبح sana.'], ['Köpeği korkuyorum.', 'Köpekten korkuyorum.', 'Korkmak takes -DAn.', '‏korkmak يأخذ ‎-DAn.']],
  items: [
    ['mc', 'Her sabah metro___ biniyorum.', ['ya', 'da', 'dan'], 0, 'Binmek takes -(y)A.', '‏binmek يأخذ ‎-(y)A.'],
    ['mc', 'Akşam iş___ çıkıyorum.', ['te', 'e', 'ten'], 2, 'Çıkmak takes -DAn; ş is hard.', '‏çıkmak يأخذ ‎-DAn‎ و ş مهموس.'],
    ['mc', 'Annem ___ çay veriyor.', ['bene', 'bana', 'beni'], 1, 'Ben becomes bana.', '‏ben تصبح bana.'],
    ['mc', 'Fare___ korkuyorum.', ['den', 'ye', 'de'], 0, 'Korkmak takes -DAn.', '‏korkmak يأخذ ‎-DAn.'],
    ['fill', 'Hafta sonu Bursa’___ gidiyoruz.', 'ya', 'case ending', 'Gitmek takes -(y)A.', '‏gitmek يأخذ ‎-(y)A.'],
    ['fill', 'Banka___ para çekiyorum.', 'dan', 'case ending', 'The money comes from the bank.', 'المال يأتي من البنك.'],
    ['match', [['otobüse', 'binmek'], ['otobüsten', 'inmek'], ['müzikten', 'hoşlanmak'], ['kardeşime', 'yardım etmek'], ['parkta', 'oturmak']]],
    ['order', 'Dersten sonra kütüphaneye gidiyoruz.', 'After class we go to the library.', 'بعد الدرس نذهب إلى المكتبة.'],
    ['tr', 'I am coming from work.', 'أنا قادم من العمل.', 'İşten geliyorum.|Ben işten geliyorum.'],
    ['fix', 'Okulda gidiyorum.', 'Okula gidiyorum.', 'Movement to a place takes -A.', 'الحركة إلى مكان تأخذ ‎-A.'],
    ['build', 'kedi / ağaç / tırman-', 'Kedi ağaca tırmanıyor.', 'Use the present tense and the right case.', 'استخدم المضارع والحالة الصحيحة.']
  ]
},
{
  id: 'a1-istemek', lesson: 'a1-3c', title: '-mAk istemek', en: 'To want to do something', ar: 'أريد أن أفعل',
  text: [
    ['Put the full verb with -mek or -mak before istemek: gitmek istiyorum.', 'ضع الفعل كاملًا مع ‎-mek / -mak‎ قبل istemek: ‏gitmek istiyorum.'],
    ['Only istemek changes for person, negative and question.', 'يتغير istemek وحده حسب الشخص والنفي والسؤال.'],
    ['With a noun, use istemek directly: Bir çay istiyorum.', 'مع الاسم نستخدم istemek مباشرة: ‏Bir çay istiyorum.']
  ],
  tables: [{ head: ['', '+', '−', '?'], rows: [['ben', 'gitmek istiyorum', 'gitmek istemiyorum', 'gitmek istiyor muyum?'], ['sen', 'gitmek istiyorsun', 'gitmek istemiyorsun', 'gitmek istiyor musun?'], ['o', 'gitmek istiyor', 'gitmek istemiyor', 'gitmek istiyor mu?'], ['biz', 'gitmek istiyoruz', 'gitmek istemiyoruz', 'gitmek istiyor muyuz?'], ['siz', 'gitmek istiyorsunuz', 'gitmek istemiyorsunuz', 'gitmek istiyor musunuz?'], ['onlar', 'gitmek istiyor(lar)', 'gitmek istemiyor(lar)', 'gitmek istiyor(lar) mı?']] }],
  ex: [['Türk kahvesi içmek istiyorum.', 'I want to drink Turkish coffee.', 'أريد أن أشرب قهوة تركية.'], ['Bugün dışarı çıkmak istemiyoruz.', 'We do not want to go out today.', 'لا نريد أن نخرج اليوم.'], ['Bizimle gelmek istiyor musun?', 'Do you want to come with us?', 'هل تريد أن تأتي معنا؟']],
  notes: [['In shops, istiyorum is polite enough with lütfen. “… alabilir miyim?” (May I have …?) is softer.', 'في المتاجر تكفي istiyorum مع lütfen، و«… alabilir miyim?» ألطف.']],
  mistakes: [['Gidiyorum istiyorum.', 'Gitmek istiyorum.', 'The first verb stays in the -mek form.', 'يبقى الفعل الأول بصيغة ‎-mek.'], ['Gitmemek istiyorum.', 'Gitmek istemiyorum.', 'The negative normally goes on istemek.', 'النفي يأتي عادةً على istemek.']],
  items: [
    ['mc', 'Çok yorgunum, ___ istiyorum.', ['dinleniyorum', 'dinlenmek', 'dinlenme'], 1, 'Use the -mek form.', 'استخدم صيغة ‎-mek.'],
    ['mc', 'Onlar maça gelmek ___.', ['istemiyorlar', 'isteyorlar', 'istiyoruz'], 0, 'Onlar, negative.', '‏onlar مع النفي.'],
    ['fill', 'Karnım aç, yemek ye___ istiyorum.', 'mek', 'infinitive ending', 'The vowel is e, so -mek.', 'الحركة e، إذن ‎-mek.'],
    ['fill', 'Bizimle sinemaya gelmek istiyor ___?', 'musun|musunuz', 'question, you', 'Sen: musun. Siz: musunuz.', '‏sen: musun، ‏siz: musunuz.'],
    ['order', 'Hafta sonu Adalar’a gitmek istiyorum.', 'I want to go to the Islands at the weekend.', 'أريد أن أذهب إلى الجزر في نهاية الأسبوع.'],
    ['tr', 'What do you want to do? (informal)', 'ماذا تريد أن تفعل؟', 'Ne yapmak istiyorsun?|Sen ne yapmak istiyorsun?'],
    ['fix', 'Ben kahve içiyorum istiyorum.', 'Ben kahve içmek istiyorum.', 'Only istemek carries the tense.', '‏istemek وحده يحمل الزمن.'],
    ['build', 'ben / bir bilet / almak / istemek', 'Bir bilet almak istiyorum.|Ben bir bilet almak istiyorum.', 'Say that you want to buy a ticket.', 'قل إنك تريد شراء تذكرة.']
  ]
}],
lessons: [
{
  id: 'a1-3a', pages: '50–54', min: 45,
  goals: [['Talk about your day', 'الحديث عن يومك'], ['Ask what someone is doing', 'السؤال عما يفعله شخص'], ['Say what you do not do', 'قول ما لا تفعله']],
  reading: {
    title: 'Hemşire Derya’nın bir günü', en: 'A day in nurse Derya’s life', ar: 'يوم في حياة الممرضة دريا',
    p: [
      ['Benim adım Derya. İzmir’de yaşıyorum ve bir hastanede çalışıyorum. Benim günüm biraz farklı: gece çalışıyorum, gündüz uyuyorum.', 'My name is Derya. I live in İzmir and work at a hospital. My day is a little different: I work at night and sleep in the daytime.', 'اسمي دريا. أعيش في إزمير وأعمل في مستشفى. يومي مختلف قليلًا: أعمل ليلًا وأنام نهارًا.'],
      ['Saat on beşte kalkıyorum. Önce kahve içiyorum, sonra duş alıyorum. Eşim o saatte işte.', 'I get up at three in the afternoon. First I drink coffee, then I take a shower. My husband is at work at that time.', 'أستيقظ في الثالثة بعد الظهر. أشرب القهوة أولًا ثم أستحم. زوجي في العمل في ذلك الوقت.'],
      ['Akşam altıda beraber yemek yiyoruz. Eşim yemek yapıyor, ben salata hazırlıyorum. Televizyon izlemiyoruz, konuşuyoruz.', 'At six in the evening we eat together. My husband cooks and I make a salad. We do not watch television, we talk.', 'في السادسة مساءً نأكل معًا. زوجي يطبخ وأنا أُعدّ السلطة. لا نشاهد التلفاز بل نتحدث.'],
      ['İş saat yirmide başlıyor. Gece çok yoruluyorum ama işimi seviyorum. Hastalar “Teşekkür ederim hemşire hanım” diyor.', 'Work starts at eight in the evening. I get very tired at night, but I love my job. The patients say “Thank you, nurse”.', 'يبدأ العمل في الثامنة مساءً. أتعب كثيرًا في الليل لكنني أحب عملي. المرضى يقولون «شكرًا أيتها الممرضة».'],
      ['Sabah sekizde eve dönüyorum. Güneş doğuyor, ben yatıyorum. İyi geceler! Ya da… günaydın!', 'At eight in the morning I go back home. The sun rises, and I go to bed. Good night! Or… good morning!', 'أعود إلى البيت في الثامنة صباحًا. تشرق الشمس وأنا أنام. ليلة سعيدة! أو… صباح الخير!']
    ],
    notes: [['önce … sonra …', 'First … then …', 'أولًا … ثم …'], ['ya da', 'Or', 'أو']],
    q: [['mc', 'Derya ne zaman çalışıyor?', ['Gece', 'Sabah', 'Öğleden sonra'], 0, '“Gece çalışıyorum, gündüz uyuyorum.”', '«Gece çalışıyorum, gündüz uyuyorum.»'], ['mc', 'Akşam yemeğini kim yapıyor?', ['Derya', 'Derya’nın eşi', 'Annesi'], 1, '“Eşim yemek yapıyor.”', '«Eşim yemek yapıyor.»'], ['tf', 'Onlar akşam televizyon izliyor.', false, 'They talk instead.', 'إنهما يتحدثان بدل ذلك.'], ['mc', 'İş saat kaçta başlıyor?', ['18.00', '20.00', '08.00'], 1, 'Yirmi is 20.', '‏yirmi تعني 20.'], ['tf', 'Derya işini seviyor.', true, '“İşimi seviyorum.”', '«İşimi seviyorum.»']]
  },
  listening: {
    title: 'Ne yapıyorsun?', en: 'What are you doing?', ar: 'ماذا تفعل؟',
    prep: ['beklemek', 'pişirmek', 'meşgul'],
    lines: [['Kadın', 'Alo Emre, ne yapıyorsun?', 'Hello Emre, what are you doing?', 'ألو أمره، ماذا تفعل؟'], ['Erkek', 'Mutfaktayım, makarna pişiriyorum. Sen?', 'I am in the kitchen, cooking pasta. You?', 'أنا في المطبخ أطبخ المعكرونة. وأنتِ؟'], ['Kadın', 'Ben durakta otobüs bekliyorum. Yağmur yağıyor!', 'I am waiting for the bus at the stop. It is raining!', 'أنتظر الحافلة في الموقف. إنها تمطر!'], ['Erkek', 'Şemsiyen yok mu?', 'Do you not have an umbrella?', 'أليس معك مظلة؟'], ['Kadın', 'Yok! Otobüs de gelmiyor.', 'No! And the bus is not coming.', 'لا! والحافلة أيضًا لا تأتي.'], ['Erkek', 'O zaman bize gel. Makarna çok!', 'Then come to our place. There is a lot of pasta!', 'إذن تعالي إلينا. المعكرونة كثيرة!'], ['Kadın', 'Harika, geliyorum!', 'Great, I am coming!', 'رائع، أنا قادمة!']],
    q: [['mc', 'Emre ne yapıyor?', ['Yemek yiyor', 'Makarna pişiriyor', 'Otobüs bekliyor'], 1, '“Makarna pişiriyorum.”', '«Makarna pişiriyorum.»'], ['mc', 'Hava nasıl?', ['Güneşli', 'Karlı', 'Yağmurlu'], 2, '“Yağmur yağıyor.”', '«Yağmur yağıyor.»'], ['tf', 'Kadının şemsiyesi var.', false, 'She says “Yok!”.', 'تقول «Yok!».'], ['mc', 'Kadın nereye gidiyor?', ['İşe', 'Emre’ye', 'Markete'], 1, 'He says “bize gel” and she says “geliyorum”.', 'يقول «bize gel» فتقول «geliyorum».']]
  },
  speaking: {
    scene: ['A new classmate asks about your daily routine.', 'زميل جديد يسألك عن روتينك اليومي.'],
    dialog: [['Mei', 'Sabahları kaçta kalkıyorsun?'], ['Sen', 'Saat …da/de kalkıyorum.', 'Say when you get up.', 'قل متى تستيقظ.'], ['Mei', 'Kahvaltıda ne yiyorsun?'], ['Sen', '… yiyorum ve … içiyorum.', 'Say what you eat and drink.', 'قل ماذا تأكل وتشرب.'], ['Mei', 'Okula nasıl geliyorsun?'], ['Sen', 'Otobüsle / metroyla / yürüyerek geliyorum.', 'Say how you travel.', 'قل كيف تأتي.'], ['Mei', 'Akşamları ne yapıyorsun?'], ['Sen', 'Akşamları … ama … -mıyorum.', 'Say one thing you do and one you do not.', 'قل شيئًا تفعله وشيئًا لا تفعله.']],
    phrases: [['otobüsle, metroyla', 'by bus, by metro', 'بالحافلة، بالمترو'], ['genellikle', 'usually', 'عادةً'], ['Ya sen?', 'And you?', 'وأنت؟']],
    prompts: [['Tell your day from morning to night in eight sentences.', 'احكِ يومك من الصباح إلى الليل في ثماني جمل.'], ['Look out of the window and say what people are doing.', 'انظر من النافذة وقل ماذا يفعل الناس.']]
  },
  writing: {
    task: ['Write about a normal day in your life. Use önce, sonra and at least one negative sentence.', 'اكتب عن يوم عادي في حياتك. استخدم önce و sonra وجملة منفية على الأقل.'], words: '45–70',
    model: 'Her gün saat yedide kalkıyorum. Önce duş alıyorum, sonra kahvaltı ediyorum. Sekizde evden çıkıyorum ve kursa gidiyorum. Dersler birde bitiyor. Öğleden sonra kütüphanede ders çalışıyorum. Akşam arkadaşlarımla konuşuyorum. Televizyon izlemiyorum. On birde yatıyorum.',
    phrases: [['Önce … sonra …', 'First … then …', 'أولًا … ثم …'], ['Her gün …', 'Every day …', 'كل يوم …']],
    check: [['Every verb has -Iyor and a personal ending.', 'كل فعل فيه ‎-Iyor‎ ولاحقة الشخص.'], ['I used at least three times of day.', 'ذكرت ثلاثة أوقات على الأقل.'], ['I wrote one negative sentence.', 'كتبت جملة منفية.'], ['Verbs ending in a/e are narrowed correctly.', 'الأفعال المنتهية بـ a/e مكتوبة بشكل صحيح.']]
  }
},
{
  id: 'a1-3b', pages: '55–58', min: 45,
  goals: [['Say where you go and come from', 'قول إلى أين تذهب ومن أين تأتي'], ['Talk about hobbies and likes', 'الحديث عن الهوايات والميول'], ['Use verbs with the right case', 'استخدام الأفعال مع الحالة الصحيحة']],
  reading: {
    title: 'Hafta sonu planları', en: 'Weekend plans', ar: 'خطط نهاية الأسبوع',
    p: [
      ['Üniversitede dört öğrenci hobilerini anlatıyor.', 'Four students at the university talk about their hobbies.', 'أربعة طلاب في الجامعة يتحدثون عن هواياتهم.'],
      ['Lina: Boş zamanlarımda sahile gidiyorum ve fotoğraf çekiyorum. Martılara bayılıyorum! Fotoğrafları siteme koyuyorum.', 'Lina: In my free time I go to the shore and take photos. I adore seagulls! I put the photos on my website.', 'لينا: في وقت فراغي أذهب إلى الشاطئ وألتقط الصور. أعشق النوارس! أضع الصور على موقعي.'],
      ['Kerem: Ben tiyatro kulübündeyim. Her perşembe okuldan çıkıyorum, kulübe gidiyorum. Şiir okuyoruz, şarkı söylüyoruz.', 'Kerem: I am in the theatre club. Every Thursday I leave school and go to the club. We read poems and sing songs.', 'كرم: أنا في نادي المسرح. كل خميس أخرج من المدرسة وأذهب إلى النادي. نقرأ الشعر ونغني.'],
      ['Olga: Spordan hoşlanmıyorum ama yürümeyi seviyorum. Pazar günleri vapura biniyorum ve Üsküdar’a geçiyorum. Orada eski sokaklarda dolaşıyorum.', 'Olga: I do not like sport, but I like walking. On Sundays I get on the ferry and cross to Üsküdar. I wander its old streets.', 'أولغا: لا أحب الرياضة لكنني أحب المشي. أركب العبّارة أيام الأحد وأعبر إلى أوسكودار وأتجول في شوارعها القديمة.'],
      ['Bilal: Ben evden çıkmıyorum! Bilgisayar oyunu oynuyorum ve uyuyorum. Annem bana kızıyor: “Biraz dışarı çık!”', 'Bilal: I do not leave the house! I play computer games and sleep. My mother gets angry with me: “Go out a bit!”', 'بلال: أنا لا أخرج من البيت! ألعب ألعاب الحاسوب وأنام. أمي تغضب مني: «اخرج قليلًا!»']
    ],
    notes: [['-A bayılmak', 'To adore something: Martılara bayılıyorum.', 'يعشق شيئًا، ويأخذ ‎-A.'], ['yürümeyi seviyorum', '“I like walking.” You will study this form at B1.', '«أحب المشي». ستدرس هذه الصيغة في B1.']],
    q: [['mc', 'Lina nereye gidiyor?', ['Sahile', 'Müzeye', 'Kulübe'], 0, '“Sahile gidiyorum.”', '«Sahile gidiyorum.»'], ['mc', 'Kerem kulübe ne zaman gidiyor?', ['Pazar', 'Her gün', 'Perşembe'], 2, '“Her perşembe …”', '«Her perşembe …»'], ['mc', 'Olga Üsküdar’a neyle gidiyor?', ['Metroyla', 'Vapurla', 'Otobüsle'], 1, '“Vapura biniyorum.”', '«Vapura biniyorum.»'], ['tf', 'Olga sporu seviyor.', false, '“Spordan hoşlanmıyorum.”', '«Spordan hoşlanmıyorum.»'], ['mc', 'Kim evde kalıyor?', ['Bilal', 'Kerem', 'Lina'], 0, '“Ben evden çıkmıyorum!”', '«Ben evden çıkmıyorum!»']]
  },
  listening: {
    title: 'Telefonda yol', en: 'On the way, on the phone', ar: 'في الطريق على الهاتف',
    prep: ['binmek', 'vapur', 'iskele'],
    lines: [['Erkek', 'Lina, şimdi neredesin?', 'Lina, where are you now?', 'لينا، أين أنتِ الآن؟'], ['Kadın', 'Yurttan çıkıyorum. Sana geliyorum.', 'I am leaving the dormitory. I am coming to you.', 'أخرج من السكن وآتي إليك.'], ['Erkek', 'Nasıl geliyorsun?', 'How are you coming?', 'كيف تأتين؟'], ['Kadın', 'Önce tramvaya biniyorum, Eminönü’nde tramvaydan iniyorum.', 'First I get on the tram, and I get off at Eminönü.', 'أركب الترام أولًا وأنزل منه في أمينونو.'], ['Erkek', 'Sonra vapura bin. Kadıköy’e geliyor.', 'Then get on the ferry. It comes to Kadıköy.', 'ثم اركبي العبّارة، إنها تأتي إلى كاديكوي.'], ['Kadın', 'Tamam. İskeleden eve yürüyorum.', 'OK. I will walk from the pier to your home.', 'حسنًا. أمشي من الرصيف إلى البيت.']],
    q: [['mc', 'Lina nereden çıkıyor?', ['Okuldan', 'Yurttan', 'İşten'], 1, '“Yurttan çıkıyorum.”', '«Yurttan çıkıyorum.»'], ['mc', 'Lina önce neye biniyor?', ['Vapura', 'Metroya', 'Tramvaya'], 2, '“Önce tramvaya biniyorum.”', '«Önce tramvaya biniyorum.»'], ['mc', 'Erkek nerede oturuyor?', ['Kadıköy’de', 'Eminönü’nde', 'Taksim’de'], 0, 'The ferry goes to Kadıköy, near his home.', 'العبّارة تذهب إلى كاديكوي قرب بيته.']]
  },
  speaking: {
    scene: ['You are choosing a student club together.', 'تختاران معًا ناديًا طلابيًا.'],
    dialog: [['Kerem', 'Boş zamanlarında ne yapıyorsun?'], ['Sen', 'Boş zamanlarımda … -Iyorum.', 'Say one hobby.', 'اذكر هواية.'], ['Kerem', 'Spordan hoşlanıyor musun?'], ['Sen', 'Evet, spora bayılıyorum. / Hayır, hoşlanmıyorum.', 'Say if you like sport.', 'قل إن كنت تحب الرياضة.'], ['Kerem', 'Hafta sonu nereye gidiyorsun?'], ['Sen', '…a gidiyorum.', 'Name a place with -A.', 'اذكر مكانًا مع ‎-A.'], ['Kerem', 'Gezi kulübü çok güzel. Geliyor musun?'], ['Sen', 'Evet, geliyorum! Ne zaman?', 'Accept and ask when.', 'اقبل واسأل متى.']],
    phrases: [['-DAn nefret ediyorum.', 'I hate …', 'أكره …'], ['Sık sık …', 'Often …', 'كثيرًا ما …'], ['Bazen …', 'Sometimes …', 'أحيانًا …']],
    prompts: [['Name two things you adore, two you like and two you hate.', 'اذكر شيئين تعشقهما وشيئين تحبهما وشيئين تكرههما.'], ['Describe your way to work or school step by step.', 'صف طريقك إلى العمل أو المدرسة خطوة بخطوة.']]
  },
  writing: {
    task: ['Invent a club. Say where you go, what you do and what you love or hate.', 'ابتكر ناديًا: إلى أين تذهبون وماذا تفعلون وماذا تعشقون أو تكرهون.'], words: '40–65',
    model: 'Biz Çay ve Kitap Kulübüyüz. Her cumartesi eski bir kafeye gidiyoruz. Çay içiyoruz ve kitaplardan konuşuyoruz. Yeni insanlarla tanışıyoruz. Romanlara bayılıyoruz, gürültüden nefret ediyoruz! Sen de gel!',
    phrases: [['Biz … Kulübüyüz.', 'We are the … Club.', 'نحن نادي …'], ['Sen de gel!', 'You come too!', 'تعال أنت أيضًا!']],
    check: [['I used -A at least twice and -DAn at least once.', 'استخدمت ‎-A‎ مرتين و ‎-DAn‎ مرة على الأقل.'], ['The verbs have the right case.', 'الأفعال مع الحالة الصحيحة.'], ['I used biz endings (-Iyoruz).', 'استخدمت لواحق biz.']]
  }
},
{
  id: 'a1-3c', pages: '59–61', min: 40,
  goals: [['Say what you want to do', 'قول ما تريد فعله'], ['Invite, accept and refuse', 'الدعوة والقبول والاعتذار'], ['Buy tickets and make a reservation', 'شراء التذاكر والحجز']],
  reading: {
    title: 'Mei İstanbul’u gezmek istiyor', en: 'Mei wants to see İstanbul', ar: 'مي تريد أن تتجول في إسطنبول',
    p: [
      ['Mei: Selin, cumartesi müsait misin? Şehri gezmek istiyorum ama yalnız gitmek istemiyorum.', 'Mei: Selin, are you available on Saturday? I want to see the city, but I do not want to go alone.', 'مي: سيلين، هل أنتِ متفرغة السبت؟ أريد أن أتجول في المدينة لكنني لا أريد أن أذهب وحدي.'],
      ['Selin: Müsaitim! Ne görmek istiyorsun? Müze mi, çarşı mı?', 'Selin: I am! What do you want to see? A museum or the bazaar?', 'سيلين: أنا متفرغة! ماذا تريدين أن تري؟ متحفًا أم السوق؟'],
      ['Mei: Müzeler çok kalabalık. Ben vapura binmek ve simit yemek istiyorum. Martılara da simit atmak istiyorum.', 'Mei: The museums are very crowded. I want to get on the ferry and eat a simit. I also want to throw simit to the seagulls.', 'مي: المتاحف مزدحمة جدًا. أريد أن أركب العبّارة وآكل السميت، وأريد أن أرمي السميت للنوارس.'],
      ['Selin: Çok güzel bir fikir. Yusuf da gelmek istiyor. Saat on uygun mu?', 'Selin: That is a very good idea. Yusuf wants to come too. Is ten o’clock OK?', 'سيلين: فكرة جميلة جدًا. يوسف يريد أن يأتي أيضًا. هل الساعة العاشرة مناسبة؟'],
      ['Mei: On biraz erken. Cumartesi geç kalkmak istiyorum! On bir nasıl?', 'Mei: Ten is a bit early. I want to get up late on Saturday! How about eleven?', 'مي: العاشرة مبكرة قليلًا. أريد أن أستيقظ متأخرة يوم السبت! ما رأيك في الحادية عشرة؟'],
      ['Selin: Tamam. On birde Beşiktaş İskelesi’nde buluşuyoruz.', 'Selin: OK. We are meeting at Beşiktaş pier at eleven.', 'سيلين: حسنًا. نلتقي في الحادية عشرة عند رصيف بشيكتاش.']
    ],
    notes: [['… nasıl?', '“How about …?” when you suggest a time or place.', '«ما رأيك في …؟» عند اقتراح وقت أو مكان.'], ['simit', 'A ring of bread with sesame seeds.', 'خبز حلقي بالسمسم.']],
    q: [['mc', 'Mei neden müzeye gitmek istemiyor?', ['Pahalı', 'Kalabalık', 'Uzak'], 1, '“Müzeler çok kalabalık.”', '«Müzeler çok kalabalık.»'], ['mc', 'Saat kaçta buluşuyorlar?', ['10.00', '11.00', '12.00'], 1, 'Mei asks for eleven.', 'تطلب مي الحادية عشرة.'], ['tf', 'Yusuf gelmek istemiyor.', false, '“Yusuf da gelmek istiyor.”', '«Yusuf da gelmek istiyor.»'], ['mc', 'Mei ne yapmak istiyor?', ['Vapura binmek', 'Maça gitmek', 'Alışveriş yapmak'], 0, 'She wants to take the ferry and eat simit.', 'تريد ركوب العبّارة وأكل السميت.']]
  },
  listening: {
    title: 'Sinema gişesinde', en: 'At the cinema ticket desk', ar: 'عند شباك تذاكر السينما',
    prep: ['bilet', 'seans', 'öğrenci'],
    lines: [['Erkek', 'İyi akşamlar. İki bilet almak istiyorum.', 'Good evening. I want to buy two tickets.', 'مساء الخير. أريد أن أشتري تذكرتين.'], ['Kadın', 'Hangi seans?', 'Which showing?', 'أي عرض؟'], ['Erkek', 'Saat dokuz seansı, lütfen.', 'The nine o’clock showing, please.', 'عرض الساعة التاسعة من فضلك.'], ['Kadın', 'Önde mi oturmak istiyorsunuz, arkada mı?', 'Do you want to sit at the front or at the back?', 'هل تريد الجلوس في الأمام أم في الخلف؟'], ['Erkek', 'Arkada. Bir öğrenci, bir tam bilet.', 'At the back. One student ticket and one full-price ticket.', 'في الخلف. تذكرة طالب وتذكرة كاملة.'], ['Kadın', 'Üç yüz yirmi lira. İyi seyirler!', 'Three hundred and twenty lira. Enjoy the film!', 'ثلاثمئة وعشرون ليرة. مشاهدة ممتعة!']],
    q: [['mc', 'Seans saat kaçta?', ['19.00', '21.00', '22.00'], 1, 'Dokuz in the evening is 21.00.', 'التاسعة مساءً هي 21:00.'], ['mc', 'Nerede oturmak istiyor?', ['Önde', 'Ortada', 'Arkada'], 2, 'He says “Arkada”.', 'يقول «Arkada».'], ['mc', 'Biletler kaç lira?', ['320', '220', '302'], 0, 'Üç yüz yirmi is 320.', '‏üç yüz yirmi تعني 320.'], ['tf', 'İki öğrenci bileti alıyor.', false, 'One student and one full-price ticket.', 'تذكرة طالب وتذكرة كاملة.']]
  },
  speaking: {
    scene: ['You want to book a hotel room by phone.', 'تريد حجز غرفة في فندق بالهاتف.'],
    dialog: [['Resepsiyonist', 'Deniz Otel, buyurun.'], ['Sen', 'Merhaba, rezervasyon yapmak istiyorum.', 'Say you want to make a reservation.', 'قل إنك تريد الحجز.'], ['Resepsiyonist', 'Tabii. Kaç gece kalmak istiyorsunuz?'], ['Sen', '… gece kalmak istiyorum.', 'Say how many nights.', 'قل كم ليلة.'], ['Resepsiyonist', 'Nasıl bir oda istiyorsunuz?'], ['Sen', 'Sessiz ve … bir oda istiyorum.', 'Describe the room.', 'صف الغرفة.'], ['Resepsiyonist', 'Kahvaltı istiyor musunuz?'], ['Sen', 'Evet, lütfen. / Hayır, istemiyorum, teşekkürler.', 'Answer politely.', 'أجب بأدب.']],
    phrases: [['Maalesef gelemiyorum.', 'Unfortunately I cannot come.', 'للأسف لا أستطيع المجيء.'], ['Neden olmasın?', 'Why not?', 'لمَ لا؟'], ['Sana uyuyor mu?', 'Does it suit you?', 'هل يناسبك؟']],
    prompts: [['Say five things you want to do in Türkiye.', 'اذكر خمسة أشياء تريد فعلها في تركيا.'], ['Invite a friend out and agree on a time.', 'ادعُ صديقًا للخروج واتفقا على وقت.']]
  },
  writing: {
    task: ['Write a message to a friend. Invite them out this weekend, say what you want to do and suggest a time.', 'اكتب رسالة إلى صديق تدعوه للخروج في نهاية الأسبوع، وقل ماذا تريد أن تفعل واقترح وقتًا.'], words: '35–60',
    model: 'Selam Emre! Pazar günü müsait misin? Adalar’a gitmek istiyorum. Orada bisiklete binmek ve balık yemek istiyorum. Yalnız gitmek istemiyorum. Saat dokuzda iskelede buluşmak ister misin? Görüşürüz!',
    phrases: [['… müsait misin?', 'Are you available …?', 'هل أنت متفرغ …؟'], ['… ister misin?', 'Would you like to …?', 'هل تحب أن …؟']],
    check: [['I used -mek/-mak istiyorum at least twice.', 'استخدمت ‎-mek/-mak istiyorum‎ مرتين على الأقل.'], ['I suggested a time and a place.', 'اقترحت وقتًا ومكانًا.'], ['I greeted and said goodbye.', 'بدأت بتحية وختمت بوداع.']]
  }
}]
});
