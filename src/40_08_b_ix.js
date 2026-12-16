/* =====================================================================
   MODULE 8 interactives
   ===================================================================== */
IX.magnetSort = {
  title: 'Magnetic or not?', code: ['C8.1.1'], activity: ['C8-A1'], goal: 'Sort each object by whether a magnet attracts it.',
  notice: 'Being a metal is not enough: only iron, nickel, cobalt and their alloys (such as steel) are magnetic.',
  alt: '<ul><li>Magnetic: iron nail, steel scissors, nickel coin core, cobalt, steel paper clip.</li><li>Non-magnetic: copper wire, aluminium foil, gold ring, plastic ruler, wooden pencil, glass.</li></ul>',
  init(body) { H.sorter(body, { bins: [{ id: 'm', label: 'Attracted' }, { id: 'n', label: 'Not attracted' }], items: [
    { id: 'a', text: 'Iron nail', bin: 'm' }, { id: 'b', text: 'Steel paper clip', bin: 'm' }, { id: 'c', text: 'Nickel', bin: 'm' }, { id: 'd', text: 'Cobalt', bin: 'm' },
    { id: 'e', text: 'Copper wire', bin: 'n', why: 'Copper is a metal but not magnetic.' }, { id: 'f', text: 'Aluminium foil', bin: 'n' }, { id: 'g', text: 'Gold ring', bin: 'n' }, { id: 'h', text: 'Plastic ruler', bin: 'n' }, { id: 'i', text: 'Wooden pencil', bin: 'n' }] }); }
};
IX.domainSim = {
  title: 'Molecular magnets', code: ['C8.1.2', 'C8.1.3'], activity: ['C8-A2'], assess: ['C8-S2'], goal: 'Stroke an iron bar with a magnet to line up its molecular magnets, then heat or hammer it.',
  notice: 'Each stroke lines up more molecular magnets; heating and hammering jumble them again.',
  alt: '<p>A grid of small arrows (molecular magnets) inside an iron bar. At first they point randomly and the bar is not magnetised. Each stroke in one direction turns more of them to point the same way, and the strength meter rises. Heating or hammering turns many back to random directions.</p>',
  init(body) {
    let seed = 3; const r = () => { seed = seed * 16807 % 2147483647; return seed / 2147483647; };
    let A = Array.from({ length: 48 }, () => r() * 360);
    const strength = () => { const sx = A.reduce((s, a) => s + Math.cos(a * Math.PI / 180), 0); return Math.max(0, sx / A.length); };
    body.innerHTML = `<div class="dm"></div><div class="ctl"><button class="btn pri" data-a="stroke">Stroke with a magnet</button><button class="btn" data-a="heat">Heat strongly</button><button class="btn" data-a="hammer">Hammer</button><button class="btn" data-a="reset">Reset</button></div><div class="readout ro" aria-live="polite"></div>`;
    const draw = () => { const s = strength();
      H.$('.dm', body).innerHTML = `<svg viewBox="0 0 520 170" role="img" aria-label="Iron bar, ${Math.round(s * 100)} percent magnetised"><rect x="10" y="10" width="500" height="150" rx="10" fill="#b0bec5"/>${A.map((a, i) => { const x = 40 + (i % 12) * 40, y = 35 + Math.floor(i / 12) * 34; return `<g transform="translate(${x} ${y}) rotate(${a.toFixed(0)})"><rect x="-13" y="-5" width="13" height="10" fill="#1e88e5"/><rect x="0" y="-5" width="13" height="10" fill="#e53935"/></g>`; }).join('')}${s > 0.6 ? '<text x="20" y="92" font-size="20" font-weight="700" fill="#0d47a1">S</text><text x="490" y="92" font-size="20" font-weight="700" fill="#b71c1c">N</text>' : ''}</svg>`;
      H.$('.ro', body).innerHTML = `<p>Alignment: <b>${Math.round(s * 100)}%</b> ${s > 0.8 ? '(strong magnet)' : s > 0.4 ? '(weak magnet)' : '(not magnetised)'}</p><p class="mut">Red end = N of each molecular magnet.</p>`; };
    body.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; const k = b.dataset.a;
      if (k === 'stroke') A = A.map(a => { const d = ((a + 540) % 360) - 180; return d * (0.45 + r() * 0.1); });
      if (k === 'heat') A = A.map(a => r() < 0.8 ? r() * 360 : a);
      if (k === 'hammer') A = A.map(a => r() < 0.4 ? r() * 360 : a);
      if (k === 'reset') A = Array.from({ length: 48 }, () => r() * 360);
      draw(); }); draw();
  }
};
IX.earthField = {
  title: 'The earth as a magnet', code: ['C8.1.4'], activity: ['C8-A3'], assess: ['C8-S3'], goal: 'Move a compass around the earth and watch which way its needle points.',
  notice: 'The needle follows the field lines, always pointing its N end towards the magnetic pole near the geographic North Pole.',
  alt: '<p>The earth with a bar-magnet field: field lines leave near the geographic South Pole and enter near the geographic North Pole (a magnetic south pole). A compass needle at any position lies along the field line, with its north end pointing towards the north.</p>',
  init(body) {
    body.innerHTML = `${H.slider('efa', 'Compass position around the earth', 0, 355, 5, 60, '°')}<div class="ef"></div><div class="info" aria-live="polite"></div>`;
    const draw = () => { const th = +H.$('#efa', body).value * Math.PI / 180, R = 150, cx = 260, cy = 190, mx = Math.sin(th), my = -Math.cos(th);
      /* dipole with magnetic moment pointing south (field enters at top) */
      const Y = -my, bx = -3 * mx * Y, by = 3 * Y * Y - 1, ang = Math.atan2(by, bx) * 180 / Math.PI;
      const px = cx + mx * R, py = cy + my * R;
      let lines = ''; [0.35, 0.6, 0.85].forEach(k => [1, -1].forEach(sd => { let d = ''; for (let t = 0.12; t <= Math.PI - 0.12; t += 0.05) { const rr = 70 / (k * k) * Math.sin(t) ** 2; d += (d ? 'L' : 'M') + (cx + sd * rr * Math.sin(t)).toFixed(1) + ' ' + (cy - rr * Math.cos(t)).toFixed(1); } lines += `<path d="${d}" fill="none" stroke="#90caf9" stroke-width="1.5"/>`; }));
      H.$('.ef', body).innerHTML = `<svg viewBox="0 0 520 380" role="img" aria-label="Earth's magnetic field with a compass"><rect width="520" height="380" fill="#0d1b2a"/>${lines}<circle cx="${cx}" cy="${cy}" r="70" fill="#1e88e5"/><path d="M${cx - 40} ${cy - 30}q20 -20 40 0t30 20" fill="#43a047"/><rect x="${cx - 8}" y="${cy - 40}" width="16" height="80" fill="#eceff1" opacity=".85"/><text x="${cx}" y="${cy - 26}" text-anchor="middle" font-size="14" font-weight="700" fill="#0d47a1">S</text><text x="${cx}" y="${cy + 36}" text-anchor="middle" font-size="14" font-weight="700" fill="#b71c1c">N</text><text x="${cx}" y="${cy - 84}" text-anchor="middle" font-size="12" fill="#fff">Geographic North Pole</text><text x="${cx}" y="${cy + 100}" text-anchor="middle" font-size="12" fill="#fff">Geographic South Pole</text>
        <g transform="translate(${px} ${py}) rotate(${ang})"><circle r="18" fill="#fff" stroke="#555"/><path d="M0 -4L16 0 0 4z" fill="#e53935"/><path d="M0 -4L-16 0 0 4z" fill="#1e88e5"/></g></svg>`;
      H.$('.info', body).innerHTML = `<p style="margin:0">The red (N) end of the needle points along the field towards the north. ${Math.abs(my) > 0.9 ? 'Near a pole the needle tips steeply towards the ground (in 3D).' : 'Near the equator the field is almost parallel to the ground.'}</p>`; };
    H.sliders(body, ['efa'], ['°'], draw);
  }
};
IX.wiringOrder = {
  title: 'From the pole to the bulb', code: ['C8.2.1'], activity: ['C8-A4'], assess: ['C8-S4'], goal: 'Put the parts of household wiring in the order electricity passes through them.',
  notice: 'The meter comes before the main switch, and every circuit has its own fuse or MCB at the distribution board.',
  alt: '<ol><li>Service cable from the pole</li><li>Energy meter</li><li>Main switch</li><li>Distribution board</li><li>Fuse or MCB for each circuit</li><li>Switch</li><li>Bulb or socket</li></ol>',
  init(body) { H.orderIx(body, { items: ['Service cable from the electric pole', 'Energy meter', 'Main switch', 'Distribution board', 'Fuse or MCB for the circuit', 'Switch on the wall', 'Bulb or socket'], seed: 12 }); }
};
IX.plugWire = {
  title: 'Wire the plug', code: ['C8.2.2', 'C8.2.3'], activity: ['C8-A5'], assess: ['C8-S5', 'C8-S6'], goal: 'Put each wire on the correct pin of a three-pin plug.',
  notice: 'Earth always goes to the largest pin; live goes to L, through the fuse if the plug has one.',
  alt: '<ul><li>Earth pin (largest, top): green or green-yellow wire.</li><li>Live pin L: red or brown wire.</li><li>Neutral pin N: black or blue wire.</li></ul>',
  init(body) { H.sorter(body, { hint: 'Tap a wire, then tap the pin it belongs to.', bins: [{ id: 'e', label: 'Earth pin (E, top, largest)' }, { id: 'l', label: 'Live pin (L)' }, { id: 'n', label: 'Neutral pin (N)' }], items: [
    { id: 'a', text: 'Green wire', bin: 'e' }, { id: 'b', text: 'Green and yellow striped wire', bin: 'e' }, { id: 'c', text: 'Red wire', bin: 'l' }, { id: 'd', text: 'Brown wire', bin: 'l' }, { id: 'f', text: 'Black wire', bin: 'n' }, { id: 'g', text: 'Blue wire', bin: 'n' }] }); }
};
IX.circuitSim = {
  title: 'Series and parallel bulbs', code: ['C8.2.4'], activity: ['C8-A5'], assess: ['C8-S6'], goal: 'Switch between series and parallel, then remove a bulb or open a switch to see what happens.',
  notice: 'In series one broken bulb stops them all; in parallel the others stay bright. That is why houses are wired in parallel.',
  alt: '<p>Three identical bulbs on a battery. Series: one path; each bulb gets a third of the voltage and glows dimly; removing one turns all off. Parallel: each bulb has its own branch and full voltage and glows brightly; removing one leaves the others on; each branch can have its own switch.</p>',
  init(body) {
    let mode = 's'; const on = [1, 1, 1], sw = [1, 1, 1];
    body.innerHTML = `<div class="tog"><button data-m="s">Series</button><button data-m="p">Parallel</button></div><div class="cs"></div><div class="tog">${[0, 1, 2].map(i => `<button data-b="${i}">Bulb ${i + 1} in</button>`).join('')}</div><div class="tog cw">${[0, 1, 2].map(i => `<button data-w="${i}">Switch ${i + 1}</button>`).join('')}</div><div class="readout ro" aria-live="polite"></div>`;
    const draw = () => {
      const lit = i => mode === 's' ? on.every(Boolean) : on[i] && sw[i];
      const bright = mode === 's' ? 0.35 : 1;
      const bulb = (x, y, i) => `<g><circle cx="${x}" cy="${y}" r="16" fill="${on[i] ? (lit(i) ? `rgba(255,213,79,${bright})` : '#eceff1') : 'none'}" stroke="${on[i] ? '#555' : '#bbb'}" stroke-width="2" ${on[i] ? '' : 'stroke-dasharray="4 4"'}/>${on[i] ? `<path d="M${x - 7} ${y + 2}l4 -6 3 6 3 -6 4 6" fill="none" stroke="#555"/>` : ''}${lit(i) ? `<circle cx="${x}" cy="${y}" r="${16 + 10 * bright}" fill="rgba(255,235,59,${0.25 * bright})"/>` : ''}<text x="${x}" y="${y + 34}" text-anchor="middle" font-size="12" fill="var(--ink)">${i + 1}</text></g>`;
      const swi = (x, y, i) => `<g><circle cx="${x - 12}" cy="${y}" r="3" fill="#333"/><circle cx="${x + 12}" cy="${y}" r="3" fill="#333"/><path d="M${x - 12} ${y}L${x + 12} ${sw[i] ? y : y - 14}" stroke="#333" stroke-width="3"/></g>`;
      const bat = '<rect x="30" y="110" width="12" height="40" fill="#333"/><rect x="48" y="100" width="6" height="60" fill="#333"/><text x="30" y="180" font-size="12" fill="var(--ink)">battery</text>';
      H.$('.cs', body).innerHTML = mode === 's' ? `<svg viewBox="0 0 520 220" role="img" aria-label="Series circuit">${bat}<path d="M51 100V40H470V200H36V150" fill="none" stroke="#455a64" stroke-width="3"/>${bulb(170, 40, 0)}${bulb(290, 40, 1)}${bulb(410, 40, 2)}</svg>`
        : `<svg viewBox="0 0 520 260" role="img" aria-label="Parallel circuit">${bat}<path d="M51 100V30H470V230H36V150" fill="none" stroke="#455a64" stroke-width="3"/>${[0, 1, 2].map(i => { const x = 180 + i * 110; return `<path d="M${x} 30V230" stroke="#455a64" stroke-width="3"/>${swi(x, 80, i)}${bulb(x, 160, i)}`; }).join('')}</svg>`;
      H.$('.cw', body).hidden = mode === 's';
      const n = [0, 1, 2].filter(lit).length;
      H.$('.ro', body).innerHTML = `<p><b>${n} of 3 bulbs lit</b>${n ? (mode === 's' ? ', dimly: they share the voltage.' : ', brightly: each has the full voltage.') : '.'}</p><p>${mode === 's' ? (on.every(Boolean) ? 'One path: the same current flows through every bulb.' : 'The circuit is broken, so no current flows anywhere.') : 'Each bulb has its own branch and switch.'}</p>`;
      H.$$('[data-m]', body).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.m === mode)));
      H.$$('[data-b]', body).forEach(b => { b.setAttribute('aria-pressed', String(!!on[+b.dataset.b])); b.textContent = `Bulb ${+b.dataset.b + 1} ${on[+b.dataset.b] ? 'in' : 'removed'}`; });
      H.$$('[data-w]', body).forEach(b => { b.setAttribute('aria-pressed', String(!!sw[+b.dataset.w])); b.textContent = `Switch ${+b.dataset.w + 1} ${sw[+b.dataset.w] ? 'on' : 'off'}`; });
    };
    body.addEventListener('click', e => { const m = e.target.closest('[data-m]'), b = e.target.closest('[data-b]'), w = e.target.closest('[data-w]');
      if (m) mode = m.dataset.m; if (b) on[+b.dataset.b] ^= 1; if (w) sw[+w.dataset.w] ^= 1; if (m || b || w) draw(); });
    draw();
  }
};
