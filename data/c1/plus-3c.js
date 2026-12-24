/* C1 · 3C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-3c', {
tag: 'c1-acaksa', min: 90, sittings: 3,
can: [['Set a condition on a plan', 'أن تضع شرطًا على خطة'], ['Warn and advise', 'أن تحذّر وتنصح'], ['Choose among five kinds of “if”', 'أن تختار بين خمسة أنواع من الشرط'], ['Tell a story with a twist', 'أن تحكي قصة بنهاية غير متوقعة']],
warm: [
  ['c1-diysa', ['fill', 'Bitirdiy___ gidelim. (sen)', 'sen', 'if, sen', 'bitirdi-y-se-n.', 'bitirdi-y-se-n.', { stem: 'bitirdiy' }]],
  ['c1-yorsa', ['mc', 'Ne ___ yanındayım.', ['olursa olsun', 'oluyor olsun', 'olmuş olur'], 0, 'no matter what', 'مهما حدث', { no: { 'oluyor olsun': ['First -(I/A)rsa.', 'أولًا ‎-(I/A)rsa.'], 'olmuş olur': ['That is another form.', 'هذه صيغة أخرى.'] } }]],
  ['c1-acakti', ['tr', 'I was going to call you but I forgot. (sen)', 'كنت سأتصل بك لكنني نسيت.', 'Seni arayacaktım ama unuttum.']]
],
intro: {
  title: 'Ağlayacaksan izlemeyelim', en: 'If you’re going to cry, let’s not watch it', ar: 'إن كنت ستبكي فلا داعي لمشاهدته',
  scene: ['Film night. Tomás has chosen a film about an old dog.', 'سهرة أفلام. اختار توماس فيلمًا عن كلب عجوز.'],
  lines: [
    ['Defne', 'Yine ağlayacaksan başka film seçelim.', 'If you’re going to cry again let’s choose another film.', 'إن كنت ستبكي ثانية فلنختر فيلمًا آخر.'],
    ['Tomás', 'Ağlamayacağım. Mısır yapacaksan bana da yap.', 'I won’t cry. If you’re making popcorn, make some for me too.', 'لن أبكي. إن كنت ستعدين الفشار فأعدّي لي أيضًا.'],
    ['Defne', 'Tamam. Ama konuşacaksan şimdi konuş.', 'All right. But if you’re going to talk, talk now.', 'حسنًا. لكن إن كنت ستتكلم فتكلم الآن.'],
    ['Tomás', 'Bir şey soracağım: Köpek ölecekse şimdi söyle.', 'I’ll just ask one thing: if the dog is going to die, tell me now.', 'سأسأل شيئًا واحدًا: إن كان الكلب سيموت فقولي الآن.'],
    ['Defne', 'Ölmeyecek.', 'It isn’t going to.', 'لن يموت.'],
    ['Tomás', '(ağlayarak) Ne kadar güzel bir haber!', '(crying) What wonderful news!', '(باكيًا) يا له من خبر جميل!']
  ],
  notice: [
    ['mc', '“Mısır yapacaksan …” Has Defne started making popcorn?', [['No, she may be planning to', 'لا، ربما تنوي ذلك'], ['Yes, it is ready', 'نعم، إنه جاهز'], ['She never does', 'لا تفعل ذلك أبدًا']], 0, '-(y)AcAksA: if that is the plan.', '‎-(y)AcAksA: إن كانت هذه الخطة.', { plain: true, pr: '\u200e“Mısır yapacaksan …”\u200e هل بدأت دفنه بإعداد الفشار؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Köpek ölecek mi?', ['Hayır', 'Evet', 'Kimse bilmiyor'], 0, '“Ölmeyecek.”', '«Ölmeyecek.» لن يموت.']
  ]
},
rules: [
  { h: ['If that is the plan: gideceksen', 'إن كانت هذه الخطة: ‏gideceksen'],
    p: [['Future + sA + person: gidecek → gidecekse → gideceksen. Geç kalacaksan haber ver. No: gelmeyeceksen.', 'المستقبل + sA + الشخص: ‏gidecek ← gidecekse ← gideceksen. ‏Geç kalacaksan haber ver.‎ والنفي: ‏gelmeyeceksen.']],
    parts: [[[['kal', 's', 'stay', 'يبقى'], ['acak', 't', 'will', 'سـ'], ['sa', 't', 'if', 'إن'], ['nız', 'e', 'you (pl.)', 'أنتم']], 'if you are going to stay', 'إن كنتم ستبقون']],
    check: [['mc', 'Bu gece ___ sana yatak hazırlayayım.', ['kalacaksan', 'kalsaydın', 'kaldıysan'], 0, 'If that is your plan.', 'إن كانت هذه خطتك.', { skill: 'plan', no: { 'kalsaydın': ['That says you did not stay.', 'هذه تعني أنك لم تبقَ.'], 'kaldıysan': ['That looks back.', 'هذه تنظر إلى الخلف.'] } }]] },
  { h: ['Plan or chance?', 'خطة أم احتمال؟'],
    p: [['Yağmur yağarsa çıkmayız: if it happens, on the day. Yağmur yağacaksa şimdiden plan yapalım: if that is what is coming, we act now.', '‏Yağmur yağarsa çıkmayız: إن حدث ذلك يومها. ‏Yağmur yağacaksa şimdiden plan yapalım: إن كان هذا ما سيحدث فلنتصرف الآن.']],
    pair: [['Geç kalırsam beni bekleme.', 'If I’m late, don’t wait for me. (maybe)', 'إن تأخرت فلا تنتظرني. (ربما)'], ['Geç kalacaksan şimdi söyle.', 'If you’re going to be late, say so now.', 'إن كنت ستتأخر فقل الآن.']],
    check: [['mc', 'Yarın taşınıyoruz. Bize yardım ___ sabah sekizde gel.', ['edeceksen', 'edersin', 'etseydin'], 0, 'Your intention, today.', 'نيتك اليوم.', { skill: 'plan', no: { 'edersin': ['The “if” is missing.', 'ينقص الشرط.'], 'etseydin': ['That is about yesterday.', 'هذه عن أمس.'] } }]] },
  { h: ['Advice and warning', 'نصيحة وتحذير'],
    p: [['Often an order follows: Söz tutmayacaksan söz verme. Pişman olacaksan hiç başlama. Between friends fine; to others add bence or isterseniz.', 'وغالبًا يتبعها أمر: ‏Söz tutmayacaksan söz verme.‎ ‏Pişman olacaksan hiç başlama.‎ مناسبة بين الأصدقاء، ومع غيرهم أضف bence أو isterseniz.']],
    check: [['mc', '___ almayalım, bozulur.', ['Yemeyeceksek', 'Yemediysek', 'Yemeseydik'], 0, 'If we aren’t going to eat it.', 'إن كنا لن نأكله.', { skill: 'advise', no: { 'Yemediysek': ['That looks back.', 'هذه تنظر إلى الخلف.'], 'Yemeseydik': ['That is unreal.', 'هذه غير حقيقية.'] } }]] },
  { h: ['Let it be so: olacaksa olsun', 'فليكن: ‏olacaksa olsun'],
    p: [['-(y)AcAksA + the same verb with -sIn: you accept it. Kaybolacaksa kaybolsun, if it’s going to be lost, let it be lost. And: Kim gelecekse gelsin, whoever is coming should come.', '‎-(y)AcAksA + الفعل نفسه مع ‎-sIn: تتقبل الأمر. ‏Kaybolacaksa kaybolsun إن كان سيضيع فليضع. وأيضًا: ‏Kim gelecekse gelsin من سيأتي فليأتِ.']],
    check: [['mc', '“Kızacaksa kızsın!” The speaker …', [['doesn’t care any more', 'لم يعد يهتم'], ['is angry', 'غاضب'], ['asks for forgiveness', 'يطلب العفو']], 0, 'Let him be angry then.', 'فليغضب إذن.', { plain: true, pr: '\u200e“Kızacaksa kızsın!”\u200e المتكلم …', skill: 'advise', no: { 'asks for forgiveness': ['No sorry here: let him be angry.', 'لا اعتذار هنا: فليغضب.'] } }]] },
  { h: ['Five kinds of “if”', 'خمسة أنواع من الشرط'],
    p: [['geliyorsan (now) · gelirsen (maybe) · geldiysen (done) · geleceksen (planned) · gelseydin (unreal). Look at the second half of the sentence: it often tells you which one.', '‏geliyorsan (الآن) · gelirsen (ربما) · geldiysen (تم) · geleceksen (خطة) · gelseydin (غير حقيقي). انظر إلى النصف الثاني من الجملة: غالبًا يدلك.']],
    check: [['mc', '___ sevinirdik.', ['Gelseydin', 'Geleceksen', 'Geldiysen'], 0, 'sevinirdik: unreal.', '‏sevinirdik: غير حقيقي.', { skill: 'five', no: { 'Geleceksen': ['Then: seviniriz.', 'عندها: ‏seviniriz.'], 'Geldiysen': ['Then: seviniriz.', 'عندها: ‏seviniriz.'] } }]] }
],
graded: [
  { h: ['1. If you’re going to …', '1. إن كنت ستـ…'], ex: [['Geç kalacaksan haber ver.', 'If you’re going to be late, let me know.', 'إن كنت ستتأخر فأخبرني.'], ['Gelmeyeceksen söyle.', 'If you aren’t going to come, say so.', 'إن كنت لن تأتي فقل.'], ['Çay içeceksek su koyayım.', 'If we’re going to have tea I’ll put the water on.', 'إن كنا سنشرب الشاي فسأضع الماء.']] },
  { h: ['2. Advice', '2. نصيحة'], ex: [['Söz tutmayacaksan söz verme.', 'If you’re not going to keep it, don’t make a promise.', 'إن كنت لن تفي بالوعد فلا تعد.'], ['Pişman olacaksan hiç başlama.', 'If you’re going to regret it don’t start at all.', 'إن كنت ستندم فلا تبدأ أصلًا.']] },
  { h: ['3. Let it be', '3. فليكن'], ex: [['Kaybolacaksa kaybolsun.', 'If it’s going to be lost, let it be lost.', 'إن كان سيضيع فليضع.'], ['Kim konuşacaksa hazırlansın.', 'Whoever is going to speak should get ready.', 'من سيتكلم فليستعد.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Markete gidecek misin?', 'Are you going to the shop?', 'هل ستذهب إلى المتجر؟'], ['— Gideceğim.', 'I am.', 'سأذهب.'], ['— Gideceksen ekmek al. Süt de alacaksan yağsız olsun.', 'If you are, get bread. And if you’re getting milk, make it skimmed.', 'إن كنت ستذهب فاشترِ خبزًا. وإن كنت ستشتري الحليب فليكن خالي الدسم.'], ['— Bu kadar isteyeceksen sen git!', 'If you’re going to want so much, you go!', 'إن كنت ستطلب كل هذا فاذهب أنت!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Bu işi yalnızca para için yapacaksanız yapmayın, çünkü para bittiğinde elinizde hiçbir şey kalmaz.', 'If you’re going to do this job only for the money, don’t; for when the money is gone nothing will be left in your hands.', 'إن كنتم ستقومون بهذا العمل من أجل المال فقط فلا تفعلوا، فعندما ينتهي المال لن يبقى في أيديكم شيء.'], ['Gerçeği eninde sonunda öğrenecekse, onu başkasından değil, benden duysun.', 'If she is going to learn the truth sooner or later, let her hear it from me and not from somebody else.', 'إن كانت ستعرف الحقيقة عاجلًا أم آجلًا فلتسمعها مني لا من غيري.']] }
],
coreNote: ['The expressions with göz, iş and baş are worth more than the single words.', 'التعابير مع göz و iş و baş أهم من الكلمات المفردة.'],
core: [
  { h: ['Hopes and too late', 'آمال وفوات الأوان'], w: [['iş işten geçmek', [['iş işten geçti', 'it’s too late', 'فات الأوان']], [['iş işten geçmeden', 'before it is too late', 'قبل فوات الأوان']]], ['gözünü yükseklere dikmek', [['gözünü yükseklere dikti', 'he set his sights high', 'طمح إلى الأعالي']], [['gençken gözünü yükseklere dikmek', 'to aim high when young', 'الطموح العالي في الشباب']]], ['ümidi kaybolmak', [['ümidim kayboldu', 'my hope vanished', 'تلاشى أملي']], [['bütün ümidi kaybolmak', 'to lose all hope', 'يتلاشى كل أمله']]], ['talih', [['talihsiz', 'unlucky', 'قليل الحظ']], [['kötü talih', 'bad luck', 'حظ سيئ']]]] },
  { h: ['Rest and pursuit', 'راحة وملاحقة'], w: [['başını dinlemek', [['başımı dinliyorum', 'I’m having some peace and quiet', 'أستريح من الضجيج']], [['köyde başını dinlemek', 'to have some peace in the village', 'الراحة في القرية']]], ['peşini bırakmamak', [['peşimi bırakmıyor', 'he won’t leave me alone', 'لا يتركني وشأني']], [['hırsızın peşini bırakmamak', 'to keep after the thief', 'ملاحقة اللص']]], ['ele geçmek', [['ele geçti', 'it was obtained, caught', 'وقع في اليد']], [['ele geçen fırsat', 'the chance one has got', 'الفرصة التي سنحت']]]] },
  { h: ['At a party', 'في حفل'], w: [['seçkin', [['seçkin konuklar', 'distinguished guests', 'ضيوف مميزون']], [['seçkin bir davet', 'a select party', 'دعوة راقية']]], ['sunmak', [['sundu', 'he presented', 'قدّم']], [['konuklara çay sunmak', 'to offer the guests tea', 'تقديم الشاي للضيوف']]], ['kılık değiştirmek', [['kılık değiştirdi', 'he disguised himself', 'تنكّر']], [['tanınmamak için kılık değiştirmek', 'to disguise oneself so as not to be recognised', 'التنكر كي لا يُعرف']]], ['çeyiz', [['çeyizi', 'her trousseau', 'جهازها']], [['çeyiz hazırlamak', 'to prepare a trousseau', 'إعداد جهاز العروس']]]] }
],
extra: [['haber vermek', 'to let know', 'يخبر'], ['şimdiden', 'already now, in advance', 'من الآن'], ['hiç başlama', 'don’t start at all', 'لا تبدأ أصلًا'], ['dilek', 'wish', 'أمنية'], ['davet', 'invitation, party', 'دعوة، حفل'], ['gölge', 'shadow', 'ظل'], ['cesaretini toplamak', 'to pluck up courage', 'يستجمع شجاعته'], ['eninde sonunda', 'sooner or later', 'عاجلًا أم آجلًا']],
guided: [
  ['match', [['gidiyorsan', 'if you are going now · إن كنت ذاهبًا الآن'], ['gidersen', 'if you go, maybe · إن ذهبت، ربما'], ['gittiysen', 'if you have been · إن كنت قد ذهبت'], ['gideceksen', 'if you plan to go · إن كنت ستذهب'], ['gitseydin', 'if you had gone (you didn’t) · لو ذهبت (لم تذهب)']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['fill', 'Bu gömleği giymeyecek___ bana ver. (sen)', 'sen', 'if, sen', 'giymeyecek-se-n.', 'giymeyecek-se-n.', { stem: 'giymeyecek', skill: 'plan', hint: ['The last vowel is e: se. Then sen.', 'آخر حركة e: ‏se. ثم sen.'] }],
  ['mc', 'Akşam yemeğe ___ önceden haber verin.', ['kalacaksanız', 'kaldıysanız', 'kalsaydınız'], 0, 'A plan; tell us in advance.', 'خطة؛ أخبرونا مسبقًا.', { skill: 'plan', hint: ['önceden: before it happens.', '‏önceden: قبل أن يحدث.'], see: ['Geç kalacaksan haber ver.', 'If you’re going to be late, let me know.', 'إن كنت ستتأخر فأخبرني.'], no: { 'kaldıysanız': ['That looks back.', 'هذه تنظر إلى الخلف.'], 'kalsaydınız': ['That is unreal.', 'هذه غير حقيقية.'] } }],
  ['order', 'Dinlemeyeceksen neden soruyorsun?', 'If you’re not going to listen why do you ask?', 'إن كنت لن تستمع فلماذا تسأل؟', { hint: ['The “if” first, then the question.', 'الشرط أولًا ثم السؤال.'] }],
  ['fill', 'Bu evde yaşayacak___ duvarları boyayalım. (biz)', 'sak', 'if, biz', 'yaşayacak-sa-k.', 'yaşayacak-sa-k.', { stem: 'yaşayacak', skill: 'plan', hint: ['boyayalım: biz.', '‏boyayalım تعني biz.'] }],
  ['mc', '“Olacaksa ___!”', ['olsun', 'oldu', 'olur mu'], 0, 'Let it be so.', 'فليكن.', { skill: 'advise', hint: ['You accept it.', 'تتقبل الأمر.'], no: { 'oldu': ['It hasn’t happened yet.', 'لم يحدث بعد.'], 'olur mu': ['That is a question.', 'هذا سؤال.'] } }],
  ['mc', 'Ödevini ___ şimdi oyun oynayabilirsin.', ['yaptıysan', 'yapacaksan', 'yapsaydın'], 0, 'It has to be done already.', 'يجب أن يكون قد تم.', { skill: 'five', hint: ['First the homework, then the game.', 'الواجب أولًا ثم اللعب.'], no: { 'yapacaksan': ['A plan is not enough here.', 'الخطة لا تكفي هنا.'], 'yapsaydın': ['Then: oynayabilirdin.', 'عندها: ‏oynayabilirdin.'] } }],
  ['fill', 'Kim gelecek___ listeye adını yazsın.', 'se', 'whoever', 'gelecek-se.', 'gelecek-se.', { stem: 'gelecek', skill: 'advise', hint: ['whoever is going to come', 'من سيأتي'] }]
],
practice: [
  ['do', 'Make it “if you are going to …” (sen)', 'اجعلها «إن كنت ستـ…»', 'Dışarı çıkacaksın. / Şemsiyeni al.', 'Dışarı çıkacaksan şemsiyeni al.', 'çıkacak-sa-n.', '‏çıkacak-sa-n.', { skill: 'plan' }],
  ['do', 'Say no', 'انفِ الشرط', 'Yiyeceksen al. (almak → almamak)', 'Yemeyeceksen alma.', 'yemeyecek-se-n.', '‏yemeyecek-se-n.', { skill: 'plan' }],
  ['do', 'Accept it: … -sIn', 'تقبّل الأمر', 'Belki kızacak. (o)', 'Kızacaksa kızsın.|Kızacaksa kızsın!', 'kızacaksa kızsın.', '‏kızacaksa kızsın.', { skill: 'advise' }],
  ['fill', 'Benimle gelmeyecek___ bunu baştan söyleyin. (siz)', 'seniz', 'if, siz', 'gelmeyecek-se-niz.', 'gelmeyecek-se-niz.', { stem: 'gelmeyecek', skill: 'plan' }],
  ['fill', 'Uçak gecikecek___ otelden geç çıkalım.', 'se', 'if', 'gecikecek-se.', 'gecikecek-se.', { stem: 'gecikecek', skill: 'plan' }],
  ['tr', 'If you’re going to be late, let me know. (sen)', 'إن كنت ستتأخر فأخبرني.', 'Geç kalacaksan haber ver.|Geç kalacaksan bana haber ver.|Gecikeceksen haber ver.', { skill: 'plan' }],
  ['tr', 'If you aren’t going to listen, don’t ask. (sen)', 'إن كنت لن تستمع فلا تسأل.', 'Dinlemeyeceksen sorma.', { skill: 'advise' }],
  ['tr', 'Whoever is going to speak should get ready.', 'من سيتكلم فليستعد.', 'Kim konuşacaksa hazırlansın.|Konuşacak olan hazırlansın.', { skill: 'advise' }],
  ['fix', 'Yarın gelmediysen şimdi söyle. (sen, plan)', 'Yarın gelmeyeceksen şimdi söyle.', 'A plan: gelmeyeceksen.', 'خطة: ‏gelmeyeceksen.', { skill: 'five' }],
  ['fix', 'Gelecekysen ara.', 'Geleceksen ara.', 'After k no y is needed.', 'بعد k لا حاجة إلى y.', { skill: 'plan' }],
  ['build', 'biz / bu yaz / Bodrum- / git- / bilet / şimdiden / al- (istek)', 'Bu yaz Bodrum’a gideceksek biletleri şimdiden alalım.|Bu yaz Bodrum’a gideceksek bileti şimdiden alalım.|Bu yaz Bodrum’a gideceksek şimdiden bilet alalım.|Biz bu yaz Bodrum’a gideceksek biletleri şimdiden alalım.', 'If that is the plan, suggest buying the tickets now.', 'إن كانت هذه الخطة فاقترح شراء التذاكر الآن.', { skill: 'plan' }]
],
dictation: [['Geç kalacaksan haber ver.', 'If you’re going to be late, let me know.', 'إن كنت ستتأخر فأخبرني.'], ['Kaybolacaksa kaybolsun.', 'If it’s going to be lost, let it be lost.', 'إن كان سيضيع فليضع.'], ['Çay içeceksek su koyayım.', 'If we’re going to have tea I’ll put the water on.', 'إن كنا سنشرب الشاي فسأضع الماء.']],
readMore: [
  ['mc', 'Why had the lady not given Nalan her card?', [['She knew the brooch and saw the lie', 'عرفت البروش وأدركت الكذبة'], ['She had none left', 'لم يبقَ لديها'], ['She was jealous', 'كانت تغار']], 0, 'Her mother had the same one, from the Tuesday market.', 'كان لأمها مثله من سوق الثلاثاء.', { plain: true, pr: 'لماذا لم تعطِ السيدة بطاقتها لنالان؟', ask: ['Put the pieces together', 'اربط القطع'] }],
  ['mc', 'What does the aunt’s warning mean for the story?', [['It names the mistake before it happens', 'تسمي الخطأ قبل حدوثه'], ['It is about the dress size', 'عن مقاس الفستان'], ['It has no meaning', 'لا معنى له']], 0, '“Kendin gibi gitmeyeceksen hiç gitme.”', '«Kendin gibi gitmeyeceksen hiç gitme.»', { plain: true, pr: 'ما دور تحذير زوجة العم في القصة؟', ask: ['The plan of the story', 'خطة القصة'] }]
],
summary: { task: ['Close the text. Retell Nalan’s story in six sentences, with one -(y)AcAksA and the twist at the end.', 'أغلق النص. أعد رواية قصة نالان في ست جمل مع ‎-(y)AcAksA واحدة والمفاجأة في النهاية.'], model: 'Nalan bir davete kiralık elbiseyle gitti. Yengesi ona “Kendin gibi gitmeyeceksen hiç gitme” demişti. Nalan, ninesinden kalan broşu Paris’ten aldığını söyledi ve o gece broşu kaybetti. Ninesi güldü, çünkü broş pazardan iki liraya alınmıştı. Bir yıl sonra Nalan iş görüşmesinde aynı hanımla karşılaştı; broş onun yakasındaydı. Hanım “Yalan söylemeyecekseniz oturun” dedi, Nalan da oturdu.' },
mission: { title: ['Before you begin', 'قبل أن تبدأ'], task: ['A younger friend wants to do what you have done: learn Turkish, move abroad, start a job. Give advice with five “ifs”. Aloud first, then in writing.', 'صديق أصغر يريد أن يفعل ما فعلته: تعلم التركية أو الانتقال إلى الخارج أو بدء عمل. انصحه بخمسة شروط. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['If you are going to do it: -(y)AcAksAn', 'إن كنت ستفعل: ‎-(y)AcAksAn'], ['If you are afraid now: -Iyorsan', 'إن كنت خائفًا الآن: ‎-Iyorsan'], ['If something goes wrong: -(I/A)rsa', 'إن حدث خطأ: ‎-(I/A)rsa'], ['If you have decided: -DIysAn', 'إن كنت قد قررت: ‎-DIysAn'], ['Something you would do differently: -sAydIm', 'شيء كنت ستفعله بشكل مختلف: ‎-sAydIm']],
  model: 'Sevgili Nur, buraya geleceksen önce bavulunu yarıya indir; boş yer lazım olacak. Korkuyorsan bu iyi, ben de korkuyordum. İlk ay kimseyi anlamazsan üzülme, bakkal seni anlar. Her şeye “iyiyim” diyeceksen günlük tut, gerçeği oraya yaz. Ev arkadaşın çok konuşuyorsa şanslısın, bedava öğretmen! Kararını verdiysen kimseye tekrar tekrar sorma. Ben bir yıl daha bekleseydim o trene hiç binmezdim. Ağlayacaksan da vapurda ağla: Rüzgâr var, kimse anlamaz, üstelik martılar simidini paylaşır.' },
aloud: ['Geç kalacaksan haber ver.', 'Gelmeyeceksen söyle.', 'Olacaksa olsun!', 'İş işten geçti.'],
auto: { min: 65, need: [['end', 2, 'acaksan|eceksen|acaksa|ecekse|acaksak|eceksek|acaksanız|ecekseniz|acaklarsa|eceklerse|acaksam|eceksem', '-(y)AcAksA twice', '‎-(y)AcAksA مرتين'], ['end', 1, 'yorsan|yorsa|yorsanız|dıysan|diysen|duysan|düysen|tıysan|tiysen', '-IyorsA or -DIysA', '‎-IyorsA أو ‎-DIysA']] },
slips: [
  { who: 'ar', bad: 'Eğer sen gelecek, haber ver.', good: 'Geleceksen haber ver.', why: ['eğer alone is not enough; -sA must be on the verb.', '‏eğer وحدها لا تكفي، بل يجب أن تكون ‎-sA على الفعل.'] },
  { who: 'en', bad: 'Geç kalırsan şimdi söyle. (you know it already)', good: 'Geç kalacaksan şimdi söyle.', why: ['English “if you’re late” covers both; a plan needs -(y)AcAksA.', 'الخطة تحتاج ‎-(y)AcAksA والاحتمال ‎-(I/A)rsA.'] },
  { who: 'all', bad: 'gidecekseniz mi', good: 'gidecekseniz', why: ['An “if” is no question: no mI.', 'الشرط ليس سؤالًا: لا mI.'] },
  { who: 'all', bad: 'gidecekysen', good: 'gideceksen', why: ['y only after a vowel (gittiysen).', '‏y بعد الحركة فقط (gittiysen).'] }
],
test: [
  ['mc', 'Bu kitabı ___ kütüphaneye geri ver.', ['okumayacaksan', 'okusaydın', 'okuyarak'], 0, 'If that is not your plan.', 'إن كنت لا تنوي ذلك.', { skill: 'plan' }],
  ['mc', 'Dün ___ konserde yan yana otururduk.', ['gelseydin', 'geleceksen', 'geliyorsan'], 0, 'Yesterday, and unreal.', 'أمس وغير حقيقي.', { skill: 'five' }],
  ['mc', 'Bak, şu an ___ sesini kısayım.', ['çalışıyorsan', 'çalıştıysan', 'çalışsaydın'], 0, 'Right now.', 'الآن.', { skill: 'five' }],
  ['mc', '“Gidecekse gitsin.” The speaker …', [['accepts that he is leaving', 'يتقبل رحيله'], ['begs him to stay', 'يتوسل إليه أن يبقى'], ['is leaving too', 'يرحل أيضًا']], 0, 'Let him go then.', 'فليذهب إذن.', { plain: true, pr: '\u200e“Gidecekse gitsin.”\u200e المتكلم …', skill: 'advise' }],
  ['fill', 'Kavga edecek___ bu oyunu oynamayalım. (biz)', 'sek', 'if, biz', 'edecek-se-k.', 'edecek-se-k.', { stem: 'edecek', skill: 'plan' }],
  ['fill', 'Onlar kalacaklar___ iki yatak daha lazım.', 'sa', 'if', 'kalacaklar-sa.', 'kalacaklar-sa.', { stem: 'kalacaklar', skill: 'plan' }],
  ['do', 'Make it “if you are going to …” (siz)', 'اجعلها «إن كنتم ستـ…»', 'Evi satacaksınız. / Bize haber verin.', 'Evi satacaksanız bize haber verin.', 'satacak-sa-nız.', '‏satacak-sa-nız.', { skill: 'plan' }],
  ['tr', 'If you’re not going to keep it, don’t make a promise. (sen)', 'إن كنت لن تفي بالوعد فلا تعد.', 'Söz tutmayacaksan söz verme.|Sözünü tutmayacaksan söz verme.|Tutmayacaksan söz verme.', { skill: 'advise' }],
  ['tr', 'If you have finished, let’s go. (sen)', 'إن كنت قد انتهيت فلنذهب.', 'Bitirdiysen gidelim.|Eğer bitirdiysen gidelim.|İşin bittiyse gidelim.', { skill: 'five' }],
  ['fix', 'Yarın sabah erken kalktıysan bu gece erken yat. (plan)', 'Yarın sabah erken kalkacaksan bu gece erken yat.', 'A plan: kalkacaksan.', 'خطة: ‏kalkacaksan.', { skill: 'five' }]
],
recall: [['If you’re going to be late, let me know. (sen)', 'إن كنت ستتأخر فأخبرني.', 'Geç kalacaksan haber ver.'], ['If you aren’t going to come, say so. (sen)', 'إن كنت لن تأتي فقل.', 'Gelmeyeceksen söyle.'], ['If it’s going to be lost, let it be lost.', 'إن كان سيضيع فليضع.', 'Kaybolacaksa kaybolsun.'], ['Whoever is going to speak should get ready.', 'من سيتكلم فليستعد.', 'Kim konuşacaksa hazırlansın.'], ['It’s too late now.', 'فات الأوان.', 'İş işten geçti.'], ['before it is too late', 'قبل فوات الأوان', 'iş işten geçmeden'], ['to have some peace in the village', 'الراحة في القرية', 'köyde başını dinlemek']],
skills: { plan: ['if that is the plan', 'إن كانت هذه الخطة'], advise: ['advice; let it be', 'نصيحة؛ فليكن'], five: ['choosing the right “if”', 'اختيار الشرط الصحيح'] }
});
