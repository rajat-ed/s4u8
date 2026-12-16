/* =====================================================================
   Simulations in the style of PhET: change a quantity, watch the model
   respond at once, and read the numbers.
   ===================================================================== */

/* ---------- Build an atom ---------- */
H.STABLE_N = { 1: [0, 1], 2: [1, 2], 3: [3, 4], 4: [5], 5: [5, 6], 6: [6, 7], 7: [7, 8], 8: [8, 9, 10], 9: [10], 10: [10, 11, 12], 11: [12], 12: [12, 13, 14], 13: [14], 14: [14, 15, 16], 15: [16], 16: [16, 17, 18, 20], 17: [18, 20], 18: [18, 20, 22], 19: [20, 22], 20: [20, 22, 23, 24, 26, 28] };
IX.buildAtom = {
  title: 'Build an atom', code: ['C9.1'], tag: 'Simulation', activity: ['C9-A1'], assess: ['C9-S1'], goal: 'Add or remove protons, neutrons and electrons. Watch the element, mass number and charge change, then try the challenges.',
  notice: 'Only the number of protons decides the element. Neutrons change the mass number (making isotopes); electrons change the charge (making ions).',
  alt: '<ul><li>Protons decide the element: 1 hydrogen, 6 carbon, 8 oxygen, 11 sodium, 17 chlorine.</li><li>Mass number = protons + neutrons. Carbon with 6 neutrons is carbon-12; with 7 it is carbon-13.</li><li>Charge = protons − electrons. Sodium with 11 protons and 10 electrons is the ion Na⁺; chlorine with 17 protons and 18 electrons is Cl⁻.</li><li>Only some neutron numbers give a stable nucleus, for example 6 or 7 for carbon.</li></ul>',
  init(body) {
    const st = { p: 6, n: 6, e: 6 }, mx = { p: 20, n: 28, e: 20 };
    const ch = [['Carbon-12 atom (neutral)', 6, 6, 6], ['An oxygen atom with mass number 16', 8, 8, 8], ['Sodium ion Na⁺ with mass number 23', 11, 12, 10], ['Chloride ion Cl⁻ with mass number 35', 17, 18, 18], ['Hydrogen-2 (deuterium) atom', 1, 1, 1]];
    let ci = 0;
    body.innerHTML = `<div class="simrow"><div class="ba"></div><div><div class="bac"></div><div class="readout ro" aria-live="polite"></div></div></div>
      <div class="readout" style="margin-top:10px"><p style="margin:0"><b>Challenge:</b> <span class="chl"></span></p><div class="ctl" style="margin:6px 0 0"><button class="btn sm pri" data-b="chk" type="button">Check</button><button class="btn sm" data-b="next" type="button">Next challenge</button></div><div class="out" aria-live="polite"></div></div>`;
    const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join(''), sub = n => String(n).split('').map(d => '₀₁₂₃₄₅₆₇₈₉'[d]).join('');
    const draw = () => {
      const { p, n, e } = st, el = H.EL[p], A = p + n, q = p - e, sh = H.shells(Math.min(20, e));
      const N = p + n, parts = []; let a = 0, b = 0; for (let i = 0; i < N; i++) { if (b >= n || (a < p && (a + 0.5) / p <= (b + 0.5) / n)) { parts.push('p'); a++; } else { parts.push('n'); b++; } }
      const nuc = parts.map((t, i) => { const r = 6 * Math.sqrt(i + 0.5), a = i * 2.39996; return `<circle cx="${(160 + r * Math.cos(a)).toFixed(1)}" cy="${(160 + r * Math.sin(a)).toFixed(1)}" r="6.5" fill="${t === 'p' ? '#e53935' : '#9e9e9e'}" stroke="#fff" stroke-width="1"/>`; }).join('');
      const rings = [52, 82, 112, 142], shells = sh.map((cnt, i) => `<g class="orb" style="transform-origin:160px 160px;animation:spin ${18 + i * 8}s linear infinite">${Array.from({ length: cnt }, (_, j) => { const a = j / cnt * 2 * Math.PI + i; return `<circle cx="${(160 + rings[i] * Math.cos(a)).toFixed(1)}" cy="${(160 + rings[i] * Math.sin(a)).toFixed(1)}" r="6" fill="#1e88e5" stroke="#fff"/>`; }).join('')}</g>`).join('');
      H.$('.ba', body).innerHTML = `<svg viewBox="0 0 320 320" role="img" aria-label="Atom with ${p} protons, ${n} neutrons and ${e} electrons">${rings.map(r => `<circle cx="160" cy="160" r="${r}" fill="none" stroke="var(--line)" stroke-dasharray="3 4"/>`).join('')}${nuc}${shells}</svg>`;
      H.$('.bac', body).innerHTML = [['p', 'Protons', 'var(--bad)'], ['n', 'Neutrons', 'var(--mut)'], ['e', 'Electrons', 'var(--blue)']].map(x => `<div style="display:flex;align-items:center;gap:8px;margin:6px 0"><span style="font-weight:700;color:${x[2]};flex:1">${x[1]}: <output style="color:var(--ink)">${st[x[0]]}</output></span><button class="btn sm" type="button" data-d="${x[0]}" data-v="-1" aria-label="Remove one ${x[1].toLowerCase().slice(0, -1)}">−</button><button class="btn sm" type="button" data-d="${x[0]}" data-v="1" aria-label="Add one ${x[1].toLowerCase().slice(0, -1)}">+</button></div>`).join('');
      const stable = p && (H.STABLE_N[p] || []).includes(n);
      H.$('.ro', body).innerHTML = p ? `<p style="font-size:1.3em;margin:0"><b>${el[1]}</b>&nbsp; <span style="font-size:1.1em">${sup(A)}${sub(p)}${el[0]}${q ? (Math.abs(q) > 1 ? sup(Math.abs(q)) : '') + (q > 0 ? '⁺' : '⁻') : ''}</span></p><p>Atomic number Z = <b>${p}</b></p><p>Mass number A = ${p} + ${n} = <b>${A}</b></p><p>Charge = ${p} − ${e} = <b>${q > 0 ? '+' : ''}${q}</b>: ${q === 0 ? 'a neutral atom' : q > 0 ? 'a positive ion' : 'a negative ion'}</p><p>Shells: ${sh.join(', ') || 'none'}</p><p>Nucleus: <b>${stable ? 'stable' : 'unstable'}</b>${stable ? '' : ` (stable ${el[1].toLowerCase()} has ${(H.STABLE_N[p] || []).join(' or ')} neutrons)`}</p>` : '<p>No protons: this is not an element yet. Add a proton.</p>';
      H.$('.chl', body).textContent = ch[ci][0];
    };
    body.addEventListener('click', ev => { const b = ev.target.closest('[data-d]'), c = ev.target.closest('[data-b]');
      if (b) { const k = b.dataset.d; st[k] = Math.max(0, Math.min(mx[k], st[k] + +b.dataset.v)); draw(); const again = H.$(`[data-d="${k}"][data-v="${b.dataset.v}"]`, body); if (again) again.focus(); H.$('.out', body).innerHTML = ''; }
      if (c && c.dataset.b === 'chk') { const t = ch[ci], ok = st.p === t[1] && st.n === t[2] && st.e === t[3]; H.$('.out', body).innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? 'Correct.' : `Not quite. You need ${t[1]} protons, ${t[2]} neutrons and ${t[3]} electrons.`}</div>`; }
      if (c && c.dataset.b === 'next') { ci = (ci + 1) % ch.length; H.$('.out', body).innerHTML = ''; draw(); } });
    draw();
  }
};

/* ---------- Hydraulic press ---------- */
IX.hydraulicSim = {
  title: 'Hydraulic lift', code: ['C6.3'], tag: 'Simulation', activity: ['C6-A5'], goal: 'Choose the piston sizes and the push on the small piston, then pump to lift the load.',
  notice: 'The pressure under both pistons is the same, so F₂ = F₁ × A₂ ÷ A₁. The big piston gains force but moves a shorter distance: d₂ = d₁ × A₁ ÷ A₂.',
  alt: '<p>A small piston (area A₁) and a large piston (area A₂) are joined by a pipe full of oil. Pushing the small piston with force F₁ makes pressure P = F₁ ÷ A₁, which is passed equally through the oil. The large piston feels F₂ = P × A₂. Example: F₁ = 200 N on 10 cm² gives 200,000 Pa; on a 500 cm² piston that is 10,000 N, enough to lift a 1,000 kg car (weight 9,800 N). Each 10 cm push lifts it 10 × 10 ÷ 500 = 0.2 cm.</p>',
  init(body) {
    const loads = { bike: ['Motorbike', 150], car: ['Car', 1000], bus: ['Minibus', 3000] };
    let load = 'car', h = 0, anim = 0, busy = false;
    body.innerHTML = `<div class="simrow"><div class="hy"></div><div>${H.slider('hyF', 'Push on small piston F₁', 20, 300, 10, 200, 'N')}${H.slider('hyA1', 'Small piston area A₁', 5, 40, 5, 10, 'cm²')}${H.slider('hyA2', 'Large piston area A₂', 100, 1000, 50, 500, 'cm²')}<div class="tog">${Object.keys(loads).map(k => `<button type="button" data-l="${k}">${loads[k][0]} (${loads[k][1].toLocaleString('en-IN')} kg)</button>`).join('')}</div><div class="ctl"><button class="btn pri" type="button" data-h="pump">Pump once</button><button class="btn" type="button" data-h="reset">Lower to start</button></div><div class="readout ro" aria-live="polite"></div></div></div>`;
    const v = id => +H.$('#' + id, body).value;
    const draw = (push = 0) => {
      const F1 = v('hyF'), A1 = v('hyA1'), A2 = v('hyA2'), P = F1 / (A1 / 1e4), F2 = P * A2 / 1e4, W = loads[load][1] * 9.8, lifts = F2 >= W;
      const w1 = 10 + Math.sqrt(A1) * 4, w2 = 30 + Math.sqrt(A2) * 4.2, y0 = 150, lift = Math.min(60, h * 6), x1 = 70, x2 = 300;
      const top1 = y0 - 20 + push * 30, top2 = y0 - 20 - lift;
      const car = load === 'bike' ? `<g transform="translate(${x2 - 28} ${top2 - 34})"><circle cx="8" cy="26" r="8" fill="#263238"/><circle cx="48" cy="26" r="8" fill="#263238"/><path d="M8 26L22 10h16l10 16" stroke="#c62828" stroke-width="6" fill="none"/></g>` : load === 'car' ? `<g transform="translate(${x2 - 48} ${top2 - 40})"><rect y="12" width="96" height="20" rx="6" fill="#1565c0"/><path d="M18 12l12-12h34l14 12z" fill="#1e88e5"/><circle cx="22" cy="34" r="8" fill="#263238"/><circle cx="74" cy="34" r="8" fill="#263238"/></g>` : `<g transform="translate(${x2 - 60} ${top2 - 52})"><rect width="120" height="44" rx="6" fill="#ef6c00"/><rect x="8" y="6" width="100" height="14" fill="#ffe0b2"/><circle cx="26" cy="46" r="8" fill="#263238"/><circle cx="96" cy="46" r="8" fill="#263238"/></g>`;
      H.$('.hy', body).innerHTML = `<svg viewBox="0 0 400 260" role="img" aria-label="Hydraulic lift: small piston on the left, large piston with the load on the right">
        <path d="M${x1 - w1 / 2} ${top1}V230H${x2 + w2 / 2}V${top2}H${x2 - w2 / 2}V210H${x1 + w1 / 2}V${top1}z" fill="#ffca28" opacity=".85"/>
        <path d="M${x1 - w1 / 2 - 4} 40V234H${x2 + w2 / 2 + 4}V40M${x2 - w2 / 2 - 4} 40V206H${x1 + w1 / 2 + 4}V40" fill="none" stroke="#546e7a" stroke-width="4"/>
        <rect x="${x1 - w1 / 2}" y="${top1 - 10}" width="${w1}" height="10" fill="#455a64"/><rect x="${x1 - 3}" y="${top1 - 60}" width="6" height="50" fill="#455a64"/>
        <path d="M${x1} ${top1 - 98}v26" stroke="#c62828" stroke-width="5" marker-end="url(#hyar)"/><text x="${x1 + 10}" y="${top1 - 80}" font-size="13" font-weight="700" fill="#c62828">F₁ = ${F1} N</text>
        <rect x="${x2 - w2 / 2}" y="${top2 - 10}" width="${w2}" height="10" fill="#455a64"/>${car}
        <text x="${x2 - w2 / 2}" y="252" font-size="12" fill="currentColor">A₂ = ${A2} cm²</text><text x="${x1 - w1 / 2 - 6}" y="252" font-size="12" fill="currentColor">A₁ = ${A1} cm²</text>
        <defs><marker id="hyar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5 0 10z" fill="#c62828"/></marker></defs></svg>`;
      H.$('.ro', body).innerHTML = `<p>Pressure P = F₁ ÷ A₁ = ${F1} ÷ ${H.n(A1 / 1e4, 4)} m² = <b>${H.n(P, 0)} Pa</b></p><p>Force on large piston F₂ = P × A₂ = <b>${H.n(F2, 0)} N</b> (${H.n(A2 / A1, 1)} times F₁)</p><p>Weight of the ${loads[load][0].toLowerCase()} = ${loads[load][1]} × 9.8 = <b>${H.n(W, 0)} N</b></p><p>${lifts ? `Enough force. Each 10 cm push lifts it <b>${H.n(10 * A1 / A2, 2)} cm</b>.` : '<b>Not enough force</b>: push harder or use a bigger large piston.'}</p><p>Height lifted so far: <b>${H.n(h, 1)} cm</b></p>`;
      H.$$('[data-l]', body).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === load)));
      return { lifts, A1, A2 };
    };
    ['hyF', 'hyA1', 'hyA2'].forEach(id => H.$('#' + id, body).addEventListener('input', () => { H.$('#' + id + '-o', body).textContent = H.$('#' + id, body).value + (id === 'hyF' ? ' N' : ' cm²'); draw(); }));
    let loop = null;
    body.addEventListener('click', e => { const l = e.target.closest('[data-l]'), b = e.target.closest('[data-h]');
      if (l) { load = l.dataset.l; draw(); }
      if (b && b.dataset.h === 'reset') { h = 0; draw(); }
      if (b && b.dataset.h === 'pump' && !busy) { busy = true; const r = draw(), dh = r.lifts ? 10 * r.A1 / r.A2 : 0, h0 = h; let t = 0;
        if (loop) loop.destroy(); loop = H.anim(body, dt => { t += dt; const u = Math.min(1, t / 0.8), push = u < 0.5 ? u * 2 : 2 - u * 2; h = h0 + dh * Math.min(1, u * 2); draw(push); if (u >= 1) { busy = false; loop.destroy(); loop = null; draw(); } }); } });
    draw();
    return { destroy() { if (loop) loop.destroy(); } };
  }
};

/* ---------- Plane, concave and convex mirrors ---------- */
IX.mirrorRays = {
  title: 'Light rays on mirrors', code: ['C7.2.1'], tag: 'Simulation', activity: ['C7-A7'], goal: 'Shine light at a plane, concave or convex mirror. Change the angle, the curve and the width of the beam.',
  notice: 'At every point the angle of incidence equals the angle of reflection. A concave mirror brings parallel rays together at its focus F; a convex mirror spreads them out so they seem to come from a focus behind it. In both, f = R ÷ 2.',
  alt: '<ul><li><b>Plane mirror:</b> a ray at angle i to the normal reflects at the same angle r on the other side.</li><li><b>Concave mirror:</b> rays parallel to the principal axis reflect and meet at the principal focus F, halfway between the pole P and the centre of curvature C. Rays far from the axis cross a little closer to the mirror.</li><li><b>Convex mirror:</b> parallel rays reflect and spread out; traced backwards (dashed) they seem to come from a virtual focus F behind the mirror, halfway to C.</li></ul>',
  init(body) {
    let mode = 'concave';
    body.innerHTML = `<div class="seg" role="group" aria-label="Mirror"><button data-mm="plane" type="button">Plane</button><button data-mm="concave" type="button">Concave</button><button data-mm="convex" type="button">Convex</button></div><div class="mr" style="margin-top:8px"></div><div class="mrc"></div><div class="readout ro" aria-live="polite"></div>`;
    const ctl = () => { H.$('.mrc', body).innerHTML = mode === 'plane' ? H.slider('mri', 'Angle of incidence', 0, 80, 1, 35, '°') : `${H.slider('mrR', 'Radius of curvature R', 120, 360, 10, 240, 'mm')}${H.slider('mrw', 'Width of the beam', 20, 100, 5, 60, '%')}`;
      H.$$('.mrc input', body).forEach(i => i.addEventListener('input', () => { H.$('#' + i.id + '-o', body).textContent = i.value + (i.id === 'mri' ? '°' : i.id === 'mrR' ? ' mm' : '%'); draw(); })); };
    const ray = (pts, c, dash) => `<polyline points="${pts.map(p => p.map(x => x.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="2.2"${dash ? ' stroke-dasharray="6 5"' : ''} marker-mid="url(#mrA)"/>`;
    const draw = () => {
      H.$$('[data-mm]', body).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mm === mode)));
      const W = 560, Hh = 300, cy = 150; let s = '', ro = '';
      if (mode === 'plane') { const i = +H.$('#mri', body).value * Math.PI / 180, px = 280, py = 230, L = 190;
        const a = [px - L * Math.sin(i), py - L * Math.cos(i)], b = [px + L * Math.sin(i), py - L * Math.cos(i)];
        s += `<rect x="60" y="${py}" width="440" height="10" fill="#90a4ae"/><path d="M60 ${py + 10}h440" stroke="#455a64" stroke-width="2"/>${Array.from({ length: 22 }, (_, k) => `<path d="M${66 + k * 20} ${py + 10}l-8 10" stroke="#455a64"/>`).join('')}
          <path d="M${px} ${py}V40" stroke="#78909c" stroke-dasharray="5 5"/><text x="${px + 6}" y="52" font-size="13" fill="currentColor">Normal</text>
          ${ray([a, [(a[0] + px) / 2, (a[1] + py) / 2], [px, py]], '#e53935')}${ray([[px, py], [(b[0] + px) / 2, (b[1] + py) / 2], b], '#e53935')}
          <path d="M${px} ${py - 60}A60 60 0 0 0 ${px - 60 * Math.sin(i)} ${py - 60 * Math.cos(i)}" fill="none" stroke="#1e88e5" stroke-width="2"/><path d="M${px} ${py - 70}A70 70 0 0 1 ${px + 70 * Math.sin(i)} ${py - 70 * Math.cos(i)}" fill="none" stroke="#43a047" stroke-width="2"/>
          <text x="${px - 26 - 40 * Math.sin(i / 2)}" y="${py - 82}" font-size="15" font-weight="700" fill="#1e88e5">i</text><text x="${px + 18 + 40 * Math.sin(i / 2)}" y="${py - 82}" font-size="15" font-weight="700" fill="#43a047">r</text>`;
        ro = `<p>Angle of incidence i = <b>${Math.round(i * 180 / Math.PI)}°</b>; angle of reflection r = <b>${Math.round(i * 180 / Math.PI)}°</b>. The incident ray, the normal and the reflected ray lie in one plane.</p>`;
      } else {
        const R = +H.$('#mrR', body).value, w = +H.$('#mrw', body).value / 100, sc = 1, xp = 440, cav = mode === 'concave', C = cav ? xp - R * sc : xp + R * sc, F = cav ? xp - R * sc / 2 : xp + R * sc / 2;
        const hm = Math.min(R * 0.85, 130), arc = []; for (let k = 0; k <= 40; k++) { const y = -hm + k / 40 * 2 * hm, x = cav ? C + Math.sqrt(R * R - y * y) : C - Math.sqrt(R * R - y * y); arc.push([x, cy + y]); }
        s += `<path d="M10 ${cy}H${W - 10}" stroke="#90a4ae" stroke-dasharray="4 4"/><polyline points="${arc.map(p => p.join(',')).join(' ')}" fill="none" stroke="#455a64" stroke-width="5"/>`;
        const n = 7, hs = Array.from({ length: n }, (_, k) => (k - (n - 1) / 2) / ((n - 1) / 2) * hm * w * 0.95); const cross = [];
        hs.forEach(h => { const y = h, hx = cav ? C + Math.sqrt(R * R - y * y) : C - Math.sqrt(R * R - y * y), nx = (cav ? C - hx : hx - C) / R, ny = (cav ? -y : y) / R, d = [1, 0], dot = d[0] * nx + d[1] * ny, rx = d[0] - 2 * dot * nx, ry = d[1] - 2 * dot * ny;
          const end = [hx + rx * 600, cy + y + ry * 600];
          s += ray([[10, cy + y], [(10 + hx) / 2, cy + y], [hx, cy + y]], '#e53935') + ray([[hx, cy + y], [hx + rx * 120, cy + y + ry * 120], end], '#e53935');
          if (!cav) s += `<path d="M${hx} ${cy + y}L${hx - rx * 300} ${cy + y - ry * 300}" stroke="#e53935" stroke-width="1.5" stroke-dasharray="5 5" opacity=".7"/>`;
          if (Math.abs(y) > 1) cross.push(hx - y * rx / ry); });
        const mark = (x, t, c) => x > 0 && x < W ? `<circle cx="${x}" cy="${cy}" r="5" fill="${c}"/><text x="${x - 5}" y="${cy + 24}" font-size="15" font-weight="700" fill="${c}">${t}</text>` : '';
        s += mark(xp, 'P', '#455a64') + mark(F, 'F', '#1e88e5') + mark(C, 'C', '#6a1b9a') + `<rect x="0" y="0" width="${W}" height="${Hh}" fill="none"/>`;
        const near = cross.length ? Math.min(...cross.map(x => Math.abs(xp - x))) : R / 2;
        ro = `<p>Radius of curvature R = <b>${R} mm</b>, so focal length f = R ÷ 2 = <b>${R / 2} mm</b>.</p><p>${cav ? 'The reflected rays meet at F, in front of the mirror: a <b>real</b> focus.' : 'The reflected rays spread out. Traced back (dashed) they meet at F behind the mirror: a <b>virtual</b> focus.'}</p>${w > 0.7 ? `<p>Wide beam: the outer rays cross about ${H.n(near, 0)} mm from the mirror, a little short of F. Real mirrors for torches and telescopes are made parabolic to avoid this.</p>` : ''}`;
      }
      H.$('.mr', body).innerHTML = `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Rays reflecting from a ${mode} mirror"><defs><marker id="mrA" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 1L9 5 0 9z" fill="#e53935"/></marker></defs>${s}</svg>`;
      H.$('.ro', body).innerHTML = ro;
    };
    body.addEventListener('click', e => { const b = e.target.closest('[data-mm]'); if (b) { mode = b.dataset.mm; ctl(); draw(); } });
    ctl(); draw();
  }
};

