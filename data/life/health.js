/* Real life · At the hospital and the pharmacy. Original dialogue. Language practice only: no medical advice. */
TY.scenario('health', {
level: 'A2', min: 25,
can: [['Register at a hospital desk', 'التسجيل عند مكتب الاستقبال في المستشفى'], ['Explain what hurts and since when', 'شرح ما يؤلمك ومنذ متى'], ['Check that you understood how to take a medicine', 'التأكد من فهمك لطريقة أخذ الدواء']],
listen: ['First time: what is wrong with Yusuf? Second time: when must he come back?', 'المرة الأولى: ما مشكلة يوسف؟ المرة الثانية: متى يجب أن يعود؟'],
scene: ['Yusuf fell off his bike yesterday. He is at the hospital with Selin.', 'سقط يوسف عن دراجته أمس. هو في المستشفى مع سيلين.'],
lines: [
  ['Görevli', 'Hoş geldiniz. Randevunuz var mı?', 'Welcome. Do you have an appointment?', 'أهلًا بكم. هل لديكم موعد؟'],
  ['Yusuf', 'Var, saat onda, Ortopedi. Kimliğim burada.', 'Yes, at ten, orthopaedics. Here is my ID.', 'نعم، في العاشرة، قسم العظام. هذه هويتي.'],
  ['Görevli', 'Üçüncü kat, on iki numaralı oda. Ekranda adınız çıkacak.', 'Third floor, room twelve. Your name will come up on the screen.', 'الطابق الثالث، الغرفة رقم اثني عشر. سيظهر اسمك على الشاشة.'],
  ['Doktor', 'Geçmiş olsun. Ne oldu?', 'I’m sorry to hear you’re unwell. What happened?', 'سلامتك. ماذا حدث؟'],
  ['Yusuf', 'Dün bisikletten düştüm. Bileğim çok ağrıyor ve şiş.', 'I fell off my bike yesterday. My wrist hurts a lot and it’s swollen.', 'سقطت أمس عن الدراجة. معصمي يؤلمني كثيرًا وهو متورم.'],
  ['Doktor', 'Elinizi açın, kapatın. Burası ağrıyor mu?', 'Open your hand, close it. Does it hurt here?', 'افتح يدك وأغلقها. هل يؤلمك هنا؟'],
  ['Yusuf', 'Ah! Evet, tam orası.', 'Ow! Yes, just there.', 'آه! نعم، هناك بالضبط.'],
  ['Doktor', 'Önce bir röntgen çekelim, sonra konuşalım. Alerjiniz var mı?', 'Let’s take an X-ray first, then we’ll talk. Do you have an allergy?', 'لنلتقط صورة أشعة أولًا ثم نتحدث. هل عندك حساسية؟'],
  ['Yusuf', 'Hayır, yok. Kolumu kullanmayayım mı?', 'No, none. Should I not use my arm?', 'لا. هل لا أستخدم ذراعي؟'],
  ['Doktor', 'Kullanmayın, dinlensin. Bir hafta sonra tekrar geleceksiniz.', 'Don’t, let it rest. You’ll come back in a week.', 'لا تستخدمها، فلترتح. ستعود بعد أسبوع.']
],
words: [['bilek', 'wrist', 'معصم'], ['şiş', 'swollen', 'متورم'], ['röntgen', 'X-ray', 'أشعة'], ['muayene', 'examination', 'فحص'], ['tahlil', 'lab test', 'تحليل'], ['reçete', 'prescription', 'وصفة'], ['yan etki', 'side effect', 'أثر جانبي'], ['acil servis', 'emergency department', 'قسم الطوارئ']],
phrases: [
  ['… ağrıyor.', '… hurts.', '… يؤلمني.', 'İki gündür sırtım ağrıyor.'],
  ['Buna alerjim var.', 'I’m allergic to this.', 'لدي حساسية من هذا.', 'Penisiline alerjim var.'],
  ['Günde kaç kez alacağım?', 'How many times a day shall I take it?', 'كم مرة في اليوم سآخذه؟', 'Bu ilacı günde kaç kez alacağım?'],
  ['Doğru mu anladım?', 'Did I understand correctly?', 'هل فهمت جيدًا؟', 'Sabah bir, akşam bir: doğru mu anladım?']
],
grammar: [['a2-emir', ['The doctor speaks with -(y)In: açın, kapatın, kullanmayın.', 'يتكلم الطبيب بصيغة ‎-(y)In: ‏açın, kapatın, kullanmayın.']], ['a2-acak', ['Günde kaç kez alacağım? Bir hafta sonra geleceksiniz: instructions for later.', '‏Günde kaç kez alacağım? Bir hafta sonra geleceksiniz:‎ تعليمات لوقت لاحق.']]],
notes: [['This is a language exercise, not medical advice. In an emergency in Türkiye call 112. For a medicine always follow your doctor, your pharmacist and the leaflet.', 'هذا تمرين لغوي وليس نصيحة طبية. في الطوارئ في تركيا اتصل بـ 112. وفي الدواء اتبع دائمًا طبيبك والصيدلي والنشرة.'], ['Repeat the instructions in your own words. Nobody minds, and it is the safest sentence you can learn.', 'كرر التعليمات بكلماتك. لا يزعج ذلك أحدًا، وهي أسلم جملة يمكن أن تتعلمها.']],
q: [
  ['a1-daha', ['mc', 'Yusuf’un neresi ağrıyor?', ['Bileği', 'Dizi', 'Başı'], 0, '“Bileğim çok ağrıyor.”', '«Bileğim çok ağrıyor.»']],
  ['a1-di', ['mc', 'Ne oldu?', ['Bisikletten düştü.', 'Merdivenden düştü.', 'Grip oldu.'], 0, '“Dün bisikletten düştüm.”', '«Dün bisikletten düştüm.»']],
  ['a2-acak', ['mc', 'Yusuf ne zaman tekrar gelecek?', ['Bir hafta sonra', 'Yarın', 'Bir ay sonra'], 0, '“Bir hafta sonra tekrar geleceksiniz.”', '«Bir hafta sonra tekrar geleceksiniz.»']],
  ['a2-emir', ['tf', 'Doktor: “Kolunuzu kullanın.”', false, '“Kullanmayın, dinlensin.”', '«Kullanmayın, dinlensin.»']],
  ['a2-acak', ['tr', 'How many times a day shall I take it?', 'كم مرة في اليوم سآخذه؟', 'Günde kaç kez alacağım?|Günde kaç kere alacağım?|Bunu günde kaç kez alacağım?']]
],
aloud: ['Randevum var, saat onda.', 'Bileğim çok ağrıyor.', 'Penisiline alerjim var.', 'Doğru mu anladım?'],
role: { goal: ['You are at a pharmacy with a prescription. Give your allergy, find out how to take the medicine, and check that you understood.', 'أنت في صيدلية ومعك وصفة. اذكر حساسيتك واعرف كيف تأخذ الدواء وتأكد من أنك فهمت.'], start: 'a', steps: {
  a: { say: ['Eczacı', 'Buyurun, geçmiş olsun.', 'Yes, get well soon.', 'تفضل، سلامتك.'], opts: [['Teşekkürler. Reçetem var, buyurun.', 'b', true, 'You thank him and give the prescription.', 'تشكره وتعطيه الوصفة.'], ['İlaç!', 'b', false, 'One word sounds rude. Reçetem var is enough.', 'كلمة واحدة تبدو فظة. ‏Reçetem var تكفي.']] },
  b: { say: ['Eczacı', 'Bir şeye alerjiniz var mı?', 'Are you allergic to anything?', 'هل لديك حساسية من شيء؟'], opts: [['Evet, aspirine alerjim var.', 'c', true, 'alerji takes -(y)A: aspirine.', '‏alerji تأخذ ‎-(y)A: ‏aspirine.'], ['Hayır, hiçbir şeye alerjim yok.', 'c', true, 'Complete and clear.', 'كاملة وواضحة.'], ['Evet.', 'b2', false, 'He needs to know what. Say the name.', 'يحتاج أن يعرف ممَّ. اذكر الاسم.']] },
  b2: { say: ['Eczacı', 'Neye alerjiniz var?', 'What are you allergic to?', 'ممَّ لديك حساسية؟'], opts: [['Aspirine alerjim var.', 'c', true, 'Now he can check.', 'الآن يستطيع أن يتأكد.'], ['Penisiline alerjim var.', 'c', true, 'Now he can check.', 'الآن يستطيع أن يتأكد.']] },
  c: { say: ['Eczacı', 'Tamam. Bu şurup, sabah akşam bir ölçek, tok karnına.', 'All right. This is a syrup: one measure morning and evening, after food.', 'حسنًا. هذا شراب: مكيال واحد صباحًا ومساءً بعد الأكل.'], opts: [['Günde iki kez, yemekten sonra. Doğru mu anladım?', 'd', true, 'You repeat it in your own words: the safest thing to do.', 'تكررها بكلماتك: أسلم ما يمكن فعله.'], ['Pardon, tekrar edebilir misiniz?', 'c2', true, 'Always ask when you are not sure.', 'اسأل دائمًا إن لم تكن متأكدًا.'], ['Tamam, tamam.', 'c2', false, 'If you did not repeat it, nobody knows whether you understood.', 'إن لم تكررها فلا أحد يعرف إن كنت فهمت.']] },
  c2: { say: ['Eczacı', 'Sabah bir ölçek, akşam bir ölçek. Önce yemek, sonra şurup.', 'One measure in the morning, one in the evening. First food, then the syrup.', 'مكيال صباحًا ومكيال مساءً. الطعام أولًا ثم الشراب.'], opts: [['Günde iki kez, yemekten sonra. Doğru mu anladım?', 'd', true, 'Now it is clear for both of you.', 'الآن الأمر واضح لكليكما.'], ['Yemekten önce, değil mi?', 'c2', false, 'Careful: önce yemek means food FIRST. The syrup comes after it.', 'انتبه: ‏önce yemek تعني الطعام أولًا، والشراب بعده.']] },
  d: { say: ['Eczacı', 'Evet, doğru. Buzdolabında saklayın.', 'Yes, that’s right. Keep it in the fridge.', 'نعم، صحيح. احفظه في الثلاجة.'], opts: [['Buzdolabında, tamam. Teşekkür ederim, kolay gelsin.', 'z', true, 'You repeat the last point too.', 'تكرر النقطة الأخيرة أيضًا.'], ['Buzdolabım yok, ne yapayım?', 'z2', true, 'A real problem: ask now, not at home.', 'مشكلة حقيقية: اسأل الآن لا في البيت.']] },
  z2: { say: ['Eczacı', 'O zaman bir dakika, doktorunuzla konuşalım. Belki tablet olacak.', 'Then one moment, let’s talk to your doctor. Maybe it will be tablets.', 'إذن لحظة، لنتحدث مع طبيبك. ربما تكون أقراصًا.'], end: true },
  z: { say: ['Eczacı', 'Rica ederim. Geçmiş olsun!', 'You’re welcome. Get well soon!', 'عفوًا. سلامتك!'], end: true } },
  recap: [['How often?', 'كم مرة؟', 'Günde iki kez.'], ['Before or after food?', 'قبل الأكل أم بعده؟', 'Yemekten sonra.'], ['Where do you keep it?', 'أين تحفظه؟', 'Buzdolabında.']] },
again: [['Without choices: tell the doctor about a cold that began three days ago.', 'دون خيارات: أخبر الطبيب عن زكام بدأ قبل ثلاثة أيام.'], ['Go to a pharmacy leaflet at home and find three words you know.', 'خذ نشرة دواء في البيت وابحث عن ثلاث كلمات تعرفها.']]
});
