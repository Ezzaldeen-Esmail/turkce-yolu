/* A2 · 6B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a2-6b', {
tag: 'a2-abil2', min: 100, sittings: 4,
can: [['Ask for permission', 'أن تطلب الإذن'], ['Solve problems at a hotel or an airport', 'أن تحل مشكلات في فندق أو مطار'], ['Say what might happen', 'أن تقول ما قد يحدث'], ['Say that something might not happen', 'أن تقول إن شيئًا قد لا يحدث']],
warm: [
  ['a2-abil', ['fill', 'Bu bavul çok ağır, taşı___.', 'yamam', 'I can’t', 'taşı-yama-m.', 'taşı-yama-m.', { stem: 'taşı' }]],
  ['a2-rica', ['tr', 'Would you wait a minute? (siz)', 'هل تنتظرون دقيقة؟', 'Bir dakika bekler misiniz?|Bir dakika bekleyebilir misiniz?']],
  ['a2-dir', ['mc', 'Hava çok sisli. Uçak herhâlde geç kalka___.', ['caktır', 'cak mı', 'casın'], 0, 'A guess about later.', 'تخمين عن المستقبل.']]
],
intro: {
  title: 'Bir ricam olabilir mi?', en: 'May I ask you something?', ar: 'هل لي بطلب؟',
  scene: ['Yusuf is at the check-in desk. His plane to Amman leaves in an hour.', 'يوسف عند مكتب تسجيل السفر. طائرته إلى عمّان بعد ساعة.'],
  lines: [
    ['Görevli', 'Pasaportunuzu alabilir miyim?', 'May I have your passport?', 'هل لي بجواز سفرك؟'],
    ['Yusuf', 'Buyurun. Cam kenarında oturabilir miyim?', 'Here you are. Can I sit by the window?', 'تفضلي. هل يمكنني الجلوس بجانب النافذة؟'],
    ['Görevli', 'Tabii. Bu çantayı kabine alamazsınız, çok büyük.', 'Of course. You can’t take this bag into the cabin, it’s too big.', 'طبعًا. لا يمكنك أخذ هذه الحقيبة إلى المقصورة، كبيرة جدًا.'],
    ['Yusuf', 'Peki. Uçak gecikebilir mi? Hava kötü.', 'All right. Might the plane be delayed? The weather is bad.', 'حسنًا. هل قد تتأخر الطائرة؟ الجو سيئ.'],
    ['Görevli', 'Gecikebilir ama belki gecikmeyebilir de. Ekrana bakabilirsiniz.', 'It might, but it might not. You can look at the screen.', 'قد تتأخر وقد لا تتأخر أيضًا. يمكنك النظر إلى الشاشة.'],
    ['Yusuf', 'Teşekkürler. O zaman bir kahve içebilirim!', 'Thanks. Then I can have a coffee!', 'شكرًا. إذن يمكنني شرب قهوة!']
  ],
  notice: [
    ['mc', 'Uçak gecikebilir. The clerk means: …', [['it is possible', 'هذا محتمل'], ['the plane is able to', 'الطائرة قادرة على ذلك'], ['it is allowed', 'هذا مسموح']], 0, 'The same form as “can”, now for “might”.', 'نفس صيغة «يستطيع» وهنا بمعنى «قد».', { plain: true, pr: '‏Uçak gecikebilir.‎ تقصد الموظفة: …', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Yusuf kabine neyi alamıyor?', ['Büyük çantasını', 'Pasaportunu', 'Kahvesini'], 0, '“Bu çantayı kabine alamazsınız.”', '«Bu çantayı kabine alamazsınız.»']
  ]
},
rules: [
  { h: ['May I …? -(y)Abilir miyim?', 'هل يمكنني …؟ ‎-(y)Abilir miyim?'],
    p: [['Permission is a question about “I”: Girebilir miyim? May I come in? Fotoğraf çekebilir miyim? For “we”: Oturabilir miyiz?', 'الإذن سؤال عن «أنا»: ‏Girebilir miyim?‎ هل يمكنني الدخول؟ ‏Fotoğraf çekebilir miyim?‎ ومع «نحن»: ‏Oturabilir miyiz?'], ['Answers: Tabii, buyurun. Or: Maalesef, burada çekemezsiniz, you may not take photos here.', 'الأجوبة: ‏Tabii, buyurun.‎ أو: ‏Maalesef, burada çekemezsiniz‎ لا يمكنكم التصوير هنا.']],
    check: [['mc', 'You stand at an open office door: ___', ['Girebilir miyim?', 'Girebilir misiniz?', 'Gireyim.'], 0, 'You ask about yourself.', 'تسأل عن نفسك.', { pr: 'تقف عند باب مكتب مفتوح: ___', skill: 'perm', no: { 'Girebilir misiniz?': ['Then the other person has to come in.', 'عندها على الشخص الآخر أن يدخل.'], 'Gireyim.': ['Without a question it sounds decided.', 'بلا سؤال تبدو قرارًا.'] } }]] },
  { h: ['Could you …? A more formal request', 'هل يمكنكم …؟ طلب أكثر رسمية'],
    p: [['Three steps: Bakar mısın? (friend), Bakar mısınız? (polite), Bakabilir misiniz? (very polite: hotel, office). Before it: Affedersiniz. After it: lütfen, acaba.', 'ثلاث درجات: ‏Bakar mısın?‎ (صديق)، ‏Bakar mısınız?‎ (مهذب)، ‏Bakabilir misiniz?‎ (مهذب جدًا: فندق أو دائرة). قبله: ‏Affedersiniz.‎ وبعده: ‏lütfen, acaba.']],
    check: [['mc', 'You phone the hotel desk: Bir havlu daha ___?', ['gönderebilir misiniz', 'gönderebilir miyim', 'gönder'], 0, 'You ask them to do it.', 'تطلب منهم أن يفعلوا.', { pr: 'تتصل باستقبال الفندق: ‏Bir havlu daha ___?', skill: 'req', no: { 'gönderebilir miyim': ['Then you would send it yourself.', 'عندها ترسلها أنت.'], 'gönder': ['An order, to a stranger.', 'أمر لشخص غريب.'] } }]] },
  { h: ['It might: yağabilir', 'قد يحدث: ‏yağabilir'],
    p: [['-(y)Abilir also says that something is possible: Yağmur yağabilir, it might rain. Geç kalabilirim, I may be late. Dikkat et, düşebilirsin! You might fall.', '‎-(y)Abilir تعني أيضًا أن الشيء محتمل: ‏Yağmur yağabilir‎ قد تمطر. ‏Geç kalabilirim‎ قد أتأخر. ‏Dikkat et, düşebilirsin!‎ قد تقع.']],
    check: [['suf', 'Bulutlara bak! Kar yağ___.', 'abilir', ['abilir', 'ebilir', 'amaz', 'yabilir'], 'yağ: a. It is possible.', 'yağ: حركة a. ممكن.', { stem: 'yağ', skill: 'might', no: { 'amaz': ['That says it is impossible.', 'هذه تعني أنه مستحيل.'] } }]] },
  { h: ['Two kinds of “not”', 'نوعان من النفي'],
    p: [['gelemem: I can’t come, it is impossible. gelmeyebilirim: I might not come, perhaps yes, perhaps no. In the second one “not” (-me-) stands before “can”.', '‏gelemem: لا أستطيع المجيء، مستحيل. ‏gelmeyebilirim: قد لا آتي، ربما نعم وربما لا. في الثانية يأتي النفي (‎-me-) قبل «يستطيع».']],
    pair: [['Gelemem.', 'I can’t come.', 'لا أستطيع المجيء.'], ['Gelmeyebilirim.', 'I might not come.', 'قد لا آتي.']],
    parts: [[[['gel', 's', 'come', 'يأتي'], ['me', 'x', 'not', 'لا'], ['yebil', 't', 'might', 'قد'], ['ir', 't', 'in general', 'عمومًا'], ['im', 'e', 'I', 'أنا']], 'I might not come', 'قد لا آتي']],
    check: [['mc', 'You are not sure about Saturday, maybe not: Cumartesi ___.', ['gelmeyebilirim', 'gelemem', 'gelebilirim'], 0, 'Perhaps not.', 'ربما لا.', { pr: 'لست متأكدًا من السبت، ربما لا: ‏Cumartesi ___.', skill: 'might', no: { 'gelemem': ['That is a clear no.', 'هذا رفض واضح.'], 'gelebilirim': ['That is “maybe yes”.', 'هذه «ربما نعم».'] } }]] },
  { h: ['Friendly advice', 'نصيحة ودّية'],
    p: [['To a tourist: Metroya binebilirsiniz, you could take the metro. Kaleyi gezebilirsiniz. It is softer than an order: you give an idea, and the other person decides.', 'لسائح: ‏Metroya binebilirsiniz‎ يمكنكم ركوب المترو. ‏Kaleyi gezebilirsiniz.‎ ألطف من الأمر: أنت تعطي فكرة والآخر يقرر.']],
    check: [['mc', 'A tourist asks what to see. You suggest: Müzeyi ___.', ['gezebilirsiniz', 'gezemezsiniz', 'gezebilir miyim'], 0, 'An idea for siz.', 'فكرة لـ siz.', { pr: 'يسأل سائح ماذا يزور فتقترح: ‏Müzeyi ___.', skill: 'perm', no: { 'gezemezsiniz': ['That forbids it.', 'هذه تمنعه.'], 'gezebilir miyim': ['That asks for your own permission.', 'هذه تطلب إذنًا لنفسك.'] } }]] }
],
graded: [
  { h: ['1. It might, you may', '1. قد يحدث، يمكنك'], ex: [['Akşam geç kalabilirim.', 'I may be late this evening.', 'قد أتأخر مساءً.'], ['Buraya oturabilirsiniz.', 'You can sit here.', 'يمكنكم الجلوس هنا.'], ['Fiyatlar değişebilir.', 'Prices may change.', 'قد تتغير الأسعار.']] },
  { h: ['2. Not allowed, might not', '2. غير مسموح، قد لا'], ex: [['Burada sigara içemezsiniz.', 'You may not smoke here.', 'لا يمكنكم التدخين هنا.'], ['Emre bugün gelmeyebilir, hastaydı.', 'Emre might not come today, he was ill.', 'قد لا يأتي إمره اليوم، كان مريضًا.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Telefonunuzu kullanabilir miyim?', 'May I use your phone?', 'هل يمكنني استخدام هاتفكم؟'], ['Bize yardım edebilir misiniz?', 'Could you help us?', 'هل يمكنكم مساعدتنا؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Affedersiniz, klima çalışmıyor. Bakabilir misiniz?', 'Excuse me, the air conditioning isn’t working. Could you have a look?', 'عفوًا، المكيف لا يعمل. هل يمكنكم النظر فيه؟'], ['— Tamirci yarın gelebilir. Odanızı değiştirebiliriz.', 'The repairman can come tomorrow. We can change your room.', 'يمكن للفني أن يأتي غدًا. يمكننا تغيير غرفتكم.'], ['— Yeni oda sessiz mi?', 'Is the new room quiet?', 'هل الغرفة الجديدة هادئة؟'], ['— Evet, bahçeye bakıyor.', 'Yes, it looks onto the garden.', 'نعم، تطل على الحديقة.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Trafik kötü olabilir, bu yüzden erken çıkalım.', 'The traffic may be bad, so let’s leave early.', 'قد يكون الازدحام سيئًا لذلك لنخرج مبكرًا.'], ['Müzeyi öğleden sonra gezebilirsiniz ama içeride fotoğraf çekemezsiniz.', 'You can visit the museum in the afternoon, but you may not take photos inside.', 'يمكنكم زيارة المتحف بعد الظهر لكن لا يمكنكم التصوير في الداخل.']] }
],
later: ['İsterseniz odanızı değiştirebiliriz. (If you like, we can change your room.) isterseniz and mümkünse (if possible) are ready-made polite words. The ending -sA comes in B1.', '‏İsterseniz odanızı değiştirebiliriz.‎ (إن شئتم يمكننا تغيير غرفتكم.) ‏isterseniz و mümkünse (إن أمكن) كلمات مهذبة جاهزة. واللاحقة ‎-sA تأتي في B1.', [['ister', 's', 'want', 'يريد'], ['se', 't', 'if', 'إذا'], ['niz', 'e', 'you', 'أنتم']]],
coreNote: ['Airport, bank, hotel: learn the word with its place.', 'مطار وبنك وفندق: احفظ الكلمة مع مكانها.'],
core: [
  { h: ['At the airport and hotel', 'في المطار والفندق'], w: [['bagaj', [['bagajım', 'my luggage', 'أمتعتي']], [['bagaj vermek', 'to check in luggage', 'تسليم الأمتعة']]], ['çıkış', [['çıkışta', 'at the exit', 'عند المخرج']], [['çıkış yapmak', 'to check out', 'تسجيل المغادرة']]], ['sınır', [['sınırda', 'at the border', 'على الحدود']], [['sınırı geçmek', 'to cross the border', 'عبور الحدود']]], ['rahat', [['rahatım', 'I’m comfortable', 'أنا مرتاح']], [['rahat bir yatak', 'a comfortable bed', 'سرير مريح']]], ['kaybolmak', [['kaybolduk', 'we got lost', 'تهنا']], [['şehirde kaybolmak', 'to get lost in the city', 'التيه في المدينة']]]] },
  { h: ['Money and permission', 'المال والإذن'], w: [['nakit', [['nakitim yok', 'I have no cash', 'ليس معي نقد']], [['nakit ödemek', 'to pay cash', 'الدفع نقدًا']]], ['para bozdurmak', [['para bozdurabilir miyim?', 'can I change money?', 'هل يمكنني صرف المال؟']], [['bankada para bozdurmak', 'to change money at a bank', 'صرف المال في البنك']]], ['izin', [['iznim var', 'I have permission', 'لدي إذن']], [['izin istemek', 'to ask for permission', 'طلب الإذن']]], ['borç vermek', [['borç verir misin?', 'will you lend me money?', 'هل تقرضني؟']], [['arkadaşına borç vermek', 'to lend a friend money', 'إقراض صديق']]]] },
  { h: ['Attitude', 'المواقف'], w: [['güvenmek', [['sana güveniyorum', 'I trust you', 'أثق بك']], [['birine güvenmek', 'to trust someone', 'الثقة بشخص']]], ['denemek', [['deneyebilir miyim?', 'may I try it on?', 'هل يمكنني تجربته؟']], [['yeni bir şey denemek', 'to try something new', 'تجربة شيء جديد']]], ['çekinmek', [['çekinme!', 'don’t be shy!', 'لا تخجل!']], [['hiç çekinmemek', 'not to be shy at all', 'عدم التردد أبدًا']]], ['dikkat etmek', [['dikkat edin', 'be careful', 'انتبهوا']], [['trafiğe dikkat etmek', 'to watch the traffic', 'الانتباه للمرور']]]] }
],
extra: [['havlu', 'towel', 'منشفة'], ['klima', 'air conditioning', 'مكيف'], ['gecikmek', 'to be delayed', 'يتأخر'], ['yasak', 'forbidden', 'ممنوع'], ['acaba', 'I wonder; please', 'يا ترى'], ['belki', 'maybe', 'ربما'], ['resepsiyon', 'reception', 'الاستقبال'], ['oda değiştirmek', 'to change rooms', 'تغيير الغرفة']],
sets: [
  { h: ['Travel, money, offices', 'السفر والمال والدوائر'], from: 'bagaj', to: 'refah', tip: ['Learn the first ten now; the rest are useful in offices and the news.', 'تعلّم العشر الأولى الآن، والباقي مفيد في الدوائر والأخبار.'] },
  { h: ['Actions', 'أفعال'], from: 'bilgi vermek', to: 'zannetmek', tip: ['For the second sitting. Many are noun + vermek: bilgi, borç, burs, destek, hüküm.', 'للجلسة الثانية. كثير منها اسم + vermek: ‏bilgi, borç, burs, destek, hüküm.'] }
],
guided: [
  ['match', [['Girebilir miyim?', 'may I come in? · هل يمكنني الدخول؟'], ['Bakabilir misiniz?', 'could you look? · هل يمكنكم النظر؟'], ['Yağabilir.', 'it might rain · قد تمطر'], ['Giremezsiniz.', 'you may not enter · لا يمكنكم الدخول'], ['Gelmeyebilir.', 'he might not come · قد لا يأتي']], 'Match the sentence with its use.', 'صل الجملة باستعمالها.'],
  ['mc', 'In a shop: Bu ceketi ___?', ['deneyebilir miyim', 'deneyebilir misiniz', 'dene'], 0, 'You want to try it on.', 'أنت تريد تجربتها.', { pr: 'في محل: ‏Bu ceketi ___?', skill: 'perm', hint: ['Who will wear it: you or the seller?', 'من سيلبسها: أنت أم البائع؟'], see: ['Girebilir miyim?', 'May I come in?', 'هل يمكنني الدخول؟'], no: { 'deneyebilir misiniz': ['Then the seller has to put it on!', 'عندها على البائع أن يلبسها!'], 'dene': ['An order to a friend.', 'أمر لصديق.'] } }],
  ['suf', 'Dikkat et, merdivenden düş___!', 'ebilirsin', ['ebilirsin', 'abilirsin', 'emezsin', 'yebilirsin'], 'düş: ü. A danger.', 'düş: حركة ü. خطر.', { stem: 'düş', skill: 'might', hint: ['You warn of what might happen.', 'تحذّر مما قد يحدث.'], no: { 'emezsin': ['Then there is no danger.', 'عندها لا خطر.'] } }],
  ['fill', 'Müzede yemek yi___siniz, yasak.', 'yemez', 'may not', 'yi-yemez-siniz.', 'yi-yemez-siniz.', { skill: 'perm', hint: ['yasak: it is forbidden.', '‏yasak: ممنوع.'] }],
  ['order', 'Bizi havaalanından alabilir misiniz?', 'Could you pick us up from the airport?', 'هل يمكنكم أخذنا من المطار؟', { hint: ['Whom, from where, verb, question.', 'من، من أين، الفعل، ثم السؤال.'] }],
  ['mc', 'Emin değilim. Yarın hava güzel ___.', ['olmayabilir', 'olamaz', 'olmuyor'], 0, 'Not sure: might not.', 'لست متأكدًا: قد لا.', { skill: 'might', hint: ['You are not sure.', 'أنت غير متأكد.'], no: { 'olamaz': ['That says it is impossible.', 'هذه تعني أنه مستحيل.'], 'olmuyor': ['That is about now.', 'هذه عن الآن.'] } }],
  ['fill', 'Hesabı alabilir mi___? (biz)', 'yiz', 'may we …?', 'mi + y + iz.', 'mi + y + iz.', { skill: 'perm', hint: ['“May we …?”', '«هل يمكننا …؟»'] }],
  ['mc', 'Uçağımız on birde iniyor, geç ___.', ['gelebiliriz', 'gelemeyiz', 'gelebilir miyiz'], 0, 'You warn the hotel: we may come late.', 'تنبّه الفندق: قد نصل متأخرين.', { skill: 'might', hint: ['Eleven at night: what might happen?', 'الحادية عشرة ليلًا: ماذا قد يحدث؟'], no: { 'gelemeyiz': ['Then you are not coming at all.', 'عندها لن تأتوا أبدًا.'], 'gelebilir miyiz': ['That asks for permission.', 'هذه تطلب إذنًا.'] } }]
],
practice: [
  ['do', 'Ask for permission (ben)', 'اطلب الإذن', 'Pencereyi açmak istiyorum.', 'Pencereyi açabilir miyim?', 'aç + abilir miyim?', 'aç + abilir miyim?', { skill: 'perm' }],
  ['do', 'Make it very polite (siz)', 'اجعلها مهذبة جدًا (siz)', 'Bana bilgi ver!', 'Bana bilgi verebilir misiniz?|Bana bilgi verebilir misiniz lütfen?', 'ver + ebilir misiniz?', 'ver + ebilir misiniz?', { skill: 'req' }],
  ['do', 'Say that it might not happen', 'قل إنه قد لا يحدث', 'Otobüs gelecek.', 'Otobüs gelmeyebilir.', 'gel-me-yebilir.', 'gel-me-yebilir.', { skill: 'might' }],
  ['fill', 'Trafik var, on dakika geç kal___. (ben)', 'abilirim', 'I may', 'kal: a.', 'kal: حركة a.', { stem: 'kal', skill: 'might' }],
  ['fill', 'Affedersiniz, buraya otur___ miyim?', 'abilir', 'may I', 'otur: u, so a.', 'otur: حركة u إذن a.', { stem: 'otur', skill: 'perm' }],
  ['tr', 'May I use your phone? (siz)', 'هل يمكنني استخدام هاتفكم؟', 'Telefonunuzu kullanabilir miyim?', { skill: 'perm' }],
  ['tr', 'Could you speak more slowly? (siz)', 'هل يمكنكم التكلم أبطأ؟', 'Daha yavaş konuşabilir misiniz?|Biraz daha yavaş konuşabilir misiniz?', { skill: 'req' }],
  ['tr', 'It might rain tomorrow.', 'قد تمطر غدًا.', 'Yarın yağmur yağabilir.', { skill: 'might' }],
  ['fix', 'Burada fotoğraf çekebilmezsiniz.', 'Burada fotoğraf çekemezsiniz.', 'No bil when it is forbidden.', 'لا bil عند المنع.', { skill: 'perm' }],
  ['fix', 'Fotoğrafımızı çekebilir miyiz? (you ask a stranger to do it)', 'Fotoğrafımızı çekebilir misiniz?', 'The stranger does it: misiniz.', 'الغريب هو الذي يصوّر: ‏misiniz.', { skill: 'req' }],
  ['build', 'biz / kahvaltı / oda / yap- (izin)', 'Kahvaltıyı odada yapabilir miyiz?|Biz kahvaltıyı odada yapabilir miyiz?|Odada kahvaltı yapabilir miyiz?', 'Ask permission to have breakfast in the room.', 'اطلب الإذن بتناول الفطور في الغرفة.', { skill: 'perm' }]
],
dictation: [['Girebilir miyim?', 'May I come in?', 'هل يمكنني الدخول؟'], ['Bize yardım edebilir misiniz?', 'Could you help us?', 'هل يمكنكم مساعدتنا؟'], ['Akşam geç kalabilirim.', 'I may be late this evening.', 'قد أتأخر مساءً.']],
readMore: [
  ['mc', 'Why was the hotel secretive about the music?', [['It was a surprise for them', 'كانت مفاجأة لهما'], ['The staff were asleep', 'كان الموظفون نائمين'], ['It came from the street', 'جاءت من الشارع']], 0, 'Forty years married: a cake, three musicians.', 'أربعون سنة زواج: كعكة وثلاثة موسيقيين.', { plain: true, pr: 'لماذا لم يوضح الفندق أمر الموسيقى أولًا؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', '“Açabilirsiniz ama sivrisinek girebilir!” The first -ebilir and the second mean …', [['you may / it might', 'يمكنكم / قد يحدث'], ['it might / you may', 'قد يحدث / يمكنكم'], ['the same thing', 'الشيء نفسه']], 0, 'Permission first, then a danger.', 'إذن أولًا ثم خطر محتمل.', { plain: true, pr: '\u200e“Açabilirsiniz ama sivrisinek girebilir!”\u200e الأولى والثانية تعنيان …', ask: ['Notice the form', 'لاحظ الصيغة'] }]
],
summary: { task: ['Close the text. What were the three calls about? One sentence each.', 'أغلق النص. عمَّ كانت المكالمات الثلاث؟ جملة لكل واحدة.'], model: 'Birinci telefonda bir havlu istediler. İkincide “Klima çalışmıyor” dediler. Üçüncüde yüksek müzik yüzünden uyuyamadılar, ama müzik otelin hediyesiydi.' },
mission: { title: ['Something is wrong with the room', 'مشكلة في الغرفة'], task: ['You have just arrived at a hotel. Make the call to reception aloud, then write the e-mail you sent before the trip.', 'وصلت للتو إلى فندق. قم بالمكالمة مع الاستقبال بصوت عالٍ ثم اكتب الرسالة التي أرسلتها قبل السفر.'],
  steps: [['Greet, and give your room number', 'سلّم واذكر رقم غرفتك'], ['Say what is wrong', 'قل ما المشكلة'], ['A very polite request', 'طلب مهذب جدًا'], ['Ask permission for something', 'اطلب الإذن بشيء'], ['Say what might change', 'قل ما قد يتغير']],
  model: 'İyi günler. 12–15 Mayıs için iki kişilik bir oda ayırabilir misiniz? Sessiz bir oda istiyoruz. Trenimiz geç geliyor, gece on birde orada olabiliriz. O saatte giriş yapabilir miyiz? Küçük bir kedimiz var, onu da getirebilir miyiz? Planımız değişebilir, bir gün daha kalabiliriz. Bize telefon numaranızı gönderebilir misiniz? Teşekkürler, iyi çalışmalar.' },
aloud: ['Girebilir miyim?', 'Bize yardım edebilir misiniz?', 'Yarın yağmur yağabilir.', 'Burada fotoğraf çekemezsiniz.'],
auto: { min: 45, need: [['any', 1, 'miyim|miyiz', 'may I, may we', 'هل يمكنني'], ['any', 1, 'misiniz', 'could you', 'هل يمكنكم'], ['end', 1, 'abiliriz|ebiliriz|abilir|ebilir|yabilir|yebilir|abilirim|ebilirim|meyebilir|mayabilir', 'might', 'قد']] },
slips: [
  { who: 'ar', bad: 'Mümkün girmek?', good: 'Girebilir miyim?', why: ['“Mumkin adkhul?” is understood, but this is what people say.', '«ممكن أدخل؟» تُفهم حرفيًا، لكن هذا ما يقوله الناس.'] },
  { who: 'en', bad: 'Ben gelemem. (you mean: I might not)', good: 'Gelmeyebilirim.', why: ['gelemem is a clear “I can’t”.', '‏gelemem تعني بوضوح «لا أستطيع».'] },
  { who: 'all', bad: 'Bir su alabilir misiniz? (you want water)', good: 'Bir su alabilir miyim?', why: ['Who gets the water? You: miyim.', 'من يأخذ الماء؟ أنت: ‏miyim.'] },
  { who: 'all', bad: 'yağamayabilir', good: 'yağmayabilir', why: ['-ma-, then -yabil.', '‎-ma- ثم ‎-yabil.'] }
],
test: [
  ['mc', 'At the doctor’s, your friend wants to stay with you: O da ___?', ['girebilir mi', 'girebilir miyim', 'girebilir misiniz'], 0, 'About “him”: mi.', 'عن «هو»: ‏mi.', { pr: 'عند الطبيب، يريد صديقك أن يبقى معك: ‏O da ___?', skill: 'perm' }],
  ['mc', 'Bagajımı burada ___? — Tabii, saat altıya kadar.', ['bırakabilir miyim', 'bırakabilir misiniz', 'bırakamaz mı'], 0, 'You leave it.', 'أنت تتركها.', { skill: 'perm' }],
  ['suf', 'Acele edin, treni kaçır___!', 'abiliriz', ['abiliriz', 'ebiliriz', 'amayız', 'yabiliriz'], 'kaçır: ı, so a. A danger.', 'kaçır: حركة ı إذن a. خطر.', { stem: 'kaçır', skill: 'might', no: { 'amayız': ['Then there is no hurry.', 'عندها لا داعي للعجلة.'] } }],
  ['fill', 'Belki bu akşam dışarı çık___yabilirim, yorgunum.', 'ma', 'might not', 'çık-ma-yabilirim.', 'çık-ma-yabilirim.', { stem: 'çık', skill: 'might' }],
  ['do', 'Make it very polite (siz)', 'اجعلها مهذبة جدًا (siz)', 'Kapıyı kapat!', 'Kapıyı kapatabilir misiniz?|Kapıyı kapatabilir misiniz lütfen?', 'kapat + abilir misiniz?', 'kapat + abilir misiniz?', { skill: 'req' }],
  ['do', 'Say that it is not allowed (siz)', 'قل إنه غير مسموح (siz)', 'Buraya park ediyorsunuz.', 'Buraya park edemezsiniz.', 'ed-emez-siniz.', 'ed-emez-siniz.', { skill: 'perm' }],
  ['tr', 'He might not come today.', 'قد لا يأتي اليوم.', 'Bugün gelmeyebilir.|O bugün gelmeyebilir.', { skill: 'might' }],
  ['tr', 'Could you write it down? (siz)', 'هل يمكنكم كتابته؟', 'Yazabilir misiniz?|Bunu yazabilir misiniz?|Onu yazabilir misiniz?', { skill: 'req' }],
  ['fix', 'Bir kahve alabilir misiniz? (you want one)', 'Bir kahve alabilir miyim?', 'You get it: miyim.', 'أنت تأخذها: ‏miyim.', { skill: 'perm' }],
  ['fix', 'Dikkat, bardak kırılamaz! (it might break)', 'Dikkat, bardak kırılabilir!', 'A danger: -abilir.', 'خطر: ‎-abilir.', { skill: 'might' }]
],
recall: [['May I come in?', 'هل يمكنني الدخول؟', 'Girebilir miyim?'], ['Could you help me? (siz)', 'هل يمكنكم مساعدتي؟', 'Bana yardım edebilir misiniz?'], ['It might rain.', 'قد تمطر.', 'Yağmur yağabilir.'], ['I might not come.', 'قد لا آتي.', 'Gelmeyebilirim.'], ['You may not take photos here. (siz)', 'لا يمكنكم التصوير هنا.', 'Burada fotoğraf çekemezsiniz.'], ['May I try it on?', 'هل يمكنني تجربته؟', 'Deneyebilir miyim?'], ['I may be late.', 'قد أتأخر.', 'Geç kalabilirim.']],
skills: { perm: ['permission', 'الإذن'], req: ['very polite requests', 'الطلب المهذب جدًا'], might: ['might, might not', 'قد، قد لا'] }
});
