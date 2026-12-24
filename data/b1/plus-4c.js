/* B1 · 4C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b1-4c', {
tag: 'b1-sa-bile', min: 95, sittings: 3,
can: [['Say “even if”', 'أن تقول «حتى لو»'], ['Say “even though, tired as I am”', 'أن تقول «وإن كنت متعبًا»'], ['Use bile, “even”, in the right place', 'أن تضع bile «حتى» في مكانها الصحيح'], ['Defend an opinion and answer a counter-argument', 'أن تدافع عن رأي وترد على حجة مضادة']],
warm: [
  ['b1-ragmen', ['mc', '___ rağmen okula gitti.', ['Yaşına', 'Yaşı', 'Yaşından'], 0, 'rağmen wants -(y)A: yaşı-n-a.', '‏rağmen تطلب ‎-(y)A: ‏yaşı-n-a.', { no: { 'Yaşı': ['The ending is missing.', 'تنقص اللاحقة.'], 'Yaşından': ['That is “from”.', 'هذه «من».'] } }]],
  ['b1-maktansa', ['fill', 'Susmak___ soru sor!', 'tansa', 'rather than', 'susmaktansa.', '‏susmaktansa.', { stem: 'susmak' }]],
  ['a2-ar', ['do', 'Say the opposite', 'قل العكس', 'Ben vazgeçerim.', 'Ben vazgeçmem.|Vazgeçmem.', 'vazgeç-mem.', 'vazgeç-mem.']]
],
intro: {
  title: 'Kar yağsa bile!', en: 'Even if it snows!', ar: 'حتى لو أثلجت!',
  scene: ['The friends are planning a trip up the mountain. Kerem is not a morning person.', 'يخطط الأصدقاء لرحلة إلى الجبل، وكرم ليس من محبي الصباح.'],
  lines: [
    ['Selin', 'Yarın sabah altıda buluşuyoruz.', 'We’re meeting at six tomorrow morning.', 'نلتقي غدًا في السادسة صباحًا.'],
    ['Kerem', 'Altıda mı? Uyansam bile yataktan kalkamam!', 'At six? Even if I wake up, I can’t get out of bed!', 'في السادسة؟ حتى لو استيقظت لا أستطيع مغادرة السرير!'],
    ['Emre', 'Hava çok kötü olacak. Yine de gidiyor muyuz?', 'The weather will be terrible. Are we still going?', 'سيكون الجو سيئًا جدًا. هل سنذهب مع ذلك؟'],
    ['Selin', 'Kar yağsa bile gideceğiz! Karda dağ daha güzel.', 'Even if it snows we’ll go! The mountain is more beautiful in the snow.', 'سنذهب حتى لو أثلجت! الجبل أجمل في الثلج.'],
    ['Kerem', 'Peki, yorgun olsam da geliyorum. Ama çayı kim getiriyor?', 'All right, tired as I am, I’m coming. But who’s bringing the tea?', 'حسنًا، سآتي وإن كنت متعبًا. لكن من يحضر الشاي؟'],
    ['Selin', 'Sen! Uyumasan bile termosu unutma!', 'You! Even if you don’t sleep, don’t forget the thermos!', 'أنت! حتى إن لم تنم لا تنسَ الترمس!']
  ],
  notice: [
    ['mc', '“Kar yağsa bile gideceğiz.” Does the snow change the plan?', [['No', 'لا'], ['Yes, they stay at home', 'نعم، سيبقون في البيت'], ['Only a little', 'قليلًا فقط']], 0, 'Snow or no snow: they go.', 'أثلجت أم لا: سيذهبون.', { plain: true, pr: '\u200e“Kar yağsa bile gideceğiz.”\u200e هل يغير الثلج الخطة؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Termosu kim getirecek?', ['Kerem', 'Emre', 'Selin'], 0, '“Sen! … termosu unutma!”', '«Sen! … termosu unutma!»']
  ]
},
rules: [
  { h: ['Even if: -sA bile', 'حتى لو: ‎-sA bile'],
    p: [['Verb + -sa / -se + person, then bile: gitsem bile, gitsen bile, gitse bile, gitsek bile, gitseniz bile, gitseler bile. The result stays the same: Yağmur yağsa bile gideceğiz.', 'الفعل + ‎-sa / -se + الشخص ثم bile: ‏gitsem bile, gitsen bile, gitse bile, gitsek bile, gitseniz bile, gitseler bile.‎ والنتيجة لا تتغير: ‏Yağmur yağsa bile gideceğiz.'], ['Not: gitmesem bile, even if I don’t go.', 'النفي: ‏gitmesem bile حتى لو لم أذهب.']],
    parts: [[[['yağ', 's', 'rain', 'تمطر'], ['sa', 't', 'if', 'لو'], [' bile', 'n', 'even', 'حتى']], 'even if it rains', 'حتى لو أمطرت']],
    table: { head: ['Who', '+', '−'], rows: [['ben', 'gelsem bile', 'gelmesem bile'], ['sen', 'gelsen bile', 'gelmesen bile'], ['o', 'gelse bile', 'gelmese bile'], ['biz', 'gelsek bile', 'gelmesek bile'], ['siz', 'gelseniz bile', 'gelmeseniz bile'], ['onlar', 'gelseler bile', 'gelmeseler bile']] },
    check: [['mc', 'Çok yorgun ___ bile her akşam okuyorum.', ['olsam', 'olsa', 'olmak'], 0, 'It is about me: olsa-m.', 'الكلام عني: ‏olsa-m.', { skill: 'if', no: { 'olsa': ['okuyorum: it is about me.', '‏okuyorum: الكلام عني.'], 'olmak': ['bile here wants -sa.', '‏bile هنا تطلب ‎-sa.'] } }]] },
  { h: ['Even though: -sA dA', 'وإن: ‎-sA dA'],
    p: [['Here the first part is true: Yorgun olsam da geleceğim, I’m tired, but I’ll come. It is close to -mAsInA rağmen, only lighter. da / de stands alone and follows the last vowel.', 'هنا الجزء الأول حقيقي: ‏Yorgun olsam da geleceğim‎ أنا متعب لكنني سآتي. قريبة من ‎-mAsInA rağmen لكنها أخف. وتُكتب da / de منفصلة وتتبع آخر حركة.']],
    pair: [['Zengin olsam bile çalışırım.', 'Even if I were rich I’d work. (I’m not)', 'حتى لو كنت غنيًا لعملت. (لست غنيًا)'], ['Yorgun olsam da çalışıyorum.', 'Tired as I am, I’m working. (I am tired)', 'أعمل وإن كنت متعبًا. (أنا متعب فعلًا)']],
    check: [['mc', 'My grandmother IS old: Yaşlı ___ her gün yürüyor.', ['olsa da', 'olsam da', 'olsa mı'], 0, 'she: olsa da.', 'هي: ‏olsa da.', { pr: 'جدتي مسنة فعلًا: ‏Yaşlı ___ her gün yürüyor.', skill: 'though', no: { 'olsam da': ['That is “I”.', 'هذه «أنا».'], 'olsa mı': ['That is a question.', 'هذا سؤال.'] } }]] },
  { h: ['bile alone: even', '‏bile وحدها: حتى'],
    p: [['bile stands AFTER the word it stresses: Bunu çocuklar bile bilir, even children know this. Bir kelime bile söylemedi, she didn’t say even one word.', 'تأتي bile بعد الكلمة التي تؤكدها: ‏Bunu çocuklar bile bilir‎ حتى الأطفال يعرفون هذا. ‏Bir kelime bile söylemedi‎ لم تقل حتى كلمة واحدة.']],
    check: [['mc', 'Even my father laughed: ___ güldü.', ['Babam bile', 'Bile babam', 'Babam da mı'], 0, 'after the word.', 'بعد الكلمة.', { pr: 'حتى أبي ضحك: ‏___ güldü.', skill: 'bile', no: { 'Bile babam': ['Arabic ḥattā comes before, bile after.', '«حتى» تسبق وbile تأتي بعد.'], 'Babam da mı': ['That asks: my father too?', 'هذه تسأل: أبي أيضًا؟'] } }]] },
  { h: ['Whatever happens', 'مهما حدث'],
    p: [['Ready phrases with -sA: ne olursa olsun, whatever happens; ne kadar çalışsam da, however much I work; nereye gitsem, wherever I go. The full “if” comes in unit 5.', 'عبارات جاهزة بـ ‎-sA: ‏ne olursa olsun مهما حدث؛ ‏ne kadar çalışsam da مهما عملت؛ ‏nereye gitsem أينما ذهبت. و«إذا» الكاملة تأتي في الوحدة 5.']],
    check: [['mc', 'Whatever happens, I won’t give up: ___ vazgeçmem.', ['Ne olursa olsun', 'Ne oldu', 'Ne olacak'], 0, 'A ready phrase.', 'عبارة جاهزة.', { pr: 'مهما حدث لن أستسلم: ‏___ vazgeçmem.', skill: 'though', no: { 'Ne oldu': ['“What happened?”', '«ماذا حدث؟»'], 'Ne olacak': ['“What will happen?”', '«ماذا سيحدث؟»'] } }]] },
  { h: ['An opinion in four steps', 'رأي في أربع خطوات'],
    p: [['Bence … (your view). İlk olarak … (a reason). Bazıları “…” diyor. Bu doğru olsa bile … (the counter-argument and your answer). Kısacası … (in short).', '‏Bence … (رأيك). ‏İlk olarak … (سبب). ‏Bazıları “…” diyor. Bu doğru olsa bile … (الحجة المضادة وردك). ‏Kısacası … (باختصار).']],
    check: [['mc', 'Bazıları “Yaşlılar yavaş öğrenir” diyor. Bu doğru ___, yavaş gitmek durmaktan iyi.', ['olsa bile', 'olmak için', 'olmadan'], 0, 'even if it is true.', 'حتى لو كان صحيحًا.', { skill: 'if', no: { 'olmak için': ['That is an aim.', 'هذه غاية.'], 'olmadan': ['That is “without being”.', 'هذه «دون أن يكون».'] } }]] }
],
graded: [
  { h: ['1. Even if', '1. حتى لو'], ex: [['Yağmur yağsa bile gideceğiz.', 'Even if it rains we’ll go.', 'سنذهب حتى لو أمطرت.'], ['Çok pahalı olsa bile alacağım.', 'Even if it’s very expensive I’ll buy it.', 'سأشتريه حتى لو كان غاليًا جدًا.'], ['Bunu çocuklar bile bilir.', 'Even children know this.', 'حتى الأطفال يعرفون هذا.']] },
  { h: ['2. With “not”', '2. مع النفي'], ex: [['Bana inanmasan bile bu doğru.', 'Even if you don’t believe me, it’s true.', 'حتى لو لم تصدقني فهذا صحيح.'], ['Bir lira bile kalmadı.', 'There isn’t even one lira left.', 'لم تبقَ حتى ليرة واحدة.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Az para kazansan bile bu işi yapar mısın?', 'Would you do this job even if you earned little?', 'هل تعمل هذا العمل حتى لو كسبت القليل؟'], ['Sen bile mi unuttun?', 'Even you forgot?', 'حتى أنت نسيت؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Bu yaşta üniversite mi?', 'University, at this age?', 'جامعة في هذا العمر؟'], ['— Evet. Bitiremesem bile denemek güzel.', 'Yes. Even if I can’t finish, it’s good to try.', 'نعم. حتى لو لم أستطع إنهاءها فالمحاولة جميلة.'], ['— Çok zor olacak.', 'It will be very hard.', 'سيكون صعبًا جدًا.'], ['— Zor olsa da istiyorum!', 'Hard as it is, I want it!', 'أريده وإن كان صعبًا!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Komşularım gülseler bile her sabah balkonda spor yapacağım.', 'Even if my neighbours laugh I’ll do sport on the balcony every morning.', 'سأمارس الرياضة على الشرفة كل صباح حتى لو ضحك جيراني.'], ['Dün o kadar yoruldum ki ayakkabılarımı bile çıkarmadan uyudum.', 'I was so tired yesterday that I fell asleep without even taking off my shoes.', 'تعبت أمس لدرجة أنني نمت دون أن أخلع حتى حذائي.']] }
],
coreNote: ['Only seven words from the book this time. The phrases for opinions matter more today.', 'سبع كلمات فقط من الكتاب هذه المرة، وعبارات الرأي أهم اليوم.'],
core: [
  { h: ['Words of the lesson', 'كلمات الدرس'], w: [['çağ', [['çağımız', 'our age', 'عصرنا']], [['bilgi çağı', 'the information age', 'عصر المعلومات']]], ['yokuş', [['yokuşu', 'the slope (object)', 'المنحدر (مفعول)']], [['yokuş çıkmak', 'to climb a slope', 'صعود منحدر']]], ['gerçekçi', [['gerçekçiyim', 'I’m realistic', 'أنا واقعي']], [['gerçekçi bir plan', 'a realistic plan', 'خطة واقعية']]], ['uyumlu', [['uyumluyuz', 'we get on well', 'نحن منسجمون']], [['uyumlu bir ekip', 'a harmonious team', 'فريق منسجم']]], ['sönmek', [['söndü', 'it went out', 'انطفأ']], [['ateş söndü', 'the fire went out', 'انطفأت النار']]], ['hatır sormak', [['hatırımı sordu', 'he asked how I was', 'سأل عن حالي']], [['yaşlıların hatırını sormak', 'to ask after old people', 'السؤال عن المسنين']]], ['istekte bulunmak', [['istekte bulundum', 'I made a request', 'قدمت طلبًا']], [['müdürden istekte bulunmak', 'to make a request to the manager', 'تقديم طلب إلى المدير']]]] }
],
extra: [['ne olursa olsun', 'whatever happens', 'مهما حدث'], ['yine de', 'still, nevertheless', 'مع ذلك'], ['ilk olarak', 'firstly', 'أولًا'], ['kısacası', 'in short', 'باختصار'], ['bazıları', 'some people', 'بعض الناس'], ['doğru olsa bile', 'even if it is true', 'حتى لو كان صحيحًا'], ['denemek', 'to try', 'يحاول'], ['yüksek lisans', 'master’s degree', 'الماجستير']],
guided: [
  ['match', [['gelse bile', 'even if he comes · حتى لو جاء'], ['gelmese bile', 'even if he doesn’t come · حتى لو لم يأتِ'], ['gelmesine rağmen', 'although he came · رغم مجيئه'], ['o bile geldi', 'even he came · حتى هو جاء'], ['o da geldi', 'he came too · هو جاء أيضًا']], 'Match the phrase with its meaning.', 'صل العبارة بمعناها.'],
  ['suf', 'Beni davet et___ bile gitmem. (onlar)', 'seler', ['seler', 'salar', 'sek', 'meler'], 'et: e; they: -seler.', 'et: حركة e؛ هم: ‎-seler.', { stem: 'et', skill: 'if', hint: ['Who invites?', 'من يدعو؟'], see: ['Yağmur yağsa bile gideceğiz.', 'Even if it rains we’ll go.', 'سنذهب حتى لو أمطرت.'], no: { 'sek': ['That is “we”.', 'هذه «نحن».'], 'meler': ['The -se- is missing.', 'تنقص ‎-se-.'] } }],
  ['mc', 'Koşsak bile trene ___.', ['yetişemeyiz', 'yetişiriz', 'koşalım'], 0, 'The result doesn’t change.', 'النتيجة لا تتغير.', { skill: 'if', hint: ['Does running help?', 'هل ينفع الركض؟'], no: { 'yetişiriz': ['Then bile makes no sense.', 'عندها لا معنى لـ bile.'], 'koşalım': ['You have used that already.', 'استخدمت ذلك أصلًا.'] } }],
  ['order', 'Zor olsa da bu işi seviyorum.', 'Hard as it is, I love this job.', 'أحب هذا العمل وإن كان صعبًا.', { hint: ['Hard, though it is, then the feeling.', 'صعب، وإن كان، ثم الشعور.'] }],
  ['mc', 'Çok kolay bir soru, ___ bilir!', ['beş yaşındaki çocuk bile', 'bile beş yaşındaki çocuk', 'beş yaşındaki çocuk rağmen'], 0, 'bile after the person.', '‏bile بعد الشخص.', { skill: 'bile', hint: ['Where does bile stand?', 'أين تقع bile؟'], no: { 'bile beş yaşındaki çocuk': ['Never in front.', 'لا تأتي في الأمام أبدًا.'], 'beş yaşındaki çocuk rağmen': ['rağmen is “in spite of”.', '‏rağmen تعني «رغم».'] } }],
  ['fill', 'Yaşım büyük ol___ da öğrenmekten vazgeçmem.', 'sa', 'though', 'ol-sa.', 'ol-sa.', { stem: 'ol', skill: 'though', hint: ['“My age is”: third person.', '«عمري»: للغائب.'] }],
  ['fill', 'Beni aramasa___ bile kızmam. (siz)', 'nız', 'ending, siz', 'arama-sa-nız.', 'arama-sa-nız.', { stem: 'aramasa', skill: 'if', hint: ['The ending of siz, as in geldiniz.', 'لاحقة siz كما في geldiniz.'] }],
  ['mc', 'O kadar meşguldü ki bana “Merhaba” ___ demedi.', ['bile', 'için', 'üzere'], 0, 'not even “hello”.', 'ولا حتى «مرحبًا».', { skill: 'bile', hint: ['“Not even …”', '«ولا حتى …»'], no: { 'için': ['That is a purpose.', 'هذه غاية.'], 'üzere': ['That goes with -mak.', 'هذه مع ‎-mak.'] } }]
],
practice: [
  ['do', 'Say it with -sA bile (biz)', 'قلها بـ ‎-sA bile', 'Yorgunuz. Yine de geleceğiz.', 'Yorgun olsak bile geleceğiz.|Yorgun olsak da geleceğiz.|Biz yorgun olsak bile geleceğiz.', 'ol-sak bile.', 'ol-sak bile.', { skill: 'if' }],
  ['do', 'Say the opposite before bile', 'اقلب ما قبل bile إلى النفي', 'Gelsen bile seni beklerim.', 'Gelmesen bile seni beklerim.', 'gel-me-sen.', 'gel-me-sen.', { skill: 'if' }],
  ['do', 'Add “even” to Emre', 'أضف «حتى» إلى إمره', 'Emre anladı.', 'Emre bile anladı.', 'bile after Emre.', '‏bile بعد Emre.', { skill: 'bile' }],
  ['fill', 'Sınavı kazanama___ bile üzülme.', 'san', 'even if you …', 'kazanama-sa-n.', 'kazanama-sa-n.', { stem: 'kazanama', skill: 'if' }],
  ['fill', 'Hava kötü ol___ bile maç var.', 'sa', 'even if it …', 'ol-sa.', 'ol-sa.', { stem: 'ol', skill: 'if' }],
  ['tr', 'Even if it rains I’ll come.', 'سآتي حتى لو أمطرت.', 'Yağmur yağsa bile geleceğim.|Yağmur yağsa bile gelirim.|Yağmur yağsa da geleceğim.', { skill: 'if' }],
  ['tr', 'Even my grandmother has a phone.', 'حتى جدتي لديها هاتف.', 'Büyükannemin bile telefonu var.|Anneannemin bile telefonu var.|Babaannemin bile telefonu var.|Ninemin bile telefonu var.', { skill: 'bile' }],
  ['tr', 'whatever happens', 'مهما حدث', 'ne olursa olsun', { skill: 'though' }],
  ['fix', 'Bile çok çalışsam bitiremem.', 'Çok çalışsam bile bitiremem.', 'bile after the verb.', '‏bile بعد الفعل.', { skill: 'bile' }],
  ['fix', 'Küçük olmasa da evim güzel. (it IS small)', 'Küçük olsa da evim güzel.', 'It is small: olsa da.', 'هو صغير فعلًا: ‏olsa da.', { skill: 'though' }],
  ['build', 'sen / özür dile- / ben / affet- (−, geniş zaman, bile)', 'Özür dilesen bile affetmem.|Sen özür dilesen bile affetmem.|Özür dilesen bile seni affetmem.|Sen özür dilesen bile seni affetmem.|Özür dilesen bile ben affetmem.', 'You won’t forgive, even with an apology.', 'لن تسامح حتى مع الاعتذار.', { skill: 'if' }]
],
dictation: [['Yağmur yağsa bile gideceğiz.', 'Even if it rains we’ll go.', 'سنذهب حتى لو أمطرت.'], ['Yorgun olsam da geleceğim.', 'Tired as I am, I’ll come.', 'سآتي وإن كنت متعبًا.'], ['Bunu çocuklar bile bilir.', 'Even children know this.', 'حتى الأطفال يعرفون هذا.']],
readMore: [
  ['mc', 'The students stand up twice. What is different the second time?', [['They mean it: out of respect', 'يقصدون ذلك: احترامًا'], ['They think she is the professor', 'يظنونها الأستاذة'], ['The dean orders it', 'العميد يأمر بذلك']], 0, '“Bu sefer yanlışlıkla değil.”', '«Bu sefer yanlışlıkla değil.»', { plain: true, pr: 'يقف الطلاب مرتين. ما المختلف في الثانية؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', 'Her father said “Kız çocuğu okumasa da olur”. That means …', [['a girl needn’t study', 'لا يلزم أن تدرس البنت'], ['a girl must study', 'يجب أن تدرس البنت'], ['girls study better', 'البنات يدرسن أفضل']], 0, '-masa da olur: it is all right even without it.', '‎-masa da olur: لا بأس حتى بدونه.', { plain: true, pr: 'قال أبوها \u200e“Kız çocuğu okumasa da olur”\u200e أي …', ask: ['A phrase in its context', 'عبارة في سياقها'] }]
],
summary: { task: ['Close the text. Tell Müzeyyen Hanım’s story in five sentences, with one rağmen and one bile.', 'أغلق النص واروِ قصة السيدة مزيّن في خمس جمل، فيها rağmen مرة و bile مرة.'], model: 'Müzeyyen Hanım altmış yedi yaşında olmasına rağmen üniversiteye başladı. Gençliğinde babası okumasını istemedi. Sınavı üçüncü yılda kazandı. Hasta olsa bile derse geldi. Geçen hafta mezun oldu ve herkes ayağa kalktı.' },
mission: { title: ['It is never too late', 'لا يفوت الأوان أبدًا'], task: ['Say what you think: can one learn at any age? Speak for a minute, then write. Answer one counter-argument.', 'قل رأيك: هل يمكن التعلم في أي عمر؟ تكلم دقيقة ثم اكتب، ورد على حجة مضادة واحدة.'],
  steps: [['Your opinion: Bence …', 'رأيك: ‏Bence …'], ['Two reasons: ilk olarak, ikinci olarak', 'سببان: ‏ilk olarak, ikinci olarak'], ['The other side, and … olsa bile …', 'الرأي الآخر ثم ‏… olsa bile …'], ['A real person as an example: … rağmen', 'شخص حقيقي كمثال: ‏… rağmen'], ['In short: kısacası', 'باختصار: ‏kısacası']],
  model: 'Bence öğrenmek için hiçbir zaman geç değil. İlk olarak, büyükler hedeflerini iyi bilir. İkinci olarak, yaşam deneyimleri onlara yardım eder. Bazıları “Yaşlıların hafızası zayıf” diyor. Bu doğru olsa bile her gün biraz çalışmak yeter. Teyzem elli beş yaşında olmasına rağmen araba kullanmayı öğrendi. Sınavda üç kez kaldı, yine de vazgeçmedi. Kısacası, yavaş gitsek bile yola çıkmalıyız.' },
aloud: ['Kar yağsa bile gideceğiz.', 'Yorgun olsam da geliyorum.', 'Bir kelime bile söylemedi.', 'Ne olursa olsun vazgeçmem.'],
auto: { min: 60, need: [['any', 1, 'bile', 'bile', 'bile'], ['any', 1, 'bence', 'bence', 'bence'], ['any', 1, 'kısacası|rağmen|yine', 'kısacası, rağmen', 'kısacası, rağmen']] },
slips: [
  { who: 'ar', bad: 'Bile babam geldi.', good: 'Babam bile geldi.', why: ['“Ḥattā abī”: in Turkish “even” comes after.', '«حتى أبي»: في التركية تأتي «حتى» بعد الكلمة.'] },
  { who: 'en', bad: 'Bile yağmur yağsa …', good: 'Yağmur yağsa bile …', why: ['“Even if” stands after the verb.', '«حتى لو» تأتي بعد الفعل.'] },
  { who: 'all', bad: 'yorgun olsamda', good: 'yorgun olsam da', why: ['This da is a word of its own.', 'هذه da كلمة منفصلة.'] },
  { who: 'all', bad: 'gelirsem bile', good: 'gelsem bile', why: ['With bile the form is -sA, without -r.', 'مع bile الصيغة ‎-sA بلا ‎-r.'] }
],
test: [
  ['suf', 'Ona gerçeği anlat___ bile inanmaz. (ben)', 'sam', ['sam', 'sem', 'san', 'sa'], 'anlat: a; I: -sam.', 'anlat: حركة a؛ أنا: ‎-sam.', { stem: 'anlat', skill: 'if', no: { 'san': ['That is “you”.', 'هذه «أنت».'], 'sa': ['That is “he”.', 'هذه «هو».'] } }],
  ['mc', 'Yağmur yağsa bile maç ___.', ['var', 'yok', 'iptal'], 0, 'The rain changes nothing.', 'المطر لا يغير شيئًا.', { skill: 'if', no: { 'yok': ['Then the rain does change it.', 'عندها المطر يغير الأمر.'], 'iptal': ['Then the rain does change it.', 'عندها المطر يغير الأمر.'] } }],
  ['mc', 'O kadar korktum ki ___ kapatmadım.', ['gözlerimi bile', 'bile gözlerimi', 'gözlerime rağmen'], 0, 'bile after the word.', '‏bile بعد الكلمة.', { skill: 'bile' }],
  ['fill', 'Pahalı ol___ da bu evi istiyoruz.', 'sa', 'though', 'ol-sa.', 'ol-sa.', { stem: 'ol', skill: 'though' }],
  ['do', 'Say it with -sA bile (sen)', 'قلها بـ ‎-sA bile', 'Beni unutabilirsin. Ben seni unutmam.', 'Beni unutsan bile ben seni unutmam.|Sen beni unutsan bile ben seni unutmam.|Beni unutsan bile seni unutmam.', 'unut-san bile.', 'unut-san bile.', { skill: 'if' }],
  ['do', 'Add “even” to one lira', 'أضف «حتى» إلى ليرة واحدة', 'Bir liram yok.', 'Bir liram bile yok.', 'liram bile.', '‏liram bile.', { skill: 'bile' }],
  ['tr', 'Even if you don’t come we’ll start. (siz)', 'سنبدأ حتى لو لم تأتوا.', 'Gelmeseniz bile başlayacağız.|Siz gelmeseniz bile başlayacağız.|Gelmeseniz bile başlarız.', { skill: 'if' }],
  ['tr', 'Small as it is, my room is beautiful.', 'غرفتي جميلة وإن كانت صغيرة.', 'Küçük olsa da odam güzel.|Odam küçük olsa da güzel.', { skill: 'though' }],
  ['fix', 'Kimse gelmesede parti yapacağız.', 'Kimse gelmese de parti yapacağız.', 'de is a separate word.', '‏de كلمة منفصلة.', { skill: 'though' }],
  ['fix', 'Param olmak bile onu almam.', 'Param olsa bile onu almam.', 'bile wants olsa.', '‏bile تطلب olsa.', { skill: 'if' }]
],
recall: [['Even if it rains we’ll go.', 'سنذهب حتى لو أمطرت.', 'Yağmur yağsa bile gideceğiz.'], ['Tired as I am, I’ll come.', 'سآتي وإن كنت متعبًا.', 'Yorgun olsam da geleceğim.'], ['Even children know this.', 'حتى الأطفال يعرفون هذا.', 'Bunu çocuklar bile bilir.'], ['She didn’t say even one word.', 'لم تقل حتى كلمة واحدة.', 'Bir kelime bile söylemedi.'], ['whatever happens', 'مهما حدث', 'ne olursa olsun'], ['even if it is true', 'حتى لو كان صحيحًا', 'doğru olsa bile'], ['in short', 'باختصار', 'kısacası']],
skills: { if: ['even if', 'حتى لو'], though: ['though; whatever happens', 'وإن؛ مهما حدث'], bile: ['even', 'حتى'] }
});
