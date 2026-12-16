/* =====================================================================
   MODULE 3 Living Beings and Their Structure (C3.1–C3.4.2, 12 hours)
   ===================================================================== */
UNITS[2] = {
  n: 3, title: 'Living Beings and Their Structure',
  lessons: [
    { id: 'u3-l1', num: '3.1', title: 'The cell', ne: 'कोष', curriculum: ['C3.1'], blocks: [
      { think: 'A brick is the unit of a wall. What is the unit of your body?' },
      { p: 'Every living thing is made of one or more **cells**. The cell is the basic structural and functional unit of life: it is the smallest part that can carry out life processes such as using food, releasing energy, growing and reproducing.' },
      { p: 'Robert Hooke first saw and named cells in 1665, looking at a thin slice of cork through a microscope he built. In 1838–39 Matthias Schleiden and Theodor Schwann proposed the **cell theory**:' },
      { olist: ['All living things are made of one or more cells.', 'The cell is the basic unit of structure and function in living things.', 'All cells come from existing cells (added by Rudolf Virchow, 1855).'] },
      { fig: 'os-micrographs', h: 230, cap: 'Real cells: (a) cells lining the nose, (b) onion skin cells in neat rows, (c) bacteria. Each scale bar shows the size.' },
      { h3: 'Shape and size' },
      { p: '**Unicellular** organisms, such as bacteria, amoeba and yeast, are a single cell. **Multicellular** organisms, such as plants and people, have many cells; an adult human has about 30 trillion. Cells come in many shapes because each is suited to its job: nerve cells are long to carry messages, red blood cells are round discs that squeeze through tiny vessels, and onion skin cells are box-shaped and fit together tightly.' },
      { table: { caption: 'Some cell sizes', head: ['Cell', 'Approximate size'], rows: [['Bacterium', '1–5 µm'], ['Human red blood cell', '7–8 µm across'], ['Onion skin cell', 'about 0.2–0.4 mm long'], ['Ostrich egg (one cell before development)', 'about 15 cm'], ['Nerve cell in the leg', 'up to about 1 m long']] } },
      { p: 'One micrometre (µm) is one-thousandth of a millimetre. Most cells are too small to see with the eyes alone, so we use a **microscope**. A school light microscope magnifies up to about 400 times; an electron microscope can magnify over 100 000 times.' },
      { fig: 'os-microscopes', h: 240, cap: 'A school light microscope (left) and an electron microscope (right).' },
      { ix: 'microscope3D' }, { ix: 'scopeSim' }
    ] },
    { id: 'u3-l2', num: '3.2', title: 'Parts of animal and plant cells', curriculum: ['C3.1'], blocks: [
      { think: 'A plant stays upright without bones. Which part of its cells might make it stiff?' },
      { p: 'Cells contain tiny structures called **organelles**, each with a job, like the departments of a school. Explore the real diagrams below, then test yourself with the label quiz.' },
      { ix: 'cellExplorer' },
      { table: { caption: 'Cell parts and their functions', head: ['Part', 'Function'], rows: [['Cell wall (plants only)', 'Tough cellulose layer; gives shape and support, protects'], ['Cell membrane', 'Thin, flexible layer; controls what enters and leaves'], ['Cytoplasm', 'Jelly-like fluid holding the organelles; many reactions happen here'], ['Nucleus', 'Controls the cell; holds the chromosomes (DNA)'], ['Mitochondria', 'Release energy from food (respiration): the “powerhouse”'], ['Vacuole', 'Stores water, food and waste; large and permanent in plant cells'], ['Plastids (plants only)', 'Chloroplasts make food by photosynthesis; others store starch or colour'], ['Ribosomes', 'Make proteins']] } },
      { ix: 'cell3D' },
      { box: { type: 'extension', title: 'More organelles', text: 'Diagrams also show the **endoplasmic reticulum** (a network of tubes that carries materials), the **Golgi apparatus** (packs and sends out proteins) and **lysosomes** (digest waste in animal cells).' } }
    ] },
    { id: 'u3-l3', num: '3.3', title: 'Animal and plant cells compared', curriculum: ['C3.1'], blocks: [
      { p: 'Animal and plant cells share a membrane, cytoplasm, nucleus and mitochondria, but they differ because plants make their own food and do not move from place to place.' },
      { table: { caption: 'Differences between animal and plant cells', head: ['Animal cell', 'Plant cell'], rows: [['No cell wall', 'Has a cellulose cell wall'], ['Shape often round or irregular', 'Fixed, often box-like shape'], ['No chloroplasts', 'Has chloroplasts (in green parts)'], ['Small, temporary vacuoles, or none', 'One large, permanent central vacuole'], ['Nucleus usually in the centre', 'Nucleus pushed to one side by the vacuole'], ['Has centrosomes (centrioles)', 'Usually no centrioles'], ['Stores food as glycogen', 'Stores food as starch']] } },
      { ix: 'cellCompare' },
      { h3: 'Seeing cells for yourself' },
      { p: 'Onion skin cells are easy to see: peel the thin inner layer of an onion scale, put it in a drop of water on a slide, add a drop of iodine or safranin stain, cover with a coverslip and look at 100× then 400×. You will see box-shaped cells with walls and a dark nucleus. Cheek cells, scraped gently from the inside of the mouth with a clean toothpick and stained with methylene blue, are flat, irregular and have no wall.' }
    ] },
    { id: 'u3-l4', num: '3.4', title: 'Cells, tissues, organs and systems', curriculum: ['C3.2'], blocks: [
      { think: 'Your heart is made of cells. Are all its cells the same?' },
      { p: 'In multicellular organisms, cells are organised in levels. Similar cells working together form a **tissue**. Different tissues joined together for a job form an **organ**. Organs that work together form an **organ system**, and all the systems together make the **organism**.' },
      { fig: 'os-levels', h: 520, cap: 'Levels of organisation in the human body, from atoms and molecules to cells, tissues, organs, organ systems and the whole organism.' },
      { ix: 'levelsOrder' },
      { h3: 'Four main kinds of tissue in the human body' },
      { table: { caption: 'Human tissues', head: ['Tissue', 'Job', 'Example'], rows: [['Epithelial', 'Covers and lines surfaces', 'Skin, lining of the stomach'], ['Connective', 'Supports and joins other tissues', 'Bone, blood, fat, tendons'], ['Muscle', 'Contracts to move', 'Heart muscle, arm muscles'], ['Nervous', 'Carries messages', 'Brain, spinal cord, nerves']] } },
      { p: 'Example: the **stomach** (organ) has muscle tissue that churns food, epithelial tissue that lines it and makes digestive juice, nervous tissue that controls it and connective tissue with blood vessels. With the mouth, oesophagus, intestines, liver and pancreas it forms the **digestive system**.' },
      { figs: ['os-organ-systems-1', 'os-organ-systems-2'], cols: 2, h: 420, cap: 'The organ systems of the human body. Each system depends on the others: the circulatory system carries oxygen from the respiratory system to every cell.' }
    ] },
    { id: 'u3-l5', num: '3.5', title: 'Classifying living things', curriculum: ['C3.3'], blocks: [
      { think: 'Is a mushroom a plant? It does not move, but it is not green and does not make its own food.' },
      { p: '**Classification** means sorting living things into groups by shared features. It makes millions of species easier to study and shows how they are related.' },
      { h3: 'Two-kingdom system' },
      { p: 'Carolus Linnaeus (1758) divided all living things into two kingdoms: **Plantae** (plants) and **Animalia** (animals). It was simple, but bacteria, fungi and single-celled organisms such as Euglena (green like a plant but moves like an animal) did not fit well.' },
      { h3: 'Five-kingdom system' },
      { p: 'Robert H. Whittaker (1969) proposed five kingdoms, based on cell type (with or without a true nucleus), number of cells and how the organism gets food.' },
      { table: { caption: 'The five kingdoms', head: ['Kingdom', 'Main features', 'Examples'], rows: [['Monera', 'Single cells with no true nucleus (prokaryotes)', 'Bacteria, blue-green algae (cyanobacteria)'], ['Protista', 'Mostly single cells with a true nucleus', 'Amoeba, Paramecium, Euglena, Plasmodium'], ['Fungi', 'Nucleus, cell walls of chitin; absorb food from dead or living matter; no chlorophyll', 'Mushroom, yeast, bread mould, Penicillium'], ['Plantae', 'Many cells, cellulose walls, chlorophyll; make own food', 'Moss, fern, pine, mustard, rice'], ['Animalia', 'Many cells, no cell wall; eat other organisms; most move', 'Earthworm, butterfly, fish, frog, human']] } },
      { ix: 'kingdomSort' },
      { box: { type: 'extension', title: 'Beyond five kingdoms', text: 'Today biologists also group life into three **domains**: Bacteria, Archaea and Eukarya. Viruses are not placed in any kingdom, because they are not cells and cannot live on their own.' } }
    ] },
    { id: 'u3-l6', num: '3.6', title: 'Microorganisms: fungi, bacteria and viruses', curriculum: ['C3.4.1'], blocks: [
      { think: 'Bread left in a damp place grows fuzzy spots. Where did they come from?' },
      { p: '**Microorganisms** (microbes) are living things too small to see without a microscope. They are found almost everywhere: in soil, water, air, food and inside our bodies. The main groups are bacteria, fungi, protozoa, algae and viruses.' },
      { ix: 'microbeTabs' }, { ix: 'microbe3D' },
      { figs: ['os-bacteria-shapes', 'os-yeast'], cols: 2, h: 200, cap: 'Left: bacteria are round (cocci), rod-shaped (bacilli) or spiral. Right: yeast, a single-celled fungus, reproduces by budding.' },
      { figs: ['os-fungi', 'os-virus-tem'], cols: 2, h: 220, cap: 'Left: fungi range from mushrooms to microscopic moulds. Right: viruses seen with an electron microscope; each is far smaller than a bacterium.' }
    ] },
    { id: 'u3-l7', num: '3.7', title: 'Useful and harmful microorganisms', curriculum: ['C3.4.1'], blocks: [
      { p: 'Most microbes are harmless and many are essential. A few cause disease or spoil food.' },
      { table: { caption: 'Effects of microorganisms', head: ['Group', 'Useful', 'Harmful'], rows: [['Bacteria', 'Make curd (dahi) and cheese; decompose dead matter; fix nitrogen in legume roots; make some medicines; help digestion in the gut', 'Typhoid, cholera, tuberculosis, pneumonia; make wounds septic; spoil food'], ['Fungi', 'Yeast for bread, jalebi and alcohol; mushrooms as food; Penicillium gives the antibiotic penicillin; decomposers', 'Ringworm, athlete’s foot; rust and blight in crops; mould on bread and fruit; some are poisonous'], ['Viruses', 'Used to make vaccines; used in research and gene therapy', 'Cold, influenza, measles, COVID-19, rabies, HIV; plant diseases such as tomato and potato viruses']] } },
      { fig: 'os-mould-food', h: 230, cap: 'Fungi spoil food and crops: mould on an orange and grapes, mildew on a plant, rust on wheat.' },
      { ix: 'microbeSort' },
      { h3: 'Staying safe from harmful microbes' },
      { list: ['Wash hands with soap before eating and after using the toilet.', 'Drink boiled, filtered or treated water.', 'Cover food, and eat it fresh or keep it cold.', 'Clean wounds with clean water and keep them covered, so they do not become septic.', 'Get vaccinated; take antibiotics only when a doctor prescribes them, and finish the course. Antibiotics do not work against viruses.'] }
    ] },
    { id: 'u3-l8', num: '3.8', title: 'Preserving food', curriculum: ['C3.4.2'], blocks: [
      { think: 'Why does gundruk last for months, while fresh saag spoils in two days?' },
      { p: 'Food spoils mainly because bacteria and fungi grow on it. Microbes need **water**, **warmth**, **food** and usually **air**. **Food preservation** stops or slows their growth by removing one of these conditions.' },
      { ix: 'spoilSim' },
      { table: { caption: 'Methods of food preservation', head: ['Method', 'How it works', 'Examples in Nepal'], rows: [['Drying', 'Removes water microbes need', 'Gundruk, sukuti, dried chilli, maseura, dried fish'], ['Cooling and freezing', 'Low temperature slows microbes almost to a stop', 'Milk, meat and vegetables in a refrigerator'], ['Salting', 'Salt draws water out of food and microbes', 'Salted fish, pickles (achar), salted meat'], ['Adding sugar', 'Thick sugar syrup draws water out of microbes', 'Jam, murabba, honey-preserved fruit'], ['Covering with oil', 'Keeps air away', 'Mango and lapsi achar under oil'], ['Boiling and sealing (canning)', 'Heat kills microbes; the seal keeps new ones out', 'Canned fruit, sealed bottled sauces'], ['Pasteurising', 'Heating milk to about 72 °C for 15 seconds kills most germs', 'Packaged milk']] } },
      { figs: ['salt', 'sugar', 'oil', 'fish-cooked'], size: 'sm', cols: 4, names: ['Salt', 'Sugar', 'Oil', 'Dried or salted fish'], cap: 'Simple materials used to keep food for months.' },
      { p: 'Preserved food still needs care: keep jars clean and closed, use a dry spoon, and throw away food that smells bad, has mould or comes from a swollen can.' }
    ] }
  ],
  glossary: [
    { term: 'Cell', ne: 'कोष', def: 'The basic structural and functional unit of life.' },
    { term: 'Cell theory', def: 'All living things are made of cells; the cell is the basic unit of life; all cells come from existing cells.' },
    { term: 'Organelle', also: ['organelles'], def: 'A small structure inside a cell with a particular job.' },
    { term: 'Nucleus', ne: 'न्यूक्लियस', def: 'The control centre of the cell; it holds the chromosomes.' },
    { term: 'Cell membrane', def: 'The thin layer around the cytoplasm that controls what enters and leaves.' },
    { term: 'Cell wall', def: 'The tough cellulose layer outside the membrane of plant cells.' },
    { term: 'Cytoplasm', def: 'The jelly-like fluid inside the cell, around the nucleus.' },
    { term: 'Mitochondria', def: 'Organelles that release energy from food: the powerhouse of the cell.' },
    { term: 'Vacuole', def: 'A sac that stores water, food or waste; large and permanent in plant cells.' },
    { term: 'Chloroplast', also: ['chloroplasts'], def: 'A green plastid where photosynthesis happens.' },
    { term: 'Plastid', also: ['plastids'], def: 'A plant organelle that makes or stores food or colour.' },
    { term: 'Tissue', ne: 'तन्तु', def: 'A group of similar cells doing the same job.' },
    { term: 'Organ', ne: 'अङ्ग', def: 'A structure made of different tissues working together for a job.' },
    { term: 'Organ system', def: 'A group of organs working together.' },
    { term: 'Unicellular', def: 'Made of a single cell.' },
    { term: 'Multicellular', def: 'Made of many cells.' },
    { term: 'Classification', def: 'Sorting living things into groups by shared features.' },
    { term: 'Prokaryote', def: 'A cell with no true nucleus, such as a bacterium.' },
    { term: 'Microorganism', also: ['microbe', 'microbes', 'microorganisms'], def: 'A living thing too small to see without a microscope.' },
    { term: 'Bacteria', def: 'Single-celled microbes with no true nucleus; kingdom Monera.' },
    { term: 'Fungi', def: 'Organisms such as yeast, moulds and mushrooms that have no chlorophyll and absorb food.' },
    { term: 'Virus', also: ['viruses'], def: 'A tiny particle of genetic material in a protein coat that can only reproduce inside living cells.' },
    { term: 'Antibiotic', def: 'A medicine that kills bacteria or stops them growing; it does not work against viruses.' },
    { term: 'Food preservation', def: 'Methods that stop or slow microbes from spoiling food.' }
  ],
  mistakes: [
    { title: '“Plant cells have no mitochondria.”', text: 'Plant cells have mitochondria too. They have chloroplasts as well.' },
    { title: '“The cell wall and cell membrane are the same.”', text: 'The membrane is a thin living layer around every cell. The wall is a tough non-living layer outside it, found in plants, fungi and bacteria.' },
    { title: '“All bacteria cause disease.”', text: 'Most bacteria are harmless or useful, for example in curd making, decomposition and digestion.' },
    { title: '“Antibiotics cure colds.”', text: 'Colds are caused by viruses. Antibiotics only act on bacteria.' },
    { title: '“Mushrooms are plants.”', text: 'Mushrooms are fungi: they have no chlorophyll and absorb food from dead matter.' },
    { title: '“A virus is a very small bacterium.”', text: 'A virus is not a cell at all. It has no cytoplasm or organelles and can multiply only inside a host cell.' }
  ],
  worked: [
    { title: 'Is it a plant or animal cell?', q: 'Under the microscope you see box-shaped cells with a thick outer layer, a large clear space in the middle and green dots. Which kind of cell is it? Give three reasons.', steps: ['The **thick outer layer** is a cell wall.', 'The **large clear space** is a permanent central vacuole.', 'The **green dots** are chloroplasts.', 'All three are found only in plant cells, so it is a plant cell (for example from a leaf).'] },
    { title: 'Which kingdom?', q: 'An organism is single-celled, has a true nucleus and moves with a whip-like flagellum. It has chloroplasts. Where would the two-kingdom and five-kingdom systems put it?', steps: ['Two-kingdom: it is green (plant-like) but moves (animal-like), so it does not fit either well.', 'Five-kingdom: it is **single-celled with a true nucleus**, so it belongs to **Protista**.', 'This organism is Euglena, a classic example of why the five-kingdom system was needed.'] },
    { title: 'Why does salt keep fish?', q: 'Explain how salting preserves fish.', steps: ['Microbes need water to grow.', 'Salt on the surface makes a very concentrated solution.', 'Water moves out of the fish and out of any microbes by osmosis.', 'Without water, microbes cannot grow, so the fish does not rot.'] }
  ],
  practice: [
    { id: 'u3-q1', type: 'mcq', codes: ['C3.1'], q: 'Which part controls all the activities of a cell?', options: ['Cell wall', 'Vacuole', 'Nucleus', 'Cytoplasm'], answer: 2, fbOk: 'Correct.', fbNo: 'Not quite. The nucleus is the control centre.' },
    { id: 'u3-q2', type: 'mcq', codes: ['C3.1'], q: 'Which is found in plant cells but not in animal cells?', options: ['Mitochondria', 'Cell membrane', 'Chloroplast', 'Nucleus'], answer: 2, fbOk: 'Correct.', fbNo: 'Not quite. Chloroplasts (and the cell wall) are found only in plant cells.' },
    { id: 'u3-q3', type: 'mcq', codes: ['C3.1'], q: 'Mitochondria are called the powerhouse of the cell because they:', options: ['Make food using light', 'Release energy from food', 'Store water', 'Control the cell'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. They release energy from food by respiration.' },
    { id: 'u3-q4', type: 'short', codes: ['C3.1'], ca: true, assess: ['C3-S2'], q: 'Write four differences between an animal cell and a plant cell.', model: 'For example:', points: ['Plant cells have a cell wall; animal cells do not.', 'Plant cells have chloroplasts; animal cells do not.', 'Plant cells have one large permanent vacuole; animal cells have small temporary ones or none.', 'Plant cells have a fixed shape; animal cells are often irregular.', 'Plant cells store starch; animal cells store glycogen.'] },
    { id: 'u3-q5', type: 'mcq', codes: ['C3.2'], q: 'A group of similar cells doing the same job is called:', options: ['An organ', 'A tissue', 'An organ system', 'An organism'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Similar cells together make a tissue.' },
    { id: 'u3-q6', type: 'short', codes: ['C3.2'], ca: true, assess: ['C3-S3'], q: 'Explain the relation between cells, tissues and organs with an example.', model: 'Similar cells form a tissue; different tissues form an organ; organs form a system.', points: ['Example: muscle cells form muscle tissue.', 'Muscle, nervous and connective tissues together form the heart (organ).', 'The heart and blood vessels form the circulatory system.'] },
    { id: 'u3-q7', type: 'mcq', codes: ['C3.3'], q: 'Who proposed the five-kingdom system?', options: ['Carolus Linnaeus', 'Robert Hooke', 'R. H. Whittaker', 'Robert Virchow'], answer: 2, fbOk: 'Correct. Whittaker, 1969.', fbNo: 'Not quite. Whittaker proposed it in 1969; Linnaeus made the two-kingdom system.' },
    { id: 'u3-q8', type: 'mcq', codes: ['C3.3'], q: 'In the five-kingdom system, bacteria belong to:', options: ['Protista', 'Monera', 'Fungi', 'Plantae'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Bacteria have no true nucleus, so they are in Monera.' },
    { id: 'u3-q9', type: 'mcq', codes: ['C3.3'], q: 'Yeast and mushrooms belong to the kingdom:', options: ['Plantae', 'Monera', 'Fungi', 'Protista'], answer: 2, fbOk: 'Correct.', fbNo: 'Not quite. They are fungi.' },
    { id: 'u3-q10', type: 'tf', codes: ['C3.4.1'], q: 'Antibiotics can cure illnesses caused by viruses, such as the common cold.', answer: false, fbOk: 'Correct. Antibiotics act only on bacteria.', fbNo: 'Not quite. Antibiotics do not work against viruses.' },
    { id: 'u3-q11', type: 'mcq', codes: ['C3.4.1'], q: 'Which microorganism is used to make bread rise?', options: ['Lactobacillus bacteria', 'Yeast', 'A virus', 'Penicillium'], answer: 1, fbOk: 'Correct. Yeast gives off carbon dioxide that makes the dough rise.', fbNo: 'Not quite. Yeast (a fungus) makes bread rise.' },
    { id: 'u3-q12', type: 'short', codes: ['C3.4.1'], ca: true, assess: ['C3-S5'], q: 'Give two useful and two harmful effects of bacteria.', model: 'For example:', points: ['Useful: turn milk into curd; decompose dead matter; fix nitrogen in soil.', 'Harmful: cause typhoid, cholera, tuberculosis; spoil food; make wounds septic.'] },
    { id: 'u3-q13', type: 'mcq', codes: ['C3.4.2'], q: 'Drying preserves food because it removes:', options: ['Air', 'Water that microbes need', 'Light', 'Salt'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Microbes need water; drying removes it.' },
    { id: 'u3-q14', type: 'mcq', codes: ['C3.4.2'], q: 'Covering achar with a layer of oil keeps it from spoiling mainly by:', options: ['Killing all microbes with heat', 'Keeping air away', 'Adding water', 'Making it colder'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. The oil layer keeps air out.' }
  ],
  tasks: [],
  revision: { codes: ['C3.1', 'C3.2', 'C3.3', 'C3.4.1', 'C3.4.2'], groups: [
    { h: 'Cell', points: ['Basic unit of life (Hooke 1665; cell theory: Schleiden and Schwann 1838–39).', 'Membrane controls entry; cytoplasm holds organelles; nucleus controls; mitochondria release energy.', 'Plant only: cell wall, chloroplasts, large permanent vacuole.'] },
    { h: 'Levels', points: ['Cell → tissue → organ → organ system → organism.', 'Tissues: epithelial, connective, muscle, nervous.'] },
    { h: 'Classification', points: ['Two kingdoms (Linnaeus): Plantae, Animalia.', 'Five kingdoms (Whittaker 1969): Monera, Protista, Fungi, Plantae, Animalia.'] },
    { h: 'Microbes', points: ['Bacteria: no true nucleus; round, rod, spiral.', 'Fungi: no chlorophyll, absorb food; yeast, mould, mushroom.', 'Virus: not a cell; multiplies only in living cells.', 'Useful: curd, bread, antibiotics, decomposition, vaccines. Harmful: disease, food spoilage.'] },
    { h: 'Food preservation', points: ['Remove water (drying), warmth (cooling), air (oil, sealing), or draw out water (salt, sugar).', 'Heat kills microbes (boiling, pasteurising).'] }] }
};
Object.assign(H.KEYS, {
  'u3-l1': ['The cell is the basic unit of life.', 'All living things are made of cells, and all cells come from cells.'],
  'u3-l2': ['Nucleus controls, mitochondria release energy, membrane controls entry.', 'Plant cells also have a wall, chloroplasts and a large vacuole.'],
  'u3-l3': ['Both have membrane, cytoplasm, nucleus and mitochondria.', 'Only plant cells have a wall, chloroplasts and a big permanent vacuole.'],
  'u3-l4': ['Cell → tissue → organ → organ system → organism.', 'Four human tissues: epithelial, connective, muscle, nervous.'],
  'u3-l5': ['Two kingdoms: plants and animals (Linnaeus).', 'Five kingdoms: Monera, Protista, Fungi, Plantae, Animalia (Whittaker).'],
  'u3-l6': ['Microbes are too small to see: bacteria, fungi, protozoa, algae, viruses.', 'A virus is not a cell; it multiplies only inside host cells.'],
  'u3-l7': ['Microbes make curd, bread and antibiotics and recycle dead matter.', 'Some cause disease and spoil food.'],
  'u3-l8': ['Microbes need water, warmth, food and air.', 'Drying, cooling, salt, sugar and oil take one of these away.']
});
