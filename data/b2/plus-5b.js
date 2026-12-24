/* B2 · 5B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b2-5b', {
tag: 'b2-dolayli-soru', min: 105, sittings: 3,
can: [['Report a yes / no question', 'أن تنقل سؤال نعم / لا'], ['Report a question with a question word', 'أن تنقل سؤالًا بأداة استفهام'], ['Say politely that you don’t know', 'أن تقول بلطف إنك لا تعرف'], ['Present a building or a work of art', 'أن تقدم مبنى أو عملًا فنيًا']],
warm: [
  ['b2-dolayli', ['do', 'Report it: Mei …', 'انقل الكلام: ‏Mei …', 'Mei: “Yarın geleceğim.”', 'Mei yarın geleceğini söyledi.', 'gel-eceğ-i-ni.', 'gel-eceğ-i-ni.']],
  ['a2-ip', ['fill', 'Kahve iç___ konuştuk.', 'ip', 'and', 'iç-ip.', 'iç-ip.', { stem: 'iç' }]],
  ['b2-dolayli', ['mc', '___ geldiğini duydum.', ['Ali’nin', 'Ali', 'Ali’yi'], 0, 'The doer takes -(n)In.', 'الفاعل يأخذ ‎-(n)In.', { no: { 'Ali': ['The ending is missing.', 'تنقص اللاحقة.'], 'Ali’yi': ['He is not the object.', 'ليس مفعولًا به.'] } }]]
],
intro: {
  title: 'Beni sevip sevmediğini sordu', en: 'He asked whether I love him', ar: 'سألني هل أحبه أم لا',
  scene: ['Lina and Hana are drinking coffee. Lina has had a strange evening with a shy colleague.', 'تشرب لينا وهنا القهوة. قضت لينا مساءً غريبًا مع زميل خجول.'],
  lines: [
    ['Hana', 'Anlat! Sana ne sordu?', 'Tell me! What did he ask you?', 'احكي! ماذا سألك؟'],
    ['Lina', 'Önce nerede oturduğumu sordu. Sonra kaç kardeşim olduğunu.', 'First he asked where I lived. Then how many brothers and sisters I had.', 'سألني أولًا أين أسكن. ثم كم أخًا وأختًا لدي.'],
    ['Hana', 'Güzel başlangıç. Ya sonra?', 'A nice beginning. And then?', 'بداية جميلة. وماذا بعد؟'],
    ['Lina', 'Balık sevip sevmediğimi sordu.', 'He asked whether I liked fish.', 'سألني هل أحب السمك أم لا.'],
    ['Hana', 'Seni yemeğe davet edecek!', 'He’s going to invite you to dinner!', 'سيدعوك إلى العشاء!'],
    ['Lina', 'Hayır. Tatile gidiyormuş, akvaryumundaki balığa bakıp bakamayacağımı sordu!', 'No. He’s going on holiday, he asked whether I could look after the fish in his aquarium!', 'لا. سيسافر في إجازة، وسألني هل أستطيع العناية بالسمكة التي في حوضه!']
  ],
  notice: [
    ['mc', '“Balık sevip sevmediğimi sordu.” What were his words?', [['Balık seviyor musun?', '«هل تحبين السمك؟»'], ['Balığı neden seviyorsun?', '«لماذا تحبين السمك؟»'], ['Balık sev!', '«أحبي السمك!»']], 0, 'yes or no → verb twice.', 'نعم أم لا ← الفعل مرتين.', { pr: '\u200e“Balık sevip sevmediğimi sordu.”\u200e ماذا كانت كلماته؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Adam Lina’dan ne istiyor?', ['Balığına bakmasını', 'Yemeğe gelmesini', 'Balık pişirmesini'], 0, 'The fish in his aquarium.', 'السمكة التي في حوضه.']
  ]
},
rules: [
  { h: ['Whether or not: -(y)Ip -mAdIğInI', 'هل … أم لا: ‎-(y)Ip -mAdIğInI'],
    p: [['A yes / no question names the verb twice: “Geldin mi?” → Gelip gelmediğimi sordu. First -(y)ıp, then the negative -mAdIğ- + person + -(y)I. The mi disappears.', 'سؤال نعم / لا يذكر الفعل مرتين: ‏“Geldin mi?” ← Gelip gelmediğimi sordu.‎ الأولى مع ‎-(y)Ip ثم النفي ‎-mAdIğ- + الشخص + ‎-(y)I. وتختفي mi.']],
    parts: [[[['gel', 's', 'come', 'يأتي'], ['ip', 'n', 'and', 'و'], [' gelme', 'x', 'not come', 'لا يأتي'], ['diğ', 'n', 'that', 'أن'], ['im', 'o', 'I', 'أنا'], ['i', 'c', '(object)', 'مفعول به']], 'whether I came or not', 'هل أتيت أم لا']],
    check: [['mc', '“Anladın mı?” → Bana ___ sordu.', ['anlayıp anlamadığımı', 'anladığımı mı', 'anlamadığımı'], 0, 'The verb twice, no mı.', 'الفعل مرتين بلا mı.', { skill: 'yesno', no: { 'anladığımı mı': ['mı disappears in the report.', 'تختفي mı عند النقل.'], 'anlamadığımı': ['Half of it is missing: anlayıp.', 'ينقص نصفها: ‏anlayıp.'] } }]] },
  { h: ['Later: -(y)Ip -mAyAcAğInI', 'لاحقًا: ‎-(y)Ip -mAyAcAğInI'],
    p: [['“Gelecek misin?” → Gelip gelmeyeceğimi sordu. “Yağmur yağacak mı?” → Yağmur yağıp yağmayacağını bilmiyorum.', 'للمستقبل: ‏“Gelecek misin?” ← Gelip gelmeyeceğimi sordu.‎ ‏“Yağmur yağacak mı?” ← Yağmur yağıp yağmayacağını bilmiyorum.']],
    check: [['mc', '“Yarın çalışacak mısınız?” → Yarın çalışıp ___ sordu. (biz)', ['çalışmayacağımızı', 'çalışmadığımızı', 'çalışacağımızı'], 0, 'Future and negative.', 'مستقبل ومنفي.', { skill: 'yesno', no: { 'çalışmadığımızı': ['That is for now or before.', 'هذه للآن أو من قبل.'], 'çalışacağımızı': ['The second half is negative.', 'النصف الثاني منفي.'] } }]] },
  { h: ['With a question word: once', 'مع أداة استفهام: مرة واحدة'],
    p: [['kim, ne, nerede, ne zaman, neden, nasıl, kaç stay; the verb comes once: “Nereye gidiyorsun?” → Nereye gittiğimi sordu. “Ne zaman bitecek?” → Ne zaman biteceğini sordu.', '‏kim, ne, nerede, ne zaman, neden, nasıl, kaç تبقى والفعل مرة واحدة: ‏“Nereye gidiyorsun?” ← Nereye gittiğimi sordu.‎ ‏“Ne zaman bitecek?” ← Ne zaman biteceğini sordu.']],
    pair: [['Ne yediğimi sordu.', 'He asked what I ate.', 'سألني ماذا أكلت.'], ['Yemek yiyip yemediğimi sordu.', 'He asked whether I had eaten.', 'سألني هل أكلت أم لا.']],
    check: [['mc', '“Neden ağlıyorsun?” → Bana neden ___ sordu.', ['ağladığımı', 'ağlayıp ağlamadığımı', 'ağlıyorum'], 0, 'neden: the verb once.', '‏neden: الفعل مرة واحدة.', { skill: 'word', no: { 'ağlayıp ağlamadığımı': ['With neden there is no doubling.', 'مع neden لا تكرار.'], 'ağlıyorum': ['The link is missing.', 'ينقص الرابط.'] } }]] },
  { h: ['I don’t know, I wonder, I’m not sure', 'لا أعرف، أتساءل، لست متأكدًا'],
    p: [['Useful every day: Açık olup olmadığını bilmiyorum. Ne zaman geleceğini merak ediyorum. Kapıyı kilitleyip kilitlemediğimi hatırlamıyorum. With emin değilim: -DIğIndAn.', 'مفيدة كل يوم: ‏Açık olup olmadığını bilmiyorum. Ne zaman geleceğini merak ediyorum. Kapıyı kilitleyip kilitlemediğimi hatırlamıyorum.‎ ومع emin değilim: ‎-DIğIndAn.']],
    check: [['mc', 'Ütüyü ___ hatırlamıyorum!', ['kapatıp kapatmadığımı', 'kapattım mı', 'kapatmak'], 0, 'whether I turned it off.', 'هل أطفأتها أم لا.', { skill: 'yesno', no: { 'kapattım mı': ['Then it is a direct question.', 'عندها يكون سؤالًا مباشرًا.'], 'kapatmak': ['Then you forgot how to do it.', 'عندها نسيت كيف تفعل.'] } }]] },
  { h: ['A polite question', 'سؤال مهذب'],
    p: [['The same form makes you sound polite: Müzenin ne zaman açıldığını biliyor musunuz? Do you know when the museum opens?', 'الصيغة نفسها تجعلك مهذبًا: ‏Müzenin ne zaman açıldığını biliyor musunuz?‎ هل تعرفون متى يفتح المتحف؟']],
    check: [['mc', 'The most polite way to ask a stranger: …', ['Tuvaletin nerede olduğunu biliyor musunuz?', 'Tuvalet nerede?', 'Tuvalet var mı yok mu?'], 0, '“Do you know where …?”', '«هل تعرفون أين …؟»', { pr: 'ألطف طريقة لسؤال غريب: …', skill: 'word', no: { 'Tuvalet nerede?': ['Correct, but short.', 'صحيحة لكنها مقتضبة.'], 'Tuvalet var mı yok mu?': ['That sounds impatient.', 'هذه تبدو نافدة الصبر.'] } }]] }
],
graded: [
  { h: ['1. Yes or no', '1. نعم أم لا'], ex: [['Aç olup olmadığımı sordu.', 'He asked whether I was hungry.', 'سألني هل أنا جائع أم لا.'], ['Beni anlayıp anlamadığını bilmiyorum.', 'I don’t know whether she understood me.', 'لا أعرف هل فهمتني أم لا.'], ['Gelip gelmeyeceğini söylemedi.', 'He didn’t say whether he would come.', 'لم يقل هل سيأتي أم لا.']] },
  { h: ['2. With a question word', '2. مع أداة استفهام'], ex: [['Bana nerede oturduğumu sordular.', 'They asked me where I lived.', 'سألوني أين أسكن.'], ['Köprünün ne zaman yapıldığını merak ediyorum.', 'I wonder when the bridge was built.', 'أتساءل متى بُني الجسر.']] },
  { h: ['3. Polite questions', '3. أسئلة مهذبة'], ex: [['Bu trenin nereye gittiğini biliyor musunuz?', 'Do you know where this train goes?', 'هل تعرفون إلى أين يذهب هذا القطار؟'], ['Toplantının kaçta başlayacağını öğrenebilir miyim?', 'May I know what time the meeting will begin?', 'هل لي أن أعرف متى سيبدأ الاجتماع؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— İş görüşmesinde neler sordular?', 'What did they ask at the interview?', 'ماذا سألوك في المقابلة؟'], ['— Neden bu işi istediğimi, geç saatlere kadar çalışıp çalışamayacağımı …', 'Why I want the job, whether I can work until late …', 'لماذا أريد هذا العمل، وهل أستطيع العمل حتى وقت متأخر …'], ['— Sen ne sordun?', 'And what did you ask?', 'وماذا سألت أنت؟'], ['— Öğle yemeği verip vermediklerini!', 'Whether they provide lunch!', 'هل يقدمون الغداء أم لا!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Kapıyı kilitleyip kilitlemediğimi hatırlayamadığım için yarı yoldan eve döndüm.', 'Because I couldn’t remember whether I had locked the door I went home from halfway.', 'عدت إلى البيت من منتصف الطريق لأنني لم أستطع تذكر هل أقفلت الباب أم لا.'], ['Çocuk, yıldızların neden düşmediğini ve gündüz nereye gittiklerini sordu.', 'The child asked why the stars don’t fall and where they go in the daytime.', 'سأل الطفل لماذا لا تسقط النجوم وأين تذهب في النهار.']] }
],
coreNote: ['Words for buildings and for old stories about them.', 'كلمات للمباني ولحكاياتها القديمة.'],
core: [
  { h: ['Buildings', 'المباني'], w: [['kubbe', [['kubbesi', 'its dome', 'قبته']], [['caminin kubbesi', 'the dome of the mosque', 'قبة الجامع']]], ['mermer', [['mermerden', 'made of marble', 'من الرخام']], [['mermer bir sütun', 'a marble column', 'عمود رخامي']]], ['fener', [['fenerin ışığı', 'the light of the lantern', 'ضوء الفانوس']], [['deniz feneri', 'a lighthouse', 'منارة']]], ['şantiye', [['şantiyede', 'on the building site', 'في موقع البناء']], [['şantiyede çalışmak', 'to work on a building site', 'العمل في موقع بناء']]], ['anıt mezar', [['anıt', 'monument', 'نصب']], [['anıt mezarı ziyaret etmek', 'to visit the mausoleum', 'زيارة الضريح']]]] },
  { h: ['People of old stories', 'أناس الحكايات'], w: [['soylu', [['soylular', 'nobles', 'نبلاء']], [['soylu bir aile', 'a noble family', 'عائلة نبيلة']]], ['zalim', [['zalimce', 'cruelly', 'بقسوة']], [['zalim bir kral', 'a cruel king', 'ملك ظالم']]], ['kurban', [['kurbanlar', 'victims', 'ضحايا']], [['Kurban Bayramı', 'the Feast of the Sacrifice', 'عيد الأضحى']]], ['cenaze', [['cenazede', 'at the funeral', 'في الجنازة']], [['cenazeye katılmak', 'to attend a funeral', 'حضور جنازة']]]] },
  { h: ['Verbs', 'أفعال'], w: [['teklif etmek', [['teklif', 'offer, proposal', 'عرض']], [['evlenme teklif etmek', 'to propose marriage', 'طلب الزواج']]], ['gönlünü hoş tutmak', [['gönlünü hoş tut', 'keep him happy', 'أرضِ خاطره']], [['misafirin gönlünü hoş tutmak', 'to keep the guest happy', 'إرضاء الضيف']]]] }
],
extra: [['merak etmek', 'to wonder', 'يتساءل'], ['emin olmak', 'to be sure', 'يكون متأكدًا'], ['hatırlamak', 'to remember', 'يتذكر'], ['kilitlemek', 'to lock', 'يقفل'], ['ziyaretçi', 'visitor', 'زائر'], ['sütun', 'column', 'عمود'], ['lale', 'tulip', 'زنبق التوليب'], ['belge', 'document', 'وثيقة']],
guided: [
  ['match', [['“Geldin mi?”', 'gelip gelmediğimi sordu'], ['“Gelecek misin?”', 'gelip gelmeyeceğimi sordu'], ['“Ne zaman geldin?”', 'ne zaman geldiğimi sordu'], ['“Kim geldi?”', 'kimin geldiğini sordu'], ['“Gel!”', 'gelmemi söyledi']], 'Match the words with the report.', 'صل الكلام بنقله.'],
  ['fill', '“Uyudun mu?” → Annem uyuyup uyumadığım___ sordu.', 'ı', 'object ending', 'uyumadığ-ım-ı.', 'uyumadığ-ım-ı.', { stem: 'uyumadığım', skill: 'yesno', hint: ['What did she ask? An object.', 'ماذا سألت؟ مفعول به.'], see: ['Aç olup olmadığımı sordu.', 'He asked whether I was hungry.', 'سألني هل أنا جائع أم لا.'] }],
  ['mc', '“Nerede çalışıyorsun?” → Bana ___ sordu.', ['nerede çalıştığımı', 'nerede çalışıp çalışmadığımı', 'nerede çalışıyor muyum'], 0, 'A question word: once.', 'أداة استفهام: مرة واحدة.', { skill: 'word', hint: ['Is there a question word?', 'هل هناك أداة استفهام؟'], no: { 'nerede çalışıp çalışmadığımı': ['No doubling with nerede.', 'لا تكرار مع nerede.'], 'nerede çalışıyor muyum': ['No mi in the report.', 'لا mi عند النقل.'] } }],
  ['order', 'Turist müzenin açık olup olmadığını sordu.', 'The tourist asked whether the museum was open.', 'سأل السائح هل المتحف مفتوح أم لا.', { hint: ['Who, of the museum, open, whether, asked.', 'مَن، المتحف، مفتوح، هل، سأل.'] }],
  ['fill', 'Işığı söndür___ söndürmediğimi hatırlamıyorum.', 'üp', 'first half', 'söndür-üp.', 'söndür-üp.', { stem: 'söndür', skill: 'yesno', hint: ['The first verb takes “and”.', 'الفعل الأول يأخذ «و».'] }],
  ['mc', '“Film ne zaman bitecek?” → Filmin ne zaman ___ sordu.', ['biteceğini', 'bittiğini', 'bitip bitmeyeceğini'], 0, 'Future, once.', 'مستقبل، مرة واحدة.', { skill: 'word', hint: ['Two things: the time, and once or twice.', 'أمران: الزمن، ومرة أم مرتان.'], no: { 'bittiğini': ['The question was about the future.', 'كان السؤال عن المستقبل.'], 'bitip bitmeyeceğini': ['No doubling with ne zaman.', 'لا تكرار مع ne zaman.'] } }],
  ['fill', 'Kim___ aradığını bilmiyorum.', 'in', 'of whom', 'kim-in.', 'kim-in.', { stem: 'kim', skill: 'word', hint: ['The doer takes the “of” ending.', 'الفاعل يأخذ لاحقة الإضافة.'] }],
  ['mc', 'Bilgi masasındasın ama cevabı bilmiyorsun. Ne dersin?', ['Tam olarak ne zaman yapıldığını bilmiyorum, ama hemen sorayım.', 'Bilmiyorum.', 'Neden soruyorsunuz?'], 0, 'Honest, and helpful.', 'صادق ومفيد.', { skill: 'word', hint: ['Say what you don’t know, and what you will do.', 'قل ما لا تعرفه وماذا ستفعل.'], no: { 'Bilmiyorum.': ['Honest, but the visitor stays alone.', 'صادق لكن الزائر يبقى وحده.'], 'Neden soruyorsunuz?': ['That is unfriendly.', 'هذه غير ودودة.'] } }]
],
practice: [
  ['do', 'Report it: Bana …', 'انقل السؤال: ‏Bana …', '“Çay ister misin?”', 'Bana çay isteyip istemediğimi sordu.', 'isteyip istemediğimi.', '‏isteyip istemediğimi.', { skill: 'yesno' }],
  ['do', 'Report it: Bana …', 'انقل السؤال: ‏Bana …', '“Kaç dil biliyorsun?”', 'Bana kaç dil bildiğimi sordu.', 'kaç: once.', '‏kaç: مرة واحدة.', { skill: 'word' }],
  ['do', 'Report it: Bize …', 'انقل السؤال: ‏Bize …', '“Yarın gelecek misiniz?”', 'Bize yarın gelip gelmeyeceğimizi sordu.|Bize ertesi gün gelip gelmeyeceğimizi sordu.', 'gelip gelmeyeceğimizi.', '‏gelip gelmeyeceğimizi.', { skill: 'yesno' }],
  ['do', 'Make it polite: … biliyor musunuz?', 'اجعله مهذبًا: ‏… biliyor musunuz?', 'Otobüs ne zaman kalkıyor?', 'Otobüsün ne zaman kalktığını biliyor musunuz?|Otobüsün ne zaman kalkacağını biliyor musunuz?', 'otobüsün … kalktığını.', '‏otobüsün … kalktığını.', { skill: 'word' }],
  ['fill', 'Beni sevip sevmediğin___ bilmek istiyorum.', 'i', 'object ending', 'sevmediğ-in-i.', 'sevmediğ-in-i.', { stem: 'sevmediğin', skill: 'yesno' }],
  ['fill', 'Bana neden geç kaldığım___ sordu.', 'ı', 'object ending', 'kaldığ-ım-ı.', 'kaldığ-ım-ı.', { stem: 'kaldığım', skill: 'word' }],
  ['tr', 'He asked me where I was going.', 'سألني إلى أين أذهب.', 'Bana nereye gittiğimi sordu.|Nereye gittiğimi sordu.|O bana nereye gittiğimi sordu.', { skill: 'word' }],
  ['tr', 'I don’t know whether it will rain.', 'لا أعرف هل ستمطر أم لا.', 'Yağmur yağıp yağmayacağını bilmiyorum.|Yağmurun yağıp yağmayacağını bilmiyorum.', { skill: 'yesno' }],
  ['tr', 'I wonder who wrote this. (merak etmek)', 'أتساءل مَن كتب هذا.', 'Bunu kimin yazdığını merak ediyorum.|Bunu kim yazdı, merak ediyorum.', { skill: 'word' }],
  ['fix', 'Bana aç mı olduğumu sordu.', 'Bana aç olup olmadığımı sordu.', 'olup olmadığımı.', '‏olup olmadığımı.', { skill: 'yesno' }],
  ['fix', 'Nereden gelip gelmediğimi sordu.', 'Nereden geldiğimi sordu.', 'With nereden: once.', 'مع nereden: مرة واحدة.', { skill: 'word' }],
  ['build', 'öğretmen / biz / ödev / bitir- / sor- (evet mi, hayır mı; geçmiş)', 'Öğretmen ödevi bitirip bitirmediğimizi sordu.|Öğretmen bize ödevi bitirip bitirmediğimizi sordu.', 'The teacher wanted to know: done or not?', 'أراد المعلم أن يعرف: أُنجز أم لا؟', { skill: 'yesno' }]
],
dictation: [['Aç olup olmadığımı sordu.', 'He asked whether I was hungry.', 'سألني هل أنا جائع أم لا.'], ['Bana nerede oturduğumu sordular.', 'They asked me where I lived.', 'سألوني أين أسكن.'], ['Bu trenin nereye gittiğini biliyor musunuz?', 'Do you know where this train goes?', 'هل تعرفون إلى أين يذهب هذا القطار؟']],
readMore: [
  ['mc', 'Is the story of the stubborn old woman proven?', [['No, no document was found', 'لا، لم توجد وثيقة'], ['Yes, Sinan wrote it down', 'نعم، كتبها سنان'], ['Yes, her name is on the tulip', 'نعم، اسمها على الزنبقة']], 0, 'The guide searched and found nothing.', 'بحث المرشد ولم يجد شيئًا.', { plain: true, pr: 'هل قصة العجوز العنيدة مثبتة؟', ask: ['Fact or story?', 'حقيقة أم حكاية؟'] }],
  ['mc', 'What is the tulip’s lesson, according to Nihat Bey?', [['Bend down and look at small things', 'انحنِ وانظر إلى الأشياء الصغيرة'], ['Never sell your garden', 'لا تبع حديقتك أبدًا'], ['Big buildings are boring', 'المباني الكبيرة مملة']], 0, '“Laleyi görmek için eğilmek zorundasın.”', '«Laleyi görmek için eğilmek zorundasın.»', { plain: true, pr: 'ما درس الزنبقة برأي نهاد؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Report three questions the visitors asked, and what the guide said.', 'أغلق النص. انقل ثلاثة أسئلة طرحها الزوار وما قاله المرشد.'], model: 'Herkes ters lalenin nerede olduğunu soruyor. Küçük bir kız, kadının parasını alıp almadığını sordu. Bir mühendis kubbenin yükünün nasıl taşındığını sordu. Rehber, hikâyenin belgelerde olup olmadığını araştırdığını ama bir şey bulamadığını söyledi. Laleyi görmek için eğilmek gerektiğini de anlattı.' },
mission: { title: ['The question I never forgot', 'السؤال الذي لم أنسه'], task: ['Tell about an interview, an exam or an evening when somebody asked you many questions. Report at least four. Aloud first, then in writing.', 'احكِ عن مقابلة أو امتحان أو مساء سألك فيه أحد أسئلة كثيرة. انقل أربعة منها على الأقل. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['Who asked, where, when', 'مَن سأل وأين ومتى'], ['Two questions with a question word', 'سؤالان بأداة استفهام'], ['Two “whether” questions: -(y)Ip -mA…', 'سؤالان بـ «هل»: ‎-(y)Ip -mA…'], ['What you answered', 'بماذا أجبت'], ['The question you still think about', 'السؤال الذي ما زلت تفكر فيه']],
  model: 'Üniversiteye başlarken bir görüşmeye girdim. Önce bana nereden geldiğimi ve Türkçeyi nerede öğrendiğimi sordular. Sonra yalnız yaşayıp yaşayamayacağımı sordular; “Elbette” dedim ama sesim titriyordu. Yaşlı hoca, geceleri ailemi özleyip özlemediğimi sordu. Özlediğimi söyledim. Gülümsedi ve özlemin bir dil gibi olduğunu, onunla şiir yazabileceğimi söyledi. En sonda hangi kelimeyi en çok sevdiğimi sordu. O gün cevap veremedim. Şimdi biliyorum: “kavuşmak”.' },
aloud: ['Aç olup olmadığımı sordu.', 'Bana nereye gittiğimi sordu.', 'Bu trenin nereye gittiğini biliyor musunuz?', 'Gelip gelmeyeceğini bilmiyorum.'],
auto: { min: 55, need: [['any', 2, 'madığımı|mediğimi|madığını|mediğini|mayacağımı|meyeceğimi|mayacağını|meyeceğini|madığımızı|mediğimizi|amayacağımı|emeyeceğimi', '-(y)Ip -mA… twice', '‎-(y)Ip -mA… مرتين'], ['any', 2, 'sordu|sordular|merak|bilmiyorum', 'sordu, merak ediyorum … twice', '‏sordu, merak ediyorum …‎ مرتين']] },
slips: [
  { who: 'ar', bad: 'Sordu eğer ben aç mıyım.', good: 'Aç olup olmadığımı sordu.', why: ['“Hal” / “idhā” has no word of its own here; the verb is doubled.', '«هل» لا تقابلها كلمة هنا، بل يتكرر الفعل.'] },
  { who: 'en', bad: 'Eğer geleceğini sordu.', good: 'Gelip gelmeyeceğini sordu.', why: ['English “if” = whether; Turkish eğer is only for conditions.', '‏eğer للشرط فقط لا للسؤال المنقول.'] },
  { who: 'all', bad: 'gelip gelmediğim mi sordu', good: 'gelip gelmediğimi sordu', why: ['No mi in the report.', 'لا mi عند النقل.'] },
  { who: 'all', bad: 'kim geldiğini sordu', good: 'kimin geldiğini sordu', why: ['The doer takes -in, kim too.', 'الفاعل يأخذ ‎-in، وكذلك kim.'] }
],
test: [
  ['mc', '“Evli misin?” → Bana evli ___ sordu.', ['olup olmadığımı', 'olduğumu mu', 'olmamı'], 0, 'whether or not.', 'هل … أم لا.', { skill: 'yesno' }],
  ['mc', '“Kimi bekliyorsun?” → Bana ___ sordu.', ['kimi beklediğimi', 'kimi bekleyip beklemediğimi', 'kimi beklememi'], 0, 'kimi: once.', '‏kimi: مرة واحدة.', { skill: 'word' }],
  ['mc', 'Sınavı ___ henüz bilmiyoruz. Yarın öğreneceğiz.', ['geçip geçmediğimizi', 'geçtiğimiz', 'geçmek için'], 0, 'whether we passed.', 'هل نجحنا أم لا.', { skill: 'yesno' }],
  ['fill', 'Beni tanı___ tanımadığını sordum.', 'yıp', 'first half', 'tanı-yıp.', 'tanı-yıp.', { stem: 'tanı', skill: 'yesno' }],
  ['do', 'Report it: Bana …', 'انقل السؤال: ‏Bana …', '“Ne iş yapıyorsun?”', 'Bana ne iş yaptığımı sordu.', 'ne iş yaptığımı.', '‏ne iş yaptığımı.', { skill: 'word' }],
  ['do', 'Report it: Bana …', 'انقل السؤال: ‏Bana …', '“Araba kullanabiliyor musun?”', 'Bana araba kullanıp kullanamadığımı sordu.|Bana araba kullanabilip kullanamadığımı sordu.', 'kullanıp kullanamadığımı.', '‏kullanıp kullanamadığımı.', { skill: 'yesno' }],
  ['tr', 'Do you know where the museum is? (siz)', 'هل تعرفون أين المتحف؟', 'Müzenin nerede olduğunu biliyor musunuz?|Siz müzenin nerede olduğunu biliyor musunuz?', { skill: 'word' }],
  ['tr', 'I don’t remember whether I closed the window.', 'لا أتذكر هل أغلقت النافذة أم لا.', 'Pencereyi kapatıp kapatmadığımı hatırlamıyorum.|Camı kapatıp kapatmadığımı hatırlamıyorum.', { skill: 'yesno' }],
  ['fix', 'Bana Türkçe biliyor muyum sordu.', 'Bana Türkçe bilip bilmediğimi sordu.', 'bilip bilmediğimi.', '‏bilip bilmediğimi.', { skill: 'yesno' }],
  ['fix', 'Saat kaç olup olmadığını sordu.', 'Saatin kaç olduğunu sordu.', 'kaç: once; saatin.', '‏kaç: مرة واحدة؛ ‏saatin.', { skill: 'word' }]
],
recall: [['He asked whether I was hungry.', 'سألني هل أنا جائع أم لا.', 'Aç olup olmadığımı sordu.'], ['He asked me where I was going.', 'سألني إلى أين أذهب.', 'Bana nereye gittiğimi sordu.'], ['I don’t know whether he will come.', 'لا أعرف هل سيأتي أم لا.', 'Gelip gelmeyeceğini bilmiyorum.'], ['Do you know when the museum opens? (siz)', 'هل تعرفون متى يفتح المتحف؟', 'Müzenin ne zaman açıldığını biliyor musunuz?'], ['I don’t remember whether I locked the door.', 'لا أتذكر هل أقفلت الباب أم لا.', 'Kapıyı kilitleyip kilitlemediğimi hatırlamıyorum.'], ['to propose marriage', 'طلب الزواج', 'evlenme teklif etmek'], ['a lighthouse', 'منارة', 'deniz feneri']],
skills: { yesno: ['whether or not', 'هل … أم لا'], word: ['with a question word', 'مع أداة استفهام'] }
});
