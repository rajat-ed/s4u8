/* =====================================================================
   3D models, part 1: cells, microscope, microbes, flower, fertilisation,
   seeds, robot arm. Drawn in code with three.js; each has a flat fallback.
   ===================================================================== */
H.k3fb = (keys, text) => el => el.insertAdjacentHTML('beforeend', `<div class="k3fb">${keys.map(k => H.figImg(k, 260)).join('')}${text ? `<p>${H.fmt(text)}</p>` : ''}</div>`);
H.lathe = (T, pts, seg = 48, p0 = 0, pl = Math.PI * 2) => new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), seg, p0, pl);
/* Capsule (rounded rod) along y: radius r, straight length L */
H.capsule = (T, r, L, seg = 32) => { const pts = []; for (let i = 0; i <= 10; i++) { const a = Math.PI - i * Math.PI / 20; pts.push([r * Math.sin(a), -L / 2 + r * Math.cos(a)]); } for (let i = 0; i <= 10; i++) { const a = Math.PI / 2 - i * Math.PI / 20; pts.push([r * Math.sin(a), L / 2 + r * Math.cos(a)]); } pts[0][0] = 0.0001; pts[pts.length - 1][0] = 0.0001; return H.lathe(T, pts, seg); };
H.tube = (T, pts, r, seg, closed) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(p[0], p[1], p[2])), !!closed), seg || pts.length * 6, r, 6, !!closed);
/* Seeded random numbers so models look the same every time */
H.rnd = seed => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
/* Points spread evenly over a sphere */
H.fibo = (n, r) => Array.from({ length: n }, (_, i) => { const y = 1 - 2 * (i + 0.5) / n, rr = Math.sqrt(1 - y * y), a = i * Math.PI * (3 - Math.sqrt(5)); return [r * rr * Math.cos(a), r * y, r * rr * Math.sin(a)]; });

/* ---------- Animal and plant cells ---------- */
IX.cell3D = {
  title: 'Animal and plant cells in 3D', code: ['C3.1'], tag: '3D', activity: ['C3-A2', 'C3-A3'], goal: 'Switch between a plant cell and an animal cell. Turn each one and tap a part to see what it does.',
  notice: 'Only the plant cell has a cell wall, chloroplasts and one large vacuole. Both cells have a membrane, cytoplasm, a nucleus, mitochondria and ribosomes.',
  alt: '<p><b>Plant cell:</b> a box-shaped cell with a green cellulose wall, a thin membrane just inside it, a large blue central vacuole filling the middle, a purple nucleus pushed to one side, green oval chloroplasts and orange mitochondria near the edges, and tiny ribosomes. <b>Animal cell:</b> a rounded cell with only a membrane, a large central nucleus with a nucleolus, orange mitochondria, a few small vacuoles, two centrioles, small lysosomes, a Golgi stack and tiny ribosomes.</p>',
  init(body) {
    const D = { wall: ['Cell wall (plant only)', 'A tough layer of **cellulose** outside the membrane. It gives the cell a fixed shape and stops it bursting when full of water.'], mem: ['Cell membrane', 'A thin, flexible layer that controls what enters and leaves the cell.'], cyt: ['Cytoplasm', 'Jelly-like fluid that holds the organelles. Many of the cell’s reactions happen here.'], vac: ['Vacuole', 'A sac of cell sap. Plant cells have one **large permanent** vacuole that keeps the cell firm; animal cells have a few small, temporary ones.'], nuc: ['Nucleus', 'Controls the cell and holds the chromosomes (DNA). The dark spot inside is the **nucleolus**, which makes ribosomes.'], chl: ['Chloroplast (plant only)', 'Contains green **chlorophyll** and makes food by photosynthesis.'], mit: ['Mitochondrion', 'Releases energy from food by respiration: the cell’s “powerhouse”.'], rib: ['Ribosomes', 'Tiny grains that make proteins. They float in the cytoplasm or sit on the endoplasmic reticulum.'], cen: ['Centrioles (animal only)', 'Two short tubes at right angles that help the cell divide.'], lys: ['Lysosome', 'A small sac of enzymes that digests waste and worn-out parts.'], gol: ['Golgi apparatus', 'A stack of flat sacs that packs proteins and sends them out of the cell.'] };
    const labelsOn = { v: true };
    const cell = kind => ({ camZ: 10, hint: 'Tap Interact, drag to turn, pinch or scroll to zoom, and tap a part.',
      fallback: el => { el.insertAdjacentHTML('beforeend', '<div class="sub2"></div>'); H.organExplorer(H.$('.sub2', el), { [kind]: { name: kind === 'plant' ? 'Plant cell' : 'Animal cell', cfg: H.LAB[kind] } }); },
      build(T, root, cam, info) {
        const M = H.k3.mat, A = (g, m, id, p, s, r) => H.k3.add(T, root, g, m, id, p, s, r), R = H.rnd(kind === 'plant' ? 7 : 11), L = new T.Group();
        const lab = (t, p) => L.add(H.k3.label(T, t, p, 0.36));
        if (kind === 'plant') {
          const wall = A(new T.BoxGeometry(6, 4, 3.4), M(T, 0x5d8f2b, { op: 0.2 }), 'wall', [0, 0, 0]);
          root.add(new T.LineSegments(new T.EdgesGeometry(wall.geometry), new T.LineBasicMaterial({ color: 0x3b6b14 })));
          A(new T.BoxGeometry(5.75, 3.75, 3.15), M(T, 0xc5e1a5, { op: 0.16 }), 'mem', [0, 0, 0]);
          A(new T.SphereGeometry(1, 40, 28), M(T, 0x90caf9, { op: 0.5 }), 'vac', [-0.4, 0, 0], [2.0, 1.35, 1.15]);
          A(new T.SphereGeometry(0.62, 32, 24), M(T, 0x7e57c2, { op: 0.85 }), 'nuc', [2.15, 0.75, 0.3]);
          A(new T.SphereGeometry(0.22, 20, 14), M(T, 0x311b92), 'nuc', [2.2, 0.8, 0.35]);
          [[-2.4, 1.4, 1], [-2.5, -1.3, -0.6], [1.6, -1.4, 1.1], [0.6, 1.5, -1.2], [2.3, -0.6, -1.1], [-1, -1.5, 1.2], [-1.6, 1.5, -1]].forEach(p => A(new T.SphereGeometry(0.3, 20, 14), M(T, 0x2e7d32), 'chl', p, [1.6, 0.75, 0.9], [0, R() * 3, 0]));
          [[2.4, 1.45, -0.8], [-2.45, 0.2, 1.3], [1.2, -1.5, -1.2]].forEach(p => A(new T.SphereGeometry(0.28, 16, 12), M(T, 0xff8f00), 'mit', p, [1.6, 0.75, 0.75], [0, R() * 3, R()]));
          for (let i = 0; i < 40; i++) { const p = [(R() - 0.5) * 5.4, (R() - 0.5) * 3.4, (R() - 0.5) * 2.9]; if (Math.hypot(p[0] / 2.2 + 0.2, p[1] / 1.5, p[2] / 1.3) > 1.05) A(new T.SphereGeometry(0.06, 8, 6), M(T, 0x5d4037), 'rib', p); }
          lab('Cell wall', [-2.6, 2.4, 1.7]); lab('Vacuole', [-0.4, 0.2, 1.4]); lab('Nucleus', [2.2, 1.6, 0.5]); lab('Chloroplast', [-2.5, -1.9, 1.2]); lab('Mitochondrion', [1.3, -2.2, -1.2]); lab('Cell membrane', [2.7, -1.5, 1.6]);
          root.rotation.set(0.35, -0.6, 0);
        } else {
          A(new T.SphereGeometry(1, 48, 32), M(T, 0xf48fb1, { op: 0.22 }), 'mem', [0, 0, 0], [3.2, 2.2, 2.4]);
          A(new T.SphereGeometry(0.97, 40, 28), M(T, 0xfce4ec, { op: 0.12 }), 'cyt', [0, 0, 0], [3.2, 2.2, 2.4]);
          A(new T.SphereGeometry(0.85, 32, 24), M(T, 0x7e57c2, { op: 0.8 }), 'nuc', [-0.2, 0.1, 0]);
          A(new T.SphereGeometry(0.3, 20, 14), M(T, 0x311b92), 'nuc', [-0.05, 0.2, 0.2]);
          [[1.7, 0.9, 0.7], [-1.9, -0.8, 0.9], [1.4, -1.1, -0.9], [-1.5, 1.1, -1], [2.2, -0.2, 0.5]].forEach(p => A(new T.SphereGeometry(0.28, 16, 12), M(T, 0xff8f00), 'mit', p, [1.7, 0.75, 0.75], [R(), R() * 3, R()]));
          [[1.9, 0.3, -1], [-1.1, -1.3, -0.9], [0.8, 1.3, 1.1]].forEach((p, i) => A(new T.SphereGeometry(0.22 + i * 0.05, 16, 12), M(T, 0x90caf9, { op: 0.6 }), 'vac', p));
          [[0.6, -1.2, 1.2], [-2.3, 0.4, -0.5], [2.4, 0.9, -0.2]].forEach(p => A(new T.SphereGeometry(0.16, 12, 10), M(T, 0x8e24aa), 'lys', p));
          A(new T.CylinderGeometry(0.09, 0.09, 0.4, 9), M(T, 0x00897b), 'cen', [1.1, 0.8, -0.2], null, [0, 0, 0]);
          A(new T.CylinderGeometry(0.09, 0.09, 0.4, 9), M(T, 0x00897b), 'cen', [1.25, 0.8, -0.1], null, [Math.PI / 2, 0, 0]);
          for (let k = 0; k < 4; k++) A(new T.TorusGeometry(0.45 - k * 0.04, 0.05, 6, 24, Math.PI * 0.9), M(T, 0xfdd835), 'gol', [0.95, -0.35 - k * 0.14, 0.6], [1, 1, 0.5], [Math.PI / 2, 0, 0.3]);
          for (let i = 0; i < 45; i++) { const p = [(R() - 0.5) * 5.6, (R() - 0.5) * 3.6, (R() - 0.5) * 4]; const q = Math.hypot(p[0] / 3, p[1] / 2.05, p[2] / 2.25); if (q < 0.95 && Math.hypot(p[0] + 0.2, p[1] - 0.1, p[2]) > 1) A(new T.SphereGeometry(0.06, 8, 6), M(T, 0x5d4037), 'rib', p); }
          lab('Cell membrane', [-2.4, 2.1, 0.9]); lab('Nucleus', [-0.2, 1.15, 0.6]); lab('Mitochondrion', [1.8, 1.55, 0.8]); lab('Centrioles', [1.4, 1.35, -0.4]); lab('Golgi', [1.2, -0.9, 1.3]); lab('Vacuole', [-1.2, -1.85, -0.9]); lab('Lysosome', [0.7, -1.75, 1.6]);
          root.rotation.set(0.3, -0.4, 0);
        }
        root.add(L); L.visible = labelsOn.v;
        const picks = H.k3.pickables(root);
        return { pickables: picks, zMin: 5, zMax: 15, onPick: H.k3.picker(info, picks, D), buttons: H.k3.toggles([{ label: 'Labels', on: labelsOn.v, set: v => { labelsOn.v = v; L.visible = v; } }]) };
      } });
    return H.view3D(body, [{ id: 'plant', label: 'Plant cell', def: () => cell('plant') }, { id: 'animal', label: 'Animal cell', def: () => cell('animal') }]);
  }
};

