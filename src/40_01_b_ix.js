/* =====================================================================
   MODULE 1 interactives
   ===================================================================== */
IX.kindOfWork = {
  title: 'What kind of practical work?', code: ['C1.1'], activity: ['C1-A1'], goal: 'Sort each task into the kind of practical work it is.',
  notice: 'An experiment changes something on purpose and measures the effect; an observation only watches and records.',
  alt: '<ul><li>Observation: looking at onion cells under a microscope; watching a caterpillar feed.</li><li>Testing: dipping litmus in vinegar; checking water hardness with soap.</li><li>Experiment: timing how fast sugar dissolves at different temperatures; heating metal rods and timing wax melting.</li><li>Survey: asking 30 homes about cooking fuel; counting tree species around school.</li></ul>',
  init(body) { H.sorter(body, { bins: [{ id: 'obs', label: 'Observation' }, { id: 'test', label: 'Testing' }, { id: 'exp', label: 'Experiment' }, { id: 'sur', label: 'Survey' }], items: [
    { id: 'a', text: 'Look at onion skin cells under a microscope and draw them', bin: 'obs' },
    { id: 'b', text: 'Watch a caterpillar feed on a leaf and note what it eats', bin: 'obs' },
    { id: 'c', text: 'Dip blue litmus paper in vinegar', bin: 'test', why: 'You check one property of a sample.' },
    { id: 'd', text: 'Shake a water sample with soap to check if it is hard', bin: 'test' },
    { id: 'e', text: 'Time how fast sugar dissolves in water at 20, 40 and 60 °C', bin: 'exp', why: 'You change temperature and measure the time.' },
    { id: 'f', text: 'Heat copper, iron and glass rods and time when wax on each melts', bin: 'exp' },
    { id: 'g', text: 'Ask 30 homes which fuel they cook with', bin: 'sur' },
    { id: 'h', text: 'Count the kinds of trees in the school grounds', bin: 'sur' }] }); }
};

