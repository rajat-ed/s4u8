/* =====================================================================
   3D models, part 2: thermos flask, magnets, the earth's magnetism,
   molecules, salt crystal, mineral crystals, space, the forming solar
   system and the earth's layers.
   ===================================================================== */

/* ---------- Thermos flask, cut away ---------- */
IX.thermos3D = {
  title: 'Inside a thermos flask in 3D', code: ['C7.1.5'], tag: '3D', activity: ['C7-A5'], goal: 'Look inside the cut-away flask. Tap each part to see which kind of heat transfer it stops, then show the heat paths.',
  notice: 'The vacuum stops conduction and convection; the silvered walls reflect radiation back; the stopper stops convection and evaporation at the top. Heat still leaks slowly through the stopper and the glass at the neck.',
  alt: '<ul><li>Outer case: protects the glass.</li><li>Double-walled glass bottle with a vacuum between the walls: no particles, so no conduction or convection across the gap.</li><li>Silvered inner surfaces: shiny surfaces reflect heat radiation back towards the liquid.</li><li>Stopper (cork or plastic, poor conductors): stops convection currents and evaporation from the top.</li><li>Support pads (cork or rubber): poor conductors that hold the fragile bottle and absorb shocks.</li><li>Cap: an extra cover over the stopper.</li></ul>',
  init(body) {
    const D = { case: ['Outer case', 'Metal or plastic. Protects the fragile glass bottle.'], silv: ['Silvered glass walls', 'Shiny surfaces are poor emitters and good reflectors, so heat **radiation** is reflected back towards the liquid.'], vac: ['Vacuum', 'The space between the two glass walls has almost no air. With no particles, heat cannot cross by **conduction** or **convection**.'], stop: ['Stopper', 'Made of cork or plastic, which are poor conductors. It stops **convection** currents and evaporation from the top.'], cap: ['Cap', 'Screws on over the stopper; it can be used as a cup.'], pad: ['Support pads', 'Cork or rubber. They hold the bottle away from the case, are poor conductors and absorb shocks.'], liq: ['Hot liquid', 'Stays hot for hours because all three ways of losing heat are reduced.'] };
    let heat = false;
    return H.scene(body, { camZ: 9.5, hint: 'Tap Interact, drag to turn, and tap a part.',
      fallback: H.k3fb(['os-thermos'], ''),
      build(T, root, cam, info) {
        const M = H.k3.mat, A = (g, m, id, p, s, r) => H.k3.add(T, root, g, m, id, p, s, r), cut = [Math.PI / 4, Math.PI * 1.5];
        A(H.lathe(T, [[0.001, -2.3], [1.25, -2.3], [1.32, -2.2], [1.32, 1.55], [1.05, 1.85], [0.8, 1.95]], 56, ...cut), M(T, 0x5c6bc0, { side: T.DoubleSide, rough: 0.4, metal: 0.3 }), 'case');
        A(H.lathe(T, [[0.001, -1.98], [0.6, -1.98], [1.0, -1.78], [1.07, -1.4], [1.07, 1.25], [0.78, 1.55], [0.56, 1.7]], 56, ...cut), M(T, 0xd5dde2, { side: T.DoubleSide, metal: 0.45, rough: 0.22, emi: 0x202428 }), 'silv');
        A(H.lathe(T, [[0.001, -1.72], [0.5, -1.72], [0.82, -1.52], [0.86, -1.2], [0.86, 1.25], [0.56, 1.52], [0.5, 1.72]], 56, ...cut), M(T, 0xeef2f4, { side: T.DoubleSide, metal: 0.45, rough: 0.2, emi: 0x202428 }), 'silv');
        A(new T.TorusGeometry(0.53, 0.035, 8, 40), M(T, 0xd5dde2, { metal: 0.45, rough: 0.2 }), 'silv', [0, 1.71, 0], null, [Math.PI / 2, 0, 0]);
        A(H.lathe(T, [[0.001, -1.7], [0.48, -1.7], [0.8, -1.5], [0.84, -1.2], [0.84, 0.75], [0.001, 0.75]], 48), M(T, 0xff7043, { emi: 0x4a1200, rough: 0.3 }), 'liq');
        A(new T.CylinderGeometry(0.5, 0.44, 0.6, 32), M(T, 0xbc8f5a, { rough: 0.9 }), 'stop', [0, 1.88, 0]);
        A(new T.CylinderGeometry(0.85, 0.85, 0.55, 40), M(T, 0x3949ab, { rough: 0.4, metal: 0.3 }), 'cap', [0, 2.42, 0]);
        A(new T.CylinderGeometry(0.35, 0.35, 0.3, 24), M(T, 0x6d4c41, { rough: 0.9 }), 'pad', [0, -2.14, 0]);
        [0, 1, 2, 3].forEach(i => { const a = Math.PI + i * Math.PI / 2 + Math.PI / 4; A(new T.BoxGeometry(0.22, 0.2, 0.18), M(T, 0x6d4c41, { rough: 0.9 }), 'pad', [1.18 * Math.sin(a), 1.3, 1.18 * Math.cos(a)], null, [0, a, 0]); });
        [Math.PI / 4, -Math.PI / 4].forEach(ph => A(new T.PlaneGeometry(0.2, 2.6), M(T, 0xb2ebf2, { op: 0.35, side: T.DoubleSide }), 'vac', [0.965 * Math.sin(ph), -0.08, 0.965 * Math.cos(ph)], null, [0, ph - Math.PI / 2, 0]));
        const L = new T.Group(); root.add(L);
        [['Cap', [1.3, 2.6, 0.3]], ['Stopper', [-1.4, 1.95, 0.5]], ['Vacuum', [1.25, 0.25, 0.9]], ['Silvered walls', [1.4, -0.9, 1.0]], ['Hot liquid', [-0.3, 0.2, 1.2]], ['Outer case', [-1.8, -1.2, 0.5]], ['Support pad', [1.3, -2.4, 0.6]]].forEach(l => L.add(H.k3.label(T, l[0], l[1], 0.3)));
        const rays = new T.Group(); root.add(rays); rays.visible = false;
        const R = H.rnd(3), ps = Array.from({ length: 14 }, (_, i) => { const m = H.k3.add(T, rays, new T.SphereGeometry(0.045, 8, 6), new T.MeshBasicMaterial({ color: 0xff1744 })); m.userData.a = i / 14 * Math.PI * 2; m.userData.y = -1.2 + R() * 1.8; m.userData.o = R(); return m; });
        root.rotation.set(0.25, 0.25, 0);
        const picks = H.k3.pickables(root);
        return { pickables: picks, zMin: 5, zMax: 14, onPick: H.k3.picker(info, picks, D),
          tick(t) { if (!heat) return; ps.forEach(p => { const u = ((t / 1600 + p.userData.o) % 1), r = u < 0.5 ? 0.2 + u * 2 * 0.64 : 0.84 - (u - 0.5) * 2 * 0.64; p.position.set(r * Math.sin(p.userData.a), p.userData.y, r * Math.cos(p.userData.a)); }); },
          buttons: H.k3.toggles([{ label: 'Labels', on: true, set: v => { L.visible = v; } }, { label: 'Show heat radiation', on: false, play: true, set: v => { heat = v; rays.visible = v; if (v) info.innerHTML = '<h4>Radiation reflected</h4><p style="margin:0">Heat radiation from the liquid (red dots) hits the silvered wall and is reflected back. Across the vacuum there is nothing to conduct or carry heat.</p>'; } }]) };
      } });
  }
};