/* ---------- Echo ---------- */
IX.echoSim = {
  title: 'Measure the speed of sound with an echo', code: ['C7.3'], tag: 'Simulation', goal: 'Set the distance to a cliff and the air temperature, clap, and time the echo.',
  notice: 'Sound goes to the cliff and back, so distance = speed × time ÷ 2. Sound travels faster in warmer air: about 331 m/s at 0 °C, plus 0.6 m/s for each degree. An echo closer than about 17 m returns in less than 0.1 s and merges with the clap.',
  alt: '<p>A student claps facing a cliff. The sound wave travels to the cliff, reflects and returns. With the cliff 170 m away and air at 25 °C (speed 346 m/s) the echo returns after 2 × 170 ÷ 346 = 0.98 s. At 10 m the echo returns after 0.06 s, too soon to hear separately.</p>',
  init(body) {
    body.innerHTML = `<div class="ec"></div>${H.slider('ecd', 'Distance to the cliff', 5, 400, 5, 170, 'm')}${H.slider('ect', 'Air temperature', -10, 40, 1, 25, '°C')}<div class="ctl"><button class="btn pri" type="button" data-e="clap">Clap</button></div><div class="readout ro" aria-live="polite"></div>`;
    let t = -1, loop = null, res = null;
    const v = () => 331 + 0.6 * +H.$('#ect', body).value, d = () => +H.$('#ecd', body).value;
    const draw = () => { const D = d(), V = v(), T = 2 * D / V, cx = 60 + Math.min(1, D / 400) * 420;
      let wave = ''; if (t >= 0) { const s = V * t, out = s <= D, x = out ? 60 + (s / D) * (cx - 60) : cx - ((s - D) / D) * (cx - 60); if (s < 2 * D) wave = `<path d="M${x} 70Q${x + (out ? 18 : -18)} 120 ${x} 170" fill="none" stroke="#1e88e5" stroke-width="4"/><path d="M${x + (out ? -12 : 12)} 80Q${x + (out ? 4 : -4)} 120 ${x + (out ? -12 : 12)} 160" fill="none" stroke="#1e88e5" stroke-width="2" opacity=".5"/>`; }
      H.$('.ec', body).innerHTML = `<svg viewBox="0 0 540 220" role="img" aria-label="A student ${H.n(D, 0)} m from a cliff"><rect y="190" width="540" height="30" fill="#a5d6a7"/><g transform="translate(30 110)"><circle cx="10" cy="10" r="10" fill="#6d4c41"/><path d="M10 20v40M10 60l-10 20M10 60l10 20M10 30l16 -6M10 30l16 6" stroke="#37474f" stroke-width="5" stroke-linecap="round"/></g><path d="M${cx} 190V40l30 -10l40 10V190z" fill="#8d6e63"/><path d="M60 205H${cx}" stroke="#455a64" marker-start="url(#ecA)" marker-end="url(#ecA)"/><text x="${(60 + cx) / 2 - 20}" y="202" font-size="13" fill="#263238">${D} m</text>${wave}<defs><marker id="ecA" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5 0 10z" fill="#455a64"/></marker></defs></svg>`;
      const live = t >= 0 ? `<p>Timer: <b>${H.n(Math.min(t, T), 2)} s</b></p>` : '';
      H.$('.ro', body).innerHTML = `<p>Speed of sound at ${H.$('#ect', body).value} °C: v = 331 + 0.6 × ${H.$('#ect', body).value} = <b>${H.n(V, 1)} m/s</b></p>${live}${res ? `<p>Echo heard after <b>${H.n(res.T, 2)} s</b>. Distance = v × t ÷ 2 = ${H.n(res.V, 1)} × ${H.n(res.T, 2)} ÷ 2 = <b>${H.n(res.V * res.T / 2, 0)} m</b>.</p>${res.T < 0.1 ? '<p><b>Too close:</b> the echo returns in under 0.1 s, so it merges with the clap and is not heard separately.</p>' : ''}` : ''}`; };
    ['ecd', 'ect'].forEach(id => H.$('#' + id, body).addEventListener('input', () => { H.$('#' + id + '-o', body).textContent = H.$('#' + id, body).value + (id === 'ecd' ? ' m' : ' °C'); res = null; draw(); }));
    body.addEventListener('click', e => { if (!e.target.closest('[data-e]')) return; res = null; t = 0; const T = 2 * d() / v(), V = v();
      if (loop) loop.destroy(); loop = H.anim(body, dt => { t += dt; if (t >= T) { res = { T, V }; t = -1; draw(); loop.destroy(); loop = null; } else draw(); }); });
    draw();
    return { destroy() { if (loop) loop.destroy(); } };
  }
};

