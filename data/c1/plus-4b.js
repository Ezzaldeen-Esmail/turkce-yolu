/* C1 · 4B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-4b', {
tag: 'c1-digi-kadar', min: 100, sittings: 3,
can: [['Say “as much as …”', 'أن تقول «بقدر ما …»'], ['Say “as far as I know”', 'أن تقول «على حد علمي»'], ['Say “as you know” and “the moment …”', 'أن تقول «كما تعلم» و«فور …»'], ['Answer in a job interview', 'أن تجيب في مقابلة عمل']],
warm: [
  ['c1-olmak', ['fill', 'Akşama bitirmiş olur___. (ben)', 'um', 'ending, ben', 'olur-um.', 'olur-um.', { stem: 'olur' }]],
  ['a2-gibi-kadar', ['mc', 'Bu çanta taş ___ ağır.', ['kadar', 'için', 'beri'], 0, 'As heavy as a stone.', 'ثقيلة بقدر الحجر.', { no: { 'için': ['That is “for”.', 'هذه «لأجل».'], 'beri': ['That is “since”.', 'هذه «منذ».'] } }]],
  ['b2-digi-zaman', ['fill', 'Eve geldi___ zaman ara. (sen)', 'ğin', 'when you come', 'geldi-ğ-in zaman.', '‏geldi-ğ-in zaman.', { stem: 'geldi' }]]
],
intro: {
  title: 'Bildiğim kadarıyla …', en: 'As far as I know …', ar: 'على حد علمي …',
  scene: ['Karim has a job interview in half an hour. Defne is helping him on the phone.', 'لدى كريم مقابلة عمل بعد نصف ساعة. ودفنه تساعده على الهاتف.'],
  lines: [
    ['Defne', 'Şirketi araştırdın mı?', 'Have you looked the company up?', 'هل بحثت عن الشركة؟'],
    ['Karim', 'Bildiğim kadarıyla ayakkabı satıyorlar.', 'As far as I know they sell shoes.', 'على حد علمي يبيعون الأحذية.'],
    ['Defne', 'Karim, yazılım şirketi bu! Olduğun gibi davran, ama biraz da oku.', 'Karim, it’s a software company! Be yourself, but read a little too.', 'كريم، هذه شركة برمجيات! تصرف على طبيعتك، لكن اقرأ قليلًا أيضًا.'],
    ['Karim', 'Düşündüğüm kadar kolay olmayacak galiba.', 'It probably won’t be as easy as I thought.', 'يبدو أنها لن تكون سهلة كما ظننت.'],
    ['Defne', 'Odaya girdiğin gibi gülümse. İstedikleri kadar soru sorsunlar.', 'Smile the moment you enter the room. Let them ask as many questions as they like.', 'ابتسم فور دخولك الغرفة. وليسألوا بقدر ما يشاؤون.'],
    ['Karim', 'Kapıdayım! Ayakkabılarımı da onlardan aldım sanıyordum …', 'I’m at the door! And I thought I’d bought my shoes from them …', 'أنا عند الباب! وكنت أظن أنني اشتريت حذائي منهم …']
  ],
  notice: [
    ['mc', '“Bildiğim kadarıyla …” How sure is Karim?', [['He knows a little and leaves room for a mistake', 'يعرف قليلًا ويترك مجالًا للخطأ'], ['He is quite sure', 'متأكد تمامًا'], ['He is joking', 'يمزح']], 0, 'As far as I know …', 'على حد علمي …', { plain: true, pr: '\u200e“Bildiğim kadarıyla …”\u200e ما مدى تأكد كريم؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Şirket ne yapıyor?', ['Yazılım', 'Ayakkabı', 'Çanta'], 0, '“Yazılım şirketi bu!”', '«Yazılım şirketi bu!»']
  ]
},
rules: [
  { h: ['As much as: istediğin kadar', 'بقدر ما: ‏istediğin kadar'],
    p: [['-DIğI + kadar, with the person inside: istediğim, istediğin, istediği kadar. İstediğin kadar kal. With an adjective it compares: Sandığım kadar zor değil.', '‎-DIğI + kadar والشخص في الداخل: ‏istediğim, istediğin, istediği kadar. ‏İstediğin kadar kal.‎ ومع صفة للمقارنة: ‏Sandığım kadar zor değil.']],
    parts: [[[['iste', 's', 'want', 'يريد'], ['diğ', 'n', 'that', 'ما'], ['iniz', 'o', 'you (pl.)', 'أنتم'], ['kadar', 's', 'as much as', 'بقدر']], 'as much as you like', 'بقدر ما تشاؤون']],
    check: [['mc', 'Sınav ___ kadar zor değildi.', ['düşündüğüm', 'düşünen', 'düşünmek'], 0, 'As hard as I had thought.', 'صعبًا كما ظننت.', { skill: 'much', no: { 'düşünen': ['That is “the one who thinks”.', 'هذه «الذي يفكر».'], 'düşünmek': ['The person is missing.', 'ينقص الشخص.'] } }]] },
  { h: ['With the future: yiyebileceğin kadar', 'مع المستقبل: ‏yiyebileceğin kadar'],
    p: [['Still to come? -(y)AcAğI kadar: Tabağına yiyebileceğin kadar al. Taşıyabileceğimiz kadar kitap aldık.', 'لم يحدث بعد؟ ‎-(y)AcAğI kadar: ‏Tabağına yiyebileceğin kadar al.‎ ‏Taşıyabileceğimiz kadar kitap aldık.']],
    check: [['mc', 'Yanına ___ kadar eşya al; yol uzun.', ['taşıyabileceğin', 'taşıdı', 'taşırken'], 0, 'As much as you can carry.', 'بقدر ما تستطيع حمله.', { skill: 'much', no: { 'taşıdı': ['A person and -ğ- are needed.', 'نحتاج الشخص و ‎-ğ-.'], 'taşırken': ['That is “while carrying”.', 'هذه «أثناء الحمل».'] } }]] },
  { h: ['As far as I know: bildiğim kadarıyla', 'على حد علمي: ‏bildiğim kadarıyla'],
    p: [['Four phrases to learn whole: bildiğim, duyduğum, gördüğüm, anladığım kadarıyla. Each one leaves room for a mistake; in an interview they are honest and polite.', 'أربع عبارات تُحفظ كاملة: ‏bildiğim, duyduğum, gördüğüm, anladığım kadarıyla. كل منها تترك مجالًا للخطأ، وهي صادقة ومهذبة في المقابلة.']],
    check: [['mc', '___ kadarıyla banka altıda kapanıyor; ama emin değilim.', ['Bildiğim', 'Bilmem', 'Bilerek'], 0, 'As far as I know …', 'على حد علمي …', { skill: 'much', no: { 'Bilmem': ['That is “I don’t know”.', 'هذه «لا أعرف».'], 'Bilerek': ['That is “on purpose”.', 'هذه «عمدًا».'] } }]] },
  { h: ['As, and the moment: -DIğI gibi', 'كما، وفور: ‏‎-DIğI gibi'],
    p: [['1. as: Bildiğiniz gibi, yarın tatil. Söylediğim gibi yap. 2. the moment: Eve girdiği gibi yattı. A sudden second action tells you that it is number 2.', '1. كما: ‏Bildiğiniz gibi, yarın tatil. ‏Söylediğim gibi yap.‎ 2. فور: ‏Eve girdiği gibi yattı.‎ الفعل الثاني المفاجئ يدلك على المعنى الثاني.']],
    pair: [['Anlattığım gibi yaptı.', 'He did it as I had explained.', 'فعله كما شرحت.'], ['Anlattığım gibi koştu.', 'He ran the moment I told him.', 'ركض فور أن أخبرته.']],
    check: [['c1-digi-gibi', ['mc', '“Zil çaldığı gibi çocuklar dışarı fırladı.” gibi means …', [['the moment', 'فور'], ['like', 'مثل'], ['although', 'رغم أن']], 0, 'Sudden: the moment it rang.', 'مفاجئ: فور رنينه.', { plain: true, pr: '\u200e“Zil çaldığı gibi çocuklar dışarı fırladı.”\u200e هنا gibi تعني …', skill: 'as', no: { 'like': ['A bell doesn’t rush out.', 'الجرس لا يندفع خارجًا.'] } }]]] },
  { h: ['Not only that: -mAdIğI gibi', 'ليس هذا فقط: ‏‎-mAdIğI gibi'],
    p: [['Two bad things, the second worse: Özür dilemediği gibi bir de bana kızdı. In the second half you often hear bir de, üstelik or da.', 'أمران سيئان والثاني أسوأ: ‏Özür dilemediği gibi bir de bana kızdı.‎ وفي النصف الثاني تسمع غالبًا ‏bir de أو üstelik أو da.']],
    check: [['c1-digi-gibi', ['mc', 'Geç kaldığı için üzülmediği ___ bir de güldü.', ['gibi', 'kadar', 'için'], 0, 'Not only wasn’t he sorry …', 'لم يأسف، بل فوق ذلك …', { skill: 'notonly', no: { 'kadar': ['No amount is compared here.', 'لا مقارنة مقدار هنا.'], 'için': ['That gives a reason.', 'هذه تعطي سببًا.'] } }]]] }
],
graded: [
  { h: ['1. As much as', '1. بقدر ما'], ex: [['İstediğin kadar kal.', 'Stay as long as you like.', 'ابقَ بقدر ما تشاء.'], ['Elimden geldiği kadar yardım ederim.', 'I’ll help as much as I can.', 'سأساعد بقدر استطاعتي.'], ['Sandığım kadar zor değilmiş.', 'It wasn’t as hard as I thought.', 'لم يكن صعبًا كما ظننت.']] },
  { h: ['2. As far as', '2. على حد …'], ex: [['Bildiğim kadarıyla kapalı.', 'As far as I know it’s closed.', 'على حد علمي هو مغلق.'], ['Duyduğum kadarıyla iyi bir şirket.', 'From what I’ve heard it’s a good company.', 'حسب ما سمعت هي شركة جيدة.']] },
  { h: ['3. As; the moment; not only', '3. كما؛ فور؛ ليس فقط'], ex: [['Her şey istediğim gibi oldu.', 'Everything turned out as I wanted.', 'سار كل شيء كما أردت.'], ['Yattığım gibi uyudum.', 'I fell asleep the moment I lay down.', 'نمت فور أن استلقيت.'], ['Gelmediği gibi haber de vermedi.', 'Not only did he not come, he didn’t let us know either.', 'لم يأتِ، بل لم يخبرنا أيضًا.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— En güçlü yanınız nedir?', 'What is your greatest strength?', 'ما أقوى صفاتك؟'], ['— Gördüğünüz gibi, zamanında geliyorum.', 'As you can see, I come on time.', 'كما ترون، آتي في الموعد.'], ['— Görüşmeniz dündü.', 'Your interview was yesterday.', 'كانت مقابلتك أمس.'], ['— O hâlde söylediğim kadar dikkatli değilmişim.', 'In that case I’m not as careful as I said.', 'إذن لست دقيقًا كما قلت.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Bir işe, sizi seçtikleri kadar siz de onları seçerek girersiniz; bunu unuttuğunuz gibi soruların yarısını kaybedersiniz.', 'You enter a job by choosing them as much as they choose you; the moment you forget this you lose half the questions.', 'تدخل عملًا باختيارك لهم بقدر اختيارهم لك؛ وفور أن تنسى هذا تخسر نصف الأسئلة.'], ['Bana inanmadıkları gibi, anladığım kadarıyla hikâyemi de herkese anlatmışlar.', 'Not only did they not believe me; as far as I understand, they’ve told everyone my story.', 'لم يصدقوني، بل على حد فهمي حكوا قصتي للجميع.']] }
],
later: ['kadar has a second big use with ki: O kadar güldük ki …, we laughed so much that …: 5A.', 'لـ kadar استعمال كبير آخر مع ki: ‏O kadar güldük ki …‎ ضحكنا لدرجة أن …: 5A.', [['gül', 's', 'laugh', 'يضحك'], ['dü', 't', 'past', 'ماضٍ'], ['k', 'e', 'we', 'نحن']]],
coreNote: ['Words for applying for a job.', 'كلمات للتقدم إلى عمل.'],
core: [
  { h: ['Applying', 'التقديم'], w: [['ön yazı', [['ön yazım', 'my cover letter', 'خطاب التقديم']], [['ön yazı yazmak', 'to write a cover letter', 'كتابة خطاب التقديم']]], ['mülakat hazırlığı', [['mülakatta', 'in the interview', 'في المقابلة']], [['mülakat hazırlığı yapmak', 'to prepare for the interview', 'التحضير للمقابلة']]], ['staj', [['stajyer', 'intern', 'متدرب']], [['staj yapmak', 'to do an internship', 'القيام بتدريب عملي']]], ['unvan', [['unvanı', 'his title', 'لقبه الوظيفي']], [['yeni unvanım', 'my new title', 'لقبي الوظيفي الجديد']]], ['tazminat', [['tazminatı', 'his compensation', 'تعويضه']], [['tazminat almak', 'to receive compensation', 'الحصول على تعويض']]]] },
  { h: ['How one seems', 'كيف يبدو المرء'], w: [['imaj', [['imajı', 'its image', 'صورته']], [['iyi bir imaj bırakmak', 'to leave a good image', 'ترك صورة جيدة']]], ['motivasyon', [['motivasyonum', 'my motivation', 'دافعي']], [['motivasyonu yüksek', 'highly motivated', 'عالي الدافعية']]], ['analitik', [['analitik düşünür', 'he thinks analytically', 'يفكر تحليليًا']], [['analitik düşünme', 'analytical thinking', 'التفكير التحليلي']]], ['vizyon', [['vizyonu', 'its vision', 'رؤيته']], [['şirketin vizyonu', 'the company’s vision', 'رؤية الشركة']]]] },
  { h: ['Weighing up', 'الموازنة'], w: [['ölçüp biçmek', [['ölçüp biçti', 'he weighed it up', 'وازن الأمور']], [['kararı ölçüp biçmek', 'to weigh up the decision', 'التفكير مليًا في القرار']]], ['artış göstermek', [['artış gösterdi', 'it showed an increase', 'سجل ارتفاعًا']], [['satışlar artış gösterdi', 'sales have increased', 'سجلت المبيعات ارتفاعًا']]], ['esna', [['bu esnada', 'in the meantime', 'في هذه الأثناء']], [['görüşme esnasında', 'during the interview', 'أثناء المقابلة']]]] }
],
extra: [['bildiğim kadarıyla', 'as far as I know', 'على حد علمي'], ['elimden geldiği kadar', 'as much as I can', 'بقدر استطاعتي'], ['bildiğiniz gibi', 'as you know', 'كما تعلمون'], ['olduğu gibi', 'as it is', 'كما هو'], ['öz geçmiş', 'CV', 'سيرة ذاتية'], ['deneyim', 'experience', 'خبرة'], ['insan kaynakları', 'human resources', 'الموارد البشرية'], ['başvuru', 'application', 'طلب تقديم']],
guided: [
  ['c1-digi-gibi', ['match', [['istediğim kadar', 'as much as I like · بقدر ما أشاء'], ['istediğim gibi', 'the way I want · كما أريد'], ['bildiğim kadarıyla', 'as far as I know · على حد علمي'], ['bildiğin gibi', 'as you know · كما تعلم'], ['gelmediği gibi …', 'not only didn’t he come … · لم يأتِ، بل …']], 'Match the phrase with its meaning.', 'صل العبارة بمعناها.']],
  ['fill', 'İstedi___ kadar soru sorabilirsin. (sen)', 'ğin', 'ending, sen', 'istedi-ğ-in.', 'istedi-ğ-in.', { stem: 'istedi', skill: 'much', hint: ['sorabilirsin: sen.', '‏sorabilirsin تعني sen.'] }],
  ['mc', 'Ev, fotoğraflarda ___ kadar büyük değil.', ['göründüğü', 'görünen', 'görünmek'], 0, 'As big as it looks.', 'كبيرًا كما يبدو.', { skill: 'much', hint: ['The house looks: o.', 'البيت يبدو: o.'], see: ['Sandığım kadar zor değilmiş.', 'It wasn’t as hard as I thought.', 'لم يكن صعبًا كما ظننت.'], no: { 'görünen': ['Before kadar the person is needed: -DIğI.', 'قبل kadar نحتاج الشخص: ‎-DIğI.'], 'görünmek': ['The person is missing.', 'ينقص الشخص.'] } }],
  ['order', 'Duyduğum kadarıyla yeni müdür çok gençmiş.', 'From what I’ve heard the new manager is very young.', 'حسب ما سمعت، المدير الجديد شاب جدًا.', { hint: ['The careful phrase opens the sentence.', 'العبارة المتحفظة تفتتح الجملة.'] }],
  ['c1-digi-gibi', ['mc', 'Haberi ___ gibi seni aradım.', ['aldığım', 'alan', 'almak'], 0, 'The moment I got the news.', 'فور أن تلقيت الخبر.', { skill: 'as', hint: ['The moment I …', 'فور أن …'], no: { 'alan': ['That is “the one who gets”.', 'هذه «الذي يتلقى».'], 'almak': ['The person is missing.', 'ينقص الشخص.'] } }]],
  ['c1-digi-gibi', ['fill', 'Teşekkür etmedi___ gibi bir de şikâyet etti. (o)', 'ği', 'ending, o', 'etmedi-ğ-i.', 'etmedi-ğ-i.', { stem: 'etmedi', skill: 'notonly', hint: ['Two bad things about him.', 'أمران سيئان عنه.'] }]],
  ['fill', 'Bitirebilece___ kadar iş al. (sen)', 'ğin', 'future, sen', 'bitirebileceğin.', '‏bitirebileceğin.', { skill: 'much', hint: ['al: sen.', '‏al تعني sen.'] }],
  ['mc', 'Mülakatta bilmediğin bir şey soruyorlar. En dürüst cevap: …', ['Bildiğim kadarıyla şöyle; ama kontrol etmem gerekir.', 'Tabii, çok iyi bilirim!', 'Bilmem.'], 0, 'Honest, and still helpful.', 'صادق ومفيد.', { skill: 'much', hint: ['Say what you know and how sure you are.', 'قل ما تعرفه ومدى تأكدك.'], no: { 'Tabii, çok iyi bilirim!': ['The next question will find you out.', 'السؤال التالي سيكشفك.'], 'Bilmem.': ['True, but the conversation is over.', 'صحيح، لكن الحديث ينتهي.'] } }]
],
practice: [
  ['do', 'Join them with kadar (I thought so)', 'اربطهما بـ kadar', 'Yol uzun sandım. Yol uzun değildi.', 'Yol sandığım kadar uzun değildi.|Yol, sandığım kadar uzun değildi.', 'sandığım kadar.', '‏sandığım kadar.', { skill: 'much' }],
  ['c1-digi-gibi', ['do', 'The moment: -DIğI gibi', 'فور: ‎-DIğI gibi', 'Beni gördü. Kaçtı.', 'Beni gördüğü gibi kaçtı.', 'gördüğü gibi.', '‏gördüğü gibi.', { skill: 'as' }]],
  ['c1-digi-gibi', ['do', 'Not only …: -mAdIğI gibi', 'ليس فقط: ‎-mAdIğI gibi', 'Yardım etmedi. Güldü.', 'Yardım etmediği gibi güldü.|Yardım etmediği gibi bir de güldü.|Yardım etmediği gibi üstelik güldü.', 'etmediği gibi bir de …', '‏etmediği gibi bir de …', { skill: 'notonly' }]],
  ['fill', 'Anladığım kadar___ toplantı ertelenmiş.', 'ıyla', 'as far as', 'kadarıyla.', '‏kadarıyla.', { stem: 'kadar', skill: 'much' }],
  ['c1-digi-gibi', ['fill', 'Her şey planladı___ gibi gitti. (ben)', 'ğım', 'ending, ben', 'planladı-ğ-ım.', 'planladı-ğ-ım.', { stem: 'planladı', skill: 'as' }]],
  ['tr', 'Stay as long as you like. (sen)', 'ابقَ بقدر ما تشاء.', 'İstediğin kadar kal.|İstediğin kadar kalabilirsin.', { skill: 'much' }],
  ['tr', 'As far as I know the bank is closed.', 'على حد علمي البنك مغلق.', 'Bildiğim kadarıyla banka kapalı.|Benim bildiğim kadarıyla banka kapalı.', { skill: 'much' }],
  ['c1-digi-gibi', ['tr', 'As you know, tomorrow is a holiday. (siz)', 'كما تعلمون، غدًا عطلة.', 'Bildiğiniz gibi yarın tatil.|Bildiğiniz gibi, yarın tatil.', { skill: 'as' }]],
  ['fix', 'Ben biliyorum kadarıyla gelmeyecek.', 'Bildiğim kadarıyla gelmeyecek.|Benim bildiğim kadarıyla gelmeyecek.', 'bil-diğ-im kadarıyla.', '‏bil-diğ-im kadarıyla.', { skill: 'much' }],
  ['c1-digi-gibi', ['fix', 'Eve geldim gibi uyudum.', 'Eve geldiğim gibi uyudum.', 'gel-diğ-im gibi.', '‏gel-diğ-im gibi.', { skill: 'as' }]],
  ['build', 'ben / el- / gel- / siz / yardım et- (kalıp, geniş zaman)', 'Elimden geldiği kadar size yardım ederim.|Size elimden geldiği kadar yardım ederim.|Ben size elimden geldiği kadar yardım ederim.', 'Offer to help as much as you can.', 'اعرض المساعدة بقدر استطاعتك.', { skill: 'much' }]
],
dictation: [['Bildiğim kadarıyla kapalı.', 'As far as I know it’s closed.', 'على حد علمي هو مغلق.'], ['Yattığım gibi uyudum.', 'I fell asleep the moment I lay down.', 'نمت فور أن استلقيت.'], ['İstediğin kadar kal.', 'Stay as long as you like.', 'ابقَ بقدر ما تشاء.']],
readMore: [
  ['mc', 'What does the clock that is seven minutes fast show?', [['how the company treats people', 'كيف تعامل الشركة الناس'], ['that nobody has money', 'أن لا أحد يملك المال'], ['the time in another country', 'الوقت في بلد آخر']], 0, 'Those who come early are made to feel guilty.', 'يُشعَر المبكرون بالذنب.', { plain: true, pr: 'ماذا تكشف الساعة المتقدمة سبع دقائق؟', ask: ['A thing and its meaning', 'شيء ومعناه'] }],
  ['mc', 'Who is really being interviewed?', [['the company', 'الشركة'], ['the clock maker', 'صانع الساعات'], ['the colleague’s wife', 'زوجة الزميل']], 0, 'Tuğba asks, the writer answers.', 'توبا تسأل والكاتب يجيب.', { plain: true, pr: 'مَن الذي تُجرى معه المقابلة حقًا؟', ask: ['The title: the other side', 'العنوان: الجانب الآخر'] }]
],
summary: { task: ['Close the text. Name one secret from the other side, tell what Tuğba did and what has changed since. Use kadar and gibi.', 'أغلق النص. اذكر سرًا من الجانب الآخر، واحكِ ماذا فعلت توبا وماذا تغيّر. استخدم kadar و gibi.'], model: 'Yazara göre özgeçmişler sandığımız kadar dikkatli okunmuyor; ilk bakış yirmi saniye sürüyor. Tuğba odaya girdiği gibi saatin ileri olduğunu fark etti. Sorulara da beklendiği gibi cevap vermedi, kendisi soru sordu. İşi kabul etmediği gibi şirkete iki sayfalık bir mektup yazdı. O günden beri görüşmelerde önce şirket kendini anlatıyor.' },
mission: { title: ['Two minutes about me', 'دقيقتان عني'], task: ['Introduce yourself for a job you would like. Aloud first, two minutes. Then write it as a cover letter. Say one thing that you can’t do yet.', 'قدّم نفسك لعمل تحبه. بصوت عالٍ أولًا، دقيقتان. ثم اكتبه كخطاب تقديم. واذكر شيئًا لا تستطيعه بعد.'],
  steps: [['Which job, and where you saw it', 'أي عمل وأين رأيته'], ['What you have done: one concrete thing', 'ماذا فعلت: شيء ملموس واحد'], ['What you know of them: … kadarıyla', 'ماذا تعرف عنهم: ‏… kadarıyla'], ['What you can’t do yet', 'ما لا تستطيعه بعد'], ['A polite end', 'خاتمة مهذبة']],
  model: 'Sayın Yetkili, sitenizde yayımladığınız “çiçekçi yardımcısı” ilanı için yazıyorum. Şam’da babamın küçük bir serası vardı; okuldan çıktığım gibi oraya koşardım. Orada gülleri değil, sabretmeyi öğrendim. Bildiğim kadarıyla dükkânınız en çok hastaneye çiçek gönderiyor. Bu yüzden notların doğru yazılmasının çiçekler kadar önemli olduğunu düşünüyorum. Türkçem sandığım kadar kötü değil, ama telefonda hâlâ zorlanıyorum; bunu öğrenmek istiyorum. İstediğiniz kadar deneme günü gelebilirim. Gördüğünüz gibi mektubum kısa. Çiçekler de öyle: Az konuşurlar, ama anlaşılırlar. Saygılarımla, Lina Haddad' },
aloud: ['Bildiğim kadarıyla kapalı.', 'İstediğin kadar kal.', 'Bildiğiniz gibi, yarın tatil.', 'Elimden geldiği kadar yardım ederim.'],
auto: { min: 65, need: [['any', 2, 'kadar|kadarıyla', 'kadar, kadarıyla', '‏kadar, kadarıyla'], ['any', 1, 'gibi', '… gibi', '‏… gibi']] },
slips: [
  { who: 'ar', bad: 'Kadar ben istiyorum …', good: 'İstediğim kadar …', why: ['“Biqadri mā urīdu”: in Turkish kadar comes last.', '«بقدر ما أريد»: ‏kadar تأتي آخرًا في التركية.'] },
  { who: 'en', bad: 'Bildiğim kadar banka kapalı.', good: 'Bildiğim kadarıyla banka kapalı.', why: ['“As far as I know” needs -ıyla; without it you compare an amount.', '«على حد علمي» تحتاج ‎-ıyla، ودونها هي مقارنة مقدار.'] },
  { who: 'all', bad: 'istediyim kadar', good: 'istediğim kadar', why: ['It is ğ, not y.', 'الحرف ğ لا y.'] },
  { who: 'all', bad: 'Geldiğim kadar yattım.', good: 'Geldiğim gibi yattım.', why: ['kadar: how much. gibi: how, or the moment.', '‏kadar: كم. ‏gibi: كيف، أو فور.'] }
],
test: [
  ['mc', 'Bu iş ___ kadar yorucu değilmiş.', ['anlattıkları', 'anlatan', 'anlatınca'], 0, 'As tiring as they told me.', 'متعبًا كما حكوا.', { skill: 'much' }],
  ['c1-digi-gibi', ['mc', 'Uçak indiği ___ telefonunu açtı.', ['gibi', 'kadar', 'için'], 0, 'The moment it landed.', 'فور هبوطها.', { skill: 'as' }]],
  ['c1-digi-gibi', ['mc', 'Ödünç aldığı kitabı geri vermediği gibi ___.', ['bir de kaybetmiş', 'çok teşekkür etti', 'hemen getirdi'], 0, 'The second is worse.', 'الثاني أسوأ.', { skill: 'notonly' }]],
  ['mc', '“Gördüğüm kadarıyla kimse yok.” The speaker …', [['leaves room for a mistake', 'يترك مجالًا للخطأ'], ['has searched every room', 'فتش كل غرفة'], ['is blind', 'أعمى']], 0, 'As far as I can see.', 'على حد ما أرى.', { plain: true, pr: '\u200e“Gördüğüm kadarıyla kimse yok.”\u200e المتكلم …', skill: 'much' }],
  ['fill', 'Dinlenmek istediğ___ kadar dinlenin. (siz)', 'iniz', 'ending, siz', 'istediğ-iniz.', 'istediğ-iniz.', { stem: 'istediğ', skill: 'much' }],
  ['c1-digi-gibi', ['fill', 'Tahmin etti___ gibi oldu. (biz)', 'ğimiz', 'ending, biz', 'etti-ğ-imiz.', 'etti-ğ-imiz.', { stem: 'etti', skill: 'as' }]],
  ['c1-digi-gibi', ['do', 'The moment: -DIğI gibi', 'فور: ‎-DIğI gibi', 'Uyandım. Seni aradım.', 'Uyandığım gibi seni aradım.', 'uyandığım gibi.', '‏uyandığım gibi.', { skill: 'as' }]],
  ['tr', 'I’ll help as much as I can.', 'سأساعد بقدر استطاعتي.', 'Elimden geldiği kadar yardım ederim.|Elimden geldiği kadar yardım edeceğim.|Elimden geldiğince yardım ederim.', { skill: 'much' }],
  ['tr', 'It wasn’t as hard as I thought.', 'لم يكن صعبًا كما ظننت.', 'Sandığım kadar zor değildi.|Sandığım kadar zor değilmiş.|Düşündüğüm kadar zor değildi.|Düşündüğüm kadar zor değilmiş.', { skill: 'much' }],
  ['c1-digi-gibi', ['fix', 'Ben söylediğin gibi yap.', 'Benim söylediğim gibi yap.|Söylediğim gibi yap.', 'söyle-diğ-im: I said it.', '‏söyle-diğ-im: أنا قلت.', { skill: 'as' }]]
],
recall: [['As far as I know it’s closed.', 'على حد علمي هو مغلق.', 'Bildiğim kadarıyla kapalı.'], ['Stay as long as you like. (sen)', 'ابقَ بقدر ما تشاء.', 'İstediğin kadar kal.'], ['I fell asleep the moment I lay down.', 'نمت فور أن استلقيت.', 'Yattığım gibi uyudum.'], ['Not only did he not come, he didn’t let us know either.', 'لم يأتِ، بل لم يخبرنا أيضًا.', 'Gelmediği gibi haber de vermedi.'], ['As you know, tomorrow is a holiday. (siz)', 'كما تعلمون، غدًا عطلة.', 'Bildiğiniz gibi, yarın tatil.'], ['to write a cover letter', 'كتابة خطاب التقديم', 'ön yazı yazmak'], ['during the interview', 'أثناء المقابلة', 'görüşme esnasında']],
skills: { much: ['as much as; as far as', 'بقدر ما؛ على حد'], as: ['as; the moment', 'كما؛ فور'], notonly: ['not only that', 'ليس هذا فقط'] }
});
