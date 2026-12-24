/* B1 · 2C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b1-2c', {
tag: 'b1-dolayli-emir', min: 105, sittings: 3,
can: [['Pass on an order or a request', 'أن تنقل أمرًا أو طلبًا'], ['Report advice you were given', 'أن تنقل نصيحة قيلت لك'], ['Ask for and give permission', 'أن تطلب الإذن وتمنحه'], ['Talk about choosing a profession', 'أن تتحدث عن اختيار المهنة']],
warm: [
  ['b1-mak-ma', ['mc', 'Babam ___ istiyor. (ben)', ['okumamı', 'okumak', 'okumanı'], 0, 'my studying.', 'أن أدرس أنا.', { no: { 'okumak': ['Then father wants to study.', 'عندها الأب يريد أن يدرس.'], 'okumanı': ['That is “you”.', 'هذه «أنت».'] } }]],
  ['a2-emir', ['do', 'Say it politely', 'قلها بأدب', 'Bekleme!', 'Beklemeyin!|Lütfen beklemeyin!', 'bekle-me-yin.', 'bekle-me-yin.']],
  ['a2-diye', ['mc', 'Doktor “Dinlenin” ___.', ['dedi', 'diye dedi', 'sordu'], 0, 'demek without diye.', '‏demek بلا diye.']]
],
intro: {
  title: 'Müdür ne istedi?', en: 'What did the manager want?', ar: 'ماذا أراد المدير؟',
  scene: ['Emre missed the meeting because he was at the dentist’s. Mei tells him what was said.', 'فات إمره الاجتماع لأنه كان عند طبيب الأسنان. تخبره مي بما قيل.'],
  lines: [
    ['Emre', 'Toplantıda ne konuştunuz?', 'What did you talk about at the meeting?', 'عمَّ تحدثتم في الاجتماع؟'],
    ['Mei', 'Sevgi Hanım raporu cumaya kadar bitirmemizi istedi.', 'Sevgi Hanım wanted us to finish the report by Friday.', 'طلبت السيدة سفغي أن ننهي التقرير قبل الجمعة.'],
    ['Emre', 'Peki benim ne yapmamı söyledi?', 'And what did she tell me to do?', 'وماذا قالت أن أفعل أنا؟'],
    ['Mei', 'Senin müşterileri aramanı söyledi.', 'She told you to call the customers.', 'قالت أن تتصل أنت بالزبائن.'],
    ['Emre', 'Bugün konuşamam! Doktor iki saat konuşmamamı söyledi.', 'I can’t talk today! The doctor told me not to talk for two hours.', 'لا أستطيع الكلام اليوم! قال الطبيب ألا أتكلم ساعتين.'],
    ['Mei', 'Şu anda konuşuyorsun ama …', 'But you’re talking right now …', 'لكنك تتكلم الآن …']
  ],
  notice: [
    ['mc', '“Müşterileri ara!” → müşterileri aramanı söyledi. What happened to the order?', [['it became a noun with “your”', 'صار اسمًا مع «ـكَ»'], ['it stayed the same', 'بقي كما هو'], ['it became a question', 'صار سؤالًا']], 0, 'ara → arama-n-ı: “your calling”.', '‏ara ← arama-n-ı: «اتصالك».', { plain: true, pr: '\u200e“Müşterileri ara!”\u200e ← ‏müşterileri aramanı söyledi.‎ ماذا حدث للأمر؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Raporu ne zamana kadar bitirecekler?', ['Cumaya kadar', 'İki saatte', 'Pazartesiye kadar'], 0, '“Raporu cumaya kadar bitirmemizi istedi.”', '«Raporu cumaya kadar bitirmemizi istedi.»']
  ]
},
rules: [
  { h: ['From order to report', 'من الأمر إلى النقل'],
    p: [['“Bekle!” dedi repeats the words. Beklememi söyledi reports them: bekle-me-m-i, “my waiting”. You know this form from 2A; now söylemek follows.', '‏“Bekle!” dedi‎ تكرر الكلام. ‏Beklememi söyledi‎ تنقله: ‏bekle-me-m-i «انتظاري». تعرف هذه الصيغة من 2A وتتبعها الآن söylemek.'], ['The ending shows who must act: beklememi (I), beklemeni (you), beklemesini (he), beklememizi, beklemenizi, beklemelerini.', 'اللاحقة تُظهر من عليه أن يفعل: ‏beklememi (أنا)، ‏beklemeni (أنت)، ‏beklemesini (هو)، ‏beklememizi, beklemenizi, beklemelerini.']],
    parts: [[[['bekle', 's', 'wait', 'ينتظر'], ['me', 'n', 'waiting', 'الانتظار'], ['m', 'o', 'my', 'ـي'], ['i', 'c', 'object', 'مفعول']], '(he told) me to wait', '(قال) أن أنتظر']],
    table: { head: ['Who acts', '“Bekle!”', '“Gel!”'], rows: [['ben', 'beklememi', 'gelmemi'], ['sen', 'beklemeni', 'gelmeni'], ['o', 'beklemesini', 'gelmesini'], ['biz', 'beklememizi', 'gelmemizi'], ['siz', 'beklemenizi', 'gelmenizi'], ['onlar', 'beklemelerini', 'gelmelerini']] },
    check: [['mc', '“Kitabı getir!” Öğretmen bana kitabı ___ söyledi.', ['getirmemi', 'getirmeni', 'getirmesini'], 0, 'I bring it: -mem + -i.', 'أنا أحضره: ‎-mem + ‎-i.', { skill: 'who', no: { 'getirmeni': ['That is “you bring it”.', 'هذه «أن تحضره أنت».'], 'getirmesini': ['That is “he brings it”.', 'هذه «أن يحضره هو».'] } }]] },
  { h: ['Told not to: a second -mA', 'النهي: ‎-mA ثانية'],
    p: [['“Gelme!” → gelmememi söyledi. Two times -me: the first is “not”, the second makes the noun. It looks long, but say it in rhythm: gel-me-me-mi.', '‏“Gelme!” ← gelmememi söyledi.‎ ‎-me مرتان: الأولى للنفي والثانية تصنع الاسم. تبدو طويلة لكن قلها بإيقاع: ‏gel-me-me-mi.']],
    pair: [['Gitmemi söyledi.', 'He told me to go.', 'قال أن أذهب.'], ['Gitmememi söyledi.', 'He told me not to go.', 'قال ألا أذهب.']],
    check: [['mc', '“Burada sigara içmeyin!” Bize sigara ___ söyledi.', ['içmememizi', 'içmemizi', 'içmeyin'], 0, 'iç-me-me-miz-i: not.', '‏iç-me-me-miz-i: نهي.', { skill: 'neg', no: { 'içmemizi': ['Only one -me: then he told us TO smoke!', '‎-me واحدة: عندها قال لنا أن ندخن!'], 'içmeyin': ['Those are his own words; then use dedi.', 'هذا كلامه نفسه، واستخدم معه dedi.'] } }]] },
  { h: ['Told, wanted, asked, advised', 'قال، أراد، رجا، نصح'],
    p: [['The verb gives the tone: söylemek, to tell; istemek, to want; rica etmek, to ask kindly; tavsiye etmek / önermek, to advise; beklemek, to expect.', 'الفعل يعطي النبرة: ‏söylemek يقول؛ ‏istemek يريد؛ ‏rica etmek يرجو؛ ‏tavsiye etmek / önermek ينصح؛ ‏beklemek يتوقع.'], ['Who is told stands in -(y)A with söylemek (bana söyledi), but in -DAn with istemek and rica etmek (benden istedi).', 'من يُقال له يأخذ ‎-(y)A مع söylemek (‏bana söyledi) و ‎-DAn مع istemek و rica etmek (‏benden istedi).']],
    check: [['mc', 'She asked very kindly: Komşum ___ sesi kısmamı rica etti.', ['benden', 'bana', 'beni'], 0, 'rica etmek: “from me”.', '‏rica etmek: «مني».', { pr: 'طلبت بلطف شديد: ‏Komşum ___ sesi kısmamı rica etti.', skill: 'verb', no: { 'bana': ['That goes with söylemek.', 'هذه مع söylemek.'], 'beni': ['Not an object here.', 'ليست مفعولًا هنا.'] } }]] },
  { h: ['Permission: -mAsInA izin vermek', 'الإذن: ‎-mAsInA izin vermek'],
    p: [['izin vermek takes -(y)A: Gitmeme izin verdi, he let me go. Oturmama izin verir misiniz? Would you let me sit? Not allowed: Girmemize izin vermediler.', '‏izin vermek تأخذ ‎-(y)A: ‏Gitmeme izin verdi‎ سمح لي بالذهاب. ‏Oturmama izin verir misiniz?‎ هل تسمحون لي بالجلوس؟ والمنع: ‏Girmemize izin vermediler.']],
    check: [['mc', 'Annem geç saatte dışarı ___ izin vermiyor.', ['çıkmama', 'çıkmamı', 'çıkmamdan'], 0, 'izin vermek: çıkmam + a.', '‏izin vermek: ‏çıkmam + a.', { skill: 'verb', no: { 'çıkmamı': ['That goes with istemek.', 'هذه مع istemek.'], 'çıkmamdan': ['That goes with korkmak.', 'هذه مع korkmak.'] } }]] }
],
graded: [
  { h: ['1. Told to', '1. قيل أن أفعل'], ex: [['Doktor bol su içmemi söyledi.', 'The doctor told me to drink plenty of water.', 'قال الطبيب أن أشرب ماء كثيرًا.'], ['Annem eve erken gelmemizi istedi.', 'My mother wanted us to come home early.', 'أرادت أمي أن نعود إلى البيت باكرًا.'], ['Hocam bu kitabı okumamı tavsiye etti.', 'My teacher advised me to read this book.', 'نصحني أستاذي بقراءة هذا الكتاب.']] },
  { h: ['2. Told not to', '2. قيل ألا أفعل'], ex: [['Babam geç kalmamamı söyledi.', 'My father told me not to be late.', 'قال أبي ألا أتأخر.'], ['Polis buraya park etmememizi rica etti.', 'The police officer asked us not to park here.', 'طلب الشرطي ألا نوقف السيارة هنا.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Sana ne yapmanı söyledi?', 'What did he tell you to do?', 'ماذا قال أن تفعل؟'], ['Fotoğraf çekmeme izin verir misiniz?', 'Would you let me take a photo?', 'هل تسمحون لي بالتقاط صورة؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Alo Can, ablan seni aradı.', 'Hello Can, your sister called you.', 'ألو جان، اتصلت بك أختك.'], ['— Ne dedi?', 'What did she say?', 'ماذا قالت؟'], ['— Eve gelirken ekmek almanı istedi.', 'She wanted you to buy bread on your way home.', 'طلبت أن تشتري الخبز في طريق عودتك.'], ['— Yine mi ben? Peki, alırım!', 'Me again? All right, I’ll get it!', 'أنا مرة أخرى؟ حسنًا، سأشتريه!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Danışman acele etmememi ve önce birkaç meslek denememi önerdi.', 'The adviser suggested that I shouldn’t hurry and should try a few professions first.', 'اقترح المرشد ألا أستعجل وأن أجرب بضع مهن أولًا.'], ['Herkes benim avukat olmamı bekliyordu ama ben aşçı olmaya karar verdim.', 'Everybody expected me to become a lawyer, but I decided to be a cook.', 'توقع الجميع أن أصبح محاميًا لكنني قررت أن أكون طباخًا.']] }
],
coreNote: ['Words for talking about yourself and your future.', 'كلمات للحديث عن نفسك ومستقبلك.'],
core: [
  { h: ['What you are like', 'كيف أنت'], w: [['kişilik', [['kişiliğim', 'my personality', 'شخصيتي']], [['güçlü bir kişilik', 'a strong personality', 'شخصية قوية']]], ['yetenek', [['yeteneğin', 'your talent', 'موهبتك']], [['müzik yeteneği', 'a talent for music', 'موهبة موسيقية']]], ['huy', [['huyum', 'my habit, nature', 'طبعي']], [['kötü bir huy', 'a bad habit', 'طبع سيئ']]], ['arzu', [['arzum', 'my wish', 'رغبتي']], [['büyük bir arzu', 'a great desire', 'رغبة كبيرة']]], ['yetişkin', [['yetişkinler', 'adults', 'البالغون']], [['genç bir yetişkin', 'a young adult', 'شاب بالغ']]]] },
  { h: ['Talking and asking', 'الكلام والطلب'], w: [['rica etmek', [['rica ederim', 'I beg you; you’re welcome', 'أرجوك؛ عفوًا']], [['birinden bir şey rica etmek', 'to ask someone for something', 'طلب شيء من شخص بلطف']]], ['şikâyet etmek', [['şikâyet etti', 'he complained', 'اشتكى']], [['gürültüden şikâyet etmek', 'to complain about noise', 'الشكوى من الضجيج']]], ['bahsetmek', [['bahsetti', 'she mentioned', 'ذكرت']], [['işinden bahsetmek', 'to talk about one’s job', 'الحديث عن العمل']]], ['söz tutmak', [['sözünü tuttu', 'he kept his word', 'وفى بوعده']], [['sözünü tutmak', 'to keep one’s word', 'الوفاء بالوعد']]]] },
  { h: ['Dangers and details', 'أخطار وتفاصيل'], w: [['tehlike', [['tehlikeli', 'dangerous', 'خطير']], [['tehlikede olmak', 'to be in danger', 'أن يكون في خطر']]], ['ayrıntı', [['ayrıntılar', 'details', 'التفاصيل']], [['ayrıntılı anlatmak', 'to tell in detail', 'الشرح بالتفصيل']]], ['kaçınmak', [['kaçının', 'avoid (polite)', 'تجنبوا']], [['tartışmaktan kaçınmak', 'to avoid arguing', 'تجنب الجدال']]]] }
],
extra: [['tavsiye etmek', 'to advise', 'ينصح'], ['önermek', 'to suggest', 'يقترح'], ['izin vermek (-(y)A)', 'to allow', 'يسمح'], ['beklemek', 'to expect', 'يتوقع'], ['danışman', 'adviser', 'مرشد'], ['bölüm seçmek', 'to choose a subject', 'اختيار التخصص'], ['mühendis', 'engineer', 'مهندس'], ['pişman olmak', 'to regret', 'يندم']],
guided: [
  ['match', [['gelmemi', 'that I come · أن آتي'], ['gelmeni', 'that you come · أن تأتي'], ['gelmesini', 'that he comes · أن يأتي'], ['gelmemizi', 'that we come · أن نأتي'], ['gelmememi', 'that I don’t come · ألا آتي']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['mc', '“Otur!” Bana ___ söyledi.', ['oturmamı', 'oturmanı', 'oturmamamı'], 0, 'I sit: otur-ma-m-ı.', 'أنا أجلس: ‏otur-ma-m-ı.', { skill: 'who', hint: ['Who has to sit down?', 'من عليه أن يجلس؟'], see: ['Beklememi söyledi.', 'He told me to wait.', 'قال أن أنتظر.'], no: { 'oturmanı': ['bana: it is about me.', '‏bana: الأمر لي.'], 'oturmamamı': ['Two -ma: that is “not to sit”.', '‎-ma مرتان: «ألا أجلس».'] } }],
  ['fill', 'Öğretmen bizden sessiz ol___ istedi.', 'mamızı', 'that we …', 'ol-ma-mız-ı.', 'ol-ma-mız-ı.', { stem: 'ol', skill: 'who', hint: ['The noun, “our”, then the object ending.', 'الاسم ثم «ـنا» ثم علامة المفعول.'] }],
  ['mc', '“Korkma!” Annem bana ___ söyledi.', ['korkmamamı', 'korkmamı', 'korkmama'], 0, 'not: kork-ma-ma-m-ı.', 'نهي: ‏kork-ma-ma-m-ı.', { skill: 'neg', hint: ['Count the -ma.', 'عُدّ ‎-ma.'], no: { 'korkmamı': ['Then mother wants you to be afraid!', 'عندها تريد أمك أن تخاف!'], 'korkmama': ['The object ending is missing.', 'تنقص علامة المفعول.'] } }],
  ['order', 'Doktor bana dinlenmemi tavsiye etti.', 'The doctor advised me to rest.', 'نصحني الطبيب بالراحة.', { hint: ['Who, to whom, what, advised.', 'من، لمن، ماذا، نصح.'] }],
  ['mc', 'Müdür işten erken ___ izin verdi. (ben)', ['çıkmama', 'çıkmamı', 'çıkmam'], 0, 'izin vermek: -a.', '‏izin vermek: ‎-a.', { skill: 'verb', hint: ['Which case does izin vermek take?', 'أي حالة تأخذ izin vermek؟'], no: { 'çıkmamı': ['That goes with söylemek and istemek.', 'هذه مع söylemek و istemek.'], 'çıkmam': ['The case is missing.', 'تنقص الحالة.'] } }],
  ['mc', 'Ali’ye söyle, beni ___.', ['arasın', 'aramasını', 'aramanı'], 0, 'After söyle, with a pause: let him call me.', 'بعد söyle ووقفة: فليتصل بي.', { skill: 'who', hint: ['There is a comma: a new small sentence.', 'توجد فاصلة: جملة صغيرة جديدة.'], no: { 'aramasını': ['Correct without the comma: Ali’ye beni aramasını söyle.', 'صحيحة بلا فاصلة: ‏Ali’ye beni aramasını söyle.'], 'aramanı': ['That is “you call”.', 'هذه «أن تتصل أنت».'] } }],
  ['fill', 'Annem bana odamı topla___ söyledi.', 'mamı', 'that I …', 'topla-ma-m-ı.', 'topla-ma-m-ı.', { stem: 'topla', skill: 'who', hint: ['Mother speaks, I act.', 'الأم تتكلم وأنا أفعل.'] }]
],
practice: [
  ['do', 'Report it: he told me', 'انقلها: قال لي', '“Kapıyı kapat!”', 'Kapıyı kapatmamı söyledi.|Bana kapıyı kapatmamı söyledi.', 'kapat-ma-m-ı.', 'kapat-ma-m-ı.', { skill: 'who' }],
  ['do', 'Report it: he told us', 'انقلها: قال لنا', '“Burada bekleyin!”', 'Burada beklememizi söyledi.|Bize burada beklememizi söyledi.', 'bekle-me-miz-i.', 'bekle-me-miz-i.', { skill: 'who' }],
  ['do', 'Report it: she told me', 'انقلها: قالت لي', '“Geç kalma!”', 'Geç kalmamamı söyledi.|Bana geç kalmamamı söyledi.', 'kal-ma-ma-m-ı.', 'kal-ma-ma-m-ı.', { skill: 'neg' }],
  ['do', 'Give back the original words (sen)', 'أعد الكلام الأصلي', 'Babam ders çalışmamı söyledi.', 'Ders çalış!|“Ders çalış!”', 'çalışmam → çalış!', '‏çalışmam ← çalış!', { skill: 'who' }],
  ['fill', 'Komşum bizden bağırma___ rica etti.', 'mamızı', 'that we don’t …', 'bağır-ma-ma-mız-ı.', 'bağır-ma-ma-mız-ı.', { stem: 'bağırma', skill: 'neg' }],
  ['tr', 'He told me to wait.', 'قال لي أن أنتظر.', 'Beklememi söyledi.|Bana beklememi söyledi.|O bana beklememi söyledi.', { skill: 'who' }],
  ['tr', 'My mother wants us to eat.', 'تريد أمي أن نأكل.', 'Annem yemek yememizi istiyor.|Annem yememizi istiyor.|Annem bizim yemek yememizi istiyor.', { skill: 'who' }],
  ['tr', 'Would you let me sit here? (siz)', 'هل تسمحون لي بالجلوس هنا؟', 'Burada oturmama izin verir misiniz?|Buraya oturmama izin verir misiniz?', { skill: 'verb' }],
  ['fix', 'Bana gel söyledi.', 'Bana gelmemi söyledi.|Bana “Gel” dedi.', 'Report: gelmemi. Or quote: “Gel” dedi.', 'انقل: ‏gelmemi. أو اقتبس: ‏“Gel” dedi.', { skill: 'who' }],
  ['fix', 'Doktor bana sigara içmeni yasakladı.', 'Doktor bana sigara içmemi yasakladı.|Doktor bana sigara içmeyi yasakladı.', 'bana goes with -mem.', '‏bana مع ‎-mem.', { skill: 'who' }],
  ['build', 'dayım / ben / yurt dışı / oku- / öner- (geçmiş)', 'Dayım yurt dışında okumamı önerdi.|Dayım bana yurt dışında okumamı önerdi.|Dayım benim yurt dışında okumamı önerdi.', 'Report your uncle’s advice.', 'انقل نصيحة خالك.', { skill: 'who' }]
],
dictation: [['Doktor dinlenmemi söyledi.', 'The doctor told me to rest.', 'قال الطبيب أن أستريح.'], ['Babam geç kalmamamı istedi.', 'My father wanted me not to be late.', 'أراد أبي ألا أتأخر.'], ['Gitmeme izin verdi.', 'She let me go.', 'سمحت لي بالذهاب.']],
readMore: [
  ['mc', 'Which moment decided Can’s future?', [['smelling the sick earth with his uncle', 'شم التراب المريض مع عمه'], ['the school test', 'اختبار المدرسة'], ['his mother’s hands', 'يدا أمه']], 0, '“Birinin buna bir çare bulmasını bekliyorum.” That night he could not sleep.', '«Birinin buna bir çare bulmasını bekliyorum.» لم يستطع النوم تلك الليلة.', { plain: true, pr: 'أي لحظة حددت مستقبل جان؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', 'What does his father ask for at the end?', [['that Can takes responsibility for his choice', 'أن يتحمل جان مسؤولية اختياره'], ['that Can becomes a teacher', 'أن يصبح جان معلمًا'], ['that Can waits a year', 'أن ينتظر جان سنة']], 0, 'He must not say later: “My father wanted it.”', 'ألا يقول لاحقًا: «أبي أراد ذلك».', { plain: true, pr: 'ماذا يطلب أبوه في النهاية؟', ask: ['Detail', 'تفصيل'] }]
],
summary: { task: ['Close the text. What does each person want Can to do? One sentence each: father, mother, uncle, adviser.', 'أغلق النص. ماذا يريد كل شخص من جان؟ جملة لكل واحد: الأب والأم والخال والمرشد.'], model: 'Babası öğretmen olmasını istiyor. Annesi dikişe yaklaşmamasını söylüyor. Dayısı avukat olmasını öneriyor. Danışman açık havada çalışmasını tavsiye ediyor. Can ise ziraat mühendisi olmaya karar veriyor.' },
mission: { title: ['Everybody has advice for me', 'الجميع ينصحني'], task: ['Tell what your family, teachers and friends told you to do about your future, and what you decided. Aloud first, then write.', 'احكِ ماذا قالت لك عائلتك ومعلموك وأصدقاؤك عن مستقبلك وماذا قررت. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['Two people and what they wanted: -mAmI istedi', 'شخصان وما أراداه: ‎-mAmI istedi'], ['Something you were told NOT to do', 'شيء قيل لك ألا تفعله'], ['The best advice you got', 'أفضل نصيحة تلقيتها'], ['Your decision: -mAyA karar verdim', 'قرارك: ‎-mAyA karar verdim'], ['Your advice to a younger person', 'نصيحتك لمن هو أصغر منك']],
  model: 'Annem doktor olmamı istiyordu, dedem ise dükkânda onunla çalışmamı bekliyordu. Öğretmenim başka ülkeye gitmekten korkmamamı söyledi. Bu, en iyi tavsiyeydi. Sonunda Türkiye’de mimarlık okumaya karar verdim. Annem önce üzüldü ama gitmeme izin verdi. Şimdi küçük kardeşime herkesi dinlemesini ama kararı kendisinin vermesini tavsiye ediyorum.' },
aloud: ['Beklememi söyledi.', 'Geç kalmamamı istedi.', 'Oturmama izin verir misiniz?', 'Sana ne yapmanı söyledi?'],
auto: { min: 55, need: [['any', 2, 'mamı|memi|manı|meni|masını|mesini|mamızı|memizi|mamamı|mememi', 'reported requests, twice', 'نقل الطلب مرتين'], ['any', 1, 'karar', 'karar vermek', 'karar vermek']] },
slips: [
  { who: 'ar', bad: 'Bana söyledi ki bekle.', good: 'Bana beklememi söyledi.', why: ['“Qāla lī an antaẓir”: the “an” disappears into -memi.', '«قال لي أن أنتظر»: «أن» تذوب في ‎-memi.'] },
  { who: 'en', bad: 'O söyledi beni beklemek.', good: 'Bana beklememi söyledi.', why: ['“Told me to wait”: bana, and the verb last.', '‏bana والفعل في النهاية.'] },
  { who: 'all', bad: 'Bana gelmeni söyledi.', good: 'Bana gelmemi söyledi.', why: ['The ending follows the person who acts.', 'اللاحقة تتبع من يقوم بالفعل.'] },
  { who: 'all', bad: 'Gitmemi izin verdi.', good: 'Gitmeme izin verdi.', why: ['izin vermek takes -(y)A.', '‏izin vermek تأخذ ‎-(y)A.'] }
],
test: [
  ['mc', '“Beni ara!” Selin ona kendisini ___ söyledi.', ['aramasını', 'aramamı', 'aramanı'], 0, 'he calls: -masını.', 'هو يتصل: ‎-masını.', { skill: 'who' }],
  ['mc', '“Sakın telefonuma dokunma!” Ablam telefonuna ___ söyledi. (ben)', ['dokunmamamı', 'dokunmamı', 'dokunmama'], 0, 'Two -ma: not.', '‎-ma مرتان: نهي.', { skill: 'neg' }],
  ['fill', 'Polis bizden kimlik göster___ istedi.', 'memizi', 'that we …', 'göster-me-miz-i.', 'göster-me-miz-i.', { stem: 'göster', skill: 'who' }],
  ['mc', 'Hocam sınavda sözlük ___ izin vermedi.', ['kullanmamıza', 'kullanmamızı', 'kullanmamızdan'], 0, 'izin vermek: -a.', '‏izin vermek: ‎-a.', { skill: 'verb' }],
  ['do', 'Report it: he told me', 'انقلها: قال لي', '“Yavaş konuş!”', 'Yavaş konuşmamı söyledi.|Bana yavaş konuşmamı söyledi.', 'konuş-ma-m-ı.', 'konuş-ma-m-ı.', { skill: 'who' }],
  ['do', 'Report it: she asked us kindly', 'انقلها: رجتنا بلطف', '“Lütfen gitmeyin!”', 'Gitmememizi rica etti.|Bizden gitmememizi rica etti.', 'git-me-me-miz-i.', 'git-me-me-miz-i.', { skill: 'neg' }],
  ['tr', 'What did he tell you to do? (sen)', 'ماذا قال لك أن تفعل؟', 'Sana ne yapmanı söyledi?|O sana ne yapmanı söyledi?|Ne yapmanı söyledi?', { skill: 'who' }],
  ['tr', 'My teacher advised me to read a lot.', 'نصحني معلمي بأن أقرأ كثيرًا.', 'Öğretmenim çok okumamı tavsiye etti.|Öğretmenim bana çok okumamı tavsiye etti.|Hocam çok okumamı tavsiye etti.|Öğretmenim çok kitap okumamı tavsiye etti.', { skill: 'verb' }],
  ['fix', 'Annem bana yemek yapmasını söyledi. (I should cook)', 'Annem bana yemek yapmamı söyledi.', 'I cook: yapmamı.', 'أنا أطبخ: ‏yapmamı.', { skill: 'who' }],
  ['fix', 'Bana sormamı izin verdi.', 'Bana sormama izin verdi.|Sormama izin verdi.', 'izin vermek: -a.', '‏izin vermek: ‎-a.', { skill: 'verb' }]
],
recall: [['He told me to wait.', 'قال لي أن أنتظر.', 'Beklememi söyledi.'], ['He told me not to go.', 'قال لي ألا أذهب.', 'Gitmememi söyledi.'], ['The doctor told me to rest.', 'قال الطبيب أن أستريح.', 'Doktor dinlenmemi söyledi.'], ['What did she tell you to do? (sen)', 'ماذا قالت لك أن تفعل؟', 'Sana ne yapmanı söyledi?'], ['My father wants me to study.', 'يريد أبي أن أدرس.', 'Babam okumamı istiyor.'], ['She let me go.', 'سمحت لي بالذهاب.', 'Gitmeme izin verdi.'], ['He kept his word.', 'وفى بوعده.', 'Sözünü tuttu.']],
skills: { who: ['told whom to do it', 'قيل لمن أن يفعل'], neg: ['told not to', 'قيل ألا يفعل'], verb: ['verbs and their cases', 'الأفعال وحالاتها'] }
});
