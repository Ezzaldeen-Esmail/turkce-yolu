(function () {
  const TY = window.TY, u = TY.u, S = TY.store, V = TY.views;
  const STEPS = [['words', 'Words', 'الكلمات'], ['grammar', 'Grammar', 'القواعد'], ['reading', 'Reading', 'القراءة'], ['listening', 'Listening', 'الاستماع'], ['speaking', 'Speaking', 'التحدث'], ['writing', 'Writing', 'الكتابة'], ['test', 'Test', 'الاختبار']];

  TY.table = t => `<div class="tw"><table class="gt" lang="tr" dir="ltr"><thead><tr>${t.head.map(h => `<th>${TY.esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(c => `<td dir="auto">${TY.esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  TY.grammarBody = g => `${g.text.map(x => TY.p(x[0], x[1])).join('')}${g.tables.map(TY.table).join('')}
    <h3>${u('Examples', 'أمثلة')}</h3><ul class="exs">${g.ex.map(e => `<li><p class="tr">${TY.t(e[0])} ${TY.say(e[0])}</p>${TY.p(e[1], e[2])}</li>`).join('')}</ul>
    ${g.notes.length ? `<h3>${u('Exceptions and notes', 'استثناءات وملاحظات')}</h3>${g.notes.map(x => TY.p(x[0], x[1])).join('')}` : ''}
    ${g.mistakes.length ? `<h3>${u('Common mistakes', 'أخطاء شائعة')}</h3>` : ''}<ul class="mist">${g.mistakes.map(m => `<li><p><s lang="tr" dir="ltr">${TY.esc(m[0])}</s> <b class="tr">${TY.t(m[1])}</b></p>${TY.p(m[2], m[3])}</li>`).join('')}</ul>`;

  function test(id) {
    const g = TY.lessonGrammar(id).filter(x => x.items), w = TY.lessonWords(id);
    const gi = TY.sample(TY.quiz.grammarItems(x => g.includes(x)), 9).map(x => x.q());
    return TY.shuffle([...gi, ...TY.quiz.vocabMix(TY.sample(w, 6))]);
  }

  V.lesson = function (el, args) {
    const id = args[0] + '-' + args[1], L = TY.lessons[id], o = TY.outline(id);
    if (!L) { el.innerHTML = `<p class="empty">${u('This lesson is not on the site yet.', 'هذا الدرس غير موجود في الموقع بعد.')} <a href="#path">${u('Back to the path', 'العودة إلى المسار')}</a></p>`; return; }
    S.touchLesson(id); S.data.set.level = L.level;
    const parts = S.lesson(id).parts || {}, step = args[2] || (STEPS.find(s => !parts[s[0]]) || STEPS[0])[0], k = STEPS.findIndex(s => s[0] === step), nxt = STEPS[k + 1];
    const all = TY.readyLessons(), after = all[all.findIndex(x => x.id === id) + 1];
    el.innerHTML = `<header class="ph1 lh"><p class="crumb"><a href="#path-${L.level}">${L.level.toUpperCase()}, ${u('Unit', 'الوحدة')} ${TY.unitOf(id)}</a></p><h1>${TY.t(o.code + " " + o.tr)} ${TY.markBtn(id)}</h1><div class="mean">${TY.m(o.en, o.ar)}</div>
        <ul class="goals">${L.goals.map(g => `<li>${TY.m(g[0], g[1])}</li>`).join('')}</ul>
        <p class="mut">${u(`About ${L.min} minutes. Course book pages ${L.pages}.`, `حوالي ${L.min} دقيقة. صفحات الكتاب ${L.pages}.`)} ${S.isDone(id) ? `<b class="ok">${u('Lesson finished', 'الدرس مكتمل')}</b>` : ''}</p></header>
      <nav class="steps" aria-label="${u('Lesson steps', 'خطوات الدرس')}">${STEPS.map(s => `<a href="#lesson-${id}-${s[0]}" ${s[0] === step ? 'aria-current="step"' : ''} class="${parts[s[0]] ? 'done' : ''}">${parts[s[0]] ? TY.icon('check') : ''}${u(s[1], s[2])}</a>`).join('')}</nav>
      <div class="step"></div><div class="row end stepnav"></div>`;
    const box = el.querySelector('.step'), nav = el.querySelector('.stepnav');
    const act = el.querySelector('.steps [aria-current]'); if (act) act.parentNode.scrollLeft = act.offsetLeft - 60;
    const go = () => { S.part(id, step); location.hash = `#lesson-${id}-${nxt[0]}`; };
    if (nxt) { nav.innerHTML = `<button type="button" class="btn">${u('Done, go to ', 'انتهيت، إلى ')}${u(nxt[1].toLowerCase(), nxt[2])}</button>`; nav.firstChild.onclick = go; }

    if (step === 'words') {
      const ws = TY.lessonWords(id), sets = Math.ceil(ws.length / 20);
      const cats = [...new Set(ws.map(w => w.cat))];
      box.innerHTML = `<div class="row between"><h2>${u(`${ws.length} words`, `${ws.length} كلمة`)}</h2><div class="row"><button type="button" class="btn sm" data-w="cards">${u('Flashcards', 'بطاقات')}</button><button type="button" class="btn ghost sm" data-w="quiz">${u('Quick quiz', 'اختبار سريع')}</button></div></div>
        ${sets > 1 ? `<p class="mut">${u(`That is a lot for one day. Flashcards come in sets of 20, so take ${sets} short sittings.`, `هذا كثير ليوم واحد. البطاقات في مجموعات من 20، فقسّمها على ${sets} جلسات قصيرة.`)}</p>` : ''}
        ${cats.map(c => `<h3>${TY.catName(c)}</h3><ul class="wl">${ws.filter(w => w.cat === c).map(TY.wordRow).join('')}</ul>`).join('')}`;
      box.onclick = e => {
        const b = e.target.closest('[data-w]'); if (!b) return;
        const fresh = ws.filter(w => S.status(w.key) === 'new'), pool = (fresh.length ? fresh : ws);
        if (b.dataset.w === 'cards') TY.cards(box, pool.slice(0, 20), { done: () => TY.render() });
        else { const again = () => TY.quiz.run(box, { title: u('Words of this lesson', 'كلمات الدرس'), items: TY.quiz.vocabMix(TY.sample(ws, 12)), again, back: [`#lesson-${id}-grammar`, u('Go to grammar', 'إلى القواعد')] }); again(); }
      };
    } else if (step === 'grammar') {
      const gs = TY.lessonGrammar(id);
      box.innerHTML = gs.map(g => `<article class="gram"><header><h2>${TY.t(g.title)} ${TY.markBtn(g.id)}</h2><div class="mean">${TY.m(g.en, g.ar)}</div></header>${TY.grammarBody(g)}<div class="gq"><button type="button" class="btn ghost" data-g="${g.id}">${u('Practise this point', 'تدرّب على هذه القاعدة')}</button></div></article>`).join('');
      box.onclick = e => { const b = e.target.closest('[data-g]'); if (!b) return; const g = TY.grammarById[b.dataset.g], host = b.parentNode; const run = () => TY.quiz.run(host, { title: u(g.en, g.ar), items: TY.sample(TY.quiz.grammarItems(x => x === g), 8).map(x => x.q()), again: run, noLink: true }); run(); };
    } else if (step === 'reading') TY.reader(box, L.reading, 'read', id, () => S.part(id, 'reading'));
    else if (step === 'listening') TY.listener(box, L.listening, id, () => S.part(id, 'listening'));
    else if (step === 'speaking') TY.speaker(box, L.speaking);
    else if (step === 'writing') TY.writer(box, L.writing, id);
    else if (step === 'test') {
      box.innerHTML = `<div class="panel start"><h2>${u('Lesson test', 'اختبار الدرس')}</h2><p>${u('Fifteen questions on the grammar and words of this lesson. With 60% the lesson counts as finished.', 'خمسة عشر سؤالًا عن قواعد الدرس وكلماته. بنسبة 60% يُعدّ الدرس مكتملًا.')}</p><div class="row"><button type="button" class="btn" data-t="go">${u('Start the test', 'ابدأ الاختبار')}</button><button type="button" class="btn ghost" data-t="done">${S.isDone(id) ? u('Mark as not finished', 'ضع كغير مكتمل') : u('Mark as finished without the test', 'ضع كمكتمل دون اختبار')}</button></div></div>`;
      const run = () => TY.quiz.run(box, { title: `${o.code} ${u('test', 'اختبار')}`, items: test(id), again: run, back: after ? ['#lesson-' + after.id, u('Next lesson: ', 'الدرس التالي: ') + after.code] : ['#exams-' + L.level, u('Go to the exams', 'إلى الامتحانات')],
        done: r => { S.log('test', id, r.pct + '%'); if (r.pct >= 60) { S.part(id, 'test'); if (!S.isDone(id)) { S.setDone(id, true); glaze(o); } } } });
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
