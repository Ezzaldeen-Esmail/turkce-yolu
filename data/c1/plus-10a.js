/* C1 · 10A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-10a', {
tag: 'c1-degil-degil', min: 85, sittings: 3,
can: [['Say a careful yes: bilmiyor değilim', 'أن تقول «نعم» متحفظة: ‏bilmiyor değilim'], ['Open the door for “but”', 'أن تفتح الباب لـ«لكن»'], ['Say “I am not without hope”', 'أن تقول «لست بلا أمل»'], ['Talk about barter and money', 'أن تتحدث عن المقايضة والمال']],
warm: [
  ['c1-ad-aktarmasi', ['tr', 'The whole hall stood up.', 'وقفت القاعة كلها.', 'Bütün salon ayağa kalktı.|Tüm salon ayağa kalktı.']],
  ['c1-mecaz', ['mc', '“Seni kırmak istemedim.” It means …', [['I didn’t want to hurt you', 'لم أرد أن أجرحك'], ['I didn’t break the glass', 'لم أكسر الكوب'], ['I didn’t want to meet you', 'لم أرد لقاءك']], 0, 'kırmak: to hurt.', '‏kırmak: يجرح مجازًا.', { plain: true, pr: '\u200e“Seni kırmak istemedim.”\u200e تعني …' }]],
  ['c1-misti', ['fill', 'Daha önce hiç kar görme___. (ben)', 'miştim', 'had never', 'görme-miş-ti-m.', 'görme-miş-ti-m.', { stem: 'görme' }]]
],
intro: {
  title: 'Bilmiyor değilim', en: 'It’s not that I don’t know', ar: 'لست جاهلًا بذلك',
  scene: ['Kerem has borrowed money from Bilal again. It’s the end of the month.', 'اقترض كرم مالًا من بلال ثانية. إنها نهاية الشهر.'],
  lines: [
    ['Bilal', 'Bana iki yüz lira borcun var, biliyor musun?', 'You owe me two hundred lira, do you know that?', 'أنت مدين لي بمئتي ليرة، هل تعرف ذلك؟'],
    ['Kerem', 'Bilmiyor değilim …', 'It’s not that I don’t know …', 'لست جاهلًا بذلك …'],
    ['Bilal', 'Yani biliyorsun. Ödemek istemiyor musun?', 'So you do know. Don’t you want to pay?', 'إذن أنت تعرف. ألا تريد أن تدفع؟'],
    ['Kerem', 'İstemiyor değilim, ama cebim başka düşünüyor.', 'It’s not that I don’t want to, but my pocket thinks otherwise.', 'لا أقول إنني لا أريد، لكن جيبي له رأي آخر.'],
    ['Bilal', 'Takas yapalım: Bir hafta bulaşıkları yıka.', 'Let’s barter: wash the dishes for a week.', 'لنتقايض: اغسل الصحون أسبوعًا.'],
    ['Kerem', 'Kötü fikir değil. Yemekleri kim pişirecek?', 'Not a bad idea. Who’s going to cook?', 'ليست فكرة سيئة. مَن سيطبخ؟'],
    ['Bilal', 'Onu da konuşmamış değiliz. Yine sen!', 'It’s not that we haven’t discussed that. You again!', 'لقد تحدثنا في هذا أيضًا. أنت ثانية!']
  ],
  notice: [
    ['mc', '“Bilmiyor değilim.” Does Kerem know?', [['Yes, but he says it with a “but”', 'نعم، لكنه يقولها مع «لكن»'], ['No', 'لا'], ['He isn’t sure', 'ليس متأكدًا']], 0, 'Two negatives make a careful yes.', 'نفيان يصنعان «نعم» متحفظة.', { plain: true, pr: '\u200e“Bilmiyor değilim.”\u200e هل يعرف كرم؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Kerem borcunu nasıl ödeyecek?', ['Bulaşık yıkayarak', 'Bankadan para çekerek', 'Kitap satarak'], 0, '“Bir hafta bulaşıkları yıka.”', '«… bulaşıkları yıka.» بغسل الصحون.']
  ]
},
rules: [
  { h: ['Negative verb + değil + person', 'فعل منفي + ‏değil + الشخص'],
    p: [['bilmiyor değilim, istemiyor değilsin, anlamıyor değiliz. The person stands on değil, never on the verb.', '‏bilmiyor değilim, istemiyor değilsin, anlamıyor değiliz. الشخص على değil لا على الفعل.']],
    parts: [[[['sev', 's', 'love', 'يحب'], ['mi', 'x', 'not', 'لا'], ['yor', 't', 'now', 'الآن'], ['değil', 'x', 'not', 'ليس'], ['im', 'e', 'I', 'أنا']], 'it’s not that I don’t love it', 'لا أقول إنني لا أحبه']],
    check: [['mc', 'Bu parayı ___ değilim ama önce fatura var.', ['istemiyor', 'istemiyorum', 'istiyor'], 0, 'The person is on değil.', 'الشخص على değil.', { skill: 'form', no: { 'istemiyorum': ['The person comes only once.', 'الشخص مرة واحدة فقط.'], 'istiyor': ['Then it means “I don’t want it”.', 'عندها تعني «لا أريدها».'] } }]] },
  { h: ['What it really says', 'ما تقوله حقًا'],
    p: [['Anlıyorum: yes. Anlamıyor değilim: yes, but … It is careful, sometimes a little cool. After it you nearly always hear ama, yalnız or fakat.', '‏Anlıyorum: نعم. ‏Anlamıyor değilim: نعم، لكن … متحفظة وأحيانًا باردة قليلًا. وبعدها تسمع غالبًا ama أو yalnız أو fakat.']],
    pair: [['Seni seviyorum.', 'I love you.', 'أحبك.'], ['Seni sevmiyor değilim …', 'It’s not that I don’t love you … (Oh dear!)', 'لا أقول إنني لا أحبك … (يا ويلي!)']],
    check: [['mc', '“Filmi beğenmiyor değilim.” What will come next?', ['Ama sonu zayıf.', 'Hayatımın en iyi filmi!', 'Hiç beğenmedim.'], 0, 'A “but” is waiting.', 'هناك «لكن» في الانتظار.', { pr: '\u200e“Filmi beğenmiyor değilim.”\u200e ماذا سيأتي بعدها؟', skill: 'tone', no: { 'Hayatımın en iyi filmi!': ['Too warm for this careful form.', 'حارة أكثر من اللازم لهذه الصيغة.'], 'Hiç beğenmedim.': ['He does like it, a little.', 'إنه يعجبه قليلًا.'] } }]] },
  { h: ['Other times: denememiş, gitmeyecek', 'أزمنة أخرى: ‏denememiş, gitmeyecek'],
    p: [['Finished: Denememiş değilim, I have tried. Future: Gitmeyecek değiliz, we will go. -DI cannot stand here.', 'منتهٍ: ‏Denememiş değilim لقد جربت. مستقبل: ‏Gitmeyecek değiliz سنذهب. ولا تأتي ‎-DI هنا.']],
    check: [['mc', 'Bu yolu daha önce ___ değiliz, işe yaramadı.', ['denememiş', 'denemedik', 'denemiş'], 0, 'We did try: -mAmIş değil.', 'لقد جربنا: ‎-mAmIş değil.', { skill: 'form', no: { 'denemedik': ['-DI can’t stand before değil.', '‎-DI لا تأتي قبل değil.'], 'denemiş': ['Then we never tried it.', 'عندها لم نجربه قط.'] } }]] },
  { h: ['Without a verb: yok değil, haksız değil', 'دون فعل: ‏yok değil, haksız değil'],
    p: [['Umudum yok değil: I am not without hope. Haksız değilsin: you’re not wrong. With -sIz words it is very common.', '‏Umudum yok değil: لست بلا أمل. ‏Haksız değilsin: لست على خطأ. وهي شائعة جدًا مع كلمات ‎-sIz.']],
    check: [['mc', '“Tehlikesiz değil.” So it is …', [['a little dangerous', 'خطير قليلًا'], ['quite safe', 'آمن تمامًا'], ['forbidden', 'ممنوع']], 0, 'not without danger', 'ليس بلا خطر', { plain: true, pr: '\u200e“Tehlikesiz değil.”\u200e إذن هو …', skill: 'tone', no: { 'quite safe': ['Two negatives!', 'نفيان!'] } }]] },
  { h: ['Don’t overdo it', 'لا تُكثر منها'],
    p: [['One in a conversation sounds thoughtful; three sound as if you were hiding something. If you simply mean yes, say yes.', 'واحدة في المحادثة تبدو متأنية، وثلاث توحي بأنك تخفي شيئًا. وإن كنت تعني «نعم» فقل نعم.']],
    check: [['mc', 'Your friend asks: “Bana yardım eder misin?” You’re glad to: …', ['Tabii, ne zaman?', 'Etmeyecek değilim.', 'Yardım etmiyor değilim.'], 0, 'A plain yes for a plain yes.', '«نعم» صريحة لموقف صريح.', { pr: 'يسألك صديقك: ‏“Bana yardım eder misin?”‎ ويسعدك ذلك: …', skill: 'tone', no: { 'Etmeyecek değilim.': ['He’ll hear that you don’t feel like it.', 'سيفهم أنك لا ترغب.'], 'Yardım etmiyor değilim.': ['It sounds as if you were defending yourself.', 'تبدو كأنك تدافع عن نفسك.'] } }]] }
],
graded: [
  { h: ['1. A careful yes', '1. «نعم» متحفظة'], ex: [['Seni anlamıyor değilim.', 'It’s not that I don’t understand you.', 'لا أقول إنني لا أفهمك.'], ['Bu işi istemiyor değiliz.', 'It’s not that we don’t want this job.', 'لا نقول إننا لا نريد هذا العمل.']] },
  { h: ['2. … but', '2. … لكن'], ex: [['Para biriktirmiyor değilim, ama yetmiyor.', 'It’s not that I don’t save, but it isn’t enough.', 'لا أقول إنني لا أدخر، لكنه لا يكفي.'], ['Onu tanımıyor değilim, yalnız az konuştuk.', 'I do know him; it’s just that we’ve talked very little.', 'أعرفه، غير أننا تحدثنا قليلًا.']] },
  { h: ['3. Past, future, no verb', '3. ماضٍ، مستقبل، دون فعل'], ex: [['Bunu düşünmemiş değilim.', 'It isn’t that I haven’t thought of this.', 'لا أقول إنني لم أفكر في هذا.'], ['Haksız değilsin.', 'You’re not wrong.', 'لست على خطأ.'], ['Umudum yok değil.', 'I’m not without hope.', 'لست بلا أمل.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Yemek nasıl olmuş?', 'How is the food?', 'كيف الطعام؟'], ['— Beğenmiyor değilim.', 'It’s not that I don’t like it.', 'لا أقول إنه لم يعجبني.'], ['— Ama?', 'But?', 'لكن؟'], ['— Ama bu bir tatlıydı, değil mi?', 'But this was a dessert, wasn’t it?', 'لكن هذه كانت حلوى، أليس كذلك؟']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Parayı sevmiyor değildi; yalnız, alışverişin iki insanı birbirine borçlu bırakan yanını daha çok seviyordu.', 'It’s not that he didn’t like money; only, he liked better the side of trading that leaves two people indebted to each other.', 'لم يكن يكره المال، غير أنه كان يحب أكثر ذلك الجانب من التبادل الذي يترك شخصين مدينًا كل منهما للآخر.'], ['Deneyin zorluklarını görmüyor değiliz, ama kimsenin hesabı kapatmak istememesi bize başka bir şey öğretti.', 'It isn’t that we don’t see the difficulties of the experiment, but the fact that nobody wanted to settle up taught us something else.', 'لا نقول إننا لا نرى صعوبات التجربة، لكن عدم رغبة أحد في إغلاق الحساب علّمنا شيئًا آخر.']] }
],
coreNote: ['Only seven words; the pairs gelir / gider and mal / takas belong together.', 'سبع كلمات فقط، والأزواج gelir / gider و mal / takas معًا.'],
core: [
  { h: ['Money', 'المال'], w: [['gelir', [['geliri', 'his income', 'دخله']], [['aylık gelir', 'monthly income', 'الدخل الشهري']]], ['gider', [['giderleri', 'his expenses', 'نفقاته']], [['gelir ve gider', 'income and expenses', 'الدخل والنفقات']]], ['mal', [['mallar', 'goods', 'بضائع']], [['mal satmak', 'to sell goods', 'بيع البضائع']]], ['takas', [['takas yaptık', 'we bartered', 'تقايضنا']], [['kitap takası', 'a book swap', 'تبادل الكتب']]]] },
  { h: ['Verbs', 'أفعال'], w: [['adlandırmak', [['adlandırdı', 'he named it', 'سمّاه']], [['buna para adlandırmak', 'to call this money', 'تسمية هذا مالًا']]], ['hüküm sürmek', [['hüküm sürüyor', 'it prevails', 'يسود']], [['kışın hüküm sürdüğü aylar', 'the months when winter reigns', 'الأشهر التي يسود فيها الشتاء']]], ['görebilmek', [['görebiliyorum', 'I can see', 'أستطيع أن أرى']], [['gerçeği görebilmek', 'to be able to see the truth', 'القدرة على رؤية الحقيقة']]]] }
],
extra: [['borç', 'debt', 'دَين'], ['borçlu', 'in debt, owing', 'مدين'], ['alacaklı', 'creditor', 'دائن'], ['karşılığında', 'in return', 'مقابل ذلك'], ['biriktirmek', 'to save up', 'يدخر'], ['pazarlık', 'bargaining', 'مساومة'], ['hesap', 'account, bill', 'حساب'], ['deney', 'experiment', 'تجربة']],
guided: [
  ['match', [['anlıyorum', 'a plain yes · نعم صريحة'], ['anlamıyorum', 'a plain no · لا صريحة'], ['anlamıyor değilim', 'yes, but … · نعم، لكن …'], ['anlamamış değilim', 'I did understand, but … · فهمت، لكن …'], ['haksız değilsin', 'you’re not wrong · لست على خطأ']], 'Match the sentence with its meaning.', 'صل الجملة بمعناها.'],
  ['fill', 'Seni özlemiyor değil___. (ben)', 'im', 'person, ben', 'değil-im.', 'değil-im.', { stem: 'değil', skill: 'form', hint: ['The person goes on değil.', 'الشخص على değil.'] }],
  ['mc', 'Biz bu konuyu ___ değiliz, ama karar veremedik.', ['konuşmamış', 'konuşmadık', 'konuşmuş'], 0, 'We did talk about it.', 'لقد تحدثنا فيه.', { skill: 'form', hint: ['Finished, with a “no” in it.', 'منتهٍ وفيه نفي.'], see: ['Bunu düşünmemiş değilim.', 'It isn’t that I haven’t thought of this.', 'لا أقول إنني لم أفكر في هذا.'], no: { 'konuşmadık': ['-DI can’t stand before değil.', '‎-DI لا تأتي قبل değil.'], 'konuşmuş': ['Then we never talked.', 'عندها لم نتحدث قط.'] } }],
  ['order', 'Yardım etmek istemiyor değilim ama vaktim yok.', 'It’s not that I don’t want to help, but I have no time.', 'لا أقول إنني لا أريد المساعدة، لكن لا وقت لدي.', { hint: ['The careful yes first, then the but.', '«نعم» المتحفظة أولًا ثم «لكن».'] }],
  ['mc', '“Çalışmayacak değilim.” So he …', [['will work', 'سيعمل'], ['won’t work', 'لن يعمل'], ['has worked', 'عمل بالفعل']], 0, 'Two negatives make a yes.', 'نفيان يصنعان نعم.', { plain: true, pr: '\u200e“Çalışmayacak değilim.”\u200e إذن هو …', skill: 'tone', hint: ['Count the negatives.', 'عُدّ علامات النفي.'], no: { 'won’t work': ['There is a second negative: değil.', 'هناك نفي ثانٍ: ‏değil.'] } }],
  ['fill', 'Sorunlarımız yok ___, ama çözeriz.', 'değil', 'second negative', 'yok değil: we do have some.', '‏yok değil: لدينا بعضها.', { skill: 'form', hint: ['They do have problems.', 'لديهم مشاكل فعلًا.'] }],
  ['mc', 'Eşin soruyor: “Beni seviyor musun?”', ['Seviyorum!', 'Sevmiyor değilim.', 'Sevmemiş değilim.'], 0, 'Some questions want a plain yes.', 'بعض الأسئلة تريد «نعم» صريحة.', { skill: 'tone', hint: ['Think of your evening.', 'فكّر في أمسيتك.'], no: { 'Sevmiyor değilim.': ['Correct grammar, bad idea.', 'قواعد صحيحة وفكرة سيئة.'], 'Sevmemiş değilim.': ['Even worse!', 'أسوأ من ذلك!'] } }],
  ['mc', '“Fiyat az değil.” Yani …', ['Pahalı sayılır.', 'Çok ucuz.', 'Bedava.'], 0, 'not little = rather a lot', 'ليس قليلًا = كثير نوعًا ما', { skill: 'tone', hint: ['not little', 'ليس قليلًا'], no: { 'Çok ucuz.': ['az değil: it is not little.', '‏az değil: ليس قليلًا.'], 'Bedava.': ['Then there would be no price.', 'عندها لا سعر أصلًا.'] } }]
],
practice: [
  ['do', 'Make it careful: -mIyor değil', 'اجعلها متحفظة', 'Seni dinliyorum.', 'Seni dinlemiyor değilim.|Ben seni dinlemiyor değilim.', 'dinlemiyor değilim.', '‏dinlemiyor değilim.', { skill: 'form' }],
  ['do', 'Make it careful: -mAmIş değil', 'اجعلها متحفظة', 'Bu kitabı okudum.', 'Bu kitabı okumamış değilim.|Ben bu kitabı okumamış değilim.', 'okumamış değilim.', '‏okumamış değilim.', { skill: 'form' }],
  ['do', 'Say it plainly', 'قلها بصراحة', 'Seni özlemiyor değilim.', 'Seni özlüyorum.|Ben seni özlüyorum.', 'özlüyorum.', '‏özlüyorum: أشتاق إليك.', { skill: 'tone' }],
  ['fill', 'Siz de bize yardım etmiyor değil___.', 'siniz', 'person, siz', 'değil-siniz.', 'değil-siniz.', { stem: 'değil', skill: 'form' }],
  ['fill', 'Kararını değiştirmeye___ değil, bekle. (o, gelecek)', 'cek', 'future', 'değiştirmeyecek değil.', '‏değiştirmeyecek değil: سيغيّره.', { skill: 'form' }],
  ['tr', 'It’s not that I don’t understand you. (sen)', 'لا أقول إنني لا أفهمك.', 'Seni anlamıyor değilim.|Ben seni anlamıyor değilim.', { skill: 'form' }],
  ['tr', 'You’re not wrong. (sen, haksız)', 'لست على خطأ.', 'Haksız değilsin.|Sen haksız değilsin.', { skill: 'tone' }],
  ['tr', 'I’m not without hope. (umut, yok)', 'لست بلا أمل.', 'Umudum yok değil.|Benim umudum yok değil.|Umutsuz değilim.', { skill: 'form' }],
  ['fix', 'Tanımıyorum değil.', 'Tanımıyor değilim.', 'The person goes on değil.', 'الشخص على değil.', { skill: 'form' }],
  ['fix', 'Bunu denemedim değil. (careful yes, finished)', 'Bunu denememiş değilim.', 'denememiş değilim.', '‏denememiş değilim.', { skill: 'form' }],
  ['build', 'biz / tasarruf et- / ama / fiyatlar / çok / hızlı / art- (-mIyor değil)', 'Tasarruf etmiyor değiliz ama fiyatlar çok hızlı artıyor.|Biz tasarruf etmiyor değiliz ama fiyatlar çok hızlı artıyor.|Tasarruf etmiyor değiliz, ama fiyatlar çok hızlı artıyor.', 'Defend yourselves, politely.', 'دافعوا عن أنفسكم بأدب.', { skill: 'tone' }]
],
dictation: [['Seni anlamıyor değilim.', 'It’s not that I don’t understand you.', 'لا أقول إنني لا أفهمك.'], ['Haksız değilsin ama geç kaldık.', 'You’re not wrong, but we’re late.', 'لست على خطأ لكننا تأخرنا.'], ['Umudum yok değil.', 'I’m not without hope.', 'لست بلا أمل.']],
readMore: [
  ['mc', 'Why doesn’t the writer pay Murat back?', [['The debt keeps them in touch', 'الدَّين يبقيهما على تواصل'], ['He has no time', 'لا وقت لديه'], ['He dislikes Murat', 'لا يحب مراد']], 0, '“Onu özellikle ödemiyorum.”', '«Onu özellikle ödemiyorum.» لا أسدده عمدًا.', { plain: true, pr: 'لماذا لا يسدد الكاتب دينه لمراد؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'What does Sabri miss in a bank?', [['somebody who knows him', 'شخصًا يعرفه'], ['a faster service', 'خدمة أسرع'], ['eggs', 'البيض']], 0, 'The girl reads his name off the screen.', 'الفتاة تقرأ اسمه من الشاشة.', { plain: true, pr: 'ماذا يفتقد صبري في البنك؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Sabri’s trade, the teacher’s story of money, the experiment, the debt. Use one careful yes.', 'أغلق النص. تجارة صبري، قصة المال عند المعلم، التجربة، الدَّين. استخدم «نعم» متحفظة واحدة.'], model: 'Yazarın köyüne her yıl takasçı Sabri gelirdi. Parayı bilmiyor değildi, ama insanların adını bilmeyi daha çok seviyordu. Öğretmen, paranın tuzdan ekrana kadar olan hikâyesini anlattı. Yıllar sonra yazar yedi arkadaşıyla bir ay parasız alışveriş yaptı. Hesap tutmadı, ama borçlar onları birbirine bağladı.' },
mission: { title: ['Three days without money', 'ثلاثة أيام دون مال'], task: ['What could you give instead of money: a language, a haircut, an hour of listening? Tell your plan aloud, then write three days of a diary.', 'ماذا يمكنك أن تعطي بدل المال: لغة، قصة شعر، ساعة إصغاء؟ احكِ خطتك بصوت عالٍ ثم اكتب يوميات ثلاثة أيام.'],
  steps: [['Day 1: the first swap', 'اليوم 1: أول مقايضة'], ['Day 2: something goes wrong', 'اليوم 2: يحدث خطأ'], ['A careful yes: -mIyor değilim', '«نعم» متحفظة: ‎-mIyor değilim'], ['Day 3: an unexpected gift', 'اليوم 3: هدية غير متوقعة'], ['What you owe now', 'بماذا أنت مدين الآن']],
  model: 'Pazartesi. Berbere İngilizce iki tekerleme öğrettim, saçımı bedava kesti. Biraz kısa oldu; beğenmiyor değilim, ama kulaklarım üşüyor. Salı. Pazarcıya “Şiir okuyayım” dedim, “Kasa taşı” dedi. On kasa için bir kilo domates verdi. Şiirin fiyatını o gün öğrendim. Çarşamba. Kimseye verecek bir şeyim kalmamıştı. Merdivende alt komşu oturuyordu, anahtarı içeride kalmış. Yanına oturdum, bir saat torunlarını dinledim. Çilingir gelince bana bir kavanoz reçel uzattı. “Bu ne için?” dedim. “Sormadığın için” dedi. Şimdi ona bir kavanoz borçluyum. Geri vermeyecek değilim; yalnızca acele etmiyorum.' },
aloud: ['Seni anlamıyor değilim.', 'Haksız değilsin.', 'Umudum yok değil.', 'Bunu düşünmemiş değiliz.'],
auto: { min: 65, need: [['any', 1, 'değilim|değiliz|değil|değilsin', '… değil', '‏… değil: نفي ثانٍ'], ['end', 1, 'mıyor|miyor|muyor|müyor|mamış|memiş|mayacak|meyecek', 'a negative verb before it', 'فعل منفي قبلها']] },
slips: [
  { who: 'ar', bad: 'Değil ben bilmiyorum.', good: 'Bilmiyor değilim.', why: ['“Laysa annī lā aʿrif”: değil stands last and carries the person.', '«ليس أنني لا أعرف»: ‏değil تأتي آخرًا وتحمل الشخص.'] },
  { who: 'en', bad: 'Kimse bir şey bilmiyor değil. (nobody knows)', good: 'Kimse bir şey bilmiyor.', why: ['kimse already needs one negative; that is not a double one.', '‏kimse تحتاج نفيًا واحدًا أصلًا.'] },
  { who: 'all', bad: 'bilmiyorum değilim', good: 'bilmiyor değilim', why: ['One person, on değil.', 'شخص واحد على değil.'] },
  { who: 'all', bad: 'Yardım etmiyor değilim. (= gladly)', good: 'Tabii, yardım ederim.', why: ['The careful form sounds unwilling.', 'الصيغة المتحفظة تبدو غير راغبة.'] }
],
test: [
  ['mc', '“Sizi beklemiyor değildik.” They …', [['were expecting us', 'كانوا يتوقعوننا'], ['were not expecting us', 'لم يكونوا يتوقعوننا'], ['had left', 'كانوا قد رحلوا']], 0, 'Two negatives make a yes.', 'نفيان يصنعان نعم.', { plain: true, pr: '\u200e“Sizi beklemiyor değildik.”\u200e هم …', skill: 'tone' }],
  ['mc', 'Teklifinizi ___ değiliz ama biraz zaman lazım.', ['düşünmüyor', 'düşünmüyoruz', 'düşünüyor'], 0, 'The person is on değil.', 'الشخص على değil.', { skill: 'form' }],
  ['mc', 'Bunu size ___ değilim, hatırlayın.', ['söylememiş', 'söylemedim', 'söylemiş'], 0, 'I did say it.', 'لقد قلته.', { skill: 'form' }],
  ['mc', 'Hangisi en kesin “evet”?', ['İstiyorum.', 'İstemiyor değilim.', 'İstemem diyemem.'], 0, 'Plain and clear.', 'صريحة وواضحة.', { skill: 'tone' }],
  ['fill', 'Biz de hata yapmıyor değil___.', 'iz', 'person, biz', 'değil-iz.', 'değil-iz.', { stem: 'değil', skill: 'form' }],
  ['fill', 'Bu işin riski yok ___.', 'değil', 'second negative', 'yok değil: there is some.', '‏yok değil: هناك بعضه.', { skill: 'form' }],
  ['do', 'Make it careful: -mIyor değil', 'اجعلها متحفظة', 'Çayı seviyoruz.', 'Çayı sevmiyor değiliz.|Biz çayı sevmiyor değiliz.', 'sevmiyor değiliz.', '‏sevmiyor değiliz.', { skill: 'form' }],
  ['tr', 'It isn’t that I haven’t thought of this.', 'لا أقول إنني لم أفكر في هذا.', 'Bunu düşünmemiş değilim.|Ben bunu düşünmemiş değilim.', { skill: 'form' }],
  ['tr', 'It’s not that I don’t want to, but I have no time.', 'لا أقول إنني لا أريد، لكن لا وقت لدي.', 'İstemiyor değilim ama vaktim yok.|İstemiyor değilim, ama vaktim yok.|İstemiyor değilim ama zamanım yok.|İstemiyor değilim, ama zamanım yok.', { skill: 'tone' }],
  ['fix', 'Seni duymuyorum değil, dinliyorum.', 'Seni duymuyor değilim, dinliyorum.', 'duymuyor değilim.', '‏duymuyor değilim.', { skill: 'form' }]
],
recall: [['It’s not that I don’t understand you. (sen)', 'لا أقول إنني لا أفهمك.', 'Seni anlamıyor değilim.'], ['You’re not wrong. (sen)', 'لست على خطأ.', 'Haksız değilsin.'], ['I’m not without hope.', 'لست بلا أمل.', 'Umudum yok değil.'], ['It isn’t that we haven’t thought of this.', 'لا نقول إننا لم نفكر في هذا.', 'Bunu düşünmemiş değiliz.'], ['It’s not that I don’t want to, but I have no time.', 'لا أقول إنني لا أريد، لكن لا وقت لدي.', 'İstemiyor değilim ama vaktim yok.'], ['income and expenses', 'الدخل والنفقات', 'gelir ve gider'], ['Let’s barter.', 'لنتقايض.', 'Takas yapalım.']],
skills: { form: ['negative verb + değil', 'فعل منفي + ‏değil'], tone: ['the tone of the careful yes', 'نبرة «نعم» المتحفظة'] }
});
