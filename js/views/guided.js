/* The full teaching sequence of a lesson: start, rule cards, words in use, practice, read aloud, writing checks, review. Content: TY.enrich(). */
(function () {
  const TY = window.TY, u = TY.u, S = TY.store, Q = TY.quiz, G = TY.guided = {};
  const ROLE = { s: ['word', 'الكلمة'], p: ['plural', 'جمع'], o: ['owner', 'ملكية'], n: ['link', 'وصل'], c: ['place', 'مكان'], e: ['person', 'شخص'], q: ['question', 'سؤال'], t: ['time', 'زمن'], x: ['not', 'نفي'] };
  const items = list => list.map(x => Q.from(x[1], TY.grammarById[x[0]] ? { grammar: x[0] } : {}));

  /* ---------- Small shared pieces ---------- */
  /* ev + de: every piece carries its role in words, not only in colour. */
  TY.parts = (ps, en, ar) => `<div class="parts"><div class="pw" dir="ltr">${ps.map(p => `<span class="pt r-${p[1]}"><b lang="tr">${TY.esc(p[0])}</b><small>${u(ROLE[p[1]][0], ROLE[p[1]][1])}</small><i>${TY.m(p[2], p[3])}</i></span>`).join('<span class="plus" aria-hidden="true">+</span>')}</div>
    <p class="tr sum">${TY.t(ps.map(p => p[0]).join(''))} ${TY.say(ps.map(p => p[0]).join(''))}</p>${en ? `<div class="mut">${TY.m(en, ar)}</div>` : ''}</div>`;
  const exs = list => `<ul class="exs">${list.map(e => `<li><p class="tr">${TY.t(e[0])} ${TY.say(e[0].replace(/^— /, ''))}</p>${TY.p(e[1], e[2])}</li>`).join('')}</ul>`;

  /* Translations: visible, one at a time, or off. The choice is remembered. */
  TY.dialogue = function (el, lines) {
    const M = [['show', 'Shown', 'ظاهرة'], ['tap', 'On tap', 'عند الضغط'], ['hide', 'Off', 'مخفية']];
    const draw = () => {
      const m = S.data.set.tr;
      el.innerHTML = `<div class="tseg" role="group" aria-label="${u('Translations', 'الترجمة')}"><span class="mut">${u('Translations', 'الترجمة')}</span>${M.map(x => `<button type="button" data-m="${x[0]}" aria-pressed="${x[0] === m}">${u(x[1], x[2])}</button>`).join('')}</div>
        <ol class="lines dlg-l">${lines.map((l, i) => `<li><b>${TY.esc(l[0])}</b><div><p class="tr">${TY.t(l[1])} ${TY.say(l[1])}</p>${m === 'hide' ? '' : m === 'show' ? TY.p(l[2], l[3]) : `<button type="button" class="lnk" data-l="${i}">${u('Translation', 'الترجمة')}</button>`}</div></li>`).join('')}</ol>`;
    };
    el.onclick = e => { const b = e.target.closest('[data-m],[data-l]'); if (!b) return; if (b.dataset.m) { S.data.set.tr = b.dataset.m; S.save(); draw(); el.querySelector(`[data-m=${b.dataset.m}]`).focus(); } else { const l = lines[b.dataset.l]; b.outerHTML = TY.p(l[2], l[3]); } };
    draw();
  };

  /* One question inside a page: tap, read why, try again. */
  G.check = function (host, list, done) {
    let left = list.length;
    items(list).forEach(q => {
      const box = document.createElement('div'); box.className = 'ck'; host.appendChild(box); let first = true;
      const o = q.fixed ? q.options.map((x, j) => j) : TY.shuffle(q.options.map((x, j) => j)); q.orig = o;
      box.innerHTML = `<div class="task">${TY.m(q.task ? q.task[0] : 'Quick check', q.task ? q.task[1] : 'سؤال سريع')}</div><div class="prompt">${q.prompt}</div><div class="opts in">${o.map(j => `<button type="button" class="opt" data-j="${j}">${q.options[j]}</button>`).join('')}</div><div class="fb" aria-live="polite" hidden></div>`;
      const fb = box.querySelector('.fb');
      box.onclick = e => {
        const b = e.target.closest('[data-j]'); if (!b || b.disabled) return; const j = +b.dataset.j, ok = j === q.ok;
        if (first) { S.answer(q.ref, ok); if (ok) S.gotRight(Q.key(q)); else S.missed(Q.key(q), { t: q.ref.grammar, it: q.raw, g: q.texts[j] }); first = false; }
        fb.hidden = false; b.classList.add(ok ? 'good' : 'bad'); b.disabled = true;
        if (ok) { box.querySelectorAll('.opt').forEach(x => { x.disabled = true; }); fb.className = 'fb good'; fb.innerHTML = `<strong>${TY.icon('check')}${u('Correct', 'صحيح')}</strong>${TY.p(q.why[0], q.why[1])}`; if (!--left && done) done(); }
        else { const rs = Q.reasons(q, o.indexOf(j)), h = q.x.hint && (Array.isArray(q.x.hint[0]) ? q.x.hint[0] : q.x.hint); fb.className = 'fb hint'; fb.innerHTML = `<strong>${u('Not yet. Try once more', 'ليس بعد. حاول مرة أخرى')}</strong>${rs.length ? rs.map(r => TY.p(r[0], r[1])).join('') : h ? TY.p(h[0], h[1]) : ''}`; }
      };
    });
  };

  /* Choose an ending for a word and see at once why it fits or not. No score. spec: a list of words (-DA), or { ends, words: [[word, ending]], sep } */
  function builder(host, spec) {
    let i = 0; const da = Array.isArray(spec), VO = 'aıoueiöü', last = w => [...Q.stem(w)].reverse().find(c => VO.includes(c)), sep = !da && spec.sep ? ' ' : '';
    const words = da ? spec.map(w => [w, ('fstkçşhp'.includes(w.slice(-1)) ? 't' : 'd') + ('aıou'.includes(last(w)) ? 'a' : 'e')]) : spec.words, ends = da ? ['da', 'de', 'ta', 'te'] : spec.ends;
    const draw = () => {
      host.innerHTML = `<div class="builder"><h3>${u('Build the word', 'ركّب الكلمة')}</h3><div class="row">${words.map((x, j) => `<button type="button" class="chip" lang="tr" data-w="${j}" aria-pressed="${j === i}">${x[0]}</button>`).join('')}</div>
        <p class="bw" dir="ltr" lang="tr"><b>${words[i][0]}</b><span>${sep}…</span></p><div class="row">${ends.map(x => `<button type="button" class="btn ghost" lang="tr" dir="ltr" data-e="${x}">${sep ? '' : '-'}${x}</button>`).join('')}</div><div class="fb" aria-live="polite" hidden></div></div>`;
    };
    host.onclick = e => {
      const b = e.target.closest('[data-w],[data-e]'); if (!b) return; if (b.dataset.w) { i = +b.dataset.w; draw(); return host.querySelector(`[data-w="${i}"]`).focus(); }
      const [w, r] = words[i], g = b.dataset.e, ok = r === g, fb = host.querySelector('.fb'), full = w + sep + r; host.querySelector('.bw').innerHTML = `<b>${w}</b><span class="${ok ? 'ok' : 'no'}">${sep}${g}</span>`;
      const vow = [...r].find(c => VO.includes(c)), end = w.slice(-1), hard = r[0] === 't', v = last(w), odd = 'ae'.includes(vow) && 'aıou'.includes(v) !== (vow === 'a');
      const why = odd ? [`${w} is an exception: learn it as one word.`, `\u200e${w}\u200e استثناء، فاحفظها كما هي.`] : da ? [`Vowel: the last one asks for ${vow}. Consonant: ${end} is ${hard ? 'hard, so t' : 'not hard, so d'}.`, `الحركة: الأخيرة تطلب ${vow}. الحرف: ${end} ${hard ? 'مهموس فنكتب t' : 'ليس مهموسًا فنكتب d'}.`] : [`The last vowel is ${v}, so the ending has ${vow}.`, `آخر حركة هي ${v}، لذلك تأخذ اللاحقة ${vow}.`];
      fb.hidden = false; fb.className = 'fb ' + (ok ? 'good' : 'hint');
      fb.innerHTML = ok ? `<strong>${TY.icon('check')}${TY.t(full)} ${TY.say(full)}</strong>${TY.p(why[0], why[1])}` : (Q.ending(w, g, r) || []).map(x => TY.p(x[0], x[1])).join('');
    };
    draw();
  }

  /* ---------- 1 Start ---------- */
  G.start = function (el, P) {
    el.innerHTML = `<section class="panel gap"><h2>${u('After this lesson you can', 'بعد هذا الدرس تستطيع')}</h2><ul class="goals">${P.can.map(c => `<li>${TY.m(c[0], c[1])}</li>`).join('')}</ul></section>
      ${P.warm ? `<section class="panel gap"><h2>${u('Do you remember?', 'هل تتذكر؟')}</h2><p class="mut">${u('A few questions from earlier lessons. You need them today.', 'بضعة أسئلة من دروس سابقة تحتاج إليها اليوم.')}</p><div class="warm qbox"><button type="button" class="btn">${u('Warm up', 'ابدأ الإحماء')}</button></div></section>` : ''}
      <section class="panel gap"><h2>${TY.t(P.intro.title)}</h2><div class="mut two2">${TY.m(P.intro.en, P.intro.ar)}</div>${TY.original()}<div class="scene">${TY.m(P.intro.scene[0], P.intro.scene[1])}</div><div class="dl"></div><h3>${u('What did you notice?', 'ماذا لاحظت؟')}</h3><div class="nt"></div></section>`;
    TY.dialogue(el.querySelector('.dl'), P.intro.lines); G.check(el.querySelector('.nt'), P.intro.notice);
    const w = el.querySelector('.warm'); if (w) w.firstChild.onclick = () => Q.run(w, { title: u('Warm-up', 'إحماء'), items: items(P.warm), test: true });
  };

  /* ---------- 2 The rule, one idea at a time ---------- */
  G.grammar = function (el, P, id, seen) {
    let at = seen ? P.rules.length : 1; const n = P.rules.length;
    el.innerHTML = '<div class="rules"></div><div class="row more"></div><div class="rest"></div>';
    const list = el.querySelector('.rules'), more = el.querySelector('.more'), rest = el.querySelector('.rest');
    const card = (r, i) => {
      const c = document.createElement('article'); c.className = 'panel gap rule'; c.tabIndex = -1;
      c.innerHTML = `<p class="mut num">${i + 1} / ${n}</p><h2>${u(r.h[0], r.h[1])}</h2>${r.p.map(x => TY.p(x[0], x[1])).join('')}${r.parts ? `<div class="partset">${r.parts.map(p => TY.parts(p[0], p[1], p[2])).join('')}</div>` : ''}${r.pair ? `<div class="pair">${r.pair.map(p => `<div><p class="tr big">${TY.t(p[0])}</p>${TY.p(p[1], p[2])}</div>`).join('')}</div>` : ''}${r.table ? TY.table(r.table) : ''}<div class="bd"></div><div class="cks"></div>`;
      list.appendChild(c); if (r.build) builder(c.querySelector('.bd'), r.build); if (r.check) G.check(c.querySelector('.cks'), r.check); return c;
    };
    const tail = () => {
      more.innerHTML = '';
      rest.innerHTML = `<section class="panel gap"><h2>${u('From short to long', 'من القصير إلى الطويل')}</h2><p class="mut">${u('Cover the translation, say what the sentence means, then check.', 'غطِّ الترجمة وقل معنى الجملة ثم تحقق.')}</p>${P.graded.map(g => `<h3>${u(g.h[0], g.h[1])}</h3>${exs(g.ex)}`).join('')}</section>
        ${P.later ? `<section class="panel gap"><h2>${u('One phrase from later', 'عبارة من درس لاحق')}</h2>${TY.p(P.later[0], P.later[1])}${TY.parts(P.later[2])}</section>` : ''}
        <section class="panel gap"><h2>${u('Mistakes to watch for', 'أخطاء انتبه لها')}</h2><p class="mut">${u('Each sentence is wrong. Say the right one first, then look.', 'كل جملة فيها خطأ. قل الصحيح أولًا ثم انظر.')}</p><ul class="mist slips">${P.slips.map((s, i) => `<li><p><s lang="tr" dir="ltr">${TY.esc(s.bad)}</s> <span class="tag">${u({ ar: 'Arabic speakers', en: 'English speakers', all: 'Everybody', later: 'Look ahead: ' + s.at }[s.who], { ar: 'متحدثو العربية', en: 'متحدثو الإنجليزية', all: 'الجميع', later: 'نظرة إلى ' + s.at }[s.who])}</span></p><button type="button" class="lnk" data-s="${i}">${u('Show the right sentence', 'أظهر الجملة الصحيحة')}</button></li>`).join('')}</ul></section>
        <details class="panel gap prep"><summary>${u('The rules on one page', 'القواعد في صفحة واحدة')}</summary>${TY.lessonGrammar(id).map(g => `<h2 class="sp">${TY.t(g.title)} ${TY.markBtn(g.id)}</h2>${TY.grammarBody(g)}`).join('')}</details>`;
      rest.onclick = e => { const b = e.target.closest('[data-s]'); if (!b) return; const s = P.slips[b.dataset.s]; b.outerHTML = `<p><b class="tr">${TY.t(s.good)}</b> ${TY.say(s.good)}</p>${TY.p(s.why[0], s.why[1])}`; };
    };
    const foot = () => { if (at >= n) return tail(); more.innerHTML = `<button type="button" class="btn">${u(`Next idea (${at + 1} of ${n})`, `الفكرة التالية (${at + 1} من ${n})`)}</button>`; more.firstChild.onclick = () => { const c = card(P.rules[at], at); at++; foot(); c.scrollIntoView({ block: 'start', behavior: 'smooth' }); c.focus({ preventScroll: true }); }; };
    P.rules.slice(0, at).forEach(card); foot();
  };

  /* ---------- 3 Words in use ---------- */
  G.words = P => `<h2>${u('Words you will use today', 'كلمات تستخدمها اليوم')}</h2><p class="mut">${P.coreNote ? u(P.coreNote[0], P.coreNote[1]) : u('Learn each word with its place form and one partner word.', 'تعلّم كل كلمة مع صيغة المكان ومع كلمة ترافقها.')}</p>
    ${P.core.map(c => `<section class="panel gap"><h3 class="first">${u(c.h[0], c.h[1])}</h3><ul class="core">${c.w.map(x => { const w = TY.wordByKey['a1:' + x[0]] || TY.words.find(y => y.tr === x[0]); return w ? `<li><div class="row"><b class="tr big">${TY.t(w.tr)}</b>${TY.say(w.tr)}${TY.favBtn(w.key)}<span class="mut">${TY.posName(w.pos)}</span></div><div class="mean2">${TY.m(w.en, w.ar)}</div>${x[1].concat(x[2]).map(f => `<p class="tr">${TY.t(f[0])}</p>${TY.p(f[1], f[2])}`).join('')}<p class="tr exl">${TY.t(w.ex[0])} ${TY.say(w.ex[0])}</p>${TY.p(w.ex[1], w.ex[2])}</li>` : ''; }).join('')}</ul></section>`).join('')}
    ${P.extra ? `<section class="panel gap"><h3 class="first">${u('Small words you will also meet', 'كلمات صغيرة ستصادفها أيضًا')}</h3><ul class="exs two">${P.extra.map(w => `<li><p class="tr">${TY.t(w[0])} ${TY.say(w[0])}</p>${TY.p(w[1], w[2])}</li>`).join('')}</ul></section>` : ''}`;

  /* ---------- 4 Practice: first with help, then alone ---------- */
  G.practice = function (el, P, id) {
    const b1 = S.best(id, 'guided'), b2 = S.best(id, 'practice'), pool = P.guided.concat(P.practice), sc = v => (v === null ? '' : `<span class="mut num">${u('Best', 'الأفضل')} ${v}%</span>`);
    el.innerHTML = `<section class="panel gap"><h2>${u('With help', 'مع مساعدة')}</h2><p>${u(`${P.guided.length} questions with hints. A hint asks you something; it does not give the answer.`, `${P.guided.length} أسئلة مع تلميحات. التلميح يسألك ولا يعطيك الجواب.`)}</p><div class="row"><button type="button" class="btn" data-p="guided">${u('Start', 'ابدأ')}</button>${sc(b1)}</div></section>
      <section class="panel gap"><h2>${u('On your own', 'وحدك')}</h2><p>${u(`${P.practice.length} questions without hints. You write more and choose less.`, `${P.practice.length} سؤالًا دون تلميحات. تكتب أكثر وتختار أقل.`)}</p><div class="row"><button type="button" class="btn ${b1 === null ? 'ghost' : ''}" data-p="practice">${u('Start', 'ابدأ')}</button>${sc(b2)}</div></section>
      <section class="panel gap"><h2>${u('More questions', 'أسئلة إضافية')}</h2><p>${u('A mixed set on the same rules, different each time.', 'مجموعة متنوعة على القواعد نفسها، تختلف كل مرة.')}</p><button type="button" class="btn ghost" data-p="more">${u('Start', 'ابدأ')}</button></section>`;
    el.onclick = e => {
      const b = e.target.closest('[data-p]'); if (!b) return; el.onclick = null; const k = b.dataset.p;
      const run = () => Q.run(el, { title: { guided: u('With help', 'مع مساعدة'), practice: u('On your own', 'وحدك'), more: u('More questions', 'أسئلة إضافية') }[k], coach: k === 'guided', pool, again: run, back: [`#lesson-${id}-practice`, u('Back to the practice page', 'العودة إلى صفحة التدريب')], items: k === 'more' ? TY.sample(Q.grammarItems(g => g.lesson === id), 10).map(x => x.q()) : items(P[k]),
        done: r => { S.log('practice', TY.outline(id).tr, r.pct + '%'); if (k !== 'more') S.score(id, k, r.pct); if (S.best(id, 'guided') !== null && S.best(id, 'practice') !== null) S.part(id, 'practice'); },
        verdict: r => (k === 'more' ? '' : `<p>${r.pct >= 70 ? (k === 'guided' ? u('Good. Now try the set without help.', 'جيد. جرّب الآن المجموعة دون مساعدة.') : u('This step is secure. Go on to the texts.', 'أتقنت هذه الخطوة. انتقل إلى النصوص.')) : u('Read the rule cards of the points below, then do the set again. 70% makes this step secure.', 'اقرأ بطاقات القاعدة للنقاط أدناه ثم أعد المجموعة. تُعدّ الخطوة متقنة عند 70%.')}</p>`) });
      run();
    };
  };
  G.testItems = (P, id) => [...items(P.test), ...Q.vocabMix(TY.sample(G.sets(P, id).filter(s => !s.opt).flatMap(s => s.words), 6))];
  /* A long word list in sittings: each set runs from one word to another. opt: not needed for the test. */
  G.sets = (P, id) => { const ws = TY.lessonWords(id); return P.sets ? P.sets.map(s => { const a = ws.findIndex(w => w.tr === s.from), b = ws.findIndex(w => w.tr === s.to); return Object.assign({ words: ws.slice(a, b + 1) }, s); }) : [{ words: ws }]; };

  /* ---------- Listening: dictation. Reading: summary ---------- */
  G.dictation = function (el, P) {
    el.innerHTML = `<section class="panel gap"><h2>${u('Write what you hear', 'اكتب ما تسمعه')}</h2>${TY.speech.ready() ? `<p class="mut">${u('Computer speech, not a recording. Play each sentence as often as you like.', 'صوت آلي وليس تسجيلًا. شغّل كل جملة كما تشاء.')}</p><div class="qbox"><button type="button" class="btn">${u('Start', 'ابدأ')}</button></div>` : `<p>${u('This device has no Turkish voice, so the dictation cannot be played. Ask someone to read you three sentences of the dialogue, or open the site on a device with a Turkish voice.', 'لا يوجد صوت تركي على هذا الجهاز، فلا يمكن تشغيل الإملاء. اطلب من شخص أن يقرأ لك ثلاث جمل من الحوار أو افتح الموقع على جهاز فيه صوت تركي.')}</p>`}</section>`;
    const b = el.querySelector('.qbox'); if (b) b.firstChild.onclick = () => Q.run(b, { title: u('Dictation', 'إملاء'), items: P.dictation.map(d => Q.from(['dict', d[0], d[1], d[2]])), test: true });
  };
  G.summary = function (el, P) {
    el.innerHTML = `<section class="panel gap"><h2>${u('Say it in your own words', 'قلها بكلماتك')}</h2>${TY.p(P.summary.task[0], P.summary.task[1])}<div class="typing"><textarea rows="3" lang="tr" dir="ltr" spellcheck="false" aria-label="${u('Your summary', 'ملخصك')}"></textarea>${TY.letters()}</div><div class="mb"><button type="button" class="btn ghost">${u('Compare with a model', 'قارن بنموذج')}</button></div></section>`;
    el.querySelector('.mb button').onclick = () => { if (!el.querySelector('textarea').value.trim()) return TY.toast(u('Write your two sentences first.', 'اكتب جملتيك أولًا.')); el.querySelector('.mb').innerHTML = `<p class="tr modeltext">${TY.t(P.summary.model)}</p>`; };
  };

  /* ---------- Speaking: read aloud and the real-life task ---------- */
  const SR = () => window.SpeechRecognition || window.webkitSpeechRecognition;
  let agreed = false;
  TY.aloud = function (el, list) {
    el.innerHTML = `<h2>${u('Read aloud', 'اقرأ بصوت عالٍ')}</h2><p class="mut">${SR() ? u('Listen, then speak. The browser writes down what it understood, and you see which words differ. This is not a score of your accent.', 'استمع ثم تكلم. يكتب المتصفح ما فهمه فترى الكلمات المختلفة. هذا ليس تقييمًا لنطقك.') : u('Listen, repeat aloud, and decide for yourself. This browser cannot write down speech.', 'استمع وكرر بصوت عالٍ واحكم بنفسك. هذا المتصفح لا يستطيع كتابة الكلام.')}</p>
      <ul class="aloud">${list.map((s, i) => `<li><p class="tr big">${TY.t(s)} ${TY.say(s)}</p>${SR() ? `<button type="button" class="btn ghost sm" data-i="${i}">${TY.icon('mic')}<span>${u('Speak', 'تكلّم')}</span></button>` : `<div class="row"><button type="button" class="btn ghost sm" data-self="1">${u('It was easy', 'كانت سهلة')}</button><button type="button" class="btn ghost sm" data-self="0">${u('I will repeat it', 'سأعيدها')}</button></div>`}<div class="heard" aria-live="polite"></div></li>`).join('')}</ul>`;
    let rec = null;
    el.onclick = async e => {
      const b = e.target.closest('[data-i],[data-self]'); if (!b) return; const out = b.closest('li').querySelector('.heard');
      if (b.dataset.self) { out.innerHTML = `<p class="mut">${b.dataset.self === '1' ? u('Good. Say it once more without looking.', 'جيد. قلها مرة أخرى دون النظر.') : u('Play it slowly, say it word by word, then in one breath.', 'شغّلها ببطء وقلها كلمة كلمة ثم دفعة واحدة.')}</p>`; return; }
      if (rec) { rec.stop(); return; }
      if (!agreed) { const v = await TY.dialog(`<h2>${u('Before you use the microphone', 'قبل استخدام الميكروفون')}</h2><p>${u('Your browser turns speech into text. Some browsers, Chrome for example, send the sound to their maker’s servers for this. This site itself stores and sends nothing.', 'يحوّل متصفحك الكلام إلى نص. بعض المتصفحات، مثل Chrome، ترسل الصوت إلى خوادم الشركة المصنّعة لهذا الغرض. الموقع نفسه لا يخزّن شيئًا ولا يرسله.')}</p>`, [['n', u('Not now', 'ليس الآن')], ['y', u('Use the microphone', 'استخدم الميكروفون'), 'main']]); if (v !== 'y') return; agreed = true; }
      TY.speech.stop(); const want = list[b.dataset.i], lab = b.querySelector('span'), r = rec = new (SR())(); let got = false;
      r.lang = 'tr-TR'; r.interimResults = false; r.maxAlternatives = 1; lab.textContent = u('Listening… tap to stop', 'يستمع… اضغط للإيقاف');
      r.onresult = ev => { got = true; out.innerHTML = G.compare(want, ev.results[0][0].transcript); };
      r.onerror = ev => { got = true; out.innerHTML = `<p class="mut">${ev.error === 'not-allowed' ? u('The microphone is blocked. Allow it in the browser settings, or practise without it.', 'الميكروفون محظور. اسمح به في إعدادات المتصفح أو تدرّب دونه.') : ev.error === 'no-speech' ? u('Nothing was heard. Speak a little closer to the microphone.', 'لم يُسمع شيء. اقترب قليلًا من الميكروفون.') : u('Speech could not be read just now. Repeat aloud and compare with the voice.', 'تعذّرت قراءة الكلام الآن. كرر بصوت عالٍ وقارن بالصوت.')}</p>`; };
      r.onend = () => { rec = null; lab.textContent = u('Speak again', 'تكلّم مرة أخرى'); if (!got) out.innerHTML = `<p class="mut">${u('Nothing was heard. Try again.', 'لم يُسمع شيء. حاول مرة أخرى.')}</p>`; };
      try { r.start(); } catch (x) { rec = null; }
    };
  };
  /* Words of the sentence that the transcript does not contain, in order (longest common subsequence). */
  G.compare = function (want, heard) {
    const A = want.split(/\s+/), a = A.map(TY.norm), b = TY.norm(heard).split(' '), L = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? 1 + L[i + 1][j + 1] : Math.max(L[i + 1][j], L[i][j + 1]);
    const hit = []; for (let i = 0, j = 0; i < a.length && j < b.length;) { if (a[i] === b[j]) { hit[i] = 1; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
    const miss = A.filter((w, i) => !hit[i]);
    return `<p>${u('The browser understood: ', 'فهم المتصفح: ')}${TY.t(heard)}</p>${miss.length ? `<p>${u('Different or missing: ', 'مختلف أو ناقص: ')}${miss.map(w => `<mark lang="tr">${TY.esc(w.replace(/[.,?!]/g, ''))}</mark>`).join(' ')}</p><p class="mut">${u('It may be your pronunciation, the microphone or the browser. Listen again and repeat.', 'قد يكون السبب نطقك أو الميكروفون أو المتصفح. استمع مرة أخرى وكرر.')}</p>` : `<p class="ok">${u('All words were understood.', 'فُهمت كل الكلمات.')}</p>`}`;
  };
  G.mission = function (el, P) {
    const M = P.mission;
    el.innerHTML = `<section class="panel gap"><h2>${u(M.title[0], M.title[1])}</h2>${TY.p(M.task[0], M.task[1])}<ol class="steps5">${M.steps.map(s => `<li>${TY.p(s[0], s[1])}</li>`).join('')}</ol><button type="button" class="btn ghost">${u('Show how somebody else said it', 'أظهر كيف قالها شخص آخر')}</button></section><section class="panel gap al"></section>`;
    el.querySelector('.btn').onclick = e => { e.target.outerHTML = `<p class="tr modeltext">${TY.t(M.model)}</p>`; }; TY.aloud(el.querySelector('.al'), P.aloud);
  };

  /* ---------- Writing: only what a rule can really decide ---------- */
  const NUM = 'iki üç dört beş altı yedi sekiz dokuz on yirmi otuz kırk elli yüz'.split(' ');
  const LANDS = 'türkiye suriye ürdün mısır lübnan irak filistin kuveyt katar umman yemen libya tunus fas cezayir sudan bahreyn iran pakistan malezya somali kore çin istanbul ankara izmir bursa'.split(' ');
  const HI = { a: 'ı', ı: 'ı', o: 'u', u: 'u', e: 'i', i: 'i', ö: 'ü', ü: 'ü' };
  TY.autoCheck = function (text, rule) {
    const known = new Set(TY.words.map(w => TY.lower(w.tr))), raw = text.split(/\s+/).filter(Boolean), T = raw.map(t => t.replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, '')), low = T.map(TY.lower), out = { n: T.filter(Boolean).length, loc: [], bad: [] };
    const first = i => i === 0 || (/[.!?]$/.test(raw[i - 1]) && !/^\p{Lu}\.$/u.test(raw[i - 1])), da = !rule || rule.need.some(n => n[0] === 'loc'), lastV = s => [...s].reverse().find(c => HI[c]);
    low.forEach((t, i) => {
      if (!t) return;
      if (first(i) && /^\p{Ll}/u.test(T[i])) out.bad.push([T[i], `Start the sentence with a capital: ${T[i][0].toLocaleUpperCase('tr-TR')}.`, `ابدأ الجملة بحرف كبير: ${T[i][0].toLocaleUpperCase('tr-TR')}.`]);
      if (/^I(stanbul|zmir|ran|spanya|talya|ngiliz|ngiltere|lkbahar|yi)/.test(T[i])) out.bad.push([T[i], 'The capital of i keeps its dot: İ.', 'يحتفظ حرف i الكبير بنقطته: ‏İ.']);
      if (/l[ae]r$/.test(t) && i && NUM.includes(low[i - 1]) && known.has(t.replace(/l[ae]r$/, ''))) out.bad.push([T[i - 1] + ' ' + T[i], 'After a number the noun has no -lAr.', 'بعد العدد يبقى الاسم مفردًا دون ‎-lAr.']);
      if (/^m[ıiuü]$/.test(t) && i && lastV(low[i - 1]) && low[i - 1] !== 'saat' && HI[lastV(low[i - 1])] !== t[1]) out.bad.push([T[i - 1] + ' ' + T[i], `The last vowel is ${lastV(low[i - 1])}, so write m${HI[lastV(low[i - 1])]}.`, `آخر حركة هي ${lastV(low[i - 1])}، فاكتب m${HI[lastV(low[i - 1])]}.`]);
      let k = t.match(/^(.{2,}?)m[ıiuü]$/u); if (k && /\?/.test(raw[i]) && known.has(k[1]) && !known.has(t)) out.bad.push([T[i], 'Write the question word mI separately.', 'اكتب أداة السؤال mI منفصلة.']);
      k = t.match(/^(.{2,}?)[’']?l([ıiuü])(y[ıiuü]m)?$/u); if (k && LANDS.includes(k[1]) && HI[lastV(k[1])] !== k[2]) out.bad.push([T[i], `The last vowel is ${lastV(k[1])}, so -l${HI[lastV(k[1])]}.`, `آخر حركة هي ${lastV(k[1])}، إذن ‎-l${HI[lastV(k[1])]}.`]);
      const m = da && t.match(/^(.{2,}?)(’|')?([dt][ae])$/u); if (!m) return;
      if (!m[2] && (/[’']/.test(m[1]) || /^(hata|hafta|galata|harita|kursta|rojda|feride|pasta|posta|usta|kıta|nokta|bi[zr]de|si[zn]de|haftada|hatada)$/.test(t))) return; const st = m[1], isName = !!m[2] || (/^\p{Lu}/u.test(T[i]) && !first(i) && !/:$/.test(raw[i - 1]) && !/^["“«]/.test(raw[i]) && !known.has(st) && !/[cç][ae]$/.test(st)), adv = /^(bura|ora|şura|nere)$/.test(st);
      if (known.has(t) && !adv && !known.has(st)) return;
      if (!adv && !isName && !known.has(st)) return;
      if (isName && !m[2]) out.bad.push([T[i], 'If this is a name, write an apostrophe before the ending.', 'إن كان هذا اسم علم فاكتب فاصلة عليا قبل اللاحقة.']);
      const back = [...st].reverse().find(c => 'aıoueiöüâîû'.includes(c)), r = ('fstkçşhp'.includes(st.slice(-1)) ? 't' : 'd') + (/^(saat|h[aâ]l)$/.test(st) ? 'e' : 'aıouâû'.includes(back) ? 'a' : 'e');
      const e = m[3] === r ? null : Q.ending(st, m[3], r); if (e) e.forEach(x => out.bad.push([T[i], x[0], x[1]])); else out.loc.push(T[i]);
    });
    const all = ` ${low.filter(Boolean).join(' ')} `; out.count = (w, how) => low.filter(t => t && (w.includes(t) || (how && w.some(e => t.length > e.length + 1 && (how === 'end' ? t.endsWith(e) : t.includes(e)))))).length + w.filter(e => e.includes(' ') && all.includes(` ${e} `)).length;
    return out;
  };
  /* need: ['loc', n] counts places with -DA; ['any', n, 'word|word', English, Arabic] counts these words; ['end', …] also counts words that end like this (so does ['any', …] when its name begins with an ending: -Iyordu), ['in', …] words that contain it */
  G.auto = function (el, P, get) {
    el.innerHTML = `<section class="panel gap"><h2>${u('What the site can check', 'ما يستطيع الموقع فحصه')}</h2><p class="mut">${u('It counts words and looks for a few typical slips with simple rules. It does not understand your text and can miss mistakes or point at a correct word.', 'يعدّ الكلمات ويبحث عن بعض الأخطاء الشائعة بقواعد بسيطة. لا يفهم نصك، وقد يفوته خطأ أو يشير إلى كلمة صحيحة.')}</p><button type="button" class="btn ghost">${u('Check my text', 'افحص نصي')}</button><div aria-live="polite" class="res"></div></section>`;
    el.querySelector('.btn').onclick = () => {
      const r = TY.autoCheck(get(), P.auto), li = (ok, h) => `<li class="${ok ? 'ok' : ''}">${ok ? TY.icon('check') : '<span class="ic dot"></span>'}<span>${h}</span></li>`;
      const row = x => { const c = x[0] === 'loc' ? r.loc.length : r.count(x[2].split('|'), x[0] === 'any' ? /^-/.test(x[3]) && 'end' : x[0]); return li(c >= x[1], `${x[0] === 'loc' ? u('places with -DA', 'أماكن مع ‎-DA') : u(x[3], x[4])}: ${c} / ${x[1]}`); };
      el.querySelector('.res').innerHTML = `<ul class="auto">${li(r.n >= P.auto.min, u(`${r.n} words (at least ${P.auto.min})`, `${r.n} كلمة (${P.auto.min} على الأقل)`))}${P.auto.need.map(row).join('')}</ul>${r.bad.length ? `<h3>${u('Look at these again', 'انظر إلى هذه مرة أخرى')}</h3><ul class="notes">${r.bad.map(b => `<li><b class="tr">${TY.t(b[0])}</b>${TY.p(b[1], b[2])}</li>`).join('')}</ul>` : r.n ? `<p>${u('None of these slips was found. Now read your text aloud once and use your own checklist.', 'لم يُعثر على أي من هذه الأخطاء. اقرأ نصك الآن بصوت عالٍ واستخدم قائمتك.')}</p>` : ''}`;
    };
  };

  /* ---------- Review: recall first, then look ---------- */
  G.review = function (el, P, id) {
    const m = S.mastery(id), N = { learn: ['Learn', 'تعلّم', 'Start, rule and words done', 'أنهيت البداية والقاعدة والكلمات'], understand: ['Understand', 'افهم', '70% in the set with help', '70% في التدريب مع مساعدة'], practise: ['Practise', 'تدرّب', '70% in the set on your own', '70% في التدريب وحدك'], apply: ['Apply', 'طبّق', 'Three of reading, listening, speaking, writing', 'ثلاث من القراءة والاستماع والتحدث والكتابة'], test: ['Test', 'اختبر', '75% in the lesson test', '75% في اختبار الدرس'], keep: ['Remember', 'تذكّر', 'The rules right again on a later day', 'الإجابة الصحيحة عن القواعد في يوم لاحق'] };
    el.innerHTML = `<section class="panel gap"><h2>${m.mastered ? u('You have mastered this lesson', 'أتقنت هذا الدرس') : u('Your way to mastery', 'طريقك إلى الإتقان')}</h2><ol class="mast">${m.steps.map(s => `<li class="${s[1] ? 'on' : ''}"><span class="mk">${s[1] ? TY.icon('check') : ''}</span><b>${u(N[s[0]][0], N[s[0]][1])}</b><small>${u(N[s[0]][2], N[s[0]][3])}</small></li>`).join('')}</ol><p class="mut">${u('Reading alone is not mastery. The last step can only happen on another day.', 'القراءة وحدها ليست إتقانًا، والخطوة الأخيرة لا تتم إلا في يوم آخر.')}</p></section>
      <section class="panel gap rc"></section><section class="panel gap">${TY.rateBox(id)}</section>
      <section class="panel gap"><h2>${u('What comes back, and when', 'ماذا يعود ومتى')}</h2>${TY.lessonGrammar(id).map(g => { const r = S.data.gram[g.id]; return `<p>${TY.t(g.title)}: <b>${r && r.due ? (r.due <= TY.day() ? u('today', 'اليوم') : u('on ', 'في ') + new Date(r.due + 'T12:00').toLocaleDateString(u('en-GB', 'ar-u-nu-latn'), { day: 'numeric', month: 'long' })) : u('after your first practice', 'بعد أول تدريب')}</b></p>`; }).join('')}<div class="row"><a class="btn" href="#mistakes">${u('Mistake notebook', 'دفتر الأخطاء')}</a><a class="btn ghost" href="#vocab-review">${u('Word review', 'مراجعة الكلمات')}</a></div></section>`;
    const box = el.querySelector('.rc'); let q = TY.shuffle(P.recall), i = 0, knew = 0;
    const draw = () => {
      if (i >= q.length) { box.innerHTML = `<h2>${u('From memory', 'من الذاكرة')}</h2><p>${u(`You knew ${knew} of ${q.length}. Do this again tomorrow before you open anything else.`, `عرفت ${knew} من ${q.length}. أعد هذا غدًا قبل أن تفتح أي شيء آخر.`)}</p><button type="button" class="btn ghost" data-r="again">${u('Start again', 'من جديد')}</button>`; S.part(id, 'review'); return; }
      const c = q[i]; box.innerHTML = `<div class="row between"><h2>${u('From memory', 'من الذاكرة')}</h2><span class="mut num">${i + 1} / ${q.length}</span></div><p class="mut">${u('Say it in Turkish, aloud, before you look.', 'قلها بالتركية بصوت عالٍ قبل أن تنظر.')}</p><div class="prompt">${TY.m(c[0], c[1])}</div><div class="an"><button type="button" class="btn" data-r="see">${u('Look', 'انظر')}</button></div>`;
    };
    box.onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; const r = b.dataset.r; if (r === 'see') box.querySelector('.an').innerHTML = `<p class="tr big">${TY.t(q[i][2])} ${TY.say(q[i][2])}</p><div class="row"><button type="button" class="btn bad" data-r="no">${u('Not yet', 'ليس بعد')}</button><button type="button" class="btn good" data-r="yes">${u('I said it right', 'قلتها صحيحة')}</button></div>`; else if (r === 'again') { q = TY.shuffle(P.recall); i = knew = 0; draw(); } else { if (r === 'yes') knew++; i++; draw(); } };
    draw();
  };
})();
