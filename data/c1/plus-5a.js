/* C1 · 5A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-5a', {
tag: 'c1-ki', min: 95, sittings: 3,
can: [['Say “so … that …”', 'أن تقول «… لدرجة أن …»'], ['Complain softly: ki at the end', 'أن تعاتب بلطف: ‏ki في الآخر'], ['Write ki correctly: joined or apart', 'أن تكتب ki صحيحًا: متصلة أو منفصلة'], ['Review a film', 'أن تكتب مراجعة فيلم']],
warm: [
  ['b2-da', ['fix', 'Bende geliyorum.', 'Ben de geliyorum.', 'me too: apart.', 'أنا أيضًا: منفصلة.']],
  ['a1-ki', ['mc', 'Benim çantam mavi, ___ kırmızı.', ['seninki', 'senin ki', 'sen ki'], 0, 'yours: one word.', 'خاصتك: كلمة واحدة.', { no: { 'senin ki': ['This ki is an ending: joined.', 'هذه لاحقة: متصلة.'], 'sen ki': ['That is “you who …”.', 'هذه «أنت الذي …».'] } }]],
  ['c1-zira', ['tr', 'Frankly I didn’t like it.', 'بصراحة لم يعجبني.', 'Açıkçası beğenmedim.|Açıkçası sevmedim.|Doğrusu beğenmedim.']]
],
intro: {
  title: 'O kadar korkunçtu ki …', en: 'It was so frightening that …', ar: 'كان مخيفًا لدرجة أن …',
  scene: ['After the film. Tomás has eaten all the popcorn, his own and Defne’s.', 'بعد الفيلم. أكل توماس كل الفشار، فشاره وفشار دفنه.'],
  lines: [
    ['Tomás', 'Film o kadar korkunçtu ki gözlerimi açamadım!', 'The film was so frightening that I couldn’t open my eyes!', 'كان الفيلم مخيفًا لدرجة أنني لم أستطع فتح عينيّ!'],
    ['Defne', 'O bir çizgi filmdi Tomás. Üstelik ağlayan sendin.', 'It was a cartoon, Tomás. And it was you who was crying.', 'كان فيلم كرتون يا توماس. وفوق ذلك أنت من كان يبكي.'],
    ['Tomás', 'Ben ki hiç ağlamam …', 'I, who never cry …', 'أنا الذي لا أبكي أبدًا …'],
    ['Defne', 'Biliyorum ki geçen hafta da ağladın. Reklama!', 'I know that you cried last week too. At an advert!', 'أعرف أنك بكيت الأسبوع الماضي أيضًا. على إعلان!'],
    ['Tomás', 'Ama o köpek eve dönüyordu … Beni anlamıyorsun ki!', 'But that dog was coming home … You just don’t understand me!', 'لكن ذلك الكلب كان يعود إلى البيت … أنت لا تفهمينني!'],
    ['Defne', 'Anlıyorum. Benim mısırım nerede? Seninki de bitmiş, benimki de.', 'I do. Where’s my popcorn? Yours is finished, and mine too.', 'بلى أفهمك. أين فشاري؟ خاصتك انتهى وخاصتي أيضًا.']
  ],
  notice: [
    ['mc', '“Beni anlamıyorsun ki!” What does ki add?', [['a complaint', 'عتابًا'], ['a question', 'سؤالًا'], ['a reason', 'سببًا']], 0, 'At the end: a little complaint.', 'في الآخر: عتاب صغير.', { plain: true, pr: '\u200e“Beni anlamıyorsun ki!”\u200e ماذا تضيف ki؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Mısırları kim yedi?', ['Tomás', 'Defne', 'Köpek'], 0, 'His own and hers.', 'فشاره وفشارها.']
  ]
},
rules: [
  { h: ['So … that: o kadar … ki', '… لدرجة أن: ‏o kadar … ki'],
    p: [['o kadar or öyle + quality + ki + result. O kadar yorgunum ki ayakta uyuyorum. The result may stay unsaid: Öyle yorgunum ki …', '‏o kadar أو öyle + صفة + ki + نتيجة. ‏O kadar yorgunum ki ayakta uyuyorum.‎ وقد تبقى النتيجة غير منطوقة: ‏Öyle yorgunum ki …']],
    check: [['mc', 'Çorba o kadar sıcaktı ___ dilimi yaktım.', ['ki', 'da', 'için'], 0, 'so hot that I …', 'ساخن لدرجة أنني …', { skill: 'so', no: { 'da': ['That is “too”.', 'هذه «أيضًا».'], 'için': ['After o kadar comes ki.', 'بعد o kadar تأتي ki.'] } }]] },
  { h: ['I know that …: biliyorum ki', 'أعرف أن …: ‏biliyorum ki'],
    p: [['Verb of knowing, saying, seeing + ki + a full sentence. Eminim ki gelecek. It adds weight; the everyday way is still geleceğinden eminim, geleceğini biliyorum.', 'فعل معرفة أو قول أو رؤية + ki + جملة كاملة. ‏Eminim ki gelecek.‎ تضيف ثقلًا، والصيغة اليومية تبقى ‏geleceğini biliyorum.']],
    pair: [['Haklı olduğunu biliyorum.', 'I know that you’re right.', 'أعرف أنك على حق.'], ['Biliyorum ki haklısın.', 'I do know that you’re right.', 'أعرف حقًا أنك على حق.']],
    check: [['mc', 'Unutma ___ yarın sınavın var.', ['ki', 'mi', 'da'], 0, 'Don’t forget that …', 'لا تنسَ أن …', { skill: 'so', no: { 'mi': ['That asks a question.', 'هذه للسؤال.'], 'da': ['That is “too”.', 'هذه «أيضًا».'] } }]] },
  { h: ['A sigh at the end: … ki!', 'تنهيدة في الآخر: ‏… ki!'],
    p: [['Nearly always after a negative: Bana sormadın ki! Param yok ki! It complains, or tells why something can’t be done. In a question it wonders: Nerede ki?', 'غالبًا بعد نفي: ‏Bana sormadın ki!‎ ‏Param yok ki!‎ تعاتب أو تبيّن لماذا لا يمكن. وفي السؤال تتساءل: ‏Nerede ki?']],
    check: [['mc', '“Neden aramadın?” — “Numaran yok ___!”', ['ki', 'da', 'mi'], 0, 'That’s why I couldn’t.', 'لهذا لم أستطع.', { skill: 'sigh', no: { 'da': ['No “too” here.', 'لا «أيضًا» هنا.'], 'mi': ['He answers, he doesn’t ask.', 'هو يجيب ولا يسأل.'] } }]] },
  { h: ['Ben ki …: I of all people', '‏Ben ki …: أنا بالذات'],
    p: [['Ben ki hiç ağlamam, o filmde ağladım: I, who never cry … And in admiration: Bir manzara ki ne manzara! What a view!', '‏Ben ki hiç ağlamam, o filmde ağladım:‎ أنا الذي لا أبكي أبدًا … وللإعجاب: ‏Bir manzara ki ne manzara!‎ يا له من منظر!']],
    check: [['mc', '___ her gün koşarım, bugün merdivende yoruldum.', ['Ben ki', 'Benki', 'Benimki'], 0, 'I, who run every day …', 'أنا الذي أركض كل يوم …', { skill: 'sigh', no: { 'Benki': ['This ki stands apart.', 'هذه ki منفصلة.'], 'Benimki': ['That is “mine”.', 'هذه «خاصتي».'] } }]] },
  { h: ['Joined or apart?', 'متصلة أم منفصلة؟'],
    p: [['Ending -ki, joined: evdeki, benimki, dünkü. Word ki, apart: duydum ki. Seven old friends are joined: belki, çünkü, sanki, oysaki, mademki, hâlbuki, meğerki.', 'اللاحقة ‎-ki متصلة: ‏evdeki, benimki, dünkü. والكلمة ki منفصلة: ‏duydum ki. وسبع كلمات قديمة متصلة: ‏belki, çünkü, sanki, oysaki, mademki, hâlbuki, meğerki.']],
    check: [['mc', 'Which sentence is spelled correctly?', ['Sanki yağmur yağacak.', 'San ki yağmur yağacak.', 'Duydumki yağmur yağacak.'], 0, 'sanki is one of the seven.', '‏sanki من السبع المتصلة.', { pr: 'أي جملة إملاؤها صحيح؟', skill: 'spell', no: { 'San ki yağmur yağacak.': ['sanki is one word.', '‏sanki كلمة واحدة.'], 'Duydumki yağmur yağacak.': ['After a verb it stands apart.', 'بعد فعل تكون منفصلة.'] } }]] }
],
graded: [
  { h: ['1. So … that', '1. لدرجة أن'], ex: [['O kadar güldük ki ağladık.', 'We laughed so much that we cried.', 'ضحكنا لدرجة أننا بكينا.'], ['Öyle yorgunum ki …', 'I’m so tired …', 'أنا متعب جدًا …'], ['Oda o kadar küçüktü ki yatak kapıyı kapatıyordu.', 'The room was so small that the bed blocked the door.', 'كانت الغرفة صغيرة لدرجة أن السرير كان يسد الباب.']] },
  { h: ['2. That', '2. أن'], ex: [['Eminim ki beğeneceksin.', 'I’m sure that you’ll like it.', 'أنا متأكد أنه سيعجبك.'], ['Duydum ki evlenmişsin.', 'I hear that you’ve got married.', 'سمعت أنك تزوجت.']] },
  { h: ['3. The sigh; I of all people', '3. التنهيدة؛ أنا بالذات'], ex: [['Bana sormadın ki!', 'But you didn’t ask me!', 'لكنك لم تسألني!'], ['Ben ki geç kalmam, bugün geç kaldım.', 'I, who am never late, was late today.', 'أنا الذي لا أتأخر، تأخرت اليوم.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Film nasıldı?', 'How was the film?', 'كيف كان الفيلم؟'], ['— O kadar güzeldi ki iki kez izledim.', 'So good that I watched it twice.', 'جميل لدرجة أنني شاهدته مرتين.'], ['— Sonu nasıl bitiyor?', 'How does it end?', 'كيف ينتهي؟'], ['— Bilmiyorum ki! İkisinde de uyumuşum.', 'I’ve no idea! I fell asleep both times.', 'لا أدري! نمت في المرتين.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Kamera öyle bir yerde durur ki, neyi göstermediğini ancak filmden çıkınca fark ederiz.', 'The camera stands in such a place that we notice what it doesn’t show only when we leave the film.', 'تقف الكاميرا في مكان لا ندرك معه ما لا تُظهره إلا بعد خروجنا من الفيلم.'], ['Şunu öğrendim ki insan, en çok kendi hikâyesini anlatan filmde susar.', 'I have learned that people fall most silent at the film that tells their own story.', 'تعلمت أن الإنسان يصمت أكثر ما يصمت أمام الفيلم الذي يحكي قصته هو.']] }
],
coreNote: ['Words for talking about films and what they do.', 'كلمات للحديث عن الأفلام وتأثيرها.'],
core: [
  { h: ['Praise and influence', 'المدح والتأثير'], w: [['müthiş', [['müthişti', 'it was terrific', 'كان رائعًا']], [['müthiş bir oyunculuk', 'tremendous acting', 'تمثيل مذهل']]], ['ilham almak', [['ilham almış', 'he was inspired', 'استلهم']], [['gerçek bir olaydan ilham almak', 'to be inspired by a true event', 'استلهام حدث حقيقي']]], ['çığır açmak', [['çığır açtı', 'it broke new ground', 'فتح آفاقًا جديدة']], [['çığır açan bir film', 'a groundbreaking film', 'فيلم رائد']]]] },
  { h: ['Looking critically', 'النظرة النقدية'], w: [['propaganda', [['propagandası', 'its propaganda', 'دعايته']], [['propaganda filmi', 'a propaganda film', 'فيلم دعائي']]], ['bağlam', [['bağlamında', 'in its context', 'في سياقه']], [['sözü bağlamından koparmak', 'to take words out of context', 'اقتطاع الكلام من سياقه']]], ['olgu', [['olgular', 'facts', 'حقائق']], [['olgu ile yorumu ayırmak', 'to separate fact and opinion', 'الفصل بين الحقيقة والرأي']]], ['yansımak', [['yansıyor', 'it is reflected', 'ينعكس']], [['perdeye yansımak', 'to be reflected on the screen', 'الانعكاس على الشاشة']]], ['yöneltmek', [['yöneltti', 'he directed it at', 'وجّه']], [['bir soru yöneltmek', 'to put a question to someone', 'توجيه سؤال']]]] },
  { h: ['An evening out', 'سهرة'], w: [['gala', [['galada', 'at the premiere', 'في العرض الأول']], [['filmin galası', 'the film’s premiere', 'العرض الأول للفيلم']]], ['smokin', [['smokini', 'his dinner jacket', 'بدلته الرسمية']], [['smokin giymek', 'to wear a dinner jacket', 'ارتداء بدلة السهرة']]], ['versiyon', [['eski versiyonu', 'its old version', 'نسخته القديمة']], [['yeni bir versiyon', 'a new version', 'نسخة جديدة']]]] }
],
extra: [['o kadar … ki', 'so … that', '… لدرجة أن'], ['öyle … ki', 'so … that', '… لدرجة أن'], ['eminim ki', 'I’m sure that', 'أنا متأكد أن'], ['perde', 'screen; curtain', 'شاشة؛ ستارة'], ['seyirci', 'audience, viewer', 'مشاهد، جمهور'], ['yönetmen', 'director', 'مخرج'], ['sahne', 'scene; stage', 'مشهد؛ خشبة المسرح'], ['makinist', 'projectionist', 'مشغّل آلة العرض']],
guided: [
  ['match', [['O kadar yoruldum ki …', 'I got so tired that … · تعبت لدرجة أن …'], ['Eminim ki …', 'I’m sure that … · أنا متأكد أن …'], ['Sormadın ki!', 'But you didn’t ask! · لكنك لم تسأل!'], ['Ben ki …', 'I of all people … · أنا بالذات …'], ['benimki', 'mine · خاصتي']], 'Match the ki with its job.', 'صل ki بوظيفتها.'],
  ['mc', 'Salon o kadar doluydu ___ yerde oturduk.', ['ki', 'çünkü', 'de'], 0, 'so full that …', 'ممتلئة لدرجة أن …', { skill: 'so', hint: ['o kadar is waiting for a partner.', '‏o kadar تنتظر شريكتها.'], see: ['O kadar güldük ki ağladık.', 'We laughed so much that we cried.', 'ضحكنا لدرجة أننا بكينا.'], no: { 'çünkü': ['Sitting on the floor is the result.', 'الجلوس على الأرض هو النتيجة.'], 'de': ['That is “too”.', 'هذه «أيضًا».'] } }],
  ['fill', 'Rüzgâr o ___ kuvvetliydi ki şemsiyem uçtu.', 'kadar', 'so … that', 'o kadar … ki.', '‏o kadar … ki: لدرجة أن.', { skill: 'so', hint: ['The first half of the pair', 'النصف الأول من الثنائي'] }],
  ['order', 'Eminim ki bu filmi sen de seveceksin.', 'I’m sure that you’ll love this film too.', 'أنا متأكد أنك ستحب هذا الفيلم أيضًا.', { hint: ['Eminim ki, then a full sentence.', '‏Eminim ki ثم جملة كاملة.'] }],
  ['mc', '“Bana yardım et!” — “Ellerim boş değil ___!”', ['ki', 'da', 'mi'], 0, 'I can’t, you see.', 'لا أستطيع كما ترى.', { skill: 'sigh', hint: ['After a “no”, a sigh.', 'بعد النفي تنهيدة.'], no: { 'da': ['No “too” here.', 'لا «أيضًا» هنا.'], 'mi': ['It is an answer.', 'هذا جواب.'] } }],
  ['mc', 'Hangisi doğru yazılmış?', ['Dünkü maç güzeldi.', 'Dün ki maç güzeldi.', 'Dünki maç güzeldi.'], 0, 'An ending, joined, with ü.', 'لاحقة متصلة مع ü.', { skill: 'spell', hint: ['“yesterday’s”: ending or word?', '«مباراة أمس»: لاحقة أم كلمة؟'], no: { 'Dün ki maç güzeldi.': ['It is an ending: joined.', 'هي لاحقة: متصلة.'], 'Dünki maç güzeldi.': ['After dün and gün it is -kü.', 'بعد dün و gün تكون ‎-kü.'] } }],
  ['fill', 'Ben ___ herkese güvenirim, ona güvenemedim.', 'ki', 'I of all people', 'Ben ki …, apart.', '‏Ben ki …‎ منفصلة.', { skill: 'sigh', hint: ['Two letters, standing alone', 'حرفان مستقلان'] }],
  ['mc', 'Film eleştirisi. Hangisi sonu ele vermez?', ['Son sahne o kadar sessiz ki kalbinizi duyuyorsunuz.', 'Sonunda kadın ölüyor.', 'Katil komşu çıkıyor.'], 0, 'It makes us curious and keeps the secret.', 'تثير الفضول وتحفظ السر.', { skill: 'so', hint: ['Would you still want to see the film?', 'هل ستظل ترغب في مشاهدة الفيلم؟'], no: { 'Sonunda kadın ölüyor.': ['Now nobody needs to go.', 'الآن لا داعي لأن يذهب أحد.'], 'Katil komşu çıkıyor.': ['The secret is out!', 'انكشف السر!'] } }]
],
practice: [
  ['do', 'Join them: o kadar … ki', 'اربطهما: ‏o kadar … ki', 'Kahve sıcaktı. İçemedim.', 'Kahve o kadar sıcaktı ki içemedim.', 'o kadar sıcaktı ki …', '‏o kadar sıcaktı ki …', { skill: 'so' }],
  ['do', 'Join them: öyle … ki', 'اربطهما: ‏öyle … ki', 'Kız güzel şarkı söyledi. Herkes sustu.', 'Kız öyle güzel şarkı söyledi ki herkes sustu.', 'öyle güzel … ki …', '‏öyle güzel … ki …', { skill: 'so' }],
  ['do', 'Add the sigh', 'أضف التنهيدة', 'Bana haber vermediniz!', 'Bana haber vermediniz ki!|Bana haber vermediniz ki.', 'ki at the end, apart.', '‏ki في الآخر منفصلة.', { skill: 'sigh' }],
  ['fill', 'Duvarda___ resim kimin?', 'ki', 'joined: the one on the wall', 'duvarda-ki.', 'duvarda-ki.', { skill: 'spell' }],
  ['fill', 'Gördüm ___ herkes aynı şeyden korkuyor.', 'ki', 'I saw that', 'gördüm ki: apart.', '‏gördüm ki منفصلة.', { skill: 'spell' }],
  ['tr', 'We laughed so much that we cried.', 'ضحكنا لدرجة أننا بكينا.', 'O kadar güldük ki ağladık.|O kadar çok güldük ki ağladık.|Öyle güldük ki ağladık.|Öyle çok güldük ki ağladık.', { skill: 'so' }],
  ['tr', 'But you didn’t ask me! (sen)', 'لكنك لم تسألني!', 'Bana sormadın ki!|Bana sormadın ki.|Ama bana sormadın ki!', { skill: 'sigh' }],
  ['tr', 'I’m sure that he’ll come. (ki)', 'أنا متأكد أنه سيأتي.', 'Eminim ki gelecek.|Eminim ki o gelecek.', { skill: 'so' }],
  ['fix', 'O kadar açım çünkü bir at yiyebilirim.', 'O kadar açım ki bir at yiyebilirim.', 'so hungry that: ki.', 'جائع لدرجة أن: ‏ki.', { skill: 'so' }],
  ['fix', 'Bel ki gelir, san ki gelmez.', 'Belki gelir, sanki gelmez.', 'belki, sanki: one word each.', '‏belki, sanki كلمة واحدة.', { skill: 'spell' }],
  ['build', 'film / o kadar / uzun / ki / iki kez / acık- (biz, geçmiş)', 'Film o kadar uzundu ki iki kez acıktık.', 'Say how long the film was.', 'قل كم كان الفيلم طويلًا.', { skill: 'so' }]
],
dictation: [['O kadar güldük ki ağladık.', 'We laughed so much that we cried.', 'ضحكنا لدرجة أننا بكينا.'], ['Bana sormadın ki!', 'But you didn’t ask me!', 'لكنك لم تسألني!'], ['Benimki evdeki masada.', 'Mine is on the table at home.', 'خاصتي على الطاولة التي في البيت.']],
readMore: [
  ['mc', '“Doğruların yalnızca birini gösterir.” According to Rıfat propaganda …', [['chooses one truth and hides the rest', 'تختار حقيقة وتخفي البقية'], ['always invents everything', 'تختلق كل شيء دائمًا'], ['shows no pictures', 'لا تعرض صورًا']], 0, 'What is left out also speaks.', 'ما يُترك خارجًا يتكلم أيضًا.', { plain: true, pr: '\u200e“Doğruların yalnızca birini gösterir.”\u200e الدعاية وفق رفعت …', ask: ['An idea in the text', 'فكرة في النص'] }],
  ['mc', 'Why is it so quiet after the last film?', [['The audience has seen itself', 'رأى الجمهور نفسه'], ['The sound is broken', 'تعطل الصوت'], ['Everybody has gone', 'غادر الجميع']], 0, 'Some saw their mother, some themselves.', 'بعضهم رأى أمه وبعضهم رأى نفسه.', { plain: true, pr: 'لماذا يسود الصمت بعد الفيلم الأخير؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Who is Rıfat, what does he say about the short films, and what did he show at the end? Use o kadar … ki once.', 'أغلق النص. مَن هو رفعت، وماذا يقول عن الأفلام القصيرة، وماذا عرض في النهاية؟ استخدم o kadar … ki مرة.'], model: 'Rıfat Usta altmış yıl sinemada makinistlik yapmış, ama hiçbir filmin sonunu rahat izleyememiş. Ona göre propaganda filmleri yalan söylemez, doğruların yalnızca birini gösterir. Sinema dijitale geçince eski makineyle son bir film göstermek istedi. Perdede altmış yılın seyircileri vardı. Salon o kadar sessizdi ki herkes kendini izliyordu.' },
mission: { title: ['Go and see it, or don’t', 'شاهدوه أو لا'], task: ['Review a film or a series: one strength, one weakness, no ending. Aloud in a minute first, then in writing.', 'راجع فيلمًا أو مسلسلًا: نقطة قوة ونقطة ضعف دون النهاية. بصوت عالٍ في دقيقة أولًا ثم كتابةً.'],
  steps: [['What it is about, in one sentence', 'عمّ يتحدث في جملة واحدة'], ['The strongest scene: o kadar … ki', 'أقوى مشهد: ‏o kadar … ki'], ['What is missing', 'ماذا ينقص'], ['You of all people: Ben ki …', 'أنت بالذات: ‏Ben ki …'], ['Your advice to the reader', 'نصيحتك للقارئ']],
  model: 'Son Durak, bir otobüs şoförünün son iş gününü anlatıyor. Filmde neredeyse hiçbir şey olmuyor; ama şoförün elleri direksiyonda o kadar yavaş duruyor ki emekliliğin ne olduğunu anlıyorsunuz. En güçlü sahne, boş otobüste tek başına düğmeye bastığı an. Zayıf yanı müzik: Üzülmemizi öyle çok istiyor ki insan üzülemiyor. Bir de karısını hiç görmüyoruz; o akşam evde kim bekliyordu, bilmiyoruz ki! Ben ki filmlerde hep saatime bakarım, bu kez durağımı kaçırdım. Yalnız gidin, ama dönüşte otobüse binin.' },
aloud: ['O kadar güldük ki ağladık.', 'Bana sormadın ki!', 'Eminim ki beğeneceksin.', 'Ben ki hiç ağlamam …'],
auto: { min: 65, need: [['any', 3, 'ki', 'ki three times', '‏ki ثلاث مرات'], ['any', 1, 'kadar|öyle', 'o kadar, öyle', '‏o kadar, öyle']] },
slips: [
  { who: 'ar', bad: 'Biliyorum o gelecek.', good: 'Biliyorum ki gelecek. / Geleceğini biliyorum.', why: ['“anna” must be heard: ki or the noun clause.', '«أنّ» لا بد من ظهورها: ‏ki أو الجملة الاسمية.'] },
  { who: 'en', bad: 'Çok yorgunum ki uyuyorum.', good: 'O kadar yorgunum ki uyuyorum.', why: ['so … that = o kadar … ki, not çok … ki.', '«لدرجة أن» = ‏o kadar … ki لا çok … ki.'] },
  { who: 'all', bad: 'Duydumki', good: 'Duydum ki', why: ['After a verb: apart.', 'بعد فعل: منفصلة.'] },
  { who: 'all', bad: 'senin ki', good: 'seninki', why: ['“yours”: joined.', '«خاصتك»: متصلة.'] }
],
test: [
  ['mc', 'Hava o kadar soğuktu ki ___.', ['göl dondu', 'yüzdük', 'çünkü kıştı'], 0, 'A fitting result.', 'نتيجة مناسبة.', { skill: 'so' }],
  ['mc', '“Anahtar bende değil ki!” The speaker …', [['explains why he can’t open', 'يبيّن لماذا لا يستطيع الفتح'], ['offers the key', 'يعرض المفتاح'], ['asks for the time', 'يسأل عن الوقت']], 0, 'So don’t ask me!', 'إذن لا تطلب مني!', { plain: true, pr: '\u200e“Anahtar bende değil ki!”\u200e المتكلم …', skill: 'sigh' }],
  ['mc', 'Hangisi doğru yazılmış?', ['Gördüm ki yanılmışım.', 'Gördümki yanılmışım.', 'Gör dümki yanılmışım.'], 0, 'After a verb: apart.', 'بعد فعل: منفصلة.', { skill: 'spell' }],
  ['mc', 'Hangisi doğru yazılmış?', ['Akşamki film kaçta?', 'Akşam ki film kaçta?', 'Akşamkü film kaçta?'], 0, 'An ending: joined.', 'لاحقة: متصلة.', { skill: 'spell' }],
  ['fill', 'Öyle bir rüya gördüm ___ uyanmak istemedim.', 'ki', 'such … that', 'öyle … ki.', '‏öyle … ki: لدرجة أن.', { skill: 'so' }],
  ['fill', 'Sen ___ her şeyi bilirsin, bunu nasıl bilmezsin?', 'ki', 'you of all people', 'Sen ki …', '‏Sen ki …‎: أنت بالذات.', { skill: 'sigh' }],
  ['do', 'Join them: o kadar … ki', 'اربطهما: ‏o kadar … ki', 'Yol karanlıktı. Hiçbir şey görmedik.', 'Yol o kadar karanlıktı ki hiçbir şey görmedik.', 'o kadar karanlıktı ki …', '‏o kadar karanlıktı ki …', { skill: 'so' }],
  ['tr', 'I hear that you’ve got married. (sen, ki)', 'سمعت أنك تزوجت.', 'Duydum ki evlenmişsin.', { skill: 'so' }],
  ['tr', 'The film was so long that I fell asleep. (uyumak)', 'كان الفيلم طويلًا لدرجة أنني نمت.', 'Film o kadar uzundu ki uyudum.|Film öyle uzundu ki uyudum.|Film o kadar uzundu ki uyuyakaldım.', { skill: 'so' }],
  ['fix', 'Odada ki lamba bozuk.', 'Odadaki lamba bozuk.', 'odadaki: joined.', '‏odadaki متصلة.', { skill: 'spell' }]
],
recall: [['We laughed so much that we cried.', 'ضحكنا لدرجة أننا بكينا.', 'O kadar güldük ki ağladık.'], ['But you didn’t ask me! (sen)', 'لكنك لم تسألني!', 'Bana sormadın ki!'], ['I’m sure that you’ll like it. (ki, sen)', 'أنا متأكد أنه سيعجبك.', 'Eminim ki beğeneceksin.'], ['I, who never cry, cried at that film.', 'أنا الذي لا أبكي أبدًا، بكيت في ذلك الفيلم.', 'Ben ki hiç ağlamam, o filmde ağladım.'], ['yesterday’s film', 'فيلم أمس', 'dünkü film'], ['to take words out of context', 'اقتطاع الكلام من سياقه', 'sözü bağlamından koparmak'], ['a groundbreaking film', 'فيلم رائد', 'çığır açan bir film']],
skills: { so: ['so … that; that', 'لدرجة أن؛ أن'], sigh: ['the sigh; I of all people', 'التنهيدة؛ أنا بالذات'], spell: ['joined or apart', 'متصلة أم منفصلة'] }
});
