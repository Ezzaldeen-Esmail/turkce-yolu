/* A2 · Unit 5 · Original texts and exercises. The Çalıkuşu text is a short new summary of the novel’s plot. */
TY.add('a2', {
unit: 5,
grammar: [
{
  id: 'a2-ar', lesson: 'a2-5a', title: 'Geniş zaman -(A/I)r', en: 'The aorist: general truths and habits', ar: 'المضارع الواسع: الحقائق والعادات',
  text: [
    ['Use it for facts, habits, offers, promises and guesses: Su yüz derecede kaynar.', 'نستخدمه للحقائق والعادات والعروض والوعود والتخمين: ‏Su yüz derecede kaynar.'],
    ['After a vowel add -r: okur, bekler. One-syllable verbs take -Ar: yapar, gider. Longer verbs take -Ir: çalışır, konuşur.', 'بعد حركة نضيف ‎-r: ‏okur, bekler. الأفعال ذات المقطع الواحد تأخذ ‎-Ar: ‏yapar, gider، والأطول ‎-Ir: ‏çalışır, konuşur.'],
    ['Thirteen short verbs are exceptions with -Ir: alır, bilir, bulur, durur, gelir, görür, kalır, olur, ölür, sanır, varır, verir, vurur.', 'ثلاثة عشر فعلًا قصيرًا شاذًا تأخذ ‎-Ir: ‏alır, bilir, bulur, durur, gelir, görür, kalır, olur, ölür, sanır, varır, verir, vurur.'],
    ['The negative is -mAz, with -mAm for ben and -mAyIz for biz: yapmam, yapmayız, yapmaz.', 'النفي ‎-mAz، ومع ben نقول ‎-mAm‎ ومع biz نقول ‎-mAyIz: ‏yapmam, yapmayız, yapmaz.']
  ],
  tables: [{ head: ['', '+', '−', '?'], rows: [['ben', 'içerim', 'içmem', 'içer miyim?'], ['sen', 'içersin', 'içmezsin', 'içer misin?'], ['o', 'içer', 'içmez', 'içer mi?'], ['biz', 'içeriz', 'içmeyiz', 'içer miyiz?'], ['siz', 'içersiniz', 'içmezsiniz', 'içer misiniz?'], ['onlar', 'içer(ler)', 'içmez(ler)', 'içer(ler) mi?']] }],
  ex: [['Güneş doğudan doğar.', 'The sun rises in the east.', 'تشرق الشمس من الشرق.'], ['Ben et yemem.', 'I don’t eat meat.', 'أنا لا آكل اللحم.'], ['Yarın seni ararım.', 'I’ll call you tomorrow.', 'سأتصل بك غدًا.']],
  notes: [['Compare: Çay içiyorum (now, or these days). Çay içerim (in general, or “I’ll have tea”). Çay içeceğim (a plan).', 'قارن: ‏Çay içiyorum‎ (الآن أو هذه الأيام)، ‏Çay içerim‎ (عمومًا، أو «سآخذ شايًا»)، ‏Çay içeceğim‎ (خطة).'], ['Frequency words: her zaman, genellikle, bazen, nadiren, hiçbir zaman (with a negative verb).', 'كلمات التكرار: ‏her zaman, genellikle, bazen, nadiren، و ‏hiçbir zaman (مع فعل منفي).']],
  mistakes: [['Ben sigara içmezim.', 'Ben sigara içmem.', 'Ben takes -mAm.', '‏ben تأخذ ‎-mAm.'], ['O her gün geler.', 'O her gün gelir.', 'Gelmek is one of the thirteen exceptions.', '‏gelmek من الأفعال الثلاثة عشر الشاذة.']],
  items: [
    ['mc', 'Su sıfır derecede ___.', ['donar', 'donur', 'donuyor'], 0, 'One syllable: -Ar.', 'مقطع واحد: ‎-Ar.'],
    ['mc', 'Dedem her sabah gazete ___. (al-)', ['alar', 'alır', 'aler'], 1, 'Almak is an exception.', '‏almak من الشواذ.'],
    ['mc', 'Ben geceleri kahve ___.', ['içmez', 'içmezim', 'içmem'], 2, 'Ben: -mem.', '‏ben: ‎-mem.'],
    ['mc', 'Biz pazar günleri erken ___.', ['kalkmayız', 'kalkmazız', 'kalkmarız'], 0, 'Biz: -mayız.', '‏biz: ‎-mayız.'],
    ['fill', 'Kutup ayıları soğuk yerlerde yaşa___.', 'r|rlar', 'aorist', 'After a vowel: -r.', 'بعد حركة: ‎-r.'],
    ['fill', 'Balık ağaca çık___. (olumsuz)', 'maz', 'negative', 'çıkmaz.', '‏çıkmaz.'],
    ['order', 'Akdeniz’de kışın nadiren kar yağar.', 'It rarely snows in the Mediterranean in winter.', 'نادرًا ما يتساقط الثلج شتاءً في منطقة المتوسط.'],
    ['tr', 'I never lie.', 'لا أكذب أبدًا.', 'Hiç yalan söylemem.|Asla yalan söylemem.|Ben hiç yalan söylemem.|Ben asla yalan söylemem.|Hiçbir zaman yalan söylemem.'],
    ['fix', 'Kediler suyu sevmeyorlar genellikle.', 'Kediler genellikle suyu sevmez.|Kediler suyu genellikle sevmez.|Kediler genellikle suyu sevmezler.', 'A general truth takes the aorist: sevmez.', 'الحقيقة العامة تأخذ المضارع الواسع: ‏sevmez.'],
    ['build', 'dünya / güneş / etrafında / dön-', 'Dünya güneşin etrafında döner.', 'State a scientific fact.', 'اذكر حقيقة علمية.']
  ]
},
{
  id: 'a2-rica', lesson: 'a2-5b', title: 'Rica: -(A/I)r mIsIn?', en: 'Requests: would you …?', ar: 'الطلب: هل تفعل … من فضلك؟',
  text: [
    ['The aorist question is a polite request: Kapıyı açar mısın? For strangers use mIsInIz.', 'سؤال المضارع الواسع طلب مهذب: ‏Kapıyı açar mısın?‎ ومع الغرباء نستخدم mIsInIz.'],
    ['It also offers something: Çay içer misiniz? (Would you like some tea?)', 'ويُستخدم للعرض أيضًا: ‏Çay içer misiniz?‎ (هل تشرب الشاي؟)']
  ],
  tables: [{ head: ['Friendly', 'Polite', 'More polite'], rows: [['Bak.', 'Bakar mısın?', 'Bakabilir misiniz?'], ['Bekle.', 'Bekler misin?', 'Bekleyebilir misiniz?'], ['Yardım et.', 'Yardım eder misin?', 'Yardım edebilir misiniz?']] }],
  ex: [['Tuzu uzatır mısın?', 'Would you pass the salt?', 'هل تناولني الملح؟'], ['Bir dakika bekler misiniz, lütfen?', 'Would you wait a minute, please?', 'هل تنتظر دقيقة من فضلك؟'], ['Bizimle yemek yer misin?', 'Would you like to eat with us?', 'هل تأكل معنا؟']],
  notes: [['Good answers: Tabii. Memnuniyetle. (With pleasure.) Maalesef, şimdi olmaz. (Unfortunately not now.)', 'الردود: ‏Tabii. ‏Memnuniyetle‎ (بكل سرور). ‏Maalesef, şimdi olmaz‎ (للأسف ليس الآن).']],
  mistakes: [['Kapıyı açıyor musun lütfen?', 'Kapıyı açar mısın lütfen?', 'A request takes the aorist.', 'الطلب يأخذ المضارع الواسع.']],
  items: [
    ['mc', 'Affedersiniz, fotoğrafımızı ___?', ['çeker misiniz', 'çekiyor musun', 'çekin mi'], 0, 'A polite request to a stranger.', 'طلب مهذب من غريب.'],
    ['mc', '— Bir kahve daha içer misin? — ___, çok güzel olmuş.', ['Maalesef', 'Memnuniyetle', 'Asla'], 1, 'You accept with pleasure.', 'تقبل بكل سرور.'],
    ['fill', 'Çantamı bir dakika tut___ mısın?', 'ar', 'aorist', 'tutar mısın?', '‏tutar mısın?'],
    ['fill', 'Müziğin sesini biraz kıs___ mısınız?', 'ar', 'aorist', 'kısar mısınız?', '‏kısar mısınız?'],
    ['order', 'Bana biraz yardım eder misin?', 'Would you help me a little?', 'هل تساعدني قليلًا؟'],
    ['tr', 'Would you open the window? (informal)', 'هل تفتح النافذة؟', 'Pencereyi açar mısın?|Camı açar mısın?'],
    ['fix', 'Beni bekliyor musun lütfen?', 'Beni bekler misin lütfen?', 'Use the aorist for a request.', 'استخدم المضارع الواسع للطلب.'],
    ['build', 'siz / bu form / imzala- (rica)', 'Bu formu imzalar mısınız?|Siz bu formu imzalar mısınız?', 'Make a polite request.', 'كوّن طلبًا مهذبًا.']
  ]
},
{
  id: 'a2-makta', lesson: 'a2-5b', title: '-mAktA', en: 'The formal present', ar: 'المضارع الرسمي',
  text: [
    ['-mAktA(dIr) means the same as -Iyor, but it belongs to news, reports and textbooks.', '‎-mAktA(dIr)‎ بمعنى ‎-Iyor‎ نفسه لكنها للأخبار والتقارير والكتب.'],
    ['In everyday speech it sounds strange. Read it and recognise it; use it only in formal writing.', 'تبدو غريبة في الكلام اليومي. اقرأها وتعرّف عليها واستخدمها في الكتابة الرسمية فقط.']
  ],
  tables: [{ head: ['Everyday', 'Formal'], rows: [['Nüfus artıyor.', 'Nüfus artmaktadır.'], ['Şirket büyüyor.', 'Şirket büyümektedir.'], ['Çalışıyoruz.', 'Çalışmaktayız.']] }],
  ex: [['Bu fabrikada üç yüz kişi çalışmaktadır.', 'Three hundred people work in this factory.', 'يعمل في هذا المصنع ثلاثمئة شخص.'], ['Hava sıcaklığı yükselmektedir.', 'The air temperature is rising.', 'درجة حرارة الجو في ارتفاع.'], ['Müze pazartesi günleri kapalı bulunmaktadır.', 'The museum is closed on Mondays.', 'المتحف مغلق أيام الاثنين.']],
  notes: [],
  mistakes: [['Anne, ben yemek yemekteyim.', 'Anne, ben yemek yiyorum.', 'At home use -Iyor.', 'في البيت استخدم ‎-Iyor.']],
  items: [
    ['mc', 'Gazete haberi: “Fiyatlar her ay ___.”', ['artmaktadır', 'artsana', 'artar mısın'], 0, 'Formal present in a news text.', 'مضارع رسمي في خبر.'],
    ['mc', '“Uçağımız 10.000 metrede uçmaktadır” cümlesini kim söylüyor?', ['Bir çocuk', 'Pilot', 'Bir arkadaş'], 1, 'It is an official announcement.', 'إنه إعلان رسمي.'],
    ['fill', 'Kurs iki ay sür___dir. (resmî)', 'mekte', 'formal present', 'sürmektedir.', '‏sürmektedir.'],
    ['fix', 'Selin, şimdi ne yapmaktasın? (arkadaşına mesaj)', 'Selin, şimdi ne yapıyorsun?', 'In a message to a friend use -Iyor.', 'في رسالة إلى صديق استخدم ‎-Iyor.'],
    ['order', 'Şehrin nüfusu her yıl artmaktadır.', 'The population of the city increases every year.', 'يزداد عدد سكان المدينة كل سنة.']
  ]
},
{
  id: 'a2-dir', lesson: 'a2-5c', title: '-DIr', en: '-DIr: certainly, probably', ar: '‎-DIr: بالتأكيد، على الأرجح',
  text: [
    ['On nouns in textbooks and definitions, -DIr states a fact: Ankara Türkiye’nin başkentidir.', 'مع الأسماء في الكتب والتعريفات تقرر ‎-DIr‎ حقيقة: ‏Ankara Türkiye’nin başkentidir.'],
    ['After -Iyor, -mIş and -(y)AcAk it shows a confident guess in speech: Uyuyordur. (He must be asleep.) Gelmiştir. (He must have arrived.)', 'بعد ‎-Iyor‎ و ‎-mIş‎ و ‎-(y)AcAk‎ تدل في الكلام على تخمين واثق: ‏Uyuyordur‎ (لا بد أنه نائم)، ‏Gelmiştir‎ (لا بد أنه وصل).'],
    ['In formal writing the same forms mean certainty: Toplantı yarın yapılacaktır.', 'وفي الكتابة الرسمية تدل الصيغ نفسها على اليقين: ‏Toplantı yarın yapılacaktır.']
  ],
  tables: [{ head: ['Form', 'In speech', 'In formal writing'], rows: [['-Iyor + dur', 'Çalışıyordur. (probably)', '–'], ['-mIş + tır', 'Unutmuştur. (must have)', '1923’te kurulmuştur. (fact)'], ['-(y)AcAk + tır', 'Arayacaktır. (surely will)', 'Yapılacaktır. (will be done)'], ['noun + dır', 'Evdedir. (must be)', 'Bir gezegendir. (is)']] }],
  ex: [['Saat on bir, çocuklar uyumuştur.', 'It’s eleven, the children must be asleep.', 'الساعة الحادية عشرة، لا بد أن الأطفال ناموا.'], ['Merak etme, birazdan arayacaktır.', 'Don’t worry, he’ll surely call soon.', 'لا تقلق، سيتصل بالتأكيد بعد قليل.'], ['Balina bir memelidir.', 'The whale is a mammal.', 'الحوت حيوان ثديي.']],
  notes: [['Words that go well with a guess: herhâlde, galiba, mutlaka, belki.', 'كلمات تناسب التخمين: ‏herhâlde, galiba, mutlaka, belki.']],
  mistakes: [['Ben öğrenciyimdir. (introducing yourself)', 'Ben öğrenciyim.', 'Do not use -DIr to introduce yourself.', 'لا تستخدم ‎-DIr‎ للتعريف بنفسك.']],
  items: [
    ['mc', 'Işıkları yanıyor. Evde___.', ['dir', 'tir', 'dur'], 0, 'A guess: evdedir.', 'تخمين: ‏evdedir.'],
    ['mc', 'Emre cevap vermiyor. Herhâlde ___.', ['uyuyordur', 'uyusun', 'uyumaz'], 0, 'He must be sleeping.', 'لا بد أنه نائم.'],
    ['mc', 'Ansiklopedi: “Van Gölü Türkiye’nin en büyük gölü___.”', ['dür', 'ymüş', 'ydü'], 0, 'A fact in an encyclopedia.', 'حقيقة في موسوعة.'],
    ['fill', 'Uçak sekizde indi, şimdi eve varmış___.', 'tır', 'guess', 'varmıştır: must have arrived.', '‏varmıştır: لا بد أنه وصل.'],
    ['order', 'Annem şimdi mutfakta yemek yapıyordur.', 'My mother must be cooking in the kitchen now.', 'لا بد أن أمي تطبخ الآن في المطبخ.'],
    ['fix', 'Merhaba, ben Ali’yimdir.', 'Merhaba, ben Ali.|Merhaba, ben Ali’yim.', 'No -DIr for yourself.', 'لا ‎-DIr‎ عند الحديث عن نفسك.'],
    ['build', 'onlar / çoktan / uyu- (-mIştIr)', 'Onlar çoktan uyumuştur.|Onlar çoktan uyumuşlardır.|Çoktan uyumuşlardır.', 'Make a confident guess.', 'كوّن تخمينًا واثقًا.']
  ]
}],
lessons: [
{
  id: 'a2-5a', pages: '80–84', min: 45,
  goals: [['Explain natural events', 'شرح الظواهر الطبيعية'], ['State facts and general truths', 'ذكر الحقائق العامة'], ['Describe a climate', 'وصف مناخ']],
  reading: {
    title: 'Çocuklar soruyor, bilim cevaplıyor', en: 'Children ask, science answers', ar: 'الأطفال يسألون والعلم يجيب',
    p: [
      ['Gökkuşağı nasıl olur? Güneş ışığı beyaz görünür ama içinde bütün renkler vardır. Yağmurdan sonra havada milyonlarca damlacık kalır. Işık bu damlacıkların içinden geçer ve renklerine ayrılır. Gökkuşağını görmek için arkanızı güneşe dönün!', 'How does a rainbow form? Sunlight looks white, but it contains all the colours. After rain, millions of droplets stay in the air. The light passes through these droplets and separates into its colours. To see a rainbow, turn your back to the sun!', 'كيف يتشكل قوس قزح؟ يبدو ضوء الشمس أبيض لكن فيه كل الألوان. بعد المطر تبقى في الهواء ملايين القطيرات، فيمر الضوء عبرها وينقسم إلى ألوانه. لترى قوس قزح أدر ظهرك للشمس!'],
      ['Deprem neden olur? Yer kabuğu büyük parçalardan oluşur. Bu parçalar çok yavaş hareket eder, yılda sadece birkaç santim. Bazen iki parça birbirine takılır, enerji birikir. Enerji bir gün aniden çıkar ve yer sallanır. Türkiye’de önemli fay hatları vardır, bu yüzden deprem sık olur.', 'Why do earthquakes happen? The earth’s crust is made of big pieces. These pieces move very slowly, only a few centimetres a year. Sometimes two pieces get stuck, and energy builds up. One day the energy suddenly comes out and the ground shakes. There are important fault lines in Türkiye, so earthquakes are frequent.', 'لماذا تحدث الزلازل؟ تتكون القشرة الأرضية من قطع كبيرة تتحرك ببطء شديد، بضعة سنتيمترات في السنة. أحيانًا تعلق قطعتان ببعضهما فتتراكم الطاقة، ثم تخرج فجأة ذات يوم فتهتز الأرض. في تركيا صدوع مهمة لذلك تتكرر الزلازل.'],
      ['Yıldırımdan sonra neden ses gelir? Işık sesten çok daha hızlıdır. Önce yıldırımı görürüz, sonra sesini duyarız. Işıktan sonra sayın: her üç saniye yaklaşık bir kilometre demektir. Fırtınada tek ağacın altında durmayın, yıldırım yüksek yerlere düşer!', 'Why does a sound come after lightning? Light is much faster than sound. First we see the lightning, then we hear it. Count after the flash: every three seconds means about one kilometre. Don’t stand under a lone tree in a storm; lightning strikes high places!', 'لماذا يأتي الصوت بعد البرق؟ الضوء أسرع بكثير من الصوت. نرى البرق أولًا ثم نسمعه. عُدّ بعد الوميض: كل ثلاث ثوانٍ تعني كيلومترًا تقريبًا. لا تقف تحت شجرة وحيدة في العاصفة، فالصاعقة تضرب الأماكن العالية!'],
      ['Çölde neden gece soğuk olur? Bulut, yorgan gibi dünyayı sıcak tutar. Çölde bulut ve nem yoktur. Gündüz kum çok ısınır, ama gece bu sıcaklık hemen uzaya gider.', 'Why is it cold in the desert at night? Clouds keep the earth warm like a quilt. In the desert there are no clouds or humidity. In the daytime the sand gets very hot, but at night this heat goes straight into space.', 'لماذا تبرد الصحراء ليلًا؟ تحفظ الغيوم دفء الأرض كاللحاف. لا غيوم ولا رطوبة في الصحراء. يسخن الرمل كثيرًا نهارًا لكن هذه الحرارة تذهب ليلًا إلى الفضاء مباشرة.']
    ],
    notes: [['… demektir', 'Means … (in definitions).', 'يعني … (في التعريفات).'], ['birbirine takılır', 'They get stuck on each other.', 'تعلقان ببعضهما.']],
    q: [['mc', 'Gökkuşağını görmek için ne yaparız?', ['Güneşe bakarız', 'Arkamızı güneşe döneriz', 'Gece bekleriz'], 1, '“Arkanızı güneşe dönün!”', '«Arkanızı güneşe dönün!»'], ['mc', 'Hangisi daha hızlıdır?', ['Ses', 'Işık', 'Rüzgâr'], 1, '“Işık sesten çok daha hızlıdır.”', '«Işık sesten çok daha hızlıdır.»'], ['mc', 'Yıldırımdan sonra dokuz saniye saydık. Yıldırım yaklaşık kaç kilometre uzakta?', ['Bir', 'Üç', 'Dokuz'], 1, 'Three seconds are about one kilometre.', 'كل ثلاث ثوانٍ كيلومتر تقريبًا.'], ['tf', 'Yer kabuğu hiç hareket etmez.', false, 'It moves a few centimetres a year.', 'تتحرك بضعة سنتيمترات في السنة.'], ['tf', 'Çöl geceleri soğuk olur.', true, 'The heat escapes.', 'تتسرب الحرارة.']]
  },
  listening: {
    title: 'Üç ülke, üç iklim', en: 'Three countries, three climates', ar: 'ثلاثة بلدان وثلاثة مناخات',
    prep: ['iklim', 'nem', 'kurak'],
    lines: [['Kadın', 'Ben Taylandlıyım. Bizde hava her zaman sıcaktır. Hazirandan ekime kadar her gün yağmur yağar. Kar görmeyiz!', 'I’m from Thailand. It’s always hot there. From June to October it rains every day. We never see snow!', 'أنا من تايلاند. الجو عندنا حار دائمًا. تمطر كل يوم من يونيو حتى أكتوبر ولا نرى الثلج!'], ['Erkek', 'Ben Ürdün’den geliyorum. Yazlar çok kurak geçer, dört ay hiç yağmur yağmaz. Ama geceler serindir, balkonda otururuz.', 'I come from Jordan. Summers are very dry; it doesn’t rain at all for four months. But the nights are cool, and we sit on the balcony.', 'أنا من الأردن. الصيف جاف جدًا ولا تمطر أربعة أشهر. لكن الليالي باردة لطيفة ونجلس على الشرفة.'], ['Kadın 2', 'Bizim Finlandiya’da kış altı ay sürer. Göller donar, üstünde araba bile gider! Yazın ise güneş gece yarısı bile batmaz.', 'In our Finland winter lasts six months. The lakes freeze, even cars drive on them! In summer the sun doesn’t set even at midnight.', 'عندنا في فنلندا يستمر الشتاء ستة أشهر. تتجمد البحيرات وتسير عليها السيارات! أما في الصيف فلا تغرب الشمس حتى منتصف الليل.']],
    q: [['mc', 'Tayland’da ne zaman çok yağmur yağar?', ['Kışın', 'Hazirandan ekime kadar', 'Martta'], 1, 'From June to October.', 'من يونيو حتى أكتوبر.'], ['mc', 'Ürdün’de yaz geceleri nasıldır?', ['Serin', 'Yağmurlu', 'Çok sıcak'], 0, '“Geceler serindir.”', '«Geceler serindir.»'], ['mc', 'Finlandiya’da kış kaç ay sürer?', ['Dört', 'Altı', 'Sekiz'], 1, '“Kış altı ay sürer.”', '«Kış altı ay sürer.»'], ['tf', 'Finlandiya’da yazın güneş erken batar.', false, 'It doesn’t set even at midnight.', 'لا تغرب حتى منتصف الليل.']]
  },
  speaking: {
    scene: ['A child asks you “why” questions about nature.', 'طفل يسألك أسئلة «لماذا» عن الطبيعة.'],
    dialog: [['Çocuk', 'Kar neden yağar?'], ['Sen', 'Bulutta su vardır. Hava çok soğuk olur, su donar ve …', 'Explain simply with the aorist.', 'اشرح ببساطة بالمضارع الواسع.'], ['Çocuk', 'Balıklar uyur mu?'], ['Sen', 'Evet, uyur / uyurlar ama gözlerini kapatmazlar.', 'Answer with a fact.', 'أجب بحقيقة.'], ['Çocuk', 'Depremde ne yaparız?'], ['Sen', 'Sakin oluruz. Masanın altına gireriz, başımızı …', 'Give the safety steps.', 'اذكر خطوات السلامة.'], ['Çocuk', 'Ay neden düşmez?'], ['Sen', 'Çünkü … Bilmiyorum, beraber araştıralım!', 'Explain, or suggest looking it up.', 'اشرح أو اقترح البحث معًا.']],
    phrases: [['Genellikle …', 'Usually …', 'عادةً …'], ['Çoğu zaman …', 'Most of the time …', 'في معظم الأحيان …'], ['Asla / hiçbir zaman …', 'Never … (+ negative verb)', 'أبدًا … (مع فعل منفي)']],
    prompts: [['Describe the climate of your country season by season.', 'صف مناخ بلدك فصلًا بفصل.'], ['Say five scientific facts.', 'اذكر خمس حقائق علمية.']]
  },
  writing: {
    task: ['Explain one natural event for a children’s magazine: what it is, how it happens, where it happens and what people do.', 'اشرح ظاهرة طبيعية لمجلة أطفال: ما هي وكيف وأين تحدث وماذا يفعل الناس.'], words: '65–95',
    model: 'Çığ nedir? Çığ, dağdan aşağı hızla inen büyük kar kütlesidir. Kışın dağlara çok kar yağar ve üst üste birikir. Hava aniden ısınır ya da yüksek bir ses olur, o zaman kar hareket eder. Çığ genellikle dik ve ağaçsız yerlerde olur. Hızı bazen saatte iki yüz kilometreyi geçer! Ağaçlar çığı yavaşlatır, bu yüzden insanlar dağlara ağaç diker. Kayakçılar her zaman önce hava durumuna bakar ve yalnız kaymaz.',
    phrases: [['… nedir?', 'What is …?', 'ما هو …؟'], ['Bu yüzden …', 'For this reason …', 'لذلك …']],
    check: [['Facts are in the aorist or with -DIr.', 'الحقائق بالمضارع الواسع أو بـ ‎-DIr.'], ['I used one negative aorist (-mAz).', 'استخدمت نفيًا واحدًا بـ ‎-mAz.'], ['A child can understand it.', 'يستطيع الطفل فهمه.']]
  }
},
{
  id: 'a2-5b', pages: '85–88', min: 45,
  goals: [['Talk about habits and hobbies', 'الحديث عن العادات والهوايات'], ['Ask for favours politely', 'طلب المساعدة بأدب'], ['Recognise formal announcements', 'فهم الإعلانات الرسمية']],
  reading: {
    title: 'Garip ama gerçek hobiler', en: 'Strange but true hobbies', ar: 'هوايات غريبة لكنها حقيقية',
    p: [
      ['“Boş zamanlarınızda ne yaparsınız?” diye dört kişiye sorduk. Cevaplar hiç sıradan değildi!', 'We asked four people: “What do you do in your free time?” The answers were not ordinary at all!', 'سألنا أربعة أشخاص: «ماذا تفعلون في أوقات فراغكم؟» لم تكن الأجوبة عادية أبدًا!'],
      ['Sevim (52), hemşire: Ben otobüs bileti koleksiyonu yaparım. Otuz yıldır hiçbir bileti atmam. Evde yedi yüz biletim var. Arkadaşlarım tatile çıkar, bana magnet getirmez, bilet getirir! Eşim “Bir gün bunlar bizi evden çıkarır” der, ama o da bazen bana yardım eder.', 'Sevim (52), nurse: I collect bus tickets. For thirty years I have never thrown one away. I have seven hundred tickets at home. When my friends go on holiday they don’t bring me magnets, they bring me tickets! My husband says “One day these will push us out of the house”, but he helps me sometimes too.', 'سيفيم (52)، ممرضة: أجمع تذاكر الحافلات. لا أرمي أي تذكرة منذ ثلاثين سنة. لدي في البيت سبعمئة تذكرة. يسافر أصدقائي فلا يجلبون لي مغناطيسًا بل تذاكر! يقول زوجي «يومًا ما ستُخرجنا هذه من البيت» لكنه يساعدني أحيانًا.'],
      ['Barış (31), avukat: Gündüz mahkemede çalışırım, gece ekmek yaparım. Hamur beni dinlendirir. Sabah altıda komşuların kapısına sıcak ekmek bırakırım. Kimse benim avukat olduğumu bilmez, herkes “Fırıncı Barış” der!', 'Barış (31), lawyer: By day I work in court, at night I make bread. Dough relaxes me. At six in the morning I leave warm bread at the neighbours’ doors. Nobody knows that I am a lawyer; everyone says “Barış the baker”!', 'باريش (31)، محامٍ: أعمل نهارًا في المحكمة وأخبز ليلًا. العجين يريحني. أترك خبزًا ساخنًا عند أبواب الجيران في السادسة صباحًا. لا أحد يعرف أنني محامٍ، والجميع يقول «باريش الخباز»!'],
      ['Nilgün (24), öğrenci: Ben sessizliği toplarım! Telefonumla ormanda, camide, karda ses kaydı yaparım. İnsanlar güler, ama dinler misiniz? Her sessizlik farklıdır.', 'Nilgün (24), student: I collect silence! I make sound recordings with my phone in the forest, in a mosque, in the snow. People laugh, but would you listen? Every silence is different.', 'نيلغون (24)، طالبة: أنا أجمع الصمت! أسجل الأصوات بهاتفي في الغابة وفي المسجد وفي الثلج. يضحك الناس، لكن هل تستمعون؟ كل صمت مختلف.'],
      ['Uzman Dr. Kaya şöyle diyor: “Araştırmalar göstermektedir ki hobisi olan insanlar daha az hastalanmaktadır. Hobiniz ne olursa olsun, haftada iki saat ona zaman ayırın.” Peki ya siz? Bize yazar mısınız?', 'The expert Dr Kaya says: “Research shows that people with hobbies fall ill less. Whatever your hobby is, give it two hours a week.” And you? Would you write to us?', 'يقول الخبير د. كايا: «تُظهر الأبحاث أن أصحاب الهوايات يمرضون أقل. أيًا كانت هوايتك، خصص لها ساعتين في الأسبوع». وأنتم؟ هل تكتبون لنا؟']
    ],
    notes: [['göstermektedir, hastalanmaktadır', 'The formal present, in the style of an expert report.', 'المضارع الرسمي بأسلوب تقارير الخبراء.'], ['ne olursa olsun', 'Whatever it is.', 'أيًا كان.']],
    q: [['mc', 'Sevim ne toplar?', ['Magnet', 'Otobüs bileti', 'Para'], 1, '“Otobüs bileti koleksiyonu yaparım.”', '«Otobüs bileti koleksiyonu yaparım.»'], ['mc', 'Barış’ın gerçek mesleği nedir?', ['Fırıncı', 'Avukat', 'Doktor'], 1, 'He works in court.', 'يعمل في المحكمة.'], ['mc', 'Nilgün neyi kaydeder?', ['Şarkıları', 'Sessizliği', 'Haberleri'], 1, '“Ben sessizliği toplarım!”', '«Ben sessizliği toplarım!»'], ['tf', 'Komşular Barış’ın avukat olduğunu bilir.', false, 'Nobody knows.', 'لا أحد يعرف.'], ['tf', 'Dr. Kaya’ya göre hobiler sağlık için iyidir.', true, 'People with hobbies fall ill less.', 'أصحاب الهوايات يمرضون أقل.']]
  },
  listening: {
    title: 'Küçük ricalar', en: 'Small favours', ar: 'طلبات صغيرة',
    prep: ['taşımak', 'vazo', 'söndürmek'],
    lines: [['Kadın', 'Kerem, bana bir iyilik yapar mısın?', 'Kerem, would you do me a favour?', 'كرم، هل تصنع لي معروفًا؟'], ['Erkek', 'Tabii, söyle.', 'Of course, tell me.', 'بالطبع، قولي.'], ['Kadın', 'Cumartesi ev taşıyorum. Kutuları beraber taşır mıyız?', 'I’m moving house on Saturday. Shall we carry the boxes together?', 'سأنتقل يوم السبت. هل نحمل الصناديق معًا؟'], ['Erkek', 'Cumartesi maalesef çalışıyorum. Ama pazar gelirim, olur mu?', 'Unfortunately I’m working on Saturday. But I’ll come on Sunday, OK?', 'للأسف أعمل السبت. لكن آتي الأحد، حسنًا؟'], ['Kadın', 'Olur! Ağabeyinin arabasını da ister misin ondan?', 'Fine! Would you ask your brother for his car too?', 'حسنًا! وهل تطلب من أخيك سيارته؟'], ['Erkek', 'Sorarım ama söz vermem. O arabasını kimseye vermez!', 'I’ll ask, but I won’t promise. He doesn’t give his car to anybody!', 'سأسأله لكن لا أعدك. فهو لا يعطي سيارته لأحد!'], ['Kadın', 'Peki. Akşam da size pizza ısmarlarım!', 'All right. And in the evening I’ll treat you to pizza!', 'حسنًا. وفي المساء أعزمكم على البيتزا!']],
    q: [['mc', 'Kadın ne istiyor?', ['Para', 'Kutuları taşımak için yardım', 'Pizza'], 1, 'Help with the boxes.', 'المساعدة في حمل الصناديق.'], ['mc', 'Kerem ne zaman gelir?', ['Cumartesi', 'Pazar', 'Cuma'], 1, 'He works on Saturday.', 'يعمل يوم السبت.'], ['mc', 'Ağabeyi arabasını verir mi?', ['Her zaman verir', 'Kimseye vermez', 'Satar'], 1, '“Arabasını kimseye vermez.”', '«Arabasını kimseye vermez.»'], ['tf', 'Kadın onlara yemek ısmarlayacak.', true, 'Pizza in the evening.', 'بيتزا في المساء.']]
  },
  speaking: {
    scene: ['You are in an office on your first day. You need several small things.', 'أنت في مكتب في يومك الأول وتحتاج إلى أشياء صغيرة.'],
    dialog: [['Sekreter', 'Hoş geldiniz! Bir şey ister misiniz?'], ['Sen', 'Evet, bana … verir misiniz?', 'Ask for something.', 'اطلب شيئًا.'], ['Sekreter', 'Memnuniyetle. Çay içer misiniz?'], ['Sen', 'Çok naziksiniz, … içerim.', 'Accept with the aorist.', 'اقبل بالمضارع الواسع.'], ['Sekreter', 'Öğle yemeğini genellikle nerede yersiniz?'], ['Sen', 'Genellikle … yerim, ama bazen …', 'Describe your habit.', 'صف عادتك.'], ['Sekreter', 'Şu formu doldurur musunuz?'], ['Sen', 'Tabii. Kaleminizi alabilir miyim?', 'Agree and ask for a pen.', 'وافق واطلب قلمًا.']],
    phrases: [['Zahmet olmazsa …', 'If it’s no trouble …', 'إن لم يكن في ذلك تعب …'], ['Bana bir iyilik yapar mısın?', 'Would you do me a favour?', 'هل تصنع لي معروفًا؟'], ['Çok naziksiniz.', 'You are very kind.', 'أنت لطيف جدًا.']],
    prompts: [['Interview a friend about habits: her zaman, bazen, asla.', 'أجرِ مقابلة مع صديق عن عاداته: ‏her zaman, bazen, asla.'], ['Ask for ten small favours politely.', 'اطلب عشرة أشياء صغيرة بأدب.']]
  },
  writing: {
    task: ['Write about your habits: what you always, usually, sometimes and never do. End with a polite request to the reader.', 'اكتب عن عاداتك: ما تفعله دائمًا وعادةً وأحيانًا وما لا تفعله أبدًا، واختم بطلب مهذب من القارئ.'], words: '65–95',
    model: 'Ben sabah insanıyım. Her zaman altıda kalkarım ve kahvemi balkonda içerim. Kahvaltıda genellikle peynir ve zeytin yerim. İşe yürürüm, otobüse nadiren binerim. Akşamları bazen arkadaşlarımla buluşuruz, tavla oynarız. Hafta sonları mutlaka yeni bir yer keşfederim ve fotoğraf çekerim. Asla geç yatmam, geç saatte kahve içmem. Bir de küçük bir alışkanlığım var: Her gün yeni bir Türkçe kelime öğrenirim. Siz de bana en sevdiğiniz kelimeyi yazar mısınız?',
    phrases: [['Her zaman / genellikle / bazen / asla', 'Always / usually / sometimes / never', 'دائمًا / عادةً / أحيانًا / أبدًا'], ['… insanıyım.', 'I am a … person.', 'أنا شخص …']],
    check: [['Habits are in the aorist.', 'العادات بالمضارع الواسع.'], ['Ben negatives end in -mAm.', 'النفي مع ben ينتهي بـ ‎-mAm.'], ['I used four frequency words.', 'استخدمت أربع كلمات للتكرار.'], ['There is one polite request.', 'هناك طلب مهذب.']]
  }
},
{
  id: 'a2-5c', pages: '89–91', min: 45,
  goals: [['Summarise a book or film', 'تلخيص كتاب أو فيلم'], ['Make confident guesses', 'التخمين بثقة'], ['Read definitions', 'قراءة التعريفات']],
  reading: {
    title: 'Bir roman: Çalıkuşu', en: 'A novel: Çalıkuşu', ar: 'رواية: تشالي كوشو',
    p: [
      ['Çalıkuşu, Reşat Nuri Güntekin’in en ünlü romanıdır. Yazar bu kitabı 1922’de yayımlamıştır. Birçok Türk okuyucu bu romanı lisede okur ve hiç unutmaz.', 'Çalıkuşu (“The Wren”) is Reşat Nuri Güntekin’s most famous novel. The author published this book in 1922. Many Turkish readers read it in high school and never forget it.', '«تشالي كوشو» (عصفور الشوك) أشهر روايات رشاد نوري غونتكين. نشرها الكاتب عام 1922. يقرأها كثير من القراء الأتراك في الثانوية ولا ينسونها.'],
      ['Romanın kahramanı Feride’dir. Feride küçük yaşta annesini ve babasını kaybeder, yatılı bir Fransız okulunda okur. Çok yaramaz bir kızdır, ağaçlara çıkar, bu yüzden herkes ona “Çalıkuşu” der.', 'The heroine of the novel is Feride. Feride loses her mother and father at a young age and studies at a French boarding school. She is a very mischievous girl who climbs trees, so everyone calls her “the Wren”.', 'بطلة الرواية فريدة. تفقد والديها في سن صغيرة وتدرس في مدرسة فرنسية داخلية. هي فتاة مشاغبة جدًا تتسلق الأشجار، لذلك يسميها الجميع «عصفور الشوك».'],
      ['Yaz tatillerini teyzesinin köşkünde geçirir ve kuzeni Kâmran’a âşık olur. Nişanlanırlar. Ama düğünden kısa bir süre önce Feride, Kâmran hakkında onu çok üzen bir şey öğrenir. Bir gece kimseye haber vermez ve evden ayrılır.', 'She spends the summer holidays at her aunt’s mansion and falls in love with her cousin Kâmran. They get engaged. But shortly before the wedding, Feride learns something about Kâmran that upsets her deeply. One night she tells nobody and leaves the house.', 'تقضي العطل الصيفية في قصر خالتها وتقع في حب ابن خالتها كامران، ويُخطبان. لكن قبل الزفاف بقليل تعرف فريدة عن كامران شيئًا يحزنها كثيرًا، فتغادر البيت ذات ليلة دون أن تخبر أحدًا.'],
      ['Feride Anadolu’da öğretmen olur. Köyden köye gider, zor günler geçirir ama çocuklar onu çok sever. İnsanlar onun hakkında dedikodu yapar, o yine de güler ve çalışır. Yaşadıklarını günlüğüne yazar.', 'Feride becomes a teacher in Anatolia. She goes from village to village and has hard days, but the children love her. People gossip about her; still she laughs and works. She writes what she lives through in her diary.', 'تصبح فريدة معلمة في الأناضول. تنتقل من قرية إلى أخرى وتمر بأيام صعبة لكن الأطفال يحبونها كثيرًا. يتناقل الناس عنها النميمة لكنها تضحك وتعمل، وتكتب ما تعيشه في يومياتها.'],
      ['Yıllar sonra günlük Kâmran’ın eline geçer. Sonunda ne olur? Onu söylemeyelim! Kitabı bitirdikten sonra siz de Feride’yi özleyeceksiniz, buna eminiz. Belki bir arkadaşınız kitabı çoktan okumuştur, ona sorun!', 'Years later the diary comes into Kâmran’s hands. What happens in the end? Let’s not tell! After finishing the book you will miss Feride too, we are sure. Perhaps one of your friends has already read it; ask them!', 'بعد سنوات تقع اليوميات في يد كامران. ماذا يحدث في النهاية؟ لن نقول! بعد إنهاء الكتاب ستشتاقون إلى فريدة، نحن واثقون. لعل أحد أصدقائكم قرأ الكتاب، فاسألوه!']
    ],
    notes: [['kaybeder, okur, olur …', 'Summaries of books and films use the aorist.', 'ملخصات الكتب والأفلام تستخدم المضارع الواسع.'], ['yayımlamıştır', '-mIştIr: a formal, certain fact.', '‎-mIştIr: حقيقة مؤكدة بأسلوب رسمي.']],
    q: [['mc', 'Feride’ye neden “Çalıkuşu” derler?', ['Güzel şarkı söyler', 'Ağaçlara çıkar', 'Kuşları vardır'], 1, 'She climbs trees.', 'تتسلق الأشجار.'], ['mc', 'Feride evden ne zaman ayrılır?', ['Düğünden sonra', 'Düğünden önce', 'Okul biterken'], 1, '“Düğünden kısa bir süre önce.”', '«Düğünden kısa bir süre önce.»'], ['mc', 'Feride’nin mesleği nedir?', ['Yazar', 'Öğretmen', 'Hemşire'], 1, 'A teacher in Anatolia.', 'معلمة في الأناضول.'], ['tf', 'Metin romanın sonunu anlatır.', false, '“Onu söylemeyelim!”', '«Onu söylemeyelim!»'], ['tf', 'Feride günlük tutar.', true, 'She writes in her diary.', 'تكتب يومياتها.']]
  },
  listening: {
    title: 'Emre nerede?', en: 'Where is Emre?', ar: 'أين أمره؟',
    prep: ['karşılaşmak', 'küsmek', 'iyileşmek'],
    lines: [['Kadın', 'Saat sekiz oldu, Emre hâlâ gelmedi.', 'It’s eight, and Emre still hasn’t come.', 'صارت الثامنة ولم يأتِ أمره بعد.'], ['Erkek', 'Merak etme, trafikte kalmıştır.', 'Don’t worry, he must be stuck in traffic.', 'لا تقلقي، لا بد أنه عالق في الازدحام.'], ['Kadın', 'Telefonu da kapalı.', 'His phone is off too.', 'وهاتفه مغلق أيضًا.'], ['Erkek', 'Şarjı bitmiştir. Ya da metrodadır.', 'The battery must have run out. Or he must be on the metro.', 'لا بد أن البطارية نفدت، أو أنه في المترو.'], ['Kadın', 'Belki bize küstü! Dün onunla şaka yaptık.', 'Maybe he’s offended with us! We teased him yesterday.', 'ربما زعل منا! مزحنا معه أمس.'], ['Erkek', 'Emre küsmez. Yolda biriyle karşılaşmıştır, çay içiyordur.', 'Emre doesn’t take offence. He must have run into someone and be drinking tea.', 'أمره لا يزعل. لا بد أنه صادف أحدًا ويشرب الشاي.'], ['Kadın', 'Kapı çaldı! O gelmiştir!', 'The doorbell! That must be him!', 'رنّ الجرس! لا بد أنه هو!']],
    q: [['mc', 'Erkek önce ne tahmin ediyor?', ['Emre hasta', 'Emre trafikte', 'Emre uyuyor'], 1, '“Trafikte kalmıştır.”', '«Trafikte kalmıştır.»'], ['mc', 'Kadın neden endişeli?', ['Emre’nin telefonu kapalı', 'Emre para istedi', 'Yemek bitti'], 0, 'His phone is off.', 'هاتفه مغلق.'], ['tf', 'Erkek kesin bilgi veriyor.', false, 'He only makes confident guesses.', 'هو يخمّن بثقة فقط.']]
  },
  speaking: {
    scene: ['Friends are choosing a film. You tell them about one you know.', 'أصدقاء يختارون فيلمًا وأنت تحكي لهم عن فيلم تعرفه.'],
    dialog: [['Olga', 'Bu film ne hakkında?'], ['Sen', 'Film … hakkındadır. Başrolde … var.', 'Introduce the film.', 'عرّف بالفيلم.'], ['Olga', 'Konusu ne?'], ['Sen', 'Bir adam / kadın … -(A/I)r. Bir gün …', 'Summarise in the aorist.', 'لخّص بالمضارع الواسع.'], ['Olga', 'Sonunda ne olur?'], ['Sen', 'Söylemem! Ama … ', 'Don’t give away the end.', 'لا تكشف النهاية.'], ['Olga', 'Selin bu filmi görmüş müdür?'], ['Sen', 'Bence görmüştür / görmemiştir, çünkü …', 'Make a confident guess.', 'خمّن بثقة.']],
    phrases: [['Sonunu söyleme!', 'Don’t give away the end!', 'لا تكشف النهاية!'], ['Tavsiye ederim.', 'I recommend it.', 'أنصح به.'], ['Herhâlde …', 'Probably …', 'على الأرجح …']],
    prompts: [['Summarise your favourite book or film in eight sentences.', 'لخّص كتابك أو فيلمك المفضل في ثماني جمل.'], ['What are your family members doing now? Guess with -DIr.', 'ماذا يفعل أفراد عائلتك الآن؟ خمّن بـ ‎-DIr.']]
  },
  writing: {
    task: ['Write a summary of a book or film: name, author or director, main character, story. Do not tell the end.', 'اكتب ملخصًا لكتاب أو فيلم: الاسم والكاتب أو المخرج والشخصية الرئيسية والقصة دون كشف النهاية.'], words: '70–110',
    model: 'Küçük Prens, Antoine de Saint-Exupéry’nin en ünlü kitabıdır. Bir pilotun uçağı çölde bozulur. Pilot orada garip bir çocukla karşılaşır. Bu çocuk küçücük bir gezegenden gelmiştir. Orada tek bir gülü vardır ve onu çok özler. Küçük Prens gezegen gezegen dolaşır: bir kral, bir iş adamı ve bir coğrafyacı ile tanışır. Büyükleri hiç anlamaz. Dünyada bir tilki ona arkadaşlığı öğretir. Kitap çocuklar içindir ama bence en çok büyükler okumalı. Sonunu mutlaka kendiniz okuyun!',
    phrases: [['Kitabın kahramanı …', 'The main character of the book …', 'بطل الكتاب …'], ['… hakkındadır.', 'It is about …', 'يدور حول …']],
    check: [['The story is told in the aorist.', 'القصة بالمضارع الواسع.'], ['I used -DIr for a fact.', 'استخدمت ‎-DIr‎ لحقيقة.'], ['I did not tell the end.', 'لم أكشف النهاية.']]
  }
}]
});