/* ---------- Compound microscope ---------- */
IX.microscope3D = {
  title: 'Parts of a compound microscope', code: ['C3.1'], tag: '3D', activity: ['C3-A1'], goal: 'Turn the microscope and tap each part to learn its job. Turn the nosepiece to change the objective lens.',
  notice: 'Total magnification = eyepiece × objective. With a 10× eyepiece, the 4×, 10× and 40× objectives give 40×, 100× and 400×.',
  alt: '<ul><li>Eyepiece (10×) at the top, where you look.</li><li>Body tube joining the eyepiece to the objectives.</li><li>Revolving nosepiece holding three objective lenses: 4×, 10× and 40×.</li><li>Stage with a hole and two clips that hold the slide.</li><li>Diaphragm under the stage controls how much light passes.</li><li>Mirror at the bottom reflects light up through the slide.</li><li>Coarse and fine adjustment knobs on the arm move the tube to focus.</li><li>Arm to carry it; base to keep it steady.</li></ul>',
  init(body) {
    const D = { eye: ['Eyepiece (ocular lens)', 'The lens you look through. It usually magnifies **10×**.'], tube: ['Body tube', 'Holds the eyepiece at the right distance from the objective lenses.'], nose: ['Revolving nosepiece', 'Turns to bring a different objective lens over the slide.'], obj: ['Objective lens', 'The lens near the slide: **4×** (red), **10×** (yellow) or **40×** (blue). Start with the lowest power.'], stage: ['Stage', 'The flat platform where the slide is placed, over a hole that lets light through.'], clip: ['Stage clips', 'Hold the slide still on the stage.'], slide: ['Glass slide', 'Holds the specimen, such as a thin piece of onion skin, under a cover slip.'], dia: ['Diaphragm', 'Opens or closes to control how much light reaches the specimen.'], mir: ['Mirror', 'Reflects light from a window or lamp up through the hole in the stage. Many microscopes have a lamp instead.'], coarse: ['Coarse adjustment knob', 'Moves the tube a long way to find the image. Use it only with the low-power objective.'], fine: ['Fine adjustment knob', 'Moves the tube a tiny amount to make the image sharp.'], arm: ['Arm', 'Holds the tube and stage. Carry the microscope by the arm, with a hand under the base.'], base: ['Base', 'The heavy bottom that keeps the microscope steady.'] };
    const objs = [{ m: 4, c: 0xe53935, l: 0.45 }, { m: 10, c: 0xfdd835, l: 0.6 }, { m: 40, c: 0x1e88e5, l: 0.78 }];
    let cur = 0, target = 0;
    return H.scene(body, { camZ: 11, hint: 'Tap Interact, drag to turn, and tap a part.',
      fallback: H.k3fb(['os-microscopes'], 'Parts: eyepiece, body tube, revolving nosepiece, objective lenses, stage and clips, diaphragm, mirror or lamp, coarse and fine adjustment knobs, arm and base.'),
      build(T, root, cam, info) {
        const M = H.k3.mat, A = (g, m, id, p, s, r, par) => H.k3.add(T, par || root, g, m, id, p, s, r);
        const metal = () => M(T, 0x37474f, { rough: 0.35, metal: 0.4 }), cream = () => M(T, 0xeceff1, { rough: 0.45 });
        A(new T.BoxGeometry(2.8, 0.35, 2.2), metal(), 'base', [0, -3, -0.2]);
        H.k3.add(T, root, H.tube(T, [[0, -2.85, -1.0], [0, -1.6, -1.25], [0, 0, -1.25], [0, 1.4, -0.95], [0, 1.9, -0.35]], 0.28, 40), metal(), 'arm');
        A(new T.BoxGeometry(2.3, 0.14, 2), cream(), 'stage', [0, -0.9, 0.2]);
        A(new T.CylinderGeometry(0.25, 0.25, 0.16, 24), M(T, 0x111111), 'stage', [0, -0.9, 0.2]);
        A(new T.BoxGeometry(1.4, 0.03, 0.55), M(T, 0xb3e5fc, { op: 0.55 }), 'slide', [0, -0.81, 0.2]);
        A(new T.BoxGeometry(0.2, 0.18, 0.16), M(T, 0xd84315), 'slide', [0, -0.78, 0.2]);
        [-0.85, 0.85].forEach(x => A(new T.BoxGeometry(0.12, 0.05, 0.9), M(T, 0xb0bec5, { metal: 0.6, rough: 0.3 }), 'clip', [x, -0.79, 0.25], null, [0, x > 0 ? 0.35 : -0.35, 0]));
        A(new T.CylinderGeometry(0.42, 0.42, 0.14, 24), M(T, 0x546e7a), 'dia', [0, -1.15, 0.2]);
        const mirror = new T.Group(); mirror.position.set(0, -2.25, 0.2); mirror.rotation.x = -0.55; root.add(mirror);
        A(new T.CylinderGeometry(0.55, 0.55, 0.06, 32), M(T, 0xe0f7fa, { metal: 0.9, rough: 0.08 }), 'mir', [0, 0, 0], null, null, mirror);
        A(new T.TorusGeometry(0.56, 0.04, 6, 32), metal(), 'mir', [0, 0, 0], null, [Math.PI / 2, 0, 0], mirror);
        H.k3.rod(T, root, [0, -2.85, -0.75], [0, -2.3, 0.05], 0.06, metal(), 'mir');
        A(new T.CylinderGeometry(0.3, 0.3, 2.2, 28), cream(), 'tube', [0, 1.45, 0.2]);
        A(new T.CylinderGeometry(0.22, 0.24, 0.6, 24), M(T, 0x263238), 'eye', [0, 2.85, 0.2]);
        A(new T.CylinderGeometry(0.25, 0.25, 0.1, 24), M(T, 0x111111), 'eye', [0, 3.17, 0.2]);
        A(new T.BoxGeometry(0.5, 0.4, 0.8), metal(), 'arm', [0, 1.7, -0.3]);
        const nose = new T.Group(); nose.position.set(0, 0.25, 0.2); root.add(nose);
        A(new T.CylinderGeometry(0.62, 0.5, 0.26, 32), metal(), 'nose', [0, 0, 0], null, null, nose);
        objs.forEach((o, i) => { const g = new T.Group(), a = i * 2 * Math.PI / 3; g.position.set(0.32 * Math.sin(a), -0.1, 0.32 * Math.cos(a)); g.rotation.set(-0.32 * Math.cos(a), 0, 0.32 * Math.sin(a)); nose.add(g);
          A(new T.CylinderGeometry(0.14, 0.17, o.l, 20), M(T, 0xcfd8dc, { metal: 0.7, rough: 0.25 }), 'obj', [0, -o.l / 2, 0], null, null, g).userData.mag = o.m;
          A(new T.CylinderGeometry(0.175, 0.175, 0.06, 20), M(T, o.c), 'obj', [0, -o.l * 0.35, 0], null, null, g).userData.mag = o.m; });
        [-1, 1].forEach(sd => { A(new T.CylinderGeometry(0.36, 0.36, 0.16, 28), M(T, 0x455a64, { rough: 0.6 }), 'coarse', [0.42 * sd, 0.15, -1.2], null, [0, 0, Math.PI / 2]); A(new T.CylinderGeometry(0.2, 0.2, 0.14, 24), M(T, 0x78909c, { rough: 0.6 }), 'fine', [0.4 * sd, -0.6, -1.25], null, [0, 0, Math.PI / 2]); });
        const L = new T.Group(); root.add(L);
        [['Eyepiece', [1.1, 3, 0.2]], ['Body tube', [-1.2, 1.6, 0.2]], ['Nosepiece', [1.3, 0.4, 0.2]], ['Objective', [-1.3, -0.25, 0.6]], ['Stage', [1.6, -0.75, 0.9]], ['Diaphragm', [-1.5, -1.3, 0.4]], ['Mirror', [1.2, -2.2, 0.4]], ['Coarse knob', [-1.9, 0.15, -1.2]], ['Fine knob', [-1.7, -0.75, -1.4]], ['Arm', [0.9, 1.3, -1.3]], ['Base', [1.7, -3.1, 0.6]]].forEach(l => L.add(H.k3.label(T, l[0], l[1], 0.3)));
        root.rotation.set(0.15, -0.75, 0); root.position.y = 0.1;
        const picks = H.k3.pickables(root), pick = H.k3.picker(info, picks, D);
        const say = () => { info.innerHTML = `<h4>Objective ${objs[target].m}× in place</h4><p style="margin:0">Total magnification = 10 × ${objs[target].m} = <b>${10 * objs[target].m}×</b>.${objs[target].m === 40 ? ' Use only the fine knob at this power.' : ''}</p>`; };
        return { pickables: picks, zMin: 6, zMax: 16,
          tick() { const want = -target * 2 * Math.PI / 3; nose.rotation.y += (want - nose.rotation.y) * 0.12; },
          onPick(o) { pick(o); if (o.userData.mag) info.insertAdjacentHTML('beforeend', `<p style="margin:4px 0 0">This one magnifies <b>${o.userData.mag}×</b>.</p>`); },
          buttons: H.k3.toggles([{ label: 'Labels', on: true, set: v => { L.visible = v; } }, { label: 'Turn the nosepiece', once: true, play: true, set: () => { target = (target + 1) % 3; cur = target; say(); } }]) };
      } });
  }
};

