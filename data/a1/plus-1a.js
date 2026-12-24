/* A1 · 1A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('a1-1a', {
min: 110, sittings: 4,
can: [
  ['Greet people and say goodbye with the right phrase for the moment', 'أن تحيي الناس وتودعهم بالعبارة المناسبة للموقف'],
  ['Say your name and where you are from', 'أن تذكر اسمك وبلدك'],
  ['Choose between sen and siz, so that you sound polite', 'أن تختار بين sen و siz فتبدو مهذبًا'],
  ['Answer the wishes you hear every day, such as geçmiş olsun and afiyet olsun', 'أن تفهم الأمنيات اليومية مثل ‏geçmiş olsun و afiyet olsun وترد عليها']
],
intro: {
  title: 'İlk ders', en: 'The first lesson', ar: 'الدرس الأول',
  scene: ['Omar comes to his first Turkish lesson. He meets the teacher, Zeynep Hanım, and then a student, Selin.', 'يأتي عمر إلى أول درس تركية. يتعرف على المعلمة زينب هانم، ثم على طالبة اسمها سيلين.'],
  lines: [
    ['Zeynep Hanım', 'Günaydın! Hoş geldiniz.', 'Good morning! Welcome.', 'صباح الخير! أهلًا بك.'],
    ['Omar', 'Hoş bulduk.', 'Thank you.', 'أهلًا بكِ.'],
    ['Zeynep Hanım', 'Adınız ne?', 'What is your name?', 'ما اسمك؟'],
    ['Omar', 'Benim adım Omar.', 'My name is Omar.', 'اسمي عمر.'],
    ['Zeynep Hanım', 'Memnun oldum. Nerelisiniz?', 'Nice to meet you. Where are you from?', 'تشرفت بك. من أين أنت؟'],
    ['Omar', 'Suriyeliyim.', 'I am from Syria.', 'أنا من سوريا.'],
    ['Selin', 'Merhaba, ben Selin. Senin adın ne?', 'Hello, I’m Selin. What’s your name?', 'مرحبًا، أنا سيلين. ما اسمك؟'],
    ['Omar', 'Omar. Memnun oldum. Nasılsın?', 'Omar. Nice to meet you. How are you?', 'عمر. تشرفت بك. كيف حالك؟'],
    ['Selin', 'İyiyim, teşekkürler. Sen nasılsın?', 'I’m fine, thanks. How are you?', 'بخير، شكرًا. وأنت كيف حالك؟']
  ],
  notice: [
    ['a1-sen-siz', ['mc', 'The teacher says “Adınız ne?”, Selin says “Senin adın ne?”. Why is it different?', [['The teacher is being polite to an adult she does not know', 'المعلمة تخاطب بأدب شخصًا بالغًا لا تعرفه'], ['The teacher speaks to two people', 'المعلمة تخاطب شخصين'], ['Selin makes a mistake', 'سيلين تخطئ']], 0, 'One question, two ways to say “you”. This is the main idea of the lesson.', 'سؤال واحد وطريقتان لقول «أنت». هذه هي الفكرة الرئيسية في الدرس.', { plain: true, ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'], pr: 'تقول المعلمة \u200e“Adınız ne?”\u200e وتقول سيلين \u200e“Senin adın ne?”\u200e. لماذا يختلفان؟' }]],
    ['a1-sen-siz', ['mc', '— Hoş geldiniz! — ___', ['Hoş bulduk.', 'Rica ederim.', 'Güle güle.'], 0, 'Omar’s answer. These two always go together.', 'هذا جواب عمر. العبارتان متلازمتان دائمًا.', { no: { 'Rica ederim.': ['That answers “thank you”.', 'هذا رد على «شكرًا».'], 'Güle güle.': ['That means goodbye.', 'هذه تعني مع السلامة.'] } }]],
    ['a1-sen-siz', ['mc', 'Omar nereli?', ['Suriyeli', 'Mısırlı', 'Türk'], 0, '“Suriyeliyim.”', '«Suriyeliyim.»']]
  ]
},
rules: [
  {
    h: ['Phrases that come in pairs', 'عبارات تأتي أزواجًا'],
    p: [
      ['Many Turkish greetings have one fixed answer. Learn the two together, as one small conversation.', 'لكثير من التحيات التركية جواب ثابت. احفظ العبارتين معًا كأنهما محادثة صغيرة.'],
      ['There are two goodbyes. The person who leaves says Hoşça kal. The person who stays says Güle güle. When both leave, say Görüşürüz.', 'هناك وداعان: من يغادر يقول Hoşça kal، ومن يبقى يقول Güle güle. وإذا غادر الاثنان فقل Görüşürüz.']
    ],
    table: { head: ['You hear', 'You answer'], rows: [['Hoş geldin! · Hoş geldiniz!', 'Hoş bulduk!'], ['Teşekkürler!', 'Rica ederim.'], ['Memnun oldum.', 'Ben de memnun oldum.'], ['Nasılsın?', 'İyiyim, teşekkürler. Sen nasılsın?'], ['Hoşça kal!', 'Güle güle!']] },
    check: [['a1-sen-siz', ['mc', 'You are leaving your friend’s flat. You say: …', ['Hoşça kal!', 'Güle güle!', 'Hoş geldin!'], 0, 'You leave, so Hoşça kal. Your friend at the door answers Güle güle.', 'أنت تغادر فتقول Hoşça kal، وصديقك عند الباب يجيب Güle güle.', { pr: 'أنت تغادر شقة صديقك فتقول: …', skill: 'pairs', no: { 'Güle güle!': ['That is what the person who stays says. Who is leaving?', 'هذه يقولها من يبقى. من الذي يغادر؟'], 'Hoş geldin!': ['That is for someone who arrives.', 'هذه لمن يصل.'] } }]]]
  },
  {
    h: ['Sen or siz?', 'sen أم siz؟'],
    p: [
      ['Say sen to a friend, a child, someone in your family, or a student of your age. Say siz to a teacher, an older person, a clerk, a shopkeeper or anyone you do not know.', 'قل sen لصديق أو طفل أو أحد أفراد العائلة أو طالب في عمرك. وقل siz لمعلم أو شخص أكبر سنًا أو موظف أو بائع أو أي شخص لا تعرفه.'],
      ['Siz is also the plural: you say siz to two or more people, friends included.', 'و siz هي الجمع أيضًا: نقولها لشخصين أو أكثر، حتى للأصدقاء.'],
      ['Not sure? Say siz. People will tell you when sen is fine: “Bana sen diyebilirsin.”', 'لست متأكدًا؟ قل siz. وسيخبرك الناس متى تكون sen مناسبة.']
    ],
    pair: [['sen', 'one person you are close to', 'شخص واحد قريب منك'], ['siz', 'one person you respect or do not know, or several people', 'شخص تحترمه أو لا تعرفه، أو عدة أشخاص']],
    check: [['a1-sen-siz', ['mc', 'Which one takes siz?', [['a clerk at the bank', 'موظفة في البنك'], ['your little brother', 'أخوك الصغير'], ['your classmate Ali', 'زميلك علي']], 0, 'You do not know the clerk, so be polite.', 'أنت لا تعرف الموظفة، فكن مهذبًا.', { plain: true, pr: 'مع من تستخدم siz؟', skill: 'who' }]]]
  },
  {
    h: ['The ending changes too', 'اللاحقة تتغير أيضًا'],
    p: [
      ['In Turkish the word “you” is often left out, because the ending already says it: -sın for sen, -sınız for siz.', 'في التركية كثيرًا ما نحذف كلمة «أنت» لأن اللاحقة تدل عليها: ‎-sın مع sen و ‎-sınız مع siz.'],
      ['Keep the two apart: sen goes with nasılsın, siz goes with nasılsınız. Never mix them in one sentence.', 'لا تخلط بينهما: sen مع nasılsın، و siz مع nasılsınız.']
    ],
    parts: [
      [[['nasıl', 's', 'how', 'كيف'], ['sın', 'e', 'you (sen)', 'أنتَ / أنتِ']], 'how are you? (a friend)', 'كيف حالك؟ (لصديق)'],
      [[['nasıl', 's', 'how', 'كيف'], ['sınız', 'e', 'you (siz)', 'حضرتك']], 'how are you? (polite)', 'كيف حال حضرتك؟']
    ],
    table: { head: ['', 'sen', 'siz'], rows: [['name', 'Senin adın ne?', 'Sizin adınız ne?'], ['how are you', 'Nasılsın?', 'Nasılsınız?'], ['from where', 'Nerelisin?', 'Nerelisiniz?'], ['welcome', 'Hoş geldin!', 'Hoş geldiniz!']] },
    check: [['a1-sen-siz', ['mc', 'Your old neighbour Ahmet Bey opens the door. You ask: …', ['Nasılsınız?', 'Nasılsın?', 'Nasıl?'], 0, 'He is older, and you call him Bey: siz.', 'هو أكبر منك وتناديه Bey، إذن siz.', { pr: 'يفتح لك جارك المسن أحمد بيه الباب فتسأله: …', skill: 'who', no: { 'Nasılsın?': ['That is for a friend. He is older than you.', 'هذه لصديق، وهو أكبر منك سنًا.'], 'Nasıl?': ['That only means “how?”. The ending for “you” is missing.', 'هذه تعني «كيف؟» فقط. تنقصها لاحقة «أنت».'] } }]]]
  },
  {
    h: ['Where from? -lI', 'من أين؟ اللاحقة ‎-lI'],
    p: [
      ['Add -lı, -li, -lu or -lü to a country or a city, and you get a person from there. English changes the word (Egypt, Egyptian); Turkish only adds the ending.', 'أضف ‎-lı أو ‎-li أو ‎-lu أو ‎-lü إلى اسم البلد أو المدينة لتحصل على شخص من هناك. وهي تشبه ياء النسبة في العربية: مصر، مصري.'],
      ['Look at the last vowel of the name and copy it: after a or ı write ı, after e or i write i, after o or u write u, after ö or ü write ü. Lesson 1B explains why.', 'انظر إلى آخر حركة في الاسم: بعد a أو ı نكتب ı، وبعد e أو i نكتب i، وبعد o أو u نكتب u، وبعد ö أو ü نكتب ü. ويشرح الدرس 1B السبب.']
    ],
    parts: [
      [[['Mısır', 's', 'Egypt', 'مصر'], ['lı', 'c', 'from', 'من']], 'Egyptian', 'مصري'],
      [[['Ürdün', 's', 'Jordan', 'الأردن'], ['lü', 'c', 'from', 'من']], 'Jordanian', 'أردني'],
      [[['İstanbul', 's', 'İstanbul', 'إسطنبول'], ['lu', 'c', 'from', 'من']], 'from İstanbul', 'إسطنبولي']
    ],
    build: { ends: ['lı', 'li', 'lu', 'lü'], words: [['Suriye', 'li'], ['Irak', 'lı'], ['Ürdün', 'lü'], ['Tunus', 'lu'], ['Filistin', 'li'], ['Fas', 'lı'], ['Lübnan', 'lı'], ['Cezayir', 'li'], ['Kore', 'li'], ['İstanbul', 'lu'], ['Türkiye', 'li']] },
    check: [['a1-sen-siz', ['suf', 'Aisha Malezya___.', 'lı', ['lı', 'li', 'lu', 'lü'], 'Malezya: the last vowel is a.', 'Malezya: آخر حركة a.', { stem: 'Malezya', skill: 'li', hint: ['What is the last vowel of Malezya?', 'ما آخر حركة في Malezya؟'] }]]]
  },
  {
    h: ['I am from …', 'أنا من …'],
    p: [
      ['To say “I am”, add -yım, -yim, -yum or -yüm after -lI. The vowel is the same as before: Ürdünlüyüm.', 'لقول «أنا …» أضف ‎-yım أو ‎-yim أو ‎-yum أو ‎-yüm بعد ‎-lI، بالحركة نفسها: ‏Ürdünlüyüm.'],
      ['For he or she you add nothing: Mei Çinli. Learn your own sentence by heart now; lesson 2C teaches all the persons.', 'مع «هو» أو «هي» لا نضيف شيئًا: ‏Mei Çinli.‎ احفظ جملتك الخاصة الآن، والدرس 2C يعلّم كل الضمائر.']
    ],
    parts: [
      [[['Suriye', 's', 'Syria', 'سوريا'], ['li', 'c', 'from', 'من'], ['y', 'n', 'linking letter', 'حرف وصل'], ['im', 'e', 'I am', 'أنا']], 'I am Syrian', 'أنا سوري'],
      [[['Tunus', 's', 'Tunisia', 'تونس'], ['lu', 'c', 'from', 'من'], ['y', 'n', 'linking letter', 'حرف وصل'], ['um', 'e', 'I am', 'أنا']], 'I am Tunisian', 'أنا تونسي']
    ],
    check: [['a1-sen-siz', ['mc', 'Bilal is from Iraq. He says: …', ['Iraklıyım.', 'Iraklı.', 'Irakım.'], 0, 'Irak + lı + y + ım.', 'Irak + lı + y + ım.', { pr: 'بلال من العراق فيقول: …', skill: 'iam', no: { 'Iraklı.': ['That is what you say about him: he is Iraqi. He speaks about himself.', 'هذا ما تقوله أنت عنه: هو عراقي. لكنه يتحدث عن نفسه.'], 'Irakım.': ['This says “I am Iraq”. What makes a person from a country?', 'هذه تعني «أنا العراق». ما الذي يحوّل البلد إلى شخص منه؟'] } }]]]
  },
  {
    h: ['Nations with their own word', 'جنسيات لها كلمة خاصة'],
    p: [
      ['Some peoples have a name of their own and take no -lI: Türk, Arap, Alman, Rus, İngiliz, İspanyol, Yunan. The country is a different word: Rusya, Almanya.', 'لبعض الشعوب اسم خاص لا نضيف إليه ‎-lI: ‏Türk, Arap, Alman, Rus, İngiliz, İspanyol, Yunan.‎ أما البلد فكلمة أخرى: ‏Rusya, Almanya.'],
      ['About yourself: Türküm, Almanım, Arabım. The p of Arap becomes b before a vowel.', 'عن نفسك: ‏Türküm, Almanım, Arabım.‎ يتحول p في Arap إلى b قبل الحركة.']
    ],
    table: { head: ['Country', 'Person'], rows: [['Türkiye', 'Türk'], ['Almanya', 'Alman'], ['Rusya', 'Rus'], ['İngiltere', 'İngiliz'], ['Çin', 'Çinli'], ['Mısır', 'Mısırlı']] },
    check: [['a1-sen-siz', ['mc', 'Olga is from Russia. Olga …', ['Rus.', 'Ruslu.', 'Rusya.'], 0, 'Rus is the word for the person.', '‏Rus هي كلمة الشخص.', { pr: 'أولغا من روسيا. ‏Olga …', skill: 'nation', no: { 'Ruslu.': ['Rus is already a person, so no -lu.', '‏Rus تدل على الشخص أصلًا، فلا نضيف ‎-lu.'], 'Rusya.': ['Rusya is the country.', '‏Rusya هي البلد.'] } }]]]
  }
],
graded: [
  { h: ['1. Introducing yourself', '1. التعريف بالنفس'], ex: [['Merhaba, ben Omar.', 'Hello, I’m Omar.', 'مرحبًا، أنا عمر.'], ['Benim adım Lina.', 'My name is Lina.', 'اسمي لينا.'], ['Mısırlıyım.', 'I am from Egypt.', 'أنا من مصر.'], ['Memnun oldum.', 'Nice to meet you.', 'تشرفت بك.']] },
  { h: ['2. Saying no (değil: more in lesson 1C)', '2. النفي (değil: المزيد في الدرس 1C)'], ex: [['Mei Koreli değil, Çinli.', 'Mei isn’t Korean, she’s Chinese.', 'مي ليست كورية بل صينية.'], ['Hayır, ben Türk değilim.', 'No, I’m not Turkish.', 'لا، لست تركيًا.'], ['Adım Ömer değil, Omar.', 'My name isn’t Ömer, it’s Omar.', 'اسمي ليس Ömer بل Omar.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Senin adın ne?', 'What is your name? (sen)', 'ما اسمك؟ (sen)'], ['Sizin adınız ne?', 'What is your name? (siz)', 'ما اسم حضرتك؟ (siz)'], ['Nerelisin?', 'Where are you from?', 'من أين أنت؟'], ['Sen Türk müsün?', 'Are you Turkish?', 'هل أنت تركي؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— İyi günler, hoş geldiniz.', 'Good day, welcome.', 'نهارك سعيد، أهلًا بك.'], ['— Hoş bulduk. Nasılsınız?', 'Thank you. How are you?', 'أهلًا بك. كيف حالك؟'], ['— İyiyim, teşekkür ederim. Siz nasılsınız?', 'I’m fine, thank you. How are you?', 'بخير، شكرًا. كيف حالك أنت؟'], ['— Ben de iyiyim.', 'I’m fine too.', 'أنا بخير أيضًا.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Benim adım Yusuf, Ürdünlüyüm ve öğrenciyim.', 'My name is Yusuf, I’m from Jordan and I’m a student.', 'اسمي يوسف، أنا من الأردن وأنا طالب.'], ['Bu Selin, benim arkadaşım; Selin Türk.', 'This is Selin, my friend; Selin is Turkish.', 'هذه سيلين صديقتي، وهي تركية.'], ['Ben İstanbulluyum ama annem Bursalı.', 'I’m from İstanbul, but my mother is from Bursa.', 'أنا من إسطنبول لكن أمي من بورصة.']] }
],
later: ['Öğrenciyim. (I’m a student.) Doktorum. (I’m a doctor.) Learn the one you need as one phrase; lesson 2C explains it.', '‏Öğrenciyim‎ (أنا طالب). ‏Doktorum‎ (أنا طبيب). احفظ العبارة التي تحتاجها كما هي، ويشرحها الدرس 2C.', [['öğrenci', 's', 'student', 'طالب'], ['y', 'n', 'linking letter', 'حرف وصل'], ['im', 'e', 'I am', 'أنا']]],
coreNote: ['Read each phrase aloud with its partner.', 'اقرأ كل عبارة بصوت عالٍ مع ما يرافقها.'],
core: [
  { h: ['Meeting and leaving', 'اللقاء والوداع'], w: [
    ['Hoş geldin.', [['Hoş geldiniz.', 'Welcome. (siz)', 'أهلًا بحضرتك.']], [['Hoş bulduk.', 'the answer', 'الجواب']]],
    ['Görüşürüz.', [['Yarın görüşürüz.', 'See you tomorrow.', 'إلى اللقاء غدًا.']], [['Akşam görüşürüz.', 'See you this evening.', 'نلتقي مساءً.']]],
    ['Affedersiniz.', [['Affedersiniz, …', 'before a question to a stranger', 'قبل سؤال شخص لا تعرفه']], [['Özür dilerim.', 'after you did something wrong', 'بعد أن تخطئ']]]] },
  { h: ['Wishes you hear every day', 'أمنيات تسمعها كل يوم'], w: [
    ['Geçmiş olsun.', [['Çok geçmiş olsun!', 'when somebody is ill or had an accident', 'عند مرض شخص أو بعد حادث']], [['Teşekkür ederim.', 'the answer', 'الجواب']]],
    ['Afiyet olsun.', [['Afiyet olsun!', 'before, during or after a meal', 'قبل الطعام أو أثناءه أو بعده']], [['Teşekkürler, size de.', 'thanks, you too', 'شكرًا، ولك أيضًا']]],
    ['Bol şanslar.', [['Bol şanslar!', 'before an exam or a match', 'قبل امتحان أو مباراة']], [['Teşekkürler!', 'the answer', 'الجواب']]]] },
  { h: ['People', 'الناس'], w: [
    ['bey', [['Murat Bey', 'after a man’s first name', 'بعد الاسم الأول للرجل']], [['Beyefendi!', 'Sir!', 'يا سيدي!']]],
    ['hanım', [['Zeynep Hanım', 'after a woman’s first name', 'بعد الاسم الأول للمرأة']], [['Hanımefendi!', 'Madam!', 'يا سيدتي!']]],
    ['öğrenci', [['öğrenciyim', 'I am a student', 'أنا طالب']], [['iyi bir öğrenci', 'a good student', 'طالب جيد']]],
    ['yabancı', [['yabancıyım', 'I am a foreigner', 'أنا أجنبي']], [['yabancı öğrenci', 'a foreign student', 'طالب أجنبي']]]] }
],
extra: [['ben', 'I', 'أنا'], ['sen', 'you (one friend)', 'أنتَ / أنتِ'], ['siz', 'you (polite or plural)', 'حضرتك / أنتم'], ['benim adım', 'my name', 'اسمي'], ['nerelisin?', 'where are you from?', 'من أين أنت؟'], ['nasılsın?', 'how are you?', 'كيف حالك؟'], ['iyiyim', 'I’m fine', 'أنا بخير'], ['de / da', 'too, also', 'أيضًا'], ['evet, hayır', 'yes, no', 'نعم، لا'], ['ve, ama', 'and, but', 'و، لكن'], ['bu', 'this', 'هذا / هذه']],
sets: [
  { h: ['Greetings and wishes', 'التحيات والأمنيات'], from: 'Merhaba.', to: 'Çok yaşa.', tip: ['Start here. You will use these today.', 'ابدأ بهذه، ستستخدمها اليوم.'] },
  { h: ['People', 'الناس'], from: 'arkadaş', to: 'millet', tip: ['For the second sitting.', 'للجلسة الثانية.'] },
  { h: ['Jobs', 'المهن'], from: 'iş', to: 'turist', tip: ['For the third sitting. Learn your own job first.', 'للجلسة الثالثة. تعلّم مهنتك أولًا.'] },
  { h: ['Countries and nationalities', 'البلدان والجنسيات'], from: 'Türkiye', to: 'Yunan', opt: true, tip: ['A list to look things up in. Learn your own country and those of your friends; the rest will come with time.', 'قائمة للرجوع إليها. تعلّم بلدك وبلدان أصدقائك، والباقي يأتي مع الوقت.'] }
],
guided: [
  ['a1-sen-siz', ['match', [['Hoş geldiniz!', 'Hoş bulduk!'], ['Teşekkürler!', 'Rica ederim.'], ['Hoşça kal!', 'Güle güle!'], ['Nasılsınız?', 'İyiyim, siz?'], ['Senin adın ne?', 'Benim adım Lina.']], 'Match what you hear with the answer.', 'صل ما تسمعه بالجواب.']],
  ['a1-sen-siz', ['mc', 'Selin has a cold. You say: …', ['Geçmiş olsun!', 'Afiyet olsun!', 'Tebrikler!'], 0, 'Geçmiş olsun: may it pass.', '‏Geçmiş olsun: سلامتك.', { pr: 'سيلين مصابة بالزكام فتقول لها: …', skill: 'pairs', hint: ['Is it a meal, a success or an illness?', 'هل هو طعام أم نجاح أم مرض؟'], no: { 'Afiyet olsun!': ['That is for a meal.', 'هذه للطعام.'], 'Tebrikler!': ['That is “congratulations”.', 'هذه تعني «مبارك».'] } }]],
  ['a1-sen-siz', ['mc', 'You meet a boy of seven. You ask: …', ['Senin adın ne?', 'Sizin adınız ne?', 'Benim adım ne?'], 0, 'A child: sen.', 'طفل، إذن sen.', { pr: 'تقابل ولدًا عمره سبع سنوات فتسأله: …', skill: 'who', hint: ['Do you say sen or siz to a child?', 'هل تقول للطفل sen أم siz؟'], no: { 'Sizin adınız ne?': ['Too formal for a child.', 'رسمية جدًا لطفل.'], 'Benim adım ne?': ['That asks “What is my name?”', 'هذه تعني «ما اسمي أنا؟»'] } }]],
  ['a1-sen-siz', ['suf', 'Sarah Lübnan___.', 'lı', ['lı', 'li', 'lu', 'lü'], 'Lübnan: the ü does not matter, the last vowel is a.', 'Lübnan: لا أهمية لـ ü، فآخر حركة هي a.', { stem: 'Lübnan', skill: 'li', hint: ['There are two vowels. Which one comes last?', 'هناك حركتان. أيهما الأخيرة؟'], see: ['Hasan Mısırlı.', 'Hasan is Egyptian.', 'حسن مصري.'] }]],
  ['a1-sen-siz', ['suf', 'Karim Tunus___.', 'lu', ['lı', 'li', 'lu', 'lü'], 'Tunus: the last vowel is u.', 'Tunus: آخر حركة u.', { stem: 'Tunus', skill: 'li', hint: ['Say the last vowel aloud and keep your lips round.', 'قل آخر حركة بصوت عالٍ وأبقِ شفتيك مدورتين.'], see: ['Selin İstanbullu.', 'Selin is from İstanbul.', 'سيلين من إسطنبول.'] }]],
  ['a1-sen-siz', ['order', 'Benim adım Yusuf, senin adın ne?', 'My name is Yusuf, what is yours?', 'اسمي يوسف، ما اسمك؟', { hint: ['ne, “what”, comes at the end of the question.', 'تأتي ne «ما» في آخر السؤال.'] }]],
  ['a1-sen-siz', ['fill', 'İyi günler Zeynep Hanım, nasıl___?', 'sınız', 'ending', 'You call her Hanım, so siz: nasılsınız.', 'تناديها Hanım إذن siz: ‏nasılsınız.', { skill: 'who', hint: ['Would you say sen to someone you call Hanım?', 'هل تقول sen لمن تناديها Hanım؟'], no: { 'sın': ['Nasılsın is for a friend. You call her Hanım.', '‏Nasılsın لصديق، وأنت تناديها Hanım.'] } }]],
  ['a1-sen-siz', ['fill', 'Ben Suriyeli___.', 'yim', '“I am”', 'Suriyeli ends in i, so -yim.', 'تنتهي Suriyeli بـ i إذن ‎-yim.', { skill: 'iam', hint: ['Two vowels cannot meet. Which letter links them?', 'لا تلتقي حركتان. ما الحرف الذي يصل بينهما؟'] }]],
  ['a1-sen-siz', ['mc', 'Martin is from Germany. Martin …', ['Alman.', 'Almanyalı.', 'Almanya.'], 0, 'Alman is the word for the person.', '‏Alman هي كلمة الشخص.', { pr: 'مارتن من ألمانيا. ‏Martin …', skill: 'nation', hint: ['Is there a special word for the people of this country?', 'هل توجد كلمة خاصة لشعب هذا البلد؟'], no: { 'Almanyalı.': ['You may hear it for Turks who live in Germany, but a German is Alman.', 'قد تسمعها للأتراك المقيمين في ألمانيا، أما الألماني فهو Alman.'], 'Almanya.': ['That is the country.', 'هذا هو البلد.'] } }]],
  ['a1-sen-siz', ['order', 'Ben de memnun oldum.', 'Nice to meet you too.', 'وأنا أيضًا تشرفت بك.', { hint: ['“Too” comes right after ben.', 'تأتي «أيضًا» بعد ben مباشرة.'] }]]
],
practice: [
  ['a1-sen-siz', ['fill', '— Hoş geldin! — Hoş ___!', 'bulduk', 'the answer', 'Hoş geldin and Hoş bulduk belong together.', '‏Hoş geldin و Hoş bulduk متلازمتان.', { skill: 'pairs' }]],
  ['a1-sen-siz', ['fill', '— Çok teşekkürler! — ___ ederim.', 'Rica', 'you’re welcome', 'Rica ederim: you’re welcome.', '‏Rica ederim: عفوًا.', { skill: 'pairs' }]],
  ['a1-sen-siz', ['fill', 'Hana Irak___.', 'lı', 'from', 'Irak: last vowel a.', 'Irak: آخر حركة a.', { stem: 'Irak', skill: 'li' }]],
  ['a1-sen-siz', ['fill', 'Ben Filistin___.', 'liyim', 'I am from', 'Filistin + li + y + im.', 'Filistin + li + y + im.', { skill: 'iam', no: { 'li': ['That is “he is Palestinian”. You speak about yourself.', 'هذه تعني «هو فلسطيني». أنت تتحدث عن نفسك.'] } }]],
  ['a1-sen-siz', ['do', 'Say it politely, with siz', 'قلها بأدب مع siz', 'Nerelisin?', 'Nerelisiniz?|Siz nerelisiniz?', 'sen: -sin, siz: -siniz.', '‏sen: ‎-sin، ‏siz: ‎-siniz.', { skill: 'who' }]],
  ['a1-sen-siz', ['do', 'Say it to a friend, with sen', 'قلها لصديق مع sen', 'Adınız ne?', 'Adın ne?|Senin adın ne?', 'sen: adın, siz: adınız.', '‏sen: adın، ‏siz: adınız.', { skill: 'who' }]],
  ['a1-sen-siz', ['tr', 'I am from Jordan.', 'أنا من الأردن.', 'Ürdünlüyüm.|Ben Ürdünlüyüm.', { skill: 'iam' }]],
  ['a1-sen-siz', ['tr', 'My name is Ali.', 'اسمي علي.', 'Benim adım Ali.|Adım Ali.', { skill: 'iam' }]],
  ['a1-sen-siz', ['fix', 'Omar Bey, nasılsın?', 'Omar Bey, nasılsınız?', 'Bey goes with siz.', '‏Bey تأتي مع siz.', { skill: 'who' }]],
  ['a1-sen-siz', ['fix', 'Ben Kore.', 'Ben Koreliyim.', 'Country + li + yim.', 'البلد + li + yim.', { skill: 'iam' }]],
  ['a1-sen-siz', ['build', 'ben / Mısır', 'Ben Mısırlıyım.|Mısırlıyım.', 'Say where you are from.', 'قل من أين أنت.', { skill: 'iam' }]],
  ['a1-sen-siz', ['mc', 'Your friend goes home and says “Hoşça kal!”. You stay and answer: …', ['Güle güle!', 'Hoşça kal!', 'Hoş bulduk!'], 0, 'The one who stays says Güle güle.', 'من يبقى يقول Güle güle.', { pr: 'يعود صديقك إلى بيته ويقول \u200e“Hoşça kal!”\u200e وأنت باقٍ فتجيب: …', skill: 'pairs', no: { 'Hoşça kal!': ['You are not leaving.', 'أنت لا تغادر.'], 'Hoş bulduk!': ['That answers Hoş geldin.', 'هذا جواب Hoş geldin.'] } }]]
],
dictation: [['Merhaba, ben Selin.', 'Hello, I’m Selin.', 'مرحبًا، أنا سيلين.'], ['Senin adın ne?', 'What is your name?', 'ما اسمك؟'], ['Memnun oldum.', 'Nice to meet you.', 'تشرفت بك.']],
readMore: [
  ['mc', 'What is this text about?', [['New people meet', 'أشخاص جدد يتعارفون'], ['Old friends say goodbye', 'أصدقاء قدامى يتوادعون'], ['A lesson at school', 'درس في المدرسة']], 0, 'They say their names and “Memnun oldum”.', 'يذكرون أسماءهم ويقولون «Memnun oldum».', { plain: true, pr: 'عمّ يتحدث النص؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', 'Selin and Yusuf say “sen”. What does that tell you?', [['They are students of the same age', 'هما طالبان في عمر متقارب'], ['Selin is his teacher', 'سيلين معلمته'], ['Yusuf is angry', 'يوسف غاضب']], 0, 'Young people in a dormitory use sen at once.', 'الشباب في السكن يستخدمون sen مباشرة.', { plain: true, pr: 'تقول سيلين ويوسف «sen». على ماذا يدل ذلك؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text and write two sentences: who is Yusuf, and who is Mei?', 'أغلق النص واكتب جملتين: من يوسف؟ ومن مي؟'], model: 'Yusuf Ürdünlü. Mei Çinli, Mei mühendis.' },
mission: {
  title: ['Three people, three greetings', 'ثلاثة أشخاص وثلاث تحيات'],
  task: ['Introduce yourself aloud to three people, one after the other. Imagine the face of each one before you speak.', 'عرّف بنفسك بصوت عالٍ لثلاثة أشخاص واحدًا بعد الآخر. تخيّل وجه كل منهم قبل أن تتكلم.'],
  steps: [['A student of your age at a party: sen', 'طالب في عمرك في حفلة: ‏sen'], ['Your new neighbour, Nermin Hanım, about 60 years old: siz', 'جارتك الجديدة نرمين هانم، عمرها نحو ستين سنة: ‏siz'], ['A child in the lift who asks your name', 'طفل في المصعد يسألك عن اسمك'], ['Say your name, your country, ask one question, and say goodbye', 'اذكر اسمك وبلدك واسأل سؤالًا واحدًا وودّع']],
  model: 'Merhaba! Ben Omar. Suriyeliyim. Senin adın ne? … Görüşürüz! — İyi günler Nermin Hanım. Benim adım Omar. Nasılsınız? … İyi günler!'
},
aloud: ['Merhaba, benim adım Omar.', 'Nerelisiniz?', 'İyiyim, teşekkür ederim. Siz nasılsınız?', 'Ben de memnun oldum.'],
auto: { min: 10, need: [['any', 1, 'merhaba|günaydın|selam|günler', 'a greeting', 'تحية'], ['any', 1, 'adım|ben', 'adım or ben', '‏adım أو ben']] },
slips: [
  { who: 'ar', bad: 'Ben Suriye.', good: 'Suriyeliyim.', why: ['There is no word for “from” here. The ending -lI does the work.', 'لا نترجم «من» بكلمة. اللاحقة ‎-lI تقوم بذلك، مثل ياء النسبة.'] },
  { who: 'ar', bad: 'Ben Araplıyım.', good: 'Ben Arabım.', why: ['Arap is already a person. The p becomes b.', '‏Arap تدل على الشخص أصلًا فلا نضيف ‎-lI، ويتحول p إلى b.'] },
  { who: 'en', bad: 'Ben am Omar.', good: 'Ben Omar.', why: ['Turkish has no separate word for “am” or “is”.', 'لا توجد كلمة مستقلة بمعنى «أكون».'] },
  { who: 'all', bad: 'Siz nasılsın?', good: 'Siz nasılsınız?', why: ['Siz and -sınız go together.', '‏siz تأتي مع ‎-sınız.'] },
  { who: 'all', bad: 'Ben Ürdünlu.', good: 'Ben Ürdünlüyüm.', why: ['After ü the ending has ü, and “I am” needs -yüm.', 'بعد ü تأخذ اللاحقة ü، و«أنا» تحتاج ‎-yüm.'] },
  { who: 'all', bad: '— Hoş geldiniz! — Teşekkürler, hoş geldiniz!', good: '— Hoş geldiniz! — Hoş bulduk!', why: ['The guest does not say welcome. The guest says Hoş bulduk.', 'الضيف لا يقول «أهلًا بك» بل يقول Hoş bulduk.'] }
],
test: [
  ['a1-sen-siz', ['suf', 'Amina Cezayir___.', 'li', ['lı', 'li', 'lu', 'lü'], 'Cezayir: the last vowel is i.', 'Cezayir: آخر حركة i.', { stem: 'Cezayir', skill: 'li' }]],
  ['a1-sen-siz', ['suf', 'Said Umman___.', 'lı', ['lı', 'li', 'lu', 'lü'], 'Umman: the last vowel is a.', 'Umman: آخر حركة a.', { stem: 'Umman', skill: 'li' }]],
  ['a1-sen-siz', ['fill', 'Kemal Ankara___.', 'lı', 'from', 'Ankara: last vowel a.', 'Ankara: آخر حركة a.', { stem: 'Ankara', skill: 'li' }]],
  ['a1-sen-siz', ['fill', 'Ben Türkiye___.', 'liyim', 'I am from', 'Türkiye + li + y + im.', 'Türkiye + li + y + im.', { skill: 'iam' }]],
  ['a1-sen-siz', ['mc', 'A clerk hands you a form. You say: …', ['Teşekkür ederim.', 'Rica ederim.', 'Hoş bulduk.'], 0, 'You thank the clerk; the clerk may answer Rica ederim.', 'أنت تشكر الموظف، وقد يجيبك Rica ederim.', { pr: 'يعطيك موظف استمارة فتقول: …', skill: 'pairs' }]],
  ['a1-sen-siz', ['mc', 'Your friends sit down to eat. You say: …', ['Afiyet olsun!', 'Geçmiş olsun!', 'Çok yaşa!'], 0, 'For a meal: Afiyet olsun.', 'للطعام: ‏Afiyet olsun.', { pr: 'يجلس أصدقاؤك لتناول الطعام فتقول: …', skill: 'pairs' }]],
  ['a1-sen-siz', ['mc', 'You speak to two friends. You ask: …', ['Nasılsınız?', 'Nasılsın?', 'Nasılım?'], 0, 'Two people: siz, even with friends.', 'شخصان، إذن siz حتى مع الأصدقاء.', { pr: 'تتحدث مع صديقين فتسأل: …', skill: 'who' }]],
  ['a1-sen-siz', ['do', 'Say it politely, with siz', 'قلها بأدب مع siz', 'Hoş geldin!', 'Hoş geldiniz!', 'siz: geldiniz.', '‏siz: geldiniz.', { skill: 'who' }]],
  ['a1-sen-siz', ['tr', 'Where are you from? (to a teacher)', 'من أين حضرتك؟ (لمعلم)', 'Nerelisiniz?|Siz nerelisiniz?', { skill: 'who' }]],
  ['a1-sen-siz', ['tr', 'I am fine, thank you.', 'أنا بخير، شكرًا.', 'İyiyim, teşekkür ederim.|İyiyim, teşekkürler.|Ben iyiyim, teşekkür ederim.|Ben iyiyim, teşekkürler.', { skill: 'pairs' }]],
  ['a1-sen-siz', ['fix', 'Olga Ruslu.', 'Olga Rus.', 'Rus is already the person.', '‏Rus تدل على الشخص أصلًا.', { skill: 'nation' }]],
  ['a1-sen-siz', ['fix', 'Merhaba, ben Lina. Ben Tunuslu.', 'Merhaba, ben Lina. Ben Tunusluyum.', '“I am” needs an ending: -yum.', '«أنا» تحتاج إلى لاحقة: ‎-yum.', { skill: 'iam' }]]
],
recall: [
  ['The answer to “Hoş geldin!”', 'جواب \u200e“Hoş geldin!”', 'Hoş bulduk!'],
  ['You leave. What do you say?', 'أنت تغادر. ماذا تقول؟', 'Hoşça kal!'],
  ['What is your name? (sen)', 'ما اسمك؟ (sen)', 'Senin adın ne?'],
  ['How are you? (siz)', 'كيف حالك؟ (siz)', 'Nasılsınız?'],
  ['I am from Egypt.', 'أنا من مصر.', 'Mısırlıyım.'],
  ['Nice to meet you too.', 'وأنا أيضًا تشرفت بك.', 'Ben de memnun oldum.'],
  ['Get well soon!', 'سلامتك!', 'Geçmiş olsun!'],
  ['The four forms of -lI', 'الأشكال الأربعة للاحقة ‎-lI', '-lı, -li, -lu, -lü']
],
skills: { pairs: ['phrases and their answers', 'العبارات وأجوبتها'], who: ['sen or siz', 'sen أم siz'], li: ['the vowel of -lI', 'حركة ‎-lI'], iam: ['“I am from …”', '«أنا من …»'], nation: ['nations with their own word', 'جنسيات لها كلمة خاصة'] }
});
