/* C1 · 7C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-7c', {
tag: 'c1-sayesinde', min: 95, sittings: 3,
can: [['Thank and blame: sayesinde, yüzünden', 'أن تشكر وتلوم: ‏sayesinde, yüzünden'], ['Give a neutral cause: nedeniyle', 'أن تذكر سببًا محايدًا: ‏nedeniyle'], ['Use diye for a thought, a purpose, a name', 'أن تستخدم diye لفكرة أو غاية أو اسم'], ['Introduce a traditional art', 'أن تعرّف بفن تقليدي']],
warm: [
  ['b2-digi-icin', ['fill', 'Hasta oldu___ için gelmedi. (o)', 'ğu', 'because he was', 'oldu-ğ-u.', 'oldu-ğ-u.', { stem: 'oldu' }]],
  ['c1-mis-oldugu', ['mc', 'Göstermiş ___ ilgiye teşekkür ederiz. (siz)', ['olduğunuz', 'olan', 'olduğum'], 0, 'You showed it.', 'أنتم أبديتموه.', { no: { 'olan': ['Interest shows nothing itself.', 'الاهتمام لا يُبدي شيئًا بنفسه.'], 'olduğum': ['That is “I”.', 'هذه «أنا».'] } }]],
  ['a2-diye', ['fill', '“Kim o?” ___ sordu.', 'diye', 'after quoted words', '“…” diye sordu.', '‏“…” diye sordu: سأل قائلًا.']]
],
intro: {
  title: 'Senin yüzünden mi, senin sayende mi?', en: 'Your fault or thanks to you?', ar: 'بسببك أم بفضلك؟',
  scene: ['A marbling course. Bilal has sneezed over the water basin, just as Defne was putting down her paper.', 'دورة فن الإبرو. عطس بلال فوق حوض الماء بينما كانت دفنه تضع ورقتها.'],
  lines: [
    ['Defne', 'Bilal! Senin yüzünden lalem dağıldı!', 'Bilal! Because of you my tulip has fallen apart!', 'بلال! بسببك تبعثرت زهرتي!'],
    ['Bilal', 'Özür dilerim! Boya tozu yüzünden hapşırdım.', 'I’m sorry! I sneezed because of the paint dust.', 'آسف! عطست بسبب غبار الصبغ.'],
    ['Usta', 'Durun, bakayım … Bu lale değil artık. Uçan bir kuş.', 'Wait, let me see … This isn’t a tulip any more. It’s a flying bird.', 'مهلًا، دعوني أنظر … لم تعد هذه زهرة. إنها طائر يطير.'],
    ['Defne', 'Gerçekten! Kaybolmasın diye hemen kâğıdı koyayım.', 'Really! I’ll put the paper down at once so that it doesn’t vanish.', 'حقًا! سأضع الورقة فورًا كي لا يختفي.'],
    ['Bilal', 'Yani benim sayemde oldu, değil mi?', 'So it’s thanks to me, isn’t it?', 'إذن كان ذلك بفضلي، أليس كذلك؟'],
    ['Defne', 'Altına “Hapşırık” diye yazarım!', 'I’ll write “Sneeze” underneath!', 'سأكتب تحته «عطسة»!']
  ],
  notice: [
    ['mc', 'Senin yüzünden / senin sayende. What changes?', [['blame or thanks', 'لوم أو شكر'], ['past or future', 'ماضٍ أو مستقبل'], ['one or many', 'واحد أو كثير']], 0, 'yüzünden: bad. sayesinde: good.', '‏yüzünden: سيئ. ‏sayesinde: حسن.', { plain: true, pr: '\u200eSenin yüzünden / senin sayende.\u200e ما الذي يتغير؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Lale sonunda ne oldu?', ['Kuş', 'Gemi', 'Bulut'], 0, '“Uçan bir kuş.”', '«Uçan bir kuş.» طائر يطير.']
  ]
},
rules: [
  { h: ['Blame: yüzünden', 'اللوم: ‏yüzünden'],
    p: [['The result is bad. With persons: benim yüzümden, senin yüzünden, bizim yüzümüzden. With things no ending: trafik yüzünden.', 'النتيجة سيئة. مع الأشخاص: ‏benim yüzümden, senin yüzünden, bizim yüzümüzden. ومع الأشياء دون لاحقة: ‏trafik yüzünden.']],
    check: [['mc', 'Buz ___ düştüm.', ['yüzünden', 'sayesinde', 'sayemde'], 0, 'A bad result.', 'نتيجة سيئة.', { skill: 'tone', no: { 'sayesinde': ['Are you glad you fell?', 'هل أنت سعيد بسقوطك؟'], 'sayemde': ['That is “thanks to me”.', 'هذه «بفضلي».'] } }]] },
  { h: ['Thanks: sayesinde', 'الشكر: ‏sayesinde'],
    p: [['The result is good. benim sayemde, senin sayende, sizin sayenizde; burs sayesinde. For something bad it is irony: Senin sayende treni kaçırdık!', 'النتيجة حسنة. ‏benim sayemde, senin sayende, sizin sayenizde؛ ‏burs sayesinde. وللأمر السيئ سخرية: ‏Senin sayende treni kaçırdık!']],
    parts: [[[['saye', 's', 'favour', 'فضل'], ['niz', 'o', 'your', 'ـكم'], ['de', 'c', 'in', 'بـ']], 'thanks to you', 'بفضلكم']],
    check: [['mc', 'Sizin ___ bu işi bitirdik, sağ olun!', ['sayenizde', 'yüzünüzden', 'sayesinde'], 0, 'Thanks, to siz.', 'شكر لـ siz.', { skill: 'tone', no: { 'yüzünüzden': ['That blames them.', 'هذه تلومهم.'], 'sayesinde': ['siz wants sayenizde.', '‏siz تطلب sayenizde.'] } }]] },
  { h: ['Neutral: nedeniyle, -DAn dolayı', 'محايد: ‏nedeniyle, -DAn dolayı'],
    p: [['No blame, no thanks: news, signs, letters. Kar nedeniyle yollar kapalı. Kardan dolayı yollar kapalı. A sentence too: hasta olduğundan dolayı.', 'لا لوم ولا شكر: أخبار ولافتات ورسائل. ‏Kar nedeniyle yollar kapalı.‎ ‏Kardan dolayı yollar kapalı.‎ وجملة أيضًا: ‏hasta olduğundan dolayı.']],
    check: [['mc', 'A sign on the door: “Onarım ___ kapalıyız.”', ['nedeniyle', 'sayesinde', 'diye'], 0, 'Neutral, for a sign.', 'محايدة، للافتة.', { pr: 'لافتة على الباب: ‏“Onarım ___ kapalıyız.”', skill: 'tone', no: { 'sayesinde': ['Thanks to the repair you are shut?', 'مغلقون بفضل الإصلاح؟'], 'diye': ['diye wants a sentence.', '‏diye تطلب جملة.'] } }]] },
  { h: ['diye: what was in the head', '‏diye: ما كان في الذهن'],
    p: [['A thought: Misafir gelecek diye kek yaptım (perhaps nobody came). A purpose: Uyanmasın diye yavaş yürüdüm. A wish ending makes it a purpose.', 'فكرة: ‏Misafir gelecek diye kek yaptım (ربما لم يأتِ أحد). غاية: ‏Uyanmasın diye yavaş yürüdüm.‎ لاحقة التمني تجعلها غاية.']],
    pair: [['Yağmur yağacak diye çıkmadım.', 'I didn’t go out, thinking it would rain.', 'لم أخرج ظنًا أن المطر سيهطل.'], ['Islanmayayım diye çıkmadım.', 'I didn’t go out so as not to get wet.', 'لم أخرج كي لا أبتل.']],
    check: [['c1-diye', ['mc', 'Bebek ___ diye telefonu kapattım.', ['uyanmasın', 'uyanır mı', 'uyanınca'], 0, 'A purpose: so that not …', 'غاية: كي لا …', { skill: 'diye', no: { 'uyanır mı': ['That is a question.', 'هذا سؤال.'], 'uyanınca': ['That is “when he wakes”.', 'هذه «عندما يستيقظ».'] } }]]] },
  { h: ['diye: called', '‏diye: يُدعى'],
    p: [['Nalan diye biri aradı: someone called Nalan. Suya resim yapma sanatı var, ebru diye. And after a cry: “İmdat!” diye bağırdı.', '‏Nalan diye biri aradı:‎ اتصلت واحدة اسمها نالان. وبعد صيحة: ‏“İmdat!” diye bağırdı صاح: «النجدة!».']],
    check: [['c1-diye', ['mc', '“Mavi Köşe ___ bir kafe arıyorum.”', ['diye', 'için', 'nedeniyle'], 0, 'A café called Mavi Köşe.', 'مقهى اسمه Mavi Köşe.', { skill: 'diye', no: { 'için': ['That is “for”.', 'هذه «لأجل».'], 'nedeniyle': ['That is “due to”.', 'هذه «بسبب».'] } }]]] }
],
graded: [
  { h: ['1. Blame and thanks', '1. لوم وشكر'], ex: [['Senin yüzünden geç kaldık.', 'We’re late because of you.', 'تأخرنا بسببك.'], ['Senin sayende yetiştik.', 'We made it thanks to you.', 'لحقنا بفضلك.']] },
  { h: ['2. Neutral', '2. محايد'], ex: [['Kar nedeniyle okullar tatil.', 'Schools are closed due to snow.', 'المدارس مغلقة بسبب الثلج.'], ['Yoğun ilgiden dolayı sergi uzatıldı.', 'The exhibition was extended due to great interest.', 'مُدّد المعرض بسبب الاهتمام الكبير.']] },
  { h: ['3. diye', '3. استعمالات diye'], ex: [['Unutmayayım diye elime yazdım.', 'I wrote it on my hand so that I wouldn’t forget.', 'كتبته على يدي كي لا أنسى.'], ['Kapalıdır diye gitmedik.', 'We didn’t go, thinking it would be closed.', 'لم نذهب ظنًا أنه مغلق.'], ['Selim diye biri seni sordu.', 'Someone called Selim asked for you.', 'سأل عنك شخص اسمه سليم.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Neden bu kadar çok ekmek aldın?', 'Why did you buy so much bread?', 'لماذا اشتريت كل هذا الخبز؟'], ['— Misafir gelecek diye.', 'Because I thought guests were coming.', 'ظننت أن ضيوفًا سيأتون.'], ['— Onlar dün geldi ya!', 'They came yesterday!', 'لقد أتوا أمس!'], ['— O zaman martılar benim sayemde bayram edecek.', 'Then the seagulls will have a feast thanks to me.', 'إذن ستحتفل النوارس بفضلي.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Savaş nedeniyle atölyeler kapandı, ama bir tek usta sayesinde bu sanat bugün on iki gencin elinde yaşıyor.', 'Due to the war the workshops closed; but thanks to a single master this art lives today in the hands of twelve young people.', 'أُغلقت الورش بسبب الحرب، لكن بفضل أستاذ واحد يعيش هذا الفن اليوم في أيدي اثني عشر شابًا.'], ['Eski ustalar kibirli görünmeyelim diye adlarını yazmaya çekinirlermiş; bugün o tevazu yüzünden kimin eseri olduğunu bilmiyoruz.', 'The old masters are said to have been shy of writing their names so as not to seem proud; because of that modesty we don’t know today whose work it is.', 'يقال إن الأساتذة القدماء كانوا يتحرجون من كتابة أسمائهم كي لا يبدوا متكبرين؛ وبسبب ذلك التواضع لا نعرف اليوم لمن العمل.']] }
],
coreNote: ['Six words: four traditional arts and two you can use anywhere.', 'ست كلمات: أربعة فنون تقليدية واثنتان تصلحان في كل مكان.'],
core: [
  { h: ['Traditional arts', 'فنون تقليدية'], w: [['ebru', [['ebrusu', 'her marbling', 'لوحة الإبرو خاصتها']], [['ebru yapmak', 'to do marbling', 'ممارسة فن الإبرو']]], ['hat sanatı', [['hattat', 'calligrapher', 'خطاط']], [['hat sanatını öğrenmek', 'to learn calligraphy', 'تعلم فن الخط']]], ['çini', [['çinili', 'tiled', 'مكسو بالقاشاني']], [['İznik çinisi', 'an İznik tile', 'قاشاني إزنيق']]], ['tezhip', [['tezhipli', 'illuminated', 'مذهّب']], [['altınla yapılan tezhip', 'illumination done in gold', 'تذهيب بالذهب']]]] },
  { h: ['Everywhere', 'في كل مكان'], w: [['motif', [['motifi', 'its motif', 'زخرفته']], [['lale motifi', 'a tulip motif', 'زخرفة زهرة التوليب']]], ['etkilenmek', [['etkilendim', 'I was impressed', 'تأثرت']], [['bir sanatçıdan etkilenmek', 'to be influenced by an artist', 'التأثر بفنان']]]] }
],
extra: [['nedeniyle', 'due to', 'بسبب'], ['-DAn dolayı', 'because of', 'بسبب'], ['yüzünden', 'because of (blame)', 'بسبب (لوم)'], ['sayesinde', 'thanks to', 'بفضل'], ['usta', 'master', 'أستاذ، معلم'], ['çırak', 'apprentice', 'صبي متدرب'], ['damla', 'drop', 'قطرة'], ['gelenek', 'tradition', 'تقليد']],
guided: [
  ['match', [['senin yüzünden', 'it’s your fault · بسببك'], ['senin sayende', 'thanks to you · بفضلك'], ['kar nedeniyle', 'due to snow · بسبب الثلج'], ['üşümesin diye', 'so that she isn’t cold · كي لا تبرد'], ['Nur diye bir kız', 'a girl called Nur · فتاة اسمها نور']], 'Match the phrase with its meaning.', 'صل العبارة بمعناها.'],
  ['mc', 'Bu ilaç ___ ağrım geçti.', ['sayesinde', 'yüzünden', 'rağmen'], 0, 'A good result.', 'نتيجة حسنة.', { skill: 'tone', hint: ['Are you glad?', 'هل أنت سعيد؟'], see: ['Senin sayende yetiştik.', 'We made it thanks to you.', 'لحقنا بفضلك.'], no: { 'yüzünden': ['That blames the medicine.', 'هذه تلوم الدواء.'], 'rağmen': ['Then: ilaca rağmen.', 'عندها: ‏ilaca rağmen.'] } }],
  ['fill', 'Benim yüz___ ağladı, çok üzgünüm.', 'ümden', 'because of me', 'yüz-üm-den.', 'yüz-üm-den.', { stem: 'yüz', skill: 'tone', hint: ['my + -DAn', '«ـي» + ‎-DAn'] }],
  ['order', 'Yoğun sis nedeniyle vapurlar çalışmıyor.', 'The ferries aren’t running due to dense fog.', 'العبّارات لا تعمل بسبب الضباب الكثيف.', { hint: ['The cause first, as in the news.', 'السبب أولًا كما في الأخبار.'] }],
  ['fill', 'Grip___ dolayı evde kaldım.', 'ten', 'ablative', 'grip-ten dolayı.', '‏grip-ten dolayı.', { stem: 'grip', skill: 'tone', hint: ['dolayı wants -DAn; p is hard.', '‏dolayı تطلب ‎-DAn، و p مهموس.'] }],
  ['c1-diye', ['mc', 'Kimse ___ diye sessizce konuştular.', ['duymasın', 'duyar', 'duydu'], 0, 'A purpose with -sIn.', 'غاية مع ‎-sIn.', { skill: 'diye', hint: ['so that nobody …', 'كي لا يـ… أحد'], no: { 'duyar': ['Then they would want to be heard.', 'عندها كأنهم يريدون أن يُسمعوا.'], 'duydu': ['It hasn’t happened.', 'لم يحدث ذلك.'] } }]],
  ['c1-diye', ['fill', 'Nehir ___ bir komşumuz var, seni tanıyormuş.', 'diye', 'called', 'Nehir diye.', '‏Nehir diye: اسمها نهير.', { skill: 'diye', hint: ['the word for “called”', 'كلمة «اسمها»'] }]],
  ['c1-diye', ['mc', '“Sınav zor olacak diye çok çalıştım.” Was it hard?', [['We don’t know; he thought so', 'لا نعرف؛ ظن ذلك'], ['Yes, certainly', 'نعم، بالتأكيد'], ['There was no exam', 'لم يكن هناك امتحان']], 0, 'diye: what was in his head.', '‏diye: ما كان في ذهنه.', { plain: true, pr: '\u200e“Sınav zor olacak diye çok çalıştım.”\u200e هل كان صعبًا؟', skill: 'diye', hint: ['A thought, not a fact.', 'فكرة لا حقيقة.'], no: { 'Yes, certainly': ['Then: zor olduğu için.', 'عندها: ‏zor olduğu için.'] } }]]
],
practice: [
  ['do', 'Thank him (sen)', 'اشكره', 'Bana yardım ettin. İşi buldum.', 'Senin sayende iş buldum.|Senin sayende işi buldum.|İşi senin sayende buldum.', 'senin sayende.', '‏senin sayende: بفضلك.', { skill: 'tone' }],
  ['do', 'Blame the noise', 'لُم الضجيج', 'Gürültü vardı. Uyuyamadım.', 'Gürültü yüzünden uyuyamadım.', 'gürültü yüzünden.', '‏gürültü yüzünden.', { skill: 'tone' }],
  ['do', 'Make it a sign (nedeniyle)', 'اجعلها لافتة', 'Bayram var. Kapalıyız.', 'Bayram nedeniyle kapalıyız.', 'bayram nedeniyle.', '‏bayram nedeniyle.', { skill: 'tone' }],
  ['c1-diye', ['do', 'Say the purpose with diye', 'اذكر الغاية بـ diye', 'Çocuk düşmesin. Elini tuttum.', 'Çocuk düşmesin diye elini tuttum.', 'düşmesin diye.', '‏düşmesin diye.', { skill: 'diye' }]],
  ['fill', 'Sizin saye___ Türkçem çok ilerledi.', 'nizde', 'thanks to you, siz', 'saye-niz-de.', 'saye-niz-de.', { stem: 'saye', skill: 'tone' }],
  ['c1-diye', ['fill', 'Geç kal___ diye taksiye bindim. (ben, −)', 'mayayım', 'so that I’m not …', 'kal-ma-y-ayım.', 'kal-ma-y-ayım.', { stem: 'kal', skill: 'diye' }]],
  ['tr', 'We’re late because of you. (sen)', 'تأخرنا بسببك.', 'Senin yüzünden geç kaldık.', { skill: 'tone' }],
  ['tr', 'Schools are closed due to snow. (tatil)', 'المدارس مغلقة بسبب الثلج.', 'Kar nedeniyle okullar tatil.|Okullar kar nedeniyle tatil.|Kardan dolayı okullar tatil.|Okullar kardan dolayı tatil.', { skill: 'tone' }],
  ['c1-diye', ['tr', 'I wrote it down so that I wouldn’t forget.', 'كتبته كي لا أنسى.', 'Unutmayayım diye yazdım.|Unutmayayım diye not aldım.|Onu unutmayayım diye yazdım.', { skill: 'diye' }]],
  ['fix', 'Öğretmenim yüzünden Türkçeyi sevdim.', 'Öğretmenim sayesinde Türkçeyi sevdim.', 'A good result: sayesinde.', 'نتيجة حسنة: ‏sayesinde.', { skill: 'tone' }],
  ['build', 'Rana / diye / biri / sen / ara- (duydum)', 'Rana diye biri seni aramış.', 'Tell your friend who called.', 'أخبر صديقك مَن اتصل.', { skill: 'diye' }]
],
dictation: [['Senin sayende yetiştik.', 'We made it thanks to you.', 'لحقنا بفضلك.'], ['Kar nedeniyle okullar tatil.', 'Schools are closed due to snow.', 'المدارس مغلقة بسبب الثلج.'], ['Unutmayayım diye elime yazdım.', 'I wrote it on my hand so that I wouldn’t forget.', 'كتبته على يدي كي لا أنسى.']],
readMore: [
  ['mc', 'Why did Feride close the sketchbook?', [['In marbling you cannot plan everything', 'في الإبرو لا يمكنك التخطيط لكل شيء'], ['The drawings were ugly', 'كانت الرسوم قبيحة'], ['She needed the table', 'احتاجت إلى الطاولة']], 0, 'Water repeats no shape.', 'الماء لا يكرر شكلًا.', { plain: true, pr: 'لماذا أغلقت فريدة دفتر الرسوم؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', 'What does Giulia’s small signature on the back show?', [['Both traditions live in her', 'التقليدان يعيشان فيها'], ['She is ashamed', 'هي خجولة من عملها'], ['She has no pen', 'ليس لديها قلم']], 0, 'She signs, but hides the name.', 'توقّع لكنها تخفي الاسم.', { plain: true, pr: 'ماذا يُظهر توقيع جوليا الصغير في الخلف؟', ask: ['A detail and its meaning', 'تفصيل ومعناه'] }]
],
summary: { task: ['Close the text. How did Giulia come to the studio, what were the two rules, what went wrong and what did she learn? Use yüzünden and sayesinde.', 'أغلق النص. كيف وصلت جوليا إلى الورشة، وما القاعدتان، وماذا فسد، وماذا تعلمت؟ استخدم yüzünden و sayesinde.'], model: 'Giulia yağmurdan dolayı küçük bir atölyeye girdi ve ebruyu gördü. Feride Hanım ona suyun hiçbir şekli tekrarlamadığını söyledi. İki yıl boyunca acelesi yüzünden ebruları bozuldu. Üçüncü yıl hiçbir şey planlamadan bir damla bıraktı ve ustası kâğıdı ilk kez kendisi uzattı. Giulia, Feride Hanım sayesinde bir şeyi tutmadan sevmeyi öğrendi.' },
mission: { title: ['An art from home', 'فن من بلدي'], task: ['Introduce a craft, a dish or a song from your country to Turkish friends. What is it, how is it done, why does it live on or disappear? Aloud first, then in writing.', 'عرّف أصدقاء أتراكًا بحِرفة أو طبق أو أغنية من بلدك. ما هو، كيف يُصنع، لماذا يبقى أو يزول؟ بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['Its name: … diye bir …', 'اسمه: ‏… diye bir …'], ['How it is done, in two steps', 'كيف يُصنع في خطوتين'], ['Why like that: -sIn diye', 'لماذا هكذا: ‎-sIn diye'], ['What threatens it: yüzünden / nedeniyle', 'ما الذي يهدده: ‏yüzünden / nedeniyle'], ['Thanks to whom it lives: sayesinde', 'بفضل مَن يعيش: ‏sayesinde']],
  model: 'Ailemin işi, altın telle işlenen kemerlerdi; dedem onlara “sabır” diye bir isim takmıştı. Önce kumaş gerilir, sonra ince tel, kırılmasın diye yavaşça çekilir. Bir kemer dört ay sürer. Ucuz makine işleri yüzünden ustaların çoğu dükkânını kapattı. Göç nedeniyle benim ailem de dağıldı. Yine de bu iş ölmedi: Ablam sayesinde bugün İstanbul’da altı kadın aynı teli çekiyor. Ablam onlara ilk gün hep aynı şeyi söylüyormuş: “Acele etmeyin; tel, elin yalan söylediğini anlar.”' },
aloud: ['Senin sayende yetiştik.', 'Benim yüzümden oldu, özür dilerim.', 'Unutmayayım diye yazdım.', 'Selim diye biri seni sordu.'],
auto: { min: 65, need: [['any', 1, 'yüzünden|nedeniyle|dolayı|yüzümden', 'yüzünden, nedeniyle', '‏yüzünden, nedeniyle'], ['any', 1, 'sayesinde|sayende|sayemde|sayenizde', 'sayesinde', '‏sayesinde'], ['any', 1, 'diye', 'diye', '‏diye']] },
slips: [
  { who: 'ar', bad: 'Senin yüzünden başardım, teşekkürler!', good: 'Senin sayende başardım, teşekkürler!', why: ['“Bi-sababika” can be neutral in Arabic; yüzünden never is.', '«بسببك» قد تكون محايدة في العربية، أما yüzünden فلا.'] },
  { who: 'en', bad: 'Benim adım diye Nalan.', good: 'Nalan diye biri … / Adım Nalan.', why: ['diye stands after the name.', '‏diye تأتي بعد الاسم.'] },
  { who: 'all', bad: 'yağmurun yüzünden', good: 'yağmur yüzünden', why: ['Things take no ending before yüzünden and sayesinde.', 'الأشياء بلا لاحقة قبل yüzünden و sayesinde.'] },
  { who: 'all', bad: 'Uyanır diye sessiz oldum. (so that she doesn’t wake)', good: 'Uyanmasın diye sessiz oldum.', why: ['A purpose needs the wish: -mAsIn.', 'الغاية تحتاج التمني: ‎-mAsIn.'] }
],
test: [
  ['mc', 'Bir virüs ___ bütün dosyalarım silindi.', ['yüzünden', 'sayesinde', 'diye'], 0, 'A bad result.', 'نتيجة سيئة.', { skill: 'tone' }],
  ['mc', 'Resmî yazı: “Teknik arıza ___ hizmet veremiyoruz.”', ['nedeniyle', 'sayesinde', 'yüzümden'], 0, 'Neutral and formal.', 'محايدة ورسمية.', { skill: 'tone' }],
  ['mc', '“Senin sayende otobüsü de kaçırdık!” It is …', [['irony', 'سخرية'], ['honest thanks', 'شكر صادق'], ['a sign', 'لافتة']], 0, 'A bad result with sayende.', 'نتيجة سيئة مع sayende.', { plain: true, pr: '\u200e“Senin sayende otobüsü de kaçırdık!”\u200e هذه …', skill: 'tone' }],
  ['c1-diye', ['mc', 'Kuşlar ___ diye balkona su koydum.', ['içsin', 'içerken', 'içmek'], 0, 'A purpose with -sIn.', 'غاية مع ‎-sIn.', { skill: 'diye' }]],
  ['fill', 'Bizim yüz___ kimse uyuyamadı.', 'ümüzden', 'because of us', 'yüz-ümüz-den.', 'yüz-ümüz-den.', { stem: 'yüz', skill: 'tone' }],
  ['fill', 'Yaşlılık___ dolayı işi bıraktı.', 'tan', 'ablative', 'yaşlılık-tan dolayı.', '‏yaşlılık-tan dolayı.', { stem: 'yaşlılık', skill: 'tone' }],
  ['c1-diye', ['do', 'Say the purpose with diye', 'اذكر الغاية بـ diye', 'Ekmek bayatlamasın. Buzluğa koydum.', 'Ekmek bayatlamasın diye buzluğa koydum.', 'bayatlamasın diye.', '‏bayatlamasın diye.', { skill: 'diye' }]],
  ['tr', 'We made it thanks to you. (sen)', 'لحقنا بفضلك.', 'Senin sayende yetiştik.', { skill: 'tone' }],
  ['c1-diye', ['tr', 'Someone called Selim asked for you. (sen)', 'سأل عنك شخص اسمه سليم.', 'Selim diye biri seni sordu.|Selim diye biri seni sormuş.', { skill: 'diye' }]],
  ['fix', 'Trafik sayesinde uçağı kaçırdım. (no irony)', 'Trafik yüzünden uçağı kaçırdım.|Trafik nedeniyle uçağı kaçırdım.', 'A bad result: yüzünden.', 'نتيجة سيئة: ‏yüzünden.', { skill: 'tone' }]
],
recall: [['We made it thanks to you. (sen)', 'لحقنا بفضلك.', 'Senin sayende yetiştik.'], ['We’re late because of you. (sen)', 'تأخرنا بسببك.', 'Senin yüzünden geç kaldık.'], ['Schools are closed due to snow. (nedeniyle)', 'المدارس مغلقة بسبب الثلج.', 'Kar nedeniyle okullar tatil.'], ['I wrote it on my hand so that I wouldn’t forget.', 'كتبته على يدي كي لا أنسى.', 'Unutmayayım diye elime yazdım.'], ['Someone called Selim asked for you. (sen)', 'سأل عنك شخص اسمه سليم.', 'Selim diye biri seni sordu.'], ['It happened because of me, I’m sorry.', 'حدث ذلك بسببي، أنا آسف.', 'Benim yüzümden oldu, özür dilerim.'], ['to be influenced by an artist', 'التأثر بفنان', 'bir sanatçıdan etkilenmek']],
skills: { tone: ['thanks, blame, neutral', 'شكر، لوم، محايد'], diye: ['diye', 'استعمالات diye'] }
});
