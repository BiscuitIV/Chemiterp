/* ================= QUESTION GENERATORS (Final) =================
   GEN[slot](rng) builds a fresh question of that type, in the same shape as the hand-written ones in final-data.js.
   app.js calls it with rngFrom(seed), so a seed always gives the same question (sessions and reviews survive a refresh).
   Calculation types draw random data and compute the answer, the traps and the worked steps. Knowledge types sample
   hand-written pool items, or build reactions from the solubility rules (slots 11, 12 and 19).
   Writing rules are the bank's: steps are 'action || reason', short plain sentences, formulas in braces.
   Check with: node tools/check-bank.js */

/* ---------- random numbers (mulberry32) ---------- */
function rngFrom(seed) {
  let s = (seed >>> 0) || 1;
  const next = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const R = {
    next,
    int: (a, b) => a + Math.floor(next() * (b - a + 1)),
    pick: a => a[Math.floor(next() * a.length)],
    shuffle: a => { const c = a.slice(); for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; } return c; },
    sample: (a, k) => R.shuffle(a).slice(0, k),
    /* A value between lo and hi, rounded to sf significant figures. */
    real: (lo, hi, sf) => rs(lo + next() * (hi - lo), sf),
    chance: p => next() < p
  };
  return R;
}

/* ---------- numbers, written the way the bank writes them ---------- */
const SUPD = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const supNum = n => (n < 0 ? '⁻' : '') + String(Math.abs(n)).split('').map(d => SUPD[d]).join('');
const rs = (x, sf) => +(+x).toPrecision(sf);
const rd = (x, dp) => Math.round(x * 10 ** dp) / 10 ** dp;
const expOf = x => Math.floor(Math.log10(Math.abs(x)) + 1e-12);
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
function sci(x, sf) {
  const r = rs(x, sf); let e = expOf(r);
  const m = (Math.abs(r) / 10 ** e).toFixed(sf - 1);
  return (r < 0 ? '−' : '') + m + ' × 10' + supNum(e);
}
/* sf significant figures: plain for 10⁻³ ≤ |x| < 10^sf, else scientific. A whole number ending in a significant 0 gets a point (240.). */
function sig(x, sf) {
  if (x === 0) return '0';
  const r = rs(x, sf), e = expOf(r);
  if (e < -3 || e >= sf) return sci(r, sf);
  const dp = Math.max(0, sf - 1 - e);
  let s = Math.abs(r).toFixed(dp);
  if (dp === 0 && /0$/.test(s)) s += '.';
  return (r < 0 ? '−' : '') + s;
}
const fix = (x, dp) => { const s = Math.abs(x).toFixed(dp); return (x < 0 && +s !== 0 ? '−' : '') + s; };
const sgn = (x, dp) => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(dp);
/* A value in brackets for a step, like (−110.5). */
const par = s => String(s).startsWith('−') ? '(' + s + ')' : s;
/* Traps that sit clearly apart from the answer and from each other, so each message fires only for its own mistake. */
function keepTraps(ans, list, atol) {
  const out = [];
  list.filter(Boolean).forEach(t => {
    if (!isFinite(t.v) || t.v === 0) return;
    const far = x => Math.abs(Math.abs(t.v) - Math.abs(x)) > Math.max(0.06 * Math.abs(x), atol ? 3 * atol : 0);
    if (far(ans) && out.every(o => far(o.v))) out.push(t);
  });
  return out;
}

/* ---------- constants and molar masses (from the exam's periodic table) ---------- */
const C_LIGHT = 2.9979e8, H_PLANCK = 6.6261e-34, N_A = 6.0221e23, R_GAS = 0.082057;
const MASS = Object.fromEntries(PTABLE.map(([s, m]) => [s, +m]));
const MASS_DP = Object.fromEntries(PTABLE.map(([s, m]) => [s, (m.split('.')[1] || '').length]));
const fm = f => Object.entries(elementCounts(f)).reduce((a, [e, n]) => a + n * MASS[e], 0);
/* "Cu 63.546 + S 32.06 + 9 O 143.991 + 10 H 10.080" */
const massSum = f => Object.entries(elementCounts(f)).map(([e, n]) => (n > 1 ? n + ' ' : '') + e + ' ' + (n * MASS[e]).toFixed(MASS_DP[e])).join(' + ');

/* ---------- question shell ---------- */
const SLOT_PTS = Object.fromEntries(EXAMS[0].questions.map(q => [q.slot, q.pts]));
const mk = (slot, prompt, parts, steps, more) => ({ slot, pts: SLOT_PTS[slot], prompt, parts, steps, ...(more || {}) });
const LET = 'abcdefgh';
/* Shuffles choice options and returns them with the new index of the right one (always options[0] before shuffling). */
const choose = (R, label, opts, o) => { const sh = R.shuffle(opts.map((x, i) => i)); return ch(label, sh.map(i => opts[i]), sh.indexOf(0), o); };
/* An equation in answer form ("2H2O(l) + ...") as brace text for a prompt or step: {2H2O(l)} + ... → ... */
const eqBr = (eq, states = true) => String(eq).split(' -> ').map(side => side.split(' + ').map(t => '{' + (states ? t : t.replace(/\((aq|s|l|g)\)$/, '')) + '}').join(' + ')).join(' → ');
const chargeOfF = f => { if (f === 'e^-') return -1; const m = f.match(/\^(\d*)([+-])$/); return m ? (m[2] === '-' ? -1 : 1) * (+m[1] || 1) : 0; };
const sideCharge = (eq, side) => parseEquation(eq).filter(t => t.side === side).reduce((a, t) => a + t.c * chargeOfF(t.readings[0].f), 0);
const qText = q => q === 0 ? '0' : (q < 0 ? '−' : '+') + Math.abs(q);

/* ================= ion engine: solubility rules, products and net ionic equations ================= */
const ION = (k, sym, q, poly) => ({ k, sym, q, poly: !!poly });
const CAT = {
  Na: ION('Na', 'Na', 1), K: ION('K', 'K', 1), Li: ION('Li', 'Li', 1), NH4: ION('NH4', 'NH4', 1, 1), H: ION('H', 'H', 1),
  Ag: ION('Ag', 'Ag', 1), Pb: ION('Pb', 'Pb', 2), Ba: ION('Ba', 'Ba', 2), Ca: ION('Ca', 'Ca', 2), Sr: ION('Sr', 'Sr', 2), Mg: ION('Mg', 'Mg', 2),
  Cu: ION('Cu', 'Cu', 2), Ni: ION('Ni', 'Ni', 2), Zn: ION('Zn', 'Zn', 2), Co: ION('Co', 'Co', 2), Fe2: ION('Fe2', 'Fe', 2), Fe3: ION('Fe3', 'Fe', 3), Al: ION('Al', 'Al', 3)
};
const AN = {
  Cl: ION('Cl', 'Cl', -1), Br: ION('Br', 'Br', -1), I: ION('I', 'I', -1), NO3: ION('NO3', 'NO3', -1, 1), ClO4: ION('ClO4', 'ClO4', -1, 1),
  SO4: ION('SO4', 'SO4', -2, 1), CO3: ION('CO3', 'CO3', -2, 1), SO3: ION('SO3', 'SO3', -2, 1), PO4: ION('PO4', 'PO4', -3, 1), OH: ION('OH', 'OH', -1, 1), S: ION('S', 'S', -2),
  F: ION('F', 'F', -1), NO2: ION('NO2', 'NO2', -1, 1), C2H3O2: ION('C2H3O2', 'C2H3O2', -1, 1), CN: ION('CN', 'CN', -1, 1), ClO: ION('ClO', 'ClO', -1, 1)
};
const STRONG_AC = ['Cl', 'Br', 'I', 'NO3', 'ClO4', 'SO4'], WEAK_AN = ['F', 'NO2', 'C2H3O2', 'CN', 'ClO'];
const ALKALI = ['Na', 'K', 'Li', 'NH4'];
/* Which cations each anion is paired with here: combinations whose solubility the rules settle clearly. */
const PAIRS = {
  Cl: ['Na', 'K', 'Li', 'NH4', 'H', 'Ag', 'Pb', 'Ba', 'Ca', 'Sr', 'Mg', 'Cu', 'Ni', 'Zn', 'Co', 'Fe2', 'Fe3', 'Al'],
  Br: ['Na', 'K', 'Li', 'NH4', 'H', 'Ag', 'Pb', 'Ba', 'Ca', 'Mg', 'Cu', 'Ni', 'Zn', 'Co', 'Al'],
  I: ['Na', 'K', 'Li', 'NH4', 'H', 'Ag', 'Pb', 'Ba', 'Ca', 'Mg', 'Zn'],
  NO3: ['Na', 'K', 'Li', 'NH4', 'H', 'Ag', 'Pb', 'Ba', 'Ca', 'Sr', 'Mg', 'Cu', 'Ni', 'Zn', 'Co', 'Fe2', 'Fe3', 'Al'],
  ClO4: ['Na', 'K', 'Li', 'H', 'Mg', 'Ba'],
  SO4: ['Na', 'K', 'Li', 'NH4', 'H', 'Pb', 'Ba', 'Ca', 'Sr', 'Mg', 'Cu', 'Ni', 'Zn', 'Co', 'Fe2', 'Fe3', 'Al'],
  CO3: ['Na', 'K', 'NH4', 'H', 'Ag', 'Pb', 'Ba', 'Ca', 'Sr', 'Mg', 'Cu', 'Ni', 'Zn', 'Co', 'Fe2'],
  SO3: ['Na', 'K', 'H', 'Sr', 'Ba'],
  PO4: ['Na', 'K', 'Ag', 'Pb', 'Ba', 'Ca', 'Mg', 'Cu', 'Ni', 'Zn', 'Co', 'Fe3', 'Al'],
  OH: ['Na', 'K', 'Li', 'Ba', 'H', 'Mg', 'Cu', 'Ni', 'Zn', 'Co', 'Fe2', 'Fe3', 'Al'],
  S: ['Na', 'K', 'Ag', 'Pb', 'Cu', 'Ni', 'Zn', 'Co'],
  F: ['Na', 'K', 'H', 'Ca', 'Sr', 'Pb'], NO2: ['Na', 'K', 'H'], C2H3O2: ['Na', 'K', 'H'], CN: ['Na', 'K', 'H'], ClO: ['Na', 'K', 'H']
};
const paired = (c, a) => (PAIRS[a.k] || []).includes(c.k);
function soluble(c, a) {
  if (ALKALI.includes(c.k) || c.k === 'H') return true;
  if (['NO3', 'ClO4', 'C2H3O2'].includes(a.k)) return true;
  if (['Cl', 'Br', 'I'].includes(a.k)) return !['Ag', 'Pb'].includes(c.k);
  if (a.k === 'SO4') return !['Ba', 'Pb', 'Ca', 'Sr'].includes(c.k);
  if (a.k === 'OH') return c.k === 'Ba';
  return false;
}
const ionF = i => i.sym + '^' + (Math.abs(i.q) === 1 ? '' : Math.abs(i.q)) + (i.q > 0 ? '+' : '-');
const grp = (i, n) => n === 1 ? i.sym : i.poly ? '(' + i.sym + ')' + n : i.sym + n;
function cmpd(c, a) {
  const g = gcd(c.q, a.q), nc = -a.q / g, na = c.q / g;
  return { c, a, nc, na, f: c.k === 'H' && a.k === 'OH' ? 'H2O' : grp(c, nc) + grp(a, na) };
}
/* What forms when cation c meets anion a: [formula, state] species per formula unit of cmpd(c, a), and whether that is a reaction. */
function meet(c, a) {
  const x = cmpd(c, a);
  if (c.k === 'H') {
    if (a.k === 'OH') return { x, sp: [['H2O', 'l']], react: true, kind: 'water' };
    if (a.k === 'CO3') return { x, sp: [['CO2', 'g'], ['H2O', 'l']], react: true, kind: 'gas' };
    if (a.k === 'SO3') return { x, sp: [['SO2', 'g'], ['H2O', 'l']], react: true, kind: 'gas' };
    if (WEAK_AN.includes(a.k)) return { x, sp: [[x.f, 'aq']], react: true, kind: 'weak' };
    return { x, sp: [[x.f, 'aq']], react: false, kind: 'ions' };
  }
  const sol = soluble(c, a);
  return { x, sp: [[x.f, sol ? 'aq' : 's']], react: !sol, kind: sol ? 'ions' : 'solid' };
}
const strongAq = x => x.c.k !== 'H' || STRONG_AC.includes(x.a.k);
/* Two reactants [cation, anion, state] swap partners. Returns the balanced molecular equation as terms
   { n, f, st, x? } and the products, or null when nothing reacts. */
function swap(r1, r2) {
  const A = cmpd(r1[0], r1[1]), B = cmpd(r2[0], r2[1]);
  const m1 = meet(r1[0], r2[1]), m2 = meet(r2[0], r1[1]);
  if (!m1.react && !m2.react) return null;
  for (let nx = 1; nx <= 12; nx++) {
    const n1 = nx * m1.x.nc / A.nc, n2 = nx * m1.x.na / B.na;
    if (!Number.isInteger(n1) || !Number.isInteger(n2)) continue;
    const ny = n2 * B.nc / m2.x.nc;
    if (!Number.isInteger(ny) || n1 * A.na !== ny * m2.x.na) continue;
    const left = [{ n: n1, f: A.f, st: r1[2], x: A }, { n: n2, f: B.f, st: r2[2], x: B }];
    const right = [];
    [[m1, nx], [m2, ny]].forEach(([m, n]) => m.sp.forEach(([f, st]) => {
      const have = right.find(t => t.f === f && t.st === st);
      if (have) have.n += n; else right.push({ n, f, st, x: m.sp.length === 1 && f === m.x.f ? m.x : null });
    }));
    return { left, right, m1, m2 };
  }
  throw new Error('cannot balance ' + A.f + ' + ' + B.f);
}
const termStr = t => (t.n > 1 ? t.n : '') + t.f + '(' + t.st + ')';
const eqStr = (l, r) => l.map(termStr).join(' + ') + ' -> ' + r.map(termStr).join(' + ');
/* Splits strong electrolytes in solution into ions. */
const toIons = terms => terms.flatMap(t => t.x && t.st === 'aq' && strongAq(t.x) && t.f !== 'H2O'
  ? [{ n: t.n * t.x.nc, f: ionF(t.x.c), st: 'aq' }, { n: t.n * t.x.na, f: ionF(t.x.a), st: 'aq' }] : [{ n: t.n, f: t.f, st: t.st }]);
const merge = terms => terms.reduce((out, t) => { const h = out.find(u => u.f === t.f && u.st === t.st); if (h) h.n += t.n; else out.push({ ...t }); return out; }, []);
function netIonic(eq) {
  const L = merge(toIons(eq.left)), Rt = merge(toIons(eq.right)), spect = [];
  L.forEach(t => { const u = Rt.find(v => v.f === t.f && v.st === t.st); if (u) { const k = Math.min(t.n, u.n); t.n -= k; u.n -= k; spect.push(t.f); } });
  const l = L.filter(t => t.n), r = Rt.filter(t => t.n), g = [...l, ...r].reduce((a, t) => gcd(a, t.n), 0);
  [...l, ...r].forEach(t => { t.n /= g; });
  return { full: eqStr(merge(toIons(eq.left)), merge(toIons(eq.right))), net: eqStr(l, r), spect: [...new Set(spect)] };
}
/* Reactant sets for building reactions. Each is [cation key, anion key, state]. */
const rk = (c, a, st = 'aq') => [CAT[c], AN[a], st];
const SOLUBLE_RULE = {
  Cl: 'Chlorides dissolve, except with {Ag^+}, {Pb^2+} and {Hg2^2+}.', Br: 'Bromides dissolve, except with {Ag^+}, {Pb^2+} and {Hg2^2+}.', I: 'Iodides dissolve, except with {Ag^+}, {Pb^2+} and {Hg2^2+}.',
  SO4: 'Sulfates dissolve, except with {Ba^2+}, {Pb^2+}, {Ca^2+} and {Sr^2+}.', CO3: 'Carbonates do not dissolve, except with group 1 metals and {NH4^+}.',
  PO4: 'Phosphates do not dissolve, except with group 1 metals and {NH4^+}.', OH: 'Hydroxides do not dissolve, except with group 1 metals and {Ba^2+}.',
  S: 'Sulfides do not dissolve, except with group 1 metals and {NH4^+}.', F: 'Fluorides of group 2 metals and {Pb^2+} do not dissolve; group 1 fluorides do.'
};
/* A precipitation pair: a soluble salt of a metal that precipitates, and a sodium or potassium salt of the anion it precipitates with. */
function pickPrecip(R, anion) {
  for (;;) {
    const a = anion || R.pick(['Cl', 'Br', 'I', 'SO4', 'CO3', 'PO4', 'OH', 'S', 'F']);
    const metals = PAIRS[a].filter(c => !ALKALI.includes(c) && c !== 'H' && !soluble(CAT[c], AN[a]));
    if (!metals.length) continue;
    const c = R.pick(metals);
    const cAn = R.pick(['NO3', 'Cl', 'SO4'].filter(x => paired(CAT[c], AN[x]) && soluble(CAT[c], AN[x]) && x !== a && !(a === 'CO3' && x === 'SO4')));
    const al = R.pick((a === 'F' ? ['Na'] : ['Na', 'K']).filter(x => paired(CAT[x], AN[a])));
    if (!cAn || !al) continue;
    return R.chance(0.5) ? [rk(c, cAn), rk(al, a)] : [rk(al, a), rk(c, cAn)];
  }
}
const STRONG_ACIDS = [['H', 'Cl'], ['H', 'NO3'], ['H', 'Br'], ['H', 'ClO4'], ['H', 'SO4']];
const ACID_NAME = { Cl: 'hydrochloric acid', NO3: 'nitric acid', Br: 'hydrobromic acid', ClO4: 'perchloric acid', SO4: 'sulfuric acid' };
/* Acidic oxides in water with a strong base in excess: written out, since the oxide is not an ion pair. */
const OXIDE11 = [{ t: '{CO2(aq)} + NaOH(aq)', p: ['Na2CO3(aq)', 'H2O(l)'], why: '{CO2} in water acts as the acid {H2CO3}. Excess base takes both {H^+}: sodium carbonate and water. {Na2CO3} dissolves.' },
  { t: '{SO2(aq)} + {Ba(OH)2(aq)}', p: ['BaSO3(s)', 'H2O(l)'], why: '{SO2} in water acts as the acid {H2SO3}. The base takes both {H^+}, and barium sulfite does not dissolve, so it forms as a solid.' },
  { t: '{SO2(aq)} + KOH(aq)', p: ['K2SO3(aq)', 'H2O(l)'], why: '{SO2} in water acts as the acid {H2SO3}. Excess base takes both {H^+}: potassium sulfite, which dissolves, and water.' },
  { t: '{CO2(aq)} + KOH(aq)', p: ['K2CO3(aq)', 'H2O(l)'], why: '{CO2} in water acts as the acid {H2CO3}. Excess base takes both {H^+}: potassium carbonate, which dissolves, and water.' },
  { t: '{CO2(aq)} + {Sr(OH)2(aq)}', p: ['SrCO3(s)', 'H2O(l)'], why: '{CO2} in water acts as the acid {H2CO3}. The base takes both {H^+}, and strontium carbonate does not dissolve, so it forms as a solid.' }];
/* One reaction of a given kind for slots 11 and 12: precip, double (two solids), none, acidNone (strong acid + salt of a strong acid), neutral, gas, weak (weak acid forms),
   solid (acid dissolves a solid), solidSulf (sulfuric acid dissolves a carbonate and a new sulfate solid forms), weakSolid (acetic acid dissolves a solid), base (weak acid + strong base), oxide. */
function pickReaction(R, kind, anion) {
  if (kind === 'oxide') { const o = R.pick(OXIDE11); return { kind, oxide: o, eq: { right: o.p.map(x => { const m = x.match(/^(.*)\((\w+)\)$/); return { n: 1, f: m[1], st: m[2] }; }) } }; }
  for (let tries = 0; tries < 50; tries++) {
    let pair;
    if (kind === 'precip') pair = pickPrecip(R, anion);
    else if (kind === 'double') pair = [rk(R.pick(['Cu', 'Ni', 'Co', 'Fe2', 'Fe3']), 'SO4'), rk('Ba', 'OH')];
    else if (kind === 'acidNone') {
      const acid = R.pick(STRONG_ACIDS.slice(0, 4)), a2 = R.pick(['Cl', 'Br', 'NO3', 'ClO4'].filter(x => x !== acid[1]));
      const c = R.pick(['Na', 'K', 'Li', 'Mg', 'Ba'].filter(x => paired(CAT[x], AN[a2])));
      pair = [rk(c, a2), rk(...acid)];
    } else if (kind === 'solidSulf') { const a = R.pick(['CO3', 'CO3', 'SO3']); pair = [rk(R.pick(a === 'SO3' ? ['Sr', 'Ba'] : ['Sr', 'Ba', 'Pb']), a, 's'), rk('H', 'SO4')]; }
    else if (kind === 'weakSolid') pair = [rk(R.pick(['Zn', 'Ni', 'Cu', 'Co', 'Mg', 'Fe2']), R.pick(['CO3', 'OH']), 's'), rk('H', 'C2H3O2')];
    else if (kind === 'none') {
      const c = R.pick(['Mg', 'Cu', 'Ni', 'Zn', 'Co', 'Al', 'Fe3', 'Ca']), a1 = R.pick(['NO3', 'Cl']);
      const a2 = R.pick(['Cl', 'NO3', 'Br', 'SO4'].filter(x => x !== a1)), al = R.pick(a2 === 'SO4' ? ['Na', 'NH4'] : ['Na', 'K', 'NH4']);
      if (!paired(CAT[c], AN[a2]) || !soluble(CAT[c], AN[a2]) || !paired(CAT[c], AN[a1])) continue;
      pair = R.chance(0.5) ? [rk(c, a1), rk(al, a2)] : [rk(al, a2), rk(c, a1)];
    } else if (kind === 'neutral') pair = [rk(...R.pick(STRONG_ACIDS)), rk(R.pick(['Na', 'K', 'Li', 'Ba']), 'OH')];
    else if (kind === 'gas') pair = [rk(R.pick(['Na', 'K']), R.pick(['CO3', 'CO3', 'SO3'])), rk(...R.pick(STRONG_ACIDS.slice(0, 4)))];
    else if (kind === 'weak') pair = [rk(R.pick(['Na', 'K']), R.pick(WEAK_AN)), rk(...R.pick(STRONG_ACIDS.slice(0, 3)))];
    else if (kind === 'solid') {
      const a = R.pick(['CO3', 'OH']), c = R.pick(PAIRS[a].filter(x => !ALKALI.includes(x) && x !== 'H' && x !== 'Ba' && !soluble(CAT[x], AN[a])));
      const acid = R.pick(STRONG_ACIDS.slice(0, 4).filter(([h, x]) => soluble(CAT[c], AN[x]) && paired(CAT[c], AN[x])));
      if (!acid) continue;
      pair = [rk(c, a, 's'), rk(...acid)];
    } else if (kind === 'base') pair = [rk('H', R.pick(WEAK_AN.slice(1))), rk(R.pick(['Na', 'K']), 'OH')];
    const eq = swap(pair[0], pair[1]);
    if ((kind === 'none' || kind === 'acidNone') !== !eq) continue;
    return { kind, pair, eq };
  }
  throw new Error('no reaction of kind ' + kind);
}
const reactantsText = rx => rx.oxide ? rx.oxide.t : rx.pair.map(([c, a, st]) => '{' + cmpd(c, a).f + '(' + st + ')}').join(' + ');
/* Why the products are what they are, for one reaction. */
function productWhy(rx) {
  const { kind, eq } = rx;
  if (kind === 'oxide') return rx.oxide.why;
  if (kind === 'acidNone') return 'The acid is strong and stays as ions. Every new pair of ions still dissolves, and no weak acid, gas or water forms. So nothing happens.';
  if (kind === 'double') return 'Both new pairs fail to dissolve. ' + SOLUBLE_RULE.OH + ' ' + SOLUBLE_RULE.SO4 + ' So two solids form.';
  if (kind === 'solidSulf') return `The acid turns the ${rx.pair[0][1].k === 'CO3' ? 'carbonate into {H2CO3}, which breaks down into {CO2}' : 'sulfite into {H2SO3}, which breaks down into {SO2}'} gas and water. The new sulfate does not dissolve either, so it stays a solid.`;
  if (kind === 'weakSolid') return 'Acetic acid is weak, but it still dissolves the solid: its {H^+} takes the ' + (rx.pair[0][1].k === 'OH' ? 'hydroxide, making water.' : 'carbonate, making {CO2} gas and water.') + ' The metal acetate dissolves.';
  if (kind === 'none') return 'Every new pair of ions still dissolves, and no water, gas or weak acid forms. So nothing happens.';
  if (kind === 'neutral') return 'An acid and a base make water and a salt (neutralization).' + (eq.right.some(t => t.st === 's') ? ' Here the salt does not dissolve, so it forms as a solid.' : '');
  if (kind === 'gas') return eq.right.some(t => t.f === 'CO2') ? 'The acid turns carbonate into {H2CO3}, which breaks down into {CO2} gas and water.' : 'The acid turns sulfite into {H2SO3}, which breaks down into {SO2} gas and water.';
  if (kind === 'weak') return 'The {H^+} of the strong acid joins the anion of a weak acid. The weak acid stays mostly as whole molecules.';
  if (kind === 'solid') return 'The acid dissolves the solid: its {H^+} takes the ' + (rx.pair[0][1].k === 'OH' ? 'hydroxide, making water.' : 'carbonate, making {CO2} gas and water.');
  if (kind === 'base') return 'The strong base takes the {H^+} from the weak acid, making water and the salt.';
  const solid = eq.right.find(t => t.st === 's'), an = (eq.m1.kind === 'solid' ? eq.m1 : eq.m2).x.a.k;
  return '{' + solid.f + '} does not dissolve, so it forms as a solid. ' + SOLUBLE_RULE[an] + ' The other product stays dissolved.';
}

/* ================= slot 2: molar mass, moles and electrons ================= */
const MM2 = ['CuSO4·5H2O', 'Na2CO3·10H2O', 'CaCl2·2H2O', 'Ba(OH)2·8H2O', 'NiCl2·6H2O', 'Na2S2O3·5H2O', 'Co(NO3)2·6H2O', 'CuCl2·2H2O', 'FeSO4·7H2O',
  'Al2(SO4)3', 'Mg(NO3)2', 'K3PO4', '(NH4)2SO4', 'Fe2(SO4)3', 'Ca3(PO4)2', 'K2Cr2O7', '(NH4)3PO4', 'Zn(NO3)2·6H2O', 'KAl(SO4)2·12H2O', 'Cr(NO3)3·9H2O'];
/* [solute, atom counted, acid salt?]. */
const SOL2 = [['AlCl3', 'Cl'], ['Na2SO4', 'Na'], ['Ca(NO3)2', 'O'], ['K3PO4', 'K'], ['(NH4)2SO4', 'H'], ['Fe(NO3)3', 'N'], ['MgBr2', 'Br'], ['Na3PO4', 'O'],
  ['Al2(SO4)3', 'S'], ['(NH4)3PO4', 'N'], ['K2CrO4', 'O'], ['Cu(NO3)2', 'O'], ['NiCl2', 'Cl'], ['Li2SO4', 'Li'], ['CrCl3', 'Cl'],
  ['NaH2PO4', 'H', 1], ['KH2PO4', 'O', 1], ['KHCO3', 'K', 1], ['NaHSO4', 'O', 1], ['NaHSO3', 'Na', 1], ['NH4H2PO4', 'H', 1], ['LiHCO3', 'O', 1], ['Ca(H2PO4)2', 'P', 1], ['KHSO4', 'H', 1]];
