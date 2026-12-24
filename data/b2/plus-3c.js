/* B2 · 3C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b2-3c', {
tag: 'b2-sanki', min: 90, sittings: 3,
can: [['Say “no longer” and “from now on”', 'أن تقول «لم يعد» و«من الآن»'], ['Say “as if” and “pretend”', 'أن تقول «كأن» و«يتظاهر»'], ['Name your feelings', 'أن تسمي مشاعرك'], ['Set a limit kindly', 'أن تضع حدًا بلطف']],
warm: [
  ['b2-digi-icin', ['fill', 'Beni dinlediğ___ için teşekkürler. (sen)', 'in', 'ending, sen', 'dinlediğ-in.', 'dinlediğ-in.', { stem: 'dinlediğ', skill: 'form' }]],
  ['b2-ettirgen', ['mc', 'Bu müzik beni ___.', ['sakinleştiriyor', 'sakinleşiyor', 'sakinim'], 0, 'The music does it to me.', 'الموسيقى تفعل ذلك بي.', { no: { 'sakinleşiyor': ['Then the music gets calm.', 'عندها الموسيقى هي التي تهدأ.'], 'sakinim': ['That is “I’m calm”.', 'هذه «أنا هادئ».'] } }]],
  ['a2-mis', ['fill', 'Ali dün hastay___. (duydum)', 'mış', 'I heard', 'hasta-y-mış.', 'hasta-y-mış.', { skill: 'form' }]]
],
intro: {
  title: 'Sanki her şeyi biliyorsun!', en: 'As if you knew everything!', ar: 'كأنك تعرف كل شيء!',
  scene: ['Sunday evening. Selin and Emre are putting together a cupboard. Emre has thrown away the instructions.', 'مساء الأحد. يركّب سيلين وإمره خزانة، وقد رمى إمره ورقة التعليمات.'],
  lines: [
    ['Selin', 'Emre, kâğıda bak artık! Sanki mühendissin!', 'Emre, look at the paper now! As if you were an engineer!', 'إمره، انظر إلى الورقة وكفى! كأنك مهندس!'],
    ['Emre', 'Kâğıda gerek yok. Bu dolabı çok iyi tanıyorum.', 'No need for the paper. I know this cupboard very well.', 'لا حاجة إلى الورقة. أعرف هذه الخزانة جيدًا.'],
    ['Selin', 'Üç saat oldu. Beni duymuyormuş gibi yapma!', 'It’s been three hours. Don’t pretend not to hear me!', 'مضت ثلاث ساعات. لا تتظاهر بأنك لا تسمعني!'],
    ['Emre', 'Duyuyorum. Tamam, bitti! Güzel oldu, değil mi?', 'I hear you. There, done! It’s turned out nice, hasn’t it?', 'أسمعك. حسنًا، انتهيت! صارت جميلة، أليس كذلك؟'],
    ['Selin', 'Emre … Sanki kapısı arkada.', 'Emre … It looks as if the door is at the back.', 'إمره … كأن بابها في الخلف.'],
    ['Emre', 'Artık hiçbir şey yapmıyorum. Usta çağıralım!', 'I’m not doing anything any more. Let’s call a workman!', 'لن أفعل شيئًا بعد الآن. لنستدعِ عاملًا!']
  ],
  notice: [
    ['mc', '“Sanki mühendissin!” Is Emre an engineer?', [['No, Selin is teasing him', 'لا، سيلين تمازحه'], ['Yes', 'نعم'], ['He was one before', 'كان مهندسًا من قبل']], 0, 'sanki: like it, but not true.', '‏sanki: تشبيه بغير الحقيقة.', { plain: true, pr: '\u200e“Sanki mühendissin!”\u200e هل إمره مهندس؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Dolabın sorunu ne?', ['Kapısı arkada', 'Çok küçük', 'Çok pahalı'], 0, '“Sanki kapısı arkada.”', '«Sanki kapısı arkada.»']
  ]
},
rules: [
  { h: ['artık + yes: now, from now on', '‏artık + إثبات: صار، من الآن'],
    p: [['artık marks a change. Artık Türkçe rüya görüyorum: I dream in Turkish now (before, I didn’t). Artık her sabah yürüyeceğim: from now on.', '‏artık تدل على تغيّر. ‏Artık Türkçe rüya görüyorum: صرت أحلم بالتركية (لم أكن من قبل). ‏Artık her sabah yürüyeceğim: من الآن فصاعدًا.']],
    check: [['b2-artik', ['mc', '“Artık anlıyorum” means …', [['Now I understand (before I didn’t)', 'صرت أفهم (لم أكن أفهم)'], ['I still understand', 'ما زلت أفهم'], ['I don’t understand', 'لا أفهم']], 0, 'Something has changed.', 'تغيّر شيء.', { plain: true, pr: 'معنى \u200e“Artık anlıyorum”\u200e هو …', skill: 'artik', no: { 'I still understand': ['That is hâlâ anlıyorum.', 'هذه hâlâ anlıyorum.'], 'I don’t understand': ['The verb is positive.', 'الفعل مثبت.'] } }]]] },
  { h: ['artık + not: no longer', '‏artık + نفي: لم يعد'],
    p: [['Artık orada çalışmıyorum: I no longer work there. The opposite is hâlâ, still: Hâlâ orada çalışıyorum. And henüz / daha + not: not yet.', '‏Artık orada çalışmıyorum: لم أعد أعمل هناك. والعكس hâlâ «ما زال»: ‏Hâlâ orada çalışıyorum.‎ و henüz / daha + نفي: ليس بعد.']],
    pair: [['Artık sigara içmiyor.', 'He no longer smokes.', 'لم يعد يدخن.'], ['Hâlâ sigara içiyor.', 'He still smokes.', 'ما زال يدخن.']],
    check: [['b2-artik', ['mc', 'Taşındık, ___ bu sokakta oturmuyoruz.', ['artık', 'hâlâ', 'henüz'], 0, 'We no longer live here.', 'لم نعد نسكن هنا.', { skill: 'artik', no: { 'hâlâ': ['That is “still”.', 'هذه «ما زال».'], 'henüz': ['That is “not yet”.', 'هذه «ليس بعد».'] } }]]] },
  { h: ['artık!: enough', '‏artık!‎: كفى'],
    p: [['At the end of an order it shows impatience: Gel artık! Yeter artık! Use it with friends, not with your boss.', 'في آخر الأمر تدل على نفاد الصبر: ‏Gel artık! Yeter artık!‎ استخدمها مع الأصدقاء لا مع مديرك.']],
    check: [['b2-artik', ['mc', 'Bir saattir banyodasın. ___', ['Çık artık!', 'Artık çıktın mı ki!', 'Hâlâ çık!'], 0, 'Impatience at the end.', 'نفاد الصبر في النهاية.', { skill: 'artik', no: { 'Artık çıktın mı ki!': ['He is still inside.', 'ما زال في الداخل.'], 'Hâlâ çık!': ['hâlâ does not go with an order.', '‏hâlâ لا تأتي مع الأمر.'] } }]]] },
  { h: ['sanki: as if', '‏sanki: كأن'],
    p: [['sanki compares with something that is not true: Sanki beni tanımıyor. Often with gibi at the end: Sanki rüyadaymışım gibi. With a teasing voice: Sanki sen çok çalışıyorsun!', '‏sanki تشبّه بشيء غير حقيقي: ‏Sanki beni tanımıyor.‎ وكثيرًا مع gibi في النهاية: ‏Sanki rüyadaymışım gibi.‎ وبصوت مازح: ‏Sanki sen çok çalışıyorsun!']],
    check: [['mc', 'Bugün çok sıcak, ___ yaz geldi.', ['sanki', 'artık değil', 'çünkü'], 0, 'It is not really summer.', 'ليس صيفًا في الحقيقة.', { skill: 'sanki', no: { 'artık değil': ['That is “no longer”.', 'هذه «لم يعد».'], 'çünkü': ['Then it would be the real reason.', 'عندها يكون السبب الحقيقي.'] } }]] },
  { h: ['To pretend: -mIş gibi yapmak', 'يتظاهر: ‎-mIş gibi yapmak'],
    p: [['Take the -mIş you know: uyuyormuş gibi yaptı, he pretended to be asleep; duymamış gibi yaptı, he pretended not to have heard; hastaymış gibi yaptı, he pretended to be ill. No person: it is in yaptım, yaptın …', 'خذ ‎-mIş التي تعرفها: ‏uyuyormuş gibi yaptı تظاهر بالنوم؛ ‏duymamış gibi yaptı تظاهر بأنه لم يسمع؛ ‏hastaymış gibi yaptı تظاهر بالمرض. بلا شخص، فهو في yaptım, yaptın …']],
    parts: [[[['uyu', 's', 'sleep', 'ينام'], ['yor', 't', 'now', 'الآن'], ['muş', 't', 'as if', 'كأنه'], [' gibi', 'n', 'like', 'مثل'], [' yap', 's', 'do', 'يفعل'], ['tı', 't', 'past', 'ماضٍ']], 'he pretended to be asleep', 'تظاهر بالنوم']],
    check: [['mc', 'Bizi gördü ama ___ gibi yaptı.', ['görmemiş', 'gördü', 'görmedi mi'], 0, 'He pretended not to have seen us.', 'تظاهر بأنه لم يرنا.', { skill: 'pretend', no: { 'gördü': ['A plain past does not stand before gibi yapmak.', 'لا يقف الماضي البسيط قبل gibi yapmak.'], 'görmedi mi': ['That is a question.', 'هذه سؤال.'] } }]] }
],
graded: [
  { h: ['1. artık', '1. ‏artık'], ex: [['Artık çocuk değilsin.', 'You’re not a child any more.', 'لم تعد طفلًا.'], ['Artık Türkçe düşünüyorum.', 'I think in Turkish now.', 'صرت أفكر بالتركية.'], ['Yeter artık!', 'That’s enough now!', 'كفى!']] },
  { h: ['2. sanki', '2. ‏sanki'], ex: [['Sanki beni tanımıyor.', 'It’s as if he doesn’t know me.', 'كأنه لا يعرفني.'], ['Sanki dünmüş gibi hatırlıyorum.', 'I remember it as if it were yesterday.', 'أتذكره كأنه بالأمس.']] },
  { h: ['3. Pretending, and a question', '3. التظاهر وسؤال'], ex: [['Uyuyormuş gibi yaptı.', 'He pretended to be asleep.', 'تظاهر بالنوم.'], ['Artık beni sevmiyor musun?', 'Don’t you love me any more?', 'ألم تعد تحبني؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Çorba nasıl olmuş?', 'How is the soup?', 'كيف الحساء؟'], ['— Çok … ilginç. Sanki tuz yerine şeker koymuşsun.', 'Very … interesting. As if you’d put in sugar instead of salt.', 'مثير … للاهتمام. كأنك وضعت السكر بدل الملح.'], ['— Olamaz! Gerçekten mi?', 'It can’t be! Really?', 'مستحيل! حقًا؟'], ['— Artık mutfağa birlikte girelim.', 'From now on let’s go into the kitchen together.', 'من الآن لندخل المطبخ معًا.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Yıllar sonra karşılaştık, ama sanki hiç ayrılmamış gibi konuşmaya başladık.', 'We met after years, but we began to talk as if we had never been apart.', 'التقينا بعد سنوات لكننا بدأنا نتحدث كأننا لم نفترق قط.'], ['Artık herkesi mutlu etmeye çalışmıyorum; önce kendi duygularımı dinliyorum.', 'I no longer try to make everyone happy; first I listen to my own feelings.', 'لم أعد أحاول إسعاد الجميع، أستمع أولًا إلى مشاعري.']] }
],
later: ['kızgın insan, an angry person; bağıran insan, a person who is shouting: the second form, -(y)An, comes in the next unit.', '‏kızgın insan شخص غاضب؛ ‏bağıran insan شخص يصرخ: الصيغة الثانية ‎-(y)An تأتي في الوحدة القادمة.', [['bağır', 's', 'shout', 'يصرخ'], ['an', 'n', 'who', 'الذي'], [' insan', 's', 'person', 'شخص']]],
coreNote: ['Words for feelings and conflicts first.', 'كلمات المشاعر والخلافات أولًا.'],
core: [
  { h: ['Feelings', 'مشاعر'], w: [['duygusal zekâ', [['duygusal', 'emotional', 'عاطفي']], [['duygusal zekâsı yüksek', 'emotionally intelligent', 'ذو ذكاء عاطفي عالٍ']]], ['tutku', [['tutkulu', 'passionate', 'شغوف']], [['müzik tutkusu', 'a passion for music', 'شغف بالموسيقى']]], ['haz', [['haz veriyor', 'it gives pleasure', 'يمنح متعة']], [['haz almak', 'to take pleasure', 'يستمتع']]], ['ruhsal', [['ruh', 'soul, spirit', 'روح']], [['ruhsal sorunlar', 'psychological problems', 'مشكلات نفسية']]]] },
  { h: ['Between people', 'بين الناس'], w: [['çatışma', [['çatışmalar', 'conflicts', 'نزاعات']], [['bir çatışmayı çözmek', 'to resolve a conflict', 'حل نزاع']]], ['eğilim', [['eğilimi var', 'he tends to', 'يميل إلى']], [['yeni bir eğilim', 'a new trend', 'اتجاه جديد']]], ['zarif', [['zarifçe', 'gracefully', 'بأناقة']], [['zarif bir kadın', 'an elegant woman', 'امرأة أنيقة']]]] },
  { h: ['Verbs', 'أفعال'], w: [['kapsamak', [['kapsıyor', 'it includes', 'يشمل']], [['her şeyi kapsamak', 'to include everything', 'يشمل كل شيء']]], ['özümsemek', [['özümsedi', 'he absorbed it', 'استوعبه']], [['bilgiyi özümsemek', 'to absorb knowledge', 'استيعاب المعرفة']]]] }
],
extra: [['artık', 'no longer; from now on', 'لم يعد؛ من الآن'], ['hâlâ', 'still', 'ما زال'], ['henüz', 'not yet; just', 'ليس بعد'], ['sanki', 'as if', 'كأن'], ['… gibi yapmak', 'to pretend', 'يتظاهر'], ['öfke', 'anger', 'غضب'], ['korku', 'fear', 'خوف'], ['içini dökmek', 'to pour out one’s heart', 'يفضي بما في صدره']],
guided: [
  ['match', [['Artık burada değil.', 'He is no longer here. · لم يعد هنا.'], ['Hâlâ burada.', 'He is still here. · ما زال هنا.'], ['Henüz burada değil.', 'He isn’t here yet. · ليس هنا بعد.'], ['Sanki burada.', 'It’s as if he were here. · كأنه هنا.'], ['Buradaymış gibi yaptı.', 'He pretended to be here. · تظاهر بأنه هنا.']], 'Match the sentence with its meaning.', 'صل الجملة بمعناها.'],
  ['b2-artik', ['mc', 'Eskiden çok kahve içiyordum, ___ sadece çay içiyorum.', ['artık', 'hâlâ', 'sanki'], 0, 'A change: before and now.', 'تغيّر: من قبل والآن.', { skill: 'artik', hint: ['eskiden … and now?', '‏eskiden … والآن؟'], see: ['Artık Türkçe düşünüyorum.', 'I think in Turkish now.', 'صرت أفكر بالتركية.'], no: { 'hâlâ': ['Nothing would have changed.', 'عندها لم يتغير شيء.'], 'sanki': ['That is “as if”.', 'هذه «كأن».'] } }]],
  ['mc', 'Hiç konuşmuyorsun, ___ bana kızgınsın.', ['sanki', 'artık', 'henüz'], 0, 'as if you were angry with me.', 'كأنك غاضب مني.', { skill: 'sanki', hint: ['It only looks like that.', 'يبدو الأمر كذلك فقط.'], no: { 'artık': ['That is “by now, no longer”.', 'هذه «صار، لم يعد».'], 'henüz': ['That is “not yet”.', 'هذه «ليس بعد».'] } }],
  ['fill', 'Telefonla konuşuyor___ gibi yaptı. (yalan)', 'muş', 'pretend', 'konuşuyor-muş gibi.', 'konuşuyor-muş gibi.', { stem: 'konuşuyor', skill: 'pretend', hint: ['The ending for things that are “said to be so”.', 'لاحقة ما «يُقال إنه كذلك».'] }],
  ['order', 'Sanki bütün şehir uyuyordu.', 'It was as if the whole city were asleep.', 'كأن المدينة كلها كانت نائمة.', { hint: ['“As if” opens the sentence.', '«كأن» تفتتح الجملة.'] }],
  ['b2-artik', ['mc', 'Dedem yetmiş yaşında ama ___ çalışıyor.', ['hâlâ', 'artık', 'henüz'], 0, 'still.', 'ما زال.', { skill: 'artik', hint: ['ama: a surprise. It hasn’t changed.', '‏ama: مفاجأة. لم يتغير الأمر.'], no: { 'artık': ['Then he has only now begun.', 'عندها يكون قد بدأ الآن فقط.'], 'henüz': ['With a positive verb: “only just”.', 'مع فعل مثبت: «للتو».'] } }]],
  ['fill', 'Beni duyma___ gibi yapma!', 'mış', 'pretend not to have heard', 'duyma-mış gibi.', 'duyma-mış gibi.', { stem: 'duyma', skill: 'pretend', hint: ['duyma is negative already.', '‏duyma منفية أصلًا.'] }],
  ['mc', 'Bir arkadaşın sana bağırdı. Sakince ne dersin?', ['Bana bağırdığında kendimi kötü hissediyorum.', 'Sanki sen çok iyisin!', 'Sus artık!'], 0, 'Your feeling, no attack.', 'شعورك دون هجوم.', { skill: 'sanki', hint: ['Begin with yourself, not with him.', 'ابدأ بنفسك لا به.'], no: { 'Sanki sen çok iyisin!': ['That is mocking.', 'هذه سخرية.'], 'Sus artık!': ['That makes it hotter.', 'هذه تزيد النار.'] } }]
],
practice: [
  ['b2-artik', ['do', 'Say that this has changed: artık', 'قل إن هذا تغيّر: ‏artık', 'Orada çalışıyorum.', 'Artık orada çalışmıyorum.|Ben artık orada çalışmıyorum.', 'artık + -mıyorum.', '‏artık + ‎-mıyorum.', { skill: 'artik' }]],
  ['b2-artik', ['do', 'Say that nothing has changed: hâlâ', 'قل إن شيئًا لم يتغير: ‏hâlâ', 'Artık onu sevmiyorum.', 'Hâlâ onu seviyorum.|Onu hâlâ seviyorum.|Ben hâlâ onu seviyorum.', 'hâlâ + a positive verb.', '‏hâlâ + فعل مثبت.', { skill: 'artik' }]],
  ['do', 'She only pretended', 'كانت تتظاهر فقط', 'Hastaydı.', 'Hastaymış gibi yaptı.|O hastaymış gibi yaptı.', 'hasta-y-mış gibi yaptı.', 'hasta-y-mış gibi yaptı.', { skill: 'pretend' }],
  ['fill', 'Bu ev çok sessiz, ___ kimse yaşamıyor.', 'sanki', 'as if', 'It only looks like that.', 'يبدو كذلك فقط.', { skill: 'sanki' }],
  ['b2-artik', ['fill', 'Yeni gözlük aldım, ___ iyi görüyorum.', 'artık', 'now (a change)', 'Before, I didn’t see well.', 'لم أكن أرى جيدًا من قبل.', { skill: 'artik' }]],
  ['b2-artik', ['tr', 'I don’t live here any more.', 'لم أعد أسكن هنا.', 'Artık burada yaşamıyorum.|Artık burada oturmuyorum.|Ben artık burada yaşamıyorum.|Ben artık burada oturmuyorum.', { skill: 'artik' }]],
  ['tr', 'It’s as if he doesn’t hear me.', 'كأنه لا يسمعني.', 'Sanki beni duymuyor.|Sanki o beni duymuyor.|Beni duymuyor gibi.', { skill: 'sanki' }],
  ['tr', 'He pretended to be asleep.', 'تظاهر بالنوم.', 'Uyuyormuş gibi yaptı.|O uyuyormuş gibi yaptı.|Uyumuş gibi yaptı.', { skill: 'pretend' }],
  ['fix', 'Sanki çalışıyor gibi yaptı. (yalan)', 'Çalışıyormuş gibi yaptı.', 'Pretend: -yormuş gibi yapmak.', 'يتظاهر: ‎-yormuş gibi yapmak.', { skill: 'pretend' }],
  ['b2-artik', ['fix', 'Hâlâ sigara içmiyorum, geçen yıl bıraktım.', 'Artık sigara içmiyorum, geçen yıl bıraktım.', 'No longer: artık.', 'لم أعد: ‏artık.', { skill: 'artik' }]],
  ['build', 'onlar / biz- / gör- (−) / yap- / ve / geç- (-mIş gibi, geçmiş)', 'Bizi görmemiş gibi yaptılar ve geçtiler.|Onlar bizi görmemiş gibi yaptılar ve geçtiler.|Onlar bizi görmemiş gibi yaptı ve geçti.', 'They walked past as if they hadn’t seen you.', 'مرّوا كأنهم لم يروكم.', { skill: 'pretend' }]
],
dictation: [['Artık çocuk değilsin.', 'You’re not a child any more.', 'لم تعد طفلًا.'], ['Sanki beni tanımıyor.', 'It’s as if he doesn’t know me.', 'كأنه لا يعرفني.'], ['Uyuyormuş gibi yaptı.', 'He pretended to be asleep.', 'تظاهر بالنوم.']],
readMore: [
  ['mc', 'What changed the angry man’s voice?', [['Ten quiet seconds', 'عشر ثوانٍ هادئة'], ['A cheaper bill', 'فاتورة أرخص'], ['A new operator', 'موظفة جديدة']], 0, '“On saniye bekledim. Adam da sustu.”', '«On saniye bekledim. Adam da sustu.»', { plain: true, pr: 'ما الذي غيّر صوت الرجل الغاضب؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', '“Fatura iki dakikada çözüldü. Konuşma on beş dakika sürdü.” Why?', [['He needed somebody to listen', 'كان بحاجة إلى من يستمع'], ['The line was bad', 'كان الخط سيئًا'], ['The bill was complicated', 'كانت الفاتورة معقدة']], 0, 'His wife is in hospital.', 'زوجته في المستشفى.', { plain: true, pr: '\u200e“Fatura iki dakikada çözüldü. Konuşma on beş dakika sürdü.”\u200e لماذا؟', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. What were the four steps, and how did the writer use them? Five sentences.', 'أغلق النص. ما الخطوات الأربع وكيف استخدمتها الكاتبة؟ خمس جمل.'], model: 'Önce duyguyu fark ediyoruz ve adını koyuyoruz. Sonra on saniye bekliyoruz ve cevap veriyoruz. Yazar bunu kızgın bir adamla denedi. Adam sustu, sonra “Eşim hastanede” dedi. Yazar artık işten eve sesleri taşımıyor.' },
mission: { title: ['Then and now', 'آنذاك والآن'], task: ['Tell yourself of five years ago what has changed. Speak for a minute, then write.', 'أخبر نفسك قبل خمس سنوات بما تغيّر. تكلم دقيقة ثم اكتب.'],
  steps: [['Two things you no longer do: artık … -mIyorum', 'شيئان لم تعد تفعلهما: ‏artık … -mIyorum'], ['One thing you do now', 'شيء صرت تفعله'], ['One thing that is still the same: hâlâ', 'شيء ما زال كما هو: ‏hâlâ'], ['A comparison with sanki', 'تشبيه بـ sanki'], ['A kind sentence to yourself', 'جملة لطيفة لنفسك']],
  model: 'Merhaba eski ben! Artık her şeyden korkmuyorum. Artık “bilmiyorum” demekten utanmıyorum. Şimdi başka bir ülkede yaşıyor, Türkçe kavga bile edebiliyorum! Ama hâlâ sabahları çayımı kahvaltıdan önce içiyorum, hâlâ uçakta uyuyamıyorum. Bazen kalabalık bir sokakta yürürken sanki seni görüyorum: Büyük bir bavulla, küçük adımlarla yürüyorsun. Mutluymuş gibi yapma, üzülmek de güzel. Merak etme, yolun sonunda ben varım.' },
aloud: ['Artık burada yaşamıyorum.', 'Sanki beni duymuyor.', 'Uyuyormuş gibi yapma!', 'Hâlâ seni bekliyorum.'],
auto: { min: 55, need: [['any', 2, 'artık', 'artık twice', 'artık مرتين'], ['any', 1, 'sanki', 'sanki', 'sanki'], ['any', 1, 'hâlâ', 'hâlâ', 'hâlâ']] },
slips: [
  { who: 'ar', bad: 'Artık çalışıyorum orada. (no longer)', good: 'Artık orada çalışmıyorum.', why: ['“Lam yaʿud” needs a negative verb too: -mıyorum.', '«لم يعد» تحتاج هنا فعلًا منفيًا: ‎-mıyorum.'] },
  { who: 'en', bad: 'Sanki eğer …', good: 'Sanki …', why: ['“As if” is one word, without eğer.', '«كأن» كلمة واحدة بلا eğer.'] },
  { who: 'all', bad: 'uyuyor gibi yaptı', good: 'uyuyormuş gibi yaptı', why: ['Pretending needs -mIş.', 'التظاهر يحتاج ‎-mIş.'] },
  { who: 'all', bad: 'hala', good: 'hâlâ', why: ['hala is your father’s sister; hâlâ is “still”.', '‏hala هي العمة، و hâlâ «ما زال».'] }
],
test: [
  ['b2-artik', ['mc', 'Otuz yaşına girdim, ___ öğrenci bileti alamıyorum.', ['artık', 'hâlâ', 'sanki'], 0, 'no longer.', 'لم أعد.', { skill: 'artik' }]],
  ['mc', 'Yüzün bembeyaz, ___ hayalet gördün!', ['sanki', 'artık', 'hâlâ'], 0, 'as if.', 'كأن.', { skill: 'sanki' }],
  ['mc', 'Şakaya gülmedi ama ___ gibi yaptı.', ['gülüyormuş', 'gülüyor', 'gülmek'], 0, 'He pretended to laugh.', 'تظاهر بالضحك.', { skill: 'pretend' }],
  ['mc', '“Sanki sen hiç hata yapmıyorsun!” The speaker thinks …', [['you make mistakes too', 'أنت أيضًا تخطئ'], ['you never make mistakes', 'أنت لا تخطئ أبدًا'], ['mistakes are good', 'الأخطاء جيدة']], 0, 'It is said with a teasing voice.', 'تُقال بنبرة ساخرة.', { plain: true, pr: '\u200e“Sanki sen hiç hata yapmıyorsun!”\u200e يرى المتكلم أن …', skill: 'sanki' }],
  ['fill', 'Param varmış ___ yaptım ve kahveleri ödedim.', 'gibi', 'one word', 'varmış gibi yaptım.', '‏varmış gibi yaptım.', { skill: 'pretend' }],
  ['b2-artik', ['do', 'Say that this has changed: artık', 'قل إن هذا تغيّر: ‏artık', 'Geceleri çalışıyorum.', 'Artık geceleri çalışmıyorum.|Ben artık geceleri çalışmıyorum.', 'artık + -mıyorum.', '‏artık + ‎-mıyorum.', { skill: 'artik' }]],
  ['b2-artik', ['tr', 'Are you still waiting? (sen)', 'هل ما زلت تنتظر؟', 'Hâlâ bekliyor musun?|Sen hâlâ bekliyor musun?', { skill: 'artik' }]],
  ['tr', 'It’s as if it’s going to snow.', 'كأنها ستثلج.', 'Sanki kar yağacak.|Kar yağacak gibi.', { skill: 'sanki' }],
  ['fix', 'Beni tanımadı gibi yaptı.', 'Beni tanımamış gibi yaptı.|Beni tanımıyormuş gibi yaptı.', 'tanıma-mış gibi.', 'tanıma-mış gibi.', { skill: 'pretend' }],
  ['b2-artik', ['fix', 'Artık yağmur yağıyor, daha durmadı.', 'Hâlâ yağmur yağıyor, daha durmadı.|Yağmur hâlâ yağıyor, daha durmadı.', 'It hasn’t changed: hâlâ.', 'لم يتغير: ‏hâlâ.', { skill: 'artik' }]]
],
recall: [['I don’t live here any more.', 'لم أعد أسكن هنا.', 'Artık burada yaşamıyorum.'], ['I’m still waiting.', 'ما زلت أنتظر.', 'Hâlâ bekliyorum.'], ['It’s as if he doesn’t know me.', 'كأنه لا يعرفني.', 'Sanki beni tanımıyor.'], ['He pretended to be asleep.', 'تظاهر بالنوم.', 'Uyuyormuş gibi yaptı.'], ['That’s enough now!', 'كفى!', 'Yeter artık!'], ['a passion for music', 'شغف بالموسيقى', 'müzik tutkusu'], ['to resolve a conflict', 'حل نزاع', 'bir çatışmayı çözmek']],
skills: { artik: ['artık, hâlâ, henüz', 'artık, hâlâ, henüz'], sanki: ['sanki', 'sanki'], pretend: ['pretending', 'التظاهر'], form: ['the form', 'الصيغة'] }
});
