/* B2 · 2C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b2-2c', {
tag: 'b2-digi-zaman', min: 100, sittings: 3,
can: [['Say “when I …” and show the person', 'أن تقول «عندما …» مع إظهار الشخص'], ['Catch one exact moment', 'أن تلتقط لحظة بعينها'], ['Talk about future moments', 'أن تتحدث عن لحظات قادمة'], ['Explain on the phone why you are late', 'أن تشرح بالهاتف سبب تأخرك']],
warm: [
  ['b1-beri', ['fill', 'Taşındığ___ beri mutluyuz. (biz)', 'ımızdan', 'since we …', 'taşındığ-ımız-dan.', 'taşındığ-ımız-dan.', { skill: 'form' }]],
  ['b1-inca', ['do', 'Join them with -(y)IncA', 'اربطهما بـ ‎-(y)IncA', 'Vapur geldi. Bindik.', 'Vapur gelince bindik.', 'gel-ince.', 'gel-ince.']],
  ['b2-edilgen', ['mc', 'Köprü 1973’te ___.', ['açıldı', 'açtı', 'açılıyor'], 0, 'It was opened.', 'افتُتح.', { no: { 'açtı': ['The bridge opened something?', 'الجسر فتح شيئًا؟'], 'açılıyor': ['1973 is past.', '‏1973 ماضٍ.'] } }]]
],
intro: {
  title: 'Tam kapıdan çıktığım sırada …', en: 'Just as I was going out of the door …', ar: 'في اللحظة التي خرجت فيها من الباب …',
  scene: ['The concert starts in ten minutes. Hana is at the door of the hall, Yusuf is on the phone.', 'تبدأ الحفلة بعد عشر دقائق. هنا عند باب القاعة ويوسف على الهاتف.'],
  lines: [
    ['Hana', 'Yusuf, neredesin? Seni aradığımda neden açmadın?', 'Yusuf, where are you? Why didn’t you answer when I called you?', 'يوسف، أين أنت؟ لماذا لم ترد عندما اتصلت بك؟'],
    ['Yusuf', 'Sen aradığın zaman metrodaydım, telefon çekmedi.', 'When you called I was in the metro, there was no signal.', 'عندما اتصلتِ كنت في المترو، لم تكن هناك إشارة.'],
    ['Hana', 'Yarım saat önce çıkmalıydın!', 'You should have left half an hour ago!', 'كان ينبغي أن تخرج قبل نصف ساعة!'],
    ['Yusuf', 'Çıktım! Ama tam kapıdan çıktığım sırada kedi kaçtı.', 'I did! But just as I was going out of the door the cat ran away.', 'خرجت! لكن القطة هربت في اللحظة التي خرجت فيها من الباب.'],
    ['Hana', 'Yakaladın mı?', 'Did you catch it?', 'هل أمسكتها؟'],
    ['Yusuf', 'Evet, kucağımda. Geldiğimde anlatırım … Kediler konsere girebiliyor mu?', 'Yes, it’s in my arms. I’ll tell you when I get there … Are cats allowed into the concert?', 'نعم، هي في حضني. سأحكي لك عندما أصل … هل يُسمح للقطط بدخول الحفلة؟']
  ],
  notice: [
    ['mc', '“Seni aradığımda”: who called?', [['Hana', 'هنا'], ['Yusuf', 'يوسف'], ['the cat', 'القطة']], 0, 'Hana is speaking; -ım shows “I”.', 'هنا هي المتكلمة، و‎-ım تدل على «أنا».', { plain: true, pr: '\u200e“Seni aradığımda”: مَن اتصل؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Yusuf neden geç kaldı?', ['Kedi kaçtı.', 'Metro bozuldu.', 'Uyuyordu.'], 0, '“Tam kapıdan çıktığım sırada kedi kaçtı.”', '«Tam kapıdan çıktığım sırada kedi kaçtı.»']
  ]
},
rules: [
  { h: ['When, with the person: -DIğImdA', 'عندما، مع الشخص: ‎-DIğImdA'],
    p: [['You know geldiğimden beri. Put -da instead of -dan beri: geldiğimde, when I came. geldiğinde can be “you” or “he”: add sen or o if it is not clear.', 'تعرف geldiğimden beri. ضع ‎-da بدل ‎-dan beri: ‏geldiğimde عندما أتيت. و geldiğinde قد تعني «أنت» أو «هو»: أضف sen أو o إن لم يكن واضحًا.']],
    parts: [[[['gel', 's', 'come', 'يأتي'], ['diğ', 'n', '-ing', 'مجيء'], ['im', 'o', 'my', 'ـي'], ['de', 'c', 'at', 'عند']], 'when I came', 'عندما أتيت']],
    table: { head: ['Who', '-DIğIndA', '-DIğI zaman'], rows: [['ben', 'gittiğimde', 'gittiğim zaman'], ['sen', 'gittiğinde', 'gittiğin zaman'], ['o', 'gittiğinde', 'gittiği zaman'], ['biz', 'gittiğimizde', 'gittiğimiz zaman'], ['siz', 'gittiğinizde', 'gittiğiniz zaman'], ['onlar', 'gittiklerinde', 'gittikleri zaman']] },
    check: [['mc', 'Biz sinemaya ___ film başlıyordu.', ['girdiğimizde', 'girdiğimde', 'girdiğimizden'], 0, 'biz: -diğimiz-de.', 'مع biz: ‏‎-diğimiz-de.', { skill: 'person', no: { 'girdiğimde': ['That is “I”.', 'هذه «أنا».'], 'girdiğimizden': ['That goes with beri.', 'هذه مع beri.'] } }]] },
  { h: ['The same with zaman', 'المعنى نفسه مع zaman'],
    p: [['geldiğim zaman = geldiğimde. No case ending before zaman. With “not”: Uyumadığım zaman başım ağrır.', '‏geldiğim zaman = geldiğimde.‎ لا لاحقة حالة قبل zaman. ومع النفي: ‏Uyumadığım zaman başım ağrır.']],
    check: [['mc', 'Sen ___ zaman ben çocuktum.', ['doğduğun', 'doğduğunda', 'doğdun'], 0, 'No -da before zaman.', 'لا ‎-da قبل zaman.', { skill: 'person', no: { 'doğduğunda': ['Either -da or zaman, not both.', 'إما ‎-da أو zaman، لا كلتاهما.'], 'doğdun': ['A plain past cannot stand before zaman.', 'لا يقف الماضي البسيط قبل zaman.'] } }]] },
  { h: ['Later: -(y)AcAğIm zaman', 'لاحقًا: ‎-(y)AcAğIm zaman'],
    p: [['A moment that is still to come, and you prepare for it: Gideceğin zaman haber ver, tell me when you’re going to leave (before you go). Compare: Gittiğinde haber ver, tell me when you’ve got there.', 'لحظة لم تأتِ بعد وتستعد لها: ‏Gideceğin zaman haber ver أخبرني حين تنوي الذهاب (قبل الذهاب). قارن: ‏Gittiğinde haber ver أخبرني عندما تصل.']],
    pair: [['Yemek yapacağım zaman seni ararım.', 'When I’m going to cook I’ll call you. (before)', 'حين أهمّ بالطبخ أتصل بك. (قبل)'], ['Yemek yaptığım zaman seni ararım.', 'When I cook I call you.', 'عندما أطبخ أتصل بك.']],
    check: [['mc', 'Uçağa ___ zaman telefonunu kapat.', ['bineceğin', 'bindin', 'binecek'], 0, 'Just before boarding, sen.', 'قبيل الصعود، مع sen.', { skill: 'time', no: { 'bindin': ['A plain past cannot stand before zaman.', 'لا يقف الماضي البسيط قبل zaman.'], 'binecek': ['The person is missing.', 'ينقص الشخص.'] } }]] },
  { h: ['Exactly then: -DIğI sırada', 'في تلك اللحظة: ‎-DIğI sırada'],
    p: [['sıra + da: in the very moment. Tam çıktığım sırada telefon çaldı. About to happen: Tren kalkacağı sırada bir çocuk koştu. tam makes it even sharper.', '‏sıra + da: في اللحظة ذاتها. ‏Tam çıktığım sırada telefon çaldı.‎ وعلى وشك الحدوث: ‏Tren kalkacağı sırada bir çocuk koştu.‎ و tam تزيدها دقة.']],
    check: [['mc', 'Tam “Nerede kaldı?” dediğim ___ kapı çaldı.', ['sırada', 'sürece', 'kadar'], 0, 'at that very moment.', 'في تلك اللحظة بالذات.', { skill: 'time', no: { 'sürece': ['That is “as long as”.', 'هذه «ما دام».'], 'kadar': ['That is “until; as much as”.', 'هذه «حتى؛ بقدر».'] } }]] },
  { h: ['-IncA or -DIğIndA?', '‎-IncA أم ‎-DIğIndA؟'],
    p: [['-ince: one thing leads to the next (Kapıyı açınca kedi kaçtı). -diğinde: the time frame, often with -Iyordu (Eve geldiğimde herkes uyuyordu). Often both are right.', '‎-ince: أمر يقود إلى آخر (‏Kapıyı açınca kedi kaçtı). ‎-diğinde: إطار زمني، وغالبًا مع ‎-Iyordu (‏Eve geldiğimde herkes uyuyordu). وكثيرًا ما تصح كلتاهما.']],
    check: [['mc', 'Bu şehre ilk ___ kimseyi tanımıyordum.', ['geldiğimde', 'gelirsem', 'gelene kadar'], 0, 'The time frame, ben.', 'الإطار الزمني، مع ben.', { skill: 'time', no: { 'gelirsem': ['That is “if I come”.', 'هذه «إن أتيت».'], 'gelene kadar': ['That is “until”.', 'هذه «حتى».'] } }]] }
],
graded: [
  { h: ['1. When', '1. عندما'], ex: [['Eve geldiğimde kimse yoktu.', 'When I came home there was nobody.', 'عندما أتيت إلى البيت لم يكن أحد.'], ['Çocuk olduğum zaman burada tramvay vardı.', 'When I was a child there was a tram here.', 'عندما كنت طفلًا كان هنا ترام.'], ['Tam çıktığım sırada telefon çaldı.', 'Just as I was leaving the phone rang.', 'رن الهاتف في اللحظة التي خرجت فيها.']] },
  { h: ['2. When … not', '2. عندما لا'], ex: [['Uyumadığım zaman başım ağrır.', 'When I don’t sleep my head aches.', 'يؤلمني رأسي عندما لا أنام.'], ['Beni bulamadığında ne yaptın?', 'What did you do when you couldn’t find me?', 'ماذا فعلت عندما لم تجدني؟']] },
  { h: ['3. Later', '3. لاحقًا'], ex: [['Gideceğin zaman haber ver.', 'Tell me when you’re going to leave.', 'أخبرني حين تنوي الذهاب.'], ['Büyüdüğünde ne olmak istiyorsun?', 'What do you want to be when you grow up?', 'ماذا تريد أن تصبح عندما تكبر؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Aradığımda sesin çok garipti.', 'When I called your voice was very strange.', 'عندما اتصلت كان صوتك غريبًا جدًا.'], ['— Diş hekimindeydim. Ağzım açıktı!', 'I was at the dentist’s. My mouth was open!', 'كنت عند طبيب الأسنان. كان فمي مفتوحًا!'], ['— Neden açtın o zaman?', 'Then why did you answer?', 'لماذا رددت إذن؟'], ['— Telefonu doktor açtı!', 'It was the dentist who answered!', 'الطبيب هو من رد!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Köprü açıldığında şehrin iki yakası birleşti, ama vapurlar yine de boş kalmadı.', 'When the bridge opened the two sides of the city were joined, but even so the ferries did not stay empty.', 'عندما افتُتح الجسر اتصل جانبا المدينة، ومع ذلك لم تبقَ العبّارات فارغة.'], ['Tren kalkacağı sırada yaşlı bir kadın geldi, makinist de onu gördüğü zaman bekledi.', 'Just as the train was about to leave an old woman came, and when the driver saw her he waited.', 'جاءت امرأة مسنّة والقطار على وشك المغادرة، وعندما رآها السائق انتظر.']] }
],
later: ['geldiğim gün, the day I came; gittiğim şehir, the city I went to: other nouns can stand after -DIğI too. All of them come in Unit 4.', '‏geldiğim gün اليوم الذي أتيت فيه؛ ‏gittiğim şehir المدينة التي ذهبت إليها: يمكن أن تأتي أسماء أخرى بعد ‎-DIğI أيضًا. كلها في الوحدة 4.', [['git', 's', 'go', 'يذهب'], ['tiğ', 'n', 'that', 'التي'], ['im', 'o', 'I', 'أنا'], [' şehir', 's', 'city', 'مدينة']]],
coreNote: ['Transport words first; the museum words are easy to look up.', 'كلمات المواصلات أولًا، وكلمات المتاحف يسهل الرجوع إليها.'],
core: [
  { h: ['Transport', 'المواصلات'], w: [['gar', [['garda', 'at the main station', 'في المحطة الرئيسية']], [['gardan kalkmak', 'to leave from the main station', 'الانطلاق من المحطة']]], ['aktarma', [['aktarmalı', 'with a change', 'مع تبديل']], [['aktarma yapmak', 'to change (lines)', 'يبدّل الخط']]], ['raylı sistem', [['raylı sistemler', 'rail systems', 'أنظمة سككية']], [['raylı sistemle gitmek', 'to go by rail', 'التنقل بالسكك']]], ['fayton', [['faytonla', 'by carriage', 'بالعربة']], [['faytona binmek', 'to take a carriage', 'ركوب العربة']]], ['yakıt', [['yakıtı bitti', 'it ran out of fuel', 'نفد وقودها']], [['yakıt almak', 'to get fuel', 'التزود بالوقود']]]] },
  { h: ['Size and value', 'الحجم والقيمة'], w: [['kapasite', [['kapasitesi', 'its capacity', 'سعته']], [['yüksek kapasite', 'high capacity', 'سعة عالية']]], ['kabin', [['kabinde', 'in the cabin', 'في المقصورة']], [['kabin bagajı', 'cabin luggage', 'أمتعة المقصورة']]], ['fevkalade', [['fevkalade güzel', 'extraordinarily beautiful', 'جميل للغاية']], [['fevkalade bir gün', 'an excellent day', 'يوم رائع']]], ['sergilemek', [['sergileniyor', 'it is on display', 'معروض']], [['eski arabaları sergilemek', 'to exhibit old cars', 'عرض سيارات قديمة']]]] }
],
extra: [['vapur', 'ferry', 'عبّارة'], ['iskele', 'pier', 'رصيف'], ['tam o sırada', 'at that very moment', 'في تلك اللحظة بالذات'], ['trafiğe takılmak', 'to get stuck in traffic', 'يعلق في الازدحام'], ['telefon çekmiyor', 'there is no signal', 'لا توجد إشارة'], ['geç kalmak', 'to be late', 'يتأخر'], ['yolcu', 'passenger', 'راكب'], ['durak', 'stop', 'موقف']],
guided: [
  ['match', [['geldiğimde', 'when I came · عندما أتيت'], ['geleceğim zaman', 'when I’m going to come · حين أنوي المجيء'], ['geldiğim sırada', 'just as I was coming · لحظة مجيئي'], ['geldiğimden beri', 'since I came · منذ أتيت'], ['geldiğim sürece', 'as long as I come · ما دمت آتي']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['fill', 'Biz istasyona vardığ___ kimse yoktu.', 'ımızda', 'when, biz', 'vardığ-ımız-da.', 'vardığ-ımız-da.', { stem: 'vardığ', skill: 'person', hint: ['First “we”, then the case “at”.', '«نحن» أولًا ثم حالة «عند».'], see: ['Eve geldiğimde kimse yoktu.', 'When I came home there was nobody.', 'عندما أتيت إلى البيت لم يكن أحد.'] }],
  ['mc', 'Onlar ___ biz yemek yiyorduk.', ['geldiklerinde', 'geldiğimizde', 'geldiğinizde'], 0, 'onlar: -diklerinde.', 'مع onlar: ‏‎-diklerinde.', { skill: 'person', hint: ['Who came?', 'مَن أتى؟'], no: { 'geldiğimizde': ['That is “we”.', 'هذه «نحن».'], 'geldiğinizde': ['That is siz.', 'هذه siz.'] } }],
  ['order', 'Tam uyuyacağım sırada komşum şarkı söylemeye başladı.', 'Just as I was about to fall asleep my neighbour began to sing.', 'بدأ جاري يغني وأنا على وشك النوم.', { hint: ['“Exactly at the moment …” first.', '«في اللحظة التي …» أولًا.'] }],
  ['mc', 'Alışverişe ___ zaman bana söyle, ben de geleyim.', ['çıkacağın', 'çıktığın', 'çıkmadığın'], 0, 'Before you go.', 'قبل أن تذهب.', { skill: 'time', hint: ['He wants to come along: before or after?', 'يريد أن يرافقك: قبل أم بعد؟'], no: { 'çıktığın': ['Then you have left already.', 'عندها تكون قد خرجت.'], 'çıkmadığın': ['Then you don’t go at all.', 'عندها لا تخرج أصلًا.'] } }],
  ['fill', 'Ben küçük olduğum ___ bu sokakta top oynuyorduk.', 'zaman', 'one word: when', 'olduğum zaman.', '‏olduğum zaman.', { skill: 'time', hint: ['No case ending before it.', 'لا لاحقة حالة قبلها.'] }],
  ['mc', 'Sen beni ___ duştaydım.', ['aradığında', 'aradığımda', 'aradığın'], 0, 'sen: -dığın-da.', 'مع sen: ‏‎-dığın-da.', { skill: 'person', hint: ['Who called whom?', 'مَن اتصل بمَن؟'], no: { 'aradığımda': ['Then I called.', 'عندها أنا من اتصل.'], 'aradığın': ['-da or zaman is missing.', 'تنقص ‎-da أو zaman.'] } }],
  ['mc', 'Randevuna geç kaldın. Telefonda ne dersin?', ['Özür dilerim, trafiğe takıldım. On dakikaya oradayım.', 'Geç kaldım işte.', 'Sen çok erken gelmişsin.'], 0, 'Sorry, the reason, and when.', 'اعتذار ثم السبب ثم متى.', { skill: 'time', hint: ['Three small parts: sorry, why, when.', 'ثلاثة أجزاء: اعتذار، سبب، متى.'], no: { 'Geç kaldım işte.': ['No apology and no information.', 'بلا اعتذار ولا معلومات.'], 'Sen çok erken gelmişsin.': ['That makes it the other’s fault.', 'هذه تلقي اللوم على الآخر.'] } }]
],
practice: [
  ['do', 'Join them with -DIğIndA (ben)', 'اربطهما بـ ‎-DIğIndA', 'Uyandım. Saat ondu.', 'Uyandığımda saat ondu.|Ben uyandığımda saat ondu.', 'uyan-dığ-ım-da.', 'uyan-dığ-ım-da.', { skill: 'person' }],
  ['do', 'Say it with zaman', 'قلها بـ zaman', 'Seni gördüğümde mutlu oluyorum.', 'Seni gördüğüm zaman mutlu oluyorum.|Ben seni gördüğüm zaman mutlu oluyorum.', 'gördüğüm zaman.', '‏gördüğüm zaman.', { skill: 'person' }],
  ['do', 'Join them with -DIğI sırada', 'اربطهما بـ ‎-DIğI sırada', 'Duştan çıktım. Tam o anda elektrik kesildi.', 'Tam duştan çıktığım sırada elektrik kesildi.|Duştan çıktığım sırada elektrik kesildi.|Tam ben duştan çıktığım sırada elektrik kesildi.', 'çık-tığ-ım sırada.', 'çık-tığ-ım sırada.', { skill: 'time' }],
  ['fill', 'Siz geldiğ___ hava çok sıcaktı.', 'inizde', 'when, siz', 'geldiğ-iniz-de.', 'geldiğ-iniz-de.', { stem: 'geldiğ', skill: 'person' }],
  ['fill', 'Yola çıkacağ___ zaman bana mesaj at. (sen)', 'ın', 'ending, sen', 'çıkacağ-ın.', 'çıkacağ-ın.', { stem: 'çıkacağ', skill: 'time' }],
  ['tr', 'when we were children', 'عندما كنا أطفالًا', 'çocuk olduğumuz zaman|çocuk olduğumuzda|biz çocuk olduğumuzda|biz çocuk olduğumuz zaman|çocukken|biz çocukken', { skill: 'person' }],
  ['tr', 'When I came home everybody was sleeping.', 'عندما أتيت إلى البيت كان الجميع نائمين.', 'Eve geldiğimde herkes uyuyordu.|Eve geldiğim zaman herkes uyuyordu.|Ben eve geldiğimde herkes uyuyordu.|Ben eve geldiğim zaman herkes uyuyordu.', { skill: 'person' }],
  ['tr', 'Tell me when you’re going to leave. (sen, gitmek)', 'أخبرني حين تنوي الذهاب.', 'Gideceğin zaman haber ver.|Gideceğin zaman bana haber ver.|Gideceğin zaman bana söyle.|Gideceğin zaman söyle.', { skill: 'time' }],
  ['fix', 'Ben geldiğinde sen uyuyordun.', 'Ben geldiğimde sen uyuyordun.', 'ben: -diğim-de.', 'مع ben: ‏‎-diğim-de.', { skill: 'person' }],
  ['fix', 'Hasta olduğumda zaman çorba içerim.', 'Hasta olduğum zaman çorba içerim.|Hasta olduğumda çorba içerim.', 'Either -da or zaman.', 'إما ‎-da أو zaman.', { skill: 'person' }],
  ['build', 'öğretmen / sınıf / gir- / öğrenciler / ayağa kalk- (-DIğIndA, geçmiş)', 'Öğretmen sınıfa girdiğinde öğrenciler ayağa kalktı.|Öğretmen sınıfa girdiğinde öğrenciler ayağa kalktılar.|Öğretmen sınıfa girdiği zaman öğrenciler ayağa kalktı.', 'The teacher came in and everybody stood up.', 'دخل المعلم فوقف الجميع.', { skill: 'person' }]
],
dictation: [['Eve geldiğimde kimse yoktu.', 'When I came home there was nobody.', 'عندما أتيت إلى البيت لم يكن أحد.'], ['Gideceğin zaman haber ver.', 'Tell me when you’re going to leave.', 'أخبرني حين تنوي الذهاب.'], ['Tam çıktığım sırada telefon çaldı.', 'Just as I was leaving the phone rang.', 'رن الهاتف في اللحظة التي خرجت فيها.']],
readMore: [
  ['mc', 'What does the ferry have that the tunnel has not?', [['People who notice each other', 'أناس يلاحظ بعضهم بعضًا'], ['More speed', 'سرعة أكبر'], ['Newer cabins', 'مقصورات أحدث']], 0, '“Tünelde kimse kimsenin yüzüne bakmaz.”', '«Tünelde kimse kimsenin yüzüne bakmaz.»', { plain: true, pr: 'ماذا في العبّارة وليس في النفق؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Tutanağa “halat sıkıştı” yazdım. Why?', [['He waited for the young man and hid it', 'انتظر الشاب وأخفى ذلك'], ['The rope was old', 'كان الحبل قديمًا'], ['The captain was ill', 'كان القبطان مريضًا']], 0, 'A kind little lie for three minutes.', 'كذبة صغيرة لطيفة من أجل ثلاث دقائق.', { plain: true, pr: '\u200e“Tutanağa halat sıkıştı yazdım.”\u200e لماذا؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Tell the story of the young man in five sentences, with two “when” forms.', 'أغلق النص. احكِ قصة الشاب في خمس جمل مع صيغتين من «عندما».'], model: 'Genç adam her sabah aynı köşede uyuyordu. Vapur Beşiktaş’a varacağı sırada halatçı onu uyandırıyordu. Genç bir gün gelmediğinde herkes merak etti. On dokuz gün sonra takım elbiseyle geldi, çünkü mezun oldu. Vapur vardığında halatçı ona ilk kez adını sordu.' },
mission: { title: ['The day everything went wrong', 'يوم سار كل شيء بالعكس'], task: ['Tell a journey, real or invented, on which one thing after the other happened. Aloud first, then in writing.', 'احكِ رحلة حقيقية أو متخيلة حدث فيها أمر بعد آخر. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['Where you were going, and how', 'إلى أين كنت ذاهبًا وكيف'], ['Two sentences with -DIğImdA', 'جملتان مع ‎-DIğImdA'], ['One exact moment: tam … sırada', 'لحظة بعينها: ‏tam … sırada'], ['Who helped you', 'مَن ساعدك'], ['How it ended', 'كيف انتهت']],
  model: 'Geçen bayram ailemi görmek için otobüsle Konya’ya gidiyordum. Otogara vardığımda otobüsüm kalkmak üzereydi. Tam bindiğim sırada çantam açıldı ve bütün portakallar yere düştü! Eğilip toplarken gözlüğüm de kırıldı. Yanımdaki teyze bana gülümsedi ve portakallardan birini soydu. Yolda çok sohbet ettik. Konya’ya geldiğimizde beni ailesiyle tanıştırdı. O gün gözlüğümü kaybettim ama iyi bir dost kazandım.' },
aloud: ['Eve geldiğimde kimse yoktu.', 'Tam çıktığım sırada telefon çaldı.', 'Gideceğin zaman haber ver.', 'Özür dilerim, trafiğe takıldım.'],
auto: { min: 50, need: [['any', 2, 'ğımda|ğimde|ğumda|ğümde|ğında|ğinde|ğunda|ğünde|ğımızda|ğimizde|ğumuzda|ğümüzde|klarında|klerinde|zaman', '-DIğIndA / zaman twice', '‎-DIğIndA / zaman مرتين'], ['any', 1, 'sırada', 'sırada', 'sırada']] },
slips: [
  { who: 'ar', bad: 'Ne zaman geldim, kimse yoktu.', good: 'Geldiğimde kimse yoktu.', why: ['ne zaman only asks; “ʿindamā” is an ending.', '‏ne zaman للسؤال فقط، و«عندما» لاحقة.'] },
  { who: 'en', bad: 'Zaman ben geldim …', good: 'Ben geldiğim zaman …', why: ['zaman stands at the end of its part.', '‏zaman تأتي في آخر جزئها.'] },
  { who: 'all', bad: 'ben geldiğinde', good: 'ben geldiğimde', why: ['ben: -im.', 'مع ben: ‏‎-im.'] },
  { who: 'all', bad: 'geldiğimde zaman', good: 'geldiğim zaman', why: ['One of the two is enough.', 'واحدة منهما تكفي.'] }
],
test: [
  ['mc', 'Ben çocuk ___ bu şehirde metro yoktu.', ['olduğumda', 'olduğunda', 'olmuş'], 0, 'ben: -duğum-da.', 'مع ben: ‏‎-duğum-da.', { skill: 'person' }],
  ['mc', 'Tam ışık yeşile döndüğü ___ motor durdu.', ['sırada', 'beri', 'sürece'], 0, 'at that very moment.', 'في تلك اللحظة بالذات.', { skill: 'time' }],
  ['mc', 'Bana ___ zaman önce telefon et, belki evde olmam.', ['geleceğin', 'geldiğin', 'gelmediğin'], 0, 'Before you come.', 'قبل أن تأتي.', { skill: 'time' }],
  ['fill', 'Sen beni aradığ___ yemek yiyordum.', 'ında', 'when, sen', 'aradığ-ın-da.', 'aradığ-ın-da.', { stem: 'aradığ', skill: 'person' }],
  ['fill', 'Onlar evlendik___ zaman ben beş yaşındaydım.', 'leri', 'ending, onlar', 'evlendik-leri.', 'evlendik-leri.', { stem: 'evlendik', skill: 'person' }],
  ['do', 'Join them with -DIğIndA (biz)', 'اربطهما بـ ‎-DIğIndA', 'Eve döndük. Kapı açıktı.', 'Eve döndüğümüzde kapı açıktı.|Biz eve döndüğümüzde kapı açıktı.', 'dön-düğ-ümüz-de.', 'dön-düğ-ümüz-de.', { skill: 'person' }],
  ['tr', 'When I saw him he was laughing.', 'عندما رأيته كان يضحك.', 'Onu gördüğümde gülüyordu.|Onu gördüğüm zaman gülüyordu.|Ben onu gördüğümde gülüyordu.|Ben onu gördüğüm zaman gülüyordu.', { skill: 'person' }],
  ['tr', 'when I don’t sleep', 'عندما لا أنام', 'uyumadığım zaman|uyumadığımda|ben uyumadığım zaman|ben uyumadığımda', { skill: 'person' }],
  ['fix', 'Tren geldi zaman herkes koştu.', 'Tren geldiği zaman herkes koştu.', 'gel-diğ-i zaman.', 'gel-diğ-i zaman.', { skill: 'person' }],
  ['fix', 'Biz vardığımda kimse yoktu.', 'Biz vardığımızda kimse yoktu.', 'biz: -dığımız-da.', 'مع biz: ‏‎-dığımız-da.', { skill: 'person' }]
],
recall: [['When I came home there was nobody.', 'عندما أتيت إلى البيت لم يكن أحد.', 'Eve geldiğimde kimse yoktu.'], ['Just as I was leaving the phone rang.', 'رن الهاتف في اللحظة التي خرجت فيها.', 'Tam çıktığım sırada telefon çaldı.'], ['Tell me when you’re going to leave. (sen)', 'أخبرني حين تنوي الذهاب.', 'Gideceğin zaman haber ver.'], ['When I don’t sleep my head aches.', 'يؤلمني رأسي عندما لا أنام.', 'Uyumadığım zaman başım ağrır.'], ['when we arrived', 'عندما وصلنا', 'vardığımızda'], ['I got stuck in traffic.', 'علقت في الازدحام.', 'Trafiğe takıldım.'], ['to change (lines)', 'يبدّل الخط', 'aktarma yapmak']],
skills: { person: ['when + person', 'عندما + الشخص'], time: ['which moment', 'أي لحظة'], form: ['the form', 'الصيغة'] }
});
