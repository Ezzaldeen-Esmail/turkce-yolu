/* Real life · Renting a room. Original dialogue. Prices are examples, not market information. */
TY.scenario('housing', {
level: 'A1', min: 25,
can: [['Ask about a room on the phone', 'السؤال عن غرفة بالهاتف'], ['Understand the floor, the rent and what is included', 'فهم الطابق والإيجار وما يشمله'], ['Arrange a visit', 'ترتيب موعد لرؤيتها']],
listen: ['First time: where is the flat and how much is it? Second time: what is missing?', 'المرة الأولى: أين الشقة وكم إيجارها؟ المرة الثانية: ما الذي ينقصها؟'],
scene: ['Yusuf has found a room on a rental site. He calls the owner, Nermin Hanım.', 'وجد يوسف غرفة في موقع للإيجارات، فاتصل بصاحبتها نرمين هانم.'],
lines: [
  ['Yusuf', 'Merhaba, iyi günler. Oda ilanı için arıyorum.', 'Hello, good day. I’m calling about the room advertisement.', 'مرحبًا، طاب يومك. أتصل بخصوص إعلان الغرفة.'],
  ['Nermin Hanım', 'Merhaba, buyurun.', 'Hello, go ahead.', 'مرحبًا، تفضل.'],
  ['Yusuf', 'Oda hâlâ boş mu?', 'Is the room still free?', 'هل ما زالت الغرفة شاغرة؟'],
  ['Nermin Hanım', 'Evet, boş.', 'Yes, it is.', 'نعم، شاغرة.'],
  ['Yusuf', 'Ev nerede?', 'Where is the flat?', 'أين الشقة؟'],
  ['Nermin Hanım', 'Kadıköy’de. Metro çok yakın.', 'In Kadıköy. The metro is very close.', 'في قاضي كوي. المترو قريب جدًا.'],
  ['Yusuf', 'Kaçıncı katta?', 'On which floor?', 'في أي طابق؟'],
  ['Nermin Hanım', 'Dördüncü katta. Ama asansör yok.', 'On the fourth floor. But there is no lift.', 'في الطابق الرابع. لكن لا يوجد مصعد.'],
  ['Yusuf', 'Sorun değil. Odada eşya var mı?', 'No problem. Is there furniture in the room?', 'لا مشكلة. هل يوجد أثاث في الغرفة؟'],
  ['Nermin Hanım', 'Var: yatak, dolap ve masa. Çamaşır makinesi banyoda.', 'Yes: a bed, a wardrobe and a table. The washing machine is in the bathroom.', 'نعم: سرير وخزانة وطاولة. والغسالة في الحمّام.'],
  ['Yusuf', 'Kira ne kadar?', 'How much is the rent?', 'كم الإيجار؟'],
  ['Nermin Hanım', 'Ayda on beş bin lira. Su ve internet dahil. Bir kira da depozito.', 'Fifteen thousand lira a month. Water and internet included. And one month’s rent as a deposit.', 'خمسة عشر ألف ليرة شهريًا، يشمل الماء والإنترنت. وإيجار شهر واحد تأمينًا.'],
  ['Yusuf', 'Anladım. Odayı görebilir miyim?', 'I see. May I see the room?', 'فهمت. هل يمكنني رؤية الغرفة؟'],
  ['Nermin Hanım', 'Tabii. Yarın saat beşte evdeyim.', 'Of course. I’m at home tomorrow at five.', 'طبعًا. سأكون في البيت غدًا الساعة الخامسة.'],
  ['Yusuf', 'Harika, teşekkürler. Yarın görüşürüz!', 'Great, thank you. See you tomorrow!', 'رائع، شكرًا. إلى اللقاء غدًا!']
],
words: [['ilan', 'advertisement', 'إعلان'], ['kira', 'rent', 'إيجار'], ['depozito', 'deposit', 'تأمين'], ['eşya', 'furniture, things', 'أثاث / أغراض'], ['asansör', 'lift', 'مصعد'], ['dahil', 'included', 'مشمول'], ['boş', 'free, empty', 'شاغر / فارغ'], ['çamaşır makinesi', 'washing machine', 'غسالة']],
phrases: [
  ['… için arıyorum.', 'I’m calling about …', 'أتصل بخصوص …', 'Oda ilanı için arıyorum.'],
  ['Kira ne kadar?', 'How much is the rent?', 'كم الإيجار؟', 'Depozito ne kadar?'],
  ['Faturalar dahil mi?', 'Are the bills included?', 'هل الفواتير مشمولة؟', 'İnternet dahil mi?'],
  ['… görebilir miyim?', 'May I see …?', 'هل يمكنني رؤية …؟', 'Odayı görebilir miyim?']
],
grammar: [
  ['a1-loc', ['Kadıköy’de, dördüncü katta, banyoda: every answer to nerede? carries -DA. Kadıköy is a name, so it takes an apostrophe.', '‏Kadıköy’de, dördüncü katta, banyoda: كل جواب عن nerede? يحمل ‎-DA. و Kadıköy اسم علم لذلك يأخذ فاصلة عليا.']],
  ['a1-var-yok', ['Asansör yok. Odada eşya var mı? Ask with var mı? because you do not know yet if it exists.', '‏Asansör yok. Odada eşya var mı?‎ اسأل بـ var mı? لأنك لا تعرف بعد هل يوجد.']],
  ['a1-numbers', ['Dördüncü kat, on beş bin lira: floors use the ordinal, money the plain number, and lira has no plural.', '‏Dördüncü kat, on beş bin lira: الطوابق بالعدد الترتيبي والمال بالعدد العادي، و lira بلا جمع.']]
],
notes: [['Arıyorum, görebilir miyim and evdeyim use grammar from later lessons. Learn them here as whole phrases.', 'تستخدم arıyorum و görebilir miyim و evdeyim قواعد من دروس لاحقة. احفظها هنا عبارات كاملة.'], ['The fifteen thousand lira here is only an example. Real rents differ by city and change often.', 'مبلغ خمسة عشر ألف ليرة هنا مجرد مثال. الإيجارات الحقيقية تختلف بين المدن وتتغير كثيرًا.']],
q: [
  ['a1-loc', ['mc', 'Ev nerede?', ['Kadıköy’de', 'Beşiktaş’ta', 'Ankara’da'], 0, '“Kadıköy’de. Metro çok yakın.”', '«Kadıköy’de. Metro çok yakın.»']],
  ['a1-numbers', ['mc', 'Oda kaçıncı katta?', ['Dördüncü', 'Beşinci', 'On beşinci'], 0, '“Dördüncü katta.”', '«Dördüncü katta.»', { no: { 'Beşinci': ['Five is the time of the visit: saat beşte.', 'خمسة هو وقت الزيارة: ‏saat beşte.'], 'On beşinci': ['Fifteen belongs to the rent: on beş bin lira.', 'خمسة عشر تخص الإيجار: ‏on beş bin lira.'] } }]],
  ['a1-var-yok', ['mc', 'Evde ne yok?', ['Asansör', 'İnternet', 'Çamaşır makinesi'], 0, '“Ama asansör yok.”', '«Ama asansör yok.»']],
  ['a1-numbers', ['tf', 'Depozito iki kira.', false, '“Bir kira da depozito.” One month’s rent.', '«Bir kira da depozito.» إيجار شهر واحد.']],
  ['a1-loc', ['fill', 'Çamaşır makinesi banyo___.', 'da', 'suffix', 'banyo: last vowel o.', 'banyo: آخر حركة o.', { stem: 'banyo', skill: 'vowel' }]],
  ['a1-var-yok', ['tr', 'Is there furniture in the room?', 'هل يوجد أثاث في الغرفة؟', 'Odada eşya var mı?']]
],
aloud: ['Oda ilanı için arıyorum.', 'Odada eşya var mı?', 'Kira ne kadar?', 'Odayı görebilir miyim?'],
/* Role-play with choices. next: the step that follows; end: true closes the call. The owner answers what you really asked. */
role: {
  goal: ['You call about another room. Find out four things: the place, the furniture, the rent, and when you can see it.', 'تتصل بشأن غرفة أخرى. اعرف أربعة أشياء: المكان والأثاث والإيجار وموعد الزيارة.'],
  start: 'a',
  steps: {
    a: { say: ['Kemal Bey', 'Alo, buyurun?', 'Hello, yes?', 'ألو، تفضل؟'], opts: [
      ['İyi günler, oda ilanı için arıyorum.', 'b', true, 'Polite, and he knows at once why you call.', 'مهذب، ويعرف فورًا سبب اتصالك.'],
      ['Oda var mı?', 'b', false, 'He will understand, but without a greeting it sounds abrupt on the phone.', 'سيفهمك، لكنها تبدو جافة بالهاتف بلا تحية.'],
      ['Ben oda.', 'a', false, 'This says “I am a room”. Start with a greeting and the word ilan.', 'هذه تعني «أنا غرفة». ابدأ بتحية وبكلمة ilan.']] },
    b: { say: ['Kemal Bey', 'Tabii, oda hâlâ boş. Ne öğrenmek istiyorsunuz?', 'Of course, the room is still free. What would you like to know?', 'طبعًا، الغرفة ما زالت شاغرة. ماذا تريد أن تعرف؟'], opts: [
      ['Ev nerede?', 'c', true, 'Short and correct.', 'قصيرة وصحيحة.'],
      ['Ev nereye?', 'b', false, 'Nereye means “where to?”. For a place that stays, ask nerede.', '‏nereye تعني «إلى أين؟». للمكان الثابت اسأل بـ nerede.'],
      ['Evde nerede?', 'b', false, 'The ending is on the wrong word: “Where at home?” The question word already has it: nerede.', 'اللاحقة على الكلمة الخطأ: «أين في البيت؟». أداة السؤال تحملها أصلًا: ‏nerede.']] },
    c: { say: ['Kemal Bey', 'Şişli’de, ikinci katta. Asansör var.', 'In Şişli, on the second floor. There is a lift.', 'في شيشلي، في الطابق الثاني. يوجد مصعد.'], opts: [
      ['Güzel. Odada eşya var mı?', 'd', true, 'You do not know if there is any, so var mı.', 'لا تعرف هل يوجد، لذلك var mı.'],
      ['Eşya odada mı?', 'c2', false, 'This asks where the furniture is, not whether there is any.', 'هذه تسأل أين الأثاث، لا هل يوجد أثاث.'],
      ['Odada eşya mı?', 'c', false, 'The word var is missing.', 'كلمة var ناقصة.']] },
    c2: { say: ['Kemal Bey', 'Hangi eşya? Evde yatak ve dolap var.', 'Which furniture? There are a bed and a wardrobe in the flat.', 'أي أثاث؟ في الشقة سرير وخزانة.'], opts: [
      ['Tamam. Kira ne kadar?', 'e', true, 'You have your answer, go on to the rent.', 'حصلت على الجواب، انتقل إلى الإيجار.'],
      ['Kira kaç?', 'e', false, 'People will understand, but the usual question about a price is ne kadar.', 'سيفهمك الناس، لكن السؤال المعتاد عن السعر هو ne kadar.']] },
    d: { say: ['Kemal Bey', 'Var. Yatak, dolap ve küçük bir masa. İnternet yok.', 'Yes. A bed, a wardrobe and a small table. There is no internet.', 'نعم. سرير وخزانة وطاولة صغيرة. لا يوجد إنترنت.'], opts: [
      ['Anladım. Kira ne kadar?', 'e', true, 'Anladım shows that you followed.', '‏anladım تُظهر أنك فهمت.'],
      ['Kira kaç?', 'e', false, 'People will understand, but the usual question about a price is ne kadar.', 'سيفهمك الناس، لكن السؤال المعتاد عن السعر هو ne kadar.'],
      ['Kira nerede?', 'd', false, 'This asks where the rent is.', 'هذه تسأل أين الإيجار.']] },
    e: { say: ['Kemal Bey', 'Ayda on iki bin lira. Faturalar dahil değil.', 'Twelve thousand lira a month. The bills are not included.', 'اثنا عشر ألف ليرة شهريًا. الفواتير غير مشمولة.'], opts: [
      ['Odayı görebilir miyim?', 'f', true, 'A polite request: may I see the room?', 'طلب مهذب: هل يمكنني رؤية الغرفة؟'],
      ['Oda göster!', 'f2', false, 'An order. With a stranger, use … görebilir miyim?', 'صيغة أمر. مع الغريب استخدم ‏… görebilir miyim?']] },
    f: { say: ['Kemal Bey', 'Tabii, cumartesi saat ikide evdeyim.', 'Of course, I’m at home on Saturday at two.', 'طبعًا، أكون في البيت يوم السبت الساعة الثانية.'], opts: [['Teşekkürler, cumartesi görüşürüz!', 'z', true, 'You repeat the day, so both of you are sure.', 'تكرر اليوم فتتأكدان كلاكما.'], ['Tamam.', 'z', false, 'Enough to end the call, but repeat the day and say thank you.', 'تكفي لإنهاء المكالمة، لكن كرر اليوم واشكره.']] },
    f2: { say: ['Kemal Bey', 'Hmm… Peki, cumartesi saat ikide evdeyim.', 'Hmm… All right, I’m at home on Saturday at two.', 'همم… حسنًا، أكون في البيت يوم السبت الساعة الثانية.'], opts: [['Çok teşekkür ederim, cumartesi görüşürüz!', 'z', true, 'Warm words repair the hard start.', 'كلمات دافئة تصلح البداية الجافة.']] },
    z: { say: ['Kemal Bey', 'Görüşürüz, iyi günler!', 'See you, have a good day!', 'إلى اللقاء، طاب يومك!'], end: true }
  },
  recap: [['Where is the flat?', 'أين الشقة؟', 'Şişli’de, ikinci katta.'], ['What is in the room?', 'ماذا في الغرفة؟', 'Yatak ve dolap.'], ['How much is the rent?', 'كم الإيجار؟', 'On iki bin lira.'], ['When can you see it?', 'متى يمكنك رؤيتها؟', 'Cumartesi saat ikide.']]
},
again: [['Now call without choices. Say all your questions aloud: place, floor, furniture, internet, rent, visit.', 'اتصل الآن دون خيارات. قل أسئلتك كلها بصوت عالٍ: المكان والطابق والأثاث والإنترنت والإيجار والزيارة.'], ['Then change roles: you are the owner. Describe your own room.', 'ثم بدّل الأدوار: أنت صاحب الشقة. صف غرفتك.']]
});
