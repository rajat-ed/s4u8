/* =====================================================================
   MODULE 5 Life Process (C5.1–C5.3, 15 hours)
   ===================================================================== */
UNITS[4] = {
  n: 5, title: 'Life Process',
  lessons: [
    { id: 'u5-l1', num: '5.1', title: 'Asexual reproduction', curriculum: ['C5.1'], blocks: [
      { think: 'A potato left in a dark cupboard sprouts. Could each sprout grow into a new plant? Where did the new plant come from?' },
      { p: '**Reproduction** is the process by which living things produce new individuals of their own kind. It keeps a species alive after the parents die. There are two kinds: **asexual** and **sexual**.' },
      { p: 'In **asexual reproduction** a new organism comes from **one parent**, without the joining of male and female gametes. The offspring are exact copies of the parent (**clones**). It is fast and needs no partner, but all offspring share the same weaknesses, so one disease can wipe them all out.' },
      { ix: 'asexTabs' },
      { table: { caption: 'Methods of asexual reproduction', head: ['Method', 'What happens', 'Examples'], rows: [['Binary fission', 'One cell splits into two equal cells', 'Bacteria, Amoeba, Paramecium'], ['Budding', 'A small outgrowth (bud) grows and breaks off', 'Yeast, Hydra'], ['Fragmentation', 'The body breaks into pieces; each grows into a new organism', 'Spirogyra, sea star, flatworms'], ['Spore formation', 'Tiny spores are released and grow where they land', 'Bread mould, mushroom, fern, moss'], ['Regeneration', 'A lost part grows back, or a part grows a whole new body', 'Planaria, sea star, lizard’s tail (part only)'], ['Vegetative propagation', 'New plants grow from stems, leaves or roots', 'Potato, Bryophyllum, sweet potato']] } }
    ] },
    { id: 'u5-l2', num: '5.2', title: 'Sexual reproduction and the flower', curriculum: ['C5.1'], blocks: [
      { think: 'Why do two mango trees grown from seeds of the same tree give slightly different fruit?' },
      { p: 'In **sexual reproduction**, a male gamete and a female gamete join to form one cell, the **zygote**, which grows into a new individual. Offspring get genes from both parents, so they are similar but not identical. This variety helps a species survive changes such as new diseases.' },
      { p: 'In flowering plants, the **flower** is the reproductive organ. Its male part is the **stamen** (anther + filament), which makes pollen grains carrying the male gametes. Its female part is the **carpel** or pistil (stigma + style + ovary), whose ovules hold the egg cells. Petals attract pollinators; sepals protect the bud.' },
      { ix: 'flowerExplorer' }, { ix: 'flower3D' },
      { p: 'A flower with both stamens and carpels is **bisexual** (mustard, hibiscus, pea). A flower with only one is **unisexual**: maize, cucumber and papaya have separate male and female flowers.' }
    ] },
    { id: 'u5-l3', num: '5.3', title: 'Pollination', ne: 'परागसेचन', curriculum: ['C5.1'], blocks: [
      { p: '**Pollination** is the transfer of pollen grains from the anther to the stigma. It must happen before fertilisation.' },
      { list: ['**Self-pollination:** pollen reaches the stigma of the same flower or another flower on the same plant (pea, wheat, rice). It is reliable but gives little variety.', '**Cross-pollination:** pollen reaches the stigma of a flower on a different plant of the same kind (mustard, pumpkin, apple, maize). It gives more variety and healthier offspring, but needs an agent to carry pollen.'] },
      { figs: ['os-bee', 'os-catkins'], cols: 2, h: 220, cap: 'Left: a bee pollinates an aster; the bright petals, scent and nectar attract it. Right: willow catkins are small and feathery to release and catch pollen in the wind.' },
      { ix: 'pollinatorSort' },
      { table: { caption: 'Flowers adapted to their pollinators', head: ['Feature', 'Insect-pollinated', 'Wind-pollinated'], rows: [['Petals', 'Large, bright', 'Small, dull or none'], ['Scent and nectar', 'Present', 'Absent'], ['Pollen', 'Sticky, fewer grains', 'Light, smooth, huge amounts'], ['Stigma', 'Inside the flower, sticky', 'Feathery, hanging outside'], ['Examples', 'Mustard, pumpkin, sunflower', 'Maize, wheat, rice, grasses']] } },
      { p: 'Bees, butterflies, moths, beetles, birds such as sunbirds, bats, wind and water all carry pollen. About three-quarters of the world’s main food crops depend at least partly on animal pollinators, which is one reason why protecting bees matters.' }
    ] },
    { id: 'u5-l4', num: '5.4', title: 'Fertilisation', ne: 'गर्भाधान', curriculum: ['C5.1'], blocks: [
      { p: '**Fertilisation** is the joining of a male gamete with a female gamete to form a **zygote**.' },
      { ix: 'fertSteps' }, { ix: 'fert3D' },
      { h3: 'After fertilisation in plants' },
      { list: ['The zygote grows into the **embryo**.', 'The **ovule** becomes the **seed**.', 'The **ovary** becomes the **fruit**, which protects the seeds and helps scatter them.', 'Petals, stamens and the style usually wither and fall.'] },
      { h3: 'Fertilisation in animals' },
      { list: ['**External fertilisation:** eggs and sperm meet outside the body, usually in water. Frogs and most fish release huge numbers, because many are eaten or lost.', '**Internal fertilisation:** sperm meet the egg inside the female’s body. Reptiles, birds and mammals, including humans, reproduce this way. Fewer eggs are needed, because they are better protected.'] }
    ] },
    { id: 'u5-l5', num: '5.5', title: 'Vegetative propagation', curriculum: ['C5.2'], blocks: [
      { think: 'Farmers plant pieces of sugarcane, not seeds. Why?' },
      { p: '**Vegetative propagation** is a kind of asexual reproduction in which a new plant grows from a vegetative part (stem, leaf or root) rather than from a seed. The new plants are identical to the parent, so farmers use it to keep good varieties exactly the same.' },
      { table: { caption: 'Natural vegetative propagation', head: ['Part', 'How', 'Examples'], rows: [['Stem', 'Buds on underground or creeping stems grow into new plants', 'Potato tuber (eyes), ginger and turmeric rhizome, onion and garlic bulbs, strawberry and grass runners, sugarcane'], ['Leaf', 'Buds on the leaf edge form plantlets', 'Bryophyllum (patharchur), Begonia'], ['Root', 'Swollen roots sprout new shoots', 'Sweet potato, dahlia, radish if replanted']] } },
      { figs: ['os-stems', 'os-runner'], cols: 2, h: 230, cap: 'Left: rhizome, corm, stolon, tubers, runners and bulbs are stems that make new plants. Right: a runner forms roots and a new plant at a node.' },
      { h3: 'Artificial methods used by gardeners' },
      { list: ['**Cutting:** a piece of stem with nodes is planted in moist soil (rose, sugarcane, tea, marigold).', '**Layering:** a low branch is bent, buried and allowed to root before it is cut from the parent (jasmine, grapes).', '**Grafting:** a shoot (**scion**) of one plant is joined onto the rooted stem (**stock**) of another (mango, apple, citrus).', '**Tissue culture:** tiny pieces of plant are grown in sterile jars to make thousands of copies (orchids, banana).'] },
      { figs: ['os-layering', 'os-grafting'], cols: 2, h: 230, cap: 'Layering (left) and grafting (right).' },
      { ix: 'vegSort' },
      { p: 'Advantages: quicker fruiting, identical good-quality plants, and a way to grow plants that make few or no seeds (banana, sugarcane). Disadvantage: no variety, so a disease can spread through the whole crop.' }
    ] },
    { id: 'u5-l6', num: '5.6', title: 'Structure of seeds', curriculum: ['C5.3'], blocks: [
      { think: 'Soak a bean and a maize grain overnight. Which one splits into two halves?' },
      { p: 'A **seed** is a fertilised ovule. It contains a baby plant (**embryo**) with a food store, wrapped in a protective **seed coat** (testa). On the outside of a bean you can see the **hilum**, the scar where it was attached to the pod, and a tiny hole beside it, the **micropyle**, through which water enters.' },
      { ix: 'seedExplorer' }, { ix: 'seed3D' },
      { table: { caption: 'Monocot and dicot seeds', head: ['', 'Dicot (bean, gram, pea)', 'Monocot (maize, rice, wheat)'], rows: [['Cotyledons', 'Two', 'One'], ['Food stored in', 'Cotyledons', 'Endosperm'], ['Splits into two halves', 'Yes', 'No']] } },
      { table: { caption: 'Parts of a seed and their jobs', head: ['Part', 'Job'], rows: [['Seed coat', 'Protects the embryo from injury, germs and drying out'], ['Hilum', 'Scar where the seed was attached to the fruit'], ['Micropyle', 'Small pore that lets water in'], ['Cotyledon', 'Seed leaf; stores food in dicots'], ['Endosperm', 'Food store in monocots'], ['Plumule', 'Grows into the shoot (stem and leaves)'], ['Radicle', 'Grows into the root']] } }
    ] },
    { id: 'u5-l7', num: '5.7', title: 'Seed dispersal', curriculum: ['C5.3'], blocks: [
      { p: '**Seed dispersal** is the scattering of seeds away from the parent plant. If all seeds fell underneath, the young plants would compete with each other and the parent for light, water and nutrients. Dispersal also lets plants reach new places.' },
      { fig: 'os-dispersal', h: 220, cap: 'Dandelion seeds float on the wind, coconuts float on water and acorns are carried and buried by squirrels.' },
      { table: { caption: 'Methods of seed dispersal', head: ['Agent', 'Features', 'Examples'], rows: [['Wind', 'Light seeds with hairs or wings', 'Cotton, simal (silk cotton), dandelion, maple, sal'], ['Water', 'Light, spongy or air-filled fruit that floats', 'Coconut, lotus, water lily'], ['Animals', 'Hooks that stick to fur or clothes; or juicy fruit eaten and seeds passed out', 'Kuro (burr), Xanthium; guava, tomato, berries, mango'], ['Explosion', 'Pods dry and burst, throwing seeds out', 'Pea, bean, balsam (gulmehendi), castor'], ['People', 'Carrying and planting seeds', 'All crops']] } },
      { ix: 'dispersalSort' }
    ] },
    { id: 'u5-l8', num: '5.8', title: 'Germination', ne: 'अङ्कुरण', curriculum: ['C5.3'], blocks: [
      { think: 'Rice seeds stored in a dry sack for a year do not sprout. What do they need to wake up?' },
      { p: '**Germination** is the process by which the embryo inside a seed starts to grow into a young plant (**seedling**). Before that, the seed is **dormant**: alive, but barely active.' },
      { ix: 'germSim' },
      { h3: 'Conditions for germination' },
      { list: ['**Water:** the seed soaks it up, swells, bursts its coat and starts the enzymes that turn stored food into usable sugar.', '**Air (oxygen):** for respiration, which releases energy for growth. Seeds in waterlogged soil cannot get enough oxygen.', '**Suitable temperature:** usually 20–35 °C for most crops; too cold slows enzymes, too hot kills the embryo.', 'A living embryo that is not dormant. Light is not needed by most seeds.'] },
      { fig: 'os-germination', h: 260, cap: 'A germinating grass seed. The radicle comes out first and anchors the seedling; then the shoot appears.' },
      { h3: 'Why germination matters' },
      { list: ['It starts the life of every plant grown from seed: all our grain crops begin this way.', 'Farmers test germination before sowing: if only 6 of 10 seeds sprout, they sow more seed per field.', 'Sprouted gram and moong are more nutritious and easier to digest.', 'Germinating seeds of forest trees regrow forests naturally.'] }
    ] }
  ],
  glossary: [
    { term: 'Reproduction', def: 'Producing new individuals of the same kind.' },
    { term: 'Asexual reproduction', def: 'Reproduction from one parent without gametes; the offspring are clones.' },
    { term: 'Sexual reproduction', def: 'Reproduction in which a male and a female gamete join.' },
    { term: 'Gamete', also: ['gametes'], def: 'A sex cell: sperm or pollen nucleus (male), egg (female).' },
    { term: 'Zygote', def: 'The single cell formed when two gametes join.' },
    { term: 'Binary fission', def: 'One cell splitting into two equal cells.' },
    { term: 'Budding', def: 'A new organism growing as an outgrowth of the parent and then separating.' },
    { term: 'Fragmentation', def: 'An organism breaking into pieces, each of which grows into a new one.' },
    { term: 'Regeneration', def: 'Regrowing lost parts, or a whole body from a part.' },
    { term: 'Spore', also: ['spores'], def: 'A tiny reproductive cell that can grow into a new organism.' },
    { term: 'Stamen', def: 'The male part of a flower: anther and filament.' },
    { term: 'Carpel', also: ['pistil'], def: 'The female part of a flower: stigma, style and ovary.' },
    { term: 'Pollination', ne: 'परागसेचन', def: 'Transfer of pollen from an anther to a stigma.' },
    { term: 'Fertilisation', ne: 'गर्भाधान', def: 'The joining of a male and a female gamete to form a zygote.' },
    { term: 'Vegetative propagation', def: 'New plants growing from a stem, leaf or root instead of a seed.' },
    { term: 'Grafting', def: 'Joining a shoot of one plant (scion) onto the rooted stem of another (stock).' },
    { term: 'Cotyledon', def: 'A seed leaf that stores or absorbs food.' },
    { term: 'Endosperm', def: 'Food store inside monocot seeds.' },
    { term: 'Plumule', def: 'The part of the embryo that grows into the shoot.' },
    { term: 'Radicle', def: 'The part of the embryo that grows into the root.' },
    { term: 'Seed dispersal', def: 'Scattering of seeds away from the parent plant.' },
    { term: 'Germination', ne: 'अङ्कुरण', def: 'The start of growth of the embryo in a seed.' }
  ],
  mistakes: [
    { title: '“Pollination and fertilisation are the same.”', text: 'Pollination moves pollen to the stigma. Fertilisation happens later, when a male gamete joins the egg inside the ovule.' },
    { title: '“A potato is a root.”', text: 'A potato is a stem tuber: its eyes are buds. A sweet potato is a root.' },
    { title: '“Seeds need light to germinate.”', text: 'Most seeds need water, oxygen and warmth. Light is needed later, for the seedling to make food.' },
    { title: '“The ovary becomes the seed.”', text: 'The ovule becomes the seed; the ovary becomes the fruit.' },
    { title: '“Asexual reproduction only happens in simple organisms.”', text: 'Many flowering plants reproduce asexually by tubers, bulbs and runners, as well as by seeds.' }
  ],
  worked: [
    { title: 'Designing a germination test', q: 'Plan a fair test to show that seeds need water to germinate.', steps: ['Take two dishes with cotton and 10 bean seeds each.', 'Dish A: keep the cotton moist. Dish B: keep it dry. This is the independent variable.', 'Keep both at the same warm temperature with air around them (controlled variables).', 'After 4–5 days count the seeds that sprouted (dependent variable). Expect most in A and none in B.'] },
    { title: 'Germination percentage', q: 'A farmer tests 50 maize seeds and 42 germinate. What is the germination percentage?', steps: ['Germination % = germinated ÷ total × 100.', '= 42 ÷ 50 × 100 = **84%**.', 'So about 16 of every 100 seeds will not grow; the farmer should sow a little extra.'] }
  ],
  practice: [
    { id: 'u5-q1', type: 'mcq', codes: ['C5.1'], q: 'Yeast reproduces asexually by:', options: ['Binary fission', 'Budding', 'Fragmentation', 'Pollination'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Yeast reproduces by budding.' },
    { id: 'u5-q2', type: 'mcq', codes: ['C5.1'], q: 'Amoeba splits into two equal daughter cells. This is:', options: ['Budding', 'Spore formation', 'Binary fission', 'Regeneration'], answer: 2, fbOk: 'Correct.', fbNo: 'Not quite. It is binary fission.' },
    { id: 'u5-q3', type: 'short', codes: ['C5.1'], ca: true, assess: ['C5-S1'], q: 'Give three examples of asexual reproduction in plants and name the method.', model: 'For example:', points: ['Potato: stem tuber (vegetative propagation).', 'Bryophyllum: buds on the leaf.', 'Bread mould and fern: spores.', 'Spirogyra: fragmentation.'] },
    { id: 'u5-q4', type: 'mcq', codes: ['C5.1'], q: 'The part of the flower that receives pollen is the:', options: ['Anther', 'Stigma', 'Ovary', 'Sepal'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. The stigma receives pollen.' },
    { id: 'u5-q5', type: 'mcq', codes: ['C5.1'], ca: true, assess: ['C5-S2'], q: 'Which feature suggests a flower is pollinated by wind?', options: ['Bright petals and nectar', 'Strong scent', 'Feathery stigma and light pollen', 'Sticky pollen'], answer: 2, fbOk: 'Correct.', fbNo: 'Not quite. Feathery stigmas and light pollen suit wind pollination.' },
    { id: 'u5-q6', type: 'short', codes: ['C5.1'], ca: true, assess: ['C5-S3'], q: 'Define fertilisation. What does the ovule become after fertilisation, and what does the ovary become?', model: 'Fertilisation is the joining of a male gamete and a female gamete to form a zygote.', points: ['The ovule becomes the seed.', 'The ovary becomes the fruit.'] },
    { id: 'u5-q7', type: 'tf', codes: ['C5.1'], q: 'Frogs and most fish have external fertilisation.', answer: true, fbOk: 'Correct. Eggs and sperm meet in water.', fbNo: 'Not quite. They release eggs and sperm into water: external fertilisation.' },
    { id: 'u5-q8', type: 'mcq', codes: ['C5.2'], ca: true, assess: ['C5-S4'], q: 'Which plant grows new plants from buds on its leaves?', options: ['Potato', 'Bryophyllum', 'Ginger', 'Sweet potato'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Bryophyllum makes plantlets on its leaf edges.' },
    { id: 'u5-q9', type: 'mcq', codes: ['C5.2'], q: 'Joining a mango shoot onto the rooted stem of another mango tree is:', options: ['Layering', 'Cutting', 'Grafting', 'Budding of yeast'], answer: 2, fbOk: 'Correct.', fbNo: 'Not quite. That is grafting.' },
    { id: 'u5-q10', type: 'mcq', codes: ['C5.3'], q: 'In a maize seed, food is stored mainly in the:', options: ['Cotyledons', 'Endosperm', 'Radicle', 'Seed coat'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. Maize stores food in the endosperm.' },
    { id: 'u5-q11', type: 'mcq', codes: ['C5.3'], ca: true, assess: ['C5-S5'], q: 'The part of the embryo that grows into the root is the:', options: ['Plumule', 'Radicle', 'Hilum', 'Micropyle'], answer: 1, fbOk: 'Correct.', fbNo: 'Not quite. The radicle becomes the root.' },
    { id: 'u5-q12', type: 'mcq', codes: ['C5.3'], q: 'Kuro (burr) seeds with hooks are dispersed by:', options: ['Wind', 'Water', 'Animals', 'Explosion'], answer: 2, fbOk: 'Correct.', fbNo: 'Not quite. The hooks catch on animal fur and clothes.' },
    { id: 'u5-q13', type: 'short', codes: ['C5.3'], ca: true, assess: ['C5-S6'], q: 'State the three main conditions needed for germination and explain why each is needed.', model: 'Water, air and a suitable temperature.', points: ['Water: softens the coat and starts enzymes that digest stored food.', 'Air (oxygen): needed for respiration to release energy.', 'Warmth: lets enzymes work; too cold or too hot stops germination.'] }
  ],
  tasks: [],
  revision: { codes: ['C5.1', 'C5.2', 'C5.3'], groups: [
    { h: 'Asexual reproduction', points: ['One parent, no gametes, identical offspring.', 'Fission (Amoeba, bacteria), budding (yeast, Hydra), fragmentation (Spirogyra), spores (mould, fern), regeneration (Planaria).'] },
    { h: 'Flower and pollination', points: ['Stamen = anther + filament (pollen). Carpel = stigma + style + ovary (ovules).', 'Pollination: anther → stigma. Self or cross.', 'Agents: insects, birds, wind, water, people.'] },
    { h: 'Fertilisation', points: ['Gamete + gamete → zygote.', 'Plants: pollen tube → ovule; ovule → seed; ovary → fruit.', 'Animals: external (frog, fish) or internal (birds, mammals).'] },
    { h: 'Vegetative propagation', points: ['Stem: potato, ginger, onion, sugarcane, runners. Leaf: Bryophyllum. Root: sweet potato.', 'Artificial: cutting, layering, grafting, tissue culture.'] },
    { h: 'Seeds', points: ['Seed coat, hilum, micropyle, cotyledon(s), endosperm, plumule, radicle.', 'Dicot: two cotyledons. Monocot: one cotyledon plus endosperm.', 'Dispersal: wind, water, animals, explosion.', 'Germination needs water, oxygen and warmth.'] }] }
};
Object.assign(H.KEYS, {
  'u5-l1': ['Asexual reproduction: one parent, no gametes, identical offspring.', 'Fission, budding, fragmentation, spores, regeneration, vegetative propagation.'],
  'u5-l2': ['Sexual reproduction joins two gametes and gives variety.', 'Stamen (male) and carpel (female) are the flower’s reproductive parts.'],
  'u5-l3': ['Pollination carries pollen from anther to stigma.', 'Insects, birds, wind and water carry pollen.'],
  'u5-l4': ['Fertilisation joins gametes to make a zygote.', 'Ovule → seed; ovary → fruit.'],
  'u5-l5': ['New plants from stems, leaves or roots are copies of the parent.', 'Gardeners use cuttings, layering and grafting.'],
  'u5-l6': ['A seed holds an embryo, a food store and a seed coat.', 'Dicots have two cotyledons; monocots one, with endosperm.'],
  'u5-l7': ['Seeds spread by wind, water, animals and explosion.', 'Dispersal reduces crowding and reaches new places.'],
  'u5-l8': ['Germination needs water, oxygen and warmth.', 'The radicle comes out first, then the shoot.']
});
