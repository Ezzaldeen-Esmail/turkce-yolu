/* B2 · 2A · The full teaching sequence. Original text and exercises. Format: docs/LESSON-TEMPLATE.md */
TY.enrich('b2-2a', {
tag: 'b2-edilgen', min: 105, sittings: 3,
can: [['Say what is done, without saying by whom', 'أن تقول ما يُفعل دون ذكر الفاعل'], ['Understand signs and notices', 'أن تفهم اللافتات والإعلانات'], ['Explain step by step how something is made', 'أن تشرح خطوة بخطوة كيف يُصنع شيء'], ['Report a broken device', 'أن تبلغ عن جهاز معطل']],
warm: [
  ['b2-donuslu', ['mc', 'Ellerimi ___.', ['yıkadım', 'yıkandım', 'yıkanıyorum'], 0, 'My hands are the object.', 'يداي هما المفعول به.', { no: { 'yıkandım': ['That has no object.', 'هذه بلا مفعول به.'], 'yıkanıyorum': ['That has no object.', 'هذه بلا مفعول به.'] } }]],
  ['b2-dikca', ['fill', 'Teknoloji geliş___ hayat hızlanıyor.', 'tikçe', 'the more', 'geliş: ş → t.', 'geliş: بعد ş تأتي t.', { stem: 'geliş' }]],
  ['b1-inca', ['tr', 'when the phone rings', 'عندما يرن الهاتف', 'telefon çalınca']]
],
intro: {
  title: 'Şifreniz kabul edilmedi', en: 'Your password was not accepted', ar: 'لم تُقبل كلمة مرورك',
  scene: ['Olga is at a ticket machine in the station. The machine has its own ideas.', 'أولغا أمام آلة تذاكر في المحطة، وللآلة رأيها الخاص.'],
  lines: [
    ['Makine', 'Kartınız okundu. Lütfen şifrenizi giriniz.', 'Your card has been read. Please enter your PIN.', 'قُرئت بطاقتك. أدخل رمزك من فضلك.'],
    ['Olga', 'Girdim.', 'I have.', 'أدخلته.'],
    ['Makine', 'Şifreniz kabul edilmedi.', 'Your PIN was not accepted.', 'لم يُقبل رمزك.'],
    ['Olga', 'Nasıl kabul edilmedi? Affedersiniz, bu makine bozuk mu?', 'What do you mean, not accepted? Excuse me, is this machine broken?', 'كيف لم يُقبل؟ عفوًا، هل هذه الآلة معطلة؟'],
    ['Görevli', 'Evet, dün bozuldu. Yarın tamir edilecek. Biletler şimdi gişede satılıyor.', 'Yes, it broke yesterday. It will be repaired tomorrow. Tickets are being sold at the counter now.', 'نعم، تعطلت أمس. ستُصلح غدًا. تُباع التذاكر الآن في الشباك.'],
    ['Olga', 'Ama burada “Gişe kapatıldı, makine kullanılır” yazıyor!', 'But it says here, “The counter has been closed, please use the machine”!', 'لكن كُتب هنا «أُغلق الشباك، تُستخدم الآلة»!']
  ],
  notice: [
    ['mc', '“Yarın tamir edilecek.” Do we know who will repair it?', [['No, and it isn’t important', 'لا، وليس مهمًا'], ['Yes, Olga', 'نعم، أولغا'], ['Yes, the machine', 'نعم، الآلة']], 0, 'Only the work counts, not the person.', 'المهم العمل لا الشخص.', { plain: true, pr: '\u200e“Yarın tamir edilecek.”\u200e هل نعرف من سيصلحها؟', ask: ['Before you read any rule', 'قبل قراءة أي قاعدة'] }],
    ['mc', 'Biletler şimdi nerede satılıyor?', ['Gişede', 'Makinede', 'Trende'], 0, '“Biletler şimdi gişede satılıyor.”', '«Biletler şimdi gişede satılıyor.»']
  ]
},
rules: [
  { h: ['Three endings', 'ثلاث لواحق'],
    p: [['After a consonant -ıl / -il / -ul / -ül: yapmak → yapılmak. After l -ın / -in / -un / -ün: almak → alınmak. After a vowel only -n: okumak → okunmak.', 'بعد حرف ساكن ‎-ıl / -il / -ul / -ül: ‏yapmak ← yapılmak.‎ وبعد l ‎-ın / -in / -un / -ün: ‏almak ← alınmak.‎ وبعد حركة ‎-n فقط: ‏okumak ← okunmak.']],
    parts: [[[['yap', 's', 'make', 'يصنع'], ['ıl', 'n', 'be …-ed', 'المجهول'], ['dı', 't', 'past', 'ماضٍ']], 'it was made', 'صُنع']],
    table: { head: ['Active', 'Passive', 'Why'], rows: [['yazmak', 'yazılmak', 'z → -ıl'], ['görmek', 'görülmek', 'r → -ül'], ['bilmek', 'bilinmek', 'l → -in'], ['bulmak', 'bulunmak', 'l → -un'], ['söylemek', 'söylenmek', 'e → -n'], ['aramak', 'aranmak', 'a → -n']] },
    check: [['mc', 'Anahtar nerede ___?', ['bulundu', 'bululdu', 'buldu'], 0, 'After l: -un.', 'بعد l: ‎-un.', { skill: 'form', no: { 'bululdu': ['After l never -ul.', 'بعد l لا تأتي ‎-ul.'], 'buldu': ['The key found something?', 'المفتاح وجد شيئًا؟'] } }]] },
  { h: ['The object becomes the subject', 'المفعول به يصبح نائب فاعل'],
    p: [['Kapıyı açtılar. → Kapı açıldı. The -(y)I falls away, because kapı is the subject now. All other endings stay: Bana bir mektup gönderildi.', '‏Kapıyı açtılar. ← Kapı açıldı.‎ تسقط ‎-(y)I لأن kapı صارت نائب الفاعل. وتبقى بقية اللواحق: ‏Bana bir mektup gönderildi.']],
    pair: [['Paketi yarın göndereceğiz.', 'We’ll send the parcel tomorrow.', 'سنرسل الطرد غدًا.'], ['Paket yarın gönderilecek.', 'The parcel will be sent tomorrow.', 'سيُرسل الطرد غدًا.']],
    check: [['mc', '___ temizlendi, girebilirsiniz.', ['Oda', 'Odayı', 'Odaya'], 0, 'The subject has no ending.', 'لا لاحقة على نائب الفاعل.', { skill: 'subject', no: { 'Odayı': ['That goes with temizledim.', 'هذه مع temizledim.'], 'Odaya': ['That is a direction.', 'هذه اتجاه.'] } }]] },
  { h: ['Signs and rules', 'اللافتات والقواعد'],
    p: [['The aorist passive makes general rules, even with verbs that have no object: Burada sigara içilmez. Buradan geçilmez. Girilmez.', 'المجهول مع المضارع العام يصنع قواعد عامة، حتى مع الأفعال اللازمة: ‏Burada sigara içilmez. Buradan geçilmez. Girilmez.']],
    check: [['mc', 'On a door: no entry.', ['Girilmez.', 'Girmez.', 'Girilmedi.'], 0, 'A rule for everybody.', 'قاعدة للجميع.', { pr: 'على باب: ممنوع الدخول.', skill: 'sign', no: { 'Girmez.': ['That is “he doesn’t enter”.', 'هذه «هو لا يدخل».'], 'Girilmedi.': ['That is one time in the past.', 'هذه مرة واحدة في الماضي.'] } }]] },
  { h: ['Recipes and instructions', 'الوصفات والتعليمات'],
    p: [['Turkish recipes use the same form: Soğan doğranır, yağ eklenir, on dakika pişirilir. etmek becomes edilmek: tamir edilir, kabul edildi. demek: denir; yemek: yenir.', 'تستخدم الوصفات التركية الصيغة نفسها: ‏Soğan doğranır, yağ eklenir, on dakika pişirilir.‎ و etmek تصبح edilmek: ‏tamir edilir, kabul edildi.‎ ‏demek: denir؛ ‏yemek: yenir.']],
    check: [['mc', 'Çaya önce su, sonra çay ___.', ['konur', 'koyar', 'konuldu'], 0, 'A step in a recipe: aorist passive.', 'خطوة في وصفة: مجهول مع المضارع العام.', { skill: 'sign', no: { 'koyar': ['Who? The person is missing.', 'مَن؟ الشخص مفقود.'], 'konuldu': ['That tells of one time only.', 'هذه تحكي عن مرة واحدة.'] } }]] },
  { h: ['Same form, two meanings', 'صيغة واحدة ومعنيان'],
    p: [['Çocuk yıkandı: he washed himself. Halı yıkandı: it was washed. A carpet cannot wash itself, so the sentence decides.', '‏Çocuk yıkandı: استحم الطفل. ‏Halı yıkandı: غُسلت السجادة. السجادة لا تغسل نفسها، فالجملة هي التي تحسم.']],
    check: [['mc', 'Which one is passive?', ['Bulaşıklar yıkandı.', 'Ali yıkandı.', 'Kedi saklandı.'], 0, 'Dishes don’t wash themselves.', 'الصحون لا تغسل نفسها.', { pr: 'أيها مبني للمجهول؟', skill: 'subject', no: { 'Ali yıkandı.': ['Ali washed himself.', 'استحم علي.'], 'Kedi saklandı.': ['The cat hid itself.', 'اختبأت القطة.'] } }]] }
],
graded: [
  { h: ['1. It was done', '1. تم الأمر'], ex: [['Kapı açıldı.', 'The door was opened.', 'فُتح الباب.'], ['Bu telefon Kore’de üretildi.', 'This phone was produced in Korea.', 'صُنع هذا الهاتف في كوريا.'], ['Yeni metro gelecek yıl açılacak.', 'The new metro will be opened next year.', 'سيُفتح المترو الجديد العام القادم.']] },
  { h: ['2. Not', '2. النفي'], ex: [['Şifreniz kabul edilmedi.', 'Your password was not accepted.', 'لم تُقبل كلمة مرورك.'], ['Burada yüzülmez!', 'No swimming here!', 'السباحة ممنوعة هنا!']] },
  { h: ['3. Questions', '3. أسئلة'], ex: [['Bu kelime nasıl yazılır?', 'How is this word written?', 'كيف تُكتب هذه الكلمة؟'], ['Fişler nerede saklanıyor?', 'Where are the receipts kept?', 'أين تُحفظ الإيصالات؟']] },
  { h: ['4. A short conversation', '4. محادثة قصيرة'], talk: true, ex: [['— Bilgisayarım tamir edildi mi?', 'Has my computer been repaired?', 'هل أُصلح حاسوبي؟'], ['— Edildi, ama fotoğraflarınız silindi.', 'It has, but your photos were deleted.', 'نعم، لكن صورك حُذفت.'], ['— Hepsi mi?', 'All of them?', 'كلها؟'], ['— Merak etmeyin, buluta kaydedilmiş.', 'Don’t worry, they’ve been saved to the cloud.', 'لا تقلق، فقد حُفظت في السحابة.']] },
  { h: ['5. Longer sentences', '5. جمل أطول'], ex: [['Ekran değiştirildi, fakat ses hâlâ duyulmuyor.', 'The screen was replaced, but the sound still can’t be heard.', 'استُبدلت الشاشة لكن الصوت ما زال غير مسموع.'], ['Bu eski fabrikada bir zamanlar radyo üretiliyordu, şimdi konserler veriliyor.', 'Radios were once made in this old factory; now concerts are given in it.', 'كانت تُصنع في هذا المصنع القديم أجهزة الراديو، والآن تُقام فيه الحفلات.']] }
],
later: ['Bu ev kim tarafından yapıldı? (Who was this house built by?) The word for the doer, tarafından, comes in the next lesson.', '‏Bu ev kim tarafından yapıldı?‎ (من بنى هذا البيت؟) كلمة ذكر الفاعل tarafından تأتي في الدرس القادم.', [['yap', 's', 'build', 'يبني'], ['ıl', 'n', 'be …-ed', 'المجهول'], ['dı', 't', 'past', 'ماضٍ']]],
coreNote: ['The words for everyday trouble with devices come first.', 'كلمات المشكلات اليومية مع الأجهزة أولًا.'],
core: [
  { h: ['Devices', 'الأجهزة'], w: [['cihaz', [['cihazı', 'the device (object)', 'الجهاز (مفعول)']], [['cihazı kapatmak', 'to switch off the device', 'إطفاء الجهاز']]], ['yazıcı', [['yazıcıdan', 'from the printer', 'من الطابعة']], [['yazıcı çalışmıyor', 'the printer doesn’t work', 'الطابعة لا تعمل']]], ['çıktı', [['çıktısı', 'its printout', 'نسخته المطبوعة']], [['çıktı almak', 'to print out', 'يطبع نسخة']]], ['dokunmatik', [['dokunmatik ekran', 'touch screen', 'شاشة لمس']], [['dokunmatik bir ekran', 'a touch screen', 'شاشة تعمل باللمس']]]] },
  { h: ['Accounts', 'الحسابات'], w: [['şifre', [['şifrem', 'my password', 'كلمة مروري']], [['şifreyi değiştirmek', 'to change the password', 'تغيير كلمة المرور']]], ['kullanıcı', [['kullanıcı adı', 'user name', 'اسم المستخدم']], [['yeni bir kullanıcı', 'a new user', 'مستخدم جديد']]], ['tıklamak', [['tıklayın', 'click', 'انقر']], [['bağlantıya tıklamak', 'to click the link', 'النقر على الرابط']]], ['güncellemek', [['güncellendi', 'it was updated', 'حُدّث']], [['telefonu güncellemek', 'to update the phone', 'تحديث الهاتف']]]] },
  { h: ['People and technology', 'الناس والتكنولوجيا'], w: [['yapay zekâ', [['yapay zekâyla', 'with artificial intelligence', 'بالذكاء الاصطناعي']], [['yapay zekâyı kullanmak', 'to use artificial intelligence', 'استخدام الذكاء الاصطناعي']]], ['bağımlı olmak', [['bağımlıyım', 'I’m addicted', 'أنا مدمن']], [['telefona bağımlı olmak', 'to be addicted to the phone', 'إدمان الهاتف']]], ['ayak uydurmak', [['ayak uyduruyor', 'he keeps up', 'يواكب']], [['çağa ayak uydurmak', 'to keep up with the times', 'مواكبة العصر']]]] }
],
extra: [['üretmek', 'to produce', 'ينتج'], ['tamir etmek', 'to repair', 'يصلح'], ['bozulmak', 'to break down', 'يتعطل'], ['kaydetmek', 'to save, record', 'يحفظ'], ['silmek', 'to delete, wipe', 'يحذف'], ['eklemek', 'to add', 'يضيف'], ['açıklamak', 'to explain, announce', 'يوضح، يعلن'], ['girilmez', 'no entry', 'ممنوع الدخول']],
guided: [
  ['match', [['açmak', 'açılmak'], ['almak', 'alınmak'], ['okumak', 'okunmak'], ['kırmak', 'kırılmak'], ['bilmek', 'bilinmek']], 'Match active and passive.', 'صل المعلوم بالمجهول.'],
  ['suf', 'Yemek hazır, sofra kur___du.', 'ul', ['ul', 'ıl', 'un', 'ün'], 'kur: u; r is not l.', 'kur: حركة u؛ و r ليست l.', { stem: 'kur', skill: 'form', hint: ['Which letter ends the verb?', 'بأي حرف ينتهي الفعل؟'], see: ['Kapı açıldı.', 'The door was opened.', 'فُتح الباب.'], no: { 'un': ['-un comes only after l.', '‎-un تأتي بعد l فقط.'], 'ün': ['-ün comes only after l.', '‎-ün تأتي بعد l فقط.'] } }],
  ['fill', 'Bu dizi elli ülkede izle___yor.', 'ni', 'passive + tense', 'izle-n-iyor.', 'izle-n-iyor.', { skill: 'form', hint: ['After a vowel the ending is short.', 'بعد الحركة تكون اللاحقة قصيرة.'] }],
  ['mc', 'Geçen hafta bütün ___ değiştirildi.', ['şifreler', 'şifreleri', 'şifrelere'], 0, 'The subject has no ending.', 'لا لاحقة على نائب الفاعل.', { skill: 'subject', hint: ['Is it still an object?', 'هل ما زالت مفعولًا به؟'], no: { 'şifreleri': ['That goes with değiştirdik.', 'هذه مع değiştirdik.'], 'şifrelere': ['That is a direction.', 'هذه اتجاه.'] } }],
  ['order', 'Sonuçlar yarın sabah açıklanacak.', 'The results will be announced tomorrow morning.', 'ستُعلن النتائج صباح الغد.', { hint: ['What, when, verb.', 'ماذا، متى، ثم الفعل.'] }],
  ['mc', 'In the library: …', ['Burada yüksek sesle konuşulmaz.', 'Burada yüksek sesle konuşmaz.', 'Burada yüksek sesle konuşulmadı.'], 0, 'A rule for everybody.', 'قاعدة للجميع.', { pr: 'في المكتبة: …', skill: 'sign', hint: ['Nobody in particular does it.', 'لا يفعلها شخص معين.'], no: { 'Burada yüksek sesle konuşmaz.': ['That is about one person.', 'هذه عن شخص واحد.'], 'Burada yüksek sesle konuşulmadı.': ['That is about the past.', 'هذه عن الماضي.'] } }],
  ['fill', 'Bu kelime Türkçede nasıl söyle___?', 'nir', 'passive aorist', 'söyle-n-ir.', 'söyle-n-ir.', { skill: 'form', hint: ['One letter for the passive, then the aorist.', 'حرف واحد للمجهول ثم المضارع العام.'] }],
  ['mc', 'Fotoğraflarım yanlışlıkla ___.', ['silindi', 'sildi', 'sililti'], 0, 'After l: -in.', 'بعد l: ‎-in.', { skill: 'form', hint: ['sil- ends in l.', 'تنتهي sil- بـ l.'], no: { 'sildi': ['The photos deleted something?', 'الصور حذفت شيئًا؟'], 'sililti': ['After l never -il.', 'بعد l لا تأتي ‎-il.'] } }]
],
practice: [
  ['do', 'Leave the people out', 'احذف الفاعل', 'Köprüyü yaptılar.', 'Köprü yapıldı.', 'yap-ıl-dı.', 'yap-ıl-dı.', { skill: 'subject' }],
  ['do', 'Leave the people out', 'احذف الفاعل', 'Çocuğu parkta buldular.', 'Çocuk parkta bulundu.', 'bul-un-du; no -(y)u.', 'bul-un-du؛ بلا ‎-(y)u.', { skill: 'subject' }],
  ['do', 'Leave the people out', 'احذف الفاعل', 'Bu evde Arapça konuşuyorlar.', 'Bu evde Arapça konuşuluyor.', 'konuş-ul-uyor.', 'konuş-ul-uyor.', { skill: 'form' }],
  ['do', 'Make a recipe step', 'اجعلها خطوة في وصفة', 'Patatesleri yıka.', 'Patatesler yıkanır.', 'yıka-n-ır.', 'yıka-n-ır.', { skill: 'sign' }],
  ['fill', 'Bu şarkı 1980’de yaz___dı.', 'ıl', 'passive', 'yaz-ıl-dı.', 'yaz-ıl-dı.', { stem: 'yaz', skill: 'form' }],
  ['fill', 'Otelde yeni eleman ara___ıyor.', 'n', 'passive', 'ara-n-ıyor.', 'ara-n-ıyor.', { skill: 'form' }],
  ['tr', 'My password was not accepted.', 'لم تُقبل كلمة مروري.', 'Şifrem kabul edilmedi.|Benim şifrem kabul edilmedi.', { skill: 'form' }],
  ['tr', 'How is this word written?', 'كيف تُكتب هذه الكلمة؟', 'Bu kelime nasıl yazılır?|Bu kelime nasıl yazılıyor?', { skill: 'sign' }],
  ['fix', 'Pencereyi kapatıldı.', 'Pencere kapatıldı.', 'pencere is the subject now.', '‏pencere صارت نائب الفاعل.', { skill: 'subject' }],
  ['fix', 'Bilet alıldı.', 'Bilet alındı.', 'After l: -ın.', 'بعد l: ‎-ın.', { skill: 'form' }],
  ['build', 'telefon- (ben) / dün gece / otobüs / çal- (geçmiş, edilgen)', 'Telefonum dün gece otobüste çalındı.|Dün gece telefonum otobüste çalındı.|Dün gece otobüste telefonum çalındı.', 'Tell the police what happened.', 'أخبر الشرطة بما حدث.', { skill: 'form' }]
],
dictation: [['Şifreniz kabul edilmedi.', 'Your password was not accepted.', 'لم تُقبل كلمة مرورك.'], ['Burada sigara içilmez.', 'No smoking here.', 'التدخين ممنوع هنا.'], ['Yeni metro yarın açılacak.', 'The new metro will be opened tomorrow.', 'سيُفتح المترو الجديد غدًا.']],
readMore: [
  ['mc', 'What does the old message show about the drawer?', [['Things keep people too', 'الأشياء تحفظ الناس أيضًا'], ['Old phones are better', 'الهواتف القديمة أفضل'], ['Bread was cheaper', 'كان الخبز أرخص']], 0, 'Two words from his mother are still there.', 'كلمات قليلة من أمه ما زالت هناك.', { plain: true, pr: 'ماذا تُظهر الرسالة القديمة عن الدرج؟', ask: ['Read between the lines', 'ما بين السطور'] }],
  ['mc', '“Bugün her şey buluta yükleniyor.” What is bulut here?', [['storage on the internet', 'تخزين على الإنترنت'], ['a rain cloud', 'سحابة ممطرة'], ['a shop', 'متجر']], 0, 'yüklemek: to upload.', '‏yüklemek: يرفع.', { plain: true, pr: '\u200e“Bugün her şey buluta yükleniyor.”\u200e ما معنى bulut هنا؟', ask: ['A word in its context', 'كلمة في سياقها'] }]
],
summary: { task: ['Close the text. Name four things from the drawer and say something about each, with three passive verbs.', 'أغلق النص. اذكر أربعة أشياء من الدرج وقل شيئًا عن كل منها، مع ثلاثة أفعال مبنية للمجهول.'], model: 'Çekmecede bir kaset var; eskiden şarkılar buna kaydediliyordu. Bir disket bulundu, ama disket okuyucu artık satılmıyor. En altta eski bir cep telefonu vardı, hâlâ çalışıyor. Oğlu kendi tabletini de çekmeceye koydu. O da 2050’de açılacak.' },
mission: { title: ['How it is done', 'كيف يُصنع'], task: ['Explain a dish, a game or a repair from your country step by step. Your listener must be able to do it. Aloud first, then in writing.', 'اشرح طبقًا أو لعبة أو إصلاحًا من بلدك خطوة بخطوة حتى يستطيع السامع فعله. بصوت عالٍ أولًا ثم كتابةً.'],
  steps: [['What it is', 'ما هو'], ['What is needed', 'ما الذي يلزم'], ['Five steps with the passive: önce, sonra, en son', 'خمس خطوات بالمجهول: ‏önce, sonra, en son'], ['One thing that is never done: -mAz', 'شيء لا يُفعل أبدًا: ‎-mAz'], ['How it is served or used', 'كيف يُقدَّم أو يُستخدم']],
  model: 'Humus nohutla yapılır. Nohutlar sert olur, bu yüzden akşamdan suya konur. Ertesi gün yumuşayana kadar pişirilir. Sonra nohutlar ezilir; tahin, limon, sarımsak ve tuz eklenir. Hepsi iyice karıştırılır. Humusa asla şeker konmaz! En son bir tabağa alınır, üstüne zeytinyağı dökülür. Sıcak ekmekle yenir ve mutlaka paylaşılır.' },
aloud: ['Şifreniz kabul edilmedi.', 'Bu kelime nasıl yazılır?', 'Burada sigara içilmez.', 'Bilgisayarım tamir edildi mi?'],
auto: { min: 60, need: [['any', 5, 'ılır|ilir|ulur|ülür|ınır|inir|unur|ünür|anır|enir|onur|onmaz|enmez|anmaz|ıldı|ildi|uldu|üldü|ndı|ndi|ılmaz|ilmez|edilir', 'the passive five times', 'المجهول خمس مرات']] },
slips: [
  { who: 'ar', bad: 'Kapıyı açıldı.', good: 'Kapı açıldı.', why: ['Like the nāʾib al-fāʿil: it is a subject, no -(y)I.', 'مثل نائب الفاعل: مرفوع، فلا ‎-(y)I.'] },
  { who: 'en', bad: 'Kapı açık oldu.', good: 'Kapı açıldı.', why: ['“Was opened” is one word in Turkish.', '«فُتح» كلمة واحدة في التركية.'] },
  { who: 'all', bad: 'bililir, alılır', good: 'bilinir, alınır', why: ['After l: -In.', 'بعد l: ‎-In.'] },
  { who: 'all', bad: 'okuyuldu', good: 'okundu', why: ['After a vowel only -n.', 'بعد الحركة ‎-n فقط.'] }
],
test: [
  ['suf', 'Bu köprü iki yılda yap___dı.', 'ıl', ['ıl', 'il', 'ın', 'ul'], 'yap: a → ı; p is not l.', 'yap: حركة a ← ‏ı؛ و p ليست l.', { stem: 'yap', skill: 'form', no: { 'ın': ['-ın comes only after l.', '‎-ın تأتي بعد l فقط.'] } }],
  ['mc', 'Toplantıda önemli kararlar ___.', ['alındı', 'alıldı', 'aldı'], 0, 'After l: -ın.', 'بعد l: ‎-ın.', { skill: 'form' }],
  ['mc', '___ dün gönderildi.', ['Davetiyeler', 'Davetiyeleri', 'Davetiyelere'], 0, 'The subject has no ending.', 'لا لاحقة على نائب الفاعل.', { skill: 'subject' }],
  ['mc', 'At the pool: no running!', ['Koşulmaz!', 'Koşmaz!', 'Koşulmuyor!'], 0, 'The rule of a sign.', 'قاعدة لافتة.', { pr: 'عند المسبح: ممنوع الركض!', skill: 'sign' }],
  ['fill', 'Türkiye’de çok çay iç___ir.', 'il', 'passive', 'iç-il-ir.', 'iç-il-ir.', { stem: 'iç', skill: 'form' }],
  ['do', 'Leave the people out', 'احذف الفاعل', 'Arabayı tamir ettiler.', 'Araba tamir edildi.', 'et- → edil-.', 'et- ← ‏edil-.', { skill: 'subject' }],
  ['do', 'Make a recipe step', 'اجعلها خطوة في وصفة', 'Tuz ekle.', 'Tuz eklenir.', 'ekle-n-ir.', 'ekle-n-ir.', { skill: 'sign' }],
  ['tr', 'My bag was found.', 'وُجدت حقيبتي.', 'Çantam bulundu.|Benim çantam bulundu.', { skill: 'form' }],
  ['tr', 'When will the shop be opened?', 'متى سيُفتح المحل؟', 'Dükkân ne zaman açılacak?|Mağaza ne zaman açılacak?|Dükkan ne zaman açılacak?', { skill: 'form' }],
  ['fix', 'Bu kitabı çok okunuyor.', 'Bu kitap çok okunuyor.', 'kitap is the subject.', '‏kitap نائب الفاعل.', { skill: 'subject' }]
],
recall: [['My password was not accepted.', 'لم تُقبل كلمة مروري.', 'Şifrem kabul edilmedi.'], ['How is this word written?', 'كيف تُكتب هذه الكلمة؟', 'Bu kelime nasıl yazılır?'], ['No smoking here.', 'التدخين ممنوع هنا.', 'Burada sigara içilmez.'], ['The key was found.', 'وُجد المفتاح.', 'Anahtar bulundu.'], ['It will be repaired tomorrow.', 'سيُصلح غدًا.', 'Yarın tamir edilecek.'], ['to print out', 'يطبع نسخة', 'çıktı almak'], ['to keep up with the times', 'مواكبة العصر', 'çağa ayak uydurmak']],
skills: { form: ['the ending', 'اللاحقة'], subject: ['object → subject', 'المفعول به ← نائب الفاعل'], sign: ['signs and recipes', 'اللافتات والوصفات'] }
});
