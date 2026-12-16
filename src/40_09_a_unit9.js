/* =====================================================================
   MODULE 9 Matter (C9.1–C9.6, 15 hours)
   Element data for atomic numbers 1–20: [symbol, name, mass, valency, type]
   ===================================================================== */
H.EL = [null, ['H', 'Hydrogen', 1, 1, 'n'], ['He', 'Helium', 4, 0, 'g'], ['Li', 'Lithium', 7, 1, 'm'], ['Be', 'Beryllium', 9, 2, 'm'], ['B', 'Boron', 11, 3, 'd'], ['C', 'Carbon', 12, 4, 'n'], ['N', 'Nitrogen', 14, 3, 'n'], ['O', 'Oxygen', 16, 2, 'n'], ['F', 'Fluorine', 19, 1, 'n'], ['Ne', 'Neon', 20, 0, 'g'],
  ['Na', 'Sodium', 23, 1, 'm'], ['Mg', 'Magnesium', 24, 2, 'm'], ['Al', 'Aluminium', 27, 3, 'm'], ['Si', 'Silicon', 28, 4, 'd'], ['P', 'Phosphorus', 31, 3, 'n'], ['S', 'Sulphur', 32, 2, 'n'], ['Cl', 'Chlorine', 35.5, 1, 'n'], ['Ar', 'Argon', 40, 0, 'g'], ['K', 'Potassium', 39, 1, 'm'], ['Ca', 'Calcium', 40, 2, 'm']];
