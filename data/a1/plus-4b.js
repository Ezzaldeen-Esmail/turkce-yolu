/* A1 · 4B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a1-4b', {
tag: 'a1-dil', min: 80, sittings: 3,
can: [['Say which languages you speak, and how well', 'أن تقول أي لغات تتكلم وبأي مستوى'], ['Name a country, its people and its language', 'أن تسمي بلدًا وشعبه ولغته'], ['Find a language partner and write a profile', 'أن تجد شريك لغة وتكتب ملفًا شخصيًا']],
warm: [
  ['a1-sen-siz', ['fill', 'Ben Lübnan___.', 'lıyım', 'I am from', 'Lübnan + lı + y + ım.', 'Lübnan + lı + y + ım.', { hint: ['From lesson 1A: from, then “I am”.', 'من الدرس 1A: «من» ثم «أنا».'] }]],
  ['a1-poss', ['fill', 'Senin ad___ ne?', 'ın', '“your”', 'ad: a, so -ın.', 'ad: حركة a إذن ‎-ın.', { stem: 'ad', hint: ['Whose name?', 'اسم من؟'] }]],
  ['a1-iyor', ['tr', 'Do you know English? (sen)', 'هل تعرف الإنجليزية؟', 'İngilizce biliyor musun?|Sen İngilizce biliyor musun?']]
],
intro: {
  title: 'Dil değişimi', en: 'Language exchange', ar: 'تبادل لغوي',
  scene: ['Emre wants to learn Arabic. He writes to Hana on a language site, and they meet online.', 'يريد إمره أن يتعلم العربية. يكتب إلى هنا في موقع لغات ويلتقيان عبر الإنترنت.'],
  lines: [
    ['Emre', 'Merhaba Hana! Ben Emre. Türkçe pratik yapmak istiyorsun, değil mi?', 'Hello Hana! I’m Emre. You want to practise Turkish, don’t you?', 'مرحبًا هنا! أنا إمره. تريدين التدرب على التركية، أليس كذلك؟'],
    ['Hana', 'Evet! Ana dilim Arapça. İngilizce ve biraz Türkçe biliyorum.', 'Yes! My mother tongue is Arabic. I know English and a little Turkish.', 'نعم! لغتي الأم العربية. أعرف الإنجليزية وقليلًا من التركية.'],
    ['Emre', 'Türkçen çok iyi! Ben Arapça öğreniyorum ama çok zor.', 'Your Turkish is very good! I’m learning Arabic, but it’s very hard.', 'تركيتك جيدة جدًا! أنا أتعلم العربية لكنها صعبة جدًا.'],
    ['Hana', 'Zor değil! “Kitap”, “kalem”, “saat”… Bunlar Arapça kelimeler.', 'It’s not hard! “Kitap”, “kalem”, “saat”… These are Arabic words.', 'ليست صعبة! «Kitap» و«kalem» و«saat»… هذه كلمات عربية.'],
    ['Emre', 'Gerçekten mi? O zaman çok kelime biliyorum!', 'Really? Then I know a lot of words!', 'حقًا؟ إذن أعرف كلمات كثيرة!'],
    ['Hana', 'Yarım saat Türkçe, yarım saat Arapça konuşuyoruz. Tamam mı?', 'We speak Turkish for half an hour and Arabic for half an hour. OK?', 'نتحدث نصف ساعة بالتركية ونصف ساعة بالعربية. اتفقنا؟'],
    ['Emre', 'Harika fikir!', 'Great idea!', 'فكرة رائعة!']
  ],
  notice: [
    ['mc', 'Arapça, İngilizce, Türkçe: what kind of words are they?', [['languages', 'لغات'], ['countries', 'بلدان'], ['people', 'أشخاص']], 0, 'Arap, İngiliz, Türk are people. With -ca, -ce, -ça, -çe they become languages.', '‏Arap, İngiliz, Türk أشخاص، ومع ‎-ca, -ce, -ça, -çe تصبح لغات.', { plain: true, pr: '‏Arapça, İngilizce, Türkçe: ما نوع هذه الكلمات؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Emre hangi dili öğreniyor?', ['Arapça', 'Türkçe', 'İngilizce'], 0, '“Ben Arapça öğreniyorum.”', '«Ben Arapça öğreniyorum.»']
  ]
},
rules: [
  { h: ['Three words for each country', 'ثلاث كلمات لكل بلد'],
    p: [['The country, the person, the language: Rusya, Rus, Rusça. Learn the three together for the countries you need.', 'البلد والشخص واللغة: ‏Rusya, Rus, Rusça.‎ احفظ الثلاث معًا للبلدان التي تحتاجها.']],
    table: { head: ['Country', 'Person', 'Language'], rows: [['Türkiye', 'Türk', 'Türkçe'], ['Almanya', 'Alman', 'Almanca'], ['Rusya', 'Rus', 'Rusça'], ['Çin', 'Çinli', 'Çince'], ['Mısır', 'Mısırlı', 'Arapça'], ['İran', 'İranlı', 'Farsça']] },
    check: [['mc', 'Marco İtalyan. O evde ___ konuşuyor.', ['İtalyanca', 'İtalya', 'İtalyan'], 0, 'You speak a language: İtalyanca.', 'نتكلم لغة: ‏İtalyanca.', { skill: 'three', no: { 'İtalya': ['That is the country.', 'هذا البلد.'], 'İtalyan': ['That is the person.', 'هذا الشخص.'] } }]] },
  { h: ['The ending: -ca, -ce, -ça, -çe', 'اللاحقة: ‎-ca, -ce, -ça, -çe'],
    p: [['Two choices, exactly as with -DA. First the vowel: Alman-ca, İngiliz-ce. Then the last letter: after f, s, t, k, ç, ş, h, p the c becomes ç: Türk-çe, Arap-ça, Rus-ça.', 'اختياران كما في ‎-DA تمامًا. الحركة أولًا: ‏Alman-ca, İngiliz-ce.‎ ثم آخر حرف: بعد f, s, t, k, ç, ş, h, p تصبح c ‏ç: ‏Türk-çe, Arap-ça, Rus-ça.'], ['Languages start with a capital letter.', 'تبدأ أسماء اللغات بحرف كبير.']],
    parts: [[[['Arap', 's', 'Arab', 'عربي'], ['ça', 'c', 'language', 'لغة']], 'Arabic', 'العربية'], [[['İngiliz', 's', 'English person', 'إنجليزي'], ['ce', 'c', 'language', 'لغة']], 'English', 'الإنجليزية']],
    check: [['mc', 'Yunan → ___', ['Yunanca', 'Yunance', 'Yunança'], 0, 'a, and n is not hard.', 'حركة a و n ليس مهموسًا.', { skill: 'ca', no: { 'Yunance': ['Last vowel a: -ca.', 'آخر حركة a: ‎-ca.'], 'Yunança': ['ç comes only after a hard consonant.', '‏ç فقط بعد حرف مهموس.'] } }]] },
  { h: ['Knowing, speaking, learning', 'المعرفة والكلام والتعلم'],
    p: [['Türkçe biliyorum: I know Turkish. Türkçe konuşuyorum: I speak it. Türkçe öğreniyorum: I am learning it. No ending on the language.', '‏Türkçe biliyorum‎ أعرف التركية. ‏Türkçe konuşuyorum‎ أتكلمها. ‏Türkçe öğreniyorum‎ أتعلمها. لا لاحقة على اللغة.'], ['How well: çok iyi, iyi, biraz, çok az. Ana dilim … is “my mother tongue is …”.', 'المستوى: ‏çok iyi جيدًا جدًا، iyi جيدًا، biraz قليلًا، çok az قليلًا جدًا. ‏Ana dilim …‎ لغتي الأم …']],
    check: [['mc', 'You speak only a little French. You say: …', ['Biraz Fransızca biliyorum.', 'Çok iyi Fransızca biliyorum.', 'Ana dilim Fransızca.'], 0, 'biraz: a little.', '‏biraz: قليلًا.', { pr: 'تتكلم قليلًا من الفرنسية فقط. تقول: …', skill: 'how' }]] },
  { h: ['Which language? Hangi dil?', 'أي لغة؟'],
    p: [['Hangi dilleri biliyorsun? asks for all your languages. “Merhaba” Rusça ne demek? asks how to say a word in Russian.', '‏Hangi dilleri biliyorsun?‎ تسأل عن كل لغاتك. ‏“Merhaba” Rusça ne demek?‎ تسأل عن كلمة بالروسية.'], ['Türkçem, your own Turkish: Türkçem çok iyi değil, my Turkish isn’t very good.', '‏Türkçem أي تركيتي: ‏Türkçem çok iyi değil‎ تركيتي ليست جيدة جدًا.']],
    check: [['mc', 'You want to know the Turkish word for “bridge”. You ask: …', ['“Bridge” Türkçe ne demek?', '“Bridge” Türk ne?', 'Hangi dil “bridge”?'], 0, 'The most useful question of a learner.', 'أنفع سؤال للمتعلم.', { pr: 'تريد معرفة كلمة «جسر» بالتركية فتسأل: …', skill: 'how' }]] }
],
graded: [
  { h: ['1. My languages', '1. لغاتي'], ex: [['Ana dilim Arapça.', 'My mother tongue is Arabic.', 'لغتي الأم العربية.'], ['İngilizce ve biraz Türkçe biliyorum.', 'I know English and a little Turkish.', 'أعرف الإنجليزية وقليلًا من التركية.'], ['Kardeşim Almanca öğreniyor.', 'My brother is learning German.', 'أخي يتعلم الألمانية.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Rusça bilmiyorum.', 'I don’t know Russian.', 'لا أعرف الروسية.'], ['Türkçem çok iyi değil.', 'My Turkish isn’t very good.', 'تركيتي ليست جيدة جدًا.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Hangi dilleri biliyorsunuz?', 'Which languages do you know?', 'أي لغات تعرفون؟'], ['Burada Arapça bilen var mı?', 'Does anyone here know Arabic?', 'هل يوجد هنا من يعرف العربية؟'], ['“Köprü” ne demek?', 'What does “köprü” mean?', 'ماذا تعني «köprü»؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Türkçen çok güzel! Nerede öğreniyorsun?', 'Your Turkish is lovely! Where are you learning it?', 'تركيتك جميلة! أين تتعلمها؟'], ['— Teşekkürler! Bir kursta.', 'Thank you! On a course.', 'شكرًا! في دورة.'], ['— Ne zamandır?', 'Since when?', 'منذ متى؟'], ['— Üç aydır.', 'For three months.', 'منذ ثلاثة أشهر.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Olga Rus ama evde Almanca konuşuyor çünkü eşi Alman.', 'Olga is Russian, but she speaks German at home because her husband is German.', 'أولغا روسية لكنها تتكلم الألمانية في البيت لأن زوجها ألماني.'], ['Mısır’da Arapça, İran’da Farsça konuşuyorlar.', 'In Egypt they speak Arabic, in Iran Persian.', 'يتكلمون العربية في مصر والفارسية في إيران.']] }
],
coreNote: ['Learn these for your own profile.', 'احفظها لملفك الشخصي.'],
core: [
  { h: ['Languages', 'اللغات'], w: [['anadil', [['ana dilim', 'my mother tongue', 'لغتي الأم']], [['ana dili gibi', 'like a native speaker', 'كلغة أم']]], ['yabancı dil', [['iki yabancı dil', 'two foreign languages', 'لغتان أجنبيتان']], [['yabancı dil öğrenmek', 'to learn a foreign language', 'تعلم لغة أجنبية']]], ['pratik yapmak', [['pratik yapıyorum', 'I practise', 'أتدرب']], [['her gün pratik yapmak', 'to practise every day', 'التدرب كل يوم']]]] },
  { h: ['About me', 'عني'], w: [['hobi', [['hobim', 'my hobby', 'هوايتي']], [['Hobilerin ne?', 'What are your hobbies?', 'ما هواياتك؟']]], ['şirket', [['bir şirkette', 'at a company', 'في شركة']], [['şirkette çalışmak', 'to work at a company', 'العمل في شركة']]], ['çalmak', [['gitar çalıyorum', 'I play the guitar', 'أعزف الغيتار']], [['telefon çalıyor', 'the phone is ringing', 'الهاتف يرن']]]] }
],
extra: [['dil', 'language; tongue', 'لغة / لسان'], ['hangi?', 'which?', 'أي؟'], ['değil mi?', 'isn’t it? don’t you?', 'أليس كذلك؟'], ['Gerçekten mi?', 'Really?', 'حقًا؟'], ['kelime', 'word', 'كلمة'], ['Farsça', 'Persian', 'الفارسية'], ['Portekizce', 'Portuguese', 'البرتغالية'], ['bayrak', 'flag', 'علم'], ['bizde', 'in our country, with us', 'عندنا']],
guided: [
  ['match', [['Fransa', 'Fransızca'], ['Rusya', 'Rusça'], ['Suriye', 'Arapça'], ['İngiltere', 'İngilizce'], ['İran', 'Farsça']], 'Match the country with its language.', 'صل البلد بلغته.'],
  ['mc', 'Li Çinli. Onun ana dili ___.', ['Çince', 'Çin', 'Çinlice'], 0, 'Çin + ce, without -li.', 'Çin + ce بلا ‎-li.', { skill: 'ca', hint: ['Is it built from the person or from the country?', 'هل تُبنى من الشخص أم من البلد؟'], no: { 'Çin': ['That is the country.', 'هذا البلد.'], 'Çinlice': ['The -li falls away.', 'تسقط ‎-li.'] } }],
  ['mc', 'Arnavut → ___', ['Arnavutça', 'Arnavutca', 'Arnavutçe'], 0, 't is hard, so ç; the last vowel is u, so a.', '‏t مهموس إذن ç، وآخر حركة u إذن a.', { skill: 'ca', hint: ['Two choices: the last vowel, then the last letter.', 'اختياران: آخر حركة ثم آخر حرف.'], no: { 'Arnavutca': ['Look at the last letter: t.', 'انظر إلى آخر حرف: ‏t.'], 'Arnavutçe': ['Look at the last vowel: u.', 'انظر إلى آخر حركة: ‏u.'] } }],
  ['order', 'Ben evde Arapça konuşuyorum.', 'I speak Arabic at home.', 'أتكلم العربية في البيت.', { hint: ['Who, where, what, verb.', 'من، أين، ماذا، ثم الفعل.'] }],
  ['fill', 'Benim ana dil___ Kürtçe.', 'im', '“my”', 'dil + im.', 'dil + im.', { stem: 'dil', skill: 'three', hint: ['Benim …: which ending?', '‏Benim …: أي لاحقة؟'] }],
  ['mc', 'Ayşe is a tourist guide for Germans. She speaks very good …', ['Almanca', 'Alman', 'Almanya'], 0, 'The language: Almanca.', 'اللغة: ‏Almanca.', { pr: 'عائشة مرشدة سياحية للألمان. تتكلم جيدًا جدًا …', skill: 'three', hint: ['Country, person or language?', 'بلد أم شخص أم لغة؟'] }],
  ['order', 'Hangi dilleri biliyorsun?', 'Which languages do you know?', 'أي لغات تعرف؟', { hint: ['Hangi stands before the noun.', 'تأتي hangi قبل الاسم.'] }],
  ['fill', 'Biraz Türkçe ___. (bil-, ben)', 'biliyorum', '-Iyor', 'bil- + iyor + um.', 'bil- + iyor + um.', { skill: 'how', hint: ['You know this verb from 3A.', 'تعرف هذا الفعل من 3A.'] }]
],
practice: [
  ['fill', 'İspanyol → ___', 'İspanyolca', 'language', 'o, and l is not hard: -ca.', 'حركة o و l ليس مهموسًا: ‎-ca.', { skill: 'ca' }],
  ['fill', 'Kazak → ___', 'Kazakça', 'language', 'a, and k is hard: -ça.', 'حركة a و k مهموس: ‎-ça.', { skill: 'ca' }],
  ['fill', 'Japon → ___', 'Japonca', 'language', 'o, and n is not hard: -ca.', 'حركة o و n ليس مهموسًا: ‎-ca.', { skill: 'ca' }],
  ['do', 'Say that you do not know it', 'قل إنك لا تعرفها', 'Rusça biliyorum.', 'Rusça bilmiyorum.', 'bil- + mi + yor + um.', 'bil- + mi + yor + um.', { skill: 'how' }],
  ['tr', 'My mother tongue is Arabic.', 'لغتي الأم العربية.', 'Ana dilim Arapça.|Benim ana dilim Arapça.', { skill: 'three' }],
  ['tr', 'I am learning Turkish.', 'أتعلم التركية.', 'Türkçe öğreniyorum.|Ben Türkçe öğreniyorum.', { skill: 'how' }],
  ['tr', 'What does “deniz” mean?', 'ماذا تعني «deniz»؟', '“Deniz” ne demek?|Deniz ne demek?', { skill: 'how' }],
  ['fix', 'Ben İngiliz konuşuyorum.', 'Ben İngilizce konuşuyorum.', 'The language, not the person.', 'اللغة لا الشخص.', { skill: 'three' }],
  ['fix', 'Olga Rusca biliyor.', 'Olga Rusça biliyor.', 's is hard: ç.', '‏s مهموس: ‏ç.', { skill: 'ca' }],
  ['build', 'Yuki / üç / yabancı dil / bil-', 'Yuki üç yabancı dil biliyor.', 'Say how many languages Yuki knows.', 'قل كم لغة تعرف يوكي.', { skill: 'how' }]
],
dictation: [['Ana dilim Arapça.', 'My mother tongue is Arabic.', 'لغتي الأم العربية.'], ['Hangi dilleri biliyorsun?', 'Which languages do you know?', 'أي لغات تعرف؟'], ['Biraz Türkçe konuşuyorum.', 'I speak a little Turkish.', 'أتكلم قليلًا من التركية.']],
readMore: [
  ['mc', 'What happens at the café on Friday evenings?', [['People practise languages', 'يتدرب الناس على اللغات'], ['There is a concert', 'توجد حفلة موسيقية'], ['There is an exam', 'يوجد امتحان']], 0, 'A flag on each table shows the language.', 'العلم على كل طاولة يدل على اللغة.', { plain: true, pr: 'ماذا يحدث في المقهى مساء الجمعة؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Why do the people at Yusuf’s table know the word “merhaba”?', [['It exists in their languages too', 'لأنها موجودة في لغاتهم أيضًا'], ['Yusuf taught it to them', 'لأن يوسف علّمهم إياها'], ['It is on the flag', 'لأنها مكتوبة على العلم']], 0, '“Bu kelime bizde de var!”', '«Bu kelime bizde de var!»', { plain: true, pr: 'لماذا يعرف الجالسون مع يوسف كلمة «merhaba»؟', ask: ['Detail', 'تفصيل'] }]
],
summary: { task: ['Close the text and write: which languages does Olga know, and where does she speak German?', 'أغلق النص واكتب: أي لغات تعرف أولغا؟ وأين تتكلم الألمانية؟'], model: 'Olga Rusça, Almanca ve Türkçe biliyor. Evde Almanca konuşuyor.' },
mission: { title: ['Looking for a partner', 'أبحث عن شريك لغة'], task: ['Record a one-minute voice profile for a language partner.', 'سجّل تعريفًا صوتيًا مدته دقيقة لشريك لغة.'],
  steps: [['Name, country, city', 'الاسم والبلد والمدينة'], ['Mother tongue and other languages, and how well', 'اللغة الأم واللغات الأخرى ومستواها'], ['Two hobbies', 'هوايتان'], ['Why do you want to practise?', 'لماذا تريد أن تتدرب؟'], ['Which days are you free?', 'في أي أيام أنت متفرغ؟']],
  model: 'Selam! Ben Hana, Ürdünlüyüm, şimdi İzmir’de yaşıyorum. Ana dilim Arapça, İngilizcem çok iyi, Türkçem orta. Müzikten ve yürüyüşten hoşlanıyorum. Türk arkadaşlarla konuşmak istiyorum. Salı ve cuma akşamları müsaitim.' },
aloud: ['Ana dilim Arapça.', 'Türkçem çok iyi değil ama öğreniyorum.', 'Hangi dilleri biliyorsunuz?', 'Bu Türkçe ne demek?'],
auto: { min: 25, need: [['any', 1, 'arapça|türkçe|ingilizce|fransızca|almanca|rusça|ispanyolca|farsça|kürtçe|çince|japonca|italyanca|urduca', 'languages', 'لغات']] },
slips: [
  { who: 'ar', bad: 'Ben Arapça.', good: 'Ben Arabım.', why: ['Arapça is the language, Arap is the person.', '‏Arapça هي اللغة، و Arap هو الشخص. في العربية كلمة «عربي» للاثنين.'] },
  { who: 'en', bad: 'Türkçe konuşmak biliyorum.', good: 'Türkçe biliyorum.', why: ['You simply “know” a language.', 'في التركية «تعرف» اللغة مباشرة.'] },
  { who: 'all', bad: 'Türkce', good: 'Türkçe', why: ['k is hard: ç.', '‏k مهموس: ‏ç.'] },
  { who: 'all', bad: 'Rusyaca', good: 'Rusça', why: ['From the person, not from the country.', 'من الشخص لا من البلد.'] }
],
test: [
  ['mc', 'Martin Alman. O ___ konuşuyor.', ['Almanca', 'Almança', 'Almanyaca'], 0, 'Alman + ca.', 'Alman + ca.', { skill: 'ca' }],
  ['mc', 'Reza İranlı. Onun ana dili ___.', ['Farsça', 'İranca', 'Arapça'], 0, 'A word of its own: Farsça.', 'كلمة خاصة: ‏Farsça.', { skill: 'three' }],
  ['fill', 'Fransız → ___', 'Fransızca', 'language', 'ı, and z is not hard.', 'حركة ı و z ليس مهموسًا.', { skill: 'ca' }],
  ['fill', 'Kürt → ___', 'Kürtçe', 'language', 'ü, and t is hard.', 'حركة ü و t مهموس.', { skill: 'ca' }],
  ['do', 'Ask politely (siz)', 'اسأل بأدب (siz)', 'Nerede Türkçe öğreniyorsun?', 'Nerede Türkçe öğreniyorsunuz?', 'siz: -sunuz.', '‏siz: ‎-sunuz.', { skill: 'how' }],
  ['tr', 'I know a little English.', 'أعرف قليلًا من الإنجليزية.', 'Biraz İngilizce biliyorum.|Ben biraz İngilizce biliyorum.', { skill: 'how' }],
  ['tr', 'They speak Chinese.', 'هم يتكلمون الصينية.', 'Onlar Çince konuşuyorlar.|Çince konuşuyorlar.|Onlar Çince konuşuyor.', { skill: 'three' }],
  ['fix', 'Kardeşim İtalya öğreniyor.', 'Kardeşim İtalyanca öğreniyor.', 'The language: İtalyanca.', 'اللغة: ‏İtalyanca.', { skill: 'three' }],
  ['fix', 'Biz türkçe konuşuyoruz.', 'Biz Türkçe konuşuyoruz.', 'A language starts with a capital.', 'اسم اللغة يبدأ بحرف كبير.', { skill: 'ca' }],
  ['build', 'sen / hangi / yabancı dil / öğren-', 'Sen hangi yabancı dili öğreniyorsun?|Hangi yabancı dili öğreniyorsun?', 'Ask which foreign language your friend is learning.', 'اسأل أي لغة أجنبية يتعلمها صديقك.', { skill: 'how' }]
],
recall: [['Rusya: the person, the language', '‏Rusya: الشخص واللغة', 'Rus, Rusça'], ['My mother tongue is …', 'لغتي الأم …', 'Ana dilim …'], ['I don’t know German.', 'لا أعرف الألمانية.', 'Almanca bilmiyorum.'], ['What does this word mean?', 'ماذا تعني هذه الكلمة؟', 'Bu kelime ne demek?'], ['Which languages do you know? (sen)', 'أي لغات تعرف؟', 'Hangi dilleri biliyorsun?'], ['My Turkish is not very good.', 'تركيتي ليست جيدة جدًا.', 'Türkçem çok iyi değil.']],
skills: { three: ['country, person, language', 'البلد والشخص واللغة'], ca: ['the ending of languages', 'لاحقة اللغات'], how: ['knowing and asking', 'المعرفة والسؤال'] }
});
