/* B1 · 1A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b1-1a', {
tag: 'b1-arak', min: 110, sittings: 3,
can: [['Say how something is done', 'أن تقول كيف يُنجز الشيء'], ['Look for a flat and bargain politely', 'أن تبحث عن بيت وتساوم بأدب'], ['Say in what role: as a student, as a deposit', 'أن تقول بأي صفة: كطالب، كتأمين'], ['Tell how you learnt something', 'أن تحكي كيف تعلمت شيئًا']],
warm: [
  ['a2-ip', ['suf', 'Eve gel___ hemen uyudum.', 'ip', ['ip', 'ıp', 'yip', 'üp'], 'gel: e.', 'gel: حركة e.', { stem: 'gel' }]],
  ['a2-madan', ['tr', 'without looking', 'دون أن ينظر', 'bakmadan']],
  ['a2-lik', ['mc', 'Money every month: this flat is …', ['kiralık', 'satılık', 'kiralı'], 0, 'for rent.', 'للإيجار.', { pr: 'مبلغ كل شهر: هذا البيت …' }]]
],
intro: {
  title: 'Yürüyerek kaç dakika?', en: 'How many minutes on foot?', ar: 'كم دقيقة سيرًا؟',
  scene: ['Yusuf has found a flat on the internet. He calls the owner before he goes to see it.', 'وجد يوسف بيتًا على الإنترنت ويتصل بالمالك قبل أن يذهب لرؤيته.'],
  lines: [
    ['Yusuf', 'Ev metroya yakın mı?', 'Is the flat near the metro?', 'هل البيت قريب من المترو؟'],
    ['Ev sahibi', 'Yürüyerek yedi dakika.', 'Seven minutes on foot.', 'سبع دقائق سيرًا على الأقدام.'],
    ['Yusuf', 'Ben öğrenciyim. Depozitoyu ikiye bölerek ödeyebilir miyim?', 'I’m a student. Can I pay the deposit in two parts?', 'أنا طالب. هل أستطيع دفع التأمين على دفعتين؟'],
    ['Ev sahibi', 'Konuşa konuşa anlaşırız. Önce evi görün.', 'We’ll come to an agreement by talking. See the flat first.', 'نتفق بالحديث. شاهد البيت أولًا.'],
    ['Yusuf', 'Bir de şunu sorayım: Isıtma nasıl?', 'And let me ask this: how is it heated?', 'وأسأل أيضًا: كيف التدفئة؟'],
    ['Ev sahibi', 'Kombi var. Ben orada on yıl hiç üşümeden yaşadım.', 'There’s a combi boiler. I lived there for ten years without ever being cold.', 'يوجد سخان مركزي. عشت هناك عشر سنوات دون أن أبرد.']
  ],
  notice: [
    ['mc', 'yürüyerek, bölerek: which question do they answer?', [['How?', 'كيف؟'], ['When?', 'متى؟'], ['Who?', 'من؟']], 0, 'on foot; by dividing.', 'سيرًا؛ بالتقسيم.', { plain: true, pr: '‏yürüyerek, bölerek: عن أي سؤال تجيبان؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Yusuf depozitoyu nasıl ödemek istiyor?', ['İki seferde', 'Hepsini bugün', 'Hiç ödemeden'], 0, '“İkiye bölerek.”', '«İkiye bölerek.»']
  ]
},
rules: [
  { h: ['How? -(y)ArAk', 'كيف؟ ‎-(y)ArAk'],
    p: [['Verb + -arak / -erek, after a vowel -yarak / -yerek: Koşarak geldi, he came running. Dizi izleyerek öğrendim, I learned by watching series.', 'الفعل + ‎-arak / -erek، وبعد حركة ‎-yarak / -yerek: ‏Koşarak geldi‎ جاء راكضًا. ‏Dizi izleyerek öğrendim‎ تعلمت بمشاهدة المسلسلات.'], ['It is the answer to Nasıl? One person does both. No tense and no person go on it.', 'هي جواب ‏Nasıl?‎ الشخص نفسه يفعل الأمرين. لا زمن ولا ضمير عليها.']],
    parts: [[[['izle', 's', 'watch', 'يشاهد'], ['yerek', 'n', 'by …-ing', 'بـ / عن طريق']], 'by watching', 'بالمشاهدة']],
    build: { ends: ['arak', 'erek', 'yarak', 'yerek'], words: [['koş', 'arak'], ['gül', 'erek'], ['dinle', 'yerek'], ['çalış', 'arak'], ['yürü', 'yerek'], ['ağla', 'yarak'], ['böl', 'erek']] },
    check: [['suf', 'Bu kelimeleri yaz___ öğrendim.', 'arak', ['arak', 'erek', 'yarak', 'madan'], 'yaz: a, so -arak: by writing.', 'yaz: حركة a إذن ‎-arak: بالكتابة.', { stem: 'yaz', skill: 'arak', hint: ['How did you learn them?', 'كيف تعلمتها؟'], no: { 'madan': ['That is “without writing”.', 'هذه «دون كتابة».'] } }]] },
  { h: ['-ArAk or -Ip?', '‎-ArAk أم ‎-Ip؟'],
    p: [['-ip: first one, then the other. Eve gidip uyudum. -erek: together, one is the way to the other. Gülerek konuştu, he spoke with a laugh.', '‎-ip: فعل ثم آخر. ‏Eve gidip uyudum.‎ ‎-erek: معًا، أحدهما طريقة للآخر. ‏Gülerek konuştu‎ تكلم ضاحكًا.'], ['Test: if “how?” fits, use -erek; if “and then” fits, use -ip.', 'اختبر: إن صلحت «كيف؟» فـ ‎-erek، وإن صلحت «ثم» فـ ‎-ip.']],
    pair: [['Duş alıp çıktım.', 'I showered and went out. (then)', 'استحممت ثم خرجت.'], ['Koşarak çıktım.', 'I ran out. (how)', 'خرجت راكضًا. (كيف)']],
    check: [['mc', 'Anahtarı ___ kapıyı açtım.', ['çevirerek', 'çevirmeden', 'çevirdim'], 0, 'By turning the key: how.', 'بإدارة المفتاح: كيف.', { skill: 'arak', no: { 'çevirmeden': ['Without turning it the door stays shut.', 'دون إدارته يبقى الباب مغلقًا.'], 'çevirdim': ['Two full verbs need ve.', 'فعلان كاملان يحتاجان ve.'] } }]] },
  { h: ['As: olarak', 'بصفة: ‏olarak'],
    p: [['olarak is “as”: Garson olarak çalışıyorum, I work as a waiter. Depozito olarak iki kira, two rents as a deposit. Hediye olarak, as a present.', '‏olarak تعني «كـ / بصفة»: ‏Garson olarak çalışıyorum‎ أعمل نادلًا. ‏Depozito olarak iki kira‎ إيجاران كتأمين. ‏Hediye olarak كهدية.'], ['garson gibi is something else: like a waiter, but he is not one.', '‏garson gibi شيء آخر: مثل النادل لكنه ليس نادلًا.']],
    check: [['mc', 'My sister IS a teacher in Ankara: Ablam Ankara’da öğretmen ___ çalışıyor.', ['olarak', 'gibi', 'kadar'], 0, 'as a teacher.', 'كمعلمة.', { pr: 'أختي معلمة في أنقرة: ‏Ablam Ankara’da öğretmen ___ çalışıyor.', skill: 'olarak', no: { 'gibi': ['Then she only behaves like one.', 'عندها تتصرف كمعلمة فقط.'], 'kadar': ['That compares amounts.', 'هذه تقارن المقدار.'] } }]] },
  { h: ['Again and again: -(y)A -(y)A', 'مرارًا: ‎-(y)A -(y)A'],
    p: [['Say the verb twice with -a / -e: konuşa konuşa, by talking and talking; koşa koşa, running all the way. It is livelier than konuşarak and shows repetition.', 'كرر الفعل مرتين مع ‎-a / -e: ‏konuşa konuşa بالكلام والكلام؛ ‏koşa koşa ركضًا طوال الطريق. أكثر حيوية من konuşarak وتُظهر التكرار.'], ['Learn as phrases: güle güle, goodbye; bile bile, on purpose; seve seve, gladly.', 'احفظها كعبارات: ‏güle güle مع السلامة؛ ‏bile bile عمدًا؛ ‏seve seve بكل سرور.']],
    check: [['b1-a-a', ['mc', 'Şarkıyı ___ ezberledik.', ['söyleye söyleye', 'söyle söyle', 'söyler söyler'], 0, 'Both halves take -ye.', 'كلا الجزأين يأخذ ‎-ye.', { skill: 'aa', no: { 'söyle söyle': ['That shouts an order twice.', 'هذا أمر مكرر.'], 'söyler söyler': ['Not the aorist: -(y)A.', 'ليست صيغة ‎-r بل ‎-(y)A.'] } }]]] }
],
graded: [
  { h: ['1. How', '1. كيف'], ex: [['İşe yürüyerek gidiyorum.', 'I walk to work.', 'أذهب إلى العمل سيرًا.'], ['Bana gülerek baktı.', 'She looked at me with a laugh.', 'نظرت إليّ ضاحكة.'], ['Haritaya bakarak yolu bulduk.', 'We found the way by looking at the map.', 'وجدنا الطريق بالنظر إلى الخريطة.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Kitap okuyarak yüzme öğrenemezsin.', 'You can’t learn to swim by reading books.', 'لا يمكنك تعلم السباحة بقراءة الكتب.'], ['Türkçeyi ezberleyerek değil, konuşa konuşa öğrendim.', 'I learned Turkish not by memorising but by talking and talking.', 'تعلمت التركية لا بالحفظ بل بالكلام المستمر.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Bu parayı nasıl biriktirdin? — Az harcayarak.', 'How did you save this money? — By spending little.', 'كيف ادخرت هذا المال؟ — بالإنفاق القليل.'], ['Oraya yürüyerek gidebilir miyiz?', 'Can we go there on foot?', 'هل يمكننا الذهاب إلى هناك سيرًا؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Kira biraz yüksek.', 'The rent is a bit high.', 'الإيجار مرتفع قليلًا.'], ['— Ama konumu çok iyi, muhit de sakin.', 'But the location is very good, and the area is quiet.', 'لكن الموقع ممتاز والحي هادئ.'], ['— Peşin ödeyerek indirim alabilir miyim?', 'Can I get a discount by paying in advance?', 'هل أحصل على خصم بالدفع مقدمًا؟'], ['— Olabilir, ev sahibini arayarak sorayım.', 'Possibly; let me ask the owner by phone.', 'ممكن، سأسأل المالك هاتفيًا.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Babam yirmi yıl taksi şoförü olarak çalışarak bu evi aldı.', 'My father bought this house by working for twenty years as a taxi driver.', 'اشترى أبي هذا البيت بالعمل عشرين سنة سائق تاكسي.'], ['Kutuları taşıya taşıya kollarım ağrıdı ama gülerek devam ettik.', 'My arms ached from carrying box after box, but we went on laughing.', 'آلمتني ذراعاي من حمل الصناديق لكننا واصلنا ضاحكين.']] }
],
later: ['Anahtarı alınca Selin’i aradı. (When he got the key, he called Selin.) You meet it in the reading. The ending -(y)IncA comes in unit 6.', '‏Anahtarı alınca Selin’i aradı.‎ (عندما أخذ المفتاح اتصل بسيلين.) ستجدها في نص القراءة. واللاحقة ‎-(y)IncA تأتي في الوحدة 6.', [['al', 's', 'get', 'يأخذ'], ['ınca', 't', 'when', 'عندما']]],
coreNote: ['The words of a flat advert. Use them for your own home.', 'كلمات إعلانات البيوت. استخدمها لوصف بيتك.'],
core: [
  { h: ['The flat', 'البيت'], w: [['emlak', [['emlakçı', 'estate agent', 'سمسار عقارات']], [['emlak ofisi', 'an estate agency', 'مكتب عقاري']]], ['muhit', [['muhitimiz', 'our area', 'حيّنا']], [['nezih bir muhit', 'a respectable area', 'حي راقٍ']]], ['konum', [['konumu iyi', 'it’s well located', 'موقعه جيد']], [['merkezî konum', 'a central location', 'موقع مركزي']]], ['ısıtma', [['ısıtması', 'its heating', 'تدفئته']], [['yerden ısıtma', 'underfloor heating', 'تدفئة أرضية']]], ['ıslak', [['ıslaktı', 'it was wet', 'كان مبللًا']], [['ıslak duvar', 'a damp wall', 'جدار رطب']]]] },
  { h: ['Money', 'المال'], w: [['depozito', [['depozitoyu', 'the deposit', 'التأمين']], [['depozito vermek', 'to pay a deposit', 'دفع التأمين']]], ['pazarlık', [['pazarlıkla', 'by bargaining', 'بالمساومة']], [['pazarlık yapmak', 'to bargain', 'المساومة']]], ['harcamak', [['harcadım', 'I spent', 'أنفقت']], [['para harcamak', 'to spend money', 'إنفاق المال']]], ['bedel', [['bedeli', 'its price', 'ثمنه']], [['kira bedeli', 'the rent (formal)', 'قيمة الإيجار']]]] },
  { h: ['Moving', 'الانتقال'], w: [['boşaltmak', [['boşaltıyoruz', 'we’re emptying', 'نفرغ']], [['evi boşaltmak', 'to vacate the flat', 'إخلاء البيت']]], ['teslim etmek', [['teslim etti', 'handed over', 'سلّم']], [['anahtarı teslim etmek', 'to hand over the key', 'تسليم المفتاح']]], ['tercih etmek', [['tercih ederim', 'I prefer', 'أفضّل']], [['sessiz bir ev tercih etmek', 'to prefer a quiet flat', 'تفضيل بيت هادئ']]]] }
],
extra: [['yürüyerek', 'on foot', 'سيرًا'], ['peşin', 'in advance, cash down', 'مقدمًا'], ['indirim', 'discount', 'خصم'], ['ilk olarak', 'firstly', 'أولًا'], ['seve seve', 'gladly', 'بكل سرور'], ['bile bile', 'on purpose', 'عمدًا'], ['anlaşmak', 'to come to an agreement', 'يتفق'], ['biriktirmek', 'to save up', 'يدخر']],
guided: [
  ['match', [['koşarak', 'by running · ركضًا'], ['koşmadan', 'without running · دون ركض'], ['koşup', 'ran, and then · ركض ثم'], ['koşa koşa', 'running all the way · ركضًا طوال الطريق'], ['koşmadan önce', 'before running · قبل الركض']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['suf', 'Çocuk odaya ağla___ girdi.', 'yarak', ['yarak', 'arak', 'yerek', 'yıp'], 'ağla ends in a: y + arak.', 'تنتهي ağla بـ a: ‏y + arak.', { stem: 'ağla', skill: 'arak', hint: ['How did the child come in?', 'كيف دخل الطفل؟'], see: ['Koşarak geldi.', 'He came running.', 'جاء راكضًا.'], no: { 'yıp': ['First cry, then come in? We want “how”.', 'بكى ثم دخل؟ نريد «كيف».'] } }],
  ['mc', 'Emre yazın plajda cankurtaran ___ çalıştı.', ['olarak', 'gibi', 'olup'], 0, 'That was his job.', 'كان ذلك عمله.', { skill: 'olarak', hint: ['Was it his real job?', 'هل كان عمله الحقيقي؟'], no: { 'gibi': ['Then he only looked like one.', 'عندها كان يشبهه فقط.'], 'olup': ['olup is “became, and then”.', '‏olup «صار ثم».'] } }],
  ['order', 'Türkçeyi dizi izleyerek öğrendim.', 'I learned Turkish by watching series.', 'تعلمت التركية بمشاهدة المسلسلات.', { hint: ['What, how, verb.', 'ماذا، كيف، ثم الفعل.'] }],
  ['b1-a-a', ['fill', 'Sora ___ adresi bulduk.', 'sora', 'the same again', 'sora sora: by asking and asking.', '‏sora sora: بالسؤال المتكرر.', { skill: 'aa', hint: ['Repeat the word.', 'كرر الكلمة.'] }]],
  ['mc', 'Kapıyı ___ odaya girdi, sonra oturdu. (She knocked, then went in.)', ['çalıp', 'çala çala', 'çalmadan'], 0, 'First one, then the other: -ıp.', 'فعل ثم آخر: ‎-ıp.', { pr: 'طرقت الباب ثم دخلت: ‏Kapıyı ___ odaya girdi, sonra oturdu.', skill: 'arak', hint: ['Is it “how” or “and then”?', 'هل هي «كيف» أم «ثم»؟'], no: { 'çala çala': ['Knocking again and again while walking in?', 'تطرق مرارًا وهي تدخل؟'], 'çalmadan': ['That is “without knocking”.', 'هذه «دون أن تطرق».'] } }],
  ['suf', 'Faturayı üçe böl___ ödüyoruz.', 'erek', ['erek', 'arak', 'yerek', 'ip'], 'böl: ö.', 'böl: حركة ö.', { stem: 'böl', skill: 'arak', hint: ['How do three flatmates pay?', 'كيف يدفع ثلاثة شركاء في السكن؟'], no: { 'ip': ['Wrong vowel for that ending too (bölüp), and the question is “how”.', 'حركة تلك اللاحقة خطأ أيضًا (‏bölüp)، والسؤال «كيف».'] } }],
  ['b1-a-a', ['mc', 'Bana yardım eder misin? — ___!', ['Seve seve', 'Bile bile', 'Güle güle'], 0, 'gladly.', 'بكل سرور.', { skill: 'aa', hint: ['A warm yes.', 'موافقة دافئة.'], no: { 'Bile bile': ['That is “on purpose”.', 'هذه «عمدًا».'], 'Güle güle': ['You say that to somebody who leaves.', 'تقولها لمن يغادر.'] } }]]
],
practice: [
  ['fill', 'Müzik dinle___ ders çalışıyorum.', 'yerek', 'how?', 'dinle ends in a vowel.', 'تنتهي dinle بحركة.', { stem: 'dinle', skill: 'arak' }],
  ['fill', 'Otobüs yoktu, eve yürü___ döndük.', 'yerek', 'how?', 'yürü ends in ü.', 'تنتهي yürü بـ ü.', { stem: 'yürü', skill: 'arak' }],
  ['do', 'Join them: how did he say it?', 'اربطهما: كيف قالها؟', 'Güldü. “Tamam” dedi.', 'Gülerek “Tamam” dedi.', 'gül + erek.', 'gül + erek.', { skill: 'arak' }],
  ['do', 'Join them: how did you find a job?', 'اربطهما: كيف وجدت عملًا؟', 'İlanlara baktım. İş buldum.', 'İlanlara bakarak iş buldum.|Ben ilanlara bakarak iş buldum.', 'bak + arak.', 'bak + arak.', { skill: 'arak' }],
  ['tr', 'I work as a teacher.', 'أعمل معلمًا.', 'Öğretmen olarak çalışıyorum.|Ben öğretmen olarak çalışıyorum.', { skill: 'olarak' }],
  ['tr', 'We went on foot.', 'ذهبنا سيرًا.', 'Yürüyerek gittik.|Biz yürüyerek gittik.', { skill: 'arak' }],
  ['b1-a-a', ['do', 'Make it livelier: again and again', 'اجعلها أكثر حيوية: مرارًا', 'Bekleyerek yoruldum.', 'Bekleye bekleye yoruldum.', 'bekleye bekleye.', '‏bekleye bekleye.', { skill: 'aa' }]],
  ['fix', 'Koşarakım geldim.', 'Koşarak geldim.', 'No person on -arak.', 'لا ضمير على ‎-arak.', { skill: 'arak' }],
  ['fix', 'Hediye gibi bana bir kitap verdi. (it was a present)', 'Hediye olarak bana bir kitap verdi.|Bana hediye olarak bir kitap verdi.', 'It was a present: olarak.', 'كانت هدية فعلًا: ‏olarak.', { skill: 'olarak' }],
  ['b1-a-a', ['fix', 'Yaz yaz öğrendim.', 'Yaza yaza öğrendim.', 'Both take -a.', 'كلاهما يأخذ ‎-a.', { skill: 'aa' }]],
  ['build', 'biz / az / harca- / para biriktir- (geçmiş)', 'Az harcayarak para biriktirdik.|Biz az harcayarak para biriktirdik.', 'Say how you saved money.', 'قل كيف ادخرتم المال.', { skill: 'arak' }]
],
dictation: [['İşe yürüyerek gidiyorum.', 'I walk to work.', 'أذهب إلى العمل سيرًا.'], ['Garson olarak çalışıyor.', 'He works as a waiter.', 'يعمل نادلًا.'], ['Konuşa konuşa anlaştık.', 'We came to an agreement by talking.', 'اتفقنا بالحديث.']],
readMore: [
  ['mc', 'What matters most to Yusuf in the end?', [['the view', 'الإطلالة'], ['the lift', 'المصعد'], ['the furniture', 'الأثاث']], 0, '“Ama denizim var!”', '«Ama denizim var!»', { plain: true, pr: 'ما الأهم ليوسف في النهاية؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', 'How was the rent lowered?', [['by talking it over', 'بالتفاوض'], ['by paying a year in advance', 'بدفع سنة مقدمًا'], ['by repairing the walls', 'بإصلاح الجدران']], 0, '“Konuşa konuşa on altı bine anlaştılar.”', '«Konuşa konuşa on altı bine anlaştılar.»', { plain: true, pr: 'كيف انخفض الإيجار؟', ask: ['Detail', 'تفصيل'] }]
],
summary: { task: ['Close the text. Compare the three flats in one sentence each, then say how Yusuf got his.', 'أغلق النص. قارن بين البيوت الثلاثة بجملة لكل منها ثم قل كيف حصل يوسف على بيته.'], model: 'Birinci ev iyi bir muhitteydi ama pahalıydı. İkinci ev ucuzdu ama karanlık ve ıslaktı. Üçüncü evde asansör yoktu ama manzarası çok güzeldi. Yusuf pazarlık yaparak üçüncü evi tuttu.' },
mission: { title: ['How I found my home', 'كيف وجدت بيتي'], task: ['Tell how you found your present home, or how you would look for one. Aloud first, then in writing.', 'احكِ كيف وجدت بيتك الحالي أو كيف تبحث عن بيت. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['How you searched: two sentences with -(y)ArAk', 'كيف بحثت: جملتان بـ ‎-(y)ArAk'], ['A flat you did not take, and why', 'بيت لم تأخذه ولماذا'], ['How you got there: yürüyerek, otobüsle …', 'كيف وصلت: ‏yürüyerek, otobüsle …'], ['The money: rent, deposit, bargaining', 'المال: الإيجار والتأمين والمساومة'], ['What you like about it', 'ما يعجبك فيه']],
  model: 'Evimi ilanlara bakarak değil, komşulara sorarak buldum. İlk ev çok ucuzdu ama duvarları ıslaktı, bu yüzden tutmadım. Sonra bir arkadaşım beni aradı. Yağmurda koşa koşa gittim ve evi hemen sevdim. Depozito olarak iki kira istediler. Pazarlık yaparak bir kiraya düşürdüm. Ev küçük ama okula yürüyerek beş dakika. En çok mutfağını seviyorum.' },
aloud: ['Yürüyerek kaç dakika?', 'Depozitoyu ikiye bölerek ödeyebilir miyim?', 'Garson olarak çalışıyorum.', 'Konuşa konuşa öğrendim.'],
auto: { min: 50, need: [['any', 2, 'arak|erek|yarak|yerek|olarak', '-(y)ArAk twice', '‎-(y)ArAk مرتين'], ['any', 1, 'çünkü|bu yüzden', 'çünkü, bu yüzden', 'çünkü, bu yüzden']] },
slips: [
  { who: 'ar', bad: 'Koşarak ben geldi.', good: 'Koşarak geldim.', why: ['Like the Arabic “rākiḍan”: one word, and the person stays on the last verb.', 'مثل «راكضًا»: كلمة واحدة، والضمير على الفعل الأخير.'] },
  { who: 'en', bad: 'Bir öğretmen gibi çalışıyorum. (it is my job)', good: 'Öğretmen olarak çalışıyorum.', why: ['“As” for a real role is olarak.', 'للصفة الحقيقية نستخدم olarak.'] },
  { who: 'all', bad: 'dinlerek, yürürek', good: 'dinleyerek, yürüyerek', why: ['After a vowel: y.', 'بعد حركة: ‏y.'] },
  { who: 'all', bad: 'Ben çalışarak o uyudu.', good: 'Ben çalıştım, o uyudu.', why: ['-ArAk needs one person for both verbs.', '‎-ArAk تحتاج شخصًا واحدًا للفعلين.'] }
],
test: [
  ['suf', 'Annem telefonda bağır___ konuşuyor.', 'arak', ['arak', 'erek', 'yarak', 'ip'], 'bağır: ı.', 'bağır: حركة ı.', { stem: 'bağır', skill: 'arak' }],
  ['suf', 'Söze özür dile___ başladım.', 'yerek', ['yerek', 'yarak', 'erek', 'meden'], 'dile ends in e.', 'تنتهي dile بـ e.', { stem: 'dile', skill: 'arak' }],
  ['mc', 'Bu odayı ofis ___ kullanıyorum.', ['olarak', 'gibi', 'olup'], 0, 'as an office.', 'كمكتب.', { skill: 'olarak' }],
  ['mc', 'Ellerini ___ sofraya oturdu, sonra yedi.', ['yıkayıp', 'yıkaya yıkaya', 'yıkamadan'], 0, 'First, then: -ıp.', 'أولًا ثم: ‎-ıp.', { skill: 'arak' }],
  ['b1-a-a', ['mc', 'Bardağı ___ kırdı, çok kızdım!', ['bile bile', 'seve seve', 'güle güle'], 0, 'On purpose.', 'عمدًا.', { skill: 'aa' }]],
  ['do', 'Join them: how did she learn?', 'اربطهما: كيف تعلمت؟', 'Şarkı dinledi. Türkçe öğrendi.', 'Şarkı dinleyerek Türkçe öğrendi.|O şarkı dinleyerek Türkçe öğrendi.', 'dinle + yerek.', 'dinle + yerek.', { skill: 'arak' }],
  ['tr', 'He answered laughing.', 'أجاب ضاحكًا.', 'Gülerek cevap verdi.|O gülerek cevap verdi.', { skill: 'arak' }],
  ['tr', 'We paid two rents as a deposit.', 'دفعنا إيجارين كتأمين.', 'Depozito olarak iki kira ödedik.|Depozito olarak iki kira verdik.|İki kira depozito olarak ödedik.', { skill: 'olarak' }],
  ['fix', 'İnternetten arayarakız ev bulduk.', 'İnternetten arayarak ev bulduk.', 'Nothing after -arak.', 'لا شيء بعد ‎-arak.', { skill: 'arak' }],
  ['b1-a-a', ['fix', 'Gez geze yorulduk.', 'Geze geze yorulduk.', 'Both halves take -e.', 'كلا الجزأين يأخذ ‎-e.', { skill: 'aa' }]]
],
recall: [['He came running.', 'جاء راكضًا.', 'Koşarak geldi.'], ['How many minutes on foot?', 'كم دقيقة سيرًا؟', 'Yürüyerek kaç dakika?'], ['I work as a waiter.', 'أعمل نادلًا.', 'Garson olarak çalışıyorum.'], ['I learned it by watching series.', 'تعلمتها بمشاهدة المسلسلات.', 'Dizi izleyerek öğrendim.'], ['by talking and talking', 'بالكلام المستمر', 'konuşa konuşa'], ['Gladly!', 'بكل سرور!', 'Seve seve!'], ['Can I pay the deposit in two parts?', 'هل أستطيع دفع التأمين على دفعتين؟', 'Depozitoyu ikiye bölerek ödeyebilir miyim?']],
skills: { arak: ['how: -(y)ArAk', 'كيف: ‎-(y)ArAk'], olarak: ['as: olarak', 'بصفة: olarak'], aa: ['again and again', 'مرارًا'] }
});