const MET2 = [['Al', 3], ['Mg', 2], ['Zn', 2], ['Cu', 2], ['Ag', 1], ['Ni', 2], ['Ca', 2], ['Cr', 3], ['Fe', 3], ['Fe', 2], ['Sn', 2], ['Na', 1], ['Co', 2], ['Pb', 2]];
/* A compound whose element changes oxidation state: [formula, element, atoms of it per formula unit, from, to, product as typed]. */
const ELEC2 = [['CuCl', 'Cu', 1, 1, 2, 'Cu^2+(aq)'], ['CrCl2', 'Cr', 1, 2, 3, 'Cr^3+(aq)'], ['Cu2O', 'Cu', 2, 1, 2, 'Cu^2+(aq)'], ['FeSO4', 'Fe', 1, 2, 3, 'Fe^3+(aq)'],
  ['CoCl2', 'Co', 1, 2, 3, 'Co^3+(aq)'], ['Na2SO3', 'S', 1, 4, 6, 'SO4^2-(aq)'], ['MnSO4', 'Mn', 1, 2, 7, 'MnO4^-(aq)'], ['NaNO2', 'N', 1, 3, 5, 'NO3^-(aq)'],
  ['PbO2', 'Pb', 1, 4, 2, 'Pb^2+(aq)'], ['KMnO4', 'Mn', 1, 7, 2, 'Mn^2+(aq)'], ['K2Cr2O7', 'Cr', 2, 6, 3, 'Cr^3+(aq)'], ['Co2O3', 'Co', 2, 3, 2, 'Co^2+(aq)'],
  ['NaClO3', 'Cl', 1, 5, -1, 'Cl^-(aq)'], ['KIO3', 'I', 1, 5, 0, 'I2(aq)'], ['Na2CrO4', 'Cr', 1, 6, 3, 'Cr^3+(aq)'], ['Fe2O3', 'Fe', 2, 3, 2, 'Fe^2+(aq)']];
const ionT = (m, n) => '{' + m + '^' + (n > 1 ? n : '') + '+(aq)}';
const osT = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);
function gen2(R) {
  const f = R.pick(MM2), M = fm(f);
  const [sf, el, acidSalt] = R.chance(0.45) ? R.pick(SOL2.filter(x => x[2])) : R.pick(SOL2.filter(x => !x[2]));
  const cnt = elementCounts(sf)[el], V = R.chance(0.5) ? R.int(10, 80) : rs(R.real(10.0, 200.0, 4), 4), Mol = R.chance(0.5) ? R.real(0.100, 0.600, 3) : R.real(0.1000, 0.6000, 4);
  const vS = sig(V, V >= 100 || !Number.isInteger(V) ? 4 : 3), mS = sig(Mol, String(Mol).replace(/^0\.|\./g, '').length >= 4 ? 4 : 3);
  const nS = V / 1000 * Mol, nA = nS * cnt;
  const cmpdMode = R.chance(0.55);
  let cText, nE, cTraps, cSteps, cForm;
  const g = R.real(0.500, 9.50, 3);
  if (!cmpdMode) {
    const [met, ne] = R.pick(MET2), nM = g / MASS[met], ox = R.chance(0.5);
    nE = nM * ne; cForm = ox ? 'c:metalOx' : 'c:metalRed';
    cText = ox ? `${sig(g, 3)} g of ${met}(s) is oxidized to ${ionT(met, ne)}` : `${ionT(met, ne)} is reduced to deposit ${sig(g, 3)} g of ${met}(s)`;
    cTraps = [ne > 1 && { v: nM, msg: `${met} changes by ${ne} in oxidation state, so each atom moves ${ne} electrons.` }];
    cSteps = [`c) Moles of ${met} = ${sig(g, 3)} g ÷ ${MASS[met]} g/mol = ${sig(nM, 4)} mol. || Grams ÷ molar mass = moles.`,
      `Moles of electrons = ${sig(nM, 4)} × ${ne} = ${sig(nE, 3)} mol e⁻. || ${met} goes between 0 and +${ne}, so each atom ${ox ? 'loses' : 'gains'} ${ne} electron${ne > 1 ? 's' : ''}.`];
  } else {
    const [cf, ce2, na, from, to, prod] = R.pick(ELEC2), Mc = fm(cf), nC = g / Mc, d = Math.abs(to - from), per = d * na, ox = to > from;
    nE = nC * per; cForm = ox ? 'c:cmpdOx' : 'c:cmpdRed';
    cText = `${sig(g, 3)} g of {${cf}(s)} (molar mass ${fix(Mc, 2)} g/mol) is ${ox ? 'oxidized' : 'reduced'} to {${prod}}`;
    cTraps = [per > 1 && { v: nC, msg: `Each {${cf}} moves ${per} electrons, not 1. Find how much the oxidation state of ${ce2} changes.` }, na > 1 && { v: nC * d, msg: `Each {${cf}} holds ${na} ${ce2} atoms, and each one changes. Multiply by ${na} too.` }];
    cSteps = [`c) Moles of {${cf}} = ${sig(g, 3)} g ÷ ${fix(Mc, 2)} g/mol = ${sig(nC, 4)} mol. || Grams ÷ molar mass = moles.`,
      `${ce2} goes from ${osT(from)} to ${osT(to)}: each ${ce2} ${ox ? 'loses' : 'gains'} ${d} electron${d > 1 ? 's' : ''}.${na > 1 ? ` One {${cf}} has ${na} ${ce2} atoms, so it ${ox ? 'loses' : 'gains'} ${per}.` : ''} || ${ox ? 'Oxidation raises' : 'Reduction lowers'} the oxidation state by one for each electron.`,
      `Moles of electrons = ${sig(nC, 4)} × ${per} = ${sig(nE, 3)} mol e⁻. || Each formula unit moves ${per} electron${per > 1 ? 's' : ''}.`];
  }
  const prompt = `a) What is the molar mass of {${f}}, in g/mol, to two decimal places?<br>b) Calculate the moles of ${el} atoms in ${vS} mL of ${mS} M {${sf}(aq)}.<br>c) How many moles of electrons are transferred when ${cText}?`;
  const parts = [
    num(rd(M, 2), { label: 'a) Molar mass', unit: 'g/mol', atol: 0.02, dp: 2, show: fix(M, 2) + ' g/mol', w: 3 }),
    num(nA, { label: `b) Moles of ${el} atoms`, unit: 'mol', sf: [3, 4], show: sig(nA, 3) + ' mol', w: 3, traps: keepTraps(nA, [cnt > 1 && { v: nS, msg: `Each {${sf}} has ${cnt} ${el} atoms. Multiply by ${cnt}.` }]) }),
    num(nE, { label: 'c) Moles of electrons', unit: 'mol e⁻', sf: 3, show: sig(nE, 3) + ' mol e⁻', w: 4, traps: keepTraps(nE, cTraps) })];
  const steps = [
    `a) Add the masses: ${massSum(f)} = ${fix(M, 2)} g/mol. || Multiply each atomic mass by how many of that atom the formula has.${f.includes('·') ? ' The water in the crystal counts too.' : ''}`,
    `b) Moles of {${sf}} = ${sig(V / 1000, 4)} L × ${mS} M = ${sig(nS, 4)} mol. || Moles = molarity × liters, so change mL to L first.`,
    `Moles of ${el} = ${sig(nS, 4)} × ${cnt} = ${sig(nA, 3)} mol. || Each {${sf}} has ${cnt} ${el} atom${cnt > 1 ? 's' : ''}${acidSalt && el === 'H' ? ', counting the H inside the acid anion' : ''}.`,
    ...cSteps];
  return mk(2, prompt, parts, steps, { form: [f.includes('·') ? 'a:hydrate' : 'a:plain', acidSalt ? 'b:acidSalt' : 'b:salt', cForm] });
}

/* ================= slot 5: empirical (and molecular) formula ================= */
const COMP5 = ['C6H12O6', 'C4H10', 'C6H6', 'C8H18', 'C2H6O', 'C3H8O3', 'C4H8O2', 'C6H14', 'N2O4', 'P4O10', 'C2H2O4', 'C10H8', 'C6H8O6', 'C4H4O4', 'C5H10O5',
  'C2H4Cl2', 'C8H8', 'C9H8O4', 'N2H4', 'B2H6', 'H2O2', 'C2N2', 'S4N4', 'C7H6O2', 'C3H4O4', 'N2O5', 'C6H12', 'C2H3Cl3', 'C4H6O4'];
const IONIC5 = ['Fe3O4', 'Cr2O3', 'Co3O4', 'Mn3O4', 'KMnO4', 'Al2O3', 'Na2S2O3', 'Fe2O3', 'K2Cr2O7', 'CaC2O4', 'Na2B4O7', 'Cu2O'];
/* Minerals and salts with four elements: [formula, what it is]. */
const MIN5 = [['CaMg(CO3)2', 'a mineral (dolomite)'], ['Be3Al2Si6O18', 'a gemstone (beryl)'], ['Cu2CO3(OH)2', 'a green mineral (malachite)'], ['Al2Si2O5(OH)4', 'a clay mineral (kaolinite)'],
  ['NH4H2PO4', 'a fertilizer'], ['NaHCO3', 'a baking ingredient'], ['CaSO4·2H2O', 'a mineral (gypsum)'], ['Mg3Si4O10(OH)2', 'a soft mineral (talc)'], ['Na2B4O7·10H2O', 'a cleaning mineral (borax)'],
  ['CuSO4·5H2O', 'a blue crystal'], ['KH2PO4', 'a fertilizer salt'], ['Zn2SiO4', 'a mineral (willemite)'], ['MgNH4PO4·6H2O', 'a mineral (struvite)'], ['NaAlCO3(OH)2', 'a mineral (dawsonite)']];
const fStr = counts => Object.entries(counts).map(([e, n]) => e + (n > 1 ? n : '')).join('');
function gen5(R) {
  const kind = R.pick(['molecular', 'molecular', 'ionic', 'mineral4', 'mineral4']), ionic = kind !== 'molecular';
  const mineral = kind === 'mineral4' ? R.pick(MIN5) : null, f = mineral ? mineral[0] : R.pick(ionic ? IONIC5 : COMP5), counts = elementCounts(f);
  const g = Object.values(counts).reduce(gcd), emp = Object.fromEntries(Object.entries(counts).map(([e, n]) => [e, n / g]));
  const M = fm(f), els = Object.keys(counts);
  const pct = els.map(e => rd(100 * counts[e] * MASS[e] / M, 2));
  const mol = els.map((e, i) => pct[i] / MASS[e]), lo = Math.min(...mol), ratio = mol.map(x => x / lo);
  let mult = 1;
  while (mult <= 6 && !ratio.every(x => Math.abs(x * mult - Math.round(x * mult)) < 0.08)) mult++;
  if (els.some((e, i) => Math.round(ratio[i] * mult) !== emp[e])) throw new Error('empirical ratio does not come out for ' + f);
  const empF = fStr(emp), Me = fm(empF), withMol = !ionic && R.chance(0.6), nMul = Math.round(M / Me);
  const pctText = els.map((e, i) => fix(pct[i], 2) + '% ' + e);
  const prompt = `Find the empirical formula of ${mineral ? mineral[1] : 'a compound'} whose mass composition is ${pctText.slice(0, -1).join(', ')} and ${pctText[pctText.length - 1]}.` +
    (withMol ? `<br>Its molar mass is ${fix(M, 1)} g/mol. Also give its molecular formula.` : '');
  const parts = [fml(withMol ? 'a) Empirical formula' : 'Empirical formula', empF, { empirical: true, w: withMol ? 6 : 1 })];
  if (withMol) parts.push(fml('b) Molecular formula', f, { w: 4, traps: nMul > 1 ? [{ v: empF, msg: `That is the empirical formula. The molar mass is ${nMul} times its mass, so multiply every subscript by ${nMul}.` }] : [] }));
  const steps = [
    `Pretend you have 100 g and change to moles: ${els.map((e, i) => `${e} ${fix(pct[i], 2)} ÷ ${MASS[e]} = ${sig(mol[i], 4)}`).join('; ')}. || Percent → grams → moles.`,
    `Divide each by the smallest, ${sig(lo, 4)}: ${els.map((e, i) => e + ' ' + ratio[i].toFixed(2)).join(', ')}. || The ratio of moles is the ratio of atoms.`];
  if (mult > 1) steps.push(`The ratios are not all whole numbers, so multiply every one by ${mult}: ${els.map((e, i) => e + ' ' + (ratio[i] * mult).toFixed(2)).join(', ')}. || A ratio ending in .5 needs ×2; .33 or .67 needs ×3; .25 or .75 needs ×4.`);
  steps.push(`Round to whole numbers: empirical formula {${empF}}. || The subscripts are the smallest whole-number ratio.`);
  if (withMol) steps.push(`b) Empirical-formula mass = ${fix(Me, 2)} g/mol. ${fix(M, 1)} ÷ ${fix(Me, 2)} = ${nMul}. || The molecule holds a whole number of empirical units.`,
    `Multiply every subscript by ${nMul}: molecular formula {${f}}. || ${nMul === 1 ? 'Here the molecule is one empirical unit, so the two formulas are the same.' : 'The molecular formula keeps the same ratio, just scaled up.'}`);
  return mk(5, prompt, parts, steps, { form: [kind, ...(withMol ? ['withMolar'] : [])] });
}

/* ================= slot 6: limiting reactant and yield ================= */
const RXN6 = [
  { r: [[2, 'Al', 's'], [3, 'Cl2', 'g']], p: [[2, 'AlCl3', 's']] },
  { r: [[4, 'Fe', 's'], [3, 'O2', 'g']], p: [[2, 'Fe2O3', 's']] },
  { r: [[1, 'N2', 'g'], [3, 'H2', 'g']], p: [[2, 'NH3', 'g']] },
  { r: [[2, 'Al', 's'], [1, 'Fe2O3', 's']], p: [[1, 'Al2O3', 's'], [2, 'Fe', 'l']], t: [0, 1] },
  { r: [[1, 'CH4', 'g'], [2, 'O2', 'g']], p: [[1, 'CO2', 'g'], [2, 'H2O', 'l']], t: [0, 1] },
  { r: [[1, 'C3H8', 'g'], [5, 'O2', 'g']], p: [[3, 'CO2', 'g'], [4, 'H2O', 'l']], t: [0, 1] },
  { r: [[1, 'P4', 's'], [6, 'Cl2', 'g']], p: [[4, 'PCl3', 'l']] },
  { r: [[2, 'Na', 's'], [1, 'Cl2', 'g']], p: [[2, 'NaCl', 's']] },
  { r: [[2, 'Mg', 's'], [1, 'O2', 'g']], p: [[2, 'MgO', 's']] },
  { r: [[1, 'AgNO3', 'aq'], [1, 'NaCl', 'aq']], p: [[1, 'AgCl', 's'], [1, 'NaNO3', 'aq']] },
  { r: [[1, 'Pb(NO3)2', 'aq'], [2, 'KI', 'aq']], p: [[1, 'PbI2', 's'], [2, 'KNO3', 'aq']] },
  { r: [[2, 'AgNO3', 'aq'], [1, 'K2CrO4', 'aq']], p: [[1, 'Ag2CrO4', 's'], [2, 'KNO3', 'aq']] },
  { r: [[3, 'NaOH', 'aq'], [1, 'FeCl3', 'aq']], p: [[1, 'Fe(OH)3', 's'], [3, 'NaCl', 'aq']] },
  { r: [[3, 'CaCl2', 'aq'], [2, 'Na3PO4', 'aq']], p: [[1, 'Ca3(PO4)2', 's'], [6, 'NaCl', 'aq']] },
  { r: [[1, 'CaCO3', 's'], [2, 'HCl', 'aq']], p: [[1, 'CaCl2', 'aq'], [1, 'H2O', 'l'], [1, 'CO2', 'g']], t: [2] },
  { r: [[1, 'Zn', 's'], [2, 'HCl', 'aq']], p: [[1, 'ZnCl2', 'aq'], [1, 'H2', 'g']] },
  { r: [[1, 'Mg', 's'], [2, 'HCl', 'aq']], p: [[1, 'MgCl2', 'aq'], [1, 'H2', 'g']] },
  { r: [[2, 'NaOH', 'aq'], [1, 'CuSO4', 'aq']], p: [[1, 'Cu(OH)2', 's'], [1, 'Na2SO4', 'aq']] },
  /* Nanoparticle and precipitate syntheses from two solutions. x: reactants present in excess (shown, not given). */
  { r: [[1, 'Zn(NO3)2', 'aq'], [2, 'NaOH', 'aq']], p: [[1, 'ZnO', 's'], [2, 'NaNO3', 'aq'], [1, 'H2O', 'l']] },
  { r: [[1, 'Cu(NO3)2', 'aq'], [2, 'KOH', 'aq']], p: [[1, 'CuO', 's'], [2, 'KNO3', 'aq'], [1, 'H2O', 'l']] },
  { r: [[2, 'AgNO3', 'aq'], [1, 'C6H8O6', 'aq']], p: [[2, 'Ag', 's'], [1, 'C6H6O6', 'aq'], [2, 'HNO3', 'aq']] },
  { r: [[2, 'HAuCl4', 'aq'], [3, 'H2O2', 'aq']], p: [[2, 'Au', 's'], [8, 'HCl', 'aq'], [3, 'O2', 'g']] },
  { r: [[1, 'ZnCl2', 'aq'], [1, 'Na2S', 'aq']], p: [[1, 'ZnS', 's'], [2, 'NaCl', 'aq']] },
  { r: [[2, 'FeCl3', 'aq'], [1, 'FeCl2', 'aq']], x: [[8, 'NH3', 'aq'], [4, 'H2O', 'l']], p: [[1, 'Fe3O4', 's'], [8, 'NH4Cl', 'aq']] },
  { r: [[1, 'Al2(SO4)3', 'aq'], [6, 'NH3', 'aq']], x: [[6, 'H2O', 'l']], p: [[2, 'Al(OH)3', 's'], [3, '(NH4)2SO4', 'aq']] },
  { r: [[2, 'KMnO4', 'aq'], [3, 'MnSO4', 'aq']], x: [[2, 'H2O', 'l']], p: [[5, 'MnO2', 's'], [1, 'K2SO4', 'aq'], [2, 'H2SO4', 'aq']] },
  { r: [[1, 'Ca(NO3)2', 'aq'], [2, 'NaF', 'aq']], p: [[1, 'CaF2', 's'], [2, 'NaNO3', 'aq']] }
];
const ce = (c, f, st) => '{' + (c > 1 ? c : '') + f + (st ? '(' + st + ')' : '') + '}';
function gen6(R) {
  const rx = R.pick(RXN6), ti = R.pick(rx.t || [0]), [cp, P] = rx.p[ti], Mp = fm(P);
  const info = rx.r.map(([c, f, st]) => ({ c, f, st, M: fm(f) }));
  /* First reactant: an amount; second: about f times as many reaction units, clearly more or clearly less. */
  const setAmt = (x, units) => {
    if (x.st === 'aq') {
      const V = Math.min(120, Math.max(10, x.c * units / R.real(0.100, 0.500, 3) * 1000));
      x.V = rs(V, 3); x.Mol = rs(x.c * units / (x.V / 1000), 3);
      x.n = x.V / 1000 * x.Mol; x.give = `${sig(x.V, 3)} mL of ${sig(x.Mol, 3)} M {${x.f}(aq)}`;
    } else { x.g = rs(x.c * units * x.M, 3); x.n = x.g / x.M; x.give = `${sig(x.g, 3)} g of {${x.f}}`; }
  };
  const [a, b] = info, u0 = info.some(x => x.st === 'aq') ? R.real(0.0010, 0.0080, 3) : R.real(0.020, 0.150, 3);
  setAmt(a, u0);
  setAmt(b, a.n / a.c * (R.chance(0.5) ? R.real(0.40, 0.78, 3) : R.real(1.28, 2.20, 3)));
  const L = a.n / a.c <= b.n / b.c ? 0 : 1, lim = info[L], ex = info[1 - L], ext = lim.n / lim.c;
  const yieldG = ext * cp * Mp, mode = R.pick(['pct', 'left']);
  const actual = R.real(0.60, 0.95, 3) * yieldG, actualR = rs(actual, 3), pct = 100 * actualR / yieldG;
  const leftN = ex.n - ext * ex.c, leftG = leftN * ex.M, leftAq = ex.st === 'aq';
  const eqn = [...rx.r, ...(rx.x || [])].map(([c, f, st]) => ce(c, f, st)).join(' + ') + ' → ' + rx.p.map(([c, f, st]) => ce(c, f, st)).join(' + ');
  const xText = rx.x ? ` (${listAnd(rx.x.map(x => '{' + x[1] + '}'))} ${rx.x.length > 1 ? 'are' : 'is'} in excess)` : '';
  const prompt = `${a.give} reacts with ${b.give}${xText}:<div class="eq">${eqn}</div>a) Which reactant is limiting?<br>b) Find the theoretical yield (the most that can form), in grams, of {${P}} (${fix(Mp, 2)} g/mol).<br>` +
    (mode === 'pct' ? `c) The reaction actually gives ${sig(actualR, 3)} g of {${P}}. What is the percent yield?` : `c) How much {${ex.f}} is left over when the reaction stops, in ${leftAq ? 'moles' : 'grams'}?`);
  const parts = [ch('a) Limiting reactant', info.map(x => '{' + x.f + '}'), L, { inline: true, w: 2 }),
    num(yieldG, { label: 'b) Theoretical yield', unit: 'g', sf: 3, show: sig(yieldG, 3) + ' g', w: 5, traps: keepTraps(yieldG, [
      { v: ex.n / ex.c * cp * Mp, msg: `{${ex.f}} is in excess. {${lim.f}} runs out first, so it sets the yield.` },
      cp !== lim.c && { v: lim.n * Mp, msg: `Use the coefficients: ${cp} mol {${P}} form for every ${lim.c} mol {${lim.f}}.` }]) }),
    mode === 'pct'
      ? num(pct, { label: 'c) Percent yield', unit: '%', sf: 3, show: sig(pct, 3) + ' %', w: 3, traps: keepTraps(pct, [{ v: 100 * yieldG / actualR, msg: 'Percent yield = actual ÷ theoretical × 100, not the other way round.' }]) })
      : num(leftAq ? leftN : leftG, { label: 'c) Excess left over', unit: leftAq ? 'mol' : 'g', sf: 3, show: sig(leftAq ? leftN : leftG, 3) + (leftAq ? ' mol' : ' g'), w: 3,
        traps: keepTraps(leftAq ? leftN : leftG, [{ v: leftAq ? ext * ex.c : ext * ex.c * ex.M, msg: 'That is the amount used up. Left over = amount at the start − amount used.' }]) })];
  const nLine = x => x.st === 'aq' ? `{${x.f}}: ${sig(x.V / 1000, 3)} L × ${sig(x.Mol, 3)} M = ${sig(x.n, 4)} mol` : `{${x.f}}: ${sig(x.g, 3)} g ÷ ${fix(x.M, 2)} g/mol = ${sig(x.n, 4)} mol`;
  const steps = [
    `Moles of each reactant. ${nLine(a)}. ${nLine(b)}. || For a solution, moles = molarity × liters. For a pure substance, moles = grams ÷ molar mass.`,
    `Divide by the coefficients: {${a.f}} ${sig(a.n, 4)} ÷ ${a.c} = ${sig(a.n / a.c, 4)}; {${b.f}} ${sig(b.n, 4)} ÷ ${b.c} = ${sig(b.n / b.c, 4)}. || The smaller result runs out first.`,
    `a) {${lim.f}} is limiting. || It can make the fewest "reaction units".`,
    `b) Moles of {${P}} = ${sig(ext, 4)} × ${cp} = ${sig(ext * cp, 4)} mol. Mass = ${sig(ext * cp, 4)} mol × ${fix(Mp, 2)} g/mol = ${sig(yieldG, 3)} g. || ${cp} mol {${P}} form for every ${lim.c} mol {${lim.f}}.`,
    mode === 'pct' ? `c) Percent yield = ${sig(actualR, 3)} ÷ ${sig(yieldG, 3)} × 100 = ${sig(pct, 3)} %. || Actual ÷ theoretical, as a percent.`
      : `c) {${ex.f}} used = ${sig(ext, 4)} × ${ex.c} = ${sig(ext * ex.c, 4)} mol. Left = ${sig(ex.n, 4)} − ${sig(ext * ex.c, 4)} = ${sig(leftN, 3)} mol${leftAq ? '' : `, × ${fix(ex.M, 2)} g/mol = ${sig(leftG, 3)} g`}. || The excess reactant stops reacting when the limiting one is gone.`];
  const nAq = info.filter(x => x.st === 'aq').length;
  return mk(6, prompt, parts, steps, { form: [nAq === 2 ? 'bothAq' : nAq ? 'mixed' : 'solidSolid', ...(rx.x ? ['excessThird'] : []), 'c:' + mode] });
}

/* ================= slot 7: light ================= */
/* Where light of a given wavelength (nm) comes from, for the story in the question. */
const lightSource = nm => nm < 400 ? R_ => R_.pick(['an ultraviolet lamp', 'a UV curing lamp', 'a black light']) : nm < 490 ? R_ => R_.pick(['a blue laser pointer', 'a blue LED', 'a blue laser in a disc drive'])
  : nm < 570 ? R_ => R_.pick(['a green laser pointer', 'a green LED', 'a green line in a gas-discharge lamp']) : nm < 620 ? R_ => R_.pick(['a yellow LED', 'an orange line in a neon sign'])
  : nm < 750 ? R_ => R_.pick(['a red laser pointer', 'a red LED', 'a red line in a hydrogen lamp']) : R_ => R_.pick(['an infrared remote control', 'an infrared laser used in fiber optics', 'an infrared LED']);
/* What a molar energy of light does, for the story. */
const MOLE_STORY = [E => `A camera flash must deliver ${E} kJ for every mole of photons`, E => `A glowing lamp gives off light at ${E} kJ per mole of photons`,
  E => `A light-driven reaction needs photons carrying ${E} kJ/mol`, E => `A dye absorbs light whose photons carry ${E} kJ/mol`];
