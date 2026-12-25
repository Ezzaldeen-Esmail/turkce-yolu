/* Shared interface pieces: icons, tiles, dialogs, toasts, word pop-up, buttons. */
(function () {
  const TY = window.TY, u = TY.u;
  const I = {
    home: '<path d="M4 11.5 12 5l8 6.5V20h-5.5v-5h-5v5H4z"/>',
    path: '<path d="M6 20c0-4 12-4 12-8S6 8 6 4"/><circle cx="6" cy="4" r="1.6"/><circle cx="6" cy="20" r="1.6"/>',
    cards: '<rect x="4" y="7" width="12" height="13" rx="2"/><path d="M8 4h10a2 2 0 0 1 2 2v10"/>',
    grammar: '<path d="M5 19 10.5 5h1L17 19M7 14.5h8M19 5v6"/>',
    book: '<path d="M12 6.5C10 5 7 4.6 4 5v13c3-.4 6 0 8 1.5 2-1.5 5-1.9 8-1.5V5c-3-.4-6 0-8 1.5zM12 6.5v13"/>',
    ear: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13.5" width="4.5" height="6.5" rx="1.5"/><rect x="16.5" y="13.5" width="4.5" height="6.5" rx="1.5"/>',
    talk: '<path d="M4 5h12v9H9l-4 3.5V14H4z"/><path d="M19 9h1v8h-1v3l-3.5-3H11"/>',
    pen: '<path d="M4 20l1-4L16.5 4.5l3 3L8 19z M14 7l3 3"/>',
    practice: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8"/>',
    exam: '<path d="M6 3h9l4 4v14H6zM9 12l2 2 4-4M9 18h6"/>',
    options: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    life: '<path d="M4 20V9l6-4v15M10 20V11h10v9M14 14.5h2M14 17.5h2M3 20h18"/>',
    say: '<path d="M4 10v4h3.5L12 18V6L7.5 10zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>',
    star: '<path d="M12 4l2.4 5 5.6.7-4.1 3.8 1.1 5.5-5-2.7L7 19l1.1-5.5L4 9.7 9.6 9z"/>',
    mark: '<path d="M7 4h10v16l-5-4-5 4z"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M15.5 15.5 20 20"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', close: '<path d="M6 6l12 12M18 6 6 18"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>',
    moon: '<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5 7.5 7.5 0 1 0 19 14.5z"/>',
    check: '<path d="M5 12.5 10 17.5 19 7"/>', play: '<path d="M8 5l11 7-11 7z"/>', pause: '<path d="M8 5v14M16 5v14"/>',
    again: '<path d="M5 12a7 7 0 1 0 2.5-5.3M7 3v4h4"/>', flame: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .5 1.5 1.5 2 2 2 .5-3-.5-5 1-8z"/>',
    play2: '<rect x="3" y="8" width="18" height="10" rx="5"/><path d="M8 11v4M6 13h4"/><circle cx="15.5" cy="12" r=".9"/><circle cx="17.5" cy="14.5" r=".9"/>',
    share: '<circle cx="6" cy="12" r="2.4"/><circle cx="17" cy="6" r="2.4"/><circle cx="17" cy="18" r="2.4"/><path d="M8.2 10.9 14.8 7.2M8.2 13.1l6.6 3.7"/>',
    medal: '<circle cx="12" cy="14.5" r="5.5"/><path d="M9 9.5 6 3h4l2 4 2-4h4l-3 6.5"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4"/>'
  };
  TY.icon = (n, cls) => `<svg class="ic ${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

  /* The lesson tiles. Two four-way motifs in the manner of glazed wall tiles; they join up when placed side by side. */
  const rot = s => [0, 90, 180, 270].map(a => `<g transform="rotate(${a} 32 32)">${s}</g>`).join('');
  const MOTIF = [
    rot('<path class="c1" d="M32 30C24 24 25 13 32 6c7 7 8 18 0 24z"/><path class="c0" d="M32 25c-3-4-3-9 0-13 3 4 3 9 0 13z"/><path class="c2" d="M36 28c3-7 9-10 15-11 0 6-4 12-11 15z"/><path class="c1" d="M0 0h13A13 13 0 0 1 0 13z"/><path class="c3" d="M0 0h6a6 6 0 0 1-6 6z"/>') + '<circle class="c3" cx="32" cy="32" r="5"/><circle class="c0" cx="32" cy="32" r="2"/>',
    rot('<path class="c2" d="M32 32C27 27 25 22 26 17l6 5 6-5c1 5-1 10-6 15z"/><path class="c3" d="M32 21c-5-3-7-8-6-14l3.5 3L32 4l2.5 6L38 7c1 6-1 11-6 14z"/><path class="c1" d="M40 24c2-6 7-9 12-9-1 6-4 10-9 12z"/><path class="c2" d="M0 0h13A13 13 0 0 1 0 13z"/><path class="c0" d="M0 0h6a6 6 0 0 1-6 6z"/>') + '<circle class="c1" cx="32" cy="32" r="4.5"/>'
  ];
  TY.tile = n => `<svg class="glaze" viewBox="0 0 64 64" aria-hidden="true"><rect class="c0" width="64" height="64"/>${MOTIF[n % 2]}</svg>`;
  TY.wall = function (lv) {
    const units = Math.max(...lv.lessons.map(l => TY.unitOf(l.id))), next = TY.store.nextLesson();
    let h = `<ol class="wall" style="--units:${units}" aria-label="${lv.name} ${TY.u('lessons', 'الدروس')}">`;
    lv.lessons.forEach(l => {
      const u = TY.unitOf(l.id), r = 'abc'.indexOf(l.id.slice(-1)) + 1, done = TY.store.isDone(l.id), now = next && next.id === l.id;
      const state = done ? TY.u('finished', 'مكتمل') : TY.store.lesson(l.id).ts ? TY.u('started', 'بدأ') : TY.u('not started', 'لم يبدأ');
      h += `<li style="--u:${u};--r:${r}"><a href="#${TY.isOpen(l.id) ? 'lesson-' + l.id : 'path-' + lv.id}" class="tile${done ? ' done' : ''}${now ? ' now' : ''}" title="${l.code} ${TY.esc(l.tr)}" aria-label="${l.code} ${TY.esc(l.tr)}, ${state}">${TY.tile(u + r)}<b>${l.code}</b></a></li>`;
    });
    return h + '</ol>';
  };

  TY.say = (text, label) => `<button type="button" class="ib say" data-say="${TY.esc(text)}" aria-label="${TY.esc(label || TY.u('Listen to: ', 'استمع إلى: ') + text)}">${TY.icon('say')}</button>`;
  TY.markBtn = ref => { const on = TY.store.isMarked(ref); return `<button type="button" class="ib mark${on ? ' on' : ''}" data-mark="${ref}" aria-pressed="${on}" aria-label="${TY.u('Bookmark', 'إشارة مرجعية')}">${TY.icon('mark')}</button>`; };
  TY.favBtn = key => { const on = TY.store.isFav(key); return `<button type="button" class="ib fav${on ? ' on' : ''}" data-fav="${TY.esc(key)}" aria-pressed="${on}" aria-label="${TY.u('Favourite word', 'كلمة مفضلة')}">${TY.icon('star')}</button>`; };
  TY.bar = (pct, label) => `<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${TY.esc(label || '')}"><i style="width:${pct}%"></i></div>`;
  TY.STATUS = { new: ['New', 'جديدة'], learning: ['Learning', 'قيد التعلم'], learned: ['Learned', 'محفوظة'], hard: ['Difficult', 'صعبة'] };
  TY.POS = { noun: ['noun', 'اسم'], verb: ['verb', 'فعل'], adjective: ['adjective', 'صفة'], adverb: ['adverb', 'ظرف'], expression: ['expression', 'عبارة'], conjunction: ['conjunction', 'أداة ربط'] };
  TY.CAT = { phrases: ['Phrases', 'عبارات'], verbs: ['Verbs', 'أفعال'], describing: ['Describing words', 'صفات'], places: ['Places', 'أماكن'], time: ['Time', 'الوقت'], home: ['Home', 'البيت'], daily: ['Daily life', 'الحياة اليومية'], countries: ['Countries', 'البلدان'], celebration: ['Celebrations', 'المناسبات'], school: ['School', 'المدرسة'], things: ['Things', 'أشياء'], hobbies: ['Hobbies', 'الهوايات'], work: ['Work', 'العمل'], people: ['People', 'الناس'], food: ['Food', 'الطعام'], family: ['Family', 'العائلة'], body: ['Body', 'الجسم'], nature: ['Nature', 'الطبيعة'], numbers: ['Numbers', 'الأعداد'], health: ['Health', 'الصحة'], colours: ['Colours', 'الألوان'], words: ['Useful words', 'كلمات مفيدة'], positions: ['Positions', 'المواقع'], language: ['Language', 'اللغة'], ideas: ['Ideas', 'أفكار'], travel: ['Travel', 'السفر'] };
  const pair = (map, k) => (map[k] ? TY.u(map[k][0], map[k][1]) : k);
  TY.posName = k => pair(TY.POS, k); TY.catName = k => pair(TY.CAT, k); TY.statusName = k => pair(TY.STATUS, k);
  TY.soon = () => { const l = TY.curriculum.filter(x => !x.ready || x.upTo).map(x => (x.upTo ? TY.u(`${x.name} from unit ${x.upTo + 1}`, `${x.name} من الوحدة ${x.upTo + 1}`) : x.name)); return l.length ? TY.u('Still to come: ', 'قريبًا: ') + l.join(', ') + '.' : ''; };
  TY.partNote = lv => (lv.ready && lv.upTo ? `<p class="note">${TY.u(`Units 1 to ${lv.upTo} of ${lv.name} are ready. The units after that are still in preparation.`, `الوحدات من 1 إلى ${lv.upTo} من ${lv.name} جاهزة، وما بعدها قيد الإعداد.`)}</p>` : '');
  TY.original = () => `<p class="origin">${TY.u('Original text written for this site, not from the book', 'نص أصلي كُتب لهذا الموقع وليس من الكتاب')}</p>`;
  TY.letters = () => `<div class="letters" role="group" aria-label="${TY.u('Turkish letters', 'الحروف التركية')}">${['ç', 'ğ', 'ı', 'ö', 'ş', 'ü', 'İ', '’'].map(c => `<button type="button" data-letter="${c}">${c}</button>`).join('')}</div>`;

  TY.wordCard = w => `<div class="wcard"><div class="wtop"><strong class="tr">${TY.t(w.tr)}</strong>${TY.say(w.tr)}${TY.favBtn(w.key)}</div>
    <p class="syl" lang="tr">${TY.esc(TY.syllables(w.tr))}</p>
    <div class="mean">${TY.m(w.en, w.ar)}</div>
    <p class="meta">${TY.posName(w.pos)}, ${w.level.toUpperCase()} ${TY.outline(w.lesson).code}</p>
    <div class="ex"><p class="tr">${TY.t(w.ex[0])} ${TY.say(w.ex[0])}</p>${TY.p(w.ex[1], w.ex[2])}</div>
    ${TY.sounds(w.tr).length ? `<ul class="sounds">${TY.sounds(w.tr).map(s => `<li>${TY.m(s[0], s[1])}</li>`).join('')}</ul>` : ''}</div>`;

  let toastTimer;
  TY.toast = msg => { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 3600); };

  /* In-page dialog; resolves with the clicked button's value. */
  TY.dialog = (html, buttons) => new Promise(ok => {
    const d = document.createElement('dialog'); d.className = 'dlg';
    d.innerHTML = `<div class="dlg-body">${html}</div>${buttons ? `<div class="row end">${buttons.map(b => `<button type="button" class="btn ${b[2] || 'ghost'}" value="${b[0]}">${b[1]}</button>`).join('')}</div>` : ''}<button type="button" class="ib dlg-x" value="" aria-label="${TY.u('Close', 'إغلاق')}">${TY.icon('close')}</button>`;
    document.body.appendChild(d);
    let val = '';
    d.addEventListener('click', e => { const b = e.target.closest('button[value]'); if (b) { val = b.value; d.close(); } else if (e.target === d) d.close(); });
    d.addEventListener('close', () => { d.remove(); ok(val); });
    d.showModal();
  });

  /* Highlights known words inside a text. Endings are checked, so “kar” is not found inside “karşı”. */
  const NOUN = /^(l[ae]r)?([ıiuü]m|m|[ıiuü]n|n|s?[ıiuü]|[ıiuü]?m[ıiuü]z|[ıiuü]?n[ıiuü]z)?(n?[dt][ae](n|ki|y[ıi]m|y[ıi]z|s[ıi]n)?|n?[ae]|y[ae]|y[ıiuü]|n?[ıiuü]n|y?l[ae]|y[ıiuü][mz]|s[ıiuü]n([ıiuü]z)?)?$/;
  const VERB = /^(m?[ıiuü]yor(um|sun|uz|sunuz|lar)?|m?[ae]?[dt][ıiuü](m|n|k|n[ıiuü]z|l[ae]r)?|m[ae]k|m[ae]d[ae]n|[dt][ıiuü]kt[ae]n)$/;
  /* Forms that look like another word: six/under, writing/summer, man/my island, Selin/flood */
  const SKIP = new Set('altı altıda yazı yedi adam adama adamı altına altında hatta kaydı kazan kazanı santim toplarım vardı yüzden zorunda zorundasın zorundayım zorundayız altındaki geleceksin hata hatası karnın kolye yağsın yersin yüzde yazın yeniden özellikle alana asılı küpe türkü yazım masala topla tabaka selin adamın altından anlatın anlatınız beyin fazla görüşme insani oydu yazma yazıyı şirin’i şirin’in şirin onur kare kara gülsün deniyordu yaşa yendi adaya açmadan halayı kovan dizine temizler ucuzlar verin mısırın giderim gidersin dönerim çıktılar çıktınız'.split(' '));
  let index;
  function lookup(tok) {
    if (!index) {
      index = { n: {}, v: {} };
      TY.words.forEach(w => {
        const s = TY.lower(w.tr).replace(/[.!?]/g, '');
        if (s.includes(' ')) return;
        if (w.pos === 'verb') {
          const st = s.replace(/m[ae]k$/, ''); index.v[st] = index.v[st] || w;
          if (/[ae]$/.test(st)) index.v[st.slice(0, -1) + '~'] = w;
          if (/t$/.test(st)) index.v[st.slice(0, -1) + 'd'] = index.v[st.slice(0, -1) + 'd'] || w;
        } else index.n[s] = index.n[s] || w;
      });
    }
    const t = TY.lower(tok).replace(/[’'].*$/, '');
    if (SKIP.has(t)) return;
    if (index.n[t]) return index.n[t];
    for (let i = t.length - 1; i >= 3; i--) { const w = index.n[t.slice(0, i)]; if (w && (w.pos === 'noun' || w.pos === 'adjective') && NOUN.test(t.slice(i))) return w; }
    for (let i = t.length - 1; i >= 2; i--) {
      const h = t.slice(0, i), r = t.slice(i);
      if (index.v[h] && VERB.test(r)) return index.v[h];
      if (index.v[h] && /[ıiuü]$/.test(h) && /^yor/.test(r)) return index.v[h];
      if (index.v[h + '~'] && /^[ıiuü]yor/.test(r)) return index.v[h + '~'];
    }
  }
  TY.lookup = lookup;
  TY.markWords = text => text.split(/([^\p{L}’']+)/u).map(tok => {
    if (!/\p{L}/u.test(tok)) return TY.esc(tok);
    const w = tok.length > 2 && lookup(tok);
    return w ? `<button type="button" class="hw" data-word="${TY.esc(w.key)}">${TY.esc(tok)}</button>` : TY.esc(tok);
  }).join('');

  /* Clicks that work the same on every page */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-say],[data-fav],[data-mark],[data-word],[data-letter]'); if (!b) return;
    if (b.dataset.say !== undefined) { e.preventDefault(); e.stopPropagation(); TY.speech.say(b.dataset.say); }
    else if (b.dataset.fav) { e.stopPropagation(); const on = TY.store.toggleFav(b.dataset.fav); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }
    else if (b.dataset.mark) { const on = TY.store.mark(b.dataset.mark); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); TY.toast(on ? TY.u('Bookmarked. Find it on the dashboard.', 'أُضيفت الإشارة، تجدها في الرئيسية.') : TY.u('Bookmark removed.', 'أُزيلت الإشارة.')); }
    else if (b.dataset.word) TY.dialog(TY.wordCard(TY.wordByKey[b.dataset.word]));
    else if (b.dataset.letter) {
      const f = b.closest('.typing').querySelector('input,textarea'), s = f.selectionStart, en = f.selectionEnd;
      f.setRangeText(b.dataset.letter, s, en, 'end'); f.focus(); f.dispatchEvent(new Event('input', { bubbles: true }));
    }
  });
})();
