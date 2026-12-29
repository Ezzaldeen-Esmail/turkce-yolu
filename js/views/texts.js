/* Reading, listening, speaking and writing: the shared players and the four academies. */
(function () {
  const TY = window.TY, u = TY.u, S = TY.store, V = TY.views;
  const lessons = () => TY.readyLessons().map(o => ({ o, L: TY.lessons[o.id] })).filter(x => x.L);

  function questions(host, qs, kind, id, done, title) {
    host.innerHTML = `<h2>${u('Questions', 'الأسئلة')}</h2><div class="qbox"><button type="button" class="btn">${u(`Answer ${qs.length} questions`, `أجب عن ${qs.length} أسئلة`)}</button></div>`;
    const box = host.querySelector('.qbox');
    const run = () => TY.quiz.run(box, { title, items: qs.map(q => TY.quiz.from(q)), again: run, done: r => { S.setText(kind, id, r.ok, r.n); if (done) done(); } });
    box.firstChild.onclick = run;
  }

  TY.reader = function (el, R, kind, id, done) {
    const words = {}; R.p.forEach(p => p[0].split(/[^\p{L}’']+/u).forEach(t => { const w = t.length > 2 && TY.lookup(t); if (w) words[w.key] = w; }));
    const own = Object.values(words).filter(w => w.lesson === id), key = (own.length > 5 ? own : Object.values(words)).slice(0, 12);
    el.innerHTML = `<article class="read"><h2>${TY.t(R.title)}</h2><div class="mean">${TY.m(R.en, R.ar)}</div>${TY.original()}
      ${key.length ? `<details class="prep"><summary>${u('Look at these words first', 'انظر إلى هذه الكلمات أولًا')}</summary><ul class="wl">${key.map(TY.wordRow).join('')}</ul></details>` : ''}
      <p class="mut">${u('Read once without help. Then tap an underlined word for its meaning, or open the translation of a paragraph.', 'اقرأ مرة دون مساعدة، ثم اضغط على كلمة تحتها خط لمعرفة معناها أو افتح ترجمة الفقرة.')}</p>
      <div class="row"><button type="button" class="btn ghost sm" data-x="all">${u('Show all translations', 'أظهر كل الترجمات')}</button></div>
      <ol class="paras">${R.p.map((p, i) => `<li><p class="tr" lang="tr">${TY.markWords(p[0])}</p><div class="ptools">${TY.say(p[0], u('Listen to this paragraph', 'استمع إلى هذه الفقرة'))}<button type="button" class="lnk" data-p="${i}" aria-expanded="false">${u('Translation', 'الترجمة')}</button></div><div class="ptr" hidden>${TY.p(p[1], p[2])}</div></li>`).join('')}</ol>
      ${R.notes ? `<h3>${u('Notes on the text', 'ملاحظات على النص')}</h3><ul class="notes">${R.notes.map(n => `<li><b class="tr">${TY.t(n[0])}</b>${TY.p(n[1], n[2])}</li>`).join('')}</ul>` : ''}</article><section class="qs"></section>`;
    const tog = (b, on) => { b.setAttribute('aria-expanded', on); b.closest('li').querySelector('.ptr').hidden = !on; };
    el.querySelector('.read').onclick = e => { const b = e.target.closest('[data-p],[data-x]'); if (!b) return; if (b.dataset.x) { const on = b.dataset.x === 'all'; el.querySelectorAll('[data-p]').forEach(x => tog(x, on)); b.dataset.x = on ? 'none' : 'all'; b.textContent = on ? u('Hide all translations', 'أخفِ كل الترجمات') : u('Show all translations', 'أظهر كل الترجمات'); } else tog(b, b.getAttribute('aria-expanded') !== 'true'); };
    questions(el.querySelector('.qs'), R.q, kind, id, done, R.title);
  };

  /* Dialogue player for computer speech */
  TY.player = function (el, lines, opt) {
    let i = 0, on = false, rate = S.data.set.rate; const names = [...new Set(lines.map(l => l[0]))];
    const has = TY.speech.ready();
    el.innerHTML = `<div class="player">${has ? `<div class="row"><button type="button" class="btn" data-k="play">${TY.icon('play')}<span>${u('Play', 'تشغيل')}</span></button><button type="button" class="btn ghost" data-k="back">${TY.icon('again')}${u('Last line again', 'أعد الجملة')}</button><label class="rate-l">${u('Speed', 'السرعة')} <select data-k="rate"><option value="0.6">${u('Slow', 'بطيء')}</option><option value="0.85">${u('Normal', 'عادي')}</option><option value="1">${u('Fast', 'سريع')}</option></select></label></div><div class="dots">${lines.map((l, j) => `<button type="button" data-l="${j}" aria-label="${u('Line', 'الجملة')} ${j + 1}"></button>`).join('')}</div><p class="mut">${u('Computer speech from your browser, not a recording.', 'صوت آلي من متصفحك وليس تسجيلًا.')}</p>` : `<p class="note">${u('This browser has no Turkish voice, so the dialogue cannot be played here. Read the transcript, or open the site in Chrome, Edge or Safari with a Turkish voice installed.', 'لا يوجد صوت تركي في هذا المتصفح، فلا يمكن تشغيل الحوار هنا. اقرأ النص أو افتح الموقع في Chrome أو Edge أو Safari مع تثبيت صوت تركي.')}</p>`}
      ${opt.exam && has ? '' : `<details class="script" ${has ? '' : 'open'}><summary>${has ? u('Show the transcript (after listening twice)', 'أظهر النص (بعد الاستماع مرتين)') : u('Transcript', 'النص')}</summary><ol class="lines">${lines.map((l, j) => `<li data-n="${j}"><b>${TY.esc(l[0])}</b><div><p class="tr">${opt.exam ? TY.t(l[1]) : `<span lang="tr">${TY.markWords(l[1])}</span>`}</p>${opt.exam ? '' : TY.p(l[2], l[3])}</div></li>`).join('')}</ol></details>`}</div>`;
    if (!has) return;
    const btn = el.querySelector('[data-k=play]'); el.querySelector('select').value = String(rate);
    const paint = () => { btn.innerHTML = TY.icon(on ? 'pause' : 'play') + `<span>${on ? u('Pause', 'إيقاف') : i ? u('Continue', 'متابعة') : u('Play', 'تشغيل')}</span>`; el.querySelectorAll('.dots button').forEach((d, j) => { d.classList.toggle('now', on && j === i); d.classList.toggle('past', j < i); }); el.querySelectorAll('.lines li').forEach((d, j) => d.classList.toggle('now', on && j === i)); };
    const play = () => { if (!el.isConnected) return; if (i >= lines.length) { on = false; i = 0; return paint(); } on = true; paint(); TY.speech.say(lines[i][1], { rate, second: names.indexOf(lines[i][0]) === 1, end: () => { if (on) { i++; setTimeout(() => on && play(), 350); } } }); };
    const stop = () => { on = false; TY.speech.stop(); paint(); };
    el.querySelector('.player').onclick = e => { const b = e.target.closest('[data-k],[data-l]'); if (!b || b.tagName === 'SELECT') return; if (b.dataset.l) { i = +b.dataset.l; play(); } else if (b.dataset.k === 'play') on ? stop() : play(); else { i = Math.max(0, on ? i : i - 1); play(); } };
    el.querySelector('select').onchange = e => { rate = +e.target.value; };
  };

  TY.listener = function (el, A, id, done) {
    /* A prep entry is a word from the lists, or [turkish, english, arabic] for an extra word. */
    const prep = A.prep.map(p => { if (Array.isArray(p)) return `<li class="wr"><span class="wt">${TY.t(p[0])}</span>${TY.say(p[0])}<span class="mean">${TY.m(p[1], p[2])}</span><span></span><span></span></li>`; const w = TY.words.find(x => TY.lower(x.tr) === TY.lower(p)); return w ? TY.wordRow(w) : ''; });
    el.innerHTML = `<article class="listen"><h2>${TY.t(A.title)}</h2><div class="mean">${TY.m(A.en, A.ar)}</div>${TY.original()}<h3>${u('Words to know before you listen', 'كلمات تحتاجها قبل الاستماع')}</h3><ul class="wl">${prep.join('')}</ul><div class="ply"></div></article><section class="qs"></section>`;
    TY.player(el.querySelector('.ply'), A.lines, {}); questions(el.querySelector('.qs'), A.q, 'listen', id, done, A.title);
  };

  TY.speaker = function (el, P) {
    let at = 0;
    el.innerHTML = `<article class="speak"><h2>${u('Role-play', 'لعب أدوار')}</h2><div class="mean">${TY.m(P.scene[0], P.scene[1])}</div>${TY.original()}<ol class="chat"></ol><div class="row chatnav"></div>
      <h3>${u('Useful expressions', 'عبارات مفيدة')}</h3><ul class="exs">${P.phrases.map(x => `<li><p class="tr">${TY.t(x[0])} ${TY.say(x[0])}</p>${TY.p(x[1], x[2])}</li>`).join('')}</ul>
      <h3>${u('Speak on your own', 'تحدّث وحدك')}</h3><ul class="prompts">${P.prompts.map(x => `<li>${TY.m(x[0], x[1])}</li>`).join('')}</ul><div class="rec"></div>
      <p class="mut">${u('The site cannot mark your pronunciation. Record yourself, listen, and compare with the model.', 'لا يستطيع الموقع تقييم نطقك. سجّل صوتك واستمع وقارن بالنموذج.')}</p></article>`;
    const chat = el.querySelector('.chat'), nav = el.querySelector('.chatnav');
    const draw = () => {
      nav.innerHTML = at < P.dialog.length ? `<button type="button" class="btn">${at ? u('Next line', 'الجملة التالية') : u('Start the conversation', 'ابدأ المحادثة')}</button>` : `<button type="button" class="btn ghost">${u('Start again', 'من جديد')}</button>`;
      nav.firstChild.onclick = () => {
        if (at >= P.dialog.length) { at = 0; chat.innerHTML = ''; return draw(); }
        const d = P.dialog[at++], me = d[0] === 'Sen', li = document.createElement('li'); li.className = me ? 'me' : '';
        li.innerHTML = me ? `<b>${u('You', 'أنت')}</b><div class="cue">${TY.m(d[2], d[3])}</div><button type="button" class="lnk">${u('Show a model answer', 'أظهر إجابة نموذجية')}</button><p class="tr" hidden>${TY.t(d[1])}</p>` : `<b>${TY.esc(d[0])}</b><p class="tr">${TY.t(d[1])} ${TY.say(d[1])}</p>`;
        chat.appendChild(li); if (me) li.querySelector('.lnk').onclick = e => { e.target.remove(); li.querySelector('.tr').hidden = false; }; else if (TY.speech.ready()) TY.speech.say(d[1]);
        draw();
      };
    }; draw();
    recorder(el.querySelector('.rec'));
  };
  function recorder(el) {
    if (!navigator.mediaDevices || !window.MediaRecorder) return;
    let rec, url; el.innerHTML = `<button type="button" class="btn ghost">${TY.icon('mic')}<span>${u('Record yourself', 'سجّل صوتك')}</span></button><audio controls hidden></audio><p class="mut">${u('The recording stays on your device and disappears when you leave the page.', 'يبقى التسجيل على جهازك ويختفي عند مغادرة الصفحة.')}</p>`;
    const b = el.querySelector('button'), a = el.querySelector('audio');
    b.onclick = async () => {
      if (rec && rec.state === 'recording') return rec.stop();
      try {
        const st = await navigator.mediaDevices.getUserMedia({ audio: true }), parts = []; rec = new MediaRecorder(st);
        rec.ondataavailable = e => parts.push(e.data);
        rec.onstop = () => { st.getTracks().forEach(t => t.stop()); if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob(parts, { type: rec.mimeType })); a.src = url; a.hidden = false; b.querySelector('span').textContent = u('Record again', 'سجّل مرة أخرى'); };
        rec.start(); b.querySelector('span').textContent = u('Stop recording', 'أوقف التسجيل');
        const w = setInterval(() => { if (!el.isConnected) { clearInterval(w); if (rec.state === 'recording') rec.stop(); } }, 1000);
      } catch (e) { TY.toast(u('The microphone is not available here. Allow it in the browser, or practise aloud without recording.', 'الميكروفون غير متاح هنا. اسمح به في المتصفح أو تدرّب بصوت عالٍ دون تسجيل.')); }
    };
  }

  TY.writer = function (el, W, id) {
    const sv = S.data.writing[id] || { text: '', checks: [] }, min = parseInt(W.words, 10), count = s => (s.trim() ? s.trim().split(/\s+/).length : 0);
    el.innerHTML = `<article class="write"><h2>${u('Writing task', 'مهمة الكتابة')}</h2><div class="mean">${TY.m(W.task[0], W.task[1])}</div><p class="mut">${u(`Write ${W.words.replace('–', ' to ')} words.`, `اكتب ${W.words} كلمة.`)}</p>
      ${W.phrases ? `<h3>${u('Useful expressions', 'عبارات مفيدة')}</h3><ul class="exs">${W.phrases.map(x => `<li><p class="tr">${TY.t(x[0])}</p>${TY.p(x[1], x[2])}</li>`).join('')}</ul>` : ''}
      <div class="typing"><textarea rows="8" lang="tr" dir="ltr" spellcheck="false" aria-label="${u('Your text', 'نصك')}">${TY.esc(sv.text)}</textarea>${TY.letters()}</div><p class="mut wc" aria-live="polite"></p>
      <h3>${u('Check your own text', 'راجع نصك بنفسك')}</h3><ul class="checks">${W.check.map((c, i) => `<li><label><input type="checkbox" data-i="${i}" ${sv.checks[i] ? 'checked' : ''}><span>${TY.m(c[0], c[1])}</span></label></li>`).join('')}</ul>
      <div class="model"><button type="button" class="btn ghost">${u('Show a model text', 'أظهر نصًا نموذجيًا')}</button></div><p class="mut">${u('Nobody marks this text automatically. Show it to a teacher or a Turkish friend for a real correction.', 'لا يوجد تصحيح آلي لهذا النص. اعرضه على معلم أو صديق تركي لتصحيحه.')}</p></article>`;
    const ta = el.querySelector('textarea'), wc = el.querySelector('.wc'), mb = el.querySelector('.model');
    const upd = () => { const n = count(ta.value); wc.textContent = u(`${n} words, saved on this device`, `${n} كلمة، محفوظ على هذا الجهاز`); };
    const save = () => { S.data.writing[id] = { text: ta.value, checks: [...el.querySelectorAll('.checks input')].map(x => x.checked), ts: Date.now() }; S.save(); };
    let t; ta.oninput = () => { upd(); clearTimeout(t); t = setTimeout(save, 400); }; ta.onblur = save; el.querySelector('.checks').onchange = save; upd();
    const show = () => { mb.innerHTML = `<h3>${u('Model text', 'نص نموذجي')}</h3>${TY.original()}<p class="tr modeltext">${TY.t(W.model)}</p>`; };
    mb.firstChild.onclick = () => { if (count(ta.value) >= min) return show(); TY.dialog(`<h2>${u('Write first?', 'تكتب أولًا؟')}</h2><p>${u(`You have ${count(ta.value)} of at least ${min} words. You learn more if you try before you see the model.`, `كتبت ${count(ta.value)} من ${min} كلمة على الأقل. تتعلم أكثر إذا حاولت قبل رؤية النموذج.`)}</p>`, [['w', u('Keep writing', 'أكمل الكتابة'), 'main'], ['s', u('Show the model', 'أظهر النموذج')]]).then(v => (v === 's' ? show() : ta.focus())); };
  };

  /* Academy pages: a list by level, then one item */
  function academy(name, title, intro, get, open, state) {
    V[name] = function (el, args) {
      if (args.length >= 2) {
        const id = args[0] + '-' + args[1], L = TY.lessons[id]; if (!L) { location.hash = '#' + name; return; }
        const list = lessons(), n = list[list.findIndex(x => x.o.id === id) + 1];
        el.innerHTML = `<p class="crumb"><a href="#${name}">${u(title[0], title[1])}</a> <a href="#lesson-${id}">${L.level.toUpperCase()} ${TY.outline(id).code}</a></p><div class="bodyx"></div>${n ? `<p class="nextg"><a href="#${name}-${n.o.id}">${u('Next: ', 'التالي: ')}${n.o.code} ${TY.t(get(n.L)[0])}</a></p>` : ''}`;
        S.touchLesson(id); open(el.querySelector('.bodyx'), L, id);
        /* On its own page the text's title is the page heading. */
        const h = el.querySelector('.bodyx h2'); if (h) { const t = document.createElement('h1'); t.innerHTML = h.innerHTML; h.replaceWith(t); }
        el.querySelectorAll('.bodyx > article > h3').forEach(x => { const t = document.createElement('h2'); t.className = 'h3'; t.innerHTML = x.innerHTML; x.replaceWith(t); }); return;
      }
      el.innerHTML = `<header class="ph1"><h1>${u(title[0], title[1])}</h1><p>${u(intro[0], intro[1])}</p></header>${TY.ready().map(lv => `<h2>${lv.name}</h2><ul class="glist">${lessons().filter(x => x.L.level === lv.id).map(x => { const g = get(x.L); return `<li><a href="#${name}-${x.o.id}"><span class="code">${x.o.code}</span><span><b>${TY.t(g[0])}</b><span class="mean">${TY.m(g[1], g[2])}</span></span><span class="mut num">${state(x.o.id)}</span></a></li>`; }).join('')}</ul>`).join('')}<p class="mut">${TY.soon()}</p>`;
    };
  }
  const best = kind => id => { const s = S.text(kind, id); return s ? u('best ', 'الأفضل ') + s.best + '%' : ''; };
  academy('reading', ['Reading Academy', 'أكاديمية القراءة'], ['Short original texts on the topics of the books, with word help, translations and questions.', 'نصوص أصلية قصيرة حول موضوعات الكتب مع شرح الكلمات والترجمة والأسئلة.'], L => [L.reading.title, L.reading.en, L.reading.ar], (el, L, id) => TY.reader(el, L.reading, 'read', id, () => S.part(id, 'reading')), best('read'));
  academy('listening', ['Listening Academy', 'أكاديمية الاستماع'], ['New dialogues read by your browser’s Turkish voice. The PDF books contain no audio, and their recordings are not on this site.', 'حوارات جديدة يقرأها الصوت التركي في متصفحك. كتب PDF لا تحتوي على صوت، وتسجيلاتها ليست في هذا الموقع.'], L => [L.listening.title, L.listening.en, L.listening.ar], (el, L, id) => TY.listener(el, L.listening, id, () => S.part(id, 'listening')), best('listen'));
  const partDone = p => id => ((S.lesson(id).parts || {})[p] ? u('done', 'تم') : '');
  academy('speaking', ['Speaking Academy', 'أكاديمية التحدث'], ['Everyday conversations in Türkiye. You take one role and answer aloud before you see a model.', 'محادثات يومية في تركيا. تأخذ دورًا وتجيب بصوت عالٍ قبل رؤية النموذج.'], L => [TY.outline(L.id).tr, L.speaking.scene[0], L.speaking.scene[1]], (el, L) => TY.speaker(el, L.speaking), partDone('speaking'));
  academy('writing', ['Writing Academy', 'أكاديمية الكتابة'], ['Guided tasks with useful expressions, a checklist and a model text. Your drafts are saved on this device.', 'مهام موجهة مع عبارات مفيدة وقائمة مراجعة ونص نموذجي. تُحفظ مسوداتك على هذا الجهاز.'], L => [TY.outline(L.id).tr, L.writing.task[0], L.writing.task[1]], (el, L, id) => TY.writer(el, L.writing, id), id => (S.data.writing[id] && S.data.writing[id].text ? u('draft saved', 'مسودة محفوظة') : ''));
})();
