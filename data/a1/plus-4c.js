/* A1 · 4C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a1-4c', {
tag: 'a1-acc', min: 110, sittings: 4,
can: [['Say whom and what you love, miss, know and are waiting for', 'أن تقول من وماذا تحب وتشتاق إليه وتعرفه وتنتظره'], ['Hear the difference between kitap okuyorum and kitabı okuyorum', 'أن تفرّق بين ‏kitap okuyorum و kitabı okuyorum'], ['Talk about everyone and everything', 'أن تتحدث عن الجميع وعن كل شيء'], ['Write a message to your family', 'أن تكتب رسالة إلى عائلتك']],
warm: [
  ['a1-poss', ['fill', 'Benim anne___ çok iyi.', 'm', '“my”', 'After a vowel -m.', 'بعد حركة ‎-m.', { stem: 'anne' }]],
  ['a1-dat-abl', ['suf', 'Kedi masa___ çıkıyor.', 'ya', ['a', 'ya', 'ye', 'da'], 'masa ends in a vowel: y, a.', 'تنتهي masa بحركة: ‏y ثم a.', { stem: 'masa', no: { 'da': ['It is moving up.', 'هي تتحرك إلى الأعلى.'] } }]],
  ['a1-iyor', ['tr', 'I am reading a book.', 'أقرأ كتابًا.', 'Kitap okuyorum.|Ben kitap okuyorum.|Bir kitap okuyorum.']]
],
intro: {
  title: 'Seni özlüyorum', en: 'I miss you', ar: 'أشتاق إليك',
  scene: ['Yusuf’s little sister Nur calls him from Amman. She wants to know everything.', 'أخت يوسف الصغيرة نور تتصل به من عمّان وتريد أن تعرف كل شيء.'],
  lines: [
    ['Nur', 'Yusuf! Seni çok özlüyorum!', 'Yusuf! I miss you so much!', 'يوسف! أشتاق إليك كثيرًا!'],
    ['Yusuf', 'Ben de seni özlüyorum canım. Herkes nasıl?', 'I miss you too, dear. How is everybody?', 'وأنا أيضًا أشتاق إليك يا عزيزتي. كيف الجميع؟'],
    ['Nur', 'Herkes iyi. Yeni evini görmek istiyorum!', 'Everybody is fine. I want to see your new home!', 'الجميع بخير. أريد أن أرى بيتك الجديد!'],
    ['Yusuf', 'Bak, bu benim odam. Şu resmi görüyor musun?', 'Look, this is my room. Do you see that picture?', 'انظري، هذه غرفتي. هل ترين تلك الصورة؟'],
    ['Nur', 'Evet! O benim resmim! Resmi seviyor musun?', 'Yes! That’s my picture! Do you like the picture?', 'نعم! إنها رسمتي! هل تحب الرسمة؟'],
    ['Yusuf', 'Çok seviyorum. Her sabah ona bakıyorum.', 'I love it. I look at it every morning.', 'أحبها كثيرًا. أنظر إليها كل صباح.'],
    ['Nur', 'Akşam yine ara! Hepimiz seni bekliyoruz.', 'Call again this evening! We’re all waiting for you.', 'اتصل مرة أخرى مساءً! كلنا ننتظرك.']
  ],
  notice: [
    ['mc', 'Seni özlüyorum, evini görmek, resmi seviyorum. What do seni, evini, resmi tell us?', [['who or what the action touches: a definite one', 'من أو ما يقع عليه الفعل، وهو معرّف'], ['where it happens', 'أين يحدث'], ['who does it', 'من يفعل']], 0, 'They all answer “kimi?” or “neyi?”: whom, which thing.', 'كلها جواب عن ‏«kimi?»‎ أو ‏«neyi?»: من؟ أي شيء؟', { plain: true, pr: '‏Seni özlüyorum, evini görmek, resmi seviyorum: على ماذا تدل seni و evini و resmi؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Yusuf’un odasında ne var?', ['Nur’un resmi', 'Nur’un telefonu', 'Nur’un kitabı'], 0, '“O benim resmim!”', '«O benim resmim!»']
  ]
},
rules: [
  { h: ['A book or the book?', 'كتاب أم الكتاب؟'],
    p: [['Kitap okuyorum: I am reading, some book, it does not matter which. Kitabı okuyorum: I am reading the book, the one we both know.', '‏Kitap okuyorum: أقرأ كتابًا ما، لا يهم أيها. ‏Kitabı okuyorum: أقرأ الكتاب الذي نعرفه.'], ['Turkish has no word for “the”. For an object, the ending -(y)I does that work.', 'لا توجد أداة تعريف في التركية. مع المفعول به تقوم اللاحقة ‎-(y)I بعمل «الـ» العربية.']],
    pair: [['Film izliyorum.', 'I’m watching a film, some film', 'أشاهد فيلمًا ما'], ['Filmi izliyorum.', 'I’m watching the film', 'أشاهد الفيلم']],
    check: [['mc', 'Every morning you drink tea, any tea. You say: Her sabah ___ içiyorum.', ['çay', 'çayı', 'çaya'], 0, 'In general: no ending.', 'بشكل عام: بلا لاحقة.', { pr: 'تشرب الشاي كل صباح، أي شاي. تقول: ‏Her sabah ___ içiyorum.', skill: 'def', no: { 'çayı': ['That is one certain tea: çayı iç, it is getting cold!', 'هذه لشاي معيّن: ‏çayı iç!'], 'çaya': ['içmek does not take -(y)A.', '‏içmek لا تأخذ ‎-(y)A.'] } }]] },
  { h: ['The form: -ı, -i, -u, -ü', 'الشكل: ‎-ı, -i, -u, -ü'],
    p: [['Four vowels by harmony. After a vowel put y: arabayı, kediyi. Soft endings again: kitap, kitabı; renk, rengi; çocuk, çocuğu.', 'أربع حركات حسب التوافق. وبعد حركة نضع y: ‏arabayı, kediyi.‎ وتلين الأواخر من جديد: ‏kitap, kitabı; renk, rengi; çocuk, çocuğu.']],
    parts: [[[['ev', 's', 'house', 'بيت'], ['i', 'c', 'the (object)', 'الـ (مفعول به)']], 'the house', 'البيتَ'], [[['kapı', 's', 'door', 'باب'], ['y', 'n', 'linking letter', 'حرف وصل'], ['ı', 'c', 'the (object)', 'الـ (مفعول به)']], 'the door', 'البابَ']],
    build: { ends: ['ı', 'i', 'u', 'ü', 'yı', 'yi', 'yu', 'yü'], words: [['ev', 'i'], ['kapı', 'yı'], ['okul', 'u'], ['kedi', 'yi'], ['soru', 'yu'], ['telefon', 'u'], ['gün', 'ü'], ['araba', 'yı']] },
    check: [['suf', 'Pencere___ kapat, lütfen.', 'yi', ['i', 'yi', 'yı', 'ye'], 'pencere ends in e: y, then i.', 'تنتهي pencere بـ e: ‏y ثم i.', { stem: 'pencere', skill: 'form', hint: ['Two vowels would meet.', 'ستلتقي حركتان.'], no: { 'ye': ['That is “to the window”.', 'هذه «إلى النافذة».'] } }]] },
  { h: ['Always with these', 'دائمًا مع هؤلاء'],
    p: [['Some objects are always definite: names (Selin’i, İstanbul’u), people (beni, seni, onu, bizi, sizi, onları), anything with bu, şu, o or hangi (bu filmi, hangi filmi), and anything with my, your, his (annemi, evini).', 'بعض المفاعيل معرّفة دائمًا: الأسماء (Selin’i, İstanbul’u)، والضمائر (beni, seni, onu, bizi, sizi, onları)، وما يأتي بعد bu و şu و o و hangi، وما فيه ـي، ـك، ـه (annemi, evini).']],
    table: { head: ['', 'whom?', 'to whom?'], rows: [['ben', 'beni', 'bana'], ['sen', 'seni', 'sana'], ['o', 'onu', 'ona'], ['biz', 'bizi', 'bize'], ['siz', 'sizi', 'size']] },
    check: [['mc', 'Bu ___ seviyor musun?', ['şarkıyı', 'şarkı', 'şarkıya'], 0, 'After bu always -(y)I.', 'بعد bu دائمًا ‎-(y)I.', { skill: 'always', no: { 'şarkı': ['“Bu” points at one certain song. What does it need?', '‏bu تشير إلى أغنية معيّنة. ماذا تحتاج؟'], 'şarkıya': ['sevmek takes -(y)I.', '‏sevmek تأخذ ‎-(y)I.'] } }]] },
  { h: ['Not every verb', 'ليس مع كل فعل'],
    p: [['Verbs that chose another ending in 3B keep it: köpekten korkuyorum, sana yardım ediyorum, anneme bakıyorum. The -(y)I verbs: sevmek, özlemek, beklemek, aramak, görmek, tanımak, bilmek, istemek.', 'الأفعال التي اختارت لاحقة أخرى في 3B تحتفظ بها: ‏köpekten korkuyorum, sana yardım ediyorum, anneme bakıyorum.‎ وأفعال ‎-(y)I هي: ‏sevmek, özlemek, beklemek, aramak, görmek, tanımak, bilmek, istemek.']],
    check: [['mc', 'Otobüs___ bekliyoruz, Metin de geliyor.', ['ü', 'e', 'ten'], 0, 'beklemek takes -(y)I: you wait “the bus”.', '‏beklemek تأخذ ‎-(y)I: تنتظر الحافلةَ، كما في العربية.', { skill: 'verb', no: { 'e': ['That goes with binmek.', 'هذه مع binmek.'], 'ten': ['That goes with inmek.', 'هذه مع inmek.'] } }]] },
  { h: ['Everyone, all, whole', 'الجميع، كل، كامل'],
    p: [['Herkes is singular in Turkish: Herkes geliyor. Bütün stands before a noun: bütün arkadaşlar, all the friends; bütün gün, the whole day.', '‏herkes مفرد في التركية: ‏Herkes geliyor.‎ و bütün قبل الاسم: ‏bütün arkadaşlar كل الأصدقاء، bütün gün طوال اليوم.'], ['Hepsi stands alone: all of them. Hepimiz: all of us. Hepiniz: all of you.', '‏hepsi وحدها: كلهم. ‏hepimiz: كلنا. ‏hepiniz: كلكم.']],
    table: { head: ['Word', 'Example', 'Verb'], rows: [['herkes', 'Herkes burada.', 'like o'], ['hepsi', 'Hepsi burada.', 'like o / onlar'], ['hepimiz', 'Hepimiz buradayız.', 'like biz'], ['bütün', 'Bütün öğrenciler burada.', 'like onlar']] },
    check: [['a1-hepsi', ['mc', 'Herkes seni ___.', ['bekliyor', 'bekliyorlar', 'bekliyoruz'], 0, 'Herkes is singular.', '‏herkes مفرد.', { skill: 'all', no: { 'bekliyorlar': ['Many people, but one word: singular.', 'أشخاص كثيرون لكن الكلمة مفردة.'], 'bekliyoruz': ['That goes with hepimiz.', 'هذه مع hepimiz.'] } }]]] }
],
graded: [
  { h: ['1. Whom, what', '1. من وماذا'], ex: [['Seni seviyorum.', 'I love you.', 'أحبك.'], ['Annemi arıyorum.', 'I’m calling my mother.', 'أتصل بأمي.'], ['Bu evi istiyoruz.', 'We want this house.', 'نريد هذا البيت.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Onu tanımıyorum.', 'I don’t know him.', 'لا أعرفه.'], ['Cevabı bilmiyorum.', 'I don’t know the answer.', 'لا أعرف الجواب.'], ['Et yemiyorum.', 'I don’t eat meat. (in general)', 'لا آكل اللحم. (بشكل عام)']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Kimi bekliyorsun?', 'Whom are you waiting for?', 'من تنتظر؟'], ['Beni duyuyor musun?', 'Can you hear me?', 'هل تسمعني؟'], ['Hangi rengi seviyorsun?', 'Which colour do you like?', 'أي لون تحب؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Anahtarı arıyorum. Gördün mü?', 'I’m looking for the key. Have you seen it?', 'أبحث عن المفتاح. هل رأيته؟'], ['— Masanın üstünde. Gözlüğü de unutma!', 'On the table. Don’t forget the glasses either!', 'على الطاولة. ولا تنسَ النظارة أيضًا!'], ['— Hepsini alıyorum, teşekkürler!', 'I’m taking everything, thanks!', 'سآخذ كل شيء، شكرًا!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Ailemi çok özlüyorum, her akşam onları arıyorum.', 'I miss my family a lot; I call them every evening.', 'أشتاق إلى عائلتي كثيرًا وأتصل بهم كل مساء.'], ['Kahve içiyorum ama bu kahveyi sevmiyorum.', 'I drink coffee, but I don’t like this coffee.', 'أشرب القهوة لكنني لا أحب هذه القهوة.'], ['Bütün gün evdeyiz ve hepimiz film izliyoruz.', 'We’re at home all day and we’re all watching films.', 'نحن في البيت طوال اليوم وكلنا نشاهد أفلامًا.']] }
],
coreNote: ['Learn each verb with a definite object.', 'احفظ كل فعل مع مفعول به معرّف.'],
core: [
  { h: ['Messages', 'الرسائل'], w: [['mektup', [['mektubu yazıyorum', 'I’m writing the letter', 'أكتب الرسالة']], [['uzun bir mektup', 'a long letter', 'رسالة طويلة']]], ['e-posta', [['e-postayı okuyorum', 'I’m reading the e-mail', 'أقرأ الرسالة الإلكترونية']], [['e-posta adresi', 'an e-mail address', 'عنوان بريد إلكتروني']]], ['göndermek', [['paketi gönderiyorum', 'I’m sending the parcel', 'أرسل الطرد']], [['mesaj göndermek', 'to send a message', 'إرسال رسالة']]]] },
  { h: ['Family and feeling', 'العائلة والمشاعر'], w: [['almak', [['hediyeyi alıyorum', 'I’m taking the present', 'آخذ الهدية']], [['ekmek almak', 'to buy bread', 'شراء الخبز']]], ['hissetmek', [['iyi hissediyorum', 'I feel well', 'أشعر أنني بخير']], [['yorgun hissetmek', 'to feel tired', 'الشعور بالتعب']]], ['selam söylemek', [['Annene selam söyle!', 'Say hello to your mother!', 'سلّم على أمك!']], [['Aleykümselam', 'a common answer', 'رد شائع']]]] }
],
extra: [['kimi? neyi?', 'whom? what?', 'من؟ ماذا؟ (مفعول به)'], ['canım', 'my dear', 'عزيزي / عزيزتي'], ['yine', 'again', 'مرة أخرى'], ['merak etme', 'don’t worry', 'لا تقلق'], ['hatta', 'even', 'حتى'], ['gürültü', 'noise', 'ضجيج'], ['kazak', 'sweater', 'كنزة'], ['hurma', 'date (fruit)', 'تمر'], ['öpüyorum', 'I kiss you (end of a message)', 'أقبّلك (في نهاية الرسالة)']],
guided: [
  ['match', [['ben', 'beni'], ['sen', 'seni'], ['o', 'onu'], ['biz', 'bizi'], ['onlar', 'onları']], 'Match the person with “whom”.', 'صل الضمير بصيغة المفعول.'],
  ['suf', 'Bu soru___ anlamıyorum.', 'yu', ['u', 'yu', 'yı', 'ya'], 'soru ends in u: y, then u.', 'تنتهي soru بـ u: ‏y ثم u.', { stem: 'soru', skill: 'form', hint: ['Bu …: definite. And soru ends in a vowel.', '‏Bu …: معرّف، و soru تنتهي بحركة.'], see: ['Bu soruyu biliyorum.', 'I know this question.', 'أعرف هذا السؤال.'], no: { 'ya': ['anlamak takes -(y)I.', '‏anlamak تأخذ ‎-(y)I.'] } }],
  ['suf', 'Öğretmen yeni öğrenci___ tanımıyor.', 'yi', ['i', 'yi', 'ye', 'yü'], 'öğrenci ends in i: y, then i.', 'تنتهي öğrenci بـ i: ‏y ثم i.', { stem: 'öğrenci', skill: 'form', hint: ['Last vowel, and what stands between two vowels?', 'آخر حركة، وماذا يقف بين حركتين؟'], see: ['Seni tanıyorum.', 'I know you.', 'أعرفك.'], no: { 'ye': ['tanımak takes -(y)I.', '‏tanımak تأخذ ‎-(y)I.'] } }],
  ['mc', 'Yusuf çalışmıyor, ___ dinliyor. (any music)', ['müzik', 'müziği', 'müziğe'], 0, 'Some music: no ending.', 'موسيقى ما: بلا لاحقة.', { pr: '‏Yusuf çalışmıyor, ___ dinliyor. ‏(أي موسيقى)', skill: 'def', hint: ['Is it one certain piece of music?', 'هل هي مقطوعة معيّنة؟'], no: { 'müziği': ['That is the music we both know.', 'هذه الموسيقى التي نعرفها.'], 'müziğe': ['dinlemek takes -(y)I or nothing.', '‏dinlemek تأخذ ‎-(y)I أو لا شيء.'] } }],
  ['mc', '— Alo? ___ duyuyor musun?', ['Beni', 'Bana', 'Ben'], 0, 'You hear whom? Me: beni.', 'تسمع من؟ أنا: ‏beni.', { skill: 'always', hint: ['Whom do you hear?', 'من تسمع؟'], no: { 'Bana': ['That is “to me”.', 'هذه «إليّ».'], 'Ben': ['That is the one who does it.', 'هذه للفاعل.'] } }],
  ['order', 'Kardeşimi çok özlüyorum.', 'I miss my brother a lot.', 'أشتاق إلى أخي كثيرًا.', { hint: ['Whom first, the verb last.', 'من أولًا، والفعل أخيرًا.'] }],
  ['a1-hepsi', ['mc', '___ öğrenciler bahçede.', ['Bütün', 'Hepsi', 'Herkes'], 0, 'Before a noun: bütün.', 'قبل الاسم: ‏bütün.', { skill: 'all', hint: ['Which one can stand before a noun?', 'أي كلمة تأتي قبل الاسم؟'], no: { 'Hepsi': ['It stands alone: Hepsi bahçede.', 'تأتي وحدها: ‏Hepsi bahçede.'], 'Herkes': ['It stands alone too.', 'تأتي وحدها أيضًا.'] } }]],
  ['fill', 'Selin’___ bekliyoruz.', 'i', 'whom', 'A name is always definite.', 'اسم العلم معرّف دائمًا.', { stem: 'Selin', skill: 'always', hint: ['Selin is a name. Which vowel follows i?', '‏Selin اسم علم. أي حركة تتبع i؟'] }]
],
practice: [
  ['fill', 'Bu telefon___ istiyorum.', 'u', '-(y)I', 'Bu …; last vowel o.', '‏Bu …؛ آخر حركة o.', { stem: 'telefon', skill: 'form' }],
  ['fill', 'Anne, kapı___ açıyor musun?', 'yı', '-(y)I', 'The door: y, then ı.', 'البابَ: ‏y ثم ı.', { stem: 'kapı', skill: 'form' }],
  ['fill', 'Kerem sen___ arıyor.', 'i', 'whom', 'sen + i.', 'sen + i.', { stem: 'sen', skill: 'always' }],
  ['do', 'Say that it is this one', 'قل إنه هذا بالذات (bu)', 'Film izliyorum.', 'Bu filmi izliyorum.', 'With bu always -(y)I.', 'مع bu دائمًا ‎-(y)I.', { skill: 'always' }],
  ['do', 'Say that it is this one', 'قل إنه هذا بالذات (bu)', 'Kitap okuyorum.', 'Bu kitabı okuyorum.', 'kitap → kitabı.', 'kitap → kitabı.', { skill: 'form' }],
  ['tr', 'I love you.', 'أحبك.', 'Seni seviyorum.|Ben seni seviyorum.', { skill: 'always' }],
  ['tr', 'We are waiting for the bus.', 'ننتظر الحافلة.', 'Otobüsü bekliyoruz.|Otobüs bekliyoruz.|Biz otobüsü bekliyoruz.|Biz otobüs bekliyoruz.', { skill: 'verb' }],
  ['a1-hepsi', ['fix', 'Herkes çalışıyorlar.', 'Herkes çalışıyor.', 'Herkes is singular.', '‏herkes مفرد.', { skill: 'all' }]],
  ['fix', 'Ben o seviyorum.', 'Ben onu seviyorum.|Onu seviyorum.', 'o → onu.', 'o → onu.', { skill: 'always' }],
  ['fix', 'Kediyi korkuyorum.', 'Kediden korkuyorum.', 'korkmak keeps -DAn.', '‏korkmak تحتفظ بـ ‎-DAn.', { skill: 'verb' }],
  ['build', 'siz / hangi / şehir / sev-', 'Siz hangi şehri seviyorsunuz?|Hangi şehri seviyorsunuz?', 'Ask which city somebody likes. (şehir loses a vowel)', 'اسأل أي مدينة يحب. ‏(şehir تفقد حركة)', { skill: 'always' }]
],
dictation: [['Seni çok özlüyorum.', 'I miss you a lot.', 'أشتاق إليك كثيرًا.'], ['Bu filmi izlemek istiyorum.', 'I want to watch this film.', 'أريد أن أشاهد هذا الفيلم.'], ['Herkes seni bekliyor.', 'Everyone is waiting for you.', 'الجميع ينتظرك.']],
readMore: [
  ['mc', 'How does Yusuf really feel?', [['He is well, but homesick', 'هو بخير لكنه يشتاق إلى أهله'], ['He hates his new life', 'يكره حياته الجديدة'], ['He is ill', 'هو مريض']], 0, 'He loves his home and his course, and he misses even the noise of his brother.', 'يحب بيته ودورته، ويشتاق حتى إلى ضجيج أخيه.', { plain: true, pr: 'كيف يشعر يوسف حقًا؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', '“Pamuk bile yemek istemedi!” What does this say about Yusuf’s soup?', [['It was not good', 'لم تكن جيدة'], ['It was wonderful', 'كانت رائعة'], ['It was for the cat', 'كانت للقطة']], 0, 'bile: even. Even the cat did not want it.', '‏bile: حتى. حتى القطة لم تُرِد أن تأكلها.', { plain: true, pr: '‏«Pamuk bile yemek istemedi!»: ماذا يقول هذا عن حساء يوسف؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text and write: what does Yusuf love here, and what does he miss?', 'أغلق النص واكتب: ماذا يحب يوسف هنا؟ وإلى ماذا يشتاق؟'], model: 'Yusuf evini ve öğretmenini seviyor. Annesini, babasını ve kardeşini özlüyor.' },
mission: { title: ['A voice message home', 'رسالة صوتية إلى البيت'], task: ['Leave a voice message, in Turkish, for somebody you miss.', 'اترك رسالة صوتية بالتركية لشخص تشتاق إليه.'],
  steps: [['Greet, and say whom you miss', 'سلّم وقل إلى من تشتاق'], ['Say how your home, work or course is', 'قل كيف بيتك أو عملك أو دورتك'], ['One thing you love here, one thing you do not', 'شيء تحبه هنا وشيء لا تحبه'], ['Ask about everybody', 'اسأل عن الجميع'], ['End warmly', 'اختم بكلمات دافئة']],
  model: 'Canım annem! Seni ve babamı çok özlüyorum. Ben iyiyim, yeni evimi çok seviyorum. Kursum güzel ama sabahları erken kalkmayı sevmiyorum. Herkes nasıl? Kardeşimi öp, herkese selam söyle. Akşam seni arıyorum!' },
aloud: ['Seni çok özlüyorum.', 'Beni duyuyor musun?', 'Kimi bekliyorsun?', 'Bu şarkıyı çok seviyorum.'],
auto: { min: 30, need: [['any', 1, 'seni|sizi|annemi|babamı|kardeşimi|ailemi|onu|onları|ablamı', 'whom: seni, annemi …', 'من: ‏seni, annemi …']] },
slips: [
  { who: 'ar', bad: 'Ben sana seviyorum.', good: 'Ben seni seviyorum.', why: ['Love whom? seni. Sana is “to you”.', 'أحب مَن؟ ‏seni.‎ أما sana فهي «إليك».'] },
  { who: 'en', bad: 'Bu film seviyorum.', good: 'Bu filmi seviyorum.', why: ['After bu the object needs -(y)I.', 'بعد bu يحتاج المفعول به إلى ‎-(y)I.'] },
  { who: 'all', bad: 'Her gün çayı içiyorum.', good: 'Her gün çay içiyorum.', why: ['In general there is no ending.', 'بشكل عام لا نضع لاحقة.'] },
  { who: 'all', bad: 'arabaı', good: 'arabayı', why: ['Two vowels cannot meet: y.', 'لا تلتقي حركتان: نضع y.'] },
  { who: 'all', bad: 'Hepsi arkadaşlarım geliyor.', good: 'Bütün arkadaşlarım geliyor.', why: ['Before a noun use bütün.', 'قبل الاسم نستخدم bütün.'] }
],
test: [
  ['suf', 'Çocuk top___ arıyor. Top nerede?', 'u', ['ı', 'u', 'yu', 'a'], 'top: o, and it ends in a consonant.', 'top: حركة o وتنتهي بحرف ساكن.', { stem: 'top', skill: 'form', no: { 'a': ['aramak takes -(y)I.', '‏aramak تأخذ ‎-(y)I.'] } }],
  ['suf', 'Bu oda___ çok seviyorum.', 'yı', ['ı', 'yı', 'yi', 'ya'], 'oda: y, then ı.', 'oda: ‏y ثم ı.', { stem: 'oda', skill: 'form', no: { 'ya': ['sevmek takes -(y)I.', '‏sevmek تأخذ ‎-(y)I.'] } }],
  ['fill', 'İzmir’___ çok merak ediyorum.', 'i', 'object', 'A name: always definite.', 'اسم علم: معرّف دائمًا.', { stem: 'İzmir', skill: 'always' }],
  ['mc', 'Akşamları genelde ___ okuyorum.', ['gazete', 'gazeteyi', 'gazeteye'], 0, 'Genelde, in general: no ending.', '‏genelde عمومًا: بلا لاحقة.', { skill: 'def' }],
  ['mc', 'Biz ___ çok iyi tanıyoruz.', ['sizi', 'size', 'siz'], 0, 'Whom? sizi.', 'من؟ ‏sizi.', { skill: 'always' }],
  ['a1-hepsi', ['mc', 'Ailemde ___ çay seviyor.', ['herkes', 'bütün', 'hepimiz'], 0, 'Stands alone, singular verb: herkes.', 'تأتي وحدها مع فعل مفرد: ‏herkes.', { skill: 'all' }]],
  ['tr', 'I don’t know him.', 'لا أعرفه.', 'Onu tanımıyorum.|Ben onu tanımıyorum.', { skill: 'always' }],
  ['tr', 'Do you like this city? (sen)', 'هل تحب هذه المدينة؟', 'Bu şehri seviyor musun?|Sen bu şehri seviyor musun?', { skill: 'always' }],
  ['fix', 'Anneme özlüyorum.', 'Annemi özlüyorum.', 'özlemek takes -(y)I.', '‏özlemek تأخذ ‎-(y)I.', { skill: 'verb' }],
  ['a1-hepsi', ['fix', 'Hepimiz çok mutlu.', 'Hepimiz çok mutluyuz.', 'Hepimiz is “we”.', '‏hepimiz تعني «نحن».', { skill: 'all' }]]
],
recall: [['I love you.', 'أحبك.', 'Seni seviyorum.'], ['I miss my mother.', 'أشتاق إلى أمي.', 'Annemi özlüyorum.'], ['I’m reading (some book).', 'أقرأ كتابًا ما.', 'Kitap okuyorum.'], ['I’m reading the book.', 'أقرأ الكتاب.', 'Kitabı okuyorum.'], ['Whom are you waiting for?', 'من تنتظر؟', 'Kimi bekliyorsun?'], ['Everyone is here.', 'الجميع هنا.', 'Herkes burada.'], ['me, you, him, us (object)', 'ـني، ـك، ـه، ـنا', 'beni, seni, onu, bizi']],
skills: { def: ['a or the', 'نكرة أم معرّف'], form: ['the form of -(y)I', 'شكل ‎-(y)I'], always: ['always definite', 'معرّف دائمًا'], verb: ['the ending the verb chooses', 'اللاحقة التي يختارها الفعل'], all: ['herkes, hepsi, bütün', '‏herkes و hepsi و bütün'] }
});
