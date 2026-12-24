/* C1 · 9B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-9b', {
tag: 'c1-mecaz', min: 95, sittings: 4,
can: [['Tell real from figurative meaning', 'أن تميّز المعنى الحقيقي من المجازي'], ['Use everyday figures: kalbini kırmak', 'أن تستخدم مجازات يومية: ‏kalbini kırmak'], ['Understand jokes with double meaning', 'أن تفهم نكات المعنى المزدوج'], ['Discuss the limits of humour', 'أن تناقش حدود الفكاهة']],
warm: [
  ['c1-ikileme', ['fill', 'Aşağı ___ on kişi geldi.', 'yukarı', 'roughly', 'aşağı yukarı.', '‏aşağı yukarı: تقريبًا.']],
  ['c1-cift-ettirgen', ['tr', 'I had my hair cut.', 'قصصت شعري عند الحلاق.', 'Saçımı kestirdim.|Saçlarımı kestirdim.']],
  ['c1-iver', ['mc', 'Şu kapıyı ___.', ['açıver', 'açadur', 'açakal'], 0, 'A light request.', 'طلب خفيف.', { no: { 'açadur': ['That is “go on opening”.', 'هذه «واصل الفتح».'], 'açakal': ['No such verb.', 'لا يوجد فعل كهذا.'] } }]]
],
intro: {
  title: 'Kulak misafiri', en: 'The guest of the ear', ar: 'ضيف الأذن',
  scene: ['Tomás comes home from work in a panic. His boss has said three strange sentences.', 'يعود توماس من العمل مذعورًا. فقد قال له مديره ثلاث جمل غريبة.'],
  lines: [
    ['Tomás', 'Müdür bana “Gözüm üstünde” dedi! Göz! Üstümde!', 'My boss said to me, “My eye is on you!” An eye! On me!', 'قال لي المدير «عيني عليك»! عين! عليّ!'],
    ['Defne', 'Sakin ol. “Seni takip ediyorum” demek. Mecaz o.', 'Calm down. It means “I’m watching what you do”. It’s a figure of speech.', 'اهدأ. تعني «أنا أراقبك». إنها مجاز.'],
    ['Tomás', 'Sonra “Kalbimi kırdın” dedi. Ben ona dokunmadım bile!', 'Then he said, “You’ve broken my heart.” I didn’t even touch him!', 'ثم قال «كسرت قلبي». أنا لم ألمسه حتى!'],
    ['Defne', 'Ne söyledin ki?', 'What did you say, then?', 'وماذا قلت له؟'],
    ['Tomás', '“Kahveniz çok ağır” dedim.', 'I said, “Your coffee is very heavy.”', 'قلت «قهوتكم ثقيلة جدًا».'],
    ['Defne', 'Sert, Tomás! Kahve sert olur. Ağır olan söz.', 'Strong, Tomás! Coffee is “hard”. It’s words that are “heavy”.', 'قوية يا توماس! القهوة «قاسية». أما الثقيل فهو الكلام.']
  ],
  notice: [
    ['mc', '“Kalbimi kırdın” means …', [['you’ve hurt my feelings', 'جرحت مشاعري'], ['I need a doctor', 'أحتاج إلى طبيب'], ['you’ve dropped something', 'أسقطت شيئًا']], 0, 'Nothing is really broken.', 'لا شيء كُسر حقًا.', { plain: true, pr: '\u200e“Kalbimi kırdın”\u200e تعني …', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Kahve ağır değil, nasıl olur?', ['Sert', 'Kırık', 'Uzun'], 0, '“Kahve sert olur.”', '«Kahve sert olur.» توصف بـ sert.']
  ]
},
rules: [
  { h: ['Three meanings of one word', 'ثلاثة معانٍ لكلمة واحدة'],
    p: [['Real: Gözüm ağrıyor. Extended, by likeness: iğnenin gözü, the eye of a needle. Figurative, the body is gone: göze batmak, to stand out unpleasantly.', 'حقيقي: ‏Gözüm ağrıyor. موسّع بالشبه: ‏iğnenin gözü ثقب الإبرة. مجازي وقد غاب الجسد: ‏göze batmak يلفت النظر بشكل مزعج.']],
    check: [['mc', 'Where is “ayak” in its real meaning?', ['Ayağım üşüdü.', 'Masanın ayağı kısa.', 'Köprünün ayakları sağlam.'], 0, 'A real foot.', 'قدم حقيقية.', { pr: 'أين وردت \u200e“ayak”\u200e بمعناها الحقيقي؟', skill: 'three', no: { 'Masanın ayağı kısa.': ['Extended: a table has no toes.', 'موسّع: لا أصابع للطاولة.'], 'Köprünün ayakları sağlam.': ['Extended, by likeness.', 'موسّع بالشبه.'] } }]] },
  { h: ['Feelings: warm, cold, heavy, broken', 'مشاعر: دافئ، بارد، ثقيل، مكسور'],
    p: [['sıcak bir karşılama (warm), soğuk davranmak (cold), ağır konuşmak (to say hard things), kalbini kırmak (to hurt), ince bir şaka (subtle).', '‏sıcak bir karşılama (دافئ)، ‏soğuk davranmak (ببرود)، ‏ağır konuşmak (كلام قاسٍ)، ‏kalbini kırmak (يجرح)، ‏ince bir şaka (لطيفة دقيقة).']],
    pair: [['Çorba soğuk.', 'The soup is cold. (real)', 'الحساء بارد. (حقيقي)'], ['Bana soğuk davrandı.', 'He was cold to me. (figurative)', 'عاملني ببرود. (مجازي)']],
    check: [['mc', 'Tartışmada çok ___ sözler söyledi, sonra pişman oldu.', ['ağır', 'uzun', 'yüksek'], 0, 'Hard words are “heavy”.', 'الكلام القاسي «ثقيل».', { skill: 'use', no: { 'uzun': ['Long words don’t hurt.', 'الكلام الطويل لا يجرح.'], 'yüksek': ['A voice can be yüksek.', 'الصوت يكون yüksek.'] } }]] },
  { h: ['Terms: perde, açı, kök', 'مصطلحات: ‏perde, açı, kök'],
    p: [['In a special field a word gets one exact meaning: perde (act of a play), kök (root in maths), kuyruk (a queue). That is no figure of speech.', 'في مجال خاص تأخذ الكلمة معنى واحدًا دقيقًا: ‏perde (فصل مسرحي)، ‏kök (جذر رياضي)، ‏kuyruk (طابور). وهذا ليس مجازًا.']],
    check: [['mc', 'Where is “kök” a term?', ['Dokuzun karekökü üçtür.', 'Ağacın kökü kurumuş.', 'Kötülüğün kökü korkudur.'], 0, 'In mathematics.', 'في الرياضيات.', { pr: 'أين \u200e“kök”\u200e مصطلح؟', skill: 'three', no: { 'Ağacın kökü kurumuş.': ['A real root.', 'جذر حقيقي.'], 'Kötülüğün kökü korkudur.': ['Figurative.', 'مجازي.'] } }]] },
  { h: ['How the joke works', 'كيف تعمل النكتة'],
    p: [['Take the figure literally: “Zam geliyor.” — “Kapıyı açayım mı?” (zam: a price rise.) The listener hears both meanings at once, and laughs.', 'خذ المجاز حرفيًا: ‏“Zam geliyor.” — “Kapıyı açayım mı?”‎ (zam: ارتفاع الأسعار). يسمع المستمع المعنيين معًا فيضحك.']],
    check: [['mc', '“Kulak misafiri oldum.” The literal, funny answer: …', ['Çay ikram ettiler mi?', 'Ne konuşuyorlardı?', 'Ayıp etmişsin.'], 0, 'He takes “guest” literally.', 'يأخذ كلمة «ضيف» حرفيًا.', { pr: '\u200e“Kulak misafiri oldum.”\u200e الرد الحرفي المضحك: …', skill: 'joke', no: { 'Ne konuşuyorlardı?': ['A normal answer, no joke.', 'رد عادي لا نكتة.'], 'Ayıp etmişsin.': ['He understood the figure.', 'لقد فهم المجاز.'] } }]] },
  { h: ['Up or down?', 'إلى الأعلى أم إلى الأسفل؟'],
    p: [['Hiciv points at the powerful: that is its job. A joke about somebody weaker (a stammer, an accent, an illness) hurts. Ask: Kim gülüyor, kime gülünüyor?', '‏Hiciv تستهدف الأقوياء وهذه وظيفتها. أما النكتة عن الأضعف (تأتأة، لهجة، مرض) فتجرح. اسأل: ‏Kim gülüyor, kime gülünüyor?']],
    check: [['mc', 'Which joke is on the safe side?', ['Kendi hatamla dalga geçmek', 'Birinin kekemeliğini taklit etmek', 'Yeni gelen birinin şivesine gülmek'], 0, 'You laugh at yourself.', 'تضحك من نفسك.', { pr: 'أي نكتة في الجانب الآمن؟', skill: 'joke', no: { 'Birinin kekemeliğini taklit etmek': ['He can’t choose it.', 'لم يختر ذلك.'], 'Yeni gelen birinin şivesine gülmek': ['You are new somewhere too!', 'أنت أيضًا جديد في مكان ما!'] } }]] }
],
graded: [
  { h: ['1. Real', '1. حقيقي'], ex: [['Bu çanta çok ağır.', 'This bag is very heavy.', 'هذه الحقيبة ثقيلة جدًا.'], ['Bardağı kırdım.', 'I broke the glass.', 'كسرت الكوب.']] },
  { h: ['2. Figurative', '2. مجازي'], ex: [['Ağır konuştun.', 'You spoke very harshly.', 'كان كلامك قاسيًا.'], ['Kalbimi kırdın.', 'You’ve hurt my feelings.', 'جرحت مشاعري.'], ['Bizi sıcak karşıladılar.', 'They gave us a warm welcome.', 'استقبلونا بحرارة.']] },
  { h: ['3. Phrases with parts of the body', '3. عبارات بأعضاء الجسم'], ex: [['Kulak misafiri oldum.', 'I overheard it.', 'سمعت مصادفة.'], ['Gözüm üstünde.', 'I’ve got my eye on you.', 'عيني عليك.'], ['Bu işte onun parmağı var.', 'He has a hand in this.', 'له يد في هذا الأمر.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Başımın etini yedin!', 'You’ve been nagging me to death! (literally: eaten the flesh of my head)', 'أكلت رأسي!'], ['— Aç kalmıştım.', 'I was hungry.', 'كنت جائعًا.'], ['— Çok komik. Şimdi ağzını aç da bir şey söyle!', 'Very funny. Now open your mouth and say something!', 'مضحك جدًا. والآن افتح فمك وقل شيئًا!'], ['— Ağzım dolu.', 'My mouth is full.', 'فمي ممتلئ.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Bir mecazı gerçek anlamıyla çizen karikatürist, bize yıllardır söylediğimiz bir cümleyi ilk kez gösterir.', 'A cartoonist who draws a figure of speech literally shows us for the first time a sentence we have been saying for years.', 'رسام الكاريكاتير الذي يرسم المجاز حرفيًا يرينا للمرة الأولى جملة نقولها منذ سنوات.'], ['Güçlüyü hedef alan hiciv bir aynadır; zayıfı hedef alan şaka ise yalnızca bir taştır.', 'Satire that targets the powerful is a mirror; a joke that targets the weak is only a stone.', 'الهجاء الذي يستهدف القوي مرآة، أما النكتة التي تستهدف الضعيف فمجرد حجر.']] }
],
coreNote: ['Learn the verbs in the last group first; you’ll meet them every day.', 'تعلّم أفعال المجموعة الأخيرة أولًا، فستقابلها كل يوم.'],
core: [
  { h: ['Kinds of humour', 'أنواع الفكاهة'], w: [['karikatür', [['karikatürist', 'cartoonist', 'رسام كاريكاتير']], [['karikatür çizmek', 'to draw a cartoon', 'رسم كاريكاتير']]], ['hiciv', [['hicvi', 'his satire', 'هجاؤه']], [['keskin bir hiciv', 'a sharp satire', 'هجاء لاذع']]], ['mübalağa', [['mübalağa etme', 'don’t exaggerate', 'لا تبالغ']], [['mübalağa etmek', 'to exaggerate', 'يبالغ']]]] },
  { h: ['Useful words', 'كلمات مفيدة'], w: [['teferruat', [['teferruatlı', 'detailed', 'مفصّل']], [['teferruata girmek', 'to go into detail', 'الدخول في التفاصيل']]], ['muhalif', [['muhalifler', 'opponents', 'معارضون']], [['muhalif bir gazete', 'an opposition newspaper', 'صحيفة معارضة']]], ['kelepir', [['kelepir bir ev', 'a real bargain of a flat', 'بيت لُقطة']], [['Bu fiyata kelepir!', 'At this price it’s a steal!', 'بهذا السعر لُقطة!']]], ['istatistik', [['istatistikler', 'statistics', 'إحصائيات']], [['resmî istatistikler', 'official statistics', 'إحصائيات رسمية']]]] },
  { h: ['Phrases that hurt or stand out', 'عبارات تجرح أو تلفت النظر'], w: [['hedef almak', [['bizi hedef aldı', 'he targeted us', 'استهدفنا']], [['güçlüyü hedef almak', 'to target the powerful', 'استهداف القوي']]], ['göze batmak', [['göze batıyor', 'it sticks out', 'يلفت النظر بشكل مزعج']], [['göze batan bir renk', 'a glaring colour', 'لون صارخ']]], ['içerlemek', [['içerledi', 'she felt hurt', 'استاءت']], [['bir söze içerlemek', 'to take offence at a remark', 'الاستياء من كلمة']]], ['gündem oluşturmak', [['gündem oluşturdu', 'it became the talk of the day', 'صار حديث الساعة']], [['karikatürüyle gündem oluşturmak', 'to become the talk of the day with a cartoon', 'أن يصير كاريكاتيره حديث الساعة']]]] }
],
extra: [['mecaz', 'figure of speech', 'مجاز'], ['gerçek anlam', 'literal meaning', 'المعنى الحقيقي'], ['deyim', 'idiom', 'تعبير اصطلاحي'], ['kulak misafiri olmak', 'to overhear', 'يسمع مصادفة'], ['zam', 'price rise', 'زيادة في السعر'], ['sınır', 'limit, border', 'حد'], ['dalga geçmek', 'to make fun of', 'يسخر من'], ['kekeme', 'stammering, a stammerer', 'متأتئ']],
guided: [
  ['match', [['kalbini kırmak', 'to hurt somebody · يجرح مشاعره'], ['ağır konuşmak', 'to speak harshly · يقسو في الكلام'], ['kulak misafiri olmak', 'to overhear · يسمع مصادفة'], ['göze batmak', 'to stand out unpleasantly · يلفت النظر بشكل مزعج'], ['parmağı olmak', 'to have a hand in it · له يد في الأمر']], 'Match the figure with its meaning.', 'صل المجاز بمعناه.'],
  ['mc', 'Hangisinde “sıcak” mecaz anlamda?', ['Sıcak bir gülümsemesi var.', 'Çorba sıcak.', 'Bugün hava sıcak.'], 0, 'A smile has no temperature.', 'الابتسامة لا حرارة لها.', { skill: 'three', hint: ['Which one can’t you measure?', 'أيها لا يمكن قياسه؟'], see: ['Bizi sıcak karşıladılar.', 'They gave us a warm welcome.', 'استقبلونا بحرارة.'], no: { 'Çorba sıcak.': ['Real heat.', 'حرارة حقيقية.'], 'Bugün hava sıcak.': ['Real heat.', 'حرارة حقيقية.'] } }],
  ['fill', 'Komşumuz bize çok ___ davrandı, hiç gülmedi.', 'soğuk', 'cold', 'soğuk davranmak.', '‏soğuk davranmak: يعامل ببرود.', { skill: 'use', hint: ['The opposite of sıcak.', 'عكس sıcak.'] }],
  ['order', 'Seni üzmek istemedim, ağır konuştum.', 'I didn’t want to upset you; I spoke harshly.', 'لم أرد أن أحزنك، كان كلامي قاسيًا.', { hint: ['Start with the intention.', 'ابدأ بالنية.'] }],
  ['mc', '“Şişenin ağzı dar.” Burada “ağız” nasıl bir anlamda?', ['yan anlam', 'gerçek anlam', 'mecaz anlam'], 0, 'By likeness: an opening.', 'بالشبه: فتحة.', { skill: 'three', hint: ['A bottle has no teeth, but it looks like a mouth.', 'لا أسنان للزجاجة لكنها تشبه الفم.'], no: { 'gerçek anlam': ['Only people and animals have a real one.', 'الحقيقي للإنسان والحيوان فقط.'], 'mecaz anlam': ['You can still see the likeness.', 'ما زال الشبه مرئيًا.'] } }],
  ['fill', 'Arkadaşının ___ kırdın, özür dile.', 'kalbini', 'his heart', 'kalb-i-n-i kırmak.', '‏kalb-i-n-i: قلبه، مفعول.', { skill: 'use', hint: ['kalp, with “his” and the object ending', '‏kalp مع «ـه» ولاحقة المفعول'] }],
  ['mc', '“Fiyatlar uçtu!” Şakacı bir cevap: …', ['Pencereyi kapatsaydın!', 'Evet, çok pahalı.', 'Maaşım yetmiyor.'], 0, 'He takes “flew” literally.', 'يأخذ «طارت» حرفيًا.', { skill: 'joke', hint: ['What would you do if a bird were in the room?', 'ماذا تفعل لو كان في الغرفة طائر؟'], no: { 'Evet, çok pahalı.': ['True, but serious.', 'صحيح لكنه جاد.'], 'Maaşım yetmiyor.': ['True, but serious.', 'صحيح لكنه جاد.'] } }],
  ['mc', 'Bir şakana arkadaşın üzüldü. En iyi cevap: …', ['Özür dilerim, seni kırmak istemedim.', 'Şaka yaptım, abartma!', 'Sen de şaka kaldırmıyorsun!'], 0, 'You listen to the hurt.', 'تصغي إلى الجرح.', { skill: 'joke', hint: ['Is it about the joke or about your friend?', 'هل الأمر عن النكتة أم عن صديقك؟'], no: { 'Şaka yaptım, abartma!': ['Now he’s hurt twice.', 'الآن جُرح مرتين.'], 'Sen de şaka kaldırmıyorsun!': ['Now it’s his fault?', 'صار الذنب ذنبه؟'] } }]
],
practice: [
  ['do', 'Say it with a figure: kalp', 'قلها بمجاز: ‏kalp', 'Beni üzdün.', 'Kalbimi kırdın.|Benim kalbimi kırdın.', 'kalbimi kırmak.', '‏kalbimi kırdın: كسرت قلبي.', { skill: 'use' }],
  ['do', 'Say it literally, without the figure', 'قلها دون مجاز', 'Gözüm üstünde. (takip et-, sen)', 'Seni takip ediyorum.|Ben seni takip ediyorum.', 'It means “I’m watching you”.', 'تعني «أراقبك».', { skill: 'use' }],
  ['mc', 'Hangisinde “ince” gerçek anlamda?', ['İnce bir kitap aldım.', 'Çok ince bir insan.', 'İnce bir espri yaptı.'], 0, 'A thin book.', 'كتاب رقيق.', { skill: 'three' }],
  ['mc', '“Futbol maçının ikinci yarısında üç gol atıldı.” “gol” nedir?', ['terim', 'mecaz', 'yan anlam'], 0, 'A term of football.', 'مصطلح كروي.', { skill: 'three' }],
  ['fill', 'Yan masadakilerin sözlerine kulak ___ oldum.', 'misafiri', 'overheard', 'kulak misafiri olmak.', '‏kulak misafiri olmak: يسمع مصادفة.', { skill: 'use' }],
  ['tr', 'He was cold to me.', 'عاملني ببرود.', 'Bana soğuk davrandı.|O bana soğuk davrandı.', { skill: 'use' }],
  ['tr', 'They gave us a warm welcome. (karşılamak)', 'استقبلونا بحرارة.', 'Bizi sıcak karşıladılar.|Bizi sıcak bir şekilde karşıladılar.', { skill: 'use' }],
  ['tr', 'I didn’t want to hurt you. (kırmak, sen)', 'لم أرد أن أجرحك.', 'Seni kırmak istemedim.|Seni kırmak istememiştim.', { skill: 'use' }],
  ['fix', 'Bu kahve çok ağır. (strong)', 'Bu kahve çok sert.|Bu kahve çok koyu.', 'Coffee is sert.', 'القهوة القوية sert.', { skill: 'use' }],
  ['fix', 'Bana buz davrandı.', 'Bana soğuk davrandı.|Bana buz gibi davrandı.', 'The figure is soğuk or buz gibi.', 'المجاز soğuk أو buz gibi.', { skill: 'use' }],
  ['build', 'müdür / biz / gülümseme / sıcak / karşıla- (-(y)lA, geçmiş)', 'Müdür bizi sıcak bir gülümsemeyle karşıladı.', 'Describe a friendly welcome.', 'صف استقبالًا وديًا.', { skill: 'use' }]
],
dictation: [['Kalbimi kırdın.', 'You’ve hurt my feelings.', 'جرحت مشاعري.'], ['Yanlışlıkla kulak misafiri oldum.', 'I overheard it by accident.', 'سمعت ذلك مصادفة.'], ['Bizi sıcak karşıladılar.', 'They gave us a warm welcome.', 'استقبلونا بحرارة.']],
readMore: [
  ['mc', 'What did the mother’s letter teach Leman?', [['A joke can hit somebody you didn’t aim at', 'قد تصيب النكتة من لم تقصده'], ['Waiters like cartoons', 'النُدُل يحبون الكاريكاتير'], ['Letters are dangerous', 'الرسائل خطيرة']], 0, '“O çocuğa çizdiğimi fark etmemiştim.”', '«… fark etmemiştim.» لم أنتبه إلى ذلك الطفل.', { plain: true, pr: 'ماذا علّمت رسالة الأم ليمان؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Why was the empty frame her best joke?', [['The readers filled it themselves', 'ملأه القراء بأنفسهم'], ['It was cheap', 'كان رخيصًا'], ['She had forgotten to draw', 'نسيت أن ترسم']], 0, 'Two thousand letters came.', 'وصلت ألفا رسالة.', { plain: true, pr: 'لماذا كان الإطار الفارغ أفضل نكاتها؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Who is Leman, how do the kinds of humour differ, what was her mistake, what was her last cartoon?', 'أغلق النص. مَن هي ليمان، وكيف تختلف أنواع الفكاهة، وما خطؤها، وما آخر كاريكاتير لها؟'], model: 'Leman Oral kırk yıldır karikatür çiziyor. Ona göre mizah türlerinin farkı mesafededir. En çok, mecazları gerçek anlamıyla çizerek güldürüyor. Yıllar önce kekeme bir garson çizmiş ve bir çocuğun kalbini kırmış; o günden beri zayıfı hedef almıyor. Derginin matbaası kapanınca boş bir çerçeve çizdi ve iki bin mektup aldı.' },
mission: { title: ['The robot in our house', 'الروبوت في بيتنا'], task: ['A robot takes every idiom literally. Choose three Turkish figures and write a short scene. Read it aloud to somebody: do they laugh?', 'روبوت يأخذ كل تعبير حرفيًا. اختر ثلاثة مجازات تركية واكتب مشهدًا قصيرًا. اقرأه بصوت عالٍ على أحد: هل يضحك؟'],
  steps: [['Who says what', 'مَن يقول ماذا'], ['What the robot does', 'ماذا يفعل الروبوت'], ['The second, stranger one', 'الثاني الأغرب'], ['The third touches the heart', 'الثالث يلمس القلب'], ['A last sentence without explanation', 'جملة أخيرة دون شرح']],
  model: 'Robotumuzun adı Pati. Babam işten gelip “Ayaklarıma kara sular indi” deyince Pati paspas getirdi. Ablam telefonda “Çenem düştü” dedi; Pati bütün akşam yerde çene aradı, bir düğme buldu. Ertesi gün annem bana kızdı, ben de ona ağır konuştum. Kapıyı çarpıp odama gittim. On dakika sonra Pati geldi, elinde mutfak tartısı vardı. “Söylediğin sözleri tartmak istiyorum” dedi. “Annen hâlâ taşıyor.” Tartıya baktım, sıfırı gösteriyordu. Sonra mutfağa gittim. Annemin omuzları gerçekten yorgundu. Pati tartıyı dolaba koydu ve notuna şunu yazdı: “Söz: Alırken hafif, taşırken ağır.”' },
aloud: ['Kalbimi kırdın.', 'Kulak misafiri oldum.', 'Seni kırmak istemedim.', 'Bana soğuk davrandı.'],
auto: { min: 65, need: [['any', 1, 'ağır|soğuk|sıcak|ince|kalbimi|kalbini|kalp|göz|gözüm|kulak|ayaklarıma|başımın|çenem', 'a figurative word', 'كلمة مجازية']] },
slips: [
  { who: 'ar', bad: 'Kahve ağır (= qahwa thaqīla)', good: 'Kahve sert / koyu', why: ['Figures don’t always travel: learn them as Turkish has them.', 'المجاز لا يسافر دائمًا: تعلّمه كما هو في التركية.'] },
  { who: 'en', bad: 'Bacağımı çekiyorsun. (you’re pulling my leg)', good: 'Benimle dalga geçiyorsun.', why: ['Never translate an idiom word by word.', 'لا تترجم التعبير كلمة كلمة.'] },
  { who: 'all', bad: 'kalbimi kırıldı', good: 'kalbimi kırdı / kalbim kırıldı', why: ['Either he broke it, or it broke.', 'إما كسره وإما انكسر.'] },
  { who: 'all', bad: 'Ağır bir kahvaltı etti. (= sad)', good: 'Ağır bir kahvaltı etti. (= a lot of food)', why: ['Each figure has its own partner words.', 'لكل مجاز كلماته الخاصة.'] }
],
test: [
  ['mc', 'Hangisinde “kırmak” mecaz anlamda?', ['Bu sözlerle beni kırdın.', 'Cevizi taşla kırdı.', 'Bardağı kim kırdı?'], 0, 'Words don’t break bones.', 'الكلام لا يكسر عظمًا.', { skill: 'three' }],
  ['mc', '“Dağın eteğinde bir köy var.” “etek” nasıl bir anlamda?', ['yan anlam', 'gerçek anlam', 'terim'], 0, 'By likeness: the lower edge.', 'بالشبه: الطرف الأسفل.', { skill: 'three' }],
  ['mc', '“Bu işte senin parmağın var.” It means …', [['you have a hand in it', 'لك يد في الأمر'], ['you’ve lost a finger', 'فقدت إصبعًا'], ['you point well', 'تشير جيدًا']], 0, 'You are involved.', 'أنت متورط.', { plain: true, pr: '\u200e“Bu işte senin parmağın var.”\u200e تعني …', skill: 'use' }],
  ['mc', '“Ekmek aslanın ağzında.” Şakacı bir çocuk ne sorar?', ['Aslan bize de verir mi?', 'Neden iş bulmak zor?', 'Kaç para kazanıyorsun?'], 0, 'He takes the lion literally.', 'يأخذ الأسد حرفيًا.', { skill: 'joke' }],
  ['fill', 'Özür dilerim, seni kır___ istemedim.', 'mak', 'infinitive', 'kır-mak.', 'kır-mak.', { stem: 'kır', skill: 'use' }],
  ['fill', 'O sarı kravat biraz göze ___.', 'batıyor', 'stands out', 'göze batmak.', '‏göze batmak: يلفت النظر بشكل مزعج.', { skill: 'use' }],
  ['do', 'Say it with a figure: soğuk', 'قلها بمجاز: ‏soğuk', 'Bana hiç ilgi göstermedi.', 'Bana soğuk davrandı.|Bana çok soğuk davrandı.', 'soğuk davranmak.', '‏soğuk davranmak: يعامل ببرود.', { skill: 'use' }],
  ['tr', 'I overheard it by accident.', 'سمعت ذلك مصادفة.', 'Yanlışlıkla kulak misafiri oldum.|Kazara kulak misafiri oldum.|Tesadüfen kulak misafiri oldum.', { skill: 'use' }],
  ['tr', 'His words were very hard. (söz, ağır)', 'كان كلامه قاسيًا جدًا.', 'Sözleri çok ağırdı.|Onun sözleri çok ağırdı.', { skill: 'use' }],
  ['fix', 'Bizi ılık karşıladılar. (a warm welcome)', 'Bizi sıcak karşıladılar.', 'The figure is sıcak.', 'المجاز هو sıcak.', { skill: 'use' }]
],
recall: [['You’ve hurt my feelings. (sen)', 'جرحت مشاعري.', 'Kalbimi kırdın.'], ['He was cold to me.', 'عاملني ببرود.', 'Bana soğuk davrandı.'], ['I overheard it by accident.', 'سمعت ذلك مصادفة.', 'Yanlışlıkla kulak misafiri oldum.'], ['I didn’t want to hurt you.', 'لم أرد أن أجرحك.', 'Seni kırmak istemedim.'], ['They gave us a warm welcome.', 'استقبلونا بحرارة.', 'Bizi sıcak karşıladılar.'], ['to go into detail', 'الدخول في التفاصيل', 'teferruata girmek'], ['At this price it’s a steal!', 'بهذا السعر لُقطة!', 'Bu fiyata kelepir!']],
skills: { three: ['real, extended, figurative, term', 'حقيقي، موسّع، مجازي، مصطلح'], use: ['everyday figures', 'مجازات يومية'], joke: ['how jokes work', 'كيف تعمل النكت'] }
});
