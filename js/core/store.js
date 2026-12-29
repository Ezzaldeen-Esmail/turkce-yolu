/* Progress. Everything lives in this browser (localStorage); nothing is sent anywhere. */
(function () {
  const TY = window.TY, KEY = 'turkceyolu.v1';
  const fresh = () => ({ v: 1, lessons: {}, words: {}, gram: {}, texts: {}, exams: [], days: {}, log: [], marks: {}, writing: {}, miss: {}, solved: 0, play: { pts: 0, day: '', seen: {}, rounds: {}, daily: '', best: {}, n: {}, badges: {}, check: {}, rate: {}, story: {}, text: 0, onDue: 0, from: '' }, set: { theme: 'auto', meaning: 'both', tr: 'show', goal: 20, rate: 0.85, level: 'a1', game: true, week: 5, sound: false, timer: false } });
  const S = TY.store = { data: fresh(), saved: true, broken: false, KEY };
  let last = null;

  S.load = function () {
    let raw; try { raw = last = localStorage.getItem(KEY); } catch (e) { S.saved = false; return; }
    if (!raw) return;
    try { S.data = merge(JSON.parse(raw)); }
    catch (e) { S.broken = true; try { localStorage.setItem(KEY + '.broken', raw); } catch (x) { /* nothing more can be done */ } }
  };
  /* Another tab saved something newer. */
  S.sync = function () {
    try { const raw = localStorage.getItem(KEY); if (!raw || raw === last) return false; const n = merge(JSON.parse(raw)); /* The same objects stay in use: an open game holds on to them. */ Object.keys(n).forEach(k => { if (k === 'play' || k === 'set') { Object.keys(S.data[k]).forEach(x => delete S.data[k][x]); Object.assign(S.data[k], n[k]); } else S.data[k] = n[k]; }); last = raw; return true; } catch (e) { return false; }
  };
  S.rescue = () => { try { return localStorage.getItem(KEY + '.broken'); } catch (e) { return null; } };
  function merge(d) {
    const f = fresh();
    if (!d || typeof d !== 'object' || d.v !== 1) throw new Error('format');
    /* A saved copy can come from anywhere. Damaged entries are left out, and no text in it can turn into page code. */
    const obj = x => !!x && typeof x === 'object', same = (a, b) => typeof a === typeof b && (!obj(b) || (obj(a) && Array.isArray(a) === Array.isArray(b)));
    const safe = (x, q) => (typeof x === 'string' ? x.replace(q ? /</g : /[<"]/g, '') : Array.isArray(x) ? x.map(y => safe(y, q)) : obj(x) ? Object.fromEntries(Object.entries(x).filter(e => e[0] !== '__proto__').map(e => [e[0].replace(/[<"]/g, ''), safe(e[1], q)])) : x);
    const ROW = ['lessons', 'words', 'gram', 'miss', 'days', 'texts'];
    Object.keys(f).forEach(k => {
      if (!same(d[k], f[k])) return;
      if (k === 'writing') { Object.keys(d[k]).forEach(x => { const t = d[k][x]; if (obj(t) && typeof t.text === 'string') f[k][x.replace(/[<"]/g, '')] = Object.assign({}, t, { checks: Array.isArray(t.checks) ? t.checks : [] }); }); return; }
      const v = safe(d[k], k === 'miss');
      if (k === 'set' || k === 'play') Object.keys(v).forEach(x => { if (!(x in f[k]) || same(v[x], f[k][x])) f[k][x] = v[x]; });
      else if (ROW.includes(k)) Object.keys(v).forEach(x => { if (obj(v[x])) f[k][x] = v[x]; });
      else f[k] = Array.isArray(v) ? v.filter(obj) : v;
    });
    Object.values(f.days).forEach(x => ['a', 'c', 's', 'w', 'l'].forEach(n => { x[n] = +x[n] || 0; }));
    Object.values(f.gram).forEach(g => { g.last = String(g.last || '').replace(/[^01]/g, ''); g.n = +g.n || 0; });
    /* Progress from before the games: one point for every right answer so far. */
    if (!d.play) f.play.pts = Object.values(f.days).reduce((a, x) => a + (x.c || 0), 0);
    const s = f.set, one = (v, list, def) => (list.includes(v) ? v : def); s.level = one(s.level, ['a1', 'a2', 'b1', 'b2', 'c1'], 'a1');
    s.theme = one(s.theme, ['auto', 'light', 'dark'], 'auto');
    s.meaning = one(s.meaning, ['both', 'en', 'ar'], 'both');
    s.tr = one(s.tr, ['show', 'tap', 'hide'], 'show');
    s.goal = one(s.goal, [10, 20, 40, 60], 20);
    s.week = one(s.week, [3, 5, 7], 5);
    s.rate = one(s.rate, [0.6, 0.85, 1], 0.85);
    return f;
  }
  S.save = function () {
    try { last = JSON.stringify(S.data); localStorage.setItem(KEY, last); S.saved = true; } catch (e) { S.saved = false; }
  };
  S.export = () => JSON.stringify(S.data);
  S.import = text => { S.data = merge(JSON.parse(text)); S.save(); };
  S.reset = () => { const set = S.data.set; S.data = fresh(); S.data.set = set; S.save(); };

  /* Daily activity */
  const today = () => (S.data.days[TY.day()] = S.data.days[TY.day()] || { a: 0, c: 0, s: 0, w: 0, l: 0 });
  S.today = () => S.data.days[TY.day()] || { a: 0, c: 0, s: 0, w: 0, l: 0 };
  S.tick = sec => { today().s += sec; S.save(); };
  S.log = (type, ref, extra) => { S.data.log.unshift({ type, ref, extra, ts: Date.now() }); S.data.log.length = Math.min(S.data.log.length, 60); S.save(); };
  /* Days of study in a row. One missed day in any seven is a rest day: it does not count, and it does not break the row. */
  const active = d => !!(S.data.days[d] && S.data.days[d].a > 0);
  S.streak = () => {
    let n = 0, i = active(TY.day()) ? 0 : 1, rest = -99;
    for (;; i++) {
      if (active(TY.addDays(-i))) n++;
      else if (i - rest >= 7 && active(TY.addDays(-i - 1))) rest = i;
      else return n;
    }
  };
  /* Study days in this week, Monday to Sunday. */
  S.week = () => { const w = (new Date().getDay() + 6) % 7; return Array.from({ length: 7 }, (_, i) => (i > w ? null : active(TY.addDays(i - w)))); };

  /* Spaced repetition (docs/REVIEW-SYSTEM.md). Each word and each grammar point has its own interval (iv, days) and ease.
     Right on the due day: 1 day, then 3, then interval x ease. Wrong: back to 1 day, and the ease drops, so hard items return more often.
     Answers before the due day do not lengthen the interval. */
  const STEPS = [0, 1, 3, 7, 14, 30, 60], MAX = 180;
  const start = r => { if (r.ease === undefined) r.ease = r.bad > r.ok ? 2 : 2.3; if (r.iv === undefined) r.iv = r.box ? STEPS[r.box] : 0; return r; };
  function plan(r, ok) {
    start(r);
    if (ok) { r.iv = r.iv < 1 ? 1 : r.iv < 3 ? 3 : Math.min(MAX, Math.round(r.iv * r.ease)); r.ease = Math.min(2.8, +(r.ease + 0.05).toFixed(2)); }
    else { r.iv = 1; r.ease = Math.max(1.3, +(r.ease - 0.2).toFixed(2)); }
    r.due = TY.addDays(r.iv); return r;
  }
  S.plan = plan;
  S.word = k => S.data.words[k];
  S.gradeWord = function (key, ok) {
    const isNew = !(S.data.words[key] && S.data.words[key].box);
    const w = S.data.words[key] = Object.assign({ box: 0, ok: 0, bad: 0 }, S.data.words[key]);
    if (isNew) today().w++;
    if (ok) {
      w.ok++;
      if (isNew || w.due <= TY.day()) { plan(w, true); w.box = Math.min(6, w.box + 1); }
      if (w.box >= 3) w.hard = false;
    } else {
      w.bad++; plan(w, false); w.box = 1; w.known = false;
      if (w.bad >= 2) w.hard = true;
    }
    S.save();
  };
  S.setWord = function (key, status) {
    const w = S.data.words[key] = Object.assign({ box: 0, ok: 0, bad: 0 }, S.data.words[key]);
    w.hard = status === 'hard'; w.known = status === 'learned';
    if (status === 'learned') { w.box = Math.max(4, w.box); w.iv = Math.max(w.iv || 0, STEPS[w.box]); w.due = TY.addDays(w.iv); }
    else if (status === 'new') { delete S.data.words[key]; if (w.fav) S.data.words[key] = { box: 0, ok: 0, bad: 0, fav: true }; }
    else { w.box = 1; w.iv = 1; w.due = TY.day(); }
    S.save();
  };
  S.status = function (key) {
    const w = S.data.words[key];
    if (!w || !w.box) return 'new';
    if (w.hard) return 'hard';
    return w.known || w.box >= 4 ? 'learned' : 'learning';
  };
  S.toggleFav = key => { const w = S.data.words[key] = Object.assign({ box: 0, ok: 0, bad: 0 }, S.data.words[key]); w.fav = !w.fav; S.save(); return w.fav; };
  S.isFav = key => !!(S.data.words[key] && S.data.words[key].fav);
  S.due = () => TY.words.filter(w => { const r = S.data.words[w.key]; return r && r.box && r.due <= TY.day(); });
  S.count = () => { const c = { new: 0, learning: 0, learned: 0, hard: 0, fav: 0 }; TY.words.forEach(w => { c[S.status(w.key)]++; if (S.isFav(w.key)) c.fav++; }); return c; };

  /* Grammar: the last 20 answers for each point */
  S.gradeGrammar = (tag, ok) => { const g = S.data.gram[tag] = S.data.gram[tag] || { last: '', n: 0 }; g.n++; g.last = (g.last + (ok ? '1' : '0')).slice(-20); S.save(); };
  S.grammarScore = tag => { const g = S.data.gram[tag]; return g && g.last.length ? { n: g.last.length, pct: TY.pct(g.last.split('1').length - 1, g.last.length) } : null; };
  S.weak = () => TY.grammar.map(g => ({ g, s: S.grammarScore(g.id) })).filter(x => x.s && x.s.n >= 5 && x.s.pct < 70).sort((a, b) => a.s.pct - b.s.pct);

  /* Grammar comes back too. A set with at least three answers on one point counts as a review: 80% keeps it moving forward. */
  S.reviewGrammar = (tag, ok, n) => {
    const g = S.data.gram[tag]; if (!g || n < 3) return; const pass = ok / n >= 0.8;
    if (!g.due || !pass || g.due <= TY.day()) plan(g, pass); S.save();
  };
  S.dueGrammar = () => TY.grammar.filter(g => { const r = S.data.gram[g.id]; return r && r.due && r.due <= TY.day(); });

  /* Mistake notebook: the question itself, what was answered, and when to try again. Leaves the book after three right answers on three due days. */
  const AGAIN = [1, 3, 7], CAP = 300;
  S.missed = (key, info) => {
    if (!key) return; const m = S.data.miss, o = m[key] || { n: 0 };
    m[key] = Object.assign(o, info, { n: o.n + 1, ok: 0, due: TY.addDays(1), ts: Date.now() });
    const k = Object.keys(m); if (k.length > CAP) k.sort((a, b) => m[a].ts - m[b].ts).slice(0, k.length - CAP).forEach(x => delete m[x]);
    S.save();
  };
  S.gotRight = key => {
    const o = key && S.data.miss[key]; if (!o || o.due > TY.day()) return;
    if (++o.ok >= 3) { delete S.data.miss[key]; S.data.solved++; } else o.due = TY.addDays(AGAIN[o.ok]);
    S.save(); TY.game.bonus(4);
  };
  S.dueMiss = () => Object.keys(S.data.miss).filter(k => S.data.miss[k].due <= TY.day());

  /* q (optional): the question, so that points can follow what was done. */
  S.answer = function (ref, ok, q) {
    const d = today(), w = ref && ref.word && S.data.words[ref.word], due = !!(w && w.box && w.due <= TY.day()); d.a++; if (ok) d.c++;
    if (ok && q) TY.game.earn(q, due);
    if (ref && ref.word) S.gradeWord(ref.word, ok);
    if (ref && ref.grammar) S.gradeGrammar(ref.grammar, ok);
    S.save();
  };

  /* Lessons */
  S.lesson = id => S.data.lessons[id] || {};
  S.touchLesson = id => { const l = S.data.lessons[id] = S.data.lessons[id] || { parts: {} }; l.ts = Date.now(); S.save(); };
  S.part = (id, part) => { S.touchLesson(id); const p = S.data.lessons[id].parts; if (!p[part]) { p[part] = Date.now(); S.save(); } };
  /* Opened by the learner, or placed behind the starting point that the placement test suggested. */
  S.opened = id => { if (S.lesson(id).ts) return true; const f = S.data.play.from; if (!f) return false; const all = TY.allLessons().map(l => l.id); return all.indexOf(id) < all.indexOf(f); };
  S.isDone = id => !!S.lesson(id).done;
  S.setDone = (id, on) => {
    S.touchLesson(id); const l = S.data.lessons[id];
    if (on && !l.done) { l.done = Date.now(); today().l++; S.log('lesson', id); }
    if (!on) delete l.done;
    S.save();
  };
  /* Scores of the practice sets and the test of a full lesson, and what they add up to. */
  S.score = (id, part, pct) => { S.touchLesson(id); const l = S.data.lessons[id], s = l.sc = l.sc || {}; s[part] = { last: pct, best: Math.max(pct, s[part] ? s[part].best : 0) }; S.save(); };
  S.best = (id, part) => { const s = S.lesson(id).sc; return s && s[part] ? s[part].best : null; };
  S.mastery = id => {
    const p = S.lesson(id).parts || {}, tags = TY.lessonGrammar(id).map(g => g.id), b = k => S.best(id, k) || 0, used = ['reading', 'listening', 'speaking', 'writing'].filter(k => p[k]).length;
    const steps = [['learn', !!(p.start && p.grammar && p.words)], ['understand', b('guided') >= 70], ['practise', b('practice') >= 70], ['apply', used >= 3], ['test', b('test') >= 75], ['keep', tags.length > 0 && tags.every(t => (S.data.gram[t] || {}).iv >= 3)]];
    return { steps, n: steps.filter(s => s[1]).length, mastered: steps.every(s => s[1]), used };
  };
  /* Stars: 1 finished, 2 test passed with 75%, 3 every rule still right on a later day. */
  S.stars = id => { if (!S.isDone(id)) return 0; if ((S.best(id, 'test') || 0) < 75) return 1; const t = TY.lessonGrammar(id); return t.length && t.every(g => (S.data.gram[g.id] || {}).iv >= 3) ? 3 : 2; };
  S.unitStars = (lv, n) => { const ls = TY.level(lv).lessons.filter(l => TY.unitOf(l.id) === n); if (!ls.every(l => S.isDone(l.id))) return 0; const c = S.data.play.check[lv + '-' + n]; return !c || c.best < 75 ? 1 : ls.every(l => S.stars(l.id) === 3) ? 3 : 2; };
  S.levelDone = lv => lv.lessons.filter(l => S.isDone(l.id)).length;
  /* The level being studied comes first, then later levels, then anything skipped. */
  S.nextLesson = () => { const all = TY.readyLessons(), open = l => !S.isDone(l.id), fr = S.data.play.from, i = fr && fr.startsWith(S.data.set.level + '-') ? all.findIndex(l => l.id === fr) : all.findIndex(l => l.id.startsWith(S.data.set.level + '-')); return all.slice(Math.max(0, i)).find(open) || all.find(open); };

  /* Reading and listening scores, exams, bookmarks */
  S.text = (kind, id) => S.data.texts[kind + ':' + id];
  S.setText = (kind, id, score, total) => {
    const k = kind + ':' + id, o = S.data.texts[k];
    S.data.texts[k] = { score, total, best: Math.max(o ? o.best : 0, TY.pct(score, total)), ts: Date.now() }; S.log(kind, id, score + '/' + total);
  };
  S.addExam = r => { S.data.exams.unshift(Object.assign({ ts: Date.now() }, r)); S.data.exams.length = Math.min(100, S.data.exams.length); S.log('exam', r.level + '-' + r.type, r.pct + '%'); };
  S.mark = ref => { if (S.data.marks[ref]) delete S.data.marks[ref]; else S.data.marks[ref] = Date.now(); S.save(); return !!S.data.marks[ref]; };
  S.isMarked = ref => !!S.data.marks[ref];

  /* What to do next: due words, then weak grammar, then the open or next lesson */
  S.advice = function () {
    const out = [], due = S.due(), weak = S.weak(), next = S.nextLesson(), t = TY.u, slips = S.dueMiss(), old = S.dueGrammar();
    if (due.length) out.push({ icon: 'cards', title: t(`Review ${due.length} word${due.length > 1 ? 's' : ''}`, `راجع ${due.length} كلمة`), why: t('They are due today. Reviewing now keeps them in memory.', 'حان وقتها اليوم، والمراجعة الآن تثبّتها.'), href: '#vocab-review' });
    if (slips.length) out.push({ icon: 'again', title: t(`Repair ${slips.length} mistake${slips.length > 1 ? 's' : ''}`, `أصلح ${slips.length} من أخطائك`), why: t('Questions you missed before. Try them again today.', 'أسئلة أخطأت فيها سابقًا. جرّبها اليوم من جديد.'), href: '#mistakes' });
    if (old.length) out.push({ icon: 'grammar', title: t('Refresh ', 'أنعش ') + old[0].title, why: t('You learned it some days ago. A few questions keep it alive.', 'تعلمتها قبل أيام، وبضعة أسئلة تثبّتها.'), href: '#mistakes-grammar' });
    if (weak.length) out.push({ icon: 'grammar', title: t('Practise ', 'تدرّب على ') + weak[0].g.title, why: t(`${weak[0].s.pct}% correct in your last ${weak[0].s.n} answers.`, `${weak[0].s.pct}% صحيح في آخر ${weak[0].s.n} إجابات.`), href: '#grammar-' + weak[0].g.id });
    if (next) {
      const started = S.lesson(next.id).ts;
      out.push({ icon: 'path', title: (started ? t('Continue ', 'تابع ') : t('Start ', 'ابدأ ')) + TY.levelOf(next.id).name + ' ' + next.code + ', ' + next.tr, why: t(next.en, next.ar), href: '#lesson-' + next.id });
    }
    TY.ready().forEach(lv => {
      const passed = S.data.exams.some(e => e.level === lv.id && e.type === 'mixed' && e.pct >= 60);
      if (TY.openLessons(lv).every(l => S.isDone(l.id)) && !passed) out.push({ icon: 'exam', title: t(`Take the ${lv.name} mixed exam`, `قدّم امتحان ${lv.name} الشامل`), why: lv.upTo ? t(`You have finished every ${lv.name} lesson that is ready.`, `أنهيت كل دروس ${lv.name} الجاهزة.`) : t('You have finished every lesson of this level.', 'أنهيت كل دروس هذا المستوى.'), href: '#exams-' + lv.id + '-mixed' });
    });
    if (out.length < 3 && S.data.log.length) out.push({ icon: 'practice', title: t('Do a mixed revision', 'مراجعة شاملة'), why: t('Questions from everything you have studied so far.', 'أسئلة من كل ما درسته حتى الآن.'), href: '#practice-revision' });
    return out.slice(0, 4);
  };
})();
