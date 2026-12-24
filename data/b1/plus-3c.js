/* B1 · 3C · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md
   Talks critically about folk remedies as language practice. It gives no medical advice. */
TY.enrich('b1-3c', {
tag: 'b1-maliydi', min: 95, sittings: 4,
can: [['Say what you should have done', 'أن تقول ما كان ينبغي أن تفعله'], ['Criticise without hurting', 'أن تنتقد دون أن تجرح'], ['Apologise and accept criticism', 'أن تعتذر وتتقبل النقد'], ['Discuss folk remedies critically', 'أن تناقش العلاجات الشعبية بعين ناقدة']],
warm: [
  ['b1-mali', ['do', 'Say the opposite', 'قل العكس', 'Bunu söylemelisin.', 'Bunu söylememelisin.', 'söyle-me-melisin.', 'söyle-me-melisin.']],
  ['a2-idi', ['suf', 'Dün çok yorgun___. (ben)', 'dum', ['dum', 'dım', 'düm', 'um'], 'yorgun: u.', 'yorgun: حركة u.', { stem: 'yorgun', no: { 'um': ['That is today.', 'هذه اليوم.'] } }]],
  ['b1-gerek', ['tr', 'I need to ask.', 'يلزمني أن أسأل.', 'Sormam lazım.|Sormam gerekiyor.|Sormam gerek.']]
],
intro: {
  title: 'Bana söylemeliydin!', en: 'You should have told me!', ar: 'كان ينبغي أن تخبرني!',
  scene: ['Omar has been in bed for two days. Hana finds out only now and comes with soup.', 'عمر في الفراش منذ يومين. علمت هنا الآن فقط وجاءت بالحساء.'],
  lines: [
    ['Hana', 'Omar, iki gündür hastasın ve ben bilmiyorum! Bana söylemeliydin.', 'Omar, you’ve been ill for two days and I didn’t know! You should have told me.', 'عمر، أنت مريض منذ يومين ولا أعلم! كان ينبغي أن تخبرني.'],
    ['Omar', 'Haklısın, seni aramalıydım. Ama önemli değil sandım.', 'You’re right, I should have called you. But I thought it wasn’t important.', 'معك حق، كان ينبغي أن أتصل بك. لكنني ظننته غير مهم.'],
    ['Hana', 'Doktora gittin mi?', 'Did you go to the doctor?', 'هل ذهبت إلى الطبيب؟'],
    ['Omar', 'Bugün gittim. Doktor “Daha erken gelmeliydiniz” dedi.', 'I went today. The doctor said, “You should have come earlier.”', 'ذهبت اليوم. قال الطبيب «كان ينبغي أن تأتي أبكر».'],
    ['Hana', 'Yağmurda montsuz futbol oynamamalıydın!', 'You shouldn’t have played football in the rain without a coat!', 'ما كان ينبغي أن تلعب الكرة في المطر بلا معطف!'],
    ['Omar', 'Biliyorum … ama üç gol attım!', 'I know … but I scored three goals!', 'أعرف … لكنني سجلت ثلاثة أهداف!']
  ],
  notice: [
    ['mc', 'Söylemeliydin: did he tell her?', [['No, and she is sorry about it', 'لا، وهي متضايقة من ذلك'], ['Yes, two days ago', 'نعم، قبل يومين'], ['He will tell her tomorrow', 'سيخبرها غدًا']], 0, '-meli + ydi: the chance is over.', '‎-meli + ydi: فاتت الفرصة.', { plain: true, pr: '‏Söylemeliydin: هل أخبرها؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Omar yağmurda ne yaptı?', ['Futbol oynadı.', 'Doktora gitti.', 'Çorba yaptı.'], 0, '“Futbol oynamamalıydın!”', '«Futbol oynamamalıydın!»']
  ]
},
rules: [
  { h: ['Should have: -mAlIydI', 'كان ينبغي: ‎-mAlIydI'],
    p: [['Add the past to -malı: gitmeli + ydi + m → gitmeliydim, I should have gone. In fact you did not go. Persons as in evdeydim: -ydım, -ydın, -ydı, -ydık, -ydınız.', 'أضف الماضي إلى ‎-malı: ‏gitmeli + ydi + m ← gitmeliydim كان ينبغي أن أذهب. والحقيقة أنك لم تذهب. والضمائر مثل evdeydim: ‎-ydım, -ydın, -ydı, -ydık, -ydınız.']],
    parts: [[[['sor', 's', 'ask', 'يسأل'], ['malı', 't', 'should', 'ينبغي'], ['ydı', 't', 'then', 'آنذاك'], ['m', 'e', 'I', 'أنا']], 'I should have asked', 'كان ينبغي أن أسأل']],
    build: { ends: ['malıydı', 'meliydi'], words: [['sor', 'malıydı'], ['gel', 'meliydi'], ['bekle', 'meliydi'], ['al', 'malıydı'], ['oku', 'malıydı'], ['düşün', 'meliydi']] },
    check: [['mc', 'Otobüsü kaçırdık. Daha erken ___.', ['çıkmalıydık', 'çıkmalıyız', 'çıktık'], 0, 'It is too late now.', 'فات الأوان الآن.', { skill: 'form', no: { 'çıkmalıyız': ['That is advice for next time.', 'هذه نصيحة للمرة القادمة.'], 'çıktık': ['Then you would have caught it.', 'عندها كنتم ستلحقون به.'] } }]] },
  { h: ['Shouldn’t have: -mAmAlIydI', 'ما كان ينبغي: ‎-mAmAlIydI'],
    p: [['Söylememeliydim: I shouldn’t have said it. In fact you did. So the form always tells the opposite of what happened.', '‏Söylememeliydim: ما كان ينبغي أن أقول ذلك. والحقيقة أنك قلته. فهذه الصيغة تدل دائمًا على عكس ما حدث.']],
    pair: [['Gitmeliydin.', 'You should have gone. (you didn’t)', 'كان ينبغي أن تذهب. (لم تذهب)'], ['Gitmemeliydin.', 'You shouldn’t have gone. (you did)', 'ما كان ينبغي أن تذهب. (ذهبت)']],
    check: [['mc', '“O kadar yememeliydim” means …', [['I ate too much', 'أكلت أكثر من اللازم'], ['I ate nothing', 'لم آكل شيئًا'], ['I should eat more', 'ينبغي أن آكل أكثر']], 0, 'He did eat it, and regrets it.', 'أكله ويندم.', { plain: true, pr: 'معنى \u200e“O kadar yememeliydim”\u200e هو …', skill: 'real', no: { 'I ate nothing': ['The form tells the opposite of what happened.', 'الصيغة تدل على عكس ما حدث.'], 'I should eat more': ['That is yemeliyim.', 'هذه yemeliyim.'] } }]] },
  { h: ['Now or then?', 'الآن أم آنذاك؟'],
    p: [['-malısın: there is still time. -malıydın: it is over. Look for dün, geçen hafta, or a sentence that shows the result.', '‎-malısın: ما زال هناك وقت. ‎-malıydın: انتهى الأمر. ابحث عن dün, geçen hafta أو عن جملة تُظهر النتيجة.']],
    check: [['mc', 'Sınav yarın, bu gece ders ___.', ['çalışmalısın', 'çalışmalıydın', 'çalışmamalıydın'], 0, 'Tomorrow: there is still time.', 'غدًا: ما زال هناك وقت.', { skill: 'form', no: { 'çalışmalıydın': ['The exam has not happened yet.', 'لم يحن الامتحان بعد.'], 'çalışmamalıydın': ['Studying is not a mistake.', 'الدراسة ليست خطأ.'] } }]] },
  { h: ['Questions; lazımdı', 'الأسئلة؛ ‏lazımdı'],
    p: [['Ne yapmalıydım? What should I have done? Yes / no: Söylemeli miydim? The past and the person go on mI. The same idea with lazım: Söylemem lazımdı.', '‏Ne yapmalıydım?‎ ماذا كان ينبغي أن أفعل؟ ونعم / لا: ‏Söylemeli miydim?‎ الماضي والشخص على mI. والفكرة نفسها مع lazım: ‏Söylemem lazımdı.']],
    check: [['mc', 'Toplantı bitti, sen uyuyordun. Seni ___?', ['uyandırmalı mıydım', 'uyandırmalıydım mı', 'uyandırmalı mıyım'], 0, 'mı + y + dım.', '‏mı + y + dım.', { skill: 'form', no: { 'uyandırmalıydım mı': ['Like güzel miydi: the past goes on mı.', 'مثل güzel miydi: الماضي على mı.'], 'uyandırmalı mıyım': ['That asks about now: he is still asleep.', 'هذه تسأل عن الآن وهو ما زال نائمًا.'] } }]] },
  { h: ['Criticising kindly', 'النقد بلطف'],
    p: [['-malıydın can hurt. Soften it: bence, belki, biraz, and first something good. Keşke comes in unit 5. To accept: Haklısın. Özür dilerim. Bir dahaki sefere dikkat ederim.', 'قد تجرح ‎-malıydın. لطّفها بـ bence, belki, biraz وابدأ بشيء إيجابي. ولتقبّل النقد: ‏Haklısın. Özür dilerim. Bir dahaki sefere dikkat ederim‎ سأنتبه في المرة القادمة.']],
    check: [['mc', 'Your friend’s talk was too long. The kindest way: …', ['Çok iyi anlattın, belki biraz daha kısa olmalıydı.', 'Çok uzun konuştun!', 'Susmalıydın.'], 0, 'First something good, then belki, biraz.', 'أولًا شيء إيجابي ثم ‏belki, biraz.', { pr: 'كان عرض صديقك طويلًا جدًا. ألطف طريقة: …', skill: 'kind', no: { 'Çok uzun konuştun!': ['True, but it only hurts.', 'صحيحة لكنها تجرح فقط.'], 'Susmalıydın.': ['“You should have kept quiet”: very hard.', '«كان ينبغي أن تسكت»: قاسية جدًا.'] } }]] }
],
graded: [
  { h: ['1. Regret', '1. الندم'], ex: [['Şemsiye almalıydım.', 'I should have taken an umbrella.', 'كان ينبغي أن آخذ مظلة.'], ['Daha erken yatmalıydık.', 'We should have gone to bed earlier.', 'كان ينبغي أن ننام أبكر.'], ['Bana sormalıydın.', 'You should have asked me.', 'كان ينبغي أن تسألني.']] },
  { h: ['2. Shouldn’t have', '2. ما كان ينبغي'], ex: [['Ona bağırmamalıydım.', 'I shouldn’t have shouted at him.', 'ما كان ينبغي أن أصرخ عليه.'], ['Bu kadar para harcamamalıydık.', 'We shouldn’t have spent this much money.', 'ما كان ينبغي أن ننفق كل هذا المال.']] },
  { h: ['3. Asking', '3. السؤال'], ex: [['Ne yapmalıydım?', 'What should I have done?', 'ماذا كان ينبغي أن أفعل؟'], ['Haber vermeli miydik?', 'Should we have let them know?', 'هل كان ينبغي أن نخبرهم؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Partin nasıldı?', 'How was your party?', 'كيف كانت حفلتك؟'], ['— Güzeldi ama yemek yetmedi. Daha çok yapmalıydım.', 'Nice, but there wasn’t enough food. I should have made more.', 'جميلة لكن الطعام لم يكفِ. كان ينبغي أن أعد أكثر.'], ['— Bana söylemeliydin, börek getirirdim!', 'You should have told me, I’d have brought börek!', 'كان ينبغي أن تخبرني، كنت سأحضر البورك!'], ['— Haklısın. Bir dahaki sefere!', 'You’re right. Next time!', 'معك حق. في المرة القادمة!']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['O çayı içmeden önce bir doktora sormalıydınız, çünkü ilaç kullanıyorsunuz.', 'You should have asked a doctor before drinking that tea, because you’re taking medicine.', 'كان ينبغي أن تسألوا طبيبًا قبل شرب ذلك الشاي لأنكم تتناولون دواء.'], ['Mesaj yazmamalıydım, yüz yüze konuşup özür dilemeliydim.', 'I shouldn’t have written a message; I should have talked face to face and apologised.', 'ما كان ينبغي أن أكتب رسالة بل أن أتحدث وجهًا لوجه وأعتذر.']] }
],
later: ['Börek getirirdim. (I would have brought börek.) “Would” in the past, -(I/A)rdI, comes in C1; learn it here as a friendly phrase.', '‏Börek getirirdim.‎ (كنت سأحضر البورك.) الصيغة ‎-(I/A)rdI تأتي في C1، واحفظها هنا كعبارة ودّية.', [['getir', 's', 'bring', 'يحضر'], ['ir', 't', 'would', 'كان سـ'], ['di', 't', 'then', 'آنذاك'], ['m', 'e', 'I', 'أنا']]],
coreNote: ['First the words for talking about mistakes and opinions; the stones and herbs can wait.', 'أولًا كلمات الحديث عن الأخطاء والآراء، أما الأحجار والأعشاب فيمكنها الانتظار.'],
core: [
  { h: ['Health', 'الصحة'], w: [['tedavi', [['tedavisi', 'its treatment', 'علاجه']], [['tedavi olmak', 'to be treated', 'تلقي العلاج']]], ['tıp', [['tıpta', 'in medicine', 'في الطب']], [['tıp okumak', 'to study medicine', 'دراسة الطب']]], ['kaplıca', [['kaplıcada', 'at the thermal spring', 'في الينابيع الحارة']], [['kaplıcaya gitmek', 'to go to a thermal spring', 'الذهاب إلى الينابيع الحارة']]], ['tedbir', [['tedbirli', 'cautious', 'محتاط']], [['tedbir almak', 'to take precautions', 'اتخاذ الاحتياطات']]], ['tarçın', [['tarçınlı', 'with cinnamon', 'بالقرفة']], [['tarçınlı çay', 'cinnamon tea', 'شاي بالقرفة']]]] },
  { h: ['Mistakes and opinions', 'الأخطاء والآراء'], w: [['pişmanlık', [['pişmanlığım', 'my regret', 'ندمي']], [['pişmanlık duymak', 'to feel regret', 'الشعور بالندم']]], ['görüş', [['görüşüm', 'my opinion', 'رأيي']], [['görüş bildirmek', 'to state an opinion', 'إبداء الرأي']]], ['mantık', [['mantıklı', 'logical', 'منطقي']], [['mantıklı bir karar', 'a sensible decision', 'قرار منطقي']]], ['öz güven', [['öz güveni yüksek', 'self-confident', 'واثق بنفسه']], [['öz güven kazanmak', 'to gain self-confidence', 'اكتساب الثقة بالنفس']]], ['empati', [['empati kur', 'put yourself in his place', 'ضع نفسك مكانه']], [['empati kurmak', 'to empathise', 'التعاطف']]], ['adalet', [['adaletli', 'just, fair', 'عادل']], [['adalet istemek', 'to demand justice', 'المطالبة بالعدالة']]]] },
  { h: ['Actions', 'أفعال'], w: [['saklanmak', [['saklandı', 'he hid', 'اختبأ']], [['masanın altına saklanmak', 'to hide under the table', 'الاختباء تحت الطاولة']]], ['netleşmek', [['netleşti', 'it became clear', 'اتضح']], [['konu netleşti', 'the matter became clear', 'اتضح الموضوع']]]] }
],
extra: [['pişman olmak (-(y)A)', 'to regret', 'يندم على'], ['haklı, haksız', 'right, wrong (person)', 'محق، غير محق'], ['bir dahaki sefere', 'next time', 'في المرة القادمة'], ['iyi gelmek', 'to do good', 'يفيد'], ['bitki çayı', 'herbal tea', 'شاي أعشاب'], ['ağrı', 'pain', 'ألم'], ['zarar vermek', 'to harm', 'يضر'], ['özür dilemek', 'to apologise', 'يعتذر']],
sets: [
  { h: ['Health', 'الصحة'], from: 'tedavi', to: 'biyokimya', tip: ['Begin with tedavi, tıp, kaplıca and tedbir.', 'ابدأ بـ ‏tedavi, tıp, kaplıca و tedbir.'] },
  { h: ['Herbs, stones and old customs', 'أعشاب وأحجار وعادات قديمة'], from: 'tarçın', to: 'nazar', opt: true, tip: ['A list to look things up in. You will meet them in shops and museums.', 'قائمة للرجوع إليها. ستصادفها في المتاجر والمتاحف.'] },
  { h: ['Ideas and opinions', 'أفكار وآراء'], from: 'tutanak', to: 'özgün', tip: ['For the second sitting. The most useful set for discussions.', 'للجلسة الثانية. الأكثر فائدة للنقاشات.'] },
  { h: ['Verbs and sayings', 'أفعال وتعابير'], from: 'ovmak', to: 'şifayı kapmak', tip: ['For the third sitting. The last two are said with a smile.', 'للجلسة الثالثة. الأخيرتان تُقالان بابتسامة.'] }
],
guided: [
  ['match', [['gitmeliyim', 'I should go · ينبغي أن أذهب'], ['gitmeliydim', 'I should have gone · كان ينبغي أن أذهب'], ['gitmemeliydim', 'I shouldn’t have gone · ما كان ينبغي أن أذهب'], ['gitmedim', 'I didn’t go · لم أذهب'], ['gitmem lazımdı', 'I needed to go · كان يلزمني الذهاب']], 'Match the form with its meaning.', 'صل الصيغة بمعناها.'],
  ['suf', 'Bana daha önce haber ver___!', 'meliydin', ['meliydin', 'malıydın', 'melisin', 'memeliydin'], 'ver: e; it is over, “you”.', 'ver: حركة e؛ انتهى الأمر، «أنت».', { stem: 'ver', skill: 'form', hint: ['“Earlier”: is there still time?', '«من قبل»: هل ما زال هناك وقت؟'], see: ['Bana sormalıydın.', 'You should have asked me.', 'كان ينبغي أن تسألني.'], no: { 'melisin': ['daha önce looks back.', '‏daha önce تنظر إلى الماضي.'], 'memeliydin': ['Then it was wrong to tell you.', 'عندها كان إخبارك خطأ.'] } }],
  ['mc', 'Sırrımı herkese anlattın! Bunu ___.', ['yapmamalıydın', 'yapmalıydın', 'yapmamalısın'], 0, 'You did it, and it was wrong.', 'فعلتها وكان خطأ.', { skill: 'real', hint: ['Did he do it? Was it right?', 'هل فعلها؟ وهل كان صوابًا؟'], no: { 'yapmalıydın': ['That praises what he should have done.', 'هذه تعني أنه كان ينبغي أن يفعل.'], 'yapmamalısın': ['Too late for advice.', 'فات وقت النصيحة.'] } }],
  ['order', 'Ona böyle bir şey söylememeliydim.', 'I shouldn’t have said such a thing to her.', 'ما كان ينبغي أن أقول لها شيئًا كهذا.', { hint: ['To whom, such a thing, verb.', 'لمن، شيئًا كهذا، ثم الفعل.'] }],
  ['fill', 'Hava çok soğuk, kalın bir mont al___. (biz)', 'malıydık', 'should have, biz', 'al-malı-ydı-k.', 'al-malı-ydı-k.', { stem: 'al', skill: 'form', hint: ['We are outside already and cold.', 'نحن في الخارج ونشعر بالبرد.'] }],
  ['mc', '— Geç kaldım, özür dilerim. — ___, önemli değil.', ['Olabilir', 'Kalmalıydın', 'Pişman ol'], 0, 'It can happen: a kind answer.', 'قد يحدث: جواب لطيف.', { skill: 'kind', hint: ['He has apologised. Be kind.', 'لقد اعتذر. كن لطيفًا.'], no: { 'Kalmalıydın': ['“You should have stayed”?', '«كان ينبغي أن تبقى»؟'], 'Pişman ol': ['An order to feel regret: hard.', 'أمر بالندم: قاسية.'] } }],
  ['mc', 'Mideniz ağrıyor, çünkü o çaydan altı bardak içtiniz. O kadar ___.', ['içmemeliydiniz', 'içmeliydiniz', 'içmediniz'], 0, 'Too much: shouldn’t have.', 'أكثر من اللازم: ما كان ينبغي.', { skill: 'real', hint: ['Six glasses!', 'ستة أكواب!'], no: { 'içmeliydiniz': ['Then six glasses were not enough.', 'عندها لم تكفِ ستة أكواب.'], 'içmediniz': ['But they did.', 'لكنهم شربوا.'] } }],
  ['fill', 'Sence onu aramalı mıy___?', 'dım', 'should I have …?', 'mı + y + dım.', '‏mı + y + dım.', { skill: 'form', hint: ['As in güzel miydim, with “I”.', 'مثل güzel miydim مع «أنا».'] }]
],
practice: [
  ['do', 'It is too late now: change it', 'فات الأوان: غيّرها', 'Doktora gitmelisin.', 'Doktora gitmeliydin.', 'gitmeli + ydin.', 'gitmeli + ydin.', { skill: 'form' }],
  ['do', 'You did it and regret it (ben)', 'فعلتها وتندم', 'Çok hızlı kullandım.', 'Çok hızlı kullanmamalıydım.|O kadar hızlı kullanmamalıydım.|Bu kadar hızlı kullanmamalıydım.', 'kullan-ma-malıydım.', 'kullan-ma-malıydım.', { skill: 'real' }],
  ['do', 'You didn’t do it and regret it (biz)', 'لم تفعلوها وتندمون', 'Bilet almadık.', 'Bilet almalıydık.|Biz bilet almalıydık.', 'al-malıydık.', 'al-malıydık.', { skill: 'real' }],
  ['fill', 'Siz bize daha önce sor___.', 'malıydınız', 'should have, siz', 'sor-malı-ydınız.', 'sor-malı-ydınız.', { stem: 'sor', skill: 'form' }],
  ['fill', 'Bütün pastayı yeme___! (sen)', 'meliydin', 'shouldn’t have', 'ye-me-meliydin.', 'ye-me-meliydin.', { stem: 'yeme', skill: 'real' }],
  ['tr', 'You should have called me. (sen)', 'كان ينبغي أن تتصل بي.', 'Beni aramalıydın.|Sen beni aramalıydın.', { skill: 'form' }],
  ['tr', 'We shouldn’t have come.', 'ما كان ينبغي أن نأتي.', 'Gelmemeliydik.|Biz gelmemeliydik.', { skill: 'real' }],
  ['tr', 'What should I have done?', 'ماذا كان ينبغي أن أفعل؟', 'Ne yapmalıydım?|Ben ne yapmalıydım?', { skill: 'form' }],
  ['fix', 'Dün bana yardım etmelisin.', 'Dün bana yardım etmeliydin.', 'Yesterday: -ydin.', 'أمس: ‎-ydin.', { skill: 'form' }],
  ['fix', 'Söylemeliydin mi?', 'Söylemeli miydin?', 'The past goes on mi.', 'الماضي على mi.', { skill: 'form' }],
  ['build', 'onlar / çocuk / yalnız / bırak- (−)', 'Çocuğu yalnız bırakmamalıydılar.|Çocuğu yalnız bırakmamalılardı.|Onlar çocuğu yalnız bırakmamalıydı.|Onlar çocuğu yalnız bırakmamalıydılar.|Çocuğu yalnız bırakmamalıydı.', 'They left the child alone; you think it was wrong.', 'تركوا الطفل وحيدًا وأنت ترى ذلك خطأ.', { skill: 'real' }]
],
dictation: [['Bana söylemeliydin.', 'You should have told me.', 'كان ينبغي أن تخبرني.'], ['O kadar yememeliydim.', 'I shouldn’t have eaten that much.', 'ما كان ينبغي أن آكل كل ذلك.'], ['Haklısın, özür dilerim.', 'You’re right, I’m sorry.', 'معك حق، آسف.']],
readMore: [
  ['mc', 'What is the doctor’s attitude to grandmothers’ remedies?', [['respect, but see a doctor first', 'احترام لكن الطبيب أولًا'], ['he forbids them all', 'يمنعها كلها'], ['he prefers them to medicine', 'يفضلها على الدواء']], 0, '“Büyükannelerimizin bilgisi değerlidir … Önce doktor!”', '«Büyükannelerimizin bilgisi değerlidir … Önce doktor!»', { plain: true, pr: 'ما موقف الطبيب من وصفات الجدات؟', ask: ['Main idea', 'الفكرة الرئيسية'] }],
  ['mc', '“Taşın size zararı yok, cüzdanınıza var” means …', [['it only cost you money', 'كلفتك المال فقط'], ['the stone is dangerous', 'الحجر خطير'], ['your wallet is lost', 'محفظتك ضاعت']], 0, 'A joke: the stone harmed the wallet.', 'مزحة: الحجر أضر بالمحفظة.', { plain: true, pr: 'معنى \u200e“Taşın size zararı yok, cüzdanınıza var”\u200e هو …', ask: ['Read between the lines', 'ما بين السطور'] }]
],
summary: { task: ['Close the text. What should Sibel, Orhan and Gönül have done? One sentence each.', 'أغلق النص. ماذا كان ينبغي أن يفعل كل من سيبل وأورهان وغونول؟ جملة لكل واحد.'], model: 'Sibel kolye değil, kitap almalıydı. Orhan doktora ilk gün gitmeliydi ve o kadar çok çay içmemeliydi. Gönül egzersizlerini yıllar önce yapmalıydı.' },
mission: { title: ['A letter to my old self', 'رسالة إلى نفسي القديمة'], task: ['Think of a mistake you can smile about today. Tell what happened, what you should have done, and what you do now. Aloud first, then write.', 'فكر في خطأ تبتسم له اليوم. احكِ ما حدث وما كان ينبغي أن تفعله وما تفعله الآن. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['What happened', 'ماذا حدث'], ['Two sentences with -mAlIydIm', 'جملتان مع ‎-mAlIydIm'], ['One with -mAmAlIydIm', 'جملة مع ‎-mAmAlIydIm'], ['What somebody told you', 'ماذا قال لك أحدهم'], ['What you do differently today', 'ما الذي تفعله الآن بشكل مختلف']],
  model: 'Geçen yıl kışın Erzurum’a gittim. Yanıma sadece ince bir ceket aldım. Hava durumuna bakmalıydım ve kalın bir mont almalıydım! İlk gün iki saat dışarıda yürüdüm, sonra hasta oldum. O kadar yürümemeliydim. Pansiyon sahibi gülerek “Oğlum, bana sormalıydın” dedi ve bana kendi kazağını verdi. Şimdi her yolculuktan önce hava durumuna bakıyorum.' },
aloud: ['Bana söylemeliydin.', 'O kadar yememeliydim.', 'Ne yapmalıydım?', 'Haklısın, bir dahaki sefere dikkat ederim.'],
auto: { min: 50, need: [['any', 2, 'malıydım|meliydim|malıydık|meliydik|malıydın|meliydin|malıydı|meliydi', '-mAlIydI twice', '‎-mAlIydI مرتين'], ['any', 1, 'mamalıydım|memeliydim|mamalıydık|memeliydik|yürümemeliydim', '-mAmAlIydI', '‎-mAmAlIydI']] },
slips: [
  { who: 'ar', bad: 'Lazım idi sen söylemek.', good: 'Söylemeliydin.', why: ['“Kāna yanbaghī an” is one word in Turkish.', '«كان ينبغي أن» كلمة واحدة في التركية.'] },
  { who: 'en', bad: 'Gitmeliydim. (you did go)', good: 'İyi ki gittim.', why: ['gitmeliydim means you did NOT go. If you went and are glad: iyi ki gittim.', '‏gitmeliydim تعني أنك لم تذهب. وإن ذهبت وأنت مسرور فقل ‏iyi ki gittim.'] },
  { who: 'all', bad: 'Dün gelmelisin.', good: 'Dün gelmeliydin.', why: ['Yesterday needs -ydin.', 'أمس يحتاج ‎-ydin.'] },
  { who: 'all', bad: 'gitmelidim', good: 'gitmeliydim', why: ['-meli ends in a vowel: y.', 'تنتهي ‎-meli بحركة: ‏y.'] }
],
test: [
  ['suf', 'Yağmur başladı! Şemsiyemi getir___.', 'meliydim', ['meliydim', 'malıydım', 'meliyim', 'memeliydim'], 'getir: i; too late.', 'getir: حركة i؛ فات الأوان.', { stem: 'getir', skill: 'form', no: { 'meliyim': ['You are outside already.', 'أنت في الخارج أصلًا.'], 'memeliydim': ['Bringing it was no mistake.', 'إحضارها ليس خطأ.'] } }],
  ['mc', 'Bu ayakkabılar çok dar. Onları denemeden ___.', ['almamalıydım', 'almalıydım', 'almamalıyım'], 0, 'I did buy them.', 'لقد اشتريتها.', { skill: 'real' }],
  ['mc', '“Bana haber vermeliydiniz.” What happened?', [['They didn’t let me know', 'لم يخبروني'], ['They let me know', 'أخبروني'], ['They will let me know', 'سيخبرونني']], 0, 'The opposite of what the form asks.', 'عكس ما تطلبه الصيغة.', { plain: true, pr: '\u200e“Bana haber vermeliydiniz.”\u200e ماذا حدث؟', skill: 'real' }],
  ['fill', 'Biz bu fırsatı kaçırma___.', 'malıydık', 'shouldn’t have', 'kaçır-ma-malıydık.', 'kaçır-ma-malıydık.', { stem: 'kaçırma', skill: 'real' }],
  ['do', 'It is too late now: change it (siz)', 'فات الأوان: غيّرها', 'Randevu almalısınız.', 'Randevu almalıydınız.', 'almalı + ydınız.', 'almalı + ydınız.', { skill: 'form' }],
  ['mc', 'You broke a friend’s cup. What do you say?', ['Özür dilerim, daha dikkatli olmalıydım.', 'Bardağı oraya koymamalıydın.', 'Olabilir.'], 0, 'You take the mistake on yourself.', 'تتحمل الخطأ بنفسك.', { pr: 'كسرت كوب صديقك. ماذا تقول؟', skill: 'kind' }],
  ['tr', 'I should have listened to you. (sen)', 'كان ينبغي أن أستمع إليك.', 'Seni dinlemeliydim.|Ben seni dinlemeliydim.', { skill: 'form' }],
  ['tr', 'You shouldn’t have waited for me. (siz)', 'ما كان ينبغي أن تنتظروني.', 'Beni beklememeliydiniz.|Siz beni beklememeliydiniz.', { skill: 'real' }],
  ['fix', 'Geçen hafta ödemeliyiz, şimdi ceza geldi.', 'Geçen hafta ödemeliydik, şimdi ceza geldi.', 'geçen hafta: -ydik.', '‏geçen hafta: ‎-ydik.', { skill: 'form' }],
  ['fix', 'Ona vurmamalıdın.', 'Ona vurmamalıydın.', 'y between vowel and -dın.', '‏y بين الحركة و ‎-dın.', { skill: 'form' }]
],
recall: [['You should have told me. (sen)', 'كان ينبغي أن تخبرني.', 'Bana söylemeliydin.'], ['I shouldn’t have eaten that much.', 'ما كان ينبغي أن آكل كل ذلك.', 'O kadar yememeliydim.'], ['What should I have done?', 'ماذا كان ينبغي أن أفعل؟', 'Ne yapmalıydım?'], ['We should have left earlier.', 'كان ينبغي أن نخرج أبكر.', 'Daha erken çıkmalıydık.'], ['You’re right. (sen)', 'معك حق.', 'Haklısın.'], ['Next time I’ll be careful.', 'سأنتبه في المرة القادمة.', 'Bir dahaki sefere dikkat ederim.'], ['a sensible decision', 'قرار منطقي', 'mantıklı bir karar']],
skills: { form: ['should have', 'كان ينبغي'], real: ['what really happened', 'ما حدث فعلًا'], kind: ['kind criticism', 'النقد بلطف'] }
});
