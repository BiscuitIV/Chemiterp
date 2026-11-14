/* ---------- Question bank: 5 practice papers x 12 problem types ---------- */
const SHIFT = ['Left', 'No change', 'Right'];
const KS = ['k₁', 'k₋₁', 'k₂', 'k₋₂'];
const TSS = ['TS₁', 'TS₂'];
const THERM = ['Exothermic', 'Endothermic', 'Thermoneutral'];
const ORDERS = ['Zero order', 'First order', 'Second order'];
const FAV = ['Reactant-favored', 'Product-favored'];
const H_OPTS = ['{H2(g)}', '{H(g)}', '{H2O(l)}'];
const O_OPTS = ['{O2(g)}', '{O(g)}', '{O3(g)}'];
const N_OPTS = ['{N2(g)}', '{N(g)}', '{N2(l)}'];
const S_OPTS = ['{S8(s)}', '{S(s)}', '{S8(g)}'];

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
  4: { name: 'Mass of a gas mixture', rules: [
    'Get total moles from PV = nRT with the total pressure. Use L, atm, K and R = 0.082057 L·atm/(mol·K).',
    'T(K) = T(°C) + 273.15, and 1 mL = 0.001 L.',
    'Mole fraction χ = partial pressure ÷ total pressure (Dalton\'s law).',
    'Mass = n(total) × Σ χᵢ·Mᵢ, which is the same as adding nᵢ·Mᵢ for each gas.'] },
  5: { name: 'Order and k from a plot', rules: [
    '[A] vs t is a straight line → zero order. k = −slope, units M/time.',
    'ln[A] vs t is a straight line → first order. k = −slope, units 1/time.',
    '1/[A] vs t is a straight line → second order. k = slope, units M⁻¹·time⁻¹.',
    'Take the time unit (s or min) from the plot\'s axis.'] },
  6: { name: 'Rate laws and rate changes', rules: [
    'Rate = k[A]ᵐ[B]ⁿ. The orders m and n are given or measured; they are not the equation\'s coefficients.',
    'New rate ÷ old rate = (change in [A])ᵐ × (change in [B])ⁿ.',
    'Halving a concentration is a factor of ½. A zero-order species does not change the rate.',
    'One compound can change two concentrations: doubling HBr doubles both [H⁺] and [Br⁻].'] },
  7: { name: 'Reading energy diagrams', rules: [
    'Overall ΔH: compare products with reactants. Lower products → exothermic. Higher → endothermic.',
    'Forward barrier = TS minus the valley on its left. Reverse barrier = TS minus the valley on its right.',
    'With equal frequency factors A, the biggest barrier gives the smallest k and the smallest barrier the largest k.',
    'The rate-determining TS is the biggest climb from the lowest valley before it. Usually that is simply the highest TS.'] },
  8: { name: 'Q and Le Châtelier', rules: [
    'Q = [products]^coefficients ÷ [reactants]^coefficients. Leave out pure solids and liquids.',
    'Add a species → the equilibrium shifts away from it. Remove it → shifts toward it. Adding a pure solid: no change.',
    'Raising pressure shifts toward fewer moles of gas. Equal moles of gas on both sides: no change.',
    'ΔH > 0: heat acts like a reactant, so raising T shifts right. ΔH < 0: raising T shifts left.'] },
  9: { name: 'Net ionic equations and conjugate pairs', rules: [
    'Split soluble salts into ions and cancel spectators like {Na^+}, {K^+} and {Cl^-}.',
    'Weak acids ({H2S}, {H2CO3}, HF, HCN) stay together as molecules.',
    'A conjugate base is its acid minus one {H^+}: one less H and one more negative charge.'] },
  10: { name: 'Reactant- or product-favored', rules: [
    'Find the acid on each side (the species that gives up {H^+}).',
    'K = Ka(acid on the left) ÷ Ka(acid on the right).',
    'K > 1 → product-favored. K < 1 → reactant-favored. Equilibrium favors the side with the weaker acid.',
    'Some listed Ka values are distractors. Use only the two acids that actually trade a proton.'] },
  11: { name: 'Acid, base and intermolecular-force rankings', rules: [
    'Stronger acid → larger Ka → smaller pKa. Strong acids (HCl, HBr, HI, {HNO3}, {HClO4}, {H2SO4}) have the lowest pKa.',
    'For oxyacids of one element, more O atoms → stronger acid ({HClO4} > {HClO2} > HClO).',
    'Weaker parent acid → stronger conjugate base → smaller pKb. Bases of strong acids ({Cl^-}, {HSO4^-}, {NO3^-}) are the weakest.',
    'Stronger intermolecular forces → higher ΔHvap, boiling point, surface tension and viscosity, and lower vapor pressure. H-bonding > dipole–dipole > dispersion; dispersion grows with molar mass.'] },
  12: { name: 'pH of acids and bases', rules: [
    'Strong acid: [H⁺] = C. Strong base: [OH⁻] = C × (number of OH⁻ per formula).',
    'Weak base: Kb = 10^(−pKb), then [OH⁻] = √(Kb·C) when x is small compared with C.',
    'pH = −log[H⁺], pOH = −log[OH⁻], and pH + pOH = 14.00 at 25 °C.',
    'A base must end with pH > 7. If you got pH < 7, you probably stopped at pOH.'] }
};

/* ---------- Flashcards: what to know by heart ----------
   Only facts the exam's formula sheet does not give. `slot` links a card to its topic in SKILLS.
   q: the question. a: the short answer to memorize. why: the reason and a worked example, shown with the answer.
   Ids are saved in localStorage, so keep them stable: add new ids, never reuse an old one. */
const CARDS = [
  { id: '1a', slot: 1, q: 'A formation reaction makes how many moles of the compound?', a: 'Exactly 1 mol.',
    why: 'ΔH°f is defined as the heat to make 1 mol of the compound from its elements. So the compound gets a coefficient of 1, and the elements often get fractions. Example: ½ {N2(g)} + 3/2 {H2(g)} → {NH3(g)}.' },
  { id: '1b', slot: 1, q: 'Which elements are gases made of two-atom molecules in their standard state?', a: '{H2(g)}, {N2(g)}, {O2(g)}, {F2(g)} and {Cl2(g)}.',
    why: 'These atoms are more stable paired up, so the pure element is a two-atom molecule. Write {O2(g)}, never O(g), in a formation reaction.' },
  { id: '1f', slot: 1, q: 'How do you find the number in front of each element in a formation reaction?', a: 'Atoms of that element in the compound ÷ atoms in one molecule of the element.',
    why: 'Example, {H2SO4(l)}: 2 H atoms ÷ 2 per {H2} = 1 {H2}. 1 S atom ÷ 8 per {S8} = ⅛ {S8}. 4 O atoms ÷ 2 per {O2} = 2 {O2}. So {H2(g)} + ⅛ {S8(s)} + {2O2(g)} → {H2SO4(l)}.' },

  { id: '2a', slot: 2, q: 'ΔH°rxn is the heat for how much reaction?', a: 'For the moles shown by the coefficients, with the equation exactly as written.',
    why: 'Example: {2H2(g)} + {O2(g)} → {2H2O(l)}, ΔH°rxn = −572 kJ. The −572 kJ is for 2 mol of water. For 1 mol of water it is half: −286 kJ.' },
  { id: '2b', slot: 2, q: 'You are given grams of one substance. How do you get the heat?', a: 'Grams → moles of that substance → × (ΔH°rxn ÷ its coefficient).',
    why: 'Example: {Fe2O3} + 3CO → 2Fe + {3CO2}, ΔH°rxn = −24.8 kJ. 25.00 g Fe ÷ 55.845 g/mol = 0.4477 mol. 0.4477 × (−24.8 ÷ 2) = −5.55 kJ.' },
  { id: '2c', slot: 2, q: 'What does the sign of ΔH tell you?', a: 'Negative: exothermic, heat is given off. Positive: endothermic, heat is taken in.',
    why: 'Burning fuel gives off heat, so ΔH < 0. Melting ice takes in heat, so ΔH > 0. If ΔH°rxn is negative, your answer for any amount is negative too.' },
  { id: '2d', slot: 2, q: 'The equation makes 2 mol of a product. What is the heat for 1 mol of it?', a: 'ΔH°rxn ÷ 2.',
    why: 'The equation\'s ΔH is for all the moles in it. Divide by the coefficient to get the heat per mole, then multiply by the moles you have.' },

  { id: '3a', slot: 3, q: 'What is ΔH°f of an element in its standard state?', a: 'Zero.',
    why: 'ΔH°f is the heat to make a substance from its elements. Making {O2(g)} from {O2(g)} changes nothing, so it is 0. Careful: O(g) and {O3(g)} are not the standard state, so they are not 0.' },
  { id: '3b', slot: 3, q: 'When you add up ΔH°f values, what do you do with the coefficients?', a: 'Multiply each ΔH°f by its coefficient first.',
    why: 'The table gives heat per mole. If the equation has {2SO2(g)}, use 2 × (−296.8) = −593.6 kJ.' },
  { id: '3c', slot: 3, q: 'Do {H2O(l)} and {H2O(g)} have the same ΔH°f?', a: 'No. Use the value for the state written in the equation.',
    why: 'Water vapor holds more energy than liquid water. {H2O(l)} is −285.8 kJ/mol and {H2O(g)} is −241.8 kJ/mol.' },
  { id: '3d', slot: 3, q: 'Which comes first in the subtraction: products or reactants?', a: 'Products − reactants.',
    why: 'Think "end minus start", like any change. Subtracting the other way gives the right number with the wrong sign.' },

  { id: '4a', slot: 4, q: 'Which units must you use with R = 0.082057 in PV = nRT?', a: 'Liters, atmospheres and kelvin.',
    why: 'R\'s units are L·atm/(mol·K), so the other numbers must match. Example: 250 mL = 0.250 L, and 25 °C = 298.15 K.' },
  { id: '4b', slot: 4, q: 'To get the total moles of a gas mixture, which pressure do you use?', a: 'The total pressure.',
    why: 'Every molecule in the mixture adds to the pressure. So total pressure goes with total moles: n(total) = P(total)·V ÷ (RT).' },
  { id: '4d', slot: 4, q: 'A mixture has two gases and only one partial pressure is given. What is the other?', a: 'Total pressure − the given partial pressure.',
    why: 'Partial pressures add up to the total (Dalton\'s law). Example: 1.20 atm total − 0.45 atm He = 0.75 atm {CO2}.' },
  { id: '4e', slot: 4, q: 'How do you get the mass of a gas mixture?', a: 'Moles of each gas = χ × total moles. Then add (moles × molar mass) for each gas.',
    why: 'Example: 0.1226 mol total, χ(He) = 0.375, χ({CO2}) = 0.625. He: 0.0460 mol × 4.003 = 0.184 g. {CO2}: 0.0766 mol × 44.01 = 3.37 g. Total: 3.56 g.' },

  { id: '5a', slot: 5, q: 'A plot of [A] against time is a straight line. What is the order?', a: 'Zero order.',
    why: 'In a zero-order reaction, the same amount of A is used up every second, so [A] drops in a straight line.' },
  { id: '5b', slot: 5, q: 'A plot of ln[A] against time is a straight line. What is the order?', a: 'First order.',
    why: 'In a first-order reaction, the same fraction of A is used up every second, so [A] itself curves. Taking ln of [A] turns that curve into a straight line.' },
  { id: '5c', slot: 5, q: 'A plot of 1/[A] against time is a straight line. What is the order?', a: 'Second order.',
    why: 'For second order, 1/[A] grows steadily with time. That line goes up, unlike the other two plots.' },
  { id: '5d', slot: 5, q: 'How do you get k from the slope of the straight line?', a: 'Zero and first order: k = −slope. Second order: k = slope.',
    why: 'The [A] and ln[A] lines go down, so their slope is negative and you flip the sign. Example: slope −2.20 × 10⁻⁴ → k = 2.20 × 10⁻⁴. The 1/[A] line goes up, so k is the slope itself.' },
  { id: '5f', slot: 5, q: 'Can a rate constant k be negative?', a: 'No. k is always positive.',
    why: 'k measures how fast the reaction goes, so it cannot be below zero. The minus sign of a falling line comes from [A] going down, not from k.' },

  { id: '6a', slot: 6, q: 'Where do the exponents (orders) in a rate law come from?', a: 'From experiments or from the problem. Never from the coefficients of the equation.',
    why: 'Example: 2A + B → C could have rate = k[A][B]². The 2 in front of A does not make A second order. Only the data or the problem tells you.' },
  { id: '6b', slot: 6, q: 'How do you find the new rate when concentrations change?', a: 'Raise each concentration change to its order, then multiply them.',
    why: 'Example: rate = k[A]²[B]. Double A and triple B: 2² × 3 = 12, so the rate is 12 times faster.' },
  { id: '6c', slot: 6, q: 'You double the concentration of a second-order species. What happens to the rate?', a: 'It is 4 times faster.',
    why: 'Second order means the rate goes with [A]². Doubling gives 2² = 4.' },
  { id: '6d', slot: 6, q: 'You halve the concentration of a first-order species. What happens to the rate?', a: 'It is half as fast.',
    why: 'First order means the rate goes with [A] itself. ½ the concentration gives ½ the rate.' },
  { id: '6e', slot: 6, q: 'You double the concentration of a zero-order species. What happens to the rate?', a: 'Nothing.',
    why: 'Zero order means the rate goes with [A]⁰, and anything to the power 0 is 1. The rate does not depend on that species.' },
  { id: '6f', slot: 6, q: 'rate = k[{H^+}][{Br^-}]. You double the concentration of HBr. What happens to the rate?', a: 'It is 4 times faster.',
    why: 'HBr is a strong acid, so it splits fully into {H^+} and {Br^-}. Doubling HBr doubles both, and 2 × 2 = 4.' },

  { id: '7a', slot: 7, q: 'How do you tell exothermic from endothermic on an energy diagram?', a: 'Products lower than reactants: exothermic. Products higher: endothermic.',
    why: 'ΔH = energy of products − energy of reactants. Ending lower means the energy difference was given off as heat.' },
  { id: '7b', slot: 7, q: 'What is the barrier (activation energy) of a step on an energy diagram?', a: 'Forward: the peak minus the valley on its left. Reverse: the same peak minus the valley on its right.',
    why: 'Each peak is a transition state (TS). Going forward you start in the left valley and climb to the peak. Going backward you start in the right valley and climb the same peak.' },
  { id: '7d', slot: 7, q: 'Which transition state controls the overall rate?', a: 'The one with the biggest climb from the lowest valley before it. Usually that is the highest peak.',
    why: 'The overall reaction can only go as fast as its slowest step, like a traffic jam. The slowest step is the hardest climb.' },
  { id: '7e', slot: 7, q: 'On a two-step energy diagram, what is the valley between the two peaks?', a: 'An intermediate.',
    why: 'It is made in step 1 and used up in step 2, so it does not appear in the overall equation. In the exam diagram, C is the intermediate.' },

  { id: '8c', slot: 8, q: 'You add more of a pure solid to an equilibrium. What happens?', a: 'Nothing. No shift.',
    why: 'A pure solid is not in Q, so adding more of it does not change Q. Q still equals K, so the reaction has no reason to shift.' },
  { id: '8d', slot: 8, q: 'You raise the pressure by making the volume smaller. Which way does it shift?', a: 'Toward the side with fewer moles of gas. Same number on both sides: no change.',
    why: 'Example: {N2(g)} + {3H2(g)} ⇌ {2NH3(g)} has 4 mol of gas on the left and 2 on the right. Squeezing shifts it right, to fewer gas molecules.' },
  { id: '8e', slot: 8, q: 'You raise the temperature. Which way does it shift?', a: 'Endothermic (ΔH > 0): right. Exothermic (ΔH < 0): left.',
    why: 'Treat heat as a chemical. Endothermic: reactants + heat → products, so adding heat pushes right. Exothermic: heat is a product, so adding heat pushes left.' },
  { id: '8f', slot: 8, q: 'Q is smaller than K. Which way does the reaction go?', a: 'Right, toward products. (Q larger than K: left.)',
    why: 'Q smaller than K means there are too few products for equilibrium, so the reaction makes more of them.' },

  { id: '9b', slot: 9, q: 'Which acids do you NOT split into ions in a net ionic equation?', a: 'Weak acids, like {H2S}, {H2CO3}, HF and HCN. Write them as whole molecules.',
    why: 'A weak acid gives up only a few of its {H^+} in water, so it is mostly whole molecules. Only strong acids are split into ions.' },
  { id: '9c', slot: 9, q: 'How do you get the conjugate base of an acid?', a: 'Take away one {H^+}: one less H, and the charge goes down by 1.',
    why: 'Examples: HF → {F^-}. {H2O} → {OH^-}. {NH4^+} → {NH3}. The acid and its conjugate base are called a conjugate pair.' },
  { id: '9e', slot: 9, q: 'What is the conjugate acid of {NH3}?', a: '{NH4^+}.',
    why: 'Going the other way, add one {H^+}: one more H, and the charge goes up by 1 (0 → +1).' },

  { id: '10a', slot: 10, q: 'How do you get K for an acid–base reaction from two Ka values?', a: 'K = Ka of the acid on the left ÷ Ka of the acid on the right.',
    why: 'Example: HF + {CN^-} ⇌ {F^-} + HCN. Acid on the left: HF, Ka 6.8 × 10⁻⁴. Acid on the right: HCN, Ka 6.2 × 10⁻¹⁰. K = 6.8 × 10⁻⁴ ÷ 6.2 × 10⁻¹⁰ ≈ 1.1 × 10⁶.' },
  { id: '10b', slot: 10, q: 'What does the size of K tell you?', a: 'K bigger than 1: product-favored. K smaller than 1: reactant-favored.',
    why: 'K is roughly products ÷ reactants at equilibrium. Bigger than 1 means there are more products than reactants.' },
  { id: '10c', slot: 10, q: 'Which side does an acid–base equilibrium favor?', a: 'The side with the weaker acid (the smaller Ka).',
    why: 'The stronger acid gives its proton away and becomes the weaker one. In HF + {CN^-} ⇌ {F^-} + HCN, HCN is weaker, so the right side is favored.' },
  { id: '10d', slot: 10, q: 'Several Ka values are listed. Which do you use?', a: 'Only the two acids that trade the proton: one on each side.',
    why: 'Find the acid on the left (it loses {H^+}) and the acid it makes on the right (the base that gained {H^+}). Any other Ka in the list is a distractor.' },

  { id: '11a', slot: 11, q: 'Name the six strong acids.', a: 'HCl, HBr, HI, {HNO3}, {HClO4} and {H2SO4}.',
    why: 'These split 100% into ions in water. Every other acid you meet is weak. Memory trick: three hydrogen halides (not HF) and three oxyacids.' },
  { id: '11c', slot: 11, q: 'How do you rank oxyacids of the same element, like the chlorine acids?', a: 'More O atoms → stronger acid: {HClO4} > {HClO2} > HClO.',
    why: 'Extra O atoms pull electrons away from the O–H bond, so the {H^+} comes off more easily.' },
  { id: '11d', slot: 11, q: 'How does an acid\'s strength relate to the strength of its conjugate base?', a: 'They are opposite: weaker acid → stronger conjugate base (smaller pKb).',
    why: 'A weak acid holds on to its {H^+} tightly. So once it has lost it, its conjugate base grabs {H^+} back strongly. Example: HCN is weak, so {CN^-} is a fairly strong base.' },
  { id: '11e', slot: 11, q: 'Which bases are the weakest?', a: 'The conjugate bases of strong acids, like {Cl^-}, {HSO4^-} and {NO3^-}.',
    why: 'Strong acids give up {H^+} completely and never take it back. So their conjugate bases have almost no pull on {H^+}.' },
  { id: '11f', slot: 11, q: 'Rank the intermolecular forces from strongest to weakest.', a: 'Hydrogen bonding > dipole–dipole > dispersion. Dispersion gets stronger with bigger molar mass.',
    why: 'Hydrogen bonding: H attached to N, O or F, as in {H2O}, {NH3} and HF. Dipole–dipole: polar molecules. Dispersion: every molecule has it. Example: {I2} boils higher than {F2} because it is heavier.' },
  { id: '11g', slot: 11, q: 'Molecules stick together more strongly. What happens to the liquid\'s properties?', a: 'Boiling point, ΔHvap, surface tension and viscosity go up. Vapor pressure goes down.',
    why: 'Stronger attraction makes molecules harder to pull apart. More heat is needed to boil the liquid, and fewer molecules escape into the gas, so vapor pressure is lower.' },

  { id: '12a', slot: 12, q: 'What is [{H^+}] in a strong acid?', a: 'The same as the acid\'s concentration.',
    why: 'A strong acid splits completely, so every acid molecule gives one {H^+}. Example: 0.010 M HCl → [{H^+}] = 0.010 M → pH = 2.00.' },
  { id: '12b', slot: 12, q: 'What is [{OH^-}] in a strong base like {Ba(OH)2}?', a: 'The base\'s concentration × the number of {OH^-} in its formula.',
    why: 'Each {Ba(OH)2} releases two {OH^-}. Example: 0.050 M {Ba(OH)2} → [{OH^-}] = 0.10 M → pOH = 1.00 → pH = 13.00.' },
  { id: '12c', slot: 12, q: 'How do you get Kb from pKb?', a: 'Kb = 10^(−pKb).',
    why: 'pKb = −log Kb, so you undo the log. Example: pKb = 4.75 → Kb = 10^(−4.75) = 1.8 × 10⁻⁵.' },
  { id: '12d', slot: 12, q: 'How do you find [{OH^-}] for a weak base?', a: '[{OH^-}] = √(Kb × concentration).',
    why: 'This shortcut works because only a small part of a weak base reacts. Example: 0.10 M {NH3}, Kb = 1.8 × 10⁻⁵. √(1.8 × 10⁻⁶) = 1.34 × 10⁻³ M → pOH = 2.87 → pH = 11.13.' },
  { id: '12e', slot: 12, q: 'You got a pH below 7 for a base. What went wrong?', a: 'You probably stopped at pOH. Finish with pH = 14.00 − pOH.',
    why: 'A base always has pH above 7. −log[{OH^-}] gives pOH, not pH. Example: pOH 2.87 → pH = 14.00 − 2.87 = 11.13.' },
  { id: '12f', slot: 12, q: 'How many decimal places should a pH have?', a: 'As many as the sig figs in the concentration.',
    why: 'Example: [{H^+}] = 0.025 M has 2 sig figs, so pH = 1.60, with 2 decimal places. The digits before the decimal point only show the power of ten.' }
];

