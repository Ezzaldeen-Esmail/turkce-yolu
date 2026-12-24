/* C1 · 2B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-2b', {
tag: 'c1-acakmis', min: 90, sittings: 3,
can: [['Pass on somebody’s plan', 'أن تنقل خطة شخص ما'], ['Pass on a forecast', 'أن تنقل توقعًا'], ['Protest: Ben mi yapacakmışım?', 'أن تعترض: ‏Ben mi yapacakmışım?'], ['Retell a legend', 'أن تعيد رواية أسطورة']],
warm: [
  ['c1-yormus', ['fill', 'Selin İzmir’de yaşıyor___. (duydum)', 'muş', 'they say', 'yaşıyor-muş.', 'yaşıyor-muş.', { stem: 'yaşıyor' }]],
  ['c1-acakti', ['mc', 'Seni ___ ama unuttum.', ['arayacaktım', 'arayacağım', 'arardım'], 0, 'A plan that failed.', 'خطة لم تتحقق.', { no: { 'arayacağım': ['It is over.', 'لقد انتهى.'], 'arardım': ['That is a habit.', 'هذه عادة.'] } }]],
  ['c1-yormus', ['tr', 'They say people used to swim here.', 'يقال إن الناس كانوا يسبحون هنا.', 'Eskiden burada insanlar yüzermiş.|Burada insanlar yüzermiş.|İnsanlar burada yüzermiş.|Eskiden insanlar burada yüzermiş.']]
],
intro: {
  title: 'Konuşmayı ben yapacakmışım!', en: 'It seems I’m giving the speech!', ar: 'يبدو أنني من سيلقي الكلمة!',
  scene: ['Defne’s sister is getting married on Saturday. Defne has just put the phone down.', 'أخت دفنه تتزوج يوم السبت. وقد أغلقت دفنه الهاتف للتو.'],
  lines: [
    ['Defne', 'Annem aradı. Düğün bahçede olacakmış.', 'My mother called. The wedding is going to be in the garden, she says.', 'اتصلت أمي. تقول إن العرس سيكون في الحديقة.'],
    ['Tomás', 'Bahçede mi? Cumartesi yağmur yağacakmış!', 'In the garden? They say it will rain on Saturday!', 'في الحديقة؟ يقال إن المطر سيهطل يوم السبت!'],
    ['Defne', 'Şemsiye dağıtacaklarmış. Asıl haber şu: Konuşmayı ben yapacakmışım!', 'They’re going to hand out umbrellas, it seems. The real news is this: I’m giving the speech, apparently!', 'يبدو أنهم سيوزعون مظلات. والخبر الأهم: أنا من سيلقي الكلمة!'],
    ['Tomás', 'Sana sormadılar mı?', 'Didn’t they ask you?', 'ألم يسألوك؟'],
    ['Defne', 'Güya soracaklarmış, unutmuşlar.', 'They were going to ask, supposedly, and forgot.', 'يزعمون أنهم كانوا سيسألون ونسوا.'],
    ['Tomás', 'Peki ben ne yapacakmışım?', 'And what am I supposed to do?', 'وماذا يُفترض أن أفعل أنا؟'],
    ['Defne', 'Sen yaşlı teyzelerle dans edecekmişsin. Hepsiyle.', 'You’re going to dance with the old aunts, they say. With all of them.', 'يقولون إنك سترقص مع الخالات المسنات. معهن جميعًا.']
  ],
  notice: [
    ['mc', '“Konuşmayı ben yapacakmışım!” Whose plan is it?', [['her family’s', 'خطة عائلتها'], ['her own', 'خطتها هي'], ['Tomás’s', 'خطة توماس']], 0, 'She has only just heard it herself.', 'سمعت بها للتو.', { plain: true, pr: '\u200e“Konuşmayı ben yapacakmışım!”\u200e خطة مَن؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Düğün nerede olacakmış?', ['Bahçede', 'Otelde', 'Evde'], 0, '“Düğün bahçede olacakmış.”', '«Düğün bahçede olacakmış.»']
  ]
},
rules: [
  { h: ['Future + -mIş: gel-ecek-miş', 'مستقبل + ‎-mIş: ‏gel-ecek-miş'],
    p: [['Someone told you a plan: gelecek → gelecekmiş. Then the person: gelecekmişim, gelecekmişsin, gelecekmişiz. For onlar: geleceklermiş.', 'أخبرك أحدهم بخطة: ‏gelecek ← gelecekmiş. ثم الشخص: ‏gelecekmişim, gelecekmişsin, gelecekmişiz. ومع onlar: ‏geleceklermiş.']],
    parts: [[[['taşın', 's', 'move', 'ينتقل'], ['acak', 't', 'will', 'سـ'], ['lar', 'p', 'they', 'هم'], ['mış', 't', 'they say', 'يقال']], 'they’re going to move, I hear', 'يقال إنهم سينتقلون']],
    check: [['mc', 'Ali söyledi: Yarın bize ___.', ['gelecekmiş', 'gelecekti', 'gelecekmişim'], 0, 'Ali’s plan, passed on.', 'خطة علي منقولة.', { skill: 'form', no: { 'gelecekti': ['That is a plan that failed.', 'هذه خطة لم تتحقق.'], 'gelecekmişim': ['That is about me.', 'هذه عني.'] } }]] },
  { h: ['Three futures', 'ثلاثة مستقبلات'],
    p: [['Gelecek: I am sure. Gelecekmiş: I was told. Gelecekti: it was the plan, but it failed. News on the radio: Yarın kar yağacakmış.', '‏Gelecek: أنا متأكد. ‏Gelecekmiş: قيل لي. ‏Gelecekti: كانت الخطة وفشلت. وخبر من الراديو: ‏Yarın kar yağacakmış.']],
    pair: [['Teyzem gelecekti.', 'My aunt was going to come. (she didn’t)', 'كانت خالتي ستأتي. (لم تأتِ)'], ['Teyzem gelecekmiş.', 'My aunt is coming, I hear.', 'سمعت أن خالتي ستأتي.']],
    check: [['mc', 'Radyoda duydum: Pazartesi okullar tatil ___.', ['olacakmış', 'olacaktı', 'olurdu'], 0, 'News, still to come.', 'خبر لم يحدث بعد.', { skill: 'three', no: { 'olacaktı': ['That says the plan is off.', 'هذه تقول إن الخطة أُلغيت.'], 'olurdu': ['That is a habit.', 'هذه عادة.'] } }]] },
  { h: ['No and question', 'النفي والسؤال'],
    p: [['gelmeyecekmiş, she isn’t coming, they say. Question: Gelecek miymiş? or with a question word: Kaçta gelecekmiş?', '‏gelmeyecekmiş يقال إنها لن تأتي. والسؤال: ‏Gelecek miymiş?‎ أو مع أداة سؤال: ‏Kaçta gelecekmiş?']],
    check: [['mc', 'Toplantı ne zaman ___?', ['başlayacakmış', 'başlayacak mıymış', 'başlayacaktım'], 0, 'With ne zaman there is no mI.', 'مع ne zaman لا توجد mI.', { skill: 'form', no: { 'başlayacak mıymış': ['One question word is enough.', 'أداة سؤال واحدة تكفي.'], 'başlayacaktım': ['The meeting is not “I”.', 'الاجتماع ليس «أنا».'] } }]] },
  { h: ['Protest: Ben mi yapacakmışım?', 'اعتراض: ‏Ben mi yapacakmışım?'],
    p: [['Someone planned something for you without asking. mI stands after the person: Ben mi yıkayacakmışım? Me? With friends it is funny; to a boss it is not.', 'خطط أحدهم لك دون أن يسألك. تأتي mI بعد الشخص: ‏Ben mi yıkayacakmışım?‎ أنا؟ مع الأصدقاء مضحكة، ومع المدير لا.']],
    check: [['mc', '“Bütün hesabı ben mi ödeyecekmişim?” The speaker …', [['doesn’t want to', 'لا يريد ذلك'], ['is glad to pay', 'يسعده أن يدفع'], ['has paid already', 'دفع بالفعل']], 0, 'A protest: me?', 'اعتراض: أنا؟', { plain: true, pr: '\u200e“Bütün hesabı ben mi ödeyecekmişim?”\u200e المتكلم …', skill: 'three', no: { 'is glad to pay': ['Then he would say: Ben ödeyeceğim.', 'عندها يقول: ‏Ben ödeyeceğim.'] } }]] },
  { h: ['In a legend', 'في الأسطورة'],
    p: [['Everything stands one step inside the tale: what happened -mIş, habits -(I/A)rmış, plans -(y)AcAkmIş. Sultan kızını verecekmiş, ama bir şart koşmuş.', 'كل شيء داخل الحكاية: ما حدث ‎-mIş، والعادات ‎-(I/A)rmış، والخطط ‎-(y)AcAkmIş. ‏Sultan kızını verecekmiş, ama bir şart koşmuş.']],
    check: [['mc', 'Prens ertesi gün evlen___, ama o gece kaybolmuş.', ['ecekmiş', 'ecekti', 'iyor'], 0, 'A plan inside the tale.', 'خطة داخل الحكاية.', { skill: 'tale', no: { 'ecekti': ['The other verb has -mIş: stay in the tale.', 'الفعل الآخر بـ ‎-mIş: ابقَ في الحكاية.'], 'iyor': ['A tale is not now.', 'الحكاية ليست الآن.'] } }]] }
],
graded: [
  { h: ['1. Plans you heard', '1. خطط سمعتها'], ex: [['Taşınacaklarmış.', 'They’re going to move, I hear.', 'سمعت أنهم سينتقلون.'], ['Konser iptal olacakmış.', 'I hear the concert will be cancelled.', 'سمعت أن الحفل سيُلغى.'], ['Bu yaz gelmeyecekmiş.', 'She isn’t coming this summer, it seems.', 'يبدو أنها لن تأتي هذا الصيف.']] },
  { h: ['2. Asking', '2. السؤال'], ex: [['Kaçta gelecekmiş?', 'What time is he coming, did he say?', 'في أي ساعة قال إنه سيأتي؟'], ['Bizi de çağıracaklar mıymış?', 'Are they going to invite us too, did they say?', 'هل قالوا إنهم سيدعوننا أيضًا؟']] },
  { h: ['3. Protest', '3. اعتراض'], ex: [['Ben mi yapacakmışım?', 'Me? I’m supposed to do it?', 'أنا؟ أنا من سيفعل ذلك؟'], ['Güya herkese yardım edecekmiş!', 'He’s going to help everybody, or so he says!', 'يزعم أنه سيساعد الجميع!']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Yarın hava nasıl olacakmış?', 'What will the weather be like tomorrow, do they say?', 'كيف يقال سيكون الطقس غدًا؟'], ['— Fırtına çıkacakmış.', 'There’s going to be a storm, they say.', 'يقال إن عاصفة ستهب.'], ['— Uçaklar kalkmayacak mıymış?', 'Won’t the planes take off?', 'ألن تقلع الطائرات؟'], ['— Kalkacakmış. Ama kaptan da bizim gibi dua edecekmiş!', 'They will, I’m told. But the captain is going to pray like us!', 'يقال إنها ستقلع. لكن القبطان سيدعو مثلنا!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Belediye sahile on katlı bir otel yapacakmış; mahalleli yarın meydanda toplanıp itiraz edecekmiş.', 'The council is going to build a ten-storey hotel on the shore; the residents are going to gather in the square tomorrow and protest, it’s said.', 'يقال إن البلدية ستبني فندقًا من عشرة طوابق على الشاطئ، وإن أهل الحي سيجتمعون غدًا في الساحة ويعترضون.'], ['Kız, gemi dönene kadar her gece bir mum yakacakmış; o gemi hiç dönmemiş, ama ışık hâlâ yanarmış.', 'The girl was going to light a candle every night until the ship returned; that ship never came back, but the light, they say, still burned.', 'كانت الفتاة ستشعل شمعة كل ليلة حتى تعود السفينة؛ لم تعد السفينة قط، لكن الضوء ظل يشتعل كما يُروى.']] }
],
coreNote: ['Old poetic words are for reading. These you can use today.', 'الكلمات الشعرية القديمة للقراءة. وهذه يمكنك استخدامها اليوم.'],
core: [
  { h: ['Letters and contact', 'رسائل وتواصل'], w: [['irtibat', [['irtibatta', 'in contact', 'على اتصال']], [['irtibatta kalmak', 'to stay in contact', 'البقاء على اتصال']]], ['muhatap', [['muhatabım', 'the person I deal with', 'من أتعامل معه']], [['yanlış kişiyi muhatap almak', 'to address the wrong person', 'مخاطبة الشخص الخطأ']]], ['müsaade', [['Müsaadenizle', 'With your permission', 'بعد إذنكم']], [['müsaade istemek', 'to ask for permission', 'الاستئذان']]], ['sitem', [['sitem etti', 'she reproached him', 'عاتبته']], [['sitem etmek', 'to reproach gently', 'يعاتب']]]] },
  { h: ['Art and praise', 'فن ومدح'], w: [['eser', [['eseri', 'his work', 'عمله الفني']], [['büyük bir eser', 'a great work', 'عمل عظيم']]], ['ilham', [['ilham aldı', 'he was inspired', 'استلهم']], [['doğadan ilham almak', 'to be inspired by nature', 'استلهام الطبيعة']]], ['kusursuz', [['kusursuzdu', 'it was flawless', 'كان بلا عيب']], [['kusursuz bir ses', 'a flawless voice', 'صوت لا عيب فيه']]], ['hakiki', [['hakiki deri', 'genuine leather', 'جلد أصلي']], [['hakiki bir dost', 'a true friend', 'صديق حقيقي']]], ['övmek', [['övdü', 'he praised', 'مدح']], [['yemeği övmek', 'to praise the food', 'مدح الطعام']]]] },
  { h: ['Fate and force', 'قدر وقوة'], w: [['imkân', [['imkânım yok', 'I have no possibility', 'ليس لدي إمكانية']], [['bu imkânı kullanmak', 'to use this opportunity', 'استغلال هذه الإمكانية']]], ['nasip', [['nasip değilmiş', 'it wasn’t meant to be', 'لم يكن من نصيبنا']], [['Kısmet, nasip!', 'It’s all fate!', 'قسمة ونصيب!']]], ['fırlatmak', [['fırlattı', 'he hurled it', 'رماه بقوة']], [['taş fırlatmak', 'to hurl a stone', 'رمي حجر']]], ['sürüklemek', [['sürükledi', 'it dragged', 'جرّ']], [['bavulu sürüklemek', 'to drag the suitcase', 'جر الحقيبة']]]] }
],
extra: [['Kaçta olacakmış?', 'What time will it be, did they say?', 'في أي ساعة قالوا إنه سيكون؟'], ['hava durumuna göre', 'according to the forecast', 'حسب النشرة الجوية'], ['haber getirmek', 'to bring news', 'يأتي بخبر'], ['şart koşmak', 'to set a condition', 'يضع شرطًا'], ['efsane', 'legend', 'أسطورة'], ['kaybolmak', 'to disappear', 'يختفي'], ['iptal olmak', 'to be cancelled', 'يُلغى'], ['asla', 'never', 'أبدًا']],
guided: [
  ['match', [['gelecek', 'he will come · سيأتي'], ['gelecekmiş', 'he will come, I hear · سمعت أنه سيأتي'], ['gelecekti', 'he was going to come · كان سيأتي'], ['geliyormuş', 'he is on his way, I hear · سمعت أنه قادم'], ['gelirmiş', 'he used to come, they say · يقال إنه كان يأتي']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['fill', 'Yarın elektrikler kesilecek___. (öyle dediler)', 'miş', 'they say', 'kesilecek-miş.', 'kesilecek-miş.', { stem: 'kesilecek', skill: 'form', hint: ['The last vowel is e.', 'آخر حركة هي e.'] }],
  ['mc', 'Doktorun sekreteri aradı: Randevum yarına ___.', ['kalacakmış', 'kalacaktı', 'kalırdı'], 0, 'You pass on her words.', 'تنقل كلامها.', { skill: 'three', hint: ['It is still to come, and you were told.', 'لم يحدث بعد، وقيل لك.'], see: ['Konser iptal olacakmış.', 'I hear the concert will be cancelled.', 'سمعت أن الحفل سيُلغى.'], no: { 'kalacaktı': ['That says the plan is off.', 'هذه تقول إن الخطة أُلغيت.'], 'kalırdı': ['That is a habit.', 'هذه عادة.'] } }],
  ['order', 'Yeni müdür herkese zam yapacakmış.', 'The new manager is going to give everyone a rise, they say.', 'يقال إن المدير الجديد سيزيد رواتب الجميع.', { hint: ['The good news comes last: the verb.', 'الخبر السار في الآخر: الفعل.'] }],
  ['fill', 'Onlar da bizimle gelecekler___.', 'miş', 'they say', 'gelecekler-miş.', 'gelecekler-miş.', { stem: 'gelecekler', skill: 'form', hint: ['-ler first, then -miş.', '‎-ler أولًا ثم ‎-miş.'] }],
  ['mc', 'Kardeşin senin adına söz verdi: “Köpeği o gezdirir.” Sen: “Ben mi ___?”', ['gezdirecekmişim', 'gezdirecekmiş', 'gezdirirdim'], 0, 'A protest about yourself.', 'اعتراض يخصك.', { skill: 'three', hint: ['Me? With ben at the end.', 'أنا؟ مع ben في الآخر.'], no: { 'gezdirecekmiş': ['The person ben is missing.', 'ينقص الشخص ben.'], 'gezdirirdim': ['That is a habit.', 'هذه عادة.'] } }],
  ['fill', 'Dedem bu yıl hacca gitme___.', 'yecekmiş', 'won’t, they say', 'gitme-y-ecek-miş.', 'gitme-y-ecek-miş.', { stem: 'gitme', skill: 'form', hint: ['no + future + they say', 'نفي + مستقبل + يقال'] }],
  ['mc', 'Masal: Kral altınları köylülere ___, ama veziri onu kandırmış.', ['dağıtacakmış', 'dağıtacaktım', 'dağıtıyor'], 0, 'A plan inside the tale.', 'خطة داخل الحكاية.', { skill: 'tale', hint: ['Look at the second verb: kandırmış.', 'انظر إلى الفعل الثاني: ‏kandırmış.'], no: { 'dağıtacaktım': ['You are not the king.', 'لست الملك.'], 'dağıtıyor': ['A tale is not now.', 'الحكاية ليست الآن.'] } }]
],
practice: [
  ['do', 'Pass on the plan', 'انقل الخطة', '“Yarın Ankara’ya gideceğim.” (Ali)', 'Ali yarın Ankara’ya gidecekmiş.|Yarın Ankara’ya gidecekmiş.', 'gidecek-miş.', '‏gidecek-miş.', { skill: 'form' }],
  ['do', 'Pass it on', 'انقل الخبر', '“Bu yaz tatile çıkmayacağız.” (komşular)', 'Komşular bu yaz tatile çıkmayacakmış.|Komşular bu yaz tatile çıkmayacaklarmış.|Bu yaz tatile çıkmayacaklarmış.', 'çıkmayacak(lar)-mış.', '‏çıkmayacak(lar)-mış.', { skill: 'form' }],
  ['do', 'Protest: me?', 'اعترض: أنا؟', '“Bulaşıkları sen yıkayacaksın.”', 'Ben mi yıkayacakmışım?|Bulaşıkları ben mi yıkayacakmışım?', 'Ben mi … -mışım?', '‏Ben mi … -mışım?', { skill: 'three' }],
  ['fill', 'Hava durumuna göre hafta sonu güneş aç___.', 'acakmış', 'will, they say', 'aç-acak-mış.', 'aç-acak-mış.', { stem: 'aç', skill: 'form' }],
  ['fill', 'Uçak kaçta kalkacak___?', 'mış', 'did they say', 'kalkacak-mış.', 'kalkacak-mış.', { stem: 'kalkacak', skill: 'form' }],
  ['tr', 'They say it will snow tomorrow.', 'يقال إن الثلج سيتساقط غدًا.', 'Yarın kar yağacakmış.', { skill: 'three' }],
  ['tr', 'My aunt isn’t coming this summer, it seems. (teyze)', 'يبدو أن خالتي لن تأتي هذا الصيف.', 'Teyzem bu yaz gelmeyecekmiş.|Bu yaz teyzem gelmeyecekmiş.', { skill: 'form' }],
  ['tr', 'What time is the meeting supposed to start?', 'في أي ساعة يُفترض أن يبدأ الاجتماع؟', 'Toplantı kaçta başlayacakmış?|Toplantı saat kaçta başlayacakmış?|Toplantı ne zaman başlayacakmış?', { skill: 'form' }],
  ['fix', 'Annem söyledi, yarın misafir gelecekti. (they are coming)', 'Annem söyledi, yarın misafir gelecekmiş.', 'gelecekti: the plan is off.', '‏gelecekti: الخطة أُلغيت.', { skill: 'three' }],
  ['fix', 'Toplantı kaçta başlayacak mıymış?', 'Toplantı kaçta başlayacakmış?', 'With kaçta there is no mI.', 'مع kaçta لا توجد mI.', { skill: 'form' }],
  ['build', 'Can / yeni ev / al- / biz / de / çağır- (duydum, plan)', 'Can yeni ev alacakmış, bizi de çağıracakmış.|Can yeni bir ev alacakmış, bizi de çağıracakmış.|Can yeni ev alacakmış; bizi de çağıracakmış.', 'Pass on Can’s two plans.', 'انقل خطتي جان.', { skill: 'form' }]
],
dictation: [['Yarın kar yağacakmış.', 'They say it will snow tomorrow.', 'يقال إن الثلج سيتساقط غدًا.'], ['Ben mi yapacakmışım?', 'Me? I’m supposed to do it?', 'أنا؟ أنا من سيفعل ذلك؟'], ['Taşınacaklarmış.', 'They’re going to move, I hear.', 'سمعت أنهم سينتقلون.']],
readMore: [
  ['mc', 'What does the thorn between the roses stand for?', [['the lie', 'الكذبة'], ['the sultan’s palace', 'قصر السلطان'], ['the water', 'الماء']], 0, '“O diken, yalan söyleyen kadınmış.”', '«O diken, yalan söyleyen kadınmış.»', { plain: true, pr: 'إلامَ يرمز الشوك بين الوردتين؟', ask: ['A picture and its meaning', 'صورة ومعناها'] }],
  ['mc', '“Ferhat duymasın.” What does the old man think of the lift?', [['It makes Ferhat’s effort look small', 'يصغّر جهد فرهاد'], ['It is too expensive', 'غالٍ جدًا'], ['It is dangerous', 'خطير']], 0, 'He cut a mountain; they are afraid of getting tired.', 'شق جبلًا وهم يخافون التعب.', { plain: true, pr: '\u200e“Ferhat duymasın.”\u200e ما رأي العجوز في المصعد؟', ask: ['Irony', 'السخرية'] }]
],
summary: { task: ['Close the text. Retell the legend in six sentences, only with -mIş forms. Then one sentence about today without them.', 'أغلق النص. أعد رواية الأسطورة في ست جمل بصيغ ‎-mIş فقط، ثم جملة عن اليوم دونها.'], model: 'Ferhat bir nakkaşmış ve Şirin’e âşık olmuş. Sultan bir şart koşmuş: Ferhat dağı delecek, suyu şehre getirecekmiş. Ferhat yıllarca kazmış. Su şehre ulaşacakmış, ama yaşlı bir kadın ona yalan söylemiş. Ferhat balyozunu göğe fırlatmış ve ölmüş. Şirin de onun yanına gitmiş. Bugün o kanalın yanında Yaşar Usta çay satıyor.' },
mission: { title: ['News from home', 'أخبار من البيت'], task: ['Call to mind your last call with your family or a friend. Pass on three plans to somebody who doesn’t know them. Aloud first, then in writing.', 'تذكّر آخر مكالمة مع عائلتك أو صديق. انقل ثلاث خطط إلى من لا يعرفها. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['Who called', 'مَن اتصل'], ['Two plans: -(y)AcAkmIş', 'خطتان: ‎-(y)AcAkmIş'], ['Something that won’t happen: -mAyAcAkmIş', 'شيء لن يحدث: ‎-mAyAcAkmIş'], ['A plan for you: … -mIşIm', 'خطة لك: ‏… -mIşIm'], ['What you think', 'رأيك']],
  model: 'Dün ablam aradı. Önce hava durumunu anlattı, demek ki önemli bir haber vardı. Bu yaz köydeki evi onaracaklarmış. Babam çatıya bizzat çıkacakmış, doktor ne derse desin dinlemeyecekmiş. Annem yeni mutfak istemeyecekmiş, eskisini seviyormuş. Asıl haber en sonda geldi: Kapıları ben boyayacakmışım! “Hangi renge?” diye sordum. “Sen karar verecekmişsin” dedi ablam, “babam öyle söyledi.” Babam bana ilk kez bir renk soruyor. Maviye boyayacağım. O maviyi hiç sevmez, ama itiraz etmeyecekmiş.' },
aloud: ['Yarın kar yağacakmış.', 'Ben mi yapacakmışım?', 'Toplantı kaçta başlayacakmış?', 'Bu yaz gelmeyecekmiş.'],
auto: { min: 65, need: [['end', 3, 'acakmış|ecekmiş|acaklarmış|eceklermiş|acakmışım|ecekmişim|acakmışsın|ecekmişsin|acakmışız|ecekmişiz', '-(y)AcAkmIş three times', '‎-(y)AcAkmIş ثلاث مرات']] },
slips: [
  { who: 'ar', bad: 'Ali dedi ki yarın geliyorum.', good: 'Ali yarın gelecekmiş.', why: ['One ending replaces “he said that he will”.', 'لاحقة واحدة تغني عن «قال إنه سـ…».'] },
  { who: 'en', bad: 'Ali gelecekti. (Ali said he would come, still open)', good: 'Ali gelecekmiş.', why: ['English “would” hides the difference: -tI = off, -mIş = I was told.', '‎-tI = أُلغيت، و ‎-mIş = قيل لي.'] },
  { who: 'all', bad: 'gelecekmişler', good: 'geleceklermiş', why: ['With the future -lAr usually comes before -mIş.', 'مع المستقبل تأتي ‎-lAr عادة قبل ‎-mIş.'] },
  { who: 'all', bad: 'Ben yapacakmışım mı?', good: 'Ben mi yapacakmışım?', why: ['mI stands after the word that surprises you.', 'تأتي mI بعد الكلمة التي تفاجئك.'] }
],
test: [
  ['mc', 'Duydun mu? Bizim sokağa metro ___!', ['yapılacakmış', 'yapılacaktım', 'yapılırdı'], 0, 'News, still to come.', 'خبر لم يحدث بعد.', { skill: 'three' }],
  ['mc', 'Bilet bulamadık. Oysa dün konsere ___.', ['gidecektik', 'gidecekmiş', 'gideriz'], 0, 'Our own plan, and it failed.', 'خطتنا نحن وفشلت.', { skill: 'three' }],
  ['mc', 'Efsaneye göre deniz bir gece çekilecek, altından bir şehir ___.', ['çıkacakmış', 'çıkıyordu', 'çıktı'], 0, 'A forecast inside a legend.', 'توقع داخل أسطورة.', { skill: 'tale' }],
  ['mc', '“Akşam yemeğini de mi ben pişirecekmişim?” It is …', [['a protest', 'اعتراض'], ['an offer', 'عرض'], ['a recipe', 'وصفة']], 0, 'Dinner too? Me?', 'العشاء أيضًا؟ أنا؟', { plain: true, pr: '\u200e“Akşam yemeğini de mi ben pişirecekmişim?”\u200e هي …', skill: 'three' }],
  ['fill', 'Biz de sahneye çıkacak___! (öğretmen söyledi)', 'mışız', 'they say, biz', 'çıkacak-mış-ız.', 'çıkacak-mış-ız.', { stem: 'çıkacak', skill: 'form' }],
  ['fill', 'Sen yarın konuşma yapacak___.', 'mışsın', 'they say, sen', 'yapacak-mış-sın.', 'yapacak-mış-sın.', { stem: 'yapacak', skill: 'form' }],
  ['do', 'Pass on the plan', 'انقل الخطة', '“Saçımı keseceğim.” (Lina)', 'Lina saçını kesecekmiş.', 'saçını kesecek-miş.', '‏saçını kesecek-miş.', { skill: 'form' }],
  ['tr', 'I hear the concert will be cancelled.', 'سمعت أن الحفل سيُلغى.', 'Konser iptal olacakmış.|Konser iptal edilecekmiş.', { skill: 'three' }],
  ['tr', 'They’re going to get married in summer, they say.', 'يقال إنهم سيتزوجون في الصيف.', 'Yazın evleneceklermiş.|Yazın evlenecekmişler.|Onlar yazın evleneceklermiş.', { skill: 'form' }],
  ['fix', 'Gelecekmiyormuş.', 'Gelmeyecekmiş.', 'The “no” comes right after the stem.', 'النفي بعد الجذر مباشرة.', { skill: 'form' }]
],
recall: [['They say it will snow tomorrow.', 'يقال إن الثلج سيتساقط غدًا.', 'Yarın kar yağacakmış.'], ['Me? I’m supposed to do it?', 'أنا؟ أنا من سيفعل ذلك؟', 'Ben mi yapacakmışım?'], ['They’re going to move, I hear.', 'سمعت أنهم سينتقلون.', 'Taşınacaklarmış.'], ['She isn’t coming this summer, it seems.', 'يبدو أنها لن تأتي هذا الصيف.', 'Bu yaz gelmeyecekmiş.'], ['What time is the meeting supposed to start?', 'في أي ساعة يُفترض أن يبدأ الاجتماع؟', 'Toplantı kaçta başlayacakmış?'], ['to stay in contact', 'البقاء على اتصال', 'irtibatta kalmak'], ['a true friend', 'صديق حقيقي', 'hakiki bir dost']],
skills: { form: ['the form', 'الصيغة'], three: ['sure, told, cancelled', 'متأكد، منقول، ملغى'], tale: ['inside a tale', 'داخل الحكاية'] }
});
