(function () {
  const TY = window.TY, u = TY.u, S = TY.store, V = TY.views;
  let f = { q: '', unit: '', cat: '', pos: '', st: '', n: 40 };

  TY.wordRow = w => { const s = S.status(w.key); return `<li class="wr"><button type="button" class="wt" data-word="${TY.esc(w.key)}">${TY.t(w.tr)}</button>${TY.say(w.tr)}<span class="mean">${TY.m(w.en, w.ar)}</span><span class="st st-${s}">${TY.statusName(s)}</span>${TY.favBtn(w.key)}</li>`; };

  /* Flashcards. Rating a card also schedules its next review. */
  TY.cards = function (host, list, cfg) {
    let queue = list.slice(), i = 0, open = false; const total = queue.length; let known = 0;
    if (!total) { host.innerHTML = `<p class="empty">${u('No words match this selection.', 'لا توجد كلمات مطابقة.')}</p>`; return; }
    function draw() {
      if (i >= queue.length) {
        host.innerHTML = `<div class="panel start"><h2>${u('Set finished', 'انتهت المجموعة')}</h2><p>${u(`You knew ${known} of ${total} words straight away. The others come back tomorrow.`, `عرفت ${known} من ${total} كلمة مباشرة، والباقي يعود غدًا.`)}</p><div class="row"><button type="button" class="btn" data-c="quiz">${u('Test these words', 'اختبر هذه الكلمات')}</button><button type="button" class="btn ghost" data-c="end">${u('Close', 'إغلاق')}</button></div></div>`; return;
      }
      const w = queue[i]; open = false;
      host.innerHTML = `<div class="deck"><div class="qhead"><span>${u('Flashcards', 'بطاقات')}</span><span class="num">${Math.min(i + 1, total)} / ${total}</span></div>${TY.bar(TY.pct(i, queue.length), '')}
        <div class="flip" data-c="flip" role="button" tabindex="0" aria-label="${u('Turn the card', 'اقلب البطاقة')}"><div class="side front"><strong lang="tr">${TY.esc(w.tr)}</strong><span class="syl" lang="tr">${TY.esc(TY.syllables(w.tr))}</span><small class="mut">${u('Say the meaning, then turn the card', 'قل المعنى ثم اقلب البطاقة')}</small></div>
        <div class="side back" aria-hidden="true"><div class="mean">${TY.m(w.en, w.ar)}</div><p class="tr">${TY.t(w.ex[0])}</p>${TY.p(w.ex[1], w.ex[2])}</div></div>
        <div class="row center">${TY.say(w.tr)}${TY.favBtn(w.key)}</div>
        <div class="grade"><button type="button" class="btn" data-c="flip">${u('Turn the card', 'اقلب البطاقة')}</button></div><div class="row center"><button type="button" class="lnk" data-c="end">${u('Stop here', 'توقف هنا')}</button></div></div>`;
    }
    const flip = () => {
      const c = host.querySelector('.flip'); open = !open; c.classList.toggle('open', open); c.querySelector('.front').setAttribute('aria-hidden', open); c.querySelector('.back').setAttribute('aria-hidden', !open);
      if (open) host.querySelector('.grade').innerHTML = `<button type="button" class="btn bad" data-c="no">${u('I did not know it', 'لم أعرفها')}</button><button type="button" class="btn good" data-c="yes">${u('I knew it', 'عرفتها')}</button>`;
    };
    host.onclick = e => {
      if (e.target.closest('.say,.fav')) return;
      const b = e.target.closest('[data-c]'); if (!b) return; const c = b.dataset.c, w = queue[i];
      if (c === 'flip') flip();
      if (c === 'yes' || c === 'no') { const repeat = i >= total; if (!repeat) { S.answer({ word: w.key }, c === 'yes'); if (c === 'yes') known++; } if (c === 'no' && queue.length < total * 3) queue.push(w); i++; draw(); }
      if (c === 'end') { host.onclick = host.onkeydown = null; cfg.done(); }
      if (c === 'quiz') { host.onkeydown = null; const run = () => TY.quiz.run(host, { title: u('Word test', 'اختبار الكلمات'), items: TY.quiz.vocabMix(TY.sample(list, 12)), again: run, back: ['#vocab', u('Vocabulary Center', 'مركز المفردات')] }); run(); }
    };
    host.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('flip')) { e.preventDefault(); flip(); } };
    draw();
  };

  const list = () => TY.words.filter(w => (!f.unit || w.level + '-' + TY.unitOf(w.lesson) === f.unit || w.lesson === f.unit) && (!f.cat || w.cat === f.cat) && (!f.pos || w.pos === f.pos) && (!f.st || (f.st === 'fav' ? S.isFav(w.key) : S.status(w.key) === f.st)) && (!f.q || TY.fold(w.tr).includes(TY.fold(f.q)) || (w.old && TY.fold(w.old).includes(TY.fold(f.q))) || w.en.toLowerCase().includes(f.q.toLowerCase()) || w.ar.replace(/[ً-ْ]/g, '').includes(f.q.replace(/[ً-ْ]/g, ''))));

  V.vocab = function (el, args) {
    if (args[0] === 'review') return review(el);
    if (args[0] === 'fav') f = { q: '', unit: '', cat: '', pos: '', st: 'fav', n: 40 };
    const c = S.count(), due = S.due().length, opt = (v, t, cur) => `<option value="${v}" ${v === cur ? 'selected' : ''}>${t}</option>`;
    el.innerHTML = `<header class="ph1"><h1>${u('Vocabulary Center', 'مركز المفردات')}</h1><p>${u(`${TY.words.length} words from the ${TY.ready().map(l => l.name).join(', ')} word lists, each with a new example sentence.`, `${TY.words.length} كلمة من قوائم ${TY.ready().map(l => l.name).join('، ')} ولكل منها جملة جديدة.`)}</p></header>
      <section class="counts"><a class="due" href="#vocab-review"><b class="num">${due}</b> ${u('due for review', 'للمراجعة اليوم')}</a>${['learning', 'hard', 'learned', 'new'].map(s => `<button type="button" data-st="${s}" aria-pressed="${f.st === s}"><b class="num">${c[s]}</b> ${TY.statusName(s)}</button>`).join('')}<button type="button" data-st="fav" aria-pressed="${f.st === 'fav'}"><b class="num">${c.fav}</b> ${u('Favourites', 'المفضلة')}</button></section>
      <form class="filters" onsubmit="return false"><label class="srch">${TY.icon('search')}<input type="search" name="q" value="${TY.esc(f.q)}" placeholder="${u('Turkish, English or Arabic', 'تركي أو إنجليزي أو عربي')}" aria-label="${u('Search words', 'ابحث في الكلمات')}"></label>
        <select name="unit" aria-label="${u('Unit or lesson', 'الوحدة أو الدرس')}">${opt('', u('All lessons', 'كل الدروس'), f.unit)}${TY.ready().map(l => [...new Set(TY.openLessons(l).map(x => TY.unitOf(x.id)))].map(n => `<optgroup label="${l.name} ${u('Unit', 'الوحدة')} ${n}">${opt(l.id + '-' + n, `${l.name} ${u('Unit', 'الوحدة')} ${n}, ${u('all', 'الكل')}`, f.unit)}${l.lessons.filter(x => TY.unitOf(x.id) === n).map(x => opt(x.id, x.code + ' ' + x.tr, f.unit)).join('')}</optgroup>`).join('')).join('')}</select>
        <select name="cat" aria-label="${u('Category', 'الفئة')}">${opt('', u('All categories', 'كل الفئات'), f.cat)}${Object.keys(TY.CAT).filter(k => TY.words.some(w => w.cat === k)).map(k => opt(k, TY.catName(k), f.cat)).join('')}</select>
        <select name="pos" aria-label="${u('Part of speech', 'نوع الكلمة')}">${opt('', u('All word types', 'كل الأنواع'), f.pos)}${Object.keys(TY.POS).map(k => opt(k, TY.posName(k), f.pos)).join('')}</select></form>
      <div class="vbox"></div>`;
    const box = el.querySelector('.vbox');
    function draw() {
      const l = list(); box.onclick = null; box.onkeydown = null;
      box.innerHTML = `<div class="row between"><p><b class="num">${l.length}</b> ${u('words', 'كلمة')}</p><div class="row"><button type="button" class="btn sm" data-v="cards">${u('Flashcards', 'بطاقات')}</button><button type="button" class="btn ghost sm" data-v="test">${u('Test', 'اختبار')}</button></div></div>
        ${l.length ? `<ul class="wl full">${l.slice(0, f.n).map(TY.wordRow).join('')}</ul>` : `<p class="empty">${u('No words match. Clear a filter or change the search.', 'لا توجد كلمات مطابقة. أزل أحد المرشحات أو غيّر البحث.')}</p>`}${l.length > f.n ? `<div class="row center"><button type="button" class="btn ghost" data-v="more">${u('Show more words', 'أظهر المزيد')}</button></div>` : ''}`;
      box.onclick = e => {
        const s = e.target.closest('.st'); if (s) { const w = TY.wordByKey[s.parentNode.querySelector('.wt').dataset.word]; return pick(w).then(ch => ch && TY.render()); }
        const b = e.target.closest('[data-v]'); if (!b) return;
        if (b.dataset.v === 'more') { f.n += 60; draw(); }
        if (b.dataset.v === 'cards') TY.cards(box, TY.sample(l, 20), { done: () => TY.render() });
        if (b.dataset.v === 'test') { const run = () => TY.quiz.run(box, { title: u('Word test', 'اختبار الكلمات'), items: TY.quiz.vocabMix(TY.sample(l, 15)), again: run, done: r => S.log('practice', u('words', 'كلمات'), r.pct + '%'), back: ['#vocab', u('Back to the list', 'العودة إلى القائمة')] }); run(); }
      };
    }
    el.querySelector('.filters').oninput = e => { f[e.target.name] = e.target.value; f.n = 40; draw(); };
    el.querySelector('.counts').onclick = e => { const b = e.target.closest('[data-st]'); if (!b) return; f.st = f.st === b.dataset.st ? '' : b.dataset.st; f.n = 40; el.querySelectorAll('[data-st]').forEach(x => x.setAttribute('aria-pressed', x.dataset.st === f.st)); draw(); };
    draw();
  };
  function pick(w) {
    return TY.dialog(`<h2>${TY.t(w.tr)}</h2><p>${u('Set the status of this word.', 'حدّد حالة هذه الكلمة.')}</p>`, ['learned', 'learning', 'hard', 'new'].map(s => [s, TY.statusName(s), S.status(w.key) === s ? '' : 'ghost'])).then(v => { if (v) S.setWord(w.key, v); return v; });
  }
  function review(el) {
    const due = S.due().sort((a, b) => (S.word(a.key).due < S.word(b.key).due ? -1 : 1));
    el.innerHTML = `<header class="ph1"><h1>${u('Word review', 'مراجعة الكلمات')}</h1><p>${u('A word you know comes back after 1 day, then 3, and then after longer and longer gaps. A word you miss comes back tomorrow, and more often after that.', 'الكلمة التي تعرفها تعود بعد يوم ثم 3 أيام ثم بفترات أطول فأطول. والكلمة التي تخطئ فيها تعود غدًا، وبعد ذلك مرات أكثر.')}</p></header><div class="vbox"></div>`;
    const box = el.querySelector('.vbox');
    if (!due.length) { box.innerHTML = `<div class="panel start"><h2>${u('Nothing is due today', 'لا شيء للمراجعة اليوم')}</h2><p>${u('Learn some new words, or test yourself on words you already know.', 'تعلّم كلمات جديدة أو اختبر نفسك في كلمات تعرفها.')}</p><div class="row"><a class="btn" href="#${S.nextLesson() ? 'lesson-' + S.nextLesson().id + '-words' : 'vocab'}">${u('Learn new words', 'تعلّم كلمات جديدة')}</a><a class="btn ghost" href="#practice-vocab">${u('Vocabulary quiz', 'اختبار مفردات')}</a></div></div>`; return; }
    box.innerHTML = `<div class="panel start"><h2>${u(`${due.length} words are due`, `${due.length} كلمة للمراجعة`)}</h2><div class="row"><button type="button" class="btn" data-r="cards">${u('Review with flashcards', 'راجع بالبطاقات')}</button><button type="button" class="btn ghost" data-r="quiz">${u('Review with questions', 'راجع بالأسئلة')}</button></div></div>`;
    box.onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; const set = due.slice(0, 20); if (b.dataset.r === 'cards') TY.cards(box, set, { done: () => TY.render() }); else TY.quiz.run(box, { title: u('Word review', 'مراجعة الكلمات'), items: TY.quiz.vocabMix(set), back: ['#vocab-review', u('Back to review', 'العودة للمراجعة')] }); };
  }

  /* ---------- Grammar Academy ---------- */
  let gf = { lv: '', q: '' };
  V.grammar = function (el, args) {
    if (args.length) {
      const g = TY.grammarById[args.join('-')]; if (!g) { location.hash = '#grammar'; return; }
      const i = TY.grammar.indexOf(g), n = TY.grammar[i + 1], s = S.grammarScore(g.id), o = TY.outline(g.lesson);
      el.innerHTML = `<article class="gram solo"><header class="ph1"><p class="crumb"><a href="#grammar">${u('Grammar Academy', 'أكاديمية القواعد')}</a></p><h1>${TY.t(g.title)} ${TY.markBtn(g.id)}</h1><div class="mean">${TY.m(g.en, g.ar)}</div><p class="mut"><a href="#lesson-${g.lesson}-grammar">${g.level.toUpperCase()} ${o.code} ${TY.t(o.tr)}</a>${s ? `, ${u(`${s.pct}% correct in your last ${s.n} answers`, `${s.pct}% صحيح في آخر ${s.n} إجابات`)}` : ''}</p></header>${TY.grammarBody(g).replace(/<(\/?)h3>/g, '<$1h2>')}<div class="gq"><button type="button" class="btn">${u('Practise this point', 'تدرّب على هذه القاعدة')}</button></div>${n ? `<p class="nextg"><a href="#grammar-${n.id}">${u('Next point: ', 'القاعدة التالية: ')}${TY.t(n.title)}</a></p>` : ''}</article>`;
      const host = el.querySelector('.gq'); const run = () => TY.quiz.run(host, { title: u(g.en, g.ar), items: TY.sample(TY.quiz.grammarItems(x => x === g), 10).map(x => x.q()), again: run, noLink: true, done: r => S.log('practice', g.title, r.pct + '%') }); host.firstChild.onclick = run; return;
    }
    const weak = S.weak();
    el.innerHTML = `<header class="ph1"><h1>${u('Grammar Academy', 'أكاديمية القواعد')}</h1><p>${u('Every rule in English and Arabic, with tables, examples, common mistakes and exercises.', 'كل قاعدة بالإنجليزية والعربية مع جداول وأمثلة وأخطاء شائعة وتمارين.')}</p></header>
      ${weak.length ? `<section class="panel"><h2>${u('Your weak points', 'نقاط ضعفك')}</h2><ul class="links">${weak.slice(0, 4).map(x => `<li><a href="#grammar-${x.g.id}">${TY.t(x.g.title)}</a> <span class="mut">${x.s.pct}%</span></li>`).join('')}</ul></section>` : ''}
      <form class="filters" onsubmit="return false"><label class="srch">${TY.icon('search')}<input type="search" name="q" value="${TY.esc(gf.q)}" placeholder="${u('Topic, ending or example', 'موضوع أو لاحقة أو مثال')}" aria-label="${u('Search grammar', 'ابحث في القواعد')}"></label><select name="lv" aria-label="${u('Level and unit', 'المستوى والوحدة')}"><option value="">${u('All units', 'كل الوحدات')}</option>${TY.ready().map(l => [...new Set(TY.openLessons(l).map(x => TY.unitOf(x.id)))].map(n => `<option value="${l.id}-${n}" ${gf.lv === l.id + '-' + n ? 'selected' : ''}>${l.name} ${u('Unit', 'الوحدة')} ${n}</option>`).join('')).join('')}</select></form><ul class="glist"></ul>
      <p class="mut">${TY.soon()}</p>`;
    const draw = () => { const l = TY.grammar.filter(g => (!gf.lv || g.level + '-' + TY.unitOf(g.lesson) === gf.lv) && (!gf.q || TY.fold([g.title, g.en, ...g.ex.map(e => e[0])].join(' ')).includes(TY.fold(gf.q)) || g.ar.includes(gf.q))); el.querySelector('.glist').innerHTML = l.map(g => { const s = S.grammarScore(g.id); return `<li><a href="#grammar-${g.id}"><span class="code">${g.level.toUpperCase()} ${TY.outline(g.lesson).code}</span><span><b>${TY.t(g.title)}</b><span class="mean">${TY.m(g.en, g.ar)}</span></span><span class="num mut">${s ? s.pct + '%' : ''}</span></a></li>`; }).join('') || `<li class="empty">${u('No grammar point matches.', 'لا توجد قاعدة مطابقة.')}</li>`; };
    el.querySelector('.filters').oninput = e => { gf[e.target.name] = e.target.value; draw(); }; draw();
  };
})();
