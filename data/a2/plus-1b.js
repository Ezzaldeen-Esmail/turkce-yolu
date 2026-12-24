/* A2 · 1B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a2-1b', {
tag: 'a2-istek', min: 110, sittings: 4,
can: [['Offer to do something', 'أن تعرض القيام بشيء'], ['Suggest something for both of you', 'أن تقترح شيئًا لكما معًا'], ['Accept or say no politely', 'أن توافق أو ترفض بلطف'], ['Order a meal and settle who pays', 'أن تطلب وجبة وتتفقوا على من يدفع']],
warm: [
  ['a2-emir', ['mc', 'To a waiter: Hesabı ___, lütfen.', ['getirin', 'getir', 'getirsin'], 0, 'A waiter: siz.', 'النادل: ‏siz.', { pr: 'للنادل: ‏Hesabı ___, lütfen.' }]],
  ['a1-istemek', ['tr', 'I want to drink tea.', 'أريد أن أشرب الشاي.', 'Çay içmek istiyorum.|Ben çay içmek istiyorum.']],
  ['a2-emir', ['fill', 'Selin erken gel___.', 'sin', 'let her', 'About Selin: -sin.', 'عن سيلين: ‎-sin.', { stem: 'gel' }]]
],
intro: {
  title: 'Bu akşam ne yapalım?', en: 'What shall we do this evening?', ar: 'ماذا نفعل هذا المساء؟',
  scene: ['Friday, half past five. Mei, Emre and Omar leave the course together.', 'الجمعة، الخامسة والنصف. يخرج مي وإمره وعمر من الدورة معًا.'],
  lines: [
    ['Mei', 'Çok acıktım. Bir yerde yemek yiyelim mi?', 'I’m very hungry. Shall we eat somewhere?', 'أنا جائعة جدًا. هل نأكل في مكان ما؟'],
    ['Emre', 'Olur! Lahmacun yiyelim.', 'OK! Let’s have lahmacun.', 'حسنًا! لنأكل لحم بعجين.'],
    ['Mei', 'Ben et yemiyorum. Başka bir şey bulalım.', 'I don’t eat meat. Let’s find something else.', 'أنا لا آكل اللحم. لنجد شيئًا آخر.'],
    ['Omar', 'O zaman bize gidelim. Ben makarna yapayım.', 'Then let’s go to my place. I’ll make pasta.', 'إذن لنذهب إلى بيتي. دعوني أعد المعكرونة.'],
    ['Emre', 'Harika! Salatayı ben hazırlayayım mı?', 'Great! Shall I make the salad?', 'رائع! هل أحضّر أنا السلطة؟'],
    ['Omar', 'Hazırla. Mei, sen de tatlı alsana!', 'Do. Mei, why don’t you buy a dessert?', 'حضّرها. مي، لمَ لا تشترين الحلوى؟']
  ],
  notice: [
    ['mc', 'Ben makarna yapayım. Omar is …', [['offering to do it', 'يعرض أن يفعل ذلك'], ['asking Emre to do it', 'يطلب من إمره أن يفعل'], ['saying he did it', 'يقول إنه فعل ذلك']], 0, 'yap-ayım: let me make.', '‏yap-ayım: دعني أعد.', { plain: true, pr: '‏Ben makarna yapayım.‎ عمر هنا …', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Nerede yiyorlar?', ['Omar’ın evinde', 'Lokantada', 'Kursta'], 0, '“O zaman bize gidelim.”', '«O zaman bize gidelim.»']
  ]
},
rules: [
  { h: ['Let me: -(y)AyIm', 'دعني: ‎-(y)AyIm'],
    p: [['Use it to offer or to announce a small decision: Kapıyı ben açayım, I’ll get the door. In a restaurant it is the normal way to order: Ben bir çorba alayım.', 'استخدمها لتعرض شيئًا أو تعلن قرارًا صغيرًا: ‏Kapıyı ben açayım‎ أنا أفتح الباب. وفي المطعم هي الطريقة المعتادة للطلب: ‏Ben bir çorba alayım.'], ['a, ı, o, u take -ayım; e, i, ö, ü take -eyim. After a vowel add y: söyle-yeyim.', 'بعد a, ı, o, u تأتي ‎-ayım وبعد e, i, ö, ü تأتي ‎-eyim. وبعد حركة نضيف y: ‏söyle-yeyim.']],
    build: { ends: ['ayım', 'eyim', 'yayım', 'yeyim'], words: [['al', 'ayım'], ['ver', 'eyim'], ['aç', 'ayım'], ['getir', 'eyim'], ['hazırla', 'yayım'], ['bekle', 'yeyim'], ['sor', 'ayım'], ['öde', 'yeyim']] },
    check: [['suf', 'Çantan ağır. Ben taşı___.', 'yayım', ['yayım', 'yeyim', 'ayım', 'yalım'], 'taşı ends in ı: y + ayım.', 'تنتهي taşı بـ ı: ‏y + ayım.', { stem: 'taşı', skill: 'ben', hint: ['The verb ends in a vowel.', 'ينتهي الفعل بحركة.'], no: { 'yalım': ['That is “let’s carry it”.', 'هذه «لنحملها معًا».'] } }]] },
  { h: ['Let’s: -(y)AlIm', 'لنفعل: ‎-(y)AlIm'],
    p: [['For “we”: Gidelim. Oturalım. Başlayalım. Hadi in front makes it livelier: Hadi gidelim!', 'مع «نحن»: ‏Gidelim. Oturalım. Başlayalım.‎ و Hadi في البداية تجعلها أكثر حيوية: ‏Hadi gidelim!'], ['Not: gidiyoruz. That tells a plan which already exists. Gidelim asks the others to join.', 'ليست gidiyoruz: هذه تخبر بخطة موجودة. أما gidelim فتدعو الآخرين.']],
    pair: [['Sinemaya gidiyoruz.', 'We’re going to the cinema. (it is decided)', 'سنذهب إلى السينما. (تقرر الأمر)'], ['Sinemaya gidelim.', 'Let’s go to the cinema. (a suggestion)', 'لنذهب إلى السينما. (اقتراح)']],
    build: { ends: ['alım', 'elim', 'yalım', 'yelim'], words: [['otur', 'alım'], ['iç', 'elim'], ['bul', 'alım'], ['yürü', 'yelim'], ['başla', 'yalım'], ['dinlen', 'elim'], ['oyna', 'yalım']] },
    check: [['mc', 'You suggest a walk: Biraz ___.', ['yürüyelim', 'yürüyoruz', 'yürüyün'], 0, 'A suggestion for us.', 'اقتراح لنا.', { pr: 'تقترح المشي: ‏Biraz ___.', skill: 'biz', no: { 'yürüyoruz': ['That says you are already walking.', 'هذه تقول إنكم تمشون الآن.'], 'yürüyün': ['That sends the others and leaves you out.', 'هذه ترسل الآخرين بدونك.'] } }]] },
  { h: ['Asking and saying no', 'السؤال والرفض'],
    p: [['Add mı / mi: Pencereyi açayım mı? Shall I open the window? Çay içelim mi? Shall we have tea? With a question word no mı: Nereye gidelim?', 'أضف mı / mi: ‏Pencereyi açayım mı?‎ هل أفتح النافذة؟ ‏Çay içelim mi?‎ هل نشرب الشاي؟ ومع كلمة استفهام لا نضيفها: ‏Nereye gidelim?'], ['“Not” is -mA before the ending, with y: git-me-yelim, al-ma-yayım. Answers: Olur. Tamam. Hadi! Or: Olmaz. Başka zaman.', 'النفي ‎-mA قبل اللاحقة مع y: ‏git-me-yelim, al-ma-yayım.‎ والأجوبة: ‏Olur. Tamam. Hadi!‎ أو: ‏Olmaz. Başka zaman.']],
    parts: [[[['git', 's', 'go', 'ذهب'], ['me', 'x', 'not', 'لا'], ['yelim', 'e', 'let’s', 'لنفعل']], 'let’s not go', 'لا نذهب']],
    check: [['mc', '— Çay içelim mi? You are busy and answer kindly: …', ['Başka zaman, şimdi dersim var.', 'Olmaz!', 'İçmiyoruz.'], 0, 'A small reason keeps the door open.', 'سبب صغير يبقي الباب مفتوحًا.', { pr: '‏— Çay içelim mi?‎ أنت مشغول وتجيب بلطف: …', skill: 'answer', no: { 'Olmaz!': ['Possible among close friends, but alone it is hard.', 'ممكنة بين الأصدقاء المقربين لكنها وحدها جافة.'], 'İçmiyoruz.': ['That speaks for both of you and gives no reason.', 'هذه تتكلم باسمكما وبلا سبب.'] } }]] },
  { h: ['Three special verbs', 'ثلاثة أفعال خاصة'],
    p: [['yemek: yiyeyim, yiyelim. demek: diyeyim, diyelim. gitmek: gideyim, gidelim. The first two change e to i before y.', '‏yemek: ‏yiyeyim, yiyelim.‎ ‏demek: ‏diyeyim, diyelim.‎ ‏gitmek: ‏gideyim, gidelim.‎ في الأول والثاني تصبح e حرف i قبل y.']],
    check: [['mc', 'Akşam balık ___ mi?', ['yiyelim', 'yeyelim', 'yelim'], 0, 'ye- becomes yi- before y.', 'تصبح ye- قبل y ‏yi-.', { skill: 'biz', no: { 'yeyelim': ['You hear it sometimes, but the written form changes the vowel.', 'قد تسمعها، لكن في الكتابة تتغير الحركة.'], 'yelim': ['The y of the ending is missing.', 'ينقص حرف y الخاص باللاحقة.'] } }]] },
  { h: ['A friendly push: -sAnA', 'تشجيع ودّي: ‎-sAnA'],
    p: [['Gel! is an order. Gelsene! is “come on, why don’t you come?” For siz: Gelsenize! After a, ı, o, u: Otursana! Alsanıza!', '‏Gel!‎ أمر، أما Gelsene!‎ فمعناها «لمَ لا تأتي؟ هيا!» ومع siz: ‏Gelsenize!‎ وبعد a, ı, o, u: ‏Otursana! Alsanıza!'], ['Only with people you know. In an angry voice it means “come on, how long shall I wait?”', 'مع من تعرفهم فقط. وبصوت غاضب تعني «هيا، إلى متى أنتظر؟»']],
    build: { ends: ['sana', 'sene'], words: [['bak', 'sana'], ['gel', 'sene'], ['otur', 'sana'], ['dinle', 'sene'], ['söyle', 'sene'], ['al', 'sana'], ['bekle', 'sene']] },
    check: [['a2-sana', ['suf', 'Biz kahve içiyoruz, sen de otur___!', 'sana', ['sana', 'sene', 'sanıza', 'ana'], 'otur: u, so a.', 'otur: حركة u إذن a.', { stem: 'otur', skill: 'push', no: { 'sanıza': ['That is for siz. Here: sen de.', 'هذه لـ siz وهنا: ‏sen de.'] } }]]] }
],
graded: [
  { h: ['1. Offers and suggestions', '1. عروض واقتراحات'], ex: [['Ben bir çay alayım.', 'I’ll have a tea.', 'سآخذ شايًا.'], ['Bugün evde kalalım.', 'Let’s stay at home today.', 'لنبقَ اليوم في البيت.'], ['Hadi başlayalım!', 'Come on, let’s start!', 'هيا لنبدأ!']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Geç kalmayalım.', 'Let’s not be late.', 'لا نتأخر.'], ['Ben tatlı yemeyeyim, çok doydum.', 'I’d better not have dessert, I’m very full.', 'لن آكل الحلوى، شبعت كثيرًا.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Sana yardım edeyim mi?', 'Shall I help you?', 'هل أساعدك؟'], ['Nerede buluşalım?', 'Where shall we meet?', 'أين نلتقي؟'], ['Ne ısmarlayalım?', 'What shall we order?', 'ماذا نطلب؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Hesabı ben ödeyeyim.', 'Let me pay the bill.', 'دعني أدفع الحساب.'], ['— Olmaz, geçen hafta da sen ödedin.', 'No way, you paid last week too.', 'لا يصح، أنت دفعت الأسبوع الماضي أيضًا.'], ['— O zaman yarı yarıya ödeyelim.', 'Then let’s go halves.', 'إذن لندفع مناصفة.'], ['— Tamam, anlaştık.', 'All right, agreed.', 'حسنًا، اتفقنا.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Hava çok güzel, evde oturmayalım, sahilde yürüyelim.', 'The weather is lovely; let’s not sit at home, let’s walk by the sea.', 'الجو جميل جدًا، لا نجلس في البيت، لنمشِ على الشاطئ.'], ['Sen salatayı yapsana, ben de masayı hazırlayayım.', 'Why don’t you make the salad, and I’ll lay the table.', 'لمَ لا تعد أنت السلطة وأنا أجهز الطاولة.']] }
],
later: ['Ne alırsınız? Tatlı ister misiniz? (What will you have? Would you like dessert?) Every waiter says this. The form -(I/A)r comes in unit 5.', '‏Ne alırsınız? Tatlı ister misiniz?‎ (ماذا تأخذون؟ هل ترغبون في حلوى؟) يقولها كل نادل. والصيغة ‎-(I/A)r تأتي في الوحدة 5.', [['al', 's', 'take', 'أخذ'], ['ır', 't', 'do you, would you', 'هل ستفعل'], ['sınız', 'e', 'you (siz)', 'أنتم']]],
coreNote: ['Learn these as things you say at a table.', 'احفظها على أنها أشياء تقولها على المائدة.'],
core: [
  { h: ['At the table', 'على المائدة'], w: [['menü', [['menüyü', 'the menu', 'القائمة']], [['menüyü getirmek', 'to bring the menu', 'إحضار القائمة']]], ['ana yemek', [['ana yemek olarak', 'as a main course', 'كطبق رئيسي']], [['ana yemek istemek', 'to want a main course', 'طلب طبق رئيسي']]], ['porsiyon', [['bir porsiyon', 'one portion', 'طبق واحد']], [['bir porsiyon köfte', 'a portion of meatballs', 'طبق كفتة']]], ['sipariş', [['siparişim', 'my order', 'طلبي']], [['sipariş vermek', 'to place an order', 'تقديم طلب']]], ['salata', [['salatayı', 'the salad', 'السلطة']], [['çoban salatası', 'shepherd’s salad', 'سلطة الراعي']]], ['tatlı', [['tatlılar', 'desserts', 'الحلويات']], [['tatlı yemek', 'to have dessert', 'أكل الحلوى']]]] },
  { h: ['What people do', 'ما يفعله الناس'], w: [['ısmarlamak', [['ısmarlayayım', 'let me treat you', 'على حسابي']], [['kahve ısmarlamak', 'to buy someone a coffee', 'دعوة إلى قهوة']]], ['önermek', [['ne önerirsiniz?', 'what do you recommend?', 'بماذا تنصحون؟']], [['yemek önermek', 'to recommend a dish', 'اقتراح طبق']]], ['çağırmak', [['çağırayım', 'let me call', 'دعني أنادي']], [['garsonu çağırmak', 'to call the waiter', 'مناداة النادل']]], ['kızmak', [['kızma', 'don’t be angry', 'لا تغضب']], [['birine kızmak', 'to get angry with someone', 'الغضب من شخص']]]] },
  { h: ['Kind words', 'كلمات لطيفة'], w: [['Kolay gelsin.', [['Kolay gelsin!', 'to someone who is working', 'لمن يعمل: يعطيك العافية']], [['Size de kolay gelsin.', 'The same to you.', 'ولكم أيضًا.']]], ['Elinize sağlık.', [['Eline sağlık!', 'to a friend who cooked', 'لصديق طبخ: سلمت يداك']], [['Afiyet olsun.', 'the cook’s answer', 'جواب الطباخ']]]] }
],
extra: [['hesap', 'bill', 'الحساب'], ['ödemek', 'to pay', 'دفع'], ['Olur. Olmaz.', 'OK. No way.', 'موافق. لا يصح.'], ['Hadi!', 'Come on!', 'هيا!'], ['anlaştık', 'agreed', 'اتفقنا'], ['başka zaman', 'another time', 'وقت آخر'], ['acıkmak, doymak', 'to get hungry, to be full', 'يجوع، يشبع'], ['yarı yarıya', 'half and half', 'مناصفة']],
sets: [
  { h: ['Kind words and food', 'كلمات لطيفة وطعام'], from: 'Elinize sağlık.', to: 'menü', tip: ['Order something from the list aloud: Bir porsiyon köfte alayım.', 'اطلب شيئًا من القائمة بصوت عالٍ: ‏Bir porsiyon köfte alayım.'] },
  { h: ['What people do; ideas', 'أفعال الناس؛ أفكار'], from: 'ısmarlamak', to: 'konu', tip: ['For the second sitting. Make an offer from each verb: ısmarlayayım, uzatayım.', 'للجلسة الثانية. اصنع عرضًا من كل فعل: ‏ısmarlayayım, uzatayım.'] }
],
guided: [
  ['match', [['Açayım mı?', 'shall I open it? · هل أفتحه؟'], ['Açalım.', 'let’s open it · لنفتحه'], ['Aç.', 'open it · افتحه'], ['Açsın.', 'let him open it · فليفتحه'], ['Açsana!', 'open it, will you! · افتحه، هيا!']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['mc', 'In a restaurant: Ben bir mercimek çorbası ___.', ['alayım', 'alalım', 'alsın'], 0, 'You order for yourself.', 'تطلب لنفسك.', { pr: 'في المطعم: ‏Ben bir mercimek çorbası ___.', skill: 'ben', hint: ['The sentence begins with ben.', 'تبدأ الجملة بـ ben.'], see: ['Ben bir çay alayım.', 'I’ll have a tea.', 'سآخذ شايًا.'], no: { 'alalım': ['That is for “we”.', 'هذه لـ «نحن».'], 'alsın': ['That is for someone else.', 'هذه لشخص آخر.'] } }],
  ['suf', 'Çok yorulduk, biraz dinlen___.', 'elim', ['elim', 'alım', 'eyim', 'yelim'], 'dinlen: e, and we: -elim.', 'dinlen: حركة e ومع «نحن»: ‎-elim.', { stem: 'dinlen', skill: 'biz', hint: ['Who is tired: I or we?', 'من التعب: أنا أم نحن؟'], no: { 'eyim': ['yorulduk says “we”.', '‏yorulduk تقول «نحن».'] } }],
  ['suf', 'Camı kapat___ mı? Çok soğuk.', 'ayım', ['ayım', 'eyim', 'yayım', 'eyin'], 'kapat: a.', 'kapat: حركة a.', { stem: 'kapat', skill: 'ben', hint: ['You offer to do it.', 'أنت تعرض أن تفعل ذلك.'] }],
  ['mc', '— Pikniğe gidelim mi? — ___, hava çok güzel!', ['Hadi', 'Başka zaman', 'Olmaz'], 0, 'The good weather is a reason for yes.', 'الجو الجميل سبب للموافقة.', { skill: 'answer', hint: ['Is the second half a reason for yes or for no?', 'هل النصف الثاني سبب للقبول أم الرفض؟'], no: { 'Başka zaman': ['Then the good weather makes no sense.', 'عندها لا معنى للجو الجميل.'], 'Olmaz': ['Olmaz refuses.', '‏Olmaz رفض.'] } }],
  ['fill', 'Yağmur var, bugün dışarı çık___yalım.', 'ma', '“not”', 'çık-ma-yalım.', 'çık-ma-yalım.', { stem: 'çık', skill: 'biz', hint: ['It is raining: a yes or a no?', 'السماء تمطر: قبول أم نفي؟'] }],
  ['order', 'Akşam yemeğini bizde yiyelim mi?', 'Shall we have dinner at our place?', 'هل نتناول العشاء عندنا؟', { hint: ['What, where, verb, mi.', 'ماذا، أين، الفعل، ثم mi.'] }],
  ['a2-sana', ['mc', 'Neden ayaktasınız? ___!', ['Otursanıza', 'Otursana', 'Oturayım'], 0, 'ayaktasınız: siz.', '‏ayaktasınız: ‏siz.', { skill: 'push', hint: ['Look at the ending of ayaktasınız.', 'انظر إلى نهاية ayaktasınız.'], no: { 'Otursana': ['That is for sen.', 'هذه لـ sen.'], 'Oturayım': ['That is “let me sit down”.', 'هذه «دعني أجلس».'] } }]]
],
practice: [
  ['fill', 'Telefonun çalıyor. Ben bak___ mı?', 'ayım', 'ending, ben', 'bak: a.', 'bak: حركة a.', { stem: 'bak', skill: 'ben' }],
  ['fill', 'Hadi arkadaşlar, bir oyun oyna___!', 'yalım', 'ending, biz', 'oyna ends in a vowel: y.', 'تنتهي oyna بحركة: ‏y.', { stem: 'oyna', skill: 'biz' }],
  ['do', 'Make it a suggestion for us', 'اجعلها اقتراحًا لنا', 'Kahve içiyoruz.', 'Kahve içelim.|Hadi kahve içelim.|Kahve içelim mi?', 'iç + elim.', 'iç + elim.', { skill: 'biz' }],
  ['do', 'Offer to do it yourself, as a question', 'اعرض أن تفعله بنفسك، بصيغة سؤال', 'kapıyı açmak', 'Kapıyı açayım mı?|Kapıyı ben açayım mı?', 'aç + ayım mı?', 'aç + ayım mı?', { skill: 'ben' }],
  ['do', 'Say the opposite', 'قل العكس', 'Otobüse binelim.', 'Otobüse binmeyelim.', 'bin-me-yelim.', 'bin-me-yelim.', { skill: 'biz' }],
  ['tr', 'Shall I help you? (sana)', 'هل أساعدك؟', 'Sana yardım edeyim mi?|Yardım edeyim mi?', { skill: 'ben' }],
  ['tr', 'Where shall we meet?', 'أين نلتقي؟', 'Nerede buluşalım?', { skill: 'biz' }],
  ['tr', 'Let’s not be late.', 'لا نتأخر.', 'Geç kalmayalım.|Hadi geç kalmayalım.', { skill: 'biz' }],
  ['fix', 'Biz bu akşam evde kalayım.', 'Biz bu akşam evde kalalım.|Ben bu akşam evde kalayım.', 'Biz goes with -alım.', '‏Biz مع ‎-alım.', { skill: 'biz' }],
  ['fix', 'Nereye gidelim mi?', 'Nereye gidelim?', 'nereye is already the question.', '‏nereye هي السؤال أصلًا.', { skill: 'answer' }],
  ['a2-sana', ['fill', 'Bana da anlat___! (sen)', 'sana', 'friendly push', 'anlat: a.', 'anlat: حركة a.', { stem: 'anlat', skill: 'push' }]],
  ['build', 'siz / tatlı / getir- / ben', 'Size tatlı getireyim.|Ben size tatlı getireyim.|Size tatlı getireyim mi?', 'Offer your guests dessert.', 'اعرض الحلوى على ضيوفك.', { skill: 'ben' }]
],
dictation: [['Ben bir çorba alayım.', 'I’ll have a soup.', 'سآخذ حساء.'], ['Nerede buluşalım?', 'Where shall we meet?', 'أين نلتقي؟'], ['Bugün dışarı çıkmayalım.', 'Let’s not go out today.', 'لا نخرج اليوم.']],
readMore: [
  ['mc', 'Why does nobody at the table pay?', [['Selin’s uncle has already paid', 'خال سيلين دفع بالفعل'], ['The meal was free', 'كانت الوجبة مجانية'], ['They have no money', 'ليس معهم مال']], 0, '“Şu masadaki bey hesabınızı ödedi.”', '«Şu masadaki bey hesabınızı ödedi.»', { plain: true, pr: 'لماذا لا يدفع أحد من الجالسين؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', '“Kadayıfa hayır demeyelim” means …', [['let’s have it', 'لنأكلها'], ['let’s not have it', 'لا نأكلها'], ['we don’t know it', 'لا نعرفها']], 0, 'Let’s not say no: yes!', 'لا نقل لا: أي نعم!', { plain: true, pr: 'معنى \u200e“Kadayıfa hayır demeyelim”\u200e هو …', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. In three or four sentences: who eats what, and who pays?', 'أغلق النص. في ثلاث أو أربع جمل: من يأكل ماذا؟ ومن يدفع؟'], model: 'Üç arkadaş Kadıköy’de yemek yiyor. Selin çorba ve köfte istiyor, Mei biber dolması yiyor. Sonra tatlı yiyorlar. Hesabı Selin’in dayısı ödüyor.' },
mission: { title: ['Plan a real evening', 'خطط لأمسية حقيقية'], task: ['Plan an evening with a friend: say both parts aloud, then write the message you would send.', 'خطط لأمسية مع صديق: قل الدورين بصوت عالٍ ثم اكتب الرسالة التي سترسلها.'],
  steps: [['Suggest something', 'اقترح شيئًا'], ['Your friend wants something else', 'صديقك يريد شيئًا آخر'], ['Agree on place and time', 'اتفقا على المكان والوقت'], ['Offer to do one job yourself', 'اعرض أن تقوم بمهمة واحدة'], ['End with a friendly push', 'اختم بتشجيع ودّي']],
  model: 'Selam Emre! Bu akşam sinemaya gidelim mi? Yeni bir komedi filmi var. Çok geç kalmayalım, yarın dersimiz var. Saat yedide metronun önünde buluşalım. Biletleri ben alayım, sen de mısır al. Filmden sonra bir çay içelim. Mei de gelsin mi? Hadi, cevap yazsana!' },
aloud: ['Ben bir çorba alayım.', 'Hesabı ben ödeyeyim.', 'Nerede buluşalım?', 'Hadi gelsene!'],
auto: { min: 35, need: [['any', 2, 'alım|elim|yalım|yelim', '-(y)AlIm twice', '‎-(y)AlIm مرتين'], ['any', 1, 'ayım|eyim|yayım|yeyim', '-(y)AyIm', '‎-(y)AyIm']] },
slips: [
  { who: 'ar', bad: 'Hayır, ben ödüyorum. (as an offer)', good: 'Hayır, ben ödeyeyim.', why: ['-iyor sounds like a decision. -ayım offers.', '‎-iyor تبدو قرارًا، و ‎-ayım عرض.'] },
  { who: 'en', bad: 'Shall kapıyı açmak?', good: 'Kapıyı açayım mı?', why: ['“Shall I” is one ending and mı.', '«هل أفعل» لاحقة واحدة و mı.'] },
  { who: 'all', bad: 'Ben gidelim.', good: 'Ben gideyim.', why: ['ben: -ayım; biz: -alım.', '‏ben: ‎-ayım؛ ‏biz: ‎-alım.'] },
  { who: 'all', bad: 'Müdür Bey, otursana!', good: 'Müdür Bey, buyurun, oturun.', why: ['-sAnA is only for people you know well.', '‎-sAnA لمن تعرفهم جيدًا فقط.'] }
],
test: [
  ['suf', 'Bir şarkı söyle___ mi arkadaşlar?', 'yelim', ['yelim', 'yalım', 'elim', 'yeyim'], 'söyle: e, with y; we.', 'söyle: حركة e مع y و«نحن».', { stem: 'söyle', skill: 'biz', no: { 'yeyim': ['Possible if you sing alone, but here you ask friends to join.', 'ممكنة إن غنيت وحدك، لكنك هنا تدعو أصدقاءك.'] } }],
  ['suf', 'Misafirler geliyor, kahveyi ben yap___.', 'ayım', ['ayım', 'eyim', 'alım', 'yayım'], 'yap: a; ben.', 'yap: حركة a؛ ‏ben.', { stem: 'yap', skill: 'ben', no: { 'alım': ['Who makes the coffee? ben.', 'من يعد القهوة؟ ‏ben.'] } }],
  ['mc', 'Your friend offers: “Sana kahve ısmarlayayım mı?” You accept: …', ['Olur, teşekkürler!', 'Olmaz, sağ ol.', 'Kolay gelsin!'], 0, 'Olur accepts.', '‏Olur قبول.', { pr: 'يعرض صديقك: \u200e“Sana kahve ısmarlayayım mı?”\u200e فتقبل: …', skill: 'answer', no: { 'Kolay gelsin!': ['You say that to someone who is working.', 'تقولها لمن يعمل.'] } }],
  ['mc', 'Everything is already planned. You tell your mother: Yarın Bursa’ya ___.', ['gidiyoruz', 'gidelim', 'gidin'], 0, 'A plan that exists, not a suggestion.', 'خطة قائمة لا اقتراح.', { pr: 'كل شيء مخطط له. تخبر أمك: ‏Yarın Bursa’ya ___.', skill: 'biz', no: { 'gidelim': ['That still asks for a decision.', 'هذه ما زالت تطلب قرارًا.'] } }],
  ['fill', 'Çok pahalı, bunu al___yalım.', 'ma', '“not”', 'al-ma-yalım.', 'al-ma-yalım.', { stem: 'al', skill: 'biz' }],
  ['a2-sana', ['suf', 'Şu filmi izle___, çok güzel!', 'sene', ['sene', 'sana', 'senize', 'ene'], 'izle: e.', 'izle: حركة e.', { stem: 'izle', skill: 'push', no: { 'senize': ['Correct for siz. The question is about a friend.', 'صحيحة مع siz، لكن الكلام لصديق.'] } }]],
  ['tr', 'Let me carry your bag. (sen)', 'دعني أحمل حقيبتك.', 'Çantanı taşıyayım.|Çantanı ben taşıyayım.|Ben çantanı taşıyayım.', { skill: 'ben' }],
  ['tr', 'What shall we eat?', 'ماذا نأكل؟', 'Ne yiyelim?', { skill: 'biz' }],
  ['fix', 'Pizza yeyelim mi?', 'Pizza yiyelim mi?', 'ye- becomes yi-.', 'تصبح ye- ‏yi-.', { skill: 'biz' }],
  ['fix', 'Ben hesabı ödeelim.', 'Ben hesabı ödeyeyim.|Biz hesabı ödeyelim.', 'ben: öde-yeyim.', '‏ben: ‏öde-yeyim.', { skill: 'ben' }]
],
recall: [['I’ll have a tea. (ordering)', 'سآخذ شايًا.', 'Ben bir çay alayım.'], ['Shall I open the window?', 'هل أفتح النافذة؟', 'Pencereyi açayım mı?'], ['Let’s go!', 'لنذهب!', 'Hadi gidelim!'], ['Let’s not go out today.', 'لا نخرج اليوم.', 'Bugün dışarı çıkmayalım.'], ['Let me pay the bill.', 'دعني أدفع الحساب.', 'Hesabı ben ödeyeyim.'], ['Come on, sit down! (sen)', 'هيا اجلس!', 'Otursana!'], ['Another time.', 'في وقت آخر.', 'Başka zaman.']],
skills: { ben: ['offering', 'عرض المساعدة'], biz: ['suggesting', 'الاقتراح'], answer: ['yes, no, another time', 'القبول والرفض'], push: ['a friendly push', 'التشجيع الودّي'] }
});
