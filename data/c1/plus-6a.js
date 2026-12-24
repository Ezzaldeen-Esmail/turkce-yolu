/* C1 · 6A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-6a', {
tag: 'c1-gore', min: 90, sittings: 3,
can: [['Name your source: duyduğuma göre', 'أن تذكر مصدرك: ‏duyduğuma göre'], ['Conclude from a fact: güldüğüne göre', 'أن تستنتج من حقيقة: ‏güldüğüne göre'], ['Plan from a fact: gideceğimize göre', 'أن تخطط انطلاقًا من حقيقة: ‏gideceğimize göre'], ['Give advice without preaching', 'أن تنصح دون وعظ']],
warm: [
  ['c1-digi-kadar', ['tr', 'As far as I know it’s closed.', 'على حد علمي هو مغلق.', 'Bildiğim kadarıyla kapalı.|Benim bildiğim kadarıyla kapalı.']],
  ['c1-demek-ki', ['mc', 'Montu burada; ___ evde.', ['demek ki', 'yeter ki', 'tut ki'], 0, 'A sign, then a conclusion.', 'علامة ثم استنتاج.', { no: { 'yeter ki': ['That sets a condition.', 'هذه تضع شرطًا.'], 'tut ki': ['That only supposes.', 'هذه تفترض فقط.'] } }]],
  ['c1-iver', ['fix', 'Kapıyı aç ver.', 'Kapıyı açıver.', 'aç-ı-ver.', '‏aç-ı-ver: كلمة واحدة.']]
],
intro: {
  title: 'Güldüğüne göre …', en: 'Since you’re laughing …', ar: 'بما أنك تضحك …',
  scene: ['Bilal comes home and says nothing. Yusuf reads the signs.', 'يعود بلال إلى البيت ولا يقول شيئًا. ويوسف يقرأ العلامات.'],
  lines: [
    ['Yusuf', 'Baklava getirdiğine göre sınavı geçtin!', 'Since you’ve brought baklava, you’ve passed the exam!', 'بما أنك أحضرت بقلاوة فقد نجحت في الامتحان!'],
    ['Bilal', 'Geçmedim.', 'I haven’t.', 'لم أنجح.'],
    ['Yusuf', 'O zaman işi aldın. Kravat taktığına göre görüşmeden geliyorsun.', 'Then you’ve got the job. Since you’re wearing a tie, you’re coming from the interview.', 'إذن حصلت على العمل. بما أنك تضع ربطة عنق فأنت قادم من المقابلة.'],
    ['Bilal', 'Hayır. Duyduğuma göre bugün senin doğum gününmüş.', 'No. From what I’ve heard it’s your birthday today.', 'لا. حسب ما سمعت، اليوم عيد ميلادك.'],
    ['Yusuf', 'Kim söyledi?', 'Who said so?', 'مَن قال؟'],
    ['Bilal', 'Annen. Üç kez aradığına göre sen de unutmuşsun!', 'Your mother. Since she called three times, you must have forgotten it yourself!', 'أمك. وبما أنها اتصلت ثلاث مرات فقد نسيته أنت أيضًا!']
  ],
  notice: [
    ['mc', '“Baklava getirdiğine göre …” What does Yusuf do?', [['He concludes from what he sees', 'يستنتج مما يراه'], ['He quotes somebody', 'ينقل عن شخص'], ['He asks for sweets', 'يطلب حلوى']], 0, 'A fact, then a guess.', 'حقيقة ثم تخمين.', { plain: true, pr: '\u200e“Baklava getirdiğine göre …”\u200e ماذا يفعل يوسف؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Bilal neden baklava getirdi?', ['Yusuf’un doğum günü', 'Sınavı geçti', 'İşi aldı'], 0, '“Bugün senin doğum gününmüş.”', '«Bugün senin doğum gününmüş.» عيد ميلادك.']
  ]
},
rules: [
  { h: ['My source: duyduğuma göre', 'مصدري: ‏duyduğuma göre'],
    p: [['-DIğI + dative + göre: duyduğuma, okuduğuma, söylediklerine göre. You know bana göre and uzmanlara göre; now the source is a whole sentence.', '‎-DIğI + حالة الاتجاه + göre: ‏duyduğuma, okuduğuma, söylediklerine göre. تعرف bana göre و uzmanlara göre، والآن المصدر جملة كاملة.']],
    parts: [[[['duy', 's', 'hear', 'يسمع'], ['duğ', 'n', 'that', 'ما'], ['um', 'o', 'I', 'أنا'], ['a', 'c', 'to', 'إلى'], ['göre', 's', 'according', 'حسب']], 'from what I’ve heard', 'حسب ما سمعت']],
    check: [['mc', 'Gazetenin ___ göre fiyatlar düşecekmiş.', ['yazdığına', 'yazdığı', 'yazan'], 0, 'göre wants the dative: -a.', '‏göre تطلب حالة الاتجاه: ‏‎-a.', { skill: 'source', no: { 'yazdığı': ['The dative is missing.', 'تنقص حالة الاتجاه.'], 'yazan': ['That is “the one who writes”.', 'هذه «الذي يكتب».'] } }]] },
  { h: ['A fact, then a conclusion: güldüğüne göre', 'حقيقة ثم استنتاج: ‏güldüğüne göre'],
    p: [['Both see the fact; you go one step further: Güldüğüne göre iyi haber var. It is demek ki turned round: Gülüyorsun; demek ki iyi haber var.', 'كلاكما يرى الحقيقة وأنت تتقدم خطوة: ‏Güldüğüne göre iyi haber var.‎ وهي عكس ترتيب demek ki: ‏Gülüyorsun; demek ki iyi haber var.']],
    check: [['mc', 'Ayakkabıların ıslak ___ göre yağmur yağıyor.', ['olduğuna', 'olduğu', 'olarak'], 0, 'A sign, then the conclusion.', 'علامة ثم الاستنتاج.', { skill: 'think', no: { 'olduğu': ['göre wants the dative.', '‏göre تطلب حالة الاتجاه.'], 'olarak': ['That is “as”.', 'هذه «بصفته».'] } }]] },
  { h: ['With the future: gideceğimize göre', 'مع المستقبل: ‏gideceğimize göre'],
    p: [['A fixed plan is the reason for what you do now: Yarın gideceğimize göre bu gece hazırlanalım. Close to mademki (B2), but calmer.', 'خطة ثابتة هي سبب ما تفعله الآن: ‏Yarın gideceğimize göre bu gece hazırlanalım.‎ قريبة من mademki ‏(B2) لكنها أهدأ.']],
    check: [['mc', 'Sen ___ göre ben de bulaşıkları yıkayayım.', ['pişireceğine', 'pişireceğin', 'pişirince'], 0, 'Your plan, my offer.', 'خطتك وعرضي.', { skill: 'think', no: { 'pişireceğin': ['The dative is missing.', 'تنقص حالة الاتجاه.'], 'pişirince': ['Without göre.', 'هذه دون göre.'] } }]] },
  { h: ['Three ways to name a source', 'ثلاث طرق لذكر المصدر'],
    p: [['Duyduğuma göre: I name my source. Duyduğum kadarıyla: I’m less sure. … -mIş alone: somebody said it. Often göre and -mIş stand together: Duyduğuma göre taşınmışlar.', '‏Duyduğuma göre: أذكر مصدري. ‏Duyduğum kadarıyla: أقل تأكدًا. و ‎-mIş وحدها: قال أحدهم. وكثيرًا ما تجتمع göre و ‎-mIş: ‏Duyduğuma göre taşınmışlar.']],
    check: [['mc', 'Which one is the least sure?', ['Bildiğim kadarıyla evli.', 'Söylediğine göre evli.', 'Evli.'], 0, 'It leaves room for a mistake.', 'تترك مجالًا للخطأ.', { pr: 'أيها الأقل تأكدًا؟', skill: 'source', no: { 'Söylediğine göre evli.': ['Here you have a source: he himself.', 'هنا لديك مصدر: هو نفسه.'], 'Evli.': ['That is a plain fact.', 'هذه حقيقة صريحة.'] } }]] },
  { h: ['Advice that doesn’t preach', 'نصيحة دون وعظ'],
    p: [['Start from what the other has said: Bu kadar düşündüğüne göre bu iş senin için önemli. Then ask, don’t order: Hangisini anlatırken gülümsedin?', 'ابدأ مما قاله الآخر: ‏Bu kadar düşündüğüne göre bu iş senin için önemli.‎ ثم اسأل ولا تأمر: ‏Hangisini anlatırken gülümsedin?']],
    check: [['mc', 'A friend can’t decide. The best answer: …', ['Üzüldüğüne göre kalmak istiyorsun, değil mi?', 'Hemen git, düşünme!', 'Bana ne?'], 0, 'You start from the friend.', 'تبدأ من صديقك.', { pr: 'صديق لا يستطيع أن يقرر. أفضل جواب: …', skill: 'think', no: { 'Hemen git, düşünme!': ['An order; it is his life.', 'هذا أمر، وهي حياته.'], 'Bana ne?': ['That closes the door.', 'هذه تغلق الباب.'] } }]] }
],
graded: [
  { h: ['1. A source', '1. مصدر'], ex: [['Duyduğuma göre taşınmışlar.', 'From what I’ve heard they’ve moved.', 'حسب ما سمعت، لقد انتقلوا.'], ['Doktorun söylediğine göre ciddi değilmiş.', 'According to what the doctor said it isn’t serious.', 'حسب ما قال الطبيب، الأمر ليس خطيرًا.']] },
  { h: ['2. A conclusion', '2. استنتاج'], ex: [['Sustuğuna göre haklıyım.', 'Since you’re silent, I’m right.', 'بما أنك صامت فأنا على حق.'], ['Işık yandığına göre evdeler.', 'Since the light is on, they’re at home.', 'بما أن الضوء مضاء فهم في البيت.']] },
  { h: ['3. A plan', '3. خطة'], ex: [['Yarın erken kalkacağımıza göre yatalım.', 'Since we’re going to get up early tomorrow, let’s go to bed.', 'بما أننا سنستيقظ مبكرًا غدًا فلننم.'], ['Gelmeyeceğine göre başlayabiliriz.', 'Since he isn’t coming, we can start.', 'بما أنه لن يأتي فيمكننا البدء.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Bu yemeği sen mi yaptın?', 'Did you make this dish?', 'هل أنت من أعد هذا الطعام؟'], ['— Sorduğuna göre beğenmedin.', 'Since you ask, you don’t like it.', 'بما أنك تسأل فلم يعجبك.'], ['— Hayır, çok güzel! Bu yüzden inanamadım.', 'No, it’s very good! That’s why I couldn’t believe it.', 'لا، لذيذ جدًا! لهذا لم أصدق.'], ['— Böyle söylediğine göre bulaşıklar sende.', 'Since you say things like that, the dishes are yours.', 'بما أنك تقول هذا فالصحون عليك.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Bütün kitapları okuduğuna, ama komşusunun adını bilmediğine göre, öğrenecek bir şeyi kalmış demektir.', 'Since he has read all the books but doesn’t know his neighbour’s name, there must still be something for him to learn.', 'بما أنه قرأ كل الكتب ولا يعرف اسم جاره، فهذا يعني أن لديه ما يتعلمه بعد.'], ['Anlattıklarına göre bilge kadın hiç kitap okumamış; insanlar yine de üç vadiden ona geldiğine göre kitaplarda olmayan bir şey biliyormuş.', 'According to what they tell, the wise woman had never read a book; but since people came to her from three valleys, she must have known something that isn’t in books.', 'حسب ما يحكون لم تقرأ المرأة الحكيمة كتابًا قط؛ وبما أن الناس كانوا يأتونها من ثلاثة أودية فقد كانت تعرف ما ليس في الكتب.']] }
],
later: ['In formal texts you’ll meet two other conditions: -DIğI takdirde (6B) and -mAsI durumunda (6C).', 'في النصوص الرسمية ستقابل شرطين آخرين: ‏‎-DIğI takdirde ‏(6B) و ‎-mAsI durumunda ‏(6C).', [['gel', 's', 'come', 'يأتي'], ['diğ', 'n', 'that', 'أن'], ['i', 'o', 'he', 'هو']]],
coreNote: ['Knowledge has many names. Learn these with their phrases.', 'للمعرفة أسماء كثيرة. تعلّم هذه مع عباراتها.'],
core: [
  { h: ['Wisdom', 'الحكمة'], w: [['bilge', [['bilgeler', 'sages', 'حكماء']], [['bilge bir kadın', 'a wise woman', 'امرأة حكيمة']]], ['bilgelik', [['bilgeliği', 'her wisdom', 'حكمتها']], [['yaş ve bilgelik', 'age and wisdom', 'العمر والحكمة']]], ['tevazu', [['tevazuyla', 'with humility', 'بتواضع']], [['tevazu göstermek', 'to show humility', 'إظهار التواضع']]], ['öğüt vermek', [['öğüt verdi', 'he gave advice', 'نصح']], [['gençlere öğüt vermek', 'to give advice to the young', 'نصح الشباب']]]] },
  { h: ['Thinking', 'التفكير'], w: [['önsezi', [['önsezilerim', 'my intuitions', 'حدسي']], [['önsezisine güvenmek', 'to trust one’s intuition', 'الثقة بالحدس']]], ['muhakeme', [['muhakeme etti', 'he reasoned', 'أعمل عقله']], [['muhakeme yeteneği', 'the ability to reason', 'القدرة على المحاكمة العقلية']]], ['bilinç', [['bilinçli', 'conscious, aware', 'واعٍ']], [['çevre bilinci', 'environmental awareness', 'الوعي البيئي']]], ['ezbere konuşmak', [['ezbere konuşma', 'don’t talk without knowing', 'لا تتكلم دون معرفة']], [['Ezbere konuşuyorsun.', 'You don’t know what you’re talking about.', 'أنت تتكلم دون علم.']]]] },
  { h: ['People and drives', 'الناس ودوافعهم'], w: [['entelektüel', [['entelektüeller', 'intellectuals', 'مثقفون']], [['entelektüel bir çevre', 'an intellectual circle', 'وسط مثقف']]], ['ihtiras', [['ihtirası', 'his ambition', 'طموحه الجامح']], [['ihtiraslı bir politikacı', 'an over-ambitious politician', 'سياسي شديد الطموح']]], ['uygar', [['uygarca', 'in a civilised way', 'بتحضّر']], [['uygarca tartışmak', 'to argue in a civilised way', 'النقاش بتحضّر']]]] }
],
extra: [['duyduğuma göre', 'from what I’ve heard', 'حسب ما سمعت'], ['anlattıklarına göre', 'according to what they tell', 'حسب ما يحكون'], ['söylediğine göre', 'according to what he says', 'حسب ما يقول'], ['akıl danışmak', 'to ask for advice', 'يستشير'], ['öğüt', 'advice', 'نصيحة'], ['atasözü', 'proverb', 'مثل'], ['yanılmak', 'to be mistaken', 'يخطئ'], ['özür dilemek', 'to apologise', 'يعتذر']],
guided: [
  ['match', [['bana göre', 'in my opinion · في رأيي'], ['duyduğuma göre', 'from what I’ve heard · حسب ما سمعت'], ['sustuğuna göre', 'since you’re silent · بما أنك صامت'], ['gideceğimize göre', 'since we’re going · بما أننا سنذهب'], ['bildiğim kadarıyla', 'as far as I know · على حد علمي']], 'Match the phrase with its meaning.', 'صل العبارة بمعناها.'],
  ['fill', 'Okuduğum___ göre bu şehir üç bin yıllıkmış.', 'a', 'dative', 'okuduğum-a.', 'okuduğum-a.', { stem: 'okuduğum', skill: 'source', hint: ['göre wants the dative.', '‏göre تطلب حالة الاتجاه.'] }],
  ['mc', 'Bavulunu ___ göre yola çıkıyorsun.', ['hazırladığına', 'hazırladığı', 'hazırlamak'], 0, 'The suitcase is the sign.', 'الحقيبة هي العلامة.', { skill: 'think', hint: ['You see it and conclude.', 'تراها فتستنتج.'], see: ['Sustuğuna göre haklıyım.', 'Since you’re silent, I’m right.', 'بما أنك صامت فأنا على حق.'], no: { 'hazırladığı': ['The dative is missing.', 'تنقص حالة الاتجاه.'], 'hazırlamak': ['The person is missing.', 'ينقص الشخص.'] } }],
  ['order', 'Komşuların anlattığına göre ev yıllardır boşmuş.', 'According to what the neighbours tell, the house has been empty for years.', 'حسب ما يحكي الجيران، البيت خالٍ منذ سنوات.', { hint: ['The source first, the news after it.', 'المصدر أولًا ثم الخبر.'] }],
  ['fill', 'Yarın sınava gireceği___ göre bu gece erken yat. (sen)', 'ne', 'sen + dative', 'gireceği-n-e.', '‏gireceği-n-e.', { skill: 'think', hint: ['n for sen, then the dative', '‏n لـ sen ثم حالة الاتجاه'] }],
  ['mc', 'Doktorun ___ göre bir hafta dinlenmeliymişim.', ['dediğine', 'dediği', 'demeden'], 0, 'Your source: the doctor.', 'مصدرك: الطبيب.', { skill: 'source', hint: ['Who says so?', 'مَن يقول ذلك؟'], no: { 'dediği': ['The dative is missing.', 'تنقص حالة الاتجاه.'], 'demeden': ['That is “without saying”.', 'هذه «دون أن يقول».'] } }],
  ['mc', 'Bugün misafir ___ göre evi toplayalım.', ['geleceğine', 'geldiğinden', 'gelirken'], 0, 'A fixed plan.', 'خطة ثابتة.', { skill: 'think', hint: ['The guests are still to come.', 'الضيوف لم يأتوا بعد.'], no: { 'geldiğinden': ['Not with göre, and they aren’t here yet.', 'ليست مع göre، ولم يأتوا بعد.'], 'gelirken': ['That is “while coming”.', 'هذه «أثناء المجيء».'] } }],
  ['fill', 'Söyledikleri___ göre köprü kapanmış. (onlar)', 'ne', 'onlar + dative', 'söyledikleri-n-e.', '‏söyledikleri-n-e.', { skill: 'source', hint: ['After -leri an n comes before the dative.', 'بعد ‎-leri تأتي n قبل حالة الاتجاه.'] }]
],
practice: [
  ['do', 'Name your source (ben, duy-)', 'اذكر مصدرك', 'Yeni müdür gelmiş.', 'Duyduğuma göre yeni müdür gelmiş.|Benim duyduğuma göre yeni müdür gelmiş.', 'duyduğum-a göre.', '‏duyduğum-a göre.', { skill: 'source' }],
  ['do', 'Conclude: -DIğInA göre', 'استنتج: ‎-DIğInA göre', 'Ağlıyorsun. Kötü bir şey oldu.', 'Ağladığına göre kötü bir şey oldu.|Ağladığına göre kötü bir şey olmuş.', 'ağladığın-a göre.', '‏ağladığın-a göre.', { skill: 'think' }],
  ['do', 'Use the plan: -(y)AcAğInA göre', 'استخدم الخطة', 'Trenle gideceğiz. Bilet alalım.', 'Trenle gideceğimize göre bilet alalım.', 'gideceğimiz-e göre.', '‏gideceğimiz-e göre.', { skill: 'think' }],
  ['fill', 'Yazdığın___ göre bütün gün yağmur yağmış.', 'a', 'dative', 'yazdığın-a.', 'yazdığın-a.', { stem: 'yazdığın', skill: 'source' }],
  ['fill', 'Beni tanımadığınız___ göre ilk kez geliyorsunuz.', 'a', 'dative', 'tanımadığınız-a.', 'tanımadığınız-a.', { stem: 'tanımadığınız', skill: 'think' }],
  ['tr', 'From what I’ve heard they’ve moved.', 'حسب ما سمعت، لقد انتقلوا.', 'Duyduğuma göre taşınmışlar.|Benim duyduğuma göre taşınmışlar.', { skill: 'source' }],
  ['tr', 'Since the light is on, they’re at home. (göre)', 'بما أن الضوء مضاء فهم في البيت.', 'Işık yandığına göre evdeler.|Işık açık olduğuna göre evdeler.|Işıklar yandığına göre evdeler.', { skill: 'think' }],
  ['tr', 'Since he isn’t coming, we can start. (göre)', 'بما أنه لن يأتي فيمكننا البدء.', 'Gelmeyeceğine göre başlayabiliriz.|O gelmeyeceğine göre başlayabiliriz.|Gelmediğine göre başlayabiliriz.', { skill: 'think' }],
  ['fix', 'Bildiğim göre dükkân kapalı.', 'Bildiğime göre dükkân kapalı.', 'bildiğim-e göre.', '‏bildiğim-e göre.', { skill: 'source' }],
  ['fix', 'Yarın gittiğimize göre bugün hazırlanalım.', 'Yarın gideceğimize göre bugün hazırlanalım.', 'Tomorrow: gideceğimize.', 'غدًا: ‏gideceğimize.', { skill: 'think' }],
  ['build', 'sen / palto / giy- / dışarı / soğuk (-DIğInA göre)', 'Palto giydiğine göre dışarısı soğuk.|Paltonu giydiğine göre dışarısı soğuk.|Palto giydiğine göre dışarı soğuk.|Palto giydiğine göre dışarısı soğukmuş.', 'Your friend comes in wearing a coat.', 'يدخل صديقك مرتديًا معطفًا.', { skill: 'think' }]
],
dictation: [['Duyduğuma göre taşınmışlar.', 'From what I’ve heard they’ve moved.', 'حسب ما سمعت، لقد انتقلوا.'], ['Sustuğuna göre haklıyım.', 'Since you’re silent, I’m right.', 'بما أنك صامت فأنا على حق.'], ['Gelmeyeceğine göre başlayabiliriz.', 'Since he isn’t coming, we can start.', 'بما أنه لن يأتي فيمكننا البدء.']],
readMore: [
  ['mc', 'Why did the young man say nothing about the full glass?', [['He recognised a story and forgot the person', 'تعرّف على حكاية ونسي الإنسان'], ['He was asleep', 'كان نائمًا'], ['He was very thirsty', 'كان عطشان جدًا']], 0, 'She simply couldn’t see it.', 'لم تكن تراه وحسب.', { plain: true, pr: 'لماذا لم يقل الشاب شيئًا عن الكوب الممتلئ؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', 'The writer uses a well-known story in order to …', [['turn it round and surprise us', 'يقلبها ويفاجئنا'], ['fill the page', 'يملأ الصفحة'], ['teach us to make tea', 'يعلمنا إعداد الشاي']], 0, 'The young man and we expect the old meaning.', 'الشاب ونحن نتوقع المعنى القديم.', { plain: true, pr: 'يستخدم الكاتب حكاية معروفة كي …', ask: ['The writer’s craft', 'صنعة الكاتب'] }]
],
summary: { task: ['Close the text. Tell the three questions and answers in your own words and say what the young man learnt. Use göre once.', 'أغلق النص. احكِ الأسئلة الثلاثة وأجوبتها بكلماتك وقل ماذا تعلم الشاب. استخدم göre مرة.'], model: 'Anlatılanlara göre genç bir bilgin yaşlı bir kadından hikmet öğrenmek istemiş. Kadın bardağı taşırmış, çünkü gözleri görmüyormuş; genç bunu ona söylememiş. İnsanları iyi ve kötü diye ayırmadığını, kimin aç olduğuna baktığını anlatmış. Yanıldığını da kabul etmiş. Genç üç şey öğrenmiş: gördüğünü söylemek, karnını doyurmak ve özür dilemek.' },
mission: { title: ['The best advice I ever got', 'أفضل نصيحة تلقيتها'], task: ['Whose advice did you follow, and was it right? Tell it aloud, then write it. End with a conclusion of your own, not with a proverb.', 'نصيحة مَن اتبعت، وهل كانت صائبة؟ احكِها بصوت عالٍ ثم اكتبها. واختم باستنتاج منك لا بمثل.'],
  steps: [['Who, and what they said: … göre', 'مَن وماذا قال: ‏… göre'], ['The situation', 'الموقف'], ['What you did', 'ماذا فعلت'], ['What the signs showed: -DIğInA göre', 'ماذا دلت العلامات: ‎-DIğInA göre'], ['Your own conclusion', 'استنتاجك أنت']],
  model: 'Halam hiç okula gitmemişti. Söylediğine göre insan önemli bir kararı aç karnına vermemeliymiş. Üniversiteyi bırakmak istediğim akşam ona telefon ettim. “Bu saatte aradığına göre yemek yememişsin” dedi. Haklıydı. Bana mercimek çorbasının tarifini söyledi; soğanı doğradım, tencereyi karıştırdım, o da telefonda bekledi. Çorba pişerken ne kadar yorgun olduğumu fark ettim. Üniversiteyi bırakmadım, yalnızca uyudum. Şimdi öğrencilerim bana “Hocam, bırakıyorum” deyince önce şunu soruyorum: Bugün ne yedin? Cevap vermediklerine göre soru doğru.' },
aloud: ['Duyduğuma göre taşınmışlar.', 'Güldüğüne göre iyi haber var.', 'Yarın gideceğimize göre hazırlanalım.', 'Ezbere konuşuyorsun.'],
auto: { min: 65, need: [['any', 2, 'göre', 'göre twice', '‏göre مرتين'], ['end', 1, 'dığına|diğine|duğuna|düğüne|tığına|tiğine|tuğuna|tüğüne|dığıma|diğime|duğuma|düğüme|acağına|eceğine|acağımıza|eceğimize|diklerine|dıklarına', '-DIğInA', '‎-DIğInA']] },
slips: [
  { who: 'ar', bad: 'Göre duyduğum …', good: 'Duyduğuma göre …', why: ['“Ḥasaba mā samiʿtu”: göre comes last, with the dative before it.', '«حسب ما سمعت»: ‏göre تأتي آخرًا وقبلها حالة الاتجاه.'] },
  { who: 'en', bad: 'Çünkü sen gülüyorsun, iyi haber var.', good: 'Güldüğüne göre iyi haber var.', why: ['“Since you’re laughing” is no cause here but a sign.', '«بما أنك تضحك» هنا علامة لا سبب.'] },
  { who: 'all', bad: 'bildiğim göre', good: 'bildiğime göre', why: ['göre always wants the dative.', '‏göre تطلب دائمًا حالة الاتجاه.'] },
  { who: 'all', bad: 'Benim göre', good: 'Bana göre', why: ['Dative: bana.', 'حالة الاتجاه: ‏bana.'] }
],
test: [
  ['mc', 'Polisin ___ göre kaza sabah beşte olmuş.', ['açıkladığına', 'açıkladığı', 'açıklayan'], 0, 'A source with the dative.', 'مصدر مع حالة الاتجاه.', { skill: 'source' }],
  ['mc', 'Köpek kuyruğunu ___ göre seni tanıyor.', ['salladığına', 'sallayarak', 'sallamadan'], 0, 'A sign, then a conclusion.', 'علامة ثم استنتاج.', { skill: 'think' }],
  ['mc', 'Bütün yaz burada ___ göre bir ev kiralayalım.', ['kalacağımıza', 'kaldık', 'kalacağız'], 0, 'A fixed plan.', 'خطة ثابتة.', { skill: 'think' }],
  ['mc', '“Işık yandığına göre evdeler.” Does the speaker see them?', [['No, he concludes it', 'لا، يستنتج ذلك'], ['Yes', 'نعم'], ['He is with them', 'هو معهم']], 0, 'He sees only the light.', 'يرى الضوء فقط.', { plain: true, pr: '\u200e“Işık yandığına göre evdeler.”\u200e هل يراهم المتكلم؟', skill: 'think' }],
  ['fill', 'Hatırladığım___ göre sokağın sonunda bir fırın vardı.', 'a', 'dative', 'hatırladığım-a.', 'hatırladığım-a.', { stem: 'hatırladığım', skill: 'source' }],
  ['fill', 'Cevap vermediğiniz___ göre soruyu anlamadınız.', 'e', 'dative', 'vermediğiniz-e.', 'vermediğiniz-e.', { stem: 'vermediğiniz', skill: 'think' }],
  ['do', 'Name the source: annem', 'اذكر المصدر: أمي', 'Küçükken hiç ağlamazmışım. (söyle-)', 'Annemin söylediğine göre küçükken hiç ağlamazmışım.|Annemin dediğine göre küçükken hiç ağlamazmışım.', 'annem-in söylediğin-e göre.', '‏annem-in söylediğin-e göre.', { skill: 'source' }],
  ['tr', 'Since you’re silent, I’m right. (sen, göre)', 'بما أنك صامت فأنا على حق.', 'Sustuğuna göre haklıyım.|Sustuğuna göre ben haklıyım.', { skill: 'think' }],
  ['tr', 'According to what the doctor said it isn’t serious.', 'حسب ما قال الطبيب، الأمر ليس خطيرًا.', 'Doktorun söylediğine göre ciddi değil.|Doktorun söylediğine göre ciddi değilmiş.|Doktorun dediğine göre ciddi değil.|Doktorun dediğine göre ciddi değilmiş.', { skill: 'source' }],
  ['fix', 'Sen aç olduğun göre yiyelim.', 'Sen aç olduğuna göre yiyelim.|Aç olduğuna göre yiyelim.', 'olduğun-a göre.', '‏olduğun-a göre.', { skill: 'think' }]
],
recall: [['From what I’ve heard they’ve moved.', 'حسب ما سمعت، لقد انتقلوا.', 'Duyduğuma göre taşınmışlar.'], ['Since you’re silent, I’m right. (sen)', 'بما أنك صامت فأنا على حق.', 'Sustuğuna göre haklıyım.'], ['Since we’re going tomorrow, let’s get ready.', 'بما أننا سنذهب غدًا فلنستعد.', 'Yarın gideceğimize göre hazırlanalım.'], ['Since he isn’t coming, we can start.', 'بما أنه لن يأتي فيمكننا البدء.', 'Gelmeyeceğine göre başlayabiliriz.'], ['You don’t know what you’re talking about. (sen)', 'أنت تتكلم دون علم.', 'Ezbere konuşuyorsun.'], ['to give advice to the young', 'نصح الشباب', 'gençlere öğüt vermek'], ['to trust one’s intuition', 'الثقة بالحدس', 'önsezisine güvenmek']],
skills: { source: ['naming a source', 'ذكر المصدر'], think: ['concluding from a fact', 'الاستنتاج من حقيقة'] }
});
