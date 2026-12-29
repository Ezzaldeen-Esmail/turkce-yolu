/* The five short games. One frame (score, steps, feedback, result) and one small module for each game.
   A module gives a pool of tasks: { k: unique text, step: 1–3, lesson, ref, raw, type, draw(box, api) }.
   raw is an ordinary exercise item, so a missed task goes into the mistake notebook like any other question. */
(function () {
  const TY = window.TY, u = TY.u, S = TY.store, Q = TY.quiz, G = TY.game, esc = TY.esc;
  const MOD = {}, words = s => s.replace(/[.,!?…:;]+$/g, '').split(/\s+/);

  /* ---------- 1. Ek Ustası: build a word from its endings ---------- */
  const BACK = 'aıou', V = 'aıoueiöü', HI = { a: 'ı', ı: 'ı', o: 'u', u: 'u', e: 'i', i: 'i', ö: 'ü', ü: 'ü' }, last = s => [...s].reverse().find(c => V.includes(c));
  /* Writes an ending pattern (A, I, D, buffer in brackets) for a given stem. */
  const fit = (stem, pat) => { let out = '', p = last(stem); const vow = V.includes(stem.slice(-1)); pat = pat.replace(/^\((.)\)/, (m, c) => ((c === 'I') !== vow ? c : '')); for (const c of pat) { let x = c; if (c === 'A') x = BACK.includes(p) ? 'a' : 'e'; if (c === 'I') x = HI[p]; if (c === 'D') x = 'fstkçşhp'.includes((stem + out).slice(-1)) ? 't' : 'd'; if (V.includes(x)) p = x; out += x; } return out; };
  const pattern = s => '-' + s.replace(/[ae]/g, 'A').replace(/[ıiuü]/g, 'I').replace(/^[dt]/, 'D');
  const NOUNS = [['ev', 'house', 'بيت'], ['okul', 'school', 'مدرسة'], ['park', 'park', 'حديقة'], ['otobüs', 'bus', 'حافلة'], ['sınıf', 'classroom', 'صف'], ['ofis', 'office', 'مكتب'], ['banka', 'bank', 'بنك'], ['köy', 'village', 'قرية'], ['müze', 'museum', 'متحف'], ['masa', 'table', 'طاولة'], ['bahçe', 'garden', 'حديقة البيت'], ['telefon', 'phone', 'هاتف'], ['oda', 'room', 'غرفة'], ['üniversite', 'university', 'جامعة'], ['deniz', 'sea', 'بحر'], ['kapı', 'door', 'باب']];
  const VERBS = [['gel', 'come', 'يأتي'], ['yap', 'do', 'يفعل'], ['bak', 'look', 'ينظر'], ['gör', 'see', 'يرى'], ['koş', 'run', 'يركض'], ['bul', 'find', 'يجد'], ['aç', 'open', 'يفتح'], ['sor', 'ask', 'يسأل'], ['yüz', 'swim', 'يسبح'], ['kes', 'cut', 'يقص'], ['sat', 'sell', 'يبيع'], ['çalış', 'work', 'يعمل']];
  const PL = ['lAr', 'more than one', 'جمع'], IN = ['DA', 'in, at', 'في'], FROM = ['DAn', 'from', 'من'], TO = ['(y)A', 'to', 'إلى'], MY = ['(I)m', 'my', 'ـي'], OUR = ['(I)mIz', 'our', 'ـنا'];
  const PER = [['Im', 'I', 'أنا'], ['sIn', 'you', 'أنتَ'], ['Iz', 'we', 'نحن'], ['sInIz', 'you (siz)', 'أنتم'], ['lAr', 'they', 'هم']], DPER = [['m', 'I', 'أنا'], ['n', 'you', 'أنتَ'], ['k', 'we', 'نحن'], ['nIz', 'you (siz)', 'أنتم'], ['lAr', 'they', 'هم']];
  const NOW = ['Iyor', 'now', 'الآن'], PAST = ['DI', 'past', 'ماضٍ'], TOLD = ['mIş', 'they say', 'يقال'], WILL = ['AcAk', 'future', 'مستقبل'], NOT = ['mA', 'not', 'نفي'];
  const RECIPES = [['a1-1c', 'a1-plural', NOUNS, [[PL]]], ['a1-2a', 'a1-loc', NOUNS, [[IN], [PL, IN]]], ['a1-3a', 'a1-iyor', VERBS, PER.map(p => [NOW, p])], ['a1-3b', 'a1-dat-abl', NOUNS, [[FROM], [TO], [PL, FROM], [PL, TO]]], ['a1-4a', 'a1-poss', NOUNS, [[MY], [OUR], [MY, IN], [PL, MY], [PL, MY, IN], [OUR, FROM], [PL, OUR, FROM]]], ['a1-5b', 'a1-di', VERBS, DPER.map(p => [PAST, p]).concat(DPER.map(p => [NOT, PAST, p]))], ['a2-3a', 'a2-acak', VERBS, [PER[1], PER[3], PER[4]].map(p => [WILL, p])], ['a2-4a', 'a2-mis', VERBS, PER.map(p => [TOLD, p]).concat(PER.map(p => [NOT, TOLD, p]))]];
  const variants = r => { const flip = m => r.replace(/[aeıiuüoö]/g, c => m[c] || c), a = [flip({ a: 'e', e: 'a', ı: 'i', i: 'ı', u: 'ü', ü: 'u' }), flip({ ı: 'u', u: 'ı', i: 'ü', ü: 'i' }), flip({ a: 'e', e: 'a', ı: 'ü', u: 'i', i: 'u', ü: 'ı' })], t = { d: 't', t: 'd', c: 'ç', ç: 'c' }[r[0]]; if (t) a.unshift(t + r.slice(1), t + a[0].slice(1)); if (!/[aeıiuüoö]/.test(r)) a.push('i' + r, 'u' + r); return [...new Set(a)].filter(x => x !== r); };
  MOD.ek = {
    plan: [3, 4, 3],
    pool(open) {
      const out = [], add = (lesson, tag, pcs, en, ar) => { const w = pcs.map(p => p[0]).join(''), n = pcs.length - 1; out.push({ k: 'ek:' + w + ':' + pcs.length, step: Math.min(3, n), lesson, ref: { grammar: tag }, type: 'order', raw: ['build', pcs[0][0] + pcs.slice(1).map(p => ' / ' + pattern(p[0])).join(''), w, en, ar], pcs, en, ar, draw: drawEk }); };
      TY.allLessons().forEach(l => { if (!open(l.id) || !TY.plus[l.id]) return; const P = TY.plus[l.id]; P.rules.forEach(r => (r.parts || []).forEach(p => { const x = p[0]; if (x.length < 2 || x.length > 6 || x.slice(1).some(y => y[1] === 's' || y[1] === 'q' || /\s|değil/.test(y[0])) || /\s/.test(x[0][0])) return; add(l.id, P.tag, x.map(y => [y[0], y[2], y[3]]), p[1], p[2]); })); });
      RECIPES.forEach(([lesson, tag, stems, list]) => { if (!open(lesson)) return; tag = TY.grammarById[tag] ? tag : TY.plus[lesson].tag; stems.forEach(st => list.forEach(rc => { let w = st[0]; const pcs = [[st[0], st[1], st[2]]].concat(rc.map(r => { const f = fit(w, r[0]); w += f; return [f, r[1], r[2]]; })); add(lesson, tag, pcs, pcs.map(p => p[1]).join(' + '), pcs.map(p => p[2]).join(' + ')); })); });
      const seen = new Set(); return out.filter(x => !seen.has(x.k) && seen.add(x.k));
    }
  };
  function drawEk(box, api) {
    const T = this, need = T.pcs.slice(1), tiles = need.map(p => p[0]);
    need.forEach(p => { let n = T.step === 3 ? 1 : 2; variants(p[0]).forEach(v => { if (n && !tiles.includes(v)) { tiles.push(v); n--; } }); });
    const order = TY.shuffle(tiles.map((t, i) => i)); let put = [];
    const draw = () => { box.innerHTML = `<div class="task">${TY.m('Build this word', 'ركّب هذه الكلمة')}</div><div class="prompt">${TY.m(T.en, T.ar)}</div>
      <div class="rail" dir="ltr"><span class="pc root"><b lang="tr">${esc(T.pcs[0][0])}</b><small>${TY.m(T.pcs[0][1], T.pcs[0][2])}</small></span>${need.map((p, i) => `<button type="button" class="pc slot${put[i] !== undefined ? ' full' : ''}" data-i="${i}" ${put[i] === undefined ? 'disabled' : ''}><b lang="tr">${put[i] !== undefined ? esc(tiles[put[i]]) : '…'}</b><small>${TY.m(p[1], p[2])}</small></button>`).join('')}</div>
      <div class="bank">${order.map(i => `<button type="button" class="chip" data-t="${i}" lang="tr" ${put.includes(i) ? 'disabled' : ''}>${esc(tiles[i])}</button>`).join('')}</div>`; };
    box.onclick = e => {
      const b = e.target.closest('[data-t],[data-i]'); if (!b || api.over()) return;
      if (b.dataset.i) { put = put.slice(0, +b.dataset.i); return draw(); }
      put.push(+b.dataset.t); draw(); if (put.length < need.length) { const f = box.querySelector('.bank .chip:not([disabled])'); if (f) f.focus({ preventScroll: true }); return; }
      const got = put.map(i => tiles[i]), j = got.findIndex((g, i) => g !== need[i][0]);
      if (j < 0) return api.submit(true);
      const stem = T.pcs.slice(0, j + 1).map(p => p[0]).join(''), said = need.some((p, i) => i > j && p[0] === got[j]) ? [['This ending belongs further back. Follow the order of the labels.', 'هذه اللاحقة مكانها أبعد. اتبع ترتيب البطاقات.']] : Q.ending(stem, got[j], need[j][0]) || [[`After “${stem}” this piece does not fit. Say it aloud and listen to the last vowel.`, `بعد \u200e“${stem}”\u200e لا تناسب هذه القطعة. انطقها وانتبه لآخر حركة.`]];
      if (api.submit(false, said)) { put = put.slice(0, j); draw(); }
    };
    draw(); api.right = () => `<span lang="tr">${esc(T.pcs.map(p => p[0]).join(''))}</span> <span class="mut" dir="ltr">${esc(T.pcs.map(p => p[0]).join(' + '))}</span>`;
  }

  /* ---------- 2. Kelime Avı: three boards of pairs ---------- */
  const gap = w => { const t = w.ex[0].split(' '), i = t.findIndex(x => TY.norm(x) === TY.norm(w.tr)); return i < 0 || t.length < 3 ? null : t.map((x, j) => (j === i ? '___' + (x.match(/[.,!?…]+$/) || [''])[0] : x)).join(' '); };
  MOD.av = {
    n: 15,
    pool: open => TY.words.filter(w => open(w.lesson)).map(w => ({ k: 'av:' + w.key, lesson: w.lesson, word: w.key, w })),
    filter(list) { const en = new Set(), ar = new Set(), tr = new Set(); return list.filter(x => !en.has(x.w.en) && !ar.has(x.w.ar) && !tr.has(TY.lower(x.w.tr)) && en.add(x.w.en) && ar.add(x.w.ar) && tr.add(TY.lower(x.w.tr))); },
    build(list) { const g = list.filter(x => gap(x.w)).slice(0, 6), rest = list.filter(x => !g.includes(x)), n = list.length; const a = rest.slice(0, Math.min(4, Math.ceil(n / 3))), b = rest.slice(a.length); if (b.length < 2) { a.push(...b); b.length = 0; } return [[a, 1, false], [b, 2, false], [g, 3, true]].filter(x => x[0].length > 1).map(x => ({ step: x[1], set: x[0], gaps: x[2], type: 'match', draw: drawAv })); }
  };
  function drawAv(box, api) {
    const T = this, L = TY.shuffle(T.set.map((x, i) => i)), R = TY.shuffle(L), wrong = new Set(); let a = null, b = null, found = 0;
    const cell = (i, s) => { const w = T.set[i].w; return s === 'l' ? (T.gaps ? TY.t(gap(w)) : TY.t(w.tr)) : T.gaps ? TY.t(w.tr) : TY.m(w.en, w.ar); };
    box.innerHTML = `<div class="task">${T.gaps ? TY.m('Which word completes which sentence?', 'أي كلمة تكمل أي جملة؟') : TY.m('Match each word with its meaning', 'صل كل كلمة بمعناها')}</div><div class="match${T.gaps ? ' wideL' : ''}">${[[L, 'l'], [R, 'r']].map(c => `<div class="mcol">${c[0].map(i => `<button type="button" class="opt" data-s="${c[1]}" data-j="${i}" aria-pressed="false">${cell(i, c[1])}</button>`).join('')}</div>`).join('')}</div>`;
    box.onclick = e => {
      const x = e.target.closest('.opt'); if (!x || x.disabled || api.over()) return; box.querySelectorAll('.bad').forEach(y => y.classList.remove('bad'));
      box.querySelectorAll(`[data-s=${x.dataset.s}]`).forEach(y => y.setAttribute('aria-pressed', y === x)); if (x.dataset.s === 'l') a = +x.dataset.j; else b = +x.dataset.j; if (a === null || b === null) return;
      const la = box.querySelector(`[data-s=l][data-j="${a}"]`), rb = box.querySelector(`[data-s=r][data-j="${b}"]`);
      if (a === b) { [la, rb].forEach(y => { y.classList.add('good'); y.disabled = true; }); api.word(T.set[a], !wrong.has(a)); if (++found === T.set.length) api.board(wrong.size); }
      else { wrong.add(a); [la, rb].forEach(y => y.classList.add('bad')); G.sound(false); }
      [la, rb].forEach(y => y.setAttribute('aria-pressed', false)); a = b = null;
    };
  }

  /* ---------- 3. Cümle Treni: words in order ---------- */
  MOD.tren = {
    plan: [3, 4, 3],
    pool(open) {
      const out = [], seen = new Set(), add = (lesson, tag, tr, en, ar) => { const n = words(tr).length; if (n < 3 || n > 9 || seen.has(tr) || /^[—“(]|[.!?…:].+|[()—“”/]/.test(tr.replace(/[.!?…]+$/, ''))) return; seen.add(tr); out.push({ k: 'tr:' + tr, step: n < 5 ? 1 : n < 7 ? 2 : 3, lesson, ref: { grammar: tag }, type: 'order', raw: ['order', tr, en, ar], draw: drawTren }); };
      TY.grammar.forEach(g => { if (open(g.lesson)) g.items.forEach(i => { if (i[0] === 'order') add(g.lesson, g.id, i[1], i[2], i[3]); }); });
      TY.allLessons().forEach(l => { const P = TY.plus[l.id]; if (!P || !open(l.id)) return; P.graded.forEach(g => { if (!g.talk) g.ex.forEach(x => add(l.id, P.tag, x[0], x[1], x[2])); }); });
      return out;
    }
  };
  function drawTren(box, api) {
    const T = this, W = words(T.raw[1]).map(w => w.replace(/,$/, '')), mark = (T.raw[1].match(/[.!?…]+$/) || [''])[0]; let bank = TY.shuffle(W.map((w, i) => i)), line = [], told = false; if (bank.every((x, i) => x === i)) bank.reverse();
    const draw = () => { box.innerHTML = `<div class="task">${TY.m('Put the wagons in order', 'رتّب العربات')}</div><div class="prompt">${TY.m(T.raw[2], T.raw[3])}</div><div class="track" dir="ltr">${line.map((i, p) => `<button type="button" class="wagon${p === W.length - 1 ? ' loco' : ''}" data-p="${p}" lang="tr">${esc(W[i])}${p === W.length - 1 ? mark : ''}</button>`).join('')}${line.length < W.length ? `<span class="ph">${u('Tap the next word', 'اضغط على الكلمة التالية')}</span>` : ''}</div><div class="bank">${bank.map(i => `<button type="button" class="chip" data-t="${i}" lang="tr" ${line.includes(i) ? 'disabled' : ''}>${esc(W[i])}</button>`).join('')}</div>`; };
    box.onclick = e => {
      const b = e.target.closest('[data-t],[data-p]'); if (!b || api.over()) return; if (b.dataset.p) { line.splice(+b.dataset.p, 1); return draw(); }
      line.push(+b.dataset.t); draw(); if (line.length < W.length) { const f = box.querySelector('.bank .chip:not([disabled])'); if (f) f.focus({ preventScroll: true }); return; }
      const got = line.map(i => TY.norm(W[i])), want = W.map(TY.norm); if (got.join(' ') === want.join(' ')) return api.submit(true);
      const end = got[got.length - 1] === want[want.length - 1];
      /* Turkish allows other orders for emphasis. With the last wagon right, the first try costs nothing. */
      if (end && !told) { told = true; api.note([['The end of the train is right. Turkish can move words for emphasis, but we want the neutral order. Try again; this one was free.', 'نهاية القطار صحيحة. يمكن في التركية تحريك الكلمات للتأكيد، لكننا نريد الترتيب المعتاد. حاول ثانية دون خسارة.']]); line = []; return draw(); }
      if (api.submit(false, [end ? ['Time and place usually come early, the most important word right before the verb.', 'الزمان والمكان يأتيان مبكرًا عادةً، وأهم كلمة قبل الفعل مباشرة.'] : ['The last wagon is the verb, or the word that says what something is. In a question, mı / mi comes right after it.', 'العربة الأخيرة هي الفعل، أو الكلمة التي تصف الشيء. وفي السؤال تأتي mı / mi بعدها مباشرة.']])) { line = []; draw(); }
    };
    draw(); api.right = () => TY.t(T.raw[1]);
  }

  /* ---------- 4. Hata Dedektifi: find the wrong word, then repair it ---------- */
  const toks = s => s.split(/\s+/).filter(Boolean), bare = t => t.replace(/^[“"(]+|[.,!?…:;”")]+$/g, '');
  const KIND = { msg: ['Message', 'رسالة'], sign: ['Sign', 'لافتة'], mail: ['E-mail', 'بريد إلكتروني'], note: ['Note', 'ملاحظة'] };
  MOD.hata = {
    plan: [3, 3, 2],
    pool(open) {
      const out = [], seen = new Set();
      const add = (lesson, tag, bad, goods, en, ar, x) => { if (/[()/]|\.\.\./.test(bad) || seen.has(bad)) return; const a = toks(bad), g = goods.filter(s => toks(s).length === a.length); if (a.length < 3 || !g.length || g.length !== goods.length) return; const at = g.map(s => { const b = toks(s), d = a.map((t, i) => (TY.norm(bare(t)) !== TY.norm(bare(b[i])) ? i : -1)).filter(i => i >= 0); return d.length === 1 ? d[0] : -1; }); if (at[0] < 0 || at.some(i => i !== at[0])) return; seen.add(bad);
        out.push(Object.assign({ k: 'ha:' + bad, step: a.length < 5 ? 1 : 2, lesson, ref: { grammar: tag }, type: 'text', raw: ['fix', bad, goods.join('|'), en, ar], at: at[0], want: [...new Set(g.map(s => bare(toks(s)[at[0]])))], draw: drawHata }, x)); };
      TY.grammar.forEach(g => { if (!open(g.lesson)) return; g.items.forEach(i => { if (i[0] === 'fix') add(g.lesson, g.id, i[1], i[2].split('|'), i[3], i[4]); }); g.mistakes.forEach(m => add(g.lesson, g.id, m[0], [m[1]], m[2], m[3])); });
      TY.allLessons().forEach(l => { const P = TY.plus[l.id]; if (P && open(l.id)) P.practice.concat(P.test).forEach(x => { if (x[1][0] === 'fix') add(l.id, x[0], x[1][1], x[1][2].split('|'), x[1][3], x[1][4]); }); });
      TY.cases.forEach(c => { if (!open(c[0])) return; const m = c[3].match(/\{([^}]+)\}/), p = m[1].split('|'), put = w => c[3].replace(m[0], w); add(c[0], TY.plus[c[0]].tag, put(p[0]), p.slice(1).map(put), c[4], c[5], { step: 3, kind: c[1], who: c[2] }); });
      return out;
    }
  };
  function drawHata(box, api) {
    const T = this, W = toks(T.raw[1]); let found = false;
    const draw = () => { box.innerHTML = `<div class="task">${found ? TY.m('Now write this word correctly', 'اكتب الآن هذه الكلمة صحيحة') : TY.m('One word is wrong. Tap it', 'كلمة واحدة خطأ. اضغط عليها')}</div><div class="paper ${T.kind || 'plain'}">${T.kind ? `<header>${u(KIND[T.kind][0], KIND[T.kind][1])}${T.who ? `: <b lang="tr">${esc(T.who)}</b>` : ''}</header>` : ''}<p lang="tr" dir="ltr">${W.map((w, i) => `<button type="button" class="wd${found && i === T.at ? ' hit' : ''}" data-w="${i}" ${found ? 'disabled' : ''}>${esc(w)}</button>`).join(' ')}</p></div>${found ? `<form class="typing"><input type="text" lang="tr" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(bare(W[T.at]))}" aria-label="${u('The right word', 'الكلمة الصحيحة')}">${TY.letters()}<div class="row end"><button class="btn">${u('Repair', 'أصلح')}</button></div></form>` : ''}`; if (found) { const f = box.querySelector('input'); if (matchMedia('(hover:hover)').matches) f.focus(); } };
    box.onclick = e => { const b = e.target.closest('[data-w]'); if (!b || api.over() || found) return; if (+b.dataset.w === T.at) { found = true; G.sound(true); return draw(); } if (api.submit(false, [[`“${bare(W[b.dataset.w])}” is fine. Look at the endings again.`, `\u200e“${bare(W[b.dataset.w])}”\u200e صحيحة. انظر إلى اللواحق ثانية.`]])) b.disabled = true; };
    box.onsubmit = e => { e.preventDefault(); if (api.over()) return; const v = box.querySelector('input').value; if (!v.trim()) return; if (T.want.some(w => TY.norm(w) === TY.norm(v))) return api.submit(true); const near = T.want.some(w => TY.fold(w) === TY.fold(v)); api.submit(false, [near ? ['Only the Turkish letters are different: ı and i, ş and s, ğ and g, ö and o, ü and u, ç and c.', 'الفرق في الحروف التركية فقط: ‏ı و i، ‏ş و s، ‏ğ و g، ‏ö و o، ‏ü و u، ‏ç و c.'] : [T.raw[3], T.raw[4]]]); };
    draw(); api.right = () => TY.t(T.raw[2].split('|')[0]);
  }

  /* ---------- 5. Kulak Ver: listen, choose, write ---------- */
  const dist = (a, b) => { let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(n[j - 1] + 1, p[j] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = n; } return p[b.length]; };
  MOD.kulak = {
    plan: [3, 4, 3],
    pool(open) {
      const out = [], ws = TY.words.filter(w => open(w.lesson) && !/[…().]/.test(w.tr) && w.tr.length > 2);
      ws.forEach(w => { out.push({ k: 'ka:' + w.key, step: 1, lesson: w.lesson, word: w.key, w, ws, type: 'choice', draw: drawKulak }); if (w.tr.length < 14) out.push({ k: 'kb:' + w.key, step: 2, lesson: w.lesson, word: w.key, w, type: 'text', draw: drawKulak }); });
      TY.allLessons().forEach(l => { const P = TY.plus[l.id]; if (P && open(l.id)) P.dictation.forEach(d => !out.some(x => x.k === 'kc:' + d[0]) && out.push({ k: 'kc:' + d[0], step: 3, lesson: l.id, ref: { grammar: P.tag }, raw: ['dict', d[0], d[1], d[2]], type: 'text', draw: drawKulak })); });
      return out;
    }
  };
  function drawKulak(box, api) {
    const T = this, text = T.w ? T.w.tr : T.raw[1], play = `<button type="button" class="btn big" data-say="${esc(text)}">${TY.icon('say')}${u('Play', 'شغّل')}</button>`;
    const near = T.step === 1 ? T.ws.filter(x => TY.lower(x.tr) !== TY.lower(text)).map(x => [dist(TY.lower(x.tr), TY.lower(text)), x.tr]).sort((a, b) => a[0] - b[0]).slice(0, 8) : [];
    const o = T.step === 1 ? TY.shuffle([text, ...TY.sample([...new Set(near.map(x => x[1]))].slice(0, 5), 3)]) : [];
    box.innerHTML = `<div class="task">${T.step === 1 ? TY.m('Which word do you hear?', 'أي كلمة تسمع؟') : T.step === 2 ? TY.m('Write the word you hear', 'اكتب الكلمة التي تسمعها') : TY.m('Write the sentence you hear', 'اكتب الجملة التي تسمعها')}</div><div class="hear">${play}</div>${T.step === 1 ? `<div class="opts">${o.map(x => `<button type="button" class="opt" data-o="${esc(x)}">${TY.t(x)}</button>`).join('')}</div>` : `<form class="typing"><input type="text" class="${T.step === 3 ? 'wide' : ''}" lang="tr" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${u('Your answer', 'إجابتك')}">${TY.letters()}<div class="row end"><button class="btn">${u('Check', 'تحقّق')}</button></div></form>`}`;
    box.onclick = e => { const b = e.target.closest('[data-o]'); if (!b || b.disabled || api.over()) return; if (b.dataset.o === text) return api.submit(true); if (api.submit(false, [['Listen once more, slowly. Which sound is different?', 'استمع مرة أخرى ببطء. أي صوت مختلف؟']])) { b.disabled = true; b.classList.add('bad'); } };
    box.onsubmit = e => { e.preventDefault(); if (api.over()) return; const v = box.querySelector('input').value; if (!v.trim()) return; if (TY.norm(v) === TY.norm(text)) return api.submit(true); api.submit(false, [TY.fold(v) === TY.fold(text) ? ['Only the Turkish letters are different. Listen for ı or i, s or ş.', 'الفرق في الحروف التركية فقط. انتبه إلى ı أو i، ‏s أو ş.'] : ['Not yet. Play it again and write piece by piece.', 'ليس بعد. شغّلها ثانية واكتب جزءًا جزءًا.']]); };
    setTimeout(() => { if (box.isConnected) TY.speech.say(text); }, 250); api.right = () => TY.t(text);
  }
  TY.gameMods = MOD;

  /* ---------- Choosing tasks: due and weak first, then newer lessons, a little chance, three steps ---------- */
  function pick(mod, pool) {
    const pos = {}; TY.allLessons().forEach((l, i) => { pos[l.id] = i; }); const top = Math.max(0, ...pool.map(x => pos[x.lesson])); const m = {};
    const sc = x => { const k = x.word || (x.ref && x.ref.grammar); m[k] = m[k] === undefined ? TY.urgency(x.lesson, x.word ? null : k, x.word) : m[k]; return m[k] + Math.random() * 2 + (top - pos[x.lesson] < 6 ? 1.5 : 0); };
    let l = pool.map(x => [sc(x), x]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
    if (mod.build) return (mod.filter ? mod.filter(l) : l).slice(0, mod.n);
    const out = [], per = {}, take = (f, n) => l.forEach(x => { const t = x.word || x.ref.grammar; if (n > 0 && !out.includes(x) && f(x) && (per[t] || 0) < 3 && !out.some(y => y.word && y.word === x.word)) { out.push(x); per[t] = (per[t] || 0) + 1; n--; } });
    mod.plan.forEach((n, i) => take(x => x.step === i + 1, n)); const all = mod.plan.reduce((a, b) => a + b, 0); take(() => true, all - out.length); if (out.length < all) l.forEach(x => { if (out.length < all && !out.includes(x) && !out.some(y => y.word && y.word === x.word)) out.push(x); });
    return out.sort((a, b) => a.step - b.step);
  }

  /* ---------- The frame ---------- */
  TY.arena = function (el, g, args) {
    const id = g[0], mod = MOD[id], P = S.data.play, title = g[1], friend = args[0] ? { ids: args[0].split('.'), score: +args[1] || 0 } : null;
    const pool = mod.pool(friend ? () => true : l => S.opened(l)); let list;
    if (friend) { const by = {}; pool.forEach(x => { by[G.hash(x.k)] = x; }); list = friend.ids.map(h => by[h]).filter(Boolean); } else list = pick(mod, pool);
    if (list.length < 4) { el.innerHTML = `<div class="panel start"><h1>${TY.t(title)}</h1><p>${friend ? u('These questions are no longer on the site. Play a new round instead.', 'لم تعد هذه الأسئلة في الموقع. العب جولة جديدة.') : u('This game needs a little more material. Open one or two more lessons first.', 'تحتاج هذه اللعبة إلى مادة أكثر قليلًا. افتح درسًا أو درسين أولًا.')}</p><div class="row"><a class="btn" href="#path">${u('To the lessons', 'إلى الدروس')}</a><a class="btn ghost" href="#play">${u('Other games', 'ألعاب أخرى')}</a></div></div>`; return; }
    if (friend) { el.innerHTML = `<div class="panel start"><h1>${TY.t(title)}</h1><p>${u(`A friend sends you this round${friend.score ? ` and scored ${friend.score}` : ''}. You get the same questions.`, `أرسل لك صديق هذه الجولة${friend.score ? ` ونتيجته ${friend.score}` : ''}. ستحصل على الأسئلة نفسها.`)}</p><p class="mut">${u('It may use lessons you have not opened yet.', 'قد تتضمن دروسًا لم تفتحها بعد.')}</p><button type="button" class="btn">${u('Play', 'العب')}</button></div>`; el.querySelector('button').onclick = () => round(list); } else round(list);

    function round(list, again) {
      const T = mod.build ? mod.build(list) : list, n = T.length, res = []; let i = 0, score = 0, tick = 0;
      const max = mod.build ? T.reduce((a, t) => a + t.set.length * 10 * t.step, 0) : T.reduce((a, t) => a + 10 * t.step, 0);
      const record = (t, ok, t0) => { const ref = t.word ? { word: t.word } : t.ref, q = { ref, raw: t.raw, type: t.type || 'match', t0, pk: t.k, f: 1 }, key = t.word ? 'w:' + t.word : Q.key(q); S.answer(ref, ok, mod.build ? Object.assign(q, { type: 'pair' }) : q); if (ok) S.gotRight(key); else S.missed(key, { t: ref.grammar, w: ref.word, it: ref.word ? undefined : t.raw, g: '' }); };
      function show() {
        const t = T[i], t0 = Date.now(); let miss = false, over = false; clearInterval(tick); TY.speech.stop();
        el.innerHTML = `<section class="quiz arena" aria-live="polite"><header class="qhead"><h1 class="qt" lang="tr">${title}</h1><span>${u('Step', 'المرحلة')} <b class="num">${t.step}</b> / 3</span><span class="num pts">${score}</span></header>${TY.bar(TY.pct(i, n), u('Progress', 'التقدم'))}${S.data.set.timer ? '<div class="clock" aria-hidden="true"><i></i></div>' : ''}<div class="qbody gbox"></div><div class="fb" hidden></div><div class="row end qact"></div></section>`;
        const box = el.querySelector('.gbox'), fb = el.querySelector('.fb'), act = el.querySelector('.qact');
        const say = (kind, head, list, extra) => { fb.className = 'fb ' + kind; fb.innerHTML = `<strong>${kind === 'good' ? TY.icon('check') : ''}${head}</strong>${extra || ''}${(list || []).map(x => TY.p(x[0], x[1])).join('')}`; fb.hidden = false; };
        const close = () => { over = true; clearInterval(tick); el.querySelector('.pts').textContent = score; box.querySelectorAll('button:not([data-say]),input').forEach(x => { x.disabled = true; }); act.innerHTML = `<button type="button" class="btn">${i + 1 < n ? u('Next', 'التالي') : u('See the result', 'عرض النتيجة')}</button>`; act.firstChild.onclick = () => { i++; if (i < n) { show(); el.scrollIntoView({ block: 'start' }); } else end(); }; act.firstChild.focus({ preventScroll: true }); fb.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
        const meaning = () => (t.w ? [[t.w.en, t.w.ar]] : t.raw && t.raw[3] && t.raw[0] !== 'order' && t.raw[0] !== 'build' ? [[t.raw[t.raw[0] === 'dict' ? 2 : 3], t.raw[t.raw[0] === 'dict' ? 3 : 4]]] : []);
        const api = {
          over: () => over, right: () => '',
          note: l => say('hint', u('Nearly', 'اقتربت'), l),
          /* Returns true when the learner may try again. */
          submit(ok, said) {
            if (over) return false; G.sound(ok);
            if (!miss) { record(t, ok, t0); res.push({ t, ok, said }); }
            if (ok) { score += miss ? 4 * t.step : 10 * t.step; say('good', miss ? u('Correct on the second try', 'صحيح في المحاولة الثانية') : u('Correct', 'صحيح'), meaning(), `<p class="tr big">${api.right()}</p>`); close(); return false; }
            if (!miss) { miss = true; say('hint', u('Not yet. Try once more', 'ليس بعد. حاول مرة أخرى'), said); return true; }
            say('bad', u('The answer', 'الإجابة'), (said || []).concat(meaning().filter(m => !(said || []).some(s => s[0] === m[0]))), `<p class="tr big">${api.right()}</p>`); close(); return false;
          },
          word(x, ok) { record(x, ok, t0); res.push({ t: x, ok }); if (ok) score += 10 * t.step; G.sound(true); el.querySelector('.pts').textContent = score; },
          board(w) { say(w ? 'hint' : 'good', w ? u('Board finished', 'انتهت اللوحة') : u('No mistake', 'دون أخطاء'), w ? [['The words you missed come back tomorrow.', 'الكلمات التي أخطأت فيها تعود غدًا.']] : []); close(); }
        };
        t.draw(box, api);
        if (S.data.set.timer) { const secs = mod.build ? 60 : 30, bar = el.querySelector('.clock i'); tick = setInterval(() => { if (!el.isConnected) return clearInterval(tick); const left = secs - (Date.now() - t0) / 1000; bar.style.width = Math.max(0, 100 * left / secs) + '%'; if (left > 0) return; clearInterval(tick); if (over) return; if (mod.build) { t.set.forEach(x => { if (!res.some(r => r.t === x)) { record(x, false, t0); res.push({ t: x, ok: false }); } }); say('bad', u('Time is up', 'انتهى الوقت'), []); return close(); } if (!miss) { record(t, false, t0); res.push({ t, ok: false }); } miss = true; say('bad', u('Time is up', 'انتهى الوقت'), meaning(), `<p class="tr big">${api.right()}</p>`); close(); }, 200); }
      }
      function end() {
        clearInterval(tick); const ok = res.filter(r => r.ok).length, bad = res.filter(r => !r.ok), old = P.best[id] || 0, best = !again && score > old;
        if (!again) { P.n[id] = (P.n[id] || 0) + 1; if (best) P.best[id] = score; S.log('practice', title, `${ok} / ${res.length}`); }
        const link = location.href.split('#')[0] + `#play-${id}-${list.map(x => G.hash(x.k)).join('.')}-${score}`;
        const row = r => { const t = r.t; return t.w ? `<p class="tr big">${TY.t(t.w.tr)} ${TY.say(t.w.tr)}</p>${TY.p(t.w.en, t.w.ar)}<p class="tr">${TY.t(t.w.ex[0])}</p>` : `<p class="tr big">${TY.t(t.raw[0] === 'order' || t.raw[0] === 'dict' ? t.raw[1] : t.raw[2].split('|')[0])}</p>${t.raw[0] === 'fix' ? `<p><s lang="tr">${esc(t.raw[1])}</s></p>` : ''}${TY.p(t.raw[t.raw[0] === 'order' || t.raw[0] === 'dict' ? 2 : 3], t.raw[t.raw[0] === 'order' || t.raw[0] === 'dict' ? 3 : 4])}${(r.said || []).filter(s => s[0] !== t.raw[3]).map(s => TY.p(s[0], s[1])).join('')}`; };
        el.innerHTML = `<section class="quiz result arena"><h2 lang="tr">${title}</h2><p class="score"><b class="num">${score}</b> <span>${u(`of ${max}. ${ok} of ${res.length} right at the first try.`, `من ${max}. ${ok} من ${res.length} صحيحة من المحاولة الأولى.`)}</span></p>
          ${friend && !again && friend.score ? `<p class="pass">${score > friend.score ? u(`You beat your friend’s ${friend.score}.`, `تفوقت على نتيجة صديقك ${friend.score}.`) : score === friend.score ? u('The same score as your friend.', 'النتيجة نفسها كصديقك.') : u(`Your friend has ${friend.score}. Repair the mistakes and try again.`, `نتيجة صديقك ${friend.score}. أصلح الأخطاء وحاول ثانية.`)}</p>` : G.on() && best && old ? `<p class="pass">${u(`A new personal best. Before: ${old}.`, `أفضل نتيجة لك حتى الآن. السابقة: ${old}.`)}</p>` : ''}
          ${bad.length ? `<h3>${u('Look at these again', 'انظر إلى هذه ثانية')}</h3><ol class="review">${bad.map(r => `<li>${row(r)}</li>`).join('')}</ol><p class="mut">${u('They are in your mistake notebook and come back tomorrow.', 'هي الآن في دفتر أخطائك وتعود غدًا.')}</p>` : `<p>${u('Everything was right.', 'كل شيء صحيح.')}</p>`}
          <div class="row">${bad.length > (mod.build ? 1 : 0) ? `<button type="button" class="btn" data-g="bad">${u('Repeat the mistakes', 'أعد الأخطاء')}</button>` : ''}<button type="button" class="btn ${bad.length ? 'ghost' : ''}" data-g="new">${u('New round', 'جولة جديدة')}</button><button type="button" class="btn ghost" data-g="send">${TY.icon('share')}${u('Challenge a friend', 'تحدَّ صديقًا')}</button><a class="btn ghost" href="#play">${u('All games', 'كل الألعاب')}</a></div></section>`;
        S.save(); G.check(); el.scrollIntoView({ block: 'start' });
        el.querySelector('.result').onclick = e => { const b = e.target.closest('[data-g]'); if (!b) return; if (b.dataset.g === 'bad') return round(bad.map(r => r.t), true); if (b.dataset.g === 'new') { if (friend) { location.hash = '#play-' + id; return; } return TY.arena(el, g, []); } share(link, title, score); };
      }
      show();
    }
  };
  function share(link, title, score) {
    const text = u(`Türkçe Yolu, ${title}: I scored ${score}. Can you beat it?`, `‏Türkçe Yolu، ‏${title}: نتيجتي ${score}. هل تتفوق عليها؟`);
    TY.dialog(`<h2>${u('Challenge a friend', 'تحدَّ صديقًا')}</h2><p>${u('This link opens the same questions and shows your score. It contains nothing else about you.', 'يفتح هذا الرابط الأسئلة نفسها ويعرض نتيجتك، ولا يحتوي على أي شيء آخر عنك.')}</p><input type="text" readonly dir="ltr" value="${esc(link)}" aria-label="${u('Link', 'الرابط')}"><p class="mut sent" role="status"></p><div class="row"><button type="button" class="btn" data-c="copy">${u('Copy the link', 'انسخ الرابط')}</button>${navigator.share ? `<button type="button" class="btn ghost" data-c="share">${u('Send', 'أرسل')}</button>` : ''}</div>`);
    const d = document.querySelector('dialog.dlg:last-of-type'), f = d.querySelector('input');
    d.addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; if (b.dataset.c === 'share') { navigator.share({ title: 'Türkçe Yolu', text, url: link }).catch(() => {}); return; } f.select(); const done = () => { d.querySelector('.sent').textContent = u('Copied.', 'نُسخ.'); }; if (navigator.clipboard) navigator.clipboard.writeText(text + ' ' + link).then(done, () => { document.execCommand('copy'); done(); }); else { document.execCommand('copy'); done(); } });
  }
})();
