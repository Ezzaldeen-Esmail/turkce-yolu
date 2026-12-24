/* A2 · 2C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md
   Mentions food and sleep habits as news. It gives no medical advice. */
TY.enrich('a2-2c', {
tag: 'a2-ile', min: 100, sittings: 3,
can: [['Say with whom you did something', 'أن تقول مع من فعلت شيئًا'], ['Say how you travel and what you use', 'أن تقول كيف تتنقل وماذا تستخدم'], ['Read a short news item: who, what, where, when, how', 'أن تقرأ خبرًا قصيرًا: من، ماذا، أين، متى، كيف'], ['Talk about your habits', 'أن تتحدث عن عاداتك']],
warm: [
  ['a2-idi', ['fill', 'Dün hava rüzgârlı___.', 'ydı', 'was', 'rüzgârlı ends in ı.', 'تنتهي rüzgârlı بـ ı.', { stem: 'rüzgârlı' }]],
  ['a2-cunku', ['mc', 'Otobüs yoktu, ___ yürüdük.', ['bu yüzden', 'çünkü', 'hiç'], 0, 'Walking is the result.', 'المشي هو النتيجة.']],
  ['a2-li-siz', ['mc', 'Coffee that has milk in it: … kahve', ['sütlü', 'sütsüz', 'sütlük'], 0, '-lü describes the coffee.', '‎-lü تصف القهوة.', { pr: 'قهوة فيها حليب: ‏… kahve' }]]
],
intro: {
  title: 'Kiminle geldin?', en: 'Who did you come with?', ar: 'مع من جئت؟',
  scene: ['A birthday party at Mei’s flat. Kerem opens the door for Yusuf, who is wet through.', 'حفلة عيد ميلاد في بيت مي. يفتح كرم الباب ليوسف المبلل تمامًا.'],
  lines: [
    ['Kerem', 'Hoş geldin! Neyle geldin?', 'Welcome! How did you get here?', 'أهلًا! بأي وسيلة جئت؟'],
    ['Yusuf', 'Bisikletle! Yağmur çok kötüydü.', 'By bike! The rain was terrible.', 'بالدراجة! كان المطر سيئًا جدًا.'],
    ['Kerem', 'Selin seninle gelmedi mi?', 'Didn’t Selin come with you?', 'ألم تأتِ سيلين معك؟'],
    ['Yusuf', 'Hayır, o Hana’yla geliyor, metroyla.', 'No, she’s coming with Hana, by metro.', 'لا، ستأتي مع هنا بالمترو.'],
    ['Kerem', 'Tamam. Saçını şu havluyla kurula!', 'OK. Dry your hair with this towel!', 'حسنًا. جفف شعرك بهذه المنشفة!'],
    ['Yusuf', 'Sağ ol. Şimdi sıcak bir çayla pasta harika olur!', 'Thanks. Cake with hot tea would be great now!', 'شكرًا. كعكة مع شاي ساخن الآن ستكون رائعة!']
  ],
  notice: [
    ['mc', 'bisikletle, Hana’yla, havluyla: what does -(y)la / -(y)le mean?', [['with, by', 'مع، بـ'], ['to', 'إلى'], ['without', 'بدون']], 0, 'With a person, by a vehicle, with a tool.', 'مع شخص، وبوسيلة نقل، وبأداة.', { plain: true, pr: '‏bisikletle, Hana’yla, havluyla: ما معنى ‎-(y)la / -(y)le؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Selin neyle geliyor?', ['Metroyla', 'Bisikletle', 'Otobüsle'], 0, '“Hana’yla geliyor, metroyla.”', '«Hana’yla geliyor, metroyla.»']
  ]
},
rules: [
  { h: ['One ending, three uses', 'لاحقة واحدة وثلاثة استعمالات'],
    p: [['Company: arkadaşımla, with my friend. Transport: uçakla, by plane. Tool: kaşıkla, with a spoon. All three are -la / -le.', 'المرافقة: ‏arkadaşımla مع صديقي. النقل: ‏uçakla بالطائرة. الأداة: ‏kaşıkla بملعقة. كلها ‎-la / -le.'], ['After a, ı, o, u: -la. After e, i, ö, ü: -le. After a vowel add y: arabayla, gemiyle. The separate word ile is correct too, but people rarely say it: araba ile.', 'بعد a, ı, o, u: ‎-la. وبعد e, i, ö, ü: ‎-le. وبعد حركة نضيف y: ‏arabayla, gemiyle.‎ والكلمة المنفصلة ile صحيحة أيضًا لكنها قليلة في الكلام: ‏araba ile.']],
    build: { ends: ['la', 'le', 'yla', 'yle'], words: [['uçak', 'la'], ['tren', 'le'], ['araba', 'yla'], ['gemi', 'yle'], ['otobüs', 'le'], ['bıçak', 'la'], ['metro', 'yla'], ['Selin', 'le']] },
    check: [['suf', 'İşe taksi___ gidiyorum.', 'yle', ['yle', 'yla', 'le', 'de'], 'taksi ends in i: y + le.', 'تنتهي taksi بـ i: ‏y + le.', { stem: 'taksi', skill: 'by', hint: ['Vowel at the end, and which group is i?', 'حركة في النهاية، ومن أي مجموعة i؟'], no: { 'de': ['That says where you are: in the taxi.', 'هذه تقول أين أنت: في التاكسي.'] } }]] },
  { h: ['With me, with you', 'معي، معك'],
    p: [['The little words take one more piece: benimle, seninle, onunla, bizimle, sizinle, onlarla. Notice onlarla: nothing extra there.', 'الضمائر تأخذ جزءًا إضافيًا: ‏benimle, seninle, onunla, bizimle, sizinle, onlarla.‎ لاحظ onlarla: لا إضافة فيها.'], ['With whom? Kiminle? With what, by what? Neyle?', 'مع من؟ ‏Kiminle?‎ بماذا؟ ‏Neyle?']],
    table: { head: ['Who', 'With …'], rows: [['ben', 'benimle'], ['sen', 'seninle'], ['o', 'onunla'], ['biz', 'bizimle'], ['siz', 'sizinle'], ['onlar', 'onlarla']] },
    check: [['mc', 'Sinemaya gidiyoruz. ___ gelmek istiyor musun?', ['Bizimle', 'Bizle ile', 'Bize'], 0, 'With us: biz-im-le.', 'معنا: ‏biz-im-le.', { skill: 'pron', no: { 'Bizle ile': ['That says “with” twice.', 'هذه تكرر «مع» مرتين.'], 'Bize': ['That is “to us”, to our home.', 'هذه «إلينا»، إلى بيتنا.'] } }]] },
  { h: ['Verbs that want “with”', 'أفعال تطلب «مع»'],
    p: [['konuşmak, to talk; tanışmak, to meet; buluşmak, to meet up; evlenmek, to marry; ilgilenmek, to be interested; kavga etmek, to quarrel. You marry “with” somebody: Ayşe’yle evlendi.', '‏konuşmak يتحدث؛ ‏tanışmak يتعرف؛ ‏buluşmak يلتقي؛ ‏evlenmek يتزوج؛ ‏ilgilenmek يهتم؛ ‏kavga etmek يتشاجر. في التركية يتزوج المرء «مع» أحد: ‏Ayşe’yle evlendi.']],
    check: [['mc', 'Dün yeni öğretmen___ tanıştım.', ['le', 'e', 'i'], 0, 'tanışmak takes -(y)lA.', '‏tanışmak تأخذ ‎-(y)lA.', { skill: 'verb', no: { 'e': ['Not “to” the teacher: you do it together.', 'ليس «إلى» المعلم: تفعلانه معًا.'], 'i': ['English says “met the teacher”; Turkish says “with”.', 'في العربية «تعرفت على»، وفي التركية «مع».'] } }]] },
  { h: ['-lA or -lI? ile or ve?', '‎-lA أم ‎-lI؟ و ile أم ve؟'],
    p: [['sütlü kahve is a kind of coffee; sütle yapıyorum, I make it with milk (what I use). -lI describes a thing, -lA goes with the verb.', '‏sütlü kahve نوع من القهوة؛ ‏sütle yapıyorum أصنعها بالحليب (ما أستخدمه). ‎-lI تصف شيئًا و ‎-lA تتبع الفعل.'], ['Ali’yle Ayşe: Ali and Ayşe, two nouns only. Between sentences use ve.', '‏Ali’yle Ayşe: علي وعائشة، بين اسمين فقط. وبين الجمل استخدم ve.']],
    pair: [['balkonlu ev', 'a flat with a balcony (what kind)', 'بيت بشرفة (أي نوع)'], ['trenle gittim', 'I went by train (how)', 'ذهبت بالقطار (كيف)']],
    check: [['mc', 'Ekmeği ___ kesiyorum.', ['bıçakla', 'bıçaklı', 'bıçakta'], 0, 'The tool, with the verb.', 'الأداة مع الفعل.', { skill: 'by', no: { 'bıçaklı': ['That describes somebody who carries a knife!', 'هذه تصف شخصًا يحمل سكينًا!'], 'bıçakta': ['That is “on the knife”.', 'هذه «على السكين».'] } }]] },
  { h: ['How: with love, by hand', 'كيف: بحب، باليد'],
    p: [['With feelings it says how: sevgiyle, with love; sabırla, patiently; dikkatle, carefully. Together: … ile birlikte: ailemle birlikte.', 'مع المشاعر تقول كيف: ‏sevgiyle بحب؛ ‏sabırla بصبر؛ ‏dikkatle بانتباه. و«سويًا»: ‏… ile birlikte: ‏ailemle birlikte.']],
    check: [['suf', 'Doktoru dikkat___ dinledik.', 'le', ['le', 'la', 'yle', 'li'], 'dikkat is an exception and takes -le: dikkatle.', '‏dikkat استثناء وتأخذ ‎-le: ‏dikkatle.', { stem: 'dikkat', skill: 'by', no: { 'li': ['dikkatli describes a person: a careful one.', '‏dikkatli تصف شخصًا منتبهًا.'] } }]] }
],
graded: [
  { h: ['1. With and by', '1. مع وبـ'], ex: [['Her sabah metroyla işe gidiyorum.', 'I go to work by metro every morning.', 'أذهب إلى العمل بالمترو كل صباح.'], ['Dün annemle konuştum.', 'I talked to my mother yesterday.', 'تحدثت مع أمي أمس.'], ['Pilavı kaşıkla yiyoruz.', 'We eat rice with a spoon.', 'نأكل الأرز بالملعقة.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Onunla konuşmuyorum.', 'I don’t talk to him.', 'لا أتحدث معه.'], ['Uçakla değil, trenle gittik.', 'We didn’t go by plane but by train.', 'لم نذهب بالطائرة بل بالقطار.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Kiminle yaşıyorsun?', 'Who do you live with?', 'مع من تعيش؟'], ['Buraya neyle geldiniz?', 'How did you get here?', 'بأي وسيلة جئتم إلى هنا؟'], ['Benimle evlenir misin?', 'Will you marry me?', 'هل تتزوجينني؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Bu akşam bizimle yemeğe geliyor musun?', 'Are you coming to dinner with us tonight?', 'هل تأتي معنا إلى العشاء هذا المساء؟'], ['— Olmaz, kuzenimle buluşuyorum.', 'I can’t, I’m meeting my cousin.', 'لا يمكن، سألتقي بابن عمي.'], ['— O da gelsin!', 'Let him come too!', 'فليأتِ هو أيضًا!'], ['— Harika, onunla geliyorum.', 'Great, I’m coming with him.', 'رائع، سآتي معه.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Dedem yüzüncü yaşını çocukları ve torunlarıyla kutladı.', 'My grandfather celebrated his hundredth birthday with his children and grandchildren.', 'احتفل جدي بعيد ميلاده المئة مع أولاده وأحفاده.'], ['Televizyonla değil, komşularımla vakit geçiriyorum.', 'I spend time with my neighbours, not with the television.', 'أقضي وقتي مع جيراني لا مع التلفاز.']] }
],
later: ['Benimle evlenir misin? (Will you marry me?) Yatmadan önce (before going to bed). Learn them whole: -(I/A)r comes in unit 5, -mAdAn in unit 6.', '‏Benimle evlenir misin?‎ (هل تتزوجينني؟) و ‏Yatmadan önce‎ (قبل النوم). احفظهما كما هما: ‎-(I/A)r في الوحدة 5 و ‎-mAdAn في الوحدة 6.', [['yat', 's', 'go to bed', 'ينام'], ['ma', 'x', 'not yet', 'ليس بعد'], ['dan', 'c', 'from', 'من']]],
coreNote: ['Words for everyday habits and the news.', 'كلمات للعادات اليومية والأخبار.'],
core: [
  { h: ['Habits', 'عادات'], w: [['alışkanlık', [['alışkanlığım', 'my habit', 'عادتي']], [['kötü bir alışkanlık', 'a bad habit', 'عادة سيئة']]], ['beslenme', [['beslenmem', 'my diet', 'تغذيتي']], [['sağlıklı beslenme', 'healthy eating', 'التغذية الصحية']]], ['egzersiz', [['egzersizler', 'exercises', 'التمارين']], [['egzersiz yapmak', 'to exercise', 'ممارسة التمارين']]], ['tüketmek', [['tüketiyoruz', 'we consume', 'نستهلك']], [['su tüketmek', 'to consume water', 'استهلاك الماء']]], ['kuruyemiş', [['kuruyemişle', 'with nuts', 'مع المكسرات']], [['bir avuç kuruyemiş', 'a handful of nuts', 'حفنة مكسرات']]]] },
  { h: ['News and people', 'الأخبار والناس'], w: [['meşhur', [['meşhur oldu', 'became famous', 'اشتهر']], [['meşhur bir lokanta', 'a famous restaurant', 'مطعم مشهور']]], ['iletişim', [['iletişimimiz', 'our communication', 'تواصلنا']], [['iletişim kurmak', 'to communicate', 'التواصل']]], ['kongre', [['kongrede', 'at the congress', 'في المؤتمر']], [['kongreye katılmak', 'to attend a congress', 'حضور مؤتمر']]], ['pano', [['panoda', 'on the notice board', 'على اللوحة']], [['ilan panosu', 'a notice board', 'لوحة إعلانات']]], ['erişkin', [['erişkinler', 'adults', 'البالغون']], [['çocuk ve erişkin', 'child and adult', 'طفل وبالغ']]]] },
  { h: ['Animals', 'حيوانات'], w: [['tavşan', [['tavşanla', 'with the rabbit', 'مع الأرنب']], [['tavşan beslemek', 'to keep a rabbit', 'تربية أرنب']]], ['koyun', [['koyunlar', 'sheep (plural)', 'خراف']], [['koyun eti', 'mutton', 'لحم غنم']]]] }
],
extra: [['kiminle?', 'with whom?', 'مع من؟'], ['neyle?', 'with what, by what?', 'بماذا؟'], ['birlikte, beraber', 'together', 'معًا'], ['yalnız, tek başıma', 'alone, by myself', 'وحيدًا، بمفردي'], ['tanışmak', 'to meet, get to know', 'يتعرف'], ['buluşmak', 'to meet up', 'يلتقي'], ['yürüyerek', 'on foot', 'مشيًا'], ['haber', 'news', 'خبر']],
guided: [
  ['match', [['annemle', 'with my mother · مع أمي'], ['arabayla', 'by car · بالسيارة'], ['kalemle', 'with a pen · بقلم'], ['sevgiyle', 'with love · بحب'], ['sütlü', 'with milk in it · فيه حليب']], 'Match the word with its meaning.', 'صل الكلمة بمعناها.'],
  ['suf', 'Adaya vapur___ gidiyoruz.', 'la', ['la', 'le', 'yla', 'da'], 'vapur: u.', 'vapur: حركة u.', { stem: 'vapur', skill: 'by', hint: ['How do you travel?', 'كيف تسافر؟'], see: ['Okula bisikletle gidiyorum.', 'I go to school by bike.', 'أذهب إلى المدرسة بالدراجة.'], no: { 'da': ['On the ferry: where. Here: how.', 'على العبّارة: أين. وهنا: كيف.'] } }],
  ['mc', '— ___ geldin? — Yürüyerek.', ['Neyle', 'Kiminle', 'Nereye'], 0, 'On foot is a “how”.', 'مشيًا جواب عن «كيف».', { skill: 'pron', hint: ['The answer is a way of travelling.', 'الجواب طريقة تنقل.'], no: { 'Kiminle': ['Then the answer is a person.', 'عندها يكون الجواب شخصًا.'], 'Nereye': ['Then the answer is a place.', 'عندها يكون الجواب مكانًا.'] } }],
  ['fill', 'Sen çok komiksin, sen___le konuşmak çok güzel.', 'in', 'the extra piece', 'sen-in-le.', 'sen-in-le.', { skill: 'pron', hint: ['Like benimle, one small piece in the middle.', 'مثل benimle: جزء صغير في الوسط.'] }],
  ['order', 'Dün akşam arkadaşlarımla sinemaya gittim.', 'I went to the cinema with my friends last night.', 'ذهبت إلى السينما مع أصدقائي مساء أمس.', { hint: ['When, with whom, where to, verb.', 'متى، مع من، إلى أين، ثم الفعل.'] }],
  ['mc', 'Teyzem bir mimar___ evlendi.', ['la', 'a', 'ı'], 0, 'evlenmek takes -(y)lA.', '‏evlenmek تأخذ ‎-(y)lA.', { skill: 'verb', hint: ['In Turkish you marry “with” someone.', 'في التركية يتزوج المرء «مع» أحد.'], no: { 'a': ['Not “to”.', 'ليس «إلى».'], 'ı': ['Not a direct object in Turkish.', 'ليس مفعولًا مباشرًا في التركية.'] } }],
  ['suf', 'Bu mektubu dolma kalem___ yazdım.', 'le', ['le', 'la', 'yle', 'li'], 'kalem: e.', 'kalem: حركة e.', { stem: 'kalem', skill: 'by', hint: ['The tool.', 'الأداة.'], no: { 'li': ['The letter does not “have” a pen: you used one.', 'الرسالة ليست «ذات قلم»، بل استخدمت قلمًا.'] } }],
  ['fill', 'Bayramı aile___ kutladık. (ailemiz)', 'mizle', 'with our family', 'aile-miz-le.', 'aile-miz-le.', { skill: 'by', hint: ['First “our”, then “with”.', '«ـنا» أولًا ثم «مع».'] }]
],
practice: [
  ['fill', 'Çorbayı kaşık___ içiyoruz.', 'la', 'with', 'kaşık: ı.', 'kaşık: حركة ı.', { stem: 'kaşık', skill: 'by' }],
  ['fill', 'Kedi___ köpek arkadaş oldu.', 'yle', '“and”', 'kedi ends in i.', 'تنتهي kedi بـ i.', { stem: 'kedi', skill: 'by' }],
  ['fill', 'Dün Ali’___ tanıştım.', 'yle', 'the verb asks for it', 'Ali ends in i.', 'تنتهي Ali بـ i.', { stem: 'Ali', skill: 'verb' }],
  ['do', 'Ask about the underlined idea: with whom?', 'اسأل: مع من؟', 'Hana’yla geldim.', 'Kiminle geldin?|Sen kiminle geldin?', 'kiminle?', 'kiminle?', { skill: 'pron' }],
  ['do', 'Replace Selin and me by one word', 'استبدل «سيلين وأنا» بكلمة واحدة', 'Omar, Selin’le ve benimle geliyor.', 'Omar bizimle geliyor.', 'Selin + ben = biz.', 'Selin + ben = biz.', { skill: 'pron' }],
  ['tr', 'I went to Ankara by train.', 'ذهبت إلى أنقرة بالقطار.', 'Ankara’ya trenle gittim.|Trenle Ankara’ya gittim.|Ben Ankara’ya trenle gittim.', { skill: 'by' }],
  ['tr', 'Who do you live with? (sen)', 'مع من تعيش؟', 'Kiminle yaşıyorsun?|Sen kiminle yaşıyorsun?|Kiminle oturuyorsun?', { skill: 'pron' }],
  ['tr', 'He is getting married to a doctor.', 'سيتزوج طبيبةً.', 'Bir doktorla evleniyor.|O bir doktorla evleniyor.|Doktorla evleniyor.', { skill: 'verb' }],
  ['fix', 'Ben ile gel!', 'Benimle gel!', 'ben-im-le.', 'ben-im-le.', { skill: 'pron' }],
  ['fix', 'Dün Mei’yi konuştum.', 'Dün Mei’yle konuştum.|Dün Mei ile konuştum.', 'konuşmak: with.', '‏konuşmak: مع.', { skill: 'verb' }],
  ['fix', 'Eve otobüslü gidiyorum.', 'Eve otobüsle gidiyorum.', 'How: -le.', 'كيف: ‎-le.', { skill: 'by' }],
  ['build', 'biz / pazar / komşular / piknik / yap-', 'Pazar günü komşularla piknik yaptık.|Biz pazar günü komşularla piknik yaptık.|Pazar komşularla piknik yaptık.|Pazar günü komşularımızla piknik yaptık.', 'Tell with whom you had a picnic on Sunday (past).', 'قل مع من تنزهتم يوم الأحد (ماضٍ).', { skill: 'by' }]
],
dictation: [['Kiminle konuştun?', 'Who did you talk to?', 'مع من تحدثت؟'], ['Okula bisikletle gidiyorum.', 'I go to school by bike.', 'أذهب إلى المدرسة بالدراجة.'], ['Bizimle sinemaya gelsene!', 'Why don’t you come to the cinema with us?', 'لمَ لا تأتي معنا إلى السينما؟']],
readMore: [
  ['mc', 'What does Ali Dede say is good for him?', [['his neighbours, not television', 'جيرانه لا التلفاز'], ['driving every day', 'القيادة كل يوم'], ['sleeping with his phone', 'النوم مع هاتفه']], 0, '“Televizyonla değil, komşularımla vakit geçiriyorum.”', '«Televizyonla değil, komşularımla vakit geçiriyorum.»', { plain: true, pr: 'ما الجيد للجد علي برأيه؟', ask: ['Detail', 'تفصيل'] }],
  ['mc', 'Which headline is a warning?', [['Telefonla uyumayın!', 'Telefonla uyumayın!'], ['Kedi, metroyla işe gitti', 'Kedi, metroyla işe gitti'], ['Bisikletle markete!', 'Bisikletle markete!']], 0, '-mAyIn: don’t.', '‎-mAyIn للنهي.', { plain: true, pr: 'أي عنوان هو تحذير؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Write one sentence for each of the three news items: who did what, and how?', 'أغلق النص واكتب جملة لكل خبر من الأخبار الثلاثة: من فعل ماذا وكيف؟'], model: 'Bir kedi metroyla altı durak gitti. Ali Dede yüzüncü yaşını torunlarıyla kutladı. Doktorlar “telefonla uyumayın” dedi.' },
mission: { title: ['The news from my street', 'أخبار شارعي'], task: ['Be a newsreader. Tell two small news items from your street, school or family, aloud. Then write them.', 'كن مذيع أخبار. اقرأ خبرين صغيرين من شارعك أو مدرستك أو عائلتك بصوت عالٍ ثم اكتبهما.'],
  steps: [['Greet the listeners', 'حيِّ المستمعين'], ['Who and where', 'من وأين'], ['What happened, and when', 'ماذا حدث ومتى'], ['With whom, or by what means', 'مع من أو بأي وسيلة'], ['The weather at the end', 'الطقس في النهاية']],
  model: 'İyi akşamlar. Bugünün haberleriyle karşınızdayım. Komşumuz Fatma Hanım dün sabah kedisiyle birlikte kayboldu. Çocuklar onları bisikletle aradı. Fatma Hanım parktaydı, arkadaşlarıyla çay içti! İkinci haber: Omar dün yeni bir Türk arkadaşıyla tanıştı ve onunla iki saat Türkçe konuştu. Yarın hava yağmurlu, şemsiyeyle çıkın!' },
aloud: ['Kiminle geldin?', 'Ankara’ya trenle gittim.', 'Bizimle gelsene!', 'Dün annemle konuştum.'],
auto: { min: 40, need: [['any', 2, 'la|le|yla|yle', '-(y)lA twice', '‎-(y)lA مرتين'], ['any', 1, 'dün|geçen', 'dün, geçen …', 'dün, geçen …']] },
slips: [
  { who: 'ar', bad: 'Ahmet’e tanıştım.', good: 'Ahmet’le tanıştım.', why: ['Arabic “taʿarraftu ʿalā”, Turkish “with”.', 'في العربية «تعرفت على» وفي التركية «مع».'] },
  { who: 'en', bad: 'Ayşe’yi evlendi.', good: 'Ayşe’yle evlendi.', why: ['English marries someone; Turkish marries with someone.', 'الزواج في التركية يكون «مع» أحد.'] },
  { who: 'all', bad: 'arabayle, trenla', good: 'arabayla, trenle', why: ['a → -la; e → -le.', 'a ← ‎-la؛ e ← ‎-le.'] },
  { who: 'all', bad: 'şekerle çay istiyorum', good: 'şekerli çay istiyorum', why: ['A kind of tea: -lI.', 'نوع من الشاي: ‎-lI.'] }
],
test: [
  ['suf', 'Pizzayı çatal___ yemiyorum.', 'la', ['la', 'le', 'yla', 'lı'], 'çatal: a.', 'çatal: حركة a.', { stem: 'çatal', skill: 'by', no: { 'lı': ['The tool goes with the verb: -la.', 'الأداة تتبع الفعل: ‎-la.'] } }],
  ['suf', 'Tatile minibüs___ çıkıyoruz.', 'le', ['le', 'la', 'yle', 'te'], 'minibüs: ü.', 'minibüs: حركة ü.', { stem: 'minibüs', skill: 'by' }],
  ['mc', 'Selin ve Omar geliyor. Ben de ___ geliyorum.', ['onlarla', 'onunla', 'onlara'], 0, 'With them.', 'معهم.', { skill: 'pron', no: { 'onunla': ['There are two of them.', 'هما اثنان.'], 'onlara': ['That is “to them”.', 'هذه «إليهم».'] } }],
  ['mc', 'Müzikle çok ___.', ['ilgileniyorum', 'seviyorum', 'dinliyorum'], 0, 'Only ilgilenmek takes -(y)lA here.', 'وحدها ilgilenmek تأخذ ‎-(y)lA هنا.', { skill: 'verb', no: { 'seviyorum': ['You love “the music”: müziği.', 'تحب «الموسيقى» مفعولًا: ‏müziği.'], 'dinliyorum': ['You listen to “music”: müzik.', 'تستمع إلى الموسيقى: ‏müzik.'] } }],
  ['fill', 'Yarın müdür___ görüşüyorum.', 'le', 'with', 'müdür: ü.', 'müdür: حركة ü.', { stem: 'müdür', skill: 'verb' }],
  ['do', 'Say it with one ending', 'قلها بلاحقة واحدة', 'gemi ile', 'gemiyle', 'y between two vowels.', 'y بين حركتين.', { skill: 'by' }],
  ['tr', 'Come with me! (sen)', 'تعال معي!', 'Benimle gel!|Benimle gelsene!', { skill: 'pron' }],
  ['tr', 'We cut the bread with a knife.', 'نقطع الخبز بالسكين.', 'Ekmeği bıçakla kesiyoruz.|Biz ekmeği bıçakla kesiyoruz.', { skill: 'by' }],
  ['fix', 'Siz ile konuşmak istiyorum.', 'Sizinle konuşmak istiyorum.', 'siz-in-le.', 'siz-in-le.', { skill: 'pron' }],
  ['fix', 'Yarın Emre’yi buluşuyorum.', 'Yarın Emre’yle buluşuyorum.|Yarın Emre ile buluşuyorum.', 'buluşmak: with.', '‏buluşmak: مع.', { skill: 'verb' }]
],
recall: [['with my friend', 'مع صديقي', 'arkadaşımla'], ['by plane', 'بالطائرة', 'uçakla'], ['Who did you come with? (sen)', 'مع من جئت؟', 'Kiminle geldin?'], ['Come with us! (sen)', 'تعال معنا!', 'Bizimle gel!'], ['How did you get here? (siz)', 'بأي وسيلة جئتم؟', 'Neyle geldiniz?'], ['I met Ali.', 'تعرفت على علي.', 'Ali’yle tanıştım.'], ['with love', 'بحب', 'sevgiyle']],
skills: { by: ['with, by, and', 'مع وبـ و و'], pron: ['with me, with whom', 'معي، مع من'], verb: ['verbs with ile', 'أفعال مع ile'] }
});
