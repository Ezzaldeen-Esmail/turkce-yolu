/* Real life · At the bank. Original dialogue. Language practice only: no financial advice. */
TY.scenario('bank', {
level: 'A2', min: 20,
can: [['Take a number and say what you need', 'أخذ رقم وقول ما تحتاجه'], ['Open an account and understand the fees', 'فتح حساب وفهم الرسوم'], ['Say no to things you do not want', 'رفض ما لا تريده']],
listen: ['First time: what does Lina want? Second time: what does she refuse?', 'المرة الأولى: ماذا تريد لينا؟ المرة الثانية: ماذا ترفض؟'],
scene: ['Lina has her first job in Türkiye. Her boss needs a bank account number, an IBAN.', 'حصلت لينا على أول عمل في تركيا، ويحتاج مديرها إلى رقم حسابها (IBAN).'],
lines: [
  ['Görevli', '147 numara! Buyurun, hoş geldiniz.', 'Number 147! Yes, welcome.', 'رقم 147! تفضلي، أهلًا بك.'],
  ['Lina', 'İyi günler. Hesap açmak istiyorum.', 'Good day. I’d like to open an account.', 'نهارك سعيد. أريد فتح حساب.'],
  ['Görevli', 'Tabii. Kimliğiniz ve adres belgeniz yanınızda mı?', 'Of course. Do you have your ID and proof of address with you?', 'طبعًا. هل معك الهوية ووثيقة العنوان؟'],
  ['Lina', 'Evet, ikisi de burada. Hesap ücretli mi?', 'Yes, both are here. Is there a fee for the account?', 'نعم، كلتاهما هنا. هل للحساب رسوم؟'],
  ['Görevli', 'Hayır, vadesiz hesap ücretsiz. Kredi kartı da ister misiniz?', 'No, a current account is free. Would you like a credit card too?', 'لا، الحساب الجاري مجاني. هل ترغبين في بطاقة ائتمان أيضًا؟'],
  ['Lina', 'Teşekkürler, şimdi gerek yok. Sadece banka kartı alayım.', 'Thanks, there’s no need now. I’ll just have a debit card.', 'شكرًا، لا حاجة الآن. سآخذ بطاقة مصرفية فقط.'],
  ['Görevli', 'Peki. Kartınız bir hafta sonra adresinize gelecek. Şifrenizi kimseyle paylaşmayın.', 'All right. Your card will come to your address in a week. Don’t share your PIN with anyone.', 'حسنًا. ستصل بطاقتك إلى عنوانك بعد أسبوع. لا تشاركي رقمك السري مع أحد.'],
  ['Lina', 'Tamam. IBAN numaramı nereden göreceğim?', 'OK. Where will I see my IBAN?', 'حسنًا. أين سأرى رقم IBAN الخاص بي؟'],
  ['Görevli', 'Mobil uygulamada. Burayı imzalayın, lütfen.', 'In the mobile app. Please sign here.', 'في تطبيق الهاتف. وقّعي هنا من فضلك.'],
  ['Lina', 'Bir dakika, önce okuyayım.', 'One moment, let me read it first.', 'لحظة، دعني أقرأه أولًا.']
],
words: [['hesap', 'account; bill', 'حساب؛ فاتورة'], ['banka kartı', 'debit card', 'بطاقة مصرفية'], ['kredi kartı', 'credit card', 'بطاقة ائتمان'], ['şifre', 'PIN, password', 'رقم سري / كلمة مرور'], ['havale', 'bank transfer', 'حوالة'], ['para çekmek', 'to withdraw money', 'سحب المال'], ['para yatırmak', 'to pay money in', 'إيداع المال'], ['imzalamak', 'to sign', 'يوقّع']],
phrases: [
  ['Hesap açmak istiyorum.', 'I’d like to open an account.', 'أريد فتح حساب.', 'Bankanızda bir hesap açmak istiyorum.'],
  ['Ücreti var mı?', 'Is there a fee?', 'هل عليه رسوم؟', 'Bu işlemin ücreti var mı?'],
  ['Şimdi gerek yok.', 'There’s no need now.', 'لا حاجة الآن.', 'Teşekkürler, sigortaya şimdi gerek yok.'],
  ['Önce okuyayım.', 'Let me read it first.', 'دعني أقرأه أولًا.', 'İmzalamak istiyorum ama önce okuyayım.']
],
grammar: [['a2-istek', ['Sadece banka kartı alayım; önce okuyayım: you decide, politely.', '‏Sadece banka kartı alayım; önce okuyayım: تقرر بأدب.']], ['a2-li-siz', ['ücretli, with a fee; ücretsiz, free.', '‏ücretli برسوم؛ ‏ücretsiz مجاني.']]],
notes: [['Rules and fees differ from bank to bank and change. This is a language exercise: ask your own bank.', 'تختلف القواعد والرسوم من بنك إلى آخر وتتغير. هذا تمرين لغوي: اسأل بنكك.'], ['Nobody from a real bank asks for your PIN or a code on the phone. If somebody does, say: Kapatıyorum, bankayı ben arayacağım.', 'لا يطلب موظف بنك حقيقي رقمك السري أو رمزًا عبر الهاتف. إن طلب أحد ذلك فقل: ‏Kapatıyorum, bankayı ben arayacağım.']],
q: [
  ['a1-istemek', ['mc', 'Lina bankaya neden geldi?', ['Hesap açmak istiyor.', 'Para çekmek istiyor.', 'Kartını kaybetti.'], 0, '“Hesap açmak istiyorum.”', '«Hesap açmak istiyorum.»']],
  ['a2-li-siz', ['mc', 'Vadesiz hesap ___.', ['ücretsiz', 'ücretli', 'çok pahalı'], 0, '“Vadesiz hesap ücretsiz.”', '«Vadesiz hesap ücretsiz.»']],
  ['a2-istek', ['mc', 'Lina ne istemiyor?', ['Kredi kartı', 'Banka kartı', 'IBAN'], 0, '“Şimdi gerek yok.”', '«Şimdi gerek yok.»']],
  ['a2-acak', ['tf', 'Kart bugün hazır.', false, '“Bir hafta sonra adresinize gelecek.”', '«Bir hafta sonra adresinize gelecek.»']],
  ['a2-istek', ['tr', 'Let me read it first.', 'دعني أقرأه أولًا.', 'Önce okuyayım.|Önce bir okuyayım.|Önce onu okuyayım.']]
],
aloud: ['Hesap açmak istiyorum.', 'Ücreti var mı?', 'Teşekkürler, şimdi gerek yok.', 'Bir dakika, önce okuyayım.'],
role: { goal: ['The machine has kept your card. Explain the problem, block the card, and find out when a new one comes.', 'ابتلع الصراف الآلي بطاقتك. اشرح المشكلة وأوقف البطاقة واعرف متى تأتي الجديدة.'], start: 'a', steps: {
  a: { say: ['Görevli', 'Buyurun, nasıl yardımcı olayım?', 'Yes, how can I help?', 'تفضل، كيف أساعدك؟'], opts: [['İyi günler. Kartım makinede kaldı.', 'b', true, 'One short sentence with the whole problem.', 'جملة قصيرة فيها المشكلة كلها.'], ['Makine kartımı yedi!', 'b', true, 'People really say this, and she will smile.', 'يقولها الناس فعلًا وستبتسم.'], ['Kartım makine.', 'a', false, 'That says “my card is a machine”.', 'هذه تعني «بطاقتي آلة».']] },
  b: { say: ['Görevli', 'Geçmiş olsun. Ne zaman oldu?', 'I’m sorry. When did it happen?', 'لا بأس عليك. متى حدث ذلك؟'], opts: [['Beş dakika önce, kapıdaki makinede.', 'c', true, 'When and where.', 'متى وأين.'], ['Beş dakika sonra.', 'b', false, 'sonra is later. “Ago”: önce.', '‏sonra تعني بعد. «قبل»: ‏önce.']] },
  c: { say: ['Görevli', 'Tamam, kartınızı şimdi kapatıyorum. Yeni kart çıkaralım mı?', 'All right, I’m blocking your card now. Shall we issue a new one?', 'حسنًا، سأوقف بطاقتك الآن. هل نصدر بطاقة جديدة؟'], opts: [['Evet, lütfen. Ücreti var mı?', 'd', true, 'You agree, and ask about the fee first.', 'توافق وتسأل عن الرسوم أولًا.'], ['Evet, çıkaralım.', 'd', false, 'Correct. But ask about the fee before you say yes.', 'صحيحة، لكن اسأل عن الرسوم قبل الموافقة.']] },
  d: { say: ['Görevli', 'Hayır, ücretsiz. Yeni kartınız beş gün sonra adresinize gelecek.', 'No, it’s free. Your new card will come to your address in five days.', 'لا، مجانية. ستصل بطاقتك الجديدة إلى عنوانك بعد خمسة أيام.'], opts: [['Beş gün sonra. Bugün kartsız para çekeyim, nasıl yapacağım?', 'e', true, 'A smart question: what do I do today?', 'سؤال ذكي: ماذا أفعل اليوم؟'], ['Tamam, teşekkürler.', 'e', false, 'Fine. But how will you pay for five days? Ask.', 'جيد، لكن كيف ستدفع خمسة أيام؟ اسأل.']] },
  e: { say: ['Görevli', 'Kimliğinizle burada, gişeden para çekin.', 'Withdraw money here at the counter with your ID.', 'اسحب المال هنا من الشباك بهويتك.'], opts: [['Çok teşekkür ederim, kolay gelsin.', 'z', true, 'The usual way to end.', 'الختام المعتاد.']] },
  z: { say: ['Görevli', 'Rica ederim, iyi günler!', 'You’re welcome, good day!', 'عفوًا، نهارك سعيد!'], end: true } },
  recap: [['Where is the card?', 'أين البطاقة؟', 'Makinede kaldı.'], ['Is the new one free?', 'هل الجديدة مجانية؟', 'Evet, ücretsiz.'], ['When will it come?', 'متى ستصل؟', 'Beş gün sonra.']] },
again: [['Without choices: send money to a friend. Say the amount and ask how long it takes.', 'دون خيارات: أرسل مالًا إلى صديق. اذكر المبلغ واسأل كم يستغرق.'], ['Say in one breath the sentence that ends a suspicious call.', 'قل بنفس واحد الجملة التي تنهي مكالمة مشبوهة.']]
});
