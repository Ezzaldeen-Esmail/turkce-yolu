/* A1 · Unit 6 · Original texts and exercises. */
TY.add('a1', {
unit: 6,
grammar: [
{
  id: 'a1-tamlama', lesson: 'a1-6a', title: 'İsim tamlamaları', en: 'Joining two nouns', ar: 'التركيب الإضافي',
  text: [
    ['Definite: owner + -(n)In, then thing + -(s)I. Ali’nin arabası is “Ali’s car”.', 'المحدد: المالك + ‎-(n)In‎ ثم الشيء + ‎-(s)I. ‏Ali’nin arabası تعني «سيارة علي».'],
    ['Indefinite: first noun without ending, then second noun + -(s)I. It names a type: çay bardağı, a tea glass.', 'غير المحدد: الاسم الأول بلا لاحقة ثم الثاني + ‎-(s)I، ويدل على نوع: ‏çay bardağı (كأس شاي).'],
    ['Before a case ending, add n: Ali’nin arabasına, çay bardağında.', 'قبل لاحقة الحالة نضيف n: ‏Ali’nin arabasına, çay bardağında.']
  ],
  tables: [{ head: ['Definite: whose?', 'Indefinite: what kind?'], rows: [['okulun bahçesi · the garden of the school', 'okul bahçesi · a school garden'], ['doktorun odası · the doctor’s room', 'yatak odası · a bedroom'], ['çocuğun kitabı · the child’s book', 'çocuk kitabı · a children’s book'], ['Ayşe’nin annesi · Ayşe’s mother', 'İstanbul Üniversitesi']] }],
  ex: [['Teyzemin kızı doktor.', 'My aunt’s daughter is a doctor.', 'ابنة خالتي طبيبة.'], ['Diş fırçam nerede?', 'Where is my toothbrush?', 'أين فرشاة أسناني؟'], ['Selin’in kardeşinin adı Can.', 'Selin’s brother’s name is Can.', 'اسم أخي سيلين جان.']],
  notes: [['Su is irregular: suyun, suyu. Ne becomes neyin.', '‏su شاذة: ‏suyun, suyu، و ne تصبح neyin.'], ['Kimin? asks whose. Neyin? asks of what.', '‏Kimin?‎ للسؤال عن المالك، و ‏Neyin?‎ للسؤال عن الشيء.']],
  mistakes: [['Ali arabası', 'Ali’nin arabası', 'A real owner takes -(n)In.', 'المالك الحقيقي يأخذ ‎-(n)In.'], ['yatak oda', 'yatak odası', 'The second noun needs -(s)I.', 'الاسم الثاني يحتاج ‎-(s)I.']],
  items: [
    ['mc', 'Ayşe___ evi çok güzel.', ['’nin', '’in', '’yin'], 0, 'After a vowel: -nin.', 'بعد حركة: ‎-nin.'],
    ['mc', 'Bir ___ çorbası, lütfen.', ['mercimeğin', 'mercimek', 'mercimeği'], 1, 'It names a type of soup, so no ending.', 'يدل على نوع الحساء، فلا لاحقة.'],
    ['mc', 'Okulun ___ kapalı.', ['kapı', 'kapıyı', 'kapısı'], 2, 'The thing owned takes -(s)I.', 'المملوك يأخذ ‎-(s)I.'],
    ['mc', 'Babamın ___ biniyoruz.', ['arabasına', 'arabaya', 'arabasıya'], 0, 'Add n before -A.', 'أضف n قبل ‎-A.'],
    ['fill', 'Selin’___ kedisi Pamuk.', 'in', 'genitive', 'After n: -in.', 'بعد n: ‎-in.'],
    ['fill', 'Taksim Meydan___ buluşuyoruz.', 'ında', 'possessive + case', 'meydan-ı-n-da.', '‏meydan-ı-n-da.'],
    ['order', 'Yengemin mercimek çorbası çok lezzetli.', 'My aunt’s lentil soup is delicious.', 'حساء العدس الذي تعدّه زوجة عمي لذيذ جدًا.'],
    ['tr', 'Yusuf’s phone', 'هاتف يوسف', 'Yusuf’un telefonu'],
    ['fix', 'Kuzenim adı Eda.', 'Kuzenimin adı Eda.', 'The owner takes -in.', 'المالك يأخذ ‎-in.'],
    ['build', 'Ali / anne / ev / güzel', 'Ali’nin annesinin evi güzel.', 'Say “Ali’s mother’s house is beautiful”.', 'قل «بيت أم علي جميل».']
  ]
},
{
  id: 'a1-konum', lesson: 'a1-6b', title: 'Yanında, arkasında, karşısında …', en: 'Position words', ar: 'ظروف المكان',
  text: [
    ['Position words are nouns in Turkish. They follow the pattern “the school’s side”: okulun yanında, next to the school.', 'ظروف المكان أسماء في التركية، وتتبع نمط الإضافة: ‏okulun yanında، بجانب المدرسة.'],
    ['Use -DA for where, -(y)A for where to and -DAn for where from: yanında, yanına, yanından.', 'نستخدم ‎-DA‎ للمكان و ‎-(y)A‎ للاتجاه و ‎-DAn‎ للابتعاد: ‏yanında, yanına, yanından.']
  ],
  tables: [{ head: ['Turkish', 'English', 'العربية'], rows: [['önünde', 'in front of', 'أمام'], ['arkasında', 'behind', 'خلف'], ['yanında', 'next to', 'بجانب'], ['karşısında', 'opposite', 'مقابل'], ['üstünde', 'on, above', 'فوق'], ['altında', 'under', 'تحت'], ['içinde', 'inside', 'داخل'], ['dışında', 'outside', 'خارج'], ['ortasında', 'in the middle of', 'في وسط'], ['sağında / solunda', 'to the right / left of', 'على يمين / يسار'], ['X ile Y arasında', 'between X and Y', 'بين X و Y']] }],
  ex: [['Banka, postanenin karşısında.', 'The bank is opposite the post office.', 'البنك مقابل مكتب البريد.'], ['Kedi masanın altında uyuyor.', 'The cat is sleeping under the table.', 'القطة نائمة تحت الطاولة.'], ['Benim yanıma otur.', 'Sit next to me.', 'اجلس بجانبي.']],
  notes: [['With pronouns: yanımda, yanında, yanında, yanımızda, yanınızda, yanlarında.', 'مع الضمائر: ‏yanımda, yanında, yanında, yanımızda, yanınızda, yanlarında.']],
  mistakes: [['okul yanında', 'okulun yanında', 'The first noun takes -(n)In.', 'الاسم الأول يأخذ ‎-(n)In.'], ['masanın üstüde', 'masanın üstünde', 'Add n before -de.', 'أضف n قبل ‎-de.']],
  items: [
    ['mc', 'Eczane bankanın ___.', ['yanda', 'yanında', 'yanıda'], 1, 'yan-ı-n-da.', '‏yan-ı-n-da.'],
    ['mc', 'Kitap masa___ üstünde.', ['nın', 'da', 'yı'], 0, 'The first noun takes -nın.', 'الاسم الأول يأخذ ‎-nın.'],
    ['mc', 'Okul ile park ___ bir kafe var.', ['ortada', 'arasında', 'karşısı'], 1, 'Between two things: arasında.', 'بين شيئين: ‏arasında.'],
    ['fill', 'Kedi, koltuğun alt___ saklanıyor.', 'ında', 'possessive + case', 'altında.', '‏altında.'],
    ['fill', 'Otobüs durağı otelin ön___.', 'ünde', 'possessive + case', 'önünde.', '‏önünde.'],
    ['match', [['ön', 'arka'], ['üst', 'alt'], ['sağ', 'sol'], ['iç', 'dış'], ['yukarı', 'aşağı']], 'Match the opposites.', 'صل الكلمة بضدها.'],
    ['order', 'Evimin karşısında küçük bir park var.', 'There is a small park opposite my house.', 'مقابل بيتي حديقة صغيرة.'],
    ['tr', 'The market is behind the school.', 'المتجر خلف المدرسة.', 'Market okulun arkasında.'],
    ['fix', 'Hastane parkın karşıda.', 'Hastane parkın karşısında.', 'karşı-sı-n-da.', '‏karşı-sı-n-da.']
  ]
},
{
  id: 'a1-ki', lesson: 'a1-6b', title: '-ki', en: 'The one that is …; mine, yours', ar: 'الذي في …؛ خاصتي وخاصتك',
  text: [
    ['After -DA, -ki makes an adjective: masadaki kitap, the book that is on the table.', 'بعد ‎-DA‎ تكوّن ‎-ki‎ صفة: ‏masadaki kitap، الكتاب الذي على الطاولة.'],
    ['After time words it also makes an adjective: yarınki sınav, dünkü ders, bugünkü hava.', 'وكذلك بعد كلمات الزمن: ‏yarınki sınav, dünkü ders, bugünkü hava.'],
    ['After -(n)In it replaces the noun: Benim evim küçük, seninki büyük. (Yours is big.)', 'وبعد ‎-(n)In‎ تحل محل الاسم: ‏Benim evim küçük, seninki büyük‎ (بيتك كبير).']
  ],
  tables: [{ head: ['Noun', 'with -ki', 'Meaning'], rows: [['benim telefonum', 'benimki', 'mine · خاصتي'], ['senin çantan', 'seninki', 'yours · خاصتك'], ['onun evi', 'onunki', 'his, hers · خاصته'], ['bizim okulumuz', 'bizimki', 'ours · خاصتنا'], ['Lale’nin saçı', 'Lale’ninki', 'Lale’s · خاصة لالة']] }],
  ex: [['Köşedeki fırın çok iyi.', 'The bakery on the corner is very good.', 'المخبز الذي في الزاوية جيد جدًا.'], ['Yarınki toplantı saat kaçta?', 'What time is tomorrow’s meeting?', 'في أي ساعة اجتماع الغد؟'], ['Benim çayım soğuk, seninki sıcak mı?', 'My tea is cold. Is yours hot?', 'شايي بارد، هل شايك ساخن؟']],
  notes: [['-ki does not follow vowel harmony, except in dünkü, bugünkü and günkü.', 'لا تتبع ‎-ki‎ توافق الحركات إلا في dünkü و bugünkü و günkü.']],
  mistakes: [['masada kitap güzel', 'masadaki kitap güzel', '-ki links the place to the noun.', '‎-ki‎ تربط المكان بالاسم.'], ['yarınkı', 'yarınki', '-ki stays the same.', '‎-ki‎ لا تتغير.']],
  items: [
    ['mc', 'Duvar___ resim çok eski.', ['da', 'daki', 'ki'], 1, 'The picture that is on the wall.', 'اللوحة التي على الحائط.'],
    ['mc', 'Dün___ film çok güzeldi.', ['ki', 'kı', 'kü'], 2, 'Dün takes -kü.', '‏dün تأخذ ‎-kü.'],
    ['mc', 'Benim arabam eski, ___ yeni. (senin araban)', ['seninki', 'senki', 'sendeki'], 0, 'Seninki replaces senin araban.', '‏seninki تحل محل senin araban.'],
    ['fill', 'Sınıfta___ öğrenciler çok konuşuyor.', 'ki', 'suffix', 'sınıftaki.', '‏sınıftaki.'],
    ['order', 'Üst kattaki komşumuz çok gürültü yapıyor.', 'Our upstairs neighbour makes a lot of noise.', 'جارنا في الطابق العلوي يحدث ضجة كبيرة.'],
    ['tr', 'tomorrow’s exam', 'امتحان الغد', 'yarınki sınav'],
    ['fix', 'Bahçede ağaç çok uzun.', 'Bahçedeki ağaç çok uzun.', 'The tree that is in the garden.', 'الشجرة التي في الحديقة.']
  ]
},
{
  id: 'a1-daha', lesson: 'a1-6c', title: 'Karşılaştırma: daha, en', en: 'Comparing: more and most', ar: 'المقارنة: أكثر والأكثر',
  text: [
    ['To compare, use X, Y’den daha + adjective: Uçak trenden daha hızlı.', 'للمقارنة: ‏X, Y’den daha‎ + صفة: ‏Uçak trenden daha hızlı.'],
    ['For the highest degree, use en + adjective: en hızlı. Often with a group: sınıfın en çalışkan öğrencisi.', 'لأعلى درجة: ‏en‎ + صفة: ‏en hızlı، وغالبًا مع مجموعة: ‏sınıfın en çalışkan öğrencisi.']
  ],
  tables: [{ head: ['', 'more', 'most'], rows: [['uzun', 'daha uzun', 'en uzun'], ['iyi', 'daha iyi', 'en iyi'], ['pahalı', 'daha pahalı', 'en pahalı'], ['çok', 'daha çok', 'en çok'], ['az', 'daha az', 'en az']] }],
  ex: [['Ankara, İstanbul’dan daha sakin.', 'Ankara is calmer than İstanbul.', 'أنقرة أهدأ من إسطنبول.'], ['Türkiye’nin en yüksek dağı Ağrı Dağı.', 'The highest mountain in Türkiye is Mount Ararat.', 'أعلى جبل في تركيا جبل آغري.'], ['En çok çayı seviyorum.', 'I like tea the most.', 'أحب الشاي أكثر شيء.']],
  notes: [['With -DAn you can leave out daha: Benden uzun, taller than me.', 'مع ‎-DAn‎ يمكن حذف daha: ‏Benden uzun، أطول مني.']],
  mistakes: [['Ali Can daha uzun.', 'Ali, Can’dan daha uzun.', 'The second person takes -DAn.', 'الطرف الثاني يأخذ ‎-DAn.'], ['en daha güzel', 'en güzel', 'Use daha or en, not both.', 'استخدم daha أو en وليس كليهما.']],
  items: [
    ['mc', 'Kedim, senin kedin___ daha büyük.', ['e', 'den', 'in'], 1, 'Comparison takes -DAn.', 'المقارنة تأخذ ‎-DAn.'],
    ['mc', 'Ailemizin ___ neşeli kişisi dayım.', ['daha', 'çok', 'en'], 2, 'Most in a group: en.', 'الأكثر في مجموعة: ‏en.'],
    ['mc', 'Tavşan kaplumbağadan ___ hızlı.', ['daha', 'en', 'kadar'], 0, 'Two things: daha.', 'شيئان: ‏daha.'],
    ['fill', 'Dünyanın ___ kalabalık şehri hangisi?', 'en', 'word', 'Most: en.', 'الأكثر: ‏en.'],
    ['fill', 'Bugün dün___ daha iyiyim.', 'den', 'case ending', 'dünden daha iyi.', '‏dünden daha iyi.'],
    ['order', 'Bugün başım dünden daha az ağrıyor.', 'Today my head hurts less than yesterday.', 'اليوم رأسي يؤلمني أقل من أمس.'],
    ['tr', 'İstanbul is bigger than Bursa.', 'إسطنبول أكبر من بورصة.', 'İstanbul, Bursa’dan daha büyük.|İstanbul Bursa’dan daha büyük.|İstanbul, Bursa’dan büyük.'],
    ['fix', 'Bu hastane en daha iyi.', 'Bu hastane en iyi.|Bu hastane daha iyi.', 'Choose daha or en.', 'اختر daha أو en.'],
    ['build', 'sağlık / para / önemli (karşılaştır)', 'Sağlık paradan daha önemli.', 'Compare the two.', 'قارن بين الاثنين.']
  ]
}],
lessons: [
{
  id: 'a1-6a', pages: '106–109', min: 45,
  goals: [['Talk about relatives', 'الحديث عن الأقارب'], ['Say whose something is', 'قول لمن الشيء'], ['Name types of things with two nouns', 'تسمية الأنواع باسمين']],
  reading: {
    title: 'Selin’in kalabalık ailesi', en: 'Selin’s big family', ar: 'عائلة سيلين الكبيرة',
    p: [
      ['Selin’in babası Kemal Bey emekli bir öğretmen. Annesi Aysel Hanım’ın küçük bir terzi dükkânı var. Dükkân evin alt katında.', 'Selin’s father Kemal is a retired teacher. Her mother Aysel has a small tailor’s shop. The shop is on the lower floor of the house.', 'والد سيلين كمال معلم متقاعد. ولوالدتها أيسل محل خياطة صغير في الطابق السفلي من البيت.'],
      ['Babasının iki kardeşi var. Amcası Orhan Bey çiftçi; onun zeytin bahçesi Gemlik’te. Ailenin zeytinyağı her yıl oradan geliyor.', 'Her father has two siblings. Her uncle Orhan is a farmer; his olive grove is in Gemlik. The family’s olive oil comes from there every year.', 'لأبيها أخوان. عمها أورهان مزارع وبستان زيتونه في غمليك، ومنه يأتي زيت العائلة كل سنة.'],
      ['Halası Nur Hanım’ın kocası bir kaptan. Selin eniştesini çok seviyor çünkü onun deniz hikâyeleri çok heyecanlı.', 'Her aunt Nur’s husband is a captain. Selin loves her uncle because his sea stories are very exciting.', 'زوج عمتها نور قبطان. تحب سيلين زوج عمتها كثيرًا لأن قصصه عن البحر مثيرة جدًا.'],
      ['Selin’in kardeşi Can, lise öğrencisi. Can’ın odasının duvarında futbol takımının bayrağı var. Kedileri Pamuk en çok Can’ın yatağını seviyor.', 'Selin’s brother Can is a high-school student. On the wall of Can’s room there is his football team’s flag. Their cat Pamuk loves Can’s bed the most.', 'أخو سيلين جان طالب ثانوية. على جدار غرفته علم فريق كرة القدم. وقطتهم باموك تحب سرير جان أكثر شيء.'],
      ['Pazar günleri ailenin kahvaltı masası çok uzun: peynir tabağı, domates salatası, Aysel Hanım’ın böreği ve herkesin sesi!', 'On Sundays the family’s breakfast table is very long: a cheese plate, tomato salad, Aysel’s börek and everyone’s voices!', 'مائدة فطور العائلة طويلة جدًا أيام الأحد: طبق جبن وسلطة طماطم وبوريك السيدة أيسل وأصوات الجميع!']
    ],
    notes: [['zeytinyağı', 'Olive oil: zeytin + yağ + -ı.', 'زيت الزيتون: ‏zeytin + yağ + -ı.'], ['Can’ın odasının duvarında', 'A chain: on the wall of Can’s room.', 'سلسلة إضافات: على جدار غرفة جان.']],
    q: [['mc', 'Selin’in annesinin işi ne?', ['Öğretmen', 'Terzi', 'Çiftçi'], 1, 'She has a tailor’s shop.', 'لديها محل خياطة.'], ['mc', 'Zeytin bahçesi kimin?', ['Amcasının', 'Eniştesinin', 'Babasının'], 0, 'Orhan Bey is her uncle.', 'أورهان عمها.'], ['mc', 'Eniştesi ne iş yapıyor?', ['Kaptan', 'Doktor', 'Terzi'], 0, '“Halası Nur Hanım’ın kocası bir kaptan.”', '«Halası Nur Hanım’ın kocası bir kaptan.»'], ['tf', 'Can üniversite öğrencisi.', false, 'He is in high school.', 'هو في الثانوية.'], ['mc', 'Pamuk en çok neyi seviyor?', ['Selin’in koltuğunu', 'Can’ın yatağını', 'Kahvaltı masasını'], 1, '“En çok Can’ın yatağını seviyor.”', '«En çok Can’ın yatağını seviyor.»']]
  },
  listening: {
    title: 'Bu kimin?', en: 'Whose is this?', ar: 'لمن هذا؟',
    prep: ['kuzen', 'anahtar'],
    lines: [['Kadın', 'Misafirler gitti. Bu şemsiye kimin?', 'The guests have left. Whose umbrella is this?', 'غادر الضيوف. لمن هذه المظلة؟'], ['Erkek', 'Halamın şemsiyesi. Hep unutuyor!', 'It is my aunt’s umbrella. She always forgets it!', 'مظلة عمتي. تنساها دائمًا!'], ['Kadın', 'Peki bu güneş gözlüğü?', 'And these sunglasses?', 'وهذه النظارة الشمسية؟'], ['Erkek', 'Kuzenimin gözlüğü. Araba anahtarı da onun!', 'My cousin’s. The car key is his too!', 'نظارة ابن عمي. ومفتاح السيارة له أيضًا!'], ['Kadın', 'Araba anahtarı mı? Eve nasıl gitti?', 'The car key? How did he go home?', 'مفتاح السيارة؟ كيف ذهب إلى البيت؟'], ['Erkek', 'Bak, kapı çalıyor. Geri geldi!', 'Look, the doorbell is ringing. He is back!', 'انظري، الباب يُطرق. لقد عاد!']],
    q: [['mc', 'Şemsiye kimin?', ['Halasının', 'Kuzeninin', 'Teyzesinin'], 0, '“Halamın şemsiyesi.”', '«Halamın şemsiyesi.»'], ['mc', 'Kuzeni ne unuttu?', ['Telefon ve çanta', 'Gözlük ve anahtar', 'Şemsiye'], 1, 'Sunglasses and the car key.', 'النظارة الشمسية ومفتاح السيارة.'], ['tf', 'Kuzeni geri geldi.', true, 'The door is ringing.', 'الباب يُطرق.']]
  },
  speaking: {
    scene: ['At a family dinner in Bursa, Selin’s aunt asks about your relatives.', 'في عشاء عائلي في بورصة تسألك عمة سيلين عن أقاربك.'],
    dialog: [['Nur Hanım', 'Ailen nerede yaşıyor oğlum / kızım?'], ['Sen', 'Ailem …da/de yaşıyor.', 'Say where they live.', 'قل أين يعيشون.'], ['Nur Hanım', 'Babanın mesleği ne?'], ['Sen', 'Babamın mesleği … .', 'Say your father’s job.', 'اذكر مهنة أبيك.'], ['Nur Hanım', 'Kaç kuzenin var?'], ['Sen', '… kuzenim var. En sevdiğim kuzenimin adı … .', 'Say how many and name one.', 'اذكر العدد واسم أحدهم.'], ['Nur Hanım', 'Annenin en güzel yemeği ne?'], ['Sen', 'Annemin …sı çok lezzetli!', 'Name a dish.', 'اذكر طبقًا.']],
    phrases: [['Elinize sağlık.', 'Said to the cook: bless your hands.', 'سلمت يداك (لمن أعدّ الطعام).'], ['Kimin?', 'Whose?', 'لمن؟'], ['Kaynanan seviyor.', 'You came just in time for food (joke).', 'حماتك تحبك (لمن يأتي وقت الطعام).']],
    prompts: [['Play “whose is it?” with ten objects at home.', 'العب «لمن هذا؟» بعشرة أشياء في البيت.'], ['Explain how five relatives are related to you.', 'اشرح صلة قرابتك بخمسة أشخاص.']]
  },
  writing: {
    task: ['Write about your relatives. Use at least four phrases like “amcamın kızı” and two like “çay bardağı”.', 'اكتب عن أقاربك. استخدم أربعة تراكيب مثل «amcamın kızı» وتركيبين مثل «çay bardağı».'], words: '55–85',
    model: 'Benim ailem büyük. Babamın üç kardeşi var. Amcamın kızı Rana tıp öğrencisi. Teyzemin kocası bir otel müdürü. Dedemin evi köyde. Evin bahçesinde limon ağaçları var. Yaz tatilinde hepimiz dedemin evinde buluşuyoruz. Babaannemin mercimek çorbası en iyi çorba!',
    phrases: [['… en sevdiğim akrabam.', '… is my favourite relative.', '… أحب أقاربي إليّ.'], ['Hepimiz …', 'All of us …', 'كلنا …']],
    check: [['Owners take -(n)In and things take -(s)I.', 'المالك يأخذ ‎-(n)In‎ والشيء ‎-(s)I.'], ['Types have no -(n)In (yaz tatili).', 'الأنواع بلا ‎-(n)In‎ (yaz tatili).'], ['I added n before case endings.', 'أضفت n قبل لواحق الحالة.']]
  }
},
{
  id: 'a1-6b', pages: '110–114', min: 45,
  goals: [['Ask for and give directions', 'السؤال عن الاتجاهات ووصفها'], ['Describe your neighbourhood', 'وصف حيّك'], ['Point to things with -ki', 'تحديد الأشياء بـ ‎-ki']],
  reading: {
    title: 'Mei yeni mahallesini anlatıyor', en: 'Mei describes her new neighbourhood', ar: 'مي تصف حيّها الجديد',
    p: [
      ['Geçen ay Kuzguncuk’a taşındım. Burası Boğaz’ın kenarında, eski ve renkli evleri olan bir mahalle.', 'Last month I moved to Kuzguncuk. It is a neighbourhood on the edge of the Bosphorus, with old and colourful houses.', 'انتقلت الشهر الماضي إلى كوزغونجوك، وهو حي على ضفة البوسفور فيه بيوت قديمة وملونة.'],
      ['Evim ana caddenin arkasındaki küçük sokakta. Sağımızdaki binada bir ressam, solumuzdaki binada yaşlı bir çift oturuyor.', 'My house is in the little street behind the main avenue. A painter lives in the building on our right, and an old couple in the building on our left.', 'بيتي في الشارع الصغير خلف الشارع الرئيسي. في المبنى على يميننا رسام، وفي المبنى على يسارنا زوجان مسنّان.'],
      ['Köşedeki fırın sabah altıda açılıyor. Fırının karşısında bir manav, manavın yanında da benim en sevdiğim yer var: Kedili Kafe.', 'The bakery on the corner opens at six in the morning. Opposite the bakery there is a greengrocer’s, and next to it my favourite place: the Cat Café.', 'المخبز الذي في الزاوية يفتح في السادسة صباحًا. مقابله بائع خضار، وبجانب البائع مكاني المفضل: مقهى القطط.'],
      ['Mahallenin ortasında büyük bir bostan var. Komşular orada domates ve biber yetiştiriyor. Benimki küçük bir köşe ama domateslerim harika!', 'In the middle of the neighbourhood there is a big vegetable garden. The neighbours grow tomatoes and peppers there. Mine is a small corner, but my tomatoes are great!', 'في وسط الحي بستان خضار كبير يزرع فيه الجيران الطماطم والفلفل. ركني صغير لكن طماطمي رائعة!'],
      ['Akşamları iskelenin yanındaki banka oturuyorum, karşıdaki ışıklara bakıyorum. Dünkü yağmurdan sonra gökyüzü mor ve turuncuydu.', 'In the evenings I sit on the bench next to the pier and look at the lights opposite. After yesterday’s rain the sky was purple and orange.', 'أجلس مساءً على المقعد بجانب الرصيف وأنظر إلى الأضواء المقابلة. بعد مطر أمس كانت السماء بنفسجية وبرتقالية.']
    ],
    notes: [['bank / banka', 'Bank is a bench, banka is a bank. Here banka = bank + -a, “onto the bench”.', '‏bank مقعد و banka بنك. هنا banka = bank + -a أي «على المقعد».'], ['bostan', 'A vegetable garden in or near a town.', 'بستان خضار داخل المدينة أو قربها.']],
    q: [['mc', 'Mei’nin evi nerede?', ['Ana caddede', 'Ana caddenin arkasındaki sokakta', 'İskelenin karşısında'], 1, 'Second paragraph.', 'الفقرة الثانية.'], ['mc', 'Fırının karşısında ne var?', ['Manav', 'Kafe', 'Bostan'], 0, '“Fırının karşısında bir manav.”', '«Fırının karşısında bir manav.»'], ['mc', '“Benimki” ne demek burada?', ['Mei’nin evi', 'Mei’nin bostandaki köşesi', 'Mei’nin kafesi'], 1, 'Her corner of the vegetable garden.', 'ركنها في البستان.'], ['tf', 'Sağdaki binada yaşlı bir çift oturuyor.', false, 'A painter lives on the right.', 'الرسام على اليمين.'], ['mc', 'Mei akşamları nerede oturuyor?', ['Balkonda', 'Kafede', 'İskelenin yanında'], 2, 'On the bench next to the pier.', 'على المقعد بجانب الرصيف.']]
  },
  listening: {
    title: 'Müze nerede?', en: 'Where is the museum?', ar: 'أين المتحف؟',
    prep: ['cadde', 'köprü', 'sol'],
    lines: [['Kadın', 'Affedersiniz, Resim Müzesi nerede?', 'Excuse me, where is the Painting Museum?', 'عفوًا، أين متحف الرسم؟'], ['Erkek', 'Bu caddeden düz gidin. Köprüden önce sola dönün.', 'Go straight along this avenue. Turn left before the bridge.', 'سيري مباشرة في هذا الشارع. انعطفي يسارًا قبل الجسر.'], ['Kadın', 'Köprüden önce sola. Sonra?', 'Left before the bridge. Then?', 'يسارًا قبل الجسر. ثم؟'], ['Erkek', 'Sokağın sonunda büyük bir meydan var. Müze, meydandaki heykelin arkasında.', 'At the end of the street there is a big square. The museum is behind the statue in the square.', 'في آخر الشارع ساحة كبيرة. المتحف خلف التمثال الذي في الساحة.'], ['Kadın', 'Uzak mı?', 'Is it far?', 'هل هو بعيد؟'], ['Erkek', 'Hayır, yaklaşık on dakika. Ama bugün pazartesi, müze kapalı!', 'No, about ten minutes. But today is Monday, the museum is closed!', 'لا، عشر دقائق تقريبًا. لكن اليوم الاثنين والمتحف مغلق!']],
    q: [['mc', 'Kadın nerede dönüyor?', ['Köprüden önce', 'Köprüden sonra', 'Meydanda'], 0, '“Köprüden önce sola dönün.”', '«Köprüden önce sola dönün.»'], ['mc', 'Müze nerede?', ['Heykelin önünde', 'Heykelin arkasında', 'Köprünün yanında'], 1, '“Heykelin arkasında.”', '«Heykelin arkasında.»'], ['mc', 'Yol kaç dakika?', ['5', '10', '20'], 1, '“Yaklaşık on dakika.”', '«Yaklaşık on dakika.»'], ['tf', 'Müze bugün açık.', false, 'It is closed on Mondays.', 'مغلق يوم الاثنين.']]
  },
  speaking: {
    scene: ['A tourist stops you near your home.', 'يوقفك سائح قرب بيتك.'],
    dialog: [['Turist', 'Affedersiniz, buralarda eczane var mı?'], ['Sen', 'Evet, … yanında / karşısında.', 'Say where it is.', 'قل أين هي.'], ['Turist', 'Nasıl gidiyorum?'], ['Sen', 'Düz gidin, sonra sağa / sola dönün.', 'Give directions.', 'صف الطريق.'], ['Turist', 'Uzak mı?'], ['Sen', 'Hayır, yaklaşık … dakika.', 'Say how long it takes.', 'قل كم يستغرق.'], ['Turist', 'Köşedeki bina mı?'], ['Sen', 'Evet, köşedeki … bina.', 'Confirm and describe the building.', 'أكّد وصف المبنى.']],
    phrases: [['Düz gidin.', 'Go straight.', 'سر مباشرة.'], ['Sağa / sola dönün.', 'Turn right / left.', 'انعطف يمينًا / يسارًا.'], ['Işıklardan sonra …', 'After the traffic lights …', 'بعد الإشارة الضوئية …']],
    prompts: [['Describe the way from your home to the nearest shop.', 'صف الطريق من بيتك إلى أقرب متجر.'], ['Describe where everything is on your desk.', 'صف مكان كل شيء على مكتبك.']]
  },
  writing: {
    task: ['Describe your neighbourhood. Say where at least five places are.', 'صف حيّك واذكر مكان خمسة أماكن على الأقل.'], words: '55–85',
    model: 'Benim mahallem çok sakin. Evimin karşısında bir ilkokul var. Okulun yanındaki parkta her akşam çocuklar oynuyor. Köşedeki markette her şey var. Marketin arkasında bir spor salonu, onun üstünde bir kütüphane var. Metro istasyonu evime beş dakika. Alt kattaki komşum çok iyi bir insan. Mahallemi seviyorum.',
    phrases: [['… var, onun yanında …', 'There is …, next to it …', 'هناك … وبجانبه …'], ['… dakika uzakta.', '… minutes away.', 'على بعد … دقيقة.']],
    check: [['I used -(n)In … -(s)InDA correctly.', 'استخدمت ‎-(n)In … -(s)InDA‎ بشكل صحيح.'], ['I used -DAki at least twice.', 'استخدمت ‎-DAki‎ مرتين على الأقل.'], ['There are at least five places.', 'ذكرت خمسة أماكن على الأقل.']]
  }
},
{
  id: 'a1-6c', pages: '115–119', min: 45,
  goals: [['Say what hurts', 'قول ما يؤلمك'], ['Talk to a doctor and a pharmacist', 'التحدث مع الطبيب والصيدلي'], ['Compare people and things', 'المقارنة بين الناس والأشياء']],
  reading: {
    title: 'Emre’nin hastalığı', en: 'Emre’s illness', ar: 'مرض أمره',
    p: [
      ['Emre üç gündür hasta. Başı ve boğazı ağrıyor, çok öksürüyor. Selin onu doktora götürdü.', 'Emre has been ill for three days. His head and throat hurt, and he coughs a lot. Selin took him to the doctor.', 'أمره مريض منذ ثلاثة أيام. رأسه وحلقه يؤلمانه ويسعل كثيرًا. أخذته سيلين إلى الطبيب.'],
      ['Doktor: Şikâyetiniz nedir? Emre: Bütün vücudum ağrıyor. Dün akşam ateşim otuz dokuzdu.', 'Doctor: What is the problem? Emre: My whole body aches. Yesterday evening my temperature was thirty-nine.', 'الطبيب: ممَّ تشكو؟ أمره: كل جسمي يؤلمني. كانت حرارتي مساء أمس تسعًا وثلاثين.'],
      ['Doktor: Bugün nasılsınız? Emre: Dünden daha iyiyim ama çok halsizim.', 'Doctor: How are you today? Emre: I am better than yesterday, but I have no energy.', 'الطبيب: كيف حالك اليوم؟ أمره: أفضل من أمس لكنني خائر القوى.'],
      ['Doktor: Bu grip. En önemli ilaç dinlenmek! Size bir ağrı kesici ve bir şurup yazıyorum. Bol bol su için, üç gün işe gitmeyin.', 'Doctor: This is flu. The most important medicine is rest! I am prescribing a painkiller and a syrup. Drink plenty of water and do not go to work for three days.', 'الطبيب: هذه إنفلونزا. أهم دواء هو الراحة! سأصف لك مسكنًا وشرابًا. اشرب الكثير من الماء ولا تذهب إلى العمل ثلاثة أيام.'],
      ['Emre: Üç gün mü? Harika! Selin: Emre, bu en kötü haber değil mi? Emre: Hayır, ofisten daha rahat bir yer var: benim yatağım!', 'Emre: Three days? Great! Selin: Emre, isn’t this the worst news? Emre: No, there is a more comfortable place than the office: my bed!', 'أمره: ثلاثة أيام؟ رائع! سيلين: أليس هذا أسوأ خبر؟ أمره: لا، هناك مكان مريح أكثر من المكتب: سريري!']
    ],
    notes: [['… yazıyorum', 'Here: I am prescribing.', 'هنا: أصف (دواءً).'], ['için, gitmeyin', 'Polite commands. You will study them in A2, Unit 1.', 'أوامر مهذبة ستدرسها في الوحدة الأولى من A2.']],
    q: [['mc', 'Emre ne zamandan beri hasta?', ['Dünden beri', 'Üç gündür', 'Bir haftadır'], 1, '“Üç gündür hasta.”', '«Üç gündür hasta.»'], ['mc', 'Emre bugün nasıl?', ['Dünden daha iyi', 'Dünden daha kötü', 'Çok iyi'], 0, '“Dünden daha iyiyim.”', '«Dünden daha iyiyim.»'], ['mc', 'Doktora göre en önemli ilaç ne?', ['Şurup', 'Ağrı kesici', 'Dinlenmek'], 2, '“En önemli ilaç dinlenmek!”', '«En önemli ilaç dinlenmek!»'], ['tf', 'Emre yarın işe gidiyor.', false, 'He stays home for three days.', 'يبقى في البيت ثلاثة أيام.'], ['tf', 'Emre üzgün.', false, 'He is happy to stay in bed.', 'هو سعيد بالبقاء في السرير.']]
  },
  listening: {
    title: 'Eczanede', en: 'At the pharmacy', ar: 'في الصيدلية',
    prep: ['reçete', 'şurup', 'karın'],
    lines: [['Kadın', 'Hoş geldiniz, geçmiş olsun. Reçeteniz var mı?', 'Welcome, get well soon. Do you have a prescription?', 'أهلًا، سلامتك. هل لديك وصفة؟'], ['Erkek', 'Evet, buyurun. Bu şurup günde kaç kez?', 'Yes, here you are. How many times a day is this syrup?', 'نعم، تفضلي. كم مرة في اليوم هذا الشراب؟'], ['Kadın', 'Doktor yazdı: günde iki kez, yemeklerden sonra.', 'The doctor wrote: twice a day, after meals.', 'كتب الطبيب: مرتين في اليوم بعد الوجبات.'], ['Erkek', 'Daha ucuz bir vitamin var mı?', 'Is there a cheaper vitamin?', 'هل يوجد فيتامين أرخص؟'], ['Kadın', 'Var. Bu, ondan daha ucuz ama daha küçük bir kutu.', 'Yes. This one is cheaper than that, but it is a smaller box.', 'نعم. هذا أرخص من ذاك لكن العلبة أصغر.'], ['Erkek', 'Tamam, küçüğünü alıyorum. Teşekkürler.', 'OK, I will take the small one. Thanks.', 'حسنًا، آخذ الصغيرة. شكرًا.']],
    q: [['mc', 'Şurup günde kaç kez?', ['Bir', 'İki', 'Üç'], 1, '“Günde iki kez.”', '«Günde iki kez.»'], ['mc', 'Şurup ne zaman?', ['Yemekten önce', 'Yatmadan önce', 'Yemekten sonra'], 2, '“Yemeklerden sonra.”', '«Yemeklerden sonra.»'], ['tf', 'Adam küçük kutuyu alıyor.', true, '“Küçüğünü alıyorum.”', '«Küçüğünü alıyorum.»']]
  },
  speaking: {
    scene: ['You do not feel well. You are at the doctor’s.', 'أنت لا تشعر بخير وأنت عند الطبيب.'],
    dialog: [['Doktor', 'Geçmiş olsun, şikâyetiniz nedir?'], ['Sen', '…m ağrıyor.', 'Say what hurts.', 'قل ما يؤلمك.'], ['Doktor', 'Ne zamandan beri?'], ['Sen', '… gündür. / … -DAn beri.', 'Say since when.', 'قل منذ متى.'], ['Doktor', 'Ateşiniz var mı? Öksürüyor musunuz?'], ['Sen', 'Ateşim yok ama …', 'Answer both questions.', 'أجب عن السؤالين.'], ['Doktor', 'Bugün dünden daha iyi misiniz?'], ['Sen', 'Evet, daha iyiyim. / Hayır, daha kötüyüm.', 'Compare with yesterday.', 'قارن بالأمس.']],
    phrases: [['Kendimi iyi hissetmiyorum.', 'I don’t feel well.', 'لا أشعر أنني بخير.'], ['Midem bulanıyor.', 'I feel sick.', 'أشعر بالغثيان.'], ['İmdat! 112’yi arayın!', 'Help! Call 112! (emergency number in Türkiye)', 'النجدة! اتصلوا بـ 112! (رقم الطوارئ في تركيا)']],
    prompts: [['Compare two cities you know in five sentences.', 'قارن بين مدينتين تعرفهما في خمس جمل.'], ['Name the parts of the face and body while you touch them.', 'سمِّ أجزاء الوجه والجسم وأنت تلمسها.']]
  },
  writing: {
    task: ['Write a message to your teacher. You are ill and cannot come. Say what hurts, since when and how you feel compared with yesterday.', 'اكتب رسالة إلى معلمك: أنت مريض ولن تأتي. قل ما يؤلمك ومنذ متى وكيف تشعر مقارنة بالأمس.'], words: '45–75',
    model: 'Sayın Hocam, iyi günler. Ben Yusuf. Dünden beri hastayım. Başım ve karnım ağrıyor, ateşim de var. Dün doktora gittim, bana ilaç verdi. Bugün dünden daha iyiyim ama çok halsizim. Bu yüzden yarınki derse gelmiyorum. Özür dilerim. Saygılarımla, Yusuf',
    phrases: [['Sayın Hocam,', 'Dear teacher, (formal)', 'أستاذي الفاضل، (رسمي)'], ['Saygılarımla,', 'Respectfully,', 'مع الاحترام،']],
    check: [['Body parts have a possessive ending (başım).', 'أعضاء الجسم فيها لاحقة ملكية (başım).'], ['I used -DAn beri or -DIr.', 'استخدمت ‎-DAn beri‎ أو ‎-DIr.'], ['I used daha once.', 'استخدمت daha مرة.'], ['The style is polite (siz).', 'الأسلوب مهذب (siz).']]
  }
}]
});