IX.labHazards = {
  title: 'Spot the hazards', code: ['C1.1'], activity: ['C1-A2'], assess: ['C1-S1'], goal: 'Find eight unsafe things in this school laboratory.',
  notice: 'Most accidents come from a few habits: food in the lab, flames near flammables, poor labelling and not reporting spills.',
  alt: '<ol><li>Food and drink on the bench.</li><li>An alcohol bottle next to a lit burner.</li><li>A test tube being heated with its mouth pointing at a student.</li><li>Water spilled on the floor.</li><li>Broken glass left on the bench.</li><li>A frayed electric cable next to the tap.</li><li>An unlabelled bottle.</li><li>A student with loose long hair and no goggles leaning over a flame.</li></ol>',
  init(body) {
    const svg = `<svg viewBox="0 0 800 470" role="img" aria-label="A school laboratory with hidden hazards">
      <rect width="800" height="470" fill="#eef3f8"/><rect y="370" width="800" height="100" fill="#d9d2c4"/>
      <rect x="20" y="40" width="200" height="120" rx="6" fill="#fff" stroke="#9fb0c4"/><text x="120" y="80" text-anchor="middle" font-size="16" fill="#41536b">LAB RULES</text><path d="M50 100h140M50 120h120M50 140h130" stroke="#9fb0c4" stroke-width="5"/>
      <rect x="0" y="270" width="800" height="22" fill="#59473a"/><rect x="0" y="292" width="800" height="78" fill="#8a7461"/>
      <g data-h="food" tabindex="0" role="button" aria-label="Hazard: food"><circle class="ring" cx="70" cy="245" r="40"/><rect x="40" y="245" width="50" height="22" rx="8" fill="#e8b96a"/><rect x="44" y="238" width="42" height="10" rx="4" fill="#7cb342"/><rect x="95" y="225" width="20" height="42" rx="3" fill="#e53935"/><path d="M100 225l6-18" stroke="#444" stroke-width="3"/></g>
      <g data-h="flame" tabindex="0" role="button" aria-label="Hazard: alcohol bottle by a flame"><circle class="ring" cx="215" cy="220" r="62"/><image href="figs/bunsen-burner.svg" x="160" y="170" width="70" height="100"/><path d="M195 168c-10-16 4-26 0-40 14 12 16 26 6 40z" fill="#ff9800"/><rect x="238" y="200" width="34" height="68" rx="6" fill="#b3e5fc" stroke="#0277bd"/><rect x="245" y="186" width="20" height="16" fill="#555"/><rect x="242" y="220" width="26" height="22" fill="#fff"/><path d="M255 236l-7 4 7-16 7 16z" fill="#e65100"/></g>
      <g data-h="tube" tabindex="0" role="button" aria-label="Hazard: test tube pointed at a person"><circle class="ring" cx="365" cy="205" r="58"/><image href="figs/bunsen-burner.svg" x="315" y="180" width="60" height="90"/><path d="M342 178c-8-12 3-20 0-30 10 9 12 19 4 30z" fill="#ff9800"/><path d="M330 175l76-38" stroke="#7aa6c2" stroke-width="12" stroke-linecap="round"/><path d="M330 175l20-10" stroke="#c0392b" stroke-width="9" stroke-linecap="round"/><path d="M412 132l12-6M414 142l14-2M410 124l8-10" stroke="#c0392b" stroke-width="3"/></g>
      <g data-h="hair" tabindex="0" role="button" aria-label="Hazard: student with loose hair and no goggles"><circle class="ring" cx="470" cy="160" r="62"/><circle cx="465" cy="140" r="26" fill="#f1c27d"/><path d="M439 132c0-30 52-30 52 0v60h-10v-40h-32v60h-10z" fill="#3e2723"/><path d="M440 166h50v100h-50z" fill="#5c6bc0"/><circle cx="456" cy="140" r="3" fill="#222"/><circle cx="472" cy="140" r="3" fill="#222"/></g>
      <g data-h="glass" tabindex="0" role="button" aria-label="Hazard: broken glass"><circle class="ring" cx="560" cy="255" r="36"/><path d="M535 268l14-22 8 20zM560 268l10-26 12 24zM578 268l6-12 6 12z" fill="#cfe8f5" stroke="#5f8fb0" stroke-width="2"/></g>
      <g data-h="bottle" tabindex="0" role="button" aria-label="Hazard: unlabelled bottle"><circle class="ring" cx="640" cy="232" r="42"/><rect x="622" y="210" width="36" height="58" rx="8" fill="#a5d6a7" stroke="#2e7d32"/><rect x="631" y="196" width="18" height="16" fill="#6d4c41"/><text x="640" y="248" text-anchor="middle" font-size="22" font-weight="700" fill="#1b5e20">?</text></g>
      <g data-h="wire" tabindex="0" role="button" aria-label="Hazard: frayed cable by the tap"><circle class="ring" cx="735" cy="235" r="50"/><path d="M700 200v-30h40v14" fill="none" stroke="#9e9e9e" stroke-width="8"/><path d="M740 190v8" stroke="#64b5f6" stroke-width="5" stroke-dasharray="4 4"/><path d="M690 268c20-10 30-30 48-30 14 0 20 10 30 20" fill="none" stroke="#212121" stroke-width="6"/><path d="M736 236l8-10 4 10 8-8" stroke="#fdd835" stroke-width="3" fill="none"/></g>
      <g data-h="spill" tabindex="0" role="button" aria-label="Hazard: spill on the floor"><circle class="ring" cx="330" cy="420" r="58"/><ellipse cx="330" cy="420" rx="70" ry="18" fill="#90caf9" opacity=".9"/><ellipse cx="300" cy="416" rx="14" ry="4" fill="#e3f2fd"/></g>
    </svg>`;
    H.findIx(body, svg, [
      { id: 'food', name: 'Food and drink on the bench', info: 'Food can pick up chemicals or germs. Never eat or drink in the laboratory.' },
      { id: 'flame', name: 'Alcohol next to a lit burner', info: 'Alcohol vapour catches fire easily. Keep flammable liquids closed and away from flames.' },
      { id: 'tube', name: 'Test tube pointed at a person', info: 'Heated liquid can spurt out. Point the mouth away from everyone and heat gently, shaking slowly.' },
      { id: 'hair', name: 'Loose hair, no goggles, leaning over a flame', info: 'Hair catches fire and splashes hit eyes. Tie hair back, wear goggles and stand back from flames.' },
      { id: 'glass', name: 'Broken glass on the bench', info: 'Do not pick it up with bare hands. Tell the teacher; sweep it into a separate glass bin.' },
      { id: 'bottle', name: 'Unlabelled bottle', info: 'Never use a chemical you cannot identify. Every container must be labelled.' },
      { id: 'wire', name: 'Frayed cable near the tap', info: 'Water and damaged wires can cause electric shock. Report damaged cables; keep electrical equipment dry.' },
      { id: 'spill', name: 'Spill on the floor', info: 'People slip and the liquid may be harmful. Report it at once and clean it as the teacher directs.' }], 'Tap or click each unsafe thing you can find.');
  }
};

