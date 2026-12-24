/* C1 · 11B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-11b', {
tag: 'c1-belirsizlik', min: 90, sittings: 3,
can: [['Say whose and who, so nobody has to ask', 'أن تحدد لمَن ومَن فلا يسأل أحد'], ['Use the comma that changes the meaning', 'أن تستخدم الفاصلة التي تغيّر المعنى'], ['Order things from weak to strong', 'أن ترتب من الأضعف إلى الأقوى'], ['Explain a problem of nature: cause, effect, step', 'أن تشرح مشكلة بيئية: سبب، نتيجة، خطوة']],
warm: [
  ['c1-gereksiz', ['mc', 'Fabrika, derenin kirlenmesine ___.', ['yol açtı', 'sağladı', 'yardım sağladı'], 0, 'A bad result.', 'نتيجة سيئة.', { no: { 'sağladı': ['For good results.', 'للنتائج الجيدة.'], 'yardım sağladı': ['As if it were help!', 'كأنها مساعدة!'] } }]],
  ['b2-dolayli', ['fill', 'Senin geldiğin___ duydum.', 'i', 'that you came', 'geldiğin-i duydum.', '‏geldiğin-i duydum.', { stem: 'geldiğin' }]],
  ['c1-masindan-once', ['tr', 'before the bills arrive (faturalar, gelmek)', 'قبل وصول الفواتير', 'faturaların gelmesinden önce|faturalar gelmeden önce']]
],
intro: {
  title: 'Kimin çöpü?', en: 'Whose rubbish?', ar: 'قمامة مَن؟',
  scene: ['Mert has hung a notice in the entrance. Upstairs people are angry.', 'علّق مرت إعلانًا في المدخل. والطوابق العليا غاضبة.'],
  lines: [
    ['Komşu', 'Mert Bey, “Çöpünü sokağa atan yaşlı komşumuzu uyardık” yazmışsınız!', 'Mr Mert, you’ve written “We have warned our old neighbour who throws his rubbish into the street”!', 'سيد مرت، كتبتَ: «نبّهنا جارنا المسنّ الذي يرمي قمامته في الشارع»!'],
    ['Mert', 'Hayır! Yaşlı komşumuz birini uyardı, onu yazdım.', 'No! Our old neighbour warned somebody, that’s what I wrote.', 'لا! جارنا المسنّ نبّه شخصًا، هذا ما كتبته.'],
    ['Komşu', 'Ama böyle anlaşılmıyor. Kim atmış, kim uyarmış?', 'But that’s not how it reads. Who threw it, who gave the warning?', 'لكنه لا يُفهم هكذا. مَن رمى ومَن نبّه؟'],
    ['Mert', 'Çöpü atan benim oğlum. Uyaran, üçüncü kattaki Cemal Bey.', 'The one who threw it is my son. The one who gave the warning is Mr Cemal on the third floor.', 'الذي رمى هو ابني. والذي نبّه هو السيد جمال في الطابق الثالث.'],
    ['Komşu', 'O zaman öyle yazın!', 'Then write that!', 'إذن اكتب ذلك!'],
    ['Mert', 'Belirsiz olması belki de daha iyiydi …', 'Perhaps it was better unclear …', 'ربما كان الغموض أفضل …']
  ],
  notice: [
    ['mc', 'What is wrong with the notice?', [['You can’t tell who did what', 'لا يُعرف مَن فعل ماذا'], ['It is too long', 'طويل جدًا'], ['It has spelling mistakes', 'فيه أخطاء إملائية']], 0, '“Kim atmış, kim uyarmış?”', '«Kim atmış, kim uyarmış?» مَن رمى ومَن نبّه؟', { plain: true, pr: 'ما المشكلة في الإعلان؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Çöpü kim atmış?', ['Mert’in oğlu', 'Cemal Bey', 'Komşu'], 0, '“Çöpü atan benim oğlum.”', '«Çöpü atan benim oğlum.» ابني.']
  ]
},
rules: [
  { h: ['Whose? senin or onun', 'لمَن؟ ‏senin أم onun'],
    p: [['kitabını, geldiğini, haklı olduğunu can belong to “you” or “him / her”. Add senin or onun and the doubt is gone.', '‏kitabını, geldiğini, haklı olduğunu قد تكون «لك» أو «له / لها». أضف senin أو onun فيزول الشك.']],
    parts: [[[['kitab', 's', 'book', 'كتاب'], ['ın', 'o', 'your', 'ـك'], ['ı', 'c', 'object', 'مفعول']], '(senin) kitabını: your book', '‏(senin) kitabını: كتابك'], [[['kitab', 's', 'book', 'كتاب'], ['ı', 'o', 'his', 'ـه'], ['nı', 'c', 'object', 'مفعول']], '(onun) kitabını: his book', '‏(onun) kitabını: كتابه']],
    check: [['mc', 'Clear: you heard that SHE has moved.', ['Onun taşındığını duydum.', 'Taşındığını duydum.', 'Senin taşındığını duydum.'], 0, 'onun: no doubt left.', '‏onun: لا شك.', { pr: 'بوضوح: سمعتَ أنها هي انتقلت.', skill: 'who', no: { 'Taşındığını duydum.': ['You or she?', 'أنت أم هي؟'], 'Senin taşındığını duydum.': ['That is “you”.', 'هذه «أنت».'] } }]] },
  { h: ['The comma that moves a meaning', 'الفاصلة التي تنقل المعنى'],
    p: [['Genç doktora baktı: he looked at the young doctor. Genç, doktora baktı: the young man looked at the doctor. In speech the comma is a small pause.', '‏Genç doktora baktı: نظر إلى الطبيب الشاب. ‏Genç, doktora baktı: نظر الشاب إلى الطبيب. وفي الكلام الفاصلة وقفة قصيرة.']],
    pair: [['Hasta kadına su verdi.', 'He gave the sick woman water.', 'أعطى المرأة المريضة ماءً.'], ['Hasta, kadına su verdi.', 'The patient gave the woman water.', 'أعطى المريض المرأة ماءً.']],
    check: [['mc', '“Küçük, kediye süt verdi.” Kim küçük?', ['Süt veren', 'Kedi', 'Süt'], 0, 'The comma cuts küçük off from kedi.', 'الفاصلة تفصل küçük عن kedi.', { skill: 'who', no: { 'Kedi': ['Without the comma, yes.', 'دون الفاصلة، نعم.'], 'Süt': ['No.', 'لا.'] } }]] },
  { h: ['Compared to whom?', 'مقارنةً بمَن؟'],
    p: [['Annemi senden çok seviyorum has two readings. Clear: Annemi, senin sevdiğinden çok seviyorum (more than you do) or Annemi, seni sevdiğimden çok seviyorum (more than I love you).', '‏Annemi senden çok seviyorum لها قراءتان. بوضوح: ‏Annemi, senin sevdiğinden çok seviyorum (أكثر مما تحبها أنت) أو ‏Annemi, seni sevdiğimden çok seviyorum (أكثر مما أحبك).']],
    check: [['mc', '“more than you love it”: kahveyi ___ çok seviyorum', ['senin sevdiğinden', 'seni sevdiğimden', 'senden'], 0, 'You love it: senin sevdiğin.', 'أنت تحبها: ‏senin sevdiğin.', { pr: '«أكثر مما تحبها أنت»: ‏kahveyi ___ çok seviyorum', skill: 'who', no: { 'seni sevdiğimden': ['more than I love you', 'أكثر مما أحبك'], 'senden': ['Two readings.', 'قراءتان.'] } }]] },
  { h: ['The strong thing last', 'الأقوى في الآخر'],
    p: [['hatta, bırakın, değil … bile climb. Yoruldu, hatta bayıldı. And events keep their order: ekmek → biçmek → satmak.', '‏hatta, bırakın, değil … bile تصعد. ‏Yoruldu, hatta bayıldı. والأحداث تحفظ ترتيبها: ‏ekmek ← biçmek ← satmak.']],
    check: [['mc', 'Dere azaldı, hatta ___.', ['tamamen kurudu', 'biraz azaldı', 'akmaya devam etti'], 0, 'Dried up is stronger than fell.', 'الجفاف أقوى من النقص.', { skill: 'logic', no: { 'biraz azaldı': ['Weaker!', 'أضعف!'], 'akmaya devam etti': ['That goes the other way.', 'هذا بالاتجاه المعاكس.'] } }]] },
  { h: ['Cause, effect, step', 'سبب، نتيجة، خطوة'],
    p: [['Why? … yüzünden, … olduğu için. So what? … -(y)A yol açıyor, bu nedenle. What now? … -mAlI, … edilecek with a number and a date.', 'لماذا؟ ‏… yüzünden, … olduğu için. وماذا نتج؟ ‏… ‎-(y)A yol açıyor, bu nedenle. وماذا الآن؟ ‏… ‎-mAlI, … edilecek مع رقم وتاريخ.']],
    check: [['mc', 'Hangi adım ölçülebilir?', ['Haziranda su faturası yüzde yirmi düşecek.', 'Doğayı daha çok seveceğiz.', 'Daha bilinçli olacağız.'], 0, 'A number and a date.', 'رقم وتاريخ.', { skill: 'logic', no: { 'Doğayı daha çok seveceğiz.': ['How would you measure it?', 'كيف ستقيسه؟'], 'Daha bilinçli olacağız.': ['How much? By when?', 'كم؟ ومتى؟'] } }]] }
],
graded: [
  { h: ['1. Whose?', '1. لمَن؟'], ex: [['Senin kitabını buldum.', 'I’ve found your book.', 'وجدت كتابك.'], ['Onun kitabını buldum.', 'I’ve found her book.', 'وجدت كتابها.']] },
  { h: ['2. Who came?', '2. مَن جاء؟'], ex: [['Senin geldiğini duydum.', 'I heard that you came.', 'سمعت أنك جئت.'], ['Onun geldiğini duydum.', 'I heard that he came.', 'سمعت أنه جاء.']] },
  { h: ['3. Comma and order', '3. الفاصلة والترتيب'], ex: [['Yaşlı, adama yardım etti.', 'The old one helped the man.', 'ساعد المسنّ الرجل.'], ['Dere azaldı, hatta tamamen kurudu.', 'The stream shrank, it even dried up completely.', 'قلّ ماء الجدول، بل جفّ تمامًا.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Annesini aradığını söyledi.', 'She said he/she/you called her mother.', 'قالت إنه/إنها/إنك اتصلت بأمها.'], ['— Kim aradı? Kimin annesini?', 'Who called? Whose mother?', 'مَن اتصل؟ وبأم مَن؟'], ['— Lina, Defne’nin annesini aramış.', 'Lina called Defne’s mother.', 'لينا اتصلت بأم دفنه.'], ['— Şimdi anladım.', 'Now I understand.', 'الآن فهمت.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Kış karı azalınca dereler zayıflıyor, gölü besleyen su da göle ulaşmadan tarlada bitiyor.', 'As the winter snow decreases the streams weaken, and the water that feeds the lake ends in the fields before reaching it.', 'حين يقل ثلج الشتاء تضعف الجداول، والماء الذي يغذي البحيرة ينتهي في الحقول قبل أن يصل إليها.'], ['Okulun haziran faturası geçen yılınkinden en az yüzde yirmi düşük olursa hedefe ulaşmış sayılacağız.', 'If the school’s June bill is at least twenty per cent lower than last year’s, we shall count as having reached our goal.', 'إذا كانت فاتورة المدرسة لشهر يونيو أقل بعشرين بالمئة على الأقل من فاتورة العام الماضي فسنُعد قد بلغنا هدفنا.']] }
],
coreNote: ['Twelve to use yourself. rant, radyatör, tesisat, tolerans and the others: recognise them.', 'اثنتا عشرة كلمة لتستخدمها. أما rant, radyatör, tesisat, tolerans وغيرها فيكفي أن تتعرف عليها.'],
core: [
  { h: ['What is happening', 'ما الذي يحدث'], w: [['çölleşme', [['çölleşiyor', 'it is turning into desert', 'يتصحر']], [['çölleşme tehlikesi', 'the danger of desertification', 'خطر التصحر']]], ['buzul', [['buzullar', 'glaciers', 'الأنهار الجليدية']], [['Buzullar eriyor.', 'The glaciers are melting.', 'الأنهار الجليدية تذوب.']]], ['taşkın', [['taşkınlar', 'floods', 'فيضانات']], [['taşkın riski', 'a risk of flooding', 'خطر الفيضان']]], ['atık', [['atıkları', 'its waste', 'مخلفاته']], [['plastik atık', 'plastic waste', 'مخلفات بلاستيكية']]], ['tehdit', [['tehdit ediyor', 'it threatens', 'يهدد']], [['büyük bir tehdit', 'a great threat', 'تهديد كبير']]], ['fosil', [['fosiller', 'fossils', 'أحافير']], [['fosil yakıtlar', 'fossil fuels', 'الوقود الأحفوري']]]] },
  { h: ['What can be done', 'ما الذي يمكن فعله'], w: [['sürdürülebilirlik', [['sürdürülebilir', 'sustainable', 'مستدام']], [['sürdürülebilir tarım', 'sustainable farming', 'الزراعة المستدامة']]], ['kalkınma', [['kalkınması', 'its development', 'تنميته']], [['kırsal kalkınma', 'rural development', 'التنمية الريفية']]], ['ilke', [['ilkeler', 'principles', 'مبادئ']], [['temel ilke', 'the basic principle', 'المبدأ الأساسي']]], ['bilinçlendirmek', [['bilinçlendirdi', 'he raised awareness', 'وعّى']], [['halkı bilinçlendirmek', 'to raise public awareness', 'توعية الناس']]]] },
  { h: ['Two verbs', 'فعلان'], w: [['tetiklemek', [['tetikledi', 'it triggered', 'أثار']], [['bir krizi tetiklemek', 'to trigger a crisis', 'إشعال أزمة']]], ['karşı karşıya kalmak', [['karşı karşıya kaldık', 'we were faced with it', 'واجهناه']], [['bir sorunla karşı karşıya kalmak', 'to be faced with a problem', 'مواجهة مشكلة']]]] }
],
extra: [['iklim', 'climate', 'مناخ'], ['kuraklık', 'drought', 'جفاف'], ['belirsiz', 'unclear', 'غامض'], ['anlaşılır', 'understandable', 'مفهوم'], ['geri dönüşüm', 'recycling', 'إعادة التدوير'], ['kuyu', 'a well', 'بئر'], ['hedef', 'goal', 'هدف'], ['kampanya', 'campaign', 'حملة']],
guided: [
  ['match', [['Senin çantanı gördüm.', 'I saw your bag · رأيت حقيبتك'], ['Onun çantasını gördüm.', 'I saw her bag · رأيت حقيبتها'], ['Genç, kadına baktı.', 'the young man looked · الشاب نظر'], ['Genç kadına baktı.', 'the woman is young · المرأة شابة'], ['Yoruldu, hatta bayıldı.', 'the stronger thing comes last · الأقوى أخيرًا']], 'Match the sentence with what it says.', 'صل الجملة بما تقوله.'],
  ['mc', '“Telefonunu kaybettiğini söyledi.” Kaç soru soralım?', ['Kimin telefonu? Kim kaybetti?', 'Saat kaç?', 'Hiç, her şey açık.'], 0, 'Two people are unclear.', 'شخصان غير واضحين.', { skill: 'who', hint: ['Look for the persons.', 'ابحث عن الأشخاص.'], no: { 'Saat kaç?': ['That is not the problem.', 'ليست هذه المشكلة.'], 'Hiç, her şey açık.': ['Your phone or hers?', 'هاتفك أم هاتفها؟'] } }],
  ['fill', '___ sınavı kazandığını yeni öğrendim. (o)', 'Onun|onun', 'whose?', 'Onun … kazandığını.', '‏Onun … kazandığını.', { skill: 'who', hint: ['Name the winner: he or she.', 'سمِّ الفائز: هو أو هي.'] }],
  ['mc', 'Yaşlı olan kişi yardım ediyor. Hangisi?', ['Yaşlı, çocuğa yardım etti.', 'Yaşlı çocuğa yardım etti.', 'Çocuk yaşlıya yardım etti.'], 0, 'The comma makes yaşlı the subject.', 'الفاصلة تجعل yaşlı فاعلًا.', { skill: 'who', hint: ['Where would you pause?', 'أين تتوقف قليلًا؟'], no: { 'Yaşlı çocuğa yardım etti.': ['An old child?', 'طفل مسنّ؟'], 'Çocuk yaşlıya yardım etti.': ['The other way round.', 'العكس.'] } }],
  ['order', 'Sıcaklık arttı, hatta rekor kırdı.', 'The temperature rose, it even broke a record.', 'ارتفعت الحرارة، بل حطمت رقمًا قياسيًا.', { hint: ['First weak, then strong.', 'الأضعف أولًا ثم الأقوى.'] }],
  ['mc', 'Hangisi mantıklı?', ['Tohumu ekti, suladı, biçti.', 'Biçti, tohumu ekti, suladı.', 'Suladı, biçti, tohumu ekti.'], 0, 'As it happens in the field.', 'كما يحدث في الحقل.', { skill: 'logic', hint: ['What does the farmer do first?', 'ماذا يفعل المزارع أولًا؟'], see: ['Meyveler olgunlaşıyor, sonra toplanıyor.', 'The fruit ripens and is then picked.', 'تنضج الثمار ثم تُقطف.'], no: { 'Biçti, tohumu ekti, suladı.': ['Reaping before sowing?', 'حصاد قبل البذر؟'], 'Suladı, biçti, tohumu ekti.': ['The seed comes first.', 'البذرة أولًا.'] } }],
  ['fill', 'Ben çayı ___ sevdiğinden daha çok seviyorum. (sen)', 'senin', 'more than you do', 'senin sevdiğinden.', '‏senin sevdiğinden.', { skill: 'who', hint: ['You are the one who loves it, too.', 'أنت أيضًا مَن يحبه.'] }],
  ['mc', 'Göl kurudu; bu durum göçü ___.', ['tetikledi', 'bilinçlendirdi', 'sulandı'], 0, 'to trigger', 'يثير', { skill: 'logic', hint: ['It set something going.', 'أطلق شيئًا.'], no: { 'bilinçlendirdi': ['That needs people.', 'هذه تحتاج أناسًا.'], 'sulandı': ['That is “was watered”.', 'هذه «سُقي».'] } }]
],
practice: [
  ['fix', 'Geldiğini bilmiyordum. (sen)', 'Senin geldiğini bilmiyordum.', 'Say who.', 'حدد مَن.', { skill: 'who' }],
  ['fix', 'Evini çok beğendim. (onun evi)', 'Onun evini çok beğendim.', 'Say whose.', 'حدد لمَن.', { skill: 'who' }],
  ['fix', 'Neredeyse ağlayacaktı, hatta gözleri doldu.', 'Gözleri doldu, hatta neredeyse ağlayacaktı.|Gözleri doldu, hatta ağlayacaktı.', 'The stronger thing after hatta.', 'الأقوى بعد hatta.', { skill: 'logic' }],
  ['fix', 'Ekmeği pişirdi ve hamuru yoğurdu.', 'Hamuru yoğurdu ve ekmeği pişirdi.', 'First the dough.', 'العجين أولًا.', { skill: 'logic' }],
  ['mc', '“Kardeşin seni benden çok özlüyor.” Kaç anlam?', ['İki', 'Bir', 'Hiç'], 0, 'More than I miss you; or more than he misses me.', 'أكثر مما أشتاق إليك؛ أو أكثر مما يشتاق إليّ.', { skill: 'who', no: { 'Bir': ['benden: than I do, or than me?', '‏benden: مني أم مما أفعل؟'], 'Hiç': ['It does mean something.', 'لها معنى.'] } }],
  ['fill', '___ haklı olduğunu herkes biliyor. (o)', 'Onun|onun', 'whose?', 'Onun haklı olduğunu.', '‏Onun: صاحب الحق هو.', { skill: 'who' }],
  ['fill', 'Dere önce azaldı, sonra zayıfladı, ___ kurudu.', 'hatta', 'even', 'hatta climbs.', '‏hatta تصعد.', { skill: 'logic' }],
  ['tr', 'I heard that he had moved. (o, taşınmak)', 'سمعت أنه انتقل.', 'Onun taşındığını duydum.|Ben onun taşındığını duydum.', { skill: 'who' }],
  ['tr', 'I’ve found your book. (sen)', 'وجدت كتابك.', 'Senin kitabını buldum.|Ben senin kitabını buldum.', { skill: 'who' }],
  ['tr', 'The glaciers are melting.', 'الأنهار الجليدية تذوب.', 'Buzullar eriyor.', { skill: 'logic' }],
  ['build', 'o / iş / bırak- / hiç kimse / bil- (-DIğInI, belirsizlik olmadan, -mIyor)', 'Onun işi bıraktığını hiç kimse bilmiyor.|Hiç kimse onun işi bıraktığını bilmiyor.', 'Say clearly who gave up the job.', 'قل بوضوح مَن ترك العمل.', { skill: 'who' }]
],
dictation: [['Onun geldiğini duydum.', 'I heard that he came.', 'سمعت أنه جاء.'], ['Dere azaldı, hatta tamamen kurudu.', 'The stream shrank, it even dried up completely.', 'قلّ ماء الجدول، بل جفّ تمامًا.'], ['Buzullar eriyor, taşkın riski artıyor.', 'The glaciers are melting, the risk of flooding is growing.', 'الأنهار الجليدية تذوب وخطر الفيضان يزداد.']],
readMore: [
  ['mc', 'Who or what is to blame for the lake?', [['The climate and the way the plain is farmed', 'المناخ وطريقة زراعة السهل'], ['Only the climate', 'المناخ وحده'], ['The birds', 'الطيور']], 0, '“İklim kapıyı araladı, biz ardına kadar açtık.”', '«İklim kapıyı araladı …» فتح المناخ الباب قليلًا ونحن فتحناه كله.', { plain: true, pr: 'مَن المسؤول عما حدث للبحيرة؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Why is stone number 41 good news?', [['The lake has not gone back any further', 'لم تتراجع البحيرة أكثر'], ['It is bigger', 'لأنه أكبر'], ['It is the last one', 'لأنه الأخير']], 0, 'It lies right next to last year’s.', 'وُضع بجانب حجر العام الماضي تمامًا.', { plain: true, pr: 'لماذا يُعد الحجر رقم 41 خبرًا جيدًا؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. The stones, two causes, three effects, what the former pupils did, the last stone. Check: is it always clear who?', 'أغلق النص. الحجارة، سببان، ثلاث نتائج، ماذا فعل التلاميذ السابقون، الحجر الأخير. تحقق: هل واضح دائمًا مَن؟'], model: 'Hatice Öğretmen her nisanda öğrencileriyle gölün kıyısına bir taş koyuyor. Kar azaldığı ve ovaya çok su isteyen ürünler ekildiği için göl çekildi. Önce kuşlar gitti, sonra tuz geldi, hatta gençler şehre göçtü. Onun eski öğrencileri geri dönüp az su isteyen ürünler denediler. Bu yıl taş, geçen yılki taşın yanına kondu: Göl artık çekilmiyor.' },
mission: { title: ['A campaign nobody can misread', 'حملة لا يسيء أحد فهمها'], task: ['Your street wastes something: water, bread, light. Present your campaign in a minute, then write the page: cause, effect, two steps with a number.', 'شارعك يهدر شيئًا: ماءً، خبزًا، ضوءًا. اعرض حملتك في دقيقة ثم اكتب الصفحة: سبب، نتيجة، خطوتان مع رقم.'],
  steps: [['The problem in one sentence', 'المشكلة في جملة'], ['Cause: … için / yüzünden', 'السبب: ‏… için / yüzünden'], ['Effect: from weak to strong with hatta', 'النتيجة: من الأضعف إلى الأقوى مع hatta'], ['Two steps with a number and a date', 'خطوتان مع رقم وتاريخ'], ['Read it with a stranger’s eyes: who? whose?', 'اقرأها بعين غريب: مَن؟ ولمَن؟']],
  model: 'Kampanyanın adı: Yarım Ekmek. Sokağımızda her akşam yaklaşık kırk ekmek çöpe gidiyor. Bunun nedeni basit: Fırın akşamüstü indirim yaptığı için herkes gereğinden çok alıyor. Ekmek önce bayatlıyor, sonra küfleniyor, hatta fareleri sokağa çekiyor. Birinci adım: Fırıncı Kadir Usta, 1 Mart’tan itibaren yarım ekmek de satacak. İkinci adım: Marketin girişine bir “askı” asılacak; fazla ekmek alan komşu, ekmeğini kapanıştan önce oraya bırakacak, isteyen de sormadan alacak. Başarımızı çöp toplayan Rıza Bey ölçecek: Mart sonunda attığı ekmek yirminin altına düşerse hepimiz onun için bir akşam yemeği hazırlayacağız. Menüde, tabii ki, ekmek köftesi var.' },
aloud: ['Onun geldiğini duydum.', 'Genç, kadına baktı.', 'Dere azaldı, hatta tamamen kurudu.', 'Buzullar eriyor.'],
auto: { min: 70, need: [['any', 1, 'hatta', 'hatta', '‏hatta: بل حتى'], ['any', 1, 'için|yüzünden|nedeniyle|çünkü|bu nedenle', 'a cause', 'سبب']] },
slips: [
  { who: 'ar', bad: 'Geldiğini duydum. (that he came)', good: 'Onun geldiğini duydum.', why: ['Arabic endings show “you” or “he”; here both sound the same.', 'اللاحقة العربية تفرّق بين «أنتَ» و«هو»، وهنا الصوت واحد.'] },
  { who: 'en', bad: 'Benim kitabını buldum. (his book)', good: 'Onun kitabını buldum.', why: ['“I found his book”: the owner is he, not I.', '«وجدت كتابه»: المالك هو لا أنا.'] },
  { who: 'all', bad: 'Öldü, hatta yaralandı.', good: 'Yaralandı, hatta öldü.', why: ['After hatta comes the stronger thing.', 'بعد hatta يأتي الأقوى.'] },
  { who: 'all', bad: 'Genç kadına baktı. (= the young man)', good: 'Genç, kadına baktı.', why: ['No comma, no subject.', 'لا فاصلة، لا فاعل.'] }
],
test: [
  ['mc', 'Hangi cümle belirsiz?', ['Annesini gördüğünü söyledi.', 'Senin annesini gördüğünü söyledi.', 'Ayşe, Can’ın annesini gördü.'], 0, 'Who saw her?', 'مَن رآها؟', { skill: 'who' }],
  ['mc', '“Hasta, doktoru bekliyor.” Kim bekliyor?', ['Hasta olan kişi', 'Hasta bir doktor', 'Doktor'], 0, 'The comma makes hasta the subject.', 'الفاصلة تجعل hasta فاعلًا.', { skill: 'who' }],
  ['mc', 'Araba yavaşladı, hatta ___.', ['tamamen durdu', 'biraz yavaşladı', 'hızlandı'], 0, 'The stronger thing.', 'الأقوى.', { skill: 'logic' }],
  ['mc', '“Seni ondan çok arıyorum.” Clear version of “more than he does”:', ['Seni, onun aradığından çok arıyorum.', 'Seni, onu aradığımdan çok arıyorum.', 'Seni çok arıyorum.'], 0, 'onun aradığı: he calls you.', '‏onun aradığı: هو يتصل بك.', { pr: '\u200e“Seni ondan çok arıyorum.”\u200e الصيغة الواضحة لـ«أكثر مما يفعل هو»:', skill: 'who' }],
  ['fill', '___ geç kaldığını müdür de görmüş. (sen)', 'Senin|senin', 'whose?', 'Senin geç kaldığını.', '‏Senin geç kaldığını.', { skill: 'who' }],
  ['fix', 'Kapıyı açtı, anahtarı buldu.', 'Anahtarı buldu, kapıyı açtı.|Anahtarı buldu ve kapıyı açtı.', 'First the key.', 'المفتاح أولًا.', { skill: 'logic' }],
  ['fix', 'Arabanı gördüm. (onun arabası)', 'Onun arabasını gördüm.', 'Name the owner.', 'سمِّ المالك.', { skill: 'who' }],
  ['tr', 'Nobody told us that he would come. (o, gelmek)', 'لم يخبرنا أحد أنه سيأتي.', 'Onun geleceğini kimse bize söylemedi.|Kimse bize onun geleceğini söylemedi.|Bize kimse onun geleceğini söylemedi.', { skill: 'who' }],
  ['tr', 'The stream even dried up. (dere, hatta)', 'بل إن الجدول جفّ.', 'Dere hatta kurudu.|Hatta dere kurudu.|Hatta dere kurumuş.', { skill: 'logic' }],
  ['order', 'Onun bu kadar üzüldüğünü fark etmemiştik.', 'We hadn’t noticed that she was so upset.', 'لم نكن قد لاحظنا أنها حزينة إلى هذا الحد.', { skill: 'who' }]
],
recall: [['I heard that he came.', 'سمعت أنه جاء.', 'Onun geldiğini duydum.'], ['I’ve found your book. (sen)', 'وجدت كتابك.', 'Senin kitabını buldum.'], ['The stream shrank, it even dried up completely.', 'قلّ ماء الجدول، بل جفّ تمامًا.', 'Dere azaldı, hatta tamamen kurudu.'], ['The glaciers are melting.', 'الأنهار الجليدية تذوب.', 'Buzullar eriyor.'], ['The young man looked at the woman. (genç)', 'نظر الشاب إلى المرأة.', 'Genç, kadına baktı.'], ['to be faced with a problem', 'مواجهة مشكلة', 'bir sorunla karşı karşıya kalmak'], ['fossil fuels', 'الوقود الأحفوري', 'fosil yakıtlar']],
skills: { who: ['who and whose', 'مَن ولمَن'], logic: ['order and logic', 'الترتيب والمنطق'] }
});