/* ---------- Microbes: bacterium, bacteriophage, enveloped virus ---------- */
IX.microbe3D = {
  title: 'A bacterium and two viruses in 3D', code: ['C3.4.1'], tag: '3D', goal: 'Compare a bacterium with two kinds of virus. Turn each model and tap its parts.',
  notice: 'A bacterium is a living cell with cytoplasm, ribosomes and DNA. A virus is only genetic material in a protein coat, about 20 to 50 times smaller than a bacterium, so it can multiply only inside a living cell.',
  alt: '<ul><li><b>Bacterium</b> (about 2 µm long): a rod-shaped cell with a slimy capsule, a cell wall, a cell membrane, cytoplasm, a tangle of DNA (nucleoid) with no nuclear membrane, a small ring of DNA (plasmid), ribosomes, short hair-like pili and a long whip-like flagellum.</li><li><b>Bacteriophage</b> (about 0.2 µm): a virus that attacks bacteria, with a 20-sided protein head full of DNA, a tail and six tail fibres that grip the bacterium.</li><li><b>Enveloped virus</b> such as the influenza virus (about 0.1 µm): RNA inside a protein coat, wrapped in a fatty envelope with spike proteins that attach to our cells.</li></ul>',
  init(body) {
    const D = { cap: ['Capsule (slime layer)', 'A sticky outer layer that protects the bacterium and helps it stick to surfaces.'], wall: ['Cell wall', 'Gives the bacterium its shape and stops it bursting.'], mem: ['Cell membrane', 'Controls what enters and leaves the cell.'], cyt: ['Cytoplasm', 'Fluid where the cell’s reactions happen.'], dna: ['Nucleoid (DNA)', 'A single coiled loop of DNA. Bacteria have **no true nucleus**: there is no membrane around the DNA.'], pla: ['Plasmid', 'A small extra ring of DNA. Plasmids can carry genes for resisting antibiotics.'], rib: ['Ribosomes', 'Make proteins. Every living cell has them; viruses do not.'], fla: ['Flagellum', 'A whip-like tail that spins to make the bacterium swim.'], pil: ['Pili', 'Short hairs that help the bacterium stick to surfaces and to other cells.'], head: ['Protein head (capsid)', 'A 20-sided protein shell that holds the virus’s DNA.'], vdna: ['Genetic material', 'DNA (in this phage) or RNA (in flu virus). It carries the instructions to make new viruses inside a host cell.'], tail: ['Tail', 'A hollow tube. The phage injects its DNA through it into a bacterium.'], fib: ['Tail fibres', 'Grip the surface of a bacterium.'], env: ['Envelope', 'A fatty layer taken from the last cell the virus left. Soap breaks it up, which is why washing hands works so well against these viruses.'], spk: ['Spike proteins', 'Fit onto our cells like keys, so the virus can get in.'], coat: ['Protein coat', 'Protects the RNA inside.'] };
    const sizes = { bac: 'Real length: about **2 µm** (0.002 mm).', phage: 'Real size: about **0.2 µm**, ten times shorter than the bacterium.', env: 'Real size: about **0.1 µm** (100 nm), about 20 times smaller than the bacterium.' };
    const make = kind => ({ camZ: kind === 'bac' ? 11 : kind === 'phage' ? 10.5 : 8, hint: 'Tap Interact, drag to turn, and tap a part. ' + sizes[kind].replace(/\*\*/g, ''),
      fallback: H.k3fb(kind === 'bac' ? ['os-bacterium-parts'] : ['os-virus-shapes'], ''),
      build(T, root, cam, info) {
        const M = H.k3.mat, A = (g, m, id, p, s, r) => H.k3.add(T, root, g, m, id, p, s, r), R = H.rnd(5), L = new T.Group(); root.add(L);
        const lab = (t, p) => L.add(H.k3.label(T, t, p, 0.32));
        if (kind === 'bac') {
          const g = new T.Group(); g.rotation.z = Math.PI / 2; root.add(g);
          const B = (geo, m, id, p, s, r) => H.k3.add(T, g, geo, m, id, p, s, r);
          B(H.capsule(T, 1.35, 3.4), M(T, 0xa5d6a7, { op: 0.16 }), 'cap');
          B(H.capsule(T, 1.15, 3.4), M(T, 0x43a047, { op: 0.28 }), 'wall');
          B(H.capsule(T, 1.02, 3.4), M(T, 0xffcc80, { op: 0.25 }), 'mem');
          const pts = []; for (let i = 0; i < 26; i++) pts.push([(R() - 0.5) * 1.1, (R() - 0.5) * 2.6, (R() - 0.5) * 1.1]);
          g.add(Object.assign(new T.Mesh(H.tube(T, pts, 0.05, 260, true), M(T, 0x1565c0)), { userData: { id: 'dna' } }));
          B(new T.TorusGeometry(0.22, 0.04, 8, 24), M(T, 0xd81b60), 'pla', [0.5, 1.7, 0.3], null, [0.6, 0.3, 0]);
          B(new T.TorusGeometry(0.16, 0.035, 8, 24), M(T, 0xd81b60), 'pla', [-0.55, -1.6, -0.3], null, [0.2, 1, 0]);
          for (let i = 0; i < 60; i++) { const p = [(R() - 0.5) * 1.8, (R() - 0.5) * 4.2, (R() - 0.5) * 1.8]; if (Math.hypot(p[0], p[2]) < 0.9) B(new T.SphereGeometry(0.06, 8, 6), M(T, 0x5d4037), 'rib', p); }
          const fl = []; for (let i = 0; i <= 40; i++) { const y = 2.95 + i * 0.07; fl.push([0.3 * Math.sin(i * 0.5), y, 0.3 * Math.cos(i * 0.5)]); }
          g.add(Object.assign(new T.Mesh(H.tube(T, fl, 0.05, 200), M(T, 0x6d4c41)), { userData: { id: 'fla' } }));
          H.fibo(40, 1).forEach(v => { if (Math.abs(v[1]) > 0.8) return; const a = [v[0] * 1.12, v[1] * 2.6, v[2] * 1.12], len = Math.hypot(v[0], v[2]); if (len < 0.3) return; const b = [a[0] + v[0] / len * 0.45, a[1], a[2] + v[2] / len * 0.45]; H.k3.rod(T, g, a, b, 0.025, M(T, 0x8d6e63), 'pil'); });
          lab('Flagellum', [-4.4, 0.8, 0]); lab('Capsule', [-1.2, 1.7, 0]); lab('Cell wall', [0.6, -1.5, 0.6]); lab('DNA', [0.2, 0.2, 1.1]); lab('Plasmid', [-1.9, 0.6, 0.4]); lab('Ribosomes', [-0.9, -0.6, 1.1]); lab('Pili', [1.6, 1.6, 0]);
          root.rotation.set(0.25, -0.35, 0); root.position.x = 1.2;
        } else if (kind === 'phage') {
          const hd = A(new T.IcosahedronGeometry(1.2, 0), M(T, 0x90caf9, { op: 0.45, rough: 0.3 }), 'head', [0, 1.6, 0], [1, 1.2, 1]);
          H.k3.edges(T, root, hd, 0x1565c0);
          const pts = []; for (let i = 0; i < 18; i++) pts.push([(R() - 0.5) * 1.1, 1.6 + (R() - 0.5) * 1.5, (R() - 0.5) * 1.1]);
          root.add(Object.assign(new T.Mesh(H.tube(T, pts, 0.05, 160, true), M(T, 0xd81b60)), { userData: { id: 'vdna' } }));
          A(new T.CylinderGeometry(0.45, 0.45, 0.18, 20), M(T, 0x546e7a), 'tail', [0, 0.25, 0]);
          A(new T.CylinderGeometry(0.22, 0.22, 2, 20), M(T, 0x78909c), 'tail', [0, -0.85, 0]);
          for (let i = 0; i < 9; i++) A(new T.TorusGeometry(0.26, 0.05, 6, 20), M(T, 0x546e7a), 'tail', [0, 0 - i * 0.22, 0], null, [Math.PI / 2, 0, 0]);
          A(new T.CylinderGeometry(0.55, 0.55, 0.14, 6), M(T, 0x455a64), 'tail', [0, -1.9, 0]);
          for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, c = Math.cos(a), s = Math.sin(a); const k = [0.5 * c, -1.9, 0.5 * s], m = [1.4 * c, -1.6, 1.4 * s], e = [1.7 * c, -2.9, 1.7 * s]; H.k3.rod(T, root, k, m, 0.04, M(T, 0x8d6e63), 'fib'); H.k3.rod(T, root, m, e, 0.04, M(T, 0x8d6e63), 'fib'); }
          lab('Protein head', [1.6, 2.6, 0]); lab('DNA', [-1.4, 1.6, 0.6]); lab('Tail', [0.9, -0.6, 0]); lab('Tail fibres', [-1.9, -2.6, 0]);
          root.rotation.set(0.2, 0.3, 0); root.position.y = 0.2;
        } else {
          A(new T.SphereGeometry(1.5, 48, 32), M(T, 0xffcc80, { op: 0.55 }), 'env');
          A(new T.SphereGeometry(1.15, 32, 24), M(T, 0xce93d8, { op: 0.35 }), 'coat');
          for (let k = 0; k < 8; k++) { const pts = []; for (let i = 0; i < 8; i++) pts.push([(R() - 0.5) * 1.4, (R() - 0.5) * 1.4, (R() - 0.5) * 1.4]); root.add(Object.assign(new T.Mesh(H.tube(T, pts, 0.05, 60), M(T, 0xd81b60)), { userData: { id: 'vdna' } })); }
          H.fibo(56, 1).forEach(v => { const a = v.map(x => x * 1.45), b = v.map(x => x * 1.95); H.k3.rod(T, root, a, b, 0.04, M(T, 0x6a1b9a), 'spk'); A(new T.SphereGeometry(0.12, 10, 8), M(T, 0x8e24aa), 'spk', b); });
          lab('Spike proteins', [1.6, 2.1, 0.5]); lab('Envelope', [-2.3, 0.8, 0.6]); lab('RNA', [0.2, -0.2, 1.7]);
        }
        const picks = H.k3.pickables(root), pick = H.k3.picker(info, picks, D);
        return { pickables: picks, zMin: 4, zMax: 14, onPick: pick, buttons: H.k3.toggles([{ label: 'Labels', on: true, set: v => { L.visible = v; } }]) };
      } });
    return H.view3D(body, [{ id: 'bac', label: 'Bacterium', def: () => make('bac') }, { id: 'phage', label: 'Bacteriophage', def: () => make('phage') }, { id: 'env', label: 'Flu virus', def: () => make('env') }]);
  }
};

