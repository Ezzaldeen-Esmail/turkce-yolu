/* Real life · Phone calls and appointments. Original dialogue. */
TY.scenario('phone', {
level: 'A1', min: 20,
can: [['Begin and end a phone call', 'بدء مكالمة وإنهاؤها'], ['Make and change an appointment', 'حجز موعد وتغييره'], ['Say that you did not understand', 'قول إنك لم تفهم']],
listen: ['First time: which day and time? Second time: why was the first time not possible?', 'المرة الأولى: أي يوم وأي ساعة؟ المرة الثانية: لماذا لم يناسب الموعد الأول؟'],
scene: ['Lina wants an appointment at a dentist’s. She has written her questions down before she calls.', 'تريد لينا موعدًا عند طبيب الأسنان. كتبت أسئلتها قبل أن تتصل.'],
lines: [
  ['Sekreter', 'Gülüş Diş Kliniği, iyi günler.', 'Gülüş Dental Clinic, good day.', 'عيادة غولوش للأسنان، نهارك سعيد.'],
  ['Lina', 'İyi günler. Ben Lina Haddad. Randevu almak istiyorum.', 'Good day. My name is Lina Haddad. I’d like an appointment.', 'نهارك سعيد. أنا لينا حداد. أريد موعدًا.'],
  ['Sekreter', 'Tabii. Daha önce geldiniz mi?', 'Of course. Have you been here before?', 'طبعًا. هل أتيتِ من قبل؟'],
  ['Lina', 'Pardon, anlamadım. Tekrar edebilir misiniz?', 'Sorry, I didn’t understand. Could you repeat that?', 'عفوًا، لم أفهم. هل يمكنك أن تعيد؟'],
  ['Sekreter', 'İlk defa mı geliyorsunuz?', 'Is this your first visit?', 'هل هذه زيارتك الأولى؟'],
  ['Lina', 'Evet, ilk defa.', 'Yes, the first time.', 'نعم، لأول مرة.'],
  ['Sekreter', 'Yarın on birde uygun mu?', 'Is tomorrow at eleven all right?', 'هل غدًا في الحادية عشرة مناسب؟'],
  ['Lina', 'Üzgünüm, sabahları dersim var. Öğleden sonra mümkün mü?', 'Sorry, I have lessons in the mornings. Is the afternoon possible?', 'آسفة، لدي دروس صباحًا. هل بعد الظهر ممكن؟'],
  ['Sekreter', 'Çarşamba, üçü çeyrek geçe?', 'Wednesday, a quarter past three?', 'الأربعاء في الثالثة والربع؟'],
  ['Lina', 'Çok iyi. Çarşamba, üçü çeyrek geçe. Teşekkür ederim.', 'Very good. Wednesday, a quarter past three. Thank you.', 'ممتاز. الأربعاء في الثالثة والربع. شكرًا.'],
  ['Sekreter', 'Rica ederim, iyi günler.', 'You’re welcome, good day.', 'عفوًا، طاب يومك.']
],
words: [['aramak', 'to call', 'يتصل'], ['geri aramak', 'to call back', 'يعاود الاتصال'], ['hat', 'line', 'خط'], ['meşgul', 'busy (line)', 'مشغول'], ['iptal etmek', 'to cancel', 'يلغي'], ['ertelemek', 'to postpone', 'يؤجل'], ['mümkün', 'possible', 'ممكن'], ['ses', 'voice, sound', 'صوت']],
phrases: [
  ['Randevu almak istiyorum.', 'I’d like an appointment.', 'أريد موعدًا.', 'Cuma günü için randevu almak istiyorum.'],
  ['Pardon, anlamadım.', 'Sorry, I didn’t understand.', 'عفوًا، لم أفهم.', 'Pardon, anlamadım. Tekrar edebilir misiniz?'],
  ['Daha yavaş konuşabilir misiniz?', 'Could you speak more slowly?', 'هل يمكنك أن تتكلم أبطأ؟', 'Türkçem çok iyi değil, daha yavaş konuşabilir misiniz?'],
  ['Sesiniz gelmiyor.', 'I can’t hear you. (bad line)', 'صوتك لا يصل. (الخط سيئ)', 'Alo? Sesiniz gelmiyor!']
],
grammar: [['a1-saat', ['On the phone you need “at”: on birde, üçü çeyrek geçe. Always repeat the day and the time.', 'على الهاتف تحتاج إلى «في»: ‏on birde, üçü çeyrek geçe.‎ كرر دائمًا اليوم والساعة.']], ['a1-di', ['Anlamadım, “I didn’t understand”: people say it in the past, because the sentence is over.', '‏Anlamadım‎ «لم أفهم»: تقال بالماضي لأن الجملة انتهت.']]],
notes: [['Without a face, the phone is the hardest place for a learner. Write your questions first, and ask the other person to repeat as often as you need.', 'الهاتف أصعب مكان للمتعلم لأنك لا ترى الوجه. اكتب أسئلتك أولًا واطلب الإعادة كلما احتجت.']],
q: [
  ['a1-saat', ['mc', 'Lina’nın randevusu ne zaman?', ['Çarşamba, 15.15', 'Yarın, 11.00', 'Çarşamba, 14.45'], 0, '“Çarşamba, üçü çeyrek geçe.”', '«Çarşamba, üçü çeyrek geçe.»']],
  ['a1-poss', ['mc', 'Lina neden sabah gelmiyor?', ['Dersi var.', 'Hasta.', 'Çalışıyor.'], 0, '“Sabahları dersim var.”', '«Sabahları dersim var.»']],
  ['a1-di', ['tf', 'Lina bu kliniğe daha önce geldi.', false, '“Evet, ilk defa.”', '«Evet, ilk defa.»']],
  ['a1-istemek', ['tr', 'I’d like an appointment.', 'أريد موعدًا.', 'Randevu almak istiyorum.|Bir randevu almak istiyorum.|Randevu istiyorum.']],
  ['a1-di', ['tr', 'Sorry, I didn’t understand.', 'عفوًا، لم أفهم.', 'Pardon, anlamadım.|Üzgünüm, anlamadım.|Özür dilerim, anlamadım.|Affedersiniz, anlamadım.']]
],
aloud: ['Randevu almak istiyorum.', 'Pardon, anlamadım. Tekrar edebilir misiniz?', 'Öğleden sonra mümkün mü?', 'Çarşamba, üçü çeyrek geçe.'],
role: { goal: ['You have an appointment today at four, but you are ill. Call, cancel, and make a new one.', 'لديك موعد اليوم في الرابعة لكنك مريض. اتصل وألغِه واحجز موعدًا جديدًا.'], start: 'a', steps: {
  a: { say: ['Sekreter', 'Kuaför Nur, buyurun?', 'Nur Hairdresser’s, hello?', 'صالون نور، تفضل؟'], opts: [['İyi günler, ben Omar. Bugün dörtte randevum var.', 'b', true, 'Who you are and which appointment.', 'من أنت وأي موعد.'], ['Gelmiyorum.', 'b', false, 'She does not know who is speaking. Name first, then the appointment.', 'لا تعرف من يتكلم. الاسم أولًا ثم الموعد.'], ['Bugün dört randevum var.', 'b', false, 'That means “I have four appointments today”. At four: dörtte.', 'هذه تعني «لدي أربعة مواعيد اليوم». «في الرابعة»: ‏dörtte.']] },
  b: { say: ['Sekreter', 'Evet Omar Bey, sizi bekliyoruz.', 'Yes, Omar Bey, we’re expecting you.', 'نعم يا عمر بيه، نحن في انتظارك.'], opts: [['Üzgünüm, hastayım. Bugün gelemiyorum.', 'c', true, 'Reason, then the news. Polite and short.', 'السبب ثم الخبر. مهذب وقصير.'], ['Hayır, beklemeyin!', 'c', false, 'Too sharp. Begin with Üzgünüm and a reason.', 'حادة جدًا. ابدأ بـ Üzgünüm وسبب.']] },
  c: { say: ['Sekreter', 'Geçmiş olsun! Yeni bir gün ister misiniz?', 'Get well soon! Would you like another day?', 'سلامتك! هل تريد يومًا آخر؟'], opts: [['Evet, cuma günü mümkün mü?', 'd', true, 'A clear wish as a question.', 'رغبة واضحة على شكل سؤال.'], ['Evet, cuma mümkün.', 'd', false, 'You are asking her: add mü.', 'أنت تسألها: أضف mü.']] },
  d: { say: ['Sekreter', 'Cuma beşe çeyrek kala boş.', 'On Friday a quarter to five is free.', 'يوم الجمعة الخامسة إلا ربعًا شاغرة.'], opts: [['Cuma, beşe çeyrek kala. Çok teşekkürler!', 'z', true, '16.45. You repeat it, so no mistake is possible.', '16.45. تكررها فلا مجال للخطأ.'], ['Beşi çeyrek geçe, tamam.', 'd', false, 'Careful! kala is before: 16.45. geçe is after: 17.15.', 'انتبه! kala قبل: 16.45، و geçe بعد: 17.15.']] },
  z: { say: ['Sekreter', 'Rica ederim, tekrar geçmiş olsun!', 'You’re welcome, get well soon again!', 'عفوًا، سلامتك مرة أخرى!'], end: true } },
  recap: [['When was the old appointment?', 'متى كان الموعد القديم؟', 'Bugün dörtte.'], ['Why did you cancel?', 'لماذا ألغيته؟', 'Hastayım.'], ['When is the new one?', 'متى الموعد الجديد؟', 'Cuma, beşe çeyrek kala.']] },
again: [['Without choices: call a repair service. Say the problem, the address and a time.', 'دون خيارات: اتصل بخدمة صيانة. اذكر المشكلة والعنوان والوقت.'], ['Practise with your back to a friend, so that you do not see each other.', 'تدرّب مع صديق وظهراكما متقابلان كي لا يرى أحدكما الآخر.']]
});
