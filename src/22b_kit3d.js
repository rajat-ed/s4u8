/* =====================================================================
   3D kit: materials, text labels, part picking, toggle buttons, model
   switcher and an animation loop for 2D simulations.
   All models are drawn in code with three.js r128, so they work offline.
   ===================================================================== */
H.k3 = {
  mat(T, c, o = {}) {
    const p = { color: c, roughness: o.rough != null ? o.rough : 0.55, metalness: o.metal || 0, side: o.side || T.FrontSide };
    if (o.op != null && o.op < 1) Object.assign(p, { transparent: true, opacity: o.op, depthWrite: false });
    if (o.emi) p.emissive = new T.Color(o.emi);
    if (o.map) p.map = o.map;
    return new T.MeshStandardMaterial(p);
  },
  /* Mesh with a part id, added to a parent */
  add(T, parent, geo, mat, id, pos, scale, rot) {
    const m = new T.Mesh(geo, mat);
    if (pos) m.position.set(pos[0], pos[1], pos[2]);
    if (scale) { if (typeof scale === 'number') m.scale.setScalar(scale); else m.scale.set(scale[0], scale[1], scale[2]); }
    if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
    if (id) m.userData.id = id;
    parent.add(m); return m;
  },
  /* Cylinder between two points */
  rod(T, parent, a, b, r, mat, id) {
    const A = new T.Vector3(...a), B = new T.Vector3(...b), d = B.clone().sub(A), L = d.length();
    const m = new T.Mesh(new T.CylinderGeometry(r, r, L, 12), mat);
    m.position.copy(A).add(B).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), d.normalize());
    if (id) m.userData.id = id; parent.add(m); return m;
  },
  /* Text label that always faces the camera and is never hidden behind parts */
  label(T, text, pos, size = 0.42, o = {}) {
    const dpr = 2, fs = 26 * dpr, pad = 10 * dpr, c = document.createElement('canvas'), x = c.getContext('2d');
    x.font = `600 ${fs}px system-ui, -apple-system, "Segoe UI", sans-serif`;
    const w = Math.ceil(x.measureText(text).width) + pad * 2, h = fs + pad * 1.4;
    c.width = w; c.height = h;
    x.font = `600 ${fs}px system-ui, -apple-system, "Segoe UI", sans-serif`;
    x.fillStyle = o.bg || 'rgba(255,255,255,0.88)';
    const r = h / 2.6; x.beginPath(); x.moveTo(r, 0); x.arcTo(w, 0, w, h, r); x.arcTo(w, h, 0, h, r); x.arcTo(0, h, 0, 0, r); x.arcTo(0, 0, w, 0, r); x.fill();
    x.fillStyle = o.fg || '#14202b'; x.textBaseline = 'middle'; x.fillText(text, pad, h / 2 + dpr);
    const tex = new T.CanvasTexture(c); tex.minFilter = T.LinearFilter;
    const s = new T.Sprite(new T.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
    /* Constant size on screen (about 15 px tall at the default size), whatever the zoom or the canvas size */
    const px = 25 * size / 0.32, ar = w / h, fit = H => Math.max(21, Math.min(32, px * Math.max(0.85, Math.min(1.15, H / 420)))) / (1.374 * H);
    s.material.sizeAttenuation = false;
    s.onBeforeRender = r => { const k = fit(r.domElement.clientHeight || 420); s.scale.set(k * ar, k, 1); };
    const k0 = fit(420); s.scale.set(k0 * ar, k0, 1); s.position.set(pos[0], pos[1], pos[2]); s.renderOrder = 20; s.userData.label = true;
    return s;
  },
  /* Highlight every mesh with the tapped part id and show its name and job */
  picker(info, picks, data) {
    return o => {
      const id = o.userData.id;
      picks.forEach(p => { if (p.material && p.material.emissive) p.material.emissive.setHex(p.userData.id === id ? 0x3a3a10 : (p.userData.emi || 0)); });
      const d = data[id]; if (d) info.innerHTML = `<h4>${H.esc(d[0])}</h4><p style="margin:0">${H.fmt(d[1])}</p>`;
    };
  },
  /* Outline of a mesh's edges, matching its position, rotation and scale */
  edges(T, parent, mesh, color, op) { const e = new T.LineSegments(new T.EdgesGeometry(mesh.geometry, 20), new T.LineBasicMaterial({ color, transparent: op != null, opacity: op == null ? 1 : op })); e.position.copy(mesh.position); e.rotation.copy(mesh.rotation); e.scale.copy(mesh.scale); parent.add(e); return e; },
  pickables(root) { const out = []; root.traverse(o => { if (o.isMesh && o.userData.id) out.push(o); }); return out; },
  /* Buttons under the model. defs: [{label, on, set(on), once}] */
  toggles(defs) {
    return (el, kick) => {
      const d = document.createElement('div'); d.className = 'ctl k3t';
      defs.forEach((t, i) => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'btn sm' + (t.pri ? ' pri' : ''); b.textContent = t.label;
        if (!t.once) b.setAttribute('aria-pressed', String(!!t.on));
        b.addEventListener('click', () => { if (t.play) { const go = el.querySelector('[data-3d="go"]'); if (go && go.getAttribute('aria-pressed') !== 'true') go.click(); } if (t.once) { t.set(); } else { t.on = !t.on; b.setAttribute('aria-pressed', String(t.on)); t.set(t.on); } kick(); });
        d.appendChild(b);
      });
      el.appendChild(d);
    };
  }
};

/* Several 3D models behind one set of buttons; only one is mounted at a time */
H.view3D = (body, models, start) => {
  let cur = start || models[0].id, h = null;
  body.innerHTML = `${models.length > 1 ? `<div class="seg" role="group" aria-label="Model">${models.map(m => `<button data-m3="${m.id}" aria-pressed="${m.id === cur}">${H.esc(m.label)}</button>`).join('')}</div>` : ''}<div class="v3" style="margin-top:8px"></div>`;
  const mount = () => {
    if (h) { h.destroy(); h = null; }
    H.$$('[data-m3]', body).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.m3 === cur)));
    h = H.scene(H.$('.v3', body), models.find(m => m.id === cur).def());
  };
  body.addEventListener('click', e => { const b = e.target.closest('[data-m3]'); if (b && b.dataset.m3 !== cur) { cur = b.dataset.m3; mount(); } });
  mount();
  return { destroy() { if (h) h.destroy(); } };
};

/* Animation loop for 2D simulations: runs only while the simulation is on screen,
   and stops for good when it leaves the page. step(dt in seconds, t) */
H.anim = (el, step) => {
  let raf = 0, last = 0, vis = true, dead = false, paused = false, t = 0;
  const loop = ts => {
    raf = 0; if (dead) return; if (!el.isConnected) { api.destroy(); return; }
    const dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts; t += dt;
    step(dt, t);
    if (vis && !paused) raf = requestAnimationFrame(loop);
  };
  const go = () => { if (!raf && !dead && vis && !paused) { last = 0; raf = requestAnimationFrame(loop); } };
  const io = new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) go(); }, { rootMargin: '60px' });
  io.observe(el);
  const api = {
    destroy() { dead = true; cancelAnimationFrame(raf); io.disconnect(); },
    pause(p) { paused = p; if (!p) go(); },
    get paused() { return paused; },
    go
  };
  go();
  return api;
};

/* Equirectangular land map (Natural Earth, public domain) with Nepal in red, for globes */
H.earthTex = T => { const img = new Image(); const tex = new T.Texture(img); img.onload = () => { tex.needsUpdate = true; if (H._k3kick) H._k3kick(); }; img.src = H.EARTH_PNG; return tex; };
