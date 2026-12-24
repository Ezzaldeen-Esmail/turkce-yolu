/* C1 · 5B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-5b', {
tag: 'c1-demek-ki', min: 90, sittings: 3,
can: [['Draw a conclusion: demek ki', 'أن تستنتج: ‏demek ki'], ['Set one condition: yeter ki', 'أن تضع شرطًا وحيدًا: ‏yeter ki'], ['Suppose something: diyelim ki', 'أن تفترض: ‏diyelim ki'], ['Build an argument: kaldı ki, nitekim', 'أن تبني حجة: ‏kaldı ki, nitekim']],
warm: [
  ['c1-ki', ['fill', 'O kadar yorgundum ___ hemen uyudum.', 'ki', 'so … that', 'o kadar … ki.', '‏o kadar … ki: لدرجة أن.']],
  ['c1-zira', ['mc', 'Acele edin; ___ geç kalacağız.', ['aksi hâlde', 'zira ki', 'aksine'], 0, 'otherwise', 'وإلا', { no: { 'zira ki': ['zira never takes ki.', '‏zira لا تأخذ ki أبدًا.'], 'aksine': ['That is “on the contrary”.', 'هذه «على العكس».'] } }]],
  ['c1-ki', ['fix', 'Evde ki masa eski.', 'Evdeki masa eski.', 'evdeki: joined.', '‏evdeki متصلة.']]
],
intro: {
  title: 'Demek ki sahibi sensin', en: 'So you’re the owner', ar: 'إذن أنت صاحبها',
  scene: ['Karim has found an old violin next to the bins. Nermin from the second floor is looking at it for a very long time.', 'وجد كريم كمانًا قديمًا بجانب القمامة. ونرمين من الطابق الثاني تنظر إليه طويلًا.'],
  lines: [
    ['Karim', 'Bak, bir keman buldum! Çöpün yanındaydı; demek ki kimse istemiyor.', 'Look, I’ve found a violin! It was beside the bins; so nobody wants it.', 'انظري، وجدت كمانًا! كان بجانب القمامة؛ إذن لا أحد يريده.'],
    ['Nermin', 'Diyelim ki biri yanlışlıkla koydu.', 'Suppose somebody put it there by mistake.', 'لنفترض أن أحدًا وضعه هناك خطأً.'],
    ['Karim', 'Kaldı ki bir teli de yok. Satsam on lira etmez.', 'And besides, it has a string missing. If I sold it, it wouldn’t bring ten lira.', 'وفوق ذلك ينقصه وتر. لو بعته لما جلب عشر ليرات.'],
    ['Nermin', 'O teli ben kopardım. 1979’da, bir konserde.', 'It was I who broke that string. In 1979, at a concert.', 'ذلك الوتر أنا من قطعته. عام 1979 في حفل.'],
    ['Karim', 'Demek ki sahibi sizsiniz! Buyurun, alın.', 'So you’re the owner! Here, take it.', 'إذن أنتِ صاحبته! تفضلي خذيه.'],
    ['Nermin', 'Sende kalsın, yeter ki çal. Benim ellerim artık çalmıyor.', 'You keep it, as long as you play it. My hands don’t play any more.', 'ليبقَ عندك، المهم أن تعزف. يداي لم تعودا تعزفان.']
  ],
  notice: [
    ['mc', '“Sende kalsın, yeter ki çal.” What does Nermin want?', [['only one thing: that he plays', 'شيئًا واحدًا: أن يعزف'], ['money', 'مالًا'], ['the violin back', 'استعادة الكمان']], 0, 'yeter ki: just this one condition.', '‏yeter ki: هذا الشرط الوحيد فقط.', { plain: true, pr: '\u200e“Sende kalsın, yeter ki çal.”\u200e ماذا تريد نرمين؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Kemanın teli neden yok?', ['Nermin Hanım bir konserde koparmış', 'Karim düşürmüş', 'Kedi yemiş'], 0, '“O teli ben kopardım.”', '«O teli ben kopardım.» أنا قطعته.']
  ]
},
rules: [
  { h: ['demek ki: so, that means', '‏demek ki: إذن، يعني هذا'],
    p: [['A sign, then your conclusion: Işık yanıyor; demek ki evdeler. bu yüzden is different: it gives the result in the world, not in your head.', 'علامة ثم استنتاجك: ‏Işık yanıyor; demek ki evdeler.‎ و bu yüzden مختلفة: تعطي النتيجة في الواقع لا في ذهنك.']],
    pair: [['Yağmur yağdı, bu yüzden yerler ıslak.', 'It rained, so the ground is wet.', 'أمطرت، لذلك الأرض مبللة.'], ['Yerler ıslak; demek ki yağmur yağmış.', 'The ground is wet; so it must have rained.', 'الأرض مبللة؛ إذن لقد أمطرت.']],
    check: [['mc', 'Çayı hâlâ sıcak; ___ yeni çıkmış.', ['demek ki', 'yeter ki', 'bu yüzden'], 0, 'A sign, then a conclusion.', 'علامة ثم استنتاج.', { skill: 'think', no: { 'yeter ki': ['That sets a condition.', 'هذه تضع شرطًا.'], 'bu yüzden': ['Hot tea doesn’t make him leave.', 'الشاي الساخن لا يجعله يخرج.'] } }]] },
  { h: ['yeter ki: just, as long as', '‏yeter ki: المهم أن'],
    p: [['Everything is fine if one thing happens. After it comes an order or a wish: yeter ki gül, yeter ki gelsin, yeter ki üşümesin. Never -Iyor.', 'كل شيء بخير إن حدث أمر واحد. يتبعها أمر أو تمنٍّ: ‏yeter ki gül, yeter ki gelsin, yeter ki üşümesin. لا ‎-Iyor أبدًا.']],
    check: [['mc', 'Hangi dilde yazarsa yazsın, yeter ki ___.', ['yazsın', 'yazıyor', 'yazdı'], 0, 'A wish for o: -sIn.', 'تمنٍّ لـ o: ‏‎-sIn.', { skill: 'one', no: { 'yazıyor': ['After yeter ki: an order or a wish.', 'بعد yeter ki: أمر أو تمنٍّ.'], 'yazdı': ['After yeter ki: an order or a wish.', 'بعد yeter ki: أمر أو تمنٍّ.'] } }]] },
  { h: ['diyelim ki, tut ki: suppose', '‏diyelim ki, tut ki: لنفترض'],
    p: [['You play with a thought: Diyelim ki kazandın, ne yapacaksın? Any tense can follow. Good for polite disagreement: Diyelim ki haklısın, ama …', 'تلعب بفكرة: ‏Diyelim ki kazandın, ne yapacaksın?‎ ويمكن أن يتبعها أي زمن. وتصلح للاعتراض المهذب: ‏Diyelim ki haklısın, ama …']],
    check: [['mc', '___ internet bir hafta kesildi. Ne yapardın?', ['Diyelim ki', 'Demek ki', 'Kaldı ki'], 0, 'Only a thought.', 'مجرد فكرة.', { skill: 'one', no: { 'Demek ki': ['That concludes from a sign.', 'هذه تستنتج من علامة.'], 'Kaldı ki': ['That adds an argument.', 'هذه تضيف حجة.'] } }]] },
  { h: ['kaldı ki: and besides', '‏kaldı ki: وفوق ذلك'],
    p: [['One argument was enough, here comes a stronger one: Bu evi alamayız, çok pahalı; kaldı ki işe de uzak. Used in discussions, not for pleasant surprises (that is üstelik).', 'كانت حجة واحدة كافية، وهذه أقوى: ‏Bu evi alamayız, çok pahalı; kaldı ki işe de uzak.‎ تُستخدم في النقاش لا للمفاجآت السارة (تلك üstelik).']],
    check: [['mc', 'Bu tabloyu almam, beğenmedim; ___ param da yok.', ['kaldı ki', 'yeter ki', 'diyelim ki'], 0, 'One more argument.', 'حجة إضافية.', { skill: 'argue', no: { 'yeter ki': ['That sets a condition.', 'هذه تضع شرطًا.'], 'diyelim ki': ['It is no supposition: he has no money.', 'ليس افتراضًا: لا مال لديه.'] } }]] },
  { h: ['nitekim: and indeed', '‏nitekim: وبالفعل'],
    p: [['You said it, and it came true: Yağmur bekleniyordu; nitekim öğleden sonra başladı. One word, without ki, mostly in writing.', 'قلته فتحقق: ‏Yağmur bekleniyordu; nitekim öğleden sonra başladı.‎ كلمة واحدة دون ki وغالبًا في الكتابة.']],
    check: [['mc', 'Bu köprü tehlikeli demiştik; ___ geçen ay yıkıldı.', ['nitekim', 'yeter ki', 'oysaki'], 0, 'It came true.', 'لقد تحقق ذلك.', { skill: 'argue', no: { 'yeter ki': ['Nobody wishes that.', 'لا أحد يتمنى ذلك.'], 'oysaki': ['That contradicts; here it is confirmed.', 'هذه تناقض، وهنا تأكيد.'] } }]] }
],
graded: [
  { h: ['1. A conclusion', '1. استنتاج'], ex: [['Telefonu kapalı; demek ki toplantıda.', 'His phone is off; so he must be in a meeting.', 'هاتفه مغلق؛ إذن هو في اجتماع.'], ['Gülüyorsun; demek ki iyi haber var.', 'You’re smiling; so there’s good news.', 'أنت تبتسم؛ إذن هناك خبر سار.']] },
  { h: ['2. One condition; let’s suppose', '2. شرط وحيد؛ لنفترض'], ex: [['İstediğin kadar kal, yeter ki sessiz ol.', 'Stay as long as you like, just be quiet.', 'ابقَ بقدر ما تشاء، المهم أن تكون هادئًا.'], ['Diyelim ki kazandın, ne yapacaksın?', 'Suppose you’ve won, what will you do?', 'لنفترض أنك ربحت، ماذا ستفعل؟']] },
  { h: ['3. More arguments', '3. حجج أخرى'], ex: [['Yorgunum; kaldı ki yarın sınavım var.', 'I’m tired; and besides I have an exam tomorrow.', 'أنا متعب؛ وفوق ذلك لدي امتحان غدًا.'], ['Kazanacağını söylemiştim; nitekim kazandı.', 'I’d said that she would win; and indeed she did.', 'كنت قد قلت إنها ستفوز؛ وبالفعل فازت.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Bu şemsiye senin mi?', 'Is this umbrella yours?', 'هل هذه المظلة لك؟'], ['— Üstünde adım yazıyor; demek ki benim.', 'It has my name on it; so it’s mine.', 'اسمي مكتوب عليها؛ إذن هي لي.'], ['— Burada “Ali” yazıyor. Sen Ahmet’sin.', 'It says “Ali” here. You’re Ahmet.', 'مكتوب هنا «علي». أنت أحمد.'], ['— Diyelim ki kardeşimin …', 'Let’s say it’s my brother’s …', 'لنقل إنها لأخي …']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Diyelim ki bu şarkıyı ilk o söyledi; peki ona bu melodiyi öğreten nineye kim teşekkür edecek?', 'Suppose he was the first to sing this song; then who will thank the grandmother who taught him the tune?', 'لنفترض أنه أول من غنى هذه الأغنية؛ فمن سيشكر الجدة التي علمته اللحن؟'], ['Kitabını kopyalayanlara kızmadı; nitekim bir röportajda “Yeter ki okusunlar” dedi.', 'He wasn’t angry with those who copied his book; and indeed he said in an interview: “As long as they read it.”', 'لم يغضب ممن نسخوا كتابه؛ وبالفعل قال في مقابلة: «المهم أن يقرؤوا».']] }
],
coreNote: ['Words for ownership and rights. Learn the verbs as whole phrases.', 'كلمات الملكية والحقوق. تعلّم الأفعال كعبارات كاملة.'],
core: [
  { h: ['Whose is it?', 'لمن هذا؟'], w: [['mülkiyet', [['mülkiyeti', 'its ownership', 'ملكيته']], [['mülkiyet hakkı', 'the right of ownership', 'حق الملكية']]], ['tapu', [['tapusu', 'its title deed', 'سند ملكيته']], [['evin tapusu', 'the deed of the house', 'سند ملكية البيت']]], ['orijinal', [['orijinali', 'the original', 'الأصل']], [['orijinal tablo', 'the original painting', 'اللوحة الأصلية']]], ['bir şeyde hakkı olmak', [['bunda hakkım var', 'I have a right to this', 'لي حق في هذا']], [['Bunda benim de hakkım var.', 'I have a right to this too.', 'لي أنا أيضًا حق في هذا.']]]] },
  { h: ['Finding and saving', 'العثور والإنقاذ'], w: [['gün ışığına çıkarmak', [['gün ışığına çıkardı', 'he brought it to light', 'أخرجه إلى النور']], [['gerçeği gün ışığına çıkarmak', 'to bring the truth to light', 'إظهار الحقيقة']]], ['peşine düşmek', [['peşine düştü', 'he went in pursuit of it', 'سعى وراءه']], [['kayıp tablonun peşine düşmek', 'to go after the lost painting', 'السعي وراء اللوحة المفقودة']]], ['restore edilmek', [['restore edildi', 'it was restored', 'رُمّم']], [['yeniden restore edilmek', 'to be restored again', 'أن يُرمَّم من جديد']]], ['işe girişmek', [['işe girişti', 'he set to work', 'شرع في العمل']], [['hemen işe girişmek', 'to set to work at once', 'الشروع في العمل فورًا']]]] },
  { h: ['Rules and exceptions', 'قواعد واستثناءات'], w: [['mecburi', [['mecburidir', 'it is compulsory', 'هو إلزامي']], [['mecburi iniş', 'emergency landing', 'هبوط اضطراري']]], ['hariç', [['pazar hariç', 'except Sunday', 'ما عدا الأحد']], [['pazartesi hariç her gün', 'every day except Monday', 'كل يوم ما عدا الاثنين']]], ['uğruna', [['aşk uğruna', 'for the sake of love', 'في سبيل الحب']], [['sanat uğruna', 'for the sake of art', 'في سبيل الفن']]], ['kanun çıkarmak', [['kanun çıkardı', 'it passed a law', 'سنّ قانونًا']], [['yeni bir kanun çıkarmak', 'to pass a new law', 'سن قانون جديد']]]] }
],
extra: [['demek ki', 'so, that means', 'إذن'], ['yeter ki', 'as long as, just', 'المهم أن'], ['diyelim ki', 'let’s suppose', 'لنفترض'], ['tut ki', 'suppose', 'هب أن'], ['kaldı ki', 'and besides', 'وفوق ذلك'], ['nitekim', 'and indeed', 'وبالفعل'], ['heykel', 'statue', 'تمثال'], ['sahip', 'owner', 'صاحب، مالك']],
guided: [
  ['match', [['demek ki', 'so, I conclude · إذن'], ['yeter ki', 'just this one thing · المهم أن'], ['diyelim ki', 'let’s suppose · لنفترض'], ['kaldı ki', 'one more argument · وفوق ذلك'], ['nitekim', 'and it came true · وبالفعل']], 'Match the phrase with its job.', 'صل العبارة بوظيفتها.'],
  ['mc', 'Herkes şemsiye taşıyor; ___ dışarıda yağmur var.', ['demek ki', 'yeter ki', 'kaldı ki'], 0, 'You read a sign.', 'تقرأ علامة.', { skill: 'think', hint: ['You are inside and look at people.', 'أنت في الداخل وتنظر إلى الناس.'], see: ['Telefonu kapalı; demek ki toplantıda.', 'His phone is off; so he must be in a meeting.', 'هاتفه مغلق؛ إذن هو في اجتماع.'], no: { 'yeter ki': ['That sets a condition.', 'هذه تضع شرطًا.'], 'kaldı ki': ['There is no argument before it.', 'لا حجة قبلها.'] } }],
  ['fill', 'Arabamı al, yeter ki dikkatli sür___. (siz)', 'ün', 'order, siz', 'sür-ün.', 'sür-ün.', { stem: 'sür', skill: 'one', hint: ['An order to siz.', 'أمر لـ siz.'] }],
  ['mc', '___ sana bir milyon verdiler. İlk ne alırsın?', ['Diyelim ki', 'Nitekim', 'Demek ki'], 0, 'Only a thought.', 'مجرد فكرة.', { skill: 'one', hint: ['Did they really give it?', 'هل أعطوك حقًا؟'], no: { 'Nitekim': ['Nothing has come true.', 'لم يتحقق شيء.'], 'Demek ki': ['Then you’d conclude it from a sign.', 'عندها تستنتجه من علامة.'] } }],
  ['order', 'Hangi saatte gelirse gelsin, yeter ki gelsin.', 'Whatever time he comes, as long as he comes.', 'في أي ساعة أتى، المهم أن يأتي.', { hint: ['The one condition closes the sentence.', 'الشرط الوحيد يختم الجملة.'] }],
  ['mc', 'Bu film için bilet almayalım; çok uzun, ___ yarın iş var.', ['kaldı ki', 'yeter ki', 'diyelim ki'], 0, 'One more argument.', 'حجة إضافية.', { skill: 'argue', hint: ['How many reasons are there?', 'كم سببًا هناك؟'], no: { 'yeter ki': ['After it: an order or a wish.', 'بعدها أمر أو تمنٍّ.'], 'diyelim ki': ['Work tomorrow is a fact.', 'العمل غدًا حقيقة.'] } }],
  ['fill', 'Hastalanacağı belliydi; nite___ ertesi gün yatağa düştü.', 'kim', 'and indeed', 'nitekim, one word.', '‏nitekim كلمة واحدة.', { skill: 'argue', hint: ['One word, no space.', 'كلمة واحدة دون مسافة.'] }],
  ['mc', 'Polite disagreement: …', ['Diyelim ki haklısınız; o zaman bunu nasıl açıklarsınız?', 'Yanılıyorsunuz!', 'Demek ki anlamıyorsunuz.'], 0, 'You accept it for a moment and ask.', 'تقبله للحظة ثم تسأل.', { pr: 'اعتراض مهذب: …', skill: 'one', hint: ['Take the other’s thought seriously first.', 'خذ فكرة الآخر بجدية أولًا.'], no: { 'Yanılıyorsunuz!': ['Clear, but the talk is over.', 'واضح، لكن الحديث ينتهي.'], 'Demek ki anlamıyorsunuz.': ['That insults him.', 'هذه تهينه.'] } }]
],
practice: [
  ['do', 'Conclude with demek ki', 'استنتج بـ demek ki', 'Kapı kilitli. Çıkmışlar.', 'Kapı kilitli; demek ki çıkmışlar.|Kapı kilitli, demek ki çıkmışlar.|Kapı kilitli. Demek ki çıkmışlar.', 'A sign, then demek ki.', 'علامة ثم demek ki.', { skill: 'think' }],
  ['do', 'Make it the only condition (sen)', 'اجعله الشرط الوحيد', 'Ne istersen yap. (mutlu ol-)', 'Ne istersen yap, yeter ki mutlu ol.|Ne istersen yap; yeter ki mutlu ol.|Ne istersen yap yeter ki mutlu ol.', 'yeter ki + order.', '‏yeter ki + أمر.', { skill: 'one' }],
  ['do', 'Suppose it, then ask what he’ll do (sen)', 'افترض ذلك ثم اسأله ماذا سيفعل', 'Tren gelmedi.', 'Diyelim ki tren gelmedi, ne yapacaksın?|Diyelim ki tren gelmedi; ne yapacaksın?|Diyelim ki tren gelmedi, ne yaparsın?|Tut ki tren gelmedi, ne yapacaksın?', 'diyelim ki + any tense.', '‏diyelim ki + أي زمن.', { skill: 'one' }],
  ['fill', 'Çocuklar gürültü yapsın, yeter ki üşüme___.', 'sinler', 'may they not …', 'üşüme-sin-ler.', 'üşüme-sin-ler.', { stem: 'üşüme', skill: 'one' }],
  ['fill', 'Ayak sesleri var; demek ___ biri geliyor.', 'ki', 'so', 'demek ki: two words.', '‏demek ki كلمتان.', { skill: 'think' }],
  ['tr', 'Suppose you’re right. (sen)', 'لنفترض أنك على حق.', 'Diyelim ki haklısın.|Diyelim ki sen haklısın.|Tut ki haklısın.', { skill: 'one' }],
  ['tr', 'The light is on; so they’re at home. (demek ki)', 'الضوء مضاء؛ إذن هم في البيت.', 'Işık yanıyor; demek ki evdeler.|Işık yanıyor, demek ki evdeler.|Işık yanıyor. Demek ki evdeler.|Işık açık; demek ki evdeler.|Işık açık, demek ki evdeler.', { skill: 'think' }],
  ['tr', 'I’ll do anything, just smile. (sen, gülmek)', 'سأفعل أي شيء، المهم أن تبتسم.', 'Her şeyi yaparım, yeter ki gül.|Her şeyi yaparım; yeter ki gül.|Ne olursa yaparım, yeter ki gül.', { skill: 'one' }],
  ['fix', 'Yeter ki geliyorsun, saat önemli değil.', 'Yeter ki gel, saat önemli değil.', 'yeter ki + order: gel.', '‏yeter ki + أمر: ‏gel.', { skill: 'one' }],
  ['fix', 'Nite kim dediğim oldu.', 'Nitekim dediğim oldu.', 'nitekim: one word.', '‏nitekim كلمة واحدة.', { skill: 'argue' }],
  ['build', 'restoran / boş / demek ki / yemek / iyi / değil', 'Restoran boş; demek ki yemekler iyi değil.|Restoran boş, demek ki yemekler iyi değil.|Restoran boş; demek ki yemek iyi değil.|Restoran boş, demek ki yemek iyi değil.', 'Draw a conclusion from an empty restaurant.', 'استنتج من مطعم فارغ.', { skill: 'think' }]
],
dictation: [['Telefonu kapalı; demek ki toplantıda.', 'His phone is off; so he must be in a meeting.', 'هاتفه مغلق؛ إذن هو في اجتماع.'], ['Diyelim ki kazandın, ne yapacaksın?', 'Suppose you’ve won, what will you do?', 'لنفترض أنك ربحت، ماذا ستفعل؟'], ['Yeter ki üşümesin.', 'As long as she isn’t cold.', 'المهم ألا تبرد.']],
readMore: [
  ['mc', 'Who are the “two owners” in the title for you after reading?', [['the law, and the man who cares', 'القانون، والرجل الذي يهتم'], ['two museums', 'متحفان'], ['two brothers', 'أخوان']], 0, 'One with a deed, one with the law, one by putting down his spade …', 'واحد بسند وواحد بالقانون وواحد بترك مجرفته …', { plain: true, pr: 'مَن هما «المالكان» في العنوان بعد القراءة؟', ask: ['The title', 'العنوان'] }],
  ['mc', 'Why does nobody ask Nazmi anything in court?', [['The writer wants us to notice it', 'يريد الكاتب أن ننتبه لذلك'], ['He speaks no Turkish', 'لا يتكلم التركية'], ['He is abroad', 'هو في الخارج']], 0, 'A quiet criticism.', 'نقد هادئ.', { plain: true, pr: 'لماذا لا يسأل أحد ناظمي في المحكمة؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Tell the story in five sentences: the find, the claim, the judgment, the ceremony, the hole. Use demek ki once.', 'أغلق النص. احكِ القصة في خمس جمل: الاكتشاف، الادعاء، الحكم، الاحتفال، الحفرة. استخدم demek ki مرة.'], model: 'Nazmi tarlasında iki bin yıllık bir heykel buldu. Şık bir adam eski bir tapu gösterip heykeli istedi. Mahkeme davayı reddetti ve heykel müzeye gitti. Törende Nazmi yalnızca ona iyi bakmalarını istedi. Çukuru hâlâ ekmiyor; demek ki heykeli unutmamış.' },
mission: { title: ['Whose is it?', 'لمن هذا؟'], task: ['Two people want the same thing: a seat, a recipe, a cat, an idea. Give both sides a voice, then decide. Aloud first, then in writing.', 'شخصان يريدان الشيء نفسه: مقعدًا أو وصفة أو قطة أو فكرة. أعطِ كل طرف صوتًا ثم احكم. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['The quarrel in one sentence', 'الخلاف في جملة'], ['Suppose the first is right: diyelim ki', 'افترض أن الأول محق: ‏diyelim ki'], ['A stronger argument: kaldı ki', 'حجة أقوى: ‏kaldı ki'], ['What really happened: nitekim', 'ما حدث فعلًا: ‏nitekim'], ['Your conclusion: demek ki', 'استنتاجك: ‏demek ki']],
  model: 'Apartmanımızda iki kişi aynı kediyi sahipleniyor. Üçüncü kat ona Paşa diyor, beşinci kat Boncuk. Diyelim ki kedi önce üçüncü kata geldi; bu, onu üçüncü katın kedisi yapar mı? Kaldı ki kedi sabahları beşincide kahvaltı ediyor, akşamları üçüncüde uyuyor. İki komşu bir ay konuşmadı. Ben kedinin de bir fikri vardır, demiştim; nitekim geçen hafta zemin kattaki Nezihe Hanım’ın kucağında dört yavru doğurdu. Demek ki kediler sahip değil, sakin bir köşe arıyor. Şimdi iki komşu aynı kapıyı çalıyor, yeter ki yavruları görsünler.' },
aloud: ['Demek ki evdeler.', 'Diyelim ki haklısın.', 'Yeter ki üşümesin.', 'Bunda benim de hakkım var.'],
auto: { min: 65, need: [['any', 2, 'diyelim ki|tut ki|kaldı ki|demek ki|yeter ki', 'two phrases with ki', 'عبارتان مع ki'], ['any', 1, 'nitekim|demek ki', 'nitekim or demek ki', '‏nitekim أو demek ki']] },
slips: [
  { who: 'ar', bad: 'Yeter ki sen gülüyorsun.', good: 'Yeter ki gül.', why: ['Like “al-muhimm an …” + a wish form, not a present.', 'مثل «المهم أن …» + صيغة طلب لا حاضر.'] },
  { who: 'en', bad: 'Demek ki yoruldum, eve gittim. (so I went)', good: 'Yoruldum, bu yüzden eve gittim.', why: ['demek ki = “that means”, not “so I did it”.', '‏demek ki = «هذا يعني»، لا «لذلك فعلت».'] },
  { who: 'all', bad: 'demekki, nite kim', good: 'demek ki, nitekim', why: ['The first in two words, the second in one.', 'الأولى كلمتان والثانية كلمة واحدة.'] },
  { who: 'all', bad: 'Harika bir ev, kaldı ki ucuz!', good: 'Harika bir ev, üstelik ucuz!', why: ['For good news use üstelik; kaldı ki belongs in an argument.', 'للأخبار السارة üstelik، أما kaldı ki فللحجاج.'] }
],
test: [
  ['mc', 'Arabası burada; ___ henüz gitmemiş.', ['demek ki', 'yeter ki', 'tut ki'], 0, 'A sign, then a conclusion.', 'علامة ثم استنتاج.', { skill: 'think' }],
  ['mc', 'Kim yaparsa yapsın, yeter ki iyi ___.', ['yapsın', 'yapıyor', 'yapacak'], 0, 'yeter ki + a wish.', '‏yeter ki + تمنٍّ.', { skill: 'one' }],
  ['mc', 'Uzmanlar fiyatların artacağını söylemişti; ___ dün ekmeğe zam geldi.', ['nitekim', 'yeter ki', 'diyelim ki'], 0, 'It came true.', 'تحقق ذلك.', { skill: 'argue' }],
  ['mc', 'Bu iddianın kanıtı yok; ___ tanık da ifadesini geri aldı.', ['kaldı ki', 'tut ki', 'yeter ki'], 0, 'One more argument.', 'حجة إضافية.', { skill: 'argue' }],
  ['fill', '___ ki yağmur yağdı; piknik nerede olacak?', 'Diyelim|Tut|Farz et', 'let’s suppose', 'Diyelim ki.', '‏Diyelim ki: لنفترض.', { skill: 'one' }],
  ['fill', 'Sana her şeyi alırım, yeter ki ağla___. (sen)', 'ma', 'don’t', 'ağla-ma.', 'ağla-ma.', { stem: 'ağla', skill: 'one' }],
  ['do', 'Conclude with demek ki', 'استنتج بـ demek ki', 'Bavulu yok. Dönecek.', 'Bavulu yok; demek ki dönecek.|Bavulu yok, demek ki dönecek.|Bavulu yok. Demek ki dönecek.', 'A sign, then demek ki.', 'علامة ثم demek ki.', { skill: 'think' }],
  ['tr', 'As long as he comes.', 'المهم أن يأتي.', 'Yeter ki gelsin.|Yeter ki o gelsin.', { skill: 'one' }],
  ['tr', 'Suppose you’ve won, what will you do? (sen)', 'لنفترض أنك ربحت، ماذا ستفعل؟', 'Diyelim ki kazandın, ne yapacaksın?|Diyelim ki kazandın; ne yapacaksın?|Tut ki kazandın, ne yapacaksın?|Diyelim ki kazandın, ne yaparsın?', { skill: 'one' }],
  ['fix', 'Demekki haklıymışsın.', 'Demek ki haklıymışsın.', 'demek ki: two words.', '‏demek ki كلمتان.', { skill: 'think' }]
],
recall: [['The light is on; so they’re at home.', 'الضوء مضاء؛ إذن هم في البيت.', 'Işık yanıyor; demek ki evdeler.'], ['Suppose you’re right. (sen)', 'لنفترض أنك على حق.', 'Diyelim ki haklısın.'], ['As long as she isn’t cold.', 'المهم ألا تبرد.', 'Yeter ki üşümesin.'], ['I’m tired; and besides I have an exam tomorrow.', 'أنا متعب؛ وفوق ذلك لدي امتحان غدًا.', 'Yorgunum; kaldı ki yarın sınavım var.'], ['I have a right to this too.', 'لي أنا أيضًا حق في هذا.', 'Bunda benim de hakkım var.'], ['every day except Monday', 'كل يوم ما عدا الاثنين', 'pazartesi hariç her gün'], ['to bring the truth to light', 'إظهار الحقيقة', 'gerçeği gün ışığına çıkarmak']],
skills: { think: ['conclusions', 'الاستنتاج'], one: ['condition and supposition', 'الشرط والافتراض'], argue: ['arguments', 'الحجج'] }
});
