/* A1 · 3A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a1-3a', {
tag: 'a1-iyor', min: 130, sittings: 5,
can: [['Say what you are doing now', 'أن تقول ماذا تفعل الآن'], ['Tell about a normal day', 'أن تحكي عن يوم عادي'], ['Say what you do not do', 'أن تقول ما لا تفعله'], ['Ask people about their day', 'أن تسأل الناس عن يومهم']],
warm: [
  ['a1-tobe', ['do', 'Say it about yourself', 'قلها عن نفسك', 'Selin evde.', 'Evdeyim.|Ben evdeyim.', 'ben: -yim. The same endings come back today.', '‏ben: ‎-yim.‎ تعود اللواحق نفسها اليوم.']],
  ['a1-tobe', ['do', 'Ask your friend if it is true', 'اسأل صديقك هل هذا صحيح', 'Yorgunsun.', 'Yorgun musun?', 'The person goes to mI.', 'تنتقل اللاحقة إلى mI.']],
  ['a1-numbers', ['fill', 'Saat 7: saat ___', 'yedi', 'number', '7 is yedi.', '7 هي yedi.']]
],
intro: {
  title: 'Şu an ne yapıyorsun?', en: 'What are you doing right now?', ar: 'ماذا تفعل الآن؟',
  scene: ['Lina calls her friend Elif. It is Saturday morning, and Elif’s home is very noisy.', 'تتصل لينا بصديقتها أليف صباح السبت، وبيت أليف صاخب جدًا.'],
  lines: [
    ['Lina', 'Alo Elif! Ne yapıyorsun?', 'Hello Elif! What are you doing?', 'ألو أليف! ماذا تفعلين؟'],
    ['Elif', 'Kahvaltı hazırlıyorum. Sen?', 'I’m making breakfast. And you?', 'أحضّر الفطور. وأنتِ؟'],
    ['Lina', 'Ben çalışıyorum ama anlamıyorum! Türkçe zor.', 'I’m studying, but I don’t understand! Turkish is hard.', 'أدرس لكنني لا أفهم! التركية صعبة.'],
    ['Elif', 'Bir dakika… Can, ne yapıyorsun?!', 'One minute… Can, what are you doing?!', 'لحظة… جان، ماذا تفعل؟!'],
    ['Lina', 'Ne oluyor?', 'What’s going on?', 'ماذا يحدث؟'],
    ['Elif', 'Can salonda top oynuyor. Kedi de koşuyor!', 'Can is playing ball in the living room. And the cat is running!', 'جان يلعب بالكرة في الصالة، والقطة تركض!'],
    ['Lina', 'Çok eğlenceli! Kahvaltıda ne var?', 'What fun! What is there for breakfast?', 'ممتع جدًا! ماذا يوجد على الفطور؟'],
    ['Elif', 'Simit, peynir, çay. Seni bekliyoruz!', 'Simit, cheese, tea. We’re waiting for you!', 'سميط وجبن وشاي. نحن في انتظارك!']
  ],
  notice: [
    ['mc', 'yapıyorsun, hazırlıyorum, oynuyor, bekliyoruz: what is the same in all of them?', [['-yor', '-yor'], ['the last letter', 'الحرف الأخير'], ['the first letter', 'الحرف الأول']], 0, '-yor never changes. It says: this is happening.', '‎-yor لا تتغير أبدًا، وتعني أن الفعل يحدث.', { plain: true, pr: '‏yapıyorsun, hazırlıyorum, oynuyor, bekliyoruz: ما المشترك بينها؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Elif ne yapıyor?', ['Kahvaltı hazırlıyor.', 'Top oynuyor.', 'Çalışıyor.'], 0, '“Kahvaltı hazırlıyorum.”', '«Kahvaltı hazırlıyorum.»', { no: { 'Top oynuyor.': ['That is Can.', 'هذا جان.'], 'Çalışıyor.': ['That is Lina.', 'هذه لينا.'] } }]
  ]
},
rules: [
  { h: ['When do we use -Iyor?', 'متى نستخدم ‎-Iyor؟'],
    p: [['For what is happening now: Çay içiyorum, I’m drinking tea.', 'لما يحدث الآن: ‏Çay içiyorum‎ أشرب الشاي.'], ['In daily speech also for habits (Her gün çalışıyorum, I work every day) and for near plans (Yarın gidiyorum, I’m going tomorrow). One form for three uses.', 'وفي الكلام اليومي للعادات أيضًا (Her gün çalışıyorum أعمل كل يوم) وللخطط القريبة (Yarın gidiyorum أذهب غدًا). صيغة واحدة لثلاثة استخدامات، مثل المضارع في العربية.']],
    check: [['mc', '“Yarın çalışmıyorum” means …', [['I’m not working tomorrow', 'لا أعمل غدًا'], ['I’m not working now', 'لا أعمل الآن'], ['I didn’t work yesterday', 'لم أعمل أمس']], 0, 'Yarın, tomorrow: a plan.', '‏yarın غدًا: خطة.', { plain: true, pr: '‏«Yarın çalışmıyorum» تعني …', skill: 'use' }]] },
  { h: ['Build it: verb + ıyor, iyor, uyor, üyor', 'تركيبها: الفعل + ıyor, iyor, uyor, üyor'],
    p: [['Take away -mek or -mak: içmek → iç-. Then look at the last vowel, as always: iç-iyor, çalış-ıyor, otur-uyor, gör-üyor.', 'احذف ‎-mek أو ‎-mak: ‏içmek → iç-.‎ ثم انظر إلى آخر حركة كالعادة: ‏iç-iyor, çalış-ıyor, otur-uyor, gör-üyor.']],
    parts: [[[['iç', 's', 'drink', 'شرب'], ['iyor', 't', 'now', 'الآن'], ['um', 'e', 'I', 'أنا']], 'I am drinking', 'أشرب'], [[['otur', 's', 'sit', 'جلس'], ['uyor', 't', 'now', 'الآن'], ['uz', 'e', 'we', 'نحن']], 'we are sitting', 'نجلس']],
    build: { ends: ['ıyor', 'iyor', 'uyor', 'üyor'], words: [['yap', 'ıyor'], ['iç', 'iyor'], ['otur', 'uyor'], ['kalk', 'ıyor'], ['konuş', 'uyor'], ['bil', 'iyor'], ['gör', 'üyor'], ['dur', 'uyor']] },
    check: [['suf', 'Bebek uyu___.', 'yor', ['yor', 'uyor', 'iyor', 'ıyor'], 'uyu- already ends in u, so only -yor.', 'تنتهي uyu- بـ u إذن ‎-yor فقط.', { stem: 'uyu', skill: 'vowel', hint: ['The verb already ends in ı, i, u or ü. Do you need another one?', 'ينتهي الفعل أصلًا بـ ı أو i أو u أو ü. هل تحتاج إلى حركة أخرى؟'], no: { 'uyor': ['That gives uyuuyor. One u is enough.', 'هذا يعطي uyuuyor. حركة u واحدة تكفي.'], 'iyor': ['Two vowels would meet, and the last vowel is u.', 'ستلتقي حركتان، وآخر حركة u.'], 'ıyor': ['Two vowels would meet, and the last vowel is u.', 'ستلتقي حركتان، وآخر حركة u.'] } }]] },
  { h: ['Who? Add the person', 'من؟ أضف الشخص'],
    p: [['After -yor the last vowel is always o, so the person is always -um, -sun, –, -uz, -sunuz, -lar. These you know from 2C.', 'بعد ‎-yor تكون آخر حركة o دائمًا، لذلك تكون اللواحق دائمًا ‎-um, -sun, –, -uz, -sunuz, -lar.‎ وأنت تعرفها من 2C.']],
    table: { head: ['', 'çalışmak', 'gelmek'], rows: [['ben', 'çalışıyorum', 'geliyorum'], ['sen', 'çalışıyorsun', 'geliyorsun'], ['o', 'çalışıyor', 'geliyor'], ['biz', 'çalışıyoruz', 'geliyoruz'], ['siz', 'çalışıyorsunuz', 'geliyorsunuz'], ['onlar', 'çalışıyor(lar)', 'geliyor(lar)']] },
    check: [['mc', 'Ablam ve ben: “Film ___.”', ['izliyoruz', 'izliyorum', 'izliyorlar'], 0, 'My sister and I: we.', 'أختي وأنا: نحن.', { skill: 'who', no: { 'izliyorum': ['That is only I.', 'هذه «أنا» فقط.'], 'izliyorlar': ['That is they. But “ben” is one of them!', 'هذه «هم»، لكن ben واحد منهم!'] } }]] },
  { h: ['Verbs that end in a or e', 'أفعال تنتهي بـ a أو e'],
    p: [['a and e become narrow before -yor: başla- → başlıyor, bekle- → bekliyor, oyna- → oynuyor, söyle- → söylüyor. The vowel before them decides which one.', 'تضيق a و e قبل ‎-yor: ‏başla- → başlıyor, bekle- → bekliyor, oyna- → oynuyor, söyle- → söylüyor.‎ والحركة التي قبلها هي التي تقرر.'], ['Four verbs to know: git- → gidiyor, et- → ediyor, ye- → yiyor, de- → diyor.', 'أربعة أفعال تُحفظ: ‏git- → gidiyor, et- → ediyor, ye- → yiyor, de- → diyor.']],
    table: { head: ['Verb', 'Now'], rows: [['başlamak', 'başlıyor'], ['beklemek', 'bekliyor'], ['oynamak', 'oynuyor'], ['söylemek', 'söylüyor'], ['gitmek', 'gidiyor'], ['yemek', 'yiyor']] },
    check: [['mc', 'Ders dokuzda ___. (başla-)', ['başlıyor', 'başlayor', 'başlaıyor'], 0, 'a narrows to ı.', 'تضيق a إلى ı.', { skill: 'narrow', no: { 'başlayor': ['Good idea, but a cannot stand before -yor.', 'فكرة جيدة، لكن a لا تقف قبل ‎-yor.'], 'başlaıyor': ['Two vowels cannot meet.', 'لا تلتقي حركتان.'] } }]] },
  { h: ['Not doing: -mıyor, -miyor, -muyor, -müyor', 'النفي: ‎-mıyor, -miyor, -muyor, -müyor'],
    p: [['Put m before -Iyor: iç-iyor, iç-mi-yor. There is no değil here.', 'ضع m قبل ‎-Iyor: ‏iç-iyor, iç-mi-yor.‎ ولا نستخدم değil هنا.']],
    parts: [[[['bil', 's', 'know', 'عرف'], ['mi', 'x', 'not', 'لا'], ['yor', 't', 'now', 'الآن'], ['um', 'e', 'I', 'أنا']], 'I don’t know', 'لا أعرف'], [[['çalış', 's', 'work', 'عمل'], ['mı', 'x', 'not', 'لا'], ['yor', 't', 'now', 'الآن'], ['uz', 'e', 'we', 'نحن']], 'we are not working', 'لا نعمل']],
    check: [['mc', 'You don’t understand the teacher. You say: …', ['Anlamıyorum.', 'Anlıyorum değil.', 'Anlamayorum.'], 0, 'anla- + mı + yor + um.', 'anla- + mı + yor + um.', { pr: 'لم تفهم المعلم فتقول: …', skill: 'not', no: { 'Anlıyorum değil.': ['Değil is for nouns and adjectives. A verb takes -mI.', '‏değil للأسماء والصفات، أما الفعل فيأخذ ‎-mI.'], 'Anlamayorum.': ['The a of -ma narrows before -yor.', 'تضيق a في ‎-ma قبل ‎-yor.'] } }]] },
  { h: ['Asking', 'السؤال'],
    p: [['mu stands after -yor and takes the person: Geliyor musun? Only onlar: Geliyorlar mı?', 'تأتي mu بعد ‎-yor وتأخذ لاحقة الشخص: ‏Geliyor musun?‎ وفقط مع onlar: ‏Geliyorlar mı?'], ['With ne, nerede, kim no mu: Ne yapıyorsun? Nerede oturuyorsun?', 'مع ne و nerede و kim لا نضع mu: ‏Ne yapıyorsun? Nerede oturuyorsun?']],
    check: [['mc', 'You ask a stranger: do you speak English?', ['İngilizce biliyor musunuz?', 'İngilizce biliyorsunuz mu?', 'İngilizce biliyor musun?'], 0, 'mu + sunuz. Turkish says “know” a language.', '‏mu + sunuz.‎ وفي التركية نقول «تعرف» اللغة.', { pr: 'تسأل شخصًا غريبًا: هل تتكلم الإنجليزية؟', skill: 'ask', no: { 'İngilizce biliyorsunuz mu?': ['The person goes to mu.', 'تنتقل اللاحقة إلى mu.'], 'İngilizce biliyor musun?': ['Correct grammar, but he is a stranger: siz.', 'القاعدة صحيحة، لكنه غريب: ‏siz.'] } }]] }
],
graded: [
  { h: ['1. Now', '1. الآن'], ex: [['Çay içiyorum.', 'I’m drinking tea.', 'أشرب الشاي.'], ['Yağmur yağıyor.', 'It’s raining.', 'المطر يهطل.'], ['Telefon çalıyor.', 'The phone is ringing.', 'الهاتف يرن.']] },
  { h: ['2. Every day', '2. كل يوم'], ex: [['Her gün yedide kalkıyorum.', 'I get up at seven every day.', 'أستيقظ كل يوم في السابعة.'], ['Öğlen kantinde yemek yiyoruz.', 'At noon we eat in the canteen.', 'نأكل في المقصف ظهرًا.']] },
  { h: ['3. Saying no', '3. النفي'], ex: [['Et yemiyorum.', 'I don’t eat meat.', 'لا آكل اللحم.'], ['Pazar günü çalışmıyoruz.', 'We don’t work on Sunday.', 'لا نعمل يوم الأحد.'], ['Annem kahve içmiyor.', 'My mother doesn’t drink coffee.', 'أمي لا تشرب القهوة.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Nerede oturuyorsun?', 'Where do you live?', 'أين تسكن؟'], ['— Üsküdar’da oturuyorum. Sen?', 'I live in Üsküdar. And you?', 'أسكن في أسكودار. وأنت؟'], ['— Ben yurtta kalıyorum. Çalışıyor musun?', 'I stay in the dormitory. Do you work?', 'أقيم في السكن. هل تعمل؟'], ['— Hayır, okuyorum.', 'No, I’m studying.', 'لا، أدرس.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Önce duş alıyorum, sonra kahvaltı ediyorum.', 'First I take a shower, then I have breakfast.', 'أستحم أولًا ثم أفطر.'], ['Hafta içi erken kalkıyorum ama hafta sonu geç yatıyorum.', 'On weekdays I get up early, but at the weekend I go to bed late.', 'أستيقظ باكرًا في أيام الأسبوع لكنني أنام متأخرًا في العطلة.'], ['Televizyon izlemiyoruz, konuşuyoruz.', 'We don’t watch TV, we talk.', 'لا نشاهد التلفاز بل نتحدث.']] }
],
coreNote: ['Learn each verb with one thing you really do.', 'تعلّم كل فعل مع شيء تفعله حقًا.'],
core: [
  { h: ['My morning', 'صباحي'], w: [['kalkmak', [['yedide kalkıyorum', 'I get up at seven', 'أستيقظ في السابعة']], [['erken kalkmak', 'to get up early', 'الاستيقاظ باكرًا']]], ['kahvaltı etmek', [['kahvaltı ediyorum', 'I have breakfast', 'أفطر']], [['evde kahvaltı etmek', 'to have breakfast at home', 'الإفطار في البيت']]], ['duş almak', [['duş alıyorum', 'I take a shower', 'أستحم']], [['sabah duş almak', 'to shower in the morning', 'الاستحمام صباحًا']]]] },
  { h: ['Work and study', 'العمل والدراسة'], w: [['çalışmak', [['çalışıyorum', 'I work', 'أعمل']], [['bir ofiste çalışmak', 'to work in an office', 'العمل في مكتب']]], ['başlamak', [['başlıyor', 'it starts', 'يبدأ']], [['dokuzda başlamak', 'to start at nine', 'البدء في التاسعة']]], ['anlamak', [['anlamıyorum', 'I don’t understand', 'لا أفهم']], [['çok iyi anlamak', 'to understand very well', 'الفهم جيدًا']]]] },
  { h: ['Evening', 'المساء'], w: [['dinlenmek', [['dinleniyorum', 'I’m resting', 'أرتاح']], [['evde dinlenmek', 'to rest at home', 'الراحة في البيت']]], ['yatmak', [['on birde yatıyorum', 'I go to bed at eleven', 'أنام في الحادية عشرة']], [['geç yatmak', 'to go to bed late', 'النوم متأخرًا']]], ['konuşmak', [['konuşuyoruz', 'we are talking', 'نتحدث']], [['Türkçe konuşmak', 'to speak Turkish', 'التحدث بالتركية']]]] }
],
extra: [['önce, sonra', 'first, then', 'أولًا، ثم'], ['şu an', 'right now', 'الآن'], ['hafta sonu', 'at the weekend', 'في نهاية الأسبوع'], ['saat yedide', 'at seven o’clock', 'في الساعة السابعة'], ['simit', 'a round bread with sesame', 'سميط'], ['Ne oluyor?', 'What’s going on?', 'ماذا يحدث؟'], ['o zaman', 'then, in that case', 'إذن'], ['seni', 'you (object, lesson 4C)', 'ـكَ / ـكِ (الدرس 4C)']],
sets: [
  { h: ['Time words', 'كلمات الوقت'], from: 'hayat', to: 'beraber', tip: ['They answer “when?”. Start each sentence with one of them.', 'تجيب عن «متى؟». ابدأ كل جملة بواحدة منها.'] },
  { h: ['People and places', 'الناس والأماكن'], from: 'anne', to: 'restoran', tip: ['For the second sitting.', 'للجلسة الثانية.'] },
  { h: ['At home', 'في البيت'], from: 'kanepe', to: 'sağlıklı', tip: ['For the third sitting.', 'للجلسة الثالثة.'] },
  { h: ['Verbs of the day', 'أفعال اليوم'], from: 'kalkmak', to: 'dinlenmek', tip: ['The heart of the lesson. Tell your day with them, in order.', 'قلب الدرس. احكِ يومك بها بالترتيب.'] },
  { h: ['Verbs of talking and thinking', 'أفعال الكلام والتفكير'], from: 'konuşmak', to: 'durmak', tip: ['For the fifth sitting.', 'للجلسة الخامسة.'] }
],
guided: [
  ['match', [['ben', 'okuyorum'], ['sen', 'okuyorsun'], ['o', 'okuyor'], ['biz', 'okuyoruz'], ['siz', 'okuyorsunuz']], 'Match the person with the form.', 'صل الضمير بالصيغة.'],
  ['suf', 'Babam gazete oku___.', 'yor', ['yor', 'uyor', 'ıyor'], 'oku- ends in u, so only -yor.', 'تنتهي oku- بـ u إذن ‎-yor فقط.', { stem: 'oku', skill: 'vowel', hint: ['Does the verb end in a vowel already?', 'هل ينتهي الفعل بحركة أصلًا؟'], see: ['Bebek uyuyor.', 'The baby is sleeping.', 'الرضيع نائم.'], no: { 'uyor': ['One u is enough.', 'حركة u واحدة تكفي.'], 'ıyor': ['The verb already has its vowel.', 'في الفعل حركته أصلًا.'] } }],
  ['suf', 'Bugün çok çalış___um.', 'ıyor', ['ıyor', 'iyor', 'uyor', 'üyor'], 'çalış-: the last vowel is ı.', 'çalış-: آخر حركة ı.', { stem: 'çalış', skill: 'vowel', hint: ['Dot or no dot?', 'بنقطة أم بلا نقطة؟'], see: ['Kahve yapıyorum.', 'I’m making coffee.', 'أصنع القهوة.'] }],
  ['mc', 'Otobüs ___, taksiyle gidiyorum. (gel-, not)', ['gelmiyor', 'geliyor', 'gelmiyorum'], 0, 'The bus is not coming: -mi- and no person ending.', 'الحافلة لا تأتي: ‎-mi- وبلا لاحقة شخص.', { pr: 'الحافلة لا تأتي فأذهب بالتاكسي: ‏Otobüs ___, taksiyle gidiyorum. ‏(gel-)', skill: 'not', hint: ['Who is not coming: I or the bus?', 'من الذي لا يأتي: أنا أم الحافلة؟'], no: { 'geliyor': ['Then you would not need a taxi.', 'عندئذ لا تحتاج إلى تاكسي.'], 'gelmiyorum': ['That says “I am not coming”.', 'هذه تعني «أنا لا آتي».'] } }],
  ['mc', 'Çocuklar parkta ___. (koş-)', ['koşuyorlar', 'koşuyoruz', 'koşıyorlar'], 0, 'koş-: o, so -uyor.', 'koş-: حركة o إذن ‎-uyor.', { skill: 'vowel', hint: ['Last vowel of koş-?', 'ما آخر حركة في koş-؟'], no: { 'koşuyoruz': ['That is “we”.', 'هذه «نحن».'], 'koşıyorlar': ['After o comes u.', 'بعد o تأتي u.'] } }],
  ['order', 'Hafta sonu ne yapıyorsunuz?', 'What do you do at the weekend?', 'ماذا تفعلون في نهاية الأسبوع؟', { hint: ['The verb comes last.', 'الفعل في الآخر.'] }],
  ['fill', 'Selin müzik ___. (dinle-)', 'dinliyor', '-Iyor', 'dinle-: e narrows to i.', 'dinle-: تضيق e إلى i.', { skill: 'narrow', hint: ['What happens to e before -yor?', 'ماذا يحدث لـ e قبل ‎-yor؟'] }],
  ['fill', 'Sen Türkçe biliyor ___?', 'musun', 'question', 'mu + sun.', '‏mu + sun.', { skill: 'ask', hint: ['The last vowel of biliyor is o. And who is asked?', 'آخر حركة في biliyor هي o. ومن المسؤول؟'] }]
],
practice: [
  ['fill', 'Ben Ankara’da ___. (yaşa-)', 'yaşıyorum', '-Iyor', 'yaşa- → yaşıyor + um.', 'yaşa- → yaşıyor + um.', { skill: 'narrow' }],
  ['fill', 'Biz akşam yemek ___. (ye-)', 'yiyoruz', '-Iyor', 'ye- → yiyor + uz.', 'ye- → yiyor + uz.', { skill: 'narrow' }],
  ['fill', 'Elif bugün işe ___. (git-, not)', 'gitmiyor', '-mIyor', 'git- + mi + yor. The t stays, because m follows.', 'git- + mi + yor.‎ تبقى t لأن بعدها m.', { skill: 'not' }],
  ['do', 'Say that it is not so', 'انفِ الجملة', 'Seni duyuyorum.', 'Seni duymuyorum.', 'duy- + mu + yor + um.', 'duy- + mu + yor + um.', { skill: 'not' }],
  ['do', 'Ask your friend if it is true', 'اسأل صديقك هل هذا صحيح', 'Erken kalkıyorsun.', 'Erken kalkıyor musun?', 'The person goes to mu.', 'تنتقل اللاحقة إلى mu.', { skill: 'ask' }],
  ['do', 'Say it about yourself', 'قلها عن نفسك', 'Kerem kitap okuyor.', 'Kitap okuyorum.|Ben kitap okuyorum.', 'ben: -um.', '‏ben: ‎-um.', { skill: 'who' }],
  ['tr', 'What are you doing? (sen)', 'ماذا تفعل؟', 'Ne yapıyorsun?|Sen ne yapıyorsun?', { skill: 'ask' }],
  ['tr', 'I don’t know.', 'لا أعرف.', 'Bilmiyorum.|Ben bilmiyorum.', { skill: 'not' }],
  ['fix', 'Ben çay içiyor.', 'Ben çay içiyorum.', 'ben: -um.', '‏ben: ‎-um.', { skill: 'who' }],
  ['fix', 'Kedi uyumıyor.', 'Kedi uyumuyor.', 'After u comes -mu-.', 'بعد u تأتي ‎-mu-.', { skill: 'not' }],
  ['build', 'biz / hafta sonu / geç / kalk-', 'Biz hafta sonu geç kalkıyoruz.|Hafta sonu geç kalkıyoruz.', 'Say when you get up at the weekend.', 'قل متى تستيقظون في العطلة.', { skill: 'vowel' }]
],
dictation: [['Ne yapıyorsun?', 'What are you doing?', 'ماذا تفعل؟'], ['Üzgünüm, anlamıyorum.', 'Sorry, I don’t understand.', 'آسف، لا أفهم.'], ['Her gün yedide kalkıyorum.', 'I get up at seven every day.', 'أستيقظ كل يوم في السابعة.']],
readMore: [
  ['mc', 'Why is Derya’s day different?', [['She works at night', 'تعمل ليلًا'], ['She does not work', 'لا تعمل'], ['She lives alone', 'تعيش وحدها']], 0, 'gece çalışıyorum, gündüz uyuyorum.', '‏gece çalışıyorum, gündüz uyuyorum.', { plain: true, pr: 'لماذا يوم درية مختلف؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'At the end she says “İyi geceler! Ya da… günaydın!”. Why?', [['It is morning, but she goes to bed', 'الوقت صباح لكنها تذهب إلى النوم'], ['She is angry', 'هي غاضبة'], ['Her clock is broken', 'ساعتها معطلة']], 0, 'The sun rises and she lies down.', 'تشرق الشمس وهي تنام.', { plain: true, pr: 'تقول في النهاية \u200e“İyi geceler! Ya da… günaydın!”\u200e. لماذا؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text and write three short sentences about Derya’s day.', 'أغلق النص واكتب ثلاث جمل قصيرة عن يوم درية.'], model: 'Derya gece çalışıyor, gündüz uyuyor. Akşam eşiyle yemek yiyor. Sabah sekizde eve dönüyor.' },
mission: { title: ['My day in one minute', 'يومي في دقيقة'], task: ['Tell your normal day aloud, from morning to night. Do not stop to correct yourself; do it twice.', 'احكِ يومك العادي بصوت عالٍ من الصباح إلى الليل. لا تتوقف للتصحيح، وأعده مرتين.'],
  steps: [['When do you get up?', 'متى تستيقظ؟'], ['What do you do first, and then?', 'ماذا تفعل أولًا ثم ماذا؟'], ['Where do you work or study?', 'أين تعمل أو تدرس؟'], ['One thing you do not do', 'شيء لا تفعله'], ['What do you do in the evening?', 'ماذا تفعل مساءً؟']],
  model: 'Her gün yedide kalkıyorum. Önce duş alıyorum, sonra kahvaltı ediyorum. Üniversitede okuyorum. Öğlen kantinde yemek yiyorum. Et yemiyorum. Akşam ders çalışıyorum ve müzik dinliyorum. On birde yatıyorum.' },
aloud: ['Şu an ne yapıyorsun?', 'Kahvaltı hazırlıyorum.', 'Biraz Türkçe biliyorum.', 'Pazar günü çalışmıyoruz.'],
auto: { min: 25, need: [['any', 1, 'önce', 'önce', 'önce'], ['any', 1, 'sonra', 'sonra', 'sonra']] },
slips: [
  { who: 'ar', bad: 'Ben içiyor çay.', good: 'Ben çay içiyorum.', why: ['The verb comes last, and it carries the person.', 'في العربية الفعل أولًا، أما في التركية ففي الآخر ويحمل لاحقة الشخص.'] },
  { who: 'en', bad: 'Ben çalışıyorum değil.', good: 'Çalışmıyorum.', why: ['Verbs are negated with -mI, not with değil.', 'ننفي الفعل بـ ‎-mI لا بـ değil.'] },
  { who: 'all', bad: 'bekleyor', good: 'bekliyor', why: ['e narrows before -yor.', 'تضيق e قبل ‎-yor.'] },
  { who: 'all', bad: 'Geliyorsun mu?', good: 'Geliyor musun?', why: ['The person goes to mu.', 'تنتقل اللاحقة إلى mu.'] },
  { who: 'all', bad: 'Ne yapıyor musun?', good: 'Ne yapıyorsun?', why: ['Ne is already a question.', '‏ne سؤال أصلًا.'] }
],
test: [
  ['suf', 'Kuş uç___.', 'uyor', ['ıyor', 'iyor', 'uyor', 'üyor'], 'uç-: u.', 'uç-: حركة u.', { stem: 'uç', skill: 'vowel' }],
  ['suf', 'Annem çiçek ver___.', 'iyor', ['ıyor', 'iyor', 'uyor', 'üyor'], 'ver-: e.', 'ver-: حركة e.', { stem: 'ver', skill: 'vowel' }],
  ['fill', 'Sen ne ___? (bekle-)', 'bekliyorsun', '-Iyor', 'bekle- → bekliyor + sun.', 'bekle- → bekliyor + sun.', { skill: 'narrow' }],
  ['fill', 'Ben bugün ders ___. (çalış-, not)', 'çalışmıyorum', '-mIyor', 'çalış- + mı + yor + um.', 'çalış- + mı + yor + um.', { skill: 'not' }],
  ['mc', 'Selin ve Mei şimdi yemek ___.', ['pişiriyorlar', 'pişiriyoruz', 'pişiriyorsunuz'], 0, 'Selin and Mei: they.', 'سيلين ومي: ‏onlar.', { skill: 'who' }],
  ['do', 'Say that it is not so', 'انفِ الجملة', 'Banyo temizliyoruz.', 'Banyo temizlemiyoruz.', 'temizle- + mi + yor + uz.', 'temizle- + mi + yor + uz.', { skill: 'not' }],
  ['do', 'Ask politely (siz) if it is true', 'اسأل بأدب (siz) هل هذا صحيح', 'Burada oturuyorsunuz.', 'Burada oturuyor musunuz?|Burada mı oturuyorsunuz?', 'mu + sunuz.', '‏mu + sunuz.', { skill: 'ask' }],
  ['tr', 'I am waiting at the stop.', 'أنتظر في الموقف.', 'Durakta bekliyorum.|Ben durakta bekliyorum.', { skill: 'narrow' }],
  ['fix', 'Biz müzik dinliyorlar.', 'Biz müzik dinliyoruz.', 'biz: -uz.', '‏biz: ‎-uz.', { skill: 'who' }],
  ['fix', 'Babam çay içiyor değil.', 'Babam çay içmiyor.', 'A verb takes -mI.', 'الفعل يأخذ ‎-mI.', { skill: 'not' }]
],
recall: [['I am drinking tea.', 'أشرب الشاي.', 'Çay içiyorum.'], ['What are you doing? (sen)', 'ماذا تفعل؟', 'Ne yapıyorsun?'], ['I don’t understand.', 'لا أفهم.', 'Anlamıyorum.'], ['Do you know Turkish? (siz)', 'هل تعرف التركية؟ (siz)', 'Türkçe biliyor musunuz?'], ['The lesson starts at nine.', 'يبدأ الدرس في التاسعة.', 'Ders dokuzda başlıyor.'], ['First breakfast, then work', 'الفطور أولًا ثم العمل', 'önce kahvaltı, sonra iş'], ['We don’t work on Sunday.', 'لا نعمل يوم الأحد.', 'Pazar günü çalışmıyoruz.']],
skills: { use: ['when to use it', 'متى نستخدمها'], vowel: ['the vowel before -yor', 'الحركة قبل ‎-yor'], narrow: ['a and e before -yor', '‏a و e قبل ‎-yor'], who: ['which person', 'أي شخص'], not: ['saying no', 'النفي'], ask: ['asking', 'السؤال'] }
});
