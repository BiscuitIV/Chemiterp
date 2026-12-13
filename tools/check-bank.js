#!/usr/bin/env node
/* Bank checker for the Final trainer. Runs the bank, its generators and app.js together in a vm with DOM stubs, then
   checks every hand-written question and SEEDS generated questions per slot:
   - typing the shown answer gets full marks with no precision note; the raw answer gets full marks too
   - numeric traps return their own message and are not within tolerance of the answer
   - formula and species traps return their own message
   - every equation balances in atoms and charge; empirical formulas are in lowest terms
   - order parts have 3 items and a permutation answer; choice answers are in range with distinct options
   - no NaN, undefined or Infinity in any text; a step has at most one ' || '
   - a generated question is the same for the same seed, and its points match the slot's points in the first exam
   Usage: node tools/check-bank.js [seeds per slot, default 300] [slot to check only]   */
const fs = require('fs'), path = require('path'), vm = require('vm');
const SRC = path.join(__dirname, '..', 'src');
const SEEDS = +process.argv[2] || 300, ONLY = +process.argv[3] || 0;
const read = f => fs.readFileSync(path.join(SRC, f), 'utf8');
const gen = fs.existsSync(path.join(SRC, 'final-gen.js')) ? read('final-gen.js') : '';
const el = () => ({ innerHTML: '', textContent: '', addEventListener() {}, querySelector: () => null, scrollIntoView() {} });
const store = {};
const ctx = {
  console, Math, JSON, Date, Number, String, Object, Array, Set, Map, RegExp, isNaN, parseFloat, parseInt, Infinity, NaN,
  document: { getElementById: el, querySelector: () => null },
  localStorage: { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); } },
  matchMedia: () => ({ matches: true }), setInterval: () => 0, scrollTo() {}, addEventListener() {},
  __SEEDS: SEEDS, __ONLY: ONLY
};
ctx.window = ctx;
const harness = String.raw`
;(function () {
const errs = [];
const SUPN = '⁰¹²³⁴⁵⁶⁷⁸⁹';
/* "4.28 × 10¹⁴ Hz" → "4.28e14"; "−566.0 kJ" → "566.0" with sign "-". */
function showNum(show) {
  const m = String(show).replace(/<[^>]+>/g, '').match(/^\s*([+−-]?)\s*(\d+(?:\.\d*)?)(?:\s*×\s*10([⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+))?/);
  if (!m) return null;
  const exp = m[3] ? (m[3][0] === '⁻' ? '-' : '') + [...m[3].replace('⁻', '')].map(c => SUPN.indexOf(c)).join('') : '';
  return { sign: m[1] === '−' || m[1] === '-' ? '-' : '+', val: m[2] + (exp ? 'e' + exp : '') };
}
function draftOf(p, useShow) {
  if (p.type === 'num') {
    const s = useShow && p.show != null ? showNum(p.show) : null;
    if (s) return p.signed ? { sign: s.sign, val: s.val } : { sign: null, val: (s.sign === '-' ? '-' : '') + s.val };
    return p.signed ? { sign: p.answer < 0 ? '-' : '+', val: String(Math.abs(p.answer)) } : { sign: null, val: String(p.answer) };
  }
  if (p.type === 'choice') return p.answer;
  if (p.type === 'order') return p.answer.slice();
  if (p.type === 'formation') return p.rows.map(r => r.coef + ' ' + plain(r.options[r.answer])).join(' + ');
  if (p.type === 'exponents') return p.answer.map(String);
  if (p.type === 'formula' || p.type === 'equation') return p.answer;
  if (p.type === 'species') return p.answer.join(', ');
  if (p.type === 'grid') return p.rows.map((r, ri) => p.cols.map((c, ci) => p.answer[ri].includes(ci)));
  return null;
}
const chargeOf = f => { if (f === 'e^-') return -1; const m = f.match(/\^(\d*)([+-])$/); return m ? (m[2] === '-' ? -1 : 1) * (+m[1] || 1) : 0; };
function balance(eq) {
  const terms = parseEquation(eq);
  if (!terms) return 'cannot parse';
  const atoms = [{}, {}], q = [0, 0];
  for (const t of terms) {
    const f = t.readings[0].f;
    if (t.readings.length > 1) return 'ambiguous species ' + t.raw;
    if (f !== 'e^-') {
      const c = elementCounts(f);
      if (!c) return 'unreadable ' + f;
      for (const k in c) atoms[t.side][k] = (atoms[t.side][k] || 0) + c[k] * t.c;
    }
    if (p_states_required && f !== 'e^-' && !t.readings[0].state) return 'no state on ' + f;
    q[t.side] += chargeOf(f) * t.c;
  }
  const ks = new Set([...Object.keys(atoms[0]), ...Object.keys(atoms[1])]);
  for (const k of ks) if (Math.abs((atoms[0][k] || 0) - (atoms[1][k] || 0)) > 1e-9) return 'atoms of ' + k + ' do not balance';
  if (Math.abs(q[0] - q[1]) > 1e-9) return 'charge ' + q[0] + ' vs ' + q[1];
  const cs = terms.map(t => t.c);
  if (cs.some(c => !Number.isInteger(c))) return 'fractional coefficient';
  const g = cs.reduce((a, b) => { while (b) [a, b] = [b, a % b]; return a; });
  if (g !== 1) return 'coefficients share factor ' + g;
  return '';
}
let p_states_required = true;
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
function checkQ(q, where, pts) {
  const bad = m => errs.push(where + ': ' + m);
  if (!q || !q.parts) { bad('no question'); return; }
  if (pts != null && q.pts !== pts) bad('pts ' + q.pts + ' but slot is worth ' + pts);
  const txt = JSON.stringify(q);
  if (/\bNaN\b|\bundefined\b|\bInfinity\b/.test(txt)) bad('NaN/undefined/Infinity in text');
  q.steps.forEach((s, i) => { if (String(s).split(' || ').length > 2) bad('step ' + i + ' has two " || "'); });
  if (!q.steps.length) bad('no steps');
  q.parts.forEach((p, i) => {
    const w = where + ' part ' + i + ' (' + (p.label || p.type) + ')';
    const b = m => errs.push(w + ': ' + m);
    let r;
    try { r = gradePart(p, draftOf(p, false), q); } catch (e) { b('grading threw ' + e.message); return; }
    if (!r.ok) b('own answer not accepted: ' + r.msg);
    if (p.type === 'num') {
      if (typeof p.answer !== 'number' || !isFinite(p.answer)) b('answer not a number');
      if (p.show == null) b('no show');
      const s = showNum(p.show);
      if (!s) b('show not readable: ' + p.show);
      else {
        const rs = gradePart(p, draftOf(p, true), q);
        if (!rs.ok) b('shown answer ' + p.show + ' not accepted (answer ' + p.answer + ')');
        else if (rs.note) b('shown answer ' + p.show + ' gets precision note: ' + rs.note);
      }
      (p.traps || []).forEach(t => {
        const d = { sign: p.signed ? (t.v < 0 ? '-' : '+') : null, val: String(p.signed ? Math.abs(t.v) : t.v) };
        const g = gradePart(p, d, q);
        if (g.ok) b('trap ' + t.v + ' is accepted as right');
        else if (g.msg !== t.msg) b('trap ' + t.v + ' gives "' + g.msg + '"');
      });
    }
    if (p.type === 'choice') {
      if (!(p.answer >= 0 && p.answer < p.options.length)) b('answer out of range');
      if (new Set(p.options.map(o => plain(o))).size !== p.options.length) b('duplicate options');
    }
    if (p.type === 'order') {
      if (p.items.length !== 3) b('order needs 3 items');
      if ([...p.answer].sort().join() !== '0,1,2') b('answer not a permutation');
      if (new Set(p.items).size !== 3) b('duplicate items');
    }
    if (p.type === 'formula') {
      if (!elementCounts(p.answer)) b('answer unreadable');
      if (p.empirical) { const c = Object.values(elementCounts(p.answer)); if (c.reduce(gcd) !== 1) b('empirical formula not in lowest terms'); }
      (p.traps || []).forEach(t => { const g = gradePart(p, t.v, q); if (g.ok || g.msg !== t.msg) b('formula trap ' + t.v + ' gives "' + g.msg + '"'); });
    }
    if (p.type === 'species') {
      p.answer.forEach(a => { const t = termOf(a, 0); if (unreadable(t)) b('unreadable species ' + a); if (t.readings.length > 1) b('ambiguous species ' + a); });
      (p.traps || []).forEach(t => { const g = gradePart(p, t.v, q); if (g.ok || !g.msg.includes(t.msg)) b('species trap ' + t.v + ' gives "' + g.msg + '"'); });
    }
    if (p.type === 'equation') {
      p_states_required = p.states !== false;
      const e = balance(p.answer);
      if (e) b('equation ' + p.answer + ': ' + e);
    }
    if (p.type === 'grid') p.answer.forEach((a, ri) => { if (!a.length || a.some(c => c < 0 || c >= p.cols.length)) b('grid row ' + ri + ' bad answer'); });
  });
  const g = gradeQ(q, q.parts.map(p => draftOf(p, false)));
  if (!g.allOk || g.pts !== q.pts) bad('gradeQ gives ' + g.pts + '/' + q.pts);
}
const SLOT_PTS = Object.fromEntries(EXAMS[0].questions.map(q => [q.slot, q.pts]));
let fixedN = 0;
[...EXAMS, ...DRILLS].forEach(e => e.questions.forEach(q => { if (!__ONLY || q.slot === __ONLY) { fixedN++; checkQ(q, e.id + ' Q' + q.slot, SLOT_PTS[q.slot]); } }));
/* Exam variation coverage. Each generated question carries form: the variant tags it picked. Every tag listed here
   is a way the real final varies that question type; each must turn up at least once over the seeds. */
const FORMS = {
  1: ['metals:1', 'metals:2', 'liqCpd', 'network'],
  2: ['a:hydrate', 'a:plain', 'b:salt', 'b:acidSalt', 'c:metalOx', 'c:metalRed', 'c:cmpdOx', 'c:cmpdRed'],
  3: ['a:numeral', 'b:molecular', 'c:polyatomic', 'd:acid'],
  4: ['a:ionic', 'b:molecular', 'b:metalMolecular', 'c:one', 'c:multi', 'c:inCompound', 'd:anion'],
  5: ['molecular', 'ionic', 'mineral4', 'withMolar'],
  6: ['solidSolid', 'bothAq', 'mixed', 'excessThird', 'c:pct', 'c:left'],
  7: ['a:freq', 'a:wave', 'b:molE', 'b:nuFromMolE', 'b:lamFromMolE', 'b:oneE', 'b:bond', 'b:count'],
  8: ['a:main', 'a:pBlockHeavy', 'a:transition', 'a:group12', 'a:lanthanide', 'a:ion', 'b:oxyanion', 'b:complex', 'b:organic', 'b:binary', 'b:hydride'],
  9: ['a:bp', 'a:bpHydride', 'b:atom', 'b:ion', 'c:period', 'c:group', 'd:period', 'd:mixed', 'e:length', 'e:strength'],
  10: ['neutral', 'charged'],
  11: ['precip', 'double', 'none', 'acidNone', 'neutral', 'gas', 'weak', 'solid', 'solidSulf', 'base', 'oxide'],
  12: ['a:neutral', 'a:gas', 'a:weak', 'a:solid', 'a:weakSolid', 'a:base', 'b:precip', 'b:fluoride'],
  13: ['b:same', 'b:given', 'P:atm', 'P:mmHg', 'P:kPa', 'T:K', 'T:C'],
  14: ['a:one', 'a:two', 'a:recomb', 'b:left', 'b:gone', 'b:mass', 'b:time', 'b:age', 'b:half', 'b:geo'],
  15: ['simple', 'amphi', 'saltFirst', 'acidFirst', 'distractorKa', 'pKa'],
  16: ['a:Ka', 'a:pKa', 'a:quad', 'b:conc', 'b:mass', 'b:full', 'b:diOH'],
  17: ['oxidant:permanganate', 'oxidant:halogen', 'oxidant:hypochlorite', 'oxidant:peroxide', 'oxidant:other', 'disproportion', 'showOH'],
  18: ['a:metal', 'a:battery', 'a:inert', 'b:metal', 'b:ionion', 'b:halogen', 'b:salt', 'c:oxidizing', 'c:reducing'],
  19: ['fluoride', 'twoHalides', 'inertAnion', 'salts'],
  20: ['name:alkane', 'name:alcohol', 'mech:Electrophilic', 'mech:Nucleophilic', 'mech:Radical', 'mech:Concerted', 'rdsAddRadical']
};
const forms = {}, combos = {};
let genN = 0;
const gslots = Object.keys(GENS).map(Number).filter(s => !__ONLY || s === __ONLY);
const prompts = {};
gslots.forEach(s => {
  prompts[s] = new Set(); forms[s] = new Set(); combos[s] = new Set();
  for (let seed = 1; seed <= __SEEDS; seed++) {
    let q, q2;
    try { q = GENS[s](rngFrom(seed)); q2 = GENS[s](rngFrom(seed)); } catch (e) { errs.push('G' + s + ' seed ' + seed + ': threw ' + e.stack.split('\n').slice(0, 3).join(' ')); continue; }
    genN++;
    if (q.slot !== s) errs.push('G' + s + ' seed ' + seed + ': slot ' + q.slot);
    if (JSON.stringify(q) !== JSON.stringify(q2)) errs.push('G' + s + ' seed ' + seed + ': not deterministic');
    checkQ(q, 'G' + s + ' seed ' + seed, SLOT_PTS[s]);
    prompts[s].add(q.prompt + JSON.stringify(q.data || '') + JSON.stringify(q.parts.map(p => [p.label, p.rows, p.items, p.options])));
    if (!Array.isArray(q.form) || !q.form.length) errs.push('G' + s + ' seed ' + seed + ': no form tags');
    else { q.form.forEach(f => forms[s].add(f)); combos[s].add(q.form.slice().sort().join('|')); }
  }
  (FORMS[s] || []).filter(f => !forms[s].has(f)).forEach(f => errs.push('G' + s + ': form ' + f + ' never generated in ' + __SEEDS + ' seeds'));
});
const missing = Object.keys(SKILLS).map(Number).filter(s => !GENS[s] && (!__ONLY || s === __ONLY));
console.log('Fixed questions checked: ' + fixedN + '. Generated: ' + genN + ' (' + gslots.length + ' slots).');
gslots.forEach(s => console.log('  G' + s + ': ' + prompts[s].size + ' distinct of ' + __SEEDS + '; ' + combos[s].size + ' form combinations, ' +
  (FORMS[s] || []).filter(f => forms[s].has(f)).length + '/' + (FORMS[s] || []).length + ' exam variations'));
if (missing.length) console.log('No generator for slots: ' + missing.join(', '));
const shown = errs.slice(0, 60);
shown.forEach(e => console.log('FAIL ' + e));
if (errs.length > shown.length) console.log('... and ' + (errs.length - shown.length) + ' more');
console.log(errs.length ? errs.length + ' problems.' : 'All checks pass.');
globalThis.__fail = errs.length;
})();`;
const code = read('final-data.js') + '\n' + gen + '\n' + read('app.js') + '\n' + harness;
vm.createContext(ctx);
vm.runInContext(code, ctx, { filename: 'bank.js' });
process.exit(ctx.__fail ? 1 : 0);
