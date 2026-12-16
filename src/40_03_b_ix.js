/* =====================================================================
   MODULE 3 interactives
   ===================================================================== */
IX.scopeSim = {
  title: 'Virtual microscope: onion skin', code: ['C3.1'], activity: ['C3-A1'], goal: 'Change the magnification and focus to see onion skin cells clearly.',
  notice: 'At 40× you see only lines; at 400× each box-shaped cell, its wall and nucleus are clear. Higher magnification shows a smaller area.',
  alt: '<p>A real photo of stained onion skin under a light microscope. At low power the cells look like a brick pattern. At high power each cell shows a thick wall and a dark round nucleus. Out-of-focus views are blurred.</p>',
  init(body) {
    body.innerHTML = `<div class="simrow"><div style="display:grid;place-items:center"><div class="scope" style="width:min(100%,320px);aspect-ratio:1;border-radius:50%;border:12px solid #263238;background:#000 url(photos/micrographs.jpg) no-repeat;box-shadow:inset 0 0 30px rgba(0,0,0,.7)" role="img" aria-label="Microscope view of onion cells"></div></div>
      <div><div class="seg" role="group" aria-label="Objective lens"><button data-m="1">40×</button><button data-m="2.6">100×</button><button data-m="6">400×</button></div>${H.slider('scf', 'Fine focus', 0, 100, 1, 30, '')}<div class="readout ro" aria-live="polite"></div></div></div><p class="mut cred">Photo: Umberto Salvagnin, via OpenStax Biology 2e, CC BY 4.0.</p>`;
    let m = 1; const v = H.$('.scope', body);
    const draw = () => { const f = +H.$('#scf', body).value, blur = Math.abs(f - 70) / 12; const w = 1400 * m * 0.75;
      v.style.backgroundSize = `${w}px auto`; v.style.backgroundPosition = `${-(w * 0.5 - 160 + 20 * m)}px ${-(w * 415 / 1400 * 0.5 - 150)}px`; v.style.filter = `blur(${blur.toFixed(1)}px)`;
      H.$$('[data-m]', body).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.m === m)));
      H.$('.ro', body).innerHTML = `<p><b>${m === 1 ? 40 : m === 2.6 ? 100 : 400}× total magnification</b></p><p>${blur < 1 ? 'In focus.' : 'Blurred: turn the fine focus.'}</p><p>${m === 6 ? 'You can see the cell wall around each cell and the dark nucleus.' : m === 2.6 ? 'Rows of box-shaped cells are visible.' : 'Only a faint brick pattern: switch to a higher power.'}</p>`; };
    body.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) { m = +b.dataset.m; draw(); } });
    H.$('#scf', body).addEventListener('input', draw); draw();
  }
};
IX.cellExplorer = {
  title: 'Animal and plant cells: explore and label', code: ['C3.1'], activity: ['C3-A2'], assess: ['C3-S1'], goal: 'Find each part of a real cell diagram and learn its job, then take the label quiz.',
  notice: 'Both cells have a nucleus, membrane, cytoplasm and mitochondria; only the plant cell has a wall, chloroplasts and a big central vacuole.',
  alt: '<p>Animal cell: nucleus, cell membrane, cytoplasm, mitochondria, small vacuole. Plant cell: cell wall, cell membrane, cytoplasm, large central vacuole, nucleus, chloroplasts, mitochondria.</p>',
  init(body) { return H.organExplorer(body, { animal: { name: 'Animal cell', cfg: H.LAB.animal }, plant: { name: 'Plant cell', cfg: H.LAB.plant } }); }
};
IX.cellCompare = {
  title: 'Animal, plant or both?', code: ['C3.1'], assess: ['C3-S2'], goal: 'Sort each feature.',
  notice: 'The features both cells share are the ones every living cell needs: a membrane, cytoplasm, nucleus and mitochondria.',
  alt: '<ul><li>Animal only: centrioles, stores glycogen, irregular shape.</li><li>Plant only: cell wall, chloroplasts, large permanent vacuole, stores starch.</li><li>Both: cell membrane, nucleus, cytoplasm, mitochondria.</li></ul>',
  init(body) { H.sorter(body, { bins: [{ id: 'a', label: 'Animal cell only' }, { id: 'p', label: 'Plant cell only' }, { id: 'b', label: 'Both' }], items: [
    { id: '1', text: 'Cell wall', bin: 'p' }, { id: '2', text: 'Chloroplasts', bin: 'p' }, { id: '3', text: 'Large permanent vacuole', bin: 'p' }, { id: '4', text: 'Stores food as starch', bin: 'p' },
    { id: '5', text: 'Centrioles', bin: 'a' }, { id: '6', text: 'Stores food as glycogen', bin: 'a' },
    { id: '7', text: 'Cell membrane', bin: 'b' }, { id: '8', text: 'Nucleus', bin: 'b' }, { id: '9', text: 'Mitochondria', bin: 'b' }, { id: '10', text: 'Cytoplasm', bin: 'b' }] }); }
};
IX.levelsOrder = {
  title: 'From cell to organism', code: ['C3.2'], activity: ['C3-A4'], goal: 'Put the levels of organisation in order, from smallest to largest.',
  notice: 'Each level is made of units from the level below it.',
  alt: '<ol><li>Cell (muscle cell)</li><li>Tissue (muscle tissue)</li><li>Organ (heart)</li><li>Organ system (circulatory system)</li><li>Organism (human)</li></ol>',
  init(body) { H.orderIx(body, { items: ['Cell: a heart muscle cell', 'Tissue: heart muscle tissue', 'Organ: the heart', 'Organ system: the circulatory system', 'Organism: a human being'], seed: 6 }); }
};
IX.kingdomSort = {
  title: 'Five-kingdom sort', code: ['C3.3'], activity: ['C3-A5'], assess: ['C3-S4'], goal: 'Place each organism in its kingdom.',
  notice: 'Ask three questions: Does it have a true nucleus? One cell or many? Does it make, absorb or eat its food?',
  alt: '<ul><li>Monera: Lactobacillus (curd bacteria), cyanobacteria.</li><li>Protista: Amoeba, Paramecium, Euglena.</li><li>Fungi: mushroom, yeast, bread mould.</li><li>Plantae: fern, rice, moss.</li><li>Animalia: earthworm, butterfly, frog.</li></ul>',
  init(body) { H.sorter(body, { bins: ['Monera', 'Protista', 'Fungi', 'Plantae', 'Animalia'].map(k => ({ id: k, label: k })), items: [
    { id: 'a', text: 'Lactobacillus (curd bacteria)', bin: 'Monera' }, { id: 'b', text: 'Cyanobacteria (blue-green algae)', bin: 'Monera' }, { id: 'c', text: 'Amoeba', bin: 'Protista' }, { id: 'd', text: 'Euglena', bin: 'Protista', why: 'Single-celled with a nucleus, even though it has chloroplasts.' }, { id: 'e', text: 'Paramecium', bin: 'Protista' },
    { id: 'f', text: 'Mushroom', bin: 'Fungi' }, { id: 'g', text: 'Yeast', bin: 'Fungi' }, { id: 'h', text: 'Bread mould', bin: 'Fungi' }, { id: 'i', text: 'Fern', bin: 'Plantae' }, { id: 'j', text: 'Rice', bin: 'Plantae' }, { id: 'k', text: 'Earthworm', bin: 'Animalia' }, { id: 'l', text: 'Frog', bin: 'Animalia' }] }); }
};
IX.microbeTabs = {
  title: 'Fungi, bacteria and viruses', code: ['C3.4.1'], goal: 'Compare the three groups of microorganisms.',
  notice: 'Size drops by about ten times at each step: fungal cells, then bacteria, then viruses.',
  alt: '<ul><li>Fungi: nucleus, cell wall of chitin, no chlorophyll; single (yeast) or threads called hyphae (mould, mushroom); reproduce by spores or budding; absorb food.</li><li>Bacteria: single cells, 1–5 µm, no true nucleus, cell wall, some with flagella; round, rod or spiral; reproduce by binary fission every 20 minutes in good conditions.</li><li>Viruses: 20–300 nm; genetic material (DNA or RNA) in a protein coat; no cell parts; reproduce only inside living cells; can be crystallised outside a cell.</li></ul>',
  init(body) {
    const t = (img, rows) => `<div class="simrow"><div>${H.figImg(img, 240)}</div><ul class="l">${rows.map(r => `<li>${H.fmt(r)}</li>`).join('')}</ul></div>`;
    return H.tabsIx(body, [
      { label: 'Fungi', html: t('os-fungi', ['Cells **have a nucleus** and a wall made of chitin.', '**No chlorophyll**: they absorb food from dead or living matter (saprophytes or parasites).', 'Yeast is single-celled; moulds and mushrooms are made of threads called **hyphae**.', 'Reproduce by **spores**; yeast also by budding.']) },
      { label: 'Bacteria', html: t('os-bacterium-parts', ['Single cells, about **1–5 µm** long, with **no true nucleus**.', 'Cell wall, cytoplasm, DNA in a nucleoid; some have a flagellum to swim.', 'Shapes: **cocci** (round), **bacilli** (rod), **spirilla** (spiral).', 'Reproduce by **binary fission**: in warm, moist conditions one can divide every 20 minutes.']) },
      { label: 'Viruses', html: t('os-virus-shapes', ['Far smaller than bacteria: **20–300 nanometres**.', '**Not cells**: just DNA or RNA inside a protein coat (capsid).', 'Reproduce **only inside living cells** of plants, animals or bacteria.', 'Outside a cell they show no life activity and can even form crystals.']) }]);
  }
};
IX.microbeSort = {
  title: 'Useful or harmful?', code: ['C3.4.1'], activity: ['C3-A7'], goal: 'Sort each effect of microorganisms.',
  notice: 'The same group can be both useful and harmful: one fungus makes penicillin, another spoils bread.',
  alt: '<ul><li>Useful: curd from milk; bread rising; penicillin; rotting fallen leaves into compost; nitrogen fixing in pea roots; vaccines.</li><li>Harmful: typhoid; mould on bread; ringworm; influenza; a septic wound.</li></ul>',
  init(body) { H.sorter(body, { bins: [{ id: 'u', label: 'Useful' }, { id: 'h', label: 'Harmful' }], items: [
    { id: 'a', text: 'Bacteria turn milk into curd (dahi)', bin: 'u' }, { id: 'b', text: 'Yeast makes bread and jalebi batter rise', bin: 'u' }, { id: 'c', text: 'Penicillium gives the antibiotic penicillin', bin: 'u' }, { id: 'd', text: 'Microbes rot fallen leaves into compost', bin: 'u' }, { id: 'e', text: 'Bacteria in pea roots fix nitrogen', bin: 'u' },
    { id: 'f', text: 'Typhoid from dirty water', bin: 'h' }, { id: 'g', text: 'Green mould on bread', bin: 'h' }, { id: 'i', text: 'Ringworm on the skin', bin: 'h' }, { id: 'j', text: 'Influenza (flu)', bin: 'h' }, { id: 'k', text: 'A wound that becomes septic', bin: 'h' }] }); }
};
IX.spoilSim = {
  title: 'How fast does food spoil?', code: ['C3.4.2'], assess: ['C3-S6'], goal: 'Choose a storage method and see how microbe numbers grow over five days.',
  notice: 'Microbes multiply very fast in warm, moist food: one bacterium dividing every 30 minutes could become millions in a day. Cold, drying, salt and sugar flatten the curve.',
  alt: '<p>Simplified model of microbe growth on cooked vegetables. Left at room temperature (25 °C), microbes multiply quickly and the food is unsafe within about a day. In a refrigerator (4 °C) growth is slow and food lasts about 3 to 4 days. Dried, salted or sugared food barely changes. Food boiled and sealed stays safe.</p>',
  init(body) {
    const M = { room: ['Left out at room temperature (25 °C)', 1.25], fridge: ['In a refrigerator (4 °C)', 0.18], dry: ['Dried', 0.02], salt: ['Heavily salted', 0.03], sugar: ['Cooked in thick sugar syrup', 0.025], sealed: ['Boiled and sealed', 0] };
    let k = 'room';
    const curve = r => Array.from({ length: 21 }, (_, i) => [i * 6, Math.min(9, 2 + r * i * 1.0)]);
    const draw = () => {
      H.$('.sp', body).innerHTML = H.lineChart([{ pts: curve(M[k][1]), c: 'var(--bad)' }], { label: 'Microbe numbers over 5 days', xl: 'Hours', yl: 'Microbes (log scale)', ymin: 0, ymax: 9, xticks: [0, 24, 48, 72, 96, 120], yticks: [2, 4, 6, 8], extra: (X, Y) => `<line x1="${X(0)}" x2="${X(120)}" y1="${Y(6)}" y2="${Y(6)}" stroke="var(--warn)" stroke-dasharray="6 4"/><text x="${X(118)}" y="${Y(6) - 6}" text-anchor="end" font-size="12" fill="var(--warn)">unsafe to eat</text>` });
      const c = curve(M[k][1]).find(p => p[1] >= 6);
      H.$('.ro', body).innerHTML = `<p><b>${M[k][0]}</b></p><p>${c ? `Unsafe after about <b>${c[0]} hours</b>.` : 'Still safe after 5 days.'}</p>`;
      H.$$('[data-k]', body).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
    };
    body.innerHTML = `<div class="tog">${Object.keys(M).map(x => `<button data-k="${x}">${M[x][0].split(' (')[0]}</button>`).join('')}</div><div class="simrow"><div class="sp"></div><div class="readout ro" aria-live="polite"></div></div><p class="chartsrc">Simplified model for learning; real spoilage times depend on the food and how clean it was.</p>`;
    body.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { k = b.dataset.k; draw(); } }); draw();
  }
};
