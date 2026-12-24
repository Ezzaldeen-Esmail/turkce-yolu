/* A2 · 1A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a2-1a', {
tag: 'a2-emir', min: 110, sittings: 4,
can: [['Give and follow a recipe', 'أن تشرح وصفة وتتبعها'], ['Tell someone what to do and what not to do', 'أن تقول لشخص ماذا يفعل وماذا لا يفعل'], ['Say what a third person should do', 'أن تقول ما ينبغي أن يفعله شخص ثالث'], ['Give directions', 'أن تصف الطريق']],
warm: [
  ['a1-acc', ['fill', 'Ben bu çorba___ çok seviyorum.', 'yı', 'the thing you love', 'çorba ends in a vowel: -yı.', 'تنتهي çorba بحركة: ‎-yı.', { stem: 'çorba' }]],
  ['a1-dat-abl', ['suf', 'Tencere___ su koyuyorum.', 'ye', ['ye', 'ya', 'de', 'den'], 'Into the pot: -(y)A.', 'إلى القدر: ‎-(y)A.', { stem: 'tencere' }]],
  ['a1-iyor', ['tr', 'I am not eating onions.', 'لا آكل البصل.', 'Soğan yemiyorum.|Ben soğan yemiyorum.']]
],
intro: {
  title: 'Dur, onu koyma!', en: 'Stop, don’t put that in!', ar: 'توقف، لا تضع هذا!',
  scene: ['Omar and Hana are cooking together for the first time. Hana reads the recipe aloud.', 'عمر وهنا يطبخان معًا لأول مرة، وهنا تقرأ الوصفة بصوت عالٍ.'],
  lines: [
    ['Hana', 'Önce üç domates doğra.', 'First chop three tomatoes.', 'أولًا قطّع ثلاث حبات طماطم.'],
    ['Omar', 'Tamam. Yağı tavaya koyuyorum.', 'OK. I’m putting the oil in the pan.', 'حسنًا. أضع الزيت في المقلاة.'],
    ['Hana', 'Dur, çok koyma! İki kaşık yeterli.', 'Stop, not so much! Two spoons are enough.', 'توقف، لا تضع كثيرًا! ملعقتان تكفيان.'],
    ['Omar', 'Yumurtaları da şimdi mi?', 'The eggs now, too?', 'والبيض الآن أيضًا؟'],
    ['Hana', 'Hayır, bekle. Önce domatesler pişsin.', 'No, wait. Let the tomatoes cook first.', 'لا، انتظر. فلتنضج الطماطم أولًا.'],
    ['Omar', 'Çok güzel kokuyor! Çocuklar, masaya gelin!', 'It smells great! Guys, come to the table!', 'الرائحة رائعة! يا شباب، تعالوا إلى الطاولة!']
  ],
  notice: [
    ['mc', 'doğra, dur, bekle: what did Hana add to the verb?', [['nothing', 'لا شيء'], ['-iyor', '-iyor'], ['-mak', '-mak']], 0, 'To a friend you say the bare verb.', 'للصديق نقول الفعل مجردًا.', { plain: true, pr: '‏doğra, dur, bekle: ماذا أضافت هنا إلى الفعل؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Önce ne pişiyor?', ['Domatesler', 'Yumurtalar', 'Biberler'], 0, '“Önce domatesler pişsin.”', '«Önce domatesler pişsin.»']
  ]
},
rules: [
  { h: ['To a friend: the bare verb', 'للصديق: الفعل مجردًا'],
    p: [['Take away -mak / -mek and you have the order: gelmek → Gel! beklemek → Bekle!', 'احذف ‎-mak / -mek فتحصل على الأمر: ‏gelmek ← Gel!‎ ‏beklemek ← Bekle!'], ['It is not rude between friends. With lütfen or a friendly voice it is a normal request: Tuzu ver, lütfen.', 'ليس هذا فظًا بين الأصدقاء. ومع lütfen أو نبرة لطيفة يصبح طلبًا عاديًا: ‏Tuzu ver, lütfen.']],
    check: [['mc', 'Tell a friend to add salt: Biraz tuz ___.', ['ekle', 'eklemek', 'ekliyor'], 0, 'eklemek without -mek.', '‏eklemek بدون ‎-mek.', { pr: 'اطلب من صديق أن يضيف الملح: ‏Biraz tuz ___.', skill: 'sen', no: { 'eklemek': ['That is the dictionary form, “to add”.', 'هذه صيغة القاموس «أن يضيف».'], 'ekliyor': ['That says he is adding it now.', 'هذه تقول إنه يضيفه الآن.'] } }]] },
  { h: ['Politely, or to several people: -(y)In', 'بأدب أو لعدة أشخاص: ‎-(y)In'],
    p: [['Add -(y)In: gel-in, bak-ın, otur-un, bekle-yin. Use it for siz: a stranger, a teacher, or a group of friends.', 'أضف ‎-(y)In: ‏gel-in, bak-ın, otur-un, bekle-yin.‎ استخدمها مع siz: للغريب أو المعلم أو مجموعة أصدقاء.'], ['On signs and in official texts it is one step longer: Kapıyı kapatınız. You read it; you do not need to say it.', 'على اللافتات وفي النصوص الرسمية تكون أطول: ‏Kapıyı kapatınız.‎ تقرؤها ولا تحتاج إلى قولها.']],
    build: { ends: ['ın', 'in', 'un', 'ün', 'yın', 'yin', 'yun', 'yün'], words: [['bak', 'ın'], ['gel', 'in'], ['otur', 'un'], ['dön', 'ün'], ['bekle', 'yin'], ['doğra', 'yın'], ['koy', 'un'], ['oku', 'yun'], ['yürü', 'yün']] },
    check: [['suf', 'Lütfen sağa dön___.', 'ün', ['ün', 'un', 'in', 'yün'], 'dön: ö, so -ün.', 'dön: حركة ö إذن ‎-ün.', { stem: 'dön', skill: 'siz', hint: ['Look at the vowel of dön.', 'انظر إلى حركة dön.'] }]] },
  { h: ['Don’t: -mA', 'لا تفعل: ‎-mA'],
    p: [['Put -mA after the verb: Gelme! Koyma! Politely: Gelmeyin, koymayın. The stress falls just before -mA: KOYma.', 'ضع ‎-mA بعد الفعل: ‏Gelme! Koyma!‎ وبأدب: ‏Gelmeyin, koymayın.‎ والنبر قبل ‎-mA مباشرة: ‏KOYma.'], ['Sakın makes it a strong warning: Sakın dokunma! Never use değil here.', '‏Sakın تجعله تحذيرًا قويًا: ‏Sakın dokunma!‎ ولا تستخدم değil هنا أبدًا.']],
    parts: [[[['bekle', 's', 'wait', 'انتظر'], ['me', 'x', 'not', 'لا'], ['yin', 'e', 'you (siz)', 'أنتم']], 'Don’t wait (siz)', 'لا تنتظروا']],
    check: [['mc', 'The pan is hot. You warn a friend: Tavaya ___!', ['dokunma', 'dokun değil', 'dokunmayın değil'], 0, 'Verb + -mA.', 'الفعل + ‎-mA.', { pr: 'المقلاة ساخنة. تحذّر صديقًا: ‏Tavaya ___!', skill: 'neg', no: { 'dokun değil': ['değil goes with nouns and adjectives, not with an order.', '‏değil للأسماء والصفات لا للأمر.'], 'dokunmayın değil': ['One “not” is enough, and it is inside the verb.', 'نفي واحد يكفي وهو داخل الفعل.'] } }]] },
  { h: ['Let him, let it: -sIn', 'فليفعل هو: ‎-sIn'],
    p: [['When someone else should do it, add -sIn: Ali gelsin, let Ali come. Çorba kaynasın, let the soup boil. For “they” -sInlAr: Çocuklar oynasınlar, or simply oynasın.', 'عندما يفعلها شخص آخر أضف ‎-sIn: ‏Ali gelsin‎ فليأتِ علي. ‏Çorba kaynasın‎ فليغلِ الحساء. ومع «هم» ‎-sInlAr: ‏Çocuklar oynasınlar‎ أو ببساطة oynasın.'], ['As a question it asks for a decision: Ali de gelsin mi? You already know it from wishes: Geçmiş olsun. Afiyet olsun. Kolay gelsin.', 'وفي السؤال تطلب قرارًا: ‏Ali de gelsin mi?‎ وأنت تعرفها من الأمنيات: ‏Geçmiş olsun. Afiyet olsun. Kolay gelsin.']],
    pair: [['Gel.', 'Come. (you)', 'تعال.'], ['Gelsin.', 'Let him come.', 'فليأتِ هو.']],
    check: [['suf', 'Çorba on dakika daha kayna___.', 'sın', ['sın', 'sin', 'yın', 'sun'], 'kayna ends in a. The soup is “it”: -sın.', 'تنتهي kayna بـ a. والحساء «هو»: ‎-sın.', { stem: 'kayna', skill: 'o', hint: ['Who should boil: you or the soup?', 'من يغلي: أنت أم الحساء؟'], no: { 'yın': ['That speaks to people: “boil, all of you!”', 'هذه تخاطب أشخاصًا: «اغلوا!»'] } }]] },
  { h: ['gitmek and etmek; the object', 'gitmek و etmek؛ والمفعول'],
    p: [['Before a vowel t becomes d: git, but gidin; yardım et, but yardım edin. Before a consonant it stays: gitme, gitsin.', 'قبل حركة تصبح t حرف d: ‏git لكن gidin؛ ‏yardım et لكن yardım edin.‎ وقبل ساكن تبقى: ‏gitme, gitsin.'], ['In a recipe, “an onion” is bir soğan doğra. Once we know which onion: Soğanı kızart.', 'في الوصفة: ‏bir soğan doğra «قطّع بصلة». وبعد أن نعرف أي بصلة: ‏Soğanı kızart.']],
    check: [['mc', 'To two tourists: Bu yoldan dosdoğru ___.', ['gidin', 'gitin', 'git'], 0, 'Two people: -in, and t becomes d.', 'شخصان: ‎-in وتصبح t حرف d.', { pr: 'لسائحين: ‏Bu yoldan dosdoğru ___.', skill: 'siz', no: { 'gitin': ['The ending is right. What happens to t between two vowels?', 'اللاحقة صحيحة. ماذا يحدث لـ t بين حركتين؟'], 'git': ['That is for one friend.', 'هذه لصديق واحد.'] } }]] }
],
graded: [
  { h: ['1. Do it', '1. افعل'], ex: [['Domatesleri yıka.', 'Wash the tomatoes.', 'اغسل الطماطم.'], ['İki kaşık yağ ekleyin.', 'Add two spoons of oil.', 'أضيفوا ملعقتي زيت.'], ['Yumurtalar pişsin.', 'Let the eggs cook.', 'فلينضج البيض.']] },
  { h: ['2. Don’t', '2. لا تفعل'], ex: [['Acele etme, vaktimiz var.', 'Don’t hurry, we have time.', 'لا تستعجل، لدينا وقت.'], ['Çimlere basmayın.', 'Keep off the grass.', 'لا تدوسوا العشب.'], ['Kimse mutfağa girmesin!', 'Nobody come into the kitchen!', 'لا يدخل أحد المطبخ!']] },
  { h: ['3. Asking about a third person', '3. السؤال عن شخص ثالث'], ex: [['Emre de gelsin mi?', 'Shall Emre come too?', 'هل يأتي إمره أيضًا؟'], ['Kaç dakika pişsin?', 'How many minutes should it cook?', 'كم دقيقة ينضج؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Affedersiniz, otopark nerede?', 'Excuse me, where is the car park?', 'عفوًا، أين موقف السيارات؟'], ['— Dosdoğru gidin, sonra sola dönün.', 'Go straight on, then turn left.', 'سر مباشرة ثم انعطف يسارًا.'], ['— Buraya park ediyorum, olur mu?', 'I’m parking here, is that OK?', 'سأوقف السيارة هنا، ممكن؟'], ['— Hayır, buraya park etmeyin.', 'No, don’t park here.', 'لا، لا توقفها هنا.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Patatesleri haşla ama çok yumuşak olmasın.', 'Boil the potatoes, but don’t let them get too soft.', 'اسلق البطاطا لكن لا تدعها تلين كثيرًا.'], ['Sütü dolaba koy, kediler içmesin.', 'Put the milk in the fridge so that the cats don’t drink it.', 'ضع الحليب في الثلاجة كي لا تشربه القطط.']] }
],
later: ['Eve nasıl geleyim? (How shall I come to your place?) You hear it in the listening text. The ending -(y)AyIm comes in the next lesson.', '‏Eve nasıl geleyim?‎ (كيف آتي إلى البيت؟) ستسمعها في نص الاستماع. واللاحقة ‎-(y)AyIm تأتي في الدرس التالي.', [['gel', 's', 'come', 'جاء'], ['eyim', 'e', 'shall I', 'هل أفعل']]],
coreNote: ['Kitchen verbs: say them and do the movement with your hand.', 'أفعال المطبخ: قلها وقم بالحركة بيدك.'],
core: [
  { h: ['What you do', 'ما تفعله'], w: [['doğramak', [['doğra', 'chop', 'قطّع'], ['doğrayın', 'chop (polite)', 'قطّعوا']], [['soğan doğramak', 'to chop an onion', 'تقطيع البصل']]], ['eklemek', [['ekle', 'add', 'أضف'], ['ekleyin', 'add (polite)', 'أضيفوا']], [['tuz eklemek', 'to add salt', 'إضافة الملح']]], ['dökmek', [['dökme', 'don’t pour', 'لا تسكب']], [['su dökmek', 'to pour water', 'سكب الماء']]], ['kızartmak', [['kızart', 'fry', 'اقلِ'], ['kızartın', 'fry (polite)', 'اقلوا']], [['patates kızartmak', 'to fry potatoes', 'قلي البطاطا']]], ['haşlamak', [['haşla', 'boil', 'اسلق']], [['yumurta haşlamak', 'to boil an egg', 'سلق البيض']]], ['doldurmak', [['doldurun', 'fill (polite)', 'املؤوا']], [['form doldurmak', 'to fill in a form', 'ملء استمارة']]]] },
  { h: ['What you need', 'ما تحتاجه'], w: [['soğan', [['soğanı', 'the onion', 'البصلة']], [['kuru soğan', 'onion (dry)', 'بصل جاف']]], ['yağ', [['yağı', 'the oil', 'الزيت']], [['iki kaşık yağ', 'two spoons of oil', 'ملعقتا زيت']]], ['malzeme', [['malzemeler', 'the ingredients', 'المكونات']], [['gerekli malzemeler', 'the ingredients needed', 'المكونات اللازمة']]], ['dilim', [['bir dilim', 'a slice', 'شريحة']], [['bir dilim ekmek', 'a slice of bread', 'شريحة خبز']]]] },
  { h: ['Outside', 'في الخارج'], w: [['uyarı', [['uyarılar', 'warnings', 'التحذيرات']], [['uyarı levhası', 'a warning sign', 'لافتة تحذير']]], ['acele etmek', [['acele etme', 'don’t hurry', 'لا تستعجل']], [['acele edin!', 'hurry up!', 'أسرعوا!']]], ['geç kalmak', [['geç kalma', 'don’t be late', 'لا تتأخر']], [['derse geç kalmak', 'to be late for class', 'التأخر عن الدرس']]]] }
],
extra: [['yıkamak', 'to wash', 'غسل'], ['pişmek', 'to cook (by itself)', 'ينضج'], ['kaynamak', 'to boil (by itself)', 'يغلي'], ['kaşık', 'spoon', 'ملعقة'], ['tencere', 'pot', 'قدر'], ['Sakın …!', 'Don’t you dare …!', 'إياك أن …!'], ['önce, sonra', 'first, then', 'أولًا، ثم'], ['son olarak', 'finally', 'أخيرًا']],
sets: [
  { h: ['Kitchen and home actions', 'أفعال المطبخ والبيت'], from: 'süslemek', to: 'rendelemek', tip: ['Do the movement while you say the word.', 'قم بالحركة وأنت تقول الكلمة.'] },
  { h: ['More actions', 'أفعال أخرى'], from: 'kopmak', to: 'acele etmek', tip: ['For the second sitting. Make an order from each: ilerle, ilerleme.', 'للجلسة الثانية. اصنع أمرًا من كل فعل: ‏ilerle, ilerleme.'] },
  { h: ['Food', 'الطعام'], from: 'peynir', to: 'su', tip: ['For the third sitting. Open your kitchen cupboard and name what you see.', 'للجلسة الثالثة. افتح خزانة مطبخك وسمِّ ما تراه.'] },
  { h: ['Things, signs and amounts', 'أشياء ولافتات ومقادير'], from: 'malzeme', to: 'mutlaka', tip: ['For the fourth sitting. Learn amounts with a food: bir dilim ekmek, bir demet maydanoz.', 'للجلسة الرابعة. احفظ المقادير مع طعام: ‏bir dilim ekmek, bir demet maydanoz.'] }
],
guided: [
  ['match', [['Gel!', 'come (one friend) · تعال'], ['Gelin!', 'come (siz) · تعالوا'], ['Gelme!', 'don’t come · لا تأتِ'], ['Gelsin.', 'let him come · فليأتِ'], ['Gelmesin.', 'let him not come · لا يأتِ']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['mc', 'Tell a friend to wash the peppers: Biberleri ___.', ['yıka', 'yıkıyor', 'yıkamak'], 0, 'The bare verb.', 'الفعل مجردًا.', { pr: 'قل لصديق أن يغسل الفلفل: ‏Biberleri ___.', skill: 'sen', hint: ['The dictionary form, without its last part.', 'صيغة القاموس بدون جزئها الأخير.'], see: ['Bekle!', 'Wait!', 'انتظر!'], no: { 'yıkıyor': ['That tells what somebody is doing.', 'هذه تصف ما يفعله شخص.'], 'yıkamak': ['Take away -mak.', 'احذف ‎-mak.'] } }],
  ['suf', 'Hocam, lütfen otur___.', 'un', ['un', 'ün', 'ın', 'in'], 'otur: u.', 'otur: حركة u.', { stem: 'otur', skill: 'siz', hint: ['Teacher: siz. Which vowel does otur end with?', 'المعلم: ‏siz.‎ ما آخر حركة في otur؟'] }],
  ['fill', 'Sütü çok kaynat___, yanıyor! (sen)', 'ma', '“don’t”', 'kaynat: a, so -ma.', 'kaynat: حركة a إذن ‎-ma.', { stem: 'kaynat', skill: 'neg', hint: ['Two letters.', 'حرفان.'] }],
  ['mc', 'Selin çok yorgun. Bugün evde ___.', ['dinlensin', 'dinlen', 'dinlenin'], 0, 'Selin is “she”.', 'سيلين «هي».', { skill: 'o', hint: ['Are you talking to Selin or about her?', 'هل تكلم سيلين أم تتكلم عنها؟'], no: { 'dinlen': ['That speaks to Selin herself.', 'هذه تخاطب سيلين نفسها.'], 'dinlenin': ['That speaks to a group.', 'هذه تخاطب مجموعة.'] } }],
  ['order', 'Önce soğanı ince ince doğra.', 'First chop the onion finely.', 'أولًا قطّع البصل ناعمًا.', { hint: ['First what? Then what? How? The verb last.', 'أولًا، ثم المفعول، ثم الكيفية، والفعل أخيرًا.'] }],
  ['suf', 'Misafirler limonu kendileri sık___.', 'sın', ['sın', 'sin', 'ın', 'sun'], 'sık: ı. The guests do it: -sın.', 'sık: حركة ı، والضيوف يفعلون: ‎-sın.', { stem: 'sık', skill: 'o', hint: ['The guests are “they”.', 'الضيوف «هم».'] }],
  ['mc', 'Sign in a museum: Lütfen fotoğraf ___.', ['çekmeyiniz', 'çekmesin', 'çek'], 0, 'The long, official form for siz.', 'الصيغة الرسمية الطويلة لـ siz.', { pr: 'لافتة في متحف: ‏Lütfen fotoğraf ___.', skill: 'neg', hint: ['An official sign speaks to every visitor.', 'اللافتة الرسمية تخاطب كل زائر.'], no: { 'çekmesin': ['That is about “him”, not to the reader.', 'هذه عن «هو» لا للقارئ.'], 'çek': ['That asks one friend to take photos!', 'هذه تطلب من صديق أن يصوّر!'] } }]
],
practice: [
  ['do', 'Say it to several people', 'قلها لعدة أشخاص', 'Bekle!', 'Bekleyin!', 'After a vowel: -yin.', 'بعد حركة: ‎-yin.', { skill: 'siz' }],
  ['do', 'Say the opposite: don’t', 'قل العكس: لا تفعل', 'Kapıyı kapat!', 'Kapıyı kapatma!', 'kapat + ma.', 'kapat + ma.', { skill: 'neg' }],
  ['do', 'Don’t say it to Can; say it about Can', 'لا تقلها لجان بل عنه', 'Can, erken gel!', 'Can erken gelsin.', 'About him: -sin.', 'عنه: ‎-sin.', { skill: 'o' }],
  ['fill', 'Yolcular, lütfen acele ed___!', 'in', 'ending, siz', 'et becomes ed before -in.', 'تصبح et حرفها d قبل ‎-in.', { stem: 'ed', skill: 'siz' }],
  ['fill', 'Bebek uyuyor. Kimse konuş___sın!', 'ma', '“not”', 'konuş-ma-sın.', 'konuş-ma-sın.', { stem: 'konuş', skill: 'neg' }],
  ['fill', 'Çorbaya biraz tuz ekle___, Ayşe Hanım.', 'yin', 'ending, siz', 'ekle ends in a vowel: -yin.', 'تنتهي ekle بحركة: ‎-yin.', { stem: 'ekle', skill: 'siz' }],
  ['tr', 'Turn right at the pharmacy. (sen)', 'انعطف يمينًا عند الصيدلية.', 'Eczaneden sağa dön.', { skill: 'sen' }],
  ['tr', 'Don’t touch! (siz)', 'لا تلمسوا!', 'Dokunmayın!|Lütfen dokunmayın!|Dokunmayınız!', { skill: 'neg' }],
  ['tr', 'Let the children sleep.', 'فلينم الأطفال.', 'Çocuklar uyusun.|Çocuklar uyusunlar.', { skill: 'o' }],
  ['fix', 'Buraya park et değil!', 'Buraya park etme!|Buraya park etmeyin!', 'An order takes -mA.', 'الأمر يأخذ ‎-mA.', { skill: 'neg' }],
  ['fix', 'Çocuklar, sessiz ol!', 'Çocuklar, sessiz olun!', 'Several people: -un.', 'عدة أشخاص: ‎-un.', { skill: 'siz' }],
  ['build', 'tencere / iki / bardak / su / dök- (sen)', 'Tencereye iki bardak su dök.', 'Give a step of a recipe.', 'أعطِ خطوة من وصفة.', { skill: 'sen' }]
],
dictation: [['Soğanı ince doğra.', 'Chop the onion finely.', 'قطّع البصل ناعمًا.'], ['Buraya park etmeyin.', 'Don’t park here.', 'لا توقفوا السيارة هنا.'], ['Çorba on dakika kaynasın.', 'Let the soup boil for ten minutes.', 'فليغلِ الحساء عشر دقائق.']],
readMore: [
  ['mc', 'What went wrong in the end?', [['Yusuf took the wrong box', 'أخذ يوسف العلبة الخطأ'], ['The soup boiled over', 'فار الحساء'], ['There was no salt at home', 'لم يكن في البيت ملح']], 0, 'One box says TUZ, the other ŞEKER, and the soup is sweet.', 'على علبة كُتب TUZ وعلى الأخرى ŞEKER، والحساء حلو.', { plain: true, pr: 'ما الخطأ الذي حدث في النهاية؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', '“Sakın yanından ayrılma” means …', [['stay near the pot', 'ابقَ قرب القدر'], ['turn off the soup', 'أطفئ الحساء'], ['call me again', 'اتصل بي مجددًا']], 0, 'ayrılmak is to leave; -ma says don’t.', '‏ayrılmak: يبتعد، و ‎-ma للنهي.', { plain: true, pr: 'معنى \u200e“Sakın yanından ayrılma”\u200e هو …', ask: ['A phrase in its context', 'عبارة في سياقها'] }]
],
summary: { task: ['Close the text. Write Aysel Hanım’s soup in five short steps.', 'أغلق النص واكتب حساء السيدة أيسل في خمس خطوات قصيرة.'], model: 'Soğanı doğra ve kızart. Mercimek ve havuç ekle. Altı bardak su dök. Yarım saat kaynat. Son beş dakikada tuz koy.' },
mission: { title: ['Teach me one dish', 'علّمني طبقًا'], task: ['Explain a dish from your own country to a Turkish friend. Say it aloud while you imagine the kitchen, then write it.', 'اشرح طبقًا من بلدك لصديق تركي. قله بصوت عالٍ وأنت تتخيل المطبخ ثم اكتبه.'],
  steps: [['Name the dish and the ingredients', 'اذكر اسم الطبق والمكونات'], ['Four steps: önce, sonra, son olarak', 'أربع خطوات: ‏önce, sonra, son olarak'], ['One thing not to do', 'شيء واحد لا يُفعل'], ['How long it should cook: … pişsin', 'كم ينضج: ‏… pişsin'], ['A wish at the end', 'أمنية في النهاية']],
  model: 'Bizim yemeğimizin adı mücaddara. Malzemeler: bir bardak mercimek, bir bardak pirinç, iki soğan, yağ ve tuz. Önce mercimeği haşla. Sonra pirinci ve suyu ekle, yirmi dakika pişsin. Soğanları ince doğra ve kızart ama yakma. Son olarak soğanları pilavın üstüne koy. Yanında yoğurt ye. Afiyet olsun!' },
aloud: ['Önce soğanı doğra.', 'Dosdoğru gidin, sonra sola dönün.', 'Acele etme, vaktimiz var.', 'Emre de gelsin mi?'],
auto: { min: 40, need: [['any', 1, 'önce', 'önce', 'önce'], ['any', 1, 'sonra', 'sonra', 'sonra'], ['end', 1, 'ma|me|mayın|meyin', 'one “don’t”', 'نهي واحد']] },
slips: [
  { who: 'ar', bad: 'Kapıyı aç değil!', good: 'Kapıyı açma!', why: ['“Lā” is not a separate word here: it goes inside the verb.', '«لا» ليست كلمة منفصلة هنا بل تدخل في الفعل.'] },
  { who: 'en', bad: 'Let Ali gel.', good: 'Ali gelsin.', why: ['“Let” is the ending -sIn.', '«فليفعل» هي اللاحقة ‎-sIn.'] },
  { who: 'all', bad: 'Hocam, otur!', good: 'Hocam, oturun!', why: ['To a teacher the bare verb sounds like an order.', 'للمعلم يبدو الفعل المجرد أمرًا حادًا.'] },
  { who: 'all', bad: 'Buradan gitin.', good: 'Buradan gidin.', why: ['t becomes d before a vowel in git- and et-.', 'تصبح t حرف d قبل حركة في git- و et-.'] }
],
test: [
  ['suf', 'Çocuklar, dikkatli yürü___!', 'yün', ['yün', 'ün', 'yun', 'yin'], 'yürü ends in ü: -yün.', 'تنتهي yürü بـ ü: ‎-yün.', { stem: 'yürü', skill: 'siz' }],
  ['suf', 'Doktor gel___, hemen!', 'sin', ['sin', 'in', 'sın', 'sün'], 'The doctor is “he”: -sin.', 'الطبيب «هو»: ‎-sin.', { stem: 'gel', skill: 'o', no: { 'in': ['Here you talk about the doctor, not to him.', 'هنا تتكلم عن الطبيب لا معه.'] } }],
  ['mc', 'The floor is wet. You warn an older neighbour: ___', ['Dikkat edin, düşmeyin!', 'Dikkat et, düşme!', 'Dikkat etsin, düşmesin!'], 0, 'An older neighbour: siz.', 'جارة أكبر سنًا: ‏siz.', { pr: 'الأرض مبللة. تحذّر جارة أكبر سنًا: ___', skill: 'siz', no: { 'Dikkat et, düşme!': ['Correct Turkish, but for a friend or a child.', 'تركية صحيحة لكن لصديق أو طفل.'], 'Dikkat etsin, düşmesin!': ['That is about a third person.', 'هذه عن شخص ثالث.'] } }],
  ['mc', 'Bu ilacı çocuklar ___!', ['içmesin', 'içme', 'içmeyin'], 0, 'The children are “they”.', 'الأطفال «هم».', { skill: 'neg' }],
  ['fill', 'Derse geç kal___, arkadaşlar!', 'mayın', '“don’t”, siz', 'kal-ma-yın.', 'kal-ma-yın.', { stem: 'kal', skill: 'neg' }],
  ['do', 'Say it politely', 'قلها بأدب', 'Bana yardım et.', 'Bana yardım edin.|Lütfen bana yardım edin.|Bana yardım edin lütfen.', 'et → edin.', 'et ← edin.', { skill: 'siz' }],
  ['do', 'Say the opposite', 'قل العكس', 'Emre gelsin.', 'Emre gelmesin.', 'gel-me-sin.', 'gel-me-sin.', { skill: 'neg' }],
  ['tr', 'Pour in one glass of milk. (sen)', 'اسكب كوب حليب.', 'Bir bardak süt dök.|Bir bardak süt ekle.|Bir bardak süt koy.', { skill: 'sen' }],
  ['tr', 'Let Lina wait here.', 'فلتنتظر لينا هنا.', 'Lina burada beklesin.', { skill: 'o' }],
  ['fix', 'Çocuklar içeride oyna. (Let them play.)', 'Çocuklar içeride oynasın.|Çocuklar içeride oynasınlar.', 'Let them: -sın.', 'فليلعبوا: ‎-sın.', { skill: 'o' }],
  ['fix', 'Lütfen beni beklein.', 'Lütfen beni bekleyin.', 'Two vowels need y.', 'حركتان تحتاجان y.', { skill: 'siz' }]
],
recall: [['Chop the onion! (sen)', 'قطّع البصل!', 'Soğanı doğra!'], ['Wait, please. (siz)', 'انتظروا من فضلكم.', 'Bekleyin, lütfen.'], ['Don’t hurry! (sen)', 'لا تستعجل!', 'Acele etme!'], ['Don’t park here! (siz)', 'لا توقفوا السيارة هنا!', 'Buraya park etmeyin!'], ['Let the soup boil.', 'فليغلِ الحساء.', 'Çorba kaynasın.'], ['Shall Emre come too?', 'هل يأتي إمره أيضًا؟', 'Emre de gelsin mi?'], ['Go straight on, then turn left. (siz)', 'سر مباشرة ثم انعطف يسارًا.', 'Dosdoğru gidin, sonra sola dönün.']],
skills: { sen: ['telling a friend', 'أمر الصديق'], siz: ['telling politely', 'الأمر بأدب'], neg: ['don’t', 'النهي'], o: ['let him, let it', 'فليفعل'] }
});
