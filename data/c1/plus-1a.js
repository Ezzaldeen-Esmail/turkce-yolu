/* C1 · 1A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-1a', {
tag: 'c1-ardi', min: 100, sittings: 3,
can: [['Tell about habits that are over', 'أن تحكي عن عادات انتهت'], ['Keep a habit apart from a scene', 'أن تفرّق بين العادة والمشهد'], ['Say “I nearly …”', 'أن تقول «كدت …»'], ['Compare then and now', 'أن تقارن بين الماضي والحاضر']],
warm: [
  ['a2-ar', ['fill', 'Dedem her sabah gazete oku___.', 'r', 'habit, now', 'oku-r.', 'oku-r.', { stem: 'oku' }]],
  ['b1-iyordu', ['fill', 'Sen aradığında uyu___. (ben)', 'yordum', 'was …-ing', 'uyu-yor-du-m.', 'uyu-yor-du-m.', { stem: 'uyu' }]],
  ['b2-ustelik', ['mc', 'Dedem saati bilir, ___ tamir eder.', ['hatta', 'oysaki', 'neyse ki'], 0, 'A step higher.', 'درجة أعلى.', { no: { 'oysaki': ['No wrong belief here.', 'لا ظن خاطئًا هنا.'], 'neyse ki': ['That is “luckily”.', 'هذه «لحسن الحظ».'] } }]]
],
intro: {
  title: 'Eskiden telefon duvarda dururdu', en: 'The telephone used to hang on the wall', ar: 'كان الهاتف قديمًا على الجدار',
  scene: ['Yusuf’s phone has died. His neighbour Remzi (74) is not very sorry for him.', 'نفدت بطارية هاتف يوسف. وجاره رمزي (74 عامًا) لا يشفق عليه كثيرًا.'],
  lines: [
    ['Remzi', 'Eskiden telefon duvarda dururdu. Biz de bir yere gidince ondan kurtulurduk.', 'The phone used to hang on the wall. When we went somewhere we were rid of it.', 'كان الهاتف قديمًا على الجدار. وكنا نتخلص منه حين نذهب إلى مكان ما.'],
    ['Yusuf', 'Peki nasıl buluşurdunuz?', 'Then how did you use to meet?', 'وكيف كنتم تلتقون؟'],
    ['Remzi', '“Beşte, saatin altında” derdik ve beşte orada olurduk. Kimse “Neredesin?” diye sormazdı.', 'We would say “at five, under the clock”, and at five we’d be there. Nobody would ask “Where are you?”', 'كنا نقول «في الخامسة تحت الساعة» ونكون هناك في الخامسة. ولم يكن أحد يسأل «أين أنت؟»'],
    ['Yusuf', 'Hiç geç kalan olmaz mıydı?', 'Was there never anybody late?', 'ألم يكن أحد يتأخر أبدًا؟'],
    ['Remzi', 'Olurdu! Karımı ilk gördüğüm gün saatin altında iki saat bekliyordum. Az kalsın gidiyordum!', 'There was! The day I first saw my wife I had been waiting under the clock for two hours. I nearly left!', 'بلى! في اليوم الذي رأيت فيه زوجتي أول مرة كنت أنتظر تحت الساعة منذ ساعتين. كدت أذهب!'],
    ['Yusuf', 'Gitseydiniz ne olurdu?', 'What would have happened if you had left?', 'وماذا كان سيحدث لو ذهبتم؟'],
    ['Remzi', 'Şimdi sana çay yapan kimse olmazdı.', 'There would be nobody making you tea now.', 'لما كان هناك الآن من يُعدّ لك الشاي.']
  ],
  notice: [
    ['mc', '“Beşte derdik” / “iki saat bekliyordum”. Which one happened again and again?', [['derdik', 'derdik'], ['bekliyordum', 'bekliyordum'], ['neither', 'لا هذه ولا تلك']], 0, 'derdik: a habit. bekliyordum: one afternoon.', '‏derdik: عادة. ‏bekliyordum: عصر واحد.', { plain: true, pr: '\u200e“Beşte derdik” / “iki saat bekliyordum”.\u200e أيهما تكرر مرارًا؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Remzi Bey o gün gitti mi?', ['Hayır, bekledi', 'Evet, hemen gitti', 'Oraya hiç gelmedi'], 0, '“Az kalsın gidiyordum”: he nearly did.', '«Az kalsın gidiyordum»: كاد يذهب.']
  ]
},
rules: [
  { h: ['Habit + past: yap-ar-dı', 'عادة + ماضٍ: ‏yap-ar-dı'],
    p: [['Take the -(I/A)r form you know and add -DI: gider → giderdi, okur → okurdu. Then the person: giderdim, giderdin. A habit that is over: Çocukken her yaz köye giderdik.', 'خذ صيغة ‎-(I/A)r المعروفة وأضف ‎-DI: ‏gider ← giderdi، ‏okur ← okurdu. ثم الشخص: ‏giderdim, giderdin. عادة انتهت: ‏Çocukken her yaz köye giderdik.']],
    parts: [[[['gid', 's', 'go', 'يذهب'], ['er', 't', 'habit', 'عادة'], ['di', 't', 'past', 'ماضٍ'], ['k', 'e', 'we', 'نحن']], 'we used to go', 'كنا نذهب']],
    check: [['mc', 'Ninem bize her kış çorap ___.', ['örerdi', 'ördürür', 'örerdı'], 0, 'ör-er-di: she used to knit.', '‏ör-er-di: كانت تحيك.', { skill: 'form', no: { 'ördürür': ['That is “has … knitted”, now.', 'هذه «تجعل أحدًا يحيك» الآن.'], 'örerdı': ['The last vowel is e, so -di.', 'آخر حركة e فاللاحقة ‎-di.'] } }]] },
  { h: ['No and question', 'النفي والسؤال'],
    p: [['yapmaz → yapmazdı: Televizyon izlemezdik. For the question mI stands apart and carries the rest: Mektup yazar mıydınız?', '‏yapmaz ← yapmazdı: ‏Televizyon izlemezdik.‎ وفي السؤال تنفصل mI وتحمل البقية: ‏Mektup yazar mıydınız?']],
    check: [['mc', 'Çocukken süt içer ___?', ['miydin', 'mıydın', 'midin'], 0, 'içer: e → mi; with y.', '‏içer: حركة e ← ‏mi مع y.', { skill: 'form', no: { 'mıydın': ['The last vowel is e.', 'آخر حركة هي e.'], 'midin': ['A y is missing: mi-y-di-n.', 'ينقص y: ‏mi-y-di-n.'] } }]] },
  { h: ['Habit or scene?', 'عادة أم مشهد؟'],
    p: [['her gün, eskiden, yazları … → -(I/A)rdI. o anda, sen aradığında … → -Iyordu. Her sabah koşardı. Onu gördüğümde koşuyordu.', 'مع ‏her gün, eskiden, yazları …‎ استخدم ‎-(I/A)rdI، ومع ‏o anda, sen aradığında …‎ استخدم ‎-Iyordu: ‏Her sabah koşardı.‎ ‏Onu gördüğümde koşuyordu.']],
    pair: [['Akşamları kitap okurdu.', 'In the evenings he would read.', 'كان يقرأ في الأمسيات.'], ['İçeri girdiğimde kitap okuyordu.', 'When I came in he was reading.', 'عندما دخلت كان يقرأ.']],
    check: [['mc', 'Kapı çaldığında yemek ___.', ['yiyorduk', 'yerdik', 'yeriz'], 0, 'One moment: we were eating.', 'لحظة واحدة.', { skill: 'choose', no: { 'yerdik': ['That is a habit; here the door rang once.', 'هذه عادة، وهنا رن الجرس مرة.'], 'yeriz': ['The past is missing.', 'ينقص الماضي.'] } }]] },
  { h: ['Az kalsın düşüyordum! I nearly fell', '‏Az kalsın düşüyordum! كدت أسقط'],
    p: [['az kalsın or neredeyse + -Iyordu: it was close, but it did not happen.', '‏az kalsın أو neredeyse + ‎-Iyordu: كان الأمر وشيكًا لكنه لم يحدث.']],
    check: [['mc', '“Az kalsın trene geç kalıyordum.” Did he catch it?', [['Yes, just in time', 'نعم، في آخر لحظة'], ['No', 'لا'], ['We can’t know', 'لا يمكن أن نعرف']], 0, 'Nearly late means: not late.', 'كاد يتأخر، أي لم يتأخر.', { plain: true, pr: '\u200e“Az kalsın trene geç kalıyordum.”\u200e هل لحق به؟', skill: 'choose', no: { 'No': ['nearly late = not late.', 'كاد يتأخر = لم يتأخر.'] } }]] },
  { h: ['Bilseydim gelirdim: would have', '‏Bilseydim gelirdim: لفعلت'],
    p: [['You know it from B1: after an unreal -sAydI the result takes the same form. And in a story with two habits the first may lose its ending: Gelir, otururdu.', 'تعرفها من B1: بعد ‎-sAydI غير الحقيقية تأخذ النتيجة الصيغة نفسها. وفي الحكاية مع عادتين قد تسقط لاحقة الأولى: ‏Gelir, otururdu.']],
    check: [['mc', '“Akşamları gelir, sobanın yanına otururdu.” gelir here means …', [['he used to come', 'كان يأتي'], ['he comes nowadays', 'يأتي هذه الأيام'], ['he will come', 'سيأتي']], 0, 'The last verb gives the time for both.', 'الفعل الأخير يعطي الزمن للاثنين.', { plain: true, pr: '\u200e“Akşamları gelir, sobanın yanına otururdu.”\u200e هنا gelir تعني …', skill: 'choose', no: { 'he comes nowadays': ['Look at the end of the sentence: otururdu.', 'انظر إلى آخر الجملة: ‏otururdu.'] } }]] }
],
graded: [
  { h: ['1. Habits', '1. عادات'], ex: [['Her sabah erken kalkardım.', 'I used to get up early every morning.', 'كنت أستيقظ مبكرًا كل صباح.'], ['Dedem çok konuşmazdı.', 'My grandfather didn’t use to talk much.', 'لم يكن جدي يتكلم كثيرًا.'], ['Yazları nerede kalırdınız?', 'Where did you use to stay in the summers?', 'أين كنتم تقيمون في الصيف؟']] },
  { h: ['2. A scene', '2. مشهد'], ex: [['Ben girdiğimde herkes gülüyordu.', 'When I came in everyone was laughing.', 'كان الجميع يضحكون عندما دخلت.'], ['Yağmur yağıyordu, sokak boştu.', 'It was raining, the street was empty.', 'كانت تمطر والشارع خاليًا.']] },
  { h: ['3. Nearly', '3. كاد'], ex: [['Az kalsın uçağı kaçırıyordum!', 'I nearly missed the plane!', 'كدت أفوّت الطائرة!'], ['Neredeyse ağlıyordu.', 'She was nearly crying.', 'كادت تبكي.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Çocukken ne oynardınız?', 'What did you use to play as children?', 'ماذا كنتم تلعبون في الطفولة؟'], ['— Sokakta top oynardık.', 'We used to play ball in the street.', 'كنا نلعب بالكرة في الشارع.'], ['— Arabalar geçmez miydi?', 'Didn’t cars use to pass?', 'ألم تكن السيارات تمر؟'], ['— Günde bir tane geçerdi, ona da el sallardık!', 'One a day would pass, and we’d wave to it!', 'كانت تمر واحدة في اليوم، وكنا نلوّح لها!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Babam eve geldiğinde hepimiz susar, onun gününü anlatmasını beklerdik.', 'When my father came home we would all fall silent and wait for him to tell us about his day.', 'عندما كان أبي يعود إلى البيت كنا نصمت جميعًا وننتظر أن يحكي عن يومه.'], ['Bir akşam yine bekliyorduk; ne var ki o gün hiçbir şey anlatmadı.', 'One evening we were waiting again; but that day he told us nothing.', 'ذات مساء كنا ننتظر كعادتنا، غير أنه لم يحكِ شيئًا ذلك اليوم.']] }
],
later: ['In stories you will also meet verbs with two endings of the past, such as gitmişti (he had gone). They come in 1C.', 'ستقابل في القصص أفعالًا بلاحقتي ماضٍ مثل ‏gitmişti (كان قد ذهب). تأتي في 1C.', [['git', 's', 'go', 'يذهب'], ['miş', 't', 'done', 'تم'], ['ti', 't', 'past', 'ماضٍ']]],
coreNote: ['The clocks are nice to know; the verbs are necessary.', 'أسماء الساعات لطيفة، أما الأفعال فضرورية.'],
core: [
  { h: ['Clocks and time', 'الساعات والوقت'], w: [['güneş saati', [['güneş saatleri', 'sundials', 'ساعات شمسية']], [['eski bir güneş saati', 'an old sundial', 'ساعة شمسية قديمة']]], ['kum saati', [['kum saatini çevirdi', 'he turned the hourglass', 'قلب الساعة الرملية']], [['kum saatini çevirmek', 'to turn the hourglass', 'قلب الساعة الرملية']]], ['hasat', [['hasatta', 'at harvest', 'وقت الحصاد']], [['hasat zamanı', 'harvest time', 'موسم الحصاد']]], ['uygarlık', [['uygarlıklar', 'civilisations', 'حضارات']], [['eski uygarlıklar', 'ancient civilisations', 'الحضارات القديمة']]]] },
  { h: ['Useful in every text', 'مفيدة في كل نص'], w: [['yaygınlaşmak', [['yaygınlaştı', 'it became widespread', 'انتشر']], [['hızla yaygınlaşmak', 'to spread quickly', 'ينتشر بسرعة']]], ['istifade etmek', [['istifade ederdi', 'he used to make use of it', 'كان يستفيد منه']], [['güneşten istifade etmek', 'to make use of the sun', 'الاستفادة من الشمس']]], ['temel almak', [['ayı temel alır', 'it is based on the moon', 'يعتمد على القمر']], [['bir takvimi temel almak', 'to take a calendar as a basis', 'اعتماد تقويم أساسًا']]], ['olanaklı kılmak', [['olanaklı kıldı', 'it made it possible', 'جعله ممكنًا']], [['değişimi olanaklı kılmak', 'to make change possible', 'جعل التغيير ممكنًا']]], ['ilişkilendirmek', [['ilişkilendirdi', 'he related them', 'ربط بينهما']], [['iki olayı ilişkilendirmek', 'to relate two events', 'الربط بين حدثين']]]] },
  { h: ['Things', 'أشياء'], w: [['pusula', [['pusulası', 'his compass', 'بوصلته']], [['pusulaya bakmak', 'to look at the compass', 'النظر إلى البوصلة']]], ['çanak', [['çanaktan', 'from the bowl', 'من الوعاء']], [['delikli bir çanak', 'a bowl with a hole', 'وعاء مثقوب']]], ['düzenek', [['düzeneği', 'its mechanism', 'آليته']], [['basit bir düzenek', 'a simple device', 'آلية بسيطة']]]] }
],
extra: [['eskiden', 'in the past', 'قديمًا'], ['az kalsın', 'nearly', 'كاد'], ['neredeyse', 'almost', 'تقريبًا، كاد'], ['o zamanlar', 'in those days', 'في تلك الأيام'], ['yazları', 'in the summers', 'في فصول الصيف'], ['akşamları', 'in the evenings', 'في الأمسيات'], ['ayarlamak', 'to set, adjust', 'يضبط'], ['ezan', 'call to prayer', 'أذان']],
guided: [
  ['match', [['giderdik', 'we used to go · كنا نذهب'], ['gidiyorduk', 'we were going · كنا ذاهبين'], ['gitmezdik', 'we didn’t use to go · لم نكن نذهب'], ['gider miydik?', 'did we use to go? · هل كنا نذهب؟'], ['az kalsın gidiyorduk', 'we nearly went · كدنا نذهب']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['fill', 'Eskiden bu evde kalabalık bir aile yaşar___.', 'dı', 'past', 'yaşar-dı.', 'yaşar-dı.', { stem: 'yaşar', skill: 'form', hint: ['The last vowel is a.', 'آخر حركة هي a.'] }],
  ['mc', 'O günlerde her akşam radyo ___.', ['dinlerdik', 'dinliyoruz', 'dinleyeceğiz'], 0, 'A habit that is over.', 'عادة انتهت.', { skill: 'choose', hint: ['her akşam: again and again.', '‏her akşam: مرارًا.'], see: ['Her sabah erken kalkardım.', 'I used to get up early every morning.', 'كنت أستيقظ مبكرًا كل صباح.'], no: { 'dinliyoruz': ['That is now.', 'هذه الآن.'], 'dinleyeceğiz': ['That is the future.', 'هذه المستقبل.'] } }],
  ['fill', 'Biz çocukken televizyonumuz yoktu, film izle___.', 'mezdik', 'didn’t use to, biz', 'izle-mez-di-k.', 'izle-mez-di-k.', { stem: 'izle', skill: 'form', hint: ['No → -mAz, then the past, then biz.', 'نفي ‎-mAz ثم الماضي ثم biz.'] }],
  ['mc', 'Seni gördüğümde otobüs ___.', ['bekliyordun', 'beklerdin', 'beklersin'], 0, 'One moment.', 'لحظة واحدة.', { skill: 'choose', hint: ['“When I saw you”: one time.', '«عندما رأيتك»: مرة واحدة.'], no: { 'beklerdin': ['That is a habit.', 'هذه عادة.'], 'beklersin': ['The past is missing.', 'ينقص الماضي.'] } }],
  ['order', 'Az kalsın yanlış otobüse biniyordum.', 'I nearly got on the wrong bus.', 'كدت أركب الحافلة الخطأ.', { hint: ['az kalsın opens the sentence.', '‏az kalsın تفتتح الجملة.'] }],
  ['fill', 'Köyde ata biner ___?', 'miydiniz', 'question, siz', 'mi-y-di-niz.', '‏mi-y-di-niz.', { skill: 'form', hint: ['mi + y + di + niz, apart from the verb.', '‏mi + y + di + niz منفصلة عن الفعل.'] }],
  ['mc', 'Haber verseydin seni havaalanından ___.', ['alırdım', 'alıyorum', 'aldım'], 0, 'Unreal: would have.', 'غير حقيقي: لفعلت.', { skill: 'choose', hint: ['He didn’t tell me, so I didn’t come.', 'لم يخبرني فلم آتِ.'], no: { 'alıyorum': ['That is now.', 'هذه الآن.'], 'aldım': ['That really happened.', 'هذه حدثت فعلًا.'] } }]
],
practice: [
  ['do', 'Make it a past habit', 'اجعلها عادة ماضية', 'Annem her pazar kek yapar.', 'Annem her pazar kek yapardı.', 'yapar-dı.', '‏yapar-dı.', { skill: 'form' }],
  ['do', 'Say no', 'انفِ الجملة', 'Dedem telefon kullanırdı.', 'Dedem telefon kullanmazdı.', 'kullan-maz-dı.', '‏kullan-maz-dı.', { skill: 'form' }],
  ['do', 'Ask (siz)', 'اسأل (siz)', 'Eskiden sinemaya giderdik.', 'Eskiden sinemaya gider miydiniz?|Siz eskiden sinemaya gider miydiniz?', 'gider mi-y-di-niz?', '‏gider mi-y-di-niz?', { skill: 'form' }],
  ['do', 'Say that it nearly happened', 'قل إنه كاد يحدث', 'Düştüm.', 'Az kalsın düşüyordum.|Az kalsın düşüyordum!|Neredeyse düşüyordum.|Neredeyse düşüyordum!', 'az kalsın + -Iyordu.', '‏az kalsın + ‎-Iyordu.', { skill: 'choose' }],
  ['fill', 'Büyükannem saatini her gece kur___.', 'ardı', 'habit, past (kurar)', 'kur-ar-dı.', 'kur-ar-dı.', { stem: 'kur', skill: 'form' }],
  ['tr', 'In those days nobody locked the door.', 'في تلك الأيام لم يكن أحد يقفل الباب.', 'O zamanlar kimse kapıyı kilitlemezdi.|O zamanlar kimse kapısını kilitlemezdi.|O günlerde kimse kapıyı kilitlemezdi.', { skill: 'form' }],
  ['tr', 'When I came in everyone was sleeping.', 'عندما دخلت كان الجميع نائمين.', 'Girdiğimde herkes uyuyordu.|İçeri girdiğimde herkes uyuyordu.|Ben girdiğimde herkes uyuyordu.', { skill: 'choose' }],
  ['tr', 'I nearly missed the bus.', 'كدت أفوّت الحافلة.', 'Az kalsın otobüsü kaçırıyordum.|Neredeyse otobüsü kaçırıyordum.', { skill: 'choose' }],
  ['fix', 'Çocukken çok süt içiyerdim.', 'Çocukken çok süt içerdim.|Çocukken çok süt içiyordum.', 'One form at a time: iç-er-di-m.', 'صيغة واحدة: ‏iç-er-di-m.', { skill: 'form' }],
  ['fix', 'Telefon çaldığında duş alırdım. (one time)', 'Telefon çaldığında duş alıyordum.', 'One moment in progress.', 'لحظة مستمرة.', { skill: 'choose' }],
  ['build', 'babaannem / kış geceleri / biz- / masal / anlat-', 'Babaannem kış geceleri bize masal anlatırdı.|Babaannem bize kış geceleri masal anlatırdı.|Kış geceleri babaannem bize masal anlatırdı.', 'A habit of your grandmother’s.', 'عادة من عادات جدتك.', { skill: 'form' }]
],
dictation: [['Her sabah erken kalkardım.', 'I used to get up early every morning.', 'كنت أستيقظ مبكرًا كل صباح.'], ['Az kalsın uçağı kaçırıyordum!', 'I nearly missed the plane!', 'كدت أفوّت الطائرة!'], ['Dedem çok konuşmazdı.', 'My grandfather didn’t use to talk much.', 'لم يكن جدي يتكلم كثيرًا.']],
readMore: [
  ['mc', '“Bu saat ise benden zaman istiyor.” What does he mean?', [['It needs his care', 'تحتاج إلى عنايته'], ['It is slow', 'هي متأخرة'], ['It is expensive', 'هي غالية']], 0, 'Three minutes every day.', 'ثلاث دقائق كل يوم.', { plain: true, pr: '\u200e“Bu saat ise benden zaman istiyor.”\u200e ماذا يقصد؟', ask: ['A sentence in its context', 'جملة في سياقها'] }],
  ['mc', 'How is the text built?', [['From the past to one morning today', 'من الماضي إلى صباح من أيامنا'], ['From today back to Egypt', 'من اليوم رجوعًا إلى مصر'], ['As a list of clocks for sale', 'قائمة ساعات للبيع']], 0, 'History first, then Nusret’s window.', 'التاريخ أولًا ثم نافذة نصرت.', { plain: true, pr: 'كيف بُني النص؟', ask: ['The plan of the text', 'خطة النص'] }]
],
summary: { task: ['Close the text. In five sentences: what the muvakkit used to do, two old ways of measuring time, and why the clock is slow.', 'أغلق النص. في خمس جمل: ماذا كان يفعل الموقّت، طريقتان قديمتان لقياس الوقت، ولماذا الساعة متأخرة.'], model: 'Eskiden muvakkit güneşi gözler, camideki saati her gün ayarlardı. Sokaktan geçenler saatlerini ona göre düzeltirdi. Daha önce insanlar güneş ve su saatlerinden istifade ederdi. Köylüler ise zamanı gölgeye bakarak ölçerdi. Bugün o saate Nusret Bey bakıyor; koşarak gelenler yetişebilsin diye onu bilerek dört dakika geri bırakıyor.' },
mission: { title: ['Then and now', 'الماضي والحاضر'], task: ['Ask an older person (or remember) how one thing used to be done: meeting, shopping, writing, travelling. Tell it aloud, then write it.', 'اسأل شخصًا أكبر سنًا (أو تذكّر) كيف كان أمر ما يُفعل: اللقاء أو التسوق أو الكتابة أو السفر. احكِه بصوت عالٍ ثم اكتبه.'],
  steps: [['Three habits with -(I/A)rdI', 'ثلاث عادات بـ ‎-(I/A)rdI'], ['Something people did not use to do: -mAzdI', 'شيء لم يكونوا يفعلونه: ‎-mAzdI'], ['One day: the scene with -Iyordu', 'ذات يوم: المشهد بـ ‎-Iyordu'], ['Something that nearly happened: az kalsın', 'شيء كاد يحدث: ‏az kalsın'], ['Today, and what you think of it', 'اليوم ورأيك فيه']],
  model: 'Annem eskiden mektup yazardı. Önce güzel bir kâğıt seçer, sonra mutfak masasına otururdu. Yanlış bir kelimeyi silmez, bütün sayfayı yeniden yazardı. Postacı cuma günleri gelirdi; o gün kimse evden çıkmazdı. Bir cuma yağmur yağıyordu, postacı kapımızda ıslak bir zarfla duruyordu. Annem zarfı açtı ve az kalsın ağlıyordu: Yazılar akmış, yalnız “seni” kelimesi okunuyordu. “Yeter” dedi, “gerisini biliyorum.” Şimdi ona her gün mesaj atıyorum, hepsi kusursuz okunuyor. Yine de onları hiç saklamıyor.' },
aloud: ['Eskiden burada yaşardık.', 'Az kalsın düşüyordum!', 'Çocukken ne oynardınız?', 'Ben girdiğimde herkes gülüyordu.'],
auto: { min: 65, need: [['end', 3, 'rdı|rdi|rdu|rdü|rdım|rdim|rdum|rdüm|rdık|rdik|rduk|rdük|zdı|zdi|zdık|zdik|zdım|zdim|lardı|lerdi', '-(I/A)rdI three times', '‎-(I/A)rdI ثلاث مرات'], ['end', 1, 'yordu|yordum|yorduk|yorlardı', '-Iyordu', '‎-Iyordu']] },
slips: [
  { who: 'ar', bad: 'Çocukken köye giderim.', good: 'Çocukken köye giderdim.', why: ['Arabic “kuntu adhhabu” has kāna; in Turkish the -dI at the end does that job.', '«كنت أذهب»: وظيفة «كان» تؤديها ‎-dI في آخر الفعل.'] },
  { who: 'en', bad: 'Üç yıl orada çalışırdım. (I worked there for three years)', good: 'Üç yıl orada çalıştım.', why: ['A finished stretch of time takes -DI, not the habit form.', 'مدة محددة منتهية تأخذ ‎-DI لا صيغة العادة.'] },
  { who: 'all', bad: 'yazar mı ydın', good: 'yazar mıydın', why: ['mıydın is one word, apart from the verb.', '‏mıydın كلمة واحدة منفصلة عن الفعل.'] },
  { who: 'all', bad: 'Az kalsın düştüm.', good: 'Az kalsın düşüyordum.', why: ['“Nearly” wants -Iyordu.', '«كاد» تحتاج ‎-Iyordu.'] }
],
test: [
  ['mc', 'Eskiden her bayram şeker ___.', ['toplardık', 'topladığımız', 'toplayacağız'], 0, 'A habit that is over.', 'عادة انتهت.', { skill: 'choose' }],
  ['mc', 'Eve döndüğümde ışıklar ___.', ['yanıyordu', 'yanardı', 'yanar'], 0, 'One moment.', 'لحظة واحدة.', { skill: 'choose' }],
  ['mc', '“Neredeyse pasaportumu unutuyordum.” So …', [['the passport is with me', 'الجواز معي'], ['it is still at home', 'ما زال في البيت'], ['it is lost', 'ضاع']], 0, 'Nearly forgotten = not forgotten.', 'كاد ينساه = لم ينسه.', { plain: true, pr: '\u200e“Neredeyse pasaportumu unutuyordum.”\u200e إذن …', skill: 'choose' }],
  ['fill', 'Biz kahvaltıyı hep bahçede ederdi___.', 'k', 'ending, biz', 'ederdi-k.', 'ederdi-k.', { stem: 'ederdi', skill: 'form' }],
  ['fill', 'Babam bize hiç kız___.', 'mazdı', 'never used to', 'kız-maz-dı.', 'kız-maz-dı.', { stem: 'kız', skill: 'form' }],
  ['do', 'Make it a past habit', 'اجعلها عادة ماضية', 'Çocuklar sokakta oynar.', 'Çocuklar sokakta oynardı.|Çocuklar sokakta oynarlardı.', 'oynar-dı.', '‏oynar-dı.', { skill: 'form' }],
  ['tr', 'Did you use to write letters? (siz)', 'هل كنتم تكتبون الرسائل؟', 'Mektup yazar mıydınız?|Eskiden mektup yazar mıydınız?|Siz mektup yazar mıydınız?', { skill: 'form' }],
  ['tr', 'My grandfather used to wake up at five.', 'كان جدي يستيقظ في الخامسة.', 'Dedem beşte uyanırdı.|Dedem saat beşte uyanırdı.|Dedem beşte kalkardı.|Dedem saat beşte kalkardı.', { skill: 'form' }],
  ['fix', 'Az kalsın çayı döktüm.', 'Az kalsın çayı döküyordum.', 'nearly: -Iyordu.', 'كاد: ‎-Iyordu.', { skill: 'choose' }],
  ['fix', 'Bilseydim gelirim.', 'Bilseydim gelirdim.', 'would have: gelir-di-m.', 'لجئت: ‏gelir-di-m.', { skill: 'choose' }]
],
recall: [['I used to get up early every morning.', 'كنت أستيقظ مبكرًا كل صباح.', 'Her sabah erken kalkardım.'], ['We used to live here.', 'كنا نسكن هنا.', 'Eskiden burada yaşardık.'], ['I nearly fell!', 'كدت أسقط!', 'Az kalsın düşüyordum!'], ['What did you use to play as children? (siz)', 'ماذا كنتم تلعبون في الطفولة؟', 'Çocukken ne oynardınız?'], ['When I came in everyone was laughing.', 'كان الجميع يضحكون عندما دخلت.', 'Ben girdiğimde herkes gülüyordu.'], ['My grandfather didn’t use to talk much.', 'لم يكن جدي يتكلم كثيرًا.', 'Dedem çok konuşmazdı.'], ['to make use of the sun', 'الاستفادة من الشمس', 'güneşten istifade etmek']],
skills: { form: ['the form', 'الصيغة'], choose: ['habit, scene, nearly', 'عادة، مشهد، كاد'] }
});
