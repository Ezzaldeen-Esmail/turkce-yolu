/* B1 · 4A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b1-4a', {
tag: 'b1-mak-icin', min: 100, sittings: 3,
can: [['Say why: in order to …', 'أن تقول لماذا: كي …'], ['Say so that somebody else …', 'أن تقول كي يفعل غيرك'], ['Say that something is about to happen', 'أن تقول إن شيئًا على وشك الحدوث'], ['Describe how you learn best', 'أن تصف كيف تتعلم بأفضل شكل']],
warm: [
  ['b1-mak-ma', ['mc', 'Öğretmen bizim ___ istiyor.', ['konuşmamızı', 'konuşmak', 'konuşmanızı'], 0, 'our speaking.', 'أن نتكلم.', { no: { 'konuşmak': ['Then the teacher wants to speak.', 'عندها المعلم يريد أن يتكلم.'], 'konuşmanızı': ['bizim: “we”.', '‏bizim: «نحن».'] } }]],
  ['a2-cunku', ['mc', 'Koştum ___ geç kaldım.', ['çünkü', 'bu yüzden', 'ama'], 0, 'The reason follows.', 'السبب يأتي بعدها.']],
  ['b1-gerek', ['tr', 'I need to study.', 'يلزمني أن أدرس.', 'Ders çalışmam lazım.|Ders çalışmam gerekiyor.|Çalışmam lazım.|Çalışmam gerekiyor.']]
],
intro: {
  title: 'Nasıl aklında tutuyorsun?', en: 'How do you remember it?', ar: 'كيف تحفظها؟',
  scene: ['Two weeks before the exam. Yusuf is amazed at Mei’s kitchen: there are notes on everything.', 'قبل الامتحان بأسبوعين. يندهش يوسف من مطبخ مي: ملاحظات على كل شيء.'],
  lines: [
    ['Yusuf', 'Buzdolabında neden “buzdolabı” yazıyor?', 'Why does it say “fridge” on the fridge?', 'لماذا كُتب على الثلاجة «ثلاجة»؟'],
    ['Mei', 'Kelimeleri unutmamak için. Her gün görüyorum.', 'So as not to forget the words. I see them every day.', 'كي لا أنسى الكلمات. أراها كل يوم.'],
    ['Yusuf', 'Peki kapıdaki fiiller?', 'And the verbs on the door?', 'والأفعال التي على الباب؟'],
    ['Mei', 'Kedimin öğrenmesi için!', 'So that my cat learns them!', 'كي تتعلمها قطتي!'],
    ['Yusuf', 'Ben ezberlemek için şarkı söylüyorum. Komşularımın rahat etmesi içinse pencereyi kapatıyorum.', 'I sing to memorise. And so that my neighbours have peace, I close the window.', 'أنا أغني كي أحفظ. وكي يرتاح جيراني أغلق النافذة.'],
    ['Mei', 'Çok naziksin! Gel, çay hazır olmak üzere.', 'How kind of you! Come, the tea is about to be ready.', 'ما ألطفك! تعال، الشاي على وشك أن يجهز.']
  ],
  notice: [
    ['mc', 'unutmamak için / kedimin öğrenmesi için. Why two forms?', [['one person / two persons', 'شخص واحد / شخصان'], ['past / future', 'ماضٍ / مستقبل'], ['polite / not', 'مهذب / غير مهذب']], 0, 'Mei writes and Mei remembers; Mei writes and the cat learns.', 'مي تكتب ومي تتذكر؛ مي تكتب والقطة تتعلم.', { plain: true, pr: '‏unutmamak için / kedimin öğrenmesi için.‎ لماذا صيغتان؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Yusuf nasıl ezberliyor?', ['Şarkı söyleyerek', 'Yazarak', 'Yürüyerek'], 0, '“Ezberlemek için şarkı söylüyorum.”', '«Ezberlemek için şarkı söylüyorum.»']
  ]
},
rules: [
  { h: ['In order to: -mAk için', 'كي: ‎-mAk için'],
    p: [['Same person for both actions: Öğrenmek için geldim, I came to learn. The purpose stands first, the action last.', 'الشخص نفسه للفعلين: ‏Öğrenmek için geldim‎ جئت كي أتعلم. الغاية أولًا والفعل أخيرًا.'], ['Not to: -mamak için. Unutmamak için yazıyorum, I write it down so as not to forget.', 'النفي: ‎-mamak için. ‏Unutmamak için yazıyorum‎ أكتب كي لا أنسى.']],
    check: [['mc', 'Türkçe ___ için İzmir’e geldim.', ['öğrenmek', 'öğrenme', 'öğrenmem'], 0, 'I came, I learn: one person.', 'جئت وأتعلم: شخص واحد.', { skill: 'same', no: { 'öğrenme': ['The full form with -k is needed.', 'نحتاج الصيغة الكاملة مع ‎-k.'], 'öğrenmem': ['The person shows already in geldim.', 'الشخص ظاهر أصلًا في geldim.'] } }]] },
  { h: ['So that somebody else: -mAsI için', 'كي يفعل غيري: ‎-mAsI için'],
    p: [['Two persons: the second gets -ma + possessive. Uyuman için ışığı kapattım: I turned off the light so that you sleep. Çocukların üşümemesi için … so that the children don’t get cold.', 'شخصان: الثاني يأخذ ‎-ma + الملكية. ‏Uyuman için ışığı kapattım: أطفأت الضوء كي تنام. ‏Çocukların üşümemesi için … كي لا يبرد الأطفال.']],
    parts: [[[['uyu', 's', 'sleep', 'ينام'], ['ma', 'n', 'sleeping', 'النوم'], ['n', 'o', 'your', 'ـكَ'], [' için', 'n', 'for', 'من أجل']], 'so that you sleep', 'كي تنام']],
    pair: [['Dinlenmek için oturdum.', 'I sat down to rest.', 'جلست كي أستريح.'], ['Dinlenmen için sandalye getirdim.', 'I brought a chair so that you can rest.', 'أحضرت كرسيًا كي تستريح.']],
    check: [['mc', 'Annem benim iyi ___ için çok çalıştı.', ['okumam', 'okumak', 'okuman'], 0, 'She works, I study: okuma-m.', 'هي تعمل وأنا أدرس: ‏okuma-m.', { skill: 'other', no: { 'okumak': ['Then she studies herself.', 'عندها هي من يدرس.'], 'okuman': ['benim: “I”.', '‏benim: «أنا».'] } }]] },
  { h: ['için with a noun', '‏için مع اسم'],
    p: [['You know the simple use: senin için, for you; annem için, for my mother; sınav için, for the exam. The little words take their “of” form: benim için, senin için, onun için; but Ali için.', 'تعرف الاستعمال البسيط: ‏senin için من أجلك؛ ‏annem için من أجل أمي؛ ‏sınav için من أجل الامتحان. الضمائر تأخذ صيغة الإضافة: ‏benim için, senin için, onun için؛ أما الاسم فلا: ‏Ali için.']],
    check: [['mc', 'Bu hediye ___ için.', ['senin', 'sen', 'sana'], 0, 'için takes senin, not sen.', 'مع için نستخدم senin لا sen.', { skill: 'same', no: { 'sen': ['Think of senin gibi.', 'تذكر senin gibi.'], 'sana': ['sana alone would do: Bu hediye sana.', 'تكفي sana وحدها: ‏Bu hediye sana.'] } }]] },
  { h: ['About to: -mAk üzere', 'على وشك: ‎-mAk üzere'],
    p: [['Film başlamak üzere: the film is about to start. In the past: Çıkmak üzereydim, I was about to leave. No case ending before üzere.', '‏Film başlamak üzere: الفيلم على وشك أن يبدأ. وفي الماضي: ‏Çıkmak üzereydim كنت على وشك الخروج. لا لاحقة قبل üzere.'], ['You have said it since A1: Görüşmek üzere! In formal texts it is also “in order to”.', 'قلتها منذ A1: ‏Görüşmek üzere!‎ وفي النصوص الرسمية تعني أيضًا «كي».']],
    check: [['b1-mak-uzere', ['mc', 'Acele et, tren ___!', ['kalkmak üzere', 'kalkmaya üzere', 'kalkmak için'], 0, 'about to leave.', 'على وشك المغادرة.', { skill: 'about', no: { 'kalkmaya üzere': ['No case before üzere.', 'لا لاحقة قبل üzere.'], 'kalkmak için': ['That is a purpose.', 'هذه غاية.'] } }]]] },
  { h: ['Because or in order to?', 'لأن أم كي؟'],
    p: [['çünkü looks back at a reason: Uyudum çünkü yorgundum. -mAk için looks forward to an aim: Dinlenmek için uyudum.', '‏çünkü تنظر إلى السبب خلفها: ‏Uyudum çünkü yorgundum.‎ و ‎-mAk için تنظر إلى هدف أمامها: ‏Dinlenmek için uyudum.']],
    check: [['mc', 'Para ___ bir otelde çalışıyorum.', ['kazanmak için', 'çünkü kazandım', 'kazanmadan'], 0, 'The aim of the work.', 'الهدف من العمل.', { skill: 'same', no: { 'çünkü kazandım': ['çünkü does not stand in the middle like this.', '‏çünkü لا تقع في الوسط هكذا.'], 'kazanmadan': ['That is “without earning”.', 'هذه «دون أن أكسب».'] } }]] }
],
graded: [
  { h: ['1. Purpose', '1. الغاية'], ex: [['Ekmek almak için çıktım.', 'I went out to buy bread.', 'خرجت كي أشتري الخبز.'], ['Seni görmek için geldim.', 'I came to see you.', 'جئت كي أراك.'], ['Ders bitmek üzere.', 'The lesson is about to end.', 'الدرس على وشك الانتهاء.']] },
  { h: ['2. So as not to', '2. كي لا'], ex: [['Geç kalmamak için koştuk.', 'We ran so as not to be late.', 'ركضنا كي لا نتأخر.'], ['Bebeğin uyanmaması için sessizce konuşun.', 'Speak quietly so that the baby doesn’t wake up.', 'تكلموا بهدوء كي لا يستيقظ الطفل.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Bunu ne için aldın?', 'What did you buy this for?', 'لأي شيء اشتريت هذا؟'], ['Yardım etmem için ne yapmam lazım?', 'What do I need to do to help?', 'ماذا يلزمني كي أساعد؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Neredesin? Film başlamak üzere!', 'Where are you? The film is about to start!', 'أين أنت؟ الفيلم على وشك أن يبدأ!'], ['— Park yeri bulmak için dolaşıyorum.', 'I’m driving round to find a parking place.', 'أدور كي أجد موقفًا.'], ['— Sana yer tutuyorum.', 'I’m keeping a seat for you.', 'أحجز لك مكانًا.'], ['— Sağ ol, beş dakikaya oradayım.', 'Thanks, I’ll be there in five minutes.', 'شكرًا، سأكون هناك خلال خمس دقائق.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Türkçemi geliştirmek için her akşam üç cümlelik bir günlük tutuyorum.', 'To improve my Turkish I write a three-sentence diary every evening.', 'كي أطور لغتي التركية أكتب كل مساء يوميات من ثلاث جمل.'], ['Öğretmenimiz herkesin anlaması için kuralı iki kez anlattı.', 'Our teacher explained the rule twice so that everybody understood.', 'شرح معلمنا القاعدة مرتين كي يفهم الجميع.']] }
],
coreNote: ['Words for thinking and learning.', 'كلمات التفكير والتعلم.'],
core: [
  { h: ['Mind and learning', 'العقل والتعلم'], w: [['zekâ', [['zekâsı', 'his intelligence', 'ذكاؤه']], [['yapay zekâ', 'artificial intelligence', 'الذكاء الاصطناعي']]], ['zihin', [['zihnim', 'my mind', 'ذهني']], [['zihnini dinlendirmek', 'to rest one’s mind', 'إراحة الذهن']]], ['harita', [['haritada', 'on the map', 'على الخريطة']], [['zihin haritası', 'a mind map', 'خريطة ذهنية']]], ['tablo', [['tabloda', 'in the table', 'في الجدول']], [['tablo yapmak', 'to make a table', 'عمل جدول']]], ['görsel', [['görseller', 'visuals', 'مواد بصرية']], [['görsel hafıza', 'visual memory', 'الذاكرة البصرية']]], ['denge', [['dengeli', 'balanced', 'متوازن']], [['denge kurmak', 'to find a balance', 'إيجاد التوازن']]]] },
  { h: ['Describing', 'الوصف'], w: [['somut', [['somut bir örnek', 'a concrete example', 'مثال ملموس']], [['soyut ve somut', 'abstract and concrete', 'مجرد وملموس']]], ['verimli', [['verimliydi', 'it was productive', 'كان مثمرًا']], [['verimli çalışmak', 'to work efficiently', 'العمل بكفاءة']]], ['belirgin', [['belirgin değil', 'not distinct', 'غير واضح']], [['belirgin bir fark', 'a clear difference', 'فرق واضح']]]] },
  { h: ['Actions', 'أفعال'], w: [['algılamak', [['algılıyoruz', 'we perceive', 'ندرك']], [['farklı algılamak', 'to perceive differently', 'إدراك مختلف']]], ['yorumlamak', [['yorumladı', 'he interpreted', 'فسّر']], [['sonucu yorumlamak', 'to interpret the result', 'تفسير النتيجة']]], ['saptamak', [['saptadık', 'we identified', 'حددنا']], [['sorunu saptamak', 'to identify the problem', 'تحديد المشكلة']]]] }
],
extra: [['ezberlemek', 'to memorise', 'يحفظ'], ['aklında tutmak', 'to keep in mind', 'يحفظ في ذهنه'], ['tekrar etmek', 'to repeat, review', 'يراجع'], ['amaç', 'aim', 'هدف'], ['zayıf nokta', 'weak point', 'نقطة ضعف'], ['deneme sınavı', 'mock exam', 'امتحان تجريبي'], ['günlük tutmak', 'to keep a diary', 'كتابة اليوميات'], ['görüşmek üzere', 'see you', 'إلى اللقاء']],
guided: [
  ['match', [['almak için', 'in order to buy · كي أشتري'], ['almamak için', 'so as not to buy · كي لا أشتري'], ['alman için', 'so that you buy · كي تشتري'], ['almak üzere', 'about to buy · على وشك الشراء'], ['almadan', 'without buying · دون شراء']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['mc', 'Uçağı ___ için erken çıktık.', ['kaçırmamak', 'kaçırmamamız', 'kaçırmadan'], 0, 'We leave, we don’t miss it: one group.', 'نخرج ولا يفوتنا: مجموعة واحدة.', { skill: 'same', hint: ['How many persons are there?', 'كم شخصًا هنا؟'], see: ['Unutmamak için yazıyorum.', 'I write so as not to forget.', 'أكتب كي لا أنسى.'], no: { 'kaçırmamamız': ['That form is for a different person from the main verb.', 'هذه الصيغة لشخص غير صاحب الفعل الرئيسي.'], 'kaçırmadan': ['No için after -madan.', 'لا için بعد ‎-madan.'] } }],
  ['fill', 'Senin rahat uyu___ için telefonu kapattım.', 'man', 'so that you …', 'uyu-ma-n.', 'uyu-ma-n.', { stem: 'uyu', skill: 'other', hint: ['Two persons: I switch off, you sleep.', 'شخصان: أنا أغلق وأنت تنام.'] }],
  ['order', 'Kelimeleri unutmamak için cümle yazıyorum.', 'I write sentences so as not to forget the words.', 'أكتب جملًا كي لا أنسى الكلمات.', { hint: ['The aim first, the action last.', 'الغاية أولًا والفعل أخيرًا.'] }],
  ['b1-mak-uzere', ['mc', 'Şarjım ___ üzere, seni sonra ararım.', ['bitmek', 'bitmeye', 'bitmesi'], 0, 'bitmek üzere.', '‏bitmek üzere.', { skill: 'about', hint: ['Which form stands before üzere?', 'أي صيغة تقف قبل üzere؟'], no: { 'bitmeye': ['No case ending.', 'بلا لاحقة حالة.'], 'bitmesi': ['No possessive.', 'بلا ملكية.'] } }]],
  ['mc', 'Çocukların ___ için bahçe yaptık.', ['oynaması', 'oynamak', 'oynamamız'], 0, 'We build, the children play.', 'نحن نبني والأطفال يلعبون.', { skill: 'other', hint: ['Who plays?', 'من يلعب؟'], no: { 'oynamak': ['Then we play ourselves.', 'عندها نحن من يلعب.'], 'oynamamız': ['That is “we”.', 'هذه «نحن».'] } }],
  ['b1-mak-uzere', ['fill', 'Tam uyumak üzere___, kapı çaldı. (ben)', 'ydim', 'was, ben', 'üzere + y + dim.', '‏üzere + y + dim.', { stem: 'üzere', skill: 'about', hint: ['As in evdeydim.', 'مثل evdeydim.'] }]],
  ['mc', 'Neden koşuyorsun? — Otobüse ___.', ['yetişmek için', 'yetişmeden', 'yetiştim'], 0, 'The aim.', 'الهدف.', { skill: 'same', hint: ['The aim of running.', 'الهدف من الركض.'], no: { 'yetişmeden': ['That is “without catching it”.', 'هذه «دون أن ألحق به».'], 'yetiştim': ['Then why still run?', 'إذن لماذا ما زلت تركض؟'] } }]
],
practice: [
  ['do', 'Join them with -mAk için', 'اربطهما بـ ‎-mAk için', 'Süt almak istedim. Markete gittim.', 'Süt almak için markete gittim.|Ben süt almak için markete gittim.', 'almak için.', '‏almak için.', { skill: 'same' }],
  ['do', 'Join them with -mAmAk için', 'اربطهما بـ ‎-mAmAk için', 'Üşümek istemiyorum. Kazak giyiyorum.', 'Üşümemek için kazak giyiyorum.|Ben üşümemek için kazak giyiyorum.', 'üşü-memek için.', 'üşü-memek için.', { skill: 'same' }],
  ['do', 'Join them: two persons', 'اربطهما: شخصان', 'Sen anla. Yavaş konuşuyorum.', 'Anlaman için yavaş konuşuyorum.|Senin anlaman için yavaş konuşuyorum.', 'anla-ma-n için.', 'anla-ma-n için.', { skill: 'other' }],
  ['fill', 'Misafirlerin rahat et___ için odayı hazırladık.', 'mesi|meleri', 'so that they …', 'et-me-si.', 'et-me-si.', { stem: 'et', skill: 'other' }],
  ['b1-mak-uzere', ['tr', 'The film is about to start.', 'الفيلم على وشك أن يبدأ.', 'Film başlamak üzere.', { skill: 'about' }]],
  ['tr', 'I came to help.', 'جئت كي أساعد.', 'Yardım etmek için geldim.|Ben yardım etmek için geldim.', { skill: 'same' }],
  ['tr', 'I’m saying this so that you know. (sen)', 'أقول هذا كي تعرف.', 'Bunu bilmen için söylüyorum.|Bunu senin bilmen için söylüyorum.', { skill: 'other' }],
  ['fix', 'Sen dinlenmek için sana sandalye getirdim.', 'Senin dinlenmen için sana sandalye getirdim.|Dinlenmen için sana sandalye getirdim.|Dinlenmen için sandalye getirdim.', 'Two persons: dinlenmen için.', 'شخصان: ‏dinlenmen için.', { skill: 'other' }],
  ['fix', 'Türkçe öğrenmem için geldim.', 'Türkçe öğrenmek için geldim.', 'One person: -mek için.', 'شخص واحد: ‎-mek için.', { skill: 'same' }],
  ['b1-mak-uzere', ['fix', 'Yemek pişmeye üzere.', 'Yemek pişmek üzere.', 'No case before üzere.', 'لا لاحقة قبل üzere.', { skill: 'about' }]],
  ['build', 'biz / ev / al- / para / biriktir- (şimdiki zaman)', 'Ev almak için para biriktiriyoruz.|Biz ev almak için para biriktiriyoruz.', 'Say why you are saving money.', 'قل لماذا تدخرون المال.', { skill: 'same' }]
],
dictation: [['Seni görmek için geldim.', 'I came to see you.', 'جئت كي أراك.'], ['Unutmamak için yazıyorum.', 'I write so as not to forget.', 'أكتب كي لا أنسى.'], ['Tren kalkmak üzere.', 'The train is about to leave.', 'القطار على وشك المغادرة.']],
readMore: [
  ['mc', 'What is Zeynep Hanım’s message?', [['Know your own way of learning', 'اعرف طريقتك في التعلم'], ['Everybody must draw maps', 'على الجميع رسم خرائط'], ['Learning by heart is best', 'الحفظ هو الأفضل']], 0, '“Tek bir doğru yol yok.”', '«Tek bir doğru yol yok.»', { plain: true, pr: 'ما رسالة السيدة زينب؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Why do Lina’s feet move under the desk?', [['She learns by walking', 'تتعلم بالمشي'], ['She is cold', 'تشعر بالبرد'], ['She wants to leave', 'تريد أن تغادر']], 0, '“Yürürken öğreniyorum.”', '«Yürürken öğreniyorum.»', { plain: true, pr: 'لماذا تتحرك قدما لينا تحت المكتب؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Say what each of the five does in order to learn.', 'أغلق النص وقل ماذا يفعل كل من الخمسة كي يتعلم.'], model: 'Mei hatırlamak için harita çiziyor. Kerem diyalogları oynuyor. Olga telaffuzu için şarkı dinliyor. Yusuf öğrenmek için başkalarına anlatıyor. Lina ise yürüyerek öğreniyor.' },
mission: { title: ['My plan for the next month', 'خطتي للشهر القادم'], task: ['Make a real plan for your Turkish. Say what you will do and what for. Aloud first, then write it and hang it up.', 'ضع خطة حقيقية لتعلم التركية. قل ماذا ستفعل ولأي غاية. بصوت عالٍ أولًا ثم اكتبها وعلّقها.'],
  steps: [['Your aim', 'هدفك'], ['Three actions with -mAk için', 'ثلاثة أفعال مع ‎-mAk için'], ['One with -mAmAk için', 'فعل مع ‎-mAmAk için'], ['Who can help, and how: -mAsI için', 'من يساعدك وكيف: ‎-mAsI için'], ['How you will know that it worked', 'كيف ستعرف أن الخطة نجحت']],
  model: 'Amacım üç ay sonra Türkçe bir iş görüşmesi yapabilmek. Yeni kelimeler öğrenmek için her sabah on kart çalışacağım. Unutmamak için cumartesileri hepsini tekrar edeceğim. Konuşmak için komşum Ayşe Teyze’yle çay içeceğim; yavaş konuşması için ondan rica edeceğim. Kulağımın alışması için otobüste podcast dinleyeceğim. Ayın sonunda bir deneme görüşmesi yapacağım.' },
aloud: ['Seni görmek için geldim.', 'Unutmamak için yazıyorum.', 'Anlaman için yavaş konuşuyorum.', 'Film başlamak üzere!'],
auto: { min: 45, need: [['any', 3, 'için', 'için three times', 'için ثلاث مرات'], ['any', 1, 'mamak|memek|unutmamak', '-mAmAk için', '‎-mAmAk için']] },
slips: [
  { who: 'ar', bad: 'Geldim için öğrenmek.', good: 'Öğrenmek için geldim.', why: ['“Likay ataʿallam” comes first in Turkish.', '«كي أتعلم» تسبق الفعل في التركية.'] },
  { who: 'en', bad: 'Öğrenmeye geldim için.', good: 'Öğrenmek için geldim.', why: ['“To” before a verb of purpose is -mek için.', '«كي» هي ‎-mek için.'] },
  { who: 'all', bad: 'sen anlamak için', good: 'senin anlaman için', why: ['Another person: -man.', 'شخص آخر: ‎-man.'] },
  { who: 'all', bad: 'başlamaya üzere', good: 'başlamak üzere', why: ['üzere wants the bare -mak.', '‏üzere تطلب ‎-mak مجردة.'] }
],
test: [
  ['mc', 'Sınavı ___ için çok çalıştı.', ['kazanmak', 'kazanması', 'kazanma'], 0, 'One person.', 'شخص واحد.', { skill: 'same' }],
  ['mc', 'Babam bizim iyi bir evde ___ için gece de çalışıyor.', ['yaşamamız', 'yaşamak', 'yaşamanız'], 0, 'He works, we live.', 'هو يعمل ونحن نعيش.', { skill: 'other' }],
  ['b1-mak-uzere', ['mc', 'Güneş ___, eve dönelim.', ['batmak üzere', 'batmak için', 'batması üzere'], 0, 'about to set.', 'على وشك الغروب.', { skill: 'about' }]],
  ['fill', 'Kimseyi uyandır___ için ayakkabılarımı çıkardım.', 'mamak', 'so as not to', 'uyandır-mamak.', 'uyandır-mamak.', { stem: 'uyandır', skill: 'same' }],
  ['do', 'Join them: two persons', 'اربطهما: شخصان', 'Bitkiler büyüsün. Su veriyorum.', 'Bitkilerin büyümesi için su veriyorum.|Bitkilerin büyümesi için onlara su veriyorum.', 'büyü-me-si için.', 'büyü-me-si için.', { skill: 'other' }],
  ['do', 'Join them with -mAk için', 'اربطهما بـ ‎-mAk için', 'Dinlenmek istiyoruz. Köye gidiyoruz.', 'Dinlenmek için köye gidiyoruz.|Biz dinlenmek için köye gidiyoruz.', 'dinlenmek için.', '‏dinlenmek için.', { skill: 'same' }],
  ['tr', 'I called to ask something.', 'اتصلت كي أسأل عن شيء.', 'Bir şey sormak için aradım.|Bir şey sormak için seni aradım.|Bir şey sormak için sizi aradım.', { skill: 'same' }],
  ['b1-mak-uzere', ['tr', 'I was about to call you. (sen)', 'كنت على وشك الاتصال بك.', 'Seni aramak üzereydim.|Ben seni aramak üzereydim.|Tam seni aramak üzereydim.', { skill: 'about' }]],
  ['fix', 'Çocuk uyumak için annesi şarkı söyledi.', 'Çocuğun uyuması için annesi şarkı söyledi.', 'Two persons: uyuması için.', 'شخصان: ‏uyuması için.', { skill: 'other' }],
  ['fix', 'Bu kahve sen için.', 'Bu kahve senin için.', 'senin için.', '‏senin için.', { skill: 'same' }]
],
recall: [['I came to see you. (sen)', 'جئت كي أراك.', 'Seni görmek için geldim.'], ['I write so as not to forget.', 'أكتب كي لا أنسى.', 'Unutmamak için yazıyorum.'], ['so that you understand (sen)', 'كي تفهم', 'anlaman için'], ['The film is about to start.', 'الفيلم على وشك أن يبدأ.', 'Film başlamak üzere.'], ['I was about to leave.', 'كنت على وشك الخروج.', 'Çıkmak üzereydim.'], ['This is for you. (sen)', 'هذا من أجلك.', 'Bu senin için.'], ['a concrete example', 'مثال ملموس', 'somut bir örnek']],
skills: { same: ['in order to: one person', 'كي: شخص واحد'], other: ['so that: two persons', 'كي: شخصان'], about: ['about to', 'على وشك'] }
});
