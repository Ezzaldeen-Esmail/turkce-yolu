/* B2 · 1C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b2-1c', {
tag: 'b2-ana-kadar', min: 95, sittings: 3,
can: [['Say “until somebody does something”', 'أن تقول «حتى يفعل أحد شيئًا»'], ['Use the written forms dek and değin', 'أن تفهم صيغتي الكتابة dek و değin'], ['Suggest an easier way', 'أن تقترح طريقة أسهل'], ['Describe a place with several senses', 'أن تصف مكانًا بعدة حواس']],
warm: [
  ['a2-gibi-kadar', ['mc', 'Akşam___ kadar çalıştım.', ['a', 'da', 'dan'], 0, 'until evening: -(y)A kadar.', 'حتى المساء: ‎-(y)A kadar.', { no: { 'da': ['kadar, “until”, wants -(y)A.', '‏kadar «حتى» تطلب ‎-(y)A.'], 'dan': ['kadar, “until”, wants -(y)A.', '‏kadar «حتى» تطلب ‎-(y)A.'] } }]],
  ['b2-surece', ['fill', 'Sen burada olduğu___ sürece mutluyum.', 'n', 'ending, sen', 'olduğu-n.', 'olduğu-n.', { stem: 'olduğu' }]],
  ['b1-irmaz', ['tr', 'as soon as the train comes', 'ما إن يأتي القطار', 'tren gelir gelmez']]
],
intro: {
  title: 'Güneş batana kadar', en: 'Until the sun sets', ar: 'حتى تغرب الشمس',
  scene: ['Mei and Tomás are sitting on a rock above the sea. Tomás is hungry, Mei wants one more photograph.', 'تجلس مي وتوماس على صخرة فوق البحر. توماس جائع ومي تريد صورة أخرى.'],
  lines: [
    ['Tomás', 'Daha ne kadar bekleyeceğiz?', 'How much longer are we going to wait?', 'كم سننتظر بعد؟'],
    ['Mei', 'Güneş batana kadar. En güzel ışık o zaman.', 'Until the sun sets. The light is most beautiful then.', 'حتى تغرب الشمس. أجمل ضوء يكون عندها.'],
    ['Tomás', 'Güneş batana kadar ben açlıktan ölürüm!', 'By the time the sun sets I’ll have died of hunger!', 'سأموت جوعًا قبل أن تغرب الشمس!'],
    ['Mei', 'Çantamda simit var. Doyana kadar ye.', 'There’s simit in my bag. Eat until you’re full.', 'في حقيبتي سميط. كُل حتى تشبع.'],
    ['Tomás', 'Sen hazır olana kadar bitiririm.', 'I’ll finish it by the time you’re ready.', 'سأنهيه قبل أن تجهزي.'],
    ['Mei', 'Bana bir parça bırak … Tomás? Bütün simidi yedin mi?', 'Leave me a piece … Tomás? Have you eaten the whole simit?', 'اترك لي قطعة … توماس؟ هل أكلت السميط كله؟']
  ],
  notice: [
    ['mc', '“Güneş batana kadar bekleyeceğiz.” When do they stop waiting?', [['when the sun has set', 'حين تغرب الشمس'], ['before the sun sets', 'قبل غروب الشمس'], ['in the morning', 'في الصباح']], 0, 'The sunset is the end of the waiting.', 'الغروب نهاية الانتظار.', { plain: true, pr: '\u200e“Güneş batana kadar bekleyeceğiz.”\u200e متى ينتهي الانتظار؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Simidi kim yedi?', ['Tomás', 'Mei', 'İkisi birlikte'], 0, '“Bütün simidi yedin mi?”', '«Bütün simidi yedin mi?»']
  ]
},
rules: [
  { h: ['Until: -(y)AnA kadar', 'حتى: ‎-(y)AnA kadar'],
    p: [['You know akşama kadar. With a verb: gel + ene + kadar, until … comes. After a vowel: y (bekleyene kadar). No person in the form; name the other person: sen gelene kadar.', 'تعرف akşama kadar. ومع فعل: ‏gel + ene + kadar حتى يأتي. وبعد الحركة: ‏y (bekleyene kadar). بلا شخص في الصيغة، فاذكر الشخص الآخر: ‏sen gelene kadar.']],
    parts: [[[['bat', 's', 'set', 'تغرب'], ['an', 'n', '(link)', 'رابط'], ['a', 'c', 'to', 'إلى'], [' kadar', 'n', 'until', 'حتى']], 'until … sets', 'حتى تغرب']],
    build: { ends: ['ana', 'ene', 'yana', 'yene'], words: [['bat', 'ana'], ['gel', 'ene'], ['uyu', 'yana'], ['bekle', 'yene'], ['dön', 'ene'], ['anla', 'yana']] },
    check: [['mc', 'Sen ___ kadar kapıda bekledim.', ['çıkana', 'çıktın', 'çıkınca'], 0, 'çık-ana kadar.', 'أضف ‎-ana إلى çık.', { skill: 'until', no: { 'çıktın': ['No past before kadar.', 'لا ماضي قبل kadar.'], 'çıkınca': ['With -ınca you need -ya: çıkıncaya kadar.', 'مع ‎-ınca نحتاج ‎-ya: ‏çıkıncaya kadar.'] } }]] },
  { h: ['The second form: -(y)IncAyA kadar', 'الصيغة الثانية: ‎-(y)IncAyA kadar'],
    p: [['The same meaning, a little more written: gelinceye kadar, bitinceye kadar. You know -(y)IncA; before kadar it takes -yA.', 'المعنى نفسه لكنها أقرب إلى الكتابة: ‏gelinceye kadar, bitinceye kadar.‎ تعرف ‎-(y)IncA، وقبل kadar تأخذ ‎-yA.']],
    pair: [['Film bitince çıktık.', 'We left when the film ended.', 'خرجنا عندما انتهى الفيلم.'], ['Film bitinceye kadar konuşmadık.', 'We didn’t talk until the film ended.', 'لم نتكلم حتى انتهى الفيلم.']],
    check: [['mc', 'Yağmur ___ kadar kafede oturduk.', ['dininceye', 'dinince', 'dinenden'], 0, 'din-ince-ye kadar.', 'أضف ‎-ye بعد dinince.', { skill: 'until', no: { 'dinince': ['The -ye is missing before kadar.', 'تنقص ‎-ye قبل kadar.'], 'dinenden': ['kadar wants -(y)A, not -DAn.', '‏kadar تطلب ‎-(y)A لا ‎-DAn.'] } }]] },
  { h: ['dek and değin', '‏dek و değin'],
    p: [['Books and newspapers often write dek or değin instead of kadar: sabaha dek, dönünceye değin. Recognise them; say kadar.', 'تكتب الكتب والصحف كثيرًا dek أو değin بدل kadar: ‏sabaha dek, dönünceye değin.‎ تعرّف إليهما، وقل kadar.']],
    check: [['mc', '“Sabaha dek konuştular.” In everyday speech: …', ['Sabaha kadar konuştular.', 'Sabahtan beri konuştular.', 'Sabah konuştular.'], 0, 'dek = kadar.', '‏dek تعني kadar هنا.', { pr: '\u200e“Sabaha dek konuştular.”\u200e في الكلام اليومي: …', skill: 'until', no: { 'Sabahtan beri konuştular.': ['That is “since the morning”.', 'هذه «منذ الصباح».'], 'Sabah konuştular.': ['That is “in the morning”.', 'هذه «في الصباح».'] } }]] },
  { h: ['by the time; rather than', 'قبل أن؛ بدلًا من أن'],
    p: [['Sen gelene kadar bitiririm: I’ll finish by the time you come. And as advice: Ona yazana kadar ara! Rather than write, call: it is quicker.', '‏Sen gelene kadar bitiririm: سأنهي قبل أن تأتي. وكنصيحة: ‏Ona yazana kadar ara!‎ بدل أن تكتب له اتصل، فهذا أسرع.']],
    check: [['mc', '“Otobüs bekleyene kadar yürü!” The speaker thinks …', [['walking is better', 'المشي أفضل'], ['the bus is better', 'الحافلة أفضل'], ['you should wait and then walk', 'عليك أن تنتظر ثم تمشي']], 0, 'The easier way comes second.', 'الطريقة الأسهل تأتي ثانيًا.', { plain: true, pr: '\u200e“Otobüs bekleyene kadar yürü!”\u200e يرى المتكلم أن …', skill: 'time', no: { 'the bus is better': ['He tells you to walk.', 'يطلب منك أن تمشي.'], 'you should wait and then walk': ['Here it is advice: do B, not A.', 'هنا نصيحة: افعل الثاني لا الأول.'] } }]] },
  { h: ['until, as long as, as soon as', 'حتى، ما دام، ما إن'],
    p: [['gelene kadar: the coming is the end. burada olduğu sürece: during all that time. gelir gelmez: the coming is the beginning.', '‏gelene kadar: المجيء هو النهاية. ‏burada olduğu sürece: طوال ذلك الوقت. ‏gelir gelmez: المجيء هو البداية.']],
    check: [['mc', 'Doktor “___ kadar evde kalın” dedi.', ['İyileşene', 'İyileşir iyileşmez', 'İyileştiğiniz'], 0, 'Getting well is the end.', 'الشفاء هو النهاية.', { skill: 'time', no: { 'İyileşir iyileşmez': ['That does not go with kadar.', 'لا تأتي مع kadar.'], 'İyileştiğiniz': ['That goes with sürece.', 'هذه مع sürece.'] } }]] }
],
graded: [
  { h: ['1. Until', '1. حتى'], ex: [['Güneş batana kadar yürüdük.', 'We walked until the sun set.', 'مشينا حتى غربت الشمس.'], ['Doyuncaya kadar yedik.', 'We ate until we were full.', 'أكلنا حتى شبعنا.'], ['Sen dönene kadar kedine ben bakarım.', 'I’ll look after your cat until you come back.', 'سأعتني بقطتك حتى تعود.']] },
  { h: ['2. Not until', '2. ليس حتى'], ex: [['Ödevin bitene kadar dışarı çıkma.', 'Don’t go out until your homework is finished.', 'لا تخرج حتى ينتهي واجبك.'], ['O arayana kadar uyuyamadım.', 'I couldn’t sleep until she called.', 'لم أستطع النوم حتى اتصلت.']] },
  { h: ['3. Questions', '3. أسئلة'], ex: [['Ben gelene kadar bekler misin?', 'Will you wait until I come?', 'هل تنتظر حتى آتي؟'], ['Ne zamana kadar buradasınız?', 'Until when are you here?', 'إلى متى أنتم هنا؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Müze kaça kadar açık?', 'Until what time is the museum open?', 'حتى أي ساعة المتحف مفتوح؟'], ['— Altıya kadar. Biz varana kadar kapanır.', 'Until six. By the time we get there it will be closed.', 'حتى السادسة. سيغلق قبل أن نصل.'], ['— O zaman müzeye koşana kadar sahilde yürüyelim.', 'Then rather than run to the museum let’s walk on the beach.', 'إذن بدل أن نركض إلى المتحف لنمشِ على الشاطئ.'], ['— Harika fikir!', 'Great idea!', 'فكرة رائعة!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Vapur gözden kayboluncaya kadar iskelede durup el salladık.', 'We stood on the pier and waved until the ferry was out of sight.', 'وقفنا على الرصيف نلوّح حتى غابت العبّارة عن الأنظار.'], ['Yaşlı kaptan, son yolcu inene kadar gemisinden ayrılmadı.', 'The old captain didn’t leave his ship until the last passenger had got off.', 'لم يغادر القبطان العجوز سفينته حتى نزل آخر راكب.']] }
],
later: ['bekleyen adam, the man who is waiting: the same -(y)An without kadar describes a person. That is Unit 4.', '‏bekleyen adam الرجل الذي ينتظر: ‎-(y)An نفسها بلا kadar تصف شخصًا. هذا في الوحدة 4.', [['bekle', 's', 'wait', 'ينتظر'], ['yen', 'n', 'who', 'الذي'], [' adam', 's', 'man', 'رجل']]],
coreNote: ['Words for travel writing. The words about pilgrimage help you in museums and old towns.', 'كلمات لأدب الرحلات. وكلمات الحج تفيدك في المتاحف والمدن القديمة.'],
core: [
  { h: ['Places', 'أماكن'], w: [['yarımada', [['yarımadada', 'on the peninsula', 'في شبه الجزيرة']], [['Datça Yarımadası', 'the Datça peninsula', 'شبه جزيرة داتشا']]], ['harabe', [['harabeler', 'ruins', 'أطلال']], [['eski bir harabe', 'an old ruin', 'أطلال قديمة']]], ['patika', [['patikadan', 'along the path', 'عبر الدرب']], [['dar bir patika', 'a narrow path', 'درب ضيق']]]] },
  { h: ['Looking and telling', 'النظر والسرد'], w: [['izlenim', [['izlenimlerim', 'my impressions', 'انطباعاتي']], [['ilk izlenim', 'the first impression', 'الانطباع الأول']]], ['gözlem', [['gözlemledi', 'he observed', 'راقب']], [['gözlem yapmak', 'to observe', 'يراقب']]], ['betimlemek', [['betimledi', 'she described', 'وصفت']], [['bir manzarayı betimlemek', 'to describe a view', 'وصف منظر']]]] },
  { h: ['Faith and history', 'الدين والتاريخ'], w: [['hac', [['hacca', 'to the pilgrimage', 'إلى الحج']], [['hacca gitmek', 'to go on pilgrimage', 'الذهاب إلى الحج']]], ['hacı', [['hacılar', 'pilgrims', 'حجاج']], [['hacıları karşılamak', 'to welcome the pilgrims', 'استقبال الحجاج']]], ['keselemek', [['kese', 'bath glove', 'كيس الحمّام']], [['hamamda keselemek', 'to scrub in the hamam', 'الفرك في الحمّام']]]] }
],
extra: [['gözden kaybolmak', 'to disappear from sight', 'يغيب عن الأنظار'], ['doymak', 'to be full, to have had enough', 'يشبع'], ['dinmek', 'to stop (rain, pain)', 'يتوقف'], ['ıssız', 'deserted', 'مهجور'], ['koy', 'bay', 'خليج'], ['çoban', 'shepherd', 'راعٍ'], ['manzara', 'view', 'منظر'], ['koku', 'smell', 'رائحة']],
guided: [
  ['match', [['gelene kadar', 'until he comes · حتى يأتي'], ['geldiği sürece', 'as long as he comes · ما دام يأتي'], ['gelir gelmez', 'as soon as he comes · ما إن يأتي'], ['geldikçe', 'the more he comes · كلما جاء'], ['geleli', 'since he came · منذ أتى']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['suf', 'Bebek uyu___ kadar şarkı söyledim.', 'yana', ['yana', 'yene', 'ana', 'yunca'], 'uyu ends in u: y + ana.', 'تنتهي uyu بـ u: ‏y + ana.', { stem: 'uyu', skill: 'until', hint: ['Two vowels meet.', 'تلتقي حركتان.'], see: ['Güneş batana kadar yürüdük.', 'We walked until the sun set.', 'مشينا حتى غربت الشمس.'], no: { 'yunca': ['Before kadar: uyuyuncaya.', 'قبل kadar: ‏uyuyuncaya.'] } }],
  ['mc', 'Ben ___ kadar sofrayı hazırla.', ['gelene', 'geldiğim', 'gelirken'], 0, 'gel-ene kadar.', 'أضف ‎-ene إلى gel.', { skill: 'until', hint: ['Which form stands before kadar?', 'أي صيغة تقف قبل kadar؟'], no: { 'geldiğim': ['That goes with sürece.', 'هذه مع sürece.'], 'gelirken': ['That stands without kadar.', 'هذه تأتي بلا kadar.'] } }],
  ['order', 'Son yolcu inene kadar kaptan gemide kaldı.', 'The captain stayed on the ship until the last passenger got off.', 'بقي القبطان على السفينة حتى نزل آخر راكب.', { hint: ['The end point first.', 'نقطة النهاية أولًا.'] }],
  ['fill', 'Misafirler gidince___ kadar gülümsedi.', 'ye', 'case before kadar', 'gidince-ye kadar.', 'gidince-ye kadar.', { stem: 'gidince', skill: 'until', hint: ['The same case as in akşama kadar.', 'الحالة نفسها كما في akşama kadar.'] }],
  ['mc', 'Karanlık ___ yürüyebiliriz. (hava hâlâ aydınlık)', ['olana kadar', 'olduğu sürece', 'olur olmaz'], 0, 'Darkness is the end.', 'الظلام هو النهاية.', { skill: 'time', hint: ['When must you stop?', 'متى يجب أن تتوقفوا؟'], no: { 'olduğu sürece': ['Then you walk only in the dark.', 'عندها تمشون في الظلام فقط.'], 'olur olmaz': ['Then you begin in the dark.', 'عندها تبدؤون في الظلام.'] } }],
  ['fill', 'Evi temizle___ kadar akşam oldu.', 'yene|yinceye', 'by the time', 'temizle-yene kadar.', 'temizle-yene kadar.', { skill: 'time', hint: ['temizle ends in a vowel.', 'تنتهي temizle بحركة.'] }],
  ['mc', 'Asansör çok yavaş. Arkadaşına ne dersin?', ['Asansör bekleyene kadar merdivenden çıkalım.', 'Merdivenden çıkana kadar asansör bekleyelim.', 'Asansör beklediğimiz sürece çıkalım.'], 0, 'The easier way second.', 'الطريقة الأسهل ثانيًا.', { skill: 'time', hint: ['What do you recommend? It comes last.', 'ماذا تنصح؟ يأتي أخيرًا.'], no: { 'Merdivenden çıkana kadar asansör bekleyelim.': ['That recommends the slow lift.', 'هذه تنصح بالمصعد البطيء.'], 'Asansör beklediğimiz sürece çıkalım.': ['Waiting and climbing at the same time?', 'الانتظار والصعود معًا؟'] } }]
],
practice: [
  ['do', 'Join them with -(y)AnA kadar', 'اربطهما بـ ‎-(y)AnA kadar', 'Tren geldi. O zamana kadar kitap okudum.', 'Tren gelene kadar kitap okudum.|Ben tren gelene kadar kitap okudum.|Tren gelinceye kadar kitap okudum.', 'gel-ene kadar.', 'gel-ene kadar.', { skill: 'until' }],
  ['do', 'Say it with the other “until” form', 'قلها بصيغة «حتى» الأخرى', 'Ders bitene kadar konuşmadık.', 'Ders bitinceye kadar konuşmadık.|Biz ders bitinceye kadar konuşmadık.', 'bit-ince-ye kadar.', 'bit-ince-ye kadar.', { skill: 'until' }],
  ['do', 'Say it as in everyday speech', 'قلها كما في الكلام اليومي', 'Akşama dek bekledik.', 'Akşama kadar bekledik.|Biz akşama kadar bekledik.', 'dek = kadar.', '‏dek تعني kadar.', { skill: 'until' }],
  ['fill', 'Sen gör___ kadar bu sırrı saklayacağım.', 'ene', 'until', 'gör-ene.', 'gör-ene.', { stem: 'gör', skill: 'until' }],
  ['fill', 'Yorul___ kadar dans ettik.', 'ana|uncaya', 'until', 'yorul-ana.', 'yorul-ana.', { skill: 'until' }],
  ['tr', 'Wait until I come. (sen)', 'انتظر حتى آتي.', 'Ben gelene kadar bekle.|Gelene kadar bekle.|Ben gelinceye kadar bekle.', { skill: 'until' }],
  ['tr', 'We ate until we were full.', 'أكلنا حتى شبعنا.', 'Doyana kadar yedik.|Doyuncaya kadar yedik.|Biz doyana kadar yedik.', { skill: 'until' }],
  ['tr', 'I’ll finish by the time you come back. (sen)', 'سأنهي قبل أن تعود.', 'Sen dönene kadar bitiririm.|Sen dönene kadar bitireceğim.|Dönene kadar bitiririm.|Sen gelene kadar bitiririm.', { skill: 'time' }],
  ['fix', 'Sen aradın kadar uyumadım.', 'Sen arayana kadar uyumadım.', 'ara-yana kadar.', 'ara-yana kadar.', { skill: 'until' }],
  ['fix', 'Kar dininceden kadar evde kaldık.', 'Kar dininceye kadar evde kaldık.', 'kadar wants -(y)A.', '‏kadar تطلب ‎-(y)A.', { skill: 'until' }],
  ['build', 'yağmur / dur- / biz / müze / kal- (-(y)AnA kadar, geçmiş)', 'Yağmur durana kadar müzede kaldık.|Yağmur durana kadar biz müzede kaldık.|Biz yağmur durana kadar müzede kaldık.', 'The rain kept you in the museum.', 'أبقاكم المطر في المتحف.', { skill: 'until' }]
],
dictation: [['Güneş batana kadar yürüdük.', 'We walked until the sun set.', 'مشينا حتى غربت الشمس.'], ['Ben gelene kadar bekle.', 'Wait until I come.', 'انتظر حتى آتي.'], ['Doyuncaya kadar yedik.', 'We ate until we were full.', 'أكلنا حتى شبعنا.']],
readMore: [
  ['mc', 'Why does the writer count the third photograph, although she never took it?', [['She saw that moment best', 'لأنها رأت تلك اللحظة أفضل'], ['Her camera broke', 'تعطلت الكاميرا'], ['The couple sent it to her', 'أرسلها إليها الزوجان']], 0, 'She watched until they were out of sight.', 'نظرت حتى غابا عن العين.', { plain: true, pr: 'لماذا تعدّ الكاتبة الصورة الثالثة مع أنها لم تلتقطها؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', 'görmek and bakmak: which one needs time in this text?', ['görmek', 'bakmak', 'ikisi de hayır'], 0, 'bakmak is quick; to see (görmek) one must sit and wait.', '‏bakmak سريعة؛ أما görmek فتحتاج الجلوس والانتظار.', { pr: '‏görmek و bakmak: أيهما يحتاج وقتًا في هذا النص؟', ask: ['A word in its context', 'كلمة في سياقها'] }]
],
summary: { task: ['Close the text. Describe the three photographs in five sentences, with two “until” forms.', 'أغلق النص. صف الصور الثلاث في خمس جمل مع صيغتين من «حتى».'], model: 'Birinci fotoğrafta bir çoban var, gülüyor. Yazar keçiler dönene kadar onunla konuştu. İkinci fotoğrafta eski bir liman kapısı var. Taşlar turuncu olana kadar bir saat bekledi. Üçüncü fotoğrafı çekmedi, yaşlı çifti sadece izledi.' },
mission: { title: ['One place, one hour', 'مكان واحد، ساعة واحدة'], task: ['Go to a place near you and sit there without your phone. What did you see, hear and smell? Tell it, then write it.', 'اذهب إلى مكان قريب واجلس فيه دون هاتفك. ماذا رأيت وسمعت وشممت؟ احكِه ثم اكتبه.'],
  steps: [['The place and the time', 'المكان والوقت'], ['One thing you saw, one you heard, one you smelled', 'شيء رأيته وشيء سمعته وشيء شممته'], ['Two “until” forms', 'صيغتان من «حتى»'], ['One change you noticed: gittikçe or -DIkçA', 'تغيّر لاحظته: ‏gittikçe أو ‎-DIkçA'], ['The last picture in your head', 'آخر صورة في ذهنك']],
  model: 'Saat yedi, mahallenin parkı. Bir banka oturdum ve hava kararana kadar kalkmadım. Önce çocukların sesi vardı, anneleri çağırınca park gittikçe sessizleşti. Yakındaki fırından sıcak ekmek kokusu geliyordu. Karşımda yaşlı bir adam satranç oynuyordu, ama karşısında kimse yoktu. Merak ettim. Lambalar yanana kadar bekledim; sonra bir kadın geldi, gülümseyip oturdu ve beyaz bir taşı oynattı. Eve dönünce ilk işim annemi aramak oldu.' },
aloud: ['Güneş batana kadar bekleyelim.', 'Ben gelene kadar bekle.', 'Doyuncaya kadar yedik.', 'Otobüs bekleyene kadar yürüyelim!'],
auto: { min: 65, need: [['any', 2, 'kadar|dek|değin', 'kadar / dek twice', 'kadar / dek مرتين'], ['any', 1, 'gittikçe|dıkça|dikçe|dukça|dükçe|tıkça|tikçe|tukça|tükçe', 'gittikçe or -DIkçA', 'gittikçe أو ‎-DIkçA']] },
slips: [
  { who: 'ar', bad: 'Kadar sen gelirsin, beklerim.', good: 'Sen gelene kadar beklerim.', why: ['“Ḥattā” comes first in Arabic, kadar last in Turkish.', '«حتى» تأتي أولًا في العربية، و kadar أخيرًا في التركية.'] },
  { who: 'en', bad: 'Sen gelmeyene kadar beklerim.', good: 'Sen gelene kadar beklerim.', why: ['No “not” is needed here.', 'لا حاجة إلى النفي هنا.'] },
  { who: 'all', bad: 'bitince kadar', good: 'bitinceye kadar', why: ['kadar wants -yA.', '‏kadar تطلب ‎-yA.'] },
  { who: 'all', bad: 'geldim kadar', good: 'ben gelene kadar', why: ['No tense and no person before kadar.', 'لا زمن ولا شخص قبل kadar.'] }
],
test: [
  ['suf', 'Anne dön___ kadar çocuklar uyumadı.', 'ene', ['ene', 'ana', 'yene', 'ünce'], 'dön: ö → e.', 'dön: حركة ö ← ‏e.', { stem: 'dön', skill: 'until', no: { 'ünce': ['Before kadar: dönünceye.', 'قبل kadar: ‏dönünceye.'] } }],
  ['mc', 'Sorunu ___ kadar masadan kalkmadı.', ['çözünceye', 'çözünce', 'çözerken'], 0, 'çöz-ünce-ye.', 'أضف ‎-ye بعد çözünce.', { skill: 'until' }],
  ['mc', 'Ateşin ___ kadar yataktan çıkma!', ['düşene', 'düştüğü', 'düşer düşmez'], 0, 'The end of the fever ends the rest.', 'نهاية الحمى تنهي الراحة.', { skill: 'time' }],
  ['mc', '“Mektup yazana kadar telefon et!” What is the advice?', [['Call', 'اتصل'], ['Write', 'اكتب'], ['Do both', 'افعل الاثنين']], 0, 'The second idea is the better one.', 'الفكرة الثانية هي الأفضل.', { plain: true, pr: '\u200e“Mektup yazana kadar telefon et!”\u200e ما النصيحة؟', skill: 'time' }],
  ['fill', 'Kapı açılınca___ kadar kimse konuşmadı.', 'ya', 'case before kadar', 'açılınca-ya.', 'açılınca-ya.', { stem: 'açılınca', skill: 'until' }],
  ['do', 'Join them with -(y)AnA kadar', 'اربطهما بـ ‎-(y)AnA kadar', 'Su kaynadı. O zamana kadar bekledim.', 'Su kaynayana kadar bekledim.|Ben su kaynayana kadar bekledim.|Su kaynayıncaya kadar bekledim.', 'kayna-yana.', 'kayna-yana.', { skill: 'until' }],
  ['tr', 'Until when is the museum open?', 'حتى متى المتحف مفتوح؟', 'Müze ne zamana kadar açık?|Müze saat kaça kadar açık?|Müze kaça kadar açık?', { skill: 'time' }],
  ['tr', 'I didn’t sleep until you called. (sen)', 'لم أنم حتى اتصلت.', 'Sen arayana kadar uyumadım.|Arayana kadar uyumadım.|Sen arayıncaya kadar uyumadım.', { skill: 'until' }],
  ['fix', 'Otobüs gelen kadar konuştuk.', 'Otobüs gelene kadar konuştuk.', 'gel-en-e kadar.', 'gel-en-e kadar.', { skill: 'until' }],
  ['fix', 'Sen gelmeyene kadar yemeğe başlamayız.', 'Sen gelene kadar yemeğe başlamayız.', 'The “not” is only in the main verb.', 'النفي في الفعل الرئيسي فقط.', { skill: 'time' }]
],
recall: [['We walked until the sun set.', 'مشينا حتى غربت الشمس.', 'Güneş batana kadar yürüdük.'], ['Wait until I come. (sen)', 'انتظر حتى آتي.', 'Ben gelene kadar bekle.'], ['We ate until we were full.', 'أكلنا حتى شبعنا.', 'Doyana kadar yedik.'], ['I’ll finish by the time you come back. (sen)', 'سأنهي قبل أن تعود.', 'Sen dönene kadar bitiririm.'], ['until morning (written)', 'حتى الصباح (في الكتابة)', 'sabaha dek'], ['the first impression', 'الانطباع الأول', 'ilk izlenim'], ['a narrow path', 'درب ضيق', 'dar bir patika']],
skills: { until: ['the form', 'الصيغة'], time: ['the right “time” word', 'أداة الزمن المناسبة'] }
});
