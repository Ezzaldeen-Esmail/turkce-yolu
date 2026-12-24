/* C1 · 8A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-8a', {
tag: 'c1-tirildi', min: 95, sittings: 3,
can: [['Say “was had done”: temizletildi', 'أن تقول «جُعل يُنظَّف»: ‏temizletildi'], ['Say who had to do the work', 'أن تذكر مَن كُلّف بالعمل'], ['Say “we were kept waiting”', 'أن تقول «جُعلنا ننتظر»'], ['Discuss causes and responsibility', 'أن تناقش الأسباب والمسؤولية']],
warm: [
  ['b2-ettirgen', ['fill', 'Saçımı kes___dim.', 'tir', 'causative', 'kes-tir-di-m.', 'kes-tir-di-m.', { stem: 'kes' }]],
  ['b2-edilgen', ['mc', 'Bu köprü 1973’te ___.', ['yapıldı', 'yaptı', 'yaptırdı'], 0, 'The bridge did nothing itself.', 'الجسر لم يفعل شيئًا بنفسه.', { no: { 'yaptı': ['A bridge builds nothing.', 'الجسر لا يبني شيئًا.'], 'yaptırdı': ['Then somebody ordered it: who?', 'عندها أمر به أحد: مَن؟'] } }]],
  ['c1-sayesinde', ['fix', 'Yardımın yüzünden başardım, teşekkürler!', 'Yardımın sayesinde başardım, teşekkürler!|Senin sayende başardım, teşekkürler!', 'A good result: sayesinde.', 'نتيجة حسنة: ‏sayesinde.']]
],
intro: {
  title: 'Apartman toplantısı', en: 'The residents’ meeting', ar: 'اجتماع سكان المبنى',
  scene: ['Somebody has painted a large moustache on the front door. Remzi, the building manager, is reading out his report.', 'رسم أحدهم شاربًا كبيرًا على باب المبنى. ورمزي، مدير المبنى، يقرأ تقريره.'],
  lines: [
    ['Remzi', 'Kapı dün bir ustaya temizletildi. Fatura burada.', 'The door was cleaned by a workman yesterday, on our orders. Here is the bill.', 'نُظّف الباب أمس على يد عامل كلّفناه. وهذه الفاتورة.'],
    ['Zehra', 'Peki kim yapmış?', 'And who did it?', 'ومَن فعلها؟'],
    ['Remzi', 'Çocuklar bir saat aşağıda bekletildi. Hepsine aynı soru soruldu, hepsi sustu.', 'The children were kept waiting downstairs for an hour. All were asked the same question, all kept silent.', 'جُعل الأطفال ينتظرون في الأسفل ساعة. سُئلوا جميعًا السؤال نفسه وسكتوا جميعًا.'],
    ['Zehra', 'Suçluya ceza mı verilecek?', 'Will the culprit be punished?', 'هل سيُعاقب المذنب؟'],
    ['Remzi', 'Hayır. Ona duvar boyattırılacak. Belli ki resme yatkın.', 'No. He’ll be made to paint the wall. He obviously has a gift for drawing.', 'لا. سيُكلّف بدهن الجدار. من الواضح أن لديه ميلًا إلى الرسم.'],
    ['Bilal', 'Şey … hangi renge? Çocuk değilim ama ben boyayabilirim.', 'Er … which colour? I’m no child, but I could paint it.', 'حسنًا … بأي لون؟ لست طفلًا لكنني أستطيع دهنه.']
  ],
  notice: [
    ['mc', '“Kapı bir ustaya temizletildi.” Who cleaned it?', [['the workman', 'العامل'], ['Remzi', 'رمزي'], ['the door itself', 'الباب نفسه']], 0, 'ustaya: he did it, on somebody’s order.', '‏ustaya: هو من نظّف بأمر من أحد.', { plain: true, pr: '\u200e“Kapı bir ustaya temizletildi.”\u200e مَن نظّفه؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Bıyığı kim çizmiş olabilir?', ['Bilal', 'Zehra', 'Remzi Bey'], 0, 'Why does he offer to paint?', 'لماذا يعرض أن يدهن؟']
  ]
},
rules: [
  { h: ['Two endings: temizle-t-il-di', 'لاحقتان: ‏temizle-t-il-di'],
    p: [['Causative first, passive second: yap-tır-ıl-dı, oku-t-ul-du, bekle-t-il-di. Somebody had it done; the sentence keeps silent about who gave the order.', 'السببية أولًا ثم المبني للمجهول: ‏yap-tır-ıl-dı, oku-t-ul-du, bekle-t-il-di. أحدهم كلّف بالعمل والجملة تسكت عمن أمر.']],
    parts: [[[['yaz', 's', 'write', 'يكتب'], ['dır', 'n', 'have done', 'يجعل'], ['ıl', 'n', 'passive', 'مجهول'], ['dı', 't', 'past', 'ماضٍ']], 'somebody had it written', 'أُمر بكتابته']],
    check: [['mc', 'İfade polise ___.', ['yazdırıldı', 'yazıldırdı', 'yazdı'], 0, 'yaz-dır-ıl-dı: this order.', '‏yaz-dır-ıl-dı: بهذا الترتيب.', { skill: 'form', no: { 'yazıldırdı': ['Causative first, then passive.', 'السببية أولًا ثم المجهول.'], 'yazdı': ['A statement can’t write.', 'الإفادة لا تكتب.'] } }]] },
  { h: ['Three steps', 'ثلاث درجات'],
    p: [['Ali camı sildi (he did it). Camı Ali’ye sildirdim (I ordered it). Cam Ali’ye sildirildi (it was ordered; by whom, we don’t say).', '‏Ali camı sildi (فعلها). ‏Camı Ali’ye sildirdim (أنا أمرت). ‏Cam Ali’ye sildirildi (أُمر بها ولا نقول مَن أمر).']],
    pair: [['Ev temizlendi.', 'The house was cleaned.', 'نُظّف البيت.'], ['Ev temizletildi.', 'Somebody had the house cleaned.', 'كُلّف من نظّف البيت.']],
    check: [['mc', 'Which sentence hides the person who gave the order?', ['Rapor bir uzmana hazırlatıldı.', 'Raporu uzman hazırladı.', 'Raporu bir uzmana hazırlattım.'], 0, 'We see only the expert.', 'لا نرى إلا الخبير.', { pr: 'أي جملة تخفي مَن أصدر الأمر؟', skill: 'who', no: { 'Raporu uzman hazırladı.': ['No order at all here.', 'لا أمر هنا أصلًا.'], 'Raporu bir uzmana hazırlattım.': ['I gave the order.', 'أنا أصدرت الأمر.'] } }]] },
  { h: ['Who does the work: -(y)A', 'مَن يعمل: ‏‎-(y)A'],
    p: [['The doer takes -(y)A, as with the plain causative: Çiçekler bahçıvana sulatıldı. tarafından would mean the one who gave the order; it is seldom needed.', 'مَن يعمل يأخذ ‎-(y)A كما مع السببية: ‏Çiçekler bahçıvana sulatıldı.‎ أما tarafından فلمن أصدر الأمر ونادرًا ما نحتاجها.']],
    check: [['mc', 'Duvarlar ___ boyattırıldı.', ['gençlere', 'gençleri', 'gençler'], 0, 'The doers take -(y)A.', 'العاملون يأخذون ‎-(y)A.', { skill: 'who', no: { 'gençleri': ['The wall was painted, not the young people.', 'دُهن الجدار لا الشباب.'], 'gençler': ['Then: gençler boyadı.', 'عندها: ‏gençler boyadı.'] } }]] },
  { h: ['We were kept waiting: bekletildik', 'جُعلنا ننتظر: ‏bekletildik'],
    p: [['Without an object the person is the subject and shows on the verb: Üç saat bekletildik. İşçiler çalıştırıldı. Çocuk ağlatıldı.', 'دون مفعول يصبح الشخص هو نائب الفاعل ويظهر على الفعل: ‏Üç saat bekletildik.‎ ‏İşçiler çalıştırıldı.‎ ‏Çocuk ağlatıldı.']],
    check: [['mc', 'Sınavdan önce bir saat koridorda ___. (biz)', ['bekletildik', 'beklettik', 'bekleniyoruz'], 0, 'Somebody made us wait.', 'جعلنا أحدهم ننتظر.', { skill: 'form', no: { 'beklettik': ['Then we made others wait.', 'عندها نحن جعلنا غيرنا ينتظر.'], 'bekleniyoruz': ['That is “we are expected”.', 'هذه «ننتظرنا أحد».'] } }]] },
  { h: ['Who is hidden, and why?', 'مَن المخفي ولماذا؟'],
    p: [['In reports this form is neutral. But it can also hide responsibility: Ağaçlar kestirildi. Ask: Kim kestirdi?', 'في التقارير هذه الصيغة محايدة. لكنها قد تخفي المسؤولية: ‏Ağaçlar kestirildi.‎ اسأل: ‏Kim kestirdi?']],
    check: [['mc', '“Park kapattırıldı.” The best question of a journalist: …', ['Kim kapattırdı?', 'Park nerede?', 'Park kapandı mı?'], 0, 'Who gave the order?', 'مَن أصدر الأمر؟', { pr: '\u200e“Park kapattırıldı.”\u200e أفضل سؤال من صحفي: …', skill: 'who', no: { 'Park nerede?': ['That doesn’t find the one responsible.', 'هذا لا يكشف المسؤول.'], 'Park kapandı mı?': ['We know that already.', 'نعرف ذلك بالفعل.'] } }]] }
],
graded: [
  { h: ['1. It was had done', '1. كُلّف به أحد'], ex: [['Salon boşaltıldı.', 'The hall was cleared.', 'أُخليت القاعة.'], ['Mektup sekretere yazdırıldı.', 'The secretary was told to write the letter.', 'كُلّف السكرتير بكتابة الرسالة.']] },
  { h: ['2. People', '2. أشخاص'], ex: [['Kapıda bekletildik.', 'We were kept waiting at the door.', 'جُعلنا ننتظر عند الباب.'], ['Öğrencilere her ay bir kitap okutuluyor.', 'The pupils are made to read a book every month.', 'يُجعل التلاميذ يقرؤون كتابًا كل شهر.']] },
  { h: ['3. Causes', '3. أسباب'], ex: [['Aile bu konuda en önemli etkendir.', 'The family is the most important factor in this.', 'الأسرة هي أهم عامل في هذا.'], ['Çocuk önemsenmediği için dikkat çekmek istedi.', 'The child wanted attention because nobody took him seriously.', 'أراد الطفل لفت الانتباه لأنه لم يُعبأ به.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Bu halı neden ıslak?', 'Why is this carpet wet?', 'لماذا هذه السجادة مبللة؟'], ['— Yıkatıldı.', 'It’s been washed.', 'كُلّف من غسلها.'], ['— Kim yıkattı?', 'Who had it washed?', 'مَن أمر بغسلها؟'], ['— Dört ayaklı biri. Üstüne süt döktü.', 'Somebody with four legs. He spilled milk on it.', 'أحدهم بأربع أرجل. سكب عليها الحليب.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Gençlere ceza olarak yalnızca duvar temizletilirse duvar temizlenir; onlara bir meslek öğretilirse şehir değişir.', 'If young people are only made to clean walls as a punishment, the wall gets clean; if they are taught a trade, the city changes.', 'إن كان عقاب الشباب تنظيف الجدران فقط نُظّف الجدار؛ وإن عُلّموا مهنة تغيّرت المدينة.'], ['Suça yatkın denilen çocuğun dosyasına bakıldığında, ona hiçbir zaman sorumluluk verilmediği görüldü.', 'When the file of the child called “prone to crime” was looked at, it turned out that he had never been given any responsibility.', 'عندما نُظر في ملف الطفل الموصوف بالميل إلى الجريمة تبيّن أنه لم يُعطَ أي مسؤولية قط.']] }
],
later: ['Verbs like görüştürüldü (were brought together) have one ending more: 8B.', 'أفعال مثل ‏görüştürüldü (جُمع بينهم) فيها لاحقة إضافية: 8B.', [['gör', 's', 'see', 'يرى'], ['üş', 'n', 'each other', 'تبادل'], ['tür', 'n', 'have do', 'يجعل'], ['ül', 'n', 'passive', 'مجهول'], ['dü', 't', 'past', 'ماضٍ']]],
coreNote: ['Words for talking about young people and society. The police words are for reading.', 'كلمات للحديث عن الشباب والمجتمع. أما كلمات الشرطة فللقراءة.'],
core: [
  { h: ['Growing up', 'النشأة'], w: [['ergenlik', [['ergenlikte', 'in adolescence', 'في المراهقة']], [['ergenlik çağı', 'the teenage years', 'سن المراهقة']]], ['yatkın', [['müziğe yatkın', 'with a gift for music', 'ميّال إلى الموسيقى']], [['hastalığa yatkın olmak', 'to be prone to illness', 'أن يكون عرضة للمرض']]], ['çatışmak', [['çatışıyor', 'he is in conflict', 'يتصادم']], [['ailesiyle çatışmak', 'to clash with one’s family', 'التصادم مع العائلة']]], ['önemsemek', [['önemsedi', 'she took it seriously', 'اهتمت به']], [['çocuğu önemsemek', 'to take the child seriously', 'الاهتمام بالطفل']]]] },
  { h: ['Helping', 'المساعدة'], w: [['teşvik', [['teşvik etti', 'he encouraged', 'شجّع']], [['gençleri teşvik etmek', 'to encourage young people', 'تشجيع الشباب']]], ['temin etmek', [['temin edildi', 'it was provided', 'وُفّر']], [['iş temin etmek', 'to provide work', 'توفير العمل']]], ['edinmek', [['meslek edindi', 'he acquired a trade', 'اكتسب مهنة']], [['arkadaş edinmek', 'to make friends', 'كسب الأصدقاء']]], ['yolunu bulmak', [['yolunu buldu', 'he found his way', 'وجد طريقه']], [['hayatta yolunu bulmak', 'to find one’s way in life', 'أن يجد طريقه في الحياة']]]] },
  { h: ['Understanding', 'الفهم'], w: [['kavramak', [['kavradı', 'he grasped it', 'أدركه']], [['durumu kavramak', 'to grasp the situation', 'إدراك الموقف']]], ['öngörmek', [['öngörülen', 'foreseen', 'المتوقع']], [['yasa bunu öngörüyor', 'the law provides for this', 'القانون ينص على هذا']]], ['çerçeve', [['çerçevesinde', 'within the framework of', 'في إطار']], [['kanun çerçevesinde', 'within the law', 'في إطار القانون']]]] }
],
extra: [['suç', 'crime', 'جريمة'], ['suçlu', 'guilty; offender', 'مذنب'], ['ceza', 'punishment', 'عقوبة'], ['sorumluluk', 'responsibility', 'مسؤولية'], ['ifade', 'statement', 'إفادة'], ['karakol', 'police station', 'مخفر'], ['utanmak', 'to be ashamed', 'يخجل'], ['harçlık', 'pocket money', 'مصروف الجيب']],
guided: [
  ['match', [['yıkadı', 'he washed it · غسله'], ['yıkandı', 'it was washed · غُسل'], ['yıkattı', 'he had it washed · كلّف من يغسله'], ['yıkatıldı', 'somebody had it washed · كُلّف من غسله'], ['bekletildi', 'he was kept waiting · جُعل ينتظر']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['fill', 'Bütün camlar değiştir___di.', 'il', 'passive', 'değiştir-il-di.', 'değiştir-il-di.', { stem: 'değiştir', skill: 'form', hint: ['The windows did nothing themselves.', 'النوافذ لم تفعل شيئًا بنفسها.'] }],
  ['mc', 'Bozuk makine bir mühendise ___.', ['onartıldı', 'onardı', 'onarıldırdı'], 0, 'onar-t-ıl-dı: had repaired.', '‏onar-t-ıl-dı: كُلّف بإصلاحها.', { skill: 'form', hint: ['mühendise: he does the work on order.', '‏mühendise: يعمل بأمر.'], see: ['Mektup sekretere yazdırıldı.', 'The secretary was told to write the letter.', 'كُلّف السكرتير بكتابة الرسالة.'], no: { 'onardı': ['A machine repairs nothing here.', 'الآلة لا تصلح شيئًا هنا.'], 'onarıldırdı': ['Causative first, then passive.', 'السببية أولًا ثم المجهول.'] } }],
  ['order', 'Tanığa ifadesi iki kez okutuldu.', 'The witness was made to read his statement twice.', 'جُعل الشاهد يقرأ إفادته مرتين.', { hint: ['Who reads? He comes first, with -(y)A.', 'مَن يقرأ؟ يأتي أولًا مع ‎-(y)A.'] }],
  ['mc', 'Bahçe ___ kazdırıldı.', ['mahkûmlara', 'mahkûmları', 'mahkûmlardan'], 0, 'The doers take -(y)A.', 'العاملون يأخذون ‎-(y)A.', { skill: 'who', hint: ['Who dug?', 'مَن حفر؟'], no: { 'mahkûmları': ['The garden was dug, not the men.', 'حُفرت الحديقة لا الرجال.'], 'mahkûmlardan': ['That is “from the convicts”.', 'هذه «من السجناء».'] } }],
  ['fill', 'Havaalanında dört saat bekletil___. (ben)', 'dim', 'past, ben', 'bekletil-di-m.', 'bekletil-di-m.', { stem: 'bekletil', skill: 'form', hint: ['The person shows on the verb.', 'الشخص يظهر على الفعل.'] }],
  ['mc', '“Ev boyatıldı.” The owner …', [['had somebody paint it', 'كلّف أحدًا بدهنه'], ['painted it himself', 'دهنه بنفسه'], ['sold it', 'باعه']], 0, 'boya-t-ıl: on order.', '‏boya-t-ıl: بتكليف.', { plain: true, pr: '\u200e“Ev boyatıldı.”\u200e صاحب البيت …', skill: 'who', hint: ['Look at the little t.', 'انظر إلى حرف t الصغير.'], no: { 'painted it himself': ['Then: evi boyadı.', 'عندها: ‏evi boyadı.'] } }],
  ['fill', 'Çocuğa ilaç zorla iç___ildi.', 'ir', 'causative', 'iç-ir-il-di.', 'iç-ir-il-di.', { stem: 'iç', skill: 'form', hint: ['Somebody made him drink.', 'أحدهم جعله يشرب.'] }]
],
practice: [
  ['do', 'Hide the person who gave the order', 'أخفِ مَن أصدر الأمر', 'Müdür odayı temizletti.', 'Oda temizletildi.', 'temizle-t-il-di.', '‏temizle-t-il-di.', { skill: 'form' }],
  ['do', 'Add who did the work: tesisatçı', 'أضف مَن عمل: السبّاك', 'Musluk değiştirildi.', 'Musluk tesisatçıya değiştirtildi.|Musluk bir tesisatçıya değiştirtildi.|Musluk tesisatçıya değiştirildi.', 'tesisatçı-ya.', '‏tesisatçı-ya: مَن عمل.', { skill: 'who' }],
  ['do', 'Somebody made us laugh a lot', 'أضحكنا أحدهم كثيرًا', 'güldür- (biz, edilgen, geçmiş) / çok', 'Çok güldürüldük.', 'güldür-ül-dü-k.', '‏güldür-ül-dü-k.', { skill: 'form' }],
  ['fill', 'Belgeler avukata incelet___di.', 'il', 'passive', 'incelet-il-di.', 'incelet-il-di.', { stem: 'incelet', skill: 'form' }],
  ['fill', 'Yük hamallar___ taşıtıldı.', 'a', 'the doers', 'hamallar-a.', 'hamallar-a.', { stem: 'hamallar', skill: 'who' }],
  ['tr', 'We were kept waiting for two hours.', 'جُعلنا ننتظر ساعتين.', 'İki saat bekletildik.|Biz iki saat bekletildik.', { skill: 'form' }],
  ['tr', 'The report was given to an expert to prepare. (hazırla-)', 'كُلّف خبير بإعداد التقرير.', 'Rapor bir uzmana hazırlatıldı.|Rapor uzmana hazırlatıldı.', { skill: 'form' }],
  ['tr', 'Who had the trees cut?', 'مَن أمر بقطع الأشجار؟', 'Ağaçları kim kestirdi?|Kim ağaçları kestirdi?', { skill: 'who' }],
  ['fix', 'Halılar bir firmayı yıkatıldı.', 'Halılar bir firmaya yıkatıldı.', 'firma-ya: the doer.', '‏firma-ya: مَن عمل.', { skill: 'who' }],
  ['fix', 'Bina yıkıldırdı. (somebody had it pulled down)', 'Bina yıktırıldı.', 'yık-tır-ıl-dı.', '‏yık-tır-ıl-dı.', { skill: 'form' }],
  ['build', 'yaralı / su / içir- / ve / ambulans / çağır- (edilgen, geçmiş)', 'Yaralıya su içirildi ve ambulans çağrıldı.|Yaralıya su içirildi, ambulans çağrıldı.', 'Report what was done.', 'اذكر ما جرى في تقرير.', { skill: 'form' }]
],
dictation: [['Kapıda üç saat bekletildik.', 'We were kept waiting at the door for three hours.', 'جُعلنا ننتظر عند الباب ثلاث ساعات.'], ['Rapor bir uzmana hazırlatıldı.', 'An expert was told to prepare the report.', 'كُلّف خبير بإعداد التقرير.'], ['Ağaçları kim kestirdi?', 'Who had the trees cut?', 'مَن أمر بقطع الأشجار؟']],
readMore: [
  ['mc', 'Why couldn’t the boy put the old man’s thanks in his pocket?', [['It was the first time somebody had trusted him', 'كانت أول مرة يثق به أحد'], ['His pocket was torn', 'كان جيبه ممزقًا'], ['The man gave him coins', 'أعطاه الرجل نقودًا']], 0, 'The next week he sweeps without being told.', 'في الأسبوع التالي كنس دون أن يُطلب منه.', { plain: true, pr: 'لماذا لم يعرف الفتى ماذا يفعل بشكر العجوز؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', 'Does the writer have a simple answer to crime?', [['No: “some wounds are deeper”', 'لا: «بعض الجروح أعمق»'], ['Yes: work always helps', 'نعم: العمل يساعد دائمًا'], ['Yes: longer punishment', 'نعم: عقوبة أطول']], 0, '“Tam öyle değil elbette.”', '«Tam öyle değil elbette.» ليس الأمر كذلك تمامًا.', { plain: true, pr: 'هل لدى الكاتب جواب بسيط عن الجريمة؟', ask: ['The writer’s opinion', 'رأي الكاتب'] }]
],
summary: { task: ['Close the text. What did the boy do, what was he made to do, what changed him, and what is he today? Use one verb like bekletildi.', 'أغلق النص. ماذا فعل الفتى، وبماذا كُلّف، وما الذي غيّره، وماذا صار اليوم؟ استخدم فعلًا مثل bekletildi.'], model: 'Yazar on dört yaşında bir eczanenin camını kırdı. Karakolda ona ifadesi yazdırıldı. Eczacı şikâyetçi olmadı, ama her cumartesi eczanede çalıştırıldı. Yaşlı bir adamın teşekkürü onu değiştirdi; borcu bitince de işe devam etti. Bugün ıslahevinde psikolog ve gençlere öğüt değil, sorumluluk verilmesi gerektiğine inanıyor.' },
mission: { title: ['Not only punishment', 'ليس العقاب وحده'], task: ['A group of teenagers has damaged a bus stop. What should be done? Say it aloud in a minute, then write to the council.', 'خرّب مراهقون موقف حافلات. ما الذي ينبغي فعله؟ قله بصوت عالٍ في دقيقة ثم اكتب إلى المجلس.'],
  steps: [['What happened', 'ماذا حدث'], ['One cause that nobody mentions', 'سبب لا يذكره أحد'], ['What they should be made to do: -tIrIlmAlI', 'بماذا ينبغي تكليفهم: ‎-tIrIlmAlI'], ['One difficulty', 'صعوبة واحدة'], ['Why it is worth it', 'لماذا يستحق الأمر']],
  model: 'Sayın Meclis Üyeleri, geçen hafta üç genç otobüs durağının camlarını kırdı. Haberlerde yalnızca bu yazıldı. Oysa o mahallede akşam altıdan sonra gidilecek tek yer o duraktır. Gençlere para cezası verilirse cezayı anneleri öder. Bence camlar onlara, bir ustanın yanında, yeniden taktırılmalı; durağın duvarı da onlara boyatılmalıdır. Usta bulmak kolay olmayacak, çünkü herkes önce “Ya yine kırarlarsa?” diye soruyor. Olabilir. Ama insan kendi taktığı cama taş atmadan önce bir an durur. Biz o bir anı satın almak istiyoruz. Saygılarımla, Lina Haddad' },
aloud: ['Kapıda üç saat bekletildik.', 'Rapor bir uzmana hazırlatıldı.', 'Ağaçları kim kestirdi?', 'Onu önemsemek gerekir.'],
auto: { min: 65, need: [['in', 2, 'tıl|til|tul|tül|tırıl|tiril|turul|türül|dırıl|diril|durul|dürül', 'verbs like yaptırıldı', 'أفعال مثل yaptırıldı']] },
slips: [
  { who: 'ar', bad: 'Ev tarafından temizletildi usta.', good: 'Ev bir ustaya temizletildi.', why: ['No “min qibal” for the worker: he takes -(y)A.', 'لا «من قِبل» للعامل: يأخذ ‎-(y)A.'] },
  { who: 'en', bad: 'Ben beklemek yapıldım. (I was made to wait)', good: 'Bekletildim.', why: ['“Was made to …” is one word in Turkish.', '«جُعلت أنتظر» كلمة واحدة في التركية.'] },
  { who: 'all', bad: 'yapıltırdı', good: 'yaptırıldı', why: ['Causative first, passive second.', 'السببية أولًا ثم المجهول.'] },
  { who: 'all', bad: 'Camlar temizletildi. (they simply got cleaned)', good: 'Camlar temizlendi.', why: ['Use -tIl only when somebody ordered it.', 'استخدم ‎-tIl فقط إن كان هناك أمر.'] }
],
test: [
  ['mc', 'Kayıp çocuğun fotoğrafı bütün gazetelere ___.', ['bastırıldı', 'basıldırdı', 'bastı'], 0, 'bas-tır-ıl-dı: on order.', '‏bas-tır-ıl-dı: بتكليف.', { skill: 'form' }],
  ['mc', 'Tabelalar bir ___ yazdırıldı.', ['ressama', 'ressamı', 'ressamda'], 0, 'The doer takes -(y)A.', 'مَن يعمل يأخذ ‎-(y)A.', { skill: 'who' }],
  ['mc', 'Uçağın kapısında yarım saat ___. (biz)', ['bekletildik', 'beklettik', 'beklenir'], 0, 'We were kept waiting.', 'جُعلنا ننتظر.', { skill: 'form' }],
  ['mc', '“Dosya kapattırıldı.” What don’t we learn?', [['who gave the order', 'مَن أصدر الأمر'], ['what was closed', 'ماذا أُغلق'], ['that it is over', 'أن الأمر انتهى']], 0, 'The order has no name.', 'الأمر بلا اسم.', { plain: true, pr: '\u200e“Dosya kapattırıldı.”\u200e ماذا لا نعرف؟', skill: 'who' }],
  ['fill', 'Ona aynı cümle yüz kez yazdır___dı.', 'ıl', 'passive', 'yazdır-ıl-dı.', 'yazdır-ıl-dı.', { stem: 'yazdır', skill: 'form' }],
  ['fill', 'Kar, işçiler___ temizletiliyor.', 'e', 'the doers', 'işçiler-e.', 'işçiler-e.', { stem: 'işçiler', skill: 'who' }],
  ['do', 'Hide the person who gave the order', 'أخفِ مَن أصدر الأمر', 'Annem çocuğa sütü içirdi.', 'Çocuğa süt içirildi.|Süt çocuğa içirildi.', 'iç-ir-il-di.', '‏iç-ir-il-di.', { skill: 'form' }],
  ['tr', 'The house was cleaned: somebody had it done.', 'كُلّف من نظّف البيت.', 'Ev temizletildi.', { skill: 'form' }],
  ['tr', 'The secretary was told to write the letter. (mektup)', 'كُلّف السكرتير بكتابة الرسالة.', 'Mektup sekretere yazdırıldı.', { skill: 'who' }],
  ['fix', 'İşçiler gece de çalışıldırdı.', 'İşçiler gece de çalıştırıldı.', 'çalış-tır-ıl-dı.', '‏çalış-tır-ıl-dı.', { skill: 'form' }]
],
recall: [['We were kept waiting for two hours.', 'جُعلنا ننتظر ساعتين.', 'İki saat bekletildik.'], ['Somebody had the house cleaned.', 'كُلّف من نظّف البيت.', 'Ev temizletildi.'], ['An expert was told to prepare the report.', 'كُلّف خبير بإعداد التقرير.', 'Rapor bir uzmana hazırlatıldı.'], ['Who had the trees cut?', 'مَن أمر بقطع الأشجار؟', 'Ağaçları kim kestirdi?'], ['to encourage young people', 'تشجيع الشباب', 'gençleri teşvik etmek'], ['to grasp the situation', 'إدراك الموقف', 'durumu kavramak'], ['to make friends', 'كسب الأصدقاء', 'arkadaş edinmek']],
skills: { form: ['the form -t-il, -tır-ıl', 'الصيغة ‎-t-il, -tır-ıl'], who: ['who works, who orders', 'مَن يعمل ومَن يأمر'] }
});
