(function () {
  const TY = window.TY, u = TY.u, S = TY.store, V = TY.views;

  function chart() {
    const days = Array.from({ length: 14 }, (_, i) => TY.addDays(i - 13)), vals = days.map(d => (S.data.days[d] ? S.data.days[d].a : 0));
    const goal = S.data.set.goal, max = Math.max(goal * 1.25, ...vals), W = 560, H = 210, bw = W / 14;
    const y = v => H - (v / max) * (H - 14);
    const name = d => new Date(d + 'T12:00').toLocaleDateString(u('en-GB', 'ar-u-nu-latn'), { weekday: 'short', day: 'numeric' });
    return `<figure class="chart"><figcaption>${u('Questions answered per day, last 14 days', 'الأسئلة المُجابة يوميًا في آخر 14 يومًا')}</figcaption>
      <svg viewBox="0 0 ${W} ${H + 24}" direction="ltr" role="img" aria-label="${u('Bar chart of questions answered per day', 'رسم للأسئلة المُجابة يوميًا')}">
      <line class="axis" x1="0" x2="${W}" y1="${H}" y2="${H}"/>
      ${vals.map((v, i) => { const h = H - y(v), x = i * bw + (bw - 22) / 2; return `<g class="col" data-tip="${name(days[i])}: ${v}"><rect class="hit" x="${i * bw}" y="0" width="${bw}" height="${H}"/>${v ? `<path class="mk" d="M${x} ${H}v${-Math.max(0, h - 4)}q0-4 4-4h14q4 0 4 4v${Math.max(0, h - 4)}z"/>` : ''}${i % 3 === 1 || i === 13 ? `<text x="${i * bw + bw / 2}" y="${H + 18}" text-anchor="middle">${name(days[i]).split(/[ ,]+/).slice(0, 2).join(' ')}</text>` : ''}</g>`; }).join('')}
      <line class="goal" x1="0" x2="${W}" y1="${y(goal)}" y2="${y(goal)}"/><text x="0" y="${y(goal) - 5}">${u('Goal', 'الهدف')} ${goal}</text></svg><div class="tip" hidden></div>
      <details><summary>${u('Show as a table', 'عرض كجدول')}</summary><table><tr><th>${u('Day', 'اليوم')}</th><th>${u('Answered', 'الإجابات')}</th><th>${u('Correct', 'الصحيحة')}</th><th>${u('Minutes', 'الدقائق')}</th></tr>${days.slice().reverse().map(d => { const x = S.data.days[d] || { a: 0, c: 0, s: 0 }; return `<tr><td>${name(d)}</td><td class="num">${x.a}</td><td class="num">${x.c}</td><td class="num">${Math.round(x.s / 60)}</td></tr>`; }).join('')}</table></details></figure>`;
  }

  /* One line about the week: what was done, and what to look at. */
  function week() {
    const d = Array.from({ length: 7 }, (_, i) => S.data.days[TY.addDays(-i)]).filter(Boolean), a = d.reduce((x, y) => x + y.a, 0), c = d.reduce((x, y) => x + y.c, 0), l = d.reduce((x, y) => x + (y.l || 0), 0), g = S.weak()[0]; if (!a) return '';
    return `<p class="week">${u(`Last 7 days: ${d.length} study days, ${a} questions, ${TY.pct(c, a)}% correct, ${l} lessons finished.`, `آخر 7 أيام: ${d.length} أيام دراسة، ${a} سؤالًا، ${TY.pct(c, a)}% صحيحة، ${l} دروس مكتملة.`)}${g ? ` ${u('Weakest rule: ', 'أضعف قاعدة: ')}<a href="#grammar-${g.g.id}">${TY.t(g.g.title)}</a>` : ''}</p>`;
  }
  const HOW = [['Learn the words with flashcards. They come back for review on the right day.', 'تعلّم الكلمات بالبطاقات، وستعود للمراجعة في يومها المناسب.'], ['Read the grammar in English or Arabic and practise it.', 'اقرأ القواعد بالإنجليزية أو العربية وتدرّب عليها.'], ['Read, listen, speak and write on the topic of the lesson.', 'اقرأ واستمع وتحدث واكتب حول موضوع الدرس.'], ['Pass the lesson test and the tile gets its colours.', 'انجح في اختبار الدرس فتأخذ البلاطة ألوانها.']];
  const LOG = {
    lesson: r => [`${u('Finished lesson', 'أنهيت الدرس')} ${TY.outline(r).code}, `, TY.outline(r).tr, '#lesson-' + r],
    read: r => [u('Reading: ', 'قراءة: '), r.startsWith('x') ? '' : TY.lessons[r].reading.title, '#reading-' + r],
    listen: r => [u('Listening: ', 'استماع: '), TY.lessons[r].listening.title, '#listening-' + r],
    test: r => [u('Lesson test ', 'اختبار الدرس ') + TY.outline(r).code, '', '#lesson-' + r],
    practice: r => [u('Practice: ', 'تدريب: ') + r, '', '#practice'],
    life: r => [u('Real life: ', 'مواقف واقعية: ') + ((TY.life.find(x => x.id === r.split('-')[0]) || {}).tr || ''), '', '#life-' + r.split('-')[0]],
    exam: r => { const [l, t] = r.split('-'); return [`${l.toUpperCase()} ${u('exam: ', 'امتحان: ')}${TY.examName(t)}`, '', '#exams-' + l]; }
  };

  V.home = function (el) {
    const lv = TY.level(S.data.set.level) || TY.ready()[0], next = S.nextLesson(), c = S.count(), t = S.today(), all = TY.allLessons(), done = all.filter(l => S.isDone(l.id)).length;
    const totA = Object.values(S.data.days).reduce((a, d) => a + d.a, 0), totC = Object.values(S.data.days).reduce((a, d) => a + d.c, 0), mins = Math.round(Object.values(S.data.days).reduce((a, d) => a + d.s, 0) / 60);
    const units = [...new Set(lv.lessons.map(l => TY.unitOf(l.id)))], unitsDone = units.filter(n => lv.lessons.filter(l => TY.unitOf(l.id) === n).every(l => S.isDone(l.id))).length;
    const marks = Object.keys(S.data.marks), goalPct = Math.min(100, TY.pct(t.a, S.data.set.goal)), first = !S.data.log.length && !done && !t.a;
    el.innerHTML = `
      <section class="hero"><div class="hero-t"><h1>${first ? u('Learn Turkish from A1 to C1, one tile at a time', 'تعلّم التركية من A1 إلى C1، بلاطة بعد بلاطة') : `${lv.name}: ${u(`${S.levelDone(lv)} of ${lv.lessons.length} lessons finished`, `أنهيت ${S.levelDone(lv)} من ${lv.lessons.length} درسًا`)}`}</h1>
        <p>${first ? u('Each lesson you finish glazes one tile. Start with greetings and end with your first academic texts.', 'كل درس تنهيه يلوّن بلاطة. ابدأ بالتحيات وانتهِ بالنصوص الأكاديمية.') : u(lv.goal[0], lv.goal[1])}</p>
        ${next ? `<a class="btn big" href="#lesson-${next.id}">${S.lesson(next.id).ts ? u('Continue', 'تابع') : u('Start', 'ابدأ')} ${TY.levelOf(next.id).name} ${next.code}<span lang="tr">${TY.esc(next.tr)}</span></a>` : `<a class="btn big" href="#exams">${u('Take the exam', 'قدّم الامتحان')}</a>`}</div>
        ${TY.wall(lv)}</section>
      <section class="cols"><div class="panel">${first ? `<h2>${u('How a lesson works', 'كيف يسير الدرس')}</h2><ol class="how">${HOW.map(h => `<li>${u(h[0], h[1])}</li>`).join('')}</ol>` : `<h2>${u('Do next', 'الخطوة التالية')}</h2><ul class="todo">${S.advice().map(a => `<li><a href="${a.href}">${TY.icon(a.icon)}<span><b>${TY.esc(a.title)}</b><small>${TY.esc(a.why)}</small></span></a></li>`).join('')}</ul>`}</div>
        ${TY.todayCard()}</section>
      <section class="cols"><div class="panel today"><h2>${u('Your day', 'يومك')}</h2>${TY.bar(goalPct, u('Daily goal', 'الهدف اليومي'))}
          <p><b class="num">${t.a} / ${S.data.set.goal}</b> ${u('questions towards your goal', 'سؤالًا نحو هدفك')}</p>
          <dl class="kv"><div><dt>${u('New words', 'كلمات جديدة')}</dt><dd class="num">${t.w}</dd></div><div><dt>${u('Lessons', 'دروس')}</dt><dd class="num">${t.l}</dd></div><div><dt>${u('Minutes', 'دقائق')}</dt><dd class="num">${Math.round(t.s / 60)}</dd></div><div><dt>${u('Day streak', 'أيام متتالية')}</dt><dd class="num">${S.streak()}</dd></div></dl></div></section>
      <section class="cols"><div class="panel wide">${chart()}${week()}</div>
        <div class="panel"><h2>${u('Your progress', 'تقدمك')}</h2>
          <div class="lvls">${TY.curriculum.map(l => `<a href="#path-${l.id}"><span>${l.name}</span>${TY.bar(TY.pct(S.levelDone(l), l.lessons.length), l.name)}<span class="num">${S.levelDone(l)} / ${l.lessons.length}</span></a>`).join('')}</div>
          <dl class="kv"><div><dt>${u('Whole route', 'المسار كله')}</dt><dd class="num">${TY.pct(done, all.length)}%</dd></div><div><dt>${lv.name} ${u('units done', 'وحدات مكتملة')}</dt><dd class="num">${unitsDone} / ${units.length}</dd></div><div><dt>${u('Words learned', 'كلمات محفوظة')}</dt><dd class="num">${c.learned}</dd></div><div><dt>${u('Words in progress', 'كلمات قيد التعلم')}</dt><dd class="num">${c.learning + c.hard}</dd></div><div><dt>${u('Correct answers', 'إجابات صحيحة')}</dt><dd class="num">${totA ? TY.pct(totC, totA) + '%' : '–'}</dd></div><div><dt>${u('Study time', 'وقت الدراسة')}</dt><dd class="num">${mins} ${u('min', 'د')}</dd></div></dl></div></section>
      <section class="cols"><div class="panel"><h2>${u('Recent activity', 'آخر النشاطات')}</h2>${S.data.log.length ? `<ul class="feed">${S.data.log.slice(0, 7).map(x => { let f; try { f = LOG[x.type](x.ref); } catch (e) { return ''; /* an entry about a page that no longer exists */ } return f ? `<li><a href="${f[2]}">${TY.esc(f[0])}${f[1] ? TY.t(f[1]) : ''}</a><span class="mut">${x.extra ? TY.esc(x.extra) + ', ' : ''}${TY.ago(x.ts)}</span></li>` : ''; }).join('')}</ul>` : `<p class="empty">${u('Finished lessons, texts and exams will be listed here.', 'ستظهر هنا الدروس والنصوص والامتحانات التي تنهيها.')}</p>`}</div>
        <div class="panel"><h2>${u('Bookmarks', 'الإشارات المرجعية')}</h2>${marks.length ? `<ul class="feed">${marks.slice(-8).reverse().map(m => { const g = TY.grammarById[m], l = TY.outline(m); return g ? `<li><a href="#grammar-${m}">${TY.t(g.title)}</a><span class="mut">${u('Grammar', 'قواعد')}</span></li>` : l ? `<li><a href="#lesson-${m}">${TY.levelOf(m).name} ${l.code}, ${TY.t(l.tr)}</a><span class="mut">${u('Lesson', 'درس')}</span></li>` : ''; }).join('')}</ul>` : `<p class="empty">${u('Use the bookmark button on a lesson or grammar point to keep it here.', 'استخدم زر الإشارة في أي درس أو قاعدة لحفظها هنا.')}</p>`}${c.fav ? `<p><a href="#vocab-fav">${u(`See your ${c.fav} favourite words`, `اعرض كلماتك المفضلة (${c.fav})`)}</a></p>` : ''}</div></section>`;
    const tip = el.querySelector('.tip'), fig = el.querySelector('.chart');
    fig.onpointermove = fig.onpointerdown = e => { const g = e.target.closest('.col'); if (!g) { tip.hidden = true; return; } tip.textContent = g.dataset.tip; tip.hidden = false; const r = fig.getBoundingClientRect(); tip.style.left = Math.min(r.width - 110, Math.max(0, e.clientX - r.left - 40)) + 'px'; tip.style.top = e.clientY - r.top - 40 + 'px'; };
    fig.onpointerleave = () => { tip.hidden = true; };
  };

  V.path = function (el, args) {
    const cur = args[0] || S.data.set.level, next = S.nextLesson();
    const lv = TY.level(cur) || TY.curriculum[0], units = [...new Set(lv.lessons.map(l => TY.unitOf(l.id)))], i = TY.curriculum.indexOf(lv);
    el.innerHTML = `<header class="ph1"><h1>${u('Learning path', 'مسار التعلم')}</h1><p>${u('Follow the order of the books, or open any lesson you like.', 'اتبع ترتيب الكتب أو افتح أي درس تريده.')}</p></header>
      <nav class="tabs" aria-label="${u('Levels', 'المستويات')}">${TY.curriculum.map(l => `<a href="#path-${l.id}" ${l === lv ? 'aria-current="page"' : ''}>${l.name}<small>${TY.pct(S.levelDone(l), l.lessons.length)}%</small></a>`).join('')}</nav>
      <section class="lvhead"><div><h2>${lv.name} ${u(lv.en, lv.ar)}</h2><p>${u(lv.goal[0], lv.goal[1])}</p>
        <dl class="kv"><div><dt>${u('Units', 'الوحدات')}</dt><dd class="num">${units.length}</dd></div><div><dt>${u('Lessons', 'الدروس')}</dt><dd class="num">${lv.lessons.length}</dd></div>${lv.ready ? `<div><dt>${lv.upTo ? u(`Study time, units 1–${lv.upTo}`, `وقت الدراسة، الوحدات 1–${lv.upTo}`) : u('Study time', 'وقت الدراسة')}</dt><dd class="num">${Math.round(TY.openLessons(lv).reduce((a, l) => a + TY.lessons[l.id].min * 2, 0) / 60)} ${u('h', 'س')}</dd></div>` : ''}<div><dt>${u('Before you start', 'قبل البدء')}</dt><dd>${i ? TY.curriculum[i - 1].name : u('Nothing', 'لا شيء')}</dd></div></dl>
        ${lv.ready ? `<p class="mut">${u('Study time counts each lesson twice: once to learn it and once to practise and review.', 'يحسب وقت الدراسة كل درس مرتين: للتعلم ثم للتدريب والمراجعة.')}</p>` : `<p class="note">${u('This is the plan for the level. Its lessons are not on the site yet.', 'هذه خطة المستوى، ودروسه لم تُضف إلى الموقع بعد.')}</p>`}${TY.partNote(lv)}</div>${TY.wall(lv)}</section>
      ${units.map(n => { const ls = lv.lessons.filter(l => TY.unitOf(l.id) === n), d = ls.filter(l => S.isDone(l.id)).length, open = TY.isOpen(ls[0].id); return `<section class="unit"><header><h2>${u('Unit', 'الوحدة')} ${n}</h2><span class="mut">${open ? (d === ls.length ? u('Finished', 'مكتملة') : `${d} / ${ls.length}`) : u('In preparation', 'قيد الإعداد')}</span>${open ? `<span class="ug">${TY.game.starRow(S.unitStars(lv.id, n))}</span><a class="btn ghost sm" href="#practice-unit-${lv.id}-${n}">${u('Unit review', 'مراجعة الوحدة')}</a><a class="btn ghost sm" href="#check-${lv.id}-${n}">${u('Checkpoint', 'اختبار الوحدة')}</a>` : ''}</header>
        <ul class="lessons">${ls.map(l => { const x = TY.lessons[l.id], done = S.isDone(l.id), now = next && next.id === l.id; const inner = `<span class="mini${done ? ' done' : ''}">${TY.tile(n + 'abc'.indexOf(l.id.slice(-1)) + 1)}</span><span class="lt"><b>${TY.t(l.code + ' ' + l.tr)}</b><span class="mean">${TY.m(l.en, l.ar)}</span><small>${u('Grammar: ', 'القواعد: ')}<span dir="ltr">${TY.esc(l.grammar)}</span></small></span><span class="ls">${TY.game.starRow(S.stars(l.id))}${done ? u('Finished', 'مكتمل') : now ? `<b class="nowtag">${u('Next', 'التالي')}</b>` : ''}${x ? `<small>${x.min} ${u('min', 'دقيقة')}</small>` : ''}</span>`; return `<li>${x ? `<a href="#lesson-${l.id}">${inner}</a>` : `<div>${inner}</div>`}</li>`; }).join('')}</ul></section>`; }).join('')}`;
    if (args[0] && lv.ready) { S.data.set.level = lv.id; S.save(); }
  };
})();
