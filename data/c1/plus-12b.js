/* C1 · 12B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-12b', {
tag: 'c1-hal-ekleri', min: 85, sittings: 3,
can: [['Say why: heyecandan, soğuktan', 'أن تقول السبب: ‏heyecandan, soğuktan'], ['Set a time limit: yarına', 'أن تحدد مهلة: ‏yarına'], ['Give prices and rates', 'أن تذكر الأسعار والنسب'], ['Read an advertisement critically', 'أن تقرأ إعلانًا بعين ناقدة']],
warm: [
  ['c1-mislik', ['fill', 'Bu yemeği yapmışlı___ var. (ben)', 'ğım', 'possessive, ben', 'yapmışlığ-ım.', 'yapmışlığ-ım.', { stem: 'yapmışlı' }]],
  ['c1-gereksiz', ['mc', 'Yanlış haber büyük bir korkuya ___.', ['yol açtı', 'sağladı', 'imkân verdi'], 0, 'A bad result.', 'نتيجة سيئة.', { no: { 'sağladı': ['For good results.', 'للنتائج الجيدة.'], 'imkân verdi': ['As if it were a chance!', 'كأنها فرصة!'] } }]],
  ['c1-degil-degil', ['tr', 'You’re not wrong. (sen, haksız)', 'لست على خطأ.', 'Haksız değilsin.|Sen haksız değilsin.']]
],
intro: {
  title: 'Tanesi elliden', en: 'Fifty apiece', ar: 'الواحدة بخمسين',
  scene: ['Kerem and Lina are at the market. The seller has a loud voice and a small sign.', 'كرم ولينا في السوق. للبائع صوت عالٍ ولافتة صغيرة.'],
  lines: [
    ['Satıcı', 'Gel, gel! Bu krem on günde yirmi yaş gençleştirir!', 'Come, come! This cream makes you twenty years younger in ten days!', 'تعالوا، تعالوا! هذا الكريم يصغّركم عشرين سنة في عشرة أيام!'],
    ['Kerem', 'Kaça?', 'How much?', 'بكم؟'],
    ['Satıcı', 'Tanesi iki yüzden. Size yüz elliye bırakırım.', 'Two hundred apiece. For you, I’ll let it go for a hundred and fifty.', 'الواحدة بمئتين. لك أتركها بمئة وخمسين.'],
    ['Lina', 'Peki siz kaç yaşındasınız?', 'And how old are you?', 'وكم عمرك أنت؟'],
    ['Satıcı', 'Otuz iki.', 'Thirty-two.', 'اثنان وثلاثون.'],
    ['Lina', 'Bu kremi kullanıyor musunuz?', 'Do you use this cream?', 'هل تستخدم هذا الكريم؟'],
    ['Satıcı', '… Yalan söylemekten yoruldum. Elli iki yaşındayım, bu da ayakkabı kremi.', '… I’m tired of lying. I’m fifty-two, and this is shoe polish.', '… تعبت من الكذب. عمري اثنان وخمسون، وهذا كريم أحذية.'],
    ['Kerem', 'Dürüstlükten ölen yok. İki tane ver!', 'Nobody ever died of honesty. Give me two!', 'لم يمت أحد من الصدق. أعطني اثنين!']
  ],
  notice: [
    ['mc', '“Yalan söylemekten yoruldum.” What does -ten tell us here?', [['why he is tired', 'لماذا تعب'], ['where he comes from', 'من أين أتى'], ['the price', 'السعر']], 0, 'The cause stands with -DAn.', 'السبب مع ‎-DAn.', { plain: true, pr: '\u200e“Yalan söylemekten yoruldum.”\u200e ماذا تقول ‎-ten هنا؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Satıcı kremi Kerem’e kaça bırakıyor?', ['Yüz elliye', 'İki yüze', 'Elli ikiye'], 0, '“Size yüz elliye bırakırım.”', '«Size yüz elliye bırakırım.» بمئة وخمسين.']
  ]
},
rules: [
  { h: ['-(y)A: for whom, by when, for how much', '‎-(y)A: لمَن، حتى متى، بكم'],
    p: [['Sana aldım: I bought it for you. Yarına bitir: finish it by tomorrow. Yüz liraya aldım: I bought it for a hundred. kaça? = for how much?', '‏Sana aldım: اشتريته لك. ‏Yarına bitir: أنهِه بحلول الغد. ‏Yüz liraya aldım: اشتريته بمئة. ‏kaça? = بكم؟']],
    pair: [['Yarın bitir.', 'Finish it tomorrow.', 'أنهِه غدًا.'], ['Yarına bitir.', 'Finish it by tomorrow.', 'أنهِه بحلول الغد.']],
    check: [['mc', 'Bu ceketi pazarda iki yüz lira___ aldım.', ['ya', 'dan mı', 'da'], 0, 'the price I paid', 'السعر الذي دفعته', { skill: 'job', no: { 'dan mı': ['That asks.', 'هذا سؤال.'], 'da': ['Not a place.', 'ليس مكانًا.'] } }]] },
  { h: ['-DA: about what, how often', '‎-DA: عن ماذا، كم مرة'],
    p: [['Bu konuda haklısın: about this you’re right. Günde iki saat, haftada üç gün, yüzde on. on günde: within ten days.', '‏Bu konuda haklısın: أنت محق في هذا. ‏Günde iki saat, haftada üç gün, yüzde on. ‏on günde: خلال عشرة أيام.']],
    check: [['mc', 'İlacı ___ iki kez alın.', ['günde', 'güne', 'günden'], 0, 'a rate: per day', 'معدل: في اليوم', { skill: 'job', no: { 'güne': ['Not “to the day”.', 'ليست «إلى اليوم».'], 'günden': ['Not “from the day”.', 'ليست «من اليوم».'] } }]] },
  { h: ['-DAn: because of, one of, made of', '‎-DAn: بسبب، من بين، مصنوع من'],
    p: [['Heyecandan konuşamadı: from excitement. Haberlerden biri: one of the reports. Tahtadan bir kutu: a wooden box. Tanesi ondan: ten apiece. Senden söz ettik: about you.', '‏Heyecandan konuşamadı: من الحماس. ‏Haberlerden biri: أحد الأخبار. ‏Tahtadan bir kutu: صندوق من خشب. ‏Tanesi ondan: الواحدة بعشرة. ‏Senden söz ettik: عنك.']],
    parts: [[[['yorgun', 's', 'tired', 'متعب'], ['luk', 'n', '-ness', 'مصدر'], ['tan', 'c', 'from', 'من']], 'from tiredness', 'من التعب']],
    check: [['mc', 'Çocuk ___ ağlıyor, yemek ver.', ['açlıktan', 'açlıkla', 'açlığa'], 0, 'the cause: from hunger', 'السبب: من الجوع', { skill: 'cause', no: { 'açlıkla': ['Cause takes -DAn.', 'السبب مع ‎-DAn.'], 'açlığa': ['Not “to hunger”.', 'ليست «إلى الجوع».'] } }]] },
  { h: ['-DAn or yüzünden, için?', '‎-DAn أم yüzünden أم için؟'],
    p: [['Feelings and states of the body take -DAn alone: korkudan, sevinçten, uykusuzluktan. For events and people: yağmur yüzünden, senin yüzünden.', 'المشاعر وحالات الجسم تأخذ ‎-DAn وحدها: ‏korkudan, sevinçten, uykusuzluktan. وللأحداث والناس: ‏yağmur yüzünden, senin yüzünden.']],
    check: [['mc', 'Annem haberi alınca ___ ağladı.', ['sevinçten', 'sevinçle yüzünden', 'sevince'], 0, 'tears of joy', 'دموع الفرح', { skill: 'cause', no: { 'sevinçle yüzünden': ['Two endings that don’t go together.', 'لاحقتان لا تجتمعان.'], 'sevince': ['Not “to joy”.', 'ليست «إلى الفرح».'] } }]] },
  { h: ['Frozen words', 'كلمات متجمدة'],
    p: [['boşuna (in vain), birden (suddenly), sıradan (ordinary), inadına (out of spite), aslında (actually), ilk görüşte (at first sight). Learn them whole.', '‏boşuna (عبثًا)، ‏birden (فجأة)، ‏sıradan (عادي)، ‏inadına (عنادًا)، ‏aslında (في الحقيقة)، ‏ilk görüşte (من أول نظرة). احفظها كاملة.']],
    check: [['mc', '___ uğraşma, bu kapı açılmaz.', ['Boşuna', 'Birden', 'Sıradan'], 0, 'in vain, for nothing', 'عبثًا وبلا فائدة', { skill: 'cause', no: { 'Birden': ['suddenly', 'فجأة'], 'Sıradan': ['ordinary', 'عادي'] } }]] }
],
graded: [
  { h: ['1. By when, for how much', '1. متى وبكم'], ex: [['Yarına hazır olur.', 'It’ll be ready by tomorrow.', 'سيكون جاهزًا بحلول الغد.'], ['Bunu yüz liraya aldım.', 'I bought this for a hundred lira.', 'اشتريت هذا بمئة ليرة.']] },
  { h: ['2. How often, about what', '2. كم مرة، عن ماذا'], ex: [['Haftada üç gün spor yapıyorum.', 'I do sport three days a week.', 'أمارس الرياضة ثلاثة أيام في الأسبوع.'], ['Bu konuda haklısın.', 'You’re right about this.', 'أنت محق في هذا الموضوع.']] },
  { h: ['3. From what', '3. من ماذا'], ex: [['Soğuktan titriyorum.', 'I’m shivering with cold.', 'أرتجف من البرد.'], ['Arkadaşlarımdan biri gazeteci.', 'One of my friends is a journalist.', 'أحد أصدقائي صحفي.'], ['Boşuna bekleme.', 'Don’t wait in vain.', 'لا تنتظر عبثًا.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Bu masa neden yapılmış?', 'What is this table made of?', 'ممَّ صُنعت هذه الطاولة؟'], ['— Camdan.', 'Glass.', 'من الزجاج.'], ['— Kaça aldın?', 'How much did you pay?', 'بكم اشتريتها؟'], ['— Beş yüze. Dokunma!', 'Five hundred. Don’t touch it!', 'بخمسمئة. لا تلمسها!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Bir gazetenin en büyük yalanı uydurduğu değil, küçük harflerle düzelttiğidir.', 'A newspaper’s greatest lie is not the one it makes up but the one it corrects in small print.', 'أكبر كذبة للجريدة ليست تلك التي تختلقها، بل تلك التي تصححها بحروف صغيرة.'], ['Yalan reklam insanı ürüne değil, korkuya bağlar: kaçırma korkusuna, geri kalma korkusuna.', 'A lying advertisement ties people not to the product but to fear: the fear of missing out, the fear of being left behind.', 'الإعلان الكاذب لا يربط الإنسان بالمنتج بل بالخوف: خوف الفوات وخوف التخلف عن الركب.']] }
],
coreNote: ['The three long idioms are fun: pabucunu dama atmak, olmayacak duaya amin demek, doğmamış çocuğa don biçmek. Understand them, no need to use them.', 'التعابير الثلاثة الطويلة ممتعة: ‏pabucunu dama atmak, olmayacak duaya amin demek, doğmamış çocuğa don biçmek. يكفي أن تفهمها.'],
core: [
  { h: ['Truth and lies', 'الصدق والكذب'], w: [['uydurmak', [['uydurdu', 'he made it up', 'اختلقه']], [['bir hikâye uydurmak', 'to make up a story', 'اختلاق قصة']]], ['çarpıtmak', [['çarpıttı', 'he distorted it', 'حرّفه']], [['gerçeği çarpıtmak', 'to distort the truth', 'تحريف الحقيقة']]], ['taklit', [['taklidi', 'an imitation of it', 'تقليد له']], [['taklit etmek', 'to imitate', 'يقلّد']]], ['denetim', [['denetimi', 'its supervision', 'رقابته']], [['denetimden geçmek', 'to pass inspection', 'اجتياز الرقابة']]], ['kamuoyu oluşturmak', [['kamuoyu oluşturdu', 'it shaped public opinion', 'شكّل الرأي العام']], [['bir konuda kamuoyu oluşturmak', 'to shape public opinion on an issue', 'تشكيل رأي عام حول قضية']]], ['kısıtlamak', [['kısıtladı', 'he restricted it', 'قيّده']], [['özgürlüğü kısıtlamak', 'to restrict freedom', 'تقييد الحرية']]]] },
  { h: ['Business and street', 'التجارة والشارع'], w: [['girişimcilik', [['girişimci', 'an entrepreneur', 'رائد أعمال']], [['genç girişimciler', 'young entrepreneurs', 'رواد أعمال شباب']]], ['ihraç etmek', [['ihraç ediyor', 'it exports', 'يصدّر']], [['fındık ihraç etmek', 'to export hazelnuts', 'تصدير البندق']]], ['işlek', [['işlek bir yer', 'a busy place', 'مكان مزدحم']], [['işlek bir cadde', 'a busy street', 'شارع مزدحم']]], ['tembihlemek', [['tembihledi', 'she told him firmly', 'أوصاه مشدّدة']], [['çocuğa tembihlemek', 'to instruct the child firmly', 'توصية الطفل بشدة']]]] }
],
extra: [['reklam', 'advertisement', 'إعلان'], ['dürüst', 'honest', 'صادق'], ['ürün', 'product', 'منتج'], ['kare', 'frame, shot', 'لقطة'], ['kesmek', 'to cut, crop', 'يقص'], ['düzeltme', 'correction', 'تصحيح'], ['boşuna', 'in vain', 'عبثًا'], ['sıradan', 'ordinary', 'عادي']],
guided: [
  ['match', [['yarına bitir', 'a time limit · مهلة'], ['yüz liraya aldım', 'a price · سعر'], ['günde iki saat', 'a rate · معدل'], ['korkudan bağırdı', 'a cause · سبب'], ['tahtadan bir kutu', 'a material · مادة']], 'Match the example with the job of the ending.', 'صل المثال بوظيفة اللاحقة.'],
  ['fill', 'Heyecan___ bütün gece uyuyamadım.', 'dan', 'cause', 'heyecan-dan.', 'heyecan-dan.', { stem: 'heyecan', skill: 'cause', hint: ['“from” excitement', '«من» الحماس'] }],
  ['mc', 'Ödevi ___ bitirmem lazım; son gün pazartesi.', ['pazartesiye', 'pazartesiden', 'pazartesinin'], 0, 'a deadline', 'موعد نهائي', { skill: 'job', hint: ['by Monday', 'بحلول الاثنين'], see: ['Yarına hazır olur.', 'It’ll be ready by tomorrow.', 'سيكون جاهزًا بحلول الغد.'], no: { 'pazartesiden': ['That is the beginning.', 'هذه البداية.'], 'pazartesinin': ['That is “Monday’s”.', 'هذه «الاثنين» مضافًا.'] } }],
  ['order', 'Komşularımızdan biri kediyi bulmuş.', 'One of our neighbours has found the cat.', 'وجد أحد جيراننا القطة.', { hint: ['The whole group first, then biri.', 'المجموعة أولًا ثم biri.'] }],
  ['fill', 'Yılda iki kez, yüz___ yirmi indirim yapıyorlar.', 'de', 'per cent', 'yüzde yirmi.', '‏yüzde yirmi.', { stem: 'yüz', skill: 'job', hint: ['“in a hundred”', '«في المئة»'] }],
  ['mc', 'Kutu ___ yapılmış, dikkat et, su alır.', ['kâğıttan', 'kâğıda', 'kâğıtta'], 0, 'the material', 'المادة', { skill: 'cause', hint: ['made of', 'مصنوع من'], no: { 'kâğıda': ['Not “to paper”.', 'ليست «إلى الورق».'], 'kâğıtta': ['Not “on paper”.', 'ليست «على الورق».'] } }],
  ['fill', '___ kapı çaldı, hepimiz sustuk. (aniden)', 'Birden|birden', 'suddenly', 'birden: suddenly.', '‏birden: فجأة.', { skill: 'cause', hint: ['one + from', 'واحد + من'] }],
  ['mc', '“Yüzde 90 memnun!” İlk soru ne olmalı?', ['Kaç kişiye soruldu?', 'Rengi ne?', 'Nerede satılıyor?'], 0, 'Nine out of ten people, perhaps.', 'ربما تسعة من عشرة أشخاص.', { skill: 'job', hint: ['Ninety per cent of what?', 'تسعون بالمئة ممَّ؟'], no: { 'Rengi ne?': ['Ask that later.', 'اسأل ذلك لاحقًا.'], 'Nerede satılıyor?': ['First: is it true?', 'أولًا: هل هو صحيح؟'] } }]
],
practice: [
  ['do', 'Give the cause with -DAn', 'اذكر السبب بـ ‎-DAn', 'Çok yorgunum. (yorgunluk / gözlerim kapan-, şimdi)', 'Yorgunluktan gözlerim kapanıyor.', 'yorgunluk-tan.', '‏yorgunluk-tan: من التعب.', { skill: 'cause' }],
  ['do', 'Say the price with -(y)A', 'قل السعر بـ ‎-(y)A', 'Bu kitap elli liraydı. (al-, ben)', 'Bu kitabı elli liraya aldım.|Ben bu kitabı elli liraya aldım.', 'elli lira-ya aldım.', '‏elli lira-ya aldım.', { skill: 'job' }],
  ['do', 'Set the deadline with -(y)A', 'حدد المهلة بـ ‎-(y)A', 'Raporu en geç cuma günü bitir.', 'Raporu cumaya bitir.|Raporu cuma gününe bitir.', 'cuma-ya bitir.', '‏cuma-ya bitir.', { skill: 'job' }],
  ['fill', 'Bu konu___ ne düşünüyorsun?', 'da', 'about', 'bu konu-da.', '‏bu konu-da.', { stem: 'konu', skill: 'job' }],
  ['fill', 'Öğrenciler___ biri söz istedi.', 'den', 'one of', 'öğrenciler-den biri.', '‏öğrenciler-den biri.', { stem: 'öğrenciler', skill: 'cause' }],
  ['tr', 'I’m shivering with cold.', 'أرتجف من البرد.', 'Soğuktan titriyorum.|Ben soğuktan titriyorum.', { skill: 'cause' }],
  ['tr', 'It will be ready by tomorrow. (hazır olmak)', 'سيكون جاهزًا بحلول الغد.', 'Yarına hazır olur.|Yarına hazır olacak.', { skill: 'job' }],
  ['tr', 'Don’t wait in vain. (sen)', 'لا تنتظر عبثًا.', 'Boşuna bekleme.', { skill: 'cause' }],
  ['fix', 'Korkuyla konuşamadım. (sebep: korku)', 'Korkudan konuşamadım.', 'Cause: korkudan.', 'السبب: ‏korkudan.', { skill: 'cause' }],
  ['fix', 'Bir günden iki litre su içerim.', 'Günde iki litre su içerim.|Bir günde iki litre su içerim.', 'A rate takes -DA.', 'المعدل مع ‎-DA.', { skill: 'job' }],
  ['build', 'ben / bu / eski / bisiklet / üç yüz / lira / sat- (geçmiş)', 'Bu eski bisikleti üç yüz liraya sattım.|Ben bu eski bisikleti üç yüz liraya sattım.', 'Say what you got for it.', 'قل بكم بعته.', { skill: 'job' }]
],
dictation: [['Yorgunluktan gözlerim kapanıyor.', 'My eyes are closing from tiredness.', 'عيناي تنغلقان من التعب.'], ['Raporu cumaya bitirmem lazım.', 'I have to finish the report by Friday.', 'يجب أن أنهي التقرير بحلول الجمعة.'], ['Bunu yüz liraya aldım.', 'I bought this for a hundred lira.', 'اشتريت هذا بمئة ليرة.']],
readMore: [
  ['mc', 'What did the cut change?', [['A helper became an attacker', 'صار المُنقذ معتديًا'], ['The photo became clearer', 'صارت الصورة أوضح'], ['Nothing important', 'لا شيء مهم']], 0, 'The child under the crate was gone.', 'اختفى الطفل الذي تحت الصندوق.', { plain: true, pr: 'ماذا غيّر القص؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Why does İdris’s daughter buy the teacher a coffee?', [['He gave back what he had cut away', 'لأنه أعاد ما كان قد قصّه'], ['She wants a good mark', 'تريد علامة جيدة'], ['He has no money', 'لا مال معه']], 0, 'Two metres high, on the busiest wall.', 'بارتفاع مترين على أكثر الجدران ازدحامًا.', { plain: true, pr: 'لماذا تدعو ابنة إدريس المعلم إلى قهوة؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. The photo, the five centimetres, what happened to İdris, the wall, the visitor. One -DAn of cause, please.', 'أغلق النص. الصورة، السنتيمترات الخمسة، ما حدث لإدريس، الجدار، الزائرة. مع ‎-DAn واحدة للسبب.'], model: 'Yazar, gazete için bir fotoğrafın solundan beş santim kesti. Kesilen yerde, sandığın altında kalan bir çocuk vardı; işçi İdris onu kurtarıyordu. İnsanlar öfkeden gerçeği sormadı, İdris işini kaybetti. Yazar pişman oldu ve fotoğrafın aslını büyük bir duvara astı. Yıllar sonra İdris’in kızı ona kahve ısmarlamaya geldi.' },
mission: { title: ['An honest seller', 'بائع صادق'], task: ['Sell something of yours: old shoes, a guitar, a bicycle. Be honest and funny. Aloud first, as at the market; then the written advertisement with a price.', 'بع شيئًا من أشيائك: حذاءً قديمًا، غيتارًا، دراجة. كن صادقًا وطريفًا. بصوت عالٍ أولًا كما في السوق، ثم الإعلان المكتوب مع السعر.'],
  steps: [['What it is made of: -DAn', 'ممَّ صُنع: ‎-DAn'], ['What it can and can’t do', 'ما يستطيعه وما لا يستطيعه'], ['Why you are selling it: …-DAn / için', 'لماذا تبيعه: ‎-DAn / için'], ['The price: … liraya', 'السعر: ‏… liraya'], ['Until when: …-(y)A kadar', 'حتى متى: ‏… ‎-(y)A kadar']],
  model: 'SATILIK GİTAR. Çamdan yapılmış, altı telli; bugün beş teli var. Altıncısı geçen kış soğuktan koptu, ben de kopan telin sesini hiç kimsenin özlemediğini fark ettim. Üç şarkı biliyor, çünkü ben üç şarkı biliyorum. Dördüncüsünü siz öğretirsiniz. Günde yarım saat çalışırsanız altı ayda çalarsınız; ben haftada beş dakika çalıştım, sonuç ortada. Arkasında bir çizik var: Kedim gece ondan korkup atladı. Neden satıyorum? Komşum Nurhan Hanım’ın sabrından utandığım için. Yeni fiyatı üç bin liraydı, dokuz yüz liraya veriyorum. Pazara kadar alana kutusu bedava. Nurhan Hanım almak isterse daha da ucuza bırakırım; o zaten yarısını hak etti.' },
aloud: ['Soğuktan titriyorum.', 'Bunu yüz liraya aldım.', 'Yarına hazır olur.', 'Boşuna bekleme.'],
auto: { min: 65, need: [['end', 1, 'dan|den|tan|ten', 'a cause or material with -DAn', 'سبب أو مادة مع ‎-DAn'], ['any', 1, 'liraya|lira', 'a price', 'سعر']] },
slips: [
  { who: 'ar', bad: 'Yarın kadar bitir.', good: 'Yarına kadar bitir. / Yarına bitir.', why: ['ḥattā needs no ending in Arabic; kadar does in Turkish.', '«حتى» لا تحتاج لاحقة، أما kadar فتحتاجها.'] },
  { who: 'en', bad: 'Yüz lira için aldım.', good: 'Yüz liraya aldım.', why: ['“for a hundred” is -(y)A, not için.', '«بمئة» هي ‎-(y)A لا için.'] },
  { who: 'all', bad: 'Soğukla titriyorum.', good: 'Soğuktan titriyorum.', why: ['Cause takes -DAn.', 'السبب مع ‎-DAn.'] },
  { who: 'all', bad: 'Yarın bitir. (= by tomorrow)', good: 'Yarına bitir.', why: ['The little a is the deadline.', 'الـ a الصغيرة هي المهلة.'] }
],
test: [
  ['mc', '___ dişlerim birbirine vuruyor.', ['Soğuktan', 'Soğukla', 'Soğuğa'], 0, 'the cause', 'السبب', { skill: 'cause' }],
  ['mc', 'Telefonu kaç___ aldın?', ['a', 'tan mı', 'ta'], 0, 'kaça: for how much', '‏kaça: بكم', { skill: 'job' }],
  ['mc', '“Bu işi iki günde bitirdik.” iki günde =', [['within two days', 'خلال يومين'], ['two days ago', 'قبل يومين'], ['every two days', 'كل يومين']], 0, 'the time it took', 'المدة التي استغرقها', { plain: true, pr: '\u200e“Bu işi iki günde bitirdik.”\u200e معنى iki günde:', skill: 'job' }],
  ['mc', 'O artık ___ biri değil, çok ünlü.', ['sıradan', 'boşuna', 'birden'], 0, 'ordinary', 'عادي', { skill: 'cause' }],
  ['fill', 'Mutluluk___ ne yapacağını bilemedi.', 'tan', 'cause', 'mutluluk-tan.', 'mutluluk-tan.', { stem: 'mutluluk', skill: 'cause' }],
  ['fill', 'Akşam___ kadar bekleyebilirim.', 'a', 'until', 'akşam-a kadar.', '‏akşam-a kadar.', { stem: 'akşam', skill: 'job' }],
  ['do', 'Say the price with -(y)A', 'قل السعر بـ ‎-(y)A', 'Ev iki milyon liraydı. (sat-, onlar)', 'Evi iki milyon liraya sattılar.|Onlar evi iki milyon liraya sattılar.|Onlar evi iki milyon liraya sattı.', 'liraya sattılar.', '‏liraya sattılar.', { skill: 'job' }],
  ['tr', 'One of my friends is a journalist. (gazeteci)', 'أحد أصدقائي صحفي.', 'Arkadaşlarımdan biri gazeteci.|Arkadaşlarımdan biri gazetecidir.', { skill: 'cause' }],
  ['tr', 'I do sport three days a week. (spor yapmak, -Iyor)', 'أمارس الرياضة ثلاثة أيام في الأسبوع.', 'Haftada üç gün spor yapıyorum.|Ben haftada üç gün spor yapıyorum.', { skill: 'job' }],
  ['fix', 'Bunu elli lira için aldım.', 'Bunu elli liraya aldım.', 'Price: -(y)A.', 'السعر: ‎-(y)A.', { skill: 'job' }]
],
recall: [['I’m shivering with cold.', 'أرتجف من البرد.', 'Soğuktan titriyorum.'], ['I bought this for a hundred lira.', 'اشتريت هذا بمئة ليرة.', 'Bunu yüz liraya aldım.'], ['It’ll be ready by tomorrow.', 'سيكون جاهزًا بحلول الغد.', 'Yarına hazır olur.'], ['Don’t wait in vain.', 'لا تنتظر عبثًا.', 'Boşuna bekleme.'], ['One of our neighbours has found the cat.', 'وجد أحد جيراننا القطة.', 'Komşularımızdan biri kediyi bulmuş.'], ['to distort the truth', 'تحريف الحقيقة', 'gerçeği çarpıtmak'], ['to make up a story', 'اختلاق قصة', 'bir hikâye uydurmak']],
skills: { job: ['deadline, price, rate', 'مهلة، سعر، معدل'], cause: ['cause, part, material', 'سبب، جزء، مادة'] }
});