/* ---------- Flower ---------- */
H.flowerParts = { stig: ['Stigma', 'The sticky top of the carpel. It catches pollen grains.'], sty: ['Style', 'The stalk that holds up the stigma. The pollen tube grows down through it.'], ova: ['Ovary', 'The swollen base of the carpel. It holds the ovules and becomes the **fruit** after fertilisation.'], ovu: ['Ovule', 'Contains the female gamete (egg cell). Each ovule can become a **seed**.'], anth: ['Anther', 'The top of the stamen. It makes **pollen grains**, which carry the male gametes.'], fil: ['Filament', 'The stalk that holds up the anther.'], pet: ['Petal (corolla)', 'Brightly coloured, often scented, to attract insects and birds for pollination.'], sep: ['Sepal (calyx)', 'Green leaf-like parts that protect the flower when it is a bud.'], rec: ['Receptacle', 'The swollen top of the stalk where all the flower parts are attached.'], ped: ['Pedicel', 'The stalk that holds the flower.'], pol: ['Pollen grain', 'Carries the male gamete. It reaches the stigma during pollination.'] };
IX.flower3D = {
  title: 'A flower in 3D', code: ['C5.1'], tag: '3D', activity: ['C5-A2'], goal: 'Turn the flower and tap each part. Cut the ovary open to see the ovules inside.',
  notice: 'The stamen (anther + filament) is the male part. The carpel or pistil (stigma + style + ovary) is the female part. A flower with both is bisexual.',
  alt: '<p>A bisexual flower on a stalk (pedicel). From the outside in: five green sepals, five pink petals, six stamens (yellow anthers on thin filaments) and one carpel in the centre (a sticky stigma on a long style, above a green ovary). Cut open, the ovary shows small white ovules attached inside.</p>',
  init(body) {
    let cut = false, L = null;
    return H.scene(body, { camZ: 9, hint: 'Tap Interact, drag to turn, and tap a part.',
      fallback: el => { el.insertAdjacentHTML('beforeend', '<div class="sub2"></div>'); H.organExplorer(H.$('.sub2', el), { flower: { name: 'Flower', cfg: H.LAB.flower } }); },
      build(T, root, cam, info) {
        const M = H.k3.mat, A = (g, m, id, p, s, r, par) => H.k3.add(T, par || root, g, m, id, p, s, r);
        A(new T.CylinderGeometry(0.12, 0.15, 2.4, 14), M(T, 0x558b2f), 'ped', [0, -2.6, 0]);
        A(new T.SphereGeometry(0.45, 24, 16), M(T, 0x7cb342), 'rec', [0, -1.35, 0], [1, 0.6, 1]);
        const petals = [], sepals = [];
        for (let i = 0; i < 5; i++) { const a = i * 2 * Math.PI / 5 + Math.PI / 5, g = new T.Group(); g.position.set(0, -1.3, 0); g.rotation.y = -a; root.add(g);
          const s = A(new T.SphereGeometry(1, 20, 12), M(T, 0x689f38, { side: T.DoubleSide }), 'sep', [0.75, -0.25, 0], [0.75, 0.06, 0.35], [0, 0, -0.5], g); sepals.push(s); }
        for (let i = 0; i < 5; i++) { const a = i * 2 * Math.PI / 5, g = new T.Group(); g.position.set(0, -1.1, 0); g.rotation.y = -a; root.add(g);
          petals.push(A(new T.SphereGeometry(1, 28, 16), M(T, 0xf06292, { side: T.DoubleSide, rough: 0.7 }), 'pet', [1.25, 0.55, 0], [1.35, 0.06, 0.62], [0, 0, 0.55], g)); }
        for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.3, c = Math.cos(a), s = Math.sin(a), top = [0.75 * c, 0.75, 0.75 * s];
          H.k3.rod(T, root, [0.3 * c, -1.05, 0.3 * s], top, 0.03, M(T, 0xfff59d), 'fil');
          A(new T.SphereGeometry(0.1, 14, 10), M(T, 0xfbc02d), 'anth', [top[0], top[1] + 0.12, top[2]], [1, 2, 1]); }
        const prof = [[0.001, -1.05], [0.3, -1.0], [0.48, -0.8], [0.5, -0.55], [0.38, -0.3], [0.16, -0.12], [0.09, 0]];
        const whole = A(H.lathe(T, prof, 40), M(T, 0x9ccc65, { side: T.DoubleSide }), 'ova');
        const half = A(H.lathe(T, prof, 40, Math.PI * 0.5, Math.PI), M(T, 0x9ccc65, { side: T.DoubleSide }), 'ova');
        const ovules = new T.Group(); root.add(ovules);
        [[0.18, -0.75], [-0.18, -0.75], [0.2, -0.5], [-0.2, -0.5], [0, -0.85], [0, -0.38]].forEach(p => A(new T.SphereGeometry(0.075, 12, 10), M(T, 0xfafafa), 'ovu', [p[0], p[1], 0.05], [1, 1.3, 1], null, ovules));
        A(new T.CylinderGeometry(0.045, 0.07, 1.4, 12), M(T, 0xaed581), 'sty', [0, 0.7, 0]);
        A(new T.SphereGeometry(0.16, 20, 14), M(T, 0xffb300, { rough: 0.25 }), 'stig', [0, 1.45, 0], [1.3, 0.8, 1.3]);
        L = new T.Group(); root.add(L);
        [['Stigma', [-0.9, 1.75, 0]], ['Style', [-0.9, 0.9, 0]], ['Ovary', [-1.1, -0.6, 0.7]], ['Anther', [1.3, 1.15, 0.4]], ['Filament', [1.5, 0.2, 0.6]], ['Petal', [2.2, -0.2, 1.4]], ['Sepal', [-1.9, -1.8, 0.6]], ['Receptacle', [1.3, -1.6, 0.6]], ['Pedicel', [0.9, -3.2, 0]]].forEach(l => L.add(H.k3.label(T, l[0], l[1], 0.3)));
        const ovl = H.k3.label(T, 'Ovules', [0.9, -0.6, 0.6], 0.3); L.add(ovl);
        const setCut = v => { cut = v; whole.visible = !v; half.visible = v; ovules.visible = v; ovl.visible = v; [...petals, ...sepals].forEach((p, i) => { p.material.transparent = v; p.material.opacity = v ? 0.25 : 1; p.material.depthWrite = !v; p.material.needsUpdate = true; }); };
        setCut(false); root.rotation.set(0.35, 0.4, 0);
        const picks = H.k3.pickables(root);
        return { pickables: picks, zMin: 4.5, zMax: 13, onPick: H.k3.picker(info, picks, H.flowerParts),
          buttons: H.k3.toggles([{ label: 'Labels', on: true, set: v => { L.visible = v; } }, { label: 'Cut the ovary open', on: false, set: setCut }]) };
      } });
  }
};

