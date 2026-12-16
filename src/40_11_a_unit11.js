/* =====================================================================
   MODULE 11 The Earth and Universe (C11.1–C11.3, 10 hours)
   ===================================================================== */
UNITS[10] = {
  n: 11, title: 'The Earth and Universe',
  lessons: [
    { id: 'u11-l1', num: '11.1', title: 'Minerals and their types', ne: 'खनिज', curriculum: ['C11.1'], blocks: [
      { think: 'Name three things in your home that came out of the ground.' },
      { p: 'A **mineral** is a naturally occurring, non-living solid with a definite chemical composition and usually a crystal structure, found in the earth’s crust. Rocks are made of minerals. Minerals that are mined because they are useful are an important natural resource. A mineral from which a metal can be extracted profitably is called an **ore**.' },
      { table: { caption: 'Types of minerals', head: ['Type', 'Features', 'Examples'], rows: [['Metallic: ferrous', 'Contain iron', 'Haematite, magnetite (iron ores)'], ['Metallic: non-ferrous', 'Contain metals other than iron', 'Copper, lead, zinc, aluminium (bauxite), tin ores'], ['Metallic: precious', 'Rare, valuable metals', 'Gold, silver, platinum'], ['Non-metallic', 'Contain no metal to extract; often light-coloured, non-lustrous', 'Limestone, mica, gypsum, salt, quartz, talc, graphite, marble'], ['Energy minerals', 'Burnt or used to produce energy', 'Coal, petroleum, natural gas, uranium']] } },
      { h3: 'Properties of minerals' },
      { list: ['**Colour:** iron ores are reddish-brown or black; quartz is usually colourless.', '**Lustre:** how a mineral shines: metallic (galena), glassy (quartz), dull (clay).', '**Hardness:** measured on Mohs’ scale from 1 (talc, softest) to 10 (diamond, hardest).', '**Crystal shape:** many minerals form regular crystals: cubes of salt, six-sided prisms of quartz.', '**Conduction:** metallic minerals conduct heat and electricity; most non-metallic ones do not.', '**State:** almost all are solids; mercury is a liquid metal.'] },
      { ix: 'mineralSort' }, { ix: 'crystal3D' },
      { h3: 'Uses' },
      { list: ['**Construction:** limestone for cement, sand and gravel, marble and slate for buildings and roofs.', '**Industry:** iron for steel, copper for wires, aluminium for vessels, mica for electrical insulation, silica for glass.', '**Agriculture:** phosphate, potash and gypsum for fertilisers.', '**Energy:** coal, petroleum and natural gas; lithium, zinc and manganese in batteries.', '**Jewellery and decoration:** gold, silver, gemstones such as tourmaline and ruby.'] }
    ] },
    { id: 'u11-l2', num: '11.2', title: 'Minerals in Nepal', curriculum: ['C11.1'], blocks: [
      { p: 'More than **60 kinds** of minerals have been identified in Nepal. Most lie in the hills and mountains, where folding of rocks brought them near the surface. Iron, copper and coal were mined in Nepal long ago, for example the iron mines of Ramechhap and coal of Dang. Today limestone for cement is the most mined mineral; most metallic deposits are small or not yet developed.' },
      { ix: 'nepalMinerals' },
      { table: { caption: 'Some minerals in Nepal', head: ['Mineral', 'Where found'], rows: [['Iron', 'Phulchoki (Lalitpur), Thoshe (Ramechhap) and more than 80 other places'], ['Copper', 'More than 100 places in the hills'], ['Lead and zinc', 'Ganesh Himal area (Rasuwa)'], ['Gold', 'Sand of rivers such as the Kali Gandaki, Sunkoshi and Rapti'], ['Limestone', 'Udayapur, Makwanpur (Hetauda), Chobhar (Kathmandu)'], ['Magnesite', 'Kharidhunga (Dolakha)'], ['Phosphorite', 'Baitadi'], ['Coal', 'Dang, Palpa, Pyuthan'], ['Marble', 'Godawari (Lalitpur), Sindhuli'], ['Slate', 'Dhankuta, Achham, Gorkha'], ['Rock salt', 'Upper Mustang, Dolpa'], ['Quartz crystal', 'Dailekh, Taplejung, Rasuwa'], ['Uranium (radioactive)', 'Upper Mustang']] } },
      { p: 'Large cement factories in Udayapur, Hetauda and other places use local limestone. Mining brings jobs and income, but it must be done carefully: open pits and river sand mining can cause landslides, erosion and loss of forests and wildlife.' }
    ] },
    { id: 'u11-l3', num: '11.3', title: 'The universe and the Big Bang', ne: 'ब्रह्माण्ड', curriculum: ['C11.2'], blocks: [
      { think: 'Light from the Sun takes 8 minutes to reach us. Light from the farthest galaxies has travelled for billions of years. What does that tell you about what we see when we look at them?' },
      { p: 'The **universe** is everything that exists: all space, time, matter and energy, including countless stars, planets, galaxies, gas and dust. It is so large that distances are measured in **light years**: the distance light travels in a year, about 9.46 trillion km. The observable universe is about 93 billion light years across.' },
      { h3: 'The Big Bang theory' },
      { p: 'The **Big Bang theory** is the scientific explanation of how the universe began. About **13.8 billion years ago**, all matter and energy were packed into an extremely hot, dense state. It began to expand rapidly and is still expanding. As it cooled, particles, atoms, stars and galaxies formed.' },
      { ix: 'bigBangSteps' },
      { list: ['**Evidence 1:** galaxies are moving away from us, and the farther they are, the faster they move (Edwin Hubble, 1929). The universe is expanding.', '**Evidence 2:** a faint glow of microwave radiation fills all of space, the cooled afterglow of the early hot universe (discovered in 1965).', '**Evidence 3:** the amounts of hydrogen and helium in the universe match what the theory predicts.'] },
      { figs: ['os-universe-history', 'os-cosmic-calendar'], cols: 2, h: 220, cap: 'Left: the history of the universe from the Big Bang to today. Right: if all 13.8 billion years were one calendar year, humans would appear only in the last minutes of 31 December.' }
    ] },
    { id: 'u11-l4', num: '11.4', title: 'Galaxies, constellations, dwarf planets, comets and meteors', curriculum: ['C11.2'], blocks: [
      { p: 'The universe contains many kinds of objects. Explore each, then test yourself.' },
      { ix: 'spaceTabs' }, { ix: 'space3D' },
      { ix: 'spaceSort' },
      { table: { caption: 'Objects in space', head: ['Object', 'Definition', 'Examples'], rows: [['Galaxy', 'A huge system of billions of stars, gas and dust held together by gravity', 'Milky Way, Andromeda'], ['Constellation', 'A group of stars that form a pattern as seen from earth', 'Orion, Ursa Major (Saptarishi), Scorpius (Vrishchik)'], ['Dwarf planet', 'Orbits the Sun and is nearly round, but has not cleared other objects from its orbit', 'Pluto, Ceres, Eris, Haumea, Makemake'], ['Comet', 'A ball of ice and dust that grows a glowing tail when near the Sun', 'Halley’s Comet (every about 76 years; next in 2061)'], ['Meteor', 'A streak of light when a small piece of space rock burns up in the air', '“Shooting stars”; meteor showers such as the Perseids each August'], ['Meteorite', 'A piece of space rock that survives and lands on the ground', 'Iron and stony meteorites']] } }
    ] },
    { id: 'u11-l5', num: '11.5', title: 'Origin and age of the earth', curriculum: ['C11.3'], blocks: [
      { p: 'The Sun and its planets formed from a huge rotating cloud of gas and dust (a **nebula**) about **4.6 billion years** ago. Gravity pulled most of the material into the centre to form the Sun. The rest formed a flat disc in which dust and rock stuck together into larger and larger bodies, becoming the planets. This idea grew from the **nebular hypothesis** of Immanuel Kant (1755) and Pierre-Simon Laplace (1796).' }, { ix: 'nebula3D' },
      { list: ['The young earth was molten. Heavy iron sank to form the core; lighter rock formed the crust as it cooled.', 'Gases from volcanoes formed the early atmosphere, with almost no oxygen.', 'Water vapour condensed into oceans.', 'The oldest earth rocks are about 4 billion years old; meteorites and moon rocks give the age of the earth as about **4.54 billion years**, measured by radioactive dating.'] }, { ix: 'earthLayers3D' },
      { p: 'Scientists read earth’s history in **rocks and fossils**. A **fossil** is the remains or trace of an ancient living thing preserved in rock: bones, shells, footprints or leaf prints. In Nepal, the black ammonite fossils called **shaligram** found in the Kali Gandaki valley are the shells of sea animals that lived over 150 million years ago, before the Himalaya rose from the sea floor.' },
      { figs: ['os-fossil-dig', 'os-trilobite'], cols: 2, h: 200, cap: 'Scientists dig fossils out of rock (left). A trilobite fossil (right) from a Palaeozoic sea.' }
    ] },
    { id: 'u11-l6', num: '11.6', title: 'Life through the four eras', curriculum: ['C11.3'], blocks: [
      { p: 'Earth’s 4.6-billion-year history is divided into long spans of time. The broadest division used here is into four **eras**, each marked by the main kinds of life found as fossils in its rocks.' },
      { ix: 'eraTimeline' },
      { table: { caption: 'The four eras', head: ['Era', 'When (years ago)', 'Main life'], rows: [['Precambrian (Cryptozoic)', '4.6 billion to 539 million', 'First simple cells in water about 3.5 billion years ago; blue-green algae made oxygen; later soft-bodied many-celled animals'], ['Palaeozoic (“ancient life”)', '539 to 252 million', 'Explosion of sea life (trilobites, shellfish), first fish, first land plants, ferns and forests that became coal, first amphibians and reptiles. Ended with the largest mass extinction.'], ['Mesozoic (“middle life”), the Age of Reptiles', '252 to 66 million', 'Dinosaurs, first mammals and birds, conifers then flowering plants. Ended when an asteroid struck the earth and the dinosaurs died out.'], ['Cenozoic (“new life”), the Age of Mammals', '66 million to now', 'Mammals and birds spread; grasses; apes; modern humans appeared about 300,000 years ago. The Himalaya rose in this era.']] } },
      { fig: 'os-time-scale', h: 300, cap: 'The geological time scale: eons, eras and periods, and life appearing through earth’s history.' },
      { p: 'If the earth’s whole history were squeezed into one day, the first life would appear at about 5:30 in the morning, dinosaurs at about 10:50 at night, and humans in the last 6 seconds before midnight.' }
    ] }
  ],
  glossary: [
    { term: 'Mineral', ne: 'खनिज', def: 'A naturally occurring, non-living solid with a definite composition, found in the earth’s crust.' },
    { term: 'Ore', def: 'A mineral from which a metal can be extracted profitably.' },
    { term: 'Metallic mineral', def: 'A mineral from which a metal can be extracted, such as iron ore.' },
    { term: 'Non-metallic mineral', def: 'A mineral that contains no extractable metal, such as limestone or mica.' },
    { term: 'Lustre', def: 'The way a mineral reflects light: metallic, glassy or dull.' },
    { term: 'Universe', ne: 'ब्रह्माण्ड', def: 'Everything that exists: all space, time, matter and energy.' },
    { term: 'Light year', def: 'The distance light travels in one year: about 9.46 trillion km.' },
    { term: 'Big Bang theory', def: 'The theory that the universe began about 13.8 billion years ago from a hot, dense state and has been expanding ever since.' },
    { term: 'Galaxy', def: 'A huge system of billions of stars, gas and dust held together by gravity.' },
    { term: 'Constellation', def: 'A group of stars forming a pattern as seen from earth.' },
    { term: 'Dwarf planet', def: 'A nearly round body orbiting the Sun that has not cleared its orbit of other objects.' },
    { term: 'Comet', def: 'An icy body that grows a glowing tail of gas and dust near the Sun.' },
    { term: 'Meteor', def: 'The streak of light made by a space rock burning up in the atmosphere.' },
    { term: 'Meteorite', def: 'A space rock that reaches the ground.' },
    { term: 'Nebula', def: 'A huge cloud of gas and dust in space where stars form.' },
    { term: 'Fossil', def: 'The preserved remains or traces of an ancient living thing.' },
    { term: 'Era', def: 'A long division of earth’s history, such as the Mesozoic.' }
  ],
  mistakes: [
    { title: '“A shooting star is a star.”', text: 'A shooting star is a meteor: a small rock burning up in our atmosphere, only about 100 km up.' },
    { title: '“The Big Bang was an explosion in space.”', text: 'It was the rapid expansion of space itself from a hot, dense state, not an explosion into existing space.' },
    { title: '“Pluto is the ninth planet.”', text: 'Since 2006 Pluto has been classed as a dwarf planet because it has not cleared its orbit.' },
    { title: '“Constellation stars are close together.”', text: 'They only look close from earth; the stars are often at very different distances.' },
    { title: '“Dinosaurs and early humans lived together.”', text: 'Dinosaurs died out 66 million years ago; modern humans appeared only about 300,000 years ago.' }
  ],
  worked: [
    { title: 'Light-year distance', q: 'The nearest star after the Sun, Proxima Centauri, is about 4.2 light years away. How far is that in km?', steps: ['1 light year ≈ 9.46 × 10¹² km.', 'Distance = 4.2 × 9.46 × 10¹² km.', '≈ **4.0 × 10¹³ km** (40 trillion km).', 'Light from it that you see tonight left the star about 4 years ago.'] },
    { title: 'How long was each era?', q: 'Use the dates 539, 252 and 66 million years ago to find the lengths of the Palaeozoic and Mesozoic eras.', steps: ['Palaeozoic: 539 − 252 = **287 million years**.', 'Mesozoic: 252 − 66 = **186 million years**.', 'The Cenozoic has lasted 66 million years so far.', 'The Precambrian lasted about 4,060 million years: almost 90% of earth’s history.'] }
  ],
  practice: [
    { id: 'u11-q1', type: 'mcq', codes: ['C11.1'], ca: true, assess: ['C11-S1'], q: 'Which is a non-metallic mineral?', options: ['Haematite', 'Limestone', 'Galena', 'Bauxite'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Limestone is non-metallic; the others are metal ores.' },
    { id: 'u11-q2', type: 'mcq', codes: ['C11.1'], q: 'The softest mineral on Mohs’ scale is:', options: ['Quartz', 'Diamond', 'Talc', 'Gypsum'], answer: 2, fbOk: 'Correct.', fbNo: 'Not quite. Talc (1) is the softest.' },
    { id: 'u11-q3', type: 'mcq', codes: ['C11.1'], ca: true, assess: ['C11-S2'], q: 'Phulchoki in Lalitpur is known for deposits of:', options: ['Gold', 'Iron', 'Uranium', 'Rock salt'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Phulchoki has iron ore.' },
    { id: 'u11-q4', type: 'mcq', codes: ['C11.1'], q: 'Most cement in Nepal is made from:', options: ['Mica', 'Limestone', 'Coal', 'Copper'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Cement is made from limestone.' },
    { id: 'u11-q5', type: 'mcq', codes: ['C11.2'], ca: true, assess: ['C11-S3'], q: 'According to the Big Bang theory, the universe began about:', options: ['4.6 billion years ago', '13.8 billion years ago', '66 million years ago', '1 million years ago'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. About 13.8 billion years ago; 4.6 billion is the age of the Sun and earth.' },
    { id: 'u11-q6', type: 'mcq', codes: ['C11.2'], ca: true, assess: ['C11-S4'], q: 'A space rock that burns up and makes a streak of light in the sky is a:', options: ['Comet', 'Meteor', 'Meteorite', 'Dwarf planet'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. The streak is a meteor; if it reaches the ground it is a meteorite.' },
    { id: 'u11-q7', type: 'mcq', codes: ['C11.2'], q: 'Which is a dwarf planet?', options: ['Mars', 'Pluto', 'Halley', 'Andromeda'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Pluto is a dwarf planet.' },
    { id: 'u11-q8', type: 'tf', codes: ['C11.2'], q: 'Our solar system is part of the Milky Way galaxy.', answer: true, fbOk: 'Correct.', fbNo: 'Not quite. The Sun is one of about 100–400 billion stars in the Milky Way.' },
    { id: 'u11-q9', type: 'mcq', codes: ['C11.3'], q: 'The age of the earth is about:', options: ['4,600 years', '4.6 million years', '4.6 billion years', '13.8 billion years'], answer: 2, fbOk: 'Correct.', fbNo: 'Not quite. About 4.6 billion years (4.54 billion).' },
    { id: 'u11-q10', type: 'mcq', codes: ['C11.3'], ca: true, assess: ['C11-S5'], q: 'The Age of Reptiles, when dinosaurs lived, is the:', options: ['Precambrian', 'Palaeozoic', 'Mesozoic', 'Cenozoic'], answer: 2, fbOk: 'Correct.', fbNo: 'Not quite. Dinosaurs lived in the Mesozoic era.' },
    { id: 'u11-q11', type: 'short', codes: ['C11.3'], q: 'Name the four eras in order and one kind of life typical of each.', model: 'Precambrian → Palaeozoic → Mesozoic → Cenozoic.', points: ['Precambrian: simple cells, algae.', 'Palaeozoic: trilobites, fish, ferns, amphibians.', 'Mesozoic: dinosaurs, first birds and mammals, conifers.', 'Cenozoic: mammals, flowering plants, humans.'] }
  ],
  tasks: [],
  revision: { codes: ['C11.1', 'C11.2', 'C11.3'], groups: [
    { h: 'Minerals', points: ['Natural, non-living, definite composition. Ore = mineral that gives a metal.', 'Metallic (ferrous, non-ferrous, precious), non-metallic, energy.', 'Properties: colour, lustre, hardness (talc 1, diamond 10), crystal shape, conduction.'] },
    { h: 'Nepal', points: ['Over 60 kinds. Iron: Phulchoki, Thoshe. Lead–zinc: Ganesh Himal. Gold: river sand. Limestone: Udayapur, Hetauda, Chobhar. Magnesite: Kharidhunga. Coal: Dang. Salt: Mustang.'] },
    { h: 'Universe', points: ['Big Bang 13.8 billion years ago; still expanding (Hubble, microwave background).', 'Light year ≈ 9.46 trillion km.', 'Galaxy (Milky Way), constellation (Orion, Saptarishi), dwarf planet (Pluto, Ceres), comet (Halley 2061), meteor vs meteorite.'] },
    { h: 'Earth and life', points: ['Earth formed from a nebula about 4.6 billion years ago.', 'Precambrian (to 539 Ma): first cells. Palaeozoic (539–252): sea life, fish, land plants. Mesozoic (252–66): dinosaurs. Cenozoic (66–now): mammals, humans.'] }] }
};
Object.assign(H.KEYS, {
  'u11-l1': ['Minerals are natural, non-living solids with a definite composition.', 'Metallic, non-metallic and energy minerals.'],
  'u11-l2': ['Nepal has over 60 kinds of minerals, mostly in the hills and mountains.', 'Limestone for cement is the most mined.'],
  'u11-l3': ['The universe began 13.8 billion years ago and is still expanding.', 'Evidence: moving galaxies and the microwave background.'],
  'u11-l4': ['Galaxies hold billions of stars; constellations are star patterns.', 'Meteors burn up; meteorites land; comets grow tails near the Sun.'],
  'u11-l5': ['The earth formed from a cloud of gas and dust about 4.6 billion years ago.', 'Rocks and fossils record its history.'],
  'u11-l6': ['Four eras: Precambrian, Palaeozoic, Mesozoic, Cenozoic.', 'Dinosaurs lived in the Mesozoic; humans appeared in the Cenozoic.']
});
