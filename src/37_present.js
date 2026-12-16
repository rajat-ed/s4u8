/* =====================================================================
   Present mode slides. H.pslides(lesson) splits a lesson into slides;
   H.pslideHTML renders one; H.pfit scales a slide column to fit the screen.
   ===================================================================== */
H.pslides = l => {
  const S = [], len = b => H.plain(JSON.stringify(b)).length;
  const open = { kind: 'open', extra: [] }; S.push(open);
  let sec = '', txt = [], n = 0;
  const flush = () => { if (txt.length) S.push({ kind: 'text', title: sec, blocks: txt }); txt = []; n = 0; };
  l.blocks.forEach(b => {
    if (b.task || b.health || (b.box && b.box.type === 'curriculum')) return;
    if (b.note || (b.think && S.length === 1 && !txt.length)) { open.extra.push(b); return; }
    if (b.h3) { flush(); sec = H.plain(b.h3); return; }
    if (b.ix || b.fig || b.figs || b.img) {
      const t = b.ix && IX[b.ix] ? IX[b.ix].title : '';
      if (n > 380) flush();
      S.push({ kind: 'vis', title: sec || t, vis: b, side: txt }); txt = []; n = 0; return;
    }
    if (b.help) { flush(); S.push({ kind: 'text', title: 'Where to get help', blocks: [b] }); return; }
    if (b.table) { flush(); S.push({ kind: 'text', title: sec, blocks: [b] }); return; }
    if (n && n + len(b) > 560) flush();
    txt.push(b); n += len(b);
  });
  flush();
  /* A text slide with only a line or two joins the next slide, so no slide looks empty */
  const tl = bs => { const d = document.createElement('div'); d.innerHTML = bs.map(b => H.block(b, { imgs: [] })).join(''); return d.textContent.trim().length; };
  for (let i = 1; i < S.length - 1; i++) {
    const a = S[i], b = S[i + 1];
    if (a.kind !== 'text' || a.blocks.some(x => x.help || x.table) || tl(a.blocks) >= 180) continue;
    if (b.kind === 'vis' && tl(a.blocks.concat(b.side)) < 420) { b.side = a.blocks.concat(b.side); b.title = b.title || a.title; S.splice(i, 1); i--; }
    else if (b.kind === 'text') { b.blocks = a.blocks.concat(b.blocks); b.title = a.title || b.title; S.splice(i, 1); i--; }
  }
  for (let i = S.length - 1; i > 1; i--) {
    const a = S[i], pv = S[i - 1];
    if (a.kind !== 'text' || a.blocks.some(x => x.help || x.table) || tl(a.blocks) >= 180) continue;
    if (pv.kind === 'text' && !pv.blocks.some(x => x.help)) { pv.blocks = pv.blocks.concat(a.blocks); S.splice(i, 1); }
    else if (pv.kind === 'vis' && tl(pv.side.concat(a.blocks)) < 420) { pv.side = pv.side.concat(a.blocks); S.splice(i, 1); }
  }
  return S;
};
H.pslideHTML = (s, ctx) => {
  ctx = Object.assign({}, ctx || {}, { lid: s.l.id });
  const l = s.l, pre = `<span class="pk">${H.esc(l.num)} ${H.esc(H.plain(l.title))}</span>`;
  if (s.kind === 'open') {
    const keys = (H.KEYS && H.KEYS[l.id]) || [];
    return `<div class="psh"><span class="pk">Lesson ${H.esc(l.num)}</span><h2 class="pt">${H.fmt(l.title)}</h2></div>
      <div class="psb"><div class="pcol"><div class="pin">${keys.length ? `<ol class="pkeys">${keys.map(k => `<li>${H.fmt(k)}</li>`).join('')}</ol>` : ''}${s.extra.map(b => H.block(b, ctx)).join('')}</div></div></div>`;
  }
  const title = s.title || H.plain(l.title);
  if (s.kind === 'text') return `<div class="psh">${pre}<h2>${H.fmt(title)}</h2></div><div class="psb"><div class="pcol"><div class="pin">${s.blocks.map(b => H.block(b, ctx)).join('')}</div></div></div>`;
  const side = s.side.length ? `<div class="pcol ptx"><div class="pin">${s.side.map(b => H.block(b, ctx)).join('')}</div></div>` : '';
  return `<div class="psh">${pre}<h2>${H.fmt(title)}</h2></div><div class="psb${side ? ' two' : ''}">${side}<div class="pcol pvx"><div class="pin">${H.block(s.vis, ctx)}</div></div></div>`;
};
/* Scale a column's content so it fills the column without scrolling. The content is laid out
   at width W/s and drawn at scale s, so text grows on big boards and shrinks on small screens.
   Pictures inside are capped (--cap) so tall diagrams leave room for their buttons. */
H.pfit = col => {
  if (!col || !col.firstElementChild) return;
  const pin = col.firstElementChild, W = col.clientWidth, Hh = col.clientHeight; if (!W || !Hh) return;
  col._fitting = true;
  H.$$('svg[viewBox]:not([data-ar]):not([width])', pin).forEach(g => { const v = g.viewBox.baseVal; if (v && v.width > 120 && v.height > 60) { g.dataset.ar = 1; g.style.setProperty('--ar', (v.width / v.height).toFixed(4)); } });
  const vis = col.classList.contains('pvx');
  const smax = Math.max(0.6, Math.min(2.6, Math.min(innerHeight * 0.042, innerWidth * 0.026) / 18));
  const lay = (s, c) => { pin.style.width = (W / s) + 'px'; pin.style.setProperty('--cap', (Hh * c / s) + 'px'); return pin.offsetHeight * s <= Hh + 0.5; };
  const best = (lo, hi, ok, n) => { if (ok(hi)) return hi; for (let k = 0; k < n; k++) { const m = (lo + hi) / 2; if (ok(m)) lo = m; else hi = m; } return lo; };
  let s, c = 0.5;
  if (!vis) s = best(0.25, smax, x => lay(x, c), 11);
  else {
    /* Pictures and interactives: keep buttons and labels readable (scale s0), shrink the pictures
       (cap c) first, and only then shrink everything. Grow past s0 when there is room. */
    const s0 = Math.max(0.6, smax * 0.56);
    if (lay(s0, 0.3)) { c = best(0.3, 0.8, x => lay(s0, x), 8); s = best(s0, Math.min(smax, s0 * 1.3), x => lay(x, c), 7); }
    else { c = 0.3; s = best(0.25, s0, x => lay(x, c), 11); }
  }
  const fits = lay(s, c);
  col.style.overflowY = fits ? '' : 'auto'; /* last resort on very small phones */
  const top = vis ? Math.max(0, (Hh - pin.offsetHeight * s) / 2) : 0;
  pin.style.transform = `translate(0,${top.toFixed(1)}px) scale(${s.toFixed(4)})`;
  requestAnimationFrame(() => { col._fitting = false; });
};