/* helpers */
const num = (answer, o = {}) => ({ type: 'num', answer, tol: 0.02, ...o });
const pH = (answer, o = {}) => ({ type: 'num', answer, atol: 0.021, unit: '', dp: 2, ...o });
const ch = (label, options, answer, o = {}) => ({ type: 'choice', label, options, answer, ...o });
const shift = (label, answer) => ch(label, SHIFT, answer, { inline: true });
const ord = (label, items, answer) => ({ type: 'order', label, items, answer });

function energyQ(levels, a) {
  return {
    slot: 7, pts: 8,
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
      'Count atoms in {NH4ClO4}: N = 1, H = 4, Cl = 1, O = 4.',
      'Standard states: {N2(g)}, {H2(g)}, {Cl2(g)}, {O2(g)}.',
      'Coefficients: {N2} = ½, {H2} = 4 ÷ 2 = 2, {Cl2} = ½, {O2} = 4 ÷ 2 = 2.',
      'Answer: ½ {N2(g)} + {2H2(g)} + ½ {Cl2(g)} + {2O2(g)} → {NH4ClO4(s)}.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that produces 25.00 g of Fe(s).<div class="eq">{Fe2O3(s)} + 3CO(g) → 2Fe(s) + {3CO2(g)}    ΔH°rxn = −24.8 kJ</div><p class="data">Molar mass: Fe = 55.845 g/mol</p>',
    parts: [num(-5.55, { label: 'Enthalpy change', signed: true, unit: 'kJ', sf: 3, show: '−5.55 kJ', traps: [
      { v: -11.1, msg: 'The −24.8 kJ is for 2 mol Fe. Divide by 2 to get the heat per mole of Fe.' },
      { v: -310, msg: 'You multiplied grams by kJ. Convert 25.00 g of Fe to moles first.' }] })],
    steps: [
      'Moles of Fe: 25.00 g ÷ 55.845 g/mol = 0.4477 mol.',
      'The −24.8 kJ is for 2 mol Fe, which is −12.4 kJ per mol Fe.',
      'ΔH = 0.4477 mol × (−24.8 kJ ÷ 2 mol) = −5.55 kJ.'] },
  { slot: 3, pts: 8,
    prompt: 'Use the data table to calculate ΔH°rxn, in kJ, for<div class="eq">{2H2S(g)} + {3O2(g)} → {2SO2(g)} + {2H2O(l)}</div>',
    data: [['{H2S(g)}', '−20.6'], ['{O2(g)}', '0'], ['{SO2(g)}', '−296.8'], ['{H2O(l)}', '−285.8']],
    parts: [num(-1124.0, { label: 'ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '−1124.0 kJ', traps: [
      { v: -562.0, msg: 'You left out the coefficients. Every species here has a coefficient of 2 or 3.' },
      { v: -1206.4, msg: 'You added the reactant term instead of subtracting it. ΔH°rxn = products − reactants.' }] })],
    steps: [
      'Products: 2(−296.8) + 2(−285.8) = −593.6 − 571.6 = −1165.2 kJ.',
      'Reactants: 2(−20.6) + 3(0) = −41.2 kJ.',
      'ΔH°rxn = −1165.2 − (−41.2) = −1124.0 kJ.'] },
  { slot: 4, pts: 8,
    prompt: 'Calculate the mass, in grams, of 2.50 L of a mixture of He(g) and {CO2(g)} at 25 °C and 1.20 atm total pressure. The partial pressure of He(g) is 0.45 atm.<p class="data">Molar masses: He = 4.003, {CO2} = 44.01 g/mol</p>',
    parts: [num(3.56, { label: 'Mass of the mixture', unit: 'g', tol: 0.015, sf: [2, 3], show: '3.56 g', traps: [
      { v: 42.4, msg: 'You used 25 for T. The ideal gas law needs kelvin: 298.15 K.' },
      { v: 2.33, msg: 'You swapped the mole fractions. He is 0.45 ÷ 1.20 = 0.375 of the moles, not {CO2}.' }] })],
    steps: [
      'Total moles: n = (1.20 atm)(2.50 L) ÷ (0.082057 × 298.15 K) = 0.1226 mol.',
      'χ(He) = 0.45 ÷ 1.20 = 0.375 and χ({CO2}) = 0.625. So n(He) = 0.04598 mol and n({CO2}) = 0.07664 mol.',
      'Mass = 0.04598 × 4.003 + 0.07664 × 44.01 = 0.184 + 3.373 = 3.56 g.'] },
  { slot: 5, pts: 8,
    prompt: '{SO2Cl2} decomposes at 593 K:<div class="eq">{SO2Cl2(g)} → {SO2(g)} + {Cl2(g)}</div>The plot shows ln[{SO2Cl2}] against time. Find the reaction order and the rate constant.',
    figure: { kind: 'plot', x: { label: 'Time, sec', min: 0, max: 5000, ticks: [0, 1000, 2000, 3000, 4000, 5000] },
      y: { label: 'ln[SO2Cl2]', min: -3.6, max: -2.2, ticks: [-3.6, -3.4, -3.2, -3.0, -2.8, -2.6, -2.4, -2.2], fmt: 'f1' },
      xs: [0, 500, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000], m: -2.20e-4, b: -2.303, eq: 'y = −2.20E−04x − 2.303' },
    parts: [ch('Reaction order', ORDERS, 1, { inline: true }),
      num(2.20e-4, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '2.20 × 10⁻⁴' }),
      ch('Units of k', ['s⁻¹', 'M·s⁻¹', 'M⁻¹·s⁻¹', 'min⁻¹'], 0, { inline: true })],
    steps: [
      'The straight line is ln[A] against t, which matches the first-order law ln[A] = −kt + ln[A]₀.',
      'Slope = −k, so k = 2.20 × 10⁻⁴.',
      'ln has no units and the x-axis is in s, so k = 2.20 × 10⁻⁴ s⁻¹.'] },
  { slot: 6, pts: 8,
    prompt: 'The reaction {2NO(g)} + {2H2(g)} → {N2(g)} + {2H2O(g)} is second order in [NO] and first order in [{H2}]. Write the rate law. Then find the factor by which the initial rate changes if [NO] is tripled and [{H2}] is cut in half.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[NO]', '[H2]'], answer: [2, 1] },
      num(4.5, { label: 'Rate changes by a factor of', tol: 0.01, show: '4.5', traps: [
        { v: 1.5, msg: 'NO is second order, so tripling it gives 3² = 9, not 3. Then multiply by ½.' },
        { v: 18, msg: 'You doubled for {H2}. Cutting [{H2}] in half multiplies the rate by ½.' }] })],
    steps: [
      'Rate = k[NO]²[{H2}].',
      'Factor = (3)² × (½)¹ = 9 × 0.5 = 4.5.'] },
  energyQ({ R: 100, TS1: 165, I: 10, TS2: 140, P: 50 }, { therm: 0, small: 1, large: 0, ts: 1, steps: [
    '{2D} sits below {2A} + B, so the overall reaction is exothermic.',
    'Barriers in diagram units: k₁ = 165 − 100 = 65, k₋₁ = 165 − 10 = 155, k₂ = 140 − 10 = 130, k₋₂ = 140 − 50 = 90.',
    'Biggest barrier → smallest k: k₋₁. Smallest barrier → largest k: k₁.',
    'B + C is the deepest valley. Climbing out of it to TS₂ takes 130, twice the 65 climb to TS₁, so TS₂ controls the rate even though TS₁ is drawn higher.'] }),
  { slot: 8, pts: 12,
    prompt: 'Consider the equilibrium<div class="eq">{N2(g)} + {3H2(g)} ⇌ {2NH3(g)}    ΔHrxn < 0</div>Write Qc, then predict the shift for each change.',
    parts: [ch('Qc =', ['[{NH3}]^2 / ([{N2}][{H2}]^3)', '[{NH3}] / ([{N2}][{H2}])', '[{N2}][{H2}]^3 / [{NH3}]^2', '2[{NH3}] / ([{N2}] · 3[{H2}])'], 0),
      shift('a) Raise the pressure', 2), shift('b) Raise [{N2}]', 2), shift('c) Raise [{NH3}]', 0), shift('d) Raise the temperature', 0)],
    steps: [
      'Coefficients become powers: Qc = [{NH3}]² ÷ ([{N2}][{H2}]³).',
      'Left side has 4 mol of gas and the right side has 2. Raising pressure shifts toward fewer moles: right.',
      'More {N2} (reactant) shifts right. More {NH3} (product) shifts left.',
      'ΔH < 0 means heat is a product. Raising T shifts left.'] },
  { slot: 9, pts: 6,
    prompt: 'Consider the acid–base reaction<div class="eq">{NaH2PO4(aq)} + {Na2CO3(aq)} ⇌ {Na2HPO4(aq)} + {NaHCO3(aq)}</div>',
    parts: [ch('a) Balanced net ionic equation', [
        '{H2PO4^-(aq)} + {CO3^2-(aq)} → {HPO4^2-(aq)} + {HCO3^-(aq)}',
        '{NaH2PO4(aq)} + {Na2CO3(aq)} → {Na2HPO4(aq)} + {NaHCO3(aq)}',
        '{HPO4^2-(aq)} + {HCO3^-(aq)} → {H2PO4^-(aq)} + {CO3^2-(aq)}',
        '{3Na^+(aq)} + {H2PO4^-(aq)} + {CO3^2-(aq)} → {3Na^+(aq)} + {HPO4^2-(aq)} + {HCO3^-(aq)}'], 0, { w: 2 }),
      { type: 'pair', label: 'b) One conjugate acid–base pair', species: ['{H2PO4^-}', '{HPO4^2-}', '{HCO3^-}', '{CO3^2-}', '{Na^+}'], valid: [[0, 1], [2, 3]] }],
    steps: [
      'Split all four salts into ions. Every product here is a soluble salt.',
      'Cancel the spectator {3Na^+}: {H2PO4^-} + {CO3^2-} → {HPO4^2-} + {HCO3^-}.',
      '{H2PO4^-} gives {H^+} to {CO3^2-}. Pairs: {H2PO4^-}/{HPO4^2-} and {HCO3^-}/{CO3^2-}.'] },
  { slot: 10, pts: 6,
    prompt: 'Is the reaction in question 9 reactant-favored or product-favored?<p class="data">Ka({H3PO4}) = 7.5×10⁻³, Ka({H2PO4^-}) = 6.2×10⁻⁸, Ka({H2CO3}) = 4.3×10⁻⁷, Ka({HCO3^-}) = 5.6×10⁻¹¹</p>',
    parts: [num(1.1e3, { label: 'K for the reaction', tol: 0.04, sf: 2, show: '1.1 × 10³', traps: [
        { v: 9.0e-4, msg: 'You divided upside down. K = Ka(acid on the left, {H2PO4^-}) ÷ Ka(acid on the right, {HCO3^-}).' }] }),
      ch('The reaction is', FAV, 1, { inline: true })],
    steps: [
      'Acid on the left: {H2PO4^-}, Ka = 6.2 × 10⁻⁸. Acid on the right: {HCO3^-}, Ka = 5.6 × 10⁻¹¹.',
      'K = 6.2 × 10⁻⁸ ÷ 5.6 × 10⁻¹¹ = 1.1 × 10³.',
      'K > 1 and the weaker acid ({HCO3^-}) is on the right, so the reaction is product-favored.'] },
  { slot: 11, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing pKa in water', ['HClO', '{HClO4}', '{HClO2}'], [1, 2, 0]),
      ord('b) Increasing pKb', ['{H2PO4^-}', '{PO4^3-}', '{HPO4^2-}'], [1, 2, 0]),
      ord('c) Increasing enthalpy of vaporization', ['{CH3CH2OH(l)}', '{CH3OCH3(l)}', '{CH3CH2CH3(l)}'], [2, 1, 0]),
      ord('d) Increasing surface tension', ['{H2O(l)}', '{CH4(l)}', '{CH3OH(l)}'], [1, 2, 0])],
    steps: [
      'a) More O on Cl → stronger acid → lower pKa. {HClO4} < {HClO2} < HClO.',
      'b) {PO4^3-} is the base of the weakest acid ({HPO4^2-}), so it is the strongest base. {H2PO4^-} is the base of {H3PO4}, the strongest acid of the three. {PO4^3-} < {HPO4^2-} < {H2PO4^-}.',
      'c) All about 44–46 g/mol. Propane has dispersion only, dimethyl ether adds dipole–dipole, ethanol adds H-bonding. {CH3CH2CH3} < {CH3OCH3} < {CH3CH2OH}.',
      'd) {CH4} (dispersion) < {CH3OH} (one O–H) < {H2O} (two O–H, the most H-bonding).'] },
  { slot: 12, pts: 12,
    prompt: 'Calculate the pH of each solution at 25 °C.',
    parts: [pH(11.28, { label: 'a) 0.20 M {NH3}, pKb = 4.75', show: '11.28', traps: [{ v: 2.72, msg: '2.72 is the pOH. pH = 14.00 − 2.72.' }] }),
      pH(1.60, { label: 'b) 0.025 M HCl, pKa = −6.3', show: '1.60' })],
    steps: [
      'a) Kb = 10^(−4.75) = 1.78 × 10⁻⁵. [OH⁻] = √(1.78 × 10⁻⁵ × 0.20) = 1.89 × 10⁻³ M.',
      'pOH = −log(1.89 × 10⁻³) = 2.72, so pH = 14.00 − 2.72 = 11.28.',
      'b) A negative pKa means HCl is a strong acid that ionizes completely, so [H⁺] = 0.025 M.',
      'pH = −log(0.025) = 1.60.'] }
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
      'Count atoms in {Ca(H2PO4)2}: Ca = 1, H = 2 × 2 = 4, P = 2, O = 2 × 4 = 8.',
      'Standard states: Ca(s), {H2(g)}, {P4(s)}, {O2(g)}.',
      'Coefficients: Ca = 1, {H2} = 4 ÷ 2 = 2, {P4} = 2 ÷ 4 = ½, {O2} = 8 ÷ 2 = 4.',
      'Answer: Ca(s) + {2H2(g)} + ½ {P4(s)} + {4O2(g)} → {Ca(H2PO4)2(s)}.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that produces 25.00 g of {SO2(g)}.<div class="eq">{4FeS2(s)} + {11O2(g)} → {2Fe2O3(s)} + {8SO2(g)}    ΔH°rxn = −3310 kJ</div><p class="data">Molar masses: S = 32.06, O = 15.999 g/mol</p>',
    parts: [num(-161.5, { label: 'Enthalpy change', signed: true, unit: 'kJ', sf: [3, 4], show: '−161 kJ', traps: [
      { v: -1292, msg: 'The −3310 kJ is for 8 mol {SO2}. Divide by 8 to get the heat per mole of {SO2}.' },
      { v: -10344, msg: 'You multiplied grams by kJ per mole. Convert 25.00 g of {SO2} to moles first.' }] })],
    steps: [
      'Molar mass of {SO2} = 32.06 + 2(15.999) = 64.06 g/mol. Moles = 25.00 ÷ 64.06 = 0.3903 mol.',
      'The −3310 kJ is for 8 mol {SO2}, which is −413.8 kJ per mol {SO2}.',
      'ΔH = 0.3903 mol × (−3310 kJ ÷ 8 mol) = −161 kJ.'] },
  { slot: 3, pts: 8,
    prompt: 'Use the data table to calculate ΔH°rxn, in kJ, for the thermite reaction<div class="eq">{Fe2O3(s)} + 2Al(s) → {Al2O3(s)} + 2Fe(s)</div>',
    data: [['{Fe2O3(s)}', '−824.2'], ['Al(s)', '0'], ['{Al2O3(s)}', '−1675.7'], ['Fe(s)', '0']],
    parts: [num(-851.5, { label: 'ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '−851.5 kJ', traps: [
      { v: -2499.9, msg: 'You added the reactant term instead of subtracting it. ΔH°rxn = products − reactants.' }] })],
    steps: [
      'Products: −1675.7 + 2(0) = −1675.7 kJ.',
      'Reactants: −824.2 + 2(0) = −824.2 kJ.',
      'ΔH°rxn = −1675.7 − (−824.2) = −851.5 kJ.'] },
  { slot: 4, pts: 8,
    prompt: 'Calculate the mass, in grams, of 10.0 L of a mixture of {H2(g)} and {N2(g)} at 25 °C and 0.950 atm total pressure. The partial pressure of {H2(g)} is 0.250 atm.<p class="data">Molar masses: {H2} = 2.016, {N2} = 28.014 g/mol</p>',
    parts: [num(8.22, { label: 'Mass of the mixture', unit: 'g', tol: 0.015, sf: 3, show: '8.22 g', traps: [
      { v: 98.05, msg: 'You used 25 for T. The ideal gas law needs kelvin: 298.15 K.' },
      { v: 3.44, msg: 'You swapped the mole fractions. {H2} is 0.250 ÷ 0.950 = 0.263 of the moles.' }] })],
    steps: [
      'Total moles: n = (0.950 atm)(10.0 L) ÷ (0.082057 × 298.15 K) = 0.3883 mol.',
      'χ({H2}) = 0.250 ÷ 0.950 = 0.263 and χ({N2}) = 0.737. So n({H2}) = 0.1022 mol and n({N2}) = 0.2861 mol.',
      'Mass = 0.1022 × 2.016 + 0.2861 × 28.014 = 0.206 + 8.015 = 8.22 g.'] },
  { slot: 5, pts: 8,
    prompt: 'At low temperature, the rate of<div class="eq">{NO2(g)} + CO(g) → NO(g) + {CO2(g)}</div>depends only on [{NO2}]. The plot shows 1/[{NO2}] against time. Find the reaction order and the rate constant.',
    figure: { kind: 'plot', x: { label: 'Time, sec', min: 0, max: 100, ticks: [0, 20, 40, 60, 80, 100] },
      y: { label: '1/[NO2]', min: 0, max: 70, ticks: [0, 10, 20, 30, 40, 50, 60, 70], fmt: 'int' },
      xs: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100], m: 0.540, b: 10.0, eq: 'y = 0.540x + 10.0' },
    parts: [ch('Reaction order', ORDERS, 2, { inline: true }),
      num(0.540, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '0.540' }),
      ch('Units of k', ['M⁻¹·s⁻¹', 's⁻¹', 'M·s⁻¹', 'M⁻¹·min⁻¹'], 0, { inline: true })],
    steps: [
      'The straight line is 1/[A] against t, which matches the second-order law.',
      'For second order, k = slope = 0.540.',
      'The y-axis is in M⁻¹ and the x-axis in s, so k = 0.540 M⁻¹·s⁻¹.'] },
  { slot: 6, pts: 8,
    prompt: 'The reaction {H2O2(aq)} + 2HI(aq) → {I2(aq)} + {2H2O(l)} is first order in [{H2O2}], first order in [{I^-}] and zero order in [{H^+}]. Write the rate law. Then find the factor by which the initial rate changes if [HI] is doubled and [{H2O2}] stays the same.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[H2O2]', '[I^-]', '[H^+]'], answer: [1, 1, 0] },
      num(2, { label: 'Rate changes by a factor of', tol: 0.01, show: '2', traps: [
        { v: 4, msg: 'HI doubles both [I⁻] and [H⁺], but the reaction is zero order in H⁺, so 2⁰ = 1. Factor = 2 × 1 = 2.' },
        { v: 8, msg: 'H⁺ is zero order here, not second order. Factor = 2¹ × 2⁰ = 2.' }] })],
    steps: [
      'Rate = k[{H2O2}][{I^-}]. The [{H^+}]⁰ term equals 1, so it drops out.',
      'Doubling HI doubles [{I^-}] (factor 2¹) and [{H^+}] (factor 2⁰ = 1).',
      'Factor = 1 × 2 × 1 = 2.'] },
  energyQ({ R: 40, TS1: 110, I: 0, TS2: 135, P: 85 }, { therm: 1, small: 2, large: 3, ts: 1, steps: [
    '{2D} sits above {2A} + B, so the overall reaction is endothermic.',
    'Barriers in diagram units: k₁ = 110 − 40 = 70, k₋₁ = 110 − 0 = 110, k₂ = 135 − 0 = 135, k₋₂ = 135 − 85 = 50.',
    'Biggest barrier → smallest k: k₂. Smallest barrier → largest k: k₋₂.',
    'TS₂ is the highest point, and the 135 climb to it from the B + C valley is the biggest climb on the path. TS₂ controls the rate.'] }),
  { slot: 8, pts: 12,
    prompt: 'Consider the equilibrium<div class="eq">{PCl5(g)} ⇌ {PCl3(g)} + {Cl2(g)}    ΔHrxn > 0</div>Write Qc, then predict the shift for each change.',
    parts: [ch('Qc =', ['[{PCl3}][{Cl2}] / [{PCl5}]', '[{PCl5}] / ([{PCl3}][{Cl2}])', '[{PCl3}][{Cl2}]', '[{PCl3}] + [{Cl2}] − [{PCl5}]'], 0),
      shift('a) Raise the pressure', 0), shift('b) Raise [{Cl2}]', 0), shift('c) Lower [{PCl3}]', 2), shift('d) Lower the temperature', 0)],
    steps: [
      'Qc = [{PCl3}][{Cl2}] ÷ [{PCl5}].',
      'Left side has 1 mol of gas and the right side has 2. Raising pressure shifts toward fewer moles: left.',
      'More {Cl2} (product) shifts left. Removing {PCl3} (product) shifts right to replace it.',
      'ΔH > 0 means heat is a reactant. Lowering T removes heat, so the equilibrium shifts left.'] },
  { slot: 9, pts: 6,
    prompt: 'Consider the acid–base reaction<div class="eq">{NaHSO4(aq)} + NaF(aq) ⇌ {Na2SO4(aq)} + HF(aq)</div>',
    parts: [ch('a) Balanced net ionic equation', [
        '{HSO4^-(aq)} + {F^-(aq)} → {SO4^2-(aq)} + HF(aq)',
        '{NaHSO4(aq)} + NaF(aq) → {Na2SO4(aq)} + HF(aq)',
        '{H^+(aq)} + {F^-(aq)} → HF(aq)',
        '{HSO4^-(aq)} + {F^-(aq)} → {SO4^2-(aq)} + {H^+(aq)} + {F^-(aq)}'], 0, { w: 2 }),
      { type: 'pair', label: 'b) One conjugate acid–base pair', species: ['{HSO4^-}', '{SO4^2-}', 'HF', '{F^-}', '{Na^+}'], valid: [[0, 1], [2, 3]] }],
    steps: [
      'Split the soluble salts. HF is a weak acid and stays as a molecule. {HSO4^-} is only partly ionized, so it stays as {HSO4^-}.',
      'Cancel the spectator {2Na^+}: {HSO4^-} + {F^-} → {SO4^2-} + HF.',
      '{HSO4^-} gives {H^+} to {F^-}. Pairs: {HSO4^-}/{SO4^2-} and HF/{F^-}.'] },
  { slot: 10, pts: 6,
    prompt: 'Is the reaction in question 9 reactant-favored or product-favored?<p class="data">Ka({H2SO4}) ≈ 10³ (strong), Ka({HSO4^-}) = 1.2×10⁻², Ka(HF) = 6.8×10⁻⁴, Ka({HSO3^-}) = 6.5×10⁻⁸</p>',
    parts: [num(18, { label: 'K for the reaction', tol: 0.04, sf: 2, show: '18', traps: [
        { v: 0.057, msg: 'You divided upside down. K = Ka(acid on the left, {HSO4^-}) ÷ Ka(acid on the right, HF).' }] }),
      ch('The reaction is', FAV, 1, { inline: true })],
    steps: [
      'Acid on the left: {HSO4^-}, Ka = 1.2 × 10⁻². Acid on the right: HF, Ka = 6.8 × 10⁻⁴.',
      'K = 1.2 × 10⁻² ÷ 6.8 × 10⁻⁴ = 18.',
      'K > 1 and the weaker acid (HF) is on the right, so the reaction is product-favored.'] },
  { slot: 11, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing pKa in water', ['{H2O}', 'HI', 'HF'], [1, 2, 0]),
      ord('b) Increasing pKb', ['{I^-}', '{OH^-}', '{F^-}'], [1, 2, 0]),
      ord('c) Increasing enthalpy of vaporization', ['{Br2(l)}', '{F2(l)}', '{Cl2(l)}'], [1, 2, 0]),
      ord('d) Increasing surface tension', ['{HOCH2CH2OH(l)}', '{C6H14(l)}', '{CH3CH2OH(l)}'], [1, 2, 0])],
    steps: [
      'a) HI is a strong acid. HF is weak (pKa ≈ 3.2). {H2O} is the weakest (pKa ≈ 14). HI < HF < {H2O}.',
      'b) {OH^-} is a strong base (lowest pKb). {F^-} is the base of weak HF (pKb ≈ 10.8). {I^-} is the base of strong HI, so it barely acts as a base. {OH^-} < {F^-} < {I^-}.',
      'c) Nonpolar halogens: only dispersion, which grows with size. {F2} < {Cl2} < {Br2}.',
      'd) Hexane: dispersion only. Ethanol: one O–H. Ethylene glycol: two O–H, the most H-bonding. {C6H14} < {CH3CH2OH} < {HOCH2CH2OH}.'] },
  { slot: 12, pts: 12,
    prompt: 'Calculate the pH of each solution at 25 °C.',
    parts: [pH(9.12, { label: 'a) 0.40 M aniline, {C6H5NH2}, pKb = 9.37', show: '9.12', traps: [{ v: 4.88, msg: '4.88 is the pOH. pH = 14.00 − 4.88.' }] }),
      pH(0.82, { label: 'b) 0.15 M {HClO4}, pKa = −10', show: '0.82' })],
    steps: [
      'a) Kb = 10^(−9.37) = 4.27 × 10⁻¹⁰. [OH⁻] = √(4.27 × 10⁻¹⁰ × 0.40) = 1.31 × 10⁻⁵ M.',
      'pOH = −log(1.31 × 10⁻⁵) = 4.88, so pH = 14.00 − 4.88 = 9.12.',
      'b) A negative pKa means {HClO4} is a strong acid that ionizes completely, so [H⁺] = 0.15 M.',
      'pH = −log(0.15) = 0.82.'] }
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
      'Count atoms in {(NH4)2SO4}: N = 2, H = 2 × 4 = 8, S = 1, O = 4.',
      'Standard states: {N2(g)}, {H2(g)}, {S8(s)}, {O2(g)}.',
      'Coefficients: {N2} = 2 ÷ 2 = 1, {H2} = 8 ÷ 2 = 4, {S8} = ⅛, {O2} = 4 ÷ 2 = 2.',
      'Answer: {N2(g)} + {4H2(g)} + ⅛ {S8(s)} + {2O2(g)} → {(NH4)2SO4(s)}.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that produces 25.00 g of SiC(s).<div class="eq">{SiO2(s)} + {3C(s)} → SiC(s) + 2CO(g)    ΔH°rxn = +624.7 kJ</div><p class="data">Molar masses: Si = 28.085, C = 12.011 g/mol</p>',
    parts: [num(389.5, { label: 'Enthalpy change', signed: true, unit: 'kJ', tol: 0.015, sf: 4, show: '+389.5 kJ', traps: [
      { v: 15618, msg: 'You multiplied grams by kJ. Convert 25.00 g of SiC to moles first.' },
      { v: 194.8, msg: 'Only 1 mol SiC forms per 624.7 kJ, so there is nothing to divide by here.' }] })],
    steps: [
      'Molar mass of SiC = 28.085 + 12.011 = 40.096 g/mol. Moles = 25.00 ÷ 40.096 = 0.6235 mol.',
      'The +624.7 kJ is for 1 mol SiC.',
      'ΔH = 0.6235 mol × (+624.7 kJ ÷ 1 mol) = +389.5 kJ.'] },
  { slot: 3, pts: 8,
    prompt: 'Use the data table to calculate ΔH°rxn, in kJ, for the combustion of propane<div class="eq">{C3H8(g)} + {5O2(g)} → {3CO2(g)} + {4H2O(l)}</div>',
    data: [['{C3H8(g)}', '−103.8'], ['{O2(g)}', '0'], ['{CO2(g)}', '−393.5'], ['{H2O(l)}', '−285.8']],
    parts: [num(-2219.9, { label: 'ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '−2219.9 kJ', traps: [
      { v: -575.5, msg: 'You left out the coefficients. Multiply {CO2} by 3 and {H2O} by 4 first.' },
      { v: -2427.5, msg: 'You added the reactant term instead of subtracting it. ΔH°rxn = products − reactants.' }] })],
    steps: [
      'Products: 3(−393.5) + 4(−285.8) = −1180.5 − 1143.2 = −2323.7 kJ.',
      'Reactants: −103.8 + 5(0) = −103.8 kJ.',
      'ΔH°rxn = −2323.7 − (−103.8) = −2219.9 kJ.'] },
  { slot: 4, pts: 8,
    prompt: 'Calculate the mass, in grams, of a 500. mL sample of Ne(g) and Xe(g) at 25 °C and 2.00 atm total pressure. The partial pressure of Ne(g) is 1.40 atm.<p class="data">Molar masses: Ne = 20.18, Xe = 131.29 g/mol</p>',
    parts: [num(2.19, { label: 'Mass of the sample', unit: 'g', tol: 0.015, sf: 3, show: '2.19 g', traps: [
      { v: 2187, msg: 'You used 500 L. Convert 500. mL to 0.500 L.' },
      { v: 26.1, msg: 'You used 25 for T. The ideal gas law needs kelvin: 298.15 K.' },
      { v: 4.00, msg: 'You swapped the mole fractions. Ne is 1.40 ÷ 2.00 = 0.700 of the moles.' }] })],
    steps: [
      'Total moles: n = (2.00 atm)(0.500 L) ÷ (0.082057 × 298.15 K) = 0.04087 mol.',
      'χ(Ne) = 1.40 ÷ 2.00 = 0.700 and χ(Xe) = 0.300. So n(Ne) = 0.02861 mol and n(Xe) = 0.01226 mol.',
      'Mass = 0.02861 × 20.18 + 0.01226 × 131.29 = 0.577 + 1.610 = 2.19 g.'] },
  { slot: 5, pts: 8,
    prompt: '{N2O} decomposes on a hot gold surface:<div class="eq">{N2O(g)} → {N2(g)} + ½ {O2(g)}</div>The plot shows [{N2O}] against time. Find the reaction order and the rate constant.',
    figure: { kind: 'plot', x: { label: 'Time, sec', min: 0, max: 1000, ticks: [0, 200, 400, 600, 800, 1000] },
      y: { label: '[N2O], M', min: 0, max: 0.025, ticks: [0, 0.005, 0.010, 0.015, 0.020, 0.025], fmt: 'f3' },
      xs: [0, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000], m: -1.50e-5, b: 0.0200, eq: 'y = −1.50E−05x + 0.0200' },
    parts: [ch('Reaction order', ORDERS, 0, { inline: true }),
      num(1.50e-5, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '1.50 × 10⁻⁵' }),
      ch('Units of k', ['M·s⁻¹', 's⁻¹', 'M⁻¹·s⁻¹', 'M·min⁻¹'], 0, { inline: true })],
    steps: [
      'The straight line is [A] against t, which matches the zero-order law [A] = [A]₀ − kt. The surface is saturated, so the rate does not depend on [{N2O}].',
      'Slope = −k, so k = 1.50 × 10⁻⁵.',
      'The y-axis is in M and the x-axis in s, so k = 1.50 × 10⁻⁵ M/s.'] },
  { slot: 6, pts: 8,
    prompt: 'The reaction {2NO2(g)} + {F2(g)} → {2NO2F(g)} is first order in [{NO2}] and first order in [{F2}]. Write the rate law. Then find the factor by which the initial rate changes if [{NO2}] is cut in half and [{F2}] is tripled.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[NO2]', '[F2]'], answer: [1, 1] },
      num(1.5, { label: 'Rate changes by a factor of', tol: 0.01, show: '1.5', traps: [
        { v: 6, msg: 'Cutting [NO₂] in half multiplies the rate by ½, not 2. Factor = ½ × 3 = 1.5.' },
        { v: 0.75, msg: 'You squared the NO₂ change. The reaction is first order in NO₂, so use (½)¹.' }] })],
    steps: [
      'Rate = k[{NO2}][{F2}]. The coefficient 2 on {NO2} does not set its order; the stated order is 1.',
      'Factor = (½)¹ × (3)¹ = 1.5.'] },
  energyQ({ R: 120, TS1: 200, I: 40, TS2: 100, P: 70 }, { therm: 0, small: 1, large: 3, ts: 0, steps: [
    '{2D} sits below {2A} + B, so the overall reaction is exothermic.',
    'Barriers in diagram units: k₁ = 200 − 120 = 80, k₋₁ = 200 − 40 = 160, k₂ = 100 − 40 = 60, k₋₂ = 100 − 70 = 30.',
    'Biggest barrier → smallest k: k₋₁. Smallest barrier → largest k: k₋₂.',
    'TS₁ is the highest point, and the 80 climb to it from {2A} + B is bigger than the 60 climb from B + C to TS₂. TS₁ controls the rate.'] }),
  { slot: 8, pts: 12,
    prompt: 'Consider the equilibrium<div class="eq">{NH4HS(s)} ⇌ {NH3(g)} + {H2S(g)}    ΔHrxn > 0</div>Write Qc, then predict the shift for each change.',
    parts: [ch('Qc =', ['[{NH3}][{H2S}]', '[{NH3}][{H2S}] / [{NH4HS}]', '[{NH4HS}] / ([{NH3}][{H2S}])', '[{NH3}] + [{H2S}]'], 0),
      shift('a) Add {NH4HS(s)}', 1), shift('b) Raise [{NH3}]', 0), shift('c) Lower [{H2S}]', 2), shift('d) Lower the temperature', 0)],
    steps: [
      'Leave out the solid: Qc = [{NH3}][{H2S}].',
      'Extra solid {NH4HS} does not appear in Q, so there is no change.',
      'More {NH3} (product) shifts left. Removing {H2S} (product) shifts right to replace it.',
      'ΔH > 0, so lowering T shifts left.'] },
  { slot: 9, pts: 6,
    prompt: 'Consider the acid–base reaction<div class="eq">{NaHCO3(aq)} + NaCN(aq) ⇌ {Na2CO3(aq)} + HCN(aq)</div>',
    parts: [ch('a) Balanced net ionic equation', [
        '{HCO3^-(aq)} + {CN^-(aq)} → {CO3^2-(aq)} + HCN(aq)',
        '{NaHCO3(aq)} + NaCN(aq) → {Na2CO3(aq)} + HCN(aq)',
        '{HCO3^-(aq)} + HCN(aq) → {H2CO3(aq)} + {CN^-(aq)}',
        '{H^+(aq)} + {CN^-(aq)} → HCN(aq)'], 0, { w: 2 }),
      { type: 'pair', label: 'b) One conjugate acid–base pair', species: ['{HCO3^-}', '{CO3^2-}', 'HCN', '{CN^-}', '{Na^+}'], valid: [[0, 1], [2, 3]] }],
    steps: [
      'Split the soluble salts. HCN is a weak acid and stays as a molecule.',
      'Cancel the spectator {2Na^+}: {HCO3^-} + {CN^-} → {CO3^2-} + HCN.',
      '{HCO3^-} gives {H^+} to {CN^-}. Pairs: {HCO3^-}/{CO3^2-} and HCN/{CN^-}.'] },
  { slot: 10, pts: 6,
    prompt: 'Is the reaction in question 9 reactant-favored or product-favored?<p class="data">Ka({H2CO3}) = 4.3×10⁻⁷, Ka({HCO3^-}) = 5.6×10⁻¹¹, Ka(HCN) = 4.9×10⁻¹⁰, Ka({NH4^+}) = 5.6×10⁻¹⁰</p>',
    parts: [num(0.11, { label: 'K for the reaction', tol: 0.05, sf: 2, show: '0.11', traps: [
        { v: 8.75, msg: 'You divided upside down. K = Ka(acid on the left, {HCO3^-}) ÷ Ka(acid on the right, HCN).' }] }),
      ch('The reaction is', FAV, 0, { inline: true })],
    steps: [
      'Acid on the left: {HCO3^-}, Ka = 5.6 × 10⁻¹¹. Acid on the right: HCN, Ka = 4.9 × 10⁻¹⁰.',
      'K = 5.6 × 10⁻¹¹ ÷ 4.9 × 10⁻¹⁰ = 0.11.',
      'K < 1 and the stronger acid (HCN) is on the right, so the reaction is reactant-favored.'] },
  { slot: 11, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing pKa in water', ['{H2S}', '{H2SO4}', '{H2SO3}'], [1, 2, 0]),
      ord('b) Increasing pKb', ['{NO3^-}', '{CN^-}', '{NO2^-}'], [1, 2, 0]),
      ord('c) Increasing enthalpy of vaporization', ['{GeH4(l)}', '{CH4(l)}', '{SiH4(l)}'], [1, 2, 0]),
      ord('d) Increasing surface tension', ['{CH3CH2OH(l)}', '{CH3CH2CH3(l)}', '{CH3OCH3(l)}'], [1, 2, 0])],
    steps: [
      'a) {H2SO4} is a strong acid. {H2SO3} is moderately strong (Ka = 1.6 × 10⁻²). {H2S} is weak (Ka = 8.9 × 10⁻⁸). {H2SO4} < {H2SO3} < {H2S}.',
      'b) {CN^-} is the base of very weak HCN, so it is the strongest base. {NO2^-} comes from weak {HNO2}. {NO3^-} comes from strong {HNO3}. {CN^-} < {NO2^-} < {NO3^-}.',
      'c) Nonpolar hydrides: only dispersion, which grows with molar mass. {CH4} < {SiH4} < {GeH4}.',
      'd) Propane: dispersion only. Dimethyl ether: dipole–dipole. Ethanol: H-bonding. {CH3CH2CH3} < {CH3OCH3} < {CH3CH2OH}.'] },
  { slot: 12, pts: 12,
    prompt: 'Calculate the pH of each solution at 25 °C.',
    parts: [pH(9.52, { label: 'a) 0.10 M hydroxylamine, {NH2OH}, pKb = 7.96', show: '9.52', traps: [{ v: 4.48, msg: '4.48 is the pOH. pH = 14.00 − 4.48.' }] }),
      pH(12.60, { label: 'b) 0.020 M {Ca(OH)2}, fully dissociated', show: '12.60', traps: [{ v: 12.30, msg: 'Each {Ca(OH)2} gives 2 OH⁻, so [OH⁻] = 2 × 0.020 = 0.040 M.' }] })],
    steps: [
      'a) Kb = 10^(−7.96) = 1.10 × 10⁻⁸. [OH⁻] = √(1.10 × 10⁻⁸ × 0.10) = 3.31 × 10⁻⁵ M.',
      'pOH = −log(3.31 × 10⁻⁵) = 4.48, so pH = 14.00 − 4.48 = 9.52.',
      'b) [OH⁻] = 2 × 0.020 = 0.040 M, so pOH = −log(0.040) = 1.40.',
      'pH = 14.00 − 1.40 = 12.60.'] }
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
      'Count atoms in {Na2S2O3}: Na = 2, S = 2, O = 3.',
      'Standard states: Na(s), {S8(s)}, {O2(g)}.',
      'Coefficients: Na = 2, {S8} = 2 ÷ 8 = ¼, {O2} = 3 ÷ 2 = 3/2.',
      'Answer: 2Na(s) + ¼ {S8(s)} + 3/2 {O2(g)} → {Na2S2O3(s)}.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that produces 25.00 g of {NH3(g)}.<div class="eq">{N2(g)} + {3H2(g)} → {2NH3(g)}    ΔH°rxn = −92.2 kJ</div><p class="data">Molar masses: N = 14.007, H = 1.008 g/mol</p>',
    parts: [num(-67.7, { label: 'Enthalpy change', signed: true, unit: 'kJ', sf: 3, show: '−67.7 kJ', traps: [
      { v: -135.3, msg: 'The −92.2 kJ is for 2 mol {NH3}. Divide by 2 to get the heat per mole of {NH3}.' },
      { v: -2305, msg: 'You multiplied grams by kJ. Convert 25.00 g of {NH3} to moles first.' }] })],
    steps: [
      'Molar mass of {NH3} = 14.007 + 3(1.008) = 17.031 g/mol. Moles = 25.00 ÷ 17.031 = 1.468 mol.',
      'The −92.2 kJ is for 2 mol {NH3}, which is −46.1 kJ per mol {NH3}.',
      'ΔH = 1.468 mol × (−92.2 kJ ÷ 2 mol) = −67.7 kJ.'] },
  { slot: 3, pts: 8,
    prompt: 'Use the data table to calculate ΔH°rxn, in kJ, for<div class="eq">{4NH3(g)} + {5O2(g)} → {4NO(g)} + {6H2O(g)}</div>',
    data: [['{NH3(g)}', '−45.9'], ['{O2(g)}', '0'], ['{NO(g)}', '91.3'], ['{H2O(g)}', '−241.8'], ['{H2O(l)}', '−285.8']],
    parts: [num(-902.0, { label: 'ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '−902.0 kJ', traps: [
      { v: -104.6, msg: 'You left out the coefficients. Multiply each ΔH°f by its coefficient (4, 5, 4, 6) first.' },
      { v: -1166.0, msg: 'You used ΔH°f of {H2O(l)}. The water in this equation is a gas, so use {H2O(g)}.' },
      { v: -1269.2, msg: 'You added the reactant term instead of subtracting it. ΔH°rxn = products − reactants.' }] })],
    steps: [
      'Products: 4(91.3) + 6(−241.8) = 365.2 − 1450.8 = −1085.6 kJ. Water is {H2O(g)} here, so the {H2O(l)} value is a distractor.',
      'Reactants: 4(−45.9) + 5(0) = −183.6 kJ.',
      'ΔH°rxn = −1085.6 − (−183.6) = −902.0 kJ.'] },
  { slot: 4, pts: 8,
    prompt: 'Calculate the mass, in grams, of a 750. mL sample of {CH4(g)} and {C3H8(g)} at 35 °C and 1.50 atm total pressure. The partial pressure of {CH4(g)} is 1.20 atm.<p class="data">Molar masses: {CH4} = 16.04, {C3H8} = 44.10 g/mol</p>',
    parts: [num(0.963, { label: 'Mass of the sample', unit: 'g', tol: 0.015, sf: 3, show: '0.963 g', traps: [
      { v: 963, msg: 'You used 750 L. Convert 750. mL to 0.750 L.' },
      { v: 8.48, msg: 'You used 35 for T. The ideal gas law needs kelvin: 35 + 273.15 = 308.15 K.' },
      { v: 1.71, msg: 'You swapped the mole fractions. {CH4} is 1.20 ÷ 1.50 = 0.800 of the moles.' }] })],
    steps: [
      'Total moles: n = (1.50 atm)(0.750 L) ÷ (0.082057 × 308.15 K) = 0.04449 mol.',
      'χ({CH4}) = 1.20 ÷ 1.50 = 0.800 and χ({C3H8}) = 0.200. So n({CH4}) = 0.03559 mol and n({C3H8}) = 0.008898 mol.',
      'Mass = 0.03559 × 16.04 + 0.008898 × 44.10 = 0.571 + 0.392 = 0.963 g.'] },
  { slot: 5, pts: 8,
    prompt: 'Cyclopropane, {C3H6}, rearranges to propene at 500 °C:<div class="eq">cyclopropane(g) → propene(g)</div>The plot shows ln[cyclopropane] against time. Find the reaction order and the rate constant.',
    figure: { kind: 'plot', x: { label: 'Time, min', min: 0, max: 60, ticks: [0, 10, 20, 30, 40, 50, 60] },
      y: { label: 'ln[C3H6]', min: -3.4, max: -1.0, ticks: [-3.4, -3.0, -2.6, -2.2, -1.8, -1.4, -1.0], fmt: 'f1' },
      xs: [0, 6, 12, 18, 24, 30, 36, 42, 48, 54, 60], m: -0.0350, b: -1.200, eq: 'y = −0.0350x − 1.200' },
    parts: [ch('Reaction order', ORDERS, 1, { inline: true }),
      num(0.0350, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '0.0350' }),
      ch('Units of k', ['min⁻¹', 's⁻¹', 'M·min⁻¹', 'M⁻¹·min⁻¹'], 0, { inline: true })],
    steps: [
      'The straight line is ln[A] against t, which matches the first-order law ln[A] = −kt + ln[A]₀.',
      'Slope = −k, so k = 0.0350.',
      'ln has no units and the x-axis is in min, so k = 0.0350 min⁻¹.'] },
  { slot: 6, pts: 8,
    prompt: 'The reaction {2NO(g)} + {O2(g)} → {2NO2(g)} is second order in [NO] and first order in [{O2}]. Write the rate law. Then find the factor by which the initial rate changes if [NO] is cut in half and [{O2}] is quadrupled.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[NO]', '[O2]'], answer: [2, 1] },
      num(1, { label: 'Rate changes by a factor of', tol: 0.01, show: '1 (no change)', traps: [
        { v: 2, msg: 'NO is second order, so halving it multiplies the rate by (½)² = ¼, not ½. Factor = ¼ × 4 = 1.' },
        { v: 0.25, msg: 'You squared the NO change but forgot that [O₂] was quadrupled. Multiply by 4.' }] })],
    steps: [
      'Rate = k[NO]²[{O2}].',
      'Factor = (½)² × (4)¹ = ¼ × 4 = 1. The two changes cancel, so the rate stays the same.'] },
  energyQ({ R: 20, TS1: 130, I: 60, TS2: 110, P: 80 }, { therm: 1, small: 0, large: 3, ts: 0, steps: [
    '{2D} sits above {2A} + B, so the overall reaction is endothermic.',
    'Barriers in diagram units: k₁ = 130 − 20 = 110, k₋₁ = 130 − 60 = 70, k₂ = 110 − 60 = 50, k₋₂ = 110 − 80 = 30.',
    'Biggest barrier → smallest k: k₁. Smallest barrier → largest k: k₋₂.',
    'TS₁ is the highest point, and the 110 climb to it from the {2A} + B valley is the biggest climb on the path. TS₁ controls the rate.'] }),
  { slot: 8, pts: 12,
    prompt: 'Consider the equilibrium<div class="eq">{2SO2(g)} + {O2(g)} ⇌ {2SO3(g)}    ΔHrxn < 0</div>Write Qc, then predict the shift for each change.',
    parts: [ch('Qc =', ['[{SO3}]^2 / ([{SO2}]^2[{O2}])', '[{SO2}]^2[{O2}] / [{SO3}]^2', '[{SO3}] / ([{SO2}][{O2}])', '2[{SO3}] / (2[{SO2}][{O2}])'], 0),
      shift('a) Lower the pressure', 0), shift('b) Raise [{O2}]', 2), shift('c) Lower [{SO3}]', 2), shift('d) Raise the temperature', 0)],
    steps: [
      'Coefficients become powers: Qc = [{SO3}]² ÷ ([{SO2}]²[{O2}]).',
      'Left side has 3 mol of gas and the right side has 2. Lowering pressure shifts toward more moles: left.',
      'More {O2} (reactant) shifts right. Removing {SO3} (product) shifts right to replace it.',
      'ΔH < 0 means heat is a product. Raising T shifts left.'] },
  { slot: 9, pts: 6,
    prompt: 'Consider the acid–base reaction<div class="eq">{NaH2PO4(aq)} + NaCN(aq) ⇌ {Na2HPO4(aq)} + HCN(aq)</div>',
    parts: [ch('a) Balanced net ionic equation', [
        '{H2PO4^-(aq)} + {CN^-(aq)} → {HPO4^2-(aq)} + HCN(aq)',
        '{NaH2PO4(aq)} + NaCN(aq) → {Na2HPO4(aq)} + HCN(aq)',
        '{HPO4^2-(aq)} + HCN(aq) → {H2PO4^-(aq)} + {CN^-(aq)}',
        '{2Na^+(aq)} + {H2PO4^-(aq)} + {CN^-(aq)} → {2Na^+(aq)} + {HPO4^2-(aq)} + HCN(aq)'], 0, { w: 2 }),
      { type: 'pair', label: 'b) One conjugate acid–base pair', species: ['{HPO4^2-}', '{H2PO4^-}', '{CN^-}', 'HCN', '{Na^+}'], valid: [[1, 0], [3, 2]] }],
    steps: [
      'Split the soluble salts. HCN is a weak acid, so it stays as a molecule.',
      'Cancel the spectator {2Na^+}: {H2PO4^-} + {CN^-} → {HPO4^2-} + HCN.',
      '{H2PO4^-} gives {H^+} to {CN^-}. Pairs: {H2PO4^-}/{HPO4^2-} and HCN/{CN^-}.'] },
  { slot: 10, pts: 6,
    prompt: 'Is the reaction in question 9 reactant-favored or product-favored?<p class="data">Ka({H3PO4}) = 7.5×10⁻³, Ka({H2PO4^-}) = 6.2×10⁻⁸, Ka({HPO4^2-}) = 4.8×10⁻¹³, Ka(HCN) = 4.9×10⁻¹⁰</p>',
    parts: [num(127, { label: 'K for the reaction', tol: 0.04, sf: 2, show: '1.3 × 10²', traps: [
        { v: 7.9e-3, msg: 'You divided upside down. K = Ka(acid on the left, {H2PO4^-}) ÷ Ka(acid on the right, HCN).' }] }),
      ch('The reaction is', FAV, 1, { inline: true })],
    steps: [
      'Acid on the left: {H2PO4^-}, Ka = 6.2 × 10⁻⁸. Acid on the right: HCN, Ka = 4.9 × 10⁻¹⁰.',
      'K = 6.2 × 10⁻⁸ ÷ 4.9 × 10⁻¹⁰ = 1.3 × 10².',
      'K > 1 and the weaker acid (HCN) is on the right, so the reaction is product-favored. Ka({H3PO4}) and Ka({HPO4^2-}) are distractors.'] },
  { slot: 11, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing pKa in water', ['{CH3COOH}', 'HCl', '{H2O}'], [1, 0, 2]),
      ord('b) Increasing pKb', ['{HCO3^-}', '{ClO4^-}', '{CO3^2-}'], [2, 0, 1]),
      ord('c) Increasing enthalpy of vaporization', ['{H2O(l)}', '{H2S(l)}', '{H2Se(l)}'], [1, 2, 0]),
      ord('d) Increasing surface tension', ['{C5H12(l)}', '{C3H5(OH)3(l)}', '{CH3CH2CH2CH2OH(l)}'], [0, 2, 1])],
    steps: [
      'a) HCl is a strong acid (lowest pKa). Acetic acid is weak (pKa ≈ 4.7). {H2O} is the weakest (pKa ≈ 14). HCl < {CH3COOH} < {H2O}.',
      'b) {CO3^2-} is the base of very weak {HCO3^-} (pKb ≈ 3.7). {HCO3^-} is the base of {H2CO3} (pKb ≈ 7.6). {ClO4^-} is the base of strong {HClO4}, so it barely acts as a base. {CO3^2-} < {HCO3^-} < {ClO4^-}.',
      'c) {H2S} and {H2Se} have no H-bonding, so dispersion decides and it grows with size: {H2S} < {H2Se}. {H2O} H-bonds and is far above both. {H2S} < {H2Se} < {H2O}.',
      'd) Pentane: dispersion only. Butanol: one O–H. Glycerol: three O–H, the most H-bonding. {C5H12} < {CH3CH2CH2CH2OH} < {C3H5(OH)3}.'] },
  { slot: 12, pts: 12,
    prompt: 'Calculate the pH of each solution at 25 °C.',
    parts: [pH(11.60, { label: 'a) 0.25 M trimethylamine, {(CH3)3N}, pKb = 4.19', show: '11.60', traps: [{ v: 2.40, msg: '2.40 is the pOH. pH = 14.00 − 2.40.' }] }),
      pH(2.30, { label: 'b) 0.0050 M HBr, pKa = −9', show: '2.30' })],
    steps: [
      'a) Kb = 10^(−4.19) = 6.46 × 10⁻⁵. [OH⁻] = √(6.46 × 10⁻⁵ × 0.25) = 4.02 × 10⁻³ M, under 5% of 0.25 M, so the shortcut holds.',
      'pOH = −log(4.02 × 10⁻³) = 2.40, so pH = 14.00 − 2.40 = 11.60.',
      'b) A negative pKa means HBr is a strong acid that ionizes completely, so [H⁺] = 0.0050 M.',
      'pH = −log(0.0050) = 2.30.'] }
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
      'Count atoms in {XeO2F2}: Xe = 1, O = 2, F = 2.',
      'Standard states: Xe(g) (noble gases are single atoms), {O2(g)}, {F2(g)}.',
      'Coefficients: Xe = 1, {O2} = 2 ÷ 2 = 1, {F2} = 2 ÷ 2 = 1.',
      'Answer: Xe(g) + {O2(g)} + {F2(g)} → {XeO2F2(s)}.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that produces 25.00 g of {H2O(g)}.<div class="eq">{Fe2O3(s)} + {3H2(g)} → 2Fe(s) + {3H2O(g)}    ΔH°rxn = +98.8 kJ</div><p class="data">Molar masses: H = 1.008, O = 15.999 g/mol</p>',
    parts: [num(45.7, { label: 'Enthalpy change', signed: true, unit: 'kJ', sf: 3, show: '+45.7 kJ', traps: [
      { v: 137.1, msg: 'You used 98.8 kJ per mole of {H2O}. The 98.8 kJ is for 3 mol {H2O}, so divide by 3.' },
      { v: 68.6, msg: 'You divided by 2, the coefficient of Fe. Use the coefficient of the substance you have grams of: 3 for {H2O}.' },
      { v: 2470, msg: 'You multiplied grams by kJ. Convert 25.00 g of {H2O} to moles first.' }] })],
    steps: [
      'Molar mass of {H2O} = 2(1.008) + 15.999 = 18.015 g/mol. Moles = 25.00 ÷ 18.015 = 1.388 mol.',
      'The +98.8 kJ is for 3 mol {H2O}, which is +32.93 kJ per mol {H2O}.',
      'ΔH = 1.388 mol × (+98.8 kJ ÷ 3 mol) = +45.7 kJ. The sign stays positive because the reaction is endothermic.'] },
  { slot: 3, pts: 8,
    prompt: 'Use the data table to calculate ΔH°rxn, in kJ, for the decomposition of baking soda<div class="eq">{2NaHCO3(s)} → {Na2CO3(s)} + {CO2(g)} + {H2O(g)}</div>',
    data: [['{NaHCO3(s)}', '−950.8'], ['{Na2CO3(s)}', '−1130.7'], ['{CO2(g)}', '−393.5'], ['{H2O(g)}', '−241.8']],
    parts: [num(135.6, { label: 'ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '+135.6 kJ', traps: [
      { v: -815.2, msg: 'You left out the coefficients. {NaHCO3} has a coefficient of 2.' }] })],
    steps: [
      'Products: −1130.7 + (−393.5) + (−241.8) = −1766.0 kJ.',
      'Reactants: 2(−950.8) = −1901.6 kJ.',
      'ΔH°rxn = −1766.0 − (−1901.6) = +135.6 kJ.'] },
  { slot: 4, pts: 8,
    prompt: 'Calculate the mass, in grams, of 20.0 L of a diving mixture of He(g) and {O2(g)} at 25 °C and 3.00 atm total pressure. The partial pressure of {O2(g)} is 0.60 atm.<p class="data">Molar masses: He = 4.003, {O2} = 32.00 g/mol</p>',
    parts: [num(23.5, { label: 'Mass of the mixture', unit: 'g', tol: 0.015, sf: [2, 3], show: '23.5 g', traps: [
      { v: 281, msg: 'You used 25 for T. The ideal gas law needs kelvin: 298.15 K.' },
      { v: 64.7, msg: 'You swapped the mole fractions. {O2} is 0.60 ÷ 3.00 = 0.200 of the moles, not He.' },
      { v: 51.0, msg: '0.60 atm is a partial pressure, not a mole fraction. χ({O2}) = 0.60 ÷ 3.00 = 0.200.' }] })],
    steps: [
      'Total moles: n = (3.00 atm)(20.0 L) ÷ (0.082057 × 298.15 K) = 2.452 mol.',
      'χ({O2}) = 0.60 ÷ 3.00 = 0.200 and χ(He) = 0.800. So n({O2}) = 0.4905 mol and n(He) = 1.962 mol.',
      'Mass = 0.4905 × 32.00 + 1.962 × 4.003 = 15.70 + 7.85 = 23.5 g.'] },
  { slot: 5, pts: 8,
    prompt: 'In the liver, ethanol is oxidized by an enzyme that is saturated at these concentrations:<div class="eq">{C2H5OH} + NAD⁺ → {CH3CHO} + NADH + {H^+}</div>The plot shows [{C2H5OH}] against time. Find the reaction order and the rate constant.',
    figure: { kind: 'plot', x: { label: 'Time, min', min: 0, max: 200, ticks: [0, 50, 100, 150, 200] },
      y: { label: '[C2H5OH], M', min: 0, max: 2.5e-2, ticks: [0, 5e-3, 1e-2, 1.5e-2, 2e-2, 2.5e-2], fmt: 'sci' },
      xs: [0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200], m: -5.40e-5, b: 2.00e-2, eq: 'y = −5.40E−05x + 2.00E−02' },
    parts: [ch('Reaction order', ORDERS, 0, { inline: true }),
      num(5.40e-5, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '5.40 × 10⁻⁵' }),
      ch('Units of k', ['M·min⁻¹', 'min⁻¹', 'M⁻¹·min⁻¹', 'M·s⁻¹'], 0, { inline: true })],
    steps: [
      'The straight line is [A] against t, which matches the zero-order law [A] = [A]₀ − kt. The enzyme is saturated, so the rate does not depend on [{C2H5OH}].',
      'Slope = −k, so k = 5.40 × 10⁻⁵.',
      'The y-axis is in M and the x-axis in min, so k = 5.40 × 10⁻⁵ M/min.'] },
  { slot: 6, pts: 8,
    prompt: 'The reaction {2HgCl2(aq)} + {C2O4^2-(aq)} → {2Cl^-(aq)} + {2CO2(g)} + {Hg2Cl2(s)} is first order in [{HgCl2}] and second order in [{C2O4^2-}]. Write the rate law. Then find the factor by which the initial rate changes if [{HgCl2}] is doubled and [{C2O4^2-}] is cut in half.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[HgCl2]', '[C2O4^2-]'], answer: [1, 2] },
      num(0.5, { label: 'Rate changes by a factor of', tol: 0.01, show: '0.5', traps: [
        { v: 1, msg: 'Oxalate is second order, so halving it multiplies the rate by (½)² = ¼, not ½. Factor = 2 × ¼ = 0.5.' },
        { v: 0.25, msg: 'You squared the oxalate change but forgot that [HgCl₂] was doubled. Multiply by 2.' }] })],
    steps: [
      'Rate = k[{HgCl2}][{C2O4^2-}]². The coefficient 2 on {HgCl2} does not set its order; the stated order is 1.',
      'Factor = (2)¹ × (½)² = 2 × ¼ = 0.5. The rate is cut in half.'] },
  energyQ({ R: 90, TS1: 140, I: 70, TS2: 175, P: 20 }, { therm: 0, small: 3, large: 0, ts: 1, steps: [
    '{2D} sits below {2A} + B, so the overall reaction is exothermic.',
    'Barriers in diagram units: k₁ = 140 − 90 = 50, k₋₁ = 140 − 70 = 70, k₂ = 175 − 70 = 105, k₋₂ = 175 − 20 = 155.',
    'Biggest barrier → smallest k: k₋₂. Smallest barrier → largest k: k₁.',
    'TS₂ is the highest point, and the 105 climb to it from the B + C valley is the biggest climb on the path. TS₂ controls the rate.'] }),
  { slot: 8, pts: 12,
    prompt: 'Consider the equilibrium<div class="eq">{PbCl2(s)} ⇌ {Pb^2+(aq)} + {2Cl^-(aq)}    ΔHrxn > 0</div>Write Qc, then predict the shift for each change. {Pb(NO3)2} and {AgNO3} are water-soluble; AgCl is not.',
    parts: [ch('Qc =', ['[{Pb^2+}][{Cl^-}]^2', '[{Pb^2+}][{Cl^-}]^2 / [{PbCl2}]', '[{Pb^2+}][{Cl^-}]', '[{PbCl2}] / ([{Pb^2+}][{Cl^-}]^2)'], 0),
      shift('a) Add {Pb(NO3)2(s)}', 0), shift('b) Add {PbCl2(s)}', 1), shift('c) Add {AgNO3(s)}', 2), shift('d) Lower the temperature', 0)],
    steps: [
      'Leave out the solid: Qc = [{Pb^2+}][{Cl^-}]².',
      '{Pb(NO3)2} dissolves and adds {Pb^2+}, a product, so the equilibrium shifts left. Extra solid {PbCl2} does not appear in Q, so there is no change.',
      '{AgNO3} adds {Ag^+}, which pulls {Cl^-} out as AgCl(s). Removing a product shifts right.',
      'ΔH > 0 means heat is a reactant. Lowering T removes heat, so the equilibrium shifts left.'] },
  { slot: 9, pts: 6,
    prompt: 'Consider the acid–base reaction<div class="eq">{NH4Cl(aq)} + NaF(aq) ⇌ {NH3(aq)} + HF(aq) + NaCl(aq)</div>',
    parts: [ch('a) Balanced net ionic equation', [
        '{NH4^+(aq)} + {F^-(aq)} → {NH3(aq)} + HF(aq)',
        '{NH4Cl(aq)} + NaF(aq) → {NH3(aq)} + HF(aq) + NaCl(aq)',
        '{NH3(aq)} + HF(aq) → {NH4^+(aq)} + {F^-(aq)}',
        '{NH4^+(aq)} + {Cl^-(aq)} + {Na^+(aq)} + {F^-(aq)} → {NH3(aq)} + HF(aq) + {Na^+(aq)} + {Cl^-(aq)}'], 0, { w: 2 }),
      { type: 'pair', label: 'b) One conjugate acid–base pair', species: ['HF', '{NH3}', '{F^-}', '{NH4^+}', '{Cl^-}'], valid: [[0, 2], [3, 1]] }],
    steps: [
      'Split the soluble salts. HF is a weak acid and {NH3} is a weak base, so both stay as molecules.',
      'Cancel the spectators {Na^+} and {Cl^-}: {NH4^+} + {F^-} → {NH3} + HF.',
      '{NH4^+} gives {H^+} to {F^-}. Pairs: {NH4^+}/{NH3} and HF/{F^-}.'] },
  { slot: 10, pts: 6,
    prompt: 'Is the reaction in question 9 reactant-favored or product-favored?<p class="data">Ka(HF) = 6.8×10⁻⁴, Ka({NH4^+}) = 5.6×10⁻¹⁰, Ka(HCN) = 4.9×10⁻¹⁰, Ka({HSO4^-}) = 1.2×10⁻²</p>',
    parts: [num(8.2e-7, { label: 'K for the reaction', tol: 0.04, sf: 2, show: '8.2 × 10⁻⁷', traps: [
        { v: 1.2e6, msg: 'You divided upside down. K = Ka(acid on the left, {NH4^+}) ÷ Ka(acid on the right, HF).' }] }),
      ch('The reaction is', FAV, 0, { inline: true })],
    steps: [
      'Acid on the left: {NH4^+}, Ka = 5.6 × 10⁻¹⁰. Acid on the right: HF, Ka = 6.8 × 10⁻⁴.',
      'K = 5.6 × 10⁻¹⁰ ÷ 6.8 × 10⁻⁴ = 8.2 × 10⁻⁷.',
      'K < 1 and the weaker acid ({NH4^+}) is on the left, so the reaction is reactant-favored. Ka(HCN) and Ka({HSO4^-}) are distractors.'] },
  { slot: 11, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing pKa in water', ['{H3PO4}', '{HNO3}', '{H2CO3}'], [1, 0, 2]),
      ord('b) Increasing pKb', ['{HSO4^-}', '{F^-}', '{CN^-}'], [2, 1, 0]),
      ord('c) Increasing enthalpy of vaporization', ['{CH3CH2CH2OH(l)}', '{CH3COCH3(l)}', '{CH3CH2CH2CH3(l)}'], [2, 1, 0]),
      ord('d) Increasing surface tension', ['{CH3OCH3(l)}', '{C2H6(l)}', '{H2O(l)}'], [1, 0, 2])],
    steps: [
      'a) {HNO3} is a strong acid (lowest pKa). {H3PO4} is weak (pKa ≈ 2.1). {H2CO3} is weaker still (pKa ≈ 6.4). {HNO3} < {H3PO4} < {H2CO3}.',
      'b) {CN^-} is the base of very weak HCN (pKb ≈ 4.7). {F^-} is the base of weak HF (pKb ≈ 10.8). {HSO4^-} is the base of strong {H2SO4}, so it barely acts as a base. {CN^-} < {F^-} < {HSO4^-}.',
      'c) All about 58–60 g/mol. Butane has dispersion only, acetone adds dipole–dipole, 1-propanol adds H-bonding. {CH3CH2CH2CH3} < {CH3COCH3} < {CH3CH2CH2OH}.',
      'd) {C2H6}: dispersion only. {CH3OCH3}: dipole–dipole. {H2O}: H-bonding. {C2H6} < {CH3OCH3} < {H2O}.'] },
  { slot: 12, pts: 12,
    prompt: 'Calculate the pH of each solution at 25 °C.',
    parts: [pH(10.57, { label: 'a) 0.080 M hydrazine, {N2H4}, pKb = 5.77', show: '10.57', traps: [{ v: 3.43, msg: '3.43 is the pOH. pH = 14.00 − 3.43.' }] }),
      pH(12.85, { label: 'b) 0.035 M {Sr(OH)2}, fully dissociated', show: '12.85', traps: [{ v: 12.54, msg: 'Each {Sr(OH)2} gives 2 OH⁻, so [OH⁻] = 2 × 0.035 = 0.070 M.' }, { v: 1.15, msg: '1.15 is the pOH. pH = 14.00 − 1.15.' }] })],
    steps: [
      'a) Kb = 10^(−5.77) = 1.70 × 10⁻⁶. [OH⁻] = √(1.70 × 10⁻⁶ × 0.080) = 3.69 × 10⁻⁴ M.',
      'pOH = −log(3.69 × 10⁻⁴) = 3.43, so pH = 14.00 − 3.43 = 10.57.',
      'b) [OH⁻] = 2 × 0.035 = 0.070 M, so pOH = −log(0.070) = 1.15.',
      'pH = 14.00 − 1.15 = 12.85.'] }
] }
];

