/* Real life · Travelling between cities. Original dialogue. Times and prices are examples. */
TY.scenario('travel', {
level: 'A1', min: 20,
can: [['Buy a bus or train ticket', 'شراء تذكرة حافلة أو قطار'], ['Compare two journeys', 'المقارنة بين رحلتين'], ['Ask how long it takes and where it leaves from', 'السؤال عن المدة ومكان الانطلاق']],
listen: ['First time: bus or train? Second time: when does it leave, and how long does it take?', 'المرة الأولى: حافلة أم قطار؟ المرة الثانية: متى تنطلق وكم تستغرق؟'],
scene: ['Yusuf wants to visit Selin’s family in Bursa. He asks at a ticket office.', 'يريد يوسف زيارة عائلة سيلين في بورصة فيسأل في مكتب التذاكر.'],
lines: [
  ['Yusuf', 'İyi günler. Yarın Bursa’ya gitmek istiyorum.', 'Good day. I want to go to Bursa tomorrow.', 'نهارك سعيد. أريد الذهاب إلى بورصة غدًا.'],
  ['Görevli', 'Otobüs mü, feribot mu?', 'By bus or by ferry?', 'بالحافلة أم بالعبّارة؟'],
  ['Yusuf', 'Hangisi daha hızlı?', 'Which one is faster?', 'أيهما أسرع؟'],
  ['Görevli', 'Feribot daha hızlı, iki saat sürüyor. Otobüs üç saat ama daha ucuz.', 'The ferry is faster, it takes two hours. The bus takes three, but it’s cheaper.', 'العبّارة أسرع وتستغرق ساعتين. الحافلة ثلاث ساعات لكنها أرخص.'],
  ['Yusuf', 'O zaman otobüs. Sabah kaçta var?', 'The bus, then. When is there one in the morning?', 'الحافلة إذن. متى توجد صباحًا؟'],
  ['Görevli', 'Sekizde, dokuz buçukta ve on birde.', 'At eight, half past nine and eleven.', 'في الثامنة والتاسعة والنصف والحادية عشرة.'],
  ['Yusuf', 'Dokuz buçuk çok iyi. Bir bilet, pencere kenarı, lütfen.', 'Half past nine is very good. One ticket, a window seat, please.', 'التاسعة والنصف ممتازة. تذكرة واحدة بجانب النافذة من فضلك.'],
  ['Görevli', 'Gidiş dönüş mü?', 'Return?', 'ذهابًا وإيابًا؟'],
  ['Yusuf', 'Hayır, tek yön. Nereden kalkıyor?', 'No, one way. Where does it leave from?', 'لا، ذهابًا فقط. من أين تنطلق؟'],
  ['Görevli', 'Otogardan, on yedinci perondan. Yarım saat önce orada olun.', 'From the bus station, platform seventeen. Be there half an hour before.', 'من محطة الحافلات، الرصيف السابع عشر. كن هناك قبل نصف ساعة.'],
  ['Yusuf', 'Dokuzda. Tamam, teşekkürler!', 'At nine. OK, thank you!', 'في التاسعة. حسنًا، شكرًا!']
],
words: [['otogar', 'bus station', 'محطة الحافلات'], ['peron', 'platform', 'رصيف'], ['tek yön', 'one way', 'ذهاب فقط'], ['gidiş dönüş', 'return', 'ذهاب وإياب'], ['pencere kenarı', 'window seat', 'مقعد بجانب النافذة'], ['koridor', 'aisle', 'الممر'], ['bagaj', 'luggage', 'الأمتعة'], ['mola', 'break, stop on the way', 'استراحة']],
phrases: [
  ['… gitmek istiyorum.', 'I want to go to …', 'أريد الذهاب إلى …', 'Ankara’ya gitmek istiyorum.'],
  ['Yol ne kadar sürüyor?', 'How long does the journey take?', 'كم تستغرق الرحلة؟', 'Otobüsle yol ne kadar sürüyor?'],
  ['Hangisi daha ucuz?', 'Which one is cheaper?', 'أيهما أرخص؟', 'Tren mi, otobüs mü, hangisi daha ucuz?'],
  ['Mola nerede?', 'Where do we stop?', 'أين الاستراحة؟', 'Affedersiniz, mola kaç dakika?']
],
grammar: [['a1-daha', ['Hangisi daha hızlı? Two journeys, one question.', '‏Hangisi daha hızlı?‎ رحلتان وسؤال واحد.']], ['a1-numbers', ['On yedinci peron: platforms, like floors, take -(I)ncI.', '‏on yedinci peron: الأرصفة مثل الطوابق تأخذ ‎-(I)ncI.']], ['a1-once', ['Yarım saat önce: half an hour before.', '‏yarım saat önce: قبل نصف ساعة.']]],
notes: [['You may need your ID or passport to buy a ticket between cities. Ask: Kimlik lazım mı?', 'قد تحتاج إلى الهوية أو جواز السفر لشراء تذكرة بين المدن. اسأل: ‏Kimlik lazım mı?'], ['Orada olun, “be there”, is an order form from A2.', '‏Orada olun‎ «كن هناك» صيغة أمر من A2.']],
q: [
  ['a1-daha', ['mc', 'Hangisi daha ucuz?', ['Otobüs', 'Feribot', 'İkisi aynı'], 0, '“Otobüs üç saat ama daha ucuz.”', '«Otobüs üç saat ama daha ucuz.»']],
  ['a1-saat', ['mc', 'Yusuf’un otobüsü kaçta kalkıyor?', ['9.30', '8.00', '9.00'], 0, '“Dokuz buçuk çok iyi.”', '«Dokuz buçuk çok iyi.»', { no: { '9.00': ['At nine he must be at the station.', 'في التاسعة عليه أن يكون في المحطة.'], '8.00': ['There is a bus at eight, but he does not take it.', 'توجد حافلة في الثامنة لكنه لا يأخذها.'] } }]],
  ['a1-numbers', ['mc', 'Kaçıncı peron?', ['On yedinci', 'Yedinci', 'On birinci'], 0, '“On yedinci perondan.”', '«On yedinci perondan.»']],
  ['a1-istemek', ['tf', 'Yusuf gidiş dönüş bilet istiyor.', false, '“Hayır, tek yön.”', '«Hayır, tek yön.»']],
  ['a1-daha', ['tr', 'Which one is faster?', 'أيهما أسرع؟', 'Hangisi daha hızlı?']]
],
aloud: ['Yarın Bursa’ya gitmek istiyorum.', 'Hangisi daha hızlı?', 'Yol ne kadar sürüyor?', 'Bir bilet, pencere kenarı, lütfen.'],
role: { goal: ['Buy a train ticket to Ankara for Friday. Compare two trains and choose one.', 'اشترِ تذكرة قطار إلى أنقرة ليوم الجمعة. قارن بين قطارين واختر واحدًا.'], start: 'a', steps: {
  a: { say: ['Görevli', 'Buyurun, nereye?', 'Yes, where to?', 'تفضل، إلى أين؟'], opts: [['Cuma günü Ankara’ya bir bilet, lütfen.', 'b', true, 'Day, goal, how many: everything in one sentence.', 'اليوم والوجهة والعدد: كل شيء في جملة واحدة.'], ['Ankara’da bir bilet.', 'b', false, '-da is “in Ankara”. You want “to”: Ankara’ya.', '‎-da تعني «في أنقرة». تريد «إلى»: ‏Ankara’ya.'], ['Ankara’dan geliyorum.', 'a', false, 'That says you come from Ankara.', 'هذه تعني أنك قادم من أنقرة.']] },
  b: { say: ['Görevli', 'Cuma iki tren var: onda ve on dörtte.', 'There are two trains on Friday: at ten and at two in the afternoon.', 'يوم الجمعة قطاران: في العاشرة وفي الثانية بعد الظهر.'], opts: [['Hangisi daha hızlı?', 'c', true, 'daha compares the two.', '‏daha تقارن بين الاثنين.'], ['Hangisi en hızlı?', 'c', false, 'Understood. For two things daha is the normal word.', 'مفهومة. لشيئين الكلمة المعتادة daha.']] },
  c: { say: ['Görevli', 'On treni dört saat, on dört treni beş saat sürüyor. Ama ikincisi daha ucuz.', 'The ten o’clock train takes four hours, the two o’clock train five. But the second one is cheaper.', 'قطار العاشرة يستغرق أربع ساعات وقطار الثانية خمس ساعات. لكن الثاني أرخص.'], opts: [['Onda gidiyorum. Pencere kenarı var mı?', 'd', true, 'You decide and ask for a seat.', 'تقرر وتسأل عن المقعد.'], ['İkinci daha ucuz, onu alıyorum. Pencere kenarı var mı?', 'd2', true, 'A good reason, and the right pronoun: onu.', 'سبب جيد والضمير الصحيح: ‏onu.'], ['Bir saat.', 'c', false, 'What do you mean? Choose a train: Onda gidiyorum.', 'ماذا تقصد؟ اختر قطارًا: ‏Onda gidiyorum.']] },
  d: { say: ['Görevli', 'Var. Dördüncü vagon. Tren onda kalkıyor.', 'Yes. Carriage four. The train leaves at ten.', 'نعم. العربة الرابعة. ينطلق القطار في العاشرة.'], opts: [['Dördüncü vagon. Teşekkürler, iyi günler!', 'z', true, 'You repeat the important part.', 'تكرر الجزء المهم.'], ['Dört vagon mu alıyorum?', 'z', false, 'That asks if you are buying four carriages! Dördüncü is “the fourth”.', 'هذه تسأل إن كنت تشتري أربع عربات! ‏dördüncü تعني «الرابعة».']] },
  d2: { say: ['Görevli', 'Var. Altıncı vagon. Tren on dörtte kalkıyor.', 'Yes. Carriage six. The train leaves at two in the afternoon.', 'نعم. العربة السادسة. ينطلق القطار في الثانية بعد الظهر.'], opts: [['Altıncı vagon. Teşekkürler, iyi günler!', 'z', true, 'You repeat the important part.', 'تكرر الجزء المهم.'], ['Altı vagon mu alıyorum?', 'z', false, 'That asks if you are buying six carriages! Altıncı is “the sixth”.', 'هذه تسأل إن كنت تشتري ست عربات! ‏altıncı تعني «السادسة».']] },
  z: { say: ['Görevli', 'İyi yolculuklar!', 'Have a good journey!', 'رحلة سعيدة!'], end: true } },
  recap: [['How many trains are there on Friday?', 'كم قطارًا يوم الجمعة؟', 'İki tren var.'], ['How long does the faster one take?', 'كم يستغرق الأسرع؟', 'Dört saat.'], ['Which one is cheaper?', 'أيهما أرخص؟', 'İkinci tren daha ucuz.']] },
again: [['Plan a real trip from your city. Say the times, the price and how long it takes, aloud.', 'خطط لرحلة حقيقية من مدينتك. قل المواعيد والسعر والمدة بصوت عالٍ.'], ['Change roles: you are the clerk, and the first bus is full.', 'بدّل الأدوار: أنت الموظف والحافلة الأولى ممتلئة.']]
});
