/* A1 · 5B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a1-5b', {
tag: 'a1-di', min: 130, sittings: 5,
can: [['Say what you did yesterday, last week, last year', 'أن تقول ماذا فعلت أمس والأسبوع الماضي والسنة الماضية'], ['Ask a friend about the weekend or a holiday', 'أن تسأل صديقًا عن العطلة'], ['Tell a short story in the right order', 'أن تحكي قصة قصيرة بالترتيب'], ['Wish people a happy holiday in Türkiye', 'أن تهنئ الناس بالعيد في تركيا']],
warm: [
  ['a1-loc', ['suf', 'Selin sokak___.', 'ta', ['da', 'de', 'ta', 'te'], 'k is hard: t. The same rule comes back today.', '‏k مهموس: ‏t.‎ القاعدة نفسها تعود اليوم.', { stem: 'sokak' }]],
  ['a1-iyor', ['do', 'Say that it is not so', 'انفِ الجملة', 'Gidiyorum.', 'Gitmiyorum.', 'git- + mi + yor + um.', 'git- + mi + yor + um.']],
  ['a1-acc', ['tr', 'I am calling my mother.', 'أتصل بأمي.', 'Annemi arıyorum.|Ben annemi arıyorum.']]
],
intro: {
  title: 'Hafta sonu ne yaptın?', en: 'What did you do at the weekend?', ar: 'ماذا فعلت في عطلة الأسبوع؟',
  scene: ['Monday morning at the office. Elif looks fresh, Burak looks very tired.', 'صباح الاثنين في المكتب. تبدو أليف نشيطة وبوراك متعبًا جدًا.'],
  lines: [
    ['Elif', 'Günaydın Burak! Hafta sonu ne yaptın?', 'Good morning Burak! What did you do at the weekend?', 'صباح الخير بوراك! ماذا فعلت في العطلة؟'],
    ['Burak', 'Hiç dinlenmedim! Cumartesi kardeşim taşındı, ona yardım ettim.', 'I didn’t rest at all! My brother moved house on Saturday, and I helped him.', 'لم أرتح أبدًا! انتقل أخي إلى بيت جديد يوم السبت وساعدته.'],
    ['Elif', 'Zor muydu?', 'Was it hard?', 'هل كان صعبًا؟'],
    ['Burak', 'Çok! Asansör çalışmadı. Dördüncü kata buzdolabı taşıdık!', 'Very! The lift didn’t work. We carried a fridge up to the fourth floor!', 'جدًا! لم يعمل المصعد. حملنا ثلاجة إلى الطابق الرابع!'],
    ['Elif', 'Olamaz! Pazar günü ne yaptın?', 'Oh no! What did you do on Sunday?', 'غير معقول! وماذا فعلت يوم الأحد؟'],
    ['Burak', 'On iki saat uyudum. Sen?', 'I slept for twelve hours. You?', 'نمت اثنتي عشرة ساعة. وأنتِ؟'],
    ['Elif', 'Arkadaşlarımla Adalar’a gittim. Bisiklete bindik, dondurma yedik.', 'I went to the Islands with my friends. We rode bikes and ate ice cream.', 'ذهبت إلى الجزر مع صديقاتي. ركبنا الدراجات وأكلنا المثلجات.']
  ],
  notice: [
    ['mc', 'yaptın, yardım ettim, çalışmadı, gittik: what is the same in all of them?', [['a t or d with a vowel after the verb', 'حرف t أو d مع حركة بعد الفعل'], ['-yor', '-yor'], ['-mek', '-mek']], 0, 't or d + vowel: it is finished. After it comes a very short person ending.', '‏t أو d مع حركة: انتهى الفعل. ثم لاحقة شخص قصيرة جدًا.', { plain: true, pr: '‏yaptın, yardım ettim, çalışmadı, gittik: ما المشترك بينها؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Burak pazar günü ne yaptı?', ['Uyudu.', 'Taşındı.', 'Bisiklete bindi.'], 0, '“On iki saat uyudum.”', '«On iki saat uyudum.»', { no: { 'Taşındı.': ['That was his brother, on Saturday.', 'هذا أخوه يوم السبت.'], 'Bisiklete bindi.': ['That was Elif.', 'هذه أليف.'] } }]
  ]
},
rules: [
  { h: ['Finished, and I know it', 'انتهى وأنا أعرفه'],
    p: [['Use -DI for something that is over and that you know yourself: Dün annemi aradım, I called my mother yesterday.', 'استخدم ‎-DI لشيء انتهى وتعرفه بنفسك: ‏Dün annemi aradım‎ اتصلت بأمي أمس.'], ['For news you only heard there is another past, which comes in A2. Until then -DI is fine for everything.', 'للأخبار التي سمعتها فقط توجد صيغة ماضٍ أخرى تأتي في A2، وحتى ذلك الوقت تكفي ‎-DI.'], ['Words that go with it: dün (yesterday), geçen hafta (last week), iki gün önce (two days ago), bu sabah (this morning).', 'كلمات ترافقها: ‏dün أمس، geçen hafta الأسبوع الماضي، iki gün önce قبل يومين، bu sabah هذا الصباح.']],
    check: [['mc', 'Which word fits? ___ sinemaya gittik.', ['Dün', 'Yarın', 'Şimdi'], 0, 'gittik is finished: yesterday.', '‏gittik انتهى: أمس.', { pr: 'أي كلمة تناسب؟ ‏___ sinemaya gittik.', skill: 'use' }]] },
  { h: ['Eight forms, two old rules', 'ثمانية أشكال وقاعدتان قديمتان'],
    p: [['Vowel: ı, i, u or ü, like the last vowel. Consonant: t after f, s, t, k, ç, ş, h, p, otherwise d. gel-di, al-dı, gör-dü, oku-du; iç-ti, yap-tı, uç-tu, düş-tü.', 'الحركة: ı أو i أو u أو ü مثل آخر حركة. الحرف: ‏t بعد f, s, t, k, ç, ş, h, p وإلا d. ‏gel-di, al-dı, gör-dü, oku-du; iç-ti, yap-tı, uç-tu, düş-tü.'], ['Nothing narrows here: başla-dı, bekle-di.', 'لا تضيق الحركات هنا: ‏başla-dı, bekle-di.']],
    parts: [[[['iç', 's', 'drink', 'شرب'], ['ti', 't', 'finished', 'انتهى'], ['m', 'e', 'I', 'أنا']], 'I drank', 'شربت'], [[['otur', 's', 'sit', 'جلس'], ['du', 't', 'finished', 'انتهى'], ['k', 'e', 'we', 'نحن']], 'we sat', 'جلسنا']],
    build: { ends: ['dı', 'di', 'du', 'dü', 'tı', 'ti', 'tu', 'tü'], words: [['gel', 'di'], ['yap', 'tı'], ['oku', 'du'], ['gör', 'dü'], ['iç', 'ti'], ['uç', 'tu'], ['bekle', 'di'], ['başla', 'dı'], ['düş', 'tü']] },
    check: [['suf', 'Selin dün çok yorul___.', 'du', ['dı', 'du', 'tu', 'dü'], 'yorul-: u, and l is not hard.', 'yorul-: حركة u و l ليس مهموسًا.', { stem: 'yorul', skill: 'form', hint: ['Two questions: last vowel, last letter.', 'سؤالان: آخر حركة وآخر حرف.'] }]] },
  { h: ['Short person endings', 'لواحق شخص قصيرة'],
    p: [['Here the persons are short: -m, -n, –, -k, -nIz, -lAr. Be careful with “we”: gittik, not gittiyiz.', 'هنا اللواحق قصيرة: ‎-m, -n, –, -k, -nIz, -lAr.‎ انتبه إلى «نحن»: ‏gittik وليس gittiyiz.']],
    table: { head: ['', 'gelmek', 'yapmak'], rows: [['ben', 'geldim', 'yaptım'], ['sen', 'geldin', 'yaptın'], ['o', 'geldi', 'yaptı'], ['biz', 'geldik', 'yaptık'], ['siz', 'geldiniz', 'yaptınız'], ['onlar', 'geldiler', 'yaptılar']] },
    check: [['mc', 'Annem ve ben dün pazara ___.', ['gittik', 'gittiler', 'gittim'], 0, 'My mother and I: we, -k.', 'أمي وأنا: نحن، ‎-k.', { skill: 'who', no: { 'gittiler': ['That is they. You were there too.', 'هذه «هم»، وأنت كنت معها.'], 'gittim': ['That is only I.', 'هذه «أنا» فقط.'] } }]] },
  { h: ['Not and question', 'النفي والسؤال'],
    p: [['Not: -mA before -DI: gel-me-dim, yap-ma-dım. After -ma or -me it is always d.', 'النفي: ‎-mA قبل ‎-DI: ‏gel-me-dim, yap-ma-dım.‎ وبعد ‎-ma أو ‎-me دائمًا d.'], ['Question: mI comes at the very end and takes no person: Geldin mi? Gördünüz mü? This is different from -Iyor.', 'السؤال: ‏mI في آخر الجملة بلا لاحقة شخص: ‏Geldin mi? Gördünüz mü?‎ وهذا يختلف عن ‎-Iyor.']],
    pair: [['Geliyor musun?', 'now: the person is on mu', 'الآن: الشخص على mu'], ['Geldin mi?', 'past: the person is on the verb', 'الماضي: الشخص على الفعل']],
    check: [['mc', 'You ask a friend: did you eat?', ['Yemek yedin mi?', 'Yemek yedi misin?', 'Yemek yiyor musun?'], 0, 'yedin, then mi.', '‏yedin ثم mi.', { pr: 'تسأل صديقًا: هل أكلت؟', skill: 'ask', no: { 'Yemek yedi misin?': ['In the past the person stays on the verb.', 'في الماضي تبقى لاحقة الشخص على الفعل.'], 'Yemek yiyor musun?': ['That is “are you eating?”.', 'هذه «هل تأكل الآن؟».'] } }]] },
  { h: ['Was and were', 'كان وكنت'],
    p: [['With nouns and adjectives the same ending: Güzeldi. (It was nice.) Hastaydım. (I was ill.) Evdeydik. (We were at home.) After a vowel y comes in between. You will study this fully in A2; for now learn these three.', 'مع الأسماء والصفات اللاحقة نفسها: ‏Güzeldi.‎ (كان جميلًا) ‏Hastaydım.‎ (كنت مريضًا) ‏Evdeydik.‎ (كنا في البيت). وبعد حركة نضع y. ستدرسها كاملة في A2، فاحفظ الآن هذه الثلاث.']],
    check: [['mc', '— Film nasıldı? — ___', ['Çok güzeldi.', 'Çok güzel yaptı.', 'Çok güzelim.'], 0, 'It was very nice.', 'كان جميلًا جدًا.', { skill: 'was' }]] }
],
graded: [
  { h: ['1. Yesterday', '1. أمس'], ex: [['Dün erken yattım.', 'I went to bed early yesterday.', 'نمت باكرًا أمس.'], ['Bu sabah kahve içtim.', 'I drank coffee this morning.', 'شربت القهوة هذا الصباح.'], ['Uçak saat onda kalktı.', 'The plane left at ten.', 'أقلعت الطائرة في العاشرة.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Ödevimi yapmadım.', 'I didn’t do my homework.', 'لم أكتب واجبي.'], ['Otobüs gelmedi.', 'The bus didn’t come.', 'لم تأتِ الحافلة.'], ['Onu görmedik.', 'We didn’t see him.', 'لم نره.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Nereye gittiniz?', 'Where did you go?', 'إلى أين ذهبتم؟'], ['Filmi beğendin mi?', 'Did you like the film?', 'هل أعجبك الفيلم؟'], ['Kim aradı?', 'Who called?', 'من اتصل؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Bayramın kutlu olsun!', 'Happy holiday!', 'عيدك مبارك!'], ['— Teşekkürler, seninki de! Ne yaptınız?', 'Thanks, you too! What did you do?', 'شكرًا، وعيدك أيضًا! ماذا فعلتم؟'], ['— Dedemi ziyaret ettik, el öptük, baklava yedik.', 'We visited my grandfather, kissed his hand and ate baklava.', 'زرنا جدي وقبّلنا يده وأكلنا البقلاوة.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Önce uçağı kaçırdık, sonra otobüsle gittik.', 'First we missed the plane, then we went by bus.', 'فاتتنا الطائرة أولًا ثم ذهبنا بالحافلة.'], ['Dün çok çalıştım ama ödevim hâlâ bitmedi.', 'I worked a lot yesterday, but my homework is still not finished.', 'عملت كثيرًا أمس لكن واجبي لم ينتهِ بعد.']] }
],
later: ['Hastaydım, onun için gelemedim. (I was ill, so I couldn’t come.) Keep it as one useful excuse; the ending -emedim comes in A2.', '‏Hastaydım, onun için gelemedim‎ (كنت مريضًا فلم أستطع المجيء). احفظها عذرًا جاهزًا، واللاحقة ‎-emedim تأتي في A2.', [['hasta', 's', 'ill', 'مريض'], ['y', 'n', 'linking letter', 'حرف وصل'], ['dı', 't', 'was', 'كان'], ['m', 'e', 'I', 'أنا']]],
coreNote: ['Learn each verb in the past, with “I” or “we”.', 'احفظ كل فعل بالماضي مع «أنا» أو «نحن».'],
core: [
  { h: ['Holidays', 'الأعياد'], w: [['kutlamak', [['bayramı kutladık', 'we celebrated the holiday', 'احتفلنا بالعيد']], [['doğum günü kutlamak', 'to celebrate a birthday', 'الاحتفال بعيد ميلاد']]], ['ziyaret etmek', [['teyzemi ziyaret ettim', 'I visited my aunt', 'زرت خالتي']], [['hastayı ziyaret etmek', 'to visit an ill person', 'زيارة المريض']]], ['davet etmek', [['bizi davet etti', 'he invited us', 'دعانا']], [['yemeğe davet etmek', 'to invite for a meal', 'الدعوة إلى الطعام']]]] },
  { h: ['Telling a story', 'رواية قصة'], w: [['beğenmek', [['filmi beğendim', 'I liked the film', 'أعجبني الفيلم']], [['çok beğenmek', 'to like a lot', 'الإعجاب كثيرًا']]], ['bozulmak', [['araba bozuldu', 'the car broke down', 'تعطلت السيارة']], [['telefonum bozuldu', 'my phone broke', 'تعطل هاتفي']]], ['zaman geçirmek', [['ailemle zaman geçirdim', 'I spent time with my family', 'قضيت وقتًا مع عائلتي']], [['güzel zaman geçirmek', 'to have a nice time', 'قضاء وقت جميل']]]] }
],
extra: [['dün', 'yesterday', 'أمس'], ['geçen hafta', 'last week', 'الأسبوع الماضي'], ['iki gün önce', 'two days ago', 'قبل يومين'], ['hiç', 'at all', 'أبدًا / إطلاقًا'], ['nasıldı? güzeldi', 'how was it? it was nice', 'كيف كان؟ كان جميلًا'], ['taşınmak, taşımak', 'to move house, to carry', 'ينتقل، يحمل'], ['kaçırmak', 'to miss (a bus)', 'يفوته (الحافلة)'], ['Olamaz!', 'Oh no! It can’t be!', 'غير معقول!'], ['Bayramınız kutlu olsun!', 'Happy holiday!', 'عيدكم مبارك!']],
sets: [
  { h: ['Religious and national holidays', 'الأعياد الدينية والوطنية'], from: 'baklava', to: 'resmi', tip: ['Begin with baklava, bayramlık, harçlık, kutlama and yılbaşı. The rest is for reading.', 'ابدأ بـ baklava و bayramlık و harçlık و kutlama و yılbaşı، والباقي للقراءة.'], opt: true },
  { h: ['People and things', 'الناس والأشياء'], from: 'geveze', to: 'hayvanat bahçesi', tip: ['For the third sitting.', 'للجلسة الثالثة.'] },
  { h: ['Verbs for your story', 'أفعال لقصتك'], from: 'kutlamak', to: 'benzemek', tip: ['The heart of the lesson. Say each one about yourself: kutladım, öptüm …', 'قلب الدرس. قل كل فعل عن نفسك: ‏kutladım, öptüm …'] }
],
guided: [
  ['match', [['ben', 'gördüm'], ['sen', 'gördün'], ['o', 'gördü'], ['biz', 'gördük'], ['siz', 'gördünüz']], 'Match the person with the form.', 'صل الضمير بالصيغة.'],
  ['suf', 'Dün akşam bir film izle___m.', 'di', ['di', 'ti', 'dı', 'dü'], 'izle- ends in e: di.', 'تنتهي izle- بـ e: ‏di.', { stem: 'izle', skill: 'form', hint: ['Last vowel e; does it end in a hard consonant?', 'آخر حركة e؛ وهل تنتهي بحرف مهموس؟'], see: ['Dün geldim.', 'I came yesterday.', 'جئت أمس.'] }],
  ['suf', 'Çocuk parkta düş___.', 'tü', ['dü', 'tü', 'tu', 'ti'], 'düş-: ü, and ş is hard.', 'düş-: حركة ü و ş مهموس.', { stem: 'düş', skill: 'form', hint: ['Is ş in Fıstıkçı Şahap?', 'هل ş في Fıstıkçı Şahap؟'], see: ['Çay içtim.', 'I drank tea.', 'شربت الشاي.'] }],
  ['mc', 'Biz dün evde ___.', ['kaldık', 'kaldıyız', 'kalıyoruz'], 0, 'biz: -k.', '‏biz: ‎-k.', { skill: 'who', hint: ['What is the short ending for biz?', 'ما اللاحقة القصيرة لـ biz؟'], no: { 'kaldıyız': ['In the past “we” is only -k.', 'في الماضي «نحن» هي ‎-k فقط.'], 'kalıyoruz': ['That is now. The sentence says dün.', 'هذا الآن، والجملة تقول dün.'] } }],
  ['fill', 'Hafta sonu hiç dinlen___dim.', 'me', 'not', 'dinlen- + me + di + m.', 'dinlen- + me + di + m.', { skill: 'not', hint: ['hiç asks for a “not”.', '‏hiç تحتاج إلى نفي.'] }],
  ['order', 'Geçen yaz ailemle denize gittik.', 'Last summer we went to the sea with my family.', 'ذهبنا الصيف الماضي مع عائلتي إلى البحر.', { hint: ['Time first, verb last.', 'الوقت أولًا والفعل أخيرًا.'] }],
  ['mc', 'Anahtarı ___?', ['buldun mu', 'buldu musun', 'buluyor mu'], 0, 'buldun, then mu.', '‏buldun ثم mu.', { skill: 'ask', hint: ['In the past, where is the person?', 'أين لاحقة الشخص في الماضي؟'], no: { 'buldu musun': ['That mixes past and present.', 'هذا خلط بين الماضي والحاضر.'], 'buluyor mu': ['That is present, about him or her.', 'هذا حاضر عن هو/هي.'] } }],
  ['order', 'Toplantı ne kadar sürdü?', 'How long did the meeting last?', 'كم استغرق الاجتماع؟', { hint: ['The question word stands before the verb.', 'أداة السؤال قبل الفعل.'] }]
],
practice: [
  ['fill', 'Dün gece çok geç ___. (yat-, ben)', 'yattım', '-DI', 'yat- + tı + m.', 'yat- + tı + m.', { skill: 'form' }],
  ['fill', 'Teyzem bize çay ___. (yap-)', 'yaptı', '-DI', 'yap- + tı.', 'yap- + tı.', { skill: 'form' }],
  ['fill', 'Siz bayramda ne ___? (ye-)', 'yediniz', '-DI', 'ye- + di + niz.', 'ye- + di + niz.', { skill: 'who' }],
  ['do', 'Say that it happened yesterday', 'قل إنه حدث أمس (dün)', 'Annemi arıyorum.', 'Dün annemi aradım.|Annemi dün aradım.', 'ara- + dı + m.', 'ara- + dı + m.', { skill: 'form' }],
  ['do', 'Say that it did not happen', 'قل إنه لم يحدث', 'Ders çalıştım.', 'Ders çalışmadım.', 'çalış- + ma + dı + m.', 'çalış- + ma + dı + m.', { skill: 'not' }],
  ['do', 'Ask your friend if it happened', 'اسأل صديقك هل حدث ذلك', 'Ödevini yaptın.', 'Ödevini yaptın mı?', 'mI at the end.', '‏mI في الآخر.', { skill: 'ask' }],
  ['tr', 'We visited my grandfather last week.', 'زرنا جدي الأسبوع الماضي.', 'Geçen hafta dedemi ziyaret ettik.|Biz geçen hafta dedemi ziyaret ettik.|Dedemi geçen hafta ziyaret ettik.', { skill: 'who' }],
  ['tr', 'What did you do yesterday? (sen)', 'ماذا فعلت أمس؟', 'Dün ne yaptın?|Sen dün ne yaptın?', { skill: 'ask' }],
  ['fix', 'Dün çok yorgunum.', 'Dün çok yorgundum.', 'It was: yorgun + du + m.', 'كنت: ‏yorgun + du + m.', { skill: 'was' }],
  ['fix', 'Kahve içdim.', 'Kahve içtim.', 'ç is hard: t.', '‏ç مهموس: ‏t.', { skill: 'form' }],
  ['build', 'biz / geçen yıl / İzmir / git-', 'Biz geçen yıl İzmir’e gittik.|Geçen yıl İzmir’e gittik.', 'Say where you went last year.', 'قل إلى أين ذهبتم السنة الماضية.', { skill: 'who' }]
],
dictation: [['Dün ne yaptın?', 'What did you do yesterday?', 'ماذا فعلت أمس؟'], ['Otobüs gelmedi.', 'The bus didn’t come.', 'لم تأتِ الحافلة.'], ['Filmi çok beğendik.', 'We liked the film a lot.', 'أعجبنا الفيلم كثيرًا.']],
readMore: [
  ['mc', 'What surprised Yusuf?', [['The grandfather gave him pocket money too', 'أعطاه الجد عيدية أيضًا'], ['Nobody was at home', 'لم يكن أحد في البيت'], ['He had to cook', 'كان عليه أن يطبخ']], 0, '“Ben çocuk değilim”, but nobody listened.', '«Ben çocuk değilim» لكن لم يستمع أحد.', { plain: true, pr: 'ما الذي فاجأ يوسف؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Why didn’t he eat in the evening?', [['He was full of baklava', 'شبع من البقلاوة'], ['He was ill', 'كان مريضًا'], ['He was fasting', 'كان صائمًا']], 0, 'Beş ev, beş tabak baklava!', '‏Beş ev, beş tabak baklava!', { plain: true, pr: 'لماذا لم يأكل مساءً؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text and tell the holiday in three sentences: before breakfast, after breakfast, in the evening.', 'أغلق النص واحكِ العيد في ثلاث جمل: قبل الفطور، بعد الفطور، مساءً.'], model: 'Sabah herkes erken kalktı. Kahvaltıdan sonra komşuları ziyaret ettiler. Akşam Yusuf annesini aradı.' },
mission: { title: ['One day I remember', 'يوم أتذكره'], task: ['Tell about one day in the past: a holiday, a trip, or simply yesterday. Speak for one minute.', 'احكِ عن يوم مضى: عيد أو رحلة أو أمس فقط. تكلم دقيقة.'],
  steps: [['When was it, and with whom?', 'متى كان ومع من؟'], ['Where did you go?', 'إلى أين ذهبت؟'], ['Three things you did: önce, sonra, sonra', 'ثلاثة أشياء فعلتها: ‏önce, sonra, sonra'], ['One thing that went wrong or that you did not do', 'شيء لم ينجح أو لم تفعله'], ['How was it?', 'كيف كان؟']],
  model: 'Geçen bayram ailemle dedemin evine gittik. Önce kahvaltı yaptık, sonra komşuları ziyaret ettik, sonra parkta yürüdük. Fotoğraf çekmedim çünkü telefonum bozuldu. Ama çok güzeldi!' },
aloud: ['Hafta sonu ne yaptın?', 'Hiç dinlenmedim!', 'Filmi beğendin mi?', 'Bayramınız kutlu olsun!'],
auto: { min: 30, need: [['any', 1, 'önce', 'önce', 'önce'], ['any', 1, 'sonra', 'sonra', 'sonra'], ['any', 1, 'dün|geçen|yıl|hafta|bayramda|bayram', 'a time word', 'كلمة زمن']] },
slips: [
  { who: 'ar', bad: 'Ben gittim dün sinemaya.', good: 'Dün sinemaya gittim.', why: ['The verb comes last.', 'الفعل في آخر الجملة، بعكس العربية.'] },
  { who: 'en', bad: 'Geldim mi dün?', good: 'Dün geldin mi?', why: ['The verb keeps its person, then mi.', 'يحتفظ الفعل بلاحقة الشخص ثم mi.'] },
  { who: 'all', bad: 'Biz gittikiz.', good: 'Biz gittik.', why: ['“We” is only -k here.', '«نحن» هنا ‎-k فقط.'] },
  { who: 'all', bad: 'Dün gelmiyorum.', good: 'Dün gelmedim.', why: ['Yesterday is over: -DI.', 'أمس انتهى: ‎-DI.'] },
  { who: 'all', bad: 'yapdım', good: 'yaptım', why: ['p is hard: t.', '‏p مهموس: ‏t.'] }
],
test: [
  ['suf', 'Tren çok geç gel___.', 'di', ['dı', 'di', 'ti', 'dü'], 'gel-: e, and l is not hard.', 'gel-: حركة e و l ليس مهموسًا.', { stem: 'gel', skill: 'form' }],
  ['suf', 'Kuşlar uç___.', 'tu', ['du', 'tu', 'tı', 'tü'], 'uç-: u, and ç is hard.', 'uç-: حركة u و ç مهموس.', { stem: 'uç', skill: 'form' }],
  ['fill', 'Biz dün müzeyi ___. (gez-)', 'gezdik', '-DI', 'gez- + di + k.', 'gez- + di + k.', { skill: 'who' }],
  ['fill', 'Ben bu haberi ___. (duy-, not)', 'duymadım', '-mADI', 'duy- + ma + dı + m.', 'duy- + ma + dı + m.', { skill: 'not' }],
  ['mc', '— Çorbayı ___? — Evet, çok lezzetliydi.', ['beğendiniz mi', 'beğendi misiniz', 'beğeniyor musunuz'], 0, 'beğendiniz, then mi.', '‏beğendiniz ثم mi.', { skill: 'ask' }],
  ['do', 'Say that it happened yesterday', 'قل إنه حدث أمس (dün)', 'Parkta koşuyoruz.', 'Dün parkta koştuk.|Parkta dün koştuk.', 'koş- + tu + k.', 'koş- + tu + k.', { skill: 'form' }],
  ['tr', 'I didn’t understand.', 'لم أفهم.', 'Anlamadım.|Ben anlamadım.', { skill: 'not' }],
  ['tr', 'Did you see Selin? (sen)', 'هل رأيت سيلين؟', 'Selin’i gördün mü?|Sen Selin’i gördün mü?', { skill: 'ask' }],
  ['fix', 'Çocuklar pasta yedik.', 'Çocuklar pasta yedi.|Çocuklar pasta yediler.', 'The children: they.', 'الأطفال: هم.', { skill: 'who' }],
  ['fix', 'Dün hava çok güzel.', 'Dün hava çok güzeldi.', 'It was: güzeldi.', 'كان: ‏güzeldi.', { skill: 'was' }]
],
recall: [['I went, you went, we went', 'ذهبتُ، ذهبتَ، ذهبنا', 'gittim, gittin, gittik'], ['What did you do? (sen)', 'ماذا فعلت؟', 'Ne yaptın?'], ['I didn’t sleep.', 'لم أنم.', 'Uyumadım.'], ['Did you like it? (sen)', 'هل أعجبك؟', 'Beğendin mi?'], ['It was very nice.', 'كان جميلًا جدًا.', 'Çok güzeldi.'], ['last week', 'الأسبوع الماضي', 'geçen hafta'], ['Happy holiday! (siz)', 'عيدكم مبارك!', 'Bayramınız kutlu olsun!']],
skills: { use: ['finished or not', 'انتهى أم لا'], form: ['the form of -DI', 'شكل ‎-DI'], who: ['which person', 'أي شخص'], not: ['saying no', 'النفي'], ask: ['asking', 'السؤال'], was: ['was and were', 'كان وكنت'] }
});