/* ---------- Bar magnets and their field ---------- */
H.traceField = (poles, start, bound) => {
  const B = p => { let x = 0, y = 0, z = 0; poles.forEach(q => { const dx = p[0] - q.p[0], dy = p[1] - q.p[1], dz = p[2] - q.p[2], r2 = dx * dx + dy * dy + dz * dz, r3 = Math.pow(r2, 1.5) || 1e-9; x += q.q * dx / r3; y += q.q * dy / r3; z += q.q * dz / r3; }); const l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; };
  const pts = [start.slice()], h = 0.05; let p = start.slice();
  for (let i = 0; i < 1200; i++) {
    const k1 = B(p), mid = [p[0] + k1[0] * h / 2, p[1] + k1[1] * h / 2, p[2] + k1[2] * h / 2], k2 = B(mid);
    p = [p[0] + k2[0] * h, p[1] + k2[1] * h, p[2] + k2[2] * h];
    if (i % 2 === 0) pts.push(p.slice());
    if (Math.hypot(...p) > bound) break;
    if (poles.some(q => q.q < 0 && Math.hypot(p[0] - q.p[0], p[1] - q.p[1], p[2] - q.p[2]) < 0.14)) { pts.push(p.slice()); break; }
  }
  return { pts, B };
};
IX.magnet3D = {
  title: 'Magnetic field around bar magnets in 3D', code: ['C8.1.1'], tag: '3D', activity: ['C8-A1'], goal: 'See the field of one magnet in 3D, then bring two magnets together with unlike poles (attract) and like poles (repel).',
  notice: 'Field lines leave the N pole and enter the S pole; they never cross; they are closest together where the field is strongest. Between two like poles the lines push apart and leave a neutral point with no field.',
  alt: '<ul><li><b>One magnet:</b> curved lines loop from the N pole round to the S pole on every side, like the segments of an orange. Compass needles around it point along the lines.</li><li><b>Unlike poles facing (attract):</b> many lines run straight across the gap from N to S.</li><li><b>Like poles facing (repel):</b> lines from the two N poles bend away from each other; at the middle there is a neutral point where the fields cancel.</li></ul>',
  init(body) {
    const D = { N: ['North pole (N)', 'The end that points north when the magnet hangs freely. Field lines come **out** of it.'], S: ['South pole (S)', 'Field lines go **into** it. Unlike poles attract; like poles repel.'], line: ['Magnetic field line', 'Shows the direction a compass needle points. The arrow goes from N to S outside the magnet.'], comp: ['Compass needle', 'A tiny magnet. Its red N end points along the field line.'], neu: ['Neutral point', 'The two fields cancel here, so a compass needle would not settle in any direction.'] };
    let lines = true, comps = true;
    const make = mode => ({ camZ: mode === 'one' ? 10 : 12, hint: 'Tap Interact, drag to turn and see the field on every side.',
      fallback: H.k3fb(['os-iron-filings'], 'Iron filings show the field lines of a bar magnet: they crowd at the poles and loop from N to S.'),
      build(T, root, cam, info) {
        const M = H.k3.mat, mags = mode === 'one' ? [[-1.5, 1.5]] : mode === 'att' ? [[-3.8, -0.8], [0.8, 3.8]] : [[-3.8, -0.8], [3.8, 0.8]];
        const poles = []; mags.forEach(m => { const [s, n] = m, len = Math.abs(n - s), mid = (s + n) / 2, dir = Math.sign(n - s);
          H.k3.add(T, root, new T.BoxGeometry(len / 2, 0.7, 0.7), M(T, 0xe53935), 'N', [mid + dir * len / 4, 0, 0]);
          H.k3.add(T, root, new T.BoxGeometry(len / 2, 0.7, 0.7), M(T, 0x1e88e5), 'S', [mid - dir * len / 4, 0, 0]);
          poles.push({ p: [n - dir * 0.2, 0, 0], q: 1 }, { p: [s + dir * 0.2, 0, 0], q: -1 }); });
        const L = new T.Group(); root.add(L);
        mags.forEach(m => { L.add(H.k3.label(T, 'N', [m[1] - Math.sign(m[1] - m[0]) * 0.4, 0.75, 0.4], 0.42, { bg: '#b71c1c', fg: '#fff' })); L.add(H.k3.label(T, 'S', [m[0] + Math.sign(m[1] - m[0]) * 0.4, 0.75, 0.4], 0.42, { bg: '#0d47a1', fg: '#fff' })); });
        const LG = new T.Group(); root.add(LG); const lm = new T.MeshStandardMaterial({ color: 0x7e57c2, roughness: 0.5 }), am = new T.MeshStandardMaterial({ color: 0x4527a0 });
        const Bf = H.traceField(poles, [0, 9, 0], 0).B;
        mags.forEach(mg => { const [s0, n0] = mg, dir = Math.sign(n0 - s0), np = [n0 - dir * 0.2, 0, 0];
          [28, 48, 68, 88, 108, 128].forEach(deg => { const a = deg * Math.PI / 180;
            const { pts } = H.traceField(poles, [np[0] + dir * Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0], mode === 'one' ? 7.5 : 9);
            if (pts.length < 4) return;
            [0, 1, 2, 3, 4, 5].forEach(k => { const rot = k * Math.PI / 3, c = Math.cos(rot), sn = Math.sin(rot);
              const pp = pts.map(p => [p[0], p[1] * c - p[2] * sn, p[1] * sn + p[2] * c]);
              const mesh = new T.Mesh(H.tube(T, pp, 0.022, Math.min(300, pp.length * 2)), lm); mesh.userData.id = 'line'; LG.add(mesh);
              const i = Math.floor(pp.length * 0.42); if (pp[i + 1]) { const cone = new T.Mesh(new T.ConeGeometry(0.09, 0.26, 10), am); cone.position.set(...pp[i]); cone.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(pp[i + 1][0] - pp[i][0], pp[i + 1][1] - pp[i][1], pp[i + 1][2] - pp[i][2]).normalize()); cone.userData.id = 'line'; LG.add(cone); } }); }); });
        const CG = new T.Group(); root.add(CG);
        const spots = []; const nx = mode === 'one' ? 11 : 14; for (let i = 0; i < nx; i++) { const a = i / nx * Math.PI * 2; spots.push([Math.cos(a) * (mode === 'one' ? 3.1 : 5.6), 0, Math.sin(a) * (mode === 'one' ? 2.2 : 2.4)]); }
        if (mode !== 'one') spots.push([0, 0, 1.2], [0, 0, -1.2]);
        spots.forEach(sp => { const b = Bf(sp), g = new T.Group(); g.position.set(...sp); CG.add(g);
          H.k3.add(T, g, new T.CylinderGeometry(0.3, 0.3, 0.06, 24), M(T, 0xfafafa, { op: 0.85 }), 'comp');
          const nd = new T.Group(); g.add(nd); nd.quaternion.setFromUnitVectors(new T.Vector3(1, 0, 0), new T.Vector3(...b));
          H.k3.add(T, nd, new T.ConeGeometry(0.06, 0.26, 8), M(T, 0xe53935), 'comp', [0.13, 0.05, 0], null, [0, 0, -Math.PI / 2]);
          H.k3.add(T, nd, new T.ConeGeometry(0.06, 0.26, 8), M(T, 0xeceff1), 'comp', [-0.13, 0.05, 0], null, [0, 0, Math.PI / 2]); });
        if (mode === 'rep') { H.k3.add(T, root, new T.SphereGeometry(0.16, 16, 12), M(T, 0xffd600, { emi: 0x554400 }), 'neu', [0, 0, 0]); L.add(H.k3.label(T, 'Neutral point', [0, -0.6, 0.6], 0.32)); }
        LG.visible = lines; CG.visible = comps;
        root.rotation.set(0.5, -0.35, 0);
        const picks = H.k3.pickables(root);
        return { pickables: picks, zMin: 5, zMax: 20, onPick: H.k3.picker(info, picks, D),
          buttons: H.k3.toggles([{ label: 'Field lines', on: lines, set: v => { lines = v; LG.visible = v; } }, { label: 'Compasses', on: comps, set: v => { comps = v; CG.visible = v; } }]) };
      } });
    return H.view3D(body, [{ id: 'one', label: 'One magnet', def: () => make('one') }, { id: 'att', label: 'N facing S', def: () => make('att') }, { id: 'rep', label: 'N facing N', def: () => make('rep') }]);
  }
};

