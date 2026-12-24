/* B1 · 1B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b1-1b', {
tag: 'b1-iyordu', min: 105, sittings: 3,
can: [['Say what was happening when something else happened', 'أن تقول ماذا كان يحدث عندما حدث شيء آخر'], ['Talk about how life used to be', 'أن تتحدث عن الحياة في الماضي'], ['Report a fault at home', 'أن تبلغ عن عطل في البيت'], ['Make an emergency call', 'أن تجري مكالمة طوارئ']],
warm: [
  ['a1-iyor', ['fill', 'Şu anda yemek yap___. (ben)', 'ıyorum', 'now, ben', 'yap-ıyor-um.', 'yap-ıyor-um.', { stem: 'yap' }]],
  ['a2-idi', ['tr', 'I was at home.', 'كنت في البيت.', 'Evdeydim.|Ben evdeydim.']],
  ['b1-arak', ['suf', 'Bana gül___ baktı.', 'erek', ['erek', 'arak', 'yerek', 'üp'], 'gül: ü.', 'gül: حركة ü.', { stem: 'gül' }]]
],
intro: {
  title: 'Elektrik kesildi!', en: 'The power’s gone!', ar: 'انقطعت الكهرباء!',
  scene: ['Suddenly the whole building is dark. Neighbours meet on the stairs.', 'فجأة يعم الظلام البناية. يلتقي الجيران على الدرج.'],
  lines: [
    ['Selin', 'Yusuf, sen misin? Ne yapıyordun?', 'Yusuf, is that you? What were you doing?', 'يوسف، أهذا أنت؟ ماذا كنت تفعل؟'],
    ['Yusuf', 'Duş alıyordum! Saçım hâlâ köpüklü.', 'I was having a shower! There’s still foam in my hair.', 'كنت أستحم! ما زالت الرغوة في شعري.'],
    ['Selin', 'Ben de film izliyordum, tam sonuna geliyordum.', 'And I was watching a film, I was just coming to the end.', 'وأنا كنت أشاهد فيلمًا وكنت على وشك الوصول إلى نهايته.'],
    ['Remzi Amca', 'Eskiden elektrik her hafta kesiliyordu. Mum yakıp sohbet ediyorduk.', 'In the old days the power used to go every week. We used to light candles and chat.', 'قديمًا كانت الكهرباء تنقطع كل أسبوع، وكنا نشعل الشموع ونتحدث.'],
    ['Selin', 'Ne güzel! Siz ne anlatıyordunuz?', 'How lovely! What did you use to tell?', 'ما أجمل ذلك! ماذا كنتم تحكون؟'],
    ['Remzi Amca', 'Hayalet hikâyeleri! Gelin, size bir tane anlatayım.', 'Ghost stories! Come, let me tell you one.', 'قصص أشباح! تعالوا أحكِ لكم واحدة.']
  ],
  notice: [
    ['mc', 'alıyordum = alıyor + dum. What does it say?', [['it was going on', 'كان الأمر مستمرًا'], ['it is finished', 'انتهى الأمر'], ['it will happen', 'سيحدث']], 0, '-iyor (going on) + -du (then).', '‎-iyor (مستمر) + ‎-du (آنذاك).', { plain: true, pr: '‏alıyordum = alıyor + dum.‎ ماذا تعني؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Eskiden ne yapıyorlardı?', ['Mum yakıp konuşuyorlardı.', 'Film izliyorlardı.', 'Hemen uyuyorlardı.'], 0, '“Mum yakıp sohbet ediyorduk.”', '«Mum yakıp sohbet ediyorduk.»']
  ]
},
rules: [
  { h: ['Was doing: -Iyordu', 'كان يفعل: ‎-Iyordu'],
    p: [['Take the present and add -du: geliyor → geliyordu, he was coming. After -iyor it is always -du. Persons as in the past: geliyordum, geliyordun, geliyordu, geliyorduk, geliyordunuz.', 'خذ المضارع وأضف ‎-du: ‏geliyor ← geliyordu كان يأتي. بعد ‎-iyor دائمًا ‎-du. والضمائر كالماضي: ‏geliyordum, geliyordun, geliyordu, geliyorduk, geliyordunuz.'], ['Only “they” is different: geliyorlardı.', '«هم» وحدها مختلفة: ‏geliyorlardı.']],
    parts: [[[['bekle', 's', 'wait', 'ينتظر'], ['iyor', 't', 'going on', 'مستمر'], ['du', 't', 'then', 'آنذاك'], ['m', 'e', 'I', 'أنا']], 'I was waiting', 'كنت أنتظر']],
    build: { ends: ['ıyordu', 'iyordu', 'uyordu', 'üyordu'], words: [['yaz', 'ıyordu'], ['gel', 'iyordu'], ['otur', 'uyordu'], ['gül', 'üyordu'], ['çalış', 'ıyordu'], ['dön', 'üyordu'], ['koş', 'uyordu']] },
    check: [['mc', 'Dün akşam sekizde ders ___. (ben)', ['çalışıyordum', 'çalışıyorum', 'çalışırım'], 0, 'In progress at eight yesterday.', 'مستمر في الثامنة أمس.', { skill: 'form', no: { 'çalışıyorum': ['That is now.', 'هذه الآن.'], 'çalışırım': ['That is a habit of today.', 'هذه عادة حالية.'] } }]] },
  { h: ['Long and short: -Iyordu and -DI', 'الطويل والقصير: ‎-Iyordu و ‎-DI'],
    p: [['One action is the long background, the other cuts into it: Uyuyordum, telefon çaldı. I was sleeping, the phone rang. Think of a film: -Iyordu is the scene, -DI is what happens in it.', 'فعل طويل في الخلفية وآخر يقطعه: ‏Uyuyordum, telefon çaldı‎ كنت نائمًا فرن الهاتف. تخيل فيلمًا: ‎-Iyordu المشهد، و ‎-DI ما يحدث فيه.'], ['Useful: tam, just; o sırada, at that moment; birden, suddenly. Tam çıkıyordum, yağmur başladı.', 'مفيد: ‏tam على وشك؛ ‏o sırada في تلك اللحظة؛ ‏birden فجأة. ‏Tam çıkıyordum, yağmur başladı.']],
    pair: [['Dün beşte yemek yaptım.', 'I cooked at five. (I started then, did it)', 'طبخت في الخامسة. (حدث منتهٍ)'], ['Dün beşte yemek yapıyordum.', 'At five I was cooking. (in the middle)', 'في الخامسة كنت أطبخ. (في منتصفه)']],
    check: [['mc', 'Tam uyuyordum, birden kapı ___.', ['çaldı', 'çalıyordu', 'çalacak'], 0, 'birden: the short event.', '‏birden: الحدث القصير.', { skill: 'long', no: { 'çalıyordu': ['birden shows one short moment.', '‏birden تدل على لحظة قصيرة.'], 'çalacak': ['The story is in the past.', 'القصة في الماضي.'] } }]] },
  { h: ['Not, and questions', 'النفي والسؤال'],
    p: [['Not: gelmiyordum, bilmiyordum. Question: mu takes the -y- and the ending: Geliyor muydun? Uyuyor muydunuz? With a question word: Ne yapıyordun?', 'النفي: ‏gelmiyordum, bilmiyordum.‎ السؤال: تأخذ mu حرف y واللاحقة: ‏Geliyor muydun? Uyuyor muydunuz?‎ ومع كلمة استفهام: ‏Ne yapıyordun?']],
    check: [['mc', 'Dün gece onda ___?', ['uyuyor muydun', 'uyuyordun mu', 'uyuyor musun'], 0, 'mu + y + dun.', '‏mu + y + dun.', { skill: 'form', no: { 'uyuyordun mu': ['The ending goes on mu, as in güzel miydi.', 'اللاحقة على mu كما في güzel miydi.'], 'uyuyor musun': ['That is now.', 'هذه الآن.'] } }]] },
  { h: ['Used to: eskiden', 'كان من عادته: ‏eskiden'],
    p: [['With eskiden, çocukken, o yıllarda it is a habit that is over: Eskiden sigara içiyordum, I used to smoke. Çocukken her yaz köye gidiyorduk.', 'مع eskiden, çocukken, o yıllarda هي عادة انتهت: ‏Eskiden sigara içiyordum‎ كنت أدخن. ‏Çocukken her yaz köye gidiyorduk.'], ['And today? artık … -mIyor: Artık içmiyorum, I don’t any more.', 'واليوم؟ ‏artık … ‎-mIyor: ‏Artık içmiyorum‎ لم أعد أدخن.']],
    check: [['mc', '___ bu sokakta çocuklar oynuyordu, şimdi hep araba var.', ['Eskiden', 'Birden', 'Yarın'], 0, 'A past that is over.', 'ماضٍ انتهى.', { skill: 'used', no: { 'Birden': ['suddenly goes with one moment.', '«فجأة» للحظة واحدة.'], 'Yarın': ['Look at oynuyordu.', 'انظر إلى oynuyordu.'] } }]] },
  { h: ['A fault at home; 112', 'عطل في البيت؛ 112'],
    p: [['Kombi bozuldu. Boru patladı. Su sızıyor. Lavabo tıkandı. Sigorta attı. Then: Ne zaman gelebilirsiniz? Durum acil.', '‏Kombi bozuldu.‎ تعطل السخان. ‏Boru patladı.‎ انفجر الأنبوب. ‏Su sızıyor.‎ الماء يتسرب. ‏Lavabo tıkandı.‎ انسدت المغسلة. ‏Sigorta attı.‎ فصل القاطع. ثم: ‏Ne zaman gelebilirsiniz? Durum acil.'], ['In danger in Türkiye call 112. Say the address first, then what is happening, and stay on the line.', 'عند الخطر في تركيا اتصل بـ 112. قل العنوان أولًا ثم ماذا يحدث وابقَ على الخط.']],
    check: [['mc', 'Water runs out under the sink. You tell the plumber: …', ['Boru patladı, su akıyor!', 'Sigorta attı!', 'Fatura geldi!'], 0, 'A pipe has burst.', 'انفجر أنبوب.', { pr: 'يسيل الماء من تحت المغسلة. تقول للسباك: …', skill: 'fault', no: { 'Sigorta attı!': ['That is electricity.', 'هذا كهرباء.'], 'Fatura geldi!': ['That comes later!', 'هذه تأتي لاحقًا!'] } }]] }
],
graded: [
  { h: ['1. In progress', '1. مستمر في الماضي'], ex: [['Saat beşte otobüs bekliyordum.', 'At five I was waiting for the bus.', 'في الخامسة كنت أنتظر الحافلة.'], ['Çocuklar bahçede oynuyorlardı.', 'The children were playing in the garden.', 'كان الأطفال يلعبون في الحديقة.'], ['Annem yemek yapıyordu, ben masayı hazırlıyordum.', 'My mother was cooking, I was laying the table.', 'كانت أمي تطبخ وأنا أجهز المائدة.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Uyumuyordum, seni duydum.', 'I wasn’t asleep, I heard you.', 'لم أكن نائمًا، سمعتك.'], ['Eskiden bu yemeği hiç sevmiyordum.', 'I didn’t use to like this dish at all.', 'لم أكن أحب هذا الطعام أبدًا في السابق.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['O sırada ne yapıyordunuz?', 'What were you doing at that moment?', 'ماذا كنتم تفعلون في تلك اللحظة؟'], ['Eskiden nerede yaşıyordun?', 'Where did you use to live?', 'أين كنت تعيش سابقًا؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Seni üç kez aradım!', 'I called you three times!', 'اتصلت بك ثلاث مرات!'], ['— Özür dilerim, araba kullanıyordum.', 'I’m sorry, I was driving.', 'آسف، كنت أقود السيارة.'], ['— Şimdi neredesin?', 'Where are you now?', 'أين أنت الآن؟'], ['— Evdeyim. Kombi bozuldu, tesisatçıyı bekliyorum.', 'At home. The boiler has broken down, I’m waiting for the plumber.', 'في البيت. تعطل السخان وأنتظر السباك.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Dışarıda kar yağıyordu, biz sobanın başında oturup hikâye dinliyorduk.', 'It was snowing outside; we were sitting by the stove listening to stories.', 'كانت تثلج في الخارج ونحن جالسون عند المدفأة نستمع إلى القصص.'], ['Tam evden çıkıyordum, bir ses duydum ve mutfağa koştum.', 'I was just leaving the house; I heard a noise and ran to the kitchen.', 'كنت أهم بالخروج فسمعت صوتًا وركضت إلى المطبخ.']] }
],
coreNote: ['Say each fault as a phone call: “Alo, …”', 'قل كل عطل كمكالمة: ‏“Alo, …”'],
core: [
  { h: ['Faults', 'أعطال'], w: [['arıza', [['arızalı', 'out of order', 'معطل']], [['arıza bildirmek', 'to report a fault', 'الإبلاغ عن عطل']]], ['boru', [['boruyu', 'the pipe', 'الأنبوب']], [['boru patladı', 'a pipe burst', 'انفجر أنبوب']]], ['sigorta', [['sigortayı', 'the fuse', 'القاطع']], [['sigorta attı', 'the fuse blew', 'فصل القاطع'], ['sağlık sigortası', 'health insurance', 'تأمين صحي']]], ['patlamak', [['patladı', 'it burst', 'انفجر']], [['lastik patladı', 'the tyre burst', 'انفجر الإطار']]], ['tıkanmak', [['tıkanmış', 'it’s blocked, I see', 'يبدو أنه مسدود']], [['lavabo tıkandı', 'the sink is blocked', 'انسدت المغسلة']]], ['tesisatçı', [['tesisatçıyı', 'the plumber', 'السباك']], [['tesisatçı çağırmak', 'to call a plumber', 'استدعاء سباك']]]] },
  { h: ['Bills', 'الفواتير'], w: [['fatura', [['faturam', 'my bill', 'فاتورتي']], [['fatura ödemek', 'to pay a bill', 'دفع فاتورة']]], ['zam', [['zam geldi', 'the price went up', 'ارتفع السعر']], [['kira zammı', 'a rent increase', 'زيادة الإيجار']]], ['abone', [['aboneyim', 'I’m a subscriber', 'أنا مشترك']], [['abone olmak', 'to subscribe', 'الاشتراك']]]] },
  { h: ['In a hurry', 'عند العجلة'], w: [['acil', [['durum acil', 'it’s urgent', 'الأمر عاجل']], [['acil servis', 'emergency department', 'قسم الطوارئ']]], ['İmdat!', [['“İmdat!” diye bağırdı', '“Help!” he shouted', 'صرخ: النجدة!']], [['İmdat, yangın!', 'Help, fire!', 'النجدة، حريق!']]], ['telaşlanmak', [['telaşlanma', 'don’t panic', 'لا ترتبك']], [['çok telaşlanmak', 'to panic badly', 'الارتباك الشديد']]], ['uğraşmak', [['uğraşıyordum', 'I was struggling with it', 'كنت أحاول إصلاحه']], [['bir sorunla uğraşmak', 'to deal with a problem', 'التعامل مع مشكلة']]]] }
],
extra: [['eskiden', 'in the past, used to', 'سابقًا'], ['o sırada', 'at that moment', 'في تلك اللحظة'], ['birden', 'suddenly', 'فجأة'], ['tam', 'just, exactly', 'على وشك، تمامًا'], ['artık', 'any more; from now on', 'لم يعد؛ من الآن'], ['bozulmak', 'to break down', 'يتعطل'], ['yangın', 'fire', 'حريق'], ['itfaiye', 'fire brigade', 'الإطفاء']],
guided: [
  ['match', [['uyuyorum', 'I’m sleeping · أنا نائم'], ['uyuyordum', 'I was sleeping · كنت نائمًا'], ['uyudum', 'I slept · نمت'], ['uyumuşum', 'I must have slept · يبدو أنني نمت'], ['uyuyacağım', 'I’ll sleep · سأنام']], 'Match the form with its time.', 'صل الصيغة بزمنها.'],
  ['suf', 'Dün bu saatte denizde yüz___.', 'üyordum', ['üyordum', 'uyordum', 'iyordum', 'düm'], 'yüz: ü, then -yordum.', 'yüz: حركة ü ثم ‎-yordum.', { stem: 'yüz', skill: 'form', hint: ['The present of yüzmek, then “then”.', 'مضارع yüzmek ثم «آنذاك».'], see: ['Seni bekliyordum.', 'I was waiting for you.', 'كنت أنتظرك.'], no: { 'düm': ['That is the whole swim, finished. “At this time” shows the middle.', 'هذه السباحة كاملة ومنتهية. و«في هذا الوقت» تدل على المنتصف.'] } }],
  ['mc', 'Ben kitap okuyordum, o sırada ışıklar ___.', ['söndü', 'sönüyordu', 'söner'], 0, 'The short event.', 'الحدث القصير.', { skill: 'long', hint: ['Which action is the short one?', 'أي فعل هو القصير؟'], no: { 'sönüyordu': ['Lights go out in one moment.', 'الأضواء تنطفئ في لحظة.'], 'söner': ['The story is in the past.', 'القصة في الماضي.'] } }],
  ['fill', 'Onlar parkta oturuyorlar___.', 'dı', 'then, onlar', 'oturuyor-lar-dı.', 'oturuyor-lar-dı.', { stem: 'oturuyorlar', skill: 'form', hint: ['After -lar the vowel is a.', 'بعد ‎-lar الحركة a.'] }],
  ['order', 'Eskiden her yaz köye gidiyorduk.', 'We used to go to the village every summer.', 'كنا نذهب إلى القرية كل صيف.', { hint: ['When in life, how often, where to, verb.', 'متى، كم مرة، إلى أين، ثم الفعل.'] }],
  ['mc', 'Eskiden çok kahve içiyordum, ___ içmiyorum.', ['artık', 'birden', 'tam'], 0, 'any more.', 'لم أعد.', { skill: 'used', hint: ['“Then yes, now no.”', '«آنذاك نعم والآن لا».'], no: { 'birden': ['That is “suddenly”.', 'هذه «فجأة».'], 'tam': ['That is “just”.', 'هذه «على وشك».'] } }],
  ['fill', 'Siz dün akşam evde oturuyor ___?', 'muydunuz', 'were you …?', 'mu + y + dunuz.', '‏mu + y + dunuz.', { skill: 'form', hint: ['As in güzel miydi, but for siz.', 'مثل güzel miydi لكن مع siz.'] }],
  ['mc', '— 112, buyurun. — ___', ['Lale Sokak 14. Yangın var!', 'Merhaba, nasılsınız?', 'Fatura çok yüksek.'], 0, 'Address first, then what is happening.', 'العنوان أولًا ثم ما يحدث.', { skill: 'fault', hint: ['What do they need first?', 'ماذا يحتاجون أولًا؟'], no: { 'Merhaba, nasılsınız?': ['Every second counts.', 'كل ثانية مهمة.'], 'Fatura çok yüksek.': ['That is not an emergency.', 'هذه ليست حالة طارئة.'] } }]
],
practice: [
  ['do', 'Say it about this time yesterday', 'قلها عن الوقت نفسه أمس', 'Film izliyorum.', 'Film izliyordum.|Dün bu saatte film izliyordum.|Ben film izliyordum.', 'izliyor + dum.', 'izliyor + dum.', { skill: 'form' }],
  ['do', 'Say the opposite', 'قل العكس', 'Seni dinliyordum.', 'Seni dinlemiyordum.|Ben seni dinlemiyordum.', 'dinle-mi-yordum.', 'dinle-mi-yordum.', { skill: 'form' }],
  ['do', 'Ask a friend the question', 'اسأل صديقك', 'Hayır, uyumuyordum.', 'Uyuyor muydun?|Sen uyuyor muydun?', 'uyuyor muydun?', '‏uyuyor muydun?', { skill: 'form' }],
  ['do', 'Join them: long scene, short event (ben)', 'اربطهما: مشهد طويل وحدث قصير', 'duş almak / su kesilmek', 'Duş alıyordum, su kesildi.|Duş alıyordum, birden su kesildi.|Ben duş alıyordum, su kesildi.', 'alıyordum, kesildi.', '‏alıyordum, kesildi.', { skill: 'long' }],
  ['fill', 'Biz tam yemeğe otur___, misafir geldi.', 'uyorduk', 'were, biz', 'otur-uyor-duk.', 'otur-uyor-duk.', { stem: 'otur', skill: 'long' }],
  ['tr', 'What were you doing? (sen)', 'ماذا كنت تفعل؟', 'Ne yapıyordun?|Sen ne yapıyordun?', { skill: 'form' }],
  ['tr', 'I used to live in Bursa.', 'كنت أعيش في بورصة سابقًا.', 'Eskiden Bursa’da yaşıyordum.|Ben eskiden Bursa’da yaşıyordum.', { skill: 'used' }],
  ['tr', 'The sink is blocked.', 'المغسلة مسدودة.', 'Lavabo tıkandı.|Lavabo tıkanmış.', { skill: 'fault' }],
  ['fix', 'Çocuklar gülüyordular.', 'Çocuklar gülüyorlardı.|Çocuklar gülüyordu.', 'First -lar, then -dı.', '‎-lar أولًا ثم ‎-dı.', { skill: 'form' }],
  ['fix', 'Dün onda uyudum, bu yüzden telefonu duymadım. (you were asleep at ten)', 'Dün onda uyuyordum, bu yüzden telefonu duymadım.', 'In progress: -uyordum.', 'مستمر: ‎-uyordum.', { skill: 'long' }],
  ['build', 'ben / tam / uyu- / boru / patla-', 'Tam uyuyordum, boru patladı.|Ben tam uyuyordum, boru patladı.|Tam uyuyordum, birden boru patladı.', 'A pipe burst just as you were falling asleep.', 'انفجر أنبوب وأنت على وشك النوم.', { skill: 'long' }]
],
dictation: [['Seni bekliyordum.', 'I was waiting for you.', 'كنت أنتظرك.'], ['Eskiden burada çocuklar oynuyordu.', 'Children used to play here.', 'كان الأطفال يلعبون هنا سابقًا.'], ['Tam çıkıyordum, telefon çaldı.', 'I was just leaving, the phone rang.', 'كنت على وشك الخروج فرن الهاتف.']],
readMore: [
  ['mc', 'What did Yusuf gain that night?', [['a neighbour', 'جارًا'], ['a new pipe for free', 'أنبوبًا جديدًا مجانًا'], ['a low water bill', 'فاتورة ماء منخفضة']], 0, '“Ama bir komşu kazandım, buna değerdi.”', '«Ama bir komşu kazandım, buna değerdi.»', { plain: true, pr: 'ماذا كسب يوسف تلك الليلة؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Dışarıda yağmur yağıyordu, oturuyordum, yiyordum … Why all these -yordu forms at the start?', [['they paint the scene', 'ترسم المشهد'], ['they are short events', 'هي أحداث قصيرة'], ['they are guesses', 'هي تخمينات']], 0, 'Then “ses geldi, kalktım, yaktım” tells the events.', 'ثم ‏“ses geldi, kalktım, yaktım”‎ تروي الأحداث.', { plain: true, pr: '‏Dışarıda yağmur yağıyordu, oturuyordum …‎ لماذا كل صيغ ‎-yordu في البداية؟', ask: ['Notice the form', 'لاحظ الصيغة'] }]
],
summary: { task: ['Close the text. Two sentences for the scene (-Iyordu), three for what happened (-DI).', 'أغلق النص. جملتان للمشهد (‎-Iyordu) وثلاث لما حدث (‎-DI).'], model: 'Yusuf’un yeni evinde ilk gecesiydi, dışarıda yağmur yağıyordu. Mutfakta su her yere akıyordu. Birden kapı çaldı ve yaşlı komşusu geldi. Komşu vanayı kapattı ve yerleri sildi. Ertesi gün boruyu değiştirdiler.' },
mission: { title: ['The day everything went wrong', 'يوم ساء كل شيء'], task: ['Tell a real story about a problem at home or on the way: first paint the scene, then let it happen. Aloud first, then write.', 'احكِ قصة حقيقية عن مشكلة في البيت أو في الطريق: ارسم المشهد أولًا ثم دع الحدث يقع. بصوت عالٍ ثم كتابةً.'],
  steps: [['When and where; the weather', 'متى وأين؛ الجو'], ['What everybody was doing: -Iyordu, three times', 'ماذا كان الجميع يفعلون: ‎-Iyordu ثلاث مرات'], ['Birden …', 'فجأة: ‏Birden …'], ['How you solved it', 'كيف حللتها'], ['How you feel about it today', 'شعورك اليوم']],
  model: 'Geçen kış bir pazar akşamıydı. Dışarıda kar yağıyordu. Kardeşim çizgi film izliyor, annem kek yapıyordu, ben de ders çalışıyordum. Birden mutfaktan duman geldi. Annem telaşlandı, kardeşim “İmdat!” diye bağırdı. Ben hemen fırını kapattım ve pencereyi açtım. Kek kömür gibiydi! O gece pizza yedik. Şimdi her pazar bu hikâyeyi gülerek anlatıyoruz.' },
aloud: ['Ne yapıyordun?', 'Tam çıkıyordum, telefon çaldı.', 'Eskiden Bursa’da yaşıyordum.', 'Boru patladı, su akıyor!'],
auto: { min: 55, need: [['any', 3, 'yordum|yordun|yordu|yorduk|yordunuz|yorlardı', '-Iyordu three times', '‎-Iyordu ثلاث مرات'], ['any', 1, 'birden|o sırada|tam', 'birden, o sırada, tam', 'birden, o sırada, tam']] },
slips: [
  { who: 'ar', bad: 'Ben idi uyuyorum.', good: 'Uyuyordum.', why: ['“Kuntu” is the ending -dum at the back.', '«كنت» هي اللاحقة ‎-dum في النهاية.'] },
  { who: 'en', bad: 'Ben kullandım araba kullanmak.', good: 'Eskiden araba kullanıyordum.', why: ['“Used to” is eskiden + -Iyordu.', '«كان من عادتي» = eskiden + ‎-Iyordu.'] },
  { who: 'all', bad: 'gidiyordular', good: 'gidiyorlardı', why: ['-lar first.', '‎-lar أولًا.'] },
  { who: 'all', bad: 'Uyuyordum, telefon çalıyordu. (one ring woke you)', good: 'Uyuyordum, telefon çaldı.', why: ['The event that cuts in takes -DI.', 'الحدث القاطع يأخذ ‎-DI.'] }
],
test: [
  ['suf', 'Dedem her akşam radyo dinl___.', 'iyordu', ['iyordu', 'ıyordu', 'üyordu', 'er'], 'dinle- loses e: dinliyordu.', 'تفقد dinle- حركة e: ‏dinliyordu.', { stem: 'dinl', skill: 'form', no: { 'er': ['Grandfather’s evenings are in the past here.', 'أمسيات الجد هنا في الماضي.'] } }],
  ['mc', 'Dün bütün gün yağmur ___, bu yüzden evden hiç çıkmadık.', ['yağıyordu', 'yağar', 'yağsın'], 0, 'The long background.', 'الخلفية الطويلة.', { skill: 'long' }],
  ['mc', 'Araba kullanıyordum, birden önüme bir kedi ___.', ['çıktı', 'çıkıyordu', 'çıkar'], 0, 'birden: -DI.', '‏birden: ‎-DI.', { skill: 'long' }],
  ['fill', 'Çocukken geceleri hiç uyumak istemi___. (ben)', 'yordum', 'used to, ben', 'iste-mi-yor-dum.', 'iste-mi-yor-dum.', { skill: 'used' }],
  ['do', 'Say it about the old days (biz)', 'قلها عن الأيام القديمة', 'Şimdi mesaj yazıyoruz. (mektup)', 'Eskiden mektup yazıyorduk.|Biz eskiden mektup yazıyorduk.', 'yazıyor + duk.', 'yazıyor + duk.', { skill: 'used' }],
  ['do', 'Ask politely (siz)', 'اسأل بأدب (siz)', 'O sırada yemek yiyordum.', 'O sırada ne yapıyordunuz?|Siz o sırada ne yapıyordunuz?|Ne yapıyordunuz?', 'ne yapıyordunuz?', '‏ne yapıyordunuz?', { skill: 'form' }],
  ['tr', 'They were waiting for us.', 'كانوا ينتظروننا.', 'Bizi bekliyorlardı.|Onlar bizi bekliyorlardı.|Onlar bizi bekliyordu.', { skill: 'form' }],
  ['tr', 'The boiler has broken down. When can you come? (siz)', 'تعطل السخان. متى تستطيعون المجيء؟', 'Kombi bozuldu. Ne zaman gelebilirsiniz?|Kombi bozuldu, ne zaman gelebilirsiniz?', { skill: 'fault' }],
  ['fix', 'Dün ne yapıyordun mu?', 'Dün ne yapıyordun?', 'ne asks already.', '‏ne هي السؤال.', { skill: 'form' }],
  ['fix', 'Eskiden bu evde teyzem yaşıyor.', 'Eskiden bu evde teyzem yaşıyordu.', 'eskiden: -yordu.', '‏eskiden: ‎-yordu.', { skill: 'used' }]
],
recall: [['What were you doing? (sen)', 'ماذا كنت تفعل؟', 'Ne yapıyordun?'], ['I was waiting for you. (sen)', 'كنت أنتظرك.', 'Seni bekliyordum.'], ['I was sleeping, the phone rang.', 'كنت نائمًا فرن الهاتف.', 'Uyuyordum, telefon çaldı.'], ['I used to smoke.', 'كنت أدخن سابقًا.', 'Eskiden sigara içiyordum.'], ['I don’t any more. (smoke)', 'لم أعد أدخن.', 'Artık içmiyorum.'], ['A pipe has burst!', 'انفجر أنبوب!', 'Boru patladı!'], ['It’s urgent.', 'الأمر عاجل.', 'Durum acil.']],
skills: { form: ['was doing', 'كان يفعل'], long: ['scene and event', 'المشهد والحدث'], used: ['used to', 'عادة انتهت'], fault: ['faults and emergencies', 'الأعطال والطوارئ'] }
});
