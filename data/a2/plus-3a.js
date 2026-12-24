/* A2 · 3A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a2-3a', {
tag: 'a2-acak', min: 110, sittings: 3,
can: [['Talk about your plans', 'أن تتحدث عن خططك'], ['Promise something', 'أن تعد بشيء'], ['Say what you think will happen', 'أن تقول ما تظن أنه سيحدث'], ['Ask someone what they are going to do', 'أن تسأل شخصًا عما سيفعله']],
warm: [
  ['a1-istemek', ['tr', 'I want to sleep.', 'أريد أن أنام.', 'Uyumak istiyorum.|Ben uyumak istiyorum.']],
  ['a2-istek', ['suf', 'Hadi, bir plan yap___!', 'alım', ['alım', 'elim', 'ayım', 'yalım'], 'yap: a; we.', 'yap: حركة a؛ «نحن».', { stem: 'yap' }]],
  ['a2-ile', ['fill', 'Bu yaz ailem___ tatile çıkıyorum.', 'le', 'with', 'ailem: e.', 'ailem: حركة e.', { stem: 'ailem' }]]
],
intro: {
  title: 'Söz, geç kalmayacağım!', en: 'I promise I won’t be late!', ar: 'أعدك، لن أتأخر!',
  scene: ['Kerem and Lina are planning the summer.', 'يخطط كرم ولينا للصيف.'],
  lines: [
    ['Lina', 'Bu yaz ne yapacaksın?', 'What are you going to do this summer?', 'ماذا ستفعل هذا الصيف؟'],
    ['Kerem', 'Bir tiyatroda çalışacağım. Sen?', 'I’m going to work in a theatre. You?', 'سأعمل في مسرح. وأنت؟'],
    ['Lina', 'Ailem gelecek, onlarla İzmir’i gezeceğiz.', 'My family is coming, we’ll visit İzmir together.', 'ستأتي عائلتي وسنتجول معًا في إزمير.'],
    ['Kerem', 'Cumartesi oyunuma gelecek misin?', 'Will you come to my play on Saturday?', 'هل ستأتين إلى مسرحيتي يوم السبت؟'],
    ['Lina', 'Tabii geleceğim! Ama sen geçen sefer beni bir saat bekledin.', 'Of course I will! But last time you waited an hour for me.', 'طبعًا سآتي! لكنك انتظرتني ساعة في المرة الماضية.'],
    ['Kerem', 'Bu sefer geç kalmayacaksın, değil mi?', 'This time you won’t be late, will you?', 'لن تتأخري هذه المرة، أليس كذلك؟'],
    ['Lina', 'Söz, geç kalmayacağım!', 'I promise I won’t be late!', 'أعدك، لن أتأخر!']
  ],
  notice: [
    ['mc', 'Ailem gelecek. When does the family come?', [['later', 'لاحقًا'], ['now', 'الآن'], ['they came already', 'جاؤوا من قبل']], 0, 'gel-ecek: will come.', '‏gel-ecek: سيأتي.', { plain: true, pr: '‏Ailem gelecek: متى تأتي العائلة؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Kerem yazın nerede çalışacak?', ['Tiyatroda', 'İzmir’de', 'Okulda'], 0, '“Bir tiyatroda çalışacağım.”', '«Bir tiyatroda çalışacağım.»']
  ]
},
rules: [
  { h: ['Will, going to: -(y)AcAk', 'سـ / سوف: ‎-(y)AcAk'],
    p: [['Add -acak after a, ı, o, u and -ecek after e, i, ö, ü: yap-acak, gel-ecek. After a vowel comes y: başla-yacak, iste-yecek.', 'أضف ‎-acak بعد a, ı, o, u و ‎-ecek بعد e, i, ö, ü: ‏yap-acak, gel-ecek.‎ وبعد حركة تأتي y: ‏başla-yacak, iste-yecek.'], ['Use it for plans, promises and predictions. When the plan is fixed for tomorrow, -iyor is just as common: Yarın geliyorum.', 'للخطط والوعود والتوقعات. وعندما تكون الخطة مؤكدة قريبًا نستخدم ‎-iyor كثيرًا أيضًا: ‏Yarın geliyorum.']],
    build: { ends: ['acak', 'ecek', 'yacak', 'yecek'], words: [['al', 'acak'], ['gel', 'ecek'], ['oku', 'yacak'], ['bekle', 'yecek'], ['çalış', 'acak'], ['dön', 'ecek'], ['başla', 'yacak'], ['üzül', 'ecek']] },
    check: [['suf', 'Yarın kar yağ___.', 'acak', ['acak', 'ecek', 'yacak', 'acağım'], 'yağ: a, so -acak.', 'yağ: حركة a إذن ‎-acak.', { stem: 'yağ', skill: 'form', hint: ['The last vowel of yağ.', 'آخر حركة في yağ.'], no: { 'acağım': ['That is “I will”. Who falls? The snow.', 'هذه «أنا سـ». ومن الذي يتساقط؟ الثلج.'] } }]] },
  { h: ['I and we: k becomes ğ', 'أنا ونحن: ‏k تصبح ğ'],
    p: [['gelecek + im → geleceğim; gelecek + iz → geleceğiz. With the others k stays: geleceksin, geleceksiniz, gelecekler.', '‏gelecek + im ← geleceğim؛ ‏gelecek + iz ← geleceğiz.‎ ومع البقية تبقى k: ‏geleceksin, geleceksiniz, gelecekler.'], ['In fast speech geleceğim sounds like “gelicem”. Understand it, but write the full form.', 'في الكلام السريع تُسمع geleceğim مثل “gelicem”. افهمها لكن اكتب الصيغة الكاملة.']],
    table: { head: ['Who', 'yapmak', 'gelmek'], rows: [['ben', 'yapacağım', 'geleceğim'], ['sen', 'yapacaksın', 'geleceksin'], ['o', 'yapacak', 'gelecek'], ['biz', 'yapacağız', 'geleceğiz'], ['siz', 'yapacaksınız', 'geleceksiniz'], ['onlar', 'yapacaklar', 'gelecekler']] },
    check: [['mc', 'Bu akşam makarna ___. (ben)', ['yapacağım', 'yapacakım', 'yapacaksım'], 0, 'k → ğ, then -ım.', '‏k ← ğ ثم ‎-ım.', { skill: 'form', no: { 'yapacakım': ['The ending is right. What happens to k between vowels?', 'اللاحقة صحيحة. ماذا يحدث لـ k بين حركتين؟'], 'yapacaksım': ['No s for ben.', 'لا s مع ben.'] } }]] },
  { h: ['Will not: -mAyAcAk', 'لن: ‎-mAyAcAk'],
    p: [['-ma + y + acak: gelmeyecek, almayacak, unutmayacağım. In speech you hear “gelmiycem”; the written form is gelmeyeceğim.', '‎-ma + y + acak: ‏gelmeyecek, almayacak, unutmayacağım.‎ في الكلام تسمع “gelmiycem”، أما الكتابة فـ gelmeyeceğim.']],
    parts: [[[['unut', 's', 'forget', 'ينسى'], ['ma', 'x', 'not', 'لا'], ['yacağ', 't', 'will', 'سـ'], ['ım', 'e', 'I', 'أنا']], 'I won’t forget', 'لن أنسى']],
    check: [['mc', 'You promise not to forget: Söz, ___!', ['unutmayacağım', 'unutacağım değil', 'unutmuyorum'], 0, '-ma + yacağım.', '‎-ma + yacağım.', { pr: 'تعد بألا تنسى: ‏Söz, ___!', skill: 'neg', no: { 'unutacağım değil': ['değil does not go with verbs.', '‏değil لا تأتي مع الأفعال.'], 'unutmuyorum': ['That is about now, not a promise for later.', 'هذه عن الآن لا وعد للمستقبل.'] } }]] },
  { h: ['Will you? Gelecek misin?', 'هل ستأتي؟ ‏Gelecek misin?'],
    p: [['The person goes on mı / mi: Gelecek misin? Alacak mısınız? Yapacak mıyız? For “I”: Geç kalacak mıyım? Only “they” keeps its ending: Gelecekler mi?', 'ينتقل الشخص إلى mı / mi: ‏Gelecek misin? Alacak mısınız? Yapacak mıyız?‎ ومع «أنا»: ‏Geç kalacak mıyım?‎ وحدها «هم» تحتفظ بلاحقتها: ‏Gelecekler mi?']],
    check: [['mc', 'Bizimle sinemaya ___?', ['gelecek misin', 'geleceksin mi', 'gelecek sin mi'], 0, 'The person goes on mi.', 'الشخص على mi.', { skill: 'ask', no: { 'geleceksin mi': ['Like geliyor musun: the person waits for mi.', 'مثل geliyor musun: ينتقل الشخص إلى mi.'], 'gelecek sin mi': ['sin never stands alone.', '‏sin لا تقف وحدها أبدًا.'] } }]] },
  { h: ['Verbs with a small change; time words', 'أفعال فيها تغيير صغير؛ وكلمات الوقت'],
    p: [['gitmek: gidecek. etmek: edecek. yemek: yiyecek. demek: diyecek.', 'احفظ هذه الأربعة: ‏gitmek: ‏gidecek.‎ ‏etmek: ‏edecek.‎ ‏yemek: ‏yiyecek.‎ ‏demek: ‏diyecek.'], ['yarın, tomorrow; gelecek hafta, next week; bu yaz, this summer; iki yıl sonra, in two years; bir gün, one day. If you are not sure: belki, maybe; umarım, I hope.', '‏yarın غدًا؛ ‏gelecek hafta الأسبوع القادم؛ ‏bu yaz هذا الصيف؛ ‏iki yıl sonra بعد سنتين؛ ‏bir gün يومًا ما. وإن لم تكن متأكدًا: ‏belki ربما؛ ‏umarım آمل.']],
    check: [['mc', 'Öğlen balık ___. (biz)', ['yiyeceğiz', 'yeyeceğiz', 'yeceğiz'], 0, 'ye- becomes yi- before y.', 'تصبح ye- قبل y ‏yi-.', { skill: 'form', no: { 'yeyeceğiz': ['Almost: look at the first vowel, as in yiyelim.', 'قريبة: انظر إلى الحركة الأولى كما في yiyelim.'], 'yeceğiz': ['The y of the ending is missing.', 'ينقص y اللاحقة.'] } }]] }
],
graded: [
  { h: ['1. Plans', '1. خطط'], ex: [['Yarın erken kalkacağım.', 'I’m going to get up early tomorrow.', 'سأستيقظ باكرًا غدًا.'], ['Gelecek ay taşınacağız.', 'We’re moving next month.', 'سننتقل الشهر القادم.'], ['Ablam mimar olacak.', 'My sister is going to be an architect.', 'ستصبح أختي مهندسة معمارية.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Bu akşam dışarı çıkmayacağım.', 'I won’t go out tonight.', 'لن أخرج هذا المساء.'], ['Bir daha geç kalmayacağım.', 'I won’t be late again.', 'لن أتأخر مرة أخرى.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Akşam ne yapacaksınız?', 'What are you going to do this evening?', 'ماذا ستفعلون مساءً؟'], ['Bana yardım edecek misin?', 'Will you help me?', 'هل ستساعدني؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Sınavdan sonra ne yapacaksın?', 'What are you going to do after the exam?', 'ماذا ستفعل بعد الامتحان؟'], ['— Üç gün uyuyacağım!', 'I’m going to sleep for three days!', 'سأنام ثلاثة أيام!'], ['— Sonra?', 'And then?', 'ثم؟'], ['— Sonra karar vereceğim.', 'Then I’ll decide.', 'ثم سأقرر.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Gelecek yıl Almanya’da çalışacağım ama ailem burada kalacak.', 'Next year I’ll work in Germany, but my family will stay here.', 'سأعمل العام القادم في ألمانيا لكن عائلتي ستبقى هنا.'], ['Bugün ödevimi bitireceğim, bu yüzden telefona bakmayacağım.', 'I’m going to finish my homework today, so I won’t look at my phone.', 'سأنهي واجبي اليوم لذلك لن أنظر إلى الهاتف.']] }
],
coreNote: ['Learn each verb with a real plan of yours.', 'احفظ كل فعل مع خطة حقيقية لك.'],
core: [
  { h: ['Plans', 'خطط'], w: [['karar vermek', [['karar vereceğim', 'I’ll decide', 'سأقرر']], [['zor bir karar vermek', 'to make a hard decision', 'اتخاذ قرار صعب']]], ['geçirmek', [['geçireceğiz', 'we’ll spend', 'سنقضي']], [['iyi vakit geçirmek', 'to have a good time', 'قضاء وقت ممتع']]], ['ikna etmek', [['ikna edeceğim', 'I’ll persuade', 'سأقنع']], [['babamı ikna etmek', 'to persuade my father', 'إقناع أبي']]], ['tahmin etmek', [['tahmin et!', 'guess!', 'خمّن!']], [['doğru tahmin etmek', 'to guess right', 'التخمين الصحيح']]], ['gerçekleştirmek', [['gerçekleştireceğim', 'I’ll make it real', 'سأحقق']], [['hayalini gerçekleştirmek', 'to make one’s dream come true', 'تحقيق الحلم']]]] },
  { h: ['Work and town', 'العمل والمدينة'], w: [['mimar', [['mimar olacağım', 'I’ll be an architect', 'سأصبح معماريًا']], [['genç bir mimar', 'a young architect', 'معماري شاب']]], ['seçim', [['seçimler', 'elections', 'الانتخابات']], [['seçimi kazanmak', 'to win the election', 'الفوز في الانتخابات']]], ['belediye', [['belediyede', 'at the municipality', 'في البلدية']], [['belediye başkanı', 'the mayor', 'رئيس البلدية']]], ['etkinlik', [['etkinlikler', 'events', 'الفعاليات']], [['etkinliğe katılmak', 'to take part in an event', 'المشاركة في فعالية']]], ['sınav', [['sınava', 'to the exam', 'إلى الامتحان']], [['sınava girmek', 'to sit an exam', 'دخول الامتحان']]]] },
  { h: ['Home', 'البيت'], w: [['mobilya', [['mobilyalar', 'furniture (pieces)', 'الأثاث']], [['yeni mobilya almak', 'to buy new furniture', 'شراء أثاث جديد']]], ['ferah', [['ferah bir ev', 'a light, airy flat', 'بيت رحب']], [['geniş ve ferah', 'wide and airy', 'واسع ورحب']]]] }
],
extra: [['söz vermek', 'to promise', 'يعد'], ['umarım', 'I hope', 'آمل'], ['belki', 'maybe', 'ربما'], ['gelecek hafta', 'next week', 'الأسبوع القادم'], ['bir gün', 'one day', 'يومًا ما'], ['taşınmak', 'to move house', 'ينتقل إلى بيت'], ['bu sefer', 'this time', 'هذه المرة'], ['bir daha', 'again', 'مرة أخرى']],
guided: [
  ['match', [['geldim', 'I came · جئت'], ['geliyorum', 'I’m coming · أنا آتٍ'], ['geleceğim', 'I’ll come · سآتي'], ['gelmeyeceğim', 'I won’t come · لن آتي'], ['geleyim mi?', 'shall I come? · هل آتي؟']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['suf', 'Teyzem bize börek getir___.', 'ecek', ['ecek', 'acak', 'yecek', 'eceğiz'], 'getir: i.', 'getir: حركة i.', { stem: 'getir', skill: 'form', hint: ['Who brings it? One person, not you.', 'من يحضره؟ شخص واحد غيرك.'], see: ['Ailem gelecek.', 'My family will come.', 'ستأتي عائلتي.'], no: { 'eceğiz': ['That is “we will”.', 'هذه «نحن سـ».'] } }],
  ['suf', 'Film saat dokuzda başla___.', 'yacak', ['yacak', 'acak', 'yecek', 'ecek'], 'başla ends in a: y + acak.', 'تنتهي başla بـ a: ‏y + acak.', { stem: 'başla', skill: 'form', hint: ['The verb ends in a vowel.', 'ينتهي الفعل بحركة.'] }],
  ['mc', 'Yarın sana mesaj ___.', ['yazacağım', 'yazacakım', 'yazdım'], 0, 'Tomorrow, ben: yazacağım.', 'غدًا، أنا: ‏yazacağım.', { skill: 'form', hint: ['Look at yarın.', 'انظر إلى yarın.'], no: { 'yazacakım': ['k softens before -ım.', 'تلين k قبل ‎-ım.'], 'yazdım': ['That is over already.', 'هذا انتهى.'] } }],
  ['fill', 'Bilet pahalı, konsere git___yeceğiz.', 'me', '“not”', 'git-me-yeceğiz.', 'git-me-yeceğiz.', { stem: 'git', skill: 'neg', hint: ['Expensive: will they go?', 'غالية: هل سيذهبون؟'] }],
  ['order', 'Gelecek yıl üniversiteye başlayacağım.', 'I’ll start university next year.', 'سأبدأ الجامعة العام القادم.', { hint: ['When, to what, verb.', 'متى، إلى ماذا، ثم الفعل.'] }],
  ['mc', 'Bu yaz nereye ___?', ['gideceksiniz', 'gidecek misiniz', 'giteceksiniz'], 0, 'nereye asks already; t becomes d.', '‏nereye سؤال بنفسها، و t تصبح d.', { skill: 'ask', hint: ['Is there already a question word?', 'هل توجد كلمة استفهام؟'], no: { 'gidecek misiniz': ['No mi after nereye.', 'لا mi بعد nereye.'], 'giteceksiniz': ['Think of gidin and gidelim.', 'تذكر gidin و gidelim.'] } }],
  ['fill', 'Akşam bize gelecek ___? (sen)', 'misin', 'will you?', 'mi + sin.', 'mi + sin.', { skill: 'ask', hint: ['mI together with the person.', '‏mI مع الشخص.'] }]
],
practice: [
  ['fill', 'Biz yarın parkta koş___.', 'acağız', 'will, biz', 'koş: o; k → ğ.', 'koş: حركة o؛ ‏k ← ğ.', { stem: 'koş', skill: 'form' }],
  ['fill', 'Dersten sonra kütüphaneye gid___. (ben)', 'eceğim', 'will, ben', 'gid-eceğim.', 'gid-eceğim.', { stem: 'gid', skill: 'form' }],
  ['do', 'Say it about tomorrow', 'قلها عن الغد', 'Bugün erken kalkıyorum.', 'Yarın erken kalkacağım.|Ben yarın erken kalkacağım.', 'kalk + acağım.', 'kalk + acağım.', { skill: 'form' }],
  ['do', 'Say the opposite', 'قل العكس', 'Et yiyecek.', 'Et yemeyecek.|O et yemeyecek.', 'ye-me-yecek.', 'ye-me-yecek.', { skill: 'neg' }],
  ['do', 'Ask a friend the question', 'اسأل صديقك', 'Evet, ben de geleceğim.', 'Sen de gelecek misin?|Gelecek misin?', 'gelecek misin?', 'gelecek misin?', { skill: 'ask' }],
  ['tr', 'What are you going to do tomorrow? (sen)', 'ماذا ستفعل غدًا؟', 'Yarın ne yapacaksın?|Sen yarın ne yapacaksın?', { skill: 'ask' }],
  ['tr', 'It will rain tomorrow.', 'ستمطر غدًا.', 'Yarın yağmur yağacak.', { skill: 'form' }],
  ['tr', 'I promise, I won’t lie.', 'أعدك، لن أكذب.', 'Söz, yalan söylemeyeceğim.|Söz veriyorum, yalan söylemeyeceğim.', { skill: 'neg' }],
  ['fix', 'Yarın geleceksim.', 'Yarın geleceğim.', 'gelecek + im → geleceğim.', '‏gelecek + im ← geleceğim.', { skill: 'form' }],
  ['fix', 'Yemek yapacaksın mı?', 'Yemek yapacak mısın?', 'The person goes on mı.', 'الشخص على mı.', { skill: 'ask' }],
  ['build', 'onlar / gelecek hafta / yeni ev / taşın-', 'Gelecek hafta yeni eve taşınacaklar.|Onlar gelecek hafta yeni eve taşınacaklar.|Onlar gelecek hafta yeni eve taşınacak.|Gelecek hafta yeni eve taşınacak.', 'Say what they are going to do.', 'قل ماذا سيفعلون.', { skill: 'form' }]
],
dictation: [['Yarın ne yapacaksın?', 'What are you going to do tomorrow?', 'ماذا ستفعل غدًا؟'], ['Gelecek ay taşınacağız.', 'We’re moving next month.', 'سننتقل الشهر القادم.'], ['Bir daha geç kalmayacağım.', 'I won’t be late again.', 'لن أتأخر مرة أخرى.']],
readMore: [
  ['mc', 'What does the teacher want to do with the letters?', [['open them together in ten years', 'فتحها معًا بعد عشر سنوات'], ['send them to the parents', 'إرسالها إلى الأهل'], ['read them tomorrow', 'قراءتها غدًا']], 0, '“On yıl sonra bu kutuyu beraber açacağız.”', '«On yıl sonra bu kutuyu beraber açacağız.»', { plain: true, pr: 'ماذا يريد المعلم أن يفعل بالرسائل؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'What does Kerem’s father want?', [['his son as an engineer', 'أن يصبح ابنه مهندسًا'], ['a role in a film', 'دورًا في فيلم'], ['a house in Amman', 'بيتًا في عمّان']], 0, 'Babam “Mühendis ol!” diyor.', '‏Babam “Mühendis ol!” diyor.', { plain: true, pr: 'ماذا يريد والد كرم؟', ask: ['Detail', 'تفصيل'] }]
],
summary: { task: ['Close the text. Write one sentence about each person’s future: Yusuf, Olga, Kerem.', 'أغلق النص واكتب جملة عن مستقبل كل واحد: يوسف وأولغا وكرم.'], model: 'Yusuf mimar olacak ve her yaz İstanbul’a gelecek. Olga köyde yaşayacak, bal satacak. Kerem ünlü bir oyuncu olacak.' },
mission: { title: ['My next twelve months', 'سنتي القادمة'], task: ['Tell a friend your real plans for the coming year, aloud. Then write them, and keep the page.', 'أخبر صديقًا بخططك الحقيقية للسنة القادمة بصوت عالٍ ثم اكتبها واحتفظ بها.'],
  steps: [['Next month', 'الشهر القادم'], ['In the summer', 'في الصيف'], ['One thing you will not do any more', 'شيء لن تفعله بعد الآن'], ['One maybe', 'شيء محتمل'], ['A promise to yourself', 'وعد لنفسك']],
  model: 'Gelecek ay Türkçe sınavına gireceğim. Sınavdan sonra bir hafta dinleneceğim. Yazın bir otelde çalışacağım ve para biriktireceğim. Artık her gün üç saat telefona bakmayacağım! Belki eylülde Van’a gideceğim. Kendime söz veriyorum: Her gün yeni beş kelime öğreneceğim ve vazgeçmeyeceğim.' },
aloud: ['Yarın ne yapacaksın?', 'Bu akşam dışarı çıkmayacağım.', 'Bize gelecek misiniz?', 'Söz, geç kalmayacağım!'],
auto: { min: 45, need: [['any', 3, 'acağım|eceğim|yacağım|yeceğim|acağız|eceğiz|acak|ecek', '-(y)AcAk three times', '‎-(y)AcAk ثلاث مرات'], ['any', 1, 'mayacağım|meyeceğim', 'won’t', 'لن']] },
slips: [
  { who: 'ar', bad: 'Ben sa geliyorum.', good: 'Ben geleceğim.', why: ['“Sa-” is not at the front: the future is an ending.', 'السين ليست في البداية: المستقبل لاحقة.'] },
  { who: 'en', bad: 'Gideceğim yemek.', good: 'Yemek yiyeceğim.', why: ['“Going to eat” has no “go” in Turkish.', 'لا يوجد فعل «ذهب» في صيغة المستقبل.'] },
  { who: 'all', bad: 'geleceksin mi?', good: 'gelecek misin?', why: ['The person goes on mi.', 'الشخص على mi.'] },
  { who: 'all', bad: 'gidicem, yapcam (written)', good: 'gideceğim, yapacağım', why: ['You hear the short forms; you write the long ones.', 'تسمع الصيغ القصيرة وتكتب الطويلة.'] }
],
test: [
  ['suf', 'Uçak birazdan in___.', 'ecek', ['ecek', 'acak', 'yecek', 'eceğim'], 'in: i.', 'in: حركة i.', { stem: 'in', skill: 'form' }],
  ['suf', 'Dedem bu hikâyeyi yine anlat___.', 'acak', ['acak', 'ecek', 'yacak', 'acağız'], 'anlat: a.', 'anlat: حركة a.', { stem: 'anlat', skill: 'form', no: { 'acağız': ['Grandfather tells it alone.', 'الجد يحكيها وحده.'] } }],
  ['mc', 'Çok yorgunum, bugün spor ___.', ['yapmayacağım', 'yapacağım', 'yapmadım'], 0, 'Tired: I won’t.', 'متعب: لن أفعل.', { skill: 'neg', no: { 'yapacağım': ['Tired is a reason not to.', 'التعب سبب لعدم الفعل.'], 'yapmadım': ['That closes the day already.', 'هذه تعني أن اليوم انتهى.'] } }],
  ['mc', 'Toplantıya siz de ___?', ['katılacak mısınız', 'katılacaksınız mı', 'katılıyor misiniz'], 0, 'The person goes on mı.', 'الشخص على mı.', { skill: 'ask' }],
  ['fill', 'Sana yardım ed___. (biz)', 'eceğiz', 'will, biz', 'et → ed; k → ğ.', 'et ← ed؛ ‏k ← ğ.', { stem: 'ed', skill: 'form' }],
  ['do', 'Say it about next week', 'قلها عن الأسبوع القادم', 'Geçen hafta sınava girdik.', 'Gelecek hafta sınava gireceğiz.|Biz gelecek hafta sınava gireceğiz.|Haftaya sınava gireceğiz.', 'gir + eceğiz.', 'gir + eceğiz.', { skill: 'form' }],
  ['tr', 'My brother will become a doctor.', 'سيصبح أخي طبيبًا.', 'Kardeşim doktor olacak.|Erkek kardeşim doktor olacak.|Abim doktor olacak.|Ağabeyim doktor olacak.', { skill: 'form' }],
  ['tr', 'I won’t forget you. (sen)', 'لن أنساك.', 'Seni unutmayacağım.|Ben seni unutmayacağım.', { skill: 'neg' }],
  ['fix', 'Yarın pilav yeyecek.', 'Yarın pilav yiyecek.', 'ye- → yi-.', '‏ye- ← yi-.', { skill: 'form' }],
  ['fix', 'Biz geç kalacakız.', 'Biz geç kalacağız.|Geç kalacağız.', 'k → ğ.', '‏k ← ğ.', { skill: 'form' }]
],
recall: [['What are you going to do tomorrow? (sen)', 'ماذا ستفعل غدًا؟', 'Yarın ne yapacaksın?'], ['I’m going to work.', 'سأعمل.', 'Çalışacağım.'], ['We’ll go by train.', 'سنذهب بالقطار.', 'Trenle gideceğiz.'], ['I won’t be late.', 'لن أتأخر.', 'Geç kalmayacağım.'], ['Will you come? (sen)', 'هل ستأتي؟', 'Gelecek misin?'], ['next week', 'الأسبوع القادم', 'gelecek hafta'], ['I’ll decide.', 'سأقرر.', 'Karar vereceğim.']],
skills: { form: ['will, going to', 'سـ / سوف'], neg: ['won’t', 'لن'], ask: ['will you?', 'هل ستفعل؟'] }
});
