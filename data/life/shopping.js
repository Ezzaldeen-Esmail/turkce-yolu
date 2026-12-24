/* Real life · Shopping. Original dialogue. Prices are examples. */
TY.scenario('shopping', {
level: 'A1', min: 20,
can: [['Ask for a size and a colour', 'طلب مقاس ولون'], ['Ask the price and say that it is too much', 'السؤال عن السعر وقول إنه غالٍ'], ['Ask about changing something', 'السؤال عن التبديل']],
listen: ['First time: what does Lina buy? Second time: which size and colour?', 'المرة الأولى: ماذا تشتري لينا؟ المرة الثانية: أي مقاس ولون؟'],
scene: ['It is getting cold. Lina needs a coat and goes into a shop.', 'الجو يبرد. تحتاج لينا إلى معطف فتدخل متجرًا.'],
lines: [
  ['Tezgâhtar', 'Hoş geldiniz, yardım edebilir miyim?', 'Welcome, can I help you?', 'أهلًا، هل يمكنني المساعدة؟'],
  ['Lina', 'Merhaba, bir mont istiyorum. Vitrindeki mavi mont ne kadar?', 'Hello, I’d like a coat. How much is the blue coat in the window?', 'مرحبًا، أريد معطفًا. بكم المعطف الأزرق في الواجهة؟'],
  ['Tezgâhtar', 'Bin sekiz yüz lira. Kaç beden giyiyorsunuz?', '1,800 lira. What size do you wear?', '1800 ليرة. ما مقاسك؟'],
  ['Lina', 'Medium. Deneyebilir miyim?', 'Medium. May I try it on?', 'متوسط. هل يمكنني تجربته؟'],
  ['Tezgâhtar', 'Tabii, kabin arkada, solda.', 'Of course, the fitting room is at the back, on the left.', 'طبعًا، غرفة القياس في الخلف على اليسار.'],
  ['Lina', 'Biraz büyük. Daha küçüğü var mı?', 'It’s a bit big. Is there a smaller one?', 'كبير قليلًا. هل يوجد أصغر منه؟'],
  ['Tezgâhtar', 'Mavi yok ama siyah var.', 'Not in blue, but there is a black one.', 'لا يوجد أزرق لكن يوجد أسود.'],
  ['Lina', 'Bu çok güzel! Ama biraz pahalı. İndirim var mı?', 'This is lovely! But it’s a bit expensive. Is there a discount?', 'هذا جميل جدًا! لكنه غالٍ قليلًا. هل يوجد خصم؟'],
  ['Tezgâhtar', 'Bugün yüzde on indirim var.', 'There is ten per cent off today.', 'اليوم خصم عشرة بالمئة.'],
  ['Lina', 'Tamam, alıyorum. Değiştirmek mümkün mü?', 'OK, I’ll take it. Is it possible to change it?', 'حسنًا، سآخذه. هل يمكن تبديله؟'],
  ['Tezgâhtar', 'Evet, on dört gün. Fişi saklayın lütfen. Güle güle kullanın!', 'Yes, for fourteen days. Please keep the receipt. Enjoy using it!', 'نعم، خلال أربعة عشر يومًا. احتفظي بالإيصال من فضلك. مبارك عليك!']
],
words: [['beden', 'size', 'مقاس'], ['kabin', 'fitting room', 'غرفة القياس'], ['indirim', 'discount', 'خصم'], ['fiş', 'receipt', 'إيصال'], ['vitrin', 'shop window', 'واجهة المتجر'], ['mont', 'coat, warm jacket', 'معطف'], ['kasa', 'till, cash desk', 'الصندوق'], ['poşet', 'carrier bag', 'كيس']],
phrases: [
  ['Deneyebilir miyim?', 'May I try it on?', 'هل يمكنني تجربته؟', 'Bu ayakkabıyı deneyebilir miyim?'],
  ['Daha küçüğü var mı?', 'Is there a smaller one?', 'هل يوجد أصغر؟', 'Daha büyüğü var mı?'],
  ['Sadece bakıyorum.', 'I’m just looking.', 'أنظر فقط.', 'Teşekkürler, sadece bakıyorum.'],
  ['Güle güle kullanın!', 'said when somebody buys something new', 'مبارك عليك (لشيء جديد)', 'Yeni telefon mu? Güle güle kullan!']
],
grammar: [['a1-ki', ['Vitrindeki mont: the coat in the window, that one and no other.', '‏vitrindeki mont: المعطف الذي في الواجهة بالذات.']], ['a1-daha', ['Daha küçük, daha büyük, daha ucuz: the three comparisons you need in a shop.', '‏daha küçük, daha büyük, daha ucuz: المقارنات الثلاث التي تحتاجها في المتجر.']]],
notes: [['The rule about fourteen days is only part of this dialogue. Shops have different rules, so always ask.', 'مدة الأربعة عشر يومًا جزء من هذا الحوار فقط. تختلف القواعد بين المتاجر، فاسأل دائمًا.'], ['In shops with price labels people usually do not bargain. In a bazaar you may ask: Son fiyat ne kadar? (What is your last price?)', 'في المتاجر ذات الأسعار المكتوبة لا يساوم الناس عادة. في البازار يمكنك أن تسأل: ‏Son fiyat ne kadar?‎ (ما آخر سعر؟)']],
q: [
  ['a1-numbers', ['mc', 'Mont kaç lira?', ['1.800', '1.080', '8.100'], 0, 'Bin sekiz yüz.', '‏Bin sekiz yüz.']],
  ['a1-daha', ['mc', 'İlk mont nasıl?', ['Biraz büyük', 'Biraz küçük', 'Çok eski'], 0, '“Biraz büyük.”', '«Biraz büyük.»']],
  ['a1-var-yok', ['tf', 'Mavi montun küçüğü var.', false, '“Mavi yok ama siyah var.”', '«Mavi yok ama siyah var.»']],
  ['a1-konum', ['mc', 'Kabin nerede?', ['Arkada, solda', 'Önde, sağda', 'Üst katta'], 0, '“Kabin arkada, solda.”', '«Kabin arkada, solda.»']],
  ['a1-numbers', ['tr', 'How much is this coat?', 'بكم هذا المعطف؟', 'Bu mont ne kadar?|Bu mont kaç lira?']]
],
aloud: ['Sadece bakıyorum, teşekkürler.', 'Deneyebilir miyim?', 'Daha küçüğü var mı?', 'İndirim var mı?'],
role: { goal: ['Buy shoes. Find out the price, try them on, and ask for another size.', 'اشترِ حذاء. اعرف السعر وجرّبه واطلب مقاسًا آخر.'], start: 'a', steps: {
  a: { say: ['Tezgâhtar', 'Buyurun, hoş geldiniz!', 'Come in, welcome!', 'تفضل، أهلًا بك!'], opts: [['Merhaba. Şu siyah ayakkabı ne kadar?', 'b', true, 'You point at them: şu.', 'تشير إليه: ‏şu.'], ['Siyah ayakkabı kim?', 'a', false, 'Kim asks about people.', '‏kim للأشخاص.'], ['Ayakkabı!', 'b', false, 'She understands, but a greeting and a question are friendlier.', 'ستفهم، لكن التحية والسؤال ألطف.']] },
  b: { say: ['Tezgâhtar', 'Bin iki yüz lira. Kaç numara giyiyorsunuz?', '1,200 lira. What size do you wear?', '1200 ليرة. ما مقاسك؟'], opts: [['Kırk iki. Deneyebilir miyim?', 'c', true, 'The number and a polite request.', 'الرقم وطلب مهذب.'], ['Kırk iki yaşındayım.', 'b', false, 'That is your age. For shoes: Kırk iki.', 'هذا عمرك. للحذاء: ‏Kırk iki.']] },
  c: { say: ['Tezgâhtar', 'Tabii, buyurun. Nasıl, rahat mı?', 'Of course, here you are. How are they, comfortable?', 'طبعًا، تفضل. كيف هو، مريح؟'], opts: [['Biraz dar. Daha büyüğü var mı?', 'd', true, 'Problem first, then the question.', 'المشكلة أولًا ثم السؤال.'], ['Dar değil mi var?', 'c', false, 'The words are mixed up. Say: Biraz dar. Daha büyüğü var mı?', 'الكلمات مختلطة. قل: ‏Biraz dar. Daha büyüğü var mı?']] },
  d: { say: ['Tezgâhtar', 'Var, buyurun. Kırk üç.', 'Yes, here you are. Forty-three.', 'نعم، تفضل. ثلاثة وأربعون.'], opts: [['Bu çok rahat. Alıyorum. Kasa nerede?', 'e', true, 'Alıyorum: I’ll take them.', '‏Alıyorum: سآخذه.'], ['Bu ayakkabı alıyorum.', 'e', false, 'After bu you need -(y)I: Bu ayakkabıyı alıyorum.', 'بعد bu تحتاج ‎-(y)I: ‏Bu ayakkabıyı alıyorum.']] },
  e: { say: ['Tezgâhtar', 'Kasa kapının yanında. Güle güle kullanın!', 'The till is next to the door. Enjoy them!', 'الصندوق بجانب الباب. مبارك عليك!'], opts: [['Teşekkür ederim, kolay gelsin!', 'z', true, 'The kind goodbye to somebody at work.', 'الوداع اللطيف لمن يعمل.'], ['Güle güle!', 'z', false, 'You are leaving, so not Güle güle. Say Teşekkürler, iyi günler!', 'أنت المغادر فلا تقل Güle güle. قل ‏Teşekkürler, iyi günler!']] },
  z: { say: ['Tezgâhtar', 'Sağ olun, iyi günler!', 'Thank you, have a good day!', 'شكرًا، طاب يومك!'], end: true } },
  recap: [['How much are the shoes?', 'بكم الحذاء؟', 'Bin iki yüz lira.'], ['Which size is right?', 'أي مقاس مناسب؟', 'Kırk üç.'], ['Where is the till?', 'أين الصندوق؟', 'Kapının yanında.']] },
again: [['Now buy a present for your mother, without choices. Say all your questions aloud.', 'اشترِ الآن هدية لأمك دون خيارات. قل كل أسئلتك بصوت عالٍ.'], ['Change roles: you are the shop assistant and there is no discount.', 'بدّل الأدوار: أنت البائع ولا يوجد خصم.']]
});