IX.signSort = {
  title: 'Sort the safety signs', code: ['C1.1'], goal: 'Put each sign into its group by shape and colour.',
  notice: 'The shape and colour tell you the type of message before you read it: blue circle = must do, red circle = must not, yellow triangle = warning, green square = safety equipment.',
  alt: '<ul><li>Must do (blue circle): wear goggles, wear gloves, wear a lab coat.</li><li>Must not (red circle): no eating or drinking, no open flame.</li><li>Warning (yellow triangle): flammable, corrosive, toxic, hot surface.</li><li>Safety equipment (green square): first aid, eyewash, safety shower.</li></ul>',
  init(body) {
    const it = (id, k, bin, t) => ({ id, bin, text: t, html: `<img src="figs/${k}.svg" alt="" width="36" height="36" style="vertical-align:middle;margin-right:6px">${H.esc(t)}` });
    H.sorter(body, { bins: [{ id: 'must', label: 'Must do' }, { id: 'not', label: 'Must not' }, { id: 'warn', label: 'Warning' }, { id: 'safe', label: 'Safety equipment' }], items: [
      it('a', 'iso-eyes', 'must', 'Goggles'), it('b', 'iso-gloves', 'must', 'Gloves'), it('c', 'iso-coat', 'must', 'Lab coat'),
      it('d', 'iso-nofood', 'not', 'Food and drink'), it('e', 'iso-noflame', 'not', 'Open flame'),
      it('f', 'iso-flammable', 'warn', 'Flammable'), it('g', 'iso-corrosive', 'warn', 'Corrosive'), it('h', 'iso-toxic', 'warn', 'Toxic'),
      it('i', 'iso-firstaid', 'safe', 'First aid'), it('j', 'iso-eyewash', 'safe', 'Eyewash'), it('k', 'iso-shower', 'safe', 'Safety shower')] });
  }
};

IX.methodSteps = {
  title: 'Order the steps of an investigation', code: ['C1.2'], activity: ['C1-A3'], goal: 'Put the steps of an investigation in the order scientists follow.',
  notice: 'The hypothesis comes before collecting data, so the data can test it honestly.',
  alt: '<ol><li>Choose the topic and aim.</li><li>Background study and hypothesis.</li><li>Plan the method of data collection.</li><li>Prepare materials.</li><li>Collect data.</li><li>Organise the data scientifically.</li><li>Analyse and conclude.</li><li>Write the report.</li></ol>',
  init(body) { H.orderIx(body, { items: ['Choose the topic and aim', 'Background study and hypothesis', 'Plan the method of data collection', 'Prepare the materials', 'Collect the data', 'Organise the data in tables and graphs', 'Analyse and conclude', 'Write the report'], why: 'Plan before you collect, and conclude only after the data are organised.' }); }
};