/* ---------- Pollination and fertilisation (animated) ---------- */
IX.fert3D = {
  title: 'From pollen to seed in 3D', code: ['C5.1'], tag: '3D', activity: ['C5-A3'], goal: 'Press Play to watch a pollen grain land, grow a pollen tube and fertilise an ovule. Then see the ovary become a fruit.',
  notice: 'Pollination only brings the pollen to the stigma. Fertilisation happens later, deep inside the ovary, when a male gamete joins the egg cell in the ovule.',
  alt: '<ol><li>A pollen grain lands on the sticky stigma (pollination).</li><li>It grows a pollen tube down through the style into the ovary.</li><li>The tube enters an ovule through a tiny opening, the micropyle.</li><li>A male gamete moves down the tube and joins the egg cell: fertilisation. The fertilised egg is the zygote.</li><li>The zygote grows into the embryo, the ovule becomes the seed and the ovary swells into the fruit. Petals and stamens wither.</li></ol>',
  init(body) {
    let t0 = -1;
    const stages = [[0, 'Press Play.', ''], [0.2, '1. Pollination', 'A pollen grain lands on the sticky **stigma**.'], [2, '2. The pollen tube grows', 'The pollen grain grows a **pollen tube** down through the style.'], [6.5, '3. The tube reaches an ovule', 'The tube enters the ovule through the **micropyle**.'], [7.5, '4. Fertilisation', 'A **male gamete** travels down the tube and joins the **egg cell**. The fertilised egg is the **zygote**.'], [10, '5. Seed and fruit', 'The zygote grows into an embryo: the **ovule becomes the seed** and the **ovary swells into the fruit**.']];
    return H.scene(body, { camZ: 8.5, hint: 'Tap Play below. You can also drag to turn the carpel.',
      fallback: el => { el.insertAdjacentHTML('beforeend', '<div class="sub2"></div>'); IX.fertSteps.init(H.$('.sub2', el)); },
      build(T, root, cam, info) {
        const M = H.k3.mat, A = (g, m, id, p, s, r) => H.k3.add(T, root, g, m, id, p, s, r);
        const prof = [[0.001, -2.6], [0.6, -2.5], [1.05, -2.1], [1.15, -1.5], [0.95, -0.9], [0.45, -0.5], [0.2, -0.2], [0.17, 1.6], [0.35, 1.9], [0.38, 2.05], [0.001, 2.12]];
        const ovary = A(H.lathe(T, prof, 48, Math.PI * 0.5, Math.PI), M(T, 0x9ccc65, { side: T.DoubleSide, op: 0.75 }), 'ova');
        A(new T.CircleGeometry(0.4, 24), M(T, 0xffb300, { side: T.DoubleSide }), 'stig', [0, 2.06, 0], [1, 1, 1], [-Math.PI / 2, 0, 0]);
        const ovule = A(new T.SphereGeometry(0.42, 24, 18), M(T, 0xfafafa, { op: 0.85 }), 'ovu', [0.3, -1.75, 0.15], [1, 1.25, 1]);
        const egg = A(new T.SphereGeometry(0.13, 14, 10), M(T, 0xf06292), 'egg', [0.3, -1.55, 0.2]);
        A(new T.SphereGeometry(0.3, 16, 12), M(T, 0xfafafa, { op: 0.85 }), 'ovu', [-0.5, -1.3, 0.1], [1, 1.25, 1]);
        const pollen = A(new T.IcosahedronGeometry(0.2, 1), M(T, 0xfbc02d, { rough: 0.9 }), 'pol', [0.05, 4, 0.1]);
        const path = new T.CatmullRomCurve3([[0.05, 2.15, 0.1], [0.05, 1.6, 0.06], [0.04, 0.6, 0.06], [0.04, -0.3, 0.06], [0.35, -0.85, 0.15], [0.42, -1.25, 0.2], [0.33, -1.6, 0.2]].map(p => new T.Vector3(...p)));
        const tg = new T.TubeGeometry(path, 120, 0.05, 6, false), tube = A(tg, M(T, 0xffa000), 'tube'); tg.setDrawRange(0, 0);
        const gam = A(new T.SphereGeometry(0.08, 10, 8), M(T, 0x1e88e5, { emi: 0x0d47a1 }), 'gam', [0, 2.1, 0.1]); gam.visible = false;
        const L = new T.Group(); root.add(L);
        [['Stigma', [-1.1, 2.2, 0]], ['Style', [-1, 0.8, 0]], ['Ovary', [-1.6, -1.9, 0.4]], ['Ovule', [1.4, -1.9, 0.4]]].forEach(l => L.add(H.k3.label(T, l[0], l[1], 0.32)));
        const D = Object.assign({}, H.flowerParts, { tube: ['Pollen tube', 'Grows from the pollen grain down to an ovule and carries the male gametes.'], gam: ['Male gamete', 'The male sex cell. It joins the egg cell to make a zygote.'], egg: ['Egg cell (female gamete)', 'Inside the ovule. After it joins with a male gamete it becomes the zygote.'] });
        const say = t => { const s = stages.filter(x => t >= x[0]).pop(); info.innerHTML = `<h4>${s[1]}</h4>${s[2] ? `<p style="margin:0">${H.fmt(s[2])}</p>` : ''}`; };
        const tick = () => {
          if (t0 < 0) return; const t = (performance.now() - t0) / 1000;
          pollen.position.y = t < 2 ? 4 - Math.min(1, t / 1.6) * 1.75 : 2.25;
          const grow = Math.max(0, Math.min(1, (t - 2) / 4.5)); tg.setDrawRange(0, Math.floor(grow * 120) * 36);
          gam.visible = t > 7.5 && t < 9.6; if (gam.visible) gam.position.copy(path.getPoint(Math.min(1, (t - 7.5) / 2)));
          const f = Math.max(0, Math.min(1, (t - 9.6) / 2.5));
          egg.material.color.setHex(t > 9.6 ? 0x8e24aa : 0xf06292); ovule.material.color.lerpColors(new T.Color(0xfafafa), new T.Color(0x8d6e63), f);
          ovary.material.color.lerpColors(new T.Color(0x9ccc65), new T.Color(0xff7043), f); ovary.scale.setScalar(1 + 0.25 * f);
          say(t);
        };
        root.rotation.set(0.15, 0.5, 0);
        const picks = H.k3.pickables(root);
        return { pickables: picks, zMin: 4, zMax: 12, tick, onPick: H.k3.picker(info, picks, D),
          buttons: H.k3.toggles([{ label: 'Play', pri: true, once: true, play: true, set: () => { t0 = performance.now(); } }, { label: 'Labels', on: true, set: v => { L.visible = v; } }]) };
      } });
  }
};

