/* B2 · 3A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b2-3a', {
tag: 'b2-ettirgen', min: 105, sittings: 3,
can: [['Say that you had something done', 'أن تقول إنك جعلت غيرك ينجز لك شيئًا'], ['Say what makes you laugh, cry or think', 'أن تقول ما يُضحكك أو يُبكيك أو يجعلك تفكر'], ['Ask at a hairdresser’s, a tailor’s, a repair shop', 'أن تطلب عند الحلاق والخياط والمصلّح'], ['Describe a character', 'أن تصف طباع شخص']],
warm: [
  ['b2-edilgen', ['mc', 'Arabam dün tamir ___.', ['edildi', 'etti', 'edildim'], 0, 'It was repaired.', 'أُصلحت.', { no: { 'etti': ['The car repaired something?', 'السيارة أصلحت شيئًا؟'], 'edildim': ['That is “I”.', 'هذه «أنا».'] } }]],
  ['b2-digi-zaman', ['fill', 'Seni gördüğ___ çok sevindim.', 'ümde', 'when I …', 'gördüğ-üm-de.', 'gördüğ-üm-de.', { stem: 'gördüğ' }]],
  ['a1-dat-abl', ['mc', 'Soruyu öğretmen___ sordum.', ['e', 'i', 'den'], 0, 'sormak: to somebody.', '‏sormak: إلى شخص.', { no: { 'i': ['The question is the object.', 'السؤال هو المفعول به.'], 'den': ['One asks TO somebody in Turkish.', 'في التركية نسأل «إلى» شخص.'] } }]]
],
intro: {
  title: 'Saçımı kestirdim!', en: 'I’ve had my hair cut!', ar: 'قصصت شعري!',
  scene: ['Tomás comes to the café with a cap pulled down over his ears. Lina wants to see.', 'يأتي توماس إلى المقهى وقبعته تغطي أذنيه. لينا تريد أن ترى.'],
  lines: [
    ['Lina', 'Şapkanı neden çıkarmıyorsun?', 'Why don’t you take off your cap?', 'لماذا لا تخلع قبعتك؟'],
    ['Tomás', 'Dün saçımı kestirdim. Berbere “biraz” dedim.', 'I had my hair cut yesterday. I said “a little” to the barber.', 'قصصت شعري أمس. قلت للحلاق «قليلًا».'],
    ['Lina', 'Hadi göster! … Ha ha ha!', 'Come on, show me! … Ha ha ha!', 'هيا أرني! … ها ها ها!'],
    ['Tomás', 'Beni güldürme, üzgünüm! Hiç saç kalmadı.', 'Don’t make me laugh, I’m sad! There’s no hair left.', 'لا تضحكيني، أنا حزين! لم يبقَ شعر.'],
    ['Lina', 'Kim kesti? Yoksa kardeşine mi kestirdin?', 'Who cut it? Or did you have your brother cut it?', 'مَن قصه؟ أم جعلت أخاك يقصه؟'],
    ['Tomás', 'Hayır, komşumun oğluna. On iki yaşında ama çok istedi!', 'No, my neighbour’s son. He’s twelve, but he wanted to so much!', 'لا، ابن جاري. عمره اثنتا عشرة سنة لكنه أراد ذلك بشدة!']
  ],
  notice: [
    ['mc', '“Saçımı kestirdim.” Who held the scissors?', [['Somebody else', 'شخص آخر'], ['Tomás himself', 'توماس نفسه'], ['Nobody', 'لا أحد']], 0, 'kesmek: to cut. kestirmek: to have it cut.', '‏kesmek: يقص. ‏kestirmek: يجعل غيره يقص.', { plain: true, pr: '\u200e“Saçımı kestirdim.”\u200e مَن أمسك المقص؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Tomás’ın saçını kim kesti?', ['Komşusunun oğlu', 'Kardeşi', 'Lina'], 0, '“Komşumun oğluna.”', '«Komşumun oğluna.»']
  ]
},
rules: [
  { h: ['Two uses', 'استعمالان'],
    p: [['The causative says that you make something happen. 1. You have a job done: Saçımı kestirdim. 2. You cause a feeling or an action: Bu film beni ağlattı.', 'تقول صيغة التعدية إنك تجعل شيئًا يحدث. 1. تجعل غيرك ينجز عملًا: ‏Saçımı kestirdim.‎ 2. تسبب شعورًا أو فعلًا: ‏Bu film beni ağlattı.']],
    parts: [[[['kes', 's', 'cut', 'يقص'], ['tir', 'n', 'have … done', 'يجعله'], ['di', 't', 'past', 'ماضٍ'], ['m', 'e', 'I', 'أنا']], 'I had it cut', 'جعلت غيري يقصه']],
    check: [['mc', 'Camım kırıldı, ustaya yenisini ___.', ['taktırdım', 'taktım', 'takıldım'], 0, 'The workman put it in.', 'العامل هو من ركّبه.', { skill: 'who', no: { 'taktım': ['Then you did it yourself.', 'عندها فعلتها بنفسك.'], 'takıldım': ['That is “I got stuck”.', 'هذه «علقت».'] } }]] },
  { h: ['The three endings', 'اللواحق الثلاث'],
    p: [['-dır / -dir … (-tır …) after most consonants: yaptır-, güldür-. -t after a vowel and after two syllables in -r or -l: uyut-, anlat-, oturt-. -ır / -ir … after some short verbs: içir-, pişir-, bitir-.', '‎-dır / -dir … (‎-tır …) بعد معظم الحروف الساكنة: ‏yaptır-, güldür-. ‎-t بعد حركة وبعد مقطعين ينتهيان بـ r أو l: ‏uyut-, anlat-, oturt-. ‎-ır / -ir … بعد بعض الأفعال القصيرة: ‏içir-, pişir-, bitir-.'], ['A few are words of their own: görmek → göstermek, gelmek → getirmek, kalkmak → kaldırmak.', 'وبعضها كلمات مستقلة: ‏görmek ← göstermek, gelmek ← getirmek, kalkmak ← kaldırmak.']],
    table: { head: ['Ending', 'Verb', 'Causative'], rows: [['-DIr', 'gülmek', 'güldürmek'], ['-DIr', 'yapmak', 'yaptırmak'], ['-t', 'uyumak', 'uyutmak'], ['-t', 'oturmak', 'oturtmak'], ['-Ir', 'içmek', 'içirmek'], ['-Ir', 'pişmek', 'pişirmek']] },
    check: [['mc', 'Annem bebeği ___.', ['uyuttu', 'uyudurdu', 'uyudu'], 0, 'uyu ends in a vowel: -t.', 'تنتهي uyu بحركة: ‎-t.', { skill: 'form', no: { 'uyudurdu': ['After a vowel -t is enough.', 'بعد الحركة تكفي ‎-t.'], 'uyudu': ['Then mother slept.', 'عندها الأم نامت.'] } }]] },
  { h: ['Who really does the job: -(y)A', 'مَن ينجز العمل فعلًا: ‎-(y)A'],
    p: [['If there is an object, the one who does the work takes -(y)A: Saçımı berbere kestirdim. Ödevi Ali’ye yaptırdı. If there is no object, he is the object himself: Beni güldürdü.', 'إن وُجد مفعول به فمن ينجز العمل يأخذ ‎-(y)A: ‏Saçımı berbere kestirdim. Ödevi Ali’ye yaptırdı.‎ وإن لم يوجد فهو نفسه المفعول به: ‏Beni güldürdü.']],
    pair: [['Beni bekletti.', 'He made me wait. (no object)', 'جعلني أنتظر. (بلا مفعول آخر)'], ['Bana mektubu okuttu.', 'He made me read the letter. (with an object)', 'جعلني أقرأ الرسالة. (مع مفعول)']],
    check: [['mc', 'Müdür raporu ___ yazdırdı.', ['sekretere', 'sekreteri', 'sekreterden'], 0, 'The report is the object, so -e.', 'التقرير هو المفعول به، إذن ‎-e.', { skill: 'who', no: { 'sekreteri': ['Two objects cannot stand here.', 'لا يصح مفعولان هنا.'], 'sekreterden': ['That is “from”.', 'هذه «من».'] } }]] },
  { h: ['At the shop', 'في المحل'],
    p: [['Ask with -mAk istiyorum: Saçımı kestirmek istiyorum. Bu pantolonu kısalttırmak istiyorum. Ayakkabılarımı tamir ettirmek istiyorum. etmek becomes ettirmek.', 'اطلب بـ ‎-mAk istiyorum: ‏Saçımı kestirmek istiyorum. Bu pantolonu kısalttırmak istiyorum. Ayakkabılarımı tamir ettirmek istiyorum.‎ و etmek تصبح ettirmek.']],
    check: [['mc', 'Telefonun bozuldu. Dükkânda ne dersin?', ['Telefonumu tamir ettirmek istiyorum.', 'Telefonumu tamir etmek istiyorum.', 'Telefonum tamir istiyor.'], 0, 'They repair it, not you.', 'هم من يصلحه لا أنت.', { skill: 'who', no: { 'Telefonumu tamir etmek istiyorum.': ['Then you want to do the job yourself.', 'عندها تريد أن تصلحه بنفسك.'], 'Telefonum tamir istiyor.': ['You must say what YOU want.', 'عليك أن تقول ماذا تريد أنت.'] } }]] },
  { h: ['Careful with feelings', 'انتبه مع المشاعر'],
    p: [['Many feelings come in pairs: korkmak, to be afraid – korkutmak, to frighten; sevinmek – sevindirmek; kızmak – kızdırmak; şaşırmak – şaşırtmak.', 'كثير من المشاعر تأتي في أزواج: ‏korkmak يخاف – korkutmak يخيف؛ ‏sevinmek – sevindirmek؛ ‏kızmak – kızdırmak؛ ‏şaşırmak – şaşırtmak.']],
    check: [['mc', 'Bu haber beni çok ___.', ['sevindirdi', 'sevindi', 'sevdi'], 0, 'The news made me happy.', 'الخبر أفرحني.', { skill: 'form', no: { 'sevindi': ['Then the news was happy.', 'عندها الخبر هو الذي فرح.'], 'sevdi': ['The news loved me?', 'الخبر أحبني؟'] } }]] }
],
graded: [
  { h: ['1. Have it done', '1. جعله يُنجز'], ex: [['Saçımı kestirdim.', 'I had my hair cut.', 'قصصت شعري عند الحلاق.'], ['Arabayı ustaya tamir ettirdik.', 'We had the car repaired by the mechanic.', 'أصلحنا السيارة عند الميكانيكي.'], ['Odamı maviye boyattım.', 'I had my room painted blue.', 'دهنت غرفتي بالأزرق (عند دهّان).']] },
  { h: ['2. Make somebody feel', '2. إثارة شعور'], ex: [['Bu film herkesi ağlattı.', 'This film made everyone cry.', 'أبكى هذا الفيلم الجميع.'], ['Beni çok beklettin!', 'You kept me waiting a long time!', 'جعلتني أنتظر كثيرًا!']] },
  { h: ['3. Not, and questions', '3. النفي والأسئلة'], ex: [['Bana yalan söyletme!', 'Don’t make me lie!', 'لا تجعلني أكذب!'], ['Seni en çok ne güldürür?', 'What makes you laugh most?', 'ما أكثر ما يُضحكك؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Bu pantolonu kısalttırmak istiyorum.', 'I’d like to have these trousers shortened.', 'أريد تقصير هذا البنطال.'], ['— Tabii. Ne kadar kısaltalım?', 'Of course. How much shall we shorten them?', 'طبعًا. كم نقصّره؟'], ['— Üç santim. Ne zaman hazır olur?', 'Three centimetres. When will they be ready?', 'ثلاثة سنتيمترات. متى يجهز؟'], ['— Yarın. Merak etmeyin, sizi bekletmem.', 'Tomorrow. Don’t worry, I won’t keep you waiting.', 'غدًا. لا تقلق، لن أجعلك تنتظر.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Öğretmenimiz bize her hafta bir şiir okutuyor, sonra da onu kendi sözlerimizle anlattırıyor.', 'Every week our teacher has us read a poem and then tell it in our own words.', 'يجعلنا معلمنا نقرأ قصيدة كل أسبوع ثم نحكيها بكلماتنا.'], ['Dişimi çektirdikten sonra üç gün sadece çorba içtim.', 'After having my tooth pulled I had nothing but soup for three days.', 'بعد أن خلعت ضرسي لم أشرب سوى الحساء ثلاثة أيام.']] }
],
later: ['Camlar sildirildi. (The windows were ordered to be cleaned.) Causative and passive can stand together. You need only understand it.', '‏Camlar sildirildi.‎ (أُمر بمسح الزجاج.) قد تجتمع التعدية والمجهول. يكفي أن تفهمها.', [['sil', 's', 'wipe', 'يمسح'], ['dir', 'n', 'have … done', 'يجعله'], ['il', 'n', 'be …-ed', 'المجهول'], ['di', 't', 'past', 'ماضٍ']]],
coreNote: ['Character words first. The rest is for reading.', 'كلمات الطباع أولًا، والبقية للقراءة.'],
core: [
  { h: ['Character', 'الطباع'], w: [['azimli', [['azim', 'determination', 'عزيمة']], [['azimli bir öğrenci', 'a determined student', 'طالب مثابر']]], ['iyimser', [['iyimserlik', 'optimism', 'تفاؤل']], [['iyimser olmak', 'to be optimistic', 'يكون متفائلًا']]], ['karamsar', [['karamsarlık', 'pessimism', 'تشاؤم']], [['karamsar bir insan', 'a pessimist', 'شخص متشائم']]], ['barışçıl', [['barış', 'peace', 'سلام']], [['barışçıl bir çözüm', 'a peaceful solution', 'حل سلمي']]], ['kararlılık', [['kararlı', 'determined', 'عازم']], [['büyük bir kararlılıkla', 'with great determination', 'بعزم كبير']]]] },
  { h: ['Behaviour', 'السلوك'], w: [['ertelemek', [['erteledim', 'I postponed it', 'أجّلته']], [['toplantıyı ertelemek', 'to postpone the meeting', 'تأجيل الاجتماع']]], ['kandırmak', [['beni kandırdı', 'he fooled me', 'خدعني']], [['birini kandırmak', 'to trick somebody', 'يخدع أحدًا']]], ['şımarmak', [['şımarık', 'spoiled', 'مدلل']], [['çocuğu şımartmak', 'to spoil the child', 'تدليل الطفل']]], ['hile', [['hile yok', 'no tricks', 'لا غش']], [['oyunda hile yapmak', 'to cheat in the game', 'الغش في اللعبة']]]] },
  { h: ['Judging', 'الحكم'], w: [['yargı', [['ön yargı', 'prejudice', 'حكم مسبق']], [['ön yargılı olmak', 'to be prejudiced', 'أن يكون متحيزًا']]], ['kılık kıyafet', [['kılığı kıyafeti', 'his appearance', 'هيئته']], [['kılık kıyafete önem vermek', 'to care about appearance', 'الاهتمام بالمظهر']]]] }
],
extra: [['kestirmek', 'to have cut', 'يجعل غيره يقص'], ['boyatmak', 'to have painted', 'يجعل غيره يدهن'], ['tamir ettirmek', 'to have repaired', 'يصلح عند غيره'], ['güldürmek', 'to make laugh', 'يُضحك'], ['korkutmak', 'to frighten', 'يخيف'], ['bekletmek', 'to keep waiting', 'يجعله ينتظر'], ['berber, kuaför', 'barber, hairdresser', 'حلاق، مصفف شعر'], ['terzi', 'tailor', 'خياط']],
guided: [
  ['match', [['gülmek', 'güldürmek'], ['uyumak', 'uyutmak'], ['pişmek', 'pişirmek'], ['görmek', 'göstermek'], ['korkmak', 'korkutmak']], 'Match the verb with its causative.', 'صل الفعل بصيغة التعدية.'],
  ['mc', 'Kendim yapamıyorum, duvarları bir ustaya ___.', ['boyatıyorum', 'boyuyorum', 'boyanıyorum'], 0, 'The painter does it.', 'الدهّان هو من يفعل.', { skill: 'who', hint: ['Who holds the brush?', 'مَن يمسك الفرشاة؟'], see: ['Odamı maviye boyattım.', 'I had my room painted blue.', 'دهنت غرفتي بالأزرق عند دهّان.'], no: { 'boyuyorum': ['You said that you can’t.', 'قلت إنك لا تستطيع.'], 'boyanıyorum': ['Then you are being painted.', 'عندها أنت من يُدهن.'] } }],
  ['suf', 'Bu fıkra herkesi gül___dü.', 'dür', ['dür', 'dir', 'tür', 't'], 'gül: ü; l is soft.', 'gül: حركة ü؛ و l ليس مهموسًا.', { stem: 'gül', skill: 'form', hint: ['Last vowel ü, soft consonant.', 'آخر حركة ü وحرف غير مهموس.'], no: { 't': ['-t comes after a vowel or a long verb.', '‎-t تأتي بعد حركة أو فعل طويل.'] } }],
  ['fill', 'Köpek çocuğu kork___tu.', 'ut', 'causative', 'kork-ut-tu.', 'kork-ut-tu.', { skill: 'form', hint: ['As in korkutmak.', 'كما في korkutmak.'] }],
  ['order', 'Dişimi iyi bir doktora çektirdim.', 'I had my tooth pulled by a good dentist.', 'خلعت ضرسي عند طبيب جيد.', { hint: ['What, by whom (-a), verb.', 'ماذا، عند مَن ‎(-a)، ثم الفعل.'] }],
  ['mc', 'Annem ___ bulaşıkları yıkattı.', ['bana', 'beni', 'benden'], 0, 'The dishes are the object.', 'الصحون هي المفعول به.', { skill: 'who', hint: ['There is already an object with -ı.', 'هناك مفعول به بـ ‎-ı أصلًا.'], no: { 'beni': ['Then I would be washed too.', 'عندها أُغسل أنا أيضًا.'], 'benden': ['That is “from me”.', 'هذه «مني».'] } }],
  ['fill', 'Hastaya ilacını iç___dim.', 'ir', 'causative', 'iç-ir-dim.', 'iç-ir-dim.', { stem: 'iç', skill: 'form', hint: ['One of the short verbs: vowel + r.', 'أحد الأفعال القصيرة: حركة + r.'] }],
  ['mc', 'Berberde ne dersin?', ['Saçımı kestirmek istiyorum, ama çok kısa olmasın.', 'Saçımı kesmek istiyorum.', 'Saçımı kestir!'], 0, 'Polite, and with a limit.', 'مهذبة ومع حد.', { skill: 'who', hint: ['The barber cuts. What do you want?', 'الحلاق يقص. ماذا تريد أنت؟'], no: { 'Saçımı kesmek istiyorum.': ['The barber will give you the scissors.', 'سيعطيك الحلاق المقص.'], 'Saçımı kestir!': ['An order to have it cut by somebody else.', 'أمر بأن يجعل شخصًا آخر يقصه.'] } }]
],
practice: [
  ['do', 'You didn’t do it yourself (usta)', 'لم تفعلها بنفسك (usta)', 'Kapıyı yaptım.', 'Kapıyı ustaya yaptırdım.|Kapıyı bir ustaya yaptırdım.|Ustaya kapıyı yaptırdım.', 'usta-ya yap-tır-dım.', 'usta-ya yap-tır-dım.', { skill: 'who' }],
  ['do', 'Who caused it? Bu kitap …', 'مَن السبب؟ ‏Bu kitap …', 'Çok ağladım.', 'Bu kitap beni çok ağlattı.', 'beni ağla-t-tı.', 'beni ağla-t-tı.', { skill: 'form' }],
  ['do', 'Who caused it? Sen …', 'مَن السبب؟ ‏Sen …', 'Bir saat bekledim.', 'Sen beni bir saat beklettin.|Beni bir saat beklettin.', 'beni bekle-t-tin.', 'beni bekle-t-tin.', { skill: 'form' }],
  ['fill', 'Pasaport için fotoğraf çek___dim.', 'tir', 'have taken', 'çek-tir-dim.', 'çek-tir-dim.', { stem: 'çek', skill: 'form' }],
  ['fill', 'Ödevi kardeşi___ yaptırma!', 'ne', 'doer: his/your brother', 'kardeşi-ne.', 'kardeşi-ne.', { stem: 'kardeşi', skill: 'who' }],
  ['tr', 'I had my hair cut yesterday.', 'قصصت شعري أمس.', 'Dün saçımı kestirdim.|Saçımı dün kestirdim.|Dün saçlarımı kestirdim.', { skill: 'who' }],
  ['tr', 'Don’t make me laugh! (sen)', 'لا تضحكني!', 'Beni güldürme!|Güldürme beni!', { skill: 'form' }],
  ['tr', 'I want to have my phone repaired.', 'أريد إصلاح هاتفي (عندكم).', 'Telefonumu tamir ettirmek istiyorum.|Ben telefonumu tamir ettirmek istiyorum.', { skill: 'who' }],
  ['fix', 'Berberi saçımı kestirdim.', 'Berbere saçımı kestirdim.|Saçımı berbere kestirdim.', 'The doer takes -e.', 'المنفذ يأخذ ‎-e.', { skill: 'who' }],
  ['fix', 'Bebeği uyudurdum.', 'Bebeği uyuttum.', 'After a vowel: -t.', 'بعد الحركة: ‎-t.', { skill: 'form' }],
  ['build', 'öğretmen / biz / uzun bir metin / oku- (geçmiş, ettirgen)', 'Öğretmen bize uzun bir metin okuttu.', 'The teacher made you read it.', 'جعلكم المعلم تقرؤونه.', { skill: 'who' }]
],
dictation: [['Saçımı kestirdim.', 'I had my hair cut.', 'قصصت شعري.'], ['Beni çok beklettin!', 'You kept me waiting a long time!', 'جعلتني أنتظر كثيرًا!'], ['Bu film herkesi ağlattı.', 'This film made everyone cry.', 'أبكى هذا الفيلم الجميع.']],
readMore: [
  ['mc', 'What does Kerem learn as a director?', [['You can’t order people to want something', 'لا يمكنك أن تأمر الناس بأن يريدوا'], ['Shouting works best', 'الصراخ أنجع'], ['Actors should not drink tea', 'على الممثلين ألا يشربوا الشاي']], 0, '“Ona yalnızca oynamak istetebilirsin.”', '«Ona yalnızca oynamak istetebilirsin.»', { plain: true, pr: 'ماذا يتعلم كرم كمخرج؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', '“Bu sefer çayı ben yaptım, kimseye yaptırmadım.” What does Ayla show him?', [['Her own warm care', 'اهتمامها الشخصي الدافئ'], ['That the others are lazy', 'أن الآخرين كسالى'], ['That tea is expensive', 'أن الشاي غالٍ']], 0, 'This time it comes from her own hands.', 'هذه المرة من يديها.', { plain: true, pr: '\u200e“Bu sefer çayı ben yaptım, kimseye yaptırmadım.”\u200e ماذا تُظهر له أيلا؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. How did Kerem change Sinan? Five sentences with three causative verbs.', 'أغلق النص. كيف غيّر كرم سنان؟ خمس جمل مع ثلاثة أفعال تعدية.'], model: 'Sinan her provaya geç geliyor ve herkesi bekletiyordu. Kerem önce bağırdı ama bu işe yaramadı. Sonra herkese başka bir rol okuttu. Sinan’a da yönetmeni oynattı. Sinan beklemeyi kendisi hissetti ve artık erken geliyor.' },
mission: { title: ['The person who changed me', 'الشخص الذي غيّرني'], task: ['Tell about somebody who made you do, feel or understand something new. Aloud first, then in writing.', 'احكِ عن شخص جعلك تفعل أو تشعر أو تفهم شيئًا جديدًا. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['Who, and what they are like: two character words', 'مَن هو وكيف طباعه: كلمتان عن الطباع'], ['What they made you do: -DIr, -t or -Ir', 'ماذا جعلك تفعل: ‎-DIr أو ‎-t أو ‎-Ir'], ['What made you laugh or cry', 'ما الذي أضحكك أو أبكاك'], ['One small scene', 'مشهد صغير'], ['What is different today', 'ما المختلف اليوم']],
  model: 'Üniversitede ilk ev arkadaşım Kemal’di. Çok azimli ama biraz şımarıktı. Beni her sabah altıda uyandırıyor, yağmurda bile bana spor yaptırıyordu. İlk hafta onu hiç sevmedim. Bir akşam çok üzgündüm; Kemal bana çorba içirdi, sonra komik sesler çıkarıp beni güldürdü. O gece bana hayatını anlattı. Ondan sabırlı olmayı öğrendim. Şimdi ayrı şehirlerdeyiz ama ben hâlâ altıda kalkıyorum.' },
aloud: ['Saçımı kestirmek istiyorum.', 'Beni güldürme!', 'Seni en çok ne kızdırır?', 'Telefonumu tamir ettirdim.'],
auto: { min: 55, need: [['in', 3, 'tır|tir|tur|tür|dırı|diri|duru|dürü|dırd|dird|durd|dürd|irdi|ırdı|lattı|letti|uttu|ütt|içir|bekletti|lattır|yaptır', 'the causative three times', 'التعدية ثلاث مرات']] },
slips: [
  { who: 'ar', bad: 'Saçımı kestim. (at the barber’s)', good: 'Saçımı kestirdim.', why: ['Arabic says “I cut my hair”; Turkish shows that the barber did it.', 'نقول «قصصت شعري»، والتركية تُظهر أن الحلاق فعل ذلك.'] },
  { who: 'en', bad: 'Saçımı kestirdim aldım.', good: 'Saçımı kestirdim.', why: ['“Have … done” is one word.', '«جعلته يُقص» كلمة واحدة.'] },
  { who: 'all', bad: 'Annem beni çöpü attırdı.', good: 'Annem bana çöpü attırdı.', why: ['With an object the doer takes -(y)A.', 'مع المفعول به يأخذ المنفذ ‎-(y)A.'] },
  { who: 'all', bad: 'Bu haber beni sevindi.', good: 'Bu haber beni sevindirdi.', why: ['The news is the cause: -dir.', 'الخبر هو السبب: ‎-dir.'] }
],
test: [
  ['mc', 'Dedem iyi görmüyor, bana her akşam gazete ___.', ['okutuyor', 'okuyor', 'okunuyor'], 0, 'I read, he makes me.', 'أنا أقرأ وهو يجعلني أفعل.', { skill: 'who' }],
  ['mc', 'Ali elbisesini ___ diktirdi.', ['terziye', 'terziyi', 'terzide mi'], 0, 'The doer takes -(y)e.', 'المنفذ يأخذ ‎-(y)e.', { skill: 'who' }],
  ['mc', 'Uçak gürültüsü beni ___.', ['uyandırdı', 'uyandı', 'uyudu'], 0, 'The noise woke me.', 'الضجيج أيقظني.', { skill: 'form' }],
  ['fill', 'Bana doğruyu söyle___ti.', 't', 'causative', 'söyle-t-ti.', 'söyle-t-ti.', { skill: 'form' }],
  ['suf', 'Yeni gözlük yap___dım.', 'tır', ['tır', 'dır', 'tir', 't'], 'yap: a → ı; p → t.', 'yap: حركة a ← ‏ı؛ وبعد p تأتي t.', { stem: 'yap', skill: 'form', no: { 't': ['-t comes after a vowel or a long verb.', '‎-t تأتي بعد حركة أو فعل طويل.'] } }],
  ['do', 'Who caused it? Bu soru …', 'مَن السبب؟ ‏Bu soru …', 'Çok düşündüm.', 'Bu soru beni çok düşündürdü.', 'beni düşün-dür-dü.', 'beni düşün-dür-dü.', { skill: 'form' }],
  ['do', 'You didn’t do it yourself (oğlum)', 'لم تفعلها بنفسك (oğlum)', 'Camları sildim.', 'Camları oğluma sildirdim.|Oğluma camları sildirdim.', 'oğlum-a sil-dir-dim.', 'oğlum-a sil-dir-dim.', { skill: 'who' }],
  ['tr', 'We had the house painted.', 'دهنّا البيت (عند دهّان).', 'Evi boyattık.|Biz evi boyattık.', { skill: 'who' }],
  ['tr', 'What makes you angry? (seni)', 'ما الذي يغضبك؟', 'Seni ne kızdırır?|Seni ne kızdırıyor?|Ne seni kızdırır?', { skill: 'form' }],
  ['fix', 'Bu şaka beni güldü.', 'Bu şaka beni güldürdü.', 'gül-dür-dü.', 'gül-dür-dü.', { skill: 'form' }]
],
recall: [['I had my hair cut.', 'قصصت شعري.', 'Saçımı kestirdim.'], ['You kept me waiting. (sen)', 'جعلتني أنتظر.', 'Beni beklettin.'], ['Don’t make me laugh! (sen)', 'لا تضحكني!', 'Beni güldürme!'], ['I had the car repaired by the mechanic.', 'أصلحت السيارة عند الميكانيكي.', 'Arabayı ustaya tamir ettirdim.'], ['This news made me happy.', 'هذا الخبر أفرحني.', 'Bu haber beni sevindirdi.'], ['to postpone the meeting', 'تأجيل الاجتماع', 'toplantıyı ertelemek'], ['prejudice', 'حكم مسبق', 'ön yargı']],
skills: { form: ['the ending', 'اللاحقة'], who: ['who does the job', 'مَن ينجز العمل'] }
});
