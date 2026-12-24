/* B2 · 2B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b2-2b', {
tag: 'b2-tarafindan', min: 95, sittings: 3,
can: [['Say by whom something was done', 'أن تقول مَن قام بالفعل'], ['Read formal news and notices', 'أن تقرأ الأخبار والإعلانات الرسمية'], ['Ask about the source of a message', 'أن تسأل عن مصدر رسالة'], ['Choose between a formal and an everyday sentence', 'أن تختار بين جملة رسمية وجملة يومية']],
warm: [
  ['b2-edilgen', ['do', 'Leave the people out', 'احذف الفاعل', 'Yolu kapattılar.', 'Yol kapatıldı.', 'kapat-ıl-dı.', 'kapat-ıl-dı.']],
  ['b2-edilgen', ['mc', 'Bu haber dün ___.', ['silindi', 'sildi', 'sililti'], 0, 'After l: -in.', 'بعد l: ‎-in.', { no: { 'sildi': ['The news deleted something?', 'الخبر حذف شيئًا؟'], 'sililti': ['After l never -il.', 'بعد l لا تأتي ‎-il.'] } }]],
  ['a1-poss', ['fill', 'Bizim taraf___ (our side)', 'ımız', 'our', 'taraf-ımız.', 'taraf-ımız.', { stem: 'taraf' }]]
],
intro: {
  title: 'Bu mesaj kim tarafından yazıldı?', en: 'Who was this message written by?', ar: 'مَن كتب هذه الرسالة؟',
  scene: ['Omar’s phone is ringing without a pause. There is a new message in the group of his building.', 'هاتف عمر لا يهدأ. هناك رسالة جديدة في مجموعة العمارة.'],
  lines: [
    ['Omar', 'Bak: “Yarın su kesilecek, herkes küvetini doldursun!”', 'Look: “The water will be cut off tomorrow, everybody fill your bath!”', 'انظري: «ستُقطع المياه غدًا، ليملأ الجميع أحواضهم!»'],
    ['Lina', 'Bu mesaj kim tarafından yazıldı?', 'Who was this message written by?', 'مَن كتب هذه الرسالة؟'],
    ['Omar', 'Bilmiyorum. Nermin Teyze tarafından paylaşıldı.', 'I don’t know. It was shared by Aunt Nermin.', 'لا أعرف. شاركتها الخالة نرمين.'],
    ['Lina', 'Belediyece bir açıklama yapıldı mı?', 'Has a statement been made by the council?', 'هل صدر بيان من البلدية؟'],
    ['Omar', 'Bir dakika … Evet! Su kesilecekmiş ama Ankara’da!', 'One moment … Yes! The water will be cut off, but in Ankara!', 'لحظة … نعم! ستُقطع المياه لكن في أنقرة!'],
    ['Lina', 'Çok geç. Nermin Teyze’nin küveti çoktan doldu.', 'Too late. Aunt Nermin’s bath is already full.', 'فات الأوان. حوض الخالة نرمين امتلأ منذ زمن.']
  ],
  notice: [
    ['mc', '“Nermin Teyze tarafından paylaşıldı.” What does tarafından tell us?', [['who did it', 'مَن فعل ذلك'], ['where it happened', 'أين حدث'], ['when it happened', 'متى حدث']], 0, 'by Aunt Nermin.', 'من قِبَل الخالة نرمين.', { plain: true, pr: '\u200e“Nermin Teyze tarafından paylaşıldı.”\u200e بماذا تخبرنا tarafından؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Su nerede kesilecek?', ['Ankara’da', 'Omar’ın evinde', 'Her yerde'], 0, '“Ama Ankara’da!”', '«Ama Ankara’da!»']
  ]
},
rules: [
  { h: ['by: tarafından', 'من قِبَل: ‏tarafından'],
    p: [['taraf means “side”: Ali tarafından, literally “from Ali’s side”. The doer stands before it without an ending, and the verb is passive: Roman genç bir yazar tarafından yazıldı.', '‏taraf تعني «جهة»: ‏Ali tarafından أي «من جهة علي». يقف الفاعل قبلها بلا لاحقة، والفعل مبني للمجهول: ‏Roman genç bir yazar tarafından yazıldı.']],
    parts: [[[['Ali', 's', 'Ali', 'علي'], [' taraf', 's', 'side', 'جهة'], ['ı', 'o', 'his', 'ـه'], ['ndan', 'c', 'from', 'من']], 'by Ali', 'من قِبَل علي']],
    check: [['mc', 'Bu resim bir çocuk ___ yapıldı.', ['tarafından', 'tarafında', 'için'], 0, 'A child is the painter.', 'الطفل هو الرسام.', { skill: 'by', no: { 'tarafında': ['That is a place: at the side.', 'هذه مكان: في الجهة.'], 'için': ['That is “for a child”.', 'هذه «من أجل طفل».'] } }]] },
  { h: ['by me, by us', 'من قِبَلي، من قِبَلنا'],
    p: [['With pronouns taraf takes the person: benim tarafımdan, senin tarafından, onun tarafından, bizim tarafımızdan, sizin tarafınızdan, onlar tarafından.', 'مع الضمائر تأخذ taraf الشخص: ‏benim tarafımdan, senin tarafından, onun tarafından, bizim tarafımızdan, sizin tarafınızdan, onlar tarafından.']],
    check: [['mc', 'Bu karar ___ alınmadı.', ['bizim tarafımızdan', 'biz tarafından', 'bizim tarafından'], 0, 'bizim … -ımız-dan.', '‏bizim … -ımız-dan.', { skill: 'by', no: { 'biz tarafından': ['Pronouns take their “of” form: bizim.', 'الضمائر تأخذ صيغة الإضافة: ‏bizim.'], 'bizim tarafından': ['The person is missing on taraf.', 'الشخص ناقص في taraf.'] } }]] },
  { h: ['-CA: by an institution', '‎-CA: من قِبَل مؤسسة'],
    p: [['Formal texts put -ca / -ce / -ça / -çe on an institution or a group: belediyece kapatıldı, bakanlıkça açıklandı, uzmanlarca incelendi. After the ending -ı (its) an n comes in: valiliğince.', 'تضع النصوص الرسمية ‎-ca / -ce / -ça / -çe على مؤسسة أو جماعة: ‏belediyece kapatıldı, bakanlıkça açıklandı, uzmanlarca incelendi.‎ وبعد لاحقة الغائب ‎-ı تدخل n: ‏valiliğince.']],
    build: { ends: ['ca', 'ce', 'ça', 'çe'], words: [['belediye', 'ce'], ['bakanlık', 'ça'], ['uzmanlar', 'ca'], ['polis', 'çe'], ['hükümet', 'çe'], ['okul', 'ca']] },
    check: [['mc', 'Yol ___ kapatıldı.', ['belediyece', 'belediyeyi', 'belediyede'], 0, 'by the council.', 'من قِبَل البلدية.', { skill: 'ca', no: { 'belediyeyi': ['That is an object.', 'هذه مفعول به.'], 'belediyede': ['That is a place.', 'هذه مكان.'] } }]] },
  { h: ['When not to use it', 'متى لا نستخدمها'],
    p: [['In everyday speech say who did it: Bu pastayı annem yaptı. The passive with tarafından belongs to news, history and official letters, or when the doer is the news.', 'في الكلام اليومي قل من فعل: ‏Bu pastayı annem yaptı.‎ أما المجهول مع tarafından فمكانه الأخبار والتاريخ والرسائل الرسمية، أو حين يكون الفاعل هو الخبر.']],
    pair: [['Çayı babam yaptı.', 'My father made the tea. (at home)', 'أبي أعدّ الشاي. (في البيت)'], ['Telefon, Bell tarafından tanıtıldı.', 'The telephone was presented by Bell. (history)', 'قدّم بل الهاتف. (تاريخ)']],
    check: [['mc', 'At breakfast, about the jam: …', ['Reçeli ninem yaptı.', 'Reçel ninem tarafından yapıldı.', 'Reçel ninemce yapıldı.'], 0, 'At home: the active sentence.', 'في البيت: الجملة المبنية للمعلوم.', { pr: 'عند الفطور عن المربى: …', skill: 'style', no: { 'Reçel ninem tarafından yapıldı.': ['Correct, but it sounds like a news item.', 'صحيحة لكنها تبدو كخبر.'], 'Reçel ninemce yapıldı.': ['Grandma is not a ministry.', 'الجدة ليست وزارة.'] } }]] }
],
graded: [
  { h: ['1. By whom', '1. من قِبَل مَن'], ex: [['Bu roman genç bir yazar tarafından yazıldı.', 'This novel was written by a young writer.', 'كتب هذه الرواية كاتب شاب.'], ['Yol belediyece kapatıldı.', 'The road was closed by the council.', 'أغلقت البلدية الطريق.'], ['Bu şarkı herkes tarafından seviliyor.', 'This song is loved by everybody.', 'هذه الأغنية محبوبة من الجميع.']] },
  { h: ['2. Not', '2. النفي'], ex: [['Bu mesaj benim tarafımdan gönderilmedi.', 'This message was not sent by me.', 'لم أرسل أنا هذه الرسالة.'], ['Fotoğraf hiç kimse tarafından kontrol edilmedi.', 'The photo was checked by nobody.', 'لم يتحقق أحد من الصورة.']] },
  { h: ['3. Questions', '3. أسئلة'], ex: [['Bu haber kim tarafından yazıldı?', 'Who was this news item written by?', 'مَن كتب هذا الخبر؟'], ['Yarışma okulunuzca mı düzenleniyor?', 'Is the competition organised by your school?', 'هل تنظم مدرستكم المسابقة؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Bu güzel resim kim tarafından yapıldı?', 'Who was this beautiful picture painted by?', 'مَن رسم هذه اللوحة الجميلة؟'], ['— Kızım tarafından. Üç yaşında.', 'By my daughter. She’s three.', 'ابنتي. عمرها ثلاث سنوات.'], ['— Harika! Bu bir at mı?', 'Wonderful! Is it a horse?', 'رائع! هل هذا حصان؟'], ['— Hayır, o sizsiniz.', 'No, that’s you.', 'لا، هذا أنت.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Yalan haberler uzmanlarca incelendi: Doğru haberlerden daha hızlı yayılıyorlar.', 'False news was studied by experts: it spreads faster than true news.', 'درس خبراء الأخبار الكاذبة: إنها تنتشر أسرع من الصحيحة.'], ['Kayıp köpek bir hafta sonra balıkçılar tarafından karşı kıyıda bulundu.', 'The lost dog was found a week later by fishermen on the opposite shore.', 'وجد صيادون الكلب المفقود بعد أسبوع على الضفة المقابلة.']] }
],
coreNote: ['Words for messages, news and followers first.', 'كلمات الرسائل والأخبار والمتابعين أولًا.'],
core: [
  { h: ['Messages and news', 'الرسائل والأخبار'], w: [['basın', [['basında', 'in the press', 'في الصحافة']], [['yerel basın', 'the local press', 'الصحافة المحلية']]], ['mülâkat', [['mülâkatta', 'in the interview', 'في المقابلة']], [['mülâkata girmek', 'to go to an interview', 'يدخل مقابلة']]], ['takipçi', [['takipçileri', 'his followers', 'متابعوه']], [['bin takipçi', 'a thousand followers', 'ألف متابع']]], ['ileti', [['iletiler', 'messages', 'رسائل']], [['bir ileti göndermek', 'to send a message', 'إرسال رسالة']]], ['gizlilik', [['gizli', 'secret, private', 'سري']], [['gizlilik ayarları', 'privacy settings', 'إعدادات الخصوصية']]]] },
  { h: ['Actions', 'أفعال'], w: [['savunmak', [['savundu', 'he defended', 'دافع']], [['bir fikri savunmak', 'to defend an idea', 'الدفاع عن فكرة']]], ['başa çıkmak', [['başa çıkamıyorum', 'I can’t cope', 'لا أستطيع التعامل مع الأمر']], [['stresle başa çıkmak', 'to cope with stress', 'التعامل مع التوتر']]], ['temelini atmak', [['temeli atıldı', 'its foundation was laid', 'وُضع أساسه']], [['bir okulun temelini atmak', 'to lay the foundations of a school', 'وضع أساس مدرسة']]], ['anmak', [['andık', 'we commemorated', 'أحيينا الذكرى']], [['birini sevgiyle anmak', 'to remember somebody with love', 'ذكر شخص بمحبة']]]] },
  { h: ['Describing', 'الوصف'], w: [['masum', [['masum bir yalan', 'an innocent lie', 'كذبة بريئة']], [['masum bir soru', 'an innocent question', 'سؤال بريء']]], ['harikulade', [['harikuladeydi', 'it was marvellous', 'كان رائعًا']], [['harikulade bir manzara', 'a marvellous view', 'منظر رائع']]]] }
],
extra: [['tarafından', 'by', 'من قِبَل'], ['söylenti', 'rumour', 'إشاعة'], ['kaynak', 'source', 'مصدر'], ['paylaşmak', 'to share', 'يشارك'], ['yayılmak', 'to spread', 'ينتشر'], ['iddia', 'claim', 'ادعاء'], ['belediye', 'council, town hall', 'بلدية'], ['uzman', 'expert', 'خبير']],
guided: [
  ['match', [['benim tarafımdan', 'by me · من قِبَلي'], ['bizim tarafımızdan', 'by us · من قِبَلنا'], ['sizin tarafınızdan', 'by you (siz) · من قِبَلكم'], ['bakanlıkça', 'by the ministry · من قِبَل الوزارة'], ['uzmanlarca', 'by experts · من قِبَل خبراء']], 'Match the phrase with its meaning.', 'صل العبارة بمعناها.'],
  ['mc', 'Bu bina ünlü bir mimar tarafından ___.', ['yapıldı', 'yaptı', 'yapıyor'], 0, 'tarafından needs the passive.', '‏tarafından تحتاج المجهول.', { skill: 'by', hint: ['Is bina doing something?', 'هل تفعل bina شيئًا؟'], see: ['Bu roman genç bir yazar tarafından yazıldı.', 'This novel was written by a young writer.', 'كتب هذه الرواية كاتب شاب.'], no: { 'yaptı': ['Then the building made something.', 'عندها المبنى صنع شيئًا.'], 'yapıyor': ['Then the building is making something.', 'عندها المبنى يصنع شيئًا.'] } }],
  ['fill', 'Bu e-posta benim taraf___ yazılmadı.', 'ımdan', 'my side + from', 'taraf-ım-dan.', 'taraf-ım-dan.', { stem: 'taraf', skill: 'by', hint: ['First the person, then “from”.', 'الشخص أولًا ثم «من».'] }],
  ['suf', 'Sınav sonuçları bakanlık___ açıklandı.', 'ça', ['ça', 'ca', 'çe', 'ta'], 'bakanlık: ı → a; k → ç.', 'bakanlık: حركة ı ← ‏a؛ وبعد k تأتي ç.', { stem: 'bakanlık', skill: 'ca', hint: ['k is a hard consonant.', '‏k حرف مهموس.'], no: { 'ta': ['That is a place.', 'هذه مكان.'] } }],
  ['order', 'Yeni uygulama iki öğrenci tarafından geliştirildi.', 'The new app was developed by two students.', 'طوّر طالبان التطبيق الجديد.', { hint: ['What, by whom, verb.', 'ماذا، من قِبَل مَن، ثم الفعل.'] }],
  ['mc', 'Bir arkadaşın sana şaşırtıcı bir haber gönderdi. İlk soru: …', ['Kaynağı ne?', 'Kaç kişi okudu?', 'Bana da fotoğraf var mı?'], 0, 'The source comes first.', 'المصدر أولًا.', { skill: 'style', hint: ['How do we know that it is true?', 'كيف نعرف أنه صحيح؟'], no: { 'Kaç kişi okudu?': ['Many readers don’t make it true.', 'كثرة القراء لا تجعله صحيحًا.'], 'Bana da fotoğraf var mı?': ['A photo can be old or false.', 'قد تكون الصورة قديمة أو مزيفة.'] } }],
  ['fill', 'Toplantı üniversitemiz___ düzenlendi.', 'ce|tarafından', 'by (formal)', 'üniversitemiz-ce.', 'üniversitemiz-ce.', { skill: 'ca', hint: ['The formal ending for an institution.', 'اللاحقة الرسمية للمؤسسات.'] }],
  ['mc', 'Evde, annene: …', ['Bardağı ben kırdım.', 'Bardak benim tarafımdan kırıldı.', 'Bardak kırılmıştır.'], 0, 'At home, honestly and simply.', 'في البيت بصدق وبساطة.', { skill: 'style', hint: ['You are not a newspaper.', 'لست صحيفة.'], no: { 'Bardak benim tarafımdan kırıldı.': ['Correct, but like a police report.', 'صحيحة لكنها كتقرير شرطة.'], 'Bardak kırılmıştır.': ['Like an announcement, and who did it?', 'كأنها إعلان، ومَن فعلها؟'] } }]
],
practice: [
  ['do', 'Turn it into a news sentence with tarafından', 'حوّلها إلى جملة إخبارية مع tarafından', 'Genç bir kadın parayı buldu.', 'Para genç bir kadın tarafından bulundu.', 'Para … bulundu.', '‏Para … bulundu.', { skill: 'by' }],
  ['do', 'Turn it into a formal sentence with -CA', 'حوّلها إلى جملة رسمية مع ‎-CA', 'Belediye parkı kapattı.', 'Park belediyece kapatıldı.', 'belediye-ce.', 'belediye-ce.', { skill: 'ca' }],
  ['do', 'Say it simply, as at home', 'قلها ببساطة كما في البيت', 'Bu yemek babam tarafından pişirildi.', 'Bu yemeği babam pişirdi.|Babam bu yemeği pişirdi.', 'Now -(y)i comes back.', 'الآن تعود ‎-(y)i.', { skill: 'style' }],
  ['fill', 'Proje bizim tarafımız___ hazırlandı.', 'dan', 'from', 'tarafımız-dan.', 'tarafımız-dan.', { stem: 'tarafımız', skill: 'by' }],
  ['fill', 'Bu haber uzmanlar___ incelendi.', 'ca|tarafından', 'by (formal)', 'uzmanlar-ca.', 'uzmanlar-ca.', { skill: 'ca' }],
  ['tr', 'This photo was taken by my brother.', 'التقط أخي هذه الصورة.', 'Bu fotoğraf kardeşim tarafından çekildi.|Bu fotoğraf erkek kardeşim tarafından çekildi.|Bu fotoğraf ağabeyim tarafından çekildi.|Bu fotoğraf abim tarafından çekildi.', { skill: 'by' }],
  ['tr', 'Who was this written by?', 'مَن كتب هذا؟', 'Bu kim tarafından yazıldı?|Bu kimin tarafından yazıldı?', { skill: 'by' }],
  ['fix', 'Kapı Ali tarafından açtı.', 'Kapı Ali tarafından açıldı.', 'tarafından needs the passive.', '‏tarafından تحتاج المجهول.', { skill: 'by' }],
  ['fix', 'Mektup ben tarafından yazıldı.', 'Mektup benim tarafımdan yazıldı.', 'benim tarafımdan.', '‏benim tarafımdan.', { skill: 'by' }],
  ['fix', 'Haberi basın tarafından paylaşıldı.', 'Haber basın tarafından paylaşıldı.', 'haber is the subject.', '‏haber نائب الفاعل.', { skill: 'by' }],
  ['build', 'kayıp kedi / çocuklar / çatı / bul- (geçmiş, edilgen)', 'Kayıp kedi çocuklar tarafından çatıda bulundu.|Kayıp kedi çatıda çocuklar tarafından bulundu.|Kayıp kedi, çocuklar tarafından çatıda bulundu.', 'Write it for the local newspaper.', 'اكتبها للصحيفة المحلية.', { skill: 'by' }]
],
dictation: [['Yol belediyece kapatıldı.', 'The road was closed by the council.', 'أغلقت البلدية الطريق.'], ['Bu mesaj benim tarafımdan gönderilmedi.', 'This message was not sent by me.', 'لم أرسل أنا هذه الرسالة.'], ['Bu haber kim tarafından yazıldı?', 'Who was this news item written by?', 'مَن كتب هذا الخبر؟']],
readMore: [
  ['mc', 'Why did the rumour grow, although nobody lied?', [['Everyone added one word', 'أضاف كل واحد كلمة'], ['The child wanted to be famous', 'أراد الطفل الشهرة'], ['The council hid the truth', 'أخفت البلدية الحقيقة']], 0, '“Herkes sadece bir kelime ekledi.”', '«Herkes sadece bir kelime ekledi.»', { plain: true, pr: 'لماذا كبرت الإشاعة مع أن أحدًا لم يكذب؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', '“Peki hortumu oraya YILAN mı attı???” What does this message show?', [['The rumour goes on', 'الإشاعة مستمرة'], ['The snake was found', 'وُجدت الأفعى'], ['The writer is a fireman', 'الكاتب رجل إطفاء']], 0, 'Even the truth does not stop it.', 'حتى الحقيقة لا توقفها.', { plain: true, pr: '\u200e“Peki hortumu oraya YILAN mı attı???”\u200e ماذا تُظهر هذه الرسالة؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Tell the seven days in five sentences, two of them with tarafından or -CA.', 'أغلق النص. احكِ الأيام السبعة في خمس جمل، اثنتان منها مع tarafından أو ‎-CA.'], model: 'Bir çocuk gölette uzun bir şey gördü. Bu, bir komşu tarafından internette paylaşıldı. Yılan her gün büyüdü ve göletin çevresi belediyece kapatıldı. Pazar günü su, itfaiye tarafından boşaltıldı. Dipte sadece yeşil bir hortum vardı.' },
mission: { title: ['Breaking news from the kitchen', 'خبر عاجل من المطبخ'], task: ['Something small went wrong at home. Report it as the evening news: very serious. Read it aloud like a newsreader, then write it.', 'حدث شيء صغير في البيت. انقله كنشرة الأخبار بجدية تامة. اقرأه كمذيع ثم اكتبه.'],
  steps: [['A headline', 'عنوان'], ['What happened, when, where', 'ماذا حدث ومتى وأين'], ['Two sentences with tarafından', 'جملتان مع tarafından'], ['One with -CA', 'جملة مع ‎-CA'], ['What will be done now', 'ما الذي سيُفعل الآن']],
  model: 'Son dakika: Buzdolabında büyük kayıp! Dün gece saat 23.00’te son baklava dilimi, gizemli bir kişi tarafından yenildi. Olay sabah annem tarafından fark edildi. Ailemizce hemen bir toplantı düzenlendi. Kardeşimin tişörtünde küçük bir fıstık bulundu, ancak kendisi “Ben uyuyordum” dedi. Baklava kutusu bundan sonra babamın odasında saklanacak. Yeni baklava yarın alınacak. Gelişmeler tarafımdan size bildirilecektir.' },
aloud: ['Bu haber kim tarafından yazıldı?', 'Yol belediyece kapatıldı.', 'Kaynağı ne?', 'Bu mesaj benim tarafımdan gönderilmedi.'],
auto: { min: 50, need: [['any', 2, 'tarafından|tarafımdan|tarafımızdan', 'tarafından twice', 'tarafından مرتين'], ['any', 1, 'ince|ınca|mizce|mızca|lıkça|likçe|yece|larca|lerce|bakanlıkça', '-CA', '‎-CA']] },
slips: [
  { who: 'ar', bad: 'Ali’den tarafından yapıldı.', good: 'Ali tarafından yapıldı.', why: ['“Min qibal” already contains “from”.', '«من قِبَل» تتضمن «من» أصلًا.'] },
  { who: 'en', bad: 'Ali ile yapıldı. (by Ali)', good: 'Ali tarafından yapıldı.', why: ['ile is “with, by means of”, not the doer.', '‏ile تعني «مع، بواسطة» لا الفاعل.'] },
  { who: 'all', bad: 'bizim tarafından', good: 'bizim tarafımızdan', why: ['The person goes on taraf.', 'الشخص يأتي على taraf.'] },
  { who: 'all', bad: 'Annem tarafından yaptı.', good: 'Annem yaptı. / Annem tarafından yapıldı.', why: ['Active alone, or passive with tarafından.', 'معلوم وحده أو مجهول مع tarafından.'] }
],
test: [
  ['mc', 'Bu ilaç bir Türk doktor ___ bulundu.', ['tarafından', 'tarafımdan', 'tarafına'], 0, 'by a Turkish doctor.', 'من قِبَل طبيب تركي.', { skill: 'by' }],
  ['suf', 'Göletin suyu itfaiye___ boşaltıldı.', 'ce', ['ce', 'ca', 'çe', 'den'], 'itfaiye: e.', 'itfaiye: حركة e.', { stem: 'itfaiye', skill: 'ca', no: { 'den': ['That is “from the fire brigade”.', 'هذه «من الإطفاء».'] } }],
  ['mc', 'Çocuklar öğretmen tarafından müzeye ___.', ['götürüldü', 'götürdü', 'gitti'], 0, 'tarafından needs the passive.', '‏tarafından تحتاج المجهول.', { skill: 'by' }],
  ['mc', 'Which sentence belongs in a newspaper?', ['Hırsız polisçe yakalandı.', 'Hırsızı yakaladılar ya!', 'Hırsız mı? Yakaladık onu.'], 0, 'Formal: -ÇA and the passive.', 'رسمية: ‎-ÇA مع المجهول.', { pr: 'أي جملة مكانها الصحيفة؟', skill: 'style' }],
  ['fill', 'Bu fikir sizin tarafınız___ mı önerildi?', 'dan', 'from', 'tarafınız-dan.', 'tarafınız-dan.', { stem: 'tarafınız', skill: 'by' }],
  ['do', 'Turn it into a news sentence with tarafından', 'حوّلها إلى جملة إخبارية مع tarafından', 'Turistler heykeli kırdı.', 'Heykel turistler tarafından kırıldı.', 'Heykel … kırıldı.', '‏Heykel … kırıldı.', { skill: 'by' }],
  ['do', 'Say it simply, as at home', 'قلها ببساطة كما في البيت', 'Çiçekler ninem tarafından sulandı.', 'Çiçekleri ninem suladı.|Ninem çiçekleri suladı.', 'Çiçekleri … suladı.', '‏Çiçekleri … suladı.', { skill: 'style' }],
  ['tr', 'The decision was made by us. (karar almak)', 'اتخذنا نحن القرار. (karar almak)', 'Karar bizim tarafımızdan alındı.|Bu karar bizim tarafımızdan alındı.', { skill: 'by' }],
  ['fix', 'Toplantı öğretmenler tarafından düzenledi.', 'Toplantı öğretmenler tarafından düzenlendi.', 'düzenle-n-di.', 'düzenle-n-di.', { skill: 'by' }],
  ['fix', 'Bu mesaj sen tarafından mı yazıldı?', 'Bu mesaj senin tarafından mı yazıldı?', 'senin tarafından.', '‏senin tarafından.', { skill: 'by' }]
],
recall: [['Who was this news item written by?', 'مَن كتب هذا الخبر؟', 'Bu haber kim tarafından yazıldı?'], ['It was not sent by me.', 'لم أرسلها أنا.', 'Benim tarafımdan gönderilmedi.'], ['The road was closed by the council. (formal)', 'أغلقت البلدية الطريق. (رسمي)', 'Yol belediyece kapatıldı.'], ['This song is loved by everybody.', 'هذه الأغنية محبوبة من الجميع.', 'Bu şarkı herkes tarafından seviliyor.'], ['What is the source?', 'ما المصدر؟', 'Kaynağı ne?'], ['to cope with stress', 'التعامل مع التوتر', 'stresle başa çıkmak'], ['privacy settings', 'إعدادات الخصوصية', 'gizlilik ayarları']],
skills: { by: ['tarafından', 'tarafından'], ca: ['-CA', '‎-CA'], style: ['formal or everyday', 'رسمي أم يومي'] }
});