/* ---------- Bean and maize seeds ---------- */
IX.seed3D = {
  title: 'Inside a bean and a maize grain in 3D', code: ['C5.3'], tag: '3D', activity: ['C5-A4'], goal: 'Remove the seed coat and open the bean to find the embryo. Then compare it with a maize grain cut in half.',
  notice: 'A bean is a dicot seed with two cotyledons that store its food. A maize grain is a monocot with one cotyledon; most of its food is stored in the endosperm.',
  alt: '<ul><li><b>Bean (dicot):</b> outside, the seed coat (testa) with a scar called the hilum and a tiny hole, the micropyle. Inside, two thick cotyledons full of stored food. Between them at one end is the embryo axis: the plumule (future shoot, with tiny leaves) and the radicle (future root).</li><li><b>Maize (monocot), cut lengthwise:</b> the fruit wall and seed coat are joined as a thin outer layer. Most of the grain is endosperm (stored food). One shield-shaped cotyledon (scutellum) lies against it. The plumule is covered by the coleoptile and the radicle by the coleorhiza.</li></ul>',
  init(body) {
    const D = { coat: ['Seed coat (testa)', 'A tough outer layer that protects the seed.'], hil: ['Hilum', 'The scar where the seed was attached to the pod.'], mic: ['Micropyle', 'A tiny hole next to the hilum. Water enters through it when the seed germinates.'], cot: ['Cotyledon', 'A seed leaf that stores food for the young plant. A bean has **two**.'], plu: ['Plumule', 'The young shoot. It grows into the stem and leaves.'], rad: ['Radicle', 'The young root. It is the first part to come out when a seed germinates.'], endo: ['Endosperm', 'Stored food (mostly starch) for the young maize plant.'], scu: ['Cotyledon (scutellum)', 'The single cotyledon of maize. It takes food from the endosperm to the embryo.'], col: ['Coleoptile', 'A protective sheath over the plumule as it pushes up through the soil.'], clr: ['Coleorhiza', 'A protective sheath over the radicle.'], peri: ['Fruit wall and seed coat', 'In maize these are joined into one thin layer, so each grain is really a fruit.'] };
    const make = kind => ({ camZ: 8, hint: kind === 'bean' ? 'Use the buttons to remove the seed coat and open the seed. Tap Interact to turn it and tap parts.' : 'Tap Interact, drag to turn, and tap each part.',
      fallback: el => { el.insertAdjacentHTML('beforeend', '<div class="sub2"></div>'); H.organExplorer(H.$('.sub2', el), { seed: { name: 'Seeds', cfg: H.LAB.seed } }); },
      build(T, root, cam, info) {
        const M = H.k3.mat, A = (g, m, id, p, s, r, par) => H.k3.add(T, par || root, g, m, id, p, s, r), L = new T.Group(); root.add(L);
        if (kind === 'bean') {
          let open = 0, want = 0;
          const halves = [1, -1].map(sd => { const hinge = new T.Group(); hinge.position.set(-1.55, 0, 0); root.add(hinge); const g = new T.Group(); g.position.set(1.55, 0, 0); hinge.add(g);
            A(new T.SphereGeometry(1, 40, 24, 0, Math.PI), M(T, 0xf3e5ab), 'cot', [0, 0, 0], [1.6, 1, 0.55], [0, sd > 0 ? 0 : Math.PI, 0], g);
            A(new T.CircleGeometry(1, 40), M(T, 0xfff8e1, { side: T.DoubleSide }), 'cot', [0, 0, 0.002 * sd], [1.6, 1, 1], null, g); return hinge; });
          const emb = new T.Group(); emb.position.set(-1.15, 0.05, 0); emb.scale.setScalar(1.35); root.add(emb);
          A(new T.ConeGeometry(0.13, 0.75, 14), M(T, 0xfff3c4), 'rad', [-0.15, -0.35, 0], null, [0, 0, -0.45], emb);
          [-1, 1].forEach(s => A(new T.SphereGeometry(0.17, 12, 8), M(T, 0xc5e1a5), 'plu', [0.25, 0.25, 0.06 * s], [1.4, 0.4, 0.25], [0, 0, 0.6 * s], emb));
          A(new T.CylinderGeometry(0.06, 0.08, 0.4, 10), M(T, 0xfff3c4), 'plu', [0.05, 0.08, 0], null, [0, 0, -0.9], emb);
          const coat = new T.Group(); root.add(coat);
          A(new T.SphereGeometry(1, 48, 32), M(T, 0x8d3b2f, { op: 0.9, rough: 0.35 }), 'coat', [0, 0, 0], [1.68, 1.08, 1.18], null, coat);
          A(new T.SphereGeometry(0.22, 16, 10), M(T, 0xf5f5f5), 'hil', [-1.64, 0.05, 0], [0.4, 1.4, 0.6], null, coat);
          A(new T.SphereGeometry(0.05, 8, 6), M(T, 0x212121), 'mic', [-1.6, -0.36, 0.14], null, null, coat);
          [['Seed coat', [0.6, 1.4, 0.8], coat], ['Hilum', [-2.4, 0.6, 0.3], coat], ['Micropyle', [-2.4, -0.7, 0.3], coat], ['Cotyledon', [0.9, -1.15, 0.6], null], ['Plumule', [-1.4, 0.95, 0.4], null], ['Radicle', [-2.1, -0.9, 0.3], null]].forEach(l => { const s = H.k3.label(T, l[0], l[1], 0.3); s.userData.inner = !l[2]; L.add(s); });
          const showLab = () => L.children.forEach(s => { s.visible = L.userData.on !== false && (s.userData.inner ? !coat.visible : coat.visible); });
          L.userData.on = true; showLab();
          root.rotation.set(0.35, 0.35, 0);
          const picks = H.k3.pickables(root);
          return { pickables: picks, zMin: 4, zMax: 12, onPick: H.k3.picker(info, picks, D),
            tick() { open += (want - open) * 0.08; halves[0].rotation.y = -open * 1.35; halves[1].rotation.y = open * 1.35; if (Math.abs(want - open) > 0.002) { root.rotation.y += ((want ? -1.2 : 0.35) - root.rotation.y) * 0.08; } },
            buttons: H.k3.toggles([{ label: 'Remove seed coat', on: false, set: v => { coat.visible = !v; showLab(); } }, { label: 'Open the seed', on: false, play: true, set: v => { want = v ? 1 : 0; if (v) { coat.visible = false; showLab(); } } }, { label: 'Labels', on: true, set: v => { L.userData.on = v; showLab(); } }]) };
        }
        const sh = new T.Shape(); sh.moveTo(0, -1.9); sh.bezierCurveTo(1.0, -1.85, 1.5, -0.5, 1.55, 0.6); sh.bezierCurveTo(1.6, 1.6, 0.8, 2.0, 0, 2.0); sh.bezierCurveTo(-0.8, 2.0, -1.6, 1.6, -1.55, 0.6); sh.bezierCurveTo(-1.5, -0.5, -1.0, -1.85, 0, -1.9);
        A(new T.ExtrudeGeometry(sh, { depth: 0.7, bevelEnabled: true, bevelThickness: 0.25, bevelSize: 0.12, bevelSegments: 4, curveSegments: 32 }), M(T, 0xf9a825, { rough: 0.4 }), 'peri', [0, 0, -0.95]);
        const fl = (shape, c, id, z) => A(new T.ShapeGeometry(shape, 32), M(T, c, { side: T.DoubleSide }), id, [0, 0, z]);
        const en = new T.Shape(); en.moveTo(-1.35, 0.6); en.bezierCurveTo(-1.4, 1.5, -0.7, 1.85, 0, 1.85); en.bezierCurveTo(0.7, 1.85, 1.4, 1.5, 1.4, 0.6); en.bezierCurveTo(1.35, -0.4, 0.9, -1.5, 0.35, -1.6); en.lineTo(0.1, -0.2); en.bezierCurveTo(-0.6, 0.2, -1.1, -0.2, -1.35, 0.6); fl(en, 0xfff59d, 'endo', 0.012);
        const sc = new T.Shape(); sc.moveTo(0.3, -1.65); sc.bezierCurveTo(0.0, -1.1, 0.05, -0.35, -0.1, 0.05); sc.bezierCurveTo(-0.7, 0.3, -1.2, -0.3, -1.1, -0.7); sc.bezierCurveTo(-1.0, -1.3, -0.5, -1.7, 0.3, -1.65); fl(sc, 0xfafafa, 'scu', 0.016);
        const col = new T.Shape(); col.moveTo(-0.55, -0.55); col.bezierCurveTo(-0.45, -0.25, -0.2, -0.05, -0.15, 0.1); col.bezierCurveTo(-0.35, 0.05, -0.75, -0.2, -0.8, -0.45); col.lineTo(-0.55, -0.55); fl(col, 0x9ccc65, 'col', 0.02);
        A(new T.CircleGeometry(0.16, 20), M(T, 0x558b2f, { side: T.DoubleSide }), 'plu', [-0.6, -0.4, 0.024], [1, 1.6, 1], [0, 0, 0.7]);
        A(new T.CircleGeometry(0.17, 20), M(T, 0xd7ccc8, { side: T.DoubleSide }), 'clr', [-0.5, -1.35, 0.02], [1, 1.7, 1], [0, 0, 0.4]);
        A(new T.CircleGeometry(0.1, 16), M(T, 0xa1887f, { side: T.DoubleSide }), 'rad', [-0.5, -1.33, 0.026], [1, 1.7, 1], [0, 0, 0.4]);
        H.k3.rod(T, root, [-0.5, -1.15, 0.03], [-0.6, -0.55, 0.03], 0.05, M(T, 0xe6ee9c), 'plu');
        [['Fruit wall + seed coat', [1.5, 2.2, 0.3]], ['Endosperm', [0.7, 0.9, 0.5]], ['Cotyledon', [-1.9, -0.9, 0.5]], ['Coleoptile', [-1.7, 0.2, 0.5]], ['Plumule', [-1.2, -0.15, 0.6]], ['Radicle', [0.6, -1.5, 0.5]], ['Coleorhiza', [-0.7, -2.2, 0.5]]].forEach(l => L.add(H.k3.label(T, l[0], l[1], 0.28)));
        root.rotation.set(0.1, -0.45, 0);
        const picks = H.k3.pickables(root);
        return { pickables: picks, zMin: 4, zMax: 12, onPick: H.k3.picker(info, picks, D), buttons: H.k3.toggles([{ label: 'Labels', on: true, set: v => { L.visible = v; } }]) };
      } });
    return H.view3D(body, [{ id: 'bean', label: 'Bean (dicot)', def: () => make('bean') }, { id: 'maize', label: 'Maize (monocot)', def: () => make('maize') }]);
  }
};

