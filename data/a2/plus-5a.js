/* A2 · 5A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a2-5a', {
tag: 'a2-ar', min: 120, sittings: 4,
can: [['Say what is generally true', 'أن تقول ما هو صحيح عمومًا'], ['Talk about what you always, sometimes and never do', 'أن تتحدث عما تفعله دائمًا وأحيانًا وما لا تفعله أبدًا'], ['Explain a natural event', 'أن تشرح ظاهرة طبيعية'], ['Describe the climate of your country', 'أن تصف مناخ بلدك']],
warm: [
  ['a1-iyor', ['tr', 'It’s raining now.', 'تمطر الآن.', 'Şimdi yağmur yağıyor.|Yağmur yağıyor.|Yağmur yağıyor şimdi.']],
  ['a2-hemhem', ['mc', 'Çölde ne bulut ne nem ___.', ['var', 'yok', 'değil'], 0, 'ne … ne with a positive word.', '‏ne … ne مع كلمة مثبتة.']],
  ['a2-gibi-kadar', ['fill', 'Bizim ülkede yaz ateş ___.', 'gibi', 'like', 'ateş gibi: very hot.', '‏ateş gibi: حار جدًا.']]
],
intro: {
  title: 'Sizde hava nasıl olur?', en: 'What’s the weather like in your country?', ar: 'كيف يكون الجو عندكم؟',
  scene: ['A break at the language course. Olga, Omar and Mei compare their countries.', 'استراحة في دورة اللغة. تقارن أولغا وعمر ومي بين بلدانهم.'],
  lines: [
    ['Mei', 'Yine kar yağıyor! Omar, Suriye’de kar yağar mı?', 'It’s snowing again! Omar, does it snow in Syria?', 'تثلج مرة أخرى! عمر، هل تثلج في سوريا؟'],
    ['Omar', 'Bazen yağar ama çok kalmaz.', 'Sometimes it does, but it doesn’t stay long.', 'أحيانًا، لكن الثلج لا يبقى طويلًا.'],
    ['Olga', 'Bizde kış altı ay sürer. Göller donar!', 'In our country winter lasts six months. The lakes freeze!', 'عندنا يستمر الشتاء ستة أشهر. تتجمد البحيرات!'],
    ['Mei', 'İnsanlar ne yapar?', 'What do people do?', 'ماذا يفعل الناس؟'],
    ['Olga', 'Göl üstünde yürürüz, balık tutarız. Kimse evde oturmaz.', 'We walk on the lake, we fish. Nobody sits at home.', 'نمشي على البحيرة ونصطاد السمك. لا أحد يجلس في البيت.'],
    ['Omar', 'Ben o kadar soğukta dışarı çıkmam!', 'I wouldn’t go out in such cold!', 'أنا لا أخرج في مثل هذا البرد!']
  ],
  notice: [
    ['mc', 'Kar yağıyor. / Kar yağar. What is the difference?', [['now / in general', 'الآن / عمومًا'], ['past / future', 'ماضٍ / مستقبل'], ['polite / not polite', 'مهذب / غير مهذب']], 0, '-iyor: look out of the window. -ar: that is how it is there.', '‎-iyor: انظر من النافذة. ‎-ar: هكذا الحال هناك.', { plain: true, pr: '‏Kar yağıyor. / Kar yağar.‎ ما الفرق؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Olga’nın ülkesinde kış ne kadar sürer?', ['Altı ay', 'Altı hafta', 'Bir ay'], 0, '“Bizde kış altı ay sürer.”', '«Bizde kış altı ay sürer.»']
  ]
},
rules: [
  { h: ['Now, or always?', 'الآن أم دائمًا؟'],
    p: [['-iyor is what is going on: now, these days. The aorist, -(I/A)r, is what is true in general: facts, habits, what somebody is like. Su yüz derecede kaynar. Emre hiç kahve içmez.', '‎-iyor لما يجري الآن أو هذه الأيام. أما ‎-(I/A)r فلما هو صحيح عمومًا: الحقائق والعادات والطباع. ‏Su yüz derecede kaynar. Emre hiç kahve içmez.'], ['It is also a small, friendly promise or offer: Yarın seni ararım, I’ll call you tomorrow. Çay içer misin? Would you like tea?', 'وهي أيضًا وعد أو عرض صغير ودّي: ‏Yarın seni ararım‎ سأتصل بك غدًا. ‏Çay içer misin?‎ هل تشرب الشاي؟']],
    pair: [['Çay içiyorum.', 'I’m drinking tea. (now)', 'أشرب الشاي. (الآن)'], ['Çay içerim.', 'I drink tea. (I like it, I do it)', 'أشرب الشاي. (عادتي)']],
    check: [['mc', 'A fact about the world: Güneş doğudan ___.', ['doğar', 'doğuyor', 'doğdu'], 0, 'Always true.', 'صحيح دائمًا.', { pr: 'حقيقة: ‏Güneş doğudan ___.', skill: 'when', no: { 'doğuyor': ['Then you are watching this one sunrise.', 'عندها تشاهد هذا الشروق بالذات.'], 'doğdu': ['That is this morning only.', 'هذه عن صباح اليوم فقط.'] } }]] },
  { h: ['Which ending: -r, -Ar or -Ir?', 'أي لاحقة: ‎-r أم ‎-Ar أم ‎-Ir؟'],
    p: [['1. After a vowel only -r: oku-r, bekle-r. 2. One syllable: -ar / -er: yap-ar, git → gider, iç-er. 3. Longer verbs: -ır / -ir / -ur / -ür: çalış-ır, konuş-ur, öğren-ir.', '1. بعد حركة ‎-r فقط: ‏oku-r, bekle-r.‎ 2. مقطع واحد: ‎-ar / -er: ‏yap-ar, git ← gider, iç-er.‎ 3. الأفعال الأطول: ‎-ır / -ir / -ur / -ür: ‏çalış-ır, konuş-ur, öğren-ir.'], ['Thirteen short verbs belong to group 3. Learn them as a chant: alır, bilir, bulur, durur, gelir, görür, kalır, olur, ölür, sanır, varır, verir, vurur.', 'ثلاثة عشر فعلًا قصيرًا تتبع المجموعة 3. احفظها كأنشودة: ‏alır, bilir, bulur, durur, gelir, görür, kalır, olur, ölür, sanır, varır, verir, vurur.']],
    table: { head: ['Kind', 'Examples'], rows: [['vowel + r', 'okur, bekler, yürür, yer'], ['short: -Ar', 'yapar, içer, gider, bakar'], ['long: -Ir', 'çalışır, konuşur, öğrenir'], ['the thirteen', 'alır, gelir, görür, olur …']] },
    check: [['mc', 'Babam her sabah altıda işe ___.', ['gider', 'gidir', 'giter'], 0, 'One syllable, t → d: gider.', 'مقطع واحد و ‏t ← d: ‏gider.', { skill: 'form', no: { 'gidir': ['git- is not one of the thirteen.', '‏git- ليس من الثلاثة عشر.'], 'giter': ['Remember gidiyor, gidecek.', 'تذكر gidiyor, gidecek.'] } }], ['mc', 'Ablam bize her hafta ___.', ['gelir', 'geler', 'gelr'], 0, 'gelmek is one of the thirteen.', '‏gelmek من الثلاثة عشر.', { skill: 'form', no: { 'geler': ['Short, yes, but an exception.', 'قصير نعم لكنه استثناء.'], 'gelr': ['A vowel is needed between l and r.', 'نحتاج حركة بين l و r.'] } }]] },
  { h: ['Persons', 'الأشخاص'],
    p: [['içerim, içersin, içer, içeriz, içersiniz, içerler. These are the endings of -iyor, so nothing new.', '‏içerim, içersin, içer, içeriz, içersiniz, içerler.‎ هي نفسها لواحق ‎-iyor فلا جديد.']],
    parts: [[[['çalış', 's', 'work', 'عمل'], ['ır', 't', 'in general', 'عمومًا'], ['ım', 'e', 'I', 'أنا']], 'I work (as a habit)', 'أعمل (عادةً)'], [[['bekle', 's', 'wait', 'انتظر'], ['r', 't', 'in general', 'عمومًا'], ['iz', 'e', 'we', 'نحن']], 'we wait, we’ll wait', 'ننتظر']],
    check: [['mc', 'Biz her cuma balık ___.', ['yeriz', 'yeyeriz', 'yiyoruz mu'], 0, 'ye + r + iz.', '‏ye + r + iz.', { skill: 'form', no: { 'yeyeriz': ['After a vowel only r is added.', 'بعد حركة نضيف r فقط.'], 'yiyoruz mu': ['That is a question about now.', 'هذا سؤال عن الآن.'] } }]] },
  { h: ['Doesn’t: -mAz, but -mAm and -mAyIz', 'لا يفعل: ‎-mAz لكن ‎-mAm و ‎-mAyIz'],
    p: [['içmez, he doesn’t drink. The r becomes z: içmezsin, içmez, içmezsiniz, içmezler. Only two are different: ben içmem, biz içmeyiz.', '‏içmez لا يشرب. تصبح r حرف z: ‏içmezsin, içmez, içmezsiniz, içmezler.‎ واثنتان مختلفتان: ‏ben içmem, biz içmeyiz.'], ['Question: İçer mi? İçer misin? İçmez misin?', 'السؤال: ‏İçer mi? İçer misin? İçmez misin?']],
    table: { head: ['Who', '+', '−', '?'], rows: [['ben', 'içerim', 'içmem', 'içer miyim?'], ['sen', 'içersin', 'içmezsin', 'içer misin?'], ['o', 'içer', 'içmez', 'içer mi?'], ['biz', 'içeriz', 'içmeyiz', 'içer miyiz?'], ['siz', 'içersiniz', 'içmezsiniz', 'içer misiniz?'], ['onlar', 'içerler', 'içmezler', 'içerler mi?']] },
    check: [['mc', 'Ben sigara ___.', ['içmem', 'içmezim', 'içmez'], 0, 'ben: -mem, nothing more.', '‏ben: ‎-mem فقط.', { skill: 'neg', no: { 'içmezim': ['Logical, but nobody says it.', 'منطقية لكن لا أحد يقولها.'], 'içmez': ['That is “he, she”.', 'هذه «هو، هي».'] } }]] },
  { h: ['How often?', 'كم مرة؟'],
    p: [['her zaman, always; genellikle, usually; sık sık, often; bazen, sometimes; nadiren, rarely; hiç, asla, never, with a negative verb: Asla yalan söylemem.', '‏her zaman دائمًا؛ ‏genellikle عادةً؛ ‏sık sık كثيرًا؛ ‏bazen أحيانًا؛ ‏nadiren نادرًا؛ ‏hiç, asla أبدًا مع فعل منفي: ‏Asla yalan söylemem.']],
    check: [['mc', 'Akdeniz’de kışın ___ kar yağar, belki on yılda bir.', ['nadiren', 'her zaman', 'asla'], 0, 'Once in ten years: rarely.', 'مرة كل عشر سنوات: نادرًا.', { skill: 'often', no: { 'her zaman': ['Look at the end: once in ten years.', 'انظر إلى النهاية: مرة كل عشر سنوات.'], 'asla': ['asla needs yağmaz.', '‏asla تحتاج yağmaz.'] } }]] }
],
graded: [
  { h: ['1. Facts and habits', '1. حقائق وعادات'], ex: [['Su yüz derecede kaynar.', 'Water boils at a hundred degrees.', 'يغلي الماء عند مئة درجة.'], ['Annem her sabah kahve içer.', 'My mother drinks coffee every morning.', 'تشرب أمي القهوة كل صباح.'], ['Kuşlar kışın güneye gider.', 'Birds go south in winter.', 'تذهب الطيور جنوبًا في الشتاء.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Ben et yemem.', 'I don’t eat meat.', 'أنا لا آكل اللحم.'], ['Çölde yağmur çok az yağar, bazen hiç yağmaz.', 'It rains very little in the desert, sometimes not at all.', 'تمطر في الصحراء قليلًا جدًا وأحيانًا لا تمطر أبدًا.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Deprem neden olur?', 'Why do earthquakes happen?', 'لماذا تحدث الزلازل؟'], ['Sabahları kaçta kalkarsın?', 'What time do you get up in the mornings?', 'متى تستيقظ صباحًا؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Hafta sonları ne yaparsın?', 'What do you do at weekends?', 'ماذا تفعل في عطلة نهاية الأسبوع؟'], ['— Genellikle geç kalkarım, sonra yürürüm.', 'I usually get up late, then I go for a walk.', 'أستيقظ متأخرًا عادةً ثم أمشي.'], ['— Spor yapmaz mısın?', 'Don’t you do any sport?', 'ألا تمارس الرياضة؟'], ['— Bazen yüzerim ama asla koşmam!', 'Sometimes I swim, but I never run!', 'أسبح أحيانًا لكنني لا أركض أبدًا!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Bizim şehirde yazlar kurak geçer, dört ay hiç yağmur yağmaz.', 'In our city the summers are dry; for four months there’s no rain at all.', 'الصيف في مدينتنا جاف ولا تمطر أربعة أشهر أبدًا.'], ['Önce yıldırımı görürüz, sonra sesini duyarız.', 'First we see the lightning, then we hear its sound.', 'نرى البرق أولًا ثم نسمع صوته.']] }
],
coreNote: ['For each event ask: what is it, and where does it happen?', 'مع كل ظاهرة اسأل: ما هي؟ وأين تحدث؟'],
core: [
  { h: ['Nature', 'الطبيعة'], w: [['doğa', [['doğada', 'in nature', 'في الطبيعة']], [['doğa olayı', 'a natural event', 'ظاهرة طبيعية']]], ['iklim', [['iklimi', 'its climate', 'مناخه']], [['sıcak bir iklim', 'a hot climate', 'مناخ حار']]], ['güneş', [['güneşte', 'in the sun', 'تحت الشمس']], [['güneş doğar', 'the sun rises', 'تشرق الشمس']]], ['dünya', [['dünyada', 'in the world', 'في العالم']], [['dünya döner', 'the earth turns', 'تدور الأرض']]], ['deprem', [['depremde', 'in an earthquake', 'في الزلزال']], [['deprem olur', 'an earthquake happens', 'يحدث زلزال']]], ['sel', [['selden sonra', 'after the flood', 'بعد السيل']], [['sel basar', 'a flood comes', 'يجتاح السيل']]], ['gökkuşağı', [['gökkuşağını', 'the rainbow (object)', 'قوس قزح (مفعول)']], [['gökkuşağı çıktı', 'a rainbow came out', 'ظهر قوس قزح']]]] },
  { h: ['What it does', 'ما يحدث'], w: [['donmak', [['donar', 'it freezes', 'يتجمد']], [['göl donar', 'the lake freezes', 'تتجمد البحيرة']]], ['kaynamak', [['kaynar', 'it boils', 'يغلي']], [['su kaynar', 'water boils', 'يغلي الماء']]], ['batmak', [['batar', 'it sets, sinks', 'يغرب، يغرق']], [['güneş batar', 'the sun sets', 'تغرب الشمس']]], ['kurak', [['kurak değil', 'not dry', 'غير جاف']], [['kurak bir yaz', 'a dry summer', 'صيف جاف']]]] }
],
extra: [['her zaman', 'always', 'دائمًا'], ['genellikle', 'usually', 'عادةً'], ['sık sık', 'often', 'كثيرًا'], ['bazen', 'sometimes', 'أحيانًا'], ['nadiren', 'rarely', 'نادرًا'], ['asla', 'never', 'أبدًا'], ['doğu, batı', 'east, west', 'الشرق، الغرب'], ['yaz, kış', 'summer, winter', 'الصيف، الشتاء']],
sets: [
  { h: ['Sky and land', 'السماء والأرض'], from: 'doğa', to: 'tropik yağmur', tip: ['Say where each one happens: Çölde kum fırtınası olur.', 'قل أين يحدث كل منها: ‏Çölde kum fırtınası olur.'] },
  { h: ['Dangers and science', 'أخطار وعلم'], from: 'deprem', to: 'ihtimal', opt: true, tip: ['For the third sitting. Useful in the news; learn deprem, sel and çığ first.', 'للجلسة الثالثة. مفيدة في الأخبار؛ تعلّم deprem و sel و çığ أولًا.'] },
  { h: ['What things do', 'ما تفعله الأشياء'], from: 'batmak', to: 'yapışmak', tip: ['For the second sitting. Say each one as a fact: Su donar.', 'للجلسة الثانية. قل كل فعل كحقيقة: ‏Su donar.'] }
],
guided: [
  ['match', [['yapmak', 'yapar'], ['almak', 'alır'], ['okumak', 'okur'], ['çalışmak', 'çalışır'], ['görmek', 'görür']], 'Match the verb with “he does it in general”.', 'صل الفعل بصيغة «يفعله عمومًا».'],
  ['mc', 'Bak, şimdi kar ___!', ['yağıyor', 'yağar', 'yağmaz'], 0, 'Look, now: -iyor.', 'انظر، الآن: ‎-iyor.', { skill: 'when', hint: ['Bak, şimdi: now or in general?', '‏Bak, şimdi: الآن أم عمومًا؟'], no: { 'yağar': ['That is what usually happens here.', 'هذا ما يحدث عادةً هنا.'], 'yağmaz': ['But you can see it!', 'لكنك تراه!'] } }],
  ['mc', 'Dedem her sabah gazete ___.', ['okur', 'okuyar', 'okuyor mu'], 0, 'oku + r.', '‏oku + r.', { skill: 'form', hint: ['The verb ends in a vowel: only one letter more.', 'ينتهي الفعل بحركة: حرف واحد إضافي فقط.'], see: ['Ablam çok kitap okur.', 'My sister reads a lot.', 'أختي تقرأ كثيرًا.'], no: { 'okuyar': ['No y and no extra vowel.', 'بلا y وبلا حركة إضافية.'], 'okuyor mu': ['That is a question about now.', 'هذا سؤال عن الآن.'] } }],
  ['fill', 'Kedim balığı çok sev___.', 'er', '-r, -Ar or -Ir?', 'One syllable, not one of the thirteen: sever.', 'مقطع واحد وليس من الثلاثة عشر: ‏sever.', { stem: 'sev', skill: 'form', hint: ['One syllable. Is it one of the thirteen?', 'مقطع واحد. هل هو من الثلاثة عشر؟'] }],
  ['mc', 'Biz akşamları kahve ___.', ['içmeyiz', 'içmeziz', 'içmem'], 0, 'biz: -meyiz.', '‏biz: ‎-meyiz.', { skill: 'neg', hint: ['ben and biz are the special ones.', '‏ben و biz هما الخاصتان.'], no: { 'içmeziz': ['Logical, but the real form has y.', 'منطقية لكن الصيغة الحقيقية فيها y.'], 'içmem': ['That is ben.', 'هذه ben.'] } }],
  ['order', 'Kışın göller donar.', 'Lakes freeze in winter.', 'تتجمد البحيرات في الشتاء.', { hint: ['When, what, verb.', 'متى، ماذا، ثم الفعل.'] }],
  ['mc', 'Çok dürüst biri, ___ yalan söylemez.', ['asla', 'her zaman', 'bazen'], 0, 'never + negative verb.', '‏asla + فعل منفي.', { skill: 'often', hint: ['Which word goes with a negative verb?', 'أي كلمة تأتي مع فعل منفي؟'], no: { 'her zaman': ['“Always doesn’t” is not how Turkish says never.', 'التركية لا تعبر عن «أبدًا» هكذا.'], 'bazen': ['Then he is not so honest.', 'عندها ليس صادقًا جدًا.'] } }],
  ['fill', 'Sen genellikle kaçta kalkar___?', 'sın', 'ending, sen', 'kalkar-sın.', 'kalkar-sın.', { stem: 'kalkar', skill: 'form', hint: ['The same ending as in kalkıyorsun, with the vowel of kalkar.', 'نفس لاحقة kalkıyorsun مع حركة kalkar.'] }]
],
practice: [
  ['fill', 'Güneş batıdan bat___.', 'ar', '-r, -Ar or -Ir?', 'One syllable: batar.', 'مقطع واحد: ‏batar.', { stem: 'bat', skill: 'form' }],
  ['fill', 'Annem çok güzel yemek yap___.', 'ar', '-r, -Ar or -Ir?', 'yapar.', '‏yapar.', { stem: 'yap', skill: 'form' }],
  ['fill', 'Kardeşim her şeyi bil___!', 'ir', '-r, -Ar or -Ir?', 'One of the thirteen: bilir.', 'من الثلاثة عشر: ‏bilir.', { stem: 'bil', skill: 'form' }],
  ['do', 'Say it as a habit (ben)', 'قلها كعادة', 'Şimdi çay içiyorum.', 'Her sabah çay içerim.|Çay içerim.|Ben çay içerim.|Ben her sabah çay içerim.', 'iç + er + im.', 'iç + er + im.', { skill: 'when' }],
  ['do', 'Say the opposite', 'قل العكس', 'Ben erken kalkarım.', 'Ben erken kalkmam.|Erken kalkmam.', 'kalk-mam.', 'kalk-mam.', { skill: 'neg' }],
  ['do', 'Say the opposite', 'قل العكس', 'Burada kar yağar.', 'Burada kar yağmaz.', 'yağ-maz.', 'yağ-maz.', { skill: 'neg' }],
  ['tr', 'Water freezes at zero degrees.', 'يتجمد الماء عند درجة الصفر.', 'Su sıfır derecede donar.', { skill: 'form' }],
  ['tr', 'I never drink coffee.', 'لا أشرب القهوة أبدًا.', 'Asla kahve içmem.|Hiç kahve içmem.|Ben asla kahve içmem.|Ben hiç kahve içmem.|Hiçbir zaman kahve içmem.', { skill: 'often' }],
  ['tr', 'What do you do at weekends? (sen)', 'ماذا تفعل في عطلة نهاية الأسبوع؟', 'Hafta sonları ne yaparsın?|Hafta sonu ne yaparsın?|Sen hafta sonları ne yaparsın?', { skill: 'when' }],
  ['fix', 'Ben hiç yalan söylemezim.', 'Ben hiç yalan söylemem.|Hiç yalan söylemem.', 'ben: -mem.', '‏ben: ‎-mem.', { skill: 'neg' }],
  ['fix', 'O her gün bize geler.', 'O her gün bize gelir.', 'gelmek is one of the thirteen.', '‏gelmek من الثلاثة عشر.', { skill: 'form' }],
  ['build', 'biz / yaz (-ın) / köy / git-', 'Biz yazın köye gideriz.|Yazın köye gideriz.', 'Say what you do every summer.', 'قل ماذا تفعلون كل صيف.', { skill: 'form' }]
],
dictation: [['Su yüz derecede kaynar.', 'Water boils at a hundred degrees.', 'يغلي الماء عند مئة درجة.'], ['Ben et yemem.', 'I don’t eat meat.', 'أنا لا آكل اللحم.'], ['Hafta sonları genellikle geç kalkarız.', 'We usually get up late at weekends.', 'نستيقظ متأخرين عادةً في عطلة نهاية الأسبوع.']],
readMore: [
  ['mc', 'Why is it cold in the desert at night?', [['No clouds keep the warmth', 'لا غيوم تحفظ الدفء'], ['The sand is wet', 'الرمل رطب'], ['It always rains', 'تمطر دائمًا']], 0, '“Bulut, yorgan gibi dünyayı sıcak tutar.” The desert has none.', '«Bulut, yorgan gibi dünyayı sıcak tutar.» والصحراء بلا غيوم.', { plain: true, pr: 'لماذا يكون الليل باردًا في الصحراء؟', ask: ['Detail', 'تفصيل'] }],
  ['mc', 'Who is this text written for?', [['curious children', 'أطفال فضوليون'], ['engineers', 'مهندسون'], ['tourists', 'سياح']], 0, 'Short questions, simple answers, pictures from daily life. And the title says so.', 'أسئلة قصيرة وأجوبة بسيطة وصور من الحياة اليومية. والعنوان يقول ذلك.', { plain: true, pr: 'لمن كُتب هذا النص؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Explain two of the four events in two sentences each.', 'أغلق النص واشرح ظاهرتين من الأربع بجملتين لكل منهما.'], model: 'Yağmurdan sonra havada damlacıklar kalır. Güneş ışığı onların içinden geçer ve gökkuşağı çıkar. Işık sesten daha hızlıdır. Bu yüzden önce yıldırımı görürüz, sonra sesini duyarız.' },
mission: { title: ['My country in four seasons', 'بلدي في أربعة فصول'], task: ['A Turkish friend asks: “Sizde hava nasıl olur?” Describe the year in your country aloud, then write it.', 'يسألك صديق تركي: ‏“Sizde hava nasıl olur?”‎ صف السنة في بلدك بصوت عالٍ ثم اكتبها.'],
  steps: [['Summer and winter: what the weather does', 'الصيف والشتاء: كيف يكون الجو'], ['What people usually do', 'ماذا يفعل الناس عادةً'], ['Something that rarely happens', 'شيء نادر الحدوث'], ['Something you never do in that season', 'شيء لا تفعله أبدًا في ذلك الفصل'], ['Your favourite season, and why', 'فصلك المفضل ولماذا']],
  model: 'Ben Ürdünlüyüm. Bizde yazlar kurak ve sıcak geçer, hiç yağmur yağmaz. İnsanlar akşamları balkonda oturur, karpuz yer. Kışın bazen yağmur yağar, kar nadiren yağar. Kar yağar ve bütün okullar kapanır! Ben yazın öğlen asla dışarı çıkmam. En sevdiğim mevsim ilkbahar çünkü dağlar yemyeşil olur.' },
aloud: ['Kışın göller donar.', 'Ben et yemem.', 'Hafta sonları ne yaparsın?', 'Yarın seni ararım.'],
auto: { min: 40, need: [['any', 1, 'genellikle|bazen|nadiren|her zaman|sık sık|asla|hiç', 'how often', 'كم مرة'], ['end', 1, 'mam|mem|maz|mez|mayız|meyiz', 'one negative', 'نفي واحد']] },
slips: [
  { who: 'ar', bad: 'Şimdi ders çalışırım. (now)', good: 'Şimdi ders çalışıyorum.', why: ['Arabic uses one form for both; Turkish has two.', 'المضارع في العربية واحد، وفي التركية صيغتان.'] },
  { who: 'en', bad: 'Her gün işe gidiyorum. (never the aorist)', good: 'Her gün işe giderim. / gidiyorum.', why: ['Both are correct for a habit. For a fact about the world only the aorist sounds right.', 'كلاهما صحيح للعادة، أما الحقائق العامة فصيغتها ‎-(I/A)r.'] },
  { who: 'all', bad: 'geler, aler, vurar', good: 'gelir, alır, vurur', why: ['Three of the thirteen.', 'ثلاثة من الثلاثة عشر.'] },
  { who: 'all', bad: 'içmezim, içmeziz', good: 'içmem, içmeyiz', why: ['ben and biz have their own form.', '‏ben و biz لهما صيغة خاصة.'] }
],
test: [
  ['mc', 'Ali bu konuyu çok iyi ___.', ['bilir', 'biler', 'bilr'], 0, 'One of the thirteen.', 'من الثلاثة عشر.', { skill: 'form' }],
  ['mc', 'Öğretmen her derste yeni kelimeler ___.', ['öğretir', 'öğreter', 'öğretr'], 0, 'Three syllables: -ir.', 'ثلاثة مقاطع: ‎-ir.', { skill: 'form' }],
  ['mc', 'Sus, bebek ___!', ['uyuyor', 'uyur', 'uyumaz'], 0, 'Right now.', 'الآن.', { skill: 'when', no: { 'uyur': ['Then: “the baby sleeps, in general”.', 'عندها: «الطفل ينام عمومًا».'] } }],
  ['fill', 'Dünya güneşin etrafında dön___.', 'er', '-r, -Ar or -Ir?', 'One syllable: döner.', 'مقطع واحد: ‏döner.', { stem: 'dön', skill: 'form' }],
  ['fill', 'Kutup ayıları sıcak yerlerde yaşa___.', 'maz', 'negative', 'yaşa-maz.', 'yaşa-maz.', { stem: 'yaşa', skill: 'neg' }],
  ['do', 'Ask a friend about the habit', 'اسأل صديقك عن العادة', 'Evet, sabahları kahve içerim.', 'Sabahları kahve içer misin?|Sen sabahları kahve içer misin?', 'içer misin?', 'içer misin?', { skill: 'when' }],
  ['tr', 'The sun sets in the west.', 'تغرب الشمس في الغرب.', 'Güneş batıda batar.|Güneş batıdan batar.', { skill: 'form' }],
  ['tr', 'We don’t eat pork.', 'نحن لا نأكل لحم الخنزير.', 'Domuz eti yemeyiz.|Biz domuz eti yemeyiz.', { skill: 'neg' }],
  ['fix', 'Kışın burada her zaman kar yağır.', 'Kışın burada her zaman kar yağar.', 'yağ- is not one of the thirteen.', '‏yağ- ليس من الثلاثة عشر.', { skill: 'form' }],
  ['fix', 'Asla geç kalırım.', 'Asla geç kalmam.|Ben asla geç kalmam.', 'asla needs a negative verb.', '‏asla تحتاج فعلًا منفيًا.', { skill: 'often' }]
],
recall: [['Water boils at a hundred degrees.', 'يغلي الماء عند مئة درجة.', 'Su yüz derecede kaynar.'], ['I don’t eat meat.', 'أنا لا آكل اللحم.', 'Ben et yemem.'], ['What do you do at weekends? (sen)', 'ماذا تفعل في عطلة نهاية الأسبوع؟', 'Hafta sonları ne yaparsın?'], ['He never lies.', 'لا يكذب أبدًا.', 'Asla yalan söylemez.'], ['I’ll call you tomorrow. (a friendly promise)', 'سأتصل بك غدًا. (وعد ودّي)', 'Yarın seni ararım.'], ['Does it snow there?', 'هل تثلج هناك؟', 'Orada kar yağar mı?'], ['usually, rarely', 'عادةً، نادرًا', 'genellikle, nadiren']],
skills: { when: ['now or always', 'الآن أم دائمًا'], form: ['-r, -Ar, -Ir', '‎-r, -Ar, -Ir'], neg: ['doesn’t', 'النفي'], often: ['how often', 'كم مرة'] }
});
