/* A1 · 3B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a1-3b', {
tag: 'a1-dat-abl', min: 130, sittings: 5,
can: [['Say where you are going and where you come from', 'أن تقول إلى أين تذهب ومن أين تأتي'], ['Tell a friend how to reach you by tram, bus and ferry', 'أن تشرح لصديق كيف يصل إليك بالترام والحافلة والعبّارة'], ['Talk about your free time, what you like and what you hate', 'أن تتحدث عن وقت فراغك وما تحب وما تكره'], ['Choose between okulda, okula and okuldan', 'أن تختار بين okulda و okula و okuldan']],
warm: [
  ['a1-loc', ['suf', 'Selin mutfak___.', 'ta', ['da', 'de', 'ta', 'te'], 'mutfak: a, then k.', 'mutfak: حركة a ثم k.']],
  ['a1-iyor', ['fill', 'Ben film ___. (izle-)', 'izliyorum', '-Iyor', 'izle- → izliyor + um.', 'izle- → izliyor + um.', { hint: ['What happens to e before -yor?', 'ماذا يحدث لـ e قبل ‎-yor؟'] }]],
  ['a1-tobe', ['tr', 'Where are you? (sen)', 'أين أنت؟', 'Neredesin?|Sen neredesin?']]
],
intro: {
  title: 'Nereye gidiyorsun?', en: 'Where are you going?', ar: 'إلى أين تذهب؟',
  scene: ['Kerem meets Olga in the street. She has a big bag and she is in a hurry.', 'يلتقي كرم بأولغا في الشارع. معها حقيبة كبيرة وهي مستعجلة.'],
  lines: [
    ['Kerem', 'Selam Olga! Nereye gidiyorsun?', 'Hi Olga! Where are you going?', 'مرحبًا أولغا! إلى أين تذهبين؟'],
    ['Olga', 'İskeleye gidiyorum. Vapura biniyorum.', 'I’m going to the pier. I’m taking the ferry.', 'أذهب إلى الرصيف وأركب العبّارة.'],
    ['Kerem', 'Nereden geliyorsun?', 'Where are you coming from?', 'من أين تأتين؟'],
    ['Olga', 'Spordan. Çok yorgunum! Sen?', 'From sport. I’m very tired! You?', 'من الرياضة. أنا متعبة جدًا! وأنت؟'],
    ['Kerem', 'Ben kütüphanedeyim. Yani… şimdi kütüphaneden çıkıyorum, eve gidiyorum.', 'I’m at the library. I mean… I’m leaving the library now and going home.', 'أنا في المكتبة. أقصد… أخرج الآن من المكتبة وأذهب إلى البيت.'],
    ['Olga', 'Akşam bize gel! Film izliyoruz.', 'Come to our place this evening! We’re watching a film.', 'تعال إلينا مساءً! نشاهد فيلمًا.'],
    ['Kerem', 'Harika! Korku filmi mi? Korku filmlerinden nefret ediyorum!', 'Great! A horror film? I hate horror films!', 'رائع! فيلم رعب؟ أكره أفلام الرعب!']
  ],
  notice: [
    ['mc', 'kütüphanede, kütüphaneden: where is Kerem in each?', [['first inside, then on the way out', 'في الأولى داخلها، وفي الثانية خارجًا منها'], ['inside both times', 'داخلها في المرتين'], ['first on the way in, then inside', 'في الأولى داخلًا إليها ثم فيها']], 0, 'One letter changes the direction. -de: there. -den: from there.', 'حرف واحد يغيّر الاتجاه: ‎-de هناك، ‎-den من هناك.', { plain: true, pr: '‏kütüphanede, kütüphaneden: أين كرم في كل مرة؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Olga nereye gidiyor?', ['İskeleye', 'Spora', 'Kütüphaneye'], 0, '“İskeleye gidiyorum.”', '«İskeleye gidiyorum.»', { no: { 'Spora': ['She is coming from there: spordan.', 'هي قادمة من هناك: ‏spordan.'], 'Kütüphaneye': ['That is Kerem’s place.', 'هذا مكان كرم.'] } }]
  ]
},
rules: [
  { h: ['Three questions, three endings', 'ثلاثة أسئلة وثلاث لواحق'],
    p: [['Nerede? Where is he? -DA. Nereye? Where to? -(y)A. Nereden? Where from? -DAn.', '‏Nerede?‎ أين هو؟ ‎-DA. ‏Nereye?‎ إلى أين؟ ‎-(y)A. ‏Nereden?‎ من أين؟ ‎-DAn.'], ['English uses small words: at, to, from. Turkish changes the end of the word.', 'العربية تستخدم «في» و«إلى» و«من»، والتركية تغيّر آخر الكلمة.']],
    table: { head: ['Nerede? (in)', 'Nereye? (to)', 'Nereden? (from)'], rows: [['evde', 'eve', 'evden'], ['okulda', 'okula', 'okuldan'], ['parkta', 'parka', 'parktan'], ['bahçede', 'bahçeye', 'bahçeden']] },
    check: [['mc', 'Selin is on the way home from work. She is coming …', ['işten', 'işe', 'işte'], 0, 'From work: iş-ten.', 'من العمل: ‏iş-ten.', { pr: 'سيلين في طريقها من العمل إلى البيت. هي قادمة …', skill: 'dir', no: { 'işe': ['That is to work, in the morning.', 'هذه «إلى العمل» صباحًا.'], 'işte': ['That is at work. She is not there any more.', 'هذه «في العمل»، وهي لم تعد هناك.'] } }]] },
  { h: ['To: -a, -e, -ya, -ye', 'إلى: ‎-a, -e, -ya, -ye'],
    p: [['a or e by harmony. After a vowel put y: araba-ya, iskele-ye.', '‏a أو e حسب التوافق. وبعد حركة نضع y: ‏araba-ya, iskele-ye.'], ['Some words soften before a vowel: kitap, kitaba; ağaç, ağaca; sokak, sokağa.', 'بعض الكلمات يلين آخرها قبل الحركة: ‏kitap, kitaba; ağaç, ağaca; sokak, sokağa.']],
    parts: [[[['okul', 's', 'school', 'مدرسة'], ['a', 'c', 'to', 'إلى']], 'to school', 'إلى المدرسة'], [[['banka', 's', 'bank', 'بنك'], ['y', 'n', 'linking letter', 'حرف وصل'], ['a', 'c', 'to', 'إلى']], 'to the bank', 'إلى البنك']],
    build: { ends: ['a', 'e', 'ya', 'ye'], words: [['okul', 'a'], ['ev', 'e'], ['araba', 'ya'], ['kütüphane', 'ye'], ['park', 'a'], ['sinema', 'ya'], ['müze', 'ye'], ['market', 'e']] },
    check: [['suf', 'Akşam sinema___ gidiyoruz.', 'ya', ['a', 'e', 'ya', 'ye'], 'sinema ends in a vowel: y, then a.', 'تنتهي sinema بحركة: ‏y ثم a.', { stem: 'sinema', skill: 'to', hint: ['Does sinema end in a vowel?', 'هل تنتهي sinema بحركة؟'] }]] },
  { h: ['From: -dan, -den, -tan, -ten', 'من: ‎-dan, -den, -tan, -ten'],
    p: [['Take -DA and add n: okulda, okuldan; işte, işten. So you already know when to write t.', 'خذ ‎-DA وأضف n: ‏okulda, okuldan; işte, işten.‎ إذن تعرف أصلًا متى تكتب t.']],
    build: { ends: ['dan', 'den', 'tan', 'ten'], words: [['okul', 'dan'], ['ev', 'den'], ['otobüs', 'ten'], ['banka', 'dan'], ['uçak', 'tan'], ['köy', 'den'], ['market', 'ten'], ['yurt', 'tan']] },
    check: [['suf', 'Uçak Bursa’___ geliyor.', 'dan', ['da', 'dan', 'den', 'tan'], 'Bursa: a, and it ends in a vowel.', 'Bursa: حركة a وتنتهي بحركة.', { stem: 'Bursa', skill: 'from', hint: ['From where? And is the last letter hard?', 'من أين؟ وهل آخر حرف مهموس؟'], no: { 'da': ['That is “in Bursa”. The plane is moving.', 'هذه «في بورصة»، والطائرة تتحرك.'] } }]] },
  { h: ['Me, you, him', 'أنا وأنت وهو'],
    p: [['Two forms are irregular: ben → bana, sen → sana. The others are regular: ona, bize, size, onlara; benden, senden, ondan.', 'صيغتان شاذتان: ‏ben → bana, sen → sana.‎ والباقي منتظم: ‏ona, bize, size, onlara; benden, senden, ondan.'], ['Bize gel! means “come to our place”.', '‏Bize gel!‎ تعني «تعال إلى بيتنا».']],
    table: { head: ['', 'to', 'from'], rows: [['ben', 'bana', 'benden'], ['sen', 'sana', 'senden'], ['o', 'ona', 'ondan'], ['biz', 'bize', 'bizden'], ['siz', 'size', 'sizden']] },
    check: [['mc', 'You invite a friend: ___ gel!', ['Bana', 'Bene', 'Bende'], 0, 'ben → bana: an irregular form.', 'ben → bana: صيغة شاذة تُحفظ.', { pr: 'تدعو صديقًا: ‏___ gel!', skill: 'me', no: { 'Bene': ['That would be regular, but this word is not.', 'هذا هو القياس، لكن الكلمة شاذة.'], 'Bende': ['That is “with me”.', 'هذه «معي».'] } }]] },
  { h: ['Verbs choose their ending', 'الأفعال تختار لاحقتها'],
    p: [['Get on a bus: otobüse binmek. Get off a bus: otobüsten inmek. That is easy to see. Others you learn with the verb: köpekten korkmak (to be afraid of dogs), müzikten hoşlanmak (to like music), çikolataya bayılmak (to adore chocolate).', 'نركب «إلى» الحافلة: ‏otobüse binmek، وننزل «من» الحافلة: ‏otobüsten inmek.‎ هذا سهل. وأفعال أخرى تُحفظ مع لاحقتها: ‏köpekten korkmak‎ (الخوف من)، ‏müzikten hoşlanmak، ‏çikolataya bayılmak.']],
    table: { head: ['with -(y)A', 'with -DAn'], rows: [['binmek (get on)', 'inmek (get off)'], ['bakmak (look at)', 'korkmak (fear)'], ['yardım etmek (help)', 'hoşlanmak (like)'], ['bayılmak (adore)', 'nefret etmek (hate)'], ['başlamak (begin)', 'çıkmak (leave)']] },
    check: [['mc', 'Klasik müzik___ hoşlanıyorum.', ['ten', 'e', 'te'], 0, 'hoşlanmak takes -DAn.', '‏hoşlanmak تأخذ ‎-DAn.', { skill: 'verb', no: { 'e': ['That goes with bayılmak: müziğe bayılıyorum.', 'هذه مع bayılmak: ‏müziğe bayılıyorum.'], 'te': ['That is a place.', 'هذه للمكان.'] } }]] }
],
graded: [
  { h: ['1. To and from', '1. إلى ومن'], ex: [['Okula gidiyorum.', 'I’m going to school.', 'أذهب إلى المدرسة.'], ['İşten geliyorum.', 'I’m coming from work.', 'أنا قادم من العمل.'], ['Tren İzmir’den Ankara’ya gidiyor.', 'The train goes from İzmir to Ankara.', 'يذهب القطار من إزمير إلى أنقرة.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Bugün işe gitmiyorum.', 'I’m not going to work today.', 'لا أذهب إلى العمل اليوم.'], ['Köpekten korkmuyorum.', 'I’m not afraid of dogs.', 'لا أخاف من الكلاب.'], ['Spordan hoşlanmıyor.', 'She doesn’t like sport.', 'لا تحب الرياضة.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Nereye gidiyorsunuz?', 'Where are you going?', 'إلى أين تذهبون؟'], ['Nereden geliyorsun?', 'Where are you coming from?', 'من أين تأتي؟'], ['Bu otobüs Taksim’e gidiyor mu?', 'Does this bus go to Taksim?', 'هل تذهب هذه الحافلة إلى تقسيم؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Affedersiniz, Kadıköy’e nasıl gidiyorum?', 'Excuse me, how do I get to Kadıköy?', 'عفوًا، كيف أذهب إلى كاديكوي؟'], ['— Buradan vapura binin, Kadıköy’de inin.', 'Take the ferry from here and get off in Kadıköy.', 'اركب العبّارة من هنا وانزل في كاديكوي.'], ['— Çok teşekkürler!', 'Thank you very much!', 'شكرًا جزيلًا!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Önce tramvaya biniyorum, sonra Eminönü’nde tramvaydan iniyorum.', 'First I take the tram, then I get off at Eminönü.', 'أركب الترام أولًا ثم أنزل في إمينونو.'], ['Dersten sonra kulübe gidiyoruz ve şarkı söylüyoruz.', 'After class we go to the club and sing.', 'بعد الدرس نذهب إلى النادي ونغني.'], ['Pazar günleri evden çıkmıyorum, kitap okuyorum.', 'On Sundays I don’t leave the house, I read.', 'لا أخرج من البيت أيام الأحد بل أقرأ.']] }
],
coreNote: ['Learn each verb together with its ending. It is one piece.', 'احفظ كل فعل مع لاحقته كقطعة واحدة.'],
core: [
  { h: ['On the way', 'في الطريق'], w: [['binmek', [['otobüse biniyorum', 'I’m getting on the bus', 'أركب الحافلة']], [['metroya binmek', 'to take the metro', 'ركوب المترو']]], ['çıkmak', [['evden çıkıyorum', 'I’m leaving home', 'أخرج من البيت']], [['dışarı çıkmak', 'to go out', 'الخروج']]], ['dönmek', [['eve dönüyorum', 'I’m going back home', 'أعود إلى البيت']], [['geri dönmek', 'to come back', 'العودة']]]] },
  { h: ['Free time', 'وقت الفراغ'], w: [['buluşmak', [['kafede buluşuyoruz', 'we meet at the café', 'نلتقي في المقهى']], [['arkadaşlarla buluşmak', 'to meet friends', 'لقاء الأصدقاء']]], ['yürümek', [['okula yürüyorum', 'I walk to school', 'أمشي إلى المدرسة']], [['sahilde yürümek', 'to walk on the seafront', 'المشي على الشاطئ']]], ['fotoğraf çekmek', [['fotoğraf çekiyorum', 'I take photos', 'ألتقط الصور']], [['selfie çekmek', 'to take a selfie', 'التقاط سيلفي']]]] },
  { h: ['Like and dislike', 'الحب والكره'], w: [['hoşlanmak', [['müzikten hoşlanıyorum', 'I like music', 'أحب الموسيقى']], [['çok hoşlanmak', 'to like a lot', 'الحب كثيرًا']]], ['bayılmak', [['çaya bayılıyorum', 'I adore tea', 'أعشق الشاي']], [['Bayılırım!', 'I love it!', 'أعشقه!']]], ['korkmak', [['yılandan korkuyorum', 'I’m afraid of snakes', 'أخاف من الأفاعي']], [['Korkma!', 'Don’t be afraid!', 'لا تخف!']]]] }
],
extra: [['nereye?', 'where to?', 'إلى أين؟'], ['nereden?', 'where from?', 'من أين؟'], ['inmek', 'to get off', 'ينزل'], ['iskele', 'pier', 'رصيف العبّارات'], ['bizde, bize', 'at our place, to our place', 'عندنا، إلينا'], ['dersten sonra', 'after class', 'بعد الدرس'], ['martı', 'seagull', 'نورس'], ['sahil', 'seafront', 'شاطئ'], ['korku filmi', 'horror film', 'فيلم رعب'], ['yani', 'I mean, that is', 'يعني']],
sets: [
  { h: ['Hobbies', 'الهوايات'], from: 'boş zaman', to: 'yurt', tip: ['Start with your own hobbies.', 'ابدأ بهواياتك أنت.'] },
  { h: ['Other words from the book', 'كلمات أخرى من الكتاب'], from: 'site', to: 'içeri', opt: true, tip: ['Read them once; you need them for the texts.', 'اقرأها مرة، ستحتاج إليها في النصوص.'] },
  { h: ['Verbs of moving', 'أفعال الحركة'], from: 'gitmek', to: 'tırmanmak', tip: ['The heart of the lesson. Say each one with a place: eve dönmek, evden çıkmak.', 'قلب الدرس. قل كل فعل مع مكان: ‏eve dönmek, evden çıkmak.'] },
  { h: ['Verbs of free time', 'أفعال وقت الفراغ'], from: 'oynamak', to: 'beslenmek', tip: ['For the fourth sitting.', 'للجلسة الرابعة.'] },
  { h: ['Feeling, giving, helping', 'المشاعر والعطاء والمساعدة'], from: 'hoşlanmak', to: 'yardım istemek', tip: ['For the fifth sitting. Learn the ending with the verb.', 'للجلسة الخامسة. احفظ اللاحقة مع الفعل.'] }
],
guided: [
  ['match', [['Neredesin?', 'Evdeyim.'], ['Nereye gidiyorsun?', 'Eve gidiyorum.'], ['Nereden geliyorsun?', 'Evden geliyorum.'], ['Nerelisin?', 'Mısırlıyım.'], ['Ne zaman geliyorsun?', 'Akşam geliyorum.']], 'Match the question with the answer.', 'صل السؤال بالجواب.'],
  ['suf', 'Her sabah park___ gidiyorum.', 'a', ['a', 'ta', 'tan', 'ya'], 'I go to the park: -a.', 'أذهب إلى الحديقة: ‎-a.', { stem: 'park', skill: 'to', hint: ['Is the park the place, the goal or the start?', 'هل الحديقة هي المكان أم الهدف أم البداية؟'], see: ['Okula gidiyorum.', 'I’m going to school.', 'أذهب إلى المدرسة.'], no: { 'ta': ['-ta: you are already there. Here you are going.', '‎-ta: أنت هناك أصلًا. وهنا أنت ذاهب.'], 'tan': ['That is “from the park”.', 'هذه «من الحديقة».'] } }],
  ['suf', 'Elif metro___ biniyor.', 'ya', ['a', 'ya', 'da', 'dan'], 'binmek takes -(y)A; metro ends in a vowel.', '‏binmek تأخذ ‎-(y)A، و metro تنتهي بحركة.', { stem: 'metro', skill: 'verb', hint: ['Which ending does binmek choose?', 'أي لاحقة تختار binmek؟'], see: ['Otobüse biniyorum.', 'I’m getting on the bus.', 'أركب الحافلة.'], no: { 'da': ['Here she gets on.', 'هنا هي تركب.'], 'dan': ['With -dan you get off: metrodan iniyor.', 'مع ‎-dan ننزل: ‏metrodan iniyor.'] } }],
  ['suf', 'Kerem yurt___ çıkıyor.', 'tan', ['dan', 'tan', 'ta', 'a'], 'Out of the dormitory; t is hard.', 'يخرج من السكن، و t مهموس.', { stem: 'yurt', skill: 'from', hint: ['çıkmak: from where?', '‏çıkmak: من أين؟'], see: ['İşten çıkıyorum.', 'I’m leaving work.', 'أخرج من العمل.'], no: { 'ta': ['He is leaving it.', 'هو يغادره.'], 'a': ['He is leaving, not arriving.', 'هو يغادر ولا يصل.'] } }],
  ['mc', 'Annem ___ yardım ediyor.', ['bana', 'beni', 'bende'], 0, 'yardım etmek takes -(y)A: bana.', '‏yardım etmek تأخذ ‎-(y)A: ‏bana.', { skill: 'me', hint: ['She gives help to me.', 'هي تقدم المساعدة إليّ.'], no: { 'beni': ['That goes with sevmek: beni seviyor. You help “to” somebody in Turkish.', 'هذه مع sevmek: ‏beni seviyor.‎ أما المساعدة فتكون «إلى» شخص.'], 'bende': ['That is “with me”.', 'هذه «معي».'] } }],
  ['order', 'Akşam işten eve yürüyorum.', 'In the evening I walk home from work.', 'أمشي مساءً من العمل إلى البيت.', { hint: ['Time, from, to, verb.', 'الوقت، من، إلى، ثم الفعل.'] }],
  ['fill', 'Yağmurdan hoşlanıyorum ama soğuk___ hoşlanmıyorum.', 'tan', '-DAn', 'The same verb, the same ending; soğuk ends in k.', 'الفعل نفسه واللاحقة نفسها، و soğuk تنتهي بـ k.', { stem: 'soğuk', skill: 'verb', hint: ['Look at yağmurdan. Then look at the last letter of soğuk.', 'انظر إلى yağmurdan ثم إلى آخر حرف في soğuk.'] }],
  ['mc', 'Taksim___ tramvaydan iniyoruz.', ['’de', '’e', '’den'], 0, 'You get off the tram in Taksim: the place.', 'تنزل من الترام في تقسيم: المكان.', { skill: 'dir', hint: ['Where does it happen?', 'أين يحدث ذلك؟'], no: { '’e': ['You get off in a place, not to a place.', 'تنزل في مكان لا إلى مكان.'], '’den': ['The tram already has “from”: tramvaydan.', '«من» موجودة أصلًا في tramvaydan.'] } }]
],
practice: [
  ['fill', 'Yarın Ankara’___ gidiyorum, orada iki gün kalıyorum.', 'ya', '-(y)A', 'To Ankara: y, then a.', 'إلى أنقرة: ‏y ثم a.', { stem: 'Ankara', skill: 'to' }],
  ['fill', 'Çocuklar okul___ geliyor, çok yorgunlar.', 'dan', '-DAn', 'From school.', 'من المدرسة.', { stem: 'okul', skill: 'from' }],
  ['fill', 'Biz çikolata___ bayılıyoruz.', 'ya', '-(y)A', 'bayılmak takes -(y)A.', '‏bayılmak تأخذ ‎-(y)A.', { stem: 'çikolata', skill: 'verb' }],
  ['fill', '___ (sen) bir şey söylüyorum.', 'Sana', 'to you', 'sen → sana.', 'sen → sana.', { skill: 'me' }],
  ['do', 'Say the opposite direction: from', 'قل الاتجاه المعاكس: من', 'Eve gidiyorum.', 'Evden geliyorum.|Evden gidiyorum.', 'to: eve; from: evden.', 'إلى: ‏eve؛ من: ‏evden.', { skill: 'dir' }],
  ['tr', 'I am going to the library.', 'أذهب إلى المكتبة.', 'Kütüphaneye gidiyorum.|Ben kütüphaneye gidiyorum.', { skill: 'to' }],
  ['tr', 'Where are you coming from? (sen)', 'من أين تأتي؟', 'Nereden geliyorsun?|Sen nereden geliyorsun?', { skill: 'dir' }],
  ['tr', 'We are getting off the bus.', 'ننزل من الحافلة.', 'Otobüsten iniyoruz.|Biz otobüsten iniyoruz.', { skill: 'verb' }],
  ['fix', 'Parkta gidiyoruz.', 'Parka gidiyoruz.', 'Going needs -(y)A.', 'الذهاب يحتاج ‎-(y)A.', { skill: 'dir' }],
  ['fix', 'Kedi köpeğe korkuyor.', 'Kedi köpekten korkuyor.', 'korkmak takes -DAn.', '‏korkmak تأخذ ‎-DAn.', { skill: 'verb' }],
  ['build', 'Selin / vapur / bin-', 'Selin vapura biniyor.', 'Say that Selin gets on the ferry.', 'قل إن سيلين تركب العبّارة.', { skill: 'verb' }]
],
dictation: [['Nereye gidiyorsun?', 'Where are you going?', 'إلى أين تذهب؟'], ['Okuldan eve yürüyorum.', 'I walk home from school.', 'أمشي من المدرسة إلى البيت.'], ['Akşam bize gel!', 'Come to our place this evening!', 'تعال إلينا مساءً!']],
readMore: [
  ['mc', 'Who stays at home in their free time?', ['Bilal', 'Lina', 'Kerem'], 0, '“Ben evden çıkmıyorum!”', '«Ben evden çıkmıyorum!»', { pr: 'من يبقى في البيت في وقت فراغه؟', ask: ['Detail', 'تفصيل'] }],
  ['mc', 'Bilal’s mother says “Biraz dışarı çık!”. What does she think?', [['He is at home too much', 'أنه يبقى في البيت كثيرًا'], ['He goes out too often', 'أنه يخرج كثيرًا'], ['He should sleep more', 'أن عليه أن ينام أكثر']], 0, 'She is a little angry and sends him out.', 'هي غاضبة قليلًا وتطلب منه أن يخرج.', { plain: true, pr: 'تقول أم بلال \u200e“Biraz dışarı çık!”\u200e. ماذا تظن؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text and write one sentence about each of two students.', 'أغلق النص واكتب جملة عن كل من طالبين.'], model: 'Lina sahile gidiyor ve fotoğraf çekiyor. Olga vapura biniyor ve Üsküdar’a geçiyor.' },
mission: { title: ['The way to me', 'الطريق إليّ'], task: ['A friend is coming to visit you. Explain the way aloud, from his home to your door.', 'صديق سيزورك. اشرح له الطريق بصوت عالٍ من بيته إلى بابك.'],
  steps: [['Where does he leave from?', 'من أين يخرج؟'], ['What does he get on, and where?', 'ماذا يركب وأين؟'], ['Where does he get off?', 'أين ينزل؟'], ['How does he come to your door?', 'كيف يصل إلى بابك؟'], ['What are you doing together?', 'ماذا تفعلان معًا؟']],
  model: 'Evden çıkıyorsun ve durağa yürüyorsun. Orada 14 numaralı otobüse biniyorsun. Merkezde otobüsten iniyorsun, sonra metroya biniyorsun. Metrodan çıkıyorsun, bizim ev orada! Beraber film izliyoruz.' },
aloud: ['Nereye gidiyorsun?', 'Bu otobüs Taksim’e gidiyor mu?', 'İşten geliyorum, eve gidiyorum.', 'Müzikten hoşlanıyorum.'],
auto: { min: 20, need: [['any', 1, 've|ama', 've or ama', '‏ve أو ama']] },
slips: [
  { who: 'ar', bad: 'Ben gidiyorum -a okul.', good: 'Okula gidiyorum.', why: ['“To” is at the end of the word, and the verb comes last.', '«إلى» في آخر الكلمة، والفعل في آخر الجملة.'] },
  { who: 'all', bad: 'Okulda gidiyorum.', good: 'Okula gidiyorum.', why: ['-da: you are there. -a: you are on the way.', '‎-da: أنت هناك. ‎-a: أنت في الطريق.'] },
  { who: 'en', bad: 'Ben yardım ediyorum sen.', good: 'Sana yardım ediyorum.', why: ['You help “to” somebody: sana.', 'المساعدة «إلى» شخص: ‏sana.'] },
  { who: 'all', bad: 'arabaa', good: 'arabaya', why: ['Two vowels cannot meet: y.', 'لا تلتقي حركتان: نضع y.'] },
  { who: 'all', bad: 'Spordan bayılıyorum.', good: 'Spora bayılıyorum.', why: ['bayılmak takes -(y)A, hoşlanmak takes -DAn.', '‏bayılmak تأخذ ‎-(y)A، و hoşlanmak تأخذ ‎-DAn.'] }
],
test: [
  ['suf', 'Turistler müze___ gidiyor.', 'ye', ['ya', 'ye', 'e', 'den'], 'müze: y, then e.', 'müze: ‏y ثم e.', { stem: 'müze', skill: 'to' }],
  ['suf', 'Doktor hastane___ geliyor, eve gidiyor.', 'den', ['de', 'den', 'dan', 'ye'], 'From the hospital: -den.', 'من المستشفى: ‎-den.', { stem: 'hastane', skill: 'from', no: { 'ye': ['He is going home, so he is coming from there.', 'هو ذاهب إلى البيت، إذن قادم من هناك.'], 'de': ['He is moving.', 'هو يتحرك.'] } }],
  ['fill', 'Uçak___ iniyoruz, taksiye biniyoruz.', 'tan', '-DAn', 'inmek: from; k is hard.', '‏inmek: من، و k مهموس.', { stem: 'Uçak', skill: 'verb' }],
  ['fill', 'Bu hediye ___ mi? (ben)', 'bana', 'to me', 'ben → bana.', 'ben → bana.', { skill: 'me' }],
  ['mc', '— Nereden geliyorsun? — ___', ['Marketten.', 'Markete.', 'Markette.'], 0, 'nereden asks “from”.', '‏nereden تسأل «من أين».', { skill: 'dir' }],
  ['mc', 'Biz fare___ nefret ediyoruz.', ['den', 'ye', 'de'], 0, 'nefret etmek takes -DAn.', '‏nefret etmek تأخذ ‎-DAn.', { skill: 'verb' }],
  ['tr', 'Does this bus go to Kadıköy?', 'هل تذهب هذه الحافلة إلى كاديكوي؟', 'Bu otobüs Kadıköy’e gidiyor mu?|Bu otobüs Kadıköy’e mi gidiyor?', { skill: 'to' }],
  ['tr', 'I am coming from the market.', 'أنا قادم من السوق.', 'Pazardan geliyorum.|Ben pazardan geliyorum.|Çarşıdan geliyorum.|Marketten geliyorum.', { skill: 'from' }],
  ['fix', 'Metroyu biniyorum.', 'Metroya biniyorum.', 'binmek takes -(y)A.', '‏binmek تأخذ ‎-(y)A.', { skill: 'verb' }],
  ['fix', 'Akşam sinemaa gidiyoruz.', 'Akşam sinemaya gidiyoruz.', 'Put y between two vowels.', 'ضع y بين حركتين.', { skill: 'to' }]
],
recall: [['at home, (to) home, from home', 'في البيت، إلى البيت، من البيت', 'evde, eve, evden'], ['Where are you going? (sen)', 'إلى أين تذهب؟', 'Nereye gidiyorsun?'], ['I’m getting on the bus.', 'أركب الحافلة.', 'Otobüse biniyorum.'], ['We’re getting off the metro.', 'ننزل من المترو.', 'Metrodan iniyoruz.'], ['to me, to you', 'إليّ، إليك', 'bana, sana'], ['I like music. (hoşlanmak)', 'أحب الموسيقى. (hoşlanmak)', 'Müzikten hoşlanıyorum.'], ['Come to our place!', 'تعال إلينا!', 'Bize gel!']],
skills: { dir: ['at, to or from', 'في أم إلى أم من'], to: ['the form of “to”', 'شكل «إلى»'], from: ['the form of “from”', 'شكل «من»'], me: ['bana, sana', 'bana, sana'], verb: ['the ending the verb chooses', 'اللاحقة التي يختارها الفعل'] }
});
