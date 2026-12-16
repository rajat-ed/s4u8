/* =====================================================================
   Science interactive kit: reusable building blocks for the module
   interactives (explorer on real diagrams, tabs, step-through, slider
   simulations, quick checks, fill-in tables, charts, calculators).
   ===================================================================== */

/* Explorer on a real labelled illustration: Explore (tap numbered spots) and Label quiz (blanked copy) */
H.organExplorer = (body, views) => {
  const keys = Object.keys(views);
  let view = keys[0], mode = 'explore', tracer = null;
  const draw = () => {
    if (tracer) { tracer.remove(); tracer = null; }
    const cfg = views[view].cfg;
    body.innerHTML = `${keys.length > 1 ? `<div class="seg" role="group" aria-label="View">${keys.map(k => `<button data-v="${k}" aria-pressed="${k === view}">${views[k].name}</button>`).join('')}</div> ` : ''}
      <div class="seg" role="group" aria-label="Mode" style="margin-top:8px"><button data-m="explore" aria-pressed="${mode === 'explore'}">Explore</button>${cfg.noQuiz ? '' : `<button data-m="label" aria-pressed="${mode === 'label'}">Label quiz</button>`}${cfg.path ? `<button data-m="trace" aria-pressed="${mode === 'trace'}">${views[view].pathName}</button>` : ''}</div>
      <div class="sub" style="margin-top:10px"></div>`;
    const sub = H.$('.sub', body);
    if (mode === 'label') { H.labeller(sub, { svg: H.diagram(cfg, 'label'), labels: cfg.parts.map(p => ({ id: p.id, text: p.short || p.name })) }); if (cfg.credit) sub.insertAdjacentHTML('beforeend', `<p class="mut cred">${H.esc(cfg.credit)}</p>`); return; }
    sub.innerHTML = `<div class="stage">${H.diagram(cfg, mode === 'trace' ? 'all' : 'explore')}</div><div class="info" aria-live="polite">${mode === 'trace' ? 'Press Play to follow the path.' : 'Tap a numbered spot to see what the part is and what it does.'}</div>
      <div class="ctl">${mode === 'trace' ? '<button class="btn pri" data-a="play">Play</button>' : ''}<button class="btn" data-a="reset">Reset</button></div>${cfg.credit ? `<p class="mut cred">${H.esc(cfg.credit)}</p>` : ''}`;
    if (mode === 'explore') H.explore(sub, cfg, H.$('.info', sub));
    if (mode === 'trace') tracer = H.tracer(H.$('svg', sub), cfg.path.d, cfg.path.stations, H.$('.info', sub));
  };
  body.addEventListener('click', e => {
    const v = e.target.closest('[data-v]'), m = e.target.closest('[data-m]'), a = e.target.closest('[data-a]');
    if (v) { view = v.dataset.v; mode = 'explore'; draw(); }
    else if (m) { mode = m.dataset.m; draw(); }
    else if (a && a.dataset.a === 'reset') draw();
    else if (a && a.dataset.a === 'play' && tracer) tracer.play();
  });
  draw();
  return { destroy() { if (tracer) tracer.remove(); } };
};
/* Config for a real illustration stored in photos/ with a "-blank" copy for the label quiz */
H.photoCfg = (key, w, h, label, credit, parts, extra) => Object.assign({
  vb: `0 0 ${w} ${h}`, w, h, label, baked: true, k: Math.max(0.8, w / 640), credit,
  art: H.imgArt(`photos/${key}.jpg`, w, h), artBlank: H.imgArt(`photos/${key}-blank.jpg`, w, h), parts
}, extra || {});

