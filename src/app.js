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
/* Outside braces, ^ raises a number, a word or a parenthesized exponent: e^(−Ea/RT) → e with −Ea/RT raised. */
const rich = s => String(s).replace(/\{([^}]+)\}/g, (m, x) => '<span class="f">' + chem(x) + '</span>').replace(/\^\(([^)]+)\)|\^(\d+|[A-Za-z]+)/g, (m, a, b) => '<sup>' + (a || b) + '</sup>');
/* Bolds every number outside a formula, so the figures in an explanation are easy to find. Takes rich() output. */
const NUMBER = /[+−]?\d+(?:\.\d+)?(?:\/\d+)?(?:\s×\s10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)?|[½¼⅛]/g;
const boldNums = html => html.split(/(<span class="f">.*?<\/span>|<\/?[a-z][^>]*>)/).map((t, i) => i % 2 ? t : t.replace(NUMBER, '<strong>$&</strong>')).join('');
/* A worked step is "what to do || why it works". The reason is optional and is set below the action in a quieter color. */
const stepHTML = s => { const [act, why] = String(s).split(' || '); return `<span class="step__do">${boldNums(rich(act))}</span>${why ? `<span class="step__why"><span class="step__tag">Why:</span> ${boldNums(rich(why))}</span>` : ''}`; };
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
    if (!want.includes(f.sf)) return `Check your sig figs. You gave ${f.sf}; the data supports ${listOr(want)}.`;
  }
  if (p.dp != null) {
    const want = [].concat(p.dp);
    if (!want.includes(f.dp)) return p.atol != null
      ? `Check your decimal places. You gave ${f.dp}; the data supports ${listOr(want)}.`
      : `Check your decimal places. You gave ${f.dp}; the answer should have ${listOr(want)}. When you add or subtract, keep the fewest decimal places found in the data.`;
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
/* Each question bank (src/data.js, src/final-data.js) defines BOOK: storage keys, brand, formula sheet and slot-specific messages. */
const STORE_KEY = BOOK.store;
/* Bump when exam ids or slot numbers are reassigned, so saved scores and per-slot stats don't attach to different papers or topics. */
const BANK = 4;
/* Data saved at PREV_BANK is kept: exam ids listed in BOOK.renamed (old id → new id) are moved to their new names. */
const PREV_BANK = 3;
/* recent: per slot, the scores (share of the points, 0 to 1) of the last RECENT_N graded questions of that type, oldest
   first, from exams and practice. A practice answer given after a hint counts half. Mastery is their mean, so a type
   recovers once the student gets it right a few times. seen: per drill question ('P3:7'), { at, ok } of its last grading,
   so practice serves missed and unseen questions before ones already answered right.
   tries: per exam id, finished attempts newest first { at: finish time or null if unknown, t: time taken in ms or null,
   pts, drafts, graded }, so any of them can be reviewed later. `last` is the older one-attempt form, migrated on load.
   cycle: where the student is in exam → learn → practice, for one exam attempt { e: exam id, at: that attempt's
   finish time, slots: the question types not fully right, lowest score on that attempt first (byScore), step: 'learn' | 'practice' | 'done' }, or null.
   grading: when exams are graded, 'end' (after Submit, like the real exam) or 'each' (after each question). A setting,
   not progress, so it survives a bank change and Reset. */
const MAX_TRIES = 10;
const RECENT_N = 6;
const emptyStore = (grading = 'end') => ({ bank: BANK, best: {}, recent: {}, seen: {}, tries: {}, cycle: null, grading });
/* Renaming for data saved at PREV_BANK. Builds new objects, so FB → FC and FC → FD cannot collide.
   A drafts/graded key is id:slot[:run][:w]; only the id before the first ':' changes. */
const RENAMED = BOOK.renamed || {};
const renameId = id => RENAMED[id] || id;
const renameKey = k => { const i = k.indexOf(':'); return i < 0 ? renameId(k) : renameId(k.slice(0, i)) + k.slice(i); };
const renameKeys = (o, f) => o ? Object.fromEntries(Object.entries(o).map(([k, v]) => [f(k), v])) : o;
const renameTry = a => ({ ...a, drafts: renameKeys(a.drafts, renameKey), graded: renameKeys(a.graded, renameKey) });
function renameStore(s) {
  const tries = Object.fromEntries(Object.entries(s.tries || {}).map(([id, list]) => [renameId(id), list.map(renameTry)]));
  const last = s.last && Object.fromEntries(Object.entries(s.last).map(([id, a]) => [renameId(id), renameTry(a)]));
  return { ...s, bank: BANK, best: renameKeys(s.best, renameId), tries, last, cycle: s.cycle && { ...s.cycle, e: renameId(s.cycle.e) } };
}
function renameSession(k) {
  return { ...k, bank: BANK, examId: k.examId && renameId(k.examId), queue: (k.queue || []).map(r => ({ ...r, e: renameId(r.e) })),
    drafts: renameKeys(k.drafts, renameKey), graded: renameKeys(k.graded, renameKey) };
}
/* Adds one graded score to a type's recent list, keeping the last RECENT_N. */
function pushRecent(recent, slot, share) {
  const list = recent[slot] || (recent[slot] = []);
  list.push(Math.round(share * 1000) / 1000);
  if (list.length > RECENT_N) list.splice(0, list.length - RECENT_N);
}
/* Recent scores per slot from saved exam attempts, oldest attempt first, for stores kept before recent scores existed. */
function recentFromTries(tries) {
  const recent = {};
  Object.values(tries).flat().sort((a, b) => (a.at || 0) - (b.at || 0)).forEach(a => Object.entries(a.graded || {}).forEach(([k, g]) => {
    if (g && g.max) pushRecent(recent, k.split(':')[1], g.pts / g.max);
  }));
  return recent;
}
function loadStore() {
  try {
    let s = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    if (s.bank === PREV_BANK) s = renameStore(s);
    const same = s.bank === BANK;
    const tries = same ? s.tries || {} : {};
    if (same && s.last) Object.entries(s.last).forEach(([id, a]) => {
      if (!tries[id]) tries[id] = [{ at: null, pts: Object.values(a.graded).reduce((n, g) => n + (g ? g.pts : 0), 0), ...a }];
    });
    const cycle = same && s.cycle && tries[s.cycle.e] ? s.cycle : null;
    /* Older stores summed points over all time (stats); their recent scores are rebuilt from the saved attempts. */
    const recent = same && s.recent ? s.recent : recentFromTries(tries);
    return { ...emptyStore(s.grading === 'each' ? 'each' : 'end'), best: same ? s.best || {} : {}, recent, seen: same && s.seen || {}, tries, cycle };
  } catch (e) { return emptyStore(); }
}
/* Mean recent score on one question type (0 to 1), or null if none graded yet; lostShare is the rest. */
const mastery = s => { const r = S.store.recent[s]; return r && r.length ? r.reduce((a, b) => a + b, 0) / r.length : null; };
const lostShare = s => { const m = mastery(s); return m == null ? null : 1 - m; };
/* Question types, the one with the largest share of points lost first. */
const byLoss = slots => slots.slice().sort((a, b) => (lostShare(b) || 0) - (lostShare(a) || 0) || a - b);
/* Question types by their score on one exam attempt (share of its points earned), lowest first.
   Ties keep the byLoss order, so the type with more points lost overall goes first. */
const byScore = (slots, e, graded) => {
  const share = s => { const g = graded[keyOf({ e, s })]; return g && g.max ? g.pts / g.max : 1; };
  return byLoss(slots).sort((a, b) => share(a) - share(b));
};
/* Types below 80 % of their points, worst first. */
const needWork = () => byLoss(Object.keys(SKILLS).map(Number).filter(s => lostShare(s) > 0.2));
/* Adds a finished attempt to an exam's history, newest first, keeping the last MAX_TRIES. */
function addTry(id, a) { S.store.tries[id] = [a, ...(S.store.tries[id] || [])].slice(0, MAX_TRIES); }
function saveStore() { try { localStorage.setItem(STORE_KEY, JSON.stringify(S.store)); } catch (e) { /* storage unavailable */ } }

/* ---------- state ----------
   blind: answers stay hidden until the whole paper is submitted (real-exam conditions). Exams follow
   store.grading; practice runs never do.
   confirmRestart / confirmSubmit / confirmReset / confirmReview: the first click of a two-click action.
   done: the run is finished; the sheet then shows graded questions for review.
   t0/t1: exam start and finish times for the clock. pause: clock reading while an unfinished exam
   is left open on the home page (0 while the clock runs).
   step: 'learn' or 'practice' when the practice run is that step of the study cycle (store.cycle), else null.
   attemptAt: finish time of the exam attempt open on the results page, to point the study cycle at it. */
const S = {
  view: 'home', mode: 'exam', examId: null, idx: 0, queue: [], label: '', step: null, attemptAt: null,
  drafts: {}, graded: {}, menu: null, formula: false, confirmReset: false, confirmSubmit: false, confirmRestart: false, confirmReview: null, confirmReviewIdx: 0,
  blind: false, done: false, t0: 0, t1: 0, pause: 0,
  briefSlots: [], briefLabel: '', hints: {},
  store: loadStore()
};
/* The run in progress, saved so it survives a refresh or a closed tab (and live updates). */
const SESSION_KEY = BOOK.session;
const KEEP = ['view', 'mode', 'examId', 'idx', 'queue', 'label', 'step', 'attemptAt', 'drafts', 'graded', 'formula', 'blind', 'done', 't0', 't1', 'pause', 'briefSlots', 'briefLabel', 'hints'];
const snapshot = () => ({ bank: BANK, at: Date.now(), ...Object.fromEntries(KEEP.map(k => [k, S[k]])) });
function saveSession() { try { localStorage.setItem(SESSION_KEY, JSON.stringify(snapshot())); } catch (e) { /* storage unavailable */ } }
/* A ref points into an exam or a topic-practice set; both share the same shape. A ref with e 'G' is a generated
   question: GEN[slot] (from the bank's generator file, if it has one) builds it from the seed g, so the same ref
   always gives the same question, after a refresh too. */
const GENS = typeof GEN === 'undefined' ? {} : GEN;
const GEN_SET = { id: 'G', code: 'New', title: 'Fresh question', questions: [] };
const genCache = {};
function genQ(s, g) { const k = s + ':' + g; if (!genCache[k] && GENS[s]) genCache[k] = GENS[s](rngFrom(g)); return genCache[k]; }
const genRef = s => ({ e: 'G', s: +s, g: Math.floor(Math.random() * 2147483647) });
const examById = id => id === 'G' ? GEN_SET : EXAMS.find(e => e.id === id) || DRILLS.find(e => e.id === id);
const getQ = r => r.e === 'G' ? genQ(r.s, r.g) : examById(r.e).questions.find(q => q.slot === r.s);
/* w marks a worked example: an exam question shown with the student's graded answer, for reading, not answering. */
const keyOf = r => r.e + ':' + r.s + (r.g != null ? ':g' + r.g : '') + (r.n != null ? ':' + r.n : '') + (r.w ? ':w' : '');
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function newDraft(q) {
  return q.parts.map(p => {
    if (p.type === 'num') return { sign: null, val: '' };
    if (p.type === 'choice') return null;
    if (p.type === 'order') return [null, null, null];
    if (p.type === 'formation') return '';
    if (p.type === 'exponents') return p.species.map(() => '');
    if (p.type === 'formula' || p.type === 'species' || p.type === 'equation') return '';
    if (p.type === 'grid') return p.rows.map(() => p.cols.map(() => false));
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
/* ---------- typed formulas, species lists and equations ----------
   Charges go after ^ (Fe^3+, SO4^2-) or as superscripts; a state goes in parentheses at the end. */
const STATE_RE = /\((s|l|g|aq)\)$/i;
function speciesText(raw) {
  let t = String(raw).replace(/\s+/g, '').replace(/[₀-₉]/g, c => SUBS.indexOf(c)).replace(/[−–]/g, '-')
    .replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]*)([⁺⁻])/g, (m, d, sg) => '^' + [...d].map(c => SUPS.indexOf(c)).join('') + (sg === '⁺' ? '+' : '-'));
  let state = '';
  const sm = t.match(STATE_RE);
  if (sm) { state = '(' + sm[1].toLowerCase() + ')'; t = t.slice(0, -sm[0].length); }
  return { t, state };
}
const chargeText = (n, sign) => (n === 1 ? '' : String(n)) + sign;
/* The readings of one typed species, strict first: { f: formula with its charge, state, loose }.
   Without ^, "Cl-" and "NH4+" are 1− and 1+ ions. "Fe3+" or "SO42-" also get a loose reading with the last
   digit as the charge, accepted with a note, because "O2-" could mean O₂⁻ as well as O²⁻. */
function speciesReadings(raw) {
  const { t, state } = speciesText(raw);
  if (/^e(\^?-|\^-?1-?)?$/.test(t)) return [{ f: 'e^-', state: '', loose: false }];
  const caret = t.match(/\^([+-]?)(\d*)([+-]?)$/);
  if (caret && !!caret[1] !== !!caret[3]) return [{ f: t.slice(0, -caret[0].length) + '^' + chargeText(+(caret[2] || 1), caret[1] || caret[3]), state, loose: false }];
  const after = t.match(/^(.*[A-Za-z)\]])([+-])(\d+)$/);
  if (after) return [{ f: after[1] + '^' + chargeText(+after[3], after[2]), state, loose: false }];
  const m = t.match(/^(.*?[A-Za-z)\]])(\d*)([+-])$/);
  if (!m) return [{ f: t, state, loose: false }];
  const [, body, d, sg] = m, out = [{ f: body + d + '^' + sg, state, loose: false }];
  if (d) out.push({ f: body + d.slice(0, -1) + '^' + chargeText(+d.slice(-1), sg), state, loose: true });
  return out;
}
/* Splits a list or one side of an equation into terms. A + separates terms only when it is not part of a
   charge and the text after it starts a new species. */
