/* ---------- Question bank: 10 practice papers x 12 problem types (3F, 3G and 3H are harder; 3I and 3J are the hardest) ----------
   Scope: Ch 9 Thermochemistry, Ch 10 Gases, Ch 11 Intermolecular forces, Ch 14 Kinetics (see CLAUDE.md, "Exam scope"). */
/* Bank config read by app.js: storage keys, brand, formula sheet and slot-specific grading messages. */
const BOOK = {
  mark: 'CHEM 135 · Exam 3', store: 'exam3trainer.v1', session: 'exam3trainer.session.v1',
  signMsg: { 3: 'ΔH°rxn = products − reactants. Flipping the order flips the sign.', 4: 'The magnitude is right but the sign is not. Heat or work going into the system is +, out of the system is −.' },
  posMsg: { 9: 'k is always positive. For zero and first order, k = −slope, so drop the minus sign from the slope.' },
  formula: `
    <dt>Gas constant</dt><dd><i>R</i> = 0.082057 L·atm/(mol·K)<br><i>R</i> = 8.3144 J/(mol·K)</dd>
    <dt>Avogadro's number</dt><dd><i>N</i><sub>A</sub> = 6.0221 × 10<sup>23</sup> mol<sup>−1</sup></dd>
    <dt>Heat and work</dt><dd>Δ<i>E</i> = <i>q</i> + <i>w</i><br><i>w</i> = −<i>P</i>Δ<i>V</i>, 1 L·atm = 101.3 J<br><i>q</i> = <i>m</i>·<i>C</i><sub>s</sub>·Δ<i>T</i>, <i>q</i><sub>rxn</sub> = −<i>q</i><sub>cal</sub></dd>
    <dt>Standard enthalpy</dt><dd>ΔH°<sub>rxn</sub> = ΣΔH°<sub>f</sub>(products) − ΣΔH°<sub>f</sub>(reactants)</dd>
    <dt>Ideal gas, Dalton</dt><dd><i>PV</i> = <i>nRT</i><br><i>P</i><sub>total</sub> = <i>P</i><sub>A</sub> + <i>P</i><sub>B</sub> + …<br><i>T</i><sub>K</sub> = <i>T</i><sub>°C</sub> + 273.15<br><i>d</i> = <i>PM</i>/<i>RT</i><br>1 atm = 760 mmHg = 760 torr = 101325 Pa</dd>
    <dt>Clausius–Clapeyron</dt><dd>ln <i>P</i> = <i>b</i> − <span class="frac"><span>ΔH<sub>vap</sub></span><span><i>RT</i></span></span><br>ln<span class="frac"><span><i>P</i><sub>2</sub></span><span><i>P</i><sub>1</sub></span></span> = −<span class="frac"><span>ΔH<sub>vap</sub></span><span><i>R</i></span></span>(<span class="frac"><span>1</span><span><i>T</i><sub>2</sub></span></span> − <span class="frac"><span>1</span><span><i>T</i><sub>1</sub></span></span>)</dd>
    <dt>Rate laws</dt><dd>for <i>a</i>A → products, rate = −<span class="frac"><span>1</span><span><i>a</i></span></span><span class="frac"><span>d[A]</span><span>d<i>t</i></span></span><br>Integrated laws below use the loss of A: −<span class="frac"><span>d[A]</span><span>d<i>t</i></span></span> = <i>k</i>[A]<sup><i>n</i></sup></dd>
    <dt>0th order</dt><dd>rate = <i>k</i><br>[A] = [A]<sub>0</sub> − <i>kt</i><br><i>t</i><sub>½</sub> = <span class="frac"><span>[A]<sub>0</sub></span><span>2<i>k</i></span></span></dd>
    <dt>1st order</dt><dd>rate = <i>k</i>[A]<br>ln<span class="frac"><span>[A]</span><span>[A]<sub>0</sub></span></span> = −<i>kt</i><br><i>t</i><sub>½</sub> = <span class="frac"><span>ln 2</span><span><i>k</i></span></span></dd>
    <dt>2nd order</dt><dd>rate = <i>k</i>[A]<sup>2</sup><br><span class="frac"><span>1</span><span>[A]</span></span> − <span class="frac"><span>1</span><span>[A]<sub>0</sub></span></span> = <i>kt</i><br><i>t</i><sub>½</sub> = <span class="frac"><span>1</span><span>[A]<sub>0</sub><i>k</i></span></span></dd>
    <dt>Arrhenius</dt><dd><i>k</i> = <i>A</i>·e<sup>−<i>E</i><sub>a</sub>/<i>RT</i></sup><br>ln<span class="frac"><span><i>k</i><sub>2</sub></span><span><i>k</i><sub>1</sub></span></span> = −<span class="frac"><span><i>E</i><sub>a</sub></span><span><i>R</i></span></span>(<span class="frac"><span>1</span><span><i>T</i><sub>2</sub></span></span> − <span class="frac"><span>1</span><span><i>T</i><sub>1</sub></span></span>)</dd>`
};

const KS = ['k₁', 'k₋₁', 'k₂', 'k₋₂'];
const TSS = ['TS₁', 'TS₂'];
const THERM = ['Exothermic', 'Endothermic', 'Thermoneutral'];
const ORDERS = ['Zero order', 'First order', 'Second order'];
const H_OPTS = ['{H2(g)}', '{H(g)}', '{H2O(l)}'];
const O_OPTS = ['{O2(g)}', '{O(g)}', '{O3(g)}'];
const N_OPTS = ['{N2(g)}', '{N(g)}', '{N2(l)}'];
const S_OPTS = ['{S8(s)}', '{S(s)}', '{S8(g)}'];
const YN = ['Yes', 'No'];

const SKILLS = {
  1: { name: 'Formation reactions', rules: [
    'A formation reaction makes exactly 1 mol of the compound, so fractions like ½ or ⅛ on the elements are normal.',
    'Every element is written in its standard state at 25 °C and 1 atm: {H2(g)}, {N2(g)}, {O2(g)}, {F2(g)}, {Cl2(g)}, {Br2(l)}, {I2(s)}, C(s, graphite), {S8(s)}, {P4(s)}, metals as (s), noble gases as single atoms (g).',
    'Coefficient = atoms of that element in the formula ÷ atoms per molecule of the element (2 for {H2}, 8 for {S8}, 4 for {P4}).'] },
  2: { name: 'Enthalpy for a given amount', rules: [
    'ΔH°rxn belongs to the equation as written: it is the heat for the number of moles shown by the coefficients.',
    'Path: grams → moles of that substance → × (ΔH°rxn ÷ its coefficient).',
    'The sign carries through. Exothermic stays negative, endothermic stays positive.'] },
  3: { name: 'ΔH°rxn from formation enthalpies', rules: [
    'ΔH°rxn = Σ n·ΔH°f(products) − Σ n·ΔH°f(reactants).',
    'Multiply every ΔH°f by its coefficient before adding.',
    'Elements in their standard state have ΔH°f = 0.',
    'The state matters: {H2O(l)} and {H2O(g)} have different ΔH°f values.'] },
  4: { name: 'Heat, work and Hess\'s law', rules: [
    'ΔE = q + w. Heat absorbed by the system and work done on it are positive; heat released and work done by it are negative.',
    'Work against a constant outside pressure: w = −PΔV. Expansion (ΔV > 0) gives w < 0. 1 L·atm = 101.3 J.',
    'Calorimetry: q = m·Cs·ΔT (or q = C·ΔT for a whole calorimeter). The reaction\'s heat is the opposite: q(rxn) = −q(cal). At constant pressure q = ΔH.',
    'Hess\'s law: reverse an equation → flip the sign of ΔH. Multiply an equation → multiply ΔH by the same factor. Add equations → add their ΔH values.'] },
  5: { name: 'Mass of a gas mixture', rules: [
    'Get total moles from PV = nRT with the total pressure. Use L, atm, K and R = 0.082057 L·atm/(mol·K).',
    'T(K) = T(°C) + 273.15, and 1 mL = 0.001 L.',
    'Mole fraction χ = partial pressure ÷ total pressure (Dalton\'s law).',
    'Mass = n(total) × Σ χᵢ·Mᵢ, which is the same as adding nᵢ·Mᵢ for each gas.'] },
  6: { name: 'Gas density, molar mass and gases over water', rules: [
    'Density of a gas: d = P·M ÷ (R·T). Turned around, molar mass M = d·R·T ÷ P.',
    'Gas laws at fixed n: P₁V₁ = P₂V₂ (Boyle, fixed T) and V₁ ÷ T₁ = V₂ ÷ T₂ (Charles, fixed P, T in kelvin).',
    'Gas collected over water is wet: P(gas) = P(total) − P(H2O). Use the dry-gas pressure in PV = nRT.',
    'Pressure units: 1 atm = 760 mmHg = 760 torr = 101325 Pa.'] },
  7: { name: 'Intermolecular forces and vapor pressure', rules: [
    'Every molecule has dispersion forces. Polar molecules also have dipole–dipole forces. H bonded to N, O or F gives hydrogen bonding. Ions in a polar solvent give ion–dipole forces.',
    'A molecule is polar only if it has polar bonds that do not cancel by symmetry ({CO2}, {CCl4} and {BF3} are nonpolar).',
    'Clausius–Clapeyron, two points: ln(P₂ ÷ P₁) = −(ΔHvap ÷ R)·(1/T₂ − 1/T₁). Use R = 8.314 J/(mol·K), T in kelvin, ΔHvap in J/mol.',
    'At the normal boiling point the vapor pressure is 760 torr (1 atm).'] },
  8: { name: 'Intermolecular-force rankings', rules: [
    'Stronger intermolecular forces → higher boiling point, ΔHvap, surface tension and viscosity, and lower vapor pressure.',
    'Hydrogen bonding > dipole–dipole > dispersion for molecules of similar size. More H-bonding sites (O–H, N–H) → stronger.',
    'Dispersion grows with molar mass (more electrons, more polarizable) and with a longer, less branched shape.',
    'A large molecule with only dispersion can beat a small polar one: compare sizes before deciding.'] },
  9: { name: 'Order and k from a plot', rules: [
    '[A] vs t is a straight line → zero order. k = −slope, units M/time.',
    'ln[A] vs t is a straight line → first order. k = −slope, units 1/time.',
    '1/[A] vs t is a straight line → second order. k = slope, units M⁻¹·time⁻¹.',
    'Take the time unit (s or min) from the plot\'s axis.'] },
  10: { name: 'Rate laws and rate changes', rules: [
    'Rate = k[A]ᵐ[B]ⁿ. The orders m and n are given or measured; they are not the equation\'s coefficients.',
    'New rate ÷ old rate = (change in [A])ᵐ × (change in [B])ⁿ.',
    'Initial-rates method: pick two runs where only one concentration changes. Rate ratio = (concentration ratio)ᵐ, so m = log(rate ratio) ÷ log(conc. ratio).',
    'Halving a concentration is a factor of ½. A zero-order species does not change the rate. One compound can change two concentrations: doubling HBr doubles both [H⁺] and [Br⁻].'] },
  11: { name: 'Rates, half-life and Arrhenius', rules: [
    'For aA + bB → cC + dD, rate = −(1/a)Δ[A]/Δt = −(1/b)Δ[B]/Δt = (1/c)Δ[C]/Δt = (1/d)Δ[D]/Δt.',
    'First order: t½ = ln 2 ÷ k = 0.693 ÷ k, the same at any concentration. ln([A] ÷ [A]₀) = −kt. After n half-lives, (½)ⁿ is left.',
    'Arrhenius, two points: ln(k₂ ÷ k₁) = −(Ea ÷ R)·(1/T₂ − 1/T₁), with R = 8.314 J/(mol·K) and T in kelvin.',
    'Higher Ea → k changes more with temperature. A catalyst lowers Ea by giving a new path; it is not used up.'] },
  12: { name: 'Reading energy diagrams', rules: [
    'Overall ΔH: compare products with reactants. Lower products → exothermic. Higher → endothermic.',
    'Forward barrier = TS minus the valley on its left. Reverse barrier = TS minus the valley on its right.',
    'With equal frequency factors A, the biggest barrier gives the smallest k and the smallest barrier the largest k.',
    'The rate-determining TS is the biggest climb from the lowest valley before it. Usually that is simply the highest TS.'] }
};

/* helpers */
const num = (answer, o = {}) => ({ type: 'num', answer, tol: 0.02, ...o });
const ch = (label, options, answer, o = {}) => ({ type: 'choice', label, options, answer, ...o });
const ord = (label, items, answer) => ({ type: 'order', label, items, answer });

function energyQ(levels, a) {
  return {
    slot: 12, pts: 8,
    prompt: 'The reaction {2A} + B → {2D} happens in two steps:<div class="eq">(1)  {2A} ⇌ C   (k₁, k₋₁)<br>(2)  B + C ⇌ {2D}   (k₂, k₋₂)</div>Use the energy diagram to answer. Assume the frequency factors A are the same for every elementary step.',
    figure: { kind: 'energy', levels },
    parts: [
      ch('a) Is the overall reaction {2A} + B → {2D}:', THERM, a.therm, { inline: true }),
      ch('b) Which rate constant is the smallest?', KS, a.small, { inline: true }),
      ch('Which rate constant is the largest?', KS, a.large, { inline: true }),
      ch('c) Which transition state controls the overall rate?', TSS, a.ts, { inline: true })
    ],
    steps: a.steps
  };
}

const EXAMS = [
/* ================= EXAM 3A ================= */
{ id: 'A', code: '3A', title: 'Practice exam', note: 'Modeled based on practice Exam 3s', questions: [
  { slot: 1, pts: 8,
    prompt: 'Write the balanced formation reaction for {NH4ClO4(s)}. Show the state of every chemical.',
    parts: [{ type: 'formation', product: '{NH4ClO4(s)}', rows: [
      { el: 'N', options: N_OPTS, answer: 0, coef: 1 / 2 },
      { el: 'H', options: H_OPTS, answer: 0, coef: 2 },
      { el: 'Cl', options: ['{Cl2(g)}', 'Cl(g)', '{Cl2(l)}'], answer: 0, coef: 1 / 2 },
      { el: 'O', options: O_OPTS, answer: 0, coef: 2 }] }],
    steps: [
      'A formation reaction makes exactly 1 mol of one compound from its elements, each in its standard state: the most stable form at 25 °C and 1 atm. || Starting every compound from the same point is what lets ΔH°f values be compared and combined.',
      'Count atoms in {NH4ClO4}: N = 1, H = 4, Cl = 1, O = 4. || Atoms are conserved, so every atom in the product must be supplied by an element on the left. This count fixes the whole equation.',
      'Standard states: {N2(g)}, {H2(g)}, {Cl2(g)}, {O2(g)}. || All four are gases made of two-atom molecules. A single H, N, O or Cl atom has an unpaired electron, so two atoms bond to each other, and that molecule is the stable form at 25 °C.',
      'Coefficients: {N2} = ½, {H2} = 4 ÷ 2 = 2, {Cl2} = ½, {O2} = 4 ÷ 2 = 2. || The compound\'s coefficient is fixed at 1, so the elements take whatever numbers balance it. A fraction is fine because it means a fraction of a mole, not a piece of a molecule.',
      'Answer: ½ {N2(g)} + {2H2(g)} + ½ {Cl2(g)} + {2O2(g)} → {NH4ClO4(s)}. || Check it: the atoms on the left add up to the formula, every element is in its standard state, and exactly 1 mol of product forms.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that produces 25.00 g of Fe(s).<div class="eq">{Fe2O3(s)} + 3CO(g) → 2Fe(s) + {3CO2(g)}    ΔH°rxn = −24.8 kJ</div><p class="data">Molar mass: Fe = 55.845 g/mol</p>',
    parts: [num(-5.55, { label: 'Enthalpy change', signed: true, unit: 'kJ', sf: 3, show: '−5.55 kJ', traps: [
      { v: -11.1, msg: 'The −24.8 kJ is for 2 mol Fe. Divide by 2 to get the heat per mole of Fe.' },
      { v: -310, msg: 'You multiplied grams by kJ. Convert 25.00 g of Fe to moles first.' }] })],
    steps: [
      'ΔH°rxn belongs to the equation exactly as written: it is the heat for the number of moles shown by the coefficients. || Heat is an extensive quantity, so it scales with how much reacts. The plan is to find the moles that react and scale the heat to match.',
      'Moles of Fe: 25.00 g ÷ 55.845 g/mol = 0.4477 mol. || Convert to moles first because the equation counts particles, not grams.',
      'The −24.8 kJ is for 2 mol Fe, which is −12.4 kJ per mol Fe. || The coefficient is the link between one run of the equation as written and moles of this substance.',
      'ΔH = 0.4477 mol × (−24.8 kJ ÷ 2 mol) = −5.55 kJ. || The answer is negative because the reaction is exothermic: forming the bonds in the products releases more energy than breaking the bonds in the reactants takes, so heat leaves the system.'] },
  { slot: 3, pts: 8,
    prompt: 'Use the data table to calculate ΔH°rxn, in kJ, for<div class="eq">{2H2S(g)} + {3O2(g)} → {2SO2(g)} + {2H2O(l)}</div>',
    data: [['{H2S(g)}', '−20.6'], ['{O2(g)}', '0'], ['{SO2(g)}', '−296.8'], ['{H2O(l)}', '−285.8']],
    parts: [num(-1124.0, { label: 'ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '−1124.0 kJ', traps: [
      { v: -562.0, msg: 'You left out the coefficients. Every species here has a coefficient of 2 or 3.' },
      { v: -1206.4, msg: 'You added the reactant term instead of subtracting it. ΔH°rxn = products − reactants.' }] })],
    steps: [
      'Enthalpy is a state function: ΔH depends only on where the reaction starts and ends, not on the path (Hess\'s law). || So picture two stages. First take the reactants apart into their elements, which is the reverse of forming them: −Σ n·ΔH°f(reactants). Then build the products from those elements: +Σ n·ΔH°f(products). Adding the stages gives products − reactants.',
      'Products: 2(−296.8) + 2(−285.8) = −593.6 − 571.6 = −1165.2 kJ. || Each ΔH°f is the heat per mole of that substance, so it is multiplied by the coefficient to match the moles in the equation.',
      'Reactants: 2(−20.6) + 3(0) = −41.2 kJ. || An element in its standard state has ΔH°f = 0: it is the starting point of the scale, and forming an element from itself changes nothing.',
      'ΔH°rxn = −1165.2 − (−41.2) = −1124.0 kJ. || The result is negative: the products are lower in enthalpy than the reactants, so the difference leaves as heat (exothermic).'] },
  { slot: 4, pts: 10,
    prompt: 'In a coffee-cup calorimeter, 60.0 mL of 0.800 M {HNO3(aq)} is mixed with 60.0 mL of 0.800 M {KOH(aq)}. The temperature rises from 21.50 °C to 26.95 °C.<div class="eq">{HNO3(aq)} + {KOH(aq)} → {KNO3(aq)} + {H2O(l)}</div><p class="data">Density of the solution = 1.00 g/mL; specific heat of the solution Cs = 4.184 J/(g·°C). Assume no heat is lost to the cup.</p>Find q for the solution, then ΔH for the reaction per mole of water formed.',
    parts: [num(2.74, { label: 'a) q for the solution', signed: true, unit: 'kJ', sf: 3, show: '+2.74 kJ', traps: [
      { v: 1.37, msg: 'You used only 60.0 g. The two solutions are mixed, so the mass is 120.0 mL × 1.00 g/mL = 120. g.' }] }),
      num(-57.0, { label: 'b) ΔH for the reaction', signed: true, unit: 'kJ/mol', sf: 3, show: '−57.0 kJ/mol', traps: [
        { v: 28.5, msg: 'Half the right size. Use the full 120. g of solution, and 0.0600 L × 0.800 M = 0.0480 mol of water (acid and base react 1:1, so it is not 0.0960 mol).' },
        { v: 2.74, msg: 'That is q, not ΔH per mole. Divide the heat by the 0.0480 mol of water formed.' }] })],
    steps: [
      'Mass of solution = (60.0 + 60.0) mL × 1.00 g/mL = 120. g. ΔT = 26.95 − 21.50 = 5.45 °C. || The heat released by the reaction stays in the water of the mixture, so the whole mixed solution is what warms up. A temperature change is the same in °C and in K.',
      'q(soln) = m·Cs·ΔT = 120. g × 4.184 J/(g·°C) × 5.45 °C = 2736 J = +2.74 kJ. || The solution absorbs heat (it gets warmer), so its q is positive. Specific heat is the energy needed to warm 1 g by 1 °C.',
      'q(rxn) = −q(soln) = −2.74 kJ. || Energy is conserved: the heat the solution gains is exactly the heat the reaction gives off. The cup is open to the air, so the pressure is constant and q(rxn) = ΔH.',
      'Moles of water = 0.0600 L × 0.800 M = 0.0480 mol. || {HNO3} and {KOH} react 1:1 and are present in equal amounts, so each mole of acid makes one mole of water.',
      'ΔH = −2.74 kJ ÷ 0.0480 mol = −57.0 kJ/mol. || Dividing by moles turns the heat of this batch into the heat per mole of reaction. The sign is negative because neutralization is exothermic: heat leaves the reacting system and warms the water.'] },
  { slot: 5, pts: 8,
    prompt: 'Calculate the mass, in grams, of 2.50 L of a mixture of He(g) and {CO2(g)} at 25 °C and 1.20 atm total pressure. The partial pressure of He(g) is 0.45 atm.<p class="data">Molar masses: He = 4.003, {CO2} = 44.01 g/mol</p>',
    parts: [num(3.56, { label: 'Mass of the mixture', unit: 'g', tol: 0.015, sf: [2, 3], show: '3.56 g', traps: [
      { v: 42.4, msg: 'You used 25 for T. The ideal gas law needs kelvin: 298.15 K.' },
      { v: 2.33, msg: 'You swapped the mole fractions. He is 0.45 ÷ 1.20 = 0.375 of the moles, not {CO2}.' }] })],
    steps: [
      'In an ideal gas the particles are far apart and do not attract each other, so each gas behaves as if it were alone in the container. || That is why PV = nRT counts the moles of all the gases together, whatever they are.',
      'Total moles: n = (1.20 atm)(2.50 L) ÷ (0.082057 × 298.15 K) = 0.1226 mol. || The total pressure gives the total moles. R = 0.082057 L·atm/(mol·K) fixes the units as L, atm and K. Kelvin is needed because gas pressure is proportional to the absolute temperature, and the Celsius scale puts its zero in the wrong place.',
      'χ(He) = 0.45 ÷ 1.20 = 0.375 and χ({CO2}) = 0.625. So n(He) = 0.04598 mol and n({CO2}) = 0.07664 mol. || This is Dalton\'s law: every mole of gas adds the same pressure, so a gas\'s share of the pressure equals its share of the moles (its mole fraction χ). The mole fractions add up to 1, which gives the second gas.',
      'Mass = 0.04598 × 4.003 + 0.07664 × 44.01 = 0.184 + 3.373 = 3.56 g. || Moles count particles, but particles of different gases have different masses, so each gas is multiplied by its own molar mass before adding.'] },
  { slot: 6, pts: 8,
    prompt: 'Calculate the density, in g/L, of chlorine gas, {Cl2(g)}, at 45 °C and 1.25 atm. Then decide how its density changes if the gas is heated at constant pressure.<p class="data">Molar mass: {Cl2} = 70.90 g/mol; R = 0.082057 L·atm/(mol·K)</p>',
    parts: [num(3.39, { label: 'a) Density of {Cl2(g)}', unit: 'g/L', sf: 3, show: '3.39 g/L', traps: [
      { v: 24.0, msg: 'You used 45 for T. The gas laws need kelvin: 45 + 273.15 = 318.15 K.' },
      { v: 0.0335, msg: 'You used R = 8.314. With P in atm and volume in L, use R = 0.082057 L·atm/(mol·K).' }] }),
      ch('b) Heated at constant pressure, the density', ['Increases', 'Decreases', 'Stays the same'], 1, { inline: true })],
    steps: [
      'Density of a gas: d = P·M ÷ (R·T). || Start from PV = nRT and replace n with mass ÷ M. Rearranging gives mass ÷ V = P·M ÷ (R·T), which is the density.',
      'T = 45 + 273.15 = 318.15 K. || Gas pressure and volume are proportional to the absolute temperature, so the gas laws only work in kelvin.',
      'd = (1.25 atm × 70.90 g/mol) ÷ (0.082057 × 318.15 K) = 3.39 g/L. || Each mole of {Cl2} weighs 70.90 g, much more than a mole of air (about 29 g), so chlorine is denser than air and collects near the ground.',
      'b) T is in the denominator, so a higher T gives a lower density. || At constant pressure a hotter gas expands: the same mass spreads over a larger volume. That is why hot air rises.'] },
  { slot: 7, pts: 8,
    prompt: 'Methanol, {CH3OH(l)}, has a vapor pressure of 125 torr at 25.0 °C and ΔHvap = 38.0 kJ/mol. Identify the intermolecular forces in liquid methanol, then use the Clausius–Clapeyron equation to find its vapor pressure at 45.0 °C.<p class="data">R = 8.314 J/(mol·K)</p>',
    parts: [ch('a) Forces present in {CH3OH(l)}', ['Dispersion only', 'Dispersion and dipole–dipole', 'Dispersion, dipole–dipole and hydrogen bonding', 'Ion–dipole'], 2),
      num(328, { label: 'b) Vapor pressure at 45.0 °C', unit: 'torr', sf: 3, show: '328 torr', traps: [
        { v: 47.7, msg: 'Your answer is lower than 125 torr, but the liquid got warmer. Check the sign: ln(P₂ ÷ P₁) = −(ΔHvap ÷ R)(1/T₂ − 1/T₁).' },
        { v: 125.1, msg: 'You left ΔHvap in kJ/mol. With R = 8.314 J/(mol·K), use 38000 J/mol.' },
        { v: 1150, msg: 'You used log instead of ln. Clausius–Clapeyron uses the natural log, so undo it with e^x.' }] })],
    steps: [
      'a) Every molecule has dispersion. The C–O and O–H bonds make methanol polar (dipole–dipole), and H bonded to O gives hydrogen bonding. || A hydrogen bond needs an H on N, O or F. That H is strongly positive and very small, so it gets close to a lone pair on the O of a neighboring molecule.',
      'T₁ = 298.15 K, T₂ = 318.15 K, ΔHvap = 38000 J/mol. || R = 8.314 J/(mol·K) is in joules, so ΔHvap must be in J/mol too, and temperatures must be in kelvin.',
      '1/T₂ − 1/T₁ = 0.0031432 − 0.0033540 = −2.1084 × 10⁻⁴ K⁻¹. ln(P₂ ÷ P₁) = −(38000 ÷ 8.314)(−2.1084 × 10⁻⁴) = +0.9637. || Vapor pressure rises steeply with temperature because the fraction of molecules with enough energy to escape the liquid rises steeply.',
      'P₂ = 125 torr × e^(0.9637) = 125 × 2.621 = 328 torr. || The answer is larger than 125 torr, as it must be for a warmer liquid.'] },
  { slot: 8, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing boiling point', ['Kr', 'Ne', 'Ar'], [1, 2, 0]),
      ord('b) Increasing vapor pressure at 25 °C', ['{C6H14(l)}', '{C5H12(l)}', '{C8H18(l)}'], [2, 0, 1]),
      ord('c) Increasing enthalpy of vaporization', ['{CH3CH2OH(l)}', '{CH3OCH3(l)}', '{CH3CH2CH3(l)}'], [2, 1, 0]),
      ord('d) Increasing surface tension', ['{H2O(l)}', '{CH4(l)}', '{CH3OH(l)}'], [1, 2, 0])],
    steps: [
      'a) Noble gases are single atoms with dispersion only, which grows with size. Ne < Ar < Kr. || To boil, the atoms must be pulled apart, so stronger attractions mean a higher boiling point. Dispersion forces come from brief, uneven shifts in an atom\'s electron cloud. A bigger atom has more electrons, held farther from the nucleus, so its cloud is easier to distort (more polarizable) and the attraction is stronger.',
      'b) All three are nonpolar alkanes with dispersion only. The largest, octane, has the strongest attraction and the lowest vapor pressure. {C8H18} < {C6H14} < {C5H12}. || Vapor pressure is the pressure of the vapor above the liquid at equilibrium. Weak attractions let more molecules escape into the gas, so vapor pressure runs opposite to the strength of the forces. A longer chain has more electrons and more surface to touch its neighbors, so its dispersion is stronger.',
      'c) All about 44–46 g/mol. Propane has dispersion only, dimethyl ether adds dipole–dipole, ethanol adds H-bonding. {CH3CH2CH3} < {CH3OCH3} < {CH3CH2OH}. || ΔHvap is the energy needed to pull molecules out of the liquid, where they attract each other, into the gas, where they are far apart. Stronger attractions mean a larger ΔHvap. The three molecules are about the same size, so dispersion is about equal and the extra forces decide. Polar molecules have permanent positive and negative ends that attract each other (dipole–dipole), on top of the dispersion that every molecule has. A hydrogen bond needs an H bonded to N, O or F. That H is strongly positive and very small, so it can get close to a lone pair on a neighboring molecule. This is the strongest of the three forces.',
      'd) {CH4} (dispersion) < {CH3OH} (one O–H) < {H2O} (two O–H, the most H-bonding). || Surface tension exists because molecules at the surface have fewer neighbors to attract than molecules inside the liquid, so making more surface costs energy. Stronger attractions mean higher surface tension. A hydrogen bond needs an H bonded to N, O or F. That H is strongly positive and very small, so it can get close to a lone pair on a neighboring molecule. This is the strongest of the three forces. Water has two O–H bonds and two lone pairs, so each molecule can take part in up to four hydrogen bonds.'] },
  { slot: 9, pts: 8,
    prompt: 'Cyclobutane breaks apart into ethylene at 730 K:<div class="eq">{C4H8(g)} → {2C2H4(g)}</div>The plot shows ln[{C4H8}] against time. Find the reaction order and the rate constant.',
    figure: { kind: 'plot', x: { label: 'Time, sec', min: 0, max: 5000, ticks: [0, 1000, 2000, 3000, 4000, 5000] },
      y: { label: 'ln[C4H8]', min: -3.6, max: -2.2, ticks: [-3.6, -3.4, -3.2, -3.0, -2.8, -2.6, -2.4, -2.2], fmt: 'f1' },
      xs: [0, 500, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000], m: -2.20e-4, b: -2.303, eq: 'y = −2.20E−04x − 2.303' },
    parts: [ch('Reaction order', ORDERS, 1, { inline: true }),
      num(2.20e-4, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '2.20 × 10⁻⁴' }),
      ch('Units of k', ['s⁻¹', 'M·s⁻¹', 'M⁻¹·s⁻¹', 'min⁻¹'], 0, { inline: true })],
    steps: [
      'The straight line is ln[A] against t, which matches the first-order law ln[A] = −kt + ln[A]₀. || In a first-order reaction the rate is proportional to [A] (rate = k[A]), so the same fraction of A reacts in every equal time interval. That is exponential decay, [A] = [A]₀e^(−kt), and taking ln of both sides gives a straight line. Only one of the three plots ([A], ln[A] or 1/[A] against time) is a straight line for a given reaction, so the straight one identifies the order.',
      'Slope = −k, so k = 2.20 × 10⁻⁴. || The line slopes down because A is being used up, but a rate constant is always positive, so k is the slope without its minus sign.',
      'ln has no units and the x-axis is in s, so k = 2.20 × 10⁻⁴ s⁻¹. || Check with rate = k[A]: M/s = k × M, so k is in 1/s.'] },
  { slot: 10, pts: 8,
    prompt: 'The reaction {2NO(g)} + {2H2(g)} → {N2(g)} + {2H2O(g)} is second order in [NO] and first order in [{H2}]. Write the rate law. Then find the factor by which the initial rate changes if [NO] is tripled and [{H2}] is cut in half.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[NO]', '[H2]'], answer: [2, 1] },
      num(4.5, { label: 'Rate changes by a factor of', tol: 0.01, show: '4.5', traps: [
        { v: 1.5, msg: 'NO is second order, so tripling it gives 3² = 9, not 3. Then multiply by ½.' },
        { v: 18, msg: 'You doubled for {H2}. Cutting [{H2}] in half multiplies the rate by ½.' }] })],
    steps: [
      'A rate law shows how the rate depends on each concentration. || The orders have to be measured, because most reactions happen in several steps and only the steps up to the slow one affect the rate. The balanced equation shows only the overall change, so its coefficients are not the orders.',
      'Rate = k[NO]²[{H2}]. || Here the order matches the coefficient for NO but not for {H2}, which shows that orders cannot be read from the equation.',
      'Factor = (3)² × (½)¹ = 9 × 0.5 = 4.5. || Each change is raised to its own order, and the factors are multiplied because the concentrations are multiplied in the rate law. k stays the same: it changes only with temperature or a catalyst. Second order means the rate depends on [NO]², so tripling [NO] makes the rate 9 times faster. First order means the rate follows [{H2}] directly, so half the {H2} gives half the rate.'] },
  { slot: 11, pts: 10,
    prompt: 'Dinitrogen pentoxide decomposes:<div class="eq">{2N2O5(g)} → {4NO2(g)} + {O2(g)}</div>At one moment {N2O5} is used up at Δ[{N2O5}]/Δt = −4.8 × 10⁻⁵ M/s. Find the rates of formation of {NO2} and {O2}. The decomposition is first order, with −Δ[{N2O5}]/Δt = k[{N2O5}] and k = 6.20 × 10⁻⁴ s⁻¹. Find the half-life of {N2O5}.',
    parts: [num(9.6e-5, { label: 'a) Δ[{NO2}]/Δt', unit: 'M/s', sf: 2, show: '9.6 × 10⁻⁵ M/s', traps: [
      { v: 2.4e-5, msg: 'Ratio upside down. 4 {NO2} form for every 2 {N2O5} used, so {NO2} appears twice as fast.' },
      { v: 1.9e-4, msg: 'You multiplied by 4 without first dividing by 2. Rate = (1/2)(4.8 × 10⁻⁵) = 2.4 × 10⁻⁵ M/s, then × 4 for {NO2}.' }] }),
      num(2.4e-5, { label: 'b) Δ[{O2}]/Δt', unit: 'M/s', sf: 2, show: '2.4 × 10⁻⁵ M/s', traps: [
        { v: 4.8e-5, msg: 'You forgot the 1/2 for {N2O5}. Only 1 {O2} forms for every 2 {N2O5} used.' },
        { v: 1.2e-5, msg: 'You divided by 4. {O2} has a coefficient of 1 and {N2O5} has 2, so divide by 2.' }] }),
      num(1.12e3, { label: 'c) Half-life', unit: 's', sf: 3, show: '1.12 × 10³ s', traps: [
        { v: 486, msg: 'You used log 2 = 0.301. The half-life uses the natural log: ln 2 = 0.693.' },
        { v: 1613, msg: 'You used t½ = 1/k. For first order, t½ = 0.693 ÷ k.' }] })],
    steps: [
      'Rate = −(1/2)Δ[{N2O5}]/Δt = (1/4)Δ[{NO2}]/Δt = Δ[{O2}]/Δt. || Dividing each rate by its coefficient gives one rate for the whole reaction. The minus sign makes the rate positive, because a reactant\'s concentration falls.',
      'Rate = −(1/2)(−4.8 × 10⁻⁵) = 2.4 × 10⁻⁵ M/s. || The coefficients count how many of each molecule take part each time the reaction happens, so the species change at rates in the same ratio.',
      'a) Δ[{NO2}]/Δt = 4 × 2.4 × 10⁻⁵ = 9.6 × 10⁻⁵ M/s. b) Δ[{O2}]/Δt = 1 × 2.4 × 10⁻⁵ = 2.4 × 10⁻⁵ M/s. || Four {NO2} appear for every two {N2O5} lost, so {NO2} forms twice as fast as {N2O5} disappears. Only one {O2} forms, so it forms half as fast.',
      'c) t½ = 0.693 ÷ k = 0.693 ÷ (6.20 × 10⁻⁴ s⁻¹) = 1.12 × 10³ s. || In a first-order reaction the same fraction reacts in each equal time, so the time to lose half is the same at any concentration. It comes from ln([A] ÷ [A]₀) = −kt with [A] ÷ [A]₀ = ½.'] },
  energyQ({ R: 100, TS1: 165, I: 10, TS2: 140, P: 50 }, { therm: 0, small: 1, large: 0, ts: 1, steps: [
    '{2D} sits below {2A} + B, so the overall reaction is exothermic. || The overall ΔH depends only on the first and last levels, not on the hills between. The products hold less energy than the reactants, and the difference leaves as heat.',
    'Barriers in diagram units: k₁ = 165 − 100 = 65, k₋₁ = 165 − 10 = 155, k₂ = 140 − 10 = 130, k₋₂ = 140 − 50 = 90. || Each barrier is an activation energy Ea: the energy the molecules need to reach the transition state, where old bonds are partly broken and new ones partly formed. A forward step climbs from the valley on the left of its peak, and a reverse step climbs from the valley on the right.',
    'Biggest barrier → smallest k: k₋₁. Smallest barrier → largest k: k₁. || This follows from the Arrhenius equation, k = A·e^(−Ea/RT): the higher the barrier, the smaller the fraction of collisions with enough energy to cross it. All steps have the same A, so the barriers alone decide the order of the k values.',
    'B + C is the deepest valley. Climbing out of it to TS₂ takes 130, twice the 65 climb to TS₁, so TS₂ controls the rate even though TS₁ is drawn higher. || The slowest part of the path limits the overall rate, like the narrowest part of a funnel. What counts is the biggest climb the reaction has to make from the lowest point it has reached so far, because that is where the molecules collect.'] }),
] },

/* ================= EXAM 3B ================= */
{ id: 'B', code: '3B', title: 'Practice exam', note: 'Modeled based on practice Exam 3s', questions: [
  { slot: 1, pts: 8,
    prompt: 'Write the balanced formation reaction for {Ca(H2PO4)2(s)}. Show the state of every chemical. The standard state of phosphorus is white phosphorus, {P4(s)}.',
    parts: [{ type: 'formation', product: '{Ca(H2PO4)2(s)}', rows: [
      { el: 'Ca', options: ['Ca(s)', 'Ca(g)', '{Ca^2+(aq)}'], answer: 0, coef: 1 },
      { el: 'H', options: H_OPTS, answer: 0, coef: 2 },
      { el: 'P', options: ['{P4(s)}', 'P(s)', '{P4(g)}'], answer: 0, coef: 1 / 2 },
      { el: 'O', options: O_OPTS, answer: 0, coef: 4 }] }],
    steps: [
      'A formation reaction makes exactly 1 mol of one compound from its elements, each in its standard state: the most stable form at 25 °C and 1 atm. || Starting every compound from the same point is what lets ΔH°f values be compared and combined.',
      'Count atoms in {Ca(H2PO4)2}: Ca = 1, H = 2 × 2 = 4, P = 2, O = 2 × 4 = 8. || Atoms are conserved, so every atom in the product must be supplied by an element on the left. This count fixes the whole equation.',
      'Standard states: Ca(s), {H2(g)}, {P4(s)}, {O2(g)}. || Calcium is a metal, and metals are solids held together by metallic bonding (mercury is the only liquid one). Hydrogen and oxygen are two-atom gases. Phosphorus atoms form three bonds each, which gives {P4} molecules, and white phosphorus is the reference form.',
      'Coefficients: Ca = 1, {H2} = 4 ÷ 2 = 2, {P4} = 2 ÷ 4 = ½, {O2} = 8 ÷ 2 = 4. || The compound\'s coefficient is fixed at 1, so the elements take whatever numbers balance it. A fraction is fine because it means a fraction of a mole, not a piece of a molecule.',
      'Answer: Ca(s) + {2H2(g)} + ½ {P4(s)} + {4O2(g)} → {Ca(H2PO4)2(s)}. || Check it: the atoms on the left add up to the formula, every element is in its standard state, and exactly 1 mol of product forms.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that produces 25.00 g of {SO2(g)}.<div class="eq">{4FeS2(s)} + {11O2(g)} → {2Fe2O3(s)} + {8SO2(g)}    ΔH°rxn = −3310 kJ</div><p class="data">Molar masses: S = 32.06, O = 15.999 g/mol</p>',
    parts: [num(-161.5, { label: 'Enthalpy change', signed: true, unit: 'kJ', sf: [3, 4], show: '−161 kJ', traps: [
      { v: -1292, msg: 'The −3310 kJ is for 8 mol {SO2}. Divide by 8 to get the heat per mole of {SO2}.' },
      { v: -10344, msg: 'You multiplied grams by kJ per mole. Convert 25.00 g of {SO2} to moles first.' }] })],
    steps: [
      'ΔH°rxn belongs to the equation exactly as written: it is the heat for the number of moles shown by the coefficients. || Heat is an extensive quantity, so it scales with how much reacts. The plan is to find the moles that react and scale the heat to match.',
      'Molar mass of {SO2} = 32.06 + 2(15.999) = 64.06 g/mol. Moles = 25.00 ÷ 64.06 = 0.3903 mol. || Convert to moles first because the equation counts particles, not grams.',
      'The −3310 kJ is for 8 mol {SO2}, which is −413.8 kJ per mol {SO2}. || The coefficient is the link between one run of the equation as written and moles of this substance.',
      'ΔH = 0.3903 mol × (−3310 kJ ÷ 8 mol) = −161 kJ. || The answer is negative because the reaction is exothermic: forming the bonds in the products releases more energy than breaking the bonds in the reactants takes, so heat leaves the system.'] },
  { slot: 3, pts: 8,
    prompt: 'Use the data table to calculate ΔH°rxn, in kJ, for the thermite reaction<div class="eq">{Fe2O3(s)} + 2Al(s) → {Al2O3(s)} + 2Fe(s)</div>',
    data: [['{Fe2O3(s)}', '−824.2'], ['Al(s)', '0'], ['{Al2O3(s)}', '−1675.7'], ['Fe(s)', '0']],
    parts: [num(-851.5, { label: 'ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '−851.5 kJ', traps: [
      { v: -2499.9, msg: 'You added the reactant term instead of subtracting it. ΔH°rxn = products − reactants.' }] })],
    steps: [
      'Enthalpy is a state function: ΔH depends only on where the reaction starts and ends, not on the path (Hess\'s law). || So picture two stages. First take the reactants apart into their elements, which is the reverse of forming them: −Σ n·ΔH°f(reactants). Then build the products from those elements: +Σ n·ΔH°f(products). Adding the stages gives products − reactants.',
      'Products: −1675.7 + 2(0) = −1675.7 kJ. || An element in its standard state has ΔH°f = 0: it is the starting point of the scale, and forming an element from itself changes nothing. The coefficient still multiplies each value, but 2 × 0 is 0.',
      'Reactants: −824.2 + 2(0) = −824.2 kJ. || Al(s) is an element too, so only the two oxides count.',
      'ΔH°rxn = −1675.7 − (−824.2) = −851.5 kJ. || The result is negative: the products are lower in enthalpy than the reactants, so the difference leaves as heat (exothermic). Aluminum binds oxygen more strongly than iron does. That is why {Al2O3} has the more negative ΔH°f and why moving the oxygen from iron to aluminum releases so much heat.'] },
  { slot: 4, pts: 10,
    prompt: 'Use Hess\'s law and the three equations below to find ΔH°rxn, in kJ, for the formation of acetylene:<div class="eq">{2C(s)} + {H2(g)} → {C2H2(g)}    ΔH°rxn = ?</div><div class="eq">(1) C(s) + {O2(g)} → {CO2(g)}    ΔH° = −393.5 kJ<br>(2) {H2(g)} + ½ {O2(g)} → {H2O(l)}    ΔH° = −285.8 kJ<br>(3) {C2H2(g)} + 5/2 {O2(g)} → {2CO2(g)} + {H2O(l)}    ΔH° = −1299.6 kJ</div>Decide what to do with equations (1) and (3), then find ΔH°rxn.',
    parts: [ch('a) Equation (1)', ['Use as written', 'Multiply by 2', 'Reverse', 'Reverse and multiply by 2'], 1),
      ch('b) Equation (3)', ['Use as written', 'Multiply by 2', 'Reverse', 'Reverse and multiply by 2'], 2),
      num(226.8, { label: 'c) ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '+226.8 kJ', traps: [
        { v: 620.3, msg: 'You used equation (1) only once. The target needs 2 C(s), so multiply equation (1) and its ΔH by 2.' },
        { v: 2372.4, msg: 'You did not reverse equation (3). {C2H2} is a product in the target, so reverse (3) and flip its sign to +1299.6 kJ.' }] })],
    steps: [
      'Enthalpy is a state function, so ΔH depends only on the start and the end. Any set of equations that adds up to the target gives the target\'s ΔH (Hess\'s law). || This lets us reach a reaction that is hard to measure directly, like making {C2H2} from carbon and hydrogen, through combustions that are easy to measure.',
      'a) The target has 2 C(s) on the left. Equation (1) has 1, so multiply it by 2: ΔH = 2(−393.5) = −787.0 kJ. || ΔH is extensive: burning twice as much carbon releases twice as much heat.',
      'Equation (2) already has 1 {H2(g)} on the left, as in the target: keep it, ΔH = −285.8 kJ. b) {C2H2} must be a product, so reverse (3): ΔH = +1299.6 kJ. || Running a reaction backwards takes back exactly the energy the forward reaction released, so the sign flips.',
      'Add: {2CO2}, {H2O(l)} and 5/2 {O2} appear on both sides and cancel, leaving {2C(s)} + {H2(g)} → {C2H2(g)}. || Cancelling checks the setup: if anything besides the target species is left, an equation was used the wrong way or the wrong number of times.',
      'c) ΔH°rxn = −787.0 + (−285.8) + 1299.6 = +226.8 kJ. || Positive: acetylene is higher in enthalpy than the elements it is made from, so forming it is endothermic. This is also ΔH°f of {C2H2(g)}.'] },
  { slot: 5, pts: 8,
    prompt: 'Calculate the mass, in grams, of 10.0 L of a mixture of {H2(g)} and {N2(g)} at 25 °C and 0.950 atm total pressure. The partial pressure of {H2(g)} is 0.250 atm.<p class="data">Molar masses: {H2} = 2.016, {N2} = 28.014 g/mol</p>',
    parts: [num(8.22, { label: 'Mass of the mixture', unit: 'g', tol: 0.015, sf: 3, show: '8.22 g', traps: [
      { v: 98.05, msg: 'You used 25 for T. The ideal gas law needs kelvin: 298.15 K.' },
      { v: 3.44, msg: 'You swapped the mole fractions. {H2} is 0.250 ÷ 0.950 = 0.263 of the moles.' }] })],
    steps: [
      'In an ideal gas the particles are far apart and do not attract each other, so each gas behaves as if it were alone in the container. || That is why PV = nRT counts the moles of all the gases together, whatever they are.',
      'Total moles: n = (0.950 atm)(10.0 L) ÷ (0.082057 × 298.15 K) = 0.3883 mol. || The total pressure gives the total moles. R = 0.082057 L·atm/(mol·K) fixes the units as L, atm and K. Kelvin is needed because gas pressure is proportional to the absolute temperature, and the Celsius scale puts its zero in the wrong place.',
      'χ({H2}) = 0.250 ÷ 0.950 = 0.263 and χ({N2}) = 0.737. So n({H2}) = 0.1022 mol and n({N2}) = 0.2861 mol. || This is Dalton\'s law: every mole of gas adds the same pressure, so a gas\'s share of the pressure equals its share of the moles (its mole fraction χ). The mole fractions add up to 1, which gives the second gas.',
      'Mass = 0.1022 × 2.016 + 0.2861 × 28.014 = 0.206 + 8.015 = 8.22 g. || Moles count particles, but particles of different gases have different masses, so each gas is multiplied by its own molar mass before adding.'] },
  { slot: 6, pts: 8,
    prompt: 'An unknown gas has a density of 2.81 g/L at 27.0 °C and 1.08 atm. Calculate its molar mass, then identify the gas.<p class="data">R = 0.082057 L·atm/(mol·K). Molar masses: {CO2} = 44.01, {C4H10} = 58.12, {SO2} = 64.07, {Cl2} = 70.90 g/mol</p>',
    parts: [num(64.1, { label: 'a) Molar mass', unit: 'g/mol', sf: 3, show: '64.1 g/mol', traps: [
      { v: 5.76, msg: 'You used 27.0 for T. The gas laws need kelvin: 27.0 + 273.15 = 300.15 K.' },
      { v: 74.7, msg: 'You multiplied by P. M = d·R·T ÷ P: divide by the pressure.' }] }),
      ch('b) The gas is', ['{CO2}', '{C4H10}', '{SO2}', '{Cl2}'], 2, { inline: true })],
    steps: [
      'Start from d = P·M ÷ (R·T) and solve for M: M = d·R·T ÷ P. || The density formula comes from PV = nRT with n = mass ÷ M. Measuring how many grams fill one liter at a known T and P tells us the mass of one mole.',
      'T = 27.0 + 273.15 = 300.15 K. || Gas behavior depends on the absolute temperature, so the gas laws only work in kelvin.',
      'M = (2.81 g/L × 0.082057 L·atm/(mol·K) × 300.15 K) ÷ 1.08 atm = 64.1 g/mol. || The units check: g/L × L·atm/(mol·K) × K ÷ atm leaves g/mol.',
      'b) 64.1 g/mol matches {SO2} (64.07 g/mol). || At the same T and P, equal volumes of gases hold equal numbers of moles, so a denser gas must have heavier molecules.'] },
  { slot: 7, pts: 8,
    prompt: 'Acetone, {CH3COCH3(l)}, has a vapor pressure of 184 torr at 20.0 °C and 400. torr at 39.5 °C. Identify the intermolecular forces in liquid acetone, then use the Clausius–Clapeyron equation to find its ΔHvap in kJ/mol.<p class="data">R = 8.314 J/(mol·K)</p>',
    parts: [ch('a) Forces present in {CH3COCH3(l)}', ['Dispersion only', 'Dispersion and dipole–dipole', 'Dispersion, dipole–dipole and hydrogen bonding', 'Ion–dipole'], 1),
      num(30.3, { label: 'b) ΔHvap', unit: 'kJ/mol', sf: 3, show: '30.3 kJ/mol', traps: [
        { v: 0.262, msg: 'You used °C. The temperatures must be in kelvin: 293.15 K and 312.65 K.' },
        { v: 13.2, msg: 'You used log instead of ln. Clausius–Clapeyron uses the natural log.' },
        { v: 0.300, msg: 'You used R = 0.08206 L·atm/(mol·K). Energy in joules needs R = 8.314 J/(mol·K).' }] })],
    steps: [
      'a) Every molecule has dispersion. The C=O bond makes acetone polar, so it also has dipole–dipole. Its H atoms are all on C, so it cannot hydrogen bond with itself. || A hydrogen bond needs an H bonded to N, O or F. A C–H bond is barely polar, so its H is not positive enough. Acetone has an O with lone pairs, but no O–H.',
      'T₁ = 20.0 + 273.15 = 293.15 K, T₂ = 39.5 + 273.15 = 312.65 K. || The fraction of molecules with enough energy to escape the liquid depends on the absolute temperature, so the equation needs kelvin.',
      'ln(P₂ ÷ P₁) = ln(400. ÷ 184) = 0.7765. 1/T₂ − 1/T₁ = 1/312.65 − 1/293.15 = −2.1276 × 10⁻⁴ K⁻¹. || Only the ratio of pressures matters, so torr can stay as torr.',
      'ΔHvap = −R·ln(P₂ ÷ P₁) ÷ (1/T₂ − 1/T₁) = −8.314 × 0.7765 ÷ (−2.1276 × 10⁻⁴) = 3.03 × 10⁴ J/mol = 30.3 kJ/mol. || ΔHvap is positive: it always takes energy to pull molecules away from each other in the liquid.'] },
  { slot: 8, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing viscosity', ['{CH3CH2CH2OH(l)}', '{HOCH2CH(OH)CH2OH(l)}', '{CH3CH2CH2CH3(l)}'], [2, 0, 1]),
      ord('b) Increasing boiling point', ['{CH3(CH2)3CH3(l)}', '{C(CH3)4(l)}', '{(CH3)2CHCH2CH3(l)}'], [1, 2, 0]),
      ord('c) Increasing enthalpy of vaporization', ['{Br2(l)}', '{F2(l)}', '{Cl2(l)}'], [1, 2, 0]),
      ord('d) Increasing surface tension', ['{HOCH2CH2OH(l)}', '{C6H14(l)}', '{CH3CH2OH(l)}'], [1, 2, 0])],
    steps: [
      'a) Butane: dispersion only. 1-Propanol: one O–H. Glycerol: three O–H. {CH3CH2CH2CH3} < {CH3CH2CH2OH} < {HOCH2CH(OH)CH2OH}. || Viscosity is resistance to flow. Molecules that attract each other strongly hold on to their neighbors as they slide past, so the liquid flows slowly. Each O–H group adds hydrogen bonds, so glycerol, with three, is thick like syrup.',
      'b) All three are {C5H12} (same molar mass, dispersion only), so shape decides: the more branched, the lower. {C(CH3)4} < {(CH3)2CHCH2CH3} < {CH3(CH2)3CH3}. || Dispersion acts where molecules touch. A long, straight chain lies along its neighbors over its whole length. A branched molecule is closer to a ball, touches less of its neighbors, and is easier to pull away, so it boils lower.',
      'c) Nonpolar halogens: only dispersion, which grows with size. {F2} < {Cl2} < {Br2}. || ΔHvap is the energy needed to pull molecules out of the liquid, where they attract each other, into the gas, where they are far apart. Stronger attractions mean a larger ΔHvap. Dispersion forces come from brief, uneven shifts in a molecule\'s electron cloud. A bigger molecule has more electrons, held more loosely, so its cloud is easier to distort (more polarizable) and the attraction is stronger.',
      'd) Hexane: dispersion only. Ethanol: one O–H. Ethylene glycol: two O–H, the most H-bonding. {C6H14} < {CH3CH2OH} < {HOCH2CH2OH}. || Surface tension exists because molecules at the surface have fewer neighbors to attract than molecules inside the liquid, so making more surface costs energy. Stronger attractions mean higher surface tension. A hydrogen bond needs an H bonded to N, O or F. That H is strongly positive and very small, so it can get close to a lone pair on a neighboring molecule. This is the strongest of the three forces. More O–H groups per molecule means more hydrogen bonds holding each molecule in the liquid.'] },
  { slot: 9, pts: 8,
    prompt: 'At low temperature, the rate of<div class="eq">{NO2(g)} + CO(g) → NO(g) + {CO2(g)}</div>depends only on [{NO2}]. The plot shows 1/[{NO2}] against time. Find the reaction order and the rate constant.',
    figure: { kind: 'plot', x: { label: 'Time, sec', min: 0, max: 100, ticks: [0, 20, 40, 60, 80, 100] },
      y: { label: '1/[NO2]', min: 0, max: 70, ticks: [0, 10, 20, 30, 40, 50, 60, 70], fmt: 'int' },
      xs: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100], m: 0.540, b: 10.0, eq: 'y = 0.540x + 10.0' },
    parts: [ch('Reaction order', ORDERS, 2, { inline: true }),
      num(0.540, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '0.540' }),
      ch('Units of k', ['M⁻¹·s⁻¹', 's⁻¹', 'M·s⁻¹', 'M⁻¹·min⁻¹'], 0, { inline: true })],
    steps: [
      'The straight line is 1/[A] against t, which matches the second-order law. || In a second-order reaction the rate depends on [A]² (rate = k[A]²), so it slows down quickly as A is used up. Integrating that rate law gives 1/[A] = kt + 1/[A]₀, a straight line. Only one of the three plots ([A], ln[A] or 1/[A] against time) is a straight line for a given reaction, so the straight one identifies the order.',
      'For second order, k = slope = 0.540. || 1/[A] rises as [A] falls, so the slope is already positive and equals k with no sign change.',
      'The y-axis is in M⁻¹ and the x-axis in s, so k = 0.540 M⁻¹·s⁻¹. || Check with rate = k[A]²: M/s = k × M², so k is in M⁻¹·s⁻¹.'] },
  { slot: 10, pts: 8,
    prompt: 'The reaction {H2O2(aq)} + 2HI(aq) → {I2(aq)} + {2H2O(l)} is first order in [{H2O2}], first order in [{I^-}] and zero order in [{H^+}]. Write the rate law. Then find the factor by which the initial rate changes if [HI] is doubled and [{H2O2}] stays the same.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[H2O2]', '[I^-]', '[H^+]'], answer: [1, 1, 0] },
      num(2, { label: 'Rate changes by a factor of', tol: 0.01, show: '2', traps: [
        { v: 4, msg: 'HI doubles both [I⁻] and [H⁺], but the reaction is zero order in H⁺, so 2⁰ = 1. Factor = 2 × 1 = 2.' },
        { v: 8, msg: 'H⁺ is zero order here, not second order. Factor = 2¹ × 2⁰ = 2.' }] })],
    steps: [
      'A rate law shows how the rate depends on each concentration. || The orders have to be measured, because most reactions happen in several steps and only the steps up to the slow one affect the rate. The balanced equation shows only the overall change, so its coefficients are not the orders.',
      'Rate = k[{H2O2}][{I^-}]. The [{H^+}]⁰ term equals 1, so it drops out. || Zero order means the species is not involved in the slow step or in anything before it, so changing its concentration does nothing to the rate.',
      'Doubling HI doubles [{I^-}] (factor 2¹) and [{H^+}] (factor 2⁰ = 1). || HI is a strong acid, so it is fully split into {H^+} and {I^-}. Changing [HI] changes both ions by the same factor.',
      'Factor = 1 × 2 × 1 = 2. || Each change is raised to its own order, and the factors are multiplied because the concentrations are multiplied in the rate law. k stays the same: it changes only with temperature or a catalyst.'] },
  { slot: 11, pts: 10,
    prompt: 'A first-order gas-phase decomposition has k = 1.10 × 10⁻⁴ s⁻¹ at 700. K and k = 1.94 × 10⁻³ s⁻¹ at 760. K. Find the activation energy, then the rate constant at 800. K. Finally, decide what a catalyst does to k at 760. K.<p class="data">R = 8.314 J/(mol·K)</p>',
    parts: [num(212, { label: 'a) Ea', unit: 'kJ/mol', sf: 3, show: '212 kJ/mol', traps: [
      { v: 91.9, msg: 'You used log instead of ln. The Arrhenius equation uses the natural log.' },
      { v: 2.09, msg: 'You used R = 0.08206 L·atm/(mol·K). Energy in joules needs R = 8.314 J/(mol·K).' }] }),
      num(1.03e-2, { label: 'b) k at 800. K', unit: 's⁻¹', sf: 3, show: '1.03 × 10⁻² s⁻¹', traps: [
        { v: 1.10e-4, msg: 'k barely changed, so Ea was probably left in kJ/mol. With R = 8.314 J/(mol·K), use Ea in J/mol.' },
        { v: 1.17e-6, msg: 'Wrong sign: your k went down as T went up. ln(k₂ ÷ k₁) = −(Ea ÷ R)(1/T₂ − 1/T₁), and 1/T₂ − 1/T₁ is negative here.' }] }),
      ch('c) Adding a catalyst makes k at 760. K', ['Larger', 'Smaller', 'No change'], 0, { inline: true })],
    steps: [
      'Arrhenius, two points: ln(k₂ ÷ k₁) = −(Ea ÷ R)(1/T₂ − 1/T₁). || k = A·e^(−Ea/RT): only collisions with at least Ea of energy react, and that fraction grows steeply with T. Taking the ratio at two temperatures cancels A.',
      'ln(1.94 × 10⁻³ ÷ 1.10 × 10⁻⁴) = ln(17.64) = 2.8700. 1/760. − 1/700. = −1.1278 × 10⁻⁴ K⁻¹. || Use kelvin: the fraction of molecules with enough energy depends on the absolute temperature.',
      'a) Ea = −8.314 × 2.8700 ÷ (−1.1278 × 10⁻⁴) = 2.12 × 10⁵ J/mol = 212 kJ/mol. || A 60 K rise made k almost 18 times larger, which means a high barrier: the higher Ea, the more k depends on temperature.',
      'b) ln(k₃ ÷ 1.10 × 10⁻⁴) = −(211600 ÷ 8.314)(1/800. − 1/700.) = −(25450)(−1.7857 × 10⁻⁴) = 4.544. k₃ = 1.10 × 10⁻⁴ × e^(4.544) = 1.10 × 10⁻⁴ × 94.1 = 1.03 × 10⁻² s⁻¹. || Ea and A do not change with temperature, so the same equation links any two temperatures. Keep Ea unrounded until the end.',
      'c) Larger. || A catalyst gives a new path with a lower Ea. A lower barrier means a larger fraction of collisions has enough energy, so k grows at the same temperature. The catalyst is not used up.'] },
  energyQ({ R: 40, TS1: 110, I: 0, TS2: 135, P: 85 }, { therm: 1, small: 2, large: 3, ts: 1, steps: [
    '{2D} sits above {2A} + B, so the overall reaction is endothermic. || The overall ΔH depends only on the first and last levels, not on the hills between. The products hold more energy than the reactants, so the reaction absorbs heat.',
    'Barriers in diagram units: k₁ = 110 − 40 = 70, k₋₁ = 110 − 0 = 110, k₂ = 135 − 0 = 135, k₋₂ = 135 − 85 = 50. || Each barrier is an activation energy Ea: the energy the molecules need to reach the transition state, where old bonds are partly broken and new ones partly formed. A forward step climbs from the valley on the left of its peak, and a reverse step climbs from the valley on the right.',
    'Biggest barrier → smallest k: k₂. Smallest barrier → largest k: k₋₂. || This follows from the Arrhenius equation, k = A·e^(−Ea/RT): the higher the barrier, the smaller the fraction of collisions with enough energy to cross it. All steps have the same A, so the barriers alone decide the order of the k values.',
    'TS₂ is the highest point, and the 135 climb to it from the B + C valley is the biggest climb on the path. TS₂ controls the rate. || The slowest part of the path limits the overall rate, like the narrowest part of a funnel. What counts is the biggest climb the reaction has to make from the lowest point it has reached so far, because that is where the molecules collect.'] }),
] },

/* ================= EXAM 3C ================= */
{ id: 'C', code: '3C', title: 'Practice exam', note: 'Modeled based on practice Exam 3s', questions: [
  { slot: 1, pts: 8,
    prompt: 'Write the balanced formation reaction for {(NH4)2SO4(s)}. Show the state of every chemical. The standard state of sulfur is the allotrope {S8(s)}.',
    parts: [{ type: 'formation', product: '{(NH4)2SO4(s)}', rows: [
      { el: 'N', options: N_OPTS, answer: 0, coef: 1 },
      { el: 'H', options: H_OPTS, answer: 0, coef: 4 },
      { el: 'S', options: S_OPTS, answer: 0, coef: 1 / 8 },
      { el: 'O', options: O_OPTS, answer: 0, coef: 2 }] }],
    steps: [
      'A formation reaction makes exactly 1 mol of one compound from its elements, each in its standard state: the most stable form at 25 °C and 1 atm. || Starting every compound from the same point is what lets ΔH°f values be compared and combined.',
      'Count atoms in {(NH4)2SO4}: N = 2, H = 2 × 4 = 8, S = 1, O = 4. || Atoms are conserved, so every atom in the product must be supplied by an element on the left. This count fixes the whole equation.',
      'Standard states: {N2(g)}, {H2(g)}, {S8(s)}, {O2(g)}. || Nitrogen, hydrogen and oxygen are two-atom gases. Sulfur atoms form two bonds each and link into rings of eight, {S8}, a solid. That is why sulfur\'s coefficient is a fraction of 8, not of 2.',
      'Coefficients: {N2} = 2 ÷ 2 = 1, {H2} = 8 ÷ 2 = 4, {S8} = ⅛, {O2} = 4 ÷ 2 = 2. || The compound\'s coefficient is fixed at 1, so the elements take whatever numbers balance it. A fraction is fine because it means a fraction of a mole, not a piece of a molecule.',
      'Answer: {N2(g)} + {4H2(g)} + ⅛ {S8(s)} + {2O2(g)} → {(NH4)2SO4(s)}. || Check it: the atoms on the left add up to the formula, every element is in its standard state, and exactly 1 mol of product forms.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that produces 25.00 g of SiC(s).<div class="eq">{SiO2(s)} + {3C(s)} → SiC(s) + 2CO(g)    ΔH°rxn = +624.7 kJ</div><p class="data">Molar masses: Si = 28.085, C = 12.011 g/mol</p>',
    parts: [num(389.5, { label: 'Enthalpy change', signed: true, unit: 'kJ', tol: 0.015, sf: 4, show: '+389.5 kJ', traps: [
      { v: 15618, msg: 'You multiplied grams by kJ. Convert 25.00 g of SiC to moles first.' },
      { v: 194.8, msg: 'Only 1 mol SiC forms per 624.7 kJ, so there is nothing to divide by here.' }] })],
    steps: [
      'ΔH°rxn belongs to the equation exactly as written: it is the heat for the number of moles shown by the coefficients. || Heat is an extensive quantity, so it scales with how much reacts. The plan is to find the moles that react and scale the heat to match.',
      'Molar mass of SiC = 28.085 + 12.011 = 40.096 g/mol. Moles = 25.00 ÷ 40.096 = 0.6235 mol. || Convert to moles first because the equation counts particles, not grams.',
      'The +624.7 kJ is for 1 mol SiC. || The coefficient is the link between one run of the equation as written and moles of this substance.',
      'ΔH = 0.6235 mol × (+624.7 kJ ÷ 1 mol) = +389.5 kJ. || The answer is positive because the reaction is endothermic: breaking the bonds in the reactants takes more energy than forming the products gives back, so the system absorbs heat.'] },
  { slot: 3, pts: 8,
    prompt: 'Use the data table to calculate ΔH°rxn, in kJ, for the combustion of propane<div class="eq">{C3H8(g)} + {5O2(g)} → {3CO2(g)} + {4H2O(l)}</div>',
    data: [['{C3H8(g)}', '−103.8'], ['{O2(g)}', '0'], ['{CO2(g)}', '−393.5'], ['{H2O(l)}', '−285.8']],
    parts: [num(-2219.9, { label: 'ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '−2219.9 kJ', traps: [
      { v: -575.5, msg: 'You left out the coefficients. Multiply {CO2} by 3 and {H2O} by 4 first.' },
      { v: -2427.5, msg: 'You added the reactant term instead of subtracting it. ΔH°rxn = products − reactants.' }] })],
    steps: [
      'Enthalpy is a state function: ΔH depends only on where the reaction starts and ends, not on the path (Hess\'s law). || So picture two stages. First take the reactants apart into their elements, which is the reverse of forming them: −Σ n·ΔH°f(reactants). Then build the products from those elements: +Σ n·ΔH°f(products). Adding the stages gives products − reactants.',
      'Products: 3(−393.5) + 4(−285.8) = −1180.5 − 1143.2 = −2323.7 kJ. || Each ΔH°f is the heat per mole of that substance, so it is multiplied by the coefficient to match the moles in the equation.',
      'Reactants: −103.8 + 5(0) = −103.8 kJ. || An element in its standard state has ΔH°f = 0: it is the starting point of the scale, and forming an element from itself changes nothing.',
      'ΔH°rxn = −2323.7 − (−103.8) = −2219.9 kJ. || The result is negative: the products are lower in enthalpy than the reactants, so the difference leaves as heat (exothermic). Combustion releases a lot of heat because the C=O bonds in {CO2} and the O–H bonds in {H2O} are much stronger than the bonds in the fuel and in {O2}.'] },
  { slot: 4, pts: 10,
    prompt: 'A gas in a cylinder with a movable piston absorbs 655 J of heat from its surroundings. At the same time it expands from 2.15 L to 5.80 L against a constant external pressure of 1.35 atm. Calculate the work w and the change in internal energy ΔE of the gas, in joules.<p class="data">1 L·atm = 101.3 J</p>',
    parts: [num(-499, { label: 'a) Work w', signed: true, unit: 'J', sf: 3, show: '−499 J', traps: [
        { v: 4.93, msg: '−PΔV comes out in L·atm. Multiply by 101.3 J per L·atm to get joules.' },
        { v: 793, msg: 'Use the change in volume, ΔV = 5.80 − 2.15 = 3.65 L, not the final volume.' }] }),
      num(156, { label: 'b) ΔE of the gas', signed: true, unit: 'J', sf: 3, show: '+156 J', traps: [
        { v: 1154, msg: 'The gas does work on the surroundings as it expands, so w is negative. ΔE = 655 + (−499).' },
        { v: 650, msg: 'You subtracted the work in L·atm. Convert w to joules before adding it to q.' }] })],
    steps: [
      'Sign of each term, from the gas\'s point of view: q = +655 J (heat comes in). The gas expands, so it does work on the surroundings and w is negative. || ΔE = q + w counts energy that enters the system as positive and energy that leaves as negative. Pushing the piston out against the outside pressure uses up some of the gas\'s energy.',
      'ΔV = 5.80 L − 2.15 L = 3.65 L. || The work depends on how far the piston moves, which is set by the change in volume, not by the final volume.',
      'w = −PΔV = −(1.35 atm)(3.65 L) = −4.928 L·atm × 101.3 J/(L·atm) = −499 J. || Against a constant outside pressure, work = force × distance = pressure × change in volume. The minus sign makes expansion (ΔV > 0) come out negative. L·atm is a unit of energy, and 101.3 J per L·atm turns it into joules so it can be added to q.',
      'ΔE = q + w = 655 J + (−499 J) = +156 J. || The gas took in more energy as heat than it spent as work, so its internal energy rises. This is the first law: energy is not lost, it only moves between the system and the surroundings.'] },
  { slot: 5, pts: 8,
    prompt: 'Calculate the mass, in grams, of a 500. mL sample of Ne(g) and Xe(g) at 25 °C and 2.00 atm total pressure. The partial pressure of Ne(g) is 1.40 atm.<p class="data">Molar masses: Ne = 20.18, Xe = 131.29 g/mol</p>',
    parts: [num(2.19, { label: 'Mass of the sample', unit: 'g', tol: 0.015, sf: 3, show: '2.19 g', traps: [
      { v: 2187, msg: 'You used 500 L. Convert 500. mL to 0.500 L.' },
      { v: 26.1, msg: 'You used 25 for T. The ideal gas law needs kelvin: 298.15 K.' },
      { v: 4.00, msg: 'You swapped the mole fractions. Ne is 1.40 ÷ 2.00 = 0.700 of the moles.' }] })],
    steps: [
      'In an ideal gas the particles are far apart and do not attract each other, so each gas behaves as if it were alone in the container. || That is why PV = nRT counts the moles of all the gases together, whatever they are.',
      'Total moles: n = (2.00 atm)(0.500 L) ÷ (0.082057 × 298.15 K) = 0.04087 mol. || The total pressure gives the total moles. R = 0.082057 L·atm/(mol·K) fixes the units as L, atm and K. Kelvin is needed because gas pressure is proportional to the absolute temperature, and the Celsius scale puts its zero in the wrong place. The volume has to be in liters too, so mL is divided by 1000.',
      'χ(Ne) = 1.40 ÷ 2.00 = 0.700 and χ(Xe) = 0.300. So n(Ne) = 0.02861 mol and n(Xe) = 0.01226 mol. || This is Dalton\'s law: every mole of gas adds the same pressure, so a gas\'s share of the pressure equals its share of the moles (its mole fraction χ). The mole fractions add up to 1, which gives the second gas.',
      'Mass = 0.02861 × 20.18 + 0.01226 × 131.29 = 0.577 + 1.610 = 2.19 g. || Moles count particles, but particles of different gases have different masses, so each gas is multiplied by its own molar mass before adding.'] },
  { slot: 6, pts: 8,
    prompt: 'Magnesium reacts with hydrochloric acid:<div class="eq">Mg(s) + 2HCl(aq) → {MgCl2(aq)} + {H2(g)}</div>The {H2(g)} is collected over water. The gas sample has a volume of 245 mL at 30.0 °C and a total pressure of 748 mmHg. Calculate the moles of {H2} collected and the mass of Mg that reacted.<p class="data">P({H2O}) at 30.0 °C = 31.8 mmHg · Molar mass: Mg = 24.305 g/mol · R = 0.082057 L·atm/(mol·K)</p>',
    parts: [num(9.28e-3, { label: 'a) Moles of {H2}', unit: 'mol', sf: 3, show: '9.28 × 10⁻³ mol', traps: [
        { v: 9.69e-3, msg: 'The gas is wet. Subtract the water vapor first: P({H2}) = 748 − 31.8 = 716.2 mmHg.' },
        { v: 9.38e-2, msg: 'You used 30.0 for T. The ideal gas law needs kelvin: 303.15 K.' }] }),
      num(0.226, { label: 'b) Mass of Mg', unit: 'g', sf: 3, show: '0.226 g', traps: [
        { v: 0.236, msg: 'Use the dry {H2} pressure, 748 − 31.8 = 716.2 mmHg, to get the moles of {H2}.' },
        { v: 0.0187, msg: 'That is the mass of {H2}. The question asks for Mg: 1 mol Mg gives 1 mol {H2}, so use 24.305 g/mol.' }] })],
    steps: [
      'P({H2}) = 748 mmHg − 31.8 mmHg = 716.2 mmHg = 716.2 ÷ 760 = 0.9424 atm. || The bubbles that collect above the water contain {H2} and water vapor. By Dalton\'s law each gas adds its own pressure, so only the part left after removing the vapor pressure of water belongs to the {H2}.',
      'V = 245 mL = 0.245 L and T = 30.0 + 273.15 = 303.15 K. || R = 0.082057 L·atm/(mol·K) fixes the units as L, atm and K. Gas pressure is proportional to the absolute temperature, so kelvin is needed.',
      'n({H2}) = PV ÷ RT = (0.9424 atm)(0.245 L) ÷ (0.082057 × 303.15 K) = 9.28 × 10⁻³ mol. || The ideal gas law counts the moles of {H2} alone because the {H2} pressure was used.',
      'Mol Mg = mol {H2} = 9.28 × 10⁻³ mol, so mass Mg = 9.281 × 10⁻³ × 24.305 = 0.226 g. || The equation has 1 Mg for every 1 {H2}, so the moles are equal. Molar mass turns moles of Mg into grams.'] },
  { slot: 7, pts: 8,
    prompt: 'Acetone, {CH3COCH3}, has a normal boiling point of 56.1 °C and ΔHvap = 29.1 kJ/mol.<br>a) Which intermolecular forces act between acetone molecules in the liquid?<br>b) At what temperature, in °C, does acetone boil when the outside pressure is 525 torr?<p class="data">R = 8.314 J/(mol·K)</p>',
    parts: [ch('a) Forces in liquid {CH3COCH3}', ['Dispersion only', 'Dispersion and dipole–dipole', 'Dispersion, dipole–dipole and hydrogen bonding', 'Ion–dipole'], 1),
      num(45.0, { label: 'b) Boiling point at 525 torr', unit: '°C', sf: 3, show: '45.0 °C', traps: [
        { v: 318.2, msg: 'That is the temperature in kelvin. The question asks for °C: subtract 273.15.' },
        { v: 68.0, msg: 'You swapped the pressures. At a lower outside pressure the liquid boils at a lower temperature, so T₂ must be below 56.1 °C.' },
        { v: 55.8, msg: 'Put the temperatures in kelvin. 56.1 °C = 329.25 K in the Clausius–Clapeyron equation.' }] })],
    steps: [
      'a) The C=O bond is polar and acetone\'s shape does not cancel it, so the molecule is polar: dispersion and dipole–dipole. No H is bonded to N, O or F, so there is no hydrogen bonding. || Every molecule has dispersion forces. A permanent dipole adds dipole–dipole attraction. Acetone has an O atom, but its H atoms are all bonded to C, and a C–H bond is not polar enough to make a hydrogen bond.',
      'b) A liquid boils when its vapor pressure equals the outside pressure. So P₁ = 760 torr at T₁ = 56.1 + 273.15 = 329.25 K, and P₂ = 525 torr at the unknown T₂. || At the normal boiling point the vapor pressure is 1 atm = 760 torr. With less pressure pushing down, the liquid needs less heating to boil.',
      'ln(525 ÷ 760) = −(29 100 J/mol ÷ 8.314 J/(mol·K))·(1/T₂ − 1/329.25 K). ln(0.6908) = −0.3699. || The Clausius–Clapeyron equation links vapor pressure and temperature. R = 8.314 J/(mol·K) is in joules, so ΔHvap goes in as 29 100 J/mol.',
      '1/T₂ = 1/329.25 + 0.3699 × 8.314 ÷ 29 100 = 0.0030372 + 0.0001057 = 0.0031429 K⁻¹, so T₂ = 318.2 K. || The pressure ratio is below 1, so its ln is negative, and 1/T₂ comes out larger than 1/T₁: the new boiling point is lower.',
      'T₂ = 318.2 − 273.15 = 45.0 °C. || The boiling point drops by about 11 °C when the pressure falls to 525 torr, which is why water and other liquids boil at lower temperatures at high altitude.'] },
  { slot: 8, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing boiling point', ['{CH3CH2CH2CH2CH3}', '{C(CH3)4}', '{CH3CH2CH2CH2OH}'], [1, 0, 2]),
      ord('b) Increasing vapor pressure at 25 °C', ['{CH3CH2OCH2CH3(l)}', '{H2O(l)}', '{CH3CH2OH(l)}'], [1, 2, 0]),
      ord('c) Increasing enthalpy of vaporization', ['{GeH4(l)}', '{CH4(l)}', '{SiH4(l)}'], [1, 2, 0]),
      ord('d) Increasing surface tension', ['{CH3CH2OH(l)}', '{CH3CH2CH3(l)}', '{CH3OCH3(l)}'], [1, 2, 0])],
    steps: [
      'a) Pentane and neopentane ({C(CH3)4}) are both {C5H12}: dispersion only. Neopentane is a compact ball, pentane a long chain. 1-Butanol (74 g/mol) adds hydrogen bonding. {C(CH3)4} < {CH3CH2CH2CH2CH3} < {CH3CH2CH2CH2OH}. || A liquid boils when its molecules have enough energy to escape their neighbors, so stronger attractions mean a higher boiling point. With the same formula, dispersion depends on shape: a long chain touches its neighbors along its whole length, while a ball touches them only at a few points. A hydrogen bond needs an H bonded to N, O or F, and the O–H in butanol gives it the strongest attractions here.',
      'b) Water: two O–H per molecule, the most H-bonding. Ethanol: one O–H. Diethyl ether: polar but no O–H, so no H-bonding between its molecules. {H2O} < {CH3CH2OH} < {CH3CH2OCH2CH3}. || Vapor pressure is the pressure of the vapor above a liquid at equilibrium. Weak attractions let more molecules escape into the gas, so the weakest forces give the highest vapor pressure. The ranking is the reverse of the boiling-point ranking. Each water molecule can form up to four hydrogen bonds, which holds it in the liquid more strongly than ethanol, which has only one O–H.',
      'c) Nonpolar hydrides: only dispersion, which grows with molar mass. {CH4} < {SiH4} < {GeH4}. || ΔHvap is the energy needed to pull molecules out of the liquid, where they attract each other, into the gas, where they are far apart. Stronger attractions mean a larger ΔHvap. Dispersion forces come from brief, uneven shifts in a molecule\'s electron cloud. A bigger molecule has more electrons, held more loosely, so its cloud is easier to distort (more polarizable) and the attraction is stronger. These molecules are symmetric and nonpolar, so dispersion is the only force to compare.',
      'd) Propane: dispersion only. Dimethyl ether: dipole–dipole. Ethanol: H-bonding. {CH3CH2CH3} < {CH3OCH3} < {CH3CH2OH}. || Surface tension exists because molecules at the surface have fewer neighbors to attract than molecules inside the liquid, so making more surface costs energy. Stronger attractions mean higher surface tension. Polar molecules have permanent positive and negative ends that attract each other (dipole–dipole), on top of the dispersion that every molecule has. A hydrogen bond needs an H bonded to N, O or F. That H is strongly positive and very small, so it can get close to a lone pair on a neighboring molecule. This is the strongest of the three forces.'] },
  { slot: 9, pts: 8,
    prompt: '{N2O} decomposes on a hot gold surface:<div class="eq">{N2O(g)} → {N2(g)} + ½ {O2(g)}</div>The plot shows [{N2O}] against time. Find the reaction order and the rate constant.',
    figure: { kind: 'plot', x: { label: 'Time, sec', min: 0, max: 1000, ticks: [0, 200, 400, 600, 800, 1000] },
      y: { label: '[N2O], M', min: 0, max: 0.025, ticks: [0, 0.005, 0.010, 0.015, 0.020, 0.025], fmt: 'f3' },
      xs: [0, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000], m: -1.50e-5, b: 0.0200, eq: 'y = −1.50E−05x + 0.0200' },
    parts: [ch('Reaction order', ORDERS, 0, { inline: true }),
      num(1.50e-5, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '1.50 × 10⁻⁵' }),
      ch('Units of k', ['M·s⁻¹', 's⁻¹', 'M⁻¹·s⁻¹', 'M·min⁻¹'], 0, { inline: true })],
    steps: [
      'The straight line is [A] against t, which matches the zero-order law [A] = [A]₀ − kt. The surface is saturated, so the rate does not depend on [{N2O}]. || In a zero-order reaction the rate is constant (rate = k), so [A] falls by the same amount in every equal time interval. That is a straight line. Only one of the three plots ([A], ln[A] or 1/[A] against time) is a straight line for a given reaction, so the straight one identifies the order.',
      'Slope = −k, so k = 1.50 × 10⁻⁵. || The line slopes down because A is being used up, but a rate constant is always positive, so k is the slope without its minus sign.',
      'The y-axis is in M and the x-axis in s, so k = 1.50 × 10⁻⁵ M/s. || Check with rate = k: a rate is in M/s, so k is too.'] },
  { slot: 10, pts: 8,
    prompt: 'The reaction {2NO2(g)} + {F2(g)} → {2NO2F(g)} is first order in [{NO2}] and first order in [{F2}]. Write the rate law. Then find the factor by which the initial rate changes if [{NO2}] is cut in half and [{F2}] is tripled.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[NO2]', '[F2]'], answer: [1, 1] },
      num(1.5, { label: 'Rate changes by a factor of', tol: 0.01, show: '1.5', traps: [
        { v: 6, msg: 'Cutting [NO₂] in half multiplies the rate by ½, not 2. Factor = ½ × 3 = 1.5.' },
        { v: 0.75, msg: 'You squared the NO₂ change. The reaction is first order in NO₂, so use (½)¹.' }] })],
    steps: [
      'A rate law shows how the rate depends on each concentration. || The orders have to be measured, because most reactions happen in several steps and only the steps up to the slow one affect the rate. The balanced equation shows only the overall change, so its coefficients are not the orders.',
      'Rate = k[{NO2}][{F2}]. The coefficient 2 on {NO2} does not set its order; the stated order is 1.',
      'Factor = (½)¹ × (3)¹ = 1.5. || Each change is raised to its own order, and the factors are multiplied because the concentrations are multiplied in the rate law. k stays the same: it changes only with temperature or a catalyst. First order means the rate follows the concentration directly: half the {NO2} gives half the rate, and three times the {F2} gives three times the rate.'] },
  { slot: 11, pts: 10,
    prompt: 'At 500 °C cyclopropane turns into propene in a first-order reaction:<div class="eq">{C3H6(g)} (cyclopropane) → {C3H6(g)} (propene)    k = 6.70 × 10⁻⁴ s⁻¹</div>a) What fraction of the cyclopropane is left after 15.0 min?<br>b) How many minutes does it take for 80.0% of the cyclopropane to react?',
    parts: [num(0.547, { label: 'a) Fraction left, [A] ÷ [A]₀', unit: '', sf: 3, show: '0.547', traps: [
        { v: 0.990, msg: 'k is per second. Convert 15.0 min to 900. s before multiplying by k.' },
        { v: 0.453, msg: 'That is the fraction that reacted. The question asks for the fraction left: e^(−kt) = 0.547.' }] }),
      num(40.0, { label: 'b) Time for 80.0% to react', unit: 'min', sf: 3, show: '40.0 min', traps: [
        { v: 5.55, msg: 'If 80.0% reacts, only 20.0% is left. Use [A] ÷ [A]₀ = 0.200, not 0.800.' },
        { v: 17.4, msg: 'The integrated rate law uses the natural log, ln, not log.' },
        { v: 2402, msg: 'That is the time in seconds. Divide by 60 to get minutes.' }] })],
    steps: [
      'First order: ln([A] ÷ [A]₀) = −kt, so [A] ÷ [A]₀ = e^(−kt). || In a first-order reaction the rate is proportional to [A], so the same fraction reacts in every equal time interval. That gives exponential decay, and the fraction left depends only on k and t, not on the starting amount.',
      'a) t = 15.0 min × 60 s/min = 900. s. kt = (6.70 × 10⁻⁴ s⁻¹)(900. s) = 0.603. || k has units of s⁻¹, so the time must be in seconds for kt to have no units.',
      'Fraction left = e^(−0.603) = 0.547. || About 55% is left, so a bit less than one half-life has passed (t½ = 0.693 ÷ k = 1034 s ≈ 17.2 min).',
      'b) 80.0% reacted means 20.0% is left: ln(0.200) = −(6.70 × 10⁻⁴ s⁻¹)t, so t = 1.609 ÷ 6.70 × 10⁻⁴ = 2402 s. || The rate law tracks how much is left, not how much has reacted, so turn the percent reacted into a fraction remaining first.',
      't = 2402 s ÷ 60 = 40.0 min. || Check: 20% left is between two half-lives (25%) and three (12.5%), and 40.0 min is between 2 × 17.2 = 34.5 and 3 × 17.2 = 51.7 min.'] },
  energyQ({ R: 120, TS1: 200, I: 40, TS2: 100, P: 70 }, { therm: 0, small: 1, large: 3, ts: 0, steps: [
    '{2D} sits below {2A} + B, so the overall reaction is exothermic. || The overall ΔH depends only on the first and last levels, not on the hills between. The products hold less energy than the reactants, and the difference leaves as heat.',
    'Barriers in diagram units: k₁ = 200 − 120 = 80, k₋₁ = 200 − 40 = 160, k₂ = 100 − 40 = 60, k₋₂ = 100 − 70 = 30. || Each barrier is an activation energy Ea: the energy the molecules need to reach the transition state, where old bonds are partly broken and new ones partly formed. A forward step climbs from the valley on the left of its peak, and a reverse step climbs from the valley on the right.',
    'Biggest barrier → smallest k: k₋₁. Smallest barrier → largest k: k₋₂. || This follows from the Arrhenius equation, k = A·e^(−Ea/RT): the higher the barrier, the smaller the fraction of collisions with enough energy to cross it. All steps have the same A, so the barriers alone decide the order of the k values.',
    'TS₁ is the highest point, and the 80 climb to it from {2A} + B is bigger than the 60 climb from B + C to TS₂. TS₁ controls the rate. || The slowest part of the path limits the overall rate, like the narrowest part of a funnel. What counts is the biggest climb the reaction has to make from the lowest point it has reached so far, because that is where the molecules collect.'] }),
] },

/* ================= EXAM 3D ================= */
{ id: 'D', code: '3D', title: 'Practice exam', note: 'Modeled based on practice Exam 3s', questions: [
  { slot: 1, pts: 8,
    prompt: 'Write the balanced formation reaction for {Na2S2O3(s)}. Show the state of every chemical. The standard state of sulfur is the allotrope {S8(s)}.',
    parts: [{ type: 'formation', product: '{Na2S2O3(s)}', rows: [
      { el: 'Na', options: ['Na(s)', 'Na(g)', '{Na^+(aq)}'], answer: 0, coef: 2 },
      { el: 'S', options: S_OPTS, answer: 0, coef: 1 / 4 },
      { el: 'O', options: O_OPTS, answer: 0, coef: 3 / 2 }] }],
    steps: [
      'A formation reaction makes exactly 1 mol of one compound from its elements, each in its standard state: the most stable form at 25 °C and 1 atm. || Starting every compound from the same point is what lets ΔH°f values be compared and combined.',
      'Count atoms in {Na2S2O3}: Na = 2, S = 2, O = 3. || Atoms are conserved, so every atom in the product must be supplied by an element on the left. This count fixes the whole equation.',
      'Standard states: Na(s), {S8(s)}, {O2(g)}. || Sodium is a metal, so it is a solid of single atoms, written Na(s). Sulfur atoms link into rings of eight, {S8(s)}. Oxygen is a two-atom gas. An ion like {Na^+(aq)} is never used: a formation reaction starts from neutral elements.',
      'Coefficients: Na = 2, {S8} = 2 ÷ 8 = ¼, {O2} = 3 ÷ 2 = 3/2. || The compound\'s coefficient is fixed at 1, so the elements take whatever numbers balance it. A fraction is fine because it means a fraction of a mole, not a piece of a molecule.',
      'Answer: 2Na(s) + ¼ {S8(s)} + 3/2 {O2(g)} → {Na2S2O3(s)}. || Check it: the atoms on the left add up to the formula, every element is in its standard state, and exactly 1 mol of product forms.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that produces 25.00 g of {NH3(g)}.<div class="eq">{N2(g)} + {3H2(g)} → {2NH3(g)}    ΔH°rxn = −92.2 kJ</div><p class="data">Molar masses: N = 14.007, H = 1.008 g/mol</p>',
    parts: [num(-67.7, { label: 'Enthalpy change', signed: true, unit: 'kJ', sf: 3, show: '−67.7 kJ', traps: [
      { v: -135.3, msg: 'The −92.2 kJ is for 2 mol {NH3}. Divide by 2 to get the heat per mole of {NH3}.' },
      { v: -2305, msg: 'You multiplied grams by kJ. Convert 25.00 g of {NH3} to moles first.' }] })],
    steps: [
      'ΔH°rxn belongs to the equation exactly as written: it is the heat for the number of moles shown by the coefficients. || Heat is an extensive quantity, so it scales with how much reacts. The plan is to find the moles that react and scale the heat to match.',
      'Molar mass of {NH3} = 14.007 + 3(1.008) = 17.031 g/mol. Moles = 25.00 ÷ 17.031 = 1.468 mol. || Convert to moles first because the equation counts particles, not grams.',
      'The −92.2 kJ is for 2 mol {NH3}, which is −46.1 kJ per mol {NH3}. || The coefficient is the link between one run of the equation as written and moles of this substance.',
      'ΔH = 1.468 mol × (−92.2 kJ ÷ 2 mol) = −67.7 kJ. || The answer is negative because the reaction is exothermic: forming the bonds in the products releases more energy than breaking the bonds in the reactants takes, so heat leaves the system.'] },
  { slot: 3, pts: 8,
    prompt: 'Use the data table to calculate ΔH°rxn, in kJ, for<div class="eq">{4NH3(g)} + {5O2(g)} → {4NO(g)} + {6H2O(g)}</div>',
    data: [['{NH3(g)}', '−45.9'], ['{O2(g)}', '0'], ['{NO(g)}', '91.3'], ['{H2O(g)}', '−241.8'], ['{H2O(l)}', '−285.8']],
    parts: [num(-902.0, { label: 'ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '−902.0 kJ', traps: [
      { v: -104.6, msg: 'You left out the coefficients. Multiply each ΔH°f by its coefficient (4, 5, 4, 6) first.' },
      { v: -1166.0, msg: 'You used ΔH°f of {H2O(l)}. The water in this equation is a gas, so use {H2O(g)}.' },
      { v: -1269.2, msg: 'You added the reactant term instead of subtracting it. ΔH°rxn = products − reactants.' }] })],
    steps: [
      'Enthalpy is a state function: ΔH depends only on where the reaction starts and ends, not on the path (Hess\'s law). || So picture two stages. First take the reactants apart into their elements, which is the reverse of forming them: −Σ n·ΔH°f(reactants). Then build the products from those elements: +Σ n·ΔH°f(products). Adding the stages gives products − reactants.',
      'Products: 4(91.3) + 6(−241.8) = 365.2 − 1450.8 = −1085.6 kJ. Water is {H2O(g)} here, so the {H2O(l)} value is a distractor. || Each ΔH°f is the heat per mole of that substance, so it is multiplied by the coefficient to match the moles in the equation. The state matters because turning liquid water into vapor takes energy: {H2O(g)} is 44.0 kJ/mol higher in enthalpy than {H2O(l)}.',
      'Reactants: 4(−45.9) + 5(0) = −183.6 kJ. || An element in its standard state has ΔH°f = 0: it is the starting point of the scale, and forming an element from itself changes nothing.',
      'ΔH°rxn = −1085.6 − (−183.6) = −902.0 kJ. || The result is negative: the products are lower in enthalpy than the reactants, so the difference leaves as heat (exothermic).'] },
  { slot: 4, pts: 10,
    prompt: 'A 1.150 g sample of sucrose, {C12H22O11(s)}, is burned in excess {O2} in a bomb calorimeter whose heat capacity is 4.92 kJ/°C. The temperature rises from 23.45 °C to 27.31 °C. Calculate the heat of the reaction, q(rxn), in kJ, and ΔE for the combustion in kJ per mole of sucrose.<p class="data">Molar mass: {C12H22O11} = 342.30 g/mol</p>',
    parts: [num(-19.0, { label: 'a) q(rxn)', signed: true, unit: 'kJ', sf: 3, show: '−19.0 kJ', traps: [
        { v: 134, msg: 'Use the change in temperature, ΔT = 27.31 − 23.45 = 3.86 °C, not the final temperature.' }] }),
      num(-5650, { label: 'b) ΔE per mole of sucrose', signed: true, unit: 'kJ/mol', sf: 3, show: '−5.65 × 10³ kJ/mol', traps: [
        { v: 16.5, msg: 'That is the heat per gram. Convert 1.150 g of sucrose to moles and divide by moles.' },
        { v: 4.00e4, msg: 'Use the change in temperature, ΔT = 3.86 °C, not the final temperature, when you find q.' }] })],
    steps: [
      'ΔT = 27.31 °C − 23.45 °C = 3.86 °C. || The calorimeter warms by the heat it absorbs. A change of 1 °C is the same size as a change of 1 K, so either unit works for ΔT.',
      'q(cal) = C·ΔT = 4.92 kJ/°C × 3.86 °C = +19.0 kJ. || The heat capacity of the whole calorimeter (steel bomb plus water) gives the heat for each degree of temperature rise, so the mass of water is already included.',
      'q(rxn) = −q(cal) = −19.0 kJ. || Energy is conserved: every joule the burning sucrose releases is absorbed by the calorimeter. The reaction loses what the calorimeter gains, so the signs are opposite.',
      'Moles of sucrose = 1.150 g ÷ 342.30 g/mol = 3.360 × 10⁻³ mol. || ΔE is reported per mole, so the heat must be divided by the moles that burned.',
      'ΔE = −18.99 kJ ÷ 3.360 × 10⁻³ mol = −5.65 × 10³ kJ/mol. || The bomb is sealed and rigid, so ΔV = 0 and no PV work is done (w = 0). Then ΔE = q + w = q: a bomb calorimeter measures ΔE, not ΔH. The value is negative because combustion releases energy.'] },
  { slot: 5, pts: 8,
    prompt: 'Calculate the mass, in grams, of a 750. mL sample of {CH4(g)} and {C3H8(g)} at 35 °C and 1.50 atm total pressure. The partial pressure of {CH4(g)} is 1.20 atm.<p class="data">Molar masses: {CH4} = 16.04, {C3H8} = 44.10 g/mol</p>',
    parts: [num(0.963, { label: 'Mass of the sample', unit: 'g', tol: 0.015, sf: 3, show: '0.963 g', traps: [
      { v: 963, msg: 'You used 750 L. Convert 750. mL to 0.750 L.' },
      { v: 8.48, msg: 'You used 35 for T. The ideal gas law needs kelvin: 35 + 273.15 = 308.15 K.' },
      { v: 1.71, msg: 'You swapped the mole fractions. {CH4} is 1.20 ÷ 1.50 = 0.800 of the moles.' }] })],
    steps: [
      'In an ideal gas the particles are far apart and do not attract each other, so each gas behaves as if it were alone in the container. || That is why PV = nRT counts the moles of all the gases together, whatever they are.',
      'Total moles: n = (1.50 atm)(0.750 L) ÷ (0.082057 × 308.15 K) = 0.04449 mol. || The total pressure gives the total moles. R = 0.082057 L·atm/(mol·K) fixes the units as L, atm and K. Kelvin is needed because gas pressure is proportional to the absolute temperature, and the Celsius scale puts its zero in the wrong place. The volume has to be in liters too, so mL is divided by 1000.',
      'χ({CH4}) = 1.20 ÷ 1.50 = 0.800 and χ({C3H8}) = 0.200. So n({CH4}) = 0.03559 mol and n({C3H8}) = 0.008898 mol. || This is Dalton\'s law: every mole of gas adds the same pressure, so a gas\'s share of the pressure equals its share of the moles (its mole fraction χ). The mole fractions add up to 1, which gives the second gas.',
      'Mass = 0.03559 × 16.04 + 0.008898 × 44.10 = 0.571 + 0.392 = 0.963 g. || Moles count particles, but particles of different gases have different masses, so each gas is multiplied by its own molar mass before adding.'] },
  { slot: 6, pts: 8,
    prompt: 'Heating potassium chlorate releases oxygen gas:<div class="eq">{2KClO3(s)} → 2KCl(s) + {3O2(g)}</div>A 4.25 g sample of {KClO3} decomposes completely. Calculate the moles of {O2} formed and the volume, in liters, that the {O2} occupies at 31.0 °C and 0.985 atm.<p class="data">Molar mass: {KClO3} = 122.55 g/mol · R = 0.082057 L·atm/(mol·K)</p>',
    parts: [num(0.0520, { label: 'a) Moles of {O2}', unit: 'mol', sf: 3, show: '0.0520 mol', traps: [
        { v: 0.0347, msg: 'That is the moles of {KClO3}. Multiply by 3 mol {O2} ÷ 2 mol {KClO3}.' },
        { v: 0.0231, msg: 'The mole ratio is upside down. 2 mol {KClO3} give 3 mol {O2}, so multiply by 3/2, not 2/3.' }] }),
      num(1.32, { label: 'b) Volume of {O2}', unit: 'L', sf: 3, show: '1.32 L', traps: [
        { v: 0.134, msg: 'You used 31.0 for T. The ideal gas law needs kelvin: 304.15 K.' },
        { v: 0.879, msg: 'You used the moles of {KClO3}. The gas is {O2}: use 0.0520 mol.' }] })],
    steps: [
      'Moles of {KClO3} = 4.25 g ÷ 122.55 g/mol = 0.03468 mol. || The equation counts particles, so grams must be turned into moles before the coefficients can be used.',
      'Moles of {O2} = 0.03468 mol × (3 mol {O2} ÷ 2 mol {KClO3}) = 0.0520 mol. || The coefficients give the mole ratio: every 2 {KClO3} that break apart release 3 {O2}.',
      'T = 31.0 + 273.15 = 304.15 K. || Gas volume at fixed pressure is proportional to the absolute temperature, so the ideal gas law needs kelvin.',
      'V = nRT ÷ P = (0.05202 mol)(0.082057 L·atm/(mol·K))(304.15 K) ÷ 0.985 atm = 1.32 L. || In an ideal gas the volume depends only on how many particles there are, not on what they are, so the moles of {O2} fix its volume at a given T and P.'] },
  { slot: 7, pts: 8,
    prompt: 'a) Solid KBr dissolves in water. What is the strongest attraction between a dissolved {K^+} or {Br^-} ion and the water around it?<br>b) Ethanol, {CH3CH2OH}, has a vapor pressure of 44.0 torr at 20.0 °C and ΔHvap = 38.6 kJ/mol. Calculate its vapor pressure, in torr, at 50.0 °C.<p class="data">R = 8.314 J/(mol·K)</p>',
    parts: [ch('a) Strongest force between the ions and water', ['Dispersion', 'Dipole–dipole', 'Hydrogen bonding', 'Ion–dipole'], 3, { inline: true }),
      num(191, { label: 'b) Vapor pressure at 50.0 °C', unit: 'torr', sf: 3, show: '191 torr', traps: [
        { v: 44.1, msg: 'ΔHvap must be in J/mol to match R = 8.314 J/(mol·K): use 38 600 J/mol, not 38.6.' },
        { v: 10.1, msg: 'Check the sign. Heating a liquid raises its vapor pressure, so P₂ must be larger than 44.0 torr.' },
        { v: 1299, msg: 'The Clausius–Clapeyron equation uses ln. Use e^x, not 10^x, to undo it.' }] })],
    steps: [
      'a) Each ion is surrounded by water molecules turned so that their partial charges face it: the O end (δ−) toward {K^+}, the H ends (δ+) toward {Br^-}. This is ion–dipole attraction. || An ion has a full charge, much larger than the partial charges of a dipole, so ion–dipole forces are stronger than dipole–dipole forces or hydrogen bonds between neutral molecules. They are what pull the ions out of the crystal.',
      'b) T₁ = 20.0 + 273.15 = 293.15 K, T₂ = 50.0 + 273.15 = 323.15 K, ΔHvap = 38 600 J/mol. || Clausius–Clapeyron needs kelvin, and ΔHvap in J/mol so its units cancel with R = 8.314 J/(mol·K).',
      'ln(P₂ ÷ 44.0) = −(38 600 ÷ 8.314)·(1/323.15 − 1/293.15) = −4643 × (−3.167 × 10⁻⁴) = +1.470. || 1/T₂ is smaller than 1/T₁, so the bracket is negative and the right side comes out positive: the vapor pressure rises with temperature.',
      'P₂ ÷ 44.0 = e^(1.470) = 4.351, so P₂ = 44.0 × 4.351 = 191 torr. || At a higher temperature more molecules have enough kinetic energy to overcome the hydrogen bonds and escape into the vapor. Vapor pressure grows exponentially, so a 30 °C rise makes it more than four times larger.'] },
  { slot: 8, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing boiling point', ['{NH3}', 'He', '{CH4}'], [1, 2, 0]),
      ord('b) Increasing viscosity at 25 °C', ['{CH3CH2OH(l)}', '{HOCH2CH2OH(l)}', '{CH3CH2CH2CH2CH2CH3(l)}'], [2, 0, 1]),
      ord('c) Increasing enthalpy of vaporization', ['{H2O(l)}', '{H2S(l)}', '{H2Se(l)}'], [1, 2, 0]),
      ord('d) Increasing surface tension', ['{C5H12(l)}', '{C3H5(OH)3(l)}', '{CH3CH2CH2CH2OH(l)}'], [0, 2, 1])],
    steps: [
      'a) He (4 g/mol) and {CH4} (16 g/mol) have dispersion only, and {CH4} is bigger, with more electrons. {NH3} (17 g/mol) is about the size of {CH4} but has N–H bonds and forms hydrogen bonds. He < {CH4} < {NH3}. || A liquid boils when its particles have enough energy to escape their neighbors, so stronger attractions mean a higher boiling point. He has only 2 electrons held tightly in a tiny atom, so its dispersion forces are the weakest of any substance. A hydrogen bond needs an H bonded to N, O or F, and it is far stronger than dispersion between particles this small.',
      'b) Hexane: dispersion only. Ethanol: one O–H per molecule. Ethylene glycol: two O–H per molecule. {CH3CH2CH2CH2CH2CH3} < {CH3CH2OH} < {HOCH2CH2OH}. || Viscosity is a liquid\'s resistance to flow. Molecules that attract each other strongly slide past each other less easily, so stronger forces mean higher viscosity. With an O–H at each end, a glycol molecule hydrogen-bonds to neighbors on both sides, which makes it thick like syrup.',
      'c) {H2S} and {H2Se} have no H-bonding, so dispersion decides and it grows with size: {H2S} < {H2Se}. {H2O} H-bonds and is far above both. {H2S} < {H2Se} < {H2O}. || ΔHvap is the energy needed to pull molecules out of the liquid, where they attract each other, into the gas, where they are far apart. Stronger attractions mean a larger ΔHvap. Dispersion forces come from brief, uneven shifts in a molecule\'s electron cloud. A bigger molecule has more electrons, held more loosely, so its cloud is easier to distort (more polarizable) and the attraction is stronger. A hydrogen bond needs an H bonded to N, O or F. That H is strongly positive and very small, so it can get close to a lone pair on a neighboring molecule. This is the strongest of the three forces. S and Se are not electronegative enough to form hydrogen bonds, which is why water sits far above the size trend.',
      'd) Pentane: dispersion only. Butanol: one O–H. Glycerol: three O–H, the most H-bonding. {C5H12} < {CH3CH2CH2CH2OH} < {C3H5(OH)3}. || Surface tension exists because molecules at the surface have fewer neighbors to attract than molecules inside the liquid, so making more surface costs energy. Stronger attractions mean higher surface tension. A hydrogen bond needs an H bonded to N, O or F. That H is strongly positive and very small, so it can get close to a lone pair on a neighboring molecule. This is the strongest of the three forces. More O–H groups per molecule means more hydrogen bonds holding each molecule in the liquid.'] },
  { slot: 9, pts: 8,
    prompt: 'Cyclopropane, {C3H6}, rearranges to propene at 500 °C:<div class="eq">cyclopropane(g) → propene(g)</div>The plot shows ln[cyclopropane] against time. Find the reaction order and the rate constant.',
    figure: { kind: 'plot', x: { label: 'Time, min', min: 0, max: 60, ticks: [0, 10, 20, 30, 40, 50, 60] },
      y: { label: 'ln[C3H6]', min: -3.4, max: -1.0, ticks: [-3.4, -3.0, -2.6, -2.2, -1.8, -1.4, -1.0], fmt: 'f1' },
      xs: [0, 6, 12, 18, 24, 30, 36, 42, 48, 54, 60], m: -0.0350, b: -1.200, eq: 'y = −0.0350x − 1.200' },
    parts: [ch('Reaction order', ORDERS, 1, { inline: true }),
      num(0.0350, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '0.0350' }),
      ch('Units of k', ['min⁻¹', 's⁻¹', 'M·min⁻¹', 'M⁻¹·min⁻¹'], 0, { inline: true })],
    steps: [
      'The straight line is ln[A] against t, which matches the first-order law ln[A] = −kt + ln[A]₀. || In a first-order reaction the rate is proportional to [A] (rate = k[A]), so the same fraction of A reacts in every equal time interval. That is exponential decay, [A] = [A]₀e^(−kt), and taking ln of both sides gives a straight line. Only one of the three plots ([A], ln[A] or 1/[A] against time) is a straight line for a given reaction, so the straight one identifies the order.',
      'Slope = −k, so k = 0.0350. || The line slopes down because A is being used up, but a rate constant is always positive, so k is the slope without its minus sign.',
      'ln has no units and the x-axis is in min, so k = 0.0350 min⁻¹. || Check with rate = k[A]: M/min = k × M, so k is in 1/min.'] },
  { slot: 10, pts: 8,
    prompt: 'The reaction {2NO(g)} + {O2(g)} → {2NO2(g)} is second order in [NO] and first order in [{O2}]. Write the rate law. Then find the factor by which the initial rate changes if [NO] is cut in half and [{O2}] is quadrupled.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[NO]', '[O2]'], answer: [2, 1] },
      num(1, { label: 'Rate changes by a factor of', tol: 0.01, show: '1 (no change)', traps: [
        { v: 2, msg: 'NO is second order, so halving it multiplies the rate by (½)² = ¼, not ½. Factor = ¼ × 4 = 1.' },
        { v: 0.25, msg: 'You squared the NO change but forgot that [O₂] was quadrupled. Multiply by 4.' }] })],
    steps: [
      'A rate law shows how the rate depends on each concentration. || The orders have to be measured, because most reactions happen in several steps and only the steps up to the slow one affect the rate. The balanced equation shows only the overall change, so its coefficients are not the orders.',
      'Rate = k[NO]²[{O2}]. || The exponent 2 means the rate depends on [NO]², so any change in [NO] counts twice.',
      'Factor = (½)² × (4)¹ = ¼ × 4 = 1. The two changes cancel, so the rate stays the same. || Each change is raised to its own order, and the factors are multiplied because the concentrations are multiplied in the rate law. k stays the same: it changes only with temperature or a catalyst.'] },
  { slot: 11, pts: 10,
    prompt: 'Dinitrogen pentoxide decomposes in the gas phase:<div class="eq">{2N2O5(g)} → {4NO2(g)} + {O2(g)}</div>At one moment [{NO2}] is increasing at 0.0360 M/s.<br>a) At what rate is [{N2O5}] decreasing?<br>b) At what rate is [{O2}] increasing?<br>c) The rate constant is 3.46 × 10⁻⁵ s⁻¹ at 25.0 °C and Ea = 103 kJ/mol. Calculate k at 55.0 °C.',
    parts: [num(0.0180, { label: 'a) Rate of decrease of [{N2O5}]', unit: 'M/s', sf: 3, show: '0.0180 M/s', traps: [
        { v: 0.0720, msg: 'The ratio is upside down. 2 {N2O5} are used for every 4 {NO2} made, so {N2O5} changes half as fast as {NO2}.' },
        { v: 0.0360, msg: 'The coefficients differ, so the rates differ. Divide each rate by its coefficient: −(1/2)Δ[{N2O5}]/Δt = (1/4)Δ[{NO2}]/Δt.' }] }),
      num(0.00900, { label: 'b) Rate of increase of [{O2}]', unit: 'M/s', sf: 3, show: '0.00900 M/s', traps: [
        { v: 0.144, msg: 'You multiplied by 4. Only 1 {O2} forms for every 4 {NO2}, so divide 0.0360 by 4.' }] }),
      num(1.54e-3, { label: 'c) k at 55.0 °C', unit: 's⁻¹', sf: 3, show: '1.54 × 10⁻³ s⁻¹', traps: [
        { v: 7.75e-7, msg: 'Check the sign. A higher temperature always gives a larger k, so k₂ must be bigger than 3.46 × 10⁻⁵ s⁻¹.' },
        { v: 0.218, msg: 'The Arrhenius equation uses ln. Use e^x, not 10^x, to undo it.' }] })],
    steps: [
      'Rate = −(1/2)Δ[{N2O5}]/Δt = (1/4)Δ[{NO2}]/Δt = Δ[{O2}]/Δt. || Every substance in a reaction changes at a speed set by its coefficient. Dividing each rate by its coefficient gives one rate for the whole reaction. The minus sign makes a reactant\'s rate positive because its concentration goes down.',
      'a) (1/4)(0.0360 M/s) = 0.00900 M/s is the reaction rate. Δ[{N2O5}]/Δt = −2 × 0.00900 = −0.0180 M/s, so [{N2O5}] decreases at 0.0180 M/s. || For every 4 {NO2} made, 2 {N2O5} are used, so {N2O5} disappears at half the speed {NO2} appears.',
      'b) Δ[{O2}]/Δt = 0.00900 M/s. || Only 1 {O2} forms for every 4 {NO2}, so {O2} appears at a quarter of the {NO2} rate.',
      'c) T₁ = 298.15 K, T₂ = 328.15 K. ln(k₂ ÷ k₁) = −(103 000 ÷ 8.314)·(1/328.15 − 1/298.15) = −12 389 × (−3.066 × 10⁻⁴) = 3.799. || The Arrhenius equation, k = A·e^(−Ea/RT), written for two temperatures. R = 8.314 J/(mol·K), so Ea goes in as J/mol and T in kelvin.',
      'k₂ = 3.46 × 10⁻⁵ × e^(3.799) = 3.46 × 10⁻⁵ × 44.6 = 1.54 × 10⁻³ s⁻¹. || A 30 °C rise makes the reaction about 45 times faster. A higher temperature gives a larger fraction of collisions the energy Ea needed to reach the transition state, and with a large Ea that fraction grows very quickly.'] },
  energyQ({ R: 20, TS1: 130, I: 60, TS2: 110, P: 80 }, { therm: 1, small: 0, large: 3, ts: 0, steps: [
    '{2D} sits above {2A} + B, so the overall reaction is endothermic. || The overall ΔH depends only on the first and last levels, not on the hills between. The products hold more energy than the reactants, so the reaction absorbs heat.',
    'Barriers in diagram units: k₁ = 130 − 20 = 110, k₋₁ = 130 − 60 = 70, k₂ = 110 − 60 = 50, k₋₂ = 110 − 80 = 30. || Each barrier is an activation energy Ea: the energy the molecules need to reach the transition state, where old bonds are partly broken and new ones partly formed. A forward step climbs from the valley on the left of its peak, and a reverse step climbs from the valley on the right.',
    'Biggest barrier → smallest k: k₁. Smallest barrier → largest k: k₋₂. || This follows from the Arrhenius equation, k = A·e^(−Ea/RT): the higher the barrier, the smaller the fraction of collisions with enough energy to cross it. All steps have the same A, so the barriers alone decide the order of the k values.',
    'TS₁ is the highest point, and the 110 climb to it from the {2A} + B valley is the biggest climb on the path. TS₁ controls the rate. || The slowest part of the path limits the overall rate, like the narrowest part of a funnel. What counts is the biggest climb the reaction has to make from the lowest point it has reached so far, because that is where the molecules collect.'] }),
] },

/* ================= EXAM 3E ================= */
{ id: 'E', code: '3E', title: 'Practice exam', note: 'Modeled based on practice Exam 3s', questions: [
  { slot: 1, pts: 8,
    prompt: 'Write the balanced formation reaction for {XeO2F2(s)}. Show the state of every chemical.',
    parts: [{ type: 'formation', product: '{XeO2F2(s)}', rows: [
      { el: 'Xe', options: ['Xe(g)', 'Xe(s)', '{Xe2(g)}'], answer: 0, coef: 1 },
      { el: 'O', options: O_OPTS, answer: 0, coef: 1 },
      { el: 'F', options: ['{F2(g)}', 'F(g)', '{F2(l)}'], answer: 0, coef: 1 }] }],
    steps: [
      'A formation reaction makes exactly 1 mol of one compound from its elements, each in its standard state: the most stable form at 25 °C and 1 atm. || Starting every compound from the same point is what lets ΔH°f values be compared and combined.',
      'Count atoms in {XeO2F2}: Xe = 1, O = 2, F = 2. || Atoms are conserved, so every atom in the product must be supplied by an element on the left. This count fixes the whole equation.',
      'Standard states: Xe(g) (noble gases are single atoms), {O2(g)}, {F2(g)}. || Noble gases have full outer shells, so their atoms do not bond to each other: xenon is Xe(g), never {Xe2}. Oxygen and fluorine atoms have unpaired electrons, so they pair up as {O2(g)} and {F2(g)}.',
      'Coefficients: Xe = 1, {O2} = 2 ÷ 2 = 1, {F2} = 2 ÷ 2 = 1. || The compound\'s coefficient is fixed at 1, so the elements take whatever numbers balance it. A fraction is fine because it means a fraction of a mole, not a piece of a molecule.',
      'Answer: Xe(g) + {O2(g)} + {F2(g)} → {XeO2F2(s)}. || Check it: the atoms on the left add up to the formula, every element is in its standard state, and exactly 1 mol of product forms.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that produces 25.00 g of {H2O(g)}.<div class="eq">{Fe2O3(s)} + {3H2(g)} → 2Fe(s) + {3H2O(g)}    ΔH°rxn = +98.8 kJ</div><p class="data">Molar masses: H = 1.008, O = 15.999 g/mol</p>',
    parts: [num(45.7, { label: 'Enthalpy change', signed: true, unit: 'kJ', sf: 3, show: '+45.7 kJ', traps: [
      { v: 137.1, msg: 'You used 98.8 kJ per mole of {H2O}. The 98.8 kJ is for 3 mol {H2O}, so divide by 3.' },
      { v: 68.6, msg: 'You divided by 2, the coefficient of Fe. Use the coefficient of the substance you have grams of: 3 for {H2O}.' },
      { v: 2470, msg: 'You multiplied grams by kJ. Convert 25.00 g of {H2O} to moles first.' }] })],
    steps: [
      'ΔH°rxn belongs to the equation exactly as written: it is the heat for the number of moles shown by the coefficients. || Heat is an extensive quantity, so it scales with how much reacts. The plan is to find the moles that react and scale the heat to match.',
      'Molar mass of {H2O} = 2(1.008) + 15.999 = 18.015 g/mol. Moles = 25.00 ÷ 18.015 = 1.388 mol. || Convert to moles first because the equation counts particles, not grams.',
      'The +98.8 kJ is for 3 mol {H2O}, which is +32.93 kJ per mol {H2O}. || The coefficient is the link between one run of the equation as written and moles of this substance.',
      'ΔH = 1.388 mol × (+98.8 kJ ÷ 3 mol) = +45.7 kJ. The sign stays positive because the reaction is endothermic. || Breaking the bonds in the reactants takes more energy than forming the products gives back, so the system absorbs heat.'] },
  { slot: 3, pts: 8,
    prompt: 'Use the data table to calculate ΔH°rxn, in kJ, for the decomposition of baking soda<div class="eq">{2NaHCO3(s)} → {Na2CO3(s)} + {CO2(g)} + {H2O(g)}</div>',
    data: [['{NaHCO3(s)}', '−950.8'], ['{Na2CO3(s)}', '−1130.7'], ['{CO2(g)}', '−393.5'], ['{H2O(g)}', '−241.8']],
    parts: [num(135.6, { label: 'ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '+135.6 kJ', traps: [
      { v: -815.2, msg: 'You left out the coefficients. {NaHCO3} has a coefficient of 2.' }] })],
    steps: [
      'Enthalpy is a state function: ΔH depends only on where the reaction starts and ends, not on the path (Hess\'s law). || So picture two stages. First take the reactants apart into their elements, which is the reverse of forming them: −Σ n·ΔH°f(reactants). Then build the products from those elements: +Σ n·ΔH°f(products). Adding the stages gives products − reactants.',
      'Products: −1130.7 + (−393.5) + (−241.8) = −1766.0 kJ. || No elements appear in this reaction, so every species has a nonzero ΔH°f.',
      'Reactants: 2(−950.8) = −1901.6 kJ. || Each ΔH°f is the heat per mole of that substance, so it is multiplied by the coefficient to match the moles in the equation.',
      'ΔH°rxn = −1766.0 − (−1901.6) = +135.6 kJ. || The result is positive: the products are higher in enthalpy than the reactants, so heat must be absorbed (endothermic). Breaking one compound into several pieces usually costs energy, which is why baking soda only decomposes when it is heated.'] },
  { slot: 4, pts: 10,
    prompt: 'Use the equations below to find ΔH for the hydrogenation of ethylene:<div class="eq">{C2H4(g)} + {H2(g)} → {C2H6(g)}    ΔH = ?</div><div class="eq">(1)  {C2H4(g)} + {3O2(g)} → {2CO2(g)} + {2H2O(l)}    ΔH₁ = −1411.0 kJ<br>(2)  {2C2H6(g)} + {7O2(g)} → {4CO2(g)} + {6H2O(l)}    ΔH₂ = −3119.6 kJ<br>(3)  {2H2(g)} + {O2(g)} → {2H2O(l)}    ΔH₃ = −571.6 kJ</div>',
    parts: [ch('a) How must equation (2) be used?', ['As written', 'Reversed', 'Reversed and multiplied by ½', 'Multiplied by ½'], 2),
      num(-137.0, { label: 'b) ΔH for {C2H4(g)} + {H2(g)} → {C2H6(g)}', signed: true, unit: 'kJ', dp: 1, show: '−137.0 kJ', traps: [
        { v: 1422.8, msg: '{C2H6} appears with a coefficient of 2 in equation (2), but the target makes only 1 mol. Multiply reversed (2) and its ΔH by ½.' },
        { v: 1137.0, msg: 'The target has 1 {H2} and 1 {C2H6}. Multiply equation (3) and reversed (2) by ½, together with their ΔH values.' },
        { v: 3256.6, msg: '{C2H6} is a product in the target but a reactant in equation (2). Reverse (2), which flips the sign of its ΔH.' }] }),
      num(274.0, { label: 'c) ΔH for {2C2H6(g)} → {2C2H4(g)} + {2H2(g)}', signed: true, unit: 'kJ', dp: 1, show: '+274.0 kJ', traps: [
        { v: 137.0, msg: 'This equation is the target reversed and doubled. Flip the sign and multiply by 2.' }] })],
    steps: [
      'Line up the target: {C2H4} on the left (as in 1), {H2} on the left (as in 3), {C2H6} on the right (opposite of 2). || Hess\'s law works because enthalpy is a state function: ΔH depends only on the start and end, so any set of steps that adds up to the target gives the same ΔH.',
      'Keep (1): ΔH = −1411.0 kJ. Reverse (2) and multiply by ½: {2CO2} + {3H2O} → {C2H6} + 3.5{O2}, ΔH = +½(3119.6) = +1559.8 kJ. Multiply (3) by ½: ΔH = ½(−571.6) = −285.8 kJ. || Reversing a reaction flips the sign of ΔH, because the energy released going one way is absorbed going back. Halving the amounts halves the heat, because ΔH is extensive.',
      'Add: {C2H4} + {3O2} + {2CO2} + {3H2O} + {H2} + ½{O2} → {2CO2} + {2H2O} + {C2H6} + 3.5{O2} + {H2O}. The 3.5 {O2}, 2 {CO2} and 3 {H2O} cancel, leaving {C2H4} + {H2} → {C2H6}. || Species that appear on both sides cancel just like in algebra. If anything other than the target is left over, one of the equations was scaled or flipped wrong.',
      'b) ΔH = −1411.0 + 1559.8 − 285.8 = −137.0 kJ. || The ΔH values add in exactly the same way as the equations. The result is negative: adding {H2} to the C=C double bond releases heat.',
      'c) {2C2H6} → {2C2H4} + {2H2} is the target reversed and doubled: ΔH = −2 × (−137.0) = +274.0 kJ. || Reversing flips the sign and doubling doubles the heat. Pulling {H2} back off ethane takes in the energy that adding it released.'] },
  { slot: 5, pts: 8,
    prompt: 'Calculate the mass, in grams, of 20.0 L of a diving mixture of He(g) and {O2(g)} at 25 °C and 3.00 atm total pressure. The partial pressure of {O2(g)} is 0.60 atm.<p class="data">Molar masses: He = 4.003, {O2} = 32.00 g/mol</p>',
    parts: [num(23.5, { label: 'Mass of the mixture', unit: 'g', tol: 0.015, sf: [2, 3], show: '23.5 g', traps: [
      { v: 281, msg: 'You used 25 for T. The ideal gas law needs kelvin: 298.15 K.' },
      { v: 64.7, msg: 'You swapped the mole fractions. {O2} is 0.60 ÷ 3.00 = 0.200 of the moles, not He.' },
      { v: 51.0, msg: '0.60 atm is a partial pressure, not a mole fraction. χ({O2}) = 0.60 ÷ 3.00 = 0.200.' }] })],
    steps: [
      'In an ideal gas the particles are far apart and do not attract each other, so each gas behaves as if it were alone in the container. || That is why PV = nRT counts the moles of all the gases together, whatever they are.',
      'Total moles: n = (3.00 atm)(20.0 L) ÷ (0.082057 × 298.15 K) = 2.452 mol. || The total pressure gives the total moles. R = 0.082057 L·atm/(mol·K) fixes the units as L, atm and K. Kelvin is needed because gas pressure is proportional to the absolute temperature, and the Celsius scale puts its zero in the wrong place.',
      'χ({O2}) = 0.60 ÷ 3.00 = 0.200 and χ(He) = 0.800. So n({O2}) = 0.4905 mol and n(He) = 1.962 mol. || This is Dalton\'s law: every mole of gas adds the same pressure, so a gas\'s share of the pressure equals its share of the moles (its mole fraction χ). The mole fractions add up to 1, which gives the second gas.',
      'Mass = 0.4905 × 32.00 + 1.962 × 4.003 = 15.70 + 7.85 = 23.5 g. || Moles count particles, but particles of different gases have different masses, so each gas is multiplied by its own molar mass before adding.'] },
  { slot: 6, pts: 8,
    prompt: 'A balloon holds 2.50 L of helium at 18.0 °C and 1.00 atm.<br>a) The balloon is warmed to 85.0 °C at constant pressure. What is its new volume?<br>b) At 85.0 °C the pressure on the balloon is then raised to 1.45 atm. What is the final volume?',
    parts: [num(3.08, { label: 'a) Volume at 85.0 °C', unit: 'L', sf: 3, show: '3.08 L', traps: [
        { v: 11.8, msg: 'Charles\'s law needs kelvin. 18.0 °C = 291.15 K and 85.0 °C = 358.15 K.' },
        { v: 2.03, msg: 'The temperature ratio is upside down. A gas expands when heated, so V₂ must be larger than 2.50 L.' }] }),
      num(2.12, { label: 'b) Volume at 1.45 atm', unit: 'L', sf: 3, show: '2.12 L', traps: [
        { v: 4.46, msg: 'The pressure ratio is upside down. Squeezing a gas harder makes it smaller: V₂ = V₁ × (P₁ ÷ P₂).' },
        { v: 1.72, msg: 'Start from the volume after heating, 3.08 L, not the original 2.50 L.' }] })],
    steps: [
      'a) T₁ = 18.0 + 273.15 = 291.15 K, T₂ = 85.0 + 273.15 = 358.15 K. || Gas volume is proportional to the absolute temperature. On the Celsius scale zero is not "no motion", so a ratio of °C values means nothing.',
      'V₂ = V₁ × (T₂ ÷ T₁) = 2.50 L × (358.15 ÷ 291.15) = 3.08 L. || Charles\'s law (n and P fixed). Hotter particles move faster and hit the walls harder, so the balloon grows until the inside pressure matches the outside again.',
      'b) V₃ = V₂ × (P₁ ÷ P₂) = 3.075 L × (1.00 atm ÷ 1.45 atm) = 2.12 L. || Boyle\'s law (n and T fixed): P₁V₁ = P₂V₂. Squeezing the same particles into a smaller space makes them hit the walls more often, so volume and pressure change in opposite directions.'] },
  { slot: 7, pts: 8,
    prompt: 'Carbon tetrachloride, {CCl4}, has a vapor pressure of 115 torr at 25.0 °C. Its normal boiling point is 76.7 °C.<br>a) Which intermolecular forces act between {CCl4} molecules in the liquid?<br>b) Calculate ΔHvap of {CCl4} in kJ/mol.<p class="data">R = 8.314 J/(mol·K)</p>',
    parts: [ch('a) Forces in liquid {CCl4}', ['Dispersion only', 'Dispersion and dipole–dipole', 'Dispersion, dipole–dipole and hydrogen bonding', 'Ion–dipole'], 0),
      num(31.7, { label: 'b) ΔHvap', unit: 'kJ/mol', sf: 3, show: '31.7 kJ/mol', traps: [
        { v: 0.582, msg: 'Convert both temperatures to kelvin: 298.15 K and 349.85 K.' },
        { v: 0.313, msg: 'R = 0.08206 is for L·atm. With energy in joules, use R = 8.314 J/(mol·K).' },
        { v: 13.8, msg: 'The Clausius–Clapeyron equation uses the natural log, ln, not log.' }] })],
    steps: [
      'a) Each C–Cl bond is polar, but the four bonds point to the corners of a tetrahedron and cancel. {CCl4} is nonpolar: dispersion only. || A molecule is polar only if its bond dipoles do not cancel by symmetry. With no net dipole and no H atoms, dispersion is the only force. {CCl4} is still a liquid at room temperature because its 74 electrons make it very polarizable.',
      'b) Two points: P₁ = 115 torr at T₁ = 25.0 + 273.15 = 298.15 K; P₂ = 760 torr at T₂ = 76.7 + 273.15 = 349.85 K. || At the normal boiling point the vapor pressure equals 1 atm = 760 torr, which gives the second point.',
      'ln(760 ÷ 115) = 1.888 and 1/T₂ − 1/T₁ = 0.0028584 − 0.0033540 = −4.956 × 10⁻⁴ K⁻¹. || The pressures can stay in torr because only their ratio enters. The temperatures must be in kelvin because the equation uses 1/T.',
      'ΔHvap = −R·ln(P₂ ÷ P₁) ÷ (1/T₂ − 1/T₁) = −8.314 × 1.888 ÷ (−4.956 × 10⁻⁴) = 3.17 × 10⁴ J/mol = 31.7 kJ/mol. || The answer comes out in J/mol because R is in J/(mol·K). ΔHvap is positive: it always takes energy to pull molecules apart into the vapor.'] },
  { slot: 8, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing boiling point', ['{I2}', '{F2}', '{Br2}'], [1, 2, 0]),
      ord('b) Increasing vapor pressure at 25 °C', ['{H2O(l)}', '{CH3COCH3(l)}', '{HOCH2CH2OH(l)}'], [2, 0, 1]),
      ord('c) Increasing enthalpy of vaporization', ['{CH3CH2CH2OH(l)}', '{CH3COCH3(l)}', '{CH3CH2CH2CH3(l)}'], [2, 1, 0]),
      ord('d) Increasing surface tension', ['{CH3OCH3(l)}', '{C2H6(l)}', '{H2O(l)}'], [1, 0, 2])],
    steps: [
      'a) All three are nonpolar, so dispersion is the only force and it grows with size: {F2} (38 g/mol) < {Br2} (160 g/mol) < {I2} (254 g/mol). || A liquid boils when its molecules have enough energy to escape their neighbors, so stronger attractions mean a higher boiling point. Going down the group the atoms get bigger and their outer electrons are held more loosely, so the electron cloud is easier to distort and dispersion gets stronger. That is why {F2} is a gas, {Br2} a liquid and {I2} a solid at room temperature.',
      'b) Ethylene glycol: two O–H per molecule and the largest molecule. Water: H-bonding. Acetone: dipole–dipole only. {HOCH2CH2OH} < {H2O} < {CH3COCH3}. || Vapor pressure is the pressure of the vapor above a liquid at equilibrium. Weak attractions let more molecules escape into the gas, so the weakest forces give the highest vapor pressure. Acetone has a polar C=O but no O–H, so it cannot hydrogen-bond to itself and evaporates easily. Glycol hydrogen-bonds at both ends and is also bigger than water, so it hardly evaporates at all.',
      'c) All about 58–60 g/mol. Butane has dispersion only, acetone adds dipole–dipole, 1-propanol adds H-bonding. {CH3CH2CH2CH3} < {CH3COCH3} < {CH3CH2CH2OH}. || ΔHvap is the energy needed to pull molecules out of the liquid, where they attract each other, into the gas, where they are far apart. Stronger attractions mean a larger ΔHvap. The three molecules are about the same size, so dispersion is about equal and the extra forces decide. Polar molecules have permanent positive and negative ends that attract each other (dipole–dipole), on top of the dispersion that every molecule has. A hydrogen bond needs an H bonded to N, O or F. That H is strongly positive and very small, so it can get close to a lone pair on a neighboring molecule. This is the strongest of the three forces.',
      'd) {C2H6}: dispersion only. {CH3OCH3}: dipole–dipole. {H2O}: H-bonding. {C2H6} < {CH3OCH3} < {H2O}. || Surface tension exists because molecules at the surface have fewer neighbors to attract than molecules inside the liquid, so making more surface costs energy. Stronger attractions mean higher surface tension. Polar molecules have permanent positive and negative ends that attract each other (dipole–dipole), on top of the dispersion that every molecule has. A hydrogen bond needs an H bonded to N, O or F. That H is strongly positive and very small, so it can get close to a lone pair on a neighboring molecule. This is the strongest of the three forces.'] },
  { slot: 9, pts: 8,
    prompt: 'In the liver, ethanol is oxidized by an enzyme that is saturated at these concentrations:<div class="eq">{C2H5OH} + NAD⁺ → {CH3CHO} + NADH + {H^+}</div>The plot shows [{C2H5OH}] against time. Find the reaction order and the rate constant.',
    figure: { kind: 'plot', x: { label: 'Time, min', min: 0, max: 200, ticks: [0, 50, 100, 150, 200] },
      y: { label: '[C2H5OH], M', min: 0, max: 2.5e-2, ticks: [0, 5e-3, 1e-2, 1.5e-2, 2e-2, 2.5e-2], fmt: 'sci' },
      xs: [0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200], m: -5.40e-5, b: 2.00e-2, eq: 'y = −5.40E−05x + 2.00E−02' },
    parts: [ch('Reaction order', ORDERS, 0, { inline: true }),
      num(5.40e-5, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '5.40 × 10⁻⁵' }),
      ch('Units of k', ['M·min⁻¹', 'min⁻¹', 'M⁻¹·min⁻¹', 'M·s⁻¹'], 0, { inline: true })],
    steps: [
      'The straight line is [A] against t, which matches the zero-order law [A] = [A]₀ − kt. The enzyme is saturated, so the rate does not depend on [{C2H5OH}]. || In a zero-order reaction the rate is constant (rate = k), so [A] falls by the same amount in every equal time interval. That is a straight line. Only one of the three plots ([A], ln[A] or 1/[A] against time) is a straight line for a given reaction, so the straight one identifies the order.',
      'Slope = −k, so k = 5.40 × 10⁻⁵. || The line slopes down because A is being used up, but a rate constant is always positive, so k is the slope without its minus sign.',
      'The y-axis is in M and the x-axis in min, so k = 5.40 × 10⁻⁵ M/min. || Check with rate = k: a rate is in M/min, so k is too.'] },
  { slot: 10, pts: 8,
    prompt: 'The reaction {2HgCl2(aq)} + {C2O4^2-(aq)} → {2Cl^-(aq)} + {2CO2(g)} + {Hg2Cl2(s)} is first order in [{HgCl2}] and second order in [{C2O4^2-}]. Write the rate law. Then find the factor by which the initial rate changes if [{HgCl2}] is doubled and [{C2O4^2-}] is cut in half.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[HgCl2]', '[C2O4^2-]'], answer: [1, 2] },
      num(0.5, { label: 'Rate changes by a factor of', tol: 0.01, show: '0.5', traps: [
        { v: 1, msg: 'Oxalate is second order, so halving it multiplies the rate by (½)² = ¼, not ½. Factor = 2 × ¼ = 0.5.' },
        { v: 0.25, msg: 'You squared the oxalate change but forgot that [HgCl₂] was doubled. Multiply by 2.' }] })],
    steps: [
      'A rate law shows how the rate depends on each concentration. || The orders have to be measured, because most reactions happen in several steps and only the steps up to the slow one affect the rate. The balanced equation shows only the overall change, so its coefficients are not the orders.',
      'Rate = k[{HgCl2}][{C2O4^2-}]². The coefficient 2 on {HgCl2} does not set its order; the stated order is 1.',
      'Factor = (2)¹ × (½)² = 2 × ¼ = 0.5. The rate is cut in half. || Each change is raised to its own order, and the factors are multiplied because the concentrations are multiplied in the rate law. k stays the same: it changes only with temperature or a catalyst. Halving a second-order species cuts the rate to a quarter, which outweighs doubling the first-order species.'] },
  { slot: 11, pts: 10,
    prompt: 'Methyl isocyanide rearranges to acetonitrile in a first-order reaction:<div class="eq">{CH3NC(g)} → {CH3CN(g)}    k = 5.11 × 10⁻⁵ s⁻¹ at 472 K</div>a) Calculate the half-life in seconds.<br>b) How long, in seconds, does it take [{CH3NC}] to drop from 0.0450 M to 0.0120 M?',
    parts: [num(1.36e4, { label: 'a) Half-life t½', unit: 's', sf: 3, show: '1.36 × 10⁴ s', traps: [
        { v: 1.96e4, msg: 'For first order t½ = 0.693 ÷ k. You left out the 0.693 (ln 2).' },
        { v: 3.54e-5, msg: 'You multiplied. t½ = 0.693 ÷ k: a larger k means a shorter half-life.' }] }),
      num(2.59e4, { label: 'b) Time to reach 0.0120 M', unit: 's', sf: 3, show: '2.59 × 10⁴ s', traps: [
        { v: 1.12e4, msg: 'The integrated rate law uses the natural log, ln, not log.' },
        { v: 646, msg: 'You used the zero-order law, [A]₀ − [A] = kt. This reaction is first order: t = ln([A]₀ ÷ [A]) ÷ k.' }] })],
    steps: [
      'a) t½ = 0.693 ÷ k = 0.693 ÷ 5.11 × 10⁻⁵ s⁻¹ = 1.36 × 10⁴ s. || Setting [A] = ½[A]₀ in ln([A] ÷ [A]₀) = −kt gives ln(½) = −kt½, so t½ = ln 2 ÷ k. No concentration appears, so in a first-order reaction every half-life is the same length, whatever amount you start with.',
      'b) ln([A] ÷ [A]₀) = −kt, so t = ln([A]₀ ÷ [A]) ÷ k. || Rate = k[A] means the same fraction reacts in each equal time interval. That is why only the ratio of the concentrations matters, not the amount that reacted.',
      'ln(0.0450 ÷ 0.0120) = ln(3.75) = 1.322. || Writing the ratio as start ÷ end keeps the log positive, so the time comes out positive.',
      't = 1.322 ÷ 5.11 × 10⁻⁵ s⁻¹ = 2.59 × 10⁴ s. || Check: 0.0450 M → 0.0225 M → 0.01125 M takes two half-lives, 2.72 × 10⁴ s. 0.0120 M is reached just before that, so 2.59 × 10⁴ s makes sense.'] },
  energyQ({ R: 90, TS1: 140, I: 70, TS2: 175, P: 20 }, { therm: 0, small: 3, large: 0, ts: 1, steps: [
    '{2D} sits below {2A} + B, so the overall reaction is exothermic. || The overall ΔH depends only on the first and last levels, not on the hills between. The products hold less energy than the reactants, and the difference leaves as heat.',
    'Barriers in diagram units: k₁ = 140 − 90 = 50, k₋₁ = 140 − 70 = 70, k₂ = 175 − 70 = 105, k₋₂ = 175 − 20 = 155. || Each barrier is an activation energy Ea: the energy the molecules need to reach the transition state, where old bonds are partly broken and new ones partly formed. A forward step climbs from the valley on the left of its peak, and a reverse step climbs from the valley on the right.',
    'Biggest barrier → smallest k: k₋₂. Smallest barrier → largest k: k₁. || This follows from the Arrhenius equation, k = A·e^(−Ea/RT): the higher the barrier, the smaller the fraction of collisions with enough energy to cross it. All steps have the same A, so the barriers alone decide the order of the k values.',
    'TS₂ is the highest point, and the 105 climb to it from the B + C valley is the biggest climb on the path. TS₂ controls the rate. || The slowest part of the path limits the overall rate, like the narrowest part of a funnel. What counts is the biggest climb the reaction has to make from the lowest point it has reached so far, because that is where the molecules collect.'] }),
] },

/* ================= EXAM 3F (harder) ================= */
{ id: 'F', code: '3F', title: 'Practice exam', note: 'Harder versions of the same 12 question types', questions: [
  { slot: 1, pts: 8,
    prompt: 'Write the balanced formation reaction for {Al2(SO4)3(s)}. Show the state of every chemical. The standard state of sulfur is the allotrope {S8(s)}.',
    parts: [{ type: 'formation', product: '{Al2(SO4)3(s)}', rows: [
      { el: 'Al', options: ['Al(s)', 'Al(g)', '{Al^3+(aq)}'], answer: 0, coef: 2 },
      { el: 'S', options: S_OPTS, answer: 0, coef: 3 / 8 },
      { el: 'O', options: O_OPTS, answer: 0, coef: 6 }] }],
    steps: [
      'A formation reaction makes exactly 1 mol of one compound from its elements, each in its standard state: the most stable form at 25 °C and 1 atm. || Starting every compound from the same point is what lets ΔH°f values be compared and combined.',
      'Count atoms in {Al2(SO4)3}: Al = 2, S = 3 × 1 = 3, O = 3 × 4 = 12. || The 3 outside the parentheses multiplies everything inside them. Atoms are conserved, so every atom in the product must be supplied by an element on the left.',
      'Standard states: Al(s), {S8(s)}, {O2(g)}. || Aluminum is a metal, so it is a solid of single atoms. Sulfur atoms form two bonds each and link into rings of eight, {S8}, a solid. Oxygen atoms pair up into {O2}, a gas. An ion like {Al^3+(aq)} is never used: a formation reaction starts from neutral elements.',
      'Coefficients: Al = 2, {S8} = 3 ÷ 8 = 3/8, {O2} = 12 ÷ 2 = 6. || The compound\'s coefficient is fixed at 1, so the elements take whatever numbers balance it. 3/8 mol of {S8} rings holds 3/8 × 8 = 3 mol of S atoms, which is what the formula needs.',
      'Answer: 2Al(s) + 3/8 {S8(s)} + {6O2(g)} → {Al2(SO4)3(s)}. || Check it: the atoms on the left add up to the formula, every element is in its standard state, and exactly 1 mol of product forms.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that consumes 125.0 g of {Cl2(g)}.<div class="eq">2Al(s) + {3Cl2(g)} → {2AlCl3(s)}    ΔH°rxn = −1408.4 kJ</div><p class="data">Molar mass: Cl = 35.45 g/mol</p>',
    parts: [num(-827.7, { label: 'Enthalpy change', signed: true, unit: 'kJ', sf: 4, show: '−827.7 kJ', traps: [
      { v: -1241.5, msg: 'You divided by 2, the coefficient of {AlCl3}. Use the coefficient of the substance you have grams of: 3 for {Cl2}.' },
      { v: -2483, msg: 'The −1408.4 kJ is for 3 mol {Cl2}. Divide by 3 to get the heat per mole of {Cl2}.' },
      { v: -1655, msg: 'You used 35.45 g/mol, the mass of one mole of Cl atoms. Chlorine gas is {Cl2}: 2 × 35.45 = 70.90 g/mol.' }] })],
    steps: [
      'ΔH°rxn belongs to the equation exactly as written: it is the heat for the number of moles shown by the coefficients. || Heat is an extensive quantity, so it scales with how much reacts. It does not matter whether the amount given is a product or a reactant: the plan is to find the moles and scale the heat to match.',
      'Molar mass of {Cl2} = 2(35.45) = 70.90 g/mol, because chlorine gas is made of two-atom molecules. Moles = 125.0 ÷ 70.90 = 1.763 mol. || Convert to moles first because the equation counts particles, not grams.',
      'The −1408.4 kJ is for 3 mol {Cl2}, which is −469.5 kJ per mol {Cl2}. || The coefficient is the link between one run of the equation as written and moles of this substance. The 2 in front of Al and {AlCl3} plays no part, because the amount you were given is {Cl2}.',
      'ΔH = 1.763 mol × (−1408.4 kJ ÷ 3 mol) = −827.7 kJ. || The answer is negative because the reaction is exothermic: forming the strong Al–Cl bonds releases more energy than breaking the Cl–Cl bonds takes, so heat leaves the system.'] },
  { slot: 3, pts: 8,
    prompt: 'The combustion of acetylene has a known enthalpy change:<div class="eq">{2C2H2(g)} + {5O2(g)} → {4CO2(g)} + {2H2O(l)}    ΔH°rxn = −2599.0 kJ</div>Use the data table to calculate ΔH°f of {C2H2(g)}, in kJ/mol.',
    data: [['{CO2(g)}', '−393.5'], ['{H2O(l)}', '−285.8'], ['{H2O(g)}', '−241.8'], ['{O2(g)}', '0']],
    parts: [num(226.7, { label: 'ΔH°f of {C2H2(g)}', signed: true, unit: 'kJ/mol', tol: 0.005, dp: 1, show: '+226.7 kJ/mol', traps: [
      { v: 453.4, msg: 'That is the value for 2 mol {C2H2}. ΔH°f is per mole, so divide by 2.' },
      { v: 270.7, msg: 'You used ΔH°f of {H2O(g)}. The water in this equation is a liquid, so use −285.8 kJ/mol.' }] })],
    steps: [
      'The same equation as always applies, ΔH°rxn = Σ n·ΔH°f(products) − Σ n·ΔH°f(reactants), but here ΔH°rxn is known and one ΔH°f is the unknown. || It works in either direction because enthalpy is a state function (Hess\'s law): the reaction is the same as taking the reactants apart into elements and then building the products from them.',
      'Products: 4(−393.5) + 2(−285.8) = −1574.0 − 571.6 = −2145.6 kJ. || Each ΔH°f is per mole, so it is multiplied by its coefficient. Use {H2O(l)}, the state in the equation. The {H2O(g)} value is a distractor.',
      'Reactants: 2x + 5(0), where x is ΔH°f of {C2H2(g)}. || {O2(g)} is an element in its standard state, so its ΔH°f is 0.',
      'Set up and solve: −2599.0 = −2145.6 − 2x, so 2x = −2145.6 + 2599.0 = 453.4 kJ and x = +226.7 kJ/mol. || Divide by 2 because ΔH°f is defined for 1 mol of the compound.',
      'The positive sign means acetylene is higher in enthalpy than the graphite and {H2} it is made from. || That stored energy is released when it burns, which is part of why an acetylene flame is so hot.'] },
  { slot: 4, pts: 10,
    prompt: 'a) A 60.0 g piece of an unknown metal is heated to 99.20 °C and dropped into 150.0 g of water at 21.50 °C in an insulated cup. The final temperature of the metal and the water is 24.80 °C. Find the specific heat capacity of the metal. Assume no heat is lost to the cup or the air.<p class="data">Cs(water) = 4.18 J/(g·°C)</p>b) Use Hess\'s law and the two combustion equations to find ΔH for the hydration of ethylene written as<div class="eq">{2C2H4(g)} + {2H2O(l)} → {2C2H5OH(l)}</div><div class="eq">{C2H4(g)} + {3O2(g)} → {2CO2(g)} + {2H2O(l)}    ΔH = −1411.0 kJ<br>{C2H5OH(l)} + {3O2(g)} → {2CO2(g)} + {3H2O(l)}    ΔH = −1366.8 kJ</div>',
    parts: [num(0.464, { label: 'a) Specific heat capacity of the metal', unit: 'J/(g·°C)', sf: 3, show: '0.464 J/(g·°C)', traps: [
      { v: 2.16, msg: 'You divided the wrong way. Cs = q ÷ (m·ΔT): the 2069 J goes on top and 60.0 g × 74.40 °C goes underneath.' },
      { v: 10.45, msg: 'You used the water\'s ΔT (3.30 °C) for the metal. The metal cooled from 99.20 °C to 24.80 °C, so its ΔT is 74.40 °C.' },
      { v: 0.444, msg: 'The metal ends at the final temperature, 24.80 °C, not at the water\'s starting temperature. ΔT(metal) = 99.20 − 24.80 = 74.40 °C.' }] }),
      num(-88.4, { label: 'b) ΔH for {2C2H4(g)} + {2H2O(l)} → {2C2H5OH(l)}', signed: true, unit: 'kJ', dp: 1, show: '−88.4 kJ', traps: [
        { v: -44.2, msg: 'That is ΔH for 1 mol of {C2H4}. The target equation has coefficients of 2, so multiply both equations, and their ΔH values, by 2.' },
        { v: -5555.6, msg: 'You added the two equations as given. Ethanol is a product in the target, so the second equation must be reversed, which flips its ΔH to +1366.8 kJ.' }] })],
    steps: [
      'a) Heat gained by the water: q = m·Cs·ΔT = 150.0 g × 4.18 J/(g·°C) × (24.80 − 21.50) °C = +2069 J. || Energy is conserved in the insulated cup. Heat flows from the hot metal into the cool water until both reach the same temperature, so every joule the water gains came from the metal.',
      'Heat lost by the metal: q(metal) = −q(water) = −2069 J. Its ΔT = 24.80 − 99.20 = −74.40 °C. || The metal\'s heat is negative because it releases heat. Its ΔT runs from its own starting temperature to the shared final temperature.',
      'Cs(metal) = q ÷ (m·ΔT) = −2069 J ÷ (60.0 g × −74.40 °C) = 0.464 J/(g·°C). || The two minus signs cancel: a specific heat is always positive. The value is much smaller than water\'s 4.18, which is why a small rise in the water took a large drop in the metal.',
      'b) Keep equation 1 and multiply it by 2: {2C2H4(g)} + {6O2(g)} → {4CO2(g)} + {4H2O(l)}, ΔH = 2(−1411.0) = −2822.0 kJ. || {C2H4} is a reactant in the target with a coefficient of 2. Doubling an equation doubles the amount that reacts, so it doubles ΔH.',
      'Reverse equation 2 and multiply it by 2: {4CO2(g)} + {6H2O(l)} → {2C2H5OH(l)} + {6O2(g)}, ΔH = −2(−1366.8) = +2733.6 kJ. || Ethanol must be a product. Running a reaction backwards takes back the heat it released, so the sign flips.',
      'Add them: {6O2}, {4CO2} and 4 of the 6 {H2O} cancel, leaving {2C2H4(g)} + {2H2O(l)} → {2C2H5OH(l)}. ΔH = −2822.0 + 2733.6 = −88.4 kJ. || Enthalpy is a state function, so the path through the combustion products gives the same ΔH as the direct reaction.'] },
  { slot: 5, pts: 8,
    prompt: 'Calculate the mass, in grams, of a 1.50 L sample of air made of {N2(g)}, {O2(g)} and Ar(g) at 37 °C and 745 torr total pressure. The partial pressure of {O2(g)} is 152 torr and the partial pressure of Ar(g) is 38 torr.<p class="data">Molar masses: {N2} = 28.01, {O2} = 32.00, Ar = 39.95 g/mol. 1 atm = 760 torr</p>',
    parts: [num(1.70, { label: 'Mass of the sample', unit: 'g', tol: 0.015, sf: [2, 3], show: '1.70 g', traps: [
      { v: 1292, msg: 'You used 745 as atm. With R = 0.082057 the pressure must be in atm: 745 torr ÷ 760 = 0.980 atm.' },
      { v: 14.25, msg: 'You used 37 for T. The ideal gas law needs kelvin: 37 + 273.15 = 310.15 K.' }] })],
    steps: [
      'In an ideal gas the particles are far apart and do not attract each other, so each gas behaves as if it were alone in the container. || That is why PV = nRT counts the moles of all three gases together.',
      'Convert the total pressure: 745 torr ÷ 760 torr/atm = 0.9803 atm. || R = 0.082057 L·atm/(mol·K) only works with atm, L and K.',
      'Total moles: n = (0.9803 atm)(1.50 L) ÷ (0.082057 × 310.15 K) = 0.05778 mol. || Kelvin is needed because gas pressure is proportional to the absolute temperature, and the Celsius scale puts its zero in the wrong place.',
      'χ({O2}) = 152 ÷ 745 = 0.2040 and χ(Ar) = 38 ÷ 745 = 0.0510, so χ({N2}) = 1 − 0.2040 − 0.0510 = 0.7450. || This is Dalton\'s law: every mole of gas adds the same pressure, so a gas\'s share of the pressure equals its share of the moles. A mole fraction is a ratio of two pressures, so the torr cancel and no conversion is needed here.',
      'Moles of each gas: n({O2}) = 0.01179 mol, n(Ar) = 0.002947 mol, n({N2}) = 0.04304 mol.',
      'Mass = 0.01179 × 32.00 + 0.002947 × 39.95 + 0.04304 × 28.01 = 0.377 + 0.118 + 1.206 = 1.70 g. || Moles count particles, but particles of different gases have different masses, so each gas is multiplied by its own molar mass before adding.'] },
  { slot: 6, pts: 8,
    prompt: 'A reaction makes an unknown, nearly insoluble gas, which is collected over water. The wet gas fills 165.0 mL at 28.0 °C and a total pressure of 742 mmHg. The dry gas has a mass of 0.201 g. Find the pressure of the dry gas, its molar mass, and identify it.<p class="data">P(H2O) at 28.0 °C = 28.3 mmHg. 1 atm = 760 mmHg. R = 0.082057 L·atm/(mol·K)</p>',
    parts: [num(713.7, { label: 'a) Pressure of the dry gas', unit: 'mmHg', dp: 1, show: '713.7 mmHg', traps: [
      { v: 770.3, msg: 'The water vapor adds to the pressure of the gas, so subtract it: P(gas) = 742 − 28.3 = 713.7 mmHg.' }] }),
      num(32.1, { label: 'b) Molar mass of the gas', unit: 'g/mol', sf: 3, show: '32.1 g/mol', traps: [
        { v: 30.8, msg: 'You used the total pressure, 742 mmHg. Part of it comes from water vapor, so use the dry-gas pressure, 713.7 mmHg.' },
        { v: 2.98, msg: 'You used 28.0 for T. The gas law needs kelvin: 28.0 + 273.15 = 301.15 K.' },
        { v: 0.0422, msg: 'You used the pressure in mmHg. With R = 0.082057 the pressure must be in atm: 713.7 ÷ 760 = 0.9391 atm.' }] }),
      ch('c) The gas is most likely', ['{N2(g)}', '{NO(g)}', '{O2(g)}', 'Ar(g)'], 2, { inline: true })],
    steps: [
      'a) P(gas) = P(total) − P(H2O) = 742 − 28.3 = 713.7 mmHg. || The gas bubbles up through water, so the collected sample also holds water vapor. By Dalton\'s law each gas adds its own partial pressure to the total, and only the unknown gas is weighed.',
      'Convert to the units of R: P = 713.7 ÷ 760 = 0.9391 atm, V = 165.0 mL = 0.1650 L, T = 28.0 + 273.15 = 301.15 K. || R = 0.082057 L·atm/(mol·K) only works with atm, L and K.',
      'b) n = PV ÷ RT = (0.9391 atm)(0.1650 L) ÷ (0.082057 × 301.15 K) = 6.270 × 10⁻³ mol. || Gas particles are far apart, so PV = nRT counts them without knowing what they are.',
      'Molar mass M = mass ÷ moles = 0.201 g ÷ 6.270 × 10⁻³ mol = 32.1 g/mol. || Molar mass is grams per mole, so dividing the mass by the moles found from the gas law identifies the gas.',
      'c) 32.1 g/mol matches {O2} (32.00 g/mol). || {N2} is 28.01, NO is 30.01 and Ar is 39.95 g/mol. Forgetting the water vapor gives 30.8 g/mol and points to the wrong gas, NO.'] },
  { slot: 7, pts: 8,
    prompt: 'Dichloromethane, {CH2Cl2}, is a common lab solvent. Its vapor pressure is 349 torr at 20.0 °C, and its ΔHvap = 29.0 kJ/mol.<p class="data">R = 8.314 J/(mol·K)</p>a) Which forces act between {CH2Cl2} molecules in the liquid?<br>b) Find the normal boiling point of {CH2Cl2}, in °C.',
    parts: [ch('a) Forces between {CH2Cl2} molecules', ['Dispersion only', 'Dispersion and dipole–dipole', 'Dispersion, dipole–dipole and hydrogen bonding', 'Ion–dipole'], 1),
      num(40.5, { label: 'b) Normal boiling point', unit: '°C', sf: 3, show: '40.5 °C', traps: [
        { v: 313.7, msg: 'That is the boiling point in kelvin. The question asks for °C: 313.7 − 273.15 = 40.5 °C.' },
        { v: 28.6, msg: 'You used log instead of ln. The Clausius–Clapeyron equation uses the natural log.' },
        { v: 2.0, msg: 'Check the sign. A higher vapor pressure needs a higher temperature: 1/T₂ = 1/T₁ − R·ln(P₂ ÷ P₁) ÷ ΔHvap.' }] })],
    steps: [
      'a) {CH2Cl2} is tetrahedral with two C–Cl bonds and two C–H bonds, so the bond dipoles do not cancel and the molecule is polar. || Cl is much more electronegative than C, so each C–Cl bond is polar. In {CCl4} four equal C–Cl dipoles cancel by symmetry, but replacing two Cl with H leaves a net dipole. Every molecule also has dispersion forces.',
      'There is no hydrogen bonding: the H atoms are bonded to C, not to N, O or F. || So the forces are dispersion and dipole–dipole. Ion–dipole forces need ions, and a pure molecular liquid has none.',
      'b) At the normal boiling point the vapor pressure is 760 torr. Set P₁ = 349 torr, T₁ = 20.0 + 273.15 = 293.15 K, P₂ = 760 torr, ΔHvap = 29.0 × 10³ J/mol. || A liquid boils when its vapor pressure equals the outside pressure, and "normal" means 1 atm. The pressures only appear as a ratio, so torr is fine, but T must be in kelvin and ΔHvap in J to match R.',
      'ln(760 ÷ 349) = 0.7783 = −(29.0 × 10³ ÷ 8.314)(1/T₂ − 1/293.15). || Clausius–Clapeyron: vapor pressure rises steeply with temperature because more molecules have enough energy to escape the liquid.',
      '1/T₂ = 1/293.15 − (0.7783 × 8.314 ÷ 29.0 × 10³) = 3.4112 × 10⁻³ − 2.231 × 10⁻⁴ = 3.1881 × 10⁻³ K⁻¹, so T₂ = 313.7 K = 40.5 °C. || The boiling point is above 20.0 °C, as it must be, since the vapor pressure has to rise from 349 to 760 torr.'] },
  { slot: 8, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing boiling point', ['{CH3CH2CH2CH2OH(l)}', '{C(CH3)4(l)}', '{CH3CH2CH2CH2CH3(l)}'], [1, 2, 0]),
      ord('b) Increasing enthalpy of vaporization', ['{CH3OCH3(l)}', '{HOCH2CH2OH(l)}', '{CH3CH2OH(l)}'], [0, 2, 1]),
      ord('c) Increasing vapor pressure at the same temperature', ['{C2H6(l)}', '{H2O(l)}', '{CH3OCH3(l)}'], [1, 2, 0])],
    steps: [
      'a) {C(CH3)4} < {CH3CH2CH2CH2CH3} < {CH3CH2CH2CH2OH}. || Neopentane and n-pentane are both {C5H12} (72 g/mol) and nonpolar, so both have dispersion only. The long chain of n-pentane touches its neighbors along its whole length, while neopentane is a compact ball with little contact area, so n-pentane has the stronger dispersion forces (bp 36 °C vs 10 °C). 1-Butanol is about the same size (74 g/mol) but has an O–H group and forms hydrogen bonds, so it boils far higher (118 °C).',
      'b) {CH3OCH3} < {CH3CH2OH} < {HOCH2CH2OH}. || ΔHvap is the energy needed to pull molecules out of the liquid, where they attract each other, into the gas. Dimethyl ether is polar but has no O–H, so it has only dipole–dipole and dispersion forces. Ethanol has one O–H and forms hydrogen bonds. Ethylene glycol has two O–H groups, so each molecule is held by more hydrogen bonds.',
      'c) {H2O} < {CH3OCH3} < {C2H6}. || Vapor pressure runs opposite to the other properties. It measures how easily molecules escape from the liquid, so the weaker the attractions, the higher the vapor pressure. Water has the strongest forces (hydrogen bonding) and the lowest vapor pressure. Dimethyl ether has dipole–dipole forces. Ethane is nonpolar with dispersion only, so its molecules escape most easily.'] },
  { slot: 9, pts: 8,
    prompt: 'Azomethane decomposes at 600 K:<div class="eq">{CH3N2CH3(g)} → {C2H6(g)} + {N2(g)}</div>The plot shows ln[azomethane] against time. Find the reaction order, the rate constant and the half-life.',
    figure: { kind: 'plot', x: { label: 'Time, sec', min: 0, max: 4000, ticks: [0, 1000, 2000, 3000, 4000] },
      y: { label: 'ln[CH3N2CH3]', min: -5.8, max: -4.0, ticks: [-5.8, -5.5, -5.2, -4.9, -4.6, -4.3, -4.0], fmt: 'f1' },
      xs: [0, 400, 800, 1200, 1600, 2000, 2400, 2800, 3200, 3600, 4000], m: -3.60e-4, b: -4.200, eq: 'y = −3.60E−04x − 4.200' },
    parts: [ch('Reaction order', ORDERS, 1, { inline: true }),
      num(3.60e-4, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '3.60 × 10⁻⁴' }),
      ch('Units of k', ['M·s⁻¹', 's⁻¹', 'M⁻¹·s⁻¹', 'min⁻¹'], 1, { inline: true }),
      num(1925, { label: 'Half-life', unit: 's', tol: 0.02, sf: 3, show: '1.93 × 10³ s', traps: [
        { v: 2778, msg: 'That is 1 ÷ k. For first order, t½ = ln 2 ÷ k = 0.693 ÷ k.' }] })],
    steps: [
      'The straight line is ln[A] against t, which matches the first-order law ln[A] = −kt + ln[A]₀. || In a first-order reaction the rate is proportional to [A] (rate = k[A]), so the same fraction of A reacts in every equal time interval. That is exponential decay, [A] = [A]₀e^(−kt), and taking ln of both sides gives a straight line. Only one of the three plots ([A], ln[A] or 1/[A] against time) is straight for a given reaction, so the straight one identifies the order.',
      'Slope = −k, so k = 3.60 × 10⁻⁴. || The line slopes down because A is being used up, but a rate constant is always positive, so k is the slope without its minus sign.',
      'ln has no units and the x-axis is in s, so k = 3.60 × 10⁻⁴ s⁻¹. || Check with rate = k[A]: M/s = k × M, so k is in 1/s.',
      'Half-life: t½ = ln 2 ÷ k = 0.693 ÷ (3.60 × 10⁻⁴ s⁻¹) = 1.93 × 10³ s. || The formula comes from putting [A] = ½[A]₀ into the first-order law: ln(½) = −kt½.',
      'Because the same fraction reacts in every equal time interval, the time for half of it to react is the same no matter how much is left. || That is why a first-order half-life does not contain [A]₀ and stays constant through the whole reaction.'] },
  { slot: 10, pts: 8,
    prompt: 'The reaction {BrO3^-(aq)} + {5Br^-(aq)} + {6H^+(aq)} → {3Br2(aq)} + {3H2O(l)} is first order in [{BrO3^-}], first order in [{Br^-}] and second order in [{H^+}]. Write the rate law. Then find the factor by which the initial rate changes if the solution is diluted with water to twice its volume.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[BrO3^-]', '[Br^-]', '[H^+]'], answer: [1, 1, 2] },
      num(0.0625, { label: 'Rate changes by a factor of', tol: 0.01, show: '1/16 (0.0625)', traps: [
        { v: 0.125, msg: '{H^+} is second order, so halving it gives (½)² = ¼. Factor = ½ × ½ × ¼ = 1/16.' },
        { v: 0.5, msg: 'Dilution halves all three concentrations, not just one. Factor = ½ × ½ × (½)² = 1/16.' },
        { v: 16, msg: 'Dilution lowers the concentrations, so the rate goes down. Each concentration changes by a factor of ½, not 2.' }] })],
    steps: [
      'A rate law shows how the rate depends on each concentration. || The orders have to be measured, because most reactions happen in several steps and only the steps up to the slow one affect the rate. Here the coefficients are 1, 5 and 6 but the orders are 1, 1 and 2, which shows that orders cannot be read from the balanced equation.',
      'Rate = k[{BrO3^-}][{Br^-}][{H^+}]². || The overall order is 1 + 1 + 2 = 4.',
      'Diluting to twice the volume cuts every concentration in half at once. || Concentration is moles ÷ volume. Adding water keeps the moles of every solute the same and doubles the volume.',
      'Factor = (½)¹ × (½)¹ × (½)² = (½)⁴ = 1/16 = 0.0625. || Each change is raised to its own order, and the factors are multiplied because the concentrations are multiplied in the rate law. k stays the same: it changes only with temperature or a catalyst.',
      'In molecular terms, dilution moves the ions farther apart, so the collisions that the slow step needs happen much less often. || The higher the overall order, the more strongly dilution slows the reaction.'] },
  { slot: 11, pts: 10,
    prompt: 'Sulfuryl chloride decomposes in a first-order reaction:<div class="eq">{SO2Cl2(g)} → {SO2(g)} + {Cl2(g)}</div>At 320.0 °C, k = 2.20 × 10⁻⁵ s⁻¹, and Ea = 210 kJ/mol.<p class="data">R = 8.314 J/(mol·K)</p>a) Find the half-life at 320.0 °C, in minutes.<br>b) A chemist wants the half-life to be only 5.00 min. What rate constant, in s⁻¹, is needed?<br>c) At what temperature, in °C, does k have that value?',
    parts: [num(525, { label: 'a) Half-life at 320.0 °C', unit: 'min', sf: 3, show: '525 min', traps: [
      { v: 31500, msg: 'That is the half-life in seconds. k is in s⁻¹, so 0.693 ÷ k gives seconds. Divide by 60 for minutes.' },
      { v: 758, msg: 'That is 1 ÷ k. For first order, t½ = ln 2 ÷ k = 0.693 ÷ k.' }] }),
      num(2.31e-3, { label: 'b) Rate constant needed', unit: 's⁻¹', sf: 3, show: '2.31 × 10⁻³ s⁻¹', traps: [
        { v: 0.1386, msg: 'That is k in min⁻¹. Convert 5.00 min to 300. s first, so that k comes out in s⁻¹ like the given k.' }] }),
      num(393, { label: 'c) Temperature', unit: '°C', sf: 3, show: '393 °C', traps: [
        { v: 666, msg: 'That is the temperature in kelvin. The question asks for °C: 666 − 273.15 = 393 °C.' },
        { v: 473, msg: 'You mixed units of k: 0.1386 min⁻¹ against 2.20 × 10⁻⁵ s⁻¹. Both rate constants in the ratio must be in the same unit.' },
        { v: 350, msg: 'You used log instead of ln. The Arrhenius equation uses the natural log.' }] })],
    steps: [
      'a) t½ = 0.693 ÷ k = 0.693 ÷ 2.20 × 10⁻⁵ s⁻¹ = 3.15 × 10⁴ s ÷ 60 = 525 min. || In a first-order reaction the same fraction reacts in each equal time, so the half-life does not depend on how much {SO2Cl2} there is. k is in s⁻¹, so t½ comes out in seconds first.',
      'b) 5.00 min = 300. s, so k₂ = 0.693 ÷ 300. s = 2.31 × 10⁻³ s⁻¹. || The same formula run backwards. A half-life 105 times shorter needs a rate constant 105 times larger.',
      'c) Arrhenius: ln(k₂ ÷ k₁) = −(Ea ÷ R)(1/T₂ − 1/T₁), with T₁ = 320.0 + 273.15 = 593.15 K and Ea = 210 × 10³ J/mol. || Only the ratio of the k values appears, so their units cancel as long as both are in s⁻¹. T must be in kelvin and Ea in J to match R.',
      'ln(2.31 × 10⁻³ ÷ 2.20 × 10⁻⁵) = ln(105) = 4.654. 1/T₂ = 1/593.15 − (4.654 × 8.314 ÷ 210 × 10³) = 1.6859 × 10⁻³ − 1.843 × 10⁻⁴ = 1.5016 × 10⁻³ K⁻¹. || Higher temperature gives more molecules with at least Ea of energy, so k grows. Solving for 1/T₂ means it must come out smaller than 1/T₁.',
      'T₂ = 666 K = 393 °C. || A rise of only 73 °C speeds the reaction up 105 times, because Ea is large: the larger Ea is, the more strongly k depends on temperature.'] },
  energyQ({ R: 60, TS1: 150, I: 20, TS2: 135, P: 95 }, { therm: 1, small: 1, large: 3, ts: 1, steps: [
    '{2D} sits above {2A} + B, so the overall reaction is endothermic. || The overall ΔH depends only on the first and last levels, not on the hills or the valley between them.',
    'Barriers in diagram units: k₁ = 150 − 60 = 90, k₋₁ = 150 − 20 = 130, k₂ = 135 − 20 = 115, k₋₂ = 135 − 95 = 40. || Each barrier is an activation energy Ea: the energy the molecules need to reach the transition state. A forward step climbs from the valley on the left of its peak, and a reverse step climbs from the valley on the right.',
    'Biggest barrier → smallest k: k₋₁. Smallest barrier → largest k: k₋₂. || This follows from the Arrhenius equation, k = A·e^(−Ea/RT): the higher the barrier, the smaller the fraction of collisions with enough energy to cross it. All steps have the same A, so the barriers alone decide the order of the k values.',
    'TS₁ is drawn higher, but the climb to it from {2A} + B is only 90. || The intermediate B + C sits below the reactants, so molecules collect there, and climbing out of that valley to TS₂ takes 115. That is the biggest climb on the path, so TS₂ controls the rate. The highest peak is not always the one that limits the rate: what counts is the biggest climb from the lowest point reached so far.'] }),
] },

/* ================= EXAM 3G (harder) ================= */
{ id: 'G', code: '3G', title: 'Practice exam', note: 'Harder versions of the same 12 question types', questions: [
  { slot: 1, pts: 8,
    prompt: 'Write the balanced formation reaction for methylammonium iodide, {CH3NH3I(s)}. Show the state of every chemical. The standard state of carbon is graphite, C(s).',
    parts: [{ type: 'formation', product: '{CH3NH3I(s)}', rows: [
      { el: 'C', options: ['C(s)', 'C(g)', '{CH4(g)}'], answer: 0, coef: 1 },
      { el: 'H', options: H_OPTS, answer: 0, coef: 3 },
      { el: 'N', options: N_OPTS, answer: 0, coef: 1 / 2 },
      { el: 'I', options: ['{I2(s)}', '{I2(g)}', 'I(g)'], answer: 0, coef: 1 / 2 }] }],
    steps: [
      'A formation reaction makes exactly 1 mol of one compound from its elements, each in its standard state: the most stable form at 25 °C and 1 atm. || Starting every compound from the same point is what lets ΔH°f values be compared and combined.',
      'Count atoms in {CH3NH3I}: C = 1, H = 3 + 3 = 6, N = 1, I = 1. || H appears twice in the formula, so add both groups. Atoms are conserved, so every atom in the product must be supplied by an element on the left.',
      'Standard states: C(s, graphite), {H2(g)}, {N2(g)}, {I2(s)}. || Graphite is a solid network of carbon atoms, so it has no subscript. Hydrogen and nitrogen are two-atom gases. Iodine is also made of two-atom molecules, but {I2} is large and has strong dispersion forces, so it is a solid at 25 °C ({F2} and {Cl2} are gases, {Br2} is a liquid). {CH4(g)} is a compound, so it can never be a reactant in a formation reaction.',
      'Coefficients: C = 1, {H2} = 6 ÷ 2 = 3, {N2} = 1 ÷ 2 = ½, {I2} = 1 ÷ 2 = ½. || The compound\'s coefficient is fixed at 1, so the elements take whatever numbers balance it. A fraction is fine because it means a fraction of a mole, not a piece of a molecule.',
      'Answer: C(s) + {3H2(g)} + ½ {N2(g)} + ½ {I2(s)} → {CH3NH3I(s)}. || Check it: the atoms on the left add up to the formula, every element is in its standard state, and exactly 1 mol of product forms.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that burns 0.5000 kg of octane, {C8H18(l)}.<div class="eq">{2C8H18(l)} + {25O2(g)} → {16CO2(g)} + {18H2O(l)}    ΔH°rxn = −1.094 × 10⁴ kJ</div><p class="data">Molar masses: C = 12.011, H = 1.008 g/mol</p>',
    parts: [num(-23940, { label: 'Enthalpy change', signed: true, unit: 'kJ', sf: 4, show: '−2.394 × 10⁴ kJ', traps: [
      { v: -47885, msg: 'The −1.094 × 10⁴ kJ is for 2 mol {C8H18}. Divide by 2 to get the heat per mole of octane.' },
      { v: -23.94, msg: 'You used 0.5000 as grams. Molar mass is in g/mol, so convert first: 0.5000 kg = 500.0 g.' },
      { v: -47.885, msg: 'Two things to fix: convert 0.5000 kg to 500.0 g, and divide the heat by 2, the coefficient of {C8H18}.' }] })],
    steps: [
      'ΔH°rxn belongs to the equation exactly as written: it is the heat for the number of moles shown by the coefficients. || Heat is an extensive quantity, so it scales with how much reacts. The plan is to find the moles of octane and scale the heat to match.',
      'Convert the mass: 0.5000 kg × 1000 g/kg = 500.0 g. || Molar mass is in grams per mole, so the mass must be in grams.',
      'Molar mass of {C8H18} = 8(12.011) + 18(1.008) = 114.23 g/mol. Moles = 500.0 ÷ 114.23 = 4.377 mol. || Convert to moles because the equation counts particles, not grams.',
      'The −1.094 × 10⁴ kJ is for 2 mol {C8H18}, which is −5470 kJ per mol of octane. || The coefficient is the link between one run of the equation as written and moles of this substance. The larger coefficients on {O2}, {CO2} and {H2O} play no part.',
      'ΔH = 4.377 mol × (−1.094 × 10⁴ kJ ÷ 2 mol) = −2.394 × 10⁴ kJ. || The answer is negative because combustion is exothermic: the C=O bonds in {CO2} and the O–H bonds in {H2O} are much stronger than the C–C, C–H and O=O bonds that are broken, so the extra energy leaves as heat.'] },
  { slot: 3, pts: 8,
    prompt: 'Use the data table to calculate ΔH°rxn, in kJ, for the reaction that makes nitric acid<div class="eq">{3NO2(g)} + {H2O(l)} → {2HNO3(aq)} + NO(g)</div>',
    data: [['{NO2(g)}', '+33.2'], ['{H2O(l)}', '−285.8'], ['{H2O(g)}', '−241.8'], ['{HNO3(aq)}', '−207.4'], ['NO(g)', '+91.3']],
    parts: [num(-137.3, { label: 'ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '−137.3 kJ', traps: [
      { v: -181.3, msg: 'You used ΔH°f of {H2O(g)}. The water in this equation is a liquid, so use −285.8 kJ/mol.' },
      { v: -509.7, msg: 'You added the reactant term instead of subtracting it. ΔH°rxn = products − reactants, and the reactant sum here is negative.' }] })],
    steps: [
      'Enthalpy is a state function: ΔH depends only on where the reaction starts and ends, not on the path (Hess\'s law). || So picture two stages. First take the reactants apart into their elements: −Σ n·ΔH°f(reactants). Then build the products from those elements: +Σ n·ΔH°f(products). Adding the stages gives products − reactants.',
      'Products: 2(−207.4) + (+91.3) = −414.8 + 91.3 = −323.5 kJ. || Each ΔH°f is per mole, so it is multiplied by its coefficient. NO has a positive ΔH°f: it is higher in enthalpy than the {N2} and {O2} it is made from, and its sign has to be kept.',
      'Reactants: 3(+33.2) + (−285.8) = 99.6 − 285.8 = −186.2 kJ. || Use {H2O(l)}, the state in the equation. {H2O(g)} is a distractor: it is 44.0 kJ/mol higher because turning liquid water into vapor takes energy.',
      'ΔH°rxn = −323.5 − (−186.2) = −137.3 kJ. || Subtracting a negative number adds it, which is the step where sign errors usually happen.',
      'No element in its standard state appears here, so no value in the table is zero. || The negative result means the products are lower in enthalpy than the reactants, so the reaction gives off heat.'] },
  { slot: 4, pts: 10,
    prompt: 'A gas in a cylinder with a piston is compressed from 2450 mL to 875 mL by a constant outside pressure of 1520 mmHg. During the compression the gas releases 245 J of heat to the surroundings.<p class="data">1 atm = 760 mmHg. 1 L·atm = 101.3 J</p>a) Find the work w, in J, for the gas.<br>b) Find ΔE of the gas, in J.<br>c) Later the gas, starting again at 875 mL, expands against a constant outside pressure of 0.950 atm and does 212 J of work on the surroundings. Find its final volume, in mL.',
    parts: [num(319, { label: 'a) Work w', signed: true, unit: 'J', sf: 3, show: '+319 J', traps: [
      { v: 3.15, msg: 'That is the work in L·atm. Multiply by 101.3 J/(L·atm) to get joules.' },
      { v: 242512, msg: 'You used the pressure in mmHg. Convert it to atm first: 1520 ÷ 760 = 2.000 atm, so the answer comes out in L·atm.' }] }),
      num(74, { label: 'b) ΔE of the gas', signed: true, unit: 'J', sf: [2, 3], show: '+74 J', traps: [
        { v: 564, msg: 'Check the signs. The gas releases heat, so q = −245 J. Work is done on the gas, so w = +319 J. ΔE = q + w = +74 J.' }] }),
      num(3080, { label: 'c) Final volume', unit: 'mL', sf: 3, show: '3.08 × 10³ mL', traps: [
        { v: 2203, msg: 'That is the change in volume, ΔV. The gas started at 875 mL, so add ΔV to it.' },
        { v: 2863, msg: 'You multiplied by 0.950 atm instead of dividing. From |w| = P·ΔV, ΔV = 212 J ÷ 101.3 J/(L·atm) ÷ 0.950 atm.' }] })],
    steps: [
      'a) Convert to atm and L: P = 1520 ÷ 760 = 2.000 atm. ΔV = 0.875 L − 2.450 L = −1.575 L. || w = −PΔV needs consistent units. With P in atm and V in L, the work comes out in L·atm, which then converts to J.',
      'w = −PΔV = −(2.000 atm)(−1.575 L) = +3.150 L·atm × 101.3 J/(L·atm) = +319 J. || In a compression the surroundings push the piston in and do work on the gas, so energy enters the gas and w is positive. The minus sign in w = −PΔV turns the negative ΔV into a positive w.',
      'b) q = −245 J, because the gas releases heat. ΔE = q + w = −245 J + 319 J = +74 J. || The first law: the internal energy changes by the heat that comes in plus the work done on the system. The gas gains more energy from the work than it loses as heat, so ΔE is positive.',
      'c) The gas does work, so w = −212 J = −PΔV. ΔV = 212 J ÷ 101.3 J/(L·atm) ÷ 0.950 atm = 2.203 L = 2203 mL. || Work done by the system is negative, so ΔV is positive: an expansion. Convert J back to L·atm before dividing by the pressure in atm.',
      'Final volume = 875 mL + 2203 mL = 3078 mL = 3.08 × 10³ mL. || ΔV is final minus initial, so the final volume is the start plus the change.'] },
  { slot: 5, pts: 8,
    prompt: 'A 425 mL sample of {O2(g)} is collected over water at 30 °C, so the gas is a mixture of {O2(g)} and water vapor. The total pressure is 0.985 atm, and the vapor pressure of water at 30 °C is 0.0419 atm. Calculate the mass, in grams, of the gas mixture.<p class="data">Molar masses: {O2} = 32.00, {H2O} = 18.015 g/mol</p>',
    parts: [num(0.529, { label: 'Mass of the mixture', unit: 'g', tol: 0.015, sf: 3, show: '0.529 g', traps: [
      { v: 529, msg: 'You used 425 L. Convert 425 mL to 0.425 L.' },
      { v: 5.34, msg: 'You used 30 for T. The ideal gas law needs kelvin: 30 + 273.15 = 303.15 K.' },
      { v: 0.313, msg: 'You swapped the mole fractions. Water vapor is only 0.0419 ÷ 0.985 = 0.0425 of the moles.' },
      { v: 0.5385, msg: 'You treated all of the gas as {O2}. Part of the pressure, 0.0419 atm, comes from water vapor, which has a smaller molar mass.' }] })],
    steps: [
      'A gas collected over water is never pure. || Some water evaporates into it until the water vapor reaches its vapor pressure, which depends only on the temperature. So the vapor pressure given in the problem is the partial pressure of {H2O(g)} in the mixture.',
      'Total moles: n = (0.985 atm)(0.425 L) ÷ (0.082057 × 303.15 K) = 0.01683 mol. || In an ideal gas the particles do not interact, so PV = nRT counts both gases together. R = 0.082057 L·atm/(mol·K) fixes the units as L, atm and K, so mL is divided by 1000 and 273.15 is added to the Celsius temperature.',
      'χ({H2O}) = 0.0419 ÷ 0.985 = 0.0425 and χ({O2}) = 1 − 0.0425 = 0.9575. || This is Dalton\'s law: every mole of gas adds the same pressure, so a gas\'s share of the pressure equals its share of the moles. Put another way, P({O2}) = 0.985 − 0.0419 = 0.943 atm.',
      'Moles of each gas: n({H2O}) = 0.0425 × 0.01683 = 0.000716 mol and n({O2}) = 0.9575 × 0.01683 = 0.01611 mol.',
      'Mass = 0.01611 × 32.00 + 0.000716 × 18.015 = 0.5156 + 0.0129 = 0.529 g. || Moles count particles, but an {O2} molecule and an {H2O} molecule have different masses, so each gas is multiplied by its own molar mass before adding.'] },
  { slot: 6, pts: 8,
    prompt: 'An evacuated 255 mL bulb is filled with an unknown gas at 32.5 °C and 728 mmHg. The mass of the gas in the bulb is 0.627 g.<p class="data">1 atm = 760 mmHg. R = 0.082057 L·atm/(mol·K)</p>a) Find the density of the gas, in g/L.<br>b) Find its molar mass.<br>c) Find the density of the same gas at 0.0 °C and 1.000 atm.',
    parts: [num(2.46, { label: 'a) Density', unit: 'g/L', sf: 3, show: '2.46 g/L', traps: [
      { v: 0.00246, msg: 'That is the density in g/mL. Convert the volume to liters: 255 mL = 0.255 L.' },
      { v: 0.407, msg: 'You divided the wrong way. Density is mass ÷ volume: 0.627 g ÷ 0.255 L.' }] }),
      num(64.4, { label: 'b) Molar mass', unit: 'g/mol', sf: 3, show: '64.4 g/mol', traps: [
        { v: 6.85, msg: 'You used 32.5 for T. The gas law needs kelvin: 32.5 + 273.15 = 305.65 K.' },
        { v: 0.0847, msg: 'You used the pressure in mmHg. With R = 0.082057 the pressure must be in atm: 728 ÷ 760 = 0.9579 atm.' }] }),
      num(2.87, { label: 'c) Density at 0.0 °C and 1.000 atm', unit: 'g/L', sf: 3, show: '2.87 g/L', traps: [
        { v: 2.75, msg: 'You changed the temperature but not the pressure. The pressure also rises, from 0.9579 atm to 1.000 atm, which packs the gas tighter.' },
        { v: 2.10, msg: 'The ratio is upside down. Cooling a gas and raising its pressure both pack it tighter, so the density must go up, not down.' }] })],
    steps: [
      'a) d = m ÷ V = 0.627 g ÷ 0.255 L = 2.46 g/L. || Gas densities are given in g/L because a gas is about a thousand times less dense than a liquid. Convert mL to L first: 255 mL = 0.255 L.',
      'Convert to the units of R: P = 728 ÷ 760 = 0.9579 atm, T = 32.5 + 273.15 = 305.65 K. || R = 0.082057 L·atm/(mol·K) only works with atm, L and K.',
      'b) M = dRT ÷ P = (2.459 g/L)(0.082057)(305.65 K) ÷ 0.9579 atm = 64.4 g/mol. || This is PV = nRT with n = m ÷ M, rearranged: d = PM ÷ RT. The heavier each particle, the denser the gas at the same T and P. 64.4 g/mol fits {SO2} (64.07 g/mol).',
      'c) d = PM ÷ RT = (1.000 atm)(64.4 g/mol) ÷ (0.082057 × 273.15 K) = 2.87 g/L. || Density goes up with pressure and down with temperature. Here the gas is both colder and at a higher pressure, so it is denser than in part a.'] },
  { slot: 7, pts: 8,
    prompt: 'Liquid ammonia has a vapor pressure of 0.526 atm at −45.0 °C. Its normal boiling point is −33.4 °C.<p class="data">1 atm = 760 torr. R = 8.314 J/(mol·K)</p>a) Which is the strongest force between {NH3} molecules in the liquid?<br>b) Find ΔHvap of ammonia, in kJ/mol.<br>c) Find the vapor pressure of ammonia at −60.0 °C, in torr.',
    parts: [ch('a) Strongest force between {NH3} molecules', ['Dispersion', 'Dipole–dipole', 'Hydrogen bonding', 'Ion–dipole'], 2, { inline: true }),
      num(25.2, { label: 'b) ΔHvap', unit: 'kJ/mol', sf: 3, show: '25.2 kJ/mol', traps: [
        { v: 285, msg: 'You mixed pressure units: 760 torr against 0.526 atm. Put both in the same unit first, for example 0.526 atm = 399.8 torr.' },
        { v: 10.9, msg: 'You used log instead of ln. The Clausius–Clapeyron equation uses the natural log.' },
        { v: 0.249, msg: 'You used R = 0.08206 L·atm/(mol·K). With energy in joules, use R = 8.314 J/(mol·K).' }] }),
      num(157, { label: 'c) Vapor pressure at −60.0 °C', unit: 'torr', sf: 3, show: '157 torr', traps: [
        { v: 1018, msg: 'Check the sign. −60.0 °C is colder than −45.0 °C, so the vapor pressure must be lower than 399.8 torr, not higher.' },
        { v: 0.207, msg: 'That is the pressure in atm. Multiply by 760 to get torr.' },
        { v: 46.5, msg: 'You used 10^x instead of eˣ to undo the natural log.' }] })],
    steps: [
      'a) {NH3} has three N–H bonds and a lone pair on N, so it forms hydrogen bonds. || A hydrogen bond needs an H bonded to N, O or F. That H is strongly positive and very small, so it can get close to the lone pair on N of a neighboring molecule. {NH3} is also polar and has dispersion forces, but hydrogen bonding is the strongest. There are no ions, so there is no ion–dipole force.',
      'b) Same units for both pressures: P₁ = 0.526 atm × 760 = 399.8 torr at T₁ = −45.0 + 273.15 = 228.15 K. P₂ = 760 torr at T₂ = −33.4 + 273.15 = 239.75 K. || At the normal boiling point the vapor pressure is exactly 1 atm = 760 torr. Only the ratio P₂ ÷ P₁ enters the equation, so any pressure unit works if both match.',
      'ln(760 ÷ 399.8) = 0.6424. 1/T₂ − 1/T₁ = 1/239.75 − 1/228.15 = −2.121 × 10⁻⁴ K⁻¹. || Use kelvin: the equation is built on absolute temperature.',
      'ΔHvap = −R·ln(P₂ ÷ P₁) ÷ (1/T₂ − 1/T₁) = −8.314 × 0.6424 ÷ (−2.121 × 10⁻⁴) = 2.52 × 10⁴ J/mol = 25.2 kJ/mol. || ΔHvap is positive because pulling molecules apart against their hydrogen bonds takes energy.',
      'c) T₃ = −60.0 + 273.15 = 213.15 K. ln(P₃ ÷ 399.8) = −(25.2 × 10³ ÷ 8.314)(1/213.15 − 1/228.15) = −3031 × 3.085 × 10⁻⁴ = −0.9349. || Use the point at −45.0 °C (or the boiling point, both give the same line).',
      'P₃ = 399.8 × e^(−0.9349) = 399.8 × 0.3927 = 157 torr. || Colder liquid, fewer molecules with enough energy to escape, so a lower vapor pressure.'] },
  { slot: 8, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing boiling point', ['{HF(l)}', '{HCl(l)}', '{HBr(l)}'], [1, 2, 0]),
      ord('b) Increasing enthalpy of vaporization', ['{CH3CH2CHO(l)}', '{CH3CH2CH2OH(l)}', '{CH3CH2CH2CH3(l)}'], [2, 0, 1]),
      ord('c) Increasing viscosity', ['{HOCH2CH2OH(l)}', '{C6H14(l)}', '{C3H5(OH)3(l)}'], [1, 0, 2])],
    steps: [
      'a) {HCl} < {HBr} < {HF}. || All three are polar, so all have dipole–dipole and dispersion forces. Between {HCl} and {HBr}, Br is a bigger atom with more electrons, so {HBr} has stronger dispersion and boils higher (−67 °C vs −85 °C), even though its dipole is smaller. {HF} is the lightest but boils far higher (20 °C): H is bonded to F, so it forms hydrogen bonds, which outweigh the extra dispersion in the larger molecules.',
      'b) {CH3CH2CH2CH3} < {CH3CH2CHO} < {CH3CH2CH2OH}. || ΔHvap is the energy needed to pull molecules out of the liquid, where they attract each other, into the gas. All three are about 58–60 g/mol, so dispersion is about equal and the extra forces decide. Butane is nonpolar: dispersion only. Propanal has a polar C=O group, which adds dipole–dipole attraction, but its H atoms are bonded to C, so it cannot hydrogen-bond with itself. 1-Propanol has an O–H and forms hydrogen bonds, the strongest of the three forces.',
      'c) {C6H14} < {HOCH2CH2OH} < {C3H5(OH)3}. || Viscosity is resistance to flow. To flow, molecules have to slide past each other, and stronger attractions hold them back. Hexane has dispersion only and flows easily. Ethylene glycol has two O–H groups, and glycerol has three, so each glycerol molecule is tied to its neighbors by the most hydrogen bonds and it is the thickest liquid.'] },
  { slot: 9, pts: 8,
    prompt: 'Acetaldehyde decomposes at 800 K:<div class="eq">{CH3CHO(g)} → {CH4(g)} + CO(g)</div>The plot shows 1/[{CH3CHO}] against time. Find the reaction order, the rate constant and the first half-life.',
    figure: { kind: 'plot', x: { label: 'Time, min', min: 0, max: 200, ticks: [0, 50, 100, 150, 200] },
      y: { label: '1/[CH3CHO]', min: 0, max: 100, ticks: [0, 20, 40, 60, 80, 100], fmt: 'int' },
      xs: [0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200], m: 0.325, b: 25.0, eq: 'y = 0.325x + 25.0' },
    parts: [ch('Reaction order', ORDERS, 2, { inline: true }),
      num(0.325, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '0.325' }),
      ch('Units of k', ['min⁻¹', 'M·min⁻¹', 'M⁻¹·min⁻¹', 'M⁻¹·s⁻¹'], 2, { inline: true }),
      num(76.9, { label: 'First half-life', unit: 'min', tol: 0.02, sf: 3, show: '76.9 min', traps: [
        { v: 2.13, msg: 'That is ln 2 ÷ k, the first-order formula. For second order, t½ = 1 ÷ (k[A]₀).' },
        { v: 3.08, msg: 'That is 1 ÷ k. You also need [A]₀: t½ = 1 ÷ (k[A]₀), and the intercept of the line, 25.0, is 1/[A]₀.' }] })],
    steps: [
      'The straight line is 1/[A] against t, which matches the second-order law 1/[A] = kt + 1/[A]₀. || In a second-order reaction the rate depends on [A]² (rate = k[A]²), so it slows down quickly as A is used up. Only one of the three plots ([A], ln[A] or 1/[A] against time) is straight for a given reaction, so the straight one identifies the order.',
      'For second order, k = slope = 0.325. || 1/[A] rises as [A] falls, so the slope is already positive and equals k with no sign change.',
      'The y-axis is in M⁻¹ and the x-axis in min, so k = 0.325 M⁻¹·min⁻¹. || Check with rate = k[A]²: M/min = k × M², so k is in M⁻¹·min⁻¹.',
      'The intercept gives the starting concentration: 1/[A]₀ = 25.0 M⁻¹, so [A]₀ = 0.0400 M. || At t = 0 the second-order law reads 1/[A] = 1/[A]₀.',
      'First half-life: t½ = 1 ÷ (k[A]₀) = (1/[A]₀) ÷ k = 25.0 ÷ 0.325 = 76.9 min. || The formula comes from putting [A] = ½[A]₀ into the second-order law: 2/[A]₀ = kt½ + 1/[A]₀.',
      'Unlike first order, a second-order half-life depends on [A]₀. || The reaction slows down as A is used up, so each half-life is twice as long as the one before it. That is why the question asks for the first one.'] },
  { slot: 10, pts: 8,
    prompt: 'The reaction {CHCl3(g)} + {Cl2(g)} → {CCl4(g)} + HCl(g) is first order in [{CHCl3}] and one-half order in [{Cl2}]. Write the rate law (type a half order as 1/2 or 0.5). Then find the factor by which the initial rate changes if [{CHCl3}] is doubled and [{Cl2}] is quadrupled.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[CHCl3]', '[Cl2]'], answer: [1, 0.5] },
      num(4, { label: 'Rate changes by a factor of', tol: 0.01, show: '4', traps: [
        { v: 8, msg: '{Cl2} is one-half order, so quadrupling it gives 4^(1/2) = 2, not 4. Factor = 2 × 2 = 4.' },
        { v: 32, msg: 'A half order is a square root, not a square: 4^(1/2) = 2. Factor = 2 × 2 = 4.' },
        { v: 6, msg: 'You added the factors. Multiply them: 2 × 4^(1/2) = 2 × 2 = 4.' }] })],
    steps: [
      'A rate law shows how the rate depends on each concentration. || The orders have to be measured, because most reactions happen in several steps and only the steps up to the slow one affect the rate. Both coefficients here are 1, but the order in {Cl2} is ½, which shows that orders cannot be read from the balanced equation.',
      'Rate = k[{CHCl3}][{Cl2}]^(1/2). || An order does not have to be a whole number.',
      'A half order is a sign of a multi-step mechanism. || Here {Cl2} first splits into two Cl atoms in a fast equilibrium, {Cl2} ⇌ 2Cl, so [Cl]² is proportional to [{Cl2}] and [Cl] is proportional to the square root of [{Cl2}]. The slow step uses one Cl atom, so the rate follows [{Cl2}]^(1/2).',
      'Factor = (2)¹ × (4)^(1/2) = 2 × 2 = 4. || Raising to the power ½ is taking a square root. Each change is raised to its own order, and the factors are multiplied because the concentrations are multiplied in the rate law. k stays the same: it changes only with temperature or a catalyst.'] },
  { slot: 11, pts: 10,
    prompt: 'Phosphine decomposes when heated:<div class="eq">{4PH3(g)} → {P4(g)} + {6H2(g)}</div>In one run, [{PH3}] falls from 0.2500 M to 0.1840 M in the first 45.0 s.<br>a) Find the average rate of the reaction over this interval, in M/s.<br>b) Find the average rate of formation of {H2}, in M/s.<br>c) The rate constant is 1.80 × 10⁻³ s⁻¹ at 327 °C and 1.35 × 10⁻² s⁻¹ at 377 °C. Find Ea, in kJ/mol.<p class="data">R = 8.314 J/(mol·K)</p>',
    parts: [num(3.67e-4, { label: 'a) Average rate of reaction', unit: 'M/s', sf: 3, show: '3.67 × 10⁻⁴ M/s', traps: [
      { v: 1.47e-3, msg: 'That is the rate at which {PH3} is used up. The rate of the reaction divides by its coefficient: rate = −(1/4)Δ[{PH3}]/Δt.' }] }),
      num(2.20e-3, { label: 'b) Rate of formation of {H2}', unit: 'M/s', sf: 3, show: '2.20 × 10⁻³ M/s', traps: [
        { v: 8.80e-3, msg: 'You multiplied the {PH3} rate by 6. Each 4 mol of {PH3} gives 6 mol of {H2}, so multiply by 6/4, or multiply the reaction rate by 6.' },
        { v: 9.78e-4, msg: 'The ratio is upside down. {H2} forms faster than {PH3} is used up, because 6 mol of {H2} form for every 4 mol of {PH3}.' }] }),
      num(131, { label: 'c) Activation energy Ea', unit: 'kJ/mol', sf: 3, show: '131 kJ/mol', traps: [
        { v: 41.3, msg: 'You used °C. The Arrhenius equation needs kelvin: 327 + 273.15 = 600.15 K and 377 + 273.15 = 650.15 K.' },
        { v: 56.8, msg: 'You used log instead of ln. The Arrhenius equation uses the natural log.' },
        { v: 1.29, msg: 'You used R = 0.08206 L·atm/(mol·K). Ea is an energy, so use R = 8.314 J/(mol·K).' }] })],
    steps: [
      'a) Δ[{PH3}] = 0.1840 − 0.2500 = −0.0660 M over Δt = 45.0 s, so −Δ[{PH3}]/Δt = 1.467 × 10⁻³ M/s. || Concentration of a reactant falls, so Δ[{PH3}] is negative. The minus sign in the rate makes the rate positive.',
      'Rate of reaction = −(1/4)Δ[{PH3}]/Δt = 1.467 × 10⁻³ ÷ 4 = 3.67 × 10⁻⁴ M/s. || Each species changes at a speed set by its coefficient. Dividing by the coefficient gives one rate for the whole reaction, the same whichever species you measure.',
      'b) Rate = (1/6)Δ[{H2}]/Δt, so Δ[{H2}]/Δt = 6 × 3.67 × 10⁻⁴ = 2.20 × 10⁻³ M/s. || Every time the reaction runs once, 4 {PH3} disappear and 6 {H2} appear, so {H2} forms 6/4 = 1.5 times as fast as {PH3} is used.',
      'c) T₁ = 327 + 273.15 = 600.15 K, T₂ = 377 + 273.15 = 650.15 K. ln(k₂ ÷ k₁) = ln(1.35 × 10⁻² ÷ 1.80 × 10⁻³) = ln(7.50) = 2.015. || The Arrhenius equation is built on absolute temperature. Only the ratio of the k values appears, so their units cancel.',
      'Ea = −R·ln(k₂ ÷ k₁) ÷ (1/T₂ − 1/T₁) = −8.314 × 2.015 ÷ (1/650.15 − 1/600.15) = −16.75 ÷ (−1.2814 × 10⁻⁴) = 1.31 × 10⁵ J/mol = 131 kJ/mol. || A 50 °C rise makes the reaction 7.5 times faster. Ea is the energy barrier a collision must clear, and a higher temperature gives many more molecules that much energy.'] },
  energyQ({ R: 100, TS1: 170, I: 120, TS2: 185, P: 100 }, { therm: 2, small: 3, large: 1, ts: 1, steps: [
    '{2D} sits at the same level as {2A} + B, so the overall reaction is thermoneutral. || The overall ΔH depends only on the first and last levels, not on the hills between them. With equal levels, no net heat is released or absorbed, even though the reaction still has barriers to cross.',
    'Barriers in diagram units: k₁ = 170 − 100 = 70, k₋₁ = 170 − 120 = 50, k₂ = 185 − 120 = 65, k₋₂ = 185 − 100 = 85. || Each barrier is an activation energy Ea: the energy the molecules need to reach the transition state. A forward step climbs from the valley on the left of its peak, and a reverse step climbs from the valley on the right.',
    'Biggest barrier → smallest k: k₋₂. Smallest barrier → largest k: k₋₁. || This follows from the Arrhenius equation, k = A·e^(−Ea/RT): the higher the barrier, the smaller the fraction of collisions with enough energy to cross it. All steps have the same A, so the barriers alone decide the order of the k values.',
    'Step 2 has a smaller barrier of its own (65) than step 1 (70), but that does not make step 1 the slow one. || The intermediate B + C sits above the reactants, so it mostly falls straight back to {2A} + B (k₋₁ is the largest k) and very little of it exists at any moment.',
    'The reaction as a whole has to climb from {2A} + B, the lowest point before TS₂, all the way up to TS₂: 185 − 100 = 85. || That is more than the 70 needed to reach TS₁, so TS₂ controls the rate. What counts is the biggest climb from the lowest point reached so far, not the size of each step\'s own barrier.'] }),
] },
/* ================= EXAM 3H (harder) ================= */
{ id: 'H', code: '3H', title: 'Practice exam', note: 'Harder versions of the same 12 question types', questions: [
  { slot: 1, pts: 8,
    prompt: 'Write the balanced formation reaction for calcium phosphate, {Ca3(PO4)2(s)}. Show the state of every chemical. The standard state of phosphorus is white phosphorus, {P4(s)}.',
    parts: [{ type: 'formation', product: '{Ca3(PO4)2(s)}', rows: [
      { el: 'Ca', options: ['Ca(s)', 'Ca(g)', '{Ca^2+(aq)}'], answer: 0, coef: 3 },
      { el: 'P', options: ['{P4(s)}', 'P(s)', '{P4(g)}'], answer: 0, coef: 1 / 2 },
      { el: 'O', options: O_OPTS, answer: 0, coef: 4 }] }],
    steps: [
      'A formation reaction makes exactly 1 mol of one compound from its elements, each in its standard state: the most stable form at 25 °C and 1 atm. || Starting every compound from the same point is what lets ΔH°f values be compared and combined.',
      'Count atoms in {Ca3(PO4)2}: Ca = 3, P = 2 × 1 = 2, O = 2 × 4 = 8. || The 2 outside the parentheses multiplies everything inside them. Atoms are conserved, so every atom in the product must be supplied by an element on the left.',
      'Standard states: Ca(s), {P4(s)}, {O2(g)}. || Calcium is a metal, so it is a solid of single atoms. White phosphorus is made of {P4} molecules, four P atoms in a small pyramid, and it is a solid at 25 °C. Oxygen atoms pair up into {O2}, a gas. An ion like {Ca^2+(aq)} is never used: a formation reaction starts from neutral elements.',
      'Coefficients: Ca = 3, {P4} = 2 ÷ 4 = ½, {O2} = 8 ÷ 2 = 4. || The compound\'s coefficient is fixed at 1, so the elements take whatever numbers balance it. ½ mol of {P4} molecules holds ½ × 4 = 2 mol of P atoms, which is what the formula needs.',
      'Answer: 3Ca(s) + ½ {P4(s)} + {4O2(g)} → {Ca3(PO4)2(s)}. || Check it: the atoms on the left add up to the formula, every element is in its standard state, and exactly 1 mol of product forms.'] },
  { slot: 2, pts: 8,
    prompt: 'Butane burns in a camping stove:<div class="eq">{2C4H10(g)} + {13O2(g)} → {8CO2(g)} + {10H2O(l)}    ΔH°rxn = −5755 kJ</div><p class="data">Molar masses: C = 12.011, H = 1.008, {O2} = 32.00 g/mol</p>a) What mass of butane, in grams, must burn to release 2.50 × 10³ kJ of heat?<br>b) Find the enthalpy change, in kJ, when 100.0 g of {O2(g)} is used up.',
    parts: [num(50.5, { label: 'a) Mass of butane', unit: 'g', sf: 3, show: '50.5 g', traps: [
      { v: 25.2, msg: 'The −5755 kJ is for 2 mol {C4H10}. One mole releases half of that, 2877.5 kJ, so it takes twice as many moles to release 2.50 × 10³ kJ.' },
      { v: 328, msg: 'You used the coefficient of {O2}. The amount asked for is butane, so use its coefficient, 2.' }] }),
      num(-1383, { label: 'b) Enthalpy change', signed: true, unit: 'kJ', sf: 4, show: '−1383 kJ', traps: [
        { v: -8992, msg: 'You divided by 2, the coefficient of {C4H10}. Use the coefficient of the substance you have grams of: 13 for {O2}.' },
        { v: -17984, msg: 'The −5755 kJ is for 13 mol {O2}. Divide by 13 to get the heat per mole of {O2}.' },
        { v: -2767, msg: 'You used 16.00 g/mol, the mass of one mole of O atoms. Oxygen gas is {O2}: 32.00 g/mol.' }] })],
    steps: [
      'ΔH°rxn belongs to the equation as written: 2 mol of butane burn with 13 mol of {O2} and release 5755 kJ. || Heat is an extensive quantity, so it scales with how much reacts. The coefficients link the moles of each substance to that heat.',
      'a) Heat released per mole of butane: 5755 kJ ÷ 2 mol = 2877.5 kJ/mol. Moles needed = 2.50 × 10³ kJ ÷ 2877.5 kJ/mol = 0.8688 mol. || This is the usual path run backwards: the heat fixes the moles, and the moles fix the mass. Released heat has ΔH < 0, but the sign cancels when heat is divided by heat per mole.',
      'Molar mass of {C4H10} = 4(12.011) + 10(1.008) = 58.12 g/mol. Mass = 0.8688 mol × 58.12 g/mol = 50.5 g. || Moles convert to grams with the molar mass of the substance asked for.',
      'b) Moles of {O2} = 100.0 g ÷ 32.00 g/mol = 3.125 mol. || Oxygen gas is made of two-atom molecules, so its molar mass is 2 × 16.00.',
      'ΔH = 3.125 mol × (−5755 kJ ÷ 13 mol) = −1383 kJ. || The −5755 kJ comes with 13 mol of {O2}, so each mole of {O2} used goes with 442.7 kJ of heat. The sign stays negative because combustion is exothermic.'] },
  { slot: 3, pts: 8,
    prompt: 'Calcium carbide reacts with water to make acetylene gas, the fuel of old miners\' lamps:<div class="eq">{CaC2(s)} + {2H2O(l)} → {Ca(OH)2(s)} + {C2H2(g)}</div>a) Use the data table to calculate ΔH°rxn, in kJ.<br>b) Find the enthalpy change, in kJ, when 25.0 g of {CaC2} reacts with excess water.<p class="data">Molar mass: {CaC2} = 64.10 g/mol</p>',
    data: [['{CaC2(s)}', '−59.8'], ['{H2O(l)}', '−285.8'], ['{H2O(g)}', '−241.8'], ['{Ca(OH)2(s)}', '−986.1'], ['{C2H2(g)}', '+226.7']],
    parts: [num(-128.0, { label: 'a) ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '−128.0 kJ', traps: [
      { v: -216.0, msg: 'You used ΔH°f of {H2O(g)}. The water in this equation is a liquid, so use −285.8 kJ/mol.' },
      { v: -581.4, msg: 'ΔH°f of {C2H2(g)} is positive, +226.7 kJ/mol. Keep its sign when you add up the products.' },
      { v: -413.8, msg: 'You left out the coefficient of water. There are 2 mol of {H2O(l)}: 2(−285.8) = −571.6 kJ.' },
      { v: -1390.8, msg: 'You added the reactant term instead of subtracting it. ΔH°rxn = products − reactants.' }] }),
      num(-49.9, { label: 'b) Enthalpy change for 25.0 g', signed: true, unit: 'kJ', sf: 3, show: '−49.9 kJ', traps: [
        { v: -3200, msg: 'You multiplied grams by kJ. Convert 25.0 g of {CaC2} to moles first.' }] })],
    steps: [
      'Enthalpy is a state function: ΔH depends only on where the reaction starts and ends, not on the path (Hess\'s law). || So picture two stages. First take the reactants apart into their elements: −Σ n·ΔH°f(reactants). Then build the products from those elements: +Σ n·ΔH°f(products). Adding the stages gives products − reactants.',
      'Products: (−986.1) + (+226.7) = −759.4 kJ. || Both coefficients are 1. Acetylene has a positive ΔH°f: it is higher in enthalpy than the graphite and {H2} it is made from, and its sign has to be kept.',
      'Reactants: (−59.8) + 2(−285.8) = −59.8 − 571.6 = −631.4 kJ. || Use {H2O(l)}, the state in the equation. The {H2O(g)} value is a distractor: vapor is 44.0 kJ/mol higher in enthalpy than liquid water.',
      'a) ΔH°rxn = −759.4 − (−631.4) = −128.0 kJ. || Subtracting a negative number adds it, which is the step where sign errors usually happen. The result is negative, so the reaction gives off heat.',
      'b) Moles of {CaC2} = 25.0 g ÷ 64.10 g/mol = 0.3900 mol. ΔH = 0.3900 mol × (−128.0 kJ ÷ 1 mol) = −49.9 kJ. || The −128.0 kJ belongs to 1 mol of {CaC2}, its coefficient in the equation, so the heat scales with the moles that react.'] },
  { slot: 4, pts: 10,
    prompt: 'a) A 45.0 g block of iron at 95.0 °C is dropped into 120.0 g of water at 22.0 °C in an insulated cup. Find the final temperature of the iron and the water. Assume no heat is lost to the cup or the air.<p class="data">Cs(iron) = 0.449 J/(g·°C). Cs(water) = 4.184 J/(g·°C)</p>b) Use Hess\'s law and the three equations to find ΔH, in kJ, for<div class="eq">{2N2(g)} + {5O2(g)} → {2N2O5(g)}</div><div class="eq">(1)  {N2(g)} + {O2(g)} → 2NO(g)    ΔH = +180.5 kJ<br>(2)  2NO(g) + {O2(g)} → {2NO2(g)}    ΔH = −114.1 kJ<br>(3)  {4NO2(g)} + {O2(g)} → {2N2O5(g)}    ΔH = −110.2 kJ</div>',
    parts: [num(24.8, { label: 'a) Final temperature', unit: '°C', tol: 0.01, sf: 3, show: '24.8 °C', traps: [
      { v: 58.5, msg: 'The midpoint would only be right if both objects took the same heat per degree. Water takes far more, so the final temperature stays close to the water\'s 22.0 °C.' },
      { v: 41.9, msg: 'You left out the specific heats. Iron needs only 0.449 J to warm 1 g by 1 °C and water needs 4.184 J, so balance m·Cs·ΔT for each.' },
      { v: 78.8, msg: 'You swapped the specific heats. Iron is 0.449 J/(g·°C) and water is 4.184 J/(g·°C).' }] }),
      num(22.6, { label: 'b) ΔH for {2N2(g)} + {5O2(g)} → {2N2O5(g)}', signed: true, unit: 'kJ', tol: 0.01, dp: 1, show: '+22.6 kJ', traps: [
        { v: -43.8, msg: 'The target has 2 mol of {N2}, so equations 1 and 2 are each needed twice. Multiply both, and their ΔH values, by 2.' },
        { v: -699.4, msg: 'Equation 1 goes in as written, not reversed: {N2} is a reactant in the target. Keep +180.5 kJ and double it.' },
        { v: 11.3, msg: 'That is ΔH for 1 mol of {N2O5}. The target equation makes 2 mol, so ΔH is twice as large.' }] })],
    steps: [
      'a) Heat lost by the iron = heat gained by the water: −m(Fe)·Cs(Fe)·(Tf − 95.0) = m(w)·Cs(w)·(Tf − 22.0). || Energy is conserved in the insulated cup. Heat flows from the hot iron into the cool water until both reach the same temperature Tf, so the joules the iron loses are exactly the joules the water gains.',
      'Heat per degree: iron 45.0 × 0.449 = 20.21 J/°C, water 120.0 × 4.184 = 502.1 J/°C. || m·Cs is the heat each object takes to warm by 1 °C. The water needs about 25 times more heat per degree, so its temperature will barely move.',
      'Solve: Tf = (20.21 × 95.0 + 502.1 × 22.0) ÷ (20.21 + 502.1) = (1920 + 11046) ÷ 522.3 = 24.8 °C. || This is an average of the two starting temperatures, weighted by m·Cs. Tf lies between 22.0 and 95.0 °C and much nearer the water.',
      'b) Equation 1 × 2: {2N2(g)} + {2O2(g)} → 4NO(g), ΔH = 2(+180.5) = +361.0 kJ. || {N2} is a reactant in the target with a coefficient of 2. Doubling an equation doubles the amount that reacts, so it doubles ΔH.',
      'Equation 2 × 2: 4NO(g) + {2O2(g)} → {4NO2(g)}, ΔH = 2(−114.1) = −228.2 kJ. || NO is not in the target, so it must cancel. Equation 1 now makes 4 NO, so equation 2 must use 4 NO.',
      'Equation 3 as written: {4NO2(g)} + {O2(g)} → {2N2O5(g)}, ΔH = −110.2 kJ. || It uses exactly the 4 {NO2} that equation 2 made and gives the 2 {N2O5} the target needs.',
      'Add: 4NO and {4NO2} cancel and the {O2} adds up to 2 + 2 + 1 = 5, leaving {2N2(g)} + {5O2(g)} → {2N2O5(g)}. ΔH = 361.0 − 228.2 − 110.2 = +22.6 kJ. || Enthalpy is a state function, so the path through NO and {NO2} gives the same ΔH as the direct reaction.'] },
  { slot: 5, pts: 8,
    prompt: 'A 2.75 L tank holds natural gas, a mixture of methane, {CH4(g)}, and ethane, {C2H6(g)}, at 18.0 °C. The total pressure is 108.2 kPa, and the partial pressure of ethane is 9.6 kPa.<p class="data">Molar masses: {CH4} = 16.04, {C2H6} = 30.07 g/mol. 1 atm = 101.325 kPa. R = 0.082057 L·atm/(mol·K)</p>a) Calculate the mass, in grams, of the gas in the tank.<br>b) Find the density of the mixture, in g/L.',
    parts: [num(2.12, { label: 'a) Mass of the mixture', unit: 'g', tol: 0.015, sf: 3, show: '2.12 g', traps: [
      { v: 215, msg: 'You used 108.2 as atm. With R = 0.082057 the pressure must be in atm: 108.2 kPa ÷ 101.325 = 1.068 atm.' },
      { v: 34.4, msg: 'You used 18.0 for T. The ideal gas law needs kelvin: 18.0 + 273.15 = 291.15 K.' },
      { v: 3.54, msg: 'You swapped the mole fractions. Ethane is only 9.6 ÷ 108.2 = 0.0887 of the moles.' },
      { v: 1.97, msg: 'You treated all of the gas as {CH4}. 0.0887 of the moles are the heavier ethane.' }] }),
      num(0.773, { label: 'b) Density of the mixture', unit: 'g/L', tol: 0.015, sf: 3, show: '0.773 g/L', traps: [
        { v: 1.29, msg: 'You divided the wrong way. Density is mass ÷ volume: 2.12 g ÷ 2.75 L.' }] })],
    steps: [
      'Convert to the units of R: P = 108.2 ÷ 101.325 = 1.0679 atm, T = 18.0 + 273.15 = 291.15 K. || R = 0.082057 L·atm/(mol·K) only works with atm, L and K. 1 atm = 101325 Pa = 101.325 kPa.',
      'Total moles: n = (1.0679 atm)(2.75 L) ÷ (0.082057 × 291.15 K) = 0.1229 mol. || In an ideal gas the particles do not interact, so PV = nRT counts both gases together.',
      'χ({C2H6}) = 9.6 ÷ 108.2 = 0.0887 and χ({CH4}) = 1 − 0.0887 = 0.9113. || This is Dalton\'s law: a gas\'s share of the pressure equals its share of the moles. A mole fraction is a ratio of two pressures, so the kPa cancel.',
      'Moles of each gas: n({CH4}) = 0.9113 × 0.1229 = 0.1120 mol and n({C2H6}) = 0.0887 × 0.1229 = 0.01091 mol.',
      'a) Mass = 0.1120 × 16.04 + 0.01091 × 30.07 = 1.797 + 0.328 = 2.12 g. || Moles count particles, but particles of different gases have different masses, so each gas is multiplied by its own molar mass before adding.',
      'b) d = 2.12 g ÷ 2.75 L = 0.773 g/L. || The mixture behaves like one gas with an average molar mass, 2.12 g ÷ 0.1229 mol = 17.3 g/mol, a little above pure methane because of the ethane.'] },
  { slot: 6, pts: 8,
    prompt: 'A weather balloon is filled with helium on the ground, where it holds 1.25 × 10³ L at 22.0 °C and 755 mmHg. It rises to a height where the pressure is 285 mmHg and the temperature is −35.0 °C. Assume no helium escapes.<p class="data">Molar mass: He = 4.003 g/mol. 1 atm = 760 mmHg. R = 0.082057 L·atm/(mol·K)</p>a) Find the volume of the balloon at that height, in L.<br>b) Find the density of the helium at that height, in g/L.',
    parts: [num(2672, { label: 'a) Volume at the height', unit: 'L', sf: 3, show: '2.67 × 10³ L', traps: [
      { v: 381, msg: 'The pressure ratio is upside down. The outside pressure drops, so the balloon expands: V₂ = V₁ × (P₁ ÷ P₂).' },
      { v: 4104, msg: 'The temperature ratio is upside down. The gas cools, which shrinks it a little: multiply by T₂ ÷ T₁ = 238.15 ÷ 295.15.' },
      { v: 3311, msg: 'You changed the pressure but not the temperature. The gas also cools from 295.15 K to 238.15 K, which shrinks it.' }] }),
      num(0.0768, { label: 'b) Density at the height', unit: 'g/L', sf: 3, show: '0.0768 g/L', traps: [
        { v: 58.4, msg: 'You used the pressure in mmHg. With R = 0.082057 the pressure must be in atm: 285 ÷ 760 = 0.375 atm.' },
        { v: 0.164, msg: 'That is the density on the ground. Use the pressure and temperature at the height: 285 mmHg and −35.0 °C.' },
        { v: 0.0594, msg: '−35.0 °C is 273.15 − 35.0 = 238.15 K. You added 35.0 instead of subtracting it.' }] })],
    steps: [
      'Both P and T change while n stays fixed, so combine Boyle\'s and Charles\'s laws: P₁V₁ ÷ T₁ = P₂V₂ ÷ T₂. || From PV = nRT, PV ÷ T = nR, which stays constant when no gas enters or leaves.',
      'Kelvin: T₁ = 22.0 + 273.15 = 295.15 K, T₂ = −35.0 + 273.15 = 238.15 K. || Gas volume is proportional to absolute temperature. A negative Celsius temperature is still a positive kelvin temperature.',
      'a) V₂ = V₁ × (P₁ ÷ P₂) × (T₂ ÷ T₁) = 1250 L × (755 ÷ 285) × (238.15 ÷ 295.15) = 1250 × 2.649 × 0.8069 = 2.67 × 10³ L. || The pressure ratio is a ratio of two mmHg values, so no conversion is needed. The lower outside pressure lets the gas expand a lot; the cold shrinks it only a little.',
      'b) d = PM ÷ RT = (285 ÷ 760 atm)(4.003 g/mol) ÷ (0.082057 × 238.15 K) = 0.375 × 4.003 ÷ 19.54 = 0.0768 g/L. || This is PV = nRT with n = mass ÷ M, rearranged. Here the pressure must be in atm to match R.',
      'Check: the mass of helium is fixed, so density × volume must agree. On the ground d = 0.164 g/L and 0.164 × 1250 = 205 g. At the height, 0.0768 × 2672 = 205 g. || The same helium spread over a larger volume is less dense.'] },
  { slot: 7, pts: 8,
    prompt: 'Chloroform, {CHCl3}, boils at 61.2 °C at 1 atm, and its ΔHvap = 31.4 kJ/mol.<p class="data">1 atm = 760 mmHg. R = 8.314 J/(mol·K)</p>a) Which forces act between {CHCl3} molecules in the liquid?<br>b) Find the vapor pressure of chloroform at 25.0 °C, in mmHg.<br>c) At what temperature, in °C, is its vapor pressure 100. mmHg?',
    parts: [ch('a) Forces between {CHCl3} molecules', ['Dispersion only', 'Dispersion and dipole–dipole', 'Dispersion, dipole–dipole and hydrogen bonding', 'Ion–dipole'], 1),
      num(193, { label: 'b) Vapor pressure at 25.0 °C', unit: 'mmHg', sf: 3, show: '193 mmHg', traps: [
        { v: 2995, msg: 'Check the sign. 25.0 °C is below the boiling point, so the vapor pressure must be less than 760 mmHg.' },
        { v: 32.3, msg: 'You used 10^x instead of eˣ to undo the natural log.' },
        { v: 0.254, msg: 'That is the pressure in atm. Multiply by 760 to get mmHg.' },
        { v: 759, msg: 'You used ΔHvap in kJ/mol with R in J/(mol·K). Convert: 31.4 kJ/mol = 31,400 J/mol.' }] }),
      num(10.3, { label: 'c) Temperature', unit: '°C', tol: 0.03, sf: 3, show: '10.3 °C', traps: [
        { v: 283.5, msg: 'That is the temperature in kelvin. The question asks for °C: 283.5 − 273.15 = 10.3 °C.' },
        { v: 37.0, msg: 'You used log instead of ln. The Clausius–Clapeyron equation uses the natural log.' },
        { v: 134.4, msg: 'Check the sign. A vapor pressure below 760 mmHg needs a temperature below the boiling point.' }] })],
    steps: [
      'a) {CHCl3} is tetrahedral with three C–Cl bonds and one C–H bond, so the bond dipoles do not cancel and the molecule is polar. || Cl is much more electronegative than C, so each C–Cl bond is polar, and the one C–H bond breaks the symmetry. Every molecule also has dispersion forces, which are strong here because of the three Cl atoms.',
      'There is no hydrogen bonding: the only H is bonded to C, not to N, O or F. || So the forces are dispersion and dipole–dipole. Ion–dipole forces need ions, and a pure molecular liquid has none.',
      'b) At the normal boiling point the vapor pressure is 760 mmHg. Use P₁ = 760 mmHg at T₁ = 61.2 + 273.15 = 334.35 K, T₂ = 25.0 + 273.15 = 298.15 K and ΔHvap = 31.4 × 10³ J/mol. || A liquid boils when its vapor pressure equals the outside pressure, and normal means 1 atm, so the boiling point is a known point on the curve.',
      'ln(P₂ ÷ 760) = −(31.4 × 10³ ÷ 8.314)(1/298.15 − 1/334.35) = −3777 × 3.631 × 10⁻⁴ = −1.3715. || 1/T₂ is larger than 1/T₁ because T₂ is colder, so the right side is negative and P₂ comes out below 760.',
      'P₂ = 760 × e^(−1.3715) = 760 × 0.2537 = 193 mmHg. || Chloroform is volatile: at room temperature its vapor pressure is already a quarter of an atmosphere.',
      'c) 1/T₃ = 1/T₁ − R·ln(P₃ ÷ P₁) ÷ ΔHvap = 1/334.35 − 8.314 × ln(100. ÷ 760) ÷ 31,400 = 2.9909 × 10⁻³ + 5.370 × 10⁻⁴ = 3.5279 × 10⁻³ K⁻¹. || ln(100. ÷ 760) = −2.028 is negative, so 1/T₃ grows and T₃ falls.',
      'T₃ = 283.5 K = 10.3 °C. || A lower vapor pressure means a colder liquid, as it must.'] },
  { slot: 8, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing boiling point', ['{Cl2(l)}', '{ICl(l)}', '{Br2(l)}'], [0, 2, 1]),
      ord('b) Increasing surface tension', ['{CH3CH2OH(l)}', '{C3H5(OH)3(l)}', '{C5H12(l)}'], [2, 0, 1]),
      ord('c) Increasing vapor pressure at 25 °C', ['{CH3CH2SH(l)}', '{C7H16(l)}', '{CH3OH(l)}'], [1, 2, 0])],
    steps: [
      'a) {Cl2} < {Br2} < {ICl}. || {Cl2} and {Br2} are nonpolar, so dispersion decides. {Br2} (160 g/mol) has many more electrons than {Cl2} (71 g/mol) and boils far higher: 59 °C against −34 °C. {ICl} has almost the same mass as {Br2} (162 g/mol), so its dispersion is about the same, but I and Cl differ in electronegativity, so {ICl} is polar and adds dipole–dipole forces. It boils at 97 °C.',
      'b) {C5H12} < {CH3CH2OH} < {C3H5(OH)3}. || Surface tension is the energy needed to stretch the surface. Molecules at the surface have neighbors on one side only, so the stronger the attractions, the harder they are pulled inward. Pentane has dispersion only. Ethanol has one O–H and hydrogen-bonds. Glycerol has three O–H groups, so each molecule is held by the most hydrogen bonds.',
      'c) {C7H16} < {CH3OH} < {CH3CH2SH}. || Vapor pressure runs opposite to the strength of the attractions. Heptane has dispersion only, but at 100 g/mol it has so many electrons that its attractions beat methanol\'s hydrogen bonds (heptane boils at 98 °C, methanol at 65 °C). Ethanethiol is polar, but S is not electronegative enough for S–H to hydrogen-bond, so it has the weakest attractions here and boils at only 35 °C.'] },
  { slot: 9, pts: 8,
    prompt: 'Ammonia decomposes on a hot tungsten wire:<div class="eq">{2NH3(g)} → {N2(g)} + {3H2(g)}</div>The plot shows [{NH3}] against time. Find the reaction order and the rate constant, convert k to M/s, and find the half-life of this run.',
    figure: { kind: 'plot', x: { label: 'Time, min', min: 0, max: 50, ticks: [0, 10, 20, 30, 40, 50] },
      y: { label: '[NH3], M', min: 0, max: 5e-3, ticks: [0, 1e-3, 2e-3, 3e-3, 4e-3, 5e-3], fmt: 'sci' },
      xs: [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50], m: -6.00e-5, b: 4.00e-3, eq: 'y = −6.00E−05x + 4.00E−03' },
    parts: [ch('Reaction order', ORDERS, 0, { inline: true }),
      num(6.00e-5, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '6.00 × 10⁻⁵' }),
      ch('Units of k', ['min⁻¹', 'M·min⁻¹', 'M⁻¹·min⁻¹', 'M·s⁻¹'], 1, { inline: true }),
      num(1.00e-6, { label: 'k in M/s', unit: 'M/s', sf: 3, show: '1.00 × 10⁻⁶ M/s', traps: [
        { v: 3.60e-3, msg: 'You multiplied by 60. Less {NH3} is used per second than per minute, so divide by 60.' },
        { v: 6.00e-5, msg: 'That is k in M/min. Divide by 60 s/min to get M/s.' }] }),
      num(33.3, { label: 'Half-life of this run', unit: 'min', sf: 3, show: '33.3 min', traps: [
        { v: 66.7, msg: 'That is the time for all of the {NH3} to be used up, [A]₀ ÷ k. Half of it is gone in half that time: t½ = [A]₀ ÷ 2k.' },
        { v: 11552, msg: 'That is ln 2 ÷ k, the first-order formula. For zero order, t½ = [A]₀ ÷ 2k.' }] })],
    steps: [
      'The plot of [A] against t is a straight line, which matches the zero-order law [A] = −kt + [A]₀. || On a hot metal surface the reaction happens only at surface sites. When the gas covers every site, more {NH3} cannot speed it up, so the rate stays constant: rate = k[{NH3}]⁰ = k.',
      'Slope = −k, so k = 6.00 × 10⁻⁵. || The line falls because {NH3} is used up, but a rate constant is always positive.',
      'The y-axis is in M and the x-axis in min, so k = 6.00 × 10⁻⁵ M·min⁻¹. || For zero order, rate = k, so k has the units of a rate.',
      'In M/s: 6.00 × 10⁻⁵ M/min ÷ 60 s/min = 1.00 × 10⁻⁶ M/s. || A second is 1/60 of a minute, so 60 times less {NH3} is used per second.',
      'The intercept gives [A]₀ = 4.00 × 10⁻³ M. t½ = [A]₀ ÷ 2k = 4.00 × 10⁻³ ÷ (2 × 6.00 × 10⁻⁵) = 33.3 min. || Put [A] = ½[A]₀ into the zero-order law: ½[A]₀ = [A]₀ − kt½. Because the rate is constant, a zero-order half-life is proportional to [A]₀, and the remaining half is used up in the next 33.3 min.'] },
  { slot: 10, pts: 8,
    prompt: 'Nitrosyl chloride forms from nitric oxide and chlorine:<div class="eq">2NO(g) + {Cl2(g)} → 2NOCl(g)</div>Initial rates were measured at 25 °C:<div class="table-wrap"><table class="datatable"><thead><tr><th>Run</th><th>[NO], M</th><th>[{Cl2}], M</th><th>Initial rate, M/s</th></tr></thead><tbody><tr><td>1</td><td class="mono">0.0125</td><td class="mono">0.0255</td><td class="mono">2.27 × 10⁻⁵</td></tr><tr><td>2</td><td class="mono">0.0125</td><td class="mono">0.0510</td><td class="mono">4.54 × 10⁻⁵</td></tr><tr><td>3</td><td class="mono">0.0250</td><td class="mono">0.0255</td><td class="mono">9.08 × 10⁻⁵</td></tr></tbody></table></div>Write the rate law, find k and its units, and find the factor by which the rate changes if [NO] is tripled and [{Cl2}] is halved.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[NO]', '[Cl2]'], answer: [2, 1] },
      num(5.70, { label: 'Rate constant k', sf: 3, show: '5.70', traps: [
        { v: 0.0712, msg: 'That uses rate = k[NO][{Cl2}]. Doubling [NO] (run 1 to run 3) quadruples the rate, so NO is second order: divide by [NO]².' }] }),
      ch('Units of k', ['s⁻¹', 'M⁻¹·s⁻¹', 'M⁻²·s⁻¹', 'M·s⁻¹'], 2, { inline: true }),
      num(4.5, { label: 'Rate changes by a factor of', tol: 0.01, show: '4.5', traps: [
        { v: 1.5, msg: 'NO is second order, so tripling it gives 3² = 9, not 3. Factor = 9 × ½ = 4.5.' },
        { v: 18, msg: 'Halving [{Cl2}] multiplies the rate by ½, not 2. Factor = 9 × ½ = 4.5.' }] })],
    steps: [
      'Initial-rates method: compare two runs where only one concentration changes. || At the very start almost nothing has reacted, so the concentrations are the ones put in, and the temperature, and so k, is the same in every run.',
      'Runs 1 and 2: [NO] is fixed and [{Cl2}] doubles. The rate doubles: 4.54 ÷ 2.27 = 2. 2 = 2ⁿ, so n = 1. || A rate that changes by the same factor as the concentration means first order.',
      'Runs 1 and 3: [{Cl2}] is fixed and [NO] doubles. The rate quadruples: 9.08 ÷ 2.27 = 4. 4 = 2ᵐ, so m = 2. || The rate changes by the square of the concentration change, so the reaction is second order in NO. Here the order happens to equal the coefficient, but only the data can show that.',
      'Rate = k[NO]²[{Cl2}]. k = 2.27 × 10⁻⁵ ÷ (0.0125² × 0.0255) = 2.27 × 10⁻⁵ ÷ 3.984 × 10⁻⁶ = 5.70. || Any run gives the same k, because k depends only on temperature.',
      'Units: M/s = k × M² × M, so k is in M⁻²·s⁻¹. || The overall order is 3, so k must cancel M³ and leave M/s.',
      'Factor = 3² × (½)¹ = 9 × 0.5 = 4.5. || Each change is raised to its own order, and the factors are multiplied because the concentrations are multiplied in the rate law.'] },
  { slot: 11, pts: 10,
    prompt: 'Ethylene oxide decomposes in a first-order reaction:<div class="eq">{C2H4O(g)} → {CH4(g)} + CO(g)</div>The rate constant is 2.05 × 10⁻⁵ s⁻¹ at 380. °C and 2.57 × 10⁻⁴ s⁻¹ at 420. °C.<p class="data">R = 8.314 J/(mol·K)</p>a) Find Ea, in kJ/mol.<br>b) Find the half-life at 420. °C, in minutes.<br>c) A sample is held at 420. °C for 1.00 h. What percent of the ethylene oxide is left?',
    parts: [num(238, { label: 'a) Activation energy Ea', unit: 'kJ/mol', sf: 3, show: '238 kJ/mol', traps: [
      { v: 83.9, msg: 'You used °C. The Arrhenius equation needs kelvin: 380. + 273.15 = 653.15 K and 420. + 273.15 = 693.15 K.' },
      { v: 103, msg: 'You used log instead of ln. The Arrhenius equation uses the natural log.' },
      { v: 2.35, msg: 'You used R = 0.08206 L·atm/(mol·K). Ea is an energy, so use R = 8.314 J/(mol·K).' }] }),
      num(45.0, { label: 'b) Half-life at 420. °C', unit: 'min', sf: 3, show: '45.0 min', traps: [
        { v: 2697, msg: 'That is the half-life in seconds. k is in s⁻¹, so 0.693 ÷ k gives seconds. Divide by 60 for minutes.' },
        { v: 64.9, msg: 'That is 1 ÷ k. For first order, t½ = ln 2 ÷ k = 0.693 ÷ k.' },
        { v: 564, msg: 'You used k at 380. °C. The sample is at 420. °C, so use k = 2.57 × 10⁻⁴ s⁻¹.' }] }),
      num(39.6, { label: 'c) Percent left after 1.00 h', unit: '%', sf: 3, show: '39.6 %', traps: [
        { v: 60.4, msg: 'That is the percent that has reacted. The question asks for the percent left: 100 − 60.4 = 39.6 %.' },
        { v: 98.5, msg: 'You used t = 60 s. 1.00 h = 3600 s, to match k in s⁻¹.' },
        { v: 92.9, msg: 'You used k at 380. °C. The sample is at 420. °C.' }] })],
    steps: [
      'a) T₁ = 380. + 273.15 = 653.15 K, T₂ = 420. + 273.15 = 693.15 K. ln(k₂ ÷ k₁) = ln(2.57 × 10⁻⁴ ÷ 2.05 × 10⁻⁵) = ln(12.54) = 2.529. || The Arrhenius equation is built on absolute temperature. Only the ratio of the k values appears, so their units cancel.',
      'Ea = R·ln(k₂ ÷ k₁) ÷ (1/T₁ − 1/T₂) = 8.314 × 2.529 ÷ (1/653.15 − 1/693.15) = 21.02 ÷ 8.835 × 10⁻⁵ = 2.38 × 10⁵ J/mol = 238 kJ/mol. || A 40 °C rise makes the reaction 12.5 times faster. Opening the strained three-membered ring takes a lot of energy, and a large Ea makes k very sensitive to temperature.',
      'b) t½ = 0.693 ÷ k = 0.693 ÷ 2.57 × 10⁻⁴ s⁻¹ = 2697 s ÷ 60 = 45.0 min. || A first-order half-life depends only on k, not on how much is present, so it is set by the temperature.',
      'c) 1.00 h = 3600 s. ln([A] ÷ [A]₀) = −kt = −(2.57 × 10⁻⁴ s⁻¹)(3600 s) = −0.9252, so [A] ÷ [A]₀ = e^(−0.9252) = 0.396 = 39.6 %. || The time must be in the same unit as k. As a check, 60 min is 1.33 half-lives, so a bit less than half should be left.'] },
  energyQ({ R: 70, TS1: 160, I: 40, TS2: 120, P: 90 }, { therm: 1, small: 1, large: 3, ts: 0, steps: [
    '{2D} sits above {2A} + B, so the overall reaction is endothermic. || The overall ΔH depends only on the first and last levels, not on the hills or the valley between them.',
    'Barriers in diagram units: k₁ = 160 − 70 = 90, k₋₁ = 160 − 40 = 120, k₂ = 120 − 40 = 80, k₋₂ = 120 − 90 = 30. || Each barrier is an activation energy Ea: the energy the molecules need to reach the transition state. A forward step climbs from the valley on the left of its peak, and a reverse step climbs from the valley on the right.',
    'Biggest barrier → smallest k: k₋₁. Smallest barrier → largest k: k₋₂. || This follows from the Arrhenius equation, k = A·e^(−Ea/RT): the higher the barrier, the smaller the fraction of collisions with enough energy to cross it. All steps have the same A, so the barriers alone decide the order of the k values.',
    'The intermediate B + C sits below the reactants, so molecules collect there before the second climb. From that valley the climb to TS₂ is 120 − 40 = 80. || A deep valley can make the next step the slow one, so it has to be checked.',
    'The climb from {2A} + B to TS₁ is 160 − 70 = 90, larger than 80, so TS₁ controls the rate. || What counts is the biggest climb from the lowest point reached so far. Here the first climb is still the biggest, even after the drop into the valley.'] })
] },
/* ================= EXAM 3I (hardest) ================= */
{ id: 'I', code: '3I', title: 'Practice exam', note: 'Hardest: multi-step problems that combine ideas', questions: [
  { slot: 1, pts: 8,
    prompt: 'Write the balanced formation reaction for potassium alum, {KAl(SO4)2·12H2O(s)}, a hydrate with 12 water molecules per formula unit. Show the state of every chemical. The standard state of sulfur is {S8(s)}.',
    parts: [{ type: 'formation', product: '{KAl(SO4)2·12H2O(s)}', rows: [
      { el: 'K', options: ['K(s)', 'K(g)', '{K^+(aq)}'], answer: 0, coef: 1 },
      { el: 'Al', options: ['Al(s)', 'Al(g)', '{Al^3+(aq)}'], answer: 0, coef: 1 },
      { el: 'S', options: S_OPTS, answer: 0, coef: 1 / 4 },
      { el: 'O', options: O_OPTS, answer: 0, coef: 10 },
      { el: 'H', options: H_OPTS, answer: 0, coef: 12 }] }],
    steps: [
      'A formation reaction makes exactly 1 mol of one compound from its elements, each in its standard state: the most stable form at 25 °C and 1 atm. || Starting every compound from the same point is what lets ΔH°f values be compared and combined.',
      'Count atoms in {KAl(SO4)2·12H2O}: K = 1, Al = 1, S = 2, O = 2 × 4 + 12 × 1 = 20, H = 12 × 2 = 24. || The water of hydration is part of the formula, so its O and H atoms count. The 2 after the parentheses multiplies the S and O inside them, and the 12 multiplies every atom in {H2O}.',
      'Standard states: K(s), Al(s), {S8(s)}, {O2(g)}, {H2(g)}. || The water in the crystal is not a reactant: a formation reaction starts only from elements, so its H and O come from {H2} and {O2}. Metals are solids of single atoms, sulfur is {S8} rings, and hydrogen and oxygen are two-atom gases. Ions like {K^+(aq)} are never used.',
      'Coefficients: K = 1, Al = 1, {S8} = 2 ÷ 8 = ¼, {O2} = 20 ÷ 2 = 10, {H2} = 24 ÷ 2 = 12. || Exactly 1 mol of the hydrate forms, so the elements take whatever numbers balance it. ¼ mol of {S8} rings holds 2 mol of S atoms.',
      'Answer: K(s) + Al(s) + ¼ {S8(s)} + {10O2(g)} + {12H2(g)} → {KAl(SO4)2·12H2O(s)}. || Check it: the atoms on the left add up to the formula, water included, every element is in its standard state, and exactly 1 mol of product forms.'] },
  { slot: 2, pts: 8,
    prompt: 'Hydrazine and hydrogen peroxide react as a rocket propellant:<div class="eq">{N2H4(l)} + {2H2O2(l)} → {N2(g)} + {4H2O(g)}    ΔH°rxn = −642.2 kJ</div><p class="data">Molar masses: {N2H4} = 32.05, {H2O2} = 34.01 g/mol</p>a) 40.0 g of {N2H4} is mixed with 75.0 g of {H2O2}. Find the enthalpy change, in kJ, when the reaction runs until one reactant is used up.<br>b) With {H2O2} in excess, what mass of {N2H4}, in grams, must react to release 5.00 × 10³ kJ of heat?',
    parts: [num(-708.1, { label: 'a) Enthalpy change', signed: true, unit: 'kJ', tol: 0.01, sf: 4, show: '−708.1 kJ', traps: [
      { v: -801.5, msg: '{N2H4} is not the limiting reactant. 1.248 mol of {N2H4} needs 2.496 mol of {H2O2}, but only 2.205 mol is there, so {H2O2} runs out first.' },
      { v: -1416.2, msg: 'The −642.2 kJ is for 2 mol {H2O2}. Divide the moles of {H2O2} by 2 before multiplying.' }] }),
      num(249.5, { label: 'b) Mass of {N2H4}', unit: 'g', tol: 0.01, sf: [3, 4], show: '249.5 g', traps: [
        { v: 499.1, msg: 'You used the coefficient of {H2O2}. The amount asked for is {N2H4}, and 1 mol of it goes with 642.2 kJ.' },
        { v: 264.8, msg: 'You used the molar mass of {H2O2}. Convert moles of {N2H4} with 32.05 g/mol.' }] })],
    steps: [
      'ΔH°rxn belongs to the equation as written: 1 mol {N2H4} reacts with 2 mol {H2O2} and releases 642.2 kJ. || The heat depends on how much actually reacts, and a reaction stops when the first reactant runs out.',
      'a) Moles: {N2H4} = 40.0 ÷ 32.05 = 1.248 mol, {H2O2} = 75.0 ÷ 34.01 = 2.205 mol. || Compare reactants in moles, because the equation counts particles, not grams.',
      'All of the {N2H4} would need 2 × 1.248 = 2.496 mol of {H2O2}, but only 2.205 mol is there, so {H2O2} is the limiting reactant. || The reactant with less mass is not always the limiting one, and neither is the one with fewer moles: the 1 : 2 ratio in the equation decides.',
      'Runs of the equation = 2.205 mol {H2O2} ÷ 2 = 1.103. ΔH = 1.103 × (−642.2 kJ) = −708.1 kJ. || Only the reactant that is used up sets the heat. The leftover 0.145 mol of {N2H4} does not react, so it releases nothing.',
      'b) Moles of {N2H4} = 5.00 × 10³ kJ ÷ 642.2 kJ/mol = 7.786 mol. Mass = 7.786 × 32.05 = 249.5 g. || 642.2 kJ is released per mole of {N2H4} because its coefficient is 1. The sign cancels: released heat divided by released heat per mole gives a positive number of moles.'] },
  { slot: 3, pts: 8,
    prompt: 'Burning liquid benzene, {C6H6(l)}, in excess oxygen at constant pressure releases 41.83 kJ of heat per gram of benzene.<div class="eq">{2C6H6(l)} + {15O2(g)} → {12CO2(g)} + {6H2O(l)}</div><p class="data">Molar masses: C = 12.011, H = 1.008 g/mol</p>Use this and the data table to find ΔH°f of {C6H6(l)}, in kJ/mol.',
    data: [['{CO2(g)}', '−393.5'], ['{H2O(l)}', '−285.8'], ['{H2O(g)}', '−241.8'], ['{O2(g)}', '0']],
    parts: [num(49.1, { label: 'ΔH°f of {C6H6(l)}', signed: true, unit: 'kJ/mol', tol: 0.01, dp: 1, show: '+49.1 kJ/mol', traps: [
      { v: 181.1, msg: 'You used ΔH°f of {H2O(g)}. The water in this equation is a liquid, so use −285.8 kJ/mol.' },
      { v: -1584.7, msg: 'The equation burns 2 mol of benzene. Multiply the heat per mole, −3267.5 kJ/mol, by 2 to get ΔH°rxn for the equation as written.' },
      { v: 98.2, msg: 'That is the value for 2 mol {C6H6}. ΔH°f is per mole, so divide by 2.' },
      { v: -3176.6, msg: '41.83 kJ is the heat per gram. Turn it into heat per mole first: 41.83 kJ/g × 78.11 g/mol.' }] })],
    steps: [
      'Turn the heat per gram into heat per mole. Molar mass of {C6H6} = 6(12.011) + 6(1.008) = 78.11 g/mol. Heat = 41.83 kJ/g × 78.11 g/mol = 3267.5 kJ released per mol. || At constant pressure the heat equals ΔH. Released heat means ΔH is negative: −3267.5 kJ/mol.',
      'The equation burns 2 mol, so ΔH°rxn = 2 × (−3267.5 kJ) = −6535.0 kJ. || ΔH°rxn belongs to the equation as written, so it is scaled to its coefficients.',
      'ΔH°rxn = Σ n·ΔH°f(products) − Σ n·ΔH°f(reactants), with ΔH°rxn known and ΔH°f of benzene the unknown x. || It works in either direction because enthalpy is a state function (Hess\'s law).',
      'Products: 12(−393.5) + 6(−285.8) = −4722.0 − 1714.8 = −6436.8 kJ. Reactants: 2x + 15(0) = 2x. || Use {H2O(l)}, the state in the equation; the {H2O(g)} value is a distractor. {O2(g)} is an element in its standard state, so its ΔH°f is 0.',
      'Solve: −6535.0 = −6436.8 − 2x, so 2x = 98.2 kJ and x = +49.1 kJ/mol. || Divide by 2 because ΔH°f is defined for 1 mol. The positive value means benzene is higher in enthalpy than the graphite and {H2} it is made from.'] },
  { slot: 4, pts: 10,
    prompt: 'a) A bomb calorimeter is calibrated by burning 1.2040 g of benzoic acid, which releases 26.38 kJ per gram. The temperature rises by 3.145 °C. Find the heat capacity of the calorimeter, in kJ/°C.<br>b) In the same calorimeter, 0.6120 g of camphor, {C10H16O(s)}, is burned in excess {O2}. The temperature rises from 23.105 °C to 25.453 °C. Find ΔE of combustion per mole of camphor, in kJ/mol.<p class="data">Molar mass: {C10H16O} = 152.24 g/mol</p>c) Use Hess\'s law and the three equations to find ΔH, in kJ, for<div class="eq">{CS2(l)} + {2H2O(g)} → {CO2(g)} + {2H2S(g)}</div><div class="eq">(1)  {CS2(l)} + {3O2(g)} → {CO2(g)} + {2SO2(g)}    ΔH = −1076.1 kJ<br>(2)  {2H2S(g)} + {3O2(g)} → {2SO2(g)} + {2H2O(l)}    ΔH = −1124.0 kJ<br>(3)  {H2O(g)} → {H2O(l)}    ΔH = −44.0 kJ</div>',
    parts: [num(10.10, { label: 'a) Heat capacity of the calorimeter', unit: 'kJ/°C', tol: 0.01, sf: [3, 4], show: '10.10 kJ/°C', traps: [
      { v: 0.0990, msg: 'You divided the wrong way. C = q ÷ ΔT: the heat released, 1.2040 g × 26.38 kJ/g = 31.76 kJ, goes on top.' },
      { v: 8.39, msg: '26.38 kJ is the heat for 1 g. The sample is 1.2040 g, so q = 1.2040 × 26.38 = 31.76 kJ.' }] }),
      num(-5899, { label: 'b) ΔE per mole of camphor', signed: true, unit: 'kJ/mol', sf: 3, show: '−5.90 × 10³ kJ/mol', traps: [
        { v: -38.7, msg: 'That is the heat per gram. Divide by the moles of camphor (0.004020 mol), not by its mass.' },
        { v: -23.7, msg: 'That is the heat for 0.6120 g, not for 1 mol. Divide by the moles of camphor.' },
        { v: -63942, msg: 'You used the final temperature, 25.453 °C, as ΔT. The calorimeter warms by 25.453 − 23.105 = 2.348 °C.' }] }),
      num(-40.1, { label: 'c) ΔH for {CS2(l)} + {2H2O(g)} → {CO2(g)} + {2H2S(g)}', signed: true, unit: 'kJ', tol: 0.01, dp: 1, show: '−40.1 kJ', traps: [
        { v: 47.9, msg: 'The target starts from water vapor, but equation 2 reversed uses liquid water. Add 2 × equation 3 to turn 2 {H2O(g)} into 2 {H2O(l)}.' },
        { v: 135.9, msg: 'Equation 3 goes in as written: it turns {H2O(g)}, a reactant in the target, into {H2O(l)}. Add 2(−44.0) kJ, do not subtract it.' },
        { v: -2288.1, msg: '{H2S} is a product in the target, so equation 2 must be reversed, which flips its ΔH to +1124.0 kJ.' },
        { v: 3.9, msg: 'The target has 2 mol of {H2O(g)}, so equation 3 is needed twice: 2(−44.0) = −88.0 kJ.' }] })],
    steps: [
      'a) Heat from the standard: q = 1.2040 g × 26.38 kJ/g = 31.76 kJ. || Calibration burns a substance whose heat of combustion is known exactly, so the only unknown is how much the calorimeter warms per kJ.',
      'C = q ÷ ΔT = 31.76 kJ ÷ 3.145 °C = 10.10 kJ/°C. || The heat capacity of the whole calorimeter (steel bomb, water and thermometer) is the heat it takes to warm by 1 °C. Once known, it turns any temperature rise into kJ.',
      'b) ΔT = 25.453 − 23.105 = 2.348 °C. q(cal) = 10.10 kJ/°C × 2.348 °C = +23.71 kJ, so q(rxn) = −23.71 kJ. || Energy is conserved: all the heat the burning camphor releases is taken up by the calorimeter.',
      'Moles of camphor = 0.6120 g ÷ 152.24 g/mol = 4.020 × 10⁻³ mol. ΔE = −23.71 kJ ÷ 4.020 × 10⁻³ mol = −5.90 × 10³ kJ/mol. || A bomb is sealed and rigid, so ΔV = 0 and no PV work is done (w = 0). The heat measured is therefore ΔE = q + w = q, not ΔH.',
      'c) Keep equation 1: {CS2(l)} + {3O2(g)} → {CO2(g)} + {2SO2(g)}, ΔH = −1076.1 kJ. || {CS2} is a reactant and {CO2} a product in the target, each with a coefficient of 1.',
      'Reverse equation 2: {2SO2(g)} + {2H2O(l)} → {2H2S(g)} + {3O2(g)}, ΔH = +1124.0 kJ. || {H2S} must be a product. Running a reaction backwards takes back the heat it released, so the sign flips. This also cancels the {2SO2} and {3O2} from equation 1.',
      'Equation 3 × 2: {2H2O(g)} → {2H2O(l)}, ΔH = 2(−44.0) = −88.0 kJ. || After the first two steps the water on the left is liquid, but the target starts from vapor. Condensing the vapor supplies that liquid.',
      'Add: {3O2}, {2SO2} and {2H2O(l)} cancel, leaving {CS2(l)} + {2H2O(g)} → {CO2(g)} + {2H2S(g)}. ΔH = −1076.1 + 1124.0 − 88.0 = −40.1 kJ. || Enthalpy is a state function, so this path gives the same ΔH as the direct reaction.'] },
  { slot: 5, pts: 8,
    prompt: 'A 1.50 L flask holds {N2(g)} at 745 mmHg. It is joined by a closed valve to a 500. mL flask that holds {CO2(g)} at 1.85 atm. Both flasks are at 25.0 °C. The valve is opened, and the gases mix through both flasks at the same temperature.<p class="data">Molar masses: {N2} = 28.01, {CO2} = 44.01 g/mol. 1 atm = 760 mmHg. R = 0.082057 L·atm/(mol·K)</p>a) Find the partial pressure of {N2} after mixing, in mmHg.<br>b) Find the total pressure after mixing, in atm.<br>c) Find the mass of the gas mixture, in grams.',
    parts: [num(559, { label: 'a) P({N2}) after mixing', unit: 'mmHg', sf: 3, show: '559 mmHg', traps: [
      { v: 993, msg: 'The volume ratio is upside down. {N2} spreads into a larger volume, so its pressure must drop: P₂ = 745 × (1.50 ÷ 2.00).' },
      { v: 745, msg: 'Opening the valve gives the {N2} more room: 1.50 L + 0.500 L = 2.00 L. By Boyle\'s law its pressure falls.' }] }),
      num(1.20, { label: 'b) Total pressure', unit: 'atm', sf: 3, show: '1.20 atm', traps: [
        { v: 2.83, msg: 'You added the starting pressures. Each gas first expands into the whole 2.00 L, which lowers its pressure. Then add the new partial pressures.' },
        { v: 1.85, msg: 'Each gas expands into the whole 2.00 L. Find both new partial pressures with Boyle\'s law, then add them.' }] }),
      num(3.35, { label: 'c) Mass of the mixture', unit: 'g', tol: 0.015, sf: 3, show: '3.35 g', traps: [
        { v: 39.9, msg: 'You used 25.0 for T. The ideal gas law needs kelvin: 25.0 + 273.15 = 298.15 K.' },
        { v: 1281, msg: 'You used the {N2} pressure in mmHg. With R = 0.082057 it must be in atm: 745 ÷ 760 = 0.9803 atm.' },
        { v: 3.70, msg: 'You swapped the molar masses. {N2} is 28.01 g/mol and {CO2} is 44.01 g/mol.' }] })],
    steps: [
      'After the valve opens, each gas fills the whole 2.00 L (1.50 L + 0.500 L) as if the other were not there. || Ideal gas particles do not interact, so each gas follows its own gas law, and by Dalton\'s law the total pressure is the sum of the partial pressures.',
      'a) Boyle\'s law for {N2} (n and T fixed): P₂ = P₁ × (V₁ ÷ V₂) = 745 mmHg × (1.50 ÷ 2.00) = 559 mmHg. || The same number of molecules in a larger volume hit each part of the wall less often, so the pressure drops in proportion.',
      'For {CO2}: 1.85 atm × 760 = 1406 mmHg, and P₂ = 1406 × (0.500 ÷ 2.00) = 351.5 mmHg. || {CO2} spreads into four times its volume, so its pressure falls to a quarter.',
      'b) P(total) = 558.8 + 351.5 = 910.3 mmHg ÷ 760 = 1.20 atm. || Dalton\'s law: every mole of gas adds the same pressure, whatever the gas.',
      'c) Mixing changes no amounts, so find the moles in each flask before mixing: n({N2}) = (0.9803 atm)(1.50 L) ÷ (0.082057 × 298.15 K) = 0.06010 mol and n({CO2}) = (1.85 atm)(0.500 L) ÷ (0.082057 × 298.15 K) = 0.03781 mol. || Kelvin, atm and L match the units of R.',
      'Mass = 0.06010 × 28.01 + 0.03781 × 44.01 = 1.683 + 1.664 = 3.35 g. || Each gas is multiplied by its own molar mass. As a check, χ({CO2}) = 351.5 ÷ 910.3 = 0.386, and 0.03781 ÷ 0.09791 = 0.386: the share of the moles equals the share of the pressure.'] },
  { slot: 6, pts: 8,
    prompt: 'A 0.5747 g sample of an unknown metal M reacts completely with excess hydrochloric acid:<div class="eq">M(s) + 2HCl(aq) → {MCl2(aq)} + {H2(g)}</div>The {H2} is collected over water. The wet gas fills 223.5 mL at 24.0 °C, and the barometer reads 751.2 torr.<p class="data">P(H2O) at 24.0 °C = 22.4 torr. 1 atm = 760 torr. R = 0.082057 L·atm/(mol·K)</p>a) Find the moles of {H2} collected.<br>b) Find the molar mass of M.<br>c) Identify the metal.',
    parts: [num(8.79e-3, { label: 'a) Moles of {H2}', unit: 'mol', tol: 0.015, sf: 3, show: '8.79 × 10⁻³ mol', traps: [
      { v: 9.06e-3, msg: 'You used the barometer reading, 751.2 torr. Part of it comes from water vapor, so use the dry-gas pressure: 751.2 − 22.4 = 728.8 torr.' },
      { v: 0.109, msg: 'You used 24.0 for T. The gas law needs kelvin: 24.0 + 273.15 = 297.15 K.' },
      { v: 6.68, msg: 'You used the pressure in torr. With R = 0.082057 it must be in atm: 728.8 ÷ 760 = 0.9589 atm.' }] }),
      num(65.4, { label: 'b) Molar mass of M', unit: 'g/mol', tol: 0.015, sf: 3, show: '65.4 g/mol', traps: [
        { v: 63.4, msg: 'You used the barometer reading. Subtract the water vapor pressure first: that leaves fewer moles of {H2} and a larger molar mass.' },
        { v: 32.7, msg: 'Check the mole ratio. 1 mol of M gives 1 mol of {H2}, so moles of M = moles of {H2}. The 2 belongs to HCl.' }] }),
      ch('c) The metal is', ['Mg (24.31 g/mol)', 'Fe (55.85 g/mol)', 'Ni (58.69 g/mol)', 'Zn (65.38 g/mol)'], 3, { inline: true })],
    steps: [
      'The gas is wet: P({H2}) = 751.2 − 22.4 = 728.8 torr = 0.9589 atm. || The {H2} bubbles up through water, so the collected gas also holds water vapor at its vapor pressure. The barometer reading is the total, and by Dalton\'s law only the {H2} part counts.',
      'a) n = PV ÷ RT = (0.9589 atm)(0.2235 L) ÷ (0.082057 × 297.15 K) = 8.79 × 10⁻³ mol. || mL to L and °C to K to match the units of R.',
      'b) From the equation, 1 mol of M gives 1 mol of {H2}, so n(M) = 8.79 × 10⁻³ mol. M = 0.5747 g ÷ 8.790 × 10⁻³ mol = 65.4 g/mol. || The coefficients link the gas you can measure to the metal you cannot. A metal that forms {M^2+} gives up 2 electrons, which turn 2 {H^+} into one {H2}.',
      'c) 65.4 g/mol matches zinc, Zn (65.38 g/mol). || Forgetting the water vapor gives 63.4 g/mol, which would point toward copper (63.55 g/mol), a metal that does not even react with HCl.'] },
  { slot: 7, pts: 8,
    prompt: 'Carbon tetrachloride, {CCl4}, has a vapor pressure of 12.13 kPa at 20.0 °C and 317 torr at 50.0 °C.<p class="data">1 atm = 760 torr = 101.325 kPa. R = 8.314 J/(mol·K)</p>a) Which forces act between {CCl4} molecules in the liquid?<br>b) Find ΔHvap of {CCl4}, in kJ/mol.<br>c) Find its normal boiling point, in °C.',
    parts: [ch('a) Forces between {CCl4} molecules', ['Dispersion only', 'Dispersion and dipole–dipole', 'Dispersion, dipole–dipole and hydrogen bonding', 'Ion–dipole'], 0),
      num(32.8, { label: 'b) ΔHvap', unit: 'kJ/mol', sf: 3, show: '32.8 kJ/mol', traps: [
        { v: 85.7, msg: 'You mixed pressure units: 317 torr against 12.13 kPa. Convert first: 12.13 kPa × 760 ÷ 101.325 = 90.98 torr.' },
        { v: 14.2, msg: 'You used log instead of ln. The Clausius–Clapeyron equation uses the natural log.' },
        { v: 0.346, msg: 'You used °C. The equation needs kelvin: 293.15 K and 323.15 K.' }] }),
      num(75.0, { label: 'c) Normal boiling point', unit: '°C', sf: 3, show: '75.0 °C', traps: [
        { v: 348.1, msg: 'That is the boiling point in kelvin. The question asks for °C: 348.1 − 273.15 = 75.0 °C.' },
        { v: 28.4, msg: 'Check the sign. 760 torr is above 317 torr, so the boiling point must be above 50.0 °C.' },
        { v: 60.4, msg: 'You used log instead of ln. The Clausius–Clapeyron equation uses the natural log.' },
        { v: 22.4, msg: 'You mixed units: 101.325 is 1 atm in kPa, but the other pressure is in torr. Use 760 torr.' }] })],
    steps: [
      'a) {CCl4} is tetrahedral with four identical C–Cl bonds. Each bond is polar, but the four dipoles point to the corners of a tetrahedron and cancel, so the molecule is nonpolar. || With no net dipole and no H atoms, only dispersion forces act. They are fairly strong because the four Cl atoms carry many electrons.',
      'b) Put both pressures in the same unit: P₁ = 12.13 kPa × (760 torr ÷ 101.325 kPa) = 90.98 torr at T₁ = 293.15 K, and P₂ = 317 torr at T₂ = 323.15 K. || Only the ratio P₂ ÷ P₁ enters the equation, so any unit works as long as both match.',
      'ln(317 ÷ 90.98) = 1.2483. 1/T₂ − 1/T₁ = 1/323.15 − 1/293.15 = −3.167 × 10⁻⁴ K⁻¹. || T₂ is higher, so 1/T₂ is smaller and the difference is negative.',
      'ΔHvap = −R·ln(P₂ ÷ P₁) ÷ (1/T₂ − 1/T₁) = −8.314 × 1.2483 ÷ (−3.167 × 10⁻⁴) = 3.28 × 10⁴ J/mol = 32.8 kJ/mol. || Two measured points fix the slope of ln P against 1/T, and that slope is −ΔHvap ÷ R.',
      'c) At the normal boiling point P = 760 torr. 1/T = 1/323.15 − 8.314 × ln(760 ÷ 317) ÷ 32,770 = 3.0946 × 10⁻³ − 2.218 × 10⁻⁴ = 2.8727 × 10⁻³ K⁻¹. || A liquid boils when its vapor pressure equals the outside pressure, and normal means 1 atm. Keep the unrounded ΔHvap.',
      'T = 348.1 K = 75.0 °C. || It is above 50.0 °C, as it must be, since the vapor pressure has to rise from 317 to 760 torr.'] },
  { slot: 8, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing boiling point', ['{CH3CH2CH2CH2OH(l)}', '{CH3CH2CH2CHO(l)}', '{C8H18(l)}'], [1, 0, 2]),
      ord('b) Increasing enthalpy of vaporization', ['{CH3CH2CH2CH2OH(l)}', '{(CH3)3COH(l)}', '{CH3CH2OCH2CH3(l)}'], [2, 1, 0]),
      ord('c) Increasing vapor pressure at 25 °C', ['{CH3CH2OH(l)}', '{C5H12(l)}', '{C8H18(l)}'], [2, 0, 1])],
    steps: [
      'a) {CH3CH2CH2CHO} < {CH3CH2CH2CH2OH} < {C8H18}. || Butanal (72 g/mol) is polar from its C=O but cannot hydrogen-bond with itself (bp 75 °C). 1-Butanol (74 g/mol) is the same size but has an O–H, so it hydrogen-bonds (bp 118 °C). Octane (114 g/mol) has dispersion only, but it is a long chain with many electrons and a large contact area, so its dispersion forces add up to more than butanol\'s hydrogen bonds plus dispersion (bp 126 °C). Compare sizes before assuming hydrogen bonding wins.',
      'b) {CH3CH2OCH2CH3} < {(CH3)3COH} < {CH3CH2CH2CH2OH}. || All three are {C4H10O} (74 g/mol). Diethyl ether has no O–H, so it has only dipole–dipole and dispersion forces. Both alcohols hydrogen-bond, so they need more energy to vaporize. tert-Butanol is a compact, branched ball: its O–H is crowded by the methyl groups and its molecules touch less, so both its hydrogen bonds and its dispersion are weaker than in straight-chain 1-butanol.',
      'c) {C8H18} < {CH3CH2OH} < {C5H12}. || Vapor pressure runs opposite to the strength of the attractions. Pentane (72 g/mol, dispersion only) escapes most easily. Ethanol hydrogen-bonds and is held more tightly. Octane also has dispersion only, but it is so large that its attractions are stronger than ethanol\'s, so it has the lowest vapor pressure of the three: about 14 torr against 59 torr for ethanol at 25 °C.'] },
  { slot: 9, pts: 8,
    prompt: 'Hydrogen peroxide decomposes on a catalyst:<div class="eq">{2H2O2(aq)} → {2H2O(l)} + {O2(g)}</div>The plot shows ln[{H2O2}] against time.<br>a) Find the reaction order and the rate constant, in s⁻¹.<br>b) How long, in minutes, does it take for 85.0 % of the {H2O2} to decompose?<br>c) Find [{H2O2}] after 45.0 min, in M.',
    figure: { kind: 'plot', x: { label: 'Time, min', min: 0, max: 100, ticks: [0, 20, 40, 60, 80, 100] },
      y: { label: 'ln[H2O2]', min: -2.4, max: 0, ticks: [-2.4, -2.0, -1.6, -1.2, -0.8, -0.4, 0], fmt: 'f1' },
      xs: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100], m: -0.0215, b: -0.163, eq: 'y = −0.0215x − 0.163' },
    parts: [ch('a) Reaction order', ORDERS, 1, { inline: true }),
      num(3.58e-4, { label: 'Rate constant k', unit: 's⁻¹', sf: 3, show: '3.58 × 10⁻⁴ s⁻¹', traps: [
        { v: 0.0215, msg: 'That is k in min⁻¹, because the time axis is in minutes. Divide by 60 to get s⁻¹.' },
        { v: 1.29, msg: 'You multiplied by 60. A fraction per second is smaller than a fraction per minute: divide by 60.' }] }),
      num(88.2, { label: 'b) Time for 85.0 % to decompose', unit: 'min', sf: 3, show: '88.2 min', traps: [
        { v: 7.56, msg: 'That is the time for 15.0 % to decompose. If 85.0 % has reacted, 15.0 % is left: [A] ÷ [A]₀ = 0.150.' },
        { v: 38.3, msg: 'You used log instead of ln. The integrated rate law uses the natural log.' },
        { v: 5294, msg: 'That is the time in seconds. Divide by 60 for minutes.' }] }),
      num(0.323, { label: 'c) [{H2O2}] after 45.0 min', unit: 'M', sf: 3, show: '0.323 M', traps: [
        { v: 1.13, msg: 'That is ln[{H2O2}], and it is negative. Undo the log: [{H2O2}] = e^(−1.131).' },
        { v: 0.380, msg: 'That is the fraction left, e^(−kt). Multiply by [{H2O2}]₀ = e^(−0.163) = 0.850 M.' },
        { v: 0.0740, msg: 'You used 10^x instead of eˣ to undo the natural log.' }] })],
    steps: [
      'The straight line is ln[A] against t, so the reaction is first order: ln[A] = −kt + ln[A]₀. || The rate is proportional to [{H2O2}], so the same fraction decomposes in every equal time interval. Only one of the three plots is straight for a given reaction, so the straight one identifies the order.',
      'a) Slope = −k, so k = 0.0215 min⁻¹. In s⁻¹: 0.0215 ÷ 60 = 3.58 × 10⁻⁴ s⁻¹. || The x-axis is in minutes, so the slope gives k per minute. A fraction per minute is 60 times a fraction per second.',
      'b) If 85.0 % decomposes, 15.0 % is left: ln(0.150) = −kt, so t = ln(1 ÷ 0.150) ÷ k = 1.897 ÷ 0.0215 min⁻¹ = 88.2 min. || Using k in min⁻¹ gives the time in minutes directly. Only the fraction left matters, not [A]₀, because first-order decay depends only on ratios.',
      'c) ln[A] = −0.163 − (0.0215)(45.0) = −0.163 − 0.968 = −1.131. || The intercept is ln[A]₀ = −0.163, so [A]₀ = e^(−0.163) = 0.850 M.',
      '[A] = e^(−1.131) = 0.323 M. || About 38 % of the peroxide is left, which fits: 45.0 min is about 1.4 half-lives (t½ = 0.693 ÷ 0.0215 = 32.2 min), and (½)^(1.4) = 0.38.'] },
  { slot: 10, pts: 8,
    prompt: 'In the iodine clock reaction, persulfate oxidizes iodide:<div class="eq">{S2O8^2-(aq)} + {3I^-(aq)} → {2SO4^2-(aq)} + {I3^-(aq)}</div>A small amount of thiosulfate, {S2O3^2-}, is added to every run. Initial rates at 25 °C:<div class="table-wrap"><table class="datatable"><thead><tr><th>Run</th><th>[{S2O8^2-}], M</th><th>[{I^-}], M</th><th>[{S2O3^2-}], M</th><th>Initial rate, M/s</th></tr></thead><tbody><tr><td>1</td><td class="mono">0.0400</td><td class="mono">0.0600</td><td class="mono">0.00200</td><td class="mono">2.64 × 10⁻⁵</td></tr><tr><td>2</td><td class="mono">0.0600</td><td class="mono">0.0600</td><td class="mono">0.00200</td><td class="mono">3.96 × 10⁻⁵</td></tr><tr><td>3</td><td class="mono">0.0400</td><td class="mono">0.0600</td><td class="mono">0.00500</td><td class="mono">2.64 × 10⁻⁵</td></tr><tr><td>4</td><td class="mono">0.0800</td><td class="mono">0.150</td><td class="mono">0.00200</td><td class="mono">1.32 × 10⁻⁴</td></tr></tbody></table></div>a) Write the rate law.<br>b) Find k and its units.<br>c) Find the initial rate when [{S2O8^2-}] = 0.0250 M, [{I^-}] = 0.0350 M and [{S2O3^2-}] = 0.0100 M.',
    parts: [{ type: 'exponents', label: 'a) Rate law: rate = k', species: ['[S2O8^2-]', '[I^-]', '[S2O3^2-]'], answer: [1, 1, 0] },
      num(0.0110, { label: 'b) Rate constant k', sf: 3, show: '0.0110', traps: [
        { v: 5.50, msg: 'Thiosulfate is zero order: run 3 changes [{S2O3^2-}] and the rate stays the same. Leave it out of the rate law.' },
        { v: 3.06, msg: 'The order in {I^-} is 1, not its coefficient 3. Runs 1 and 4: 5.0 = 2 × 2.5ⁿ, so n = 1.' }] }),
      ch('Units of k', ['s⁻¹', 'M⁻¹·s⁻¹', 'M⁻²·s⁻¹', 'M·s⁻¹'], 1, { inline: true }),
      num(9.63e-6, { label: 'c) Initial rate', unit: 'M/s', sf: 3, show: '9.63 × 10⁻⁶ M/s', traps: [
        { v: 9.63e-8, msg: 'Thiosulfate is zero order, so [{S2O3^2-}] does not enter the rate law.' }] })],
    steps: [
      'Runs 1 and 2: only [{S2O8^2-}] changes, by 0.0600 ÷ 0.0400 = 1.5. The rate changes by 3.96 ÷ 2.64 = 1.5. 1.5 = 1.5ᵐ, so m = 1. || The factor does not have to be 2. Compare the rate ratio with the concentration ratio: they are equal, which means first order.',
      'Runs 1 and 3: only [{S2O3^2-}] changes (× 2.5), and the rate does not change. 1 = 2.5ᵖ, so p = 0. || Thiosulfate reacts only with the {I3^-} after it forms, which is after the slow step, so it has no effect on the rate.',
      'Runs 1 and 4: [{S2O8^2-}] doubles and [{I^-}] rises by 0.150 ÷ 0.0600 = 2.5 at the same time. The rate rises by 1.32 × 10⁻⁴ ÷ 2.64 × 10⁻⁵ = 5.0. || When two concentrations change at once, take out the part you already know: 5.0 = 2¹ × 2.5ⁿ, so 2.5ⁿ = 2.5 and n = 1.',
      'Rate = k[{S2O8^2-}][{I^-}]. || The order in {I^-} is 1 even though its coefficient is 3: orders come from data, not from the balanced equation.',
      'b) k = 2.64 × 10⁻⁵ M/s ÷ (0.0400 M × 0.0600 M) = 0.0110 M⁻¹·s⁻¹. || The overall order is 2, so k must cancel M² and leave M/s.',
      'c) Rate = 0.0110 × 0.0250 × 0.0350 = 9.63 × 10⁻⁶ M/s. || [{S2O3^2-}] does not appear, because its order is 0.'] },
  { slot: 11, pts: 10,
    prompt: 'A drug in solution breaks down in a first-order reaction with Ea = 102 kJ/mol. At 25.0 °C, k = 3.46 × 10⁻⁵ s⁻¹.<p class="data">R = 8.314 J/(mol·K)</p>a) Find the half-life at 25.0 °C, in hours.<br>b) At what temperature, in °C, is the half-life only 1.00 h?<br>c) An enzyme lowers Ea by 15.0 kJ/mol and leaves the frequency factor A the same. By what factor does it speed up the reaction at 25.0 °C?',
    parts: [num(5.56, { label: 'a) Half-life at 25.0 °C', unit: 'h', sf: 3, show: '5.56 h', traps: [
      { v: 20033, msg: 'That is the half-life in seconds. Divide by 3600 s/h.' },
      { v: 334, msg: 'That is the half-life in minutes. Divide by 60 again for hours.' },
      { v: 8.03, msg: 'That is 1 ÷ k. For first order, t½ = ln 2 ÷ k = 0.693 ÷ k.' }] }),
      num(38.0, { label: 'b) Temperature', unit: '°C', tol: 0.015, sf: 3, show: '38.0 °C', traps: [
        { v: 311.1, msg: 'That is the temperature in kelvin. The question asks for °C: 311.1 − 273.15 = 38.0 °C.' },
        { v: 119.5, msg: 'You mixed units of k: 0.693 h⁻¹ against 3.46 × 10⁻⁵ s⁻¹. Put the new k in s⁻¹ too: 0.693 ÷ 3600 s = 1.925 × 10⁻⁴ s⁻¹.' },
        { v: 30.5, msg: 'You used log instead of ln. The Arrhenius equation uses the natural log.' },
        { v: 13.1, msg: 'Check the sign. A shorter half-life needs a larger k, so the temperature must rise above 25.0 °C.' }] }),
      num(425, { label: 'c) Speed-up factor', sf: 3, show: '425', traps: [
        { v: 1.006, msg: 'You used Ea in kJ with R in J. Convert: 15.0 kJ/mol = 15,000 J/mol.' },
        { v: 1.17, msg: 'k does not scale with Ea itself. With the same A, k(cat) ÷ k = e^(ΔEa/RT), where ΔEa is how much the barrier drops.' }] })],
    steps: [
      'a) t½ = ln 2 ÷ k = 0.693 ÷ 3.46 × 10⁻⁵ s⁻¹ = 2.003 × 10⁴ s ÷ 3600 s/h = 5.56 h. || k is in s⁻¹, so the formula gives seconds first.',
      'b) A 1.00 h half-life needs k₂ = 0.693 ÷ 3600 s = 1.925 × 10⁻⁴ s⁻¹. || Both k values must be in the same unit, because the Arrhenius equation uses their ratio.',
      'ln(k₂ ÷ k₁) = ln(1.925 × 10⁻⁴ ÷ 3.46 × 10⁻⁵) = ln(5.565) = 1.716. || The half-life is 5.56 times shorter, so k must be 5.56 times larger.',
      '1/T₂ = 1/T₁ − R·ln(k₂ ÷ k₁) ÷ Ea = 1/298.15 − 8.314 × 1.716 ÷ 102,000 = 3.3540 × 10⁻³ − 1.399 × 10⁻⁴ = 3.2141 × 10⁻³ K⁻¹, so T₂ = 311.1 K = 38.0 °C. || Ea must be in J/mol to match R. A 13 °C rise is enough because Ea is large.',
      'c) With the same A, k = A·e^(−Ea/RT), so k(cat) ÷ k = e^(15,000/RT). || A cancels in the ratio, and only the drop in the barrier, 15,000 J/mol, is left in the exponent.',
      '15,000 ÷ (8.314 × 298.15) = 6.051, and e^(6.051) = 425. || Lowering the barrier by only 15 kJ/mol makes the reaction 425 times faster, because the fraction of collisions with enough energy depends exponentially on Ea. The enzyme gives a new path; it is not used up and does not change ΔH.'] },
  { slot: 12, pts: 8,
    prompt: 'The reaction {2A} + B → {2D} happens in two steps:<div class="eq">(1)  {2A} ⇌ C   (k₁, k₋₁)<br>(2)  B + C ⇌ {2D}   (k₂, k₋₂)</div>The energy diagram is drawn to scale. Energies relative to the reactants, in kJ/mol:<p class="data">{2A} + B = 0, TS₁ = +95, B + C = −40, TS₂ = +75, {2D} = −25</p>Assume the frequency factors A are the same for every elementary step. In part e, a catalyst lowers TS₂ to +45 kJ/mol and changes nothing else.',
    figure: { kind: 'energy', levels: { R: 0, TS1: 95, I: -40, TS2: 75, P: -25 } },
    parts: [
      ch('a) Is the overall reaction {2A} + B → {2D}:', THERM, 0, { inline: true }),
      ch('b) Which rate constant is the smallest?', KS, 1, { inline: true }),
      ch('Which rate constant is the largest?', KS, 0, { inline: true }),
      ch('c) Which transition state controls the overall rate?', TSS, 1, { inline: true }),
      num(115, { label: 'd) Overall activation energy', unit: 'kJ/mol', tol: 0.01, show: '115 kJ/mol', traps: [
        { v: 95, msg: 'That is the climb from the reactants to TS₁, the highest point. But the molecules first drop into the B + C valley at −40 kJ/mol, and the climb from there to TS₂ is bigger: 75 − (−40) = 115.' },
        { v: 75, msg: 'That is the height of TS₂ above the reactants. The climb to TS₂ starts from the B + C valley at −40 kJ/mol, not from 0.' },
        { v: 135, msg: 'That is the barrier for k₋₁, the reverse of step 1. The forward reaction never climbs from B + C back over TS₁.' }] }),
      ch('e) With the catalyst, which transition state controls the rate?', TSS, 0, { inline: true }),
      num(95, { label: 'New overall activation energy', unit: 'kJ/mol', tol: 0.01, show: '95 kJ/mol', traps: [
        { v: 85, msg: 'That is the new climb to TS₂, 45 − (−40). The climb to TS₁, 95, is now the biggest, so it sets the rate.' },
        { v: 115, msg: 'The catalyst lowered TS₂ by 30 kJ/mol, so the old barrier is gone. Compare the new climbs: 95 to TS₁ and 85 to TS₂.' }] })],
    steps: [
      '{2D} at −25 kJ/mol sits below {2A} + B at 0, so the overall reaction is exothermic, ΔH = −25 kJ. || The overall ΔH depends only on the first and last levels, not on the hills or the valley between them.',
      'Barriers: k₁ = 95 − 0 = 95, k₋₁ = 95 − (−40) = 135, k₂ = 75 − (−40) = 115, k₋₂ = 75 − (−25) = 100 kJ/mol. || A forward step climbs from the valley on the left of its peak, and a reverse step from the valley on the right. Subtracting a negative energy adds it.',
      'Biggest barrier → smallest k: k₋₁. Smallest barrier → largest k: k₁. || With the same A, k = A·e^(−Ea/RT), so the barriers alone set the order of the k values.',
      'The intermediate B + C sits 40 kJ/mol below the reactants, so molecules collect there. From that valley the climb to TS₂ is 115, more than the 95 needed to reach TS₁ from the start. || So TS₂ controls the rate even though TS₁ is drawn higher. What counts is the biggest climb from the lowest point reached so far, and that climb, 115 kJ/mol, is the overall activation energy.',
      'With the catalyst, TS₂ = +45 and the climb from B + C is 45 − (−40) = 85. The climb to TS₁ is still 95. || Now the first climb is the biggest, so TS₁ controls and the overall activation energy drops from 115 to 95 kJ/mol. Lowering one barrier helps only until another step becomes the slow one.',
      'ΔH is still −25 kJ: a catalyst changes the path, not the start or the end. || It lowers the barrier of a step equally in both directions, so it speeds up the forward and the reverse reaction.'] }
] },
/* ================= EXAM 3J (hardest) ================= */
{ id: 'J', code: '3J', title: 'Practice exam', note: 'Hardest: reverse problems, plots and multi-step reasoning', questions: [
  { slot: 1, pts: 8,
    prompt: 'Write the balanced formation reaction for struvite, {MgNH4PO4·6H2O(s)}, a hydrate with 6 water molecules per formula unit. Show the state of every chemical. The standard state of phosphorus is white phosphorus, {P4(s)}.',
    parts: [{ type: 'formation', product: '{MgNH4PO4·6H2O(s)}', rows: [
      { el: 'Mg', options: ['Mg(s)', 'Mg(g)', '{Mg^2+(aq)}'], answer: 0, coef: 1 },
      { el: 'N', options: N_OPTS, answer: 0, coef: 1 / 2 },
      { el: 'H', options: H_OPTS, answer: 0, coef: 8 },
      { el: 'P', options: ['{P4(s)}', 'P(s)', '{P4(g)}'], answer: 0, coef: 1 / 4 },
      { el: 'O', options: O_OPTS, answer: 0, coef: 5 }] }],
    steps: [
      'A formation reaction makes exactly 1 mol of one compound from its elements, each in its standard state: the most stable form at 25 °C and 1 atm. || Every ΔH°f is measured from the same starting point, the elements, which is why the values can be combined.',
      'Count atoms in {MgNH4PO4·6H2O}: Mg = 1, N = 1, H = 4 + 6 × 2 = 16, P = 1, O = 4 + 6 × 1 = 10. || The water of hydration is part of the formula, so its H and O atoms count. The ammonium ion and the water both carry H atoms: add them.',
      'Standard states: Mg(s), {N2(g)}, {H2(g)}, {P4(s)}, {O2(g)}. || Nitrogen, hydrogen and oxygen are two-atom gases, white phosphorus is {P4} molecules, and magnesium is a metal solid of single atoms. The {NH4^+} and the water are not reactants: a formation reaction starts only from elements.',
      'Coefficients: Mg = 1, {N2} = 1 ÷ 2 = ½, {H2} = 16 ÷ 2 = 8, {P4} = 1 ÷ 4 = ¼, {O2} = 10 ÷ 2 = 5. || Divide the atoms needed by the atoms in each element\'s molecule. Fractions are normal, because exactly 1 mol of product must form.',
      'Answer: Mg(s) + ½ {N2(g)} + {8H2(g)} + ¼ {P4(s)} + {5O2(g)} → {MgNH4PO4·6H2O(s)}. || Check it: 1 Mg, 1 N, 16 H, 1 P and 10 O on each side, every element in its standard state, and 1 mol of product.'] },
  { slot: 2, pts: 8,
    prompt: 'Ethane burns in excess oxygen:<div class="eq">{2C2H6(g)} + {7O2(g)} → {4CO2(g)} + {6H2O(l)}    ΔH°rxn = −3120 kJ</div><p class="data">R = 0.082057 L·atm/(mol·K). 1 atm = 760 torr. Specific heat of water = 4.184 J/(g·°C)</p>a) Find the enthalpy change, in kJ, when 12.5 L of {C2H6}, measured at 742 torr and 23.0 °C, burns completely.<br>b) All of that heat goes into water. What mass of water, in grams, can it warm from 18.0 °C to 65.0 °C?',
    parts: [num(-783, { label: 'a) Enthalpy change', signed: true, unit: 'kJ', sf: 3, show: '−783 kJ', traps: [
      { v: -1567, msg: 'The −3120 kJ is for 2 mol of {C2H6}, its coefficient. Divide by 2: 1560 kJ is released per mole of ethane.' },
      { v: -10087, msg: 'You used 23.0 for T. The ideal gas law needs kelvin: 23.0 + 273.15 = 296.15 K.' },
      { v: -595400, msg: 'You used the pressure in torr. With R = 0.082057 it must be in atm: 742 ÷ 760 = 0.9763 atm.' }] }),
      num(3984, { label: 'b) Mass of water', unit: 'g', sf: 3, show: '3.98 × 10³ g', traps: [
        { v: 7968, msg: 'Your heat from part a) is twice too large. 1 mol of ethane releases 3120 ÷ 2 = 1560 kJ.' },
        { v: 2881, msg: 'ΔT is the change in temperature, 65.0 − 18.0 = 47.0 °C, not the final temperature.' }] })],
    steps: [
      'a) Moles of ethane from the gas law: P = 742 ÷ 760 = 0.9763 atm, T = 296.15 K. n = PV ÷ RT = (0.9763 atm)(12.5 L) ÷ (0.082057 × 296.15 K) = 0.5022 mol. || A gas is measured by volume, so PV = nRT turns the volume into moles. Atm and kelvin match the units of R.',
      'ΔH°rxn = −3120 kJ belongs to 2 mol of {C2H6}, so 1 mol releases 1560 kJ. ΔH = 0.5022 mol × (−1560 kJ/mol) = −783 kJ. || The heat scales with the amount that reacts. The equation burns 2 mol, so divide by its coefficient before multiplying. The sign stays negative because burning releases heat.',
      'b) The water gains the heat: q = +783.4 kJ = 7.834 × 10⁵ J. ΔT = 65.0 − 18.0 = 47.0 °C. || Energy is conserved: the heat the reaction releases is the heat the water absorbs, with the opposite sign.',
      'm = q ÷ (Cs·ΔT) = 7.834 × 10⁵ J ÷ (4.184 J/(g·°C) × 47.0 °C) = 3.98 × 10³ g. || q = m·Cs·ΔT solved for m. Turn kJ into J first, because Cs is in J. About 4 kg of water, or 4 L, from 12.5 L of gas.'] },
  { slot: 3, pts: 8,
    prompt: 'Urea, {CO(NH2)2(s)}, burns in oxygen:<div class="eq">{2CO(NH2)2(s)} + {3O2(g)} → {2CO2(g)} + {4H2O(l)} + {2N2(g)}    ΔH°rxn = −1264.0 kJ</div>a) Use this equation and the data table to find ΔH°f of {CO(NH2)2(s)}, in kJ/mol.<br>b) Urea is made from ammonia and carbon dioxide:<div class="eq">{2NH3(g)} + {CO2(g)} → {CO(NH2)2(s)} + {H2O(l)}</div>Use your answer to a) and the table to find ΔH°rxn, in kJ.',
    data: [['{CO2(g)}', '−393.5'], ['{H2O(l)}', '−285.8'], ['{H2O(g)}', '−241.8'], ['{NH3(g)}', '−45.9'], ['{N2(g)}', '0'], ['{O2(g)}', '0']],
    parts: [num(-333.1, { label: 'a) ΔH°f of {CO(NH2)2(s)}', signed: true, unit: 'kJ/mol', tol: 0.01, dp: 1, show: '−333.1 kJ/mol', traps: [
      { v: -666.2, msg: 'That is for 2 mol of urea, its coefficient in the equation. ΔH°f is per mole, so divide by 2.' },
      { v: -245.1, msg: 'You used ΔH°f of {H2O(g)}. The water in this equation is a liquid, so use −285.8 kJ/mol.' }] }),
      num(-133.6, { label: 'b) ΔH°rxn for making urea', signed: true, unit: 'kJ', tol: 0.01, dp: 1, show: '−133.6 kJ', traps: [
        { v: -89.6, msg: 'You used ΔH°f of {H2O(g)}. The water made here is a liquid: −285.8 kJ/mol.' },
        { v: -179.5, msg: 'The equation uses 2 mol of {NH3}. Multiply its ΔH°f by 2: 2(−45.9) = −91.8 kJ.' }] })],
    steps: [
      'a) ΔH°rxn = Σ n·ΔH°f(products) − Σ n·ΔH°f(reactants), with ΔH°rxn known and ΔH°f of urea the unknown x. || The formula works in either direction, because enthalpy is a state function.',
      'Products: 2(−393.5) + 4(−285.8) + 2(0) = −787.0 − 1143.2 = −1930.2 kJ. Reactants: 2x + 3(0) = 2x. || {N2(g)} and {O2(g)} are elements in their standard states, so their ΔH°f is 0. Use {H2O(l)}, the state in the equation; the {H2O(g)} value is a distractor.',
      'Solve: −1264.0 = −1930.2 − 2x, so 2x = −666.2 kJ and x = −333.1 kJ/mol. || Divide by 2 because ΔH°f is defined for 1 mol of compound, and the equation burns 2 mol.',
      'b) Products: −333.1 + (−285.8) = −618.9 kJ. Reactants: 2(−45.9) + (−393.5) = −485.3 kJ. || Each ΔH°f is multiplied by its coefficient before adding. Part a) supplies the urea value that the table does not have.',
      'ΔH°rxn = −618.9 − (−485.3) = −133.6 kJ. || Products minus reactants. The reaction is exothermic: urea and liquid water together sit lower in enthalpy than the ammonia and carbon dioxide they come from.'] },
  { slot: 4, pts: 10,
    prompt: 'a) At 25.0 °C and a constant 1.00 atm,<div class="eq">{2H2(g)} + {O2(g)} → {2H2O(l)}    ΔH = −571.6 kJ</div>Find ΔE, in kJ, for the reaction as written. Treat the gases as ideal and ignore the volume of the liquid.<p class="data">R = 8.314 J/(mol·K) = 0.082057 L·atm/(mol·K). 1 L·atm = 101.3 J</p>b) In a coffee-cup calorimeter, 60.0 mL of 1.20 M HCl is mixed with 40.0 mL of 1.50 M NaOH. The temperature rises from 21.84 °C to 29.86 °C. Take the density of the solution as 1.00 g/mL and its specific heat as 4.18 J/(g·°C). Find ΔH of neutralization per mole of water formed, in kJ/mol.<br>c) Use Hess\'s law and the three equations to find ΔH, in kJ, for<div class="eq">{2C(s)} + {3H2(g)} + ½ {O2(g)} → {C2H5OH(l)}</div><div class="eq">(1)  {C2H5OH(l)} + {3O2(g)} → {2CO2(g)} + {3H2O(l)}    ΔH = −1366.8 kJ<br>(2)  C(s) + {O2(g)} → {CO2(g)}    ΔH = −393.5 kJ<br>(3)  {2H2(g)} + {O2(g)} → {2H2O(l)}    ΔH = −571.6 kJ</div>',
    parts: [num(-564.2, { label: 'a) ΔE', signed: true, unit: 'kJ', tol: 0.002, atol: 0.6, dp: 1, show: '−564.2 kJ', traps: [
      { v: -579.0, msg: 'Check the sign of w. The gas shrinks (ΔV < 0), so the surroundings do work on the system: w = −PΔV is positive.' },
      { v: -569.1, msg: 'The water forms as a liquid, so it adds no gas volume. Δn(gas) = 0 − 3 = −3, not 2 − 3.' },
      { v: -571.6, msg: 'That is ΔH. ΔE = q + w, and w is not zero here: 3 mol of gas disappears, so the surroundings push the volume down.' }] }),
      num(-55.9, { label: 'b) ΔH per mole of water', signed: true, unit: 'kJ/mol', tol: 0.01, sf: 3, show: '−55.9 kJ/mol', traps: [
        { v: -46.6, msg: 'HCl is in excess. NaOH gives 0.0400 L × 1.50 M = 0.0600 mol, less than the 0.0720 mol of HCl, so only 0.0600 mol of water forms.' },
        { v: -33.5, msg: 'The heat warms all 100.0 g of solution, not only the 60.0 mL of acid.' },
        { v: -22.3, msg: 'The heat warms all 100.0 g of solution, not only the 40.0 mL of base.' }] }),
      num(-277.6, { label: 'c) ΔH for the formation of {C2H5OH(l)}', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '−277.6 kJ', traps: [
        { v: 8.2, msg: 'The target needs 3 mol of {H2}, and equation 3 has 2. Multiply it by 3/2: (3/2)(−571.6) = −857.4 kJ.' },
        { v: -1135.0, msg: 'Equation 3 already has 2 mol of {H2}. Multiply it by 3/2, not by 3.' },
        { v: -3011.2, msg: '{C2H5OH} is a product in the target, so equation 1 must be reversed, which flips its ΔH to +1366.8 kJ.' },
        { v: 115.9, msg: 'The target uses 2 mol of C, so equation 2 is needed twice: 2(−393.5) = −787.0 kJ.' }] })],
    steps: [
      'a) At constant pressure q = ΔH = −571.6 kJ. The work comes from the change in moles of gas: Δn(gas) = 0 − 3 = −3 mol. || Liquid water takes up almost no volume, so only the gases count. 3 mol of gas disappears.',
      'w = −PΔV = −Δn·RT = −(−3)(8.314 J/(mol·K))(298.15 K) = +7436 J = +7.44 kJ. || PV = nRT at fixed P and T gives PΔV = Δn·RT. The volume shrinks by about 73.4 L, so the atmosphere pushes in and does work on the system: w is positive. (In L·atm: 73.39 L·atm × 101.3 J = 7.43 kJ, the same.)',
      'ΔE = q + w = −571.6 + 7.44 = −564.2 kJ. || ΔE is slightly smaller in size than ΔH. The system loses 571.6 kJ as heat but gains 7.4 kJ as work.',
      'b) Moles: HCl = 0.0600 L × 1.20 M = 0.0720 mol, NaOH = 0.0400 L × 1.50 M = 0.0600 mol. NaOH is limiting, so 0.0600 mol of water forms. || {H^+} + {OH^-} → {H2O} is 1 : 1, and the reaction stops when the {OH^-} runs out. The extra HCl releases no heat.',
      'q(solution) = m·Cs·ΔT = (100.0 g)(4.18 J/(g·°C))(29.86 − 21.84 °C) = (100.0)(4.18)(8.02) = 3352 J. || The two solutions together are 100.0 mL, or 100.0 g. All of it warms up, so all of it goes into q.',
      'q(rxn) = −3352 J = −3.352 kJ. ΔH = −3.352 kJ ÷ 0.0600 mol = −55.9 kJ/mol. || The heat the solution gains came from the reaction, so it has the opposite sign. A coffee cup is open to the air, so the pressure is constant and q = ΔH.',
      'c) Reverse equation 1: {2CO2(g)} + {3H2O(l)} → {C2H5OH(l)} + {3O2(g)}, ΔH = +1366.8 kJ. || Ethanol is the product in the target. Running a reaction backwards flips the sign of ΔH.',
      'Equation 2 × 2: {2C(s)} + {2O2(g)} → {2CO2(g)}, ΔH = 2(−393.5) = −787.0 kJ. Equation 3 × 3/2: {3H2(g)} + 3/2 {O2(g)} → {3H2O(l)}, ΔH = (3/2)(−571.6) = −857.4 kJ. || The target needs 2 C and 3 {H2}. Equation 3 has 2 {H2}, so the factor is 3/2. Multiplying an equation multiplies its ΔH by the same factor.',
      'Add: {2CO2} and {3H2O(l)} cancel. Oxygen: 2 + 3/2 − 3 = ½ {O2} left on the left. ΔH = 1366.8 − 787.0 − 857.4 = −277.6 kJ. || Enthalpy is a state function, so the path through combustion gives the same ΔH as forming ethanol directly. This is ΔH°f of {C2H5OH(l)}.'] },
  { slot: 5, pts: 8,
    prompt: 'A 2.50 L flask at 35.0 °C holds a mixture of methane, {CH4(g)}, and ethane, {C2H6(g)}. The total pressure is 975 torr, and the gas mixture has a mass of 2.75 g.<p class="data">Molar masses: {CH4} = 16.04, {C2H6} = 30.07, {CO2} = 44.01 g/mol. 1 atm = 760 torr. R = 0.082057 L·atm/(mol·K)</p>a) Find the mole fraction of {CH4}.<br>b) Find the partial pressure of {C2H6}, in torr.<br>c) The mixture is burned completely in excess oxygen. Find the mass of {CO2} formed, in grams.',
    parts: [num(0.598, { label: 'a) χ({CH4})', sf: 3, show: '0.598', traps: [
      { v: 0.402, msg: 'That is the mole fraction of {C2H6}. χ({CH4}) = 1 − 0.402 = 0.598.' }] }),
      num(392, { label: 'b) P({C2H6})', unit: 'torr', tol: 0.025, sf: 3, show: '392 torr', traps: [
        { v: 583, msg: 'That is the partial pressure of {CH4}. P({C2H6}) = χ({C2H6}) × P(total) = 0.402 × 975.' }] }),
      num(7.83, { label: 'c) Mass of {CO2}', unit: 'g', sf: 3, show: '7.83 g', traps: [
        { v: 5.58, msg: 'Each {C2H6} has 2 C atoms, so it makes 2 {CO2}. Count the carbon: n({CH4}) + 2 n({C2H6}).' },
        { v: 2.75, msg: 'The mass of {CO2} is not the mass of the fuel. Count moles of carbon and convert with 44.01 g/mol.' }] })],
    steps: [
      'Total moles: P = 975 ÷ 760 = 1.2829 atm, T = 308.15 K. n = PV ÷ RT = (1.2829 atm)(2.50 L) ÷ (0.082057 × 308.15 K) = 0.12684 mol. || The gas law counts all the molecules, whatever gas they are, so it gives the total moles of the mixture.',
      'Average molar mass = 2.75 g ÷ 0.12684 mol = 21.68 g/mol. || The mixture behaves like one gas whose molar mass is the mole-fraction average: M(avg) = χ₁M₁ + χ₂M₂. It must lie between 16.04 and 30.07.',
      'a) With χ = χ({CH4}): 16.04χ + 30.07(1 − χ) = 21.68, so 30.07 − 14.03χ = 21.68 and χ = 0.598. || The two mole fractions add to 1, so one unknown is enough. The average is closer to 16.04 than to 30.07, so there is more methane than ethane.',
      'b) χ({C2H6}) = 1 − 0.598 = 0.402. P({C2H6}) = 0.402 × 975 torr = 392 torr. || Dalton\'s law: a gas\'s share of the pressure equals its share of the moles.',
      'c) n({CH4}) = 0.598 × 0.12684 = 0.07584 mol, n({C2H6}) = 0.402 × 0.12684 = 0.05100 mol. Moles of C = 0.07584 + 2(0.05100) = 0.1778 mol. || Burning sends every carbon atom into one {CO2}, so count carbon atoms: 1 per {CH4} and 2 per {C2H6}.',
      'Mass of {CO2} = 0.1778 mol × 44.01 g/mol = 7.83 g. || More mass than the 2.75 g of fuel, because each carbon picks up two oxygen atoms from the {O2}.'] },
  { slot: 6, pts: 8,
    prompt: 'A gaseous hydrocarbon is 85.63 % C and 14.37 % H by mass. At 45.0 °C and 745 torr its density is 2.107 g/L.<p class="data">Molar masses: C = 12.011, H = 1.008 g/mol. 1 atm = 760 torr. R = 0.082057 L·atm/(mol·K). P(H2O) at 22.0 °C = 19.8 torr</p>a) Find its molar mass, in g/mol.<br>b) Find its molecular formula.<br>c) 0.250 g of the gas is collected over water at 22.0 °C. The barometer reads 755 torr. What volume, in mL, does the wet gas fill?',
    parts: [num(56.1, { label: 'a) Molar mass', unit: 'g/mol', tol: 0.015, sf: [3, 4], show: '56.1 g/mol', traps: [
      { v: 7.94, msg: 'You used 45.0 for T. The equation needs kelvin: 45.0 + 273.15 = 318.15 K.' },
      { v: 0.0738, msg: 'You used the pressure in torr. With R = 0.082057 it must be in atm: 745 ÷ 760 = 0.9803 atm.' }] }),
      ch('b) Molecular formula', ['{C3H6}', '{C4H8}', '{C4H10}', '{C5H10}'], 1, { inline: true }),
      num(111.6, { label: 'c) Volume of the wet gas', unit: 'mL', tol: 0.015, sf: 3, show: '112 mL', traps: [
        { v: 108.6, msg: 'You used the barometer reading. The wet gas includes water vapor, so the hydrocarbon\'s own pressure is 755 − 19.8 = 735.2 torr.' },
        { v: 8.31, msg: 'You used 22.0 for T. The gas law needs kelvin: 22.0 + 273.15 = 295.15 K.' }] })],
    steps: [
      'a) M = d·R·T ÷ P = (2.107 g/L)(0.082057)(318.15 K) ÷ (745 ÷ 760 atm) = 55.00 ÷ 0.9803 = 56.1 g/mol. || From PV = nRT with n = m ÷ M: d = m ÷ V = PM ÷ RT. Heavier molecules pack more mass into each liter at the same P and T.',
      'b) Empirical formula: in 100 g, C = 85.63 ÷ 12.011 = 7.129 mol and H = 14.37 ÷ 1.008 = 14.26 mol. 14.26 ÷ 7.129 = 2.00, so the empirical formula is {CH2} (14.03 g/mol). || Mass percent becomes grams in a 100 g sample, and grams become moles, because formulas count atoms.',
      '56.1 ÷ 14.03 = 4.00, so the molecular formula is {(CH2)4} = {C4H8}. || The molar mass sets how many empirical units make one molecule. {C4H10} (58.12 g/mol) is close in mass, but its H : C ratio is 2.5, not 2, so it does not fit the percentages.',
      'c) n = 0.250 g ÷ 56.11 g/mol = 4.456 × 10⁻³ mol. P(gas) = 755 − 19.8 = 735.2 torr = 0.9674 atm. || The wet gas is a mixture of the hydrocarbon and water vapor. By Dalton\'s law the hydrocarbon\'s partial pressure is the total minus the water\'s.',
      'V = nRT ÷ P = (4.456 × 10⁻³ mol)(0.082057)(295.15 K) ÷ 0.9674 atm = 0.1116 L = 112 mL. || Both gases fill the same volume, so the volume of the wet gas is the volume the hydrocarbon fills at its own partial pressure.'] },
  { slot: 7, pts: 8,
    prompt: 'The plot shows ln P (P in torr) for the vapor pressure of liquid methanol, {CH3OH}, against 1000/T (T in K). The best-fit line is shown.<p class="data">R = 8.314 J/(mol·K)</p>a) Which forces act between {CH3OH} molecules in the liquid?<br>b) Find ΔHvap of methanol, in kJ/mol.<br>c) Find its normal boiling point, in °C.<br>d) Find its vapor pressure at 25.0 °C, in torr.',
    figure: { kind: 'plot', x: { label: '1000/T, K⁻¹', min: 2.8, max: 3.6, ticks: [2.8, 3.0, 3.2, 3.4, 3.6] },
      y: { label: 'ln P', min: 3, max: 8, ticks: [3, 4, 5, 6, 7, 8], fmt: 'f1' },
      xs: [2.85, 2.95, 3.05, 3.15, 3.25, 3.35, 3.45, 3.55], m: -4.50, b: 19.95, eq: 'y = −4.50x + 19.95' },
    parts: [ch('a) Forces between {CH3OH} molecules', ['Dispersion only', 'Dispersion and dipole–dipole', 'Dispersion, dipole–dipole and hydrogen bonding', 'Ion–dipole'], 2),
      num(37.4, { label: 'b) ΔHvap', unit: 'kJ/mol', sf: 3, show: '37.4 kJ/mol', traps: [
        { v: 541, msg: 'ΔHvap = −slope × R, not slope ÷ R. And remember the x-axis is 1000/T, so the slope is −4.50 × 10³ K.' },
        { v: 0.541, msg: 'ΔHvap = −slope × R, not slope ÷ R.' }] }),
      num(64.8, { label: 'c) Normal boiling point', unit: '°C', sf: 3, show: '64.8 °C', traps: [
        { v: 337.9, msg: 'That is the boiling point in kelvin. The question asks for °C: 337.9 − 273.15 = 64.8 °C.' },
        { v: -47.6, msg: 'You used ln 1 = 0, as if P were in atm. The plot is ln P with P in torr, so put in ln 760 = 6.633.' },
        { v: -9.5, msg: 'You used log 760. The plot is the natural log: ln 760 = 6.633.' }] }),
      num(129, { label: 'd) Vapor pressure at 25.0 °C', unit: 'torr', tol: 0.025, sf: 3, show: '129 torr', traps: [
        { v: 4.86, msg: 'That is ln P. Undo the log: P = e^(4.857).' },
        { v: 71900, msg: 'You used 10^x to undo the natural log. Use eˣ.' }] })],
    steps: [
      'a) Methanol has an O–H group, so its molecules hydrogen-bond to each other. It is also polar, and every molecule has dispersion forces. || H bonded directly to O, N or F is the condition for hydrogen bonding. The lone pairs on one molecule\'s O attract the O–H hydrogen of the next.',
      'b) The Clausius–Clapeyron plot form is ln P = −(ΔHvap ÷ R)(1/T) + C, so slope = −ΔHvap ÷ R. || A liquid with stronger attractions needs more energy to escape, so its vapor pressure climbs faster with temperature and the line is steeper.',
      'The x-axis is 1000/T, so the slope in K is −4.50 × 1000 = −4500 K. ΔHvap = 4500 K × 8.314 J/(mol·K) = 3.74 × 10⁴ J/mol = 37.4 kJ/mol. || Read the axis label carefully: dividing x by 1000 multiplies the true slope by 1000.',
      'c) At the normal boiling point P = 760 torr, so y = ln 760 = 6.633. x = (19.95 − 6.633) ÷ 4.50 = 2.9593, so T = 1000 ÷ 2.9593 = 337.9 K = 64.8 °C. || A liquid boils when its vapor pressure equals the outside pressure, and normal means 1 atm. The line was fitted with P in torr, so use 760, not 1.',
      'd) At 25.0 °C, x = 1000 ÷ 298.15 = 3.354. ln P = −4.50(3.354) + 19.95 = 4.857, so P = e^(4.857) = 129 torr. || 25 °C is below the boiling point, so the vapor pressure must be well under 760 torr. The line gives ln P directly, so only the last step undoes the log.'] },
  { slot: 8, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing boiling point', ['{CH3CH2CH2NH2(l)}', '{(CH3)3N(l)}', '{CH3CH2NHCH3(l)}'], [1, 2, 0]),
      ord('b) Increasing surface tension at 20 °C', ['{HOCH2CH2OH(l)}', '{H2O(l)}', '{CH3CH2CH2CH2OH(l)}'], [2, 0, 1]),
      ord('c) Increasing boiling point', ['{CH3OCH3(l)}', '{CH3CH2OH(l)}', '{CH3CH2CH2CH2CH3(l)}'], [0, 2, 1])],
    steps: [
      'a) {(CH3)3N} < {CH3CH2NHCH3} < {CH3CH2CH2NH2}. || All three are {C3H9N} (59 g/mol), so dispersion is about equal and hydrogen bonding decides. Trimethylamine has no H on its N, so it cannot hydrogen-bond with itself (bp 3 °C). Ethylmethylamine has one N–H (bp 37 °C). Propylamine has two N–H and the longest, least branched shape, so it forms the most hydrogen bonds (bp 48 °C).',
      'b) {CH3CH2CH2CH2OH} < {HOCH2CH2OH} < {H2O}. || Surface tension is the energy needed to pull molecules to the surface, where they lose neighbors to attract. 1-Butanol has one O–H and a long nonpolar tail. Ethylene glycol has two O–H groups on a short chain, so more of each molecule hydrogen-bonds. Water is the extreme case: each tiny molecule can form up to four hydrogen bonds, so it has the highest surface tension (73 against 48 and 25 mN/m).',
      'c) {CH3OCH3} < {CH3CH2CH2CH2CH3} < {CH3CH2OH}. || Dimethyl ether (46 g/mol) is polar but has no O–H, and it is small (bp −24 °C). Pentane (72 g/mol) is nonpolar, but its long chain has many more electrons, so its dispersion forces beat the ether\'s dipole–dipole plus dispersion (bp 36 °C). Ethanol is the same size as the ether but hydrogen-bonds through its O–H, which wins (bp 78 °C). Size can beat polarity, but hydrogen bonding beats both here.'] },
  { slot: 9, pts: 8,
    prompt: 'Butadiene dimerizes in the gas phase:<div class="eq">{2C4H6(g)} → {C8H12(g)}</div>The plot shows 1/[{C4H6}] against time.<br>a) Find the reaction order and the rate constant, in M⁻¹·s⁻¹.<br>b) Find [{C4H6}]₀, in M, and the first half-life, in minutes.<br>c) How long, in minutes, does it take for 75.0 % of the butadiene to react?',
    figure: { kind: 'plot', x: { label: 'Time, min', min: 0, max: 100, ticks: [0, 20, 40, 60, 80, 100] },
      y: { label: '1/[C4H6]', min: 0, max: 150, ticks: [0, 25, 50, 75, 100, 125, 150], fmt: 'int' },
      xs: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100], m: 0.840, b: 50.0, eq: 'y = 0.840x + 50.0' },
    parts: [ch('a) Reaction order', ORDERS, 2, { inline: true }),
      num(0.0140, { label: 'Rate constant k', unit: 'M⁻¹·s⁻¹', sf: 3, show: '0.0140 M⁻¹·s⁻¹', traps: [
        { v: 0.840, msg: 'That is k in M⁻¹·min⁻¹, because the time axis is in minutes. Divide by 60 to get M⁻¹·s⁻¹.' },
        { v: 50.4, msg: 'You multiplied by 60. A rate constant per second is smaller than per minute: divide by 60.' }] }),
      num(0.0200, { label: 'b) [{C4H6}]₀', unit: 'M', sf: 3, show: '0.0200 M', traps: [
        { v: 50.0, msg: 'The intercept is 1/[{C4H6}]₀, in M⁻¹. Take its inverse: 1 ÷ 50.0 = 0.0200 M.' }] }),
      num(59.5, { label: 'First half-life', unit: 'min', sf: 3, show: '59.5 min', traps: [
        { v: 0.825, msg: 'That is ln 2 ÷ k, the first-order formula. For second order, t½ = 1 ÷ (k[A]₀).' },
        { v: 1.19, msg: 'That is 1 ÷ k. You also need [A]₀: t½ = 1 ÷ (k[A]₀).' },
        { v: 3571, msg: 'That is the half-life in seconds. Divide by 60 for minutes.' }] }),
      num(178.6, { label: 'c) Time for 75.0 % to react', unit: 'min', sf: 3, show: '179 min', traps: [
        { v: 119, msg: 'Two half-lives is the first-order answer. In a second-order reaction each half-life is twice as long as the one before: 59.5 + 119 = 179 min.' },
        { v: 1.65, msg: 'You used the first-order law, ln 4 ÷ k. The straight 1/[A] plot says second order: 1/[A] = kt + 1/[A]₀.' },
        { v: 10714, msg: 'That is the time in seconds. Divide by 60 for minutes.' },
        { v: 19.8, msg: 'That is the time for 25.0 % to react. If 75.0 % has reacted, 25.0 % is left: [A] = 0.00500 M.' }] })],
    steps: [
      'The straight line is 1/[A] against t, which matches the second-order law 1/[A] = kt + 1/[A]₀. || Two butadiene molecules must meet to dimerize, so the rate depends on [{C4H6}]². Only one of the three plots is straight for a given reaction.',
      'a) k = slope = 0.840 M⁻¹·min⁻¹. In s⁻¹: 0.840 ÷ 60 = 0.0140 M⁻¹·s⁻¹. || For second order the slope is already positive and equals k. The time axis is in minutes, and a constant per second is 60 times smaller than per minute.',
      'b) The intercept is 1/[A]₀ = 50.0 M⁻¹, so [A]₀ = 1 ÷ 50.0 = 0.0200 M. || At t = 0 the line gives 1/[A]₀. The y-axis is in M⁻¹, so invert it.',
      'First half-life: t½ = 1 ÷ (k[A]₀) = 1 ÷ (0.840 M⁻¹·min⁻¹ × 0.0200 M) = 59.5 min. || Put [A] = ½[A]₀ into the law: 2/[A]₀ = kt½ + 1/[A]₀, so t½ = 1/(k[A]₀). It depends on [A]₀, unlike first order.',
      'c) 75.0 % reacted leaves [A] = 0.250 × 0.0200 = 0.00500 M, so 1/[A] = 200 M⁻¹. t = (200 − 50.0) ÷ 0.840 = 179 min. || Use the integrated law directly. Using k in min⁻¹ gives minutes.',
      'Check: 179 min = 59.5 + 119 min. The second half-life (from 0.0100 to 0.00500 M) is twice the first. || The second-order half-life is inversely proportional to the concentration at its start. Each halving doubles the next half-life, so two half-lives take 3 × 59.5 min, not 2 ×.'] },
  { slot: 10, pts: 8,
    prompt: 'Nitric oxide reacts with bromine:<div class="eq">{2NO(g)} + {Br2(g)} → {2NOBr(g)}</div>Initial rates at one temperature:<div class="table-wrap"><table class="datatable"><thead><tr><th>Run</th><th>[NO], M</th><th>[{Br2}], M</th><th>Initial rate, M/s</th></tr></thead><tbody><tr><td>1</td><td class="mono">0.0120</td><td class="mono">0.0150</td><td class="mono">2.59 × 10⁻²</td></tr><tr><td>2</td><td class="mono">0.0300</td><td class="mono">0.0150</td><td class="mono">0.162</td></tr><tr><td>3</td><td class="mono">0.0180</td><td class="mono">0.0450</td><td class="mono">0.175</td></tr><tr><td>4</td><td class="mono">?</td><td class="mono">0.0250</td><td class="mono">0.145</td></tr></tbody></table></div>a) Write the rate law.<br>b) Find k and its units.<br>c) Find [NO] in run 4, in M.',
    parts: [{ type: 'exponents', label: 'a) Rate law: rate = k', species: ['[NO]', '[Br2]'], answer: [2, 1] },
      num(1.20e4, { label: 'b) Rate constant k', sf: 3, show: '1.20 × 10⁴', traps: [
        { v: 144, msg: 'The order in NO is 2, so square [NO]: k = rate ÷ ([NO]²[{Br2}]).' },
        { v: 7.99e5, msg: 'The order in {Br2} is 1, not 2. Runs 1 and 3: 6.76 = 1.5² × 3ⁿ, so 3ⁿ = 3 and n = 1.' }] }),
      ch('Units of k', ['s⁻¹', 'M⁻¹·s⁻¹', 'M⁻²·s⁻¹', 'M·s⁻¹'], 2, { inline: true }),
      num(0.0220, { label: 'c) [NO] in run 4', unit: 'M', sf: 3, show: '0.0220 M', traps: [
        { v: 4.83e-4, msg: 'That is [NO]². The order in NO is 2, so take the square root.' }] })],
    steps: [
      'Runs 1 and 2: only [NO] changes, by 0.0300 ÷ 0.0120 = 2.5. The rate changes by 0.162 ÷ 0.0259 = 6.25. 2.5ᵐ = 6.25 = 2.5², so m = 2. || The factor does not have to be 2. Ask what power of the concentration ratio gives the rate ratio: m = log 6.25 ÷ log 2.5 = 2.',
      'Runs 1 and 3: [NO] rises by 1.5 and [{Br2}] by 3 at the same time. The rate rises by 0.175 ÷ 0.0259 = 6.76. || No pair of runs changes only {Br2}, so take out the part you already know: 6.76 = 1.5² × 3ⁿ = 2.25 × 3ⁿ.',
      '3ⁿ = 6.76 ÷ 2.25 = 3.00, so n = 1. Rate = k[NO]²[{Br2}]. || The orders happen to match the coefficients here, but only the data can show that.',
      'b) k = 2.59 × 10⁻² M/s ÷ ((0.0120 M)² × 0.0150 M) = 1.20 × 10⁴ M⁻²·s⁻¹. || The overall order is 3, so k must cancel M³ and leave M/s.',
      'c) [NO]² = rate ÷ (k[{Br2}]) = 0.145 ÷ (1.20 × 10⁴ × 0.0250) = 4.83 × 10⁻⁴ M², so [NO] = √(4.83 × 10⁻⁴) = 0.0220 M. || Solve the rate law for the unknown. Because NO is second order, the last step is a square root.'] },
  { slot: 11, pts: 10,
    prompt: 'Di-tert-butyl peroxide decomposes in the gas phase in a first-order reaction:<div class="eq">{(CH3)3COOC(CH3)3(g)} → {2(CH3)2CO(g)} + {C2H6(g)}</div>k = 1.38 × 10⁻⁴ s⁻¹ at 150.0 °C and 9.82 × 10⁻⁴ s⁻¹ at 170.0 °C.<p class="data">R = 8.314 J/(mol·K)</p>a) At one moment, acetone, {(CH3)2CO}, forms at 4.20 × 10⁻⁶ M/s. How fast, in M/s, is the peroxide used up?<br>b) Find Ea, in kJ/mol.<br>c) At 160.0 °C, how long, in minutes, does it take for the peroxide to fall from 0.0500 M to 0.0120 M?',
    parts: [num(2.10e-6, { label: 'a) Rate of peroxide loss', unit: 'M/s', sf: 3, show: '2.10 × 10⁻⁶ M/s', traps: [
      { v: 8.40e-6, msg: 'Upside down. 2 acetone form for every peroxide used, so the peroxide is used up at half the rate: 4.20 × 10⁻⁶ ÷ 2.' },
      { v: 4.20e-6, msg: 'The coefficients differ: 2 mol of acetone form per mole of peroxide. Divide by 2.' }] }),
      num(153, { label: 'b) Ea', unit: 'kJ/mol', tol: 0.015, sf: 3, show: '153 kJ/mol', traps: [
        { v: 66.4, msg: 'You used log instead of ln. The Arrhenius equation uses the natural log.' },
        { v: 20.8, msg: 'You used °C. The equation needs kelvin: 423.15 K and 443.15 K.' }] }),
      num(63.2, { label: 'c) Time at 160.0 °C', unit: 'min', tol: 0.025, sf: 3, show: '63.2 min', traps: [
        { v: 172, msg: 'That uses k at 150.0 °C. Find k at 160.0 °C first with the Arrhenius equation and your Ea.' },
        { v: 42.5, msg: 'k does not change linearly with T, so do not average the two k values. Use the Arrhenius equation to find k at 160.0 °C.' },
        { v: 27.4, msg: 'You used log instead of ln. The integrated rate law uses the natural log.' },
        { v: 3790, msg: 'That is the time in seconds. Divide by 60 for minutes.' }] })],
    steps: [
      'a) Rate = −Δ[peroxide]/Δt = ½ Δ[acetone]/Δt. Peroxide loss = 4.20 × 10⁻⁶ ÷ 2 = 2.10 × 10⁻⁶ M/s. || Each peroxide molecule that breaks apart makes 2 acetone molecules, so acetone appears twice as fast as the peroxide disappears.',
      'b) T₁ = 423.15 K, T₂ = 443.15 K. ln(k₂ ÷ k₁) = ln(9.82 × 10⁻⁴ ÷ 1.38 × 10⁻⁴) = ln(7.116) = 1.962. 1/T₂ − 1/T₁ = −1.0666 × 10⁻⁴ K⁻¹. || T₂ is higher, so 1/T₂ is smaller and the difference is negative.',
      'Ea = −R·ln(k₂ ÷ k₁) ÷ (1/T₂ − 1/T₁) = −8.314 × 1.962 ÷ (−1.0666 × 10⁻⁴) = 1.53 × 10⁵ J/mol = 153 kJ/mol. || A large Ea makes k very sensitive to temperature: a 20 °C rise speeds the reaction up about 7 times.',
      'c) k at 433.15 K: ln(k₃ ÷ k₁) = −(Ea ÷ R)(1/433.15 − 1/423.15) = −(152,970 ÷ 8.314)(−5.456 × 10⁻⁵) = 1.004, so k₃ = 1.38 × 10⁻⁴ × e^(1.004) = 3.77 × 10⁻⁴ s⁻¹. || The k at 160.0 °C is not the average of the other two, because k grows exponentially with T. Keep the unrounded Ea.',
      'First order: ln([A]₀ ÷ [A]) = kt. t = ln(0.0500 ÷ 0.0120) ÷ 3.77 × 10⁻⁴ s⁻¹ = 1.427 ÷ 3.77 × 10⁻⁴ = 3.79 × 10³ s = 63.2 min. || The fraction left, 0.24, is a bit more than 2 half-lives (t½ = 0.693 ÷ k = 30.7 min), and 63.2 min fits.'] },
  { slot: 12, pts: 8,
    prompt: 'The reaction {2A} + B → {2D} happens in two steps:<div class="eq">(1)  {2A} ⇌ C   (k₁, k₋₁)<br>(2)  B + C ⇌ {2D}   (k₂, k₋₂)</div>The energy diagram is drawn to scale. Energies relative to the reactants, in kJ/mol:<p class="data">{2A} + B = 0, TS₁ = +60, B + C = +20, TS₂ = +85, {2D} = +35. R = 8.314 J/(mol·K)</p>Assume the frequency factors A are the same for every elementary step.',
    figure: { kind: 'energy', levels: { R: 0, TS1: 60, I: 20, TS2: 85, P: 35 } },
    parts: [
      ch('a) Is the overall reaction {2A} + B → {2D}:', THERM, 1, { inline: true }),
      ch('b) Which rate constant is the smallest?', KS, 2, { inline: true }),
      ch('Which rate constant is the largest?', KS, 1, { inline: true }),
      ch('c) Which transition state controls the overall rate?', TSS, 1, { inline: true }),
      num(85, { label: 'd) Overall activation energy', unit: 'kJ/mol', tol: 0.01, show: '85 kJ/mol', traps: [
        { v: 65, msg: 'That is the climb from B + C to TS₂. But B + C sits above the reactants, so molecules do not collect there. The lowest point before TS₂ is the reactants at 0: 85 − 0 = 85.' },
        { v: 60, msg: 'That is the barrier of step 1. TS₂ is higher, and the climb to it from the reactants, 85, is the biggest.' }] }),
      num(50, { label: 'e) Activation energy of the overall reverse reaction, {2D} → {2A} + B', unit: 'kJ/mol', tol: 0.01, show: '50 kJ/mol', traps: [
        { v: 85, msg: 'That is the forward barrier. The reverse reaction starts from {2D} at +35: 85 − 35 = 50.' },
        { v: 40, msg: 'That is the reverse barrier of step 1 only. Going back, the molecules first climb from {2D} to TS₂, and that climb, 50, is bigger.' }] }),
      num(2.40e4, { label: 'f) k₋₁ ÷ k₂ at 25.0 °C', sf: 3, tol: 0.03, show: '2.40 × 10⁴', traps: [
        { v: 4.17e-5, msg: 'Upside down. k₋₁ has the smaller barrier, so it is the larger rate constant and the ratio is greater than 1.' },
        { v: 1.01, msg: 'You used kJ with R in J. Convert: 25 kJ/mol = 25,000 J/mol.' }] })],
    steps: [
      '{2D} at +35 kJ/mol sits above {2A} + B at 0, so the overall reaction is endothermic, ΔH = +35 kJ. || The overall ΔH depends only on the first and last levels, not on the hills between them.',
      'Barriers: k₁ = 60 − 0 = 60, k₋₁ = 60 − 20 = 40, k₂ = 85 − 20 = 65, k₋₂ = 85 − 35 = 50 kJ/mol. || A forward step climbs from the valley on the left of its peak, and a reverse step from the valley on the right.',
      'Biggest barrier → smallest k: k₂ (65). Smallest barrier → largest k: k₋₁ (40). || With the same A, k = A·e^(−Ea/RT), so the barriers alone set the order of the k values.',
      'd) The intermediate B + C is above the reactants, so the lowest point before TS₂ is still the reactants at 0. TS₂ is the highest point, so it controls the rate, and the overall Ea = 85 − 0 = 85 kJ/mol. || The overall barrier is the biggest climb from the lowest valley reached so far. Here the intermediate is a shallow dip on the way up, not a resting place.',
      'e) Going backwards from {2D} (+35): climb to TS₂ (+85) = 50, fall to B + C (+20), climb to TS₁ (+60) = 40. The biggest climb is 50 kJ/mol. || Check: forward Ea − reverse Ea = 85 − 50 = 35 kJ = ΔH. That link holds for any reaction.',
      'f) With the same A, k₋₁ ÷ k₂ = e^((Ea₂ − Ea₋₁)/RT) = e^((65,000 − 40,000) ÷ (8.314 × 298.15)) = e^(10.09) = 2.40 × 10⁴. || A cancels in the ratio. A 25 kJ/mol smaller barrier makes the step 24,000 times faster at room temperature, because the fraction of collisions with enough energy depends exponentially on Ea. So C falls back to {2A} far more often than it reacts with B.'] }
] }
];

/* ---------- Topic practice: 5 sets x 12 problem types, used only by practice mode ----------
   These questions appear in no exam, so practicing a topic never repeats an exam question.
   Each question restates all its data because practice shows them one at a time. */
const DRILLS = [
/* ================= PRACTICE SET P1 ================= */
{ id: 'P1', code: 'P1', title: 'Topic practice', questions: [
  { slot: 1, pts: 8,
    prompt: 'Write the balanced formation reaction for {KClO3(s)}. Show the state of every chemical.',
    parts: [{ type: 'formation', product: '{KClO3(s)}', rows: [
      { el: 'K', options: ['K(s)', 'K(g)', '{K^+(aq)}'], answer: 0, coef: 1 },
      { el: 'Cl', options: ['{Cl2(g)}', 'Cl(g)', '{Cl2(l)}'], answer: 0, coef: 1 / 2 },
      { el: 'O', options: O_OPTS, answer: 0, coef: 3 / 2 }] }],
    steps: [
      'A formation reaction makes exactly 1 mol of one compound from its elements, each in its standard state: the most stable form at 25 °C and 1 atm. || Starting every compound from the same point is what lets ΔH°f values be compared and combined.',
      'Count atoms in {KClO3}: K = 1, Cl = 1, O = 3. || Atoms are conserved, so every atom in the product must be supplied by an element on the left. This count fixes the whole equation.',
      'Standard states: K(s), {Cl2(g)}, {O2(g)}. || Potassium is a metal, so it is a solid of single atoms. Chlorine and oxygen atoms have unpaired electrons and pair up into two-atom molecules, both gases at 25 °C.',
      'Coefficients: K = 1, {Cl2} = 1 ÷ 2 = ½, {O2} = 3 ÷ 2 = 3/2. || The compound\'s coefficient is fixed at 1, so the elements take whatever numbers balance it. A fraction is fine because it means a fraction of a mole, not a piece of a molecule.',
      'Answer: K(s) + ½ {Cl2(g)} + 3/2 {O2(g)} → {KClO3(s)}. || Check it: the atoms on the left add up to the formula, every element is in its standard state, and exactly 1 mol of product forms.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that produces 25.00 g of {H2O(l)}.<div class="eq">{CH4(g)} + {2O2(g)} → {CO2(g)} + {2H2O(l)}    ΔH°rxn = −890.3 kJ</div><p class="data">Molar masses: H = 1.008, O = 15.999 g/mol</p>',
    parts: [num(-617.7, { label: 'Enthalpy change', signed: true, unit: 'kJ', sf: 4, show: '−617.7 kJ', traps: [
      { v: -1235, msg: 'The −890.3 kJ is for 2 mol {H2O}. Divide by 2 to get the heat per mole of {H2O}.' },
      { v: -22258, msg: 'You multiplied grams by kJ. Convert 25.00 g of {H2O} to moles first.' }] })],
    steps: [
      'ΔH°rxn belongs to the equation exactly as written: it is the heat for the number of moles shown by the coefficients. || Heat is an extensive quantity, so it scales with how much reacts. The plan is to find the moles that react and scale the heat to match.',
      'Molar mass of {H2O} = 2(1.008) + 15.999 = 18.015 g/mol. Moles = 25.00 ÷ 18.015 = 1.388 mol. || Convert to moles first because the equation counts particles, not grams.',
      'The −890.3 kJ is for 2 mol {H2O}, which is −445.2 kJ per mol {H2O}. || The coefficient is the link between one run of the equation as written and moles of this substance.',
      'ΔH = 1.388 mol × (−890.3 kJ ÷ 2 mol) = −617.7 kJ. || The answer is negative because the reaction is exothermic: forming the bonds in the products releases more energy than breaking the bonds in the reactants takes, so heat leaves the system.'] },
  { slot: 3, pts: 8,
    prompt: 'Use the data table to calculate ΔH°rxn, in kJ, for the combustion of ethanol<div class="eq">{C2H5OH(l)} + {3O2(g)} → {2CO2(g)} + {3H2O(l)}</div>',
    data: [['{C2H5OH(l)}', '−277.6'], ['{O2(g)}', '0'], ['{CO2(g)}', '−393.5'], ['{H2O(l)}', '−285.8']],
    parts: [num(-1366.8, { label: 'ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '−1366.8 kJ', traps: [
      { v: -401.7, msg: 'You left out the coefficients. Multiply {CO2} by 2 and {H2O} by 3 first.' },
      { v: -1922.0, msg: 'You added the reactant term instead of subtracting it. ΔH°rxn = products − reactants.' }] })],
    steps: [
      'Enthalpy is a state function: ΔH depends only on where the reaction starts and ends, not on the path (Hess\'s law). || So picture two stages. First take the reactants apart into their elements, which is the reverse of forming them: −Σ n·ΔH°f(reactants). Then build the products from those elements: +Σ n·ΔH°f(products). Adding the stages gives products − reactants.',
      'Products: 2(−393.5) + 3(−285.8) = −787.0 − 857.4 = −1644.4 kJ. || Each ΔH°f is the heat per mole of that substance, so it is multiplied by the coefficient to match the moles in the equation.',
      'Reactants: −277.6 + 3(0) = −277.6 kJ. || An element in its standard state has ΔH°f = 0: it is the starting point of the scale, and forming an element from itself changes nothing.',
      'ΔH°rxn = −1644.4 − (−277.6) = −1366.8 kJ. || The result is negative: the products are lower in enthalpy than the reactants, so the difference leaves as heat (exothermic). Combustion releases a lot of heat because the C=O bonds in {CO2} and the O–H bonds in {H2O} are much stronger than the bonds in the fuel and in {O2}.'] },
  { slot: 4, pts: 10,
    prompt: 'Use Hess\'s law and the three equations below to find ΔH for the formation of propane:<div class="eq">3C(s, graphite) + {4H2(g)} → {C3H8(g)}</div><div class="eq">A: {C3H8(g)} + {5O2(g)} → {3CO2(g)} + {4H2O(l)}    ΔH = −2219.9 kJ<br>B: C(s, graphite) + {O2(g)} → {CO2(g)}    ΔH = −393.5 kJ<br>C: {H2(g)} + ½{O2(g)} → {H2O(l)}    ΔH = −285.8 kJ</div>Then find ΔH for {2C3H8(g)} → 6C(s, graphite) + {8H2(g)}.',
    parts: [ch('a) What must be done with equation A?', ['Reverse it', 'Use it as written', 'Multiply it by 3', 'Reverse it and multiply it by 4'], 0),
      num(-103.8, { label: 'b) ΔH for 3C + {4H2} → {C3H8}', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '−103.8 kJ', traps: [
        { v: -4543.6, msg: 'You used equation A as written. {C3H8} is a reactant in A but a product in the target, so reverse A and flip the sign of its ΔH.' },
        { v: 1540.6, msg: 'You left out the multipliers. The target needs 3 C and 4 {H2}, so multiply B by 3 and C by 4, and their ΔH values too.' }] }),
      num(207.6, { label: 'c) ΔH for {2C3H8} → 6C + {8H2}', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '+207.6 kJ', traps: [
        { v: 103.8, msg: 'This equation is the target reversed AND doubled. Flip the sign and multiply by 2.' }] })],
    steps: [
      'Plan: arrange A, B and C so that, added together, they give the target. Line up each substance with the side it must end on. || Enthalpy is a state function: ΔH depends only on the start and the end, not on the path. So any set of steps that adds up to the target equation must also add up to its ΔH (Hess\'s law).',
      'Reverse A: {3CO2(g)} + {4H2O(l)} → {C3H8(g)} + {5O2(g)}, ΔH = +2219.9 kJ. || {C3H8} has to be a product, and only A contains it. Running a reaction backwards takes back exactly the energy the forward reaction gave out, so the sign of ΔH flips.',
      '3 × B: 3C + {3O2} → {3CO2}, ΔH = 3(−393.5) = −1180.5 kJ. 4 × C: {4H2} + {2O2} → {4H2O}, ΔH = 4(−285.8) = −1143.2 kJ. || The target needs 3 mol C and 4 mol {H2}. ΔH is extensive: twice the material gives twice the heat, so ΔH is multiplied by the same factor as the equation.',
      'Add: {CO2}, {H2O} and the 5 {O2} cancel, leaving 3C + {4H2} → {C3H8}. ΔH = 2219.9 − 1180.5 − 1143.2 = −103.8 kJ. || A substance that appears on both sides in the same amount cancels, just as in algebra. Check that only the target equation is left before adding the ΔH values.',
      'c) The new equation is the target reversed and doubled: ΔH = −2 × (−103.8) = +207.6 kJ. || Reversing flips the sign and doubling multiplies by 2. Breaking propane back into its elements absorbs the same heat that forming it released.'] },
  { slot: 5, pts: 8,
    prompt: 'Calculate the mass, in grams, of 5.00 L of a mixture of {N2(g)} and {CO2(g)} at 25 °C and 0.800 atm total pressure. The partial pressure of {CO2(g)} is 0.200 atm.<p class="data">Molar masses: {N2} = 28.01, {CO2} = 44.01 g/mol</p>',
    parts: [num(5.23, { label: 'Mass of the mixture', unit: 'g', tol: 0.015, sf: 3, show: '5.23 g', traps: [
      { v: 62.4, msg: 'You used 25 for T. The ideal gas law needs kelvin: 298.15 K.' },
      { v: 6.54, msg: 'You swapped the mole fractions. {CO2} is 0.200 ÷ 0.800 = 0.250 of the moles, not {N2}.' }] })],
    steps: [
      'In an ideal gas the particles are far apart and do not attract each other, so each gas behaves as if it were alone in the container. || That is why PV = nRT counts the moles of all the gases together, whatever they are.',
      'Total moles: n = (0.800 atm)(5.00 L) ÷ (0.082057 × 298.15 K) = 0.1635 mol. || The total pressure gives the total moles. R = 0.082057 L·atm/(mol·K) fixes the units as L, atm and K. Kelvin is needed because gas pressure is proportional to the absolute temperature, and the Celsius scale puts its zero in the wrong place.',
      'χ({CO2}) = 0.200 ÷ 0.800 = 0.250 and χ({N2}) = 0.750. So n({CO2}) = 0.04087 mol and n({N2}) = 0.1226 mol. || This is Dalton\'s law: every mole of gas adds the same pressure, so a gas\'s share of the pressure equals its share of the moles (its mole fraction χ). The mole fractions add up to 1, which gives the second gas.',
      'Mass = 0.04087 × 44.01 + 0.1226 × 28.01 = 1.80 + 3.43 = 5.23 g. || Moles count particles, but particles of different gases have different masses, so each gas is multiplied by its own molar mass before adding.'] },
  { slot: 6, pts: 8,
    prompt: 'Calculate the density, in g/L, of sulfur dioxide gas, {SO2(g)}, at 35.0 °C and 1.25 atm. Then decide which gas is denser at the same temperature and pressure.<p class="data">Molar masses: {SO2} = 64.06, {CO2} = 44.01 g/mol. R = 0.082057 L·atm/(mol·K)</p>',
    parts: [num(3.17, { label: 'a) Density of {SO2(g)}', unit: 'g/L', sf: 3, show: '3.17 g/L', traps: [
        { v: 27.9, msg: 'You used 35.0 for T. The gas laws need kelvin: 35.0 + 273.15 = 308.15 K.' },
        { v: 0.0313, msg: 'You used R = 8.314 J/(mol·K) with atm and L. With P in atm and density in g/L, use R = 0.082057 L·atm/(mol·K).' }] }),
      ch('b) Which gas is denser at the same T and P?', ['{SO2(g)}', '{CO2(g)}', 'They have the same density'], 0, { inline: true })],
    steps: [
      'Density of a gas: d = P·M ÷ (R·T). || Start from PV = nRT. Moles n = mass ÷ M, so PV = (mass ÷ M)RT, and mass ÷ V = P·M ÷ (R·T). Unlike a liquid, a gas has no fixed density: it depends on how hard it is squeezed (P) and how hot it is (T).',
      'T = 35.0 + 273.15 = 308.15 K. || Gas pressure and volume are proportional to the absolute temperature. The Celsius zero is not the true zero, so °C gives wrong ratios.',
      'd = (1.25 atm)(64.06 g/mol) ÷ (0.082057 × 308.15 K) = 80.08 ÷ 25.29 = 3.17 g/L. || The units cancel to g/L: atm with atm, mol with mol, K with K. Three significant figures, as in 1.25 atm.',
      'b) At the same T and P, d is proportional to M. {SO2} (64.06) is heavier than {CO2} (44.01), so {SO2} is denser. || Equal volumes of gases at the same T and P hold the same number of moles (Avogadro\'s law). The gas whose molecules are heavier therefore packs more grams into each liter.'] },
  { slot: 7, pts: 8,
    prompt: 'a) Magnesium chloride, {MgCl2}, is dissolved in water. What is the strongest attractive force between the dissolved particles and the water molecules?<br>b) Water boils at 100.0 °C at 760 torr, and its ΔHvap = 40.7 kJ/mol. Use the Clausius–Clapeyron equation to find its vapor pressure, in torr, at 80.0 °C.<div class="eq">ln(P₂ ÷ P₁) = −(ΔHvap ÷ R)·(1/T₂ − 1/T₁)    R = 8.314 J/(mol·K)</div>',
    parts: [ch('a) Strongest force between {MgCl2(aq)} and water', ['Ion–dipole', 'Hydrogen bonding', 'Dipole–dipole', 'Dispersion'], 0),
      num(362, { label: 'b) Vapor pressure of water at 80.0 °C', unit: 'torr', sf: 3, show: '362 torr', traps: [
        { v: 759, msg: 'You used ΔHvap in kJ/mol. R is in J/(mol·K), so ΔHvap must be 40,700 J/mol.' },
        { v: 137, msg: 'You used log instead of ln. The Clausius–Clapeyron equation uses the natural log, so undo it with eˣ.' }] })],
    steps: [
      'a) {MgCl2} dissolves as {Mg^2+} and {Cl^-} ions. Each ion is surrounded by polar water molecules. The strongest force is ion–dipole. || An ion carries a full charge, while a polar molecule has only partial charges (δ+ on H, δ− on O). Water turns its δ− oxygen toward {Mg^2+} and its δ+ hydrogens toward {Cl^-}. A full charge attracting a partial charge is stronger than two partial charges (dipole–dipole) or a hydrogen bond between water molecules.',
      'b) Point 1 is the normal boiling point: P₁ = 760 torr at T₁ = 100.0 + 273.15 = 373.15 K. T₂ = 80.0 + 273.15 = 353.15 K. || A liquid boils when its vapor pressure equals the outside pressure, so at the normal boiling point the vapor pressure is exactly 760 torr (1 atm). Temperatures must be in kelvin.',
      '1/T₂ − 1/T₁ = 1/353.15 − 1/373.15 = 1.518 × 10⁻⁴ K⁻¹. ΔHvap ÷ R = 40,700 ÷ 8.314 = 4895 K. || ΔHvap is converted to J/mol so that its units match R and cancel.',
      'ln(P₂ ÷ 760) = −4895 × 1.518 × 10⁻⁴ = −0.7430, so P₂ ÷ 760 = e^(−0.7430) = 0.4757. || The fraction of molecules with enough energy to escape the liquid depends on e^(−ΔHvap/RT). Cooling the liquid means fewer molecules can escape, so the vapor pressure must drop.',
      'P₂ = 0.4757 × 760 torr = 362 torr. || Check: the answer is below 760 torr, as it must be at a temperature below the boiling point. This is why water boils at about 80 °C high in the mountains, where the air pressure is near 360 torr.'] },
  { slot: 8, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing boiling point', ['{CH3CH2OH(l)}', '{CH3OCH3(l)}', '{CH3CH2CH3(l)}'], [2, 1, 0]),
      ord('b) Increasing vapor pressure', ['HCl(l)', 'HF(l)', 'HBr(l)'], [1, 2, 0]),
      ord('c) Increasing enthalpy of vaporization', ['Ar(l)', 'Ne(l)', 'Kr(l)'], [1, 0, 2]),
      ord('d) Increasing surface tension', ['{H2O(l)}', '{CH2Cl2(l)}', '{C6H14(l)}'], [2, 1, 0])],
    steps: [
      'a) The three have similar molar masses (44–46 g/mol). Propane: dispersion only. Dimethyl ether: dipole–dipole (polar C–O–C, but no O–H). Ethanol: H-bonding through its O–H. {CH3CH2CH3} < {CH3OCH3} < {CH3CH2OH}. || To boil, molecules must escape the attractions of their neighbors, so stronger attractions mean a higher boiling point. With similar sizes, dispersion is about equal and the type of force decides. Ethanol and dimethyl ether have the same formula, {C2H6O}, but only ethanol has H bonded to O, so only ethanol can hydrogen-bond.',
      'b) HF hydrogen-bonds, so it has the lowest vapor pressure. HCl and HBr are both dipole–dipole; HBr is bigger, has stronger dispersion and holds together better. HF < HBr < HCl. || Vapor pressure is how much a liquid evaporates at a given temperature. Stronger attractions hold molecules in the liquid, so vapor pressure goes the opposite way to boiling point. HCl is slightly more polar than HBr, but the larger, more polarizable Br atom gives HBr more dispersion, and that wins: HBr boils at −67 °C, HCl at −85 °C.',
      'c) Noble gases have only dispersion, which grows with size. Ne < Ar < Kr. || ΔHvap is the energy needed to pull molecules out of the liquid, where they attract each other, into the gas, where they are far apart. Stronger attractions mean a larger ΔHvap. Dispersion forces come from brief, uneven shifts in a molecule\'s electron cloud. A bigger molecule has more electrons, held more loosely, so its cloud is easier to distort (more polarizable) and the attraction is stronger. Noble gases are single nonpolar atoms, so dispersion is the only force they have.',
      'd) Hexane: dispersion only. {CH2Cl2}: dipole–dipole. {H2O}: H-bonding. {C6H14} < {CH2Cl2} < {H2O}. || Surface tension exists because molecules at the surface have fewer neighbors to attract than molecules inside the liquid, so making more surface costs energy. Stronger attractions mean higher surface tension. Polar molecules have permanent positive and negative ends that attract each other (dipole–dipole), on top of the dispersion that every molecule has. A hydrogen bond needs an H bonded to N, O or F. That H is strongly positive and very small, so it can get close to a lone pair on a neighboring molecule. This is the strongest of the three forces.'] },
  { slot: 9, pts: 8,
    prompt: 'Ethyl acetate and NaOH, taken in a 1:1 mole ratio, react in water:<div class="eq">{CH3COOC2H5} + {OH^-} → {CH3COO^-} + {C2H5OH}</div>The plot shows 1/[{OH^-}] against time. Find the reaction order and the rate constant.',
    figure: { kind: 'plot', x: { label: 'Time, min', min: 0, max: 10, ticks: [0, 2, 4, 6, 8, 10] },
      y: { label: '1/[OH^-]', min: 0, max: 100, ticks: [0, 20, 40, 60, 80, 100], fmt: 'int' },
      xs: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], m: 6.60, b: 20.0, eq: 'y = 6.60x + 20.0' },
    parts: [ch('Reaction order', ORDERS, 2, { inline: true }),
      num(6.60, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '6.60' }),
      ch('Units of k', ['M⁻¹·min⁻¹', 'min⁻¹', 'M·min⁻¹', 'M⁻¹·s⁻¹'], 0, { inline: true })],
    steps: [
      'The straight line is 1/[A] against t, which matches the second-order law 1/[A] = kt + 1/[A]₀. || In a second-order reaction the rate depends on [A]² (rate = k[A]²), so it slows down quickly as A is used up. Integrating that rate law gives 1/[A] = kt + 1/[A]₀, a straight line. Only one of the three plots ([A], ln[A] or 1/[A] against time) is a straight line for a given reaction, so the straight one identifies the order.',
      'For second order, k = slope = 6.60. || 1/[A] rises as [A] falls, so the slope is already positive and equals k with no sign change.',
      'The y-axis is in M⁻¹ and the x-axis in min, so k = 6.60 M⁻¹·min⁻¹. || Check with rate = k[A]²: M/min = k × M², so k is in M⁻¹·min⁻¹.'] },
  { slot: 10, pts: 8,
    prompt: 'The reaction {CH3Br(aq)} + {OH^-(aq)} → {CH3OH(aq)} + {Br^-(aq)} is first order in [{CH3Br}] and first order in [{OH^-}]. Write the rate law. Then find the factor by which the initial rate changes if [{CH3Br}] is tripled and [NaOH] is doubled.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[CH3Br]', '[OH^-]'], answer: [1, 1] },
      num(6, { label: 'Rate changes by a factor of', tol: 0.01, show: '6', traps: [
        { v: 5, msg: 'You added the factors. Multiply them: 3 × 2 = 6.' },
        { v: 3, msg: 'NaOH supplies {OH^-}, so doubling [NaOH] doubles [{OH^-}] too. Factor = 3 × 2 = 6.' }] })],
    steps: [
      'A rate law shows how the rate depends on each concentration. || The orders have to be measured, because most reactions happen in several steps and only the steps up to the slow one affect the rate. The balanced equation shows only the overall change, so its coefficients are not the orders.',
      'Rate = k[{CH3Br}][{OH^-}]. || First order in each means the slow step is one {CH3Br} meeting one {OH^-}, so the rate follows each concentration directly.',
      'NaOH is a strong base, so doubling it doubles [{OH^-}]. || A strong base is fully split into ions in water, so [{OH^-}] equals [NaOH]. {Na^+} is a spectator and is not in the rate law.',
      'Factor = (3)¹ × (2)¹ = 6. || Each change is raised to its own order, and the factors are multiplied because the concentrations are multiplied in the rate law. k stays the same: it changes only with temperature or a catalyst.'] },
  { slot: 11, pts: 10,
    prompt: 'When heated, azomethane decomposes in a first-order reaction:<div class="eq">{CH3N=NCH3(g)} → {C2H6(g)} + {N2(g)}    k = 2.90 × 10⁻⁴ s⁻¹</div>a) Find the half-life in minutes. b) The starting concentration of azomethane is 0.0640 M. Find its concentration after 75.0 min.',
    parts: [num(39.8, { label: 'a) Half-life t½', unit: 'min', sf: 3, show: '39.8 min', traps: [
        { v: 2390, msg: 'That is the half-life in seconds. k is in s⁻¹, so divide by 60 to get minutes.' },
        { v: 17.3, msg: 'You used log 2 (0.301) instead of ln 2 (0.693). First-order equations use the natural log.' }] }),
      num(0.0174, { label: 'b) [azomethane] after 75.0 min', unit: 'M', sf: 3, show: '0.0174 M', traps: [
        { v: 0.0626, msg: 'You put t = 75.0 into k·t with k in s⁻¹. Convert the time to seconds first: 75.0 min = 4500 s.' },
        { v: 0.0160, msg: 'You took 75.0 min as two half-lives. 75.0 ÷ 39.8 is only 1.88 half-lives, so use ln([A] ÷ [A]₀) = −kt.' }] })],
    steps: [
      'First order: t½ = ln 2 ÷ k = 0.693 ÷ k. || In a first-order reaction the rate is proportional to [A], so the same fraction reacts in each equal time interval. That is why the half-life does not depend on how much you start with.',
      'a) t½ = 0.693 ÷ (2.90 × 10⁻⁴ s⁻¹) = 2390 s. In minutes: 2390 ÷ 60 = 39.8 min. || k carries the time unit, here s⁻¹, so 0.693 ÷ k comes out in seconds. 60 s = 1 min.',
      'b) Integrated first-order law: ln([A] ÷ [A]₀) = −kt, with t = 75.0 × 60 = 4500 s. || k and t must use the same time unit so that k·t has no units, as an exponent must.',
      'k·t = (2.90 × 10⁻⁴)(4500) = 1.305. [A] ÷ [A]₀ = e^(−1.305) = 0.2712. || This fraction is between ½ (one half-life) and ¼ (two half-lives), which fits 1.88 half-lives.',
      '[A] = 0.2712 × 0.0640 M = 0.0174 M. || The fraction left times the starting concentration gives what remains. The rest has broken down into {C2H6} and {N2}.'] },
  energyQ({ R: 30, TS1: 150, I: 10, TS2: 90, P: 60 }, { therm: 1, small: 1, large: 3, ts: 0, steps: [
    '{2D} sits above {2A} + B, so the overall reaction is endothermic. || The overall ΔH depends only on the first and last levels, not on the hills between. The products hold more energy than the reactants, so the reaction absorbs heat.',
    'Barriers in diagram units: k₁ = 150 − 30 = 120, k₋₁ = 150 − 10 = 140, k₂ = 90 − 10 = 80, k₋₂ = 90 − 60 = 30. || Each barrier is an activation energy Ea: the energy the molecules need to reach the transition state, where old bonds are partly broken and new ones partly formed. A forward step climbs from the valley on the left of its peak, and a reverse step climbs from the valley on the right.',
    'Biggest barrier → smallest k: k₋₁. Smallest barrier → largest k: k₋₂. || This follows from the Arrhenius equation, k = A·e^(−Ea/RT): the higher the barrier, the smaller the fraction of collisions with enough energy to cross it. All steps have the same A, so the barriers alone decide the order of the k values.',
    'TS₁ is the highest point, and the 120 climb to it from {2A} + B is bigger than the 80 climb from B + C to TS₂. TS₁ controls the rate. || The slowest part of the path limits the overall rate, like the narrowest part of a funnel. What counts is the biggest climb the reaction has to make from the lowest point it has reached so far, because that is where the molecules collect.'] }),
] },

/* ================= PRACTICE SET P2 ================= */
{ id: 'P2', code: 'P2', title: 'Topic practice', questions: [
  { slot: 1, pts: 8,
    prompt: 'Write the balanced formation reaction for {NaHCO3(s)}. Show the state of every chemical. The standard state of carbon is graphite, C(s).',
    parts: [{ type: 'formation', product: '{NaHCO3(s)}', rows: [
      { el: 'Na', options: ['Na(s)', 'Na(g)', '{Na^+(aq)}'], answer: 0, coef: 1 },
      { el: 'H', options: H_OPTS, answer: 0, coef: 1 / 2 },
      { el: 'C', options: ['C(s)', 'C(g)', 'CO(g)'], answer: 0, coef: 1 },
      { el: 'O', options: O_OPTS, answer: 0, coef: 3 / 2 }] }],
    steps: [
      'A formation reaction makes exactly 1 mol of one compound from its elements, each in its standard state: the most stable form at 25 °C and 1 atm. || Starting every compound from the same point is what lets ΔH°f values be compared and combined.',
      'Count atoms in {NaHCO3}: Na = 1, H = 1, C = 1, O = 3. || Atoms are conserved, so every atom in the product must be supplied by an element on the left. This count fixes the whole equation.',
      'Standard states: Na(s), {H2(g)}, C(s, graphite), {O2(g)}. || Sodium is a solid metal. Carbon\'s most stable form is graphite, a solid network of atoms, so it is written C(s) with no subscript. Hydrogen and oxygen are two-atom gases. CO(g) is a compound, so it can never be a reactant in a formation reaction.',
      'Coefficients: Na = 1, {H2} = 1 ÷ 2 = ½, C = 1, {O2} = 3 ÷ 2 = 3/2. || The compound\'s coefficient is fixed at 1, so the elements take whatever numbers balance it. A fraction is fine because it means a fraction of a mole, not a piece of a molecule.',
      'Answer: Na(s) + ½ {H2(g)} + C(s) + 3/2 {O2(g)} → {NaHCO3(s)}. || Check it: the atoms on the left add up to the formula, every element is in its standard state, and exactly 1 mol of product forms.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that produces 25.00 g of CaO(s).<div class="eq">{CaCO3(s)} → CaO(s) + {CO2(g)}    ΔH°rxn = +178.3 kJ</div><p class="data">Molar masses: Ca = 40.078, O = 15.999 g/mol</p>',
    parts: [num(79.49, { label: 'Enthalpy change', signed: true, unit: 'kJ', tol: 0.015, sf: 4, show: '+79.49 kJ', traps: [
      { v: 4458, msg: 'You multiplied grams by kJ. Convert 25.00 g of CaO to moles first.' },
      { v: 400, msg: 'You divided the heat by the moles. Multiply instead: mol × kJ per mol.' }] })],
    steps: [
      'ΔH°rxn belongs to the equation exactly as written: it is the heat for the number of moles shown by the coefficients. || Heat is an extensive quantity, so it scales with how much reacts. The plan is to find the moles that react and scale the heat to match.',
      'Molar mass of CaO = 40.078 + 15.999 = 56.077 g/mol. Moles = 25.00 ÷ 56.077 = 0.4458 mol. || Convert to moles first because the equation counts particles, not grams.',
      'The +178.3 kJ is for 1 mol CaO. || The coefficient is the link between one run of the equation as written and moles of this substance.',
      'ΔH = 0.4458 mol × (+178.3 kJ ÷ 1 mol) = +79.49 kJ. The sign stays positive because the reaction is endothermic. || Breaking the bonds in the reactants takes more energy than forming the products gives back, so the system absorbs heat.'] },
  { slot: 3, pts: 8,
    prompt: 'Use the data table to calculate ΔH°rxn, in kJ, for the combustion of carbon disulfide<div class="eq">{CS2(l)} + {3O2(g)} → {CO2(g)} + {2SO2(g)}</div>',
    data: [['{CS2(l)}', '+89.0'], ['{O2(g)}', '0'], ['{CO2(g)}', '−393.5'], ['{SO2(g)}', '−296.8']],
    parts: [num(-1076.1, { label: 'ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '−1076.1 kJ', traps: [
      { v: -779.3, msg: 'You left out the coefficients. {SO2} has a coefficient of 2.' },
      { v: -898.1, msg: 'You added the reactant term instead of subtracting it. ΔH°rxn = products − reactants, and ΔH°f({CS2}) is positive.' }] })],
    steps: [
      'Enthalpy is a state function: ΔH depends only on where the reaction starts and ends, not on the path (Hess\'s law). || So picture two stages. First take the reactants apart into their elements, which is the reverse of forming them: −Σ n·ΔH°f(reactants). Then build the products from those elements: +Σ n·ΔH°f(products). Adding the stages gives products − reactants.',
      'Products: −393.5 + 2(−296.8) = −393.5 − 593.6 = −987.1 kJ. || Each ΔH°f is the heat per mole of that substance, so it is multiplied by the coefficient to match the moles in the equation.',
      'Reactants: +89.0 + 3(0) = +89.0 kJ. Watch the sign: {CS2} has a positive ΔH°f. || A positive ΔH°f means the compound is higher in enthalpy than its elements, so forming it absorbs heat. An element in its standard state has ΔH°f = 0: it is the starting point of the scale, and forming an element from itself changes nothing.',
      'ΔH°rxn = −987.1 − (+89.0) = −1076.1 kJ. || The result is negative: the products are lower in enthalpy than the reactants, so the difference leaves as heat (exothermic).'] },
  { slot: 4, pts: 10,
    prompt: 'A gas in a cylinder with a movable piston absorbs 825 J of heat and expands from 2.50 L to 6.80 L against a constant external pressure of 1.40 atm. Find the work done, in J, and the change in internal energy ΔE of the gas, in J.<p class="data">1 L·atm = 101.3 J</p>',
    parts: [num(-610, { label: 'a) Work w', signed: true, unit: 'J', sf: [2, 3], show: '−610 J', traps: [
        { v: 6.02, msg: 'That is the work in L·atm. Multiply by 101.3 J per L·atm to get joules.' }] }),
      num(215, { label: 'b) ΔE of the gas', signed: true, unit: 'J', sf: 3, show: '+215 J', traps: [
        { v: 1435, msg: 'You added the work as positive. The gas expands, so it does work on the surroundings and w is negative: ΔE = 825 + (−610).' },
        { v: 831, msg: 'You added the work in L·atm to the heat in J. Convert w to joules first.' }] }),
      ch('c) The internal energy of the gas', ['Increases', 'Decreases', 'Does not change'], 0, { inline: true })],
    steps: [
      'Work against a constant outside pressure: w = −P·ΔV. ΔV = 6.80 − 2.50 = 4.30 L. || As the gas expands it pushes the piston and the air outside back, so it uses some of its energy to do that work. The minus sign makes w negative whenever the system expands (ΔV > 0), because energy leaves the system.',
      'a) w = −(1.40 atm)(4.30 L) = −6.02 L·atm. × 101.3 J/(L·atm) = −610 J. || Pressure × volume has units of energy. 1 L·atm is the work of pushing back 1 atm by 1 L, which is 101.3 J.',
      'q = +825 J. || The gas absorbs heat from the surroundings, so heat enters the system and q is positive.',
      'b) ΔE = q + w = 825 + (−610) = +215 J. || This is the first law of thermodynamics: energy is conserved. The gas gains 825 J as heat but spends 610 J pushing the piston, so its internal energy rises by the difference.',
      'c) ΔE > 0, so the internal energy increases. || More energy came in as heat than went out as work. If the work had been larger than the heat, ΔE would be negative.'] },
  { slot: 5, pts: 8,
    prompt: 'Calculate the mass, in grams, of a 250. mL sample of {H2(g)} and Ar(g) at 50 °C and 1.10 atm total pressure. The partial pressure of {H2(g)} is 0.330 atm.<p class="data">Molar masses: {H2} = 2.016, Ar = 39.95 g/mol</p>',
    parts: [num(0.296, { label: 'Mass of the sample', unit: 'g', tol: 0.015, sf: 3, show: '0.296 g', traps: [
      { v: 296, msg: 'You used 250 L. Convert 250. mL to 0.250 L.' },
      { v: 1.92, msg: 'You used 50 for T. The ideal gas law needs kelvin: 50 + 273.15 = 323.15 K.' },
      { v: 0.139, msg: 'You swapped the mole fractions. {H2} is 0.330 ÷ 1.10 = 0.300 of the moles.' }] })],
    steps: [
      'In an ideal gas the particles are far apart and do not attract each other, so each gas behaves as if it were alone in the container. || That is why PV = nRT counts the moles of all the gases together, whatever they are.',
      'Total moles: n = (1.10 atm)(0.250 L) ÷ (0.082057 × 323.15 K) = 0.01037 mol. || The total pressure gives the total moles. R = 0.082057 L·atm/(mol·K) fixes the units as L, atm and K. Kelvin is needed because gas pressure is proportional to the absolute temperature, and the Celsius scale puts its zero in the wrong place. The volume has to be in liters too, so mL is divided by 1000.',
      'χ({H2}) = 0.330 ÷ 1.10 = 0.300 and χ(Ar) = 0.700. So n({H2}) = 0.003111 mol and n(Ar) = 0.007260 mol. || This is Dalton\'s law: every mole of gas adds the same pressure, so a gas\'s share of the pressure equals its share of the moles (its mole fraction χ). The mole fractions add up to 1, which gives the second gas.',
      'Mass = 0.003111 × 2.016 + 0.007260 × 39.95 = 0.0063 + 0.2900 = 0.296 g. || Moles count particles, but particles of different gases have different masses, so each gas is multiplied by its own molar mass before adding.'] },
  { slot: 6, pts: 8,
    prompt: 'Oxygen made by heating {KClO3(s)} is collected over water. The wet gas fills 248 mL at 24.0 °C, and the total pressure is 758.0 mmHg. Find the partial pressure of {O2}, in mmHg, and the mass of {O2} collected, in grams.<p class="data">P(H2O) at 24.0 °C = 22.4 mmHg. {O2} = 32.00 g/mol. 1 atm = 760 mmHg. R = 0.082057 L·atm/(mol·K)</p>',
    parts: [num(735.6, { label: 'a) P({O2})', unit: 'mmHg', tol: 0.005, dp: 1, show: '735.6 mmHg', traps: [
        { v: 780.4, msg: 'You added the water vapor pressure. The total pressure includes the water vapor, so subtract it: 758.0 − 22.4.' }] }),
      num(0.315, { label: 'b) Mass of {O2}', unit: 'g', tol: 0.01, sf: 3, show: '0.315 g', traps: [
        { v: 0.325, msg: 'You used the total pressure. Part of it is water vapor; only P({O2}) = 735.6 mmHg counts the {O2} molecules.' },
        { v: 3.90, msg: 'You used 24.0 for T. The ideal gas law needs kelvin: 24.0 + 273.15 = 297.15 K.' }] })],
    steps: [
      'The gas in the bottle is a mixture of {O2} and water vapor: P(total) = P({O2}) + P({H2O}). || The gas bubbles up through water, and water evaporates into it until the vapor reaches the vapor pressure of water at that temperature. By Dalton\'s law, each gas in a mixture adds its own partial pressure.',
      'a) P({O2}) = 758.0 − 22.4 = 735.6 mmHg. || P({H2O}) depends only on the temperature, so it is read from a table and subtracted. What is left is the pressure of the dry {O2}.',
      'Convert: P = 735.6 ÷ 760 = 0.9679 atm, V = 248 mL = 0.248 L, T = 24.0 + 273.15 = 297.15 K. || These match the units of R = 0.082057 L·atm/(mol·K).',
      'n({O2}) = PV ÷ RT = (0.9679)(0.248) ÷ (0.082057 × 297.15) = 9.84 × 10⁻³ mol. || PV = nRT is used with the partial pressure, because each gas behaves as if it filled the whole volume on its own.',
      'b) Mass = 9.84 × 10⁻³ mol × 32.00 g/mol = 0.315 g. || Moles times molar mass gives grams. Three significant figures, as in 248 mL.'] },
  { slot: 7, pts: 8,
    prompt: 'a) Which intermolecular forces act between molecules of diethyl ether, {CH3CH2OCH2CH3}?<br>b) Diethyl ether has a vapor pressure of 442 torr at 20.0 °C, and its ΔHvap = 27.1 kJ/mol. Use the Clausius–Clapeyron equation to find its vapor pressure, in torr, at 30.0 °C.<div class="eq">ln(P₂ ÷ P₁) = −(ΔHvap ÷ R)·(1/T₂ − 1/T₁)    R = 8.314 J/(mol·K)</div>',
    parts: [ch('a) Forces between diethyl ether molecules', ['Dispersion only', 'Dispersion and dipole–dipole', 'Dispersion, dipole–dipole and hydrogen bonding', 'Ion–dipole'], 1),
      num(638, { label: 'b) Vapor pressure of diethyl ether at 30.0 °C', unit: 'torr', sf: 3, show: '638 torr', traps: [
        { v: 306, msg: 'You swapped T₁ and T₂, so the vapor pressure fell on heating. A warmer liquid always has a higher vapor pressure.' },
        { v: 1029, msg: 'You used log instead of ln. The Clausius–Clapeyron equation uses the natural log, so undo it with eˣ.' }] })],
    steps: [
      'a) Every molecule has dispersion. The bent C–O–C group makes diethyl ether polar, so it has dipole–dipole forces. All its H atoms are on C, not on O, so it cannot hydrogen-bond with itself. || A hydrogen bond needs an H bonded directly to N, O or F. Ether has an O, but no O–H, so it has no strongly positive H to offer. That is why diethyl ether boils at only 35 °C while its isomer 1-butanol, which has an O–H, boils at 118 °C.',
      'b) T₁ = 20.0 + 273.15 = 293.15 K, P₁ = 442 torr. T₂ = 30.0 + 273.15 = 303.15 K. ΔHvap = 27,100 J/mol. || Kelvin is required because the equation is built on the factor e^(−ΔHvap/RT), which uses absolute temperature. ΔHvap must be in J/mol to match R in J/(mol·K).',
      '1/T₂ − 1/T₁ = 1/303.15 − 1/293.15 = −1.125 × 10⁻⁴ K⁻¹. ΔHvap ÷ R = 27,100 ÷ 8.314 = 3260 K. || T₂ is higher, so 1/T₂ is smaller and the difference is negative.',
      'ln(P₂ ÷ P₁) = −3260 × (−1.125 × 10⁻⁴) = +0.3668, so P₂ ÷ P₁ = e^0.3668 = 1.443. || A positive ln means P₂ is larger than P₁. Heating gives more molecules enough energy to escape the liquid, so the vapor pressure rises.',
      'P₂ = 1.443 × 442 torr = 638 torr. || Still below 760 torr, so ether has not yet reached its boiling point (35 °C) at 30.0 °C.'] },
  { slot: 8, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing boiling point', ['{Br2(l)}', '{F2(l)}', '{Cl2(l)}'], [1, 2, 0]),
      ord('b) Increasing viscosity', ['{HOCH2CH2OH(l)}', '{CH3CH2OH(l)}', '{HOCH2CH(OH)CH2OH(l)}'], [1, 0, 2]),
      ord('c) Increasing enthalpy of vaporization', ['{C5H12(l)}', '{C7H16(l)}', '{C3H8(l)}'], [2, 0, 1]),
      ord('d) Increasing surface tension', ['{CH3OH(l)}', '{CH3CHO(l)}', '{C2H6(l)}'], [2, 1, 0])],
    steps: [
      'a) The halogens are nonpolar, so dispersion is their only force, and it grows with size: {F2} (38 g/mol) < {Cl2} (71 g/mol) < {Br2} (160 g/mol). || Dispersion forces come from brief, uneven shifts in a molecule\'s electron cloud. A bigger molecule has more electrons, held more loosely, so its cloud is easier to distort (more polarizable) and the attraction is stronger. That is why {F2} and {Cl2} are gases at room temperature while {Br2} is a liquid.',
      'b) Ethanol has one O–H, ethylene glycol two, glycerol three. {CH3CH2OH} < {HOCH2CH2OH} < {HOCH2CH(OH)CH2OH}. || Viscosity is a liquid\'s resistance to flow. To flow, molecules must slide past each other, breaking and remaking their attractions. Each O–H group can hydrogen-bond, so more O–H groups tie each molecule more tightly to its neighbors, and the liquid flows more slowly. Glycerol is thick like syrup.',
      'c) Nonpolar alkanes: only dispersion, which grows with chain length. {C3H8} < {C5H12} < {C7H16}. || ΔHvap is the energy needed to pull molecules out of the liquid, where they attract each other, into the gas, where they are far apart. Stronger attractions mean a larger ΔHvap. Dispersion forces come from brief, uneven shifts in a molecule\'s electron cloud. A bigger molecule has more electrons, held more loosely, so its cloud is easier to distort (more polarizable) and the attraction is stronger. A longer chain also gives neighboring molecules more surface to touch.',
      'd) Ethane: dispersion only. Acetaldehyde: dipole–dipole. Methanol: H-bonding. {C2H6} < {CH3CHO} < {CH3OH}. || Surface tension exists because molecules at the surface have fewer neighbors to attract than molecules inside the liquid, so making more surface costs energy. Stronger attractions mean higher surface tension. Polar molecules have permanent positive and negative ends that attract each other (dipole–dipole), on top of the dispersion that every molecule has. A hydrogen bond needs an H bonded to N, O or F. That H is strongly positive and very small, so it can get close to a lone pair on a neighboring molecule. This is the strongest of the three forces.'] },
  { slot: 9, pts: 8,
    prompt: 'Chloroethane decomposes in the gas phase:<div class="eq">{C2H5Cl(g)} → {C2H4(g)} + HCl(g)</div>The plot shows ln[{C2H5Cl}] against time. Find the reaction order and the rate constant.',
    figure: { kind: 'plot', x: { label: 'Time, sec', min: 0, max: 1000, ticks: [0, 200, 400, 600, 800, 1000] },
      y: { label: 'ln[C2H5Cl]', min: -4.8, max: -2.8, ticks: [-4.8, -4.4, -4.0, -3.6, -3.2, -2.8], fmt: 'f1' },
      xs: [0, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000], m: -1.60e-3, b: -2.996, eq: 'y = −1.60E−03x − 2.996' },
    parts: [ch('Reaction order', ORDERS, 1, { inline: true }),
      num(1.60e-3, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '1.60 × 10⁻³' }),
      ch('Units of k', ['s⁻¹', 'M·s⁻¹', 'M⁻¹·s⁻¹', 'min⁻¹'], 0, { inline: true })],
    steps: [
      'The straight line is ln[A] against t, which matches the first-order law ln[A] = −kt + ln[A]₀. || In a first-order reaction the rate is proportional to [A] (rate = k[A]), so the same fraction of A reacts in every equal time interval. That is exponential decay, [A] = [A]₀e^(−kt), and taking ln of both sides gives a straight line. Only one of the three plots ([A], ln[A] or 1/[A] against time) is a straight line for a given reaction, so the straight one identifies the order.',
      'Slope = −k, so k = 1.60 × 10⁻³. || The line slopes down because A is being used up, but a rate constant is always positive, so k is the slope without its minus sign.',
      'ln has no units and the x-axis is in s, so k = 1.60 × 10⁻³ s⁻¹. || Check with rate = k[A]: M/s = k × M, so k is in 1/s.'] },
  { slot: 10, pts: 8,
    prompt: 'The reaction {2ClO2(aq)} + {2OH^-(aq)} → {ClO3^-(aq)} + {ClO2^-(aq)} + {H2O(l)} is second order in [{ClO2}] and first order in [{OH^-}]. Write the rate law. Then find the factor by which the initial rate changes if [{ClO2}] is tripled and [{OH^-}] is cut to one third.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[ClO2]', '[OH^-]'], answer: [2, 1] },
      num(3, { label: 'Rate changes by a factor of', tol: 0.01, show: '3', traps: [
        { v: 1, msg: '{ClO2} is second order, so tripling it gives 3² = 9, not 3. Factor = 9 × ⅓ = 3.' },
        { v: 9, msg: 'You squared the {ClO2} change but forgot that [{OH^-}] was cut to one third. Multiply by ⅓.' }] })],
    steps: [
      'A rate law shows how the rate depends on each concentration. || The orders have to be measured, because most reactions happen in several steps and only the steps up to the slow one affect the rate. The balanced equation shows only the overall change, so its coefficients are not the orders.',
      'Rate = k[{ClO2}]²[{OH^-}]. || The exponent 2 means the rate depends on [{ClO2}]², so any change in [{ClO2}] counts twice.',
      'Factor = (3)² × (⅓)¹ = 9 ÷ 3 = 3. || Each change is raised to its own order, and the factors are multiplied because the concentrations are multiplied in the rate law. k stays the same: it changes only with temperature or a catalyst.'] },
  { slot: 11, pts: 10,
    prompt: 'The rate constant of a reaction is 1.35 × 10⁻⁴ s⁻¹ at 25.0 °C and 1.84 × 10⁻³ s⁻¹ at 55.0 °C. a) Find the activation energy Ea in kJ/mol. b) Find the rate constant at 40.0 °C.<div class="eq">ln(k₂ ÷ k₁) = −(Ea ÷ R)·(1/T₂ − 1/T₁)    R = 8.314 J/(mol·K)</div>',
    parts: [num(70.8, { label: 'a) Activation energy Ea', unit: 'kJ/mol', sf: 3, show: '70.8 kJ/mol', traps: [
        { v: 0.995, msg: 'You used °C. The Arrhenius equation needs kelvin: 25.0 °C = 298.15 K and 55.0 °C = 328.15 K.' },
        { v: 30.8, msg: 'You used log instead of ln. The Arrhenius equation uses the natural log.' },
        { v: 0.699, msg: 'You used R = 0.08206 L·atm/(mol·K). For energy in joules use R = 8.314 J/(mol·K).' }] }),
      num(5.31e-4, { label: 'b) k at 40.0 °C', unit: 's⁻¹', sf: 3, show: '5.31 × 10⁻⁴ s⁻¹', traps: [
        { v: 3.43e-5, msg: 'Your k went down on heating, so the sign in the exponent is flipped. At 40.0 °C, k must lie between the values at 25.0 °C and 55.0 °C.' }] })],
    steps: [
      'Arrhenius, two points: ln(k₂ ÷ k₁) = −(Ea ÷ R)(1/T₂ − 1/T₁). T₁ = 298.15 K, T₂ = 328.15 K. || k = A·e^(−Ea/RT): only collisions with at least Ea of energy react, and the fraction of such collisions grows quickly with temperature. Dividing the equation at two temperatures cancels A.',
      'ln(k₂ ÷ k₁) = ln(1.84 × 10⁻³ ÷ 1.35 × 10⁻⁴) = ln(13.63) = 2.612. 1/T₂ − 1/T₁ = 1/328.15 − 1/298.15 = −3.066 × 10⁻⁴ K⁻¹. || Kelvin is needed because the exponent uses absolute temperature.',
      'a) Ea = −R × 2.612 ÷ (−3.066 × 10⁻⁴) = 8.314 × 8519 = 7.08 × 10⁴ J/mol = 70.8 kJ/mol. || Ea is always positive. A large Ea means k is very sensitive to temperature: here a 30 °C rise makes the reaction about 14 times faster.',
      'b) Use point 1 and T₃ = 40.0 + 273.15 = 313.15 K: ln(k₃ ÷ k₁) = −(70,830 ÷ 8.314)(1/313.15 − 1/298.15) = −8519 × (−1.607 × 10⁻⁴) = 1.369. || The same equation works between any two temperatures, now with the Ea just found.',
      'k₃ = 1.35 × 10⁻⁴ × e^1.369 = 1.35 × 10⁻⁴ × 3.930 = 5.31 × 10⁻⁴ s⁻¹. || Check: 40.0 °C lies between 25.0 and 55.0 °C, and k₃ lies between the two given k values.'] },
  energyQ({ R: 80, TS1: 160, I: 0, TS2: 130, P: 70 }, { therm: 0, small: 1, large: 3, ts: 1, steps: [
    '{2D} sits just below {2A} + B, so the overall reaction is exothermic. || The overall ΔH depends only on the first and last levels, not on the hills between. The products hold less energy than the reactants, and the difference leaves as heat.',
    'Barriers in diagram units: k₁ = 160 − 80 = 80, k₋₁ = 160 − 0 = 160, k₂ = 130 − 0 = 130, k₋₂ = 130 − 70 = 60. || Each barrier is an activation energy Ea: the energy the molecules need to reach the transition state, where old bonds are partly broken and new ones partly formed. A forward step climbs from the valley on the left of its peak, and a reverse step climbs from the valley on the right.',
    'Biggest barrier → smallest k: k₋₁. Smallest barrier → largest k: k₋₂. || This follows from the Arrhenius equation, k = A·e^(−Ea/RT): the higher the barrier, the smaller the fraction of collisions with enough energy to cross it. All steps have the same A, so the barriers alone decide the order of the k values.',
    'B + C is a deep valley. Climbing out of it to TS₂ takes 130, more than the 80 climb to TS₁, so TS₂ controls the rate even though TS₁ is drawn higher. || The slowest part of the path limits the overall rate, like the narrowest part of a funnel. What counts is the biggest climb the reaction has to make from the lowest point it has reached so far, because that is where the molecules collect.'] }),
] },

/* ================= PRACTICE SET P3 ================= */
{ id: 'P3', code: 'P3', title: 'Topic practice', questions: [
  { slot: 1, pts: 8,
    prompt: 'Write the balanced formation reaction for {NaH2PO4(s)}. Show the state of every chemical. The standard state of phosphorus is white phosphorus, {P4(s)}.',
    parts: [{ type: 'formation', product: '{NaH2PO4(s)}', rows: [
      { el: 'Na', options: ['Na(s)', 'Na(g)', '{Na^+(aq)}'], answer: 0, coef: 1 },
      { el: 'H', options: H_OPTS, answer: 0, coef: 1 },
      { el: 'P', options: ['{P4(s)}', 'P(s)', '{P4(g)}'], answer: 0, coef: 1 / 4 },
      { el: 'O', options: O_OPTS, answer: 0, coef: 2 }] }],
    steps: [
      'A formation reaction makes exactly 1 mol of one compound from its elements, each in its standard state: the most stable form at 25 °C and 1 atm. || Starting every compound from the same point is what lets ΔH°f values be compared and combined.',
      'Count atoms in {NaH2PO4}: Na = 1, H = 2, P = 1, O = 4. || Atoms are conserved, so every atom in the product must be supplied by an element on the left. This count fixes the whole equation.',
      'Standard states: Na(s), {H2(g)}, {P4(s)}, {O2(g)}. || Sodium is a solid metal. Hydrogen and oxygen are two-atom gases. Phosphorus atoms form three bonds each, which gives {P4} molecules, and white phosphorus is the reference form, so its coefficient is a fraction of 4.',
      'Coefficients: Na = 1, {H2} = 2 ÷ 2 = 1, {P4} = 1 ÷ 4 = ¼, {O2} = 4 ÷ 2 = 2. || The compound\'s coefficient is fixed at 1, so the elements take whatever numbers balance it. A fraction is fine because it means a fraction of a mole, not a piece of a molecule.',
      'Answer: Na(s) + {H2(g)} + ¼ {P4(s)} + {2O2(g)} → {NaH2PO4(s)}. || Check it: the atoms on the left add up to the formula, every element is in its standard state, and exactly 1 mol of product forms.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that produces 25.00 g of {O2(g)}.<div class="eq">{2H2O2(l)} → {2H2O(l)} + {O2(g)}    ΔH°rxn = −196.1 kJ</div><p class="data">Molar mass: {O2} = 32.00 g/mol</p>',
    parts: [num(-153.2, { label: 'Enthalpy change', signed: true, unit: 'kJ', sf: 4, show: '−153.2 kJ', traps: [
      { v: -76.6, msg: 'You divided by 2, the coefficient of {H2O2}. Only 1 mol {O2} forms per −196.1 kJ, so use the coefficient of {O2}: 1.' },
      { v: -4903, msg: 'You multiplied grams by kJ. Convert 25.00 g of {O2} to moles first.' }] })],
    steps: [
      'ΔH°rxn belongs to the equation exactly as written: it is the heat for the number of moles shown by the coefficients. || Heat is an extensive quantity, so it scales with how much reacts. The plan is to find the moles that react and scale the heat to match.',
      'Moles of {O2}: 25.00 g ÷ 32.00 g/mol = 0.7813 mol. || Convert to moles first because the equation counts particles, not grams.',
      'The −196.1 kJ is for 1 mol {O2}, the coefficient of the substance you have grams of. || The coefficient is the link between one run of the equation as written and moles of this substance.',
      'ΔH = 0.7813 mol × (−196.1 kJ ÷ 1 mol) = −153.2 kJ. || The answer is negative because the reaction is exothermic: forming the bonds in the products releases more energy than breaking the bonds in the reactants takes, so heat leaves the system.'] },
  { slot: 3, pts: 8,
    prompt: 'Use the data table to calculate ΔH°rxn, in kJ, for<div class="eq">{2SO3(g)} → {2SO2(g)} + {O2(g)}</div>',
    data: [['{SO3(g)}', '−395.7'], ['{SO2(g)}', '−296.8'], ['{O2(g)}', '0']],
    parts: [num(197.8, { label: 'ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '+197.8 kJ', traps: [
      { v: 98.9, msg: 'You left out the coefficients. Both {SO3} and {SO2} have a coefficient of 2.' }] })],
    steps: [
      'Enthalpy is a state function: ΔH depends only on where the reaction starts and ends, not on the path (Hess\'s law). || So picture two stages. First take the reactants apart into their elements, which is the reverse of forming them: −Σ n·ΔH°f(reactants). Then build the products from those elements: +Σ n·ΔH°f(products). Adding the stages gives products − reactants.',
      'Products: 2(−296.8) + 0 = −593.6 kJ. || Each ΔH°f is the heat per mole of that substance, so it is multiplied by the coefficient to match the moles in the equation. An element in its standard state has ΔH°f = 0: it is the starting point of the scale, and forming an element from itself changes nothing.',
      'Reactants: 2(−395.7) = −791.4 kJ.',
      'ΔH°rxn = −593.6 − (−791.4) = +197.8 kJ. || The result is positive: the products are higher in enthalpy than the reactants, so heat must be absorbed (endothermic). This is the reverse of the exothermic reaction {2SO2} + {O2} → {2SO3}. Reversing a reaction flips the sign of ΔH.'] },
  { slot: 4, pts: 10,
    prompt: 'In a coffee-cup calorimeter, 4.25 g of ammonium nitrate, {NH4NO3(s)}, dissolves in 60.0 g of water. The temperature of the solution falls from 24.60 °C to 19.38 °C. Find the heat q gained by the solution, in J, and ΔH for dissolving {NH4NO3}, in kJ/mol.<div class="eq">{NH4NO3(s)} → {NH4^+(aq)} + {NO3^-(aq)}</div><p class="data">Take the solution\'s mass as 64.25 g and its specific heat as 4.18 J/(g·°C). {NH4NO3} = 80.04 g/mol</p>',
    parts: [num(-1402, { label: 'a) q of the solution', signed: true, unit: 'J', sf: 3, show: '−1.40 × 10³ J', traps: [
        { v: 1310, msg: 'You used only the 60.0 g of water. The dissolved salt is part of the solution, so use 64.25 g.' }] }),
      num(26.4, { label: 'b) ΔH of solution', signed: true, unit: 'kJ/mol', sf: 3, show: '+26.4 kJ/mol', traps: [
        { v: 1.40, msg: 'That is the heat for 4.25 g, in kJ. ΔH is per mole: divide by the moles of {NH4NO3}, 0.05310 mol.' },
        { v: 24.7, msg: 'You used only the 60.0 g of water. Use the mass of the whole solution, 64.25 g.' },
        { v: 0.330, msg: 'You divided by grams. ΔH in kJ/mol needs moles: 4.25 g ÷ 80.04 g/mol = 0.05310 mol.' }] }),
      ch('c) Dissolving {NH4NO3} is', THERM, 1, { inline: true })],
    steps: [
      'ΔT = 19.38 − 24.60 = −5.22 °C. || ΔT is always final minus initial. The solution got colder, so ΔT is negative.',
      'a) q(solution) = m·Cs·ΔT = (64.25 g)(4.18 J/(g·°C))(−5.22 °C) = −1.40 × 10³ J. || The specific heat is the energy needed to warm 1 g by 1 °C. The solution lost heat, so its q is negative.',
      'q(rxn) = −q(solution) = +1.40 × 10³ J. || A coffee cup is insulated, so no heat leaves the cup. The heat the solution lost went into the dissolving salt: what one part gains, the other loses.',
      'Moles of {NH4NO3} = 4.25 ÷ 80.04 = 0.05310 mol. || ΔH is reported per mole so it does not depend on how much salt was used.',
      'b) ΔH = +1402 J ÷ 0.05310 mol = +2.64 × 10⁴ J/mol = +26.4 kJ/mol. || The cup is open to the air, so the pressure is constant and the heat measured is ΔH.',
      'c) ΔH > 0: dissolving {NH4NO3} is endothermic. || Pulling the ions out of the crystal takes more energy than the water gives back when it surrounds them, so the process draws heat from the water. This is how instant cold packs work.'] },
  { slot: 5, pts: 8,
    prompt: 'Calculate the mass, in grams, of 12.0 L of a mixture of {SO2(g)} and {O2(g)} at 100 °C and 2.00 atm total pressure. The partial pressure of {SO2(g)} is 0.50 atm.<p class="data">Molar masses: {SO2} = 64.07, {O2} = 32.00 g/mol</p>',
    parts: [num(31.4, { label: 'Mass of the mixture', unit: 'g', tol: 0.015, sf: [2, 3], show: '31.4 g', traps: [
      { v: 117, msg: 'You used 100 for T. The ideal gas law needs kelvin: 100 + 273.15 = 373.15 K.' },
      { v: 43.9, msg: 'You swapped the mole fractions. {SO2} is 0.50 ÷ 2.00 = 0.25 of the moles, not {O2}.' }] })],
    steps: [
      'In an ideal gas the particles are far apart and do not attract each other, so each gas behaves as if it were alone in the container. || That is why PV = nRT counts the moles of all the gases together, whatever they are.',
      'Total moles: n = (2.00 atm)(12.0 L) ÷ (0.082057 × 373.15 K) = 0.7838 mol. || The total pressure gives the total moles. R = 0.082057 L·atm/(mol·K) fixes the units as L, atm and K. Kelvin is needed because gas pressure is proportional to the absolute temperature, and the Celsius scale puts its zero in the wrong place.',
      'χ({SO2}) = 0.50 ÷ 2.00 = 0.25 and χ({O2}) = 0.75. So n({SO2}) = 0.1960 mol and n({O2}) = 0.5879 mol. || This is Dalton\'s law: every mole of gas adds the same pressure, so a gas\'s share of the pressure equals its share of the moles (its mole fraction χ). The mole fractions add up to 1, which gives the second gas.',
      'Mass = 0.1960 × 64.07 + 0.5879 × 32.00 = 12.56 + 18.81 = 31.4 g. || Moles count particles, but particles of different gases have different masses, so each gas is multiplied by its own molar mass before adding.'] },
  { slot: 6, pts: 8,
    prompt: 'An unknown hydrocarbon gas has a density of 2.64 g/L at 27.0 °C and 1.12 atm. Find its molar mass, in g/mol, and identify the gas.<p class="data">R = 0.082057 L·atm/(mol·K)</p>',
    parts: [num(58.1, { label: 'a) Molar mass', unit: 'g/mol', sf: 3, show: '58.1 g/mol', traps: [
        { v: 5.22, msg: 'You used 27.0 for T. The ideal gas law needs kelvin: 27.0 + 273.15 = 300.15 K.' },
        { v: 0.0172, msg: 'You inverted the formula. M = d·R·T ÷ P, so density goes on top.' }] }),
      ch('b) The gas is', ['{C3H8} (44.10 g/mol)', '{C4H10} (58.12 g/mol)', '{C5H12} (72.15 g/mol)', '{C2H6} (30.07 g/mol)'], 1)],
    steps: [
      'Density of a gas: d = P·M ÷ (R·T), so M = d·R·T ÷ P. || From PV = nRT with n = mass ÷ M: mass ÷ V = P·M ÷ (R·T). Measuring the density of a gas is therefore a way to find its molar mass.',
      'T = 27.0 + 273.15 = 300.15 K. || Gas behavior depends on the absolute temperature, so °C must be converted.',
      'a) M = (2.64 g/L)(0.082057 L·atm/(mol·K))(300.15 K) ÷ 1.12 atm = 65.02 ÷ 1.12 = 58.1 g/mol. || L, atm and K all cancel, leaving g/mol. Three significant figures, as in 2.64 and 1.12.',
      'b) 58.1 g/mol matches butane, {C4H10} (58.12 g/mol). || Each hydrocarbon has its own molar mass, so the measured value picks out the gas.'] },
  { slot: 7, pts: 8,
    prompt: 'a) Which intermolecular forces act between molecules of benzene, {C6H6}?<br>b) Benzene has a vapor pressure of 75.0 torr at 20.0 °C, and it boils at 80.1 °C at 760 torr. Use the Clausius–Clapeyron equation to find its ΔHvap in kJ/mol.<div class="eq">ln(P₂ ÷ P₁) = −(ΔHvap ÷ R)·(1/T₂ − 1/T₁)    R = 8.314 J/(mol·K)</div>',
    parts: [ch('a) Forces between {C6H6} molecules', ['Dispersion only', 'Dispersion and dipole–dipole', 'Dispersion, dipole–dipole and hydrogen bonding', 'Ion–dipole'], 0),
      num(33.2, { label: 'b) ΔHvap of benzene', unit: 'kJ/mol', sf: 3, show: '33.2 kJ/mol', traps: [
        { v: 0.513, msg: 'You used °C. The Clausius–Clapeyron equation needs kelvin: 293.15 K and 353.25 K.' },
        { v: 14.4, msg: 'You used log instead of ln. The Clausius–Clapeyron equation uses the natural log.' }] })],
    steps: [
      'a) Benzene is a flat, symmetric ring of C and H. C–H bonds are nearly nonpolar, and the six of them point outward evenly and cancel. {C6H6} is nonpolar: dispersion only. || A molecule is polar only if its bond dipoles do not cancel. With no net dipole there are no dipole–dipole forces, and with no H on N, O or F there is no hydrogen bonding. Benzene is still a liquid at room temperature because its 42 electrons, spread over a large flat ring, give it fairly strong dispersion.',
      'b) Point 1: P₁ = 75.0 torr, T₁ = 20.0 + 273.15 = 293.15 K. Point 2: P₂ = 760 torr (the normal boiling point), T₂ = 80.1 + 273.15 = 353.25 K. || At the normal boiling point the vapor pressure equals 1 atm = 760 torr. The pressure unit cancels in the ratio, so torr can stay torr; the temperatures must be in kelvin.',
      'ln(P₂ ÷ P₁) = ln(760 ÷ 75.0) = ln(10.13) = 2.316. 1/T₂ − 1/T₁ = 1/353.25 − 1/293.15 = −5.804 × 10⁻⁴ K⁻¹. || T₂ is higher, so 1/T₂ is smaller and the difference is negative.',
      'ΔHvap = −R × ln(P₂ ÷ P₁) ÷ (1/T₂ − 1/T₁) = −8.314 × 2.316 ÷ (−5.804 × 10⁻⁴) = 3.32 × 10⁴ J/mol. || Rearranging the equation for ΔHvap. The two minus signs cancel, so ΔHvap is positive, as it must be: evaporating a liquid always takes energy.',
      'ΔHvap = 33.2 kJ/mol. || Divide by 1000 to go from J to kJ. A steep rise of vapor pressure with temperature means a large ΔHvap.'] },
  { slot: 8, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing boiling point', ['{NH3}', '{N2H4}', '{CH4}'], [2, 0, 1]),
      ord('b) Increasing vapor pressure', ['{CH3COCH3(l)}', '{C5H12(l)}', '{CH3CH2OH(l)}'], [2, 0, 1]),
      ord('c) Increasing enthalpy of vaporization', ['{NH3(l)}', '{PH3(l)}', '{AsH3(l)}'], [1, 2, 0]),
      ord('d) Increasing surface tension', ['{CH3CH2CH2OH(l)}', '{HOCH2CH2CH2OH(l)}', '{CH3CH2CH2CH3(l)}'], [2, 0, 1])],
    steps: [
      'a) {CH4}: dispersion only. {NH3}: one N with three N–H. {N2H4} (hydrazine, {H2N–NH2}): two N atoms, four N–H, and twice the mass. {CH4} < {NH3} < {N2H4}. || To boil, molecules must escape the attractions of their neighbors, so stronger attractions mean a higher boiling point. A hydrogen bond needs an H bonded to N, O or F; {CH4} has none. Hydrazine has more N–H groups and more electrons than {NH3}, so it has both more hydrogen bonds and more dispersion. It boils at 114 °C, while {NH3} boils at −33 °C.',
      'b) Ethanol hydrogen-bonds (lowest vapor pressure). Acetone is polar (C=O) but has no O–H. Pentane has dispersion only. {CH3CH2OH} < {CH3COCH3} < {C5H12}. || Vapor pressure is how much a liquid evaporates at a given temperature. Weaker attractions let more molecules escape, so the order is the reverse of the boiling-point order. Pentane (72 g/mol) is a little heavier than acetone (58 g/mol), but acetone\'s dipole–dipole attraction outweighs that small size difference.',
      'c) {PH3} and {AsH3} have no H-bonding, so dispersion decides and it grows with size: {PH3} < {AsH3}. {NH3} H-bonds and is above both. {PH3} < {AsH3} < {NH3}. || ΔHvap is the energy needed to pull molecules out of the liquid, where they attract each other, into the gas, where they are far apart. Stronger attractions mean a larger ΔHvap. Dispersion forces come from brief, uneven shifts in a molecule\'s electron cloud. A bigger molecule has more electrons, held more loosely, so its cloud is easier to distort (more polarizable) and the attraction is stronger. A hydrogen bond needs an H bonded to N, O or F. That H is strongly positive and very small, so it can get close to a lone pair on a neighboring molecule. This is the strongest of the three forces. P and As are not electronegative enough to form hydrogen bonds, so {NH3} is the exception to the size trend.',
      'd) Butane: dispersion only. 1-Propanol: one O–H. 1,3-Propanediol: two O–H, the most H-bonding. {CH3CH2CH2CH3} < {CH3CH2CH2OH} < {HOCH2CH2CH2OH}. || Surface tension exists because molecules at the surface have fewer neighbors to attract than molecules inside the liquid, so making more surface costs energy. Stronger attractions mean higher surface tension. A hydrogen bond needs an H bonded to N, O or F. That H is strongly positive and very small, so it can get close to a lone pair on a neighboring molecule. This is the strongest of the three forces. More O–H groups per molecule means more hydrogen bonds holding each molecule in the liquid.'] },
  { slot: 9, pts: 8,
    prompt: 'Acetone is iodinated in acidic water. With acetone and acid in large excess, only [{I2}] changes:<div class="eq">{CH3COCH3} + {I2} → {CH3COCH2I} + HI</div>The plot shows [{I2}] against time. Find the reaction order and the rate constant.',
    figure: { kind: 'plot', x: { label: 'Time, sec', min: 0, max: 400, ticks: [0, 100, 200, 300, 400] },
      y: { label: '[I2], M', min: 0, max: 2.5e-3, ticks: [0, 5e-4, 1e-3, 1.5e-3, 2e-3, 2.5e-3], fmt: 'sci' },
      xs: [0, 40, 80, 120, 160, 200, 240, 280, 320, 360, 400], m: -4.00e-6, b: 2.00e-3, eq: 'y = −4.00E−06x + 2.00E−03' },
    parts: [ch('Reaction order', ORDERS, 0, { inline: true }),
      num(4.00e-6, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '4.00 × 10⁻⁶' }),
      ch('Units of k', ['M·s⁻¹', 's⁻¹', 'M⁻¹·s⁻¹', 'M·min⁻¹'], 0, { inline: true })],
    steps: [
      'The straight line is [A] against t, which matches the zero-order law [A] = [A]₀ − kt. The rate does not depend on [{I2}]. || In a zero-order reaction the rate is constant (rate = k), so [A] falls by the same amount in every equal time interval. That is a straight line. Only one of the three plots ([A], ln[A] or 1/[A] against time) is a straight line for a given reaction, so the straight one identifies the order.',
      'Slope = −k, so k = 4.00 × 10⁻⁶. || The line slopes down because A is being used up, but a rate constant is always positive, so k is the slope without its minus sign.',
      'The y-axis is in M and the x-axis in s, so k = 4.00 × 10⁻⁶ M/s. || Check with rate = k: a rate is in M/s, so k is too.'] },
  { slot: 10, pts: 8,
    prompt: 'The reaction {IO3^-(aq)} + {5I^-(aq)} + {6H^+(aq)} → {3I2(aq)} + {3H2O(l)} is first order in [{IO3^-}], second order in [{I^-}] and second order in [{H^+}]. Write the rate law. Then find the factor by which the initial rate changes if [HI] is doubled and [{IO3^-}] stays the same.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[IO3^-]', '[I^-]', '[H^+]'], answer: [1, 2, 2] },
      num(16, { label: 'Rate changes by a factor of', tol: 0.01, show: '16', traps: [
        { v: 4, msg: 'Doubling HI doubles both [I⁻] and [H⁺], not just one of them. Factor = 2² × 2² = 16.' },
        { v: 8, msg: 'Both I⁻ and H⁺ are second order. Factor = 2² × 2² = 16.' }] })],
    steps: [
      'A rate law shows how the rate depends on each concentration. || The orders have to be measured, because most reactions happen in several steps and only the steps up to the slow one affect the rate. The balanced equation shows only the overall change, so its coefficients are not the orders.',
      'Rate = k[{IO3^-}][{I^-}]²[{H^+}]².',
      'HI is a strong acid, so doubling it doubles both [{I^-}] and [{H^+}]. || A strong acid is fully ionized, so each HI gives one {H^+} and one {I^-}. One compound controls two concentrations in the rate law.',
      'Factor = 1 (unchanged {IO3^-}) × 2² × 2² = 16. || Each change is raised to its own order, and the factors are multiplied because the concentrations are multiplied in the rate law. k stays the same: it changes only with temperature or a catalyst.'] },
  { slot: 11, pts: 10,
    prompt: 'Dinitrogen pentoxide decomposes:<div class="eq">{2N2O5(g)} → {4NO2(g)} + {O2(g)}</div>In one run, [{N2O5}] falls from 0.0750 M to 0.0510 M during the first 40.0 s. For this interval find a) the average rate of the reaction, b) the average rate at which {NO2} forms, and c) the concentration of {O2} formed, in M.',
    parts: [num(3.00e-4, { label: 'a) Average rate of reaction', unit: 'M/s', sf: 3, show: '3.00 × 10⁻⁴ M/s', traps: [
        { v: 6.00e-4, msg: 'That is the rate at which {N2O5} is used up. The rate of reaction divides by the coefficient: −(1/2)Δ[{N2O5}]/Δt.' },
        { v: 0.0240, msg: 'That is the change in [{N2O5}], not a rate. Divide by Δt = 40.0 s and by the coefficient 2.' }] }),
      num(1.20e-3, { label: 'b) Average rate of formation of {NO2}', unit: 'M/s', sf: 3, show: '1.20 × 10⁻³ M/s', traps: [
        { v: 6.00e-4, msg: '{NO2} and {N2O5} have different coefficients. 4 mol {NO2} form for every 2 mol {N2O5} used, so multiply by 4/2.' },
        { v: 3.00e-4, msg: 'You inverted the ratio. {NO2} forms faster than {N2O5} is used: multiply by 4/2, not 2/4.' }] }),
      num(0.0120, { label: 'c) [{O2}] formed in 40.0 s', unit: 'M', sf: 3, show: '0.0120 M', traps: [
        { v: 0.0240, msg: 'Only 1 {O2} forms for every 2 {N2O5}. Divide the 0.0240 M of {N2O5} used by 2.' },
        { v: 3.00e-4, msg: 'That is a rate in M/s. The question asks for the concentration formed over the whole 40.0 s.' }] })],
    steps: [
      'Δ[{N2O5}] = 0.0510 − 0.0750 = −0.0240 M over Δt = 40.0 s. || Reactants are used up, so their concentration change is negative.',
      'a) Rate = −(1/2)Δ[{N2O5}]/Δt = −(1/2)(−0.0240 M ÷ 40.0 s) = 3.00 × 10⁻⁴ M/s. || {N2O5} disappears twice as fast as the reaction runs once, because each run of the equation uses 2 {N2O5}. Dividing by the coefficient gives one rate that is the same whichever substance you watch. The minus sign makes the rate positive.',
      'b) Rate = (1/4)Δ[{NO2}]/Δt, so Δ[{NO2}]/Δt = 4 × 3.00 × 10⁻⁴ = 1.20 × 10⁻³ M/s. || Each run of the equation makes 4 {NO2}. Products are formed, so their changes are positive and need no minus sign.',
      'c) Δ[{O2}] = (1/2) × 0.0240 M = 0.0120 M. || The coefficients give the mole ratio: 1 {O2} forms for every 2 {N2O5} used, in the same volume. Check: 3.00 × 10⁻⁴ M/s × 40.0 s = 0.0120 M.'] },
  energyQ({ R: 50, TS1: 110, I: 20, TS2: 130, P: 50 }, { therm: 2, small: 2, large: 0, ts: 1, steps: [
    '{2D} sits at the same level as {2A} + B, so the overall reaction is thermoneutral. || The overall ΔH depends only on the first and last levels, not on the hills between. With equal levels, no net heat is released or absorbed.',
    'Barriers in diagram units: k₁ = 110 − 50 = 60, k₋₁ = 110 − 20 = 90, k₂ = 130 − 20 = 110, k₋₂ = 130 − 50 = 80. || Each barrier is an activation energy Ea: the energy the molecules need to reach the transition state, where old bonds are partly broken and new ones partly formed. A forward step climbs from the valley on the left of its peak, and a reverse step climbs from the valley on the right.',
    'Biggest barrier → smallest k: k₂. Smallest barrier → largest k: k₁. || This follows from the Arrhenius equation, k = A·e^(−Ea/RT): the higher the barrier, the smaller the fraction of collisions with enough energy to cross it. All steps have the same A, so the barriers alone decide the order of the k values.',
    'TS₂ is the highest point, and the 110 climb to it from the B + C valley is the biggest climb on the path. TS₂ controls the rate. || The slowest part of the path limits the overall rate, like the narrowest part of a funnel. What counts is the biggest climb the reaction has to make from the lowest point it has reached so far, because that is where the molecules collect.'] }),
] },

/* ================= PRACTICE SET P4 ================= */
{ id: 'P4', code: 'P4', title: 'Topic practice', questions: [
  { slot: 1, pts: 8,
    prompt: 'Write the balanced formation reaction for {NH4Br(s)}. Show the state of every chemical.',
    parts: [{ type: 'formation', product: '{NH4Br(s)}', rows: [
      { el: 'N', options: N_OPTS, answer: 0, coef: 1 / 2 },
      { el: 'H', options: H_OPTS, answer: 0, coef: 2 },
      { el: 'Br', options: ['{Br2(l)}', '{Br2(g)}', 'Br(g)'], answer: 0, coef: 1 / 2 }] }],
    steps: [
      'A formation reaction makes exactly 1 mol of one compound from its elements, each in its standard state: the most stable form at 25 °C and 1 atm. || Starting every compound from the same point is what lets ΔH°f values be compared and combined.',
      'Count atoms in {NH4Br}: N = 1, H = 4, Br = 1. || Atoms are conserved, so every atom in the product must be supplied by an element on the left. This count fixes the whole equation.',
      'Standard states: {N2(g)}, {H2(g)}, {Br2(l)}. Bromine is a liquid at 25 °C, not a gas. || The halogens show how the state depends on the size of the molecule: {F2} and {Cl2} are gases, {Br2} is a liquid and {I2} is a solid, because bigger molecules have stronger dispersion forces. The standard state is whatever is stable at 25 °C and 1 atm.',
      'Coefficients: {N2} = 1 ÷ 2 = ½, {H2} = 4 ÷ 2 = 2, {Br2} = 1 ÷ 2 = ½. || The compound\'s coefficient is fixed at 1, so the elements take whatever numbers balance it. A fraction is fine because it means a fraction of a mole, not a piece of a molecule.',
      'Answer: ½ {N2(g)} + {2H2(g)} + ½ {Br2(l)} → {NH4Br(s)}. || Check it: the atoms on the left add up to the formula, every element is in its standard state, and exactly 1 mol of product forms.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that produces 25.00 g of {CO2(g)}.<div class="eq">{2C2H2(g)} + {5O2(g)} → {4CO2(g)} + {2H2O(l)}    ΔH°rxn = −2599.0 kJ</div><p class="data">Molar masses: C = 12.011, O = 15.999 g/mol</p>',
    parts: [num(-369.1, { label: 'Enthalpy change', signed: true, unit: 'kJ', sf: 4, show: '−369.1 kJ', traps: [
      { v: -1476, msg: 'The −2599.0 kJ is for 4 mol {CO2}. Divide by 4 to get the heat per mole of {CO2}.' },
      { v: -64975, msg: 'You multiplied grams by kJ. Convert 25.00 g of {CO2} to moles first.' }] })],
    steps: [
      'ΔH°rxn belongs to the equation exactly as written: it is the heat for the number of moles shown by the coefficients. || Heat is an extensive quantity, so it scales with how much reacts. The plan is to find the moles that react and scale the heat to match.',
      'Molar mass of {CO2} = 12.011 + 2(15.999) = 44.009 g/mol. Moles = 25.00 ÷ 44.009 = 0.5681 mol. || Convert to moles first because the equation counts particles, not grams.',
      'The −2599.0 kJ is for 4 mol {CO2}, which is −649.8 kJ per mol {CO2}. || The coefficient is the link between one run of the equation as written and moles of this substance.',
      'ΔH = 0.5681 mol × (−2599.0 kJ ÷ 4 mol) = −369.1 kJ. || The answer is negative because the reaction is exothermic: forming the bonds in the products releases more energy than breaking the bonds in the reactants takes, so heat leaves the system.'] },
  { slot: 3, pts: 8,
    prompt: 'Use the data table to calculate ΔH°rxn, in kJ, for the combustion of glucose<div class="eq">{C6H12O6(s)} + {6O2(g)} → {6CO2(g)} + {6H2O(l)}</div>',
    data: [['{C6H12O6(s)}', '−1273.3'], ['{O2(g)}', '0'], ['{CO2(g)}', '−393.5'], ['{H2O(l)}', '−285.8']],
    parts: [num(-2802.5, { label: 'ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '−2802.5 kJ', traps: [
      { v: 594.0, msg: 'You left out the coefficients. Multiply {CO2} and {H2O} by 6 first.' },
      { v: -5349.1, msg: 'You added the reactant term instead of subtracting it. ΔH°rxn = products − reactants.' }] })],
    steps: [
      'Enthalpy is a state function: ΔH depends only on where the reaction starts and ends, not on the path (Hess\'s law). || So picture two stages. First take the reactants apart into their elements, which is the reverse of forming them: −Σ n·ΔH°f(reactants). Then build the products from those elements: +Σ n·ΔH°f(products). Adding the stages gives products − reactants.',
      'Products: 6(−393.5) + 6(−285.8) = −2361.0 − 1714.8 = −4075.8 kJ. || Each ΔH°f is the heat per mole of that substance, so it is multiplied by the coefficient to match the moles in the equation.',
      'Reactants: −1273.3 + 6(0) = −1273.3 kJ. || An element in its standard state has ΔH°f = 0: it is the starting point of the scale, and forming an element from itself changes nothing.',
      'ΔH°rxn = −4075.8 − (−1273.3) = −2802.5 kJ. || The result is negative: the products are lower in enthalpy than the reactants, so the difference leaves as heat (exothermic). Combustion releases a lot of heat because the C=O bonds in {CO2} and the O–H bonds in {H2O} are much stronger than the bonds in the fuel and in {O2}.'] },
  { slot: 4, pts: 10,
    prompt: 'A 0.7500 g sample of naphthalene, {C10H8(s)}, is burned in excess {O2(g)} in a bomb calorimeter whose total heat capacity is 4.85 kJ/°C. The temperature rises from 21.86 °C to 28.08 °C. Find the heat absorbed by the calorimeter and ΔE for the combustion per mole of naphthalene.<div class="eq">{C10H8(s)} + {12O2(g)} → {10CO2(g)} + {4H2O(l)}</div><p class="data">Molar mass of {C10H8} = 128.17 g/mol</p>',
    parts: [num(30.2, { label: 'a) Heat absorbed by the calorimeter, q(cal)', unit: 'kJ', sf: 3, show: '30.2 kJ', traps: [
        { v: 136.2, msg: 'You multiplied by the final temperature. q = C·ΔT uses the change: 28.08 − 21.86 = 6.22 °C.' },
        { v: 30200, msg: 'The heat capacity is in kJ/°C, so C·ΔT is already in kJ. The answer is 30.2 kJ, not J.' }] }),
      num(-5160, { label: 'b) ΔE of combustion', signed: true, unit: 'kJ/mol', sf: 3, show: '−5.16 × 10³ kJ/mol', traps: [
        { v: -30.2, msg: 'That is the heat for 0.7500 g, not for 1 mol. Divide by the moles of naphthalene (0.005852 mol).' },
        { v: -40.2, msg: 'That is the heat per gram. Divide by the moles of naphthalene, not by its mass.' }] }),
      ch('c) The combustion of naphthalene is', THERM, 0, { inline: true })],
    steps: [
      'ΔT = 28.08 − 21.86 = 6.22 °C. || The calorimeter warms because the heat released by the burning sample stays inside the sealed steel bomb and the water around it. Only the change in temperature matters, not the starting value.',
      'a) q(cal) = C·ΔT = 4.85 kJ/°C × 6.22 °C = 30.2 kJ. || The heat capacity C is the heat needed to warm the whole calorimeter (bomb + water) by 1 °C, so it already includes the masses and specific heats. That is why q = C·ΔT is used instead of m·Cs·ΔT.',
      'q(rxn) = −q(cal) = −30.2 kJ. || Energy is conserved: every kJ the calorimeter gained came out of the reaction. The bomb is sealed and rigid, so the volume cannot change and no PV work is done (w = 0). Then ΔE = q + w = q: a bomb calorimeter measures ΔE directly.',
      'Moles of naphthalene = 0.7500 g ÷ 128.17 g/mol = 0.005852 mol. || ΔE is quoted per mole so it can be compared between fuels and used with any amount.',
      'b) ΔE = −30.17 kJ ÷ 0.005852 mol = −5.16 × 10³ kJ/mol. || The negative sign means energy leaves the system as heat. The answer has 3 sig figs, set by 4.85 and 6.22.',
      'c) ΔE < 0, so the combustion is exothermic. || Combustion is exothermic because the C=O bonds in {CO2} and the O–H bonds in {H2O} are stronger than the bonds broken in naphthalene and {O2}.'] },
  { slot: 5, pts: 8,
    prompt: 'Calculate the mass, in grams, of 8.00 L of a mixture of {N2(g)} and {O2(g)} at 20 °C and 1.00 atm total pressure. The partial pressure of {O2(g)} is 0.210 atm.<p class="data">Molar masses: {N2} = 28.01, {O2} = 32.00 g/mol</p>',
    parts: [num(9.59, { label: 'Mass of the mixture', unit: 'g', tol: 0.015, sf: 3, show: '9.59 g', traps: [
      { v: 141, msg: 'You used 20 for T. The ideal gas law needs kelvin: 20 + 273.15 = 293.15 K.' },
      { v: 10.36, msg: 'You swapped the mole fractions. {O2} is 0.210 ÷ 1.00 = 0.210 of the moles and {N2} is 0.790.' }] })],
    steps: [
      'In an ideal gas the particles are far apart and do not attract each other, so each gas behaves as if it were alone in the container. || That is why PV = nRT counts the moles of all the gases together, whatever they are.',
      'Total moles: n = (1.00 atm)(8.00 L) ÷ (0.082057 × 293.15 K) = 0.3326 mol. || The total pressure gives the total moles. R = 0.082057 L·atm/(mol·K) fixes the units as L, atm and K. Kelvin is needed because gas pressure is proportional to the absolute temperature, and the Celsius scale puts its zero in the wrong place.',
      'χ({O2}) = 0.210 ÷ 1.00 = 0.210 and χ({N2}) = 0.790. So n({O2}) = 0.06984 mol and n({N2}) = 0.2627 mol. || This is Dalton\'s law: every mole of gas adds the same pressure, so a gas\'s share of the pressure equals its share of the moles (its mole fraction χ). The mole fractions add up to 1, which gives the second gas.',
      'Mass = 0.06984 × 32.00 + 0.2627 × 28.01 = 2.23 + 7.36 = 9.59 g. || Moles count particles, but particles of different gases have different masses, so each gas is multiplied by its own molar mass before adding.'] },
  { slot: 6, pts: 8,
    prompt: 'A sample of {N2(g)} occupies 3.20 L at 20.0 °C and 0.985 atm. a) It is heated to 95.0 °C at constant pressure. Find the new volume. b) At 95.0 °C, the gas is then compressed to 1.60 L. Find its new pressure. The amount of gas does not change.',
    parts: [num(4.02, { label: 'a) Volume at 95.0 °C', unit: 'L', sf: 3, show: '4.02 L', traps: [
        { v: 15.2, msg: 'You used °C. Charles\'s law needs kelvin: 20.0 + 273.15 = 293.15 K and 95.0 + 273.15 = 368.15 K.' },
        { v: 2.55, msg: 'You inverted the temperature ratio. The gas is heated, so it must expand: V₂ = V₁ × T₂ ÷ T₁.' }] }),
      num(2.47, { label: 'b) Pressure after compression', unit: 'atm', sf: 3, show: '2.47 atm', traps: [
        { v: 0.392, msg: 'You inverted the volume ratio. The gas is squeezed into a smaller volume, so its pressure must go up: P₂ = P₁ × V₁ ÷ V₂.' },
        { v: 1.97, msg: 'You used the starting volume, 3.20 L. Before the compression the gas is at 95.0 °C, so V₁ is the 4.02 L from part a.' }] })],
    steps: [
      'Convert to kelvin: T₁ = 20.0 + 273.15 = 293.15 K, T₂ = 95.0 + 273.15 = 368.15 K. || At fixed pressure the volume of a gas is proportional to its absolute temperature. The Celsius scale puts its zero in the wrong place, so a ratio of °C values is meaningless.',
      'a) Charles\'s law: V₂ = V₁ × T₂ ÷ T₁ = 3.20 L × 368.15 ÷ 293.15 = 4.02 L. || Hotter molecules move faster and hit the walls harder. To keep the pressure the same, the gas spreads into a larger volume so the hits are less frequent.',
      'b) Boyle\'s law at fixed T: P₁V₁ = P₂V₂, with P₁ = 0.985 atm and V₁ = 4.02 L (the volume after heating). || Part a changed only V and T; the pressure is still 0.985 atm. Now n and T are fixed, so pressure and volume are inversely proportional.',
      'P₂ = 0.985 atm × 4.019 L ÷ 1.60 L = 2.47 atm. || Squeezing the same molecules into less space makes them hit each square centimeter of wall more often, so the pressure rises. Check: the volume shrank by a factor of 2.51, and the pressure rose by the same factor.'] },
  { slot: 7, pts: 8,
    prompt: 'Acetone, {CH3COCH3}, is a common solvent with a C=O group. Its vapor pressure is 229 torr at 25.0 °C, and ΔHvap = 31.3 kJ/mol. a) Which intermolecular forces act between acetone molecules in the liquid? b) Use the Clausius–Clapeyron equation to find the vapor pressure of acetone at 40.0 °C.',
    parts: [ch('a) Forces in pure liquid acetone', ['Dispersion only', 'Dispersion and dipole–dipole', 'Dispersion, dipole–dipole and hydrogen bonding', 'Ion–dipole'], 1),
      num(419, { label: 'b) Vapor pressure at 40.0 °C', unit: 'torr', sf: 3, show: '419 torr', traps: [
        { v: 125, msg: 'Your sign is flipped. Vapor pressure rises with temperature, so P₂ must be larger than 229 torr. Check the minus sign in ln(P₂ ÷ P₁) = −(ΔHvap ÷ R)(1/T₂ − 1/T₁).' },
        { v: 229.1, msg: 'You used ΔHvap in kJ/mol with R in J/(mol·K). Convert: 31.3 kJ/mol = 31300 J/mol.' },
        { v: 922, msg: 'You used 10^x instead of e^x. The Clausius–Clapeyron equation uses the natural log, so undo it with e^x.' }] })],
    steps: [
      'a) Acetone has a polar C=O bond, and nothing on the other side of the molecule cancels it, so it is a polar molecule: dispersion + dipole–dipole. || Every molecule has dispersion forces. A permanent dipole adds dipole–dipole attraction. Acetone has an O atom, but all its H atoms are bonded to C, not to O, so it cannot hydrogen-bond with itself.',
      'b) Convert to kelvin and J: T₁ = 298.15 K, T₂ = 313.15 K, ΔHvap = 31300 J/mol. || R = 8.314 J/(mol·K) is in joules, so ΔHvap must be in J/mol too. The equation needs absolute temperature, because the share of molecules energetic enough to escape depends on T in kelvin.',
      'ln(P₂ ÷ 229) = −(31300 ÷ 8.314)(1/313.15 − 1/298.15) = −(3765)(−1.607 × 10⁻⁴) = 0.6048. || 1/T₂ is smaller than 1/T₁, so the bracket is negative and the right side is positive: the vapor pressure goes up.',
      'P₂ = 229 torr × e^0.6048 = 229 × 1.831 = 419 torr. || At a higher temperature a larger fraction of molecules has enough energy to escape the liquid, so the vapor pressure rises. It rises exponentially, which is why a 15 °C increase nearly doubles it.'] },
  { slot: 8, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing boiling point', ['{C2H5OH(l)}', '{C3H8(l)}', '{CH3OCH3(l)}'], [1, 2, 0]),
      ord('b) Increasing vapor pressure at 25 °C', ['{C6H14(l)}', '{C8H18(l)}', '{C5H12(l)}'], [1, 0, 2]),
      ord('c) Increasing enthalpy of vaporization', ['{CH3OH(l)}', '{CH4(l)}', '{CH3F(l)}'], [1, 2, 0]),
      ord('d) Increasing surface tension', ['{CH3COCH3(l)}', '{C5H12(l)}', '{CH3COOH(l)}'], [1, 0, 2])],
    steps: [
      'a) The three have almost the same molar mass (44–46 g/mol). Propane: dispersion only. Dimethyl ether: dipole–dipole. Ethanol: H-bonding through O–H. {C3H8} < {CH3OCH3} < {C2H5OH}. || To boil, molecules must pull away from their neighbors, so stronger attractions mean a higher boiling point. With equal sizes, dispersion is about equal and the extra forces decide. Dimethyl ether has an O atom but no H bonded to it, so it cannot hydrogen-bond with itself; ethanol and dimethyl ether even have the same formula, {C2H6O}.',
      'b) All three are alkanes with dispersion only. Octane (114 g/mol) > hexane (86 g/mol) > pentane (72 g/mol) in dispersion. Vapor pressure is the reverse: {C8H18} < {C6H14} < {C5H12}. || Vapor pressure measures how easily molecules escape the liquid. Stronger attractions hold them back, so the strongest attractions give the lowest vapor pressure. Bigger molecules have more electrons, which are easier to distort into temporary dipoles, so dispersion grows with size.',
      'c) Methane: dispersion only. {CH3F}: dipole–dipole. Methanol: H-bonding. {CH4} < {CH3F} < {CH3OH}. || ΔHvap is the energy needed to pull molecules out of the liquid, where they attract each other, into the gas, where they are far apart. Stronger attractions mean a larger ΔHvap. Polar molecules have permanent positive and negative ends that attract each other (dipole–dipole), on top of the dispersion that every molecule has. A hydrogen bond needs an H bonded to N, O or F. That H is strongly positive and very small, so it can get close to a lone pair on a neighboring molecule. This is the strongest of the three forces. In {CH3F} the H atoms are bonded to C, not to F, so it cannot hydrogen-bond with itself.',
      'd) Pentane: dispersion only. Acetone: dipole–dipole. Acetic acid: H-bonding. {C5H12} < {CH3COCH3} < {CH3COOH}. || Surface tension exists because molecules at the surface have fewer neighbors to attract than molecules inside the liquid, so making more surface costs energy. Stronger attractions mean higher surface tension. Polar molecules have permanent positive and negative ends that attract each other (dipole–dipole), on top of the dispersion that every molecule has. A hydrogen bond needs an H bonded to N, O or F. That H is strongly positive and very small, so it can get close to a lone pair on a neighboring molecule. This is the strongest of the three forces.'] },
  { slot: 9, pts: 8,
    prompt: 'Dinitrogen pentoxide decomposes at 45 °C:<div class="eq">{2N2O5(g)} → {4NO2(g)} + {O2(g)}</div>The plot shows ln[{N2O5}] against time. Find the reaction order and the rate constant.',
    figure: { kind: 'plot', x: { label: 'Time, sec', min: 0, max: 2500, ticks: [0, 500, 1000, 1500, 2000, 2500] },
      y: { label: 'ln[N2O5]', min: -5.6, max: -3.6, ticks: [-5.6, -5.2, -4.8, -4.4, -4.0, -3.6], fmt: 'f1' },
      xs: [0, 250, 500, 750, 1000, 1250, 1500, 1750, 2000, 2250, 2500], m: -6.20e-4, b: -3.912, eq: 'y = −6.20E−04x − 3.912' },
    parts: [ch('Reaction order', ORDERS, 1, { inline: true }),
      num(6.20e-4, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '6.20 × 10⁻⁴' }),
      ch('Units of k', ['s⁻¹', 'M·s⁻¹', 'M⁻¹·s⁻¹', 'min⁻¹'], 0, { inline: true })],
    steps: [
      'The straight line is ln[A] against t, which matches the first-order law ln[A] = −kt + ln[A]₀. || In a first-order reaction the rate is proportional to [A] (rate = k[A]), so the same fraction of A reacts in every equal time interval. That is exponential decay, [A] = [A]₀e^(−kt), and taking ln of both sides gives a straight line. Only one of the three plots ([A], ln[A] or 1/[A] against time) is a straight line for a given reaction, so the straight one identifies the order.',
      'Slope = −k, so k = 6.20 × 10⁻⁴. || The line slopes down because A is being used up, but a rate constant is always positive, so k is the slope without its minus sign.',
      'ln has no units and the x-axis is in s, so k = 6.20 × 10⁻⁴ s⁻¹. || Check with rate = k[A]: M/s = k × M, so k is in 1/s.'] },
  { slot: 10, pts: 8,
    prompt: 'The reaction {(CH3)3CBr(aq)} + {OH^-(aq)} → {(CH3)3COH(aq)} + {Br^-(aq)} is first order in [{(CH3)3CBr}] and zero order in [{OH^-}]. Write the rate law. Then find the factor by which the initial rate changes if [{(CH3)3CBr}] is doubled and [NaOH] is tripled.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[(CH3)3CBr]', '[OH^-]'], answer: [1, 0] },
      num(2, { label: 'Rate changes by a factor of', tol: 0.01, show: '2', traps: [
        { v: 6, msg: '{OH^-} is zero order, so tripling it gives 3⁰ = 1. Factor = 2 × 1 = 2.' },
        { v: 5, msg: 'You added the factors. Multiply them, and remember 3⁰ = 1: 2 × 1 = 2.' }] })],
    steps: [
      'A rate law shows how the rate depends on each concentration. || The orders have to be measured, because most reactions happen in several steps and only the steps up to the slow one affect the rate. The balanced equation shows only the overall change, so its coefficients are not the orders.',
      'Rate = k[{(CH3)3CBr}]. The [{OH^-}]⁰ term equals 1, so it drops out. || Zero order in {OH^-} means {OH^-} is not part of the slow step. Here the slow step is {(CH3)3CBr} breaking apart on its own, and {OH^-} reacts only afterward, in a fast step.',
      'NaOH is a strong base, so tripling it triples [{OH^-}], but a zero-order species does not change the rate.',
      'Factor = (2)¹ × (3)⁰ = 2. || Each change is raised to its own order, and the factors are multiplied because the concentrations are multiplied in the rate law. k stays the same: it changes only with temperature or a catalyst.'] },
  { slot: 11, pts: 10,
    prompt: 'At 450 °C, dimethyl ether decomposes in a first-order reaction:<div class="eq">{CH3OCH3(g)} → {CH4(g)} + {H2(g)} + CO(g)    k = 3.20 × 10⁻⁴ s⁻¹</div>Find a) the half-life, b) the fraction of dimethyl ether left after 60.0 min and c) the time, in minutes, for 90.0% of the dimethyl ether to react.',
    parts: [num(2166, { label: 'a) Half-life', unit: 's', sf: 3, show: '2.17 × 10³ s', traps: [
        { v: 3125, msg: 'That is 1 ÷ k. For first order, t½ = ln 2 ÷ k = 0.693 ÷ k.' }] }),
      num(0.316, { label: 'b) Fraction left after 60.0 min', unit: '', sf: 3, show: '0.316', traps: [
        { v: 0.981, msg: 'k is in s⁻¹, so t must be in seconds: 60.0 min × 60 = 3600 s.' },
        { v: 0.684, msg: 'That is the fraction that has reacted. The fraction left is [A] ÷ [A]₀ = e^(−kt).' }] }),
      num(120, { label: 'c) Time for 90.0% to react', unit: 'min', sf: 3, show: '120. min', traps: [
        { v: 5.49, msg: 'You used 0.900 as the fraction left. If 90.0% reacts, 10.0% is left: [A] ÷ [A]₀ = 0.100.' },
        { v: 7196, msg: 'That is the time in seconds. Divide by 60 to get minutes.' }] })],
    steps: [
      'a) t½ = 0.693 ÷ k = 0.693 ÷ (3.20 × 10⁻⁴ s⁻¹) = 2.17 × 10³ s (36.1 min). || Putting [A] = ½[A]₀ into ln([A] ÷ [A]₀) = −kt gives ln 2 = kt½. A first-order half-life does not depend on how much is present, because the same fraction reacts in every equal time interval.',
      'b) t = 60.0 min × 60 s/min = 3600 s. kt = (3.20 × 10⁻⁴)(3600) = 1.152. || k and t must use the same time unit, so that kt has no units.',
      'Fraction left = [A] ÷ [A]₀ = e^(−1.152) = 0.316. || ln([A] ÷ [A]₀) = −kt is the first-order law. The starting amount cancels in the ratio, so the fraction left does not depend on it. Check: 3600 s is 1.66 half-lives, and (½)^1.66 ≈ 0.32.',
      'c) 90.0% reacts → 10.0% is left: ln(0.100) = −(3.20 × 10⁻⁴ s⁻¹)t, so t = 2.303 ÷ (3.20 × 10⁻⁴) = 7196 s. || The first-order law tracks what is left of the reactant, not what has reacted.',
      't = 7196 s ÷ 60 = 120. min. || Check: 120. min is about 3.3 half-lives, and (½)^3.3 ≈ 0.10, so about 10% is left.'] },
  energyQ({ R: 0, TS1: 140, I: 90, TS2: 120, P: 40 }, { therm: 1, small: 0, large: 2, ts: 0, steps: [
    '{2D} sits above {2A} + B, so the overall reaction is endothermic. || The overall ΔH depends only on the first and last levels, not on the hills between. The products hold more energy than the reactants, so the reaction absorbs heat.',
    'Barriers in diagram units: k₁ = 140 − 0 = 140, k₋₁ = 140 − 90 = 50, k₂ = 120 − 90 = 30, k₋₂ = 120 − 40 = 80. || Each barrier is an activation energy Ea: the energy the molecules need to reach the transition state, where old bonds are partly broken and new ones partly formed. A forward step climbs from the valley on the left of its peak, and a reverse step climbs from the valley on the right.',
    'Biggest barrier → smallest k: k₁. Smallest barrier → largest k: k₂. || This follows from the Arrhenius equation, k = A·e^(−Ea/RT): the higher the barrier, the smaller the fraction of collisions with enough energy to cross it. All steps have the same A, so the barriers alone decide the order of the k values.',
    'TS₁ is the highest point, and the 140 climb to it from {2A} + B is bigger than the 120 climb from {2A} + B up to TS₂. TS₁ controls the rate. || The slowest part of the path limits the overall rate, like the narrowest part of a funnel. What counts is the biggest climb the reaction has to make from the lowest point it has reached so far, because that is where the molecules collect.'] }),
] },

/* ================= PRACTICE SET P5 ================= */
{ id: 'P5', code: 'P5', title: 'Topic practice', questions: [
  { slot: 1, pts: 8,
    prompt: 'Write the balanced formation reaction for {K2Cr2O7(s)}. Show the state of every chemical.',
    parts: [{ type: 'formation', product: '{K2Cr2O7(s)}', rows: [
      { el: 'K', options: ['K(s)', 'K(g)', '{K^+(aq)}'], answer: 0, coef: 2 },
      { el: 'Cr', options: ['Cr(s)', 'Cr(g)', '{Cr^3+(aq)}'], answer: 0, coef: 2 },
      { el: 'O', options: O_OPTS, answer: 0, coef: 7 / 2 }] }],
    steps: [
      'A formation reaction makes exactly 1 mol of one compound from its elements, each in its standard state: the most stable form at 25 °C and 1 atm. || Starting every compound from the same point is what lets ΔH°f values be compared and combined.',
      'Count atoms in {K2Cr2O7}: K = 2, Cr = 2, O = 7. || Atoms are conserved, so every atom in the product must be supplied by an element on the left. This count fixes the whole equation.',
      'Standard states: K(s), Cr(s), {O2(g)}. || Potassium and chromium are metals, so both are solids of single atoms, written with no subscript. Oxygen is a two-atom gas, so 7 O atoms need 7/2 mol of {O2}.',
      'Coefficients: K = 2, Cr = 2, {O2} = 7 ÷ 2 = 7/2. || The compound\'s coefficient is fixed at 1, so the elements take whatever numbers balance it. A fraction is fine because it means a fraction of a mole, not a piece of a molecule.',
      'Answer: 2K(s) + 2Cr(s) + 7/2 {O2(g)} → {K2Cr2O7(s)}. || Check it: the atoms on the left add up to the formula, every element is in its standard state, and exactly 1 mol of product forms.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that produces 25.00 g of NO(g).<div class="eq">{N2(g)} + {O2(g)} → 2NO(g)    ΔH°rxn = +180.6 kJ</div><p class="data">Molar masses: N = 14.007, O = 15.999 g/mol</p>',
    parts: [num(75.23, { label: 'Enthalpy change', signed: true, unit: 'kJ', tol: 0.015, sf: 4, show: '+75.23 kJ', traps: [
      { v: 150.5, msg: 'The +180.6 kJ is for 2 mol NO. Divide by 2 to get the heat per mole of NO.' },
      { v: 4515, msg: 'You multiplied grams by kJ. Convert 25.00 g of NO to moles first.' }] })],
    steps: [
      'ΔH°rxn belongs to the equation exactly as written: it is the heat for the number of moles shown by the coefficients. || Heat is an extensive quantity, so it scales with how much reacts. The plan is to find the moles that react and scale the heat to match.',
      'Molar mass of NO = 14.007 + 15.999 = 30.006 g/mol. Moles = 25.00 ÷ 30.006 = 0.8332 mol. || Convert to moles first because the equation counts particles, not grams.',
      'The +180.6 kJ is for 2 mol NO, which is +90.30 kJ per mol NO. || The coefficient is the link between one run of the equation as written and moles of this substance.',
      'ΔH = 0.8332 mol × (+180.6 kJ ÷ 2 mol) = +75.23 kJ. The sign stays positive because the reaction is endothermic. || Breaking the bonds in the reactants takes more energy than forming the products gives back, so the system absorbs heat.'] },
  { slot: 3, pts: 8,
    prompt: 'Use the data table to calculate ΔH°rxn, in kJ, for steam reforming of methane<div class="eq">{CH4(g)} + {H2O(g)} → CO(g) + {3H2(g)}</div>',
    data: [['{CH4(g)}', '−74.8'], ['{H2O(g)}', '−241.8'], ['{H2O(l)}', '−285.8'], ['CO(g)', '−110.5'], ['{H2(g)}', '0']],
    parts: [num(206.1, { label: 'ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '+206.1 kJ', traps: [
      { v: 250.1, msg: 'You used ΔH°f of {H2O(l)}. The equation has {H2O(g)}, so use −241.8 kJ/mol.' },
      { v: 427.1, msg: 'You added the reactant term instead of subtracting it. ΔH°rxn = products − reactants.' }] })],
    steps: [
      'Enthalpy is a state function: ΔH depends only on where the reaction starts and ends, not on the path (Hess\'s law). || So picture two stages. First take the reactants apart into their elements, which is the reverse of forming them: −Σ n·ΔH°f(reactants). Then build the products from those elements: +Σ n·ΔH°f(products). Adding the stages gives products − reactants.',
      'Products: −110.5 + 3(0) = −110.5 kJ. || An element in its standard state has ΔH°f = 0: it is the starting point of the scale, and forming an element from itself changes nothing.',
      'Reactants: −74.8 + (−241.8) = −316.6 kJ. Use {H2O(g)}, the state in the equation. || The state matters because turning liquid water into vapor takes energy: {H2O(g)} is 44.0 kJ/mol higher in enthalpy than {H2O(l)}.',
      'ΔH°rxn = −110.5 − (−316.6) = +206.1 kJ. || The result is positive: the products are higher in enthalpy than the reactants, so heat must be absorbed (endothermic). Steam reforming therefore needs a steady supply of heat to keep going.'] },
  { slot: 4, pts: 10,
    prompt: 'Use Hess\'s law and the three equations below to find ΔH for the formation of carbon disulfide:<div class="eq">C(s, graphite) + 2S(s) → {CS2(l)}    ΔH = ?</div><div class="eq">(1)  {CS2(l)} + {3O2(g)} → {CO2(g)} + {2SO2(g)}    ΔH₁ = −1076.1 kJ<br>(2)  C(s, graphite) + {O2(g)} → {CO2(g)}    ΔH₂ = −393.5 kJ<br>(3)  S(s) + {O2(g)} → {SO2(g)}    ΔH₃ = −296.8 kJ</div>Then find ΔH for {2CS2(l)} → 2C(s, graphite) + 4S(s).',
    parts: [ch('a) How must equation (1) be used?', ['As written', 'Reversed', 'Multiplied by 2', 'Reversed and multiplied by 2'], 1),
      num(89.0, { label: 'b) ΔH for C + 2S → {CS2(l)}', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '+89.0 kJ', traps: [
        { v: 385.8, msg: 'The target uses 2 mol S, but equation (3) burns only 1 mol. Multiply (3) and its ΔH by 2: 2(−296.8) = −593.6 kJ.' },
        { v: -2063.2, msg: 'You used equation (1) as written. {CS2} is a product of the target but a reactant in (1), so reverse (1) and flip the sign of its ΔH.' }] }),
      num(-178.0, { label: 'c) ΔH for {2CS2(l)} → 2C + 4S', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '−178.0 kJ', traps: [
        { v: 89.0, msg: 'This equation is the target reversed AND doubled. Flip the sign and multiply by 2.' }] })],
    steps: [
      'Line up the target: C on the left (as in 2), S on the left (as in 3), {CS2} on the right (opposite of 1). || Enthalpy is a state function: ΔH depends only on the start and the end, not on the path. So any set of steps that adds up to the target equation must also add up to its ΔH (Hess\'s law).',
      'Reverse (1): {CO2(g)} + {2SO2(g)} → {CS2(l)} + {3O2(g)}, ΔH = +1076.1 kJ. || {CS2} has to be a product, and only (1) contains it. Running a reaction backwards takes back exactly the energy the forward reaction gave out, so the sign of ΔH flips.',
      'Keep (2): ΔH = −393.5 kJ. 2 × (3): 2S + {2O2} → {2SO2}, ΔH = 2(−296.8) = −593.6 kJ. || The target needs 1 mol C and 2 mol S. ΔH is extensive: twice the material gives twice the heat, so ΔH is multiplied by the same factor as the equation.',
      'Add: the {CO2}, the 2 {SO2} and the 3 {O2} cancel, leaving C + 2S → {CS2(l)}. b) ΔH = +1076.1 − 393.5 − 593.6 = +89.0 kJ. || Species that appear on both sides in the same amount cancel, just as in algebra. The result is positive: forming {CS2} from its elements absorbs heat (endothermic).',
      'c) {2CS2} → 2C + 4S is the target reversed and doubled: ΔH = −2 × (+89.0) = −178.0 kJ. || Reversing flips the sign and doubling doubles the heat. Breaking {CS2} back into its elements releases the heat that forming it absorbed.'] },
  { slot: 5, pts: 8,
    prompt: 'Calculate the mass, in grams, of a 350. mL sample of {Cl2(g)} and He(g) at 75 °C and 1.25 atm total pressure. The partial pressure of {Cl2(g)} is 0.500 atm.<p class="data">Molar masses: {Cl2} = 70.90, He = 4.003 g/mol</p>',
    parts: [num(0.471, { label: 'Mass of the sample', unit: 'g', tol: 0.015, sf: 3, show: '0.471 g', traps: [
      { v: 471, msg: 'You used 350 L. Convert 350. mL to 0.350 L.' },
      { v: 2.19, msg: 'You used 75 for T. The ideal gas law needs kelvin: 75 + 273.15 = 348.15 K.' },
      { v: 0.676, msg: 'You swapped the mole fractions. {Cl2} is 0.500 ÷ 1.25 = 0.400 of the moles.' }] })],
    steps: [
      'In an ideal gas the particles are far apart and do not attract each other, so each gas behaves as if it were alone in the container. || That is why PV = nRT counts the moles of all the gases together, whatever they are.',
      'Total moles: n = (1.25 atm)(0.350 L) ÷ (0.082057 × 348.15 K) = 0.01531 mol. || The total pressure gives the total moles. R = 0.082057 L·atm/(mol·K) fixes the units as L, atm and K. Kelvin is needed because gas pressure is proportional to the absolute temperature, and the Celsius scale puts its zero in the wrong place. The volume has to be in liters too, so mL is divided by 1000.',
      'χ({Cl2}) = 0.500 ÷ 1.25 = 0.400 and χ(He) = 0.600. So n({Cl2}) = 0.006126 mol and n(He) = 0.009189 mol. || This is Dalton\'s law: every mole of gas adds the same pressure, so a gas\'s share of the pressure equals its share of the moles (its mole fraction χ). The mole fractions add up to 1, which gives the second gas.',
      'Mass = 0.006126 × 70.90 + 0.009189 × 4.003 = 0.4343 + 0.0368 = 0.471 g. || Moles count particles, but particles of different gases have different masses, so each gas is multiplied by its own molar mass before adding.'] },
  { slot: 6, pts: 8,
    prompt: 'A car air bag inflates when sodium azide decomposes:<div class="eq">{2NaN3(s)} → 2Na(s) + {3N2(g)}</div>An air bag holds 58.5 g of {NaN3}, which decomposes completely. Find the moles of {N2} formed and the volume of {N2(g)} at 27.0 °C and 1.08 atm.<p class="data">Molar mass of {NaN3} = 65.02 g/mol. R = 0.082057 L·atm/(mol·K)</p>',
    parts: [num(1.35, { label: 'a) Moles of {N2}', unit: 'mol', sf: 3, show: '1.35 mol', traps: [
        { v: 0.900, msg: 'That is the moles of {NaN3}. Use the mole ratio: 3 mol {N2} per 2 mol {NaN3}.' },
        { v: 0.600, msg: 'You inverted the mole ratio. 2 mol {NaN3} give 3 mol {N2}, so multiply by 3/2.' }] }),
      num(30.8, { label: 'b) Volume of {N2(g)}', unit: 'L', sf: 3, show: '30.8 L', traps: [
        { v: 2.77, msg: 'You used 27.0 for T. The ideal gas law needs kelvin: 27.0 + 273.15 = 300.15 K.' },
        { v: 20.5, msg: 'You used the moles of {NaN3}. The gas is {N2}: use 1.350 mol.' }] })],
    steps: [
      'Moles of {NaN3} = 58.5 g ÷ 65.02 g/mol = 0.8997 mol. || The equation counts particles, so grams must be turned into moles before the coefficients can be used.',
      'a) Moles of {N2} = 0.8997 × (3 ÷ 2) = 1.350 mol, so 1.35 mol. || The coefficients say every 2 mol {NaN3} that break down release 3 mol {N2}.',
      'T = 27.0 + 273.15 = 300.15 K. || Gas volume is proportional to absolute temperature, so kelvin is required. R = 0.082057 L·atm/(mol·K) fixes the units as L, atm and K.',
      'b) V = nRT ÷ P = (1.350)(0.082057)(300.15) ÷ 1.08 = 30.8 L. || An ideal gas\'s volume depends only on how many particles there are, not on what they are, so the moles of {N2} from the equation go straight into PV = nRT. A solid of about 60 g turns into enough gas to fill a large air bag in a fraction of a second.'] },
  { slot: 7, pts: 8,
    prompt: 'Ethanol, {C2H5OH}, boils at 78.3 °C at 760 torr, and ΔHvap = 38.6 kJ/mol. a) What is the strongest intermolecular force between ethanol molecules? b) In a vacuum distillation the pressure above the liquid is lowered to 350 torr. Use the Clausius–Clapeyron equation to find the temperature, in °C, at which ethanol boils at 350 torr.',
    parts: [ch('a) Strongest force in liquid ethanol', ['Dispersion', 'Dipole–dipole', 'Hydrogen bonding', 'Ion–dipole'], 2, { inline: true }),
      num(58.8, { label: 'b) Boiling point at 350 torr', unit: '°C', dp: 1, atol: 0.6, show: '58.8 °C', traps: [
        { v: 332.0, msg: 'That is the temperature in kelvin. The question asks for °C: subtract 273.15.' },
        { v: 100.2, msg: 'Your sign is flipped. Lowering the pressure must lower the boiling point. Check the minus sign in ln(P₂ ÷ P₁) = −(ΔHvap ÷ R)(1/T₂ − 1/T₁).' }] })],
    steps: [
      'a) Ethanol has an H bonded to O, so it forms hydrogen bonds. Hydrogen bonding is its strongest force (it also has dispersion and dipole–dipole). || The O–H hydrogen is strongly positive and very small, so it can get close to a lone pair on the O of a neighboring molecule. For molecules of this size that beats dipole–dipole and dispersion.',
      'b) A liquid boils when its vapor pressure equals the outside pressure. So find T₂ where the vapor pressure is 350 torr, starting from P₁ = 760 torr at T₁ = 78.3 + 273.15 = 351.45 K. ΔHvap = 38600 J/mol. || The normal boiling point is one known point on the vapor-pressure curve. R = 8.314 J/(mol·K) needs ΔHvap in J/mol and T in kelvin.',
      'Solve for 1/T₂: 1/T₂ = 1/T₁ − R·ln(P₂ ÷ P₁) ÷ ΔHvap = 1/351.45 − 8.314 × ln(350 ÷ 760) ÷ 38600 = 0.0028454 − (−0.0001670) = 0.0030124 K⁻¹. || ln(350 ÷ 760) = −0.7754 is negative, so 1/T₂ gets larger and T₂ gets smaller.',
      'T₂ = 1 ÷ 0.0030124 = 332.0 K = 58.8 °C. || At lower outside pressure the molecules need less energy to push vapor out against it, so the liquid boils at a lower temperature. That is why vacuum distillation can purify liquids without heating them as much.'] },
  { slot: 8, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing boiling point', ['{HF(l)}', '{HCl(l)}', '{HBr(l)}'], [1, 2, 0]),
      ord('b) Increasing viscosity at 25 °C', ['{C2H5OH(l)}', '{C6H14(l)}', '{HOCH2CH2OH(l)}'], [1, 0, 2]),
      ord('c) Increasing enthalpy of vaporization', ['{CH3Cl(l)}', '{CH3NH2(l)}', '{C2H6(l)}'], [2, 0, 1]),
      ord('d) Increasing surface tension', ['{H2O(l)}', '{C2H5OC2H5(l)}', '{CH3OH(l)}'], [1, 2, 0])],
    steps: [
      'a) HF: H-bonding. HCl and HBr: dipole–dipole + dispersion, with more dispersion in the larger HBr. HCl < HBr < HF. || To boil, molecules must pull away from their neighbors, so stronger attractions mean a higher boiling point. HBr has more electrons than HCl, so its larger dispersion forces outweigh its slightly smaller dipole. HF is the smallest of the three but boils far higher, because its H is bonded to F and forms hydrogen bonds.',
      'b) Hexane: dispersion only. Ethanol: one O–H per molecule. Ethylene glycol: two O–H per molecule. {C6H14} < {C2H5OH} < {HOCH2CH2OH}. || Viscosity is resistance to flow. Molecules that hold on to their neighbors more strongly slide past each other less easily. Each extra O–H group adds more hydrogen bonds, which is why ethylene glycol (antifreeze) is thick and syrupy. Hexane is the heaviest of the three, but dispersion alone is weaker than the hydrogen bonding in the other two.',
      'c) Ethane: dispersion only. {CH3Cl}: dipole–dipole. Methylamine: H-bonding through N–H. {C2H6} < {CH3Cl} < {CH3NH2}. || ΔHvap is the energy needed to pull molecules out of the liquid, where they attract each other, into the gas, where they are far apart. Stronger attractions mean a larger ΔHvap. The three molecules are about the same size, so dispersion is about equal and the extra forces decide. Polar molecules have permanent positive and negative ends that attract each other (dipole–dipole), on top of the dispersion that every molecule has. A hydrogen bond needs an H bonded to N, O or F. That H is strongly positive and very small, so it can get close to a lone pair on a neighboring molecule. This is the strongest of the three forces.',
      'd) Diethyl ether: dipole–dipole but no O–H. Methanol: one O–H. Water: two O–H and the most H-bonding. {C2H5OC2H5} < {CH3OH} < {H2O}. || Surface tension exists because molecules at the surface have fewer neighbors to attract than molecules inside the liquid, so making more surface costs energy. Stronger attractions mean higher surface tension. A hydrogen bond needs an H bonded to N, O or F. That H is strongly positive and very small, so it can get close to a lone pair on a neighboring molecule. This is the strongest of the three forces. Diethyl ether has an O atom but no H bonded to it, so it cannot hydrogen-bond with itself.'] },
  { slot: 9, pts: 8,
    prompt: 'Hydrogen iodide decomposes at 700 K:<div class="eq">2HI(g) → {H2(g)} + {I2(g)}</div>The plot shows 1/[HI] against time. Find the reaction order and the rate constant.',
    figure: { kind: 'plot', x: { label: 'Time, sec', min: 0, max: 5000, ticks: [0, 1000, 2000, 3000, 4000, 5000] },
      y: { label: '1/[HI]', min: 8, max: 18, ticks: [8, 10, 12, 14, 16, 18], fmt: 'int' },
      xs: [0, 500, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000], m: 1.20e-3, b: 10.0, eq: 'y = 1.20E−03x + 10.0' },
    parts: [ch('Reaction order', ORDERS, 2, { inline: true }),
      num(1.20e-3, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '1.20 × 10⁻³' }),
      ch('Units of k', ['M⁻¹·s⁻¹', 's⁻¹', 'M·s⁻¹', 'M⁻¹·min⁻¹'], 0, { inline: true })],
    steps: [
      'The straight line is 1/[A] against t, which matches the second-order law 1/[A] = kt + 1/[A]₀. || In a second-order reaction the rate depends on [A]² (rate = k[A]²), so it slows down quickly as A is used up. Integrating that rate law gives 1/[A] = kt + 1/[A]₀, a straight line. Only one of the three plots ([A], ln[A] or 1/[A] against time) is a straight line for a given reaction, so the straight one identifies the order.',
      'For second order, k = slope = 1.20 × 10⁻³. || 1/[A] rises as [A] falls, so the slope is already positive and equals k with no sign change.',
      'The y-axis is in M⁻¹ and the x-axis in s, so k = 1.20 × 10⁻³ M⁻¹·s⁻¹. || Check with rate = k[A]²: M/s = k × M², so k is in M⁻¹·s⁻¹.'] },
  { slot: 10, pts: 8,
    prompt: 'The reaction {C12H22O11(aq)} + {H2O(l)} → {2C6H12O6(aq)} is first order in [{C12H22O11}] and first order in [{H^+}]. Write the rate law. Then find the factor by which the initial rate changes if [{C12H22O11}] is quadrupled and [HCl] is halved.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[C12H22O11]', '[H^+]'], answer: [1, 1] },
      num(2, { label: 'Rate changes by a factor of', tol: 0.01, show: '2', traps: [
        { v: 4, msg: 'HCl is a strong acid, so halving [HCl] halves [{H^+}] too. Factor = 4 × ½ = 2.' },
        { v: 4.5, msg: 'You added the factors. Multiply them: 4 × ½ = 2.' }] })],
    steps: [
      'A rate law shows how the rate depends on each concentration. || The orders have to be measured, because most reactions happen in several steps and only the steps up to the slow one affect the rate. The balanced equation shows only the overall change, so its coefficients are not the orders.',
      'Rate = k[{C12H22O11}][{H^+}]. || {H^+} is a catalyst here: it is in the rate law even though it is not in the balanced equation. Water is the solvent, so its concentration hardly changes and it is left out.',
      'HCl is a strong acid, so halving it halves [{H^+}]. || A strong acid is fully ionized, so [{H^+}] equals [HCl]. {Cl^-} is a spectator.',
      'Factor = (4)¹ × (½)¹ = 2. || Each change is raised to its own order, and the factors are multiplied because the concentrations are multiplied in the rate law. k stays the same: it changes only with temperature or a catalyst.'] },
  { slot: 11, pts: 10,
    prompt: 'Hydrogen iodide decomposes in the gas phase:<div class="eq">{2HI(g)} → {H2(g)} + {I2(g)}</div>The rate constant is 9.50 × 10⁻⁵ M⁻¹·s⁻¹ at 650. K, and Ea = 182 kJ/mol. a) Find the rate constant at 700. K. b) Which change would make k larger at 650. K?',
    parts: [num(1.05e-3, { label: 'a) k at 700. K', unit: 'M⁻¹·s⁻¹', sf: 3, show: '1.05 × 10⁻³ M⁻¹·s⁻¹', traps: [
        { v: 8.57e-6, msg: 'Your sign is flipped. k always increases with temperature, so k₂ must be larger than 9.50 × 10⁻⁵. Check the minus sign in ln(k₂ ÷ k₁) = −(Ea ÷ R)(1/T₂ − 1/T₁).' },
        { v: 9.52e-5, msg: 'You used Ea in kJ/mol with R in J/(mol·K). Convert: 182 kJ/mol = 182000 J/mol.' },
        { v: 0.0242, msg: 'You used 10^x instead of e^x. The Arrhenius equation uses the natural log, so undo it with e^x.' }] }),
      ch('b) Which change makes k larger at 650. K?', ['Adding a catalyst', 'Raising [HI]', 'Using a larger flask'], 0)],
    steps: [
      'a) ln(k₂ ÷ k₁) = −(Ea ÷ R)(1/T₂ − 1/T₁), with Ea = 182000 J/mol, T₁ = 650. K, T₂ = 700. K. || The two-point Arrhenius equation comes from k = A·e^(−Ea/RT) written at two temperatures; A cancels in the ratio. R = 8.314 J/(mol·K) needs Ea in J/mol.',
      '1/T₂ − 1/T₁ = 1/700 − 1/650 = −1.099 × 10⁻⁴ K⁻¹. Ea ÷ R = 182000 ÷ 8.314 = 2.189 × 10⁴ K. ln(k₂ ÷ k₁) = −(2.189 × 10⁴)(−1.099 × 10⁻⁴) = 2.406. || The bracket is negative because T₂ is higher, so the right side is positive and k goes up.',
      'k₂ ÷ k₁ = e^2.406 = 11.08. k₂ = 9.50 × 10⁻⁵ × 11.08 = 1.05 × 10⁻³ M⁻¹·s⁻¹. || Only a small share of collisions has at least Ea of energy, and that share grows exponentially with T. With a large Ea like 182 kJ/mol, a 50 K rise makes the reaction about 11 times faster.',
      'b) Adding a catalyst. || A catalyst gives a new path with a lower Ea, so a larger share of collisions can react and k increases. Raising [HI] or changing the flask changes the rate through the concentration, but k depends only on T and Ea.'] },
  energyQ({ R: 70, TS1: 130, I: 40, TS2: 175, P: 100 }, { therm: 1, small: 2, large: 0, ts: 1, steps: [
    '{2D} sits above {2A} + B, so the overall reaction is endothermic. || The overall ΔH depends only on the first and last levels, not on the hills between. The products hold more energy than the reactants, so the reaction absorbs heat.',
    'Barriers in diagram units: k₁ = 130 − 70 = 60, k₋₁ = 130 − 40 = 90, k₂ = 175 − 40 = 135, k₋₂ = 175 − 100 = 75. || Each barrier is an activation energy Ea: the energy the molecules need to reach the transition state, where old bonds are partly broken and new ones partly formed. A forward step climbs from the valley on the left of its peak, and a reverse step climbs from the valley on the right.',
    'Biggest barrier → smallest k: k₂. Smallest barrier → largest k: k₁. || This follows from the Arrhenius equation, k = A·e^(−Ea/RT): the higher the barrier, the smaller the fraction of collisions with enough energy to cross it. All steps have the same A, so the barriers alone decide the order of the k values.',
    'TS₂ is the highest point, and the 135 climb to it from the B + C valley is the biggest climb on the path. TS₂ controls the rate. || The slowest part of the path limits the overall rate, like the narrowest part of a funnel. What counts is the biggest climb the reaction has to make from the lowest point it has reached so far, because that is where the molecules collect.'] }),
] }
];
