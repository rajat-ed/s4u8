/* =====================================================================
   MODULE 6 interactives
   ===================================================================== */
IX.relMotion = {
  title: 'Two buses on the road', code: ['C6.1.1'], activity: ['C6-A1'], goal: 'Set the speed and direction of two buses and see how each looks from the other.',
  notice: 'From bus A, bus B seems to move at the difference of the speeds when they go the same way, and at the sum when they go opposite ways.',
  alt: '<p>Bus A and bus B on a road. Relative velocity of B as seen from A = velocity of B − velocity of A. Example: A at 40 km/h east, B at 60 km/h east: B moves away at 20 km/h. B at 60 km/h west: they approach at 100 km/h. Equal speeds in the same direction: each seems at rest to the other.</p>',
  init(body) {
    body.innerHTML = `${H.slider('rva', 'Bus A speed (east)', 0, 80, 5, 40, 'km/h')}${H.slider('rvb', 'Bus B speed', 0, 80, 5, 60, 'km/h')}<div class="tog"><button data-d="1">B goes east</button><button data-d="-1">B goes west</button></div><div class="rv"></div><div class="readout ro" aria-live="polite"></div>`;
    let d = 1, t = 0, raf = 0;
    const bus = (x, y, c, l) => `<g transform="translate(${x} ${y})"><rect x="-34" y="-16" width="68" height="30" rx="6" fill="${c}"/><rect x="-28" y="-11" width="14" height="10" fill="#e3f2fd"/><rect x="-10" y="-11" width="14" height="10" fill="#e3f2fd"/><rect x="8" y="-11" width="14" height="10" fill="#e3f2fd"/><circle cx="-20" cy="15" r="6" fill="#333"/><circle cx="20" cy="15" r="6" fill="#333"/><text y="34" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${l}</text></g>`;
    const loop = () => {
      const a = +H.$('#rva', body).value, b = +H.$('#rvb', body).value * d; t += 1 / 60;
      const wrap = x => ((x % 600) + 600) % 600 - 20;
      H.$('.rv', body).innerHTML = `<svg viewBox="0 0 560 230" role="img" aria-label="Top: road view. Bottom: view from bus A."><text x="8" y="18" font-size="13" fill="var(--mut)">Seen from the roadside</text><rect y="30" width="560" height="70" fill="#9e9e9e"/><path d="M0 65h560" stroke="#fff" stroke-dasharray="20 14" stroke-width="3"/>${[60, 200, 340, 480].map(x => `<circle cx="${x}" cy="22" r="8" fill="#43a047"/>`).join('')}${bus(wrap(100 + a * t * 3), 50, '#1e88e5', 'A')}${bus(wrap(260 + b * t * 3), 84, '#e53935', 'B')}
        <text x="8" y="132" font-size="13" fill="var(--mut)">Seen from inside bus A</text><rect y="142" width="560" height="70" fill="#bdbdbd"/>${[60, 200, 340, 480].map(x => `<circle cx="${wrap(x - a * t * 3)}" cy="224" r="6" fill="#43a047"/>`).join('')}${bus(150, 160, '#1e88e5', 'A')}${bus(wrap(330 + (b - a) * t * 3), 192, '#e53935', 'B')}</svg>`;
      raf = requestAnimationFrame(loop);
    };
    const ro = () => { const a = +H.$('#rva', body).value, b = +H.$('#rvb', body).value * d, rel = b - a; H.$$('[data-d]', body).forEach(x => x.setAttribute('aria-pressed', String(+x.dataset.d === d)));
      H.$('.ro', body).innerHTML = `<p>Velocity of B relative to A = ${b} − ${a} = <b>${rel} km/h</b> (${rel === 0 ? 'B seems to stand still' : rel > 0 ? 'B seems to move east' : 'B seems to move west'}).</p><p>${d === 1 ? 'Same direction: relative speed = difference of speeds.' : 'Opposite directions: relative speed = sum of speeds = ' + (Math.abs(b) + a) + ' km/h.'}</p>`; };
    H.sliders(body, ['rva', 'rvb'], ['km/h', 'km/h'], ro);
    body.addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) { d = +b.dataset.d; ro(); } });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { t = 1; loop(); cancelAnimationFrame(raf); } else loop();
    return { destroy() { cancelAnimationFrame(raf); } };
  }
};
IX.avgCalc = {
  title: 'Average velocity calculator', code: ['C6.1.2'], activity: ['C6-A2'], goal: 'Work out average velocity two ways.',
  notice: 'For a journey with stops, total distance ÷ total time gives a lower average than the speed while moving.',
  alt: '<p>Method 1: average velocity = total displacement ÷ total time. Method 2, for steadily changing velocity: (u + v) ÷ 2.</p>',
  init(body) { return H.tabsIx(body, [
    { label: 'Distance ÷ time', init(p) { H.calcIx(p, { fields: [{ id: 'd', label: 'Total displacement', unit: 'm', val: 1200 }, { id: 't', label: 'Total time', unit: 's', val: 300 }], compute: v => `<p>Average velocity = ${H.n(v.d)} ÷ ${H.n(v.t)} = <b>${H.n(v.d / v.t)} m/s</b></p><p>= ${H.n(v.d / v.t * 3.6)} km/h</p>` }); } },
    { label: '(u + v) ÷ 2', init(p) { H.calcIx(p, { hint: 'Use this only when velocity changes at a steady rate.', fields: [{ id: 'u', label: 'Initial velocity u', unit: 'm/s', val: 10 }, { id: 'v', label: 'Final velocity v', unit: 'm/s', val: 30 }], compute: v => `<p>Average velocity = (${H.n(v.u)} + ${H.n(v.v)}) ÷ 2 = <b>${H.n((v.u + v.v) / 2)} m/s</b></p>` }); } }]); }
};
IX.accelSim = {
  title: 'Speeding up and slowing down', code: ['C6.1.3'], activity: ['C6-A3'], assess: ['C6-S2'], goal: 'Set the starting velocity, final velocity and time, and watch the velocity–time graph.',
  notice: 'The steeper the line on a velocity–time graph, the larger the acceleration. A line sloping down means retardation.',
  alt: '<p>a = (v − u) ÷ t. Example: u = 0, v = 20 m/s, t = 8 s gives 2.5 m/s²; the graph is a straight line rising from 0 to 20. From 25 m/s to 5 m/s in 4 s gives −5 m/s²; the line slopes down.</p>',
  init(body) {
    body.innerHTML = `<div class="simrow"><div class="ag"></div><div>${H.slider('acu', 'Initial velocity u', 0, 30, 1, 0, 'm/s')}${H.slider('acv', 'Final velocity v', 0, 30, 1, 20, 'm/s')}${H.slider('act', 'Time t', 1, 20, 1, 8, 's')}<div class="readout ro" aria-live="polite"></div></div></div>`;
    H.sliders(body, ['acu', 'acv', 'act'], ['m/s', 'm/s', 's'], () => {
      const u = +H.$('#acu', body).value, v = +H.$('#acv', body).value, t = +H.$('#act', body).value, a = (v - u) / t;
      H.$('.ag', body).innerHTML = H.lineChart([{ pts: [[0, u], [t, v]], c: a < 0 ? 'var(--bad)' : 'var(--pri)', dots: 1 }], { label: 'Velocity against time', xl: 'Time (s)', yl: 'Velocity (m/s)', xmin: 0, xmax: 20, ymin: 0, ymax: 30, xticks: [0, 5, 10, 15, 20], yticks: [0, 10, 20, 30] });
      H.$('.ro', body).innerHTML = `<p>a = (v − u) ÷ t = (${v} − ${u}) ÷ ${t}</p><p><b>a = ${H.n(a)} m/s²</b></p><p>${a > 0 ? 'Speeding up: velocity grows by ' + H.n(a) + ' m/s every second.' : a < 0 ? 'Slowing down (retardation).' : 'Uniform velocity: no acceleration.'}</p><p>Average velocity = ${H.n((u + v) / 2)} m/s; distance = ${H.n((u + v) / 2 * t)} m.</p>`;
    });
  }
};
IX.leverClass = {
  title: 'Which class of lever?', code: ['C6.2'], assess: ['C6-S3'], goal: 'Sort each tool by the class of lever.',
  notice: 'Find what is in the middle: fulcrum means first class, load means second, effort means third.',
  alt: '<ul><li>First class: scissors, see-saw, crowbar, beam balance.</li><li>Second class: wheelbarrow, nutcracker, bottle opener.</li><li>Third class: tongs, tweezers, fishing rod, broom.</li></ul>',
  init(body) { H.sorter(body, { bins: [{ id: '1', label: 'First class (fulcrum in middle)' }, { id: '2', label: 'Second class (load in middle)' }, { id: '3', label: 'Third class (effort in middle)' }], items: [
    { id: 'a', text: 'Scissors', bin: '1' }, { id: 'b', text: 'See-saw', bin: '1' }, { id: 'c', text: 'Crowbar lifting a stone', bin: '1' }, { id: 'd', text: 'Beam balance', bin: '1' },
    { id: 'e', text: 'Wheelbarrow', bin: '2' }, { id: 'f', text: 'Nutcracker', bin: '2' }, { id: 'g', text: 'Bottle opener', bin: '2' },
    { id: 'h', text: 'Tongs', bin: '3' }, { id: 'i', text: 'Tweezers', bin: '3' }, { id: 'j', text: 'Fishing rod', bin: '3' }] }); }
};
IX.leverSim = {
  title: 'Balance the lever', code: ['C6.2'], activity: ['C6-A4'], assess: ['C6-S3'], goal: 'Change the load and the arms, and find the effort that balances the lever.',
  notice: 'Doubling the effort arm halves the effort needed. That is why long handles make work easier.',
  alt: '<p>A first-class lever. Effort = load × load arm ÷ effort arm. Example: load 600 N at 0.3 m, effort arm 1.2 m gives an effort of 150 N, MA 4 and VR 4.</p>',
  init(body) {
    body.innerHTML = `<div class="simrow"><div class="lv"></div><div>${H.slider('lvl', 'Load', 100, 1000, 50, 600, 'N')}${H.slider('lvla', 'Load arm', 0.1, 1.5, 0.1, 0.3, 'm')}${H.slider('lvea', 'Effort arm', 0.1, 1.5, 0.1, 1.2, 'm')}${H.slider('lve', 'Your effort', 50, 1000, 10, 100, 'N')}<div class="readout ro" aria-live="polite"></div></div></div>`;
    H.sliders(body, ['lvl', 'lvla', 'lvea', 'lve'], ['N', 'm', 'm', 'N'], () => {
      const L = +H.$('#lvl', body).value, la = +H.$('#lvla', body).value, ea = +H.$('#lvea', body).value, E = +H.$('#lve', body).value;
      const need = L * la / ea, diff = E * ea - L * la, ang = Math.max(-12, Math.min(12, diff / 40));
      const px = 200, s = 110;
      H.$('.lv', body).innerHTML = `<svg viewBox="0 0 400 220" role="img" aria-label="Lever tilted ${diff > 0 ? 'down on the effort side' : diff < 0 ? 'down on the load side' : 'level'}"><path d="M${px} 150l-22 40h44z" fill="#78909c"/><g transform="rotate(${-ang} ${px} 150)"><rect x="${px - la * s - 10}" y="142" width="${(la + ea) * s + 20}" height="10" rx="4" fill="#8d6e63"/><rect x="${px - la * s - 26}" y="${110 - L / 40}" width="32" height="${32 + L / 40}" rx="4" fill="#607d8b"/><text x="${px - la * s - 10}" y="${100 - L / 40}" text-anchor="middle" font-size="13" font-weight="700" fill="var(--ink)">${L} N</text><path d="M${px + ea * s} 90v48" stroke="var(--acc)" stroke-width="5" marker-end="url(#arr)"/><text x="${px + ea * s}" y="82" text-anchor="middle" font-size="13" font-weight="700" fill="var(--acc)">${E} N</text></g><defs><marker id="arr" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="7" refY="7" orient="auto"><path d="M0 0l14 7-14 7z" fill="var(--acc)"/></marker></defs><text x="${px}" y="208" text-anchor="middle" font-size="12" fill="var(--mut)">fulcrum</text></svg>`;
      H.$('.ro', body).innerHTML = `<p>Load × load arm = ${L} × ${la.toFixed(1)} = ${H.n(L * la)} N m</p><p>Effort × effort arm = ${E} × ${ea.toFixed(1)} = ${H.n(E * ea)} N m</p><p><b>${Math.abs(diff) < 0.05 * L * la ? 'Balanced.' : diff > 0 ? 'Effort side goes down: too much effort.' : 'Load side stays down: more effort needed.'}</b></p><p>Effort needed to balance: <b>${H.n(need, 1)} N</b>. MA = ${H.n(L / need)}, VR = ${H.n(ea / la)}.</p>`;
    });
  }
};
IX.machineCalc = {
  title: 'MA, VR and efficiency', code: ['C6.2'], assess: ['C6-S4'], goal: 'Enter measurements from a machine to find its MA, VR and efficiency.',
  notice: 'Efficiency is always below 100% in real machines because some work is lost to friction.',
  alt: '<p>MA = load ÷ effort; VR = effort distance ÷ load distance; efficiency = MA ÷ VR × 100%. Example: load 800 N, effort 250 N, effort distance 2 m, load distance 0.5 m: MA 3.2, VR 4, efficiency 80%.</p>',
  init(body) { H.calcIx(body, { fields: [{ id: 'L', label: 'Load', unit: 'N', val: 800 }, { id: 'E', label: 'Effort', unit: 'N', val: 250 }, { id: 'de', label: 'Effort distance (or effort arm)', unit: 'm', val: 2 }, { id: 'dl', label: 'Load distance (or load arm)', unit: 'm', val: 0.5 }],
    compute: v => { const ma = v.L / v.E, vr = v.de / v.dl, eff = ma / vr * 100; return `<p>MA = ${H.n(v.L)} ÷ ${H.n(v.E)} = <b>${H.n(ma)}</b></p><p>VR = ${H.n(v.de)} ÷ ${H.n(v.dl)} = <b>${H.n(vr)}</b></p><p>Efficiency = ${H.n(ma)} ÷ ${H.n(vr)} × 100% = <b>${H.n(eff, 1)}%</b></p><p class="mut">Output work = ${H.n(v.L * v.dl)} J; input work = ${H.n(v.E * v.de)} J.${eff > 100 ? ' Above 100% is impossible: check the numbers.' : ''}</p>`; } }); }
};
IX.pressureSim = {
  title: 'Same force, different area', code: ['C6.3'], activity: ['C6-A5'], assess: ['C6-S5'], goal: 'Place a 120 N brick on different faces and see the pressure change.',
  notice: 'The force stays 120 N; only the area changes. The smallest face gives the largest pressure.',
  alt: '<p>Brick weight 120 N, sides 0.2 m × 0.1 m × 0.05 m. Large face 0.02 m²: 6,000 Pa. Side face 0.01 m²: 12,000 Pa. End face 0.005 m²: 24,000 Pa.</p>',
  init(body) {
    const F = [['Large face down', 0.2, 0.1, 0.05], ['Side face down', 0.2, 0.05, 0.1], ['End face down', 0.1, 0.05, 0.2]]; let k = 0;
    body.innerHTML = `<div class="tog">${F.map((f, i) => `<button data-f="${i}">${f[0]}</button>`).join('')}</div><div class="simrow"><div class="pv"></div><div class="readout ro" aria-live="polite"></div></div>`;
    const draw = () => { const f = F[k], A = f[1] * f[2], P = 120 / A, w = f[1] * 900, h = f[3] * 900, sink = Math.min(40, P / 800);
      H.$('.pv', body).innerHTML = `<svg viewBox="0 0 320 260" role="img" aria-label="Brick ${f[0].toLowerCase()} sinking into sand"><rect y="200" width="320" height="60" fill="#e6c88a"/><rect x="${160 - w / 2}" y="${200 - h + sink}" width="${w}" height="${h}" fill="#c0573e" stroke="#8d3a28"/><rect x="${160 - w / 2}" y="200" width="${w}" height="${sink}" fill="#b07a3e" opacity=".5"/></svg>`;
      H.$('.ro', body).innerHTML = `<p>Force (weight) = 120 N</p><p>Area = ${f[1]} m × ${f[2]} m = ${A} m²</p><p><b>Pressure = 120 ÷ ${A} = ${H.n(P, 0)} Pa</b></p><p>The brick sinks ${sink > 20 ? 'deep' : 'only a little'} into the sand.</p>`;
      H.$$('[data-f]', body).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.f === k))); };
    body.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) { k = +b.dataset.f; draw(); } }); draw();
  }
};
IX.waterJets = {
  title: 'Water jets from a tank', code: ['C6.3'], assess: ['C6-S6'], goal: 'Change the water level and the liquid in a tank on a stand, and see how far water spurts from holes at different depths.',
  notice: 'The lowest hole always spurts furthest because pressure increases with depth. A denser liquid gives more pressure at the same depth.',
  alt: '<p>A tank with three holes. Pressure P = hρg at each hole. With water 1 m deep, the bottom hole (0.9 m deep) has about 8,800 Pa and the top hole (0.3 m deep) about 2,900 Pa; the bottom jet travels furthest. Salt water (ρ = 1,030 kg/m³) gives slightly higher pressures.</p>',
  init(body) {
    body.innerHTML = `<div class="simrow"><div class="wj"></div><div>${H.slider('wjh', 'Water level', 0.4, 1, 0.05, 1, 'm')}<div class="tog"><button data-r="1000">Fresh water</button><button data-r="1030">Sea water</button><button data-r="800">Kerosene</button></div><div class="readout ro" aria-live="polite"></div></div></div>`;
    let rho = 1000;
    const draw = () => { const lvl = +H.$('#wjh', body).value, holes = [0.7, 0.4, 0.1], sc = 110, TB = 130;
      const jets = holes.map(y => { const h = lvl - y; if (h <= 0) return ''; const R = 2 * Math.sqrt(h * (y + 1)) * sc, x0 = 120, y0 = TB - y * sc, dy = (y + 1) * sc; return `<path d="M${x0} ${y0}Q${x0 + R * 0.55} ${y0} ${x0 + R} ${y0 + dy}" fill="none" stroke="#1e88e5" stroke-width="5" stroke-linecap="round"/>`; }).join('');
      H.$('.wj', body).innerHTML = `<svg viewBox="0 0 440 260" role="img" aria-label="Tank on a stand with water jets; the lowest jet reaches furthest"><rect x="30" y="${TB - sc}" width="90" height="${sc}" fill="none" stroke="#546e7a" stroke-width="4"/><rect x="32" y="${TB - lvl * sc}" width="86" height="${lvl * sc - 2}" fill="${rho === 800 ? '#ffe082' : '#90caf9'}"/><path d="M45 ${TB}v${sc}M105 ${TB}v${sc}" stroke="#8d6e63" stroke-width="8"/>${holes.map(y => `<circle cx="120" cy="${TB - y * sc}" r="4" fill="#263238"/>`).join('')}${jets}<rect y="${TB + sc}" width="440" height="30" fill="#cfd8dc"/></svg>`;
      H.$('.ro', body).innerHTML = `<p>Density ρ = ${rho} kg/m³</p>${holes.map((y, i) => { const h = Math.max(0, lvl - y); return `<p>Hole ${i + 1}: depth ${H.n(h)} m, P = ${H.n(h)} × ${rho} × 9.8 = <b>${H.n(h * rho * 9.8, 0)} Pa</b></p>`; }).join('')}`;
      H.$$('[data-r]', body).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.r === rho))); };
    H.$('#wjh', body).addEventListener('input', () => { H.$('#wjh-o', body).textContent = H.$('#wjh', body).value + ' m'; draw(); });
    body.addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (b) { rho = +b.dataset.r; draw(); } }); draw();
  }
};
IX.altitudePressure = {
  title: 'Air pressure from the Terai to Sagarmatha', code: ['C6.3'], activity: ['C6-A6'], goal: 'See how air pressure and the boiling point of water fall as you go higher.',
  notice: 'At the top of Sagarmatha the air pressure is only about a third of that at sea level, which is why climbers carry oxygen.',
  alt: '<p>Standard atmosphere model: Biratnagar (about 70 m) 100.5 kPa, water boils at about 99.8 °C; Kathmandu (about 1,400 m) 85.6 kPa, boils at about 95.4 °C; Lukla (2,860 m) 71.4 kPa, about 90.5 °C; Everest Base Camp (5,364 m) 51.3 kPa, about 82 °C; Sagarmatha summit (8,849 m) about 31 kPa in the model (about 34 kPa measured), about 70 °C.</p>',
  init(body) {
    const P = h => 101.325 * Math.pow(1 - 2.25577e-5 * h, 5.25588);
    const bpAccurate = p => { const L = 40660, R = 8.314; return 1 / (1 / 373.15 - R * Math.log(p / 101.325) / L) - 273.15; };
    const places = [['Biratnagar', 70], ['Kathmandu', 1400], ['Lukla', 2860], ['Everest Base Camp', 5364], ['Sagarmatha summit', 8849]];
    body.innerHTML = `${H.slider('alt', 'Height above sea level', 0, 8849, 1, 1400, 'm')}<div class="tog">${places.map(p => `<button data-h="${p[1]}">${p[0]}</button>`).join('')}</div><div class="simrow"><div class="ap"></div><div class="readout ro" aria-live="polite"></div></div><p class="chartsrc">Values from the International Standard Atmosphere model; real pressure also changes with weather.</p>`;
    const draw = () => { const h = +H.$('#alt', body).value, p = P(h);
      H.$('.ap', body).innerHTML = H.lineChart([{ pts: Array.from({ length: 19 }, (_, i) => [i * 500, P(i * 500)]), c: 'var(--pri)' }], { label: 'Air pressure against height', xl: 'Height (m)', yl: 'Pressure (kPa)', xmin: 0, xmax: 9000, ymin: 0, ymax: 110, xticks: [0, 3000, 6000, 9000], yticks: [0, 25, 50, 75, 100], extra: (X, Y) => `<circle cx="${X(h)}" cy="${Y(p)}" r="7" fill="var(--acc)"/>` });
      H.$('.ro', body).innerHTML = `<p>Height: <b>${h.toLocaleString('en-IN')} m</b></p><p>Air pressure: <b>${H.n(p, 1)} kPa</b> (${H.n(p / 101.325 * 100, 0)}% of sea level)</p><p>Water boils at about <b>${H.n(bpAccurate(p), 1)} °C</b></p>`; };
    H.$('#alt', body).addEventListener('input', () => { H.$('#alt-o', body).textContent = H.$('#alt', body).value + ' m'; draw(); });
    body.addEventListener('click', e => { const b = e.target.closest('[data-h]'); if (b) { H.$('#alt', body).value = b.dataset.h; H.$('#alt-o', body).textContent = b.dataset.h + ' m'; draw(); } }); draw();
  }
};
