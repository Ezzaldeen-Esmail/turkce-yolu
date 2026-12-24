/* Real life · Official appointments. Original dialogue. Language practice only: no legal advice. */
TY.scenario('office', {
level: 'A2', min: 20,
can: [['Say why you have come to an office', 'قول سبب قدومك إلى دائرة رسمية'], ['Understand what is missing', 'فهم ما ينقص'], ['Ask what happens next', 'السؤال عن الخطوة التالية']],
listen: ['First time: why has Omar come? Second time: what is missing, and what does he do?', 'المرة الأولى: لماذا جاء عمر؟ المرة الثانية: ما الذي ينقص وماذا يفعل؟'],
scene: ['Omar’s student residence permit ends next month. He has an appointment to renew it.', 'تنتهي إقامة عمر الطلابية الشهر القادم ولديه موعد لتجديدها.'],
lines: [
  ['Güvenlik', 'Buyurun, randevunuz var mı?', 'Yes, do you have an appointment?', 'تفضل، هل لديك موعد؟'],
  ['Omar', 'Evet, saat dokuz buçukta. İkamet izni için geldim.', 'Yes, at half past nine. I’ve come about my residence permit.', 'نعم، في التاسعة والنصف. جئت من أجل إذن الإقامة.'],
  ['Güvenlik', 'Birinci kat, dört numaralı masa. Sıra numarası alın.', 'First floor, desk four. Take a number.', 'الطابق الأول، المكتب رقم أربعة. خذ رقمًا.'],
  ['Memur', 'İyi günler. İlk başvuru mu, uzatma mı?', 'Good day. Is it a first application or an extension?', 'نهارك سعيد. طلب أول أم تمديد؟'],
  ['Omar', 'Uzatma. İzin gelecek ay bitiyor.', 'An extension. The permit ends next month.', 'تمديد. ينتهي الإذن الشهر القادم.'],
  ['Memur', 'Belgelerinize bakayım … Öğrenci belgeniz eksik.', 'Let me look at your documents … Your student certificate is missing.', 'دعني أرى وثائقك … وثيقة الطالب ناقصة.'],
  ['Omar', 'Çok özür dilerim. Üniversiteden hemen alırım. Bugün tekrar gelir miyim?', 'I’m very sorry. I’ll get it from the university right away. Shall I come back today?', 'أعتذر كثيرًا. سأحضرها من الجامعة فورًا. هل أعود اليوم؟'],
  ['Memur', 'Saat dörde kadar buradayız. Sıra almayın, doğrudan bana gelin.', 'We’re here until four. Don’t take a number, come straight to me.', 'نحن هنا حتى الرابعة. لا تأخذ رقمًا، تعال إليّ مباشرة.'],
  ['Omar', 'Çok teşekkür ederim. Sonra ne olacak?', 'Thank you very much. What will happen after that?', 'شكرًا جزيلًا. ماذا سيحدث بعد ذلك؟'],
  ['Memur', 'Telefonunuza mesaj gelir. Kartınız posta ile adresinize gelir.', 'You’ll get a message on your phone. Your card comes to your address by post.', 'تصلك رسالة على هاتفك. وتصل بطاقتك إلى عنوانك بالبريد.']
],
words: [['başvuru', 'application', 'طلب'], ['ikamet izni', 'residence permit', 'إذن إقامة'], ['uzatma', 'extension', 'تمديد'], ['eksik', 'missing, incomplete', 'ناقص'], ['belge', 'document', 'وثيقة'], ['fotokopi', 'photocopy', 'نسخة'], ['imza', 'signature', 'توقيع'], ['randevu', 'appointment', 'موعد']],
phrases: [
  ['… için geldim.', 'I’ve come about …', 'جئت من أجل …', 'İkamet izni için geldim.'],
  ['Eksik belge var mı?', 'Is any document missing?', 'هل هناك وثيقة ناقصة؟', 'Bakar mısınız, eksik belge var mı?'],
  ['Bunu yazar mısınız?', 'Would you write that down?', 'هل تكتب لي هذا؟', 'Anlamadım, bunu buraya yazar mısınız?'],
  ['Sonra ne olacak?', 'What will happen next?', 'ماذا سيحدث بعد ذلك؟', 'Kart kaç gün sonra gelecek, sonra ne olacak?']
],
grammar: [['a2-ar', ['Mesaj gelir, kartınız gelir: how it always goes. Hemen alırım: a promise.', '‏Mesaj gelir, kartınız gelir: هكذا يجري الأمر دائمًا. ‏Hemen alırım: وعد.']], ['a2-emir', ['The clerk’s instructions: alın, almayın, gelin.', 'تعليمات الموظف: ‏alın, almayın, gelin.']]],
notes: [['Rules, documents and offices change. This is a language exercise and not legal advice: check the official website or your university’s international office.', 'تتغير القواعد والوثائق والدوائر. هذا تمرين لغوي وليس نصيحة قانونية: راجع الموقع الرسمي أو مكتب الطلاب الدوليين في جامعتك.'], ['Do not sign a text you do not understand. Say: Önce okuyayım, or ask: Bunu açıklar mısınız?', 'لا توقع نصًا لا تفهمه. قل: ‏Önce okuyayım‎ أو اسأل: ‏Bunu açıklar mısınız?']],
q: [
  ['a1-saat', ['mc', 'Omar’ın randevusu kaçta?', ['9.30', '4.00', '10.30'], 0, '“Saat dokuz buçukta.”', '«Saat dokuz buçukta.»']],
  ['a1-var-yok', ['mc', 'Hangi belge eksik?', ['Öğrenci belgesi', 'Pasaport', 'Fotoğraf'], 0, '“Öğrenci belgeniz eksik.”', '«Öğrenci belgeniz eksik.»']],
  ['a2-emir', ['tf', 'Omar ikinci kez yine sıra numarası alacak.', false, '“Sıra almayın, doğrudan bana gelin.”', '«Sıra almayın, doğrudan bana gelin.»']],
  ['a2-ar', ['mc', 'Kart nasıl gelir?', ['Posta ile', 'Telefonla', 'Arkadaşı getirir'], 0, '“Kartınız posta ile adresinize gelir.”', '«Kartınız posta ile adresinize gelir.»']],
  ['a2-rica', ['tr', 'Would you write that down here? (siz)', 'هل تكتبون هذا هنا؟', 'Bunu buraya yazar mısınız?|Bunu yazar mısınız?|Buraya yazar mısınız?']]
],
aloud: ['İkamet izni için geldim.', 'Eksik belge var mı?', 'Bunu yazar mısınız?', 'Sonra ne olacak?'],
role: { goal: ['You have moved house and must register your new address. Find out what is needed and how long it takes.', 'انتقلت إلى بيت جديد وعليك تسجيل عنوانك. اعرف ما المطلوب وكم يستغرق.'], start: 'a', steps: {
  a: { say: ['Memur', 'Sıradaki, buyurun.', 'Next, please.', 'التالي، تفضل.'], opts: [['İyi günler. Yeni eve taşındım, adres kaydı için geldim.', 'b', true, 'What happened, and what you need.', 'ماذا حدث وماذا تحتاج.'], ['Adres!', 'b', false, 'One word is not enough. Use … için geldim.', 'كلمة واحدة لا تكفي. استخدم ‏… için geldim.']] },
  b: { say: ['Memur', 'Kimlik ve kira sözleşmesi, lütfen.', 'ID and rental contract, please.', 'الهوية وعقد الإيجار من فضلك.'], opts: [['Buyurun. Eksik belge var mı?', 'c', true, 'You check at once.', 'تتأكد فورًا.'], ['Pardon, anlamadım. Tekrar eder misiniz?', 'b2', true, 'The aorist question: polite and clear.', 'سؤال مهذب وواضح.'], ['Sözleşme yok, gitmek istiyorum.', 'b2', false, 'Do not give up. Ask what else is possible.', 'لا تستسلم. اسأل عن الحل.']] },
  b2: { say: ['Memur', 'Kimliğiniz ve evinizin kira kâğıdı.', 'Your ID and the rental paper for your home.', 'هويتك وورقة إيجار بيتك.'], opts: [['Ha, tamam. İkisi de burada, buyurun.', 'c', true, 'Now you understand.', 'الآن فهمت.']] },
  c: { say: ['Memur', 'Fotokopi lazım. Karşıdaki kırtasiyede çekerler.', 'I need a photocopy. They make them at the stationer’s across the road.', 'تلزم نسخة. يصورونها في القرطاسية المقابلة.'], opts: [['Tamam, hemen getiririm. Tekrar sıra alayım mı?', 'd', true, 'A promise, and a clever question.', 'وعد وسؤال ذكي.'], ['Hayır, siz çekin.', 'c', false, 'An order to a clerk does not help. Ask: Siz çeker misiniz?', 'الأمر للموظف لا يفيد. اسأل: ‏Siz çeker misiniz?']] },
  d: { say: ['Memur', 'Gerek yok, doğrudan bana gelin. İşlem beş dakika sürer.', 'No need, come straight to me. It takes five minutes.', 'لا حاجة، تعال إليّ مباشرة. المعاملة تستغرق خمس دقائق.'], opts: [['Beş dakika, harika! Sonra ne olacak?', 'z', true, 'Always ask about the next step.', 'اسأل دائمًا عن الخطوة التالية.'], ['Beş dakikada fotokopi mi?', 'd2', false, 'You mixed up the copy and the registration. Listen again.', 'خلطت بين النسخة والتسجيل. استمع مجددًا.']] },
  d2: { say: ['Memur', 'Hayır, kayıt beş dakika sürer.', 'No, the registration takes five minutes.', 'لا، التسجيل يستغرق خمس دقائق.'], opts: [['Anladım, teşekkür ederim. Sonra ne olacak?', 'z', true, 'Clear now.', 'واضح الآن.']] },
  z: { say: ['Memur', 'Hepsi bu kadar. Yeni adresiniz sistemde görünür. İyi günler!', 'That’s all. Your new address appears in the system. Good day!', 'هذا كل شيء. يظهر عنوانك الجديد في النظام. نهارك سعيد!'], end: true } },
  recap: [['Which documents?', 'أي وثائق؟', 'Kimlik ve kira sözleşmesi.'], ['What was missing?', 'ما الذي كان ناقصًا؟', 'Fotokopi.'], ['How long does it take?', 'كم تستغرق؟', 'Beş dakika.']] },
again: [['Without choices: you have lost your card. Explain when and where, and ask what to do.', 'دون خيارات: أضعت بطاقتك. اشرح متى وأين واسأل ماذا تفعل.'], ['Change roles: you are the clerk, and two documents are missing.', 'بدّل الأدوار: أنت الموظف وتنقص وثيقتان.']]
});