function light(R, kind, L) {
  let lam = R.int(200, 950); if (lam === 435) lam = 445;
  const nu = R.real(3.20, 9.90, 3) * 1e14;
  if (kind === 'nuFromMolE' || kind === 'lamFromMolE') {
    const E = (e => e === 203 ? 213 : e)(R.int(150, 599)), nuE = E * 1000 / (N_A * H_PLANCK), lamE = C_LIGHT / nuE * 1e9, story = R.pick(MOLE_STORY)(sig(E, 3));
    if (kind === 'nuFromMolE') return { q: `${L}) ${story}. What is the frequency of this light, in Hz?`,
      p: num(nuE, { label: L + ') Frequency', unit: 'Hz', sf: 3, show: sci(nuE, 3) + ' Hz', traps: keepTraps(nuE, [{ v: nuE / 1000, msg: 'Change kJ/mol to J/mol first: multiply by 1000.' }, { v: nuE * N_A, msg: 'E = N_A·h·ν is for a mole of photons. Divide by N_A as well as by h.' }]) }),
      s: [`${L}) E = ${sig(E, 3)} kJ/mol = ${sig(E, 3)} × 10³ J/mol. || h is in J·s, so the energy must be in J.`,
        `ν = E ÷ (N_A·h) = ${sig(E, 3)} × 10³ ÷ (6.0221 × 10²³ × 6.6261 × 10⁻³⁴) = ${sci(nuE, 3)} Hz. || E = N_A·h·ν is the energy of a mole of photons.`] };
    return { q: `${L}) ${story}. What is the wavelength of this light, in nm?`,
      p: num(lamE, { label: L + ') Wavelength', unit: 'nm', sf: 3, show: sig(lamE, 3) + ' nm', traps: keepTraps(lamE, [{ v: lamE * 1e-9, msg: 'That is in meters. Change to nm: 1 m = 10⁹ nm.' }, { v: lamE * 1000, msg: 'Change kJ/mol to J/mol first: multiply by 1000.' }]) }),
      s: [`${L}) ν = E ÷ (N_A·h) = ${sig(E, 3)} × 10³ J/mol ÷ (6.0221 × 10²³ × 6.6261 × 10⁻³⁴) = ${sci(nuE, 4)} Hz. || E = N_A·h·ν, with E in J/mol.`,
        `λ = c ÷ ν = 2.9979 × 10⁸ ÷ ${sci(nuE, 4)} = ${sci(lamE * 1e-9, 3)} m = ${sig(lamE, 3)} nm. || 1 m = 10⁹ nm.`] };
  }
  if (kind === 'freq') {
    const v = C_LIGHT / (lam * 1e-9);
    return { q: `${L}) Calculate the frequency, in Hz, of light with a wavelength of ${sig(lam, 3)} nm from ${lightSource(lam)(R)}.`,
      p: num(v, { label: L + ') Frequency', unit: 'Hz', sf: 3, show: sci(v, 3) + ' Hz' }),
      s: [`${L}) Change nm to m: ${sig(lam, 3)} nm = ${sig(lam, 3)} × 10⁻⁹ m. ν = c ÷ λ = 2.9979 × 10⁸ ÷ (${sig(lam, 3)} × 10⁻⁹) = ${sci(v, 3)} Hz. || The speed of light is in m/s, so the wavelength must be in m.`] };
  }
  if (kind === 'wave') {
    const v = C_LIGHT / nu * 1e9;
    return { q: `${L}) Calculate the wavelength, in nm, of the light from ${lightSource(v)(R)}, whose frequency is ${sci(nu, 3)} Hz.`,
      p: num(v, { label: L + ') Wavelength', unit: 'nm', sf: 3, show: sig(v, 3) + ' nm', traps: [{ v: v * 1e-9, msg: 'That is in meters. Change to nm: 1 m = 10⁹ nm.' }] }),
      s: [`${L}) λ = c ÷ ν = 2.9979 × 10⁸ ÷ ${sci(nu, 3)} = ${sci(v * 1e-9, 3)} m. || c = λν, so λ = c ÷ ν.`, `Change to nm: × 10⁹ = ${sig(v, 3)} nm. || 1 m = 10⁹ nm.`] };
  }
  if (kind === 'molE') {
    const E1 = H_PLANCK * C_LIGHT / (lam * 1e-9), E = E1 * N_A / 1000;
    return { q: `${L}) Calculate the energy, in kJ/mol, of photons with a wavelength of ${sig(lam, 3)} nm.`,
      p: num(E, { label: L + ') Energy', unit: 'kJ/mol', sf: 3, show: sig(E, 3) + ' kJ/mol', traps: keepTraps(E, [{ v: E1, msg: 'That is for one photon, in J. Multiply by N_A for a mole, then divide by 1000 for kJ.' }, { v: E * 1000, msg: 'That is in J/mol. Divide by 1000 for kJ/mol.' }]) }),
      s: [`${L}) ν = c ÷ λ = 2.9979 × 10⁸ ÷ (${sig(lam, 3)} × 10⁻⁹) = ${sci(C_LIGHT / (lam * 1e-9), 4)} Hz. || Change nm to m first.`,
        `E = N_A·h·ν = 6.0221 × 10²³ × 6.6261 × 10⁻³⁴ × ${sci(C_LIGHT / (lam * 1e-9), 4)} = ${sci(E * 1000, 3)} J/mol = ${sig(E, 3)} kJ/mol. || One photon has E = hν; a mole has N_A times as much. 1 kJ = 1000 J.`] };
  }
  if (kind === 'oneE') {
    const E = H_PLANCK * nu;
    return { q: `${L}) Calculate the energy, in J, of one photon with a frequency of ${sci(nu, 3)} Hz.`,
      p: num(E, { label: L + ') Energy of one photon', unit: 'J', sf: 3, show: sci(E, 3) + ' J', traps: [{ v: E * N_A, msg: 'That is for a mole of photons. One photon has E = hν.' }] }),
      s: [`${L}) E = hν = 6.6261 × 10⁻³⁴ × ${sci(nu, 3)} = ${sci(E, 3)} J. || Planck's constant times the frequency gives the energy of one photon.`] };
  }
  if (kind === 'bond') {
    const B = R.int(150, 499), v = H_PLANCK * C_LIGHT * N_A / (B * 1000) * 1e9;
    return { q: `${L}) A bond needs ${sig(B, 3)} kJ/mol to break. What is the longest wavelength of light, in nm, that can break it?`,
      p: num(v, { label: L + ') Longest wavelength', unit: 'nm', sf: 3, show: sig(v, 3) + ' nm', traps: [{ v: v * 1000, msg: 'Change kJ/mol to J/mol first: multiply by 1000.' }] }),
      s: [`${L}) Energy per photon = ${sig(B, 3)} × 1000 J/mol ÷ 6.0221 × 10²³ = ${sci(B * 1000 / N_A, 4)} J. || Each photon breaks one bond, so divide the energy for a mole by N_A.`,
        `λ = hc ÷ E = 6.6261 × 10⁻³⁴ × 2.9979 × 10⁸ ÷ ${sci(B * 1000 / N_A, 4)} = ${sci(v * 1e-9, 3)} m = ${sig(v, 3)} nm. || Longer light has less energy, so the longest wavelength just matches the bond energy.`] };
  }
  const mJ = R.real(1.00, 9.90, 3), lam2 = R.pick([405, 450, 488, 515, 532, 633, 650, 780, 808, 980]), e1 = H_PLANCK * C_LIGHT / (lam2 * 1e-9), n = mJ * 1e-3 / e1;
  return { q: `${L}) A laser pulse at ${lam2} nm carries ${sig(mJ, 3)} mJ of energy. How many photons does it contain?`,
    p: num(n, { label: L + ') Number of photons', unit: 'photons', sf: 3, show: sci(n, 3), traps: [{ v: n * 1000, msg: 'Change mJ to J first: 1 mJ = 10⁻³ J.' }] }),
    s: [`${L}) Energy of one photon: E = hc ÷ λ = 6.6261 × 10⁻³⁴ × 2.9979 × 10⁸ ÷ (${lam2} × 10⁻⁹) = ${sci(e1, 4)} J. || Change nm to m first.`,
      `Photons = ${sig(mJ, 3)} × 10⁻³ J ÷ ${sci(e1, 4)} J = ${sci(n, 3)}. || Total energy ÷ energy of one photon = number of photons.`] };
}
function gen7(R) {
  /* a) converts between wavelength and frequency; b) works with the energy of a mole of photons, either way round. */
  const k1 = R.pick(['freq', 'wave']), k2 = R.pick(['nuFromMolE', 'nuFromMolE', 'lamFromMolE', 'molE', 'molE', 'oneE', 'bond', 'count']);
  const a = light(R, k1, 'a'), b = light(R, k2, 'b');
  return mk(7, a.q + '<br>' + b.q, [{ ...a.p, w: 5 }, { ...b.p, w: 5 }], [...a.s, ...b.s], { form: ['a:' + k1, 'b:' + k2] });
}

/* ================= slot 13: ΔH°rxn from ΔH°f, and ΔH for a gas amount ================= */
const HF = { 'CO(g)': -110.5, 'CO2(g)': -393.5, 'H2O(l)': -285.8, 'H2O(g)': -241.8, 'CH4(g)': -74.6, 'C2H6(g)': -84.7, 'C3H8(g)': -103.8, 'C2H4(g)': 52.4,
  'C2H2(g)': 227.4, 'CH3OH(l)': -238.6, 'C2H5OH(l)': -277.6, 'NH3(g)': -45.9, 'NO(g)': 91.3, 'NO2(g)': 33.2, 'N2O4(g)': 11.1, 'SO2(g)': -296.8,
  'H2S(g)': -20.6, 'HCl(g)': -92.3, 'Fe2O3(s)': -824.2, 'Al2O3(s)': -1675.7, 'CaCO3(s)': -1207.6, 'CaO(s)': -634.9, 'MgO(s)': -601.6,
  'H2O2(l)': -187.8, 'PCl3(l)': -319.7, 'PCl5(s)': -443.5, 'N2O(g)': 81.6, 'HF(g)': -273.3 };
const RX13 = [
  [[[1, 'CH4(g)'], [2, 'O2(g)']], [[1, 'CO2(g)'], [2, 'H2O(l)']]],
  [[[2, 'C2H6(g)'], [7, 'O2(g)']], [[4, 'CO2(g)'], [6, 'H2O(l)']]],
  [[[1, 'C3H8(g)'], [5, 'O2(g)']], [[3, 'CO2(g)'], [4, 'H2O(g)']]],
  [[[1, 'C2H4(g)'], [3, 'O2(g)']], [[2, 'CO2(g)'], [2, 'H2O(l)']]],
  [[[2, 'C2H2(g)'], [5, 'O2(g)']], [[4, 'CO2(g)'], [2, 'H2O(l)']]],
  [[[4, 'NH3(g)'], [5, 'O2(g)']], [[4, 'NO(g)'], [6, 'H2O(g)']]],
  [[[2, 'NO(g)'], [1, 'O2(g)']], [[2, 'NO2(g)']]],
  [[[2, 'H2S(g)'], [3, 'O2(g)']], [[2, 'SO2(g)'], [2, 'H2O(l)']]],
  [[[1, 'Fe2O3(s)'], [3, 'CO(g)']], [[2, 'Fe(s)'], [3, 'CO2(g)']]],
  [[[1, 'CaCO3(s)']], [[1, 'CaO(s)'], [1, 'CO2(g)']]],
  [[[2, 'CH3OH(l)'], [3, 'O2(g)']], [[2, 'CO2(g)'], [4, 'H2O(l)']]],
  [[[1, 'C2H5OH(l)'], [3, 'O2(g)']], [[2, 'CO2(g)'], [3, 'H2O(l)']]],
  [[[1, 'C2H4(g)'], [1, 'H2(g)']], [[1, 'C2H6(g)']]],
  [[[1, 'N2O4(g)']], [[2, 'NO2(g)']]],
  [[[1, 'PCl3(l)'], [1, 'Cl2(g)']], [[1, 'PCl5(s)']]],
  [[[2, 'H2O2(l)']], [[2, 'H2O(l)'], [1, 'O2(g)']]],
  [[[1, 'H2(g)'], [1, 'Cl2(g)']], [[2, 'HCl(g)']]],
  [[[2, 'Mg(s)'], [1, 'CO2(g)']], [[2, 'MgO(s)'], [1, 'C(s)']]],
  [[[1, 'CH4(g)'], [1, 'H2O(g)']], [[1, 'CO(g)'], [3, 'H2(g)']]]
];
const hf = s => HF[s] == null ? 0 : HF[s];
const hfText = v => v === 0 ? '0' : fix(v, 1);
/* Reactions with a stated ΔH°rxn, for part b: [reactants, products, ΔH°rxn in kJ]. */
const RX13B = [
  [[[1, 'N2(g)'], [3, 'H2(g)']], [[2, 'NH3(g)']], -91.8],
  [[[2, 'SO2(g)'], [1, 'O2(g)']], [[2, 'SO3(g)']], -197.8],
  [[[2, 'NaHCO3(s)']], [[1, 'Na2CO3(s)'], [1, 'H2O(g)'], [1, 'CO2(g)']], 135.6],
  [[[2, 'KClO3(s)']], [[2, 'KCl(s)'], [3, 'O2(g)']], -77.6],
  [[[1, 'C6H12O6(s)']], [[2, 'C2H5OH(l)'], [2, 'CO2(g)']], -68.9],
  [[[1, 'CH4(g)'], [2, 'H2O(g)']], [[1, 'CO2(g)'], [4, 'H2(g)']], 164.7],
  [[[2, 'NH4NO3(s)']], [[2, 'N2(g)'], [1, 'O2(g)'], [4, 'H2O(g)']], -236.0],
  [[[2, 'H2O2(l)']], [[2, 'H2O(l)'], [1, 'O2(g)']], -196.0]];
function gen13(R) {
  const [lhs, rhs] = R.pick(RX13), side = list => list.reduce((a, [c, s]) => a + c * hf(s), 0);
  const Hp = rd(side(rhs), 1), Hr = rd(side(lhs), 1), H = rd(Hp - Hr, 1);
  /* Part b: often a second reaction whose ΔH°rxn is given, and the volume of a gas it makes. */
  const given = R.chance(0.5), rx2 = given ? R.pick(RX13B) : null, H2 = given ? rx2[2] : H;
  const gases = given ? rx2[1].filter(([c, s]) => /\(g\)$/.test(s)).map(x => [...x, 'p'])
    : [...lhs.map(x => [...x, 'r']), ...rhs.map(x => [...x, 'p'])].filter(([c, s]) => /\(g\)$/.test(s));
  const [gc, gs, gside] = R.pick(gases), gf = gs.replace('(g)', '');
  const V = R.chance(0.3) ? R.real(100.0, 1000.0, 4) : R.real(5.00, 60.0, 3), pu = R.pick(['atm', 'atm', 'mmHg', 'kPa']), mmHg = pu === 'mmHg', kPa = pu === 'kPa';
  const P = mmHg ? R.int(690, 790) : kPa ? R.real(85.0, 110.0, 3) : R.real(0.800, 1.60, 3), Pa = mmHg ? P / 760 : kPa ? P / 101.325 : P;
  const celsius = R.chance(0.5), T = celsius ? R.int(15, 45) : R.int(285, 360), Tk = celsius ? T + 273.15 : T;
  const n = Pa * V / (R_GAS * Tk), dH = n * H2 / gc, vS = sig(V, V >= 100 ? 4 : 3);
  const pText = mmHg ? P + ' mmHg' : kPa ? sig(P, 3) + ' kPa' : sig(P, 3) + ' atm';
  const all = [...lhs, ...rhs].map(x => x[1]).filter((s, i, a) => a.indexOf(s) === i);
  const eqText = lhs.map(([c, s]) => ce(c, s)).join(' + ') + ' → ' + rhs.map(([c, s]) => ce(c, s)).join(' + ');
  const prompt = `a) From the ΔH°f values in the table, find ΔH°rxn, in kJ, for<div class="eq">${eqText}</div>b) ${given ? `Another reaction has a known enthalpy change:<div class="eq">${rx2[0].map(([c, s]) => ce(c, s)).join(' + ')} → ${rx2[1].map(([c, s]) => ce(c, s)).join(' + ')}  ΔH°rxn = ${sgn(H2, 1)} kJ</div>Find the enthalpy change, in kJ, when it produces` : `Find ΔH, in kJ, when this reaction ${gside === 'r' ? 'uses up' : 'forms'}`} ${vS} L of {${gs}} measured at ${pText} and ${celsius ? T + ' °C' : T + ' K'}.`;
  const traps = keepTraps(dH, [gc > 1 && { v: n * H2, msg: `ΔH°rxn is for ${gc} mol {${gf}}. Divide it by ${gc} to get kJ per mole of {${gf}}.` },
    celsius && { v: Pa * V / (R_GAS * T) * H2 / gc, msg: 'Change °C to K first: add 273.15.' },
    mmHg && { v: P * V / (R_GAS * Tk) * H2 / gc, msg: 'Change mmHg to atm first: divide by 760.' },
    kPa && { v: P * V / (R_GAS * Tk) * H2 / gc, msg: 'Change kPa to atm first: 1 atm = 101.325 kPa.' }]);
  const parts = [num(H, { label: 'a) ΔH°rxn', signed: true, unit: 'kJ', atol: 0.15, dp: 1, show: sgn(H, 1) + ' kJ', w: 6 }),
    num(dH, { label: 'b) Enthalpy change', signed: true, unit: 'kJ', sf: 3, show: (dH < 0 ? '−' : '+') + sig(Math.abs(dH), 3) + ' kJ', w: 6, traps })];
  const sum = list => list.map(([c, s]) => `${c}${par(hfText(hf(s)))}`).join(' + ');
  const elems = all.filter(s => HF[s] == null).map(s => '{' + s.replace(/\(.*\)$/, '') + '}');
  const steps = [
    `a) Products: ${sum(rhs)} = ${hfText(Hp)}. Reactants: ${sum(lhs)} = ${hfText(Hr)}. || ${elems.length ? listAnd(elems) + (elems.length > 1 ? ' are elements' : ' is an element') + ' in standard form, so ΔH°f = 0.' : 'Multiply each ΔH°f by its coefficient.'}`,
    `ΔH°rxn = products − reactants = ${hfText(Hp)} − ${par(hfText(Hr))} = ${sgn(H, 1)} kJ. || ${H < 0 ? 'Negative: the reaction releases heat.' : 'Positive: the reaction absorbs heat.'}`,
    `b) Moles of {${gf}}: n = PV ÷ RT = (${mmHg ? `${P} ÷ 760 = ${sig(Pa, 4)}` : kPa ? `${sig(P, 3)} ÷ 101.325 = ${sig(Pa, 4)}` : sig(P, 3)} atm × ${vS} L) ÷ (0.082057 × ${celsius ? fix(Tk, 2) : T} K) = ${sig(n, 4)} mol. || ${[mmHg || kPa ? 'P must be in atm.' : '', celsius ? 'T must be in K: add 273.15 to °C.' : '', 'The ideal gas law turns a gas volume into moles.'].filter(Boolean).join(' ')}`,
    `ΔH = ${sig(n, 4)} mol × (${sgn(H2, 1)} kJ ÷ ${gc} mol {${gf}}) = ${(dH < 0 ? '−' : '+') + sig(Math.abs(dH), 3)} kJ. || ΔH°rxn goes with ${gc} mol {${gf}}, as the coefficient says. The sign stays the same.`];
  return mk(13, prompt, parts, steps, { data: all.map(s => ['{' + s + '}', hfText(hf(s))]), form: [given ? 'b:given' : 'b:same', 'P:' + pu, celsius ? 'T:C' : 'T:K'] });
}

/* ================= slot 14: rate constants and radioactive decay ================= */
const RATE_FORMS = [[1, 0], [2, 0], [1, 1], [2, 1], [0, 0], [1, 2]];
const ISO = [['carbon-14', 5730, 'years', '5730'], ['cobalt-60', 5.27, 'years', '5.27'], ['iodine-131', 8.02, 'days', '8.02'], ['phosphorus-32', 14.3, 'days', '14.3'],
  ['technetium-99m', 6.01, 'hours', '6.01'], ['cesium-137', 30.2, 'years', '30.2'], ['tritium (hydrogen-3)', 12.3, 'years', '12.3'], ['radon-222', 3.82, 'days', '3.82'],
  ['fluorine-18', 110, 'minutes', '110.'], ['sodium-24', 15.0, 'hours', '15.0'], ['gold-198', 2.70, 'days', '2.70'], ['thallium-201', 73.0, 'hours', '73.0']];
/* Two radicals (or molecules) that combine: [reaction, what they are, symbol in the rate law]. */
const RECOMB14 = [['2I• → {I2}', 'iodine atoms', 'I'], ['2OH• → {H2O2}', 'hydroxyl radicals', 'OH'], ['2{NO2(g)} → {N2O4(g)}', 'NO₂ molecules', 'NO₂'],
  ['2{CF3}• → {C2F6}', 'trifluoromethyl radicals', 'CF₃'], ['2Br• → {Br2}', 'bromine atoms', 'Br'], ['2{C2H5}• → {C4H10}', 'ethyl radicals', 'C₂H₅']];
/* Long-lived isotopes for dating rocks: [name, half-life in years]. */
const ISO_GEO = [['uranium-238', 4.47e9], ['uranium-235', 7.04e8], ['rubidium-87', 4.92e10], ['samarium-147', 1.06e11], ['lutetium-176', 3.76e10], ['rhenium-187', 4.12e10]];
function gen14(R) {
  const [mA, mB] = R.pick(RATE_FORMS), tot = mA + mB, k = R.real(0.012, 9.8, 2) * 10 ** R.int(-3, 1);
  const A = R.real(0.0200, 0.500, 3), B = R.real(0.0200, 0.500, 3);
  const rate = rs(k * A ** mA * B ** mB, 3), kc = rate / (A ** mA * B ** mB);
  const law = 'rate = k' + (mA ? '[A]' + (mA > 1 ? '²' : '') : '') + (mB ? '[B]' + (mB > 1 ? '²' : '') : '');
  const unitIdx = [2, 0, 1, 3][tot];
  const recomb = R.chance(0.3);
  let qa = `a) A reaction follows ${law}. When ${mA || mB ? `[A] = ${sig(A, 3)} M${mB ? ` and [B] = ${sig(B, 3)} M` : ''}` : `[A] = ${sig(A, 3)} M`}, the rate is ${sig(rate, 3)} M/s. Calculate k and give its units.`;
  let rc = null;
  if (recomb) {
    rc = R.pick(RECOMB14);
    const X = (m => m === 1.7 || m === 2.1 ? m + 0.5 : m)(R.real(1.0, 9.9, 2)) * 10 ** -R.int(4, 6), r2 = rs(R.real(1.0, 9.9, 2) * 10 ** R.int(1, 3), 2), k2 = r2 / (X * X);
    qa = `a) Two ${rc[1]} combine, ${rc[0]}, and the reaction follows rate = k[${rc[2]}]². When [${rc[2]}] = ${sci(X, 2)} M, the instantaneous rate is ${sci(r2, 2)} M/s. Calculate k and give its units.`;
    const pa2 = [num(k2, { label: 'a) k', tol: 0.05, sf: 2, show: sci(k2, 2), w: 4, traps: keepTraps(k2, [{ v: r2 / X, msg: `Square [${rc[2]}]: the rate law has [${rc[2]}]².` }, { v: r2 * X * X, msg: 'Divide the rate by the concentration term; do not multiply.' }]) }),
      ch('Units of k', KUNITS, 1, { inline: true, w: 2 })];
    rc = { pa: pa2, sa: [`a) k = rate ÷ [${rc[2]}]² = ${sci(r2, 2)} ÷ (${sci(X, 2)})² = ${sci(k2, 2)}. || Rearrange the rate law to solve for k.`, `Units: (M/s) ÷ M² = M⁻¹·s⁻¹. || The reaction is second order overall.`] };
  }
  const pa = rc ? rc.pa : [num(kc, { label: 'a) k', tol: 0.02, sf: 2, show: sig(kc, 2), w: 4, traps: keepTraps(kc, [mA === 2 && { v: rate / (A * B ** mB), msg: 'Square [A]: the rate law has [A]².' }, mB === 2 && { v: rate / (A ** mA * B), msg: 'Square [B]: the rate law has [B]².' }, tot === 0 ? null : { v: rate * A ** mA * B ** mB, msg: 'Divide the rate by the concentration terms; do not multiply.' }]) }),
    ch('Units of k', KUNITS, unitIdx, { inline: true, w: 2 })];
  const sa = rc ? rc.sa : [tot === 0 ? `a) Zero order: rate = k, so k = ${sig(rate, 3)} = ${sig(kc, 2)}. || The rate does not depend on [A] at all.`
    : `a) k = rate ÷ ${mA ? '[A]' + (mA > 1 ? '²' : '') : ''}${mB ? '[B]' + (mB > 1 ? '²' : '') : ''} = ${sig(rate, 3)} ÷ ${[mA ? `(${sig(A, 3)})${mA > 1 ? '²' : ''}` : '', mB ? `(${sig(B, 3)})${mB > 1 ? '²' : ''}` : ''].filter(Boolean).join(' × ')} = ${sig(kc, 2)}. || Rearrange the rate law to solve for k.`,
    `Units: (M/s) ÷ M${tot === 1 ? '' : supNum(tot)} = ${KUNITS[unitIdx]}. || The total order is ${tot}, so divide M/s by M${tot === 1 ? '' : supNum(tot)}.`];
  const geo = R.chance(0.3), kind = geo ? R.pick(['left', 'gone', 'gone']) : R.pick(['left', 'gone', 'time', 'mass', 'half', 'age']);
  const [name, th, unit, thS] = geo ? (([n, h]) => [n, h, 'years', sci(h, 3)])(R.pick(ISO_GEO)) : R.pick(ISO);
  let qb, pb, sb;
  if (kind === 'left' || kind === 'gone' || kind === 'mass') {
    const t = geo ? rs((m => m === 3 || m === 1.25 ? m + 0.05 : m)(R.real(1.00, 4.20, 3)) * 1e9, 3) : rs(th * R.real(0.30, 4.5, 3), 3), hl = t / th, frac = 0.5 ** hl, m0 = R.real(1.00, 50.0, 3);
    const left = 100 * frac, v = kind === 'left' ? left : kind === 'gone' ? 100 - left : m0 * frac;
    qb = kind === 'mass' ? `b) The half-life of ${name} is ${thS} ${unit}. A sample holds ${sig(m0, 3)} mg of it. How many mg are left after ${sig(t, 3)} ${unit}?`
      : geo ? `b) A ${R.pick(['rock', 'meteorite', 'mineral grain'])} took up some ${name} (half-life ${thS} years) when it formed, ${sig(t, 3)} years ago. What percent of that ${name} ${kind === 'left' ? 'is still there today' : 'has turned into other atoms by now'}?`
      : `b) The half-life of ${name} is ${thS} ${unit}. What percent of a sample has ${kind === 'left' ? 'not yet decayed (is still left)' : 'decayed'} after ${sig(t, 3)} ${unit}?`;
    pb = num(v, { label: kind === 'mass' ? 'b) Mass left' : kind === 'left' ? 'b) Percent left' : 'b) Percent decayed', unit: kind === 'mass' ? 'mg' : '%', sf: 3, show: sig(v, 3) + (kind === 'mass' ? ' mg' : ' %'), w: 6,
      traps: keepTraps(v, [kind === 'left' && { v: 100 - left, msg: 'That is the percent decayed. The question asks how much is left.' }, kind === 'gone' && { v: left, msg: `That is the percent left. Decayed = 100 − ${sig(left, 3)}.` }, kind === 'mass' && { v: m0 - m0 * frac, msg: 'That is the mass that decayed. The question asks what is left.' }]) });
    sb = [`b) Half-lives passed = ${sig(t, 3)} ÷ ${thS} = ${sig(hl, 4)}. Fraction left = (½)^${sig(hl, 4)} = ${sig(frac, 4)}. || Each half-life leaves half of what was there.`,
      kind === 'left' ? `Percent left = ${sig(frac, 4)} × 100 = ${sig(v, 3)} %. || The fraction left as a percent.` : kind === 'gone' ? `Decayed = 100 − ${sig(left, 3)} = ${sig(v, 3)} %. || The question asks how much is gone, not how much is left.` : `Mass left = ${sig(m0, 3)} mg × ${sig(frac, 4)} = ${sig(v, 3)} mg. || The same fraction applies to the mass.`];
  } else if (kind === 'time' || kind === 'age') {
    const iso = kind === 'age' ? ISO[0] : [name, th, unit, thS];
    const X = kind === 'age' ? R.real(10.0, 90.0, 3) : R.pick([5, 10, 15, 20, 30, 35, 40, 60, 70, 80]);
    const t = iso[1] * Math.log(100 / X) / Math.log(2);
    qb = kind === 'age' ? `b) Carbon-14 has a half-life of 5730 years. A wooden tool has ${sig(X, 3)} % of the carbon-14 that living wood has. How old is it, in years?`
      : `b) The half-life of ${iso[0]} is ${iso[3]} ${iso[2]}. How long, in ${iso[2]}, until only ${X} % of a sample is left?`;
    pb = num(t, { label: kind === 'age' ? 'b) Age' : 'b) Time', unit: iso[2], sf: 3, show: sig(t, 3) + ' ' + iso[2], w: 6,
      traps: keepTraps(t, [X !== 50 && { v: iso[1] * Math.log(100 / (100 - X)) / Math.log(2), msg: `Use the fraction left, ${X} %, not the fraction that decayed.` }]) });
    sb = [`b) k = ln 2 ÷ t½ = 0.6931 ÷ ${iso[3]} = ${sig(Math.log(2) / iso[1], 4)} per ${iso[2].replace(/s$/, '')}. || Decay is first order.`,
      `ln(N₀ ÷ N) = kt, so t = ln(100 ÷ ${sig(X, 3)}) ÷ ${sig(Math.log(2) / iso[1], 4)} = ${sig(Math.log(100 / X), 4)} ÷ ${sig(Math.log(2) / iso[1], 4)} = ${sig(t, 3)} ${iso[2]}. || Only the ratio of what is left to what you started with matters.`];
  } else {
    const A0 = R.int(2000, 9900), f = R.real(0.15, 0.85, 3), A1 = Math.round(A0 * f), t = R.real(2.0, 60.0, 3), th2 = t * Math.log(2) / Math.log(A0 / A1);
    qb = `b) The activity of a radioactive sample falls from ${A0} to ${A1} counts per minute in ${sig(t, 3)} days. What is its half-life, in days?`;
    pb = num(th2, { label: 'b) Half-life', unit: 'days', sf: 3, show: sig(th2, 3) + ' days', w: 6, traps: keepTraps(th2, [{ v: Math.log(A0 / A1) / t, msg: 'That is k. The half-life is t½ = ln 2 ÷ k.' }]) });
    sb = [`b) k = ln(${A0} ÷ ${A1}) ÷ ${sig(t, 3)} = ${sig(Math.log(A0 / A1), 4)} ÷ ${sig(t, 3)} = ${sig(Math.log(A0 / A1) / t, 4)} per day. || First order: ln(N₀ ÷ N) = kt. Activity is proportional to the amount left.`,
      `t½ = ln 2 ÷ k = 0.6931 ÷ ${sig(Math.log(A0 / A1) / t, 4)} = ${sig(th2, 3)} days. || For first order, the half-life depends only on k.`];
  }
  return mk(14, qa + '<br>' + qb, [...pa, pb], [...sa, ...sb], { form: [recomb ? 'a:recomb' : mB ? 'a:two' : 'a:one', 'b:' + kind, ...(geo ? ['b:geo'] : [])] });
}

