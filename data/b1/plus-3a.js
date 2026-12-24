/* B1 · 3A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md
   Uses everyday health phrases as language practice. It gives no medical advice. */
TY.enrich('b1-3a', {
tag: 'b1-mali', min: 100, sittings: 3,
can: [['Give advice: you should …', 'أن تنصح: ينبغي أن …'], ['Say what one shouldn’t do', 'أن تقول ما لا ينبغي فعله'], ['Ask for advice', 'أن تطلب النصيحة'], ['Make a logical guess: he must be at home', 'أن تستنتج منطقيًا: لا بد أنه في البيت']],
warm: [
  ['b1-dolayli-emir', ['mc', 'Doktor bana ___ söyledi.', ['dinlenmemi', 'dinlenmeni', 'dinlen'], 0, 'that I rest.', 'أن أستريح أنا.', { no: { 'dinlenmeni': ['bana: it is about me.', '‏bana: الأمر لي.'], 'dinlen': ['That needs dedi and quotation marks.', 'هذه تحتاج dedi وعلامتي اقتباس.'] } }]],
  ['a2-emir', ['do', 'Say it to a friend', 'قلها لصديق', 'Bekleyin!', 'Bekle!', 'the bare verb.', 'الفعل مجردًا.']],
  ['a2-dir', ['mc', 'Selin aramadı, herhâlde ___.', ['unutmuştur', 'unuttu mu', 'unutsun'], 0, 'A guess.', 'تخمين.']]
],
intro: {
  title: 'Ne yapmalıyım?', en: 'What should I do?', ar: 'ماذا ينبغي أن أفعل؟',
  scene: ['Lina hasn’t slept well for a week. At the course everybody has advice for her.', 'لم تنم لينا جيدًا منذ أسبوع، وفي الدورة ينصحها الجميع.'],
  lines: [
    ['Lina', 'Geceleri uyuyamıyorum. Ne yapmalıyım?', 'I can’t sleep at night. What should I do?', 'لا أستطيع النوم ليلًا. ماذا ينبغي أن أفعل؟'],
    ['Emre', 'Akşam kahve içmemelisin!', 'You shouldn’t drink coffee in the evening!', 'ينبغي ألا تشربي القهوة مساءً!'],
    ['Olga', 'Bence telefonunu başka odaya koymalısın.', 'I think you should put your phone in another room.', 'برأيي ينبغي أن تضعي هاتفك في غرفة أخرى.'],
    ['Lina', 'Peki sabah nasıl kalkacağım? Alarmım telefonda!', 'And how will I get up in the morning? My alarm is on the phone!', 'وكيف أستيقظ صباحًا؟ المنبه في الهاتف!'],
    ['Emre', 'Eski bir saat almalısın. Kerem gelmedi, o hâlâ uyuyor olmalı!', 'You should get an old clock. Kerem isn’t here; he must still be asleep!', 'ينبغي أن تشتري ساعة قديمة. كرم لم يأتِ، لا بد أنه ما زال نائمًا!'],
    ['Lina', 'O zaman ondan ders almalıyım!', 'Then I should take lessons from him!', 'إذن ينبغي أن آخذ دروسًا منه!']
  ],
  notice: [
    ['mc', 'içmemelisin, koymalısın: what are Emre and Olga doing?', [['giving advice', 'ينصحان'], ['telling the past', 'يرويان الماضي'], ['making a promise', 'يعدان']], 0, '-malı / -meli: should.', '‎-malı / -meli: ينبغي.', { plain: true, pr: '‏içmemelisin, koymalısın: ماذا يفعل إمره وأولغا؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', '“Hâlâ uyuyor olmalı!” Emre bunu biliyor mu?', ['Hayır, tahmin ediyor.', 'Evet, gördü.', 'Evet, Kerem söyledi.'], 0, 'A logical guess.', 'استنتاج منطقي.']
  ]
},
rules: [
  { h: ['Should: -mAlI', 'ينبغي: ‎-mAlI'],
    p: [['Verb + -malı / -meli + person: gitmeliyim, gitmelisin, gitmeli, gitmeliyiz, gitmelisiniz, gitmeliler. It is the speaker’s opinion: advice or a duty one feels.', 'الفعل + ‎-malı / -meli + الشخص: ‏gitmeliyim, gitmelisin, gitmeli, gitmeliyiz, gitmelisiniz, gitmeliler.‎ هي رأي المتكلم: نصيحة أو واجب يشعر به.'], ['Without a person it is a general truth: Çok su içmeli, one should drink a lot of water.', 'وبلا شخص هي قاعدة عامة: ‏Çok su içmeli‎ ينبغي للمرء أن يشرب ماء كثيرًا.']],
    parts: [[[['dinlen', 's', 'rest', 'يستريح'], ['meli', 't', 'should', 'ينبغي'], ['sin', 'e', 'you', 'أنت']], 'you should rest', 'ينبغي أن تستريح']],
    build: { ends: ['malı', 'meli'], words: [['uyu', 'malı'], ['git', 'meli'], ['al', 'malı'], ['iç', 'meli'], ['koş', 'malı'], ['gül', 'meli'], ['başla', 'malı']] },
    check: [['suf', 'Çok zayıfsın, daha çok ye___.', 'melisin', ['melisin', 'malısın', 'meliyim', 'memelisin'], 'ye: e; “you”.', 'ye: حركة e؛ «أنت».', { stem: 'ye', skill: 'form', hint: ['Advice to a thin friend.', 'نصيحة لصديق نحيف.'], no: { 'meliyim': ['That is “I”.', 'هذه «أنا».'], 'memelisin': ['Too thin, and eat less?', 'نحيف جدًا ويأكل أقل؟'] } }]] },
  { h: ['Shouldn’t: -mAmAlI', 'ينبغي ألا: ‎-mAmAlI'],
    p: [['Put -ma / -me before it: gitmemeliyim, I shouldn’t go; içmemelisin. The stress falls just before the first -me: İÇmemelisin.', 'ضع ‎-ma / -me قبلها: ‏gitmemeliyim ينبغي ألا أذهب؛ ‏içmemelisin.‎ والنبر قبل ‎-me الأولى: ‏İÇmemelisin.']],
    check: [['mc', 'Araba kullanırken telefona ___.', ['bakmamalıyız', 'bakmalıyız', 'bakmamalı mıyız'], 0, 'Dangerous: we shouldn’t.', 'خطر: ينبغي ألا نفعل.', { skill: 'neg', no: { 'bakmalıyız': ['That would be dangerous advice.', 'هذه نصيحة خطيرة.'], 'bakmamalı mıyız': ['That is a question.', 'هذا سؤال.'] } }]] },
  { h: ['Asking for advice', 'طلب النصيحة'],
    p: [['Ne yapmalıyım? What should I do? Hangisini seçmeliyim? Yes / no: the person goes on mı: Gitmeli miyim? Beklemeli miyiz?', '‏Ne yapmalıyım?‎ ماذا ينبغي أن أفعل؟ ‏Hangisini seçmeliyim?‎ ونعم / لا: الشخص على mı: ‏Gitmeli miyim? Beklemeli miyiz?']],
    check: [['mc', 'Doktora ___?', ['gitmeli miyim', 'gitmeliyim mi', 'gider miyim'], 0, 'The person goes on mi.', 'الشخص على mi.', { skill: 'ask', no: { 'gitmeliyim mi': ['Like gelecek miyim: the person moves.', 'مثل gelecek miyim: ينتقل الشخص.'], 'gider miyim': ['That asks about your habit.', 'هذه تسأل عن عادتك.'] } }]] },
  { h: ['Softer and stronger', 'ألطف وأقوى'],
    p: [['bence … -malısın is friendly; mutlaka … -malısın is strong. To a stranger or an older person an idea sounds better: … -(y)Abilirsiniz.', '‏bence … ‎-malısın ودّية؛ ‏mutlaka … ‎-malısın قوية. ولغريب أو كبير السن الأفضل اقتراح: ‏… ‎-(y)Abilirsiniz.']],
    pair: [['Dinlenmelisin.', 'You should rest. (to a friend)', 'ينبغي أن تستريح. (لصديق)'], ['Biraz dinlenebilirsiniz.', 'You could rest a little. (to an older guest)', 'يمكنكم أن تستريحوا قليلًا. (لضيف كبير)']],
    check: [['mc', 'Strong advice about a wonderful film: Bu filmi ___ izlemelisin!', ['mutlaka', 'belki', 'nadiren'], 0, 'mutlaka: without fail.', '‏mutlaka: حتمًا.', { pr: 'نصيحة قوية عن فيلم رائع: ‏Bu filmi ___ izlemelisin!', skill: 'ask', no: { 'belki': ['maybe is weak.', '«ربما» ضعيفة.'], 'nadiren': ['rarely makes no sense here.', '«نادرًا» لا معنى لها هنا.'] } }]] },
  { h: ['He must be …: a logical guess', 'لا بد أنه …: استنتاج منطقي'],
    p: [['With olmak it is a conclusion: Işıklar yanıyor, evde olmalı. He must be at home. After other forms: uyuyor olmalı, he must be sleeping; zayıflamış olmalısın, you must have got thin. It is close to -DIr from A2.', 'مع olmak هي استنتاج: ‏Işıklar yanıyor, evde olmalı‎ لا بد أنه في البيت. وبعد صيغ أخرى: ‏uyuyor olmalı لا بد أنه نائم؛ ‏zayıflamış olmalısın لا بد أنك نحفت. وهي قريبة من ‎-DIr في A2.']],
    check: [['mc', 'He has just run five kilometres: Çok yorgun ___.', ['olmalı', 'olmalıyım', 'olmamalı'], 0, 'A conclusion about him.', 'استنتاج عنه.', { pr: 'ركض للتو خمسة كيلومترات: ‏Çok yorgun ___.', skill: 'guess', no: { 'olmalıyım': ['That is “I”.', 'هذه «أنا».'], 'olmamalı': ['After five kilometres?', 'بعد خمسة كيلومترات؟'] } }]] }
],
graded: [
  { h: ['1. Advice', '1. نصيحة'], ex: [['Daha çok su içmelisin.', 'You should drink more water.', 'ينبغي أن تشرب ماء أكثر.'], ['Bu kitabı mutlaka okumalısınız.', 'You really should read this book.', 'ينبغي حتمًا أن تقرؤوا هذا الكتاب.'], ['Erken yatmalıyım.', 'I should go to bed early.', 'ينبغي أن أنام باكرًا.']] },
  { h: ['2. Shouldn’t', '2. ينبغي ألا'], ex: [['Kızgınken mesaj yazmamalısın.', 'You shouldn’t write messages when you’re angry.', 'ينبغي ألا تكتب رسائل وأنت غاضب.'], ['Bunu kimseye söylememeliyiz.', 'We shouldn’t tell anyone this.', 'ينبغي ألا نقول هذا لأحد.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Ne giymeliyim?', 'What should I wear?', 'ماذا ينبغي أن ألبس؟'], ['Ona gerçeği söylemeli miyim?', 'Should I tell him the truth?', 'هل ينبغي أن أقول له الحقيقة؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Spora başladım, her yerim ağrıyor.', 'I’ve started doing sport; everything hurts.', 'بدأت الرياضة وكل جسمي يؤلمني.'], ['— Önce ısınmalısın.', 'You should warm up first.', 'ينبغي أن تُحمّي أولًا.'], ['— Isındım! Sonra çok yoruldum.', 'I did warm up! Then I got very tired.', 'حمّيت! ثم تعبت كثيرًا.'], ['— O zaman yavaş başlamalısın, bir günde şampiyon olmak zor!', 'Then you should start slowly; it’s hard to become a champion in a day!', 'إذن ينبغي أن تبدأ ببطء، من الصعب أن تصبح بطلًا في يوم!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Her şeyi bir günde değiştirmemeliyiz, küçük adımlar atmalıyız.', 'We shouldn’t change everything in one day; we should take small steps.', 'ينبغي ألا نغير كل شيء في يوم واحد بل نخطو خطوات صغيرة.'], ['Kapıda ayakkabı var, misafirleri gelmiş olmalı.', 'There are shoes at the door; their guests must have arrived.', 'توجد أحذية عند الباب، لا بد أن ضيوفهم وصلوا.']] }
],
later: ['Bütün gün çalışmak zorunda değilsin. (You don’t have to work all day.) “Have to” is the next lesson; it is stronger than -mAlI.', '‏Bütün gün çalışmak zorunda değilsin.‎ (لست مضطرًا للعمل طوال اليوم.) «مضطر» موضوع الدرس التالي وهي أقوى من ‎-mAlI.', [['zorun', 's', 'obligation', 'اضطرار'], ['da', 'c', 'in', 'في'], ['sın', 'e', 'you', 'أنت']]],
coreNote: ['Body and food: give one piece of advice with each word.', 'الجسم والطعام: قدم نصيحة مع كل كلمة.'],
core: [
  { h: ['Food', 'الطعام'], w: [['öğün', [['üç öğün', 'three meals', 'ثلاث وجبات']], [['öğün atlamak', 'to skip a meal', 'تفويت وجبة']]], ['hamur', [['hamuru', 'the dough', 'العجين']], [['hamur işi', 'pastry, dough food', 'المعجنات']]], ['katkı maddesi', [['katkı maddeleri', 'additives', 'المواد المضافة']], [['katkı maddesiz', 'without additives', 'بلا مواد مضافة']]], ['kalite', [['kaliteli', 'of good quality', 'عالي الجودة']], [['yaşam kalitesi', 'quality of life', 'جودة الحياة']]], ['çürük', [['çürükmüş', 'it’s rotten, I see', 'يبدو أنه متعفن']], [['çürük diş', 'a decayed tooth', 'سن متسوس']]]] },
  { h: ['Body', 'الجسم'], w: [['tansiyon', [['tansiyonum', 'my blood pressure', 'ضغطي']], [['tansiyon ölçmek', 'to measure blood pressure', 'قياس الضغط']]], ['kas', [['kaslarım', 'my muscles', 'عضلاتي']], [['kas ağrısı', 'muscle ache', 'ألم العضلات']]], ['böbrek', [['böbreği', 'his kidney', 'كليته']], [['böbrek taşı', 'a kidney stone', 'حصى الكلى']]], ['antrenman', [['antrenmanda', 'at training', 'في التدريب']], [['antrenman yapmak', 'to train', 'التدرب']]]] },
  { h: ['Changing habits', 'تغيير العادات'], w: [['bahane', [['bahanem yok', 'I have no excuse', 'ليس لدي عذر']], [['bahane bulmak', 'to find an excuse', 'إيجاد عذر']]], ['artırmak', [['artırdık', 'we increased', 'زدنا']], [['hareketi artırmak', 'to move more', 'زيادة الحركة']]], ['yaramak', [['işe yaradı', 'it worked', 'نفع']], [['bir işe yaramak', 'to be of use', 'أن ينفع في شيء']]], ['not etmek', [['not ettim', 'I noted it down', 'دوّنت']], [['adresi not etmek', 'to note down the address', 'تدوين العنوان']]]] }
],
extra: [['mutlaka', 'without fail', 'حتمًا'], ['bence', 'in my opinion', 'برأيي'], ['en az', 'at least', 'على الأقل'], ['zararlı, yararlı', 'harmful, useful', 'ضار، مفيد'], ['dinlenmek', 'to rest', 'يستريح'], ['ısınmak', 'to warm up', 'يُحمّي'], ['fark etmek', 'to notice', 'يلاحظ'], ['uyku', 'sleep', 'نوم']],
guided: [
  ['match', [['gitmelisin', 'you should go · ينبغي أن تذهب'], ['gitmemelisin', 'you shouldn’t go · ينبغي ألا تذهب'], ['gitmeli misin?', 'should you go? · هل ينبغي أن تذهب؟'], ['git', 'go! · اذهب!'], ['gidebilirsin', 'you can go · يمكنك أن تذهب']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['suf', 'Dişlerimizi günde iki kez fırçala___.', 'malıyız', ['malıyız', 'meliyiz', 'malısın', 'mamalıyız'], 'fırçala: a; we.', 'fırçala: حركة a؛ «نحن».', { stem: 'fırçala', skill: 'form', hint: ['“Our teeth”: which person?', '«أسناننا»: أي شخص؟'], see: ['Erken yatmalıyım.', 'I should go to bed early.', 'ينبغي أن أنام باكرًا.'], no: { 'malısın': ['dişlerimizi says “our”.', '‏dişlerimizi تقول «ـنا».'], 'mamalıyız': ['Bad advice!', 'نصيحة سيئة!'] } }],
  ['mc', 'Yarın sınavın var, bu gece geç ___.', ['yatmamalısın', 'yatmalısın', 'yatmamalıyım'], 0, 'Before an exam: not late.', 'قبل الامتحان: لا تتأخر.', { skill: 'neg', hint: ['Is going to bed late a good idea?', 'هل السهر فكرة جيدة؟'], no: { 'yatmalısın': ['Late, before an exam?', 'متأخرًا قبل الامتحان؟'], 'yatmamalıyım': ['The exam is yours: “you”.', 'الامتحان لك: «أنت».'] } }],
  ['order', 'Bence önce bir uzmana sormalısın.', 'I think you should ask an expert first.', 'برأيي ينبغي أن تسأل خبيرًا أولًا.', { hint: ['Opinion, first, whom, should.', 'الرأي، أولًا، من، ينبغي.'] }],
  ['fill', 'Partiye ne giy___? (ben)', 'meliyim', 'should, ben', 'giy-meli-y-im.', 'giy-meli-y-im.', { stem: 'giy', skill: 'ask', hint: ['“What should I wear?”', '«ماذا ينبغي أن ألبس؟»'] }],
  ['mc', 'Burası çok sessiz. Herkes tatilde ___.', ['olmalı', 'olmalısın', 'olmamalı mı'], 0, 'A conclusion.', 'استنتاج.', { skill: 'guess', hint: ['Why is it so quiet?', 'لماذا الهدوء؟'], no: { 'olmalısın': ['That is “you”.', 'هذه «أنت».'], 'olmamalı mı': ['That is a question.', 'هذا سؤال.'] } }],
  ['mc', 'Annenin doğum günü. Çiçek ___!', ['almalısın', 'almamalısın', 'almalı mı'], 0, 'Of course you should.', 'بالطبع ينبغي.', { skill: 'form', hint: ['A birthday!', 'عيد ميلاد!'], no: { 'almamalısın': ['Poor mother!', 'مسكينة الأم!'], 'almalı mı': ['That asks about somebody else.', 'هذه تسأل عن شخص آخر.'] } }],
  ['fill', 'Bu suyu iç___yiz, temiz değil.', 'memeli', 'shouldn’t', 'iç-me-meli-yiz.', 'iç-me-meli-yiz.', { stem: 'iç', skill: 'neg', hint: ['The water isn’t clean.', 'الماء غير نظيف.'] }]
],
practice: [
  ['fill', 'Hocam, hangi kitabı al___? (ben)', 'malıyım', 'should, ben', 'al-malı-y-ım.', 'al-malı-y-ım.', { stem: 'al', skill: 'ask' }],
  ['fill', 'Çocuklar bu kadar geç yat___.', 'mamalı|mamalılar', 'shouldn’t, they', 'yat-ma-malı.', 'yat-ma-malı.', { stem: 'yat', skill: 'neg' }],
  ['do', 'Turn the order into advice (sen)', 'حوّل الأمر إلى نصيحة', 'Dinlen!', 'Dinlenmelisin.|Bence dinlenmelisin.|Biraz dinlenmelisin.', 'dinlen + melisin.', 'dinlen + melisin.', { skill: 'form' }],
  ['do', 'Turn the order into advice (siz)', 'حوّل الأمر إلى نصيحة', 'Acele etmeyin!', 'Acele etmemelisiniz.', 'et-me-melisiniz.', 'et-me-melisiniz.', { skill: 'neg' }],
  ['do', 'Make it a yes / no question (ben)', 'اجعلها سؤال نعم / لا', 'Onu aramalıyım.', 'Onu aramalı mıyım?', 'ara-malı mıyım?', 'ara-malı mıyım?', { skill: 'ask' }],
  ['tr', 'What should I do?', 'ماذا ينبغي أن أفعل؟', 'Ne yapmalıyım?|Ben ne yapmalıyım?', { skill: 'ask' }],
  ['tr', 'You should sleep more. (sen)', 'ينبغي أن تنام أكثر.', 'Daha çok uyumalısın.|Daha fazla uyumalısın.|Sen daha çok uyumalısın.', { skill: 'form' }],
  ['tr', 'He must be at home. (a guess)', 'لا بد أنه في البيت.', 'Evde olmalı.|O evde olmalı.', { skill: 'guess' }],
  ['fix', 'Sen daha çok okumalı.', 'Sen daha çok okumalısın.|Daha çok okumalısın.', 'sen needs -sın.', '‏sen تحتاج ‎-sın.', { skill: 'form' }],
  ['fix', 'Bu ilacı almalı değilsin.', 'Bu ilacı almamalısın.', 'Verbs take -ma, not değil.', 'الأفعال تأخذ ‎-ma لا değil.', { skill: 'neg' }],
  ['build', 'biz / çocuklar / daha çok / vakit / ayır-', 'Çocuklara daha çok vakit ayırmalıyız.|Biz çocuklara daha çok vakit ayırmalıyız.', 'Say that we should give children more time.', 'قل إنه ينبغي أن نخصص للأطفال وقتًا أكثر.', { skill: 'form' }]
],
dictation: [['Ne yapmalıyım?', 'What should I do?', 'ماذا ينبغي أن أفعل؟'], ['Akşam kahve içmemelisin.', 'You shouldn’t drink coffee in the evening.', 'ينبغي ألا تشرب القهوة مساءً.'], ['Bu filmi mutlaka izlemelisiniz.', 'You really should see this film.', 'ينبغي حتمًا أن تشاهدوا هذا الفيلم.']],
readMore: [
  ['mc', 'What has really improved by Sunday?', [['his habits: stairs, sleep', 'عاداته: الدرج والنوم'], ['his weight, a lot', 'وزنه كثيرًا'], ['his boss’s mood', 'مزاج مديره']], 0, 'No lift, no fridge at midnight, better sleep.', 'لا مصعد ولا ثلاجة منتصف الليل ونوم أفضل.', { plain: true, pr: 'ما الذي تحسن فعلًا يوم الأحد؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', '“Yarın başlıyorum” is funny because …', [['he keeps putting it off', 'يؤجل دائمًا'], ['tomorrow is Sunday', 'غدًا الأحد'], ['he has no börek', 'ليس عنده بورك']], 0, 'The diary began with “Bugün yeni bir hayat başlıyor!”', 'بدأت اليوميات بـ ‏“Bugün yeni bir hayat başlıyor!”', { plain: true, pr: '\u200e“Yarın başlıyorum”\u200e مضحكة لأنه …', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Write one sentence per diary day, and Emre’s conclusion with -mAlIyIz.', 'أغلق النص. اكتب جملة عن كل يوم في اليوميات وخلاصة إمره بـ ‎-mAlIyIz.'], model: 'Pazartesi diyete başladı ama pasta yedi. Çarşamba çok yavaş yedi ve toplantıya geç kaldı. Cuma spor yaptı, kasları ağrıdı. Pazar şunu anladı: Küçük adımlar atmalıyız.' },
mission: { title: ['Dear friend, you should …', 'صديقي العزيز، ينبغي أن …'], task: ['A friend is moving to the town where you live. Give six pieces of advice: what to do and what not to do. Aloud first, then in writing.', 'صديق سينتقل إلى مدينتك. قدم له ست نصائح: ما ينبغي وما لا ينبغي. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['Home and transport', 'السكن والمواصلات'], ['People: how to get to know them', 'الناس: كيف يتعرف عليهم'], ['Two things not to do: -mAmAlI', 'شيئان لا ينبغي فعلهما: ‎-mAmAlI'], ['One thing with mutlaka', 'شيء مع mutlaka'], ['A guess: … olmalısın', 'تخمين: ‏… olmalısın']],
  model: 'Sevgili Yunus, çok heyecanlı olmalısın! İzmir’e gelmeden önce kalın bir kazak almalısın, kışlar serin. Metroya yakın bir ev bulmalısın. Komşularına ilk gün selam vermelisin. Yazın öğlen dışarı çıkmamalısın, hava çok sıcak oluyor. İlk eve hemen “evet” dememelisin, birkaç eve bakmalısın. Akşam sahilde yürümeyi de mutlaka denemelisin!' },
aloud: ['Ne yapmalıyım?', 'Daha çok dinlenmelisin.', 'Kızgınken yazmamalısın.', 'Işıklar yanıyor, evde olmalı.'],
auto: { min: 50, need: [['any', 3, 'malısın|melisin|malısınız|melisiniz|malıyız|meliyiz|mamalısın|memelisin|malıyım|meliyim', '-mAlI three times', '‎-mAlI ثلاث مرات'], ['any', 1, 'mutlaka|bence', 'mutlaka, bence', 'mutlaka, bence']] },
slips: [
  { who: 'ar', bad: 'Lazım sen gitmelisin.', good: 'Gitmelisin.', why: ['One “should” is enough.', '«ينبغي» واحدة تكفي.'] },
  { who: 'en', bad: 'Sen gitmeli.', good: 'Gitmelisin.', why: ['“Should” never changes; -meli needs a person.', '‎-meli تحتاج إلى شخص.'] },
  { who: 'all', bad: 'Gitmelisin mi?', good: 'Gitmeli misin?', why: ['The person goes on mi.', 'الشخص على mi.'] },
  { who: 'all', bad: 'Anneanne, dinlenmelisin!', good: 'Anneanne, biraz dinlenebilirsin.', why: ['To older people -melisin can sound like a lesson.', 'مع الكبار قد تبدو ‎-melisin كأنها درس.'] }
],
test: [
  ['suf', 'Sınıfta sessiz ol___.', 'malısınız', ['malısınız', 'melisiniz', 'malıyım', 'mamalısınız'], 'ol: o, so -malı; siz.', 'ol: حركة o إذن ‎-malı؛ ‏siz.', { stem: 'ol', skill: 'form', no: { 'malıyım': ['The teacher speaks to the class.', 'المعلم يخاطب الصف.'], 'mamalısınız': ['A teacher who wants noise?', 'معلم يريد الضجيج؟'] } }],
  ['mc', 'Bu bilgiyi kimseye ___, bu bir sır!', ['söylememelisin', 'söylemelisin', 'söylemeli misin'], 0, 'A secret: shouldn’t.', 'سر: ينبغي ألا.', { skill: 'neg' }],
  ['mc', 'Telefonu açmıyor, toplantıda ___.', ['olmalı', 'olmalıyız', 'olmamalıyım'], 0, 'A conclusion about him.', 'استنتاج عنه.', { skill: 'guess' }],
  ['fill', 'Biz bu soruna bir çözüm bul___.', 'malıyız', 'should, biz', 'bul-malı-y-ız.', 'bul-malı-y-ız.', { stem: 'bul', skill: 'form' }],
  ['do', 'Turn the order into advice (sen)', 'حوّل الأمر إلى نصيحة', 'Korkma!', 'Korkmamalısın.|Bence korkmamalısın.', 'kork-ma-malısın.', 'kork-ma-malısın.', { skill: 'neg' }],
  ['do', 'Ask for advice about it (ben)', 'اطلب النصيحة بشأنه', 'beklemek', 'Beklemeli miyim?', 'bekle-meli miyim?', 'bekle-meli miyim?', { skill: 'ask' }],
  ['tr', 'We should start now.', 'ينبغي أن نبدأ الآن.', 'Şimdi başlamalıyız.|Biz şimdi başlamalıyız.', { skill: 'form' }],
  ['tr', 'You shouldn’t eat so much sugar. (sen)', 'ينبغي ألا تأكل كل هذا السكر.', 'Bu kadar çok şeker yememelisin.|Bu kadar şeker yememelisin.|O kadar çok şeker yememelisin.|Çok şeker yememelisin.', { skill: 'neg' }],
  ['fix', 'Ne almalıyım mı?', 'Ne almalıyım?', 'ne asks already.', '‏ne هي السؤال.', { skill: 'ask' }],
  ['fix', 'Biz daha dikkatli olmalı.', 'Biz daha dikkatli olmalıyız.|Daha dikkatli olmalıyız.', 'biz: -yız.', '‏biz: ‎-yız.', { skill: 'form' }]
],
recall: [['What should I do?', 'ماذا ينبغي أن أفعل؟', 'Ne yapmalıyım?'], ['You should rest. (sen)', 'ينبغي أن تستريح.', 'Dinlenmelisin.'], ['You shouldn’t go. (sen)', 'ينبغي ألا تذهب.', 'Gitmemelisin.'], ['Should I wait?', 'هل ينبغي أن أنتظر؟', 'Beklemeli miyim?'], ['You really should read this book. (siz)', 'ينبغي حتمًا أن تقرؤوا هذا الكتاب.', 'Bu kitabı mutlaka okumalısınız.'], ['He must be at home.', 'لا بد أنه في البيت.', 'Evde olmalı.'], ['We should take small steps.', 'ينبغي أن نخطو خطوات صغيرة.', 'Küçük adımlar atmalıyız.']],
skills: { form: ['should', 'ينبغي'], neg: ['shouldn’t', 'ينبغي ألا'], ask: ['asking for advice', 'طلب النصيحة'], guess: ['he must be …', 'لا بد أنه …'] }
});