/* ---------- The earth as a magnet ---------- */
H.ll = (T, lat, lon, r) => { const la = lat * Math.PI / 180, ph = (lon + 180) * Math.PI / 180; return new T.Vector3(-Math.cos(ph) * Math.cos(la) * r, Math.sin(la) * r, Math.sin(ph) * Math.cos(la) * r); };
IX.earthMag3D = {
  title: 'The earth’s magnetic field in 3D', code: ['C8.1.4'], tag: '3D', activity: ['C8-A3'], goal: 'Turn the earth to see its field lines, the buried “bar magnet” model, and which way a compass in Nepal points.',
  notice: 'The earth behaves as if a bar magnet lies inside it, tilted about 10° from its spin axis, with the magnet’s S pole under the Arctic. That is why the N end of a compass points north.',
  alt: '<p>A globe with Nepal in red. A white line through the North and South Poles is the spin (geographic) axis. A tilted red line is the magnetic axis, about 10° away. Inside lies an imaginary bar magnet whose S pole points towards the Arctic and whose N pole points towards Antarctica. Purple field lines leave the southern hemisphere, loop round outside the earth and enter the northern hemisphere. A compass in Nepal points its N end towards the magnetic north pole.</p>',
  init(body) {
    const D = { earth: ['The earth', 'Its liquid iron outer core moves and makes an electric current, which produces the magnetic field.'], gn: ['Geographic North Pole', 'Where the earth’s spin axis meets the surface, at 90° N.'], gs: ['Geographic South Pole', 'Where the spin axis meets the surface in Antarctica.'], mn: ['Magnetic north pole', 'Where the field lines go straight down into the earth. Compass needles point towards it. In this model it is where the magnetic axis meets the surface; the real one wanders and is now in the Arctic Ocean, moving towards Siberia.'], magS: ['S pole of the “earth magnet”', 'It lies under the Arctic. It attracts the N end of every compass needle, so the pole we call magnetic north is really a magnetic **south** pole.'], magN: ['N pole of the “earth magnet”', 'It lies under Antarctica. Field lines come out of the earth there.'], line: ['Field line', 'Outside the earth the field runs from the southern hemisphere to the northern hemisphere.'], comp: ['Compass in Nepal', 'Its red N end points towards the magnetic north pole, close to geographic north.'], axis: ['Spin axis', 'The line the earth turns around once a day.'], maxis: ['Magnetic axis', 'The line through the two magnetic poles of the model, tilted about 10° from the spin axis.'] };
    let showLines = true, showMag = true;
    return H.scene(body, { camZ: 15, hint: 'Tap Interact, drag to turn the earth, and tap a part.',
      fallback: el => { el.insertAdjacentHTML('beforeend', '<div class="sub2"></div>'); IX.earthField.init(H.$('.sub2', el)); },
      build(T, root, cam, info) {
        const M = H.k3.mat, R = 2, E = new T.Group(); root.add(E);
        H.k3.add(T, E, new T.SphereGeometry(R, 64, 40), new T.MeshStandardMaterial({ map: H.earthTex(T), roughness: 0.8, transparent: true, opacity: 0.72, depthWrite: false }), 'earth');
        H.k3.rod(T, E, [0, -3.2, 0], [0, 3.2, 0], 0.03, M(T, 0xffffff), 'axis');
        H.k3.add(T, E, new T.ConeGeometry(0.1, 0.3, 12), M(T, 0xffffff), 'gn', [0, 3.3, 0]);
        H.k3.add(T, E, new T.TorusGeometry(R * 1.003, 0.015, 6, 96), M(T, 0xffee58), 'earth', [0, 0, 0], null, [Math.PI / 2, 0, 0]);
        const n = H.ll(T, 80.8, -72.7, 1).normalize();
        const mg = new T.Group(); E.add(mg); mg.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), n);
        H.k3.add(T, mg, new T.CylinderGeometry(0.2, 0.2, 1.3, 20), M(T, 0x1e88e5), 'magS', [0, 0.65, 0]);
        H.k3.add(T, mg, new T.CylinderGeometry(0.2, 0.2, 1.3, 20), M(T, 0xe53935), 'magN', [0, -0.65, 0]);
        H.k3.rod(T, mg, [0, -3.0, 0], [0, 3.0, 0], 0.02, M(T, 0xff5252), 'maxis');
        H.k3.add(T, mg, new T.ConeGeometry(0.12, 0.35, 12), M(T, 0xff5252), 'mn', [0, R + 0.17, 0]);
        const e1 = new T.Vector3(1, 0, 0), e2 = new T.Vector3(0, 0, 1), LG = new T.Group(); mg.add(LG);
        const lm = new T.MeshStandardMaterial({ color: 0xb388ff, roughness: 0.5 }), am = new T.MeshStandardMaterial({ color: 0x7c4dff });
        [1.45, 2.0, 2.8].forEach(Lv => { const th0 = Math.asin(Math.sqrt(1 / Lv)); for (let k = 0; k < 8; k++) { const ph = k * Math.PI / 4, pts = [];
          for (let i = 0; i <= 60; i++) { const th = Math.PI - th0 - i / 60 * (Math.PI - 2 * th0), r = Lv * R * Math.sin(th) ** 2; pts.push([r * Math.sin(th) * Math.cos(ph), r * Math.cos(th), r * Math.sin(th) * Math.sin(ph)]); }
          const m = new T.Mesh(H.tube(T, pts, 0.025, 90), lm); m.userData.id = 'line'; LG.add(m);
          const c = new T.Mesh(new T.ConeGeometry(0.1, 0.28, 10), am); c.position.set(...pts[30]); c.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(pts[31][0] - pts[29][0], pts[31][1] - pts[29][1], pts[31][2] - pts[29][2]).normalize()); c.userData.id = 'line'; LG.add(c); } });
        const up = H.ll(T, 28.2, 84.1, 1).normalize(), m = n.clone().negate(), Bv = up.clone().multiplyScalar(3 * m.dot(up)).sub(m), Bh = Bv.clone().sub(up.clone().multiplyScalar(Bv.dot(up))).normalize();
        const cp = new T.Group(); cp.position.copy(up.clone().multiplyScalar(R + 0.08)); E.add(cp);
        const disc = H.k3.add(T, cp, new T.CylinderGeometry(0.32, 0.32, 0.06, 28), M(T, 0xfafafa), 'comp'); disc.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), up);
        const nd = new T.Group(); cp.add(nd); const xa = Bh, za = new T.Vector3().crossVectors(xa, up).normalize(); nd.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(xa, up, za)); nd.position.copy(up.clone().multiplyScalar(0.06));
        H.k3.add(T, nd, new T.ConeGeometry(0.07, 0.3, 8), M(T, 0xe53935), 'comp', [0.15, 0, 0], null, [0, 0, -Math.PI / 2]);
        H.k3.add(T, nd, new T.ConeGeometry(0.07, 0.3, 8), M(T, 0x90a4ae), 'comp', [-0.15, 0, 0], null, [0, 0, Math.PI / 2]);
        const L = new T.Group(); root.add(L);
        const lab = (t, v) => { const s = H.k3.label(T, t, [v.x, v.y, v.z], 0.3); E.add(s); s.userData.lab = 1; return s; };
        lab('Geographic North Pole', new T.Vector3(0, 3.75, 0)); lab('Geographic South Pole', new T.Vector3(0, -3.5, 0));
        const labW = (t, v, off) => { const s2 = H.k3.label(T, t, [0, 0, 0], 0.3); s2.userData.lab = 1; s2.userData.v = v; s2.userData.off = off; root.add(s2); return s2; };
        const lm1 = labW('Magnetic north pole', n.clone().multiplyScalar(R + 0.35), [-1.9, 0.4, 0]), lm2 = labW('Compass in Nepal', up.clone().multiplyScalar(R + 0.1), [1.9, 0.5, 0]);
        const lab2 = s => { s.userData.lab = 1; mg.add(s); }; lab2(H.k3.label(T, 'S', [0.45, 0.8, 0], 0.36, { bg: '#0d47a1', fg: '#fff' })); lab2(H.k3.label(T, 'N', [0.45, -0.8, 0], 0.36, { bg: '#b71c1c', fg: '#fff' }));
        E.rotation.y = Math.PI + 0.104; root.rotation.set(0.3, -0.25, 0); E.updateMatrix(); [lm1, lm2].forEach(l => { l.position.copy(l.userData.v).applyEuler(E.rotation).add(new T.Vector3(...l.userData.off)); });
        const labs = () => { const o = []; root.traverse(x => { if (x.userData && x.userData.lab) o.push(x); }); return o; };
        const picks = H.k3.pickables(root);
        return { pickables: picks, zMin: 7, zMax: 22, onPick: H.k3.picker(info, picks, D),
          buttons: H.k3.toggles([{ label: 'Field lines', on: true, set: v => { LG.visible = v; } }, { label: 'Magnet inside', on: true, set: v => { mg.children.forEach(c => { if (c.userData.id === 'magS' || c.userData.id === 'magN') c.visible = v; }); } }, { label: 'Labels', on: true, set: v => labs().forEach(s => { s.visible = v; }) }]) };
      } });
  }
};