/* ================= slots 11 and 12: products and net ionic equations, from the solubility rules ================= */
/* Four reactions: a) precipitation (one or two solids) or none; b) an acid on a solid; c) another precipitation,
   a two-solid reaction or an acidic oxide with a base; d) acid–base, or a strong acid with a salt that does nothing. */
const ROLES11 = [['precip', 'precip', 'double', 'none'], ['solid', 'solidSulf', 'solidSulf', 'gas', 'weakSolid'], ['double', 'oxide', 'oxide', 'precip', 'neutral'], ['base', 'base', 'weak', 'acidNone', 'acidNone', 'neutral', 'none']];
function gen11(R) {
  const kinds = [];
  ROLES11.forEach(r => { let k; do k = R.pick(r); while (kinds.includes(k) && k !== 'precip'); kinds.push(k); });
  const rxs = kinds.map(k => pickReaction(R, k));
  const lines = rxs.map((rx, i) => `${LET[i]}) ${reactantsText(rx)} →`).join('<br>');
  const prompt = `Predict the products when the two reactants are mixed in water, with the second one added in excess. Give each product with its state; no coefficients are needed. Write N/R when nothing happens.<div class="eq">${lines}</div>`;
  const parts = rxs.map((rx, i) => {
    const ans = rx.eq ? rx.eq.right.map(t => t.f + '(' + t.st + ')') : ['N/R'];
    const traps = rx.eq ? rx.eq.right.filter(t => t.st === 's').map(t => ({ v: t.f + '(aq)', msg: `{${t.f}} does not dissolve in water, so it forms as a solid: (s).` })) : [];
    const gas = rx.eq && rx.eq.right.find(t => t.f === 'CO2' || t.f === 'SO2');
    if (gas && rx.kind !== 'oxide') { const h = gas.f === 'CO2' ? 'H2CO3' : 'H2SO3'; traps.push({ v: h + '(aq)', msg: `{${h}} is not stable. It breaks down into {${gas.f}(g)} and {H2O(l)}.` }); }
    return sp(LET[i] + ') Products', ans, { states: true, traps });
  });
  const steps = rxs.map((rx, i) => `${LET[i]}) ${rx.eq ? rx.eq.right.map(t => '{' + t.f + '(' + t.st + ')}').join(' + ') : 'N/R'}. || ${productWhy(rx)}`);
  return mk(11, prompt, parts, steps, { form: [...new Set(kinds)] });
}
function gen12(R) {
  /* a) an acid–base reaction (a weak acid formed or used, a gas, a solid dissolved); b) a precipitation, often a fluoride. */
  const k1 = R.pick(['neutral', 'gas', 'weak', 'weak', 'solid', 'weakSolid', 'weakSolid', 'base']), fluor = R.chance(0.35);
  const rxs = [pickReaction(R, k1), pickReaction(R, 'precip', fluor ? 'F' : null)];
  const nets = rxs.map(rx => netIonic(rx.eq));
  const prompt = `Reduce each reaction to its net ionic equation, balanced.<div class="eq">${rxs.map((rx, i) => `${LET[i]}) ${eqBr(eqStr(rx.eq.left, rx.eq.right))}`).join('<br>')}</div>`;
  const parts = nets.map((n, i) => eqn(LET[i] + ') Net ionic equation', n.net, { w: 5 }));
  const steps = [];
  rxs.forEach((rx, i) => {
    const n = nets[i], why = { precip: 'Only the ions that form the solid are left.', neutral: rx.eq.right.some(t => t.st === 's') ? 'Here the salt does not dissolve either, so its ions stay in the equation too.' : 'A strong acid and a strong base: the net reaction is always {H^+} + {OH^-} → {H2O}.',
      gas: 'Carbonate or sulfite takes up two {H^+} and falls apart into a gas and water.', weak: 'The weak acid forms as whole molecules, so it stays together.',
      solid: 'A solid stays whole in the equation; the acid dissolves it.', weakSolid: 'The weak acid stays as whole molecules and the solid stays whole. Only the metal ion and the acetate ion appear as ions.', base: 'A weak acid stays as whole molecules. The {OH^-} takes its {H^+}.' }[rx.kind];
    steps.push(`${LET[i]}) Split the dissolved strong electrolytes into ions: ${eqBr(n.full)}. || Soluble ionic compounds, strong acids and strong bases are fully split into ions. Solids, liquids, gases and weak acids stay whole.`);
    steps.push(`Cancel the spectator ions${n.spect.length ? ', ' + listAnd(n.spect.map(f => '{' + f + '}')) : ''}: ${eqBr(n.net)}. || ${why}`);
  });
  return mk(12, prompt, parts, steps, { form: ['a:' + k1, fluor ? 'b:fluoride' : 'b:precip'] });
}

/* ================= slots 15 and 16: weak acids ================= */
/* [formula, name, Ka] (standard 25 °C values). */
const WEAK = [['HF', 'hydrofluoric acid', 3.5e-4], ['HNO2', 'nitrous acid', 4.6e-4], ['HC2H3O2', 'acetic acid', 1.8e-5], ['HClO', 'hypochlorous acid', 2.9e-8],
  ['HCN', 'hydrocyanic acid', 4.9e-10], ['HC7H5O2', 'benzoic acid', 6.5e-5], ['HC3H5O2', 'propanoic acid', 1.3e-5], ['HBrO', 'hypobromous acid', 2.3e-9],
  ['HC2H2ClO2', 'chloroacetic acid', 1.4e-3], ['HClO2', 'chlorous acid', 1.1e-2], ['HC6H5O', 'phenol', 1.3e-10], ['HIO', 'hypoiodous acid', 2.3e-11]];
const baseOf = a => a.slice(1) + '^-';
const kaText = (R, f, Ka, pk = 0.35) => R.chance(pk) ? { t: `pKa({${f}}) = ${fix(-Math.log10(Ka), 2)}`, Ka: 10 ** -rd(-Math.log10(Ka), 2), p: true } : { t: `Ka({${f}}) = ${sci(Ka, 2)}`, Ka: rs(Ka, 2), p: false };
/* Conjugate pairs for slot 15: [acid, base, Ka, family]. Polyprotic families list every step, so the question can show the
   distractor Ka values. Species carry their charge ("HCO3^-"). */
const PAIRS15 = [
  ...WEAK.map(([f, , Ka]) => [f, baseOf(f), Ka, f]),
  ['H2CO3', 'HCO3^-', 4.5e-7, 'carbonic'], ['HCO3^-', 'CO3^2-', 4.7e-11, 'carbonic'],
  ['H3PO4', 'H2PO4^-', 7.5e-3, 'phosphoric'], ['H2PO4^-', 'HPO4^2-', 6.2e-8, 'phosphoric'], ['HPO4^2-', 'PO4^3-', 4.2e-13, 'phosphoric'],
  ['H2C2O4', 'HC2O4^-', 5.9e-2, 'oxalic'], ['HC2O4^-', 'C2O4^2-', 6.4e-5, 'oxalic']];
const chg = f => { const m = f.match(/\^(\d*)-$/); return m ? -(+m[1] || 1) : 0; };
const core = f => f.replace(/\^\d*-$/, '');
/* The sodium salt of a species, or the species itself when it is neutral. */
const naSalt = f => chg(f) ? 'Na' + (-chg(f) > 1 ? -chg(f) : '') + core(f) : f;
const AMPHI = ['HCO3^-', 'H2PO4^-', 'HPO4^2-', 'HC2O4^-'];
function gen15(R) {
  let A, B;
  for (;;) {
    [A, B] = R.sample(PAIRS15, 2);
    if (A[3] === B[3] || Math.abs(Math.log10(A[2] / B[2])) < 0.6) continue;
    if ((A[0] === 'HClO' || B[0] === 'HClO') && (A[3] === 'carbonic' || B[3] === 'carbonic')) continue;
    /* Use an amphiprotic ion most of the time. */
    if (![A[0], B[1]].some(x => AMPHI.includes(x)) && R.chance(0.6)) continue;
    break;
  }
  const [ha, a] = A, [hb, b] = B, prod = A[2] > B[2];
  const fams = [...new Set([A[3], B[3]])], famPairs = fams.map(fm_ => PAIRS15.filter(x => x[3] === fm_)), distract = famPairs.some(x => x.length > 1);
  const usePk = R.chance(0.3) && !distract;
  const kaLine = famPairs.flat().map(x => usePk ? `pKa({${x[0]}}) = ${fix(-Math.log10(x[2]), 2)}` : `Ka({${x[0]}}) = ${sci(x[2], 2)}`);
  const KaOf = x => usePk ? 10 ** -rd(-Math.log10(x[2]), 2) : rs(x[2], 2);
  const r1 = naSalt(ha), r2 = naSalt(b), p1 = naSalt(a), p2 = naSalt(hb), saltFirst = R.chance(0.4);
  const left = saltFirst ? `{${r2}(aq)} + {${r1}(aq)}` : `{${r1}(aq)} + {${r2}(aq)}`;
  const prompt = `For the equilibrium<div class="eq">${left} ⇌ {${p1}(aq)} + {${p2}(aq)}</div>${R.shuffle(kaLine).join(', ')}.`;
  const net = `${ha}(aq) + ${b}(aq) -> ${a}(aq) + ${hb}(aq)`;
  const pairA = R.chance(0.5), right = pairA ? `{${ha}} and {${a}}` : `{${hb}} and {${b}}`;
  const parts = [eqn('a) Net ionic equation', net, { w: 4 }),
    choose(R, 'b) A conjugate acid–base pair in this reaction', [right, `{${ha}} and {${b}}`, `{${hb}} and {${ha}}`, `{${a}} and {${b}}`], { w: 2 }),
    ch('c) The reaction is', FAVOR, prod ? 1 : 0, { inline: true, w: 4 })];
  const spect = [r1, r2, p1, p2].some(x => x.startsWith('Na'));
  const steps = [`a) ${spect ? '{Na^+} is a spectator and cancels. ' : ''}Weak acids stay whole and the anions stay as ions: ${eqBr(net)}. || Sodium salts dissolve fully; weak acids are written as whole molecules.`,
    `b) ${right}. || A conjugate pair differs by just one {H^+}.`,
    `c) The acid on the left is {${ha}} (Ka = ${sci(KaOf(A), 2)}). The acid on the right is {${hb}} (Ka = ${sci(KaOf(B), 2)}).${distract ? ' The other Ka values belong to other steps, so they do not matter here.' : ''} || Pick the Ka of the species that gives up {H^+} in this reaction.${usePk ? ' Ka = 10^(−pKa).' : ''}`,
    `{${prod ? ha : hb}} is the stronger acid, and it is on the ${prod ? 'left' : 'right'}, so the reaction is ${prod ? 'product' : 'reactant'}-favored. || A reaction goes toward the weaker acid.`];
  const amphi = [ha, a, hb, b].some(x => AMPHI.includes(x));
  return mk(15, prompt, parts, steps, { form: [amphi ? 'amphi' : 'simple', saltFirst ? 'saltFirst' : 'acidFirst', ...(distract ? ['distractorKa'] : []), ...(usePk ? ['pKa'] : [])] });
}
/* [formula, name, OH per unit, flagged as a less familiar strong base, which the question states is strong]. */
const BASES = [['NaOH', 'sodium hydroxide', 1], ['KOH', 'potassium hydroxide', 1], ['LiOH', 'lithium hydroxide', 1], ['Ba(OH)2', 'barium hydroxide', 2],
  ['CsOH', 'cesium hydroxide', 1, 1], ['RbOH', 'rubidium hydroxide', 1, 1], ['Sr(OH)2', 'strontium hydroxide', 2, 1]];
function gen16(R) {
  const [f, name, Ka0] = R.pick(WEAK.filter(x => x[2] < 1e-3)), C = R.real(0.0500, 0.500, 3), k = kaText(R, f, Ka0, 0.65), Ka = k.Ka;
  const x = (-Ka + Math.sqrt(Ka * Ka + 4 * Ka * C)) / 2, xs = Math.sqrt(Ka * C), pH = -Math.log10(x), pHs = -Math.log10(xs), quad = xs / C > 0.05;
  const [bf, bn, nOH, full] = R.pick(BASES), massMode = R.chance(0.4), fullText = full ? ` Treat {${bf}} as a strong base that splits completely into ions.` : '';
  let Cb, bq, bsteps;
  if (massMode) {
    const g = R.real(0.100, 2.00, 3), V = R.pick([100.0, 250.0, 500.0, 1000.0]), Mb = fm(bf); Cb = g / Mb / (V / 1000);
    bq = `b) Calculate the pH of a solution made by dissolving ${sig(g, 3)} g of {${bf}} in water to make ${V.toFixed(1)} mL of solution.${fullText}`;
    bsteps = [`b) Moles of {${bf}} = ${sig(g, 3)} g ÷ ${fix(Mb, 2)} g/mol = ${sig(g / Mb, 4)} mol. Concentration = ${sig(g / Mb, 4)} ÷ ${sig(V / 1000, 4)} L = ${sig(Cb, 4)} M. || Molarity is moles per liter.`];
  } else {
    Cb = rs(10 ** (-3 + R.next() * 2.3), 3);
    bq = `b) Calculate the pH of ${sig(Cb, 3)} M {${bf}(aq)}.${fullText}`;
    bsteps = [];
  }
  const OH = Cb * nOH, pOH = -Math.log10(OH), pHb = 14 - pOH;
  bsteps.push(`${massMode ? '' : 'b) '}{${bf}} is a strong base, so [{OH^-}] = ${nOH > 1 ? sig(Cb, massMode ? 4 : 3) + ' × 2 = ' : ''}${sig(OH, 3)} M. pOH = −log ${sig(OH, 3)} = ${fix(pOH, 2)}. || A strong base splits completely into ions.${nOH > 1 ? ` Each {${bf}} gives 2 {OH^-}.` : ''}`,
    `pH = 14.00 − ${fix(pOH, 2)} = ${fix(pHb, 2)}. || At 25 °C, pH + pOH = 14.00.`);
  const prompt = `a) Calculate the pH of ${sig(C, 3)} M ${name}, {${f}(aq)}; ${k.t.replace(/\(\{.*\}\)/, '')}.<br>${bq}`;
  const parts = [num(rd(pH, 2), { label: 'a) pH', atol: 0.02, dp: 2, show: fix(pH, 2), w: 6, traps: keepTraps(pH, [quad && { v: pHs, msg: 'x is more than 5 % of C here, so the shortcut √(Ka·C) is not good enough. Solve the quadratic.' }, { v: -Math.log10(C), msg: 'That treats the acid as strong. A weak acid only partly ionizes: solve for x using Ka.' }], 0.02) }),
    num(rd(pHb, 2), { label: 'b) pH', atol: 0.02, dp: 2, show: fix(pHb, 2), w: 6, traps: keepTraps(pHb, [{ v: pOH, msg: 'That is pOH. pH = 14.00 − pOH.' }, nOH > 1 && { v: 14 + Math.log10(Cb), msg: `Each {${bf}} gives 2 {OH^-}. Double the concentration first.` }], 0.02) })];
  const steps = [];
  if (k.p) steps.push(`a) Ka = 10^(−${fix(-Math.log10(Ka), 2)}) = ${sci(Ka, 3)}. || pKa = −log Ka, so undo the log.`);
  steps.push(quad
    ? `${k.p ? '' : 'a) '}Set up x² ÷ (${sig(C, 3)} − x) = ${sci(Ka, k.p ? 3 : 2)}. The shortcut gives x = ${sci(xs, 3)}, more than 5 % of ${sig(C, 3)}, so solve the quadratic: x = ${sci(x, 3)} M. || The shortcut only works when very little of the acid ionizes.`
    : `${k.p ? '' : 'a) '}x = √(Ka × C) = √(${sci(Ka, k.p ? 3 : 2)} × ${sig(C, 3)}) = ${sci(x, 3)} M. || x is under 5 % of C, so the shortcut x = √(Ka·C) works.`,
  `pH = −log(${sci(x, 3)}) = ${fix(pH, 2)}. || [{H3O^+}] = x.`);
  return mk(16, prompt, parts, [...steps, ...bsteps], { form: [k.p ? 'a:pKa' : 'a:Ka', ...(quad ? ['a:quad'] : []), massMode ? 'b:mass' : 'b:conc', ...(full ? ['b:full'] : []), ...(nOH > 1 ? ['b:diOH'] : [])] });
}

/* ================= slots 18 and 19: standard reduction potentials ================= */
/* [metal, charge, E° in V] for M^n+ + ne⁻ → M. */
const COUPLE = [['Au', 3, 1.50], ['Ag', 1, 0.80], ['Cu', 2, 0.34], ['Pb', 2, -0.13], ['Ni', 2, -0.25], ['Co', 2, -0.28], ['Fe', 2, -0.45],
  ['Cr', 3, -0.74], ['Zn', 2, -0.76], ['Mn', 2, -1.18], ['Al', 3, -1.66], ['Mg', 2, -2.37], ['Na', 1, -2.71]];
const ionS = (m, n) => m + '^' + (n > 1 ? n : '') + '+';
const redRow = ([m, n, e]) => [`{${ionS(m, n)}(aq)} + {${n > 1 ? n : ''}e^-} → ${m}(s)`, sgn(e, 2)];
/* Half-reactions for slot 18, of five kinds: metal (M^n+/M), ionion (two ions, Pt electrode), halogen (X2/X⁻, Pt electrode),
   salt (insoluble salt on its metal) and base (hydroxide or oxide couples in KOH, as in batteries).
   ox and red: the species on each side (H2O and OH⁻ left out); aL and cR: how the couple is written as the anode (left) or the cathode (right) of a cell. */
const cp18 = (k, half, E, ox, red, aL, cR) => ({ k, half, E, ox, red, aL, cR });
const COUPLE18 = [
  ...COUPLE.map(([m, n, e]) => cp18('metal', `${ionS(m, n)}(aq) + ${n > 1 ? n : ''}e^- -> ${m}(s)`, e, [ionS(m, n) + '(aq)'], [m + '(s)'], `${m}(s) | ${ionS(m, n)}(aq)`, `${ionS(m, n)}(aq) | ${m}(s)`)),
  ...[['Fe', 3, 2, 0.77], ['Co', 3, 2, 1.82], ['Cu', 2, 1, 0.15], ['Cr', 3, 2, -0.41], ['V', 3, 2, -0.26]].map(([m, hi, lo, e]) =>
    cp18('ionion', `${ionS(m, hi)}(aq) + e^- -> ${ionS(m, lo)}(aq)`, e, [ionS(m, hi) + '(aq)'], [ionS(m, lo) + '(aq)'], `Pt(s) | ${ionS(m, lo)}(aq), ${ionS(m, hi)}(aq)`, `${ionS(m, hi)}(aq), ${ionS(m, lo)}(aq) | Pt(s)`)),
  ...[['Cl', 'g', 1.36], ['Br', 'l', 1.09], ['I', 's', 0.54], ['F', 'g', 2.87]].map(([x, st, e]) =>
    cp18('halogen', `${x}2(${st}) + 2e^- -> 2${x}^-(aq)`, e, [`${x}2(${st})`], [`${x}^-(aq)`], `Pt(s) | ${x}^-(aq) | ${x}2(${st})`, `${x}2(${st}) | ${x}^-(aq) | Pt(s)`)),
  cp18('salt', 'AgCl(s) + e^- -> Ag(s) + Cl^-(aq)', 0.22, ['AgCl(s)'], ['Ag(s)', 'Cl^-(aq)'], 'Ag(s) | AgCl(s) | Cl^-(aq)', 'Cl^-(aq) | AgCl(s) | Ag(s)'),
  cp18('salt', 'AgBr(s) + e^- -> Ag(s) + Br^-(aq)', 0.07, ['AgBr(s)'], ['Ag(s)', 'Br^-(aq)'], 'Ag(s) | AgBr(s) | Br^-(aq)', 'Br^-(aq) | AgBr(s) | Ag(s)'),
  cp18('salt', 'PbSO4(s) + 2e^- -> Pb(s) + SO4^2-(aq)', -0.36, ['PbSO4(s)'], ['Pb(s)', 'SO4^2-(aq)'], 'Pb(s) | PbSO4(s) | SO4^2-(aq)', 'SO4^2-(aq) | PbSO4(s) | Pb(s)'),
  cp18('salt', 'Hg2Cl2(s) + 2e^- -> 2Hg(l) + 2Cl^-(aq)', 0.27, ['Hg2Cl2(s)'], ['Hg(l)', 'Cl^-(aq)'], 'Hg(l) | Hg2Cl2(s) | Cl^-(aq)', 'Cl^-(aq) | Hg2Cl2(s) | Hg(l)'),
  cp18('base', 'Ag2O(s) + H2O(l) + 2e^- -> 2Ag(s) + 2OH^-(aq)', 0.34, ['Ag2O(s)'], ['Ag(s)'], 'Ag(s) | Ag2O(s)', 'Ag2O(s) | Ag(s)'),
  cp18('base', 'NiO(OH)(s) + H2O(l) + e^- -> Ni(OH)2(s) + OH^-(aq)', 0.49, ['NiO(OH)(s)'], ['Ni(OH)2(s)'], 'C(s) | Ni(OH)2(s), NiO(OH)(s)', 'NiO(OH)(s), Ni(OH)2(s) | C(s)'),
  cp18('base', 'O2(g) + 2H2O(l) + 4e^- -> 4OH^-(aq)', 0.40, ['O2(g)'], ['OH^-(aq)'], 'C(s) | O2(g)', 'O2(g) | C(s)'),
  cp18('base', 'HgO(s) + H2O(l) + 2e^- -> Hg(l) + 2OH^-(aq)', 0.10, ['HgO(s)'], ['Hg(l)'], 'Hg(l) | HgO(s)', 'HgO(s) | Hg(l)'),
  cp18('base', 'Cd(OH)2(s) + 2e^- -> Cd(s) + 2OH^-(aq)', -0.81, ['Cd(OH)2(s)'], ['Cd(s)'], 'Cd(s) | Cd(OH)2(s)', 'Cd(OH)2(s) | Cd(s)'),
  cp18('base', 'Ni(OH)2(s) + 2e^- -> Ni(s) + 2OH^-(aq)', -0.72, ['Ni(OH)2(s)'], ['Ni(s)'], 'Ni(s) | Ni(OH)2(s)', 'Ni(OH)2(s) | Ni(s)'),
  cp18('base', 'Fe(OH)2(s) + 2e^- -> Fe(s) + 2OH^-(aq)', -0.88, ['Fe(OH)2(s)'], ['Fe(s)'], 'Fe(s) | Fe(OH)2(s)', 'Fe(OH)2(s) | Fe(s)'),
  cp18('base', 'Al(OH)4^-(aq) + 3e^- -> Al(s) + 4OH^-(aq)', -2.33, ['Al(OH)4^-(aq)'], ['Al(s)'], 'Al(s) | Al(OH)4^-(aq)', 'Al(OH)4^-(aq) | Al(s)')];
