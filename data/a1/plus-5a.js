/* A1 · 5A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a1-5a', {
tag: 'a1-saat', min: 110, sittings: 4,
can: [['Tell the time in Turkish', 'أن تقول الوقت بالتركية'], ['Say at what time something happens', 'أن تقول في أي ساعة يحدث شيء'], ['Make and change an appointment on the phone', 'أن تحجز موعدًا بالهاتف وتغيّره'], ['Say from when until when', 'أن تقول من متى إلى متى']],
warm: [
  ['a1-numbers', ['fill', '45: ___', 'kırk beş', 'number', '45 is kırk beş.', '45 هي kırk beş.']],
  ['a1-acc', ['suf', 'Sekiz___ bekliyorum. (8)', 'i', ['ı', 'i', 'yi', 'e'], 'sekiz: i. You need this ending for the clock.', 'sekiz: حركة i. تحتاج إلى هذه اللاحقة للساعة.', { stem: 'Sekiz', no: { 'e': ['That is “to eight”. You need that one today too!', 'هذه «إلى ثمانية»، وستحتاج إليها اليوم أيضًا!'] } }]],
  ['a1-dat-abl', ['tr', 'from home to work', 'من البيت إلى العمل', 'evden işe']]
],
intro: {
  title: 'Randevum kaçta?', en: 'What time is my appointment?', ar: 'متى موعدي؟',
  scene: ['Hana calls the hairdresser. She has only one free hour on Friday.', 'تتصل هنا بمصفف الشعر. لديها ساعة فارغة واحدة يوم الجمعة.'],
  lines: [
    ['Hana', 'İyi günler. Cuma günü için randevu istiyorum.', 'Good day. I’d like an appointment for Friday.', 'نهارك سعيد. أريد موعدًا ليوم الجمعة.'],
    ['Kuaför', 'Tabii. Saat kaçta?', 'Of course. At what time?', 'طبعًا. في أي ساعة؟'],
    ['Hana', 'Üçte boş musunuz?', 'Are you free at three?', 'هل أنتم متفرغون في الثالثة؟'],
    ['Kuaför', 'Üç dolu. Dördü çeyrek geçe uygun mu?', 'Three is taken. Is a quarter past four all right?', 'الثالثة محجوزة. هل الرابعة والربع مناسبة؟'],
    ['Hana', 'Saç kesimi ne kadar sürüyor? Beş buçukta dersim var.', 'How long does a haircut take? I have a lesson at half past five.', 'كم تستغرق قصة الشعر؟ لدي درس في الخامسة والنصف.'],
    ['Kuaför', 'Kırk dakika. Beşe beş kala bitiyor.', 'Forty minutes. It finishes at five to five.', 'أربعون دقيقة. تنتهي في الخامسة إلا خمس دقائق.'],
    ['Hana', 'Harika! Cuma, dördü çeyrek geçe. Teşekkürler.', 'Great! Friday, a quarter past four. Thank you.', 'رائع! الجمعة الرابعة والربع. شكرًا.']
  ],
  notice: [
    ['mc', 'Dördü çeyrek geçe, beşe beş kala. Which one is after the hour?', ['dördü çeyrek geçe', 'beşe beş kala'], 0, 'geç- means pass: the time has passed four. kal- means remain: five minutes remain to five.', '‏geç- تعني مضى، و kal- تعني بقي: بقي خمس دقائق للخامسة.', { pr: '‏Dördü çeyrek geçe, beşe beş kala: أيهما بعد الساعة؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Hana’nın randevusu kaçta?', ['16.15', '15.00', '17.30'], 0, '“Dördü çeyrek geçe.”', '«Dördü çeyrek geçe.»', { no: { '15.00': ['That was her wish, but three is taken.', 'هذا ما أرادته لكن الثالثة محجوزة.'], '17.30': ['That is her lesson.', 'هذا درسها.'] } }]
  ]
},
rules: [
  { h: ['Two questions: Saat kaç? Saat kaçta?', 'سؤالان: Saat kaç? و Saat kaçta?'],
    p: [['Saat kaç? What time is it? Saat üç. It is three.', '‏Saat kaç?‎ كم الساعة؟ ‏Saat üç.‎ الثالثة.'], ['Saat kaçta? At what time? Saat üçte. At three. Here you hear the place ending -DA again.', '‏Saat kaçta?‎ في أي ساعة؟ ‏Saat üçte.‎ في الثالثة. نفس لاحقة المكان ‎-DA.'], ['Half past: buçuk. Saat üç buçuk, half past three. At 12.30 people say yarım.', 'والنصف: ‏buçuk.‎ ‏Saat üç buçuk‎ الثالثة والنصف. وفي 12.30 يقولون yarım.']],
    build: { ends: ['da', 'de', 'ta', 'te'], words: [['bir', 'de'], ['üç', 'te'], ['beş', 'te'], ['altı', 'da'], ['sekiz', 'de'], ['dokuz', 'da'], ['on', 'da'], ['buçuk', 'ta']] },
    check: [['mc', '— Film saat kaçta? — ___', ['Dokuzda.', 'Dokuz.', 'Dokuzu.'], 0, 'kaçta asks “at”, so -da.', '‏kaçta تسأل «في أي ساعة» إذن ‎-da.', { skill: 'at', no: { 'Dokuz.': ['That answers Saat kaç?', 'هذا جواب ‏Saat kaç?'], 'Dokuzu.': ['You need that form for “past nine”.', 'تحتاج إلى هذه الصيغة لـ «بعد التاسعة».'] } }]] },
  { h: ['After the hour: -(y)I geçiyor', 'بعد الساعة: ‎-(y)I geçiyor'],
    p: [['From the full hour to half past, the hour takes -(y)I: Üçü on geçiyor, ten past three. Think of it as “it is passing three by ten”.', 'من رأس الساعة حتى النصف تأخذ الساعة ‎-(y)I: ‏Üçü on geçiyor‎ الثالثة وعشر دقائق، أي «يتجاوز الثلاثةَ بعشر».'], ['A quarter is çeyrek: Üçü çeyrek geçiyor.', 'الربع çeyrek: ‏Üçü çeyrek geçiyor.']],
    build: { ends: ['ı', 'i', 'u', 'ü', 'yı', 'yi'], words: [['bir', 'i'], ['iki', 'yi'], ['üç', 'ü'], ['beş', 'i'], ['altı', 'yı'], ['yedi', 'yi'], ['dokuz', 'u'], ['on', 'u']] },
    check: [['mc', '07.10: Saat ___.', ['yediyi on geçiyor', 'yediye on geçiyor', 'yedi on geçiyor'], 0, 'Past: -(y)I.', 'بعد: ‎-(y)I.', { skill: 'past', no: { 'yediye on geçiyor': ['-(y)A goes with var: before the hour.', '‎-(y)A تأتي مع var: قبل الساعة.'], 'yedi on geçiyor': ['The hour needs an ending.', 'الساعة تحتاج إلى لاحقة.'] } }]] },
  { h: ['Before the hour: -(y)A var', 'قبل الساعة: ‎-(y)A var'],
    p: [['After half past, look at the next hour. It takes -(y)A: Dörde on var, ten to four, “ten remain to four”.', 'بعد النصف انظر إلى الساعة التالية. تأخذ ‎-(y)A: ‏Dörde on var‎ أي «بقي عشر إلى الأربعة»: الرابعة إلا عشر.'], ['Dört is the one to remember: dördü, dörde.', '‏dört هي التي تتغير: ‏dördü, dörde.']],
    build: { ends: ['a', 'e', 'ya', 'ye'], words: [['bir', 'e'], ['iki', 'ye'], ['üç', 'e'], ['altı', 'ya'], ['yedi', 'ye'], ['sekiz', 'e'], ['dokuz', 'a'], ['on', 'a']] },
    check: [['mc', '08.45: Saat ___.', ['dokuza çeyrek var', 'sekize çeyrek var', 'dokuzu çeyrek geçiyor'], 0, 'A quarter remains to nine.', 'بقي ربع إلى التاسعة.', { skill: 'to', no: { 'sekize çeyrek var': ['That is 07.45. Take the next hour.', 'هذه 07.45. خذ الساعة التالية.'], 'dokuzu çeyrek geçiyor': ['That is 09.15.', 'هذه 09.15.'] } }]] },
  { h: ['At ten past, at ten to: geçe, kala', 'في الثالثة وعشر، في الرابعة إلا عشر: geçe و kala'],
    p: [['Now: geçiyor and var. At what time: geçe and kala. Tren üçü on geçe kalkıyor. Tren dörde on kala kalkıyor.', 'الآن: ‏geçiyor و var.‎ في أي ساعة: ‏geçe و kala.‎ ‏Tren üçü on geçe kalkıyor. Tren dörde on kala kalkıyor.']],
    table: { head: ['', 'Saat kaç?', 'Saat kaçta?'], rows: [['3.00', 'Saat üç.', 'Saat üçte.'], ['3.10', 'Üçü on geçiyor.', 'Üçü on geçe.'], ['3.30', 'Üç buçuk.', 'Üç buçukta.'], ['3.50', 'Dörde on var.', 'Dörde on kala.']] },
    check: [['mc', 'Otobüs saat kaçta kalkıyor? — ___ (10.05)', ['Onu beş geçe.', 'Onu beş geçiyor.', 'Ona beş kala.'], 0, 'At, and past: geçe.', 'في الساعة، وبعدها: ‏geçe.', { skill: 'gece', no: { 'Onu beş geçiyor.': ['That says what time it is now.', 'هذه تقول كم الساعة الآن.'], 'Ona beş kala.': ['That is 09.55.', 'هذه 09.55.'] } }]] },
  { h: ['From nine to five', 'من التاسعة إلى الخامسة'],
    p: [['-DAn … -(y)A kadar: Dokuzdan beşe kadar çalışıyorum. The same works for days and places: pazartesiden cumaya kadar, evden okula kadar.', '‎-DAn … -(y)A kadar: ‏Dokuzdan beşe kadar çalışıyorum.‎ وكذلك للأيام والأماكن: ‏pazartesiden cumaya kadar.']],
    check: [['mc', 'Eczane sekizden yedi___ kadar açık.', ['ye', 'yi', 'de'], 0, 'kadar takes -(y)A.', '‏kadar تأخذ ‎-(y)A.', { skill: 'until', no: { 'yi': ['That is for “past”: yediyi on geçiyor.', 'هذه لـ «بعد»: ‏yediyi on geçiyor.'], 'de': ['That is “at seven”.', 'هذه «في السابعة».'] } }]] }
],
graded: [
  { h: ['1. What time is it?', '1. كم الساعة؟'], ex: [['Saat beş buçuk.', 'It’s half past five.', 'الخامسة والنصف.'], ['Saat ikiyi yirmi geçiyor.', 'It’s twenty past two.', 'الثانية وعشرون دقيقة.'], ['Saat ona çeyrek var.', 'It’s a quarter to ten.', 'العاشرة إلا ربعًا.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Toplantı üçte değil, dörtte.', 'The meeting is not at three, it’s at four.', 'الاجتماع ليس في الثالثة بل في الرابعة.'], ['Banka on ikiden bire kadar açık değil.', 'The bank is not open from twelve to one.', 'البنك ليس مفتوحًا من الثانية عشرة إلى الواحدة.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Affedersiniz, saat kaç?', 'Excuse me, what time is it?', 'عفوًا، كم الساعة؟'], ['Ders saat kaçta bitiyor?', 'What time does the lesson end?', 'في أي ساعة ينتهي الدرس؟'], ['Saat kaça kadar açıksınız?', 'Until what time are you open?', 'حتى أي ساعة أنتم مفتوحون؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Kaçta buluşuyoruz?', 'What time are we meeting?', 'متى نلتقي؟'], ['— Yedide uygun mu?', 'Is seven all right?', 'هل السابعة مناسبة؟'], ['— Biraz erken. Yedi buçukta?', 'A bit early. At half past seven?', 'مبكرة قليلًا. السابعة والنصف؟'], ['— Anlaştık!', 'Agreed!', 'اتفقنا!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Sekize on kala evden çıkıyorum, dokuza kadar ofisteyim.', 'I leave home at ten to eight and I’m at the office by nine.', 'أخرج من البيت في الثامنة إلا عشر وأكون في المكتب حتى التاسعة.'], ['Pazartesiden perşembeye kadar kurs var, cuma boşum.', 'There is a course from Monday to Thursday; I’m free on Friday.', 'توجد دورة من الاثنين إلى الخميس، وأنا متفرغ يوم الجمعة.']] }
],
coreNote: ['Learn these for appointments.', 'احفظها للمواعيد.'],
core: [
  { h: ['Clock words', 'كلمات الساعة'], w: [['dakika', [['on dakika', 'ten minutes', 'عشر دقائق']], [['Bir dakika, lütfen.', 'One moment, please.', 'لحظة من فضلك.']]], ['çeyrek', [['üçü çeyrek geçiyor', 'a quarter past three', 'الثالثة والربع']], [['bir çeyrek ekmek', 'a quarter of a loaf', 'ربع رغيف']]], ['buçuk', [['dört buçukta', 'at half past four', 'في الرابعة والنصف']], [['bir buçuk saat', 'an hour and a half', 'ساعة ونصف']]]] },
  { h: ['Appointments', 'المواعيد'], w: [['randevu', [['randevum var', 'I have an appointment', 'لدي موعد']], [['randevu almak', 'to make an appointment', 'أخذ موعد']]], ['toplantı', [['toplantıdayım', 'I’m in a meeting', 'أنا في اجتماع']], [['acil toplantı', 'an urgent meeting', 'اجتماع عاجل']]], ['gecikmek', [['on dakika gecikiyorum', 'I’m ten minutes late', 'أتأخر عشر دقائق']], [['Özür dilerim, geciktim.', 'Sorry, I’m late.', 'آسف، تأخرت.']]]] }
],
extra: [['geçiyor, geçe', 'past (now / at)', 'بعد (الآن / في)'], ['var, kala', 'to (now / at)', 'إلا (الآن / في)'], ['yarım', 'half past twelve; half', 'الثانية عشرة والنصف؛ نصف'], ['sürmek', 'to last, to take time', 'يستغرق'], ['kalkmak', 'to leave (bus, train)', 'ينطلق (حافلة، قطار)'], ['Anlaştık!', 'Agreed!', 'اتفقنا!'], ['Eyvah!', 'Oh no!', 'يا إلهي!']],
guided: [
  ['match', [['06.00', 'altı'], ['06.15', 'altıyı çeyrek geçiyor'], ['06.30', 'altı buçuk'], ['06.45', 'yediye çeyrek var'], ['06.55', 'yediye beş var']], 'Match the time.', 'صل الوقت.'],
  ['mc', '11.20: Saat ___.', ['on biri yirmi geçiyor', 'on bire yirmi var', 'on ikiye yirmi var'], 0, 'After the hour: -(y)I geçiyor.', 'بعد الساعة: ‎-(y)I geçiyor.', { skill: 'past', hint: ['Is it before or after half past?', 'هل هو قبل النصف أم بعده؟'], no: { 'on bire yirmi var': ['That is 10.40.', 'هذه 10.40.'], 'on ikiye yirmi var': ['That is 11.40.', 'هذه 11.40.'] } }],
  ['suf', '17.50: Saat altı___ on var.', 'ya', ['ya', 'yı', 'da', 'a'], 'Before the hour: -(y)A var.', 'قبل الساعة: ‎-(y)A var.', { stem: 'altı', skill: 'to', hint: ['var: before the hour. Which ending?', '‏var: قبل الساعة. أي لاحقة؟'], see: ['Beşe on var.', 'It’s ten to five.', 'الخامسة إلا عشر.'], no: { 'yı': ['That goes with geçiyor.', 'هذه مع geçiyor.'], 'da': ['That is “at six”.', 'هذه «في السادسة».'] } }],
  ['suf', 'Saat sekiz___ çeyrek geçiyor.', 'i', ['ı', 'i', 'e', 'yi'], 'After the hour: -(y)I.', 'بعد الساعة: ‎-(y)I.', { stem: 'sekiz', skill: 'past', hint: ['geçiyor: past. Which ending?', '‏geçiyor: بعد. أي لاحقة؟'], see: ['Üçü çeyrek geçiyor.', 'It’s a quarter past three.', 'الثالثة والربع.'], no: { 'e': ['That goes with var.', 'هذه مع var.'] } }],
  ['order', 'Film saat dokuz buçukta başlıyor.', 'The film starts at half past nine.', 'يبدأ الفيلم في التاسعة والنصف.', { hint: ['-ta is on buçuk, the last word of the time.', '‎-ta على buçuk، آخر كلمة في الوقت.'] }],
  ['fill', 'Pazartesiden cuma___ kadar çalışıyorum.', 'ya', 'until', 'kadar: -(y)A.', '‏kadar: ‎-(y)A.', { stem: 'cuma', skill: 'until', hint: ['cuma ends in a vowel.', 'تنتهي cuma بحركة.'] }],
  ['mc', 'Tren ___ kalkıyor. (13.50)', ['ikiye on kala', 'ikiye on var', 'ikiyi on geçe'], 0, 'At, and before the hour: kala.', 'في الساعة، وقبلها: ‏kala.', { skill: 'gece', hint: ['Is it “now” or “at”?', 'هل هو «الآن» أم «في»؟'], no: { 'ikiye on var': ['That is what time it is now.', 'هذه للساعة الآن.'], 'ikiyi on geçe': ['That is 14.10.', 'هذه 14.10.'] } }],
  ['order', 'Yarın için randevu almak istiyorum.', 'I want to make an appointment for tomorrow.', 'أريد أن آخذ موعدًا لغد.', { hint: ['istiyorum comes last.', '‏istiyorum في الآخر.'] }]
],
practice: [
  ['fill', '10.30: Saat ___.', 'on buçuk', 'time', 'buçuk: half past.', '‏buçuk: والنصف.', { skill: 'at' }],
  ['fill', 'Ders saat beş___ bitiyor.', 'te', 'at', 'beş: e, and ş is hard.', 'beş: حركة e و ş مهموس.', { stem: 'beş', skill: 'at' }],
  ['fill', 'Saat on iki___ beş geçiyor.', 'yi', 'past', 'iki + yi.', 'iki + yi.', { stem: 'iki', skill: 'past' }],
  ['fill', '20.45: Saat ___ çeyrek var.', 'dokuza', 'to', 'The next hour: dokuz + a.', 'الساعة التالية: ‏dokuz + a.', { skill: 'to' }],
  ['do', 'Say it as an answer to Saat kaçta?', 'قلها جوابًا عن ‏Saat kaçta?', 'Üçü beş geçiyor.', 'Üçü beş geçe.', 'geçiyor → geçe.', 'geçiyor → geçe.', { skill: 'gece' }],
  ['do', 'Say it as an answer to Saat kaçta?', 'قلها جوابًا عن ‏Saat kaçta?', 'Yediye çeyrek var.', 'Yediye çeyrek kala.', 'var → kala.', 'var → kala.', { skill: 'gece' }],
  ['tr', 'What time is it?', 'كم الساعة؟', 'Saat kaç?', { skill: 'at' }],
  ['tr', 'I work from nine to six.', 'أعمل من التاسعة إلى السادسة.', 'Dokuzdan altıya kadar çalışıyorum.|Saat dokuzdan altıya kadar çalışıyorum.|Ben dokuzdan altıya kadar çalışıyorum.', { skill: 'until' }],
  ['fix', 'Saat dörte on var.', 'Saat dörde on var.', 'dört → dörde.', 'dört → dörde.', { skill: 'to' }],
  ['fix', 'Randevum saat iki.', 'Randevum saat ikide.', '“At” needs -de.', '«في» تحتاج إلى ‎-de.', { skill: 'at' }],
  ['build', 'toplantı / saat / on bir / başla-', 'Toplantı saat on birde başlıyor.', 'Say when the meeting starts.', 'قل متى يبدأ الاجتماع.', { skill: 'at' }]
],
dictation: [['Saat üç buçuk.', 'It’s half past three.', 'الثالثة والنصف.'], ['Dokuza çeyrek var.', 'It’s a quarter to nine.', 'التاسعة إلا ربعًا.'], ['Randevum saat ikide.', 'My appointment is at two.', 'موعدي في الثانية.']],
readMore: [
  ['mc', 'What does Kerem do between two and four?', [['He studies in the library', 'يدرس في المكتبة'], ['He is at the dentist', 'هو عند طبيب الأسنان'], ['He watches the match', 'يشاهد المباراة']], 0, 'ikiden dörde kadar kütüphanede.', '‏ikiden dörde kadar kütüphanede.', { plain: true, pr: 'ماذا يفعل كرم بين الثانية والرابعة؟', ask: ['Detail', 'تفصيل'] }],
  ['mc', 'Why does he say “Eyvah!” at the end?', [['He forgot tomorrow’s exam', 'نسي امتحان الغد'], ['He lost the match', 'خسر المباراة'], ['His phone is broken', 'هاتفه معطل']], 0, 'An exam at seven in the morning, and no time to study.', 'امتحان في السابعة صباحًا ولا وقت للدراسة.', { plain: true, pr: 'لماذا يقول في النهاية \u200e“Eyvah!”\u200e؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text and write three things from Kerem’s day with the time.', 'أغلق النص واكتب ثلاثة أشياء من يوم كرم مع الوقت.'], model: 'Kerem sekizde kalkıyor. Dokuzu çeyrek geçe dersi var. Maç akşam yedide başlıyor.' },
mission: { title: ['Call and change the time', 'اتصل وغيّر الموعد'], task: ['Play both people in a phone call: you and the dentist’s receptionist.', 'العب دور الشخصين في مكالمة: أنت وموظفة عيادة الأسنان.'],
  steps: [['Greet, and say that you want an appointment', 'سلّم وقل إنك تريد موعدًا'], ['The receptionist suggests a time', 'تقترح الموظفة وقتًا'], ['It does not suit you: say why, from when until when', 'لا يناسبك: قل السبب، من متى إلى متى'], ['Agree on another time', 'اتفقا على وقت آخر'], ['Repeat the day and the time', 'كرر اليوم والوقت']],
  model: '— İyi günler, salı günü için randevu istiyorum. — Ona çeyrek kala uygun mu? — Üzgünüm, dokuzdan on ikiye kadar dersim var. — O zaman iki buçuk? — İki buçuk çok iyi. Salı, iki buçukta. Teşekkürler!' },
aloud: ['Affedersiniz, saat kaç?', 'Saat dördü çeyrek geçiyor.', 'Yedi buçukta uygun mu?', 'Saat kaça kadar açıksınız?'],
auto: { min: 25, need: [['any', 1, 'buçukta|geçe|kala', 'buçukta, geçe or kala', '‏buçukta أو geçe أو kala']] },
slips: [
  { who: 'ar', bad: 'Saat üç ve çeyrek.', good: 'Saat üçü çeyrek geçiyor.', why: ['No “and”. The hour takes -ü and geçiyor closes the sentence.', 'لا نقول «الثالثة و الربع» بواو، بل ‎-ü على الساعة ثم geçiyor.'] },
  { who: 'en', bad: 'Üçü otuz geçiyor.', good: 'Üç buçuk.', why: ['Half past is always buçuk.', 'النصف دائمًا buçuk.'] },
  { who: 'all', bad: 'Üçe on geçiyor.', good: 'Üçü on geçiyor.', why: ['geçiyor goes with -(y)I, var with -(y)A.', '‏geçiyor مع ‎-(y)I، و var مع ‎-(y)A.'] },
  { who: 'all', bad: 'Film saat dokuz başlıyor.', good: 'Film saat dokuzda başlıyor.', why: ['“At” is -da.', '«في» هي ‎-da.'] }
],
test: [
  ['mc', '04.25: Saat ___.', ['dördü yirmi beş geçiyor', 'dörde yirmi beş var', 'beşi yirmi beş geçiyor'], 0, 'Past four.', 'بعد الرابعة.', { skill: 'past' }],
  ['mc', '12.40: Saat ___.', ['bire yirmi var', 'biri yirmi geçiyor', 'on ikiye yirmi var'], 0, 'Twenty remain to one.', 'بقي عشرون إلى الواحدة.', { skill: 'to' }],
  ['suf', 'Bire beş var, sonra bir___ on geçiyor.', 'i', ['i', 'ı', 'e', 'de'], 'geçiyor: -i.', '‏geçiyor: ‎-i.', { stem: 'bir', skill: 'past' }],
  ['fill', 'Banka saat on yedi___ kapanıyor.', 'de', 'at', 'yedi ends in i.', 'تنتهي yedi بـ i.', { stem: 'yedi', skill: 'at' }],
  ['fill', 'Müze ondan altı___ kadar açık.', 'ya', 'until', 'kadar: -(y)A.', '‏kadar: ‎-(y)A.', { stem: 'altı', skill: 'until' }],
  ['do', 'Say it as an answer to Saat kaçta?', 'قلها جوابًا عن ‏Saat kaçta?', 'Ona beş var.', 'Ona beş kala.', 'var → kala.', 'var → kala.', { skill: 'gece' }],
  ['tr', 'At what time does the bus leave?', 'في أي ساعة تنطلق الحافلة؟', 'Otobüs saat kaçta kalkıyor?|Otobüs kaçta kalkıyor?|Saat kaçta otobüs kalkıyor?', { skill: 'at' }],
  ['tr', 'I have an appointment at half past three.', 'لدي موعد في الثالثة والنصف.', 'Üç buçukta randevum var.|Saat üç buçukta randevum var.|Benim üç buçukta randevum var.', { skill: 'at' }],
  ['fix', 'Saat altıya çeyrek geçiyor.', 'Saat altıyı çeyrek geçiyor.', 'geçiyor goes with -(y)I.', '‏geçiyor مع ‎-(y)I.', { skill: 'past' }],
  ['fix', 'Salıdan cumadan kadar tatil.', 'Salıdan cumaya kadar tatil.', 'kadar takes -(y)A.', '‏kadar تأخذ ‎-(y)A.', { skill: 'until' }]
],
recall: [['3.00, 3.15, 3.30, 3.45', 'الثالثة، والربع، والنصف، والرابعة إلا ربعًا', 'üç, üçü çeyrek geçiyor, üç buçuk, dörde çeyrek var'], ['What time is it?', 'كم الساعة؟', 'Saat kaç?'], ['At what time?', 'في أي ساعة؟', 'Saat kaçta?'], ['from nine to five', 'من التاسعة إلى الخامسة', 'dokuzdan beşe kadar'], ['at ten to eight', 'في الثامنة إلا عشر', 'sekize on kala'], ['I’d like an appointment.', 'أريد موعدًا.', 'Randevu almak istiyorum.'], ['Sorry, I’m late.', 'آسف، تأخرت.', 'Özür dilerim, geciktim.']],
skills: { at: ['at: -DA and buçuk', 'في: ‎-DA و buçuk'], past: ['past the hour', 'بعد الساعة'], to: ['to the hour', 'قبل الساعة'], gece: ['now or at', 'الآن أم في'], until: ['from … until', 'من … إلى'] }
});
