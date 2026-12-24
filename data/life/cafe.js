/* Real life · Café and restaurant. Original dialogue. Prices are examples. */
TY.scenario('cafe', {
level: 'A1', min: 20,
can: [['Ask for a table and order', 'طلب طاولة والطلب من القائمة'], ['Say what you do not eat', 'قول ما لا تأكله'], ['Ask for the bill and pay', 'طلب الحساب والدفع']],
listen: ['First time: what do they order? Second time: what does Hana not eat?', 'المرة الأولى: ماذا يطلبان؟ المرة الثانية: ما الذي لا تأكله هنا؟'],
scene: ['Hana and Emre are hungry. They find a small restaurant near the ferry.', 'هنا وإمره جائعان ويجدان مطعمًا صغيرًا قرب العبّارة.'],
lines: [
  ['Garson', 'Hoş geldiniz! Kaç kişisiniz?', 'Welcome! How many are you?', 'أهلًا بكم! كم شخصًا أنتم؟'],
  ['Emre', 'Hoş bulduk. İki kişiyiz.', 'Thank you. There are two of us.', 'أهلًا بك. نحن اثنان.'],
  ['Garson', 'Buyurun, pencerenin yanındaki masa boş. Menü burada.', 'Here you are, the table by the window is free. Here is the menu.', 'تفضلا، الطاولة بجانب النافذة فارغة. هذه القائمة.'],
  ['Hana', 'Teşekkürler. Mercimek çorbasında et var mı?', 'Thank you. Is there meat in the lentil soup?', 'شكرًا. هل في حساء العدس لحم؟'],
  ['Garson', 'Hayır, et yok.', 'No, there is no meat.', 'لا، لا يوجد لحم.'],
  ['Hana', 'Güzel, ben et yemiyorum. Bir mercimek çorbası, lütfen.', 'Good, I don’t eat meat. One lentil soup, please.', 'جيد، أنا لا آكل اللحم. حساء عدس من فضلك.'],
  ['Emre', 'Ben tavuk şiş alabilir miyim? Acı olmasın.', 'May I have the chicken skewers? Not spicy, please.', 'هل يمكنني أن آخذ شيش دجاج؟ بلا حار.'],
  ['Garson', 'Tabii. İçecek?', 'Of course. Something to drink?', 'طبعًا. مشروب؟'],
  ['Hana', 'İki ayran, lütfen.', 'Two ayran, please.', 'كأسا عيران من فضلك.'],
  ['Emre', '(Yemekten sonra) Elinize sağlık, çok lezzetliydi! Hesabı alabilir miyiz?', '(After the meal) Compliments to the cook, it was delicious! May we have the bill?', '(بعد الطعام) سلمت أيديكم، كان لذيذًا جدًا! هل يمكننا الحصول على الحساب؟'],
  ['Garson', 'Afiyet olsun. Nakit mi, kart mı?', 'Glad you enjoyed it. Cash or card?', 'بالعافية. نقدًا أم بالبطاقة؟'],
  ['Hana', 'Kart, lütfen.', 'Card, please.', 'بالبطاقة من فضلك.']
],
words: [['menü', 'menu', 'قائمة الطعام'], ['hesap', 'bill', 'الحساب'], ['acı', 'spicy', 'حار'], ['içecek', 'drink', 'مشروب'], ['nakit', 'cash', 'نقدًا'], ['kart', 'card', 'بطاقة'], ['tuz', 'salt', 'ملح'], ['peçete', 'napkin', 'منديل']],
phrases: [
  ['… alabilir miyim?', 'May I have …?', 'هل يمكنني أن آخذ …؟', 'Bir çay alabilir miyim?'],
  ['… acı olmasın.', 'Not spicy, please.', 'بلا حار من فضلك.', 'Benimki acı olmasın.'],
  ['… var mı?', 'Is there … in it? Do you have …?', 'هل يوجد …؟', 'Çorbada et var mı?'],
  ['Elinize sağlık!', 'Thanks to the one who cooked', 'سلمت يداك!', 'Çok güzeldi, elinize sağlık!']
],
grammar: [['a1-rica', ['Alabilir miyim? for one person, alabilir miyiz? when you ask for the table.', '‏Alabilir miyim?‎ لشخص واحد، و alabilir miyiz? عندما تطلب للجميع.']], ['a1-tamlama', ['Mercimek çorbası, tavuk şiş: food names are kinds of things, so most of them end in -(s)I.', '‏mercimek çorbası: أسماء الأطعمة أنواع، لذلك ينتهي معظمها بـ ‎-(s)I.']]],
notes: [['Acı olmasın uses grammar from later. Learn it as one phrase.', 'تستخدم Acı olmasın قاعدة لاحقة. احفظها عبارة واحدة.'], ['If you have an allergy, say it clearly: Fıstığa alerjim var. (I’m allergic to pistachios/nuts.) Then ask about each dish.', 'إذا كانت لديك حساسية فقلها بوضوح: ‏Fıstığa alerjim var‎ (عندي حساسية من الفستق) ثم اسأل عن كل طبق.']],
q: [
  ['a1-numbers', ['mc', 'Kaç kişiler?', ['İki', 'Üç', 'Dört'], 0, '“İki kişiyiz.”', '«İki kişiyiz.»']],
  ['a1-iyor', ['mc', 'Hana ne yemiyor?', ['Et', 'Çorba', 'Ekmek'], 0, '“Ben et yemiyorum.”', '«Ben et yemiyorum.»']],
  ['a1-konum', ['mc', 'Hangi masa boş?', ['Pencerenin yanındaki', 'Kapının önündeki', 'Bahçedeki'], 0, '“Pencerenin yanındaki masa boş.”', '«Pencerenin yanındaki masa boş.»']],
  ['a1-var-yok', ['tf', 'Mercimek çorbasında et var.', false, '“Hayır, et yok.”', '«Hayır, et yok.»']],
  ['a1-rica', ['tr', 'May I have the bill?', 'هل يمكنني الحصول على الحساب؟', 'Hesabı alabilir miyim?|Hesap alabilir miyim?|Hesabı alabilir miyim, lütfen?']]
],
aloud: ['İki kişiyiz.', 'Ben et yemiyorum.', 'Hesabı alabilir miyiz?', 'Elinize sağlık, çok lezzetliydi!'],
role: { goal: ['Order for yourself. Ask one question about the food, say what you don’t want, and pay.', 'اطلب لنفسك. اسأل سؤالًا عن الطعام وقل ما لا تريده وادفع.'], start: 'a', steps: {
  a: { say: ['Garson', 'Hoş geldiniz! Ne istiyorsunuz?', 'Welcome! What would you like?', 'أهلًا! ماذا تريد؟'], opts: [['Menüyü alabilir miyim?', 'b', true, 'Polite, and it gives you time.', 'مهذب ويمنحك وقتًا.'], ['Menü ver!', 'b', false, 'An order. Say … alabilir miyim?', 'صيغة أمر. قل ‏… alabilir miyim?'], ['Menü nerede oturuyor?', 'a', false, 'This asks where the menu lives.', 'هذه تسأل أين تسكن القائمة.']] },
  b: { say: ['Garson', 'Buyurun. Bugün köfte çok güzel.', 'Here you are. The meatballs are very good today.', 'تفضل. الكفتة ممتازة اليوم.'], opts: [['Köfte acı mı?', 'c', true, 'acı is an adjective: mı.', '‏acı صفة: ‏mı.'], ['Köfte acı var mı?', 'c', false, 'With an adjective no var: Köfte acı mı? Or: Köftede acı var mı?', 'مع الصفة لا نضع var: ‏Köfte acı mı?'], ['Köfte acı değil mi?', 'c', false, 'Possible, but it sounds as if you expect it to be spicy.', 'ممكنة لكنها توحي بأنك تتوقع أنها حارة.']] },
  c: { say: ['Garson', 'Biraz acı. İsterseniz acısız da var.', 'A little spicy. If you like, there is a mild one too.', 'حارة قليلًا. إن أردت يوجد بلا حار أيضًا.'], opts: [['Acısız olsun, lütfen. Bir de su.', 'd', true, 'Clear and natural.', 'واضحة وطبيعية.'], ['Acı istemiyorum, su istiyorum.', 'd', false, 'He understands. Softer: Acısız olsun, lütfen.', 'سيفهم. الألطف: ‏Acısız olsun, lütfen.']] },
  d: { say: ['Garson', 'Buyurun, afiyet olsun!', 'Here you are, enjoy your meal!', 'تفضل، بالعافية!'], opts: [['Teşekkürler! Hesabı sonra alabilir miyim?', 'e', true, 'Thanks first, then the request.', 'الشكر أولًا ثم الطلب.'], ['Size de!', 'e', false, 'Kind, but he is working. Teşekkürler is enough.', 'لطيفة، لكنه يعمل. تكفي Teşekkürler.']] },
  e: { say: ['Garson', 'Tabii. Hesap üç yüz seksen lira. Nakit mi, kart mı?', 'Of course. The bill is 380 lira. Cash or card?', 'طبعًا. الحساب 380 ليرة. نقدًا أم بالبطاقة؟'], opts: [['Kart, lütfen. Elinize sağlık!', 'z', true, 'He will be happy to hear it.', 'سيسعده سماع ذلك.'], ['Kart.', 'z', false, 'Enough. A thank you to the cook is a nice habit.', 'تكفي، لكن شكر الطباخ عادة جميلة.']] },
  z: { say: ['Garson', 'Afiyet olsun, yine bekleriz!', 'Glad you enjoyed it, come again!', 'بالعافية، ننتظرك مرة أخرى!'], end: true } },
  recap: [['What is good today?', 'ما الطبق الجيد اليوم؟', 'Köfte.'], ['Is it spicy?', 'هل هو حار؟', 'Biraz acı, acısız da var.'], ['How much is it?', 'كم الحساب؟', 'Üç yüz seksen lira.']] },
again: [['Order without choices, aloud: a starter, a main dish, a drink. One of them is for a friend who eats no meat.', 'اطلب بصوت عالٍ دون خيارات: مقبلات وطبق رئيسي ومشروب. أحدها لصديق لا يأكل اللحم.'], ['Change roles: you are the waiter.', 'بدّل الأدوار: أنت النادل.']]
});