/* A cell or reaction text with every species in braces. */
const lineBr = t => t.split(' | ').map(seg => seg.split(', ').map(x => '{' + x + '}').join(', ')).join(' | ');
const spOf = x => x.replace(/\((aq|s|l|g)\)$/, '');
function gen18(R) {
  const acidSide = COUPLE18.filter(c => c.k !== 'base');
  /* a) a cell in line notation: two metal couples, a battery in KOH, or a cell that needs an inert electrode. */
  const aKind = R.pick(['metal', 'battery', 'battery', 'inert', 'inert']);
  let an, cat;
  for (;;) {
    const pool = aKind === 'metal' ? COUPLE18.filter(c => c.k === 'metal') : aKind === 'battery' ? COUPLE18.filter(c => c.k === 'base') : acidSide;
    [an, cat] = R.sample(pool, 2);
    if (Math.abs(an.E - cat.E) < 0.1) continue;
    if (aKind === 'inert' && ![an, cat].some(c => c.k === 'ionion' || c.k === 'halogen')) continue;
    if (aKind === 'battery' && an.E > cat.E && R.chance(0.7)) [an, cat] = [cat, an];
    if ([...an.ox, ...an.red].some(x => [...cat.ox, ...cat.red].includes(x))) continue;
    break;
  }
  const E = rd(cat.E - an.E, 2);
  const line = aKind === 'battery' ? `${lineBr(an.aL)} || {KOH(aq)} | ${lineBr(cat.cR)}` : `${lineBr(an.aL)} || ${lineBr(cat.cR)}`;
  /* b) is an unbalanced reaction spontaneous? Built from two acid-side couples, one of them often not a plain metal. */
  const bKind = R.pick(['metal', 'ionion', 'ionion', 'halogen', 'halogen', 'salt', 'salt']);
  let rdC, oxC;
  for (;;) {
    const X = R.pick(COUPLE18.filter(c => c.k === bKind)), Y = R.pick(acidSide.filter(c => c !== X && (bKind === 'metal' ? c.k === 'metal' : c.k !== bKind)));
    [rdC, oxC] = R.chance(0.5) ? [X, Y] : [Y, X];
    if (Math.abs(rdC.E - oxC.E) < 0.05) continue;
    if ([...rdC.ox, ...rdC.red].some(x => [...oxC.ox, ...oxC.red].includes(x))) continue;
    /* Leave out iron(III) with copper metal. */
    if ([rdC, oxC].some(c => /^Fe\^3\+/.test(c.ox[0])) && [rdC, oxC].some(c => c.red[0] === 'Cu(s)')) continue;
    break;
  }
  const spont = rdC.E > oxC.E, Eb = rd(rdC.E - oxC.E, 2);
  const rxn = [...rdC.ox, ...oxC.red].map(x => '{' + x + '}').join(' + ') + ' → ' + [...rdC.red, ...oxC.ox].map(x => '{' + x + '}').join(' + ');
  const table = [...new Set([an, cat, rdC, oxC, R.pick(acidSide)])].sort((x, y) => y.E - x.E);
  /* c) the strongest oxidizing or reducing agent in the table. */
  const oxid = R.chance(0.5), mainOx = c => c.ox[0], mainRed = c => c.red[0];
  const ranked = oxid ? table.map(mainOx) : table.slice().reverse().map(mainRed), opts = [...new Set(ranked)].map(x => '{' + x + '}');
  const best = oxid ? table[0] : table[table.length - 1];
  const prompt = 'Answer using these standard reduction potentials.' + etable(table.map(c => [eqBr(c.half), sgn(c.E, 2)])) +
    `a) Calculate E°cell for the cell ${line}${aKind === 'inert' ? ' (Pt is an inert electrode)' : aKind === 'battery' ? ' (C is an inert electrode)' : ''}.<br>b) Is this unbalanced reaction spontaneous under standard conditions?<div class="eq">${rxn}</div>c) Which species in the table is the strongest ${oxid ? 'oxidizing' : 'reducing'} agent?`;
  const parts = [num(E, { label: 'a) E°cell', signed: true, unit: 'V', atol: 0.005, dp: 2, show: sgn(E, 2) + ' V', w: 4 }),
    ch('b) Spontaneous?', ['Yes', 'No'], spont ? 0 : 1, { inline: true, w: 4 }), choose(R, `c) Strongest ${oxid ? 'oxidizing' : 'reducing'} agent`, opts.slice(0, 4), { inline: true, w: 2 })];
  const nm = c => '{' + spOf(c.ox[0]) + '}/{' + spOf(c.red[0]) + '}';
  const steps = [`a) The anode (oxidation) is on the left: the ${nm(an)} couple, ${sgn(an.E, 2)} V. The cathode (reduction) is on the right: ${nm(cat)}, ${sgn(cat.E, 2)} V. || In line notation the anode is written first.${aKind !== 'metal' ? ' An inert electrode (Pt or C) only carries electrons; it is not part of a couple.' : ''}`,
    `E°cell = E°(cathode) − E°(anode) = ${sgn(cat.E, 2)} − ${par(sgn(an.E, 2).replace('+', ''))} = ${sgn(E, 2)} V. || ${E < 0 ? 'A negative E°cell means this cell, as written, would not run by itself.' : 'A positive E°cell means the cell runs by itself.'}`,
    `b) {${spOf(rdC.ox[0])}} is reduced (${nm(rdC)}, ${sgn(rdC.E, 2)} V) and {${spOf(oxC.red[0])}} is oxidized (${nm(oxC)}, ${sgn(oxC.E, 2)} V). || Find which species gains electrons and which loses them, as the reaction is written.`,
    `E° = ${sgn(rdC.E, 2)} − ${par(sgn(oxC.E, 2).replace('+', ''))} = ${sgn(Eb, 2)} V, so ${spont ? 'yes, it is spontaneous' : 'no, it is not spontaneous'}. || Balancing does not change E°, so the unbalanced reaction is enough to decide.`,
    oxid ? `c) {${spOf(best.ox[0])}} is on the couple with the highest reduction potential (${sgn(best.E, 2)} V), so it is the strongest oxidizing agent. || An oxidizing agent gets reduced; the higher E°, the more it wants electrons.`
      : `c) {${spOf(best.red[0])}} is on the couple with the lowest reduction potential (${sgn(best.E, 2)} V), so it gives up electrons most easily: the strongest reducing agent. || A reducing agent gets oxidized; the lower E°, the easier it loses electrons.`];
  return mk(18, prompt, parts, steps, { form: ['a:' + aKind, 'b:' + bKind, oxid ? 'c:oxidizing' : 'c:reducing'] });
}
/* Halide couples X2 + 2e⁻ → 2X⁻ with the state of X2 at 25 °C. */
const HAL = { Cl: ['Cl2', 'g', 1.36], Br: ['Br2', 'l', 1.09], I: ['I2', 's', 0.54], F: ['F2', 'g', 2.87] };
const CAT19 = [['Ag', 1, 0.80, ['NO3', 'F']], ['Fe', 2, -0.45, ['Cl', 'Br', 'NO3', 'SO4']], ['Sn', 2, -0.14, ['Cl', 'Br', 'F']], ['Cu', 2, 0.34, ['Cl', 'Br', 'NO3', 'SO4']], ['Pb', 2, -0.13, ['NO3']], ['Ni', 2, -0.25, ['Cl', 'Br', 'NO3', 'SO4']],
  ['Co', 2, -0.28, ['Cl', 'Br', 'NO3', 'SO4']], ['Zn', 2, -0.76, ['Cl', 'Br', 'I', 'NO3', 'SO4']],
  ['Mg', 2, -2.37, ['Cl', 'Br', 'I', 'NO3', 'SO4']], ['Al', 3, -1.66, ['Cl', 'Br', 'NO3']], ['Na', 1, -2.71, ['Cl', 'Br', 'I', 'F', 'NO3', 'SO4']], ['K', 1, -2.93, ['Cl', 'Br', 'I', 'F', 'NO3', 'SO4']]];
function gen19(R) {
  let c1, c2, a1, a2;
  for (;;) {
    [c1, c2] = R.sample(CAT19, 2);
    a1 = R.pick(c1[3]); a2 = R.pick(c2[3].filter(x => x !== a1));
    /* At least one halide besides fluoride, so the anode has a clear first choice. */
    if (a2 && [a1, a2].some(a => HAL[a] && a !== 'F') && Math.abs(c1[2] - c2[2]) > 0.1) break;
  }
  const salt = (c, a) => cmpd(ION(c[0], c[0], c[1]), AN[a]).f;
  const cats = [c1, c2], ans = [a1, a2], red = c1[2] > c2[2] ? c1 : c2;
  const hal = ans.filter(a => HAL[a]).sort((x, y) => HAL[x][2] - HAL[y][2])[0], [X2, xst, xE] = HAL[hal];
  const rows = [...cats.map(c => [c[2], redRow(c)]), ...ans.filter(a => HAL[a]).map(a => [HAL[a][2], [`{${HAL[a][0]}(${HAL[a][1]})} + {2e^-} → {2${a}^-(aq)}`, sgn(HAL[a][2], 2)]])].sort((x, y) => y[0] - x[0]).map(x => x[1]);
  const inert = ans.filter(a => !HAL[a]);
  const prompt = `An aqueous solution contains 1 M {${salt(c1, a1)}(aq)} and 1 M {${salt(c2, a2)}(aq)} and undergoes electrolysis. Ignore any reaction of water itself.${inert.length ? ` ${inert.map(a => '{' + ionF(AN[a]) + '}').join(' and ')} ${inert.length > 1 ? 'are' : 'is'} not oxidized here.` : ''}` + etable(rows);
  const opts = [...cats.map(c => `{${ionS(c[0], c[1])}}`), ...ans.map(a => `{${ionF(AN[a])}}`)];
  const n = red[1], cathode = `${ionS(red[0], n)}(aq) + ${n > 1 ? n : ''}e^- -> ${red[0]}(s)`, anode = `2${hal}^-(aq) -> ${X2}(${xst}) + 2e^-`;
  const parts = [ch('a) Reduced first at the cathode', opts, cats.indexOf(red), { inline: true }), eqn('b) Cathode half-reaction', cathode),
    ch('c) Oxidized first at the anode', opts, 2 + ans.indexOf(hal), { inline: true }), eqn('d) Anode half-reaction', anode)];
  const other = cats.find(c => c !== red), otherHal = ans.find(a => a !== hal && HAL[a]);
  const steps = [`a) {${ionS(red[0], n)}} (${sgn(red[2], 2)} V) has a higher value than {${ionS(other[0], other[1])}} (${sgn(other[2], 2)} V), so {${ionS(red[0], n)}} is reduced first. || At the cathode, the highest reduction potential wins.`,
    `b) ${eqBr(cathode)}. || ${red[0]} metal coats the cathode.`,
    `c) {${hal}^-} is oxidized first. || ${otherHal ? `{${hal}^-} (${sgn(xE, 2)} V) has a lower value than {${otherHal}^-} (${sgn(HAL[otherHal][2], 2)} V). At the anode, the lowest reduction potential means the easiest oxidation.` : `It is the only anion here that can be oxidized.`}`,
    `d) ${eqBr(anode)}. || In an oxidation, electrons go on the right.`];
  const halides = ans.filter(a => HAL[a] && a !== 'F').length;
  return mk(19, prompt, parts, steps, { form: [...(ans.includes('F') ? ['fluoride'] : []), ...(halides === 2 ? ['twoHalides'] : []), ...(inert.length ? ['inertAnion'] : [])].concat(['salts']) });
}

/* ================= slot 1: classifying substances ================= */
/* [row, answer boxes, group]. Boxes: 0 Molecular, 1 Ionic, 2 Network covalent, 3 Metal, 4 Nonmetal, 5 Metalloid. */
const SUB1 = [
  ['{Cl2(g)}', [0, 4], 'mel'], ['{Br2(l)}', [0, 4], 'mel'], ['{I2(s)}', [0, 4], 'mel'], ['{N2(g)}', [0, 4], 'mel'], ['{H2(g)}', [0, 4], 'mel'], ['{O3(g)}', [0, 4], 'mel'],
  ['{S8(s)}', [0, 4], 'mel'], ['C(s, diamond)', [2, 4], 'nel'], ['C(s, graphite)', [2, 4], 'nel'], ['Ge(s)', [2, 5], 'nel'], ['Si(s)', [2, 5], 'nel'],
  ['Na(s)', [3], 'met'], ['Mg(s)', [3], 'met'], ['Al(s)', [3], 'met'], ['Fe(s)', [3], 'met'], ['Cu(s)', [3], 'met'], ['Ag(s)', [3], 'met'], ['Ni(s)', [3], 'met'], ['Ca(s)', [3], 'met'],
  ['K(s)', [3], 'met'], ['Zr(s)', [3], 'met'], ['Cr(s)', [3], 'met'], ['Sn(s)', [3], 'met'], ['Au(s)', [3], 'met'], ['Ga(s)', [3], 'met'], ['W(s)', [3], 'met'], ['Rb(s)', [3], 'met'],
  ['Nb(s)', [3], 'met'], ['Co(s)', [3], 'met'], ['Pt(s)', [3], 'met'], ['Ba(s)', [3], 'met'], ['Mo(s)', [3], 'met'],
  ['KBr(s)', [1], 'ion'], ['{CaF2(s)}', [1], 'ion'], ['{Al2O3(s)}', [1], 'ion'], ['{MgCl2(s)}', [1], 'ion'], ['{Na2SO4(s)}', [1], 'ion'], ['{NH4NO3(s)}', [1], 'ion'], ['{CaCO3(s)}', [1], 'ion'],
  ['{K3PO4(s)}', [1], 'ion'], ['{Fe2O3(s)}', [1], 'ion'], ['{CuSO4(s)}', [1], 'ion'], ['BaO(s)', [1], 'ion'], ['LiF(s)', [1], 'ion'], ['{NH4Br(s)}', [1], 'ion'], ['{KNO3(s)}', [1], 'ion'], ['NaI(s)', [1], 'ion'],
  ['{(NH4)2SO4(s)}', [1], 'ion'], ['{SrCl2(s)}', [1], 'ion'], ['CsF(s)', [1], 'ion'],
  ['{H2O(l)}', [0], 'mol'], ['{CO2(g)}', [0], 'mol'], ['{NH3(g)}', [0], 'mol'], ['{CH4(g)}', [0], 'mol'], ['{C6H12O6(s)}', [0], 'mol'], ['{PCl3(l)}', [0], 'mol'], ['{SF6(g)}', [0], 'mol'],
  ['{NO2(g)}', [0], 'mol'], ['{H2S(g)}', [0], 'mol'], ['{CCl4(l)}', [0], 'mol'], ['{C2H5OH(l)}', [0], 'mol'], ['{N2O4(g)}', [0], 'mol'], ['HCl(g)', [0], 'mol'], ['{SO3(g)}', [0], 'mol'],
  ['{BrF5(l)}', [0], 'mol'], ['{IF7(g)}', [0], 'mol'], ['{XeF2(s)}', [0], 'mol'],
  ['{SiCl4(l)}', [0], 'liq'], ['{SnCl4(l)}', [0], 'liq'], ['{VCl4(l)}', [0], 'liq'], ['{Ni(CO)4(l)}', [0], 'liq'], ['{Fe(CO)5(l)}', [0], 'liq'], ['{GeCl4(l)}', [0], 'liq'],
  ['{SiO2(s)}', [2], 'net'], ['SiC(s)', [2], 'net'], ['BN(s)', [2], 'net'], ['{Si3N4(s)}', [2], 'net']];
const WHY1 = {
  mel: ': molecular, nonmetal. || These nonmetal elements are made of small separate molecules. An element gets two marks: how it is held together, and what kind of element it is.',
  nel: ' || Each is one giant web of covalent bonds. Si and Ge sit on the staircase line, so they are metalloids; carbon is a nonmetal.',
  met: ': metal. || A metal element gets the one box Metal: its atoms share a sea of electrons.',
  ion: ': ionic. || A metal (or {NH4^+}) joined with nonmetals forms ions packed in a lattice.',
  mol: ': molecular. || Nonmetals share electrons in small separate molecules.',
  liq: ': molecular. || It is a liquid at 25 °C, so it is made of small molecules, even with a metal or metalloid in it. Only an element gets a metal, nonmetal or metalloid box.',
  net: ': network covalent. || One giant web of covalent bonds, with no separate molecules.'
};
function gen1(R) {
  const of = g => SUB1.filter(x => x[2] === g);
  /* One or two metals, one or two nonmetal elements, ionic and molecular compounds, often a liquid compound of a metal or metalloid. */
  const nMet = R.chance(0.5) ? 2 : 1, liq = R.chance(0.55), net = R.chance(0.5);
  const rows = [...R.sample(of('met'), nMet), ...R.sample([...of('mel'), ...of('nel')], R.int(1, 2)), ...R.sample(of('ion'), R.int(2, 3)),
    ...R.sample(of('mol'), 2), ...(liq ? [R.pick(of('liq'))] : []), ...(net ? [R.pick(of('net'))] : [])];
  while (rows.length < 8) { const x = R.pick(SUB1); if (!rows.includes(x)) rows.push(x); }
  const pick8 = R.shuffle(rows.slice(0, 8));
  const steps = ['mel', 'nel', 'met', 'ion', 'mol', 'liq', 'net'].map(g => {
    const xs = pick8.filter(x => x[2] === g);
    if (!xs.length) return null;
    if (g === 'nel') return xs.map(x => `${x[0]}: network covalent, ${x[1][1] === 5 ? 'metalloid' : 'nonmetal'}.`).join(' ') + WHY1.nel;
    return listAnd(xs.map(x => x[0])) + WHY1[g];
  }).filter(Boolean);
  const has = g => pick8.some(x => x[2] === g);
  const form = ['metals:' + pick8.filter(x => x[2] === 'met').length, ...(has('liq') ? ['liqCpd'] : []), ...(has('net') || has('nel') ? ['network'] : [])];
  return mk(1, 'For each substance as it exists at room temperature (25 °C, 1 atm), mark how it is held together and, for an element, whether it is a metal, nonmetal or metalloid.',
    [grid(pick8.map(x => x[0]), pick8.map(x => x[1]))], steps, { form });
}

/* ================= slot 3: naming ================= */
const NAME_TO_F = [
  ['Iron(III) sulfate', 'Fe2(SO4)3', '{Fe^3+} and {SO4^2-}: two Fe (+6) balance three {SO4^2-} (−6): {Fe2(SO4)3}. || The Roman numeral III is iron\'s charge.', [{ v: 'FeSO4', msg: 'Iron(III) is {Fe^3+}. You need two {Fe^3+} for every three {SO4^2-}.' }]],
  ['Copper(I) oxide', 'Cu2O', 'Two {Cu^+} balance one {O^2-}: {Cu2O}. || (I) means a 1+ charge.', [{ v: 'CuO', msg: 'CuO is copper(II) oxide. Copper(I) is {Cu^+}, so you need two of them.' }]],
  ['Ammonium phosphate', '(NH4)3PO4', 'Three {NH4^+} balance one {PO4^3-}: {(NH4)3PO4}. || Brackets keep a polyatomic ion together.'],
  ['Potassium permanganate', 'KMnO4', '{K^+} and {MnO4^-}: {KMnO4}. || Permanganate is {MnO4^-}.'],
  ['Sodium dichromate', 'Na2Cr2O7', 'Two {Na^+} balance one {Cr2O7^2-}: {Na2Cr2O7}. || Dichromate is {Cr2O7^2-}.'],
  ['Chromium(III) nitrate', 'Cr(NO3)3', '{Cr^3+} needs three {NO3^-}: {Cr(NO3)3}. || The charges must add to zero.'],
  ['Magnesium nitride', 'Mg3N2', 'Three {Mg^2+} (+6) balance two {N^3-} (−6): {Mg3N2}. || Nitride is {N^3-}.', [{ v: 'Mg(NO3)2', msg: 'That is magnesium nitrate. Nitride is the single-atom ion {N^3-}.' }]],
  ['Aluminum sulfide', 'Al2S3', 'Two {Al^3+} (+6) balance three {S^2-} (−6): {Al2S3}. || Find the smallest numbers that make the charges cancel.'],
  ['Tin(IV) oxide', 'SnO2', '{Sn^4+} needs two {O^2-}: {SnO2}. || (IV) is tin\'s charge, +4.'],
  ['Lead(II) acetate', 'Pb(C2H3O2)2', '{Pb^2+} needs two {C2H3O2^-}: {Pb(C2H3O2)2}. || Acetate is {C2H3O2^-}.'],
  ['Dinitrogen pentoxide', 'N2O5', 'Di = 2 N, penta = 5 O: {N2O5}. || Two nonmetals: the prefixes give the numbers.'],
  ['Phosphorus trichloride', 'PCl3', 'Tri = 3 Cl: {PCl3}. || No prefix on the first element means one.'],
  ['Sulfur trioxide', 'SO3', '{SO3}. || Two nonmetals: tri means 3 O.'],
  ['Carbon tetrachloride', 'CCl4', '{CCl4}. || Tetra means 4.'],
  ['Nitric acid', 'HNO3', 'Nitric acid comes from nitrate, {NO3^-}: {HNO3}. || "-ate" ions make "-ic" acids.', [{ v: 'HNO2', msg: '{HNO2} is nitrous acid (from nitrite). Nitric acid comes from nitrate, {NO3^-}.' }]],
  ['Phosphoric acid', 'H3PO4', 'Phosphate is {PO4^3-}, so three {H^+}: {H3PO4}. || "-ate" ions make "-ic" acids.'],
  ['Hydrobromic acid', 'HBr', 'HBr. || "Hydro-…-ic" means an acid with no oxygen.', [{ v: 'HBrO3', msg: '{HBrO3} is bromic acid. "Hydro-" acids have no oxygen.' }]],
  ['Chlorous acid', 'HClO2', 'Chlorite is {ClO2^-}, so chlorous acid is {HClO2}. || "-ite" ions make "-ous" acids.', [{ v: 'HClO3', msg: '{HClO3} is chloric acid. Chlorous acid comes from chlorite, {ClO2^-}.' }]],
  ['Perchloric acid', 'HClO4', 'Perchlorate is {ClO4^-}: {HClO4}. || Per-…-ate has one more O than -ate.'],
  ['Carbonic acid', 'H2CO3', 'Carbonate is {CO3^2-}: two {H^+} give {H2CO3}. || "-ate" ions make "-ic" acids.'],
  ['Barium hydroxide', 'Ba(OH)2', '{Ba^2+} needs two {OH^-}: {Ba(OH)2}. || Group 2 metals are always 2+.'],
  ['Sodium sulfite', 'Na2SO3', 'Sulfite is {SO3^2-}: {Na2SO3}. || "-ite" has one fewer O than "-ate".', [{ v: 'Na2SO4', msg: '{Na2SO4} is sodium sulfate. Sulfite has one fewer O: {SO3^2-}.' }]],
  ['Potassium chlorate', 'KClO3', 'Chlorate is {ClO3^-}: {KClO3}. || Chlorate has 3 O.'],
  ['Calcium hypochlorite', 'Ca(ClO)2', '{Ca^2+} needs two {ClO^-}: {Ca(ClO)2}. || Hypo-…-ite has one fewer O than -ite.'],
  ['Silver chromate', 'Ag2CrO4', 'Two {Ag^+} balance one {CrO4^2-}: {Ag2CrO4}. || Silver is always 1+.'],
  ['Manganese(II) phosphate', 'Mn3(PO4)2', 'Three {Mn^2+} (+6) balance two {PO4^3-} (−6): {Mn3(PO4)2}. || Find the smallest numbers that make the charges cancel.'],
  ['Ammonium sulfate', '(NH4)2SO4', 'Two {NH4^+} balance one {SO4^2-}: {(NH4)2SO4}. || Brackets keep a polyatomic ion together.'],
  ['Iron(II) hydroxide', 'Fe(OH)2', '{Fe^2+} needs two {OH^-}: {Fe(OH)2}. || (II) is iron\'s charge.'],
  ['Cobalt(II) chloride hexahydrate', 'CoCl2·6H2O', '{CoCl2} with six waters: {CoCl2·6H2O}. || Hexahydrate means 6 {H2O} in the crystal.'],
  ['Lithium hydrogen sulfate', 'LiHSO4', 'Hydrogen sulfate is {HSO4^-}: {LiHSO4}. || "Hydrogen" adds one H to the anion and lowers its charge by one.'],
  ['Xenon tetrafluoride', 'XeF4', '{XeF4}. || Tetra means 4 F.'],
  ['Dichlorine monoxide', 'Cl2O', '{Cl2O}. || Di means 2 Cl; mono means 1 O.'],
  ['Copper(II) nitrate', 'Cu(NO3)2', '{Cu^2+} needs two {NO3^-}: {Cu(NO3)2}. || (II) is copper\'s charge.'],
  ['Strontium phosphate', 'Sr3(PO4)2', 'Three {Sr^2+} (+6) balance two {PO4^3-} (−6): {Sr3(PO4)2}. || Group 2 metals are always 2+.'],
  ['Nickel(II) iodide', 'NiI2', '{Ni^2+} needs two {I^-}: {NiI2}. || (II) is nickel\'s charge.', [{ v: 'NiI', msg: 'Nickel(II) is {Ni^2+}, so it needs two {I^-}.' }]],
  ['Chromium(II) chloride', 'CrCl2', '{Cr^2+} needs two {Cl^-}: {CrCl2}. || (II) is chromium\'s charge.'],
  ['Gold(III) chloride', 'AuCl3', '{Au^3+} needs three {Cl^-}: {AuCl3}. || (III) is gold\'s charge.'],
  ['Manganese(III) fluoride', 'MnF3', '{Mn^3+} needs three {F^-}: {MnF3}. || (III) is manganese\'s charge.'],
  ['Iron(III) bromide', 'FeBr3', '{Fe^3+} needs three {Br^-}: {FeBr3}. || (III) is iron\'s charge.', [{ v: 'FeBr2', msg: 'That is iron(II) bromide. Iron(III) is {Fe^3+}, so it needs three {Br^-}.' }]],
  ['Hydrofluoric acid', 'HF', 'HF. || "Hydro-…-ic" means an acid with no oxygen.'],
  ['Sulfurous acid', 'H2SO3', 'Sulfite is {SO3^2-}, so two {H^+}: {H2SO3}. || "-ite" ions make "-ous" acids.', [{ v: 'H2SO4', msg: '{H2SO4} is sulfuric acid. "-ous" comes from sulfite, {SO3^2-}.' }]],
  ['Hypobromous acid', 'HBrO', 'Hypobromite is {BrO^-}: {HBrO}. || Hypo-…-ous has one fewer O than -ous.'],
  ['Acetic acid', 'HC2H3O2', 'Acetate is {C2H3O2^-}: {HC2H3O2}. || Add one {H^+} to the anion.'],
  ['Periodic acid', 'HIO4', 'Periodate is {IO4^-}: {HIO4}. || Per-…-ic has one more O than -ic.'],
  ['Hydrosulfuric acid', 'H2S', '{H2S}. || "Hydro-…-ic" means no oxygen; sulfide is {S^2-}, so two {H^+}.']];

