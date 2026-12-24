/* C1 · 8B · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('c1-8b', {
tag: 'c1-istiril', min: 95, sittings: 3,
can: [['Take a long verb apart: gör-üş-tür-ül-dü', 'أن تفكك فعلًا طويلًا: ‏gör-üş-tür-ül-dü'], ['Use the verbs of the news', 'أن تستخدم أفعال الأخبار'], ['Write an incident report', 'أن تكتب محضر حادث'], ['Mediate between two people', 'أن تتوسط بين شخصين']],
warm: [
  ['c1-tirildi', ['fill', 'Kapıda beklet___dik.', 'il', 'passive', 'beklet-il-di-k.', 'beklet-il-di-k.', { stem: 'beklet' }]],
  ['b1-istes', ['mc', 'İki arkadaş uzun uzun ___.', ['bakıştı', 'baktırdı', 'bakıldı'], 0, 'They looked at each other.', 'نظر كل منهما إلى الآخر.', { no: { 'baktırdı': ['That is “made somebody look”.', 'هذه «جعل أحدًا ينظر».'], 'bakıldı': ['That is “was looked at”.', 'هذه «نُظر إليه».'] } }]],
  ['c1-tirildi', ['tr', 'Somebody had the house cleaned.', 'كُلّف من نظّف البيت.', 'Ev temizletildi.']]
],
intro: {
  title: 'Küsler barıştırıldı', en: 'The two were reconciled', ar: 'صُولح المتخاصمان',
  scene: ['Karim and Tomás haven’t spoken for a week because of a borrowed jumper. Defne has a plan.', 'لم يتكلم كريم وتوماس منذ أسبوع بسبب كنزة مستعارة. ولدى دفنه خطة.'],
  lines: [
    ['Defne', 'Karar verildi: Bugün barıştırılacaksınız.', 'It’s been decided: today you’re going to be reconciled.', 'تقرر الأمر: اليوم ستُصالَحان.'],
    ['Karim', 'Kim karar verdi?', 'Who decided?', 'مَن قرر؟'],
    ['Defne', 'Buzdolabı. Bir haftadır yemekler ikiye bölüştürülüyor, yer kalmadı.', 'The fridge. For a week the food has been divided in two, and there’s no room left.', 'الثلاجة. منذ أسبوع يُقسم الطعام نصفين ولم يبقَ مكان.'],
    ['Tomás', 'Kazağımı yıkadı, küçücük oldu!', 'He washed my jumper and it’s become tiny!', 'غسل كنزتي فصارت صغيرة جدًا!'],
    ['Karim', 'Özür dilerim. Yenisini aldım, ama utandığım için veremedim.', 'I’m sorry. I’ve bought a new one, but I was too ashamed to give it to you.', 'آسف. اشتريت واحدة جديدة لكنني خجلت أن أعطيك إياها.'],
    ['Defne', 'Rapor: Taraflar görüştürülmüş, çorba paylaştırılmıştır.', 'Report: the parties have been brought together and the soup has been shared out.', 'المحضر: جُمع بين الطرفين ووُزّع الحساء.']
  ],
  notice: [
    ['mc', '“Barıştırılacaksınız.” Who does it?', [['somebody else brings them together', 'شخص آخر يصالحهما'], ['they do it alone', 'يتصالحان وحدهما'], ['nobody', 'لا أحد']], 0, 'barış-tır-ıl: made to make peace.', '‏barış-tır-ıl: يُجعلان يتصالحان.', { plain: true, pr: '\u200e“Barıştırılacaksınız.”\u200e مَن يفعل ذلك؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Karim kazağı neden vermemiş?', ['Utanmış', 'Kaybetmiş', 'Satmış'], 0, '“Utandığım için veremedim.”', '«Utandığım için …» لأنه خجل.']
  ]
},
rules: [
  { h: ['Four pieces: gör-üş-tür-ül-dü', 'أربع قطع: ‏gör-üş-tür-ül-dü'],
    p: [['-(I)ş: with each other. -DIr: somebody makes them. -Il: we don’t say who. İki taraf görüştürüldü. Read such a verb from left to right, one piece at a time.', '‎-(I)ş: تبادل. ‎-DIr: أحدهم يجعلهم. ‎-Il: لا نقول مَن. ‏İki taraf görüştürüldü.‎ اقرأ هذا الفعل من اليسار إلى اليمين قطعة قطعة.']],
    parts: [[[['tanı', 's', 'know', 'يعرف'], ['ş', 'n', 'each other', 'تبادل'], ['tır', 'n', 'have do', 'يجعل'], ['ıl', 'n', 'passive', 'مجهول'], ['dı', 't', 'past', 'ماضٍ']], 'they were introduced', 'عُرّف بينهم']],
    check: [['mc', 'Komşular muhtar tarafından ___.', ['barıştırıldı', 'barışıldırdı', 'barıştı'], 0, 'barış-tır-ıl-dı: by the headman.', '‏barış-tır-ıl-dı: بواسطة المختار.', { skill: 'form', no: { 'barışıldırdı': ['Order: ş, tır, ıl.', 'الترتيب: ‏ş, tır, ıl.'], 'barıştı': ['Then they did it themselves.', 'عندها فعلوا ذلك بأنفسهم.'] } }]] },
  { h: ['Alone or helped?', 'وحدهم أم بمساعدة؟'],
    p: [['barıştılar: they made peace. barıştırdım: I reconciled them. barıştırıldılar: somebody reconciled them; tarafından can name him.', '‏barıştılar: تصالحوا. ‏barıştırdım: صالحتهم. ‏barıştırıldılar: صالحهم أحد، ويمكن ذكره بـ tarafından.']],
    pair: [['İki kardeş barıştı.', 'The two brothers made peace.', 'تصالح الأخوان.'], ['İki kardeş barıştırıldı.', 'The two brothers were reconciled.', 'صُولح بين الأخوين.']],
    check: [['mc', 'Which one says that nobody helped?', ['Görüştüler.', 'Görüştürüldüler.', 'Onları görüştürdüm.'], 0, 'They met by themselves.', 'التقوا بأنفسهم.', { pr: 'أيها تعني أن لا أحد ساعد؟', skill: 'who', no: { 'Görüştürüldüler.': ['Somebody brought them together.', 'جمعهم أحد.'], 'Onları görüştürdüm.': ['I brought them together.', 'أنا جمعتهم.'] } }]] },
  { h: ['From nouns: kararlaştırıldı', 'من الأسماء: ‏kararlaştırıldı'],
    p: [['-lAş: to become. karar → kararlaştırmak, yer → yerleştirmek, bir → birleştirmek, sakin → sakinleştirmek, karşı → karşılaştırmak. All of them are everyday words.', '‎-lAş: يصير. ‏karar ← kararlaştırmak، ‏yer ← yerleştirmek، ‏bir ← birleştirmek، ‏sakin ← sakinleştirmek، ‏karşı ← karşılaştırmak. وكلها كلمات يومية.']],
    check: [['mc', 'İki küçük okul gelecek yıl ___.', ['birleştirilecek', 'birleşilecek mi', 'birlediler'], 0, 'bir-leş-tir-il-ecek: will be merged.', '‏bir-leş-tir-il-ecek: ستُدمجان.', { skill: 'news', no: { 'birleşilecek mi': ['Somebody merges them: -tir- is missing.', 'أحدهم يدمجهما: تنقص ‎-tir-.'], 'birlediler': ['There is no such verb here.', 'لا يوجد فعل كهذا هنا.'] } }]] },
  { h: ['The voice of the news', 'صوت الأخبار'],
    p: [['A decision without a face: Duruşmanın ertelenmesi kararlaştırıldı. The thing decided takes -mAsI. Olay araştırılıyor. Yaralılar hastaneye yerleştirildi.', 'قرار بلا وجه: ‏Duruşmanın ertelenmesi kararlaştırıldı.‎ والأمر المقرر يأخذ ‎-mAsI. ‏Olay araştırılıyor.‎ ‏Yaralılar hastaneye yerleştirildi.']],
    check: [['mc', 'Köprünün ___ kararlaştırıldı.', ['onarılması', 'onarıldığı', 'onarmak'], 0, 'It was decided to repair it.', 'تقرر إصلاحه.', { skill: 'news', no: { 'onarıldığı': ['A decision wants -mAsI.', 'القرار يطلب ‎-mAsI.'], 'onarmak': ['The bridge’s: köprünün onarılması.', 'الخاص بالجسر: ‏köprünün onarılması.'] } }]] },
  { h: ['An incident report', 'محضر حادث'],
    p: [['Date, time, place → who called → what was seen → what was done → who signed. Passive, -mIştIr, no feelings, no “I think”.', 'التاريخ والوقت والمكان ← مَن اتصل ← ماذا شوهد ← ماذا فُعل ← مَن وقّع. مبني للمجهول و ‎-mIştIr دون مشاعر ولا «أظن».']],
    check: [['mc', 'Which sentence belongs in a report?', ['Kapının kırılmış olduğu görülmüştür.', 'Zavallı kapı paramparçaydı!', 'Bence hırsız yaptı.'], 0, 'Seen, passive, neutral.', 'مشاهدة ومجهولة ومحايدة.', { pr: 'أي جملة تناسب المحضر؟', skill: 'news', no: { 'Zavallı kapı paramparçaydı!': ['Feelings don’t belong here.', 'لا مكان للمشاعر هنا.'], 'Bence hırsız yaptı.': ['A guess is no finding.', 'التخمين ليس نتيجة.'] } }]] }
],
graded: [
  { h: ['1. Brought together', '1. جُمع بينهم'], ex: [['Taraflar görüştürüldü.', 'The parties were brought together.', 'جُمع بين الطرفين.'], ['Küsler barıştırıldı.', 'Those who had fallen out were reconciled.', 'صُولح بين المتخاصمين.']] },
  { h: ['2. Decided, compared, placed', '2. تقرر، قورن، وُضع'], ex: [['Toplantının cumaya alınması kararlaştırıldı.', 'It was decided to move the meeting to Friday.', 'تقرر نقل الاجتماع إلى الجمعة.'], ['İki imza karşılaştırıldı.', 'The two signatures were compared.', 'قورن التوقيعان.'], ['Öğrenciler yurda yerleştirildi.', 'The students were given places in the hall of residence.', 'أُسكن الطلاب في السكن.']] },
  { h: ['3. In a report', '3. في محضر'], ex: [['Olay yerine 22.55’te ulaşılmıştır.', 'The scene was reached at 22:55.', 'وُصل إلى مكان الحادث في 22:55.'], ['Şikâyetçi yoktur.', 'There is no complainant.', 'لا يوجد مشتكٍ.']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Siz nasıl tanıştınız?', 'How did you two meet?', 'كيف تعارفتما؟'], ['— Biz tanışmadık, tanıştırıldık.', 'We didn’t meet, we were introduced.', 'لم نتعارف، بل عُرّف بيننا.'], ['— Kim tanıştırdı?', 'Who introduced you?', 'مَن عرّف بينكما؟'], ['— Asansör. Kırk dakika bozuldu.', 'The lift. It was stuck for forty minutes.', 'المصعد. تعطل أربعين دقيقة.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Tanık ifadeleri karşılaştırıldığında, iki tarafın da aynı anda telefona baktığı anlaşıldı.', 'When the statements were compared it became clear that both sides had been looking at their phones at the same moment.', 'عند مقارنة الإفادات تبيّن أن الطرفين كانا ينظران إلى هاتفيهما في اللحظة نفسها.'], ['Zorla barıştırılan iki insan barışmış sayılmaz; gerçek uzlaşma, güçlü olan susmayı öğrendiğinde başlar.', 'Two people reconciled by force don’t count as reconciled; true agreement begins when the stronger one learns to be silent.', 'اثنان صُولحا بالقوة لا يُعدّان متصالحين؛ فالوفاق الحقيقي يبدأ حين يتعلم الأقوى أن يصمت.']] }
],
coreNote: ['Legal words. Six you will hear on the news, the rest are for reading.', 'كلمات قانونية. ستسمع ستًا منها في الأخبار والباقي للقراءة.'],
core: [
  { h: ['In court', 'في المحكمة'], w: [['tanık', [['tanığım var', 'I have a witness', 'لديّ شاهد']], [['olayın tanığı', 'a witness of the incident', 'شاهد على الحادث']]], ['uyuşmazlık', [['uyuşmazlığı çözmek', 'to settle the dispute', 'حل النزاع']], [['iki komşu arasındaki uyuşmazlık', 'the dispute between two neighbours', 'النزاع بين جارين']]], ['telafi', [['telafi edildi', 'it was made up for', 'عُوّض']], [['zararı telafi etmek', 'to make good the damage', 'تعويض الضرر']]], ['akit', [['akdi', 'its contract', 'عقده']], [['akit imzalamak', 'to sign a contract', 'توقيع عقد']]]] },
  { h: ['Society', 'المجتمع'], w: [['fert', [['fertler', 'individuals', 'أفراد']], [['ailenin her ferdi', 'every member of the family', 'كل فرد من العائلة']]], ['kamu', [['kamu görevlisi', 'a public official', 'موظف عام']], [['kamu yararı', 'the public good', 'المصلحة العامة']]], ['otorite', [['otoritesi', 'his authority', 'سلطته']], [['otorite kurmak', 'to establish authority', 'فرض السلطة']]]] },
  { h: ['How?', 'كيف؟'], w: [['itidal', [['itidalle', 'calmly, with moderation', 'باعتدال']], [['itidalini korumak', 'to keep one’s calm', 'الحفاظ على الهدوء']]], ['sistematik', [['sistematik olarak', 'systematically', 'بشكل منهجي']], [['sistematik çalışmak', 'to work systematically', 'العمل بمنهجية']]], ['asli', [['asli görevi', 'his primary duty', 'واجبه الأساسي']], [['asli neden', 'the primary cause', 'السبب الأساسي']]]] }
],
extra: [['adalet', 'justice', 'عدالة'], ['hâkim', 'judge', 'قاضٍ'], ['duruşma', 'hearing, trial', 'جلسة محكمة'], ['taraf', 'party, side', 'طرف'], ['uzlaşma', 'settlement, compromise', 'تسوية، وفاق'], ['kararlaştırmak', 'to decide on', 'يقرر'], ['karşılaştırmak', 'to compare', 'يقارن'], ['yerleştirmek', 'to place, settle', 'يضع، يُسكن']],
guided: [
  ['match', [['görüştüler', 'they met · التقوا'], ['görüştürdü', 'he brought them together · جمع بينهم'], ['görüştürüldüler', 'they were brought together · جُمع بينهم'], ['kararlaştırıldı', 'it was decided · تقرر'], ['karşılaştırıldı', 'it was compared · قورن']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['fill', 'Yeni çalışan herkesle tanıştır___dı.', 'ıl', 'passive', 'tanıştır-ıl-dı.', 'tanıştır-ıl-dı.', { stem: 'tanıştır', skill: 'form', hint: ['We don’t say who introduced him.', 'لا نقول مَن عرّف به.'] }],
  ['mc', 'Paralar çocuklar arasında eşit olarak ___.', ['paylaştırıldı', 'paylaştı', 'paylaşırdı'], 0, 'Somebody shared it out.', 'وزّعها أحدهم.', { skill: 'form', hint: ['Money does nothing itself.', 'المال لا يفعل شيئًا بنفسه.'], see: ['Taraflar görüştürüldü.', 'The parties were brought together.', 'جُمع بين الطرفين.'], no: { 'paylaştı': ['Then the money shared something.', 'عندها يكون المال هو من تقاسم.'], 'paylaşırdı': ['That is an old habit.', 'هذه عادة قديمة.'] } }],
  ['order', 'Gezinin iki gün uzatılması kararlaştırıldı.', 'It was decided to extend the trip by two days.', 'تقرر تمديد الرحلة يومين.', { hint: ['What was decided comes first, with -mAsI.', 'الأمر المقرر أولًا مع ‎-mAsI.'] }],
  ['fill', 'Ağlayan bebek sakin___tirildi.', 'leş', 'to become', 'sakin-leş-tir-il-di.', 'sakin-leş-tir-il-di.', { stem: 'sakin', skill: 'news', hint: ['calm → become calm', 'هادئ ← يصير هادئًا'] }],
  ['mc', 'Eski tabloyla kopyası ___, fark bulunamadı.', ['karşılaştırıldı', 'karşılaştı', 'karşılandı'], 0, 'The two were compared.', 'قورن بينهما.', { skill: 'news', hint: ['The two were put side by side.', 'وُضعا جنبًا إلى جنب.'], no: { 'karşılaştı': ['That is “met by chance”.', 'هذه «التقى صدفة».'], 'karşılandı': ['That is “was welcomed”.', 'هذه «استُقبل».'] } }],
  ['mc', 'Bir raporda hangisi olur?', ['Tanığın ifadesi alınmıştır.', 'Tanık çok tatlı bir amcaydı.', 'Galiba tanık yalan söylüyor.'], 0, 'Passive, -mIştIr, no opinion.', 'مجهول و ‎-mIştIr دون رأي.', { skill: 'news', hint: ['No feelings, no guesses.', 'لا مشاعر ولا تخمين.'], no: { 'Tanık çok tatlı bir amcaydı.': ['Nice, but not for a report.', 'لطيفة، لكنها ليست للمحضر.'], 'Galiba tanık yalan söylüyor.': ['A guess.', 'هذا تخمين.'] } }],
  ['mc', 'İki arkadaşın küs. İyi bir ilk cümle: …', ['Sana ne oldu, onu anlatır mısın?', 'Hemen barışın!', 'Kim haksız, söyleyin!'], 0, 'First everybody is heard.', 'أولًا يُستمع إلى الجميع.', { skill: 'who', hint: ['Would you make peace on order?', 'هل تتصالح بأمر؟'], no: { 'Hemen barışın!': ['Peace doesn’t come by order.', 'الصلح لا يأتي بأمر.'], 'Kim haksız, söyleyin!': ['Now they’ll quarrel again.', 'الآن سيتشاجران ثانية.'] } }]
],
practice: [
  ['do', 'Somebody did it to them (passive)', 'فعل ذلك بهم أحد', 'İki aile tanıştı.', 'İki aile tanıştırıldı.', 'tanış-tır-ıl-dı.', '‏tanış-tır-ıl-dı.', { skill: 'form' }],
  ['do', 'Say it as news: kararlaştırıldı', 'قلها كخبر', 'Maçı ertelemeye karar verdiler.', 'Maçın ertelenmesi kararlaştırıldı.', 'maçın ertelenmesi.', '‏maçın ertelenmesi.', { skill: 'news' }],
  ['do', 'Build the verb: yer (edilgen, geçmiş)', 'ابنِ الفعل من yer', 'Kitaplar raflara …', 'Kitaplar raflara yerleştirildi.', 'yer-leş-tir-il-di.', '‏yer-leş-tir-il-di.', { skill: 'form' }],
  ['fill', 'Bütün deliller birleştir___ce gerçek ortaya çıktı.', 'ilin', 'passive + when', 'birleştir-il-ince.', '‏birleştir-il-ince.', { stem: 'birleştir', skill: 'form' }],
  ['fill', 'İki takımın aynı otelde kalma___ kararlaştırıldı.', 'sı', '-mAsI', 'kalma-sı.', 'kalma-sı.', { stem: 'kalma', skill: 'news' }],
  ['tr', 'The parties were brought together.', 'جُمع بين الطرفين.', 'Taraflar görüştürüldü.|İki taraf görüştürüldü.', { skill: 'form' }],
  ['tr', 'We didn’t meet, we were introduced. (tanışmak)', 'لم نتعارف، بل عُرّف بيننا.', 'Tanışmadık, tanıştırıldık.|Biz tanışmadık, tanıştırıldık.', { skill: 'who' }],
  ['tr', 'The two signatures were compared.', 'قورن التوقيعان.', 'İki imza karşılaştırıldı.', { skill: 'news' }],
  ['fix', 'Kavga edenler polis tarafından ayrıştı. (the police did it)', 'Kavga edenler polis tarafından ayrıldı.|Kavga edenler polis tarafından ayrıştırıldı.', 'By the police: passive.', 'بواسطة الشرطة: مبني للمجهول.', { skill: 'who' }],
  ['fix', 'Yemek herkese paylaşıldırdı.', 'Yemek herkese paylaştırıldı.', 'paylaş-tır-ıl-dı.', '‏paylaş-tır-ıl-dı.', { skill: 'form' }],
  ['build', 'polis / saat 23.10 / olay yeri / ulaş- (edilgen, -mIştIr)', 'Olay yerine saat 23.10’da ulaşılmıştır.|Saat 23.10’da olay yerine ulaşılmıştır.|Polis saat 23.10’da olay yerine ulaşmıştır.|Polis olay yerine saat 23.10’da ulaşmıştır.', 'The first line of the report.', 'السطر الأول من المحضر.', { skill: 'news' }]
],
dictation: [['Taraflar görüştürüldü.', 'The parties were brought together.', 'جُمع بين الطرفين.'], ['Toplantının cumaya alınması kararlaştırıldı.', 'It was decided to move the meeting to Friday.', 'تقرر نقل الاجتماع إلى الجمعة.'], ['İki imza karşılaştırıldı.', 'The two signatures were compared.', 'قورن التوقيعان.']],
readMore: [
  ['mc', 'What ended the brothers’ quarrel?', [['one sentence about their father', 'جملة واحدة عن أبيهما'], ['the map', 'الخريطة'], ['the lawyers', 'المحامون']], 0, '“Dönünce su bul diye.”', '«Dönünce su bul diye.» كي تجد ماءً عند عودتك.', { plain: true, pr: 'ما الذي أنهى خلاف الأخوين؟', ask: ['The turning point', 'نقطة التحول'] }],
  ['mc', '“İtidal … yaralıyı görmektir.” What does the judge mean?', [['Being fair doesn’t mean standing in the middle', 'العدل لا يعني الوقوف في الوسط'], ['Judges must be doctors', 'على القضاة أن يكونوا أطباء'], ['Always give both sides half', 'أعطِ الطرفين النصف دائمًا']], 0, 'Equal distance can be unjust.', 'المسافة المتساوية قد تكون ظلمًا.', { plain: true, pr: '\u200e“İtidal … yaralıyı görmektir.”\u200e ماذا يقصد القاضي؟', ask: ['An idea in the text', 'فكرة في النص'] }]
],
summary: { task: ['Close the text. The three children, the well, the limit of compromise, the last question: one sentence each, with one verb like görüştürüldü.', 'أغلق النص. الأطفال الثلاثة، البئر، حدود الصلح، السؤال الأخير: جملة لكل منها مع فعل مثل görüştürüldü.'], model: 'Üç çocuk bir flüt istiyor ve üçünün de iyi bir sebebi var. Hâkim bir kuyu davasında iki kardeşi avukatsız görüştürdü; uyuşmazlık babalarının bir sözüyle çözüldü. Ama ona göre dayak yiyen bir kadın eşiyle barıştırılmamalı, korunmalıdır. Emekli olunca artık flütü kime vereceğini değil, neden yalnız bir flüt olduğunu soruyor.' },
mission: { title: ['Report no. 1', 'المحضر رقم 1'], task: ['Something small happened at home or in the street: a broken cup, two bicycles. First tell it to a friend aloud, with feeling. Then write the official report without any.', 'حدث أمر صغير في البيت أو الشارع: كوب مكسور أو دراجتان. احكِه أولًا لصديق بصوت عالٍ وبمشاعر، ثم اكتب المحضر الرسمي دونها.'],
  steps: [['Date, time, place', 'التاريخ والوقت والمكان'], ['Who reported it', 'مَن أبلغ'], ['What was seen: … görülmüştür', 'ماذا شوهد: ‏… görülmüştür'], ['What was done: karşılaştırılmış, görüştürülmüş …', 'ماذا فُعل: ‏karşılaştırılmış, görüştürülmüş …'], ['Result and signature', 'النتيجة والتوقيع']],
  model: 'OLAY RAPORU. Tarih ve saat: 3 Mart 2026, 08.15. Yer: 4 numaralı dairenin mutfağı. İhbar Tomás tarafından yapılmıştır. Mavi fincanın yerde, dört parça hâlinde bulunduğu görülmüştür. Evdekilerin ifadeleri alınmış ve karşılaştırılmıştır: Yusuf uyuduğunu, Bilal duşta olduğunu söylemiştir. Masanın üstünde ıslak pati izleri tespit edilmiştir. Şüpheli, sahibiyle görüştürülmüş, ifade vermeyi reddetmiştir. Fincan yapıştırılmış ve kalemlik olarak kullanılmasına karar verilmiştir. Şikâyetçi yoktur. Rapor okunmuş ve üç kişi tarafından imzalanmıştır; dördüncü imza pati ile atılmıştır.' },
aloud: ['Taraflar görüştürüldü.', 'Biz tanışmadık, tanıştırıldık.', 'Toplantının ertelenmesi kararlaştırıldı.', 'Tanığım var.'],
auto: { min: 65, need: [['end', 3, 'mıştır|miştir|muştur|müştür', '-mIştIr three times', '‎-mIştIr ثلاث مرات'], ['in', 1, 'ştırıl|ştiril|şturul|ştürül', 'verbs like görüştürüldü', 'أفعال مثل görüştürüldü']] },
slips: [
  { who: 'ar', bad: 'İki taraf arasında toplandı.', good: 'İki taraf görüştürüldü.', why: ['“Jumiʿa bayna” is one Turkish verb with four pieces.', '«جُمع بين» فعل تركي واحد من أربع قطع.'] },
  { who: 'en', bad: 'İki imza karşılaştı. (were compared)', good: 'İki imza karşılaştırıldı.', why: ['karşılaşmak = to run into each other.', '‏karşılaşmak = يلتقي صدفة.'] },
  { who: 'all', bad: 'görüştülür', good: 'görüştürülür', why: ['Don’t lose a piece: gör-üş-tür-ül-ür.', 'لا تُضِع قطعة: ‏gör-üş-tür-ül-ür.'] },
  { who: 'all', bad: 'Gelmek kararlaştırıldı.', good: 'Toplantının ertelenmesi kararlaştırıldı.', why: ['The decision needs a noun with -mAsI.', 'القرار يحتاج اسمًا مع ‎-mAsI.'] }
],
test: [
  ['mc', 'Kardeşler yıllar sonra bir televizyon programında ___.', ['buluşturuldu', 'buluşuldurdu', 'buldurdu'], 0, 'buluş-tur-ul-du.', '‏buluş-tur-ul-du: جُمع بينهم.', { skill: 'form' }],
  ['mc', 'Yeni parkın mayısta ___ kararlaştırıldı.', ['açılması', 'açıldığı', 'açmak'], 0, 'A decision wants -mAsI.', 'القرار يطلب ‎-mAsI.', { skill: 'news' }],
  ['mc', '“Barıştılar.” / “Barıştırıldılar.” In the second one …', [['somebody else was active', 'كان هناك شخص آخر فاعل'], ['they are still angry', 'ما زالوا غاضبين'], ['it is a question', 'هذا سؤال']], 0, '-tır-ıl: somebody made them.', '‎-tır-ıl: جعلهم أحد.', { plain: true, pr: '\u200e“Barıştılar.” / “Barıştırıldılar.”\u200e في الثانية …', skill: 'who' }],
  ['mc', 'Hangisi bir olay raporuna uygun değil?', ['Adam çok korkunçtu.', 'Kapının açık olduğu görülmüştür.', 'Ekip 14.20’de çağrılmıştır.'], 0, 'A feeling.', 'هذا شعور.', { skill: 'news' }],
  ['fill', 'İki şehir bir tünelle birleştir___di.', 'il', 'passive', 'birleştir-il-di.', 'birleştir-il-di.', { stem: 'birleştir', skill: 'form' }],
  ['fill', 'Mülteciler okullara yerleş___ildi.', 'tir', 'causative', 'yerleş-tir-il-di.', 'yerleş-tir-il-di.', { stem: 'yerleş', skill: 'form' }],
  ['do', 'Somebody did it to them (passive)', 'فعل ذلك بهم أحد', 'Küsler barıştı.', 'Küsler barıştırıldı.', 'barış-tır-ıl-dı.', '‏barış-tır-ıl-dı.', { skill: 'form' }],
  ['tr', 'It was decided to postpone the meeting.', 'تقرر تأجيل الاجتماع.', 'Toplantının ertelenmesi kararlaştırıldı.', { skill: 'news' }],
  ['tr', 'Those who had fallen out were reconciled. (küsler)', 'صُولح بين المتخاصمين.', 'Küsler barıştırıldı.', { skill: 'form' }],
  ['fix', 'Eski ve yeni harita karşılaştı. (somebody compared them)', 'Eski ve yeni harita karşılaştırıldı.', 'karşı-laş-tır-ıl-dı.', '‏karşı-laş-tır-ıl-dı.', { skill: 'form' }]
],
recall: [['The parties were brought together.', 'جُمع بين الطرفين.', 'Taraflar görüştürüldü.'], ['We didn’t meet, we were introduced.', 'لم نتعارف، بل عُرّف بيننا.', 'Biz tanışmadık, tanıştırıldık.'], ['It was decided to postpone the meeting.', 'تقرر تأجيل الاجتماع.', 'Toplantının ertelenmesi kararlaştırıldı.'], ['The two signatures were compared.', 'قورن التوقيعان.', 'İki imza karşılaştırıldı.'], ['I have a witness.', 'لديّ شاهد.', 'Tanığım var.'], ['to make good the damage', 'تعويض الضرر', 'zararı telafi etmek'], ['every member of the family', 'كل فرد من العائلة', 'ailenin her ferdi']],
skills: { form: ['the pieces in order', 'القطع بالترتيب'], who: ['alone or by somebody', 'وحدهم أم بواسطة أحد'], news: ['news and reports', 'الأخبار والمحاضر'] }
});
