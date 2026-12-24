/* Real life · Public transport. Original dialogue. */
TY.scenario('transport', {
level: 'A1', min: 20,
can: [['Ask which bus goes where', 'السؤال أي حافلة تذهب إلى أين'], ['Buy and load a transport card', 'شراء بطاقة مواصلات وشحنها'], ['Ask where to get off', 'السؤال أين تنزل']],
listen: ['First time: where does Omar want to go? Second time: how many times does he change?', 'المرة الأولى: إلى أين يريد عمر الذهاب؟ المرة الثانية: كم مرة يغيّر؟'],
scene: ['Omar wants to go from the university to the airport. He asks at a kiosk next to the stop.', 'يريد عمر الذهاب من الجامعة إلى المطار فيسأل في كشك بجانب الموقف.'],
lines: [
  ['Omar', 'Kolay gelsin! Bir kart istiyorum.', 'Hello! I’d like a transport card.', 'يعطيك العافية! أريد بطاقة مواصلات.'],
  ['Büfeci', 'Buyurun. Kaç lira yüklüyorum?', 'Here you are. How much shall I load?', 'تفضل. بكم أشحنها؟'],
  ['Omar', 'İki yüz lira, lütfen. Havaalanına nasıl gidiyorum?', '200 lira, please. How do I get to the airport?', '200 ليرة من فضلك. كيف أذهب إلى المطار؟'],
  ['Büfeci', 'Önce 14 numaralı otobüse bin, merkezde in. Sonra metroya bin.', 'First take bus number 14 and get off in the centre. Then take the metro.', 'اركب أولًا الحافلة رقم 14 وانزل في المركز، ثم اركب المترو.'],
  ['Omar', 'Otobüs nereden kalkıyor?', 'Where does the bus leave from?', 'من أين تنطلق الحافلة؟'],
  ['Büfeci', 'Karşıdaki duraktan. On dakikada bir geliyor.', 'From the stop across the street. It comes every ten minutes.', 'من الموقف المقابل. تأتي كل عشر دقائق.'],
  ['Omar', '(Otobüste) Affedersiniz, bu otobüs merkeze gidiyor mu?', '(On the bus) Excuse me, does this bus go to the centre?', '(في الحافلة) عفوًا، هل تذهب هذه الحافلة إلى المركز؟'],
  ['Kadın', 'Evet. Siz nerede iniyorsunuz?', 'Yes. Where are you getting off?', 'نعم. أين تنزل؟'],
  ['Omar', 'Metro istasyonunda. Kaç durak var?', 'At the metro station. How many stops is it?', 'عند محطة المترو. كم موقفًا بقي؟'],
  ['Kadın', 'Üç durak. Ben de orada iniyorum, size söylerim.', 'Three stops. I’m getting off there too, I’ll tell you.', 'ثلاثة مواقف. أنا أيضًا أنزل هناك وسأخبرك.'],
  ['Omar', 'Çok teşekkür ederim!', 'Thank you very much!', 'شكرًا جزيلًا!']
],
words: [['havaalanı', 'airport', 'مطار'], ['merkez', 'centre', 'المركز'], ['yüklemek', 'to load (money on a card)', 'يشحن'], ['aktarma', 'change (of bus or train)', 'تبديل المواصلة'], ['yön', 'direction', 'اتجاه'], ['son durak', 'last stop', 'الموقف الأخير'], ['bakiye', 'balance on the card', 'الرصيد'], ['inecek var!', 'somebody wants to get off! (minibus)', 'يوجد من ينزل! (ميني باص)']],
phrases: [
  ['… nasıl gidiyorum?', 'How do I get to …?', 'كيف أذهب إلى …؟', 'Taksim’e nasıl gidiyorum?'],
  ['Bu otobüs … gidiyor mu?', 'Does this bus go to …?', 'هل تذهب هذه الحافلة إلى …؟', 'Bu otobüs Kadıköy’e gidiyor mu?'],
  ['Nerede iniyorum?', 'Where do I get off?', 'أين أنزل؟', 'Müze için nerede iniyorum?'],
  ['Müsait bir yerde inebilir miyim?', 'said to the minibus driver: may I get off when you can stop?', 'لسائق الميني باص: هل يمكنني النزول في مكان مناسب؟', 'Kaptan, müsait bir yerde inebilir miyim?']
],
grammar: [['a1-dat-abl', ['otobüse binmek, otobüsten inmek; duraktan kalkıyor, merkeze gidiyor. One trip, all three endings.', '‏otobüse binmek, otobüsten inmek; duraktan kalkıyor, merkeze gidiyor.‎ رحلة واحدة وكل اللواحق.']], ['a1-ki', ['karşıdaki durak: the stop across the street.', '‏karşıdaki durak: الموقف الذي في الجهة المقابلة.']]],
notes: [['Many cities have their own card, and fares change. Look at the machine or ask at the kiosk.', 'لكثير من المدن بطاقتها الخاصة وتتغير الأسعار. انظر إلى الجهاز أو اسأل في الكشك.'], ['Size söylerim, “I’ll tell you”, uses a tense from A2. You will hear it often when people offer help.', '‏Size söylerim‎ «سأخبرك» تستخدم زمنًا من A2. ستسمعها كثيرًا عندما يعرض الناس المساعدة.']],
q: [
  ['a1-dat-abl', ['mc', 'Omar nereye gidiyor?', ['Havaalanına', 'Üniversiteye', 'Müzeye'], 0, '“Havaalanına nasıl gidiyorum?”', '«Havaalanına nasıl gidiyorum?»']],
  ['a1-dat-abl', ['mc', 'Önce neye biniyor?', ['Otobüse', 'Metroya', 'Taksiye'], 0, 'Önce otobüs, sonra metro.', '‏Önce otobüs, sonra metro.']],
  ['a1-numbers', ['mc', 'Kaç durak var?', ['Üç', 'On', 'On dört'], 0, '“Üç durak.”', '«Üç durak.»', { no: { 'On': ['Ten is for the minutes.', 'عشرة للدقائق.'], 'On dört': ['Fourteen is the number of the bus.', 'أربعة عشر رقم الحافلة.'] } }]],
  ['a1-konum', ['tf', 'Otobüs büfenin önündeki duraktan kalkıyor.', false, '“Karşıdaki duraktan.”', '«Karşıdaki duraktan.»']],
  ['a1-dat-abl', ['tr', 'Does this bus go to the centre?', 'هل تذهب هذه الحافلة إلى المركز؟', 'Bu otobüs merkeze gidiyor mu?|Bu otobüs merkeze mi gidiyor?']]
],
aloud: ['Havaalanına nasıl gidiyorum?', 'Bu otobüs merkeze gidiyor mu?', 'Kaç durak var?', 'Nerede iniyorum?'],
role: { goal: ['You want to go to the old bazaar. Find out which tram, from where, and where to get off.', 'تريد الذهاب إلى السوق القديم. اعرف أي ترام ومن أين وأين تنزل.'], start: 'a', steps: {
  a: { say: ['Adam', 'Buyurun, yardım lazım mı?', 'Yes, do you need help?', 'تفضل، هل تحتاج إلى مساعدة؟'], opts: [['Affedersiniz, çarşıya nasıl gidiyorum?', 'b', true, 'çarşı-ya: to the bazaar.', 'çarşı-ya: إلى السوق.'], ['Affedersiniz, çarşıda nasıl gidiyorum?', 'b', false, 'He understands. But -da is “in”: say çarşıya.', 'سيفهم، لكن ‎-da تعني «في»: قل çarşıya.'], ['Çarşı kim?', 'a', false, 'That asks who the bazaar is.', 'هذه تسأل من هو السوق.']] },
  b: { say: ['Adam', 'Tramvaya bin, “Çarşı” durağında in.', 'Take the tram and get off at the stop “Çarşı”.', 'اركب الترام وانزل في موقف «Çarşı».'], opts: [['Tramvay nereden kalkıyor?', 'c', true, 'nereden: from where.', '‏nereden: من أين.'], ['Tramvay nereye kalkıyor?', 'c', false, 'Nereye is “to where”. The stop is “from where”: nereden.', '‏nereye «إلى أين». الموقف «من أين»: ‏nereden.']] },
  c: { say: ['Adam', 'Şu köprünün altındaki duraktan. Ama yön önemli: “Liman” yönü değil!', 'From the stop under that bridge. But the direction matters: not towards “Liman”!', 'من الموقف تحت ذلك الجسر. لكن الاتجاه مهم: ليس اتجاه «Liman»!'], opts: [['Anladım, köprünün altında. Kaç durak var?', 'd', true, 'You repeat the important part: very good habit.', 'تكرر الجزء المهم: عادة ممتازة.'], ['Tamam.', 'd', false, 'Did you really catch it? Repeat the place, and ask how many stops.', 'هل فهمت فعلًا؟ كرر المكان واسأل كم موقفًا.']] },
  d: { say: ['Adam', 'Beş durak, on beş dakika.', 'Five stops, fifteen minutes.', 'خمسة مواقف، خمس عشرة دقيقة.'], opts: [['Çok teşekkürler, iyi günler!', 'z', true, 'A good end.', 'خاتمة جيدة.'], ['Güle güle!', 'z', false, 'You are leaving, so say İyi günler.', 'أنت المغادر فقل ‏İyi günler.']] },
  z: { say: ['Adam', 'Rica ederim, iyi yolculuklar!', 'You’re welcome, have a good journey!', 'عفوًا، رحلة سعيدة!'], end: true } },
  recap: [['What do you take?', 'ماذا تركب؟', 'Tramvaya biniyorum.'], ['Where is the stop?', 'أين الموقف؟', 'Köprünün altında.'], ['How many stops?', 'كم موقفًا؟', 'Beş durak.']] },
again: [['Open a map of your city and explain one real trip aloud: on, off, change.', 'افتح خريطة مدينتك واشرح رحلة حقيقية بصوت عالٍ: ركوب، نزول، تبديل.'], ['Change roles: a tourist asks you.', 'بدّل الأدوار: سائح يسألك.']]
});