/* ---------- Molecules ---------- */
H.CPK = { H: [0xf5f5f5, 0.28, 0.62], C: [0x424242, 0.4, 0.9], N: [0x1e63d6, 0.38, 0.86], O: [0xe53935, 0.37, 0.8], Cl: [0x43a047, 0.48, 0.96] };
H.MOLS = {
  H2: ['H₂', 'Hydrogen', 'A straight molecule: one single bond.', [['H', -0.37, 0, 0], ['H', 0.37, 0, 0]], [[0, 1, 1]]],
  O2: ['O₂', 'Oxygen', 'One **double bond**: each oxygen needs 2 more electrons.', [['O', -0.6, 0, 0], ['O', 0.6, 0, 0]], [[0, 1, 2]]],
  N2: ['N₂', 'Nitrogen', 'One **triple bond**: each nitrogen needs 3 more electrons. It is very hard to break, so nitrogen is unreactive.', [['N', -0.55, 0, 0], ['N', 0.55, 0, 0]], [[0, 1, 3]]],
  Cl2: ['Cl₂', 'Chlorine', 'One single bond between two large chlorine atoms.', [['Cl', -1.0, 0, 0], ['Cl', 1.0, 0, 0]], [[0, 1, 1]]],
  HCl: ['HCl', 'Hydrogen chloride', 'One single bond. Dissolved in water it is hydrochloric acid.', [['H', -0.75, 0, 0], ['Cl', 0.52, 0, 0]], [[0, 1, 1]]],
  H2O: ['H₂O', 'Water', '**Bent**, with an angle of about 104.5° between the two O–H bonds.', [['O', 0, 0.2, 0], ['H', 0.76, -0.39, 0], ['H', -0.76, -0.39, 0]], [[0, 1, 1], [0, 2, 1]]],
  CO2: ['CO₂', 'Carbon dioxide', '**Straight** (linear), with a double bond on each side of carbon.', [['C', 0, 0, 0], ['O', -1.16, 0, 0], ['O', 1.16, 0, 0]], [[0, 1, 2], [0, 2, 2]]],
  NH3: ['NH₃', 'Ammonia', 'A **pyramid**: three hydrogens below the nitrogen.', [['N', 0, 0.28, 0], ['H', 0, -0.1, 0.94], ['H', 0.81, -0.1, -0.47], ['H', -0.81, -0.1, -0.47]], [[0, 1, 1], [0, 2, 1], [0, 3, 1]]],
  CH4: ['CH₄', 'Methane', 'A **tetrahedron**: four hydrogens as far apart as possible, 109.5° between bonds.', [['C', 0, 0, 0], ['H', 0.63, 0.63, 0.63], ['H', 0.63, -0.63, -0.63], ['H', -0.63, 0.63, -0.63], ['H', -0.63, -0.63, 0.63]], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]]
};
IX.molecule3D = {
  title: 'Molecules in 3D', code: ['C9.4'], tag: '3D', activity: ['C9-A6'], goal: 'Choose a molecule, turn it, and tap an atom. Switch between ball-and-stick and space-filling models.',
  notice: 'The formula counts the atoms, and each atom makes as many bonds as its valency: H makes 1, O makes 2, N makes 3 and C makes 4. A double bond counts as 2, a triple bond as 3.',
  alt: '<ul><li>H₂, Cl₂ and HCl: two atoms joined by one single bond.</li><li>O₂: a double bond. N₂: a triple bond.</li><li>H₂O: bent, 104.5° between the bonds.</li><li>CO₂: straight, O=C=O.</li><li>NH₃: a pyramid with N on top.</li><li>CH₄: a tetrahedron, C in the middle and four H at the corners.</li></ul>',
  init(body) {
    let key = 'H2O', fill = false, h = null;
    body.innerHTML = `<label class="cf" for="mo3">Molecule</label> <select id="mo3" style="min-height:44px;border-radius:10px;border:1px solid var(--line);padding:4px 8px;background:var(--bg)">${Object.keys(H.MOLS).map(k => `<option value="${k}"${k === key ? ' selected' : ''}>${H.MOLS[k][0]}: ${H.MOLS[k][1]}</option>`).join('')}</select><div class="mo"></div>`;
    const mount = () => { if (h) h.destroy(); const mo = H.MOLS[key];
      h = H.scene(H.$('.mo', body), { camZ: 7, hint: `${mo[0]}, ${mo[1]}. Tap Interact, drag to turn, and tap an atom.`,
        fallback: el => { el.insertAdjacentHTML('beforeend', `<p><b>${mo[0]} (${mo[1]})</b>: ${H.fmt(mo[2])}</p>${key === 'CH4' ? H.figImg('os-methane-models', 220) : ''}`); },
        build(T, root, cam, info) {
          const M = H.k3.mat, S = 1.6, at = mo[3].map(a => [a[0], a[1] * S, a[2] * S, a[3] * S]);
          at.forEach(a => { const c = H.CPK[a[0]]; H.k3.add(T, root, new T.SphereGeometry(fill ? c[2] * 1.15 : c[1], 36, 24), M(T, c[0], { rough: 0.35 }), a[0], [a[1], a[2], a[3]]); });
          if (!fill) mo[4].forEach(b => { const A = at[b[0]], B = at[b[1]], d = new T.Vector3(B[1] - A[1], B[2] - A[2], B[3] - A[3]); let perp = new T.Vector3().crossVectors(d, new T.Vector3(0, 0, 1)); if (perp.length() < 1e-3) perp = new T.Vector3(1, 0, 0); perp.normalize();
            const offs = b[2] === 1 ? [0] : b[2] === 2 ? [-0.11, 0.11] : [-0.16, 0, 0.16];
            offs.forEach(o => H.k3.rod(T, root, [A[1] + perp.x * o, A[2] + perp.y * o, A[3] + perp.z * o], [B[1] + perp.x * o, B[2] + perp.y * o, B[3] + perp.z * o], b[2] === 1 ? 0.08 : 0.055, M(T, 0x9e9e9e, { rough: 0.4 }), 'bond')); });
          const cnt = {}; mo[3].forEach(a => { cnt[a[0]] = (cnt[a[0]] || 0) + 1; }); const mass = Object.keys(cnt).reduce((s, k) => s + H.MASS[k] * cnt[k], 0);
          const sum = `<h4>${mo[0]}: ${mo[1]}</h4><p style="margin:0">${H.fmt(mo[2])} Atoms: ${Object.keys(cnt).map(k => `${cnt[k]} ${H.EL.find(e => e && e[0] === k)[1].toLowerCase()}`).join(', ')}. Molecular weight = ${Object.keys(cnt).map(k => `${cnt[k]} × ${H.MASS[k]}`).join(' + ')} = <b>${mass}</b>.</p>`;
          info.innerHTML = sum; root.rotation.set(0.3, -0.5, 0);
          const picks = H.k3.pickables(root);
          return { pickables: picks, zMin: 3, zMax: 12, onPick(o) { picks.forEach(p => p.material.emissive && p.material.emissive.setHex(p === o ? 0x333300 : 0)); const k = o.userData.id; if (k === 'bond') { info.innerHTML = sum + '<p style="margin:6px 0 0"><b>Covalent bond:</b> a shared pair of electrons holding two atoms together.</p>'; return; } const e = H.EL.find(x => x && x[0] === k); info.innerHTML = sum + `<p style="margin:6px 0 0"><b>${e[1]} atom</b>: valency ${e[3]}, so it forms ${e[3]} bond${e[3] > 1 ? 's' : ''}.</p>`; },
            buttons: H.k3.toggles([{ label: 'Space-filling', on: fill, set: v => { fill = v; setTimeout(mount, 0); } }]) };
        } }); };
    H.$('#mo3', body).addEventListener('change', e => { key = e.target.value; mount(); });
    mount(); return { destroy() { if (h) h.destroy(); } };
  }
};

/* ---------- Salt crystal ---------- */
IX.salt3D = {
  title: 'A crystal of common salt in 3D', code: ['C10.1'], tag: '3D', activity: ['C10-A1'], goal: 'Turn the salt crystal, switch the model style, and highlight the neighbours of one sodium ion.',
  notice: 'Every sodium ion (Na⁺) is surrounded by 6 chloride ions (Cl⁻), and every Cl⁻ by 6 Na⁺. There are equal numbers of each, so the formula is NaCl.',
  alt: '<p>A cube-shaped block of ions in a regular pattern. Small purple sodium ions (Na⁺) and large green chloride ions (Cl⁻) alternate in all three directions. Each Na⁺ touches six Cl⁻: above, below, left, right, in front and behind. Salt forms when an acid and a base neutralise each other: NaOH + HCl → NaCl + H₂O.</p>',
  init(body) {
    let fill = true, nb = false;
    return H.scene(body, { camZ: 11, hint: 'Tap Interact, drag to turn, and tap an ion.',
      fallback: H.k3fb([], 'Small sodium ions (Na⁺) and large chloride ions (Cl⁻) alternate in a cube pattern; each ion has six neighbours of the other kind.'),
      build(T, root, cam, info) {
        const ions = [], N = 2, a = 1.1;
        for (let x = -N; x <= N; x++) for (let y = -N; y <= N; y++) for (let z = -N; z <= N; z++) { const na = (x + y + z) % 2 === 0; const m = H.k3.add(T, root, new T.SphereGeometry(1, 24, 16), H.k3.mat(T, na ? 0x8e24aa : 0x43a047, { rough: 0.35 }), na ? 'Na' : 'Cl', [x * a, y * a, z * a]); m.userData.g = [x, y, z]; ions.push(m); }
        const sticks = new T.Group(); root.add(sticks); const sm = H.k3.mat(T, 0xb0bec5);
        for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) { H.k3.rod(T, sticks, [-N * a, i * a, j * a], [N * a, i * a, j * a], 0.04, sm); H.k3.rod(T, sticks, [i * a, -N * a, j * a], [i * a, N * a, j * a], 0.04, sm); H.k3.rod(T, sticks, [i * a, j * a, -N * a], [i * a, j * a, N * a], 0.04, sm); }
        const style = () => { ions.forEach(m => { const na = m.userData.id === 'Na', r = fill ? (na ? 0.36 : 0.64) * a : (na ? 0.2 : 0.3); m.scale.setScalar(r); const near = Math.abs(m.userData.g[0]) + Math.abs(m.userData.g[1]) + Math.abs(m.userData.g[2]); const show = !nb || near <= 1; m.material.transparent = !show; m.material.opacity = show ? 1 : 0.08; m.material.depthWrite = show; m.material.emissive.setHex(nb && near === 0 ? 0x333300 : 0); }); sticks.visible = !fill; };
        style(); root.rotation.set(0.45, -0.6, 0);
        const D = { Na: ['Sodium ion (Na⁺)', 'A sodium atom that has lost one electron, so it has a +1 charge. It is smaller than a chloride ion.'], Cl: ['Chloride ion (Cl⁻)', 'A chlorine atom that has gained one electron, so it has a −1 charge.'] };
        const picks = ions;
        return { pickables: picks, zMin: 5, zMax: 18, onPick(o) { const d = D[o.userData.id]; info.innerHTML = `<h4>${d[0]}</h4><p style="margin:0">${d[1]} Opposite charges attract strongly, which is why salt is hard and melts only at 801 °C.</p>`; },
          buttons: H.k3.toggles([{ label: 'Space-filling', on: true, set: v => { fill = v; style(); } }, { label: 'Show one Na⁺ and its neighbours', on: false, set: v => { nb = v; style(); if (v) info.innerHTML = '<p style="margin:0">The highlighted Na⁺ in the centre touches exactly <b>6</b> Cl⁻ ions.</p>'; } }]) };
      } });
  }
};

