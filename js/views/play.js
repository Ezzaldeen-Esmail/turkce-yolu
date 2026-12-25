/* Games page, daily quiz, unit checkpoints, placement test and the “Today” card. The games themselves load when one is opened. */
(function () {
  const TY = window.TY, u = TY.u, S = TY.store, Q = TY.quiz, V = TY.views, G = TY.game;
  const WRITE = ['fill', 'tr', 'fix', 'build', 'order'], written = q => q.type === 'text' || q.type === 'order';
  const any = () => TY.readyLessons().some(l => S.opened(l.id));
  const loaded = {};
  TY.need = files => Promise.all(files.map(f => loaded[f] || (loaded[f] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = f; s.onload = ok; s.onerror = () => { delete loaded[f]; no(new Error(f)); }; document.head.appendChild(s); }))));

  /* How much a rule or a word needs practice now: due or weak first, then lessons the learner called hard. */
  TY.urgency = (lesson, tag, word) => {
    let n = Math.random() * 3; const r = S.data.play.rate[lesson]; if (r === 'hard') n += 3; if (r === 'easy') n -= 2;
    if (word) { const w = S.data.words[word]; if (w && w.box && w.due <= TY.day()) n += 5; else if (w && w.hard) n += 3; }
    if (tag) { const g = S.data.gram[tag], s = S.grammarScore(tag); if (g && g.due && g.due <= TY.day()) n += 3; if (s && s.n >= 5 && s.pct < 70) n += 3; }
    return n;
  };

  /* ---------- Today: one clear next step ---------- */
  TY.todayCard = function () {
    const p = S.data.play, next = S.nextLesson(), did = p.daily === TY.day(), wk = S.week(), nw = wk.filter(Boolean).length, r = G.rank(), t = S.today();
    const DAY = u('MTWTFSS', 'نثرخجسح'), slips = S.dueMiss().length;
    const step = !any() ? ['#lesson-a1-1a', u('Start your first lesson', 'ابدأ أول درس'), u('Already know some Turkish? Take the placement test below.', 'تعرف بعض التركية؟ جرّب اختبار تحديد المستوى أدناه.')]
      : !did ? ['#daily', u('Do today’s quiz', 'حلّ اختبار اليوم'), u('10 questions, about 3 minutes. What you are about to forget comes first.', '10 أسئلة في نحو 3 دقائق، وما توشك أن تنساه يأتي أولًا.')]
        : slips ? ['#mistakes', u(`Repair ${slips} mistakes`, `أصلح ${slips} من أخطائك`), u('They are ready to try again today.', 'جاهزة لمحاولة جديدة اليوم.')]
          : next ? [`#lesson-${next.id}`, `${u('Go on with ', 'تابع ')}${TY.levelOf(next.id).name} ${next.code}`, u('Today’s quiz is done. Now something new.', 'أنهيت اختبار اليوم. والآن شيء جديد.')] : ['#play', u('Play a game', 'العب لعبة'), ''];
    return `<div class="panel daycard"><h2>${u('Today', 'اليوم')}</h2><a class="btn big" href="${step[0]}">${step[1]}</a><p class="mut">${step[2]}</p>
      <div class="wk" role="img" aria-label="${u(`${nw} study days this week, goal ${S.data.set.week}`, `${nw} أيام دراسة هذا الأسبوع، والهدف ${S.data.set.week}`)}">${wk.map((x, i) => `<span class="${x ? 'on' : x === null ? 'later' : ''}">${x ? TY.icon('check') : ''}<small>${[...DAY][i]}</small></span>`).join('')}</div>
      <p>${nw >= S.data.set.week ? u('Weekly goal reached.', 'حققت الهدف الأسبوعي.') : u(`${nw} of ${S.data.set.week} study days this week`, `${nw} من ${S.data.set.week} أيام دراسة هذا الأسبوع`)}</p>
      ${G.on() ? `<p class="rk"><a href="#play">${TY.icon('medal')}<b lang="tr">${r.r[1]}</b></a> <span class="num">${r.pts}</span> ${u('points', 'نقطة')}${t.p ? `, <span class="num">+${Math.floor(t.p)}</span> ${u('today', 'اليوم')}` : ''}</p>` : ''}${any() ? '' : `<p><a href="#place">${u('Placement test', 'اختبار تحديد المستوى')}</a></p>`}</div>`;
  };
  const firstOpen = el => { el.innerHTML = `<div class="panel start"><h1>${u('Open a lesson first', 'افتح درسًا أولًا')}</h1><p>${u('Quizzes and games use only what you have already met. Start with lesson 1A, or find your level.', 'تستخدم الاختبارات والألعاب ما مرّ بك فقط. ابدأ بالدرس 1A أو حدّد مستواك.')}</p><div class="row"><a class="btn" href="#lesson-a1-1a">${u('Start with 1A', 'ابدأ بـ 1A')}</a><a class="btn ghost" href="#place">${u('Placement test', 'اختبار تحديد المستوى')}</a></div></div>`; };

  /* ---------- Daily quiz: 10 questions, at least 6 of them written ---------- */
  TY.dailyItems = function () {
    const out = [], seen = new Set(), put = q => { const k = q && (Q.key(q) || q.answer); if (!q || seen.has(k)) return false; seen.add(k); if (q.ref && q.ref.word) seen.add('w:' + q.ref.word); out.push(q); return true; };
    const choices = () => out.filter(q => !written(q)).length;
    TY.shuffle(S.dueMiss()).slice(0, 8).forEach(k => { if (out.length < 3) { const q = Q.fromMiss(k); if (q && (written(q) || choices() < 2)) put(q); } });
    const due = TY.shuffle(S.due()).slice(0, 12); let w = 0;
    due.forEach(x => { if (w < 3 && !seen.has('w:' + x.key)) w += put(x.tr.length < 14 && choices() ? Q.type(x) : Q.cloze(x) || Q.meaning(x)); });
    const open = g => S.opened(g.lesson), items = Q.grammarItems(open).map(o => ({ k: o.k, q: o.q })).slice();
    const rank = {}; TY.grammar.filter(open).forEach(g => { rank[g.id] = TY.urgency(g.lesson, g.id); });
    const made = TY.shuffle(items).map(o => o.q()).filter(Boolean).sort((a, b) => (rank[b.ref.grammar] || 0) - (rank[a.ref.grammar] || 0)); const per = {};
    const take = (max, f) => made.forEach(q => { const t = q.ref.grammar; if (out.length < max && f(q) && (per[t] || 0) < 3 && put(q)) per[t] = (per[t] || 0) + 1; });
    take(9, written);
    TY.shuffle(TY.words.filter(x => S.opened(x.lesson))).sort((a, b) => TY.urgency(b.lesson, null, b.key) - TY.urgency(a.lesson, null, a.key)).slice(0, 20).forEach(x => { if (out.length < 10) put(choices() < 4 ? Q.cloze(x) || Q.word(x) : x.tr.length < 14 ? Q.type(x) : null); });
    if (out.length < 10) made.forEach(q => { if (out.length < 10 && written(q)) put(q); });
    if (out.length < 10) TY.shuffle(TY.words.filter(x => S.opened(x.lesson) && x.tr.length < 14)).forEach(x => { if (out.length < 10) put(Q.type(x)); });
    return TY.shuffle(out);
  };
  V.daily = function (el) {
    if (!any()) return firstOpen(el);
    el.innerHTML = '<div class="qhost"></div>'; const h = el.firstChild;
    const run = () => Q.run(h, { title: u('Daily quiz', 'اختبار اليوم'), items: TY.dailyItems(), back: ['#home', u('Back to today', 'العودة إلى اليوم')], again: run, verdict: () => (S.data.play.daily === TY.day() ? `<p class="pass">${u('Done for today. See you tomorrow, or go on with a lesson.', 'أنهيت اليوم. نراك غدًا، أو تابع درسًا.')}</p>` : ''), done: r => { if (S.data.play.daily !== TY.day()) { S.data.play.daily = TY.day(); G.bonus(10); } S.log('practice', u('daily quiz', 'اختبار اليوم'), r.pct + '%'); } });
    run();
  };

  /* ---------- Unit checkpoint: 15 questions, pass mark 75% ---------- */
  TY.checkItems = function (lv, n) {
    const ls = TY.level(lv).lessons.filter(l => TY.unitOf(l.id) === n).map(l => l.id), tag = (q, id, s) => { if (q) { q.lesson = id; q.section = s; q.hint = null; } return q; }, out = [];
    const gs = u('Grammar', 'القواعد'), vs = u('Vocabulary', 'المفردات');
    ls.forEach(id => { const a = TY.shuffle(Q.grammarItems(g => g.lesson === id).filter(o => WRITE.includes(o.k))).map(o => o.q()), plus = TY.shuffle((TY.plus[id].practice || []).filter(x => WRITE.includes(x[1][0]))).map(x => Q.from(x[1], { grammar: x[0] })), seen = new Set(); let c = 0; a.concat(plus).forEach(q => { if (c < 2 && !seen.has(Q.key(q))) { seen.add(Q.key(q)); out.push(tag(q, id, gs)); c++; } }); });
    const ws = TY.shuffle(ls.flatMap(id => TY.guided.sets(TY.plus[id], id).filter(s => !s.opt).flatMap(s => s.words))), short = ws.filter(w => w.tr.length < 14).slice(0, 2), rest = ws.filter(w => !short.includes(w)).slice(0, 2);
    short.forEach(w => out.push(tag(Q.type(w), w.lesson, vs))); rest.forEach(w => out.push(tag(Q.cloze(w) || Q.word(w), w.lesson, vs)));
    const [r, l] = TY.shuffle(ls), R = TY.lessons[r].reading, L = TY.lessons[l].listening;
    TY.sample(R.q.concat(TY.plus[r].readMore || []).map(x => (Array.isArray(x[1]) && /^[abc]\d-/.test(x[0]) ? x[1] : x)), 3).forEach(x => out.push(tag(Object.assign(Q.from(x), { context: `<details class="ctx" open><summary>${TY.t(R.title)}</summary><div class="tr" lang="tr">${R.p.map(p => `<p>${TY.esc(p[0])}</p>`).join('')}</div></details>` }), r, u('Reading', 'القراءة'))));
    TY.sample(L.q, 2).forEach(x => out.push(tag(Object.assign(Q.from(x), { context: '<div class="ctx" data-ear="1"></div>', lines: L.lines }), l, u('Listening', 'الاستماع'))));
    return out;
  };
  V.check = function (el, args) {
    const lv = TY.level(args[0]), n = +args[1], ls = lv ? lv.lessons.filter(l => TY.unitOf(l.id) === n) : [];
    if (!ls.length) { location.replace('#path'); return; }
    const key = lv.id + '-' + n, c = S.data.play.check[key], shut = ls.filter(l => !S.opened(l.id)), title = `${lv.name} ${u('Unit', 'الوحدة')} ${n}, ${u('checkpoint', 'اختبار الوحدة')}`, back = ['#path-' + lv.id, u('Back to the path', 'العودة إلى المسار')];
    el.innerHTML = `<div class="panel start"><h1>${title}</h1><p>${u('15 questions on the three lessons: grammar, words, reading and listening. More than half you write yourself. Answers and reasons come at the end. The pass mark is 75%.', '15 سؤالًا عن الدروس الثلاثة: قواعد وكلمات وقراءة واستماع. تكتب أكثر من نصفها بنفسك، وتظهر الإجابات والأسباب في النهاية. علامة النجاح 75%.')}</p>${shut.length ? `<p class="note">${u('You have not opened these lessons yet: ', 'لم تفتح هذه الدروس بعد: ')}${shut.map(l => `<a href="#lesson-${l.id}">${l.code}</a>`).join(', ')}</p>` : ''}${TY.speech.ready() ? '' : `<p class="note">${u('No Turkish voice was found, so the listening part shows its text.', 'لا يوجد صوت تركي، لذلك يظهر نص الاستماع مكتوبًا.')}</p>`}${c ? `<p>${u('Your best: ', 'أفضل نتيجة: ')}<b class="num">${c.best}%</b></p>` : ''}<div class="row"><button type="button" class="btn">${u('Start', 'ابدأ')}</button><a class="btn ghost" href="${back[0]}">${back[1]}</a></div></div>`;
    el.querySelector('button').onclick = () => {
      el.innerHTML = '<div class="qhost"></div>'; let node = null;
      Q.run(el.firstChild, { title, items: TY.checkItems(lv.id, n), exam: true, pass: 75, back, again: () => TY.render(),
        onShow: (h, q) => { const x = h.querySelector('[data-ear]'); if (!x) return; if (!node) { node = document.createElement('div'); TY.player(node, q.lines, { exam: true }); } x.appendChild(node); },
        done: r => { const o = S.data.play.check[key], first = r.pct >= 75 && !(o && o.best >= 75); S.data.play.check[key] = { best: Math.max(r.pct, o ? o.best : 0), ts: Date.now() }; S.log('practice', title, r.pct + '%'); if (first) G.bonus(20); },
        verdict: r => { if (r.pct >= 75) return `<p>${u('This unit is yours. Its rules come back on their review days.', 'أتقنت هذه الوحدة. وستعود قواعدها في أيام مراجعتها.')}</p>`; const m = {}; r.res.filter(x => !x.ok).forEach(x => { m[x.q.lesson] = (m[x.q.lesson] || 0) + 1; }); return `<h3>${u('Repeat these lessons', 'أعد هذه الدروس')}</h3><ul class="links">${Object.keys(m).sort((a, b) => m[b] - m[a]).map(id => `<li><a href="#lesson-${id}-grammar">${TY.outline(id).code} ${TY.t(TY.outline(id).tr)}</a> <span class="mut">${u(m[id] === 1 ? '1 mistake' : m[id] + ' mistakes', `الأخطاء: ${m[id]}`)}</span></li>`).join('')}</ul>`; } });
    };
  };

  /* ---------- Placement: ten half-levels, four questions each, at most 25 questions. Nothing is graded into the learner’s progress. ---------- */
  const bands = () => TY.ready().flatMap(l => { const k = l.lessons.length / 2; return [l.lessons.slice(0, k), l.lessons.slice(k)]; });
  TY.placeItems = function (b, used) {
    const ids = bands()[b].map(l => l.id), g = TY.shuffle(Q.grammarItems(x => ids.includes(x.lesson)).map((o, i) => [o, b + ':' + i])).filter(x => !used.has(x[1])), w = TY.sample(TY.words.filter(x => ids.includes(x.lesson) && !used.has(x.key)), 1);
    const one = (...k) => { const x = g.find(y => k.includes(y[0].k) && !used.has(y[1])); if (!x) return null; used.add(x[1]); return x[0].q(); };
    w.forEach(x => used.add(x.key)); return [Q.cloze(w[0]) || Q.meaning(w[0]), one('mc'), one('fill'), one('order', 'fix', 'tr')].filter(Boolean).map(q => Object.assign(q, { hint: null }));
  };
  V.place = function (el) {
    const B = bands(); let lo = -1, hi = B.length, asked = 0; const used = new Set(), miss = [];
    el.innerHTML = `<div class="panel start"><h1>${u('Placement test', 'اختبار تحديد المستوى')}</h1><p>${u('At most 25 questions. They get harder or easier with your answers, and the test stops when your level is clear. Leave a question empty when you do not know it: a guess only sends you to the wrong lesson.', '25 سؤالًا على الأكثر. تصعب أو تسهل حسب إجاباتك، ويتوقف الاختبار حين يتضح مستواك. اترك السؤال فارغًا إن لم تعرفه، فالتخمين يرسلك إلى الدرس الخطأ.')}</p><p class="mut">${u('It gives an estimate for this site, not a certificate. It tests grammar, words and writing, not speaking.', 'يعطي تقديرًا لهذا الموقع وليس شهادة. يختبر القواعد والكلمات والكتابة لا التحدث.')}</p><div class="row"><button type="button" class="btn">${u('Start', 'ابدأ')}</button><a class="btn ghost" href="#lesson-a1-1a">${u('I am a complete beginner', 'أنا مبتدئ تمامًا')}</a></div></div>`;
    const end = () => {
      const start = B[Math.min(hi, B.length - 1)][0], lv = TY.levelOf(start.id), all = lo === B.length - 1;
      el.innerHTML = `<section class="quiz result"><h1>${all ? u('You are at the end of the route', 'أنت في نهاية المسار') : `${u('Suggested start: ', 'نقطة البداية المقترحة: ')}${lv.name} ${start.code}`}</h1><p>${all ? u('You passed the second half of C1. Choose any lesson, or take the C1 exam.', 'نجحت في النصف الثاني من C1. اختر أي درس أو قدّم امتحان C1.') : `${TY.t(start.tr)}. ${u(`An estimate after ${asked} questions, not a certificate. If the lesson feels too easy or too hard, move on or go back.`, `تقدير بعد ${asked} سؤالًا وليس شهادة. إن بدا الدرس سهلًا أو صعبًا جدًا فتقدّم أو ارجع.`)}`}</p>
        <div class="row">${all ? '<a class="btn" href="#exams-c1">C1</a>' : `<button type="button" class="btn" data-go="1">${u('Start here', 'ابدأ هنا')}</button>`}<a class="btn ghost" href="#lesson-a1-1a">${u('Start with 1A anyway', 'ابدأ بـ 1A على أي حال')}</a></div>
        ${miss.length ? `<h3>${u('What you missed', 'ما أخطأت فيه')}</h3><ol class="review">${miss.map(r => { const q = r.q, a = q.type === 'choice' ? q.options[q.ok] : TY.t(q.type === 'text' ? (q.gap ? q.gap.replace('___', q.answers[0]) : q.answers[0]) : q.answer); return `<li><div class="prompt sm">${q.prompt}</div><p class="tr"><span class="mut">${u('Answer: ', 'الإجابة: ')}</span>${a}</p>${q.why && q.why[0] ? TY.p(q.why[0], q.why[1]) : ''}</li>`; }).join('')}</ol>` : ''}</section>`;
      const b = el.querySelector('[data-go]'); if (b) b.onclick = () => { S.data.play.from = start.id; S.data.set.level = lv.id; S.save(); location.hash = '#lesson-' + start.id; };
    };
    const block = (b, sure) => {
      el.innerHTML = '<div class="qhost"></div>'; const items = TY.placeItems(b, used);
      Q.run(el.firstChild, { title: u('Placement test', 'اختبار تحديد المستوى'), items, exam: true, dry: true, from: asked, of: 25, done: r => {
        asked += r.n; miss.push(...r.res.filter(x => !x.ok)); const pass = r.ok >= 3;
        if (sure) { if (!pass) hi = b; return end(); }
        if (pass) lo = b; else hi = b;
        /* The step below the wall is checked once more, so that one lucky set does not decide. */
        if (hi - lo <= 1) return lo > 0 && asked + 4 <= 25 ? block(lo, true) : end();
        block((lo + hi) >> 1);
      } });
    };
    el.querySelector('button').onclick = () => block(1);
  };

  /* ---------- Games ---------- */
  const GAMES = TY.GAMES = [
    ['ek', 'Ek Ustası', 'Ending Master', 'أستاذ اللواحق', 'Build the word piece by piece. Listen to the vowels.', 'ركّب الكلمة قطعة قطعة، وانتبه للحركات.', 'path'],
    ['av', 'Kelime Avı', 'Word Hunt', 'صيد الكلمات', 'Find the pairs. Words due today come first.', 'جد الأزواج. كلمات اليوم تأتي أولًا.', 'cards'],
    ['tren', 'Cümle Treni', 'Sentence Train', 'قطار الجملة', 'Put the wagons in order. The verb pulls at the end.', 'رتّب العربات، والفعل في الآخر.', 'grammar'],
    ['hata', 'Hata Dedektifi', 'Mistake Detective', 'محقق الأخطاء', 'One word in the message is wrong. Find it and repair it.', 'كلمة واحدة في الرسالة خطأ. جدها وأصلحها.', 'search'],
    ['kulak', 'Kulak Ver', 'Listen Up', 'أصغِ', 'Listen, then choose or write what you heard.', 'استمع ثم اختر أو اكتب ما سمعته.', 'ear'],
    ['sehir', 'Şehir Macerası', 'City Adventure', 'مغامرة المدينة', 'A story in six chapters: arrive, find a room, shop, eat, visit an office, find work.', 'قصة في ستة فصول: تصل وتجد غرفة وتتسوق وتأكل وتزور دائرة وتجد عملًا.', 'life']
  ];
  V.play = function (el, args) {
    const g = GAMES.find(x => x[0] === args[0]);
    if (g) {
      if (!any() && !args[1] && g[0] !== 'sehir') return firstOpen(el);
      if (g[0] === 'kulak' && !TY.speech.ready()) { el.innerHTML = `<div class="panel start"><h1>${TY.t(g[1])}</h1><p>${u('This device has no Turkish voice, so this game cannot be played here.', 'لا يوجد صوت تركي على هذا الجهاز، فلا يمكن لعب هذه اللعبة هنا.')}</p><a class="btn" href="#play">${u('Other games', 'ألعاب أخرى')}</a></div>`; return; }
      el.innerHTML = `<p class="empty">${u('Loading the game …', 'جارٍ تحميل اللعبة …')}</p>`;
      const f = g[0] === 'sehir' ? ['data/play/story.js', 'js/games/sehir.js'] : ['js/games/arena.js'].concat(g[0] === 'hata' ? ['data/play/cases.js'] : []);
      TY.need(f).then(() => { if (el.isConnected) { if (g[0] === 'sehir') TY.city(el, args.slice(1)); else TY.arena(el, g, args.slice(1)); } }).catch(e => { console.error(e); if (el.isConnected) el.innerHTML = `<p class="empty">${u('The game could not be loaded. Check your connection and try again.', 'تعذّر تحميل اللعبة. تحقق من الاتصال وحاول ثانية.')} <a href="#play">${u('Games', 'الألعاب')}</a></p>`; });
      return;
    }
    const r = G.rank(), B = G.badges(), have = S.data.play.badges, best = S.data.play.best;
    el.innerHTML = `<header class="ph1"><h1>${TY.t('Oyunlar')}</h1><p>${u('Short games of two to four minutes. They use only the lessons you have opened, and every mistake goes into your notebook.', 'ألعاب قصيرة من دقيقتين إلى أربع. تستخدم الدروس التي فتحتها فقط، وكل خطأ يدخل دفترك.')}</p></header>
      <ul class="games">${GAMES.filter(x => x[0] !== 'kulak' || TY.speech.ready()).map(x => `<li><a href="#play-${x[0]}">${TY.icon(x[6])}<b lang="tr">${x[1]}</b><span class="mut">${u(x[2], x[3])}</span><span>${u(x[4], x[5])}</span>${G.on() && best[x[0]] ? `<small>${u('Your best: ', 'أفضل نتيجة لك: ')}<b class="num">${best[x[0]]}</b></small>` : ''}</a></li>`).join('')}</ul>
      ${TY.speech.ready() ? '' : `<p class="mut">${u('“Kulak Ver”, the listening game, is hidden because this device has no Turkish voice.', 'أُخفيت لعبة الاستماع “Kulak Ver” لأن هذا الجهاز لا يحتوي على صوت تركي.')}</p>`}
      ${G.on() ? `<section class="panel gap rankp"><h2>${u('Your rank', 'رتبتك')}</h2><p class="rk big">${TY.icon('medal')}<b lang="tr">${r.r[1]}</b> <span class="mut">${u(r.r[2], r.r[3])}</span></p>${TY.bar(r.pct, u('Way to the next rank', 'الطريق إلى الرتبة التالية'))}<p><span class="num">${r.pts}</span> ${u('points', 'نقطة')}${r.next ? `. ${u('Next: ', 'التالي: ')}<span lang="tr">${r.next[1]}</span>, <span class="num">${r.next[0]}</span>` : ''}</p><p class="mut">${u('A rank shows effort, not a language level. Writing gives 3 points, ordering 2, choosing or pairing 1; a word remembered on its review day adds 3, a repaired mistake 4. The same question counts once a day.', 'الرتبة تعبّر عن الجهد لا عن مستوى لغوي. الكتابة 3 نقاط، والترتيب 2، والاختيار أو المطابقة 1؛ وتذكّر كلمة في يوم مراجعتها يضيف 3، وإصلاح خطأ 4. ويُحسب السؤال نفسه مرة في اليوم.')}</p></section>
      <section class="panel badges"><h2>${u('Badges', 'الأوسمة')} <span class="mut num">${Object.keys(have).length} / ${B.length}</span></h2><ul>${B.map(b => { const n = Math.min(b[5], b[4]()), on = !!have[b[0]]; return `<li class="${on ? 'on' : ''}">${TY.icon(on ? 'medal' : 'star')}<b lang="tr">${b[1]}</b><span>${u(b[2], b[3])}</span><small>${on ? u('Earned', 'حصلت عليه') : `<span class="num" dir="ltr">${n} / ${b[5]}</span>`}</small></li>`; }).join('')}</ul></section>` : ''}`;
  };
})();
