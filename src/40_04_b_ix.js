/* =====================================================================
   MODULE 4 interactives
   ===================================================================== */
IX.bioLevels = {
  title: 'Three levels of biodiversity', code: ['C4.1'], activity: ['C4-A1'], goal: 'See the three levels of biodiversity with Nepali examples.',
  notice: 'Biodiversity is not only how many species there are, but also the variety inside each species and the variety of places they live.',
  alt: '<ul><li>Genetic: hundreds of rice varieties (Jumli Marsi red rice, Basmati, Taichin); local breeds of cattle and goats.</li><li>Species: tigers, rhinos, red pandas, rhododendrons, butterflies.</li><li>Ecosystem: Terai grasslands, sal forests, rivers and wetlands, alpine meadows, glaciers.</li></ul>',
  init(body) { return H.tabsIx(body, [
    { label: 'Genetic diversity', html: `<h4>Variety within one species</h4><p>Nepal grows hundreds of rice varieties, from Jumli Marsi red rice grown above 2,500 m to aromatic Basmati in the Terai. Each carries different genes: some resist cold, some drought, some disease. Local breeds of cattle, goats and chickens are also genetic diversity.</p>` },
    { label: 'Species diversity', html: `<h4>Variety of species</h4><p>A sal forest in Chitwan may hold tigers, rhinos, deer, more than 500 kinds of birds, butterflies, orchids and fungi. More species means more links in food chains, so the ecosystem copes better if one species declines.</p>${H.figImg('European_honey_bee_adult', 90)}` },
    { label: 'Ecosystem diversity', html: `<h4>Variety of ecosystems</h4><p>From Terai grasslands and wetlands, through sal and pine forests in the hills, rhododendron forests, alpine meadows and glaciers, Nepal has <strong>118 ecosystem types</strong>. Each supports a different community of life.</p>` }]); }
};
IX.nepalBio = {
  title: 'Nepal’s share of the world’s species', code: ['C4.1'], goal: 'Compare Nepal’s tiny land area with its share of the world’s species.',
  notice: 'Nepal has 0.1% of the world’s land but over 9% of its bird species: about 90 times more than its size suggests.',
  alt: '<p>Nepal’s share of known world species (NBSAP 2014–2020): birds 9.3%, mammals 4.5%, butterflies 4%, flowering plants 2.7%, reptiles 1.6%, amphibians 1%, freshwater fishes 1%; land area 0.1%. Species recorded: 6,973 flowering plants, 867 birds, 208 mammals, 651 butterflies, 230 fishes, 123 reptiles.</p>',
  init(body) { body.innerHTML = H.bars([['Birds', 9.3, '#1e88e5'], ['Mammals', 4.5, '#8d6e63'], ['Butterflies', 4, '#f9a825'], ['Flowering plants', 2.7, '#43a047'], ['Reptiles', 1.6, '#6d4c41'], ['Amphibians', 1, '#26a69a'], ['Freshwater fishes', 1, '#0288d1'], ['<strong>Land area</strong>', 0.1, '#c62828']], { title: 'Nepal’s share of the world (%)', unit: '%', max: 10, src: 'National Biodiversity Strategy and Action Plan 2014–2020, Government of Nepal (via NTNC)' }) +
    `<div class="tbl"><table><caption class="vh">Species recorded in Nepal</caption><thead><tr><th>Group</th><th>Species recorded in Nepal</th></tr></thead><tbody>${[['Flowering plants', '6,973'], ['Birds', '867'], ['Butterflies', '651'], ['Fishes', '230'], ['Mammals', '208'], ['Reptiles', '123']].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</tbody></table></div>`; }
};
IX.wildlifeTrend = {
  title: 'Tigers and rhinos in Nepal', code: ['C4.1'], goal: 'Read the national counts to see whether conservation is working.',
  notice: 'Tiger numbers more than tripled after 2009, thanks to protected habitat, anti-poaching patrols and local support.',
  alt: '<p>Wild tigers (national censuses): 121 in 2009, 198 in 2013, 235 in 2018, 355 in 2022, 429 in 2026. One-horned rhinos: 645 in 2015 and 752 in 2021 (latest count).</p>',
  init(body) {
    const t = [[2009, 121], [2013, 198], [2018, 235], [2022, 355], [2026, 429]], r = [[2015, 645], [2021, 752]];
    body.innerHTML = `<div class="legend"><span><i style="background:#e65100"></i>Tigers</span><span><i style="background:#455a64"></i>One-horned rhinos</span></div>` + H.lineChart([{ pts: t, c: '#e65100', dots: 1 }, { pts: r, c: '#455a64', dots: 1 }], { label: 'Tiger and rhino counts in Nepal', xl: 'Year of count', yl: 'Number counted', xmin: 2008, xmax: 2027, ymin: 0, ymax: 800, xticks: [2009, 2013, 2018, 2022, 2026], yticks: [0, 200, 400, 600, 800], extra: (X, Y) => t.concat(r).map(p => `<text x="${X(p[0])}" y="${Y(p[1]) - 9}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">${p[1]}</text>`).join('') }) + '<p class="chartsrc">Sources: National Tiger and Prey Surveys, DNPWC (latest July 2026); National Rhino Count 2021, DNPWC.</p>';
  }
};
IX.threatSort = {
  title: 'Threat or protection?', code: ['C4.1'], activity: ['C4-A2'], goal: 'Sort each action: does it harm biodiversity or protect it?',
  notice: 'Many threats come from everyday choices, so everyday choices can protect biodiversity too.',
  alt: '<ul><li>Threat: clearing forest for a road without planning; selling pangolin scales; spraying pesticide near a river; releasing banmara; burning forests.</li><li>Protection: community forest patrols; a seed bank for local rice; planting native trees; a vulture-safe zone without diclofenac.</li></ul>',
  init(body) { H.sorter(body, { bins: [{ id: 't', label: 'Threatens biodiversity' }, { id: 'p', label: 'Protects biodiversity' }], items: [
    { id: 'a', text: 'Clearing forest for a road with no plan for wildlife', bin: 't' }, { id: 'b', text: 'Selling pangolin scales', bin: 't' }, { id: 'c', text: 'Spraying pesticide next to a river', bin: 't' }, { id: 'd', text: 'Letting banmara spread through a forest', bin: 't' }, { id: 'e', text: 'Starting forest fires to clear grass', bin: 't' },
    { id: 'f', text: 'Community forest user groups patrolling their forest', bin: 'p' }, { id: 'g', text: 'Storing local rice seeds in a seed bank', bin: 'p' }, { id: 'h', text: 'Planting native trees on bare slopes', bin: 'p' }, { id: 'i', text: 'Making vulture-safe zones where cattle get no diclofenac', bin: 'p' }] }); }
};
IX.sustainCheck = {
  title: 'Sustainable or not?', code: ['C4.2'], goal: 'Decide whether each choice is sustainable.',
  notice: 'A choice is sustainable if it can continue for many years without running out or causing harm.',
  alt: '<ul><li>Sustainable: rainwater harvesting; cutting only mature trees and replanting; hydropower and solar; composting kitchen waste.</li><li>Not sustainable: dumping waste in rivers; mining river sand faster than it is replaced; burning plastic.</li></ul>',
  init(body) { H.checkIx(body, [
    { q: 'A school collects rainwater from its roof for the garden.', options: ['Sustainable', 'Not sustainable'], answer: 0 },
    { q: 'A contractor digs sand from a river far faster than floods replace it.', options: ['Sustainable', 'Not sustainable'], answer: 1, why: 'Riverbeds sink, bridges weaken and fish lose their habitat.' },
    { q: 'A community forest cuts only mature trees and plants two for each one cut.', options: ['Sustainable', 'Not sustainable'], answer: 0 },
    { q: 'A family burns plastic waste in the yard.', options: ['Sustainable', 'Not sustainable'], answer: 1, why: 'It releases toxic smoke and greenhouse gases.' },
    { q: 'A village uses biogas from cattle dung for cooking.', options: ['Sustainable', 'Not sustainable'], answer: 0, why: 'It is renewable and saves firewood.' }]); }
};
IX.sdgExplorer = {
  title: 'Environmental Sustainable Development Goals', code: ['C4.2'], activity: ['C4-A4'], assess: ['C4-S4'], goal: 'Tap each goal to see what it aims for and what Nepal is doing.',
  notice: 'The environmental goals are linked: clean energy (Goal 7) also cuts climate change (Goal 13) and protects forests (Goal 15).',
  alt: '<ul><li>Goal 6 Clean water and sanitation.</li><li>Goal 7 Affordable and clean energy.</li><li>Goal 11 Sustainable cities.</li><li>Goal 12 Responsible consumption and production.</li><li>Goal 13 Climate action.</li><li>Goal 14 Life below water.</li><li>Goal 15 Life on land.</li></ul>',
  init(body) {
    const G = [[6, 'Clean water and sanitation', '#26bde2', 'Safe drinking water and toilets for all; protect rivers, lakes and springs.', 'Nepal declared itself open-defecation free in 2019 and is extending piped water and treatment plants.'],
      [7, 'Affordable and clean energy', '#fcc30b', 'Electricity for everyone, mostly from renewable sources.', 'Almost all of Nepal’s electricity is hydropower; solar home systems and biogas reach remote areas; Nepal now exports electricity to India.'],
      [11, 'Sustainable cities', '#fd9d24', 'Safe homes, clean air, public transport and green spaces in cities.', 'Electric buses and taxis, safer building codes after the 2015 earthquake, and waste-sorting programmes in cities.'],
      [12, 'Responsible consumption and production', '#bf8b2e', 'Use fewer resources and make less waste; reuse and recycle.', 'Bans on thin plastic bags, composting and recycling programmes.'],
      [13, 'Climate action', '#3f7e44', 'Cut greenhouse gases and prepare for floods, droughts and glacier melt.', 'Pledge of net-zero emissions by 2045; early warning systems for floods and glacial lake outbursts.'],
      [14, 'Life below water', '#0a97d9', 'Protect oceans and sea life from pollution and over-fishing.', 'Nepal has no sea, but its rivers flow to the ocean: cleaner rivers mean cleaner seas.'],
      [15, 'Life on land', '#56c02b', 'Protect forests, mountains and wildlife; stop biodiversity loss.', 'Protected areas on 23.39% of land, community forestry and record tiger numbers.']];
    body.innerHTML = `<div class="tog">${G.map((g, i) => `<button data-g="${i}" style="border-left:8px solid ${g[2]}">Goal ${g[0]}</button>`).join('')}</div><div class="info" aria-live="polite">Tap a goal.</div>`;
    body.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (!b) return; H.$$('[data-g]', body).forEach(x => x.setAttribute('aria-pressed', String(x === b))); const g = G[+b.dataset.g]; H.$('.info', body).innerHTML = `<h4>Goal ${g[0]}: ${g[1]}</h4><p style="margin:0 0 6px">${g[3]}</p><p style="margin:0"><strong>Nepal:</strong> ${g[4]}</p>`; });
  }
};
