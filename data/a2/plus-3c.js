/* A2 · 3C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a2-3c', {
tag: 'a2-gibi-kadar', min: 95, sittings: 3,
can: [['Understand and give a weather report', 'أن تفهم نشرة الطقس وتقدمها'], ['Compare with “like”', 'أن تشبّه بـ «مثل»'], ['Say “as tall as”, “as cold as”', 'أن تقول «بطول …» و«ببرودة …»'], ['Change plans because of the weather', 'أن تغير خططك بسبب الطقس']],
warm: [
  ['a2-olacak', ['tr', 'The weather will be cold tomorrow.', 'سيكون الجو باردًا غدًا.', 'Yarın hava soğuk olacak.|Hava yarın soğuk olacak.']],
  ['a1-daha', ['suf', 'Bugün dün___ daha sıcak.', 'den', ['den', 'dan', 'de', 'ün'], 'than yesterday: -den.', '«من أمس»: ‎-den.', { stem: 'dün' }]],
  ['a2-li-siz', ['mc', 'Yarın yağmur___, şemsiyeni al.', ['lu', 'suz', 'luk'], 0, 'A rainy day.', 'يوم ممطر.']]
],
intro: {
  title: 'Ellerin buz gibi!', en: 'Your hands are like ice!', ar: 'يداك كالثلج!',
  scene: ['January in Ankara. Omar has been waiting for the bus with Selin for twenty minutes.', 'يناير في أنقرة. ينتظر عمر الحافلة مع سيلين منذ عشرين دقيقة.'],
  lines: [
    ['Selin', 'Omar, ellerin buz gibi! Eldivenin yok mu?', 'Omar, your hands are like ice! Don’t you have gloves?', 'عمر، يداك كالثلج! أليس معك قفازان؟'],
    ['Omar', 'Yok. Halep’te kış bu kadar soğuk değil.', 'No. Winter in Aleppo isn’t this cold.', 'لا. الشتاء في حلب ليس باردًا إلى هذا الحد.'],
    ['Selin', 'Bugün eksi beş. Yarın dün kadar soğuk olmayacak.', 'It’s minus five today. Tomorrow won’t be as cold as yesterday.', 'اليوم خمس درجات تحت الصفر. لن يكون الغد باردًا مثل أمس.'],
    ['Omar', 'Sen de benim gibi üşüyor musun?', 'Are you cold like me?', 'هل تشعرين بالبرد مثلي؟'],
    ['Selin', 'Hayır, ben Erzurumluyum. Bu hava bizim için bahar gibi!', 'No, I’m from Erzurum. For us this weather is like spring!', 'لا، أنا من أرضروم. هذا الجو عندنا كالربيع!'],
    ['Omar', 'O zaman eldivenini bana versene!', 'Then why don’t you give me your gloves!', 'إذن أعطيني قفازيك!']
  ],
  notice: [
    ['mc', 'buz gibi: what does gibi mean?', [['like', 'مثل'], ['with', 'مع'], ['more', 'أكثر']], 0, 'like ice. gibi comes after its word.', 'مثل الثلج. تأتي gibi بعد كلمتها.', { plain: true, pr: '‏buz gibi: ما معنى gibi؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Selin neden üşümüyor?', ['Erzurum çok soğuk bir yer.', 'Eldiveni var.', 'Hava sıcak.'], 0, 'She is used to much colder winters.', 'هي معتادة على شتاء أبرد بكثير.']
  ]
},
rules: [
  { h: ['Like: gibi', 'مثل: ‏gibi'],
    p: [['Put gibi after the word: buz gibi, like ice; çocuk gibi, like a child. It says what something looks like or how somebody does it.', 'ضع gibi بعد الكلمة: ‏buz gibi مثل الثلج؛ ‏çocuk gibi مثل الطفل. تقول كيف يبدو الشيء أو كيف يفعل شخص شيئًا.'], ['Without a verb it is already a sentence: Bugün hava yaz gibi. In the past: yaz gibiydi.', 'وبلا فعل هي جملة كاملة: ‏Bugün hava yaz gibi.‎ وفي الماضي: ‏yaz gibiydi.']],
    check: [['mc', 'Your friend speaks Turkish fluently, “like water”: Su ___ Türkçe konuşuyor.', ['gibi', 'kadar', 'ile'], 0, 'How he speaks: like water.', 'كيف يتكلم: كالماء.', { pr: 'صديقك يتكلم التركية بطلاقة «كالماء»: ‏Su ___ Türkçe konuşuyor.', skill: 'gibi', no: { 'kadar': ['That measures an amount.', 'هذه تقيس مقدارًا.'], 'ile': ['He does not speak with water!', 'لا يتكلم بالماء!'] } }]] },
  { h: ['As … as: kadar', 'بقدر: ‏kadar'],
    p: [['X kadar + adjective: Babam kadar uzunum, I’m as tall as my father. Not as: Ankara İstanbul kadar kalabalık değil.', '‏X kadar + صفة: ‏Babam kadar uzunum‎ أنا بطول أبي. والنفي: ‏Ankara İstanbul kadar kalabalık değil.'], ['daha says more, kadar says equal: Ali’den daha uzunum; Ali kadar uzunum.', '‏daha للأكثر و kadar للتساوي: ‏Ali’den daha uzunum؛ ‏Ali kadar uzunum.']],
    pair: [['Aslan gibi yedi.', 'He ate like a lion. (how)', 'أكل كالأسد. (كيف)'], ['Aslan kadar güçlü.', 'As strong as a lion. (how much)', 'بقوة الأسد. (كم)']],
    check: [['mc', 'We are the same height: Senin ___ uzunum.', ['kadar', 'gibi', 'daha'], 0, 'An equal amount.', 'مقدار متساوٍ.', { pr: 'طولنا متساوٍ: ‏Senin ___ uzunum.', skill: 'kadar', no: { 'gibi': ['People will understand, but for an exact amount say kadar.', 'سيُفهم، لكن للمقدار المتساوي نقول kadar.'], 'daha': ['Then you are not the same.', 'عندها لا تتساويان.'] } }]] },
  { h: ['Like me: benim gibi', 'مثلي: ‏benim gibi'],
    p: [['The little words take their “of” form: benim gibi, senin gibi, onun gibi, bizim gibi, sizin gibi. But onlar gibi and nouns stay plain: Selin gibi, annem kadar.', 'الضمائر تأخذ صيغة الإضافة: ‏benim gibi, senin gibi, onun gibi, bizim gibi, sizin gibi.‎ أما onlar gibi والأسماء فتبقى كما هي: ‏Selin gibi, annem kadar.'], ['This and that: bunun gibi, like this one; bu kadar, this much.', 'هذا وذاك: ‏bunun gibi مثل هذا؛ ‏bu kadar إلى هذا الحد.']],
    table: { head: ['Who', 'like', 'as … as'], rows: [['ben', 'benim gibi', 'benim kadar'], ['sen', 'senin gibi', 'senin kadar'], ['o', 'onun gibi', 'onun kadar'], ['biz', 'bizim gibi', 'bizim kadar'], ['siz', 'sizin gibi', 'sizin kadar'], ['Selin', 'Selin gibi', 'Selin kadar']] },
    check: [['mc', '___ gibi bir arkadaş çok değerli.', ['Senin', 'Sen', 'Sana'], 0, 'senin gibi: the “of” form.', '‏senin gibi: صيغة الإضافة.', { skill: 'pron', no: { 'Sen': ['You hear it, but the correct form has -in.', 'قد تُسمع لكن الصيغة الصحيحة فيها ‎-in.'], 'Sana': ['That is “to you”.', 'هذه «إليك».'] } }]] },
  { h: ['Three jobs for kadar', 'ثلاثة استعمالات لـ kadar'],
    p: [['1. as … as: buz kadar soğuk. 2. until, with -(y)A: akşama kadar, saat beşe kadar. 3. about, with a number: on kişi kadar, about ten people.', '1. بقدر: ‏buz kadar soğuk.‎ 2. حتى، مع ‎-(y)A: ‏akşama kadar, saat beşe kadar.‎ 3. حوالي، مع عدد: ‏on kişi kadar حوالي عشرة أشخاص.']],
    check: [['mc', 'Yağmur sabah___ kadar yağdı.', ['a', 'ı', 'tan'], 0, 'until morning: sabaha kadar.', 'حتى الصباح: ‏sabaha kadar.', { skill: 'kadar', no: { 'ı': ['Think of beşe kadar.', 'تذكر beşe kadar.'], 'tan': ['That is “from the morning”.', 'هذه «من الصباح».'] } }]] },
  { h: ['Talking about the weather', 'الحديث عن الطقس'],
    p: [['Yağmur yağıyor, kar yağıyor, rüzgâr esiyor, güneş açtı. With hava: Hava serin, sisli, nemli, açık, kapalı. Degrees: on dört derece; eksi beş, minus five. En yüksek / en düşük sıcaklık: highest / lowest temperature.', '‏Yağmur yağıyor تمطر؛ ‏kar yağıyor تثلج؛ ‏rüzgâr esiyor تهب الريح؛ ‏güneş açtı أشرقت الشمس. ومع hava: ‏Hava serin, sisli, nemli, açık, kapalı.‎ والدرجات: ‏on dört derece؛ ‏eksi beş خمس تحت الصفر. ‏En yüksek / en düşük sıcaklık أعلى / أدنى حرارة.']],
    check: [['mc', 'You cannot see the other side of the street. Hava ___.', ['sisli', 'güneşli', 'ılık'], 0, 'sis: fog; sisli: foggy.', '‏sis: ضباب؛ ‏sisli: ضبابي.', { pr: 'لا ترى الجانب الآخر من الشارع. ‏Hava ___.', skill: 'weather', no: { 'güneşli': ['Then you see very well.', 'عندها ترى جيدًا جدًا.'], 'ılık': ['That is about warm and cold.', 'هذه عن الدفء والبرودة.'] } }]] }
],
graded: [
  { h: ['1. Like, and as … as', '1. مثل وبقدر'], ex: [['Bugün hava yaz gibi.', 'Today the weather is like summer.', 'الجو اليوم كالصيف.'], ['Annem gibi yemek yapmak istiyorum.', 'I want to cook like my mother.', 'أريد أن أطبخ مثل أمي.'], ['Kardeşim babam kadar uzun.', 'My brother is as tall as my father.', 'أخي بطول أبي.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Bu kış geçen kış kadar soğuk değil.', 'This winter isn’t as cold as last winter.', 'هذا الشتاء ليس باردًا كالشتاء الماضي.'], ['Hiçbir şehir İstanbul gibi değil.', 'No city is like İstanbul.', 'لا مدينة مثل إسطنبول.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Orada hava nasıl?', 'What’s the weather like there?', 'كيف الجو هناك؟'], ['Yarın bugün kadar sıcak olacak mı?', 'Will tomorrow be as hot as today?', 'هل سيكون الغد حارًا مثل اليوم؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Yarın piknik var, değil mi?', 'There’s a picnic tomorrow, isn’t there?', 'غدًا نزهة، أليس كذلك؟'], ['— Vardı! Yarın sağanak bekliyoruz.', 'There was! We’re expecting a downpour tomorrow.', 'كانت! نتوقع غدًا أمطارًا غزيرة.'], ['— O zaman ne yapalım?', 'Then what shall we do?', 'إذن ماذا نفعل؟'], ['— Bizde toplanalım, on kişi kadar olacağız.', 'Let’s get together at ours, we’ll be about ten.', 'لنجتمع عندنا، سنكون حوالي عشرة أشخاص.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Şam’da yaz ateş gibi, kış ise burası kadar soğuk değil.', 'In Damascus summer is like fire, and winter isn’t as cold as here.', 'الصيف في دمشق كالنار، أما الشتاء فليس باردًا مثل هنا.'], ['Aniden rüzgâr çıktı, bu yüzden plajdan erken döndük.', 'Suddenly a wind came up, so we came back early from the beach.', 'هبت الريح فجأة لذلك عدنا من الشاطئ مبكرًا.']] }
],
coreNote: ['Look out of the window first, then choose your words.', 'انظر من النافذة أولًا ثم اختر كلماتك.'],
core: [
  { h: ['The sky', 'السماء'], w: [['kar', [['karda', 'in the snow', 'في الثلج']], [['kar yağıyor', 'it’s snowing', 'تثلج']]], ['sağanak', [['sağanak var', 'there’s a downpour', 'هناك أمطار غزيرة']], [['sağanak yağmur', 'heavy rain', 'مطر غزير']]], ['güneşli', [['güneşliydi', 'it was sunny', 'كان مشمسًا']], [['güneşli bir gün', 'a sunny day', 'يوم مشمس']]], ['sisli', [['sisli değil', 'not foggy', 'غير ضبابي']], [['sisli bir sabah', 'a foggy morning', 'صباح ضبابي']]], ['nemli', [['çok nemli', 'very humid', 'رطب جدًا']], [['nemli hava', 'humid air', 'هواء رطب']]]] },
  { h: ['Warm and cold', 'الدفء والبرد'], w: [['ılık', [['ılık su', 'lukewarm water', 'ماء فاتر']], [['ılık bir akşam', 'a mild evening', 'مساء معتدل']]], ['serin', [['serin olacak', 'it’ll be cool', 'سيكون باردًا قليلًا']], [['serin bir yer', 'a cool place', 'مكان بارد قليلًا']]], ['eldiven', [['eldivenlerim', 'my gloves', 'قفازاي']], [['eldiven giymek', 'to wear gloves', 'لبس القفازين']]], ['kazak', [['kazağım', 'my jumper', 'كنزتي']], [['kalın bir kazak', 'a thick jumper', 'كنزة سميكة']]], ['kaban', [['kabansız', 'without a coat', 'بلا معطف']], [['kabanını giymek', 'to put on one’s coat', 'لبس المعطف']]]] },
  { h: ['Around', 'من حولك'], w: [['dağ', [['dağda', 'in the mountains', 'في الجبل']], [['yüksek dağlar', 'high mountains', 'جبال عالية']]], ['aniden', [['aniden başladı', 'it began suddenly', 'بدأ فجأة']], [['aniden durmak', 'to stop suddenly', 'التوقف فجأة']]]] }
],
extra: [['derece', 'degree', 'درجة'], ['eksi', 'minus', 'تحت الصفر'], ['üşümek', 'to feel cold', 'يشعر بالبرد'], ['bu kadar', 'this much', 'إلى هذا الحد'], ['buz gibi', 'ice cold', 'بارد كالثلج'], ['su gibi', 'fluently (like water)', 'بطلاقة'], ['hava durumu', 'weather report', 'نشرة الطقس'], ['iklim', 'climate', 'مناخ']],
guided: [
  ['match', [['buz gibi', 'very cold · بارد جدًا'], ['ateş gibi', 'very hot · حار جدًا'], ['aslan gibi', 'strong · قوي'], ['tilki gibi', 'cunning · ماكر'], ['su gibi', 'fluently · بطلاقة']], 'Match the comparison with its meaning.', 'صل التشبيه بمعناه.'],
  ['mc', 'Bugün hava çok güzel, ilkbahar ___.', ['gibi', 'kadar', 'daha'], 0, 'Like spring.', 'كالربيع.', { skill: 'gibi', hint: ['What does it feel like?', 'ماذا يشبه؟'], see: ['Bugün hava yaz gibi.', 'Today is like summer.', 'الجو اليوم كالصيف.'], no: { 'kadar': ['kadar needs an adjective after it.', '‏kadar تحتاج إلى صفة بعدها.'], 'daha': ['daha comes before an adjective.', '‏daha تأتي قبل صفة.'] } }],
  ['mc', 'İzmir Ankara ___ soğuk değil.', ['kadar', 'gibi', 'en'], 0, 'Not as cold as.', 'ليس باردًا بقدر.', { skill: 'kadar', hint: ['There is an adjective and an amount.', 'توجد صفة ومقدار.'], no: { 'gibi': ['Here you measure the cold.', 'هنا تقيس البرودة.'], 'en': ['en is “the most”.', '‏en تعني «الأكثر».'] } }],
  ['fill', 'Ben de sen___ gibi düşünüyorum.', 'in', 'of you', 'senin gibi.', '‏senin gibi.', { skill: 'pron', hint: ['The form you use before a possession: … evin.', 'الصيغة التي تسبق الملكية: ‏… evin.'] }],
  ['order', 'Bu yaz geçen yaz kadar sıcak değil.', 'This summer isn’t as hot as last summer.', 'هذا الصيف ليس حارًا كالصيف الماضي.', { hint: ['This summer, last summer, as hot, not.', 'هذا الصيف، الصيف الماضي، بقدر الحرارة، النفي.'] }],
  ['mc', 'Eksi on beş derece! Hava ___.', ['çok soğuk', 'serin', 'ılık'], 0, 'Fifteen below zero.', 'خمس عشرة درجة تحت الصفر.', { skill: 'weather', hint: ['eksi is minus.', '‏eksi تحت الصفر.'], no: { 'serin': ['serin is pleasantly cool, about fifteen above zero.', '‏serin بارد لطيف، حوالي 15 فوق الصفر.'], 'ılık': ['ılık is mild.', '‏ılık معتدل.'] } }],
  ['suf', 'Cumartesi___ kadar kar yağacak.', 'ye', ['ye', 'ya', 'de', 'den'], 'cumartesi ends in i: -ye kadar.', 'تنتهي cumartesi بـ i: ‎-ye kadar.', { stem: 'cumartesi', skill: 'kadar', hint: ['Until Saturday.', 'حتى السبت.'] }],
  ['fill', 'Dışarı çıkma, sağanak yağmur yağ___! (şimdi)', 'ıyor', 'it is raining', 'yağıyor.', '‏yağıyor.', { stem: 'yağ', skill: 'weather', hint: ['It is happening now.', 'يحدث الآن.'] }]
],
practice: [
  ['fill', 'Ellerim buz ___!', 'gibi', 'like', 'buz gibi.', '‏buz gibi.', { skill: 'gibi' }],
  ['fill', 'Kız kardeşim annem ___ uzun, ikisi de 1.65.', 'kadar', 'as … as', 'The same height.', 'الطول نفسه.', { skill: 'kadar' }],
  ['fill', 'Biz___ gibi erken kalkıyor musunuz?', 'im', 'like us', 'bizim gibi.', '‏bizim gibi.', { skill: 'pron' }],
  ['do', 'Say they are equal', 'قل إنهما متساويان', 'Ali 1.80, Can 1.80 (uzun)', 'Ali Can kadar uzun.|Ali, Can kadar uzun.|Can Ali kadar uzun.|Can, Ali kadar uzun.', 'Can kadar uzun.', 'Can kadar uzun.', { skill: 'kadar' }],
  ['do', 'Say it with kadar and değil', 'قلها بـ kadar و değil', 'Bursa İstanbul’dan daha küçük. (büyük)', 'Bursa İstanbul kadar büyük değil.|Bursa, İstanbul kadar büyük değil.', 'kadar büyük değil.', 'kadar büyük değil.', { skill: 'kadar' }],
  ['tr', 'It’s snowing.', 'تثلج.', 'Kar yağıyor.', { skill: 'weather' }],
  ['tr', 'I work until the evening.', 'أعمل حتى المساء.', 'Akşama kadar çalışıyorum.|Ben akşama kadar çalışıyorum.', { skill: 'kadar' }],
  ['tr', 'She sings like you. (sen)', 'هي تغني مثلك.', 'Senin gibi şarkı söylüyor.|O senin gibi şarkı söylüyor.', { skill: 'pron' }],
  ['fix', 'O gibi bir insan görmedim.', 'Onun gibi bir insan görmedim.', 'onun gibi.', '‏onun gibi.', { skill: 'pron' }],
  ['fix', 'Kedim gibi köpek uyuyor. (The dog sleeps like my cat.)', 'Köpek kedim gibi uyuyor.', 'gibi follows the thing you compare with; the dog does the sleeping.', 'تتبع gibi المشبَّه به، والكلب هو النائم.', { skill: 'gibi' }],
  ['build', 'bugün / hava / dün / sıcak / değil', 'Bugün hava dün kadar sıcak değil.|Hava bugün dün kadar sıcak değil.|Bugün hava dünkü kadar sıcak değil.', 'Compare today with yesterday.', 'قارن اليوم بأمس.', { skill: 'kadar' }]
],
dictation: [['Bugün hava yaz gibi.', 'Today is like summer.', 'الجو اليوم كالصيف.'], ['Kardeşim babam kadar uzun.', 'My brother is as tall as my father.', 'أخي بطول أبي.'], ['Yarın kar yağacak.', 'It will snow tomorrow.', 'ستثلج غدًا.']],
readMore: [
  ['mc', 'Why does Emre say Lina is as thoughtful as his mother?', [['She had everything ready for the rain', 'جهزت كل شيء للمطر'], ['She cooked for him', 'طبخت له'], ['She called his mother', 'اتصلت بأمه']], 0, 'Two raincoats, hot tea, gloves.', 'معطفا مطر وشاي ساخن وقفازان.', { plain: true, pr: 'لماذا يقول إمره إن لينا مراعية مثل أمه؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', '“Hava bir çocuk gibi” means …', [['it changes all the time', 'يتغير طوال الوقت'], ['it is small', 'هو صغير'], ['it is always happy', 'هو سعيد دائمًا']], 0, 'Now crying, now laughing.', 'مرة يبكي ومرة يضحك.', { plain: true, pr: 'معنى \u200e“Hava bir çocuk gibi”\u200e هو …', ask: ['A phrase in its context', 'عبارة في سياقها'] }]
],
summary: { task: ['Close the text. Tell the day hour by hour: how was the weather at nine, twelve, half past twelve, two and three?', 'أغلق النص واروِ اليوم ساعة بساعة: كيف كان الجو صباحًا وفي الثانية عشرة والثانية عشرة والنصف والثانية والثالثة؟'], model: 'Sabah hava yaz gibiydi. On ikide rüzgâr başladı. Yarımda sağanak vardı. İkide kar yağdı, üçte yine güneş vardı.' },
mission: { title: ['The weather, live', 'الطقس مباشرة'], task: ['Look out of the window and give a weather report for your city: today, tonight, tomorrow. Then compare it with your home town.', 'انظر من النافذة وقدم نشرة الطقس لمدينتك: اليوم والليلة وغدًا، ثم قارنها ببلدتك.'],
  steps: [['Today: sky and degrees', 'اليوم: السماء والدرجات'], ['Tomorrow: … olacak, … yağacak', 'غدًا: ‏… olacak, … yağacak'], ['One comparison with gibi', 'تشبيه واحد بـ gibi'], ['One with kadar', 'مقارنة واحدة بـ kadar'], ['Advice: what to wear', 'نصيحة: ماذا نلبس']],
  model: 'İyi günler, burası İzmir. Bugün hava güneşli, on sekiz derece, ilkbahar gibi. Akşam serin olacak. Yarın sabah sis var, öğleden sonra yağmur yağacak. En düşük sıcaklık dokuz derece. İzmir’in kışı benim şehrim Amman kadar soğuk değil ama daha nemli. Şemsiyenizi almayı unutmayın!' },
aloud: ['Bugün hava nasıl?', 'Ellerin buz gibi!', 'Ankara kadar soğuk değil.', 'Yarın yağmur yağacak.'],
auto: { min: 40, need: [['any', 1, 'gibi', 'gibi', 'gibi'], ['any', 1, 'kadar', 'kadar', 'kadar'], ['any', 1, 'olacak|yağacak', 'olacak, yağacak', 'olacak, yağacak']] },
slips: [
  { who: 'ar', bad: 'gibi buz', good: 'buz gibi', why: ['“Mithl” comes before in Arabic, gibi comes after.', '«مثل» تسبق في العربية، و gibi تأتي بعد الكلمة.'] },
  { who: 'en', bad: 'O yağıyor.', good: 'Yağmur yağıyor.', why: ['There is no “it”: say what falls, rain or snow.', 'اذكر ما ينزل: المطر أو الثلج.'] },
  { who: 'all', bad: 'ben gibi, sen kadar', good: 'benim gibi, senin kadar', why: ['Only the little words change.', 'الضمائر وحدها تتغير.'] },
  { who: 'all', bad: 'Ali’den kadar uzun', good: 'Ali kadar uzun', why: ['-DAn belongs to daha.', '‎-DAn خاصة بـ daha.'] }
],
test: [
  ['mc', 'Sokakta yirmi kişi ___ var.', ['kadar', 'gibi', 'daha'], 0, 'about twenty.', 'حوالي عشرين.', { skill: 'kadar', no: { 'gibi': ['In fast speech people say it, but the clear form is kadar.', 'تُقال في الكلام السريع، والصيغة الواضحة kadar.'] } }],
  ['mc', 'Oğlum bugün çok uslu, melek ___!', ['gibi', 'kadar', 'için'], 0, 'Like an angel.', 'كالملاك.', { skill: 'gibi' }],
  ['mc', 'Kimse ___ kadar çok kitap okumuyor.', ['onun', 'o', 'onu'], 0, 'onun kadar.', '‏onun kadar.', { skill: 'pron' }],
  ['suf', 'Saat altı___ kadar buradayım.', 'ya', ['ya', 'ye', 'da', 'a'], 'altı ends in ı: y + a.', 'تنتهي altı بـ ı: ‏y + a.', { stem: 'altı', skill: 'kadar' }],
  ['mc', 'A wind is blowing: Rüzgâr ___.', ['esiyor', 'yağıyor', 'açıyor'], 0, 'Wind: esmek.', 'الريح: ‏esmek.', { pr: 'الريح تهب: ‏Rüzgâr ___.', skill: 'weather', no: { 'yağıyor': ['Only rain and snow “fall” with yağmak.', 'المطر والثلج فقط مع yağmak.'] } }],
  ['do', 'Say they are not equal', 'قل إنهما غير متساويين', 'Bu film o film kadar güzel.', 'Bu film o film kadar güzel değil.', 'değil at the end.', '‏değil في النهاية.', { skill: 'kadar' }],
  ['tr', 'I want to speak Turkish like you. (siz)', 'أريد أن أتكلم التركية مثلكم.', 'Sizin gibi Türkçe konuşmak istiyorum.|Ben sizin gibi Türkçe konuşmak istiyorum.|Türkçeyi sizin gibi konuşmak istiyorum.', { skill: 'pron' }],
  ['tr', 'It was sunny yesterday.', 'كان الجو مشمسًا أمس.', 'Dün hava güneşliydi.|Hava dün güneşliydi.|Dün güneşliydi.', { skill: 'weather' }],
  ['fix', 'Ben babamdan kadar uzunum.', 'Ben babam kadar uzunum.|Babam kadar uzunum.|Ben babamdan daha uzunum.|Babamdan daha uzunum.', 'kadar needs no -DAn; daha does.', '‏kadar لا تحتاج ‎-DAn، أما daha فتحتاجها.', { skill: 'kadar' }],
  ['fix', 'Sen de ben gibi yap.', 'Sen de benim gibi yap.', 'benim gibi.', '‏benim gibi.', { skill: 'pron' }]
],
recall: [['Your hands are like ice! (sen)', 'يداك كالثلج!', 'Ellerin buz gibi!'], ['like me', 'مثلي', 'benim gibi'], ['as tall as my father', 'بطول أبي', 'babam kadar uzun'], ['not as cold as yesterday', 'ليس باردًا كأمس', 'dün kadar soğuk değil'], ['until the evening', 'حتى المساء', 'akşama kadar'], ['It’s raining.', 'تمطر.', 'Yağmur yağıyor.'], ['about ten people', 'حوالي عشرة أشخاص', 'on kişi kadar']],
skills: { gibi: ['like', 'مثل'], kadar: ['as … as, until, about', 'بقدر، حتى، حوالي'], pron: ['like me, like you', 'مثلي، مثلك'], weather: ['the weather', 'الطقس'] }
});
