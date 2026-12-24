/* B2 · 1A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b2-1a', {
tag: 'b2-donuslu', min: 100, sittings: 3,
can: [['Say what somebody does to themselves', 'أن تقول ما يفعله الشخص بنفسه'], ['Choose between yıkamak and yıkanmak', 'أن تختار بين yıkamak و yıkanmak'], ['Give packing advice', 'أن تقدم نصائح لحزم الحقيبة'], ['Tell a travel story with humour', 'أن تروي قصة سفر بمرح']],
warm: [
  ['b1-sart', ['tr', 'If you’re ready let’s go. (sen)', 'إن كنت جاهزًا فلنذهب.', 'Hazırsan gidelim.|Eğer hazırsan gidelim.']],
  ['b1-inca', ['fill', 'Uçak in___ seni ararım.', 'ince', 'when', 'in-ince.', 'in-ince.', { stem: 'in' }]],
  ['b1-istes', ['mc', 'Kapıda annemle uzun uzun ___.', ['vedalaştık', 'veda', 'vedalı'], 0, 'We said goodbye to each other.', 'ودّعنا بعضنا.', { no: { 'veda': ['A verb is needed.', 'نحتاج فعلًا.'], 'vedalı': ['A verb is needed.', 'نحتاج فعلًا.'] } }]]
],
intro: {
  title: 'On dakikada hazırlanırım!', en: 'I get ready in ten minutes!', ar: 'أستعد في عشر دقائق!',
  scene: ['The taxi comes in half an hour. Selin is at the door with her bag. Kerem has just got out of bed.', 'التاكسي يأتي بعد نصف ساعة. سيلين عند الباب مع حقيبتها، وكرم نهض للتو من السرير.'],
  lines: [
    ['Selin', 'Kerem! Hâlâ hazırlanmadın mı?', 'Kerem! Haven’t you got ready yet?', 'كرم! ألم تستعد بعد؟'],
    ['Kerem', 'Yıkanıyorum! On dakikada hazırlanırım.', 'I’m washing! I’ll get ready in ten minutes.', 'أستحم! سأستعد في عشر دقائق.'],
    ['Selin', 'Peki kahvaltı bulaşığını yıkadın mı?', 'And did you wash the breakfast dishes?', 'وهل غسلت صحون الفطور؟'],
    ['Kerem', 'Yok, sadece kendimi yıkadım.', 'No, only myself.', 'لا، غسلت نفسي فقط.'],
    ['Selin', 'Çabuk giyin, tarağını da al, takside taranırsın!', 'Get dressed quickly, and take your comb; you can comb your hair in the taxi!', 'البس بسرعة وخذ مشطك، ستمشط شعرك في التاكسي!'],
    ['Kerem', 'Bu kadar telaşlanma. Uçak bizsiz kalkmaz!', 'Don’t get so flustered. The plane won’t leave without us!', 'لا ترتبكي هكذا. الطائرة لن تقلع بدوننا!']
  ],
  notice: [
    ['mc', 'yıkadım / yıkanıyorum. What does the -n do?', [['The action comes back to the person', 'يعود الفعل على الشخص نفسه'], ['It makes the past', 'يصنع الماضي'], ['It makes a negative', 'يصنع النفي']], 0, 'Dishes: yıkadım. Myself: yıkandım.', 'الصحون: ‏yıkadım. نفسي: ‏yıkandım.', { plain: true, pr: '‏yıkadım / yıkanıyorum.‎ ماذا تفعل ‎-n؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Kerem takside ne yapacak?', ['Taranacak.', 'Uyuyacak.', 'Kahvaltı edecek.'], 0, '“Takside taranırsın!”', '«Takside taranırsın!»']
  ]
},
rules: [
  { h: ['Doing it to oneself: -(I)n', 'الفعل على النفس: ‎-(I)n'],
    p: [['yıkamak: you wash a thing. yıkanmak: you wash yourself. The -(I)n sends the action back to the person. After it the verb goes on as usual: yıkanıyorum, yıkandım, yıkanacağım.', '‏yıkamak: تغسل شيئًا. ‏yıkanmak: تستحم. تعيد ‎-(I)n الفعل إلى صاحبه، ثم يستمر الفعل كالمعتاد: ‏yıkanıyorum, yıkandım, yıkanacağım.']],
    parts: [[[['tara', 's', 'comb', 'يمشط'], ['n', 'n', 'oneself', 'نفسه'], ['dı', 't', 'past', 'ماضٍ'], ['m', 'e', 'I', 'أنا']], 'I combed my hair', 'مشطت شعري']],
    table: { head: ['Something', 'Oneself'], rows: [['hazırlamak', 'hazırlanmak'], ['giymek', 'giyinmek'], ['taramak', 'taranmak'], ['kurulamak', 'kurulanmak'], ['süslemek', 'süslenmek'], ['saklamak', 'saklanmak']] },
    check: [['mc', 'Sabah erken kalkıp ___.', ['giyindim', 'giydim', 'giydi'], 0, 'I got dressed: no object.', 'لبست ثيابي: بلا مفعول به.', { skill: 'self', no: { 'giydim': ['giydim what? A coat, shoes …', '‏giydim ماذا؟ معطفًا، حذاءً …'], 'giydi': ['That is “he”.', 'هذه «هو».'] } }]] },
  { h: ['No object', 'بلا مفعول به'],
    p: [['Look for an object. Bavulu hazırladım (the suitcase). Hazırlandım (I myself). One test: can you ask “what?” and get an answer? Then no -n.', 'ابحث عن المفعول به. ‏Bavulu hazırladım (الحقيبة). ‏Hazırlandım (أنا نفسي). اختبار: إن كان هناك جواب لسؤال «ماذا؟» فلا ‎-n.']],
    pair: [['Annem çocuğu yıkadı.', 'My mother washed the child.', 'غسلت أمي الطفل.'], ['Annem yıkandı.', 'My mother had a wash.', 'استحمت أمي.']],
    check: [['mc', 'Anahtarları nereye ___?', ['sakladın', 'saklandın', 'saklan'], 0, 'The keys are the object.', 'المفاتيح هي المفعول به.', { skill: 'object', no: { 'saklandın': ['Then you hid yourself.', 'عندها اختبأت أنت.'], 'saklan': ['An order, and to a person.', 'أمر موجه لشخص.'] } }]] },
  { h: ['It happens by itself: -(I)l', 'يحدث من نفسه: ‎-(I)l'],
    p: [['Some verbs take -(I)l: yormak → yorulmak, to get tired; üzmek → üzülmek, to be sad; açmak → açılmak, to open. Learn them as words.', 'بعض الأفعال تأخذ ‎-(I)l: ‏yormak ← yorulmak يتعب؛ ‏üzmek ← üzülmek يحزن؛ ‏açmak ← açılmak ينفتح. احفظها ككلمات.']],
    check: [['mc', 'Bütün gün yürüdüm, çok ___.', ['yoruldum', 'yordum', 'yorgundu'], 0, 'I got tired.', 'تعبت، والتعب عاد عليّ.', { skill: 'self', no: { 'yordum': ['yordum: I made somebody tired.', '‏yordum: أتعبت شخصًا.'], 'yorgundu': ['That is “he was tired”.', 'هذه «كان متعبًا».'] } }]] },
  { h: ['kendi-: the long way', '‏kendi-: الطريقة الطويلة'],
    p: [['Where there is no such verb, use kendi-: kendimi tanıyorum, I know myself; kendine iyi bak, look after yourself. Never both: ✗ kendimi yıkandım.', 'إن لم يوجد فعل كهذا فاستخدم kendi-: ‏kendimi tanıyorum أعرف نفسي؛ ‏kendine iyi bak اعتنِ بنفسك. ولا تجمع بينهما أبدًا: ‏✗ kendimi yıkandım.']],
    check: [['mc', 'Uzun bir yolculuk, ___ iyi bak!', ['kendine', 'kendini', 'kendin'], 0, 'bakmak takes -(y)A.', '‏bakmak تأخذ ‎-(y)A.', { skill: 'object', no: { 'kendini': ['bakmak, “to look after”, takes -(y)A.', '‏bakmak «يعتني» تأخذ ‎-(y)A.'], 'kendin': ['The case is missing.', 'تنقص حالة الاسم.'] } }]] }
],
graded: [
  { h: ['1. Every day', '1. كل يوم'], ex: [['Her sabah soğuk suyla yıkanırım.', 'I wash with cold water every morning.', 'أستحم بالماء البارد كل صباح.'], ['Çocuklar yatağın altına saklandı.', 'The children hid under the bed.', 'اختبأ الأطفال تحت السرير.'], ['Hazırlanıyorum, beş dakika bekle.', 'I’m getting ready, wait five minutes.', 'أستعد، انتظر خمس دقائق.']] },
  { h: ['2. With “not”', '2. مع النفي'], ex: [['Üzülme, bir dahaki sefere!', 'Don’t be sad, next time!', 'لا تحزن، في المرة القادمة!'], ['Denizden çıkınca kurulanmazsan üşürsün.', 'If you don’t dry yourself when you get out of the sea you’ll be cold.', 'إن لم تنشف نفسك عند الخروج من البحر فستبرد.']] },
  { h: ['3. Questions', '3. أسئلة'], ex: [['Ne zaman taşınıyorsunuz?', 'When are you moving?', 'متى تنتقلون؟'], ['Niye bu kadar süslendin?', 'Why are you so dressed up?', 'لماذا تزينت هكذا؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Yoruldun mu?', 'Are you tired?', 'هل تعبت؟'], ['— Biraz. Bavul çok ağır.', 'A bit. The suitcase is very heavy.', 'قليلًا. الحقيبة ثقيلة جدًا.'], ['— İçine ne koydun?', 'What did you put in it?', 'ماذا وضعت فيها؟'], ['— Üç kitap, iki mont … Bir de senin ayakkabıların!', 'Three books, two coats … And your shoes!', 'ثلاثة كتب ومعطفين … وحذاءك أيضًا!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Yola çıkmadan önce iyice dinlenmezsen ilk gün çok yorulursun.', 'If you don’t rest well before setting off you’ll get very tired on the first day.', 'إن لم تسترح جيدًا قبل الانطلاق فستتعب كثيرًا في اليوم الأول.'], ['Dedem doksan yaşında olmasına rağmen kendi başına giyinip pazara gidiyor.', 'Although my grandfather is ninety he dresses by himself and goes to the market.', 'مع أن جدي في التسعين يلبس وحده ويذهب إلى السوق.']] }
],
later: ['Bulaşıklar yıkandı. (The dishes were washed.) The same form can say that somebody else did it. That is the passive, Unit 2.', '‏Bulaşıklar yıkandı.‎ (غُسلت الصحون.) الصيغة نفسها قد تعني أن شخصًا آخر فعل ذلك. هذا المبني للمجهول في الوحدة 2.', [['yıka', 's', 'wash', 'يغسل'], ['n', 'n', 'be …-ed', 'المجهول'], ['dı', 't', 'past', 'ماضٍ']]],
coreNote: ['First the words you need while packing.', 'أولًا الكلمات التي تحتاجها عند حزم الحقيبة.'],
core: [
  { h: ['Things', 'أشياء'], w: [['askı', [['askıda', 'on the hanger', 'على العلّاقة']], [['askıya asmak', 'to hang on a hanger', 'يعلّق على علّاقة']]], ['karavan', [['karavanla', 'by camper', 'بالكرفان']], [['karavan tatili', 'a camper holiday', 'عطلة بالكرفان']]], ['şnorkel', [['şnorkelle', 'with a snorkel', 'بأنبوب التنفس']], [['şnorkelle yüzmek', 'to go snorkelling', 'السباحة بأنبوب التنفس']]]] },
  { h: ['Describing', 'الوصف'], w: [['buruşuk', [['buruştu', 'it got creased', 'تجعّد']], [['buruşuk bir gömlek', 'a creased shirt', 'قميص مجعّد']]], ['kısıtlı', [['kısıtlı zaman', 'limited time', 'وقت محدود']], [['kısıtlı bir bütçe', 'a limited budget', 'ميزانية محدودة']]], ['tedirgin', [['tedirginim', 'I’m uneasy', 'أنا قلق']], [['tedirgin olmak', 'to feel uneasy', 'يشعر بالقلق']]]] },
  { h: ['Actions', 'أفعال'], w: [['konaklamak', [['konakladık', 'we stayed overnight', 'بتنا']], [['bir pansiyonda konaklamak', 'to stay in a guest house', 'المبيت في نُزل']]], ['yıkanmak', [['yıkandım', 'I washed (myself)', 'استحممت']], [['sıcak suyla yıkanmak', 'to wash with hot water', 'الاستحمام بماء ساخن']]], ['kurulanmak', [['kurulan', 'dry yourself', 'نشّف نفسك']], [['havluyla kurulanmak', 'to dry oneself with a towel', 'يتنشف بمنشفة']]], ['bronzlaşmak', [['bronzlaştı', 'he got a tan', 'اسمرّ']], [['güneşte bronzlaşmak', 'to tan in the sun', 'يسمرّ في الشمس']]], ['övünmek', [['övünüyor', 'he is boasting', 'يتباهى']], [['başarısıyla övünmek', 'to boast of one’s success', 'يتباهى بنجاحه']]]] }
],
extra: [['hazırlanmak', 'to get ready', 'يستعد'], ['giyinmek', 'to get dressed', 'يلبس'], ['saklanmak', 'to hide (oneself)', 'يختبئ'], ['telaşlanmak', 'to get flustered', 'يرتبك'], ['taşınmak', 'to move house', 'ينتقل'], ['dinlenmek', 'to rest', 'يستريح'], ['bavul toplamak', 'to pack', 'يحزم الحقيبة'], ['kendine iyi bak', 'look after yourself', 'اعتنِ بنفسك']],
guided: [
  ['match', [['yıkanmak', 'to wash oneself · يستحم'], ['giyinmek', 'to get dressed · يلبس'], ['saklanmak', 'to hide · يختبئ'], ['taşınmak', 'to move house · ينتقل'], ['övünmek', 'to boast · يتباهى']], 'Match the verb with its meaning.', 'صل الفعل بمعناه.'],
  ['mc', 'Kedi bizi görünce koltuğun altına ___.', ['saklandı', 'sakladı', 'saklıyor mu'], 0, 'The cat hid itself.', 'أخفت القطة نفسها.', { skill: 'self', hint: ['Did the cat hide a thing, or itself?', 'هل أخفت القطة شيئًا أم نفسها؟'], see: ['Çocuklar yatağın altına saklandı.', 'The children hid under the bed.', 'اختبأ الأطفال تحت السرير.'], no: { 'sakladı': ['What did it hide? No object here.', 'ماذا أخفت؟ لا مفعول به هنا.'], 'saklıyor mu': ['The sentence is not a question.', 'الجملة ليست سؤالًا.'] } }],
  ['mc', 'Babam arabayı her pazar ___.', ['yıkar', 'yıkanır', 'yıkanıyor'], 0, 'The car is the object.', 'السيارة هي المفعول به.', { skill: 'object', hint: ['Look at the ending of araba.', 'انظر إلى لاحقة araba.'], no: { 'yıkanır': ['Then your father has a wash.', 'عندها يستحم والدك.'], 'yıkanıyor': ['Then your father is having a wash.', 'عندها والدك يستحم الآن.'] } }],
  ['fill', 'Yarın sınav var, bütün gece hazırla___dım.', 'n', 'myself', 'hazırla-n-dı-m.', 'hazırla-n-dı-m.', { skill: 'self', hint: ['One letter is enough.', 'حرف واحد يكفي.'] }],
  ['order', 'Yola çıkmadan önce iyice dinlendik.', 'Before setting off we rested well.', 'استرحنا جيدًا قبل الانطلاق.', { hint: ['“Before …” first.', '«قبل …» أولًا.'] }],
  ['mc', 'Bu haber annemi çok ___.', ['üzdü', 'üzüldü', 'üzülür'], 0, 'The news did it to her.', 'الخبر فعل ذلك بها.', { skill: 'object', hint: ['annemi: whom?', '‏annemi: مَن؟'], no: { 'üzüldü': ['Then the news was sad itself.', 'عندها الخبر نفسه حزن.'], 'üzülür': ['That is for a person who gets sad.', 'هذه لشخص يحزن.'] } }],
  ['fill', 'Aynaya baktım ve kendi___ tanıyamadım!', 'mi', 'my + object', 'kendi-m-i.', 'kendi-m-i.', { stem: 'kendi', skill: 'object', hint: ['“myself”, with the ending of an object.', '«نفسي» مع لاحقة المفعول به.'] }],
  ['mc', 'Arkadaşın bavul için yardım istiyor. En iyi öneri: …', ['Kıyafetleri rulo yap, az yer kaplar.', 'Bavul al.', 'Kendini rulo yap.'], 0, 'Clear, and with a reason.', 'واضحة ومعها سبب.', { skill: 'self', hint: ['What helps, and why?', 'ما الذي يفيد ولماذا؟'], no: { 'Bavul al.': ['He has one.', 'لديه حقيبة.'], 'Kendini rulo yap.': ['Roll up yourself?', 'تلف نفسك؟'] } }]
],
practice: [
  ['do', 'Say it with one word', 'قلها بكلمة واحدة', 'Kendimi yıkıyorum.', 'Yıkanıyorum.|Ben yıkanıyorum.', 'yıka-n-ıyorum.', 'yıka-n-ıyorum.', { skill: 'self' }],
  ['do', 'Now there is an object: bavul', 'الآن هناك مفعول به: ‏bavul', 'Hazırlandım.', 'Bavulu hazırladım.|Bavulumu hazırladım.|Ben bavulu hazırladım.|Bavul hazırladım.', 'No -n with an object.', 'لا ‎-n مع المفعول به.', { skill: 'object' }],
  ['do', 'It happened to you: use yorulmak', 'حدث لك: استخدم yorulmak', 'Bu iş beni yordu.', 'Bu işte yoruldum.|Yoruldum.|Bu işten yoruldum.|Ben bu işte yoruldum.|Bu işle yoruldum.', 'yoruldum.', 'تعبت: ‏yoruldum.', { skill: 'self' }],
  ['fill', 'Üşüyeceksin, kalın giyi___!', 'n', 'order: dress yourself', 'giyin!', 'البس! ‏giyin!', { skill: 'self' }],
  ['fill', 'Gelecek ay yeni eve taşın___. (biz, gelecek)', 'acağız', 'future, biz', 'taşın-acağ-ız.', 'taşın-acağ-ız.', { stem: 'taşın', skill: 'self' }],
  ['tr', 'Get ready quickly! (sen)', 'استعد بسرعة!', 'Çabuk hazırlan!|Hızlı hazırlan!|Hemen hazırlan!|Hızlıca hazırlan!', { skill: 'self' }],
  ['tr', 'Look after yourself. (sen)', 'اعتنِ بنفسك.', 'Kendine iyi bak.|Kendine iyi bak!|Kendine dikkat et.', { skill: 'object' }],
  ['tr', 'I dried myself with a towel.', 'تنشفت بمنشفة.', 'Havluyla kurulandım.|Ben havluyla kurulandım.|Bir havluyla kurulandım.', { skill: 'self' }],
  ['fix', 'Kendimi giyindim.', 'Giyindim.|Ben giyindim.', 'The verb already means “oneself”.', 'الفعل يحمل معنى «نفسي» أصلًا.', { skill: 'object' }],
  ['fix', 'Çocuk annesinin arkasına sakladı.', 'Çocuk annesinin arkasına saklandı.', 'He hid himself.', 'أخفى نفسه.', { skill: 'self' }],
  ['build', 'Selin / düğün / için / iki saat / süsle- (geçmiş, kendini)', 'Selin düğün için iki saat süslendi.|Selin iki saat düğün için süslendi.', 'She dressed up for two hours.', 'تزينت ساعتين.', { skill: 'self' }]
],
dictation: [['Hâlâ hazırlanmadın mı?', 'Haven’t you got ready yet?', 'ألم تستعد بعد؟'], ['Kedi masanın altına saklandı.', 'The cat hid under the table.', 'اختبأت القطة تحت الطاولة.'], ['Kendine iyi bak.', 'Look after yourself.', 'اعتنِ بنفسك.']],
readMore: [
  ['mc', 'Why is the end of the story funny?', [['His perfect suitcase stays at home', 'حقيبته المثالية تبقى في البيت'], ['He misses the plane', 'تفوته الطائرة'], ['He packs seven pairs of trousers again', 'يضع سبعة سراويل مرة أخرى']], 0, '“Onu evde, kapının arkasında unuttum.”', '«Onu evde, kapının arkasında unuttum.»', { plain: true, pr: 'لماذا نهاية القصة مضحكة؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', '“Hafif yolcu uzağa gider.” hafif here means …', [['with little luggage', 'بأمتعة قليلة'], ['thin', 'نحيف'], ['slow', 'بطيء']], 0, 'One small bag was enough.', 'كفت حقيبة صغيرة واحدة.', { plain: true, pr: '\u200e“Hafif yolcu uzağa gider.”\u200e معنى hafif هنا هو …', ask: ['A word in its context', 'كلمة في سياقها'] }]
],
summary: { task: ['Close the text. Tell Kerem’s three journeys in five sentences and finish with the fourth rule.', 'أغلق النص. احكِ رحلات كرم الثلاث في خمس جمل واختم بالقاعدة الرابعة.'], model: 'Kerem ilk yolculuğunda diş fırçasını unuttu. İkincisinde şampuan patladı. Üçüncüsü için Mei’den yardım istedi ve çok iyi hazırlandı. Ama bavulu evde unuttu! Üzülmedi, Rize’ye bavulsuz gitti. Dördüncü kural: Hafif yolcu uzağa gider.' },
mission: { title: ['Five things only', 'خمسة أشياء فقط'], task: ['You are going away for a week with one small bag. Choose five things and defend each. Aloud first, then in writing.', 'ستسافر أسبوعًا بحقيبة صغيرة واحدة. اختر خمسة أشياء ودافع عن كل منها. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['Where you are going, and the weather', 'إلى أين تذهب والطقس'], ['Five things, each with a reason', 'خمسة أشياء ومع كل منها سبب'], ['Four -(I)n / -(I)l verbs', 'أربعة أفعال بـ ‎-(I)n / -(I)l'], ['What you leave at home on purpose', 'ما تتركه في البيت عمدًا'], ['A piece of advice', 'نصيحة']],
  model: 'Kasımda bir haftalığına Trabzon’a gidiyorum. Orada hava yağmurlu, bu yüzden önce yağmurluğumu alıyorum. İkincisi kalın bir kazak, çünkü akşamları kalın giyinmezsem hemen üşürüm. Üçüncüsü küçük bir havlu: Her yerde yıkanıp kurulanabilirim. Dördüncüsü bir kitap, otobüste sıkılmamak için. Beşincisi rahat ayakkabı, yoksa çok yorulurum. Saç kurutma makinesini evde bırakıyorum. Size tavsiyem: Bir gün önce hazırlanın ve telaşlanmayın.' },
aloud: ['Hâlâ hazırlanmadın mı?', 'Yıkanıyorum, beş dakika bekle.', 'Üzülme, her şey düzelir.', 'Kendine iyi bak!'],
auto: { min: 60, need: [['any', 3, 'yıkan|giyin|hazırlan|kurulan|taran|süslen|saklan|dinlen|telaşlan|yorul|üzül|taşın|övün', 'reflexive verbs three times', 'أفعال انعكاسية ثلاث مرات']] },
slips: [
  { who: 'ar', bad: 'Kendimi yıkandım.', good: 'Yıkandım.', why: ['Like “istaḥmamtu”: no extra “nafsī”.', 'مثل «استحممت»: لا حاجة إلى «نفسي».'] },
  { who: 'en', bad: 'Sabah yıkadım.', good: 'Sabah yıkandım.', why: ['English “I washed” needs no object. Turkish asks: washed what?', 'الفعل yıkadım يحتاج مفعولًا: غسلت ماذا؟'] },
  { who: 'all', bad: 'Bavulumu hazırlandım.', good: 'Bavulumu hazırladım.', why: ['With an object there is no -n.', 'مع المفعول به لا ‎-n.'] },
  { who: 'all', bad: 'Çok yordum. (I’m tired)', good: 'Çok yoruldum.', why: ['yormak is to tire somebody else.', '‏yormak تعني أن تُتعب غيرك.'] }
],
test: [
  ['mc', 'Hırsız polisten kaçıp bir dükkâna ___.', ['saklandı', 'sakladı', 'saklanacak mı'], 0, 'He hid himself.', 'أخفى نفسه.', { skill: 'self' }],
  ['mc', 'Oteldeki odayı bizim için kim ___?', ['hazırladı', 'hazırlandı', 'hazır'], 0, 'The room is the object.', 'الغرفة هي المفعول به.', { skill: 'object' }],
  ['mc', 'Bu yokuş beni çok ___.', ['yordu', 'yoruldu', 'yorgun'], 0, 'It did it to me.', 'فعل ذلك بي.', { skill: 'object' }],
  ['fill', 'Bekle, aynada tara___ıyorum.', 'n', 'myself', 'tara-n-ıyorum.', 'tara-n-ıyorum.', { skill: 'self' }],
  ['fill', 'O hep yeni arabasıyla övün___. (geniş zaman)', 'ür', 'aorist, o', 'övün-ür.', 'övün-ür.', { stem: 'övün', skill: 'self' }],
  ['do', 'Say it with one word', 'قلها بكلمة واحدة', 'Kendini hazırladı.', 'Hazırlandı.|O hazırlandı.', 'hazırla-n-dı.', 'hazırla-n-dı.', { skill: 'self' }],
  ['tr', 'When are you moving? (siz)', 'متى تنتقلون؟', 'Ne zaman taşınıyorsunuz?|Siz ne zaman taşınıyorsunuz?|Ne zaman taşınacaksınız?', { skill: 'self' }],
  ['tr', 'Did you wash the car? (sen)', 'هل غسلت السيارة؟', 'Arabayı yıkadın mı?|Sen arabayı yıkadın mı?', { skill: 'object' }],
  ['fix', 'Yemekten önce ellerimi yıkandım.', 'Yemekten önce ellerimi yıkadım.', 'My hands are the object.', 'يداي هما المفعول به.', { skill: 'object' }],
  ['fix', 'Çok üzdüm, çünkü sen gelmedin.', 'Çok üzüldüm, çünkü sen gelmedin.', 'I was sad: üzüldüm.', 'حزنت: ‏üzüldüm.', { skill: 'self' }]
],
recall: [['Haven’t you got ready yet? (sen)', 'ألم تستعد بعد؟', 'Hâlâ hazırlanmadın mı?'], ['The cat hid under the table.', 'اختبأت القطة تحت الطاولة.', 'Kedi masanın altına saklandı.'], ['I got very tired.', 'تعبت كثيرًا.', 'Çok yoruldum.'], ['Don’t be sad. (sen)', 'لا تحزن.', 'Üzülme.'], ['Look after yourself. (sen)', 'اعتنِ بنفسك.', 'Kendine iyi bak.'], ['to dry oneself with a towel', 'يتنشف بمنشفة', 'havluyla kurulanmak'], ['a limited budget', 'ميزانية محدودة', 'kısıtlı bir bütçe']],
skills: { self: ['the action comes back', 'الفعل يعود على صاحبه'], object: ['with an object', 'مع مفعول به'] }
});
