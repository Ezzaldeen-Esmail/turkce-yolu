/* B1 · 6A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b1-6a', {
tag: 'b1-istes', min: 95, sittings: 3,
can: [['Say what people do to each other', 'أن تقول ما يفعله الناس بعضهم لبعض'], ['Use the right ending for the partner: ile', 'أن تستخدم اللاحقة الصحيحة للطرف الآخر: ‏ile'], ['Describe a friend', 'أن تصف صديقًا'], ['Make peace after a quarrel', 'أن تصالح بعد خلاف']],
warm: [
  ['b1-sart', ['fill', 'Kızgın___ konuşalım. (sen)', 'san', 'if you’re …', 'kızgın-sa-n.', 'kızgın-sa-n.', { stem: 'kızgın' }]],
  ['a2-ile', ['suf', 'Dün annem___ konuştum.', 'le', ['le', 'la', 'e', 'i'], 'annem: e; with: -le.', 'annem: حركة e؛ مع: ‎-le.', { stem: 'annem', no: { 'e': ['konuşmak goes with ile.', '‏konuşmak تأتي مع ile.'], 'i': ['konuşmak goes with ile.', '‏konuşmak تأتي مع ile.'] } }]],
  ['b1-saydi', ['tr', 'I wish I hadn’t shouted.', 'ليتني لم أصرخ.', 'Keşke bağırmasaydım.|Keşke ben bağırmasaydım.']]
],
intro: {
  title: 'Barışalım mı?', en: 'Shall we make up?', ar: 'هل نتصالح؟',
  scene: ['Lina and Hana haven’t spoken for a week. Now they meet at the bus stop.', 'لم تتحدث لينا وهنا منذ أسبوع. والآن تلتقيان في موقف الحافلة.'],
  lines: [
    ['Lina', 'Merhaba Hana. Bir haftadır görüşmüyoruz.', 'Hello Hana. We haven’t seen each other for a week.', 'مرحبًا هنا. لم نلتقِ منذ أسبوع.'],
    ['Hana', 'Evet. Selamlaşmadık bile.', 'Yes. We didn’t even greet each other.', 'نعم. لم نتبادل حتى التحية.'],
    ['Lina', 'Bir kahve fincanı için tartıştık. Çok saçma!', 'We argued over a coffee cup. So silly!', 'تجادلنا من أجل فنجان قهوة. يا للسخافة!'],
    ['Hana', 'Sen bana bağırdın, ben sana bağırdım …', 'You shouted at me, I shouted at you …', 'أنتِ صرختِ عليّ وأنا صرخت عليك …'],
    ['Lina', 'Bağrıştık, evet. Özür dilerim. Barışalım mı?', 'We shouted at each other, yes. I’m sorry. Shall we make up?', 'تصارخنا، نعم. أعتذر. هل نتصالح؟'],
    ['Hana', 'Barışalım! Gel, kucaklaşalım. Sonra kahve … ama kâğıt bardakta!', 'Let’s! Come, let’s hug. Then a coffee … but in paper cups!', 'لنتصالح! تعالي نتعانق. ثم قهوة … لكن في أكواب ورقية!']
  ],
  notice: [
    ['mc', '“Sen bana bağırdın, ben sana bağırdım.” In one word: …', ['bağrıştık', 'bağırdık', 'bağırdın'], 0, 'Each at the other: -ış.', 'كل على الآخر: ‎-ış.', { pr: '\u200e“Sen bana bağırdın, ben sana bağırdım.”\u200e بكلمة واحدة: …', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Neden tartıştılar?', ['Bir fincan için', 'Para için', 'Bir otobüs için'], 0, '“Bir kahve fincanı için tartıştık.”', '«Bir kahve fincanı için tartıştık.»']
  ]
},
rules: [
  { h: ['Each other: -(I)ş', 'المشاركة: ‎-(I)ş'],
    p: [['A few verbs take -ş and then mean “each other”: görmek → görüşmek, to meet; bulmak → buluşmak, to meet up; anlamak → anlaşmak, to agree. Learn each as a word of its own; you cannot make them freely.', 'بعض الأفعال تأخذ ‎-ş فتفيد المشاركة: ‏görmek ← görüşmek يلتقي؛ ‏bulmak ← buluşmak يتقابل؛ ‏anlamak ← anlaşmak يتفاهم. احفظ كل واحد ككلمة مستقلة، فلا يمكن صنعها بحرية.']],
    parts: [[[['bul', 's', 'find', 'يجد'], ['uş', 'n', 'each other', 'المشاركة'], ['tu', 't', 'past', 'ماضٍ'], ['k', 'e', 'we', 'نحن']], 'we met up', 'تقابلنا']],
    check: [['mc', 'Dün eski arkadaşlarımla ___.', ['buluştum', 'buldum', 'bulundum'], 0, 'We met up, as arranged.', 'تقابلنا كما اتفقنا.', { skill: 'form', no: { 'buldum': ['Were they lost?', 'هل كانوا ضائعين؟'], 'bulundum': ['That is another verb.', 'هذا فعل آخر.'] } }]] },
  { h: ['From a noun: -lAş', 'من اسم: ‎-lAş'],
    p: [['mektup → mektuplaşmak, to write to each other; selam → selamlaşmak, to greet each other; dert → dertleşmek, to pour out one’s troubles to each other; şaka → şakalaşmak.', '‏mektup ← mektuplaşmak يتراسل؛ ‏selam ← selamlaşmak يتبادل التحية؛ ‏dert ← dertleşmek يتبادل الهموم؛ ‏şaka ← şakalaşmak يتمازح.']],
    build: { ends: ['laş', 'leş'], words: [['mektup', 'laş'], ['selam', 'laş'], ['dert', 'leş'], ['şaka', 'laş'], ['veda', 'laş'], ['haber', 'leş']] },
    check: [['mc', 'Köyde herkes birbirini tanır ve sokakta ___.', ['selamlaşır', 'selamlar mı', 'selamda'], 0, 'They greet each other.', 'يتبادلون التحية.', { skill: 'form', no: { 'selamlar mı': ['The sentence is not a question.', 'الجملة ليست سؤالًا.'], 'selamda': ['A verb is needed.', 'نحتاج فعلًا.'] } }]] },
  { h: ['The partner takes ile', 'الطرف الآخر يأخذ ile'],
    p: [['Ali’yle görüştüm, onunla tartıştık, annemle vedalaştım. Not -(y)I! Compare: Ali’yi gördüm, but Ali’yle görüştüm.', '‏Ali’yle görüştüm, onunla tartıştık, annemle vedalaştım.‎ وليس ‎-(y)I! قارن: ‏Ali’yi gördüm لكن Ali’yle görüştüm.']],
    pair: [['Dün Ali’yi gördüm.', 'I saw Ali yesterday. (he perhaps didn’t see me)', 'رأيت علي أمس. (ربما لم يرني)'], ['Dün Ali’yle görüştüm.', 'I met Ali yesterday. (we talked)', 'التقيت بعلي أمس. (تحدثنا)']],
    check: [['mc', 'Yarın ___ buluşacağım.', ['Selin’le', 'Selin’i', 'Selin’e'], 0, 'You meet with Selin: ile.', 'تلتقي مع سيلين: ‏ile.', { skill: 'ile', no: { 'Selin’i': ['That goes with bulmak or görmek.', 'هذه مع bulmak أو görmek.'], 'Selin’e': ['Arabic and English may say “to”; Turkish says ile.', 'التركية تستخدم ile.'] } }]] },
  { h: ['birbiri: each other', '‏birbiri: بعضنا بعضًا'],
    p: [['When there is no such verb, use birbir- + person: birbirimizi seviyoruz, we love each other; birbirinize yardım edin, help each other; birbirlerine bakıyorlar.', 'إن لم يوجد فعل كهذا فاستخدم birbir- + الشخص: ‏birbirimizi seviyoruz نحب بعضنا؛ ‏birbirinize yardım edin ساعدوا بعضكم؛ ‏birbirlerine bakıyorlar.']],
    check: [['mc', 'Biz ___ çok yardım ederiz.', ['birbirimize', 'birbirimizi', 'birbirinize'], 0, 'yardım etmek takes -(y)A; we.', '‏yardım etmek تأخذ ‎-(y)A؛ نحن.', { skill: 'each', no: { 'birbirimizi': ['yardım etmek does not take -(y)I.', '‏yardım etmek لا تأخذ ‎-(y)I.'], 'birbirinize': ['That is “you”.', 'هذه «أنتم».'] } }]] },
  { h: ['Careful: not every -ş', 'انتبه: ليس كل ‎-ş'],
    p: [['çalışmak, alışmak, konuşmak are simply verbs. And -lAş can mean “to become”: güzelleşmek, to become beautiful; zorlaşmak, to become hard.', '‏çalışmak, alışmak, konuşmak أفعال عادية. وقد تعني ‎-lAş «يصبح»: ‏güzelleşmek يصبح جميلًا؛ ‏zorlaşmak يصبح صعبًا.']],
    check: [['mc', '“Hava güzelleşti.” means …', [['The weather became nice', 'صار الجو جميلًا'], ['They made each other nice', 'جمّلوا بعضهم'], ['The weather was not nice', 'لم يكن الجو جميلًا']], 0, 'Here -leş means “to become”.', 'هنا تعني ‎-leş «يصبح».', { plain: true, pr: 'معنى \u200e“Hava güzelleşti.”\u200e هو …', skill: 'form', no: { 'They made each other nice': ['The weather is alone.', 'الجو وحده.'] } }]] }
],
graded: [
  { h: ['1. Together', '1. معًا'], ex: [['Sinemanın önünde buluştuk.', 'We met in front of the cinema.', 'التقينا أمام السينما.'], ['Eski arkadaşlar kucaklaştı.', 'The old friends hugged.', 'تعانق الأصدقاء القدامى.'], ['Masrafları paylaşalım.', 'Let’s share the costs.', 'لنتقاسم التكاليف.']] },
  { h: ['2. With “not”', '2. مع النفي'], ex: [['Onunla hiç anlaşamıyoruz.', 'We can’t get on with him at all.', 'لا نستطيع التفاهم معه أبدًا.'], ['Aylardır görüşmedik.', 'We haven’t met for months.', 'لم نلتقِ منذ أشهر.']] },
  { h: ['3. Questions', '3. أسئلة'], ex: [['Nerede tanıştınız?', 'Where did you meet (for the first time)?', 'أين تعارفتما؟'], ['Yarın saat kaçta buluşuyoruz?', 'What time are we meeting tomorrow?', 'في أي ساعة نلتقي غدًا؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Ev arkadaşınla anlaşıyor musun?', 'Do you get on with your flatmate?', 'هل تتفاهم مع شريكك في السكن؟'], ['— Genelde evet. Bazen temizlik için tartışıyoruz.', 'Mostly yes. Sometimes we argue about the cleaning.', 'غالبًا نعم. أحيانًا نتجادل بسبب التنظيف.'], ['— İşleri paylaşsanız?', 'What if you shared the jobs?', 'ما رأيك أن تتقاسما الأعمال؟'], ['— Paylaştık! O pişiriyor, ben yiyorum.', 'We have! He cooks and I eat.', 'تقاسمناها! هو يطبخ وأنا آكل.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['İki kardeş yıllarca küs kaldı ama annelerinin doğum gününde barıştı.', 'The two brothers didn’t speak for years, but they made up on their mother’s birthday.', 'ظل الأخوان متخاصمين سنوات لكنهما تصالحا في عيد ميلاد أمهما.'], ['Komşumla her sabah asansörde selamlaşıyoruz, bazen de ayaküstü dertleşiyoruz.', 'My neighbour and I greet each other in the lift every morning, and sometimes we share our troubles standing there.', 'أتبادل التحية مع جاري كل صباح في المصعد، وأحيانًا نتبادل الهموم ونحن واقفان.']] }
],
coreNote: ['Words for describing people and for talking heart to heart.', 'كلمات لوصف الناس وللحديث من القلب.'],
core: [
  { h: ['People', 'الناس'], w: [['sırdaş', [['sırdaşım', 'my confidant', 'كاتم أسراري']], [['iyi bir sırdaş', 'a good confidant', 'كاتم أسرار جيد']]], ['sakar', [['çok sakarım', 'I’m very clumsy', 'أنا أخرق جدًا']], [['sakar bir garson', 'a clumsy waiter', 'نادل أخرق']]], ['alçak gönüllü', [['alçak gönüllülük', 'modesty', 'تواضع']], [['alçak gönüllü biri', 'a modest person', 'شخص متواضع']]], ['bağımsız', [['bağımsızlık', 'independence', 'استقلال']], [['bağımsız yaşamak', 'to live independently', 'العيش باستقلال']]], ['ikiyüzlü', [['ikiyüzlülük', 'hypocrisy', 'نفاق']], [['ikiyüzlü davranmak', 'to be two-faced', 'التصرف بنفاق']]]] },
  { h: ['Between people', 'بين الناس'], w: [['sohbet', [['sohbeti güzel', 'good to talk to', 'حديثه ممتع']], [['sohbet etmek', 'to chat', 'يتحادث']]], ['samimiyet', [['samimi', 'sincere, warm', 'صادق، ودود']], [['samimiyetle konuşmak', 'to speak sincerely', 'التحدث بصدق']]], ['karşılıklı', [['karşılıklı oturduk', 'we sat face to face', 'جلسنا متقابلين']], [['karşılıklı saygı', 'mutual respect', 'احترام متبادل']]], ['kin', [['kin duymuyorum', 'I bear no grudge', 'لا أحمل حقدًا']], [['kin tutmak', 'to bear a grudge', 'يحقد']]], ['kişisel', [['kişisel sorular', 'personal questions', 'أسئلة شخصية']], [['kişisel eşya', 'personal belongings', 'أغراض شخصية']]]] },
  { h: ['Heart to heart', 'من القلب إلى القلب'], w: [['dert yanmak', [['dert yandı', 'he told his troubles', 'شكا همومه']], [['annesine dert yanmak', 'to tell one’s mother one’s troubles', 'يشكو همومه لأمه']]], ['rahatlamak', [['rahatladım', 'I feel relieved', 'ارتحت']], [['konuşup rahatlamak', 'to talk and feel better', 'يتحدث فيرتاح']]], ['içini boşaltmak', [['içimi boşalttım', 'I got it off my chest', 'أفرغت ما في صدري']], [['bir dosta içini boşaltmak', 'to pour out one’s heart to a friend', 'يفرغ ما في قلبه لصديق']]]] }
],
extra: [['görüşmek', 'to meet, see each other', 'يلتقي'], ['anlaşmak', 'to agree, get on', 'يتفاهم'], ['tartışmak', 'to argue, discuss', 'يتجادل'], ['barışmak', 'to make up', 'يتصالح'], ['küs', 'not on speaking terms', 'متخاصم'], ['paylaşmak', 'to share', 'يتشارك'], ['kucaklaşmak', 'to hug each other', 'يتعانق'], ['birbiri', 'each other', 'بعضهم بعضًا']],
guided: [
  ['match', [['tanışmak', 'to get to know · يتعارف'], ['buluşmak', 'to meet up · يتقابل'], ['anlaşmak', 'to agree · يتفاهم'], ['tartışmak', 'to argue · يتجادل'], ['barışmak', 'to make up · يتصالح']], 'Match the verb with its meaning.', 'صل الفعل بمعناه.'],
  ['suf', 'Dün öğretmenim___ görüştüm.', 'le', ['le', 'la', 'i', 'e'], 'öğretmenim: i → e; with: -le.', 'öğretmenim: حركة i ← ‏e؛ مع: ‎-le.', { stem: 'öğretmenim', skill: 'ile', hint: ['görüşmek: with whom?', '‏görüşmek: مع مَن؟'], see: ['Ali’yle görüştüm.', 'I met Ali.', 'التقيت بعلي.'], no: { 'i': ['That goes with gördüm.', 'هذه مع gördüm.'], 'e': ['görüşmek takes ile.', '‏görüşmek تأخذ ile.'] } }],
  ['mc', 'Sen beni özledin, ben seni özledim. Biz ___ özledik.', ['birbirimizi', 'birbirimize', 'birbirinizi'], 0, 'özlemek takes -(y)I; we.', '‏özlemek تأخذ ‎-(y)I؛ نحن.', { skill: 'each', hint: ['Kimi özledin? Which case?', '‏Kimi özledin?‎ أي حالة؟'], no: { 'birbirimize': ['özlemek takes -(y)I.', '‏özlemek تأخذ ‎-(y)I.'], 'birbirinizi': ['That is “you”.', 'هذه «أنتم».'] } }],
  ['order', 'Otogarda ailemle uzun uzun vedalaştık.', 'At the bus station my family and I said a long goodbye.', 'في محطة الحافلات ودّعنا أنا وعائلتي بعضنا طويلًا.', { hint: ['Where, with whom, how, verb.', 'أين، مع مَن، كيف، ثم الفعل.'] }],
  ['fill', 'Yaz tatilinde kuzenimle mektup___tık.', 'laş', 'noun → verb', 'mektup: u → a: laş.', 'mektup: حركة u ← ‏a: ‏laş.', { stem: 'mektup', skill: 'form', hint: ['As in selamlaşmak.', 'مثل selamlaşmak.'] }],
  ['mc', 'Bebek güldü, sonra herkes ___.', ['gülüştü', 'görüştü', 'dövüştü'], 0, 'All laughed together.', 'ضحك الجميع معًا.', { skill: 'form', hint: ['From gülmek.', 'من gülmek.'], no: { 'görüştü': ['That is from görmek.', 'هذه من görmek.'], 'dövüştü': ['They fought? Because of a baby?', 'تعاركوا؟ بسبب طفل؟'] } }],
  ['fill', 'Kız kardeşim ve ben hep birbiri___ yardım ederiz.', 'mize', 'our + to', 'birbiri-miz-e.', 'birbiri-miz-e.', { stem: 'birbiri', skill: 'each', hint: ['“We”, and the case of yardım etmek.', '«نحن» وحالة yardım etmek.'] }],
  ['mc', 'Bir haftadır konuşmuyorsunuz. Ne dersin?', ['Seni kırdım, özür dilerim. Barışalım mı?', 'Hep senin yüzünden!', 'Bir daha görüşmeyelim.'], 0, 'Admit, apologise, offer.', 'اعترف واعتذر واعرض.', { skill: 'each', hint: ['You want to make up.', 'تريد أن تتصالح.'], no: { 'Hep senin yüzünden!': ['That opens the quarrel again.', 'هذه تفتح الخلاف من جديد.'], 'Bir daha görüşmeyelim.': ['That ends the friendship.', 'هذه تنهي الصداقة.'] } }]
],
practice: [
  ['do', 'Say it with one -(I)ş verb (biz)', 'قلها بفعل واحد من صيغة ‎-(I)ş', 'Ben seni anladım, sen beni anladın.', 'Anlaştık.|Biz anlaştık.', 'anlaş-tı-k.', 'anlaş-tı-k.', { skill: 'form' }],
  ['do', 'Say it with one -lAş verb (onlar)', 'قلها بفعل واحد من صيغة ‎-lAş', 'Ali Can’a selam verdi, Can Ali’ye selam verdi.', 'Selamlaştılar.|Ali’yle Can selamlaştı.|Ali ile Can selamlaştı.|Onlar selamlaştı.|Onlar selamlaştılar.|Ali ve Can selamlaştı.', 'selamlaş-tı-lar.', 'selamlaş-tı-lar.', { skill: 'form' }],
  ['do', 'Use görüşmek instead of görmek', 'استخدم görüşmek بدل görmek', 'Dün müdürü gördüm.', 'Dün müdürle görüştüm.', 'müdür-le görüştüm.', '‏müdür-le görüştüm.', { skill: 'ile' }],
  ['fill', 'Komşular___ iyi anlaşıyor musunuz?', 'la', 'with', 'komşular: a.', 'komşular: حركة a.', { stem: 'komşular', skill: 'ile' }],
  ['fill', 'Çocuklar birbirleri___ top atıyor.', 'ne', 'to each other', 'birbirleri-n-e.', 'birbirleri-n-e.', { stem: 'birbirleri', skill: 'each' }],
  ['tr', 'Where shall we meet?', 'أين نلتقي؟', 'Nerede buluşalım?|Nerede buluşuruz?|Nerede buluşacağız?|Nerede buluşuyoruz?', { skill: 'form' }],
  ['tr', 'We love each other.', 'نحب بعضنا.', 'Birbirimizi seviyoruz.|Biz birbirimizi seviyoruz.', { skill: 'each' }],
  ['tr', 'I argued with my brother.', 'تجادلت مع أخي.', 'Kardeşimle tartıştım.|Erkek kardeşimle tartıştım.|Ağabeyimle tartıştım.|Abimle tartıştım.', { skill: 'ile' }],
  ['fix', 'Ayşe’yi buluştum.', 'Ayşe’yle buluştum.|Ayşe ile buluştum.', 'buluşmak takes ile.', '‏buluşmak تأخذ ile.', { skill: 'ile' }],
  ['fix', 'Biz birbirini seviyoruz.', 'Biz birbirimizi seviyoruz.|Birbirimizi seviyoruz.', 'biz: birbiri-miz-i.', 'مع biz: ‏birbiri-miz-i.', { skill: 'each' }],
  ['build', 'eski dostlar / yıllar sonra / kucakla- (her ikisi, geçmiş)', 'Eski dostlar yıllar sonra kucaklaştı.|Eski dostlar yıllar sonra kucaklaştılar.', 'They hugged each other after many years.', 'تعانقوا بعد سنوات طويلة.', { skill: 'form' }]
],
dictation: [['Sinemanın önünde buluştuk.', 'We met in front of the cinema.', 'التقينا أمام السينما.'], ['Birbirimize yardım ediyoruz.', 'We help each other.', 'نساعد بعضنا.'], ['Tartıştık ama barıştık.', 'We argued but we made up.', 'تجادلنا لكننا تصالحنا.']],
readMore: [
  ['mc', 'When does the flat become a home?', [['when they look after Bilal', 'حين يعتنون ببلال'], ['when the rent falls', 'حين ينخفض الإيجار'], ['when they buy more cheese', 'حين يشترون جبنًا أكثر']], 0, 'They share the work without a word.', 'يتقاسمون العمل دون كلام.', { plain: true, pr: 'متى يصبح السكن بيتًا حقيقيًا؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', '“Peynirler ortaktır.” ortak means …', [['shared, common', 'مشترك'], ['expensive', 'غالٍ'], ['forbidden', 'ممنوع']], 0, 'Now the cheese belongs to all four.', 'الجبن الآن ملك للأربعة.', { plain: true, pr: '\u200e“Peynirler ortaktır.”\u200e معنى ortak هو …', ask: ['A word in its context', 'كلمة في سياقها'] }]
],
summary: { task: ['Close the text. Tell the story of the four flatmates in five sentences, with three -(I)ş / -lAş verbs.', 'أغلق النص. احكِ قصة الأربعة في خمس جمل مع ثلاثة أفعال من ‎-(I)ş / -lAş.'], model: 'Dört arkadaş bir evi paylaşıyor. İlk hafta tanıştılar ve şakalaştılar. Sonra peynir yüzünden tartıştılar ve küsüştüler. Bilal hastalandı, işleri bölüştüler. Sonunda gülüşüp barıştılar.' },
mission: { title: ['A message to a friend', 'رسالة إلى صديق'], task: ['Write to a friend you haven’t seen for a long time. Remind them of a moment and suggest a meeting. Say it aloud first.', 'اكتب إلى صديق لم تره منذ زمن. ذكّره بلحظة واقترح لقاءً. قلها بصوت عالٍ أولًا.'],
  steps: [['Greet, and say how long it has been', 'سلّم وقل كم مضى من الوقت'], ['A shared memory with three -ş verbs', 'ذكرى مشتركة مع ثلاثة أفعال بـ ‎-ş'], ['One sentence with birbirimiz-', 'جملة مع birbirimiz-'], ['A place and a time', 'مكان ووقت'], ['A warm ending', 'خاتمة دافئة']],
  model: 'Merhaba Karim, nasılsın? Altı aydır görüşmedik! Dün eski fotoğraflara baktım: Seninle ilk gün yurtta tanıştık, sonra bir pizzayı paylaştık. Bir kez futbol yüzünden tartıştık ama ertesi gün barıştık. Birbirimizden çok şey öğrendik, değil mi? Cumartesi günü iskelenin önünde buluşalım mı? İstersen saat üçte çay içeriz, uzun uzun sohbet ederiz. Seni çok özledim. Görüşmek üzere!' },
aloud: ['Sinemanın önünde buluştuk.', 'Birbirimize yardım ediyoruz.', 'Özür dilerim. Barışalım mı?', 'Dün Ali’yle görüştüm.'],
auto: { min: 55, need: [['any', 3, 'görüş|buluş|tanış|paylaş|tartış|barış|anlaş|laştık|leştik|kucaklaş|dertleş|mektuplaş', '-(I)ş / -lAş three times', '‎-(I)ş / -lAş ثلاث مرات'], ['any', 1, 'birbir', 'birbiri', 'birbiri']] },
slips: [
  { who: 'ar', bad: 'Arkadaşıma tartıştım.', good: 'Arkadaşımla tartıştım.', why: ['The partner takes ile, like Arabic “maʿa”.', 'الطرف الآخر يأخذ ile مثل «مع».'] },
  { who: 'en', bad: 'Ali’yi görüştüm.', good: 'Ali’yle görüştüm.', why: ['“I met Ali” has no “with” in English, but Turkish needs ile.', 'التركية تحتاج ile هنا.'] },
  { who: 'all', bad: 'Birbirimize kucaklaştık.', good: 'Kucaklaştık.', why: ['The verb already says “each other”.', 'الفعل يفيد المشاركة أصلًا.'] },
  { who: 'all', bad: 'Sinemada tanıştık. (old friends)', good: 'Sinemada buluştuk.', why: ['tanışmak only for the first time.', '‏tanışmak للمرة الأولى فقط.'] }
],
test: [
  ['suf', 'Yarın kuzenim___ buluşacağım.', 'le', ['le', 'la', 'i', 'de'], 'kuzenim: i → e.', 'kuzenim: حركة i ← ‏e.', { stem: 'kuzenim', skill: 'ile', no: { 'i': ['buluşmak takes ile.', '‏buluşmak تأخذ ile.'], 'de': ['That is a place.', 'هذه للمكان.'] } }],
  ['mc', 'O gün ilk kez konuştuk. Yani o gün ___.', ['tanıştık', 'tanıdık', 'barıştık'], 0, 'The first time: tanışmak.', 'المرة الأولى: ‏tanışmak.', { skill: 'form' }],
  ['mc', 'İki komşu her sabah ___ el sallıyor.', ['birbirine', 'birbirini', 'birbiriyle'], 0, 'el sallamak takes -(y)A.', '‏el sallamak تأخذ ‎-(y)A.', { skill: 'each' }],
  ['mc', '“Kışın hayat zorlaşıyor.” means …', [['Life becomes harder', 'تصبح الحياة أصعب'], ['They make it hard for each other', 'يصعّبون على بعضهم'], ['Life is not hard', 'الحياة ليست صعبة']], 0, 'to become hard.', 'يصبح صعبًا.', { plain: true, pr: 'معنى \u200e“Kışın hayat zorlaşıyor.”\u200e هو …', skill: 'form' }],
  ['fill', 'Akşamları annemle telefonda dert___iyoruz.', 'leş', 'noun → verb', 'dert: e: leş.', 'dert: حركة e: ‏leş.', { stem: 'dert', skill: 'form' }],
  ['do', 'Say it with birbir- (onlar)', 'قلها بـ birbir-', 'Ayşe Can’a güveniyor, Can Ayşe’ye güveniyor.', 'Birbirlerine güveniyorlar.|Ayşe ve Can birbirine güveniyor.|Ayşe’yle Can birbirine güveniyor.|Birbirine güveniyorlar.|Onlar birbirine güveniyor.|Onlar birbirlerine güveniyor.|Ayşe ile Can birbirine güveniyor.', 'birbirleri-n-e.', 'birbirleri-n-e.', { skill: 'each' }],
  ['tr', 'We met five years ago. (first time)', 'تعارفنا قبل خمس سنوات.', 'Beş yıl önce tanıştık.|Biz beş yıl önce tanıştık.|Beş sene önce tanıştık.', { skill: 'form' }],
  ['tr', 'Do you get on with your neighbour? (sen)', 'هل تتفاهم مع جارك؟', 'Komşunla anlaşıyor musun?|Komşunla iyi anlaşıyor musun?|Sen komşunla anlaşıyor musun?', { skill: 'ile' }],
  ['fix', 'Onu vedalaştım.', 'Onunla vedalaştım.', 'onun-la.', 'onun-la.', { skill: 'ile' }],
  ['fix', 'Siz birbirinizi yardım edin.', 'Siz birbirinize yardım edin.|Birbirinize yardım edin.', 'yardım etmek takes -(y)A.', '‏yardım etmek تأخذ ‎-(y)A.', { skill: 'each' }]
],
recall: [['Where shall we meet?', 'أين نلتقي؟', 'Nerede buluşalım?'], ['I met Ali yesterday. (we talked)', 'التقيت بعلي أمس.', 'Dün Ali’yle görüştüm.'], ['We help each other.', 'نساعد بعضنا.', 'Birbirimize yardım ediyoruz.'], ['We love each other.', 'نحب بعضنا.', 'Birbirimizi seviyoruz.'], ['Shall we make up?', 'هل نتصالح؟', 'Barışalım mı?'], ['Let’s share the costs.', 'لنتقاسم التكاليف.', 'Masrafları paylaşalım.'], ['mutual respect', 'احترام متبادل', 'karşılıklı saygı']],
skills: { form: ['the verb', 'الفعل'], ile: ['the partner: ile', 'الطرف الآخر: ‏ile'], each: ['birbiri', 'birbiri'] }
});
