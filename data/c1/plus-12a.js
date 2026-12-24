/* C1 · 12A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-12a', {
tag: 'c1-mislik', min: 85, sittings: 3,
can: [['Say “I have done it before”: yapmışlığım var', 'أن تقول «سبق لي أن فعلت»: ‏yapmışlığım var'], ['Say “I never see him these days”', 'أن تقول «لا أراه هذه الأيام أبدًا»'], ['Say “there are times when …”', 'أن تقول «يحدث أحيانًا أن …»'], ['Compare two reports of one event', 'أن تقارن خبرين عن حدث واحد']],
warm: [
  ['c1-imali-mi', ['mc', '“Seni hiç unutur muyum?” Yani …', ['Unutmam.', 'Unuturum.', 'Unuttum.'], 0, 'positive question, strong no', 'سؤال مثبت، «لا» قوية']],
  ['c1-degil-degil', ['fill', 'Seni anlamıyor değil___. (ben)', 'im', 'person, ben', 'değil-im.', 'değil-im.', { stem: 'değil' }]],
  ['c1-olmak', ['tr', 'By tomorrow I will have finished. (yarına kadar, bitirmek)', 'سأكون قد انتهيت بحلول الغد.', 'Yarına kadar bitirmiş olacağım.|Yarına kadar bitirmiş olurum.']]
],
intro: {
  title: 'Hiç yalan söylemişliğim yok', en: 'I have never told a lie', ar: 'لم يسبق لي أن كذبت',
  scene: ['Yusuf is applying for a job at a small newspaper. The editor is asking questions.', 'يتقدم يوسف لوظيفة في جريدة صغيرة. ورئيسة التحرير تطرح الأسئلة.'],
  lines: [
    ['Müdür', 'Daha önce gazetede çalışmışlığınız var mı?', 'Have you ever worked for a newspaper before?', 'هل سبق لك أن عملت في جريدة؟'],
    ['Yusuf', 'Var. Üç yıl gazete dağıttım.', 'I have. I delivered papers for three years.', 'نعم. وزّعت الجرائد ثلاث سنوات.'],
    ['Müdür', 'Hiç geç kaldığınız oldu mu?', 'Were there times when you were late?', 'وهل حدث أن تأخرت؟'],
    ['Yusuf', 'Hayır. Hiç yalan söylemişliğim de yok.', 'No. And I have never told a lie either.', 'لا. ولم يسبق لي أن كذبت أيضًا.'],
    ['Müdür', 'Görüşmemiz dokuzdaydı. Saat on.', 'Our interview was at nine. It’s ten.', 'كان موعد مقابلتنا في التاسعة. والساعة الآن العاشرة.'],
    ['Yusuf', '… Bazen saati unuttuğum oluyor.', '… There are times when I forget the time.', '… يحدث أحيانًا أن أنسى الوقت.'],
    ['Müdür', 'Dürüst bir cevap. Yarın başlıyorsunuz. Dokuzda!', 'An honest answer. You start tomorrow. At nine!', 'جواب صادق. تبدأ غدًا. في التاسعة!']
  ],
  notice: [
    ['mc', '“Çalışmışlığınız var mı?” What does she ask about?', [['his experience', 'خبرته'], ['his plans', 'خططه'], ['his salary', 'راتبه']], 0, 'Has it ever happened?', 'هل حدث ذلك من قبل؟', { plain: true, pr: '\u200e“Çalışmışlığınız var mı?”\u200e عمّ تسأل؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Yusuf görüşmeye kaçta gelmiş?', ['Onda', 'Dokuzda', 'Üçte'], 0, '“Saat on.” An hour late.', '«Saat on.» متأخر ساعة.']
  ]
},
rules: [
  { h: ['Experience: -mIşlIk + my + var', 'الخبرة: ‏‎-mIşlIk + ملكية + ‏var'],
    p: [['Gazetede çalışmışlığım var: I have worked on a newspaper (once, some time). The person is a possessive: -ım, -ın, -ı …; k turns into ğ.', '‏Gazetede çalışmışlığım var: سبق لي أن عملت في جريدة. والشخص لاحقة ملكية: ‎-ım, -ın, -ı …؛ و k تصبح ğ.']],
    parts: [[[['yap', 's', 'do', 'يفعل'], ['mış', 't', 'done', 'ماضٍ'], ['lığ', 'n', '-ness', 'مصدر'], ['ım', 'o', 'my', 'ـي']], 'yapmışlığım (var): I have done it before', '‏yapmışlığım (var): سبق لي أن فعلته']],
    pair: [['Bu yemeği yaptım.', 'I made this dish. (one time, a fact)', 'أعددت هذا الطبق. (واقعة)'], ['Bu yemeği yapmışlığım var.', 'I have made this dish before. (I know how)', 'سبق لي أن أعددت هذا الطبق. (لدي خبرة)']],
    check: [['mc', 'Senin hiç çadırda ___ var mı?', ['kalmışlığın', 'kalmışlık', 'kalmışlığım'], 0, 'senin: -ın.', '‏senin: ‎-ın للمخاطب.', { skill: 'exp', no: { 'kalmışlık': ['The person is missing.', 'الشخص ناقص.'], 'kalmışlığım': ['That is my experience.', 'هذه خبرتي أنا.'] } }]] },
  { h: ['Never: -mIşlIk … yok', 'أبدًا: ‏‎-mIşlIk … yok'],
    p: [['Hiç geç kalmışlığı yok: she has never been late. It says more about the person than geç kalmadı.', '‏Hiç geç kalmışlığı yok: لم يسبق لها أن تأخرت. وهي تصف الشخص أكثر من geç kalmadı.']],
    check: [['mc', '“Kavga etmişliğimiz yok.” Yani …', ['Hiç kavga etmedik.', 'Dün kavga ettik.', 'Sık sık kavga ederiz.'], 0, 'never, as long as we have known each other', 'أبدًا منذ تعارفنا', { skill: 'exp', no: { 'Dün kavga ettik.': ['yok = never.', '‏yok = أبدًا.'], 'Sık sık kavga ederiz.': ['The opposite.', 'العكس.'] } }]] },
  { h: ['Not at all these days: -DIğI yok', 'لا يحدث إطلاقًا: ‏‎-DIğI yok'],
    p: [['Onu gördüğüm yok: I never see him. Haber izlediğim yok: I don’t watch any news. A little complaint is often hidden in it.', '‏Onu gördüğüm yok: لا أراه أبدًا. ‏Haber izlediğim yok: لا أتابع أي أخبار. وغالبًا فيها شكوى خفيفة.']],
    check: [['mc', 'Telefonu hep kapalı, bizi ___ yok.', ['aradığı', 'aramışı', 'arayan'], 0, 'He never calls.', 'لا يتصل أبدًا.', { skill: 'time', no: { 'aramışı': ['No such form.', 'لا توجد صيغة كهذه.'], 'arayan': ['bizi arayan yok = nobody calls us.', '‏bizi arayan yok = لا أحد يتصل بنا.'] } }]] },
  { h: ['Now and then: -DIğI oluyor', 'أحيانًا: ‏‎-DIğI oluyor'],
    p: [['Telefonu evde unuttuğum oluyor: it happens that I forget it. Past: unuttuğum oldu / olurdu. Question: Hiç pişman olduğun oldu mu?', '‏Telefonu evde unuttuğum oluyor: يحدث أن أنساه. ماضٍ: ‏unuttuğum oldu / olurdu. سؤال: ‏Hiç pişman olduğun oldu mu?']],
    check: [['mc', 'Bazen bütün gün konuşmadığım ___.', ['oluyor', 'yapıyor', 'var mı'], 0, 'It happens now and then.', 'يحدث ذلك أحيانًا.', { skill: 'time', no: { 'yapıyor': ['The verb is olmak.', 'الفعل olmak.'], 'var mı': ['That is a question.', 'هذا سؤال.'] } }]] },
  { h: ['Reading the news twice', 'قراءة الخبر مرتين'],
    p: [['Who says it? How many? Since when? Compare “Üç ölü” and “Dört yaralı, ölü yok”. Signals of caution: iddiaya göre, henüz doğrulanmadı.', 'مَن يقول؟ كم؟ منذ متى؟ قارن “Üç ölü” و “Dört yaralı, ölü yok”. إشارات الحذر: ‏iddiaya göre, henüz doğrulanmadı.']],
    check: [['mc', 'Hangi cümle daha dikkatli?', ['Haber henüz doğrulanmadı.', 'Herkes biliyor!', 'Şok gelişme!'], 0, 'not confirmed yet', 'لم يتأكد بعد', { skill: 'time', no: { 'Herkes biliyor!': ['Who is everybody?', 'مَن هم الجميع؟'], 'Şok gelişme!': ['It wants a click.', 'يريد نقرة.'] } }]] }
],
graded: [
  { h: ['1. I have, I haven’t', '1. سبق لي، لم يسبق لي'], ex: [['Bu yemeği yapmışlığım var.', 'I have made this dish before.', 'سبق لي أن أعددت هذا الطبق.'], ['Hiç uçağa binmişliğim yok.', 'I have never been on a plane.', 'لم يسبق لي أن ركبت طائرة.']] },
  { h: ['2. Not at all lately', '2. لا يحدث مؤخرًا'], ex: [['Onu gördüğüm yok.', 'I never see him.', 'لا أراه أبدًا.'], ['Bu aralar kitap okuduğum yok.', 'I’m not reading any books these days.', 'لا أقرأ أي كتب هذه الأيام.']] },
  { h: ['3. Now and then', '3. أحيانًا'], ex: [['Telefonu evde unuttuğum oluyor.', 'There are times when I forget the phone at home.', 'يحدث أحيانًا أن أنسى الهاتف في البيت.'], ['Hiç pişman olduğun oldu mu?', 'Have there been times when you were sorry?', 'هل حدث أن ندمت؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Araba kullanmışlığın var mı?', 'Have you ever driven a car?', 'هل سبق لك أن قدت سيارة؟'], ['— Var tabii.', 'Of course I have.', 'طبعًا.'], ['— Kaza yaptığın oldu mu?', 'Were there ever any accidents?', 'وهل حدث أن وقع حادث؟'], ['— O da var tabii.', 'Of course, that too.', 'وهذا أيضًا طبعًا.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Kırk altı yıldır haftada iki gün çıkan bu gazetenin bir sayı bile atlamışlığı yok.', 'This paper, which has come out twice a week for forty-six years, has never skipped a single issue.', 'هذه الجريدة التي تصدر يومين في الأسبوع منذ ستة وأربعين عامًا لم يسبق لها أن تخطّت عددًا واحدًا.'], ['Naciye Hanım’ın, hiçbir şey yazmadan bir saat beklediği olur; çünkü ilk olmak için bir kez koşmuşluğu var.', 'There are times when Naciye waits an hour without writing anything, because once in her life she ran in order to be first.', 'يحدث أن تنتظر السيدة ناجية ساعة دون أن تكتب شيئًا، لأنه سبق لها أن ركضت مرة لتكون الأولى.']] }
],
coreNote: ['Media words first. mecra, basmakalıp, zamane, karmaşa: just recognise them.', 'كلمات الإعلام أولًا. أما mecra, basmakalıp, zamane, karmaşa فيكفي أن تتعرف عليها.'],
core: [
  { h: ['In the newspaper', 'في الجريدة'], w: [['manşet', [['manşette', 'in the headline', 'في العنوان الرئيسي']], [['manşet atmak', 'to run a headline', 'وضع عنوان رئيسي']]], ['gündem', [['gündemde', 'in the news', 'على جدول الأخبار']], [['günün gündemi', 'the news of the day', 'أبرز ما في اليوم']]], ['alıntı', [['alıntılar', 'quotations', 'اقتباسات']], [['kitaptan bir alıntı', 'a quotation from the book', 'اقتباس من الكتاب']]], ['yerel', [['yerel gazete', 'the local paper', 'الجريدة المحلية']], [['yerel haberler', 'local news', 'الأخبار المحلية']]], ['küresel', [['küresel haber', 'global news', 'خبر عالمي']], [['küresel bir sorun', 'a global problem', 'مشكلة عالمية']]], ['bulgu', [['bulgular', 'findings', 'نتائج']], [['raporun bulguları', 'the findings of the report', 'نتائج التقرير']]]] },
  { h: ['People', 'الناس'], w: [['kuşak', [['kuşaklar', 'generations', 'أجيال']], [['genç kuşak', 'the young generation', 'الجيل الشاب']]], ['kitle', [['kitleler', 'the masses', 'الجماهير']], [['hedef kitle', 'the target group', 'الجمهور المستهدف']]], ['eleştirmen', [['eleştirmenler', 'critics', 'نقاد']], [['film eleştirmeni', 'a film critic', 'ناقد سينمائي']]]] },
  { h: ['Verbs', 'أفعال'], w: [['kıyaslamak', [['kıyasladı', 'he compared', 'قارن']], [['iki haberi kıyaslamak', 'to compare two reports', 'مقارنة خبرين']]], ['aktarmak', [['aktardı', 'he passed it on', 'نقله']], [['bilgi aktarmak', 'to pass on information', 'نقل المعلومات']]], ['gözler önüne sermek', [['gözler önüne serdi', 'it laid bare', 'كشف للعيان']], [['gerçeği gözler önüne sermek', 'to lay the truth bare', 'كشف الحقيقة للعيان']]]] }
],
extra: [['haber', 'news', 'خبر'], ['kaynak', 'source', 'مصدر'], ['doğrulamak', 'to confirm', 'يؤكد صحة'], ['iddiaya göre', 'allegedly', 'حسب الادعاء'], ['yaymak', 'to spread', 'ينشر'], ['başlık', 'title', 'عنوان'], ['muhabir', 'reporter', 'مراسل'], ['yanlış haber', 'false news', 'خبر كاذب']],
guided: [
  ['match', [['görmüşlüğüm var', 'I have seen it before · سبق لي أن رأيته'], ['görmüşlüğüm yok', 'I have never seen it · لم يسبق لي أن رأيته'], ['gördüğüm yok', 'I never see it now · لا أراه الآن أبدًا'], ['gördüğüm oluyor', 'I see it now and then · أراه أحيانًا'], ['görmemişliğim yok', 'I have seen it all right! · رأيته فعلًا!']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['fill', 'Benim bu yolda kaybolmuşlu___ var.', 'ğum', 'possessive, ben', 'kaybolmuşluğ-um.', '‏kaybolmuşluğ-um.', { stem: 'kaybolmuşlu', skill: 'exp', hint: ['k softens, then “my”.', 'تلين k ثم «ـي».'] }],
  ['mc', 'Çok dikkatlidir, hiç yanlış haber ___ yok.', ['yazmışlığı', 'yazdığı mı', 'yazmış'], 0, 'never in his life', 'أبدًا في حياته', { skill: 'exp', hint: ['It is about a whole career.', 'الكلام عن مسيرة كاملة.'], see: ['Hiç uçağa binmişliğim yok.', 'I have never been on a plane.', 'لم يسبق لي أن ركبت طائرة.'], no: { 'yazdığı mı': ['mı makes it a question.', '‏mı تجعلها سؤالًا.'], 'yazmış': ['It needs -lIk and a possessive.', 'تحتاج ‎-lIk وملكية.'] } }],
  ['order', 'Bu kadar uzun süre beklemişliğim yok.', 'I have never waited so long.', 'لم يسبق لي أن انتظرت كل هذا الوقت.', { hint: ['The time stands before the verb.', 'المدة قبل الفعل.'] }],
  ['fill', 'Onun bize yazdı___ yok, merak ediyorum.', 'ğı', 'possessive, o', 'yazdığ-ı yok.', '‏yazdığ-ı yok.', { stem: 'yazdı', skill: 'time', hint: ['onun: the third person', '‏onun: الغائب'] }],
  ['mc', '“Akşamları ağladığım oluyor.” Yani …', ['Bazen ağlıyorum.', 'Hiç ağlamıyorum.', 'Her akşam ağlıyorum.'], 0, 'now and then', 'أحيانًا', { skill: 'time', hint: ['It happens.', 'يحدث.'], no: { 'Hiç ağlamıyorum.': ['That is ağladığım yok.', 'هذه ağladığım yok.'], 'Her akşam ağlıyorum.': ['Not so often.', 'ليس بهذه الكثرة.'] } }],
  ['fill', 'Bizim komşularla kavga etmişli___ yok.', 'ğimiz', 'possessive, biz', 'etmişliğ-imiz.', 'etmişliğ-imiz.', { stem: 'etmişli', skill: 'exp', hint: ['bizim: “our”', '‏bizim: «ـنا»'] }],
  ['mc', 'Hangi haber daha güvenilir?', ['Kaynağı ve saati yazılı olan', 'En çok paylaşılan', 'Başlığı en büyük olan'], 0, 'Who says it, and when?', 'مَن يقول ومتى؟', { skill: 'time', hint: ['What would Naciye ask?', 'ماذا كانت ناجية ستسأل؟'], no: { 'En çok paylaşılan': ['False news is shared faster.', 'الخبر الكاذب ينتشر أسرع.'], 'Başlığı en büyük olan': ['A big headline proves nothing.', 'العنوان الكبير لا يثبت شيئًا.'] } }]
],
practice: [
  ['do', 'Say it as experience: -mIşlIğIm var', 'قلها كخبرة', 'Daha önce radyoda çalıştım.', 'Radyoda çalışmışlığım var.|Daha önce radyoda çalışmışlığım var.|Benim radyoda çalışmışlığım var.', 'çalışmışlığım var.', '‏çalışmışlığım var.', { skill: 'exp' }],
  ['do', 'Say “never”: -mIşlIğI yok', 'قل «أبدًا»', 'O hiç yalan söylemedi.', 'Onun hiç yalan söylemişliği yok.|Hiç yalan söylemişliği yok.', 'söylemişliği yok.', '‏söylemişliği yok.', { skill: 'exp' }],
  ['do', 'Say it with -DIğI oluyor', 'قلها بـ ‎-DIğI oluyor', 'Bazen kahvaltı etmiyorum.', 'Kahvaltı etmediğim oluyor.|Bazen kahvaltı etmediğim oluyor.', 'etmediğim oluyor.', '‏etmediğim oluyor.', { skill: 'time' }],
  ['fill', 'Sizin hiç yurt dışında yaşamışlı___ var mı?', 'ğınız', 'possessive, siz', 'yaşamışlığ-ınız.', 'yaşamışlığ-ınız.', { stem: 'yaşamışlı', skill: 'exp' }],
  ['fill', 'Bu aralar televizyon izledi___ yok. (ben)', 'ğim', 'possessive, ben', 'izlediğ-im yok.', '‏izlediğ-im yok.', { stem: 'izledi', skill: 'time' }],
  ['tr', 'I have been to Ankara before. (-mIşlIk)', 'سبق لي أن ذهبت إلى أنقرة.', 'Ankara’ya gitmişliğim var.|Benim Ankara’ya gitmişliğim var.|Daha önce Ankara’ya gitmişliğim var.', { skill: 'exp' }],
  ['tr', 'I never see him. (-DIğI yok)', 'لا أراه أبدًا.', 'Onu gördüğüm yok.|Benim onu gördüğüm yok.|Onu hiç gördüğüm yok.', { skill: 'time' }],
  ['tr', 'There are times when I forget the phone at home.', 'يحدث أحيانًا أن أنسى الهاتف في البيت.', 'Telefonu evde unuttuğum oluyor.|Bazen telefonu evde unuttuğum oluyor.|Telefonumu evde unuttuğum oluyor.|Bazen telefonumu evde unuttuğum oluyor.', { skill: 'time' }],
  ['fix', 'Benim deveye binmişlik var.', 'Benim deveye binmişliğim var.', 'Add the possessive.', 'أضف الملكية.', { skill: 'exp' }],
  ['fix', 'Ben onu gördüm yok.', 'Benim onu gördüğüm yok.|Onu gördüğüm yok.', 'gördüğ-üm yok.', '‏gördüğ-üm yok.', { skill: 'time' }],
  ['build', 'sen / hiç / dağ / kaybol- / var / mI (-mIşlIk)', 'Senin hiç dağda kaybolmuşluğun var mı?|Hiç dağda kaybolmuşluğun var mı?', 'Ask a friend about an adventure.', 'اسأل صديقًا عن مغامرة.', { skill: 'exp' }]
],
dictation: [['Bu yemeği yapmışlığım var.', 'I have made this dish before.', 'سبق لي أن أعددت هذا الطبق.'], ['Onu bir aydır gördüğüm yok.', 'I haven’t seen him at all for a month.', 'لا أراه أبدًا منذ شهر.'], ['Bazen adımı bile unuttuğum oluyor.', 'There are times when I even forget my own name.', 'يحدث أحيانًا أن أنسى حتى اسمي.']],
readMore: [
  ['mc', 'Why did Naciye wait for an hour?', [['She wanted to check before writing', 'أرادت أن تتحقق قبل الكتابة'], ['She was asleep', 'كانت نائمة'], ['The internet was down', 'كان الإنترنت مقطوعًا']], 0, 'She walked there, asked the doctor, counted twice.', 'مشت إلى هناك وسألت الطبيب وعدّت مرتين.', { plain: true, pr: 'لماذا انتظرت ناجية ساعة؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'What does the list of mistakes on the front page say about the paper?', [['It takes the truth seriously, even about a dog', 'تأخذ الحقيقة بجدية حتى في شأن كلب'], ['It is a bad paper', 'هي جريدة سيئة'], ['It has nothing else to print', 'ليس لديها ما تنشره']], 0, '“Doğrusu Paşa’dır.”', '«Doğrusu Paşa’dır.» والصواب: باشا.', { plain: true, pr: 'ماذا تقول قائمة الأخطاء في الصفحة الأولى عن الجريدة؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. The paper, its headlines, the explosion, Naciye’s hour, the reporter. Use -mIşlIğI once.', 'أغلق النص. الجريدة، عناوينها، الانفجار، ساعة ناجية، المراسلة. استخدم ‎-mIşlIğI مرة.'], model: '“Körfez Postası”nı üç kişi yapar ve gazetenin bir sayı atlamışlığı yoktur. Fabrikada patlama olunca telefonlara yanlış haberler düştü. Naciye Hanım bir saat hiçbir şey yazmadı, gidip kendi gözüyle gördü. Çünkü yıllar önce ilk olmak için acele etmişliği vardı. Genç muhabir bundan etkilendi, şehirdeki işini bırakıp bu gazeteye geldi.' },
mission: { title: ['What I heard this week', 'ما سمعته هذا الأسبوع'], task: ['Tell one piece of news you believed and that was wrong (true or invented). Aloud in a minute, then as a short report with a source.', 'احكِ خبرًا صدّقته وكان خطأ (حقيقي أو متخيل). بصوت عالٍ في دقيقة ثم كتقرير قصير مع مصدر.'],
  steps: [['Your habit: -DIğIm oluyor / yok', 'عادتك: ‎-DIğIm oluyor / yok'], ['What you heard, and from whom', 'ماذا سمعت وممّن'], ['What it was really like', 'كيف كان في الحقيقة'], ['Your experience: -mIşlIğIm var', 'خبرتك: ‎-mIşlIğIm var'], ['One rule for next time', 'قاعدة للمرة القادمة']],
  model: 'Haberi yalnızca başlığından okuduğum oluyor, itiraf ediyorum. Geçen salı kuzenim bana şunu yolladı: “Yarın bütün şehirde su kesilecek, üç gün!” Hemen küveti doldurdum, on iki komşuya aktardım. Komşular da küvetlerini doldurdu. Akşam mahallede gerçekten su kalmadı, çünkü hepimiz aynı anda musluğu açmıştık. Belediyenin sayfasına ancak o zaman baktım: Haber başka bir şehirdenmiş, üstelik iki yıl önceymiş. Böylece bir yanlış haberi kendi ellerimle doğru yapmışlığım var. Şimdi yeni bir kuralım var: Bir haberi paylaşmadan önce iki şeye bakıyorum, tarihine ve nereden geldiğine. Kuzenimin mesajlarına ise üç şeye bakıyorum; üçüncüsü, kuzenimden gelip gelmediği.' },
aloud: ['Bu yemeği yapmışlığım var.', 'Hiç yalan söylemişliği yok.', 'Onu gördüğüm yok.', 'Telefonu evde unuttuğum oluyor.'],
auto: { min: 65, need: [['in', 1, 'mışlığ|mişliğ|muşluğ|müşlüğ', '-mIşlIğI', '‎-mIşlIğI: سبق أن'], ['any', 1, 'oluyor|olur|oldu|yok|olurdu', '… -DIğIm oluyor / yok', '‏… ‎-DIğIm oluyor / yok: يحدث / لا']] },
slips: [
  { who: 'ar', bad: 'Bana daha önce gitmek oldu.', good: 'Gitmişliğim var.', why: ['“Sabaqa lī an …” is one long word plus var.', '«سبق لي أن …» هي كلمة طويلة واحدة مع var.'] },
  { who: 'en', bad: 'Ben gitmişlik var.', good: 'Benim gitmişliğim var.', why: ['“I have been” = “my having-been exists”.', 'حرفيًا: «ذهابي السابق موجود».'] },
  { who: 'all', bad: 'gitmişlikim', good: 'gitmişliğim', why: ['k softens between vowels.', 'تلين k بين حركتين.'] },
  { who: 'all', bad: 'Onu görmüşlüğüm yok. (= lately)', good: 'Onu gördüğüm yok.', why: ['-mIşlIğIm yok = never in my life; -DIğIm yok = not these days.', '‎-mIşlIğIm yok = أبدًا في حياتي؛ ‎-DIğIm yok = ليس هذه الأيام.'] }
],
test: [
  ['mc', 'Bu gölde yüzmüş___ var, su çok soğuktur.', ['lüğüm', 'lük', 'lüğü mü'], 0, 'my experience', 'خبرتي', { skill: 'exp' }],
  ['mc', '“Son günlerde uyuduğum yok.” Yani …', ['Hiç uyumuyorum.', 'Çok uyuyorum.', 'Dün uyudum.'], 0, 'not at all these days', 'لا يحدث هذه الأيام', { skill: 'time' }],
  ['mc', '“Seninle tartışmışlığım yok.” Yani …', ['Seninle hiç tartışmadım.', 'Seninle bazen tartışırım.', 'Seninle tartışacağım.'], 0, 'never', 'أبدًا', { skill: 'exp' }],
  ['mc', 'Bazen kapıyı kilitlemediğim ___.', ['oluyor', 'yapılıyor', 'eder'], 0, 'It happens.', 'يحدث ذلك.', { skill: 'time' }],
  ['fill', 'Onun hiç hasta olmuşlu___ yok.', 'ğu', 'possessive, o', 'olmuşluğ-u.', 'olmuşluğ-u.', { stem: 'olmuşlu', skill: 'exp' }],
  ['fill', 'Senin bizi aradı___ yok!', 'ğın', 'possessive, sen', 'aradığ-ın yok.', '‏aradığ-ın yok.', { stem: 'aradı', skill: 'time' }],
  ['do', 'Say “never”: -mIşlIğIm yok', 'قل «أبدًا»', 'Hiç ata binmedim.', 'Hiç ata binmişliğim yok.|Ata binmişliğim yok.|Benim hiç ata binmişliğim yok.', 'binmişliğim yok.', '‏binmişliğim yok.', { skill: 'exp' }],
  ['tr', 'We have never quarrelled. (kavga etmek, -mIşlIk)', 'لم يسبق لنا أن تشاجرنا.', 'Hiç kavga etmişliğimiz yok.|Bizim hiç kavga etmişliğimiz yok.|Kavga etmişliğimiz yok.', { skill: 'exp' }],
  ['tr', 'I’m not reading any books these days. (bu aralar)', 'لا أقرأ أي كتب هذه الأيام.', 'Bu aralar kitap okuduğum yok.|Bu aralar hiç kitap okuduğum yok.', { skill: 'time' }],
  ['fix', 'Onun hiç geç kalmışlık yok.', 'Onun hiç geç kalmışlığı yok.', 'onun … kalmışlığı.', '‏onun … kalmışlığı.', { skill: 'exp' }]
],
recall: [['I have made this dish before.', 'سبق لي أن أعددت هذا الطبق.', 'Bu yemeği yapmışlığım var.'], ['She has never told a lie.', 'لم يسبق لها أن كذبت.', 'Hiç yalan söylemişliği yok.'], ['I never see him.', 'لا أراه أبدًا.', 'Onu gördüğüm yok.'], ['There are times when I forget the phone at home.', 'يحدث أحيانًا أن أنسى الهاتف في البيت.', 'Telefonu evde unuttuğum oluyor.'], ['the target group', 'الجمهور المستهدف', 'hedef kitle'], ['local news', 'الأخبار المحلية', 'yerel haberler'], ['The news has not been confirmed yet.', 'لم يتأكد الخبر بعد.', 'Haber henüz doğrulanmadı.']],
skills: { exp: ['experience: -mIşlIk', 'الخبرة: ‏‎-mIşlIk'], time: ['now and then, not at all', 'أحيانًا، إطلاقًا لا'] }
});
