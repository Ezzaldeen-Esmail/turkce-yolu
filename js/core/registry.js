/* Türkçe Yolu · registry: one namespace, and the functions that data files call. */
window.TY = (function () {
  const TY = { curriculum: [], words: [], wordByKey: {}, grammar: [], grammarById: {}, lessons: {}, exams: {}, build: [], views: {}, plus: {}, scenes: {}, life: [] };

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

  /* Loads curriculum.js, then every file of every ready level, in order. Plain script tags, so it also works from file:// */
  TY.load = function (done, fail) {
    const one = src => new Promise((ok, no) => {
      const s = document.createElement('script');
      s.src = src; s.async = false; s.onload = ok; s.onerror = () => no(new Error(src));
      document.head.appendChild(s);
    });
    one('data/curriculum.js')
      .then(() => Promise.all(TY.ready().flatMap(l => l.files.map(f => one('data/' + l.id + '/' + f + '.js')))))
      .then(() => one('data/life/index.js')).then(() => Promise.all(TY.life.filter(s => s.ready).map(s => one('data/life/' + s.id + '.js'))))
      .then(() => {
        /* Load order must not matter for display order. */
        const pos = {}; TY.allLessons().forEach((l, i) => { pos[l.id] = i; });
        TY.grammar.sort((a, b) => pos[a.lesson] - pos[b.lesson]);
        done();
      }).catch(fail);
  };
  return TY;
})();
