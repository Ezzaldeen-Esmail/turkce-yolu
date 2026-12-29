/* Exercises: turns data items and vocabulary into questions, and runs a set of them. */
(function () {
  const TY = window.TY, Q = TY.quiz = {};
  const u = TY.u, esc = TY.esc;

  /* ---------- Making questions ---------- */
  Q.from = function (item, ref) {
    const k = item[0], x = item.find((v, i) => i > 0 && v && typeof v === 'object' && !Array.isArray(v)) || {}, q = { ref: ref || {}, raw: item, x };
    if (k === 'suf') Object.assign(q, { type: 'choice', kind: 'suffix', task: x.sep ? ['Choose the right form', 'اختر الصيغة الصحيحة'] : ['Choose the ending', 'اختر اللاحقة'], prompt: TY.t(item[1]), options: item[3].map(o => TY.t(x.sep ? o : '-' + o)), texts: item[3], fixed: true, ok: item[3].indexOf(item[2]), why: [item[4], item[5]], answer: item[1].replace('___', item[2]) });
    if (k === 'pick') { const o = TY.shuffle([item[1], item[2]]); Object.assign(q, { type: 'choice', kind: 'fix', task: ['Which one is correct?', 'أيهما صحيح؟'], prompt: '', options: o.map(t => TY.t(t)), texts: o, fixed: true, ok: o.indexOf(item[2]), why: [item[3], item[4]], answer: item[2] }); }
    if (k === 'do') Object.assign(q, { type: 'text', kind: 'transform', task: [item[1], item[2]], prompt: TY.t(item[3]), answers: item[4].split('|'), why: [item[5], item[6]] });
    if (k === 'dict') Object.assign(q, { type: 'text', kind: 'dictation', task: ['Listen and write what you hear', 'استمع واكتب ما تسمعه'], prompt: `<button type="button" class="btn ghost" data-say="${esc(item[1])}">${TY.icon('say')}${TY.u('Play the sentence', 'شغّل الجملة')}</button>`, answers: [item[1]], why: [item[2], item[3]] });
    if (k === 'mc') Object.assign(q, { type: 'choice', kind: 'mc', prompt: TY.t(item[1]), speak: item[1], options: item[2].map(o => (x.plain ? TY.m(o[0], o[1]) : TY.t(o))), texts: item[2].map(o => (x.plain ? TY.u(o[0], o[1]) : o)), ok: item[3], why: [item[4], item[5]], answer: item[2][item[3]] });
    if (k === 'mc' && x.ask) q.task = x.ask;
    /* A prompt that is not Turkish carries its Arabic here. */
    if (k === 'mc' && x.pr) { q.prompt = TY.m(item[1], x.pr); q.speak = null; }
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
  Q.type = w => ({ type: 'text', kind: 'vocab', task: ['Write the Turkish word', 'اكتب الكلمة التركية'], prompt: TY.m(w.en, w.ar), answers: [w.tr].concat(w.old || [], TY.words.filter(x => x.key !== w.key && (x.en === w.en || x.ar === w.ar)).map(x => x.tr)), hint: TY.syllables(w.tr).replace(/[^·\s]/g, (c, i) => (i === 0 ? c : '_')), ref: { word: w.key }, note: w });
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
      g.mistakes.forEach(m => out.push({ k: 'pick', q: () => Q.from(['pick', m[0], m[1], m[2], m[3]], { grammar: g.id }) }));
    });
    TY.build.filter(b => filter(TY.grammarById[b.tag])).forEach(b => out.push({ k: 'build', q: () => Q.from(b.item, { grammar: b.tag }) }));
    return out;
  };

  /* ---------- Explaining a wrong answer ---------- */
  const HARD = 'fstkçşhp', BACK = 'aıouâû', VOW = 'aıoueiöüâîû';
  const lastVowel = s => [...s].reverse().find(c => VOW.includes(c));
  Q.stem = s => TY.lower(s).replace(/[’'?.!,]/g, '');
  const HIGH = { a: 'ı', ı: 'ı', o: 'u', u: 'u', e: 'i', i: 'i', ö: 'ü', ü: 'ü', â: 'ı', î: 'i', û: 'u' }, PAIR = { ı: 'a, ı', u: 'o, u', i: 'e, i', ü: 'ö, ü' };
  /* What is wrong with this ending: the vowel, the consonant or both. Works for endings with a/e and with ı/i/u/ü (-DA, -lAr, mI, -lI). */
  Q.ending = function (stem, given, right) {
    const s = Q.stem(stem), show = String(stem).replace(/[’'?.!,]/g, ''), cut = x => TY.lower(x).replace(/^[-’']/, ''), g = cut(given), r = cut(right), v = lastVowel(s), end = s.slice(-1), out = [];
    /* a vowel too many or too few at the start of the ending: arabaım, evm */
    const sv = y => VOW.includes(y[0]), core = y => (sv(y) ? y.slice(1) : y).replace(new RegExp('[' + VOW + ']', 'g'), '*');
    if (g && r && sv(g) !== sv(r) && core(g) === core(r)) return [sv(r) ? [`“${show}” ends in a consonant, so the ending needs its first vowel: ${r[0]}.`, `تنتهي \u200e“${show}”\u200e بحرف ساكن، فتحتاج اللاحقة إلى حركتها الأولى: ${r[0]}.`] : [`“${show}” already ends in a vowel, so the first vowel of the ending falls away.`, `تنتهي \u200e“${show}”\u200e بحركة أصلًا، فتسقط الحركة الأولى من اللاحقة.`]];
    /* a linking letter too many or too few: okulya, araba-a */
    const buf = x => (/^(?:[yn](?=[aeıiuü])|s(?=[ıiuü])|y(?=[dlms]))/.test(x) ? x[0] : ''), bg = buf(g), br = buf(r); let g1 = g, r1 = r;
    if (bg !== br && g.slice(bg.length).length === r.slice(br.length).length) { out.push(br && /^y[dlms]/.test(r) ? [`“${show}” ends in a vowel. After a vowel this ending begins with y.`, `تنتهي \u200e“${show}”\u200e بحركة. وبعد الحركة تبدأ هذه اللاحقة بـ y.`] : br ? [`“${show}” ends in a vowel. Two vowels cannot meet, so ${br} stands between them.`, `تنتهي \u200e“${show}”\u200e بحركة. لا تلتقي حركتان، لذلك نضع ${br} بينهما.`] : [`“${show}” ends in a consonant, so no ${bg} is needed.`, `تنتهي \u200e“${show}”\u200e بحرف ساكن، فلا حاجة إلى ${bg}.`]); g1 = g.slice(bg.length); r1 = r.slice(br.length); }
    const vow = x => [...x].find(c => VOW.includes(c)), gv = vow(g), rv = vow(r), dt = /^[dtcç]/.test(r1), bare = x => x.replace(new RegExp('[' + VOW + ']', 'g'), '*').replace(/^t/, 'd').replace(/^ç/, 'c');
    if (!v || !gv || !rv || bare(g1) !== bare(r1)) return out.length ? out : null;
    const low = 'ae'.includes(rv), regular = low ? BACK.includes(v) === (rv === 'a') : HIGH[v] === rv, grp = low ? (BACK.includes(v) ? 'a, ı, o, u' : 'e, i, ö, ü') : PAIR[rv];
    if (gv !== rv) out.push(regular ? [`The last vowel of “${show}” is ${v}. After ${grp} the ending has ${rv}.`, `آخر حركة في \u200e“${show}”\u200e هي ${v}. بعد \u200e${grp}\u200e تأخذ اللاحقة ${rv}.`] : [`“${show}” is an exception and takes ${rv}.`, `\u200e“${show}”\u200e استثناء ويأخذ ${rv}.`]);
    if (dt && g1[0] !== r1[0]) out.push(HARD.includes(end) ? [`“${show}” ends in ${end}, a hard consonant. After f, s, t, k, ç, ş, h, p ${/[cç]/.test(r1[0]) ? 'the c becomes ç' : 'the d becomes t'}.`, `تنتهي \u200e“${show}”\u200e بالحرف المهموس ${end}. بعد \u200ef, s, t, k, ç, ş, h, p\u200e يتحول ${/[cç]/.test(r1[0]) ? 'c إلى ç' : 'd إلى t'}.`] : [`“${show}” ends in ${end}, which is not a hard consonant, so the ${r1[0]} stays.`, `تنتهي \u200e“${show}”\u200e بـ ${end} وهو ليس حرفًا مهموسًا، فيبقى ${r1[0]}.`]);
    return out.length ? out : null;
  };
  /* Reasons that belong to the answer the learner gave, not only to the right one. */
  Q.reasons = function (q, state) {
    const x = q.x || {}, out = [];
    const said = q.type === 'choice' ? (state === null || state === undefined ? null : q.texts ? q.texts[q.orig ? q.orig[state] : state] : null) : q.type === 'text' ? String(state || '').trim() : null;
    if (!said) return out;
    if (x.no) Object.keys(x.no).forEach(k => { if (TY.norm(k) === TY.norm(said)) out.push(x.no[k]); });
    if (q.kind === 'suffix' || (q.kind === 'fill' && x.stem)) {
      const stem = x.stem || (q.raw[1].split(' ').find(t => t.includes('___')) || '').replace(/___.*/, ''), right = q.kind === 'suffix' ? q.raw[2] : q.answers[0];
      const g = TY.lower(said).startsWith(Q.stem(stem)) ? Q.stem(said).slice(Q.stem(stem).length) : said; (Q.ending(stem, g, right) || []).forEach(r => out.push(r));
    }
    return out;
  };
  Q.key = q => (q.ref && q.ref.word ? 'w:' + q.ref.word : q.raw && q.ref && q.ref.grammar ? 'g:' + q.ref.grammar + ':' + q.raw[0] + ':' + String(q.raw[1]).slice(0, 60) : null);
  /* One more question on the same thing: first the same skill, then the same kind, then the same rule. */
  Q.twin = function (q, used, pool) {
    if (q.ref && q.ref.word) { const w = TY.wordByKey[q.ref.word]; return w ? (q.type === 'text' ? Q.meaning(w) : Q.type(w)) : null; }
    const tag = q.ref && q.ref.grammar; if (!tag || !q.raw) return null;
    const seen = new Set(used.map(Q.key)), all = (pool || []).filter(p => p[0] === tag).map(p => Q.from(p[1], { grammar: tag })).concat(Q.grammarItems(g => g.id === tag).map(o => o.q())).filter(c => c && !seen.has(Q.key(c)));
    const sk = q.x && q.x.skill;
    return TY.shuffle(all.filter(c => sk && c.x && c.x.skill === sk))[0] || TY.shuffle(all.filter(c => c.kind === q.kind))[0] || TY.shuffle(all)[0] || null;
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
    /* The title is the page heading, unless the page already has one outside this box. */
    const top = document.querySelector('#view h1'), H = top && !host.contains(top) ? 'span' : 'h1', R = H === 'h1' ? 'h1' : 'h2';
    const res = qs.map(() => null), rate = cfg.dry ? 0 : TY.game.round(cfg.title); let i = 0, tries = 0, locked = false, state = null, hints = 0;
    if (!n) { host.innerHTML = `<p class="empty">${u('There are no questions here yet. Choose a wider selection.', 'لا توجد أسئلة هنا بعد. وسّع الاختيار.')}</p>`; return; }

    function show() {
      const q = qs[i], pos = qs.slice(0, i + 1).filter(y => !y.bonus).length; tries = 0; hints = 0; locked = false; TY.speech.stop(); q.t0 = Date.now(); q.f = rate;
      const task = q.task || (q.type === 'order' ? ['Put the words in order', 'رتّب الكلمات'] : q.type === 'match' ? null : q.kind === 'tf' ? ['True or false?', 'صحيح أم خطأ؟'] : ['Choose the right answer', 'اختر الإجابة الصحيحة']);
      host.innerHTML = `<section class="quiz" aria-live="polite">
        <header class="qhead"><${H} class="qt">${esc(cfg.title)}</${H}><span class="num">${q.bonus ? u('Extra question', 'سؤال إضافي') : `${pos + (cfg.from || 0)} / ${cfg.of || n}`}</span></header>${TY.bar(TY.pct((q.bonus ? pos : pos - 1) + (cfg.from || 0), cfg.of || n), u('Progress', 'التقدم'))}
        ${q.context || ''}
        <div class="qbody">${task ? `<div class="task">${TY.m(task[0], task[1])}</div>` : ''}
          ${q.prompt ? `<div class="prompt">${q.prompt}${q.speak && !cfg.exam && q.kind !== 'mc' ? TY.say(q.speak) : ''}</div>` : ''}
          ${q.sub ? `<div class="sub">${TY.m(q.sub[0], q.sub[1])}</div>` : ''}
          <div class="ansarea"></div></div>
        <div class="fb" hidden></div>
        <div class="row end qact">${cfg.coach && hintsOf(q).length ? `<button type="button" class="btn ghost hintb" data-a="hint">${u('Hint', 'تلميح')}</button>` : ''}<button type="button" class="btn ghost" data-a="skip">${cfg.exam ? u('Leave empty', 'اتركه فارغًا') : u('Show the answer', 'أظهر الإجابة')}</button><button type="button" class="btn" data-a="check" disabled>${cfg.exam ? u('Next', 'التالي') : u('Check', 'تحقّق')}</button></div></section>`;
      ({ choice, text, order, match })[q.type](q, host.querySelector('.ansarea'));
      if (cfg.onShow) cfg.onShow(host, q);
      const f = host.querySelector('.ansarea input'); if (f && matchMedia('(hover:hover)').matches) f.focus();
    }
    /* Hints ask a question back; they never contain the answer. */
    function hintsOf(q) { return (q.x && q.x.hint ? (Array.isArray(q.x.hint[0]) ? q.x.hint : [q.x.hint]) : []); }
    const enable = on => { const b = host.querySelector('[data-a=check]'); if (b && !locked) b.disabled = !on; };

    function choice(q, el) {
      if (!q.fixed && !q.mixed) { const o = TY.shuffle(q.options.map((x, j) => j)); q.options = o.map(j => q.options[j]); q.ok = o.indexOf(q.ok); q.orig = o; q.mixed = true; }
      el.innerHTML = `<div class="opts" role="radiogroup">${q.options.map((o, j) => `<button type="button" role="radio" aria-checked="false" class="opt" data-o="${j}">${o}</button>`).join('')}</div>`;
      state = null;
      el.onclick = e => { const b = e.target.closest('.opt'); if (!b || locked || b.disabled) return; el.querySelectorAll('.opt').forEach(x => x.setAttribute('aria-checked', x === b)); state = +b.dataset.o; enable(true); };
    }
    function text(q, el) {
      const long = ['fix', 'build', 'translate', 'transform', 'dictation'].includes(q.kind);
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
    const right = q => (q.kind === 'suffix' ? TY.t(q.answer) : q.type === 'choice' ? q.options[q.ok] : q.type === 'text' ? TY.t(q.gap ? q.gap.replace('___', q.answers[0]) : q.answers[0]) : q.type === 'order' ? TY.t(q.answer) : '');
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
      TY.store.answer(q.ref, ok, q);
      if (ok) TY.store.gotRight(Q.key(q)); else note(q);
    }
    function note(q) {
      if (q.type === 'match' || !Q.key(q)) return; const said = q.type === 'choice' ? (state === null ? '' : q.texts ? q.texts[q.orig ? q.orig[state] : state] : '') : String(state || '');
      TY.store.missed(Q.key(q), { t: (q.ref || {}).grammar, w: (q.ref || {}).word, it: (q.ref || {}).word ? undefined : q.raw, g: said });
    }
    function explain(q, ok) {
      let h = '';
      const g = q.ref && TY.grammarById[q.ref.grammar], rs = q.said || [];
      if (!ok && rs.length) h += `<div class="why mine"><h4>${u('Your answer', 'إجابتك')}</h4>${rs.map(r => TY.p(r[0], r[1])).join('')}</div>`;
      if (q.why && q.why[0]) h += `<div class="why">${TY.p(q.why[0], q.why[1])}</div>`;
      if (!ok && g && !cfg.exam) { const e = (q.x && q.x.see) || g.ex[0]; h += `<div class="why see"><h4>${u('A simpler example', 'مثال أبسط')}</h4><p class="tr">${TY.t(e[0])} ${TY.say(e[0])}</p>${TY.p(e[1], e[2])}</div>`; }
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
      feedback(ok ? 'good' : 'bad', `<strong>${ok ? TY.icon('check') + (tries ? u('Correct on the second try', 'صحيح في المحاولة الثانية') : u('Correct', 'صحيح')) : shown ? u('The answer', 'الإجابة') : u('Not correct', 'غير صحيح')}</strong>${!ok && right(q) ? `<p class="tr big">${right(q)}</p>` : q.type === 'text' && q.answers.length > 1 && !q.gap && !q.note ? `<p>${u('Also possible: ', 'ممكن أيضًا: ')}${q.answers.filter(a => TY.norm(a) !== TY.norm(state)).slice(0, 2).map(TY.t).join(', ')}</p>` : ''}${explain(q, ok)}`);
      const a = host.querySelector('.qact'), more = !ok && !q.bonus && !cfg.exam && !cfg.test ? Q.twin(q, qs, cfg.pool) : null; q.next = more;
      a.innerHTML = `${more ? `<button type="button" class="btn ghost" data-a="twin">${u('Try one like this', 'جرّب سؤالًا مشابهًا')}</button>` : ''}<button type="button" class="btn" data-a="next">${i + 1 < qs.length ? u('Next question', 'السؤال التالي') : u('See the result', 'عرض النتيجة')}</button>`; a.lastChild.focus({ preventScroll: true });
    }
    function next() { if (++i < qs.length) { show(); host.scrollIntoView({ block: 'start' }); } else end(); }

    host.onclick = e => {
      const b = e.target.closest('[data-a]'); if (!b) return; const q = qs[i], a = b.dataset.a;
      if (a === 'next') return next();
      if (a === 'twin') { q.next.bonus = true; qs.splice(i + 1, 0, q.next); res.splice(i + 1, 0, null); return next(); }
      if (a === 'hint') { const hs = hintsOf(q), x = hs[Math.min(hints++, hs.length - 1)]; q.helped = true; feedback('hint', `<strong>${u('Think about this', 'فكّر في هذا')}</strong>${TY.p(x[0], x[1])}`); if (hints >= hs.length) b.disabled = true; return; }
      if (a === 'retry') { cfg = Object.assign({}, cfg, { items: res.filter(r => !r.ok).map(r => r.q), exam: false, retry: true }); return Q.run(host, cfg); }
      if (a === 'again') return cfg.again();
      if (cfg.exam) { if (a === 'skip') state = q.type === 'choice' ? null : q.type === 'match' ? { wrong: new Set(q.pairs.map((p, j) => j)) } : ''; res[i] = { ok: a === 'check' && judge(q) === 'ok', given: given(q), q }; q.ms = Date.now() - q.t0; return next(); }
      if (a === 'skip') { if (q.type === 'match') state = null; else if (q.type === 'choice') state = null; record(q, false); return finish(q, false, true); }
      if (a === 'check') {
        const r = judge(q);
        if (r === 'ok') { record(q, tries === 0); return finish(q, true); }
        q.said = Q.reasons(q, state); record(q, false);
        if (q.type === 'match') return finish(q, false, false);
        if (tries++ || (q.type === 'choice' && q.options.length < 3)) return finish(q, false);
        /* First miss: a hint and a second try, not the answer. */
        if (q.type === 'choice') { const x = host.querySelector(`.opt[data-o="${state}"]`); x.disabled = true; x.classList.add('bad'); x.setAttribute('aria-checked', false); state = null; enable(false); }
        feedback('hint', r === 'letters' ? `<strong>${u('Almost', 'قريب جدًا')}</strong>${TY.p('Only the Turkish letters are different. Check i and ı, s and ş, g and ğ, o and ö, u and ü, c and ç.', 'الفرق في الحروف التركية فقط. راجع i و ı، ‏s و ş، ‏g و ğ، ‏o و ö، ‏u و ü، ‏c و ç.')}` : `<strong>${u('Not yet. Try once more', 'ليس بعد. حاول مرة أخرى')}</strong>${q.said.length ? q.said.map(r => TY.p(r[0], r[1])).join('') : hintsOf(q).length ? TY.p(hintsOf(q)[0][0], hintsOf(q)[0][1]) : q.hint ? `<p>${u('Hint: ', 'تلميح: ')}${esc(q.hint)}</p>` : q.type === 'order' ? TY.p('The verb usually comes last.', 'الفعل يأتي في الآخر عادةً.') : ''}`);
      }
    };
    host.onkeydown = e => { if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); const b = host.querySelector('[data-a=check]'); if (b && !b.disabled) b.click(); } };

    function end() {
      TY.speech.stop(); const extra = res.filter((r, j) => qs[j].bonus && r && r.ok).length, asked = qs.filter(y => y.bonus).length;
      for (let j = qs.length - 1; j >= 0; j--) if (qs[j].bonus) { qs.splice(j, 1); res.splice(j, 1); }
      if (cfg.dry) return cfg.done({ n, ok: res.filter(r => r.ok).length, res });
      if (cfg.exam) res.forEach(r => { if (r.q.type === 'match' && r.q.pairs[0][2]) r.q.pairs.forEach(p => TY.store.gradeWord(p[2], r.ok)); TY.store.answer(r.q.ref, r.ok, r.q); if (r.ok) TY.store.gotRight(Q.key(r.q)); else if (r.q.type !== 'match') TY.store.missed(Q.key(r.q), { t: (r.q.ref || {}).grammar, w: (r.q.ref || {}).word, it: (r.q.ref || {}).word ? undefined : r.q.raw, g: '' }); });
      if (!cfg.retry) { const by = {}; res.forEach(r => { const t = r.q.ref && r.q.ref.grammar; if (t) { by[t] = by[t] || [0, 0]; by[t][1]++; if (r.ok) by[t][0]++; } }); Object.keys(by).forEach(t => TY.store.reviewGrammar(t, by[t][0], by[t][1])); }
      const ok = res.filter(r => r.ok).length, pct = TY.pct(ok, n), result = { ok, n, pct, res }, bad = res.filter(r => !r.ok);
      if (!cfg.retry && cfg.done) cfg.done(result);
      const tags = {}; bad.forEach(r => { if (r.q.ref && r.q.ref.grammar) tags[r.q.ref.grammar] = (tags[r.q.ref.grammar] || 0) + 1; });
      const weak = Object.keys(tags).sort((a, b) => tags[b] - tags[a]).slice(0, 3);
      let sec = '';
      if (cfg.exam) { const g = {}; res.forEach(r => { const s = r.q.section; if (s) { g[s] = g[s] || [0, 0]; g[s][1]++; if (r.ok) g[s][0]++; } }); if (Object.keys(g).length > 1) sec = `<div class="secs">${Object.keys(g).map(s => `<div><span>${esc(s)}</span>${TY.bar(TY.pct(g[s][0], g[s][1]), s)}<span class="num">${g[s][0]} / ${g[s][1]}</span></div>`).join('')}</div>`; }
      host.innerHTML = `<section class="quiz result"><${R}>${esc(cfg.title)}</${R}>
        <p class="score"><b class="num">${pct}%</b> <span>${u(`${ok} of ${n} correct${cfg.exam ? '' : ' on the first try'}`, `${ok} من ${n} صحيحة${cfg.exam ? '' : ' من المحاولة الأولى'}`)}</span></p>
        ${cfg.exam ? `<p class="${pct >= (cfg.pass || 60) ? 'pass' : 'fail'}">${pct >= (cfg.pass || 60) ? u(`Passed. The pass mark is ${cfg.pass || 60}%.`, `ناجح. علامة النجاح ${cfg.pass || 60}%.`) : u(`Not passed yet. The pass mark is ${cfg.pass || 60}%.`, `لم تنجح بعد. علامة النجاح ${cfg.pass || 60}%.`)}</p>` : ''}${sec}
        ${asked ? `<p>${u(`Extra questions after mistakes: ${extra} of ${asked} right.`, `الأسئلة الإضافية بعد الأخطاء: ${extra} من ${asked} صحيحة.`)}</p>` : ''}${cfg.verdict ? cfg.verdict(result) : ''}
        ${weak.length ? `<h3>${u('Study these next', 'ادرس هذه النقاط')}</h3><ul class="links">${weak.map(t => `<li><a href="#grammar-${t}">${TY.t(TY.grammarById[t].title)}</a> <span class="mut">${u(TY.grammarById[t].en, TY.grammarById[t].ar)}</span></li>`).join('')}</ul>` : ''}
        ${bad.length ? `<h3>${u('Answers to review', 'إجابات للمراجعة')}</h3><ol class="review">${bad.map(r => `<li><div class="prompt sm">${r.q.prompt || r.q.options.join(' / ')}</div>${r.given ? `<p class="was"><span class="mut">${u('You wrote: ', 'كتبت: ')}</span>${r.given}</p>` : ''}${right(r.q) ? `<p class="tr"><span class="mut">${u('Answer: ', 'الإجابة: ')}</span>${right(r.q)}</p>` : `<ul>${r.q.pairs.map(p => `<li>${p[0]} = ${p[1]}</li>`).join('')}</ul>`}${(r.q.said || []).map(s => TY.p(s[0], s[1])).join('') || (r.q.why && r.q.why[0] ? TY.p(r.q.why[0], r.q.why[1]) : '')}</li>`).join('')}</ol>${cfg.exam ? '' : `<p class="mut">${u('These are now in your mistake notebook. They come back tomorrow.', 'هذه الآن في دفتر أخطائك، وستعود غدًا.')} <a href="#mistakes">${u('Open the notebook', 'افتح الدفتر')}</a></p>`}` : `<p>${u('Everything was right.', 'كل الإجابات صحيحة.')}</p>`}
        <div class="row">${bad.length ? `<button type="button" class="btn" data-a="retry">${u('Practise the mistakes', 'تدرّب على الأخطاء')}</button>` : ''}${cfg.again ? `<button type="button" class="btn ${bad.length ? 'ghost' : ''}" data-a="again">${u('New questions', 'أسئلة جديدة')}</button>` : ''}${cfg.back ? `<a class="btn ghost" href="${cfg.back[0]}">${cfg.back[1]}</a>` : ''}</div></section>`;
      host.scrollIntoView({ block: 'start' }); if (!cfg.retry) TY.game.check();
    }
    show();
  };
})();
