/* A1 · Unit 4 · Original texts and exercises. */
TY.add('a1', {
unit: 4,
grammar: [
{
  id: 'a1-poss', lesson: 'a1-4a', title: 'İyelik ekleri', en: 'Possessive endings: my, your, his …', ar: 'لواحق الملكية: لي، لك، له …',
  text: [
    ['The thing you own takes the ending. Benim, senin and so on are optional, but the ending is not: (benim) evim.', 'اللاحقة تأتي على الشيء المملوك. كلمات benim و senin اختيارية أما اللاحقة فضرورية: ‏(benim) evim.'],
    ['After a vowel: -m, -n, -sI, -mIz, -nIz. After a consonant: -Im, -In, -I, -ImIz, -InIz.', 'بعد حركة: ‎-m, -n, -sI, -mIz, -nIz. وبعد حرف ساكن: ‎-Im, -In, -I, -ImIz, -InIz.'],
    ['Before a case ending, the third person adds n: onun evinde, arabasına.', 'قبل لاحقة الحالة يضيف الغائب n: ‏onun evinde, arabasına.']
  ],
  tables: [{ head: ['', 'baba', 'ev', 'köy', 'kitap'], rows: [['benim', 'babam', 'evim', 'köyüm', 'kitabım'], ['senin', 'baban', 'evin', 'köyün', 'kitabın'], ['onun', 'babası', 'evi', 'köyü', 'kitabı'], ['bizim', 'babamız', 'evimiz', 'köyümüz', 'kitabımız'], ['sizin', 'babanız', 'eviniz', 'köyünüz', 'kitabınız'], ['onların', 'babaları', 'evleri', 'köyleri', 'kitapları']] }],
  ex: [['Annem doktor, babam öğretmen.', 'My mother is a doctor, my father is a teacher.', 'أمي طبيبة وأبي معلم.'], ['Senin telefonun nerede?', 'Where is your phone?', 'أين هاتفك؟'], ['Onun arabasına biniyoruz.', 'We are getting into his car.', 'نركب سيارته.']],
  notes: [['Some short words lose their second vowel: oğul → oğlum, burun → burnum, ağız → ağzım, omuz → omzum, şehir → şehrim, boyun → boynum.', 'بعض الكلمات تفقد حركتها الثانية: ‏oğul → oğlum, burun → burnum, ağız → ağzım, omuz → omzum, şehir → şehrim, boyun → boynum.'], ['Having: Bir kardeşim var. Arabam yok.', 'الامتلاك: ‏Bir kardeşim var. Arabam yok.']],
  mistakes: [['benim anne', 'annem', 'The ending is what shows “my”.', 'اللاحقة هي التي تدل على الملكية.'], ['onun evide', 'onun evinde', 'Add n before the case ending.', 'أضف n قبل لاحقة الحالة.'], ['oğulum', 'oğlum', 'The second vowel drops.', 'تسقط الحركة الثانية.']],
  items: [
    ['mc', 'Bizim ___ çok büyük.', ['okulumuz', 'okulunuz', 'okulum'], 0, 'Bizim goes with -ImIz.', '‏bizim مع ‎-ImIz.'],
    ['mc', 'Onun ___ kaç yaşında?', ['annei', 'annesi', 'anneyi'], 1, 'After a vowel the ending is -sI.', 'بعد حركة تكون اللاحقة ‎-sI.'],
    ['mc', 'Selin’in odası küçük. Onun ___ bir masa var.', ['odasıda', 'odasında', 'odada'], 1, 'Third person adds n before -DA.', 'الغائب يضيف n قبل ‎-DA.'],
    ['mc', 'Benim ___ ağrıyor. (burun)', ['burunum', 'burnum', 'burnu'], 1, 'Burun loses its second u.', 'تفقد burun حركتها الثانية.'],
    ['fill', 'Senin araba___ ne renk?', 'n', 'possessive', 'After a vowel: -n.', 'بعد حركة: ‎-n.'],
    ['fill', 'Sizin ev___ nerede?', 'iniz', 'possessive', 'After a consonant: -iniz.', 'بعد ساكن: ‎-iniz.'],
    ['match', [['annemin annesi', 'anneannem'], ['babamın annesi', 'babaannem'], ['annemin erkek kardeşi', 'dayım'], ['babamın kız kardeşi', 'halam'], ['babamın erkek kardeşi', 'amcam']]],
    ['order', 'Benim iki ablam ve bir ağabeyim var.', 'I have two older sisters and one older brother.', 'لدي أختان أكبر مني وأخ أكبر.'],
    ['tr', 'My father is at work.', 'أبي في العمل.', 'Babam işte.|Benim babam işte.'],
    ['fix', 'Benim kardeş on yaşında.', 'Benim kardeşim on yaşında.|Kardeşim on yaşında.', 'Add -im to kardeş.', 'أضف ‎-im‎ إلى kardeş.']
  ]
},
{
  id: 'a1-dil', lesson: 'a1-4b', title: 'Ülke, millet, dil: -CA', en: 'Countries, nationalities, languages', ar: 'البلدان والجنسيات واللغات',
  text: [
    ['Add -ca or -ce to the nationality to name the language: Rus → Rusça, Türk → Türkçe. After a hard consonant it is -ça or -çe.', 'أضف ‎-ca‎ أو ‎-ce‎ إلى الجنسية لتسمية اللغة: ‏Rus → Rusça, Türk → Türkçe. وبعد حرف مهموس تصبح ‎-ça‎ أو ‎-çe.'],
    ['Ask Nerelisin?, Ana dilin ne? and Hangi dilleri biliyorsun?', 'نسأل: ‏Nerelisin? ‏Ana dilin ne? ‏Hangi dilleri biliyorsun?']
  ],
  tables: [{ head: ['Ülke', 'Millet', 'Dil'], rows: [['Türkiye', 'Türk', 'Türkçe'], ['Almanya', 'Alman', 'Almanca'], ['Fransa', 'Fransız', 'Fransızca'], ['İngiltere', 'İngiliz', 'İngilizce'], ['Rusya', 'Rus', 'Rusça'], ['Japonya', 'Japon', 'Japonca'], ['İspanya', 'İspanyol', 'İspanyolca'], ['İran', 'İranlı', 'Farsça'], ['Mısır', 'Mısırlı / Arap', 'Arapça'], ['Çin', 'Çinli', 'Çince'], ['Brezilya', 'Brezilyalı', 'Portekizce'], ['Pakistan', 'Pakistanlı', 'Urduca']] }],
  ex: [['Hangi dili konuşuyorsunuz?', 'Which language do you speak?', 'أي لغة تتكلمون؟'], ['Ana dilim Arapça.', 'My mother tongue is Arabic.', 'لغتي الأم العربية.'], ['Ayşe Fransızca ve İngilizce biliyor.', 'Ayşe knows French and English.', 'عائشة تعرف الفرنسية والإنجليزية.']],
  notes: [['Some languages do not come from the country name: İran – Farsça, Brezilya – Portekizce, Hollanda – Felemenkçe.', 'بعض اللغات لا تُشتق من اسم البلد: ‏İran – Farsça, Brezilya – Portekizce, Hollanda – Felemenkçe.'], ['Language names start with a capital letter.', 'أسماء اللغات تبدأ بحرف كبير.']],
  mistakes: [['Ben Türk konuşuyorum.', 'Ben Türkçe konuşuyorum.', 'You speak the language, not the nationality.', 'نتكلم اللغة لا الجنسية.'], ['İspanyaca', 'İspanyolca', 'Start from the nationality.', 'ابدأ من الجنسية.']],
  items: [
    ['mc', 'Lara Rus. O ___ konuşuyor.', ['Rusca', 'Rusça', 'Rusyaca'], 1, 'S is hard, so -ça.', '‏s مهموس، إذن ‎-ça.'],
    ['mc', 'Omar Mısırlı. Onun ana dili ___.', ['Arapça', 'Mısırca', 'Farsça'], 0, 'Arabic is spoken in Egypt.', 'العربية هي لغة مصر.'],
    ['mc', 'Çin → Çinli → ___', ['Çinçe', 'Çince', 'Çinlice'], 1, 'N is soft, so -ce.', '‏n مجهور، إذن ‎-ce.'],
    ['match', [['Almanya', 'Almanca'], ['Brezilya', 'Portekizce'], ['İran', 'Farsça'], ['Japonya', 'Japonca'], ['İngiltere', 'İngilizce']]],
    ['fill', 'Marie Fransa’dan geliyor. O ___.', 'Fransız', 'nationality', 'Fransa → Fransız.', '‏Fransa → Fransız.'],
    ['order', 'Arkadaşım üç yabancı dil biliyor.', 'My friend knows three foreign languages.', 'صديقي يعرف ثلاث لغات أجنبية.'],
    ['tr', 'My mother tongue is Arabic.', 'لغتي الأم العربية.', 'Ana dilim Arapça.|Anadilim Arapça.|Benim ana dilim Arapça.|Benim anadilim Arapça.'],
    ['fix', 'Biz evde Arap konuşuyoruz.', 'Biz evde Arapça konuşuyoruz.', 'Add -ça for the language.', 'أضف ‎-ça‎ لاسم اللغة.']
  ]
},
{
  id: 'a1-acc', lesson: 'a1-4c', title: 'Belirtme durumu -(y)I', en: 'The definite object: accusative', ar: 'المفعول به المحدد',
  text: [
    ['When the object is definite, a known or particular thing, add -(y)I. It often matches “the” or a name.', 'إذا كان المفعول به محددًا أو معروفًا أضف ‎-(y)I. وهو يقابل غالبًا «الـ» أو اسم العلم.'],
    ['When the object is general, add nothing: Kitap okuyorum (I am reading, some book). Kitabı okuyorum (I am reading the book).', 'إذا كان عامًا فلا تضف شيئًا: ‏Kitap okuyorum (أقرأ كتابًا ما)، ‏Kitabı okuyorum (أقرأ الكتاب).'],
    ['Always use it with names, pronouns, possessives, and with bu, şu, o, hangi.', 'استخدمها دائمًا مع أسماء العلم والضمائر والملكية ومع bu, şu, o, hangi.']
  ],
  tables: [{ head: ['Pronoun', 'Object', 'Noun', 'Object'], rows: [['ben', 'beni', 'araba', 'arabayı'], ['sen', 'seni', 'ev', 'evi'], ['o', 'onu', 'kitap', 'kitabı'], ['biz', 'bizi', 'okul', 'okulu'], ['siz', 'sizi', 'annem', 'annemi'], ['onlar', 'onları', 'onun evi', 'onun evini']] }],
  ex: [['Seni çok özlüyorum.', 'I miss you a lot.', 'أشتاق إليك كثيرًا.'], ['Bu şarkıyı seviyor musun?', 'Do you like this song?', 'هل تحب هذه الأغنية؟'], ['İstanbul’u geziyoruz.', 'We are touring İstanbul.', 'نتجول في إسطنبول.']],
  notes: [['Some verbs take another case, so do not use -(y)I with them: -A bakmak, -A başlamak, -DAn korkmak.', 'بعض الأفعال تأخذ حالة أخرى فلا تستخدم معها ‎-(y)I: ‎-A bakmak, -A başlamak, -DAn korkmak.']],
  mistakes: [['Ben sen seviyorum.', 'Ben seni seviyorum.', 'Pronoun objects always take the ending.', 'الضمير المفعول به يأخذ اللاحقة دائمًا.'], ['Bu film izliyorum.', 'Bu filmi izliyorum.', 'After bu, the object is definite.', 'بعد bu يكون المفعول محددًا.']],
  items: [
    ['mc', 'Akşam ___ arıyorum. (annem)', ['annem', 'annemi', 'anneme'], 1, 'Aramak takes a definite object here.', '‏aramak يأخذ مفعولًا محددًا هنا.'],
    ['mc', 'Her sabah ___ içiyorum. (genel)', ['çayı', 'çay', 'çaya'], 1, 'Tea in general, so no ending.', 'الشاي عمومًا، فلا لاحقة.'],
    ['mc', 'Hangi ___ istiyorsun?', ['renk', 'renge', 'rengi'], 2, 'Hangi makes the object definite.', '‏hangi تجعل المفعول محددًا.'],
    ['mc', 'Öğretmen ___ bekliyor. (biz)', ['bize', 'bizi', 'biz'], 1, 'Beklemek takes -(y)I.', '‏beklemek يأخذ ‎-(y)I.'],
    ['fill', 'Bu kitab___ çok seviyorum.', 'ı', 'case ending', 'The last vowel is a, so -ı.', 'آخر حركة a، إذن ‎-ı.'],
    ['fill', 'Selin’___ tanıyor musun?', 'i', 'case ending', 'Names take the ending after an apostrophe.', 'الأسماء تأخذ اللاحقة بعد الفاصلة العليا.'],
    ['order', 'Ailemi çok özlüyorum ve her gün arıyorum.', 'I miss my family a lot and I call them every day.', 'أشتاق إلى عائلتي كثيرًا وأتصل بهم كل يوم.'],
    ['tr', 'I love you.', 'أحبك.', 'Seni seviyorum.|Ben seni seviyorum.'],
    ['fix', 'Sen beni arkadaşım tanıyor musun?', 'Sen benim arkadaşımı tanıyor musun?', 'Benim shows possession, and the object takes -ı.', '‏benim للملكية، والمفعول يأخذ ‎-ı.'],
    ['build', 'ben / o film / izle-', 'Ben o filmi izliyorum.|O filmi izliyorum.', 'O makes the film definite.', '‏o تجعل الفيلم محددًا.']
  ]
}],
lessons: [
{
  id: 'a1-4a', pages: '68–71', min: 45,
  goals: [['Name family members', 'أسماء أفراد العائلة'], ['Say what belongs to whom', 'قول لمن الأشياء'], ['Introduce your family', 'تقديم عائلتك']],
  reading: {
    title: 'Yusuf’un fotoğrafı', en: 'Yusuf’s photo', ar: 'صورة يوسف',
    p: [
      ['Yusuf telefonundan bir fotoğraf gösteriyor. Selin merak ediyor.', 'Yusuf is showing a photo on his phone. Selin is curious.', 'يعرض يوسف صورة على هاتفه، وسيلين فضولية.'],
      ['Yusuf: Bak, bu benim ailem. Ortadaki dedem. Bahçedeyiz, Amman’da.', 'Yusuf: Look, this is my family. The one in the middle is my grandfather. We are in the garden, in Amman.', 'يوسف: انظري، هذه عائلتي. الذي في الوسط جدي. نحن في الحديقة في عمّان.'],
      ['Selin: Deden çok neşeli! Yanındaki kim? Yusuf: O benim halam. Halamın bir kafesi var. Kahvesi harika!', 'Selin: Your grandfather is very cheerful! Who is next to him? Yusuf: That is my aunt. My aunt has a café. Her coffee is great!', 'سيلين: جدك مرح جدًا! من بجانبه؟ يوسف: تلك عمتي. لعمتي مقهى وقهوتها رائعة!'],
      ['Selin: Senin kardeşin var mı? Yusuf: Evet, bir ablam ve bir erkek kardeşim var. Ablam evli. Kocası avukat, iki oğulları var.', 'Selin: Do you have brothers or sisters? Yusuf: Yes, I have an older sister and a brother. My sister is married. Her husband is a lawyer, and they have two sons.', 'سيلين: هل لديك إخوة؟ يوسف: نعم، لدي أخت كبرى وأخ. أختي متزوجة وزوجها محامٍ ولهما ولدان.'],
      ['Selin: Yani sen dayısın! Yusuf: Evet! Yeğenlerim çok yaramaz. Biri dört, biri altı yaşında.', 'Selin: So you are an uncle! Yusuf: Yes! My nephews are very naughty. One is four, the other is six.', 'سيلين: إذن أنت خال! يوسف: نعم! أبناء أختي مشاغبون جدًا. أحدهما عمره أربع سنوات والآخر ست.'],
      ['Selin: Annenle baban nerede? Yusuf: Babam burada, annem yok. Fotoğrafı annem çekiyor!', 'Selin: Where are your mother and father? Yusuf: My father is here, my mother is not. My mother is taking the photo!', 'سيلين: أين أمك وأبوك؟ يوسف: أبي هنا وأمي غير موجودة. أمي هي التي تلتقط الصورة!']
    ],
    notes: [['yeğen', 'Nephew or niece.', 'ابن أو بنت الأخ أو الأخت.'], ['annenle baban', 'Your mother and father. -(y)lA here means “and”.', 'أمك وأبوك. ‎-(y)lA‎ هنا بمعنى «و».']],
    q: [['mc', 'Halası ne iş yapıyor?', ['Kafesi var', 'Avukat', 'Öğretmen'], 0, '“Halamın bir kafesi var.”', '«Halamın bir kafesi var.»'], ['mc', 'Yusuf’un kaç kardeşi var?', ['Bir', 'İki', 'Üç'], 1, 'An older sister and a brother.', 'أخت كبرى وأخ.'], ['mc', 'Ablasının kocası ne iş yapıyor?', ['Doktor', 'Avukat', 'Mühendis'], 1, '“Kocası avukat.”', '«Kocası avukat.»'], ['tf', 'Yusuf’un annesi fotoğrafta var.', false, 'She is taking the photo.', 'هي التي تلتقط الصورة.'], ['mc', 'Yusuf çocukların nesi?', ['Amcası', 'Dayısı', 'Dedesi'], 1, 'They are his sister’s sons, so he is their dayı.', 'هما ابنا أخته، فهو خالهما.']]
  },
  listening: {
    title: 'Aile yemeği', en: 'Family dinner', ar: 'عشاء العائلة',
    prep: ['teyze', 'anneanne', 'dayı'],
    lines: [['Kadın', 'Pazar günü anneannemin evinde yemek var.', 'There is a dinner at my grandmother’s house on Sunday.', 'يوم الأحد عشاء في بيت جدتي.'], ['Erkek', 'Kimler geliyor?', 'Who is coming?', 'من سيأتي؟'], ['Kadın', 'Dayım, teyzem ve teyzemin kızı. Annemle babam da geliyor.', 'My uncle, my aunt and my aunt’s daughter. My mother and father are coming too.', 'خالي وخالتي وابنة خالتي، وأمي وأبي أيضًا.'], ['Erkek', 'Ağabeyin geliyor mu?', 'Is your older brother coming?', 'هل سيأتي أخوك الأكبر؟'], ['Kadın', 'Hayır, onun işi var. Ama karısı geliyor.', 'No, he has work. But his wife is coming.', 'لا، لديه عمل، لكن زوجته ستأتي.'], ['Erkek', 'Anneannenin yemekleri çok güzel, değil mi?', 'Your grandmother’s food is very good, isn’t it?', 'طعام جدتك لذيذ جدًا، أليس كذلك؟'], ['Kadın', 'Çok! Sen de gel!', 'Very! You come too!', 'جدًا! تعال أنت أيضًا!']],
    q: [['mc', 'Yemek nerede?', ['Teyzesinin evinde', 'Anneannesinin evinde', 'Lokantada'], 1, '“Anneannemin evinde.”', '«Anneannemin evinde.»'], ['mc', 'Kim gelmiyor?', ['Dayısı', 'Babası', 'Ağabeyi'], 2, 'He has work.', 'لديه عمل.'], ['tf', 'Ağabeyi evli.', true, 'She mentions his wife.', 'ذكرت زوجته.'], ['mc', 'Yemek ne zaman?', ['Cumartesi', 'Pazar', 'Pazartesi'], 1, '“Pazar günü.”', '«Pazar günü.»']]
  },
  speaking: {
    scene: ['Show a family photo to a Turkish friend.', 'اعرض صورة عائلية على صديق تركي.'],
    dialog: [['Selin', 'Bu senin ailen mi? Çok güzel!'], ['Sen', 'Evet, bu benim ailem.', 'Confirm.', 'أكّد.'], ['Selin', 'Bu kim?'], ['Sen', 'O benim … . Adı … .', 'Name a relative.', 'عرّف بأحد أقاربك.'], ['Selin', 'Ne iş yapıyor?'], ['Sen', 'O …, …da/de çalışıyor.', 'Say what he or she does.', 'قل ماذا يعمل.'], ['Selin', 'Kaç kardeşin var?'], ['Sen', '… kardeşim var. / Kardeşim yok.', 'Say how many siblings you have.', 'قل كم أخًا لديك.']],
    phrases: [['Allah bağışlasın.', 'May God protect them (about children).', 'الله يحفظهم (عن الأطفال).'], ['En büyük / en küçük', 'The oldest / the youngest', 'الأكبر / الأصغر'], ['Maşallah!', 'How wonderful! (admiration)', 'ما شاء الله!']],
    prompts: [['Draw your family tree and describe it aloud.', 'ارسم شجرة عائلتك وصفها بصوت عالٍ.'], ['Describe one relative in five sentences.', 'صف أحد أقاربك في خمس جمل.']]
  },
  writing: {
    task: ['Introduce your family. Write about at least three people: name, age, job and character.', 'عرّف بعائلتك. اكتب عن ثلاثة أشخاص على الأقل: الاسم والعمر والعمل والطباع.'], words: '25–40',
    model: 'Bizim ailemiz beş kişi. Babamın adı Sami. O elli yaşında ve terzi. Annem ev hanımı, yemekleri çok lezzetli. Ablam İzmir’de yaşıyor, kocası öğretmen. Erkek kardeşim on iki yaşında ve çok yaramaz. Ailemi çok seviyorum.',
    phrases: [['Ailemiz … kişi.', 'There are … of us in our family.', 'عائلتنا … أشخاص.'], ['… adı …', 'His/her name is …', 'اسمه / اسمها …']],
    check: [['Every family word has a possessive ending.', 'كل كلمة قرابة فيها لاحقة ملكية.'], ['I used onun … -(s)I correctly.', 'استخدمت onun … ‎-(s)I‎ بشكل صحيح.'], ['I wrote about at least three people.', 'كتبت عن ثلاثة أشخاص على الأقل.']]
  }
},
{
  id: 'a1-4b', pages: '72–75', min: 40,
  goals: [['Say which languages you know', 'قول اللغات التي تعرفها'], ['Talk about friends from other countries', 'الحديث عن أصدقاء من بلدان أخرى'], ['Fill in a profile', 'ملء ملف شخصي']],
  reading: {
    title: 'Dil kafesi', en: 'The language café', ar: 'مقهى اللغات',
    p: [
      ['Cuma akşamları Karaköy’deki bir kafede dil gecesi var. Her masada bir bayrak var.', 'On Friday evenings there is a language night at a café in Karaköy. There is a flag on every table.', 'مساء كل جمعة أمسية لغات في مقهى في كاراكوي. على كل طاولة علم.'],
      ['Mei’nin masasında Çin bayrağı var. İki Türk öğrenci ondan Çince öğreniyor. Mei gülüyor: “Çince zor değil, Türkçe zor!”', 'There is a Chinese flag on Mei’s table. Two Turkish students are learning Chinese from her. Mei laughs: “Chinese isn’t difficult, Turkish is difficult!”', 'على طاولة مي علم الصين. طالبان تركيان يتعلمان منها الصينية. تضحك مي: «الصينية ليست صعبة، التركية هي الصعبة!»'],
      ['Olga Rus, ama üç dil biliyor: Rusça, Almanca ve Türkçe. Onun kocası Alman. Evde Almanca konuşuyorlar.', 'Olga is Russian, but she knows three languages: Russian, German and Turkish. Her husband is German. They speak German at home.', 'أولغا روسية لكنها تعرف ثلاث لغات: الروسية والألمانية والتركية. زوجها ألماني ويتكلمان الألمانية في البيت.'],
      ['Yusuf’un ana dili Arapça. Masasında beş kişi var, hepsi “merhaba” kelimesini tanıyor. “Bu kelime bizde de var!” diyorlar.', 'Yusuf’s mother tongue is Arabic. There are five people at his table, and they all recognise the word “merhaba”. “We have this word too!” they say.', 'لغة يوسف الأم العربية. على طاولته خمسة أشخاص وكلهم يعرفون كلمة «merhaba». يقولون: «هذه الكلمة عندنا أيضًا!»'],
      ['Saat onda kafe kapanıyor ama kimse gitmek istemiyor.', 'The café closes at ten, but nobody wants to leave.', 'يغلق المقهى في العاشرة لكن لا أحد يريد أن يغادر.']
    ],
    notes: [['hepsi', 'All of them.', 'كلهم.'], ['bizde de var', 'We have it too.', 'موجود عندنا أيضًا.']],
    q: [['mc', 'Dil gecesi ne zaman?', ['Cuma', 'Perşembe', 'Pazar'], 0, '“Cuma akşamları …”', '«Cuma akşamları …»'], ['mc', 'Olga evde hangi dili konuşuyor?', ['Rusça', 'Almanca', 'Türkçe'], 1, 'Her husband is German.', 'زوجها ألماني.'], ['mc', 'Mei için hangi dil zor?', ['Çince', 'Almanca', 'Türkçe'], 2, '“Türkçe zor!”', '«Türkçe zor!»'], ['tf', 'Yusuf’un ana dili Türkçe.', false, 'It is Arabic.', 'إنها العربية.'], ['tf', 'Kafe saat onda kapanıyor.', true, 'Last paragraph.', 'الفقرة الأخيرة.']]
  },
  listening: {
    title: 'Radyo: Üç konuk', en: 'Radio: three guests', ar: 'الراديو: ثلاثة ضيوف',
    prep: ['yabancı dil', 'satranç', 'pratik yapmak'],
    lines: [['Kadın', 'Merhaba, ben Ana. Brezilyalıyım. Ana dilim Portekizce. Boş zamanlarımda dans ediyorum.', 'Hello, I am Ana. I am from Brazil. My mother tongue is Portuguese. I dance in my free time.', 'مرحبًا، أنا آنا من البرازيل. لغتي الأم البرتغالية. أرقص في وقت فراغي.'], ['Erkek', 'Selam, benim adım Reza. İranlıyım, Farsça konuşuyorum. Üniversitede matematik okuyorum ve satranç oynuyorum.', 'Hi, my name is Reza. I am Iranian and speak Persian. I study mathematics at university and play chess.', 'مرحبًا، اسمي رضا. أنا إيراني وأتكلم الفارسية. أدرس الرياضيات في الجامعة وألعب الشطرنج.'], ['Kadın 2', 'Ben Yuki. Japonum. Bir şirkette çalışıyorum. İngilizce ve Türkçe biliyorum. Her gün Türk dizisi izliyorum!', 'I am Yuki. I am Japanese. I work at a company. I know English and Turkish. I watch a Turkish series every day!', 'أنا يوكي، يابانية. أعمل في شركة وأعرف الإنجليزية والتركية. أشاهد مسلسلًا تركيًا كل يوم!']],
    q: [['mc', 'Ana’nın ana dili ne?', ['İspanyolca', 'Portekizce', 'İngilizce'], 1, 'Portuguese is spoken in Brazil.', 'البرتغالية هي لغة البرازيل.'], ['mc', 'Kim satranç oynuyor?', ['Ana', 'Reza', 'Yuki'], 1, 'Reza plays chess.', 'رضا يلعب الشطرنج.'], ['mc', 'Yuki nerede çalışıyor?', ['Üniversitede', 'Hastanede', 'Şirkette'], 2, '“Bir şirkette çalışıyorum.”', '«Bir şirkette çalışıyorum.»'], ['tf', 'Reza İranlı.', true, 'He says so.', 'يقول ذلك.']]
  },
  speaking: {
    scene: ['You are at the language café. Someone sits at your table.', 'أنت في مقهى اللغات ويجلس شخص إلى طاولتك.'],
    dialog: [['Ana', 'Merhaba! Nerelisin?'], ['Sen', '…liyim. Sen?', 'Answer and ask back.', 'أجب واسأل بدورك.'], ['Ana', 'Brezilyalıyım. Ana dilin ne?'], ['Sen', 'Ana dilim … .', 'Name your mother tongue.', 'اذكر لغتك الأم.'], ['Ana', 'Hangi dilleri biliyorsun?'], ['Sen', '… ve … biliyorum. Türkçe öğreniyorum.', 'Say which languages you know.', 'اذكر اللغات التي تعرفها.'], ['Ana', '“Teşekkürler” senin dilinde ne demek?'], ['Sen', 'Benim dilimde “…”.', 'Teach her the word.', 'علّمها الكلمة.']],
    phrases: [['Türkçem az.', 'I know only a little Turkish.', 'لغتي التركية قليلة.'], ['… Türkçede ne demek?', 'What is … in Turkish?', 'ماذا تعني … بالتركية؟'], ['Çok iyi konuşuyorsun!', 'You speak very well!', 'أنت تتكلم جيدًا جدًا!']],
    prompts: [['Teach three words of your language, in Turkish.', 'علّم ثلاث كلمات من لغتك باستخدام التركية.'], ['Compare your alphabet with the Turkish one.', 'قارن أبجديتك بالأبجدية التركية.']]
  },
  writing: {
    task: ['Write a profile text for a language-exchange site.', 'اكتب نصًا تعريفيًا لموقع تبادل لغات.'], words: '25–40',
    model: 'Merhaba! Ben Lina, yirmi iki yaşındayım. Suriyeliyim ve İstanbul’da yaşıyorum. Ana dilim Arapça, İngilizce de biliyorum. Türkçe öğreniyorum ve pratik yapmak istiyorum. Müzik dinliyorum, fotoğraf çekiyorum. Arapça öğrenmek istiyor musun? Bana yaz!',
    phrases: [['… de biliyorum.', 'I also know …', 'أعرف أيضًا …'], ['Bana yaz!', 'Write to me!', 'اكتب لي!']],
    check: [['Languages end in -CA and start with a capital.', 'اللغات تنتهي بـ ‎-CA‎ وتبدأ بحرف كبير.'], ['I gave my country and my mother tongue.', 'ذكرت بلدي ولغتي الأم.'], ['I said what I want to do.', 'قلت ماذا أريد أن أفعل.']]
  }
},
{
  id: 'a1-4c', pages: '76–81', min: 45,
  goals: [['Write an e-mail home', 'كتابة رسالة إلى العائلة'], ['Say whom and what you miss', 'قول من وماذا تشتاق إليه'], ['Choose between a general and a definite object', 'التمييز بين المفعول العام والمحدد']],
  reading: {
    title: 'Anneme mesaj', en: 'A message to my mother', ar: 'رسالة إلى أمي',
    p: [
      ['Canım annem,', 'My dear mother,', 'أمي الحبيبة،'],
      ['Mesajını şimdi okuyorum. Beni merak etme, çok iyiyim. Yeni evimi seviyorum. Selin ve kardeşi bana çok yardım ediyor.', 'I am reading your message now. Do not worry about me, I am very well. I like my new home. Selin and her brother help me a lot.', 'أقرأ رسالتك الآن. لا تقلقي عليّ، أنا بخير جدًا. أحب بيتي الجديد، وسيلين وأخوها يساعدانني كثيرًا.'],
      ['Sabahları kahvemi balkonda içiyorum ve denizi görüyorum. Sonra kursa gidiyorum. Öğretmenimizi çok seviyoruz, derste çok gülüyoruz.', 'In the mornings I drink my coffee on the balcony and see the sea. Then I go to the course. We love our teacher, and we laugh a lot in class.', 'أشرب قهوتي على الشرفة في الصباح وأرى البحر، ثم أذهب إلى الدورة. نحب معلمتنا كثيرًا ونضحك كثيرًا في الدرس.'],
      ['Ama seni çok özlüyorum. Senin yemeklerini, babamın şakalarını, hatta kardeşimin gürültüsünü özlüyorum!', 'But I miss you a lot. I miss your cooking, my father’s jokes, and even my brother’s noise!', 'لكنني أشتاق إليك كثيرًا. أشتاق إلى طعامك ونكات أبي وحتى ضجيج أخي!'],
      ['Dün senin çorbanı yapmak istedim. Sonuç… Pamuk bile yemek istemedi!', 'Yesterday I wanted to make your soup. The result… not even Pamuk wanted to eat it!', 'أردت أمس أن أُعدّ حساءك. والنتيجة… حتى باموك لم ترد أن تأكله!'],
      ['Akşam seni arıyorum. Herkese selam söyle. Seni öpüyorum. Yusuf', 'I will call you this evening. Say hello to everyone. Kisses. Yusuf', 'سأتصل بك مساءً. سلّمي على الجميع. قبلاتي. يوسف']
    ],
    notes: [['Merak etme.', 'Do not worry.', 'لا تقلق / لا تقلقي.'], ['… bile', 'Even …', 'حتى …'], ['istedim, istemedi', 'Past tense. You will study it in lesson 5B.', 'زمن الماضي، ستدرسه في الدرس 5B.']],
    q: [['mc', 'Yusuf sabahları nerede kahve içiyor?', ['Kafede', 'Balkonda', 'Kursta'], 1, '“Kahvemi balkonda içiyorum.”', '«Kahvemi balkonda içiyorum.»'], ['mc', 'Yusuf ne pişirmek istedi?', ['Annesinin çorbası', 'Baklava', 'Makarna'], 0, '“Senin çorbanı yapmak istedim.”', '«Senin çorbanı yapmak istedim.»'], ['tf', 'Çorba çok güzeldi.', false, 'Not even the cat wanted it.', 'حتى القطة لم ترده.'], ['mc', 'Yusuf annesini ne zaman arıyor?', ['Sabah', 'Öğlen', 'Akşam'], 2, '“Akşam seni arıyorum.”', '«Akşam seni arıyorum.»'], ['tf', 'Yusuf kardeşini özlüyor.', true, 'He misses even his noise.', 'يشتاق حتى إلى ضجيجه.']]
  },
  listening: {
    title: 'Görüntülü arama', en: 'A video call', ar: 'مكالمة فيديو',
    prep: ['özlemek', 'göndermek', 'hissetmek'],
    lines: [['Kadın', 'Oğlum, seni çok özlüyorum! Nasılsın?', 'My son, I miss you so much! How are you?', 'يا بني، أشتاق إليك كثيرًا! كيف حالك؟'], ['Erkek', 'İyiyim anne. Ben de sizi özlüyorum.', 'I am fine, Mum. I miss you all too.', 'بخير يا أمي. وأنا أشتاق إليكم أيضًا.'], ['Kadın', 'Yemek yiyor musun? Kahvaltını yapıyor musun?', 'Are you eating? Are you having your breakfast?', 'هل تأكل؟ هل تتناول فطورك؟'], ['Erkek', 'Evet anne! Her sabah peynir ve zeytin yiyorum.', 'Yes, Mum! I eat cheese and olives every morning.', 'نعم يا أمي! آكل الجبن والزيتون كل صباح.'], ['Kadın', 'Sana bir paket gönderiyorum. İçinde kazak ve hurma var.', 'I am sending you a package. There is a jumper and some dates in it.', 'سأرسل لك طردًا فيه كنزة وتمر.'], ['Erkek', 'Çok teşekkür ederim! Babamı da öp.', 'Thank you very much! Kiss Dad too.', 'شكرًا جزيلًا! قبّلي أبي أيضًا.']],
    q: [['mc', 'Anne ne gönderiyor?', ['Para', 'Bir paket', 'Mektup'], 1, '“Bir paket gönderiyorum.”', '«Bir paket gönderiyorum.»'], ['mc', 'Pakette ne var?', ['Kazak ve hurma', 'Peynir ve zeytin', 'Kitaplar'], 0, 'She lists them.', 'تذكرهما.'], ['tf', 'Oğlu kahvaltı yapmıyor.', false, 'He eats every morning.', 'يأكل كل صباح.']]
  },
  speaking: {
    scene: ['Your mother or father calls. They have many questions.', 'تتصل أمك أو يتصل أبوك ولديهما أسئلة كثيرة.'],
    dialog: [['Anne', 'Canım, nasılsın? Seni merak ediyorum.'], ['Sen', 'İyiyim anne, beni merak etme.', 'Calm her down.', 'طمئنها.'], ['Anne', 'Evini seviyor musun?'], ['Sen', 'Evet, evimi çok seviyorum. …', 'Say what you think of your home.', 'قل رأيك في بيتك.'], ['Anne', 'En çok kimi özlüyorsun?'], ['Sen', 'Seni özlüyorum! … -ı/-i de özlüyorum.', 'Say whom or what you miss.', 'قل من تشتاق إليه.'], ['Anne', 'Ne zaman geliyorsun?'], ['Sen', '… geliyorum. Seni öpüyorum!', 'Say when, and end the call.', 'قل متى وأنهِ المكالمة.']],
    phrases: [['Merak etme.', 'Do not worry.', 'لا تقلق.'], ['Kendine iyi bak.', 'Take care of yourself.', 'اعتنِ بنفسك.'], ['Gözlerinden öpüyorum.', 'Kisses (warm ending to a letter).', 'أقبّل عينيك (ختام ودود للرسائل).']],
    prompts: [['Say five things you love and use the accusative.', 'اذكر خمسة أشياء تحبها مع لاحقة المفعول.'], ['What is good and what is hard about living away from family?', 'ما الجيد وما الصعب في العيش بعيدًا عن العائلة؟']]
  },
  writing: {
    task: ['Write an e-mail to your family. Tell them about your home, your lessons and what you miss.', 'اكتب رسالة إلى عائلتك عن بيتك ودروسك وما تشتاق إليه.'], words: '30–50',
    model: 'Sevgili ailem, nasılsınız? Ben çok iyiyim. Yurdumu ve arkadaşlarımı seviyorum. Her gün Türkçe öğreniyorum, derslerim biraz zor. Hafta sonları şehri geziyorum. Sizi ve evimizi çok özlüyorum. Annemin yemeklerini de özlüyorum! Yakında sizi arıyorum. Hepinizi öpüyorum. Lina',
    phrases: [['Sevgili ailem,', 'Dear family,', 'عائلتي العزيزة،'], ['Hepinizi öpüyorum.', 'Kisses to you all.', 'قبلاتي لكم جميعًا.']],
    check: [['Definite objects have -(y)I.', 'المفعولات المحددة فيها ‎-(y)I.'], ['General objects have no ending.', 'المفعولات العامة بلا لاحقة.'], ['There is a greeting and an ending.', 'هناك تحية وختام.'], ['I used özlemek at least once.', 'استخدمت özlemek مرة على الأقل.']]
  }
}]
});
