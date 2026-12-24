/* Real life · Making friends. Original dialogue. */
TY.scenario('friends', {
level: 'A1', min: 20,
can: [['Start a conversation with someone you do not know', 'بدء حديث مع شخص لا تعرفه'], ['Keep it going with questions', 'مواصلة الحديث بالأسئلة'], ['Suggest meeting again', 'اقتراح لقاء آخر']],
listen: ['First time: where are they? Second time: what do they plan?', 'المرة الأولى: أين هما؟ المرة الثانية: ماذا يخططان؟'],
scene: ['Omar goes to a football match at the campus for the first time. He sits next to Kerem.', 'يذهب عمر لأول مرة إلى مباراة في الحرم الجامعي ويجلس بجانب كرم.'],
lines: [
  ['Omar', 'Merhaba, burası boş mu?', 'Hello, is this seat free?', 'مرحبًا، هل هذا المكان شاغر؟'],
  ['Kerem', 'Boş, buyur otur. İlk defa mı geliyorsun?', 'It is, sit down. Is it your first time here?', 'شاغر، تفضل اجلس. هل تأتي لأول مرة؟'],
  ['Omar', 'Evet, bu ay geldim. Ben Omar, Suriyeliyim.', 'Yes, I came this month. I’m Omar, from Syria.', 'نعم، جئت هذا الشهر. أنا عمر من سوريا.'],
  ['Kerem', 'Hoş geldin! Ben de Kerem. Ne okuyorsun?', 'Welcome! I’m Kerem. What are you studying?', 'أهلًا بك! وأنا كرم. ماذا تدرس؟'],
  ['Omar', 'Bilgisayar mühendisliği. Sen?', 'Computer engineering. You?', 'هندسة الحاسوب. وأنت؟'],
  ['Kerem', 'Ben tiyatro okuyorum. Futbol oynuyor musun?', 'I’m studying theatre. Do you play football?', 'أدرس المسرح. هل تلعب كرة القدم؟'],
  ['Omar', 'Evet ama çok iyi değilim!', 'Yes, but I’m not very good!', 'نعم لكنني لست جيدًا جدًا!'],
  ['Kerem', 'Biz de iyi değiliz! Her salı oynuyoruz. Gelmek ister misin?', 'Neither are we! We play every Tuesday. Would you like to come?', 'ونحن أيضًا لسنا جيدين! نلعب كل ثلاثاء. هل تريد أن تأتي؟'],
  ['Omar', 'Çok isterim! Kaçta, nerede?', 'I’d love to! What time, where?', 'يسعدني ذلك! متى وأين؟'],
  ['Kerem', 'Yedide, spor salonunun arkasında. Numaranı yaz, sana mesaj atıyorum.', 'At seven, behind the sports hall. Write down your number, I’ll text you.', 'في السابعة خلف الصالة الرياضية. اكتب رقمك وسأرسل لك رسالة.']
],
words: [['ilk defa', 'for the first time', 'لأول مرة'], ['mesaj atmak', 'to text', 'إرسال رسالة'], ['takım', 'team', 'فريق'], ['salon', 'hall', 'صالة'], ['ortak', 'in common', 'مشترك'], ['davet', 'invitation', 'دعوة'], ['kahve içmek', 'to have a coffee', 'شرب قهوة'], ['takılmak', 'to hang out (informal)', 'قضاء الوقت معًا (عامية)']],
phrases: [
  ['Burası boş mu?', 'Is this seat free?', 'هل هذا المكان شاغر؟', 'Affedersin, burası boş mu?'],
  ['Ne okuyorsun?', 'What are you studying?', 'ماذا تدرس؟', 'Sen ne okuyorsun, kaçıncı sınıftasın?'],
  ['Gelmek ister misin?', 'Would you like to come?', 'هل تريد أن تأتي؟', 'Cumartesi kahve içiyoruz, gelmek ister misin?'],
  ['Numaranı alabilir miyim?', 'Can I have your number?', 'هل يمكنني أخذ رقمك؟', 'Sana yazmak istiyorum, numaranı alabilir miyim?']
],
grammar: [['a1-iyor', ['Ne okuyorsun? Futbol oynuyor musun? Questions about habits keep a conversation alive.', '‏Ne okuyorsun? Futbol oynuyor musun?‎ أسئلة العادات تُبقي الحديث حيًا.']], ['a1-sen-siz', ['Students say sen to each other at once. With an older neighbour stay with siz.', 'يقول الطلاب sen لبعضهم مباشرة. ومع جار أكبر سنًا ابقَ على siz.']]],
notes: [['Gelmek ister misin? is a little softer than istiyor musun? The form comes in A2.', '‏Gelmek ister misin?‎ ألطف قليلًا من istiyor musun? وتأتي الصيغة في A2.'], ['It is normal to say no: Bugün olmaz ama başka zaman çok isterim. Give your number only if you want to.', 'الرفض أمر عادي: ‏Bugün olmaz ama başka zaman çok isterim.‎ ولا تعطِ رقمك إلا إذا أردت.']],
q: [
  ['a1-iyor', ['mc', 'Kerem ne okuyor?', ['Tiyatro', 'Bilgisayar mühendisliği', 'Spor'], 0, '“Ben tiyatro okuyorum.”', '«Ben tiyatro okuyorum.»', { no: { 'Bilgisayar mühendisliği': ['That is Omar.', 'هذا عمر.'] } }]],
  ['a1-tobe', ['tf', 'Kerem çok iyi futbol oynuyor.', false, '“Biz de iyi değiliz!”', '«Biz de iyi değiliz!»']],
  ['a1-saat', ['mc', 'Ne zaman oynuyorlar?', ['Salı, yedide', 'Salı, altıda', 'Pazar, yedide'], 0, 'Her salı, yedide.', '‏Her salı, yedide.']],
  ['a1-konum', ['mc', 'Nerede buluşuyorlar?', ['Spor salonunun arkasında', 'Kantinin önünde', 'Kütüphanede'], 0, '“Spor salonunun arkasında.”', '«Spor salonunun arkasında.»']],
  ['a1-iyor', ['tr', 'Do you play football? (sen)', 'هل تلعب كرة القدم؟', 'Futbol oynuyor musun?|Sen futbol oynuyor musun?']]
],
aloud: ['Burası boş mu?', 'Ben Omar, Suriyeliyim.', 'Sen ne okuyorsun?', 'Çok isterim! Kaçta, nerede?'],
role: { goal: ['You are at a language café. Get to know Deniz, find one thing you both like, and arrange to meet.', 'أنت في مقهى لغات. تعرّف على دنيز، وجد شيئًا تحبانه كلاكما، واتفقا على لقاء.'], start: 'a', steps: {
  a: { say: ['Deniz', 'Merhaba! Seni ilk defa görüyorum.', 'Hi! I’m seeing you here for the first time.', 'مرحبًا! أراك هنا لأول مرة.'], opts: [['Evet, yeni geldim. Ben Omar. Senin adın ne?', 'b', true, 'You answer and ask back.', 'تجيب وتسأل بدورك.'], ['Evet.', 'b', false, 'Correct, but the conversation stops. Say your name and ask back.', 'صحيحة لكن الحديث يتوقف. اذكر اسمك واسأل.'], ['Hayır, sizin adınız ne?', 'b', false, 'Siz is stiff among young people here, and “hayır” does not fit.', '‏siz رسمية بين الشباب هنا، و hayır لا تناسب.']] },
  b: { say: ['Deniz', 'Ben Deniz. Boş zamanlarında ne yapıyorsun?', 'I’m Deniz. What do you do in your free time?', 'أنا دنيز. ماذا تفعل في وقت فراغك؟'], opts: [['Yürüyüş yapıyorum ve film izliyorum. Sen?', 'c', true, 'Two things give Deniz a choice. And “Sen?” keeps it going.', 'شيئان يعطيان دنيز خيارًا، و ‏«Sen?»‎ تواصل الحديث.'], ['Hiçbir şey.', 'c', false, '“Nothing” closes the door. Name one small thing.', '«لا شيء» تغلق الباب. اذكر شيئًا صغيرًا.']] },
  c: { say: ['Deniz', 'Ben de filmleri çok seviyorum! Türk filmi izliyor musun?', 'I love films too! Do you watch Turkish films?', 'أنا أيضًا أحب الأفلام كثيرًا! هل تشاهد أفلامًا تركية؟'], opts: [['Biraz. Cumartesi sinemaya gidiyorum, gelmek ister misin?', 'd', true, 'A common interest becomes an invitation.', 'اهتمام مشترك يصبح دعوة.'], ['Evet, izliyorum.', 'd', false, 'Good. Now add an idea: Beraber izleyelim mi? or an invitation.', 'جيد. أضف الآن فكرة أو دعوة: ‏Beraber izleyelim mi?']] },
  d: { say: ['Deniz', 'Harika fikir! Cumartesi müsaitim. Kaçta?', 'Great idea! I’m free on Saturday. What time?', 'فكرة رائعة! أنا متفرغ يوم السبت. متى؟'], opts: [['Yedi buçukta, sinemanın önünde. Uygun mu?', 'z', true, 'Time, place, and a check: perfect.', 'الوقت والمكان والتأكد: ممتاز.'], ['Yedi buçuk geçiyor.', 'd', false, 'That says what time it is now. At half past seven: yedi buçukta.', 'هذه تقول كم الساعة الآن. «في السابعة والنصف»: ‏yedi buçukta.']] },
  z: { say: ['Deniz', 'Çok uygun. Görüşürüz!', 'Perfect. See you!', 'مناسب جدًا. إلى اللقاء!'], end: true } },
  recap: [['What do you both like?', 'ماذا تحبان كلاكما؟', 'Filmleri.'], ['When do you meet?', 'متى تلتقيان؟', 'Cumartesi, yedi buçukta.'], ['Where?', 'أين؟', 'Sinemanın önünde.']] },
again: [['Prepare five questions you can ask anyone, and say them aloud: name, home, study or work, free time, food.', 'حضّر خمسة أسئلة يمكن أن تسألها لأي شخص وقلها بصوت عالٍ: الاسم، البلد، الدراسة أو العمل، وقت الفراغ، الطعام.'], ['This week, ask one real person one of them.', 'اسأل هذا الأسبوع شخصًا حقيقيًا أحد هذه الأسئلة.']]
});
