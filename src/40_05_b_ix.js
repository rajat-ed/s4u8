/* =====================================================================
   MODULE 5 interactives
   ===================================================================== */
IX.asexTabs = {
  title: 'Ways to reproduce from one parent', code: ['C5.1'], activity: ['C5-A1'], assess: ['C5-S1'], goal: 'Look at real examples of each method of asexual reproduction.',
  notice: 'In every method the offspring get all their genes from one parent, so they are copies of it.',
  alt: '<ul><li>Binary fission: a bacterium copies its DNA and splits in two.</li><li>Budding: a hydra grows a bud that breaks off; yeast cells grow small buds.</li><li>Fragmentation and regeneration: a sea star arm grows a whole new body.</li></ul>',
  init(body) { const t = (k, h, txt) => `<div class="simrow"><div>${H.figImg(k, h)}</div><p>${H.fmt(txt)}</p></div>`;
    return H.tabsIx(body, [
      { label: 'Binary fission', html: t('os-binary-fission', 320, 'The bacterium copies its DNA, grows longer and pinches in the middle. Two identical cells result. In warm, moist conditions this can happen every 20 minutes.') },
      { label: 'Budding', html: t('os-hydra', 240, 'A small bud grows out of the hydra’s body, develops a mouth and tentacles, then breaks off as a new hydra. Yeast cells bud in the same way.') },
      { label: 'Fragmentation', html: t('os-sea-star', 240, 'If a sea star loses an arm that includes part of its centre, the arm can grow a whole new body. Spirogyra, a green alga, breaks into pieces that each grow.') }]); }
};
IX.flowerExplorer = {
  title: 'Parts of a flower', code: ['C5.1'], goal: 'Explore a real flower diagram, then label it.',
  notice: 'The stamen makes pollen; the carpel receives it and holds the ovules that become seeds.',
  alt: '<p>Petals and sepals surround the stamens (anther on a filament, making pollen grains) and the carpel (sticky stigma, style, and ovary containing ovules).</p>',
  init(body) { return H.organExplorer(body, { f: { name: 'Flower', cfg: H.LAB.flower } }); }
};
IX.pollinatorSort = {
  title: 'Insect or wind?', code: ['C5.1'], assess: ['C5-S2'], goal: 'Sort each flower or feature by its pollinator.',
  notice: 'Insect flowers advertise with colour, scent and nectar; wind flowers simply make huge amounts of light pollen.',
  alt: '<ul><li>Insect: mustard; bright yellow petals; sweet scent and nectar; sticky pollen.</li><li>Wind: maize tassels; feathery stigmas hanging out; huge amounts of light, dry pollen; rice.</li></ul>',
  init(body) { H.sorter(body, { bins: [{ id: 'i', label: 'Insect-pollinated' }, { id: 'w', label: 'Wind-pollinated' }], items: [
    { id: 'a', text: 'Mustard flowers', bin: 'i' }, { id: 'b', text: 'Bright yellow petals', bin: 'i' }, { id: 'c', text: 'Sweet scent and nectar', bin: 'i' }, { id: 'd', text: 'Sticky, rough pollen', bin: 'i' },
    { id: 'e', text: 'Maize tassels', bin: 'w' }, { id: 'f', text: 'Feathery stigmas hanging outside', bin: 'w' }, { id: 'g', text: 'Huge amounts of light, dry pollen', bin: 'w' }, { id: 'h', text: 'Rice flowers', bin: 'w' }] }); }
};
IX.fertSteps = {
  title: 'From pollen to seed', code: ['C5.1'], activity: ['C5-A3'], goal: 'Follow fertilisation in a flower step by step.',
  notice: 'The pollen tube grows all the way down the style to deliver the male gametes into the ovule.',
  alt: '<ol><li>Pollen lands on the stigma.</li><li>A pollen tube grows down the style.</li><li>The tube enters the ovule through the micropyle.</li><li>A male gamete fuses with the egg: fertilisation; a zygote forms.</li><li>The zygote grows into an embryo; the ovule becomes a seed and the ovary a fruit.</li></ol>',
  init(body) { H.stepIx(body, [
    { title: 'Pollen lands', text: 'After pollination, a pollen grain sits on the sticky **stigma**.' },
    { title: 'Pollen tube grows', text: 'The pollen grain grows a **pollen tube** down through the **style**. The male gametes travel inside it.' },
    { title: 'Tube reaches the ovule', text: 'The tube enters the **ovule** through a tiny opening, the micropyle.' },
    { title: 'Fertilisation', text: 'A male gamete fuses with the **egg**. The single new cell is the **zygote**.' },
    { title: 'Seed and fruit form', text: 'The zygote grows into the **embryo**, the ovule becomes the **seed** and the ovary swells into the **fruit**.' }], { vis: () => H.figImg('os-pollen-tube', 300) }); }
};
IX.vegSort = {
  title: 'Stem, leaf or root?', code: ['C5.2'], assess: ['C5-S4'], goal: 'Sort each plant by the part it uses to make new plants.',
  notice: 'Potato and ginger look like roots but are stems: they have buds (eyes) and scale leaves.',
  alt: '<ul><li>Stem: potato, ginger, onion, sugarcane, strawberry runner.</li><li>Leaf: Bryophyllum, Begonia.</li><li>Root: sweet potato, dahlia.</li></ul>',
  init(body) { H.sorter(body, { bins: [{ id: 's', label: 'Stem' }, { id: 'l', label: 'Leaf' }, { id: 'r', label: 'Root' }], items: [
    { id: 'a', text: 'Potato', bin: 's', why: 'A potato is a stem tuber; its eyes are buds.' }, { id: 'b', text: 'Ginger', bin: 's', why: 'Ginger is an underground stem (rhizome).' }, { id: 'c', text: 'Onion', bin: 's' }, { id: 'd', text: 'Sugarcane', bin: 's' }, { id: 'e', text: 'Strawberry runner', bin: 's' },
    { id: 'f', text: 'Bryophyllum (patharchur)', bin: 'l' }, { id: 'g', text: 'Begonia', bin: 'l' }, { id: 'h', text: 'Sweet potato', bin: 'r' }, { id: 'i', text: 'Dahlia', bin: 'r' }] }); }
};
IX.seedExplorer = {
  title: 'Inside bean and maize seeds', code: ['C5.3'], activity: ['C5-A4'], assess: ['C5-S5'], goal: 'Explore the parts of real seed diagrams, then label them.',
  notice: 'The bean’s food is in its two thick cotyledons; the maize grain’s food is mostly endosperm.',
  alt: '<p>Bean (dicot): seed coat, two cotyledons, and the embryo’s plumule, hypocotyl and radicle. Maize (monocot): one cotyledon, a large endosperm and the embryo.</p>',
  init(body) { return H.organExplorer(body, { s: { name: 'Seeds', cfg: H.LAB.seed } }); }
};
IX.dispersalSort = {
  title: 'How is it dispersed?', code: ['C5.3'], goal: 'Match each seed or fruit to its dispersal agent.',
  notice: 'The shape of the seed or fruit tells you the agent: wings and hairs for wind, air spaces for water, hooks or juicy flesh for animals, dry pods for explosion.',
  alt: '<ul><li>Wind: cotton, simal, dandelion, maple.</li><li>Water: coconut, lotus.</li><li>Animals: kuro (burr), guava, tomato.</li><li>Explosion: pea, balsam, castor.</li></ul>',
  init(body) { H.sorter(body, { bins: [{ id: 'w', label: 'Wind' }, { id: 'a', label: 'Water' }, { id: 'n', label: 'Animals' }, { id: 'x', label: 'Explosion' }], items: [
    { id: '1', text: 'Simal (silk cotton) seeds with fluffy hairs', bin: 'w' }, { id: '2', text: 'Winged maple seeds', bin: 'w' }, { id: '3', text: 'Coconut', bin: 'a' }, { id: '4', text: 'Lotus', bin: 'a' },
    { id: '5', text: 'Kuro (burr) with hooks', bin: 'n' }, { id: '6', text: 'Guava eaten by birds', bin: 'n' }, { id: '7', text: 'Pea pod that bursts when dry', bin: 'x' }, { id: '8', text: 'Balsam (gulmehendi) fruit', bin: 'x' }] }); }
};
IX.germSim = {
  title: 'What do seeds need to germinate?', code: ['C5.3'], activity: ['C5-A5'], assess: ['C5-S6'], goal: 'Switch water, air and warmth on or off and see what happens to the bean seeds after five days.',
  notice: 'Seeds germinate only when water, oxygen and warmth are all present. Light makes no difference at this stage.',
  alt: '<p>Bean seeds kept moist, with air and at about 25 °C germinate in 3 to 5 days. Without water they stay dry and dormant. Under boiled, cooled water (no oxygen) they swell but do not grow. In a refrigerator (4 °C) they do not germinate. Light or darkness makes no difference to germination.</p>',
  init(body) {
    const c = { water: 1, air: 1, warm: 1, light: 1 };
    const L = { water: ['Water', 'Moist cotton', 'Dry cotton'], air: ['Air', 'Air around the seeds', 'Under boiled, cooled water with an oil layer'], warm: ['Warmth', 'Room temperature (25 °C)', 'Refrigerator (4 °C)'], light: ['Light', 'In light', 'In a dark box'] };
    body.innerHTML = `<div class="tog">${Object.keys(c).map(k => `<button data-k="${k}">${L[k][0]}</button>`).join('')}</div><div class="simrow"><div class="gv"></div><div class="readout ro" aria-live="polite"></div></div>`;
    const draw = () => {
      const ok = c.water && c.air && c.warm;
      const seed = (x) => ok ? `<ellipse cx="${x}" cy="150" rx="18" ry="12" fill="#c8a165"/><path d="M${x} 150q-4 30 4 54" stroke="#efe6c6" stroke-width="4" fill="none"/><path d="M${x} 142q2-28 -6-46" stroke="#7cb342" stroke-width="4" fill="none"/><ellipse cx="${x - 10}" cy="96" rx="10" ry="5" fill="#7cb342"/>` : `<ellipse cx="${x}" cy="150" rx="${c.water ? 18 : 14}" ry="${c.water ? 12 : 9}" fill="${c.water ? '#c8a165' : '#a67c52'}"/>`;
      H.$('.gv', body).innerHTML = `<svg viewBox="0 0 320 230" role="img" aria-label="${ok ? 'Seeds have germinated' : 'Seeds have not germinated'}"><rect width="320" height="230" rx="12" fill="${c.light ? '#fffbe6' : '#2b2f3a'}"/><rect x="20" y="160" width="280" height="40" rx="8" fill="${c.air ? '#f5f5f5' : '#bbdefb'}"/>${c.air ? '' : '<rect x="20" y="120" width="280" height="44" fill="#bbdefb" opacity=".8"/><rect x="20" y="116" width="280" height="6" fill="#fdd835"/>'}${!c.water ? '' : '<path d="M30 175h260" stroke="#64b5f6" stroke-width="4" stroke-dasharray="6 6"/>'}${[80, 160, 240].map(seed).join('')}<text x="300" y="24" text-anchor="end" font-size="14" fill="${c.light ? '#333' : '#eee'}">${c.warm ? '25 °C' : '4 °C'}</text></svg>`;
      H.$('.ro', body).innerHTML = `<p><b>After 5 days: ${ok ? 'the seeds germinated.' : 'no germination.'}</b></p>${Object.keys(c).map(k => `<p>${L[k][0]}: ${c[k] ? L[k][1] : L[k][2]}</p>`).join('')}<p>${ok ? 'Water, oxygen and warmth were all present.' : !c.water ? 'Without water the seed stays dormant.' : !c.air ? 'The seeds swelled but had no oxygen for respiration.' : 'It was too cold for the enzymes to work.'}</p>`;
      H.$$('[data-k]', body).forEach(b => b.setAttribute('aria-pressed', String(!!c[b.dataset.k])));
    };
    body.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { c[b.dataset.k] = c[b.dataset.k] ? 0 : 1; draw(); } }); draw();
  }
};