/* Tabs: [{label, html, init(pane)}]. Arrow keys move between tabs. */
H.tabsIx = (body, tabs, opts = {}) => {
  let cur = 0, handle = null;
  const id = 't' + Math.random().toString(36).slice(2, 7);
  body.innerHTML = `<div class="tabs" role="tablist" aria-label="${H.esc(opts.label || 'Views')}">${tabs.map((t, i) => `<button role="tab" id="${id}-${i}" aria-selected="${i === 0}" aria-controls="${id}-p" tabindex="${i === 0 ? 0 : -1}">${H.esc(t.label)}</button>`).join('')}</div><div class="tabp" role="tabpanel" id="${id}-p" aria-labelledby="${id}-0"></div>`;
  const pane = H.$('.tabp', body), btns = H.$$('[role=tab]', body);
  const show = i => {
    if (handle && handle.destroy) handle.destroy();
    cur = i; btns.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
    pane.setAttribute('aria-labelledby', `${id}-${i}`);
    pane.innerHTML = typeof tabs[i].html === 'function' ? tabs[i].html() : (tabs[i].html || '');
    handle = tabs[i].init ? tabs[i].init(pane) : null;
  };
  H.$('.tabs', body).addEventListener('click', e => { const b = e.target.closest('[role=tab]'); if (b) show(btns.indexOf(b)); });
  H.$('.tabs', body).addEventListener('keydown', e => { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; e.preventDefault(); const j = (cur + (e.key === 'ArrowRight' ? 1 : btns.length - 1)) % btns.length; show(j); btns[j].focus(); });
  show(0);
  return { destroy() { if (handle && handle.destroy) handle.destroy(); } };
};

/* Step-through: [{title, html}] with Previous / Next and a step counter */
H.stepIx = (body, steps, opts = {}) => {
  let i = 0;
  body.innerHTML = `<div class="stepbox"><div class="stepvis"></div><div class="steptx" aria-live="polite"></div></div><div class="ctl"><button class="btn" data-s="-1">Previous</button><button class="btn pri" data-s="1">Next</button><span class="mut stepn"></span></div>`;
  const vis = H.$('.stepvis', body), tx = H.$('.steptx', body);
  const draw = () => {
    const s = steps[i];
    vis.innerHTML = s.vis || (opts.vis ? opts.vis(i) : '');
    vis.hidden = !vis.innerHTML;
    tx.innerHTML = `<h4>${H.esc(s.title)}</h4><p>${H.fmt(s.text)}</p>`;
    H.$('[data-s="-1"]', body).disabled = i === 0; H.$('[data-s="1"]', body).disabled = i === steps.length - 1;
    H.$('.stepn', body).textContent = `Step ${i + 1} of ${steps.length}`;
    if (opts.onStep) opts.onStep(i, vis);
  };
  body.addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; i = Math.max(0, Math.min(steps.length - 1, i + +b.dataset.s)); draw(); });
  draw();
};

/* Quick check: a few multiple-choice questions inside an interactive. [{q, options, answer, why}] */
H.checkIx = (body, items, intro) => {
  body.innerHTML = `${intro ? `<p class="mut">${H.fmt(intro)}</p>` : ''}${items.map((it, n) => `<fieldset class="qc" data-n="${n}"><legend>${H.fmt(it.q)}</legend><div class="opts">${it.options.map((o, k) => `<button type="button" class="opt" data-k="${k}">${H.fmt(o)}</button>`).join('')}</div><div class="out" aria-live="polite"></div></fieldset>`).join('')}<p class="mut score" aria-live="polite"></p>`;
  const got = {};
  body.addEventListener('click', e => {
    const b = e.target.closest('.opt'); if (!b) return;
    const f = b.closest('.qc'), it = items[+f.dataset.n], k = +b.dataset.k, ok = k === it.answer;
    H.$$('.opt', f).forEach(o => { o.classList.remove('ok', 'no'); o.setAttribute('aria-pressed', 'false'); });
    b.classList.add(ok ? 'ok' : 'no'); b.setAttribute('aria-pressed', 'true');
    H.$('.out', f).innerHTML = `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? 'Correct.' : 'Not quite.'} ${H.fmt(it.why || '')}</div>`;
    got[f.dataset.n] = ok;
    const n = Object.values(got).filter(Boolean).length;
    H.$('.score', body).textContent = `${n} of ${items.length} correct so far.`;
  });
};

