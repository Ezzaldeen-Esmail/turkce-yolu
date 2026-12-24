/* B2 · 6A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b2-6a', {
tag: 'b2-oysaki', min: 100, sittings: 3,
can: [['Set what is true against what people think', 'أن تقابل الحقيقة بما يظنه الناس'], ['Say “it turns out that …”', 'أن تقول «تبيّن أن …»'], ['Say luckily and unfortunately', 'أن تقول «لحسن الحظ» و«مع الأسف»'], ['Correct somebody politely', 'أن تصحح لشخص بلطف']],
warm: [
  ['b2-dolayli-isim', ['fill', 'Onun hasta olduğu___ sandım.', 'nu', 'object ending', 'olduğ-u-nu.', 'olduğ-u-nu.', { stem: 'olduğu' }]],
  ['a2-mis', ['fill', 'Ali evlen___! (yeni duydum)', 'miş', 'I just heard', 'evlen-miş.', 'evlen-miş.', { stem: 'evlen' }]],
  ['b1-ragmen', ['mc', 'Hasta ___ rağmen geldi.', ['olmasına', 'olduğu', 'olmak'], 0, 'rağmen wants -mAsInA.', '‏rağmen تطلب ‎-mAsInA.', { no: { 'olduğu': ['That goes with için or sürece.', 'هذه مع için أو sürece.'], 'olmak': ['The person and the case are missing.', 'ينقص الشخص والحالة.'] } }]]
],
intro: {
  title: 'Meğerse kedi yapmış', en: 'It turns out it was the cat', ar: 'تبيّن أنها القطة',
  scene: ['Four flatmates, one empty plate. This morning there was a cake on it.', 'أربعة شركاء في السكن وصحن فارغ. هذا الصباح كانت عليه كعكة.'],
  lines: [
    ['Tomás', 'Pastayı kim yedi? Herkes beni suçluyor, oysaki ben evde değildim!', 'Who ate the cake? Everybody blames me, whereas I wasn’t even at home!', 'مَن أكل الكعكة؟ الجميع يتهمني مع أنني لم أكن في البيت!'],
    ['Bilal', 'Mademki sen yemedin, üstündeki krema ne?', 'Since you didn’t eat it, what is that cream on you?', 'ما دمت لم تأكلها، فما هذه الكريمة عليك؟'],
    ['Tomás', 'Bu tıraş köpüğü!', 'That’s shaving foam!', 'هذه رغوة حلاقة!'],
    ['Yusuf', 'Durun! Kameraya baktım. Meğerse kedi yemiş!', 'Wait! I’ve looked at the camera. It turns out the cat ate it!', 'مهلًا! نظرت إلى الكاميرا. تبيّن أن القطة أكلتها!'],
    ['Bilal', 'Neyse ki çikolatalı değildi.', 'Luckily it wasn’t chocolate.', 'لحسن الحظ لم تكن بالشوكولاتة.'],
    ['Tomás', 'Ne yazık ki kimse benden özür dilemiyor …', 'Unfortunately nobody is apologising to me …', 'مع الأسف لا أحد يعتذر لي …']
  ],
  notice: [
    ['mc', '“Meğerse kedi yemiş.” When did Yusuf know?', [['Only now, and he is surprised', 'الآن فقط، وهو متفاجئ'], ['From the beginning', 'منذ البداية'], ['He still doesn’t know', 'لا يعرف بعد']], 0, 'meğerse: a late discovery.', '‏meğerse: اكتشاف متأخر.', { plain: true, pr: '\u200e“Meğerse kedi yemiş.”\u200e متى عرف يوسف؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Tomás’ın üstündeki neydi?', ['Tıraş köpüğü', 'Krema', 'Süt'], 0, '“Bu tıraş köpüğü!”', '«Bu tıraş köpüğü!»']
  ]
},
rules: [
  { h: ['oysaki, hâlbuki: but in truth', '‏oysaki, hâlbuki: بينما في الحقيقة'],
    p: [['The first sentence: what somebody thinks, says or expects. The second: how it really is. Beni zengin sanıyorlar; oysaki borcum var. oysa = oysaki; hâlbuki means the same.', 'الجملة الأولى: ما يظنه أحد أو يقوله أو يتوقعه. والثانية: الواقع. ‏Beni zengin sanıyorlar; oysaki borcum var.‎ ‏oysa = oysaki؛ و hâlbuki بالمعنى نفسه.']],
    check: [['mc', 'Onu tembel sanıyorlar; ___ gece de çalışıyor.', ['oysaki', 'bu yüzden', 'neyse ki'], 0, 'Belief against truth.', 'ظن مقابل حقيقة.', { skill: 'truth', no: { 'bu yüzden': ['Working at night is no result of that.', 'العمل ليلًا ليس نتيجة لذلك.'], 'neyse ki': ['That is “luckily”.', 'هذه «لحسن الحظ».'] } }]] },
  { h: ['ne var ki: however', '‏ne var ki: غير أن'],
    p: [['No belief is wrong here; the second sentence only limits the first: Ev çok güzel; ne var ki biraz küçük. In conversation ama does it all.', 'لا ظن خاطئًا هنا، بل الجملة الثانية تحدّ من الأولى فقط: ‏Ev çok güzel; ne var ki biraz küçük.‎ وفي المحادثة تكفي ama.']],
    check: [['mc', 'Teklif çok iyiydi; ___ kabul edemedim.', ['ne var ki', 'mademki', 'neyse ki'], 0, 'A limit: “however”.', 'غير أنني لم أستطع.', { skill: 'truth', no: { 'mademki': ['That is “since”.', 'هذه «ما دام».'], 'neyse ki': ['It was no luck.', 'لم يكن ذلك حظًا.'] } }]] },
  { h: ['meğerse + -mIş: it turns out', '‏meğerse + ‎-mIş: تبيّن أن'],
    p: [['You were wrong and have just found out: Onu hasta sandım; meğerse tatildeymiş. The verb takes -mIş or -(y)mIş. Short form: meğer.', 'كنت مخطئًا واكتشفت للتو: ‏Onu hasta sandım; meğerse tatildeymiş.‎ والفعل يأخذ ‎-mIş أو ‎-(y)mIş. والمختصر: ‏meğer.']],
    pair: [['Onu öğretmen sandım.', 'I thought that he was a teacher.', 'ظننته معلمًا.'], ['Meğerse doktormuş!', 'It turns out he is a doctor!', 'تبيّن أنه طبيب!']],
    check: [['b2-mademki', ['mc', 'Telefonumu çaldılar sandım; meğerse çantamda ___.', ['kalmış', 'kaldı', 'kalacak'], 0, 'meğerse goes with -mIş.', '‏meğerse مع ‎-mIş.', { skill: 'find', no: { 'kaldı': ['A discovery takes -mIş.', 'الاكتشاف يأخذ ‎-mIş.'], 'kalacak': ['That is the future.', 'هذه المستقبل.'] } }]]] },
  { h: ['mademki: since', '‏mademki: ما دام'],
    p: [['Something is clear to both; now draw the conclusion: Mademki geldin, yemeğe kal. Often an order or a question follows. Short form: madem.', 'أمر واضح للطرفين، والآن استنتج: ‏Mademki geldin, yemeğe kal.‎ وغالبًا يتبعها أمر أو سؤال. والمختصر: ‏madem.']],
    check: [['b2-mademki', ['mc', '___ bu kadar yorgunsun, git uyu.', ['Mademki', 'Meğerse', 'Oysaki'], 0, 'since you are so tired.', 'ما دمت متعبًا هكذا.', { skill: 'find', no: { 'Meğerse': ['That is a discovery with -mIş.', 'هذه اكتشاف مع ‎-mIş.'], 'Oysaki': ['Nothing is contradicted here.', 'لا تناقض هنا.'] } }]]] },
  { h: ['neyse ki, ne yazık ki', '‏neyse ki, ne yazık ki: لحسن الحظ، مع الأسف'],
    p: [['A good end: Düştüm; neyse ki bir şey olmadı. A bad end: Ne yazık ki bilet kalmamış. Both stand at the beginning of their sentence.', 'نهاية حسنة: ‏Düştüm; neyse ki bir şey olmadı.‎ ونهاية سيئة: ‏Ne yazık ki bilet kalmamış.‎ وكلتاهما في أول الجملة.']],
    check: [['b2-mademki', ['mc', 'Fren bozuldu; ___ çok yavaş gidiyorduk.', ['neyse ki', 'ne yazık ki', 'mademki'], 0, 'A good thing: luckily.', 'لحسن الحظ كنا بطيئين.', { skill: 'luck', no: { 'ne yazık ki': ['Going slowly was good.', 'البطء كان أمرًا حسنًا.'], 'mademki': ['That is “since”.', 'هذه «ما دام».'] } }]]] }
],
graded: [
  { h: ['1. Belief and truth', '1. ظن وحقيقة'], ex: [['Beni tanımadı; hâlbuki aynı sınıftaydık.', 'He didn’t recognise me, although we were in the same class.', 'لم يعرفني مع أننا كنا في صف واحد.'], ['Hava kötü olur sandık; oysaki güneşliydi.', 'We thought the weather would be bad; in fact it was sunny.', 'ظننا أن الجو سيكون سيئًا بينما كان مشمسًا.']] },
  { h: ['2. A discovery', '2. اكتشاف'], ex: [['Sessiz biri sanıyordum; meğerse çok komikmiş.', 'I thought he was quiet; it turns out he’s very funny.', 'كنت أظنه هادئًا فتبيّن أنه مرح جدًا.'], ['Meğer kapı kilitli değilmiş!', 'It turns out the door wasn’t locked!', 'تبيّن أن الباب لم يكن مقفلًا!']] },
  { h: ['3. Since, luckily, unfortunately', '3. ما دام، لحسن الحظ، مع الأسف'], ex: [['Mademki biliyorsun, neden söylemiyorsun?', 'Since you know, why don’t you say so?', 'ما دمت تعرف فلماذا لا تقول؟'], ['Ne yazık ki gelemem.', 'Unfortunately I can’t come.', 'مع الأسف لا أستطيع المجيء.'], ['Neyse ki yedek anahtar var.', 'Luckily there is a spare key.', 'لحسن الحظ هناك مفتاح احتياطي.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Bana neden selam vermedin?', 'Why didn’t you greet me?', 'لماذا لم تسلّم عليّ؟'], ['— Ne zaman?', 'When?', 'متى؟'], ['— Dün, parkta. Sana el salladım!', 'Yesterday, in the park. I waved to you!', 'أمس في الحديقة. لوّحت لك!'], ['— Meğerse o senmişsin! Gözlüğüm evdeydi.', 'So that was you! My glasses were at home.', 'إذن كان ذاك أنت! كانت نظارتي في البيت.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Herkes bu dağın sönmüş bir volkan olduğunu sanıyordu; oysaki içi hâlâ sıcakmış.', 'Everyone thought that this mountain was an extinct volcano; in fact its inside is still hot.', 'كان الجميع يظن أن هذا الجبل بركان خامد بينما ما زال داخله ساخنًا.'], ['Mademki ikimiz de aynı şeyi istiyoruz, neden iki saattir tartışıyoruz?', 'Since we both want the same thing, why have we been arguing for two hours?', 'ما دمنا نريد كلانا الشيء نفسه فلماذا نتجادل منذ ساعتين؟']] }
],
coreNote: ['Words for being right and wrong.', 'كلمات للصواب والخطأ.'],
core: [
  { h: ['Right and wrong', 'صواب وخطأ'], w: [['yanılmak', [['yanıldım', 'I was mistaken', 'أخطأت']], [['bu konuda yanılmak', 'to be wrong about this', 'يخطئ في هذا الأمر']]], ['yanlış inanış', [['yanlış inanışlar', 'false beliefs', 'معتقدات خاطئة']], [['yaygın bir yanlış inanış', 'a common false belief', 'معتقد خاطئ شائع']]], ['aldatmak', [['beni aldattı', 'he deceived me', 'خدعني']], [['müşteriyi aldatmak', 'to deceive the customer', 'خداع الزبون']]], ['olasılık', [['olasılığı', 'its probability', 'احتماله']], [['yüksek bir olasılık', 'a high probability', 'احتمال كبير']]], ['gösterge', [['göstergesi', 'a sign of it', 'مؤشره']], [['mutluluğun göstergesi', 'a sign of happiness', 'مؤشر على السعادة']]]] },
  { h: ['Body', 'الجسم'], w: [['bellek', [['belleğim', 'my memory', 'ذاكرتي']], [['kısa süreli bellek', 'short-term memory', 'الذاكرة قصيرة المدى']]], ['teşhis', [['teşhisi', 'its diagnosis', 'تشخيصه']], [['teşhis koymak', 'to make a diagnosis', 'وضع تشخيص']]], ['kesik', [['parmağımda kesik', 'a cut on my finger', 'جرح في إصبعي']], [['derin bir kesik', 'a deep cut', 'جرح عميق']]]] },
  { h: ['Hopes', 'آمال'], w: [['ummak', [['umarım', 'I hope', 'آمل']], [['iyi olmasını ummak', 'to hope that it will be good', 'يأمل أن يكون خيرًا']]], ['ruh ikizi', [['ruh ikizim', 'my soulmate', 'توأم روحي']], [['ruh ikizini bulmak', 'to find one’s soulmate', 'العثور على توأم الروح']]], ['gülünç', [['gülünç görünüyor', 'it looks ridiculous', 'يبدو مضحكًا']], [['gülünç bir şapka', 'a ridiculous hat', 'قبعة مضحكة']]]] }
],
extra: [['oysaki / oysa', 'whereas, in fact', 'بينما في الواقع'], ['hâlbuki', 'whereas, although', 'مع أن'], ['ne var ki', 'however', 'غير أن'], ['meğerse / meğer', 'it turns out', 'تبيّن أن'], ['mademki / madem', 'since, given that', 'ما دام'], ['neyse ki', 'luckily', 'لحسن الحظ'], ['ne yazık ki', 'unfortunately', 'مع الأسف'], ['ben de öyle sanıyordum', 'I used to think so too', 'كنت أظن ذلك أيضًا']],
guided: [
  ['match', [['oysaki', 'but in truth · بينما في الحقيقة'], ['meğerse', 'it turns out · تبيّن أن'], ['mademki', 'since · ما دام'], ['neyse ki', 'luckily · لحسن الحظ'], ['ne yazık ki', 'unfortunately · مع الأسف']], 'Match the word with its meaning.', 'صل الكلمة بمعناها.'],
  ['mc', 'Herkes onu mutlu sanıyor; ___ çok yalnız.', ['oysaki', 'mademki', 'neyse ki'], 0, 'They think one thing, the truth is another.', 'يظنون شيئًا والحقيقة غيره.', { skill: 'truth', hint: ['sanıyor: a belief. And the truth?', '‏sanıyor: ظن. والحقيقة؟'], see: ['Hava kötü olur sandık; oysaki güneşliydi.', 'We thought the weather would be bad; in fact it was sunny.', 'ظننا أن الجو سيكون سيئًا بينما كان مشمسًا.'], no: { 'mademki': ['That leads to a conclusion.', 'هذه تقود إلى نتيجة.'], 'neyse ki': ['Being lonely is no luck.', 'الوحدة ليست حظًا.'] } }],
  ['b2-mademki', ['fill', 'Onu öğretmen sanıyordum; meğerse doktor___.', 'muş', 'it turns out', 'doktor-muş.', 'doktor-muş.', { stem: 'doktor', skill: 'find', hint: ['A discovery has its own ending.', 'للاكتشاف لاحقته.'] }]],
  ['order', 'Çok çalıştı; ne var ki sınavı kazanamadı.', 'He worked hard; however, he couldn’t pass the exam.', 'اجتهد كثيرًا غير أنه لم ينجح في الامتحان.', { hint: ['The work first, then the limit.', 'الاجتهاد أولًا ثم الاستدراك.'] }],
  ['b2-mademki', ['mc', '___ yağmur yağıyor, evde kalalım.', ['Mademki', 'Meğerse', 'Hâlbuki'], 0, 'Since it is raining.', 'ما دامت تمطر.', { skill: 'find', hint: ['A clear fact, then a conclusion.', 'حقيقة واضحة ثم نتيجة.'], no: { 'Meğerse': ['Then: yağıyormuş.', 'عندها: ‏yağıyormuş.'], 'Hâlbuki': ['Staying in fits the rain.', 'البقاء في البيت يناسب المطر.'] } }]],
  ['b2-mademki', ['mc', 'Cüzdanımı otobüste unuttum; ___ şoför bulmuş.', ['neyse ki', 'ne yazık ki', 'mademki'], 0, 'A good end.', 'نهاية حسنة.', { skill: 'luck', hint: ['Is the end good or bad?', 'هل النهاية حسنة أم سيئة؟'], no: { 'ne yazık ki': ['Finding it is good news.', 'العثور عليها خبر جيد.'], 'mademki': ['That is “since”.', 'هذه «ما دام».'] } }]],
  ['fill', 'Bir saatte biter diyordu; hâl___ üç gün sürdü.', 'buki', 'the rest of the word', 'hâlbuki, one word.', '‏hâlbuki كلمة واحدة.', { skill: 'truth', hint: ['One word, another word for oysaki.', 'كلمة واحدة، مرادف oysaki.'] }],
  ['mc', 'Amcan sofrada yanlış bir şey söylüyor. Kibarca: …', ['Ben de öyle sanıyordum amca; meğerse doğru değilmiş.', 'Yanlış!', 'Mademki bilmiyorsun, sus.'], 0, 'You include yourself in the mistake.', 'تُشرك نفسك في الخطأ.', { skill: 'truth', hint: ['How can he keep his face?', 'كيف تحفظ له ماء وجهه؟'], no: { 'Yanlış!': ['True, but it spoils the dinner.', 'صحيح لكنه يفسد العشاء.'], 'Mademki bilmiyorsun, sus.': ['Very rude.', 'وقح جدًا.'] } }]
],
practice: [
  ['do', 'Join them with oysaki', 'اربطهما بـ oysaki', 'Beni kızgın sanıyor. Ben sadece yorgunum.', 'Beni kızgın sanıyor; oysaki ben sadece yorgunum.|Beni kızgın sanıyor, oysaki ben sadece yorgunum.|Beni kızgın sanıyor; oysaki sadece yorgunum.|Beni kızgın sanıyor oysaki ben sadece yorgunum.|Beni kızgın sanıyor. Oysaki ben sadece yorgunum.', 'oysaki opens the second sentence.', '‏oysaki تفتتح الجملة الثانية.', { skill: 'truth' }],
  ['b2-mademki', ['do', 'You have just found out: meğerse …', 'اكتشفت للتو: ‏meğerse …', 'Kapı açıktı.', 'Meğerse kapı açıkmış.|Meğer kapı açıkmış.', 'açık-mış.', '‏açık-mış.', { skill: 'find' }]],
  ['b2-mademki', ['do', 'Join them with mademki', 'اربطهما بـ mademki', 'Aç değilsin. Neden yiyorsun?', 'Mademki aç değilsin, neden yiyorsun?|Mademki aç değilsin neden yiyorsun?|Madem aç değilsin, neden yiyorsun?', 'mademki + the clear fact.', '‏mademki + الحقيقة الواضحة.', { skill: 'find' }]],
  ['b2-mademki', ['fill', 'Ne ___ ki maçı kaybettik.', 'yazık', 'one word', 'ne yazık ki.', '‏ne yazık ki.', { skill: 'luck' }]],
  ['b2-mademki', ['fill', 'Kimse yok sandım; meğerse herkes mutfakta___.', 'ymış', 'it turns out', 'mutfakta-y-mış.', 'mutfakta-y-mış.', { stem: 'mutfakta', skill: 'find' }]],
  ['b2-mademki', ['tr', 'Unfortunately there are no tickets left.', 'مع الأسف لم تبقَ تذاكر.', 'Ne yazık ki bilet kalmamış.|Ne yazık ki bilet kalmadı.|Ne yazık ki hiç bilet kalmamış.|Ne yazık ki hiç bilet kalmadı.', { skill: 'luck' }]],
  ['b2-mademki', ['tr', 'Since you’re here, help me. (sen)', 'ما دمت هنا فساعدني.', 'Mademki buradasın, bana yardım et.|Madem buradasın, bana yardım et.|Mademki buradasın bana yardım et.|Madem buradasın bana yardım et.', { skill: 'find' }]],
  ['b2-mademki', ['tr', 'Luckily nobody was hurt. (bir şey olmak, kimseye)', 'لحسن الحظ لم يُصب أحد.', 'Neyse ki kimseye bir şey olmadı.', { skill: 'luck' }]],
  ['fix', 'Hastaydım; oysaki işe gitmedim.', 'Hastaydım, bu yüzden işe gitmedim.|Hastaydım; bu yüzden işe gitmedim.|Hastaydım bu yüzden işe gitmedim.', 'A plain result: bu yüzden.', 'نتيجة عادية: ‏bu yüzden.', { skill: 'truth' }],
  ['b2-mademki', ['fix', 'Meğerse o senin kardeşin.', 'Meğerse o senin kardeşinmiş.', 'kardeşin-miş.', '‏kardeşin-miş.', { skill: 'find' }]],
  ['build', 'otel / çok güzel / ne var ki / deniz- / uzak (idi)', 'Otel çok güzeldi; ne var ki denizden uzaktı.|Otel çok güzeldi, ne var ki denizden uzaktı.|Otel çok güzeldi. Ne var ki denizden uzaktı.|Otel çok güzeldi; ne var ki denize uzaktı.|Otel çok güzeldi, ne var ki denize uzaktı.', 'Praise the hotel, and add one “but”.', 'امدح الفندق وأضف «لكن» واحدة.', { skill: 'truth' }]
],
dictation: [['Meğerse kapı açıkmış.', 'It turns out the door was open.', 'تبيّن أن الباب كان مفتوحًا.'], ['Ne yazık ki gelemem.', 'Unfortunately I can’t come.', 'مع الأسف لا أستطيع المجيء.'], ['Mademki biliyorsun, neden söylemiyorsun?', 'Since you know, why don’t you say so?', 'ما دمت تعرف فلماذا لا تقول؟']],
readMore: [
  ['mc', 'Who wins the “war” at breakfast?', [['Both teach each other something', 'كلاهما يعلّم الآخر شيئًا'], ['Only the teacher', 'المعلم وحده'], ['Only the grandmother', 'الجدة وحدها']], 0, 'She learns about lightning, he about care.', 'هي تتعلم عن الصاعقة وهو عن الرعاية.', { plain: true, pr: 'مَن يفوز في «حرب» الفطور؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', '“Doğru, dayın bunun kanıtı.” What is she doing?', [['joking about her son', 'تمزح بشأن ابنها'], ['giving scientific proof', 'تقدم دليلًا علميًا'], ['asking a question', 'تطرح سؤالًا']], 0, 'The uncle uses only ten per cent …', 'الخال يستخدم عشرة بالمئة فقط …', { plain: true, pr: '\u200e“Doğru, dayın bunun kanıtı.”\u200e ماذا تفعل الجدة؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Name two false beliefs and the truth, with oysaki and hâlbuki. Then say how it ends.', 'أغلق النص. اذكر معتقدين خاطئين والحقيقة مع oysaki و hâlbuki. ثم قل كيف انتهى.'], model: 'Birçok kişi beynimizin yüzde onunu kullandığımızı sanıyor; hâlbuki hemen hemen hepsini kullanıyoruz. Yıldırımın aynı yere iki kez düşmediği söylenir; oysaki yüksek binalara çok kez düşer. Nezleyi soğuk değil, virüsler yapıyor. Yine de öğretmen yağmurda ninesinin beresini taktı. Meğerse ninesinin de bir bilimi varmış!' },
mission: { title: ['I used to believe …', 'كنت أصدق أن …'], task: ['Tell about something you believed for a long time that was wrong. How did you find out? Aloud first, then in writing.', 'احكِ عن شيء صدقته طويلًا وكان خطأ. كيف اكتشفت ذلك؟ بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['What you believed: … sanıyordum', 'ماذا كنت تظن: ‏… sanıyordum'], ['The truth: oysaki / hâlbuki', 'الحقيقة: ‏oysaki / hâlbuki'], ['How you found out: meğerse … -mIş', 'كيف اكتشفت: ‏meğerse … -mIş'], ['Luck or bad luck: neyse ki / ne yazık ki', 'حظ حسن أو سيئ: ‏neyse ki / ne yazık ki'], ['A conclusion for others: mademki', 'نتيجة للآخرين: ‏mademki']],
  model: 'Çocukken ayın beni takip ettiğini sanıyordum. Arabada nereye gitsek, ay da geliyordu! Bunu kimseye söylemedim; sadece benim ayım olduğunu düşünüyordum. Oysaki herkes aynı şeyi görüyor, çünkü ay çok uzakta. Bunu okulda öğrendim ve çok üzüldüm. Meğerse kardeşim de aynı şeye inanmış! Neyse ki üzüntümüz uzun sürmedi. Mademki ay hepimizin, ona birlikte bakabiliriz, dedik. Uzaktaki aileme hâlâ her dolunayda telefon ediyorum.' },
aloud: ['Meğerse kapı açıkmış!', 'Ne yazık ki gelemem.', 'Neyse ki bir şey olmadı.', 'Ben de öyle sanıyordum.'],
auto: { min: 65, need: [['any', 1, 'oysaki|oysa|hâlbuki', 'oysaki, hâlbuki', 'oysaki, hâlbuki'], ['any', 1, 'meğer', 'meğerse', 'meğerse'], ['any', 1, 'neyse|yazık|madem', 'neyse ki, ne yazık ki, mademki', '‏neyse ki, ne yazık ki, mademki']] },
slips: [
  { who: 'ar', bad: 'Meğerse o evde. (I just found out)', good: 'Meğerse o evdeymiş.', why: ['“Tabayyana anna …”: Turkish shows the discovery on the verb: -(y)mIş.', '«تبيّن أن …»: التركية تُظهر الاكتشاف على الفعل: ‎-(y)mIş.'] },
  { who: 'en', bad: 'Mademki 2020 burada oturuyorum. (since 2020)', good: '2020’den beri burada oturuyorum.', why: ['English “since” has two meanings; mademki is only the reason.', '‏mademki للسبب فقط لا للزمن.'] },
  { who: 'all', bad: 'halbu ki, neyseki', good: 'hâlbuki, neyse ki', why: ['hâlbuki, oysaki, mademki in one word; neyse ki and ne yazık ki apart.', '‏hâlbuki, oysaki, mademki كلمة واحدة؛ ‏neyse ki و ne yazık ki منفصلة.'] },
  { who: 'all', bad: 'Yağmur yağdı; hâlbuki ıslandım.', good: 'Yağmur yağdı, bu yüzden ıslandım.', why: ['A plain result needs bu yüzden.', 'النتيجة العادية تحتاج bu yüzden.'] }
],
test: [
  ['mc', 'Bana “gelmem” dedi; hâlbuki ___.', ['ilk o geldi', 'gelmedi', 'çok yorgun'], 0, 'The opposite happened.', 'حدث العكس.', { skill: 'truth' }],
  ['b2-mademki', ['mc', 'Yeni komşuyu soğuk biri sandım; ___ çok utangaçmış.', ['meğerse', 'mademki', 'ne yazık ki'], 0, 'A discovery with -mIş.', 'اكتشاف مع ‎-mIş.', { skill: 'find' }]],
  ['b2-mademki', ['mc', '___ sen pişirdin, bulaşıkları ben yıkarım.', ['Mademki', 'Meğerse', 'Oysaki'], 0, 'A fair conclusion.', 'نتيجة منصفة.', { skill: 'find' }]],
  ['b2-mademki', ['mc', 'Doktor geldiğinde ___ çok geçti.', ['ne yazık ki', 'neyse ki', 'mademki'], 0, 'A bad end.', 'نهاية سيئة.', { skill: 'luck' }]],
  ['mc', 'Araba çok hızlı; ___ çok yakıt harcıyor.', ['ne var ki', 'mademki', 'neyse ki'], 0, 'It limits the praise.', 'تحدّ من المدح.', { skill: 'truth' }],
  ['b2-mademki', ['do', 'You have just found out: meğerse …', 'اكتشفت للتو: ‏meğerse …', 'Bugün tatil.', 'Meğerse bugün tatilmiş.|Meğer bugün tatilmiş.', 'tatil-miş.', '‏tatil-miş.', { skill: 'find' }]],
  ['b2-mademki', ['tr', 'Luckily I have an umbrella.', 'لحسن الحظ لدي مظلة.', 'Neyse ki şemsiyem var.|Neyse ki bir şemsiyem var.', { skill: 'luck' }]],
  ['tr', 'I used to think so too.', 'كنت أظن ذلك أيضًا.', 'Ben de öyle sanıyordum.|Ben de öyle zannediyordum.', { skill: 'truth' }],
  ['b2-mademki', ['fix', 'Neyse ki kaza yaptı.', 'Ne yazık ki kaza yaptı.', 'An accident is no luck.', 'الحادث ليس حظًا.', { skill: 'luck' }]],
  ['b2-mademki', ['fix', 'Meğerse iki kardeşi var.', 'Meğerse iki kardeşi varmış.', 'var → varmış.', '‏var ← varmış.', { skill: 'find' }]]
],
recall: [['It turns out the door was open.', 'تبيّن أن الباب كان مفتوحًا.', 'Meğerse kapı açıkmış.'], ['Unfortunately I can’t come.', 'مع الأسف لا أستطيع المجيء.', 'Ne yazık ki gelemem.'], ['Luckily nothing happened.', 'لحسن الحظ لم يحدث شيء.', 'Neyse ki bir şey olmadı.'], ['Since you know, why don’t you say so? (sen)', 'ما دمت تعرف فلماذا لا تقول؟', 'Mademki biliyorsun, neden söylemiyorsun?'], ['They think I’m rich; in fact I have debts.', 'يظنونني غنيًا بينما عليّ ديون.', 'Beni zengin sanıyorlar; oysaki borcum var.'], ['I used to think so too.', 'كنت أظن ذلك أيضًا.', 'Ben de öyle sanıyordum.'], ['a common false belief', 'معتقد خاطئ شائع', 'yaygın bir yanlış inanış']],
skills: { truth: ['belief and truth', 'ظن وحقيقة'], find: ['discovery and conclusion', 'اكتشاف ونتيجة'], luck: ['luck and regret', 'الحظ والأسف'] }
});
