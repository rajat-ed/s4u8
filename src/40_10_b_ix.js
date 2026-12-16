/* =====================================================================
   MODULE 10 interactives
   ===================================================================== */
IX.acidBaseSort = {
  title: 'Acid, base or salt?', code: ['C10.1'], activity: ['C10-A1'], goal: 'Sort each substance.',
  notice: 'Acids usually start with H in their formula; bases often end in OH; salts are what is left when the two neutralise.',
  alt: '<ul><li>Acid: lemon juice, vinegar, HCl, H₂SO₄.</li><li>Base: NaOH, Ca(OH)₂, milk of magnesia, soap solution.</li><li>Salt: NaCl, CuSO₄, CaCO₃, KNO₃.</li></ul>',
  init(body) { H.sorter(body, { bins: [{ id: 'a', label: 'Acid' }, { id: 'b', label: 'Base' }, { id: 's', label: 'Salt' }], items: [
    { id: '1', text: 'Lemon juice', bin: 'a' }, { id: '2', text: 'Vinegar', bin: 'a' }, { id: '3', text: 'HCl', bin: 'a' }, { id: '4', text: 'H₂SO₄', bin: 'a' },
    { id: '5', text: 'NaOH (caustic soda)', bin: 'b' }, { id: '6', text: 'Ca(OH)₂ (slaked lime)', bin: 'b' }, { id: '7', text: 'Milk of magnesia', bin: 'b' },
    { id: '8', text: 'NaCl', bin: 's' }, { id: '9', text: 'CuSO₄ (blue vitriol)', bin: 's' }, { id: '10', text: 'CaCO₃ (marble)', bin: 's' }, { id: '11', text: 'KNO₃', bin: 's' }] }); }
};
IX.indicatorLab = {
  title: 'Indicator lab', code: ['C10.1'], activity: ['C10-A1'], assess: ['C10-S1'], goal: 'Add an indicator to a solution and see the colour.',
  notice: 'Litmus only tells you acid or base; universal indicator also tells you how strong, by pH.',
  alt: '<p>Blue litmus turns red in acids. Red litmus turns blue in bases. Phenolphthalein is colourless in acids and neutral solutions and pink in bases. Methyl orange is red in acids, orange in neutral and yellow in bases. Universal indicator: red (pH 1–2), orange (3–4), yellow (5–6), green (7), blue (8–10), purple (11–14).</p>',
  init(body) {
    const S = [['Lemon juice', 2.2], ['Vinegar', 2.9], ['Soda drink', 3.5], ['Pure water', 7], ['Salt water', 7], ['Baking soda solution', 8.3], ['Soap solution', 10], ['Limewater', 12.4]];
    const I = { bl: ['Blue litmus paper', p => p < 7 ? '#e53935' : '#1e88e5'], rl: ['Red litmus paper', p => p > 7 ? '#1e88e5' : '#e53935'], ph: ['Phenolphthalein', p => p >= 8.3 ? '#e91e63' : '#f5f5f5'], mo: ['Methyl orange', p => p < 3.5 ? '#e53935' : p < 4.5 ? '#fb8c00' : '#fdd835'], ui: ['Universal indicator', p => `hsl(${Math.max(0, Math.min(280, (p - 1) * 21.5))} 75% 52%)`] };
    let s = 0, i = 'ui';
    body.innerHTML = `<div class="calc"><label class="cf">Solution<select id="ils" style="min-height:44px;border-radius:10px;border:1px solid var(--line);padding:4px 8px;background:var(--bg)">${S.map((x, k) => `<option value="${k}">${x[0]}</option>`).join('')}</select></label><label class="cf">Indicator<select id="ili" style="min-height:44px;border-radius:10px;border:1px solid var(--line);padding:4px 8px;background:var(--bg)">${Object.keys(I).map(k => `<option value="${k}"${k === i ? ' selected' : ''}>${I[k][0]}</option>`).join('')}</select></label></div><div class="simrow"><div class="il"></div><div class="readout ro" aria-live="polite"></div></div>`;
    const draw = () => { const p = S[s][1], c = I[i][1](p), paper = i === 'bl' || i === 'rl';
      H.$('.il', body).innerHTML = `<svg viewBox="0 0 220 220" role="img" aria-label="${S[s][0]} with ${I[i][0]}"><path d="M70 20h80v150a40 40 0 0 1-80 0z" fill="none" stroke="#78909c" stroke-width="4"/><path d="M72 80h76v90a38 38 0 0 1-76 0z" fill="${paper ? '#e3f2fd' : c}" opacity=".9"/>${paper ? `<rect x="100" y="40" width="18" height="110" fill="${c}" stroke="#555"/>` : ''}</svg>`;
      H.$('.ro', body).innerHTML = `<p><b>${S[s][0]}</b>: pH about ${p}</p><p>${p < 7 ? 'Acidic' : p > 7 ? 'Basic' : 'Neutral'}</p><p>${I[i][0]}: <b>${i === 'ui' ? (p < 3 ? 'red' : p < 5 ? 'orange' : p < 7 ? 'yellow' : p === 7 ? 'green' : p < 11 ? 'blue' : 'purple') : i === 'ph' ? (p >= 8.3 ? 'pink' : 'colourless') : i === 'mo' ? (p < 3.5 ? 'red' : p < 4.5 ? 'orange' : 'yellow') : i === 'bl' ? (p < 7 ? 'turns red' : 'stays blue') : (p > 7 ? 'turns blue' : 'stays red')}</b></p>`; };
    body.addEventListener('change', e => { if (e.target.id === 'ils') s = +e.target.value; if (e.target.id === 'ili') i = e.target.value; draw(); }); draw();
  }
};
IX.phScale = {
  title: 'The pH scale', code: ['C10.1'], goal: 'Tap a substance to see where it sits on the pH scale.',
  notice: 'Our stomach is more acidic than lemon juice; blood is very slightly basic and is kept between pH 7.35 and 7.45.',
  alt: '<p>Approximate pH: stomach acid 1.5–2, lemon juice 2.2, vinegar 2.9, soda drink 3.5, black coffee 5, normal rain 5.6, milk 6.6, pure water 7, blood 7.4, sea water 8.1, baking soda 8.3, milk of magnesia 10.5, limewater 12.4, caustic soda solution 14.</p>',
  init(body) {
    const S = [['Stomach acid', 1.5], ['Lemon juice', 2.2], ['Vinegar', 2.9], ['Soda drink', 3.5], ['Black coffee', 5], ['Normal rain', 5.6], ['Milk', 6.6], ['Pure water', 7], ['Blood', 7.4], ['Sea water', 8.1], ['Baking soda', 8.3], ['Milk of magnesia', 10.5], ['Limewater', 12.4], ['Caustic soda', 14]];
    body.innerHTML = `<svg viewBox="0 0 560 90" role="img" aria-label="pH scale from 0 to 14"><defs><linearGradient id="phg">${Array.from({ length: 15 }, (_, k) => `<stop offset="${k / 14}" stop-color="hsl(${Math.min(280, Math.max(0, (k - 1) * 21.5))} 75% 52%)"/>`).join('')}</linearGradient></defs><rect x="20" y="20" width="520" height="30" rx="6" fill="url(#phg)"/>${Array.from({ length: 15 }, (_, k) => `<text x="${20 + k * 520 / 14}" y="70" text-anchor="middle" font-size="12" fill="var(--ink)">${k}</text>`).join('')}<text x="20" y="88" font-size="12" fill="var(--mut)">acidic</text><text x="280" y="88" text-anchor="middle" font-size="12" fill="var(--mut)">neutral</text><text x="540" y="88" text-anchor="end" font-size="12" fill="var(--mut)">basic</text><polygon class="mk" points="0,0 -8,-12 8,-12" fill="var(--ink)" transform="translate(280 18)"/></svg><div class="tog">${S.map((s, k) => `<button data-s="${k}">${s[0]}</button>`).join('')}</div><div class="info" aria-live="polite">Tap a substance.</div>`;
    body.addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; const s = S[+b.dataset.s]; H.$$('[data-s]', body).forEach(x => x.setAttribute('aria-pressed', String(x === b))); H.$('.mk', body).setAttribute('transform', `translate(${20 + s[1] * 520 / 14} 18)`); H.$('.info', body).innerHTML = `<p style="margin:0"><b>${s[0]}</b>: pH about ${s[1]}, ${s[1] < 7 ? 'acidic' : s[1] > 7 ? 'basic' : 'neutral'}.</p>`; });
  }
};
IX.acidRainSteps = {
  title: 'How acid rain forms', code: ['C10.2'], activity: ['C10-A3'], assess: ['C10-S3'], goal: 'Follow acid rain from the chimney to the forest.',
  notice: 'Acid rain can fall hundreds of kilometres from where the pollution was made.',
  alt: '<ol><li>Coal, diesel and petrol burn, releasing SO₂ and nitrogen oxides.</li><li>Wind carries the gases far.</li><li>They react with oxygen and water vapour in clouds to make sulphuric and nitric acid.</li><li>Acid rain falls (pH below 5.6).</li><li>It harms trees, lakes, soil and stone buildings.</li></ol>',
  init(body) {
    const vis = i => `<svg viewBox="0 0 400 220" role="img" aria-label="Factory, cloud and forest"><rect width="400" height="220" fill="#e3f2fd"/><rect y="180" width="400" height="40" fill="#8d6e63"/><rect x="20" y="110" width="60" height="70" fill="#607d8b"/><rect x="50" y="70" width="14" height="40" fill="#455a64"/>${i >= 0 ? '<circle cx="60" cy="55" r="14" fill="#9e9e9e"/><circle cx="80" cy="45" r="12" fill="#bdbdbd"/>' : ''}${i >= 1 ? '<path d="M95 45H200" stroke="#9e9e9e" stroke-width="4" stroke-dasharray="8 6"/>' : ''}${i >= 2 ? '<ellipse cx="260" cy="45" rx="70" ry="26" fill="#90a4ae"/><text x="260" y="50" text-anchor="middle" font-size="12" fill="#fff">H₂SO₄ + HNO₃</text>' : ''}${i >= 3 ? [230, 250, 270, 290, 310].map(x => `<path d="M${x} 75l-6 30" stroke="#1e88e5" stroke-width="3"/>`).join('') : ''}${[300, 340, 370].map(x => `<path d="M${x} 180v-30" stroke="#5d4037" stroke-width="5"/><circle cx="${x}" cy="140" r="16" fill="${i >= 4 ? '#a1887f' : '#43a047'}"/>`).join('')}</svg>`;
    H.stepIx(body, [
      { title: 'Burning fuels', text: 'Factories, brick kilns, power plants and vehicles burn coal, diesel and petrol, releasing **sulphur dioxide (SO₂)** and **nitrogen oxides**.' },
      { title: 'Carried by wind', text: 'The gases rise and are carried far by the wind.' },
      { title: 'Acids form in clouds', text: 'They react with oxygen and water to make **sulphuric acid** and **nitric acid**.' },
      { title: 'Acid rain falls', text: 'Rain, snow or fog falls with pH below 5.6.' },
      { title: 'Damage', text: 'Leaves are damaged, lakes become acidic, soil loses nutrients and marble and limestone wear away.' }], { vis });
  }
};
IX.latherTest = {
  title: 'Soap lather test', code: ['C10.3'], activity: ['C10-A4'], assess: ['C10-S4'], goal: 'Shake each water sample with soap, then try boiling and washing soda.',
  notice: 'Boiling softens only temporary hardness; washing soda softens both kinds.',
  alt: '<p>Rainwater: lots of lather (soft). Spring water with calcium bicarbonate: little lather and scum; after boiling, good lather. Well water with calcium sulphate: little lather; boiling does not help; washing soda gives good lather.</p>',
  init(body) {
    const W = [['Rainwater', 'soft'], ['Spring water (calcium bicarbonate)', 'temp'], ['Deep well water (calcium sulphate)', 'perm']];
    let w = 0, t = 'none';
    body.innerHTML = `<div class="tog">${W.map((x, k) => `<button data-w="${k}">${x[0]}</button>`).join('')}</div><div class="tog"><button data-t="none">No treatment</button><button data-t="boil">Boiled</button><button data-t="soda">Washing soda added</button></div><div class="simrow"><div class="lt"></div><div class="readout ro" aria-live="polite"></div></div>`;
    const draw = () => { const k = W[w][1], soft = k === 'soft' || (k === 'temp' && t !== 'none') || (k === 'perm' && t === 'soda'), foam = soft ? 70 : 10;
      H.$('.lt', body).innerHTML = `<svg viewBox="0 0 200 240" role="img" aria-label="${soft ? 'Lots of lather' : 'Little lather and scum'}"><rect x="60" y="20" width="80" height="200" rx="10" fill="none" stroke="#78909c" stroke-width="4"/><rect x="63" y="${200 - 90}" width="74" height="108" fill="#bbdefb"/><rect x="63" y="${110 - foam}" width="74" height="${foam}" fill="#fff" stroke="#ddd"/>${Array.from({ length: soft ? 14 : 3 }, (_, i) => `<circle cx="${70 + (i * 23) % 60}" cy="${110 - foam + 8 + (i * 17) % Math.max(8, foam - 10)}" r="6" fill="#fff" stroke="#cfd8dc"/>`).join('')}${soft ? '' : '<path d="M66 150q20 6 40 0t30 4" stroke="#bdbdbd" stroke-width="5" fill="none"/>'}</svg>`;
      H.$('.ro', body).innerHTML = `<p><b>${W[w][0]}</b>, ${t === 'none' ? 'untreated' : t === 'boil' ? 'after boiling' : 'with washing soda'}</p><p>${soft ? 'Plenty of lather: the water is soft.' : 'Little lather and a white scum: the water is hard.'}</p><p>${k === 'temp' ? 'Temporary hardness: removed by boiling or washing soda.' : k === 'perm' ? 'Permanent hardness: boiling does not remove it; washing soda does.' : 'Rainwater has no dissolved calcium or magnesium salts.'}</p>`;
      H.$$('[data-w]', body).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.w === w))); H.$$('[data-t]', body).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.t === t))); };
    body.addEventListener('click', e => { const a = e.target.closest('[data-w]'), b = e.target.closest('[data-t]'); if (a) w = +a.dataset.w; if (b) t = b.dataset.t; if (a || b) draw(); }); draw();
  }
};
IX.alloySort = {
  title: 'Which alloy?', code: ['C10.4'], activity: ['C10-A5'], assess: ['C10-S5'], goal: 'Sort each object or recipe into steel, stainless steel, brass or bronze.',
  notice: 'Copper alloys are brass (with zinc) and bronze (with tin); iron alloys are steel and stainless steel.',
  alt: '<ul><li>Steel: iron and carbon; building rods; rails.</li><li>Stainless steel: iron with chromium and nickel; cooking pots; surgical tools.</li><li>Brass: copper and zinc; karuwa; door handles.</li><li>Bronze: copper and tin; temple bells; medals.</li></ul>',
  init(body) { H.sorter(body, { bins: [{ id: 'st', label: 'Steel' }, { id: 'ss', label: 'Stainless steel' }, { id: 'br', label: 'Brass' }, { id: 'bz', label: 'Bronze' }], items: [
    { id: '1', text: 'Iron + a little carbon', bin: 'st' }, { id: '2', text: 'Rods in concrete buildings', bin: 'st' }, { id: '3', text: 'Iron + chromium + nickel', bin: 'ss' }, { id: '4', text: 'Pressure cooker and plates', bin: 'ss' },
    { id: '5', text: 'Copper + zinc', bin: 'br' }, { id: '6', text: 'Karuwa (water jug)', bin: 'br' }, { id: '7', text: 'Copper + tin', bin: 'bz' }, { id: '8', text: 'Temple bell', bin: 'bz' }] }); }
};