const F_TO_NAME = [
  ['{Cr2O3}', ['Chromium(III) oxide', 'Chromium oxide', 'Dichromium trioxide', 'Chromium(II) oxide'], 'Three {O^2-} (−6) are shared by two Cr, so each Cr is +3: chromium(III) oxide. || A metal with more than one charge gets a Roman numeral, not prefixes.'],
  ['{N2O}', ['Dinitrogen monoxide', 'Nitrogen oxide', 'Nitrogen(I) oxide', 'Dinitrogen dioxide'], 'Two nonmetals: di + mono: dinitrogen monoxide. || Molecular compounds use prefixes, not charges.'],
  ['{KClO2}', ['Potassium chlorite', 'Potassium chlorate', 'Potassium hypochlorite', 'Potassium perchlorate'], '{ClO2^-} is chlorite. || Chlorate has 3 O; chlorite has one fewer.'],
  ['CuCl', ['Copper(I) chloride', 'Copper(II) chloride', 'Copper chloride', 'Copper monochloride'], 'One {Cl^-} means Cu is +1: copper(I) chloride. || Copper can be +1 or +2, so give the numeral.'],
  ['{HClO3}', ['Chloric acid', 'Chlorous acid', 'Perchloric acid', 'Hydrochloric acid'], '{ClO3^-} is chlorate, so {HClO3} is chloric acid. || "-ate" ions make "-ic" acids.'],
  ['{NaH2PO4}', ['Sodium dihydrogen phosphate', 'Sodium hydrogen phosphate', 'Sodium phosphate', 'Disodium phosphate'], '{H2PO4^-} is dihydrogen phosphate. || Each H on the anion adds "hydrogen", with a prefix for two.'],
  ['{PbO2}', ['Lead(IV) oxide', 'Lead(II) oxide', 'Lead dioxide', 'Lead oxide'], 'Two {O^2-} (−4) on one Pb: Pb is +4, lead(IV) oxide. || Lead can be +2 or +4.'],
  ['{NH4NO2}', ['Ammonium nitrite', 'Ammonium nitrate', 'Ammonia nitrite', 'Nitrogen tetrahydride nitrite'], '{NH4^+} is ammonium; {NO2^-} is nitrite. || Nitrite has one fewer O than nitrate.'],
  ['{CS2}', ['Carbon disulfide', 'Carbon(IV) sulfide', 'Monocarbon disulfide', 'Carbon sulfide'], 'Two nonmetals: carbon disulfide. || No mono on the first element.'],
  ['{Mg(ClO4)2}', ['Magnesium perchlorate', 'Magnesium chlorate', 'Magnesium(II) perchlorate', 'Magnesium dichlorate'], '{ClO4^-} is perchlorate. Mg is always 2+, so no numeral. || Group 2 metals have only one charge.'],
  ['FeS', ['Iron(II) sulfide', 'Iron(II) sulfite', 'Iron sulfide', 'Iron(I) sulfide'], '{S^2-} is sulfide, so Fe is +2: iron(II) sulfide. || Sulfite is {SO3^2-}, a different ion.'],
  ['{Co(NO3)3}', ['Cobalt(III) nitrate', 'Cobalt nitrate', 'Cobalt(II) nitrate', 'Cobalt(III) nitrite'], 'Three {NO3^-} (−3) on one Co: cobalt(III) nitrate. || Cobalt can be +2 or +3.'],
  ['{BrF5}', ['Bromine pentafluoride', 'Bromine fluoride', 'Monobromine pentafluoride', 'Bromine(V) fluoride'], 'Two nonmetals: bromine pentafluoride. || Penta means 5.'],
  ['{Hg2Cl2}', ['Mercury(I) chloride', 'Mercury(II) chloride', 'Dimercury dichloride', 'Mercury chloride'], 'Mercury(I) is the {Hg2^2+} ion, so {Hg2Cl2} is mercury(I) chloride. || Each Hg in {Hg2^2+} is +1.'],
  ['{SnF2}', ['Tin(II) fluoride', 'Tin difluoride', 'Tin(IV) fluoride', 'Tin fluoride'], 'Two {F^-} on one Sn: Sn is +2, tin(II) fluoride. || Tin can be +2 or +4.'],
  ['{NaIO4}', ['Sodium periodate', 'Sodium iodate', 'Sodium hypoiodite', 'Sodium iodide'], '{IO4^-} is periodate, like perchlorate. || Per-…-ate has the most O.'],
  ['{N2O3}', ['Dinitrogen trioxide', 'Nitrogen(III) oxide', 'Dinitrogen trioxygen', 'Nitrogen trioxide'], 'Di + tri: dinitrogen trioxide. || Molecular compounds use prefixes.'],
  ['{HNO2}', ['Nitrous acid', 'Nitric acid', 'Hydronitric acid', 'Hydrogen nitrate'], '{NO2^-} is nitrite, so {HNO2} is nitrous acid. || "-ite" ions make "-ous" acids.'],
  ['{K2O2}', ['Potassium peroxide', 'Potassium oxide', 'Potassium dioxide', 'Potassium(II) oxide'], '{O2^2-} is peroxide: two {K^+} balance it. || Potassium is always +1, so the two O must share −2.'],
  ['{CaSO3}', ['Calcium sulfite', 'Calcium sulfate', 'Calcium sulfide', 'Calcium(II) sulfite'], '{SO3^2-} is sulfite. || Sulfite has one fewer O than sulfate.'],
  ['HI(aq)', ['Hydroiodic acid', 'Iodic acid', 'Hydrogen iodate', 'Iodous acid'], 'An acid with no oxygen is hydro-…-ic: hydroiodic acid. || Iodic acid would be {HIO3}.'],
  ['{Fe(C2H3O2)3}', ['Iron(III) acetate', 'Iron acetate', 'Iron(II) acetate', 'Iron triacetate'], 'Three {C2H3O2^-} (−3) on one Fe: iron(III) acetate. || Iron can be +2 or +3.'],
  ['{P4S3}', ['Tetraphosphorus trisulfide', 'Phosphorus sulfide', 'Phosphorus(III) sulfide', 'Tetraphosphorus sulfide'], 'Two nonmetals: tetra + tri. || Molecular compounds use prefixes.'],
  ['{Al(HSO4)3}', ['Aluminum hydrogen sulfate', 'Aluminum sulfate', 'Aluminum(III) hydrogen sulfate', 'Aluminum trihydrogen sulfate'], '{HSO4^-} is hydrogen sulfate; Al is always +3, so no numeral. || Aluminum has only one charge.'],
  ['{Cl2O7}', ['Dichlorine heptoxide', 'Chlorine(VII) oxide', 'Chlorine heptoxide', 'Dichlorine hexoxide'], 'Two nonmetals: di + hepta. || Molecular compounds use prefixes for both elements.'],
  ['{P4O6}', ['Tetraphosphorus hexoxide', 'Phosphorus(III) oxide', 'Phosphorus hexoxide', 'Tetraphosphorus oxide'], 'Two nonmetals: tetra + hexa. || Molecular compounds use prefixes, not charges.'],
  ['{S2F10}', ['Disulfur decafluoride', 'Sulfur decafluoride', 'Sulfur(V) fluoride', 'Disulfur fluoride'], 'Two nonmetals: di + deca. || Deca means 10.'],
  ['{IF7}', ['Iodine heptafluoride', 'Monoiodine heptafluoride', 'Iodine(VII) fluoride', 'Iodine fluoride'], 'Two nonmetals: hepta means 7. || No prefix on the first element means one.'],
  ['{KHSO3}', ['Potassium hydrogen sulfite', 'Potassium hydrogen sulfate', 'Potassium sulfite', 'Potassium bisulfide'], '{HSO3^-} is hydrogen sulfite. || "Hydrogen" adds one H to the anion; sulfite has 3 O.'],
  ['{Ca(HCO3)2}', ['Calcium hydrogen carbonate', 'Calcium carbonate', 'Calcium(II) hydrogen carbonate', 'Calcium dihydrogen carbonate'], 'Two {HCO3^-} on one {Ca^2+}: calcium hydrogen carbonate. || Calcium is always 2+, so no numeral.'],
  ['{NH4H2PO4}', ['Ammonium dihydrogen phosphate', 'Ammonium hydrogen phosphate', 'Ammonium phosphate', 'Ammonium dihydrogen phosphite'], '{H2PO4^-} is dihydrogen phosphate. || Count the H atoms in the anion: di means 2.'],
  ['NaHS', ['Sodium hydrogen sulfide', 'Sodium hydrogen sulfate', 'Sodium sulfide', 'Sodium hydrogen sulfite'], '{HS^-} is hydrogen sulfide. || No oxygen in the anion, so it ends in -ide.'],
  ['{Mg(HSO4)2}', ['Magnesium hydrogen sulfate', 'Magnesium sulfate', 'Magnesium dihydrogen sulfate', 'Magnesium hydrogen sulfite'], 'Two {HSO4^-} on one {Mg^2+}: magnesium hydrogen sulfate. || Magnesium is always 2+.']];

/* In order: a) a metal with a Roman numeral, name to formula; b) a molecular compound, formula to name;
   c) a salt of a polyatomic or acid anion, formula to name; d) an acid, name to formula. */
const isAcidName = x => / acid$/.test(x[0]);
const isMolecular = x => /^(Di|Tri|Tetra|Penta|Hexa|Carbon|Nitrogen|Sulfur|Bromine|Iodine|Xenon|Phosphorus|Chlorine|Dinitrogen|Disulfur)/.test(x[1][0]) && !/\(/.test(x[1][0]);
const isPoly = x => !isMolecular(x) && !/ acid$/.test(x[1][0]) && /(ate|ite|hydrogen|peroxide)/i.test(x[1][0]);
function gen3(R) {
  const a = R.pick(NAME_TO_F.filter(x => /\([IV]+\)/.test(x[0]))), d = R.pick(NAME_TO_F.filter(isAcidName));
  const b = R.pick(F_TO_NAME.filter(isMolecular)), c = R.pick(F_TO_NAME.filter(isPoly));
  const parts = [fml('a) ' + a[0], a[1], a[3] ? { traps: a[3] } : {}), choose(R, 'b) ' + b[0], b[1]), choose(R, 'c) ' + c[0], c[1]),
    fml('d) ' + d[0], d[1], d[3] ? { traps: d[3] } : {})];
  return mk(3, 'Write the formula for each name, and pick the correct name for each formula.', parts, ['a) ' + a[2], 'b) ' + b[2], 'c) ' + c[2], 'd) ' + d[2]],
    { form: ['a:numeral', 'b:molecular', 'c:polyatomic', 'd:acid'] });
}

/* ================= slot 4: ions in compounds ================= */
const IONS4 = {
  list: [['{K2SO4(s)}', ['K^+', 'SO4^2-'], '{K^+} and {SO4^2-}. || A metal with a polyatomic ion: ionic.'], ['{Fe2O3(s)}', ['Fe^3+', 'O^2-'], '{Fe^3+} and {O^2-}. || Three {O^2-} (−6) are shared by two Fe, so each is +3.'],
    ['{(NH4)3PO4(s)}', ['NH4^+', 'PO4^3-'], '{NH4^+} and {PO4^3-}. || Ammonium behaves like a metal ion.'], ['{Ca(NO3)2(s)}', ['Ca^2+', 'NO3^-'], '{Ca^2+} and {NO3^-}. || Keep the polyatomic ion whole.'],
    ['{CuCl2(s)}', ['Cu^2+', 'Cl^-'], '{Cu^2+} and {Cl^-}. || Two {Cl^-} on one Cu, so Cu is +2.'], ['{Mg3N2(s)}', ['Mg^2+', 'N^3-'], '{Mg^2+} and {N^3-}. || Nitride is {N^3-}.'],
    ['{Al2(SO4)3(s)}', ['Al^3+', 'SO4^2-'], '{Al^3+} and {SO4^2-}. || Keep sulfate whole.'], ['NaOH(s)', ['Na^+', 'OH^-'], '{Na^+} and {OH^-}. || Hydroxide is one ion.'],
    ['{Li2O(s)}', ['Li^+', 'O^2-'], '{Li^+} and {O^2-}. || Group 1 is +1; O is −2.'], ['BaS(s)', ['Ba^2+', 'S^2-'], '{Ba^2+} and {S^2-}. || Group 2 is +2; S is −2.'],
    ['{CoBr3(s)}', ['Co^3+', 'Br^-'], '{Co^3+} and {Br^-}. || Three {Br^-} on one Co, so Co is +3.'], ['{Cu2S(s)}', ['Cu^+', 'S^2-'], '{Cu^+} and {S^2-}. || Two Cu share +2, so each is +1.'],
    ['{KMnO4(s)}', ['K^+', 'MnO4^-'], '{K^+} and {MnO4^-}. || Permanganate is one ion.'], ['{Cr2(SO4)3(s)}', ['Cr^3+', 'SO4^2-'], '{Cr^3+} and {SO4^2-}. || Three {SO4^2-} (−6) shared by two Cr: +3 each.'],
    ['{Fe(NO3)2(s)}', ['Fe^2+', 'NO3^-'], '{Fe^2+} and {NO3^-}. || Two {NO3^-} on one Fe: +2.'], ['{Na2O2(s)}', ['Na^+', 'O2^2-'], '{Na^+} and {O2^2-}. || Two {Na^+} balance one peroxide ion, {O2^2-}.'],
    ['{K2Cr2O7(s)}', ['K^+', 'Cr2O7^2-'], '{K^+} and {Cr2O7^2-}. || Dichromate is one ion.'], ['{SrF2(s)}', ['Sr^2+', 'F^-'], '{Sr^2+} and {F^-}. || Group 2 is +2; F is −1.'],
    ['{Mn(ClO4)2(s)}', ['Mn^2+', 'ClO4^-'], '{Mn^2+} and {ClO4^-}. || Two {ClO4^-} on one Mn: +2.']],
  none: [['{SO3(g)}', 'Sulfur and oxygen are both nonmetals, so {SO3} is made of molecules.'], ['{CH3OH(l)}', 'Methanol is made of molecules of nonmetals.'], ['{NH3(g)}', 'Ammonia is made of molecules of nonmetals.'],
    ['{SiCl4(l)}', 'Silicon tetrachloride is a liquid made of molecules.'], ['CO(g)', 'Carbon monoxide is a molecule of two nonmetals.'], ['{H2O2(l)}', 'Hydrogen peroxide is made of molecules.'],
    ['{N2H4(l)}', 'Hydrazine is made of molecules of nonmetals.'], ['{C6H12O6(s)}', 'Glucose is a molecular solid.'], ['{SnCl4(l)}', 'Tin(IV) chloride is a liquid at 25 °C, so it is made of molecules even though Sn is a metal.'],
    ['{PCl3(l)}', 'Phosphorus trichloride is made of molecules.'], ['{CS2(l)}', 'Carbon disulfide is made of molecules.']],
  /* Metal or metalloid compounds that are still molecular at 25 °C: a common trap. */
  noneMetal: [['{SnCl4(l)}', 'Tin(IV) chloride is a liquid at 25 °C, so it is made of molecules even though Sn is a metal.'],
    ['{VCl4(l)}', 'Vanadium(IV) chloride is a liquid at 25 °C: small molecules, even though V is a metal.'],
    ['{OsO4(s)}', 'Osmium tetroxide is a soft solid that melts near 40 °C and boils easily: it is made of {OsO4} molecules, not ions.'],
    ['{Fe(CO)5(l)}', 'Iron pentacarbonyl is a liquid made of {Fe(CO)5} molecules. The Fe is bonded to neutral CO, so there are no ions.'],
    ['{Ni(CO)4(l)}', 'Nickel tetracarbonyl is a liquid made of {Ni(CO)4} molecules, with no ions.'],
    ['{GeCl4(l)}', 'Germanium tetrachloride is a liquid made of molecules. Ge is a metalloid, and it shares electrons with Cl.'],
    ['{AsCl3(l)}', 'Arsenic trichloride is a liquid made of molecules. As is a metalloid, and it shares electrons with Cl.']],
  /* A metal with two common ions: [name, ions, reason]. */
  multi: [['copper', ['Cu^+', 'Cu^2+'], 'Copper forms {Cu^+} and {Cu^2+}: it can lose its 4s electron, or that and one 3d electron.'],
    ['cobalt', ['Co^2+', 'Co^3+'], 'Cobalt forms {Co^2+} (loses both 4s electrons) and {Co^3+} (one 3d electron more).'],
    ['lead', ['Pb^2+', 'Pb^4+'], 'Lead forms {Pb^2+} (loses its two 6p electrons) and {Pb^4+} (the two 6s electrons too).'],
    ['chromium', ['Cr^2+', 'Cr^3+'], 'Chromium forms {Cr^2+} and {Cr^3+}; {Cr^3+} is the most stable in water.'],
    ['gold', ['Au^+', 'Au^3+'], 'Gold forms {Au^+} and {Au^3+}.'],
    ['mercury', ['Hg2^2+', 'Hg^2+'], 'Mercury forms {Hg^2+} and the two-atom ion {Hg2^2+}. {Hg2^2+} is not single-atom, so only {Hg^2+} counts as monoatomic.', ['Hg^2+']]],
  atom: [['aluminum', 'cation', 'Al^3+', 'Al loses its 3 valence electrons.'], ['magnesium', 'cation', 'Mg^2+', 'Mg loses its two 3s electrons.'], ['sulfur', 'anion', 'S^2-', 'S gains 2 electrons to match argon.'],
['potassium', 'cation', 'K^+', 'K loses its one 4s electron.'], ['bromine', 'anion', 'Br^-', 'Br gains 1 electron to match krypton.'],
    ['iodine', 'anion', 'I^-', 'I gains 1 electron to match xenon.'], ['barium', 'cation', 'Ba^2+', 'Ba loses its two 6s electrons.'],
    ['lithium', 'cation', 'Li^+', 'Li loses its one 2s electron.'], ['silver', 'cation', 'Ag^+', 'Silver forms only {Ag^+}.'], ['calcium', 'cation', 'Ca^2+', 'Ca loses its two 4s electrons.'], ['fluorine', 'anion', 'F^-', 'F gains 1 electron to match neon.'],
    ['oxygen', 'anion', 'O^2-', 'O gains 2 electrons to match neon.'], ['selenium', 'anion', 'Se^2-', 'Se gains 2 electrons to match krypton.'], ['chlorine', 'anion', 'Cl^-', 'Cl gains 1 electron to match argon.'],
    ['strontium', 'cation', 'Sr^2+', 'Sr loses its two 5s electrons.'], ['zinc', 'cation', 'Zn^2+', 'Zn loses its two 4s electrons and keeps the full 3d shell.'], ['nickel', 'cation', 'Ni^2+', 'Nickel forms {Ni^2+}.']],
  metal: [['{CoCl3}', 'Co^3+', 'Three {Cl^-} (−3) on one Co.'], ['{Cu2O}', 'Cu^+', 'One {O^2-} (−2) shared by two Cu: +1 each.'], ['{PbO2}', 'Pb^4+', 'Two {O^2-} (−4) on one Pb.'],
    ['{MnSO4}', 'Mn^2+', 'One {SO4^2-} (−2) on one Mn.'], ['{Fe3(PO4)2}', 'Fe^2+', 'Two {PO4^3-} (−6) shared by three Fe: +2 each.'], ['{CrPO4}', 'Cr^3+', 'One {PO4^3-} (−3) on one Cr.'],
    ['{SnO2}', 'Sn^4+', 'Two {O^2-} (−4) on one Sn.'], ['{Cu(NO3)2}', 'Cu^2+', 'Two {NO3^-} (−2) on one Cu.'], ['{Co2O3}', 'Co^3+', 'Three {O^2-} (−6) shared by two Co: +3 each.'], ['{Ni3(PO4)2}', 'Ni^2+', 'Two {PO4^3-} (−6) shared by three Ni: +2 each.']]
};
function gen4(R) {
  /* In order: a) ions in an ionic solid; b) a molecular substance (often one with a metal in it): N/A;
     c) the ions a metal forms (often two of them), or the metal ion in a compound; d) the single-atom anion of a nonmetal. */
  const L = R.pick(IONS4.list), metalMol = R.chance(0.6), N = R.pick(metalMol ? IONS4.noneMetal : IONS4.none);
  const cKind = R.pick(['multi', 'multi', 'one', 'inCompound']), D = R.pick(IONS4.atom.filter(x => x[1] === 'anion'));
  let c;
  if (cKind === 'multi') { const [name, ions, why, only] = R.pick(IONS4.multi); const ans = only || ions; c = [`All common single-atom ions formed by ${name}`, ans, `${ans.map(i => '{' + i + '}').join(' and ')}. || ${why}`]; }
  else if (cKind === 'one') { const A = R.pick(IONS4.atom.filter(x => x[1] === 'cation')); c = [`All common single-atom ions formed by ${A[0]}`, [A[2]], `{${A[2]}} only. || ${A[3]}`]; }
  else { const M = R.pick(IONS4.metal); c = [`The metal ion in ${M[0].replace(/\}$/, '(s)}')}`, [M[1]], `{${M[1]}}. || ${M[2]} Work out the metal's charge from the anion.`]; }
  const parts = [[`Ions present in ${L[0]}`, L[1], L[2]], [`Ions present in ${N[0]}`, ['N/A'], `N/A. ${N[1]} || Only ionic compounds contain ions.`], c,
    [`Common single-atom anion formed by ${D[0]}`, [D[2]], `{${D[2]}}. || ${D[3]}`]];
  return mk(4, 'Give the ion formulas asked for in each part, for the substance as it exists at 25 °C. Write N/A when the substance contains no ions.',
    parts.map((p, i) => sp(LET[i] + ') ' + p[0], p[1])), parts.map((p, i) => LET[i] + ') ' + p[2]),
    { form: ['a:ionic', metalMol ? 'b:metalMolecular' : 'b:molecular', 'c:' + cKind, 'd:anion'] });
}

/* ================= slot 8: valence electrons and oxidation states ================= */
/* [species, Z, valence electrons, configuration, kind]: no kind = main group, d = main group past a filled d shell, t = transition metal, i = transition-metal ion. */
const VAL8 = [['Na', 11, 1, '[Ne]3s¹'], ['Mg', 12, 2, '[Ne]3s²'], ['Al', 13, 3, '[Ne]3s²3p¹'], ['Si', 14, 4, '[Ne]3s²3p²'], ['P', 15, 5, '[Ne]3s²3p³'], ['Cl', 17, 7, '[Ne]3s²3p⁵'],
  ['K', 19, 1, '[Ar]4s¹'], ['Ca', 20, 2, '[Ar]4s²'], ['Rb', 37, 1, '[Kr]5s¹'], ['Ba', 56, 2, '[Xe]6s²'], ['N', 7, 5, '[He]2s²2p³'], ['O', 8, 6, '[He]2s²2p⁴'], ['B', 5, 3, '[He]2s²2p¹'],
  ['Ga', 31, 3, '[Ar]4s²3d¹⁰4p¹', 'd'], ['Ge', 32, 4, '[Ar]4s²3d¹⁰4p²', 'd'], ['Br', 35, 7, '[Ar]4s²3d¹⁰4p⁵', 'd'], ['I', 53, 7, '[Kr]5s²4d¹⁰5p⁵', 'd'], ['In', 49, 3, '[Kr]5s²4d¹⁰5p¹', 'd'],
  ['Sc', 21, 3, '[Ar]4s²3d¹', 't'], ['Ti', 22, 4, '[Ar]4s²3d²', 't'], ['Cr', 24, 6, '[Ar]4s¹3d⁵', 't'], ['Mn', 25, 7, '[Ar]4s²3d⁵', 't'], ['Co', 27, 9, '[Ar]4s²3d⁷', 't'],
  ['Cu', 29, 11, '[Ar]4s¹3d¹⁰', 't'], ['Zr', 40, 4, '[Kr]5s²4d²', 't'], ['Mo', 42, 6, '[Kr]5s¹4d⁵', 't'], ['Ag', 47, 11, '[Kr]5s¹4d¹⁰', 't'], ['V', 23, 5, '[Ar]4s²3d³', 't'],
  ['{Fe^2+}', 26, 6, '[Ar]3d⁶', 'i'], ['{Fe^3+}', 26, 5, '[Ar]3d⁵', 'i'], ['{Co^2+}', 27, 7, '[Ar]3d⁷', 'i'], ['{Ni^2+}', 28, 8, '[Ar]3d⁸', 'i'],
  ['{Cu^2+}', 29, 9, '[Ar]3d⁹', 'i'], ['{V^3+}', 23, 2, '[Ar]3d²', 'i'], ['{Ti^2+}', 22, 2, '[Ar]3d²', 'i'], ['{Mn^3+}', 25, 4, '[Ar]3d⁴', 'i'], ['{Co^3+}', 27, 6, '[Ar]3d⁶', 'i'],
  ['{Cr^3+}', 24, 3, '[Ar]3d³', 'i'], ['{Ti^3+}', 22, 1, '[Ar]3d¹', 'i'], ['{Cu^+}', 29, 10, '[Ar]3d¹⁰', 'i'],
  ['Sb', 51, 5, '[Kr]5s²4d¹⁰5p³', 'd'], ['Te', 52, 6, '[Kr]5s²4d¹⁰5p⁴', 'd'],
  ['Pb', 82, 4, '[Xe]6s²4f¹⁴5d¹⁰6p²', 'p6'], ['Tl', 81, 3, '[Xe]6s²4f¹⁴5d¹⁰6p¹', 'p6'],
  ['Fe', 26, 8, '[Ar]4s²3d⁶', 't'], ['Nb', 41, 5, '[Kr]5s¹4d⁴', 't'], ['W', 74, 6, '[Xe]6s²4f¹⁴5d⁴', 't'],
  ['Cd', 48, 12, '[Kr]5s²4d¹⁰', 'z'], ['Hg', 80, 12, '[Xe]6s²4f¹⁴5d¹⁰', 'z'],
  ['Pr', 59, 5, '[Xe]6s²4f³', 'f'], ['Sm', 62, 8, '[Xe]6s²4f⁶', 'f'], ['Eu', 63, 9, '[Xe]6s²4f⁷', 'f'], ['Tb', 65, 11, '[Xe]6s²4f⁹', 'f'],
  ['Dy', 66, 12, '[Xe]6s²4f¹⁰', 'f'], ['Er', 68, 14, '[Xe]6s²4f¹²', 'f'], ['Yb', 70, 16, '[Xe]6s²4f¹⁴', 'f']];
/* [species, atom, oxidation state, working, kind]: oxy oxyanion or oxoacid, cpx complex or double salt, org carbon compound, bin binary nonmetal compound, hyd hydride. */
const OX8 = [['{K2Cr2O7}', 'Cr', 6, '2(+1) + 2Cr + 7(−2) = 0, so 2Cr = +12 and Cr = +6.', 'oxy'], ['{NH4^+}', 'N', -3, 'N + 4(+1) = +1, so N = −3.', 'hyd'],
  ['{S2O3^2-}', 'S', 2, '2S + 3(−2) = −2, so 2S = +4 and S = +2.', 'oxy'], ['{H3PO4}', 'P', 5, '3(+1) + P + 4(−2) = 0, so P = +5.', 'oxy'], ['{CH4}', 'C', -4, 'C + 4(+1) = 0, so C = −4.', 'org'],
  ['{CO3^2-}', 'C', 4, 'C + 3(−2) = −2, so C = +4.', 'oxy'], ['{ClO4^-}', 'Cl', 7, 'Cl + 4(−2) = −1, so Cl = +7.', 'oxy'], ['HClO', 'Cl', 1, '+1 + Cl + (−2) = 0, so Cl = +1.', 'oxy'], ['{N2O}', 'N', 1, '2N + (−2) = 0, so N = +1.', 'bin'],
  ['{HNO2}', 'N', 3, '+1 + N + 2(−2) = 0, so N = +3.', 'oxy'], ['{H2O2}', 'O', -1, '2(+1) + 2O = 0, so O = −1. In a peroxide, O is −1.', 'bin'], ['{SO3^2-}', 'S', 4, 'S + 3(−2) = −2, so S = +4.', 'oxy'],
  ['{CrO4^2-}', 'Cr', 6, 'Cr + 4(−2) = −2, so Cr = +6.', 'oxy'], ['{VO2^+}', 'V', 5, 'V + 2(−2) = +1, so V = +5.', 'oxy'], ['{CH3OH}', 'C', -2, 'C + 4(+1) + (−2) = 0, so C = −2.', 'org'],
  ['{IO3^-}', 'I', 5, 'I + 3(−2) = −1, so I = +5.', 'oxy'], ['{MnO4^2-}', 'Mn', 6, 'Mn + 4(−2) = −2, so Mn = +6.', 'oxy'], ['{Cu2O}', 'Cu', 1, '2Cu + (−2) = 0, so Cu = +1.', 'bin'], ['{PbO2}', 'Pb', 4, 'Pb + 2(−2) = 0, so Pb = +4.', 'bin'],
  ['{H2S}', 'S', -2, '2(+1) + S = 0, so S = −2.', 'hyd'], ['NaH', 'H', -1, '+1 + H = 0, so H = −1. Bonded to a metal, H is −1.', 'hyd'], ['{BrO3^-}', 'Br', 5, 'Br + 3(−2) = −1, so Br = +5.', 'oxy'],
  ['{OF2}', 'O', 2, 'O + 2(−1) = 0, so O = +2. F is always −1, even next to O.', 'bin'], ['{XeF4}', 'Xe', 4, 'Xe + 4(−1) = 0, so Xe = +4.', 'bin'], ['{NO3^-}', 'N', 5, 'N + 3(−2) = −1, so N = +5.', 'oxy'],
  ['{P4O10}', 'P', 5, '4P + 10(−2) = 0, so 4P = +20 and P = +5.', 'bin'], ['{SO2Cl2}', 'S', 6, 'S + 2(−2) + 2(−1) = 0, so S = +6.', 'bin'], ['{C2O4^2-}', 'C', 3, '2C + 4(−2) = −2, so 2C = +6 and C = +3.', 'oxy'],
  ['{HPO4^2-}', 'P', 5, '+1 + P + 4(−2) = −2, so P = +5.', 'oxy'], ['{NO2^-}', 'N', 3, 'N + 2(−2) = −1, so N = +3.', 'oxy'], ['{N2H5^+}', 'N', -2, '2N + 5(+1) = +1, so 2N = −4 and N = −2.', 'hyd'],
  ['{Co(NH3)6Cl3}', 'Co', 3, '{NH3} is neutral and each Cl is −1: Co + 6(0) + 3(−1) = 0, so Co = +3.', 'cpx'], ['{K4Fe(CN)6}', 'Fe', 2, 'Each K is +1 and each {CN^-} is −1: 4(+1) + Fe + 6(−1) = 0, so Fe = +2.', 'cpx'],
  ['{Cu(NH3)4SO4}', 'Cu', 2, '{NH3} is neutral and sulfate is −2: Cu + 4(0) + (−2) = 0, so Cu = +2.', 'cpx'], ['{K3Fe(C2O4)3}', 'Fe', 3, 'Each K is +1 and each oxalate {C2O4^2-} is −2: 3(+1) + Fe + 3(−2) = 0, so Fe = +3.', 'cpx'],
  ['{Ni(NH3)6Cl2}', 'Ni', 2, '{NH3} is neutral and each Cl is −1: Ni + 6(0) + 2(−1) = 0, so Ni = +2.', 'cpx'], ['{Na3CoF6}', 'Co', 3, 'Each Na is +1 and each F is −1: 3(+1) + Co + 6(−1) = 0, so Co = +3.', 'cpx'],
  ['{Pt(NH3)2Cl2}', 'Pt', 2, '{NH3} is neutral and each Cl is −1: Pt + 2(0) + 2(−1) = 0, so Pt = +2.', 'cpx'], ['{KAl(SO4)2}', 'Al', 3, 'K is +1 and each sulfate is −2: +1 + Al + 2(−2) = 0, so Al = +3.', 'cpx'],
  ['{CHCl3}', 'C', 2, 'H is +1 and each Cl is −1: C + 1 + 3(−1) = 0, so C = +2.', 'org'], ['HCOOH', 'C', 2, '2(+1) + C + 2(−2) = 0, so C = +2.', 'org'],
  ['{CCl4}', 'C', 4, 'C + 4(−1) = 0, so C = +4.', 'org'], ['{C2H6}', 'C', -3, '2C + 6(+1) = 0, so 2C = −6 and C = −3.', 'org'], ['{C2H2}', 'C', -1, '2C + 2(+1) = 0, so C = −1.', 'org'], ['HCN', 'C', 2, 'H is +1 and N is −3: +1 + C + (−3) = 0, so C = +2.', 'org'],
  ['{S2Cl2}', 'S', 1, 'Cl is more electronegative, so it is −1: 2S + 2(−1) = 0, so S = +1.', 'bin'], ['{SF4}', 'S', 4, 'S + 4(−1) = 0, so S = +4.', 'bin'], ['{IF5}', 'I', 5, 'I + 5(−1) = 0, so I = +5.', 'bin'],
  ['{PCl5}', 'P', 5, 'P + 5(−1) = 0, so P = +5.', 'bin'], ['{SeCl4}', 'Se', 4, 'Se + 4(−1) = 0, so Se = +4.', 'bin'],
  ['{N2H4}', 'N', -2, '2N + 4(+1) = 0, so 2N = −4 and N = −2.', 'hyd'], ['{NH2OH}', 'N', -1, 'N + 3(+1) + (−2) = 0, so N = −1.', 'hyd'], ['{CaH2}', 'H', -1, '+2 + 2H = 0, so H = −1. Bonded to a metal, H is −1.', 'hyd'],
  ['{LiAlH4}', 'Al', 3, 'Li is +1 and H is −1 next to metals: +1 + Al + 4(−1) = 0, so Al = +3.', 'hyd']];
const ROM = ['i', 'ii', 'iii', 'iv'];
const WHY8 = { '': 'Main group: count the outer s and p electrons.', d: 'Main group: count only the outer s and p electrons. The full d shell below them does not count.',
  t: 'Transition metal: count the outer s and d electrons. A full 4f shell below them does not count.', z: 'Group 12 is counted like the other transition metals: the outer s electrons plus the full d shell, 2 + 10 = 12.',
  p6: 'Main group: count only the outer 6s and 6p electrons. The full 4f and 5d shells below them do not count.', f: 'Lanthanide: count the outer 6s electrons plus the 4f electrons.', i: 'A transition-metal ion loses its outer s electrons first, then d electrons. Count the d electrons left.' };
const OXK = { oxy: 'b:oxyanion', cpx: 'b:complex', org: 'b:organic', bin: 'b:binary', hyd: 'b:hydride' };
function gen8(R) {
  /* A heavier main-group atom, a transition (or group 12) metal, a lanthanide and a transition-metal ion;
     then oxidation states from three different kinds of compound. */
  const first = R.chance(0.3) ? R.pick(VAL8.filter(x => !x[4])) : R.pick(VAL8.filter(x => x[4] === 'd' || x[4] === 'p6'));
  const val = [first, R.pick(VAL8.filter(x => x[4] === (R.chance(0.35) ? 'z' : 't'))), R.pick(VAL8.filter(x => x[4] === 'f')), R.pick(VAL8.filter(x => x[4] === 'i'))];
  const kinds = R.sample(Object.keys(OXK), 3), ox = kinds.map(k => R.pick(OX8.filter(o => o[4] === k)));
  const prompt = `a) How many valence electrons does each species have? ${val.map((v, i) => `${ROM[i]}) ${v[0]} (Z = ${v[1]})`).join('  ')}<br>b) Give the oxidation state, with its sign, of the named atom: ${ox.map((o, i) => `${ROM[i]}) ${o[1]} in ${o[0]}`).join('  ')}`;
  const parts = [...val.map((v, i) => whole(`a ${ROM[i]}) ${v[0]}`, v[2])), ...ox.map((o, i) => ({ ...oxs(`b ${ROM[i]}) ${o[1]} in ${o[0]}`, o[2]), w: 2 }))];
  const steps = [...val.map((v, i) => `${i ? '' : 'a) '}${v[0]} is ${v[3]}: ${v[2]} valence electrons. || ${WHY8[v[4] || '']}`),
    ...ox.map((o, i) => `${i ? '' : 'b) '}${o[1]} in ${o[0]}: ${o[3]} || Fill in the atoms you know (H +1, O −2, F −1, neutral ligands 0), then solve so the total equals the charge.`)];
  const vk = { '': 'a:main', d: 'a:pBlockHeavy', p6: 'a:pBlockHeavy', t: 'a:transition', z: 'a:group12', f: 'a:lanthanide', i: 'a:ion' };
  return mk(8, prompt, parts, steps, { form: [...new Set(val.map(v => vk[v[4] || '']))].concat(kinds.map(k => OXK[k])) });
}

