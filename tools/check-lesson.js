/* Checks the full lessons and the real-life scenarios: every -DA ending, answer keys, hints that give the answer away, test questions repeated from practice, role-play paths, both languages.
   Run: node tools/check-lesson.js   (a language check by a teacher is still needed: a script cannot judge naturalness) */
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '..', 'data');
const IDS = new Set(), W = [], V = {}, P = {}, C = {}; global.window = global;
require('../js/core/registry.js'); const REAL = global.TY.enrich;
global.TY = Object.assign(global.TY, { add(l, o) { (o.grammar || []).forEach(g => IDS.add(g.id)); }, exam() {}, vocab: (l, r) => r.forEach(x => { W.push(x[0]); (V[x[5]] = V[x[5]] || []).push(x[0]); }), enrich: (i, o) => { REAL(i, o); P[i] = o; }, scenario: (i, o) => { C[i] = o; } });
for (const l of ['a1', 'a2', 'b1', 'b2', 'c1']) for (const f of fs.readdirSync(path.join(D, l))) require(path.join(D, l, f));
require(path.join(D, 'life', 'index.js')); TY.life.filter(x => x.ready).forEach(x => require(path.join(D, 'life', x.id + '.js')));
const low = s => s.toLocaleLowerCase('tr-TR'), bad = []; let n = 0, ends = 0;
const say = (w, m) => bad.push(w + ': ' + m), known = new Set(W.map(low));
const right = st => { const s = low(st).replace(/[’']/g, ''), v = [...s].reverse().find(c => 'aıoueiöüâîû'.includes(c)); return ('fstkçşhp'.includes(s.slice(-1)) ? 't' : 'd') + (/(saat|rol|dikkat|festival|hayal|ihtimal|^h[aâ]l|metal)$/.test(s) ? 'e' : 'aıouâû'.includes(v) ? 'a' : 'e'); };
const HI = { a: 'ı', ı: 'ı', o: 'u', u: 'u', e: 'i', i: 'i', ö: 'ü', ü: 'ü' };
/* The regular form of an ending like the given one: -DA, -lAr, mI, -lI, -(y)Im */
const want = (st, a) => { const s = low(st).replace(/[’']/g, ''), v = [...s].reverse().find(c => HI[c]); a = low(a).replace(/^[-’']/, ''); const ab = a.match(/^(y?)[ae](bil.*)$/); if (ab) return ('aeıioöuü'.includes(s.slice(-1)) ? 'y' : '') + ('aıou'.includes(v) ? 'a' : 'e') + ab[2]; if (/.ki$/.test(a)) return want(st, a.slice(0, -2)) + 'ki'; let p = /(saat|rol|dikkat|festival|hayal|ihtimal|^h[aâ]l|metal)$/.test(s) ? 'e' : v, out = '';
  if (/^[dt]/.test(a)) a = ('fstkçşhp'.includes(s.slice(-1)) ? 't' : 'd') + a.slice(1);
  if (/^[yns][aeıiuü]/.test(a) && !'aeıioöuü'.includes(s.slice(-1)) && !/^s([ıiuü][nz]|[ae](n|m|k|l[ae]r|y[dm][ıi].*)?$|[ae]n)/.test(a)) a = a.slice(1);
  for (const c of a) { let x = c; if ('ae'.includes(c)) x = 'aıou'.includes(p) ? 'a' : 'e'; else if ('ıiuü'.includes(c)) x = HI[p]; if ('aeıioöuü'.includes(x)) p = x; out += x; } return out; };
const skip = /^(ada|oda|orada|sade|hata|pasta|orta|harita|usta|hafta|da|de|adet|karta|bir de)$/;
const turkish = (w, s) => { (s.match(/[\p{L}’]+/gu) || []).forEach(t => { const m = low(t).match(/^(.{2,}?)(’)?([dt][ae])$/u); if (!m || skip.test(low(t))) return; if (!known.has(m[1]) && !m[2] && !/^(bura|ora|şura|nere|kim|katt?|buzdolabın|cumartesi|beş|iki)$/.test(m[1])) return; ends++; if (m[3] !== right(m[1])) say(w, `ending in “${t}” should be -${right(m[1])}`); }); };
const both = (w, a, b) => { if (!a || !b) say(w, 'one language is missing'); if (/[\u0600-\u06ff]/.test(a || '')) say(w, 'Arabic in the English text'); if (b && !/[\u0600-\u06ff]/.test(b)) say(w, 'no Arabic: ' + b); };
const item = (w, x) => {
  n++; if (!IDS.has(x[0])) say(w, 'no such rule: ' + x[0]); const i = x[1], k = i[0], o = i.find((v, j) => j && v && typeof v === 'object' && !Array.isArray(v)) || {};
  const ans = { mc: () => i[2][i[3]], suf: () => i[2], fill: () => i[2].split('|')[0], fix: () => i[2], do: () => i[4], tr: () => i[3], build: () => i[2], order: () => i[1] }[k]; const a = ans ? ans() : '';
  if (ans && !a) say(w, 'no answer in ' + JSON.stringify(i).slice(0, 80));
  if (k === 'suf') { const st = i[1].split(' ').find(t => t.includes('___')).split('___')[0]; const s2 = o.stem || st; ends++; if (!s2) say(w, 'no stem: ' + i[1]); else if (want(s2, i[2]) !== i[2].replace('’', '')) say(w, `${s2} takes ${want(s2, i[2])}, not ${i[2]}`); if (!i[3].includes(i[2])) say(w, 'answer is not an option'); }
  if (k === 'fill' && o.stem) { ends++; if (want(o.stem, i[2]) !== i[2].replace('’', '')) say(w, `${o.stem} takes ${want(o.stem, i[2])}`); }
  if (k === 'mc') { if (new Set(i[2].map(String)).size < i[2].length) say(w, 'double option'); if (o.no) Object.keys(o.no).forEach(z => { const p = i[2].map(q => (Array.isArray(q) ? q[0] : q)); if (!p.includes(z) || p.indexOf(z) === i[3]) say(w, 'reason for an unknown or right option: ' + z); }); }
  if (typeof a === 'string' && k !== 'fix') turkish(w, k === 'fill' || k === 'suf' ? i[1].replace('___', a) : a.split('|')[0]);
  (o.hint ? (Array.isArray(o.hint[0]) ? o.hint : [o.hint]) : []).forEach(h => { both(w, h[0], h[1]); if (typeof a === 'string' && k !== 'fill' && k !== 'suf' && (' ' + low(h[0]).replace(/[^\p{L}]+/gu, ' ') + ' ').includes(' ' + low(a).replace(/[^\p{L}]+/gu, ' ').trim() + ' ')) say(w, 'the hint contains the answer'); if ((k === 'suf' || k === 'fill') && new RegExp('-' + a.replace('’', '') + '\\b').test(h[0])) say(w, 'the hint contains the ending'); });
  if (k === 'mc' && !o.pr && /\b(the|you|which|what|means|is|are)\b/i.test(i[1])) say(w, 'the prompt has no Arabic: ' + i[1]);
  if (o.pr) both(w, i[1], o.pr);
  if (o.no) Object.values(o.no).forEach(r => both(w, r[0], r[1]));
  return k === 'mc' ? i[1] + a : i[k === 'do' ? 3 : 1];
};
for (const id in P) {
  const p = P[id], seen = new Set(), used = [...p.guided, ...p.practice, ...p.rules.flatMap(r => r.check || []), ...p.intro.notice, ...(p.warm || [])];
  used.forEach(x => seen.add(item(id, x))); p.test.forEach(x => { const q = item(id + ' test', x); if (seen.has(q)) say(id, 'test repeats: ' + q); });
  [...p.can, ...p.rules.flatMap(r => [r.h, ...r.p]), p.mission.title, p.mission.task, ...p.mission.steps, p.summary.task].forEach(x => both(id, x[0], x[1]));
  p.graded.flatMap(g => g.ex).forEach(e => { turkish(id, e[0]); both(id, e[1], e[2]); }); p.intro.lines.forEach(l => { turkish(id, l[1]); both(id, l[2], l[3]); }); p.recall.forEach(r => { turkish(id, r[2]); both(id, r[0], r[1]); });
  p.slips.forEach(s => { turkish(id, s.good); both(id, s.why[0], s.why[1]); if (s.bad === s.good) say(id, 'slip without a mistake'); }); turkish(id, p.mission.model); turkish(id, p.summary.model); p.dictation.concat(p.aloud.map(a => [a])).forEach(d => turkish(id, d[0]));
  const okParts = (w, a) => { if (!Array.isArray(a) || !a.every(z => Array.isArray(z) && z.length === 4 && 'sponcqetx'.includes(z[1]) && z.every(y => typeof y === 'string'))) say(id, 'word parts have the wrong shape: ' + w); };
  p.rules.forEach(x => (x.check || []).forEach(c => { const q = Array.isArray(c[1]) && /^[abc]\d-/.test(c[0]) ? c[1] : c; if (!['mc', 'suf', 'pick', 'tf'].includes(q[0])) say(id, 'a rule check must be a choice, not ' + q[0]); const e = q[4]; if (q[0] === 'mc' && typeof e === 'string' && e.length < 11) say(id, 'rule check explanation too short: ' + e); }));
  p.rules.forEach(x => (x.parts || []).forEach(z => { okParts(x.h[0], z[0]); both(id, z[1], z[2]); })); if (p.later) okParts('later', p.later[2]); if (p.later) both(id, p.later[0], p.later[1]);
  p.rules.forEach(x => { if (x.build && !Array.isArray(x.build)) x.build.words.forEach(b => { ends++; if (want(b[0], b[1]) !== b[1] || !x.build.ends.includes(b[1])) say(id, `builder: ${b[0]} takes ${want(b[0], b[1])}`); }); (x.table ? x.table.rows : []).forEach(row => { if (row.length !== x.table.head.length) say(id, 'table row of the wrong length in ' + x.h[0]); }); });
  (p.sets || []).forEach(s => { both(id, s.tip[0], s.tip[1]); [s.from, s.to].forEach(x => { if (!V[id].includes(x)) say(id, 'set word not in this lesson: ' + x); }); });
  if (p.sets) { const at = x => V[id].indexOf(x); p.sets.forEach((s, j) => { const next = j + 1 < p.sets.length ? at(p.sets[j + 1].from) : V[id].length; if (at(s.to) + 1 !== next) say(id, 'words missing after the set ' + s.h[0]); }); if (at(p.sets[0].from)) say(id, 'words missing before the first set'); }
  p.core.flatMap(c => c.w).forEach(w => { if (!W.includes(w[0])) say(id, 'not in the word list: ' + w[0]); w[1].concat(w[2]).forEach(f => { turkish(id, f[0]); both(id, f[1], f[2]); }); });
}
for (const id in C) {
  const c = C[id]; both(id, c.listen[0], c.listen[1]); c.words.concat(c.phrases).forEach(w => { turkish(id, w[0]); both(id, w[1], w[2]); }); c.can.concat(c.notes, c.again, [c.scene, c.role.goal]).forEach(w => both(id, w[0], w[1])); c.role.recap.forEach(r => { both(id, r[0], r[1]); turkish(id, r[2]); }); c.q.forEach(x => item(id, x)); c.lines.forEach(l => { turkish(id, l[1]); both(id, l[2], l[3]); });
  const st = c.role.steps, reach = new Set(), ends2 = new Set(); (function go(k) { if (reach.has(k)) return; reach.add(k); if (!st[k]) return say(id, 'no step ' + k); turkish(id, st[k].say[1]); both(id, st[k].say[2], st[k].say[3]); if (st[k].end) { ends2.add(k); return; } if (!st[k].opts.some(o => o[2])) say(id, 'no good answer in ' + k); st[k].opts.forEach(o => { both(id, o[3], o[4]); go(o[1]); }); })(c.role.start);
  Object.keys(st).forEach(k => { if (!reach.has(k)) say(id, 'step never reached: ' + k); }); if (!ends2.size) say(id, 'the call never ends');
}
console.log(`${Object.keys(P).length} full lesson(s), ${Object.keys(C).length} scenario(s): ${n} questions and ${ends} endings checked, ${bad.length} problem(s)`); bad.forEach(b => console.log('- ' + b)); process.exit(bad.length ? 1 : 0);
