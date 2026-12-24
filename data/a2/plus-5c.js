/* A2 · 5C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a2-5c', {
tag: 'a2-dir', min: 95, sittings: 3,
can: [['Make a confident guess: he must be asleep', 'أن تخمّن بثقة: لا بد أنه نائم'], ['Read definitions and facts', 'أن تقرأ التعريفات والحقائق'], ['Summarise a book or a film', 'أن تلخص كتابًا أو فيلمًا'], ['Calm someone who is worried', 'أن تطمئن شخصًا قلقًا']],
warm: [
  ['a2-ar', ['mc', 'Romanın kahramanı evden ___.', ['ayrılır', 'ayrılar', 'ayrılr'], 0, 'Three syllables: -ır.', 'ثلاثة مقاطع: ‎-ır.']],
  ['a2-mis', ['fill', 'Emre telefonunu evde unut___. (duydum)', 'muş', 'I heard', 'unut: u.', 'unut: حركة u.', { stem: 'unut' }]],
  ['a2-rica', ['tr', 'Would you tell me? (sen)', 'هل تحكي لي؟', 'Bana anlatır mısın?|Bana söyler misin?|Anlatır mısın?']]
],
intro: {
  title: 'Trafikte kalmıştır', en: 'He must be stuck in traffic', ar: 'لا بد أنه عالق في الازدحام',
  scene: ['Half past eight. Dinner is ready, and Yusuf has not come. Selin looks out of the window.', 'الثامنة والنصف. العشاء جاهز ولم يأتِ يوسف. تنظر سيلين من النافذة.'],
  lines: [
    ['Selin', 'Yusuf nerede? Yemek soğuyor!', 'Where is Yusuf? The food is getting cold!', 'أين يوسف؟ الطعام يبرد!'],
    ['Mei', 'Merak etme, trafikte kalmıştır.', 'Don’t worry, he must be stuck in traffic.', 'لا تقلقي، لا بد أنه عالق في الازدحام.'],
    ['Selin', 'Telefonu kapalı.', 'His phone is off.', 'هاتفه مغلق.'],
    ['Mei', 'Şarjı bitmiştir. Şimdi metrodadır.', 'His battery must be flat. He must be in the metro now.', 'لا بد أن بطاريته فرغت. لا بد أنه في المترو الآن.'],
    ['Selin', 'Belki evde uyuyordur!', 'Maybe he’s asleep at home!', 'ربما هو نائم في البيت!'],
    ['Yusuf', 'Hiçbiri değil! Tatlı aldım, sırada çok bekledim. Buyurun, sıcacık künefe!', 'None of those! I bought dessert; I had to queue a long time. Here you are, nice warm künefe!', 'لا شيء من ذلك! اشتريت الحلوى وانتظرت طويلًا في الطابور. تفضلوا، كنافة ساخنة!']
  ],
  notice: [
    ['mc', 'Mei says “trafikte kalmıştır”. Does she know it?', [['No, she is guessing', 'لا، هي تخمّن'], ['Yes, she saw him', 'نعم، رأته'], ['Yes, he told her', 'نعم، أخبرها']], 0, '-tır makes a guess that sounds sure.', '‎-tır تصنع تخمينًا يبدو واثقًا.', { plain: true, pr: 'تقول مي \u200e“trafikte kalmıştır”\u200e. هل تعرف ذلك فعلًا؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Yusuf neden geç geldi?', ['Tatlı aldı.', 'Trafik vardı.', 'Evde uyudu.'], 0, '“Tatlı aldım, sırada çok bekledim.”', '«Tatlı aldım, sırada çok bekledim.»']
  ]
},
rules: [
  { h: ['One ending, two worlds: -DIr', 'لاحقة واحدة وعالمان: ‎-DIr'],
    p: [['In a book -DIr states a fact: Ankara Türkiye’nin başkentidir. In a conversation it makes a guess that sounds sure: Emre evdedir, Emre must be at home.', 'في كتاب، ‎-DIr تقرر حقيقة: ‏Ankara Türkiye’nin başkentidir.‎ وفي الحديث تصنع تخمينًا واثقًا: ‏Emre evdedir‎ لا بد أن إمره في البيت.'], ['Forms: -dır / -dir / -dur / -dür, and t after a hard consonant: gerçektir, uçaktır.', 'الصيغ: ‎-dır / -dir / -dur / -dür، و t بعد حرف مهموس: ‏gerçektir, uçaktır.']],
    pair: [['Emre evde.', 'Emre is at home. (I know it)', 'إمره في البيت. (أعرف ذلك)'], ['Emre evdedir.', 'Emre must be at home. (I think so)', 'لا بد أن إمره في البيت. (أظن ذلك)']],
    build: { ends: ['dır', 'dir', 'dur', 'dür', 'tır', 'tir', 'tur', 'tür'], words: [['evde', 'dir'], ['okulda', 'dır'], ['yorgun', 'dur'], ['açık', 'tır'], ['gerçek', 'tir'], ['doktor', 'dur'], ['göl', 'dür'], ['çok', 'tur']] },
    check: [['mc', 'You see light in the window: Mei evde___.', ['dir', 'ymiş', 'ydi'], 0, 'You guess from the light.', 'تخمّن من الضوء.', { pr: 'ترى ضوءًا في النافذة: ‏Mei evde___.', skill: 'guess', no: { 'ymiş': ['Then somebody told you.', 'عندها أخبرك أحد.'], 'ydi': ['That is the past.', 'هذا ماضٍ.'] } }]] },
  { h: ['He must have …: -mIştIr', 'لا بد أنه فعل: ‎-mIştIr'],
    p: [['Verb + -mış + -tır: Uyumuştur, he must have fallen asleep. Unutmuştur, he must have forgotten. The two parts follow vowel harmony: gelmiştir, görmüştür.', 'الفعل + ‎-mış + ‎-tır: ‏Uyumuştur لا بد أنه نام. ‏Unutmuştur لا بد أنه نسي. والجزآن يتبعان التوافق: ‏gelmiştir, görmüştür.']],
    parts: [[[['unut', 's', 'forget', 'ينسى'], ['muş', 't', 'has, it seems', 'يبدو أنه'], ['tur', 't', 'surely', 'لا بد']], 'he must have forgotten', 'لا بد أنه نسي']],
    check: [['mc', 'Saat gece bir. Çocuklar çoktan ___.', ['uyumuştur', 'uyuyor musun', 'uyusun'], 0, 'At one in the night: they must have fallen asleep.', 'في الواحدة ليلًا: لا بد أنهم ناموا.', { skill: 'guess', no: { 'uyuyor musun': ['That is a question to “you”.', 'هذا سؤال لـ «أنت».'], 'uyusun': ['That is a wish: let them sleep.', 'هذه رغبة: فليناموا.'] } }]] },
  { h: ['He must be …-ing: -Iyordur', 'لا بد أنه يفعل الآن: ‎-Iyordur'],
    p: [['-iyor + dur: Uyuyordur, he must be sleeping. Always -dur, because -iyor ends in o. For later: Arayacaktır, he’ll surely call.', '‎-iyor + dur: ‏Uyuyordur لا بد أنه نائم. دائمًا ‎-dur لأن ‎-iyor تنتهي بـ o. وللمستقبل: ‏Arayacaktır سيتصل بالتأكيد.']],
    check: [['mc', 'Mutfaktan güzel kokular geliyor. Annem yemek ___.', ['yapıyordur', 'yapıyordır', 'yapmıştı'], 0, 'After -iyor always -dur.', 'بعد ‎-iyor دائمًا ‎-dur.', { skill: 'guess', no: { 'yapıyordır': ['The last vowel is o.', 'آخر حركة هي o.'], 'yapmıştı': ['A form for later (C1); and here it is happening now.', 'صيغة لاحقة (C1)، والأمر هنا يحدث الآن.'] } }]] },
  { h: ['How sure are you?', 'ما مدى يقينك؟'],
    p: [['mutlaka, certainly; herhâlde, probably; galiba, I think; belki, maybe. Herhâlde uyuyordur. Belki metrodadır. Without -DIr you state a fact: Uyuyor, he is asleep, I can see him.', '‏mutlaka بالتأكيد؛ ‏herhâlde على الأغلب؛ ‏galiba أظن؛ ‏belki ربما. ‏Herhâlde uyuyordur. Belki metrodadır.‎ وبدون ‎-DIr تقرر حقيقة: ‏Uyuyor هو نائم، أراه.'], ['Never about yourself when you introduce yourself: Ben öğrenciyim.', 'لا تستخدمها عن نفسك عند التعارف: ‏Ben öğrenciyim.']],
    check: [['mc', 'You look into the room and see him sleeping. You whisper: Emre ___.', ['uyuyor', 'uyuyordur', 'uyumuştur'], 0, 'You see it: a fact.', 'تراه: حقيقة.', { pr: 'تنظر في الغرفة فتراه نائمًا وتهمس: ‏Emre ___.', skill: 'sure', no: { 'uyuyordur': ['That is a guess, but you can see him.', 'هذا تخمين لكنك تراه.'], 'uyumuştur': ['That is a guess too.', 'هذا تخمين أيضًا.'] } }]] },
  { h: ['Summarising a book or a film', 'تلخيص كتاب أو فيلم'],
    p: [['Name and author with -DIr, then the story in the aorist: Kitabın adı …’dır. Yazarı …’dır. Kahraman köye gider, orada bir öğretmenle tanışır … Never tell the end!', 'الاسم والمؤلف بـ ‎-DIr، ثم القصة بصيغة ‎-(I/A)r: ‏Kitabın adı …’dır. Yazarı …’dır. Kahraman köye gider, orada bir öğretmenle tanışır …‎ ولا تكشف النهاية أبدًا!'], ['Useful: … hakkında, about …; başrolde … var, … plays the lead; … anlatır, it tells …', 'مفيد: ‏… hakkında عن …؛ ‏başrolde … var في دور البطولة …؛ ‏… anlatır يحكي …']],
    check: [['a2-ar', ['mc', 'Filmin özeti: Genç bir doktor küçük bir köye ___.', ['gider', 'gitsin', 'giderim'], 0, 'A summary uses the aorist.', 'الملخص يستخدم هذه الصيغة.', { skill: 'sum', no: { 'gitsin': ['That is “let him go”.', 'هذه «فليذهب».'], 'giderim': ['That is “I”.', 'هذه «أنا».'] } }]]] }
],
graded: [
  { h: ['1. Guesses', '1. تخمينات'], ex: [['Saat on, dükkânlar açıktır.', 'It’s ten, the shops must be open.', 'الساعة العاشرة، لا بد أن المحلات مفتوحة.'], ['Yorgunsundur, otur biraz.', 'You must be tired, sit down for a bit.', 'لا بد أنك متعب، اجلس قليلًا.'], ['Mesajı görmüştür.', 'He must have seen the message.', 'لا بد أنه رأى الرسالة.']] },
  { h: ['2. Not', '2. النفي'], ex: [['Emre evde değildir, işe gitmiştir.', 'Emre can’t be at home, he must have gone to work.', 'لا يمكن أن يكون إمره في البيت، لا بد أنه ذهب إلى العمل.'], ['Daha uyumamıştır.', 'He can’t have gone to sleep yet.', 'لا أظنه نام بعد.']] },
  { h: ['3. Asking and calming', '3. السؤال والطمأنة'], ex: [['Neden aramadı? — Unutmuştur.', 'Why didn’t he call? — He must have forgotten.', 'لماذا لم يتصل؟ — لا بد أنه نسي.'], ['Acaba nerede? — Yoldadır, merak etme.', 'I wonder where he is? — He must be on his way, don’t worry.', 'أين هو يا ترى؟ — لا بد أنه في الطريق، لا تقلق.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Anahtarım yok! Kayboldu!', 'My key is gone! It’s lost!', 'مفتاحي غير موجود! ضاع!'], ['— Sakin ol, çantandadır.', 'Calm down, it must be in your bag.', 'اهدأ، لا بد أنه في حقيبتك.'], ['— Çantada yok.', 'It’s not in the bag.', 'ليس في الحقيبة.'], ['— O zaman kapıda unutmuşsundur.', 'Then you must have left it in the door.', 'إذن لا بد أنك نسيته في الباب.']] },
  { h: ['5. Facts in a book', '5. حقائق في كتاب'], ex: [['Van Gölü Türkiye’nin en büyük gölüdür.', 'Lake Van is the largest lake in Türkiye.', 'بحيرة وان أكبر بحيرة في تركيا.'], ['Çalıkuşu, genç bir öğretmenin hayatını anlatan bir romandır.', 'Çalıkuşu is a novel that tells the life of a young teacher.', '‏Çalıkuşu رواية تحكي حياة معلمة شابة.']] }
],
later: ['… hayatını anlatan bir roman (a novel that tells the life of …). You will read it in every summary. The ending -(y)An comes in B2.', '‏… hayatını anlatan bir roman‎ (رواية تحكي حياة …). ستقرؤها في كل ملخص. واللاحقة ‎-(y)An تأتي في B2.', [['anlat', 's', 'tell', 'يحكي'], ['an', 'n', 'that …s', 'الذي']]],
coreNote: ['A short list. Think of one film for each word.', 'قائمة قصيرة. فكر في فيلم لكل كلمة.'],
core: [
  { h: ['Stories', 'قصص'], w: [['özet', [['özeti', 'its summary', 'ملخصه']], [['özet yazmak', 'to write a summary', 'كتابة ملخص']]], ['karanlık', [['karanlıkta', 'in the dark', 'في الظلام']], [['karanlık bir gece', 'a dark night', 'ليلة مظلمة']]], ['romantik', [['romantiktir', 'it is romantic', 'هو رومانسي']], [['romantik bir film', 'a romantic film', 'فيلم رومانسي']]], ['sihirbaz', [['sihirbazı', 'the magician (object)', 'الساحر (مفعول)']], [['ünlü bir sihirbaz', 'a famous magician', 'ساحر مشهور']]], ['köşk', [['köşkte', 'in the mansion', 'في القصر']], [['eski bir köşk', 'an old mansion', 'قصر قديم']]]] },
  { h: ['What happens', 'ما يحدث'], w: [['karşılaşmak', [['karşılaşır', 'he runs into …', 'يصادف']], [['biriyle karşılaşmak', 'to run into someone', 'مصادفة شخص']]], ['küsmek', [['küsmüştür', 'she must be offended', 'لا بد أنها زعلت']], [['birine küsmek', 'to stop speaking to someone', 'مخاصمة شخص']]], ['nişanlanmak', [['nişanlanırlar', 'they get engaged', 'يُخطبان']], [['biriyle nişanlanmak', 'to get engaged to someone', 'الخطوبة']]], ['iyileşmek', [['iyileşmiştir', 'he must have recovered', 'لا بد أنه شُفي']], [['çabuk iyileşmek', 'to recover quickly', 'الشفاء بسرعة']]]] }
],
extra: [['herhâlde', 'probably', 'على الأغلب'], ['galiba', 'I think, it seems', 'أظن'], ['mutlaka', 'certainly', 'بالتأكيد'], ['acaba', 'I wonder', 'يا ترى'], ['Merak etme.', 'Don’t worry.', 'لا تقلق.'], ['yolda', 'on the way', 'في الطريق'], ['hakkında', 'about', 'عن'], ['başkent', 'capital city', 'عاصمة']],
guided: [
  ['match', [['uyuyor', 'he’s asleep, I see him · نائم، أراه'], ['uyuyordur', 'he must be asleep · لا بد أنه نائم'], ['uyuyormuş', 'he’s asleep, they say · يقال إنه نائم'], ['uyur', 'he sleeps, as a habit · ينام عادةً'], ['uyusun', 'let him sleep · فلينم']], 'Match the form with what you know.', 'صل الصيغة بما تعرفه.'],
  ['suf', 'Telefonu kapalı. Emre toplantıda___.', 'dır', ['dır', 'dir', 'tır', 'ymış'], 'toplantıda: a. You guess.', 'toplantıda: حركة a. تخمّن.', { stem: 'toplantıda', skill: 'guess', hint: ['Nobody told you. You are guessing.', 'لم يخبرك أحد. أنت تخمّن.'], see: ['Emre evdedir.', 'Emre must be at home.', 'لا بد أن إمره في البيت.'], no: { 'ymış': ['Then somebody told you.', 'عندها أخبرك أحد.'] } }],
  ['mc', 'Uçak sekizde indi. Şimdi saat on. Eve ___.', ['varmıştır', 'varsın', 'varır mı'], 0, 'He must have arrived.', 'لا بد أنه وصل.', { skill: 'guess', hint: ['Two hours are enough.', 'ساعتان كافيتان.'], no: { 'varsın': ['That is a wish.', 'هذه رغبة.'], 'varır mı': ['That is a question.', 'هذا سؤال.'] } }],
  ['fill', 'Selin şimdi ders çalışıyor___.', 'dur', 'must be', 'After -iyor: -dur.', 'بعد ‎-iyor: ‎-dur.', { stem: 'çalışıyor', skill: 'guess', hint: ['The last vowel is o.', 'آخر حركة هي o.'] }],
  ['suf', 'Ansiklopedi: “Kedi bir hayvan___.”', 'dır', ['dır', 'dir', 'dur', 'mış'], 'hayvan: a. A fact.', 'hayvan: حركة a. حقيقة.', { stem: 'hayvan', skill: 'sure', hint: ['An encyclopedia states facts.', 'الموسوعة تقرر حقائق.'], no: { 'mış': ['An encyclopedia does not gossip.', 'الموسوعة لا تنقل الإشاعات.'] } }],
  ['order', 'Merak etme, birazdan arayacaktır.', 'Don’t worry, he’ll surely call soon.', 'لا تقلق، سيتصل بعد قليل بالتأكيد.', { hint: ['First calm the person, then when, then the guess.', 'طمئنه أولًا ثم متى ثم التخمين.'] }],
  ['mc', 'Tanışıyorsunuz: Merhaba, ben ___.', ['öğrenciyim', 'öğrenciyimdir', 'öğrencidir'], 0, 'About yourself you know: no -DIr.', 'أنت تعرف نفسك: بلا ‎-DIr.', { skill: 'sure', hint: ['Do you have to guess who you are?', 'هل تحتاج أن تخمّن من أنت؟'], no: { 'öğrenciyimdir': ['That sounds as if you were not sure.', 'تبدو كأنك غير متأكد.'], 'öğrencidir': ['That is “he”.', 'هذه «هو».'] } }],
  ['a2-ar', ['fill', 'Özet: Kız bir gün eski arkadaşıyla karşılaş___.', 'ır', 'aorist', 'Three syllables: -ır.', 'ثلاثة مقاطع: ‎-ır.', { stem: 'karşılaş', skill: 'sum', hint: ['How many syllables has karşılaş-?', 'كم مقطعًا في karşılaş-؟'] }]]
],
practice: [
  ['do', 'Make it a guess', 'اجعلها تخمينًا', 'Mei evde.', 'Mei evdedir.|Herhâlde Mei evdedir.', 'evde + dir.', 'evde + dir.', { skill: 'guess' }],
  ['do', 'Make it a guess', 'اجعلها تخمينًا', 'Çocuklar oynuyor.', 'Çocuklar oynuyordur.|Herhâlde çocuklar oynuyordur.', 'oynuyor + dur.', 'oynuyor + dur.', { skill: 'guess' }],
  ['do', 'Make it a guess: he must have …', 'اجعلها تخمينًا: لا بد أنه …', 'Emre eve gitti.', 'Emre eve gitmiştir.|Herhâlde Emre eve gitmiştir.', 'git + miş + tir.', 'git + miş + tir.', { skill: 'guess' }],
  ['fill', 'Çok çalıştın, yorgunsun___. Biraz dinlen.', 'dur', 'must be', 'yorgunsun: u.', 'yorgunsun: حركة u.', { stem: 'yorgunsun', skill: 'guess' }],
  ['fill', 'Ağrı, Türkiye’nin en yüksek dağı___.', 'dır', 'a fact', 'dağı ends in ı.', 'تنتهي dağı بـ ı.', { stem: 'dağı', skill: 'sure' }],
  ['mc', 'Bak, Selin orada! Kahve ___.', ['içiyor', 'içiyordur', 'içmiştir'], 0, 'You can see her.', 'أنت تراها.', { skill: 'sure' }],
  ['tr', 'He must have forgotten.', 'لا بد أنه نسي.', 'Unutmuştur.|Herhâlde unutmuştur.', { skill: 'guess' }],
  ['tr', 'Don’t worry, she must be on her way.', 'لا تقلق، لا بد أنها في الطريق.', 'Merak etme, yoldadır.', { skill: 'guess' }],
  ['tr', 'Ankara is the capital of Türkiye. (from a book)', 'أنقرة عاصمة تركيا. (من كتاب)', 'Ankara Türkiye’nin başkentidir.|Ankara, Türkiye’nin başkentidir.', { skill: 'sure' }],
  ['fix', 'Merhaba, ben Omar’ımdır.', 'Merhaba, ben Omar.|Merhaba, ben Omar’ım.', 'No -DIr for yourself.', 'لا ‎-DIr عن نفسك.', { skill: 'sure' }],
  ['fix', 'Annem şimdi uyuyordır.', 'Annem şimdi uyuyordur.', 'After -iyor: -dur.', 'بعد ‎-iyor: ‎-dur.', { skill: 'guess' }],
  ['a2-ar', ['build', 'kahraman / uzak / şehir / git- / ve / iş / bul- (özet)', 'Kahraman uzak bir şehre gider ve iş bulur.|Kahraman uzak bir şehre gider ve bir iş bulur.', 'One line of a summary.', 'سطر من ملخص.', { skill: 'sum' }]]
],
dictation: [['Trafikte kalmıştır.', 'He must be stuck in traffic.', 'لا بد أنه عالق في الازدحام.'], ['Çocuklar uyuyordur.', 'The children must be asleep.', 'لا بد أن الأطفال نائمون.'], ['Van Gölü Türkiye’nin en büyük gölüdür.', 'Lake Van is the largest lake in Türkiye.', 'بحيرة وان أكبر بحيرة في تركيا.']],
readMore: [
  ['mc', 'Why does the text stop before the end of the story?', [['It wants you to read the book', 'يريدك أن تقرأ الكتاب'], ['The book has no end', 'الكتاب بلا نهاية'], ['The writer forgot it', 'نسيها الكاتب']], 0, '“Sonunda ne olur? Onu söylemeyelim!”', '«Sonunda ne olur? Onu söylemeyelim!»', { plain: true, pr: 'لماذا يتوقف النص قبل نهاية القصة؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', 'What kind of person is Feride?', [['brave and cheerful', 'شجاعة ومرحة'], ['lazy and quiet', 'كسولة وهادئة'], ['rich and proud', 'غنية ومتكبرة']], 0, 'She leaves alone, has hard days, “o yine de güler ve çalışır”.', 'ترحل وحدها وتمر بأيام صعبة، ‏“o yine de güler ve çalışır”.', { plain: true, pr: 'أي نوع من الأشخاص فريدة؟', ask: ['Main idea', 'الفكرة الرئيسية'] }]
],
summary: { task: ['Close the text. Who is Feride? Say it in four sentences in the aorist, and do not tell the end.', 'أغلق النص. من هي فريدة؟ قلها في أربع جمل بصيغة ‎-(I/A)r ولا تكشف النهاية.'], model: 'Feride küçük yaşta annesini ve babasını kaybeder. Kuzeni Kâmran’a âşık olur ve onunla nişanlanır. Bir gece evden ayrılır ve Anadolu’da öğretmen olur. Zor günler geçirir ama vazgeçmez.' },
mission: { title: ['You must watch this!', 'يجب أن تشاهد هذا!'], task: ['Recommend a book or a film to a friend in one minute, without telling the end. Then write it.', 'أوصِ صديقًا بكتاب أو فيلم في دقيقة دون كشف النهاية ثم اكتب.'],
  steps: [['Name, and who made it: -DIr', 'الاسم ومن صنعه: ‎-DIr'], ['The hero, and where he or she lives', 'البطل وأين يعيش'], ['What happens: two or three verbs in the aorist', 'ما يحدث: فعلان أو ثلاثة بصيغة ‎-(I/A)r'], ['Why you like it: bence …', 'لماذا يعجبك: ‏bence …'], ['A guess about your friend: … beğeneceksindir', 'تخمين عن صديقك: ‏… beğeneceksindir']],
  model: 'Filmin adı “Mavi Kapı”. Komik ama biraz da üzücü bir filmdir. Kahramanı yaşlı bir terzidir. Terzi küçük bir kasabada yapayalnız yaşar. Bir gün kapısına yedi yaşında bir çocuk gelir ve orada kalır. Terzi önce kızar, sonra ona iş öğretir. Bence en güzel sahne yağmur sahnesidir. Sonunu söylemem! Sen de çok beğeneceksindir.' },
aloud: ['Merak etme, yoldadır.', 'Çocuklar uyuyordur.', 'Unutmuştur, ara onu!', 'Bu romanın kahramanı genç bir öğretmendir.'],
auto: { min: 45, need: [['any', 1, 'dır|dir|dur|dür|tır|tir|tur|tür', '-DIr', '‎-DIr'], ['any', 1, 'bence', 'bence', 'bence']] },
slips: [
  { who: 'ar', bad: 'Lazım o uyuyor.', good: 'Uyuyordur.', why: ['“Lā budda anna” is the little ending -dur.', '«لا بد أن» هي اللاحقة الصغيرة ‎-dur.'] },
  { who: 'en', bad: 'O evdedir. (you can see him)', good: 'O evde.', why: ['“He is” needs no -dir. With it you sound unsure.', '«هو في البيت» لا تحتاج ‎-dir، فهي توحي بعدم التأكد.'] },
  { who: 'all', bad: 'uyumuştır, uyuyordır', good: 'uyumuştur, uyuyordur', why: ['The last vowel decides: u, o → u.', 'آخر حركة تقرر: ‏u, o ← u.'] },
  { who: 'all', bad: 'Ben Ali’yimdir.', good: 'Ben Ali.', why: ['You know who you are.', 'أنت تعرف من أنت.'] }
],
test: [
  ['suf', 'Ders bitti, sınıf boş___.', 'tur', ['tur', 'dur', 'tır', 'tür'], 'boş: o, and ş is hard.', 'boş: حركة o و ş مهموس.', { stem: 'boş', skill: 'guess' }],
  ['suf', 'Bu çiçeğin adı gül___.', 'dür', ['dür', 'dur', 'tür', 'dir'], 'gül: ü.', 'gül: حركة ü.', { stem: 'gül', skill: 'sure' }],
  ['mc', 'Işıklar kapalı. Nermin Teyze ___.', ['yatmıştır', 'yatıyor mu', 'yatsana'], 0, 'She must have gone to bed.', 'لا بد أنها ذهبت إلى النوم.', { skill: 'guess' }],
  ['mc', 'Which sentence comes from a school book?', ['Güneş bir yıldızdır.', 'Güneş çok güzel bugün!', 'Güneş çıkmış, bak!'], 0, 'A definition with -dır.', 'تعريف بـ ‎-dır.', { pr: 'أي جملة من كتاب مدرسي؟', skill: 'sure' }],
  ['fill', 'Yemek hazır mı? — Hazır___, annem iki saattir mutfakta.', 'dır', 'must be', 'hazır: ı.', 'hazır: حركة ı.', { stem: 'hazır', skill: 'guess' }],
  ['do', 'Make it a guess: he must have …', 'اجعلها تخمينًا: لا بد أنه …', 'Omar mesajı okudu.', 'Omar mesajı okumuştur.|Herhâlde Omar mesajı okumuştur.', 'oku + muş + tur.', 'oku + muş + tur.', { skill: 'guess' }],
  ['tr', 'You must be tired. (sen)', 'لا بد أنك متعب.', 'Yorgunsundur.|Sen yorgunsundur.|Çok yorgunsundur.', { skill: 'guess' }],
  ['a2-ar', ['tr', 'The hero falls in love with a teacher. (summary)', 'يقع البطل في حب معلمة. (ملخص)', 'Kahraman bir öğretmene âşık olur.|Filmin kahramanı bir öğretmene âşık olur.', { skill: 'sum' }]],
  ['fix', 'Bak, Emre geliyordur! (you see him)', 'Bak, Emre geliyor!', 'You see him: no guess.', 'أنت تراه: لا تخمين.', { skill: 'sure' }],
  ['fix', 'Kız uçakı kaçırmıştır.', 'Kız uçağı kaçırmıştır.', 'k softens before a vowel: uçağı.', 'تلين k قبل حركة: ‏uçağı.', { skill: 'guess' }]
],
recall: [['He must be at home.', 'لا بد أنه في البيت.', 'Evdedir.'], ['He must have forgotten.', 'لا بد أنه نسي.', 'Unutmuştur.'], ['She must be sleeping.', 'لا بد أنها نائمة.', 'Uyuyordur.'], ['Don’t worry, he’ll surely call. (sen)', 'لا تقلق، سيتصل بالتأكيد.', 'Merak etme, arayacaktır.'], ['Ankara is the capital of Türkiye.', 'أنقرة عاصمة تركيا.', 'Ankara Türkiye’nin başkentidir.'], ['You must be tired. (sen)', 'لا بد أنك متعب.', 'Yorgunsundur.'], ['probably, maybe', 'على الأغلب، ربما', 'herhâlde, belki']],
skills: { guess: ['confident guesses', 'التخمين الواثق'], sure: ['fact or guess', 'حقيقة أم تخمين'], sum: ['summarising', 'التلخيص'] }
});
