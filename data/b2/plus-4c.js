/* B2 · 4C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b2-4c', {
tag: 'b2-ar-mis', min: 90, sittings: 3,
can: [['Use fixed phrases such as çalar saat', 'أن تستخدم عبارات ثابتة مثل çalar saat'], ['Say what can never be done: unutulmaz', 'أن تقول ما لا يمكن أبدًا: ‏unutulmaz'], ['Describe a finished state: haşlanmış', 'أن تصف حالة مكتملة: ‏haşlanmış'], ['Question a prejudice', 'أن تناقش حكمًا مسبقًا']],
warm: [
  ['b2-dik', ['fill', 'Dün izlediğ___ film güzeldi. (biz)', 'imiz', 'ending, biz', 'izlediğ-imiz.', 'izlediğ-imiz.', { stem: 'izlediğ' }]],
  ['b2-an', ['mc', 'Kapıda ___ adam kim?', ['bekleyen', 'beklediği', 'bekler'], 0, 'The man waits.', 'الرجل هو من ينتظر.', { no: { 'beklediği': ['Then he is not the one who waits.', 'عندها ليس هو من ينتظر.'], 'bekler': ['That ends a sentence.', 'هذه تنهي جملة.'] } }]],
  ['b2-edilgen', ['do', 'Leave the people out', 'احذف الفاعل', 'Yumurtayı haşladılar.', 'Yumurta haşlandı.', 'haşla-n-dı.', 'haşla-n-dı.']]
],
intro: {
  title: 'Çalar saat çalmadı', en: 'The alarm clock didn’t ring', ar: 'المنبّه لم يرن',
  scene: ['Kerem has a job interview at nine. It is ten to nine. Bilal is standing in the kitchen with an egg.', 'لدى كرم مقابلة عمل في التاسعة. الساعة التاسعة إلا عشر دقائق. بلال واقف في المطبخ وبيده بيضة.'],
  lines: [
    ['Kerem', 'Çalar saat çalmadı! Ütülenmiş gömleğim nerede?', 'The alarm clock didn’t ring! Where is my ironed shirt?', 'المنبّه لم يرن! أين قميصي المكوي؟'],
    ['Bilal', 'Dolapta. Haşlanmış yumurta ister misin?', 'In the wardrobe. Would you like a boiled egg?', 'في الخزانة. هل تريد بيضة مسلوقة؟'],
    ['Kerem', 'Vaktim yok! Dışarıda yağmur var, su geçirmez montum da kayıp!', 'I’ve no time! It’s raining outside, and my waterproof coat is missing too!', 'لا وقت لدي! تمطر في الخارج ومعطفي المقاوم للماء مفقود أيضًا!'],
    ['Bilal', 'Sakin ol. Güler yüz, temiz ayakkabı yeter.', 'Calm down. A smiling face and clean shoes are enough.', 'اهدأ. وجه بشوش وحذاء نظيف يكفيان.'],
    ['Kerem', 'Bu unutulmaz bir gün olacak …', 'This is going to be an unforgettable day …', 'سيكون هذا يومًا لا يُنسى …'],
    ['Bilal', 'Evet, çünkü bugün pazar.', 'Yes, because today is Sunday.', 'نعم، لأن اليوم أحد.']
  ],
  notice: [
    ['mc', '“çalar saat” is …', [['one kind of clock: it rings', 'نوع من الساعات: يرن'], ['a clock that is ringing now', 'ساعة ترن الآن'], ['a stolen clock', 'ساعة مسروقة']], 0, 'A name, not an event.', 'اسم لا حدث.', { plain: true, pr: '\u200e“çalar saat” هي …', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Kerem’in görüşmesi bugün mü?', ['Hayır, bugün pazar.', 'Evet, saat dokuzda.', 'Evet, akşam.'], 0, '“Çünkü bugün pazar.”', '«Çünkü bugün pazar.»']
  ]
},
rules: [
  { h: ['A lasting quality: -(A/I)r', 'صفة دائمة: ‎-(A/I)r'],
    p: [['A small group of ready phrases: çalar saat, alarm clock; akar su, running water; güler yüz, a smiling face; yazar kasa, cash register. Do not make new ones; learn these.', 'مجموعة صغيرة من العبارات الجاهزة: ‏çalar saat منبّه؛ ‏akar su ماء جارٍ؛ ‏güler yüz وجه بشوش؛ ‏yazar kasa آلة النقد. لا تصنع جديدة بل احفظ هذه.']],
    pair: [['çalan saat', 'the clock that is ringing (now)', 'الساعة التي ترن (الآن)'], ['çalar saat', 'an alarm clock (a kind)', 'منبّه (نوع)']],
    check: [['mc', 'Altıda kalkmam lazım, ___ saatimi kurdum.', ['çalar', 'çalan', 'çalmış'], 0, 'The kind of clock.', 'نوع الساعة.', { skill: 'fixed', no: { 'çalan': ['That one is ringing now.', 'هذه ترن الآن.'], 'çalmış': ['That is “it has rung, I hear”.', 'هذه «يبدو أنها رنّت».'] } }]] },
  { h: ['Never, impossible: -mAz', 'أبدًا، مستحيل: ‎-mAz'],
    p: [['With -mAz it never does or cannot be done: su geçirmez, waterproof; paslanmaz çelik, stainless steel; unutulmaz bir gün, an unforgettable day; çıkmaz sokak, dead end.', 'مع ‎-mAz لا يفعل أبدًا أو لا يمكن: ‏su geçirmez مقاوم للماء؛ ‏paslanmaz çelik فولاذ لا يصدأ؛ ‏unutulmaz bir gün يوم لا يُنسى؛ ‏çıkmaz sokak طريق مسدود.']],
    parts: [[[['unut', 's', 'forget', 'ينسى'], ['ul', 'n', 'be …-ed', 'المجهول'], ['maz', 'x', 'never', 'لا']], 'unforgettable', 'لا يُنسى']],
    check: [['mc', 'Yağmurda giymek için ___ bir ayakkabı arıyorum.', ['su geçirmez', 'su geçiren', 'su geçmiş'], 0, 'It never lets water in.', 'لا يُدخل الماء أبدًا.', { skill: 'maz', no: { 'su geçiren': ['Then your feet get wet.', 'عندها تبتل قدماك.'], 'su geçmiş': ['That is “water has passed”.', 'هذه «مرّ الماء».'] } }]] },
  { h: ['Finished: -mIş', 'مكتمل: ‎-mIş'],
    p: [['Something has been done, and one sees the result: haşlanmış yumurta, a boiled egg; ütülenmiş gömlek, an ironed shirt; dondurulmuş gıda, frozen food; tanınmış bir yazar, a well-known writer. Mostly with the passive.', 'شيء تم فعله ونرى نتيجته: ‏haşlanmış yumurta بيضة مسلوقة؛ ‏ütülenmiş gömlek قميص مكوي؛ ‏dondurulmuş gıda طعام مجمد؛ ‏tanınmış bir yazar كاتب معروف. وغالبًا مع المجهول.']],
    check: [['mc', 'Kahvaltıda ___ yumurta yedim.', ['haşlanmış', 'haşlayan', 'haşlanmaz'], 0, 'It has been boiled.', 'تم سلقها.', { skill: 'mis', no: { 'haşlayan': ['The egg boiled something?', 'البيضة سلقت شيئًا؟'], 'haşlanmaz': ['That is “it can’t be boiled”.', 'هذه «لا تُسلق».'] } }]] },
  { h: ['Verbs that became nouns', 'أفعال صارت أسماء'],
    p: [['Many everyday words were made like this: içecek, yiyecek; gelir, income, gider, expense; geçmiş, the past, gelecek, the future; tanıdık, an acquaintance.', 'كثير من الكلمات اليومية صُنعت هكذا: ‏içecek, yiyecek؛ ‏gelir دخل، ‏gider نفقة؛ ‏geçmiş الماضي، ‏gelecek المستقبل؛ ‏tanıdık أحد المعارف.']],
    check: [['mc', 'Dükkânda eski bir ___ gördüm, yıllardır görüşmüyorduk.', ['tanıdık', 'tanır', 'tanımaz'], 0, 'an acquaintance.', 'أحد المعارف.', { skill: 'fixed', no: { 'tanır': ['That is “he knows”.', 'هذه «يعرف».'], 'tanımaz': ['That is “he doesn’t know”.', 'هذه «لا يعرف».'] } }]] },
  { h: ['Which form now?', 'أي صيغة الآن؟'],
    p: [['Somebody is doing it → -(y)An: gülen çocuk. Somebody else does it → -DIK: sevdiğim çocuk. A result → -mIş: kurutulmuş meyve. Never → -mAz: bitmez bir yol.', 'أحد يفعله ← ‎-(y)An: ‏gülen çocuk. شخص آخر يفعله ← ‎-DIK: ‏sevdiğim çocuk. نتيجة ← ‎-mIş: ‏kurutulmuş meyve. أبدًا ← ‎-mAz: ‏bitmez bir yol.']],
    check: [['mc', 'Çocuklar için ___ bardak aldık, üç kez düştü, sağlam!', ['kırılmaz', 'kırılmış', 'kırılan'], 0, 'It never breaks.', 'لا ينكسر أبدًا.', { skill: 'maz', no: { 'kırılmış': ['That one is broken already.', 'هذه مكسورة أصلًا.'], 'kırılan': ['That is the one that broke.', 'هذه التي انكسرت.'] } }]] }
],
graded: [
  { h: ['1. Fixed phrases', '1. عبارات ثابتة'], ex: [['Çalar saatimi altıya kurdum.', 'I set my alarm clock for six.', 'ضبطت المنبّه على السادسة.'], ['Güler yüzlü bir satıcıydı.', 'He was a seller with a smiling face.', 'كان بائعًا بشوش الوجه.'], ['Bu sokak çıkmaz sokak.', 'This street is a dead end.', 'هذا الشارع مسدود.']] },
  { h: ['2. Finished states', '2. حالات مكتملة'], ex: [['Kurutulmuş meyve alalım.', 'Let’s buy dried fruit.', 'لنشترِ فاكهة مجففة.'], ['Dondurulmuş yiyecek sevmiyorum.', 'I don’t like frozen food.', 'لا أحب الطعام المجمد.']] },
  { h: ['3. Questions', '3. أسئلة'], ex: [['Bu saat su geçirmez mi?', 'Is this watch waterproof?', 'هل هذه الساعة مقاومة للماء؟'], ['Tanınmış bir yazarla hiç konuştunuz mu?', 'Have you ever talked to a well-known writer?', 'هل تحدثت يومًا مع كاتب معروف؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Bu tava yapışmaz mı?', 'Is this pan non-stick?', 'هل هذه المقلاة لا تلتصق؟'], ['— Asla yapışmaz, yanmaz, eskimez!', 'It never sticks, never burns, never gets old!', 'لا تلتصق ولا تحترق ولا تقدم أبدًا!'], ['— Garantisi var mı?', 'Has it got a guarantee?', 'هل لها ضمان؟'], ['— Şey … on beş gün.', 'Er … fifteen days.', 'آه … خمسة عشر يومًا.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Tanınmış bir ressamın solmuş bir mektubu bir çekmecede bulundu.', 'A faded letter by a well-known painter was found in a drawer.', 'وُجدت في درج رسالة باهتة لرسام معروف.'], ['Akar suyu ve elektriği olmayan bir evde geçirdiğimiz o hafta unutulmazdı.', 'That week we spent in a house without running water or electricity was unforgettable.', 'كان ذلك الأسبوع الذي قضيناه في بيت بلا ماء جارٍ ولا كهرباء لا يُنسى.']] }
],
later: ['öpülesi eller, hands worthy of a kiss: the ending -AsI is rare. You will meet it in poems and songs; just recognise it.', '‏öpülesi eller أيدٍ جديرة بالتقبيل: اللاحقة ‎-AsI نادرة. ستصادفها في القصائد والأغاني، ويكفي أن تتعرف إليها.', [['öp', 's', 'kiss', 'يقبّل'], ['ül', 'n', 'be …-ed', 'المجهول'], ['esi', 'n', 'worthy of', 'جدير بـ']]],
coreNote: ['Words about who we are and how we look.', 'كلمات عمّن نكون وكيف نبدو.'],
core: [
  { h: ['Identity', 'الهوية'], w: [['kimlik', [['kimliğim', 'my identity (card)', 'هويتي']], [['kimlik göstermek', 'to show one’s ID', 'إبراز الهوية']]], ['ön yargı', [['ön yargılı', 'prejudiced', 'متحيز']], [['ön yargıyı kırmak', 'to break down a prejudice', 'كسر حكم مسبق']]], ['yargılamak', [['yargılama', 'don’t judge', 'لا تحكم']], [['insanları yargılamak', 'to judge people', 'الحكم على الناس']]], ['imaj oluşturmak', [['imaj', 'image', 'صورة']], [['iyi bir imaj oluşturmak', 'to create a good image', 'تكوين صورة جيدة']]]] },
  { h: ['Behaviour', 'السلوك'], w: [['sahip çıkmak', [['sahip çıktı', 'he stood up for', 'دافع عن']], [['bir arkadaşa sahip çıkmak', 'to stand up for a friend', 'الوقوف إلى جانب صديق']]], ['fısıldamak', [['fısıldadı', 'he whispered', 'همس']], [['kulağına fısıldamak', 'to whisper in his ear', 'يهمس في أذنه']]], ['hazırcevap', [['çok hazırcevap', 'very quick-witted', 'سريع البديهة جدًا']], [['hazırcevap bir çocuk', 'a quick-witted child', 'طفل سريع البديهة']]]] },
  { h: ['Fixed phrases', 'عبارات ثابتة'], w: [['su geçirmez', [['su geçirmez', 'waterproof', 'مقاوم للماء']], [['su geçirmez bir mont', 'a waterproof coat', 'معطف مقاوم للماء']]], ['unutulmaz', [['unutulmazdı', 'it was unforgettable', 'كان لا يُنسى']], [['unutulmaz bir akşam', 'an unforgettable evening', 'مساء لا يُنسى']]], ['tanınmış', [['tanınmış biri', 'a well-known person', 'شخص معروف']], [['tanınmış bir yazar', 'a well-known writer', 'كاتب معروف']]], ['çalar saat', [['çalar saatim', 'my alarm clock', 'منبّهي']], [['çalar saati kurmak', 'to set the alarm clock', 'ضبط المنبّه']]]] }
],
extra: [['akar su', 'running water', 'ماء جارٍ'], ['güler yüzlü', 'with a smiling face', 'بشوش الوجه'], ['haşlanmış', 'boiled', 'مسلوق'], ['kurutulmuş', 'dried', 'مجفف'], ['dondurulmuş', 'frozen', 'مجمد'], ['ütülenmiş', 'ironed', 'مكوي'], ['yırtık', 'torn', 'ممزق'], ['dış görünüş', 'appearance', 'المظهر']],
guided: [
  ['match', [['çalar', 'saat'], ['akar', 'su'], ['güler', 'yüz'], ['çıkmaz', 'sokak'], ['haşlanmış', 'yumurta']], 'Make fixed phrases.', 'كوّن عبارات ثابتة.'],
  ['fill', 'Dün akşam unutul___ bir akşamdı.', 'maz', 'never', 'unutul-maz.', 'unutul-maz.', { stem: 'unutul', skill: 'maz', hint: ['It can never be forgotten.', 'لا يمكن نسيانه أبدًا.'], see: ['Bu sokak çıkmaz sokak.', 'This street is a dead end.', 'هذا الشارع مسدود.'] }],
  ['mc', 'Çorbaya ___ nane koydum.', ['kurutulmuş', 'kurutan', 'kurutulmaz'], 0, 'It has been dried.', 'تم تجفيفه.', { skill: 'mis', hint: ['Something was done to the mint.', 'فُعل شيء بالنعناع.'], no: { 'kurutan': ['The mint dried something?', 'النعناع جفف شيئًا؟'], 'kurutulmaz': ['That is “it can’t be dried”.', 'هذه «لا يُجفف».'] } }],
  ['order', 'Yıkanmış ve ütülenmiş gömlekler dolapta.', 'The washed and ironed shirts are in the wardrobe.', 'القمصان المغسولة والمكوية في الخزانة.', { hint: ['Two results, the thing, the place.', 'نتيجتان ثم الشيء ثم المكان.'] }],
  ['mc', 'Garson hep gülüyor, çok ___ biri.', ['güler yüzlü', 'gülen yüzlü', 'gülmüş yüzlü'], 0, 'The fixed phrase.', 'العبارة الثابتة.', { skill: 'fixed', hint: ['A ready phrase for a kind person.', 'عبارة جاهزة لشخص لطيف.'], no: { 'gülen yüzlü': ['The language has chosen güler.', 'اللغة اختارت güler.'], 'gülmüş yüzlü': ['The language has chosen güler.', 'اللغة اختارت güler.'] } }],
  ['fill', 'Dondurul___ balık daha ucuz.', 'muş', 'has been …', 'dondurul-muş.', 'dondurul-muş.', { stem: 'dondurul', skill: 'mis', hint: ['A result one can see.', 'نتيجة نراها.'] }],
  ['mc', 'Buradan geçemeyiz, bu ___.', ['çıkmaz sokak', 'çıkan sokak', 'çıkmış sokak'], 0, 'a dead end.', 'طريق مسدود.', { skill: 'fixed', hint: ['The street leads nowhere.', 'الشارع لا يؤدي إلى مكان.'], no: { 'çıkan sokak': ['That one leads somewhere.', 'هذا يؤدي إلى مكان ما.'], 'çıkmış sokak': ['A street doesn’t go out.', 'الشارع لا يخرج.'] } }],
  ['mc', '“Şu adam kesin fakir, ayakkabısı eski.” Ne dersin?', ['Dış görünüşe bakıp yargılama.', 'Evet, kesin öyle.', 'Ayakkabısı su geçirmez.'], 0, 'One shoe is not a life.', 'حذاء واحد ليس حياة.', { skill: 'fixed', hint: ['How much does a shoe tell?', 'كم يخبرنا الحذاء؟'], no: { 'Evet, kesin öyle.': ['That repeats the prejudice.', 'هذه تكرر الحكم المسبق.'], 'Ayakkabısı su geçirmez.': ['That misses the point.', 'هذه بعيدة عن الموضوع.'] } }]
],
practice: [
  ['do', 'Name the result', 'سمِّ النتيجة', 'Gömlek ütülendi.', 'ütülenmiş gömlek|ütülenmiş bir gömlek', 'ütülen-miş.', 'ütülen-miş.', { skill: 'mis' }],
  ['do', 'It never does it', 'لا يفعله أبدًا', 'Bu bardak kırılmıyor.', 'kırılmaz bardak|kırılmaz bir bardak', 'kırıl-maz.', 'kırıl-maz.', { skill: 'maz' }],
  ['do', 'Name the result', 'سمِّ النتيجة', 'Patatesler haşlandı.', 'haşlanmış patatesler|haşlanmış patates', 'haşlan-mış.', 'haşlan-mış.', { skill: 'mis' }],
  ['fill', 'Bıçak paslan___ çelikten.', 'maz', 'never', 'paslan-maz.', 'paslan-maz.', { stem: 'paslan', skill: 'maz' }],
  ['fill', 'Evde ak___ su yok, çeşmeden getiriyoruz.', 'ar', 'running', 'akar su.', '‏akar su.', { stem: 'ak', skill: 'fixed' }],
  ['tr', 'an unforgettable day', 'يوم لا يُنسى', 'unutulmaz bir gün', { skill: 'maz' }],
  ['tr', 'a waterproof coat', 'معطف مقاوم للماء', 'su geçirmez bir mont|su geçirmez mont|su geçirmez bir palto', { skill: 'maz' }],
  ['tr', 'two boiled eggs', 'بيضتان مسلوقتان', 'iki haşlanmış yumurta', { skill: 'mis' }],
  ['fix', 'Çalan saatimi yediye kurdum.', 'Çalar saatimi yediye kurdum.', 'The kind of clock: çalar saat.', 'نوع الساعة: ‏çalar saat.', { skill: 'fixed' }],
  ['fix', 'Dondurmuş yiyecek almıyorum.', 'Dondurulmuş yiyecek almıyorum.', 'It has BEEN frozen: -ul-muş.', 'تم تجميده: ‎-ul-muş.', { skill: 'mis' }],
  ['build', 'tanınmış / oyuncu / çok / güler yüz- / biri (idi)', 'Tanınmış oyuncu çok güler yüzlü biriydi.|Tanınmış oyuncu, çok güler yüzlü biriydi.', 'You met a famous actor who was kind.', 'قابلت ممثلًا مشهورًا لطيفًا.', { skill: 'fixed' }]
],
dictation: [['Çalar saatimi altıya kurdum.', 'I set my alarm clock for six.', 'ضبطت المنبّه على السادسة.'], ['Bu mont su geçirmez.', 'This coat is waterproof.', 'هذا المعطف مقاوم للماء.'], ['Unutulmaz bir akşamdı.', 'It was an unforgettable evening.', 'كان مساءً لا يُنسى.']],
readMore: [
  ['mc', '“Paltosuz gezen birine soru sorulmaz, önce verilir.” What is the old woman’s rule?', [['Help first, ask later', 'ساعد أولًا واسأل لاحقًا'], ['Never talk to strangers', 'لا تتحدث مع الغرباء'], ['Buy him a coat', 'اشترِ له معطفًا']], 0, 'If it is a lie, the shame is his.', 'إن كان كذبًا فالعيب عليه.', { plain: true, pr: '\u200e“Paltosuz gezen birine soru sorulmaz, önce verilir.”\u200e ما قاعدة العجوز؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', '“Ön yargı, ütülenmiş bir düşünce gibidir.” That means it …', [['looks neat but was never examined', 'يبدو مرتبًا لكنه لم يُفحص قط'], ['is always right', 'صحيح دائمًا'], ['is warm', 'دافئ']], 0, '“Hiç yıkanmamıştır.”', '«Hiç yıkanmamıştır.»', { plain: true, pr: '\u200e“Ön yargı, ütülenmiş bir düşünce gibidir.”\u200e يعني أنه …', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. Describe the experiment and what the old woman said, in five sentences.', 'أغلق النص. صف التجربة وما قالته العجوز في خمس جمل.'], model: 'Emre iki gün aynı caddede para istedi. Birinci gün ütülenmiş bir gömlek ve takım elbise giydi, çoğu kişi para verdi. İkinci gün yırtılmış bir kotla neredeyse görünmez oldu. Yaşlı bir kadın ona son parasını uzattı. Kadın “Doğruysa ve vermezsem, benim ayıbım” dedi.' },
mission: { title: ['I was wrong about you', 'كنت مخطئًا بشأنك'], task: ['Tell about a person or place you judged too quickly. What changed your mind? Aloud first, then in writing.', 'احكِ عن شخص أو مكان حكمت عليه بسرعة. ما الذي غيّر رأيك؟ بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['Your first impression: how did they look?', 'انطباعك الأول: كيف بدا؟'], ['Two words such as yırtılmış, solmuş, ütülenmiş', 'كلمتان مثل yırtılmış, solmuş, ütülenmiş'], ['What happened then', 'ماذا حدث بعدها'], ['One unforgettable sentence or moment', 'جملة أو لحظة لا تُنسى'], ['What you do differently now', 'ما الذي تفعله الآن بشكل مختلف']],
  model: 'Yurdumuzun önünde hep solmuş bir palto giyen bir adam oturuyordu. Onunla hiç konuşmadım, hatta yolumu değiştirdim. Bir gece anahtarımı kaybettim ve dışarıda kaldım. Adam geldi, bana kurutulmuş kayısı uzattı ve “Ben burada otuz yıl kapıcılık yaptım, görevliyi tanırım” dedi. Beş dakikada kapı açıldı. O gece bana unutulmaz hikâyeler anlattı. Şimdi önce selam veriyorum, sonra düşünüyorum. Güler yüz, bazen solmuş bir paltonun içinde olur.' },
aloud: ['Çalar saatim çalmadı!', 'Bu mont su geçirmez mi?', 'Unutulmaz bir akşamdı.', 'Dış görünüşe bakıp yargılama.'],
auto: { min: 60, need: [['any', 2, 'lmuş|lmüş|lmış|lmiş|nmış|nmiş|nmuş|nmüş|solmuş', '-mIş results twice', 'نتائج ‎-mIş مرتين'], ['any', 1, 'ulmaz|ılmaz|görünmez|geçirmez|çıkmaz|güler|çalar|akar', '-mAz or a fixed phrase', '‎-mAz أو عبارة ثابتة']] },
slips: [
  { who: 'ar', bad: 'su geçmeyen mont (label)', good: 'su geçirmez mont', why: ['It is a fixed name for a kind of coat.', 'هي تسمية ثابتة مثل «مقاوم للماء».'] },
  { who: 'en', bad: 'haşladı yumurta', good: 'haşlanmış yumurta', why: ['“Boiled” before a noun is -mış, not -dı.', '«مسلوق» قبل الاسم ‎-mış لا ‎-dı.'] },
  { who: 'all', bad: 'kırılmış bardak (that never breaks)', good: 'kırılmaz bardak', why: ['-mış: it is broken. -maz: it never breaks.', '‎-mış: مكسور. ‎-maz: لا ينكسر أبدًا.'] },
  { who: 'all', bad: 'gülen yüzlü', good: 'güler yüzlü', why: ['A fixed phrase; it cannot be changed.', 'عبارة ثابتة لا تتغير.'] }
],
test: [
  ['mc', 'Dalmak için ___ bir fotoğraf makinesi lazım.', ['su geçirmez', 'su geçiren', 'su içmez'], 0, 'waterproof.', 'مقاومة للماء.', { skill: 'maz' }],
  ['mc', 'Buzluktaki ___ sebzeleri çıkarır mısın?', ['dondurulmuş', 'donduran', 'dondurmaz'], 0, 'They have been frozen.', 'تم تجميدها.', { skill: 'mis' }],
  ['mc', 'Yeni bir ___ kasa aldık, fişler artık okunuyor.', ['yazar', 'yazan', 'yazılmış'], 0, 'The fixed phrase: yazar kasa.', 'العبارة الثابتة: ‏yazar kasa.', { skill: 'fixed' }],
  ['fill', 'Yırtıl___ mektubu tekrar yapıştırdım.', 'mış', 'has been …', 'yırtıl-mış.', 'yırtıl-mış.', { stem: 'yırtıl', skill: 'mis' }],
  ['fill', 'İnanıl___ bir haber aldım!', 'maz', 'unbelievable', 'inanıl-maz.', 'inanıl-maz.', { stem: 'inanıl', skill: 'maz' }],
  ['do', 'Name the result', 'سمِّ النتيجة', 'Meyveler kurutuldu.', 'kurutulmuş meyveler|kurutulmuş meyve', 'kurutul-muş.', 'kurutul-muş.', { skill: 'mis' }],
  ['tr', 'a well-known singer', 'مغنٍّ معروف', 'tanınmış bir şarkıcı|tanınmış şarkıcı', { skill: 'mis' }],
  ['tr', 'My alarm clock didn’t ring.', 'لم يرن منبّهي.', 'Çalar saatim çalmadı.|Benim çalar saatim çalmadı.', { skill: 'fixed' }],
  ['fix', 'Bu sokak çıkan sokak, geri dönelim.', 'Bu sokak çıkmaz sokak, geri dönelim.', 'A dead end: çıkmaz sokak.', 'طريق مسدود: ‏çıkmaz sokak.', { skill: 'fixed' }],
  ['fix', 'Haşlamış patates istiyorum.', 'Haşlanmış patates istiyorum.', 'It has been boiled: -n-mış.', 'تم سلقه: ‎-n-mış.', { skill: 'mis' }]
],
recall: [['I set my alarm clock for six.', 'ضبطت المنبّه على السادسة.', 'Çalar saatimi altıya kurdum.'], ['Is this coat waterproof?', 'هل هذا المعطف مقاوم للماء؟', 'Bu mont su geçirmez mi?'], ['It was an unforgettable evening.', 'كان مساءً لا يُنسى.', 'Unutulmaz bir akşamdı.'], ['a boiled egg', 'بيضة مسلوقة', 'haşlanmış yumurta'], ['a dead end', 'طريق مسدود', 'çıkmaz sokak'], ['a well-known writer', 'كاتب معروف', 'tanınmış bir yazar'], ['to stand up for a friend', 'الوقوف إلى جانب صديق', 'bir arkadaşa sahip çıkmak']],
skills: { fixed: ['fixed phrases', 'عبارات ثابتة'], maz: ['never: -mAz', 'أبدًا: ‎-mAz'], mis: ['finished: -mIş', 'مكتمل: ‎-mIş'] }
});