/* ---------- Mineral crystals ---------- */
IX.crystal3D = {
  title: 'Mineral crystals in 3D', code: ['C11.1'], tag: '3D', activity: ['C11-A1'], goal: 'Choose a mineral, turn its crystal, and compare its shape, lustre and hardness.',
  notice: 'The regular shape of a crystal comes from the regular arrangement of its atoms. Metallic minerals such as pyrite and magnetite shine like metal; quartz and calcite look glassy.',
  alt: '<ul><li>Quartz (SiO₂): six-sided column with pointed ends, glassy, hardness 7.</li><li>Halite, rock salt (NaCl): cubes, glassy, hardness 2.5.</li><li>Pyrite, “fool’s gold” (FeS₂): brassy cubes, metallic, hardness 6–6.5.</li><li>Calcite (CaCO₃): slanted boxes (rhombohedrons), glassy, hardness 3; found in limestone and marble.</li><li>Mica: thin, flat six-sided sheets that peel apart, pearly, hardness 2–2.5.</li><li>Magnetite (Fe₃O₄): black eight-faced crystals (octahedrons), metallic, hardness 5.5–6.5; it is magnetic.</li></ul>',
  init(body) {
    const C = {
      quartz: ['Quartz', 'SiO₂ (silica)', 'Six-sided column with pointed ends', 'Glassy', '7: scratches glass', 'Sand, glass, watches and electronics.'],
      halite: ['Halite (rock salt)', 'NaCl', 'Cubes', 'Glassy', '2.5', 'Table salt; tastes salty.'],
      pyrite: ['Pyrite (fool’s gold)', 'FeS₂', 'Cubes, often with fine lines on the faces', 'Metallic, brassy yellow', '6–6.5', 'Making sulphuric acid. It is much harder and lighter than real gold.'],
      calcite: ['Calcite', 'CaCO₃', 'Slanted boxes (rhombohedrons)', 'Glassy', '3: a steel knife scratches it', 'The main mineral in limestone and marble; used for cement and lime. It fizzes in dilute acid.'],
      mica: ['Mica', 'A silicate of aluminium and potassium', 'Flat six-sided sheets', 'Pearly', '2–2.5: a fingernail scratches it', 'Splits into thin, clear sheets that do not conduct electricity, so it is used as an insulator in heaters and electrical goods.'],
      magnetite: ['Magnetite', 'Fe₃O₄', 'Eight-faced (octahedron)', 'Metallic, black', '5.5–6.5', 'An important iron ore. It is naturally magnetic: lodestone is a piece of magnetite.']
    };
    const make = k => ({ camZ: 7, hint: 'Tap Interact and drag to turn the crystal.',
      fallback: H.k3fb([], `${C[k][0]} (${C[k][1]}): ${C[k][2]}; lustre ${C[k][3].toLowerCase()}; hardness ${C[k][4]}.`),
      build(T, root, cam, info) {
        const add = (g, m, p, r, s) => { const o = H.k3.add(T, root, g, m, k, p, s, r); H.k3.edges(T, root, o, 0x263238, 0.35); return o; };
        let sheets = null;
        if (k === 'quartz') { const m = H.k3.mat(T, 0xe3f2fd, { op: 0.6, rough: 0.05, metal: 0.1 }); [[0, 0, 0, 0, 1], [1.0, -0.3, 0.2, -0.35, 0.7], [-0.9, -0.5, -0.3, 0.4, 0.6]].forEach(q => { const g = new T.Group(); g.position.set(q[0], q[1], q[2]); g.rotation.z = q[3]; g.scale.setScalar(q[4]); root.add(g); const o = H.k3.add(T, g, new T.CylinderGeometry(0.6, 0.6, 2.4, 6), m, k); const t = H.k3.add(T, g, new T.ConeGeometry(0.6, 0.9, 6), m, k, [0, 1.65, 0]); [o, t].forEach(x => H.k3.edges(T, g, x, 0x90a4ae)); }); }
        if (k === 'halite') { const m = H.k3.mat(T, 0xfafafa, { op: 0.8, rough: 0.2 }); add(new T.BoxGeometry(1.8, 1.8, 1.8), m, [0, 0, 0]); add(new T.BoxGeometry(1.1, 1.1, 1.1), m, [1.1, 0.6, 0.4], [0.2, 0.5, 0.1]); add(new T.BoxGeometry(0.8, 0.8, 0.8), m, [-1.0, -0.6, 0.6], [0.4, 0.2, 0.3]); }
        if (k === 'pyrite') { const m = H.k3.mat(T, 0xcfae4a, { metal: 0.85, rough: 0.3 }); add(new T.BoxGeometry(1.6, 1.6, 1.6), m, [0, 0, 0]); add(new T.BoxGeometry(1.0, 1.0, 1.0), m, [0.9, 0.7, 0.5], [0.3, 0.6, 0]); add(new T.BoxGeometry(0.7, 0.7, 0.7), m, [-0.9, -0.5, 0.7], [0.1, 0.3, 0.5]); }
        if (k === 'calcite') { const g = new T.BoxGeometry(1.6, 1.6, 1.6); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setX(i, p.getX(i) + 0.45 * y); p.setZ(i, p.getZ(i) + 0.3 * y); } g.computeVertexNormals(); add(g, H.k3.mat(T, 0xfff3e0, { op: 0.7, rough: 0.1 }), [0, 0, 0]); }
        if (k === 'mica') { sheets = []; for (let i = 0; i < 9; i++) sheets.push(add(new T.CylinderGeometry(1.4, 1.4, 0.07, 6), H.k3.mat(T, i % 2 ? 0xbcaaa4 : 0xd7ccc8, { op: 0.85, rough: 0.25, metal: 0.3 }), [0, -0.4 + i * 0.09, 0])); }
        if (k === 'magnetite') { const m = H.k3.mat(T, 0x4a4a4e, { metal: 0.8, rough: 0.32 }); add(new T.OctahedronGeometry(1.4, 0), m, [0, 0, 0], [0, 0.3, 0]); add(new T.OctahedronGeometry(0.7, 0), m, [1.2, -0.7, 0.5], [0.4, 0.7, 0]); }
        root.rotation.set(0.35, -0.5, 0);
        const c = C[k]; info.innerHTML = `<h4>${c[0]}</h4><p style="margin:0">Formula: ${c[1]}. Crystal shape: ${c[2]}. Lustre: ${c[3]}. Hardness (Mohs): ${c[4]}. ${c[5]}</p>`;
        let peel = 0, want = 0;
        return { pickables: [], zMin: 4, zMax: 12, tick() { if (!sheets) return; peel += (want - peel) * 0.08; sheets[8].position.y = -0.4 + 8 * 0.09 + peel * 1.2; sheets[8].rotation.z = peel * 0.35; sheets[7].position.y = -0.4 + 7 * 0.09 + peel * 0.6; sheets[7].rotation.z = peel * 0.15; },
          buttons: sheets ? H.k3.toggles([{ label: 'Peel off sheets', on: false, play: true, set: v => { want = v ? 1 : 0; } }]) : null };
      } });
    return H.view3D(body, Object.keys(C).map(k => ({ id: k, label: C[k][0].replace(/ \(.*/, ''), def: () => make(k) })));
  }
};