/* ---------- Topic practice: 5 sets x 12 problem types, used only by practice mode ----------
   These questions appear in no exam, so practicing a topic never repeats an exam question.
   Each question stands alone (slot 10 restates its reaction) because practice shows them one at a time. */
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
      'Count atoms in {KClO3}: K = 1, Cl = 1, O = 3.',
      'Standard states: K(s), {Cl2(g)}, {O2(g)}.',
      'Coefficients: K = 1, {Cl2} = 1 ÷ 2 = ½, {O2} = 3 ÷ 2 = 3/2.',
      'Answer: K(s) + ½ {Cl2(g)} + 3/2 {O2(g)} → {KClO3(s)}.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that produces 25.00 g of {H2O(l)}.<div class="eq">{CH4(g)} + {2O2(g)} → {CO2(g)} + {2H2O(l)}    ΔH°rxn = −890.3 kJ</div><p class="data">Molar masses: H = 1.008, O = 15.999 g/mol</p>',
    parts: [num(-617.7, { label: 'Enthalpy change', signed: true, unit: 'kJ', sf: 4, show: '−617.7 kJ', traps: [
      { v: -1235, msg: 'The −890.3 kJ is for 2 mol {H2O}. Divide by 2 to get the heat per mole of {H2O}.' },
      { v: -22258, msg: 'You multiplied grams by kJ. Convert 25.00 g of {H2O} to moles first.' }] })],
    steps: [
      'Molar mass of {H2O} = 2(1.008) + 15.999 = 18.015 g/mol. Moles = 25.00 ÷ 18.015 = 1.388 mol.',
      'The −890.3 kJ is for 2 mol {H2O}, which is −445.2 kJ per mol {H2O}.',
      'ΔH = 1.388 mol × (−890.3 kJ ÷ 2 mol) = −617.7 kJ.'] },
  { slot: 3, pts: 8,
    prompt: 'Use the data table to calculate ΔH°rxn, in kJ, for the combustion of ethanol<div class="eq">{C2H5OH(l)} + {3O2(g)} → {2CO2(g)} + {3H2O(l)}</div>',
    data: [['{C2H5OH(l)}', '−277.6'], ['{O2(g)}', '0'], ['{CO2(g)}', '−393.5'], ['{H2O(l)}', '−285.8']],
    parts: [num(-1366.8, { label: 'ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '−1366.8 kJ', traps: [
      { v: -401.7, msg: 'You left out the coefficients. Multiply {CO2} by 2 and {H2O} by 3 first.' },
      { v: -1922.0, msg: 'You added the reactant term instead of subtracting it. ΔH°rxn = products − reactants.' }] })],
    steps: [
      'Products: 2(−393.5) + 3(−285.8) = −787.0 − 857.4 = −1644.4 kJ.',
      'Reactants: −277.6 + 3(0) = −277.6 kJ.',
      'ΔH°rxn = −1644.4 − (−277.6) = −1366.8 kJ.'] },
  { slot: 4, pts: 8,
    prompt: 'Calculate the mass, in grams, of 5.00 L of a mixture of {N2(g)} and {CO2(g)} at 25 °C and 0.800 atm total pressure. The partial pressure of {CO2(g)} is 0.200 atm.<p class="data">Molar masses: {N2} = 28.01, {CO2} = 44.01 g/mol</p>',
    parts: [num(5.23, { label: 'Mass of the mixture', unit: 'g', tol: 0.015, sf: 3, show: '5.23 g', traps: [
      { v: 62.4, msg: 'You used 25 for T. The ideal gas law needs kelvin: 298.15 K.' },
      { v: 6.54, msg: 'You swapped the mole fractions. {CO2} is 0.200 ÷ 0.800 = 0.250 of the moles, not {N2}.' }] })],
    steps: [
      'Total moles: n = (0.800 atm)(5.00 L) ÷ (0.082057 × 298.15 K) = 0.1635 mol.',
      'χ({CO2}) = 0.200 ÷ 0.800 = 0.250 and χ({N2}) = 0.750. So n({CO2}) = 0.04087 mol and n({N2}) = 0.1226 mol.',
      'Mass = 0.04087 × 44.01 + 0.1226 × 28.01 = 1.80 + 3.43 = 5.23 g.'] },
  { slot: 5, pts: 8,
    prompt: 'Ethyl acetate and NaOH, taken in a 1:1 mole ratio, react in water:<div class="eq">{CH3COOC2H5} + {OH^-} → {CH3COO^-} + {C2H5OH}</div>The plot shows 1/[{OH^-}] against time. Find the reaction order and the rate constant.',
    figure: { kind: 'plot', x: { label: 'Time, min', min: 0, max: 10, ticks: [0, 2, 4, 6, 8, 10] },
      y: { label: '1/[OH^-]', min: 0, max: 100, ticks: [0, 20, 40, 60, 80, 100], fmt: 'int' },
      xs: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], m: 6.60, b: 20.0, eq: 'y = 6.60x + 20.0' },
    parts: [ch('Reaction order', ORDERS, 2, { inline: true }),
      num(6.60, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '6.60' }),
      ch('Units of k', ['M⁻¹·min⁻¹', 'min⁻¹', 'M·min⁻¹', 'M⁻¹·s⁻¹'], 0, { inline: true })],
    steps: [
      'The straight line is 1/[A] against t, which matches the second-order law 1/[A] = kt + 1/[A]₀.',
      'For second order, k = slope = 6.60.',
      'The y-axis is in M⁻¹ and the x-axis in min, so k = 6.60 M⁻¹·min⁻¹.'] },
  { slot: 6, pts: 8,
    prompt: 'The reaction {CH3Br(aq)} + {OH^-(aq)} → {CH3OH(aq)} + {Br^-(aq)} is first order in [{CH3Br}] and first order in [{OH^-}]. Write the rate law. Then find the factor by which the initial rate changes if [{CH3Br}] is tripled and [NaOH] is doubled.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[CH3Br]', '[OH^-]'], answer: [1, 1] },
      num(6, { label: 'Rate changes by a factor of', tol: 0.01, show: '6', traps: [
        { v: 5, msg: 'You added the factors. Multiply them: 3 × 2 = 6.' },
        { v: 3, msg: 'NaOH supplies {OH^-}, so doubling [NaOH] doubles [{OH^-}] too. Factor = 3 × 2 = 6.' }] })],
    steps: [
      'Rate = k[{CH3Br}][{OH^-}].',
      'NaOH is a strong base, so doubling it doubles [{OH^-}].',
      'Factor = (3)¹ × (2)¹ = 6.'] },
  energyQ({ R: 30, TS1: 150, I: 10, TS2: 90, P: 60 }, { therm: 1, small: 1, large: 3, ts: 0, steps: [
    '{2D} sits above {2A} + B, so the overall reaction is endothermic.',
    'Barriers in diagram units: k₁ = 150 − 30 = 120, k₋₁ = 150 − 10 = 140, k₂ = 90 − 10 = 80, k₋₂ = 90 − 60 = 30.',
    'Biggest barrier → smallest k: k₋₁. Smallest barrier → largest k: k₋₂.',
    'TS₁ is the highest point, and the 120 climb to it from {2A} + B is bigger than the 80 climb from B + C to TS₂. TS₁ controls the rate.'] }),
  { slot: 8, pts: 12,
    prompt: 'Consider the equilibrium<div class="eq">{2NO2(g)} ⇌ {N2O4(g)}    ΔHrxn < 0</div>Write Qc, then predict the shift for each change.',
    parts: [ch('Qc =', ['[{N2O4}] / [{NO2}]^2', '[{NO2}]^2 / [{N2O4}]', '[{N2O4}] / [{NO2}]', '[{N2O4}] / 2[{NO2}]'], 0),
      shift('a) Raise the pressure', 2), shift('b) Raise [{N2O4}]', 0), shift('c) Lower [{NO2}]', 0), shift('d) Lower the temperature', 2)],
    steps: [
      'Coefficients become powers: Qc = [{N2O4}] ÷ [{NO2}]².',
      'Left side has 2 mol of gas and the right side has 1. Raising pressure shifts toward fewer moles: right.',
      'More {N2O4} (product) shifts left. Removing {NO2} (reactant) shifts left to replace it.',
      'ΔH < 0 means heat is a product. Lowering T removes heat, so the equilibrium shifts right.'] },
  { slot: 9, pts: 6,
    prompt: 'Consider the acid–base reaction<div class="eq">{NaHSO4(aq)} + {NaCH3COO(aq)} ⇌ {Na2SO4(aq)} + {CH3COOH(aq)}</div>',
    parts: [ch('a) Balanced net ionic equation', [
        '{HSO4^-(aq)} + {CH3COO^-(aq)} → {SO4^2-(aq)} + {CH3COOH(aq)}',
        '{NaHSO4(aq)} + {NaCH3COO(aq)} → {Na2SO4(aq)} + {CH3COOH(aq)}',
        '{H^+(aq)} + {CH3COO^-(aq)} → {CH3COOH(aq)}',
        '{HSO4^-(aq)} + {CH3COO^-(aq)} → {SO4^2-(aq)} + {H^+(aq)} + {CH3COO^-(aq)}'], 0, { w: 2 }),
      { type: 'pair', label: 'b) One conjugate acid–base pair', species: ['{CH3COOH}', '{SO4^2-}', '{CH3COO^-}', '{HSO4^-}', '{Na^+}'], valid: [[3, 1], [0, 2]] }],
    steps: [
      'Split the soluble salts. Acetic acid is a weak acid, so it stays as a molecule. {HSO4^-} is only partly ionized, so it stays as {HSO4^-}.',
      'Cancel the spectator {2Na^+}: {HSO4^-} + {CH3COO^-} → {SO4^2-} + {CH3COOH}.',
      '{HSO4^-} gives {H^+} to {CH3COO^-}. Pairs: {HSO4^-}/{SO4^2-} and {CH3COOH}/{CH3COO^-}.'] },
  { slot: 10, pts: 6,
    prompt: 'Is this reaction reactant-favored or product-favored?<div class="eq">{HSO4^-(aq)} + {CH3COO^-(aq)} ⇌ {SO4^2-(aq)} + {CH3COOH(aq)}</div><p class="data">Ka({H2SO4}) ≈ 10³ (strong), Ka({HSO4^-}) = 1.2×10⁻², Ka({CH3COOH}) = 1.8×10⁻⁵, Ka(HF) = 6.8×10⁻⁴</p>',
    parts: [num(6.7e2, { label: 'K for the reaction', tol: 0.04, sf: 2, show: '6.7 × 10²', traps: [
        { v: 1.5e-3, msg: 'You divided upside down. K = Ka(acid on the left, {HSO4^-}) ÷ Ka(acid on the right, {CH3COOH}).' }] }),
      ch('The reaction is', FAV, 1, { inline: true })],
    steps: [
      'Acid on the left: {HSO4^-}, Ka = 1.2 × 10⁻². Acid on the right: {CH3COOH}, Ka = 1.8 × 10⁻⁵.',
      'K = 1.2 × 10⁻² ÷ 1.8 × 10⁻⁵ = 6.7 × 10².',
      'K > 1 and the weaker acid ({CH3COOH}) is on the right, so the reaction is product-favored. Ka({H2SO4}) and Ka(HF) are distractors.'] },
  { slot: 11, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing pKa in water', ['HCN', '{HNO3}', '{HNO2}'], [1, 2, 0]),
      ord('b) Increasing pKb', ['{Br^-}', '{CH3COO^-}', '{S^2-}'], [2, 1, 0]),
      ord('c) Increasing enthalpy of vaporization', ['Ar(l)', 'Ne(l)', 'Kr(l)'], [1, 0, 2]),
      ord('d) Increasing surface tension', ['{H2O(l)}', '{CH2Cl2(l)}', '{C6H14(l)}'], [2, 1, 0])],
    steps: [
      'a) {HNO3} is a strong acid (lowest pKa). {HNO2} is weak (pKa ≈ 3.3). HCN is weaker still (pKa ≈ 9.2). {HNO3} < {HNO2} < HCN.',
      'b) {S^2-} is the base of extremely weak {HS^-}, so it is the strongest base. {CH3COO^-} is the base of weak acetic acid (pKb ≈ 9.3). {Br^-} is the base of strong HBr, so it barely acts as a base. {S^2-} < {CH3COO^-} < {Br^-}.',
      'c) Noble gases have only dispersion, which grows with size. Ne < Ar < Kr.',
      'd) Hexane: dispersion only. {CH2Cl2}: dipole–dipole. {H2O}: H-bonding. {C6H14} < {CH2Cl2} < {H2O}.'] },
  { slot: 12, pts: 12,
    prompt: 'Calculate the pH of each solution at 25 °C.',
    parts: [pH(12.22, { label: 'a) 0.50 M ethylamine, {C2H5NH2}, pKb = 3.25', show: '12.22', traps: [{ v: 1.78, msg: '1.78 is the pOH. pH = 14.00 − 1.78.' }] }),
      pH(13.08, { label: 'b) 0.12 M KOH, fully dissociated', show: '13.08', traps: [{ v: 0.92, msg: '0.92 is the pOH. pH = 14.00 − 0.92.' }] })],
    steps: [
      'a) Kb = 10^(−3.25) = 5.62 × 10⁻⁴. [OH⁻] = √(5.62 × 10⁻⁴ × 0.50) = 0.0168 M, about 3% of 0.50 M, so the shortcut holds.',
      'pOH = −log(0.0168) = 1.78, so pH = 14.00 − 1.78 = 12.22.',
      'b) KOH gives one {OH^-} per formula, so [OH⁻] = 0.12 M and pOH = −log(0.12) = 0.92.',
      'pH = 14.00 − 0.92 = 13.08.'] }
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
      'Count atoms in {NaHCO3}: Na = 1, H = 1, C = 1, O = 3.',
      'Standard states: Na(s), {H2(g)}, C(s, graphite), {O2(g)}.',
      'Coefficients: Na = 1, {H2} = 1 ÷ 2 = ½, C = 1, {O2} = 3 ÷ 2 = 3/2.',
      'Answer: Na(s) + ½ {H2(g)} + C(s) + 3/2 {O2(g)} → {NaHCO3(s)}.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that produces 25.00 g of CaO(s).<div class="eq">{CaCO3(s)} → CaO(s) + {CO2(g)}    ΔH°rxn = +178.3 kJ</div><p class="data">Molar masses: Ca = 40.078, O = 15.999 g/mol</p>',
    parts: [num(79.49, { label: 'Enthalpy change', signed: true, unit: 'kJ', tol: 0.015, sf: 4, show: '+79.49 kJ', traps: [
      { v: 4458, msg: 'You multiplied grams by kJ. Convert 25.00 g of CaO to moles first.' },
      { v: 400, msg: 'You divided the heat by the moles. Multiply instead: mol × kJ per mol.' }] })],
    steps: [
      'Molar mass of CaO = 40.078 + 15.999 = 56.077 g/mol. Moles = 25.00 ÷ 56.077 = 0.4458 mol.',
      'The +178.3 kJ is for 1 mol CaO.',
      'ΔH = 0.4458 mol × (+178.3 kJ ÷ 1 mol) = +79.49 kJ. The sign stays positive because the reaction is endothermic.'] },
  { slot: 3, pts: 8,
    prompt: 'Use the data table to calculate ΔH°rxn, in kJ, for the combustion of carbon disulfide<div class="eq">{CS2(l)} + {3O2(g)} → {CO2(g)} + {2SO2(g)}</div>',
    data: [['{CS2(l)}', '+89.0'], ['{O2(g)}', '0'], ['{CO2(g)}', '−393.5'], ['{SO2(g)}', '−296.8']],
    parts: [num(-1076.1, { label: 'ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '−1076.1 kJ', traps: [
      { v: -779.3, msg: 'You left out the coefficients. {SO2} has a coefficient of 2.' },
      { v: -898.1, msg: 'You added the reactant term instead of subtracting it. ΔH°rxn = products − reactants, and ΔH°f({CS2}) is positive.' }] })],
    steps: [
      'Products: −393.5 + 2(−296.8) = −393.5 − 593.6 = −987.1 kJ.',
      'Reactants: +89.0 + 3(0) = +89.0 kJ. Watch the sign: {CS2} has a positive ΔH°f.',
      'ΔH°rxn = −987.1 − (+89.0) = −1076.1 kJ.'] },
  { slot: 4, pts: 8,
    prompt: 'Calculate the mass, in grams, of a 250. mL sample of {H2(g)} and Ar(g) at 50 °C and 1.10 atm total pressure. The partial pressure of {H2(g)} is 0.330 atm.<p class="data">Molar masses: {H2} = 2.016, Ar = 39.95 g/mol</p>',
    parts: [num(0.296, { label: 'Mass of the sample', unit: 'g', tol: 0.015, sf: 3, show: '0.296 g', traps: [
      { v: 296, msg: 'You used 250 L. Convert 250. mL to 0.250 L.' },
      { v: 1.92, msg: 'You used 50 for T. The ideal gas law needs kelvin: 50 + 273.15 = 323.15 K.' },
      { v: 0.139, msg: 'You swapped the mole fractions. {H2} is 0.330 ÷ 1.10 = 0.300 of the moles.' }] })],
    steps: [
      'Total moles: n = (1.10 atm)(0.250 L) ÷ (0.082057 × 323.15 K) = 0.01037 mol.',
      'χ({H2}) = 0.330 ÷ 1.10 = 0.300 and χ(Ar) = 0.700. So n({H2}) = 0.003111 mol and n(Ar) = 0.007260 mol.',
      'Mass = 0.003111 × 2.016 + 0.007260 × 39.95 = 0.0063 + 0.2900 = 0.296 g.'] },
  { slot: 5, pts: 8,
    prompt: 'Chloroethane decomposes in the gas phase:<div class="eq">{C2H5Cl(g)} → {C2H4(g)} + HCl(g)</div>The plot shows ln[{C2H5Cl}] against time. Find the reaction order and the rate constant.',
    figure: { kind: 'plot', x: { label: 'Time, sec', min: 0, max: 1000, ticks: [0, 200, 400, 600, 800, 1000] },
      y: { label: 'ln[C2H5Cl]', min: -4.8, max: -2.8, ticks: [-4.8, -4.4, -4.0, -3.6, -3.2, -2.8], fmt: 'f1' },
      xs: [0, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000], m: -1.60e-3, b: -2.996, eq: 'y = −1.60E−03x − 2.996' },
    parts: [ch('Reaction order', ORDERS, 1, { inline: true }),
      num(1.60e-3, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '1.60 × 10⁻³' }),
      ch('Units of k', ['s⁻¹', 'M·s⁻¹', 'M⁻¹·s⁻¹', 'min⁻¹'], 0, { inline: true })],
    steps: [
      'The straight line is ln[A] against t, which matches the first-order law ln[A] = −kt + ln[A]₀.',
      'Slope = −k, so k = 1.60 × 10⁻³.',
      'ln has no units and the x-axis is in s, so k = 1.60 × 10⁻³ s⁻¹.'] },
  { slot: 6, pts: 8,
    prompt: 'The reaction {2ClO2(aq)} + {2OH^-(aq)} → {ClO3^-(aq)} + {ClO2^-(aq)} + {H2O(l)} is second order in [{ClO2}] and first order in [{OH^-}]. Write the rate law. Then find the factor by which the initial rate changes if [{ClO2}] is tripled and [{OH^-}] is cut to one third.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[ClO2]', '[OH^-]'], answer: [2, 1] },
      num(3, { label: 'Rate changes by a factor of', tol: 0.01, show: '3', traps: [
        { v: 1, msg: '{ClO2} is second order, so tripling it gives 3² = 9, not 3. Factor = 9 × ⅓ = 3.' },
        { v: 9, msg: 'You squared the {ClO2} change but forgot that [{OH^-}] was cut to one third. Multiply by ⅓.' }] })],
    steps: [
      'Rate = k[{ClO2}]²[{OH^-}].',
      'Factor = (3)² × (⅓)¹ = 9 ÷ 3 = 3.'] },
  energyQ({ R: 80, TS1: 160, I: 0, TS2: 130, P: 70 }, { therm: 0, small: 1, large: 3, ts: 1, steps: [
    '{2D} sits just below {2A} + B, so the overall reaction is exothermic.',
    'Barriers in diagram units: k₁ = 160 − 80 = 80, k₋₁ = 160 − 0 = 160, k₂ = 130 − 0 = 130, k₋₂ = 130 − 70 = 60.',
    'Biggest barrier → smallest k: k₋₁. Smallest barrier → largest k: k₋₂.',
    'B + C is a deep valley. Climbing out of it to TS₂ takes 130, more than the 80 climb to TS₁, so TS₂ controls the rate even though TS₁ is drawn higher.'] }),
  { slot: 8, pts: 12,
    prompt: 'Consider the equilibrium<div class="eq">{CaCO3(s)} ⇌ CaO(s) + {CO2(g)}    ΔHrxn > 0</div>Write Qc, then predict the shift for each change.',
    parts: [ch('Qc =', ['[{CO2}]', '[CaO][{CO2}] / [{CaCO3}]', '[{CaCO3}] / ([CaO][{CO2}])', '1 / [{CO2}]'], 0),
      shift('a) Add CaO(s)', 1), shift('b) Remove some {CO2}', 2), shift('c) Raise the pressure', 0), shift('d) Raise the temperature', 2)],
    steps: [
      'Both solids drop out, so Qc = [{CO2}].',
      'Extra solid CaO does not appear in Q, so there is no change.',
      'Removing {CO2} (product) shifts right to replace it. Raising pressure shifts toward fewer moles of gas: the left has 0, so left.',
      'ΔH > 0 means heat is a reactant. Raising T shifts right.'] },
  { slot: 9, pts: 6,
    prompt: 'Consider the acid–base reaction<div class="eq">{NH4Cl(aq)} + {NaCH3COO(aq)} ⇌ {NH3(aq)} + {CH3COOH(aq)} + NaCl(aq)</div>',
    parts: [ch('a) Balanced net ionic equation', [
        '{NH4^+(aq)} + {CH3COO^-(aq)} → {NH3(aq)} + {CH3COOH(aq)}',
        '{NH4Cl(aq)} + {NaCH3COO(aq)} → {NH3(aq)} + {CH3COOH(aq)} + NaCl(aq)',
        '{NH3(aq)} + {CH3COOH(aq)} → {NH4^+(aq)} + {CH3COO^-(aq)}',
        '{Na^+(aq)} + {Cl^-(aq)} → NaCl(aq)'], 0, { w: 2 }),
      { type: 'pair', label: 'b) One conjugate acid–base pair', species: ['{NH3}', '{CH3COOH}', '{NH4^+}', '{CH3COO^-}', '{Na^+}'], valid: [[2, 0], [1, 3]] }],
    steps: [
      'Split the soluble salts. {NH3} (weak base) and acetic acid (weak acid) stay as molecules. NaCl is soluble, so it splits too.',
      'Cancel the spectators {Na^+} and {Cl^-}: {NH4^+} + {CH3COO^-} → {NH3} + {CH3COOH}.',
      '{NH4^+} gives {H^+} to {CH3COO^-}. Pairs: {NH4^+}/{NH3} and {CH3COOH}/{CH3COO^-}.'] },
  { slot: 10, pts: 6,
    prompt: 'Is this reaction reactant-favored or product-favored?<div class="eq">{NH4^+(aq)} + {CH3COO^-(aq)} ⇌ {NH3(aq)} + {CH3COOH(aq)}</div><p class="data">Ka({NH4^+}) = 5.6×10⁻¹⁰, Ka({CH3COOH}) = 1.8×10⁻⁵, Ka(HCN) = 4.9×10⁻¹⁰, Ka({H2CO3}) = 4.3×10⁻⁷</p>',
    parts: [num(3.1e-5, { label: 'K for the reaction', tol: 0.04, sf: 2, show: '3.1 × 10⁻⁵', traps: [
        { v: 3.2e4, msg: 'You divided upside down. K = Ka(acid on the left, {NH4^+}) ÷ Ka(acid on the right, {CH3COOH}).' }] }),
      ch('The reaction is', FAV, 0, { inline: true })],
    steps: [
      'Acid on the left: {NH4^+}, Ka = 5.6 × 10⁻¹⁰. Acid on the right: {CH3COOH}, Ka = 1.8 × 10⁻⁵.',
      'K = 5.6 × 10⁻¹⁰ ÷ 1.8 × 10⁻⁵ = 3.1 × 10⁻⁵.',
      'K < 1 and the stronger acid ({CH3COOH}) is on the right, so the reaction is reactant-favored. Ka(HCN) and Ka({H2CO3}) are distractors.'] },
  { slot: 11, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing pKa in water', ['{HBrO3}', 'HBrO', '{HBrO2}'], [0, 2, 1]),
      ord('b) Increasing pKb', ['{F^-}', '{NH3}', '{ClO4^-}'], [1, 0, 2]),
      ord('c) Increasing enthalpy of vaporization', ['{C5H12(l)}', '{C7H16(l)}', '{C3H8(l)}'], [2, 0, 1]),
      ord('d) Increasing surface tension', ['{CH3OH(l)}', '{CH3CHO(l)}', '{C2H6(l)}'], [2, 1, 0])],
    steps: [
      'a) More O on Br → stronger acid → lower pKa. {HBrO3} < {HBrO2} < HBrO.',
      'b) {NH3} is a weak base (pKb ≈ 4.75). {F^-} is the base of weak HF (pKb ≈ 10.8). {ClO4^-} is the base of strong {HClO4}, so it barely acts as a base. {NH3} < {F^-} < {ClO4^-}.',
      'c) Nonpolar alkanes: only dispersion, which grows with chain length. {C3H8} < {C5H12} < {C7H16}.',
      'd) Ethane: dispersion only. Acetaldehyde: dipole–dipole. Methanol: H-bonding. {C2H6} < {CH3CHO} < {CH3OH}.'] },
  { slot: 12, pts: 12,
    prompt: 'Calculate the pH of each solution at 25 °C.',
    parts: [pH(9.02, { label: 'a) 0.20 M sodium acetate, {NaCH3COO} ({CH3COO^-} pKb = 9.26)', show: '9.02', traps: [{ v: 4.98, msg: '4.98 is the pOH. pH = 14.00 − 4.98.' }] }),
      pH(2.70, { label: 'b) 0.0020 M HI, pKa = −10', show: '2.70' })],
    steps: [
      'a) Acetate is a weak base. Kb = 10^(−9.26) = 5.5 × 10⁻¹⁰. [OH⁻] = √(5.5 × 10⁻¹⁰ × 0.20) = 1.05 × 10⁻⁵ M.',
      'pOH = −log(1.05 × 10⁻⁵) = 4.98, so pH = 14.00 − 4.98 = 9.02.',
      'b) A negative pKa means HI is a strong acid that ionizes completely, so [H⁺] = 0.0020 M.',
      'pH = −log(0.0020) = 2.70.'] }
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
      'Count atoms in {NaH2PO4}: Na = 1, H = 2, P = 1, O = 4.',
      'Standard states: Na(s), {H2(g)}, {P4(s)}, {O2(g)}.',
      'Coefficients: Na = 1, {H2} = 2 ÷ 2 = 1, {P4} = 1 ÷ 4 = ¼, {O2} = 4 ÷ 2 = 2.',
      'Answer: Na(s) + {H2(g)} + ¼ {P4(s)} + {2O2(g)} → {NaH2PO4(s)}.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that produces 25.00 g of {O2(g)}.<div class="eq">{2H2O2(l)} → {2H2O(l)} + {O2(g)}    ΔH°rxn = −196.1 kJ</div><p class="data">Molar mass: {O2} = 32.00 g/mol</p>',
    parts: [num(-153.2, { label: 'Enthalpy change', signed: true, unit: 'kJ', sf: 4, show: '−153.2 kJ', traps: [
      { v: -76.6, msg: 'You divided by 2, the coefficient of {H2O2}. Only 1 mol {O2} forms per −196.1 kJ, so use the coefficient of {O2}: 1.' },
      { v: -4903, msg: 'You multiplied grams by kJ. Convert 25.00 g of {O2} to moles first.' }] })],
    steps: [
      'Moles of {O2}: 25.00 g ÷ 32.00 g/mol = 0.7813 mol.',
      'The −196.1 kJ is for 1 mol {O2}, the coefficient of the substance you have grams of.',
      'ΔH = 0.7813 mol × (−196.1 kJ ÷ 1 mol) = −153.2 kJ.'] },
  { slot: 3, pts: 8,
    prompt: 'Use the data table to calculate ΔH°rxn, in kJ, for<div class="eq">{2SO3(g)} → {2SO2(g)} + {O2(g)}</div>',
    data: [['{SO3(g)}', '−395.7'], ['{SO2(g)}', '−296.8'], ['{O2(g)}', '0']],
    parts: [num(197.8, { label: 'ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '+197.8 kJ', traps: [
      { v: 98.9, msg: 'You left out the coefficients. Both {SO3} and {SO2} have a coefficient of 2.' }] })],
    steps: [
      'Products: 2(−296.8) + 0 = −593.6 kJ.',
      'Reactants: 2(−395.7) = −791.4 kJ.',
      'ΔH°rxn = −593.6 − (−791.4) = +197.8 kJ.'] },
  { slot: 4, pts: 8,
    prompt: 'Calculate the mass, in grams, of 12.0 L of a mixture of {SO2(g)} and {O2(g)} at 100 °C and 2.00 atm total pressure. The partial pressure of {SO2(g)} is 0.50 atm.<p class="data">Molar masses: {SO2} = 64.07, {O2} = 32.00 g/mol</p>',
    parts: [num(31.4, { label: 'Mass of the mixture', unit: 'g', tol: 0.015, sf: [2, 3], show: '31.4 g', traps: [
      { v: 117, msg: 'You used 100 for T. The ideal gas law needs kelvin: 100 + 273.15 = 373.15 K.' },
      { v: 43.9, msg: 'You swapped the mole fractions. {SO2} is 0.50 ÷ 2.00 = 0.25 of the moles, not {O2}.' }] })],
    steps: [
      'Total moles: n = (2.00 atm)(12.0 L) ÷ (0.082057 × 373.15 K) = 0.7838 mol.',
      'χ({SO2}) = 0.50 ÷ 2.00 = 0.25 and χ({O2}) = 0.75. So n({SO2}) = 0.1960 mol and n({O2}) = 0.5879 mol.',
      'Mass = 0.1960 × 64.07 + 0.5879 × 32.00 = 12.56 + 18.81 = 31.4 g.'] },
  { slot: 5, pts: 8,
    prompt: 'Acetone is iodinated in acidic water. With acetone and acid in large excess, only [{I2}] changes:<div class="eq">{CH3COCH3} + {I2} → {CH3COCH2I} + HI</div>The plot shows [{I2}] against time. Find the reaction order and the rate constant.',
    figure: { kind: 'plot', x: { label: 'Time, sec', min: 0, max: 400, ticks: [0, 100, 200, 300, 400] },
      y: { label: '[I2], M', min: 0, max: 2.5e-3, ticks: [0, 5e-4, 1e-3, 1.5e-3, 2e-3, 2.5e-3], fmt: 'sci' },
      xs: [0, 40, 80, 120, 160, 200, 240, 280, 320, 360, 400], m: -4.00e-6, b: 2.00e-3, eq: 'y = −4.00E−06x + 2.00E−03' },
    parts: [ch('Reaction order', ORDERS, 0, { inline: true }),
      num(4.00e-6, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '4.00 × 10⁻⁶' }),
      ch('Units of k', ['M·s⁻¹', 's⁻¹', 'M⁻¹·s⁻¹', 'M·min⁻¹'], 0, { inline: true })],
    steps: [
      'The straight line is [A] against t, which matches the zero-order law [A] = [A]₀ − kt. The rate does not depend on [{I2}].',
      'Slope = −k, so k = 4.00 × 10⁻⁶.',
      'The y-axis is in M and the x-axis in s, so k = 4.00 × 10⁻⁶ M/s.'] },
  { slot: 6, pts: 8,
    prompt: 'The reaction {IO3^-(aq)} + {5I^-(aq)} + {6H^+(aq)} → {3I2(aq)} + {3H2O(l)} is first order in [{IO3^-}], second order in [{I^-}] and second order in [{H^+}]. Write the rate law. Then find the factor by which the initial rate changes if [HI] is doubled and [{IO3^-}] stays the same.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[IO3^-]', '[I^-]', '[H^+]'], answer: [1, 2, 2] },
      num(16, { label: 'Rate changes by a factor of', tol: 0.01, show: '16', traps: [
        { v: 4, msg: 'Doubling HI doubles both [I⁻] and [H⁺], not just one of them. Factor = 2² × 2² = 16.' },
        { v: 8, msg: 'Both I⁻ and H⁺ are second order. Factor = 2² × 2² = 16.' }] })],
    steps: [
      'Rate = k[{IO3^-}][{I^-}]²[{H^+}]².',
      'HI is a strong acid, so doubling it doubles both [{I^-}] and [{H^+}].',
      'Factor = 1 (unchanged {IO3^-}) × 2² × 2² = 16.'] },
  energyQ({ R: 50, TS1: 110, I: 20, TS2: 130, P: 50 }, { therm: 2, small: 2, large: 0, ts: 1, steps: [
    '{2D} sits at the same level as {2A} + B, so the overall reaction is thermoneutral.',
    'Barriers in diagram units: k₁ = 110 − 50 = 60, k₋₁ = 110 − 20 = 90, k₂ = 130 − 20 = 110, k₋₂ = 130 − 50 = 80.',
    'Biggest barrier → smallest k: k₂. Smallest barrier → largest k: k₁.',
    'TS₂ is the highest point, and the 110 climb to it from the B + C valley is the biggest climb on the path. TS₂ controls the rate.'] }),
  { slot: 8, pts: 12,
    prompt: 'Consider the equilibrium<div class="eq">{H2(g)} + {I2(g)} ⇌ 2HI(g)    ΔHrxn < 0</div>Write Qc, then predict the shift for each change.',
    parts: [ch('Qc =', ['[HI]^2 / ([{H2}][{I2}])', '[{H2}][{I2}] / [HI]^2', '2[HI] / ([{H2}][{I2}])', '[HI] / ([{H2}][{I2}])'], 0),
      shift('a) Raise the pressure', 1), shift('b) Raise [{H2}]', 2), shift('c) Lower [HI]', 2), shift('d) Raise the temperature', 0)],
    steps: [
      'Coefficients become powers: Qc = [HI]² ÷ ([{H2}][{I2}]).',
      'There are 2 mol of gas on each side, so pressure has no effect.',
      'More {H2} (reactant) shifts right. Removing HI (product) shifts right to replace it.',
      'ΔH < 0 means heat is a product. Raising T shifts left.'] },
  { slot: 9, pts: 6,
    prompt: 'Consider the acid–base reaction<div class="eq">HCN(aq) + {Na2CO3(aq)} ⇌ NaCN(aq) + {NaHCO3(aq)}</div>',
    parts: [ch('a) Balanced net ionic equation', [
        'HCN(aq) + {CO3^2-(aq)} → {CN^-(aq)} + {HCO3^-(aq)}',
        '{H^+(aq)} + {CN^-(aq)} + {CO3^2-(aq)} → {CN^-(aq)} + {HCO3^-(aq)}',
        'HCN(aq) + {Na2CO3(aq)} → NaCN(aq) + {NaHCO3(aq)}',
        '{CN^-(aq)} + {HCO3^-(aq)} → HCN(aq) + {CO3^2-(aq)}'], 0, { w: 2 }),
      { type: 'pair', label: 'b) One conjugate acid–base pair', species: ['{HCO3^-}', 'HCN', '{CO3^2-}', '{CN^-}', '{Na^+}'], valid: [[1, 3], [0, 2]] }],
    steps: [
      'HCN is a weak acid, so it stays as a molecule even though it is a reactant. Split the soluble salts.',
      'Cancel the spectator {2Na^+}: HCN + {CO3^2-} → {CN^-} + {HCO3^-}.',
      'HCN gives {H^+} to {CO3^2-}. Pairs: HCN/{CN^-} and {HCO3^-}/{CO3^2-}.'] },
  { slot: 10, pts: 6,
    prompt: 'Is this reaction reactant-favored or product-favored?<div class="eq">HCN(aq) + {CO3^2-(aq)} ⇌ {CN^-(aq)} + {HCO3^-(aq)}</div><p class="data">Ka({H2CO3}) = 4.3×10⁻⁷, Ka({HCO3^-}) = 5.6×10⁻¹¹, Ka(HCN) = 4.9×10⁻¹⁰, Ka(HF) = 6.8×10⁻⁴</p>',
    parts: [num(8.75, { label: 'K for the reaction', tol: 0.04, sf: 2, show: '8.8', traps: [
        { v: 0.114, msg: 'You divided upside down. K = Ka(acid on the left, HCN) ÷ Ka(acid on the right, {HCO3^-}).' }] }),
      ch('The reaction is', FAV, 1, { inline: true })],
    steps: [
      'Acid on the left: HCN, Ka = 4.9 × 10⁻¹⁰. Acid on the right: {HCO3^-}, Ka = 5.6 × 10⁻¹¹.',
      'K = 4.9 × 10⁻¹⁰ ÷ 5.6 × 10⁻¹¹ = 8.8.',
      'K > 1 and the weaker acid ({HCO3^-}) is on the right, so the reaction is product-favored. Ka({H2CO3}) and Ka(HF) are distractors.'] },
  { slot: 11, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing pKa in water', ['{HS^-}', '{H2SO4}', '{HSO4^-}'], [1, 2, 0]),
      ord('b) Increasing pKb', ['{OH^-}', '{NO3^-}', '{CH3COO^-}'], [0, 2, 1]),
      ord('c) Increasing enthalpy of vaporization', ['{NH3(l)}', '{PH3(l)}', '{AsH3(l)}'], [1, 2, 0]),
      ord('d) Increasing surface tension', ['{CH3CH2CH2OH(l)}', '{HOCH2CH2CH2OH(l)}', '{CH3CH2CH2CH3(l)}'], [2, 0, 1])],
    steps: [
      'a) {H2SO4} is a strong acid (lowest pKa). {HSO4^-} is fairly strong (pKa ≈ 1.9). {HS^-} is extremely weak. {H2SO4} < {HSO4^-} < {HS^-}.',
      'b) {OH^-} is a strong base (lowest pKb). {CH3COO^-} is the base of weak acetic acid (pKb ≈ 9.3). {NO3^-} is the base of strong {HNO3}, so it barely acts as a base. {OH^-} < {CH3COO^-} < {NO3^-}.',
      'c) {PH3} and {AsH3} have no H-bonding, so dispersion decides and it grows with size: {PH3} < {AsH3}. {NH3} H-bonds and is above both. {PH3} < {AsH3} < {NH3}.',
      'd) Butane: dispersion only. 1-Propanol: one O–H. 1,3-Propanediol: two O–H, the most H-bonding. {CH3CH2CH2CH3} < {CH3CH2CH2OH} < {HOCH2CH2CH2OH}.'] },
  { slot: 12, pts: 12,
    prompt: 'Calculate the pH of each solution at 25 °C.',
    parts: [pH(11.00, { label: 'a) 0.050 M sodium cyanide, NaCN ({CN^-} pKb = 4.69)', show: '11.00', traps: [{ v: 3.00, msg: '3.00 is the pOH. pH = 14.00 − 3.00.' }] }),
      pH(11.90, { label: 'b) 0.0040 M {Ba(OH)2}, fully dissociated', show: '11.90', traps: [{ v: 11.60, msg: 'Each {Ba(OH)2} gives 2 OH⁻, so [OH⁻] = 2 × 0.0040 = 0.0080 M.' }, { v: 2.10, msg: '2.10 is the pOH. pH = 14.00 − 2.10.' }] })],
    steps: [
      'a) Cyanide is a weak base. Kb = 10^(−4.69) = 2.04 × 10⁻⁵. [OH⁻] = √(2.04 × 10⁻⁵ × 0.050) = 1.01 × 10⁻³ M, 2% of 0.050 M, so the shortcut holds.',
      'pOH = −log(1.01 × 10⁻³) = 3.00, so pH = 14.00 − 3.00 = 11.00.',
      'b) [OH⁻] = 2 × 0.0040 = 0.0080 M, so pOH = −log(0.0080) = 2.10.',
      'pH = 14.00 − 2.10 = 11.90.'] }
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
      'Count atoms in {NH4Br}: N = 1, H = 4, Br = 1.',
      'Standard states: {N2(g)}, {H2(g)}, {Br2(l)}. Bromine is a liquid at 25 °C, not a gas.',
      'Coefficients: {N2} = 1 ÷ 2 = ½, {H2} = 4 ÷ 2 = 2, {Br2} = 1 ÷ 2 = ½.',
      'Answer: ½ {N2(g)} + {2H2(g)} + ½ {Br2(l)} → {NH4Br(s)}.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that produces 25.00 g of {CO2(g)}.<div class="eq">{2C2H2(g)} + {5O2(g)} → {4CO2(g)} + {2H2O(l)}    ΔH°rxn = −2599.0 kJ</div><p class="data">Molar masses: C = 12.011, O = 15.999 g/mol</p>',
    parts: [num(-369.1, { label: 'Enthalpy change', signed: true, unit: 'kJ', sf: 4, show: '−369.1 kJ', traps: [
      { v: -1476, msg: 'The −2599.0 kJ is for 4 mol {CO2}. Divide by 4 to get the heat per mole of {CO2}.' },
      { v: -64975, msg: 'You multiplied grams by kJ. Convert 25.00 g of {CO2} to moles first.' }] })],
    steps: [
      'Molar mass of {CO2} = 12.011 + 2(15.999) = 44.009 g/mol. Moles = 25.00 ÷ 44.009 = 0.5681 mol.',
      'The −2599.0 kJ is for 4 mol {CO2}, which is −649.8 kJ per mol {CO2}.',
      'ΔH = 0.5681 mol × (−2599.0 kJ ÷ 4 mol) = −369.1 kJ.'] },
  { slot: 3, pts: 8,
    prompt: 'Use the data table to calculate ΔH°rxn, in kJ, for the combustion of glucose<div class="eq">{C6H12O6(s)} + {6O2(g)} → {6CO2(g)} + {6H2O(l)}</div>',
    data: [['{C6H12O6(s)}', '−1273.3'], ['{O2(g)}', '0'], ['{CO2(g)}', '−393.5'], ['{H2O(l)}', '−285.8']],
    parts: [num(-2802.5, { label: 'ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '−2802.5 kJ', traps: [
      { v: 594.0, msg: 'You left out the coefficients. Multiply {CO2} and {H2O} by 6 first.' },
      { v: -5349.1, msg: 'You added the reactant term instead of subtracting it. ΔH°rxn = products − reactants.' }] })],
    steps: [
      'Products: 6(−393.5) + 6(−285.8) = −2361.0 − 1714.8 = −4075.8 kJ.',
      'Reactants: −1273.3 + 6(0) = −1273.3 kJ.',
      'ΔH°rxn = −4075.8 − (−1273.3) = −2802.5 kJ.'] },
  { slot: 4, pts: 8,
    prompt: 'Calculate the mass, in grams, of 8.00 L of a mixture of {N2(g)} and {O2(g)} at 20 °C and 1.00 atm total pressure. The partial pressure of {O2(g)} is 0.210 atm.<p class="data">Molar masses: {N2} = 28.01, {O2} = 32.00 g/mol</p>',
    parts: [num(9.59, { label: 'Mass of the mixture', unit: 'g', tol: 0.015, sf: 3, show: '9.59 g', traps: [
      { v: 141, msg: 'You used 20 for T. The ideal gas law needs kelvin: 20 + 273.15 = 293.15 K.' },
      { v: 10.36, msg: 'You swapped the mole fractions. {O2} is 0.210 ÷ 1.00 = 0.210 of the moles and {N2} is 0.790.' }] })],
    steps: [
      'Total moles: n = (1.00 atm)(8.00 L) ÷ (0.082057 × 293.15 K) = 0.3326 mol.',
      'χ({O2}) = 0.210 ÷ 1.00 = 0.210 and χ({N2}) = 0.790. So n({O2}) = 0.06984 mol and n({N2}) = 0.2627 mol.',
      'Mass = 0.06984 × 32.00 + 0.2627 × 28.01 = 2.23 + 7.36 = 9.59 g.'] },
  { slot: 5, pts: 8,
    prompt: 'Dinitrogen pentoxide decomposes at 45 °C:<div class="eq">{2N2O5(g)} → {4NO2(g)} + {O2(g)}</div>The plot shows ln[{N2O5}] against time. Find the reaction order and the rate constant.',
    figure: { kind: 'plot', x: { label: 'Time, sec', min: 0, max: 2500, ticks: [0, 500, 1000, 1500, 2000, 2500] },
      y: { label: 'ln[N2O5]', min: -5.6, max: -3.6, ticks: [-5.6, -5.2, -4.8, -4.4, -4.0, -3.6], fmt: 'f1' },
      xs: [0, 250, 500, 750, 1000, 1250, 1500, 1750, 2000, 2250, 2500], m: -6.20e-4, b: -3.912, eq: 'y = −6.20E−04x − 3.912' },
    parts: [ch('Reaction order', ORDERS, 1, { inline: true }),
      num(6.20e-4, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '6.20 × 10⁻⁴' }),
      ch('Units of k', ['s⁻¹', 'M·s⁻¹', 'M⁻¹·s⁻¹', 'min⁻¹'], 0, { inline: true })],
    steps: [
      'The straight line is ln[A] against t, which matches the first-order law ln[A] = −kt + ln[A]₀.',
      'Slope = −k, so k = 6.20 × 10⁻⁴.',
      'ln has no units and the x-axis is in s, so k = 6.20 × 10⁻⁴ s⁻¹.'] },
  { slot: 6, pts: 8,
    prompt: 'The reaction {(CH3)3CBr(aq)} + {OH^-(aq)} → {(CH3)3COH(aq)} + {Br^-(aq)} is first order in [{(CH3)3CBr}] and zero order in [{OH^-}]. Write the rate law. Then find the factor by which the initial rate changes if [{(CH3)3CBr}] is doubled and [NaOH] is tripled.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[(CH3)3CBr]', '[OH^-]'], answer: [1, 0] },
      num(2, { label: 'Rate changes by a factor of', tol: 0.01, show: '2', traps: [
        { v: 6, msg: '{OH^-} is zero order, so tripling it gives 3⁰ = 1. Factor = 2 × 1 = 2.' },
        { v: 5, msg: 'You added the factors. Multiply them, and remember 3⁰ = 1: 2 × 1 = 2.' }] })],
    steps: [
      'Rate = k[{(CH3)3CBr}]. The [{OH^-}]⁰ term equals 1, so it drops out.',
      'NaOH is a strong base, so tripling it triples [{OH^-}], but a zero-order species does not change the rate.',
      'Factor = (2)¹ × (3)⁰ = 2.'] },
  energyQ({ R: 0, TS1: 140, I: 90, TS2: 120, P: 40 }, { therm: 1, small: 0, large: 2, ts: 0, steps: [
    '{2D} sits above {2A} + B, so the overall reaction is endothermic.',
    'Barriers in diagram units: k₁ = 140 − 0 = 140, k₋₁ = 140 − 90 = 50, k₂ = 120 − 90 = 30, k₋₂ = 120 − 40 = 80.',
    'Biggest barrier → smallest k: k₁. Smallest barrier → largest k: k₂.',
    'TS₁ is the highest point, and the 140 climb to it from {2A} + B is bigger than the 120 climb from {2A} + B up to TS₂. TS₁ controls the rate.'] }),
  { slot: 8, pts: 12,
    prompt: 'Consider the equilibrium<div class="eq">CO(g) + {3H2(g)} ⇌ {CH4(g)} + {H2O(g)}    ΔHrxn < 0</div>Write Qc, then predict the shift for each change.',
    parts: [ch('Qc =', ['[{CH4}][{H2O}] / ([CO][{H2}]^3)', '[CO][{H2}]^3 / ([{CH4}][{H2O}])', '[{CH4}][{H2O}] / ([CO][{H2}])', '[{CH4}][{H2O}] / ([CO] · 3[{H2}])'], 0),
      shift('a) Lower the pressure', 0), shift('b) Raise [{H2O}]', 0), shift('c) Raise [CO]', 2), shift('d) Lower the temperature', 2)],
    steps: [
      'Coefficients become powers: Qc = [{CH4}][{H2O}] ÷ ([CO][{H2}]³).',
      'The left side has 4 mol of gas and the right side has 2. Lowering pressure shifts toward more moles: left.',
      'More {H2O} (product) shifts left. More CO (reactant) shifts right.',
      'ΔH < 0 means heat is a product. Lowering T removes heat, so the equilibrium shifts right.'] },
  { slot: 9, pts: 6,
    prompt: 'Consider the acid–base reaction<div class="eq">HF(aq) + {NaCH3COO(aq)} ⇌ NaF(aq) + {CH3COOH(aq)}</div>',
    parts: [ch('a) Balanced net ionic equation', [
        'HF(aq) + {CH3COO^-(aq)} → {F^-(aq)} + {CH3COOH(aq)}',
        '{H^+(aq)} + {F^-(aq)} + {CH3COO^-(aq)} → {F^-(aq)} + {CH3COOH(aq)}',
        'HF(aq) + {NaCH3COO(aq)} → NaF(aq) + {CH3COOH(aq)}',
        '{H^+(aq)} + {CH3COO^-(aq)} → {CH3COOH(aq)}'], 0, { w: 2 }),
      { type: 'pair', label: 'b) One conjugate acid–base pair', species: ['{CH3COO^-}', 'HF', '{CH3COOH}', '{F^-}', '{Na^+}'], valid: [[1, 3], [2, 0]] }],
    steps: [
      'HF is a weak acid, so it stays as a molecule even though it is a reactant. Split the soluble salts.',
      'Cancel the spectator {Na^+}: HF + {CH3COO^-} → {F^-} + {CH3COOH}.',
      'HF gives {H^+} to {CH3COO^-}. Pairs: HF/{F^-} and {CH3COOH}/{CH3COO^-}.'] },
  { slot: 10, pts: 6,
    prompt: 'Is this reaction reactant-favored or product-favored?<div class="eq">HF(aq) + {CH3COO^-(aq)} ⇌ {F^-(aq)} + {CH3COOH(aq)}</div><p class="data">Ka(HF) = 6.8×10⁻⁴, Ka({CH3COOH}) = 1.8×10⁻⁵, Ka(HCN) = 4.9×10⁻¹⁰, Ka({HSO4^-}) = 1.2×10⁻²</p>',
    parts: [num(37.8, { label: 'K for the reaction', tol: 0.04, sf: 2, show: '38', traps: [
        { v: 0.026, msg: 'You divided upside down. K = Ka(acid on the left, HF) ÷ Ka(acid on the right, {CH3COOH}).' }] }),
      ch('The reaction is', FAV, 1, { inline: true })],
    steps: [
      'Acid on the left: HF, Ka = 6.8 × 10⁻⁴. Acid on the right: {CH3COOH}, Ka = 1.8 × 10⁻⁵.',
      'K = 6.8 × 10⁻⁴ ÷ 1.8 × 10⁻⁵ = 38.',
      'K > 1 and the weaker acid ({CH3COOH}) is on the right, so the reaction is product-favored. Ka(HCN) and Ka({HSO4^-}) are distractors.'] },
  { slot: 11, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing pKa in water', ['{CH3COOH}', 'HBr', 'HCN'], [1, 0, 2]),
      ord('b) Increasing pKb', ['{NO2^-}', '{I^-}', '{NH3}'], [2, 0, 1]),
      ord('c) Increasing enthalpy of vaporization', ['{CH3OH(l)}', '{CH4(l)}', '{CH3F(l)}'], [1, 2, 0]),
      ord('d) Increasing surface tension', ['{CH3COCH3(l)}', '{C5H12(l)}', '{CH3COOH(l)}'], [1, 0, 2])],
    steps: [
      'a) HBr is a strong acid (lowest pKa). Acetic acid is weak (pKa ≈ 4.7). HCN is weaker still (pKa ≈ 9.2). HBr < {CH3COOH} < HCN.',
      'b) {NH3} is a weak base (pKb ≈ 4.75). {NO2^-} is the base of weak {HNO2} (pKb ≈ 10.7). {I^-} is the base of strong HI, so it barely acts as a base. {NH3} < {NO2^-} < {I^-}.',
      'c) Methane: dispersion only. {CH3F}: dipole–dipole. Methanol: H-bonding. {CH4} < {CH3F} < {CH3OH}.',
      'd) Pentane: dispersion only. Acetone: dipole–dipole. Acetic acid: H-bonding. {C5H12} < {CH3COCH3} < {CH3COOH}.'] },
  { slot: 12, pts: 12,
    prompt: 'Calculate the pH of each solution at 25 °C.',
    parts: [pH(9.35, { label: 'a) 0.30 M pyridine, {C5H5N}, pKb = 8.77', show: '9.35', traps: [{ v: 4.65, msg: '4.65 is the pOH. pH = 14.00 − 4.65.' }] }),
      pH(1.12, { label: 'b) 0.075 M {HNO3}, pKa = −1.4', show: '1.12' })],
    steps: [
      'a) Kb = 10^(−8.77) = 1.70 × 10⁻⁹. [OH⁻] = √(1.70 × 10⁻⁹ × 0.30) = 2.26 × 10⁻⁵ M, far below 0.30 M, so the shortcut holds.',
      'pOH = −log(2.26 × 10⁻⁵) = 4.65, so pH = 14.00 − 4.65 = 9.35.',
      'b) A negative pKa means {HNO3} is a strong acid that ionizes completely, so [H⁺] = 0.075 M.',
      'pH = −log(0.075) = 1.12.'] }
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
      'Count atoms in {K2Cr2O7}: K = 2, Cr = 2, O = 7.',
      'Standard states: K(s), Cr(s), {O2(g)}.',
      'Coefficients: K = 2, Cr = 2, {O2} = 7 ÷ 2 = 7/2.',
      'Answer: 2K(s) + 2Cr(s) + 7/2 {O2(g)} → {K2Cr2O7(s)}.'] },
  { slot: 2, pts: 8,
    prompt: 'Use the thermochemical equation to find the standard enthalpy change, in kJ, for the reaction that produces 25.00 g of NO(g).<div class="eq">{N2(g)} + {O2(g)} → 2NO(g)    ΔH°rxn = +180.6 kJ</div><p class="data">Molar masses: N = 14.007, O = 15.999 g/mol</p>',
    parts: [num(75.23, { label: 'Enthalpy change', signed: true, unit: 'kJ', tol: 0.015, sf: 4, show: '+75.23 kJ', traps: [
      { v: 150.5, msg: 'The +180.6 kJ is for 2 mol NO. Divide by 2 to get the heat per mole of NO.' },
      { v: 4515, msg: 'You multiplied grams by kJ. Convert 25.00 g of NO to moles first.' }] })],
    steps: [
      'Molar mass of NO = 14.007 + 15.999 = 30.006 g/mol. Moles = 25.00 ÷ 30.006 = 0.8332 mol.',
      'The +180.6 kJ is for 2 mol NO, which is +90.30 kJ per mol NO.',
      'ΔH = 0.8332 mol × (+180.6 kJ ÷ 2 mol) = +75.23 kJ. The sign stays positive because the reaction is endothermic.'] },
  { slot: 3, pts: 8,
    prompt: 'Use the data table to calculate ΔH°rxn, in kJ, for steam reforming of methane<div class="eq">{CH4(g)} + {H2O(g)} → CO(g) + {3H2(g)}</div>',
    data: [['{CH4(g)}', '−74.8'], ['{H2O(g)}', '−241.8'], ['{H2O(l)}', '−285.8'], ['CO(g)', '−110.5'], ['{H2(g)}', '0']],
    parts: [num(206.1, { label: 'ΔH°rxn', signed: true, unit: 'kJ', tol: 0.005, dp: 1, show: '+206.1 kJ', traps: [
      { v: 250.1, msg: 'You used ΔH°f of {H2O(l)}. The equation has {H2O(g)}, so use −241.8 kJ/mol.' },
      { v: 427.1, msg: 'You added the reactant term instead of subtracting it. ΔH°rxn = products − reactants.' }] })],
    steps: [
      'Products: −110.5 + 3(0) = −110.5 kJ.',
      'Reactants: −74.8 + (−241.8) = −316.6 kJ. Use {H2O(g)}, the state in the equation.',
      'ΔH°rxn = −110.5 − (−316.6) = +206.1 kJ.'] },
  { slot: 4, pts: 8,
    prompt: 'Calculate the mass, in grams, of a 350. mL sample of {Cl2(g)} and He(g) at 75 °C and 1.25 atm total pressure. The partial pressure of {Cl2(g)} is 0.500 atm.<p class="data">Molar masses: {Cl2} = 70.90, He = 4.003 g/mol</p>',
    parts: [num(0.471, { label: 'Mass of the sample', unit: 'g', tol: 0.015, sf: 3, show: '0.471 g', traps: [
      { v: 471, msg: 'You used 350 L. Convert 350. mL to 0.350 L.' },
      { v: 2.19, msg: 'You used 75 for T. The ideal gas law needs kelvin: 75 + 273.15 = 348.15 K.' },
      { v: 0.676, msg: 'You swapped the mole fractions. {Cl2} is 0.500 ÷ 1.25 = 0.400 of the moles.' }] })],
    steps: [
      'Total moles: n = (1.25 atm)(0.350 L) ÷ (0.082057 × 348.15 K) = 0.01531 mol.',
      'χ({Cl2}) = 0.500 ÷ 1.25 = 0.400 and χ(He) = 0.600. So n({Cl2}) = 0.006126 mol and n(He) = 0.009189 mol.',
      'Mass = 0.006126 × 70.90 + 0.009189 × 4.003 = 0.4343 + 0.0368 = 0.471 g.'] },
  { slot: 5, pts: 8,
    prompt: 'Hydrogen iodide decomposes at 700 K:<div class="eq">2HI(g) → {H2(g)} + {I2(g)}</div>The plot shows 1/[HI] against time. Find the reaction order and the rate constant.',
    figure: { kind: 'plot', x: { label: 'Time, sec', min: 0, max: 5000, ticks: [0, 1000, 2000, 3000, 4000, 5000] },
      y: { label: '1/[HI]', min: 8, max: 18, ticks: [8, 10, 12, 14, 16, 18], fmt: 'int' },
      xs: [0, 500, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000], m: 1.20e-3, b: 10.0, eq: 'y = 1.20E−03x + 10.0' },
    parts: [ch('Reaction order', ORDERS, 2, { inline: true }),
      num(1.20e-3, { label: 'Rate constant k', tol: 0.01, sf: 3, show: '1.20 × 10⁻³' }),
      ch('Units of k', ['M⁻¹·s⁻¹', 's⁻¹', 'M·s⁻¹', 'M⁻¹·min⁻¹'], 0, { inline: true })],
    steps: [
      'The straight line is 1/[A] against t, which matches the second-order law 1/[A] = kt + 1/[A]₀.',
      'For second order, k = slope = 1.20 × 10⁻³.',
      'The y-axis is in M⁻¹ and the x-axis in s, so k = 1.20 × 10⁻³ M⁻¹·s⁻¹.'] },
  { slot: 6, pts: 8,
    prompt: 'The reaction {C12H22O11(aq)} + {H2O(l)} → {2C6H12O6(aq)} is first order in [{C12H22O11}] and first order in [{H^+}]. Write the rate law. Then find the factor by which the initial rate changes if [{C12H22O11}] is quadrupled and [HCl] is halved.',
    parts: [{ type: 'exponents', label: 'Rate law: rate = k', species: ['[C12H22O11]', '[H^+]'], answer: [1, 1] },
      num(2, { label: 'Rate changes by a factor of', tol: 0.01, show: '2', traps: [
        { v: 4, msg: 'HCl is a strong acid, so halving [HCl] halves [{H^+}] too. Factor = 4 × ½ = 2.' },
        { v: 4.5, msg: 'You added the factors. Multiply them: 4 × ½ = 2.' }] })],
    steps: [
      'Rate = k[{C12H22O11}][{H^+}].',
      'HCl is a strong acid, so halving it halves [{H^+}].',
      'Factor = (4)¹ × (½)¹ = 2.'] },
  energyQ({ R: 70, TS1: 130, I: 40, TS2: 175, P: 100 }, { therm: 1, small: 2, large: 0, ts: 1, steps: [
    '{2D} sits above {2A} + B, so the overall reaction is endothermic.',
    'Barriers in diagram units: k₁ = 130 − 70 = 60, k₋₁ = 130 − 40 = 90, k₂ = 175 − 40 = 135, k₋₂ = 175 − 100 = 75.',
    'Biggest barrier → smallest k: k₂. Smallest barrier → largest k: k₁.',
    'TS₂ is the highest point, and the 135 climb to it from the B + C valley is the biggest climb on the path. TS₂ controls the rate.'] }),
  { slot: 8, pts: 12,
    prompt: 'Consider the equilibrium<div class="eq">C(s) + {H2O(g)} ⇌ CO(g) + {H2(g)}    ΔHrxn > 0</div>Write Qc, then predict the shift for each change.',
    parts: [ch('Qc =', ['[CO][{H2}] / [{H2O}]', '[CO][{H2}] / ([C][{H2O}])', '[{H2O}] / ([CO][{H2}])', '[CO][{H2}]'], 0),
      shift('a) Add C(s)', 1), shift('b) Raise the pressure', 0), shift('c) Remove some {H2}', 2), shift('d) Lower the temperature', 0)],
    steps: [
      'The solid C drops out, so Qc = [CO][{H2}] ÷ [{H2O}].',
      'Extra solid C does not appear in Q, so there is no change.',
      'The left has 1 mol of gas and the right has 2. Raising pressure shifts toward fewer moles: left. Removing {H2} (product) shifts right to replace it.',
      'ΔH > 0 means heat is a reactant. Lowering T removes heat, so the equilibrium shifts left.'] },
  { slot: 9, pts: 6,
    prompt: 'Consider the acid–base reaction<div class="eq">{NaHCO3(aq)} + {NaCH3COO(aq)} ⇌ {Na2CO3(aq)} + {CH3COOH(aq)}</div>',
    parts: [ch('a) Balanced net ionic equation', [
        '{HCO3^-(aq)} + {CH3COO^-(aq)} → {CO3^2-(aq)} + {CH3COOH(aq)}',
        '{NaHCO3(aq)} + {NaCH3COO(aq)} → {Na2CO3(aq)} + {CH3COOH(aq)}',
        '{H^+(aq)} + {CH3COO^-(aq)} → {CH3COOH(aq)}',
        '{CO3^2-(aq)} + {CH3COOH(aq)} → {HCO3^-(aq)} + {CH3COO^-(aq)}'], 0, { w: 2 }),
      { type: 'pair', label: 'b) One conjugate acid–base pair', species: ['{CO3^2-}', '{CH3COOH}', '{HCO3^-}', '{CH3COO^-}', '{Na^+}'], valid: [[2, 0], [1, 3]] }],
    steps: [
      'Split the soluble salts. Acetic acid is a weak acid, so it stays as a molecule.',
      'Cancel the spectator {2Na^+}: {HCO3^-} + {CH3COO^-} → {CO3^2-} + {CH3COOH}.',
      '{HCO3^-} gives {H^+} to {CH3COO^-}. Pairs: {HCO3^-}/{CO3^2-} and {CH3COOH}/{CH3COO^-}.'] },
  { slot: 10, pts: 6,
    prompt: 'Is this reaction reactant-favored or product-favored?<div class="eq">{HCO3^-(aq)} + {CH3COO^-(aq)} ⇌ {CO3^2-(aq)} + {CH3COOH(aq)}</div><p class="data">Ka({H2CO3}) = 4.3×10⁻⁷, Ka({HCO3^-}) = 5.6×10⁻¹¹, Ka({CH3COOH}) = 1.8×10⁻⁵, Ka(HF) = 6.8×10⁻⁴</p>',
    parts: [num(3.1e-6, { label: 'K for the reaction', tol: 0.04, sf: 2, show: '3.1 × 10⁻⁶', traps: [
        { v: 3.2e5, msg: 'You divided upside down. K = Ka(acid on the left, {HCO3^-}) ÷ Ka(acid on the right, {CH3COOH}).' },
        { v: 2.4e-2, msg: 'You used Ka({H2CO3}). The acid on the left is {HCO3^-}, so use Ka = 5.6 × 10⁻¹¹.' }] }),
      ch('The reaction is', FAV, 0, { inline: true })],
    steps: [
      'Acid on the left: {HCO3^-}, Ka = 5.6 × 10⁻¹¹. Acid on the right: {CH3COOH}, Ka = 1.8 × 10⁻⁵.',
      'K = 5.6 × 10⁻¹¹ ÷ 1.8 × 10⁻⁵ = 3.1 × 10⁻⁶.',
      'K < 1 and the stronger acid ({CH3COOH}) is on the right, so the reaction is reactant-favored. Ka({H2CO3}) and Ka(HF) are distractors.'] },
  { slot: 11, pts: 8,
    prompt: 'Rank each set from lowest to highest. Assume otherwise identical conditions.',
    parts: [ord('a) Increasing pKa in water', ['{H2CO3}', '{HCO3^-}', '{HClO4}'], [2, 0, 1]),
      ord('b) Increasing pKb', ['{HSO4^-}', '{CO3^2-}', '{ClO^-}'], [1, 2, 0]),
      ord('c) Increasing enthalpy of vaporization', ['{CH3Cl(l)}', '{CH3NH2(l)}', '{C2H6(l)}'], [2, 0, 1]),
      ord('d) Increasing surface tension', ['{H2O(l)}', '{C2H5OC2H5(l)}', '{CH3OH(l)}'], [1, 2, 0])],
    steps: [
      'a) {HClO4} is a strong acid (lowest pKa). {H2CO3} is weak (pKa ≈ 6.4). Its conjugate base {HCO3^-} is much weaker (pKa ≈ 10.3). {HClO4} < {H2CO3} < {HCO3^-}.',
      'b) {CO3^2-} is the base of very weak {HCO3^-}, so it is the strongest base (pKb ≈ 3.7). {ClO^-} is the base of weak HClO (pKb ≈ 6.5). {HSO4^-} is the base of strong {H2SO4}, so it barely acts as a base. {CO3^2-} < {ClO^-} < {HSO4^-}.',
      'c) Ethane: dispersion only. {CH3Cl}: dipole–dipole. Methylamine: H-bonding through N–H. {C2H6} < {CH3Cl} < {CH3NH2}.',
      'd) Diethyl ether: dipole–dipole but no O–H. Methanol: one O–H. Water: two O–H and the most H-bonding. {C2H5OC2H5} < {CH3OH} < {H2O}.'] },
  { slot: 12, pts: 12,
    prompt: 'Calculate the pH of each solution at 25 °C.',
    parts: [pH(12.12, { label: 'a) 0.40 M methylamine, {CH3NH2}, pKb = 3.36', show: '12.12', traps: [{ v: 1.88, msg: '1.88 is the pOH. pH = 14.00 − 1.88.' }] }),
      pH(12.70, { label: 'b) 0.050 M NaOH, fully dissociated', show: '12.70', traps: [{ v: 1.30, msg: '1.30 is the pOH. pH = 14.00 − 1.30.' }] })],
    steps: [
      'a) Kb = 10^(−3.36) = 4.37 × 10⁻⁴. [OH⁻] = √(4.37 × 10⁻⁴ × 0.40) = 0.0132 M, about 3% of 0.40 M, so the shortcut holds.',
      'pOH = −log(0.0132) = 1.88, so pH = 14.00 − 1.88 = 12.12.',
      'b) NaOH gives one {OH^-} per formula, so [OH⁻] = 0.050 M and pOH = −log(0.050) = 1.30.',
      'pH = 14.00 − 1.30 = 12.70.'] }
] }
];
