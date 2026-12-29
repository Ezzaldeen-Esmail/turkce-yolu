/* B1 · 6B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b1-6b', {
tag: 'b1-inca', min: 100, sittings: 4,
can: [['Say “when …, …”', 'أن تقول «عندما …، …»'], ['Say “as soon as”', 'أن تقول «ما إن … حتى»'], ['Choose between when, while and after', 'أن تختار بين عندما وأثناء وبعد'], ['Compare generations of a family', 'أن تقارن أجيال العائلة']],
warm: [
  ['b1-ken', ['mc', 'Yemek ___ televizyon izlemeyiz.', ['yerken', 'yiyip', 'yeyken'], 0, 'at the same time.', 'في الوقت نفسه.', { no: { 'yiyip': ['That is “eat and then”.', 'هذه «نأكل ثم».'], 'yeyken': ['After a verb: -(A/I)r + ken, yer-ken.', 'بعد الفعل: ‎-(A/I)r + ken‎، ‏yer-ken.'] } }]],
  ['b1-sart', ['tr', 'If you come home early … (sen)', 'إن أتيت إلى البيت مبكرًا …', 'Eve erken gelirsen']],
  ['b1-istes', ['suf', 'Dün dedem___ dertleştik.', 'le', ['le', 'la', 'i', 'e'], 'dedem: e.', 'dedem: حركة e.', { stem: 'dedem' }]]
],
intro: {
  title: 'Eve varınca ara!', en: 'Call when you get home!', ar: 'اتصل عندما تصل إلى البيت!',
  scene: ['At the door, after Sunday lunch. Emre’s mother always says the same three things.', 'عند الباب بعد غداء الأحد. تقول أم إمره دائمًا الأشياء الثلاثة نفسها.'],
  lines: [
    ['Anne', 'Eve varınca ara, tamam mı?', 'Call when you get home, all right?', 'اتصل عندما تصل إلى البيت، حسنًا؟'],
    ['Emre', 'Tamam anne. Varır varmaz ararım.', 'All right, Mum. I’ll call as soon as I arrive.', 'حسنًا أمي. سأتصل فور وصولي.'],
    ['Anne', 'Geçen hafta aramayınca çok merak ettim.', 'Last week, when you didn’t call, I was very worried.', 'الأسبوع الماضي قلقت كثيرًا عندما لم تتصل.'],
    ['Emre', 'Eve girer girmez uyudum, özür dilerim.', 'I fell asleep as soon as I got in, sorry.', 'نمت فور دخولي البيت، أعتذر.'],
    ['Anne', 'Acıkınca bu börekleri ısıt. Hava soğuyunca da montunu giy!', 'When you get hungry heat up these böreks. And when it gets cold put your coat on!', 'عندما تجوع سخّن هذا البورك. وعندما يبرد الجو البس معطفك!'],
    ['Emre', 'Anne, ben otuz yaşındayım …', 'Mum, I’m thirty …', 'أمي، عمري ثلاثون سنة …']
  ],
  notice: [
    ['mc', '“Varınca ararım” / “Varır varmaz ararım”. What is the difference?', [['The second is immediate', 'الثانية فورية'], ['The first is a question', 'الأولى سؤال'], ['The second is in the past', 'الثانية ماضية']], 0, 'as soon as I arrive.', 'فور وصولي.', { plain: true, pr: '\u200e“Varınca ararım” / “Varır varmaz ararım”.\u200e ما الفرق؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Emre geçen hafta neden aramadı?', ['Hemen uyudu.', 'Telefonu yoktu.', 'Annesine kızdı.'], 0, '“Eve girer girmez uyudum.”', '«Eve girer girmez uyudum.»']
  ]
},
rules: [
  { h: ['When: -(y)IncA', 'عندما: ‎-(y)IncA'],
    p: [['Put -ınca / -ince / -unca / -ünce on the bare verb: gelince, when … comes. No person, no tense: both come from the main verb. After a vowel: y (okuyunca, bekleyince).', 'ضع ‎-ınca / -ince / -unca / -ünce على الفعل المجرد: ‏gelince عندما يأتي. بلا شخص ولا زمن، فكلاهما من الفعل الرئيسي. وبعد الحركة: ‏y (okuyunca, bekleyince).'], ['One action opens the door for the next: Eve gelince ararım / aradım / ara!', 'فعل يفتح الباب للتالي: ‏Eve gelince ararım / aradım / ara!']],
    parts: [[[['gel', 's', 'come', 'يأتي'], ['ince', 'n', 'when', 'عندما']], 'when … comes', 'عندما يأتي']],
    build: { ends: ['ınca', 'ince', 'unca', 'ünce', 'yınca', 'yince', 'yunca', 'yünce'], words: [['al', 'ınca'], ['bit', 'ince'], ['dur', 'unca'], ['gör', 'ünce'], ['oku', 'yunca'], ['bekle', 'yince']] },
    check: [['mc', 'Öğretmen sınıfa ___ herkes sustu.', ['girince', 'girdince', 'girer'], 0, 'Put -ince straight on gir.', 'أضف ‎-ince إلى gir مباشرة.', { skill: 'when', no: { 'girdince': ['No past before -ince.', 'لا ماضي قبل ‎-ince.'], 'girer': ['The link is missing.', 'ينقص الرابط.'] } }]] },
  { h: ['Two people, and “not”', 'شخصان، والنفي'],
    p: [['Another person? Name them: Sen gelince başlarız, we’ll start when you come. Not: -mayınca / -meyince, often a reason: Sen gelmeyince merak ettim, when (= because) you didn’t come I worried.', 'شخص آخر؟ اذكره: ‏Sen gelince başlarız نبدأ عندما تأتي. والنفي: ‎-mayınca / -meyince وغالبًا سبب: ‏Sen gelmeyince merak ettim لما لم تأتِ قلقت.']],
    check: [['mc', 'Cevap ___ tekrar yazdım.', ['gelmeyince', 'gelince', 'gelmeyen'], 0, 'No answer came.', 'لم يأتِ جواب.', { skill: 'when', no: { 'gelince': ['Then an answer came.', 'عندها جاء جواب.'], 'gelmeyen': ['That form is for describing a noun.', 'هذه الصيغة لوصف اسم.'] } }]] },
  { h: ['As soon as: -(A/I)r -mAz', 'ما إن: ‎-(A/I)r -mAz'],
    p: [['The verb twice: aorist, then its negative. Biter bitmez, as soon as … ends; alır almaz, uyanır uyanmaz, okur okumaz. Never a person: Gelir gelmez uyudum.', 'الفعل مرتين: المضارع العام ثم نفيه. ‏Biter bitmez ما إن ينتهي؛ ‏alır almaz, uyanır uyanmaz, okur okumaz.‎ ولا شخص أبدًا: ‏Gelir gelmez uyudum.']],
    check: [['b1-irmaz', ['mc', 'Ben eve ___ duş aldım.', ['girer girmez', 'girerim girmem', 'girmez girer'], 0, 'No person; first +, then −.', 'بلا شخص؛ الإثبات أولًا ثم النفي.', { skill: 'soon', no: { 'girerim girmem': ['The person comes only in aldım.', 'الشخص يأتي في aldım فقط.'], 'girmez girer': ['The other way round.', 'العكس هو الصحيح.'] } }]]] },
  { h: ['when, while, after', 'عندما، أثناء، بعد'],
    p: [['Kapıyı açınca: the door opens, then something happens. Kapıyı açarken: during it. Kapıyı açtıktan sonra: afterwards, in order.', '‏Kapıyı açınca: ينفتح الباب ثم يحدث شيء. ‏Kapıyı açarken: أثناء ذلك. ‏Kapıyı açtıktan sonra: بعده بالترتيب.']],
    pair: [['Yemek yiyince uykum geliyor.', 'When I’ve eaten I get sleepy.', 'عندما آكل أشعر بالنعاس.'], ['Yemek yerken uyudum.', 'I fell asleep while eating.', 'نمت وأنا آكل.']],
    check: [['mc', 'Araba ___ telefonla konuşma!', ['kullanırken', 'kullanınca', 'kullanır kullanmaz'], 0, 'during it: -ken.', 'أثناء ذلك: ‎-ken.', { skill: 'when', no: { 'kullanınca': ['That is a first step, then another.', 'هذه خطوة تتبعها أخرى.'], 'kullanır kullanmaz': ['That is “as soon as”.', 'هذه «ما إن».'] } }]] },
  { h: ['olunca and … gelince', '‏olunca و … gelince'],
    p: [['With nouns, var and yok: olunca. Akşam olunca, when evening comes; param olunca, when I have money. And bana gelince: as for me.', 'مع الأسماء و var و yok: ‏olunca.‎ ‏Akşam olunca عندما يحل المساء؛ ‏param olunca عندما يكون لدي مال. أما bana gelince فتعني «أما أنا».']],
    check: [['mc', 'Yaz ___ köye gideriz.', ['olunca', 'varınca', 'yaz yazmaz'], 0, 'when summer comes.', 'عندما يأتي الصيف.', { skill: 'when', no: { 'varınca': ['That is “when … arrives” at a place.', 'هذه «عند الوصول» إلى مكان.'], 'yaz yazmaz': ['That would be from yazmak, to write.', 'هذه من yazmak «يكتب».'] } }]] }
],
graded: [
  { h: ['1. When', '1. عندما'], ex: [['Eve gelince beni ara.', 'Call me when you get home.', 'اتصل بي عندما تصل إلى البيت.'], ['Seni görünce çok sevindim.', 'I was very happy when I saw you.', 'فرحت كثيرًا عندما رأيتك.'], ['Akşam olunca hava soğuyor.', 'When evening comes it gets cold.', 'عندما يحل المساء يبرد الجو.']] },
  { h: ['2. When … not', '2. عندما … لا'], ex: [['Sen gelmeyince merak ettim.', 'When you didn’t come I was worried.', 'لما لم تأتِ قلقت.'], ['Otobüs gelmeyince taksiye bindik.', 'When the bus didn’t come we took a taxi.', 'لما لم تأتِ الحافلة ركبنا تاكسي.']] },
  { h: ['3. As soon as', '3. ما إن'], ex: [['Ders biter bitmez kantine koştuk.', 'As soon as the lesson ended we ran to the canteen.', 'ما إن انتهى الدرس حتى ركضنا إلى المقصف.'], ['Haberi alır almaz seni aradım.', 'I called you as soon as I got the news.', 'اتصلت بك فور تلقي الخبر.'], ['Uyanır uyanmaz telefona mı bakıyorsun?', 'Do you look at your phone as soon as you wake up?', 'هل تنظر إلى الهاتف فور استيقاظك؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Büyüyünce ne olacaksın?', 'What will you be when you grow up?', 'ماذا ستصبح عندما تكبر؟'], ['— Dedem gibi balıkçı.', 'A fisherman like Grandpa.', 'صياد سمك مثل جدي.'], ['— Peki deniz fırtınalı olunca?', 'And when the sea is stormy?', 'وعندما يهيج البحر؟'], ['— O zaman evde balık yerim!', 'Then I’ll eat fish at home!', 'عندها آكل السمك في البيت!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['İnsan yaşlanınca daha az uyur ama daha çok hatırlar.', 'When people get old they sleep less but remember more.', 'عندما يكبر الإنسان ينام أقل لكنه يتذكر أكثر.'], ['İşe başlar başlamaz evlendiler, çocukları olunca da daha büyük bir eve taşındılar.', 'They married as soon as they started work, and when they had children they moved to a bigger home.', 'تزوجا فور بدء العمل، وعندما رُزقا بأطفال انتقلا إلى بيت أكبر.']] }
],
coreNote: ['The word list of this unit is long. Begin with these ten; the rest is in sets.', 'قائمة كلمات هذه الوحدة طويلة. ابدأ بهذه، والبقية في مجموعات.'],
core: [
  { h: ['Family', 'العائلة'], w: [['sülale', [['bütün sülale', 'the whole clan', 'العائلة الكبيرة كلها']], [['kalabalık bir sülale', 'a big extended family', 'عائلة ممتدة كبيرة']]], ['kuşak çatışması', [['kuşaklar', 'generations', 'أجيال']], [['kuşak çatışması yaşamak', 'to have a generation conflict', 'يعيش صراع أجيال']]], ['aynı çatı altında yaşamak', [['aynı çatı altında', 'under one roof', 'تحت سقف واحد']], [['aynı çatı altında yaşıyorlar', 'they live under one roof', 'يعيشون تحت سقف واحد']]], ['huzur', [['huzurlu', 'peaceful', 'هادئ']], [['evde huzur', 'peace at home', 'الطمأنينة في البيت']]]] },
  { h: ['Society', 'المجتمع'], w: [['aşama', [['aşamada', 'at the stage', 'في المرحلة']], [['ilk aşama', 'the first stage', 'المرحلة الأولى']]], ['önlem', [['önlemler', 'measures', 'إجراءات']], [['önlem almak', 'to take measures', 'اتخاذ إجراءات']]], ['ekonomik', [['ekonomik bir araba', 'an economical car', 'سيارة اقتصادية']], [['ekonomik sorunlar', 'economic problems', 'مشكلات اقتصادية']]]] },
  { h: ['Actions', 'أفعال'], w: [['katlanmak', [['katlanamıyorum', 'I can’t bear it', 'لا أحتمل']], [['gürültüye katlanmak', 'to put up with the noise', 'تحمّل الضجيج']]], ['kötüleşmek', [['kötüleşti', 'it got worse', 'ساء']], [['hava kötüleşiyor', 'the weather is getting worse', 'الجو يسوء']]], ['dinmek', [['yağmur dindi', 'the rain stopped', 'توقف المطر']], [['ağrı dindi', 'the pain eased', 'سكن الألم']]]] }
],
extra: [['nesil', 'generation', 'جيل'], ['merak etmek', 'to worry; to wonder', 'يقلق؛ يتساءل'], ['bana gelince', 'as for me', 'أما أنا'], ['ister istemez', 'inevitably, willy-nilly', 'شاء أم أبى'], ['büyümek', 'to grow up', 'يكبر'], ['yaşlanmak', 'to grow old', 'يشيخ'], ['avlu', 'courtyard', 'فناء'], ['sofra', 'the laid table', 'مائدة']],
guided: [
  ['match', [['gelince', 'when he comes · عندما يأتي'], ['gelmeyince', 'when he doesn’t come · عندما لا يأتي'], ['gelir gelmez', 'as soon as he comes · ما إن يأتي'], ['gelirken', 'while coming · أثناء المجيء'], ['gelirse', 'if he comes · إن أتى']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['suf', 'Seni duy___ hemen kapıyı açtım.', 'unca', ['unca', 'ınca', 'ince', 'dunca'], 'duy: u.', 'duy: حركة u.', { stem: 'duy', skill: 'when', hint: ['The last vowel of duy decides.', 'آخر حركة في duy هي التي تقرر.'], see: ['Seni görünce çok sevindim.', 'I was very happy when I saw you.', 'فرحت كثيرًا عندما رأيتك.'], no: { 'dunca': ['No past before it.', 'لا ماضي قبلها.'] } }],
  ['b1-irmaz', ['fill', 'Film biter bit___ salondan çıktık.', 'mez', 'as soon as', 'biter bitmez.', '‏biter bitmez.', { stem: 'bit', skill: 'soon', hint: ['The same verb, now negative.', 'الفعل نفسه منفيًا.'] }]],
  ['order', 'Çocuklar uyuyunca anne ve babaları çay içti.', 'When the children were asleep their parents drank tea.', 'عندما نام الأطفال شرب والداهم الشاي.', { hint: ['Whose sleep opens the door?', 'نوم مَن يفتح الباب؟'] }],
  ['mc', 'Duş ___ telefon çaldı, açamadım.', ['alırken', 'alınca', 'alır almaz'], 0, 'in the middle of it.', 'في أثناء ذلك.', { skill: 'when', hint: ['Were you still in the shower?', 'هل كنت ما زلت تستحم؟'], no: { 'alınca': ['Then the shower comes first, the call after.', 'عندها الاستحمام أولًا ثم المكالمة.'], 'alır almaz': ['That is “as soon as”.', 'هذه «ما إن».'] } }],
  ['b1-irmaz', ['mc', 'Sesini ___ onu tanıdım.', ['duyar duymaz', 'duyarım duymam', 'duydu duymadı'], 0, 'as soon as I heard it.', 'ما إن سمعته.', { skill: 'soon', hint: ['No person in this form.', 'لا شخص في هذه الصيغة.'], no: { 'duyarım duymam': ['The person is in tanıdım.', 'الشخص في tanıdım.'], 'duydu duymadı': ['The form uses the aorist.', 'الصيغة تستخدم المضارع العام.'] } }]],
  ['fill', 'Vaktin ol___ bana uğra.', 'unca', 'when you have time', 'ol-unca.', 'ol-unca.', { stem: 'ol', skill: 'when', hint: ['var becomes ol- here.', '‏var تصبح هنا ol-.'] }],
  ['mc', 'Selin ve Mei çay istiyor. ___, ben kahve alayım.', ['Bana gelince', 'Ben gelince', 'Bana gelir gelmez'], 0, 'as for me.', 'أما أنا.', { skill: 'when', hint: ['A fixed phrase: “as for …”', 'عبارة ثابتة: «أما …»'], no: { 'Ben gelince': ['That is “when I come”.', 'هذه «عندما آتي».'], 'Bana gelir gelmez': ['That is “as soon as he comes to me”.', 'هذه «ما إن يأتي إليّ».'] } }]
],
practice: [
  ['do', 'Join them with -(y)IncA', 'اربطهما بـ ‎-(y)IncA', 'Yağmur dindi. Dışarı çıktık.', 'Yağmur dinince dışarı çıktık.|Yağmur dinince biz dışarı çıktık.', 'din-ince.', 'din-ince.', { skill: 'when' }],
  ['do', 'Join them with -mAyIncA', 'اربطهما بـ ‎-mAyIncA', 'Anahtarı bulamadım. Komşuya gittim.', 'Anahtarı bulamayınca komşuya gittim.|Ben anahtarı bulamayınca komşuya gittim.', 'bulama-yınca.', 'bulama-yınca.', { skill: 'when' }],
  ['b1-irmaz', ['do', 'Join them with “as soon as”', 'اربطهما بـ «ما إن»', 'Mektubu okudu. Ağladı.', 'Mektubu okur okumaz ağladı.|O mektubu okur okumaz ağladı.', 'okur okumaz.', '‏okur okumaz.', { skill: 'soon' }]],
  ['fill', 'Hava sıcak ol___ denize gireriz.', 'unca', 'when', 'ol-unca.', 'ol-unca.', { stem: 'ol', skill: 'when' }],
  ['fill', 'Sen söyle___ hatırladım.', 'yince', 'when', 'söyle-yince.', 'söyle-yince.', { stem: 'söyle', skill: 'when' }],
  ['tr', 'We’ll start when you come. (sen)', 'نبدأ عندما تأتي.', 'Sen gelince başlarız.|Sen gelince başlayacağız.|Gelince başlarız.', { skill: 'when' }],
  ['b1-irmaz', ['tr', 'I called you as soon as I woke up. (sen)', 'اتصلت بك فور استيقاظي.', 'Uyanır uyanmaz seni aradım.|Ben uyanır uyanmaz seni aradım.|Kalkar kalkmaz seni aradım.', { skill: 'soon' }]],
  ['tr', 'What will you be when you grow up? (sen)', 'ماذا ستصبح عندما تكبر؟', 'Büyüyünce ne olacaksın?|Sen büyüyünce ne olacaksın?', { skill: 'when' }],
  ['fix', 'Sen gittince çok üzüldüm.', 'Sen gidince çok üzüldüm.', 'git → gid-ince.', 'git ← ‏gid-ince.', { skill: 'when' }],
  ['b1-irmaz', ['fix', 'Bitirir bitirmem çıktım.', 'Bitirir bitirmez çıktım.', 'Always -maz / -mez.', 'دائمًا ‎-maz / -mez.', { skill: 'soon' }]],
  ['build', 'dede / masal / anlat- / çocuklar / uyu- (-IncA, geçmiş)', 'Dede masal anlatınca çocuklar uyudu.|Dedem masal anlatınca çocuklar uyudu.|Dede masalı anlatınca çocuklar uyudu.|Dede bir masal anlatınca çocuklar uyudu.', 'Grandpa’s story sent them to sleep.', 'أنامتهم حكاية الجد.', { skill: 'when' }]
],
dictation: [['Eve gelince beni ara.', 'Call me when you get home.', 'اتصل بي عندما تصل إلى البيت.'], ['Ders biter bitmez çıktık.', 'We left as soon as the lesson ended.', 'خرجنا فور انتهاء الدرس.'], ['Sen gelmeyince merak ettim.', 'When you didn’t come I was worried.', 'لما لم تأتِ قلقت.']],
readMore: [
  ['mc', 'What do the three generations have in common?', [['Somebody worries about you', 'هناك من يقلق عليك'], ['They live together', 'يعيشون معًا'], ['They all cook', 'كلهم يطبخون']], 0, '“Ama soru aynı: Kim merak ediyor?”', '«Ama soru aynı: Kim merak ediyor?»', { plain: true, pr: 'ما المشترك بين الأجيال الثلاثة؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Why were the neighbours surprised?', [['In those days few men washed up', 'قليل من الرجال كانوا يغسلون الصحون آنذاك'], ['The dishes were broken', 'كانت الصحون مكسورة'], ['The mother was at home', 'كانت الأم في البيت']], 0, '“Erkek bulaşık yıkıyor!”', '«Erkek bulaşık yıkıyor!»', { plain: true, pr: 'لماذا كان الجيران يندهشون؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. What does family mean for the grandfather, the mother and Can? Two sentences each.', 'أغلق النص. ماذا تعني العائلة للجد والأم وجان؟ جملتان لكل واحد.'], model: 'Dede için aile kalabalık demek. On bir kişi aynı evde yaşıyordu. Anne için aile iki maaş ve iki çocuk. İşten çıkar çıkmaz okula koşuyordu. Can için aile bir telefon grubu. Mesaj gelmeyince herkes merak ediyor.' },
mission: { title: ['Three doors', 'ثلاثة أبواب'], task: ['Ask an older relative how a day at home was in their childhood. Then compare it with yours. Tell it aloud, then write.', 'اسأل قريبًا كبيرًا كيف كان اليوم في البيت في طفولته، ثم قارنه بيومك. احكِه بصوت عالٍ ثم اكتبه.'],
  steps: [['Who you asked', 'مَن سألت'], ['Their day: two sentences with -(y)IncA', 'يومه: جملتان مع ‎-(y)IncA'], ['Your day: one with -(A/I)r -mAz', 'يومك: جملة مع ‎-(A/I)r -mAz'], ['What has become better, what is missing', 'ما الذي تحسن وما الذي ينقص'], ['One habit you would like to bring back', 'عادة تود إعادتها']],
  model: 'Anneannemle telefonda konuştum. Onun çocukluğunda babası eve gelince herkes sofraya oturuyordu. Yemek bitince dedesi masal anlatıyordu. Benim evimde ise herkes eve girer girmez telefonuna bakıyor. Şimdi evlerimiz daha rahat ve daha sıcak, ama akşam sohbetleri az. Anneannem masalları anlatmaya başlayınca zamanı unuttum. Artık her pazar akşamı onu arıyorum, bana bir masal anlatıyor.' },
aloud: ['Eve gelince beni ara.', 'Varır varmaz ararım.', 'Sen gelmeyince merak ettim.', 'Büyüyünce ne olacaksın?'],
auto: { min: 50, need: [['any', 2, 'ınca|ince|unca|ünce', '-(y)IncA twice', '‎-(y)IncA مرتين'], ['any', 1, 'maz|mez', '-(A/I)r -mAz', '‎-(A/I)r -mAz']] },
slips: [
  { who: 'ar', bad: 'Ne zaman geldim, uyudum.', good: 'Gelince uyudum.', why: ['ne zaman only asks. “When I came” is -ince.', '‏ne zaman للسؤال فقط. و«عندما أتيت» هي ‎-ince.'] },
  { who: 'en', bad: 'Ben gelincem …', good: 'Ben gelince …', why: ['No person ending after -ince.', 'لا لاحقة شخص بعد ‎-ince.'] },
  { who: 'all', bad: 'geldince', good: 'gelince', why: ['No past ending before it.', 'لا لاحقة ماضٍ قبلها.'] },
  { who: 'all', bad: 'gelir gelmem', good: 'gelir gelmez', why: ['The pair never changes.', 'الزوج لا يتغير أبدًا.'] }
],
test: [
  ['suf', 'Güneş doğ___ yola çıktık.', 'unca', ['unca', 'ınca', 'ünce', 'ince'], 'doğ: o → u.', 'doğ: حركة o ← ‏u.', { stem: 'doğ', skill: 'when' }],
  ['mc', 'Beni ___ el salla!', ['görünce', 'gördünce', 'görürüm'], 0, 'when you see me.', 'عندما تراني.', { skill: 'when' }],
  ['b1-irmaz', ['mc', 'Maaşımı ___ borcumu ödedim.', ['alır almaz', 'almaz alır', 'alırım almam'], 0, 'as soon as I got it.', 'فور استلامه.', { skill: 'soon' }]],
  ['mc', 'Param ___ bilet alamadım.', ['olmayınca', 'olunca', 'yok yokmaz'], 0, 'I had none: the reason.', 'لم يكن لدي: السبب.', { skill: 'when', no: { 'olunca': ['With money you could buy it.', 'مع المال كنت ستشتريها.'], 'yok yokmaz': ['There is no such form.', 'لا توجد صيغة كهذه.'] } }],
  ['fill', 'Seni bekle___ zaman hiç geçmiyor.', 'yince|rken', 'when', 'bekle-yince.', 'bekle-yince.', { skill: 'when' }],
  ['do', 'Join them with -(y)IncA', 'اربطهما بـ ‎-(y)IncA', 'Çocuk annesini gördü. Koştu.', 'Çocuk annesini görünce koştu.', 'gör-ünce.', 'gör-ünce.', { skill: 'when' }],
  ['b1-irmaz', ['do', 'Join them with “as soon as”', 'اربطهما بـ «ما إن»', 'Otele geldik. Yüzmeye gittik.', 'Otele gelir gelmez yüzmeye gittik.|Biz otele gelir gelmez yüzmeye gittik.', 'gelir gelmez.', '‏gelir gelmez.', { skill: 'soon' }]],
  ['tr', 'When I was tired I slept. (use olunca)', 'عندما تعبت نمت. (استخدم olunca)', 'Yorgun olunca uyudum.|Ben yorgun olunca uyudum.', { skill: 'when' }],
  ['tr', 'Call me when you find it. (sen)', 'اتصل بي عندما تجده.', 'Bulunca beni ara.|Onu bulunca beni ara.', { skill: 'when' }],
  ['fix', 'Annem duydunca güldü.', 'Annem duyunca güldü.', 'duy-unca.', 'duy-unca.', { skill: 'when' }],
  ['b1-irmaz', ['fix', 'Zil çalar çalmayız çıktık.', 'Zil çalar çalmaz çıktık.', 'çalar çalmaz: no person.', '‏çalar çalmaz: بلا شخص.', { skill: 'soon' }]]
],
recall: [['Call me when you get home. (sen)', 'اتصل بي عندما تصل إلى البيت.', 'Eve gelince beni ara.'], ['When you didn’t come I was worried. (sen)', 'لما لم تأتِ قلقت.', 'Sen gelmeyince merak ettim.'], ['as soon as the lesson ends', 'ما إن ينتهي الدرس', 'ders biter bitmez'], ['I called you as soon as I got the news. (sen)', 'اتصلت بك فور تلقي الخبر.', 'Haberi alır almaz seni aradım.'], ['when evening comes', 'عندما يحل المساء', 'akşam olunca'], ['as for me', 'أما أنا', 'bana gelince'], ['to take measures', 'اتخاذ إجراءات', 'önlem almak']],
skills: { when: ['when: -(y)IncA', 'عندما: ‎-(y)IncA'], soon: ['as soon as', 'ما إن'] }
});
