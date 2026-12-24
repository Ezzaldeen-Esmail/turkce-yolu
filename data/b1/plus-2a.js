/* B1 · 2A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b1-2a', {
tag: 'b1-mak-ma', min: 120, sittings: 4,
can: [['Say what you like, hate and are afraid of doing', 'أن تقول ما تحب فعله وما تكرهه وما تخافه'], ['Give advice at work', 'أن تقدم نصائح في العمل'], ['Say that you want somebody else to do something', 'أن تقول إنك تريد أن يفعل غيرك شيئًا'], ['Talk about working conditions', 'أن تتحدث عن ظروف العمل']],
warm: [
  ['a1-istemek', ['tr', 'I want to go.', 'أريد أن أذهب.', 'Gitmek istiyorum.|Ben gitmek istiyorum.']],
  ['a1-acc', ['suf', 'Kahve___ çok seviyorum.', 'yi', ['yi', 'yı', 'ye', 'i'], 'kahve ends in e: -yi.', 'تنتهي kahve بـ e: ‎-yi.', { stem: 'kahve' }]],
  ['b1-ken', ['mc', 'İşe ___ kitap okurum.', ['giderken', 'gitken', 'giderek'], 0, 'On the way: when.', 'في الطريق: متى.', { no: { 'gitken': ['The middle piece -er- is missing.', 'ينقص الجزء ‎-er-.'], 'giderek': ['That is how, not when.', 'هذه «كيف» لا «متى».'] } }]]
],
intro: {
  title: 'Neyi seviyorsun?', en: 'What do you like?', ar: 'ماذا تحب؟',
  scene: ['Lunch break at Mei’s office. A new colleague, Deniz, is not happy.', 'استراحة الغداء في مكتب مي. الزميل الجديد دنيز غير سعيد.'],
  lines: [
    ['Mei', 'Neyin var? İşten memnun değil misin?', 'What’s the matter? Aren’t you happy with the job?', 'ما بك؟ ألست راضيًا عن العمل؟'],
    ['Deniz', 'İnsanlarla konuşmayı seviyorum ama bütün gün rapor yazmaktan yoruldum.', 'I like talking to people, but I’m tired of writing reports all day.', 'أحب التحدث مع الناس لكنني تعبت من كتابة التقارير طوال اليوم.'],
    ['Mei', 'Müdüre söylemeyi düşündün mü?', 'Have you thought of telling the manager?', 'هل فكرت في إخبار المديرة؟'],
    ['Deniz', 'Söylemeye korkuyorum. Yeni başladım.', 'I’m afraid to say it. I’ve only just started.', 'أخاف أن أقول. بدأت للتو.'],
    ['Mei', 'Bence konuşman iyi olur. Senin susman kimseye yardım etmiyor.', 'I think it’d be good for you to talk. Your keeping quiet helps nobody.', 'برأيي من الجيد أن تتكلم. سكوتك لا يفيد أحدًا.'],
    ['Deniz', 'Haklısın. Yemekten sonra gitmeye karar verdim!', 'You’re right. I’ve decided to go after lunch!', 'معك حق. قررت أن أذهب بعد الأكل!']
  ],
  notice: [
    ['mc', 'konuşmayı, yazmaktan, gitmeye: why three endings?', [['the main verb decides', 'الفعل الرئيسي يقرر'], ['the person decides', 'الشخص يقرر'], ['they mean the same', 'المعنى واحد']], 0, 'sevmek, yorulmak and karar vermek each want another case.', '‏sevmek و yorulmak و karar vermek يطلب كل منها حالة مختلفة.', { plain: true, pr: '‏konuşmayı, yazmaktan, gitmeye: لماذا ثلاث لواحق؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Deniz neden yoruldu?', ['Rapor yazmaktan', 'İnsanlarla konuşmaktan', 'Yemek yapmaktan'], 0, '“Rapor yazmaktan yoruldum.”', '«Rapor yazmaktan yoruldum.»']
  ]
},
rules: [
  { h: ['A verb as a thing: -mAk, -mA', 'الفعل كاسم: ‎-mAk و ‎-mA'],
    p: [['yüzmek is “swimming” in general: Yüzmek sağlıklı. As soon as an ending follows, the short form -ma / -me works better: yüzme + y + i → yüzmeyi.', '‏yüzmek «السباحة» عمومًا: ‏Yüzmek sağlıklı.‎ وعندما تتبعها لاحقة نستخدم الصيغة القصيرة ‎-ma / -me: ‏yüzme + y + i ← yüzmeyi.'], ['You know it already as names: yüzme kursu, okuma kitabı, dondurma.', 'تعرفها أصلًا في أسماء: ‏yüzme kursu, okuma kitabı, dondurma.']],
    check: [['mc', '___ sağlık için çok iyi.', ['Yürümek', 'Yürümeyi', 'Yürür'], 0, 'The subject: walking, in general.', 'المبتدأ: المشي عمومًا.', { skill: 'case', no: { 'Yürümeyi': ['That is the object of a verb.', 'هذه مفعول به لفعل.'], 'Yürür': ['That is “he walks”.', 'هذه «هو يمشي».'] } }]] },
  { h: ['The main verb chooses the case', 'الفعل الرئيسي يختار الحالة'],
    p: [['Four families. Learn the verb together with its form, as one piece.', 'أربع عائلات. احفظ الفعل مع صيغته كقطعة واحدة.'], ['Only istemek stays without a case when you do it yourself: Yüzmek istiyorum.', 'وحدها istemek بلا حالة عندما تفعل أنت: ‏Yüzmek istiyorum.']],
    table: { head: ['Form', 'Verbs that want it'], rows: [['-mAyI: yüzmeyi', 'sevmek, bilmek, unutmak, öğrenmek, düşünmek'], ['-mAyA: yüzmeye', 'başlamak, çalışmak, karar vermek, alışmak, gitmek'], ['-mAktAn: yüzmekten', 'korkmak, hoşlanmak, vazgeçmek, sıkılmak, yorulmak'], ['-mAktA: yüzmekte', 'zorlanmak']] },
    build: { ends: ['mayı', 'meyi'], words: [['yaz', 'mayı'], ['yüz', 'meyi'], ['oku', 'mayı'], ['öğren', 'meyi'], ['konuş', 'mayı'], ['dinle', 'meyi']] },
    check: [['mc', 'Geçen ay Türkçe ___ başladım.', ['öğrenmeye', 'öğrenmeyi', 'öğrenmekten'], 0, 'başlamak wants -(y)A.', '‏başlamak تطلب ‎-(y)A.', { skill: 'case', no: { 'öğrenmeyi': ['That goes with sevmek.', 'هذه مع sevmek.'], 'öğrenmekten': ['That goes with vazgeçmek.', 'هذه مع vazgeçmek.'] } }]] },
  { h: ['Fear, boredom, giving up: -mAktAn', 'الخوف والملل والتخلي: ‎-mAktAn'],
    p: [['Here the long form stays: uçmaktan korkmak, to be afraid of flying; beklemekten sıkılmak, to be bored with waiting; sigara içmekten vazgeçmek, to give up smoking. In Arabic, too, you fear “min”.', 'هنا تبقى الصيغة الطويلة: ‏uçmaktan korkmak الخوف من الطيران؛ ‏beklemekten sıkılmak الملل من الانتظار؛ ‏sigara içmekten vazgeçmek التخلي عن التدخين. وفي العربية أيضًا نخاف «من».']],
    check: [['suf', 'Karanlıkta yürü___ korkuyorum.', 'mekten', ['mekten', 'maktan', 'meye', 'meyi'], 'yürü: ü, so -mekten.', 'yürü: حركة ü إذن ‎-mekten.', { stem: 'yürü', skill: 'case', hint: ['In Arabic you fear “min”. And in Turkish?', 'في العربية نخاف «من». وفي التركية؟'], no: { 'meye': ['korkmak wants “from”.', '‏korkmak تطلب «من».'], 'meyi': ['korkmak wants “from”.', '‏korkmak تطلب «من».'] } }]] },
  { h: ['My going, your going', 'ذهابي، ذهابك'],
    p: [['Put a possessive on -ma: gitmem, my going; gitmen; gitmesi; gitmemiz; gitmeniz; gitmeleri. Senin gelmen beni mutlu etti, your coming made me happy.', 'ضع لاحقة الملكية على ‎-ma: ‏gitmem ذهابي؛ ‏gitmen؛ ‏gitmesi؛ ‏gitmemiz؛ ‏gitmeniz؛ ‏gitmeleri.‎ ‏Senin gelmen beni mutlu etti‎ مجيئك أسعدني.'], ['Careful: gitmem is also “I don’t go”. The sentence shows which.', 'انتبه: ‏gitmem تعني أيضًا «لا أذهب». والجملة توضح المعنى.']],
    parts: [[[['gel', 's', 'come', 'يأتي'], ['me', 'n', 'coming', 'المجيء'], ['n', 'o', 'your', 'ـكَ'], ['i', 'c', 'object', 'مفعول']], 'your coming (object)', 'مجيئك (مفعول)']],
    check: [['mc', 'Hana came, and that made me happy: Hana’nın ___ beni sevindirdi.', ['gelmesi', 'gelmem', 'gelmek'], 0, 'her coming: gelme-si.', 'مجيئها: ‏gelme-si.', { pr: 'جاءت هنا وأسعدني ذلك: ‏Hana’nın ___ beni sevindirdi.', skill: 'who', no: { 'gelmem': ['That is my coming.', 'هذه «مجيئي».'], 'gelmek': ['Whose coming? The ending is missing.', 'مجيء من؟ تنقص اللاحقة.'] } }]] },
  { h: ['I want to go / I want you to go', 'أريد أن أذهب / أريد أن تذهب'],
    p: [['Same person: Gitmek istiyorum. Another person: Gitmeni istiyorum, literally “I want your going”. No “that” and no second verb form.', 'الشخص نفسه: ‏Gitmek istiyorum.‎ شخص آخر: ‏Gitmeni istiyorum «أريد ذهابك». بلا «أن» وبلا فعل ثانٍ.']],
    pair: [['Kalmak istiyorum.', 'I want to stay.', 'أريد أن أبقى.'], ['Kalmanı istiyorum.', 'I want you to stay.', 'أريد أن تبقى.']],
    check: [['mc', 'I want you to help me: Bana yardım ___ istiyorum.', ['etmeni', 'etmek', 'etmemi'], 0, 'your helping: etme-n-i.', 'مساعدتك: ‏etme-n-i.', { pr: 'أريد أن تساعدني: ‏Bana yardım ___ istiyorum.', skill: 'who', no: { 'etmek': ['Then you yourself want to help.', 'عندها أنت من يريد المساعدة.'], 'etmemi': ['That is “my helping”.', 'هذه «مساعدتي».'] } }]] }
],
graded: [
  { h: ['1. Likes and plans', '1. ميول وخطط'], ex: [['Yemek yapmayı seviyorum.', 'I like cooking.', 'أحب الطبخ.'], ['Spor yapmaya başladım.', 'I’ve started doing sport.', 'بدأت ممارسة الرياضة.'], ['Beklemekten sıkıldık.', 'We got bored with waiting.', 'مللنا من الانتظار.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Geç saatte çalışmaktan hoşlanmıyorum.', 'I don’t like working late.', 'لا أحب العمل في وقت متأخر.'], ['Anahtarı almayı unutma!', 'Don’t forget to take the key!', 'لا تنسَ أخذ المفتاح!']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Yüzmeyi nerede öğrendin?', 'Where did you learn to swim?', 'أين تعلمت السباحة؟'], ['Burada oturmamız sorun olur mu?', 'Is it a problem if we sit here?', 'هل جلوسنا هنا مشكلة؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— İşin nasıl?', 'How’s your job?', 'كيف عملك؟'], ['— Fena değil ama erken kalkmaya alışamadım.', 'Not bad, but I couldn’t get used to getting up early.', 'لا بأس لكنني لم أعتد الاستيقاظ المبكر.'], ['— Ben de! Kahve içmeden konuşmayı bile sevmiyorum.', 'Me neither! I don’t even like talking before coffee.', 'وأنا كذلك! لا أحب حتى الكلام قبل القهوة.'], ['— O zaman yarın sana kahve getirmemi ister misin?', 'Then would you like me to bring you coffee tomorrow?', 'إذن هل تريد أن أحضر لك قهوة غدًا؟']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Maaşın düşük olması beni zorluyor ama ekiple çalışmayı çok seviyorum.', 'The low salary is hard on me, but I love working with the team.', 'انخفاض الراتب يصعّب عليّ الأمر لكنني أحب العمل مع الفريق كثيرًا.'], ['Hata yapmaktan korkma, hatayı saklamaktan kork.', 'Don’t be afraid of making a mistake; be afraid of hiding it.', 'لا تخف من ارتكاب الخطأ بل خف من إخفائه.']] }
],
coreNote: ['Office words. Put each one next to a verb.', 'كلمات المكتب. ضع كل واحدة بجانب فعل.'],
core: [
  { h: ['The job', 'العمل'], w: [['maaş', [['maaşım', 'my salary', 'راتبي']], [['dolgun maaş', 'a good salary', 'راتب مجزٍ']]], ['görev', [['görevim', 'my task', 'مهمتي']], [['görev vermek', 'to give a task', 'إسناد مهمة']]], ['sorumlu', [['sorumluyum', 'I’m responsible', 'أنا مسؤول']], [['bir işten sorumlu olmak', 'to be responsible for a job', 'المسؤولية عن عمل']]], ['çalışan', [['çalışanlar', 'the employees', 'الموظفون']], [['yeni çalışan', 'a new employee', 'موظف جديد']]], ['firma', [['firmada', 'at the firm', 'في الشركة']], [['büyük bir firma', 'a big firm', 'شركة كبيرة']]], ['ortam', [['ortamı', 'its atmosphere', 'أجواؤه']], [['iş ortamı', 'the working atmosphere', 'بيئة العمل']]]] },
  { h: ['Good and bad', 'الجيد والسيئ'], w: [['geçici', [['geçiciydi', 'it was temporary', 'كان مؤقتًا']], [['geçici iş', 'a temporary job', 'عمل مؤقت']]], ['baskı', [['baskıda', 'under pressure', 'تحت الضغط']], [['baskı yapmak', 'to put pressure', 'الضغط']]], ['özenli', [['özenlidir', 'he is careful', 'هو متقن']], [['özenli çalışmak', 'to work carefully', 'العمل بإتقان']]]] },
  { h: ['What people do', 'ما يفعله الناس'], w: [['yönetmek', [['yönetiyor', 'she manages', 'تدير']], [['bir ekip yönetmek', 'to manage a team', 'إدارة فريق']]], ['eleştirmek', [['eleştirdi', 'he criticised', 'انتقد']], [['birini eleştirmek', 'to criticise someone', 'انتقاد شخص']]], ['zorlamak', [['beni zorluyor', 'it’s hard on me', 'يصعّب عليّ']], [['kendini zorlamak', 'to push oneself', 'إجهاد النفس']]]] }
],
extra: [['hoşlanmak (-DAn)', 'to enjoy', 'يستمتع بـ'], ['alışmak (-(y)A)', 'to get used to', 'يعتاد'], ['karar vermek (-(y)A)', 'to decide to', 'يقرر'], ['vazgeçmek (-DAn)', 'to give up', 'يتخلى عن'], ['utanmak', 'to be ashamed', 'يخجل'], ['iş teklifi', 'job offer', 'عرض عمل'], ['müdür', 'manager', 'مدير'], ['rapor', 'report', 'تقرير']],
sets: [
  { h: ['Work words', 'كلمات العمل'], from: 'maaş', to: 'organizasyon', tip: ['Take ten today. Say each with your own job or school.', 'خذ عشرًا اليوم. قل كل كلمة عن عملك أو مدرستك.'] },
  { h: ['Verbs at work', 'أفعال العمل'], from: 'aksamak', to: 'sağlamak', tip: ['For the second sitting. Note which ones take -(y)I: birini eleştirmek, bir ekibi yönetmek.', 'للجلسة الثانية. لاحظ ما يأخذ ‎-(y)I: ‏birini eleştirmek, bir ekibi yönetmek.'] }
],
guided: [
  ['match', [['-mAyI', 'sevmek'], ['-mAyA', 'başlamak'], ['-mAktAn', 'korkmak'], ['-mAktA', 'zorlanmak'], ['-mAk', 'istemek']], 'Match the form with its verb.', 'صل الصيغة بفعلها.'],
  ['suf', 'Bisiklete bin___ çok seviyorum.', 'meyi', ['meyi', 'mayı', 'meye', 'mekten'], 'sevmek: -meyi.', '‏sevmek: ‎-meyi.', { stem: 'bin', skill: 'case', hint: ['As in kahveyi seviyorum.', 'مثل kahveyi seviyorum.'], see: ['Yüzmeyi seviyorum.', 'I like swimming.', 'أحب السباحة.'], no: { 'meye': ['That is for başlamak.', 'هذه مع başlamak.'], 'mekten': ['That is for korkmak.', 'هذه مع korkmak.'] } }],
  ['suf', 'Sonunda İzmir’e taşın___ karar verdik.', 'maya', ['maya', 'meye', 'mayı', 'maktan'], 'karar vermek: -maya.', '‏karar vermek: ‎-maya.', { stem: 'taşın', skill: 'case', hint: ['karar vermek belongs to the family of başlamak.', '‏karar vermek من عائلة başlamak.'], no: { 'mayı': ['That is for sevmek.', 'هذه مع sevmek.'], 'maktan': ['That is for vazgeçmek.', 'هذه مع vazgeçmek.'] } }],
  ['mc', 'Dedem araba ___ vazgeçti.', ['kullanmaktan', 'kullanmayı', 'kullanmaya'], 0, 'to give up “from”.', 'يتخلى «عن».', { skill: 'case', hint: ['You give up “from” something.', 'تتخلى «عن» الشيء.'], no: { 'kullanmayı': ['That is for sevmek.', 'هذه مع sevmek.'], 'kullanmaya': ['That is for başlamak.', 'هذه مع başlamak.'] } }],
  ['order', 'Hafta sonları çalışmaktan hoşlanmıyorum.', 'I don’t like working at weekends.', 'لا أحب العمل في عطلة نهاية الأسبوع.', { hint: ['When, what, not like.', 'متى، ماذا، لا أحب.'] }],
  ['fill', 'Senin bana yaz___ çok güzeldi.', 'man', 'your writing', 'yaz-ma-n.', 'yaz-ma-n.', { stem: 'yaz', skill: 'who', hint: ['Look at the first word: senin.', 'انظر إلى الكلمة الأولى: ‏senin.'] }],
  ['mc', 'Annem erken ___ istiyor. (ben)', ['yatmamı', 'yatmak', 'yatmanı'], 0, 'my going to bed: yatma-m-ı.', 'نومي: ‏yatma-m-ı.', { skill: 'who', hint: ['Who goes to bed: my mother or I?', 'من ينام: أمي أم أنا؟'], no: { 'yatmak': ['Then my mother wants to go to bed herself.', 'عندها أمي نفسها تريد النوم.'], 'yatmanı': ['That is “you”.', 'هذه «أنت».'] } }],
  ['mc', 'Ne yapmak istiyorsun? — ___ istiyorum.', ['Dinlenmek', 'Dinlenmeni', 'Dinlenmem'], 0, 'You yourself: -mek istiyorum.', 'أنت نفسك: ‎-mek istiyorum.', { skill: 'who', hint: ['Same person: no case.', 'الشخص نفسه: بلا حالة.'], no: { 'Dinlenmeni': ['That is “I want YOU to rest”.', 'هذه «أريد أن تستريح أنت».'], 'Dinlenmem': ['That is “I don’t rest”.', 'هذه «لا أستريح».'] } }]
],
practice: [
  ['fill', 'Uçağa bin___ korkuyor musun?', 'mekten', 'korkmak wants …', 'bin-mekten.', 'bin-mekten.', { stem: 'bin', skill: 'case' }],
  ['fill', 'Erken kalk___ alıştım.', 'maya', 'alışmak wants …', 'kalk-maya.', 'kalk-maya.', { stem: 'kalk', skill: 'case' }],
  ['fill', 'Kapıyı kapat___ unuttum!', 'mayı', 'unutmak wants …', 'kapat-mayı.', 'kapat-mayı.', { stem: 'kapat', skill: 'case' }],
  ['do', 'Say it with sevmek (ben)', 'قلها بـ sevmek', 'müzik dinlemek', 'Müzik dinlemeyi seviyorum.|Ben müzik dinlemeyi seviyorum.|Müzik dinlemeyi severim.', 'dinle-meyi.', 'dinle-meyi.', { skill: 'case' }],
  ['do', 'Now you want your friend to do it', 'الآن تريد أن يفعله صديقك', 'Kalmak istiyorum. (sen)', 'Kalmanı istiyorum.|Senin kalmanı istiyorum.', 'kal-ma-n-ı.', 'kal-ma-n-ı.', { skill: 'who' }],
  ['tr', 'I like working with people.', 'أحب العمل مع الناس.', 'İnsanlarla çalışmayı seviyorum.|Ben insanlarla çalışmayı seviyorum.|İnsanlarla çalışmayı severim.', { skill: 'case' }],
  ['tr', 'I’m tired of waiting.', 'تعبت من الانتظار.', 'Beklemekten yoruldum.|Ben beklemekten yoruldum.', { skill: 'case' }],
  ['tr', 'Your coming made me happy. (sen)', 'مجيئك أسعدني.', 'Senin gelmen beni mutlu etti.|Gelmen beni mutlu etti.|Senin gelmen beni sevindirdi.|Gelmen beni sevindirdi.', { skill: 'who' }],
  ['fix', 'Kitap okumak seviyorum.', 'Kitap okumayı seviyorum.', 'sevmek wants -yı.', '‏sevmek تطلب ‎-yı.', { skill: 'case' }],
  ['fix', 'Ben senin gelmek istiyorum.', 'Ben senin gelmeni istiyorum.|Senin gelmeni istiyorum.|Gelmeni istiyorum.', 'Another person: gelme-n-i.', 'شخص آخر: ‏gelme-n-i.', { skill: 'who' }],
  ['build', 'biz / sigara / iç- / vazgeç- (geçmiş)', 'Sigara içmekten vazgeçtik.|Biz sigara içmekten vazgeçtik.', 'Say what you gave up.', 'قل عمَّ تخليتم.', { skill: 'case' }]
],
dictation: [['İnsanlarla konuşmayı seviyorum.', 'I like talking to people.', 'أحب التحدث مع الناس.'], ['Hata yapmaktan korkma.', 'Don’t be afraid of making mistakes.', 'لا تخف من ارتكاب الأخطاء.'], ['Senin gelmeni istiyorum.', 'I want you to come.', 'أريد أن تأتي.']],
readMore: [
  ['mc', 'Which is NOT one of Mei’s pieces of advice?', [['Say yes to everything', 'قل نعم لكل شيء'], ['Ask questions', 'اطرح الأسئلة'], ['Eat with the others', 'كل مع الآخرين']], 0, '“Hayır demeyi öğrenin.”', '«Hayır demeyi öğrenin.»', { plain: true, pr: 'أي مما يلي ليس من نصائح مي؟', ask: ['Detail', 'تفصيل'] }],
  ['mc', '“Ofiste her duvarın kulağı var” means …', [['people hear what you say', 'الناس يسمعون ما تقول'], ['the walls are thin', 'الجدران رقيقة'], ['the office is noisy', 'المكتب صاخب']], 0, 'So keep away from gossip. The same idea exists in Arabic.', 'فابتعد عن النميمة. «للجدران آذان» كما في العربية.', { plain: true, pr: 'معنى \u200e“Ofiste her duvarın kulağı var”\u200e هو …', ask: ['A phrase in its context', 'عبارة في سياقها'] }]
],
summary: { task: ['Close the text. Write Mei’s four pieces of advice, each with a verbal noun.', 'أغلق النص واكتب نصائح مي الأربع، كل منها مع مصدر.'], model: 'Soru sormaktan korkmayın. Yemeği yalnız yememeye çalışın. Hayır demeyi öğrenin. Hatayı saklamaktan kaçının.' },
mission: { title: ['The job for me', 'العمل المناسب لي'], task: ['Describe the job that would suit you: what you like doing, what you can’t stand, what you expect. Aloud first, then in writing.', 'صف العمل الذي يناسبك: ما تحب فعله وما لا تطيقه وما تتوقعه. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['Two things you like doing: -mAyI', 'شيئان تحب فعلهما: ‎-mAyI'], ['Two things you dislike or fear: -mAktAn', 'شيئان لا تحبهما أو تخافهما: ‎-mAktAn'], ['Something you started or decided: -mAyA', 'شيء بدأته أو قررته: ‎-mAyA'], ['What your boss should do: -mAsInI istiyorum', 'ما تريد أن يفعله مديرك: ‎-mAsInI istiyorum'], ['Your conclusion', 'خلاصتك']],
  model: 'İnsanlara bir şey öğretmeyi ve yeni yerler görmeyi seviyorum. Bütün gün masada oturmaktan sıkılıyorum, baskı altında çalışmaktan da hoşlanmıyorum. Geçen yıl rehberlik kursuna gitmeye başladım. Müdürümün beni dinlemesini ve bana güvenmesini istiyorum. Maaşın dolgun olması önemli ama her şey değil. Bence benim için en iyi iş turist rehberliği.' },
aloud: ['Yemek yapmayı seviyorum.', 'Hata yapmaktan korkma.', 'Türkçe öğrenmeye başladım.', 'Bana yardım etmeni istiyorum.'],
auto: { min: 45, need: [['any', 1, 'mayı|meyi', '-mAyI', '‎-mAyI'], ['any', 1, 'maktan|mekten', '-mAktAn', '‎-mAktAn'], ['any', 1, 'maya|meye', '-mAyA', '‎-mAyA']] },
slips: [
  { who: 'ar', bad: 'İstiyorum ki sen gel.', good: 'Gelmeni istiyorum.', why: ['“Urīdu an taʾtī”: Turkish says “I want your coming”.', '«أريد أن تأتي» تصبح «أريد مجيئك».'] },
  { who: 'en', bad: 'Yüzmek seviyorum.', good: 'Yüzmeyi seviyorum.', why: ['“I like swimming”: the swimming is an object, so it needs -yi.', '«السباحة» مفعول به فتحتاج ‎-yi.'] },
  { who: 'all', bad: 'uçmayı korkuyorum', good: 'uçmaktan korkuyorum', why: ['Learn korkmak together with “from”.', 'احفظ korkmak مع «من».'] },
  { who: 'all', bad: 'gitmeğe, yapmağa', good: 'gitmeye, yapmaya', why: ['Old spelling: today with y.', 'إملاء قديم، واليوم بـ y.'] }
],
test: [
  ['suf', 'Bu şehirde yaşa___ alıştık.', 'maya', ['maya', 'meye', 'mayı', 'maktan'], 'alışmak: -maya.', '‏alışmak: ‎-maya.', { stem: 'yaşa', skill: 'case' }],
  ['suf', 'Kardeşim bulaşık yıka___ hiç hoşlanmıyor.', 'maktan', ['maktan', 'mekten', 'maya', 'mayı'], 'hoşlanmak: -maktan.', '‏hoşlanmak: ‎-maktan.', { stem: 'yıka', skill: 'case' }],
  ['mc', 'Selin çok güzel dans ___ biliyor.', ['etmeyi', 'etmeye', 'etmekten'], 0, 'bilmek: -meyi.', '‏bilmek: ‎-meyi.', { skill: 'case' }],
  ['mc', 'Öğretmenimiz ödevi yarına ___ istiyor. (biz)', ['bitirmemizi', 'bitirmek', 'bitirmenizi'], 0, 'our finishing.', 'إنهاؤنا.', { skill: 'who' }],
  ['fill', 'Çocukların geç yat___ istemiyorum.', 'malarını', 'their going to bed + object', 'yat-ma-ları-nı.', 'yat-ma-ları-nı.', { skill: 'who' }],
  ['do', 'Say it with başlamak (biz, past)', 'قلها بـ başlamak (نحن، ماضٍ)', 'ders çalışmak', 'Ders çalışmaya başladık.|Biz ders çalışmaya başladık.', 'çalış-maya.', 'çalış-maya.', { skill: 'case' }],
  ['tr', 'I forgot to call you. (sen)', 'نسيت أن أتصل بك.', 'Seni aramayı unuttum.|Ben seni aramayı unuttum.', { skill: 'case' }],
  ['tr', 'I want you to stay here. (siz)', 'أريد أن تبقوا هنا.', 'Burada kalmanızı istiyorum.|Sizin burada kalmanızı istiyorum.', { skill: 'who' }],
  ['fix', 'Yalnız kalmayı korkuyorum.', 'Yalnız kalmaktan korkuyorum.', 'korkmak: -maktan.', '‏korkmak: ‎-maktan.', { skill: 'case' }],
  ['fix', 'Babam doktor olmak istiyor. (He wants ME to be a doctor.)', 'Babam doktor olmamı istiyor.|Babam benim doktor olmamı istiyor.', 'my being: olma-m-ı.', 'أن أكون أنا: ‏olma-m-ı.', { skill: 'who' }]
],
recall: [['I like cooking.', 'أحب الطبخ.', 'Yemek yapmayı seviyorum.'], ['I’ve started learning Turkish.', 'بدأت تعلم التركية.', 'Türkçe öğrenmeye başladım.'], ['I’m afraid of flying.', 'أخاف من الطيران.', 'Uçmaktan korkuyorum.'], ['I don’t like working late.', 'لا أحب العمل في وقت متأخر.', 'Geç saatte çalışmaktan hoşlanmıyorum.'], ['I want you to help me. (sen)', 'أريد أن تساعدني.', 'Bana yardım etmeni istiyorum.'], ['Don’t forget to take the key! (sen)', 'لا تنسَ أخذ المفتاح!', 'Anahtarı almayı unutma!'], ['He gave up smoking.', 'تخلى عن التدخين.', 'Sigara içmekten vazgeçti.']],
skills: { case: ['which case the verb wants', 'أي حالة يطلب الفعل'], who: ['who does it: gelmem, gelmen', 'من يفعل: gelmem, gelmen'] }
});
