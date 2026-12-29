/* Türkçe Yolu · registry: one namespace, and the functions that data files call. */
window.TY = (function () {
  const TY = { curriculum: [], words: [], wordByKey: Object.create(null), grammar: [], grammarById: Object.create(null), lessons: Object.create(null), exams: {}, build: [], views: {}, plus: {}, scenes: {}, life: [] };

  TY.add = function (level, pack) {
    pack.grammar.forEach(g => { g.level = level; TY.grammar.push(g); TY.grammarById[g.id] = g; });
    pack.lessons.forEach(l => { l.level = level; TY.lessons[l.id] = l; });
    (pack.build || []).forEach(b => TY.build.push({ level, tag: b[0], item: b[1] }));
  };
  TY.vocab = function (level, rows) {
    rows.forEach(r => {
      /* The same spelling twice (yemek: food, to eat) keeps two separate records. */
      const k = level + ':' + (r[9] || r[0]); /* r[9]: an older spelling. Saved cards keep it as their key, and it still counts as right. */
      const w = { key: TY.wordByKey[k] ? k + ' (' + r[3] + ')' : k, level, tr: r[0], en: r[1], ar: r[2], pos: r[3], cat: r[4], lesson: r[5], ex: [r[6], r[7], r[8]] }; if (r[9]) w.old = r[9];
      TY.words.push(w); TY.wordByKey[w.key] = w;
    });
  };
  TY.exam = function (level, pack) { TY.exams[level] = pack; };
  /* The full teaching sequence of one lesson (see docs/LESSON-TEMPLATE.md). It is added to a lesson; it never replaces it. */
  TY.enrich = function (id, pack) {
    /* A question may leave out its rule: then it belongs to pack.tag. */
    const own = x => (Array.isArray(x[1]) && /^[abc]\d-/.test(x[0]) ? x : [pack.tag, x]);
    ['warm', 'guided', 'practice', 'test'].forEach(k => { if (pack[k]) pack[k] = pack[k].map(own); });
    if (pack.intro.notice) pack.intro.notice = pack.intro.notice.map(own);
    pack.rules.forEach(r => { if (r.check) r.check = r.check.map(own); });
    TY.plus[id] = pack;
  };
  /* One conversation of “Turkish in real life”. */
  TY.scenario = function (id, pack) { TY.scenes[id] = pack; };

  /* Lookups */
  TY.level = id => TY.curriculum.find(l => l.id === id);
  TY.ready = () => TY.curriculum.filter(l => l.ready);
  TY.outline = id => { for (const l of TY.curriculum) { const x = l.lessons.find(y => y.id === id); if (x) return x; } };
  TY.levelOf = id => TY.level(id.split('-')[0]);
  TY.unitOf = id => parseInt(id.split('-')[1], 10);
  TY.allLessons = () => TY.curriculum.flatMap(l => l.lessons);
  /* A level can go live in part: `upTo: 6` in curriculum.js opens units 1 to 6 and keeps the rest marked as later. */
  TY.isOpen = id => { const l = TY.levelOf(id); return !!l.ready && TY.unitOf(id) <= (l.upTo || 99); };
  TY.openLessons = lv => lv.lessons.filter(l => TY.isOpen(l.id));
  TY.readyLessons = () => TY.ready().flatMap(TY.openLessons);
  TY.lessonWords = id => TY.words.filter(w => w.lesson === id);
  TY.lessonGrammar = id => TY.grammar.filter(g => g.lesson === id);

  /* ---------- Loading ----------
     Plain script tags, so the site also works from file://. The base (lessons, grammar, words) comes first; the long exercise
     files, exams, conversations and games come when a page needs them, or quietly afterwards on a good connection. */
  TY.v = (typeof document === 'undefined' ? '' : (document.currentScript || {}).src || '').split('?v=')[1] || '';
  const got = {}, here = new Set();
  TY.file = src => got[src] || (got[src] = new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = src + (TY.v ? '?v=' + TY.v : ''); s.async = false;
    s.onload = () => { here.add(src); ok(); };
    s.onerror = () => { delete got[src]; s.remove(); no(new Error(src)); };
    document.head.appendChild(s);
  }));
  TY.need = files => Promise.all(files.map(TY.file));
  TY.has = files => files.every(f => here.has(f));
  const extra = f => /^(plus|exam)/.test(f), base = l => l.files.filter(f => !extra(f)).map(f => `data/${l.id}/${f}.js`);
  const all = () => TY.ready().flatMap(base), plus = id => { const f = 'plus-' + id.split('-')[1]; return TY.level(id.split('-')[0]).files.includes(f) ? [`data/${id.split('-')[0]}/${f}.js`] : []; };
  const sort = () => { const pos = {}; TY.allLessons().forEach((l, i) => { pos[l.id] = i; }); TY.grammar.sort((a, b) => pos[a.lesson] - pos[b.lesson]); };

  /* The files one page needs. Someone who has only touched A1 can start as soon as A1 is here. */
  TY.wants = function (name, args) {
    const early = !/[":](a2|b1|b2|c1)[-:"]/.test(JSON.stringify(TY.store.data)), out = early && (name === 'home' || (name === 'lesson' && args[0] === 'a1')) ? base(TY.level('a1')) : all();
    const lv = TY.level(args[0]), les = args[0] + '-' + args[1];
    if (name === 'lesson' && TY.outline(les)) out.push(...plus(les));
    if (name === 'check' && lv) lv.lessons.filter(l => TY.unitOf(l.id) === +args[1]).forEach(l => out.push(...plus(l.id)));
    if (name === 'exams' && args[1]) out.push(`data/${(lv && lv.ready ? lv : TY.level(TY.store.data.set.level) || TY.ready()[0]).id}/exam.js`);
    if (name === 'life' && TY.life.some(s => s.id === args[0] && s.ready)) out.push(`data/life/${args[0]}.js`);
    if (name === 'play' && args[0] && args[0] !== 'sehir') TY.allLessons().forEach(l => { /* a friend's round can come from any lesson */ if (args[1] || TY.store.opened(l.id)) out.push(...plus(l.id)); });
    return out;
  };

  /* first(): enough for the first page. then(): the whole base is here. */
  TY.load = function (first, then, fail) {
    TY.need(['data/curriculum.js', 'data/life/index.js']).then(() => {
      TY.need(base(TY.level('a1'))).then(sort);
      return first();
    }).then(() => TY.need(all())).then(() => { sort(); TY.full = true; if (then) then(); }).catch(fail);
  };
  /* Everything else, one file at a time while the page is idle. Skipped on slow connections and with data saver on. */
  TY.loadRest = function () {
    const c = navigator.connection || {}; if (c.saveData || /2g|3g/.test(c.effectiveType || '')) return;
    const list = TY.ready().flatMap(l => l.files.filter(extra).map(f => `data/${l.id}/${f}.js`)).concat(TY.life.filter(s => s.ready).map(s => `data/life/${s.id}.js`)), wait = window.requestIdleCallback || (f => setTimeout(f, 60));
    const next = () => { const f = list.shift(); if (f) TY.file(f).then(() => wait(next), () => {}); else TY.rest = true; }; wait(next);
  };
  return TY;
})();
