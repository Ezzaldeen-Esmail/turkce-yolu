/* A1 · Unit 5 · Original texts and exercises. */
TY.add('a1', {
unit: 5,
grammar: [
{
  id: 'a1-saat', lesson: 'a1-5a', title: 'Saatler · -DAn -(y)A kadar', en: 'Telling the time; from … until', ar: 'الوقت؛ من … إلى',
  text: [
    ['Two questions: Saat kaç? (What time is it?) and Saat kaçta? (At what time?).', 'سؤالان: ‏Saat kaç?‎ (كم الساعة؟) و ‏Saat kaçta?‎ (في أي ساعة؟).'],
    ['Up to half past, the hour takes -(y)I and you use geçiyor (now) or geçe (at). After half past, the next hour takes -(y)A and you use var (now) or kala (at).', 'حتى النصف تأخذ الساعة ‎-(y)I‎ ونقول geçiyor (الآن) أو geçe (في وقت). وبعد النصف تأخذ الساعة التالية ‎-(y)A‎ ونقول var (الآن) أو kala (في وقت).'],
    ['For a period, use -DAn … -(y)A kadar: dokuzdan beşe kadar.', 'للمدة نستخدم ‎-DAn … -(y)A kadar: ‏dokuzdan beşe kadar.']
  ],
  tables: [{ head: ['', 'Saat kaç?', 'Saat kaçta?'], rows: [['08.00', 'Saat sekiz.', 'sekizde'], ['08.30', 'Sekiz buçuk.', 'sekiz buçukta'], ['08.10', 'Sekizi on geçiyor.', 'sekizi on geçe'], ['08.15', 'Sekizi çeyrek geçiyor.', 'sekizi çeyrek geçe'], ['08.40', 'Dokuza yirmi var.', 'dokuza yirmi kala'], ['08.45', 'Dokuza çeyrek var.', 'dokuza çeyrek kala'], ['12.30', 'Yarım. / On iki buçuk.', 'yarımda / on iki buçukta']] }],
  ex: [['Film dokuzu çeyrek geçe başlıyor.', 'The film starts at a quarter past nine.', 'يبدأ الفيلم في التاسعة والربع.'], ['Saat üçe beş var.', 'It is five to three.', 'الساعة الثالثة إلا خمس دقائق.'], ['Dokuzdan bire kadar dersim var.', 'I have class from nine to one.', 'لدي درس من التاسعة حتى الواحدة.']],
  notes: [['Endings on numbers: biri, ikiyi, üçü, dördü, beşi, altıyı, yediyi, sekizi, dokuzu, onu, on biri, on ikiyi.', 'اللواحق على الأعداد: ‏biri, ikiyi, üçü, dördü, beşi, altıyı, yediyi, sekizi, dokuzu, onu, on biri, on ikiyi.'], ['Kadar also works with days and places: cumaya kadar, Ankara’ya kadar.', 'تُستخدم kadar أيضًا مع الأيام والأماكن: ‏cumaya kadar, Ankara’ya kadar.']],
  mistakes: [['Saat dokuz çeyrek geçiyor.', 'Saat dokuzu çeyrek geçiyor.', 'The hour takes -(y)I with geçiyor.', 'تأخذ الساعة ‎-(y)I‎ مع geçiyor.'], ['Ders saat dokuz başlıyor.', 'Ders saat dokuzda başlıyor.', '“At” needs -DA.', '«في الساعة» تحتاج ‎-DA.']],
  items: [
    ['mc', '10.15 → Saat ___.', ['onu çeyrek geçiyor', 'ona çeyrek var', 'on çeyrek geçiyor'], 0, 'Past the hour: -(y)I … geçiyor.', 'بعد الساعة: ‎-(y)I … geçiyor.'],
    ['mc', '06.50 → Saat ___.', ['altıyı elli geçiyor', 'yediye on var', 'yediyi on var'], 1, 'After half past, count to the next hour.', 'بعد النصف نحسب إلى الساعة التالية.'],
    ['mc', 'Ders saat ___ başlıyor. (09.30)', ['dokuz buçuk', 'dokuz buçukta', 'dokuza buçuk'], 1, '“At” takes -DA.', '«في» تأخذ ‎-DA.'],
    ['mc', 'Banka dokuz___ beşe kadar açık.', ['da', 'u', 'dan'], 2, 'From: -DAn.', 'من: ‎-DAn.'],
    ['fill', 'Otobüs üç___ on kala kalkıyor.', 'e', 'case ending', 'Kala takes -(y)A.', '‏kala تأخذ ‎-(y)A.'],
    ['fill', 'Cumartesiden salı___ kadar tatil.', 'ya', 'case ending', 'Until: -(y)A kadar.', 'حتى: ‎-(y)A kadar.'],
    ['match', [['14.30', 'iki buçuk'], ['09.45', 'ona çeyrek var'], ['16.10', 'dördü on geçiyor'], ['12.55', 'bire beş var'], ['07.15', 'yediyi çeyrek geçiyor']]],
    ['order', 'Her gün yedi buçukta kalkıyorum.', 'I get up at half past seven every day.', 'أستيقظ في السابعة والنصف كل يوم.'],
    ['tr', 'What time is it?', 'كم الساعة؟', 'Saat kaç?|Şimdi saat kaç?'],
    ['fix', 'Toplantı saat iki başlıyor.', 'Toplantı saat ikide başlıyor.', 'Add -de for “at”.', 'أضف ‎-de‎ لمعنى «في».']
  ]
},
{
  id: 'a1-di', lesson: 'a1-5b', title: 'Belirli geçmiş zaman -DI', en: 'The definite past', ar: 'الماضي المؤكد',
  text: [
    ['Use -DI for something that happened and finished, and that you know about yourself.', 'نستخدم ‎-DI‎ لشيء حدث وانتهى وأنت متأكد منه.'],
    ['It has eight forms: -dı, -di, -du, -dü, and after f s t k ç ş h p: -tı, -ti, -tu, -tü.', 'له ثمانية أشكال: ‎-dı, -di, -du, -dü، وبعد f s t k ç ş h p: ‎-tı, -ti, -tu, -tü.'],
    ['Personal endings are short here: -m, -n, –, -k, -nIz, -lAr.', 'لواحق الشخص هنا قصيرة: ‎-m, -n, –, -k, -nIz, -lAr.']
  ],
  tables: [{ head: ['', '+', '−', '?'], rows: [['ben', 'gittim', 'gitmedim', 'gittim mi?'], ['sen', 'gittin', 'gitmedin', 'gittin mi?'], ['o', 'gitti', 'gitmedi', 'gitti mi?'], ['biz', 'gittik', 'gitmedik', 'gittik mi?'], ['siz', 'gittiniz', 'gitmediniz', 'gittiniz mi?'], ['onlar', 'gitti(ler)', 'gitmedi(ler)', 'gitti(ler) mi?']] }],
  ex: [['Dün teyzemi ziyaret ettim.', 'I visited my aunt yesterday.', 'زرت خالتي أمس.'], ['Kahvaltı yaptınız mı?', 'Did you have breakfast?', 'هل تناولتم الفطور؟'], ['Geçen hafta hiç dışarı çıkmadık.', 'We did not go out at all last week.', 'لم نخرج إطلاقًا الأسبوع الماضي.']],
  notes: [['Time words: dün, önceki gün, geçen hafta, geçen yıl, iki gün önce, bu sabah.', 'كلمات الزمن: ‏dün, önceki gün, geçen hafta, geçen yıl, iki gün önce, bu sabah.'], ['With nouns: hastaydım, evdeydik, güzeldi. You will study this fully at A2.', 'مع الأسماء: ‏hastaydım, evdeydik, güzeldi، وستدرسها كاملة في A2.']],
  mistakes: [['Dün sinemaya gidiyorum.', 'Dün sinemaya gittim.', 'Dün needs the past.', '‏dün تحتاج الماضي.'], ['Biz geldikiz.', 'Biz geldik.', 'Biz takes only -k.', '‏biz تأخذ ‎-k‎ فقط.'], ['Gittin misin?', 'Gittin mi?', 'In the past, the person stays on the verb.', 'في الماضي تبقى لاحقة الشخص على الفعل.']],
  items: [
    ['mc', 'Dün çok çalış___.', ['dım', 'tım', 'tim'], 1, 'Ş is hard and the last vowel is ı.', '‏ş مهموس وآخر حركة ı.'],
    ['mc', 'Siz bayramda nereye ___?', ['gittiniz', 'gittik', 'gidiyorsunuz mu'], 0, 'Siz takes -nIz.', '‏siz تأخذ ‎-nIz.'],
    ['mc', 'Onu dün ___?', ['gördün müsün', 'gördün mü', 'görüyor musun'], 1, 'Only mü, no personal ending after it.', '‏mü فقط دون لاحقة شخص بعدها.'],
    ['mc', 'Biz o filmi ___.', ['beğenmedik', 'beğenmediyiz', 'beğenmiyordu'], 0, 'Biz takes -k.', '‏biz تأخذ ‎-k.'],
    ['fill', 'Annem bayramda baklava yap___.', 'tı', 'past, o', 'P is hard; the last vowel is a.', '‏p مهموس وآخر حركة a.'],
    ['fill', 'Ben bu sabah kahve iç___dim. (olumsuz)', 'me', 'negative', 'içmedim.', '‏içmedim.'],
    ['order', 'Geçen hafta arkadaşlarımla müzeye gittik.', 'Last week we went to the museum with my friends.', 'ذهبنا إلى المتحف مع أصدقائي الأسبوع الماضي.'],
    ['tr', 'Did you see the film? (informal)', 'هل شاهدت الفيلم؟', 'Filmi gördün mü?|Filmi izledin mi?|Sen filmi gördün mü?|Sen filmi izledin mi?'],
    ['fix', 'Dün akşam erken yatıyorum.', 'Dün akşam erken yattım.', 'A finished action yesterday: -DI.', 'فعل انتهى أمس: ‎-DI.'],
    ['build', 'biz / dün / otobüs / bekle-', 'Biz dün otobüs bekledik.|Dün otobüs bekledik.', 'Use the past tense.', 'استخدم الماضي.']
  ]
},
{
  id: 'a1-once', lesson: 'a1-5c', title: 'Önce, sonra', en: 'Before and after', ar: 'قبل وبعد',
  text: [
    ['After a noun: -DAn önce (before) and -DAn sonra (after): dersten önce, yemekten sonra.', 'بعد الاسم: ‎-DAn önce‎ (قبل) و ‎-DAn sonra‎ (بعد): ‏dersten önce, yemekten sonra.'],
    ['After a verb: -mAdAn önce (before doing) and -DIktAn sonra (after doing). The person is shown only on the main verb.', 'بعد الفعل: ‎-mAdAn önce‎ (قبل أن) و ‎-DIktAn sonra‎ (بعد أن). ويظهر الشخص على الفعل الرئيسي فقط.']
  ],
  tables: [{ head: ['', 'before', 'after'], rows: [['ders', 'dersten önce', 'dersten sonra'], ['iş', 'işten önce', 'işten sonra'], ['gel-', 'gelmeden önce', 'geldikten sonra'], ['yat-', 'yatmadan önce', 'yattıktan sonra'], ['oku-', 'okumadan önce', 'okuduktan sonra']] }],
  ex: [['Yemekten önce ellerimi yıkıyorum.', 'I wash my hands before the meal.', 'أغسل يديّ قبل الطعام.'], ['Uyumadan önce kitap okuyorum.', 'I read a book before I sleep.', 'أقرأ كتابًا قبل أن أنام.'], ['Mezun olduktan sonra evlendiler.', 'They married after they graduated.', 'تزوجا بعد أن تخرّجا.']],
  notes: [['Time + önce means “ago”: iki yıl önce, two years ago. Time + sonra means “later”: iki yıl sonra.', 'مدة + önce تعني «قبل / منذ»: ‏iki yıl önce، ومدة + sonra تعني «بعد»: ‏iki yıl sonra.']],
  mistakes: [['yemek yedim sonra', 'yemek yedikten sonra', 'Use -DIktAn sonra on the verb.', 'استخدم ‎-DIktAn sonra‎ مع الفعل.'], ['gelmek önce', 'gelmeden önce', 'Use -mAdAn önce on the verb.', 'استخدم ‎-mAdAn önce‎ مع الفعل.']],
  items: [
    ['mc', 'Ders___ sonra kantine gidiyoruz.', ['den', 'ten', 'e'], 1, 'S is hard, so -ten.', '‏s مهموس، إذن ‎-ten.'],
    ['mc', 'Evden ___ önce ışıkları kapat.', ['çıkmadan', 'çıktıktan', 'çıkmak'], 0, 'Before doing: -mAdAn önce.', 'قبل أن: ‎-mAdAn önce.'],
    ['mc', 'Duş ___ sonra kahvaltı yaptım.', ['almadan', 'aldıktan', 'aldım'], 1, 'After doing: -DIktAn sonra.', 'بعد أن: ‎-DIktAn sonra.'],
    ['fill', 'Yat___dan önce dişlerimi fırçalıyorum.', 'ma', 'suffix', 'yatmadan önce.', '‏yatmadan önce.'],
    ['fill', 'Türkiye’ye iki yıl ___ geldim. (ago)', 'önce', 'word', 'Two years ago: iki yıl önce.', 'قبل سنتين: ‏iki yıl önce.'],
    ['order', 'İşten sonra spor salonuna gidiyorum.', 'After work I go to the gym.', 'بعد العمل أذهب إلى النادي الرياضي.'],
    ['fix', 'Film bittik sonra eve gittik.', 'Film bittikten sonra eve gittik.', 'The form is -DIktAn sonra.', 'الصيغة هي ‎-DIktAn sonra.'],
    ['tr', 'before the lesson', 'قبل الدرس', 'dersten önce']
  ]
},
{
  id: 'a1-beri', lesson: 'a1-5c', title: '-DAn beri · -DIr', en: 'Since and for', ar: 'منذ (بداية) ومنذ (مدة)',
  text: [
    ['Use -DAn beri with the starting point: 2020’den beri, pazartesiden beri, sabahtan beri.', 'نستخدم ‎-DAn beri‎ مع نقطة البداية: ‏2020’den beri, pazartesiden beri, sabahtan beri.'],
    ['Use -DIr, or -DAn beri, with the length of time: üç aydır, üç aydan beri.', 'ومع المدة نستخدم ‎-DIr‎ أو ‎-DAn beri: ‏üç aydır, üç aydan beri.'],
    ['The action still continues, so the main verb is usually in -Iyor.', 'الفعل ما زال مستمرًا، لذلك يكون الفعل الرئيسي غالبًا بـ ‎-Iyor.']
  ],
  tables: [{ head: ['Question', 'Starting point', 'Length'], rows: [['Ne zamandan beri?', 'ocaktan beri', '–'], ['Ne zamandır?', '–', 'beş aydır'], ['Kaç yıldır?', '–', 'iki yıldır']] }],
  ex: [['İki yıldır Ankara’da yaşıyorum.', 'I have lived in Ankara for two years.', 'أعيش في أنقرة منذ سنتين.'], ['Sabahtan beri hiçbir şey yemedim.', 'I have not eaten anything since the morning.', 'لم آكل شيئًا منذ الصباح.'], ['Ne zamandır Türkçe öğreniyorsun?', 'How long have you been learning Turkish?', 'منذ متى تتعلم التركية؟']],
  notes: [['-DIr follows harmony: gündür, haftadır, aydır, yıldır, saattir.', 'تتبع ‎-DIr‎ توافق الحركات: ‏gündür, haftadır, aydır, yıldır, saattir.']],
  mistakes: [['pazartesidir', 'pazartesiden beri', 'A starting point cannot take -DIr.', 'نقطة البداية لا تأخذ ‎-DIr.'], ['üç yıl beri', 'üç yıldan beri', 'Beri needs -DAn.', '‏beri تحتاج ‎-DAn.']],
  items: [
    ['mc', 'Üç gün___ hastayım.', ['dür', 'dir', 'den'], 0, 'Length of time, vowel ü.', 'مدة، والحركة ü.'],
    ['mc', '2019’___ beri burada çalışıyorum.', ['da', 'dan', 'dır'], 1, 'Starting point: -DAn beri. (on dokuz → dan)', 'نقطة بداية: ‎-DAn beri.'],
    ['mc', 'Cuma___ beri yağmur yağıyor.', ['dır', 'ya', 'dan'], 2, 'Friday is a starting point.', 'الجمعة نقطة بداية.'],
    ['fill', 'İki saat___ seni bekliyorum.', 'tir', 'suffix', 'Saat takes -tir.', '‏saat تأخذ ‎-tir.'],
    ['fill', 'Sabahtan ___ evdeyiz.', 'beri', 'word', '-DAn beri: since.', '‎-DAn beri‎: منذ.'],
    ['order', 'Beş aydır Türkçe öğreniyorum.', 'I have been learning Turkish for five months.', 'أتعلم التركية منذ خمسة أشهر.'],
    ['tr', 'I have lived here for two years.', 'أعيش هنا منذ سنتين.', 'İki yıldır burada yaşıyorum.|İki yıldan beri burada yaşıyorum.|İki senedir burada yaşıyorum.'],
    ['fix', 'Salıdır hastayım.', 'Salıdan beri hastayım.', 'Tuesday is a starting point.', 'الثلاثاء نقطة بداية.']
  ]
}],
lessons: [
{
  id: 'a1-5a', pages: '88–91', min: 45,
  goals: [['Tell the time', 'قراءة الساعة'], ['Make an appointment', 'تحديد موعد'], ['Read a timetable', 'قراءة جدول مواعيد']],
  reading: {
    title: 'Yoğun bir gün', en: 'A busy day', ar: 'يوم مزدحم',
    p: [
      ['Kerem’in ajandası bugün çok dolu. Saat sekizde kalkıyor ama kahve içmeye vakti yok: sekiz buçukta otobüse biniyor.', 'Kerem’s diary is very full today. He gets up at eight, but he has no time for coffee: he gets on the bus at half past eight.', 'مفكرة كرم ممتلئة جدًا اليوم. يستيقظ في الثامنة لكن لا وقت لديه للقهوة: يركب الحافلة في الثامنة والنصف.'],
      ['Dokuzu çeyrek geçe dersi başlıyor. Ders on bire kadar sürüyor. On ikiye çeyrek kala dişçide randevusu var. Dişçiyi hiç sevmiyor!', 'His lesson starts at a quarter past nine. It lasts until eleven. At a quarter to twelve he has an appointment at the dentist’s. He does not like the dentist at all!', 'يبدأ درسه في التاسعة والربع ويستمر حتى الحادية عشرة. لديه موعد عند طبيب الأسنان في الثانية عشرة إلا ربعًا. لا يحب طبيب الأسنان أبدًا!'],
      ['Öğleden sonra ikiden dörde kadar kütüphanede ders çalışıyor. Dördü yirmi geçe Lina’yla buluşuyor. Çay içiyorlar, tiyatro kulübünü konuşuyorlar.', 'In the afternoon he studies in the library from two to four. At twenty past four he meets Lina. They drink tea and talk about the theatre club.', 'بعد الظهر يدرس في المكتبة من الثانية حتى الرابعة. يلتقي لينا في الرابعة والثلث، ويشربان الشاي ويتحدثان عن نادي المسرح.'],
      ['Akşam altıda kulüpte toplantı var. Toplantı saat yediye beş kala bitiyor. Kerem koşuyor: maç yedide başlıyor!', 'There is a meeting at the club at six in the evening. It ends at five to seven. Kerem runs: the match starts at seven!', 'لديه اجتماع في النادي في السادسة مساءً ينتهي في السابعة إلا خمس دقائق. يركض كرم: المباراة تبدأ في السابعة!'],
      ['Eve saat onda dönüyor. Telefonuna bakıyor: “Yarın sabah yedide sınavın var.” Eyvah!', 'He returns home at ten. He looks at his phone: “You have an exam at seven tomorrow morning.” Oh no!', 'يعود إلى البيت في العاشرة. ينظر إلى هاتفه: «لديك امتحان في السابعة صباح الغد». يا إلهي!']
    ],
    notes: [['sürüyor', 'It lasts. From sürmek.', 'يستمر، من الفعل sürmek.'], ['Eyvah!', 'Oh no! Said at bad news.', 'يا ويلي! تُقال عند خبر سيئ.']],
    q: [['mc', 'Ders saat kaçta başlıyor?', ['09.15', '09.45', '08.45'], 0, '“Dokuzu çeyrek geçe.”', '«Dokuzu çeyrek geçe.»'], ['mc', 'Dişçi randevusu saat kaçta?', ['12.15', '11.45', '12.45'], 1, '“On ikiye çeyrek kala.”', '«On ikiye çeyrek kala.»'], ['mc', 'Kerem kütüphanede kaç saat kalıyor?', ['Bir', 'İki', 'Dört'], 1, 'From two to four.', 'من الثانية إلى الرابعة.'], ['mc', 'Toplantı saat kaçta bitiyor?', ['18.55', '19.05', '18.05'], 0, '“Yediye beş kala.”', '«Yediye beş kala.»'], ['tf', 'Yarın Kerem’in sınavı var.', true, 'His phone reminds him.', 'هاتفه يذكّره.']]
  },
  listening: {
    title: 'Randevu almak', en: 'Making an appointment', ar: 'حجز موعد',
    prep: ['randevu', 'dişçi', 'çeyrek'],
    lines: [['Kadın', 'Günaydın, Gülüş Diş Kliniği.', 'Good morning, Gülüş Dental Clinic.', 'صباح الخير، عيادة غولوش للأسنان.'], ['Erkek', 'Günaydın. Randevu almak istiyorum. Dişim ağrıyor.', 'Good morning. I want to make an appointment. My tooth hurts.', 'صباح الخير. أريد حجز موعد. سني يؤلمني.'], ['Kadın', 'Yarın saat ona çeyrek kala uygun mu?', 'Is a quarter to ten tomorrow OK?', 'هل العاشرة إلا ربعًا غدًا مناسبة؟'], ['Erkek', 'Üzgünüm, sabah on ikiye kadar dersim var.', 'I am sorry, I have class until twelve.', 'أنا آسف، لدي درس حتى الثانية عشرة.'], ['Kadın', 'O zaman üç buçuk?', 'Then half past three?', 'إذن الثالثة والنصف؟'], ['Erkek', 'Üç buçuk çok iyi. Teşekkür ederim.', 'Half past three is very good. Thank you.', 'الثالثة والنصف ممتازة. شكرًا.']],
    q: [['mc', 'Randevu saat kaçta?', ['09.45', '12.00', '15.30'], 2, 'They agree on “üç buçuk”.', 'اتفقا على «üç buçuk».'], ['mc', 'Sabah neden uygun değil?', ['Dersi var', 'İşte', 'Hasta'], 0, '“On ikiye kadar dersim var.”', '«On ikiye kadar dersim var.»'], ['mc', 'Erkeğin nesi ağrıyor?', ['Başı', 'Dişi', 'Kolu'], 1, '“Dişim ağrıyor.”', '«Dişim ağrıyor.»']]
  },
  speaking: {
    scene: ['You and a friend are busy this week. Find a time to meet.', 'أنت وصديقك مشغولان هذا الأسبوع. ابحثا عن وقت للقاء.'],
    dialog: [['Lina', 'Salı günü boş musun?'], ['Sen', 'Salı … -DAn … -(y)A kadar dersim var.', 'Say when you are busy.', 'قل متى تكون مشغولًا.'], ['Lina', 'Çarşamba öğleden sonra nasıl?'], ['Sen', 'Çarşamba uygun. Saat kaçta?', 'Accept and ask the time.', 'اقبل واسأل عن الوقت.'], ['Lina', 'Dört buçukta?'], ['Sen', 'Beşe çeyrek kala nasıl?', 'Suggest a slightly later time.', 'اقترح وقتًا بعده بقليل.'], ['Lina', 'Tamam! Nerede buluşuyoruz?'], ['Sen', '… buluşuyoruz. Görüşürüz!', 'Name a place.', 'اذكر مكانًا.']],
    phrases: [['Geç kalma!', 'Don’t be late!', 'لا تتأخر!'], ['Yoldayım.', 'I’m on my way.', 'أنا في الطريق.'], ['Vaktin var mı?', 'Do you have time?', 'هل لديك وقت؟']],
    prompts: [['Say the time now, then every quarter of an hour for two hours.', 'قل الوقت الآن ثم كل ربع ساعة لمدة ساعتين.'], ['Tell your schedule for tomorrow.', 'احكِ برنامجك ليوم غد.']]
  },
  writing: {
    task: ['Write your plan for tomorrow with at least five clock times in words.', 'اكتب خطتك للغد مع خمسة أوقات على الأقل مكتوبة بالكلمات.'], words: '45–70',
    model: 'Yarın çok işim var. Yedi buçukta kalkıyorum. Dokuzdan on ikiye kadar kurstayım. Yarımda arkadaşımla yemek yiyoruz. İkiyi çeyrek geçe bankada randevum var. Beşe yirmi kala eve dönüyorum. Akşam sekizde annemi arıyorum.',
    phrases: [['-DAn -(y)A kadar', 'from … until …', 'من … إلى …'], ['Randevum var.', 'I have an appointment.', 'لدي موعد.']],
    check: [['Geçe follows -(y)I and kala follows -(y)A.', '‏geçe بعد ‎-(y)I‎ و kala بعد ‎-(y)A.'], ['“At” a time has -DA.', '«في الساعة» فيها ‎-DA.'], ['I used “from … until” once.', 'استخدمت «من … إلى» مرة.']]
  }
},
{
  id: 'a1-5b', pages: '92–95', min: 45,
  goals: [['Say what you did', 'قول ما فعلته'], ['Talk about holidays in Türkiye and at home', 'الحديث عن الأعياد في تركيا وبلدك'], ['Ask about the past', 'السؤال عن الماضي']],
  reading: {
    title: 'Yusuf’un ilk bayramı', en: 'Yusuf’s first holiday in Türkiye', ar: 'عيد يوسف الأول في تركيا',
    p: [
      ['Geçen hafta bayramdı. Selin beni ailesinin evine davet etti. Bursa’ya otobüsle gittik, yol üç saat sürdü.', 'Last week was the holiday. Selin invited me to her family’s home. We went to Bursa by bus, and the journey took three hours.', 'كان العيد الأسبوع الماضي. دعتني سيلين إلى بيت عائلتها. ذهبنا إلى بورصة بالحافلة واستغرق الطريق ثلاث ساعات.'],
      ['Bayram sabahı herkes erken kalktı. Selin’in babası bana “Hoş geldin oğlum!” dedi ve beni öptü. Ben biraz heyecanlandım.', 'On the morning of the holiday everyone got up early. Selin’s father said “Welcome, my son!” and kissed me. I got a bit nervous.', 'استيقظ الجميع مبكرًا صباح العيد. قال لي والد سيلين «أهلًا بك يا بني!» وقبّلني. شعرت ببعض التوتر.'],
      ['Kahvaltıdan sonra çocuklar büyüklerin elini öptü. Dede onlara harçlık verdi. Bana da verdi! “Ben çocuk değilim” dedim ama kimse dinlemedi.', 'After breakfast the children kissed the hands of the older people. The grandfather gave them pocket money. He gave me some too! I said “I am not a child”, but nobody listened.', 'بعد الفطور قبّل الأطفال أيدي الكبار، وأعطاهم الجد العيدية. وأعطاني أنا أيضًا! قلت «أنا لست طفلًا» لكن لم يستمع أحد.'],
      ['Sonra komşuları ziyaret ettik. Her evde kahve içtik ve baklava yedik. Beş ev, beş tabak baklava! Akşam hiç yemek yemedim.', 'Then we visited the neighbours. In every house we drank coffee and ate baklava. Five houses, five plates of baklava! I ate no dinner at all.', 'ثم زرنا الجيران. شربنا القهوة وأكلنا البقلاوة في كل بيت. خمسة بيوت وخمسة أطباق بقلاوة! لم أتعشَّ أبدًا.'],
      ['Akşam annemi aradım ve ona her şeyi anlattım. O da güldü: “Bizde de aynı!”', 'In the evening I called my mother and told her everything. She laughed too: “It is the same with us!”', 'اتصلت بأمي مساءً وحكيت لها كل شيء. ضحكت وقالت: «عندنا الأمر نفسه!»']
    ],
    notes: [['Bayramınız kutlu olsun!', 'Happy holiday! Also: İyi bayramlar!', 'عيد مبارك! ويقال أيضًا ‏İyi bayramlar!'], ['bayramdı', 'It was a holiday: noun + past.', 'كان عيدًا: اسم + ماضٍ.']],
    q: [['mc', 'Yusuf bayramda nereye gitti?', ['Bursa’ya', 'Ankara’ya', 'Amman’a'], 0, '“Bursa’ya otobüsle gittik.”', '«Bursa’ya otobüsle gittik.»'], ['mc', 'Kim harçlık verdi?', ['Selin’in babası', 'Dede', 'Komşular'], 1, '“Dede onlara harçlık verdi.”', '«Dede onlara harçlık verdi.»'], ['mc', 'Yusuf akşam neden yemek yemedi?', ['Hastaydı', 'Çok baklava yedi', 'Yemek yoktu'], 1, 'He had five plates of baklava.', 'أكل خمسة أطباق بقلاوة.'], ['tf', 'Yol beş saat sürdü.', false, 'It took three hours.', 'استغرق ثلاث ساعات.'], ['tf', 'Yusuf annesini aradı.', true, 'Last paragraph.', 'الفقرة الأخيرة.']]
  },
  listening: {
    title: 'Kötü bir tatil', en: 'A bad holiday', ar: 'عطلة سيئة',
    prep: ['bozulmak', 'beğenmek', 'pişman olmak'],
    lines: [['Kadın', 'Emre, tatilin nasıl geçti?', 'Emre, how was your holiday?', 'أمره، كيف مرّت عطلتك؟'], ['Erkek', 'Hiç sorma! Önce uçağı kaçırdık.', 'Don’t ask! First we missed the plane.', 'لا تسألي! أولًا فاتتنا الطائرة.'], ['Kadın', 'Olamaz! Sonra ne yaptınız?', 'No way! What did you do then?', 'مستحيل! ماذا فعلتم بعد ذلك؟'], ['Erkek', 'Arabayla gittik ama araba yolda bozuldu. Dört saat bekledik.', 'We went by car, but it broke down on the road. We waited four hours.', 'ذهبنا بالسيارة لكنها تعطلت في الطريق. انتظرنا أربع ساعات.'], ['Kadın', 'Peki otel güzel miydi?', 'And was the hotel nice?', 'وهل كان الفندق جميلًا؟'], ['Erkek', 'Oteli hiç beğenmedik. Üç gün yağmur yağdı. Ama deniz ürünleri harikaydı!', 'We did not like the hotel at all. It rained for three days. But the seafood was great!', 'لم يعجبنا الفندق إطلاقًا. أمطرت ثلاثة أيام. لكن المأكولات البحرية كانت رائعة!']],
    q: [['mc', 'Önce ne oldu?', ['Araba bozuldu', 'Uçağı kaçırdılar', 'Yağmur yağdı'], 1, '“Önce uçağı kaçırdık.”', '«Önce uçağı kaçırdık.»'], ['mc', 'Yolda kaç saat beklediler?', ['Üç', 'Dört', 'Beş'], 1, '“Dört saat bekledik.”', '«Dört saat bekledik.»'], ['mc', 'Ne güzeldi?', ['Otel', 'Hava', 'Yemek'], 2, 'The seafood was great.', 'كانت المأكولات البحرية رائعة.'], ['tf', 'Oteli beğendiler.', false, 'Not at all.', 'إطلاقًا.']]
  },
  speaking: {
    scene: ['It is Monday morning. A colleague asks about your weekend.', 'صباح الاثنين يسألك زميلك عن عطلة نهاية الأسبوع.'],
    dialog: [['Selin', 'Günaydın! Hafta sonu ne yaptın?'], ['Sen', 'Cumartesi … -DIm.', 'Say one thing you did.', 'قل شيئًا فعلته.'], ['Selin', 'Ne güzel! Kiminle gittin?'], ['Sen', '… ile gittim. / Yalnız gittim.', 'Say with whom.', 'قل مع من.'], ['Selin', 'Eğlendin mi?'], ['Sen', 'Evet, çok eğlendim! / Hayır, …', 'Answer with a reason.', 'أجب مع السبب.'], ['Selin', 'Pazar günü ne yaptın?'], ['Sen', 'Hiçbir şey yapmadım, dinlendim.', 'Say you rested.', 'قل إنك استرحت.']],
    phrases: [['İyi bayramlar!', 'Happy holiday!', 'عيد سعيد!'], ['Nice mutlu yıllara!', 'Many happy returns!', 'كل عام وأنت بخير!'], ['Hiç sorma!', 'Don’t ask!', 'لا تسأل!']],
    prompts: [['Tell the story of your last holiday in eight sentences.', 'احكِ عن آخر عطلة لك في ثماني جمل.'], ['Explain a holiday in your country.', 'اشرح عيدًا في بلدك.']]
  },
  writing: {
    task: ['Write about a holiday or celebration last year. What did you do, eat and wear? Who was there?', 'اكتب عن عيد أو احتفال في العام الماضي: ماذا فعلت وأكلت ولبست؟ ومن كان هناك؟'], words: '50–80',
    model: 'Geçen yıl bayramı ailemle kutladım. Sabah erken kalktık ve yeni kıyafetler giydik. Büyükannemi ziyaret ettik. O bize şeker ve harçlık verdi. Öğlen bütün aile beraber yemek yedik. Kuzenlerimle bahçede oynadık. Çok eğlendim. Bu yıl ailemden uzaktayım ve onları özledim.',
    phrases: [['Geçen yıl …', 'Last year …', 'العام الماضي …'], ['Çok eğlendik.', 'We had a lot of fun.', 'استمتعنا كثيرًا.']],
    check: [['Finished actions have -DI.', 'الأفعال المنتهية فيها ‎-DI.'], ['I used -tI after hard consonants.', 'استخدمت ‎-tI‎ بعد الحروف المهموسة.'], ['I used one negative past verb.', 'استخدمت فعلًا ماضيًا منفيًا.'], ['The order of events is clear.', 'ترتيب الأحداث واضح.']]
  }
},
{
  id: 'a1-5c', pages: '96–99', min: 45,
  goals: [['Say what happens before and after', 'قول ما يحدث قبل وبعد'], ['Say how long something has lasted', 'قول منذ متى يستمر شيء'], ['Congratulate people on special days', 'تهنئة الناس في المناسبات']],
  reading: {
    title: 'Hasan Amca’nın sürprizi', en: 'Uncle Hasan’s surprise', ar: 'مفاجأة العم حسن',
    p: [
      ['Hasan Amca ve Nermin Teyze kırk yıldır evliler. Bugün onların evlilik yıl dönümü.', 'Uncle Hasan and Aunt Nermin have been married for forty years. Today is their wedding anniversary.', 'العم حسن والخالة نرمين متزوجان منذ أربعين سنة. اليوم ذكرى زواجهما.'],
      ['Hasan Amca sabahtan beri çok heyecanlı. Kahvaltıdan sonra hemen dışarı çıktı. Çıkmadan önce karısına “Ekmek almaya gidiyorum” dedi.', 'Uncle Hasan has been very excited since the morning. After breakfast he went out at once. Before he left, he told his wife: “I am going to buy bread.”', 'العم حسن متحمس جدًا منذ الصباح. خرج فورًا بعد الفطور، وقبل أن يخرج قال لزوجته: «أنا ذاهب لشراء الخبز».'],
      ['Önce bir buket gül aldı. Gülleri aldıktan sonra fotoğrafçıya gitti. Fotoğrafçı eski düğün fotoğrafını büyüttü.', 'First he bought a bouquet of roses. After buying the roses he went to the photographer. The photographer enlarged their old wedding photo.', 'اشترى أولًا باقة ورد. وبعد شراء الورد ذهب إلى المصوّر، فكبّر صورة زفافهما القديمة.'],
      ['Eve dönmeden önce kızını aradı: “Pasta hazır mı?” Kızı bir haftadır bu günü planlıyor.', 'Before returning home he called his daughter: “Is the cake ready?” His daughter has been planning this day for a week.', 'قبل أن يعود إلى البيت اتصل بابنته: «هل الكعكة جاهزة؟» ابنته تخطط لهذا اليوم منذ أسبوع.'],
      ['Nermin Teyze kapıyı açtı. Gülleri ve fotoğrafı gördükten sonra ağladı. Sonra güldü ve sordu: “Peki ekmek nerede?”', 'Aunt Nermin opened the door. After seeing the roses and the photo she cried. Then she laughed and asked: “And where is the bread?”', 'فتحت الخالة نرمين الباب. بكت بعد أن رأت الورد والصورة، ثم ضحكت وسألت: «وأين الخبز؟»']
    ],
    notes: [['almaya gidiyorum', 'I am going to buy: verb + -mAyA gitmek.', 'أنا ذاهب لأشتري: فعل + ‎-mAyA gitmek.'], ['Mutlu yıllar!', 'Happy anniversary / birthday / New Year!', 'تُقال في ذكرى الزواج وعيد الميلاد ورأس السنة.']],
    q: [['mc', 'Onlar kaç yıldır evli?', ['14', '40', '4'], 1, 'Kırk is 40.', '‏kırk تعني 40.'], ['mc', 'Hasan Amca önce ne aldı?', ['Ekmek', 'Pasta', 'Gül'], 2, '“Önce bir buket gül aldı.”', '«Önce bir buket gül aldı.»'], ['mc', 'Eve dönmeden önce kimi aradı?', ['Kızını', 'Karısını', 'Fotoğrafçıyı'], 0, '“Kızını aradı.”', '«Kızını aradı.»'], ['tf', 'Hasan Amca ekmek aldı.', false, 'He forgot the bread.', 'نسي الخبز.'], ['tf', 'Nermin Teyze mutlu oldu.', true, 'She cried, then laughed.', 'بكت ثم ضحكت.']]
  },
  listening: {
    title: 'Doğum günü partisi', en: 'The birthday party', ar: 'حفلة عيد الميلاد',
    prep: ['sürpriz', 'hediye', 'üflemek'],
    lines: [['Kadın', 'Mei’nin doğum günü yarın! Hediye aldın mı?', 'Mei’s birthday is tomorrow! Did you buy a present?', 'عيد ميلاد مي غدًا! هل اشتريت هدية؟'], ['Erkek', 'Evet, iki haftadır düşünüyorum. Bir kulaklık aldım.', 'Yes, I have been thinking for two weeks. I bought headphones.', 'نعم، أفكر منذ أسبوعين. اشتريت سماعات.'], ['Kadın', 'Çok güzel! Parti işten sonra, saat yedide.', 'Very nice! The party is after work, at seven.', 'جميل جدًا! الحفلة بعد العمل في السابعة.'], ['Erkek', 'Mei biliyor mu?', 'Does Mei know?', 'هل مي تعرف؟'], ['Kadın', 'Hayır, sürpriz! O gelmeden önce ışıkları kapatıyoruz.', 'No, it is a surprise! We are turning off the lights before she comes.', 'لا، إنها مفاجأة! نطفئ الأنوار قبل أن تأتي.'], ['Erkek', 'Harika. Pastayı kestikten sonra dans ediyoruz!', 'Great. After cutting the cake we are dancing!', 'رائع. بعد قطع الكعكة نرقص!']],
    q: [['mc', 'Hediye ne?', ['Kitap', 'Kulaklık', 'Çiçek'], 1, '“Bir kulaklık aldım.”', '«Bir kulaklık aldım.»'], ['mc', 'Parti ne zaman?', ['İşten önce', 'Öğlen', 'İşten sonra'], 2, '“İşten sonra, saat yedide.”', '«İşten sonra, saat yedide.»'], ['tf', 'Mei partiyi biliyor.', false, 'It is a surprise.', 'إنها مفاجأة.'], ['mc', 'Dans ne zaman?', ['Pastadan önce', 'Pastadan sonra', 'Mei gelmeden önce'], 1, 'After cutting the cake.', 'بعد قطع الكعكة.']]
  },
  speaking: {
    scene: ['You meet someone at a wedding. Talk about how long you have known the couple.', 'تلتقي شخصًا في عرس وتتحدثان عن معرفتكما بالعروسين.'],
    dialog: [['Misafir', 'Merhaba! Gelini mi tanıyorsunuz, damadı mı?'], ['Sen', '… tanıyorum. O benim … .', 'Say whom you know.', 'قل من تعرف.'], ['Misafir', 'Ne zamandır arkadaşsınız?'], ['Sen', '… yıldır arkadaşız.', 'Say for how long.', 'قل منذ متى.'], ['Misafir', 'Ne zamandır Türkiye’desiniz?'], ['Sen', '… -DAn beri / … -DIr Türkiye’deyim.', 'Say since when.', 'قل منذ متى أنت في تركيا.'], ['Misafir', 'Düğünden sonra ne yapıyorsunuz?'], ['Sen', 'Düğünden sonra … .', 'Say your plan.', 'اذكر خطتك.']],
    phrases: [['Allah mesut etsin.', 'May you be happy (to a couple).', 'ألف مبروك، بالسعادة (للعروسين).'], ['Bir ömür boyu mutluluklar!', 'A lifetime of happiness!', 'سعادة مدى العمر!'], ['Doğum günün kutlu olsun!', 'Happy birthday!', 'عيد ميلاد سعيد!']],
    prompts: [['Describe your morning using önce and sonra five times.', 'صف صباحك مستخدمًا önce و sonra خمس مرات.'], ['Say five things you have been doing for a long time.', 'اذكر خمسة أشياء تفعلها منذ مدة طويلة.']]
  },
  writing: {
    task: ['Write about your last birthday, or a friend’s. Use önce, sonra and one -DAn beri or -DIr.', 'اكتب عن عيد ميلادك الأخير أو عيد ميلاد صديق. استخدم önce و sonra ومرة ‎-DAn beri‎ أو ‎-DIr.'], words: '55–85',
    model: 'Geçen cuma arkadaşım Emre’nin doğum günüydü. Onu üç yıldır tanıyorum. Partiden önce pasta yaptık ve evi süsledik. Emre işten sonra geldi ve çok şaşırdı. Mumları üflemeden önce bir dilek tuttu. Pastayı yedikten sonra şarkı söyledik. Gece on ikiye kadar eğlendik.',
    phrases: [['Dilek tuttu.', 'He made a wish.', 'تمنّى أمنية.'], ['Çok şaşırdı.', 'He was very surprised.', 'تفاجأ كثيرًا.']],
    check: [['I used -DAn önce/sonra with nouns.', 'استخدمت ‎-DAn önce/sonra‎ مع الأسماء.'], ['I used -mAdAn önce or -DIktAn sonra with a verb.', 'استخدمت ‎-mAdAn önce‎ أو ‎-DIktAn sonra‎ مع فعل.'], ['I used “since” or “for” once.', 'استخدمت «منذ» مرة.']]
  }
}]
});