H.shells = z => { const s = []; let left = z; [2, 8, 8, 2].forEach(c => { if (left > 0) { s.push(Math.min(c, left)); left -= c; } }); return s; };
UNITS[8] = {
  n: 9, title: 'Matter',
  lessons: [
    { id: 'u9-l1', num: '9.1', title: 'Inside the atom', ne: 'परमाणु', curriculum: ['C9.1'], blocks: [
      { think: 'If you keep cutting a piece of copper wire in half, could you go on for ever?' },
      { p: 'All matter is made of tiny particles called **atoms**. An atom is the smallest particle of an element that can take part in a chemical reaction. Atoms are about 0.1 nanometres across: ten million of them in a row would measure only a millimetre.' },
      { p: 'An atom has a tiny, heavy centre called the **nucleus**, containing **protons** and **neutrons**. Light **electrons** move around the nucleus in fixed paths called **shells** or orbits. Because the nucleus is so small, an atom is mostly empty space.' },
      { fig: 'os-atom-size', h: 200, cap: 'If an atom were the size of a football stadium, its nucleus would be about the size of a blueberry.' },
      { table: { caption: 'Particles in an atom', head: ['Particle', 'Symbol', 'Charge', 'Relative mass', 'Where'], rows: [['Proton', 'p⁺', '+1', '1', 'Nucleus'], ['Neutron', 'n⁰', '0', '1', 'Nucleus'], ['Electron', 'e⁻', '−1', '1/1836 (almost 0)', 'Shells around the nucleus']] } },
      { list: ['The number of protons is the **atomic number (Z)**. It decides which element the atom is: every carbon atom has 6 protons.', 'In a neutral atom, the number of electrons equals the number of protons, so the charges balance.', 'The **mass number (A)** is the number of protons plus neutrons. Neutrons = A − Z.', 'Example: sodium has Z = 11 and A = 23, so it has 11 protons, 11 electrons and 12 neutrons.'] }, { ix: 'buildAtom' },
      { p: 'The electron was discovered by J. J. Thomson (1897), the nucleus by Ernest Rutherford (1911) and the neutron by James Chadwick (1932). Niels Bohr (1913) proposed that electrons move in fixed shells with fixed energies.' }
    ] },
    { id: 'u9-l2', num: '9.2', title: 'Electron configuration', curriculum: ['C9.1'], blocks: [
      { p: 'The arrangement of electrons in the shells of an atom is its **electron configuration**. Shells are numbered from the nucleus outwards (n = 1, 2, 3, 4) or named K, L, M, N.' },
      { box: { type: 'updated', title: 'Bohr–Bury rules', text: 'The largest number of electrons a shell can hold is 2n²: K (n = 1) holds 2, L (n = 2) holds 8, M (n = 3) holds 18. Electrons fill the inner shells first. The outermost shell never holds more than 8 electrons. For the first 20 elements, the M shell takes 8 and the next electrons go into N.' } },
      { ix: 'atomBuilder' },
      { table: { caption: 'Electron configurations of some elements', head: ['Element', 'Z', 'K', 'L', 'M', 'N', 'Written as'], rows: [['Hydrogen', '1', '1', '', '', '', '1'], ['Carbon', '6', '2', '4', '', '', '2, 4'], ['Oxygen', '8', '2', '6', '', '', '2, 6'], ['Neon', '10', '2', '8', '', '', '2, 8'], ['Sodium', '11', '2', '8', '1', '', '2, 8, 1'], ['Chlorine', '17', '2', '8', '7', '', '2, 8, 7'], ['Potassium', '19', '2', '8', '8', '1', '2, 8, 8, 1'], ['Calcium', '20', '2', '8', '8', '2', '2, 8, 8, 2']] } },
      { ix: 'atom3D' },
      { ix: 'configFill' }
    ] },
    { id: 'u9-l3', num: '9.3', title: 'Valency', ne: 'संयोजकता', curriculum: ['C9.2'], blocks: [
      { think: 'Why does one hydrogen atom join with one chlorine atom (HCl), but two hydrogen atoms join with one oxygen atom (H₂O)?' },
      { p: 'Electrons in the outermost shell are **valence electrons**. They take part in chemical reactions. Atoms are most stable when their outer shell is full: 8 electrons (an **octet**), or 2 for the first shell (a **duplet**), as in the noble gases helium, neon and argon.' },
      { p: '**Valency** is the combining capacity of an element: the number of electrons an atom gives, takes or shares to complete its outer shell.' },
      { list: ['If an atom has 1, 2 or 3 valence electrons, it usually **gives** them: valency = number of valence electrons (Na 1, Mg 2, Al 3).', 'If it has 5, 6 or 7, it usually **takes** electrons: valency = 8 − valence electrons (N 3, O 2, Cl 1).', 'With 4 it **shares**: valency 4 (C, Si).', 'With a full outer shell, valency is 0 (He, Ne, Ar): noble gases hardly react.', 'Hydrogen has one electron and valency 1.'] },
      { ix: 'valencyFill' },
      { table: { caption: 'Valency of some radicals', head: ['Radical', 'Formula', 'Valency'], rows: [['Hydroxide', 'OH', '1'], ['Nitrate', 'NO₃', '1'], ['Bicarbonate', 'HCO₃', '1'], ['Ammonium', 'NH₄', '1'], ['Carbonate', 'CO₃', '2'], ['Sulphate', 'SO₄', '2'], ['Phosphate', 'PO₄', '3']] } },
      { p: 'A **radical** is a group of atoms that behaves like a single atom in reactions and has its own valency. Some elements have more than one valency (**variable valency**), for example iron (2 and 3) and copper (1 and 2).' }
    ] },
    { id: 'u9-l4', num: '9.4', title: 'The periodic table', curriculum: ['C9.3'], blocks: [
      { think: 'Supermarkets put similar goods on the same shelf. How might chemists arrange more than 100 elements?' },
      { p: 'In 1869 the Russian chemist **Dmitri Mendeleev** arranged the 63 known elements in order of increasing atomic mass, in rows and columns so that elements with similar properties fell in the same column. He left gaps for elements not yet discovered and predicted their properties. When gallium and germanium were found, they matched his predictions.' },
      { fig: 'os-mendeleev', h: 220, cap: 'Dmitri Mendeleev and his periodic table of 1869.' },
      { p: 'In 1913 Henry Moseley showed that atomic number is more basic than atomic mass. This gives the **modern periodic law**:' },
      { box: { type: 'updated', title: 'Modern periodic law', text: 'The physical and chemical properties of elements are periodic functions of their atomic numbers.' } },
      { list: ['The modern periodic table has **7 horizontal rows called periods** and **18 vertical columns called groups**.', 'The period number = the number of shells: sodium (2, 8, 1) is in period 3.', 'Elements in the same main group have the same number of valence electrons, so they react in similar ways: lithium, sodium and potassium all have 1.', 'Metals are on the left and middle, non-metals on the right, and metalloids such as boron and silicon along a zigzag between them.', 'Group 1: alkali metals; group 2: alkaline earth metals; groups 3–12: transition metals; group 17: halogens; group 18: noble gases.', '118 elements are known today; the last four were named in 2016.'] },
      { ix: 'periodicTable' }
    ] },
    { id: 'u9-l5', num: '9.5', title: 'Periodic trends', curriculum: ['C9.3'], blocks: [
      { p: 'Because electron configuration repeats in a pattern, properties change in regular steps across a period and down a group. These patterns are **periodic trends**.' },
      { table: { caption: 'Periodic trends', head: ['Property', 'Across a period (left to right)', 'Down a group'], rows: [['Number of shells', 'Stays the same', 'Increases by one each period'], ['Valency', 'Rises from 1 to 4, then falls to 0 (Na 1, Mg 2, Al 3, Si 4, P 3, S 2, Cl 1, Ar 0)', 'Stays the same'], ['Atomic size', 'Decreases: more protons pull the same shells closer', 'Increases: more shells are added'], ['Metallic character', 'Decreases: metals → metalloids → non-metals', 'Increases: atoms lose outer electrons more easily']] } },
      { fig: 'os-atomic-radius', h: 300, cap: 'Atomic radius against atomic number: peaks at each alkali metal (Li, Na, K, Rb, Cs), falling across each period.' },
      { ix: 'trendCheck' }
    ] },
    { id: 'u9-l6', num: '9.6', title: 'Molecular formulas', curriculum: ['C9.4'], blocks: [
      { p: 'A **molecule** is the smallest particle of a substance that can exist freely and keep its properties. A **molecular formula** uses symbols and numbers to show which atoms, and how many of each, are in one molecule. H₂O means two hydrogen atoms and one oxygen atom.' },
      { fig: 'os-methane-models', h: 160, cap: 'Methane, CH₄, shown as a formula, a structural formula, a ball-and-stick model and a space-filling model.' },
      { h3: 'Writing a formula: the criss-cross method' },
      { olist: ['Write the symbols (or radicals) side by side, the metal or positive part first: Al O.', 'Write each valency above its symbol: Al 3, O 2.', 'Cross the valencies over and write them as subscripts: Al₂O₃.', 'Simplify if both numbers share a factor (Ca 2, O 2 → Ca₂O₂ → CaO). Do not write 1.', 'Put a radical in brackets if more than one is needed: Ca(OH)₂.'] },
      { ix: 'formulaBuilder' }, { ix: 'molecule3D' },
      { table: { caption: 'Formulas of some substances', head: ['Substance', 'Formula'], rows: [['Water', 'H₂O'], ['Carbon dioxide', 'CO₂'], ['Ammonia', 'NH₃'], ['Methane', 'CH₄'], ['Sodium chloride (common salt)', 'NaCl'], ['Calcium carbonate (limestone)', 'CaCO₃'], ['Hydrochloric acid', 'HCl'], ['Sulphuric acid', 'H₂SO₄'], ['Sodium hydroxide', 'NaOH'], ['Calcium hydroxide (slaked lime)', 'Ca(OH)₂']] } },
      { p: 'Some elements exist as molecules of two atoms (**diatomic**): H₂, O₂, N₂, Cl₂. Noble gases exist as single atoms: He, Ne, Ar.' }
    ] },
    { id: 'u9-l7', num: '9.7', title: 'Atomic weight and molecular weight', curriculum: ['C9.5'], blocks: [
      { p: 'Atoms are far too light to weigh in grams, so we compare them with a standard. The **atomic weight** (relative atomic mass) of an element tells how many times heavier one atom is than one-twelfth of a carbon-12 atom. Carbon-12 is 12, so hydrogen is about 1 and oxygen 16.' },
      { p: 'The **molecular weight** (relative molecular mass) is the sum of the atomic weights of all the atoms in one molecule.' },
      { table: { caption: 'Worked molecular weights', head: ['Substance', 'Working', 'Molecular weight'], rows: [['Water, H₂O', '2 × 1 + 16', '18'], ['Carbon dioxide, CO₂', '12 + 2 × 16', '44'], ['Sodium chloride, NaCl', '23 + 35.5', '58.5'], ['Calcium carbonate, CaCO₃', '40 + 12 + 3 × 16', '100'], ['Sulphuric acid, H₂SO₄', '2 × 1 + 32 + 4 × 16', '98']] } },
      { ix: 'massCalc' }
    ] },
    { id: 'u9-l8', num: '9.8', title: 'Chemical equations', curriculum: ['C9.6'], blocks: [
      { think: 'When magnesium ribbon burns, it becomes white powder. Is any matter lost?' },
      { p: 'A **chemical reaction** changes substances into new substances. The starting substances are **reactants**; the new ones are **products**. A **chemical equation** describes a reaction in short form.' },
      { list: ['**Word equation:** magnesium + oxygen → magnesium oxide.', '**Skeleton (formula) equation:** Mg + O₂ → MgO.', '**Balanced equation:** 2Mg + O₂ → 2MgO.'] },
      { p: 'Atoms are not created or destroyed in a reaction; they are only rearranged (**law of conservation of mass**). So a balanced equation has the same number of each kind of atom on both sides. We balance by placing numbers (**coefficients**) in front of formulas, never by changing the small numbers inside a formula.' },
      { fig: 'os-methane-equation', h: 200, cap: 'CH₄ + 2O₂ → CO₂ + 2H₂O: one carbon, four hydrogen and four oxygen atoms on each side.' },
      { ix: 'balancer' },
      { olist: ['Write the skeleton equation with correct formulas.', 'Count the atoms of each element on both sides.', 'Add coefficients one element at a time, leaving hydrogen and oxygen to the end if they appear in several places.', 'Check every element again.'] }
    ] }
  ],
  glossary: [
    { term: 'Atom', ne: 'परमाणु', def: 'The smallest particle of an element that can take part in a chemical reaction.' },
    { term: 'Nucleus', def: 'The small, dense centre of an atom, holding protons and neutrons.' },
    { term: 'Proton', also: ['protons'], def: 'A positively charged particle in the nucleus.' },
    { term: 'Neutron', also: ['neutrons'], def: 'A particle with no charge in the nucleus.' },
    { term: 'Electron', also: ['electrons'], def: 'A very light, negatively charged particle in the shells.' },
    { term: 'Atomic number', def: 'The number of protons in an atom (Z).' },
    { term: 'Mass number', def: 'The number of protons plus neutrons (A).' },
    { term: 'Shell', also: ['shells'], def: 'A fixed energy level in which electrons move: K, L, M, N.' },
    { term: 'Electron configuration', def: 'The arrangement of an atom’s electrons in its shells.' },
    { term: 'Valence electrons', def: 'Electrons in the outermost shell.' },
    { term: 'Valency', ne: 'संयोजकता', def: 'The combining capacity of an element.' },
    { term: 'Octet', def: 'A stable outer shell of eight electrons.' },
    { term: 'Radical', def: 'A group of atoms that acts as one unit in reactions, such as SO₄ or OH.' },
    { term: 'Periodic table', def: 'A table of elements in order of atomic number, arranged in periods and groups.' },
    { term: 'Modern periodic law', def: 'Properties of elements are periodic functions of their atomic numbers.' },
    { term: 'Period', def: 'A horizontal row of the periodic table.' },
    { term: 'Group', def: 'A vertical column of the periodic table.' },
    { term: 'Molecule', def: 'The smallest particle of a substance that can exist freely.' },
    { term: 'Molecular formula', def: 'Symbols and numbers showing the atoms in one molecule.' },
    { term: 'Atomic weight', def: 'Relative mass of an atom compared with 1/12 of a carbon-12 atom.' },
    { term: 'Molecular weight', def: 'Sum of the atomic weights of the atoms in a molecule.' },
    { term: 'Chemical equation', def: 'A short way of describing a reaction with formulas.' },
    { term: 'Balanced equation', def: 'An equation with equal numbers of each atom on both sides.' }
  ],
  mistakes: [
    { title: '“Electrons are in the nucleus.”', text: 'Only protons and neutrons are in the nucleus. Electrons move in shells around it.' },
    { title: '“Mass number = number of neutrons.”', text: 'Mass number = protons + neutrons. Neutrons = mass number − atomic number.' },
    { title: '“Potassium’s configuration is 2, 8, 9.”', text: 'The outer shell cannot hold more than 8, so potassium is 2, 8, 8, 1.' },
    { title: '“Balance H₂O by writing H₂O₂.”', text: 'Changing subscripts changes the substance (H₂O₂ is hydrogen peroxide). Balance with coefficients only: 2H₂O.' },
    { title: '“Atomic size increases across a period.”', text: 'It decreases across a period, because more protons pull the same number of shells closer.' }
  ],
  worked: [
    { title: 'Structure of an atom', q: 'Aluminium has atomic number 13 and mass number 27. Find its protons, electrons, neutrons, configuration and valency.', steps: ['Protons = Z = 13; electrons = 13 (neutral atom).', 'Neutrons = A − Z = 27 − 13 = 14.', 'Configuration: K 2, L 8, M 3 → 2, 8, 3.', '3 valence electrons, which it gives away: valency 3.'] },
    { title: 'Criss-cross formula', q: 'Write the formula of aluminium sulphate.', steps: ['Symbols: Al and SO₄.', 'Valencies: Al 3, SO₄ 2.', 'Cross over: Al₂(SO₄)₃.', 'No common factor, so the formula is **Al₂(SO₄)₃**.'] },
    { title: 'Molecular weight', q: 'Find the molecular weight of calcium hydroxide, Ca(OH)₂ (Ca = 40, O = 16, H = 1).', steps: ['Ca: 1 × 40 = 40.', 'O: 2 × 16 = 32.', 'H: 2 × 1 = 2.', 'Total = 40 + 32 + 2 = **74**.'] },
    { title: 'Balancing an equation', q: 'Balance: H₂ + O₂ → H₂O.', steps: ['Count: left H 2, O 2; right H 2, O 1.', 'Balance O by putting 2 before H₂O: H₂ + O₂ → 2H₂O. Now right has H 4.', 'Balance H by putting 2 before H₂: 2H₂ + O₂ → 2H₂O.', 'Check: H 4 = 4, O 2 = 2. Balanced.'] }
  ],
  practice: [
    { id: 'u9-q1', type: 'mcq', codes: ['C9.1'], ca: true, assess: ['C9-S1'], q: 'Which particle has no charge?', options: ['Proton', 'Electron', 'Neutron', 'Nucleus'], answer: 2, fbOk: 'Correct.', fbNo: 'Not quite. The neutron is neutral.' },
    { id: 'u9-q2', type: 'fill', codes: ['C9.1'], q: 'Chlorine has Z = 17 and A = 35. How many neutrons? (number only)', answers: ['18'], fbOk: 'Correct. 35 − 17 = 18.', fbNo: 'Not quite. Neutrons = 35 − 17 = 18.' },
    { id: 'u9-q3', type: 'mcq', codes: ['C9.1'], ca: true, assess: ['C9-S2'], q: 'The electron configuration of calcium (Z = 20) is:', options: ['2, 8, 10', '2, 8, 8, 2', '2, 18', '2, 8, 2, 8'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Calcium is 2, 8, 8, 2.' },
    { id: 'u9-q4', type: 'mcq', codes: ['C9.1'], q: 'The maximum number of electrons in the L shell is:', options: ['2', '8', '18', '32'], answer: 1, fbOk: 'Correct. 2n² = 2 × 2² = 8.', fbNo: 'Not quite. 2n² with n = 2 gives 8.' },
    { id: 'u9-q5', type: 'mcq', codes: ['C9.2'], ca: true, assess: ['C9-S3'], q: 'The valency of sulphur (2, 8, 6) is:', options: ['6', '2', '8', '0'], answer: 1, fbOk: 'Correct. It gains 2 electrons: 8 − 6 = 2.', fbNo: 'Not quite. With 6 valence electrons it gains 2: valency 2.' },
    { id: 'u9-q6', type: 'tf', codes: ['C9.2'], q: 'Noble gases have a valency of zero because their outer shells are full.', answer: true, fbOk: 'Correct.', fbNo: 'Not quite. Their outer shells are complete, so valency is 0.' },
    { id: 'u9-q7', type: 'mcq', codes: ['C9.3'], ca: true, assess: ['C9-S4'], q: 'The modern periodic law is based on:', options: ['Atomic mass', 'Atomic number', 'Number of neutrons', 'Density'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. It is based on atomic number (Moseley).' },
    { id: 'u9-q8', type: 'mcq', codes: ['C9.3'], q: 'Magnesium (2, 8, 2) is in:', options: ['Period 2, group 2', 'Period 3, group 2', 'Period 2, group 8', 'Period 3, group 12'], answer: 1, fbOk: 'Correct. 3 shells → period 3; 2 valence electrons → group 2.', fbNo: 'Not quite. Three shells → period 3; two valence electrons → group 2.' },
    { id: 'u9-q9', type: 'mcq', codes: ['C9.3'], q: 'Across a period from left to right, atomic size:', options: ['Increases', 'Decreases', 'Stays the same', 'Doubles'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. It decreases as more protons pull the shells closer.' },
    { id: 'u9-q10', type: 'fill', codes: ['C9.4'], ca: true, assess: ['C9-S5'], q: 'Write the formula of magnesium chloride (Mg valency 2, Cl valency 1).', answers: ['MgCl2', 'MgCl₂'], fbOk: 'Correct.', fbNo: 'Not quite. Criss-cross gives MgCl₂.' },
    { id: 'u9-q11', type: 'fill', codes: ['C9.5'], ca: true, assess: ['C9-S6'], q: 'Molecular weight of NH₃ (N = 14, H = 1)? (number only)', answers: ['17'], fbOk: 'Correct. 14 + 3 = 17.', fbNo: 'Not quite. 14 + 3 × 1 = 17.' },
    { id: 'u9-q12', type: 'mcq', codes: ['C9.6'], ca: true, assess: ['C9-S7'], q: 'Which equation is balanced?', options: ['Mg + O₂ → MgO', '2Mg + O₂ → 2MgO', 'Mg + O → MgO₂', '2Mg + 2O₂ → 2MgO'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. 2Mg + O₂ → 2MgO has 2 Mg and 2 O on each side.' },
    { id: 'u9-q13', type: 'short', codes: ['C9.6'], q: 'Write the word equation and the balanced equation for the reaction of sodium with chlorine to form sodium chloride.', model: 'sodium + chlorine → sodium chloride', points: ['Skeleton: Na + Cl₂ → NaCl.', 'Balanced: 2Na + Cl₂ → 2NaCl.'] }
  ],
  tasks: [],
  revision: { codes: ['C9.1', 'C9.2', 'C9.3', 'C9.4', 'C9.5', 'C9.6'], groups: [
    { h: 'Atom', points: ['Nucleus: protons (+1, mass 1) and neutrons (0, mass 1). Shells: electrons (−1, almost 0).', 'Z = protons = electrons. A = protons + neutrons.', 'Shells K, L, M, N hold 2n²: 2, 8, 18; outer shell max 8. K: 2, 8, 8, 1; Ca: 2, 8, 8, 2.'] },
    { h: 'Valency', points: ['1–3 valence electrons: give, valency = number. 5–7: take, 8 − number. 4: share. Full: 0.', 'Radicals: OH 1, NO₃ 1, NH₄ 1, HCO₃ 1, CO₃ 2, SO₄ 2, PO₄ 3.'] },
    { h: 'Periodic table', points: ['Mendeleev 1869 (atomic mass); Moseley 1913 (atomic number).', 'Modern periodic law: properties are periodic functions of atomic number.', '7 periods (= shells), 18 groups (main groups share valence electrons).', 'Across: size ↓, metallic ↓, valency 1→4→0. Down: size ↑, metallic ↑, valency same.'] },
    { h: 'Formulas and equations', points: ['Criss-cross valencies; simplify; brackets for multiple radicals.', 'Molecular weight = sum of atomic weights (H 1, C 12, N 14, O 16, Na 23, Cl 35.5, Ca 40).', 'Balance with coefficients only; atoms are conserved.'] }] }
};
Object.assign(H.KEYS, {
  'u9-l1': ['Protons and neutrons are in the nucleus; electrons move in shells.', 'Atomic number = protons; mass number = protons + neutrons.'],
  'u9-l2': ['Shells hold up to 2n² electrons; the outer shell holds at most 8.', 'Calcium: 2, 8, 8, 2.'],
  'u9-l3': ['Valency is the combining capacity of an element.', 'Give 1–3 electrons, take 1–3 to reach 8, or share 4.'],
  'u9-l4': ['Modern periodic law: properties repeat with atomic number.', '7 periods and 18 groups; groups share valence electrons.'],
  'u9-l5': ['Across a period atoms get smaller and less metallic.', 'Down a group atoms get bigger and more metallic.'],
  'u9-l6': ['A molecular formula shows the atoms in one molecule.', 'Criss-cross the valencies to write formulas.'],
  'u9-l7': ['Atomic weight compares an atom with 1/12 of carbon-12.', 'Molecular weight = sum of the atomic weights.'],
  'u9-l8': ['Atoms are rearranged, never lost: equations must balance.', 'Balance with coefficients, never by changing formulas.']
});
