(function () {
  const TY = window.TY, u = TY.u, S = TY.store, V = TY.views;
  const BASE = [['words', 'Words', 'الكلمات'], ['grammar', 'Grammar', 'القواعد'], ['reading', 'Reading', 'القراءة'], ['listening', 'Listening', 'الاستماع'], ['speaking', 'Speaking', 'التحدث'], ['writing', 'Writing', 'الكتابة'], ['test', 'Test', 'الاختبار']];
  /* Lessons with the full teaching sequence (TY.enrich) have three more steps. All old step links still work. */
  const FULL = [['start', 'Start', 'البداية'], ['grammar', 'The rule', 'القاعدة'], ['words', 'Words', 'الكلمات'], ['practice', 'Practise', 'التدريب'], ...BASE.slice(2), ['review', 'Review', 'المراجعة']];

  TY.table = t => `<div class="tw"><table class="gt" lang="tr" dir="ltr"><thead><tr>${t.head.map(h => (h ? `<th scope="col">${TY.esc(h)}</th>` : '<td></td>')).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(c => `<td dir="auto">${TY.esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  TY.grammarBody = g => `${g.text.map(x => TY.p(x[0], x[1])).join('')}${g.tables.map(TY.table).join('')}
    <h3>${u('Examples', 'أمثلة')}</h3><ul class="exs">${g.ex.map(e => `<li><p class="tr">${TY.t(e[0])} ${TY.say(e[0])}</p>${TY.p(e[1], e[2])}</li>`).join('')}</ul>
    ${g.notes.length ? `<h3>${u('Exceptions and notes', 'استثناءات وملاحظات')}</h3>${g.notes.map(x => TY.p(x[0], x[1])).join('')}` : ''}
    ${g.mistakes.length ? `<h3>${u('Common mistakes', 'أخطاء شائعة')}</h3>` : ''}<ul class="mist">${g.mistakes.map(m => `<li><p><s lang="tr" dir="ltr">${TY.esc(m[0])}</s> <b class="tr">${TY.t(m[1])}</b></p>${TY.p(m[2], m[3])}</li>`).join('')}</ul>`;

  function test(id) {
    if (TY.plus[id]) return TY.guided.testItems(TY.plus[id], id);
    const g = TY.lessonGrammar(id).filter(x => x.items), w = TY.lessonWords(id);
    const gi = TY.sample(TY.quiz.grammarItems(x => g.includes(x)), 9).map(x => x.q());
    return TY.shuffle([...gi, ...TY.quiz.vocabMix(TY.sample(w, 6))]);
  }

  V.lesson = function (el, args) {
    const id = args[0] + '-' + args[1], L = TY.lessons[id], o = TY.outline(id);
    if (!L) { el.innerHTML = `<p class="empty">${u('This lesson is not on the site yet.', 'هذا الدرس غير موجود في الموقع بعد.')} <a href="#path">${u('Back to the path', 'العودة إلى المسار')}</a></p>`; return; }
    S.touchLesson(id); S.data.set.level = L.level;
    const P = TY.plus[id], G = TY.guided, STEPS = P ? FULL : BASE, parts = S.lesson(id).parts || {}, step = STEPS.some(s => s[0] === args[2]) ? args[2] : (STEPS.find(s => !parts[s[0]]) || STEPS[0])[0], k = STEPS.findIndex(s => s[0] === step), nxt = STEPS[k + 1];
    const all = TY.readyLessons(), after = all[all.findIndex(x => x.id === id) + 1];
    el.innerHTML = `<header class="ph1 lh"><p class="crumb"><a href="#path-${L.level}">${L.level.toUpperCase()}, ${u('Unit', 'الوحدة')} ${TY.unitOf(id)}</a></p><h1>${TY.t(o.code + " " + o.tr)} ${TY.markBtn(id)}</h1><div class="mean">${TY.m(o.en, o.ar)}</div>
        <ul class="goals">${(P ? [] : L.goals).map(g => `<li>${TY.m(g[0], g[1])}</li>`).join('')}</ul>
        <p class="mut">${P ? u(`About ${P.min} minutes; take ${P.sittings} sittings. Course book pages ${L.pages}.`, `حوالي ${P.min} دقيقة، قسّمها على ${P.sittings} جلسات. صفحات الكتاب ${L.pages}.`) : u(`About ${L.min} minutes. Course book pages ${L.pages}.`, `حوالي ${L.min} دقيقة. صفحات الكتاب ${L.pages}.`)} ${S.isDone(id) ? `<b class="ok">${u('Lesson finished', 'الدرس مكتمل')}</b>` : ''}${P ? ` <a href="#lesson-${id}-review">${u(`Mastery: ${S.mastery(id).n} of 6`, `الإتقان: ${S.mastery(id).n} من 6`)}</a>` : ''}</p></header>
      <nav class="steps" aria-label="${u('Lesson steps', 'خطوات الدرس')}">${STEPS.map(s => `<a href="#lesson-${id}-${s[0]}" ${s[0] === step ? 'aria-current="step"' : ''} class="${parts[s[0]] ? 'done' : ''}">${parts[s[0]] ? TY.icon('check') : ''}${u(s[1], s[2])}</a>`).join('')}</nav>
      <div class="step"></div><div class="row end stepnav"></div>`;
    const box = el.querySelector('.step'), nav = el.querySelector('.stepnav');
    const act = el.querySelector('.steps [aria-current]'); if (act) act.parentNode.scrollLeft = act.offsetLeft - 60;
    const go = () => { S.part(id, step); location.hash = `#lesson-${id}-${nxt[0]}`; };
    if (nxt) { nav.innerHTML = `<button type="button" class="btn">${u('Done, go to ', 'انتهيت، إلى ')}${u(nxt[1].toLowerCase(), nxt[2])}</button>`; nav.firstChild.onclick = go; }

    const part = () => { const d = document.createElement('div'); box.appendChild(d); return d; };
    if (P && step === 'start') return G.start(box, P);
    if (P && step === 'grammar') return G.grammar(box, P, id, !!parts.grammar);
    if (P && step === 'practice') return G.practice(box, P, id);
    if (P && step === 'review') return G.review(box, P, id);
    if (step === 'words') {
      const ws = TY.lessonWords(id), sets = Math.ceil(ws.length / 20);
      const cats = [...new Set(ws.map(w => w.cat))];
      box.innerHTML = `${P ? G.words(P) : ''}<div class="row between"><h2>${P ? u(`All ${ws.length} words of the lesson`, `كل كلمات الدرس: ${ws.length}`) : u(`${ws.length} words`, `${ws.length} كلمة`)}</h2><div class="row"><button type="button" class="btn sm" data-w="cards">${u('Flashcards', 'بطاقات')}</button><button type="button" class="btn ghost sm" data-w="quiz">${u('Quick quiz', 'اختبار سريع')}</button></div></div>
        ${P && P.sets ? '' : sets > 1 ? `<p class="mut">${u(`That is a lot for one day. Flashcards come in sets of 20, so take ${sets} short sittings.`, `هذا كثير ليوم واحد. البطاقات في مجموعات من 20، فقسّمها على ${sets} جلسات قصيرة.`)}</p>` : ''}
        ${P && P.sets ? G.sets(P, id).map((s, i) => `<section class="panel gap"><div class="row between"><h3 class="first">${i + 1}. ${u(s.h[0], s.h[1])} <span class="mut num">${s.words.length}</span></h3><button type="button" class="btn ghost sm" data-w="cards" data-set="${i}">${u('Flashcards', 'بطاقات')}</button></div>${TY.p(s.tip[0], s.tip[1])}${s.opt ? `<p class="mut">${u('Not part of the lesson test.', 'ليست ضمن اختبار الدرس.')}</p>` : ''}<details class="prep"><summary>${u('Show the words', 'أظهر الكلمات')}</summary><ul class="wl">${s.words.map(TY.wordRow).join('')}</ul></details></section>`).join('') : cats.map(c => `<h3>${TY.catName(c)}</h3><ul class="wl">${ws.filter(w => w.cat === c).map(TY.wordRow).join('')}</ul>`).join('')}`;
      box.onclick = e => {
        const b = e.target.closest('[data-w]'); if (!b) return;
        const from = b.dataset.set ? G.sets(P, id)[b.dataset.set].words : ws, fresh = from.filter(w => S.status(w.key) === 'new'), pool = (fresh.length ? fresh : from);
        if (b.dataset.w === 'cards') TY.cards(box, pool.slice(0, 20), { done: () => TY.render() });
        else { const again = () => TY.quiz.run(box, { title: u('Words of this lesson', 'كلمات الدرس'), items: TY.quiz.vocabMix(TY.sample(ws, 12)), again, back: [`#lesson-${id}-grammar`, u('Go to grammar', 'إلى القواعد')] }); again(); }
      };
    } else if (step === 'grammar') {
      const gs = TY.lessonGrammar(id);
      box.innerHTML = gs.map(g => `<article class="gram"><header><h2>${TY.t(g.title)} ${TY.markBtn(g.id)}</h2><div class="mean">${TY.m(g.en, g.ar)}</div></header>${TY.grammarBody(g)}<div class="gq"><button type="button" class="btn ghost" data-g="${g.id}">${u('Practise this point', 'تدرّب على هذه القاعدة')}</button></div></article>`).join('');
      box.onclick = e => { const b = e.target.closest('[data-g]'); if (!b) return; const g = TY.grammarById[b.dataset.g], host = b.parentNode; const run = () => TY.quiz.run(host, { title: u(g.en, g.ar), items: TY.sample(TY.quiz.grammarItems(x => x === g), 8).map(x => x.q()), again: run, noLink: true }); run(); };
    } else if (P && step === 'reading') { TY.reader(part(), Object.assign({}, L.reading, { q: L.reading.q.concat(P.readMore) }), 'read', id, () => S.part(id, 'reading')); G.summary(part(), P); }
    else if (P && step === 'listening') { TY.listener(part(), L.listening, id, () => S.part(id, 'listening')); G.dictation(part(), P); }
    else if (P && step === 'speaking') { G.mission(part(), P); TY.speaker(part(), L.speaking); }
    else if (P && step === 'writing') { const w = part(); TY.writer(w, L.writing, id); G.auto(part(), P, () => w.querySelector('textarea').value); }
    else if (step === 'reading') TY.reader(box, L.reading, 'read', id, () => S.part(id, 'reading'));
    else if (step === 'listening') TY.listener(box, L.listening, id, () => S.part(id, 'listening'));
    else if (step === 'speaking') TY.speaker(box, L.speaking);
    else if (step === 'writing') TY.writer(box, L.writing, id);
    else if (step === 'test') {
      box.innerHTML = `<div class="panel start"><h2>${u('Lesson test', 'اختبار الدرس')}</h2><p>${P ? u(`${P.test.length + 6} new questions. You write most of the answers yourself, and there are no hints. With 60% the lesson counts as finished; with 75% the test counts towards mastery.`, `${P.test.length + 6} سؤالًا جديدًا. تكتب معظم الإجابات بنفسك ولا توجد تلميحات. بنسبة 60% يكتمل الدرس، وبنسبة 75% يُحسب الاختبار في الإتقان.`) : u('Fifteen questions on the grammar and words of this lesson. With 60% the lesson counts as finished.', 'خمسة عشر سؤالًا عن قواعد الدرس وكلماته. بنسبة 60% يُعدّ الدرس مكتملًا.')}</p><div class="row"><button type="button" class="btn" data-t="go">${u('Start the test', 'ابدأ الاختبار')}</button><button type="button" class="btn ghost" data-t="done">${S.isDone(id) ? u('Mark as not finished', 'ضع كغير مكتمل') : u('Mark as finished without the test', 'ضع كمكتمل دون اختبار')}</button></div></div>`;
      const run = () => TY.quiz.run(box, { title: `${o.code} ${u('test', 'اختبار')}`, items: test(id), test: !!P, again: run, verdict: () => TY.rateBox(id), back: after ? ['#lesson-' + after.id, u('Next lesson: ', 'الدرس التالي: ') + after.code] : ['#exams-' + L.level, u('Go to the exams', 'إلى الامتحانات')],
        done: r => { S.log('test', id, r.pct + '%'); if (P) S.score(id, 'test', r.pct); if (r.pct >= 60) { S.part(id, 'test'); if (!S.isDone(id)) { S.setDone(id, true); glaze(o); } } } });
      box.onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; if (b.dataset.t === 'go') run(); else { const on = !S.isDone(id); S.setDone(id, on); if (on) glaze(o); TY.render(); } };
    }
  };
  /* The one celebration: the lesson's tile gets its glaze. */
  function glaze(o) {
    const d = document.createElement('div'); d.className = 'glazing'; d.setAttribute('role', 'status');
    d.innerHTML = `<span class="mini done">${TY.tile(TY.unitOf(o.id) + 'abc'.indexOf(o.id.slice(-1)) + 1)}</span><b>${o.code} ${u('finished', 'مكتمل')}</b>`;
    document.body.appendChild(d); setTimeout(() => d.remove(), 2600);
  }
})();