/* Fill-in table with Check and Show answers. rows: [[cell, ...]] where an answer cell is {a:'answer', alt:['also ok'], w: width} */
H.fillIx = (body, cfg) => {
  const name = 'f' + Math.random().toString(36).slice(2, 7); let n = 0;
  body.innerHTML = `${cfg.hint ? `<p class="mut">${H.fmt(cfg.hint)}</p>` : ''}<div class="tbl"><table class="fill"><thead><tr>${cfg.head.map(h => `<th scope="col">${H.fmt(h)}</th>`).join('')}</tr></thead><tbody>${cfg.rows.map(r => `<tr>${r.map(c => typeof c === 'object' ? `<td><label class="vh" for="${name}${n}">${H.esc(cfg.head[r.indexOf(c)] || 'Answer')} for ${H.esc(H.plain(String(r[0])))}</label><input id="${name}${n++}" data-a="${H.esc(JSON.stringify([c.a].concat(c.alt || [])))}" autocomplete="off" spellcheck="false" size="${c.w || 8}"></td>` : `<td>${H.fmt(String(c))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <div class="ctl"><button class="btn pri" data-f="check">Check</button><button class="btn" data-f="show">Show answers</button><button class="btn" data-f="reset">Reset</button></div><div class="out" aria-live="polite"></div>`;
  const clean = s => H.norm(String(s).replace(/[₀-₉]/g, d => '0123456789'['₀₁₂₃₄₅₆₇₈₉'.indexOf(d)]));
  body.addEventListener('click', e => {
    const b = e.target.closest('[data-f]'); if (!b) return; const ins = H.$$('input[data-a]', body), out = H.$('.out', body);
    if (b.dataset.f === 'reset') { ins.forEach(i => { i.value = ''; i.classList.remove('ok', 'no'); }); out.innerHTML = ''; return; }
    if (b.dataset.f === 'show') { ins.forEach(i => { i.value = JSON.parse(i.dataset.a)[0]; i.classList.add('ok'); i.classList.remove('no'); }); out.innerHTML = '<div class="fb ok">All answers shown.</div>'; return; }
    let ok = 0, filled = 0;
    ins.forEach(i => { if (!i.value.trim()) { i.classList.remove('ok', 'no'); return; } filled++; const r = JSON.parse(i.dataset.a).some(a => clean(a) === clean(i.value)); i.classList.toggle('ok', r); i.classList.toggle('no', !r); if (r) ok++; });
    out.innerHTML = filled ? `<div class="fb ${ok === ins.length ? 'ok' : 'no'}">${ok === ins.length ? 'Correct.' : 'Not quite.'} ${ok} of ${ins.length} correct.${filled < ins.length ? ` ${ins.length - filled} still empty.` : ''}</div>` : '<div class="fb no">Fill in at least one box first.</div>';
  });
};

/* Slider row HTML. Read with +H.$('#id', body).value */
H.slider = (id, label, min, max, step, val, unit) => `<div class="sl"><label for="${id}">${H.esc(label)}</label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"><output for="${id}" id="${id}-o">${val}${unit ? ' ' + unit : ''}</output></div>`;
H.sliders = (body, ids, units, onChange) => {
  const upd = () => { ids.forEach((id, i) => { const el = H.$('#' + id, body), o = H.$('#' + id + '-o', body); if (o) o.textContent = el.value + (units[i] ? ' ' + units[i] : ''); }); onChange(); };
  ids.forEach(id => H.$('#' + id, body).addEventListener('input', upd)); upd();
};
H.uid = p => (p || 'x') + Math.random().toString(36).slice(2, 7);

/* Horizontal bar chart in HTML (labels never clip on phones). data: [[label, value, colour?]] */
H.bars = (data, opts = {}) => {
  const max = opts.max || Math.max(...data.map(d => d[1]));
  return `<figure class="hbars"${opts.label ? ` aria-label="${H.esc(opts.label)}"` : ''}>${opts.title ? `<figcaption class="hb-t">${H.fmt(opts.title)}</figcaption>` : ''}<ul>${data.map(d => `<li><span class="hb-l">${H.fmt(d[0])}</span><span class="hb-b"><i style="width:${Math.max(1.5, d[1] / max * 100).toFixed(1)}%;background:${d[2] || 'var(--pri)'}"></i></span><span class="hb-v">${opts.fmt ? opts.fmt(d[1]) : d[1].toLocaleString('en-IN')}${opts.unit ? ' ' + opts.unit : ''}</span></li>`).join('')}</ul>${opts.src ? `<p class="src">Source: ${H.fmt(opts.src)}</p>` : ''}</figure>`;
};
/* Simple SVG line chart. pts: [[x, y]], returns SVG markup */
H.lineChart = (series, o) => {
  const W = o.w || 560, Hh = o.h || 300, L = 56, R = 16, T = 20, B = 44;
  const xs = series.flatMap(s => s.pts.map(p => p[0])), ys = series.flatMap(s => s.pts.map(p => p[1]));
  const x0 = o.xmin != null ? o.xmin : Math.min(...xs), x1 = o.xmax != null ? o.xmax : Math.max(...xs), y0 = o.ymin != null ? o.ymin : Math.min(...ys), y1 = o.ymax != null ? o.ymax : Math.max(...ys);
  const X = x => L + (x - x0) / (x1 - x0) * (W - L - R), Y = y => Hh - B - (y - y0) / (y1 - y0) * (Hh - T - B);
  const xt = o.xticks || [], yt = o.yticks || [];
  return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${H.esc(o.label || 'Line chart')}" class="lchart">
    ${yt.map(v => `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" font-size="12" fill="var(--mut)">${v}</text>`).join('')}
    ${xt.map(v => `<text x="${X(v)}" y="${Hh - B + 18}" text-anchor="middle" font-size="12" fill="var(--mut)">${v}</text>`).join('')}
    <line x1="${L}" x2="${W - R}" y1="${Hh - B}" y2="${Hh - B}" stroke="var(--ink)"/><line x1="${L}" x2="${L}" y1="${T}" y2="${Hh - B}" stroke="var(--ink)"/>
    ${o.xl ? `<text x="${(L + W - R) / 2}" y="${Hh - 6}" text-anchor="middle" font-size="13" fill="var(--ink)">${H.esc(o.xl)}</text>` : ''}
    ${o.yl ? `<text transform="translate(14 ${(T + Hh - B) / 2}) rotate(-90)" text-anchor="middle" font-size="13" fill="var(--ink)">${H.esc(o.yl)}</text>` : ''}
    ${series.map(s => `<polyline fill="none" stroke="${s.c || 'var(--pri)'}" stroke-width="3" stroke-linejoin="round" points="${s.pts.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ')}"/>${s.dots ? s.pts.map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4" fill="${s.c || 'var(--pri)'}"/>`).join('') : ''}`).join('')}
    ${o.extra ? o.extra(X, Y) : ''}</svg>`;
};

/* Calculator: fields [{id, label, unit, val}], compute(values) -> html */
H.calcIx = (body, cfg) => {
  const id = H.uid('c');
  body.innerHTML = `${cfg.hint ? `<p class="mut">${H.fmt(cfg.hint)}</p>` : ''}<div class="calc">${cfg.fields.map(f => `<label class="cf"><span>${H.esc(f.label)}</span><span class="ci"><input type="number" inputmode="decimal" step="any" id="${id}-${f.id}" value="${f.val}"${f.min != null ? ` min="${f.min}"` : ''}><span class="cu">${H.esc(f.unit || '')}</span></span></label>`).join('')}</div><div class="calc-out" aria-live="polite"></div>`;
  const run = () => { const v = {}; cfg.fields.forEach(f => { v[f.id] = parseFloat(H.$(`#${id}-${f.id}`, body).value); }); H.$('.calc-out', body).innerHTML = Object.values(v).some(x => isNaN(x)) ? '<p class="mut">Enter a number in every box.</p>' : cfg.compute(v); };
  body.addEventListener('input', run); run();
};
H.n = (x, d = 2) => { if (!isFinite(x)) return '–'; const r = Math.round(x * 10 ** d) / 10 ** d; return r.toLocaleString('en-IN', { maximumFractionDigits: d }); };

/* Procedural 3D scene with a flat fallback. def: {hint, camZ, build(THREE, root, cam, info, kick), fallback(el, msg)} */
H.scene = (body, def) => {
  body.innerHTML = '<div class="s3wrap"></div>';
  return Scene3D.mount(H.$('.s3wrap', body), def);
};

/* Put cards in order: items given in the correct order. Tap a card to add it to the next slot; tap a placed card to send it back. */
H.orderIx = (body, cfg) => {
  let seq = [];
  const items = cfg.items.map((t, i) => ({ i, t }));
  const draw = (check) => {
    const pool = H.shuffle(items, cfg.seed || 9).filter(x => !seq.includes(x.i));
    body.innerHTML = `<p class="mut">${H.fmt(cfg.hint || 'Tap the cards in the right order. Tap a placed card to take it back.')}</p>
      <ol class="oseq">${items.map((_, k) => { const x = seq[k] != null ? items[seq[k]] : null; return `<li>${x ? `<button type="button" class="card${check ? (x.i === k ? ' ok' : ' no') : ''}" data-back="${x.i}">${H.fmt(x.t)}</button>` : '<span class="slot">…</span>'}</li>`; }).join('')}</ol>
      <div class="pool" aria-label="Cards to place">${pool.map(x => `<button type="button" class="card" data-pick="${x.i}">${H.fmt(x.t)}</button>`).join('') || '<span class="mut">All cards placed.</span>'}</div>
      <div class="ctl"><button class="btn pri" data-o="check">Check</button><button class="btn" data-o="show">Show answer</button><button class="btn" data-o="reset">Reset</button></div><div class="out" aria-live="polite"></div>`;
  };
  body.addEventListener('click', e => {
    const p = e.target.closest('[data-pick]'), b = e.target.closest('[data-back]'), o = e.target.closest('[data-o]');
    if (p) { seq.push(+p.dataset.pick); draw(); const nx = H.$('[data-pick]', body); if (nx) nx.focus(); return; }
    if (b) { seq = seq.filter(x => x !== +b.dataset.back); draw(); return; }
    if (!o) return;
    if (o.dataset.o === 'reset') { seq = []; draw(); return; }
    if (o.dataset.o === 'show') { seq = items.map(x => x.i); draw(true); H.$('.out', body).innerHTML = '<div class="fb ok">This is the correct order.</div>'; return; }
    if (seq.length < items.length) { H.$('.out', body).innerHTML = `<div class="fb no">Place all ${items.length} cards first.</div>`; return; }
    const ok = seq.filter((x, k) => x === k).length; draw(true);
    H.$('.out', body).innerHTML = `<div class="fb ${ok === items.length ? 'ok' : 'no'}">${ok === items.length ? 'Correct.' : 'Not quite.'} ${ok} of ${items.length} in the right place.${ok < items.length && cfg.why ? ' ' + H.fmt(cfg.why) : ''}</div>`;
  });
  draw();
};
/* Find-the-hazards scene: svg with groups [data-h="id"]; hazards: [{id, name, info}] */
H.findIx = (body, svg, hazards, intro) => {
  const found = new Set();
  body.innerHTML = `<p class="mut">${H.fmt(intro)}</p><div class="stage">${svg}</div><div class="info" aria-live="polite">Found 0 of ${hazards.length}.</div><div class="ctl"><button class="btn" data-a="all">Show all</button><button class="btn" data-a="reset">Reset</button></div>`;
  const mark = (id, quiet) => { const g = H.$(`[data-h="${id}"]`, body); if (!g) return; g.classList.add('found'); found.add(id); const h = hazards.find(x => x.id === id); if (!quiet) H.$('.info', body).innerHTML = `<h4>${H.esc(h.name)}</h4><p style="margin:0">${H.fmt(h.info)}</p><p class="mut" style="margin:6px 0 0">Found ${found.size} of ${hazards.length}.</p>`; };
  body.addEventListener('click', e => {
    const g = e.target.closest('[data-h]'); if (g) { mark(g.dataset.h); return; }
    const a = e.target.closest('[data-a]'); if (!a) return;
    if (a.dataset.a === 'all') { hazards.forEach(h => mark(h.id, true)); H.$('.info', body).innerHTML = `<ul class="l">${hazards.map(h => `<li><strong>${H.esc(h.name)}.</strong> ${H.fmt(h.info)}</li>`).join('')}</ul>`; }
    if (a.dataset.a === 'reset') { found.clear(); H.$$('[data-h]', body).forEach(x => x.classList.remove('found')); H.$('.info', body).textContent = `Found 0 of ${hazards.length}.`; }
  });
  body.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const g = e.target.closest('[data-h]'); if (g) { e.preventDefault(); mark(g.dataset.h); } });
};
