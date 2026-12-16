/* =====================================================================
   MODULE 9 interactives
   ===================================================================== */
H.sub = s => String(s).replace(/(\d+)/g, d => d.split('').map(c => '₀₁₂₃₄₅₆₇₈₉'[+c]).join(''));
H.bohrSVG = (z, size = 300) => {
  const sh = H.shells(z), c = size / 2, gap = size / 2 / (sh.length + 1.4);
  let s = `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Shell diagram of ${H.EL[z][1]}: ${sh.join(', ')}"><circle cx="${c}" cy="${c}" r="${gap * 0.9}" fill="#ef9a9a" stroke="#c62828"/><text x="${c}" y="${c - 3}" text-anchor="middle" font-size="${gap * 0.42}" font-weight="700" fill="#b71c1c">${z}p</text><text x="${c}" y="${c + gap * 0.42}" text-anchor="middle" font-size="${gap * 0.36}" fill="#555">${Math.round(H.EL[z][2]) - z}n</text>`;
  sh.forEach((n, i) => { const r = gap * (i + 1.4); s += `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="var(--mut)" stroke-dasharray="4 4"/>`; for (let k = 0; k < n; k++) { const a = 2 * Math.PI * k / n - Math.PI / 2; s += `<circle cx="${(c + r * Math.cos(a)).toFixed(1)}" cy="${(c + r * Math.sin(a)).toFixed(1)}" r="${Math.max(4, gap * 0.16)}" fill="${i === sh.length - 1 ? 'var(--acc)' : '#1e88e5'}"/>`; } });
  return s + '</svg>';
};
IX.atomBuilder = {
  title: 'Build an atom (atomic number 1 to 20)', code: ['C9.1', 'C9.2'], activity: ['C9-A1', 'C9-A2'], assess: ['C9-S1', 'C9-S2'], goal: 'Choose an element and see its protons, neutrons, shells, valence electrons and valency.',
  notice: 'The outer-shell electrons (orange) decide the valency, so elements in the same group behave alike.',
  alt: '<p>For each element from hydrogen to calcium the diagram shows the nucleus with protons and neutrons and the electrons in K, L, M and N shells, following 2, 8, 8, 2. For example, sodium: 11 protons, 12 neutrons, 2, 8, 1, valency 1.</p>',
  init(body) {
    body.innerHTML = `${H.slider('abz', 'Atomic number', 1, 20, 1, 11, '')}<div class="simrow"><div class="ab" style="max-width:340px;margin:auto;width:100%"></div><div class="readout ro" aria-live="polite"></div></div>`;
    H.sliders(body, ['abz'], [''], () => { const z = +H.$('#abz', body).value, e = H.EL[z], sh = H.shells(z), ve = sh[sh.length - 1];
      H.$('#abz-o', body).textContent = `${z} (${e[0]})`; H.$('.ab', body).innerHTML = H.bohrSVG(z, 300);
      H.$('.ro', body).innerHTML = `<p><b>${e[1]} (${e[0]})</b></p><p>Protons ${z} · Electrons ${z} · Neutrons ${Math.round(e[2]) - z}</p><p>Mass number ≈ ${Math.round(e[2])}</p><p>Configuration: <b>${sh.join(', ')}</b> (${['K', 'L', 'M', 'N'].slice(0, sh.length).map((k, i) => k + ' ' + sh[i]).join(', ')})</p><p>Valence electrons: ${ve} → <b>valency ${e[3]}</b> ${e[3] === 0 ? '(full outer shell)' : ve <= 3 || z === 1 ? '(gives electrons)' : ve === 4 ? '(shares electrons)' : '(takes electrons)'}</p><p>Period ${sh.length}</p>`; });
  }
};
IX.atom3D = {
  title: 'An atom in 3D', code: ['C9.1'], tag: '3D', goal: 'Choose an element, then turn its model and watch the electrons move in their shells.',
  notice: 'This is a model: real electrons do not follow neat circles, and the nucleus would be far too small to see at this scale.',
  alt: '<p>A 3D Bohr model: red protons and grey neutrons packed in the nucleus, with electrons (blue, outer shell orange) moving in circular shells around it.</p>',
  init(body) {
    let z = 8, h = null;
    body.innerHTML = `<label class="cf" for="a3z">Element</label><select id="a3z" style="min-height:44px;border-radius:10px;border:1px solid var(--line);padding:4px 8px;background:var(--bg)">${H.EL.slice(1).map((e, i) => `<option value="${i + 1}"${i + 1 === z ? ' selected' : ''}>${i + 1} ${e[1]}</option>`).join('')}</select><div class="a3"></div>`;
    const mount = () => { if (h) h.destroy(); const box = H.$('.a3', body); h = H.scene(box, { camZ: 11, hint: 'Tap Interact to turn the atom and start the electrons.',
      fallback: el => { el.insertAdjacentHTML('beforeend', `<div style="max-width:320px;margin:auto">${H.bohrSVG(z, 300)}</div>`); },
      build(T, root, cam, info) {
        const sh = H.shells(z), n = Math.round(H.EL[z][2]) - z, parts = [];
        for (let i = 0; i < z + n; i++) parts.push(i < z ? 0xe53935 : 0x9e9e9e);
        const N = parts.length, rn = 0.28 * Math.cbrt(N) + 0.2;
        parts.forEach((c, i) => { const t = Math.acos(1 - 2 * (i + 0.5) / N), p = Math.PI * (1 + Math.sqrt(5)) * i, rr = N === 1 ? 0 : rn * Math.cbrt((i + 1) / N);
          const m = new T.Mesh(new T.SphereGeometry(0.26, 18, 12), new T.MeshStandardMaterial({ color: c, roughness: 0.5 })); m.position.set(rr * Math.sin(t) * Math.cos(p), rr * Math.sin(t) * Math.sin(p), rr * Math.cos(t)); m.userData.k = c === 0xe53935 ? 'p' : 'n'; root.add(m); });
        const els = [];
        sh.forEach((k, i) => { const R = 1.6 + i * 1.05, ring = new T.Mesh(new T.TorusGeometry(R, 0.015, 6, 96), new T.MeshBasicMaterial({ color: 0x90a4ae })); const tilt = [0, 0.5, -0.4, 0.9][i]; ring.rotation.x = Math.PI / 2 + tilt; root.add(ring);
          for (let j = 0; j < k; j++) { const e = new T.Mesh(new T.SphereGeometry(0.13, 14, 10), new T.MeshStandardMaterial({ color: i === sh.length - 1 ? 0xff8f00 : 0x1e88e5, emissive: 0x111111 })); e.userData = { k: 'e', R, a: 2 * Math.PI * j / k, tilt, sp: 0.9 / (i + 1), shell: 'KLMN'[i] }; root.add(e); els.push(e); } });
        const place = t => els.forEach(e => { const a = e.userData.a + t * e.userData.sp; const x = e.userData.R * Math.cos(a), y0 = e.userData.R * Math.sin(a); const ph = Math.PI / 2 + e.userData.tilt; e.position.set(x, y0 * Math.cos(ph), y0 * Math.sin(ph)); });
        place(0); root.rotation.x = 0.35;
        info.innerHTML = `<p style="margin:0"><b>${H.EL[z][1]}</b>: ${z} protons, ${n} neutrons, electrons ${sh.join(', ')}.</p>`;
        return { pickables: root.children.filter(o => o.userData && o.userData.k), zMin: 6, zMax: 20, tick: t => place(t / 1000), onPick(o) { const k = o.userData.k; info.innerHTML = `<h4>${k === 'p' ? 'Proton' : k === 'n' ? 'Neutron' : 'Electron in shell ' + o.userData.shell}</h4><p style="margin:0">${k === 'p' ? 'Positive charge, mass 1, in the nucleus.' : k === 'n' ? 'No charge, mass 1, in the nucleus.' : 'Negative charge, almost no mass.'}</p>`; } };
      } }); };
    H.$('#a3z', body).addEventListener('change', e => { z = +e.target.value; mount(); });
    mount(); return { destroy() { if (h) h.destroy(); } };
  }
};
IX.configFill = {
  title: 'Write the configurations', code: ['C9.1'], assess: ['C9-S2'], goal: 'Fill in the number of electrons in each shell.',
  notice: 'Fill K (2), then L (8), then M (8), then N.',
  alt: '<p>Nitrogen 2, 5. Magnesium 2, 8, 2. Phosphorus 2, 8, 5. Argon 2, 8, 8. Potassium 2, 8, 8, 1.</p>',
  init(body) { const row = z => { const s = H.shells(z); return [`${H.EL[z][1]} (${z})`].concat([0, 1, 2, 3].map(i => s[i] != null ? { a: String(s[i]), w: 3 } : '–')); };
    H.fillIx(body, { head: ['Element (Z)', 'K', 'L', 'M', 'N'], rows: [7, 12, 15, 18, 19].map(row) }); }
};
IX.valencyFill = {
  title: 'Find the valency', code: ['C9.2'], activity: ['C9-A3'], assess: ['C9-S3'], goal: 'Work out the valence electrons and valency.',
  notice: 'Valency is the number of valence electrons for 1–4, and 8 minus that number for 5–8.',
  alt: '<p>Lithium 2, 1: 1 valence electron, valency 1. Beryllium 2, 2: valency 2. Nitrogen 2, 5: valency 3. Fluorine 2, 7: valency 1. Silicon 2, 8, 4: valency 4. Neon 2, 8: valency 0.</p>',
  init(body) { H.fillIx(body, { head: ['Element', 'Configuration', 'Valence electrons', 'Valency'], rows: [3, 4, 7, 9, 14, 10].map(z => { const s = H.shells(z); return [H.EL[z][1], s.join(', '), { a: String(s[s.length - 1]), w: 3 }, { a: String(H.EL[z][3]), w: 3 }]; }) }); }
};
IX.periodicTable = {
  title: 'The first 20 elements in the periodic table', code: ['C9.3'], activity: ['C9-A4'], assess: ['C9-S4'], goal: 'Tap an element for its details, and colour the table by type, valency or atomic size.',
  notice: 'Valency rises 1, 2, 3, 4 then falls 3, 2, 1, 0 across each period. Atoms shrink across a period and grow down a group.',
  alt: '<p>Periods 1 to 4, groups 1, 2 and 13 to 18. Period 1: H, He. Period 2: Li Be B C N O F Ne. Period 3: Na Mg Al Si P S Cl Ar. Period 4: K Ca. Metals on the left, metalloids B and Si, non-metals on the right, noble gases in group 18. Calculated atomic radii shrink across a period (Li 167 pm to Ne 38 pm) and grow down a group (Li 167, Na 190, K 243 pm).</p>',
  init(body) {
    const R = [0, 53, 31, 167, 112, 87, 67, 56, 48, 42, 38, 190, 145, 118, 111, 98, 88, 79, 71, 243, 194];
    const pos = z => { if (z === 1) return [1, 1]; if (z === 2) return [1, 18]; const p = z <= 10 ? 2 : z <= 18 ? 3 : 4, i = z - (p === 2 ? 3 : p === 3 ? 11 : 19); return [p, i < 2 ? i + 1 : i + 11]; };
    const col = { m: '#90caf9', d: '#ce93d8', n: '#a5d6a7', g: '#ffcc80' };
    let mode = 'type', sel = 11;
    body.innerHTML = `<div class="tog"><button data-c="type">Metal or non-metal</button><button data-c="val">Valency</button><button data-c="size">Atomic size</button></div><div class="pt"></div><div class="lg legend"></div><div class="info" aria-live="polite"></div>`;
    const draw = () => {
      const cells = []; for (let p = 1; p <= 4; p++) for (let g = 1; g <= 18; g++) { const z = H.EL.findIndex((e, k) => k && pos(k)[0] === p && pos(k)[1] === g); if (z > 0) { const e = H.EL[z]; const bg = mode === 'type' ? col[e[4]] : mode === 'val' ? `hsl(${210 - e[3] * 40} 70% ${85 - e[3] * 8}%)` : `hsl(30 80% ${92 - R[z] / 4}%)`; cells.push(`<button data-z="${z}" aria-pressed="${z === sel}" style="background:${bg};color:#111" ><small>${z}</small>${e[0]}<span class="vh"> ${e[1]}</span>${mode === 'val' ? `<small>v${e[3]}</small>` : mode === 'size' ? `<small>${R[z]}</small>` : ''}</button>`); } else cells.push('<span class="gap"></span>'); }
      H.$('.pt', body).innerHTML = `<div class="ptable" role="group" aria-label="Periodic table, periods 1 to 4">${cells.join('')}</div>`;
      H.$('.lg', body).innerHTML = mode === 'type' ? '<span><i style="background:#90caf9"></i>Metal</span><span><i style="background:#ce93d8"></i>Metalloid</span><span><i style="background:#a5d6a7"></i>Non-metal</span><span><i style="background:#ffcc80"></i>Noble gas</span>' : mode === 'val' ? '<span>Darker = higher valency (v = valency)</span>' : '<span>Darker = larger atom (calculated radius in picometres)</span>';
      const e = H.EL[sel], p = pos(sel), sh = H.shells(sel);
      H.$('.info', body).innerHTML = `<h4>${e[1]} (${e[0]}), atomic number ${sel}</h4><p style="margin:0">Period ${p[0]}, group ${p[1]} · ${sh.join(', ')} · valency ${e[3]} · atomic weight ${e[2]} · ${({ m: 'metal', d: 'metalloid', n: 'non-metal', g: 'noble gas' })[e[4]]} · radius about ${R[sel]} pm</p>`;
      H.$$('[data-c]', body).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.c === mode)));
    };
    body.addEventListener('click', e => { const c = e.target.closest('[data-c]'), z = e.target.closest('[data-z]'); if (c) mode = c.dataset.c; if (z) sel = +z.dataset.z; if (c || z) draw(); });
    draw();
  }
};
IX.trendCheck = {
  title: 'Spot the trend', code: ['C9.3'], goal: 'Use the periodic trends to answer each question.',
  notice: 'More shells means a bigger atom; more protons in the same shells means a smaller one.',
  alt: '<ul><li>Larger atom: K rather than Na.</li><li>Smaller atom: Cl rather than Na.</li><li>More metallic: Na rather than Al.</li><li>Same valency as sodium: potassium.</li></ul>',
  init(body) { H.checkIx(body, [
    { q: 'Which atom is larger: sodium or potassium?', options: ['Sodium', 'Potassium'], answer: 1, why: 'Potassium has one more shell.' },
    { q: 'Which atom is smaller: sodium or chlorine?', options: ['Sodium', 'Chlorine'], answer: 1, why: 'Both have 3 shells, but chlorine has 17 protons pulling them in.' },
    { q: 'Which is more metallic: sodium or aluminium?', options: ['Sodium', 'Aluminium'], answer: 0, why: 'Metallic character falls across a period.' },
    { q: 'Which element has the same valency as sodium?', options: ['Magnesium', 'Potassium', 'Chlorine'], answer: 1, why: 'Both are in group 1 with one valence electron.' }]); }
};
IX.formulaBuilder = {
  title: 'Criss-cross formula builder', code: ['C9.4'], activity: ['C9-A5'], assess: ['C9-S5'], goal: 'Choose a positive part and a negative part and see the formula built step by step.',
  notice: 'The valency of each part becomes the number of the other part; then simplify.',
  alt: '<p>Examples: Na (1) and Cl (1) give NaCl. Ca (2) and Cl (1) give CaCl₂. Al (3) and O (2) give Al₂O₃. Ca (2) and O (2) give Ca₂O₂, simplified to CaO. Ca (2) and OH (1) give Ca(OH)₂. NH₄ (1) and SO₄ (2) give (NH₄)₂SO₄.</p>',
  init(body) {
    const P = [['Na', 1, 'Sodium'], ['K', 1, 'Potassium'], ['H', 1, 'Hydrogen'], ['NH4', 1, 'Ammonium'], ['Mg', 2, 'Magnesium'], ['Ca', 2, 'Calcium'], ['Zn', 2, 'Zinc'], ['Al', 3, 'Aluminium']], N = [['Cl', 1, 'chloride'], ['OH', 1, 'hydroxide'], ['NO3', 1, 'nitrate'], ['O', 2, 'oxide'], ['S', 2, 'sulphide'], ['CO3', 2, 'carbonate'], ['SO4', 2, 'sulphate'], ['PO4', 3, 'phosphate']];
    let a = 5, b = 3;
    const sel = (id, L, v) => `<select id="${id}" style="min-height:44px;border-radius:10px;border:1px solid var(--line);padding:4px 8px;background:var(--bg)">${L.map((x, i) => `<option value="${i}"${i === v ? ' selected' : ''}>${H.sub(x[0])} (valency ${x[1]})</option>`).join('')}</select>`;
    body.innerHTML = `<div class="calc"><label class="cf">Positive part ${sel('fbp', P, a)}</label><label class="cf">Negative part ${sel('fbn', N, b)}</label></div><div class="calc-out" aria-live="polite"></div>`;
    const gcd = (x, y) => y ? gcd(y, x % y) : x;
    const part = (s, n) => n === 1 ? H.sub(s) : (s.length > 2 || /\d/.test(s) || /[A-Z].*[A-Z]/.test(s) ? `(${H.sub(s)})${H.sub(n)}` : H.sub(s) + H.sub(n));
    const draw = () => { const p = P[a], n = N[b], g = gcd(p[1], n[1]), x = n[1] / g, y = p[1] / g;
      H.$('.calc-out', body).innerHTML = `<p>1. Symbols: ${H.sub(p[0])} and ${H.sub(n[0])}</p><p>2. Valencies: ${p[1]} and ${n[1]}</p><p>3. Cross over: ${H.sub(p[0])}<sub>${n[1]}</sub>${H.sub(n[0])}<sub>${p[1]}</sub></p><p>4. ${g > 1 ? `Divide by ${g}` : 'No common factor'}; drop any 1</p><p><b style="font-size:1.4em">${part(p[0], x)}${part(n[0], y)}</b> · ${p[2]} ${n[2]}</p>`; };
    body.addEventListener('change', e => { if (e.target.id === 'fbp') a = +e.target.value; if (e.target.id === 'fbn') b = +e.target.value; draw(); }); draw();
  }
};
H.MASS = { H: 1, He: 4, Li: 7, Be: 9, B: 11, C: 12, N: 14, O: 16, F: 19, Ne: 20, Na: 23, Mg: 24, Al: 27, Si: 28, P: 31, S: 32, Cl: 35.5, Ar: 40, K: 39, Ca: 40, Fe: 56, Cu: 63.5, Zn: 65, Ag: 108, Ba: 137, Pb: 207, Mn: 55, Br: 80, I: 127, Sn: 119 };
H.parseFormula = f => { f = String(f).replace(/[₀-₉]/g, d => '0123456789'['₀₁₂₃₄₅₆₇₈₉'.indexOf(d)]).replace(/\s/g, ''); let i = 0;
  const group = () => { const c = {}; while (i < f.length && f[i] !== ')') { let sub; if (f[i] === '(') { i++; sub = group(); if (f[i] !== ')') throw new Error('bracket'); i++; } else { const m = f.slice(i).match(/^[A-Z][a-z]?/); if (!m) throw new Error('symbol'); i += m[0].length; if (!(m[0] in H.MASS)) throw new Error('unknown ' + m[0]); sub = { [m[0]]: 1 }; } const d = f.slice(i).match(/^\d+/); const k = d ? +d[0] : 1; if (d) i += d[0].length; for (const s in sub) c[s] = (c[s] || 0) + sub[s] * k; } return c; };
  const r = group(); if (i !== f.length) throw new Error('extra'); return r; };
