/* C1 · 10B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-10b', {
tag: 'c1-mis-gibi', min: 95, sittings: 3,
can: [['Say “as if”: zenginmiş gibi', 'أن تقول «كأن»: ‏zenginmiş gibi'], ['Say “to pretend”: uyumuş gibi yapmak', 'أن تقول «يتظاهر»: ‏uyumuş gibi yapmak'], ['Say “about to”: düşecek gibi', 'أن تقول «على وشك»: ‏düşecek gibi'], ['Recognise the literary -cAsInA', 'أن تتعرف على ‎-cAsInA الأدبية']],
warm: [
  ['c1-degil-degil', ['fill', 'Seni anlamıyor değil___. (ben)', 'im', 'person, ben', 'değil-im.', 'değil-im.', { stem: 'değil' }]],
  ['b2-sanki', ['mc', '___ bir rüyadaydım.', ['Sanki', 'Meğer', 'Hatta'], 0, 'as if', 'كأن', { no: { 'Meğer': ['That is a discovery.', 'هذه اكتشاف.'], 'Hatta': ['That climbs.', 'هذه تصعد.'] } }]],
  ['c1-digi-gibi', ['fill', 'Yattı___ gibi uyudum. (ben)', 'ğım', 'the moment I lay down', 'yattı-ğ-ım gibi.', '‏yattı-ğ-ım gibi.', { stem: 'yattı' }]]
],
intro: {
  title: 'Hiçbir şey olmamış gibi', en: 'As if nothing had happened', ar: 'كأن شيئًا لم يكن',
  scene: ['A shop for expensive glass. Tomás has just heard a small sound behind him: “tink”.', 'متجر زجاج غالٍ. سمع توماس للتو صوتًا صغيرًا خلفه: «تِنك».'],
  lines: [
    ['Tomás', '(fısıldayarak) Lina, hiçbir şey olmamış gibi yürü.', '(whispering) Lina, walk as if nothing had happened.', '(هامسًا) لينا، امشي كأن شيئًا لم يكن.'],
    ['Lina', 'Ne kırdın?', 'What have you broken?', 'ماذا كسرت؟'],
    ['Tomás', 'Bilmiyormuş gibi yap. Satıcı buraya geliyor, bayılacak gibiyim.', 'Pretend you don’t know. The shop assistant is coming, I feel like fainting.', 'تظاهري بأنك لا تعرفين. البائع قادم، أكاد يُغمى عليّ.'],
    ['Satıcı', 'Beyefendi, bardağınız.', 'Sir, your glass.', 'سيدي، كوبك.'],
    ['Tomás', 'Benim değil! Onu hiç görmedim!', 'It isn’t mine! I’ve never seen it!', 'ليس لي! لم أره قط!'],
    ['Satıcı', 'Çantanızdan düştü. Üstünde “Tomás, dokunma!” yazıyor.', 'It fell out of your bag. It says “Tomás, don’t touch!” on it.', 'سقط من حقيبتك. مكتوب عليه «توماس، لا تلمس!».'],
    ['Lina', 'Benim bardağımdı …', 'It was my glass …', 'كان كوبي …']
  ],
  notice: [
    ['mc', '“Hiçbir şey olmamış gibi yürü.” Has something happened?', [['Yes, but we hide it', 'نعم، لكننا نخفيه'], ['No', 'لا'], ['It will happen', 'سيحدث']], 0, 'as if: the truth is different.', 'كأن: الحقيقة مختلفة.', { plain: true, pr: '\u200e“Hiçbir şey olmamış gibi yürü.”\u200e هل حدث شيء؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Bardak kimindi?', ['Lina’nın', 'Satıcının', 'Müşterinin'], 0, '“Benim bardağımdı.”', '«Benim bardağımdı.» كوب لينا.']
  ]
},
rules: [
  { h: ['As if: -mIş gibi', 'كأن: ‏‎-mIş gibi'],
    p: [['It has not really happened: Beni görmemiş gibi geçti. In progress: dinliyormuş gibi. With nouns: zenginmiş gibi, evdeymiş gibi.', 'لم يحدث ذلك حقًا: ‏Beni görmemiş gibi geçti. وللمستمر: ‏dinliyormuş gibi. ومع الأسماء: ‏zenginmiş gibi, evdeymiş gibi.']],
    parts: [[[['bil', 's', 'know', 'يعرف'], ['iyor', 't', 'now', 'الآن'], ['muş', 't', 'as told', 'منقول'], ['gibi', 's', 'as if', 'كأن']], 'as if he knew', 'كأنه يعرف']],
    pair: [['Zengin gibi yaşıyor.', 'He lives like a rich man.', 'يعيش مثل الأغنياء.'], ['Zenginmiş gibi yaşıyor.', 'He lives as if he were rich. (he isn’t)', 'يعيش كأنه غني. (وليس كذلك)']],
    check: [['mc', 'Yabancıydı, ama burada ___ gibi konuşuyordu.', ['doğmuş', 'doğan', 'doğmak'], 0, 'as if he had been born here', 'كأنه وُلد هنا', { skill: 'asif', no: { 'doğan': ['Before gibi: -mIş.', 'قبل gibi: ‏‎-mIş.'], 'doğmak': ['Before gibi: -mIş.', 'قبل gibi: ‏‎-mIş.'] } }]] },
  { h: ['To pretend: -mIş gibi yapmak', 'يتظاهر: ‏‎-mIş gibi yapmak'],
    p: [['Uyuyormuş gibi yaptı: he pretended to be asleep. Hastaymış gibi yapma! The verb yapmak takes the time and the person.', '‏Uyuyormuş gibi yaptı: تظاهر بالنوم. ‏Hastaymış gibi yapma!‎ والفعل yapmak يأخذ الزمن والشخص.']],
    check: [['mc', 'Soruyu duymadı değil; duymamış gibi ___.', ['yaptı', 'oldu mu', 'dedi'], 0, 'to pretend: gibi yapmak', 'يتظاهر: ‏gibi yapmak', { skill: 'asif', no: { 'oldu mu': ['That is a question.', 'هذا سؤال.'], 'dedi': ['He said nothing.', 'لم يقل شيئًا.'] } }]] },
  { h: ['About to: -(y)AcAk gibi', 'على وشك: ‏‎-(y)AcAk gibi'],
    p: [['Signs of what is coming: Yağmur yağacak gibi. With olmak, it nearly came: Ağlayacak gibi oldu. You know its neighbours: ağlayacak oldu (4A) and az kalsın ağlıyordu (1A).', 'علامات لما سيأتي: ‏Yağmur yağacak gibi. ومع olmak كاد يحدث: ‏Ağlayacak gibi oldu. وتعرف جاراتها: ‏ağlayacak oldu ‏(4A) و az kalsın ağlıyordu ‏(1A).']],
    check: [['mc', 'Köprü eski; her an ___ gibi duruyor.', ['yıkılacak', 'yıkılmış', 'yıkılan'], 0, 'It looks about to fall.', 'يبدو على وشك السقوط.', { skill: 'about', no: { 'yıkılmış': ['It is still standing.', 'ما زال قائمًا.'], 'yıkılan': ['Before gibi stands a tense.', 'قبل gibi يأتي زمن.'] } }]] },
  { h: ['The literary as if: -cAsInA', '«كأن» الأدبية: ‏‎-cAsInA'],
    p: [['After -mIş with ç: hiç tanımamışçasına. After -(I/A)r with c: uçarcasına, yalvarırcasına. You read it in novels; in speech use gibi.', 'بعد ‎-mIş مع ç: ‏hiç tanımamışçasına. وبعد ‎-(I/A)r مع c: ‏uçarcasına, yalvarırcasına. تقرؤها في الروايات، وفي الكلام استخدم gibi.']],
    check: [['mc', 'Say it in everyday Turkish: “Beni tanımıyormuşçasına baktı.”', ['Beni tanımıyormuş gibi baktı.', 'Beni tanımadan baktı.', 'Beni tanıdığı için baktı.'], 0, '-çAsInA = gibi in speech.', '‎-çAsInA = ‏gibi في الكلام.', { pr: 'قلها بالتركية اليومية: ‏“Beni tanımıyormuşçasına baktı.”', skill: 'about', no: { 'Beni tanımadan baktı.': ['That is “without knowing me”.', 'هذه «دون أن يعرفني».'], 'Beni tanıdığı için baktı.': ['That is the reason.', 'هذه سبب.'] } }]] },
  { h: ['Credit in three words', 'الائتمان في ثلاث كلمات'],
    p: [['peşin (cash, at once), taksit (instalment), faiz (interest). Ask before you sign: Toplam ne kadar ödeyeceğim?', '‏peşin (نقدًا وفورًا)، ‏taksit (قسط)، ‏faiz (فائدة). اسأل قبل أن توقّع: ‏Toplam ne kadar ödeyeceğim?']],
    check: [['mc', 'Peşin 25.000, taksitle 24 × 1.500. How much more do instalments cost?', ['11.000 lira', '1.500 lira', 'Hiç'], 0, '36.000 − 25.000 = 11.000.', 'الفرق 11.000: ‏36.000 − 25.000.', { pr: 'نقدًا 25.000 وبالتقسيط 24 × 1.500. كم تزيد الأقساط؟', skill: 'about', no: { '1.500 lira': ['That is one instalment.', 'هذا قسط واحد.'], 'Hiç': ['24 × 1.500 = 36.000.', 'المجموع 36.000: ‏24 × 1.500.'] } }]] }
],
graded: [
  { h: ['1. As if', '1. كأن'], ex: [['Beni görmemiş gibi geçti.', 'He walked past as if he hadn’t seen me.', 'مرّ كأنه لم يرني.'], ['Zenginmiş gibi harcıyor.', 'She spends as if she were rich.', 'تنفق كأنها غنية.']] },
  { h: ['2. To pretend', '2. يتظاهر'], ex: [['Uyuyormuş gibi yaptım.', 'I pretended to be asleep.', 'تظاهرت بالنوم.'], ['Anlamış gibi yapma!', 'Don’t pretend to have understood!', 'لا تتظاهر بأنك فهمت!']] },
  { h: ['3. About to; literary', '3. على وشك؛ أدبية'], ex: [['Kar yağacak gibi.', 'It looks like snow.', 'يبدو أن الثلج سيتساقط.'], ['Kalbim duracak gibi oldu.', 'My heart almost stopped.', 'كاد قلبي يتوقف.'], ['Uçarcasına koştu.', 'She ran as if flying.', 'ركضت كأنها تطير.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Neden öyle bakıyorsun?', 'Why are you looking like that?', 'لماذا تنظر هكذا؟'], ['— Nasıl?', 'Like what?', 'كيف؟'], ['— Buzdolabındaki pastayı yemiş gibi.', 'As if you’d eaten the cake in the fridge.', 'كأنك أكلت الكعكة التي في الثلاجة.'], ['— Hangi pasta? Yani … o artık yok.', 'What cake? I mean … it’s gone.', 'أي كعكة؟ أعني … لم تعد موجودة.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Vitrindeki çift, hiç tanımadıkları bir geleceğe sarılırcasına o küçük karta sarılıyordu.', 'The couple in the window were hugging that little card as if hugging a future they didn’t know at all.', 'كان الزوجان في الواجهة يعانقان تلك البطاقة الصغيرة كأنهما يعانقان مستقبلًا لا يعرفانه إطلاقًا.'], ['Para görünmez olunca hafifler; insan kartı uzatırken hiçbir şey harcamıyormuş gibi hisseder.', 'When money becomes invisible it gets lighter; handing over the card, you feel as if you were spending nothing.', 'حين يصير المال غير مرئي يخف وزنه؛ فعند مد البطاقة تشعر كأنك لا تنفق شيئًا.']] }
],
coreNote: ['Economy words; the first group stands in every newspaper.', 'كلمات اقتصادية، والمجموعة الأولى في كل جريدة.'],
core: [
  { h: ['In the news', 'في الأخبار'], w: [['faiz', [['faizi', 'its interest', 'فائدته']], [['yüksek faiz', 'high interest', 'فائدة مرتفعة']]], ['tüketici', [['tüketiciler', 'consumers', 'مستهلكون']], [['tüketici hakları', 'consumer rights', 'حقوق المستهلك']]], ['talep', [['talebi', 'demand for it', 'الطلب عليه']], [['talep artıyor', 'demand is rising', 'الطلب يزداد']]], ['ithalat', [['ithalatı', 'its imports', 'وارداته']], [['ithalat ve ihracat', 'imports and exports', 'الواردات والصادرات']]], ['istikrar', [['istikrarlı', 'stable', 'مستقر']], [['ekonomik istikrar', 'economic stability', 'الاستقرار الاقتصادي']]]] },
  { h: ['Describing', 'الوصف'], w: [['ithal', [['ithal peynir', 'imported cheese', 'جبن مستورد']], [['ithal ürünler', 'imported products', 'منتجات مستوردة']]], ['sorumsuz', [['sorumsuzca', 'irresponsibly', 'بلا مسؤولية']], [['sorumsuzca harcamak', 'to spend irresponsibly', 'الإنفاق بلا مسؤولية']]], ['aktif', [['aktif olarak', 'actively', 'بنشاط']], [['aktif kullanıcı', 'an active user', 'مستخدم نشط']]], ['kategori', [['kategorisi', 'its category', 'فئته']], [['üç kategoriye ayırmak', 'to divide into three categories', 'التقسيم إلى ثلاث فئات']]]] },
  { h: ['A verb', 'فعل'], w: [['maruz kalmak', [['maruz kaldı', 'he was exposed to it', 'تعرّض له']], [['reklama maruz kalmak', 'to be exposed to advertising', 'التعرض للإعلانات']]]] }
],
extra: [['peşin', 'cash, in one go', 'نقدًا، دفعة واحدة'], ['taksit', 'instalment', 'قسط'], ['kredi kartı', 'credit card', 'بطاقة ائتمان'], ['enflasyon', 'inflation', 'تضخم'], ['ucuzlamak', 'to get cheaper', 'يرخص'], ['zam gelmek', 'to go up in price', 'يرتفع سعره'], ['veresiye', 'on credit (at a small shop)', 'بالدَّين'], ['toplam', 'total', 'المجموع']],
guided: [
  ['match', [['uyuyor', 'he is asleep · هو نائم'], ['uyuyor gibi', 'he seems to be asleep · يبدو نائمًا'], ['uyuyormuş gibi yapıyor', 'he is pretending · يتظاهر بالنوم'], ['uyuyacak gibi', 'he is about to sleep · على وشك النوم'], ['uyurcasına', 'as if sleeping (literary) · كأنه نائم (أدبية)']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['fill', 'Her şeyi anlı___ gibi başını salladı.', 'yormuş', 'as if … -ing', 'anlı-yor-muş gibi.', '‏anlı-yor-muş gibi.', { stem: 'anlı', skill: 'asif', hint: ['now + as told', 'الآن + منقول'] }],
  ['mc', 'Çocuk yorgun, ayakta ___ gibi.', ['uyuyacak', 'uyumak', 'uyuduğu'], 0, 'About to fall asleep.', 'على وشك النوم.', { skill: 'about', hint: ['What is coming?', 'ماذا سيأتي؟'], see: ['Kar yağacak gibi.', 'It looks like snow.', 'يبدو أن الثلج سيتساقط.'], no: { 'uyumak': ['Before gibi stands a tense.', 'قبل gibi يأتي زمن.'], 'uyuduğu': ['That needs a person: uyuduğu gibi = the moment he …', 'هذه تعني «فور أن …».'] } }],
  ['order', 'Yıllardır arkadaşmışız gibi konuştuk.', 'We talked as if we had been friends for years.', 'تحدثنا كأننا أصدقاء منذ سنوات.', { hint: ['The “as if” before the verb.', '«كأن» قبل الفعل.'] }],
  ['fill', 'Hasta___ gibi yapıp okula gitmedi. (hasta)', 'ymış', 'as if he were', 'hasta-ymış gibi.', '‏hasta-ymış gibi.', { stem: 'hasta', skill: 'asif', hint: ['A noun after a vowel: y + mış', 'اسم بعد حركة: ‏y + mış'] }],
  ['mc', '“Zengin gibi giyiniyor” / “Zenginmiş gibi giyiniyor.” In the second …', [['he is not rich', 'ليس غنيًا'], ['he is rich', 'هو غني'], ['we can’t know', 'لا يمكن أن نعرف']], 0, '-mIş gibi: the truth is different.', '‎-mIş gibi: الحقيقة مختلفة.', { plain: true, pr: '\u200e“Zengin gibi giyiniyor” / “Zenginmiş gibi giyiniyor.”\u200e في الثانية …', skill: 'asif', hint: ['Look at the little -miş.', 'انظر إلى ‎-miş الصغيرة.'], no: { 'he is rich': ['Then there would be no -mIş.', 'عندها لما كانت ‎-mIş.'] } }],
  ['fill', 'Beni hiç tanımamış___ yüzüme baktı. (edebî)', 'çasına', 'literary as if', 'tanımamış-çasına.', 'tanımamış-çasına.', { stem: 'tanımamış', skill: 'about', hint: ['After ş: with ç.', 'بعد ş مع ç.'] }],
  ['mc', 'Satıcı “Ayda yalnız 900 lira!” diyor. İlk sorun: …', ['Kaç ay ve toplam ne kadar?', 'Hangi renkleri var?', 'Kart geçiyor mu?'], 0, 'The total tells the truth.', 'المجموع يقول الحقيقة.', { skill: 'about', hint: ['What does he not say?', 'ما الذي لا يقوله؟'], no: { 'Hangi renkleri var?': ['Later!', 'لاحقًا!'], 'Kart geçiyor mu?': ['That is what he is waiting for.', 'هذا ما ينتظره.'] } }]
],
practice: [
  ['do', 'Say “as if”: … gibi konuşuyor', 'قل «كأن»', 'Müdür değil. (o, konuş-)', 'Müdürmüş gibi konuşuyor.|O müdürmüş gibi konuşuyor.', 'müdür-müş gibi.', '‏müdür-müş gibi.', { skill: 'asif' }],
  ['do', 'He pretends', 'يتظاهر', 'Duymuyor. (yapıyor)', 'Duymuyormuş gibi yapıyor.|Duymamış gibi yapıyor.', 'duymuyormuş gibi yapıyor.', '‏duymuyormuş gibi yapıyor.', { skill: 'asif' }],
  ['do', 'It looks about to …', 'يبدو على وشك …', 'Bebek ağla-', 'Bebek ağlayacak gibi.|Bebek ağlayacak gibi görünüyor.|Bebek ağlayacak gibi duruyor.', 'ağlayacak gibi.', '‏ağlayacak gibi.', { skill: 'about' }],
  ['fill', 'Evinizde___ gibi rahat olun.', 'ymiş', 'as if you were', 'evinizde-ymiş gibi.', '‏evinizde-ymiş gibi.', { skill: 'asif' }],
  ['fill', 'Haberi ilk kez duyuyormuş ___ şaşırdı.', 'gibi', 'as if', '-mIş gibi.', '‎-mIş gibi: كأن.', { skill: 'asif' }],
  ['tr', 'He pretended to be asleep.', 'تظاهر بالنوم.', 'Uyuyormuş gibi yaptı.|Uyumuş gibi yaptı.|O uyuyormuş gibi yaptı.', { skill: 'asif' }],
  ['tr', 'as if nothing had happened', 'كأن شيئًا لم يكن', 'hiçbir şey olmamış gibi|bir şey olmamış gibi', { skill: 'asif' }],
  ['tr', 'It looks like rain.', 'يبدو أن المطر سيهطل.', 'Yağmur yağacak gibi.|Yağmur yağacak gibi görünüyor.', { skill: 'about' }],
  ['fix', 'Beni duymadı gibi yaptı.', 'Beni duymamış gibi yaptı.', 'Before gibi: -mIş, not -DI.', 'قبل gibi: ‎-mIş لا ‎-DI.', { skill: 'asif' }],
  ['fix', 'Doktor gibi yaptı. (he pretended to be one)', 'Doktormuş gibi yaptı.', 'doktor-muş gibi yapmak.', '‏doktor-muş gibi yapmak.', { skill: 'asif' }],
  ['build', 'o / cebindeki / son / para / milyoner / harca- (-mIş gibi, geçmiş)', 'Cebindeki son parayı milyonermiş gibi harcadı.|O cebindeki son parayı milyonermiş gibi harcadı.', 'Tell how he spent it.', 'احكِ كيف أنفقه.', { skill: 'asif' }]
],
dictation: [['Hiçbir şey olmamış gibi gülümsedi.', 'She smiled as if nothing had happened.', 'ابتسمت كأن شيئًا لم يكن.'], ['Uyuyormuş gibi yaptım.', 'I pretended to be asleep.', 'تظاهرت بالنوم.'], ['Yağmur yağacak gibi.', 'It looks like rain.', 'يبدو أن المطر سيهطل.']],
readMore: [
  ['mc', 'What does Rasim show the children with the buttons?', [['More money, same goods: prices rise', 'مال أكثر وسلع كما هي: ترتفع الأسعار'], ['Buttons are cheap', 'الأزرار رخيصة'], ['Sweets are unhealthy', 'الحلوى غير صحية']], 0, 'Twenty buttons, still ten sweets.', 'عشرون زرًا والحلوى ما زالت عشرًا.', { plain: true, pr: 'ماذا يُري راسم الأطفال بالأزرار؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Why does Rasim count the three old buttons so seriously?', [['He keeps an old promise', 'يفي بوعد قديم'], ['He needs buttons', 'يحتاج إلى أزرار'], ['He is short-sighted', 'هو قصير النظر']], 0, '“Tam. Kur bugün iyi.”', '«Tam. Kur bugün iyi.» كامل، سعر اليوم جيد.', { plain: true, pr: 'لماذا يعدّ راسم الأزرار الثلاثة القديمة بجدية؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. The board, the buttons, Elvan’s sweet, the old notebook, the last visit. Use -mIş gibi once.', 'أغلق النص. اللوح، الأزرار، حلوى إلفان، الدفتر القديم، الزيارة الأخيرة. استخدم ‎-mIş gibi مرة.'], model: 'Şekerci Rasim lokumun fiyatını tahtaya yazar ve sık sık değiştirir. Çocuklara enflasyonu düğmelerle anlattı: Düğmeler artınca zengin olmuş gibi sevindiler, ama lokum pahalandı. Bekleyen Elvan’ın parası yetmedi, Rasim ona bir lokum verdi. Yıllar sonra Elvan ekonomi okudu ve sakladığı üç düğmeyi getirdi. Rasim onları gerçek paraymış gibi saydı.' },
mission: { title: ['The little plastic card', 'البطاقة البلاستيكية الصغيرة'], task: ['Should a student have a credit card? Tell one true or invented story, one advantage, two dangers. Aloud in a minute, then in writing.', 'هل ينبغي للطالب أن يملك بطاقة ائتمان؟ احكِ قصة حقيقية أو متخيلة وميزة وخطرين. بصوت عالٍ في دقيقة ثم كتابةً.'],
  steps: [['A person and his card: -mIş gibi', 'شخص وبطاقته: ‎-mIş gibi'], ['One honest advantage', 'ميزة صادقة'], ['The first danger', 'الخطر الأول'], ['The moment it nearly went wrong: -(y)AcAk gibi', 'اللحظة التي كاد الأمر يسوء: ‎-(y)AcAk gibi'], ['Your advice, with a number', 'نصيحتك مع رقم']],
  model: 'Ev arkadaşım Emre kartını ilk gün masaya koydu ve evcil hayvanıymış gibi ona bir isim verdi: Umut. Umut bize pizza aldı, konser bileti aldı, hatta bir gece hastane parasını ödedi; o gece hepimiz ona teşekkür ettik. Ama Umut hiçbir şey unutmuyormuş. Ekstre gelince Emre bayılacak gibi oldu. Yalnızca “en az tutarı” ödedi, hiçbir şey olmamış gibi de yaşamaya devam etti. Beşinci ayda borcun yarısı faizdi. Önerim basit: Kartı kullanın, ama her alışverişten sonra aynı parayı bir kavanoza koyun. Kavanoz boşsa Umut da tatildedir. Emre’ninki şu anda uzun bir tatilde.' },
aloud: ['Hiçbir şey olmamış gibi gülümsedi.', 'Uyuyormuş gibi yaptım.', 'Yağmur yağacak gibi.', 'Toplam ne kadar ödeyeceğim?'],
auto: { min: 65, need: [['any', 2, 'gibi', 'gibi twice', '‏gibi مرتين'], ['end', 1, 'mış|miş|muş|müş', '-mIş gibi', '‎-mIş gibi']] },
slips: [
  { who: 'ar', bad: 'Gibi o beni görmedi, geçti.', good: 'Beni görmemiş gibi geçti.', why: ['“Ka-annahu …” comes first in Arabic, last in Turkish.', '«كأنه …» أولًا في العربية وآخرًا في التركية.'] },
  { who: 'en', bad: 'Uyumayı yaptı. (pretended)', good: 'Uyuyormuş gibi yaptı.', why: ['“To pretend” = -mIş gibi yapmak.', '«يتظاهر» = ‎-mIş gibi yapmak.'] },
  { who: 'all', bad: 'görmedi gibi', good: 'görmemiş gibi', why: ['Never -DI before gibi.', 'لا ‎-DI قبل gibi أبدًا.'] },
  { who: 'all', bad: 'bilmişcesine', good: 'bilmişçesine', why: ['After ş the c becomes ç.', 'بعد ş تصبح c ‏ç.'] }
],
test: [
  ['mc', 'Kadın bana yıllardır ___ gibi sarıldı.', ['tanıyormuş', 'tanıdı', 'tanıyan'], 0, 'as if she had known me', 'كأنها تعرفني', { skill: 'asif' }],
  ['mc', 'Fiyatı duyunca düşüp ___ gibi oldum.', ['bayılacak', 'bayılmak', 'bayıldım'], 0, 'I nearly fainted.', 'كدت يُغمى عليّ.', { skill: 'about' }],
  ['mc', '“Çocuk hastaymış gibi yaptı.” The child was …', [['well', 'بخير'], ['ill', 'مريضًا'], ['a doctor', 'طبيبًا']], 0, 'He pretended.', 'كان يتظاهر.', { plain: true, pr: '\u200e“Çocuk hastaymış gibi yaptı.”\u200e كان الطفل …', skill: 'asif' }],
  ['mc', 'Hangisi bir romandan olabilir?', ['Yalvarırcasına baktı.', 'Bana bak ya!', 'Bir bakıver.'], 0, 'The literary -cAsInA.', 'الأدبية ‎-cAsInA.', { skill: 'about' }],
  ['fill', 'Hiç para harcamıyor___ gibi mutluydu.', 'muş', 'as if', 'harcamıyor-muş gibi.', '‏harcamıyor-muş gibi.', { stem: 'harcamıyor', skill: 'asif' }],
  ['fill', 'Dışarı bak, fırtına çıkacak ___.', 'gibi', 'about to', '-(y)AcAk gibi.', '‎-(y)AcAk gibi: على وشك.', { skill: 'about' }],
  ['do', 'He pretends', 'يتظاهر', 'Çalışıyor. (yapıyor)', 'Çalışıyormuş gibi yapıyor.|O çalışıyormuş gibi yapıyor.', 'çalışıyormuş gibi yapıyor.', '‏çalışıyormuş gibi yapıyor.', { skill: 'asif' }],
  ['tr', 'He walked past as if he hadn’t seen me.', 'مرّ كأنه لم يرني.', 'Beni görmemiş gibi geçti.|Beni görmemiş gibi geçip gitti.|Beni görmemiş gibi yanımdan geçti.', { skill: 'asif' }],
  ['tr', 'Don’t pretend to have understood! (sen)', 'لا تتظاهر بأنك فهمت!', 'Anlamış gibi yapma!|Anlamış gibi yapma.', { skill: 'asif' }],
  ['fix', 'Beni tanımadı gibi baktı.', 'Beni tanımamış gibi baktı.|Beni tanımıyormuş gibi baktı.', '-mAmIş gibi.', '‎-mAmIş gibi: كأنه لم …', { skill: 'asif' }]
],
recall: [['as if nothing had happened', 'كأن شيئًا لم يكن', 'hiçbir şey olmamış gibi'], ['I pretended to be asleep.', 'تظاهرت بالنوم.', 'Uyuyormuş gibi yaptım.'], ['It looks like rain.', 'يبدو أن المطر سيهطل.', 'Yağmur yağacak gibi.'], ['My heart almost stopped.', 'كاد قلبي يتوقف.', 'Kalbim duracak gibi oldu.'], ['How much shall I pay in total?', 'كم سأدفع في المجموع؟', 'Toplam ne kadar ödeyeceğim?'], ['consumer rights', 'حقوق المستهلك', 'tüketici hakları'], ['Demand is rising.', 'الطلب يزداد.', 'Talep artıyor.']],
skills: { asif: ['as if; to pretend', 'كأن؛ يتظاهر'], about: ['about to; literary; credit', 'على وشك؛ أدبية؛ ائتمان'] }
});
