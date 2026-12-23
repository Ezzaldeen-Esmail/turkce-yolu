/* Small helpers: escaping, bilingual text, Turkish-aware comparison, dates, shuffling. */
(function () {
  const TY = window.TY;
  TY.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* Keeps “-DAn” in one piece at the end of a line. */
  const keep = s => TY.esc(s).replace(/(^|[\s(\u200e“])-(?=[\p{L}(])/gu, '$1-\u2060');
  const lang = () => TY.store.data.set.meaning;

  /* One interface string, in English or in Arabic. */
  TY.u = (en, ar) => (lang() === 'ar' ? ar : en);
  /* Meaning shown in both languages (CSS hides the one switched off). */
  TY.m = (en, ar) => `<span class="en" lang="en" dir="ltr">${keep(en)}</span><span class="ar" lang="ar" dir="rtl">${keep(ar)}</span>`;
  /* The same, as two blocks. */
  TY.p = (en, ar) => `<p class="en" lang="en" dir="ltr">${keep(en)}</p><p class="ar" lang="ar" dir="rtl">${keep(ar)}</p>`;
  TY.t = s => `<span lang="tr" dir="ltr" translate="no">${keep(s)}</span>`;

  TY.lower = s => s.toLocaleLowerCase('tr-TR');
  TY.clean = s => s.replace(/[’‘'`´]/g, '').replace(/[.,!?;:"“”()…–]/g, ' ').replace(/\s+/g, ' ').trim();
  TY.norm = s => TY.lower(TY.clean(s));
  /* Drops only the Turkish marks, to detect “right word, wrong letters”. */
  TY.fold = s => TY.norm(s).replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/â/g, 'a').replace(/î/g, 'i').replace(/û/g, 'u');

  TY.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  TY.sample = (a, n) => TY.shuffle(a).slice(0, n);
  TY.day = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  TY.addDays = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return TY.day(d); };
  TY.pct = (a, b) => (b ? Math.round(100 * a / b) : 0);
  TY.ago = ts => {
    const days = Math.round((new Date(TY.day() + 'T12:00') - new Date(TY.day(new Date(ts)) + 'T12:00')) / 864e5);
    return days <= 0 ? TY.u('Today', 'اليوم') : days === 1 ? TY.u('Yesterday', 'أمس') : TY.u(days + ' days ago', 'قبل ' + days + ' أيام');
  };

  /* Turkish syllables: each vowel takes the one consonant before it. */
  TY.syllables = word => word.split(' ').map(w => {
    const V = /[aeıioöuüâîûAEIİOÖUÜ]/; const cut = []; let seen = false;
    for (let i = 0; i < w.length; i++) {
      if (!V.test(w[i])) continue;
      if (seen) cut.push(i > 0 && !V.test(w[i - 1]) ? i - 1 : i);
      seen = true;
    }
    let out = '', last = 0; cut.forEach(c => { out += w.slice(last, c) + '·'; last = c; });
    return out + w.slice(last);
  }).join(' ');
  const SOUND = { 'c': ['c = j in “jam”', 'c = ج'], 'ç': ['ç = ch in “chair”', 'ç = تش'], 'ğ': ['ğ is silent and lengthens the vowel', 'ğ لا تُنطق وتطيل الحركة'], 'ı': ['ı = the e in “open”', 'ı = كسرة مفخمة'], 'j': ['j = s in “measure”', 'j = ج معطشة'], 'ö': ['ö = like “bird” with round lips', 'ö = بين o و e'], 'ş': ['ş = sh', 'ş = ش'], 'ü': ['ü = “ee” with round lips', 'ü = بين u و i'] };
  TY.sounds = word => Object.keys(SOUND).filter(k => TY.lower(word).includes(k)).map(k => SOUND[k]);
})();
