(function () {
  const TY = window.TY, u = TY.u, S = TY.store, V = TY.views, Q = TY.quiz;
  const TYPES = [
    ['mc', 'Multiple choice', 'اختيار من متعدد', 'Pick the right ending or word', 'اختر اللاحقة أو الكلمة الصحيحة'],
    ['fill', 'Fill in the gap', 'املأ الفراغ', 'Type the missing part', 'اكتب الجزء الناقص'],
    ['match', 'Matching', 'المطابقة', 'Match words with meanings', 'صل الكلمات بمعانيها'],
    ['order', 'Sentence order', 'ترتيب الجملة', 'Put the words in order', 'رتّب الكلمات'],
    ['translate', 'Translation', 'الترجمة', 'From and into Turkish', 'من التركية وإليها'],
    ['fix', 'Correct the mistake', 'صحّح الخطأ', 'Find and repair wrong sentences', 'اكتشف الجمل الخاطئة وأصلحها'],
    ['vocab', 'Vocabulary quiz', 'اختبار المفردات', 'Meanings, spelling and context', 'المعاني والإملاء والسياق'],
    ['reading', 'Reading comprehension', 'فهم المقروء', 'A text with questions', 'نص مع أسئلة'],
    ['build', 'Sentence building', 'بناء الجمل', 'Make a sentence from base words', 'كوّن جملة من كلمات']
  ];
  let scope = '', n = 10;
  const inScope = id => !scope || id === scope || id.split('-')[0] + '-' + TY.unitOf(id) === scope || (scope === 'seen' && !!S.lesson(id).ts);

  function make(type, count) {
    const words = TY.words.filter(w => inScope(w.lesson)), g = Q.grammarItems(x => inScope(x.lesson)), take = (...k) => g.filter(x => k.includes(x.k)).map(x => x.q);
    const mix = (a, b) => { a = TY.shuffle(a); b = TY.shuffle(b); const out = []; while (out.length < count && (a.length || b.length)) { if (a.length) out.push(a.pop()); if (b.length && out.length < count) out.push(b.pop()); } return out.map(f => f()).filter(Boolean); };
    if (type === 'mc') return mix(take('mc'), []);
    if (type === 'fill') return mix(take('fill'), take('fill').length < count ? words.slice().map(w => () => Q.cloze(w)).filter(f => f()) : []);
    if (type === 'match') { const sh = TY.shuffle(words), sets = []; while (sh.length >= 5 && sets.length < Math.ceil(count / 2)) { const s = [], seen = new Set(); while (s.length < 5 && sh.length) { const w = sh.pop(); if (!seen.has(w.en) && !seen.has(w.ar)) { seen.add(w.en); seen.add(w.ar); s.push(w); } } if (s.length === 5) sets.push(Q.pairs(s)); } return TY.shuffle([...TY.sample(take('match'), Math.floor(count / 2)).map(f => f()), ...sets]).slice(0, Math.max(3, Math.ceil(count / 2))); }
    if (type === 'order') return mix(take('order'), words.filter(w => Q.orderFrom(w)).map(w => () => Q.orderFrom(w)));
    if (type === 'translate') return mix(take('tr'), words.filter(w => w.ex[0].split(' ').length > 2).map(w => () => Q.sentence(w)));
    if (type === 'fix') return mix(take('fix'), take('pick'));
    if (type === 'build') return mix(take('build'), []);
    if (type === 'vocab') return Q.vocabMix(TY.sample(words, count));
    return [];
  }
  function revision(count) {
    const seen = l => !!S.lesson(l).ts, any = TY.readyLessons().some(l => seen(l.id)); const ok = l => (any ? seen(l) : l === TY.readyLessons()[0].id);
    const due = TY.sample(S.due(), Math.round(count / 3)), hard = TY.sample(TY.words.filter(w => S.status(w.key) === 'hard' && !due.includes(w)), 3), weak = S.weak().map(x => x.g);
    const wk = TY.sample(Q.grammarItems(g => weak.includes(g)), Math.round(count / 4)).map(x => x.q()), rest = count - due.length - hard.length - wk.length;
    const gi = TY.sample(Q.grammarItems(g => ok(g.lesson) && !weak.includes(g)), Math.ceil(rest / 2)).map(x => x.q()), ws = TY.sample(TY.words.filter(w => ok(w.lesson) && !due.includes(w) && !hard.includes(w)), rest - gi.length);
    return TY.shuffle([...Q.vocabMix([...due, ...hard, ...ws]), ...wk, ...gi]);
  }

  V.practice = function (el, args) {
    const host = () => { el.innerHTML = '<div class="qhost"></div>'; return el.firstChild; }, back = ['#practice', u('Practice Center', 'مركز التدريب')];
    if (args[0] === 'revision') { const h = host(), run = () => Q.run(h, { title: u('Mixed revision', 'مراجعة شاملة'), items: revision(20), again: run, back, done: r => S.log('practice', u('mixed revision', 'مراجعة شاملة'), r.pct + '%') }); return run(); }
    if (args[0] === 'unit' && TY.level(args[1])) { const lv = args[1], un = +args[2], h = host(), inn = id => id.startsWith(lv + '-') && TY.unitOf(id) === un; const run = () => Q.run(h, { title: `${lv.toUpperCase()} ${u('Unit', 'الوحدة')} ${un}, ${u('review', 'مراجعة')}`, items: TY.shuffle([...TY.sample(Q.grammarItems(g => inn(g.lesson)), 12).map(x => x.q()), ...Q.vocabMix(TY.sample(TY.words.filter(w => inn(w.lesson)), 8))]), again: run, back: ['#path-' + lv, u('Back to the path', 'العودة إلى المسار')], done: r => S.log('practice', `${lv.toUpperCase()} ${u('Unit', 'الوحدة')} ${un}`, r.pct + '%') }); return run(); }
    const t = TYPES.find(x => x[0] === args[0]);
    if (t) {
      if (t[0] === 'reading') { const c = TY.readyLessons().filter(l => inScope(l.id)), un = c.filter(l => !S.text('read', l.id)), pick = TY.sample(un.length ? un : c.length ? c : TY.readyLessons(), 1)[0]; location.replace('#reading-' + pick.id); return; }
      const h = host(), run = () => Q.run(h, { title: u(t[1], t[2]), items: make(t[0], n), again: run, back, done: r => S.log('practice', u(t[1], t[2]).toLowerCase(), r.pct + '%') }); return run();
    }
    const o = (v, x) => `<option value="${v}" ${scope === v ? 'selected' : ''}>${x}</option>`;
    el.innerHTML = `<header class="ph1"><h1>${u('Practice Center', 'مركز التدريب')}</h1><p>${u('You get a hint after the first mistake and the explanation after each answer.', 'تحصل على تلميح بعد الخطأ الأول وعلى الشرح بعد كل إجابة.')}</p></header>
      <section class="panel rev"><div><h2>${u('Mixed revision', 'مراجعة شاملة')}</h2><p>${u('Twenty questions from the lessons you have opened. Due words and weak grammar come first.', 'عشرون سؤالًا من الدروس التي فتحتها، والأولوية للكلمات المستحقة والقواعد الضعيفة.')}</p></div><a class="btn" href="#practice-revision">${u('Start revision', 'ابدأ المراجعة')}</a></section>
      <form class="filters" onsubmit="return false"><label>${u('Questions from', 'الأسئلة من')} <select name="scope">${o('', u('All lessons', 'كل الدروس'))}${o('seen', u('Lessons I have opened', 'الدروس التي فتحتها'))}${TY.ready().map(l => [...new Set(TY.openLessons(l).map(x => TY.unitOf(x.id)))].map(k => o(l.id + '-' + k, `${l.name} ${u('Unit', 'الوحدة')} ${k}`)).join('')).join('')}</select></label><label>${u('How many', 'العدد')} <select name="n">${[5, 10, 20].map(x => `<option ${x === n ? 'selected' : ''}>${x}</option>`).join('')}</select></label></form>
      <ul class="types">${TYPES.map(x => `<li><a href="#practice-${x[0]}"><b>${u(x[1], x[2])}</b><span>${u(x[3], x[4])}</span></a></li>`).join('')}</ul>`;
    el.querySelector('.filters').onchange = e => { if (e.target.name === 'n') n = +e.target.value; else scope = e.target.value; };
  };

  /* ---------- Exams ---------- */
  const EX = { vocabulary: ['Vocabulary', 'المفردات', '20 questions', '20 سؤالًا'], grammar: ['Grammar', 'القواعد', '20 questions', '20 سؤالًا'], reading: ['Reading', 'القراءة', '2 new texts, 12 questions', 'نصان جديدان و12 سؤالًا'], listening: ['Listening', 'الاستماع', '2 new dialogues, 8 questions', 'حواران جديدان و8 أسئلة'], writing: ['Writing', 'الكتابة', '1 task, you mark it with a rubric', 'مهمة واحدة تقيّمها بمعايير'], mixed: ['Mixed level exam', 'الامتحان الشامل', '30 questions from all areas', '30 سؤالًا من كل المجالات'] };
  TY.examName = t => (EX[t] ? u(EX[t][0], EX[t][1]) : t);

  function items(lv, type) {
    const X = TY.exams[lv], sec = (list, s) => { list.forEach(q => { q.section = TY.examName(s); }); return list; };
    const vocab = k => sec(TY.sample(TY.words.filter(w => w.level === lv), k).map((w, i) => (i % 3 === 0 && Q.cloze(w)) || (i % 3 === 1 && w.tr.length < 14 ? Q.type(w) : i % 2 ? Q.meaning(w) : Q.word(w))).map(q => Object.assign(q, { hint: null })), 'vocabulary');
    /* Two thirds from the exam-only pool, one third from typed lesson items */
    const gram = k => { const a = Math.round(k * 2 / 3), pool = TY.sample(X.grammar, a).map(x => Q.from(x[1], { grammar: x[0] })), rest = TY.sample(Q.grammarItems(g => g.level === lv).filter(x => ['fill', 'fix', 'order'].includes(x.k)), k - a).map(x => x.q()); return sec(TY.shuffle([...pool, ...rest]), 'grammar'); };
    const read = list => sec(list.flatMap(r => r.q.map(q => Object.assign(Q.from(q), { context: `<details class="ctx" open><summary>${TY.t(r.title)}</summary><div class="tr" lang="tr">${r.p.map(p => `<p>${TY.esc(p[0])}</p>`).join('')}</div></details>` }))), 'reading');
    const listen = list => sec(list.flatMap(r => { const i = X.listenings.indexOf(r); return r.q.map(q => Object.assign(Q.from(q), { context: `<div class="ctx" data-listen="${i}"></div>` })); }), 'listening');
    if (type === 'vocabulary') return vocab(20); if (type === 'grammar') return gram(20); if (type === 'reading') return read(TY.sample(X.readings, 2)); if (type === 'listening') return listen(TY.sample(X.listenings, 2));
    return [...vocab(10), ...gram(10), ...read(TY.sample(X.readings, 1)), ...listen(TY.sample(X.listenings, 1))];
  }

  V.exams = function (el, args) {
    const lv = TY.level(args[0]) && TY.level(args[0]).ready ? TY.level(args[0]) : (TY.ready().find(l => l.id === S.data.set.level) || TY.ready()[0]), type = args[1], back = ['#exams-' + lv.id, u('All exams', 'كل الامتحانات')];
    if (type === 'writing') return writing(el, lv, back);
    if (EX[type]) {
      el.innerHTML = `<div class="panel start"><h1>${lv.name} ${TY.examName(type)}</h1><p>${u(EX[type][2], EX[type][3])}. ${u('There is no feedback until the end, and you cannot go back to a question. Each answer is final.', 'لا تظهر النتيجة إلا في النهاية، ولا يمكنك الرجوع إلى سؤال سابق.')}</p>${(type === 'listening' || type === 'mixed') && !TY.speech.ready() ? `<p class="note">${u('This browser has no Turkish voice, so listening questions show the text instead. That makes them reading questions.', 'لا يوجد صوت تركي في هذا المتصفح، لذلك يظهر النص بدل الصوت وتصبح أسئلة الاستماع أسئلة قراءة.')}</p>` : ''}<div class="row"><button type="button" class="btn">${u('Start the exam', 'ابدأ الامتحان')}</button><a class="btn ghost" href="${back[0]}">${back[1]}</a></div></div>`;
      el.querySelector('button').onclick = () => {
        el.innerHTML = '<div class="qhost"></div>'; const h = el.firstChild; let cur = null, node = null;
        /* Keeps one player alive while its questions change */
        const mo = new MutationObserver(() => { const c = h.querySelector('[data-listen]'); if (!c || c.firstChild) return; const i = c.dataset.listen; if (cur !== i) { cur = i; node = document.createElement('div'); c.appendChild(node); TY.player(node, TY.exams[lv.id].listenings[i].lines, { exam: true }); } else c.appendChild(node); });
        mo.observe(h, { childList: true, subtree: true });
        Q.run(h, { title: `${lv.name} ${TY.examName(type)}`, items: items(lv.id, type), exam: true, back, again: () => TY.render(), done: r => { mo.disconnect(); S.addExam({ level: lv.id, type, pct: r.pct, ok: r.ok, n: r.n }); } });
      }; return;
    }
    const mine = S.data.exams.filter(e => e.level === lv.id), best = t => { const e = mine.filter(x => x.type === t); return e.length ? Math.max(...e.map(x => x.pct)) : null; };
    el.innerHTML = `<header class="ph1"><h1>${u('Examination Center', 'مركز الامتحانات')}</h1><p>${u('Supplementary exams written for this site. They are not the publisher’s tests or an official certificate.', 'امتحانات إضافية كُتبت لهذا الموقع، وليست اختبارات الناشر ولا شهادة رسمية.')}</p></header>
      <nav class="tabs">${TY.curriculum.map(l => (l.ready ? `<a href="#exams-${l.id}" ${l === lv ? 'aria-current="page"' : ''}>${l.name}</a>` : `<span aria-disabled="true">${l.name}<small>${u('later', 'لاحقًا')}</small></span>`)).join('')}</nav>${TY.partNote(lv)}
      <section class="panel rev gap"><div><h2>${u('Which level am I?', 'ما مستواي؟')}</h2><p>${u('A short placement test. It stops as soon as your level is clear.', 'اختبار قصير لتحديد المستوى، ويتوقف حالما يتضح مستواك.')}</p></div><a class="btn" href="#place">${u('Placement test', 'اختبار تحديد المستوى')}</a></section>
      <ul class="glist exams">${Object.keys(EX).map(t => { const b = best(t); return `<li><a href="#exams-${lv.id}-${t}"><span><b>${TY.examName(t)}</b><span class="mean">${u(EX[t][2], EX[t][3])}</span></span><span class="num ${b === null ? 'mut' : b >= 60 ? 'ok' : 'no'}">${b === null ? u('not taken', 'لم يُقدَّم') : u('best ', 'الأفضل ') + b + '%'}</span></a></li>`; }).join('')}</ul>
      ${mine.length ? `<h2>${u('Your results', 'نتائجك')}</h2><div class="tw"><table class="gt"><thead><tr><th>${u('Exam', 'الامتحان')}</th><th>${u('Score', 'النتيجة')}</th><th>${u('When', 'متى')}</th></tr></thead><tbody>${mine.slice(0, 15).map(e => `<tr><td>${TY.examName(e.type)}</td><td class="num">${e.pct}%</td><td>${TY.ago(e.ts)}</td></tr>`).join('')}</tbody></table></div>` : ''}`;
  };

  function writing(el, lv, back) {
    const X = TY.exams[lv.id], W = TY.sample(X.writing, 1)[0], words = s => (s.trim() ? s.trim().split(/\s+/).length : 0);
    el.innerHTML = `<article class="write"><h1>${lv.name} ${TY.examName('writing')}</h1><div class="mean">${TY.m(W.task[0], W.task[1])}</div><p class="mut">${u(`Write ${W.words.replace('–', ' to ')} words. Try to finish in 30 minutes without help.`, `اكتب ${W.words} كلمة. حاول أن تنهي خلال 30 دقيقة دون مساعدة.`)}</p><div class="typing"><textarea rows="10" lang="tr" dir="ltr" spellcheck="false" aria-label="${u('Your text', 'نصك')}"></textarea>${TY.letters()}</div><p class="mut wc"></p><div class="after"><button type="button" class="btn" disabled>${u('I have finished', 'انتهيت')}</button></div></article>`;
    const ta = el.querySelector('textarea'), af = el.querySelector('.after'), wc = el.querySelector('.wc');
    ta.oninput = () => { const n = words(ta.value); wc.textContent = u(`${n} words`, `${n} كلمة`); const b = af.querySelector('.btn'); if (b && !ta.readOnly) b.disabled = n < 20; };
    af.firstChild.onclick = () => {
      ta.readOnly = true;
      af.innerHTML = `<h2>${u('Model text', 'نص نموذجي')}</h2><p class="tr modeltext">${TY.t(W.model)}</p><h2>${u('Mark your text', 'قيّم نصك')}</h2><p>${u('Give 0 to 4 points for each line. Be strict: 4 means nothing to improve.', 'أعطِ من 0 إلى 4 نقاط لكل بند. كن صارمًا: 4 تعني لا شيء يحتاج إلى تحسين.')}</p><ul class="rub">${X.rubric.map((r, i) => `<li><span>${TY.m(r[0], r[1])}</span><select aria-label="${u('Points', 'النقاط')}">${[0, 1, 2, 3, 4].map(p => `<option ${p === 2 ? 'selected' : ''}>${p}</option>`).join('')}</select></li>`).join('')}</ul><button type="button" class="btn">${u('Save my result', 'احفظ نتيجتي')}</button>`;
      af.querySelector('.btn').onclick = () => { const p = [...af.querySelectorAll('select')].reduce((a, s) => a + +s.value, 0), t = X.rubric.length * 4; S.addExam({ level: lv.id, type: 'writing', pct: TY.pct(p, t), ok: p, n: t }); TY.toast(u(`Saved: ${p} of ${t} points.`, `حُفظ: ${p} من ${t} نقطة.`)); location.hash = back[0]; };
    };
  }
})();