/* ================= slot 9: periodic and bond trends ================= */
/* [property, label, items lowest first, reason]. */
const TR9 = [
  ['rad', 'Increasing atomic radius', ['F', 'O', 'N'], 'Across a period, more protons pull the electrons closer, so atoms shrink.'],
  ['rad', 'Increasing atomic radius', ['Mg', 'Ca', 'Sr'], 'Each step down a group adds a shell of electrons.'],
  ['rad', 'Increasing atomic radius', ['Cl', 'S', 'Na'], 'These are in the same period, and atoms shrink from left to right.'],
  ['rad', 'Increasing atomic radius', ['C', 'Si', 'Ge'], 'Each step down a group adds a shell of electrons.'],
  ['ion', 'Increasing radius', ['{Mg^2+}', '{Na^+}', '{F^-}'], 'All three have 10 electrons. More protons pull the same electrons in tighter.'],
  ['ion', 'Increasing radius', ['{Ca^2+}', '{K^+}', '{Cl^-}'], 'All three have 18 electrons. More protons pull the same electrons in tighter.'],
  ['ion', 'Increasing radius', ['{Al^3+}', '{Mg^2+}', '{O^2-}'], 'All three have 10 electrons. More protons pull the same electrons in tighter.'],
  ['ion', 'Increasing radius', ['{K^+}', '{Cl^-}', '{S^2-}'], 'All three have 18 electrons. More protons pull the same electrons in tighter.'],
  ['ion', 'Increasing radius', ['{Fe^3+}', '{Fe^2+}', 'Fe'], 'Taking electrons away lets the rest be pulled in closer. The more removed, the smaller.'],
  ['zef', 'Increasing effective nuclear charge on the outer electrons', ['Na', 'Si', 'Cl'], 'Across a period, protons are added but the inner shielding stays the same.'],
  ['zef', 'Increasing effective nuclear charge on the outer electrons', ['Li', 'B', 'O'], 'Across a period, protons are added but the inner shielding stays the same.'],
  ['zef', 'Increasing effective nuclear charge on the outer electrons', ['Al', 'P', 'Cl'], 'Across a period, protons are added but the inner shielding stays the same.'],
  ['ie', 'Increasing first ionization energy', ['B', 'Be', 'C'], 'It rises across a period, but B is below Be: its 2p electron is easier to remove than a 2s electron.'],
  ['ie', 'Increasing first ionization energy', ['Al', 'Mg', 'Si'], 'It rises across a period, but Al is below Mg: its 3p electron is easier to remove than a 3s electron.'],
  ['ie', 'Increasing first ionization energy', ['S', 'P', 'Cl'], 'It rises across a period, but S is below P: S has one paired 3p electron, which is pushed out more easily.'],
  ['ie', 'Increasing first ionization energy', ['Cs', 'Rb', 'K'], 'Down a group, the outer electron is farther from the nucleus, so it is easier to remove.'],
  ['ie', 'Increasing first ionization energy', ['Na', 'Mg', 'Cl'], 'Across a period, the outer electrons are held more tightly.'],
  ['bl', 'Increasing bond length', ['C≡C', 'C=C', 'C–C'], 'More shared pairs pull the atoms closer together.'],
  ['bl', 'Increasing bond length', ['C≡O', 'C=O', 'C–O'], 'More shared pairs pull the atoms closer together.'],
  ['bl', 'Increasing bond length', ['H–Cl', 'H–Br', 'H–I'], 'Down the group the halogen atom is bigger, so its bond to H is longer.'],
  ['bs', 'Increasing bond strength', ['H–I', 'H–Br', 'H–Cl'], 'Shorter bonds to H are stronger, and H–Cl is the shortest here.'],
  ['bs', 'Increasing bond strength', ['C–C', 'C=C', 'C≡C'], 'More shared pairs make a stronger bond.'],
  ['bs', 'Increasing bond strength', ['N–N', 'N=N', 'N≡N'], 'More shared pairs make a stronger bond.'],
  ['bp', 'Increasing boiling point', ['{CH4}', '{C2H6}', '{C3H8}'], 'Bigger molecules have more electrons, so stronger dispersion forces.'],
  ['bp', 'Increasing boiling point', ['{CH4}', 'HCl', '{H2O}'], 'Dispersion only, then dipole–dipole, then hydrogen bonding.'],
  ['bp', 'Increasing boiling point', ['{C3H8}', '{CH3OCH3}', '{C2H5OH}'], 'All three have similar mass. Propane has dispersion only; the ether adds dipole–dipole; ethanol adds hydrogen bonding.'],
  ['bp', 'Increasing boiling point', ['{Cl2}', '{Br2}', '{I2}'], 'Bigger molecules have more electrons, so stronger dispersion forces.'],
  ['bp', 'Increasing boiling point', ['{C4H10}', '{C5H12}', '{C6H14}'], 'Longer chains have more electrons, so stronger dispersion forces.'],
  ['bph', 'Increasing boiling point', ['{SiH4}', '{GeH4}', '{SnH4}'], 'None can hydrogen bond. Down the group the molecules have more electrons, so dispersion forces grow.'],
  ['bph', 'Increasing boiling point', ['{H2S}', '{H2Se}', '{H2Te}'], 'None can hydrogen bond. Down the group the molecules have more electrons, so dispersion forces grow.'],
  ['bph', 'Increasing boiling point', ['{H2S}', '{H2Se}', '{H2O}'], 'Dispersion grows from {H2S} to {H2Se}. {H2O} is highest anyway: it forms hydrogen bonds.'],
  ['bph', 'Increasing boiling point', ['{CH4}', '{SiH4}', '{GeH4}'], 'All are nonpolar. Down the group the molecules have more electrons, so dispersion forces grow.'],
  ['ion', 'Increasing radius', ['{Al^3+}', '{Na^+}', '{N^3-}'], 'All three have 10 electrons. More protons pull the same electrons in tighter.'],
  ['ion', 'Increasing radius', ['{Sr^2+}', '{Br^-}', '{Se^2-}'], 'All three have 36 electrons. More protons pull the same electrons in tighter.'],
  ['zfg', 'Increasing effective nuclear charge on the outer electrons', ['N', 'P', 'As'], 'By Slater\'s rules, each step down a group adds more protons than the new inner electrons shield, so Zeff rises slowly.'],
  ['zfg', 'Increasing effective nuclear charge on the outer electrons', ['C', 'Si', 'Ge'], 'By Slater\'s rules, each step down a group adds more protons than the new inner electrons shield, so Zeff rises slowly.'],
  ['zfg', 'Increasing effective nuclear charge on the outer electrons', ['B', 'Al', 'Ga'], 'By Slater\'s rules, each step down a group adds more protons than the new inner electrons shield, so Zeff rises slowly.'],
  ['zfg', 'Increasing effective nuclear charge on the outer electrons', ['F', 'Cl', 'Br'], 'By Slater\'s rules, each step down a group adds more protons than the new inner electrons shield, so Zeff rises slowly.'],
  ['iem', 'Increasing first ionization energy', ['Na', 'Li', 'Be'], 'Na is below Li, so its outer electron is farther out and easiest to remove. Be is to the right of Li, so it holds on tighter.'],
  ['iem', 'Increasing first ionization energy', ['Se', 'S', 'Ar'], 'Se is below S, so it is lower. Ar, a noble gas, is to the right of S and highest.'],
  ['iem', 'Increasing first ionization energy', ['P', 'O', 'N'], 'P is below N, so it is lowest. O is below N: its paired 2p electron is pushed out more easily.'],
  ['iem', 'Increasing first ionization energy', ['Br', 'Cl', 'Ar'], 'Br is below Cl, so it is lower. Ar, a noble gas, is to the right of Cl and highest.'],
  ['iem', 'Increasing first ionization energy', ['K', 'Mg', 'Ar'], 'K is a period lower and far left, so it is lowest. Across a period the value rises, and noble gases are highest.'],
  ['bl', 'Increasing bond length', ['N≡N', 'N=N', 'N–N'], 'More shared pairs pull the atoms closer together.'],
  ['bl', 'Increasing bond length', ['H–O', 'H–S', 'H–Se'], 'Down the group the atom bonded to H is bigger, so the bond is longer.'],
  ['bs', 'Increasing bond strength', ['C–I', 'C–Br', 'C–Cl'], 'Smaller halogens make shorter bonds to C, and shorter bonds are stronger.'],
  ['bs', 'Increasing bond strength', ['O–O', 'O=O', 'C≡O'], 'More shared pairs make a stronger bond; the triple bond in CO is strongest.']];
/* Five rankings, in order: boiling point, radius, effective nuclear charge, ionization energy, then a bond property. */
const ROLES9 = [['bp', 'bph'], ['rad', 'ion'], ['zef', 'zfg'], ['ie', 'iem'], ['bl', 'bs']];
const TAG9 = { bp: 'a:bp', bph: 'a:bpHydride', rad: 'b:atom', ion: 'b:ion', zef: 'c:period', zfg: 'c:group', ie: 'd:period', iem: 'd:mixed', bl: 'e:length', bs: 'e:strength' };
function gen9(R) {
  const props = ROLES9.map(r => R.pick(r));
  const items = props.map(k => R.pick(TR9.filter(t => t[0] === k)));
  const parts = items.map((t, i) => { const sh = R.shuffle([0, 1, 2]); return ord(`${LET[i]}) ${t[1]}`, sh.map(j => t[2][j]), [0, 1, 2].map(j => sh.indexOf(j))); });
  return mk(9, 'Put each set in order, from lowest to highest.', parts, items.map((t, i) => `${LET[i]}) ${t[2].join(' < ')}. || ${t[3]}`), { form: props.map(k => TAG9[k]) });
}

/* ================= slot 10: Lewis structures ================= */
const BONDS = {
  2: ['Two single bonds', 'One single and one double bond', 'Two double bonds', 'One single and one triple bond'],
  3: ['Three single bonds', 'One double and two single bonds', 'Two double and one single bond', 'Three double bonds'],
  4: ['Four single bonds', 'One double and three single bonds', 'Two double and two single bonds', 'Four double bonds']
};
const FC_WHY = 'Formal charge = valence electrons − lone-pair electrons − bonds.';
/* [species, central atom, outer atoms, bond option, lone pairs on the central atom, its formal charge, steps]. */
const LEWIS = [
  ['the nitrate ion, [NO3]⁻', 'N', 3, 1, 0, 1, ['Count valence electrons: 5 (N) + 3 × 6 (O) + 1 (charge) = 24. || The 1− charge adds one electron.', 'Three single bonds and full O octets leave N with only 6 electrons. Turn one O lone pair into an N=O bond. || Every atom needs an octet.', `N has 4 bonds and no lone pairs: formal charge = 5 − 0 − 4 = +1. || ${FC_WHY}`]],
  ['carbon dioxide, {CO2}', 'C', 2, 2, 0, 0, ['Count valence electrons: 4 + 2 × 6 = 16. || Add the valence electrons of every atom.', 'Two single bonds leave C with only 4 electrons. Move one lone pair in from each O: O=C=O. || Each double bond adds 2 electrons to C.', `C has 4 bonds and no lone pairs: formal charge = 4 − 0 − 4 = 0. || ${FC_WHY}`]],
  ['the ammonium ion, [NH4]⁺', 'N', 4, 0, 0, 1, ['Count valence electrons: 5 + 4 × 1 − 1 = 8. || The 1+ charge removes one electron.', 'Four N–H single bonds use all 8. || H can make only one bond.', `N: 5 − 0 − 4 = +1. || ${FC_WHY}`]],
  ['the hydronium ion, [H3O]⁺', 'O', 3, 0, 1, 1, ['Count valence electrons: 6 + 3 × 1 − 1 = 8. || The 1+ charge removes one electron.', 'Three O–H bonds use 6; the last 2 are a lone pair on O. || H can make only one bond.', `O: 6 − 2 − 3 = +1. || ${FC_WHY}`]],
  ['the tetrafluoroborate ion, [BF4]⁻', 'B', 4, 0, 0, -1, ['Count valence electrons: 3 + 4 × 7 + 1 = 32. || The 1− charge adds one electron.', 'Four B–F single bonds and full F octets use all 32. || F almost never forms double bonds.', `B: 3 − 0 − 4 = −1. || ${FC_WHY}`]],
  ['the amide ion, [NH2]⁻', 'N', 2, 0, 2, -1, ['Count valence electrons: 5 + 2 × 1 + 1 = 8. || The 1− charge adds one electron.', 'Two N–H bonds use 4; the other 4 are two lone pairs on N. || H can make only one bond.', `N: 5 − 4 − 2 = −1. || ${FC_WHY}`]],
  ['the azide ion, [N3]⁻', 'N', 2, 2, 0, 1, ['Count valence electrons: 3 × 5 + 1 = 16. || The 1− charge adds one electron.', 'N=N=N gives every atom an octet, with two lone pairs on each end N. || This keeps the formal charges smallest: −1, +1, −1.', `Middle N: 5 − 0 − 4 = +1. || ${FC_WHY}`]],
  ['formaldehyde, {CH2O}', 'C', 3, 1, 0, 0, ['Count valence electrons: 4 + 2 × 1 + 6 = 12. || Add the valence electrons of every atom.', 'Single bonds leave C with 6 electrons. Turn one O lone pair into a C=O bond. || H can make only one bond, so the double bond goes to O.', `C: 4 − 0 − 4 = 0. || ${FC_WHY}`]],
  ['phosphorus trichloride, {PCl3}', 'P', 3, 0, 1, 0, ['Count valence electrons: 5 + 3 × 7 = 26. || Add the valence electrons of every atom.', 'Three P–Cl bonds and full Cl octets use 24; the last 2 are a lone pair on P. || P then has an octet, so no double bonds are needed.', `P: 5 − 2 − 3 = 0. || ${FC_WHY}`]],
  ['the nitronium ion, [NO2]⁺', 'N', 2, 2, 0, 1, ['Count valence electrons: 5 + 2 × 6 − 1 = 16. || The 1+ charge removes one electron.', 'O=N=O gives every atom an octet. || Each double bond adds 2 electrons to N.', `N: 5 − 0 − 4 = +1. || ${FC_WHY}`]],
  ['the methyl anion, [CH3]⁻', 'C', 3, 0, 1, -1, ['Count valence electrons: 4 + 3 × 1 + 1 = 8. || The 1− charge adds one electron.', 'Three C–H bonds use 6; the last 2 are a lone pair on C. || H can make only one bond.', `C: 4 − 2 − 3 = −1. || ${FC_WHY}`]],
  ['phosgene, {COCl2}', 'C', 3, 1, 0, 0, ['Count valence electrons: 4 + 6 + 2 × 7 = 24. || Add the valence electrons of every atom.', 'Single bonds leave C with 6. Turn an O lone pair into a C=O bond. || A double bond to O keeps every formal charge at 0.', `C: 4 − 0 − 4 = 0. || ${FC_WHY}`]],
  ['nitrosyl chloride, NOCl', 'N', 2, 1, 1, 0, ['Count valence electrons: 5 + 6 + 7 = 18. || Add the valence electrons of every atom.', 'Single bonds and full O and Cl octets use 16; 2 go on N. N then has 6, so make N=O. || A double bond to O keeps every formal charge at 0.', `N: 5 − 2 − 3 = 0. || ${FC_WHY}`]],
  ['the borohydride ion, [BH4]⁻', 'B', 4, 0, 0, -1, ['Count valence electrons: 3 + 4 × 1 + 1 = 8. || The 1− charge adds one electron.', 'Four B–H bonds use all 8. || H can make only one bond.', `B: 3 − 0 − 4 = −1. || ${FC_WHY}`]],
  ['hydrogen cyanide, HCN', 'C', 2, 3, 0, 0, ['Count valence electrons: 1 + 4 + 5 = 10. || Add the valence electrons of every atom.', 'H–C is a single bond. C needs 4 bonds in all, so C≡N. N keeps one lone pair. || H can make only one bond.', `C: 4 − 0 − 4 = 0. || ${FC_WHY}`]],
  ['nitrogen trifluoride, {NF3}', 'N', 3, 0, 1, 0, ['Count valence electrons: 5 + 3 × 7 = 26. || Add the valence electrons of every atom.', 'Three N–F bonds and full F octets use 24; the last 2 are a lone pair on N. || N then has an octet.', `N: 5 − 2 − 3 = 0. || ${FC_WHY}`]],
  ['water, {H2O}', 'O', 2, 0, 2, 0, ['Count valence electrons: 6 + 2 × 1 = 8. || Add the valence electrons of every atom.', 'Two O–H bonds use 4; the other 4 are two lone pairs on O. || H can make only one bond.', `O: 6 − 4 − 2 = 0. || ${FC_WHY}`]],
  ['the cyanate ion, [OCN]⁻', 'C', 2, 3, 0, 0, ['Count valence electrons: 6 + 4 + 5 + 1 = 16. || The 1− charge adds one electron.', 'Two structures give everyone an octet: O=C=N and O–C≡N. || Compare their formal charges to choose.', 'In O–C≡N the −1 sits on O; in O=C=N it sits on N. O is more electronegative, so O–C≡N is better. || The better structure puts a negative formal charge on the more electronegative atom.', `C has 4 bonds and no lone pairs: 4 − 0 − 4 = 0. || ${FC_WHY}`]],
  ['the nitrite ion, [NO2]⁻', 'N', 2, 1, 1, 0, ['Count valence electrons: 5 + 2 × 6 + 1 = 18. || The 1− charge adds one electron.', 'Two single bonds and full O octets use 16; the last 2 are a lone pair on N. N then has 6, so make one N=O. || One double bond completes the octet.', `N: 5 − 2 − 3 = 0. || ${FC_WHY}`]],
  ['the carbonate ion, [CO3]²⁻', 'C', 3, 1, 0, 0, ['Count valence electrons: 4 + 3 × 6 + 2 = 24. || The 2− charge adds two electrons.', 'Three single bonds and full O octets leave C with 6. Turn one O lone pair into a C=O bond. || The two single-bonded O atoms each carry −1, which adds up to the 2− charge.', `C: 4 − 0 − 4 = 0. || ${FC_WHY}`]],
  ['the formate ion, [HCO2]⁻', 'C', 3, 1, 0, 0, ['Count valence electrons: 1 + 4 + 2 × 6 + 1 = 18. || The 1− charge adds one electron.', 'H–C and two C–O single bonds with full O octets leave C with 6. Make one C=O. || H can make only one bond, so the double bond goes to O.', `C: 4 − 0 − 4 = 0. || ${FC_WHY}`]],
  ['hypochlorous acid, HOCl', 'O', 2, 0, 2, 0, ['Count valence electrons: 1 + 6 + 7 = 14. || Add the valence electrons of every atom.', 'H–O–Cl uses 4; Cl gets 3 lone pairs and O gets 2. || Every atom then has an octet (H has 2).', `O: 6 − 4 − 2 = 0. || ${FC_WHY}`]]];
const NUMW = ['', 'one', 'two', 'three', 'four'];
function gen10(R) {
  const charged = R.chance(0.55), [name, c, n, b, lp, fc, steps] = R.pick(LEWIS.filter(x => /[⁻⁺]/.test(x[0]) === charged));
  return mk(10, `Work out the best Lewis structure for ${name} (${c} is the central atom), and answer the questions about it.${charged ? ' Mind the charge.' : ''}`,
    [ch(`a) Bonds from ${c} to the ${NUMW[n]} outer atoms`, BONDS[n], b, { w: 2 }), whole(`b) Lone pairs on ${c}`, lp, { w: 2 }), ch(`c) Formal charge on ${c}`, FC, fc + 2, { inline: true, w: 2 })], steps,
    { form: [charged ? 'charged' : 'neutral'] });
}

