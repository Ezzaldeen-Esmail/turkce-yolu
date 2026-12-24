/* Turkish in real life: one everyday situation per page, from listening to calling on your own. */
(function () {
  const TY = window.TY, u = TY.u, S = TY.store, Q = TY.quiz, V = TY.views;
  const key = (id, k) => 'x-life-' + id + (k ? '-' + k : '');

  function role(el, R, id) {
    let at = R.start, good = 0, n = 0, first = true;
    el.innerHTML = `<h2>${u('Your turn', 'دورك')}</h2><div class="scene">${TY.m(R.goal[0], R.goal[1])}</div><ol class="chat" aria-live="polite"></ol><div class="opts ch"></div>`;
    const chat = el.querySelector('.chat'), ch = el.querySelector('.ch');
    const line = (who, tr, en, ar, me) => { const li = document.createElement('li'); if (me) li.className = 'me'; li.innerHTML = `<b>${TY.esc(who)}</b><p class="tr">${TY.t(tr)} ${TY.say(tr)}</p>${en ? `<button type="button" class="lnk">${u('Translation', 'الترجمة')}</button>` : ''}`; if (en) li.querySelector('.lnk').onclick = e => { e.target.outerHTML = TY.p(en, ar); }; chat.appendChild(li); };
    const step = () => {
      const s = R.steps[at]; line(s.say[0], s.say[1], s.say[2], s.say[3]); first = true;
      if (s.end) {
        ch.innerHTML = `<div class="panel start"><h3 class="first">${u('Conversation finished', 'انتهت المحادثة')}</h3><p>${u(`You chose the natural sentence first ${good} of ${n} times.`, `اخترت الجملة الطبيعية من أول مرة ${good} من ${n}.`)}</p><p>${u('What did you find out? Answer in Turkish, then look.', 'ماذا عرفت؟ أجب بالتركية ثم انظر.')}</p><ul class="exs">${R.recap.map((r, i) => `<li>${TY.p(r[0], r[1])}<button type="button" class="lnk" data-r="${i}">${u('Look', 'انظر')}</button></li>`).join('')}</ul><button type="button" class="btn ghost" data-again="1">${u('Start again', 'من جديد')}</button></div>`;
        S.setText('life', id + '-role', good, n); return;
      }
      n++; const o = TY.shuffle(s.opts.map((x, i) => i));
      ch.innerHTML = `<p class="mut">${u('Choose what you say', 'اختر ما تقوله')}</p>${o.map(i => `<button type="button" class="opt" data-o="${i}">${TY.t(s.opts[i][0])}</button>`).join('')}<div class="fb" hidden></div>`;
    };
    ch.onclick = e => {
      const b = e.target.closest('[data-o],[data-go],[data-r],[data-again]'); if (!b) return;
      if (b.dataset.again) return role(el, R, id); if (b.dataset.r) { b.outerHTML = `<p class="tr">${TY.t(R.recap[b.dataset.r][2])}</p>`; return; }
      if (b.dataset.go) { at = b.dataset.go; return step(); }
      const x = R.steps[at].opts[b.dataset.o], fb = ch.querySelector('.fb'), stay = x[1] === at; if (first && x[2]) good++; first = false;
      fb.hidden = false; fb.className = 'fb ' + (x[2] ? 'good' : 'hint'); fb.innerHTML = `<strong>${x[2] ? TY.icon('check') + u('Natural', 'طبيعي') : stay ? u('This does not work here', 'هذه لا تصلح هنا') : u('Understood, but there is a better way', 'مفهومة، لكن هناك أفضل')}</strong>${TY.p(x[3], x[4])}${stay ? `<p>${u('Choose again.', 'اختر مرة أخرى.')}</p>` : `<button type="button" class="btn sm" data-go="${x[1]}">${u('Go on', 'تابع')}</button>`}`;
      if (stay) { b.disabled = true; b.classList.add('bad'); return; }
      ch.querySelectorAll('.opt').forEach(y => y.remove()); line(u('You', 'أنت'), x[0], '', '', true); fb.querySelector('.btn').focus({ preventScroll: true });
    };
    step();
  }

  V.life = function (el, args) {
    const s = TY.life.find(x => x.id === args[0]), P = s && TY.scenes[s.id];
    if (!P) {
      el.innerHTML = `<header class="ph1"><h1>${TY.t('Gerçek Hayatta Türkçe')}</h1><p>${u('Turkish in real life: situations you meet in Türkiye. Listen, learn the sentences, then speak yourself.', 'التركية في الحياة الواقعية: مواقف تصادفها في تركيا. استمع وتعلّم الجمل ثم تكلم بنفسك.')}</p></header>
        ${[['', u('Everyday life', 'الحياة اليومية')], ['b2', u('B2: when it gets difficult', 'B2: حين يصعب الأمر')], ['c1', u('C1: formal Turkish', 'C1: التركية الرسمية')]].map(([g, h]) => `<h2>${h}</h2><ul class="glist">${TY.life.filter(x => (x.group || '') === g).map(x => { const o = TY.outline(x.after), t = S.text('life', x.id); const in2 = `<span class="code">${x.after.split('-')[0].toUpperCase()}</span><span><b>${TY.t(x.tr)}</b><span class="mean">${TY.m(x.en, x.ar)}</span></span><span class="mut">${x.ready ? (t ? u('best ', 'الأفضل ') + t.best + '%' : u(`after ${o.code}`, `بعد ${o.code}`)) : u('In preparation', 'قيد الإعداد')}</span>`; return `<li>${x.ready ? `<a href="#life-${x.id}">${in2}</a>` : `<div class="off">${in2}</div>`}</li>`; }).join('')}</ul>`).join('')}`;
      return;
    }
    const o = TY.outline(s.after);
    el.innerHTML = `<header class="ph1 lh"><p class="crumb"><a href="#life">${TY.t('Gerçek Hayatta Türkçe')}</a></p><h1>${TY.t(s.tr)}</h1><div class="mean">${TY.m(s.en, s.ar)}</div><ul class="goals">${P.can.map(c => `<li>${TY.m(c[0], c[1])}</li>`).join('')}</ul><p class="mut">${P.level}, ${u(`about ${P.min} minutes, best after lesson`, `حوالي ${P.min} دقيقة، والأفضل بعد الدرس`)} <a href="#lesson-${s.after}">${o.code}</a></p></header>
      <section class="panel gap"><h2>${u('Words and expressions', 'كلمات وعبارات')}</h2><ul class="exs two">${P.words.map(w => `<li><p class="tr">${TY.t(w[0])} ${TY.say(w[0])}</p>${TY.p(w[1], w[2])}</li>`).join('')}</ul><h3>${u('Sentences to keep', 'جمل تحتفظ بها')}</h3><ul class="exs">${P.phrases.map(w => `<li><p class="tr">${TY.t(w[0])} ${TY.say(w[0].replace('… ', ''))}</p>${TY.p(w[1], w[2])}<p class="tr exl">${TY.t(w[3])}</p></li>`).join('')}</ul></section>
      <section class="panel gap"><h2>${u('Listen', 'استمع')}</h2><div class="scene">${TY.m(P.scene[0], P.scene[1])}</div><p class="mut">${u(P.listen[0], P.listen[1])}</p><div class="ply"></div></section>
      <section class="panel gap"><h2>${u('Questions', 'الأسئلة')}</h2><div class="qbox"><button type="button" class="btn">${u(`Answer ${P.q.length} questions`, `أجب عن ${P.q.length} أسئلة`)}</button></div></section>
      <section class="panel gap"><h2>${u('Read the conversation', 'اقرأ المحادثة')}</h2>${TY.original()}<div class="dl"></div><h3>${u('The grammar in it', 'القواعد فيها')}</h3>${P.grammar.map(g => `<div class="gl"><p><a href="#grammar-${g[0]}">${TY.t(TY.grammarById[g[0]].title)}</a></p>${TY.p(g[1][0], g[1][1])}</div>`).join('')}${P.notes.map(x => `<div class="note">${TY.p(x[0], x[1])}</div>`).join('')}</section>
      <section class="panel gap al"></section><section class="panel gap role"></section>
      <section class="panel gap"><h2>${u('Now without help', 'والآن دون مساعدة')}</h2><ul class="prompts">${P.again.map(x => `<li>${TY.p(x[0], x[1])}</li>`).join('')}</ul></section>`;
    TY.player(el.querySelector('.ply'), P.lines, { exam: true }); TY.dialogue(el.querySelector('.dl'), P.lines); TY.aloud(el.querySelector('.al'), P.aloud); role(el.querySelector('.role'), P.role, s.id);
    const b = el.querySelector('.qbox'), run = () => Q.run(b, { title: s.tr, items: P.q.map(x => Q.from(x[1], { grammar: x[0] })), again: run, done: r => S.setText('life', s.id, r.ok, r.n) }); b.firstChild.onclick = run;
  };
})();