/* ---------- Space: solar system, Milky Way, Orion ---------- */
IX.space3D = {
  title: 'Our place in space in 3D', code: ['C11.2'], tag: '3D', activity: ['C11-A3', 'C11-A4'], goal: 'Explore the solar system with its dwarf planets, asteroid belt and a comet; the Milky Way galaxy; and the real 3D positions of the stars of Orion.',
  notice: 'The stars of a constellation only look close together from Earth. Orion’s stars are between about 250 and 1,350 light years away, so from anywhere else the pattern falls apart.',
  alt: '<ul><li><b>Solar system:</b> the Sun with eight planets on nearly flat, nearly round orbits; the asteroid belt between Mars and Jupiter with the dwarf planet Ceres; Pluto on a tilted, stretched orbit that crosses Neptune’s; a comet on a long orbit whose tail always points away from the Sun. Inner planets go round fastest. Distances and sizes are not to scale.</li><li><b>Milky Way:</b> a flat spiral of 100 to 400 billion stars, about 100,000 light years across, with a bulge in the middle; the Sun is about 26,000 light years from the centre.</li><li><b>Orion:</b> Bellatrix about 250, Betelgeuse 550, Saiph 650, Rigel 860, Mintaka 1,200, Alnitak 1,260 and Alnilam 1,340 light years away.</li></ul>',
  init(body) {
    const sun = { camZ: 37, hint: 'Tap Interact to set the planets moving. Drag to turn, and tap any object.',
      fallback: H.k3fb(['os-solar-system', 'os-dwarf-orbits'], ''),
      build(T, root, cam, info) {
        const P = [['Mercury', 0.387, 0.241, 0.16, 0x9e9e9e, 'The smallest planet and closest to the Sun. A year lasts 88 days.'], ['Venus', 0.723, 0.615, 0.26, 0xe6c27a, 'The hottest planet: its thick carbon dioxide atmosphere traps heat.'], ['Earth', 1, 1, 0.28, 0x2196f3, 'The only planet known to have life and liquid water on its surface.'], ['Mars', 1.524, 1.881, 0.2, 0xd84315, 'The red planet: its soil contains iron oxide (rust).'], ['Jupiter', 5.2, 11.86, 0.62, 0xd7b899, 'The largest planet, a gas giant; more than 1,300 Earths could fit inside it.'], ['Saturn', 9.58, 29.46, 0.52, 0xe8d5a3, 'A gas giant with bright rings of ice and rock.'], ['Uranus', 19.2, 84.0, 0.38, 0x80deea, 'An ice giant that spins on its side.'], ['Neptune', 30.07, 164.8, 0.37, 0x3f51b5, 'The farthest planet; one orbit takes about 165 years.']];
        const d = a => 1.6 + 2.6 * Math.sqrt(a), M = H.k3.mat, objs = [], L = new T.Group(); root.add(L); root.parent.background = new T.Color(0x0b1020);
        H.k3.add(T, root, new T.SphereGeometry(0.9, 40, 28), new T.MeshBasicMaterial({ color: 0xffc107 }), 'Sun').userData.txt = 'A star: a huge ball of hot hydrogen and helium gas. It holds 99.8% of the solar system’s mass.';
        L.add(H.k3.label(T, 'Sun', [0, 1.4, 0], 0.3));
        const orbit = (pts, c) => root.add(new T.LineLoop(new T.BufferGeometry().setFromPoints(pts), new T.LineBasicMaterial({ color: c, transparent: true, opacity: 0.55 })));
        P.forEach(p => { const r = d(p[1]); orbit(Array.from({ length: 128 }, (_, i) => new T.Vector3(r * Math.cos(i / 128 * 6.283), 0, r * Math.sin(i / 128 * 6.283))), 0x90a4ae);
          const m = H.k3.add(T, root, new T.SphereGeometry(p[3], 28, 18), p[0] === 'Earth' ? new T.MeshStandardMaterial({ map: H.earthTex(T), roughness: 0.8 }) : M(T, p[4]), p[0]); m.userData.txt = p[5]; m.userData.r = r; m.userData.per = p[2]; m.userData.ph = p[1] * 7.1;
          if (p[0] === 'Saturn') H.k3.add(T, m, new T.RingGeometry(0.7, 1.1, 48), M(T, 0xd7c49e, { side: T.DoubleSide, op: 0.8 }), 'Saturn', [0, 0, 0], null, [Math.PI / 2 - 0.4, 0, 0]);
          const s = H.k3.label(T, p[0], [0, 0, 0], 0.27); s.userData.follow = m; s.userData.dy = p[3] + 0.35; L.add(s); objs.push(m); });
        const R = H.rnd(9), bp = []; for (let i = 0; i < 700; i++) { const a = R() * 6.283, r = d(2.1 + R() * 1.2); bp.push(r * Math.cos(a), (R() - 0.5) * 0.25, r * Math.sin(a)); }
        const bg = new T.BufferGeometry(); bg.setAttribute('position', new T.Float32BufferAttribute(bp, 3)); root.add(new T.Points(bg, new T.PointsMaterial({ color: 0xbcaaa4, size: 0.07 })));
        H.k3.add(T, root, new T.TorusGeometry(d(2.7), 0.35, 6, 80), new T.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }), 'belt', [0, 0, 0], [1, 1, 0.4], [Math.PI / 2, 0, 0]).userData.txt = 'Millions of rocky bodies between Mars and Jupiter. The largest, Ceres, is a dwarf planet.';
        const kep = (a, e, inc, w, per, id, size, col, txt) => { const pts = []; const pos = E => { const x = a * (Math.cos(E) - e), y = a * Math.sqrt(1 - e * e) * Math.sin(E), r = Math.hypot(x, y), ang = Math.atan2(y, x) + w, rr = d(r); return new T.Vector3(rr * Math.cos(ang), rr * Math.sin(ang) * Math.sin(inc) * 1, rr * Math.sin(ang) * Math.cos(inc)); };
          for (let i = 0; i < 160; i++) pts.push(pos(i / 160 * 6.283)); orbit(pts, col);
          const m = H.k3.add(T, root, new T.SphereGeometry(size, 16, 12), M(T, col), id); m.userData = Object.assign(m.userData, { kep: { a, e, per, pos }, txt }); const s = H.k3.label(T, id, [0, 0, 0], 0.25); s.userData.follow = m; s.userData.dy = size + 0.3; L.add(s); objs.push(m); return m; };
        kep(2.77, 0.08, 0.18, 1, 4.6, 'Ceres', 0.12, 0xbdbdbd, 'A dwarf planet: the largest body in the asteroid belt, about 940 km across.');
        kep(39.5, 0.25, 0.3, 3.9, 248, 'Pluto', 0.13, 0xd7ccc8, 'A dwarf planet. Its orbit is tilted about 17° and so stretched that it sometimes comes closer to the Sun than Neptune.');
        const comet = kep(18, 0.93, 0.5, 2.4, 76, 'Comet', 0.1, 0x80cbc4, 'A ball of ice and dust. Near the Sun it heats up and grows a tail that always points away from the Sun. Halley’s Comet returns about every 76 years.');
        const tail = new T.Mesh(new T.ConeGeometry(0.35, 1, 16, 1, true), new T.MeshBasicMaterial({ color: 0xb2ebf2, transparent: true, opacity: 0.45, depthWrite: false, side: T.DoubleSide })); root.add(tail);
        const pick = H.k3.pickables(root);
        let speed = 1, t0 = null; const v = new T.Vector3();
        const place = years => { objs.forEach(m => { if (m.userData.kep) { const k = m.userData.kep, Mn = 6.283 * years / k.per + 1; let E = Mn; for (let i = 0; i < 8; i++) E = E - (E - k.e * Math.sin(E) - Mn) / (1 - k.e * Math.cos(E)); m.position.copy(k.pos(E)); } else { const a = m.userData.ph + 6.283 * years / m.userData.per; m.position.set(m.userData.r * Math.cos(a), 0, m.userData.r * Math.sin(a)); } });
          const cp = comet.position, r = cp.length(), len = Math.min(6, 9 / Math.max(1, r)); v.copy(cp).normalize(); tail.scale.set(Math.min(1, 1.5 / r * 2), len, Math.min(1, 1.5 / r * 2)); tail.position.copy(cp).add(v.clone().multiplyScalar(len / 2)); tail.quaternion.setFromUnitVectors(new T.Vector3(0, -1, 0), v); tail.visible = r < 9;
          L.children.forEach(s => { if (s.userData.follow) { s.position.copy(s.userData.follow.position); s.position.y += s.userData.dy; } }); };
        let yrs = 0, last = null; place(0); root.rotation.set(0.55, 0, 0);
        return { pickables: pick, zMin: 8, zMax: 55,
          tick(t) { if (last != null) yrs += Math.min(0.05, (t - last) / 1000) * 0.25 * speed; last = t; place(yrs); info.querySelector('.yr') && (info.querySelector('.yr').textContent = `${H.n(yrs, 1)} Earth years`); },
          onPick(o) { info.innerHTML = `<h4>${H.esc(o.userData.id === 'belt' ? 'Asteroid belt' : o.userData.id)}</h4><p style="margin:0">${H.fmt(o.userData.txt)}</p><p class="mut yr" style="margin:4px 0 0"></p>`; },
          buttons: H.k3.toggles([{ label: 'Faster', on: false, set: on => { speed = on ? 8 : 1; } }, { label: 'Labels', on: true, set: on => { L.visible = on; } }]) };
      } };
    const galaxy = { camZ: 26, hint: 'Tap Interact, drag to turn the galaxy, and tap the Sun or the centre.',
      fallback: H.k3fb(['os-galaxies'], ''),
      build(T, root, cam, info) {
        const R = H.rnd(4), pos = [], col = [], c = new T.Color(); root.parent.background = new T.Color(0x05070f);
        for (let i = 0; i < 9000; i++) { const arm = i % 4, t = Math.pow(R(), 0.8) * 3.2, a = t * 1.9 + arm * Math.PI / 2 + (R() - 0.5) * 0.55, r = 1.4 + t * 2.7 + (R() - 0.5) * 0.9; pos.push(r * Math.cos(a), (R() - 0.5) * 0.35 * (1.2 - r / 14), r * Math.sin(a)); c.setHSL(0.6 - R() * 0.08, 0.5, 0.65 + R() * 0.3); col.push(c.r, c.g, c.b); }
        for (let i = 0; i < 2500; i++) { const u = R() * 6.283, v = Math.acos(2 * R() - 1), r = Math.pow(R(), 1.5) * 2.4; pos.push(r * Math.sin(v) * Math.cos(u) * 1.3, r * Math.cos(v) * 0.55, r * Math.sin(v) * Math.sin(u)); c.setHSL(0.1, 0.7, 0.75); col.push(c.r, c.g, c.b); }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
        root.add(new T.Points(g, new T.PointsMaterial({ size: 0.13, vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false })));
        const sunR = 26000 / 50000 * 10.4, s = H.k3.add(T, root, new T.SphereGeometry(0.22, 16, 12), new T.MeshBasicMaterial({ color: 0xffeb3b }), 'sun', [sunR * Math.cos(2.2), 0, sunR * Math.sin(2.2)]);
        H.k3.add(T, root, new T.SphereGeometry(0.5, 16, 12), new T.MeshBasicMaterial({ color: 0xfff8e1, transparent: true, opacity: 0.6 }), 'core', [0, 0, 0]);
        const L = new T.Group(); root.add(L); L.add(H.k3.label(T, 'Sun is here', [s.position.x, 1.0, s.position.z], 0.55)); L.add(H.k3.label(T, 'Centre', [0, 1.5, 0], 0.55)); L.add(H.k3.label(T, '100,000 light years across', [0, -2.2, 10.5], 0.55));
        root.rotation.set(0.5, 0, 0);
        const D = { sun: ['Our Sun', 'One of 100 to 400 billion stars in the Milky Way, about 26,000 light years from the centre, in a smaller arm called the Orion Arm. It takes about 230 million years to go once round the galaxy.'], core: ['Galactic centre', 'A bulge of old stars around a supermassive black hole called Sagittarius A*, about 4 million times the mass of the Sun.'] };
        const picks = H.k3.pickables(root);
        return { pickables: picks, zMin: 8, zMax: 40, tick(t) { root.rotation.y = -t / 30000; }, onPick: H.k3.picker(info, picks, D), buttons: H.k3.toggles([{ label: 'Labels', on: true, set: v => { L.visible = v; } }]) };
      } };
    const orion = { camZ: 16, hint: 'Press View from Earth to see the familiar pattern, then drag to turn it.',
      fallback: H.k3fb(['os-orion'], 'From Earth, Orion’s stars make a hunter shape, but they lie at very different distances: Bellatrix about 250 light years away and Alnilam about 1,340.'),
      build(T, root, cam, info) {
        const S = [['Betelgeuse', 5.919, 7.41, 548, 0xff7043, 0.3, 'A red supergiant about 550 light years away, so big that it would swallow the orbit of Mars.'], ['Rigel', 5.242, -8.2, 863, 0xbbdefb, 0.36, 'A blue supergiant about 860 light years away: the brightest star in Orion.'], ['Bellatrix', 5.419, 6.35, 250, 0xbbdefb, 0.24, 'The nearest of the main stars, about 250 light years away.'], ['Saiph', 5.796, -9.67, 650, 0xbbdefb, 0.24, 'A blue supergiant about 650 light years away.'], ['Alnitak', 5.679, -1.94, 1260, 0xe3f2fd, 0.25, 'The left belt star, about 1,260 light years away.'], ['Alnilam', 5.603, -1.2, 1344, 0xe3f2fd, 0.26, 'The middle belt star and the farthest, about 1,340 light years away.'], ['Mintaka', 5.533, -0.3, 1200, 0xe3f2fd, 0.23, 'The right belt star, about 1,200 light years away.']];
        const dir = s => { const ra = s[1] * 15 * Math.PI / 180, de = s[2] * Math.PI / 180; return new T.Vector3(Math.cos(de) * Math.cos(ra), Math.sin(de), Math.cos(de) * Math.sin(ra)); };
        const f = new T.Vector3(); S.forEach(s => f.add(dir(s))); f.normalize();
        root.parent.background = new T.Color(0x05070f);
        const u = new T.Vector3(0, 1, 0).sub(f.clone().multiplyScalar(f.y)).normalize(), r = new T.Vector3().crossVectors(u, f), sc = 1 / 160;
        const P = S.map(s => { const p = dir(s).multiplyScalar(s[3] * sc); return new T.Vector3(p.dot(r), p.dot(u), -p.dot(f)); });
        const cen = new T.Vector3(); P.forEach(p => cen.add(p)); cen.multiplyScalar(1 / P.length); P.forEach(p => p.sub(cen));
        const earth = cen.clone().negate();
        const Lg = new T.Group(); root.add(Lg); const stars = [];
        S.forEach((s, i) => { const m = H.k3.add(T, root, new T.SphereGeometry(1, 20, 14), new T.MeshBasicMaterial({ color: s[4] }), s[0], [P[i].x, P[i].y, P[i].z]); m.userData.txt = s[6]; m.userData.sz = s[5]; m.userData.de = P[i].distanceTo(earth); stars.push(m); Lg.add(H.k3.label(T, `${s[0]} · ${s[3].toLocaleString('en-IN')} ly`, [P[i].x, P[i].y + [0.55, -0.6, 0.55, -0.6, 0.6, 1.2, -0.6][i], P[i].z], 0.28)); });
        [[0, 4], [2, 6], [4, 5], [5, 6], [4, 3], [6, 1], [0, 2]].forEach(e => root.add(new T.Line(new T.BufferGeometry().setFromPoints([P[e[0]], P[e[1]]]), new T.LineBasicMaterial({ color: 0x64b5f6, transparent: true, opacity: 0.8 }))));
        const E = H.k3.add(T, root, new T.SphereGeometry(0.25, 20, 14), new T.MeshStandardMaterial({ map: H.earthTex(T) }), 'Earth', [earth.x, earth.y, earth.z]); E.userData.txt = 'Earth. From here all seven stars appear on the same flat sky, making the shape of a hunter.';
        const eLab = H.k3.label(T, 'Earth', [earth.x, earth.y - 0.6, earth.z], 0.36); Lg.add(eLab);
        const sight = new T.Group(); root.add(sight); P.forEach(p => sight.add(new T.Line(new T.BufferGeometry().setFromPoints([earth, p]), new T.LineBasicMaterial({ color: 0xffd54f, transparent: true, opacity: 0.4 })))); sight.visible = false;
        const z0 = cam.position.z;
        const fromEarth = on => { E.visible = !on; Lg.visible = !on; stars.forEach(m => m.scale.setScalar(on ? 0.009 * m.userData.de : m.userData.sz)); cam.fov = on ? 32 : 40; cam.updateProjectionMatrix();
          if (on) { root.rotation.set(0, 0, 0); cam.position.z = earth.z; info.innerHTML = '<h4>Orion seen from Earth</h4><p style="margin:0">The familiar pattern: Betelgeuse and Bellatrix are the shoulders, the three belt stars are in the middle, Saiph and Rigel are the knees. Now tap Interact and drag to turn it.</p>'; }
          else { cam.position.z = z0; root.rotation.set(0.35, -1.25, 0); info.innerHTML = '<h4>Orion from the side</h4><p style="margin:0">Seen from far away, the stars are spread out in depth. Only from Earth do they line up into the hunter’s shape.</p>'; } };
        fromEarth(false);
        const picks = H.k3.pickables(root);
        return { pickables: picks, zMin: 1, zMax: 24, onPick(o) { info.innerHTML = `<h4>${H.esc(o.userData.id)}</h4><p style="margin:0">${H.fmt(o.userData.txt)}</p>`; },
          buttons: H.k3.toggles([{ label: 'View from Earth', once: true, set: () => fromEarth(true) }, { label: 'Side view', once: true, set: () => fromEarth(false) }, { label: 'Lines of sight', on: false, set: v => { sight.visible = v; } }]) };
      } };
    return H.view3D(body, [{ id: 'ss', label: 'Solar system', def: () => sun }, { id: 'mw', label: 'Milky Way', def: () => galaxy }, { id: 'or', label: 'Orion', def: () => orion }]);
  }
};

