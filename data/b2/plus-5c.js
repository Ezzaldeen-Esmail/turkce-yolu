/* B2 · 5C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b2-5c', {
tag: 'b2-dolayli-isim', min: 100, sittings: 3,
can: [['Report sentences with var, yok and değil', 'أن تنقل جمل var و yok و değil'], ['Change the persons correctly', 'أن تغيّر الضمائر بشكل صحيح'], ['Say what you thought and what was true', 'أن تقول ماذا ظننت وماذا كان الواقع'], ['Present an invention', 'أن تقدم اختراعًا']],
warm: [
  ['b2-dolayli-soru', ['do', 'Report it: Bana …', 'انقل السؤال: ‏Bana …', '“Geldin mi?”', 'Bana gelip gelmediğimi sordu.', 'gelip gelmediğimi.', '‏gelip gelmediğimi.']],
  ['b2-dolayli', ['fill', 'Yorgun olduğu___ söyledi.', 'nu', 'object ending', 'olduğ-u-nu.', 'olduğ-u-nu.', { stem: 'olduğu' }]],
  ['a1-var-yok', ['tr', 'I have no time.', 'ليس لدي وقت.', 'Vaktim yok.|Zamanım yok.|Benim vaktim yok.']]
],
intro: {
  title: 'Bozuk olmadığını söyledi!', en: 'He said it wasn’t broken!', ar: 'قال إنها ليست معطلة!',
  scene: ['Omar has bought a second-hand coffee machine. Mei looks at it with interest and some doubt.', 'اشترى عمر آلة قهوة مستعملة. تنظر إليها مي باهتمام وبعض الشك.'],
  lines: [
    ['Mei', 'Bu ne?', 'What’s this?', 'ما هذا؟'],
    ['Omar', 'Kahve makinesi! Satıcı neredeyse yeni olduğunu söyledi.', 'A coffee machine! The seller said that it was nearly new.', 'آلة قهوة! قال البائع إنها شبه جديدة.'],
    ['Mei', 'Garantisi olup olmadığını sordun mu?', 'Did you ask whether it has a guarantee?', 'هل سألت إن كان لها ضمان أم لا؟'],
    ['Omar', 'Sordum. Garantisi olmadığını ama çok sağlam olduğunu söyledi.', 'I did. He said that it had no guarantee but was very solid.', 'سألت. قال إنه لا ضمان لها لكنها متينة جدًا.'],
    ['Mei', 'Peki içinde neden bir kuş yuvası var?', 'Then why is there a bird’s nest in it?', 'إذن لماذا فيها عش طائر؟'],
    ['Omar', 'Hmm … Bahçede durduğunu söylemedi.', 'Hmm … He didn’t say that it had been standing in the garden.', 'همم … لم يقل إنها كانت في الحديقة.']
  ],
  notice: [
    ['mc', '“Garantisi yok.” → … söyledi.', ['garantisi olmadığını', 'garantisi yok olduğunu', 'garantisi olduğunu'], 0, 'yok becomes olmadığını.', '‏yok تصبح olmadığını.', { pr: 'انقل: \u200e“Garantisi yok.” ← … söyledi.', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Satıcı neyi söylemedi?', ['Makinenin bahçede durduğunu', 'Garantisi olmadığını', 'Neredeyse yeni olduğunu'], 0, '“Bahçede durduğunu söylemedi.”', '«Bahçede durduğunu söylemedi.»']
  ]
},
rules: [
  { h: ['No verb? Use olduğu-', 'بلا فعل؟ استخدم olduğu-'],
    p: [['Sentences with a noun, an adjective or a place have no verb, so olmak helps: “Hastayım.” → Hasta olduğunu söyledi. “Evdeyiz.” → Evde olduklarını söylediler.', 'الجمل مع اسم أو صفة أو مكان بلا فعل، فيساعد olmak: ‏“Hastayım.” ← Hasta olduğunu söyledi.‎ ‏“Evdeyiz.” ← Evde olduklarını söylediler.']],
    parts: [[[['hasta', 's', 'ill', 'مريض'], [' ol', 's', 'be', 'يكون'], ['duğ', 'n', 'that', 'أن'], ['u', 'o', 'he', 'ـه'], ['nu', 'c', '(object)', 'مفعول به']], 'that he is ill', 'أنه مريض']],
    check: [['mc', 'Kız: “Çok mutluyum.” → Kız çok mutlu ___ söyledi.', ['olduğunu', 'olduğumu', 'mutluyu'], 0, 'Her “I” becomes “she”.', 'أنا ← هي عند النقل.', { skill: 'be', no: { 'olduğumu': ['That is “that I am”.', 'هذه «أنني».'], 'mutluyu': ['The verb olmak is missing.', 'ينقص الفعل olmak.'] } }]] },
  { h: ['var, yok, değil', 'نقل ‏var, yok, değil'],
    p: [['var → olduğunu: “Bir kedim var.” → Bir kedisi olduğunu söyledi. yok and değil → olmadığını: “Param yok.” → Parası olmadığını söyledi. “Hasta değilim.” → Hasta olmadığını söyledi.', '‏var ← olduğunu: ‏“Bir kedim var.” ← Bir kedisi olduğunu söyledi.‎ ‏yok و değil ← olmadığını: ‏“Param yok.” ← Parası olmadığını söyledi.‎ ‏“Hasta değilim.” ← Hasta olmadığını söyledi.']],
    table: { head: ['Direct', 'Reported'], rows: [['var', 'olduğunu'], ['yok', 'olmadığını'], ['değil', 'olmadığını'], ['var mı?', 'olup olmadığını'], ['olacak', 'olacağını']] },
    check: [['mc', 'Ali: “Vaktim yok.” → Ali vakti ___ söyledi.', ['olmadığını', 'yok olduğunu', 'olduğunu'], 0, 'yok → olmadığını.', '‏yok تصبح olmadığını.', { skill: 'var', no: { 'yok olduğunu': ['That means “that it has vanished”.', 'هذه تعني «أنه اختفى».'], 'olduğunu': ['Then he has time.', 'عندها لديه وقت.'] } }]] },
  { h: ['Change the person', 'غيّر الشخص'],
    p: [['Watch the small endings too: “Kedim var” → kedisi olduğunu; “Kediniz var mı?” → kedim olup olmadığını sordu. Always ask: whose, from my side?', 'انتبه إلى اللواحق الصغيرة أيضًا: ‏“Kedim var” ← kedisi olduğunu؛ ‏“Kediniz var mı?” ← kedim olup olmadığını sordu.‎ واسأل دائمًا: لمن، من جهتي؟']],
    pair: [['“Arabam yeni.”', 'My car is new. (his words)', 'سيارتي جديدة. (كلماته)'], ['Arabasının yeni olduğunu söyledi.', 'He said that his car was new.', 'قال إن سيارته جديدة.']],
    check: [['mc', 'Komşum bana: “Çocuğun var mı?” → Bana ___ olup olmadığını sordu.', ['çocuğum', 'çocuğun', 'çocuğu'], 0, 'His “your” becomes “my”.', '«ـك» تصبح «ـي».', { skill: 'person', no: { 'çocuğun': ['Those are his words; you are telling it now.', 'هذه كلماته، وأنت من يحكي الآن.'], 'çocuğu': ['Then it is somebody else’s child.', 'عندها يكون طفل شخص آخر.'] } }]] },
  { h: ['Questions', 'الأسئلة'],
    p: [['“Evli misin?” → Evli olup olmadığımı sordu. “Kaç yaşındasın?” → Kaç yaşında olduğumu sordu. As in 5B: a question word means once.', '‏“Evli misin?” ← Evli olup olmadığımı sordu.‎ ‏“Kaç yaşındasın?” ← Kaç yaşında olduğumu sordu.‎ كما في 5B: مع أداة الاستفهام مرة واحدة.']],
    check: [['mc', '“Fiyatı ne kadar?” → Fiyatının ne kadar ___ sordum.', ['olduğunu', 'olup olmadığını', 'olmadığını'], 0, 'ne kadar: once.', '‏ne kadar: مرة واحدة.', { skill: 'be', no: { 'olup olmadığını': ['No doubling with a question word.', 'لا تكرار مع أداة استفهام.'], 'olmadığını': ['There is no “not” in the question.', 'لا نفي في السؤال.'] } }]] },
  { h: ['I thought …, but …', 'ظننت …، لكن …'],
    p: [['sanmak tells of a mistake: Dükkânın açık olduğunu sandım, ama kapalıydı. zannetmek is the same. To be fair: Bana öyle geldi, it seemed so to me.', '‏sanmak تحكي عن ظن خاطئ: ‏Dükkânın açık olduğunu sandım, ama kapalıydı.‎ و zannetmek مثلها. وللإنصاف: ‏Bana öyle geldi بدا لي كذلك.']],
    check: [['mc', 'Senin öğretmen ___ sandım. Meğer öğrenciymişsin!', ['olduğunu', 'olmanı', 'olduğun'], 0, 'I thought that you were.', 'ظننت أنك معلم.', { skill: 'be', no: { 'olmanı': ['That goes with istiyorum.', 'هذه مع istiyorum.'], 'olduğun': ['The object ending is missing.', 'تنقص لاحقة المفعول به.'] } }]] }
],
graded: [
  { h: ['1. to be', '1. يكون'], ex: [['Hasta olduğunu söyledi.', 'He said that he was ill.', 'قال إنه مريض.'], ['Kapının açık olduğunu gördüm.', 'I saw that the door was open.', 'رأيت أن الباب مفتوح.'], ['Asansörün bozuk olduğunu bilmiyordum.', 'I didn’t know that the lift was out of order.', 'لم أكن أعرف أن المصعد معطل.']] },
  { h: ['2. var, yok, değil', '2. ‏var, yok, değil'], ex: [['İki kardeşi olduğunu söyledi.', 'She said that she had two brothers.', 'قالت إن لديها أخوين.'], ['Parası olmadığını anladım.', 'I realised that he had no money.', 'فهمت أنه لا مال لديه.'], ['Evli olmadığını söyledi.', 'He said that he wasn’t married.', 'قال إنه غير متزوج.']] },
  { h: ['3. Questions', '3. أسئلة'], ex: [['Bana kaç yaşında olduğumu sordu.', 'She asked me how old I was.', 'سألتني كم عمري.'], ['Boş oda olup olmadığını sorabilir misin?', 'Could you ask whether there is a free room?', 'هل يمكنك أن تسأل هل هناك غرفة شاغرة؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Oteli aradın mı?', 'Did you call the hotel?', 'هل اتصلت بالفندق؟'], ['— Aradım. Odanın hazır olduğunu söylediler.', 'I did. They said that the room was ready.', 'نعم. قالوا إن الغرفة جاهزة.'], ['— Deniz manzarası var mıymış?', 'Has it got a sea view, did they say?', 'وهل لها إطلالة على البحر؟'], ['— Pencereden çok uzanırsak olduğunu söylediler!', 'They said it has, if we lean far out of the window!', 'قالوا نعم، إن أخرجنا رؤوسنا كثيرًا من النافذة!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Mucit, makinenin henüz hazır olmadığını ama çok yakında herkesin evinde olacağını söyledi.', 'The inventor said that the machine was not ready yet but would very soon be in everybody’s home.', 'قال المخترع إن الآلة ليست جاهزة بعد لكنها ستكون قريبًا جدًا في كل بيت.'], ['Odada kimse olmadığını sandığım için yüksek sesle şarkı söyledim.', 'Because I thought there was nobody in the room I sang at the top of my voice.', 'غنّيت بصوت عالٍ لأنني ظننت أنه لا أحد في الغرفة.']] }
],
coreNote: ['Words for devices and ideas.', 'كلمات للأجهزة والأفكار.'],
core: [
  { h: ['Inventing', 'الاختراع'], w: [['patent', [['patentli', 'patented', 'مسجّل ببراءة']], [['patent almak', 'to take out a patent', 'الحصول على براءة اختراع']]], ['asıl', [['asıl sorun', 'the real problem', 'المشكلة الحقيقية']], [['asıl amaç', 'the main aim', 'الهدف الأساسي']]], ['işe yaramak', [['işe yaradı', 'it was useful', 'نفع']], [['hiçbir işe yaramamak', 'to be of no use', 'لا ينفع لشيء']]], ['katkı sağlamak', [['katkı', 'contribution', 'مساهمة']], [['projeye katkı sağlamak', 'to contribute to the project', 'المساهمة في المشروع']]], ['tasarlatmak', [['tasarlattı', 'he had it designed', 'جعلهم يصممونه']], [['bir logo tasarlatmak', 'to have a logo designed', 'طلب تصميم شعار']]]] },
  { h: ['Devices', 'الأجهزة'], w: [['pilli', [['pil', 'battery', 'بطارية']], [['pilli oyuncak', 'a battery toy', 'لعبة تعمل بالبطارية']]], ['taşınabilir', [['taşımak', 'to carry', 'يحمل']], [['taşınabilir şarj aleti', 'a portable charger', 'شاحن محمول']]], ['sensör', [['sensörlü', 'with a sensor', 'بحساس']], [['sensörlü lamba', 'a sensor lamp', 'مصباح بحساس']]], ['arızalanmak', [['arızalı', 'out of order', 'معطل']], [['asansör arızalandı', 'the lift broke down', 'تعطل المصعد']]], ['akustik', [['salonun akustiği', 'the acoustics of the hall', 'صوتيات القاعة']], [['akustik gitar', 'an acoustic guitar', 'غيتار صوتي']]], ['hafıza', [['hafızam zayıf', 'my memory is weak', 'ذاكرتي ضعيفة']], [['hafızası güçlü', 'with a strong memory', 'قوي الذاكرة']]]] }
],
extra: [['mucit', 'inventor', 'مخترع'], ['icat', 'invention', 'اختراع'], ['sanmak, zannetmek', 'to think (wrongly)', 'يظن'], ['neredeyse', 'nearly', 'تقريبًا'], ['yapıştırıcı', 'glue', 'غراء'], ['örnek', 'sample, example', 'عينة، مثال'], ['müşteri', 'customer', 'زبون'], ['çekmece', 'drawer', 'درج']],
guided: [
  ['match', [['“Evdeyim.”', 'evde olduğunu söyledi'], ['“Evde değilim.”', 'evde olmadığını söyledi'], ['“Evim var.”', 'evi olduğunu söyledi'], ['“Evim yok.”', 'evi olmadığını söyledi'], ['“Evde misin?”', 'evde olup olmadığımı sordu']], 'Match the words with the report.', 'صل الكلام بنقله.'],
  ['mc', 'Satıcı: “Balık çok taze.” → Satıcı ___ çok taze olduğunu söyledi.', ['balığın', 'balık', 'balığı'], 0, 'Another subject takes -ın.', 'الفاعل الآخر يأخذ ‎-ın.', { skill: 'person', hint: ['The fish is the one that is fresh.', 'السمك هو الطازج.'], see: ['Kapının açık olduğunu gördüm.', 'I saw that the door was open.', 'رأيت أن الباب مفتوح.'], no: { 'balık': ['The “of” ending is missing.', 'تنقص لاحقة الإضافة.'], 'balığı': ['It is not the object.', 'ليس مفعولًا به.'] } }],
  ['fill', 'Kerem: “Param yok.” → Kerem parası olmadığı___ söyledi.', 'nı', 'object ending', 'olmadığ-ı-nı.', 'olmadığ-ı-nı.', { stem: 'olmadığı', skill: 'var', hint: ['As in olduğu-nu.', 'كما في olduğu-nu.'] }],
  ['order', 'Sergide çok ilginç icatlar olduğunu duydum.', 'I heard that there were very interesting inventions at the exhibition.', 'سمعت أن في المعرض اختراعات مثيرة جدًا.', { hint: ['Where, what, that there were, I heard.', 'أين، ماذا، أن هناك، سمعت.'] }],
  ['mc', '“Hazır değiliz.” → … söylediler.', ['Hazır olmadıklarını', 'Hazır değil olduklarını', 'Hazır olmadığımızı'], 0, 'değil → olmadık-; we → they.', '‏değil ← olmadık-؛ نحن ← هم.', { pr: 'انقل: \u200e“Hazır değiliz.” ← … söylediler.', skill: 'var', hint: ['Two changes: “not”, and the person.', 'تغييران: النفي والشخص.'], no: { 'Hazır değil olduklarını': ['değil and olmak do not stand together.', '‏değil و olmak لا يجتمعان.'], 'Hazır olmadığımızı': ['Then WE are not ready.', 'عندها نحن غير الجاهزين.'] } }],
  ['fill', 'Bana evli ol___ olmadığımı sordu.', 'up', 'first half', 'ol-up.', 'ol-up.', { stem: 'ol', skill: 'be', hint: ['The first half takes “and”.', 'النصف الأول يأخذ «و».'] }],
  ['mc', 'Komşum bana: “Senin kedin çok güzel!” → Komşum ___ çok güzel olduğunu söyledi.', ['kedimin', 'kedinin', 'kedisinin'], 0, 'your → my.', '«ـك» ← «ـي».', { skill: 'person', hint: ['Now you are telling it. Whose cat is it?', 'أنت من يحكي الآن. قطة مَن؟'], no: { 'kedinin': ['Then it is the listener’s cat.', 'عندها تكون قطة السامع.'], 'kedisinin': ['Then it is the neighbour’s cat.', 'عندها تكون قطة الجار.'] } }],
  ['mc', 'Jüri: “Bu zaten var.” İyi bir cevap: …', ['Benzerleri olduğunu biliyorum, ama benimki daha ucuz.', 'Hayır, yok!', 'Neden söylediniz?'], 0, 'Admit it, then show the difference.', 'سلّم به ثم أظهر الفرق.', { skill: 'var', hint: ['Don’t deny; compare.', 'لا تنكر، بل قارن.'], no: { 'Hayır, yok!': ['The jury knows better.', 'اللجنة تعرف أكثر.'], 'Neden söylediniz?': ['That sounds hurt.', 'هذه تبدو مستاءة.'] } }]
],
practice: [
  ['do', 'Report it: Kadın …', 'انقل الكلام: ‏Kadın …', 'Kadın: “Doktorum.”', 'Kadın doktor olduğunu söyledi.|Kadın, doktor olduğunu söyledi.', 'doktor olduğunu.', '‏doktor olduğunu.', { skill: 'be' }],
  ['do', 'Report it: Yusuf …', 'انقل الكلام: ‏Yusuf …', 'Yusuf: “Üç kardeşim var.”', 'Yusuf üç kardeşi olduğunu söyledi.|Yusuf üç kardeşinin olduğunu söyledi.', 'kardeşi olduğunu.', '‏kardeşi olduğunu.', { skill: 'person' }],
  ['do', 'Report it: Çocuklar …', 'انقل الكلام: ‏Çocuklar …', 'Çocuklar: “Aç değiliz.”', 'Çocuklar aç olmadıklarını söyledi.|Çocuklar aç olmadıklarını söylediler.', 'olmadık-ları-nı.', 'olmadık-ları-nı.', { skill: 'var' }],
  ['do', 'Report it: Bana …', 'انقل السؤال: ‏Bana …', '“Adresin ne?”', 'Bana adresimin ne olduğunu sordu.|Bana adresimi sordu.', 'adresimin ne olduğunu.', '‏adresimin ne olduğunu.', { skill: 'person' }],
  ['fill', 'Hava___ bu kadar soğuk olduğunu bilmiyordum.', 'nın', 'of', 'hava-nın.', 'hava-nın.', { stem: 'hava', skill: 'person' }],
  ['fill', 'Anahtarların masada olduğu___ söyledi.', 'nu', 'object ending', 'olduğ-u-nu.', 'olduğ-u-nu.', { stem: 'olduğu', skill: 'be' }],
  ['tr', 'I didn’t know that you were a teacher. (siz)', 'لم أكن أعرف أنكم معلم.', 'Öğretmen olduğunuzu bilmiyordum.|Sizin öğretmen olduğunuzu bilmiyordum.|Ben sizin öğretmen olduğunuzu bilmiyordum.', { skill: 'be' }],
  ['tr', 'She said that she had no time.', 'قالت إنه لا وقت لديها.', 'Vakti olmadığını söyledi.|Zamanı olmadığını söyledi.|O vakti olmadığını söyledi.|Vaktinin olmadığını söyledi.', { skill: 'var' }],
  ['tr', 'He asked how old I was.', 'سأل كم عمري.', 'Kaç yaşında olduğumu sordu.|Bana kaç yaşında olduğumu sordu.', { skill: 'be' }],
  ['fix', 'Hasta değil olduğunu söyledi.', 'Hasta olmadığını söyledi.', 'değil → olmadığını.', '‏değil ← olmadığını.', { skill: 'var' }],
  ['fix', 'Selin: “Arabam var.” Selin arabam olduğunu söyledi.', 'Selin: “Arabam var.” Selin arabası olduğunu söyledi.|Selin arabası olduğunu söyledi.', 'my → her: arabası.', '«ـي» ← «ـها»: ‏arabası.', { skill: 'person' }],
  ['build', 'ben / dükkân / açık / san- / ama / kapalı (-DIğInI, geçmiş)', 'Dükkânın açık olduğunu sandım ama kapalıydı.|Ben dükkânın açık olduğunu sandım ama kapalıydı.|Dükkânın açık olduğunu sandım, ama kapalıydı.|Dükkanın açık olduğunu sandım ama kapalıydı.', 'You thought the shop was open.', 'ظننت أن المحل مفتوح.', { skill: 'be' }]
],
dictation: [['Hasta olduğunu söyledi.', 'He said that he was ill.', 'قال إنه مريض.'], ['Parası olmadığını anladım.', 'I realised that he had no money.', 'فهمت أنه لا مال لديه.'], ['Bana kaç yaşında olduğumu sordu.', 'She asked me how old I was.', 'سألتني كم عمري.']],
readMore: [
  ['mc', 'What do inventors have in common, according to the text?', [['They keep their failures for a while', 'يحتفظون بإخفاقاتهم مدة'], ['They sing in choirs', 'يغنون في جوقات'], ['They work alone', 'يعملون وحدهم']], 0, '“Başarısızlığı hemen çöpe atmazlar.”', '«Başarısızlığı hemen çöpe atmazlar.»', { plain: true, pr: 'ما المشترك بين المخترعين بحسب النص؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Why did customers first say that they didn’t need it?', [['They had never tried it', 'لأنهم لم يجربوه قط'], ['It was too expensive', 'لأنه كان غاليًا جدًا'], ['They hated yellow', 'لأنهم يكرهون الأصفر']], 0, 'After the free samples they changed their minds.', 'بعد العينات المجانية غيّروا رأيهم.', { plain: true, pr: 'لماذا قال الزبائن أولًا إنهم لا يحتاجونه؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Tell the story of the yellow notes in five sentences, with three olduğunu / olmadığını.', 'أغلق النص. احكِ قصة الأوراق الصفراء في خمس جمل مع olduğunu / olmadığını ثلاث مرات.'], model: 'Silver zayıf bir yapıştırıcı yaptı ve onun ilginç olduğunu söyledi. İş arkadaşları ne işe yaradığını sordu. Fry’ın bir sorunu vardı: Kitabındaki kâğıtlar düşüyordu. Şirket müşterilere sordu, onlar da ihtiyaçları olmadığını söyledi. Ama bedava örnekleri deneyince memnun olduklarını söylediler.' },
mission: { title: ['The news interview', 'مقابلة للأخبار'], task: ['Invent a small useful device. Then write the news item: what the inventor, a user and an expert said. Read it aloud first.', 'اخترع جهازًا صغيرًا مفيدًا. ثم اكتب الخبر: ماذا قال المخترع ومستخدم وخبير. اقرأه بصوت عالٍ أولًا.'],
  steps: [['What it is and what it is for: … işe yarıyor', 'ما هو وما فائدته: ‏… işe yarıyor'], ['The inventor: … olduğunu söyledi', 'المخترع: ‏… olduğunu söyledi'], ['A user: … olmadığını söyledi', 'مستخدم: ‏… olmadığını söyledi'], ['An expert, with a doubt: … olup olmadığını …', 'خبير وشك: ‏… olup olmadığını …'], ['Your last sentence', 'جملتك الأخيرة']],
  model: 'Amman’da bir lise öğrencisi, bitkilerle konuşan bir saksı yaptı. Saksının içinde küçük bir sensör var; toprak kuru olunca “Susadım!” diyor. Mucit Rami, annesinin çiçekleri hep unuttuğunu, fikrin böyle doğduğunu söyledi. Annesi ise saksının çok güzel olduğunu ama gece üçte bağırmasının güzel olmadığını anlattı. Bir uzman, bunun bitkiler için iyi olup olmadığını henüz bilmediğini belirtti. Saksıya sorduk: Su istedi.' },
aloud: ['Hasta olduğunu söyledi.', 'Vaktim olmadığını söyledim.', 'Bana kaç yaşında olduğumu sordu.', 'Boş oda olup olmadığını sorabilir misin?'],
auto: { min: 60, need: [['any', 2, 'olduğunu|olduklarını|olduğumu|olduğunuzu|olduğumuzu', 'olduğunu twice', 'olduğunu مرتين'], ['any', 1, 'olmadığını|olmadıklarını|olmadığımı', 'olmadığını', 'olmadığını']] },
slips: [
  { who: 'ar', bad: 'Söyledi ki hasta.', good: 'Hasta olduğunu söyledi.', why: ['Arabic “innahu marīḍ” has no verb; Turkish adds olmak.', '«إنه مريض» بلا فعل، والتركية تضيف olmak.'] },
  { who: 'en', bad: 'Parası yok olduğunu söyledi.', good: 'Parası olmadığını söyledi.', why: ['yok becomes olmadığını.', '‏yok تصبح olmadığını.'] },
  { who: 'all', bad: 'arabam olduğunu söyledi (his car)', good: 'arabası olduğunu söyledi', why: ['Change the person: my → his.', 'غيّر الشخص: ـي ← ـه.'] },
  { who: 'all', bad: 'Kapı açık olduğunu gördüm.', good: 'Kapının açık olduğunu gördüm.', why: ['The subject of olduğunu takes -(n)In.', 'فاعل olduğunu يأخذ ‎-(n)In.'] }
],
test: [
  ['mc', 'Müdür: “Bugün çok meşgulüm.” → Müdür çok meşgul ___ söyledi.', ['olduğunu', 'olduğumu', 'olmasını'], 0, 'I → he.', 'أنا ← هو.', { skill: 'be' }],
  ['mc', 'Lina: “Kardeşim yok.” → Lina ___ olmadığını söyledi.', ['kardeşi', 'kardeşim', 'kardeşin'], 0, 'my → her.', '«ـي» ← «ـها».', { skill: 'person' }],
  ['mc', '“Vejetaryen misin?” → Bana vejetaryen ___ sordu.', ['olup olmadığımı', 'olduğumu mu', 'olmadığımı mı'], 0, 'whether or not.', 'هل … أم لا.', { skill: 'be' }],
  ['fill', 'Bu yüzüğ___ altın olduğunu sandım.', 'ün', 'of', 'yüzüğ-ün.', 'yüzüğ-ün.', { stem: 'yüzüğ', skill: 'person' }],
  ['fill', 'Hazır olmadığım___ biliyorsun.', 'ı', 'object ending', 'olmadığ-ım-ı.', 'olmadığ-ım-ı.', { stem: 'olmadığım', skill: 'var' }],
  ['do', 'Report it: Adam …', 'انقل الكلام: ‏Adam …', 'Adam: “Zengin değilim.”', 'Adam zengin olmadığını söyledi.|Adam, zengin olmadığını söyledi.', 'değil → olmadığını.', '‏değil ← olmadığını.', { skill: 'var' }],
  ['do', 'Report it: Polis bana …', 'انقل السؤال: ‏Polis bana …', '“Kimliğin nerede?”', 'Polis bana kimliğimin nerede olduğunu sordu.', 'kimliğimin nerede olduğunu.', '‏kimliğimin nerede olduğunu.', { skill: 'person' }],
  ['tr', 'I thought that you were at home. (sen, sanmak)', 'ظننت أنك في البيت.', 'Evde olduğunu sandım.|Senin evde olduğunu sandım.|Evde olduğunu sanıyordum.', { skill: 'be' }],
  ['tr', 'He said that there was a problem.', 'قال إن هناك مشكلة.', 'Bir sorun olduğunu söyledi.|Sorun olduğunu söyledi.|Bir problem olduğunu söyledi.', { skill: 'var' }],
  ['fix', 'Kahve soğuk söyledi.', 'Kahvenin soğuk olduğunu söyledi.', 'kahvenin … olduğunu.', '‏kahvenin … olduğunu.', { skill: 'be' }]
],
recall: [['He said that he was ill.', 'قال إنه مريض.', 'Hasta olduğunu söyledi.'], ['She said that she had no time.', 'قالت إنه لا وقت لديها.', 'Vakti olmadığını söyledi.'], ['He asked me how old I was.', 'سألني كم عمري.', 'Bana kaç yaşında olduğumu sordu.'], ['I didn’t know that the lift was out of order.', 'لم أكن أعرف أن المصعد معطل.', 'Asansörün bozuk olduğunu bilmiyordum.'], ['I thought that the shop was open.', 'ظننت أن المحل مفتوح.', 'Dükkânın açık olduğunu sandım.'], ['It was of no use.', 'لم ينفع لشيء.', 'Hiçbir işe yaramadı.'], ['to contribute to the project', 'المساهمة في المشروع', 'projeye katkı sağlamak']],
skills: { be: ['olduğunu', 'olduğunu'], var: ['var, yok, değil', 'var, yok, değil'], person: ['whose?', 'لمن؟'] }
});
