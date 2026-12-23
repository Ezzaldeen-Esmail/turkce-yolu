/* Exercises: turns data items and vocabulary into questions, and runs a set of them. */
(function () {
  const TY = window.TY, Q = TY.quiz = {};
  const u = TY.u, esc = TY.esc;

  /* ---------- Making questions ---------- */
  Q.from = function (item, ref) {
    const k = item[0], q = { ref: ref || {} };
    if (k === 'mc') Object.assign(q, { type: 'choice', kind: 'mc', prompt: TY.t(item[1]), speak: item[1], options: item[2].map(o => TY.t(o)), ok: item[3], why: [item[4], item[5]], answer: item[2][item[3]] });
    if (k === 'tf') Object.assign(q, { type: 'choice', kind: 'tf', prompt: TY.t(item[1]), options: [TY.t('Doğru') + ' ' + TY.m('true', 'صحيح'), TY.t('Yanlış') + ' ' + TY.m('false', 'خطأ')], fixed: true, ok: item[2] ? 0 : 1, why: [item[3], item[4]], answer: item[2] ? 'Doğru' : 'Yanlış' });
    if (k === 'fill') Object.assign(q, { type: 'text', kind: 'fill', task: ['Fill in the gap', 'املأ الفراغ'], prompt: TY.t(item[1]), answers: item[2].split('|'), hint: item[3], why: [item[4], item[5]], gap: item[1] });
    if (k === 'tr') Object.assign(q, { type: 'text', kind: 'translate', task: ['Write this in Turkish', 'اكتبها بالتركية'], prompt: TY.m(item[1], item[2]), answers: item[3].split('|') });
    if (k === 'fix') Object.assign(q, { type: 'text', kind: 'fix', task: ['One thing is wrong. Write the sentence correctly', 'في الجملة خطأ واحد. اكتبها صحيحة'], prompt: TY.t(item[1]), start: item[1], answers: item[2].split('|'), why: [item[3], item[4]] });
    if (k === 'build') Object.assign(q, { type: 'text', kind: 'build', task: ['Build a sentence from these words. Add the endings', 'كوّن جملة من هذه الكلمات وأضف اللواحق'], prompt: TY.t(item[1]), sub: [item[3], item[4]], answers: item[2].split('|') });
    if (k === 'order') Object.assign(q, { type: 'order', kind: 'order', prompt: TY.m(item[2], item[3]), answer: item[1] });
    if (k === 'match') Object.assign(q, { type: 'match', kind: 'match', prompt: TY.m(item[2] || 'Match the pairs', item[3] || 'صل الأزواج'), pairs: item[1].map(p => [TY.t(p[0]), TY.t(p[1])]) });
    return q;
  };
  const others = (w, n, same) => {
    const ok = x => x.key !== w.key && x.level === w.level && x.en !== w.en && x.ar !== w.ar;
    let pool = TY.words.filter(x => ok(x) && x.cat === w.cat && x.pos === w.pos);
    if (pool.length < n) pool = pool.concat(TY.shuffle(TY.words.filter(x => ok(x) && x.pos === w.pos && x.cat !== w.cat)));
    if (pool.length < n) pool = pool.concat(TY.shuffle(TY.words.filter(x => ok(x) && x.pos !== w.pos)));
    const seen = new Set([w[same]]), out = [];
    TY.shuffle(pool.slice(0, Math.max(n, 12))).concat(pool).forEach(x => { if (out.length < n && !seen.has(x[same])) { seen.add(x[same]); out.push(x); } });
    return out;
  };
  Q.meaning = w => { const o = TY.shuffle([w, ...others(w, 3, 'en')]); return { type: 'choice', kind: 'vocab', task: ['What does it mean?', 'ما المعنى؟'], prompt: TY.t(w.tr), speak: w.tr, options: o.map(x => TY.m(x.en, x.ar)), fixed: true, ok: o.indexOf(w), ref: { word: w.key }, note: w, answer: w.tr }; };
  Q.word = w => { const o = TY.shuffle([w, ...others(w, 3, 'tr')]); return { type: 'choice', kind: 'vocab', task: ['Choose the Turkish word', 'اختر الكلمة التركية'], prompt: TY.m(w.en, w.ar), options: o.map(x => TY.t(x.tr)), fixed: true, ok: o.indexOf(w), ref: { word: w.key }, note: w, answer: w.tr }; };
  Q.type = w => ({ type: 'text', kind: 'vocab', task: ['Write the Turkish word', 'اكتب الكلمة التركية'], prompt: TY.m(w.en, w.ar), answers: [w.tr].concat(TY.words.filter(x => x.key !== w.key && (x.en === w.en || x.ar === w.ar)).map(x => x.tr)), hint: TY.syllables(w.tr).replace(/[^·\s]/g, (c, i) => (i === 0 ? c : '_')), ref: { word: w.key }, note: w });
  Q.cloze = w => {
    const toks = w.ex[0].split(' '), i = toks.findIndex(t => TY.norm(t) === TY.norm(w.tr));
    if (i < 0 || toks.length < 3) return null;
    const tail = (toks[i].match(/[.,!?…]+$/) || [''])[0], o = TY.shuffle([w, ...others(w, 3, 'tr')]);
    return { type: 'choice', kind: 'vocab', task: ['Which word fits?', 'أي كلمة تناسب؟'], prompt: TY.t(toks.map((t, j) => (j === i ? '___' + tail : t)).join(' ')), sub: [w.ex[1], w.ex[2]], options: o.map(x => TY.t(TY.lower(x.tr).replace(/[.!?]$/, ''))), fixed: true, ok: o.indexOf(w), ref: { word: w.key }, note: w, answer: w.tr };
  };
  Q.orderFrom = w => { const n = w.ex[0].split(' ').length; return n < 4 || n > 8 || /[.!?…].+[.!?]/.test(w.ex[0]) ? null : { type: 'order', kind: 'order', prompt: TY.m(w.ex[1], w.ex[2]), answer: w.ex[0], ref: {} }; };
  Q.sentence = w => { const o = TY.shuffle([w, ...others(w, 3, 'en')]); return { type: 'choice', kind: 'translate', task: ['Choose the translation', 'اختر الترجمة'], prompt: TY.t(w.ex[0]), speak: w.ex[0], options: o.map(x => TY.m(x.ex[1], x.ex[2])), fixed: true, ok: o.indexOf(w), ref: {}, answer: w.ex[0] }; };
  Q.pairs = ws => ({ type: 'match', kind: 'match', prompt: TY.m('Match each word with its meaning', 'صل كل كلمة بمعناها'), pairs: ws.map(w => [TY.t(w.tr), TY.m(w.en, w.ar), w.key]), ref: {} });
  Q.vocabMix = ws => ws.map((w, i) => (i % 4 === 0 && Q.cloze(w)) || (i % 4 === 1 ? Q.word(w) : i % 4 === 2 && w.tr.length < 14 ? Q.type(w) : Q.meaning(w)));

  Q.grammarItems = filter => {
    const out = [];
    TY.grammar.filter(filter).forEach(g => {
      g.items.forEach(it => out.push({ k: it[0], q: () => Q.from(it, { grammar: g.id }) }));
      g.mistakes.forEach(m => out.push({ k: 'pick', q: () => { const o = TY.shuffle([m[0], m[1]]); return { type: 'choice', kind: 'fix', task: ['Which one is correct?', 'أيهما صحيح؟'], prompt: '', options: o.map(x => TY.t(x)), fixed: true, ok: o.indexOf(m[1]), why: [m[2], m[3]], ref: { grammar: g.id }, answer: m[1] }; } }));
    });
    TY.build.filter(b => filter(TY.grammarById[b.tag])).forEach(b => out.push({ k: 'build', q: () => Q.from(b.item, { grammar: b.tag }) }));
    return out;
  };

  /* ---------- Checking ---------- */
  function checkText(q, val) {
    /* When the only mistake is a capital letter, compare capitals too. */
    const caps = q.start && q.answers.some(a => TY.norm(a) === TY.norm(q.start));
    const eq = caps ? (a, b) => TY.clean(a) === TY.clean(b) : (a, b) => TY.norm(a) === TY.norm(b);
    /* In a gap, the whole sentence or word is as good as the missing part. */
    const list = q.gap ? q.answers.concat(q.answers.map(a => q.gap.replace('___', a)), q.answers.map(a => (q.gap.split(' ').find(t => t.includes('___')) || '___').replace('___', a))) : q.answers;
    if (list.some(a => eq(a, val))) return 'ok';
    return list.some(a => TY.fold(a) === TY.fold(val)) ? 'letters' : 'no';
  }

  /* ---------- Running a set ---------- */
  /* cfg: { title, items, exam, back, done(result), sections } */
  Q.run = function (host, cfg) {
    const qs = cfg.items.filter(Boolean).slice(), n = qs.length;
    const res = qs.map(() => null); let i = 0, tries = 0, locked = false, state = null;
    if (!n) { host.innerHTML = `<p class="empty">${u('There are no questions here yet. Choose a wider selection.', 'لا توجد أسئلة هنا بعد. وسّع الاختيار.')}</p>`; return; }

    function show() {
      const q = qs[i]; tries = 0; locked = false; TY.speech.stop();
      const task = q.task || (q.type === 'order' ? ['Put the words in order', 'رتّب الكلمات'] : q.type === 'match' ? null : q.kind === 'tf' ? ['True or false?', 'صحيح أم خطأ؟'] : ['Choose the right answer', 'اختر الإجابة الصحيحة']);
      host.innerHTML = `<section class="quiz" aria-live="polite">
        <header class="qhead"><span>${esc(cfg.title)}</span><span class="num">${i + 1} / ${n}</span></header>${TY.bar(TY.pct(i, n), u('Progress', 'التقدم'))}
        ${q.context || ''}
        <div class="qbody">${task ? `<div class="task">${TY.m(task[0], task[1])}</div>` : ''}
          ${q.prompt ? `<div class="prompt">${q.prompt}${q.speak && !cfg.exam && q.kind !== 'mc' ? TY.say(q.speak) : ''}</div>` : ''}
          ${q.sub ? `<div class="sub">${TY.m(q.sub[0], q.sub[1])}</div>` : ''}
          <div class="ansarea"></div></div>
        <div class="fb" hidden></div>
        <div class="row end qact"><button type="button" class="btn ghost" data-a="skip">${cfg.exam ? u('Leave empty', 'اتركه فارغًا') : u('Show the answer', 'أظهر الإجابة')}</button><button type="button" class="btn" data-a="check" disabled>${cfg.exam ? u('Next', 'التالي') : u('Check', 'تحقّق')}</button></div></section>`;
      ({ choice, text, order, match })[q.type](q, host.querySelector('.ansarea'));
      const f = host.querySelector('.ansarea input'); if (f && matchMedia('(hover:hover)').matches) f.focus();
    }
    const enable = on => { const b = host.querySelector('[data-a=check]'); if (b && !locked) b.disabled = !on; };

    function choice(q, el) {
      if (!q.fixed && !q.mixed) { const o = TY.shuffle(q.options.map((x, j) => j)); q.options = o.map(j => q.options[j]); q.ok = o.indexOf(q.ok); q.mixed = true; }
      el.innerHTML = `<div class="opts" role="radiogroup">${q.options.map((o, j) => `<button type="button" role="radio" aria-checked="false" class="opt" data-o="${j}">${o}</button>`).join('')}</div>`;
      state = null;
      el.onclick = e => { const b = e.target.closest('.opt'); if (!b || locked || b.disabled) return; el.querySelectorAll('.opt').forEach(x => x.setAttribute('aria-checked', x === b)); state = +b.dataset.o; enable(true); };
    }
    function text(q, el) {
      const long = q.kind === 'fix' || q.kind === 'build' || q.kind === 'translate';
      el.innerHTML = `<div class="typing"><input type="text" class="${long ? 'wide' : ''}" autocomplete="off" autocapitalize="off" spellcheck="false" lang="tr" dir="ltr" aria-label="${u('Your answer', 'إجابتك')}">${TY.letters()}</div>`;
      const f = el.querySelector('input'); state = '';
      f.oninput = () => { state = f.value; enable(!!state.trim()); };
    }
    function order(q, el) {
      const words = q.answer.replace(/[.!?]+$/, '').split(' ').map(w => w.replace(/,$/, ''));
      let bank = TY.shuffle(words.map((w, j) => j)); if (words.length > 2 && bank.every((x, j) => x === j)) bank.reverse();
      const mark = (q.answer.match(/[.!?]+$/) || [''])[0]; let line = [];
      const draw = () => {
        el.innerHTML = `<div class="line" aria-label="${u('Your sentence', 'جملتك')}">${line.map(j => `<button type="button" class="chip" data-j="${j}" lang="tr">${esc(words[j])}</button>`).join('') || `<span class="ph">${u('Tap the words in order', 'اضغط على الكلمات بالترتيب')}</span>`}${line.length ? `<span class="end">${mark}</span>` : ''}</div>
          <div class="bank">${bank.map(j => `<button type="button" class="chip" data-j="${j}" lang="tr" ${line.includes(j) ? 'disabled' : ''}>${esc(words[j])}</button>`).join('')}</div>`;
        state = line.map(j => words[j]).join(' '); enable(line.length === words.length);
      };
      el.onclick = e => { const b = e.target.closest('.chip'); if (!b || locked) return; const j = +b.dataset.j; if (b.closest('.line')) line = line.filter(x => x !== j); else line.push(j); draw(); };
      draw();
    }
    function match(q, el) {
      const L = TY.shuffle(q.pairs.map((p, j) => j)), R = TY.shuffle(q.pairs.map((p, j) => j)); let a = null, b = null, found = 0; const wrong = new Set();
      const col = (list, side, k) => `<div class="mcol">${list.map(j => `<button type="button" class="opt" data-s="${side}" data-j="${j}" aria-pressed="false">${q.pairs[j][k]}</button>`).join('')}</div>`;
      el.innerHTML = `<div class="match">${col(L, 'l', 0)}${col(R, 'r', 1)}</div>`; state = { wrong, all: q.pairs };
      const btn = (s, j) => el.querySelector(`[data-s=${s}][data-j="${j}"]`);
      el.onclick = e => {
        const x = e.target.closest('.opt'); if (!x || locked || x.disabled) return;
        el.querySelectorAll('.opt.bad').forEach(y => y.classList.remove('bad'));
        el.querySelectorAll(`[data-s=${x.dataset.s}]`).forEach(y => y.setAttribute('aria-pressed', y === x));
        if (x.dataset.s === 'l') a = x.dataset.j; else b = x.dataset.j;
        if (a === null || b === null) return;
        const la = btn('l', a), rb = btn('r', b);
        if (a === b) { [la, rb].forEach(y => { y.classList.add('good'); y.disabled = true; }); if (++found === q.pairs.length) enable(true); }
        else { wrong.add(+a); [la, rb].forEach(y => y.classList.add('bad')); }
        [la, rb].forEach(y => y.setAttribute('aria-pressed', false)); a = b = null;
      };
    }

    const given = q => (q.type === 'choice' ? (state === null ? '' : q.options[state]) : q.type === 'match' ? '' : esc(state || ''));
    const right = q => (q.type === 'choice' ? q.options[q.ok] : q.type === 'text' ? TY.t(q.gap ? q.gap.replace('___', q.answers[0]) : q.answers[0]) : q.type === 'order' ? TY.t(q.answer) : '');
    function judge(q) {
      if (q.type === 'choice') return state === q.ok ? 'ok' : 'no';
      if (q.type === 'text') return checkText(q, state);
      if (q.type === 'order') return TY.norm(state) === TY.norm(q.answer) ? 'ok' : 'no';
      return state.wrong.size ? 'no' : 'ok';
    }
    function record(q, ok) {
      if (res[i]) return;
      res[i] = { ok, given: given(q), q };
      if (q.type === 'match' && q.pairs[0][2]) q.pairs.forEach((p, j) => TY.store.gradeWord(p[2], ok || !(state && state.wrong && state.wrong.has(j)) && !!state));
      TY.store.answer(q.ref, ok);
    }
    function explain(q) {
      let h = '';
      if (q.why) h += `<div class="why">${TY.p(q.why[0], q.why[1])}</div>`;
      if (q.note) h += `<div class="why"><p class="tr">${TY.t(q.note.ex[0])} ${TY.say(q.note.ex[0])}</p>${TY.p(q.note.ex[1], q.note.ex[2])}</div>`;
      if (q.type === 'order') h += `<div class="why">${TY.p('Turkish word order can change for emphasis. This is the neutral order.', 'قد يتغير ترتيب الكلمات في التركية للتأكيد، وهذا هو الترتيب المعتاد.')}</div>`;
      if (q.ref && q.ref.grammar && !cfg.noLink) h += `<p><a href="#grammar-${q.ref.grammar}">${u('Read the rule: ', 'اقرأ القاعدة: ')}${TY.t(TY.grammarById[q.ref.grammar].title)}</a></p>`;
      return h;
    }
    function feedback(kind, html) { const f = host.querySelector('.fb'); f.className = 'fb ' + kind; f.innerHTML = html; f.hidden = false; if (f.scrollIntoView) f.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    function finish(q, ok, shown) {
      locked = true;
      host.querySelectorAll('.ansarea button, .ansarea input').forEach(x => { x.disabled = true; });
      if (q.type === 'choice') host.querySelectorAll('.opt').forEach((x, j) => { if (j === q.ok) x.classList.add('good'); else if (j === state) x.classList.add('bad'); });
      feedback(ok ? 'good' : 'bad', `<strong>${ok ? TY.icon('check') + (tries ? u('Correct on the second try', 'صحيح في المحاولة الثانية') : u('Correct', 'صحيح')) : shown ? u('The answer', 'الإجابة') : u('Not correct', 'غير صحيح')}</strong>${!ok && right(q) ? `<p class="tr big">${right(q)}</p>` : q.type === 'text' && q.answers.length > 1 && !q.gap && !q.note ? `<p>${u('Also possible: ', 'ممكن أيضًا: ')}${q.answers.filter(a => TY.norm(a) !== TY.norm(state)).slice(0, 2).map(TY.t).join(', ')}</p>` : ''}${explain(q)}`);
      const a = host.querySelector('.qact'); a.innerHTML = `<button type="button" class="btn" data-a="next">${i + 1 < n ? u('Next question', 'السؤال التالي') : u('See the result', 'عرض النتيجة')}</button>`; a.firstChild.focus({ preventScroll: true });
    }
    function next() { if (++i < n) { show(); host.scrollIntoView({ block: 'start' }); } else end(); }

    host.onclick = e => {
      const b = e.target.closest('[data-a]'); if (!b) return; const q = qs[i], a = b.dataset.a;
      if (a === 'next') return next();
      if (a === 'retry') { cfg = Object.assign({}, cfg, { items: res.filter(r => !r.ok).map(r => r.q), exam: false, retry: true }); return Q.run(host, cfg); }
      if (a === 'again') return cfg.again();
      if (cfg.exam) { if (a === 'skip') state = q.type === 'choice' ? null : q.type === 'match' ? { wrong: new Set(q.pairs.map((p, j) => j)) } : ''; res[i] = { ok: a === 'check' && judge(q) === 'ok', given: given(q), q }; return next(); }
      if (a === 'skip') { if (q.type === 'match') state = null; else if (q.type === 'choice') state = null; record(q, false); return finish(q, false, true); }
      if (a === 'check') {
        const r = judge(q);
        if (r === 'ok') { record(q, tries === 0); return finish(q, true); }
        record(q, false);
        if (q.type === 'match') return finish(q, false, false);
        if (tries++ || (q.type === 'choice' && q.options.length < 3)) return finish(q, false);
        /* First miss: a hint and a second try, not the answer. */
        if (q.type === 'choice') { const x = host.querySelector(`.opt[data-o="${state}"]`); x.disabled = true; x.classList.add('bad'); x.setAttribute('aria-checked', false); state = null; enable(false); }
        feedback('hint', r === 'letters' ? `<strong>${u('Almost', 'قريب جدًا')}</strong>${TY.p('Only the Turkish letters are different. Check i and ı, s and ş, g and ğ, o and ö, u and ü, c and ç.', 'الفرق في الحروف التركية فقط. راجع i و ı، ‏s و ş، ‏g و ğ، ‏o و ö، ‏u و ü، ‏c و ç.')}` : `<strong>${u('Not yet. Try once more', 'ليس بعد. حاول مرة أخرى')}</strong>${q.hint ? `<p>${u('Hint: ', 'تلميح: ')}${esc(q.hint)}</p>` : q.type === 'order' ? TY.p('The verb usually comes last.', 'الفعل يأتي في الآخر عادةً.') : ''}`);
      }
    };
    host.onkeydown = e => { if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); const b = host.querySelector('[data-a=check]'); if (b && !b.disabled) b.click(); } };

    function end() {
      TY.speech.stop(); if (cfg.exam) res.forEach(r => { if (r.q.type === 'match' && r.q.pairs[0][2]) r.q.pairs.forEach(p => TY.store.gradeWord(p[2], r.ok)); TY.store.answer(r.q.ref, r.ok); });
      const ok = res.filter(r => r.ok).length, pct = TY.pct(ok, n), result = { ok, n, pct, res }, bad = res.filter(r => !r.ok);
      if (!cfg.retry && cfg.done) cfg.done(result);
      const tags = {}; bad.forEach(r => { if (r.q.ref && r.q.ref.grammar) tags[r.q.ref.grammar] = (tags[r.q.ref.grammar] || 0) + 1; });
      const weak = Object.keys(tags).sort((a, b) => tags[b] - tags[a]).slice(0, 3);
      let sec = '';
      if (cfg.exam) { const g = {}; res.forEach(r => { const s = r.q.section; if (s) { g[s] = g[s] || [0, 0]; g[s][1]++; if (r.ok) g[s][0]++; } }); if (Object.keys(g).length > 1) sec = `<div class="secs">${Object.keys(g).map(s => `<div><span>${esc(s)}</span>${TY.bar(TY.pct(g[s][0], g[s][1]), s)}<span class="num">${g[s][0]} / ${g[s][1]}</span></div>`).join('')}</div>`; }
      host.innerHTML = `<section class="quiz result"><h2>${esc(cfg.title)}</h2>
        <p class="score"><b class="num">${pct}%</b> <span>${u(`${ok} of ${n} correct${cfg.exam ? '' : ' on the first try'}`, `${ok} من ${n} صحيحة${cfg.exam ? '' : ' من المحاولة الأولى'}`)}</span></p>
        ${cfg.exam ? `<p class="${pct >= 60 ? 'pass' : 'fail'}">${pct >= 60 ? u('Passed. The pass mark is 60%.', 'ناجح. علامة النجاح 60%.') : u('Not passed yet. The pass mark is 60%.', 'لم تنجح بعد. علامة النجاح 60%.')}</p>` : ''}${sec}
        ${weak.length ? `<h3>${u('Study these next', 'ادرس هذه النقاط')}</h3><ul class="links">${weak.map(t => `<li><a href="#grammar-${t}">${TY.t(TY.grammarById[t].title)}</a> <span class="mut">${u(TY.grammarById[t].en, TY.grammarById[t].ar)}</span></li>`).join('')}</ul>` : ''}
        ${bad.length ? `<h3>${u('Answers to review', 'إجابات للمراجعة')}</h3><ol class="review">${bad.map(r => `<li><div class="prompt sm">${r.q.prompt || r.q.options.join(' / ')}</div>${r.given ? `<p class="was"><span class="mut">${u('You wrote: ', 'كتبت: ')}</span>${r.given}</p>` : ''}${right(r.q) ? `<p class="tr"><span class="mut">${u('Answer: ', 'الإجابة: ')}</span>${right(r.q)}</p>` : `<ul>${r.q.pairs.map(p => `<li>${p[0]} = ${p[1]}</li>`).join('')}</ul>`}${r.q.why ? TY.p(r.q.why[0], r.q.why[1]) : ''}</li>`).join('')}</ol>` : `<p>${u('Everything was right.', 'كل الإجابات صحيحة.')}</p>`}
        <div class="row">${bad.length ? `<button type="button" class="btn" data-a="retry">${u('Practise the mistakes', 'تدرّب على الأخطاء')}</button>` : ''}${cfg.again ? `<button type="button" class="btn ${bad.length ? 'ghost' : ''}" data-a="again">${u('New questions', 'أسئلة جديدة')}</button>` : ''}${cfg.back ? `<a class="btn ghost" href="${cfg.back[0]}">${cfg.back[1]}</a>` : ''}</div></section>`;
      host.scrollIntoView({ block: 'start' });
    }
    show();
  };
})();