function splitList(s) {
  s = String(s);
  const out = [];
  let cur = '', i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === '^') { const m = s.slice(i).match(/^\^(?:[+-]\d*|\d*[+-]?)/); cur += m[0]; i += m[0].length; continue; }
    if (c === ',' || c === ';' || (c === '+' && /^\s*(?:\d|[½¼⅛]|[A-Z]|\[|\((?!(?:aq|s|l|g)\))|e(?![a-z]))/.test(s.slice(i + 1)))) { out.push(cur); cur = ''; i++; continue; }
    cur += c; i++;
  }
  out.push(cur);
  return out.map(x => x.trim()).filter(Boolean);
}
const termOf = (raw, side) => {
  const m = String(raw).trim().match(/^(\d+(?:\.\d+)?(?:\/\d+)?|[½¼⅛])?\s*(.*)$/);
  return { side, c: m[1] ? parseCoef(m[1]) : 1, readings: speciesReadings(m[2]), raw: m[2] };
};
/* "A + B -> C" → terms with side 0 (left) or 1 (right); null without exactly one arrow. */
function parseEquation(s) {
  const sides = String(s).split(/→|⟶|->|=>|=/);
  if (sides.length !== 2) return null;
  return sides.flatMap((x, side) => splitList(x).map(t => termOf(t, side)));
}
const NA = /^\s*(n\s*\/?\s*a|none)\s*$/i, NR = /^\s*(n\s*\/?\s*r|no\s*reaction)\s*$/i;
function parseList(s) {
  if (NA.test(s)) return [{ side: 0, c: 1, readings: [{ f: 'N/A', state: '', loose: false }], raw: 'N/A' }];
  if (NR.test(s)) return [{ side: 0, c: 1, readings: [{ f: 'N/R', state: '', loose: false }], raw: 'N/R' }];
  return splitList(s).map(t => termOf(t, 0));
}
/* Each typed term takes the first answer term it matches, on its own side if it can. Leftover typed terms are extra. */
function matchTerms(typed, want) {
  const used = new Set(), res = want.map(() => null), extra = [];
  typed.forEach(t => {
    for (const r of t.readings) {
      let k = want.findIndex((w, j) => !used.has(j) && w.f === r.f && w.side === t.side);
      if (k < 0) k = want.findIndex((w, j) => !used.has(j) && w.f === r.f);
      if (k < 0) continue;
      used.add(k);
      res[k] = { side: t.side === want[k].side, c: t.c, coef: Math.abs(t.c - want[k].c) < 1e-6, state: r.state === want[k].state, loose: r.loose };
      return;
    }
    extra.push(t);
  });
  return { res, extra };
}
const wantTerms = (list, eq) => (eq ? parseEquation(list) : list.map(x => termOf(x, 0))).map(t => ({ side: t.side, c: t.c, f: t.readings[0].f, state: t.readings[0].state }));
const LOOSE_NOTE = 'Accepted, but put a ^ before a charge (Fe^3+, SO4^2-). Without it, the charge can be read as a subscript.';
const trapFor = (p, terms) => { for (const t of terms) for (const tr of p.traps || []) if (t.readings.some(r => r.f + r.state === tr.v || r.f === tr.v)) return tr.msg; return ''; };
function gradeSpecies(p, d) {
  if (!String(d).trim()) return { ok: false, score: 0, your: '—', msg: 'No answer entered.' };
  const typed = parseList(d), want = wantTerms(p.answer), { res, extra } = matchTerms(typed, want);
  const stateOk = r => !p.states || r.state;
  const right = res.filter(r => r && stateOk(r)).length, ok = right === want.length && !extra.length;
  const note = res.some(r => r && r.loose) ? LOOSE_NOTE : '';
  if (ok) return { ok, score: 1, your: esc(d), msg: '', note };
  /* A trap can be a right species in the wrong state (PbCl2(aq) for PbCl2(s)), which matches an answer term, so look at every typed term. */
  const trap = trapFor(p, typed);
  const msg = [trap, res.some(r => !r) ? (want[0].f === 'N/R' ? 'Nothing reacts here. Write N/R.' : want[0].f === 'N/A' ? 'This substance has no ions. Write N/A.' : 'You are missing at least one species.') : '',
    extra.length && !trap ? 'At least one species you wrote does not belong.' : '', res.some(r => r && !stateOk(r)) && !trap ? 'Check the states. Every product needs (s), (l), (g) or (aq).' : '', note].filter(Boolean).join(' ');
  return { ok, score: Math.max(0, right - extra.length) / want.length, your: esc(d), msg };
}
function gradeEquation(p, d) {
  if (!String(d).trim()) return { ok: false, score: 0, your: '—', msg: 'No answer entered.' };
  const typed = parseEquation(d);
  if (!typed) return { ok: false, score: 0, your: esc(d), msg: 'An equation needs exactly one arrow, like A + B -> C.' };
  const want = wantTerms(p.answer, true), { res, extra } = matchTerms(typed, want);
  const stateOk = r => p.states === false || r.state;
  const note = res.some(r => r && r.loose) ? LOOSE_NOTE : '';
  if (res.every(r => r && r.side && stateOk(r)) && !extra.length) {
    const k = res[0].c / want[0].c;
    if (res.every((r, i) => Math.abs(r.c - k * want[i].c) < 1e-6)) {
      if (Math.abs(k - 1) < 1e-6) return { ok: true, score: 1, your: esc(d), msg: '', note };
      return { ok: false, score: 0.5, your: esc(d), msg: k > 1 ? 'It balances, but the numbers are not the smallest possible. Divide every coefficient by ' + (Number.isInteger(+k.toFixed(6)) ? +k.toFixed(6) : 'their common factor') + '.' : 'It balances, but the coefficients must be whole numbers.' };
    }
  }
  const right = res.filter(r => r && r.side && r.coef && stateOk(r)).length;
  const both = extra.filter(t => typed.some(u => u !== t && u.side !== t.side && u.readings[0].f === t.readings[0].f));
  const msg = [trapFor(p, extra),
    res.some(r => !r) ? 'You are missing at least one species.' : '',
    both.length ? 'Leave out spectator ions. They are the same on both sides, so they cancel.' : extra.length && !trapFor(p, extra) ? 'At least one species you wrote does not belong.' : '',
    res.some((r, i) => r && !r.side) ? (res.some((r, i) => r && !r.side && want[i].f === 'e^-') ? 'Electrons are on the wrong side. A reduction gains electrons (left side). An oxidation loses them (right side).' : 'At least one species is on the wrong side of the arrow.') : '',
    res.some(r => r && !stateOk(r)) ? 'Check the states. Every species needs (s), (l), (g) or (aq).' : '',
    res.some(r => r && r.side && !r.coef) ? 'Check the coefficients. Count each kind of atom and the total charge on both sides: they must match.' : '', note].filter(Boolean).join(' ');
  return { ok: false, score: Math.max(0, right - extra.length) / want.length, your: esc(d), msg };
}
/* Element counts of a formula, with (…) and […] groups and hydrate dots (· or *); null if it cannot be read. */
function elementCounts(s) {
  const t = speciesText(s).t.replace(/\^.*$/, ''), total = {};
  for (const seg of t.split(/[·⋅*•]/)) {
    const m = seg.match(/^(\d*)(.*)$/), mult = +m[1] || 1, body = m[2], stack = [{}];
    let i = 0;
    if (!body) return null;
    while (i < body.length) {
      const c = body[i];
      if (c === '(' || c === '[') { stack.push({}); i++; continue; }
      if (c === ')' || c === ']') {
        i++; let n = ''; while (/\d/.test(body[i] || '')) n += body[i++];
        const top = stack.pop(); if (!stack.length) return null;
        for (const k in top) stack[stack.length - 1][k] = (stack[stack.length - 1][k] || 0) + top[k] * (+n || 1);
        continue;
      }
      const em = body.slice(i).match(/^([A-Z][a-z]?)(\d*)/);
      if (!em) return null;
      stack[stack.length - 1][em[1]] = (stack[stack.length - 1][em[1]] || 0) + (+em[2] || 1); i += em[0].length;
    }
    if (stack.length !== 1) return null;
    for (const k in stack[0]) total[k] = (total[k] || 0) + stack[0][k] * mult;
  }
  return total;
}
const sameCounts = (a, b) => a && b && Object.keys(a).length === Object.keys(b).length && Object.keys(a).every(k => a[k] === b[k]);
function gradeFormula(p, d) {
  if (!String(d).trim()) return { ok: false, score: 0, your: '—', msg: 'No answer entered.' };
  const got = elementCounts(d), want = elementCounts(p.answer);
  if (!got) return { ok: false, score: 0, your: esc(d), msg: 'This formula cannot be read. Start each element symbol with a capital letter, like CaCl2 or Fe2(SO4)3.' };
  if (sameCounts(got, want)) return { ok: true, score: 1, your: esc(d), msg: '' };
  const tr = (p.traps || []).find(t => sameCounts(got, elementCounts(t.v)));
  if (tr) return { ok: false, score: 0, your: esc(d), msg: tr.msg };
  const ks = Object.keys(want), k = got[ks[0]] / want[ks[0]];
  const multiple = Object.keys(got).length === ks.length && ks.every(e => got[e] === k * want[e]);
  return { ok: false, score: 0, your: esc(d), msg: multiple ? (k > 1 ? 'The ratio is right, but an empirical formula uses the smallest whole numbers. Divide every subscript by ' + (Number.isInteger(k) ? k : 'their common factor') + '.' : 'The ratio is right, but subscripts must be whole numbers.') : '' };
}
const termHTML = t => coefText(t.c) + rich('{' + t.f + t.state + '}');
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
    if (p.type === 'formula' || p.type === 'species' || p.type === 'equation') return String(x).trim() !== '';
    if (p.type === 'grid') return x.some(row => row.some(Boolean));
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
  if (isNaN(raw)) return { ok: false, score: 0, your: d.val ? esc(d.val) : '—', msg: d.val ? 'This number cannot be read. Type the number only, with no units, like 0.0158, 1.18e-3 or 1.18x10^-3.' : 'No answer entered.' };
  let v = raw, signNote = '';
  if (p.signed) {
    let sign = d.sign;
    if (raw < 0) sign = '-';
    if (!sign) return { ok: false, score: 0.5 * (Math.abs(Math.abs(raw) - Math.abs(p.answer)) <= Math.abs(p.answer) * p.tol ? 1 : 0), your: esc(d.val), msg: 'Pick + or − as well. The sign and the size are graded separately.' };
    v = (sign === '-' ? -1 : 1) * Math.abs(raw);
  }
  const your = (p.signed ? (v < 0 ? '−' : '+') : '') + esc(String(Math.abs(raw)).replace(/^-/, ''));
  const tolOk = p.atol != null ? Math.abs(v - p.answer) <= p.atol : Math.abs(v - p.answer) <= Math.abs(p.answer) * p.tol;
  if (tolOk) return { ok: true, score: 1, your: p.signed ? your : esc(d.val), msg: '', note: precisionNote(p, d.val) };
  const yourShow = p.signed ? your : esc(d.val);
  if (p.signed && Math.abs(Math.abs(v) - Math.abs(p.answer)) <= Math.abs(p.answer) * p.tol) {
    const why = (BOOK.signMsg || {})[q.slot] || 'The size is right but the sign is wrong. Heat released is −, heat absorbed is +. The sign of ΔH°rxn carries over.';
    return { ok: false, score: 0.5, your: yourShow, msg: why };
  }
  if (!p.signed && v < 0 && p.answer > 0 && Math.abs(-v - p.answer) <= (p.atol != null ? p.atol : p.answer * p.tol)) {
    const why = (BOOK.posMsg || {})[q.slot] || 'The size is right, but this value cannot be negative.';
    return { ok: false, score: 0.5, your: yourShow, msg: why };
  }
  for (const t of p.traps || []) {
    if (near(Math.abs(v), Math.abs(t.v), p)) return { ok: false, score: 0, your: yourShow, msg: t.msg };
  }
  const ratio = v / p.answer;
  if (p.atol == null && ratio > 0 && (Math.abs(ratio - 1000) < 30 || Math.abs(ratio - 0.001) < 0.00003))
    return { ok: false, score: 0, your: yourShow, msg: 'Your answer is 1000 times too big or too small. Check J vs kJ, or mL vs L.' };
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
    return { ok, score: d.filter((x, i) => x === p.answer[i]).length / p.answer.length, your, msg: dup ? 'You picked the same item twice. Use each one once.' : '' };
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
    const msg = ok ? '' : [missing ? 'At least one element is missing, or not written in its standard form (like O2(g), C(s)).' : '', extra ? 'At least one reactant does not belong. Use each element once, in its standard form.' : '', wrongCoef ? 'At least one coefficient is off. The coefficients must make exactly 1 mol of product.' : ''].filter(Boolean).join(' ');
    return { ok, score: Math.max(0, right - extra) / p.rows.length, your: String(d).trim() ? esc(d) : '—', msg };
  }
  if (p.type === 'exponents') {
    const vals = d.map(x => parseNum(x));
    const ok = vals.every((v, i) => v === p.answer[i]);
    return { ok, score: vals.filter((v, i) => v === p.answer[i]).length / p.answer.length, your: 'rate = k' + p.species.map((s, i) => rich('{' + s + '}') + '<sup>' + (d[i] === '' ? '?' : esc(d[i])) + '</sup>').join(''), msg: ok ? '' : 'The exponents are the orders found from the data, not the coefficients in the equation.' };
  }
  if (p.type === 'formula') return gradeFormula(p, d);
  if (p.type === 'species') return gradeSpecies(p, d);
  if (p.type === 'equation') return gradeEquation(p, d);
  if (p.type === 'grid') {
    const rowOk = p.rows.map((r, ri) => p.cols.every((c, ci) => d[ri][ci] === p.answer[ri].includes(ci)));
    const right = rowOk.filter(Boolean).length, ok = right === p.rows.length;
    const pick = ri => p.cols.filter((c, ci) => d[ri][ci]).join(', ') || 'nothing';
    const your = ok ? 'all right' : p.rows.map((r, ri) => rowOk[ri] ? '' : rich(r) + ': ' + pick(ri)).filter(Boolean).join('; ');
    return { ok, score: right / p.rows.length, your, msg: ok ? '' : `${right} of ${p.rows.length} rows fully right.` };
  }
  return { ok: false, score: 0, your: '', msg: '' };
}
function correctText(p) {
  if (p.type === 'num') return p.show;
  if (p.type === 'choice') return rich(p.options[p.answer]);
  if (p.type === 'order') return p.answer.map(i => rich(p.items[i])).join(' &lt; ');
  if (p.type === 'formation') return p.rows.map(r => coefText(r.coef) + rich(r.options[r.answer])).join(' + ') + ' → ' + rich(p.product);
  if (p.type === 'exponents') return 'rate = k' + p.species.map((s, i) => p.answer[i] === 0 ? '' : rich('{' + s + '}') + (p.answer[i] === 1 ? '' : '<sup>' + p.answer[i] + '</sup>')).join('');
  if (p.type === 'formula') return rich('{' + p.answer + '}');
  if (p.type === 'species') return wantTerms(p.answer).map(t => rich('{' + t.f + t.state + '}')).join(', ');
  if (p.type === 'equation') { const t = wantTerms(p.answer, true); return [0, 1].map(sd => t.filter(x => x.side === sd).map(termHTML).join(' + ')).join(' → '); }
  if (p.type === 'grid') return p.rows.map((r, ri) => rich(r) + ': ' + p.answer[ri].map(ci => p.cols[ci]).join(', ')).join('; ');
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

/* ---------- typing help: what the grader will read, and how to type it ---------- */
/* One typed term as the grader reads it (its strict reading). */
const speciesHTML = t => { const r = t.readings[0]; return coefText(t.c) + rich('{' + r.f.replace(/[*•⋅]/g, '·') + r.state + '}'); };
const unreadable = t => { const f = t.readings[0].f; return f !== 'e^-' && f !== 'N/A' && f !== 'N/R' && !elementCounts(f); };
const hint = s => `<span class="preview__hint">${s}</span>`;
const CAPS_HINT = bad => hint(`Can't read <span class="mono">${esc(bad)}</span>. Start every element symbol with a capital letter, like Fe or Cl.`);
const LOOSE_HINT = t => hint(`Tip: type <span class="mono">${esc(t.raw.replace(/(\d)([+-])$/, '^$1$2'))}</span> so the last digit is read as a charge.`);
/* The live "Reads as" line under a typed part: the answer as the grader will read it, never whether it is right.
   onField updates it on every keystroke without a re-render, so focus and the caret stay put. */
function readsAs(p, d) {
  const wrap = (body, extra = '') => `<span class="preview__k">Reads as</span> ${body}${extra ? ' ' + extra : ''}`;
  if (p.type === 'num') {
    const val = String(d.val).trim();
    if (!val) return '';
    const v = parseNum(val);
    if (isNaN(v)) return hint('Type a number only, with no units, like 0.0158 or 1.18e-3.');
    const signHint = p.signed && !d.sign && v >= 0 ? hint('Also pick + or −.') : '';
    /* Only scientific notation is worth echoing: a plain number reads as typed. */
    if (!/e|x|×|\*|\^/i.test(val)) return signHint;
    const [m, x] = v.toExponential(Math.min(20, Math.max(0, figs(val).sf - 1))).split('e');
    return wrap(`<span class="mono">${m.replace('-', '−')} × 10<sup>${(+x < 0 ? '−' : '') + Math.abs(+x)}</sup></span>`, signHint);
  }
  if (!String(d).trim()) return '';
  if (p.type === 'formula') {
    const { t, state } = speciesText(d);
    if (!elementCounts(d)) return CAPS_HINT(d);
    return wrap(rich('{' + t.replace(/[*•⋅]/g, '·') + state + '}'));
  }
  if (p.type === 'formation') return wrap(splitTerms(d).map(t => coefText(parseCoef(t.c)) + rich('{' + t.f + '}')).join(' + ') + ' → ' + rich(p.product));
  if (p.type === 'species') {
    const terms = parseList(d), bad = terms.find(unreadable), loose = terms.find(t => t.readings.length > 1);
    if (bad) return CAPS_HINT(bad.raw);
    const noState = p.states && terms.some(t => !t.readings[0].state && !/^N\/[AR]$/.test(t.readings[0].f));
    return wrap(terms.map(speciesHTML).join(', '), [noState ? hint('Give every product a state: (s), (l), (g) or (aq).') : '', loose ? LOOSE_HINT(loose) : ''].join(' ').trim());
  }
  if (p.type === 'equation') {
    const arrows = (String(d).match(/→|⟶|->|=>|=/g) || []).length;
    if (!arrows) return hint('No arrow yet. Put -> between the reactants and the products.');
    if (arrows > 1) return hint('Use only one arrow.');
    const terms = parseEquation(d), bad = terms.find(unreadable), loose = terms.find(t => t.readings.length > 1);
    if (bad) return CAPS_HINT(bad.raw);
    return wrap([0, 1].map(sd => terms.filter(t => t.side === sd).map(speciesHTML).join(' + ') || '…').join(' → '), loose ? LOOSE_HINT(loose) : '');
  }
  return '';
}
/* Notation help for a typed answer: one line, plus a fold of examples (you type → reads as). */
function typingHelp(p) {
  const ex = (typed, note) => [typed, typed === '->' ? '→' : rich('{' + typed.replace(/\*/g, '·') + '}'), note];
  const H = {
    formula: ['Type subscripts as plain numbers.', [ex('Fe2(SO4)3', 'subscripts are plain numbers'), ex('CuSO4*5H2O', 'a hydrate: * or · before the water')]],
    species: [`Separate species with commas${p.states ? ', and give each one a state' : ''}.`, [ex('Fe^3+', 'a charge goes after ^'), ex('SO4^2-', 'number first, then the sign'), ex('Cl^-', 'a charge of 1 needs only the sign'),
      ...(p.states ? [ex('BaSO4(s)', 'the state goes at the end')] : []), ['N/A', 'N/A', 'the substance has no ions'], ['N/R', 'N/R', 'no reaction happens']]],
    equation: [`Write reactants -> products, with the smallest whole-number coefficients${p.states === false ? '' : ' and a state on every species'}.`,
      [ex('->', 'the arrow'), ex('2H2O(l)', 'coefficient first, state last'), ex('Fe^3+(aq)', 'charge after ^, then the state'), ex('e^-', 'an electron'),
        ['H^+(aq) + OH^-(aq) -> H2O(l)', rich('{H^+(aq)} + {OH^-(aq)} → {H2O(l)}'), 'a whole equation']]],
    formation: ['Write each reactant as coefficient, formula and state, joined by +. Leave out a coefficient of 1.', [['1/2 O2(g)', '½ ' + rich('{O2(g)}'), 'fractions are fine'], ['C(s) + 2 H2(g)', rich('C(s) + 2 {H2(g)}'), 'two reactants']]]
  }[p.type];
  if (!H) return '';
  const rows = H[1].map(([t, r, n]) => `<tr><td class="mono">${esc(t)}</td><td>${r}</td><td class="muted">${n}</td></tr>`).join('');
  return `<p class="muted" style="font-size:var(--t-sm)">${p.help || H[0]} Spaces don't matter.</p>
    <details class="fold typing"><summary><span class="eyebrow">How to type it</span></summary><div class="table-wrap"><table class="datatable"><thead><tr><th>You type</th><th>Reads as</th><th>Note</th></tr></thead><tbody>${rows}</tbody></table></div></details>`;
}
const previewLine = (p, d, id) => `<p class="preview" id="${id}-pv">${readsAs(p, d)}</p>`;

/* ---------- part renderers ---------- */
function partState(res, i) { if (!res) return ''; return res.parts[i].ok ? ' is-right' : ' is-wrong'; }
function renderPart(q, p, i, d, res, base) {
  const lock = res ? ' disabled' : '';
  const id = `${base}-p${i}`;
  const label = p.label ? `<div class="part__label" id="${id}-l">${rich(p.label)}</div>` : '';
  if (p.type === 'num') {
    const signs = p.signed ? `<div class="choice" role="radiogroup" aria-label="Sign">${['+', '-'].map(sg => `<button type="button" class="choice__opt mono" role="radio" aria-checked="${d.sign === sg}" data-act="sign" data-pi="${i}" data-v="${sg}"${lock}>${sg === '-' ? '−' : '+'}</button>`).join('')}</div>` : '';
    return `<div class="part${partState(res, i)}">${label}<div class="row">${signs}<input class="input input--num" id="${id}" inputmode="decimal" autocomplete="off" spellcheck="false" placeholder="number" aria-labelledby="${id}-l" aria-describedby="${id}-pv" data-in="num" data-pi="${i}" value="${esc(d.val)}"${lock}>${p.unit ? `<span class="unit">${p.unit}</span>` : ''}</div>${res ? '' : previewLine(p, d, id)}</div>`;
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
    const input = `<input class="input input--rx" id="${id}" aria-label="Reactants, with coefficients and states" aria-describedby="${id}-pv" autocomplete="off" autocapitalize="off" spellcheck="false" data-in="rx" data-pi="${i}" value="${esc(d)}"${lock}>`;
    return `<div class="part formation${partState(res, i)}">${label}<div class="formation__line">${input}<span>→ ${rich(p.product)}</span></div>${res ? '' : previewLine(p, d, id) + typingHelp(p)}</div>`;
  }
  if (p.type === 'exponents') {
    const terms = p.species.map((s, si) => `<span class="ratelaw__term">${rich('{' + s + '}')}<input class="input" id="${id}-e${si}" aria-label="Order in ${esc(plain('{' + s + '}'))}" inputmode="numeric" autocomplete="off" data-in="exp" data-pi="${i}" data-si="${si}" value="${esc(d[si])}"${lock}></span>`).join('');
    return `<div class="part${partState(res, i)}">${label.replace('rate = k', '')}<div class="ratelaw"><span>rate = k</span>${terms}</div></div>`;
  }
  if (p.type === 'formula' || p.type === 'species' || p.type === 'equation') {
    const input = `<input class="input input--rx" id="${id}" aria-labelledby="${id}-l" aria-describedby="${id}-pv" autocomplete="off" autocapitalize="off" spellcheck="false" data-in="rx" data-pi="${i}" value="${esc(d)}"${lock}>`;
    /* The notation help shows once per question, under the first typed part of its kind; the preview under every one. */
    const first = q.parts.findIndex(x => x.type === p.type) === i;
    return `<div class="part formation${partState(res, i)}">${label}<div class="formation__line">${input}</div>${res ? '' : previewLine(p, d, id) + (first || p.help ? typingHelp(p) : '')}</div>`;
  }
  if (p.type === 'grid') {
    const cell = (ri, ci) => {
      const on = d[ri][ci], want = p.answer[ri].includes(ci);
      const cls = res ? (on && want ? ' is-right' : on !== want ? ' is-wrong' : '') : '';
      return `<td><button type="button" class="choice__opt${cls}" style="min-width:40px;min-height:32px;text-align:center" role="checkbox" aria-checked="${on}" aria-label="${esc(plain(p.rows[ri]))}: ${esc(p.cols[ci])}" data-act="cell" data-pi="${i}" data-r="${ri}" data-c="${ci}"${lock}>${on ? '✓' : ''}</button></td>`;
    };
    return `<div class="part">${label}<div class="table-wrap"><table class="datatable"><thead><tr><th>Substance</th>${p.cols.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${p.rows.map((r, ri) => `<tr><td>${rich(r)}</td>${p.cols.map((c, ci) => cell(ri, ci)).join('')}</tr>`).join('')}</tbody></table></div></div>`;
  }
  return '';
}

/* ---------- screen renderers ---------- */
/* The exam grading setting. Shown where it can matter: home, results, and an exam still being worked. */
function gradingSwitch() {
  if (!(S.view === 'home' || S.view === 'results' || (S.view === 'sheet' && examInProgress()))) return '<div></div>';
  const opts = [['end', 'At the end'], ['each', 'After each question']].map(([v, t]) =>
    `<button type="button" class="choice__opt" role="radio" aria-checked="${S.store.grading === v}" data-act="grading" data-v="${v}">${t}</button>`).join('');
  return `<div class="grading"><span class="eyebrow" id="grading-l">Grade exams</span><div class="choice choice--sm" role="radiogroup" aria-labelledby="grading-l">${opts}</div></div>`;
}
function topbar() {
  const onSheet = S.view === 'sheet';
  const restart = S.confirmRestart ? `<button type="button" class="btn btn--danger btn--sm" data-act="restart">Click again to restart</button>`
    : `<button type="button" class="btn btn--ghost btn--sm" data-act="restart">Restart</button>`;
  const sheetActions = onSheet ? `${restart}
      <button type="button" class="btn btn--secondary btn--sm" data-act="home">Exit ${S.mode === 'exam' ? 'exam' : runName()}</button>` : '';
  return `<header class="topbar">
    <button type="button" class="brand" data-act="home"><span class="brand__title">Chemiterp</span><span class="brand__mark">${BOOK.mark}</span></button>
    ${gradingSwitch()}
    <div class="topbar__actions">
      ${BOOK.other && !onSheet ? `<a class="btn btn--ghost btn--sm" href="${BOOK.other.href}">${BOOK.other.label}</a>` : ''}
      <button type="button" class="btn btn--ghost btn--sm" data-act="formula" aria-expanded="${S.formula}">${S.formula ? 'Hide' : 'Show'} formula sheet</button>
      ${sheetActions}
    </div>
  </header>${S.formula ? formulaSheet() : ''}`;
}
function formulaSheet() {
  return `<section class="card drawer formula" aria-label="Formula sheet"><h3>Constants and formulas</h3><dl>${BOOK.formula}</dl>${BOOK.ptable ? periodicTable() : ''}</section>`;
}
/* Grid row and column of element z in the usual layout, with La–Yb and Ac–No in two rows below (rows 9 and 10). */
function ptPos(z) {
  if (z <= 2) return [1, z === 1 ? 1 : 18];
  if (z <= 18) { const p = z <= 10 ? 2 : 3, o = z - (p === 2 ? 2 : 10); return [p, o <= 2 ? o : o + 10]; }
  if (z <= 54) return z <= 36 ? [4, z - 18] : [5, z - 36];
  const p = z <= 86 ? 6 : 7, o = z - (p === 6 ? 54 : 86);
  return o <= 2 ? [p, o] : o <= 16 ? [p + 3, o + 1] : [p, o - 14];
}
/* PTABLE (from the bank) lists [symbol, molar mass] in order of atomic number. */
function periodicTable() {
  const cells = PTABLE.map(([sym, m], i) => {
    const [r, c] = ptPos(i + 1);
    return `<div class="pt__el" style="grid-row:${r};grid-column:${c}"><span>${i + 1}</span><b>${sym}</b><span>${m}</span></div>`;
  }).join('');
  return `<h3>Periodic table</h3><div class="table-wrap"><div class="ptable" role="img" aria-label="Periodic table with atomic numbers and molar masses">${cells}</div></div>`;
}
/* Points available on a paper, and a score as a share of them (for the badge colors). */
const examTotal = e => e.questions.reduce((a, q) => a + q.pts, 0);
const scoreBadge = (pts, e) => { const p = pts / examTotal(e); return p >= 0.8 ? 'badge--ok' : p >= 0.6 ? 'badge--pen' : 'badge--bad'; };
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
      `<button type="button" class="menu__item" role="menuitem" data-act="review-exam" data-v="${e.id}" data-i="${i}"><span>${fmtWhen(a.at)}${i === 0 ? ' · latest' : ''}</span><span class="mono">${a.pts}/${examTotal(e)}</span></button>`).join('')}</div>` : ''}</div>`;
}
/* ---------- study cycle: exam → learn → practice → next exam ---------- */
const runName = () => S.step === 'learn' ? 'learning' : 'practice';
/* The next exam to take: the first not taken yet, else the one with the lowest best score. */
const nextExam = () => EXAMS.find(e => S.store.best[e.id] == null) || EXAMS.reduce((a, e) => S.store.best[e.id] < S.store.best[a.id] ? e : a);
/* The finished attempt the cycle is about: the one with the cycle's finish time, else the latest. */
function cycleAttempt() {
  const c = S.store.cycle, tries = (c && S.store.tries[c.e]) || [];
  return tries.find(a => a.at === c.at) || tries[0];
}
const listAnd = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : String(a[0]);
const slotList = slots => listAnd(slots.map(s => 'Q' + s));
/* The one thing to do now, with the stage of the cycle it belongs to (0 = outside the cycle). */
function nextStep() {
  const c = S.store.cycle;
  if (S.queue.length && !S.done) {
    const n = S.mode === 'exam' ? 1 : S.step === 'learn' ? 2 : S.step === 'practice' ? 3 : 0;
    const done = S.queue.filter(x => S.graded[keyOf(x)] || answered(x)).length;
    return { n, title: S.mode === 'exam' ? `Continue Exam ${examById(S.examId).code}` : `Continue ${runName()}: ${esc(S.label)}`,
      text: `${done} of ${S.queue.length} answered.`,
      actions: `<button type="button" class="btn btn--primary" data-act="resume">Resume</button><button type="button" class="btn btn--ghost" data-act="discard">Discard</button>` };
  }
  if (c && c.step !== 'done') {
    const code = examById(c.e).code, a = cycleAttempt(), k = c.slots.length;
    if (c.step === 'learn') return { n: 2, title: `Learn what you missed on Exam ${code}`,
      text: `You scored ${a ? a.pts : '—'}/${examTotal(examById(c.e))}. ${slotList(c.slots)} ${k > 1 ? 'were' : 'was'} not fully right. Read the worked solution for each, then try two like it.`,
      actions: `<button type="button" class="btn btn--primary" data-act="learn">Learn your ${k} mistake${k > 1 ? 's' : ''}</button>` };
    return { n: 3, title: `Practice what you missed on Exam ${code}`,
      text: `Redo ${k > 1 ? `the ${k} questions` : 'the question'} you missed (${slotList(c.slots)}), then a few fresh ones of each type.`,
      actions: `<button type="button" class="btn btn--primary" data-act="cycle-practice">Practice your misses</button>` };
  }
  const e = nextExam(), best = S.store.best[e.id];
  const text = best != null ? `Every exam is taken. Your lowest score is ${e.code} at ${best}/${examTotal(e)}, so start there.`
    : c && c.slots.length ? `You worked through your mistakes on Exam ${examById(c.e).code}. Now test yourself on a new paper.`
    : c ? `Exam ${examById(c.e).code} was fully right. Now test yourself on a new paper.`
    : S.store.grading === 'each' ? 'Work through the paper. Each answer is graded as soon as you check it, with its worked solution.'
    : 'Work the whole paper like the real exam. You see your score and the worked solutions after you submit.';
  return { n: 1, title: `${best != null ? 'Retake' : 'Take'} Exam ${e.code}`, text,
    actions: `<button type="button" class="btn btn--primary" data-act="start" data-v="${e.id}">${best != null ? 'Retake' : 'Start'} ${e.code}</button>` };
}
function nextCard() {
  const x = nextStep();
  const strip = ['Exam', 'Learn', 'Practice'].map((t, i) => `<span class="cycle__step${x.n === i + 1 ? ' is-now' : ''}"${x.n === i + 1 ? ' aria-current="step"' : ''}>${i + 1} ${t}</span>`).join('<span class="cycle__sep" aria-hidden="true">▸</span>');
  return `<section class="card next" aria-label="Next step">
      <span class="eyebrow">${x.n ? `Step ${x.n} of 3` : 'In progress'}</span>
      <h1>${x.title}</h1>
      <p>${x.text}</p>
      <div class="actions" style="padding-top:0">${x.actions}</div>
      <div class="cycle eyebrow">${strip}<span class="cycle__sep" aria-hidden="true">▸</span><span class="cycle__step">Next exam</span></div>
    </section>`;
}
function homeView() {
  const papers = EXAMS.map(e => {
    const best = S.store.best[e.id];
    return `<div class="paper">
      <div class="paper__code">${e.code}</div>
      <div class="paper__meta"><span class="paper__title">${e.title}</span><span class="muted" style="font-size:var(--t-sm)">${e.note} · ${e.questions.length} questions · ${examTotal(e)} pts</span></div>
      <div class="paper__right">${reviewControl(e)}${best == null ? '<span class="badge">Not taken</span>' : `<span class="badge ${scoreBadge(best, e)}">Best ${best}/${examTotal(e)}</span>`}
        <button type="button" class="btn btn--secondary btn--sm" data-act="start" data-v="${e.id}">${best == null ? 'Start' : 'Retake'}</button></div>
    </div>`;
  }).join('');
  /* Share of the possible points earned on one question type. */
  const rate = s => { const p = lostShare(s); return p == null ? null : 1 - p; };
  const rateBadge = p => p >= 0.8 ? 'badge--ok' : p >= 0.6 ? 'badge--pen' : 'badge--bad';
  const weak = needWork();
  const recentText = s => `${Math.round(rate(s) * 100)}% · last ${S.store.recent[s].length}`;
  const weakBlock = weak.length ? `<div class="weak">${weak.map(s =>
      `<button type="button" class="weak__row" data-act="practice-topic" data-v="${s}"><span>${SKILLS[s].name}</span><span class="badge ${rateBadge(rate(s))}">${recentText(s)}</span></button>`).join('')}</div>
      <button type="button" class="btn btn--secondary" data-act="practice-weak">Drill all</button>`
    : `<p class="muted" style="font-size:var(--t-sm)">Nothing yet. Topics where your recent score is below 80% show up here, lowest first. Click one to practice it.</p>`;
  const topicRows = Object.entries(SKILLS).map(([s, k]) => {
    const p = rate(s);
    const badge = p == null ? '<span class="badge">Not tried</span>' : `<span class="badge ${rateBadge(p)}">${recentText(s)}</span>`;
    return `<div class="weak__row topic"><button type="button" class="topic__name" data-act="practice-topic" data-v="${s}" aria-label="Practice ${esc(k.name)}"><span class="mono muted">Q${s}</span> ${k.name}</button>
      <span class="row">${badge}</span></div>`;
  }).join('');
  const topicMenu = `<details class="card fold"${S.confirmReset ? ' open' : ''}><summary><h2 style="font-size:var(--t-xl)">Practice one topic</h2></summary>
    <div style="display:grid;gap:var(--s4);padding-top:var(--s4)">
      <p class="muted" style="font-size:var(--t-sm)">Click a topic to practice it. The badge shows your average score on your last questions of that type (up to 6), in exams and practice. Each run serves questions you missed or have not seen, then fresh ones.</p>
      <div class="weak">${topicRows}</div>
      ${S.confirmReset ? `<button type="button" class="btn btn--danger btn--sm" style="justify-self:start" data-act="reset">Click again to erase progress</button>` : `<button type="button" class="btn btn--ghost btn--sm" style="justify-self:start" data-act="reset-ask">Reset saved progress</button>`}
    </div></details>`;
  const taken = EXAMS.filter(e => S.store.best[e.id] != null).length;
  const strong = Object.keys(SKILLS).filter(s => rate(s) >= 0.8).length;
  return `${topbar()}<main class="home">
    <section class="main-col">
      ${nextCard()}
      <div style="display:grid;gap:var(--s2)"><h2 style="font-size:var(--t-xl)">Practice exams</h2>
        <p class="eyebrow">Exams taken ${taken}/${EXAMS.length} · Topics at 80%+ ${strong}/${Object.keys(SKILLS).length}</p></div>
      <div class="papers">${papers}</div>
      ${topicMenu}
    </section>
    <aside class="side">
      <div class="card"><div style="display:grid;gap:var(--s4)"><h2 style="font-size:var(--t-xl)">Need more work</h2>${weakBlock}</div></div>
    </aside>
  </main>`;
}
/* Before a topic practice run: per topic, the rules from SKILLS. */
function briefView() {
  const many = S.briefSlots.length > 1;
  const begin = `<button type="button" class="btn btn--primary" data-act="begin">Start questions</button>`;
  const topics = S.briefSlots.map(s => {
    const k = SKILLS[s];
    return `<section class="brief">
      <header class="sheet__head"><div class="sheet__num"><span aria-hidden="true">${pad2(s)}</span><small>Question ${s} · ${k.name}</small></div></header>
      <div class="rules"><h3>Key ideas</h3><ul>${k.rules.map(r => `<li><span>${boldNums(rich(r))}</span></li>`).join('')}</ul></div>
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
  const answeredN = S.queue.filter(x => S.graded[keyOf(x)] || answered(x)).length;
  const where = S.mode === 'exam' ? `${answeredN} of ${total} answered` : `Problem ${S.idx + 1} of ${total}`;
  const head = `<header class="sheet__head">
      <div class="sheet__num"><span aria-hidden="true">${pad2(q.slot)}</span><small>${S.mode === 'exam' ? 'Question' : 'Question type'} ${q.slot} · ${SKILLS[q.slot].name}</small></div>
      <div class="sheet__meta">${r.w ? `Worked example · your answer on Exam ${examById(r.e).code}` : `${S.mode === 'exam' ? 'Exam' : 'Practice'} ${examById(r.e).code} · ${q.pts} pts`} · ${where}${clock}</div>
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
      : `<button type="button" class="btn ${left ? 'btn--secondary' : 'btn--primary'}" data-act="submit-ask">Submit exam${left ? ` (${left} unanswered)` : ''}</button>`;
    actions = `${nav(left ? 'btn--primary' : 'btn--secondary')}${submit}`;
  } else if (res) {
    const more = S.queue.some(x => !S.graded[keyOf(x)]);
    actions = `<button type="button" class="btn btn--primary" data-act="next">${!more ? (S.mode === 'exam' ? 'See results' : 'Finish practice') : (S.mode === 'exam' ? 'Next question' : 'Next problem')}</button>`;
  } else {
    const more = S.mode === 'practice' && !r.w && (S.hints[keyOf(r)] || 0) < hintsFor(q).length;
    actions = `<button type="button" class="btn btn--primary" data-act="check">Check answer</button>${more ? `<button type="button" class="btn btn--ghost" data-act="hint">${S.hints[keyOf(r)] ? 'Another hint' : 'Show a hint'}</button>` : ''}`;
  }
  const shown = !res && S.mode === 'practice' ? hintsFor(q).slice(0, S.hints[keyOf(r)] || 0) : [];
  const hintBox = shown.length ? `<div class="notice" aria-live="polite">${ICON.info}<span>${shown.map((h, i) => `<strong>Hint ${i + 1}.</strong> ${boldNums(rich(h))}`).join('<br>')}</span></div>` : '';
  actions = `<div class="actions">${actions}</div>`;
  return `${topbar()}<main>
    <article class="sheet">
      ${head}
      <div class="sheet__body">
        <div class="prompt">${rich(q.prompt)}</div>${data}${fig}
        <form class="parts" data-form="sheet" novalidate>${parts}</form>
        ${hintBox}
        ${actions}
        ${res ? feedbackView(q, res, r.w, S.queue.some(x => x.of === keyOf(r))) : ''}
      </div>
    </article></main>`;
}
/* Hints for a practice question, shown one at a time before Check: the question's own hints, else the "why" half of
   each step (never the "what to do" half, which holds the numbers and the answer). */
const hintsFor = q => [...new Set(q.hints || q.steps.map(s => String(s).split(' || ')[1]).filter(Boolean))];
/* worked: the question is a worked example of the student's exam answer, so the heading says so.
   retried: a missed practice question that added a fresh one of its type to the end of the run. */
function feedbackView(q, res, worked, retried) {
  const icon = res.allOk ? ICON.ok(2.6) : res.pts > 0 ? ICON.part(2.6) : ICON.bad(2.6);
  const head = worked ? 'Your exam answer, and how to solve it' : res.allOk ? 'Correct' : res.pts > 0 ? 'Partly right' : 'Incorrect';
  const rows = q.parts.map((p, i) => {
    const pr = res.parts[i];
    const ic = pr.ok ? ICON.ok() : pr.score > 0 ? ICON.part() : ICON.bad();
    const lbl = p.label ? rich(p.label).replace(/:$/, '') : 'Answer';
    const line = (k, v) => `<span><span class="rp__k">${k}</span> ${v}</span>`;
    const detail = pr.ok ? line(lbl + ':', correctText(p)) + (pr.note ? `<span class="rp__msg">${rich(pr.note)}</span>` : '')
      : `<span class="rp__lbl">${lbl}</span>${line('Your answer:', pr.your)}${line('Correct answer:', `<strong>${correctText(p)}</strong>`)}${pr.msg ? `<span class="rp__msg"><span class="rp__k">What went wrong:</span> ${rich(pr.msg)}</span>` : ''}`;
    return `<div class="rp">${ic}<div class="rp__body">${detail}</div></div>`;
  }).join('');
  const steps = q.steps.map(s => `<li>${stepHTML(s)}</li>`).join('');
  const rules = SKILLS[q.slot].rules.map(s => `<li><span>${boldNums(rich(s))}</span></li>`).join('');
  return `<section class="feedback" aria-live="polite">
    <div class="verdict">${icon}<div><h2>${head}</h2><span class="mono">${res.pts} / ${res.max} pts${res.h ? ` · ${res.h} hint${res.h > 1 ? 's' : ''} used` : ''}</span></div></div>
    <div class="results-parts">${rows}</div>
    <details class="work fold"${res.allOk ? '' : ' open'}><summary><h3>Step-by-step solution</h3></summary><ol>${steps}</ol></details>
    <details class="rules fold"${res.allOk ? '' : ' open'}><summary><h3>Key ideas for this question type</h3></summary><ul>${rules}</ul></details>
    ${worked ? `<div class="notice">${ICON.info}<span>Next, apply it: two questions of this type, checked as you go.</span></div>` : ''}
    ${retried ? `<div class="notice">${ICON.info}<span>A fresh question of this type was added to the end of this run, so you can try the skill again.</span></div>` : ''}
  </section>`;
}
const SCORE_RING = `<svg viewBox="0 0 220 130" aria-hidden="true"><path class="pencil pencil--bad" stroke-width="2.6" d="M38 100C12 76 20 34 74 18c56-16 122-6 134 34 12 42-34 66-98 68-48 2-82-12-92-36-8-20 6-40 30-52"/></svg>`;
/* One row per finished question, in paper order. Worked examples were graded in the exam, not in this run. */
const sessionRows = () => S.queue.map((r, i) => ({ i, r, q: getQ(r), g: S.graded[keyOf(r)] })).filter(x => x.g && !x.r.w);
const mark = g => g.allOk ? ICON.ok() : g.pts > 0 ? ICON.part() : ICON.bad();
const reviewBtn = i => `<button type="button" class="btn btn--ghost btn--sm" data-act="review" data-v="${i}" aria-label="See the solution to problem ${i + 1}">See solution</button>`;
const ptsBadge = g => `<span class="badge ${g.allOk ? 'badge--ok' : g.pts > 0 ? 'badge--pen' : 'badge--bad'}">${g.pts} / ${g.max}</span>`;
const LEGEND = `<p class="legend muted">${ICON.ok()} fully right · ${ICON.part()} partly right · ${ICON.bad()} wrong. Open any question with <em>See solution</em> to read how to solve it.</p>`;
function resultsView() {
  const e = examById(S.examId), done = sessionRows();
  const total = done.reduce((a, x) => a + x.g.pts, 0);
  const missed = done.filter(x => !x.g.allOk), n = e.questions.length;
  const rows = done.map(x => `<tr><td class="mono">${pad2(x.q.slot)}</td><td>${SKILLS[x.q.slot].name}</td><td>${ptsBadge(x.g)}</td><td>${mark(x.g)}</td><td>${reviewBtn(x.i)}</td></tr>`).join('');
  return `${topbar()}<main style="display:grid;gap:var(--s6);max-width:820px">
    <div class="score"><div class="score__fig">${SCORE_RING}<div style="text-align:center"><strong>${total}</strong><br><span>/ ${examTotal(e)}</span></div></div>
      <div style="display:grid;gap:var(--s3)"><span class="eyebrow">Exam ${e.code} · ${e.title}${S.t1 ? ' · ' + fmtTime(S.t1 - S.t0) : ''}</span>
        <h1 style="font-size:var(--t-2xl)">${missed.length ? `${n - missed.length} of ${n} fully right` : `All ${n} fully right`}</h1>
        <p class="muted">${missed.length ? 'Next: go through each question you missed. You read its worked solution, then try two like it.' : `Nothing to fix here. Next: ${nextExam().id === e.id ? 'retake it later' : `Exam ${nextExam().code}`}.`}</p>
        <div class="actions">${missed.length ? `<button type="button" class="btn btn--primary" data-act="learn-attempt">Learn your ${missed.length} mistake${missed.length > 1 ? 's' : ''}</button>`
          : nextExam().id !== e.id ? `<button type="button" class="btn btn--primary" data-act="start" data-v="${nextExam().id}">Start ${nextExam().code}</button>` : ''}
          <button type="button" class="btn btn--secondary" data-act="restart">Retake ${e.code}</button>
          <button type="button" class="btn btn--ghost" data-act="home">Home</button></div></div></div>
    <div style="display:grid;gap:var(--s3)"><div class="table-wrap"><table class="tally"><thead><tr><th>Q</th><th>Topic</th><th>Points</th><th>Mark</th><th><span class="sr-only">Solution</span></th></tr></thead><tbody>${rows}</tbody></table></div>${LEGEND}</div>
  </main>`;
}
function practiceDoneView() {
  const done = sessionRows(), right = done.filter(x => x.g.allOk).length;
  const rows = done.map(x => `<tr><td class="mono">${examById(x.r.e).code}·${pad2(x.q.slot)}</td><td>${SKILLS[x.q.slot].name}</td><td>${mark(x.g)}</td><td>${reviewBtn(x.i)}</td></tr>`).join('');
  const weakLeft = needWork().length > 0, e = nextExam();
  /* In the study cycle the next step leads; outside it, the old drill-again offer stays. */
  const [say, lead] = S.step === 'learn' ? ['Step 2 of 3 done. Next: redo the questions you missed, then fresh ones.', `<button type="button" class="btn btn--primary" data-act="cycle-practice">Practice your misses</button>`]
    : S.step === 'practice' ? ['Cycle done. Next: test yourself on a full paper.', `<button type="button" class="btn btn--primary" data-act="start" data-v="${e.id}">${S.store.best[e.id] != null ? 'Retake' : 'Start'} Exam ${e.code}</button>`]
    : ['', weakLeft ? `<button type="button" class="btn btn--primary" data-act="practice-weak">Drill Need more work again</button>` : ''];
  return `${topbar()}<main style="display:grid;gap:var(--s6);max-width:820px">
    <div style="display:grid;gap:var(--s3)"><span class="eyebrow">${S.step === 'learn' ? 'Learn' : 'Practice'} · ${esc(S.label)}</span>
      <h1 style="font-size:var(--t-2xl)">${right} of ${done.length} fully right</h1>
      ${say ? `<p class="muted">${say}</p>` : ''}
      <div class="actions">${lead}
        <button type="button" class="btn ${lead ? 'btn--ghost' : 'btn--primary'}" data-act="home">Home</button></div></div>
    <div style="display:grid;gap:var(--s3)"><div class="table-wrap"><table class="tally"><thead><tr><th>Set · Q</th><th>Topic</th><th>Mark</th><th><span class="sr-only">Solution</span></th></tr></thead><tbody>${rows}</tbody></table></div>${LEGEND}</div>
  </main>`;
}

/* ---------- flow ---------- */
const root = document.getElementById('app');
function render() {
  root.innerHTML = S.view === 'home' ? homeView() : S.view === 'sheet' ? sheetView() : S.view === 'results' ? resultsView() : S.view === 'brief' ? briefView() : practiceDoneView();
  saveSession();
}
function go(view, scrollTop = true) { S.view = view; S.menu = null; S.confirmReset = false; S.confirmSubmit = false; S.confirmRestart = false; S.confirmReview = null; render(); if (scrollTop) window.scrollTo(0, 0); }
/* Exams grade at the end (answers hidden until Submit, like the real exam) or after each question, per store.grading. */
const examInProgress = () => S.mode === 'exam' && S.queue.length && !S.done;
function startExam(id) {
  S.hints = {};
  S.mode = 'exam'; S.examId = id; S.idx = 0; S.label = ''; S.step = null; S.attemptAt = null;
  S.blind = S.store.grading !== 'each'; S.done = false; S.t0 = Date.now(); S.t1 = 0; S.pause = 0;
  S.queue = examById(id).questions.map(q => ({ e: id, s: q.slot }));
  S.queue.forEach(r => { delete S.drafts[keyOf(r)]; delete S.graded[keyOf(r)]; });
  go('sheet');
}
let practiceRun = Date.now();
/* Round-robin over per-topic lists, each shuffled, so topics alternate. */
function interleave(slotLists) {
  const lanes = slotLists.map(refs => shuffle(refs)), q = [];
  while (lanes.some(l => l.length)) lanes.forEach(l => { if (l.length) q.push(l.shift()); });
  return q;
}
/* Starts a practice run (answers checked as you go). step: 'learn' or 'practice' for the study cycle, else null. */
function runPractice(refs, label, step) {
  S.mode = 'practice'; S.idx = 0; S.label = label; S.step = step; S.blind = false; S.done = false; S.hints = {};
  S.queue = refs;
  go('sheet');
}
/* Topic practice: 6 questions for one type; for several, about 20 shared out (at least 2 each, 20 at most), types alternating. */
function startPractice(slots, label) {
  practiceRun++;
  const k = slots.length === 1 ? 6 : Math.max(2, Math.ceil(20 / slots.length));
  runPractice(interleave(slots.map(s => pickRefs(s, k))).slice(0, 20).map(r => ({ ...r, n: practiceRun })), label, null);
}
/* Learn step: per missed type, the exam question as a worked example (the student's graded answer, read-only),
   then two questions of that type from LEARN_SETS to apply it, checked as you go. */
function startLearn() {
  const c = S.store.cycle, a = cycleAttempt();
  if (!c || !a) { S.store.cycle = null; saveStore(); go('home'); return; }
  /* Lowest score on the attempt first (cycles saved before this were ordered by overall loss). */
  c.slots = byScore(c.slots, c.e, a.graded); saveStore();
  practiceRun++;
  const q = [];
  c.slots.forEach(s => {
    const k = keyOf({ e: c.e, s });
    if (a.graded[k]) {
      const w = { e: c.e, s, n: practiceRun, w: 1 };
      S.drafts[keyOf(w)] = a.drafts[k] || newDraft(getQ(w)); S.graded[keyOf(w)] = a.graded[k];
      q.push(w);
    }
    pickRefs(s, 2, LEARN_SETS).forEach(r => q.push({ ...r, n: practiceRun }));
  });
  runPractice(q, 'Exam ' + examById(c.e).code + ' mistakes', 'learn');
}
/* Practice step: the exact exam questions missed, blank again, then fresh ones of those types from PRACTICE_SETS. */
function startCyclePractice() {
  const c = S.store.cycle;
  if (!c || !c.slots.length) { go('home'); return; }
  /* Same order as Learn: the lowest score on the exam attempt first. */
  const a = cycleAttempt();
  if (a) { c.slots = byScore(c.slots, c.e, a.graded); saveStore(); }
  practiceRun++;
  const exact = c.slots.map(s => ({ e: c.e, s }));
  const fresh = interleave(c.slots.map(s => pickRefs(s, 3, PRACTICE_SETS))).slice(0, Math.max(0, 20 - exact.length));
  runPractice([...exact, ...fresh].map(r => ({ ...r, n: practiceRun })), 'Exam ' + examById(c.e).code + ' mistakes', 'practice');
}
/* Points the study cycle at the exam attempt open on the results page, at its learn step.
   The missed types are ordered by their score on this attempt, lowest first. */
function cycleFromResults() {
  const slots = byScore(sessionRows().filter(x => !x.g.allOk).map(x => x.q.slot), S.examId, S.graded);
  S.store.cycle = { e: S.examId, at: S.attemptAt, slots, step: slots.length ? 'learn' : 'done' };
  saveStore();
}
/* Reopens finished attempt i (0 = latest) at an exam on its results page, with every question reviewable.
   A run in progress would be replaced, so the first click asks before discarding it. */
function reviewExam(id, i) {
  const last = (S.store.tries[id] || [])[i];
  if (!last) { go('home'); return; }
  if (S.queue.length && !S.done && S.confirmReview !== id) { S.menu = null; S.confirmReview = id; S.confirmReviewIdx = i; render(); return; }
  S.mode = 'exam'; S.examId = id; S.idx = 0; S.label = ''; S.step = null; S.attemptAt = last.at; S.blind = false; S.done = true; S.t0 = 0; S.t1 = last.t || 0; S.pause = 0;
  S.queue = examById(id).questions.map(q => ({ e: id, s: q.slot }));
  S.queue.forEach(r => { const k = keyOf(r); S.drafts[k] = last.drafts[k]; S.graded[k] = last.graded[k]; });
  go('results');
}
/* Worked examples keep the exam answer they show; everything else starts blank. */
function restart() {
  if (S.mode === 'exam') { startExam(S.examId); return; }
  S.queue = S.queue.filter(r => !r.retry);
  S.queue.filter(r => !r.w).forEach(r => { delete S.drafts[keyOf(r)]; delete S.graded[keyOf(r)]; });
  S.hints = {}; S.idx = 0; S.done = false; go('sheet');
}
/* Topic practice opens with the things to know for its topics. The run in progress is untouched until Start questions. */
function showBrief(slots, label) { S.briefSlots = slots; S.briefLabel = label; go('brief'); }
/* Practice questions come from DRILLS, then from the generators. The study cycle splits the sets so learn and
   practice never share a hand-written question. */
const LEARN_SETS = DRILLS.slice(0, 2), PRACTICE_SETS = DRILLS.slice(2);
/* k questions of one type: drill questions missed last time (longest ago first), then drill questions never seen,
   then fresh generated ones. Drill questions already answered right come back only for a bank without generators. */
function pickRefs(slot, k, sets = DRILLS) {
  const last = r => S.store.seen[r.e + ':' + r.s], fixed = sets.map(d => ({ e: d.id, s: +slot })).filter(getQ);
  const byAge = list => list.sort((a, b) => last(a).at - last(b).at);
  const out = [...byAge(fixed.filter(r => last(r) && !last(r).ok)), ...shuffle(fixed.filter(r => !last(r)))].slice(0, k);
  while (out.length < k && GENS[slot]) out.push(genRef(slot));
  return [...out, ...byAge(fixed.filter(r => last(r) && last(r).ok))].slice(0, k);
}
function grade(r) {
  const q = getQ(r), res = gradeQ(q, draftFor(r)), k = keyOf(r);
  if (S.hints[k]) res.h = S.hints[k];
  S.graded[k] = res;
  pushRecent(S.store.recent, q.slot, (res.pts / res.max) * (res.h ? 0.5 : 1));
  if (DRILLS.some(d => d.id === r.e)) S.store.seen[r.e + ':' + r.s] = { at: Date.now(), ok: res.allOk };
}
/* A missed practice question adds a fresh generated one of its type to the end of the run, up to MAX_RETRIES per type. */
const MAX_RETRIES = 2;
function addRetry(r) {
  if (!GENS[r.s] || S.queue.filter(x => x.retry && x.s === r.s).length >= MAX_RETRIES) return;
  S.queue.push({ ...genRef(r.s), n: r.n, retry: 1, of: keyOf(r) });
}
function check() {
  const r = cur();
  grade(r);
  if (S.mode === 'practice' && !r.w && !S.graded[keyOf(r)].allOk) addRetry(r);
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
/* A finished exam starts a new study cycle at its learn step; finishing a cycle run moves the cycle on one step. */
function finish() {
  S.done = true;
  if (S.mode === 'exam') {
    S.t1 = Date.now(); S.attemptAt = S.t1;
    const total = sessionRows().reduce((a, x) => a + x.g.pts, 0);
    const prev = S.store.best[S.examId];
    if (prev == null || total > prev) S.store.best[S.examId] = total;
    const pick = o => Object.fromEntries(S.queue.map(r => [keyOf(r), o[keyOf(r)]]));
    addTry(S.examId, { at: S.t1, t: S.t1 - S.t0, pts: total, drafts: pick(S.drafts), graded: pick(S.graded) });
    cycleFromResults();
    saveStore(); go('results');
  } else {
    const c = S.store.cycle;
    if (S.step && c && c.step === S.step) c.step = S.step === 'learn' ? 'practice' : 'done';
    saveStore(); go('practiceDone');
  }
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
  if (act !== 'restart') S.confirmRestart = false;
  switch (act) {
    case 'home': if (S.view === 'sheet' && S.mode === 'exam' && !S.done) S.pause = Date.now() - S.t0; go('home'); break;
    case 'resume': if (S.pause) { S.t0 = Date.now() - S.pause; S.pause = 0; } go('sheet'); break;
    case 'discard': S.queue = []; S.drafts = {}; S.graded = {}; S.hints = {}; S.idx = 0; S.pause = 0; S.step = null; render(); break;
    case 'start': startExam(v); break;
    case 'review-exam': reviewExam(v, +t.dataset.i || 0); break;
    /* Restarting a run with answers in it wipes them, so the first click asks. */
    case 'restart':
      if (S.view === 'sheet' && !S.done && !S.confirmRestart && S.queue.some(x => !x.w && (S.graded[keyOf(x)] || answered(x)))) { S.confirmRestart = true; render(); }
      else restart();
      break;
    case 'grading':
      S.store.grading = v === 'each' ? 'each' : 'end'; saveStore();
      if (examInProgress()) { S.blind = S.store.grading === 'end'; S.confirmSubmit = false; }
      render(); break;
    case 'menu': S.menu = S.menu === v ? null : v; S.confirmReset = false; render(); break;
    case 'formula': S.formula = !S.formula; render(); break;
    case 'choose': { const d = draftFor(cur()); d[+t.dataset.pi] = +v; render(); break; }
    case 'sign': { const d = draftFor(cur()); d[+t.dataset.pi].sign = v; render(); break; }
    case 'cell': { const row = draftFor(cur())[+t.dataset.pi][+t.dataset.r]; row[+t.dataset.c] = !row[+t.dataset.c]; render(); break; }
    case 'check': check(); break;
    case 'hint': { const k = keyOf(cur()); S.hints[k] = (S.hints[k] || 0) + 1; render(); break; }
    case 'next': next(); break;
    case 'goto': case 'review': S.idx = +v; go('sheet'); break;
    case 'summary': go(S.mode === 'exam' ? 'results' : 'practiceDone'); break;
    case 'submit-ask': if (S.queue.every(answered)) submit(); else { S.confirmSubmit = true; render(); } break;
    case 'submit': submit(); break;
    case 'learn': startLearn(); break;
    case 'learn-attempt': cycleFromResults(); startLearn(); break;
    case 'cycle-practice': startCyclePractice(); break;
    case 'practice-weak': {
      const slots = needWork();
      if (slots.length) showBrief(slots, 'Need more work'); else go('home');
      break;
    }
    case 'practice-topic': showBrief([+v], SKILLS[v].name); break;
    case 'begin': startPractice(S.briefSlots, S.briefLabel); break;
    case 'reset-ask': S.confirmReset = true; render(); break;
    case 'reset': S.store = emptyStore(S.store.grading); saveStore(); S.menu = null; S.confirmReset = false; render(); break;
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
  }
  const pv = el.id && document.getElementById(el.id + '-pv');
  if (pv) pv.innerHTML = readsAs(getQ(cur()).parts[pi], d[pi]);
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
    if (keep && keep.bank === PREV_BANK) keep = renameSession(keep);
    if (keep && keep.bank === BANK && keep.queue.every(r => getQ(r))) {
      KEEP.forEach(k => { if (k in keep) S[k] = keep[k]; });
      /* Time away from the page does not count on the exam clock. */
      if (S.mode === 'exam' && S.queue.length && !S.done && !S.pause) S.t0 += Date.now() - keep.at;
      if (S.view !== 'home' && S.view !== 'brief' && !S.queue.length) S.view = 'home';
      if (S.view === 'brief' && !S.briefSlots.every(s => SKILLS[s])) S.view = 'home';
      /* The flashcard view is gone; a session saved on it opens at home. */
      if (!['home', 'brief', 'sheet', 'results', 'practiceDone'].includes(S.view)) S.view = 'home';
    }
  } catch (e) { /* a saved run that no longer fits the question bank is dropped */ }
  recoverTries();
  render();
}
window.claude?.hot?.snapshot?.(() => ({ s: snapshot() }));
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