/* ---------- Acid solutions ---------- */
IX.acidSim = {
  title: 'Strong and weak acids in water', code: ['C10.1'], tag: 'Simulation', activity: ['C10-A1'], goal: 'Choose an acid and its concentration. Watch the particles, the pH meter, the bulb and the indicator, and drop in magnesium.',
  notice: 'A strong acid such as hydrochloric acid splits completely into ions, so it has a low pH, conducts well and fizzes fast with magnesium. A weak acid such as vinegar splits only a little, so at the same concentration it has a higher pH.',
  alt: '<ul><li>Water: pH 7, almost no ions, the bulb stays dark, universal indicator green.</li><li>Hydrochloric acid 0.1 mol/L: every HCl splits into H⁺ and Cl⁻; pH 1; the bulb glows brightly; indicator red; magnesium fizzes fast, giving hydrogen gas.</li><li>Acetic acid (vinegar) 0.1 mol/L: only about 1 in 75 molecules splits; pH about 2.9; the bulb glows dimly; indicator orange; magnesium fizzes slowly.</li><li>Diluting an acid ten times raises the pH of a strong acid by 1.</li></ul>',
  init(body) {
    const KA = 1.8e-5; let kind = 'hcl', mg = false, parts = [], bubbles = [];
    body.innerHTML = `<div class="tog"><button type="button" data-k="w">Pure water</button><button type="button" data-k="hcl">Hydrochloric acid (strong)</button><button type="button" data-k="ac">Acetic acid, vinegar (weak)</button></div>${H.slider('acc', 'Concentration (log scale)', -3, 0, 0.5, -1, '')}<div class="simrow"><canvas class="accv" width="560" height="340" style="width:100%;height:auto;border-radius:10px" role="img" aria-label="Particles in the solution"></canvas><div><div class="ctl"><button class="btn sm" type="button" data-m="1">Add magnesium ribbon</button></div><div class="readout ro" aria-live="polite"></div><div class="legend" style="margin-top:8px"><span><i style="background:#e53935"></i>H⁺ ion</span><span><i style="background:#1e88e5"></i>Acid anion (Cl⁻ or CH₃COO⁻)</span><span><i style="background:#8e24aa"></i>Whole acid molecule</span></div></div></div>`;
    const cv = H.$('.accv', body), cx = cv.getContext('2d'), R = H.rnd(21);
    const conc = () => Math.pow(10, +H.$('#acc', body).value);
    const chem = () => { const c = conc(); if (kind === 'w') return { h: 1e-7, ions: 0, mol: 0, pH: 7 }; if (kind === 'hcl') return { h: c, ions: 1, mol: 0, pH: -Math.log10(c) }; const h = (-KA + Math.sqrt(KA * KA + 4 * KA * c)) / 2; return { h, ions: h / c, mol: 1 - h / c, pH: -Math.log10(h) }; };
    const uiCol = pH => pH < 2 ? '#d32f2f' : pH < 3.5 ? '#f4511e' : pH < 5 ? '#fb8c00' : pH < 6.5 ? '#fdd835' : pH < 7.5 ? '#43a047' : '#1e88e5';
    const rebuild = () => { const c = chem(), units = kind === 'w' ? 0 : Math.round(8 + 32 * (+H.$('#acc', body).value + 3) / 3); parts = [];
      let ionUnits = kind === 'hcl' ? units : kind === 'ac' ? Math.max(units ? 1 : 0, Math.round(units * c.ions)) : 0;
      for (let i = 0; i < units; i++) { const ion = i < ionUnits, x = 30 + R() * 370, y = 60 + R() * 250; if (ion) { parts.push({ t: 'h', x, y, vx: R() - 0.5, vy: R() - 0.5 }); parts.push({ t: 'a', x: x + 20, y: y + 10, vx: R() - 0.5, vy: R() - 0.5 }); } else parts.push({ t: 'm', x, y, vx: R() - 0.5, vy: R() - 0.5 }); }
      for (let i = 0; i < 26; i++) parts.push({ t: 'w', x: 30 + R() * 370, y: 60 + R() * 250, vx: R() - 0.5, vy: R() - 0.5 });
      const ind = uiCol(c.pH), lit = kind === 'w' ? 'stays blue' : 'turns red', bright = kind === 'w' ? 0 : Math.min(1, (Math.log10(c.h) + 4) / 4);
      H.$('.ro', body).innerHTML = `<p>Concentration: <b>${H.n(conc(), 3)} mol/L</b></p><p>pH = <b>${H.n(c.pH, 1)}</b></p><p>Universal indicator: <span style="display:inline-block;width:1.2em;height:1em;border-radius:3px;vertical-align:middle;background:${ind}"></span> · blue litmus ${lit}</p><p>Bulb: <b>${bright > 0.6 ? 'bright' : bright > 0.15 ? 'dim' : 'off'}</b> (ions carry the current)</p>${kind === 'ac' ? `<p>Only about <b>${H.n(c.ions * 100, 1)}%</b> of the acetic acid molecules split into ions.</p>` : kind === 'hcl' ? '<p>All the HCl molecules split into H⁺ and Cl⁻ ions.</p>' : '<p>Pure water has almost no ions.</p>'}`;
      H.$$('[data-k]', body).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === kind)));
      return { c, bright, ind }; };
    let state = rebuild();
    const frame = dt => { const W = cv.width, Hh = cv.height; cx.clearRect(0, 0, W, Hh);
      cx.fillStyle = state.ind + '33'; cx.fillRect(20, 50, 390, 270); cx.strokeStyle = '#546e7a'; cx.lineWidth = 4; cx.beginPath(); cx.moveTo(20, 30); cx.lineTo(20, 320); cx.lineTo(410, 320); cx.lineTo(410, 30); cx.stroke();
      parts.forEach(p => { p.vx += (R() - 0.5) * 0.4; p.vy += (R() - 0.5) * 0.4; p.vx *= 0.96; p.vy *= 0.96; p.x += p.vx * dt * 60; p.y += p.vy * dt * 60; if (p.x < 32 || p.x > 398) p.vx *= -1; if (p.y < 62 || p.y > 308) p.vy *= -1; p.x = Math.max(32, Math.min(398, p.x)); p.y = Math.max(62, Math.min(308, p.y));
        cx.beginPath(); if (p.t === 'w') { cx.fillStyle = '#90a4ae55'; cx.arc(p.x, p.y, 4, 0, 6.283); cx.fill(); return; }
        if (p.t === 'm') { cx.fillStyle = '#8e24aa'; cx.arc(p.x - 5, p.y, 7, 0, 6.283); cx.arc(p.x + 6, p.y, 5, 0, 6.283); cx.fill(); return; }
        cx.fillStyle = p.t === 'h' ? '#e53935' : '#1e88e5'; cx.arc(p.x, p.y, p.t === 'h' ? 5 : 8, 0, 6.283); cx.fill(); });
      const b = state.bright, bx = 490, by = 110; cx.strokeStyle = '#455a64'; cx.lineWidth = 3; cx.beginPath(); cx.moveTo(380, 80); cx.lineTo(380, 20); cx.lineTo(bx, 20); cx.lineTo(bx, by - 30); cx.moveTo(60, 80); cx.lineTo(60, 10); cx.lineTo(530, 10); cx.lineTo(530, by); cx.lineTo(bx + 14, by); cx.stroke();
      cx.fillStyle = `rgba(255,${200 + 55 * b},${60 * (1 - b)},${0.15 + 0.85 * b})`; cx.beginPath(); cx.arc(bx, by - 10, 22, 0, 6.283); cx.fill(); cx.strokeStyle = '#455a64'; cx.stroke();
      if (b > 0.1) { cx.strokeStyle = `rgba(255,200,0,${b})`; cx.lineWidth = 2; for (let k = 0; k < 8; k++) { const a = k * 0.785; cx.beginPath(); cx.moveTo(bx + 28 * Math.cos(a), by - 10 + 28 * Math.sin(a)); cx.lineTo(bx + 38 * Math.cos(a), by - 10 + 38 * Math.sin(a)); cx.stroke(); } }
      cx.fillStyle = '#607d8b'; cx.fillRect(55, 80, 10, 150); cx.fillRect(375, 80, 10, 150);
      cx.fillStyle = '#263238'; cx.font = 'bold 22px system-ui'; cx.fillText(`pH ${H.n(state.c.pH, 1)}`, 440, 220); cx.font = '14px system-ui'; cx.fillText('pH meter', 440, 240);
      if (mg) { cx.fillStyle = '#b0bec5'; cx.fillRect(200, 290, 70, 10); const rate = kind === 'w' ? 0 : Math.max(0.02, Math.min(1, (Math.log10(state.c.h) + 4) / 4)); if (R() < rate * 1.2) bubbles.push({ x: 205 + R() * 60, y: 286, r: 2 + R() * 3 });
        bubbles.forEach(q => { q.y -= dt * 90; cx.strokeStyle = '#ffffffcc'; cx.lineWidth = 1.5; cx.beginPath(); cx.arc(q.x + Math.sin(q.y / 9) * 2, q.y, q.r, 0, 6.283); cx.stroke(); }); bubbles = bubbles.filter(q => q.y > 55);
        cx.fillStyle = '#263238'; cx.font = '13px system-ui'; cx.fillText(kind === 'w' ? 'No reaction' : 'Bubbles of hydrogen gas', 160, 44); } };
    const loop = H.anim(cv, frame);
    H.$('#acc', body).addEventListener('input', () => { H.$('#acc-o', body).textContent = H.n(conc(), 3) + ' mol/L'; state = rebuild(); });
    H.$('#acc-o', body).textContent = H.n(conc(), 3) + ' mol/L';
    body.addEventListener('click', e => { const k = e.target.closest('[data-k]'), m = e.target.closest('[data-m]'); if (k) { kind = k.dataset.k; bubbles = []; state = rebuild(); } if (m) { mg = !mg; bubbles = []; m.textContent = mg ? 'Remove magnesium' : 'Add magnesium ribbon'; } });
    return { destroy() { loop.destroy(); } };
  }
};