IX.variableSort = {
  title: 'Which kind of variable?', code: ['C1.2'], goal: 'An investigation asks: “Does the temperature of water change how fast sugar dissolves?” Sort each item.',
  notice: 'There is one independent variable, one dependent variable and many controlled variables.',
  alt: '<ul><li>Independent: temperature of the water.</li><li>Dependent: time taken for the sugar to dissolve.</li><li>Controlled: mass of sugar, volume of water, stirring, type of sugar, size of beaker.</li></ul>',
  init(body) { H.sorter(body, { bins: [{ id: 'ind', label: 'Independent (change it)' }, { id: 'dep', label: 'Dependent (measure it)' }, { id: 'con', label: 'Controlled (keep it the same)' }], items: [
    { id: 'a', text: 'Temperature of the water', bin: 'ind' }, { id: 'b', text: 'Time for the sugar to dissolve', bin: 'dep' },
    { id: 'c', text: 'Mass of sugar', bin: 'con' }, { id: 'd', text: 'Volume of water', bin: 'con' }, { id: 'e', text: 'How fast you stir', bin: 'con' }, { id: 'f', text: 'Type of sugar (cubes or grains)', bin: 'con' }] }); }
};

IX.plantSim = {
  title: 'Virtual garden: light and water', code: ['C1.2'], activity: ['C1-A4'], assess: ['C1-S2'], goal: 'Set up a fair test, run it for up to 21 days and record your measurements.',
  notice: 'In the dark, the seedling is tall at first but thin and yellow, and it collapses once the seed’s stored food runs out.',
  alt: '<p>Two seedlings. In light with water: steady growth to about 23 cm in 21 days, green leaves. In darkness with water: fast growth to about 20 cm by day 10, thin and yellow, then it droops and dies by day 18. Without water: wilts after about 4 days whether in light or dark.</p>',
  init(body) {
    const st = { A: { light: 1, water: 1 }, B: { light: 0, water: 1 } }; let day = 0; const rec = [];
    const grow = (p, d) => {
      if (!p.water) return { h: 3 + 0.6 * Math.min(d, 4), col: d > 4 ? '#a1887f' : '#7cb342', leaves: 2, droop: d > 5 ? Math.min(1, (d - 5) / 4) : 0, note: d > 5 ? 'wilted' : 'growing' };
      if (p.light) return { h: 3 + d * 0.95, col: '#2e7d32', leaves: 2 + Math.floor(d / 3), droop: 0, note: 'healthy' };
      const h = 3 + (d <= 10 ? d * 1.6 : 16 + (d - 10) * 0.3);
      return { h, col: '#d4c84a', leaves: 2, droop: d > 15 ? Math.min(1, (d - 15) / 4) : 0, note: d > 15 ? 'collapsing' : 'tall, thin, yellow' };
    };
    const plant = (x, g, thick) => { const H0 = 300, sc = 8.5, top = H0 - g.h * sc, bend = g.droop * 60; let s = `<path d="M${x} ${H0} Q${x + bend * 0.3} ${(H0 + top) / 2} ${x + bend} ${top + bend * 0.8}" fill="none" stroke="${g.col}" stroke-width="${thick}" stroke-linecap="round"/>`;
      for (let i = 0; i < g.leaves; i++) { const t = (i + 1) / (g.leaves + 1), y = H0 - (H0 - top) * t, side = i % 2 ? 1 : -1, xx = x + bend * t * t; s += `<ellipse cx="${xx + side * 14}" cy="${y}" rx="${g.col === '#2e7d32' ? 14 : 8}" ry="${g.col === '#2e7d32' ? 6 : 4}" fill="${g.col}" transform="rotate(${side * -25} ${xx + side * 14} ${y})"/>`; }
      return s; };
    const draw = () => {
      const a = grow(st.A, day), b = grow(st.B, day);
      const diff = (st.A.light !== st.B.light) + (st.A.water !== st.B.water);
      H.$('.pg', body).innerHTML = `<svg viewBox="0 0 520 340" role="img" aria-label="Plant A ${a.h.toFixed(1)} centimetres, ${a.note}; plant B ${b.h.toFixed(1)} centimetres, ${b.note}">
        <rect width="260" height="340" fill="${st.A.light ? '#fff8d6' : '#2b2f3a'}"/><rect x="260" width="260" height="340" fill="${st.B.light ? '#fff8d6' : '#2b2f3a'}"/>
        ${st.A.light ? '<circle cx="30" cy="30" r="18" fill="#ffca28"/>' : ''}${st.B.light ? '<circle cx="290" cy="30" r="18" fill="#ffca28"/>' : ''}
        ${[0, 5, 10, 15, 20, 25, 30].map(c => `<path d="M8 ${300 - c * 8.5}h10M502 ${300 - c * 8.5}h10" stroke="#999"/><text x="20" y="${304 - c * 8.5}" font-size="10" fill="${st.A.light ? '#555' : '#ccc'}">${c}</text>`).join('')}
        <path d="M100 300h60l-8 34h-44z" fill="#a1683a"/><path d="M360 300h60l-8 34h-44z" fill="#a1683a"/>
        ${plant(130, a, st.A.light ? 5 : 3)}${plant(390, b, st.B.light ? 5 : 3)}
        <text x="130" y="20" text-anchor="middle" font-size="15" font-weight="700" fill="${st.A.light ? '#222' : '#eee'}">Plant A</text><text x="390" y="20" text-anchor="middle" font-size="15" font-weight="700" fill="${st.B.light ? '#222' : '#eee'}">Plant B</text></svg>`;
      H.$('.ro', body).innerHTML = `<p><b>Day ${day}</b></p><p>Plant A: ${a.h.toFixed(1)} cm, ${a.leaves} leaves, ${a.note}</p><p>Plant B: ${b.h.toFixed(1)} cm, ${b.leaves} leaves, ${b.note}</p><p class="${diff === 1 ? '' : 'mut'}">${diff === 1 ? 'Fair test: only one variable differs.' : diff === 0 ? 'Both plants are the same: nothing is being tested.' : '<strong>Not a fair test:</strong> light and water both differ.'}</p>`;
      H.$('#pday-o', body).textContent = day + ' days';
    };
    body.innerHTML = `<div class="simrow"><div class="pg"></div><div><fieldset class="qc"><legend>Plant A</legend><div class="tog"><button data-p="A" data-k="light" data-v="1">Light</button><button data-p="A" data-k="light" data-v="0">Dark</button><button data-p="A" data-k="water" data-v="1">Water daily</button><button data-p="A" data-k="water" data-v="0">No water</button></div></fieldset>
      <fieldset class="qc"><legend>Plant B</legend><div class="tog"><button data-p="B" data-k="light" data-v="1">Light</button><button data-p="B" data-k="light" data-v="0">Dark</button><button data-p="B" data-k="water" data-v="1">Water daily</button><button data-p="B" data-k="water" data-v="0">No water</button></div></fieldset>
      ${H.slider('pday', 'Days since planting', 0, 21, 1, 0, 'days')}<div class="ctl"><button class="btn pri" data-r="rec">Record this day</button><button class="btn" data-r="clear">Clear table</button></div><div class="readout ro" aria-live="polite"></div></div></div>
      <div class="tbl"><table><caption class="vh">Recorded measurements</caption><thead><tr><th>Day</th><th>Plant A height (cm)</th><th>Plant A notes</th><th>Plant B height (cm)</th><th>Plant B notes</th></tr></thead><tbody class="rt"><tr><td colspan="5" class="mut">Move the slider and press “Record this day” to fill the table.</td></tr></tbody></table></div>`;
    const tog = () => H.$$('[data-p]', body).forEach(b => b.setAttribute('aria-pressed', String(st[b.dataset.p][b.dataset.k] === +b.dataset.v)));
    body.addEventListener('click', e => {
      const b = e.target.closest('[data-p]'); if (b) { st[b.dataset.p][b.dataset.k] = +b.dataset.v; rec.length = 0; H.$('.rt', body).innerHTML = '<tr><td colspan="5" class="mut">Set-up changed, so the table was cleared.</td></tr>'; tog(); draw(); return; }
      const r = e.target.closest('[data-r]'); if (!r) return;
      if (r.dataset.r === 'clear') rec.length = 0; else if (!rec.some(x => x.d === day)) { const a = grow(st.A, day), bb = grow(st.B, day); rec.push({ d: day, a, b: bb }); rec.sort((x, y) => x.d - y.d); }
      H.$('.rt', body).innerHTML = rec.length ? rec.map(x => `<tr><td>${x.d}</td><td>${x.a.h.toFixed(1)}</td><td>${x.a.note}</td><td>${x.b.h.toFixed(1)}</td><td>${x.b.note}</td></tr>`).join('') : '<tr><td colspan="5" class="mut">No records yet.</td></tr>';
    });
    H.$('#pday', body).addEventListener('input', e => { day = +e.target.value; draw(); });
    tog(); draw();
  }
};

