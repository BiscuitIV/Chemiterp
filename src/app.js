/* ---------- text helpers ---------- */
function chem(s) {
  let out = '', i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === '^') {
      let j = i + 1, t = '';
      while (j < s.length && /[0-9+\-]/.test(s[j])) { t += s[j]; j++; }
      out += '<sup>' + t.replace('-', '−') + '</sup>'; i = j; continue;
    }
    if (/[0-9]/.test(c) && i > 0 && /[A-Za-z)\]]/.test(s[i - 1])) {
      let j = i, t = '';
      while (j < s.length && /[0-9]/.test(s[j])) { t += s[j]; j++; }
      out += '<sub>' + t + '</sub>'; i = j; continue;
    }
    out += c; i++;
  }
  return out;
}
const SUBS = '₀₁₂₃₄₅₆₇₈₉', SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
function chemPlain(s) {
  let out = '', i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === '^') {
      let j = i + 1;
      while (j < s.length && /[0-9+\-]/.test(s[j])) {
        const d = s[j];
        out += d === '+' ? '⁺' : d === '-' ? '⁻' : SUPS[+d]; j++;
      }
      i = j; continue;
    }
    if (/[0-9]/.test(c) && i > 0 && /[A-Za-z)\]]/.test(s[i - 1])) {
      while (i < s.length && /[0-9]/.test(s[i])) out += SUBS[+s[i++]];
      continue;
    }
    out += c; i++;
  }
  return out;
}
/* Outside braces, ^ raises a number, a word or a parenthesized exponent: 10^(−pKb) → 10 with −pKb raised. */
const rich = s => String(s).replace(/\{([^}]+)\}/g, (m, x) => '<span class="f">' + chem(x) + '</span>').replace(/\^\(([^)]+)\)|\^(\d+|[A-Za-z]+)/g, (m, a, b) => '<sup>' + (a || b) + '</sup>');
/* Bolds every number outside a formula, so the figures in an explanation are easy to find. Takes rich() output. */
const NUMBER = /[+−]?\d+(?:\.\d+)?(?:\/\d+)?(?:\s×\s10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)?|[½¼⅛]/g;
const boldNums = html => html.split(/(<span class="f">.*?<\/span>|<\/?[a-z][^>]*>)/).map((t, i) => i % 2 ? t : t.replace(NUMBER, '<strong>$&</strong>')).join('');
/* A worked step is "what to do || why it works". The reason is optional and is set below the action in a quieter color. */
const stepHTML = s => { const [act, why] = String(s).split(' || '); return `<span class="step__do">${boldNums(rich(act))}</span>${why ? `<span class="step__why">${boldNums(rich(why))}</span>` : ''}`; };
const plain = s => String(s).replace(/\{([^}]+)\}/g, (m, x) => chemPlain(x)).replace(/<[^>]+>/g, '');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pad2 = n => String(n).padStart(2, '0');
const fmtTime = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return Math.floor(s / 60) + ':' + pad2(s % 60); };

function coefText(c) {
  const map = { 0.125: '⅛', 0.25: '¼', 0.375: '3/8', 0.5: '½', 1.5: '3/2', 2.5: '5/2', 3.5: '7/2' };
  if (Math.abs(c - 1) < 1e-9) return '';
  for (const k in map) if (Math.abs(c - +k) < 1e-9) return map[k] + ' ';
  return String(c);
}