/* ---------- How the solar system formed (animated) ---------- */
IX.nebula3D = {
  title: 'From a cloud of dust to the planets', code: ['C11.3'], tag: '3D', activity: ['C11-A5'], goal: 'Press Play to watch a spinning cloud of gas and dust collapse into the Sun and a disc that forms planets.',
  notice: 'As the cloud shrank it spun faster and flattened into a disc, just as a spinning dancer turns faster when pulling in the arms. This is why all the planets orbit in nearly the same plane and the same direction.',
  alt: '<ol><li>A huge, slowly turning cloud of gas and dust: a nebula.</li><li>Gravity pulls it inwards; it spins faster and flattens into a disc.</li><li>Most of the matter gathers at the centre, which becomes hot and dense enough to shine: the Sun.</li><li>In the disc, dust and rock stick together into larger and larger lumps that become the planets, all orbiting the same way.</li><li>This happened about 4.6 billion years ago; the earth is about 4.54 billion years old.</li></ol>',
  init(body) {
    let t0 = -1;
    const stages = [[0, '1. A nebula', 'A huge, cold cloud of gas and dust turns slowly.'], [3, '2. Collapse', 'Gravity pulls the cloud inwards. It spins faster and **flattens into a disc**.'], [8, '3. The Sun forms', 'Most of the matter falls to the centre, which becomes hot and dense enough to shine.'], [12, '4. Planets form', 'Dust and rock in the disc stick together into larger and larger bodies: the **planets**, all orbiting the same way.'], [17, 'About 4.6 billion years ago', 'The oldest meteorites show that the solar system is about 4.6 billion years old; the earth is about **4.54 billion** years old.']];
    return H.scene(body, { camZ: 20, hint: 'Press Play. You can drag to turn the cloud at any time.',
      fallback: H.k3fb(['os-universe-history'], 'A spinning cloud of gas and dust collapsed and flattened into a disc; the centre became the Sun and lumps in the disc became the planets.'),
      build(T, root, cam, info) {
        root.parent.background = new T.Color(0x070a14); const N = 5000, R = H.rnd(12), a0 = new Float32Array(N * 3), pos = new Float32Array(N * 3), dat = [];
        const ring = [2.4, 3.4, 4.6, 6.2, 8.2];
        for (let i = 0; i < N; i++) { const u = R() * 6.283, v = Math.acos(2 * R() - 1), r = 7 * Math.cbrt(R()); const p = [r * Math.sin(v) * Math.cos(u), r * Math.cos(v) * 0.8, r * Math.sin(v) * Math.sin(u)]; a0.set(p, i * 3); const rd = i < N * 0.35 ? 0.05 + R() * 0.6 : 1.3 + R() * 7.4, k = ring.reduce((b, x, j) => Math.abs(x - rd) < Math.abs(ring[b] - rd) ? j : b, 0); dat.push({ ang: Math.atan2(p[2], p[0]), r0: Math.hypot(p[0], p[2]), y0: p[1], rd, k, sun: i < N * 0.35 }); }
        pos.set(a0); const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3));
        const pm = new T.PointsMaterial({ color: 0xffcc80, size: 0.12, transparent: true, opacity: 0.85, depthWrite: false }); root.add(new T.Points(g, pm));
        const sun = H.k3.add(T, root, new T.SphereGeometry(1, 32, 20), new T.MeshBasicMaterial({ color: 0xffb300 }), 'sun'); sun.scale.setScalar(0.01);
        const pl = ring.map((r, j) => { const m = H.k3.add(T, root, new T.SphereGeometry(1, 20, 14), H.k3.mat(T, [0x9e9e9e, 0xe6c27a, 0x2196f3, 0xd84315, 0xd7b899][j]), 'planet'); m.scale.setScalar(0.01); m.userData.r = r; m.userData.ph = j * 1.3; return m; });
        const sm = s => s * s * (3 - 2 * s), cl = x => Math.max(0, Math.min(1, x));
        const say = t => { const s = stages.filter(x => t >= x[0]).pop(); info.innerHTML = `<h4>${s[1]}</h4><p style="margin:0">${H.fmt(s[2])}</p>`; };
        let tl = 0, last = null; root.rotation.set(0.45, 0, 0);
        const tick = ts => { const dt = last == null ? 0 : Math.min(0.05, (ts - last) / 1000); last = ts; const t = t0 < 0 ? 0 : (performance.now() - t0) / 1000; tl += dt;
          const c = sm(cl((t - 2) / 6)), f = sm(cl((t - 11) / 6));
          for (let i = 0; i < N; i++) { const d = dat[i], rr = d.sun ? d.r0 + (d.rd - d.r0) * c : d.r0 + (d.rd - d.r0) * c, w = 0.05 + c * 1.6 / Math.pow(Math.max(0.6, rr), 1.5);
            d.ang += w * dt; let x = rr * Math.cos(d.ang), z = rr * Math.sin(d.ang), y = d.y0 * (1 - c * 0.96);
            if (!d.sun && f > 0) { const p = pl[d.k], pa = p.userData.ph + tl * 1.6 / Math.pow(p.userData.r, 1.5), px = p.userData.r * Math.cos(pa), pz = p.userData.r * Math.sin(pa), ff = cl(f * 1.4 - (i % 7) * 0.05); x += (px - x) * ff; z += (pz - z) * ff; y *= 1 - ff; }
            pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z; }
          g.attributes.position.needsUpdate = true;
          sun.scale.setScalar(0.01 + sm(cl((t - 6) / 5)) * 0.95); pm.opacity = 0.85 - f * 0.6;
          pl.forEach((p, j) => { const pa = p.userData.ph + tl * 1.6 / Math.pow(p.userData.r, 1.5); p.position.set(p.userData.r * Math.cos(pa), 0, p.userData.r * Math.sin(pa)); p.scale.setScalar(0.01 + f * [0.16, 0.24, 0.26, 0.2, 0.5][j]); });
          if (t0 >= 0) say(t); };
        info.innerHTML = '<h4>1. A nebula</h4><p style="margin:0">Press Play to start.</p>';
        const D = { sun: ['The young Sun', 'It formed from most of the cloud’s matter. When its centre became hot enough, hydrogen began to fuse into helium and it started to shine.'], planet: ['A young planet', 'Formed as dust and rock in the disc stuck together and swept up material along its orbit.'] };
        const picks = [sun, ...pl];
        return { pickables: picks, zMin: 8, zMax: 30, tick, onPick: H.k3.picker(info, picks, D),
          buttons: H.k3.toggles([{ label: 'Play', pri: true, once: true, play: true, set: () => { t0 = performance.now(); dat.forEach((d, i) => { d.r0 = Math.hypot(a0[i * 3], a0[i * 3 + 2]); d.ang = Math.atan2(a0[i * 3 + 2], a0[i * 3]); }); } }]) };
      } });
  }
};

