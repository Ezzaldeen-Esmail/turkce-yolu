/* A1 · Unit 2 · Original texts and exercises. */
TY.add('a1', {
unit: 2,
grammar: [
{
  id: 'a1-loc', lesson: 'a1-2a', title: 'Bulunma durumu -DA', en: 'In, on, at: the locative', ar: 'حالة المكان: في / على / عند',
  text: [
    ['Add -da or -de to say where something is. One ending covers in, on and at.', 'أضف ‎-da‎ أو ‎-de‎ لتحدد مكان الشيء. لاحقة واحدة تقابل في وعلى وعند.'],
    ['After the hard consonants f, s, t, k, ç, ş, h, p the ending becomes -ta or -te.', 'بعد الحروف المهموسة f, s, t, k, ç, ş, h, p تصبح اللاحقة ‎-ta‎ أو ‎-te.'],
    ['With people it means “has”: Kalem kimde? Kalem Ali’de.', 'مع الأشخاص تعني «مع / عند»: ‏Kalem kimde? Kalem Ali’de.']
  ],
  tables: [{ head: ['Last vowel', 'after soft sounds', 'after f s t k ç ş h p'], rows: [['a, ı, o, u', '-da: masada', '-ta: sınıfta'], ['e, i, ö, ü', '-de: evde', '-te: ofiste']] }],
  ex: [['Öğretmen sınıfta.', 'The teacher is in the classroom.', 'المعلم في الصف.'], ['Çay masada.', 'The tea is on the table.', 'الشاي على الطاولة.'], ['Telefon kimde?', 'Who has the phone?', 'مع من الهاتف؟']],
  notes: [['With proper names, write an apostrophe: İstanbul’da, Ahmet’te, Merve’de.', 'مع أسماء العلم نكتب فاصلة عليا: ‏İstanbul’da, Ahmet’te, Merve’de.'], ['For memory: the hard consonants are the letters of “Fıstıkçı Şahap”.', 'للحفظ: الحروف المهموسة مجموعة في عبارة «Fıstıkçı Şahap».']],
  mistakes: [['Ben okulde.', 'Ben okuldayım.', 'The last vowel is u, so -da; and “I am” needs -yım.', 'آخر حركة u لذلك ‎-da، و«أنا» تحتاج ‎-yım.'], ['Kitap dolapda.', 'Kitap dolapta.', 'P is a hard consonant.', '‏p حرف مهموس.']],
  items: [
    ['mc', 'Kitap çanta___.', ['da', 'de', 'ta'], 0, 'Last vowel a, last sound a vowel.', 'آخر حركة a وآخر صوت حركة.'],
    ['mc', 'Sekreter ofis___.', ['de', 'te', 'ta'], 1, 'S is hard, and the last vowel is i.', '‏s مهموس وآخر حركة i.'],
    ['mc', 'Çocuklar park___.', ['da', 'te', 'ta'], 2, 'K is hard, and the last vowel is a.', '‏k مهموس وآخر حركة a.'],
    ['fill', '— Anahtar kim___? — Anahtar Selin’de.', 'de', 'suffix', 'Kimde asks “who has it?”.', '‏kimde تعني «مع من؟».'],
    ['fill', 'Annem mutfak___.', 'ta', 'suffix', 'K is hard; the last vowel is a.', '‏k مهموس وآخر حركة a.'],
    ['order', 'Bilgisayar masada, telefon çantada.', 'The computer is on the desk, the phone is in the bag.', 'الحاسوب على الطاولة والهاتف في الحقيبة.'],
    ['tr', 'The cat is in the garden.', 'القطة في الحديقة.', 'Kedi bahçede.'],
    ['fix', 'Öğrenciler sınıfda.', 'Öğrenciler sınıfta.', 'F is a hard consonant, so -ta.', '‏f حرف مهموس، إذن ‎-ta.']
  ]
},
{
  id: 'a1-var-yok', lesson: 'a1-2a', title: 'Var, yok', en: 'There is, there is not; have, have not', ar: 'يوجد / لا يوجد؛ لدي / ليس لدي',
  text: [
    ['Var means there is or there are. Yok means there is not or there are not. They come at the end of the sentence.', '‏var تعني يوجد، وyok تعني لا يوجد، ويأتيان في آخر الجملة.'],
    ['Ask with Ne var?, Kim var? or … var mı?', 'نسأل بـ Ne var? أو Kim var? أو … var mı?'],
    ['Var and yok also express having: Param var. Vaktim yok.', 'وتعبّران أيضًا عن الامتلاك: ‏Param var. Vaktim yok.']
  ],
  tables: [{ head: ['Yok: it does not exist here', 'Değil: it is not that'], rows: [['Evde süt yok.', 'Bu süt değil.'], ['Bugün ders yok.', 'Ders bugün değil.'], ['Param yok.', 'Ben zengin değilim.']] }],
  ex: [['Buzdolabında ne var?', 'What is in the fridge?', 'ماذا في الثلاجة؟'], ['Sokakta kimse yok.', 'There is nobody in the street.', 'لا أحد في الشارع.'], ['Burada eczane var mı?', 'Is there a pharmacy here?', 'هل توجد صيدلية هنا؟']],
  notes: [['Neler and kimler expect a list: Odada neler var? Masa, yatak, dolap.', '‏neler وkimler تنتظران قائمة: ‏Odada neler var? Masa, yatak, dolap.']],
  mistakes: [['Evde ekmek değil.', 'Evde ekmek yok.', 'Use yok for “there is no”.', 'استخدم yok لمعنى «لا يوجد».'], ['Ben öğrenci yokum.', 'Ben öğrenci değilim.', 'Use değil for “I am not”.', 'استخدم değil لمعنى «لستُ».']],
  items: [
    ['mc', 'Bugün hava soğuk ___.', ['yok', 'değil', 'var'], 1, 'Soğuk is an adjective, so değil.', '‏soğuk صفة، إذن değil.'],
    ['mc', 'Kantinde çay ___, bitti.', ['değil', 'yok', 'var'], 1, 'There is none left.', 'لم يبقَ منه شيء.'],
    ['mc', '— Sınıfta kim var? — ___', ['Masa var.', 'Öğretmen var.', 'Kitaplar var.'], 1, 'Kim asks about people.', '‏kim تسأل عن الأشخاص.'],
    ['fill', 'Odada televizyon var ___?', 'mı', 'question', 'Var takes mı.', '‏var تأخذ mı.'],
    ['order', 'Benim odamda büyük bir pencere var.', 'There is a big window in my room.', 'في غرفتي نافذة كبيرة.'],
    ['tr', 'There is no class today.', 'لا يوجد درس اليوم.', 'Bugün ders yok.|Ders yok bugün.'],
    ['fix', 'Bu film ilginç yok.', 'Bu film ilginç değil.', 'Adjectives take değil.', 'الصفات تأخذ değil.'],
    ['build', 'sokak / üç / kedi / var', 'Sokakta üç kedi var.', 'Say where the cats are. Add the case ending.', 'قل أين القطط وأضف لاحقة الحالة.']
  ]
},
{
  id: 'a1-numbers', lesson: 'a1-2b', title: 'Sayılar · -(I)ncI', en: 'Numbers and ordinal numbers', ar: 'الأعداد والأعداد الترتيبية',
  text: [
    ['Numbers are regular. Say the tens, then the units: yirmi beş is 25. Say yüz and bin without “one”.', 'الأعداد منتظمة: نقول العشرات ثم الآحاد، yirmi beş تعني 25. ونقول yüz و bin دون «واحد».'],
    ['Add -(I)ncI to make an ordinal: bir → birinci, altı → altıncı, dört → dördüncü. In writing, a full stop does the same job: 5. = beşinci.', 'أضف ‎-(I)ncI‎ لتكوين العدد الترتيبي: bir → birinci, altı → altıncı, dört → dördüncü. وفي الكتابة تكفي نقطة: 5. = beşinci.']
  ],
  tables: [{ head: ['1–10', '', '10–1000', ''], rows: [['1', 'bir', '10', 'on'], ['2', 'iki', '20', 'yirmi'], ['3', 'üç', '30', 'otuz'], ['4', 'dört', '40', 'kırk'], ['5', 'beş', '50', 'elli'], ['6', 'altı', '60', 'altmış'], ['7', 'yedi', '70', 'yetmiş'], ['8', 'sekiz', '80', 'seksen'], ['9', 'dokuz', '90', 'doksan'], ['10', 'on', '100 · 1000', 'yüz · bin']] }],
  ex: [['Kaç yaşındasın? Yirmi üç yaşındayım.', 'How old are you? I am twenty-three.', 'كم عمرك؟ عمري ثلاثة وعشرون.'], ['Bu kaç lira? Yüz elli lira.', 'How much is this? A hundred and fifty lira.', 'بكم هذا؟ مئة وخمسون ليرة.'], ['Evim dördüncü katta.', 'My flat is on the fourth floor.', 'بيتي في الطابق الرابع.']],
  notes: [['Dört changes to dörd- before a vowel: dördüncü.', 'تتغير dört إلى dörd- قبل حركة: dördüncü.'], ['Son (last) also takes the ending: sonuncu.', 'كلمة son (الأخير) تأخذ اللاحقة أيضًا: sonuncu.']],
  mistakes: [['bir yüz lira', 'yüz lira', 'Do not say bir before yüz or bin.', 'لا نقول bir قبل yüz أو bin.'], ['dörtüncü', 'dördüncü', 'T softens to d.', 'تتحول t إلى d.']],
  items: [
    ['mc', '47 = ?', ['kırk yedi', 'elli yedi', 'dört yedi'], 0, 'Kırk is 40.', '‏kırk تعني 40.'],
    ['mc', '1.250 = ?', ['bin iki yüz elli', 'bir bin iki yüz elli', 'bin yirmi beş'], 0, 'Bin has no bir before it.', 'لا تأتي bir قبل bin.'],
    ['mc', 'üç → ___', ['üçincü', 'üçüncü', 'üçuncu'], 1, 'The last vowel is ü.', 'آخر حركة ü.'],
    ['fill', 'Otuz artı otuz: ___', 'altmış', 'number', '30 + 30 = 60.', '30 + 30 = 60.'],
    ['fill', 'Perşembe haftanın ___ günü. (4.)', 'dördüncü', 'ordinal', 'Monday is the first day.', 'الاثنين هو اليوم الأول.'],
    ['match', [['18', 'on sekiz'], ['80', 'seksen'], ['60', 'altmış'], ['16', 'on altı'], ['90', 'doksan']]],
    ['tr', 'How old are you? (informal)', 'كم عمرك؟', 'Kaç yaşındasın?|Sen kaç yaşındasın?'],
    ['fix', 'Bu çanta bir yüz lira.', 'Bu çanta yüz lira.', 'Yüz stands alone.', '‏yüz تأتي وحدها.']
  ]
},
{
  id: 'a1-tobe', lesson: 'a1-2c', title: 'İsim cümleleri', en: 'To be: I am, you are …', ar: 'الجملة الاسمية: أنا، أنت …',
  text: [
    ['Turkish has no separate verb “to be” in the present. You add a personal ending to the noun, adjective or place.', 'لا يوجد فعل مستقل بمعنى «يكون» في الحاضر، بل نضيف لاحقة الشخص إلى الاسم أو الصفة أو المكان.'],
    ['For “not”, put the ending on değil. For questions, put it on mI.', 'في النفي نضع اللاحقة على değil، وفي السؤال على mI.']
  ],
  tables: [{ head: ['', '+', '−', '?'], rows: [['ben', 'yorgunum', 'yorgun değilim', 'yorgun muyum?'], ['sen', 'yorgunsun', 'yorgun değilsin', 'yorgun musun?'], ['o', 'yorgun', 'yorgun değil', 'yorgun mu?'], ['biz', 'yorgunuz', 'yorgun değiliz', 'yorgun muyuz?'], ['siz', 'yorgunsunuz', 'yorgun değilsiniz', 'yorgun musunuz?'], ['onlar', 'yorgun(lar)', 'yorgun değil(ler)', 'yorgun(lar) mı?']] }],
  ex: [['Ben işteyim.', 'I am at work.', 'أنا في العمل.'], ['Biz öğrenciyiz.', 'We are students.', 'نحن طلاب.'], ['Aç mısınız?', 'Are you hungry?', 'هل أنتم جائعون؟']],
  notes: [['After a vowel, ben and biz take a y: öğrenci-y-im, evde-y-iz.', 'بعد الحركة نضيف y مع ben و biz: ‏öğrenci-y-im, evde-y-iz.'], ['Turkish often leaves out ben, sen and biz, because the ending shows the person.', 'كثيرًا ما تُحذف الضمائر لأن اللاحقة تدل على الشخص.']],
  mistakes: [['Ben öğretmen.', 'Ben öğretmenim.', 'The ending is needed even with ben.', 'اللاحقة ضرورية حتى مع ben.'], ['Sen yorgunsun mu?', 'Sen yorgun musun?', 'The person goes on mI.', 'لاحقة الشخص تأتي على mI.']],
  items: [
    ['mc', 'Biz çok mutlu___.', ['yuz', 'sunuz', 'yum'], 0, 'Biz after a vowel: -yuz.', '‏biz بعد حركة: ‎-yuz.'],
    ['mc', 'Sen Türk ___?', ['müsün', 'musun', 'mısın'], 0, 'The last vowel is ü.', 'آخر حركة ü.'],
    ['mc', 'Onlar bugün evde ___.', ['yok', 'değiller', 'değiliz'], 1, 'Onlar değiller.', '‏onlar değiller.'],
    ['fill', 'Ben doktor___, hastanede çalışıyorum.', 'um', 'personal ending', 'The last vowel is o, so -um.', 'آخر حركة o، إذن ‎-um.'],
    ['fill', 'Siz nerede___?', 'siniz', 'personal ending', 'Siz takes -siniz after e.', '‏siz تأخذ ‎-siniz‎ بعد e.'],
    ['order', 'Yorgunum çünkü çok işim var.', 'I am tired because I have a lot of work.', 'أنا متعب لأن لدي عملًا كثيرًا.'],
    ['tr', 'I am not ill.', 'لستُ مريضًا.', 'Hasta değilim.|Ben hasta değilim.'],
    ['fix', 'Sen öğrencisin mi?', 'Sen öğrenci misin?', 'The personal ending moves to mi.', 'تنتقل لاحقة الشخص إلى mi.'],
    ['build', 'siz / aç / (soru)', 'Siz aç mısınız?|Aç mısınız?', 'Make a question.', 'كوّن سؤالًا.']
  ]
}],
lessons: [
{
  id: 'a1-2a', pages: '30–33', min: 40,
  goals: [['Say where people and things are', 'تحديد أماكن الأشخاص والأشياء'], ['Say what there is and is not', 'قول ما يوجد وما لا يوجد'], ['Describe a room or a school', 'وصف غرفة أو مدرسة']],
  reading: {
    title: 'Bizim kurs', en: 'Our language course', ar: 'دورتنا',
    p: [
      ['Bizim kurs Beşiktaş’ta, eski bir binada. Binada dört kat var.', 'Our course is in Beşiktaş, in an old building. The building has four floors.', 'دورتنا في بشيكتاش في مبنى قديم. في المبنى أربعة طوابق.'],
      ['Alt katta sekreter ve küçük bir kütüphane var. Kütüphanede sözlükler, romanlar ve dergiler var.', 'On the lower floor there are the secretary and a small library. In the library there are dictionaries, novels and magazines.', 'في الطابق السفلي السكرتيرة ومكتبة صغيرة، وفيها قواميس وروايات ومجلات.'],
      ['Üst katlarda sınıflar var. Bizim sınıfta on iki sandalye, bir yazı tahtası ve büyük bir harita var. Televizyon yok.', 'On the upper floors there are classrooms. In our classroom there are twelve chairs, a board and a big map. There is no television.', 'في الطوابق العليا صفوف. في صفنا اثنا عشر كرسيًا وسبورة وخريطة كبيرة، ولا يوجد تلفاز.'],
      ['Şimdi teneffüs. Sınıfta kimse yok. Mei koridorda, Yusuf bahçede.', 'Now it is break time. There is nobody in the classroom. Mei is in the corridor, Yusuf is in the garden.', 'الآن وقت الاستراحة. لا أحد في الصف. مي في الممر ويوسف في الحديقة.'],
      ['Bahçede kocaman bir ağaç var. Ağaçta bir kedi var! Pamuk mu? Hayır, Pamuk evde.', 'There is a huge tree in the garden. There is a cat in the tree! Is it Pamuk? No, Pamuk is at home.', 'في الحديقة شجرة ضخمة، وعلى الشجرة قطة! هل هي باموك؟ لا، باموك في البيت.']
    ],
    notes: [['kimse yok', '“There is nobody”. Kimse always goes with a negative.', '«لا أحد». تأتي kimse دائمًا مع النفي.'], ['alt katta / üst katta', 'On the lower / upper floor.', 'في الطابق السفلي / العلوي.']],
    q: [['mc', 'Kütüphane nerede?', ['Alt katta', 'Üst katta', 'Bahçede'], 0, '“Alt katta … küçük bir kütüphane var.”', '«Alt katta … küçük bir kütüphane var.»'], ['mc', 'Sınıfta ne yok?', ['Harita', 'Televizyon', 'Yazı tahtası'], 1, '“Televizyon yok.”', '«Televizyon yok.»'], ['mc', 'Yusuf nerede?', ['Koridorda', 'Sınıfta', 'Bahçede'], 2, '“Yusuf bahçede.”', '«Yusuf bahçede.»'], ['tf', 'Ağaçtaki kedi Pamuk.', false, 'Pamuk is at home.', 'باموك في البيت.'], ['tf', 'Binada dört kat var.', true, 'It says so in the first paragraph.', 'مذكور في الفقرة الأولى.']]
  },
  listening: {
    title: 'Gözlüğüm nerede?', en: 'Where are my glasses?', ar: 'أين نظارتي؟',
    prep: ['nerede', 'sehpa', 'çanta'],
    lines: [['Erkek', 'Gözlüğüm nerede? Masada yok!', 'Where are my glasses? They are not on the table!', 'أين نظارتي؟ ليست على الطاولة!'], ['Kadın', 'Çantada mı?', 'Are they in the bag?', 'هل هي في الحقيبة؟'], ['Erkek', 'Hayır, çantada da yok.', 'No, not in the bag either.', 'لا، ليست في الحقيبة أيضًا.'], ['Kadın', 'Banyoda? Mutfakta?', 'In the bathroom? In the kitchen?', 'في الحمّام؟ في المطبخ؟'], ['Erkek', 'Yok, yok! Sehpada sadece gazete var.', 'No, no! There is only a newspaper on the coffee table.', 'لا، لا! على الطاولة الصغيرة جريدة فقط.'], ['Kadın', 'Hasan! Gözlük senin başında!', 'Hasan! The glasses are on your head!', 'حسن! النظارة على رأسك!']],
    q: [['mc', 'Gözlük nerede?', ['Masada', 'Çantada', 'Hasan’ın başında'], 2, 'She says “senin başında”.', 'تقول «senin başında».'], ['mc', 'Sehpada ne var?', ['Gazete', 'Kitap', 'Telefon'], 0, '“Sehpada sadece gazete var.”', '«Sehpada sadece gazete var.»'], ['tf', 'Gözlük banyoda.', false, 'They are on his head.', 'إنها على رأسه.']]
  },
  speaking: {
    scene: ['You want to rent a room. Ask the owner about it on the phone.', 'تريد استئجار غرفة. اسأل صاحبها عنها بالهاتف.'],
    dialog: [['Ev sahibi', 'Merhaba, buyurun.'], ['Sen', 'Merhaba. Ev nerede?', 'Greet and ask where the flat is.', 'سلّم واسأل عن مكان البيت.'], ['Ev sahibi', 'Şişli’de, metro yakın.'], ['Sen', 'Çok güzel. Odada neler var?', 'Ask what is in the room.', 'اسأل ماذا يوجد في الغرفة.'], ['Ev sahibi', 'Yatak, dolap ve masa var.'], ['Sen', 'İnternet var mı?', 'Ask if there is internet.', 'اسأل هل يوجد إنترنت.'], ['Ev sahibi', 'Var, ama balkon yok.'], ['Sen', 'Sorun değil. Teşekkürler, iyi günler!', 'Say it is no problem and end the call.', 'قل لا مشكلة وأنهِ المكالمة.']],
    phrases: [['… var mı?', 'Is there …?', 'هل يوجد …؟'], ['Sorun değil.', 'No problem.', 'لا مشكلة.'], ['Kaçıncı katta?', 'On which floor?', 'في أي طابق؟']],
    prompts: [['Say five things that are in your bag and two that are not.', 'اذكر خمسة أشياء في حقيبتك وشيئين ليسا فيها.'], ['Where is everyone in your family now?', 'أين أفراد عائلتك الآن؟']]
  },
  writing: {
    task: ['Describe your classroom, office or dormitory room. Say what there is, what there is not and where things are.', 'صف صفك أو مكتبك أو غرفتك في السكن: ماذا يوجد وماذا لا يوجد وأين الأشياء.'], words: '20–35',
    model: 'Benim odam ikinci katta. Odada iki yatak ve bir masa var. Bilgisayar masada, kitaplar dolapta. Duvarda bir resim var. Odada televizyon yok.',
    phrases: [['Odada … var.', 'There is … in the room.', 'في الغرفة …'], ['… yok.', 'There is no …', 'لا يوجد …']],
    check: [['I used -da, -de, -ta and -te correctly.', 'استخدمت ‎-da, -de, -ta, -te‎ بشكل صحيح.'], ['I used var and yok.', 'استخدمت var و yok.'], ['There is no plural after a number.', 'لا جمع بعد العدد.']]
  }
},
{
  id: 'a1-2b', pages: '34–37', min: 40,
  goals: [['Count and give phone numbers', 'العدّ وإعطاء رقم الهاتف'], ['Ask prices and ages', 'السؤال عن السعر والعمر'], ['Fill in a simple form', 'ملء استمارة بسيطة']],
  reading: {
    title: 'Pazarda', en: 'At the street market', ar: 'في السوق الشعبي',
    p: [
      ['Bugün çarşamba. Mahallede pazar var. Selin ve Yusuf pazarda.', 'Today is Wednesday. There is a street market in the neighbourhood. Selin and Yusuf are at the market.', 'اليوم الأربعاء. في الحي سوق شعبي. سيلين ويوسف في السوق.'],
      ['— Domates kaç lira? — Kilosu kırk lira abla!', '— How much are the tomatoes? — Forty lira a kilo, sister!', '— بكم الطماطم؟ — الكيلو بأربعين ليرة يا أختي!'],
      ['— İki kilo domates, yarım kilo zeytin, lütfen.', '— Two kilos of tomatoes and half a kilo of olives, please.', '— كيلوان من الطماطم ونصف كيلو زيتون من فضلك.'],
      ['— Tabii! Zeytin altmış lira. Toplam yüz kırk lira.', '— Of course! The olives are sixty lira. The total is a hundred and forty lira.', '— بالتأكيد! الزيتون بستين ليرة. المجموع مئة وأربعون ليرة.'],
      ['Yusuf: Pazar çok ucuz! Markette domates yetmiş lira.', 'Yusuf: The market is very cheap! Tomatoes are seventy lira at the supermarket.', 'يوسف: السوق رخيص جدًا! الطماطم في المتجر بسبعين ليرة.'],
      ['Selin: Evet. Her çarşamba buradayım. Sen kaç yaşındasın amca? Satıcı: Yetmiş üç! Elli yıldır pazardayım.', 'Selin: Yes. I am here every Wednesday. How old are you, uncle? Seller: Seventy-three! I have been at the market for fifty years.', 'سيلين: نعم، أنا هنا كل أربعاء. كم عمرك يا عم؟ البائع: ثلاثة وسبعون! أنا في السوق منذ خمسين سنة.']
    ],
    notes: [['abla, amca', 'Sellers and customers often use family words to be friendly.', 'يستخدم الباعة والزبائن ألفاظ القرابة للتودد.'], ['yarım kilo', 'Half a kilo. Use yarım before a noun and buçuk after a number.', 'نصف كيلو. نستخدم yarım قبل الاسم و buçuk بعد العدد.']],
    q: [['mc', 'Pazarda domatesin kilosu kaç lira?', ['40', '60', '70'], 0, '“Kilosu kırk lira.”', '«Kilosu kırk lira.»'], ['mc', 'Toplam kaç lira?', ['100', '140', '170'], 1, '2 × 40 + 60 = 140.', '2 × 40 + 60 = 140.'], ['mc', 'Pazar hangi gün?', ['Salı', 'Çarşamba', 'Cumartesi'], 1, '“Bugün çarşamba.”', '«Bugün çarşamba.»'], ['tf', 'Markette domates daha ucuz.', false, 'It costs seventy lira there.', 'سعره هناك سبعون ليرة.'], ['mc', 'Satıcı kaç yaşında?', ['50', '63', '73'], 2, '“Yetmiş üç!”', '«Yetmiş üç!»']]
  },
  listening: {
    title: 'Spor salonuna kayıt', en: 'Joining the gym', ar: 'التسجيل في النادي الرياضي',
    prep: ['adres', 'form', 'yaş'],
    lines: [['Kadın', 'Hoş geldiniz. Adınız ve soyadınız?', 'Welcome. Your name and surname?', 'أهلًا بكم. الاسم والكنية؟'], ['Erkek', 'Kerem Aydın.', 'Kerem Aydın.', 'كرم آيدن.'], ['Kadın', 'Kaç yaşındasınız?', 'How old are you?', 'كم عمرك؟'], ['Erkek', 'Yirmi yedi.', 'Twenty-seven.', 'سبعة وعشرون.'], ['Kadın', 'Adresiniz nedir?', 'What is your address?', 'ما عنوانك؟'], ['Erkek', 'Lale Sokak, numara on beş, üçüncü kat.', 'Lale Street, number fifteen, third floor.', 'شارع لالة، رقم خمسة عشر، الطابق الثالث.'], ['Kadın', 'Aylık ücret dokuz yüz lira. Tamam mı?', 'The monthly fee is nine hundred lira. Is that OK?', 'الرسم الشهري تسعمئة ليرة. هل هذا مناسب؟'], ['Erkek', 'Tamam, teşekkürler.', 'OK, thank you.', 'حسنًا، شكرًا.']],
    q: [['mc', 'Kerem kaç yaşında?', ['17', '27', '37'], 1, 'Yirmi yedi is 27.', '‏yirmi yedi تعني 27.'], ['mc', 'Ev numarası kaç?', ['5', '15', '50'], 1, 'On beş is 15.', '‏on beş تعني 15.'], ['mc', 'Kerem kaçıncı katta oturuyor?', ['İkinci', 'Üçüncü', 'Dördüncü'], 1, '“Üçüncü kat.”', '«Üçüncü kat.»'], ['mc', 'Ücret kaç lira?', ['900', '90', '1.900'], 0, 'Dokuz yüz is 900.', '‏dokuz yüz تعني 900.']]
  },
  speaking: {
    scene: ['You are shopping at the greengrocer’s.', 'أنت تتسوق عند بائع الخضار.'],
    dialog: [['Manav', 'Hoş geldiniz, buyurun!'], ['Sen', 'Hoş bulduk. Elma kaç lira?', 'Ask the price of apples.', 'اسأل عن سعر التفاح.'], ['Manav', 'Kilosu elli lira.'], ['Sen', 'İki kilo elma, lütfen.', 'Ask for two kilos.', 'اطلب كيلوين.'], ['Manav', 'Başka?'], ['Sen', 'Bir kilo da …, lütfen.', 'Ask for one more thing.', 'اطلب شيئًا آخر.'], ['Manav', 'Toplam yüz elli lira.'], ['Sen', 'Buyurun. Kolay gelsin!', 'Pay and leave politely.', 'ادفع وودّعه بأدب.']],
    phrases: [['Ne kadar?', 'How much is it?', 'بكم؟'], ['Kart geçiyor mu?', 'Do you take cards?', 'هل تقبلون البطاقة؟'], ['Kolay gelsin!', 'May your work go easily!', 'الله يعطيك العافية!']],
    prompts: [['Say your phone number, then say it backwards.', 'قل رقم هاتفك ثم قله بالعكس.'], ['Say the ages of five people you know.', 'اذكر أعمار خمسة أشخاص تعرفهم.']]
  },
  writing: {
    task: ['Fill in this form about yourself in full sentences: name, age, address, floor, birthday, phone.', 'اكتب معلومات هذه الاستمارة عن نفسك بجمل كاملة: الاسم والعمر والعنوان والطابق وتاريخ الميلاد والهاتف.'], words: '20–35',
    model: 'Benim adım Lina Haddad. Yirmi iki yaşındayım. Adresim Gül Sokak, numara sekiz. Evim beşinci katta. Doğum günüm 3 Mart. Evde dört kişiyiz.',
    phrases: [['… yaşındayım.', 'I am … years old.', 'عمري … سنة.'], ['Adresim …', 'My address is …', 'عنواني …']],
    check: [['I wrote at least two numbers in words.', 'كتبت عددين على الأقل بالحروف.'], ['I used an ordinal number.', 'استخدمت عددًا ترتيبيًا.'], ['I did not use real private details here.', 'لم أكتب بيانات شخصية حقيقية هنا.']]
  }
},
{
  id: 'a1-2c', pages: '38–43', min: 45,
  goals: [['Say how you are and where you are', 'قول كيف أنت وأين أنت'], ['Talk about jobs and places', 'الحديث عن المهن والأماكن'], ['Describe people with opposites', 'وصف الناس بالأضداد']],
  reading: {
    title: 'Herkes nerede?', en: 'Where is everyone?', ar: 'أين الجميع؟',
    p: [
      ['Grup mesajı, saat 13.10', 'Group chat, 13:10', 'رسائل المجموعة، الساعة 13:10'],
      ['Selin: Arkadaşlar, neredesiniz? Ben kafedeyim, çok açım!', 'Selin: Friends, where are you? I am at the café, I am very hungry!', 'سيلين: يا أصدقاء، أين أنتم؟ أنا في المقهى وجائعة جدًا!'],
      ['Yusuf: Ben metrodayım. Metro çok dolu ve sıcak. On dakika!', 'Yusuf: I am on the metro. The metro is very full and hot. Ten minutes!', 'يوسف: أنا في المترو. إنه ممتلئ وحار جدًا. عشر دقائق!'],
      ['Mei: Özür dilerim, ben hâlâ işteyim. Bugün çok yoğunuz. Müdür biraz sinirli.', 'Mei: Sorry, I am still at work. We are very busy today. The manager is a bit angry.', 'مي: أعتذر، ما زلت في العمل. نحن مشغولون جدًا اليوم، والمدير غاضب قليلًا.'],
      ['Emre: Ben evdeyim, hastayım. Doktor değilim ama bence grip!', 'Emre: I am at home, I am ill. I am not a doctor, but I think it is flu!', 'أمره: أنا في البيت، مريض. لست طبيبًا لكن أظنها إنفلونزا!'],
      ['Selin: Geçmiş olsun Emre! Yusuf, sen de aç mısın?', 'Selin: Get well soon, Emre! Yusuf, are you hungry too?', 'سيلين: سلامتك يا أمره! يوسف، هل أنت جائع أيضًا؟'],
      ['Yusuf: Açım, susuzum, yorgunum… ama mutluyum. Bugün cuma!', 'Yusuf: I am hungry, thirsty, tired… but happy. It is Friday!', 'يوسف: جائع وعطشان ومتعب… لكنني سعيد. اليوم الجمعة!']
    ],
    notes: [['bence', '“I think, in my opinion”.', '«برأيي».'], ['hâlâ', '“Still”. Do not mix it up with hala (aunt).', '«ما زال». لا تخلطها مع hala (عمة).']],
    q: [['mc', 'Yusuf nerede?', ['Kafede', 'Metroda', 'Evde'], 1, '“Ben metrodayım.”', '«Ben metrodayım.»'], ['mc', 'Mei neden kafede değil?', ['Hasta', 'İşte, çok yoğun', 'Yorgun'], 1, '“Hâlâ işteyim. Bugün çok yoğunuz.”', '«Hâlâ işteyim. Bugün çok yoğunuz.»'], ['mc', 'Kim hasta?', ['Emre', 'Selin', 'Yusuf'], 0, 'Emre writes “hastayım”.', 'يكتب أمره «hastayım».'], ['tf', 'Emre doktor.', false, '“Doktor değilim.”', '«Doktor değilim.»'], ['tf', 'Metro boş.', false, 'It is very full.', 'إنه ممتلئ جدًا.']]
  },
  listening: {
    title: 'Yeni ev arkadaşım', en: 'My new flatmate', ar: 'زميلي الجديد في السكن',
    prep: ['düzenli', 'sessiz', 'konuşkan'],
    lines: [['Kadın', 'Yeni ev arkadaşın nasıl biri?', 'What is your new flatmate like?', 'كيف هو زميلك الجديد في السكن؟'], ['Erkek', 'Adı Burak. Yirmi dört yaşında, aşçı.', 'His name is Burak. He is twenty-four, a cook.', 'اسمه بوراك، عمره أربعة وعشرون وهو طباخ.'], ['Kadın', 'Aşçı mı? Çok şanslısın!', 'A cook? You are very lucky!', 'طباخ؟ أنت محظوظ جدًا!'], ['Erkek', 'Evet! Burak çok komik ve konuşkan. Ama düzenli değil.', 'Yes! Burak is very funny and talkative. But he is not tidy.', 'نعم! بوراك مضحك وكثير الكلام، لكنه ليس مرتبًا.'], ['Kadın', 'Sen de düzenli değilsin!', 'You are not tidy either!', 'وأنت أيضًا لست مرتبًا!'], ['Erkek', 'Doğru. Bizim mutfak bir felaket!', 'True. Our kitchen is a disaster!', 'صحيح. مطبخنا كارثة!']],
    q: [['mc', 'Burak ne iş yapıyor?', ['Garson', 'Aşçı', 'Öğrenci'], 1, 'He is a cook.', 'هو طباخ.'], ['mc', 'Burak nasıl biri?', ['Komik ve konuşkan', 'Sessiz ve düzenli', 'Ciddi ve kibar'], 0, '“Çok komik ve konuşkan.”', '«Çok komik ve konuşkan.»'], ['tf', 'Erkek düzenli.', false, 'She says he is not tidy, and he agrees.', 'تقول إنه غير مرتب ويوافقها.']]
  },
  speaking: {
    scene: ['A friend calls. You are not where they expect you to be.', 'يتصل بك صديق وأنت لست في المكان الذي يتوقعه.'],
    dialog: [['Emre', 'Alo, neredesin? Evde misin?'], ['Sen', 'Hayır, evde değilim. …dayım.', 'Say you are not at home and where you are.', 'قل إنك لست في البيت واذكر مكانك.'], ['Emre', 'Nasılsın, yorgun musun?'], ['Sen', 'Evet, biraz yorgunum. / Hayır, iyiyim.', 'Say how you feel.', 'قل كيف تشعر.'], ['Emre', 'Akşam boş musun?'], ['Sen', 'Evet, boşum. / Üzgünüm, boş değilim.', 'Say if you are free.', 'قل إن كنت متفرغًا.'], ['Emre', 'Tamam, saat yedide kafedeyiz!'], ['Sen', 'Harika, görüşürüz!', 'Agree and say goodbye.', 'وافق وودّعه.']],
    phrases: [['Ben de.', 'Me too.', 'وأنا أيضًا.'], ['Bence …', 'I think …', 'برأيي …'], ['Nasıl biri?', 'What is he/she like?', 'كيف هو كشخص؟']],
    prompts: [['Describe your best friend with six adjectives.', 'صف أقرب صديق لك بست صفات.'], ['Ask three people where they are now.', 'اسأل ثلاثة أشخاص أين هم الآن.']]
  },
  writing: {
    task: ['Describe yourself and one friend. Use at least four adjectives and one değil.', 'صف نفسك وصديقًا لك. استخدم أربع صفات على الأقل و değil مرة واحدة.'], words: '25–40',
    model: 'Ben Mei. Yirmi sekiz yaşındayım ve mühendisim. Çalışkan ve düzenliyim. Arkadaşım Selin öğrenci. O çok sosyal ve komik. Selin sessiz değil! Biz çok iyi arkadaşız.',
    phrases: [['O çok …', 'He/she is very …', 'هو / هي … جدًا'], ['… ama …', '… but …', '… لكن …']],
    check: [['Every “I am” sentence has a personal ending.', 'كل جملة بمعنى «أنا» فيها لاحقة الشخص.'], ['I used değil with the right ending.', 'استخدمت değil مع اللاحقة الصحيحة.'], ['I used at least four adjectives.', 'استخدمت أربع صفات على الأقل.']]
  }
}]
});
