/* =====================================================================
   MODULE 7 interactives
   ===================================================================== */
IX.conductRace = {
  title: 'Conduction race', code: ['C7.1.1'], activity: ['C7-A1'], assess: ['C7-S1'], goal: 'Heat one end of rods of different materials and see which wax bead, 10 cm away, melts first.',
  notice: 'Copper wins by far; glass and wood take so long that the bead never falls in a lesson. That is why metals are used for pots and wood for handles.',
  alt: '<p>Approximate times for heat to reach a wax bead 10 cm along a rod, from thermal diffusivity: copper about 15 s, aluminium about 17 s, iron about 1 min, stainless steel about 6 min, glass over an hour, wood several hours.</p>',
  init(body) {
    const M = [['Copper', 111, '#c56a3a'], ['Aluminium', 97, '#9fb4c7'], ['Iron', 23, '#6d6d6d'], ['Stainless steel', 4, '#b0bec5'], ['Glass', 0.34, '#b3e5fc'], ['Wood', 0.08, '#a1887f']];
    const T = M.map(m => 0.15 * 0.01 / (m[1] * 1e-6));
    let t = 0, raf = 0, last = 0, running = false;
    body.innerHTML = `<div class="cr"></div><div class="ctl"><button class="btn pri" data-r="go">Heat the rods</button><button class="btn" data-r="reset">Reset</button></div><div class="readout ro" aria-live="polite"></div><p class="chartsrc">Times are estimates from each material’s thermal diffusivity; real results depend on rod thickness and flame.</p>`;
    const fmt = s => s < 90 ? Math.round(s) + ' s' : s < 5400 ? Math.round(s / 60) + ' min' : H.n(s / 3600, 1) + ' h';
    const draw = () => {
      H.$('.cr', body).innerHTML = `<svg viewBox="0 0 520 ${M.length * 44 + 20}" role="img" aria-label="Six rods heated at the left end">${M.map((m, i) => { const y = 24 + i * 44, done = t >= T[i], glow = Math.min(1, t / T[i]); return `<text x="0" y="${y + 5}" font-size="13" fill="var(--ink)">${m[0]}</text><rect x="120" y="${y - 6}" width="320" height="12" rx="4" fill="${m[2]}"/><rect x="120" y="${y - 6}" width="${320 * glow}" height="12" rx="4" fill="#ff7043" opacity=".45"/><circle cx="${done ? 430 : 430}" cy="${done ? y + 26 : y + 12}" r="7" fill="#fff8e1" stroke="#c9a227" opacity="${done ? 0.4 : 1}"/>${done ? `<text x="452" y="${y + 5}" font-size="12" font-weight="700" fill="var(--ok)">${fmt(T[i])}</text>` : ''}`; }).join('')}<path d="M108 10v${M.length * 44}" stroke="#ff7043" stroke-width="6" stroke-dasharray="4 6"/></svg>`;
      H.$('.ro', body).textContent = `Time since heating started: ${fmt(t)}. ${M.filter((m, i) => t >= T[i]).map(m => m[0]).join(', ') || 'No wax has melted yet.'}`;
    };
    const step = ts => { if (!running) return; const dt = last ? (ts - last) / 1000 : 0; last = ts; t += dt * Math.max(2, t / 3); if (t > T[3] * 1.05) { running = false; } draw(); if (running) raf = requestAnimationFrame(step); };
    body.addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (!b) return; if (b.dataset.r === 'go') { running = true; last = 0; raf = requestAnimationFrame(step); } else { running = false; cancelAnimationFrame(raf); t = 0; draw(); } });
    draw(); return { destroy() { running = false; cancelAnimationFrame(raf); } };
  }
};
IX.seaBreeze = {
  title: 'Sea breeze and land breeze', code: ['C7.1.2'], activity: ['C7-A2'], assess: ['C7-S2'], goal: 'Switch between day and night and watch the convection current change direction.',
  notice: 'Land heats and cools faster than water, so the wind blows from sea to land by day and from land to sea at night.',
  alt: '<p>Day: land warmer, air rises over land, cool air flows from sea to land near the ground (sea breeze). Night: land cooler, air rises over the warmer sea, air flows from land to sea (land breeze). The same idea makes valley winds blow up Nepal’s valleys by day and down at night.</p>',
  init(body) {
    let day = true;
    body.innerHTML = `<div class="tog"><button data-t="1">Day</button><button data-t="0">Night</button></div><div class="sb"></div><div class="info" aria-live="polite"></div><style>.flow{stroke-dasharray:10 8;animation:sbf 1.2s linear infinite}@keyframes sbf{to{stroke-dashoffset:-36}}</style>`;
    const draw = () => {
      const p = day ? 'M120 200C120 120 120 90 160 80H360C400 80 400 120 400 140M400 150C400 200 380 205 340 205H180' : 'M400 200C400 120 400 90 360 80H160C120 80 120 120 120 140M120 150C120 200 140 205 180 205H340';
      H.$('.sb', body).innerHTML = `<svg viewBox="0 0 520 260" role="img" aria-label="${day ? 'Daytime sea breeze' : 'Night-time land breeze'}"><rect width="520" height="260" fill="${day ? '#e3f2fd' : '#1a2340'}"/>${day ? '<circle cx="470" cy="40" r="22" fill="#ffca28"/>' : '<circle cx="470" cy="40" r="16" fill="#eceff1"/>'}<rect y="210" width="260" height="50" fill="#8d6e63"/><rect x="260" y="215" width="260" height="45" fill="#1e88e5"/><text x="130" y="240" text-anchor="middle" font-size="15" fill="#fff" font-weight="700">LAND ${day ? '(warmer)' : '(cooler)'}</text><text x="390" y="243" text-anchor="middle" font-size="15" fill="#fff" font-weight="700">SEA ${day ? '(cooler)' : '(warmer)'}</text><path class="flow" d="${p}" fill="none" stroke="${day ? '#e65100' : '#ffb74d'}" stroke-width="5"/></svg>`;
      H.$('.info', body).innerHTML = day ? '<h4>Sea breeze (day)</h4><p style="margin:0">Land heats up faster. Air over it warms, expands and rises; cooler air from the sea flows in along the ground to replace it.</p>' : '<h4>Land breeze (night)</h4><p style="margin:0">Land cools faster. Air over the warmer sea rises; cooler air from the land flows out to sea.</p>';
      H.$$('[data-t]', body).forEach(b => b.setAttribute('aria-pressed', String(!!+b.dataset.t === day)));
    };
    body.addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) { day = !!+b.dataset.t; draw(); } }); draw();
  }
};
IX.colourCans = {
  title: 'Which can heats up fastest?', code: ['C7.1.3', 'C7.1.4'], activity: ['C7-A3'], assess: ['C7-S3'], goal: 'Put three cans of water in sunshine and compare their temperatures over 30 minutes.',
  notice: 'The dull black can absorbs the most sunlight and gets hottest; the shiny can reflects most and stays coolest.',
  alt: '<p>Model of three cans of water in strong sunlight, starting at 25 °C. After 30 minutes: dull black about 41 °C, white about 30 °C, shiny silver about 27 °C. In the cooling test, a dull black can of hot water cools faster than a shiny one because it also radiates heat better.</p>',
  init(body) {
    let mode = 'heat';
    const C = [['Dull black', 0.95, '#212121', 0.95], ['White', 0.25, '#f5f5f5', 0.9], ['Shiny silver', 0.1, '#cfd8dc', 0.05]];
    body.innerHTML = `<div class="tog"><button data-m="heat">Heating in sunshine</button><button data-m="cool">Cooling hot water in shade</button></div><div class="simrow"><div class="cc"></div><div class="readout ro" aria-live="polite"></div></div><p class="chartsrc">Simplified model for learning.</p>`;
    const draw = () => {
      const S = (mode === 'heat' ? C : [C[0], C[2]]).map(c => { const pts = []; let T = mode === 'heat' ? 25 : 80; for (let m = 0; m <= 30; m++) { pts.push([m, T]); T += mode === 'heat' ? 0.75 * c[1] - 0.02 * (T - 25) : -(0.012 + 0.028 * c[3]) * (T - 25); } return { pts, c: c[0] === 'White' ? '#90a4ae' : c[0] === 'Shiny silver' ? '#26a69a' : '#212121', name: c[0] }; });
      H.$('.cc', body).innerHTML = `<div class="legend">${S.map(s => `<span><i style="background:${s.c}"></i>${s.name}</span>`).join('')}</div>` + H.lineChart(S, { label: 'Temperature over 30 minutes', xl: 'Time (minutes)', yl: 'Temperature (°C)', xmin: 0, xmax: 30, ymin: mode === 'heat' ? 20 : 20, ymax: mode === 'heat' ? 50 : 85, xticks: [0, 10, 20, 30], yticks: mode === 'heat' ? [20, 30, 40, 50] : [20, 40, 60, 80] });
      H.$('.ro', body).innerHTML = S.map(s => `<p>${s.name}: <b>${H.n(s.pts[30][1], 1)} °C</b> after 30 min</p>`).join('') + `<p>${mode === 'heat' ? 'Dark, dull surfaces are good absorbers.' : 'Dull black surfaces are good emitters too; shiny surfaces keep heat in.'}</p>`;
      H.$$('[data-m]', body).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.m === mode)));
    };
    body.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (b) { mode = b.dataset.m; draw(); } }); draw();
  }
};
IX.waveSim = {
  title: 'Make a wave', code: ['C7.1.4'], activity: ['C7-A4'], goal: 'Change frequency and amplitude, and switch between transverse and longitudinal waves.',
  notice: 'At a fixed wave speed, raising the frequency shortens the wavelength (v = f × λ). The particles (dots) only vibrate in place; the wave moves on.',
  alt: '<p>A row of particles. In a transverse wave they move up and down; in a longitudinal wave they move back and forth, forming compressions and rarefactions. With a wave speed of 2 m/s, a frequency of 1 Hz gives a wavelength of 2 m; 2 Hz gives 1 m.</p>',
  init(body) {
    let kind = 't', raf = 0, t0 = performance.now();
    body.innerHTML = `<div class="tog"><button data-k="t">Transverse</button><button data-k="l">Longitudinal</button></div><div class="wv"></div>${H.slider('wf', 'Frequency', 0.5, 3, 0.5, 1, 'Hz')}${H.slider('wa', 'Amplitude', 2, 30, 1, 18, 'px')}<div class="readout ro" aria-live="polite"></div>`;
    const v = 2, W = 520, scale = 120;
    const frame = now => {
      const f = +H.$('#wf', body).value, A = +H.$('#wa', body).value, lam = v / f, t = (now - t0) / 1000, k = 2 * Math.PI / (lam * scale), w = 2 * Math.PI * f * 0.25;
      let dots = '';
      for (let i = 0; i <= 40; i++) { const x0 = 20 + i * 12, ph = k * x0 - w * t; const x = kind === 'l' ? x0 + A * 0.5 * Math.sin(ph) : x0, y = kind === 't' ? 80 - A * Math.sin(ph) : 80; dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i === 20 ? 6 : 4}" fill="${i === 20 ? 'var(--acc)' : 'var(--pri)'}"/>`; }
      H.$('.wv', body).innerHTML = `<svg viewBox="0 0 ${W} 160" role="img" aria-label="${kind === 't' ? 'Transverse' : 'Longitudinal'} wave"><path d="M20 80H500" stroke="var(--line)"/><path d="M20 140h${lam * scale}" stroke="var(--ink)" stroke-width="2"/><text x="${20 + lam * scale / 2}" y="155" text-anchor="middle" font-size="12" fill="var(--ink)">one wavelength</text>${dots}</svg>`;
      raf = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : requestAnimationFrame(frame);
    };
    const ro = () => { const f = +H.$('#wf', body).value; H.$('.ro', body).innerHTML = `<p>Wave speed v = 2 m/s (model)</p><p>Frequency f = ${f} Hz → wavelength λ = v ÷ f = <b>${H.n(v / f)} m</b>; period T = ${H.n(1 / f)} s</p>`; H.$$('[data-k]', body).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === kind))); if (!raf) frame(performance.now()); };
    H.sliders(body, ['wf', 'wa'], ['Hz', 'px'], ro);
    body.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { kind = b.dataset.k; ro(); } });
    frame(performance.now()); return { destroy() { cancelAnimationFrame(raf); } };
  }
};
IX.thermosSort = {
  title: 'What does each part stop?', code: ['C7.1.5'], activity: ['C7-A5'], assess: ['C7-S4'], goal: 'Match each part of a thermos flask to the heat transfer it reduces.',
  notice: 'One feature, the vacuum, blocks two methods at once, because both conduction and convection need particles.',
  alt: '<ul><li>Conduction and convection: vacuum between the walls; cork or plastic stopper.</li><li>Radiation: silvered inner surfaces.</li><li>Conduction to the outer case: cork or rubber supports.</li></ul>',
  init(body) { H.sorter(body, { bins: [{ id: 'cc', label: 'Conduction and convection' }, { id: 'r', label: 'Radiation' }, { id: 'c', label: 'Conduction to the case' }], items: [
    { id: 'a', text: 'Vacuum between the double walls', bin: 'cc' }, { id: 'b', text: 'Cork or plastic stopper', bin: 'cc' }, { id: 'd', text: 'Silvered surfaces of the glass', bin: 'r' }, { id: 'e', text: 'Cork or rubber supports holding the bottle', bin: 'c' }] }); }
};
IX.greenhouseSim = {
  title: 'Greenhouse gases and temperature', code: ['C7.1.6'], activity: ['C7-A6'], assess: ['C7-S5'], goal: 'Change the amount of carbon dioxide and see how much heat is trapped.',
  notice: 'Each doubling of CO₂ adds roughly the same warming (about 3 °C in the long run, by the best current estimate).',
  alt: '<p>Simplified model: long-run warming ≈ 3 °C × log₂(CO₂ ÷ 280 ppm). Pre-industrial 280 ppm: 0 °C extra. 426.8 ppm (2025): about 1.8 °C in the long run (about 1.3 °C so far, as oceans warm slowly). 560 ppm: about 3 °C.</p>',
  init(body) {
    body.innerHTML = `${H.slider('ghc', 'Carbon dioxide in the air', 280, 800, 5, 425, 'ppm')}<div class="simrow"><div class="gh"></div><div class="readout ro" aria-live="polite"></div></div><p class="chartsrc">Model: equilibrium warming of about 3 °C per doubling of CO₂ (IPCC AR6 best estimate). 2025 global average: 426.8 ppm (WMO Greenhouse Gas Bulletin No. 22).</p>`;
    H.sliders(body, ['ghc'], ['ppm'], () => { const c = +H.$('#ghc', body).value, dT = 3 * Math.log2(c / 280), trap = Math.min(1, 0.35 + dT / 8);
      H.$('.gh', body).innerHTML = `<svg viewBox="0 0 360 230" role="img" aria-label="Earth with heat arrows; more are reflected back as CO2 rises"><rect width="360" height="230" fill="#0d1b2a"/><circle cx="180" cy="300" r="170" fill="#2e7d32"/><circle cx="180" cy="300" r="${210}" fill="none" stroke="#90caf9" stroke-width="${10 + dT * 8}" opacity=".35"/><circle cx="330" cy="30" r="20" fill="#ffca28"/><path d="M310 45L210 140" stroke="#ffca28" stroke-width="4"/>${[120, 180, 240].map((x, i) => `<path d="M${x} 140V${110 - 30}" stroke="#ff7043" stroke-width="3"/><path d="M${x} ${80}L${x + (i - 1) * 10} ${80 + 40 * trap}" stroke="#ff7043" stroke-width="3" stroke-dasharray="4 3"/>`).join('')}<text x="12" y="22" font-size="13" fill="#fff">${c} ppm CO₂</text></svg>`;
      H.$('.ro', body).innerHTML = `<p>CO₂: <b>${c} ppm</b> (${H.n(c / 280, 2)} × pre-industrial)</p><p>Long-run extra warming: <b>${H.n(dT, 1)} °C</b></p><p>${c < 300 ? 'Close to pre-industrial levels (280 ppm).' : c < 450 ? 'Close to today’s level.' : 'Well above today: much more heat would be trapped.'}</p>`; });
  }
};
IX.co2Chart = {
  title: 'Carbon dioxide in the air since 1960', code: ['C7.1.6'], goal: 'Read the measured rise in carbon dioxide.',
  notice: 'CO₂ has risen every decade, and the rise is getting faster: about 0.8 ppm a year in the 1960s, about 2.5 ppm a year now.',
  alt: '<p>Annual average CO₂ at Mauna Loa Observatory, Hawaii (NOAA): 1960 316.9 ppm, 1970 325.7, 1980 338.8, 1990 354.4, 2000 369.7, 2010 389.9, 2020 414.2, 2024 424.6. Global average in 2025: 426.8 ppm (WMO). Before 1750 it was about 280 ppm.</p>',
  init(body) { const d = [[1960, 316.9], [1970, 325.7], [1980, 338.8], [1990, 354.4], [2000, 369.7], [2010, 389.9], [2020, 414.2], [2024, 424.6]];
    body.innerHTML = H.lineChart([{ pts: d, c: '#c62828', dots: 1 }], { label: 'CO2 at Mauna Loa from 1960 to 2024', xl: 'Year', yl: 'CO₂ (ppm)', xmin: 1955, xmax: 2028, ymin: 300, ymax: 440, xticks: [1960, 1980, 2000, 2020], yticks: [300, 340, 380, 420], extra: (X, Y) => `<text x="${X(2024) - 4}" y="${Y(424.6) - 10}" text-anchor="end" font-size="12" font-weight="700" fill="#c62828">424.6 (2024)</text><text x="${X(1960) + 4}" y="${Y(316.9) - 10}" font-size="12" font-weight="700" fill="#c62828">316.9 (1960)</text>` }) + '<p class="chartsrc">Source: NOAA Global Monitoring Laboratory, Mauna Loa annual means (checked December 2026).</p>'; }
};
IX.mirrorTerms = {
  title: 'Parts of a concave mirror', code: ['C7.2.1', 'C7.2.2'], activity: ['C7-A7'], assess: ['C7-S6'], goal: 'Tap each point on the diagram to name it.',
  notice: 'The focus lies exactly halfway between the pole and the centre of curvature: f = R ÷ 2.',
  alt: '<p>A concave mirror with its pole P at the centre of the curved surface, the principal axis through P, the centre of curvature C at distance R in front, and the principal focus F halfway between P and C.</p>',
  init(body) {
    const cfg = { vb: '0 0 520 260', label: 'Concave mirror terms', art: `<rect width="520" height="260" fill="#fff"/><path d="M430 30A260 260 0 0 1 430 230" fill="none" stroke="#455a64" stroke-width="6"/><path d="M30 130H480" stroke="#90a4ae" stroke-width="2" stroke-dasharray="8 5"/><circle cx="452" cy="130" r="4" fill="#263238"/><circle cx="196" cy="130" r="4" fill="#263238"/><circle cx="324" cy="130" r="4" fill="#263238"/><path d="M196 140v30M452 140v30" stroke="#999"/><path d="M196 160H452" stroke="#999"/><text x="324" y="178" text-anchor="middle" font-size="13" fill="#555">R</text>`, parts: [
      { id: 'p', name: 'Pole (P)', x: 452, y: 130, lx: 480, ly: 100, info: 'The centre of the reflecting surface.' },
      { id: 'c', name: 'Centre of curvature (C)', x: 196, y: 130, lx: 170, ly: 90, info: 'The centre of the sphere the mirror is part of. A ray through C reflects straight back.' },
      { id: 'f', name: 'Principal focus (F)', x: 324, y: 130, lx: 324, ly: 70, info: 'Parallel rays meet here after reflection. PF = f = R ÷ 2.' },
      { id: 'ax', name: 'Principal axis', x: 80, y: 130, lx: 60, ly: 200, info: 'The line through P and C.' },
      { id: 'm', name: 'Reflecting surface (aperture)', x: 437, y: 60, lx: 360, ly: 30, info: 'The curved shiny surface; its width is the aperture.' }] };
    body.innerHTML = `<div class="stage">${H.diagram(cfg, 'explore')}</div><div class="info" aria-live="polite">Tap a numbered spot.</div>`;
    H.explore(body, cfg, H.$('.info', body));
  }
};
IX.raySim = {
  title: 'Ray diagram lab', code: ['C7.2.2'], activity: ['C7-A7'], assess: ['C7-S6'], goal: 'Move the object and watch the rays and image change for concave and convex mirrors.',
  notice: 'For a concave mirror the image flips from real and inverted to virtual and upright when the object moves inside F. A convex mirror always gives a small, upright, virtual image.',
  alt: '<p>Focal length 10 cm. Concave: object at 30 cm → real inverted image at 15 cm, half size; at 20 cm (C) → image at 20 cm, same size; at 15 cm → image at 30 cm, twice the size; at 10 cm (F) → no image (at infinity); at 5 cm → virtual upright image 10 cm behind the mirror, twice the size. Convex: object at 20 cm → virtual upright image 6.7 cm behind, one-third the size.</p>',
  init(body) {
    let type = 'cc';
    body.innerHTML = `<div class="tog"><button data-t="cc">Concave mirror</button><button data-t="cv">Convex mirror</button></div><div class="rs"></div>${H.slider('rsu', 'Object distance from mirror', 3, 40, 1, 30, 'cm')}<div class="readout ro" aria-live="polite"></div>`;
    const draw = () => {
      const u = +H.$('#rsu', body).value, f = type === 'cc' ? 10 : -10, s = 11, M = 470, Y = 140, h = 34;
      const inv = 1 / f - 1 / u, v = Math.abs(inv) < 1e-9 ? Infinity : 1 / inv, m = isFinite(v) ? -v / u : Infinity;
      const xo = M - u * s, F = M - f * s, C = M - 2 * f * s;
      const line = (x1, y1, x2, y2, c, dash) => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-width="2.5"${dash ? ' stroke-dasharray="6 5"' : ''}/>`;
      const ext = (x, y, dx, dy, L) => [x + dx * L, y + dy * L];
      let rays = '';
      /* ray 1: parallel then through (or away from) F */
      rays += line(xo, Y - h, M, Y - h, '#e53935');
      let d1 = [F - M, h]; let n1 = Math.hypot(...d1); d1 = [d1[0] / n1, d1[1] / n1];
      if (type === 'cc') { const e = ext(M, Y - h, d1[0], d1[1], 900); rays += line(M, Y - h, e[0], e[1], '#e53935'); if (v < 0) { const b = ext(M, Y - h, -d1[0], -d1[1], 300); rays += line(M, Y - h, b[0], b[1], '#e53935', 1); } }
      else { const dd = [-(F - M), -h]; const nn = Math.hypot(...dd); const e = ext(M, Y - h, dd[0] / nn, dd[1] / nn, 600); rays += line(M, Y - h, e[0], e[1], '#e53935') + line(M, Y - h, F, Y, '#e53935', 1); }
      /* ray 2: to the pole, reflects symmetrically */
      rays += line(xo, Y - h, M, Y, '#1e88e5');
      const d2 = [xo - M, h]; const n2 = Math.hypot(...d2); const e2 = ext(M, Y, d2[0] / n2, d2[1] / n2, 900); rays += line(M, Y, e2[0], e2[1], '#1e88e5');
      if (v < 0) { const b = ext(M, Y, -d2[0] / n2, -d2[1] / n2, 300); rays += line(M, Y, b[0], b[1], '#1e88e5', 1); }
      const arrow = (x, top, c, dash) => `<line x1="${x}" y1="${Y}" x2="${x}" y2="${top}" stroke="${c}" stroke-width="5"${dash ? ' stroke-dasharray="5 4"' : ''}/><path d="M${x - 7} ${top + (top < Y ? 10 : -10)}L${x} ${top}L${x + 7} ${top + (top < Y ? 10 : -10)}" fill="none" stroke="${c}" stroke-width="4"/>`;
      const img = isFinite(v) && Math.abs(v) < 80 ? arrow(M - v * s, Y - m * h, '#6a1b9a', v < 0) : '';
      H.$('.rs', body).innerHTML = `<svg viewBox="0 0 600 280" role="img" aria-label="Ray diagram"><defs><clipPath id="rsc"><rect width="600" height="280"/></clipPath></defs><rect width="600" height="280" fill="#fff"/><g clip-path="url(#rsc)"><path d="M0 ${Y}H600" stroke="#90a4ae" stroke-dasharray="8 5"/>${rays}${arrow(xo, Y - h, '#2e7d32')}${img}<path d="${type === 'cc' ? `M${M - 12} 20Q${M + 12} ${Y} ${M - 12} 260` : `M${M + 12} 20Q${M - 12} ${Y} ${M + 12} 260`}" fill="none" stroke="#455a64" stroke-width="6"/>${[[F, 'F'], [C, 'C']].map(p => p[0] > 0 && p[0] < 600 ? `<circle cx="${p[0]}" cy="${Y}" r="4" fill="#263238"/><text x="${p[0]}" y="${Y + 20}" text-anchor="middle" font-size="14" font-weight="700" fill="#263238">${p[1]}</text>` : '').join('')}<text x="${M + 14}" y="${Y + 20}" font-size="14" font-weight="700" fill="#263238">P</text></g></svg>`;
      const pos = type === 'cv' ? 'anywhere in front' : u > 20 ? 'beyond C' : u === 20 ? 'at C' : u > 10 ? 'between C and F' : u === 10 ? 'at F' : 'between F and P';
      H.$('.ro', body).innerHTML = `<p>Object ${pos}: u = ${u} cm, f = ${Math.abs(f)} cm</p>${isFinite(v) ? `<p>Image ${v > 0 ? `<b>${H.n(v, 1)} cm in front</b>` : `<b>${H.n(-v, 1)} cm behind</b>`} the mirror</p><p><b>${v > 0 ? 'Real, inverted' : 'Virtual, erect'}, ${Math.abs(m) > 1.05 ? 'enlarged' : Math.abs(m) < 0.95 ? 'smaller' : 'same size'}</b> (${H.n(Math.abs(m), 2)} × the object)</p>` : '<p><b>The rays come out parallel: the image is at infinity.</b></p>'}`;
      H.$$('[data-t]', body).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.t === type)));
    };
    H.sliders(body, ['rsu'], ['cm'], draw);
    body.addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) { type = b.dataset.t; draw(); } });
  }
};
IX.mirrorUse = {
  title: 'Concave or convex?', code: ['C7.2.2'], goal: 'Sort each use by the kind of mirror.',
  notice: 'Concave mirrors collect or enlarge; convex mirrors widen the view.',
  alt: '<ul><li>Concave: torch reflector, make-up mirror, dentist’s mirror, solar cooker, headlight.</li><li>Convex: vehicle side mirror, mirror at a blind bend, shop security mirror.</li></ul>',
  init(body) { H.sorter(body, { bins: [{ id: 'cc', label: 'Concave mirror' }, { id: 'cv', label: 'Convex mirror' }], items: [
    { id: 'a', text: 'Reflector in a torch', bin: 'cc' }, { id: 'b', text: 'Make-up or shaving mirror', bin: 'cc' }, { id: 'c', text: 'Dentist’s mouth mirror', bin: 'cc' }, { id: 'd', text: 'Solar cooker', bin: 'cc' },
    { id: 'e', text: 'Motorcycle side mirror', bin: 'cv' }, { id: 'f', text: 'Mirror at a blind bend on a hill road', bin: 'cv' }, { id: 'g', text: 'Security mirror in a shop', bin: 'cv' }] }); }
};
IX.soundCalc = {
  title: 'Sound calculator', code: ['C7.3'], activity: ['C7-A8'], assess: ['C7-S7'], goal: 'Use v = f × λ, find the distance of a lightning strike, or measure a cliff by its echo.',
  notice: 'For an echo, divide by 2: the sound goes there and back.',
  alt: '<p>v = f × λ. Lightning distance = speed of sound × delay. Echo: distance = speed × time ÷ 2.</p>',
  init(body) { return H.tabsIx(body, [
    { label: 'v = f × λ', init(p) { H.calcIx(p, { fields: [{ id: 'f', label: 'Frequency f', unit: 'Hz', val: 256 }, { id: 'l', label: 'Wavelength λ', unit: 'm', val: 1.33 }], compute: v => `<p>v = ${H.n(v.f)} × ${H.n(v.l)} = <b>${H.n(v.f * v.l, 1)} m/s</b></p>` }); } },
    { label: 'Lightning', init(p) { H.calcIx(p, { fields: [{ id: 't', label: 'Seconds from flash to thunder', unit: 's', val: 4 }, { id: 'v', label: 'Speed of sound', unit: 'm/s', val: 340 }], compute: v => `<p>Distance = ${H.n(v.v)} × ${H.n(v.t)} = <b>${H.n(v.v * v.t, 0)} m</b> (${H.n(v.v * v.t / 1000, 2)} km)</p>` }); } },
    { label: 'Echo', init(p) { H.calcIx(p, { fields: [{ id: 't', label: 'Time until echo is heard', unit: 's', val: 1.5 }, { id: 'v', label: 'Speed of sound', unit: 'm/s', val: 340 }], compute: v => `<p>Total path = ${H.n(v.v)} × ${H.n(v.t)} = ${H.n(v.v * v.t)} m</p><p>Distance to wall = ÷ 2 = <b>${H.n(v.v * v.t / 2, 1)} m</b></p>` }); } }]); }
};
IX.hearingRange = {
  title: 'Can you hear it?', code: ['C7.3'], activity: ['C7-A8'], goal: 'Play tones at different frequencies and find where your own hearing stops.',
  notice: 'Most young people hear up to about 17,000–20,000 Hz; small speakers and earphones may not play very low or very high tones well.',
  alt: '<p>A tone generator from 20 Hz to 20,000 Hz. Bands: below 20 Hz infrasound (elephants, earthquakes); 20 to 20,000 Hz audible to humans; above 20,000 Hz ultrasound (bats up to about 110,000 Hz, dogs up to about 45,000 Hz).</p>',
  init(body) {
    let ctx = null, osc = null, gain = null;
    body.innerHTML = `<p class="mut"><strong>Turn your volume low before you press Play.</strong> Very high tones can be unpleasant.</p>${H.slider('hrf', 'Frequency', 0, 100, 1, 40, '')}<div class="ctl"><button class="btn pri" data-p="play">Play</button><button class="btn" data-p="stop">Stop</button></div><div class="readout ro" aria-live="polite"></div>
      ${H.bars([['Elephant (infrasound)', 12000, '#8d6e63'], ['Human', 20000, '#1e88e5'], ['Dog', 45000, '#fb8c00'], ['Bat', 110000, '#6a1b9a'], ['Dolphin', 150000, '#00897b']], { title: 'Highest frequency each animal can hear (approximate)', unit: 'Hz', max: 150000 })}<p class="chartsrc">Elephants also hear and use infrasound down to about 14 Hz.</p>`;
    const fr = () => Math.round(20 * Math.pow(1000, +H.$('#hrf', body).value / 100));
    const ro = () => { const f = fr(); H.$('#hrf-o', body).textContent = f.toLocaleString('en-IN') + ' Hz'; H.$('.ro', body).innerHTML = `<p><b>${f.toLocaleString('en-IN')} Hz</b>: ${f < 20 ? 'infrasound' : f > 20000 ? 'ultrasound' : 'audible to most people'}</p>`; if (osc) osc.frequency.setValueAtTime(f, ctx.currentTime); };
    const stop = () => { if (osc) { try { gain.gain.setTargetAtTime(0, ctx.currentTime, 0.05); osc.stop(ctx.currentTime + 0.2); } catch (e) {} osc = null; } };
    body.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (!b) return; if (b.dataset.p === 'stop') { stop(); return; }
      try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); stop(); osc = ctx.createOscillator(); gain = ctx.createGain(); gain.gain.value = 0; gain.gain.setTargetAtTime(0.08, ctx.currentTime, 0.05); osc.frequency.value = fr(); osc.connect(gain).connect(ctx.destination); osc.start(); setTimeout(stop, 2500); } catch (err) { H.$('.ro', body).insertAdjacentHTML('beforeend', '<p>Sound cannot play on this device.</p>'); } });
    H.$('#hrf', body).addEventListener('input', ro); ro();
    return { destroy() { stop(); } };
  }
};
IX.decibelScale = {
  title: 'How loud is it?', code: ['C7.3'], activity: ['C7-A9'], assess: ['C7-S8'], goal: 'Compare the loudness of everyday sounds on the decibel scale.',
  notice: 'Every 10 dB step means ten times more sound energy. A pressure horn at 110 dB carries about 100,000 times the energy of normal talk at 60 dB.',
  alt: '<p>Approximate levels: breathing 10 dB; whisper 30 dB; quiet library 40 dB; normal conversation 60 dB; busy traffic 80 dB; motorcycle 95 dB; pressure horn or loud music 110 dB; threshold of pain 120–130 dB; firecracker close by 140 dB or more. Long exposure above 85 dB risks permanent hearing loss.</p>',
  init(body) {
    const S = [['Breathing', 10], ['Whisper', 30], ['Quiet library', 40], ['Normal conversation', 60], ['Busy city traffic', 80], ['Motorcycle', 95], ['Pressure horn or loud music', 110], ['Threshold of pain', 125], ['Firecracker close by', 140]];
    body.innerHTML = H.bars(S.map(s => [s[0], s[1], s[1] >= 85 ? (s[1] >= 120 ? '#b71c1c' : '#ef6c00') : '#43a047']), { title: 'Sound level (dB)', unit: 'dB', max: 140, src: 'Approximate values from noise-exposure guidance (WHO; US NIOSH).' }) + '<div class="legend"><span><i style="background:#43a047"></i>Safe</span><span><i style="background:#ef6c00"></i>Harmful with long exposure (85 dB and above)</span><span><i style="background:#b71c1c"></i>Painful, can damage hearing at once</span></div>';
  }
};
