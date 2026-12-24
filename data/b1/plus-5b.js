/* B1 · 5B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b1-5b', {
tag: 'b1-saydi', min: 95, sittings: 3,
can: [['Say “if only I had …”', 'أن تقول «ليتني كنت …»'], ['Imagine a different past', 'أن تتخيل ماضيًا آخر'], ['Tell a wish from a regret', 'أن تميز الأمنية من الندم'], ['Comfort somebody', 'أن تواسي شخصًا']],
warm: [
  ['b1-sa', ['tr', 'I wish you’d come. (sen)', 'ليتك تأتي.', 'Keşke gelsen.|Keşke sen gelsen.']],
  ['b1-maliydi', ['fill', 'Dün seni ara___.', 'malıydım', 'should have, ben', 'ara-malı-ydı-m.', 'ara-malı-ydı-m.', { stem: 'ara' }]],
  ['a2-idi', ['mc', 'Dün evde ___. (biz)', ['ydik', 'değildik', 'değiliz'], 1, 'we were not.', 'لم نكن.', { no: { 'ydik': ['The ending is not a word of its own.', 'اللاحقة ليست كلمة مستقلة.'], 'değiliz': ['That is today.', 'هذه اليوم.'] } }]]
],
intro: {
  title: 'Keşke haritaya baksaydık', en: 'If only we had looked at the map', ar: 'ليتنا نظرنا إلى الخريطة',
  scene: ['Evening in the forest. Selin and Kerem have been walking in circles for two hours.', 'مساء في الغابة. سيلين وكرم يمشيان في دوائر منذ ساعتين.'],
  lines: [
    ['Selin', 'Bu ağacı üçüncü kez görüyorum. Kaybolduk!', 'This is the third time I’ve seen this tree. We’re lost!', 'أرى هذه الشجرة للمرة الثالثة. لقد ضعنا!'],
    ['Kerem', 'Keşke haritaya baksaydık.', 'If only we had looked at the map.', 'ليتنا نظرنا إلى الخريطة.'],
    ['Selin', 'Keşke “Ben yolu biliyorum” demeseydin!', 'If only you hadn’t said “I know the way”!', 'ليتك لم تقل «أنا أعرف الطريق»!'],
    ['Kerem', 'Telefonumu şarj etseydim şimdi birini arardık.', 'If I had charged my phone we would call someone now.', 'لو شحنت هاتفي لاتصلنا الآن بأحد.'],
    ['Selin', 'Neyse, olan oldu. Bak, orada bir ışık var!', 'Never mind, what’s done is done. Look, there’s a light over there!', 'لا بأس، ما حدث قد حدث. انظر، هناك ضوء!'],
    ['Kerem', 'Bir çay bahçesi! Kaybolmasaydık burayı hiç bulmazdık.', 'A tea garden! If we hadn’t got lost we would never have found this place.', 'مقهى حديقة! لو لم نضِع لما وجدنا هذا المكان أبدًا.']
  ],
  notice: [
    ['mc', '“Keşke haritaya baksaydık.” Did they look at it?', [['No', 'لا'], ['Yes', 'نعم'], ['They are looking now', 'ينظرون الآن']], 0, '-saydı: too late, it did not happen.', '‎-saydı: فات الأوان ولم يحدث.', { plain: true, pr: '\u200e“Keşke haritaya baksaydık.”\u200e هل نظروا إليها؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Kerem neden kimseyi arayamıyor?', ['Telefonunun şarjı yok.', 'Telefonu evde.', 'Telefonu kayıp.'], 0, '“Telefonumu şarj etseydim …”', '«Telefonumu şarj etseydim …»']
  ]
},
rules: [
  { h: ['If only I had: keşke … -sAydI', 'ليتني كنت: ‏keşke … -sAydI'],
    p: [['Add the past to -sA: gitse + ydi + m → gitseydim. Keşke gitseydim, if only I had gone. You did not go, and it is too late. Persons: -ydım, -ydın, -ydı, -ydık, -ydınız; onlar: gitselerdi.', 'أضف الماضي إلى ‎-sA: ‏gitse + ydi + m ← gitseydim.‎ ‏Keşke gitseydim ليتني ذهبت. لم تذهب وقد فات الأوان. الضمائر: ‎-ydım, -ydın, -ydı, -ydık, -ydınız؛ ‏onlar: gitselerdi.']],
    parts: [[[['dinle', 's', 'listen', 'يستمع'], ['se', 't', 'if only', 'ليت'], ['ydi', 't', 'then', 'آنذاك'], ['m', 'e', 'I', 'أنا']], '(keşke) if only I had listened', '(keşke) ليتني استمعت']],
    build: { ends: ['saydım', 'seydim'], words: [['al', 'saydım'], ['gel', 'seydim'], ['sor', 'saydım'], ['söyle', 'seydim'], ['uyu', 'saydım'], ['gör', 'seydim']] },
    check: [['mc', 'Bilet kalmadı! Keşke dün ___.', ['alsaydık', 'alsak', 'aldık'], 0, 'Yesterday is over.', 'أمس انتهى.', { skill: 'regret', no: { 'alsak': ['That is a wish for now or later.', 'هذه أمنية للآن أو لما بعد.'], 'aldık': ['Then you have tickets.', 'عندها لديكم تذاكر.'] } }]] },
  { h: ['Wish or regret?', 'أمنية أم ندم؟'],
    p: [['Keşke gelse: he can still come. Keşke gelseydi: he did not come, it is over. Look for dün, geçen, o gün.', '‏Keşke gelse: ما زال بإمكانه المجيء. ‏Keşke gelseydi: لم يأتِ وانتهى الأمر. ابحث عن dün, geçen, o gün.']],
    pair: [['Keşke yarın gelsen.', 'I wish you’d come tomorrow.', 'ليتك تأتي غدًا.'], ['Keşke dün gelseydin.', 'If only you had come yesterday.', 'ليتك أتيت أمس.']],
    check: [['mc', 'Sınav yarın. Keşke kolay ___.', ['olsa', 'olsaydı', 'oldu'], 0, 'Tomorrow: still a wish.', 'غدًا: ما زالت أمنية.', { skill: 'when', no: { 'olsaydı': ['The exam has not happened yet.', 'لم يحن الامتحان بعد.'], 'oldu': ['Tomorrow is not past.', 'غدًا ليس ماضيًا.'] } }]] },
  { h: ['A different past: -sAydI … -(A/I)rdI', 'ماضٍ آخر: ‎-sAydI … -(A/I)rdI'],
    p: [['First half -sAydI, second half: aorist + past. Bilseydim gelirdim, if I had known I would have come. Not: gelmezdim. Persons again -dım, -dın, -dı, -dık, -dınız.', 'النصف الأول ‎-sAydI والثاني: المضارع العام + الماضي. ‏Bilseydim gelirdim لو علمت لأتيت. والنفي: ‏gelmezdim.‎ والضمائر أيضًا ‎-dım, -dın, -dı, -dık, -dınız.']],
    parts: [[[['gel', 's', 'come', 'يأتي'], ['ir', 't', 'would', 'كان سـ'], ['di', 't', 'then', 'آنذاك'], ['m', 'e', 'I', 'أنا']], 'I would have come', 'لأتيت']],
    table: { head: ['+', '−'], rows: [['alırdım', 'almazdım'], ['gelirdin', 'gelmezdin'], ['olurdu', 'olmazdı'], ['beklerdik', 'beklemezdik'], ['sorardınız', 'sormazdınız']] },
    check: [['mc', 'Erken kalksaydın otobüsü ___.', ['kaçırmazdın', 'kaçırmazsın', 'kaçırırdın'], 0, 'You would not have missed it.', 'لما فاتتك.', { skill: 'past', no: { 'kaçırmazsın': ['The past is missing.', 'ينقص الماضي.'], 'kaçırırdın': ['Getting up early helps!', 'الاستيقاظ مبكرًا يفيد!'] } }]] },
  { h: ['With nouns, var and yok', 'مع الأسماء و var و yok'],
    p: [['olsaydı, olmasaydı: Param olsaydı alırdım. Sen olmasaydın bunu yapamazdım, without you I couldn’t have done this.', '‏olsaydı, olmasaydı: ‏Param olsaydı alırdım.‎ ‏Sen olmasaydın bunu yapamazdım لولاك لما استطعت فعل هذا.']],
    check: [['mc', 'Şemsiyem ___ ıslanmazdım.', ['olsaydı', 'olsaydım', 'vardı'], 0, 'My umbrella: it.', 'مظلتي: هي.', { skill: 'past', no: { 'olsaydım': ['Then you are the umbrella.', 'عندها تكون أنت المظلة.'], 'vardı': ['Then you had one.', 'عندها كانت معك.'] } }]] },
  { h: ['Comforting', 'المواساة'],
    p: [['Olan oldu, what’s done is done. Üzülme. Bir dahaki sefere. Herkes hata yapar. İyi ki … turns the thought round: İyi ki kaybolduk, good thing we got lost.', '‏Olan oldu ما حدث قد حدث. ‏Üzülme.‎ ‏Bir dahaki sefere.‎ ‏Herkes hata yapar.‎ أما iyi ki فتقلب الفكرة: ‏İyi ki kaybolduk من حسن الحظ أننا ضعنا.']],
    check: [['mc', '— Keşke o lafı etmeseydim. — ___', ['Üzülme, herkes hata yapar.', 'Etmemeliydin!', 'Keşke!'], 0, 'She is sorry already.', 'هي نادمة أصلًا.', { skill: 'comfort', no: { 'Etmemeliydin!': ['That judges her once more.', 'هذه تحكم عليها مرة أخرى.'], 'Keşke!': ['That makes it worse.', 'هذه تزيد الأمر سوءًا.'] } }]] }
],
graded: [
  { h: ['1. Regret', '1. الندم'], ex: [['Keşke seni dinleseydim.', 'If only I had listened to you.', 'ليتني استمعت إليك.'], ['Keşke sana bağırmasaydım.', 'I wish I hadn’t shouted at you.', 'ليتني لم أصرخ عليك.'], ['Keşke o gün orada olsaydın.', 'If only you had been there that day.', 'ليتك كنت هناك ذلك اليوم.']] },
  { h: ['2. Would (not) have', '2. لكان / لما كان'], ex: [['Bilseydim söylerdim.', 'If I had known I would have said so.', 'لو علمت لقلت.'], ['Sen aramasaydın uyanmazdım.', 'If you hadn’t called I wouldn’t have woken up.', 'لو لم تتصل لما استيقظت.']] },
  { h: ['3. Questions', '3. أسئلة'], ex: [['Onun yerinde olsaydın ne yapardın?', 'What would you have done in his place?', 'ماذا كنت ستفعل لو كنت مكانه؟'], ['Türkiye’ye gelmeseydin nereye giderdin?', 'Where would you have gone if you hadn’t come to Türkiye?', 'أين كنت ستذهب لو لم تأتِ إلى تركيا؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Keşke o evi alsaydık. Şimdi çok pahalı!', 'If only we had bought that flat. Now it’s so expensive!', 'ليتنا اشترينا ذلك البيت. هو الآن غالٍ جدًا!'], ['— Alsaydık her ay çok para öderdik.', 'If we had, we would have paid a lot every month.', 'لو اشتريناه لدفعنا كثيرًا كل شهر.'], ['— Doğru. Belki tatile gidemezdik.', 'True. Perhaps we couldn’t have gone on holiday.', 'صحيح. ربما لم نكن لنستطيع السفر.'], ['— İyi ki almadık o zaman!', 'Then it’s good that we didn’t!', 'إذن من حسن الحظ أننا لم نشترِه!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['O öğretmenle tanışmasaydım bugün belki başka bir meslek yapardım.', 'If I hadn’t met that teacher I might have a different job today.', 'لو لم ألتقِ بذلك المعلم لربما كنت أعمل اليوم في مهنة أخرى.'], ['Keşke dedem yaşarken ona gençliğini sorsaydım, şimdi bu hikâyeleri kimse bilmiyor.', 'If only I had asked my grandfather about his youth while he was alive; now nobody knows those stories.', 'ليتني سألت جدي عن شبابه وهو حي؛ الآن لا أحد يعرف تلك القصص.']] }
],
later: ['-(A/I)rdI alone also tells old habits: Dedem bize masal anlatırdı, Grandpa used to tell us stories. That comes in C1; here you need it only after -sAydI.', 'وتدل ‎-(A/I)rdI وحدها على عادات قديمة: ‏Dedem bize masal anlatırdı كان جدي يحكي لنا الحكايات. هذا يأتي في C1، وتحتاجها هنا بعد ‎-sAydI فقط.', [['anlat', 's', 'tell', 'يحكي'], ['ır', 't', 'used to', 'كان'], ['dı', 't', 'then', 'آنذاك']]],
coreNote: ['Words about feelings that stay.', 'كلمات عن مشاعر تبقى.'],
core: [
  { h: ['Feelings', 'مشاعر'], w: [['iç çekmek', [['içini çekti', 'he sighed', 'تنهد']], [['derin bir iç çekmek', 'to sigh deeply', 'يتنهد بعمق']]], ['öfkelenmek', [['öfkelendim', 'I got furious', 'غضبت بشدة']], [['birine öfkelenmek', 'to get furious with somebody', 'يغضب من أحد']]], ['karamsarlık', [['karamsar', 'pessimistic', 'متشائم']], [['karamsarlığa kapılmak', 'to give in to pessimism', 'يستسلم للتشاؤم']]]] },
  { h: ['Growing', 'النضج'], w: [['olgunlaşmak', [['olgunlaştı', 'he matured', 'نضج']], [['hatalarla olgunlaşmak', 'to mature through mistakes', 'النضج بالأخطاء']]], ['vicdan muhasebesi', [['vicdanım rahat', 'my conscience is clear', 'ضميري مرتاح']], [['vicdan muhasebesi yapmak', 'to do some soul-searching', 'محاسبة النفس']]], ['hâlsiz kalmak', [['hâlsizim', 'I feel weak', 'أشعر بالوهن']], [['açlıktan hâlsiz kalmak', 'to be weak with hunger', 'يضعف من الجوع']]]] }
],
extra: [['olan oldu', 'what’s done is done', 'ما حدث قد حدث'], ['iyi ki', 'luckily, good thing that', 'من حسن الحظ أن'], ['neyse', 'never mind, anyway', 'لا بأس، على أي حال'], ['pişman olmak', 'to regret', 'يندم'], ['kaybolmak', 'to get lost', 'يضيع'], ['şarj etmek', 'to charge', 'يشحن'], ['yerinde olmak', 'to be in somebody’s place', 'أن يكون مكان أحد'], ['fırsat', 'opportunity', 'فرصة']],
guided: [
  ['match', [['Keşke gelse.', 'I wish he’d come. · ليته يأتي.'], ['Keşke gelseydi.', 'If only he had come. · ليته أتى.'], ['Gelmeliydi.', 'He should have come. · كان ينبغي أن يأتي.'], ['Gelse bile …', 'Even if he comes … · حتى لو أتى …'], ['İyi ki geldi.', 'Good thing he came. · من حسن الحظ أنه أتى.']], 'Match the sentence with its meaning.', 'صل الجملة بمعناها.'],
  ['suf', 'Keşke o kadar para harcama___. (ben)', 'saydım', ['saydım', 'seydim', 'sam', 'dım'], 'harcama: a; it is over.', 'harcama: حركة a؛ انتهى الأمر.', { stem: 'harcama', skill: 'regret', hint: ['The money has gone already.', 'المال ذهب أصلًا.'], see: ['Keşke sana bağırmasaydım.', 'I wish I hadn’t shouted at you.', 'ليتني لم أصرخ عليك.'], no: { 'sam': ['That is for now or later.', 'هذه للآن أو لما بعد.'], 'dım': ['That says you did not spend it.', 'هذه تعني أنك لم تنفقه.'] } }],
  ['mc', 'Maç cumartesi günü. Keşke biz ___.', ['kazansak', 'kazansaydık', 'kazandık'], 0, 'Saturday is still to come.', 'السبت لم يأتِ بعد.', { skill: 'when', hint: ['Has the match been played?', 'هل لُعبت المباراة؟'], no: { 'kazansaydık': ['Then the match is over and lost.', 'عندها انتهت المباراة وخسرتم.'], 'kazandık': ['Too early!', 'ما زال الوقت مبكرًا!'] } }],
  ['order', 'Sen yardım etmeseydin işimi bitiremezdim.', 'If you hadn’t helped I couldn’t have finished my work.', 'لو لم تساعدني لما استطعت إنهاء عملي.', { hint: ['Who, the unreal condition, then the result.', 'من، الشرط غير الواقع، ثم النتيجة.'] }],
  ['fill', 'Numaranı bilseydim seni ara___.', 'rdım', 'would have, ben', 'ara-r-dı-m.', 'ara-r-dı-m.', { skill: 'past', hint: ['Aorist of aramak, then the past.', 'المضارع العام من aramak ثم الماضي.'] }],
  ['mc', 'Tuz koysaydın yemek daha lezzetli ___.', ['olurdu', 'olur', 'olsaydı'], 0, 'It would have been.', 'لكان.', { skill: 'past', hint: ['The second half has its own form.', 'للنصف الثاني صيغته الخاصة.'], no: { 'olur': ['The past is missing.', 'ينقص الماضي.'], 'olsaydı': ['That is the form of the first half.', 'هذه صيغة النصف الأول.'] } }],
  ['fill', 'Sen olma___ çok sıkılırdım.', 'saydın', 'without you', 'olma-sa-ydı-n.', 'olma-sa-ydı-n.', { stem: 'olma', skill: 'past', hint: ['“If you hadn’t been there”', '«لو لم تكن هناك»'] }],
  ['mc', 'Arkadaşın yanlış trene bindi ve çok üzgün. Ne dersin?', ['Olan oldu, bir sonraki trene bineriz.', 'Keşke doğru trene binseydin.', 'Dikkat etmeliydin!'], 0, 'A way forward.', 'مخرج إلى الأمام.', { skill: 'comfort', hint: ['What helps him now?', 'ما الذي يساعده الآن؟'], no: { 'Keşke doğru trene binseydin.': ['He knows that.', 'هو يعرف ذلك.'], 'Dikkat etmeliydin!': ['That is criticism.', 'هذا نقد.'] } }]
],
practice: [
  ['do', 'Say your regret with keşke', 'عبّر عن ندمك بـ keşke', 'Sana inanmadım.', 'Keşke sana inansaydım.|Keşke ben sana inansaydım.', 'inan-saydım.', 'inan-saydım.', { skill: 'regret' }],
  ['do', 'Say your regret with keşke', 'عبّر عن ندمك بـ keşke', 'O filmi izledim. Çok kötüydü.', 'Keşke o filmi izlemeseydim.|Keşke izlemeseydim.', 'izle-me-seydim.', 'izle-me-seydim.', { skill: 'regret' }],
  ['do', 'Imagine it differently: -sAydI … -(A/I)rdI (ben)', 'تخيّل العكس: ‎-sAydI … -(A/I)rdI', 'Hastaydım. Partiye gelmedim.', 'Hasta olmasaydım partiye gelirdim.|Ben hasta olmasaydım partiye gelirdim.', 'olmasaydım … gelirdim.', '‏olmasaydım … gelirdim.', { skill: 'past' }],
  ['fill', 'Keşke bize haber ver___. (siz)', 'seydiniz', 'if only, siz', 'ver-se-ydiniz.', 'ver-se-ydiniz.', { stem: 'ver', skill: 'regret' }],
  ['fill', 'Param olsaydı o arabayı al___.', 'ırdım', 'would have, ben', 'al-ır-dı-m.', 'al-ır-dı-m.', { stem: 'al', skill: 'past' }],
  ['tr', 'If only I had asked you. (sen)', 'ليتني سألتك.', 'Keşke sana sorsaydım.|Keşke ben sana sorsaydım.', { skill: 'regret' }],
  ['tr', 'If you had come we would have been very happy. (sen)', 'لو أتيت لسعدنا كثيرًا.', 'Gelseydin çok mutlu olurduk.|Sen gelseydin çok mutlu olurduk.|Gelseydin çok sevinirdik.|Sen gelseydin çok sevinirdik.', { skill: 'past' }],
  ['tr', 'What’s done is done.', 'ما حدث قد حدث.', 'Olan oldu.', { skill: 'comfort' }],
  ['fix', 'Keşke geçen hafta arasan.', 'Keşke geçen hafta arasaydın.', 'Last week is over.', 'الأسبوع الماضي انتهى.', { skill: 'when' }],
  ['fix', 'Hızlı koşsaydık yetişiriz.', 'Hızlı koşsaydık yetişirdik.', 'yetişir-di-k.', 'yetişir-di-k.', { skill: 'past' }],
  ['build', 'siz / daha erken / çık- / biz / bekle- (−) (-sAydI … -mAzdI)', 'Siz daha erken çıksaydınız biz beklemezdik.|Daha erken çıksaydınız beklemezdik.|Siz daha erken çıksaydınız beklemezdik.|Daha erken çıksaydınız biz beklemezdik.', 'They left late and you had to wait.', 'خرجوا متأخرين فاضطررتم للانتظار.', { skill: 'past' }]
],
dictation: [['Keşke seni dinleseydim.', 'If only I had listened to you.', 'ليتني استمعت إليك.'], ['Bilseydim gelirdim.', 'If I had known I would have come.', 'لو علمت لأتيت.'], ['Sen olmasaydın yapamazdım.', 'Without you I couldn’t have done it.', 'لولاك لما استطعت.']],
readMore: [
  ['mc', 'What does the artist want with the second box?', [['People should act today', 'أن يتصرف الناس اليوم'], ['She wants more sad letters', 'تريد رسائل حزينة أكثر'], ['The first box was full', 'امتلأ الصندوق الأول']], 0, '“‘Keşke’den sonra ‘o zaman bugün’ …”', '«‘Keşke’den sonra ‘o zaman bugün’ …»', { plain: true, pr: 'ماذا تريد الفنانة بالصندوق الثاني؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', '“Pişmanlık bir pusuladır.” What does a pusula do?', [['It shows the way', 'تدل على الطريق'], ['It heals', 'تشفي'], ['It closes doors', 'تغلق الأبواب']], 0, 'The text explains it: “yolu gösterir”.', 'يشرحها النص: ‏“yolu gösterir”.', { plain: true, pr: '\u200e“Pişmanlık bir pusuladır.”\u200e ماذا تفعل pusula؟', ask: ['A word in its context', 'كلمة في سياقها'] }]
],
summary: { task: ['Close the text. What does each of the three letter writers regret? One sentence each with keşke.', 'أغلق النص. على ماذا يندم كل من كتّاب الرسائل الثلاث؟ جملة لكل واحد بـ keşke.'], model: 'Birincisi “Keşke babamın telefonunu açsaydım” diyor. İkincisi “Keşke mektubu Nalan’a verseydim” diyor. Üçüncüsü “Keşke piyanoyu bırakmasaydım” diyor ama altmış yaşında yeniden başlamış.' },
mission: { title: ['One small coincidence', 'مصادفة صغيرة'], task: ['Tell about a small event that changed your life. What would have happened without it? Aloud first, then in writing.', 'احكِ عن حدث صغير غيّر حياتك. ماذا كان سيحدث لولاه؟ بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['What happened, where, when', 'ماذا حدث وأين ومتى'], ['Two sentences: -sAydI … -(A/I)rdI', 'جملتان: ‎-sAydI … -(A/I)rdI'], ['One with olmasaydı', 'جملة مع olmasaydı'], ['One regret, or one iyi ki', 'ندم واحد أو iyi ki واحدة'], ['What you do today', 'ماذا تفعل اليوم']],
  model: 'İki yıl önce kütüphanede yanlış masaya oturdum. Masada bir Türkçe kitabı vardı, sahibi de Elif’ti. O gün kütüphane kalabalık olmasaydı başka bir masaya otururdum ve Elif’le hiç tanışmazdık. O bana ilk Türkçe kelimelerimi öğretti. Onunla tanışmasaydım belki Türkiye’ye gelmezdim. Keşke o kitabın fotoğrafını çekseydim! Ama iyi ki yanlış masaya oturdum. Bugün Elif’i arayıp ona teşekkür edeceğim.' },
aloud: ['Keşke seni dinleseydim.', 'Bilseydim gelirdim.', 'Sen olmasaydın yapamazdım.', 'Olan oldu, üzülme.'],
auto: { min: 55, need: [['any', 2, 'saydı|seydi|salardı|selerdi', '-sAydI twice', '‎-sAydI مرتين'], ['any', 1, 'rdım|rdi|rdı|rdu|rdü|zdım|zdim|zdı|zdi|rdik|zdık|zdik', '-(A/I)rdI / -mAzdI', '‎-(A/I)rdI / -mAzdI']] },
slips: [
  { who: 'ar', bad: 'Keşke ben dün geldim.', good: 'Keşke dün gelseydim.', why: ['“Laytanī ataytu” uses a plain past; Turkish needs -seydim.', '«ليتني أتيت» بالماضي البسيط، والتركية تحتاج ‎-seydim.'] },
  { who: 'en', bad: 'Bilseydim gelseydim.', good: 'Bilseydim gelirdim.', why: ['“Had” and “would have” are two different forms.', '«لو علمت» و«لأتيت» صيغتان مختلفتان.'] },
  { who: 'all', bad: 'Keşke dün gelse.', good: 'Keşke dün gelseydi.', why: ['Yesterday is over: -seydi.', 'أمس انتهى: ‎-seydi.'] },
  { who: 'all', bad: 'gitsedim', good: 'gitseydim', why: ['-se ends in a vowel: y.', 'تنتهي ‎-se بحركة: ‏y.'] }
],
test: [
  ['suf', 'Keşke o gün evden çık___. (biz)', 'saydık', ['saydık', 'seydik', 'sak', 'tık'], 'çık: ı → a; it is over.', 'çık: حركة ı ← ‏a؛ انتهى الأمر.', { stem: 'çık', skill: 'regret', no: { 'sak': ['That is for now or later.', 'هذه للآن أو لما بعد.'], 'tık': ['Then you did go out.', 'عندها خرجتم فعلًا.'] } }],
  ['mc', 'Daha dikkatli sürseydi kaza ___.', ['olmazdı', 'olmaz', 'olurdu'], 0, 'It would not have happened.', 'لما حدث.', { skill: 'past' }],
  ['mc', 'Otobüs hâlâ gelmedi. Keşke hemen ___!', ['gelse', 'gelseydi', 'geldi'], 0, 'It can still come.', 'ما زال بإمكانها المجيء.', { skill: 'when' }],
  ['mc', '“Keşke sana söyleseydim.” What is true?', [['I did not tell you', 'لم أخبرك'], ['I told you', 'أخبرتك'], ['I will tell you', 'سأخبرك']], 0, 'A regret tells the opposite.', 'الندم يدل على العكس.', { plain: true, pr: '\u200e“Keşke sana söyleseydim.”\u200e ما الصحيح؟', skill: 'regret' }],
  ['fill', 'Daha çok çalışsaydın sınavı geç___.', 'erdin', 'would have, sen', 'geç-er-di-n.', 'geç-er-di-n.', { stem: 'geç', skill: 'past' }],
  ['do', 'Say your regret with keşke (biz)', 'عبّر عن ندمكم بـ keşke', 'Fotoğraf çekmedik.', 'Keşke fotoğraf çekseydik.|Keşke biz fotoğraf çekseydik.', 'çek-seydik.', 'çek-seydik.', { skill: 'regret' }],
  ['tr', 'If I were you I would have waited. (sen)', 'لو كنت مكانك لانتظرت.', 'Senin yerinde olsaydım beklerdim.|Yerinde olsaydım beklerdim.|Ben senin yerinde olsaydım beklerdim.', { skill: 'past' }],
  ['tr', 'If only you hadn’t gone. (sen)', 'ليتك لم تذهب.', 'Keşke gitmeseydin.|Keşke sen gitmeseydin.', { skill: 'regret' }],
  ['fix', 'Vaktim olsaydı sana yardım ederim.', 'Vaktim olsaydı sana yardım ederdim.', 'eder-di-m.', 'eder-di-m.', { skill: 'past' }],
  ['mc', '— İşi alamadım. — ___', ['Üzülme, başka fırsatlar da var.', 'Alsaydın iyi olurdu.', 'Keşke alsaydın.'], 0, 'Comfort looks forward.', 'المواساة تنظر إلى الأمام.', { skill: 'comfort' }]
],
recall: [['If only I had listened to you. (sen)', 'ليتني استمعت إليك.', 'Keşke seni dinleseydim.'], ['If I had known I would have come.', 'لو علمت لأتيت.', 'Bilseydim gelirdim.'], ['I wish I hadn’t shouted at you. (sen)', 'ليتني لم أصرخ عليك.', 'Keşke sana bağırmasaydım.'], ['Without you I couldn’t have done it. (sen)', 'لولاك لما استطعت.', 'Sen olmasaydın yapamazdım.'], ['What’s done is done.', 'ما حدث قد حدث.', 'Olan oldu.'], ['Good thing you came! (sen)', 'من حسن الحظ أنك أتيت!', 'İyi ki geldin!'], ['I wish he’d come. (he still can)', 'ليته يأتي. (ما زال ممكنًا)', 'Keşke gelse.']],
skills: { regret: ['regret', 'الندم'], when: ['wish or regret', 'أمنية أم ندم'], past: ['a different past', 'ماضٍ آخر'], comfort: ['comforting', 'المواساة'] }
});