/* ---------- Robot arm ---------- */
IX.robotArm3D = {
  title: 'Program a robot arm', code: ['C2.5'], tag: '3D', activity: ['C2-A5'], goal: 'Move the base, shoulder and elbow joints to reach the block, grab it, and put it on the red pad.',
  notice: 'Each joint is turned by a motor (an actuator). A real robot’s controller works out the joint angles from a program and checks its position with sensors.',
  alt: '<p>A robot arm on a turntable with three joints. The base turns left and right; the shoulder and elbow bend up and down; the gripper opens and closes. A blue block sits on the table and a red pad marks where it must go. Steps: turn the base to face the block, lower the shoulder and elbow until the gripper touches it, grab, lift, turn to face the pad, lower and release.</p>',
  init(body) {
    let st = null;
    return H.scene(body, { camZ: 12, hint: 'Use the sliders under the model. Tap Interact to turn the view.',
      fallback: H.k3fb([], 'A robot arm has joints turned by motors (actuators). The controller follows a program: turn the base towards the block, lower the arm, close the gripper, lift, turn towards the target and release. Sensors check each position.'),
      build(T, root, cam, info, kick) {
        const M = H.k3.mat, A = (g, m, id, p, s, r, par) => H.k3.add(T, par || root, g, m, id, p, s, r);
        A(new T.BoxGeometry(9, 0.2, 6), M(T, 0xd7ccc8), 'table', [0, -2.1, 0]);
        A(new T.CylinderGeometry(0.7, 0.7, 0.05, 32), M(T, 0xe53935), 'pad', [-2.6, -1.98, 1.6]);
        const block = A(new T.BoxGeometry(0.55, 0.55, 0.55), M(T, 0x1e88e5), 'block', [2.6, -1.72, 1.5]);
        A(new T.CylinderGeometry(0.9, 1.0, 0.4, 32), M(T, 0x455a64), 'base', [0, -1.8, 0]);
        const turn = new T.Group(); turn.position.y = -1.6; root.add(turn);
        A(new T.CylinderGeometry(0.55, 0.6, 0.6, 24), M(T, 0xffa000), 'base', [0, 0.3, 0], null, null, turn);
        const sh = new T.Group(); sh.position.y = 0.7; turn.add(sh);
        A(new T.SphereGeometry(0.35, 20, 14), M(T, 0x37474f), 'joint', [0, 0, 0], null, null, sh);
        A(new T.BoxGeometry(0.36, 2.2, 0.36), M(T, 0xffb300), 'upper', [0, 1.1, 0], null, null, sh);
        const el = new T.Group(); el.position.y = 2.2; sh.add(el);
        A(new T.SphereGeometry(0.3, 20, 14), M(T, 0x37474f), 'joint', [0, 0, 0], null, null, el);
        A(new T.BoxGeometry(0.3, 2.0, 0.3), M(T, 0xffb300), 'fore', [0, 1.0, 0], null, null, el);
        const wr = new T.Group(); wr.position.y = 2.0; el.add(wr);
        A(new T.BoxGeometry(0.7, 0.14, 0.3), M(T, 0x37474f), 'grip', [0, 0, 0], null, null, wr);
        const f1 = A(new T.BoxGeometry(0.08, 0.45, 0.25), M(T, 0x37474f), 'grip', [0.3, 0.25, 0], null, null, wr), f2 = A(new T.BoxGeometry(0.08, 0.45, 0.25), M(T, 0x37474f), 'grip', [-0.3, 0.25, 0], null, null, wr);
        const tip = new T.Object3D(); tip.position.y = 0.3; wr.add(tip);
        root.rotation.set(0.35, -0.3, 0);
        st = { held: false, base: 0, sh: 0, el: 0 };
        const D = { base: ['Base and turntable', 'A motor turns the whole arm left and right.'], joint: ['Joint', 'A motor here bends the arm, like your shoulder or elbow.'], upper: ['Upper arm', 'A rigid link between the shoulder and the elbow.'], fore: ['Forearm', 'A rigid link between the elbow and the gripper.'], grip: ['Gripper (end effector)', 'Opens and closes to hold objects. Some robots have welding tools, paint sprayers or suction cups here.'], block: ['Block', 'The object the robot must move.'], pad: ['Target pad', 'Where the block must go.'], table: ['Work table', 'The robot is bolted down so it does not tip over.'] };
        const v3 = new T.Vector3(), b3 = new T.Vector3();
        const pose = () => { turn.rotation.y = st.base * Math.PI / 180; sh.rotation.z = -st.sh * Math.PI / 180; el.rotation.z = -st.el * Math.PI / 180; wr.rotation.z = (st.sh + st.el) * Math.PI / 180 + Math.PI; root.updateMatrixWorld(true);
          f1.position.x = st.held ? 0.32 : 0.3; f2.position.x = st.held ? -0.32 : -0.3; kick(); };
        const msg = t => { info.innerHTML = `<p style="margin:0">${H.fmt(t)}</p>`; };
        const buttons = (box, k) => {
          const d = document.createElement('div'); d.className = 'k3t';
          d.innerHTML = `${H.slider('rbB', 'Base (turn)', -180, 180, 1, 0, '°')}${H.slider('rbS', 'Shoulder', 0, 120, 1, 0, '°')}${H.slider('rbE', 'Elbow', 0, 150, 1, 0, '°')}<div class="ctl"><button class="btn sm pri" data-rb="grab" type="button">Grab</button><button class="btn sm" data-rb="rel" type="button">Release</button><button class="btn sm" data-rb="reset" type="button">Reset</button></div>`;
          box.appendChild(d);
          H.sliders(d, ['rbB', 'rbS', 'rbE'], ['°', '°', '°'], () => { st.base = +H.$('#rbB', d).value; st.sh = +H.$('#rbS', d).value; st.el = +H.$('#rbE', d).value; pose(); });
          d.addEventListener('click', e => { const b = e.target.closest('[data-rb]'); if (!b) return; const a = b.dataset.rb;
            if (a === 'reset') { if (st.held) { root.attach(block); st.held = false; } block.position.set(2.6, -1.72, 1.5); block.rotation.set(0, 0, 0); ['rbB', 'rbS', 'rbE'].forEach(id => { H.$('#' + id, d).value = 0; H.$('#' + id, d).dispatchEvent(new Event('input')); }); msg('Reset. Turn the base to face the block first.'); }
            if (a === 'grab') { tip.getWorldPosition(v3); block.getWorldPosition(b3); if (st.held) msg('The block is already held.'); else if (v3.distanceTo(b3) < 0.75 * Math.max(0.5, root.scale.x)) { wr.attach(block); st.held = true; pose(); msg('Correct. Now lift it and turn towards the red pad.'); } else msg(`Not quite. The gripper is ${H.n(v3.distanceTo(b3) / root.scale.x, 1)} units from the block. Get it closer than 0.7.`); }
            if (a === 'rel') { if (!st.held) { msg('Nothing to release.'); return; } root.attach(block); st.held = false; block.rotation.set(0, block.rotation.y, 0); const p = block.position; const onPad = Math.hypot(p.x + 2.6, p.z - 1.6) < 0.75; p.y = -1.72; pose(); msg(onPad ? 'Correct. The block is on the pad: task complete.' : 'Not quite. The block dropped off the pad. Grab it again.'); }
            k(); });
        };
        pose(); msg('Turn the base towards the blue block, then lower the shoulder and elbow until the gripper touches it.');
        const picks = H.k3.pickables(root);
        return { pickables: picks, zMin: 7, zMax: 18, onPick: H.k3.picker(info, picks, D), buttons };
      } });
  }
};
