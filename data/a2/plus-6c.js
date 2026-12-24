/* A2 · 6C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a2-6c', {
tag: 'a2-ip', min: 100, sittings: 3,
can: [['Join two actions like a native speaker', 'أن تربط فعلين كما يفعل أهل اللغة'], ['Say “without doing”', 'أن تقول «دون أن»'], ['Recommend places and food', 'أن توصي بأماكن وأطعمة'], ['Order street food', 'أن تطلب طعام الشارع']],
warm: [
  ['a2-abil2', ['do', 'Suggest it to a visitor (siz)', 'اقترحه على زائر (siz)', 'kaleyi gezmek', 'Kaleyi gezebilirsiniz.|Siz kaleyi gezebilirsiniz.', 'gez + ebilirsiniz.', 'gez + ebilirsiniz.']],
  ['a1-once', ['tr', 'before the meal', 'قبل الأكل', 'yemekten önce']],
  ['a2-li-siz', ['suf', 'Ayran___ kebap olmaz!', 'sız', ['sız', 'siz', 'lı', 'suz'], 'without ayran: ayransız.', 'بدون عيران: ‏ayransız.', { stem: 'ayran', no: { 'lı': ['That is “with ayran”.', 'هذه «بالعيران».'], 'siz': ['Look at the last vowel: a.', 'انظر إلى آخر حركة: ‏a.'] } }]]
],
intro: {
  title: 'Simit almadan binmeyelim!', en: 'Let’s not board without buying simit!', ar: 'لا نصعد دون أن نشتري السميت!',
  scene: ['Selin shows Mei her İstanbul. They have one hour before the ferry.', 'تُري سيلين مي إسطنبولها. لديهما ساعة قبل العبّارة.'],
  lines: [
    ['Selin', 'Önce simit alıp sahilde yürüyelim.', 'First let’s buy simit and walk along the shore.', 'لنشترِ السميت أولًا ونمشِ على الشاطئ.'],
    ['Mei', 'Sen kahvaltı yapmadan mı çıktın?', 'Did you leave without having breakfast?', 'هل خرجتِ دون فطور؟'],
    ['Selin', 'Evet! İstanbul’da kahvaltı sokakta olur.', 'Yes! In İstanbul breakfast happens in the street.', 'نعم! الفطور في إسطنبول يكون في الشارع.'],
    ['Mei', 'Şu midyeler ne kadar güzel! Hadi deneyelim.', 'Those mussels look so good! Come on, let’s try them.', 'ما أجمل تلك المحار! هيا نجربها.'],
    ['Selin', 'Fiyatını sormadan alma! Bir de limon sıkıp ye.', 'Don’t buy without asking the price! And squeeze lemon on them, then eat.', 'لا تشتري دون أن تسألي عن السعر! واعصري الليمون ثم كلي.'],
    ['Mei', 'Çok güzel! Bir tane daha yemeden gitmem!', 'Delicious! I’m not leaving without one more!', 'لذيذ جدًا! لن أذهب دون واحدة أخرى!']
  ],
  notice: [
    ['mc', 'Simit alıp yürüyelim. How many actions, and what joins them?', [['two, joined by -ıp', 'اثنان، تربطهما ‎-ıp'], ['one', 'واحد'], ['three', 'ثلاثة']], 0, 'al-ıp: buy, and then …', '‏al-ıp: نشتري ثم …', { plain: true, pr: '‏Simit alıp yürüyelim.‎ كم فعلًا هنا وما الذي يربطها؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Selin kahvaltı yaptı mı?', ['Hayır, yapmadan çıktı.', 'Evet, evde yaptı.', 'Evet, Mei’de yaptı.'], 0, '“Kahvaltı yapmadan mı çıktın? — Evet!”', '«Kahvaltı yapmadan mı çıktın? — Evet!»']
  ]
},
rules: [
  { h: ['And then: -(y)Ip', 'ثم: ‎-(y)Ip'],
    p: [['Two actions, one person: Kalktım ve giyindim → Kalkıp giyindim. Verb + -ıp / -ip / -up / -üp, after a vowel -yıp / -yip / -yup / -yüp.', 'فعلان وشخص واحد: ‏Kalktım ve giyindim ← Kalkıp giyindim.‎ الفعل + ‎-ıp / -ip / -up / -üp، وبعد حركة ‎-yıp / -yip / -yup / -yüp.'], ['It is what people really say; a chain of ve … ve sounds like a small child.', 'هذا ما يقوله الناس فعلًا، أما سلسلة ve … ve فتبدو ككلام طفل صغير.']],
    build: { ends: ['ıp', 'ip', 'up', 'üp', 'yıp', 'yip', 'yup', 'yüp'], words: [['al', 'ıp'], ['gel', 'ip'], ['otur', 'up'], ['gör', 'üp'], ['oku', 'yup'], ['bekle', 'yip'], ['ara', 'yıp'], ['yürü', 'yüp']] },
    check: [['suf', 'Müzeyi gez___ kahve içtik.', 'ip', ['ip', 'ıp', 'yip', 'üp'], 'gez: e, so -ip: and then.', 'gez: حركة e إذن ‎-ip: ثم.', { stem: 'gez', skill: 'ip', hint: ['The last vowel of gez.', 'آخر حركة في gez.'] }]] },
  { h: ['Time and person only once', 'الزمن والشخص مرة واحدة فقط'],
    p: [['-(y)Ip carries no tense and no person. The last verb does the work for both: Eve gidip yatacağım. Eve gidip yattın mı? Eve gidip yat!', '‎-(y)Ip لا تحمل زمنًا ولا شخصًا. الفعل الأخير يقوم بذلك للاثنين: ‏Eve gidip yatacağım. Eve gidip yattın mı? Eve gidip yat!'], ['The same person must do both. Two people: Ben geldim, Ali gitti.', 'يجب أن يكون الفاعل نفسه. لشخصين: ‏Ben geldim, Ali gitti.']],
    pair: [['Eve gidip dinlendim.', 'I went home and rested.', 'ذهبت إلى البيت واسترحت.'], ['Eve gidip dinleneceğim.', 'I’ll go home and rest.', 'سأذهب إلى البيت وأستريح.']],
    check: [['mc', 'Duş ___ çıkacağım.', ['alıp', 'alacağım', 'alıpım'], 0, 'No ending on -ıp.', 'لا لاحقة على ‎-ıp.', { skill: 'ip', no: { 'alacağım': ['Two full verbs need ve between them.', 'فعلان كاملان يحتاجان ve بينهما.'], 'alıpım': ['The person is in çıkacağım.', 'الشخص موجود في çıkacağım.'] } }]] },
  { h: ['Without doing: -mAdAn', 'دون أن: ‎-mAdAn'],
    p: [['Verb + -madan / -meden: Kahvaltı yapmadan çıktı, he left without having breakfast. Düşünmeden konuşma! It is the opposite of -(y)Ip.', 'الفعل + ‎-madan / -meden: ‏Kahvaltı yapmadan çıktı‎ خرج دون أن يفطر. ‏Düşünmeden konuşma!‎ لا تتكلم دون تفكير! وهي عكس ‎-(y)Ip.'], ['With a noun use -sIz: şekersiz çay. With a verb use -mAdAn: çay içmeden.', 'مع الاسم استخدم ‎-sIz: ‏şekersiz çay.‎ ومع الفعل ‎-mAdAn: ‏çay içmeden.']],
    parts: [[[['düşün', 's', 'think', 'يفكر'], ['me', 'x', 'not', 'لا'], ['den', 'c', 'without', 'دون']], 'without thinking', 'دون تفكير']],
    check: [['a2-madan', ['mc', 'He did not say goodbye. Hoşça kal ___ gitti.', ['demeden', 'deyip', 'demesiz'], 0, 'Without saying.', 'دون أن يقول.', { pr: 'لم يودّع أحدًا. ‏Hoşça kal ___ gitti.', skill: 'madan', no: { 'deyip': ['Then he did say it.', 'عندها قالها.'], 'demesiz': ['-sIz goes on nouns.', '‎-sIz للأسماء.'] } }]]] },
  { h: ['Don’t leave without …!', 'لا تغادر دون أن …!'],
    p: [['Two “nots” make a strong recommendation: Baklava yemeden dönme! Don’t go home without eating baklava. Boğaz’ı görmeden gitmeyin!', 'نفيان يصنعان توصية قوية: ‏Baklava yemeden dönme!‎ لا ترجع دون أن تأكل البقلاوة. ‏Boğaz’ı görmeden gitmeyin!']],
    check: [['a2-madan', ['mc', 'A friend visits your city. You recommend the castle: Kaleyi ___!', ['görmeden gitme', 'görüp gitme', 'görmeden git'], 0, 'Without seeing + don’t go.', 'دون أن ترى + لا تذهب.', { pr: 'يزور صديق مدينتك. توصيه بالقلعة: ‏Kaleyi ___!', skill: 'madan', no: { 'görüp gitme': ['That forbids seeing it and going.', 'هذه تنهى عن الأمرين.'], 'görmeden git': ['Then he misses the castle.', 'عندها تفوته القلعة.'] } }]]] },
  { h: ['Before: -mAdAn önce', 'قبل أن: ‎-mAdAn önce'],
    p: [['With önce: before doing. Yatmadan önce, before going to bed. Çıkmadan önce ara, call before you leave. After a noun it was -DAn önce: dersten önce.', 'مع önce: «قبل أن». ‏Yatmadan önce قبل النوم. ‏Çıkmadan önce ara‎ اتصل قبل أن تخرج. ومع الاسم كانت ‎-DAn önce: ‏dersten önce.']],
    check: [['a2-madan', ['suf', 'Uyu___ önce kitap okurum.', 'madan', ['madan', 'meden', 'dan', 'yup'], 'uyu: u, so a.', 'uyu: حركة u إذن a.', { stem: 'uyu', skill: 'madan', no: { 'dan': ['On a verb you need -ma- first.', 'مع الفعل تحتاج ‎-ma- أولًا.'], 'yup': ['önce needs -madan.', '‏önce تحتاج ‎-madan.'] } }]]] }
],
graded: [
  { h: ['1. And then', '1. ثم'], ex: [['Simit alıp vapura bindik.', 'We bought simit and got on the ferry.', 'اشترينا السميت وركبنا العبّارة.'], ['Ellerini yıkayıp sofraya gel.', 'Wash your hands and come to the table.', 'اغسل يديك وتعال إلى المائدة.'], ['Eve gidip dinleneceğim.', 'I’ll go home and rest.', 'سأذهب إلى البيت وأستريح.']] },
  { h: ['2. Without', '2. دون أن'], ex: [['Hiç durmadan beş saat yürüdük.', 'We walked for five hours without stopping.', 'مشينا خمس ساعات دون توقف.'], ['Beni aramadan gelme.', 'Don’t come without calling me.', 'لا تأتِ دون أن تتصل بي.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Burada oturup bir çay içelim mi?', 'Shall we sit here and have a tea?', 'هل نجلس هنا ونشرب الشاي؟'], ['Kahvaltı yapmadan mı geldin?', 'Did you come without having breakfast?', 'هل جئت دون فطور؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Ayaküstü bir şey yiyelim mi?', 'Shall we grab something to eat?', 'هل نأكل شيئًا سريعًا واقفين؟'], ['— Olur. Döner alıp parkta yiyelim.', 'OK. Let’s get döner and eat it in the park.', 'حسنًا. لنشترِ دونر ونأكله في الحديقة.'], ['— Ayran almadan olmaz!', 'Not without ayran!', 'لا يصح دون عيران!'], ['— Tabii! Sen yer bul, ben alıp geliyorum.', 'Of course! You find a place, I’ll get it and come.', 'طبعًا! جد أنت مكانًا وأنا أشتري وآتي.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Sabah erken kalkıp tepeye çıkın, şehri görmeden kahvaltıya oturmayın.', 'Get up early and climb the hill; don’t sit down to breakfast without seeing the city.', 'استيقظوا باكرًا واصعدوا التلة ولا تجلسوا للفطور دون رؤية المدينة.'], ['Pazarlık yapmadan alma, satıcıyla konuşup sonra karar ver.', 'Don’t buy without bargaining; talk to the seller, then decide.', 'لا تشترِ دون مساومة، تكلم مع البائع ثم قرر.']] }
],
coreNote: ['Street food first: you can order these today.', 'طعام الشارع أولًا: يمكنك طلبه اليوم.'],
core: [
  { h: ['Eating outside', 'الأكل في الخارج'], w: [['simit', [['simitçi', 'simit seller', 'بائع السميت']], [['simitle çay', 'simit with tea', 'سميت مع الشاي']]], ['ayran', [['ayranı', 'the ayran', 'العيران']], [['soğuk bir ayran', 'a cold ayran', 'عيران بارد']]], ['pide', [['pideyi', 'the pide', 'البيدا']], [['kıymalı pide', 'pide with minced meat', 'بيدا باللحم المفروم']]], ['poğaça', [['poğaçayla', 'with poğaça', 'مع البوغاتشا']], [['peynirli poğaça', 'cheese poğaça', 'بوغاتشا بالجبن']]], ['tost', [['tostunuz', 'your toastie', 'التوست']], [['karışık tost', 'cheese and sausage toastie', 'توست مشكل']]], ['ayaküstü', [['ayaküstü yedik', 'we ate standing up', 'أكلنا واقفين']], [['ayaküstü sohbet', 'a quick chat', 'دردشة سريعة']]], ['doymak', [['doydum', 'I’m full', 'شبعت']], [['karnı doymak', 'to have eaten enough', 'أن يشبع']]]] },
  { h: ['On the way', 'في الطريق'], w: [['mola vermek', [['mola verelim', 'let’s take a break', 'لنأخذ استراحة']], [['on dakika mola vermek', 'to take a ten-minute break', 'استراحة عشر دقائق']]], ['martı', [['martılar', 'seagulls', 'النوارس']], [['martılara simit atmak', 'to throw simit to the gulls', 'رمي السميت للنوارس']]], ['geleneksel', [['geleneksel bir yemek', 'a traditional dish', 'طبق تقليدي']], [['geleneksel ev', 'a traditional house', 'بيت تقليدي']]], ['takip etmek', [['takip ediyorum', 'I’m following', 'أتابع']], [['haberleri takip etmek', 'to follow the news', 'متابعة الأخبار']]]] }
],
extra: [['pazarlık yapmak', 'to bargain', 'يساوم'], ['fiyat', 'price', 'سعر'], ['kuyruk', 'queue; tail', 'طابور؛ ذيل'], ['satıcı', 'seller', 'بائع'], ['vapur', 'ferry', 'عبّارة'], ['yatmadan önce', 'before going to bed', 'قبل النوم'], ['durmadan', 'non-stop', 'دون توقف'], ['pişman olmak', 'to regret', 'يندم']],
guided: [
  ['match', [['yiyip çıktı', 'ate, then left · أكل ثم خرج'], ['yemeden çıktı', 'left without eating · خرج دون أن يأكل'], ['yemeden önce', 'before eating · قبل الأكل'], ['yemekten sonra', 'after the meal · بعد الأكل'], ['yiyecek', 'will eat · سيأكل']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['suf', 'Kapıyı kapat___ otur, lütfen.', 'ıp', ['ıp', 'ip', 'yıp', 'madan'], 'kapat: a.', 'kapat: حركة a.', { stem: 'kapat', skill: 'ip', hint: ['First the door, then the chair.', 'الباب أولًا ثم الكرسي.'], see: ['Kalkıp giyindim.', 'I got up and dressed.', 'نهضت ولبست.'], no: { 'madan': ['Then the door stays open.', 'عندها يبقى الباب مفتوحًا.'] } }],
  ['a2-madan', ['mc', 'Çok acelesi vardı, kahvesini ___ çıktı.', ['içmeden', 'içip', 'içmesiz'], 0, 'No time for coffee.', 'لا وقت للقهوة.', { skill: 'madan', hint: ['Was there time for coffee?', 'هل كان هناك وقت للقهوة؟'], no: { 'içip': ['With so little time?', 'مع هذا الوقت القليل؟'], 'içmesiz': ['-sIz does not go on verbs.', '‎-sIz لا تأتي على الأفعال.'] } }]],
  ['order', 'Pide alıp parkta yiyelim.', 'Let’s buy pide and eat in the park.', 'لنشترِ بيدا ونأكل في الحديقة.', { hint: ['What, first verb, where, second verb.', 'ماذا، الفعل الأول، أين، الفعل الثاني.'] }],
  ['a2-madan', ['fill', 'Kapıyı çal___ içeri girme!', 'madan', 'without', 'çal: a.', 'çal: حركة a.', { stem: 'çal', skill: 'madan', hint: ['Polite people knock first.', 'المهذبون يطرقون أولًا.'] }]],
  ['suf', 'Kitabı oku___ bana ver.', 'yup', ['yup', 'up', 'yıp', 'yüp'], 'oku ends in u: y + up.', 'تنتهي oku بـ u: ‏y + up.', { stem: 'oku', skill: 'ip', hint: ['The verb ends in a vowel.', 'ينتهي الفعل بحركة.'] }],
  ['a2-madan', ['mc', 'Efes’i ___ Türkiye’den dönmeyin!', ['görmeden', 'görüp', 'gördünüz'], 0, 'A strong recommendation.', 'توصية قوية.', { skill: 'madan', hint: ['You recommend Ephesus.', 'أنت توصي بأفسس.'], no: { 'görüp': ['Then you ask them to stay for ever!', 'عندها تطلب منهم البقاء إلى الأبد!'], 'gördünüz': ['Two full verbs without a link.', 'فعلان كاملان بلا رابط.'] } }]],
  ['mc', 'Which sentence is right for two different people?', ['Ben geldim, Ali gitti.', 'Ben gelip Ali gitti.', 'Ben gelmeden Ali gittim.'], 0, '-(y)Ip needs the same person twice.', '‎-(y)Ip تحتاج الشخص نفسه في الفعلين.', { pr: 'أي جملة صحيحة لشخصين مختلفين؟', skill: 'ip', hint: ['Who comes and who goes?', 'من يأتي ومن يذهب؟'], no: { 'Ben gelip Ali gitti.': ['Two people cannot share -ip.', 'شخصان لا يتشاركان ‎-ip.'], 'Ben gelmeden Ali gittim.': ['gittim is “I”, not Ali.', '‏gittim تعني «أنا» لا علي.'] } }]
],
practice: [
  ['do', 'Join them with -(y)Ip', 'اربطهما بـ ‎-(y)Ip', 'Eve geldim ve uyudum.', 'Eve gelip uyudum.', 'gel + ip.', 'gel + ip.', { skill: 'ip' }],
  ['do', 'Join them with -(y)Ip', 'اربطهما بـ ‎-(y)Ip', 'Bekle ve gör!', 'Bekleyip gör!', 'bekle + yip.', 'bekle + yip.', { skill: 'ip' }],
  ['a2-madan', ['do', 'Say it with -mAdAn', 'قلها بـ ‎-mAdAn', 'Yemek yemedi ve çıktı.', 'Yemek yemeden çıktı.|O yemek yemeden çıktı.', 'ye-meden.', 'ye-meden.', { skill: 'madan' }]],
  ['fill', 'Biletleri al___ sana mesaj atarım.', 'ıp', 'and then', 'al: a.', 'al: حركة a.', { stem: 'al', skill: 'ip' }],
  ['a2-madan', ['fill', 'Hiç düşün___ “evet” dedi.', 'meden', 'without', 'düşün: ü.', 'düşün: حركة ü.', { stem: 'düşün', skill: 'madan' }]],
  ['tr', 'I’ll go home and sleep.', 'سأذهب إلى البيت وأنام.', 'Eve gidip uyuyacağım.|Eve gidip yatacağım.|Ben eve gidip uyuyacağım.', { skill: 'ip' }],
  ['a2-madan', ['tr', 'Don’t speak without thinking! (sen)', 'لا تتكلم دون تفكير!', 'Düşünmeden konuşma!', { skill: 'madan' }]],
  ['a2-madan', ['tr', 'before going to bed', 'قبل النوم', 'yatmadan önce|uyumadan önce', { skill: 'madan' }]],
  ['fix', 'Kalkıpım kahvaltı yaptım.', 'Kalkıp kahvaltı yaptım.', 'No person on -ıp.', 'لا شخص على ‎-ıp.', { skill: 'ip' }],
  ['a2-madan', ['fix', 'Para ödemesiz çıktı.', 'Para ödemeden çıktı.', 'A verb takes -meden.', 'الفعل يأخذ ‎-meden.', { skill: 'madan' }]],
  ['build', 'siz / erken / kalk- / sahil / yürü- (öneri)', 'Erken kalkıp sahilde yürüyebilirsiniz.|Siz erken kalkıp sahilde yürüyebilirsiniz.|Erken kalkıp sahilde yürüyün.', 'Recommend a morning walk by the sea.', 'أوصِ بنزهة صباحية على الشاطئ.', { skill: 'ip' }]
],
dictation: [['Simit alıp vapura bindik.', 'We bought simit and got on the ferry.', 'اشترينا السميت وركبنا العبّارة.'], ['Kahvaltı yapmadan çıktım.', 'I left without having breakfast.', 'خرجت دون فطور.'], ['Düşünmeden konuşma!', 'Don’t speak without thinking!', 'لا تتكلم دون تفكير!']],
readMore: [
  ['mc', 'What does the last sentence of the text recommend?', [['Look with your own eyes, not only through a phone', 'انظر بعينيك لا عبر الهاتف فقط'], ['Buy a souvenir', 'اشترِ تذكارًا'], ['Go home early', 'عد إلى البيت مبكرًا']], 0, '“Telefonunuzu cebinize koyup … izleyin … hissetmeden hiç dönmeyin.”', '«Telefonunuzu cebinize koyup … izleyin … hissetmeden hiç dönmeyin.»', { plain: true, pr: 'بمَ توصي الجملة الأخيرة من النص؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'You accept the tea in the Grand Bazaar. Must you buy?', [['No', 'لا'], ['Yes, at least one thing', 'نعم، شيئًا واحدًا على الأقل'], ['Only if you bargained', 'فقط إن ساومت']], 0, '“Almak zorunda değilsiniz”: you don’t have to buy.', '‏“Almak zorunda değilsiniz”: لستم مضطرين للشراء.', { plain: true, pr: 'قبلت الشاي في البازار الكبير. هل يجب أن تشتري؟', ask: ['Detail', 'تفصيل'] }]
],
summary: { task: ['Close the text. Write the day in order: morning, noon, afternoon, evening. One sentence each, with -(y)Ip.', 'أغلق النص واكتب اليوم بالترتيب: صباحًا وظهرًا وبعد الظهر ومساءً، جملة لكل وقت مع ‎-(y)Ip.'], model: 'Sabah simit alıp vapura binin. Öğlen Karaköy’e gidip balık ekmek yiyin. Öğleden sonra Kapalıçarşı’yı gezip pazarlık yapın. Akşam köprüde durup şehre bakın.' },
mission: { title: ['One day in my city', 'يوم في مدينتي'], task: ['A friend has one day in your city. Plan it aloud, then write it for a travel site.', 'لدى صديق يوم واحد في مدينتك. خطط له بصوت عالٍ ثم اكتبه لموقع سفر.'],
  steps: [['Morning: two actions with -(y)Ip', 'الصباح: فعلان مع ‎-(y)Ip'], ['What to eat, and where', 'ماذا يأكل وأين'], ['A strong recommendation: … yemeden, … görmeden dönmeyin!', 'توصية قوية: ‏… yemeden / görmeden dönmeyin!'], ['A warning: … sormadan …', 'تحذير: ‏… sormadan …'], ['The evening', 'المساء']],
  model: 'Kahire’de bir gün. Sabah erken kalkıp piramitlere gidin, hava serin olur. Fiyatı sormadan deveye binmeyin! Öğlen eski şehre dönüp küçük bir lokantada koşari yiyin. Han el-Halili’de pazarlık yapmadan hiçbir şey almayın. Akşam bir tekneye binip Nil’de güneşin batışını izleyebilirsiniz. Nil’i görmeden Kahire’den ayrılmayın!' },
aloud: ['Kalkıp giyindim.', 'Kahvaltı yapmadan çıktım.', 'Burada oturup bir çay içelim mi?', 'Baklava yemeden dönmeyin!'],
auto: { min: 45, need: [['any', 2, 'ıp|ip|up|üp|yıp|yip|yup|yüp', '-(y)Ip twice', '‎-(y)Ip مرتين'], ['any', 1, 'madan|meden', '-mAdAn', '‎-mAdAn']] },
slips: [
  { who: 'ar', bad: 'Geldim ve oturdum ve yedim ve …', good: 'Gelip oturdum, sonra yedim.', why: ['Arabic likes “wa … wa”; Turkish likes -ip.', 'العربية تحب «و … و» والتركية تفضل ‎-ip.'] },
  { who: 'en', bad: 'yemeksiz çıktı (without eating)', good: 'yemeden çıktı', why: ['Without + verb: -mAdAn.', '«دون» + فعل: ‎-mAdAn.'] },
  { who: 'all', bad: 'Ben gelip, Ali gitti.', good: 'Ben geldim, Ali gitti.', why: ['One person for both verbs.', 'شخص واحد للفعلين.'] },
  { who: 'all', bad: 'gidipim, alıptım', good: 'gidip …, alıp …', why: ['Nothing comes after -ıp.', 'لا شيء بعد ‎-ıp.'] }
],
test: [
  ['suf', 'Biraz dinlen___ devam edelim.', 'ip', ['ip', 'ıp', 'üp', 'yip'], 'dinlen: e.', 'dinlen: حركة e.', { stem: 'dinlen', skill: 'ip' }],
  ['a2-madan', ['suf', 'Sor___ telefonumu alma!', 'madan', ['madan', 'meden', 'up', 'dan'], 'sor: o, so a.', 'sor: حركة o إذن a.', { stem: 'sor', skill: 'madan', no: { 'up': ['Ask and don’t take it? You want “without asking”.', '«اسأل ولا تأخذه»؟ تريد «دون أن تسأل».'], 'dan': ['The -ma- is missing.', 'تنقص ‎-ma-.'] } }]],
  ['mc', 'Dün akşam arkadaşımla buluşup ___.', ['sinemaya gittik', 'sinemaya gitti', 'sinemaya gidelim'], 0, 'Dün: past; my friend and I: -k.', '‏Dün: ماضٍ؛ أنا وصديقي: ‎-k.', { skill: 'ip' }],
  ['a2-madan', ['mc', 'Evden çıkmadan ___ pencereleri kapattım.', ['önce', 'sonra', 'kadar'], 0, 'before leaving.', 'قبل الخروج.', { skill: 'madan', no: { 'sonra': ['sonra needs -DIktAn, a later form.', '‏sonra تحتاج صيغة لاحقة.'], 'kadar': ['kadar is “until”.', '‏kadar تعني «حتى».'] } }]],
  ['do', 'Join them with -(y)Ip', 'اربطهما بـ ‎-(y)Ip', 'Telefonu kapattı ve uyudu.', 'Telefonu kapatıp uyudu.|O telefonu kapatıp uyudu.', 'kapat + ıp.', 'kapat + ıp.', { skill: 'ip' }],
  ['a2-madan', ['do', 'Recommend it strongly (siz, dönmek)', 'أوصِ به بقوة (siz, dönmek)', 'künefe yemek', 'Künefe yemeden dönmeyin!', 'ye-meden dönmeyin.', 'ye-meden dönmeyin.', { skill: 'madan' }]],
  ['tr', 'Let’s sit down and have a tea.', 'لنجلس ونشرب الشاي.', 'Oturup bir çay içelim.|Oturup çay içelim.|Hadi oturup bir çay içelim.', { skill: 'ip' }],
  ['a2-madan', ['tr', 'He worked without stopping.', 'عمل دون توقف.', 'Durmadan çalıştı.|Hiç durmadan çalıştı.|O durmadan çalıştı.', { skill: 'madan' }]],
  ['fix', 'Eve gidiyip yattım.', 'Eve gidip yattım.', 'git → gid + ip.', 'git ← gid + ip.', { skill: 'ip' }],
  ['a2-madan', ['fix', 'Beni aramasız gelme!', 'Beni aramadan gelme!', 'A verb takes -madan.', 'الفعل يأخذ ‎-madan.', { skill: 'madan' }]]
],
recall: [['I got up and dressed.', 'نهضت ولبست.', 'Kalkıp giyindim.'], ['I’ll go home and rest.', 'سأذهب إلى البيت وأستريح.', 'Eve gidip dinleneceğim.'], ['without having breakfast', 'دون فطور', 'kahvaltı yapmadan'], ['Don’t speak without thinking!', 'لا تتكلم دون تفكير!', 'Düşünmeden konuşma!'], ['before going to bed', 'قبل النوم', 'yatmadan önce'], ['Don’t go home without eating baklava! (siz)', 'لا ترجعوا دون أن تأكلوا البقلاوة!', 'Baklava yemeden dönmeyin!'], ['Shall we sit and have a tea?', 'هل نجلس ونشرب الشاي؟', 'Oturup bir çay içelim mi?']],
skills: { ip: ['joining with -(y)Ip', 'الربط بـ ‎-(y)Ip'], madan: ['without doing, before doing', 'دون أن، قبل أن'] }
});
