/* C1 · 8C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-8c', {
tag: 'c1-cift-ettirgen', min: 85, sittings: 3,
can: [['Understand değiştirtti, yıkattırdı', 'أن تفهم ‏değiştirtti, yıkattırdı'], ['Alternate -t and -DIr', 'أن تناوب بين ‎-t و ‎-DIr'], ['Know when one causative is enough', 'أن تعرف متى تكفي سببية واحدة'], ['Show guilt without naming it', 'أن تُظهر الذنب دون تسميته']],
warm: [
  ['c1-istiril', ['fill', 'Küsler barıştır___dı.', 'ıl', 'passive', 'barıştır-ıl-dı.', 'barıştır-ıl-dı.', { stem: 'barıştır' }]],
  ['b2-ettirgen', ['mc', 'Arabayı ___ yıkattım.', ['oğluma', 'oğlumu', 'oğlumdan'], 0, 'The doer takes -(y)A.', 'مَن يعمل يأخذ ‎-(y)A.', { no: { 'oğlumu': ['You had the car washed, not your son.', 'غسلت السيارة لا ابنك.'], 'oğlumdan': ['That is “from my son”.', 'هذه «من ابني».'] } }]],
  ['c1-tirildi', ['tr', 'We were kept waiting for two hours.', 'جُعلنا ننتظر ساعتين.', 'İki saat bekletildik.|Biz iki saat bekletildik.']]
],
intro: {
  title: 'Anneannem ve ordusu', en: 'My grandmother and her army', ar: 'جدتي وجيشها',
  scene: ['Defne’s grandmother has never touched a tap in her life, but every tap in the house is new.', 'جدة دفنه لم تلمس صنبورًا في حياتها، ومع ذلك فكل صنابير البيت جديدة.'],
  lines: [
    ['Yusuf', 'Bu musluğu kim değiştirdi?', 'Who changed this tap?', 'مَن غيّر هذا الصنبور؟'],
    ['Defne', 'Anneannem değiştirtti. Babama söyledi, babam da komşunun oğluna.', 'My grandmother had it changed. She told my father, and my father told the neighbour’s son.', 'جدتي أمرت بتغييره. قالت لأبي، وأبي قال لابن الجار.'],
    ['Yusuf', 'Peki perdeleri?', 'And the curtains?', 'والستائر؟'],
    ['Defne', 'Onları da teyzeme yıkattırdı.', 'She got them washed too, through my aunt.', 'أمرت بغسلها أيضًا عن طريق خالتي.'],
    ['Anneanne', 'Yusufçuğum, şu ampule bakar mısın? Sonra bir çay koyarsın.', 'Yusuf dear, would you look at that bulb? Then you can pour some tea.', 'يوسف يا عزيزي، هل تنظر إلى ذلك المصباح؟ ثم تصب الشاي.'],
    ['Defne', 'Hoş geldin orduya!', 'Welcome to the army!', 'أهلًا بك في الجيش!']
  ],
  notice: [
    ['mc', '“Anneannem değiştirtti.” Who had the tool in his hand?', [['the neighbour’s son', 'ابن الجار'], ['the grandmother', 'الجدة'], ['the father', 'الأب']], 0, 'She → the father → the son.', 'هي ← الأب ← الابن.', { plain: true, pr: '\u200e“Anneannem değiştirtti.”\u200e مَن كان يمسك الأداة؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Yusuf’a şimdi ne yaptırılacak?', ['Ampul değiştirmek ve çay koymak', 'Perde yıkamak', 'Araba sürmek'], 0, 'He has joined the army.', 'لقد انضم إلى الجيش.']
  ]
},
rules: [
  { h: ['One more person in the chain', 'شخص آخر في السلسلة'],
    p: [['Arabayı yıkadı: he did it. Arabayı yıkattı: he had it done. Arabayı yıkattırdı: he had somebody see to it that it was done.', '‏Arabayı yıkadı: غسلها. ‏Arabayı yıkattı: كلّف من يغسلها. ‏Arabayı yıkattırdı: كلّف من يكلّف بغسلها.']],
    parts: [[[['değiş', 's', 'change', 'يتغير'], ['tir', 'n', '1st', 'الأولى'], ['t', 'n', '2nd', 'الثانية'], ['ti', 't', 'past', 'ماضٍ']], 'she got it changed', 'أمرت بتغييره']],
    check: [['mc', 'Where is the chain longest?', ['Mektubu yazdırttı.', 'Mektubu yazdırdı.', 'Mektubu yazdı.'], 0, 'yaz-dır-t-tı: two endings.', '‏yaz-dır-t-tı: لاحقتان.', { pr: 'أين السلسلة أطول؟', skill: 'chain', no: { 'Mektubu yazdırdı.': ['One ending: one person between.', 'لاحقة واحدة: شخص واحد بينهما.'], 'Mektubu yazdı.': ['He wrote it himself.', 'كتبها بنفسه.'] } }]] },
  { h: ['They take turns: -DIr, then -t; -t, then -DIr', 'بالتناوب: ‏‎-DIr ثم ‎-t، و ‎-t ثم ‎-DIr'],
    p: [['değiş-tir-t-, çalış-tır-t-, kes-tir-t-; but yıka-t-tır-, söyle-t-tir-. Never -dirdir-.', '‏değiş-tir-t-, çalış-tır-t-, kes-tir-t-؛ لكن yıka-t-tır-, söyle-t-tir-. ولا ‎-dirdir- أبدًا.']],
    check: [['mc', 'Kapıyı marangoza ___.', ['yaptırttı', 'yaptırdırdı', 'yaptıttı'], 0, 'After -tır comes -t.', 'بعد ‎-tır تأتي ‎-t.', { skill: 'form', no: { 'yaptırdırdı': ['Never the same ending twice.', 'لا تتكرر اللاحقة نفسها.'], 'yaptıttı': ['yapmak takes -tır first.', '‏yapmak تأخذ ‎-tır أولًا.'] } }]] },
  { h: ['Often only stronger', 'غالبًا للتقوية فقط'],
    p: [['Kedilere süt içirtti: in daily speech the second ending often just strengthens the order. If you are not sure, use one: içirdi is always right.', '‏Kedilere süt içirtti:‎ في الكلام اليومي كثيرًا ما تقوي اللاحقة الثانية الأمر فقط. وإن لم تكن متأكدًا فاستخدم واحدة: ‏içirdi صحيحة دائمًا.']],
    check: [['mc', 'You want to say “I had my hair cut”. Best: …', ['Saçımı kestirdim.', 'Saçımı kestim.', 'Saçımı kestirdirdim.'], 0, 'One causative is enough.', 'سببية واحدة تكفي.', { pr: 'تريد أن تقول «قصصت شعري عند الحلاق». الأفضل: …', skill: 'chain', no: { 'Saçımı kestim.': ['With scissors, yourself!', 'بالمقص وبيدك!'], 'Saçımı kestirdirdim.': ['No such form: -tir-t-.', 'لا توجد صيغة كهذه: ‎-tir-t-.'] } }]] },
  { h: ['Making somebody talk: söylettirdi', 'جعله يتكلم: ‏söylettirdi'],
    p: [['A few verbs are common in novels and news: söylettirmek (to get somebody to say), öldürtmek (to have killed), bastırtmak (to have printed).', 'أفعال قليلة شائعة في الروايات والأخبار: ‏söylettirmek (حمله على القول)، ‏öldürtmek (أمر بقتله)، ‏bastırtmak (أمر بطباعته).']],
    check: [['mc', 'Avukat sorularıyla ona gerçeği ___.', ['söylettirdi', 'söyletitti', 'söylendi'], 0, 'söyle-t-tir-di.', '‏söyle-t-tir-di: حمله على القول.', { skill: 'form', no: { 'söyletitti': ['After -t comes -tir.', 'بعد ‎-t تأتي ‎-tir.'], 'söylendi': ['That is “he grumbled”.', 'هذه «تذمّر».'] } }]] },
  { h: ['Show, don’t tell', 'أظهِر ولا تقُل'],
    p: [['A story does not say “she felt guilty”. It shows a hand, an object, a detour: Ördeği sildi, dolaba koydu, sonra yine çıkardı.', 'القصة لا تقول «شعرت بالذنب». بل تُظهر يدًا أو شيئًا أو طريقًا ملتفًا: ‏Ördeği sildi, dolaba koydu, sonra yine çıkardı.']],
    check: [['mc', 'Which sentence shows the guilt?', ['Vazonun yerine her sabah taze çiçek koyuyordu.', 'Kendini çok suçlu hissediyordu.', 'Suçluluk kötü bir duygudur.'], 0, 'An action, no label.', 'فعل دون تسمية.', { pr: 'أي جملة تُظهر الذنب؟', skill: 'chain', no: { 'Kendini çok suçlu hissediyordu.': ['That says it instead of showing it.', 'هذه تقوله ولا تُظهره.'], 'Suçluluk kötü bir duygudur.': ['That is a lesson, not a story.', 'هذه موعظة لا قصة.'] } }]] }
],
graded: [
  { h: ['1. One person between', '1. شخص واحد بينهما'], ex: [['Arabayı yıkattı.', 'He had the car washed.', 'كلّف من يغسل السيارة.'], ['Saçımı kestirdim.', 'I had my hair cut.', 'قصصت شعري عند الحلاق.']] },
  { h: ['2. A longer chain', '2. سلسلة أطول'], ex: [['Müdür, müfettişlere okulu boyattırdığını anlattı.', 'The head told the inspectors that he had had the school painted.', 'أخبر المدير المفتشين أنه أمر بدهن المدرسة.'], ['Babam kapının kilidini değiştirtti.', 'My father got the lock changed.', 'أمر أبي بتغيير القفل.']] },
  { h: ['3. Getting people to do things', '3. حمل الناس على الفعل'], ex: [['Ona gerçeği söylettirdiler.', 'They got him to tell the truth.', 'حملوه على قول الحقيقة.'], ['Kimseye zorla yemek yedirtmem.', 'I don’t make anybody eat against their will.', 'لا أُجبر أحدًا على الأكل.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Ödevini kendin mi yaptın?', 'Did you do your homework yourself?', 'هل كتبت واجبك بنفسك؟'], ['— Yaptırttım.', 'I got it done.', 'كلّفت من يكتبه.'], ['— Kime?', 'By whom?', 'مَن؟'], ['— Ablama. O da babama yaptırmış. Babam da yanlış yapmış!', 'My sister. She got my father to do it. And he did it wrong!', 'أختي. وهي كلّفت أبي. وأبي أخطأ فيه!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Suçu başkasına yıkan insan, vicdanını kimseye taşıttıramaz; o yük sonunda kendi sırtına döner.', 'Whoever puts the blame on another can’t get anybody to carry his conscience; in the end that load comes back to his own shoulders.', 'من يلقي الذنب على غيره لا يستطيع أن يحمّل أحدًا ضميره؛ فذلك الحمل يعود في النهاية إلى ظهره.'], ['Bahçedeki bütün işleri başkasına yaptırtan genç, bir gün kimse söylemeden küreği eline aldı.', 'The young man who had always got others to do all the work in the garden one day took up the spade without being told.', 'الشاب الذي كان يحمّل غيره كل أعمال الحديقة أخذ المجرفة ذات يوم دون أن يقول له أحد.']] }
],
coreNote: ['A short, dark list. sera, hibe and poster you can use; the rest is for reading.', 'قائمة قصيرة وقاتمة. ‏sera و hibe و poster للاستخدام، والباقي للقراءة.'],
core: [
  { h: ['Useful', 'مفيدة'], w: [['sera', [['serada', 'in the greenhouse', 'في البيت الزجاجي']], [['serada domates yetiştirmek', 'to grow tomatoes in a greenhouse', 'زراعة الطماطم في بيت زجاجي']]], ['hibe', [['hibe edildi', 'it was donated', 'تُبرّع به']], [['okula kitap hibe etmek', 'to donate books to the school', 'التبرع بالكتب للمدرسة']]], ['poster', [['posteri', 'its poster', 'ملصقه']], [['duvara poster asmak', 'to put a poster on the wall', 'تعليق ملصق على الجدار']]], ['minyatür', [['minyatürler', 'miniatures', 'منمنمات']], [['Osmanlı minyatürü', 'an Ottoman miniature', 'منمنمة عثمانية']]]] },
  { h: ['For reading', 'للقراءة'], w: [['müebbet', [['müebbet hapis', 'life imprisonment', 'السجن المؤبد']], [['müebbet hapis cezası', 'a life sentence', 'عقوبة السجن المؤبد']]], ['moloz', [['molozlar', 'rubble', 'أنقاض']], [['molozları kaldırmak', 'to clear away the rubble', 'إزالة الأنقاض']]], ['palmiye', [['palmiyeler', 'palm trees', 'أشجار نخيل']], [['palmiyeli bir sahil', 'a beach with palm trees', 'شاطئ عليه نخيل']]]] }
],
extra: [['vicdan', 'conscience', 'ضمير'], ['cezaevi', 'prison', 'سجن'], ['gardiyan', 'prison guard', 'حارس السجن'], ['affetmek', 'to forgive', 'يسامح'], ['pişmanlık', 'remorse', 'ندم'], ['suçu birinin üstüne atmak', 'to put the blame on somebody', 'إلقاء الذنب على أحد'], ['itiraf etmek', 'to confess', 'يعترف'], ['bakım', 'care, maintenance', 'عناية، صيانة']],
guided: [
  ['match', [['yaptı', 'he did it · فعله'], ['yaptırdı', 'he had it done · كلّف به'], ['yaptırttı', 'he got it done through others · كلّف من يكلّف به'], ['yaptırıldı', 'it was had done · كُلّف به أحد'], ['yapıldı', 'it was done · فُعل']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['mc', 'Dedem radyoyu bir ustaya ___.', ['onarttırdı', 'onardırdı', 'onartıttı'], 0, 'onar-t-tır-dı: after -t comes -tır.', '‏onar-t-tır-dı: بعد ‎-t تأتي ‎-tır.', { skill: 'form', hint: ['onar-t- is the first step.', '‏onar-t- هي الخطوة الأولى.'], see: ['Babam kapının kilidini değiştirtti.', 'My father got the lock changed.', 'أمر أبي بتغيير القفل.'], no: { 'onardırdı': ['onarmak takes -t first.', '‏onarmak تأخذ ‎-t أولًا.'], 'onartıttı': ['After -t: -tır.', 'بعد ‎-t: ‏‎-tır.'] } }],
  ['fill', 'Kilidi çilingire açtır___tı.', 't', 'second causative', 'açtır-t-tı.', 'açtır-t-tı.', { skill: 'form', hint: ['After the long ending comes the short one.', 'بعد اللاحقة الطويلة تأتي القصيرة.'] }],
  ['fill', 'Halıları komşulara yıkat___dı.', 'tır', 'second causative', 'yıkat-tır-dı.', 'yıkat-tır-dı.', { stem: 'yıkat', skill: 'form', hint: ['After -t the longer one comes.', 'بعد ‎-t تأتي الأطول.'] }],
  ['order', 'Yaşlı adam torununa mektubu tekrar okuttu.', 'The old man had his grandson read the letter again.', 'جعل الرجل العجوز حفيده يقرأ الرسالة ثانية.', { hint: ['Who reads takes -(y)A.', 'مَن يقرأ يأخذ ‎-(y)A.'] }],
  ['mc', '“Evi boyadım.” / “Evi boyattım.” Who has paint on his hands?', [['the first speaker', 'المتكلم الأول'], ['the second speaker', 'المتكلم الثاني'], ['both', 'كلاهما']], 0, 'boyattım: somebody else worked.', '‏boyattım: عمل شخص آخر.', { plain: true, pr: '\u200e“Evi boyadım.” / “Evi boyattım.”\u200e مَن على يديه الدهان؟', skill: 'chain', hint: ['Look for the -t.', 'ابحث عن ‎-t.'], no: { 'the second speaker': ['He had it done.', 'هو كلّف غيره.'], 'both': ['Only one of them worked.', 'واحد منهما فقط عمل.'] } }],
  ['mc', 'Günlük konuşmada en doğal olan: “Dişimi ___.”', ['çektirdim', 'çektirttim', 'çektim'], 0, 'One causative is enough.', 'سببية واحدة تكفي.', { skill: 'chain', hint: ['The dentist did it, and nobody else is in between.', 'فعلها الطبيب ولا أحد بينهما.'], no: { 'çektirttim': ['Possible, but longer than needed.', 'ممكنة لكنها أطول من اللازم.'], 'çektim': ['You pulled it out yourself?!', 'خلعته بنفسك؟!'] } }],
  ['mc', 'Bir hikâyede utancı “gösteren” cümle: …', ['Gözlerini ayakkabılarından kaldırmadı.', 'Çok utandı.', 'Utanmak insana özgüdür.'], 0, 'We see it, and understand.', 'نراه فنفهم.', { skill: 'chain', hint: ['What would a camera see?', 'ماذا ترى الكاميرا؟'], no: { 'Çok utandı.': ['That says it.', 'هذه تقوله.'], 'Utanmak insana özgüdür.': ['A general remark.', 'ملاحظة عامة.'] } }]
],
practice: [
  ['do', 'Add one more step to the chain', 'أضف خطوة إلى السلسلة', 'Kapıyı değiştirdi.', 'Kapıyı değiştirtti.', 'değiş-tir-t-ti.', '‏değiş-tir-t-ti.', { skill: 'form' }],
  ['do', 'Add one more step to the chain', 'أضف خطوة إلى السلسلة', 'Camları yıkattı.', 'Camları yıkattırdı.', 'yıka-t-tır-dı.', '‏yıka-t-tır-dı.', { skill: 'form' }],
  ['do', 'Make it shorter: one causative', 'اختصر: سببية واحدة', 'Ona iki sayfa okutturdum.', 'Ona iki sayfa okuttum.', 'oku-t-tu-m.', '‏oku-t-tu-m.', { skill: 'chain' }],
  ['fill', 'Beni gereksiz yere koştur___tun!', 't', 'second causative', 'koştur-t-tun.', 'koştur-t-tun.', { skill: 'form' }],
  ['fill', 'Pastayı pastacı___ yaptırttı.', 'ya', 'the doer', 'pastacı-ya.', 'pastacı-ya.', { stem: 'pastacı', skill: 'chain' }],
  ['tr', 'I had my hair cut.', 'قصصت شعري عند الحلاق.', 'Saçımı kestirdim.|Saçlarımı kestirdim.|Saçımı kestirttim.', { skill: 'chain' }],
  ['tr', 'My father got the lock changed. (kilit)', 'أمر أبي بتغيير القفل.', 'Babam kilidi değiştirtti.|Babam kilidi değiştirdi.', { skill: 'form' }],
  ['tr', 'They got him to tell the truth.', 'حملوه على قول الحقيقة.', 'Ona gerçeği söylettirdiler.|Ona gerçeği söylettiler.', { skill: 'form' }],
  ['fix', 'Çocuğa ilacı içirdirdi.', 'Çocuğa ilacı içirtti.|Çocuğa ilacı içirdi.', 'After -ir comes -t.', 'بعد ‎-ir تأتي ‎-t.', { skill: 'form' }],
  ['fix', 'Dişimi çektim. (the dentist did it)', 'Dişimi çektirdim.|Dişimi çektirttim.', 'çek-tir-di-m.', '‏çek-tir-di-m: عند الطبيب.', { skill: 'chain' }],
  ['build', 'patron / şoför / araba / parlat- (geçmiş, çift ettirgen)', 'Patron şoföre arabayı parlattırdı.|Patron arabayı şoföre parlattırdı.', 'Two people stand between the boss and the car.', 'بين المدير والسيارة شخصان.', { skill: 'form' }]
],
dictation: [['Babam kilidi değiştirtti.', 'My father got the lock changed.', 'أمر أبي بتغيير القفل.'], ['Saçımı kestirdim.', 'I had my hair cut.', 'قصصت شعري عند الحلاق.'], ['Ona gerçeği söylettirdiler.', 'They got him to tell the truth.', 'حملوه على قول الحقيقة.']],
readMore: [
  ['mc', 'What does Onur do for Zeki?', [['He writes the letter Zeki can’t write', 'يكتب الرسالة التي لا يستطيع زكي كتابتها'], ['He digs a tunnel', 'يحفر نفقًا'], ['He sells the roses', 'يبيع الورود']], 0, 'Eleven words.', 'إحدى عشرة كلمة.', { plain: true, pr: 'ماذا يفعل أونور من أجل زكي؟', ask: ['A detail', 'تفصيل'] }],
  ['mc', '“Kapattırtmış; ama kendisi boyamış.” What does this strange sentence say?', [['In the end he does it with his own hand', 'في النهاية يفعلها بيده'], ['He has a servant', 'لديه خادم'], ['The writer has made a mistake', 'أخطأ الكاتب']], 0, 'After years of orders: his own hand.', 'بعد سنوات من الأوامر: يده هو.', { plain: true, pr: '\u200e“Kapattırtmış; ama kendisi boyamış.”\u200e ماذا تقول هذه الجملة الغريبة؟', ask: ['Style and meaning', 'الأسلوب والمعنى'] }]
],
summary: { task: ['Close the text. Who are Zeki and Onur, what changes in the greenhouse, what about the letter, and where are they today?', 'أغلق النص. مَن هما زكي وأونور، وماذا يتغير في البيت الزجاجي، وماذا عن الرسالة، وأين هما اليوم؟'], model: 'Zeki uzun yıllar cezaevinde kaldıktan sonra boş bir seraya gönderildi. Yanına, her işi başkasına yaptırtmak isteyen genç Onur verildi. Onur, Zeki’ye bakarak çalışmayı öğrendi. Zeki’nin yazamadığı mektubu o yazdı, ama cevap gelmedi. Bugün Onur çiçekçide çalışıyor; serada yetişen güller ise her cuma hastaneye isimsiz gönderiliyor.' },
mission: { title: ['The small thing', 'الشيء الصغير'], task: ['Tell the story of something small that lay on somebody’s conscience: a book not returned, a lie about a vase. Don’t use the word “guilty”. Aloud first, then in writing.', 'احكِ قصة شيء صغير أثقل ضمير أحدهم: كتاب لم يُعَد أو كذبة عن مزهرية. لا تستخدم كلمة «مذنب». بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['The object', 'الشيء'], ['What was done', 'ماذا حدث'], ['Three small actions that give it away', 'ثلاثة أفعال صغيرة تكشف الأمر'], ['Something he had others do: -DIr / -t', 'شيء كلّف به غيره: ‎-DIr / -t'], ['The end, without a moral', 'النهاية دون موعظة']],
  model: 'Kitabın içinde kütüphanenin mühürü vardı; son tarih dokuz yıl öncesini gösteriyordu. Onu rafta en arkaya koymuştu. Misafir gelince o rafın önüne bir saksı çekiyordu. İki kez kapağını tamir ettirdi, bir kez sayfalarını ütületti. Taşınırken herkese kutuları taşıttı, o kitabı kendi eliyle taşıdı. Sonunda bir sabah kütüphanenin kapısında durdu. Kapalıydı; tabelada “Okul oldu” yazıyordu. İçeri girdi. Bir çocuk, “Amca, hikâye okur musun?” dedi. Mühürlü sayfayı açtı. Şimdi her salı oraya gidiyor. Kitap hâlâ onda, ama artık geç kalmış değil.' },
aloud: ['Saçımı kestirdim.', 'Babam kilidi değiştirtti.', 'Bunu kime yaptırdın?', 'Ona gerçeği söylettirdiler.'],
auto: { min: 65, need: [['in', 2, 'ttı|tti|ttu|ttü|tırd|tird|turd|türd|dırd|dird|durd|dürd', 'causative verbs', 'أفعال سببية']] },
slips: [
  { who: 'ar', bad: 'Saçımı kestim. (at the barber’s)', good: 'Saçımı kestirdim.', why: ['Arabic “qaṣaṣtu shaʿrī” hides the barber; Turkish shows him: -tir.', '«قصصت شعري» تخفي الحلاق، والتركية تُظهره: ‎-tir.'] },
  { who: 'en', bad: 'Yaptım onu yapmak. (I made him do it)', good: 'Ona yaptırdım.', why: ['“Make somebody do” is one word.', '«جعله يفعل» كلمة واحدة.'] },
  { who: 'all', bad: 'yaptırdırdı', good: 'yaptırttı', why: ['The endings take turns.', 'اللاحقتان تتناوبان.'] },
  { who: 'all', bad: 'her cümlede -tIrt-', good: 'yaptırdı, kestirdi', why: ['One is nearly always enough.', 'واحدة تكفي غالبًا.'] }
],
test: [
  ['mc', 'Belediye bütün kaldırımları ___.', ['değiştirtti', 'değiştirdirdi', 'değiştittirdi'], 0, 'değiş-tir-t-ti.', '‏değiş-tir-t-ti: أمرت بتغييرها.', { skill: 'form' }],
  ['mc', '“-t” ekinden sonra hangi ettirgen eki gelir?', ['-DIr', '-t', '-Il'], 0, 'yıka-t-tır-.', '‏yıka-t-tır-: بالتناوب.', { skill: 'form' }],
  ['mc', '“Kitabı yazdırdı.” Who held the pen?', [['somebody else', 'شخص آخر'], ['he himself', 'هو نفسه'], ['nobody', 'لا أحد']], 0, 'yaz-dır: he had it written.', '‏yaz-dır: كلّف من يكتبه.', { plain: true, pr: '\u200e“Kitabı yazdırdı.”\u200e مَن أمسك القلم؟', skill: 'chain' }],
  ['mc', 'Hangisinde bir kişi eksik? “Terzi elbiseyi dikti.” → “Annem elbiseyi ___.”', ['terziye diktirdi', 'terzi diktirdi', 'terziyi dikti'], 0, 'The doer takes -(y)A.', 'مَن يعمل يأخذ ‎-(y)A.', { skill: 'chain' }],
  ['fill', 'Bütün gün beni güldür___tü.', 't', 'second causative', 'güldür-t-tü.', 'güldür-t-tü.', { skill: 'form' }],
  ['fill', 'Şarkıyı üç kez söylet___di.', 'tir', 'second causative', 'söylet-tir-di.', 'söylet-tir-di.', { stem: 'söylet', skill: 'form' }],
  ['do', 'Add one more step to the chain', 'أضف خطوة إلى السلسلة', 'Ağacı kestirdi.', 'Ağacı kestirtti.', 'kes-tir-t-ti.', '‏kes-tir-t-ti.', { skill: 'form' }],
  ['tr', 'Who did you have do this? (sen, bunu)', 'مَن كلّفت بهذا؟', 'Bunu kime yaptırdın?|Bunu kime yaptırttın?', { skill: 'chain' }],
  ['tr', 'He had the car washed.', 'كلّف من يغسل السيارة.', 'Arabayı yıkattı.|Arabayı yıkattırdı.|Arabasını yıkattı.', { skill: 'chain' }],
  ['fix', 'Tabloyu ressama çizdirdirdi.', 'Tabloyu ressama çizdirtti.|Tabloyu ressama çizdirdi.', 'After -dir comes -t.', 'بعد ‎-dir تأتي ‎-t.', { skill: 'form' }]
],
recall: [['I had my hair cut.', 'قصصت شعري عند الحلاق.', 'Saçımı kestirdim.'], ['My father got the lock changed. (double)', 'أمر أبي بتغيير القفل.', 'Babam kilidi değiştirtti.'], ['Who did you have do this? (sen)', 'مَن كلّفت بهذا؟', 'Bunu kime yaptırdın?'], ['They got him to tell the truth.', 'حملوه على قول الحقيقة.', 'Ona gerçeği söylettirdiler.'], ['He had the car washed.', 'كلّف من يغسل السيارة.', 'Arabayı yıkattı.'], ['to donate books to the school', 'التبرع بالكتب للمدرسة', 'okula kitap hibe etmek'], ['to put a poster on the wall', 'تعليق ملصق على الجدار', 'duvara poster asmak']],
skills: { form: ['the endings in turn', 'تناوب اللاحقتين'], chain: ['who does what', 'مَن يفعل ماذا'] }
});