IX.massCalc = {
  title: 'Molecular weight calculator', code: ['C9.5'], activity: ['C9-A6'], assess: ['C9-S6'], goal: 'Type a formula to see its molecular weight worked out.',
  notice: 'Multiply each atomic weight by how many of that atom there are, including atoms inside brackets.',
  alt: '<p>Examples: H₂O = 2 × 1 + 16 = 18; CO₂ = 44; CaCO₃ = 100; H₂SO₄ = 98; Ca(OH)₂ = 74; Al₂(SO₄)₃ = 342.</p>',
  init(body) {
    body.innerHTML = `<label class="cf" for="mcf">Formula (for example H2SO4 or Ca(OH)2)</label><input id="mcf" value="CaCO3" autocomplete="off" spellcheck="false" style="width:100%;min-height:44px;border:1px solid var(--line);border-radius:10px;padding:6px 10px;font:600 1.1em ui-monospace,monospace"><div class="tog">${['H2O', 'CO2', 'NaCl', 'H2SO4', 'Ca(OH)2', 'Al2(SO4)3'].map(x => `<button data-f="${x}">${H.sub(x)}</button>`).join('')}</div><div class="calc-out" aria-live="polite"></div>`;
    const run = () => { const v = H.$('#mcf', body).value; try { const c = H.parseFormula(v); const ks = Object.keys(c); if (!ks.length) throw new Error('empty'); const tot = ks.reduce((s, k) => s + H.MASS[k] * c[k], 0);
      H.$('.calc-out', body).innerHTML = `<p><b>${H.sub(v)}</b></p>${ks.map(k => `<p>${k}: ${c[k]} × ${H.MASS[k]} = ${H.n(c[k] * H.MASS[k], 1)}</p>`).join('')}<p><b>Molecular weight = ${H.n(tot, 1)}</b></p>`; }
      catch (e) { H.$('.calc-out', body).innerHTML = `<p>Check the formula: use capital letters for each element (Ca, not ca)${/unknown/.test(e.message) ? '; ' + e.message.replace('unknown ', '') + ' is not in this list' : ''}.</p>`; } };
    H.$('#mcf', body).addEventListener('input', run);
    body.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) { H.$('#mcf', body).value = b.dataset.f; run(); } }); run();
  }
};
IX.balancer = {
  title: 'Balance the equation', code: ['C9.6'], activity: ['C9-A7'], assess: ['C9-S7'], goal: 'Change the coefficients until every atom is balanced.',
  notice: 'Only the big numbers in front change; the formulas stay the same.',
  alt: '<ul><li>2H₂ + O₂ → 2H₂O</li><li>2Mg + O₂ → 2MgO</li><li>N₂ + 3H₂ → 2NH₃</li><li>CH₄ + 2O₂ → CO₂ + 2H₂O</li><li>2Na + Cl₂ → 2NaCl</li><li>Zn + 2HCl → ZnCl₂ + H₂</li><li>4Fe + 3O₂ → 2Fe₂O₃</li></ul>',
  init(body) {
    const E = [['hydrogen + oxygen → water', ['H2', 'O2'], ['H2O']], ['magnesium + oxygen → magnesium oxide', ['Mg', 'O2'], ['MgO']], ['nitrogen + hydrogen → ammonia', ['N2', 'H2'], ['NH3']], ['methane + oxygen → carbon dioxide + water', ['CH4', 'O2'], ['CO2', 'H2O']], ['sodium + chlorine → sodium chloride', ['Na', 'Cl2'], ['NaCl']], ['zinc + hydrochloric acid → zinc chloride + hydrogen', ['Zn', 'HCl'], ['ZnCl2', 'H2']], ['iron + oxygen → iron(III) oxide', ['Fe', 'O2'], ['Fe2O3']]];
    let k = 0, co = [];
    body.innerHTML = `<label class="cf" for="beq">Reaction</label><select id="beq" style="min-height:44px;border-radius:10px;border:1px solid var(--line);padding:4px 8px;background:var(--bg);max-width:100%">${E.map((e, i) => `<option value="${i}">${e[0]}</option>`).join('')}</select><div class="bq"></div>`;
    const reset = () => { co = E[k][1].concat(E[k][2]).map(() => 1); draw(); };
    const draw = () => { const e = E[k], all = e[1].concat(e[2]), nL = e[1].length;
      const cnt = side => { const c = {}; all.forEach((f, i) => { if ((i < nL) !== side) return; const p = H.parseFormula(f); for (const s in p) c[s] = (c[s] || 0) + p[s] * co[i]; }); return c; };
      const L = cnt(true), Rr = cnt(false), els = [...new Set(Object.keys(L).concat(Object.keys(Rr)))], ok = els.every(s => L[s] === Rr[s]);
      H.$('.bq', body).innerHTML = `<div class="eq" style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:1.25em;margin:10px 0">${all.map((f, i) => `${i === nL ? '<span aria-hidden="true">→</span>' : i ? '<span aria-hidden="true">+</span>' : ''}<span style="display:inline-flex;align-items:center;gap:4px"><button class="btn sm" data-d="${i}" data-v="-1" aria-label="Decrease ${f}">−</button><b>${co[i] > 1 ? co[i] : ''}${H.sub(f)}</b><button class="btn sm" data-d="${i}" data-v="1" aria-label="Increase ${f}">+</button></span>`).join('')}</div>
        <div class="tbl"><table><caption class="vh">Atom count</caption><thead><tr><th>Atom</th><th>Left</th><th>Right</th></tr></thead><tbody>${els.map(s => `<tr><td>${s}</td><td>${L[s] || 0}</td><td>${Rr[s] || 0}</td></tr>`).join('')}</tbody></table></div>
        <div class="fb ${ok ? 'ok' : 'no'}" aria-live="polite">${ok ? 'Correct. The equation is balanced.' : 'Not balanced yet.'}</div><div class="ctl"><button class="btn" data-r>Reset</button></div>`; };
    body.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { const i = +b.dataset.d; co[i] = Math.max(1, Math.min(9, co[i] + +b.dataset.v)); draw(); } if (e.target.closest('[data-r]')) reset(); });
    H.$('#beq', body).addEventListener('change', e => { k = +e.target.value; reset(); }); reset();
  }
};
