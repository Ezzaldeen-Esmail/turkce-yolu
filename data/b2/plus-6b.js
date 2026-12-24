/* B2 · 6B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b2-6b', {
tag: 'b2-da', min: 100, sittings: 4,
can: [['Write da / de correctly: joined or apart', 'أن تكتب da / de صحيحًا: متصلة أو منفصلة'], ['Say both … and, whether … or not', 'أن تقول «كلاهما» و«سواء … أم لا»'], ['Understand irony: Gel de inanma!', 'أن تفهم السخرية: ‏Gel de inanma!'], ['Tell how somebody overcame a difficulty', 'أن تحكي كيف تغلب شخص على صعوبة']],
warm: [
  ['a1-loc', ['mc', 'Kitap çanta___.', ['da', 'ta', 'de'], 0, 'çanta: a, soft → -da.', 'çanta: حركة a ← ‎-da.', { no: { 'ta': ['-ta only after f s t k ç ş h p.', '‎-ta فقط بعد f s t k ç ş h p.'], 'de': ['The last vowel is a.', 'آخر حركة هي a.'] } }]],
  ['b1-sa-bile', ['fill', 'Yorgun olsa___ da geliyorum. (ben)', 'm', 'ending, ben', 'olsa-m da.', 'olsa-m da.', { stem: 'olsa' }]],
  ['b2-mademki', ['tr', 'Luckily nothing happened.', 'لحسن الحظ لم يحدث شيء.', 'Neyse ki bir şey olmadı.|Neyse ki hiçbir şey olmadı.']]
],
intro: {
  title: 'Ben de istiyorum!', en: 'I want some too!', ar: 'أنا أيضًا أريد!',
  scene: ['In front of an ice-cream stall in Maraş. The seller is famous for his tricks with the long spoon.', 'أمام كشك بوظة في مرعش. البائع مشهور بحيله بالملعقة الطويلة.'],
  lines: [
    ['Dondurmacı', 'Buyurun, gelin de tadına bakın!', 'Come along, come and taste it!', 'تفضلوا، تعالوا وتذوقوا!'],
    ['Lina', 'Bana çikolatalı. Karim, sen de ister misin?', 'Chocolate for me. Karim, do you want some too?', 'لي بالشوكولاتة. كريم، هل تريد أنت أيضًا؟'],
    ['Karim', 'Ben de istiyorum. Çikolatalı da olsun, fıstıklı da!', 'I want some too. Both chocolate and pistachio!', 'أنا أيضًا أريد. بالشوكولاتة وبالفستق أيضًا!'],
    ['Dondurmacı', 'Al! … Aldın mı? Hop, bende kaldı!', 'Take it! … Got it? Oops, it stayed with me!', 'خذ! … هل أخذتها؟ هوب، بقيت عندي!'],
    ['Karim', 'Alsam da almasam da param sende kalacak, değil mi?', 'Whether I get it or not, my money will stay with you, won’t it?', 'سواء أخذتها أم لا، سيبقى مالي عندك، أليس كذلك؟'],
    ['Lina', 'Gel de gülme!', 'Try not to laugh!', 'وكيف لا نضحك!']
  ],
  notice: [
    ['mc', '“Ben de istiyorum” / “bende kaldı”. What is the difference?', [['me too / with me', 'أنا أيضًا / عندي'], ['with me / me too', 'عندي / أنا أيضًا'], ['no difference', 'لا فرق']], 0, 'Apart: too. Joined: a place.', 'منفصلة: أيضًا. متصلة: مكان.', { plain: true, pr: '\u200e“Ben de istiyorum” / “bende kaldı”.\u200e ما الفرق؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Karim hangi dondurmayı istiyor?', ['Hem çikolatalı hem fıstıklı', 'Sadece fıstıklı', 'Hiçbirini'], 0, '“Çikolatalı da olsun, fıstıklı da!”', '«Çikolatalı da olsun, fıstıklı da!»']
  ]
},
rules: [
  { h: ['Two different da', 'اثنتان مختلفتان من da'],
    p: [['Apart, only da / de: “too”. Ben de geldim. Joined, da / de / ta / te: a place. Bende para yok. Test: leave it out. If the sentence still works, write it apart.', 'منفصلة، da / de فقط: «أيضًا». ‏Ben de geldim.‎ متصلة، da / de / ta / te: مكان. ‏Bende para yok.‎ اختبار: احذفها، فإن بقيت الجملة صحيحة فاكتبها منفصلة.']],
    pair: [['Ev de güzel.', 'The house is nice too.', 'البيت جميل أيضًا.'], ['Evde kimse yok.', 'There is nobody at home.', 'لا أحد في البيت.']],
    check: [['mc', '___ seni seviyorum.', ['Ben de', 'Bende', 'Ben te'], 0, 'me too: apart.', 'أنا أيضًا: منفصلة.', { skill: 'spell', no: { 'Bende': ['That is “with me, on me”.', 'هذه «عندي، معي».'], 'Ben te': ['Apart it is never te.', 'المنفصلة لا تكون te أبدًا.'] } }]] },
  { h: ['Which word does it touch?', 'أي كلمة تؤكد؟'],
    p: [['da stands right after the word that is added: Ali de geldi (Ali too). Ali eve de geldi (to the house too). Ali eve geldi de … (he came, and then …).', 'تقف da مباشرة بعد الكلمة المضافة: ‏Ali de geldi (علي أيضًا). ‏Ali eve de geldi (إلى البيت أيضًا). ‏Ali eve geldi de … (أتى ثم …).']],
    check: [['mc', 'She speaks Arabic, and Turkish too: Arapça biliyor, ___', ['Türkçe de biliyor.', 'Türkçe biliyor da.', 'o da Türkçe biliyor.'], 0, 'Turkish is what is added.', 'التركية هي المضافة.', { pr: 'تعرف العربية والتركية أيضًا: ‏Arapça biliyor, ___', skill: 'use', no: { 'Türkçe biliyor da.': ['Then a new thought begins.', 'عندها تبدأ فكرة جديدة.'], 'o da Türkçe biliyor.': ['Then she too, like somebody else.', 'عندها هي أيضًا مثل شخص آخر.'] } }]] },
  { h: ['Twice: both … and, neither … nor', 'مرتين: كلاهما، ولا أحد منهما'],
    p: [['Annem de babam da öğretmen, both my mother and my father. With a negative verb: Annem de babam da gelmedi, neither came.', '‏Annem de babam da öğretmen أمي وأبي كلاهما معلمان. ومع فعل منفي: ‏Annem de babam da gelmedi لم يأتِ أي منهما.']],
    check: [['mc', 'Çayı ___ kahveyi ___ seviyorum.', ['da / de', 'de / da', 'ta / te'], 0, 'çayı: ı → da; kahveyi: i → de.', 'çayı: ‏da؛ ‏kahveyi: ‏de.', { skill: 'use', no: { 'de / da': ['Look at the last vowel of each word.', 'انظر إلى آخر حركة في كل كلمة.'], 'ta / te': ['Apart it is only da / de.', 'المنفصلة da / de فقط.'] } }]] },
  { h: ['Whether … or not: -sA da -mAsA da', 'سواء … أم لا: ‎-sA da -mAsA da'],
    p: [['İstesen de istemesen de geliyoruz, whether you like it or not. The second verb is negative; the result stays the same.', '‏İstesen de istemesen de geliyoruz شئت أم أبيت. الفعل الثاني منفي والنتيجة لا تتغير.']],
    check: [['mc', 'Yağmur yağsa da ___ pikniğe gideceğiz.', ['yağmasa da', 'yağmıyor da', 'yağmadı da'], 0, 'whether it rains or not.', 'سواء أمطرت أم لا.', { skill: 'use', no: { 'yağmıyor da': ['The second half needs -sA too.', 'النصف الثاني يحتاج ‎-sA أيضًا.'], 'yağmadı da': ['The second half needs -sA too.', 'النصف الثاني يحتاج ‎-sA أيضًا.'] } }]] },
  { h: ['Irony: Gel de inanma!', 'السخرية: ‏Gel de inanma!'],
    p: [['Order + de + negative order: Gel de inanma! How could one not believe it! Gör de şaşırma! And the seller’s Al da pişman ol!, just try to regret it. After a verb twice: Konuştu da konuştu, he talked and talked.', 'أمر + de + أمر منفي: ‏Gel de inanma!‎ وكيف لا تصدق! ‏Gör de şaşırma!‎ ونداء البائع ‏Al da pişman ol!‎ اشترِ واندم إن استطعت. وبعد فعل مكرر: ‏Konuştu da konuştu تكلم وتكلم.']],
    check: [['mc', '“Bu manzarayı gör de âşık olma!” The speaker …', [['loves the view', 'معجب بالمنظر'], ['forbids love', 'يمنع الحب'], ['sees nothing', 'لا يرى شيئًا']], 0, 'How could you not fall in love!', 'كيف لا تقع في الحب!', { plain: true, pr: '\u200e“Bu manzarayı gör de âşık olma!”\u200e المتكلم …', skill: 'irony', no: { 'forbids love': ['The words look like an order, but the voice says the opposite.', 'الكلمات تبدو أمرًا والنبرة تقول العكس.'] } }]] }
],
graded: [
  { h: ['1. too', '1. أيضًا'], ex: [['Ben de geldim.', 'I came too.', 'أتيت أنا أيضًا.'], ['Annem de geliyor.', 'My mother is coming too.', 'أمي قادمة أيضًا.'], ['Bana da anlat!', 'Tell me too!', 'احكِ لي أنا أيضًا!']] },
  { h: ['2. both, whether', '2. كلاهما، سواء'], ex: [['Türkçeyi de Arapçayı da iyi konuşur.', 'He speaks both Turkish and Arabic well.', 'يتكلم التركية والعربية كلتيهما جيدًا.'], ['İstesen de istemesen de yarın geliyoruz.', 'Whether you like it or not, we’re coming tomorrow.', 'سنأتي غدًا شئت أم أبيت.']] },
  { h: ['3. Questions and irony', '3. أسئلة وسخرية'], ex: [['Ne oldu da ağlıyorsun?', 'What happened that you’re crying?', 'ماذا حدث حتى تبكي؟'], ['Gel de inanma!', 'How could one not believe it!', 'وكيف لا تصدق!']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Bu karpuz tatlı mı?', 'Is this watermelon sweet?', 'هل هذا البطيخ حلو؟'], ['— Ye de gör abla! Bal gibi!', 'Eat and see, sister! Like honey!', 'كلي وانظري يا أختي! كالعسل!'], ['— Tatlı olmazsa geri getiririm.', 'If it isn’t sweet I’ll bring it back.', 'إن لم يكن حلوًا فسأعيده.'], ['— Getir, ikimiz de yeriz!', 'Do, we’ll both eat it!', 'أحضريه نأكله كلانا!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Zor da olsa bu işi bitireceğim, sana da göstereceğim.', 'Even if it’s hard I’ll finish this job, and I’ll show you too.', 'سأنهي هذا العمل وإن كان صعبًا، وسأُريك أنت أيضًا.'], ['Hem okudu hem çalıştı; ailesine de baktı, hayallerinden de vazgeçmedi.', 'He both studied and worked; he looked after his family and didn’t give up his dreams either.', 'درس وعمل؛ واعتنى بعائلته ولم يتخلَّ عن أحلامه أيضًا.']] }
],
coreNote: ['Two groups matter most: effort and success, and the kind words of the street.', 'مجموعتان هما الأهم: الجهد والنجاح، وكلمات الشارع اللطيفة.'],
core: [
  { h: ['Effort and success', 'الجهد والنجاح'], w: [['gayret', [['gayretli', 'hard-working', 'مجتهد']], [['büyük bir gayretle', 'with great effort', 'بجهد كبير']]], ['mücadele', [['mücadelesi', 'his struggle', 'كفاحه']], [['mücadele etmek', 'to struggle', 'يكافح']]], ['onur', [['onurlu', 'honourable', 'شريف']], [['onur duymak', 'to feel honoured', 'يتشرف']]], ['üstesinden gelmek', [['üstesinden geldi', 'he overcame it', 'تغلب عليه']], [['zorlukların üstesinden gelmek', 'to overcome difficulties', 'التغلب على الصعوبات']]], ['takdir etmek', [['takdir ediyorum', 'I appreciate it', 'أقدّر ذلك']], [['emeği takdir etmek', 'to appreciate the effort', 'تقدير الجهد']]]] },
  { h: ['Kind words of the street', 'كلمات الشارع اللطيفة'], w: [['ağzına layık', [['ağzınıza layık', 'just right for you (polite)', 'يليق بكم']], [['ağzına layık bir çorba', 'a delicious soup', 'حساء لذيذ']]], ['Uğurlar olsun!', [['uğurlu', 'lucky', 'جالب للحظ']], [['Uğurlar olsun!', 'Have a good journey!', 'رافقتك السلامة!']]], ['Yolun açık olsun!', [['Yolunuz açık olsun!', 'polite form', 'الصيغة المهذبة']], [['Yolun açık olsun!', 'May your path be open!', 'طريقك مفتوح!']]]] },
  { h: ['Everyday verbs', 'أفعال يومية'], w: [['azarlamak', [['azarladı', 'he told him off', 'وبّخه']], [['çocuğu azarlamak', 'to tell the child off', 'توبيخ الطفل']]], ['yakınmak', [['yakınıyor', 'he complains', 'يتذمر']], [['gürültüden yakınmak', 'to complain about noise', 'التذمر من الضجيج']]], ['kova', [['bir kova su', 'a bucket of water', 'دلو ماء']], [['kovayı doldurmak', 'to fill the bucket', 'ملء الدلو']]]] }
],
extra: [['da / de (ayrı)', 'too, also (apart)', 'أيضًا (منفصلة)'], ['hem … hem (de)', 'both … and', 'كلا … و …'], ['fark etmez', 'it makes no difference', 'لا فرق'], ['tezgâh', 'stall, counter', 'بسطة، منصة'], ['pazarlık', 'bargaining', 'مساومة'], ['çırak', 'apprentice', 'صبي متدرب'], ['usta', 'master', 'أسطى'], ['hayırlı olsun', 'may it bring you luck', 'مبارك']],
sets: [
  { h: ['People, effort, honour', 'الناس والجهد والكرامة'], from: 'kaptan', to: 'azar', tip: ['Begin with gayret, mücadele and onur.', 'ابدأ بـ ‏gayret, mücadele و onur.'] },
  { h: ['Things from the house and the market', 'أشياء من البيت والسوق'], from: 'doruk', to: 'pürüzsüz', opt: true, tip: ['A list to look things up in.', 'قائمة للرجوع إليها.'] },
  { h: ['Sayings and good wishes', 'تعابير وأمنيات'], from: 'üstesinden gelmek', to: 'Yolun açık olsun!', tip: ['For the third sitting. One of them is rude: Cehennem ol! Understand it, but don’t say it.', 'للجلسة الثالثة. إحداها وقحة: ‏Cehennem ol!‎ افهمها ولا تقلها.'] },
  { h: ['Verbs', 'أفعال'], from: 'azarlamak', to: 'sıvazlamak', tip: ['For the last sitting.', 'للجلسة الأخيرة.'] }
],
guided: [
  ['match', [['Ben de geldim.', 'I came too. · أتيت أنا أيضًا.'], ['Bende yok.', 'I haven’t got it. · ليس عندي.'], ['Ben de yokum.', 'Count me out too. · أنا أيضًا لست معكم.'], ['Gelsem de gelmesem de …', 'whether I come or not … · سواء أتيت أم لا …'], ['Gel de gülme!', 'Try not to laugh! · وكيف لا تضحك!']], 'Match the sentence with its meaning.', 'صل الجملة بمعناها.'],
  ['mc', 'Anahtar ___ mi, ___ mi?', ['sende / bende', 'sen de / ben de', 'sen te / ben te'], 0, 'with you, with me: joined.', 'عندك، عندي: متصلة.', { skill: 'spell', hint: ['Where is the key? A place.', 'أين المفتاح؟ مكان.'], see: ['Evde kimse yok.', 'There is nobody at home.', 'لا أحد في البيت.'], no: { 'sen de / ben de': ['That is “you too, me too”.', 'هذه «أنت أيضًا، أنا أيضًا».'], 'sen te / ben te': ['There is no such word.', 'لا توجد كلمة كهذه.'] } }],
  ['mc', 'Sinemaya gidiyoruz, ___ gel!', ['sen de', 'sende', 'senden'], 0, 'you too: apart.', 'أنت أيضًا: منفصلة.', { skill: 'spell', hint: ['Leave it out: “sen gel” works.', 'احذفها: ‏“sen gel” صحيحة.'], no: { 'sende': ['That is “with you”.', 'هذه «عندك».'], 'senden': ['That is “from you”.', 'هذه «منك».'] } }],
  ['fill', 'Kedim ___ köpeğim de çok yaşlı.', 'de', 'both … and', 'kedim: i → de.', 'kedim: حركة i ← ‏de.', { skill: 'use', hint: ['It comes twice.', 'تأتي مرتين.'] }],
  ['order', 'İstesen de istemesen de bu toplantıya gideceksin.', 'Whether you want to or not, you’ll go to this meeting.', 'ستذهب إلى هذا الاجتماع شئت أم أبيت.', { hint: ['The positive half first.', 'النصف المثبت أولًا.'] }],
  ['fill', 'Bilsem de bilme___ de sonuç aynı.', 'sem', 'whether … or not', 'bilme-sem.', 'bilme-sem.', { stem: 'bilme', skill: 'use', hint: ['The same form as the first half.', 'صيغة النصف الأول نفسها.'] }],
  ['mc', '“Bu fiyata al da pişman ol!” The seller means …', [['You won’t regret it', 'لن تندم'], ['You will regret it', 'ستندم'], ['Don’t buy it', 'لا تشترِ']], 0, 'Just try to regret it!', 'اندم إن استطعت!', { plain: true, pr: '\u200e“Bu fiyata al da pişman ol!”\u200e يقصد البائع …', skill: 'irony', hint: ['Would a seller say the opposite?', 'هل يقول بائع العكس؟'], no: { 'You will regret it': ['Then nobody would buy.', 'عندها لن يشتري أحد.'], 'Don’t buy it': ['He is a seller!', 'إنه بائع!'] } }],
  ['fill', 'Akşam annem telefonda konuştu ___ konuştu, iki saat sürdü.', 'da', 'talked and talked', 'konuştu: u → da.', 'konuştu: حركة u ← ‏da.', { skill: 'irony', hint: ['It stands between two equal verbs.', 'تقف بين فعلين متساويين.'] }]
],
practice: [
  ['do', 'Add “too” to Selin', 'أضف «أيضًا» إلى سيلين', 'Selin yüzüyor.', 'Selin de yüzüyor.', 'Selin: i → de, apart.', '‏Selin: حركة i ← ‏de منفصلة.', { skill: 'use' }],
  ['do', 'Say “both … and”', 'قل «كلاهما»', 'Ali geldi. Can geldi.', 'Ali de Can da geldi.', 'de … da.', '‏de … da.', { skill: 'use' }],
  ['do', 'Say “whether … or not” (sen)', 'قل «سواء … أم لا»', 'gel- / Ben gidiyorum.', 'Gelsen de gelmesen de ben gidiyorum.|Gelsen de gelmesen de gidiyorum.|Sen gelsen de gelmesen de ben gidiyorum.', 'gelsen de gelmesen de.', '‏gelsen de gelmesen de.', { skill: 'use' }],
  ['fill', 'Paran ben___ kalsın, yarın veririm.', 'de', 'with me (joined)', 'ben-de.', 'ben-de.', { stem: 'ben', skill: 'spell' }],
  ['fill', 'Bu kadar güzel yemeği gör ___ yeme!', 'de', 'irony', 'gör: ö → de.', 'gör: حركة ö ← ‏de.', { skill: 'irony' }],
  ['tr', 'I want some too.', 'أنا أيضًا أريد.', 'Ben de istiyorum.|Ben de isterim.', { skill: 'spell' }],
  ['tr', 'Both my mother and my father are doctors.', 'أمي وأبي كلاهما طبيبان.', 'Annem de babam da doktor.|Hem annem hem babam doktor.|Annem de doktor, babam da.', { skill: 'use' }],
  ['tr', 'What happened that you’re crying? (sen)', 'ماذا حدث حتى تبكي؟', 'Ne oldu da ağlıyorsun?', { skill: 'irony' }],
  ['fix', 'Bende seni özledim.', 'Ben de seni özledim.', 'me too: apart.', 'أنا أيضًا: منفصلة.', { skill: 'spell' }],
  ['fix', 'Kitap ta aldım.', 'Kitap da aldım.', 'Apart it is only da / de.', 'المنفصلة da / de فقط.', { skill: 'spell' }],
  ['fix', 'Param sen de kaldı. (you have it)', 'Param sende kaldı.', 'A place: joined.', 'مكان: متصلة.', { skill: 'spell' }],
  ['build', 'kar / yağ- / yağ- (−) / okul / açık (… da … da)', 'Kar yağsa da yağmasa da okul açık.', 'The school is open whatever the weather.', 'المدرسة مفتوحة مهما كان الطقس.', { skill: 'use' }]
],
dictation: [['Ben de seni özledim.', 'I missed you too.', 'أنا أيضًا اشتقت إليك.'], ['Anahtar sende mi?', 'Have you got the key?', 'هل المفتاح معك؟'], ['İstesen de istemesen de geliyoruz.', 'Whether you like it or not, we’re coming.', 'سنأتي شئت أم أبيت.']],
readMore: [
  ['mc', 'Why does Recep Usta repeat the old man’s question?', [['It once opened his own mouth', 'لأنه فتح فمه هو ذات يوم'], ['He wants to sell the apple', 'يريد بيع التفاحة'], ['He has forgotten his own words', 'نسي كلماته']], 0, '“Nasıl, tatlı mı?”: now he is the master.', '«Nasıl, tatlı mı?»: صار هو الأسطى الآن.', { plain: true, pr: 'لماذا يكرر الأسطى رجب سؤال العجوز؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', '“Taçsız kral” means that he is …', [['respected without a title', 'محترم دون لقب'], ['a real king', 'ملك حقيقي'], ['poor and sad', 'فقير وحزين']], 0, 'In the market everybody loves him.', 'الجميع يحبه في السوق.', { plain: true, pr: '\u200e“Taçsız kral”\u200e يعني أنه …', ask: ['A phrase in its context', 'عبارة في سياقها'] }]
],
summary: { task: ['Close the text. Tell Recep Usta’s life in five sentences, with three da / de.', 'أغلق النص. احكِ حياة الأسطى رجب في خمس جمل مع da / de ثلاث مرات.'], model: 'Recep Usta sekiz yaşına kadar konuşmamış; annesi de babası da çok üzülmüş. Bir karpuzcu ona bir dilim karpuz vermiş, o da konuşmaya başlamış. Gençliğinde dükkân da kamyon da kaybetti. Radyo işini kabul etmedi, pazara döndü. Şimdi konuşmayan bir çocuğa da elma uzatıyor.' },
mission: { title: ['In spite of everything', 'رغم كل شيء'], task: ['Tell about somebody you know who overcame a difficulty. Aloud first, then in writing. Check every da / de.', 'احكِ عن شخص تعرفه تغلب على صعوبة. بصوت عالٍ أولًا ثم كتابةً. وراجع كل da / de.'],
  steps: [['Who, and what the difficulty was', 'مَن هو وما الصعوبة'], ['Two things at once: … da … da', 'أمران معًا: ‏… da … da'], ['What people said', 'ماذا قال الناس'], ['Whether … or not: -sA da -mAsA da', 'سواء … أم لا: ‎-sA da -mAsA da'], ['Where the person is today', 'أين هو اليوم']],
  model: 'Dayım Samir otuz yaşında görme yetisini kaybetti. İşini de arabasını da bırakmak zorunda kaldı. Herkes “Artık evde otur” dedi. O ise mutfağa girdi ve kokularla yemek yapmayı öğrendi. “Görsem de görmesem de soğan ağlatıyor” diye şaka yapıyordu. Önce komşulara pişirdi, sonra küçük bir lokanta açtı. Bugün lokantasında ben de çalışıyorum. Bir çorbasını iç de âşık olma! Ona nasıl başardığını soranlara hep aynı cevabı veriyor: “Tuzunu denemeden vazgeçme.”' },
aloud: ['Ben de geliyorum!', 'Anahtar sende mi, bende mi?', 'İstesen de istemesen de geliyoruz.', 'Gel de inanma!'],
auto: { min: 65, need: [['any', 3, 'da|de', 'da / de three times', 'da / de ثلاث مرات'], ['end', 2, 'sa|se|sem|sam|sen|san|sek|sak', '-sA da -mAsA da', '‎-sA da -mAsA da']] },
slips: [
  { who: 'ar', bad: 'Bende geliyorum.', good: 'Ben de geliyorum.', why: ['“Anā ayḍan” is two words, in Turkish too.', '«أنا أيضًا» كلمتان، وفي التركية كذلك.'] },
  { who: 'en', bad: 'Ben istiyorum de.', good: 'Ben de istiyorum.', why: ['“Too” stands at the end in English, after the word itself in Turkish.', '«أيضًا» تقف في التركية بعد الكلمة نفسها.'] },
  { who: 'all', bad: 'Kitap ta, Ahmet te', good: 'Kitap da, Ahmet de', why: ['Apart: never ta / te.', 'منفصلة: لا ta / te أبدًا.'] },
  { who: 'all', bad: 'Ali’de geldi.', good: 'Ali de geldi.', why: ['No apostrophe: it is a word of its own.', 'بلا فاصلة عليا: هي كلمة مستقلة.'] }
],
test: [
  ['mc', 'Pasta çok güzel. ___ bir dilim alabilir miyim?', ['Ben de', 'Bende', 'Beni de'], 0, 'I too: apart.', 'أنا أيضًا: منفصلة.', { skill: 'spell' }],
  ['mc', 'Telefonum ___ kaldı, geri dönüyorum.', ['ofiste', 'ofis te', 'ofis de'], 0, 'A place: joined, and -te after s.', 'مكان: متصلة و ‎-te بعد s.', { skill: 'spell' }],
  ['mc', 'Ucuz ___ olsa pahalı ___ olsa alacağım.', ['da / da', 'de / de', 'ta / da'], 0, 'ucuz: u → da; pahalı: ı → da.', 'ucuz: ‏da؛ ‏pahalı: ‏da.', { skill: 'use' }],
  ['mc', '“Hadi gel de uyu bu gürültüde!” means …', [['One can’t sleep here', 'لا يمكن النوم هنا'], ['Come and sleep', 'تعال ونم'], ['The noise has stopped', 'توقف الضجيج']], 0, 'Irony.', 'سخرية.', { plain: true, pr: 'معنى \u200e“Hadi gel de uyu bu gürültüde!”\u200e هو …', skill: 'irony' }],
  ['fill', 'Bana ___ bir çay lütfen!', 'da', 'too', 'bana: a → da.', 'bana: حركة a ← ‏da.', { skill: 'use' }],
  ['do', 'Say “neither … nor”', 'قل «لا هذا ولا ذاك»', 'Annem gelmedi. Babam gelmedi.', 'Annem de babam da gelmedi.', 'de … da + negative.', '‏de … da + نفي.', { skill: 'use' }],
  ['tr', 'Whether he comes or not, we’ll start.', 'سنبدأ سواء أتى أم لا.', 'Gelse de gelmese de başlayacağız.|O gelse de gelmese de başlayacağız.|Gelse de gelmese de başlarız.', { skill: 'use' }],
  ['tr', 'I missed you too. (sen)', 'أنا أيضًا اشتقت إليك.', 'Ben de seni özledim.', { skill: 'spell' }],
  ['fix', 'Evde güzel, bahçede. (they are both nice)', 'Ev de güzel, bahçe de.', 'the house too, the garden too: apart.', 'البيت أيضًا والحديقة أيضًا: منفصلة.', { skill: 'spell' }],
  ['fix', 'Ahmet’te doktor olmak istiyor.', 'Ahmet de doktor olmak istiyor.', 'Ahmet too: de, apart.', 'أحمد أيضًا: ‏de منفصلة.', { skill: 'spell' }]
],
recall: [['I missed you too. (sen)', 'أنا أيضًا اشتقت إليك.', 'Ben de seni özledim.'], ['Have you got the key? (sen)', 'هل المفتاح معك؟', 'Anahtar sende mi?'], ['Whether you like it or not, we’re coming. (sen)', 'سنأتي شئت أم أبيت.', 'İstesen de istemesen de geliyoruz.'], ['Both my mother and my father are teachers.', 'أمي وأبي كلاهما معلمان.', 'Annem de babam da öğretmen.'], ['How could one not believe it!', 'وكيف لا تصدق!', 'Gel de inanma!'], ['to overcome difficulties', 'التغلب على الصعوبات', 'zorlukların üstesinden gelmek'], ['Have a good journey!', 'رافقتك السلامة!', 'Uğurlar olsun!']],
skills: { spell: ['joined or apart', 'متصلة أم منفصلة'], use: ['too, both, whether', 'أيضًا، كلاهما، سواء'], irony: ['irony', 'السخرية'] }
});
