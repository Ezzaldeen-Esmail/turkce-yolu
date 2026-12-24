/* C1 · 7A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-7a', {
tag: 'c1-mis-olan', min: 85, sittings: 3,
can: [['Show the time in “the one who …”', 'أن تُظهر الزمن في «الذي …»'], ['Say “that is just disappearing”', 'أن تقول «الذي يختفي الآن»'], ['Describe a picture in three steps', 'أن تصف صورة في ثلاث خطوات'], ['Discuss what art is', 'أن تناقش ما هو الفن']],
warm: [
  ['b2-an', ['fill', 'Kapıda bekle___ kadın kim?', 'yen', 'who is waiting', 'bekle-y-en.', 'bekle-y-en.', { stem: 'bekle' }]],
  ['a2-makta', ['mc', 'Tren şu anda istasyona ___. (duyuru)', ['girmektedir', 'girerdi', 'girse'], 0, 'An announcement: in progress.', 'إعلان: مستمر.', { no: { 'girerdi': ['That is an old habit.', 'هذه عادة قديمة.'], 'girse': ['That is “if it entered”.', 'هذه «لو دخل».'] } }]],
  ['c1-durumunda', ['fill', 'Yangın durumu___ asansöre binmeyiniz.', 'nda', 'in case of', 'durumu-nda.', '‏durumu-nda.']]
],
intro: {
  title: 'Bu ne resmi?', en: 'What is this a picture of?', ar: 'صورة ماذا هذه؟',
  scene: ['A new gallery in Beyoğlu. Bilal and Lina are standing in front of a large grey picture.', 'معرض جديد في بيوغلو. بلال ولينا يقفان أمام لوحة رمادية كبيرة.'],
  lines: [
    ['Lina', 'Ne görüyorsun?', 'What do you see?', 'ماذا ترى؟'],
    ['Bilal', 'Batmakta olan bir gemi. Yanında da kaçmış olan bir sandal.', 'A ship that is sinking. And next to it a boat that has got away.', 'سفينة تغرق. وبجانبها قارب قد نجا.'],
    ['Lina', 'Ben doğmakta olan bir güneş görüyorum.', 'I see a sun that is rising.', 'أنا أرى شمسًا تشرق.'],
    ['Görevli', 'Affedersiniz, o duvar henüz boyanmadı. Yarın asılacak olan tablo şu kutuda.', 'Excuse me, that wall hasn’t been painted yet. The picture that will be hung tomorrow is in that box.', 'عذرًا، ذلك الجدار لم يُدهن بعد. اللوحة التي ستُعلّق غدًا في ذلك الصندوق.'],
    ['Bilal', 'Yani bu … nem mi?', 'So this is … damp?', 'إذن هذه … رطوبة؟'],
    ['Lina', 'Bence en iyi eser buydu.', 'If you ask me, this was the best work.', 'برأيي كان هذا أفضل عمل.']
  ],
  notice: [
    ['mc', '“batmakta olan / kaçmış olan / asılacak olan”. What do the three show?', [['now, finished, still to come', 'الآن، منتهٍ، لم يأتِ بعد'], ['three persons', 'ثلاثة أشخاص'], ['three places', 'ثلاثة أماكن']], 0, 'The same olan, three times.', '‏olan نفسها وثلاثة أزمنة.', { plain: true, pr: '\u200e“batmakta olan / kaçmış olan / asılacak olan”.\u200e ماذا تُظهر الثلاث؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Gerçek tablo nerede?', ['Kutuda', 'Duvarda', 'Depoda çalınmış'], 0, '“Yarın asılacak olan tablo şu kutuda.”', '«… şu kutuda.» في ذلك الصندوق.']
  ]
},
rules: [
  { h: ['gelen says nothing about time', '‏gelen لا تقول شيئًا عن الزمن'],
    p: [['gelen adam: who came, or who is coming. If time matters, put a tense before olan: gelmiş olan, gelmekte olan, gelecek olan.', '‏gelen adam: الذي أتى أو الذي يأتي. وإن كان الزمن مهمًا فضع زمنًا قبل olan: ‏gelmiş olan, gelmekte olan, gelecek olan.']],
    pair: [['Yağan kar güzel.', 'The falling snow is beautiful. (no time)', 'الثلج المتساقط جميل. (دون زمن)'], ['Yağmakta olan kar yolları kapattı.', 'The snow that is falling right now has blocked the roads.', 'الثلج الذي يتساقط الآن أغلق الطرق.']],
    check: [['mc', 'Henüz ___ olan filmin biletleri tükendi!', ['başlamamış', 'başlamakta', 'başlayan'], 0, 'henüz: not yet begun.', '‏henüz: لم يبدأ بعد.', { skill: 'time', no: { 'başlamakta': ['That is “just beginning”.', 'هذه «يبدأ الآن».'], 'başlayan': ['Before olan stands a tense.', 'قبل olan يأتي زمن.'] } }]] },
  { h: ['Finished: okumuş olan', 'منتهٍ: ‏okumuş olan'],
    p: [['-mIş olan: Kitabı okumuş olanlar elini kaldırsın. No: henüz bitmemiş olan. You may drop olan before a noun: ödül almış film.', '‎-mIş olan: ‏Kitabı okumuş olanlar elini kaldırsın.‎ والنفي: ‏henüz bitmemiş olan. ويمكن حذف olan قبل اسم: ‏ödül almış film.']],
    check: [['mc', 'Bu soruyu daha önce ___ olanlar sussun!', ['çözmüş', 'çözecek', 'çözmekte'], 0, 'daha önce: finished.', '‏daha önce: منتهٍ.', { skill: 'time', no: { 'çözecek': ['That is still to come.', 'هذه لم تأتِ بعد.'], 'çözmekte': ['That is right now.', 'هذه الآن.'] } }]] },
  { h: ['In progress: büyümekte olan', 'مستمر: ‏büyümekte olan'],
    p: [['-mAktA olan: formal and vivid, in news and descriptions. Kaybolmakta olan bir sanat. Here olan must stay.', '‎-mAktA olan: رسمية وحية، في الأخبار والأوصاف. ‏Kaybolmakta olan bir sanat.‎ وهنا يجب أن تبقى olan.']],
    parts: [[[['büyü', 's', 'grow', 'ينمو'], ['mekte', 't', 'in progress', 'مستمر'], ['olan', 'n', 'that is', 'الذي'], ['çocuk', 's', 'child', 'طفل']], 'the child that is growing', 'الطفل الذي ينمو']],
    check: [['mc', 'Which one is wrong?', ['yaklaşmakta tren', 'yaklaşmakta olan tren', 'yaklaşan tren'], 0, 'After -mAktA olan must stay.', 'بعد ‎-mAktA يجب أن تبقى olan.', { pr: 'أيها خاطئ؟', skill: 'form', no: { 'yaklaşmakta olan tren': ['This one is complete.', 'هذه كاملة.'], 'yaklaşan tren': ['This one is fine; only the time is open.', 'هذه صحيحة والزمن مفتوح فقط.'] } }]] },
  { h: ['Still to come: açılacak olan', 'لم يأتِ بعد: ‏açılacak olan'],
    p: [['-(y)AcAk olan: Yarın konuşacak olan yazar benim hocam. Before a noun olan may go: yarın konuşacak yazar.', '‎-(y)AcAk olan: ‏Yarın konuşacak olan yazar benim hocam.‎ وقبل اسم يمكن حذف olan: ‏yarın konuşacak yazar.']],
    check: [['mc', 'Haftaya ___ olan sergi için gönüllü arıyoruz.', ['açılacak', 'açılmış', 'açılmakta'], 0, 'Next week: the future.', 'الأسبوع القادم: مستقبل.', { skill: 'time', no: { 'açılmış': ['That is finished.', 'هذه منتهية.'], 'açılmakta': ['That is right now.', 'هذه الآن.'] } }]] },
  { h: ['Three steps in front of a picture', 'ثلاث خطوات أمام لوحة'],
    p: [['1. What is there? Masada yarısı soyulmuş bir portakal var. 2. How is it made? Işık soldan geliyor. 3. What does it make you think? … gibi, sanki …, belki … Keep “I like it” for the end.', '1. ماذا يوجد؟ ‏Masada yarısı soyulmuş bir portakal var.‎ 2. كيف صُنعت؟ ‏Işık soldan geliyor.‎ 3. بمَ تجعلك تفكر؟ ‏… gibi, sanki …, belki …‎ واترك «يعجبني» للنهاية.']],
    check: [['mc', 'Which sentence belongs to step 2?', ['Ressam yalnız kırmızıyı kullanmış.', 'Masada üç elma var.', 'Bana çocukluğumu hatırlatıyor.'], 0, 'How it is made: colour.', 'كيف صُنعت: اللون.', { pr: 'أي جملة تنتمي إلى الخطوة 2؟', skill: 'form', no: { 'Masada üç elma var.': ['That is step 1: what is there.', 'هذه الخطوة 1: ماذا يوجد.'], 'Bana çocukluğumu hatırlatıyor.': ['That is step 3: what you think.', 'هذه الخطوة 3: بمَ تفكر.'] } }]] }
],
graded: [
  { h: ['1. Finished', '1. منتهٍ'], ex: [['Sergiyi gezmiş olanlar çıkabilir.', 'Those who have toured the exhibition may leave.', 'من تجولوا في المعرض يمكنهم الخروج.'], ['Henüz bitmemiş olan bir tablo.', 'A picture that isn’t finished yet.', 'لوحة لم تكتمل بعد.']] },
  { h: ['2. In progress', '2. مستمر'], ex: [['Yaklaşmakta olan fırtınayı gördük.', 'We saw the storm that was approaching.', 'رأينا العاصفة التي كانت تقترب.'], ['Kaybolmakta olan bir sanatı öğreniyor.', 'She is learning an art that is disappearing.', 'تتعلم فنًا في طريقه إلى الزوال.']] },
  { h: ['3. Still to come', '3. لم يأتِ بعد'], ex: [['Yarın açılacak olan sergiye gidelim.', 'Let’s go to the exhibition that opens tomorrow.', 'لنذهب إلى المعرض الذي سيُفتتح غدًا.'], ['Konuşacak olanlar öne gelsin.', 'Those who are going to speak should come to the front.', 'من سيتكلمون فليأتوا إلى الأمام.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Bu sandalye de sergiden mi?', 'Is this chair part of the exhibition too?', 'هل هذا الكرسي أيضًا من المعرض؟'], ['— Hayır, oturabilirsiniz.', 'No, you can sit down.', 'لا، يمكنكم الجلوس.'], ['— Üstünde “Dokunmayın” yazıyor.', 'It says “Do not touch” on it.', 'مكتوب عليه «لا تلمس».'], ['— O, bitmekte olan boyadan dolayı!', 'That’s because of the paint that is still drying!', 'هذا بسبب الدهان الذي يجف الآن!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Yok olmakta olan dilleri kaydedenler, aslında henüz söylenmemiş olan cümleleri kurtarıyor.', 'Those who record languages that are dying out are really saving sentences that have not yet been spoken.', 'من يسجلون اللغات التي تندثر ينقذون في الحقيقة جملًا لم تُقل بعد.'], ['Tabloya ilk kez bakmakta olan biriyle, onu yapmış olan kişi aynı resmi görmez.', 'Someone who is looking at a picture for the first time and the person who made it don’t see the same picture.', 'من ينظر إلى اللوحة أول مرة ومن رسمها لا يريان اللوحة نفسها.']] }
],
later: ['When the noun is not the doer (“the book that I have read”), you need olduğum: 7B.', 'حين لا يكون الاسم هو الفاعل («الكتاب الذي قرأته») تحتاج olduğum: 7B.', [['oku', 's', 'read', 'يقرأ'], ['muş', 't', 'done', 'تم']]],
coreNote: ['Only six words: learn them all with their phrases.', 'ست كلمات فقط: تعلّمها كلها مع عباراتها.'],
core: [
  { h: ['In the museum', 'في المتحف'], w: [['küratör', [['küratörü', 'its curator', 'قيّمة المعرض']], [['serginin küratörü', 'the curator of the exhibition', 'قيّمة المعرض']]], ['başyapıt', [['başyapıtı', 'his masterpiece', 'تحفته']], [['bir başyapıt', 'a masterpiece', 'تحفة فنية']]], ['tuval', [['tuvale', 'onto the canvas', 'على القماش']], [['boş bir tuval', 'an empty canvas', 'قماش رسم فارغ']]]] },
  { h: ['Talking about art', 'الحديث عن الفن'], w: [['estetik', [['estetik açıdan', 'from an aesthetic point of view', 'من الناحية الجمالية']], [['estetik bir zevk', 'an aesthetic pleasure', 'متعة جمالية']]], ['özgünlük', [['özgün', 'original', 'أصيل']], [['özgünlüğünü korumak', 'to keep its originality', 'الحفاظ على أصالته']]], ['imge', [['imgeler', 'images', 'صور فنية']], [['güçlü bir imge', 'a powerful image', 'صورة قوية']]]] }
],
extra: [['sergi', 'exhibition', 'معرض'], ['tablo', 'painting', 'لوحة'], ['eleştirmen', 'critic', 'ناقد'], ['ressam', 'painter', 'رسام'], ['gölge', 'shadow', 'ظل'], ['fırça', 'brush', 'فرشاة'], ['duygu', 'feeling', 'شعور'], ['yorumlamak', 'to interpret', 'يفسّر']],
guided: [
  ['match', [['gelen misafir', 'time not shown · الزمن غير ظاهر'], ['gelmiş olan misafir', 'who has come · الذي أتى'], ['gelmekte olan misafir', 'who is on the way · الذي في الطريق'], ['gelecek olan misafir', 'who will come · الذي سيأتي'], ['gelmemiş olan misafir', 'who has not come · الذي لم يأتِ']], 'Match the form with its time.', 'صل الصيغة بزمنها.'],
  ['mc', 'Yarışmayı ___ olan resim girişte duruyor.', ['kazanmış', 'kazanmakta', 'kazansa'], 0, 'The contest is over.', 'المسابقة انتهت.', { skill: 'time', hint: ['Is the contest over?', 'هل انتهت المسابقة؟'], see: ['Sergiyi gezmiş olanlar çıkabilir.', 'Those who have toured the exhibition may leave.', 'من تجولوا في المعرض يمكنهم الخروج.'], no: { 'kazanmakta': ['That is right now.', 'هذه الآن.'], 'kazansa': ['That is “if it won”.', 'هذه «لو فازت».'] } }],
  ['fill', 'Erimekte ___ buzullar denizi yükseltiyor.', 'olan', 'one word', '-mAktA olan.', '‎-mAktA olan: مستمر.', { skill: 'form', hint: ['After -mAktA it must stay.', 'بعد ‎-mAktA يجب أن تبقى.'] }],
  ['order', 'Sahneye çıkacak olan oyuncu hastalandı.', 'The actor who was to go on stage has fallen ill.', 'مرض الممثل الذي كان سيصعد إلى المسرح.', { hint: ['Everything about the actor stands before him.', 'كل ما يصف الممثل يأتي قبله.'] }],
  ['fill', 'Bilet al___ olanlar sırada beklemesin. (bitmiş)', 'mış', 'finished', 'al-mış olanlar.', '‏al-mış olanlar.', { stem: 'al', skill: 'time', hint: ['They have the ticket already.', 'التذكرة معهم بالفعل.'] }],
  ['mc', 'Hangisinde “olan” atılabilir?', ['ödül almış olan film', 'büyümekte olan şehir', 'yaklaşmakta olan gemi'], 0, 'After -mIş it may go.', 'بعد ‎-mIş يمكن حذفها.', { skill: 'form', hint: ['Only after -mAktA must it stay.', 'بعد ‎-mAktA فقط يجب أن تبقى.'], no: { 'büyümekte olan şehir': ['-mAktA needs it.', '‎-mAktA تحتاجها.'], 'yaklaşmakta olan gemi': ['-mAktA needs it.', '‎-mAktA تحتاجها.'] } }],
  ['fill', 'Gelecek yıl mezun ol___ olan öğrenciler toplandı.', 'acak', 'future', 'ol-acak olan.', '‏ol-acak olan.', { stem: 'ol', skill: 'time', hint: ['next year', 'العام القادم'] }],
  ['mc', 'Bir tabloyu anlatıyorsun. İlk cümle hangisi olmalı?', ['Ortada boş bir sandalye var.', 'Bu resim yalnızlığı anlatıyor.', 'Hiç beğenmedim.'], 0, 'Step 1: what is there.', 'الخطوة 1: ماذا يوجد.', { skill: 'form', hint: ['First look, then think.', 'انظر أولًا ثم فكّر.'], no: { 'Bu resim yalnızlığı anlatıyor.': ['That is step 3.', 'هذه الخطوة 3.'], 'Hiç beğenmedim.': ['Keep it for the end.', 'اتركها للنهاية.'] } }]
],
practice: [
  ['do', 'Show that it’s finished', 'أظهر أنه منتهٍ', 'kaydını yaptıran öğrenciler', 'kaydını yaptırmış olan öğrenciler|kaydını yaptırmış öğrenciler', 'yaptırmış olan.', '‏yaptırmış olan.', { skill: 'time' }],
  ['do', 'Show that it’s in progress', 'أظهر أنه مستمر', 'değişen dünya', 'değişmekte olan dünya', 'değişmekte olan.', '‏değişmekte olan.', { skill: 'time' }],
  ['do', 'Show that it’s still to come', 'أظهر أنه لم يأتِ بعد', 'başlayan konser', 'başlayacak olan konser|başlayacak konser', 'başlayacak olan.', '‏başlayacak olan.', { skill: 'time' }],
  ['fill', 'Batmak___ olan güneşi çektim.', 'ta', '-mAktA', 'batmak-ta olan.', '‏batmak-ta olan.', { stem: 'batmak', skill: 'form' }],
  ['fill', 'Henüz karar verme___ olanlar elini kaldırsın.', 'miş', 'not yet finished', 'verme-miş olanlar.', '‏verme-miş olanlar.', { stem: 'verme', skill: 'time' }],
  ['tr', 'the exhibition that opens tomorrow (açılmak, olan)', 'المعرض الذي سيُفتتح غدًا', 'yarın açılacak olan sergi|yarın açılacak sergi', { skill: 'time' }],
  ['tr', 'an art that is disappearing (kaybolmak)', 'فن في طريقه إلى الزوال', 'kaybolmakta olan bir sanat', { skill: 'time' }],
  ['tr', 'Those who have read the book may leave.', 'من قرؤوا الكتاب يمكنهم الخروج.', 'Kitabı okumuş olanlar çıkabilir.|Kitabı okumuş olanlar çıkabilirler.|Kitabı okuyanlar çıkabilir.', { skill: 'time' }],
  ['fix', 'Yanmakta ev birkaç dakikada yıkıldı.', 'Yanmakta olan ev birkaç dakikada yıkıldı.', 'yanmakta olan.', '‏yanmakta olan.', { skill: 'form' }],
  ['fix', 'Dün açılacak olan müzeyi gezdik. (it is open)', 'Dün açılmış olan müzeyi gezdik.|Dün açılan müzeyi gezdik.', 'Yesterday: açılmış olan.', 'أمس: ‏açılmış olan.', { skill: 'time' }],
  ['build', 'bu / resim / yap- / çocuk / yedi yaşında (-mIş olan)', 'Bu resmi yapmış olan çocuk yedi yaşında.|Bu resmi yapmış çocuk yedi yaşında.', 'Who painted this picture?', 'مَن رسم هذه اللوحة؟', { skill: 'time' }]
],
dictation: [['Yarın açılacak olan sergiye gidelim.', 'Let’s go to the exhibition that opens tomorrow.', 'لنذهب إلى المعرض الذي سيُفتتح غدًا.'], ['Henüz bitmemiş olan bir tablo.', 'A picture that isn’t finished yet.', 'لوحة لم تكتمل بعد.'], ['Kaybolmakta olan bir sanat.', 'An art that is disappearing.', 'فن في طريقه إلى الزوال.']],
readMore: [
  ['mc', 'What do the visitors’ first comments show?', [['People want to understand what hangs in a museum', 'يريد الناس أن يفهموا ما يُعلّق في متحف'], ['They know the worker', 'يعرفون العامل'], ['The nail is very old', 'المسمار قديم جدًا']], 0, 'The white wall already works on them.', 'الجدار الأبيض يؤثر فيهم سلفًا.', { plain: true, pr: 'ماذا تُظهر تعليقات الزوار الأولى؟', ask: ['Irony in the text', 'السخرية في النص'] }],
  ['mc', 'What does the last card make you feel, and how?', [['a loss, in very few words', 'فقدًا بكلمات قليلة جدًا'], ['joy, with an exclamation', 'فرحًا بعلامة تعجب'], ['anger at the museum', 'غضبًا من المتحف']], 0, '“Kocamın hiç bitiremediği manzara.”', '«Kocamın hiç bitiremediği manzara.» منظر لم يكمله زوجي قط.', { plain: true, pr: 'بمَ تُشعرك البطاقة الأخيرة وكيف؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. How did the nail get there, what did the girl say, and what hangs at the exit now?', 'أغلق النص. كيف وصل المسمار إلى هناك، وماذا قالت الطفلة، وماذا يوجد عند المخرج الآن؟'], model: 'Yeni açılmış olan galeride duvarda yalnız bir çivi vardı. Ziyaretçiler onu bir sanat eseri sandı; aslında asılacak olan tablo depoda kalmıştı. Küçük bir kız “Çivi resmini bekliyor” dedi. Ertesi gün tablo asıldı, ama çıkışa yeni bir çivi çakıldı. Şimdi isteyenler onun yanına, hayal ettikleri resmi yazıyor.' },
mission: { title: ['A picture without a picture', 'لوحة دون لوحة'], task: ['Choose a photo or a picture from your own home. Describe it to somebody who can’t see it: aloud first, then in writing. Three steps, and your opinion only at the end.', 'اختر صورة أو لوحة من بيتك. صفها لشخص لا يراها: بصوت عالٍ أولًا ثم كتابةً. ثلاث خطوات ورأيك في النهاية فقط.'],
  steps: [['What is there: … var, … duruyor', 'ماذا يوجد: ‏… var, … duruyor'], ['Something finished: -mIş olan', 'شيء منتهٍ: ‎-mIş olan'], ['Something in progress: -mAktA olan', 'شيء مستمر: ‎-mAktA olan'], ['Light, colour, what is missing', 'الضوء واللون وما ينقص'], ['What you think, and why it hangs there', 'رأيك ولماذا هي معلّقة هناك']],
  model: 'Fotoğrafta bir balkon var. Ortada kurumakta olan çamaşırlar, solda ters çevrilmiş bir sandalye duruyor. Yerde yarısı yenmiş olan bir karpuz dilimi görünüyor. Fotoğrafı çeken kişinin gölgesi duvara düşmüş; tek insan o. Renkler solmuş, yalnız bir gömlek hâlâ kırmızı. Işık alçaktan geliyor, demek ki akşam oluyor. İlk bakışta sıradan bir balkon. Ama o gömleği iki gün sonra bavula koydum; sandalye ise geri dönecek olanı bekliyordu. Fotoğraf güzel mi? Hayır, biraz eğri. Yine de onu düzeltmiyorum: Babamın eli titriyordu.' },
aloud: ['Kaybolmakta olan bir sanat.', 'Yarın açılacak olan sergiye gidelim.', 'Kitabı okumuş olanlar çıkabilir.', 'Işık soldan geliyor.'],
auto: { min: 65, need: [['any', 2, 'olan|olanlar|olanı|olana', '… olan', '‏… olan'], ['end', 1, 'makta|mekte', '-mAktA', '‎-mAktA']] },
slips: [
  { who: 'ar', bad: 'Çocuk olan büyümekte …', good: 'büyümekte olan çocuk', why: ['“al-ladhī …” follows the noun in Arabic; in Turkish everything stands before it.', '«الذي …» بعد الاسم في العربية، وفي التركية كل شيء قبله.'] },
  { who: 'en', bad: 'yarın açılan sergi (which will open)', good: 'yarın açılacak olan sergi', why: ['English shows the tense; let Turkish show it too when it matters.', 'أظهر الزمن في التركية أيضًا حين يهم.'] },
  { who: 'all', bad: 'gelmekte tren', good: 'gelmekte olan tren', why: ['After -mAktA olan must stay.', 'بعد ‎-mAktA يجب أن تبقى olan.'] },
  { who: 'all', bad: 'her cümlede -mAktA olan', good: 'gelen, giden, bekleyen', why: ['In conversation the short -(y)An is nearly always enough.', 'في المحادثة تكفي ‎-(y)An القصيرة غالبًا.'] }
],
test: [
  ['mc', 'Şu anda konuşma ___ olan bakan eski bir öğretmen.', ['yapmakta', 'yapmış', 'yapacak'], 0, 'Right now.', 'الآن.', { skill: 'time' }],
  ['mc', 'Ağustosta ___ olan köprü şehri ikiye bağlayacak.', ['bitecek', 'bitmiş', 'bitmekte'], 0, 'Still to come.', 'لم يأتِ بعد.', { skill: 'time' }],
  ['mc', 'Hangisi yanlış?', ['solmakta çiçek', 'solmuş çiçek', 'solan çiçek'], 0, '-mAktA needs olan.', '‎-mAktA تحتاج olan.', { skill: 'form' }],
  ['mc', '“Henüz doğmamış olan çocuğa mektup yazdı.” The child …', [['is not born yet', 'لم يولد بعد'], ['has just been born', 'وُلد للتو'], ['is grown up', 'كبر']], 0, 'henüz … -mAmIş', '‏henüz … -mAmIş: ليس بعد.', { plain: true, pr: '\u200e“Henüz doğmamış olan çocuğa mektup yazdı.”\u200e الطفل …', skill: 'time' }],
  ['fill', 'Hazırlanmakta ___ yasa çok tartışılıyor.', 'olan', 'one word', 'hazırlanmakta olan.', '‏hazırlanmakta olan.', { skill: 'form' }],
  ['fill', 'Sınavı geç___ olanların listesi kapıda. (bitmiş)', 'miş', 'finished', 'geç-miş olanlar.', '‏geç-miş olanlar.', { stem: 'geç', skill: 'time' }],
  ['do', 'Show that it’s in progress', 'أظهر أنه مستمر', 'azalan su', 'azalmakta olan su', 'azalmakta olan.', '‏azalmakta olan.', { skill: 'time' }],
  ['tr', 'We saw the storm that was approaching.', 'رأينا العاصفة التي كانت تقترب.', 'Yaklaşmakta olan fırtınayı gördük.|Yaklaşan fırtınayı gördük.', { skill: 'time' }],
  ['tr', 'Those who are going to speak should come to the front. (olan)', 'من سيتكلمون فليأتوا إلى الأمام.', 'Konuşacak olanlar öne gelsin.|Konuşacak olanlar öne gelsinler.|Konuşacaklar öne gelsin.', { skill: 'time' }],
  ['fix', 'Yok olmakta hayvanları koruyalım.', 'Yok olmakta olan hayvanları koruyalım.', 'yok olmakta olan.', '‏yok olmakta olan.', { skill: 'form' }]
],
recall: [['the exhibition that opens tomorrow (olan)', 'المعرض الذي سيُفتتح غدًا', 'yarın açılacak olan sergi'], ['an art that is disappearing', 'فن في طريقه إلى الزوال', 'kaybolmakta olan bir sanat'], ['a picture that isn’t finished yet (olan)', 'لوحة لم تكتمل بعد', 'henüz bitmemiş olan bir tablo'], ['Those who have read the book may leave.', 'من قرؤوا الكتاب يمكنهم الخروج.', 'Kitabı okumuş olanlar çıkabilir.'], ['The light comes from the left.', 'الضوء يأتي من اليسار.', 'Işık soldan geliyor.'], ['a masterpiece', 'تحفة فنية', 'bir başyapıt'], ['to keep its originality', 'الحفاظ على أصالته', 'özgünlüğünü korumak']],
skills: { time: ['finished, now, still to come', 'منتهٍ، الآن، لم يأتِ بعد'], form: ['with or without olan', 'مع olan أو دونها'] }
});
