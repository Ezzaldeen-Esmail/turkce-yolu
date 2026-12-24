/* A1 · 2B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a1-2b', {
tag: 'a1-numbers', min: 90, sittings: 3,
can: [['Understand and say prices', 'أن تفهم الأسعار وتقولها'], ['Give your phone number, age and address', 'أن تذكر رقم هاتفك وعمرك وعنوانك'], ['Say which floor, which day, which one', 'أن تذكر الطابق واليوم والترتيب'], ['Buy fruit and vegetables at a market', 'أن تشتري الخضار والفاكهة من السوق']],
warm: [
  ['a1-loc', ['suf', 'Yusuf pazar___.', 'da', ['da', 'de', 'ta', 'te'], 'pazar: a, and r is not hard.', 'pazar: حركة a و r ليس مهموسًا.', { hint: ['From lesson 2A: last vowel, then last letter.', 'من الدرس 2A: آخر حركة ثم آخر حرف.'] }]],
  ['a1-plural', ['fix', 'İki kilolar elma, lütfen.', 'İki kilo elma, lütfen.', 'No plural after a number.', 'لا جمع بعد العدد.']],
  ['a1-var-yok', ['tr', 'Is there any milk?', 'هل يوجد حليب؟', 'Süt var mı?']]
],
intro: {
  title: 'Kaç lira?', en: 'How many lira?', ar: 'بكم؟',
  scene: ['Hana is at the greengrocer’s. The prices are fast, so she repeats them.', 'هنا عند بائع الخضار. الأسعار تُقال بسرعة فتعيدها لتتأكد.'],
  lines: [
    ['Hana', 'Kolay gelsin! Portakal kaç lira?', 'Hello! How much are the oranges?', 'يعطيك العافية! بكم البرتقال؟'],
    ['Manav', 'Kilosu kırk beş lira.', 'Forty-five lira a kilo.', 'الكيلو بخمس وأربعين ليرة.'],
    ['Hana', 'Kırk beş mi, elli beş mi?', 'Forty-five or fifty-five?', 'خمس وأربعون أم خمس وخمسون؟'],
    ['Manav', 'Kırk beş.', 'Forty-five.', 'خمس وأربعون.'],
    ['Hana', 'İki kilo, lütfen. Limon da var mı?', 'Two kilos, please. Do you have lemons too?', 'كيلوان من فضلك. هل يوجد ليمون أيضًا؟'],
    ['Manav', 'Var, üçüncü kasada. Yarım kilo mu?', 'Yes, in the third box. Half a kilo?', 'نعم، في الصندوق الثالث. نصف كيلو؟'],
    ['Hana', 'Evet. Toplam ne kadar?', 'Yes. How much is it altogether?', 'نعم. كم المجموع؟'],
    ['Manav', 'Yüz yirmi lira.', 'A hundred and twenty lira.', 'مئة وعشرون ليرة.']
  ],
  notice: [
    ['mc', 'Hana says kırk beş, the man says yüz yirmi. How are the numbers built?', [['The big part first, then the small part, with no “and”', 'الجزء الكبير أولًا ثم الصغير بلا «و»'], ['The small part first', 'الجزء الصغير أولًا'], ['With “and” in the middle', 'مع «و» في الوسط']], 0, 'Kırk beş: forty five. The other way round from Arabic.', '‏kırk beş: أربعون خمسة، بعكس العربية «خمسة وأربعون».', { plain: true, pr: 'تقول هنا kırk beş ويقول البائع yüz yirmi. كيف تُبنى الأعداد؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Limon nerede?', ['Üçüncü kasada', 'İkinci kasada', 'Beşinci kasada'], 0, '“Var, üçüncü kasada.”', '«Var, üçüncü kasada.»']
  ]
},
rules: [
  { h: ['Eleven to ninety-nine', 'من أحد عشر إلى تسعة وتسعين'],
    p: [['Say the tens, then the units. Nothing in between: on bir (11), yirmi beş (25), doksan dokuz (99).', 'قل العشرات ثم الآحاد دون شيء بينهما: ‏on bir ‏(11)، yirmi beş ‏(25)، doksan dokuz ‏(99).'], ['Many learners write 52 when they hear yirmi beş, so practise with real prices.', 'في العربية نبدأ بالصغير: «خمسة وعشرون»، وفي التركية بالكبير. كثيرون يكتبون 52 عندما يسمعون yirmi beş، فتدرّب على أسعار حقيقية.']],
    table: { head: ['Tens', '', 'Tens', ''], rows: [['10', 'on', '60', 'altmış'], ['20', 'yirmi', '70', 'yetmiş'], ['30', 'otuz', '80', 'seksen'], ['40', 'kırk', '90', 'doksan'], ['50', 'elli', '100', 'yüz']] },
    check: [['mc', 'otuz dört = ?', ['34', '43', '304'], 0, 'otuz is 30, dört is 4.', '‏otuz ثلاثون و dört أربعة.', { skill: 'order', no: { '43': ['The first word is the tens: otuz, 30.', 'الكلمة الأولى هي العشرات: ‏otuz ثلاثون.'], '304': ['That would be üç yüz dört.', 'هذا üç yüz dört.'] } }]] },
  { h: ['Hundreds and thousands', 'المئات والآلاف'],
    p: [['200 is iki yüz, 3000 is üç bin. But 100 is only yüz and 1000 only bin, without bir.', '‏200 هي iki yüz، و3000 هي üç bin. أما 100 فهي yüz فقط و1000 هي bin فقط دون bir.'], ['Read from big to small: 1.450 is bin dört yüz elli. In writing Turkish puts a full stop after the thousands and a comma before the kuruş: 1.450,50.', 'اقرأ من الكبير إلى الصغير: ‏1.450 هي bin dört yüz elli. وفي الكتابة نضع نقطة بعد الآلاف وفاصلة قبل الكسور: ‏1.450,50.']],
    pair: [['yüz lira', '100 lira', '100 ليرة'], ['yüz bir lira', '101 lira', '101 ليرة']],
    check: [['mc', '1.200 lira = ?', ['bin iki yüz lira', 'bir bin iki yüz lira', 'on iki yüz lira'], 0, 'bin has no bir.', 'لا تأتي bir قبل bin.', { skill: 'big', no: { 'bir bin iki yüz lira': ['Bir is not used before bin.', 'لا نستخدم bir قبل bin.'], 'on iki yüz lira': ['English says “twelve hundred”. Turkish starts with the thousand.', 'نبدأ في التركية بالألف.'] } }]] },
  { h: ['Which one? -(I)ncI', 'أي واحد؟ ‎-(I)ncI'],
    p: [['Add -inci, -ıncı, -uncu or -üncü to a number: first, second, third. The vowels follow harmony.', 'أضف ‎-inci أو ‎-ıncı أو ‎-uncu أو ‎-üncü إلى العدد: الأول، الثاني، الثالث. والحركات تتبع التوافق.'], ['After a vowel the first vowel of the ending falls away: iki, ikinci; altı, altıncı. And dört becomes dördüncü.', 'بعد حركة تسقط الحركة الأولى من اللاحقة: ‏iki, ikinci; altı, altıncı.‎ وتتحول dört إلى dördüncü.']],
    parts: [[[['beş', 's', 'five', 'خمسة'], ['inci', 'c', '-th', 'الترتيب']], 'fifth', 'الخامس'], [[['on', 's', 'ten', 'عشرة'], ['uncu', 'c', '-th', 'الترتيب']], 'tenth', 'العاشر'], [[['yedi', 's', 'seven', 'سبعة'], ['nci', 'c', '-th', 'الترتيب']], 'seventh', 'السابع']],
    build: { ends: ['ıncı', 'inci', 'uncu', 'üncü'], words: [['bir', 'inci'], ['üç', 'üncü'], ['beş', 'inci'], ['sekiz', 'inci'], ['dokuz', 'uncu'], ['on', 'uncu'], ['kırk', 'ıncı'], ['yüz', 'üncü']] },
    check: [['suf', 'Ofis dokuz___ katta.', 'uncu', ['ıncı', 'inci', 'uncu', 'üncü'], 'dokuz: the last vowel is u.', 'dokuz: آخر حركة u.', { stem: 'dokuz', skill: 'th', hint: ['Last vowel of dokuz?', 'ما آخر حركة في dokuz؟'] }]] },
  { h: ['Age, floor, date, phone', 'العمر والطابق والتاريخ والهاتف'],
    p: [['Age: Kaç yaşındasın? Yirmi yaşındayım. Learn it as a phrase and change only the number.', 'العمر: ‏Kaç yaşındasın? Yirmi yaşındayım.‎ احفظها عبارة وغيّر العدد فقط.'], ['Floor: üçüncü katta, with -(I)ncI. Date: 5 Mayıs, with the plain number: beş Mayıs.', 'الطابق: ‏üçüncü katta بالعدد الترتيبي. التاريخ: ‏beş Mayıs بالعدد العادي.'], ['Phone numbers are read in groups: 0 532, 415, 27, 08: sıfır beş yüz otuz iki, dört yüz on beş, yirmi yedi, sıfır sekiz.', 'تُقرأ أرقام الهاتف في مجموعات: ‏0 532، ‏415، ‏27، ‏08.']],
    table: { head: ['Question', 'Answer'], rows: [['Kaç lira?', 'Yüz elli lira.'], ['Kaç yaşındasın?', 'Yirmi iki yaşındayım.'], ['Kaçıncı katta?', 'Üçüncü katta.'], ['Telefon numaran kaç?', '0 532 …']] },
    check: [['mc', '— Kaçıncı katta? — ___', ['Dördüncü katta.', 'Dört kat.', 'Dörtte.'], 0, 'Kaçıncı asks for the order, so the answer has -(I)ncI too.', '‏kaçıncı تسأل عن الترتيب، فالجواب بـ ‎-(I)ncI أيضًا.', { skill: 'which', no: { 'Dört kat.': ['That is “four floors”.', 'هذه تعني «أربعة طوابق».'], 'Dörtte.': ['That is a clock time: at four.', 'هذه للساعة: في الرابعة.'] } }]] }
],
graded: [
  { h: ['1. Prices', '1. الأسعار'], ex: [['Bir çay yirmi lira.', 'A tea is twenty lira.', 'كوب الشاي بعشرين ليرة.'], ['Bu çanta dokuz yüz lira.', 'This bag is nine hundred lira.', 'هذه الحقيبة بتسعمئة ليرة.'], ['Kira on beş bin lira.', 'The rent is fifteen thousand lira.', 'الإيجار خمسة عشر ألف ليرة.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Elma otuz lira değil, kırk lira.', 'Apples aren’t thirty lira, they’re forty.', 'التفاح ليس بثلاثين بل بأربعين ليرة.'], ['Burası ikinci kat değil.', 'This is not the second floor.', 'هذا ليس الطابق الثاني.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Ekmek kaç lira?', 'How much is the bread?', 'بكم الخبز؟'], ['Kaç yaşındasın?', 'How old are you?', 'كم عمرك؟'], ['Ofis kaçıncı katta?', 'Which floor is the office on?', 'في أي طابق المكتب؟'], ['Sınıfta kaç kişi var?', 'How many people are there in the class?', 'كم شخصًا في الصف؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Telefon numaranız kaç?', 'What is your phone number?', 'ما رقم هاتفك؟'], ['— Sıfır beş yüz kırk bir …', 'Zero five hundred forty-one …', 'صفر خمسمئة وواحد وأربعون …'], ['— Bir daha, lütfen. Yavaş!', 'Once more, please. Slowly!', 'مرة أخرى من فضلك. ببطء!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Bu binada on iki kat var, ofis yedinci katta.', 'There are twelve floors in this building; the office is on the seventh.', 'في هذا المبنى اثنا عشر طابقًا، والمكتب في السابع.'], ['Domates pazarda kırk lira, markette yetmiş lira.', 'Tomatoes are forty lira at the market and seventy at the supermarket.', 'الطماطم بأربعين في السوق وبسبعين في السوبرماركت.']] }
],
coreNote: ['Learn each word inside a phrase you can use at once.', 'تعلّم كل كلمة داخل عبارة تستخدمها فورًا.'],
core: [
  { h: ['Counting and buying', 'العد والشراء'], w: [['kaç', [['kaç kişi?', 'how many people?', 'كم شخصًا؟']], [['kaç lira?', 'how much?', 'بكم؟']]], ['kaçıncı', [['kaçıncı katta?', 'on which floor?', 'في أي طابق؟']], [['kaçıncı gün?', 'which day?', 'أي يوم؟']]], ['kilo', [['iki kilo', 'two kilos', 'كيلوان']], [['yarım kilo', 'half a kilo', 'نصف كيلو']]]] },
  { h: ['Forms and dates', 'الاستمارات والتواريخ'], w: [['adres', [['adreste', 'at the address', 'في العنوان']], [['ev adresi', 'home address', 'عنوان البيت']]], ['bina', [['binada', 'in the building', 'في المبنى']], [['yüksek bina', 'a tall building', 'مبنى عالٍ']]], ['tatil', [['tatilde', 'on holiday', 'في عطلة']], [['İyi tatiller!', 'Have a good holiday!', 'عطلة سعيدة!']]]] }
],
extra: [['lira', 'lira, the Turkish currency', 'ليرة'], ['sıfır', 'zero', 'صفر'], ['yarım', 'half', 'نصف'], ['toplam', 'altogether', 'المجموع'], ['ne kadar?', 'how much?', 'كم؟ / بكم؟'], ['kat', 'floor', 'طابق'], ['yaşındayım', 'I am … years old', 'عمري …'], ['yaşında', '… years old', 'عمره …'], ['abla, amca', 'older sister, uncle: friendly words for people you don’t know', 'أخت كبيرة وعم: للمناداة الودية']],
guided: [
  ['match', [['11', 'on bir'], ['25', 'yirmi beş'], ['52', 'elli iki'], ['70', 'yetmiş'], ['100', 'yüz']], 'Match the numbers.', 'صل الأعداد.'],
  ['mc', '63 = ?', ['altmış üç', 'otuz altı', 'üç altmış'], 0, 'Tens first: altmış, then üç.', 'العشرات أولًا: ‏altmış ثم üç.', { skill: 'order', hint: ['Which part comes first in Turkish?', 'أي جزء يأتي أولًا في التركية؟'], no: { 'otuz altı': ['That is 36.', 'هذا 36.'], 'üç altmış': ['The units come last.', 'الآحاد تأتي أخيرًا.'] } }],
  ['mc', 'The label says 350 TL. The seller says: …', ['üç yüz elli', 'otuz beş', 'üç bin elli'], 0, 'üç yüz is 300, elli is 50.', '‏üç yüz ثلاثمئة و elli خمسون.', { pr: 'مكتوب على البطاقة 350 ليرة. يقول البائع: …', skill: 'big', hint: ['How many hundreds?', 'كم مئة؟'], no: { 'otuz beş': ['That is 35.', 'هذا 35.'], 'üç bin elli': ['That is 3.050.', 'هذا 3.050.'] } }],
  ['suf', 'Sınıf sekiz___ katta.', 'inci', ['ıncı', 'inci', 'uncu', 'üncü'], 'sekiz: the last vowel is i.', 'sekiz: آخر حركة i.', { stem: 'sekiz', skill: 'th', hint: ['Last vowel?', 'ما آخر حركة؟'], see: ['Beşinci katta.', 'On the fifth floor.', 'في الطابق الخامس.'] }],
  ['fill', 'iki → ___ (2.)', 'ikinci', '-(I)ncI', 'iki ends in a vowel, so only -nci.', 'تنتهي iki بحركة لذلك ‎-nci فقط.', { skill: 'th', hint: ['The word already ends in a vowel. What falls away?', 'تنتهي الكلمة بحركة. ما الذي يسقط؟'] }],
  ['order', 'Bu binada kaç kat var?', 'How many floors are there in this building?', 'كم طابقًا في هذا المبنى؟', { hint: ['The place first, var at the end.', 'المكان أولًا و var في الآخر.'] }],
  ['fill', 'yirmi artı otuz beş: ___', 'elli beş', 'number', '20 + 35 = 55.', '20 + 35 = 55.', { skill: 'order', hint: ['artı means plus.', '‏artı تعني زائد.'] }],
  ['mc', 'You want to know a child’s age. You ask: …', ['Kaç yaşındasın?', 'Kaç yaş?', 'Kaçıncı yaş?'], 0, 'The fixed question for age.', 'السؤال الثابت عن العمر.', { pr: 'تريد معرفة عمر طفل فتسأله: …', skill: 'which', hint: ['You learned it as one phrase.', 'حفظتها عبارة واحدة.'] }]
],
practice: [
  ['fill', '88: ___', 'seksen sekiz', 'number', 'seksen is 80.', '‏seksen ثمانون.', { skill: 'order' }],
  ['fill', '19: ___', 'on dokuz', 'number', 'on is 10, dokuz is 9.', '‏on عشرة و dokuz تسعة.', { skill: 'order' }],
  ['fill', '640: ___', 'altı yüz kırk', 'number', 'Hundreds, then tens.', 'المئات ثم العشرات.', { skill: 'big' }],
  ['fill', '2.000: ___', 'iki bin', 'number', 'iki bin, two thousand.', '‏iki bin ألفان.', { skill: 'big' }],
  ['fill', 'dört → ___ (4.)', 'dördüncü', '-(I)ncI', 'The t becomes d.', 'تتحول t إلى d.', { skill: 'th' }],
  ['fill', 'altı → ___ (6.)', 'altıncı', '-(I)ncI', 'After a vowel only -ncı.', 'بعد حركة ‎-ncı فقط.', { skill: 'th' }],
  ['tr', 'How much is this phone?', 'بكم هذا الهاتف؟', 'Bu telefon kaç lira?|Bu telefon ne kadar?', { skill: 'which' }],
  ['tr', 'The library is on the third floor.', 'المكتبة في الطابق الثالث.', 'Kütüphane üçüncü katta.', { skill: 'th' }],
  ['fix', 'Bir bin lira, lütfen.', 'Bin lira, lütfen.', 'No bir before bin.', 'لا bir قبل bin.', { skill: 'big' }],
  ['fix', 'Bu çay on beş liralar.', 'Bu çay on beş lira.', 'No plural after a number.', 'لا جمع بعد العدد.', { skill: 'big' }],
  ['build', 'ben / yirmi / yaş', 'Ben yirmi yaşındayım.|Yirmi yaşındayım.', 'Say that you are twenty years old.', 'قل إن عمرك عشرون سنة.', { skill: 'which' }]
],
dictation: [['Elma kırk beş lira.', 'Apples are forty-five lira.', 'التفاح بخمس وأربعين ليرة.'], ['Ofis yedinci katta.', 'The office is on the seventh floor.', 'المكتب في الطابق السابع.'], ['Toplam yüz otuz lira.', 'A hundred and thirty lira altogether.', 'المجموع مئة وثلاثون ليرة.']],
readMore: [
  ['mc', 'Where is it cheaper to buy tomatoes, and by how much?', [['At the market, 30 lira cheaper', 'في سوق الحي، أرخص بـ30 ليرة'], ['At the supermarket, 30 lira cheaper', 'في السوبرماركت، أرخص بـ30 ليرة'], ['They cost the same', 'السعر نفسه']], 0, 'Kırk lira at the market, yetmiş at the supermarket.', '‏kırk في السوق و yetmiş في السوبرماركت.', { plain: true, pr: 'أين الطماطم أرخص؟ وبكم؟', ask: ['Put two facts together', 'اجمع معلومتين'] }],
  ['mc', 'The seller says “Elli yıldır pazardayım”. What does he mean?', [['He has worked here for 50 years', 'يعمل هنا منذ 50 سنة'], ['He is 50 years old', 'عمره 50 سنة'], ['He works 50 days a year', 'يعمل 50 يومًا في السنة']], 0, 'He is 73; -dır after a time means “for”.', 'عمره 73، و ‎-dır بعد المدة تعني «منذ».', { plain: true, pr: 'يقول البائع \u200e“Elli yıldır pazardayım”\u200e. ماذا يقصد؟', ask: ['Word in context', 'المعنى من السياق'] }]
],
summary: { task: ['Close the text and write: what do Selin and Yusuf buy, and how much is it altogether?', 'أغلق النص واكتب: ماذا يشتري سيلين ويوسف؟ وكم المجموع؟'], model: 'İki kilo domates ve yarım kilo zeytin. Toplam yüz kırk lira.' },
mission: { title: ['Your numbers', 'أرقامك'], task: ['Say these aloud, without writing them first. Then say them again faster.', 'قل ما يلي بصوت عالٍ دون كتابته، ثم أعده أسرع.'],
  steps: [['Your phone number, in groups', 'رقم هاتفك في مجموعات'], ['Your age, and the age of one person you love', 'عمرك وعمر شخص تحبه'], ['Your floor and the number of your building', 'طابقك ورقم مبناك'], ['Today’s date', 'تاريخ اليوم'], ['The price of three things in your home', 'سعر ثلاثة أشياء في بيتك']],
  model: 'Telefon numaram sıfır beş yüz otuz iki … Yirmi dört yaşındayım. Dördüncü kattayım, bina numarası on yedi. Bugün yirmi dört Aralık. Bu telefon on iki bin lira.' },
aloud: ['Kırk beş mi, elli beş mi?', 'Toplam ne kadar?', 'Yirmi üç yaşındayım.', 'Sekizinci katta.'],
auto: { min: 20, need: [['any', 2, 'bir|iki|üç|dört|beş|altı|yedi|sekiz|dokuz|on|yirmi|otuz|kırk|elli|altmış|yetmiş|seksen|doksan|yüz|bin', 'numbers in words', 'أعداد بالكلمات']] },
slips: [
  { who: 'ar', bad: '25: beş yirmi', good: '25: yirmi beş', why: ['Tens first, then units.', 'العشرات أولًا ثم الآحاد، بعكس العربية.'] },
  { who: 'ar', bad: 'yirmi ve beş', good: 'yirmi beş', why: ['No “and” inside a number.', 'لا نضع «و» داخل العدد.'] },
  { who: 'en', bad: 'bir yüz elli', good: 'yüz elli', why: ['100 is only yüz.', '‏100 هي yüz فقط.'] },
  { who: 'all', bad: 'Üç katta.', good: 'Üçüncü katta.', why: ['A floor has an order, so -(I)ncI.', 'الطابق بالترتيب إذن ‎-(I)ncI.'] },
  { who: 'all', bad: 'dörtüncü', good: 'dördüncü', why: ['t becomes d before a vowel.', 'تتحول t إلى d قبل الحركة.'] }
],
test: [
  ['mc', 'doksan bir = ?', ['91', '19', '901'], 0, 'doksan is 90.', '‏doksan تسعون.', { skill: 'order' }],
  ['fill', '76: ___', 'yetmiş altı', 'number', 'yetmiş, then altı.', '‏yetmiş ثم altı.', { skill: 'order' }],
  ['fill', '105: ___', 'yüz beş', 'number', 'yüz, then beş.', '‏yüz ثم beş.', { skill: 'big' }],
  ['fill', '3.500: ___', 'üç bin beş yüz', 'number', 'Thousands, then hundreds.', 'الآلاف ثم المئات.', { skill: 'big' }],
  ['suf', 'Bugün kursun otuz___ günü.', 'uncu', ['ıncı', 'inci', 'uncu', 'üncü'], 'otuz: the last vowel is u.', 'otuz: آخر حركة u.', { stem: 'otuz', skill: 'th' }],
  ['fill', 'yedi → ___ (7.)', 'yedinci', '-(I)ncI', 'After a vowel only -nci.', 'بعد حركة ‎-nci فقط.', { skill: 'th' }],
  ['mc', 'The clerk asks “Kaç yaşındasınız?”. You answer: …', ['Otuz bir yaşındayım.', 'Otuz bir yaş.', 'Otuz birinci.'], 0, 'The fixed answer: … yaşındayım.', 'الجواب الثابت: ‏… yaşındayım.', { pr: 'يسألك الموظف \u200e“Kaç yaşındasınız?”\u200e فتجيب: …', skill: 'which' }],
  ['tr', 'How much is this altogether?', 'كم المجموع؟', 'Toplam ne kadar?|Toplam kaç lira?|Bu toplam ne kadar?|Bu toplam kaç lira?', { skill: 'which' }],
  ['tr', 'half a kilo of olives', 'نصف كيلو زيتون', 'yarım kilo zeytin', { skill: 'big' }],
  ['fix', 'Ofis beş katta.', 'Ofis beşinci katta.', 'The fifth floor: beşinci.', 'الطابق الخامس: ‏beşinci.', { skill: 'th' }]
],
recall: [['the number 25', 'العدد 25', 'yirmi beş'], ['100 and 1000', '100 و1000', 'yüz, bin'], ['the number 1.450', 'العدد 1.450', 'bin dört yüz elli'], ['on the third floor', 'في الطابق الثالث', 'üçüncü katta'], ['How old are you?', 'كم عمرك؟', 'Kaç yaşındasın?'], ['How much is it altogether?', 'كم المجموع؟', 'Toplam ne kadar?'], ['Half a kilo, please.', 'نصف كيلو من فضلك.', 'Yarım kilo, lütfen.']],
skills: { order: ['tens and units', 'العشرات والآحاد'], big: ['hundreds and thousands', 'المئات والآلاف'], th: ['first, second, third', 'الأول، الثاني، الثالث'], which: ['the right question and answer', 'السؤال والجواب المناسبان'] }
});
