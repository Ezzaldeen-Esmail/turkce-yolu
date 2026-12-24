/* A1 · 6B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a1-6b', {
tag: 'a1-konum', min: 110, sittings: 4,
can: [['Ask for and give directions in the street', 'أن تسأل عن الطريق وتشرحه'], ['Say exactly where something is: next to, behind, between', 'أن تحدد مكان الشيء بدقة: بجانب، خلف، بين'], ['Point to one of several things: the one on the corner', 'أن تشير إلى شيء من بين أشياء: الذي في الزاوية'], ['Describe your neighbourhood', 'أن تصف حيّك']],
warm: [
  ['a1-tamlama', ['suf', 'Okul___ bahçesi büyük.', 'un', ['ın', 'un', 'nun', 'a'], 'okul: u. You need this owner ending all day today.', 'okul: حركة u. ستحتاج إلى لاحقة المالك هذه طوال الدرس.', { stem: 'Okul', no: { 'a': ['That is “to school”.', 'هذه «إلى المدرسة».'] } }]],
  ['a1-poss', ['fix', 'Kedi odasıda.', 'Kedi odasında.', 'n between -sı and -da.', 'نضع n بين ‎-sı و ‎-da.']],
  ['a1-dat-abl', ['tr', 'to the bank, from the bank', 'إلى البنك، من البنك', 'bankaya, bankadan']]
],
intro: {
  title: 'Kedili Kafe nerede?', en: 'Where is the Cat Café?', ar: 'أين مقهى القطط؟',
  scene: ['Yusuf is looking for Mei’s favourite café in Kuzguncuk. He asks a woman in the street.', 'يبحث يوسف عن مقهى مي المفضل في كوزغونجوك ويسأل امرأة في الشارع.'],
  lines: [
    ['Yusuf', 'Affedersiniz, Kedili Kafe nerede?', 'Excuse me, where is the Cat Café?', 'عفوًا، أين مقهى القطط؟'],
    ['Kadın', 'Düz gidin. Köşede bir fırın var. Kafe, fırının karşısında.', 'Go straight on. There’s a bakery on the corner. The café is opposite the bakery.', 'اذهب مباشرة. في الزاوية مخبز، والمقهى مقابل المخبز.'],
    ['Yusuf', 'Fırının yanında mı, karşısında mı?', 'Next to the bakery or opposite?', 'بجانب المخبز أم مقابله؟'],
    ['Kadın', 'Karşısında. Manav ile eczanenin arasında.', 'Opposite. Between the greengrocer and the pharmacy.', 'مقابله. بين بائع الخضار والصيدلية.'],
    ['Yusuf', 'Uzak mı?', 'Is it far?', 'هل هو بعيد؟'],
    ['Kadın', 'Hayır, iki dakika. Önündeki sandalyelerde kediler oturuyor!', 'No, two minutes. Cats sit on the chairs in front of it!', 'لا، دقيقتان. تجلس القطط على الكراسي التي أمامه!']
  ],
  notice: [
    ['mc', 'fırının karşısında: how does Turkish say “opposite the bakery”?', [['“of the bakery, at its opposite side”', '«للمخبز، في مقابله»'], ['“opposite” + bakery', '«مقابل» + المخبز'], ['bakery + -de', 'المخبز + ‎-de']], 0, 'The same pattern as Selin’in odasında. You already know everything you need!', 'النمط نفسه مثل Selin’in odasında. تعرف كل ما تحتاجه!', { plain: true, pr: '‏fırının karşısında: كيف تقول التركية «مقابل المخبز»؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Kafe nerede?', ['Manav ile eczanenin arasında', 'Fırının yanında', 'Köşede'], 0, '“Manav ile eczanenin arasında.”', '«Manav ile eczanenin arasında.»']
  ]
},
rules: [
  { h: ['Position words are nouns', 'كلمات المكان أسماء'],
    p: [['yan is “side”, ön “front”, arka “back”, alt “underside”, üst “top”, iç “inside”, karşı “opposite side”. So “next to the school” is “at the school’s side”: okulun yanında.', '‏yan جانب، ön أمام، arka خلف، alt أسفل، üst أعلى، iç داخل، karşı مقابل. إذن «بجانب المدرسة» هي «في جانب المدرسة»: ‏okulun yanında.'], ['The pattern is always the same: X-(n)In + side + ı + n + da.', 'النمط ثابت دائمًا: ‏X-(n)In + الجهة + ı + n + da.']],
    parts: [[[['yan', 's', 'side', 'جانب'], ['ı', 'o', 'its', 'ـه'], ['n', 'n', 'linking letter', 'حرف وصل'], ['da', 'c', 'at', 'في']], 'next to it', 'بجانبه'], [[['üst', 's', 'top', 'أعلى'], ['ü', 'o', 'its', 'ـه'], ['n', 'n', 'linking letter', 'حرف وصل'], ['de', 'c', 'at', 'في']], 'on top of it', 'فوقه']],
    table: { head: ['Word', 'Example', 'Meaning'], rows: [['yanında', 'okulun yanında', 'next to · بجانب'], ['önünde', 'okulun önünde', 'in front of · أمام'], ['arkasında', 'okulun arkasında', 'behind · خلف'], ['karşısında', 'okulun karşısında', 'opposite · مقابل'], ['altında', 'masanın altında', 'under · تحت'], ['üstünde', 'masanın üstünde', 'on · فوق'], ['içinde', 'kutunun içinde', 'inside · داخل']] },
    build: { ends: ['ında', 'inde', 'unda', 'ünde', 'sında'], words: [['yan', 'ında'], ['ön', 'ünde'], ['arka', 'sında'], ['alt', 'ında'], ['üst', 'ünde'], ['iç', 'inde'], ['sağ', 'ında'], ['sol', 'unda']] },
    check: [['mc', 'The cat is under the table: Kedi ___.', ['masanın altında', 'masa altında', 'masanın altıda'], 0, 'masa-nın alt-ı-n-da.', 'masa-nın alt-ı-n-da.', { pr: 'القطة تحت الطاولة: ‏Kedi ___.', skill: 'pattern', no: { 'masa altında': ['You hear it in fast speech; in writing the table takes -nın.', 'قد تسمعها في الكلام السريع، وفي الكتابة تأخذ الطاولة ‎-nın.'], 'masanın altıda': ['n is missing.', 'ينقص n.'] } }]] },
  { h: ['Between', 'بين'],
    p: [['A ile B’nin arasında: Banka ile postanenin arasında, between the bank and the post office. Only the second word takes -(n)In.', '‏A ile B’nin arasında: ‏Banka ile postanenin arasında‎ بين البنك ومكتب البريد. الكلمة الثانية فقط تأخذ ‎-(n)In.']],
    check: [['mc', 'Park, okul ile müze___ arasında.', ['nin', 'de', 'si'], 0, 'The second word is the owner.', 'الكلمة الثانية هي المالك.', { skill: 'pattern', no: { 'de': ['The place ending comes only at the very end: arasında.', 'لاحقة المكان في النهاية فقط: ‏arasında.'], 'si': ['The museum is the owner here.', 'المتحف هو المالك هنا.'] } }]] },
  { h: ['Moving: to the front, from behind', 'الحركة: إلى الأمام، من الخلف'],
    p: [['Change only the last ending: yanında (at), yanına (to), yanından (from). Yanıma gel! Come to my side!', 'غيّر اللاحقة الأخيرة فقط: ‏yanında في، ‏yanına إلى، ‏yanından من. ‏Yanıma gel!‎ تعال إلى جانبي!'], ['For directions: Düz gidin (go straight on), sağa dönün (turn right), sola dönün (turn left), köprüyü geçin (cross the bridge).', 'للاتجاهات: ‏Düz gidin اذهب مباشرة، ‏sağa dönün انعطف يمينًا، ‏sola dönün انعطف يسارًا، ‏köprüyü geçin اعبر الجسر.']],
    check: [['mc', 'The taxi stops in front of the hotel. Taksi otelin ___ geliyor.', ['önüne', 'önünde', 'önünden'], 0, 'It is coming to the front: -e.', 'يأتي إلى الأمام: ‎-e.', { pr: 'يأتي التاكسي إلى أمام الفندق. ‏Taksi otelin ___ geliyor.', skill: 'move', no: { 'önünde': ['That is where it waits, after it has come.', 'هذا حيث يقف بعد أن يصل.'], 'önünden': ['That is “away from the front”.', 'هذه «من أمام».'] } }]] },
  { h: ['The one on the corner: -ki', 'الذي في الزاوية: ‎-ki'],
    p: [['Köşede bir fırın var: there is a bakery on the corner. Köşedeki fırın: the bakery on the corner, that one and no other. Put -ki after -DA and the place becomes a description.', '‏Köşede bir fırın var: في الزاوية مخبز. ‏Köşedeki fırın: المخبز الذي في الزاوية. ضع ‎-ki بعد ‎-DA فيصبح المكان وصفًا. تعمل مثل «الذي».'], ['Also with time: yarınki sınav, tomorrow’s exam; dünkü maç, yesterday’s match. -ki does not change, only dünkü and bugünkü have ü.', 'ومع الزمن أيضًا: ‏yarınki sınav امتحان الغد، ‏dünkü maç مباراة أمس. ‎-ki لا تتغير إلا في dünkü و bugünkü.']],
    check: [['a1-ki', ['mc', 'Which picture? The one on the wall: ___ resim çok güzel.', ['Duvardaki', 'Duvarda', 'Duvarın'], 0, 'It describes the picture: -daki.', 'يصف الصورة: ‎-daki.', { pr: 'أي صورة؟ التي على الجدار: ‏___ resim çok güzel.', skill: 'ki', no: { 'Duvarda': ['That says where something is, not which one.', 'هذه تقول أين الشيء لا أيّ شيء.'], 'Duvarın': ['That is “the wall’s”.', 'هذه «للجدار».'] } }]]] },
  { h: ['Mine, yours: benimki, seninki', 'ما لي وما لك: benimki, seninki'],
    p: [['After an owner -ki stands for the thing: Senin çayın sıcak, benimki soğuk. Yours is hot, mine is cold.', 'بعد المالك تحل ‎-ki محل الشيء: ‏Senin çayın sıcak, benimki soğuk.‎ شايك ساخن وشايي بارد.']],
    check: [['a1-ki', ['mc', 'Selin’in evi büyük, ___ küçük. (my house)', ['benimki', 'benim', 'bendeki'], 0, 'benim + ki: mine.', 'benim + ki: ما لي.', { pr: '‏Selin’in evi büyük, ___ küçük. ‏(بيتي أنا)', skill: 'ki', no: { 'benim': ['Benim alone needs a noun after it.', '‏benim وحدها تحتاج إلى اسم بعدها.'], 'bendeki': ['That is “the one that I have with me”.', 'هذه «الذي معي».'] } }]]] }
],
graded: [
  { h: ['1. Where exactly?', '1. أين بالضبط؟'], ex: [['Eczane bankanın yanında.', 'The pharmacy is next to the bank.', 'الصيدلية بجانب البنك.'], ['Araba evin önünde.', 'The car is in front of the house.', 'السيارة أمام البيت.'], ['Anahtar çantanın içinde.', 'The key is inside the bag.', 'المفتاح داخل الحقيبة.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Müze meydanın arkasında değil, karşısında.', 'The museum isn’t behind the square, it’s opposite.', 'المتحف ليس خلف الميدان بل مقابله.'], ['Evin yakınında park yok.', 'There is no park near the house.', 'لا توجد حديقة قرب البيت.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['En yakın durak nerede?', 'Where is the nearest stop?', 'أين أقرب موقف؟'], ['Buradan sola mı dönüyorum?', 'Do I turn left here?', 'هل أنعطف يسارًا من هنا؟'], ['Hangi ev? Köşedeki mi?', 'Which house? The one on the corner?', 'أي بيت؟ الذي في الزاوية؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Affedersiniz, metro istasyonu nerede?', 'Excuse me, where is the metro station?', 'عفوًا، أين محطة المترو؟'], ['— Düz gidin, ikinci sokaktan sağa dönün.', 'Go straight on and take the second street on the right.', 'اذهب مباشرة وانعطف يمينًا من الشارع الثاني.'], ['— İkinci sokaktan sağa… Teşekkürler!', 'Second street on the right… Thank you!', 'الشارع الثاني يمينًا… شكرًا!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Evimin arkasındaki parkta her sabah yürüyorum.', 'I walk every morning in the park behind my house.', 'أمشي كل صباح في الحديقة التي خلف بيتي.'], ['Köprüden sonra sola dönün, otel caminin karşısında.', 'After the bridge turn left; the hotel is opposite the mosque.', 'بعد الجسر انعطف يسارًا، والفندق مقابل المسجد.']] }
],
coreNote: ['Learn each word on a real street that you know.', 'احفظ كل كلمة في شارع حقيقي تعرفه.'],
core: [
  { h: ['In the street', 'في الشارع'], w: [['köşe', [['köşede', 'on the corner', 'في الزاوية']], [['köşedeki fırın', 'the bakery on the corner', 'المخبز الذي في الزاوية']]], ['cadde', [['caddenin sonunda', 'at the end of the avenue', 'في آخر الشارع']], [['ana cadde', 'the main street', 'الشارع الرئيسي']]], ['meydan', [['meydanda', 'in the square', 'في الميدان']], [['Taksim Meydanı', 'Taksim Square', 'ميدان تقسيم']]], ['köprü', [['köprüden önce', 'before the bridge', 'قبل الجسر']], [['köprüyü geçmek', 'to cross the bridge', 'عبور الجسر']]]] },
  { h: ['Directions', 'الاتجاهات'], w: [['sağ', [['sağda', 'on the right', 'على اليمين']], [['sağa dönün', 'turn right', 'انعطف يمينًا']]], ['sol', [['solda', 'on the left', 'على اليسار']], [['sola dönün', 'turn left', 'انعطف يسارًا']]], ['karşı', [['karşıda', 'across the street', 'في الجهة المقابلة']], [['karşıya geçmek', 'to cross over', 'العبور إلى الجهة الأخرى']]]] }
],
extra: [['yan', 'side', 'جانب'], ['ara, arasında', 'between', 'بين'], ['düz', 'straight', 'مباشرة'], ['ile', 'and, with', 'و، مع'], ['en yakın', 'nearest', 'الأقرب'], ['sonunda', 'at the end of', 'في آخر'], ['bostan', 'vegetable garden', 'بستان خضار'], ['Tarif edebilir misiniz?', 'Could you describe the way?', 'هل يمكنك أن تصف الطريق؟']],
sets: [
  { h: ['In the city', 'في المدينة'], from: 'cadde', to: 'klarnet', tip: ['Begin with cadde, meydan, köprü, iskele, köşe.', 'ابدأ بـ cadde و meydan و köprü و iskele و köşe.'] },
  { h: ['Position words', 'كلمات المكان'], from: 'ön', to: 'yukarı', tip: ['Move your hand while you say them: önde, arkada, sağda …', 'حرّك يدك وأنت تقولها: ‏önde, arkada, sağda …'] },
  { h: ['Other words', 'كلمات أخرى'], from: 'gürültü', to: 'tahmin', opt: true, tip: ['For reading. Learn them later.', 'للقراءة. احفظها لاحقًا.'] }
],
guided: [
  ['match', [['yanında', 'next to · بجانب'], ['arkasında', 'behind · خلف'], ['önünde', 'in front of · أمام'], ['altında', 'under · تحت'], ['arasında', 'between · بين']], 'Match the position.', 'صل المكان.'],
  ['suf', 'Çocuklar ev___ önünde oynuyor.', 'in', ['ın', 'in', 'nin', 'de'], 'ev is the owner of the front: evin önü.', '‏ev هو مالك «الأمام»: ‏evin önü.', { stem: 'ev', skill: 'pattern', hint: ['“In the front of the house”: who is the owner?', '«في أمام البيت»: من المالك؟'], see: ['Evin yanında.', 'Next to the house.', 'بجانب البيت.'], no: { 'de': ['The place ending comes at the very end: önünde.', 'لاحقة المكان في النهاية: ‏önünde.'] } }],
  ['mc', 'Top, arabanın ___.', ['altında', 'altta', 'altıda'], 0, 'alt-ı-n-da.', 'alt-ı-n-da.', { skill: 'pattern', hint: ['Its underside: which ending? And which letter before -da?', '«أسفله»: أي لاحقة؟ وأي حرف قبل ‎-da؟'], no: { 'altta': ['With an owner you need its ending: alt-ı.', 'مع المالك تحتاج إلى لاحقته: ‏alt-ı.'], 'altıda': ['n is missing. (Altıda is “at six”!)', 'ينقص n. ‏(altıda تعني «في السادسة»!)'] } }],
  ['order', 'Banka ile postanenin arasında bir park var.', 'There is a park between the bank and the post office.', 'توجد حديقة بين البنك ومكتب البريد.', { hint: ['Place first, then the thing, then var.', 'المكان أولًا ثم الشيء ثم var.'] }],
  ['mc', 'Yanım___ otur, lütfen!', ['a', 'da', 'dan'], 0, 'Sit down to my side: -a.', 'اجلس إلى جانبي: ‎-a.', { skill: 'move', hint: ['Is the person already there?', 'هل الشخص هناك أصلًا؟'], no: { 'da': ['That is for somebody who already sits there.', 'هذه لمن يجلس هناك أصلًا.'], 'dan': ['That sends the person away.', 'هذه تُبعد الشخص.'] } }],
  ['a1-ki', ['fill', 'Masa___ kitap kimin?', 'daki', '-DAki', 'Which book? The one on the table.', 'أي كتاب؟ الذي على الطاولة.', { stem: 'Masa', skill: 'ki', hint: ['Which book? -da and one more piece.', 'أي كتاب؟ ‎-da وقطعة أخرى.'] }]],
  ['a1-ki', ['mc', '___ hava çok güzeldi, bugün yağmur var.', ['Dünkü', 'Dünki', 'Dün'], 0, 'dün + kü.', 'dün + kü.', { skill: 'ki', hint: ['Yesterday’s weather. Which vowel does dün have?', 'طقس أمس. ما حركة dün؟'], no: { 'Dünki': ['Here -ki does change: dünkü.', 'هنا تتغير ‎-ki: ‏dünkü.'], 'Dün': ['Possible: “Yesterday the weather was …”. But the sentence describes the weather itself: dünkü hava.', 'ممكنة: «أمس كان الطقس …»، لكن المطلوب وصف الطقس نفسه: ‏dünkü hava.'] } }]],
  ['order', 'Düz gidin ve köprüden sonra sağa dönün.', 'Go straight on and turn right after the bridge.', 'اذهب مباشرة وانعطف يمينًا بعد الجسر.', { hint: ['Two orders joined by ve.', 'أمران يجمعهما ve.'] }]
],
practice: [
  ['fill', 'Kedi koltuğ___ arkasında.', 'un', 'owner', 'koltuk: the k has become ğ, then -un.', 'koltuk: صارت k ‏ğ ثم ‎-un.', { stem: 'koltuğ', skill: 'pattern' }],
  ['fill', 'Otobüs durağı hastanenin ön___.', 'ünde', 'in front', 'ön-ü-n-de.', 'ön-ü-n-de.', { stem: 'ön', skill: 'pattern' }],
  ['fill', 'Kutunun iç___ ne var?', 'inde', 'inside', 'iç-i-n-de.', 'iç-i-n-de.', { stem: 'iç', skill: 'pattern' }],
  ['do', 'Say the opposite', 'قل العكس', 'Araba evin önünde.', 'Araba evin arkasında.', 'ön, arka.', '‏ön, arka.', { skill: 'pattern' }],
  ['do', 'Say the opposite', 'قل العكس', 'Sağa dönün.', 'Sola dönün.', 'sağ, sol.', '‏sağ, sol.', { skill: 'move' }],
  ['a1-ki', ['do', 'Make one phrase: which one?', 'كوّن عبارة واحدة: أيها؟', 'Bahçede bir ağaç var.', 'bahçedeki ağaç', '-de + ki.', '‎-de + ki.', { skill: 'ki' }]],
  ['tr', 'The bank is opposite the hotel.', 'البنك مقابل الفندق.', 'Banka otelin karşısında.|Banka, otelin karşısında.', { skill: 'pattern' }],
  ['tr', 'Come to my side!', 'تعال إلى جانبي!', 'Yanıma gel!|Benim yanıma gel!', { skill: 'move' }],
  ['fix', 'Okul yanında bir kafe var.', 'Okulun yanında bir kafe var.', 'The owner needs -un.', 'المالك يحتاج ‎-un.', { skill: 'pattern' }],
  ['a1-ki', ['fix', 'Sınıfta öğrenciler çok çalışkan. (which students?)', 'Sınıftaki öğrenciler çok çalışkan.', 'The students in the class: -taki.', 'الطلاب الذين في الصف: ‎-taki.', { skill: 'ki' }]],
  ['build', 'market / okul / arka', 'Market okulun arkasında.', 'Say that the shop is behind the school.', 'قل إن المتجر خلف المدرسة.', { skill: 'pattern' }]
],
dictation: [['Eczane bankanın yanında.', 'The pharmacy is next to the bank.', 'الصيدلية بجانب البنك.'], ['Düz gidin, sonra sola dönün.', 'Go straight on, then turn left.', 'اذهب مباشرة ثم انعطف يسارًا.'], ['Köşedeki fırın çok iyi.', 'The bakery on the corner is very good.', 'المخبز الذي في الزاوية جيد جدًا.']],
readMore: [
  ['mc', 'Where is the Cat Café?', [['next to the greengrocer, opposite the bakery', 'بجانب بائع الخضار مقابل المخبز'], ['next to the bakery', 'بجانب المخبز'], ['in the middle of the neighbourhood', 'في وسط الحي']], 0, 'Fırının karşısında manav, manavın yanında kafe.', '‏Fırının karşısında manav, manavın yanında kafe.', { plain: true, pr: 'أين مقهى القطط؟', ask: ['Draw it, then answer', 'ارسم ثم أجب'] }],
  ['mc', '“Benimki küçük bir köşe.” What is hers?', [['her piece of the vegetable garden', 'قطعتها من بستان الخضار'], ['her flat', 'شقتها'], ['her café', 'مقهاها']], 0, 'The sentence before is about the bostan.', 'الجملة السابقة عن البستان.', { plain: true, pr: '‏«Benimki küçük bir köşe.»: ما الشيء الذي لها؟', ask: ['Word in context', 'المعنى من السياق'] }]
],
summary: { task: ['Close the text, draw Mei’s street, and write three sentences about it.', 'أغلق النص وارسم شارع مي واكتب عنه ثلاث جمل.'], model: 'Mei’nin evi ana caddenin arkasında. Köşede bir fırın var. Fırının karşısında bir manav, onun yanında bir kafe var.' },
mission: { title: ['How do I get to you?', 'كيف أصل إليك؟'], task: ['Look at your street on a map, or out of the window, and guide a friend aloud to your door.', 'انظر إلى شارعك على الخريطة أو من النافذة ووجّه صديقًا بصوت عالٍ إلى بابك.'],
  steps: [['Start at a stop or a square', 'ابدأ من موقف أو ميدان'], ['Give two directions', 'أعطِ اتجاهين'], ['Name two places: what is next to them, opposite them?', 'اذكر مكانين: ماذا بجانبهما ومقابلهما؟'], ['Say which house: the one …ki', 'قل أي بيت: ‏…ki'], ['Say what there is in front of or behind the house', 'قل ماذا يوجد أمام البيت أو خلفه']],
  model: 'Otobüsten in ve düz yürü. Bankanın yanındaki sokaktan sağa dön. Sokağın sonunda bir park var. Parkın karşısındaki beyaz bina bizim ev. Önünde büyük bir ağaç var. Kapının yanında zil var, adım orada!' },
aloud: ['Affedersiniz, en yakın durak nerede?', 'Düz gidin, sonra sağa dönün.', 'Bankanın karşısında mı, yanında mı?', 'Köşedeki fırın çok iyi.'],
auto: { min: 30, need: [['any', 3, 'yanında|yanındaki|önünde|önündeki|arkasında|arkasındaki|karşısında|karşısındaki|arasında|altında|üstünde|içinde|ortasında|sonunda|sağında|solunda|yakınında', 'position words', 'كلمات مكان']] },
slips: [
  { who: 'ar', bad: 'yanında okul', good: 'okulun yanında', why: ['The place you know comes first, with -(n)In.', '«بجانب المدرسة» تنعكس: المدرسة أولًا مع ‎-(n)In.'] },
  { who: 'en', bad: 'Kedi altında masa.', good: 'Kedi masanın altında.', why: ['The position word comes last.', 'كلمة المكان في الآخر.'] },
  { who: 'all', bad: 'masanın üstüde', good: 'masanın üstünde', why: ['n before -de.', '‏n قبل ‎-de.'] },
  { who: 'all', bad: 'köşede fırın çok iyi', good: 'köşedeki fırın çok iyi', why: ['Which bakery? -deki.', 'أي مخبز؟ ‎-deki.'] },
  { who: 'all', bad: 'yarınkı sınav', good: 'yarınki sınav', why: ['-ki does not follow harmony.', '‎-ki لا تتبع التوافق.'] }
],
test: [
  ['suf', 'Köprü___ altında bir nehir var.', 'nün', ['ün', 'nün', 'nun', 'den'], 'köprü ends in ü: -nün.', 'تنتهي köprü بـ ü: ‎-nün.', { stem: 'Köprü', skill: 'pattern', no: { 'den': ['The bridge is the owner of the underside.', 'الجسر هو مالك «الأسفل».'] } }],
  ['fill', 'Kafenin yan___ bir çiçekçi var.', 'ında', 'next to', 'yan-ı-n-da.', 'yan-ı-n-da.', { stem: 'yan', skill: 'pattern' }],
  ['mc', 'Göl, iki dağın ___.', ['arasında', 'aralarda', 'arada'], 0, 'ara-sı-n-da.', 'ara-sı-n-da.', { skill: 'pattern' }],
  ['mc', 'Kedi masanın altı___ çıktı.', ['ndan', 'nda', 'na'], 0, 'It came out from under: -ndan.', 'خرجت من تحت: ‎-ndan.', { skill: 'move' }],
  ['a1-ki', ['fill', 'Buzdolabı___ süt eski.', 'ndaki', 'which one', 'buzdolabı-n-da-ki.', 'buzdolabı-n-da-ki.', { skill: 'ki' }]],
  ['a1-ki', ['mc', 'Benim telefonum bozuk, ___ çalışıyor mu? (your phone)', ['seninki', 'senki', 'senin'], 0, 'senin + ki.', 'senin + ki.', { pr: '‏Benim telefonum bozuk, ___ çalışıyor mu? ‏(هاتفك)', skill: 'ki' }]],
  ['tr', 'There is a tree in front of our house.', 'توجد شجرة أمام بيتنا.', 'Evimizin önünde bir ağaç var.|Bizim evimizin önünde bir ağaç var.|Evimizin önünde ağaç var.', { skill: 'pattern' }],
  ['tr', 'Turn left after the bridge. (siz)', 'انعطف يسارًا بعد الجسر.', 'Köprüden sonra sola dönün.|Köprüden sonra sola dönünüz.', { skill: 'move' }],
  ['fix', 'Kalem defterin üstüde.', 'Kalem defterin üstünde.', 'n before -de.', '‏n قبل ‎-de.', { skill: 'pattern' }],
  ['a1-ki', ['fix', 'Bugünki ders çok zor.', 'Bugünkü ders çok zor.', 'bugünkü has ü.', '‏bugünkü فيها ü.', { skill: 'ki' }]]
],
recall: [['next to the bank', 'بجانب البنك', 'bankanın yanında'], ['behind the school', 'خلف المدرسة', 'okulun arkasında'], ['between the hotel and the museum', 'بين الفندق والمتحف', 'otel ile müzenin arasında'], ['Turn right. (siz)', 'انعطف يمينًا.', 'Sağa dönün.'], ['the bakery on the corner', 'المخبز الذي في الزاوية', 'köşedeki fırın'], ['mine, yours', 'ما لي، ما لك', 'benimki, seninki'], ['tomorrow’s exam', 'امتحان الغد', 'yarınki sınav']],
skills: { pattern: ['the pattern okulun yanında', 'نمط okulun yanında'], move: ['to and from a side', 'إلى الجهة ومنها'], ki: ['-ki', 'اللاحقة ‎-ki'] }
});
