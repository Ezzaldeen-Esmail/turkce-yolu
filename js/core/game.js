/* Points, ranks, stars and badges. The rules are explained in docs/GAMES.md. Nothing here is sent anywhere. */
(function () {
  const TY = window.TY, S = TY.store, u = TY.u, G = TY.game = {};
  const P = () => S.data.play;
  G.on = () => S.data.set.game;
  G.hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.codePointAt(0), 16777619); return (h >>> 0).toString(36); };

  /* ---------- Points ----------
     Writing counts more than choosing. A question earns once a day. Choosing earns less in every further round of the same set.
     A choice made in under 0.9 seconds earns nothing. */
  const BASE = { choice: 1, order: 2, match: 2, text: 3 }, FALL = [1, 0.5, 0.25, 0];
  const today = () => { const p = P(); if (p.day !== TY.day()) { p.day = TY.day(); p.seen = {}; p.rounds = {}; } return p; };
  G.add = n => { if (!n) return; P().pts = Math.round((P().pts + n) * 100) / 100; const d = S.data.days[TY.day()]; if (d) d.p = Math.round(((d.p || 0) + n) * 100) / 100; S.save(); };
  G.bonus = n => { G.add(n); };
  G.round = title => { const r = today().rounds, k = G.hash(title); r[k] = (r[k] || 0) + 1; return FALL[Math.min(FALL.length, r[k]) - 1]; };
  G.earn = (q, due) => {
    const p = today(), k = G.hash(q.pk || (TY.quiz.key(q) || q.prompt + '|' + (q.answer || '')) + q.type), ms = q.ms === undefined ? Date.now() - (q.t0 || 0) : q.ms;
    if (q.type === 'text' || q.type === 'order') p.text++;
    if (due) p.onDue++;
    if (p.seen[k]) return 0; p.seen[k] = 1;
    let n = BASE[q.type] || 1; if (q.type === 'choice') n = ms < 900 ? 0 : n * (q.f === undefined ? 1 : q.f);
    if (due) n += 3; G.add(n); return n;
  };

  /* ---------- Ranks: effort, never a language level ---------- */
  G.RANKS = [[0, 'Çırak', 'apprentice', 'متدرب'], [200, 'Çalışkan Çırak', 'hard-working apprentice', 'متدرب مجتهد'], [600, 'Kalfa', 'journeyman', 'صانع'], [1500, 'Deneyimli Kalfa', 'experienced journeyman', 'صانع خبير'], [3500, 'Usta Adayı', 'candidate for master', 'مرشح للأستاذية'], [8000, 'Usta', 'master', 'أستاذ الصنعة']];
  G.rank = () => { const p = P().pts, i = G.RANKS.reduce((a, r, j) => (p >= r[0] ? j : a), 0), a = G.RANKS[i], b = G.RANKS[i + 1]; return { i, r: a, next: b, pct: b ? Math.floor(100 * (p - a[0]) / (b[0] - a[0])) : 100, pts: Math.floor(p) }; };
  G.starRow = n => (G.on() ? `<span class="stars" role="img" aria-label="${u(`${n} of 3 stars`, `${n} من 3 نجوم`)}">${[1, 2, 3].map(i => TY.icon('star', i <= n ? 'full' : '')).join('')}</span>` : '');

  /* ---------- Badges: [id, Turkish name, what for (en, ar), have, need] ---------- */
  const done = () => TY.allLessons().filter(l => S.isDone(l.id)).length, learned = () => TY.words.filter(w => S.status(w.key) === 'learned').length, checks = () => Object.values(P().check).filter(c => c.best >= 75).length, three = () => TY.allLessons().filter(l => S.stars(l.id) === 3).length;
  const lvl = id => { const l = TY.level(id); return [() => S.levelDone(l), l.lessons.length]; };
  let list;
  G.badges = () => list || (list = [
    ['l1', 'İlk Adım', 'Finish your first lesson', 'أنهِ أول درس', done, 1],
    ['l10', 'On Taş', 'Finish 10 lessons', 'أنهِ 10 دروس', done, 10],
    ['l50', 'Yarı Yol', 'Finish 54 lessons, half the way', 'أنهِ 54 درسًا، نصف الطريق', done, 54],
    ['a1', 'A1 Duvarı', 'Finish every A1 lesson', 'أنهِ كل دروس A1', ...lvl('a1')],
    ['a2', 'A2 Duvarı', 'Finish every A2 lesson', 'أنهِ كل دروس A2', ...lvl('a2')],
    ['b1', 'B1 Duvarı', 'Finish every B1 lesson', 'أنهِ كل دروس B1', ...lvl('b1')],
    ['b2', 'B2 Duvarı', 'Finish every B2 lesson', 'أنهِ كل دروس B2', ...lvl('b2')],
    ['c1', 'C1 Duvarı', 'Finish every C1 lesson', 'أنهِ كل دروس C1', ...lvl('c1')],
    ['w100', 'Yüz Kelime', 'Learn 100 words for good', 'احفظ 100 كلمة', learned, 100],
    ['w500', 'Kelime Hazinesi', 'Learn 500 words for good', 'احفظ 500 كلمة', learned, 500],
    ['m10', 'Tamirci', 'Repair 10 old mistakes', 'أصلح 10 أخطاء قديمة', () => S.data.solved, 10],
    ['m50', 'Usta Tamirci', 'Repair 50 old mistakes', 'أصلح 50 خطأً قديمًا', () => S.data.solved, 50],
    ['t100', 'Kalem', 'Write 100 right answers', 'اكتب 100 إجابة صحيحة', () => P().text, 100],
    ['t1000', 'Yazar', 'Write 1,000 right answers', 'اكتب 1000 إجابة صحيحة', () => P().text, 1000],
    ['d100', 'İyi Hafıza', 'Remember 100 words on their review day', 'تذكّر 100 كلمة في يوم مراجعتها', () => P().onDue, 100],
    ['s7', 'Yedi Gün', 'Study 7 days in a row', 'ادرس 7 أيام متتالية', S.streak, 7],
    ['s30', 'Otuz Gün', 'Study 30 days in a row', 'ادرس 30 يومًا متتاليًا', S.streak, 30],
    ['c1x', 'Kapı Açıldı', 'Pass your first unit checkpoint', 'انجح في أول اختبار وحدة', checks, 1],
    ['c10x', 'On Kapı', 'Pass 10 unit checkpoints', 'انجح في 10 اختبارات وحدات', checks, 10],
    ['k3', 'Unutmadım', 'Earn three stars in 5 lessons', 'احصل على ثلاث نجوم في 5 دروس', three, 5],
    ['g6', 'Oyuncu', 'Play every kind of game', 'العب كل أنواع الألعاب', () => ['ek', 'av', 'tren', 'hata', 'kulak', 'sehir'].filter(g => P().n[g] || (g === 'kulak' && !TY.speech.ready())).length, 6],
    ['e1', 'Sınav Günü', 'Pass a mixed level exam', 'انجح في امتحان شامل', () => S.data.exams.filter(e => e.type === 'mixed' && e.pct >= 60).length, 1],
    ['h1', 'Şehirli', 'Finish the six chapters of the city story', 'أنهِ الفصول الستة من قصة المدينة', () => Object.keys(P().story).length, 6]
  ]);
  G.check = () => {
    if (!TY.curriculum.length) return; const have = P().badges, fresh = G.badges().filter(b => !have[b[0]] && b[4]() >= b[5]);
    const r = G.rank().i, up = P().rank !== undefined && r > P().rank; if (P().rank !== r) { P().rank = r; S.save(); }
    if (fresh.length) { fresh.forEach(b => { have[b[0]] = Date.now(); }); S.save(); }
    if (!G.on()) return;
    if (up) G.cheer(TY.icon('medal'), `${u('New rank: ', 'رتبة جديدة: ')}${G.RANKS[r][1]}`);
    else if (fresh.length === 1) G.cheer(TY.icon('medal'), `${u('New badge: ', 'وسام جديد: ')}${fresh[0][1]}`);
    else if (fresh.length) G.cheer(TY.icon('medal'), u(`${fresh.length} new badges`, `${fresh.length} أوسمة جديدة`));
  };
  G.cheer = (icon, text) => { document.querySelectorAll('.cheer').forEach(x => x.remove()); const d = document.createElement('div'); d.className = 'glazing cheer'; d.setAttribute('role', 'status'); d.innerHTML = `${icon}<b>${TY.esc(text)}</b>`; document.body.appendChild(d); setTimeout(() => d.remove(), 3200); };

  /* Two short tones, only when the learner has turned sounds on. */
  let ac; G.sound = ok => { if (!S.data.set.sound) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); (ok ? [660, 880] : [300, 240]).forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * 0.11; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.09, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.16); }); } catch (e) { /* no sound */ } };

  /* ---------- How was this lesson? ---------- */
  const RATE = [['easy', 'Easy', 'سهل'], ['right', 'Just right', 'مناسب'], ['hard', 'Hard', 'صعب']];
  const THEN = { easy: ['Then we will ask you about it less often. Try the unit checkpoint next.', 'إذن سنسألك عنه أقل. جرّب اختبار الوحدة بعد ذلك.'], right: ['Good. It comes back on its normal review days.', 'جيد. سيعود في أيام المراجعة المعتادة.'], hard: ['Then your daily quiz and games will bring it back first.', 'إذن سيعيده الاختبار اليومي والألعاب أولًا.'] };
  const inner = id => { const r = P().rate[id]; return `<h3 class="first">${u('How was this lesson?', 'كيف كان هذا الدرس؟')}</h3><div class="row">${RATE.map(x => `<button type="button" class="btn sm ${r === x[0] ? '' : 'ghost'}" data-rate="${id}|${x[0]}" aria-pressed="${r === x[0]}">${u(x[1], x[2])}</button>`).join('')}</div>${r ? `<p>${u(THEN[r][0], THEN[r][1])}</p>` : ''}<p class="mut">${u('Your answer stays on this device and only chooses your practice.', 'تبقى إجابتك على هذا الجهاز وتُستخدم لاختيار تدريبك فقط.')} <button type="button" class="lnk" data-tell="${id}">${u('Tell the author', 'أخبر صاحب الموقع')}</button></p>`; };
  TY.rateBox = id => `<div class="rate" data-r="${id}">${inner(id)}</div>`;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-rate],[data-tell]'); if (!b) return;
    if (b.dataset.rate) { const [id, v] = b.dataset.rate.split('|'); P().rate[id] = v; S.save(); const box = b.closest('.rate'); box.innerHTML = inner(id); box.querySelector('[aria-pressed=true]').focus(); return; }
    const o = TY.outline(b.dataset.tell), t = `${o.id.split('-')[0].toUpperCase()} ${o.code} ${o.tr}`, ig = TY.site.links.find(l => l[0] === 'Instagram');
    TY.dialog(`<h2>${u('Tell the author', 'أخبر صاحب الموقع')}</h2><p>${u(`What was good or wrong in ${t}? Nothing is sent from here: choose where to write.`, `ما الجيد أو الخطأ في ${t}؟ لا يُرسل شيء من هنا، اختر أين تكتب.`)}</p><ul class="links"><li><a target="_blank" rel="noopener" href="https://github.com/Ezzaldeen-Esmail/turkce-yolu/issues/new?title=${encodeURIComponent(t)}">GitHub</a> <span class="mut">${u('public, needs a free account', 'علني ويحتاج إلى حساب مجاني')}</span></li><li><a target="_blank" rel="noopener" href="${ig[1]}">Instagram</a> <span class="mut">${u('a private message', 'رسالة خاصة')}</span></li></ul>`);
  });
})();
