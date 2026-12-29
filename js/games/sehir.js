/* Şehir Macerası: plays the chapters of data/play/story.js. */
(function () {
  const TY = window.TY, u = TY.u, S = TY.store, G = TY.game, esc = TY.esc;
  TY.city = function (el, args) {
    const P = S.data.play, ch = TY.story.find(c => c.id === args[0]);
    if (!ch) {
      el.innerHTML = `<header class="ph1"><h1>${TY.t('Şehir Macerası')}</h1><p>${u('You arrive in a Turkish city with one bag. Good Turkish moves the story on. A mistake changes the scene, but never ends it.', 'تصل إلى مدينة تركية بحقيبة واحدة. التركية الجيدة تدفع القصة، والخطأ يغيّر المشهد لكنه لا ينهيها.')}</p></header><ol class="chaps">${TY.story.map((c, i) => { const o = TY.outline(c.after), open = S.opened(c.after), d = P.story[c.id]; return `<li class="${d ? 'done' : ''}"><a href="#play-sehir-${c.id}"><span class="num">${i + 1}</span><span><b lang="tr">${c.tr}</b><span class="mean">${TY.m(c.en, c.ar)}</span></span><small>${d ? `${TY.icon('check')}${u(`best ${d.best}%`, `الأفضل ${d.best}%`)}, <span lang="tr">${c.item[0]}</span>` : open ? u('Ready', 'جاهز') : u(`uses Turkish up to ${o.id.slice(0, 2).toUpperCase()} ${o.code}`, `يستخدم التركية حتى ${o.id.slice(0, 2).toUpperCase()} ${o.code}`)}</small></a></li>`; }).join('')}</ol><p><a href="#play">${u('All games', 'كل الألعاب')}</a></p>`;
      return;
    }
    const total = Object.values(ch.scenes).filter(s => (s.opts && s.opts.length > 1) || s.write).length; let at = 'a', good = 0, n = 0; const slips = [];
    el.innerHTML = `<section class="quiz arena city"><header class="qhead"><a href="#play-sehir">${TY.t('Şehir Macerası')}</a><h1 class="qt" lang="tr">${ch.tr}</h1></header><div class="pbar">${TY.bar(0, u('Progress', 'التقدم'))}</div><div class="tale" aria-live="polite"></div><div class="do"></div></section>`;
    const tale = el.querySelector('.tale'), act = el.querySelector('.do');
    const add = h => { const d = document.createElement('div'); d.innerHTML = h; const x = d.firstElementChild; tale.appendChild(x); return x; };
    const tr = (en, ar) => `<details class="tl"><summary>${u('Translation', 'الترجمة')}</summary>${TY.p(en, ar)}</details>`;
    const mark = (t, ok, type, t0, raw, tag) => { n++; if (ok) good++; const ref = tag && TY.grammarById[tag] ? { grammar: tag } : {}, q = { ref, raw, type, t0, pk: 'sehir:' + ch.id + ':' + at, f: 1 }; S.answer(ref, ok, q); if (ref.grammar) { const k = TY.quiz.key(q); if (ok) S.gotRight(k); else S.missed(k, { t: tag, it: raw, g: String(t).slice(0, 80) }); } G.sound(ok); };
    const go = (to, first) => { at = to; el.querySelector('.pbar').innerHTML = TY.bar(Math.min(100, TY.pct(n, total)), u('Progress', 'التقدم')); scene(first); };
    const next = (to, html, kind) => { act.innerHTML = `<div class="fb ${kind}">${html}</div><div class="row end"><button type="button" class="btn">${u('Go on', 'تابع')}</button></div>`; const b = act.querySelector('button'); b.onclick = () => go(to); b.focus({ preventScroll: true }); act.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
    function scene() {
      const s = ch.scenes[at], t0 = Date.now();
      const p = add(`<div class="narr"><p class="tr">${TY.t(s.p[0])} ${TY.say(s.p[0])}</p>${tr(s.p[1], s.p[2])}</div>`);
      if (s.say) add(`<div class="line"><b lang="tr">${esc(s.say[0])}</b><p class="tr">${TY.t(s.say[1])} ${TY.say(s.say[1])}</p>${tr(s.say[2], s.say[3])}</div>`);
      p.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      if (s.end) {
        const pct = TY.pct(good, n), old = P.story[ch.id], i = TY.story.indexOf(ch), nx = TY.story[i + 1]; P.story[ch.id] = { best: Math.max(pct, old ? old.best : 0), ts: Date.now() }; P.n.sehir = (P.n.sehir || 0) + 1; S.log('practice', 'Şehir Macerası, ' + ch.tr, pct + '%'); if (!old) G.bonus(10); el.querySelector('.pbar').innerHTML = TY.bar(100, '');
        act.innerHTML = `<div class="panel start won"><h2 class="first">${u('End of the chapter', 'نهاية الفصل')}</h2><p>${TY.icon('check')} ${u('You found: ', 'وجدت: ')}<b lang="tr">${ch.item[0]}</b> (${u(ch.item[1], ch.item[2])})</p><p>${u(`${good} of ${n} answers were natural Turkish.`, `${good} من ${n} إجابات كانت تركية طبيعية.`)}</p>${slips.length ? `<h3>${u('To remember', 'للتذكر')}</h3><ul class="exs">${slips.map(x => `<li><p class="tr">${TY.t(x[0])}</p>${TY.p(x[1], x[2])}</li>`).join('')}</ul>` : ''}<div class="row">${nx ? `<a class="btn" href="#play-sehir-${nx.id}">${u('Next chapter', 'الفصل التالي')}</a>` : ''}<button type="button" class="btn ghost">${u('Play this chapter again', 'العب هذا الفصل ثانية')}</button><a class="btn ghost" href="#play-sehir">${u('All chapters', 'كل الفصول')}</a></div></div>`;
        act.querySelector('button').onclick = () => TY.city(el, args); G.check(); return;
      }
      const me = t => add(`<div class="line me"><b>${u('You', 'أنت')}</b><p class="tr">${TY.t(t)}</p></div>`);
      if (s.opts) {
        act.innerHTML = `${s.opts.length > 1 ? `<p class="mut">${u('What do you say?', 'ماذا تقول؟')}</p>` : ''}<div class="opts">${TY.shuffle(s.opts.map((o, i) => i)).map(i => `<button type="button" class="opt" data-o="${i}">${TY.t(s.opts[i][0])}</button>`).join('')}</div>`;
        act.onclick = e => { const b = e.target.closest('[data-o]'); if (!b) return; act.onclick = null; const o = s.opts[b.dataset.o]; me(o[0]); if (s.opts.length > 1) { mark(o[0], o[2], 'choice', t0); const best = s.opts.find(x => x[2]); if (!o[2]) slips.push([best[0], o[3], o[4]]); } next(o[1], `<strong>${o[2] ? TY.icon('check') + u('Natural', 'طبيعي') : u('Understood, but …', 'مفهوم، لكن …')}</strong>${TY.p(o[3], o[4])}`, o[2] ? 'good' : 'hint'); };
        return;
      }
      const w = s.write, ok = w.ok.split('|'), raw = ['tr', w.ask[0], w.ask[1], w.ok];
      act.innerHTML = `<div class="task big">${TY.m(w.ask[0], w.ask[1])}</div><form class="typing"><input type="text" class="wide" lang="tr" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${u('Your sentence', 'جملتك')}">${TY.letters()}<div class="fb hint" hidden></div><div class="row end"><button type="button" class="btn ghost" data-h="1">${u('Hint', 'تلميح')}</button><button class="btn">${u('Say it', 'قلها')}</button></div></form>`;
      const f = act.querySelector('input'), fb = act.querySelector('.fb'); if (matchMedia('(hover:hover)').matches) f.focus({ preventScroll: true }); let near = false;
      act.querySelector('[data-h]').onclick = () => { fb.hidden = false; fb.innerHTML = TY.p(w.hint[0], w.hint[1]); };
      act.querySelector('form').onsubmit = e => {
        e.preventDefault(); const v = f.value.trim(); if (!v) return;
        const hit = ok.some(a => TY.norm(a) === TY.norm(v));
        /* Right words, wrong letters: say so once, without a penalty. */
        if (!hit && !near && ok.some(a => TY.fold(a) === TY.fold(v))) { near = true; fb.hidden = false; fb.innerHTML = TY.p('Almost: only the Turkish letters are different. Check ı and i, ş and s, ğ, ö, ü, ç.', 'قريب جدًا: الفرق في الحروف التركية فقط. راجع ı و i، ‏ş و s، ‏ğ، ö، ü، ç.'); return; }
        me(v); mark(v, hit, 'text', t0, raw, w.tag);
        if (hit) return next(w.next, `<strong>${TY.icon('check')}${u('They understand you at once', 'يفهمونك فورًا')}</strong>`, 'good');
        slips.push([ok[0], w.ask[0], w.ask[1]]); add(`<div class="line"><b>…</b><p class="tr">${TY.t(w.miss[1])}</p>${tr(w.miss[2], w.miss[3])}</div>`);
        next(w.miss[0], `<strong>${u('They understand something else', 'يفهمون شيئًا آخر')}</strong><p>${u('Say: ', 'قل: ')}<b class="tr">${TY.t(ok[0])}</b></p>${TY.p(w.hint[0], w.hint[1])}`, 'hint');
      };
    }
    scene();
  };
})();
