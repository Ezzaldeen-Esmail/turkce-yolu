/* B2 · 3B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b2-3b', {
tag: 'b2-digi-icin', min: 95, sittings: 3,
can: [['Give a reason in one sentence', 'أن تذكر سببًا في جملة واحدة'], ['Thank and apologise for something', 'أن تشكر وتعتذر عن شيء'], ['Tell a reason from an aim', 'أن تميز السبب من الغاية'], ['Talk about colours and feelings', 'أن تتحدث عن الألوان والمشاعر']],
warm: [
  ['b1-mak-icin', ['tr', 'in order to learn', 'كي أتعلم', 'öğrenmek için']],
  ['b2-digi-zaman', ['mc', 'Ben hasta ___ zaman çorba içerim.', ['olduğum', 'olduğumda', 'oldum'], 0, 'No -da before zaman.', 'لا ‎-da قبل zaman.', { no: { 'olduğumda': ['Either -da or zaman.', 'إما ‎-da أو zaman.'], 'oldum': ['A plain past cannot stand there.', 'لا يقف الماضي البسيط هناك.'] } }]],
  ['b2-ettirgen', ['fill', 'Duvarı ustaya boya___tım.', 't', 'had it painted', 'boya-t-tım.', 'boya-t-tım.', { skill: 'form' }]]
],
intro: {
  title: 'Geldiğin için teşekkürler', en: 'Thanks for coming', ar: 'شكرًا لأنك أتيت',
  scene: ['Bilal is ill at home. Mei comes with a big yellow lemon and a bigger smile.', 'بلال مريض في البيت. تأتي مي ومعها ليمونة صفراء كبيرة وابتسامة أكبر.'],
  lines: [
    ['Bilal', 'Mei! Geldiğin için teşekkürler.', 'Mei! Thanks for coming.', 'مي! شكرًا لأنك أتيت.'],
    ['Mei', 'Telefonu açmadığın için merak ettim.', 'I was worried because you didn’t answer the phone.', 'قلقت لأنك لم ترد على الهاتف.'],
    ['Bilal', 'Sesim çıkmadığı için açamadım. Özür dilerim.', 'I couldn’t answer because I had no voice. I’m sorry.', 'لم أستطع الرد لأن صوتي لا يخرج. أعتذر.'],
    ['Mei', 'Sana limon getirdim. Bütün kapıların neden sarı?', 'I’ve brought you a lemon. Why are all your doors yellow?', 'أحضرت لك ليمونة. لماذا كل أبوابك صفراء؟'],
    ['Bilal', 'Burası kışın karanlık olduğu için boyattım. Güneş gibi!', 'I had them painted because it’s dark here in winter. Like the sun!', 'دهنتها لأن المكان مظلم في الشتاء. مثل الشمس!'],
    ['Mei', 'Güzel. Limon da perdeyle uyumlu, ama onu çay için getirdim!', 'Nice. The lemon matches the curtain too, but I brought it for the tea!', 'جميل. والليمونة تناسب الستارة أيضًا، لكنني أحضرتها للشاي!']
  ],
  notice: [
    ['mc', '“Telefonu açmadığın için merak ettim.” The first part tells …', [['the reason', 'السبب'], ['the aim', 'الغاية'], ['the time', 'الوقت']], 0, 'Why was she worried?', 'لماذا قلقت؟', { plain: true, pr: 'الجزء الأول من \u200e“Telefonu açmadığın için merak ettim.”\u200e يخبر عن …', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Bilal kapıları neden boyattı?', ['Ev kışın karanlık.', 'Sarı ucuzdu.', 'Mei istedi.'], 0, '“Burası kışın karanlık olduğu için.”', '«Burası kışın karanlık olduğu için.»']
  ]
},
rules: [
  { h: ['Because: -DIğIm için', 'لأن: ‎-DIğIm için'],
    p: [['You know geldiğim zaman. Now put için: geldiğim için, because I came. The reason stands first, the result last: Hasta olduğum için gelemedim. It covers past and present.', 'تعرف geldiğim zaman. والآن ضع için: ‏geldiğim için لأنني أتيت. السبب أولًا والنتيجة أخيرًا: ‏Hasta olduğum için gelemedim.‎ وتشمل الماضي والحاضر.']],
    parts: [[[['gel', 's', 'come', 'يأتي'], ['diğ', 'n', '-ing', 'مجيء'], ['im', 'o', 'my', 'ـي'], [' için', 'n', 'because', 'لأن']], 'because I came', 'لأنني أتيت']],
    table: { head: ['Who', '+', '−'], rows: [['ben', 'bildiğim için', 'bilmediğim için'], ['sen', 'bildiğin için', 'bilmediğin için'], ['o', 'bildiği için', 'bilmediği için'], ['biz', 'bildiğimiz için', 'bilmediğimiz için'], ['siz', 'bildiğiniz için', 'bilmediğiniz için'], ['onlar', 'bildikleri için', 'bilmedikleri için']] },
    check: [['mc', 'Yorgun ___ için erken yattım.', ['olduğum', 'olmak', 'oldum'], 0, 'ol-duğ-um için.', 'السبب مع ben: ‏ol-duğ-um.', { skill: 'form', no: { 'olmak': ['That is an aim: in order to be tired?', 'هذه غاية: كي أتعب؟'], 'oldum': ['A plain past cannot stand before için.', 'لا يقف الماضي البسيط قبل için.'] } }]] },
  { h: ['Reason or aim?', 'سبب أم غاية؟'],
    p: [['-mAk için looks forward: Öğrenmek için geldim (that is my aim). -DIğIm için looks back: Öğrendiğim için mutluyum (that is the reason).', '‎-mAk için تنظر إلى الأمام: ‏Öğrenmek için geldim (هذا هدفي). ‎-DIğIm için تنظر إلى الخلف: ‏Öğrendiğim için mutluyum (هذا السبب).']],
    pair: [['Seni görmek için geldim.', 'I came in order to see you.', 'جئت كي أراك.'], ['Seni gördüğüm için mutluyum.', 'I’m happy because I see you.', 'أنا سعيد لأنني أراك.']],
    check: [['mc', 'Sınavı ___ için kütüphanede çalışıyorum. (yarın sınav var)', ['kazanmak', 'kazandığım', 'kazandığı'], 0, 'The aim: the exam is tomorrow.', 'الغاية: الامتحان غدًا.', { skill: 'aim', no: { 'kazandığım': ['You haven’t passed it yet.', 'لم تنجح فيه بعد.'], 'kazandığı': ['That is “he”, and a reason.', 'هذه «هو» وسبب.'] } }]] },
  { h: ['Thank you for …, sorry for …', 'شكرًا لأنك …، آسف لأنني …'],
    p: [['The most useful sentences of the lesson: Yardım ettiğiniz için teşekkür ederim. Geç kaldığım için özür dilerim. Beni dinlediğin için sağ ol.', 'أنفع جمل الدرس: ‏Yardım ettiğiniz için teşekkür ederim. Geç kaldığım için özür dilerim. Beni dinlediğin için sağ ol.']],
    check: [['mc', 'Bizi davet ___ için teşekkürler. (siz)', ['ettiğiniz', 'ettiğimiz', 'etmek'], 0, 'siz invited: -tiğiniz.', 'أنتم دعوتم: ‎-tiğiniz.', { skill: 'form', no: { 'ettiğimiz': ['Then you thank for your own invitation.', 'عندها تشكر على دعوتك أنت.'], 'etmek': ['That is an aim.', 'هذه غاية.'] } }]] },
  { h: ['-DIğIndAn (dolayı)', 'في الكتابة: ‎-DIğIndAn (dolayı)'],
    p: [['The same meaning, more written: Kar yağdığından (dolayı) yollar kapandı. With nouns: yağmurdan dolayı; a bad cause: yağmur yüzünden; a good one: senin sayende, thanks to you.', 'المعنى نفسه بأسلوب كتابي: ‏Kar yağdığından (dolayı) yollar kapandı.‎ ومع الأسماء: ‏yağmurdan dolayı؛ وسبب سيئ: ‏yağmur yüzünden؛ وسبب حسن: ‏senin sayende بفضلك.']],
    check: [['mc', '___ sayende sınavı geçtim, teşekkürler!', ['Senin', 'Sen', 'Seni'], 0, 'senin sayende: thanks to you.', '‏senin sayende: بفضلك.', { skill: 'other', no: { 'Sen': ['It takes the “of” form.', 'تأخذ صيغة الإضافة.'], 'Seni': ['That is an object.', 'هذه مفعول به.'] } }]] },
  { h: ['A reason that is still to come', 'سبب لم يأتِ بعد'],
    p: [['-(y)AcAğIm için: Yarın erken kalkacağım için şimdi yatıyorum, because I’m going to get up early tomorrow.', '‎-(y)AcAğIm için: ‏Yarın erken kalkacağım için şimdi yatıyorum لأنني سأستيقظ مبكرًا غدًا.']],
    check: [['mc', 'Akşam misafir ___ için evi temizliyoruz.', ['geleceği', 'geldiği', 'gelmek'], 0, 'The guest is still to come.', 'الضيف لم يأتِ بعد.', { skill: 'aim', no: { 'geldiği': ['Then the guest is here already.', 'عندها الضيف هنا أصلًا.'], 'gelmek': ['That is an aim of ours.', 'هذه غاية لنا نحن.'] } }]] }
],
graded: [
  { h: ['1. Because', '1. لأن'], ex: [['Hasta olduğum için gelemedim.', 'I couldn’t come because I was ill.', 'لم أستطع المجيء لأنني كنت مريضًا.'], ['Seni çok özlediğim için aradım.', 'I called because I missed you a lot.', 'اتصلت لأنني اشتقت إليك كثيرًا.'], ['Kar yağdığı için okul yok.', 'There’s no school because it’s snowing.', 'لا مدرسة لأنها تثلج.']] },
  { h: ['2. Thanks and apologies', '2. شكر واعتذار'], ex: [['Bana yardım ettiğiniz için teşekkürler.', 'Thank you for helping me.', 'شكرًا لأنكم ساعدتموني.'], ['Seni üzdüğüm için özür dilerim.', 'I’m sorry for having upset you.', 'أعتذر لأنني أحزنتك.']] },
  { h: ['3. Not, and questions', '3. النفي والأسئلة'], ex: [['Seni aramadığım için bana kızdın mı?', 'Are you angry with me because I didn’t call you?', 'هل غضبت مني لأنني لم أتصل بك؟'], ['Param olmadığı için almadım.', 'I didn’t buy it because I had no money.', 'لم أشترِه لأنه لم يكن لدي مال.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Bu gömleği neden iade ediyorsunuz?', 'Why are you returning this shirt?', 'لماذا تعيد هذا القميص؟'], ['— Bana küçük geldiği için.', 'Because it’s too small for me.', 'لأنه صغير عليّ.'], ['— Üç ay önce almışsınız.', 'You bought it three months ago.', 'اشتريته قبل ثلاثة أشهر.'], ['— Evet, üç ayda çok börek yediğim için!', 'Yes, because I ate a lot of börek in three months!', 'نعم، لأنني أكلت بورك كثيرًا في ثلاثة أشهر!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Bilet bulamadığımız için konsere gidemedik, ama parkta aynı müziği dinleyip dans ettik.', 'Because we couldn’t find tickets we couldn’t go to the concert, but we listened to the same music in the park and danced.', 'لم نستطع الذهاب إلى الحفلة لأننا لم نجد تذاكر، لكننا استمعنا إلى الموسيقى نفسها في الحديقة ورقصنا.'], ['Yarın çok erken uçacağım için bu gece havaalanına yakın bir otelde kalıyorum.', 'Because I’m flying very early tomorrow I’m staying at a hotel near the airport tonight.', 'سأبيت الليلة في فندق قرب المطار لأنني سأسافر مبكرًا جدًا غدًا.']] }
],
coreNote: ['Words for impressions and moods.', 'كلمات للانطباعات والأمزجة.'],
core: [
  { h: ['Impressions', 'انطباعات'], w: [['canlı', [['canlı renkler', 'bright colours', 'ألوان زاهية']], [['canlı yayın', 'live broadcast', 'بث مباشر']]], ['bulanık', [['bulanık görüyorum', 'my sight is blurred', 'أرى بشكل ضبابي']], [['bulanık bir fotoğraf', 'a blurred photo', 'صورة ضبابية']]], ['çağrıştırmak', [['çağrıştırıyor', 'it reminds one of', 'يستحضر']], [['denizi çağrıştırmak', 'to make one think of the sea', 'يستحضر البحر']]], ['ufuk', [['ufukta', 'on the horizon', 'في الأفق']], [['ufka bakmak', 'to look at the horizon', 'النظر إلى الأفق']]]] },
  { h: ['Body and mood', 'الجسم والمزاج'], w: [['iştah', [['iştahım yok', 'I have no appetite', 'لا شهية لدي']], [['iştah açmak', 'to whet the appetite', 'يفتح الشهية']]], ['tepki', [['tepkisi', 'his reaction', 'رد فعله']], [['tepki göstermek', 'to react', 'يُظهر رد فعل']]], ['hayal kırıklığı', [['büyük bir hayal kırıklığı', 'a great disappointment', 'خيبة أمل كبيرة']], [['hayal kırıklığına uğramak', 'to be disappointed', 'يصاب بخيبة أمل']]], ['matem', [['matemde', 'in mourning', 'في حداد']], [['matem tutmak', 'to mourn', 'يحدّ']]], ['seyrek', [['seyrek görüşüyoruz', 'we rarely meet', 'نلتقي نادرًا']], [['seyrek ağaçlar', 'trees standing far apart', 'أشجار متباعدة']]]] }
],
extra: [['dolayı (-DAn)', 'because of', 'بسبب'], ['yüzünden', 'because of (bad)', 'بسبب (سيئ)'], ['sayesinde', 'thanks to', 'بفضل'], ['özür dilemek', 'to apologise', 'يعتذر'], ['iade etmek', 'to return (goods)', 'يعيد (بضاعة)'], ['merak etmek', 'to worry; to be curious', 'يقلق؛ يشعر بالفضول'], ['mor', 'purple', 'بنفسجي'], ['gri', 'grey', 'رمادي']],
guided: [
  ['match', [['geldiğim için', 'because I came · لأنني أتيت'], ['gelmek için', 'in order to come · كي آتي'], ['gelmediğim için', 'because I didn’t come · لأنني لم آتِ'], ['geleceğim için', 'because I’m going to come · لأنني سآتي'], ['geldiğim zaman', 'when I came · عندما أتيت']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['fill', 'Beni beklediğ___ için teşekkür ederim. (siz)', 'iniz', 'ending, siz', 'beklediğ-iniz için.', 'beklediğ-iniz için.', { stem: 'beklediğ', skill: 'form', hint: ['Who waited?', 'مَن انتظر؟'], see: ['Bana yardım ettiğiniz için teşekkürler.', 'Thank you for helping me.', 'شكرًا لأنكم ساعدتموني.'] }],
  ['mc', 'Anahtarımı ___ için eve giremedim.', ['unuttuğum', 'unutmak', 'unuttuğun'], 0, 'I forgot it: -tuğum.', 'أنا نسيت: ‎-tuğum.', { skill: 'form', hint: ['Reason, and it is about “I”.', 'سبب والكلام عن «أنا».'], no: { 'unutmak': ['Did you want to forget it?', 'هل أردت أن تنساه؟'], 'unuttuğun': ['anahtarımı: mine.', '‏anahtarımı: لي.'] } }],
  ['order', 'Seni üzdüğüm için çok özür dilerim.', 'I’m very sorry for having upset you.', 'أعتذر كثيرًا لأنني أحزنتك.', { hint: ['The reason first, the apology last.', 'السبب أولًا والاعتذار أخيرًا.'] }],
  ['mc', 'Neden koşuyorsun? — Trene ___ için.', ['yetişmek', 'yetiştiğim', 'yetişmediğim'], 0, 'The aim is still ahead.', 'الهدف ما زال أمامك.', { skill: 'aim', hint: ['Has he caught it already?', 'هل لحق به فعلًا؟'], no: { 'yetiştiğim': ['Then why still run?', 'إذن لماذا يركض؟'], 'yetişmediğim': ['Then the train has gone.', 'عندها ذهب القطار.'] } }],
  ['fill', 'Yarın sınav olacağ___ için bu gece çalışıyorum.', 'ı', 'ending, it', 'olacağ-ı için.', 'olacağ-ı için.', { stem: 'olacağ', skill: 'aim', hint: ['The exam: third person.', 'الامتحان: للغائب.'] }],
  ['mc', 'Trafik ___ geç kaldık.', ['yüzünden', 'sayesinde', 'için'], 0, 'A bad cause.', 'سبب سيئ.', { skill: 'other', hint: ['Good cause or bad cause?', 'سبب حسن أم سيئ؟'], no: { 'sayesinde': ['That thanks the traffic.', 'هذه تشكر الازدحام.'], 'için': ['With a noun için means “for”.', 'مع الاسم تعني için «من أجل».'] } }],
  ['mc', 'Arkadaşın üç saat sana ders çalıştırdı. Ne dersin?', ['Bana zaman ayırdığın için çok teşekkür ederim.', 'Zaman ayırmak için teşekkür ederim.', 'Senin yüzünden öğrendim.'], 0, 'Say what you thank for.', 'قل على ماذا تشكر.', { skill: 'other', hint: ['Thank for something that has been done.', 'اشكر على شيء تم.'], no: { 'Zaman ayırmak için teşekkür ederim.': ['-mak için is an aim.', '‎-mak için غاية.'], 'Senin yüzünden öğrendim.': ['yüzünden blames.', '‏yüzünden تلوم.'] } }]
],
practice: [
  ['do', 'Join them with -DIğI için', 'اربطهما بـ ‎-DIğI için', 'Çok yoruldum. Bu yüzden erken yattım.', 'Çok yorulduğum için erken yattım.|Ben çok yorulduğum için erken yattım.', 'yorul-duğ-um için.', 'yorul-duğ-um için.', { skill: 'form' }],
  ['do', 'Join them with -DIğI için', 'اربطهما بـ ‎-DIğI için', 'Sen gelmedin. Çok üzüldüm.', 'Sen gelmediğin için çok üzüldüm.|Gelmediğin için çok üzüldüm.', 'gel-me-diğ-in için.', 'gel-me-diğ-in için.', { skill: 'form' }],
  ['do', 'Say it as in a newspaper: -DIğIndAn', 'قلها كما في صحيفة: ‎-DIğIndAn', 'Fırtına çıktığı için vapurlar kalkmadı.', 'Fırtına çıktığından vapurlar kalkmadı.|Fırtına çıktığından dolayı vapurlar kalkmadı.', 'çık-tığ-ın-dan.', 'çık-tığ-ın-dan.', { skill: 'other' }],
  ['fill', 'Telefonum bozulduğ___ için seni arayamadım.', 'u', 'ending, it', 'bozulduğ-u.', 'bozulduğ-u.', { stem: 'bozulduğ', skill: 'form' }],
  ['fill', 'Biz bu şarkıyı sevdiğ___ için her gün dinliyoruz.', 'imiz', 'ending, biz', 'sevdiğ-imiz.', 'sevdiğ-imiz.', { stem: 'sevdiğ', skill: 'form' }],
  ['tr', 'Thank you for coming. (siz)', 'شكرًا لأنكم أتيتم.', 'Geldiğiniz için teşekkürler.|Geldiğiniz için teşekkür ederim.', { skill: 'form' }],
  ['tr', 'I’m sorry for being late.', 'أعتذر لأنني تأخرت.', 'Geç kaldığım için özür dilerim.', { skill: 'form' }],
  ['tr', 'thanks to you (sen)', 'بفضلك', 'senin sayende', { skill: 'other' }],
  ['fix', 'Hava kötü oldu için çıkmadık.', 'Hava kötü olduğu için çıkmadık.', 'ol-duğ-u için.', 'ol-duğ-u için.', { skill: 'form' }],
  ['fix', 'Türkçe öğrendiğim için İstanbul’a gidiyorum. (amaç)', 'Türkçe öğrenmek için İstanbul’a gidiyorum.', 'An aim: öğrenmek için.', 'غاية: ‏öğrenmek için.', { skill: 'aim' }],
  ['build', 'komşular / gürültü yap- / ben / uyu- (−, -DIğI için, geçmiş)', 'Komşular gürültü yaptığı için uyuyamadım.|Komşular gürültü yaptıkları için uyuyamadım.|Komşular gürültü yaptığı için uyumadım.|Komşular gürültü yaptığı için ben uyuyamadım.|Komşular gürültü yaptıkları için ben uyuyamadım.', 'The neighbours kept you awake.', 'أبقاك الجيران مستيقظًا.', { skill: 'form' }]
],
dictation: [['Hasta olduğum için gelemedim.', 'I couldn’t come because I was ill.', 'لم أستطع المجيء لأنني كنت مريضًا.'], ['Geldiğiniz için teşekkürler.', 'Thank you for coming.', 'شكرًا لأنكم أتيتم.'], ['Geç kaldığım için özür dilerim.', 'I’m sorry for being late.', 'أعتذر لأنني تأخرت.']],
readMore: [
  ['mc', 'Why does Gülay leave the director’s room white?', [['She respects what he likes', 'تحترم ما يحبه'], ['There was no paint left', 'لم يبقَ دهان'], ['She is still angry', 'ما زالت غاضبة']], 0, '“O, beyazı sevdiği için.”', '«O, beyazı sevdiği için.»', { plain: true, pr: 'لماذا تترك غولاي غرفة المدير بيضاء؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', 'What does Dr. Tan say about sentences like “blue calms”?', [['It depends on the person and the culture', 'الأمر يتوقف على الشخص والثقافة'], ['They are always true', 'صحيحة دائمًا'], ['Only red works', 'الأحمر وحده يؤثر']], 0, '“Küçüktür ve kültüre göre değişir.”', '«Küçüktür ve kültüre göre değişir.»', { plain: true, pr: 'ماذا تقول د. تان عن جمل مثل «الأزرق يهدئ»؟', ask: ['Main idea', 'الفكرة الرئيسية'] }]
],
summary: { task: ['Close the text. How did one yellow door change the health centre? Five sentences with two “because” forms.', 'أغلق النص. كيف غيّر باب أصفر واحد المركز الصحي؟ خمس جمل مع صيغتين من «لأن».'], model: 'Koridor gri olduğu için kimse onu sevmiyordu. Bütçe olmadığından Gülay Hanım sadece bir kapı istedi. Komşular kapıyı sarıya boyadı. Çocuklar renkli kapıyı merak ettikleri için daha az ağladı. Şimdi koridorda yedi renkli kapı var.' },
mission: { title: ['A thank-you letter', 'رسالة شكر'], task: ['Write to somebody you have never thanked properly. Name exactly what they did. Read it aloud before you send it.', 'اكتب لشخص لم تشكره كما ينبغي قط. اذكر بالضبط ما فعله. اقرأها بصوت عالٍ قبل إرسالها.'],
  steps: [['Whom you write to, and why now', 'لمن تكتب ولماذا الآن'], ['Three thanks: … -DIğIn için', 'ثلاث مرات شكر: ‏… -DIğIn için'], ['One apology: … -DIğIm için', 'اعتذار: ‏… -DIğIm için'], ['senin sayende: what is better today', '‏senin sayende: ما الأفضل اليوم'], ['A wish at the end', 'أمنية في النهاية']],
  model: 'Sevgili Ayşe Teyze, sana hiç mektup yazmadığım için utanıyorum. İlk kışımda bana her pazar çorba getirdiğin için teşekkür ederim. Türkçem kötüyken beni sabırla dinlediğin için teşekkür ederim. Adımı hep doğru söylediğin için de teşekkür ederim; bu benim için çok önemliydi. Taşınırken sana iyi veda etmediğim için özür dilerim. Senin sayende bu şehirde hiç yalnız kalmadım. Umarım sağlığın iyidir. Bayramda görüşmek üzere!' },
aloud: ['Geldiğiniz için teşekkürler.', 'Geç kaldığım için özür dilerim.', 'Hasta olduğum için gelemedim.', 'Senin sayende öğrendim.'],
auto: { min: 60, need: [['any', 3, 'için', 'için three times', 'için ثلاث مرات'], ['any', 1, 'sayende|sayesinde|yüzünden|dolayı|ğından|ğinden|ğundan|ğünden', 'sayesinde, yüzünden, -DIğIndAn', '‏sayesinde, yüzünden, -DIğIndAn']] },
slips: [
  { who: 'ar', bad: 'İçin ben hastaydım, gelmedim.', good: 'Hasta olduğum için gelmedim.', why: ['“Liʾannanī” opens the clause; için closes it.', '«لأنني» تفتتح الجملة، و için تختتمها.'] },
  { who: 'en', bad: 'Teşekkürler gelmek için.', good: 'Geldiğiniz için teşekkürler.', why: ['“For coming” is a reason: -diğiniz için.', '«لمجيئكم» سبب: ‎-diğiniz için.'] },
  { who: 'all', bad: 'geldim için', good: 'geldiğim için', why: ['No plain past before için.', 'لا ماضي بسيط قبل için.'] },
  { who: 'all', bad: 'Yorgun olmak için uyudum.', good: 'Yorgun olduğum için uyudum.', why: ['A reason, not an aim.', 'سبب وليس غاية.'] }
],
test: [
  ['mc', 'Bu şehri çok ___ için burada kalıyoruz.', ['sevdiğimiz', 'sevmek', 'sevdiğiniz'], 0, 'biz: -diğimiz.', 'مع biz: ‏‎-diğimiz.', { skill: 'form' }],
  ['mc', 'Seni havaalanından ___ için erken çıkıyorum.', ['almak', 'aldığım', 'almadığım'], 0, 'An aim.', 'غاية.', { skill: 'aim' }],
  ['mc', 'Doktorun ___ iyileştim.', ['sayesinde', 'yüzünden', 'kadar'], 0, 'A good cause.', 'سبب حسن.', { skill: 'other' }],
  ['fill', 'Sana inanmadığ___ için pişmanım.', 'ım', 'ending, ben', 'inanmadığ-ım.', 'inanmadığ-ım.', { stem: 'inanmadığ', skill: 'form' }],
  ['fill', 'Yarın taşınacağ___ için kutu arıyoruz.', 'ımız', 'ending, biz', 'taşınacağ-ımız.', 'taşınacağ-ımız.', { stem: 'taşınacağ', skill: 'aim' }],
  ['do', 'Join them with -DIğI için', 'اربطهما بـ ‎-DIğI için', 'Otobüs gelmedi. Yürüdük.', 'Otobüs gelmediği için yürüdük.|Otobüs gelmediği için biz yürüdük.', 'gel-me-diğ-i için.', 'gel-me-diğ-i için.', { skill: 'form' }],
  ['tr', 'Thank you for listening to me. (sen)', 'شكرًا لأنك استمعت إليّ.', 'Beni dinlediğin için teşekkürler.|Beni dinlediğin için teşekkür ederim.|Beni dinlediğin için sağ ol.', { skill: 'form' }],
  ['tr', 'I didn’t eat because I wasn’t hungry.', 'لم آكل لأنني لم أكن جائعًا.', 'Aç olmadığım için yemedim.|Aç olmadığım için yemek yemedim.|Ben aç olmadığım için yemedim.', { skill: 'form' }],
  ['fix', 'Sen güldüğüm için ben de güldüm.', 'Sen güldüğün için ben de güldüm.', 'sen: -düğün.', 'مع sen: ‏‎-düğün.', { skill: 'form' }],
  ['fix', 'Yağmurdan için maç iptal edildi.', 'Yağmurdan dolayı maç iptal edildi.|Yağmur yüzünden maç iptal edildi.', 'noun + -dan dolayı.', 'اسم + ‎-dan dolayı.', { skill: 'other' }]
],
recall: [['Thank you for coming. (siz)', 'شكرًا لأنكم أتيتم.', 'Geldiğiniz için teşekkürler.'], ['I’m sorry for being late.', 'أعتذر لأنني تأخرت.', 'Geç kaldığım için özür dilerim.'], ['I couldn’t come because I was ill.', 'لم أستطع المجيء لأنني كنت مريضًا.', 'Hasta olduğum için gelemedim.'], ['I came to see you. (aim, sen)', 'جئت كي أراك. (غاية)', 'Seni görmek için geldim.'], ['thanks to you (sen)', 'بفضلك', 'senin sayende'], ['because of the traffic', 'بسبب الازدحام', 'trafik yüzünden'], ['to be disappointed', 'يصاب بخيبة أمل', 'hayal kırıklığına uğramak']],
skills: { form: ['because: the ending', 'لأن: اللاحقة'], aim: ['reason or aim; later', 'سبب أم غاية؛ لاحقًا'], other: ['dolayı, yüzünden, sayesinde', 'dolayı, yüzünden, sayesinde'] }
});