/* ================= slot 17: balancing redox in base ================= */
const MNO4_RED = 'MnO4^-(aq) + 2H2O(l) + 3e^- -> MnO2(s) + 4OH^-(aq)';
const AL_OX = 'Al(s) + 4OH^-(aq) -> Al(OH)4^-(aq) + 3e^-';
const FEOH_OX = 'Fe(OH)2(s) + OH^-(aq) -> Fe(OH)3(s) + e^-';
const H2O2_OX = 'H2O2(aq) + 2OH^-(aq) -> O2(g) + 2H2O(l) + 2e^-';
const MN_CHANGE = 'Mn goes from +7 to +4: it gains 3 electrons.';
const BR2_RED = 'Br2(l) + 2e^- -> 2Br^-(aq)', CLO_RED = 'ClO^-(aq) + H2O(l) + 2e^- -> Cl^-(aq) + 2OH^-(aq)', I_OX = 'I^-(aq) + 6OH^-(aq) -> IO3^-(aq) + 3H2O(l) + 6e^-';
/* [unbalanced reaction, reduction, oxidation, overall, what changes, multiply reduction by, multiply oxidation by, divide at the end by]. */
const RED17 = [
  ['MnO4^-(aq) + SO3^2-(aq) -> MnO2(s) + SO4^2-(aq)', MNO4_RED, 'SO3^2-(aq) + 2OH^-(aq) -> SO4^2-(aq) + H2O(l) + 2e^-', '2MnO4^-(aq) + 3SO3^2-(aq) + H2O(l) -> 2MnO2(s) + 3SO4^2-(aq) + 2OH^-(aq)', `${MN_CHANGE} S goes from +4 to +6: it loses 2 electrons.`, 2, 3],
  ['Al(s) + NO3^-(aq) -> Al(OH)4^-(aq) + NH3(aq)', 'NO3^-(aq) + 6H2O(l) + 8e^- -> NH3(aq) + 9OH^-(aq)', AL_OX, '8Al(s) + 3NO3^-(aq) + 5OH^-(aq) + 18H2O(l) -> 8Al(OH)4^-(aq) + 3NH3(aq)', 'N goes from +5 to −3: it gains 8 electrons. Al goes from 0 to +3: it loses 3 electrons.', 3, 8],
  ['MnO4^-(aq) + C2O4^2-(aq) -> MnO2(s) + CO3^2-(aq)', MNO4_RED, 'C2O4^2-(aq) + 4OH^-(aq) -> 2CO3^2-(aq) + 2H2O(l) + 2e^-', '2MnO4^-(aq) + 3C2O4^2-(aq) + 4OH^-(aq) -> 2MnO2(s) + 6CO3^2-(aq) + 2H2O(l)', `${MN_CHANGE} Each C goes from +3 to +4, so one {C2O4^2-} loses 2 electrons.`, 2, 3],
  ['MnO4^-(aq) + CN^-(aq) -> MnO2(s) + CNO^-(aq)', MNO4_RED, 'CN^-(aq) + 2OH^-(aq) -> CNO^-(aq) + H2O(l) + 2e^-', '2MnO4^-(aq) + 3CN^-(aq) + H2O(l) -> 2MnO2(s) + 3CNO^-(aq) + 2OH^-(aq)', `${MN_CHANGE} C goes from +2 to +4: it loses 2 electrons.`, 2, 3],
  ['Fe(OH)2(s) + O2(g) -> Fe(OH)3(s)', 'O2(g) + 2H2O(l) + 4e^- -> 4OH^-(aq)', FEOH_OX, '4Fe(OH)2(s) + O2(g) + 2H2O(l) -> 4Fe(OH)3(s)', 'Each O goes from 0 to −2, so one {O2} gains 4 electrons. Fe goes from +2 to +3: it loses 1 electron.', 1, 4],
  ['Cl2(g) -> Cl^-(aq) + ClO3^-(aq)', 'Cl2(g) + 2e^- -> 2Cl^-(aq)', 'Cl2(g) + 12OH^-(aq) -> 2ClO3^-(aq) + 6H2O(l) + 10e^-', '3Cl2(g) + 6OH^-(aq) -> 5Cl^-(aq) + ClO3^-(aq) + 3H2O(l)', '{Cl2} is both reduced and oxidized. Cl goes from 0 to −1 (gains 1) and from 0 to +5 (loses 5). Per {Cl2}: 2 gained, or 10 lost.', 5, 1, 2],
  ['ClO^-(aq) + Fe(OH)2(s) -> Cl^-(aq) + Fe(OH)3(s)', 'ClO^-(aq) + H2O(l) + 2e^- -> Cl^-(aq) + 2OH^-(aq)', FEOH_OX, 'ClO^-(aq) + 2Fe(OH)2(s) + H2O(l) -> Cl^-(aq) + 2Fe(OH)3(s)', 'Cl goes from +1 to −1: it gains 2 electrons. Fe goes from +2 to +3: it loses 1 electron.', 1, 2],
  ['Al(s) + NO2^-(aq) -> Al(OH)4^-(aq) + NH3(aq)', 'NO2^-(aq) + 5H2O(l) + 6e^- -> NH3(aq) + 7OH^-(aq)', AL_OX, '2Al(s) + NO2^-(aq) + OH^-(aq) + 5H2O(l) -> 2Al(OH)4^-(aq) + NH3(aq)', 'N goes from +3 to −3: it gains 6 electrons. Al goes from 0 to +3: it loses 3 electrons.', 1, 2],
  ['MnO4^-(aq) + H2O2(aq) -> MnO2(s) + O2(g)', MNO4_RED, H2O2_OX, '2MnO4^-(aq) + 3H2O2(aq) -> 2MnO2(s) + 3O2(g) + 2OH^-(aq) + 2H2O(l)', `${MN_CHANGE} Each O in {H2O2} goes from −1 to 0, so one {H2O2} loses 2 electrons.`, 2, 3],
  ['Br2(l) -> Br^-(aq) + BrO3^-(aq)', 'Br2(l) + 2e^- -> 2Br^-(aq)', 'Br2(l) + 12OH^-(aq) -> 2BrO3^-(aq) + 6H2O(l) + 10e^-', '3Br2(l) + 6OH^-(aq) -> 5Br^-(aq) + BrO3^-(aq) + 3H2O(l)', '{Br2} is both reduced and oxidized. Br goes from 0 to −1 (gains 1) and from 0 to +5 (loses 5). Per {Br2}: 2 gained, or 10 lost.', 5, 1, 2],
  ['Cu(OH)2(s) + N2H4(aq) -> Cu(s) + N2(g)', 'Cu(OH)2(s) + 2e^- -> Cu(s) + 2OH^-(aq)', 'N2H4(aq) + 4OH^-(aq) -> N2(g) + 4H2O(l) + 4e^-', '2Cu(OH)2(s) + N2H4(aq) -> 2Cu(s) + N2(g) + 4H2O(l)', 'Cu goes from +2 to 0: it gains 2 electrons. Each N goes from −2 to 0, so one {N2H4} loses 4 electrons.', 2, 1],
  ['MnO4^-(aq) + S^2-(aq) -> MnO2(s) + S(s)', MNO4_RED, 'S^2-(aq) -> S(s) + 2e^-', '2MnO4^-(aq) + 3S^2-(aq) + 4H2O(l) -> 2MnO2(s) + 3S(s) + 8OH^-(aq)', `${MN_CHANGE} S goes from −2 to 0: it loses 2 electrons.`, 2, 3],
  ['MnO4^-(aq) + NO2^-(aq) -> MnO2(s) + NO3^-(aq)', MNO4_RED, 'NO2^-(aq) + 2OH^-(aq) -> NO3^-(aq) + H2O(l) + 2e^-', '2MnO4^-(aq) + 3NO2^-(aq) + H2O(l) -> 2MnO2(s) + 3NO3^-(aq) + 2OH^-(aq)', `${MN_CHANGE} N goes from +3 to +5: it loses 2 electrons.`, 2, 3],
  /* Halogen, hypochlorite and peroxide oxidants, often with OH⁻ shown in the unbalanced reaction. */
  ['Mn(OH)2(s) + Br2(l) + OH^-(aq) -> MnO2(s) + Br^-(aq)', BR2_RED, 'Mn(OH)2(s) + 2OH^-(aq) -> MnO2(s) + 2H2O(l) + 2e^-', 'Mn(OH)2(s) + Br2(l) + 2OH^-(aq) -> MnO2(s) + 2Br^-(aq) + 2H2O(l)', 'Br goes from 0 to −1, so one {Br2} gains 2 electrons. Mn goes from +2 to +4: it loses 2 electrons.', 1, 1],
  ['Mn(OH)2(s) + ClO^-(aq) -> MnO2(s) + Cl^-(aq)', CLO_RED, 'Mn(OH)2(s) + 2OH^-(aq) -> MnO2(s) + 2H2O(l) + 2e^-', 'ClO^-(aq) + Mn(OH)2(s) -> Cl^-(aq) + MnO2(s) + H2O(l)', 'Cl goes from +1 to −1: it gains 2 electrons. Mn goes from +2 to +4: it loses 2 electrons.', 1, 1],
  ['Ni(OH)2(s) + Cl2(g) + OH^-(aq) -> NiO(OH)(s) + Cl^-(aq)', 'Cl2(g) + 2e^- -> 2Cl^-(aq)', 'Ni(OH)2(s) + OH^-(aq) -> NiO(OH)(s) + H2O(l) + e^-', '2Ni(OH)2(s) + Cl2(g) + 2OH^-(aq) -> 2NiO(OH)(s) + 2Cl^-(aq) + 2H2O(l)', 'Cl goes from 0 to −1, so one {Cl2} gains 2 electrons. Ni goes from +2 to +3: it loses 1 electron.', 1, 2],
  ['Br2(l) + SO3^2-(aq) + OH^-(aq) -> Br^-(aq) + SO4^2-(aq)', BR2_RED, 'SO3^2-(aq) + 2OH^-(aq) -> SO4^2-(aq) + H2O(l) + 2e^-', 'Br2(l) + SO3^2-(aq) + 2OH^-(aq) -> 2Br^-(aq) + SO4^2-(aq) + H2O(l)', 'Br goes from 0 to −1, so one {Br2} gains 2 electrons. S goes from +4 to +6: it loses 2 electrons.', 1, 1],
  ['Fe(OH)2(s) + Br2(l) + OH^-(aq) -> Fe(OH)3(s) + Br^-(aq)', BR2_RED, FEOH_OX, '2Fe(OH)2(s) + Br2(l) + 2OH^-(aq) -> 2Fe(OH)3(s) + 2Br^-(aq)', 'Br goes from 0 to −1, so one {Br2} gains 2 electrons. Fe goes from +2 to +3: it loses 1 electron.', 1, 2],
  ['MnO4^-(aq) + I^-(aq) -> MnO2(s) + IO3^-(aq)', MNO4_RED, I_OX, '2MnO4^-(aq) + I^-(aq) + H2O(l) -> 2MnO2(s) + IO3^-(aq) + 2OH^-(aq)', `${MN_CHANGE} I goes from −1 to +5: it loses 6 electrons.`, 2, 1],
  ['ClO^-(aq) + I^-(aq) -> Cl^-(aq) + IO3^-(aq)', CLO_RED, I_OX, '3ClO^-(aq) + I^-(aq) -> 3Cl^-(aq) + IO3^-(aq)', 'Cl goes from +1 to −1: it gains 2 electrons. I goes from −1 to +5: it loses 6 electrons.', 3, 1],
  ['Co(OH)2(s) + H2O2(aq) -> Co(OH)3(s)', 'H2O2(aq) + 2e^- -> 2OH^-(aq)', 'Co(OH)2(s) + OH^-(aq) -> Co(OH)3(s) + e^-', '2Co(OH)2(s) + H2O2(aq) -> 2Co(OH)3(s)', 'Each O in {H2O2} goes from −1 to −2, so one {H2O2} gains 2 electrons. Co goes from +2 to +3: it loses 1 electron.', 1, 2]];
const eCount = eq => parseEquation(eq).filter(t => t.readings[0].f === 'e^-').reduce((a, t) => a + t.c, 0);
function gen17(R) {
  const [rx, red, ox, all, change, mr, mo, div] = R.pick(RED17), e = eCount(red) * mr;
  const times = (m, w) => m === 1 ? `keep (${w}) as it is` : `multiply (${w}) by ${m}`;
  const both = times(mr, 'a') + ' and ' + times(mo, 'b');
  const steps = [`Find what changes. ${change} || Electrons lost must equal electrons gained.`,
    `a) ${eqBr(red)}. || A reduction gains electrons, so they go on the left. In base, balance O and H with {H2O} and {OH^-}. Charge check: ${qText(sideCharge(red, 0))} on each side.`,
    `b) ${eqBr(ox)}. || An oxidation loses electrons, so they go on the right. Charge check: ${qText(sideCharge(ox, 0))} on each side.`,
    `c) ${both[0].toUpperCase() + both.slice(1)}, so both have ${e} electrons. Add them. || Electrons gained must equal electrons lost.`,
    `Cancel the electrons, and any {H2O} and {OH^-} that appear on both sides.${div ? ` Then divide every coefficient by ${div}.` : ''} || The final coefficients must be the smallest whole numbers.`,
    `Result: ${eqBr(all)}. || Charge check: ${qText(sideCharge(all, 0))} on each side.`];
  const first = red.split(' ')[0], oxidant = /^MnO4/.test(first) ? 'permanganate' : /^(Cl2|Br2)/.test(first) ? 'halogen' : /^ClO\^/.test(first) ? 'hypochlorite' : /^H2O2/.test(first) ? 'peroxide' : 'other';
  const disp = rx.split(' -> ')[0].split(' + ').length === 1 && red.split(' ')[0] === ox.split(' ')[0];
  return mk(17, `This reaction takes place in basic solution. Balance it, adding {H2O} and {OH^-} where needed:<div class="eq">${eqBr(rx)}</div>`,
    [eqn('a) Balanced reduction half-reaction', red, { w: 4 }), eqn('b) Balanced oxidation half-reaction', ox, { w: 4 }), eqn('c) Overall balanced reaction', all, { w: 4 })], steps,
    { form: [disp ? 'disproportion' : 'oxidant:' + oxidant, ...(/OH\^-\(aq\) ->/.test(rx) || / \+ OH\^-\(aq\) /.test(rx.split(' -> ')[0] + ' ') ? ['showOH'] : [])] });
}

/* ================= slot 20: organic names and reaction types ================= */
/* [formula, names (right one first), working]. */
const ORG_NAMES = [
  ['{CH3CH2CH(CH3)CH2CH3}', ['3-Methylpentane', '2-Ethylbutane', '3-Methylhexane', '1-Ethyl-1-methylpropane'], 'The longest chain has 5 carbons (pentane), with a methyl on C3: 3-methylpentane. || From either end the branch is on C3.'],
  ['{CH3CH(CH2CH3)CH2CH3}', ['3-Methylpentane', '2-Ethylbutane', '2-Ethylpentane', '3-Ethylbutane'], 'The longest chain runs through the ethyl group: 5 carbons, with a methyl on C3. Name: 3-methylpentane. || The longest chain can bend through a branch.'],
  ['{CH3CH(CH3)CH(CH3)CH3}', ['2,3-Dimethylbutane', '2,3-Dimethylpentane', '1,2,3-Trimethylpropane', '2-Methylpentane'], 'The longest chain has 4 carbons (butane), with methyls on C2 and C3. Name: 2,3-dimethylbutane. || Two of the same branch get di.'],
  ['{CH3CH2CH2CH(CH3)CH3}', ['2-Methylpentane', '4-Methylpentane', '2-Methylhexane', '1,1-Dimethylbutane'], 'The longest chain has 5 carbons. Number from the end nearer the branch: methyl on C2. Name: 2-methylpentane. || Give the branch the lowest number.'],
  ['{CH3CH2C(CH3)2CH2CH3}', ['3,3-Dimethylpentane', '3-Dimethylpentane', '2-Ethyl-2-methylbutane', '3,3-Dimethylhexane'], 'The longest chain has 5 carbons, with two methyls on C3. Name: 3,3-dimethylpentane. || Each branch gets its own number, even on the same carbon.'],
  ['{CH3CH(CH3)CH2CH(CH3)CH3}', ['2,4-Dimethylpentane', '2,4-Dimethylhexane', '1,3-Dimethylpentane', '2-Methyl-4-methylpentane'], 'The longest chain has 5 carbons, with methyls on C2 and C4. Name: 2,4-dimethylpentane. || Two of the same branch get di.'],
  ['{CH3CH2CH(CH2CH3)CH2CH2CH3}', ['3-Ethylhexane', '4-Ethylhexane', '3-Propylpentane', '3-Ethylheptane'], 'The longest chain has 6 carbons. Number from the end nearer the branch: ethyl on C3. Name: 3-ethylhexane. || Give the branch the lowest number.'],
  ['{CH3CH(CH3)CH2CH2CH2CH3}', ['2-Methylhexane', '5-Methylhexane', '2-Methylheptane', '1-Methylhexane'], 'The longest chain has 6 carbons, with a methyl on C2. Name: 2-methylhexane. || Number from the end nearer the branch.'],
  ['{CH3CH2CH(CH3)CH(CH3)CH2CH3}', ['3,4-Dimethylhexane', '3,4-Dimethylheptane', '2,3-Diethylbutane', '3-Methyl-4-methylhexane'], 'The longest chain has 6 carbons, with methyls on C3 and C4. Name: 3,4-dimethylhexane. || Two of the same branch get di.'],
  ['{CH3C(CH3)2CH(CH3)CH3}', ['2,2,3-Trimethylbutane', '2,3,3-Trimethylbutane', '2,2,3-Trimethylpentane', '2,2-Dimethyl-3-methylbutane'], 'The longest chain has 4 carbons, with methyls on C2, C2 and C3. Name: 2,2,3-trimethylbutane. || Number from the end that gives the lowest numbers.'],
  ['{CH3CH2CH(CH3)CH2CH(CH3)CH3}', ['2,4-Dimethylhexane', '3,5-Dimethylhexane', '2,4-Dimethylheptane', '2-Methyl-4-methylhexane'], 'The longest chain has 6 carbons. From the right end, methyls are on C2 and C4. Name: 2,4-dimethylhexane. || Number from the end that gives the lowest numbers.'],
  ['{CH3CH2CH2CH(OH)CH3}', ['2-Pentanol', '4-Pentanol', '2-Hexanol', '1-Methyl-1-butanol'], 'The chain has 5 carbons. Number from the end nearer the -OH: -OH on C2. Name: 2-pentanol. || The -OH gets the lowest number.'],
  ['{CH3CH2CH(OH)CH2CH3}', ['3-Pentanol', '3-Hexanol', '2-Pentanol', '1-Ethyl-1-propanol'], 'The chain has 5 carbons with the -OH in the middle, on C3. Name: 3-pentanol. || The chain must include the carbon with the -OH.'],
  ['{CH3CH(CH3)CH2OH}', ['2-Methyl-1-propanol', '2-Methyl-3-propanol', '2-Methyl-1-butanol', '1-Butanol'], 'The chain through the -OH carbon has 3 carbons: -OH on C1, methyl on C2. Name: 2-methyl-1-propanol. || Number from the -OH end.'],
  ['{CH3C(CH3)(OH)CH3}', ['2-Methyl-2-propanol', '2,2-Dimethylethanol', '2-Butanol', '1,1-Dimethylethanol'], 'The chain has 3 carbons, with the -OH and a methyl both on C2. Name: 2-methyl-2-propanol. || The chain must include the carbon with the -OH.'],
  ['{CH3CH(OH)CH(CH3)CH2CH3}', ['3-Methyl-2-pentanol', '3-Methyl-4-pentanol', '3-Methyl-2-hexanol', '2-Ethyl-3-butanol'], 'The chain has 5 carbons. Number from the -OH end: -OH on C2, methyl on C3. Name: 3-methyl-2-pentanol. || The -OH gets the lowest number.'],
  ['{CH3CH2CH2CH2OH}', ['1-Butanol', '4-Butanol', '1-Propanol', '2-Butanol'], 'The chain has 4 carbons, with the -OH on C1. Name: 1-butanol. || Number from the -OH end.'],
  ['{HOCH2CH2CH(CH3)CH3}', ['3-Methyl-1-butanol', '2-Methyl-4-butanol', '3-Methyl-1-pentanol', '2-Methyl-1-butanol'], 'The chain has 4 carbons. From the -OH end: -OH on C1, methyl on C3. Name: 3-methyl-1-butanol. || The -OH gets the lowest number, even if the branch then gets a higher one.'],
  ['{CH3CH(CH3)CH(OH)CH2CH2CH3}', ['2-Methyl-3-hexanol', '5-Methyl-4-hexanol', '2-Methyl-3-heptanol', '2-Methyl-3-pentanol'], 'The chain has 6 carbons. Number from the left: -OH on C3 (not C4), methyl on C2. Name: 2-methyl-3-hexanol. || The -OH gets the lowest number.'],
  ['{CH3CH2C(CH3)(OH)CH2CH3}', ['3-Methyl-3-pentanol', '3-Ethyl-3-butanol', '3-Methyl-3-hexanol', '2-Ethyl-2-butanol'], 'The chain has 5 carbons, with the -OH and a methyl both on C3. Name: 3-methyl-3-pentanol. || From either end, C3 is the middle.']];
/* [reaction, mechanism, change (RXTYPES index), RDS kind (MECH index), why change, why RDS]. */
const ORG_RX = [
  ['Ethane reacts with bromine in light, {C2H6} + {Br2} → {C2H5Br} + HBr', 'Step 1:  light splits {Br2} into two Br• atoms<br>Step 2 (RDS):  Br• pulls an H atom off {C2H6}, giving {C2H5}• and HBr<br>Step 3:  {C2H5}• takes a Br atom from {Br2}', 2, 2, 'A Br takes the place of an H on carbon: substitution.', 'In the slow step, an atom with an unpaired electron (Br•) attacks: radical.'],
  ['Cyclohexene adds bromine, {C6H10} + {Br2} → {C6H10Br2}', 'Step 1 (RDS):  the C=C π electrons attack {Br2}, pushing out {Br^-} and leaving a positive ring<br>Step 2:  {Br^-} bonds to the positive carbon', 0, 0, 'Two Br atoms add across the C=C: addition.', 'In the slow step, the electron-rich C=C attacks {Br2}, which acts as an electron-poor partner: electrophilic.'],
  ['Benzene reacts with bromine and {FeBr3}, {C6H6} + {Br2} → {C6H5Br} + HBr', 'Step 1:  {FeBr3} pulls on {Br2}, making one Br strongly electron-poor<br>Step 2 (RDS):  the ring\'s π electrons attack that Br<br>Step 3:  the ring loses {H^+} and becomes aromatic again', 2, 0, 'A Br takes the place of an H on the ring: substitution.', 'In the slow step, the electron-rich ring attacks an electron-poor Br: electrophilic.'],
  ['Ethanal reacts with HCN, {CH3CHO} + HCN → {CH3CH(OH)CN}', 'Step 1 (RDS):  the lone pair on {CN^-} attacks the carbon of C=O, which is electron-poor<br>Step 2:  the {O^-} takes {H^+} from HCN', 0, 1, 'H and CN add across the C=O: addition.', 'In the slow step, a lone pair attacks an electron-poor carbon: nucleophilic.'],
  ['Bromoethane reacts with a strong base, {CH3CH2Br} + {OH^-} → {CH2=CH2} + {H2O} + {Br^-}', 'One step:  {OH^-} pulls off an H while the C=C forms and {Br^-} leaves, all at the same time', 1, 3, 'H and Br leave and a C=C forms: elimination.', 'All the bonds change in one step: concerted.'],
  ['Butadiene and ethene form a ring, {CH2=CHCH=CH2} + {CH2=CH2} → {C6H10}', 'One step:  three pairs of electrons move around a ring of six atoms at the same time, making two new C–C bonds', 0, 3, 'Two molecules join and double bonds become single bonds: addition.', 'All the bonds change in one step: concerted.'],
  ['An allyl vinyl ether is heated, {CH2=CHCH2OCH=CH2} → {CH2=CHCH2CH2CHO}', 'One step:  bonds shift around a ring of six atoms at the same time; no atoms are added or lost', 3, 3, 'Same atoms, new connections: rearrangement.', 'All the bonds change in one step: concerted.'],
  ['Ethene adds water with an acid catalyst, {CH2=CH2} + {H2O} → {CH3CH2OH}', 'Step 1 (RDS):  the C=C π electrons attack {H3O^+}, giving {CH3CH2^+}<br>Step 2:  a lone pair on {H2O} bonds to {CH3CH2^+}<br>Step 3:  the product loses {H^+}', 0, 0, 'H and OH add across the C=C: addition.', 'In the slow step, the electron-rich C=C attacks an electron-poor {H^+}: electrophilic.'],
  ['Acetyl chloride reacts with water, {CH3COCl} + {H2O} → {CH3COOH} + HCl', 'Step 1 (RDS):  a lone pair on {H2O} attacks the carbon of C=O, which is electron-poor<br>Step 2:  {Cl^-} leaves and the product loses {H^+}', 2, 1, 'An OH takes the place of the Cl: substitution.', 'In the slow step, a lone pair attacks an electron-poor carbon: nucleophilic.'],
  ['2-Methylpropene adds HCl, {(CH3)2C=CH2} + HCl → {(CH3)3CCl}', 'Step 1 (RDS):  the C=C π electrons attack the {H^+} of HCl, giving the cation {(CH3)3C^+}<br>Step 2:  {Cl^-} bonds to the positive carbon', 0, 0, 'H and Cl add across the C=C: addition.', 'In the slow step, the electron-rich C=C attacks an electron-poor {H^+}: electrophilic.'],
  ['Cyclohexene adds HBr with a peroxide present, {C6H10} + HBr → {C6H11Br}', 'Step 1:  the peroxide makes a Br• atom from HBr<br>Step 2 (RDS):  Br• adds to one carbon of the C=C, leaving an unpaired electron on the other<br>Step 3:  that radical takes an H atom from HBr, giving the product and a new Br•', 0, 2, 'H and Br add across the C=C: addition.', 'In the slow step, an atom with an unpaired electron (Br•) attacks the C=C: radical.']];
function gen20(R) {
  const [f, names, nameStep] = R.pick(ORG_NAMES), [rx, mech, t, m, whyT, whyM] = R.chance(0.3) ? R.pick(ORG_RX.filter(x => x[2] === 0 && x[3] === 2)) : R.pick(ORG_RX);
  return mk(20, `a) Name the compound ${f}.<br>b) ${rx}, by this mechanism:<div class="eq">${mech}</div>Classify the reaction.`,
    [choose(R, 'a) Name', names, { w: 4 }), ch('b) What kind of change happens to the organic molecule?', RXTYPES, t, { inline: true, w: 3 }), ch('What kind of step is the rate-determining step?', MECH, m, { inline: true, w: 3 })],
    ['a) ' + nameStep, `b) ${whyT} || Addition: pieces add across a double bond. Elimination: atoms leave and a double bond forms. Substitution: one group replaces another. Rearrangement: same atoms, new connections.`,
      `${whyM} || Electrophilic: electrons attack an electron-poor species. Nucleophilic: a lone pair attacks an electron-poor atom. Radical: an unpaired electron reacts. Concerted: everything happens in one step.`],
    { form: [/ol$/.test(names[0]) ? 'name:alcohol' : 'name:alkane', 'mech:' + MECH[m], ...(t === 0 && m === 2 ? ['rdsAddRadical'] : [])] });
}

/* ================= the table app.js reads ================= */
const GEN = { 1: gen1, 2: gen2, 3: gen3, 4: gen4, 5: gen5, 6: gen6, 7: gen7, 8: gen8, 9: gen9, 10: gen10, 11: gen11, 12: gen12, 13: gen13, 14: gen14,
  15: gen15, 16: gen16, 17: gen17, 18: gen18, 19: gen19, 20: gen20 };
