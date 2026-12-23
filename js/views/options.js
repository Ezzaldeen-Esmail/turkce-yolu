(function () {
  const TY = window.TY, u = TY.u, S = TY.store, V = TY.views;
  V.options = function (el) {
    const s = S.data.set, seg = (name, cur, opts) => `<div class="seg" role="radiogroup">${opts.map(o => `<label><input type="radio" name="${name}" value="${o[0]}" ${String(cur) === String(o[0]) ? 'checked' : ''}><span>${o[1]}</span></label>`).join('')}</div>`;
    el.innerHTML = `<header class="ph1"><h1>${u('Options', 'الخيارات')}</h1></header>
      ${S.saved ? '' : `<p class="note">${u('This browser is blocking storage, so progress will be lost when you close the page. Copy your progress below, or turn off private browsing.', 'هذا المتصفح يمنع التخزين، لذلك سيضيع تقدمك عند إغلاق الصفحة. انسخ تقدمك من الأسفل أو أوقف التصفح الخاص.')}</p>`}
      <section class="set"><div><h2>${u('Explanations and meanings', 'الشرح والمعاني')}</h2></div>${seg('meaning', s.meaning, [['both', 'English + العربية'], ['en', 'English'], ['ar', 'العربية']])}</section>
      <section class="set"><div><h2>${u('Theme', 'المظهر')}</h2></div>${seg('theme', s.theme, [['auto', u('Same as device', 'مثل الجهاز')], ['light', u('Light', 'فاتح')], ['dark', u('Dark', 'داكن')]])}</section>
      <section class="set"><div><h2>${u('Daily goal', 'الهدف اليومي')}</h2><p>${u('Questions per day', 'عدد الأسئلة في اليوم')}</p></div>${seg('goal', s.goal, [[10, 10], [20, 20], [40, 40], [60, 60]])}</section>
      <section class="set"><div><h2>${u('Speech speed', 'سرعة الصوت')}</h2><p>${TY.speech.ready() ? u('A Turkish voice is available.', 'يوجد صوت تركي.') : u('No Turkish voice was found in this browser.', 'لم يُعثر على صوت تركي في هذا المتصفح.')}</p></div>${seg('rate', s.rate, [[0.6, u('Slow', 'بطيء')], [0.85, u('Normal', 'عادي')], [1, u('Fast', 'سريع')]])}</section>
      <section class="block"><h2>${u('Your progress', 'تقدمك')}</h2><p>${u('Progress is stored in this browser only. To move to another device, save a copy here and load it there.', 'يُحفظ التقدم في هذا المتصفح فقط. للانتقال إلى جهاز آخر احفظ نسخة هنا وافتحها هناك.')}</p>
        <div class="row"><button type="button" class="btn" data-b="file">${u('Save to a file', 'احفظ في ملف')}</button><button type="button" class="btn ghost" data-b="copy">${u('Copy as text', 'انسخ كنص')}</button><button type="button" class="btn ghost" data-b="load">${u('Load a saved copy', 'افتح نسخة محفوظة')}</button><button type="button" class="btn ghost danger" data-b="reset">${u('Delete all progress', 'احذف كل التقدم')}</button></div></section>
      <section class="block about"><h2>${u('About this site', 'عن هذا الموقع')}</h2>
        ${TY.p('Türkçe Yolu follows the lesson order, topics, grammar points and word lists of the Yeni İstanbul A1 and A2 books and the B1, B2 and C1 course books it was planned from. Each lesson names the book pages to open.', 'يتبع «طريق التركية» ترتيب الدروس والموضوعات والقواعد وقوائم الكلمات في كتابي Yeni İstanbul A1 و A2 وكتب B1 و B2 و C1 التي بُني عليها. ويذكر كل درس صفحات الكتاب المقابلة.')}
        ${TY.p('The texts, dialogues, example sentences, explanations, exercises and exams were written for this site with AI help. They are supplementary and are not taken from the books. The site has no connection with the publishers.', 'النصوص والحوارات والأمثلة والشروح والتمارين والامتحانات كُتبت لهذا الموقع بمساعدة الذكاء الاصطناعي، وهي مواد إضافية ليست مأخوذة من الكتب، ولا علاقة للموقع بدور النشر.')}
        ${TY.p('Listening uses computer speech. If you find a mistake, please report it through the links below.', 'الاستماع بصوت آلي. إذا وجدت خطأ فأبلغنا عبر الروابط أدناه.')}
        <p class="mut">${u('Font: Rubik, SIL Open Font License.', 'الخط: Rubik برخصة SIL Open Font License.')}</p></section>`;
    el.onchange = e => { const n = e.target.name; if (!n) return; s[n] = n === 'goal' || n === 'rate' ? +e.target.value : e.target.value; S.save(); TY.applySettings(); if (n === 'meaning') TY.shell(); };
    el.onclick = async e => {
      const b = e.target.closest('[data-b]'); if (!b) return; const k = b.dataset.b;
      if (k === 'file') { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([S.export()], { type: 'application/json' })); a.download = 'turkce-yolu-' + TY.day() + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); TY.toast(u('If no file appears, use “Copy as text”.', 'إذا لم يظهر ملف فاستخدم «انسخ كنص».')); }
      if (k === 'copy') { let ok = false; try { await navigator.clipboard.writeText(S.export()); ok = true; } catch (x) { /* shown below */ } if (ok) TY.toast(u('Copied.', 'تم النسخ.')); else TY.dialog(`<h2>${u('Copy this text', 'انسخ هذا النص')}</h2><textarea rows="8" readonly onfocus="this.select()">${TY.esc(S.export())}</textarea>`); }
      if (k === 'reset') { const v = await TY.dialog(`<h2>${u('Delete all progress?', 'حذف كل التقدم؟')}</h2><p>${u('Lessons, words, scores and drafts on this device will be deleted. This cannot be undone.', 'ستُحذف الدروس والكلمات والنتائج والمسودات من هذا الجهاز، ولا يمكن التراجع.')}</p>`, [['no', u('Keep my progress', 'احتفظ بتقدمي')], ['yes', u('Delete all progress', 'احذف كل التقدم'), 'bad']]); if (v === 'yes') { S.reset(); TY.toast(u('Progress deleted.', 'حُذف التقدم.')); location.hash = '#home'; } }
      if (k === 'load') {
        const p = TY.dialog(`<h2>${u('Load a saved copy', 'افتح نسخة محفوظة')}</h2><p>${u('This replaces the progress on this device.', 'سيحل هذا محل التقدم على هذا الجهاز.')}</p><p><input type="file" accept=".json,application/json" aria-label="${u('Saved file', 'الملف المحفوظ')}"></p><textarea rows="5" placeholder="${u('or paste the copied text here', 'أو الصق النص المنسوخ هنا')}"></textarea>`, [['no', u('Cancel', 'إلغاء')], ['yes', u('Load', 'افتح'), 'main']]);
        const d = document.querySelector('.dlg'), ta = d.querySelector('textarea'); d.querySelector('input').onchange = async x => { if (x.target.files[0]) ta.value = await x.target.files[0].text(); };
        if (await p === 'yes') { try { S.import(ta.value); TY.applySettings(); TY.shell(); TY.render(); TY.toast(u('Progress loaded.', 'فُتح التقدم.')); } catch (x) { TY.toast(u('This is not a saved copy from this site. Nothing was changed.', 'هذه ليست نسخة محفوظة من هذا الموقع. لم يتغير شيء.')); } }
      }
    };
  };

  V.search = function (el, args) {
    const q = TY.query || ''; if (!q) { el.innerHTML = `<p class="empty">${u('Type a word in the search box.', 'اكتب كلمة في مربع البحث.')}</p>`; return; }
    const k = TY.fold(q), en = q.toLowerCase(), ar = q.replace(/[ً-ْ]/g, '');
    const rank = w => (TY.fold(w.tr) === k ? 0 : TY.fold(w.tr).startsWith(k) ? 1 : 2);
    const w = TY.words.filter(x => TY.fold(x.tr).includes(k) || x.en.toLowerCase().includes(en) || x.ar.replace(/[ً-ْ]/g, '').includes(ar)).sort((a, b) => rank(a) - rank(b)).slice(0, 20), hit = a => a.some(s => TY.fold(s).includes(k) || s.includes(q));
    const g = TY.grammar.filter(x => hit([x.title, x.en, x.ar])).slice(0, 8), l = TY.allLessons().filter(x => hit([x.tr, x.en, x.ar, x.grammar])).slice(0, 10);
    el.innerHTML = `<header class="ph1"><h1>${u('Search: ', 'بحث: ')}${TY.esc(q)}</h1></header>${w.length ? `<h2>${u('Words', 'الكلمات')}</h2><ul class="wl full">${w.map(TY.wordRow).join('')}</ul>` : ''}${g.length ? `<h2>${u('Grammar', 'القواعد')}</h2><ul class="links">${g.map(x => `<li><a href="#grammar-${x.id}">${TY.t(x.title)}</a> <span class="mut">${u(x.en, x.ar)}</span></li>`).join('')}</ul>` : ''}${l.length ? `<h2>${u('Lessons', 'الدروس')}</h2><ul class="links">${l.map(x => `<li><a href="#${TY.lessons[x.id] ? 'lesson-' + x.id : 'path-' + TY.levelOf(x.id).id}">${TY.levelOf(x.id).name} ${x.code} ${TY.t(x.tr)}</a> <span class="mut">${TY.lessons[x.id] ? u(x.en, x.ar) : u('in preparation', 'قيد الإعداد')}</span></li>`).join('')}</ul>` : ''}${w.length + g.length + l.length ? '' : `<p class="empty">${u('Nothing found. Try the base form of the word, for example “gitmek” for “gidiyorum”.', 'لم نجد شيئًا. جرّب أصل الكلمة، مثل «gitmek» بدل «gidiyorum».')}</p>`}`;
  };
})();
