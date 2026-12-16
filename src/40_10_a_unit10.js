/* =====================================================================
   MODULE 10 Materials Used in Daily Life (C10.1–C10.4, 15 hours)
   ===================================================================== */
UNITS[9] = {
  n: 10, title: 'Materials Used in Daily Life',
  lessons: [
    { id: 'u10-l1', num: '10.1', title: 'Acids', ne: 'अम्ल', curriculum: ['C10.1'], blocks: [
      { think: 'Lemon, curd, vinegar and tamarind all taste sour. What might they have in common?' },
      { p: 'An **acid** is a substance that gives **hydrogen ions (H⁺)** when dissolved in water. Acids in fruit and food are weak and safe to eat; acids in the laboratory can be strong and corrosive. **Never taste or touch laboratory chemicals.**' },
      { table: { caption: 'Some acids', head: ['Acid', 'Formula', 'Found in or used for'], rows: [['Citric acid', 'C₆H₈O₇', 'Lemon, orange, amla'], ['Lactic acid', 'C₃H₆O₃', 'Curd (dahi), sour milk'], ['Acetic acid', 'CH₃COOH', 'Vinegar'], ['Tartaric acid', 'C₄H₆O₆', 'Tamarind, grapes'], ['Hydrochloric acid', 'HCl', 'Our stomach (digestion); cleaning metals'], ['Sulphuric acid', 'H₂SO₄', 'Car batteries, fertiliser making'], ['Nitric acid', 'HNO₃', 'Fertilisers, explosives'], ['Carbonic acid', 'H₂CO₃', 'Soda drinks']] } },
      { h3: 'Properties of acids' },
      { list: ['Taste sour (food acids only).', 'Turn **blue litmus red**; methyl orange turns red; phenolphthalein stays colourless.', 'pH less than 7.', 'Conduct electricity in water.', 'React with active metals to give a salt and **hydrogen gas**: Zn + 2HCl → ZnCl₂ + H₂↑', 'React with carbonates to give a salt, water and **carbon dioxide**: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑', 'React with bases to give a salt and water (**neutralisation**).', 'Strong acids are corrosive: they burn skin and eat through cloth and some metals.'] },
      { fig: 'os-universal-indicator', h: 200, cap: 'Universal indicator turns red and orange in acids (low pH), green in neutral water and blue to purple in bases.' }, { ix: 'acidSim' },
      { p: 'Uses: lemon and vinegar in food; hydrochloric acid in our stomach kills germs and helps digestion; sulphuric acid in batteries and fertilisers; nitric acid in fertilisers; acids for cleaning metals and making dyes and medicines.' }
    ] },
    { id: 'u10-l2', num: '10.2', title: 'Bases and alkalis', ne: 'क्षार', curriculum: ['C10.1'], blocks: [
      { p: 'A **base** is a substance that reacts with an acid to form a salt and water. Most metal oxides and hydroxides are bases. A base that dissolves in water is an **alkali**; it gives **hydroxide ions (OH⁻)** in water.' },
      { table: { caption: 'Some bases', head: ['Base', 'Formula', 'Used for'], rows: [['Sodium hydroxide (caustic soda)', 'NaOH', 'Soap, paper, drain cleaner'], ['Potassium hydroxide', 'KOH', 'Soft soaps, batteries'], ['Calcium hydroxide (slaked lime)', 'Ca(OH)₂', 'Whitewash, reducing acidity of soil, plaster'], ['Magnesium hydroxide (milk of magnesia)', 'Mg(OH)₂', 'Antacid for acidity'], ['Ammonium hydroxide', 'NH₄OH', 'Cleaning glass, fertilisers'], ['Calcium oxide (quicklime)', 'CaO', 'Cement, glass']] } },
      { h3: 'Properties of bases' },
      { list: ['Taste bitter and feel soapy (never taste or touch strong ones).', 'Turn **red litmus blue**; phenolphthalein turns pink; methyl orange turns yellow.', 'pH more than 7.', 'Alkalis conduct electricity in water.', 'React with acids to form salt and water: NaOH + HCl → NaCl + H₂O', 'Strong alkalis such as caustic soda are corrosive and burn skin.'] },
      { ix: 'acidBaseSort' }
    ] },
    { id: 'u10-l3', num: '10.3', title: 'Salts, neutralisation and indicators', ne: 'लवण', curriculum: ['C10.1'], blocks: [
      { p: 'When an acid reacts with a base, the hydrogen ions of the acid and the hydroxide ions of the base join to form water, and a **salt** is left. This reaction is **neutralisation**:' },
      { box: { type: 'updated', title: 'Neutralisation', text: 'acid + base → salt + water. For example HCl + NaOH → NaCl + H₂O, and H₂SO₄ + 2KOH → K₂SO₄ + 2H₂O.' } },
      { table: { caption: 'Some salts', head: ['Salt', 'Formula', 'Use'], rows: [['Sodium chloride (common salt)', 'NaCl', 'Food, preserving'], ['Sodium bicarbonate (baking soda)', 'NaHCO₃', 'Baking, antacid'], ['Sodium carbonate (washing soda)', 'Na₂CO₃·10H₂O', 'Washing, softening hard water'], ['Calcium carbonate', 'CaCO₃', 'Limestone, marble, cement, chalk'], ['Copper sulphate (blue vitriol)', 'CuSO₄·5H₂O', 'Fungicide on crops'], ['Potassium nitrate', 'KNO₃', 'Fertiliser'], ['Ammonium sulphate', '(NH₄)₂SO₄', 'Fertiliser'], ['Alum (fitkiri)', 'K₂SO₄·Al₂(SO₄)₃·24H₂O', 'Purifying water, stopping bleeding after shaving']] } },
      { h3: 'Indicators and pH' },
      { p: 'An **indicator** changes colour in acids and bases. The **pH scale** runs from 0 to 14: below 7 is acidic, 7 is neutral (pure water), above 7 is basic. Each step of 1 means ten times more or less acidic. **Universal indicator** shows a different colour for each pH.' },
      { ix: 'indicatorLab' },
      { fig: 'os-indicator-ranges', h: 300, cap: 'Each indicator changes colour over its own pH range: methyl orange in acids around pH 3–4.5, phenolphthalein in bases around pH 8–10.' },
      { ix: 'phScale' }, { ix: 'salt3D' },
      { p: 'Neutralisation in daily life: antacids (milk of magnesia, baking soda) relieve stomach acidity; farmers add lime to acidic soil; baking soda on a bee sting (acidic) and vinegar on a wasp sting (basic) give some relief; toothpaste (basic) neutralises acids made by mouth bacteria that cause tooth decay.' }
    ] },
    { id: 'u10-l4', num: '10.4', title: 'Acid rain', curriculum: ['C10.2'], blocks: [
      { think: 'Rain should be clean water. How could it become acidic?' },
      { p: 'Normal rain is slightly acidic (pH about 5.6) because carbon dioxide in the air dissolves in it to form weak carbonic acid. **Acid rain** is rain with pH below 5.6, made more acidic by pollution.' },
      { ix: 'acidRainSteps' },
      { h3: 'Causes' },
      { list: ['Burning coal and diesel in factories, brick kilns and power plants releases **sulphur dioxide (SO₂)**.', 'Vehicle engines and burning fuel at high temperature release **nitrogen oxides (NO and NO₂)**.', 'Volcanoes also release sulphur dioxide naturally.', 'In the air these gases react with oxygen and water to form sulphuric acid and nitric acid, which fall as acid rain, fog or snow, sometimes far from where the pollution started.'] },
      { p: 'Simplified reactions: SO₂ + H₂O → H₂SO₃ (sulphurous acid), then 2H₂SO₃ + O₂ → 2H₂SO₄ (sulphuric acid). And 4NO₂ + 2H₂O + O₂ → 4HNO₃ (nitric acid).' },
      { h3: 'Effects' },
      { list: ['Damages leaves and makes trees weak; forests die back.', 'Makes lakes and rivers acidic, killing fish and frogs.', 'Washes nutrients out of soil and lowers crop yields.', 'Corrodes buildings, bridges and statues of marble and limestone: CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂. The Taj Mahal’s marble has yellowed and pitted, and stone carvings in old temples are at risk.', 'Corrodes metal pipes, rails and vehicles.', 'The polluting gases also harm human lungs.'] },
      { fig: 'os-acid-rain', h: 220, cap: 'Trees killed by acid rain, and a stone statue worn away by it.' },
      { h3: 'Prevention' },
      { list: ['Use clean energy: hydropower, solar and electric vehicles instead of coal and diesel.', 'Fit filters and scrubbers in factory chimneys; use cleaner brick-kiln technology.', 'Maintain vehicles; use public transport, cycles and walking.', 'Add lime to acidified lakes and soil as a short-term fix.'] }
    ] },
    { id: 'u10-l5', num: '10.5', title: 'Hard and soft water', curriculum: ['C10.3'], blocks: [
      { think: 'Why does soap lather easily with rainwater, but form white scum with some well water?' },
      { p: '**Soft water** forms lather easily with soap. **Hard water** does not lather easily; instead it forms a white, sticky scum. Hardness is caused by dissolved salts of **calcium** and **magnesium**, picked up as water flows through rocks such as limestone and dolomite. Rainwater is soft; water from wells, springs and deep tube wells is often hard.' },
      { ix: 'latherTest' },
      { table: { caption: 'Two kinds of hardness', head: ['', 'Temporary hardness', 'Permanent hardness'], rows: [['Caused by', 'Calcium and magnesium bicarbonates: Ca(HCO₃)₂, Mg(HCO₃)₂', 'Calcium and magnesium chlorides and sulphates: CaCl₂, MgSO₄'], ['Removed by boiling?', 'Yes', 'No'], ['Removed by washing soda?', 'Yes', 'Yes']] } },
      { h3: 'Removing hardness' },
      { list: ['**Boiling** removes temporary hardness: Ca(HCO₃)₂ → CaCO₃↓ + H₂O + CO₂↑. The insoluble calcium carbonate settles as **scale** (the white crust inside kettles).', '**Adding washing soda** (sodium carbonate) removes both kinds: CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl. The calcium is removed as a solid.', 'Ion-exchange water softeners and some home filters also remove hardness.'] },
      { table: { caption: 'Advantages and disadvantages of hard water', head: ['Advantages', 'Disadvantages'], rows: [['Contains calcium and magnesium, useful minerals for bones and teeth', 'Wastes soap; clothes stay dirty and feel rough'], ['Tastes better than very soft water', 'Forms scale in kettles, boilers and pipes, wasting fuel and blocking pipes'], ['Less likely to dissolve lead from old pipes', 'Food such as pulses takes longer to cook'], ['', 'Leaves white marks on dishes and taps']] } }
    ] },
    { id: 'u10-l6', num: '10.6', title: 'Alloys', ne: 'मिश्रित धातु', curriculum: ['C10.4'], blocks: [
      { think: 'Pure iron rusts and pure gold is soft. How are spoons that never rust and jewellery that does not bend made?' },
      { p: 'An **alloy** is a mixture of a metal with one or more other metals or a non-metal, melted together. Alloys are made to be harder, stronger, more resistant to rust, more attractive or cheaper than the pure metal.' },
      { table: { caption: 'Steel, brass and bronze', head: ['Alloy', 'Made of', 'Properties', 'Uses'], rows: [['Steel', 'Iron + about 0.1–1.5% carbon', 'Hard, strong, can be shaped', 'Rods for buildings, bridges, vehicles, tools, rails'], ['Stainless steel', 'Iron + carbon + about 18% chromium + 8% nickel', 'Does not rust, shiny', 'Utensils, sinks, surgical instruments, cutlery'], ['Brass', 'Copper (about 60–70%) + zinc (30–40%)', 'Golden yellow, does not rust easily, easily shaped', 'Karuwa, lamps (diyo), door handles, musical instruments, screws, taps'], ['Bronze', 'Copper (about 88%) + tin (12%)', 'Hard, resists corrosion, rings well', 'Statues, bells, medals, kasaudi and kasa utensils']] } },
      { fig: 'os-steel', h: 240, cap: 'Molten iron being poured to make steel. Adding a little carbon makes iron much harder and stronger.' },
      { ix: 'alloySort' }, { ix: 'alloyLayers' },
      { p: 'Nepal has a long tradition of alloys. The Newar metal workers of Patan cast bronze and copper statues by the lost-wax method, and households use brass and bell-metal (kasa) vessels. Other common alloys are solder (tin and lead, for joining wires), duralumin (aluminium with copper, for aircraft) and 22-carat gold (gold with copper or silver, for jewellery).' }
    ] }
  ],
  glossary: [
    { term: 'Acid', ne: 'अम्ल', def: 'A substance that gives hydrogen ions (H⁺) in water; pH below 7.' },
    { term: 'Base', ne: 'क्षार', def: 'A substance that reacts with an acid to give salt and water.' },
    { term: 'Alkali', def: 'A base that dissolves in water, giving hydroxide ions (OH⁻).' },
    { term: 'Salt', ne: 'लवण', def: 'A compound formed, with water, when an acid reacts with a base.' },
    { term: 'Neutralisation', def: 'The reaction of an acid with a base to form salt and water.' },
    { term: 'Indicator', def: 'A substance that changes colour in acids and bases, such as litmus.' },
    { term: 'pH', def: 'A scale from 0 to 14 for acidity: below 7 acidic, 7 neutral, above 7 basic.' },
    { term: 'Litmus', def: 'An indicator: acids turn blue litmus red; bases turn red litmus blue.' },
    { term: 'Acid rain', def: 'Rain with pH below 5.6 caused by sulphur and nitrogen oxides from pollution.' },
    { term: 'Hard water', def: 'Water containing calcium and magnesium salts that does not lather easily with soap.' },
    { term: 'Soft water', def: 'Water that lathers easily with soap.' },
    { term: 'Temporary hardness', def: 'Hardness caused by bicarbonates; removed by boiling.' },
    { term: 'Permanent hardness', def: 'Hardness caused by chlorides and sulphates; not removed by boiling.' },
    { term: 'Washing soda', def: 'Sodium carbonate, used to soften hard water.' },
    { term: 'Alloy', ne: 'मिश्रित धातु', def: 'A mixture of a metal with other metals or a non-metal.' },
    { term: 'Steel', def: 'An alloy of iron with a little carbon.' },
    { term: 'Brass', def: 'An alloy of copper and zinc.' },
    { term: 'Bronze', def: 'An alloy of copper and tin.' }
  ],
  mistakes: [
    { title: '“All acids are dangerous.”', text: 'Food acids such as citric and lactic acid are weak and safe. Strong laboratory acids are corrosive.' },
    { title: '“All bases are alkalis.”', text: 'Only bases that dissolve in water are alkalis. Copper oxide is a base but not an alkali.' },
    { title: '“Salt means only common salt.”', text: 'Any compound formed by neutralisation is a salt: copper sulphate, potassium nitrate and calcium carbonate are all salts.' },
    { title: '“Boiling removes all hardness.”', text: 'Boiling removes only temporary hardness. Washing soda removes both kinds.' },
    { title: '“Brass contains tin.”', text: 'Brass is copper and zinc. Bronze is copper and tin.' }
  ],
  worked: [
    { title: 'Writing a neutralisation equation', q: 'Write the balanced equation for sulphuric acid neutralising sodium hydroxide.', steps: ['Word: sulphuric acid + sodium hydroxide → sodium sulphate + water.', 'Skeleton: H₂SO₄ + NaOH → Na₂SO₄ + H₂O.', 'Two Na needed: 2NaOH. Then H: 2 + 2 = 4 on the left, so 2H₂O.', 'Balanced: **H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O**.'] },
    { title: 'Which kind of hardness?', q: 'A water sample lathers well after boiling. Another lathers well only after adding washing soda. Explain.', steps: ['Boiling removed the hardness in the first sample, so it was **temporary** (bicarbonates).', 'The second was not softened by boiling, so it was **permanent** (chlorides or sulphates).', 'Washing soda removes both kinds by turning calcium and magnesium into insoluble carbonates.'] }
  ],
  practice: [
    { id: 'u10-q1', type: 'mcq', codes: ['C10.1'], ca: true, assess: ['C10-S1'], q: 'Acids turn blue litmus:', options: ['Red', 'Green', 'Yellow', 'Blue (no change)'], answer: 0, fbOk: 'Correct.', fbNo: 'Not quite. Acids turn blue litmus red.' },
    { id: 'u10-q2', type: 'mcq', codes: ['C10.1'], q: 'Which acid is found in curd?', options: ['Citric acid', 'Lactic acid', 'Acetic acid', 'Tartaric acid'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Curd contains lactic acid.' },
    { id: 'u10-q3', type: 'mcq', codes: ['C10.1'], q: 'A solution has pH 11. It is:', options: ['Strongly acidic', 'Weakly acidic', 'Neutral', 'Basic'], answer: 3, fbOk: 'Correct.', fbNo: 'Not quite. Above 7 is basic.' },
    { id: 'u10-q4', type: 'mcq', codes: ['C10.1'], q: 'Zinc reacts with dilute hydrochloric acid to give zinc chloride and:', options: ['Oxygen', 'Carbon dioxide', 'Hydrogen', 'Chlorine'], answer: 2, fbOk: 'Correct.', fbNo: 'Not quite. Metals and acids give hydrogen gas.' },
    { id: 'u10-q5', type: 'short', codes: ['C10.1'], ca: true, assess: ['C10-S2'], q: 'Write two uses each of acids, bases and salts.', model: 'For example:', points: ['Acids: sulphuric acid in car batteries; hydrochloric acid in digestion; vinegar in food.', 'Bases: slaked lime for whitewash and acidic soil; caustic soda for soap; milk of magnesia as antacid.', 'Salts: common salt for food; washing soda for softening water; copper sulphate as fungicide.'] },
    { id: 'u10-q6', type: 'mcq', codes: ['C10.1'], q: 'Acid + base → ?', options: ['Salt + hydrogen', 'Salt + water', 'Water + carbon dioxide', 'Oxygen + water'], answer: 1, fbOk: 'Correct. This is neutralisation.', fbNo: 'Not quite. Acid + base → salt + water.' },
    { id: 'u10-q7', type: 'mcq', codes: ['C10.2'], ca: true, assess: ['C10-S3'], q: 'Acid rain is mainly caused by:', options: ['Carbon monoxide and dust', 'Sulphur dioxide and nitrogen oxides', 'Oxygen and nitrogen', 'Water vapour'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. SO₂ and nitrogen oxides form sulphuric and nitric acids.' },
    { id: 'u10-q8', type: 'short', codes: ['C10.2'], q: 'Write three harmful effects of acid rain.', model: 'For example:', points: ['Damages trees and forests.', 'Kills fish in acidic lakes.', 'Corrodes marble and limestone buildings and statues, and metal structures.', 'Washes nutrients from soil.'] },
    { id: 'u10-q9', type: 'mcq', codes: ['C10.3'], ca: true, assess: ['C10-S4'], q: 'Temporary hardness of water is caused by:', options: ['Calcium and magnesium bicarbonates', 'Calcium chloride', 'Magnesium sulphate', 'Sodium chloride'], answer: 0, fbOk: 'Correct.', fbNo: 'Not quite. Bicarbonates cause temporary hardness.' },
    { id: 'u10-q10', type: 'tf', codes: ['C10.3'], q: 'Washing soda can remove both temporary and permanent hardness.', answer: true, fbOk: 'Correct.', fbNo: 'Not quite. Washing soda removes both kinds.' },
    { id: 'u10-q11', type: 'short', codes: ['C10.3'], q: 'Give two advantages and two disadvantages of hard water.', model: 'For example:', points: ['Advantages: provides calcium and magnesium; tastes better.', 'Disadvantages: wastes soap; forms scale in kettles and pipes, wasting fuel.'] },
    { id: 'u10-q12', type: 'mcq', codes: ['C10.4'], ca: true, assess: ['C10-S5'], q: 'Bronze is an alloy of:', options: ['Copper and zinc', 'Copper and tin', 'Iron and carbon', 'Iron and chromium'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Bronze = copper + tin.' },
    { id: 'u10-q13', type: 'mcq', codes: ['C10.4'], q: 'Stainless steel does not rust because it contains:', options: ['Extra carbon', 'Chromium and nickel', 'Zinc', 'Tin'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Chromium (and nickel) protect it from rust.' }
  ],
  tasks: [],
  revision: { codes: ['C10.1', 'C10.2', 'C10.3', 'C10.4'], groups: [
    { h: 'Acids', points: ['Give H⁺; pH < 7; sour; blue litmus → red.', 'Metal → salt + H₂; carbonate → salt + water + CO₂; base → salt + water.', 'Citric (lemon), lactic (curd), acetic (vinegar), HCl (stomach), H₂SO₄ (battery).'] },
    { h: 'Bases and salts', points: ['Bases: give OH⁻ in water (alkalis); pH > 7; red litmus → blue; phenolphthalein pink.', 'NaOH soap; Ca(OH)₂ whitewash; Mg(OH)₂ antacid.', 'Acid + base → salt + water. NaCl, NaHCO₃, Na₂CO₃, CaCO₃, CuSO₄, alum.'] },
    { h: 'Acid rain', points: ['pH < 5.6; SO₂ and NOₓ from coal, diesel, kilns and vehicles.', 'Harms forests, lakes, soil, buildings, statues. Prevent with clean energy and filters.'] },
    { h: 'Hard water', points: ['Ca and Mg salts. Temporary: bicarbonates (boil). Permanent: chlorides, sulphates (washing soda).', 'Wastes soap, forms scale; but provides minerals.'] },
    { h: 'Alloys', points: ['Steel: Fe + C. Stainless: + Cr + Ni. Brass: Cu + Zn. Bronze: Cu + Sn.'] }] }
};
Object.assign(H.KEYS, {
  'u10-l1': ['Acids give H⁺ ions, taste sour and turn blue litmus red.', 'They react with metals (hydrogen), carbonates (CO₂) and bases (salt + water).'],
  'u10-l2': ['Bases neutralise acids; alkalis are bases that dissolve in water.', 'They turn red litmus blue and phenolphthalein pink.'],
  'u10-l3': ['Acid + base → salt + water.', 'pH below 7 acidic, 7 neutral, above 7 basic.'],
  'u10-l4': ['SO₂ and nitrogen oxides make rain acidic (pH below 5.6).', 'It harms forests, lakes, soil and stone buildings.'],
  'u10-l5': ['Calcium and magnesium salts make water hard.', 'Boiling removes temporary hardness; washing soda removes both kinds.'],
  'u10-l6': ['Alloys are harder, stronger or rust-free mixtures of metals.', 'Steel: iron + carbon. Brass: copper + zinc. Bronze: copper + tin.']
});