/* ---------- Layers of the earth, cut away ---------- */
IX.earthLayers3D = {
  title: 'Inside the earth in 3D', code: ['C11.3'], tag: '3D', activity: ['C11-A5'], goal: 'Look into the cut-away earth and tap each layer. Switch to a true-scale crust to see how thin it really is.',
  notice: 'When the young earth was molten, heavy iron sank to the centre to make the core and lighter rock floated up to make the crust. The crust is thinner, compared with the earth, than the skin of an apple.',
  alt: '<ul><li>Crust: solid rock, 5–10 km thick under oceans and up to about 70 km under the Himalaya and Tibet.</li><li>Mantle: hot rock down to about 2,900 km; it is solid but flows very slowly.</li><li>Outer core: liquid iron and nickel from 2,900 to 5,150 km deep, about 4,000–5,500 °C; its movement makes the earth’s magnetic field.</li><li>Inner core: solid iron and nickel, radius about 1,220 km, about 5,400 °C; it stays solid because of the enormous pressure.</li></ul>',
  init(body) {
    let scale = false;
    return H.scene(body, { camZ: 9.5, hint: 'Tap Interact, drag to turn, and tap a layer.',
      fallback: H.k3fb([], 'Crust (5–70 km), mantle (to 2,900 km), liquid outer core (2,900–5,150 km) and solid inner core (5,150–6,371 km).'),
      build(T, root, cam, info) {
        const R = 3, M = H.k3.mat, G = new T.Group(); root.add(G);
        const L = [['crust', 1, 0x8d6e63], ['mantle', 0.93, 0xe65100], ['outer', 3480 / 6371, 0xffb300], ['inner', 1220 / 6371, 0xfff59d]];
        const parts = [];
        const build = () => { parts.forEach(p => { G.remove(p); p.geometry.dispose(); }); parts.length = 0;
          const rad = L.map(l => l[1]); rad[1] = scale ? 1 - 35 / 6371 : 0.93;
          L.forEach((l, i) => { const r = rad[i] * R, rin = i < 3 ? rad[i + 1] * R : 0;
            const sph = new T.Mesh(new T.SphereGeometry(r, 64, 40, 0, Math.PI * 1.5), i === 0 ? new T.MeshStandardMaterial({ map: H.earthTex(T), roughness: 0.85, side: T.DoubleSide }) : M(T, l[2], { side: T.DoubleSide })); sph.userData.id = l[0]; G.add(sph); parts.push(sph);
            [0, 1].forEach(k => { const cap = new T.Mesh(new T.RingGeometry(rin, r, 64, 1, Math.PI / 2, Math.PI), M(T, i === 0 ? 0x6d4c41 : l[2], { side: T.DoubleSide, emi: i === 2 ? 0x331a00 : i === 3 ? 0x333300 : 0 })); cap.userData.id = l[0]; if (k) cap.rotation.y = -Math.PI / 2; G.add(cap); parts.push(cap); }); }); };
        build(); G.rotation.y = Math.PI * 0.75 - 0.25; root.rotation.set(0.35, 0.1, 0);
        const Lb = new T.Group(); root.add(Lb);
        [['Crust', [2.7, 2.3, 1.6]], ['Mantle', [1.0, 1.5, 1.6]], ['Outer core', [0.8, 0.2, 1.7]], ['Inner core', [-0.1, -0.5, 1.3]]].forEach(l => Lb.add(H.k3.label(T, l[0], l[1], 0.34)));
        const D = { crust: ['Crust', 'Solid rock: about 5–10 km thick under the oceans and up to about 70 km under the Himalaya and Tibet. We live on it, and all minerals we mine come from it.'], mantle: ['Mantle', 'Hot rock from the base of the crust to about 2,900 km deep. It is solid but flows very slowly, carrying the plates of the crust with it.'], outer: ['Outer core', 'Liquid iron and nickel, 2,900–5,150 km deep, at about 4,000–5,500 °C. The moving liquid metal makes the earth’s magnetic field.'], inner: ['Inner core', 'A solid ball of iron and nickel about 1,220 km in radius, at about 5,400 °C, as hot as the surface of the Sun. It stays solid because of the huge pressure.'] };
        const picks = () => parts;
        return { pickables: parts, zMin: 5, zMax: 16, onPick: H.k3.picker(info, parts, D),
          buttons: H.k3.toggles([{ label: 'True-scale crust', on: false, set: v => { scale = v; build(); if (v) info.innerHTML = '<p style="margin:0">At true scale the crust (about 35 km on average) is only 0.5% of the earth’s radius: a thin skin.</p>'; } }, { label: 'Labels', on: true, set: v => { Lb.visible = v; } }]) };
      } });
  }
};
