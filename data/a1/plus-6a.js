/* A1 · 6A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a1-6a', {
tag: 'a1-tamlama', min: 100, sittings: 3,
can: [['Say whose something is', 'أن تقول لمن الشيء'], ['Talk about your relatives', 'أن تتحدث عن أقاربك'], ['Understand shop signs and menus: diş fırçası, mercimek çorbası', 'أن تفهم اللافتات وقوائم الطعام: ‏diş fırçası, mercimek çorbası']],
warm: [
  ['a1-poss', ['suf', 'Onun araba___ yeni.', 'sı', ['ı', 'sı', 'si', 'm'], 'araba + s + ı. Today the owner gets an ending too.', 'araba + s + ı.‎ اليوم يأخذ المالك لاحقة أيضًا.', { stem: 'araba' }]],
  ['a1-poss', ['tr', 'in his room', 'في غرفته', 'odasında|onun odasında']],
  ['a1-di', ['fill', 'Dün teyzemi ___. (ara-, ben)', 'aradım', '-DI', 'ara- + dı + m.', 'ara- + dı + m.']]
],
intro: {
  title: 'Bu kimin?', en: 'Whose is this?', ar: 'لمن هذا؟',
  scene: ['The guests have left Selin’s home. The hall is full of forgotten things.', 'غادر الضيوف بيت سيلين، والمدخل مليء بأشياء منسية.'],
  lines: [
    ['Anne', 'Bu ceket kimin?', 'Whose jacket is this?', 'لمن هذه السترة؟'],
    ['Selin', 'Emre’nin ceketi. Hep unutuyor!', 'It’s Emre’s jacket. He always forgets it!', 'سترة إمره. ينساها دائمًا!'],
    ['Anne', 'Peki bu telefon?', 'And this phone?', 'وهذا الهاتف؟'],
    ['Selin', 'Lina’nın telefonu galiba… Hayır, Lina’nın telefonu siyah. Bu, Yusuf’un.', 'Lina’s phone, I think… No, Lina’s phone is black. This is Yusuf’s.', 'هاتف لينا على ما أظن… لا، هاتف لينا أسود. هذا ليوسف.'],
    ['Anne', 'Mutfakta bir de çay bardağı var, içi dolu!', 'And there is a tea glass in the kitchen, still full!', 'وفي المطبخ كوب شاي مليء أيضًا!'],
    ['Selin', 'O benim çay bardağım anne! Çayımı bitirmedim.', 'That’s my tea glass, Mum! I haven’t finished my tea.', 'هذا كوب شايي يا أمي! لم أنهِ شايي بعد.']
  ],
  notice: [
    ['mc', 'Emre’nin ceketi, Lina’nın telefonu. How many words have an ending?', [['both: the owner and the thing', 'الاثنان: المالك والشيء'], ['only the owner', 'المالك فقط'], ['only the thing', 'الشيء فقط']], 0, 'The two endings hold hands: -nin … -i.', 'اللاحقتان متلازمتان: ‎-nin … -i.', { plain: true, pr: '‏Emre’nin ceketi, Lina’nın telefonu: كم كلمة أخذت لاحقة؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Telefon kimin?', ['Yusuf’un', 'Lina’nın', 'Emre’nin'], 0, '“Bu, Yusuf’un.”', '«Bu, Yusuf’un.»']
  ]
},
rules: [
  { h: ['Two endings: Ali’nin arabası', 'لاحقتان: Ali’nin arabası'],
    p: [['The owner comes first and takes -(n)In. The thing comes second and takes -(s)I, which you know from 4A. Literally: “Ali’s, his car”.', 'المالك أولًا ويأخذ ‎-(n)In، والشيء ثانيًا ويأخذ ‎-(s)I التي تعرفها من 4A. الترتيب عكس العربية: «علي سيارته».']],
    parts: [[[['Ali', 's', 'Ali', 'علي'], ['’nin', 'o', '’s', 'لـ']], 'Ali’s', 'لعلي'], [[['araba', 's', 'car', 'سيارة'], ['s', 'n', 'linking letter', 'حرف وصل'], ['ı', 'o', 'his', 'ـه']], 'his car', 'سيارته'], [[['okul', 's', 'school', 'مدرسة'], ['un', 'o', '’s', 'لـ']], 'of the school (+ kapısı)', 'للمدرسة (+ kapısı)']],
    check: [['mc', 'Ali’s house is …', ['Ali’nin evi', 'Ali evi', 'Ali’nin ev'], 0, 'Both endings.', 'اللاحقتان معًا.', { pr: 'بيت علي هو …', skill: 'both', no: { 'Ali evi': ['The owner needs its ending too.', 'المالك يحتاج إلى لاحقته أيضًا.'], 'Ali’nin ev': ['The thing needs its ending too.', 'الشيء يحتاج إلى لاحقته أيضًا.'] } }]] },
  { h: ['The owner: -ın, -in, -un, -ün', 'المالك: ‎-ın, -in, -un, -ün'],
    p: [['Four vowels by harmony; after a vowel put n: Ayşe’nin, araba-nın. With my, your: annem-in, kardeşin-in.', 'أربع حركات حسب التوافق، وبعد حركة نضع n: ‏Ayşe’nin, araba-nın.‎ ومع «ـي» و«ـك»: ‏annem-in, kardeşin-in.'], ['Asking: Kimin? Whose? Only su is irregular: suyun.', 'للسؤال: ‏Kimin?‎ لمن؟ فقط su شاذة: ‏suyun.']],
    build: { ends: ['ın', 'in', 'un', 'ün', 'nın', 'nin', 'nun', 'nün'], words: [['Can', 'ın'], ['Selin', 'in'], ['Yusuf', 'un'], ['Ayşe', 'nin'], ['Lina', 'nın'], ['okul', 'un'], ['kuzu', 'nun'], ['ütü', 'nün']] },
    check: [['suf', 'Burcu’___ kedisi çok şirin.', 'nun', ['un', 'nun', 'nın', 'yun'], 'Burcu ends in u: n, then un.', 'تنتهي Burcu بـ u: ‏n ثم un.', { stem: 'Burcu', skill: 'owner', hint: ['Two vowels would meet. Which letter helps the owner?', 'ستلتقي حركتان. ما الحرف الذي يساعد المالك؟'], no: { 'yun': ['y is for other endings. The owner takes n.', '‏y للواحق أخرى، والمالك يأخذ n.'] } }]] },
  { h: ['Chains and places', 'السلاسل والأماكن'],
    p: [['You can go on: Ali’nin annesinin evi, the house of Ali’s mother. annesi + n + in, because the third person always asks for n.', 'يمكنك أن تواصل: ‏Ali’nin annesinin evi‎ بيت أم علي. ‏annesi + n + in لأن الغائب يطلب n دائمًا.'], ['With a place: Selin’in odasında, in Selin’s room.', 'مع المكان: ‏Selin’in odasında‎ في غرفة سيلين.']],
    check: [['mc', 'The keys are in my father’s car: Anahtarlar ___.', ['babamın arabasında', 'babam arabasında', 'babamın arabasıda'], 0, 'babam-ın araba-sı-n-da.', 'babam-ın araba-sı-n-da.', { pr: 'المفاتيح في سيارة أبي: ‏Anahtarlar ___.', skill: 'chain', no: { 'babam arabasında': ['That means “my father is in his car”!', 'هذه تعني «أبي في سيارته»!'], 'babamın arabasıda': ['n is missing before -da.', 'ينقص n قبل ‎-da.'] } }]] },
  { h: ['One ending: a kind of thing', 'لاحقة واحدة: نوع من الأشياء'],
    p: [['çay bardağı is not the glass of one certain tea. It is a kind of glass: a tea glass. So the first word stays bare, and only the second takes -(s)I.', '‏çay bardağı ليست كأس شاي معيّن، بل نوع من الأكواب. لذلك تبقى الكلمة الأولى بلا لاحقة وتأخذ الثانية فقط ‎-(s)I.'], ['Signs and menus are full of them: otobüs durağı, diş fırçası, mercimek çorbası, Taksim Meydanı.', 'اللافتات وقوائم الطعام مليئة بها: ‏otobüs durağı, diş fırçası, mercimek çorbası, Taksim Meydanı.']],
    pair: [['Selin’in çantası', 'Selin’s bag: whose?', 'حقيبة سيلين: لمن؟'], ['okul çantası', 'a school bag: what kind?', 'حقيبة مدرسية: أي نوع؟']],
    check: [['mc', 'You order tomato soup: Bir ___, lütfen.', ['domates çorbası', 'domatesin çorbası', 'domates çorba'], 0, 'A kind of soup.', 'نوع من الحساء.', { pr: 'تطلب حساء طماطم: ‏Bir ___, lütfen.', skill: 'kind', no: { 'domatesin çorbası': ['That is the soup that belongs to one tomato!', 'هذا الحساء الذي تملكه حبة طماطم!'], 'domates çorba': ['The second word needs -sı.', 'الكلمة الثانية تحتاج ‎-sı.'] } }]] }
],
graded: [
  { h: ['1. Whose?', '1. لمن؟'], ex: [['Emre’nin telefonu yeni.', 'Emre’s phone is new.', 'هاتف إمره جديد.'], ['Evin kapısı açık.', 'The door of the house is open.', 'باب البيت مفتوح.'], ['Annemin adı Aysel.', 'My mother’s name is Aysel.', 'اسم أمي أيسل.']] },
  { h: ['2. Saying no', '2. النفي'], ex: [['Bu çanta benim değil, Lina’nın.', 'This bag isn’t mine, it’s Lina’s.', 'هذه الحقيبة ليست لي بل للينا.'], ['Otelin havuzu yok.', 'The hotel has no pool.', 'لا يوجد مسبح في الفندق.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Bu kimin?', 'Whose is this?', 'لمن هذا؟'], ['Kardeşinin adı ne?', 'What is your brother’s name?', 'ما اسم أخيك؟'], ['Otobüs durağı nerede?', 'Where is the bus stop?', 'أين موقف الحافلة؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Amcanın işi ne?', 'What does your uncle do?', 'ما عمل عمك؟'], ['— Çiftçi. Onun zeytin bahçesi var.', 'He’s a farmer. He has an olive grove.', 'مزارع. لديه بستان زيتون.'], ['— Ne güzel! Zeytinyağı da yapıyor mu?', 'How nice! Does he make olive oil too?', 'ما أجمل ذلك! هل يصنع زيت الزيتون أيضًا؟']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Halamın kocası kaptan, teyzemin kızı doktor.', 'My father’s sister’s husband is a captain; my mother’s sister’s daughter is a doctor.', 'زوج عمتي قبطان وبنت خالتي طبيبة.'], ['Selin’in odasının penceresi denize bakıyor.', 'The window of Selin’s room looks out on the sea.', 'نافذة غرفة سيلين تطل على البحر.']] }
],
coreNote: ['Learn the family words with a real person.', 'احفظ كلمات العائلة مع شخص حقيقي.'],
core: [
  { h: ['Relatives', 'الأقارب'], w: [['kuzen', [['kuzenimin adı', 'my cousin’s name', 'اسم ابن عمي / خالي']], [['amcamın kızı', 'my uncle’s daughter', 'بنت عمي']]], ['oğul', [['oğlum', 'my son', 'ابني']], [['oğlumun okulu', 'my son’s school', 'مدرسة ابني']]], ['akraba', [['akrabalarım', 'my relatives', 'أقاربي']], [['uzak akraba', 'a distant relative', 'قريب بعيد']]]] },
  { h: ['Character', 'الشخصية'], w: [['cömert', [['çok cömert', 'very generous', 'كريم جدًا']], [['cimri', 'the opposite: stingy', 'العكس: بخيل']]], ['neşeli', [['neşeli bir insan', 'a cheerful person', 'شخص مرح']], [['her zaman neşeli', 'always cheerful', 'مرح دائمًا']]], ['sakin', [['sakin ol!', 'calm down!', 'اهدأ!']], [['sakin bir mahalle', 'a quiet neighbourhood', 'حي هادئ']]]] }
],
extra: [['kimin?', 'whose?', 'لمن؟'], ['galiba', 'I think, probably', 'على ما أظن'], ['peki', 'and; well then', 'طيب، إذن'], ['anahtar', 'key', 'مفتاح'], ['zeytinyağı', 'olive oil', 'زيت الزيتون'], ['börek', 'savoury pastry', 'بورك'], ['takım', 'team', 'فريق'], ['kaptan', 'captain', 'قبطان']],
guided: [
  ['match', [['çay', 'bardağı'], ['diş', 'fırçası'], ['otobüs', 'durağı'], ['yatak', 'odası'], ['doğum', 'günü']], 'Make the names of things.', 'كوّن أسماء الأشياء.'],
  ['suf', 'Kerem’___ dersi bitti.', 'in', ['ın', 'in', 'nin', 'e'], 'Kerem: e, and it ends in a consonant.', 'Kerem: حركة e وتنتهي بحرف ساكن.', { stem: 'Kerem', skill: 'owner', hint: ['Does Kerem end in a vowel?', 'هل تنتهي Kerem بحركة؟'], see: ['Selin’in evi.', 'Selin’s house.', 'بيت سيلين.'], no: { 'e': ['That is “to Kerem”.', 'هذه «إلى كرم».'] } }],
  ['suf', 'Teyze___ evi Bursa’da. (my aunt’s)', 'min', ['m', 'min', 'nin', 'si'], 'teyze-m-in: my aunt, then “of”.', 'teyze-m-in: خالتي ثم «لـ».', { skill: 'owner', stem: 'teyze', hint: ['First “my”, then the owner ending.', '«ـي» أولًا ثم لاحقة المالك.'], see: ['Annemin adı Aysel.', 'My mother’s name is Aysel.', 'اسم أمي أيسل.'], no: { 'm': ['“Teyzem evi” lacks the owner ending.', 'تنقص لاحقة المالك.'], 'nin': ['That is “the aunt’s”. Whose aunt?', 'هذه «للخالة». خالة من؟'], 'si': ['That is “his aunt”.', 'هذه «خالته».'] } }],
  ['mc', 'Şehrin ___ çok kalabalık.', ['merkezi', 'merkez', 'merkezin'], 0, 'Owner şehrin, thing merkez-i.', 'المالك şehrin والشيء merkez-i.', { skill: 'both', hint: ['The owner has its ending. And the thing?', 'المالك أخذ لاحقته. والشيء؟'], no: { 'merkez': ['The thing needs -i.', 'الشيء يحتاج ‎-i.'], 'merkezin': ['That is another owner. Of what?', 'هذا مالك آخر. لأي شيء؟'] } }],
  ['mc', 'Banyoda iki ___ var.', ['diş fırçası', 'dişin fırçası', 'diş fırça'], 0, 'A kind of brush.', 'نوع من الفرش.', { skill: 'kind', hint: ['Whose, or what kind?', 'لمن أم أي نوع؟'], no: { 'dişin fırçası': ['That is the brush of one certain tooth.', 'هذه فرشاة سن معيّن.'], 'diş fırça': ['The second word needs -sı.', 'الكلمة الثانية تحتاج ‎-sı.'] } }],
  ['order', 'Bu kimin şemsiyesi?', 'Whose umbrella is this?', 'لمن هذه المظلة؟', { hint: ['The owner word comes before the thing.', 'كلمة المالك قبل الشيء.'] }],
  ['fill', 'Kedi, Can’ın yatağı___ uyuyor.', 'nda', 'in', 'yatağı + n + da.', 'yatağı + n + da.', { skill: 'chain', hint: ['After “his” one letter comes before -da.', 'بعد «ـه» يأتي حرف قبل ‎-da.'] }],
  ['order', 'Dayımın oğlu üniversitede okuyor.', 'My uncle’s son studies at university.', 'ابن خالي يدرس في الجامعة.', { hint: ['First the owner, then the person, then the rest.', 'المالك أولًا ثم الشخص ثم الباقي.'] }]
],
practice: [
  ['fill', 'Olga’___ çantası çok ağır.', 'nın', 'owner', 'a, and a vowel: -nın.', 'حركة a وتنتهي بحركة: ‎-nın.', { stem: 'Olga', skill: 'owner' }],
  ['fill', 'Köy___ okulu küçük.', 'ün', 'owner', 'köy: ö.', 'köy: حركة ö.', { stem: 'Köy', skill: 'owner' }],
  ['fill', 'Otelin oda___ çok temiz.', 'sı', 'thing', 'oda + s + ı.', 'oda + s + ı.', { stem: 'oda', skill: 'both' }],
  ['do', 'Make one name out of two words (what kind?)', 'كوّن اسمًا واحدًا من الكلمتين (أي نوع؟)', 'balık + çorba', 'balık çorbası', 'Only the second word takes -sı.', 'الكلمة الثانية فقط تأخذ ‎-sı.', { skill: 'kind' }],
  ['do', 'Say whose it is', 'قل لمن هو', 'Mei / bilgisayar', 'Mei’nin bilgisayarı', '-nin … -ı.', '‎-nin … -ı.', { skill: 'both' }],
  ['do', 'Say whose it is', 'قل لمن هو', 'kardeşim / oda', 'kardeşimin odası', '-in … -sı.', '‎-in … -sı.', { skill: 'both' }],
  ['tr', 'Selin’s mother is a tailor.', 'أم سيلين خياطة.', 'Selin’in annesi terzi.', { skill: 'both' }],
  ['tr', 'Where is the bus stop?', 'أين موقف الحافلة؟', 'Otobüs durağı nerede?', { skill: 'kind' }],
  ['fix', 'Ahmet’in anne doktor.', 'Ahmet’in annesi doktor.', 'The thing (or person) needs -si.', 'الشيء (أو الشخص) يحتاج ‎-si.', { skill: 'both' }],
  ['fix', 'Babam telefonu bozuldu.', 'Babamın telefonu bozuldu.', 'The owner needs -ın.', 'المالك يحتاج ‎-ın.', { skill: 'owner' }],
  ['build', 'Emre / abla / araba / kırmızı', 'Emre’nin ablasının arabası kırmızı.', 'Say that the car of Emre’s sister is red.', 'قل إن سيارة أخت إمره حمراء.', { skill: 'chain' }]
],
dictation: [['Bu şemsiye kimin?', 'Whose umbrella is this?', 'لمن هذه المظلة؟'], ['Annemin adı Aysel.', 'My mother’s name is Aysel.', 'اسم أمي أيسل.'], ['Bir mercimek çorbası, lütfen.', 'A lentil soup, please.', 'حساء عدس من فضلك.']],
readMore: [
  ['mc', 'Where does the family’s olive oil come from?', [['from uncle Orhan’s grove in Gemlik', 'من بستان العم أورهان في غمليك'], ['from the market', 'من السوق'], ['from aunt Nur', 'من العمة نور']], 0, 'onun zeytin bahçesi Gemlik’te.', '‏onun zeytin bahçesi Gemlik’te.', { plain: true, pr: 'من أين يأتي زيت الزيتون للعائلة؟', ask: ['Detail', 'تفصيل'] }],
  ['mc', 'Which word means “the husband of an aunt or a sister”?', ['enişte', 'yenge', 'amca'], 0, 'Selin eniştesini çok seviyor.', '‏Selin eniştesini çok seviyor.', { pr: 'أي كلمة تعني «زوج العمة أو الخالة أو الأخت»؟', ask: ['Word in context', 'كلمة في سياقها'] }]
],
summary: { task: ['Close the text and write three facts about Selin’s family with “-nin … -si”.', 'أغلق النص واكتب ثلاث معلومات عن عائلة سيلين باستخدام ‎«-nin … -si».'], model: 'Selin’in babası emekli öğretmen. Annesinin terzi dükkânı var. Amcasının zeytin bahçesi Gemlik’te.' },
mission: { title: ['My family tree', 'شجرة عائلتي'], task: ['Draw your family tree on paper, then explain it aloud with your finger on each name.', 'ارسم شجرة عائلتك على ورقة ثم اشرحها بصوت عالٍ وإصبعك على كل اسم.'],
  steps: [['Your mother’s side: two people', 'جهة الأم: شخصان'], ['Your father’s side: two people', 'جهة الأب: شخصان'], ['What does each one do?', 'ما عمل كل منهم؟'], ['One thing that belongs to one of them', 'شيء يملكه أحدهم'], ['Who is the funniest, and why?', 'من المرح بينهم ولماذا؟']],
  model: 'Bu annemin kardeşi, yani dayım. Dayımın işi şoförlük. Onun oğlu benim en iyi arkadaşım. Bu da babamın kız kardeşi, halam. Halamın evi köyde, bahçesinde tavuklar var. Halamın kocası çok komik, her zaman fıkra anlatıyor!' },
aloud: ['Bu kimin telefonu?', 'Kardeşimin adı Can.', 'Otobüs durağı nerede?', 'Teyzemin kızı doktor.'],
auto: { min: 30, need: [['any', 1, 'annemin|babamın|teyzemin|halamın|amcamın|dayımın|kuzenimin|kardeşimin|dedemin|ablamın|ağabeyimin', 'owners: annemin …', 'مالكون: ‏annemin …']] },
slips: [
  { who: 'ar', bad: 'araba Ali', good: 'Ali’nin arabası', why: ['The owner comes first, and both words take an ending.', 'في العربية «سيارة علي»، وفي التركية المالك أولًا والكلمتان تأخذان لاحقة.'] },
  { who: 'en', bad: 'Ali’nin araba', good: 'Ali’nin arabası', why: ['The thing needs its ending too.', 'الشيء يحتاج إلى لاحقته أيضًا.'] },
  { who: 'all', bad: 'yatağın odası', good: 'yatak odası', why: ['A kind of room: only one ending.', 'نوع من الغرف: لاحقة واحدة فقط.'] },
  { who: 'all', bad: 'Ayşe’in evi', good: 'Ayşe’nin evi', why: ['After a vowel n.', 'بعد حركة نضع n.'] }
],
test: [
  ['suf', 'Hoca’___ şakaları çok komik.', 'nın', ['ın', 'nın', 'nin', 'ya'], 'Hoca ends in a: -nın.', 'تنتهي Hoca بـ a: ‎-nın.', { stem: 'Hoca', skill: 'owner', no: { 'ya': ['That is “to the Hoca”.', 'هذه «إلى الخوجة».'] } }],
  ['suf', 'Müze___ kapısı kapalı.', 'nin', ['in', 'nin', 'nün', 'ye'], 'müze ends in e: -nin.', 'تنتهي müze بـ e: ‎-nin.', { stem: 'Müze', skill: 'owner', no: { 'ye': ['That is “to the museum”.', 'هذه «إلى المتحف».'] } }],
  ['fill', 'Türkiye’nin başkent___ Ankara.', 'i', 'thing', 'başkent + i.', 'başkent + i.', { stem: 'başkent', skill: 'both' }],
  ['mc', 'Bana bir ___ al, lütfen. Dişim ağrıyor.', ['diş fırçası', 'dişin fırçası', 'diş fırça'], 0, 'A kind of brush.', 'نوع من الفرش.', { skill: 'kind' }],
  ['mc', 'Selin ___ oturuyor.', ['halasının evinde', 'halası evinde', 'halasının evide'], 0, 'hala-sı-n-ın ev-i-n-de.', 'hala-sı-n-ın ev-i-n-de.', { skill: 'chain' }],
  ['do', 'Make one name out of two words (what kind?)', 'كوّن اسمًا واحدًا من الكلمتين (أي نوع؟)', 'güneş + gözlük', 'güneş gözlüğü', 'gözlük → gözlüğü.', 'gözlük → gözlüğü.', { skill: 'kind' }],
  ['tr', 'Yusuf’s sister', 'أخت يوسف', 'Yusuf’un kız kardeşi|Yusuf’un ablası', { skill: 'both' }],
  ['tr', 'What is your teacher’s name? (sen)', 'ما اسم معلمك؟', 'Öğretmeninin adı ne?|Senin öğretmeninin adı ne?', { skill: 'chain' }],
  ['fix', 'Bu Kemal şapkası.', 'Bu Kemal’in şapkası.', 'The owner needs -in.', 'المالك يحتاج ‎-in.', { skill: 'owner' }],
  ['fix', 'Çocuğun oda dağınık.', 'Çocuğun odası dağınık.', 'The thing needs -sı.', 'الشيء يحتاج ‎-sı.', { skill: 'both' }]
],
recall: [['Whose is this?', 'لمن هذا؟', 'Bu kimin?'], ['Selin’s house', 'بيت سيلين', 'Selin’in evi'], ['my mother’s name', 'اسم أمي', 'annemin adı'], ['a tea glass', 'كوب شاي', 'çay bardağı'], ['bus stop', 'موقف حافلات', 'otobüs durağı'], ['in my father’s car', 'في سيارة أبي', 'babamın arabasında'], ['my uncle’s daughter (mother’s side)', 'بنت خالي', 'dayımın kızı']],
skills: { both: ['two endings', 'لاحقتان'], owner: ['the owner’s ending', 'لاحقة المالك'], chain: ['chains and places', 'السلاسل والأماكن'], kind: ['kinds of things', 'أنواع الأشياء'] }
});