/* ---------- number parsing ---------- */
function parseNum(str) {
  if (str == null) return NaN;
  let s = String(str).trim().replace(/[−–—]/g, '-').replace(/\s+/g, '').replace(/,/g, '');
  if (!s) return NaN;
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]/g, ch => ch === '⁻' ? '-' : String(SUPS.indexOf(ch)));
  s = s.replace(/[·⋅]/g, '*').replace('**', '^').replace(/\^\(([-+]?\d+)\)$/, '^$1');
  s = s.replace(/(×|x|X|\*)10\^?/, 'e').replace(/^10\^/, '1e').replace(/E/, 'e');
  if (/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/.test(s)) return parseFloat(s);
  const fr = s.match(/^([-+]?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
  if (fr) return +fr[1] / +fr[2];
  return NaN;
}
/* Sig figs and decimal places of a typed answer, read from its mantissa ("1.18x10^-3" → 3 sf).
   Trailing zeros without a decimal point are treated as not significant ("500" → 1 sf). */
function figs(str) {
  const m = String(str).trim().replace(/[−–—]/g, '-').replace(/[\s,]/g, '').replace(/^[-+]/, '').match(/^\d*\.?\d*/)[0];
  const hasDot = m.includes('.');
  let digits = m.replace('.', '').replace(/^0+/, '');
  if (!hasDot) digits = digits.replace(/0+$/, '');
  return { sf: Math.max(1, digits.length), dp: hasDot ? m.split('.')[1].length : 0 };
}
const listOr = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' or ' + a[a.length - 1] : String(a[0]);
function precisionNote(p, str) {
  const f = figs(str);
  if (p.sf != null) {
    const want = [].concat(p.sf);
    if (!want.includes(f.sf)) return `Check your sig figs: you gave ${f.sf}, the data supports ${listOr(want)}.`;
  }
  if (p.dp != null) {
    const want = [].concat(p.dp);
    if (!want.includes(f.dp)) return p.atol != null
      ? `Check your decimal places: a pH keeps as many decimal places as the data has sig figs, here ${listOr(want)}. You gave ${f.dp}.`
      : `Check your decimal places: a sum keeps the fewest decimal places in the data, here ${listOr(want)}. You gave ${f.dp}.`;
  }
  return '';
}
function parseCoef(str) {
  const s = String(str || '').trim();
  if (!s) return 1;
  const map = { '½': 0.5, '¼': 0.25, '⅛': 0.125 };
  if (map[s] != null) return map[s];
  return parseNum(s);
}

/* ---------- icons (pencil strokes) ---------- */
const ICON = {
  ok: (w = 2.2) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path class="pencil pencil--ok" stroke-width="${w}" d="M3.5 12.8c2.1 1.4 3.9 3.5 5.4 6.4C11.6 12.5 15.6 7.2 21 3.5"/></svg>`,
  bad: (w = 2.2) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path class="pencil pencil--bad" stroke-width="${w}" d="M5 4.6c4.6 4.8 9.3 9.9 14.4 15.2M19.2 4.4C14.3 9 9.6 14.2 4.6 20"/></svg>`,
  part: (w = 2.2) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path class="pencil" style="stroke:var(--pen)" stroke-width="${w}" d="M3 13.5c2.6-3.6 4.6-3.8 6.8-.4 2.2 3.4 4.4 3.3 6.6 0 1.6-2.4 3.2-2.8 4.6-1.6"/></svg>`,
  info: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 10.5v6M12 7.2v.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  chev: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};

/* ---------- figures ---------- */
function plotSVG(f) {
  const W = 520, H = 300, L = 78, Rm = 18, T = 18, B = 50;
  const sx = x => L + (x - f.x.min) / (f.x.max - f.x.min) * (W - L - Rm);
  const sy = y => T + (f.y.max - y) / (f.y.max - f.y.min) * (H - T - B);
  const fmt = v => f.y.fmt === 'sci' ? (v === 0 ? '0.00E+00' : v.toExponential(2).toUpperCase().replace(/E([+-])(\d)$/, 'E$10$2'))
    : f.y.fmt === 'f1' ? v.toFixed(1) : f.y.fmt === 'f3' ? v.toFixed(3) : String(Math.round(v));
  let g = '';
  f.y.ticks.forEach(t => { g += `<line x1="${L}" x2="${W - Rm}" y1="${sy(t)}" y2="${sy(t)}" stroke="var(--rule)" stroke-width="0.8"/><text x="${L - 8}" y="${sy(t) + 4}" font-size="11" text-anchor="end">${fmt(t).replace('-', '−')}</text>`; });
  f.x.ticks.forEach(t => { g += `<line x1="${sx(t)}" x2="${sx(t)}" y1="${T}" y2="${H - B}" stroke="var(--rule)" stroke-width="0.5" stroke-dasharray="2 4"/><text x="${sx(t)}" y="${H - B + 18}" font-size="11" text-anchor="middle">${t}</text>`; });
  const yRange = f.y.max - f.y.min;
  const pts = f.xs.map((x, i) => [x, f.m * x + f.b + yRange * 0.006 * Math.sin(i * 2.17 + 0.6)]);
  const x0 = f.xs[0], x1 = f.xs[f.xs.length - 1] + (f.x.max - f.x.min) * 0.04;
  const line = `<line x1="${sx(x0)}" y1="${sy(f.m * x0 + f.b)}" x2="${sx(x1)}" y2="${sy(f.m * x1 + f.b)}" stroke="var(--pen)" stroke-width="1.6" stroke-dasharray="2 4" stroke-linecap="round"/>`;
  const dots = pts.map(([x, y]) => `<circle cx="${sx(x)}" cy="${sy(y)}" r="4" fill="var(--ink)"/>`).join('');
  const eqX = f.m > 0 ? L + 14 : W - Rm - 10, eqA = f.m > 0 ? 'start' : 'end';
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Plot of ${esc(plain('{' + f.y.label + '}'))} against ${esc(f.x.label)}">
    <rect x="${L}" y="${T}" width="${W - L - Rm}" height="${H - T - B}" fill="var(--paper-2)" stroke="var(--ink)" stroke-width="1"/>
    ${g}${line}${dots}
    <text x="${eqX}" y="${T + 22}" font-size="12.5" text-anchor="${eqA}" fill="var(--pen)" style="fill:var(--pen)">${esc(f.eq)}</text>
    <text x="${(L + W - Rm) / 2}" y="${H - 10}" font-size="12" text-anchor="middle">${esc(f.x.label)}</text>
    <text transform="translate(16 ${(T + H - B) / 2}) rotate(-90)" font-size="12" text-anchor="middle">${esc(chemPlain(f.y.label))}</text>
  </svg>`;
}
function energySVG(lv) {
  const W = 420, H = 270, top = 48, bot = 222;
  const vals = Object.values(lv), mx = Math.max(...vals), mn = Math.min(...vals);
  const y = e => top + (mx - e) / (mx - mn) * (bot - top);
  const X = { R: 78, TS1: 150, I: 222, TS2: 296, P: 368 };
  const seq = ['R', 'TS1', 'I', 'TS2', 'P'];
  let d = `M44 ${y(lv.R)} L${X.R} ${y(lv.R)}`;
  for (let i = 1; i < seq.length; i++) {
    const a = seq[i - 1], b = seq[i], dx = (X[b] - X[a]) * 0.5;
    d += ` C${X[a] + dx} ${y(lv[a])} ${X[b] - dx} ${y(lv[b])} ${X[b]} ${y(lv[b])}`;
  }
  d += ` L${X.P + 30} ${y(lv.P)}`;
  const lab = (t, x, yy) => `<text x="${x}" y="${yy}" font-size="15" text-anchor="middle" style="font-family:var(--font-display);font-weight:600">${t}</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Energy diagram with two transition states">
    <path d="M24 ${bot + 30} V22" stroke="var(--ink)" stroke-width="1.4" fill="none"/>
    <path d="M19 30 L24 20 L29 30" stroke="var(--ink)" stroke-width="1.4" fill="none" stroke-linejoin="round"/>
    <text x="36" y="28" font-size="15" style="font-family:var(--font-body);font-style:italic">E</text>
    <path d="${d}" stroke="var(--ink)" stroke-width="2.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${d}" stroke="var(--ink)" stroke-width="1" fill="none" opacity="0.35" transform="translate(0.8 0.9)"/>
    ${lab('2A+B', X.R - 6, y(lv.R) + 26)}
    ${lab('TS₁', X.TS1, y(lv.TS1) - 12)}
    ${lab('B+C', X.I, y(lv.I) + 26)}
    ${lab('TS₂', X.TS2, y(lv.TS2) - 12)}
    ${lab('2D', X.P + 8, y(lv.P) + 26)}
  </svg>`;
}

/* ---------- storage (per-viewer convenience only) ---------- */
const STORE_KEY = 'exam3trainer.v1';
/* Bump when exam ids are reassigned, so saved best scores don't attach to different papers. */
const BANK = 2;
/* stats: per slot, n questions graded and r fully right. cards: ids of flashcards marked known.
   tries: per exam id, finished attempts newest first { at: finish time or null if unknown, t: time taken in ms or null,
   pts, drafts, graded }, so any of them can be reviewed later. `last` is the older one-attempt form, migrated on load. */
const MAX_TRIES = 10;
const emptyStore = blind => ({ bank: BANK, best: {}, weak: {}, blind, stats: {}, cards: {}, tries: {} });
function loadStore() {
  try {
    const s = JSON.parse(localStorage.getItem(STORE_KEY) || '{}'), same = s.bank === BANK;
    const tries = same ? s.tries || {} : {};
    if (same && s.last) Object.entries(s.last).forEach(([id, a]) => {
      if (!tries[id]) tries[id] = [{ at: null, pts: Object.values(a.graded).reduce((n, g) => n + (g ? g.pts : 0), 0), ...a }];
    });
    return { ...emptyStore(!!s.blind), best: same ? s.best || {} : {}, weak: s.weak || {}, stats: s.stats || {}, cards: s.cards || {}, tries };
  } catch (e) { return emptyStore(false); }
}
/* Adds a finished attempt to an exam's history, newest first, keeping the last MAX_TRIES. */
function addTry(id, a) { S.store.tries[id] = [a, ...(S.store.tries[id] || [])].slice(0, MAX_TRIES); }
function saveStore() { try { localStorage.setItem(STORE_KEY, JSON.stringify(S.store)); } catch (e) { /* storage unavailable */ } }

/* ---------- state ----------
   blind: exam answers stay hidden until the whole paper is submitted (real-exam conditions).
   done: the run is finished; the sheet then shows graded questions for review.
   t0/t1: exam start and finish times for the clock. pause: clock reading while an unfinished exam
   is left open on the home page (0 while the clock runs).
   deck: flashcard ids still to get right, current card first. deckAll: the ids the run started with.
   deckMissed: ids missed at least once in this run. flip: the answer is showing. */
const S = {
  view: 'home', mode: 'exam', examId: null, idx: 0, queue: [], label: '',
  drafts: {}, graded: {}, menu: null, formula: false, confirmReset: false, confirmSubmit: false, confirmReview: null, confirmReviewIdx: 0,
  blind: false, done: false, t0: 0, t1: 0, pause: 0,
  deck: [], deckAll: [], deckMissed: [], deckLabel: '', flip: false,
  briefSlots: [], briefLabel: '',
  store: loadStore()
};
/* The run in progress, saved so it survives a refresh or a closed tab (and live updates). */
const SESSION_KEY = 'exam3trainer.session.v1';
const KEEP = ['view', 'mode', 'examId', 'idx', 'queue', 'label', 'drafts', 'graded', 'formula', 'blind', 'done', 't0', 't1', 'pause', 'deck', 'deckAll', 'deckMissed', 'deckLabel', 'flip', 'briefSlots', 'briefLabel'];
const snapshot = () => ({ bank: BANK, at: Date.now(), ...Object.fromEntries(KEEP.map(k => [k, S[k]])) });
function saveSession() { try { localStorage.setItem(SESSION_KEY, JSON.stringify(snapshot())); } catch (e) { /* storage unavailable */ } }
/* Flashcards are hidden for now: no entry points on the home page. Set to true to bring them back. */
const SHOW_CARDS = false;
const CARD = Object.fromEntries(CARDS.map(c => [c.id, c]));
const knownCards = ids => ids.filter(id => S.store.cards[id]).length;
/* A ref points into an exam or a topic-practice set; both share the same shape. */
const examById = id => EXAMS.find(e => e.id === id) || DRILLS.find(e => e.id === id);
const getQ = r => examById(r.e).questions.find(q => q.slot === r.s);
const keyOf = r => r.e + ':' + r.s + (r.n != null ? ':' + r.n : '');
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function newDraft(q) {
  return q.parts.map(p => {
    if (p.type === 'num') return { sign: null, val: '' };
    if (p.type === 'choice') return null;
    if (p.type === 'order') return [null, null, null];
    if (p.type === 'formation') return '';
    if (p.type === 'exponents') return p.species.map(() => '');
    if (p.type === 'pair') return { a: null, b: null };
    return null;
  });
}
const cur = () => S.queue[S.idx];
/* Formation answers are typed as one reactant side ("2H2(g) + 1/8 S8(s) + 5/2 O2(g)"), so the page never
   hints at which elements the product contains. Spaces are ignored and ₂-style subscripts are accepted.
   Anything after an arrow is ignored, so typing the whole equation also works. */
const splitTerms = s => String(s).split(/→|->|=/)[0].split('+').map(t => t.replace(/\s+/g, '')).filter(Boolean)
  .map(t => { const m = t.match(/^(\d+(?:\.\d+)?(?:\/\d+(?:\.\d+)?)?|[½¼⅛])?(.*)$/); return { c: m[1] || '', f: normFormula(m[2]) }; });
const normFormula = s => String(s).replace(/\s+/g, '').replace(/[₀-₉]/g, c => SUBS.indexOf(c))
  .replace(/[⁰-⁹¹²³]/g, c => SUPS.indexOf(c)).replace(/⁺/g, '+').replace(/⁻/g, '-')
  .replace(/\((s|l|g|aq)\)$/i, (m, x) => '(' + x.toLowerCase() + ')');
function draftFor(r) { const k = keyOf(r); if (!S.drafts[k]) S.drafts[k] = newDraft(getQ(r)); return S.drafts[k]; }
/* True once any part of the question has an entry, so the progress ticks can show what is left. */
function answered(r) {
  const d = S.drafts[keyOf(r)];
  return !!d && getQ(r).parts.some((p, i) => {
    const x = d[i];
    if (p.type === 'num') return String(x.val).trim() !== '';
    if (p.type === 'choice') return x != null;
    if (p.type === 'order') return x.some(v => v != null);
    if (p.type === 'formation') return String(x).trim() !== '';
    if (p.type === 'exponents') return x.some(v => v !== '');
    if (p.type === 'pair') return x.a != null || x.b != null;
    return false;
  });
}

/* ---------- grading ---------- */
function near(v, target, p) {
  if (p.atol != null) return Math.abs(v - target) <= p.atol;
  return Math.abs(v - target) <= Math.abs(target) * 0.025;
}
function gradeNum(p, d, q) {
  const raw = parseNum(d.val);
  if (isNaN(raw)) return { ok: false, score: 0, your: d.val ? esc(d.val) : '—', msg: d.val ? 'That is not a number I can read. Type the number only, without units, like 1.18e-3 or 1.18x10^-3.' : 'No answer entered.' };
  let v = raw, signNote = '';
  if (p.signed) {
    let sign = d.sign;
    if (raw < 0) sign = '-';
    if (!sign) return { ok: false, score: 0.5 * (Math.abs(Math.abs(raw) - Math.abs(p.answer)) <= Math.abs(p.answer) * p.tol ? 1 : 0), your: esc(d.val), msg: 'Pick a sign. The exam grades the sign and the magnitude separately.' };
    v = (sign === '-' ? -1 : 1) * Math.abs(raw);
  }
  const your = (p.signed ? (v < 0 ? '−' : '+') : '') + esc(String(Math.abs(raw)).replace(/^-/, ''));
  const tolOk = p.atol != null ? Math.abs(v - p.answer) <= p.atol : Math.abs(v - p.answer) <= Math.abs(p.answer) * p.tol;
  if (tolOk) return { ok: true, score: 1, your: p.signed ? your : esc(d.val), msg: '', note: precisionNote(p, d.val) };
  const yourShow = p.signed ? your : esc(d.val);
  if (p.signed && Math.abs(Math.abs(v) - Math.abs(p.answer)) <= Math.abs(p.answer) * p.tol) {
    const why = q.slot === 3 ? 'ΔH°rxn = products − reactants. Flipping the order flips the sign.' : 'The magnitude is right but the sign is not. Is heat released (−) or absorbed (+)? The sign of ΔH°rxn carries over.';
    return { ok: false, score: 0.5, your: yourShow, msg: why };
  }
  if (!p.signed && v < 0 && p.answer > 0 && Math.abs(-v - p.answer) <= (p.atol != null ? p.atol : p.answer * p.tol)) {
    const why = q.slot === 5 ? 'k is always positive. For zero and first order, k = −slope, so drop the minus sign from the slope.' : 'The magnitude is right, but this value cannot be negative.';
    return { ok: false, score: 0.5, your: yourShow, msg: why };
  }
  for (const t of p.traps || []) {
    if (near(Math.abs(v), Math.abs(t.v), p)) return { ok: false, score: 0, your: yourShow, msg: t.msg };
  }
  const ratio = v / p.answer;
  if (p.atol == null && ratio > 0 && (Math.abs(ratio - 1000) < 30 || Math.abs(ratio - 0.001) < 0.00003))
    return { ok: false, score: 0, your: yourShow, msg: 'You are off by a factor of 1000. Check J vs kJ, or mL vs L.' };
  return { ok: false, score: 0, your: yourShow, msg: '' };
}
function gradePart(p, d, q) {
  if (p.type === 'num') return gradeNum(p, d, q);
  if (p.type === 'choice') {
    const ok = d === p.answer;
    return { ok, score: ok ? 1 : 0, your: d == null ? '—' : rich(p.options[d]), msg: d == null ? 'No answer chosen.' : '' };
  }
  if (p.type === 'order') {
    const ok = d.every((x, i) => x === p.answer[i]);
    const your = d.some(x => x == null) ? 'incomplete' : d.map(i => rich(p.items[i])).join(' &lt; ');
    const dup = new Set(d.filter(x => x != null)).size < d.filter(x => x != null).length;
    return { ok, score: d.filter((x, i) => x === p.answer[i]).length / p.answer.length, your, msg: dup ? 'You used the same item twice.' : '' };
  }
  if (p.type === 'formation') {
    const want = p.rows.map(r => normFormula(plain(r.options[r.answer])));
    const used = new Set();
    let right = 0, extra = 0, wrongCoef = false;
    splitTerms(d).forEach(t => {
      const ri = want.indexOf(t.f);
      if (ri < 0 || used.has(ri)) { extra++; return; }
      used.add(ri);
      if (Math.abs(parseCoef(t.c) - p.rows[ri].coef) < 1e-6) right++; else wrongCoef = true;
    });
    const missing = used.size < p.rows.length;
    const ok = right === p.rows.length && extra === 0;
    const msg = ok ? '' : [missing ? 'At least one element is missing or not in its standard state.' : '', extra ? 'At least one reactant does not belong: use each element once, in its standard state.' : '', wrongCoef ? 'At least one coefficient is off: the coefficients must make exactly 1 mol of product.' : ''].filter(Boolean).join(' ');
    return { ok, score: Math.max(0, right - extra) / p.rows.length, your: String(d).trim() ? esc(d) : '—', msg };
  }
  if (p.type === 'exponents') {
    const vals = d.map(x => parseNum(x));
    const ok = vals.every((v, i) => v === p.answer[i]);
    return { ok, score: vals.filter((v, i) => v === p.answer[i]).length / p.answer.length, your: 'rate = k' + p.species.map((s, i) => rich('{' + s + '}') + '<sup>' + (d[i] === '' ? '?' : esc(d[i])) + '</sup>').join(''), msg: ok ? '' : 'The exponents are the stated orders, not the coefficients in the equation.' };
  }
  if (p.type === 'pair') {
    const ok = p.valid.some(([a, b]) => a === d.a && b === d.b);
    const flipped = !ok && p.valid.some(([a, b]) => a === d.b && b === d.a);
    return { ok, score: ok ? 1 : flipped ? 0.5 : 0, your: (d.a == null ? '—' : rich(p.species[d.a])) + ' / ' + (d.b == null ? '—' : rich(p.species[d.b])),
      msg: flipped ? 'You have the pair reversed. The acid has one more H⁺ than its conjugate base.' : '' };
  }
  return { ok: false, score: 0, your: '', msg: '' };
}
function correctText(p) {
  if (p.type === 'num') return p.show;
  if (p.type === 'choice') return rich(p.options[p.answer]);
  if (p.type === 'order') return p.answer.map(i => rich(p.items[i])).join(' &lt; ');
  if (p.type === 'formation') return p.rows.map(r => coefText(r.coef) + rich(r.options[r.answer])).join(' + ') + ' → ' + rich(p.product);
  if (p.type === 'exponents') return 'rate = k' + p.species.map((s, i) => p.answer[i] === 0 ? '' : rich('{' + s + '}') + (p.answer[i] === 1 ? '' : '<sup>' + p.answer[i] + '</sup>')).join('');
  if (p.type === 'pair') return p.valid.map(([a, b]) => rich(p.species[a]) + ' / ' + rich(p.species[b])).join(' or ');
  return '';
}
function gradeQ(q, draft) {
  const parts = q.parts.map((p, i) => gradePart(p, draft[i], q));
  const wsum = q.parts.reduce((a, p) => a + (p.w || 1), 0);
  const frac = q.parts.reduce((a, p, i) => a + (p.w || 1) * parts[i].score, 0) / wsum;
  const allOk = parts.every(x => x.ok);
  /* Half points; a partly right answer never rounds to full marks or to zero. */
  const half = Math.round(q.pts * frac * 2) / 2;
  const pts = allOk ? q.pts : frac <= 0 ? 0 : Math.min(q.pts - 0.5, Math.max(0.5, half));
  return { parts, pts, max: q.pts, allOk };
}

/* ---------- part renderers ---------- */
function partState(res, i) { if (!res) return ''; return res.parts[i].ok ? ' is-right' : ' is-wrong'; }
function renderPart(q, p, i, d, res, base) {
  const lock = res ? ' disabled' : '';
  const id = `${base}-p${i}`;
  const label = p.label ? `<div class="part__label" id="${id}-l">${rich(p.label)}</div>` : '';
  if (p.type === 'num') {
    const signs = p.signed ? `<div class="choice" role="radiogroup" aria-label="Sign">${['+', '-'].map(sg => `<button type="button" class="choice__opt mono" role="radio" aria-checked="${d.sign === sg}" data-act="sign" data-pi="${i}" data-v="${sg}"${lock}>${sg === '-' ? '−' : '+'}</button>`).join('')}</div>` : '';
    return `<div class="part${partState(res, i)}">${label}<div class="row">${signs}<input class="input input--num" id="${id}" inputmode="decimal" autocomplete="off" spellcheck="false" placeholder="${p.signed ? 'magnitude' : 'value'}" aria-labelledby="${id}-l" data-in="num" data-pi="${i}" value="${esc(d.val)}"${lock}>${p.unit ? `<span class="unit">${p.unit}</span>` : ''}</div></div>`;
  }
  if (p.type === 'choice') {
    const opts = p.options.map((o, oi) => {
      let cls = '';
      if (res) { if (oi === p.answer) cls = ' is-right'; else if (oi === d) cls = ' is-wrong'; }
      return `<button type="button" class="choice__opt${cls}" role="radio" aria-checked="${d === oi}" data-act="choose" data-pi="${i}" data-v="${oi}"${lock}>${rich(o)}</button>`;
    }).join('');
    return `<div class="part">${label}<div class="choice${p.inline ? '' : ' choice--stack'}" role="radiogroup" aria-labelledby="${id}-l">${opts}</div></div>`;
  }
  if (p.type === 'order') {
    const sel = pos => `<select class="select" id="${id}-o${pos}" aria-label="${pos === 0 ? 'Lowest' : pos === 1 ? 'Middle' : 'Highest'}" data-in="ord" data-pi="${i}" data-pos="${pos}"${lock}><option value="">${pos === 0 ? 'lowest' : pos === 1 ? 'middle' : 'highest'}</option>${p.items.map((it, ii) => `<option value="${ii}"${d[pos] === ii ? ' selected' : ''}>${esc(plain(it))}</option>`).join('')}</select>`;
    return `<div class="part${partState(res, i)}">${label}<div class="ranking">${sel(0)}<span class="lt">&lt;</span>${sel(1)}<span class="lt">&lt;</span>${sel(2)}</div></div>`;
  }
  if (p.type === 'formation') {
    const input = `<input class="input input--rx" id="${id}" aria-label="Reactants, with coefficients and phases" autocomplete="off" autocapitalize="off" spellcheck="false" data-in="rx" data-pi="${i}" value="${esc(d)}"${lock}>`;
    return `<div class="part formation${partState(res, i)}">${label}<div class="formation__line">${input}<span>→ ${rich(p.product)}</span></div><p class="muted" style="font-size:var(--t-sm)">Write each reactant as coefficient, formula, phase, joined with +. Example: <span class="mono">3 X2(g) + 1/4 Y4(s)</span>. Type subscripts as plain numbers. Phases are (s), (l), (g) or (aq). Use fractions or decimals; leave out a coefficient of 1. Spaces don't matter.</p></div>`;
  }
  if (p.type === 'exponents') {
    const terms = p.species.map((s, si) => `<span class="ratelaw__term">${rich('{' + s + '}')}<input class="input" id="${id}-e${si}" aria-label="Order in ${esc(plain('{' + s + '}'))}" inputmode="numeric" autocomplete="off" data-in="exp" data-pi="${i}" data-si="${si}" value="${esc(d[si])}"${lock}></span>`).join('');
    return `<div class="part${partState(res, i)}">${label.replace('rate = k', '')}<div class="ratelaw"><span>rate = k</span>${terms}</div></div>`;
  }
  if (p.type === 'pair') {
    const sel = (k, txt) => `<select class="select" id="${id}-${k}" aria-label="${txt}" data-in="pair" data-pi="${i}" data-k="${k}"${lock}><option value="">${txt}</option>${p.species.map((s, si) => `<option value="${si}"${d[k] === si ? ' selected' : ''}>${esc(plain(s))}</option>`).join('')}</select>`;
    return `<div class="part${partState(res, i)}">${label}<div class="row">${sel('a', 'acid')}<span class="muted">and its conjugate base</span>${sel('b', 'base')}</div></div>`;
  }
  return '';
}

/* ---------- screen renderers ---------- */
function topbar() {
  const onSheet = S.view === 'sheet';
  const sheetActions = onSheet ? `<button type="button" class="btn btn--ghost btn--sm" data-act="restart">Restart</button>
      <button type="button" class="btn btn--secondary btn--sm" data-act="home">Exit ${S.mode === 'exam' ? 'exam' : 'practice'}</button>`
    : S.view === 'cards' ? `<button type="button" class="btn btn--secondary btn--sm" data-act="home">Exit cards</button>` : '';
  return `<header class="topbar">
    <button type="button" class="brand" data-act="home"><span class="brand__title">Chemiterp</span><span class="brand__mark">CHEM 135 · Exam 3</span></button>
    ${S.view === 'home' ? `<div class="row"><span class="eyebrow" id="when-l">Exam answers</span><div class="choice" role="radiogroup" aria-labelledby="when-l">${[[false, 'After each question'], [true, 'At the end']].map(([b, txt]) =>
        `<button type="button" class="choice__opt btn--sm" style="font-size:var(--t-sm);padding-block:var(--s1)" role="radio" aria-checked="${S.store.blind === b}" data-act="blind" data-v="${b ? 1 : 0}">${txt}</button>`).join('')}</div></div>` : '<div></div>'}
    <div class="topbar__actions">
      <button type="button" class="btn btn--ghost btn--sm" data-act="formula" aria-expanded="${S.formula}">${S.formula ? 'Hide' : 'Show'} formula sheet</button>
      ${sheetActions}
    </div>
  </header>${S.formula ? formulaSheet() : ''}`;
}
function formulaSheet() {
  return `<section class="card drawer formula" aria-label="Formula sheet"><h3>Constants and formulas</h3><dl>
    <dt>Gas constant</dt><dd><i>R</i> = 0.082057 L·atm/(mol·K)<br><i>R</i> = 8.3144 J/(mol·K)</dd>
    <dt>Avogadro's number</dt><dd><i>N</i><sub>A</sub> = 6.0221 × 10<sup>23</sup> mol<sup>−1</sup></dd>
    <dt>Standard enthalpy</dt><dd>ΔH°<sub>rxn</sub> = ΣΔH°<sub>f</sub>(products) − ΣΔH°<sub>f</sub>(reactants)</dd>
    <dt>Ideal gas, Dalton</dt><dd><i>PV</i> = <i>nRT</i><br><i>P</i><sub>total</sub> = <i>P</i><sub>A</sub> + <i>P</i><sub>B</sub> + …<br><i>T</i><sub>K</sub> = <i>T</i><sub>°C</sub> + 273.15</dd>
    <dt>Clausius–Clapeyron</dt><dd>ln <i>P</i> = <i>b</i> − <span class="frac"><span>ΔH<sub>vap</sub></span><span><i>RT</i></span></span></dd>
    <dt>Rate laws</dt><dd>for <i>a</i>A → products, rate = −<span class="frac"><span>1</span><span><i>a</i></span></span><span class="frac"><span>d[A]</span><span>d<i>t</i></span></span></dd>
    <dt>0th order</dt><dd>rate = <i>k</i><br>[A] = [A]<sub>0</sub> − <i>akt</i><br><i>t</i><sub>½</sub> = <span class="frac"><span>[A]<sub>0</sub></span><span>2<i>ak</i></span></span></dd>
    <dt>1st order</dt><dd>rate = <i>k</i>[A]<br>ln<span class="frac"><span>[A]</span><span>[A]<sub>0</sub></span></span> = −<i>akt</i><br><i>t</i><sub>½</sub> = <span class="frac"><span>ln 2</span><span><i>ak</i></span></span></dd>
    <dt>2nd order</dt><dd>rate = <i>k</i>[A]<sup>2</sup><br><span class="frac"><span>1</span><span>[A]</span></span> − <span class="frac"><span>1</span><span>[A]<sub>0</sub></span></span> = <i>akt</i><br><i>t</i><sub>½</sub> = <span class="frac"><span>1</span><span>[A]<sub>0</sub><i>ak</i></span></span></dd>
    <dt>Arrhenius</dt><dd><i>k</i> = <i>A</i>·e<sup>−<i>E</i><sub>a</sub>/<i>RT</i></sup></dd>
    <dt>pH</dt><dd>pH = −log[H<sup>+</sup>]<br>pOH = −log[OH<sup>−</sup>]<br>pH + pOH = 14.00 (25 °C)</dd>
  </dl></section>`;
}
const fmtWhen = at => at ? new Date(at).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : 'Earlier attempt';
/* Review for an exam's past attempts: one button for a single attempt, a menu to pick one when there are more. */
function reviewControl(e) {
  const tries = S.store.tries[e.id] || [];
  if (!tries.length) return '';
  if (S.confirmReview === e.id) return `<button type="button" class="btn btn--danger btn--sm" data-act="review-exam" data-v="${e.id}" data-i="${S.confirmReviewIdx}">Discard run in progress?</button>`;
  if (tries.length === 1) return `<button type="button" class="btn btn--secondary btn--sm" data-act="review-exam" data-v="${e.id}" data-i="0" aria-label="Review your attempt at ${e.code}">Review</button>`;
  const id = 'rev-' + e.id, open = S.menu === id;
  return `<div class="menu"><button type="button" class="btn btn--secondary btn--sm" data-act="menu" data-v="${id}" aria-haspopup="true" aria-expanded="${open}" aria-label="Review a past attempt at ${e.code}">Review (${tries.length})</button>
    ${open ? `<div class="menu__panel" role="menu"><div class="menu__label eyebrow">Attempts at ${e.code}</div>${tries.map((a, i) =>
      `<button type="button" class="menu__item" role="menuitem" data-act="review-exam" data-v="${e.id}" data-i="${i}"><span>${fmtWhen(a.at)}${i === 0 ? ' · latest' : ''}</span><span class="mono">${a.pts}/100</span></button>`).join('')}</div>` : ''}</div>`;
}
function homeView() {
  const firstOpen = EXAMS.find(e => S.store.best[e.id] == null) || EXAMS[0];
  const papers = EXAMS.map(e => {
    const best = S.store.best[e.id];
    return `<div class="paper">
      <div class="paper__code">${e.code}</div>
      <div class="paper__meta"><span class="paper__title">${e.title}</span><span class="muted" style="font-size:var(--t-sm)">${e.note} · 12 questions · 100 pts</span></div>
      <div class="paper__right">${reviewControl(e)}${best == null ? '<span class="badge">Not taken</span>' : `<span class="badge ${best >= 80 ? 'badge--ok' : best >= 60 ? 'badge--pen' : 'badge--bad'}">Best ${best}/100</span>`}
        <button type="button" class="btn ${e === firstOpen ? 'btn--primary' : 'btn--secondary'} btn--sm" data-act="start" data-v="${e.id}">${best == null ? 'Start' : 'Retake'}</button></div>
    </div>`;
  }).join('');
  const weak = Object.entries(S.store.weak).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]);
  const weakBlock = weak.length ? `<div class="weak">${weak.map(([s, n]) => `<button type="button" class="weak__row" data-act="practice-topic" data-v="${s}"><span>${SKILLS[s].name}</span><span class="badge badge--bad">${n} miss${n > 1 ? 'es' : ''}</span></button>`).join('')}</div>
      <button type="button" class="btn btn--secondary" data-act="practice-weak">Drill all</button>`
    : `<p class="muted" style="font-size:var(--t-sm)">Nothing yet. Topics you miss show up here. Click one to practice it.</p>`;
  /* Share of graded questions of one type that were fully right, as a badge. */
  const rate = s => { const st = S.store.stats[s]; return st && st.n ? st.r / st.n : null; };
  const topicRows = Object.entries(SKILLS).map(([s, k]) => {
    const st = S.store.stats[s], p = rate(s), ids = CARDS.filter(c => c.slot === +s).map(c => c.id);
    const badge = p == null ? '<span class="badge">Not tried</span>' : `<span class="badge ${p >= 0.8 ? 'badge--ok' : p >= 0.6 ? 'badge--pen' : 'badge--bad'}">${st.r}/${st.n} right</span>`;
    return `<div class="weak__row topic"><button type="button" class="topic__name" data-act="practice-topic" data-v="${s}" aria-label="Practice ${esc(k.name)}"><span class="mono muted">Q${s}</span> ${k.name}</button>
      <span class="row">${badge}${SHOW_CARDS ? `<button type="button" class="btn btn--ghost btn--sm" data-act="cards" data-v="${s}" aria-label="Flashcards for ${esc(k.name)}, ${knownCards(ids)} of ${ids.length} known">Cards ${knownCards(ids)}/${ids.length}</button>` : ''}</span></div>`;
  }).join('');
  const topicMenu = `<div class="card"><div style="display:grid;gap:var(--s4)"><h2 style="font-size:var(--t-xl)">Topics</h2>
      <p class="muted" style="font-size:var(--t-sm)">Click a topic to practice it. The badge counts the questions of that type you got fully right, in exams and practice.</p>
      <div class="weak">${topicRows}</div>
      ${S.confirmReset ? `<button type="button" class="btn btn--danger btn--sm" style="justify-self:start" data-act="reset">Click again to erase progress</button>` : `<button type="button" class="btn btn--ghost btn--sm" style="justify-self:start" data-act="reset-ask">Reset saved progress</button>`}
    </div></div>`;
  const allIds = CARDS.map(c => c.id), known = knownCards(allIds), todo = allIds.length - known;
  const memorize = `<div class="card"><div style="display:grid;gap:var(--s4)"><h2 style="font-size:var(--t-xl)">Memorize</h2>
      <p class="muted" style="font-size:var(--t-sm)">Flashcards for the facts the formula sheet does not give you. You know ${known} of ${allIds.length}.</p>
      <div class="actions" style="padding-top:0">${todo ? `<button type="button" class="btn btn--secondary" data-act="cards" data-v="todo">Study the ${todo} I don't know</button>` : ''}
        <button type="button" class="btn ${todo ? 'btn--ghost' : 'btn--secondary'}" data-act="cards" data-v="all">All cards</button></div></div></div>`;
  const open = S.queue.length && !S.done;
  const resume = open ? `<div class="notice" style="flex-wrap:wrap;align-items:center">${ICON.info}<span style="flex:1 1 200px">${S.mode === 'exam' ? 'Exam ' + examById(S.examId).code : 'Practice · ' + esc(S.label)} in progress: ${S.queue.filter(x => S.graded[keyOf(x)] || answered(x)).length} of ${S.queue.length} answered.</span>
      <span class="row"><button type="button" class="btn btn--primary btn--sm" data-act="resume">Resume</button><button type="button" class="btn btn--ghost btn--sm" data-act="discard">Discard</button></span></div>` : '';
  const taken = EXAMS.filter(e => S.store.best[e.id] != null).length;
  const strong = Object.keys(SKILLS).filter(s => rate(s) >= 0.8).length;
  return `${topbar()}<main class="home">
    <section class="main-col">
      ${resume}
      <p class="eyebrow">Exams taken ${taken}/${EXAMS.length} · Topics at 80%+ ${strong}/12${SHOW_CARDS ? ` · Cards known ${known}/${allIds.length}` : ''}</p>
      <div class="papers">${papers}</div>
      ${topicMenu}
    </section>
    <aside class="side">
      ${SHOW_CARDS ? memorize : ''}
      <div class="card"><div style="display:grid;gap:var(--s4)"><h2 style="font-size:var(--t-xl)">Need more work</h2>${weakBlock}</div></div>
    </aside>
  </main>`;
}
/* Before a practice run: per topic, the rules from SKILLS, then the CARDS items as tap-to-reveal self-checks. */
function briefView() {
  const many = S.briefSlots.length > 1;
  const begin = `<button type="button" class="btn btn--primary" data-act="begin">Start questions</button>`;
  const topics = S.briefSlots.map(s => {
    const k = SKILLS[s], checks = CARDS.filter(c => c.slot === s);
    return `<section class="brief">
      <header class="sheet__head"><div class="sheet__num"><span aria-hidden="true">${pad2(s)}</span><small>Question ${s} · ${k.name}</small></div></header>
      <div class="rules"><h3>Things to know</h3><ul>${k.rules.map(r => `<li><span>${boldNums(rich(r))}</span></li>`).join('')}</ul></div>
      ${checks.length ? `<div class="brief__checks"><h3>Check yourself</h3><p class="muted" style="font-size:var(--t-sm)">Answer in your head, then open it to check.</p>
        ${checks.map(c => `<details class="check"><summary><span>${rich(c.q)}</span></summary><div class="check__a"><p>${rich(c.a)}</p><p class="muted">${rich(c.why)}</p></div></details>`).join('')}</div>` : ''}
    </section>`;
  }).join('');
  return `${topbar()}<main class="sheet">
    <div style="display:grid;gap:var(--s3)"><span class="eyebrow">Practice · ${esc(S.briefLabel)}</span>
      <h1 style="font-size:var(--t-2xl)">Before you start</h1>
      <p class="muted">Go over what you need to know${many ? ` for these ${S.briefSlots.length} topics` : ''}, then try the questions.</p>
      ${many ? `<div class="actions">${begin}</div>` : ''}</div>
    ${topics}
    <div class="actions">${begin}<button type="button" class="btn btn--ghost" data-act="home">Back</button></div>
  </main>`;
}
function cardsView() {
  const n = S.deckAll.length, missed = S.deckMissed.length;
  if (!S.deck.length) {
    return `${topbar()}<main style="display:grid;gap:var(--s6);max-width:820px">
      <div style="display:grid;gap:var(--s3)"><span class="eyebrow">Cards · ${esc(S.deckLabel)}</span>
        <h1 style="font-size:var(--t-2xl)">${n} card${n === 1 ? '' : 's'} done</h1>
        <p class="muted">${missed ? `${missed} needed a repeat.` : 'You knew every card the first time.'}</p>
        <div class="actions">${missed ? `<button type="button" class="btn btn--primary" data-act="cards" data-v="missed">Repeat the ${missed} I missed</button>` : ''}
          <button type="button" class="btn btn--secondary" data-act="cards" data-v="again">Whole deck again</button>
          <button type="button" class="btn ${missed ? 'btn--ghost' : 'btn--primary'}" data-act="home">Home</button></div></div>
    </main>`;
  }
  const c = CARD[S.deck[0]];
  return `${topbar()}<main class="sheet">
    <header class="sheet__head">
      <div class="sheet__num"><span aria-hidden="true">${pad2(c.slot)}</span><small>${SKILLS[c.slot].name}</small></div>
      <div class="sheet__meta">Cards · ${esc(S.deckLabel)} · <span class="mono">${S.deck.length} left</span></div>
    </header>
    <section class="card flash" aria-live="polite">
      <p class="flash__q">${rich(c.q)}</p>
      ${S.flip ? `<div class="flash__a"><p>${rich(c.a)}</p><div class="flash__why"><span class="eyebrow">Why</span><p>${rich(c.why)}</p></div></div>` : ''}
    </section>
    <div class="actions">${S.flip
      ? `<button type="button" class="btn btn--secondary" data-act="card-miss">Missed it</button><button type="button" class="btn btn--primary" data-act="card-ok">Got it</button>`
      : `<button type="button" class="btn btn--primary" data-act="flip">Show answer</button>`}</div>
    <p class="muted" style="font-size:var(--t-sm)">Say the answer first, then check. A missed card comes back until you get it. Keys: Space shows the answer, 1 = missed it, 2 = got it.</p>
  </main>`;
}
function sheetView() {
  const r = cur(), q = getQ(r), d = draftFor(r), res = S.graded[keyOf(r)];
  const total = S.queue.length, base = 'q' + keyOf(r).replace(/:/g, '-');
  const ticks = S.queue.map((x, i) => {
    const g = S.graded[keyOf(x)];
    const state = g ? (g.allOk ? 'tick--ok' : g.pts > 0 ? 'tick--part' : 'tick--bad') : answered(x) ? 'tick--done' : '';
    const said = g ? (g.allOk ? ', right' : g.pts > 0 ? ', partly right' : ', wrong') : answered(x) ? ', answered' : '';
    return `<button type="button" class="tick ${state}${i === S.idx ? ' is-now' : ''}" data-act="goto" data-v="${i}" aria-label="Go to problem ${i + 1}${said}"${i === S.idx ? ' aria-current="step"' : ''}></button>`;
  }).join('');
  const clock = S.mode === 'exam' && (S.t1 || !S.done) ? ` · <span class="mono" data-clock>${fmtTime((S.t1 || Date.now()) - S.t0)}</span>` : '';
  const head = `<header class="sheet__head">
      <div class="sheet__num"><span aria-hidden="true">${pad2(q.slot)}</span><small>Question ${q.slot} · ${SKILLS[q.slot].name}</small></div>
      <div class="sheet__meta">${S.mode === 'exam' ? 'Exam' : 'Practice'} ${examById(r.e).code} · ${q.pts} pts · <span class="mono">${S.idx + 1} / ${total}</span>${clock}</div>
    </header><nav class="ticks" aria-label="Problems">${ticks}</nav>`;
  const data = q.data ? `<div class="table-wrap"><table class="datatable"><thead><tr><th>Formula</th><th>ΔH°f, kJ/mol</th></tr></thead><tbody>${q.data.map(([f, v]) => `<tr><td>${rich(f)}</td><td class="mono">${v}</td></tr>`).join('')}</tbody></table></div>` : '';
  const fig = q.figure ? `<div class="figure">${q.figure.kind === 'plot' ? plotSVG(q.figure) : energySVG(q.figure.levels)}</div>` : '';
  const parts = q.parts.map((p, i) => renderPart(q, p, i, d[i], res, base)).join('');
  const nav = (cls) => `${S.idx > 0 ? `<button type="button" class="btn btn--secondary" data-act="goto" data-v="${S.idx - 1}">Previous</button>` : ''}${S.idx < total - 1 ? `<button type="button" class="btn ${cls}" data-act="goto" data-v="${S.idx + 1}">Next</button>` : ''}`;
  let actions;
  if (S.done) {
    actions = `${nav('btn--secondary')}<button type="button" class="btn btn--primary" data-act="summary">Back to ${S.mode === 'exam' ? 'results' : 'summary'}</button>`;
  } else if (S.blind) {
    const left = S.queue.filter(x => !answered(x)).length;
    const submit = S.confirmSubmit
      ? `<button type="button" class="btn btn--danger" data-act="submit">${left} unanswered. Click again to submit</button>`
      : `<button type="button" class="btn ${left ? 'btn--ghost' : 'btn--primary'}" data-act="submit-ask">Submit exam</button>`;
    actions = `${nav(left ? 'btn--primary' : 'btn--secondary')}${submit}`;
  } else if (res) {
    const more = S.queue.some(x => !S.graded[keyOf(x)]);
    actions = `<button type="button" class="btn btn--primary" data-act="next">${!more ? (S.mode === 'exam' ? 'See results' : 'Finish practice') : (S.mode === 'exam' ? 'Next question' : 'Next problem')}</button>`;
  } else {
    actions = `<button type="button" class="btn btn--primary" data-act="check">Check answer</button>`;
  }
  actions = `<div class="actions">${actions}</div>`;
  return `${topbar()}<main>
    <article class="sheet">
      ${head}
      <div class="sheet__body">
        <div class="prompt">${rich(q.prompt)}</div>${data}${fig}
        <form class="parts" data-form="sheet" novalidate>${parts}</form>
        ${actions}
        ${res ? feedbackView(q, res) : ''}
      </div>
    </article></main>`;
}
function feedbackView(q, res) {
  const icon = res.allOk ? ICON.ok(2.6) : res.pts > 0 ? ICON.part(2.6) : ICON.bad(2.6);
  const head = res.allOk ? 'Correct.' : res.pts > 0 ? 'Partly right.' : 'Not this time.';
  const rows = q.parts.map((p, i) => {
    const pr = res.parts[i];
    const ic = pr.ok ? ICON.ok() : pr.score > 0 ? ICON.part() : ICON.bad();
    const lbl = p.label ? rich(p.label).replace(/:$/, '') : 'Answer';
    const detail = pr.ok ? `<span class="rp__msg">${lbl}: ${correctText(p)}${pr.note ? ' ' + rich(pr.note) : ''}</span>`
      : `<span class="rp__msg"><strong>${lbl}.</strong> You: ${pr.your}. Correct: <strong>${correctText(p)}</strong>.${pr.msg ? ' ' + rich(pr.msg) : ''}</span>`;
    return `<div class="rp">${ic}${detail}</div>`;
  }).join('');
  const steps = q.steps.map(s => `<li>${stepHTML(s)}</li>`).join('');
  const rules = SKILLS[q.slot].rules.map(s => `<li><span>${boldNums(rich(s))}</span></li>`).join('');
  return `<section class="feedback" aria-live="polite">
    <div class="verdict">${icon}<div><h2>${head}</h2><span class="mono">${res.pts} / ${res.max} pts</span></div></div>
    <div class="results-parts">${rows}</div>
    <details class="work"${res.allOk ? '' : ' open'}><summary><h3>How to work it</h3></summary><ol>${steps}</ol></details>
    <div class="rules"><h3>Rules to remember</h3><ul>${rules}</ul></div>
    ${!res.allOk && S.mode === 'exam' && !S.done ? `<div class="notice notice--bad">${ICON.info}<span>Added to Need more work. After the exam you can drill this question type from the other four papers.</span></div>` : ''}
  </section>`;
}
const SCORE_RING = `<svg viewBox="0 0 220 130" aria-hidden="true"><path class="pencil pencil--bad" stroke-width="2.6" d="M38 100C12 76 20 34 74 18c56-16 122-6 134 34 12 42-34 66-98 68-48 2-82-12-92-36-8-20 6-40 30-52"/></svg>`;
/* One row per finished question, in paper order. */
const sessionRows = () => S.queue.map((r, i) => ({ i, r, q: getQ(r), g: S.graded[keyOf(r)] })).filter(x => x.g);
const mark = g => g.allOk ? ICON.ok() : g.pts > 0 ? ICON.part() : ICON.bad();
const reviewBtn = i => `<button type="button" class="btn btn--ghost btn--sm" data-act="review" data-v="${i}">Review</button>`;
function resultsView() {
  const e = examById(S.examId), done = sessionRows();
  const total = done.reduce((a, x) => a + x.g.pts, 0);
  const missed = done.filter(x => !x.g.allOk);
  const rows = done.map(x => `<tr><td class="mono">${pad2(x.q.slot)}</td><td>${SKILLS[x.q.slot].name}</td><td class="mono">${x.g.pts} / ${x.g.max}</td><td>${mark(x.g)}</td><td>${reviewBtn(x.i)}</td></tr>`).join('');
  return `${topbar()}<main style="display:grid;gap:var(--s6);max-width:820px">
    <div class="score"><div class="score__fig">${SCORE_RING}<div style="text-align:center"><strong>${total}</strong><br><span>/ 100</span></div></div>
      <div style="display:grid;gap:var(--s3)"><span class="eyebrow">Exam ${e.code} · ${e.title}${S.t1 ? ' · ' + fmtTime(S.t1 - S.t0) : ''}</span>
        <h1 style="font-size:var(--t-2xl)">${missed.length ? `${12 - missed.length} of 12 fully right` : 'All 12 fully right'}</h1>
        <div class="actions">${missed.length ? `<button type="button" class="btn btn--primary" data-act="practice-missed">Practice the ${missed.length} type${missed.length > 1 ? 's' : ''} you missed</button>` : ''}
          <button type="button" class="btn ${missed.length ? 'btn--secondary' : 'btn--primary'}" data-act="restart">Retake ${e.code}</button>
          <button type="button" class="btn btn--ghost" data-act="home">All exams</button></div></div></div>
    <div class="table-wrap"><table class="tally"><thead><tr><th>Q</th><th>Topic</th><th>Points</th><th>Mark</th><th><span class="sr-only">Review</span></th></tr></thead><tbody>${rows}</tbody></table></div>
  </main>`;
}
function practiceDoneView() {
  const done = sessionRows(), right = done.filter(x => x.g.allOk).length;
  const rows = done.map(x => `<tr><td class="mono">${examById(x.r.e).code}·${pad2(x.q.slot)}</td><td>${SKILLS[x.q.slot].name}</td><td>${mark(x.g)}</td><td>${reviewBtn(x.i)}</td></tr>`).join('');
  const weakLeft = Object.values(S.store.weak).some(n => n > 0);
  return `${topbar()}<main style="display:grid;gap:var(--s6);max-width:820px">
    <div style="display:grid;gap:var(--s3)"><span class="eyebrow">Practice · ${esc(S.label)}</span>
      <h1 style="font-size:var(--t-2xl)">${right} of ${done.length} fully right</h1>
      <div class="actions">${weakLeft ? `<button type="button" class="btn btn--primary" data-act="practice-weak">Drill Need more work again</button>` : ''}
        <button type="button" class="btn ${weakLeft ? 'btn--ghost' : 'btn--primary'}" data-act="home">All exams</button></div></div>
    <div class="table-wrap"><table class="tally"><thead><tr><th>Sheet</th><th>Topic</th><th>Mark</th><th><span class="sr-only">Review</span></th></tr></thead><tbody>${rows}</tbody></table></div>
  </main>`;
}

/* ---------- flow ---------- */
const root = document.getElementById('app');
function render() {
  root.innerHTML = S.view === 'home' ? homeView() : S.view === 'sheet' ? sheetView() : S.view === 'results' ? resultsView() : S.view === 'cards' ? cardsView() : S.view === 'brief' ? briefView() : practiceDoneView();
  saveSession();
}
function go(view, scrollTop = true) { S.view = view; S.menu = null; S.confirmReset = false; S.confirmSubmit = false; S.confirmReview = null; render(); if (scrollTop) window.scrollTo(0, 0); }
function startExam(id) {
  S.mode = 'exam'; S.examId = id; S.idx = 0; S.label = '';
  S.blind = S.store.blind; S.done = false; S.t0 = Date.now(); S.t1 = 0; S.pause = 0;
  S.queue = examById(id).questions.map(q => ({ e: id, s: q.slot }));
  S.queue.forEach(r => { delete S.drafts[keyOf(r)]; delete S.graded[keyOf(r)]; });
  go('sheet');
}
let practiceRun = Date.now();
function startPractice(slotLists, label) {
  practiceRun++;
  const lanes = slotLists.map(refs => shuffle(refs));
  const q = [];
  while (lanes.some(l => l.length)) lanes.forEach(l => { if (l.length) q.push(l.shift()); });
  S.mode = 'practice'; S.idx = 0; S.label = label; S.blind = false; S.done = false;
  S.queue = q.slice(0, 20).map(r => ({ ...r, n: practiceRun }));
  go('sheet');
}
/* Reopens finished attempt i (0 = latest) at an exam on its results page, with every question reviewable.
   A run in progress would be replaced, so the first click asks before discarding it. */
function reviewExam(id, i) {
  const last = (S.store.tries[id] || [])[i];
  if (!last) { go('home'); return; }
  if (S.queue.length && !S.done && S.confirmReview !== id) { S.menu = null; S.confirmReview = id; S.confirmReviewIdx = i; render(); return; }
  S.mode = 'exam'; S.examId = id; S.idx = 0; S.label = ''; S.blind = false; S.done = true; S.t0 = 0; S.t1 = last.t || 0; S.pause = 0;
  S.queue = examById(id).questions.map(q => ({ e: id, s: q.slot }));
  S.queue.forEach(r => { const k = keyOf(r); S.drafts[k] = last.drafts[k]; S.graded[k] = last.graded[k]; });
  go('results');
}
function restart() {
  if (S.mode === 'exam') { startExam(S.examId); return; }
  S.queue.forEach(r => { delete S.drafts[keyOf(r)]; delete S.graded[keyOf(r)]; });
  S.idx = 0; S.done = false; go('sheet');
}
/* Practice opens with the things to know for its topics. The run in progress is untouched until Start questions. */
function showBrief(slots, label) { S.briefSlots = slots; S.briefLabel = label; go('brief'); }
/* Practice draws only from DRILLS, so it never repeats an exam question. */
const refsFor = slot => DRILLS.map(d => ({ e: d.id, s: +slot }));
function grade(r) {
  const q = getQ(r), res = gradeQ(q, draftFor(r));
  S.graded[keyOf(r)] = res;
  const w = S.store.weak;
  if (!res.allOk) w[q.slot] = (w[q.slot] || 0) + 1; else if (w[q.slot]) w[q.slot] = Math.max(0, w[q.slot] - 1);
  const st = S.store.stats[q.slot] || (S.store.stats[q.slot] = { n: 0, r: 0 });
  st.n++; if (res.allOk) st.r++;
}
/* Flashcards. which: 'all', 'todo' (not marked known), 'missed' / 'again' (from the run just finished) or a slot. */
function startCards(which) {
  const all = CARDS.map(c => c.id);
  const ids = which === 'all' ? all : which === 'todo' ? all.filter(id => !S.store.cards[id])
    : which === 'missed' ? S.deckMissed : which === 'again' ? S.deckAll : CARDS.filter(c => c.slot === +which).map(c => c.id);
  if (!ids.length) { go('home'); return; }
  if (which === 'all') S.deckLabel = 'All cards'; else if (which === 'todo') S.deckLabel = 'Cards I don\'t know'; else if (SKILLS[which]) S.deckLabel = SKILLS[which].name;
  S.deckAll = ids.slice(); S.deck = shuffle(ids); S.deckMissed = []; S.flip = false;
  go('cards');
}
/* Got it: the card is known and leaves the deck. Missed it: it goes to the back and comes round again. */
function rateCard(ok) {
  const id = S.deck.shift();
  if (ok) S.store.cards[id] = 1;
  else { delete S.store.cards[id]; S.deck.push(id); if (!S.deckMissed.includes(id)) S.deckMissed.push(id); }
  S.flip = false; saveStore(); render();
}
function check() {
  grade(cur());
  saveStore();
  render();
  const fb = root.querySelector('.feedback');
  if (fb) fb.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
}
function submit() {
  S.queue.forEach(r => { if (!S.graded[keyOf(r)]) grade(r); });
  finish();
}
/* Feedback mode: go to the next unchecked problem (wrapping), or finish when none is left. */
function next() {
  const n = S.queue.length;
  for (let k = 1; k < n; k++) {
    const i = (S.idx + k) % n;
    if (!S.graded[keyOf(S.queue[i])]) { S.idx = i; go('sheet'); return; }
  }
  finish();
}
function finish() {
  S.done = true;
  if (S.mode === 'exam') {
    S.t1 = Date.now();
    const total = sessionRows().reduce((a, x) => a + x.g.pts, 0);
    const prev = S.store.best[S.examId];
    if (prev == null || total > prev) S.store.best[S.examId] = total;
    const pick = o => Object.fromEntries(S.queue.map(r => [keyOf(r), o[keyOf(r)]]));
    addTry(S.examId, { at: S.t1, t: S.t1 - S.t0, pts: total, drafts: pick(S.drafts), graded: pick(S.graded) });
    saveStore(); go('results');
  } else { saveStore(); go('practiceDone'); }
}
setInterval(() => {
  const el = S.view === 'sheet' && !S.done && root.querySelector('[data-clock]');
  if (el) el.textContent = fmtTime(Date.now() - S.t0);
}, 1000);

/* ---------- events ---------- */
root.addEventListener('click', ev => {
  const t = ev.target.closest('[data-act]');
  if (!t) { if (S.menu && !ev.target.closest('.menu__panel')) { S.menu = null; S.confirmReset = false; render(); } return; }
  const act = t.dataset.act, v = t.dataset.v;
  if (act !== 'menu' && act !== 'reset-ask' && S.menu && !t.closest('.menu__panel')) { S.menu = null; S.confirmReset = false; }
  if (act !== 'review-exam') S.confirmReview = null;
  switch (act) {
    case 'home': if (S.view === 'sheet' && S.mode === 'exam' && !S.done) S.pause = Date.now() - S.t0; go('home'); break;
    case 'resume': if (S.pause) { S.t0 = Date.now() - S.pause; S.pause = 0; } go('sheet'); break;
    case 'discard': S.queue = []; S.drafts = {}; S.graded = {}; S.idx = 0; S.pause = 0; render(); break;
    case 'cards': startCards(v); break;
    case 'flip': S.flip = true; render(); break;
    case 'card-ok': rateCard(true); break;
    case 'card-miss': rateCard(false); break;
    case 'start': startExam(v); break;
    case 'review-exam': reviewExam(v, +t.dataset.i || 0); break;
    case 'restart': restart(); break;
    case 'menu': S.menu = S.menu === v ? null : v; S.confirmReset = false; render(); break;
    case 'formula': S.formula = !S.formula; render(); break;
    case 'choose': { const d = draftFor(cur()); d[+t.dataset.pi] = +v; render(); break; }
    case 'sign': { const d = draftFor(cur()); d[+t.dataset.pi].sign = v; render(); break; }
    case 'check': check(); break;
    case 'next': next(); break;
    case 'goto': case 'review': S.idx = +v; go('sheet'); break;
    case 'summary': go(S.mode === 'exam' ? 'results' : 'practiceDone'); break;
    case 'submit-ask': if (S.queue.every(answered)) submit(); else { S.confirmSubmit = true; render(); } break;
    case 'submit': submit(); break;
    case 'blind': S.store.blind = v === '1'; saveStore(); render(); break;
    case 'practice-missed': {
      const slots = [...new Set(sessionRows().filter(x => !x.g.allOk).map(x => x.q.slot))];
      showBrief(slots, 'Missed on ' + examById(S.examId).code); break;
    }
    case 'practice-weak': {
      const slots = Object.entries(S.store.weak).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).map(([s]) => +s);
      if (slots.length) showBrief(slots, 'Need more work'); else go('home');
      break;
    }
    case 'practice-topic': showBrief([+v], SKILLS[v].name); break;
    case 'begin': startPractice(S.briefSlots.map(s => refsFor(s)), S.briefLabel); break;
    case 'reset-ask': S.confirmReset = true; render(); break;
    case 'reset': S.store = emptyStore(S.store.blind); saveStore(); S.menu = null; S.confirmReset = false; render(); break;
  }
});
function onField(ev) {
  const el = ev.target; if (!el.dataset || !el.dataset.in || S.view !== 'sheet') return;
  const d = draftFor(cur()), pi = +el.dataset.pi;
  switch (el.dataset.in) {
    case 'num': d[pi].val = el.value; break;
    case 'rx': d[pi] = el.value; break;
    case 'ord': d[pi][+el.dataset.pos] = el.value === '' ? null : +el.value; break;
    case 'exp': d[pi][+el.dataset.si] = el.value.trim(); break;
    case 'pair': d[pi][el.dataset.k] = el.value === '' ? null : +el.value; break;
  }
  saveSession();
}
root.addEventListener('input', onField);
root.addEventListener('change', onField);
root.addEventListener('submit', ev => { ev.preventDefault(); });
root.addEventListener('keydown', ev => {
  if (ev.key === 'Escape' && S.menu) { S.menu = null; S.confirmReset = false; render(); return; }
  if (ev.key === 'Enter' && S.view === 'sheet' && ev.target.matches('input.input')) {
    ev.preventDefault();
    if (!S.graded[keyOf(cur())] && !S.blind) check();
  }
});

/* Flashcard keys work without focus on a button: Space or Enter shows the answer, 1 = missed it, 2 = got it. */
document.addEventListener('keydown', ev => {
  if (S.view !== 'cards' || !S.deck.length || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  if (ev.key === ' ' || ev.key === 'Enter') {
    if (ev.target.closest && ev.target.closest('button')) return;
    ev.preventDefault();
    if (!S.flip) { S.flip = true; render(); }
  } else if (S.flip && (ev.key === '1' || ev.key === '2')) rateCard(ev.key === '2');
});
window.addEventListener('pagehide', saveSession);

/* Exams finished before attempts were saved still have their grades in the session's drafts/graded.
   Each exam with no saved attempt, not open now, and all 12 grades there gets them back as one reviewable attempt. */
function recoverTries() {
  let added = false;
  EXAMS.forEach(e => {
    if ((S.store.tries[e.id] || []).length) return;
    if (S.mode === 'exam' && S.examId === e.id && S.queue.length && !S.done) return;
    const keys = e.questions.map(q => keyOf({ e: e.id, s: q.slot }));
    if (!keys.every(k => S.graded[k])) return;
    const pick = o => Object.fromEntries(keys.map(k => [k, o[k]]));
    addTry(e.id, { at: null, t: null, pts: keys.reduce((n, k) => n + S.graded[k].pts, 0), drafts: pick(S.drafts), graded: pick(S.graded) });
    added = true;
  });
  if (added) saveStore();
}
/* ---------- boot (keeps the run in progress across refreshes, closed tabs and live updates) ---------- */
function start(data) {
  let keep = data && data.s;
  if (!keep) { try { keep = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch (e) { /* storage unavailable */ } }
  try {
    if (keep && keep.bank === BANK && keep.queue.every(r => getQ(r))) {
      KEEP.forEach(k => { if (k in keep) S[k] = keep[k]; });
      S.deck = S.deck.filter(id => CARD[id]); S.deckAll = S.deckAll.filter(id => CARD[id]); S.deckMissed = S.deckMissed.filter(id => CARD[id]);
      /* Time away from the page does not count on the exam clock. */
      if (S.mode === 'exam' && S.queue.length && !S.done && !S.pause) S.t0 += Date.now() - keep.at;
      if (S.view !== 'home' && S.view !== 'cards' && S.view !== 'brief' && !S.queue.length) S.view = 'home';
      if (S.view === 'brief' && !S.briefSlots.every(s => SKILLS[s])) S.view = 'home';
      if (S.view === 'cards' && !SHOW_CARDS) S.view = 'home';
    }
  } catch (e) { /* a saved run that no longer fits the question bank is dropped */ }
  recoverTries();
  render();
}
window.claude?.hot?.snapshot?.(() => ({ s: snapshot() }));
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