IX.surveyChart = {
  title: 'Survey sample: cooking fuel in Nepal', code: ['C1.2'], goal: 'Draw random samples of homes and see how close a small survey gets to the national census.',
  notice: 'Small samples jump around; bigger samples land closer to the true national figures.',
  alt: '<p>National Population and Housing Census 2021: main cooking fuel of Nepal’s 6.66 million households: firewood 51.0%, LPG 44.3%, cow dung 2.9%, biogas 1.2%, electricity 0.5%, other 0.1%. The simulation draws random homes using these shares and compares the sample with the census.</p>',
  init(body) {
    const F = [['Firewood', 51.0, '#8d6e63'], ['LPG', 44.3, '#1e88e5'], ['Cow dung', 2.9, '#a1887f'], ['Biogas', 1.2, '#43a047'], ['Electricity', 0.5, '#fbc02d'], ['Other', 0.1, '#9e9e9e']];
    let seed = 11; const rnd = () => { seed = seed * 16807 % 2147483647; return seed / 2147483647; };
    const sample = n => { const c = F.map(() => 0); for (let i = 0; i < n; i++) { let r = rnd() * 100, k = 0; while (k < F.length - 1 && r > F[k][1]) { r -= F[k][1]; k++; } c[k]++; } return c; };
    body.innerHTML = `<div class="seg" role="group" aria-label="Sample size"><button data-n="20">20 homes</button><button data-n="50">50 homes</button><button data-n="500">500 homes</button></div> <button class="btn sm" data-again>Draw a new sample</button><div class="sv" aria-live="polite"></div>`;
    let n = 20;
    const draw = () => { const c = sample(n); H.$$('[data-n]', body).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.n === n)));
      H.$('.sv', body).innerHTML = `<div class="tbl"><table><caption class="vh">Tally</caption><thead><tr><th>Fuel</th><th>Tally (homes)</th><th>Sample %</th><th>Census 2021 %</th></tr></thead><tbody>${F.map((f, k) => `<tr><td>${f[0]}</td><td>${c[k]}</td><td>${(c[k] / n * 100).toFixed(1)}</td><td>${f[1]}</td></tr>`).join('')}</tbody></table></div>
        ${H.bars(F.map((f, k) => [f[0] + ' (sample)', +(c[k] / n * 100).toFixed(1), f[2]]), { title: `Your sample of ${n} homes`, unit: '%', max: 70 })}${H.bars(F.map(f => [f[0] + ' (census)', f[1], f[2]]), { title: 'Whole country', unit: '%', max: 70, src: 'National Population and Housing Census 2021, National Statistics Office, Nepal' })}`; };
    body.addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) { n = +b.dataset.n; draw(); } if (e.target.closest('[data-again]')) draw(); });
    draw();
  }
};

IX.reportOrder = {
  title: 'Build the report', code: ['C1.2'], assess: ['C1-S3'], goal: 'Put the parts of a report in the usual order.',
  notice: 'The method comes before the results, and the conclusion comes after them.',
  alt: '<ol><li>Title</li><li>Aim</li><li>Hypothesis</li><li>Materials</li><li>Method</li><li>Observations and results</li><li>Analysis and conclusion</li><li>Precautions and limitations</li></ol>',
  init(body) { H.orderIx(body, { items: ['Title', 'Aim', 'Hypothesis', 'Materials', 'Method', 'Observations and results', 'Analysis and conclusion', 'Precautions and limitations'], seed: 4 }); }
};
