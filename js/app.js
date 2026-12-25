/* Shell, router and start-up. */
(function () {
  const TY = window.TY, S = TY.store, u = TY.u, $ = s => document.querySelector(s);
  /* Change the name, logo or links here. */
  TY.site = {
    links: [['YouTube', 'https://www.youtube.com/@Python-ezz'], ['GitHub', 'https://github.com/Ezzaldeen-Esmail'], ['LinkedIn', 'https://www.linkedin.com/in/ezzaldeen-esmail-3836b0258/'], ['ResearchGate', 'https://www.researchgate.net/profile/Ezzaldeen-Esmail-3'], ['Instagram', 'https://www.instagram.com/python_reference']]
  };
  const NAV = [['home', 'home', 'Dashboard', 'الرئيسية'], ['path', 'path', 'Learning path', 'مسار التعلم'], null, ['vocab', 'cards', 'Vocabulary', 'المفردات'], ['grammar', 'grammar', 'Grammar', 'القواعد'], ['reading', 'book', 'Reading', 'القراءة'], ['listening', 'ear', 'Listening', 'الاستماع'], ['speaking', 'talk', 'Speaking', 'التحدث'], ['writing', 'pen', 'Writing', 'الكتابة'], null, ['life', 'life', 'Real life', 'مواقف واقعية'], ['play', 'play2', 'Games', 'الألعاب'], ['practice', 'practice', 'Practice', 'التدريب'], ['mistakes', 'again', 'Mistake notebook', 'دفتر الأخطاء'], ['exams', 'exam', 'Exams', 'الامتحانات'], ['options', 'options', 'Options', 'الخيارات']];

  const dark = () => { const t = S.data.set.theme; return t === 'dark' || (t === 'auto' && (document.documentElement.dataset.theme0 ? document.documentElement.dataset.theme0 === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches)); };
  TY.applySettings = function () { const r = document.documentElement; r.dataset.theme = dark() ? 'dark' : 'light'; r.dataset.meaning = S.data.set.meaning; r.lang = S.data.set.meaning === 'ar' ? 'ar' : 'en'; r.dir = S.data.set.meaning === 'ar' ? 'rtl' : 'ltr'; const b = $('#theme'); if (b) b.innerHTML = TY.icon(dark() ? 'sun' : 'moon'); };

  TY.shell = function () {
    const ext = l => `<a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`;
    $('#side').innerHTML = `<a class="brand" href="#home"><img src="assets/logo-192.png" width="52" height="52" alt=""><span><b lang="tr">Türkçe Yolu</b><small>${u('by Python Reference', 'من Python Reference')}</small></span></a>
      <nav aria-label="${u('Main', 'الرئيسية')}"><ul>${NAV.map(n => (n ? `<li><a href="#${n[0]}" data-n="${n[0]}">${TY.icon(n[1])}<span>${u(n[2], n[3])}</span>${n[0] === 'vocab' ? '<i class="num" id="due"></i>' : ''}</a></li>` : '<li class="gap" role="presentation"></li>')).join('')}</ul></nav>
      <a class="yt" href="${TY.site.links[0][1]}" target="_blank" rel="noopener">${TY.icon('play')}<span>${u('Python Reference on YouTube', 'Python Reference على يوتيوب')}</span></a>`;
    $('#menu').innerHTML = TY.icon('menu'); $('#menu').setAttribute('aria-label', u('Menu', 'القائمة'));
    $('#theme').setAttribute('aria-label', u('Switch between light and dark', 'التبديل بين الفاتح والداكن'));
    $('#find').innerHTML = `<label class="srch">${TY.icon('search')}<input type="search" placeholder="${u('Search words and lessons', 'ابحث عن كلمة أو درس')}" aria-label="${u('Search', 'بحث')}" value="${TY.esc(TY.query || '')}"></label>`;
    $('#foot').innerHTML = `<img src="assets/logo-192.png" width="64" height="64" alt="Python Reference"><div><p>${u('Made by Ezzaldeen Esmail, Python Reference', 'من إعداد Ezzaldeen Esmail، ‏Python Reference')}</p><p class="soc">${TY.site.links.map(ext).join('')}</p></div>`;
    mark();
  };
  let name = '';
  function mark() {
    document.querySelectorAll('#side [data-n]').forEach(a => { if (a.dataset.n === (name === 'lesson' || name === 'check' ? 'path' : name === 'daily' ? 'home' : name === 'place' ? 'exams' : name)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    const d = S.due().length, e = $('#due'); if (e) { e.textContent = d || ''; e.title = u('words due today', 'كلمات للمراجعة اليوم'); }
    const s = S.streak(); $('#streak').innerHTML = s ? TY.icon('flame') + `<b class="num">${s}</b><span>${u(s === 1 ? 'day' : 'days', 'يوم')}</span>` : ''; $('#streak').title = u('Study days in a row. One rest day a week does not break it', 'أيام دراسة متتالية. يوم راحة واحد في الأسبوع لا يقطعها');
  }

  /* Routes are plain hashes: #lesson-a1-2b-words, #grammar-a1-loc */
  TY.render = function () {
    const p = (location.hash.slice(1) || 'home').split('-'); name = TY.views[p[0]] ? p[0] : 'home';
    TY.speech.stop(); document.querySelectorAll('dialog').forEach(d => d.close());
    const old = $('#view'), el = document.createElement('div'); el.id = 'view'; el.className = 'v-' + name; old.replaceWith(el);
    try { TY.views[name](el, name === p[0] ? p.slice(1).map(decodeURIComponent) : []); }
    catch (e) { console.error(e); el.innerHTML = `<p class="empty">${u('This page could not be opened.', 'تعذّر فتح هذه الصفحة.')} <a href="#home">${u('Go to the dashboard', 'إلى الرئيسية')}</a></p>`; }
    mark(); TY.game.check();
    const h = el.querySelector('h1,h2'); document.title = (h && name !== 'home' ? h.textContent.trim().slice(0, 50) + ' | ' : '') + 'Türkçe Yolu';
  };
  const drawer = on => { document.body.classList.toggle('open', on); $('#menu').setAttribute('aria-expanded', on); };

  S.load(); if (document.documentElement.dataset.theme) document.documentElement.dataset.theme0 = document.documentElement.dataset.theme;
  TY.applySettings();
  TY.load(() => {
    TY.shell(); TY.applySettings(); TY.render();
    window.addEventListener('hashchange', () => { drawer(false); TY.render(); window.scrollTo(0, 0); });
    /* A link to the page that is already open draws it again, for example after an exercise. */
    document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (a && a.getAttribute('href') === location.hash && !a.classList.contains('skip')) { e.preventDefault(); TY.render(); window.scrollTo(0, 0); } });
    document.addEventListener('ty-voices', () => { if (/^#(listening|options|exams|life)|listening$/.test(location.hash) && !document.querySelector('.quiz')) TY.render(); });
    $('#menu').onclick = () => drawer(!document.body.classList.contains('open')); $('#shade').onclick = () => drawer(false);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') drawer(false); });
    $('#side').addEventListener('click', e => { if (e.target.closest('a')) drawer(false); });
    $('#theme').onclick = () => { S.data.set.theme = dark() ? 'light' : 'dark'; S.save(); TY.applySettings(); if (name === 'options') TY.render(); };
    let t; $('#find').oninput = e => { TY.query = e.target.value.trim(); clearTimeout(t); t = setTimeout(() => { if (location.hash === '#search') TY.render(); else if (TY.query) location.hash = '#search'; }, 250); };
    $('#find').onsubmit = () => false;
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', TY.applySettings);
    /* Study time: counts only while the page is visible and used in the last minute */
    let last = Date.now(); ['pointerdown', 'keydown', 'scroll'].forEach(x => addEventListener(x, () => { last = Date.now(); }, { passive: true }));
    setInterval(() => { if (!document.hidden && Date.now() - last < 60000) S.tick(15); }, 15000);
  }, err => { $('#view').innerHTML = `<p class="empty">A file of the site is missing: ${TY.esc(err.message)}. Upload the whole folder, including data.</p>`; });
})();
