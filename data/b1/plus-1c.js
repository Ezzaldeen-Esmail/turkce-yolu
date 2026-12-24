/* B1 · 1C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b1-1c', {
tag: 'b1-ken', min: 100, sittings: 3,
can: [['Say what happens while something else is going on', 'أن تقول ماذا يحدث أثناء شيء آخر'], ['Describe your first days in a new place', 'أن تصف أيامك الأولى في مكان جديد'], ['Compare customs without judging', 'أن تقارن بين العادات دون إطلاق أحكام'], ['Say “since we’re here anyway”', 'أن تقول «بما أننا هنا»']],
warm: [
  ['b1-iyordu', ['fill', 'Sen geldin, ben telefonla konuş___.', 'uyordum', 'was, ben', 'konuş-uyor-dum.', 'konuş-uyor-dum.', { stem: 'konuş' }]],
  ['a2-ken', ['tr', 'when I was a child', 'عندما كنت طفلًا', 'çocukken|ben çocukken']],
  ['a2-ar', ['mc', 'Bu otobüs köprüden ___.', ['geçer', 'geçir', 'geçr'], 0, 'One syllable: -er.', 'مقطع واحد: ‎-er.']]
],
intro: {
  title: 'Eve girerken ayakkabı!', en: 'Shoes, when you come in!', ar: 'الحذاء عند دخول البيت!',
  scene: ['Karim visits a Turkish family for the first time. Emre helps him at the door.', 'يزور كريم عائلة تركية لأول مرة ويساعده إمره عند الباب.'],
  lines: [
    ['Emre', 'Eve girerken ayakkabılarımızı çıkarıyoruz.', 'We take our shoes off when we go in.', 'نخلع أحذيتنا عند دخول البيت.'],
    ['Karim', 'Tamam. Bizde de öyle. Ama ben gelirken hediye almayı unuttum!', 'OK. It’s the same with us. But I forgot to buy a present on the way!', 'حسنًا. عندنا كذلك. لكنني نسيت شراء هدية وأنا قادم!'],
    ['Emre', 'Sorun değil. Yemek yerken “Elinize sağlık” demeyi unutma.', 'No problem. Don’t forget to say “Elinize sağlık” while we eat.', 'لا مشكلة. لا تنسَ أن تقول ‏“Elinize sağlık”‎ أثناء الأكل.'],
    ['Karim', 'Çay içerken bardağı nasıl tutuyorum?', 'How do I hold the glass when I drink tea?', 'كيف أمسك الكأس وأنا أشرب الشاي؟'],
    ['Emre', 'Üstünden! Yoksa elin yanar. Ben çocukken çok yaktım.', 'At the top! Otherwise you’ll burn your hand. I did it a lot as a child.', 'من أعلاها! وإلا ستحترق يدك. حرقتها كثيرًا وأنا طفل.'],
    ['Karim', 'Buraya kadar gelmişken büyükannenin fotoğraflarına da bakabilir miyiz?', 'Since I’ve come all this way, can we look at your grandmother’s photos too?', 'بما أنني جئت إلى هنا، هل يمكننا رؤية صور جدتك أيضًا؟']
  ],
  notice: [
    ['mc', 'girerken, yerken, içerken: what does -ken add?', [['while, when', 'أثناء، عندما'], ['because', 'لأن'], ['without', 'دون']], 0, 'girer + ken: while going in.', '‏girer + ken: أثناء الدخول.', { plain: true, pr: '‏girerken, yerken, içerken: ماذا تضيف ‎-ken؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Karim neyi unuttu?', ['Hediyeyi', 'Ayakkabısını', 'Adresi'], 0, 'He forgot to buy a present.', 'نسي شراء هدية.']
  ]
},
rules: [
  { h: ['While: -(I/A)rken', 'أثناء: ‎-(I/A)rken'],
    p: [['Take “he does it” from A2 and add -ken: gelir → gelirken, yapar → yaparken, okur → okurken. Yemek yerken konuşma, don’t talk while eating.', 'خذ صيغة «هو يفعل» من A2 وأضف ‎-ken: ‏gelir ← gelirken، ‏yapar ← yaparken، ‏okur ← okurken.‎ ‏Yemek yerken konuşma‎ لا تتكلم أثناء الأكل.'], ['-ken never changes its vowel and takes no person: Ben gelirken, sen gelirken, biz gelirken.', '‎-ken لا تغير حركتها أبدًا ولا تأخذ ضميرًا: ‏Ben gelirken, sen gelirken, biz gelirken.']],
    parts: [[[['gel', 's', 'come', 'يأتي'], ['ir', 't', 'in general', 'عمومًا'], ['ken', 'n', 'while', 'أثناء']], 'while coming', 'أثناء المجيء']],
    table: { head: ['Verb', 'he does it', 'while doing it'], rows: [['yemek', 'yer', 'yerken'], ['çıkmak', 'çıkar', 'çıkarken'], ['almak', 'alır', 'alırken'], ['yürümek', 'yürür', 'yürürken'], ['çalışmak', 'çalışır', 'çalışırken']] },
    check: [['mc', 'Araba ___ telefona bakma!', ['kullanırken', 'kullanken', 'kullanırkan'], 0, 'kullanır + ken.', '‏kullanır + ken.', { skill: 'form', no: { 'kullanken': ['The middle piece -ır- is missing.', 'ينقص الجزء ‎-ır-.'], 'kullanırkan': ['-ken has only one form.', '‎-ken لها شكل واحد.'] } }]] },
  { h: ['One person or two', 'شخص أو شخصان'],
    p: [['Unlike -ip and -erek, -ken works with two people: Ben çalışırken kardeşim uyuyordu. While I was working, my brother was asleep. The time comes from the last verb.', 'بخلاف ‎-ip و ‎-erek تصلح ‎-ken لشخصين: ‏Ben çalışırken kardeşim uyuyordu‎ بينما كنت أعمل كان أخي نائمًا. والزمن من الفعل الأخير.']],
    pair: [['Ben yemek yaparken o oynuyor.', 'While I cook, he plays.', 'بينما أطبخ يلعب هو.'], ['Ben yemek yaparken o oynuyordu.', 'While I was cooking, he was playing.', 'بينما كنت أطبخ كان هو يلعب.']],
    check: [['mc', 'Mei duş ___ Selin kahvaltı hazırladı.', ['alırken', 'alarak', 'alıp'], 0, 'Two people: only -ken.', 'شخصان: ‎-ken فقط.', { skill: 'two', no: { 'alarak': ['-arak needs the same person twice.', '‎-arak تحتاج الشخص نفسه.'], 'alıp': ['-ıp needs the same person twice.', '‎-ıp تحتاج الشخص نفسه.'] } }]] },
  { h: ['When, or how?', 'متى أم كيف؟'],
    p: [['Yürürken müzik dinlerim: while I walk (when). Yürüyerek gidiyorum: on foot (how). Ask the question and the ending follows.', '‏Yürürken müzik dinlerim: أثناء المشي (متى). ‏Yürüyerek gidiyorum: سيرًا (كيف). اطرح السؤال فتعرف اللاحقة.']],
    check: [['mc', 'Okula ___ bir kedi buldum.', ['giderken', 'giderek', 'gitmeden'], 0, 'When did you find it? On the way.', 'متى وجدتها؟ في الطريق.', { skill: 'two', no: { 'giderek': ['That says how (and also means “more and more”).', 'هذه «كيف»، وتعني أيضًا «أكثر فأكثر».'], 'gitmeden': ['Then you did not go.', 'عندها لم تذهب.'] } }]] },
  { h: ['Since we’re here anyway: -mIşken', 'بما أننا هنا: ‎-mIşken'],
    p: [['Gelmişken, since I’ve come; çıkmışken, since you’re out; hazır başlamışken, now that we’ve started. You use the chance: Markete gitmişken süt de al.', '‏gelmişken بما أنني جئت؛ ‏çıkmışken بما أنك خرجت؛ ‏hazır başlamışken بما أننا بدأنا. تستغل الفرصة: ‏Markete gitmişken süt de al.']],
    check: [['mc', 'We are in Konya for one day. Konya’ya ___ Mevlana Müzesi’ni de görelim.', ['gelmişken', 'gelirken', 'gelmeden'], 0, 'Since we have come.', 'بما أننا جئنا.', { pr: 'نحن في قونية ليوم واحد. ‏Konya’ya ___ Mevlana Müzesi’ni de görelim.', skill: 'mis', no: { 'gelirken': ['That is “on the way to Konya”.', 'هذه «في الطريق إلى قونية».'], 'gelmeden': ['We are there already.', 'نحن هناك أصلًا.'] } }]] },
  { h: ['Just about to: -(y)AcAkken', 'على وشك: ‎-(y)AcAkken'],
    p: [['Tam çıkacakken telefon çaldı: I was just about to leave when the phone rang. Tam + future + -ken, and then a short event.', '‏Tam çıkacakken telefon çaldı: كنت على وشك الخروج حين رن الهاتف. ‏Tam + المستقبل + ‎-ken ثم حدث قصير.']],
    check: [['mc', 'Tam “hayır” ___ fikrimi değiştirdim.', ['diyecekken', 'demişken', 'demeden'], 0, 'About to say it.', 'على وشك قولها.', { skill: 'mis', no: { 'demişken': ['Then you had said it.', 'عندها كنت قد قلتها.'], 'demeden': ['tam needs “about to”.', '‏tam تحتاج «على وشك».'] } }]] }
],
graded: [
  { h: ['1. While', '1. أثناء'], ex: [['Eve dönerken ekmek aldım.', 'I bought bread on my way home.', 'اشتريت الخبز في طريق عودتي.'], ['Yemek yaparken müzik dinlerim.', 'I listen to music while I cook.', 'أستمع إلى الموسيقى أثناء الطبخ.'], ['Merdivenden inerken dikkat et.', 'Be careful when you go down the stairs.', 'انتبه وأنت تنزل الدرج.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Ders çalışırken telefona bakmıyorum.', 'I don’t look at my phone while I study.', 'لا أنظر إلى الهاتف أثناء الدراسة.'], ['Yağmur yağarken dışarı çıkmayalım.', 'Let’s not go out while it’s raining.', 'لا نخرج والمطر يهطل.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Türkiye’ye gelirken yanında ne vardı?', 'What did you have with you when you came to Türkiye?', 'ماذا كان معك وأنت قادم إلى تركيا؟'], ['Sen yokken kim aradı?', 'Who called while you were out?', 'من اتصل وأنت غائب؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— En çok neyi yadırgadın?', 'What did you find strangest?', 'ما أكثر شيء استغربته؟'], ['— Otobüse binerken herkes “Pardon” diyor ama kimse kızmıyor.', 'Everybody says “Pardon” when getting on the bus, but nobody gets angry.', 'يقول الجميع «عفوًا» عند صعود الحافلة ولا أحد يغضب.'], ['— Alıştın mı?', 'Have you got used to it?', 'هل اعتدت؟'], ['— Evet, artık binerken ben de söylüyorum!', 'Yes, now I say it too when I get on!', 'نعم، صرت أقولها أنا أيضًا عند الصعود!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Eski günlüğümü okurken hem güldüm hem de biraz üzüldüm.', 'Reading my old diary I both laughed and felt a little sad.', 'وأنا أقرأ يومياتي القديمة ضحكت وحزنت قليلًا.'], ['Hazır dışarı çıkmışken eczaneye de uğrayıp annemin ilacını alalım.', 'Now that we’re out, let’s stop at the pharmacy too and get my mother’s medicine.', 'بما أننا خرجنا لنمر بالصيدلية أيضًا ونأخذ دواء أمي.']] }
],
later: ['Hediye almayı unuttum; “Elinize sağlık” demeyi unutma. (I forgot to buy … ; don’t forget to say …) The form -mAyI comes in unit 2.', '‏Hediye almayı unuttum.‎ (نسيت شراء هدية.) ‏Demeyi unutma.‎ (لا تنسَ أن تقول.) الصيغة ‎-mAyI تأتي في الوحدة 2.', [['al', 's', 'buy', 'يشتري'], ['ma', 'n', 'buying', 'شراء'], ['yı', 'c', 'the (object)', 'المفعول']]],
coreNote: ['Words for describing a place and its people fairly.', 'كلمات لوصف مكان وأهله بإنصاف.'],
core: [
  { h: ['First impressions', 'الانطباعات الأولى'], w: [['garip', [['garip geldi', 'it seemed strange', 'بدا غريبًا']], [['garip bir ses', 'a strange noise', 'صوت غريب']]], ['tuhaf', [['tuhaftı', 'it was odd', 'كان غريبًا']], [['tuhaf bir soru', 'an odd question', 'سؤال غريب']]], ['büyüleyici', [['büyüleyiciydi', 'it was enchanting', 'كان ساحرًا']], [['büyüleyici bir şehir', 'an enchanting city', 'مدينة ساحرة']]], ['yadırgamak', [['yadırgadım', 'I found it strange', 'استغربت']], [['bir âdeti yadırgamak', 'to find a custom strange', 'استغراب عادة']]], ['dikkat çekmek', [['dikkatimi çekti', 'it caught my attention', 'لفت انتباهي']], [['çok dikkat çekmek', 'to attract much attention', 'لفت الانتباه كثيرًا']]]] },
  { h: ['Culture', 'الثقافة'], w: [['davranış', [['davranışı', 'his behaviour', 'تصرفه']], [['kibar bir davranış', 'polite behaviour', 'تصرف مهذب']]], ['özellik', [['özelliği', 'its feature', 'ميزته']], [['en önemli özellik', 'the most important feature', 'أهم ميزة']]], ['uyum', [['uyum sağladım', 'I adapted', 'تأقلمت']], [['yeni hayata uyum', 'adapting to a new life', 'التأقلم مع حياة جديدة']]], ['etki', [['etkisi', 'its effect', 'تأثيره']], [['iyi bir etki', 'a good effect', 'تأثير جيد']]], ['eğitim', [['eğitimim', 'my education', 'تعليمي']], [['eğitim almak', 'to receive education', 'تلقي التعليم']]]] },
  { h: ['Getting around', 'التنقل'], w: [['ulaşım', [['ulaşımı', 'its transport', 'مواصلاته']], [['toplu ulaşım', 'public transport', 'المواصلات العامة']]], ['adım', [['adım adım', 'step by step', 'خطوة خطوة']], [['ilk adım', 'the first step', 'الخطوة الأولى']]], ['sıkışmak', [['sıkıştık', 'we got stuck', 'علقنا']], [['trafikte sıkışmak', 'to be stuck in traffic', 'العلوق في الازدحام']]]] }
],
extra: [['âdet', 'custom', 'عادة'], ['alışmak', 'to get used to', 'يعتاد'], ['fark etmek', 'to notice; to matter', 'يلاحظ؛ يهم'], ['meğer', 'it turned out that', 'تبيّن أن'], ['uğramak', 'to drop by', 'يمر بـ'], ['bizde', 'in our country', 'عندنا'], ['hazır … -mIşken', 'now that …', 'بما أن …'], ['terlik', 'slippers', 'خف']],
guided: [
  ['match', [['gelirken', 'while coming · أثناء المجيء'], ['gelerek', 'by coming · بالمجيء'], ['gelmişken', 'since he has come · بما أنه جاء'], ['gelecekken', 'about to come · على وشك المجيء'], ['gelmeden', 'without coming · دون أن يأتي']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['mc', 'Dişlerimi ___ musluğu kapatırım.', ['fırçalarken', 'fırçalaken', 'fırçalayarak'], 0, 'While brushing.', 'أثناء التفريش.', { skill: 'form', hint: ['“He brushes” first, then “while”.', '«يفرّش» أولًا ثم «أثناء».'], see: ['Eve dönerken ekmek aldım.', 'I bought bread on my way home.', 'اشتريت الخبز في طريق عودتي.'], no: { 'fırçalaken': ['One letter is missing before -ken.', 'ينقص حرف قبل ‎-ken.'], 'fırçalayarak': ['You do not close the tap by brushing.', 'لا تغلق الصنبور بالتفريش.'] } }],
  ['fill', 'Metroya bin___ken telefonumu düşürdüm.', 'er', 'which piece comes before -ken?', 'One syllable: biner.', 'مقطع واحد: ‏biner.', { stem: 'bin', skill: 'form', hint: ['“He gets on”: bin…', '«هو يركب»: ‏bin…'] }],
  ['order', 'Ben yemek yaparken Emre masayı hazırladı.', 'While I was cooking, Emre laid the table.', 'بينما كنت أطبخ جهز إمره المائدة.', { hint: ['First person and -ken, then the second person.', 'الشخص الأول مع ‎-ken ثم الثاني.'] }],
  ['mc', 'Buraya kadar ___ bir çay içelim.', ['yürümüşken', 'yürürken', 'yürüyecekken'], 0, 'Since we have walked this far.', 'بما أننا مشينا إلى هنا.', { skill: 'mis', hint: ['You are there already and use the chance.', 'أنت هناك أصلًا وتستغل الفرصة.'], no: { 'yürürken': ['Tea while walking?', 'شاي أثناء المشي؟'], 'yürüyecekken': ['Then you have not walked yet.', 'عندها لم تمشِ بعد.'] } }],
  ['fill', 'Tam uyuyacak___ komşu kapıyı çaldı.', 'ken', 'when about to', 'uyuyacak + ken.', '‏uyuyacak + ken.', { skill: 'mis', hint: ['An ending with only one form.', 'لاحقة لها شكل واحد فقط.'] }],
  ['mc', 'Türkçeyi film ___ öğrendim.', ['izleyerek', 'izlerken', 'izlemişken'], 0, 'How: -erek.', 'كيف: ‎-erek.', { skill: 'two', hint: ['When, or how?', 'متى أم كيف؟'], no: { 'izlerken': ['That tells when. It is possible, but “how” is what we ask here.', 'هذه تقول متى. ممكنة لكن السؤال هنا «كيف».'], 'izlemişken': ['That uses a chance.', 'هذه لاستغلال فرصة.'] } }],
  ['mc', 'Sen ___ biri seni sordu.', ['yokken', 'yokkan', 'yoksun'], 0, 'While you were not here.', 'وأنت غائب.', { skill: 'form', hint: ['-ken also goes on yok, var, evde.', '‎-ken تأتي أيضًا على yok و var و evde.'], no: { 'yokkan': ['-ken never changes its vowel.', '‎-ken لا تغير حركتها.'], 'yoksun': ['The link “while” is missing.', 'ينقص الرابط «بينما».'] } }]
],
practice: [
  ['do', 'Join them with -ken', 'اربطهما بـ ‎-ken', 'Eve dönüyordum. Selin’i gördüm.', 'Eve dönerken Selin’i gördüm.|Ben eve dönerken Selin’i gördüm.', 'döner + ken.', '‏döner + ken.', { skill: 'form' }],
  ['do', 'Join them with -ken', 'اربطهما بـ ‎-ken', 'Ben çalışıyordum. Kardeşim uyuyordu.', 'Ben çalışırken kardeşim uyuyordu.', 'çalışır + ken.', '‏çalışır + ken.', { skill: 'two' }],
  ['fill', 'Yemek ye___ken konuşma!', 'r', 'which letter?', 'yer + ken.', '‏yer + ken.', { skill: 'form' }],
  ['fill', 'Alışverişe çıkmış___ bana da su alır mısın?', 'ken', 'since you …', 'çıkmışken.', '‏çıkmışken.', { skill: 'mis' }],
  ['tr', 'on my way to school', 'في طريقي إلى المدرسة', 'okula giderken|ben okula giderken', { skill: 'form' }],
  ['tr', 'Don’t talk on the phone while driving. (sen)', 'لا تتحدث بالهاتف أثناء القيادة.', 'Araba kullanırken telefonla konuşma.|Araba kullanırken telefonda konuşma.', { skill: 'form' }],
  ['tr', 'just as I was about to sleep', 'وأنا على وشك النوم', 'tam uyuyacakken|ben tam uyuyacakken', { skill: 'mis' }],
  ['fix', 'Banyo yapken şarkı söylerim.', 'Banyo yaparken şarkı söylerim.', 'yapar + ken.', '‏yapar + ken.', { skill: 'form' }],
  ['fix', 'Ben okurkenim annem geldi.', 'Ben okurken annem geldi.', 'No person on -ken.', 'لا ضمير على ‎-ken.', { skill: 'form' }],
  ['fix', 'Ben temizlik yaparak o televizyon izledi.', 'Ben temizlik yaparken o televizyon izledi.', 'Two people: -ken.', 'شخصان: ‎-ken.', { skill: 'two' }],
  ['build', 'biz / müze / gez- / yağmur / başla- (geçmiş)', 'Biz müzeyi gezerken yağmur başladı.|Müzeyi gezerken yağmur başladı.|Müze gezerken yağmur başladı.', 'Rain began during your visit.', 'بدأ المطر أثناء زيارتكم.', { skill: 'two' }]
],
dictation: [['Eve dönerken ekmek al.', 'Buy bread on your way home.', 'اشترِ الخبز في طريق عودتك.'], ['Ben çalışırken kardeşim uyuyordu.', 'While I was working my brother was asleep.', 'بينما كنت أعمل كان أخي نائمًا.'], ['Gelmişken müzeyi de gezelim.', 'Since we’ve come, let’s see the museum too.', 'بما أننا جئنا لنزر المتحف أيضًا.']],
readMore: [
  ['mc', 'What shows that Lina now belongs to the city?', [['She gives directions without thinking', 'تصف الطريق دون تفكير'], ['She has more suitcases', 'لديها حقائب أكثر'], ['The city has become small', 'صارت المدينة صغيرة']], 0, '“Yolu düşünmeden tarif ediyordum.”', '«Yolu düşünmeden tarif ediyordum.»', { plain: true, pr: 'ما الذي يدل على أن لينا صارت من أهل المدينة؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Your neighbour brings you food on a plate. What do you do later?', [['return it with something in it', 'تعيده وفيه شيء'], ['return it empty', 'تعيده فارغًا'], ['keep it', 'تحتفظ به']], 0, 'So the plate never goes back empty.', 'لا يعود الطبق فارغًا أبدًا.', { plain: true, pr: 'يحضر لك جارك طعامًا في طبق. ماذا تفعل لاحقًا؟', ask: ['Detail', 'تفصيل'] }]
],
summary: { task: ['Close the text. Write three things Lina learned in her first year, one sentence each with -ken if you can.', 'أغلق النص واكتب ثلاثة أشياء تعلمتها لينا في سنتها الأولى، جملة لكل منها مع ‎-ken إن استطعت.'], model: 'Metroda dururken sağda durmak lazım. Komşunun tabağını geri verirken içine bir şey koyuyoruz. Çay içerken kaşığı bardağın üstüne koymak “yeter” demek.' },
mission: { title: ['My first week here', 'أسبوعي الأول هنا'], task: ['Tell a newcomer about your first week in a new city, school or job: what surprised you, and what you know now. Aloud first, then write.', 'احكِ لقادم جديد عن أسبوعك الأول في مدينة أو مدرسة أو عمل جديد: ماذا فاجأك وماذا تعرف الآن. بصوت عالٍ ثم كتابةً.'],
  steps: [['How you arrived: … gelirken', 'كيف وصلت: ‏… gelirken'], ['Something odd: … yadırgadım', 'شيء غريب: ‏… yadırgadım'], ['A mistake you made, and what you did not know', 'خطأ ارتكبته وما لم تكن تعرفه'], ['The same thing in your country: bizde …', 'الأمر نفسه في بلدك: ‏bizde …'], ['Two pieces of advice with -ken', 'نصيحتان مع ‎-ken']],
  model: 'Ankara’ya gelirken yanımda iki valiz vardı ve hiç Türkçe bilmiyordum. İlk hafta çok şeyi yadırgadım. Dolmuşta giderken arkadakiler bana para verdi, ben de “Teşekkürler” deyip cebime koydum! Herkes güldü. Meğer parayı şoföre uzatmak lazımmış. Bizde herkes kendi öder. Sana iki tavsiye: Dolmuşa binerken bozuk para hazırla. Pazarda gezerken satıcılarla konuş, Türkçeyi en çok orada öğrendim.' },
aloud: ['Eve girerken ayakkabılarımızı çıkarıyoruz.', 'Ben çalışırken o uyuyordu.', 'Gelmişken bir çay içelim.', 'Tam çıkacakken telefon çaldı.'],
auto: { min: 55, need: [['any', 3, 'arken|erken|ırken|irken|urken|ürken|rken|mışken|mişken|yken', '-ken three times', '‎-ken ثلاث مرات'], ['any', 1, 'bizde|bizim', 'bizde', 'bizde']] },
slips: [
  { who: 'ar', bad: 'Ben ve yürürken müzik dinliyorum.', good: 'Yürürken müzik dinliyorum.', why: ['“Wa anā amshī”: no “and”, just -ken.', '«وأنا أمشي»: بلا واو، فقط ‎-ken.'] },
  { who: 'en', bad: 'ne zaman ben gidiyorum okula', good: 'okula giderken', why: ['ne zaman only asks a question.', '‏ne zaman للسؤال فقط.'] },
  { who: 'all', bad: 'bakken, gelken', good: 'bakarken, gelirken', why: ['The -r form comes first.', 'صيغة ‎-r أولًا.'] },
  { who: 'all', bad: 'yaparkan, okurkan', good: 'yaparken, okurken', why: ['-ken never changes.', '‎-ken لا تتغير.'] }
],
test: [
  ['mc', 'Bebek ___ ses çıkarma.', ['uyurken', 'uyuken', 'uyurkan'], 0, 'uyur + ken.', '‏uyur + ken.', { skill: 'form' }],
  ['mc', 'Ablam bana kitap ___ ben uyudum.', ['okurken', 'okuyarak', 'okuyup'], 0, 'Two people.', 'شخصان.', { skill: 'two' }],
  ['mc', 'Bankaya ___ faturayı da öder misin?', ['gitmişken', 'gidecekken', 'gitmeden'], 0, 'Since you’re going there.', 'بما أنك ذاهب.', { skill: 'mis' }],
  ['fill', 'Otobüsten in___ken düştü.', 'er', 'which piece?', 'One syllable: iner.', 'مقطع واحد: ‏iner.', { stem: 'in', skill: 'form' }],
  ['do', 'Join them with -ken', 'اربطهما بـ ‎-ken', 'Yürüyordum. Bir fikir buldum.', 'Yürürken bir fikir buldum.|Ben yürürken bir fikir buldum.', 'yürür + ken.', '‏yürür + ken.', { skill: 'form' }],
  ['do', 'Join them: about to, then an event', 'اربطهما: على وشك ثم حدث', 'Kapıyı kapatmak istedim. O anda kedi içeri girdi.', 'Tam kapıyı kapatacakken kedi içeri girdi.|Kapıyı tam kapatacakken kedi içeri girdi.|Kapıyı kapatacakken kedi içeri girdi.', 'kapatacak + ken.', '‏kapatacak + ken.', { skill: 'mis' }],
  ['tr', 'I listen to music while I work.', 'أستمع إلى الموسيقى أثناء العمل.', 'Çalışırken müzik dinlerim.|Çalışırken müzik dinliyorum.|Ben çalışırken müzik dinlerim.|Ben çalışırken müzik dinliyorum.', { skill: 'form' }],
  ['tr', 'Who called while I was out?', 'من اتصل وأنا غائب؟', 'Ben yokken kim aradı?', { skill: 'two' }],
  ['fix', 'Kahvaltı yaparkenim haberleri okurum.', 'Kahvaltı yaparken haberleri okurum.', 'No person on -ken.', 'لا ضمير على ‎-ken.', { skill: 'form' }],
  ['fix', 'İşe her gün yürürken gidiyorum. (how: on foot)', 'İşe her gün yürüyerek gidiyorum.', 'How: -erek.', 'كيف: ‎-erek.', { skill: 'two' }]
],
recall: [['on my way home', 'في طريقي إلى البيت', 'eve dönerken'], ['Don’t talk while eating. (sen)', 'لا تتكلم أثناء الأكل.', 'Yemek yerken konuşma.'], ['While I was working, he was asleep.', 'بينما كنت أعمل كان نائمًا.', 'Ben çalışırken o uyuyordu.'], ['Since we’ve come, let’s have a tea.', 'بما أننا جئنا لنشرب الشاي.', 'Gelmişken bir çay içelim.'], ['I was just about to leave when the phone rang.', 'كنت على وشك الخروج حين رن الهاتف.', 'Tam çıkacakken telefon çaldı.'], ['while you were out (sen)', 'وأنت غائب', 'sen yokken'], ['It caught my attention.', 'لفت انتباهي.', 'Dikkatimi çekti.']],
skills: { form: ['while: -ken', 'أثناء: ‎-ken'], two: ['two people; when or how', 'شخصان؛ متى أم كيف'], mis: ['since we’re here; about to', 'بما أننا؛ على وشك'] }
});
