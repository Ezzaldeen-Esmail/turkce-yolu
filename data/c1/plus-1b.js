/* C1 · 1B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-1b', {
tag: 'c1-acakti', min: 90, sittings: 3,
can: [['Tell about plans that failed', 'أن تحكي عن خطط لم تتحقق'], ['Say what you should not have done', 'أن تقول ما كان ينبغي ألا تفعله'], ['Remind somebody of a promise', 'أن تذكّر شخصًا بوعد'], ['Excuse yourself honestly', 'أن تعتذر بصدق']],
warm: [
  ['a2-acak', ['fill', 'Yarın seni ara___. (ben)', 'yacağım', 'future, ben', 'ara-y-acağ-ım.', 'ara-y-acağ-ım.', { stem: 'ara' }]],
  ['c1-ardi', ['mc', 'Çocukken her yaz denize ___.', ['girerdim', 'giriyorum', 'gireceğim'], 0, 'A habit that is over.', 'عادة انتهت.', { no: { 'giriyorum': ['That is now.', 'هذه الآن.'], 'gireceğim': ['That is the future.', 'هذه المستقبل.'] } }]],
  ['c1-ardi', ['fix', 'Az kalsın düştüm.', 'Az kalsın düşüyordum.', 'nearly: -Iyordu.', 'كاد: ‎-Iyordu.']]
],
intro: {
  title: 'Pazartesi başlayacaktım', en: 'I was going to start on Monday', ar: 'كنت سأبدأ يوم الاثنين',
  scene: ['Friday evening. In January Lina and Tomás both joined a gym.', 'مساء الجمعة. في يناير اشترك لينا وتوماس كلاهما في نادٍ رياضي.'],
  lines: [
    ['Lina', 'Bugün spora gidecektik. Neredeydin?', 'We were going to go to the gym today. Where were you?', 'كنا سنذهب اليوم إلى النادي. أين كنت؟'],
    ['Tomás', 'Gelecektim! Tam çıkıyordum, yağmur başladı.', 'I was going to come! I was just leaving when it started raining.', 'كنت سآتي! كنت خارجًا فبدأ المطر.'],
    ['Lina', 'Spor salonunun çatısı var, Tomás. Bana söz vermeyecektin o zaman.', 'The gym has a roof, Tomás. Then you shouldn’t have promised me.', 'للنادي سقف يا توماس. ما كان ينبغي أن تعدني إذن.'],
    ['Tomás', 'Haklısın. O üçüncü baklavayı da yemeyecektim.', 'You’re right. And I shouldn’t have eaten that third baklava.', 'معك حق. وما كان ينبغي أن آكل قطعة البقلاوة الثالثة.'],
    ['Lina', 'Hani benimle paylaşacaktın?', 'Weren’t you going to share it with me?', 'ألم تكن ستتقاسمها معي؟'],
    ['Tomás', 'Paylaşacaktım … ama yağmur başladı.', 'I was going to … but it started raining.', 'كنت سأفعل … لكن المطر بدأ.']
  ],
  notice: [
    ['mc', '“Gelecektim.” Did he come?', [['No; it was only a plan', 'لا، كانت خطة فقط'], ['Yes', 'نعم'], ['He will come tomorrow', 'سيأتي غدًا']], 0, 'A plan in the past that came to nothing.', 'خطة في الماضي لم تتحقق.', { plain: true, pr: '\u200e“Gelecektim.”\u200e هل أتى؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Tomás neye pişman?', ['Üç baklava yediğine', 'Spora gittiğine', 'Yağmurda yürüdüğüne'], 0, '“Üçüncü baklavayı da yemeyecektim.”', '«Üçüncü baklavayı da yemeyecektim.»']
  ]
},
rules: [
  { h: ['Future + past: gel-ecek-ti', 'مستقبل + ماضٍ: ‏gel-ecek-ti'],
    p: [['Take the future and add -tI (after k always t): gelecek → gelecekti. Then the person: gelecektim, gelecektin, gelecektik.', 'خذ المستقبل وأضف ‎-tI (بعد k دائمًا t): ‏gelecek ← gelecekti. ثم الشخص: ‏gelecektim, gelecektin, gelecektik.']],
    parts: [[[['ara', 's', 'call', 'يتصل'], ['yacak', 't', 'future', 'مستقبل'], ['tı', 't', 'past', 'ماضٍ'], ['m', 'e', 'I', 'أنا']], 'I was going to call', 'كنت سأتصل']],
    check: [['mc', 'Biz de bu filmi ___.', ['izleyecektik', 'izleyecekdik', 'izleyeceğizdik'], 0, 'izle-y-ecek-ti-k.', '‏izle-y-ecek-ti-k.', { skill: 'form', no: { 'izleyecekdik': ['After k: t.', 'بعد k: ‏t.'], 'izleyeceğizdik': ['The person comes once, at the end.', 'الشخص مرة واحدة في الآخر.'] } }]] },
  { h: ['A plan, and what came instead', 'خطة وما حدث بدلًا منها'],
    p: [['The second half often begins with ama: Seni arayacaktım ama unuttum. With tam: Tam çıkacaktık, telefon çaldı, we were just about to leave.', 'وغالبًا يبدأ النصف الثاني بـ ama: ‏Seni arayacaktım ama unuttum.‎ ومع tam: ‏Tam çıkacaktık, telefon çaldı كنا على وشك الخروج.']],
    pair: [['Seni arayacağım.', 'I’ll call you. (still to come)', 'سأتصل بك. (لم يأتِ بعد)'], ['Seni arayacaktım.', 'I was going to call you. (I didn’t)', 'كنت سأتصل بك. (لم أفعل)']],
    check: [['mc', 'Sana kahve ___ ama kahve bitmiş.', ['yapacaktım', 'yapacağım', 'yapardım'], 0, 'A plan that failed.', 'خطة لم تتحقق.', { skill: 'plan', no: { 'yapacağım': ['Without coffee you can’t promise it.', 'لا يمكن الوعد بلا قهوة.'], 'yapardım': ['That is a habit.', 'هذه عادة.'] } }]] },
  { h: ['Regret: söylemeyecektim', 'ندم: ‏söylemeyecektim'],
    p: [['Negative + ben: it happened, and I am sorry. O sözü söylemeyecektim. You know söylememeliydim (B1); this one is shorter and more spoken.', 'نفي + ben: حدث الأمر وأنا نادم. ‏O sözü söylemeyecektim.‎ تعرف söylememeliydim ‏(B1)، وهذه أقصر وأقرب إلى الكلام.']],
    check: [['mc', '“Bu ayakkabıyı almayacaktım.” Did he buy it?', [['Yes, and he is sorry', 'نعم، وهو نادم'], ['No', 'لا'], ['Not yet', 'ليس بعد']], 0, 'Regret: it did happen.', 'ندم: لقد حدث.', { plain: true, pr: '\u200e“Bu ayakkabıyı almayacaktım.”\u200e هل اشتراه؟', skill: 'regret', no: { 'No': ['Then there would be nothing to regret.', 'عندها لا شيء يندم عليه.'] } }]] },
  { h: ['Reproach: arayacaktın', 'عتاب: ‏arayacaktın'],
    p: [['With sen and siz it sounds like: that is what you should have done. Bana haber verecektin! It is strong; to people you hardly know use keşke haber verseydiniz.', 'ومع sen و siz تعني: هذا ما كان عليك فعله. ‏Bana haber verecektin!‎ وهي قوية؛ ومع من لا تعرفهم جيدًا استخدم ‏keşke haber verseydiniz.']],
    check: [['mc', 'To your boss, politely: …', ['Keşke bana haber verseydiniz.', 'Bana haber verecektin!', 'Haber vermeyecek miydin?'], 0, 'A wish instead of a reproach.', 'تمنٍّ بدلًا من العتاب.', { pr: 'لمديرك بلطف: …', skill: 'regret', no: { 'Bana haber verecektin!': ['sen and a reproach: too strong.', '‏sen وعتاب: قوي جدًا.'], 'Haber vermeyecek miydin?': ['This too is a reproach.', 'هذه أيضًا عتاب.'] } }]] },
  { h: ['Reminding of a promise; asking softly', 'تذكير بوعد؛ وسؤال لطيف'],
    p: [['Hani …-AcAktIn? or -mAyAcAk mIydIn? Hani bana yardım edecektin? Weren’t you going to help me? And softly: Bir şey soracaktım, I just wanted to ask something.', '‏Hani …-AcAktIn?‎ أو ‎-mAyAcAk mIydIn? ‏Hani bana yardım edecektin?‎ ألم تكن ستساعدني؟ وبلطف: ‏Bir şey soracaktım كنت أريد أن أسأل شيئًا.']],
    check: [['mc', 'At the desk of an office: “İyi günler, bir şey ___.”', ['soracaktım', 'sorardım', 'sordum'], 0, 'A soft beginning.', 'بداية لطيفة.', { pr: 'عند مكتب في دائرة: ‏“İyi günler, bir şey ___.”', skill: 'plan', no: { 'sorardım': ['That is a habit.', 'هذه عادة.'], 'sordum': ['You haven’t asked yet.', 'لم تسأل بعد.'] } }]] }
],
graded: [
  { h: ['1. A plan', '1. خطة'], ex: [['Erken yatacaktım.', 'I was going to go to bed early.', 'كنت سأنام مبكرًا.'], ['Bugün gelecekti, gelmedi.', 'He was going to come today; he didn’t.', 'كان سيأتي اليوم ولم يأتِ.']] },
  { h: ['2. with ama and tam', '2. مع ama و tam'], ex: [['Sana yazacaktım ama şarjım bitti.', 'I was going to write to you but my battery died.', 'كنت سأكتب لك لكن نفدت بطاريتي.'], ['Tam uyuyacaktım, telefon çaldı.', 'I was just about to fall asleep when the phone rang.', 'كنت على وشك النوم فرن الهاتف.']] },
  { h: ['3. Regret and reproach', '3. ندم وعتاب'], ex: [['Bu kadar yemeyecektim.', 'I shouldn’t have eaten so much.', 'ما كان ينبغي أن آكل كل هذا.'], ['Hani beni bekleyecektin?', 'Weren’t you going to wait for me?', 'ألم تكن ستنتظرني؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Hani bugün yemeği sen yapacaktın?', 'Weren’t you going to cook today?', 'ألم تكن ستطبخ أنت اليوم؟'], ['— Yapacaktım, tuz bitmiş.', 'I was going to, but the salt has run out.', 'كنت سأفعل لكن الملح نفد.'], ['— Markete gidecektin o zaman.', 'Then you should have gone to the shop.', 'كان عليك أن تذهب إلى المتجر إذن.'], ['— Gittim. Pizzacının yanındaymış …', 'I did. It turns out it’s next to the pizzeria …', 'ذهبت. فتبيّن أنه بجانب محل البيتزا …']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Bu yıl üç ülke gezecektik; ne var ki bütün paramızı evin çatısına harcadık.', 'We were going to travel to three countries this year; however, we spent all our money on the roof of the house.', 'كنا سنزور ثلاث دول هذا العام، غير أننا أنفقنا كل مالنا على سقف البيت.'], ['Ona gerçeği söyleyecektim, ama gözlerindeki sevinci görünce sustum.', 'I was going to tell her the truth, but when I saw the joy in her eyes I kept silent.', 'كنت سأقول لها الحقيقة، لكنني صمتّ عندما رأيت الفرح في عينيها.']] }
],
later: ['In 1C you’ll learn to step back further: aramıştı, he had called.', 'في 1C ستتعلم العودة خطوة أبعد: ‏aramıştı كان قد اتصل.', [['ara', 's', 'call', 'يتصل'], ['mış', 't', 'done', 'تم'], ['tı', 't', 'past', 'ماضٍ']]],
coreNote: ['Learn the time expressions as whole phrases.', 'تعلّم تعابير الوقت كعبارات كاملة.'],
core: [
  { h: ['Time', 'الوقت'], w: [['zaman harcamak', [['zaman harcadım', 'I spent time', 'أنفقت وقتًا']], [['buna çok zaman harcamak', 'to spend a lot of time on this', 'إنفاق وقت كثير على هذا']]], ['zaman kaybetmek', [['zaman kaybettik', 'we lost time', 'أضعنا وقتًا']], [['boş yere zaman kaybetmek', 'to waste time for nothing', 'إضاعة الوقت سدى']]], ['zaman öldürmek', [['zaman öldürüyorum', 'I’m killing time', 'أقتل الوقت']], [['kafede zaman öldürmek', 'to kill time in a café', 'قتل الوقت في مقهى']]], ['zaman almak', [['zaman alır', 'it takes time', 'يستغرق وقتًا']], [['çok zaman almak', 'to take a lot of time', 'يستغرق وقتًا طويلًا']]], ['başını kaşıyacak zamanı olmamak', [['başımı kaşıyacak zamanım yok', 'I’m terribly busy', 'لا وقت لدي حتى لحك رأسي']], [['Başımı kaşıyacak zamanım yok.', 'I haven’t a minute to spare.', 'ليس لدي وقت ولو لحظة.']]]] },
  { h: ['Meeting and missing', 'اللقاء والتخلف'], w: [['sözleşmek', [['sözleştik', 'we agreed to meet', 'تواعدنا']], [['saat altı için sözleşmek', 'to agree on six o’clock', 'الاتفاق على السادسة']]], ['birisini ekmek', [['beni ekti', 'he stood me up', 'أخلف موعده معي']], [['arkadaşını ekmek', 'to stand a friend up', 'يخلف موعده مع صديقه']]], ['kaygılanmak', [['kaygılandım', 'I got worried', 'قلقت']], [['boş yere kaygılanmak', 'to worry for nothing', 'القلق بلا سبب']]]] },
  { h: ['Plans', 'خطط'], w: [['makul', [['makul bir plan', 'a reasonable plan', 'خطة معقولة']], [['makul bir süre', 'a reasonable time', 'مدة معقولة']]], ['ipucu', [['ipuçları', 'hints', 'تلميحات']], [['küçük bir ipucu', 'a little hint', 'تلميح صغير']]], ['iletmek', [['iletirim', 'I’ll pass it on', 'سأوصل ذلك']], [['mesajı iletmek', 'to pass on the message', 'إيصال الرسالة']]], ['rutin', [['rutinim', 'my routine', 'روتيني']], [['günlük rutin', 'daily routine', 'الروتين اليومي']]]] }
],
extra: [['Hani …?', 'didn’t you say …?', 'ألم تقل …؟'], ['tam o sırada', 'just at that moment', 'في تلك اللحظة تمامًا'], ['nedense', 'for some reason', 'لسبب ما'], ['öncelik', 'priority', 'أولوية'], ['ertelemek', 'to postpone', 'يؤجل'], ['vazgeçmek', 'to give up, change one’s mind', 'يتخلى، يعدل عن'], ['yetiştirmek', 'to get done in time', 'ينجز في الوقت'], ['aklımdan çıkmış', 'it slipped my mind', 'غاب عن بالي']],
guided: [
  ['match', [['Arayacağım.', 'I’ll call. · سأتصل.'], ['Arayacaktım.', 'I was going to call. · كنت سأتصل.'], ['Arardım.', 'I used to call. · كنت أتصل عادة.'], ['Arayacaktın!', 'You should have called! · كان عليك أن تتصل!'], ['Aramayacaktım.', 'I shouldn’t have called. · ما كان ينبغي أن أتصل.']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['fill', 'Sana hediye alacak___ ama bulamadım.', 'tım', 'past, ben', 'alacak-tı-m.', 'alacak-tı-m.', { stem: 'alacak', skill: 'form', hint: ['After k: t. And then ben.', 'بعد k: ‏t. ثم ben.'] }],
  ['mc', 'Bugün evi ___ ama elektrik süpürgesi bozuldu.', ['temizleyecektim', 'temizleyeceğim', 'temizlerdim'], 0, 'A plan that failed today.', 'خطة فشلت اليوم.', { skill: 'plan', hint: ['The plan was before; the vacuum cleaner broke.', 'كانت الخطة قبل ذلك ثم تعطلت المكنسة.'], see: ['Sana yazacaktım ama şarjım bitti.', 'I was going to write to you but my battery died.', 'كنت سأكتب لك لكن نفدت بطاريتي.'], no: { 'temizleyeceğim': ['The plan is over.', 'انتهت الخطة.'], 'temizlerdim': ['That is a habit.', 'هذه عادة.'] } }],
  ['order', 'Tam kapıyı açacaktım, anahtar kırıldı.', 'I was just about to open the door when the key broke.', 'كنت على وشك فتح الباب فانكسر المفتاح.', { hint: ['tam opens the sentence.', '‏tam تفتتح الجملة.'] }],
  ['fill', 'O filmi izle___, gece uyuyamadım. (ben, −)', 'meyecektim', 'regret', 'izle-me-y-ecek-ti-m.', 'izle-me-y-ecek-ti-m.', { stem: 'izle', skill: 'regret', hint: ['me + y + ecek + ti + m', 'النفي أولًا: ‏me + y + ecek + ti + m'] }],
  ['mc', '___ bana kitabını getirecektin?', ['Hani', 'Tam', 'Mademki'], 0, 'Hani reminds of a promise.', '‏Hani تذكّر بوعد.', { skill: 'plan', hint: ['What about your promise?', 'أين وعدك؟'], no: { 'Tam': ['That is “just about to”.', 'هذه «على وشك».'], 'Mademki': ['That is “since”.', 'هذه «ما دام».'] } }],
  ['mc', 'Arkadaşın iki saat geç geldi, haber vermedi: “Beni ___!”', ['arayacaktın', 'arayacağım', 'ararım'], 0, 'You should have called me.', 'كان عليك أن تتصل بي.', { skill: 'regret', hint: ['A reproach to sen.', 'عتاب لـ sen.'], no: { 'arayacağım': ['That is ben.', 'هذه ben.'], 'ararım': ['That is ben.', 'هذه ben.'] } }],
  ['fill', 'Bana yardım etmeyecek ___? (sen)', 'miydin', 'weren’t you going to', 'mi-y-di-n.', '‏mi-y-di-n.', { skill: 'form', hint: ['As in gider miydin?', 'كما في ‏gider miydin?'] }]
],
practice: [
  ['do', 'The plan failed', 'الخطة لم تتحقق', 'Yarın İzmir’e gideceğim.', 'Dün İzmir’e gidecektim.|İzmir’e gidecektim.', 'gidecek-ti-m.', '‏gidecek-ti-m.', { skill: 'form' }],
  ['do', 'Say that you regret it', 'عبّر عن ندمك', 'Ona bağırdım.', 'Ona bağırmayacaktım.|Ben ona bağırmayacaktım.', 'bağır-ma-y-acak-tı-m.', '‏bağır-ma-y-acak-tı-m.', { skill: 'regret' }],
  ['do', 'Remind him of his promise with Hani (sen)', 'ذكّره بوعده بـ Hani', '“Bulaşıkları yıkarım.”', 'Hani bulaşıkları yıkayacaktın?|Hani bulaşıkları sen yıkayacaktın?', 'Hani … -AcAktIn?', '‏Hani … -AcAktIn?', { skill: 'plan' }],
  ['fill', 'Onlar da bizimle gelecekler___.', 'di', 'past, onlar', 'gelecekler-di.', 'gelecekler-di.', { stem: 'gelecekler', skill: 'form' }],
  ['fill', 'Tam ödeyecek___, param yetmedi. (biz)', 'tik', 'past, biz', 'ödeyecek-ti-k.', 'ödeyecek-ti-k.', { stem: 'ödeyecek', skill: 'form' }],
  ['tr', 'I was going to call you but I forgot. (sen)', 'كنت سأتصل بك لكنني نسيت.', 'Seni arayacaktım ama unuttum.|Seni arayacaktım, ama unuttum.', { skill: 'plan' }],
  ['tr', 'I shouldn’t have said that. (bunu)', 'ما كان ينبغي أن أقول هذا.', 'Bunu söylemeyecektim.|Bunu söylememeliydim.', { skill: 'regret' }],
  ['tr', 'I just wanted to ask something.', 'كنت أريد أن أسأل شيئًا.', 'Bir şey soracaktım.|Ben bir şey soracaktım.', { skill: 'plan' }],
  ['fix', 'Dün sana geleceğim ama hastalandım.', 'Dün sana gelecektim ama hastalandım.', 'A plan in the past.', 'خطة في الماضي.', { skill: 'plan' }],
  ['fix', 'Alacakdım.', 'Alacaktım.', 'After k: t.', 'بعد k: ‏t.', { skill: 'form' }],
  ['build', 'biz / altı- / buluş- / sen / gel- (−) (plan, sonra ne oldu)', 'Altıda buluşacaktık, sen gelmedin.|Altıda buluşacaktık ama sen gelmedin.|Biz altıda buluşacaktık, sen gelmedin.|Biz altıda buluşacaktık ama sen gelmedin.|Altıda buluşacaktık, gelmedin.', 'You waited at six. Complain!', 'انتظرت في السادسة. اعتب!', { skill: 'plan' }]
],
dictation: [['Sana yazacaktım ama şarjım bitti.', 'I was going to write to you but my battery died.', 'كنت سأكتب لك لكن نفدت بطاريتي.'], ['Hani beni bekleyecektin?', 'Weren’t you going to wait for me?', 'ألم تكن ستنتظرني؟'], ['Bu kadar yemeyecektim.', 'I shouldn’t have eaten so much.', 'ما كان ينبغي أن آكل كل هذا.']],
readMore: [
  ['mc', 'Why is the beginning funny?', [['He writes about time management and loses his time', 'يكتب عن إدارة الوقت ويضيع وقته'], ['He has no desk', 'ليس لديه مكتب'], ['His friend is a comedian', 'صديقه ممثل كوميدي']], 0, '“Zaman yönetimi hakkında bir yazı yazıyordum.”', '«Zaman yönetimi hakkında bir yazı yazıyordum.»', { plain: true, pr: 'لماذا البداية مضحكة؟', ask: ['The tone of the text', 'نبرة النص'] }],
  ['mc', '“Zaman çalanları kovuyorum.” The thieves of time are …', [['her own habits', 'عاداتها هي'], ['her patients', 'مرضاها'], ['real thieves', 'لصوص حقيقيون']], 0, 'The phone in the lift, the message read twice.', 'الهاتف في المصعد والرسالة المقروءة مرتين.', { plain: true, pr: '\u200e“Zaman çalanları kovuyorum.”\u200e لصوص الوقت هم …', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Say what the writer was going to do, what the surgeon showed him and what he learnt from his father’s call.', 'أغلق النص. قل ماذا كان الكاتب سيفعل، وماذا أرته الجرّاحة، وماذا تعلم من مكالمة أبيه.'], model: 'Yazar yazısını geçen ay bitirecekti, ama küçük işler zamanını çaldı. Sabah beşte kalkacaktı, buna üç gün dayandı. Bir cerrah ona yapmayacağı şeylerin listesini gösterdi. Yazar bir gün babasıyla konuşurken toplantıyı kaçırdı. Toplantıyı kimse hatırlamıyor; oysaki o konuşmayı hiç unutmadı. Demek ki her kayıp dakika kötü değil.' },
mission: { title: ['The honest excuse', 'العذر الصادق'], task: ['Think of a promise you did not keep. Leave a voice message to that person, then write it as a short text.', 'فكّر في وعد لم تفِ به. اترك رسالة صوتية لذلك الشخص ثم اكتبها نصًا قصيرًا.'],
  steps: [['What you were going to do: -AcAktIm', 'ماذا كنت ستفعل: ‎-AcAktIm'], ['What came in between: tam o sırada', 'ما الذي طرأ: ‏tam o sırada'], ['What you regret: -mAyAcAktIm', 'علامَ تندم: ‎-mAyAcAktIm'], ['How the other person may have felt', 'بماذا ربما شعر الآخر'], ['A small, real offer', 'عرض صغير وحقيقي']],
  model: 'Merhaba Zehra Teyze, ben Samir. Cumartesi size gelip perdeleri takacaktım. Tam çıkacaktım, bir arkadaşım maç bileti olduğunu söyledi. Size “hastayım” diye mesaj attım. O mesajı yazmayacaktım; yalan söyledim ve bütün maç boyunca aklım perdelerdeydi. Belki bütün gün beni beklediniz. Bir şey anlatmak zorunda değilsiniz, kızabilirsiniz de. Yarın saat onda kapınızdayım. Bu kez yağmur yağsa da maç olsa da geleceğim. Takımım da kaybetti zaten; sanırım hak ettim.' },
aloud: ['Seni arayacaktım ama unuttum.', 'Hani beni bekleyecektin?', 'Bunu söylemeyecektim.', 'Bir şey soracaktım.'],
auto: { min: 65, need: [['end', 3, 'acaktım|ecektim|acaktı|ecekti|acaktık|ecektik|acaktın|ecektin|acaklardı|eceklerdi|acaktınız|ecektiniz', '-(y)AcAktI three times', '‎-(y)AcAktI ثلاث مرات']] },
slips: [
  { who: 'ar', bad: 'Gelirdim ama hastalandım. (kuntu sa-ātī)', good: 'Gelecektim ama hastalandım.', why: ['“Kuntu + sa-”: the future ending plus -tI, not the habit.', '«كنت سـ…»: لاحقة المستقبل + ‎-tI لا صيغة العادة.'] },
  { who: 'en', bad: 'Seni aramaya gidiyordum. (I was going to call you)', good: 'Seni arayacaktım.', why: ['“Was going to” is not the verb “go”.', '«كنت سأفعل» ليست من الفعل «ذهب».'] },
  { who: 'all', bad: 'gelecekdim', good: 'gelecektim', why: ['k is a hard letter: t.', '‏k حرف مهموس: ‏t.'] },
  { who: 'all', bad: 'Yarın gelecektim. (I will come)', good: 'Yarın geleceğim.', why: ['gelecektim says that the plan is off.', '‏gelecektim تعني أن الخطة أُلغيت.'] }
],
test: [
  ['mc', 'Geçen hafta ___ ama bilet bulamadık.', ['dönecektik', 'döneceğiz', 'dönerdik'], 0, 'A plan that failed.', 'خطة لم تتحقق.', { skill: 'plan' }],
  ['mc', '“Ona güvenmeyecektim.” The speaker …', [['trusted him and is sorry', 'وثق به وهو نادم'], ['never trusted him', 'لم يثق به قط'], ['will trust him', 'سيثق به']], 0, 'Regret: it did happen.', 'ندم: لقد حدث.', { plain: true, pr: '\u200e“Ona güvenmeyecektim.”\u200e المتكلم …', skill: 'regret' }],
  ['mc', 'Tam denize ___, köpek balığı diye bağırdılar!', ['girecektim', 'girerdim', 'gireceğim'], 0, 'just about to', 'على وشك.', { skill: 'plan' }],
  ['fill', 'Hani bana mesaj atacak___? (sen)', 'tın', 'past, sen', 'atacak-tı-n.', 'atacak-tı-n.', { stem: 'atacak', skill: 'form' }],
  ['fill', 'Bugün hava güzel olacak ___? (soru, geçmiş)', 'mıydı', 'was it going to', 'mı-y-dı.', '‏mı-y-dı.', { skill: 'form' }],
  ['do', 'The plan failed', 'الخطة لم تتحقق', 'Bu akşam erken yatacağız.', 'Bu akşam erken yatacaktık.|Dün akşam erken yatacaktık.', 'yatacak-tı-k.', '‏yatacak-tı-k.', { skill: 'form' }],
  ['tr', 'I was going to help you. (sana)', 'كنت سأساعدك.', 'Sana yardım edecektim.|Ben sana yardım edecektim.', { skill: 'plan' }],
  ['tr', 'I shouldn’t have come.', 'ما كان ينبغي أن آتي.', 'Gelmeyecektim.|Ben gelmeyecektim.|Gelmemeliydim.', { skill: 'regret' }],
  ['fix', 'Dün akşam seni arayacağım ama uyudum.', 'Dün akşam seni arayacaktım ama uyudum.', 'A plan in the past.', 'خطة في الماضي.', { skill: 'plan' }],
  ['fix', 'Bana söyleyecekdin!', 'Bana söyleyecektin!', 'After k: t.', 'بعد k: ‏t.', { skill: 'form' }]
],
recall: [['I was going to call you but I forgot. (sen)', 'كنت سأتصل بك لكنني نسيت.', 'Seni arayacaktım ama unuttum.'], ['Weren’t you going to wait for me? (Hani)', 'ألم تكن ستنتظرني؟', 'Hani beni bekleyecektin?'], ['I shouldn’t have eaten so much.', 'ما كان ينبغي أن آكل كل هذا.', 'Bu kadar yemeyecektim.'], ['I just wanted to ask something.', 'كنت أريد أن أسأل شيئًا.', 'Bir şey soracaktım.'], ['I was just about to fall asleep when the phone rang.', 'كنت على وشك النوم فرن الهاتف.', 'Tam uyuyacaktım, telefon çaldı.'], ['He stood me up.', 'أخلف موعده معي.', 'Beni ekti.'], ['I haven’t a minute to spare.', 'ليس لدي وقت ولو لحظة.', 'Başımı kaşıyacak zamanım yok.']],
skills: { form: ['the form', 'الصيغة'], plan: ['plans and promises', 'خطط ووعود'], regret: ['regret and reproach', 'ندم وعتاب'] }
});
