/* Real life · University registration. Original dialogue. */
TY.scenario('university', {
level: 'A1', min: 20,
can: [['Ask what you need at student affairs', 'السؤال عما تحتاجه في شؤون الطلاب'], ['Give your details', 'إعطاء بياناتك'], ['Understand “come back tomorrow, bring this”', 'فهم «تعال غدًا وأحضر هذا»']],
listen: ['First time: what is missing? Second time: when must she come back?', 'المرة الأولى: ما الذي ينقص؟ المرة الثانية: متى يجب أن تعود؟'],
scene: ['Hana is at the student affairs office on registration day. There is a long queue.', 'هنا في مكتب شؤون الطلاب يوم التسجيل، والطابور طويل.'],
lines: [
  ['Memur', 'Sıradaki! Buyurun.', 'Next! Yes, please.', 'التالي! تفضلي.'],
  ['Hana', 'İyi günler. Kayıt için geldim.', 'Good day. I’ve come to register.', 'نهارك سعيد. جئت للتسجيل.'],
  ['Memur', 'Hangi bölüm?', 'Which department?', 'أي قسم؟'],
  ['Hana', 'Türkçe hazırlık, sonra mimarlık.', 'Turkish preparatory year, then architecture.', 'السنة التحضيرية للتركية ثم الهندسة المعمارية.'],
  ['Memur', 'Pasaport, diploma ve iki fotoğraf, lütfen.', 'Passport, diploma and two photos, please.', 'جواز السفر والشهادة وصورتان من فضلك.'],
  ['Hana', 'Pasaportum ve diplomam burada. Fotoğrafım yok.', 'My passport and diploma are here. I have no photo.', 'جواز سفري وشهادتي هنا. ليس معي صورة.'],
  ['Memur', 'Sorun değil. Kampüste fotoğrafçı var, kantinin yanında.', 'No problem. There is a photographer on campus, next to the canteen.', 'لا مشكلة. يوجد مصور في الحرم الجامعي بجانب المقصف.'],
  ['Hana', 'Bugün saat kaça kadar açıksınız?', 'Until what time are you open today?', 'حتى أي ساعة أنتم مفتوحون اليوم؟'],
  ['Memur', 'Beşe kadar. Ama on ikiden bire kadar mola var. Bu formu da doldurun.', 'Until five. But there is a break from twelve to one. And please fill in this form.', 'حتى الخامسة. لكن توجد استراحة من الثانية عشرة إلى الواحدة. واملئي هذه الاستمارة أيضًا.'],
  ['Hana', 'Anladım. Fotoğraf çektikten sonra tekrar geliyorum. Teşekkürler!', 'I see. I’ll come back after I’ve had a photo taken. Thank you!', 'فهمت. سأعود بعد التقاط الصورة. شكرًا!']
],
words: [['kayıt', 'registration', 'تسجيل'], ['bölüm', 'department', 'قسم'], ['belge', 'document', 'وثيقة'], ['sıra', 'queue, turn', 'طابور / دور'], ['öğrenci kartı', 'student card', 'بطاقة طالب'], ['ders programı', 'timetable', 'جدول الدروس'], ['danışman', 'adviser', 'مرشد أكاديمي'], ['harç', 'tuition fee', 'رسوم الدراسة']],
phrases: [
  ['… için geldim.', 'I’ve come for …', 'جئت من أجل …', 'Kayıt için geldim.'],
  ['Hangi belgeler lazım?', 'Which documents do I need?', 'أي وثائق تلزم؟', 'Kayıt için hangi belgeler lazım?'],
  ['Saat kaça kadar açıksınız?', 'Until what time are you open?', 'حتى أي ساعة أنتم مفتوحون؟', 'Cuma günü saat kaça kadar açıksınız?'],
  ['Sıra kimde?', 'Whose turn is it?', 'دور من؟', 'Affedersiniz, sıra kimde?']
],
grammar: [['a1-poss', ['Pasaportum var, fotoğrafım yok: what you have with you.', '‏Pasaportum var, fotoğrafım yok: ما معك وما ليس معك.']], ['a1-saat', ['on ikiden bire kadar: the usual sentence for a lunch break.', '‏on ikiden bire kadar: الجملة المعتادة لاستراحة الغداء.']]],
notes: [['Which documents you need depends on your university and changes. This is only a language exercise: check the official page of your university.', 'تختلف الوثائق المطلوبة من جامعة إلى أخرى وتتغير. هذا تمرين لغوي فقط: راجع الصفحة الرسمية لجامعتك.']],
q: [
  ['a1-poss', ['mc', 'Hana’nın nesi yok?', ['Fotoğrafı', 'Pasaportu', 'Diploması'], 0, '“Fotoğrafım yok.”', '«Fotoğrafım yok.»']],
  ['a1-konum', ['mc', 'Fotoğrafçı nerede?', ['Kantinin yanında', 'Ofisin karşısında', 'Üst katta'], 0, '“Kantinin yanında.”', '«Kantinin yanında.»']],
  ['a1-saat', ['mc', 'Ofis ne zaman kapalı?', ['12.00–13.00', '13.00–17.00', '10.00–11.00'], 0, '“On ikiden bire kadar mola var.”', '«On ikiden bire kadar mola var.»']],
  ['a1-saat', ['tf', 'Ofis bugün altıya kadar açık.', false, '“Beşe kadar.”', '«Beşe kadar.»']],
  ['a1-poss', ['tr', 'I have no photo.', 'ليس معي صورة.', 'Fotoğrafım yok.|Benim fotoğrafım yok.']]
],
aloud: ['Kayıt için geldim.', 'Hangi belgeler lazım?', 'Pasaportum burada.', 'Saat kaça kadar açıksınız?'],
role: { goal: ['You need a student card. Find out what is needed, where to go, and when it is ready.', 'تحتاج إلى بطاقة طالب. اعرف ما المطلوب وأين تذهب ومتى تكون جاهزة.'], start: 'a', steps: {
  a: { say: ['Memur', 'Buyurun, hoş geldiniz.', 'Yes, welcome.', 'تفضل، أهلًا بك.'], opts: [['İyi günler, öğrenci kartı için geldim.', 'b', true, 'One sentence and she knows everything.', 'جملة واحدة وتعرف كل شيء.'], ['Kart ver.', 'b', false, 'Too hard for an office. Use … için geldim.', 'جافة جدًا في دائرة. استخدم ‏… için geldim.'], ['Ben öğrenci kartıyım.', 'a', false, 'This says “I am a student card”.', 'هذه تعني «أنا بطاقة طالب».']] },
  b: { say: ['Memur', 'Tamam. Adınız ve numaranız?', 'All right. Your name and number?', 'حسنًا. اسمك ورقمك؟'], opts: [['Adım Omar. Numaram 2045.', 'c', true, 'Both answers, short and clear.', 'جوابان قصيران وواضحان.'], ['Ad Omar, numara 2045.', 'c', false, 'Understood. With “my”: Adım …, numaram …', 'مفهومة. مع «ـي»: ‏Adım …, numaram …']] },
  c: { say: ['Memur', 'Bir fotoğraf lazım. Var mı?', 'I need a photo. Do you have one?', 'تلزم صورة. هل معك؟'], opts: [['Var, buyurun. Kart ne zaman hazır?', 'd', true, 'You give it and ask the next question.', 'تعطيها وتسأل السؤال التالي.'], ['Evet, varım.', 'c', false, 'Varım is “I’m in, count on me”. For a thing: var.', '‏varım تعني «أنا موجود/مشارك». للشيء: ‏var.']] },
  d: { say: ['Memur', 'Perşembe günü, öğleden sonra. İkinci kattan alın.', 'On Thursday afternoon. Collect it from the second floor.', 'يوم الخميس بعد الظهر. استلمها من الطابق الثاني.'], opts: [['Perşembe, ikinci kat. Teşekkür ederim, kolay gelsin!', 'z', true, 'Repeat, thank, and wish her easy work.', 'كرر واشكر وتمنَّ لها عملًا سهلًا.'], ['Tamam.', 'z', false, 'Repeat the day and the floor, so that you are sure.', 'كرر اليوم والطابق لتتأكد.']] },
  z: { say: ['Memur', 'Sağ olun, iyi dersler!', 'Thank you, enjoy your lessons!', 'شكرًا، دروسًا موفقة!'], end: true } },
  recap: [['What was needed?', 'ما الذي كان مطلوبًا؟', 'Bir fotoğraf.'], ['When is it ready?', 'متى تكون جاهزة؟', 'Perşembe günü, öğleden sonra.'], ['Where do you collect it?', 'من أين تستلمها؟', 'İkinci kattan.']] },
again: [['Without choices: register for a Turkish course. Name, country, level, days, price.', 'دون خيارات: سجّل في دورة تركية. الاسم والبلد والمستوى والأيام والسعر.'], ['Change roles: you are the clerk and one document is missing.', 'بدّل الأدوار: أنت الموظف وتنقص وثيقة.']]
});