/* ---------- Why alloys are harder ---------- */
IX.alloyLayers = {
  title: 'Why alloys are harder than pure metals', code: ['C10.4'], tag: 'Simulation', activity: ['C10-A5'], goal: 'Push the top layers of atoms. Then add atoms of a different size and push again.',
  notice: 'In a pure metal all the atoms are the same size, so the layers slide over each other easily: the metal is soft and easy to bend. Atoms of a different size jam the layers, so the alloy is harder and stronger.',
  alt: '<p>A grid of identical copper atoms in neat rows. A push on the top half makes whole rows slide one place to the right, so pure copper bends easily. When larger zinc atoms (making brass) or tin atoms (making bronze) replace some copper atoms, the rows are no longer smooth; the push only shakes the layers and they spring back, so the alloy resists bending.</p>',
  init(body) {
    body.innerHTML = `${H.slider('alp', 'Atoms of a different size', 0, 30, 5, 0, '%')}<div class="ctl"><button class="btn pri" type="button" data-a="push">Push the top layers</button><button class="btn" type="button" data-a="reset">Reset</button></div><canvas class="alc" width="560" height="300" style="width:100%;height:auto;border-radius:10px;background:var(--surf)" role="img" aria-label="Layers of metal atoms"></canvas><div class="readout ro" aria-live="polite"></div>`;
    const cv = H.$('.alc', body), cx = cv.getContext('2d'), cols = 13, rows = 6, r = 18; let grid = [], shift = 0, target = 0, t = 0, push = false, slid = 0;
    const make = () => { const pc = +H.$('#alp', body).value / 100, R = H.rnd(5 + pc * 100); grid = []; for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) grid.push({ x, y, big: R() < pc }); shift = 0; target = 0; slid = 0; };
    const say = msg => { H.$('.ro', body).innerHTML = `<p>${H.fmt(msg)}</p>`; };
    const frame = dt => { cx.clearRect(0, 0, cv.width, cv.height); const pc = +H.$('#alp', body).value;
      if (push) { t += dt; if (pc === 0) { shift = Math.min(1, t / 1.2); if (t > 1.2) { push = false; slid++; say(`Correct: the layers slid over each other. A pure metal is soft, malleable and ductile. Pushes so far: ${slid}.`); } } else { shift = 0.18 * Math.sin(Math.min(t, 1.2) / 1.2 * Math.PI) * (1 - pc / 40); if (t > 1.2) { push = false; shift = 0; say(`The different-sized atoms jam the layers, so they spring back instead of sliding. With ${pc}% of other atoms the alloy is much harder.`); } } }
      grid.forEach(a => { const off = a.y < rows / 2 ? (slid + shift) * 2 * r : 0, X = 30 + a.x * 2 * r + off, Y = 40 + a.y * 2 * r * 0.95;
        cx.beginPath(); cx.fillStyle = a.big ? '#ab47bc' : '#e0a060'; cx.strokeStyle = a.big ? '#6a1b9a' : '#a1662f'; cx.lineWidth = 2; cx.arc(X, Y + (a.big ? -2 : 0), a.big ? r * 1.25 : r * 0.95, 0, 6.283); cx.fill(); cx.stroke(); });
      cx.strokeStyle = '#c62828'; cx.setLineDash([6, 5]); cx.beginPath(); cx.moveTo(10, 40 + (rows / 2 - 0.5) * 2 * r * 0.95); cx.lineTo(cv.width - 10, 40 + (rows / 2 - 0.5) * 2 * r * 0.95); cx.stroke(); cx.setLineDash([]);
      if (push) { cx.fillStyle = '#c62828'; cx.beginPath(); cx.moveTo(8, 60); cx.lineTo(30, 75); cx.lineTo(8, 90); cx.fill(); } };
    const loop = H.anim(cv, frame);
    H.$('#alp', body).addEventListener('input', () => { H.$('#alp-o', body).textContent = H.$('#alp', body).value + ' %'; make(); say(+H.$('#alp', body).value ? 'Purple atoms of a different size are mixed in: this is now an alloy. Push the layers.' : 'Pure metal: every atom is the same size. Push the layers.'); });
    body.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; if (b.dataset.a === 'reset') { make(); say('Reset.'); } else if (!push) { if (slid >= 3) { say('The top layers have slid as far as they can here. Press Reset to start again.'); return; } push = true; t = 0; } });
    make(); say('Pure metal: every atom is the same size. Push the layers.');
    return { destroy() { loop.destroy(); } };
  }
};
