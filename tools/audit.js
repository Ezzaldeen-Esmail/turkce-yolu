/* Measures every lesson. Run: node tools/audit.js  → prints a summary, writes docs/lesson-audit.csv
   It counts things a program can count. It does not judge whether the Turkish is natural. */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
global.window = global; const L = {}, G = [], W = [], B = [], P = {};
global.TY = { add: (l, o) => { (o.grammar || []).forEach(g => G.push(Object.assign({ level: l }, g))); (o.lessons || []).forEach(x => { L[x.id] = Object.assign({ level: l }, x); }); (o.build || []).forEach(b => B.push(b)); }, vocab: (l, r) => r.forEach(x => W.push({ tr: x[0], pos: x[3], lesson: x[5], ex: x[6] })), exam() {}, enrich: (id, o) => { P[id] = o; }, scenario() {} };
for (const l of ['a1', 'a2', 'b1', 'b2', 'c1']) fs.readdirSync(path.join(R, 'data', l)).forEach(f => require(path.join(R, 'data', l, f)));
const low = s => s.toLocaleLowerCase('tr-TR').replace(/[’'].*$/, ''), toks = s => s.split(/[^\p{L}’']+/u).filter(Boolean).map(low);
const ids = Object.keys(L);
/* A1: structures that appear in a lesson before the lesson that teaches them */
const LATER = [['-Iyor', 'a1-3a', /(ı|i|u|ü)yor(um|sun|uz|sunuz|lar)?$/, /^$/], ['to be endings', 'a1-2c', /^(?!.*(ıyor|iyor|uyor|üyor)).*(y[ıiuü]m|y[ıiuü]z|[dt][ae]s[ıi]n|[ıi]m[ıi]z$)$/, /^(bizim|sizin)/], ['-DI past', 'a1-5b', /(m[ae]|[a-zçğıöşü]{2,})[dt][ıiuü](m|n|k|l[ae]r)$/, /^(kendim|kendin|adım|adın|yardım|kadın|aydın|şimdi|haydi)/], ['possessive -Im', 'a1-4a', /^(annem|babam|kardeşim|arkadaşım|arabam|odam|evim|telefonum|adresim|gözlüğüm|çantam)$/, /^$/]];
/* Dictionary words, names and fixed greetings only look like these forms. */
const LIST = new Set([...W.flatMap(w => w.tr.split(/[\s.!?…]+/)).map(low), 'günaydın', 'aydın', 'buldum', 'yüz', 'zeytin', 'koltuk', 'fındık', 'yastık', 'bütün', 'kadın', 'matematik']), NAMES = /^(selim|kerem|yusuf|görüşürüz|hoş|geldin|geldiniz|bulduk|buldum|memnun|müsaitim|nasılsın|nasılsınız|iyiyim)$/;
const at = id => ids.indexOf(id), rows = [];
ids.forEach(id => {
  const l = L[id], gs = G.filter(g => g.lesson === id), ws = W.filter(w => w.lesson === id);
  const ex = gs.flatMap(g => g.ex.map(e => e[0])), items = gs.flatMap(g => g.items), prod = items.filter(i => !['mc', 'match', 'tf'].includes(i[0]));
  const text = [...l.reading.p.map(p => p[0]), ...l.listening.lines.map(x => x[1]), ...l.speaking.dialog.map(d => d[1]), l.writing.model].join(' '), T = toks(text);
  const st = w => { let s = low(w.tr).split(' ')[0].replace(/[.!?…]/g, ''); if (w.pos === 'verb') s = s.replace(/m[ae]k$/, ''); return s.length > 4 ? s.slice(0, -1) : s; };
  const reused = ws.filter(w => { const s = st(w); return s.length > 1 && T.some(t => t.startsWith(s)); }).length;
  const neg = ex.some(s => /değil|yok|m[ıiuüae]yor|m[ae]d[ıi]|m[ae]z|m[ae]m/i.test(low(s) + ' ' + s)), q = ex.some(s => s.includes('?'));
  const early = [];
  if (l.level === 'a1') { const all = [...ex, ...ws.map(w => w.ex), text, ...gs.flatMap(g => g.mistakes.map(m => m[1])), ...items.map(i => (i[0] === 'mc' ? i[1] + ' ' + i[2][i[3]] : ['fill', 'order', 'fix'].includes(i[0]) ? i[1] : ''))].flatMap(toks); LATER.forEach(([n, from, re, not]) => { if (at(id) < at(from)) { const h = [...new Set(all.filter(t => re.test(t) && !not.test(t) && !LIST.has(t) && !NAMES.test(t)))]; if (h.length) early.push(n + ': ' + h.slice(0, 5).join(' ')); } }); }
  const per = gs.length ? ex.length / gs.length : 0, plus = !!P[id], fl = [];
  if (gs.length && per < 6 && !plus) fl.push('few examples'); if (!neg) fl.push('no negative example'); if (!q) fl.push('no question example');
  if (ws.length > 40) fl.push('heavy word list'); if (ws.length && reused / ws.length < .4) fl.push('words not reused'); if (early.length) fl.push('unexplained grammar');
  rows.push({ id, level: l.level, points: gs.length, examples: ex.length, per: +per.toFixed(1), negative: neg, question: q, mistakes: gs.reduce((a, g) => a + g.mistakes.length, 0), items: items.length, production: items.length ? Math.round(100 * prod.length / items.length) : 0, words: ws.length, reused: ws.length ? Math.round(100 * reused / ws.length) : 0, readWords: toks(l.reading.p.map(p => p[0]).join(' ')).length, early: early.join('; '), flags: fl.join(', '), n: fl.length, plus });
});
const csv = v => (/[",;]/.test(v) ? '"' + String(v).replace(/"/g, '""') + '"' : v), K = Object.keys(rows[0]);
fs.mkdirSync(path.join(R, 'docs'), { recursive: true }); fs.writeFileSync(path.join(R, 'docs', 'lesson-audit.csv'), '\ufeff' + [K.join(','), ...rows.map(r => K.map(k => csv(r[k])).join(','))].join('\n') + '\n');
const avg = (a, k) => (a.reduce((s, r) => s + r[k], 0) / a.length).toFixed(1);
['a1', 'a2', 'b1', 'b2', 'c1'].forEach(l => { const a = rows.filter(r => r.level === l); console.log(l, 'lessons', a.length, '| ex/point', avg(a, 'per'), '| words', avg(a, 'words'), 'max', Math.max(...a.map(r => r.words)), '| reused %', avg(a, 'reused'), '| production %', avg(a, 'production'), '| no neg', a.filter(r => !r.negative).length, '| no question', a.filter(r => !r.question).length, '| reading words', avg(a, 'readWords'), '| no grammar', a.filter(r => !r.points).length); });
const gx = {}; G.forEach(g => { gx[g.ex.length] = (gx[g.ex.length] || 0) + 1; }); console.log('examples per point', gx, '| points', G.length, '| points with 1 or 0 mistakes', G.filter(g => g.mistakes.length < 2).length);
if (process.argv[2]) rows.filter(r => r.level === process.argv[2]).forEach(r => console.log(r.id, 'pts', r.points, 'ex', r.examples, 'words', r.words, 'reused', r.reused + '%', 'prod', r.production + '%', '|', r.flags, '|', r.early));
module.exports = { rows, L, G, W, P };
